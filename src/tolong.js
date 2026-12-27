// ---------- kartu penyelamat: saat kas mulai minus, tunjukkan satu langkah yang paling menolong dan tombol untuk langsung memasangnya
// Langkahnya dicoba satu per satu ke ramalan bulan ini, jadi sarannya sesuai keadaan lapangan itu
const bulanSisa=net=>net<0?Math.max(0,Math.floor((G.cash-CFG.debtLimit)/-net)):99;
const kritisT=()=>G.month>1&&!sultanK()&&(G.cash<0||G.netL<0&&bulanSisa(G.netL)<=4);
// saat kritis, program boleh dibayar pakai paylater sampai kas minus 100: tanpa ini, yang kasnya habis tidak bisa melawan
const paylaterT=()=>kritisT()?100:0;
function langkahT(L){const nilai=(P,k)=>{const r=ramal(P);return{net:r.net,v:r.net+r.K*1.6*G.courts+(r.setia-.8)*100+(r.loyal||0)*80+(k&&tetapP(k)?hargaBuka(k)*.8:0)}},awal=nilai(L);let best=null;
 const coba=(id,t,x)=>{if(x.v>awal.v+3&&(!best||x.v>best.v))best={id,t,v:x.v,beda:x.net-awal.net}};
 for(const k in PROG)if(!L.includes(k)&&!tolak(k,L))coba('p:'+k,`Pasang ${namaP(k)} (${rp(hargaBuka(k))})`,nilai([...L,k],k));
 for(const k of L)if(!tetapP(k))coba('b:'+k,`Batalkan ${namaP(k)}, hemat ${rp(hargaBuka(k))}`,nilai(L.filter(x=>x!==k)));
 const h=G.price,f=Math.round(fair()/10)*10;for(const p of[f-20,f,f+20])if(p!==h&&p>=100&&p<=700){G.price=p;const x=nilai(L);G.price=h;coba('h:'+p,`${p>h?'Naikkan':'Turunkan'} tarif jadi Rp${p} rb`,x)}
 if(terbuka('atur'))for(const k in ATURAN){if(ATURAN[k].dr&&!G.kenal[k])continue;const a=G.atur[k];G.atur[k]=a?0:1;const x=nilai(L);G.atur[k]=a;coba('a:'+k,`${a?'Matikan':'Nyalakan'} aturan ${ATURAN[k].n}`,x)}
 return best}
function kartuTolong(L,net){if(!kritisT())return'';const s=bulanSisa(net),l=langkahT(L);if(G.tlM!==G.month){G.tlM=G.month;ukur('tolong',{aksi:'lihat',bulan:G.month})}
 return`<div class="kbr${net>=0?' enak':''}"><small>Kas ${rp(G.cash)}, bangkrut di ${rp(CFG.debtLimit)}</small><h3>${net>=0?'Rencana ini bisa menyelamatkanmu':s<1?'Bulan ini bisa jadi yang terakhir':`Bangkrut ±${s} bulan lagi`}</h3><p>${l?`Langkah yang paling menolong sekarang${l.beda>=5?`, perkiraan bulan ini membaik ${rp(Math.round(l.beda/5)*5)}`:', hasilnya terasa mulai bulan depan'}:`:net>=0?'Buka bulannya, dan ketuk court yang macet secepatnya.':'Rencanamu sudah yang paling masuk akal. Buka bulannya, ketuk court yang macet, dan jangan belanja dulu.'}</p>${l?`<button class="btn" data-tl="${l.id}" style="margin:10px 0 2px">${l.t}</button>`:''}${G.cash<40?`<p class="note">Program boleh dibayar pakai paylater sampai kas ${rp(-paylaterT())}. Bunganya 5% sebulan.</p>`:''}</div>`}
function pasangTolong(L){$('plan').querySelectorAll('[data-tl]').forEach(b=>b.onclick=()=>{const[a,x]=b.dataset.tl.split(':');ukur('tolong',{aksi:'pasang',langkah:b.dataset.tl,bulan:G.month});if(a==='p')G.siap=[...L,x];else if(a==='b')G.siap=L.filter(k=>k!==x);else if(a==='h')G.price=+x;else G.atur[x]=G.atur[x]?0:1;snd('pok');rencana()})}
