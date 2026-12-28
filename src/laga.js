// ---------- laga lawan pesaing area di tengah bulan: lawan dan taruhan dipilih di Atur strategi, strateginya ditanya selagi mengurus court, hasilnya keluar di Laporan
// Lawan juragan lain (online) tidak lewat sini: strateginya langsung dikirim saat menantang (kirimT di src/tantang.js), laganya baru main setelah dijawab, hasilnya tetap dibuka di Laporan
// G.lg.j = jadwal {n: nama pesaing area, ti tingkat taruhan, t jumlahnya, m bulan mainnya}. Satu laga tiap bulan
// R.tg = laga bulan ini {n lawan, t, tim, lw tim lawan, a strategi yang sudah dijawab, u undian [jurus lawan, angka, nomor skor], at saat ditanya}
// G.lg.s = laga lawan juragan lain yang sudah selesai di server tapi belum dibuka. G.lg.hs = hasil di laporan terakhir, untuk tombol ulasannya
// m bulan mainnya: jadwal dari bulan lain atau permainan lama dianggap tidak ada
const JAMTG=[.17,.43,.76],blnJ=()=>G.month+(mode==='play'?1:0),jadT=()=>{const j=bukuLg().j;return j&&j.n&&j.m===blnJ()?j:null},taruhJ=()=>{const j=!G.pst&&jadT();return j?j.t:0};
// uang yang benar-benar bebas dipertaruhkan: biaya program dan atlet yang sudah dipilih disisihkan dulu
const kasTg=()=>mode==='plan'?kasJr():G.cash;
function jadwalkan(t,ti){const g=bukuLg(),x=taruhT(sasaranT(),ti);g.j={n:t.v.n,ti,t:x,m:blnJ()};save();hud()}
function kartuJ(aksi){const j=jadT();return j?`<div class="lg-l"><span><b>${mode==='plan'?'Laga bulan ini':'Laga bulan depan'}: ${amanH(j.n)}</b>Taruhan ${rp(j.t)}. Strateginya ditanya di tengah bulan, hasilnya di Laporan.</span>${aksi}</div>`:''}

// ---- saat bulan dibuka: taruhannya dititipkan dulu. j.c = jadwal lawan juragan lain dari versi lama, yang belum pernah terkirim
function bukaTg(){const g=bukuLg(),j=g.j;if(!j||G.pst)return;delete g.j;if(j.m!==G.month)return;if(j.c)return say(`Tantangan ke ${j.c.nama} belum terkirim. Kirim lagi dari tab Tanding.`);const v=G.rival.find(x=>x.n===j.n);if(!v||v.tutup)return say(`${j.n} keburu tutup. Laganya batal.`);
 const t=Math.min(j.t,kasR(v));if(G.cash<t)return say(`Kasmu kurang untuk taruhan ${rp(t)}. Laganya batal.`);
 R.tg={n:j.n,t,ti:j.ti,a:[],u:[],at:JAMTG.map(x=>x*R.end),tim:timKu(),lw:timR(v),k:v.mega?null:kasR(v),d:dasarT()};G.cash-=t;
 say(`Bulan ini ada laga lawan ${R.tg.n}. Siap-siap ditanya strategi.`)}

// ---- satu pertanyaan untuk satu pasangan. Petunjuknya jurus andalan lawan, yang belum tentu dipakai
const TANDA={lob:['Hobinya lob. Burung di atas court sudah pindah pohon.','Bola mereka lebih sering di langit daripada di lapangan.'],depan:['Berdua nempel di net, seperti antre sembako.','Kalau bisa, mereka main sambil memegang net.'],
 sabar:['Semua bola dibalikin pelan. Penonton sempat pesan kopi.','Mereka tidak pernah buru-buru, termasuk waktu bayar parkir.'],kencang:['Tiap bola dipukul seperti ada dendam pribadi.','Raketnya baru, tenaganya lama. Semua dihajar.']};
const GENTING=['Set ketiga, 5-5, 40-40.','Set pertama tie-break, 6-6.','Set kedua, 4-5, giliran servis kalian.'];
// skor dari sisi pemenang yang cocok dengan situasi di atas: [kalau menang, kalau kalah]
const SKORG=[[['6-4, 3-6, 7-5','3-6, 6-4, 7-5'],['6-3, 4-6, 7-5','4-6, 6-3, 7-5']],[['7-6, 6-4','7-6, 4-6, 7-5'],['7-6, 6-3','6-7, 6-4, 6-3']],[['6-3, 7-5','6-4, 4-6, 6-2'],['6-4, 7-5','3-6, 6-4, 6-3']]];
// T.on = lawan juragan lain: skornya dari server, jadi tidak ada cerita skor sementara
function lembarT(T,i,f){const a=T.tim[i],b=T.lw[i],h=hashT(b.nama+i)%2,m=bukaS(`<small class="lg-s">Lawan ${amanH(T.n)}, partai ${i+1} dari 3</small>${T.on?`<h2>Strategi ${KAT[i].toLowerCase()}</h2><p>Mereka sudah mengirim strategi, giliranmu. <b>${amanH(a.nama)}</b> siap turun.</p>`:`<h2>Partai ${KAT[i].toLowerCase()}!</h2><p>${GENTING[i]} <b>${amanH(a.nama)}</b> menoleh ke bangku, menunggu strategimu.</p>`}<div class="lg-h main"><b>${amanH(b.nama)}</b><p>${TANDA[b.jago][h]}</p><p class="lg-d">Kekuatan ${+a.kuat} lawan ${+b.kuat}. Itu kebiasaan mereka, belum tentu dipakai sekarang.</p></div><div class="lg-o tt-o" role="group" aria-label="Strategi ${KAT[i]}">${JRS.map(k=>`<button data-st="${k}"><b>${TKL[k]}</b><small>unggul atas ${kcl(MENANGI[k]).replace('banyakin ','').replace('main ','')}</small></button>`).join('')}</div>`);
 snd('seru');m.querySelectorAll('[data-st]').forEach(x=>x.onclick=()=>{snd('pok');f(x.dataset.st)})}
const SUDAHT=['Partai putra jalan. Hasilnya nanti di Laporan.','Partai putri jalan. Coach sudah mencatat, tulisannya tidak terbaca.','Partai fixmix jalan. Ketiga hasilnya keluar di Laporan.'];
// dipanggil di dalam undi(), jadi memuat ulang halaman memunculkan pertanyaan dan undian yang sama
function tanyaT(){const T=R.tg;if(T.c){R.tg=null;return say(`Tantangan ke ${T.n} belum terkirim. Kirim lagi dari tab Tanding.`)}const i=3-T.at.length;T.at.shift();T.u[i]=[Math.random()<.45?T.lw[i].jago:one(JRS.filter(k=>k!==T.lw[i].jago)),Math.random(),Math.random()*2|0];
 lembarT(T,i,k=>{T.a[i]=k;tutupS();say(SUDAHT[i]);simpanJalan()})}
const kabarT=t=>mode==='play'?say(t):awan(t);
async function kirimDiam(arg){try{await kirimA();if(AKUN.pilih)return 0;const d=await rpcJ('jp_tantang',arg);terimaLg(d);const h=bukukanLg(d);if(h&&$('lgM'))LG.h=h;ukur('tantang',{aksi:arg.p_aksi});if(d.basi||d.tolak)return 0;simpanTenang();return 1}catch(e){return 0}}

// ---- ditantang juragan lain selagi bulan berjalan: ditawarkan tiap ganti minggu, sekali untuk tiap tantangan
function ajakT(){if(!WAJIB||G.pst||G.month<2)return 0;intipLg();const lewat=(Date.now()-LG.at)/1e3,sudah=R.tj=R.tj||[],l=masukT().find(l=>!sudah.includes(l.id)&&l.batas-lewat>180&&G.cash>=l.taruhan);if(!l||!$('modal').hidden||!$('akun').hidden)return 0;
 sudah.push(l.id);const T={n:l.lw.nama,tim:l.tim,lw:l.lw.tim,a:[],on:1};snd('seru');
 bukaS(`<h2>${amanH(l.lw.nama)} menantangmu!</h2><p>${l.lw.juragan?jurH(l.lw)+' b':'B'}ertaruh ${rp(+l.taruhan)}. Kekuatan tim mereka ${rataT(T.lw)}, timmu ${rataT(T.tim)}.</p><p class="note">Sisa ${sisaLg(l.batas-lewat)} untuk menjawab. Hasilnya keluar di Laporan.</p><button class="btn" id="tgY">Terima, atur strategi</button><button class="btn alt" id="bt">Nanti saja</button>`);
 $('bt').onclick=()=>{tutupS();say('Tantangannya menunggu di tab Tanding.')};
 const lagi=i=>lembarT(T,i,k=>{T.a[i]=k;if(i<2)return lagi(i+1);tutupS();say('Jawaban dikirim, laganya langsung main. Hasilnya nanti di Laporan.');kirimDiam({p_aksi:'jawab',p_id:l.id,p_atur:T.a}).then(ok=>{if(!ok)kabarT('Jawabannya belum terkirim. Coba lagi dari tab Tanding.')})});$('tgY').onclick=()=>lagi(0);return 1}

// ---- akhir bulan: semua hasil dibuka bersamaan. Taruhannya dicatat di L.tg supaya terlihat terpisah di rincian uang
function hitungTg(T){const v=G.rival.find(x=>x.n===T.n),hasil=T.tim.map((a,i)=>{const w=T.u[i][1]<peluangT(a,T.lw[i],T.a[i],T.u[i][0]);return[w,SKORG[i][w?0:1][T.u[i][2]]]}),m=hasil.filter(x=>x[0]).length>=2,h={u:m?T.t:-T.t,f:m?2:-1,p:m?2:0,y:m?.01:0},g=bukuLg();let bkr=0;
 if(m)G.cash+=2*T.t;if(v&&T.k!=null){if(m&&T.t>=T.k){bkr=1;v.tutup=1;v.hp=-9;v.kuda=0;v.q*=.5;g.k=(g.k||0)+1}else v.hp+=(m?-T.t:T.t)/(T.d*HDL.kas)}
 ukur('tantang',{aksi:'area',hasil:bkr?'bangkrut':m?'menang':'kalah'});
 return{menang:m,wo:false,taruhan:T.t,hasil,tim:T.tim,atur:T.a,lw:{nama:T.n,tim:T.lw,atur:T.u.map(x=>x[0])},kas:T.k==null?null:[T.k,bkr?0:Math.max(0,m?T.k-T.t:T.k+T.t)],bkr,ef:h}}
function usaiTg(l){const g=bukuLg(),p=g.t[l.id]||0,n=l.wo?0:l.menang?+l.taruhan:-l.taruhan,m=l.menang;g.t[l.id]=0;G.cash+=n+p;return{...l,ef:{u:n,f:l.wo?m?2:-2:m?3:-1,p:l.wo?+m:m?3:0,y:!l.wo&&m?.02:0,balik:l.wo?p:0}}}
function tutupTg(){const g=bukuLg(),T=R.tg,H=[];if(G.pst)return;if(T&&!T.c&&T.a.length===3)H.push(hitungTg(T));for(const l of Object.values(g.s||{}))if(g.t[l.id]!==0)H.push(usaiTg(l));g.s={};
 for(const l of H){const h=l.ef;R.log.tg=(R.log.tg||0)+h.u;nama(h.f);if(h.p)semuaPuas(h.p);if(h.y)G.loyal=lim(loyalG()+h.y,0,1);if(!l.wo&&l.tim)gerakA(l.tim,l.hasil);if(!l.wo&&!l.menang)G.invL={n:l.lw.nama,m:G.month}}
 R.tdN=keluarT().filter(l=>g.t[l.id]).map(l=>l.lw.nama).join(' dan ');R.tdH=H.length;if(H.length)g.hs=H}
function kartuTg(){const H=R.tdH?(bukuLg().hs||[]):[];if(!H.length&&!R.tdN)return'';
 return`<h3 class="jl">Hasil tanding</h3>${H.map((l,i)=>`<div class="lg-h ${l.menang?'ya':''}"><h3>${l.menang?'Menang':'Kalah'}${l.wo?' WO':' '+skorT(l)} lawan ${amanH(l.lw.nama)}</h3>${l.wo?`<p>${l.menang?'Mereka tidak menjawab dalam 6 jam.':'Kamu tidak menjawab dalam 6 jam.'}</p>`:l.hasil.map(([w,s],k)=>`<div class="lg-r"><b class="${w?'ps':'mn'}">${KAT[k]}: ${w?'menang':'kalah'} ${balikS(s,w)}</b></div>`).join('')}<p>${kapital(efekT(l.ef))}.${l.ef.balik?` Taruhan ${rp(l.ef.balik)} kembali.`:''}${l.bkr?` <b>${amanH(l.lw.nama)} bangkrut!</b>`:''}</p>${l.wo?'':`<button class="btn alt" data-ul="${i}">Lihat ulasan coach</button>`}</div>`).join('')}${R.tdN?`<p class="note">Tantanganmu ke ${amanH(R.tdN)} belum dijawab, jadi laganya belum main. Hasilnya menyusul di Laporan sesudah mereka menjawab.</p>`:''}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ul]'),l=b&&(bukuLg().hs||[])[+b.dataset.ul];if(!l)return;snd('pok');LG.lap=1;keHasil(l)});
