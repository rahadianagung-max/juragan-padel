// ---------- bulan yang sedang berjalan ikut disimpan, jadi memuat ulang halaman melanjutkan dari titik terakhir, bukan mengulang bulannya
// Bentuknya: simpanan awal bulan + jalan:{G,R}. Data awal bulan tetap di paling luar, jadi klasemen dan ringkasan di server tidak berubah
// JALAN: bulan berjalan yang ditemukan saat simpanan dimuat (muatG). save() di luar bulan berjalan menghapusnya dengan sendirinya
let JALAN=null,dasarJ='',jamJ=0;
const dasarBln=()=>{const d=store.get();if(!d||d.month!==G.month)return'';delete d.jalan;return JSON.stringify(d)};
// kirim: sekalian ke server. Jangan dipanggil saat ada pertanyaan yang belum dijawab, supaya pertanyaannya tidak hilang
function simpanJalan(kirim){if(mode!=='play'||!R||!R.bb)return;jamJ=0;if(!dasarJ&&!(dasarJ=dasarBln()))return;try{localStorage.setItem(KEY,dasarJ.slice(0,-1)+',"jalan":'+JSON.stringify({G,R})+'}')}catch(e){return}if(kirim)catatSimpan()}
const simpanTenang=kirim=>{if($('modal').hidden)simpanJalan(kirim)};
const detakJ=dt=>{if((jamJ+=dt)>2)simpanTenang()};
// kejadian acak di tengah bulan: disimpan tepat sebelumnya, lalu diundi dengan bibit yang ikut tersimpan. Muat ulang memunculkan kejadian yang sama
function undi(f){simpanJalan();const asli=Math.random;let a=(R.bb+R.un++*7919)>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=asli;if(!$('modal').hidden&&performance.now()-SU.akhir>150)snd('drama')}}
function lanjutJalan(){const j=JALAN;JALAN=null;if(gerbang()){JALAN=j;return}
 try{if(!j.R.bb||!j.R.courts.length||!j.R.log)throw 0;muatG(j.G);R=j.R}catch(e){muatG(store.get());JALAN=null;R=null;return G.month===1&&!G.buka?rencana():shop()}
 dasarJ='';hide();floats=[];viewT=null;trayKey='';mode='play';paused=false;beku=true;last=0;lapisJeda();$('spd').textContent=speed+'x';tray();hud();pasar();hint('Lanjut dari titik terakhir',5);ukur('lanjut_bulan',{bulan:G.month})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)simpanTenang(1)});addEventListener('pagehide',()=>simpanTenang());
