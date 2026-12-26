// ---------- balapan balik modal (BEP): lapangan mana di area ini yang modal bangunnya kembali duluan
// G.bangun: biaya bangun pusat. G.bep: hasil usaha pusat yang terkumpul, sebelum cicilan dan bagi hasil, jadi besar kecilnya pinjaman tidak berpengaruh.
// v.bep: persen modal pesaing yang sudah kembali. G.bepR: pesaing yang sampai duluan [{n,m}]. G.bepM/G.bepNo/G.bepD: bulan, urutan, dan jumlah lapangan saat pemain sampai
const BEP={awal:[5,28],maju:[1.7,3.5],kuda:[5,7.8],mundur:.8,lama:1.7};
const rivPusat=()=>(G.pst||G).rival;
function siapBep(){if(!G.month)return;
 // simpanan lama belum punya catatan: ditaksir dari laba dan utang yang sudah dibayar sesuai jadwal
 if(!G.bangun){const o=G.pst||G,J=COURT[o.jenis],n=G.courtAwal||Math.min(3,o.courts),p=G.pinjam||{},jd=p.bank?p.bank/tenorB(p.bank)*(G.month-1):0;
  G.bangun=Math.max(300,Math.min(G.modal||1e9,Math.round(n*(J.c+(o.atap?CFG.atap:0))+CFG.dasar+CFG.izin+sewaLahan(o.loc,n)*CFG.deposit)));
  if(G.bep==null)G.bep=G.month>1?G.life+Math.min(jd,Math.max(0,(p.bank||0)-G.bank))+Math.max(0,(p.mertua||0)-G.mertua)+(p.bunga||0)+(p.bagi||0):0;
  // sudah lewat sebelum balapan ini ada: diakui, tapi tanpa urutan, bulan, dan pesta (bepNo 0)
  if(!G.bepM&&G.bep>=G.bangun){G.bepM=Math.max(1,G.month-1);G.bepNo=0;if(G.ray)G.ray.bep=1}}
 if(G.bep==null)G.bep=0;G.bepR=G.bepR||[];
 if(!G.bepS){G.bepS=1;for(const v of rivPusat())if(v.bep==null)v.bep=lim(rnd(...BEP.awal)+(G.month-1)*BEP.lama,0,92);
  // kuda hitam: satu pesaing yang serius mengejar balik modal dan tidak gulung net sebelum sampai
  const k=rivPusat().filter(v=>!v.mega).sort((a,b)=>b.bep-a.bep)[0];if(k)k.kuda=1}}
const pctBep=()=>G.bangun?lim(G.bep/G.bangun*100,0,100):0;
// hasil usaha pusat bulan ini
function catatBep(op){siapBep();G.bepL=op;if(!sultanK())G.bep+=op}
// akhir bulan: pesaing ikut maju. Yang banting harga justru mundur
function bulanBep(){siapBep();R.bepB=[];const rem=G.pst?.8:lim(1.35-porsi()*.7,.55,1.1);
 const aku=!G.bepM&&G.bep>=G.bangun-.05;if(aku){G.bepM=G.month-1;G.bepNo=G.bepR.length+1;G.bepD=rivPusat().length+1+G.bepR.filter(x=>!rivPusat().some(v=>v.n===x.n)).length;ukur('balik_modal',{bulan:G.bepM,urutan:G.bepNo})}
 for(const v of rivPusat()){if(v.mega)continue;if(v.bep==null)v.bep=0;if(v.bep>=100)continue;v.bep=Math.max(0,v.bep+(v.promo>0?-BEP.mundur:(v.kuda?rnd(...BEP.kuda):rnd(...BEP.maju)*lim(v.q,.7,1.25))*rem));if(v.kuda)v.hp=Math.max(v.hp,8);if(v.bep>=100){v.bep=100;if(!G.bepM){G.bepR.push({n:v.n,m:G.month-1});R.bepB.push(v.n)}}}}
const pertamaB=()=>G.bepNo===1;
const teksBep=()=>!G.bepM?'':!G.bepNo?'Modal bangun sudah kembali':pertamaB()?`Balik modal pertama dari ${G.bepD} lapangan, bulan ke-${G.bepM}`:`Balik modal di bulan ke-${G.bepM}`;
const barB=(n,p,c,a)=>`<li class="${a?'aku':''}"><span>${n}</span><b>${p>=100?'BEP!':Math.floor(p)+'%'}</b><i><i style="width:${lim(p,2,100)}%;background:${c}"></i></i></li>`;
function kartuBep(){if(G.pst)return diPusat(kartuBep);siapBep();if(!G.bangun)return'';const L=G.rival.filter(v=>!v.mega&&v.bep!=null).sort((a,b)=>b.bep-a.bep).slice(0,2),p=pctBep(),b=(R&&R.bepB)||[],s=G.bepL>0?Math.ceil((G.bangun-G.bep)/G.bepL):0;
 const baru=G.bepNo&&mode==='report'&&G.bepM===G.month-1;
 return`<div class="bep ${G.bepM?'ya':''}"><h3>${G.bepM?(pertamaB()?'Balik modal duluan!':'Sudah balik modal!'):'Balapan balik modal (BEP)'}</h3><p>${G.bepM?G.bepNo?`${teksBep()}. ${rp(G.bangun)} biaya bangun sudah kembali.${baru?' Rayakan sebelum buka bulan depan.':''}`:`${rp(G.bangun)} biaya bangunmu sudah kembali sebelum balapan ini dicatat.`:b.length?`<b>${b.join(' dan ')} balik modal duluan.</b> Pemiliknya sudah lima kali update status. Kejar, jangan sampai kamu paling belakang.`:G.bepR.length?`${G.bepR.length} lapangan sudah mendahuluimu. Balik modal tetap balik modal.`:'Siapa duluan yang biaya bangunnya kembali di area ini?'}</p><ul>${barB('Kamu',G.bepM?100:p,'#ffc91f',1)}${L.map(v=>barB(v.n,v.bep,v.col)).join('')}</ul>${G.bepM?'':`<p class="bk">${rp(Math.max(0,G.bep))} dari ${rp(G.bangun)}. ${G.month<2?'Dihitung dari hasil usaha sebelum cicilan.':G.bepL<=0?'Bulan lalu mundur karena hasil usahanya minus.':s>60?'Dengan hasil seperti bulan lalu, masih lama sekali.':`Sekitar ${s} bulan lagi kalau hasilnya seperti bulan lalu.`}</p>`}</div>`}
// pesta balik modal, memakai mesin perayaan yang sama dengan pelunasan utang
NRAYA.bep='Biaya bangun lapangan';BALIK.bep=()=>G.bepM>0;
RAYA.bep={get t(){return pertamaB()?'Balik modal duluan!':'Akhirnya balik modal!'},w:['Mas Udin','Juragan'],get s(){return pertamaB()?['Saya kira bercanda, Bos','Saya juga, Mas']:['Tetap balik, Bos','Yang penting balik, Mas']},
 b:()=>`${rp(G.bangun)} biaya bangun sudah kembali di bulan ke-${G.bepM}. ${pertamaB()?`Dari ${G.bepD} lapangan di areamu, kamu yang pertama. Yang lain masih menghitung ulang di tisu.`:`Kamu nomor ${G.bepNo} di areamu, setelah ${G.bepR.map(x=>x.n).slice(0,2).join(' dan ')}. Kebanyakan lapangan tutup sebelum sampai sini.`} Mulai sekarang, setiap jam yang terisi benar-benar untung.`,
 get o(){return pertamaB()?[['Gelar open house "Balik Modal Duluan"',1,12,5,'Tiga pemilik lapangan lain datang menyamar jadi pemain. Mereka mencatat, kamu suguhi risoles.'],['Pasang spanduk di pagar depan',2,9,2,'Tulisannya: "Balik modal bukan karena murah, tapi karena programnya jalan." Pesaing sebelah memotretnya diam-diam.'],['Unggah foto kalkulator, tanpa keterangan',0,6,0,'Komentar pertama: "Itu kalkulatornya rusak?" Komentar kedua dari mertua: "Alhamdulillah."']]
 :[['Syukuran kecil bareng pemain dan karyawan',1,6,4,'Penjaga court pidato singkat: "Alhamdulillah, gaji saya aman." Tepuk tangannya paling meriah tahun ini.'],['Bingkai nota semen pertama',2,3,1,'Dipajang di sebelah kasir. Harga semennya sekarang bikin semua orang menghela napas.'],['Tidur delapan jam untuk pertama kalinya',0,1,1,'Kamu bangun kaget, mengira ada yang lupa ditagih. Ternyata tidak ada.']]}};
// cap di gambar pamer
function capBep(q,x,y,r){q.save();q.translate(x,y);q.rotate(-.2);q.lineJoin='round';gerigi(q,0,0,r,22,.92);q.fillStyle='#2fbf78';q.fill();q.strokeStyle='#14213d';q.lineWidth=r*.07;q.stroke();lingkar(q,0,0,r*.76);q.strokeStyle='#fff';q.lineWidth=r*.035;q.stroke();q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff';q.font=TITAN(r*.5);q.fillText('BEP',0,-r*.16);q.font=`700 ${r*(pertamaB()?.2:.165)}px Lexend,system-ui,sans-serif`;q.fillText(pertamaB()?'PERTAMA':'BALIK MODAL',0,r*.2);q.font=`700 ${r*.2}px Lexend,system-ui,sans-serif`;if(G.bepNo)q.fillText('BULAN '+G.bepM,0,r*.44);q.restore()}
