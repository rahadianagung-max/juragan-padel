// ---------- jendela panjang: tombol Kembali selalu terlihat di bawah, tidak perlu menggulir sampai habis
const amatiKaki=()=>new MutationObserver(()=>{const b=$('mbox').lastElementChild;if(!b||b.tagName!=='BUTTON'||!/^(Kembali|Tutup|Siap)$/.test(b.textContent.trim()))return;const k=document.createElement('div');k.className='kakiM';b.style.marginTop='';b.before(k);k.append(b)}).observe($('mbox'),{childList:true});
// ---------- HP diputar menyamping: layarnya terlalu pendek, jadi game dijeda dan minta diputar balik
const miringL=matchMedia('(orientation:landscape) and (max-height:480px) and (min-width:560px) and (pointer:coarse)');
const cekMiring=()=>{$('miring').hidden=!miringL.matches;if(miringL.matches&&mode==='play'&&!beku)jeda(true)};
function mulaiRapi(){amatiKaki();miringL.addEventListener('change',cekMiring);cekMiring()}
// ---------- label di peta tidak saling menutupi: yang datang belakangan bergeser. arah -1 ke atas, 1 ke bawah
let LBLP=[];
function lega(x,y,w,h,arah=-1){for(let n=0;n<6;n++){const t=LBLP.find(r=>Math.abs(r[0]-x)<(r[2]+w)/2&&Math.abs(r[1]-y)<(r[3]+h)/2);if(!t)break;y=t[1]+arah*((t[3]+h)/2+1)}LBLP.push([x,y,w,h]);return y}
// ---------- kenapa bisa tutup: dibaca dari 6 bulan terakhir (G.rw: terisi, impas, laba, jumlah kunci menyala)
function catatRw(){const p=x=>Math.round(x*100);G.rw=[...(G.rw||[]),[p(R.occ),p(R.be),Math.round(R.net),KK.filter(k=>aktifK(k)).length]].slice(-6)}
function sebabTutup(o,kudeta){const w=o.rw||[],n=w.length,rt=i=>Math.round(w.reduce((s,x)=>s+x[i],0)/n),lama=n>1?`${n} bulan terakhir`:'Bulan terakhir';
 if(!n)return{t:'Kasnya habis sebelum court sempat ramai.',s:'Pasang Padel academy sejak bulan 1',d:'Pemain yang punya tujuan datang lagi tanpa disuruh.'};
 const occ=rt(0),be=rt(1),tanpa=w.filter(x=>!x[3]).length,rugi=w.filter(x=>x[2]<0).length,sepi=occ<be;
 const t=`${lama} court rata-rata terisi ${occ}%, ${sepi?'padahal impasnya':'sudah di atas impas'} ${be}%. `+(tanpa?`${tanpa===n?n>1?'Semuanya':'Itu pun':tanpa+' bulan di antaranya'} tanpa Academy, Leaderboard, Liga, atau turnamen, jadi pemain tidak punya alasan balik.`:sepi?'Programnya jalan, tapi belum cukup orang yang bertahan.':`Tapi ${rugi} bulan tetap tekor, karena biaya dan cicilannya terlalu besar.`)+(kudeta?' Investor tidak kebagian setoran.':'');
 const[s,d]=tanpa*2>=n?['Pasang Padel academy sejak bulan 1','Pemain yang punya tujuan datang lagi tanpa disuruh.']:!sepi?['Mulai dengan court lebih sedikit','Cicilan lebih ringan, jadi bulan sepi tidak langsung bikin kas habis.']:puasG&&rataPuasG(o)<60?['Jaga pemain tetap puas di atas 60%','Pemain yang kesal bolos, sebanyak apa pun programmu.']:['Sambungkan programnya','Academy melatih, Liga mengukur, Leaderboard bikin mereka mengejar. Satu saja tidak cukup.'];
 return{t,s,d}}
const rataPuasG=o=>{const v=Object.values(o.puas||{}).filter(x=>typeof x==='number');return v.length?v.reduce((a,b)=>a+b,0)/v.length:60};
