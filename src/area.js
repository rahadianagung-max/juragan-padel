// ---------- satu area, banyak lapangan: 5 sampai 10 tempat padel berebut pemain yang sama
// pes (di LOC dan KOTA): lapangan lain yang sudah buka saat kamu datang. maks: pesaing terbanyak, k: daya tarik satu pesaing biasa
// pasar + tiap: besarnya kue pemain. Area yang ramai lapangan punya kue lebih besar, tapi tidak bertambah kalau pesaing baru datang.
const AREA={maks:9,k:.8,pasar:1,tiap:.67,jeda:[2,3.99],lama:[6,16]};
const kueA=l=>AREA.pasar+AREA.tiap*LOC[l].pes;
// kekuatan di pasar, skala 0 sampai 1 ke atas: porsi pengunjung dikali besarnya kue. pangsa() tetap angka yang dilihat pemain
const porsi=()=>lim(pangsa().me*kueA(G.loc),0,1.3);
const nomorA=(s=pangsa())=>1+s.rv.filter(x=>x>s.me).length,totalA=()=>G.rival.length+1;
// satu lapangan pesaing; r: sudah lama buka, jadi mutunya beragam
function pesA(b,r){return{...b,q:b.q*(r?rnd(.7,1.4):1),price:Math.round(fairOf(G)*b.x/5)*5,fas:b.q>1.1?2:r&&Math.random()<.4?1:0,promo:0,hp:r?rnd(...AREA.lama):rnd(8,13)}}
const namaA=(ada,f=()=>1)=>RIVAL.filter(x=>!x.j&&!ada.some(v=>v.n===x.n)&&x.n!==G.merek&&f(x));
function isiRival(L,n){L=[...L];while(L.length<n){const b=namaA(L);if(!b.length)break;L.push(pesA(one(b),1))}return L}
// pesaing setempat di cabang, kekuatannya disetel supaya cocok dengan porsi cabang itu selama ini (s)
function rivalCab(k,s,lama,ada){const L=lama&&lama.length?[...lama]:[],P=namaA([...ada,...L]).sort(()=>Math.random()-.5);while(L.length<LOC[k].pes&&P.length)L.push(P.pop());
 const R0=L.map(x=>({...x,q:1,price:Math.round(fairOf(G)*x.x/5)*5,fas:1,promo:0,hp:9}));G.rival=R0;const q=lim(tarikKu()*(kueA(k)/s-1)/R0.reduce((a,x)=>a+tarikRival(x),0),.15,3);for(const x of R0)x.q=q*rnd(.85,1.15);return R0}
// lapangan baru, atau simpanan lama yang areanya masih sepi
function isiArea(){G.area=1;const n=l=>Math.min(AREA.maks,LOC[l].pes+Math.floor(Math.max(0,G.month-1)/5));
 if(!G.pst){G.rival=isiRival(G.rival,n(G.loc));return}
 const v=cabKu();G.pst.rival=diPusat(()=>isiRival(G.rival||[],n(G.loc)));if(v)rivalCab(G.loc,lim(v.saing,.4,1),G.rival,G.pst.rival)}
const JADI=['kos-kosan 14 kamar','tempat cuci mobil','gudang galon','kolam lele','lapangan futsal, seperti dulu','kontrakan petak'];
// ---------- gerakan pesaing tiap awal bulan
// Tidak memotong permainan: ditaruh sebagai satu baris di "Perlu diurus" (atur.js). G.rvN={m bulan,k jenis,n nama,...}, ikut tersimpan.
// d: pilihan yang berlaku kalau dibiarkan sampai bulan dibuka, jadi akibatnya sama dengan memilihnya sendiri
const RVN={
 baru:{d:0,l:'Tanggapi',n:v=>'Pesaing baru: '+v.n,s:v=>`Tarifnya Rp${v.price} rb, tarifmu Rp${G.price} rb. Sekarang ada ${totalA()} lapangan berebut pemain yang sama.`,b:v=>`${v.d} Tarifnya Rp${v.price} rb/jam, tarifmu Rp${G.price} rb. Sekarang ada ${totalA()} lapangan berebut pemain yang sama.`,
  o:v=>[['Sambut dengan program',()=>{nama(4);return'Kamu kirim karangan bunga. Tulisannya "Selamat, semoga kuat".'}],['Intip diam-diam (Rp1 jt)',()=>{money(-1);return`Kopinya enak, kacanya ${v.q>1.1?'lebih bening dari punyamu':'agak goyang'}. Fasilitas: ${v.fas||'belum ada'}.`}]]},
 gulung:{d:1,l:'Lihat',n:v=>v.n+' gulung net',s:(v,x)=>`Daftar member dan peralatannya ditawarkan ${rp(x.c)}.`,b:(v,x)=>`Bulan depan tempatnya jadi ${x.j}. Pemiliknya bilang padel tidak menjanjikan. ${x.t?'Kas terakhirnya habis di pertandingan lawan kamu.':'Programnya selama ini cuma satu: diskon.'} Daftar member dan peralatannya ditawarkan Rp${x.c} jt.`,
  o:(v,x)=>[[`Ambil alih (${rp(x.c)})`,()=>{if(G.cash<x.c)return'Uangmu kurang. Peralatannya dibeli tukang mochi.';money(-x.c);G.member+=x.mm;nama(5);return`+${x.mm} member pindah ke kamu, plus satu kulkas yang bunyinya aneh.`}],['Biarkan, kirim doa',()=>{nama(3);return`Pelanggannya menyebar ke ${G.rival.length} lapangan lain. Kebagian kamu berapa, tergantung programmu.`}]]},
 harga:{d:2,l:'Balas',n:v=>v.n+' banting harga',s:v=>`Tarifnya jadi Rp${Math.round(v.price*.75)} rb, tarifmu Rp${G.price} rb.`,b:v=>`Tarifnya jadi Rp${Math.round(v.price*.75)} rb. Spanduknya menutupi pohon.`,
  o:()=>[['Ikut turunkan tarif 15%',()=>{G.price=Math.max(100,Math.round(G.price*.85/5)*5);return`Tarifmu jadi Rp${G.price} rb. Perang harga resmi dimulai, yang menang pelanggan.`}],['Balas nilai lebih: air + handuk gratis (Rp12 jt)',()=>{money(-12);rate(.15);nama(5);return'Handuknya hilang 14, tapi pelanggan merasa dihargai.'}],['Diam, percaya kualitas',()=>G.rating>=4.2?'Rating-mu tinggi. Sebagian besar pelanggan tetap setia.':'Kualitas juga butuh bukti. Beberapa pelanggan "cuma mau coba sebelah".']]},
 fas:{d:1,l:'Balas',n:v=>v.n+' tambah fasilitas',s:(v,x)=>`Sekarang mereka punya ${x.f}.`,b:(v,x)=>'Sekarang mereka punya '+x.f+'. Story pelangganmu tiba-tiba geotag-nya di sana.',
  o:()=>[['Bikin konten tandingan (Rp8 jt)',()=>{money(-8);nama(12);return'Kontenmu: "Kami tidak punya itu, tapi kami punya kamu." Ditonton 40 ribu orang.'}],['Catat buat nanti',()=>'Masuk catatan. Fasilitas bisa ditambah di tab Bangun.']]},
 coach:{d:1,l:'Tahan',n:v=>'Coach-mu digoda '+v.n,s:()=>'Kalau dibiarkan, dia pindah membawa sebagian besar murid.',b:()=>'"Di sana ditawari dua kali lipat, Bos. Plus parkir gratis."',
  o:()=>[['Kasih bonus Rp15 jt',()=>{money(-15);return'Coach bertahan. Aksen Spanyolnya makin kental.'}],['Ikhlaskan',()=>{G.murid*=.4;G.member*=.95;return'Coach pindah membawa separuh murid dan semua kerucut latihan.'}]]}};
const kabarBaruRv=(k,v,x={})=>{G.rvN={m:G.month,k,n:v.n,v:petik(v,['n','d','q','price','fas']),...x}};
// pesaingnya mungkin sudah tutup, jadi pakai salinan kecil yang ikut disimpan
const cariRv=()=>{const x=G.rvN;return x&&x.m===G.month&&!G.pst&&RVN[x.k]?[RVN[x.k],G.rival.find(v=>v.n===x.n)||x.v,x]:null};
function kabarRv(){const c=cariRv();if(!c)return null;const[z,v,x]=c;return{n:z.n(v,x),s:z.s(v,x),l:z.l}}
function bukaRv(){const c=cariRv();if(!c)return;const[z,v,x]=c;ask(z.n(v,x),z.b(v,x),z.o(v,x).map(([t,f])=>[t,()=>{G.rvN=null;return f()}]),z.ad&&z.ad(x)||undefined)}
function abaiRv(){const c=cariRv();if(!c)return'';const[z,v,x]=c;G.rvN=null;if(z.abai)return z.abai(v,x);if(x.g)return'';const o=z.o(v,x)[z.d];return o?o[1]():''} // pilihan yang tidak terbayar disembunyikan, jadi nomor z.d belum tentu ada; gulung tikar yang diabaikan tidak membeli apa pun
function rivalMove(){G.rvN=null;jagaA();const vt=G.rival.find(v=>v.tutup);if(!vt&&(radar()||lanjutT()))return; // yang dibangkrutkan lewat tantangan tutup lebih dulu
 if(!vt&&G.rival.length<AREA.maks&&G.month>=G.rivNext){const p=namaA(G.rival,x=>G.rivN%2===0?x.q<1:x.q>=1),v={...(tipeBaru()||pesA(one(p.length?p:namaA(G.rival)))),promo:G.rivN===0?0:1};G.rival.push(v);G.rivN++;G.rivNext=G.month+Math.floor(rnd(...AREA.jeda));pasar();ukur('pesaing',{jumlah:G.rival.length});return kabarBaruRv('baru',v,v.j?{j:v.j,u:acakT(3)}:{})}
 const dm=G.damai>G.month,kuatKu=porsi()>.75?.7:0;for(const v of G.rival){if(v.promo>0)v.promo--;else if(!v.mega&&!dm&&Math.random()<.12)v.promo=2;if(!v.mega&&v.q<1.35)v.q+=.006;v.hp+=hypeOf(G.month)-1.45-kuatKu-(v.promo>0?.9:0)}
 const v0=vt||G.rival.find(v=>v.hp<=0);if(v0){const c=Math.round(70+40*v0.q),mm=Math.round(18+16*v0.q);G.rival=G.rival.filter(x=>x!==v0);G.rivNext=Math.max(G.rivNext,G.month+2);pasar();return kabarBaruRv('gulung',v0,{c,mm,j:one(JADI),t:v0.tutup?1:0,g:gulungT()})}
 const kecil=G.rival.filter(v=>!v.mega);if(!kecil.length||Math.random()>.65)return;const v=one(kecil),k=Math.random();if(lvl()>=2&&Math.random()<.35)return usil(v);
 if(k<.5&&dm)return;if(k<.5){v.promo=2;pasar();return kabarBaruRv('harga',v)}
 if(k<.8){v.fas++;v.q+=.05;pasar();return kabarBaruRv('fas',v,{f:one(['kolam es','sauna','kafe tiga lantai','robot pelempar bola','mushola ber-AC paling dingin se-kota'])})}
 if(jalan('academy'))kabarBaruRv('coach',v)}
// bilah pengunjung: kamu dulu, lalu semua pesaing. Angkanya hanya ditulis kalau muat
const jagaA=()=>{if(G.month&&!G.area)isiArea()};
function pasar(){jagaA();tiker();const s=pangsa(),w=Math.min(innerWidth||390,500)-130,L=G.rival.map((v,i)=>[s.rv[i],v]).sort((a,b)=>b[0]-a[0]),n=L.length>4||L.some(x=>x[0]*w<30)?Math.min(3,L.length):L.length,sisa=L.slice(n),z=sisa.reduce((a,x)=>a+x[0],0);$('pasar').innerHTML=`<div style="width:${s.me*100}%;background:#1667c7;min-width:max-content">#${nomorA(s)} Kamu ${Math.round(s.me*100)}%</div>`+L.slice(0,n).map(([x,v])=>`<div style="flex:${x*100} 1 0;background:${v.col}">${Math.round(x*100)}%</div>`).join('')+(sisa.length?`<div class="lain2" style="flex:${Math.min(35,z*62)} 1 0">${sisa.length} lain ${Math.round(z*100)}%</div>`:'')}
function petaA(){jagaA();const s=pangsa(),L=G.rival.map((v,i)=>[s.rv[i],v]).sort((a,b)=>b[0]-a[0]),P=L.filter(x=>x[1].promo>0).length,b=([x,v])=>`<div class="riv" style="--c:${v.col}"><b>${v.n}, ${Math.round(x*100)}%</b><em>Rp${Math.round(v.price*(v.promo>0?.75:1))} rb</em><span>${v.promo>0?'Lagi banting harga. ':''}${v.fas} fasilitas${v.bep>=1&&!G.pst?`, modal kembali ${Math.floor(v.bep)}%`:''}. ${v.tutup?'Bangkrut, bulan depan tutup.':v.hp<3?'Kabarnya mulai telat bayar listrik.':v.d}</span></div>`;
 return`<h3>Peta persaingan</h3><p class="note">${totalA()} lapangan berebut pemain yang sama. ${P>1?`${P} sedang banting harga, belum ada yang bikin program.`:'Yang menang biasanya yang bikin pemain punya alasan balik.'}</p><div style="margin:4px 0 18px"><div class="riv" style="--c:#1667c7"><b>#${nomorA(s)} ${merek()} (kamu), ${Math.round(s.me*100)}%</b><em>Rp${G.price} rb</em><span>Pemain puas ${Math.round(rataPuas())}%, ${nFas()} fasilitas, ${Math.round(G.member)} member. Tarif: ${labelHarga().toLowerCase()}.</span></div>${L.slice(0,3).map(b).join('')}${L.length>3?`<details class="rvl"><summary>${L.length-3} lapangan lain</summary>${L.slice(3).map(b).join('')}</details>`:''}</div>`}
