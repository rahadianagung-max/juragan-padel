// ---------- tiga langkah akhir bulan: Laporan -> Rekomendasi -> Atur bulan, bisa maju dan mundur
// LAP: laporan bulan terakhir. h isi layar Laporan, w keadaan kas, r rekomendasi [{l langkah, t alasan}], c catatan lain, tr tarif saat bulan ditutup.
// Disimpan di HP saja (bukan di akun), supaya setelah muat ulang pun laporannya masih bisa dibuka lagi. Hilang begitu bulan berikutnya dibuka
const LAPK='juragan-lap',kunciLap=()=>[G.runs,G.month,G.asal].join('|');
let LAP=null,LAPB=0;
function simpanLap(x){LAP=x;LAPB=1;try{x?localStorage.setItem(LAPK,JSON.stringify(x)):localStorage.removeItem(LAPK)}catch(e){}}
function adaLap(){if(!LAPB){LAPB=1;try{LAP=JSON.parse(localStorage.getItem(LAPK))}catch(e){}}return!!LAP&&LAP.k===kunciLap()&&!!LAP.h&&Array.isArray(LAP.r)}
const LANGKAH=[['lap','Laporan'],['rek','Rekomendasi'],['atur','Atur bulan']];
const alur=di=>adaLap()?`<nav class="alur" aria-label="Langkah akhir bulan">${LANGKAH.map(([k,n],i)=>`<button data-lk="${k}" ${k===di?'class="on" aria-current="step"':''}><i>${i+1}</i>${n}</button>`).join('')}</nav>`:'';
const keLangkah=k=>k==='lap'?gambarLap():k==='rek'?gambarRek():aturBulan(TAB);
const pasangAlur=e=>e.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;snd('pok');ukur('langkah_bulan',{ke:b.dataset.lk,bulan:G.month});keLangkah(b.dataset.lk)});

// ---------- 1. Laporan
function gambarLap(){const e=$('report');e.innerHTML=alur('lap')+LAP.h;show('report');e.dataset.di='lap';pasangAlur(e);pasangPamer(e);$('toRek').onclick=()=>{ukur('langkah_bulan',{ke:'rek',bulan:G.month});gambarRek()}}

// ---------- 2. Rekomendasi: paling banyak tiga langkah yang bisa dipasang di sini, sisanya catatan
// S dari sebabBulan, urut dari yang paling mendesak. Topik yang sama tidak diulang di catatan
function susunRek(x,srn){const r=[],pakaiT=new Set,ada=l=>r.some(y=>y.l===l||y.l[0]===l[0]&&'ht'.includes(l[0])),muat=l=>l[0]!=='p'||r.filter(y=>y.l[0]==='p').length<Math.min(2,slot())&&!tolak(l.slice(2),r.filter(y=>y.l[0]==='p').map(y=>y.l.slice(2))),T=(l,t,k)=>{if(r.length<3&&l&&!ada(l)&&muat(l)){const sama=r.map(y=>y.t).join(' ');r.push({l,t:t.split(/(?<=\.) (?=[A-Z])/).filter(z=>!sama.includes(z)).join(' ')});pakaiT.add(k)}};
 for(const s of x.S||[])T(s.l,s.t,s.k);for(const k of KK)if(terbuka(k)&&!aktifK(k))T('p:'+k,KUNCI[k].m,'kunci');
 if(r.some(y=>y.l[0]==='p'&&!KUNCI[y.l.slice(2)]))pakaiT.add('prog');return[r,srn.filter(s=>!pakaiT.has(s[2])).slice(0,3).map(s=>s[1])]}
const siapAtur=()=>G.siapM===G.month,daftarSol=()=>(G.sol||'').split(',').filter(Boolean);
// sebelum Atur bulan dibuka, pilihannya dititipkan di G.sol. Sesudahnya langsung mengubah rencana, jadi tandanya selalu sama dengan isi rencana
const terpasang=l=>{const[a,x]=l.split(':');return!siapAtur()?daftarSol().includes(l):a==='p'?G.siap.includes(x)||!!jalan(x):a==='b'?!G.siap.includes(x):a==='h'?G.price===+x:a==='a'?!G.atur[x]:false};
function pasangSol(l){const[a,x]=l.split(':'),on=terpasang(l);
 if(!siapAtur()){G.sol=(on?daftarSol().filter(y=>y!==l):[...daftarSol(),l]).join(',');return''}
 if(a==='p'){if(jalan(x))return'Programnya sudah jalan.';if(on)G.siap=G.siap.filter(k=>k!==x);else{const t=tolak(x,G.siap);if(t)return`Belum bisa dipasang: ${kecilK(t)}. Ubah pilihanmu di Atur bulan.`;G.siap=[...G.siap,x]}}
 else if(a==='b'){if(!on)G.siap=G.siap.filter(k=>k!==x);else{const t=tolak(x,G.siap);if(t)return`Belum bisa dikembalikan: ${kecilK(t)}.`;G.siap=[...G.siap,x]}}
 else if(a==='h')G.price=on?LAP.tr:+x;else if(a==='a')G.atur[x]=on?1:0;return''}
const efekSol=l=>{const[a,x]=l.split(':');return a==='p'?`${RKS[x]||PROG[x].e}. Biaya ${rp(hargaBuka(x))}.`:a==='b'?`Hemat ${rp(hargaBuka(x))} bulan depan.`:a==='h'?`Dari Rp${LAP.tr} rb jadi Rp${x} rb per jam.`:a==='a'?`${ATURAN[x].b(G)?`Hemat ${rp(ATURAN[x].b(G))} per bulan. `:''}Bisa dinyalakan lagi kapan saja.`:{bangun:'Court, fasilitas, dan karyawan ada di sana.',klub:'Pinjaman, sponsor, dan target ada di sana.',tanding:'Atlet, turnamen, dan lawanmu ada di sana.'}[x]};
const namaSol=l=>l[0]==='t'?`Cek tab ${kapital(l.slice(2))}`:teksSol(l).replace(/( dari)? bulan \d+$/,'');
const tombolSol=l=>l[0]==='t'?'Buka':terpasang(l)?'Terpasang':l[0]==='p'?'Pasang':l[0]==='b'?'Lepas':l[0]==='h'?'Ubah':'Matikan';
let pesanR='';
function gambarRek(){const e=$('report'),y=e.dataset.di==='rek'&&!e.hidden&&e.querySelector('.body')?e.querySelector('.body').scrollTop:0,R0=LAP.r,masuk=WAJIB&&AKUN.st!=='masuk';
 e.innerHTML=`${alur('rek')}<div class="top"><div><small>Dari hasil bulan ${G.month-1}</small><h2>Rekomendasi bulan ${G.month}</h2></div></div><div class="body">
 ${R0.length?`<p class="rkp">Pasang yang kamu setuju. Semuanya masih bisa diubah di Atur bulan.</p>${R0.map((x,i)=>{const on=x.l[0]!=='t'&&terpasang(x.l);return`<div class="rk1${i?'':' utm'}${on?' ya':''}">${i?'':'<small>Paling perlu</small>'}<div class="rkh"><div><b>${namaSol(x.l)}</b><em>${efekSol(x.l)}</em></div><button class="urk${on?' ya':''}" ${i?'':'id="sol"'} data-sol="${i}" aria-pressed="${on}">${tombolSol(x.l)}</button></div>${x.t?`<p>${x.t}</p>`:''}${pesanR&&pesanR[0]===i?`<p class="us" role="status">${pesanR[1]}</p>`:''}</div>`}).join('')}`:'<div class="goal"><h3>Tidak ada yang mendesak</h3><p>Lanjutkan rencanamu, dan jaga pemain tetap betah.</p></div>'}
 ${kotakSaran({st:LAP.w,t:LAP.c},3,LAP.c.length?'Catatan lain':'Kondisi kas')}</div>
 <div class="foot dua3"><button class="btn alt" id="balikL">Laporan</button><button class="btn" id="toShop">${masuk?'Simpan dan lanjut':'Atur bulan '+G.month}</button></div>`;
 pesanR='';show('report');e.dataset.di='rek';e.querySelector('.body').scrollTop=y;pasangAlur(e);$('balikL').onclick=()=>{snd('pok');gambarLap()};$('toShop').onclick=()=>aturBulan();
 e.querySelectorAll('[data-sol]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sol,l=R0[i].l;if(l[0]==='t'){ukur('solusi',{langkah:l,bulan:G.month});return aturBulan(l.slice(2))}
  const t=pasangSol(l);pesanR=t?[i,t]:'';if(!t&&terpasang(l))ukur('solusi',{langkah:l,bulan:G.month});save();snd(t?'bad':'pok');gambarRek()})}
