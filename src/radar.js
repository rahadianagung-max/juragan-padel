// ---------- radar investor: court yang ramai dan untung mengundang orang lain buka di sebelah
// Tekanannya mengikuti sukses, bukan umur usaha: yang masih sepi atau rugi tidak kena. G.panas 0 sampai 100, penuh = ada yang buka.
// mulai: level mulai aktif, sepi: okupansi yang tidak menarik perhatian, naik: kecepatan, turun: per bulan saat sepi atau rugi, kuat: pesaing menguat per level, q: tambahan mutu saat investor masuk
const RDR={mulai:3,sepi:.55,naik:90,turun:12,sisa:30,kuat:.07,q:.18,kelas:.06,padat:32,desak:.12,upah:.06};
// makin tinggi level, makin banyak academy lain yang berebut murid jam sepi
const porsiKelas=()=>.6-RDR.kelas*tekan();
// karyawan lama minta naik gaji seiring besarnya usaha
const upahNaik=()=>1+RDR.upah*tekan();
// member yang tidak kebagian jam pelan-pelan pindah (per minggu); obatnya tambah court
const muatM=()=>RDR.padat*G.courts,desakan=()=>lvl()<RDR.mulai?0:Math.max(0,G.member-muatM())*RDR.desak;
// 0 di level 1-2, lalu 1, 2, 3 di level 3, 4, dan 5 ke atas; tinggal sepertiga kalau bulan lalu rugi
const tekan=()=>lim(lvl()-RDR.mulai+1,0,3)*(G.netL<0?1/3:1);
const kuatPasar=()=>1+RDR.kuat*tekan();
const INVES=['Empat dokter gigi','Komunitas arisan pejabat','Mantan pemain bitcoin','Pemilik 11 gerai es teh','Alumni kelas bisnis akhir pekan','Pengusaha kos-kosan'];
function catatRadar(){if(G.pst||lvl()<RDR.mulai||sultanK())return;const n=G.netL>0&&G.occL>RDR.sepi?(G.occL-RDR.sepi)*RDR.naik*(.7+.15*lvl()):-RDR.turun;G.panas=lim((G.panas||0)+n,0,100)}
const TANDAR=[[85,'Spanduk "SEGERA HADIR" sudah dicetak. Yang belum cuma namanya.'],[60,'Tanah kosong sebelah sedang diukur, pakai langkah kaki.'],[35,'Dua orang berkemeja rapi menghitung mobil di parkiranmu.']];
function kartuRadar(){const p=Math.round(G.panas||0),t=TANDAR.find(x=>p>=x[0]);if(G.pst||!t)return'';
 return`<div class="kbr"><small>Radar investor</small><h3>Suksesmu kedengaran keluar</h3><p>${t[1]}</p><div class="ub" style="margin:8px 0"><i style="width:${p}%;background:${p>=85?'var(--red)':'var(--yel)'}"></i></div><p class="lw">Kalau penuh, mereka buka di sebelahmu dan banting harga. Pemain yang loyal paling susah direbut.</p></div>`}
// dipanggil tiap awal bulan sebelum gerakan pesaing; true kalau ada yang buka atau disuntik modal (jadi baris di "Perlu diurus")
function radar(){catatRadar();if(G.pst||(G.panas||0)<100)return false;G.panas=RDR.sisa;const kecil=G.rival.filter(v=>!v.mega),baru=G.rival.length<AREA.maks,siapa=one(INVES);let v;
 if(baru){const b=one(namaA(G.rival));v={...b,q:b.q+RDR.q*.5,price:Math.round(fairOf(G)*b.x/5)*5,fas:2,promo:3,hp:rnd(10,14)};G.rival.push(v);G.rivN++;G.rivNext=Math.max(G.rivNext,G.month+3)}
 else{if(!kecil.length)return false;v=[...kecil].sort((a,b)=>a.q-b.q)[0];v.q=Math.min(1.7,v.q+RDR.q);v.fas=Math.min(6,v.fas+2);v.promo=3;v.hp=Math.max(v.hp,10)}
 pasar();ukur('investor',{level:lvl(),baru:baru?1:0});kabarBaruRv('modal',v,{b:baru?1:0,s:siapa});return true}
const radC=()=>Math.round(G.courts*7),radH=()=>Math.max(4,Math.round(G.member*.3*(1-loyalG())));
Object.assign(RVN,{modal:{d:2,l:'Lawan',n:(v,x)=>x.b?`${v.n} buka di sebelahmu`:`${v.n} disuntik modal`,s:()=>`Tarifnya dibanting tiga bulan. Kalau dibiarkan, ±${radH()} member coba-coba ke sana.`,b:(v,x)=>`${x.s} melihat court-mu penuh, lalu menghitung sendiri: "Sewa dikali jam, dikali 30 hari. Gampang." ${x.b?'Mereka buka bulan ini':'Mereka renovasi total'}, tarifnya dibanting tiga bulan. Belum ada yang pernah main padel.`,
 o:()=>[[`Perang program: malam khusus member (${rp(radC())})`,()=>{const n=Math.round(radH()*.35);money(-radC());G.loyal=lim(loyalG()+.05,0,1);G.member=Math.max(0,G.member-n);nama(3);return`Cuma ${n} member yang pindah. Sisanya sudah telanjur janji balas dendam minggu depan, dan janjinya di tempatmu.`}],
  ['Perang harga: tarif turun 15%',()=>{const n=Math.round(radH()*.6);G.price=Math.max(60,Math.round(G.price*.085)*10);G.member=Math.max(0,G.member-n);return`Mereka ikut turun, kamu turun lagi. ${n} member tetap pindah, dan yang paling senang tukang parkir.`}],
  ['Santai, mereka belum tahu rasanya',()=>{const h=radH();G.member=Math.max(0,G.member-h);nama(-3);return`${h} member coba-coba ke sebelah. Yang punya peringkat di tempatmu pulang duluan.`}]]}});
