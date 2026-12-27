// ---------- akun Trekkr dan simpanan di server
// Bulan pertama boleh tanpa akun (tamu). Mulai bulan kedua wajib masuk: lihat gerbang(). Hanya berlaku di *.trekkr.online. Di tempat lain (berkas lokal, pratinjau) game jalan tanpa akun, untuk uji coba.
// Login memakai modul yang sama dengan Trekkr (trekkr-auth.js): satu akun, satu sesi, satu database.
// Simpanan: tabel juragan_saves lewat fungsi jp_load dan jp_save (trekkrgit: supabase/migrations/25_juragan_saves.sql).
const WAJIB=/(^|\.)trekkr\.online$/.test(location.hostname),TA=()=>window.TrekkrAuth;
const AKUN={st:'cek',uid:'',em:'',n:0,sibuk:false,jam:0,gagal:0,blnT:-1,psn:''}; // st: cek, keluar, masuk, putus
const KA='juragan-padel-akun',KDEV='juragan-padel-perangkat';
const lsB=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},lsT=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const infoA=()=>lsB(KA)||{},ubahA=o=>lsT(KA,Object.assign(infoA(),o)); // {uid, rev: versi server yang dikenal, kotor: ada yang belum terkirim}
const perangkat=()=>{let d=lsB(KDEV);if(!d){d=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');lsT(KDEV,d)}return d};
const isiToken=t=>{try{const p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(escape(atob(p))))}catch(e){return{}}};
const amanH=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// Kunci sesi tanpa risiko keluar sendiri: saat offline, token() milik Trekkr menghapus sesi yang kedaluwarsa. Jadi pastikan servernya terjangkau dulu.
async function kunciA(){await muatTA();let x=0;try{x=+localStorage.getItem('trekkr_player_exp')||0}catch(e){}
 if(navigator.onLine===false)throw{luring:1};
 if(x&&x-Date.now()<95e3){const c=new AbortController(),j=setTimeout(()=>c.abort(),7000);try{await fetch(TA().SUPA_URL+'/auth/v1/settings',{headers:{apikey:TA().SUPA_ANON},signal:c.signal,cache:'no-store'})}catch(e){throw{luring:1}}finally{clearTimeout(j)}}
 return TA().token()}
async function rpcJ(fn,arg,akhir){const t=await kunciA();if(!t)throw{keluar:1};if(isiToken(t).sub!==AKUN.uid){location.reload();throw{ganti:1}}
 const isi=JSON.stringify(arg||{}),c=new AbortController(),j=setTimeout(()=>c.abort(),12000);
 try{const r=await fetch(TA().SUPA_URL+'/rest/v1/rpc/'+fn,{method:'POST',signal:c.signal,keepalive:!!akhir&&isi.length<60000,headers:{apikey:TA().SUPA_ANON,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:isi});
  if(r.status===401)throw{keluar:1};if(!r.ok)throw{kode:r.status};return await r.json()}finally{clearTimeout(j)}}

// ---- simpan
function catatSimpan(){if(!WAJIB)return;AKUN.n++;ubahA({kotor:1});if(AKUN.st==='masuk')jadwalA(1200)}
function jadwalA(ms){clearTimeout(AKUN.jam);AKUN.jam=setTimeout(kirimA,ms)}
async function kirimA(akhir){clearTimeout(AKUN.jam);const d=store.get();if(AKUN.st!=='masuk'||AKUN.sibuk||AKUN.pilih||!d||!infoA().kotor)return;
 AKUN.sibuk=true;const n=AKUN.n;try{const r=await rpcJ('jp_save',{p_data:d,p_rev:infoA().rev??null,p_dev:perangkat()},akhir===true);
  if(!r.ok){AKUN.sibuk=false;return bentrok(r)}
  ubahA({rev:r.rev,kotor:AKUN.n===n?0:1});if(AKUN.gagal||AKUN.blnT<0)awan('Progres tersimpan di akunmu');AKUN.gagal=0;AKUN.blnT=d.month}
 catch(e){if(e.keluar)awan('Keluar dari akun. Ketuk untuk masuk lagi',kotakMasuk);else if(!e.ganti){AKUN.gagal++;awanP();AKUN.sibuk=false;return jadwalA(Math.min(60000,4000*2**Math.min(AKUN.gagal,4)))}}
 AKUN.sibuk=false;if(infoA().kotor&&AKUN.n!==n)jadwalA(1200)}
// garis tipis di paling atas. Layar digeser ke bawah (body.pita), jadi tidak ada yang tertutup. f: perlu diketuk, diam: tetap tampil sampai tersambung
let jamAwan=0;function awan(t,f,diam){const a=$('awan'),b=document.body.classList;clearTimeout(jamAwan);if(a.textContent!==t)a.textContent=t;a.classList.toggle('gagal',!!(f||diam));a.classList.toggle('ktk',!!f);b.toggle('ktk',!!f);b.toggle('pita',!!t);a.hidden=!t;a.onclick=()=>{if(f){awan('');f()}};if(t&&!f&&!diam)jamAwan=setTimeout(()=>awan(''),2200)}
const awanP=()=>awan(navigator.onLine===false?'Offline. Progres aman di HP ini':'Belum terkirim. Progres aman di HP ini',null,true);

// ---- samakan simpanan di HP ini dengan yang di server, sekali setelah masuk
async function cocokkan(){let i=infoA(),lokal=store.get();
 if(i.uid&&i.uid!==AKUN.uid){if(i.kotor&&lokal)lsT(KEY+':'+i.uid,{d:lokal,rev:i.rev});const c=lsB(KEY+':'+AKUN.uid);lsT(KEY+':'+AKUN.uid,null);lokal=c?c.d:null;lsT(KEY,lokal);i={uid:AKUN.uid,rev:c?c.rev:null,kotor:c?1:0};lsT(KA,i)}
 // baru masuk di HP ini: bawa progres tamu, atau sisa yang belum terkirim sebelum keluar
 else if(!i.uid){const c=lsB(KEY+':'+AKUN.uid),tamu=lokal&&lokal.month>0;if(!tamu&&c){lokal=c.d;lsT(KEY,lokal);lsT(KEY+':'+AKUN.uid,null)}i={uid:AKUN.uid,rev:!tamu&&c?c.rev:null,kotor:tamu||c?1:0};lsT(KA,i)}
 const ada=lokal&&lokal.month>0;let s;try{s=await rpcJ('jp_load')}catch(e){if(e.keluar||e.ganti||!ada||i.rev==null)throw e;muatG(lokal);AKUN.gagal++;awanP();if(i.kotor)setTimeout(kirimA,8000);return}
 if(s&&s.rev!==i.rev&&!(i.kotor&&i.rev!=null&&s.dev===perangkat())){if(i.kotor&&ada){muatG(lokal);AKUN.st='masuk';return bentrok({rev:s.rev,month:s.data.month,merek:s.data.merek,at:s.at})}
  lsT(KEY,s.data);ubahA({rev:s.rev,kotor:0});muatG(s.data);AKUN.blnT=s.data.month;return}
 muatG(lokal);if(s)AKUN.blnT=s.data.month;if(i.kotor)setTimeout(kirimA,50)}
// dua perangkat memainkan akun yang sama: pemain yang memilih
function bentrok(r){AKUN.pilih=true;if(mode==='play')jeda(true);const d=store.get()||{},n=(m,b)=>`${amanH(m||'Lapangan tanpa nama')}, bulan ${b}`,tg=new Date(r.at).toLocaleString('id-ID',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
 const k=kotakA(`<h2>Ada dua progres</h2><p>Akunmu sudah punya progres lain. Pilih satu untuk dilanjutkan. Yang satunya terhapus.</p><button class="btn ch" id="akS">Dari akun: ${n(r.merek,r.month)}<br><small>disimpan ${tg}</small></button><button class="btn ch alt" id="akL">Dari HP ini: ${n(d.merek,d.month)}</button><p class="ak-m" id="akM" role="status"></p>`);
 const jalan=f=>async()=>{k.querySelectorAll('button').forEach(b=>b.disabled=true);try{await f()}catch(e){k.querySelectorAll('button').forEach(b=>b.disabled=false);$('akM').textContent='Gagal terhubung. Coba lagi.'}};
 $('akS').onclick=jalan(async()=>{const s=await rpcJ('jp_load');lsT(KEY,s.data);ubahA({rev:s.rev,kotor:0});location.reload()});
 $('akL').onclick=jalan(async()=>{const s=await rpcJ('jp_save',{p_data:store.get(),p_rev:null,p_dev:perangkat(),p_force:true});ubahA({rev:s.rev,kotor:0});AKUN.pilih=false;tutupA();segarJudul();awan('Progres tersimpan di akunmu');pastikanNama()})}

// ---- nama juragan: wajib, diketik sendiri setelah login pertama, melekat di akun (trekkrgit: supabase/migrations/29_juragan_nama.sql)
const JUR={bentuk:'Pakai huruf dan angka, 3 sampai 20 karakter.',tolak:'Nama itu tidak bisa dipakai. Coba yang lain.'};
// lanjut() dipanggil setelah nama ada. Server tidak terjangkau: main dulu, ditanya lagi di kunjungan berikutnya
async function pastikanNama(lanjut){const L=lanjut||(()=>{});if(!WAJIB||infoA().jur)return L();
 let r=null;try{r=await rpcJ('jp_juragan',{})}catch(e){if(e.ganti)return}
 if(r&&r.nama)ubahA({jur:r.nama});if(!r||r.nama||!r.ok)return L();if(!AKUN.pilih)kotakNama(L)}
function kotakNama(lanjut,ganti){const isi=typeof ganti==='string'?ganti:'';ganti=ganti!=null;if(mode==='play')jeda(true);
 kotakA(`<h2>${ganti?'Ganti nama juragan':'Siapa namamu, Juragan?'}</h2><p>Nama ini tampil di samping nama lapanganmu di Klasemen Juragan. Boleh julukan, tidak perlu nama lengkap.</p>
 <label class="ak-l" for="jnN">Nama juragan</label><input class="ak-i" id="jnN" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Budi Smash" value="${amanH(isi)}">
 <p class="ak-m" id="jnM" role="alert"></p><button class="btn" id="jnS">${ganti?'Simpan':'Simpan dan lanjut'}</button>${ganti?'':'<p class="note">Bisa diganti kapan saja dari Klasemen Juragan. Emailmu tidak pernah tampil.</p>'}<button class="ak-x" id="akX">${ganti?'Batal':'Keluar dari akun'}</button>`);
 const M=t=>{$('jnM').textContent=t},b=$('jnS'),kirim=async()=>{const v=$('jnN').value.trim();if(b.disabled)return;if(v.length<3)return M(JUR.bentuk);b.disabled=true;M('');
  try{const r=await rpcJ('jp_juragan',{p_nama:v});if(!$('jnS'))return;if(!r.ok){b.disabled=false;return M(JUR[r.alasan]||JUR.tolak)}ubahA({jur:r.nama});ukur('nama_juragan',{aksi:ganti?'ganti':'isi'});snd('seru');tutupA();lanjut()}
  catch(e){if(e.ganti||!$('jnS'))return;b.disabled=false;M(e.keluar?'Kamu keluar dari akun. Muat ulang halaman, lalu masuk lagi.':'Belum tersambung. Cek internet, lalu coba lagi.')}};
 b.onclick=kirim;$('jnN').onkeydown=e=>{if(e.key==='Enter')kirim()};$('akX').onclick=()=>ganti?lanjut():kotakKeluar(()=>kotakNama(lanjut))}

// ---- masuk dan keluar
function kotakA(h){const a=$('akun');a.innerHTML=`<div class="box" role="dialog" aria-modal="true">${h}</div>`;a.hidden=false;return a}
function tutupA(){clearInterval(AKUN.intip);$('akun').hidden=true;$('akun').innerHTML=''}
// sekali per kunjungan: orang ini bermain dengan akun, lewat cara apa pun masuknya. Pasangan juragan_mulai untuk menghitung yang bertahan sampai login.
function catatMain(){if(AKUN.cm||AKUN.st!=='masuk'||!(G.month>0))return;AKUN.cm=1;ukur('main_login',{bulan:G.month})}
async function sudahMasuk(t,langsung){const j=isiToken(t);if(mode!=='title'){if(j.sub!==AKUN.uid){if(mode==='report'&&!AKUN.uid)save();return location.reload()}tutupA();AKUN.st='masuk';awan('');selarasBN();await kirimA();return pastikanNama()}
 AKUN.uid=j.sub||'';AKUN.em=j.email||'';AKUN.st='cek';segarJudul();tutupA();
 try{await cocokkan();AKUN.st='masuk'}catch(e){if(e.ganti)return;if(!e.keluar&&infoA().uid===AKUN.uid&&store.get())return luringA();AKUN.st=e.keluar?'keluar':'putus';AKUN.psn=e.keluar?'':'Progresmu belum bisa diambil. Cek internet, lalu coba lagi.'}
 hud();pasar();$('when').textContent=diMana();segarJudul();if(AKUN.st!=='masuk')return;catatMain();selarasBN();const lj=tandaL();tandaL(0);if(AKUN.pilih)return;return pastikanNama(()=>{if(mode!=='title')return;if(lj&&G.month>1)$('cont').click();else if(langsung&&!G.month)buildPage()})}
function kotakMasuk(psn){if(mode==='play')jeda(true);psn=typeof psn==='string'?psn:'';if(!TA())return muatTA().then(()=>kotakMasuk(psn),()=>awan('Login belum bisa dibuka. Ketuk di sini',()=>kotakMasuk(psn)));
 const tamu=!AKUN.uid&&G.month>1,A=TA(),em=(()=>{try{return localStorage.getItem('trekkr_auth_email')||''}catch(e){return''}})();
 kotakA(`<h2>${tamu?'Simpan progresmu':'Masuk dulu, Juragan'}</h2><p>${tamu?`Sayang kalau ${amanH(merek())} hilang. Masuk sekali, lalu lanjut ke bulan ${G.month}. Pakai akun Trekkr. Belum punya? Otomatis dibuatkan, gratis dan tanpa password.`:'Pakai akun Trekkr. Belum punya? Otomatis dibuatkan, gratis dan tanpa password. Progresmu tersimpan dan bisa dilanjutkan di HP lain.'}</p><p><b>Untuk 18 tahun ke atas, atau dengan izin orang tua.</b></p><p class="note">Setelah ini kamu memilih nama juragan. Nama itu, nama lapangan, dan labamu tampil di Klasemen Juragan, tanpa emailmu. Bisa disembunyikan kapan saja.</p>
 <div id="akG"></div><label class="ak-l" for="akE">Email</label><input class="ak-i" id="akE" type="email" inputmode="email" autocomplete="email" placeholder="email@contoh.com" value="${amanH(em)}">
 ${centangB()}
 <button class="btn alt" id="akK">Kirim kode ke email</button><p class="ak-m" id="akM" role="status"></p>
 <div id="akV" hidden><label class="ak-l" for="akO">Kode dari email</label><input class="ak-i ak-o" id="akO" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="123456"><button class="btn" id="akY">Masuk</button><p class="note">Belum ada? Cek folder spam atau promosi. Kalau kamu mengetuk link di email, kembali saja ke halaman ini.</p></div>
 <p class="note">Dengan masuk, kamu menyetujui <a href="https://trekkr.online/privacy" target="_blank" rel="noopener">Kebijakan Privasi</a> Trekkr.</p><button class="ak-x" id="akX">Nanti saja</button>`);
 const M=(t,ok)=>{const m=$('akM');if(m){m.textContent=t||'';m.classList.toggle('ok',!!ok)}};M(psn);$('akX').onclick=()=>{ukur('tunda_login',{bulan:G.month,tempat:tamu?'akhir_bulan':'judul'});tandaL(0);tutupA()};
 A.settings().then(s=>{const g=$('akG');if(!g||!s.google)return;if(dalamApp())return panelB(g,M);
  g.innerHTML='<button class="btn" id="akB">Lanjutkan dengan Google</button><p class="ak-a">atau pakai email</p>';
  $('akB').onclick=()=>{catatB($('akC').checked);try{$('akC').checked?localStorage.setItem('trekkr_auth_consent','1'):localStorage.removeItem('trekkr_auth_consent')}catch(e){}location.href=A.SUPA_URL+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+'/')}});
 $('akK').onclick=async()=>{const e=$('akE').value.trim(),b=$('akK');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))return M('Emailnya belum lengkap.');b.disabled=true;b.textContent='Mengirim…';M('');
  try{catatB($('akC').checked);await A.sendLink(e,$('akC').checked,'');if(!$('akV'))return;$('akV').hidden=false;M('Kode sudah dikirim ke '+e,1);b.textContent='Kirim ulang kode';$('akO').focus();$('akO').scrollIntoView({block:'center'});setTimeout(()=>b.disabled=false,20000);
   clearInterval(AKUN.intip);AKUN.intip=setInterval(intipMasuk,3000)}
  catch(x){if(!$('akV'))return;b.disabled=false;b.textContent='Kirim kode ke email';M(x.message&&!/fetch|HTTP/i.test(x.message)?x.message:'Gagal mengirim. Coba lagi sebentar lagi.')}};
 const cek=async()=>{const c=$('akO').value.replace(/\D/g,''),b=$('akY');if(c.length<6)return M('Kodenya 6 angka.');b.disabled=true;b.textContent='Mengecek…';
  try{await A.verifyCode($('akE').value.trim(),c);ukur('masuk',{cara:'email'});await sudahMasuk(await A.token(),true)}catch(x){if(!$('akY'))return;b.disabled=false;b.textContent='Masuk';M('Kode salah atau sudah kedaluwarsa. Coba lagi, atau kirim ulang.')}};
 $('akY').onclick=cek;$('akO').onkeydown=e=>{if(e.key==='Enter')cek()};$('akE').onkeydown=e=>{if(e.key==='Enter')$('akK').click()}}
// masuk lewat link email di tab lain: sesi Trekkr dibagi ke semua *.trekkr.online
async function intipMasuk(){if(AKUN.st!=='keluar'&&$('akun').hidden||AKUN.pilih||!TA()||!$('akV')||$('akY').disabled)return;const t=await kunciA().catch(()=>'');if(t&&$('akV')&&!$('akY').disabled&&isiToken(t).sub){clearInterval(AKUN.intip);ukur('masuk',{cara:'link'});sudahMasuk(t,true)}}
function kotakKeluar(batal){kotakA(`<h2>Keluar dari akun?</h2><p>Progresmu aman di akun ${amanH(AKUN.em)}. Di HP ini kamu juga keluar dari Trekkr dan Trekkr Academy.</p><button class="btn" id="akY">Keluar</button><button class="btn alt" id="akX">Batal</button>`);
 $('akX').onclick=()=>typeof batal==='function'?batal():tutupA();$('akY').onclick=async()=>{$('akY').disabled=true;await kirimA();if(!TA()){tutupA();return awan('Sedang offline. Keluar akun nanti saja')}const i=infoA(),d=store.get();if(i.kotor&&d)lsT(KEY+':'+AKUN.uid,{d,rev:i.rev});await Promise.race([matikanBN().catch(()=>{}),new Promise(r=>setTimeout(r,3000))]);lsT(KEY,null);lsT(KA,null);TA().clear();location.reload()}}

// ---- layar judul
let sure=false;
const tamuBoleh=()=>AKUN.st==='keluar'&&G.month<2;
function segarJudul(){const ada=!!(store.get()&&G.month>0),s=WAJIB?tamuBoleh()?'tamu':AKUN.st:'masuk',n=$('new');sure=false;$('cont').hidden=s!=='masuk'&&s!=='tamu'||!ada;n.classList.toggle('alt',!$('cont').hidden);n.classList.remove('ykn');n.disabled=s==='cek';
 n.textContent=s==='cek'?'Mengecek akun…':s==='keluar'?'Masuk untuk lanjut':s==='putus'?'Coba lagi':ada?'Mulai dari nol':'Siapa takut!';
 const a=$('akunT');a.hidden=!WAJIB||s==='cek';a.innerHTML=s==='masuk'?`<span>${amanH(AKUN.em||'Akun Trekkr')}</span><button id="akunK">Keluar</button>`:s==='putus'?amanH(AKUN.psn):s==='tamu'?'<span>Punya akun?</span><button id="akunM">Masuk</button>':'Gratis. Progresmu tersimpan di akun Trekkr.';if($('akunK'))$('akunK').onclick=kotakKeluar;if($('akunM'))$('akunM').onclick=bukaMasuk}
const bukaMasuk=()=>kunciA().catch(()=>'').then(t=>t?sudahMasuk(t,true):kotakMasuk());
// tanda di tab ini: sehabis masuk (dan halaman dimuat ulang) langsung lanjut ke Atur bulan
const tandaL=v=>{try{if(v===undefined)return sessionStorage.getItem('juragan-padel-lanjut');v?sessionStorage.setItem('juragan-padel-lanjut','1'):sessionStorage.removeItem('juragan-padel-lanjut')}catch(e){}};
// tamu yang mau masuk bulan kedua: true kalau harus login dulu
function gerbang(){if(!WAJIB||AKUN.st==='masuk'||G.month<2)return false;tandaL(1);ukur('minta_login',{bulan:G.month});bukaMasuk();return true}
// true kalau tombol di layar judul harus mengurus akun dulu
function tahanAkun(){if(!WAJIB||AKUN.st==='masuk'||tamuBoleh())return false;if(AKUN.st==='keluar'){tandaL(1);bukaMasuk()}else if(AKUN.st==='putus')mulaiAkun();return true}
const muatTA=()=>TA()?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://trekkr.online/trekkr-auth.js';s.onload=()=>TA()?ok():no({luring:1});s.onerror=()=>{s.remove();no({luring:1})};document.head.append(s)});
// pernah masuk di HP ini tapi server tidak terjangkau: lanjut dari simpanan di HP, dikirim begitu tersambung
function luringA(){const i=infoA(),d=store.get();if(i.uid&&d){AKUN.uid=i.uid;AKUN.st='masuk';muatG(d);segarJudul();awanP()}
 else{AKUN.st=i.uid||G.month>1?'putus':'keluar';AKUN.psn='Login Trekkr belum bisa dibuka. Cek internet, lalu coba lagi.';segarJudul()}}
async function mulaiAkun(){if(!WAJIB)return segarJudul();AKUN.st='cek';segarJudul();
 const tiba=await terimaB();if(tiba){segarJudul();tandaL(1)}
 let h,t;try{await muatTA();h=TA().consumeHash();t=await kunciA()}catch(e){return luringA()}
 if(t){TA().flushConsent();if(h&&h.ok)ukur('masuk',{cara:h.type?'link':'google'});return sudahMasuk(t,!!(h&&h.ok))}
 AKUN.st='keluar';segarJudul();selarasBN();if(h&&h.error)kotakMasuk('Masuk belum berhasil. Coba sekali lagi.');else if(tiba){kotakMasuk();awan(`${merek()} sudah ikut pindah`)}}
document.addEventListener('visibilitychange',()=>{if(!WAJIB)return;if(document.hidden)kirimA(true);else intipMasuk()});
addEventListener('online',()=>{if(!WAJIB)return;if(infoA().kotor)kirimA();else if(!$('awan').classList.contains('ktk'))awan('')});
