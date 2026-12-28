// ---------- tiga langkah akhir bulan: Laporan -> Rekomendasi -> Atur strategi, bisa maju dan mundur
// LAP: laporan bulan terakhir. h isi layar Laporan, w keadaan kas, ks cerita pemain, r rekomendasi [{l langkah, t alasan}], c catatan lain, tr tarif saat bulan ditutup.
// Disimpan di HP saja (bukan di akun), supaya setelah muat ulang pun laporannya masih bisa dibuka lagi. Hilang begitu bulan berikutnya dibuka
const LAPK='juragan-lap',kunciLap=()=>[G.runs,G.month,G.asal].join('|');
let LAP=null,LAPB=0;
function simpanLap(x){LAP=x;LAPB=1;try{x?localStorage.setItem(LAPK,JSON.stringify(x)):localStorage.removeItem(LAPK)}catch(e){}}
function adaLap(){if(!LAPB){LAPB=1;try{LAP=JSON.parse(localStorage.getItem(LAPK))}catch(e){}}return!!LAP&&LAP.k===kunciLap()&&!!LAP.h&&Array.isArray(LAP.r)}
const LANGKAH=[['lap','Laporan'],['rek','Rekomendasi'],['atur','Atur strategi']];
const alur=di=>adaLap()?`<nav class="alur" aria-label="Langkah akhir bulan">${LANGKAH.map(([k,n],i)=>`<button data-lk="${k}" ${k===di?'class="on" aria-current="step"':''}><i>${i+1}</i>${n}</button>`).join('')}</nav>`:'';
const keLangkah=k=>k==='lap'?gambarLap():k==='rek'?gambarRek():aturBulan(TAB);
const pasangAlur=e=>e.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;snd('pok');ukur('langkah_bulan',{ke:b.dataset.lk,bulan:G.month});keLangkah(b.dataset.lk)});

// ---------- 1. Laporan
function gambarLap(){const e=$('report');e.innerHTML=alur('lap')+LAP.h;show('report');e.dataset.di='lap';pasangAlur(e);pasangPamer(e);pasangMuka(e);$('toRek').onclick=()=>{ukur('langkah_bulan',{ke:'rek',bulan:G.month});gambarRek()}}

// ---------- 2. Rekomendasi: cerita pemain, paling banyak tiga saran, lalu catatan. Hanya untuk dibaca, menerapkannya di Atur strategi
// S dari sebabBulan, urut dari yang paling mendesak. Topik yang sama tidak diulang di catatan
function susunRek(x,srn){const r=[],pakaiT=new Set,ada=l=>r.some(y=>y.l===l||y.l[0]===l[0]&&'ht'.includes(l[0])),muat=l=>l[0]!=='p'||r.filter(y=>y.l[0]==='p').length<Math.min(2,slot())&&!tolak(l.slice(2),r.filter(y=>y.l[0]==='p').map(y=>y.l.slice(2))),T=(l,t,k)=>{if(r.length<3&&l&&!ada(l)&&muat(l)){const sama=r.map(y=>y.t).join(' ');r.push({l,t:t.split(/(?<=\.) (?=[A-Z])/).filter(z=>!sama.includes(z)).join(' ')});pakaiT.add(k)}};
 for(const s of x.S||[])T(s.l,s.t,s.k);for(const k of KK)if(terbuka(k)&&!aktifK(k))T('p:'+k,KUNCI[k].m,'kunci');
 if(r.some(y=>y.l[0]==='p'&&!KUNCI[y.l.slice(2)]))pakaiT.add('prog');return[r,srn.filter(s=>!pakaiT.has(s[2])).slice(0,3).map(s=>s[1])]}
// tanda di kartu program, supaya yang baru dibaca gampang ditemukan
const saranL=k=>adaLap()&&LAP.r.some(x=>x.l==='p:'+k)?'<i class="bru srn">Disarankan</i>':'';
const efekSol=l=>{const[a,x]=l.split(':');return a==='p'?`${x==='komunitas'&&kurangM()?`Kurang ${kurangM()} member lagi untuk bikin turnamen. Sebagian komunitas biasanya jadi member`:RKS[x]||PROG[x].e}. Biaya ${rp(hargaBuka(x))}.`:a==='b'?`Hemat ${rp(hargaBuka(x))} bulan depan.`:a==='h'?`Dari Rp${LAP.tr} rb jadi Rp${x} rb per jam.`:a==='a'?`${ATURAN[x].b(G)?`Hemat ${rp(ATURAN[x].b(G))} per bulan. `:''}Bisa dinyalakan lagi kapan saja.`:a==='n'?`${sukaS(x)}${ATURAN[x].b(G)?`Biaya ${rp(ATURAN[x].b(G))} per bulan`:'Tanpa biaya'}, ada di Aturan main.`:a==='f'?efekF(UPS.find(u=>u.k===x)):a==='l'?'Satu laga tiap bulan. Menang: kas, nama klub, dan loyalitas member naik. Kalah: taruhannya melayang. Ada di tab Tanding.':a==='d'?`Kasmu cukup untuk ±${num(G.cash/Math.max(1,biayaTetap()),1)} bulan biaya. Jangan tambah biaya baru, biarkan program yang sudah jalan bekerja.`:{bangun:'Court, fasilitas, dan karyawan ada di sana.',klub:'Pinjaman, sponsor, dan target ada di sana.',tanding:'Atlet, turnamen, dan lawanmu ada di sana.'}[x]};
// kelompok paling kesal yang menyukainya, supaya jelas untuk siapa
const sukaS=k=>{const p=puasG(),i=[...GK.keys()].filter(i=>RASA[k][i]>=4).sort((a,b)=>p[GK[a]]-p[GK[b]])[0];return i==null?'':`Disukai kelompok ${GRUP[GK[i]].n}, yang sekarang puas ${Math.round(p[GK[i]])}%. `};
const efekF=u=>`${sukaS(u.k)}Modal ${rp(u.c)}${u.g?`, biaya ${rp(u.g)} per bulan`:''}.`;
const namaSol=l=>l[0]==='t'?`Cek tab ${kapital(l.slice(2))}`:teksSol(l).replace(/( dari)? bulan \d+$/,'');
function gambarRek(){const e=$('report'),[ml,lk]=kartuMenuju(LAP.r),R0=LAP.r.filter(x=>x!==lk),masuk=WAJIB&&AKUN.st!=='masuk';
 e.innerHTML=`${alur('rek')}<div class="top"><div><small>Dari hasil bulan ${G.month-1}</small><h2>Rekomendasi bulan ${G.month}</h2></div></div><div class="body">${LAP.ks||''}${ml}
 ${R0.length?`<h3 class="jl">${lk?'Saran lain':'Yang sebaiknya dilakukan'}</h3>${R0.map((x,i)=>`<div class="rk1${i||lk===LAP.r[0]?'':' utm'}">${i||lk===LAP.r[0]?'':'<small>Paling perlu</small>'}<b>${namaSol(x.l)}</b><em>${efekSol(x.l)}</em>${x.t?`<p>${x.t}</p>`:''}</div>`).join('')}`:lk?'':'<div class="goal"><h3>Tidak ada yang mendesak</h3><p>Lanjutkan rencanamu, dan jaga pemain tetap betah.</p></div>'}
 ${kotakSaran({st:LAP.w,t:LAP.c},3,LAP.c.length?'Catatan lain':'Kondisi kas')}</div>
 <div class="foot"><button class="btn" id="toShop">${masuk?'Simpan dan lanjut':'Atur strategi'}</button></div>`;
 show('report');e.dataset.di='rek';e.querySelectorAll('[data-ml]').forEach(i=>i.src=lencana(+i.dataset.ml,150));e.querySelector('.body').scrollTop=0;pasangAlur(e);$('toShop').onclick=()=>aturBulan()}
