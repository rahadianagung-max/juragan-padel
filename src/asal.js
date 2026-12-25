// ---------- kota asal: dipilih saat mulai main. Pusat berdiri di sini, empat kota lain jadi target cabang
// Pengali terhadap Jakarta (kota bawaan, juga untuk simpanan lama). s: sewa, minat: orang lewat, x dan daya: tarif, pes: tambahan lapangan lain, ops: upah dan listrik
const ASAL={
 makassar:{s:.6,minat:.98,x:.97,daya:.92,pes:-1,ops:.86},
 bandung:{s:.78,minat:1,x:.98,daya:.95,pes:0,ops:.93},
 jakarta:{s:1,minat:1,x:1,daya:1,pes:0,ops:1},
 surabaya:{s:.97,minat:.92,x:.99,daya:1,pes:1,ops:1},
 bali:{s:1.4,minat:.94,x:1.06,daya:1.15,pes:2,ops:1.06}};
const kotaAsal=()=>ASAL[G.asal]?G.asal:'jakarta',kotaKu=()=>G.pst?G.loc:kotaAsal(),namaKota=()=>KOTA[kotaKu()].n;
const KMR=.6; // musim di kota asal lebih jinak daripada di cabang: warga lokal tetap datang
for(const k of['permukiman','ruko','strategis']){const L=LOC[k],o={...L,ops:L.ops||1},f=(p,h)=>Object.defineProperty(L,p,{enumerable:true,configurable:true,get:()=>h(o[p],ASAL[kotaAsal()])});
 f('s',(v,a)=>v*a.s);f('minat',(v,a)=>v*a.minat);f('x',(v,a)=>v*a.x);f('daya',(v,a)=>Math.round(v*a.daya/5)*5);f('pes',(v,a)=>v+a.pes);f('ops',(v,a)=>v*a.ops);
 // campuran pemain: separuh dari jenis lokasinya, separuh dari kotanya
 GK.forEach((g,i)=>{const w=GRUP[g].w[k];Object.defineProperty(GRUP[g].w,k,{enumerable:true,configurable:true,get:()=>{const a=kotaAsal();return a==='jakarta'?w:(w+MEDAN[a].w[i])/2}})})}
// pengunjung di pusat: kebiasaan jam, fasilitas yang dicari, dan musim kota itu. Tanpa atap sudah dihukum hujan sungguhan
const kaliAsal=h=>{const k=kotaAsal(),D=MEDAN[k];return D.f(h)*(1+fasCocok(k,G.up))*(G.asM&&G.asM.tkl?1.08:1)*kaliMusim(musimK(k),G.atap,G.up,KMR)};
// drama khas kota di pusat, sesekali sebelum menyusun rencana
const dramaAsal=()=>!G.pst&&G.month>=3&&!G.cab.some(v=>v.baru||v.mk)&&Math.random()<.35&&dramaKota({k:kotaAsal(),pusat:1});
// pilihan kota di layar "Mau bangun apa?"
const pilihAsal=()=>`<h3 id="s-kota">Kota</h3><p class="note" style="margin:-4px 0 10px">Kota yang tidak dipilih bisa jadi cabangmu nanti.</p><div class="pk kt5">${Object.keys(ASAL).map(k=>`<button data-k="kota" data-v="${k}" class="${D.kota===k?'on':''}" aria-pressed="${D.kota===k}"><b>${KOTA[k].n}</b><em class="slb sl${MEDAN[k].sl}">${SULIT[MEDAN[k].sl]}</em></button>`).join('')}</div>${kartuMedan(D.kota,1)}`;

// ---------- misi di kota asal: targetnya lebih tinggi daripada misi cabang, karena kamu sendiri yang jaga
const MISIA={
 makassar:{s:'120 member',v:v=>v.member/120,x:v=>`${Math.round(v.member)} dari 120 member`,h:60},
 bandung:{h:90},
 jakarta:{s:'court terisi 75% tiga bulan berturut-turut',v:v=>(v.mn||0)/3,x:v=>`${Math.min(3,v.mn||0)} dari 3 bulan`,n:v=>{v.mn=v.occ>=.745?(v.mn||0)+1:0},h:120},
 surabaya:{h:150},
 bali:{h:200}};
const misiK=v=>v.pusat?{...MEDAN[v.k].m,...MISIA[v.k]}:MEDAN[v.k].m;
// keadaan pusat untuk dibandingkan dengan misinya; tersimpan di G.asM
const vAsal=()=>{const g=G.pst||G;return{net:0,occ:0,...(G.asM||{}),k:kotaAsal(),pusat:1,member:g.member,fame:g.fame}};
function cekAsal(net,occ){const v={...vAsal(),net,occ};G.asM=v;cekMisi(v)}
