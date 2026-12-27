// ---------- Klasemen Juragan: papan rekor laba antar pemain, otomatis untuk yang sudah masuk, bisa disembunyikan
// Data dari fungsi jp_klasemen, jp_klasemen_baris, dan jp_ikut (trekkrgit: supabase/migrations/26 sampai 30). Angkanya dihitung di browser: seru-seruan, bukan untuk hadiah.
const KLA={d:null,tab:'terkaya',v:{}};
const catatTahun=()=>{if(G.month===13)G.l12=G.life}; // total laba di akhir bulan 12, untuk papan Tahun Pertama
const posKla=()=>{const a=KLA.d&&KLA.d.aku;return a&&a.no?`Kamu nomor ${a.no} dari ${KLA.d.jumlah}`:'Adu laba dengan juragan lain'};
const tombolKla=()=>WAJIB?`<button class="btn alt klb" data-klas><span>Klasemen Juragan<small>${posKla()}</small></span></button>`:'';
const teksKla=()=>{const d=KLA.d,a=d&&d.aku;return a&&a.no&&d.buka?`${a.juragan?`Juragan ${amanT(a.juragan)} (${amanT(a.nama)})`:amanT(a.nama)} nomor ${a.no} dari ${d.jumlah} di Klasemen Juragan Padel. Rekor laba ${rp(a.laba)}${a.no_bep?`, balik modal di bulan ke-${+a.bep}`:''}. Emang lo bisa nyalip? ${ALAMAT}?dari=wa`.replace(/\u00a0/g,' '):''};
const amanT=s=>String(s).replace(/[*_~`]/g,'');
const jurH=x=>x.juragan?`Juragan ${amanH(x.juragan)}`:'';
function barisKla(x){return`<li class="${x.aku?'aku':''}"><b>${x.no}</b><div><strong>${amanH(x.nama)}</strong><small>${x.juragan?`<b>${jurH(x)}</b>, `:''}${x.juragan?'level':'Level'} ${lim(x.level,1,7)}${x.court?`, ${x.court} court`:''}${x.cabang?`, ${x.cabang} cabang`:''}</small></div>${x.laba==null?`<em>Bulan ${+x.bulan}</em>`:`<em class="${x.laba<0?'m':''}">${rp(+x.laba)}</em>`}</li>`}
const TABK={terkaya:['Juragan Terkaya','Rekor total laba sepanjang masa.',''],tahun:['Tahun Pertama','Total laba di akhir bulan 12. Semua dibandingkan di umur yang sama.','Belum ada yang tamat tahun pertama. Jadi yang pertama?'],bep:['Tercepat balik modal','Bulan ke berapa biaya bangunnya kembali. Kalau sama, court terbanyak menang.','Belum ada yang balik modal sejak papan ini dibuka. Jadi yang pertama?']};
const belumB=()=>{const g=G.pst?diPusat(()=>[G.bepM,G.bepNo]):[G.bepM,G.bepNo];return g[0]&&!g[1]?'Modalmu sudah kembali sebelum balapan ini dicatat. Main dari awal untuk masuk papan ini.':'Kamu masuk papan ini begitu modal bangunmu kembali. Progresnya ada di laporan bulanan.'};
// Yang tampil: 3 besar + 5 peringkat di sekitar pemain. t = baris atas (1..t), a..b = jendela di sekitar pemain (kosong kalau sudah menyambung), r = baris per nomor.
const NOK={terkaya:['no','jumlah'],tahun:['no12','jumlah12'],bep:['no_bep','jumlah_bep']};
function siapV(k){if(KLA.v[k])return KLA.v[k];const d=KLA.d,L=d[k]||[],r={};for(const x of[...L,...(d.dekat&&d.dekat[k]||[])])r[x.no]=x;
 const me=d.aku&&d.aku[NOK[k][0]]||0,n=Math.max(d[NOK[k][1]]||0,L.length),v=KLA.v[k]={r,n,me,t:Math.min(me?8:10,n),a:0,b:0};
 if(me>6){v.t=3;v.b=Math.min(n,me+2);v.a=v.b-4;for(let i=v.a;i<=v.b;i++)if(!r[i]){v.t=Math.min(10,n);v.a=v.b=0;break}}return sambungV(v)}
// jeda 1 atau 2 baris lebih baik langsung diisi daripada diberi tombol
function sambungV(v){if(v.a){while(v.a-v.t<=3&&v.a-v.t>1&&v.r[v.t+1])v.t++;if(v.a<=v.t+1){v.t=v.b;v.a=v.b=0}}return v}
const rentangV=(v,atas)=>atas?[Math.max(v.t+1,v.a-10),v.a-1]:[(v.b||v.t)+1,Math.min(v.n,(v.b||v.t)+10)];
function kejarKla(k){const v=siapV(k),a=v.me&&v.r[v.me],x=v.r[v.me-1],y=v.r[2];if(k!=='terkaya'||!a||a.laba==null)return'';
 if(v.me===1)return y?`Kamu di puncak. ${amanH(y.nama)} mengejar, selisihnya ${rp(a.laba-y.laba)}.`:'';if(!x)return'';const s=x.laba-a.laba;
 return s<.1?`Selisihnya tipis sekali dengan ${amanH(x.nama)}. Salip!`:`Rekormu kurang ${rp(s)} lagi untuk menyalip ${amanH(x.nama)}.`}
function daftarKla(k){const v=siapV(k),ol=(a,b)=>{let h='';for(let i=a;i<=b;i++)if(v.r[i])h+=barisKla(v.r[i]);return`<ol class="kll">${h}</ol>`},tb=atas=>{const[a,b]=rentangV(v,atas);return b<a?'':`<button class="kl-j" data-ks="${atas?1:0}">Lihat ${b-a+1} di ${atas?'atasnya':'bawahnya'}</button>`},j=kejarKla(k);
 return ol(1,v.t)+(v.a?tb(1)+ol(v.a,v.b):'')+tb(0)+(j?`<p class="kl-s">${j}</p>`:'')}
async function geserKla(e,atas){const k=KLA.tab,d=KLA.d,v=siapV(k),[a,b]=rentangV(v,atas),kurang=[];for(let i=a;i<=b;i++)if(!v.r[i])kurang.push(i);
 if(kurang.length){e.disabled=true;e.textContent='Mengambil...';try{const L=await rpcJ('jp_klasemen_baris',{p_papan:k,p_dari:kurang[0],p_sampai:kurang[kurang.length-1]});for(const x of L)if(!(x.aku&&v.me&&x.no!==v.me))v.r[x.no]=x;if(!atas&&!L.length)v.n=a-1}
  catch(x){if(!x.ganti&&e.isConnected){e.disabled=false;e.textContent=x.keluar?'Masuk lagi dulu':'Butuh internet. Coba lagi'}return}}
 if(atas)v.a=a;else if(v.b)v.b=Math.min(b,v.n);else v.t=Math.min(b,v.n);sambungV(v);ukur('klasemen',{aksi:atas?'atas':'bawah'});
 if(KLA.d!==d||KLA.tab!==k||!e.isConnected)return;
 // baris yang tadi terlihat tetap di tempatnya, jadi yang baru muncul tepat di atasnya
 const q=()=>[...$('akun').querySelectorAll('.kll li')].find(l=>+l.firstChild.textContent===b+1),y0=atas&&q()?q().getBoundingClientRect().top:0,s=$('akun').firstChild.scrollTop;gambarKla();const w=$('akun').firstChild;w.scrollTop=s;if(atas&&q())w.scrollTop+=q().getBoundingClientRect().top-y0}
function papanKla(){const d=KLA.d,k=KLA.tab,L=d[k]||[],a=d.aku,x=!a?'':k==='tahun'&&!a.no12?'Kamu masuk papan ini setelah menyelesaikan bulan 12.':k==='bep'&&!a.no_bep?belumB():'';
 return`<div class="mini klt">${Object.entries(TABK).map(([i,v])=>`<button data-kt="${i}" class="${i===k?'on':''}">${v[0]}</button>`).join('')}</div><p class="note">${TABK[k][1]}</p>${L.length?daftarKla(k):`<p class="note"><b>${TABK[k][2]}</b></p>`}${x?`<p class="note">${x}</p>`:''}`}
function gambarKla(){const d=KLA.d,a=d.aku,n=d.jumlah,kr=d.min-n;
 kotakA(`<h2>Klasemen Juragan</h2>${a?`<div class="goal klk">${a.sembunyi?'<p>Nama lapanganmu disembunyikan pengelola. Ganti namanya, lalu hubungi admin Trekkr.</p>':a.no?`<h3>${d.buka?`Kamu nomor ${a.no} dari ${n}`:'Kamu sudah tercatat'}</h3><p>${a.juragan?jurH(a)+', ':''}${amanH(a.nama)}, rekor laba ${rp(+a.laba)}${a.no12?`. Tahun Pertama: nomor ${a.no12}`:''}${a.no_bep?`. Tercepat balik modal: nomor ${a.no_bep}, bulan ke-${+a.bep}`:''}</p>`:'<h3>Kamu sudah tercatat</h3><p>Rekormu muncul setelah bulan berikutnya selesai.</p>'}<button class="kl-n" id="klN">${a.juragan?'Ganti nama juragan':'Isi nama juragan'}</button></div>`:d.tutup?'<div class="goal klk"><h3>Lapanganmu tersembunyi</h3><p>Pemain lain tidak melihat nama dan labamu.</p></div>':'<div class="goal klk"><h3>Kamu belum tercatat</h3><p>Otomatis muncul begitu progresmu tersimpan di akun.</p></div>'}
 ${d.buka?papanKla():`<p>${n?`Baru ${n} juragan yang tercatat.`:'Belum ada yang tercatat.'} Papannya dibuka setelah ada ${d.min} juragan${kr>0&&n?`, kurang ${kr} lagi`:''}.</p>`}
 ${a?`<a class="btn wa" data-wa="klasemen" href="https://wa.me/" target="_blank" rel="noopener">${d.buka&&a.no?'Pamer posisi di WhatsApp':'Ajak teman jadi saingan'}</a>`:d.tutup?'<button class="btn" id="klI">Tampilkan lapangan saya</button>':''}
 <div class="tk"><h3>Mau klasemen beneran buat klubmu?</h3><p>Trekkr Leaderboard mencatat ranking pemain dari pertandingan asli.</p>${tautP('papan','klasemen')}</div>
 ${G.month>1&&(mode==='shop'||mode==='plan')?'<button class="btn alt" data-liga>Tantang salah satunya</button>':''} <p class="note">Buat seru-seruan, tanpa hadiah. Yang terlihat pemain lain hanya nama juragan, nama lapangan, level, court, cabang, dan laba. <a href="https://trekkr.online/privacy" target="_blank" rel="noopener">Kebijakan Privasi</a></p>${a?'<button class="kl-k" id="klK">Sembunyikan lapangan saya</button>':''}<p class="ak-m" id="klP" role="alert" hidden></p><button class="ak-x" id="akX">Tutup</button>`);
 $('akX').onclick=tutupKla;if($('klN'))$('klN').onclick=()=>kotakNama(bukaKla,a.juragan||'');$('akun').querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{const y=$('akun').firstChild.scrollTop;KLA.tab=b.dataset.kt;gambarKla();$('akun').firstChild.scrollTop=y});$('akun').querySelectorAll('[data-ks]').forEach(b=>b.onclick=()=>geserKla(b,+b.dataset.ks));
 if($('klI'))$('klI').onclick=()=>ubahKla(true,$('klI'));
 if($('klK'))$('klK').onclick=e=>{const b=e.currentTarget;if(!b.dataset.y){b.dataset.y=1;b.textContent='Yakin? Rekormu di klasemen dihapus. Ketuk lagi';return}ubahKla(false,b)}}
function tutupKla(){tutupA();const b=document.querySelector('#shop .klb small');if(b)b.textContent=posKla()}
async function ubahKla(ikut,b){b.disabled=true;try{if(ikut){await kirimA();if(AKUN.pilih)return}KLA.d=await rpcJ('jp_ikut',{p_ikut:ikut});KLA.v={};ukur('klasemen',{aksi:ikut?'tampil':'sembunyi'});if(ikut)snd('seru');if($('klP'))gambarKla()}
 catch(e){if(e.ganti||!$('klP'))return;b.disabled=false;$('klP').hidden=false;$('klP').textContent=e.keluar?'Kamu keluar dari akun. Masuk lagi dulu.':e.kode?'Progresmu belum sampai ke server. Coba lagi sebentar.':'Belum tersambung. Cek internet, lalu coba lagi.'}}
async function bukaKla(){ukur('klasemen',{aksi:'buka'});kotakA('<h2>Klasemen Juragan</h2><p id="klM">Mengambil klasemen...</p><button class="ak-x" id="akX">Tutup</button>');$('akX').onclick=tutupKla;
 try{await Promise.race([kirimA(),new Promise(r=>setTimeout(r,4000))]);if(AKUN.pilih||!$('klM'))return;const d=await rpcJ('jp_klasemen');KLA.d=d;KLA.v={};if($('klM'))gambarKla()}
 catch(e){if(e.ganti||!$('klM'))return;$('klM').textContent=e.keluar?'Kamu keluar dari akun. Masuk lagi dulu, lalu buka klasemennya.':'Klasemen butuh internet. Cek sambungan, lalu coba lagi.';const b=document.createElement('button');b.className='btn';b.textContent=e.keluar?'Masuk':'Coba lagi';b.onclick=e.keluar?()=>kotakMasuk():bukaKla;$('klM').after(b)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-klas]'))bukaKla()});
