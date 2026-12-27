// ---------- pemasukan fasilitas: x.m juta per jam main tiap court, x.b(g) juta per bulan
const FASU=UPS.filter(u=>u.m||u.b);
const fasSesi=g=>FASU.reduce((s,u)=>s+(g.up[u.k]&&u.m||0),0),fasBulan=g=>FASU.filter(u=>g.up[u.k]&&u.b&&u.b(g)>.01).map(u=>[u.k,u.b(g)]),jmlFas=g=>fasBulan(g).reduce((s,x)=>s+x[1],0);
const catatFas=(L,k,v)=>{L.fas+=v;L.fasK[k]=(L.fasK[k]||0)+v};
const jamSebulan=g=>g.courts*((g.jam8===1?20:g.jam8===2?21:LOC[g.loc].tutup)-6)/2;
// perkiraan sebulan pada okupansi o
const kiraFas=(u,g,o)=>(u.m||0)*o*jamSebulan(g)+(u.b?u.b(g):0);
function infoFas(u,g,o){if(!u.m&&!u.b)return'';const punya=g.up[u.k]&&g.fasL&&g.fasL[u.k]!==undefined,v=punya?g.fasL[u.k]:kiraFas(u,g,o),laba=v-u.g;
 return`<span class="fi">${punya?`Bulan lalu masuk ${rp(v)}`:`Perkiraan masuk ${rp(Math.round(v))}/bln`}, gaji ${rp(u.g)}.${punya?'':laba>.5?` Balik modal ±${Math.ceil(u.c/laba)} bulan.`:' Belum menutup gajinya, ramaikan court dulu.'}</span>`}
// ---------- pinjaman kedua: khusus setelah pinjaman awal kembali 25%
const P2={syarat:25,bunga:.0125,tenor:36,pilih:[250,500,750]};
const cicil2=x=>x/P2.tenor+x*P2.bunga,bank2Bln=g=>g.bank2>0?Math.min(g.bank2,g.bank2P)+g.bank2*P2.bunga:0;
const pctAwal=()=>{const L=daftarUtang().filter(x=>x.awalan),a=L.reduce((s,x)=>s+x.awal,0);return a?L.reduce((s,x)=>s+x.kembali,0)/a*100:100};
const syarat2=()=>{const p=pctAwal();return[[`Pinjaman awal kembali ${P2.syarat}% (sekarang ${Math.floor(p)}%)`,p>=P2.syarat,'Berjalan sendiri lewat cicilan. Bayar bank lebih awal kalau mau cepat.'],[`Untung 2 bulan berturut-turut (sekarang ${G.untung||0})`,(G.untung||0)>=2,'Ikuti saran di laporan tiap akhir bulan.'],[`Laba bulan lalu minimal ${rp(2*cicil2(P2.pilih[0]))}`,G.netL>=2*cicil2(P2.pilih[0]),'Bank mau cicilannya paling banyak separuh labamu.']]};
const maks2=()=>terbuka('pinjam')&&!(G.bank2>0)&&syarat2().every(x=>x[1])?P2.pilih.filter(x=>cicil2(x)*2<=G.netL).pop()||0:0;
let yakin2=0;
function ambil2(x){if(!diAtur()||x>maks2())return;if(yakin2!==x){yakin2=x;return bukaUtang(1)}yakin2=0;G.cash+=x;G.bank2=G.bank2A=x;G.bank2P=x/P2.tenor;G.bunga2=0;if(G.ray)G.ray.bank2=0;snd('seru');gambarRencana();bukaUtang(1)}
function bagian2(){if(G.bank2>0)return'';if(!terbuka('pinjam'))return`<h3 style="margin-top:20px">Pinjaman kedua</h3><p class="us">Terbuka di level ${FITUR.pinjam}. Bank mau lihat kamu bertahan dulu.</p>`;const m=maks2(),dekat=diAtur();
 return`<h3 style="margin-top:20px">Pinjaman kedua</h3>${m?`<p class="us">Bank percaya lagi. Kamu boleh pinjam sampai ${rp(m)} untuk ekspansi.</p><div class="p2">${P2.pilih.map(x=>`<button data-p2="${x}" ${x>m||!dekat?'disabled':''} class="${yakin2===x?'on':''}"><b>${yakin2===x?'Yakin? Ketuk lagi':'Pinjam '+rp(x)}</b><span>${x>m?`Butuh laba ${rp(2*cicil2(x))}/bln`:`Cicilan awal ${rp(cicil2(x))}/bln, ${P2.tenor} bulan`}</span></button>`).join('')}</div><p class="note">Bunga ${num(P2.bunga*100,2)}% per bulan, lebih mahal dari pinjaman awal. Kalau court belum ramai, uang ini cuma memperlambat boncos.${dekat?'':' Diambil di awal bulan, lewat tab Klub.'}</p>`:`<div class="goal"><small>Bank mau meminjamkan lagi kalau:</small>${daftarSyarat(syarat2())}</div>`}`}
// ---------- saran tiap akhir bulan, dari angka bulan itu; p: seberapa mendesak
function kumpulSaran(b){const L=R.log,n=R.net,S=[],T=(p,t,k)=>S.push([p,t,k]),bebas=(G.siapL||[]).some(k=>PROG[k].w&&!KUNCI[k]),tp=biayaTetap(),ut=R.utang.reduce((s,x)=>s+x[1],0),masuk=R.ti||1,jam=jamSebulan(G),wajar=Math.round(fair()/10)*10,rugi=n<0,ps=R.costs.reduce((s,x)=>s+x[1],0);
 if(rugi&&G.cash<-n*4)T(100,`Kas tinggal cukup ±${Math.max(0,Math.floor(G.cash/-n))} bulan kalau rugi terus. Tunda belanja besar, tapi jangan lepas program yang bikin pemain balik.`);
 else if(G.cash<2*tp)T(60,`Sisakan kas minimal ${rp(2*tp)}, cukup untuk 2 bulan biaya. Sekarang baru ${rp(G.cash)}.`);
 if(L.prog&&L.prog>masuk*.22&&(rugi||L.prog>Math.max(0,n)))T(rugi?92:45,`Program makan ${rp(L.prog)}, atau ${Math.round(L.prog/masuk*100)}% pemasukan. ${bebas?'Bulan depan kurangi promosi dulu.':'Isinya program yang bikin pemain balik, jadi jangan dilepas. Isi jam sepinya.'}`,'prog');
 const tahanP=rataPuas()<62&&R.occ*100>batasIsi()-24;if(tahanP)T(rugi?90:55,`Kepuasan ${Math.round(rataPuas())}% menahan court di sekitar ${Math.round(batasIsi())}%. ${biangK()}. Bereskan itu dulu sebelum menambah program.`,'puas');
 if(R.occ<R.be&&!tahanP){const kr=(R.be-R.occ)*jam*2,s=b[1]<.4||b[0]<.4?(jalan('academy')?'Pagi dan siang masih longgar, coba Promo jam sepi.':'Pagi dan siang paling sepi. Padel academy mengisinya dengan murid rutin.'):b[3]<.5?aktifK('regular')?'Malam masih longgar walau liga sudah jalan. Naikkan dulu kepuasan pemain, karena itu yang membatasi isinya.':'Malam masih longgar, coba Liga Mingguan Trekkr.':jalan('youth')?'Jaga pemain tetap betah, isinya ikut naik.':`Sore paling longgar. Youth academy mengisinya dengan anak sekolah${terbuka('youth')?'':`, terbuka di level ${FITUR.youth}`}.`;T(88,`Court terisi ${Math.round(R.occ*100)}%, padahal impas ${Math.round(R.be*100)}%. Kurang ±${Math.max(1,Math.round(kr))} jam main per hari. ${s}`,'isi')}
 if(G.price/fair()>1.15)T(85,`Tarif Rp${G.price} rb kemahalan untuk kepuasan sekarang. Yang wajar sekitar Rp${wajar} rb.`,'tarif');
 else if(G.price/fair()<.88&&R.occ>.7)T(70,`Court sudah ramai tapi tarifmu di bawah wajar. Naik Rp10 rb bisa menambah ±${rp(L.sewa/G.price*9)} per bulan.`);
 if(asing()>.1)T(rugi?86:50,`Tempatmu mewah tapi namanya belum dikenal. Undang komunitas atau influencer, dan pasang tarif sekitar Rp${wajar} rb dulu.`);
 if(ut>masuk*.35)T(rugi?72:40,`Cicilan makan ${Math.round(ut/masuk*100)}% pemasukan. ${G.bank>0&&G.cash>3*tp?'Kasmu lega, bayar sebagian utang bank supaya cicilan turun.':'Tahan utang baru dulu.'}`,'cicil');
 const at=biayaAturan(G);if(at&&(rugi||at>masuk*.12))T(rugi?68:35,`Aturan main yang berbayar makan ${rp(at)} per bulan. Matikan yang paling sedikit disukai pemain.`);
 if(L.rusak>8&&!G.up.udin&&!G.pst)T(50,`Perbaikan court habis ${rp(L.rusak)}. Mas Udin memotongnya jadi separuh.`,'rusak');
 for(const u of FASU)if(G.up[u.k]&&(L.fasK[u.k]||0)<u.g)T(48,`${u.n} baru masuk ${rp(L.fasK[u.k]||0)}, gajinya ${rp(u.g)}. Butuh court yang lebih ramai.`);
 if(jalan('academy')&&L.kelas<PROG.academy.g&&G.murid>8)T(46,`Iuran academy ${rp(L.kelas)} belum menutup gaji coach ${rp(PROG.academy.g)}.`);
 for(const[t,v,c]of R.cab)if(v<0)T(66,c?`${t} rugi ${rp(-v)}. Ganti manajernya, atau ambil alih sendiri sementara.`:`${t} rugi ${rp(-v)}. Ganti penjaganya, atau pulang dulu.`,'cab');
 if(L.tolak>1.2)T(64,G.courts<CFG.maxCourt?`Banyak yang pulang karena court penuh. ${G.cash-courtCost()>=2*tp?'Kasmu cukup, saatnya tambah court.':maks2()>=courtCost()/2?'Pinjaman kedua bisa bantu tambah court.':'Kumpulkan kas buat tambah court, atau naikkan tarif sedikit.'}`:'Banyak yang pulang karena penuh. Naikkan tarif sedikit demi sedikit.','court');
 if(G.babak===2&&G.kondisi<60)T(76,`Kondisi court tinggal ${Math.round(G.kondisi)}%. Renovasi ${rp(biayaReno())} di tab Bangun sebelum pemain kabur.`);
 if(G.babak===2&&!G.tanah&&G.sewaM-G.month<=1&&G.sewaM>=G.month)T(62,`Pemilik tanah sebentar lagi datang menaikkan sewa. Siapkan ${rp(Math.round(sewaG(G)*3))} kalau mau kontrak panjang yang naiknya kecil.`);
 if(G.babak===2&&!G.tanah&&G.cash-hargaTanah()>=2*tp)T(37,`Kasmu cukup untuk membeli tanah. Sewa ${rp(sewaG(G))} per bulan bisa hilang selamanya.`);
 if(L.nGg-L.beres>=2&&!G.up.resep&&!G.pst)T(L.nGg-L.beres>4?71:52,`${L.nGg-L.beres} dari ${L.nGg} court macet dibiarkan sampai pemainnya pulang. Ketuk lebih cepat, atau pekerjakan Mbak Resepsionis galak.`);
 for(const x of G.mas||[])if(!redamM(x))T(73-(MASALAH[x.k].lama?20:0),`Masalah "${MASALAH[x.k].n}" belum beres dan makin parah. Lihat jalan keluarnya di Perlu diurus.`);
 if(R.porsi<.5)T(56,`Kamu nomor ${R.nomA} dari ${totalA()} lapangan di area ini, cuma kebagian ${Math.round(R.share*100)}% pengunjung. Rebut lewat kepuasan dan fasilitas, bukan perang harga.`);
 {const k=kunciMati();if(k&&!G.pst&&(L.setia<.85||loyalG()<.6)&&(k!=='turnamen'||G.member>=PROG.turnamen.m)&&(G.month>2))T(L.setia<.8?74:55,`${L.setia<.9?Math.round(100-L.setia*100)+'% member berhenti bulan ini. ':''}${KUNCI[k].m}`,'kunci')}
 if(rataPuas()<50)T(58,'Pemain mulai kesal, bulan depan bisa makin sepi. Ketuk deretan wajah saat main untuk melihat sebabnya.');
 {const T0=PROG.eksib;if(G.month>2&&G.fame<45&&R.occ<.6&&G.cash>T0.c*2.5&&!tolak('eksib',[]))T(47,`Court masih longgar dan namamu belum luas. ${T0.n} (${rp(T0.c)}) bikin satu kota datang menonton.`)}
 if(!G.pst){const s=sirG();if(s.st&&G.month>=s.mulai)T(80,`Kamu terpilih jadi tuan rumah Sirnus. Gelar paling lambat bulan ${s.batas}, siapkan ${rp(PROG.sirnas.c)}.`);else if(!s.st&&!alasanSir()&&peluangSir()[0]!=='Kecil'&&G.cash>PROG.sirnas.c*2.5)T(48,'Tempatmu layak pitching Sirkuit Nusantara ke PDPI. Lihat tab Tanding.')}
 if(!jalan('youth')&&!tolak('youth',[])&&G.cash>PROG.youth.c*4)T(49,'Academy sudah jalan 3 bulan. Youth academy bisa dibuka: sore terisi, dan orang tua yang mengantar ikut main.');
 if(tim().length&&tim().every(a=>!a.ced&&a.t>60&&a.dm>=2)&&G.month>G.jrS)T(46,'Atlet junior sudah segar dan lama tidak tanding. Kirim ke turnamen lewat Tim atlet junior di tab Tanding.');
 if(!G.pst&&lvl()>=3&&G.courts>=4&&!G.cab.length&&rataPuas()<64.5){const p=puasG(),g=[...GK].sort((a,b)=>p[a]-p[b])[0],x=faktor(g).filter(z=>z.d<0).sort((a,b)=>a.d-b.d)[0];T(57,`Cabang butuh kepuasan 65%, sekarang ${Math.round(rataPuas())}%. Yang paling kesal ${GRUP[g].n.toLowerCase()}${x?`, karena ${NAMA[x.k]}`:''}.`)}
 if(G.fame<18)T(38,'Orang mulai lupa tempatmu. Undang komunitas atau bikin turnamen.');
 if(!rugi&&!G.pst){const u=FASU.filter(u=>!G.up[u.k]&&G.cash-u.c>=2*tp).map(u=>[u,kiraFas(u,G,R.occ)-u.g]).filter(x=>x[1]>3).sort((a,b)=>a[0].c/a[1]-b[0].c/b[1])[0];if(u)T(36,`${u[0].n} bisa menambah ±${rp(Math.round(u[1]))} per bulan. Modalnya ${rp(u[0].c)}.`)}
 if(!S.length||(!rugi&&S.length<2))T(10,rugi?'Bulan ini dekat impas. Tambah sedikit pengunjung sudah cukup.':'Bulan ini sehat. Simpan sebagian laba, jangan langsung dihabiskan.');
 const st=G.cash<0||(rugi&&G.cash<-n*3)?['bahaya','Bahaya boncos']:rugi||G.cash<1.5*tp?['waspada',rugi?'Waspada, bulan ini tekor':'Waspada, kas tipis']:['aman','Aman'];
 S.sort((a,b)=>b[0]-a[0]);R.srn=S;return{st,kas:G.cash/Math.max(1,tp),t:S.slice(0,3).map(x=>x[1])}}
function kotakSaran(s,n=3,judul='Saran biar tidak boncos'){return!s||!s.t?'':`<div class="sr ${s.st[0]}"><h3><span>${judul}</span><b>${s.st[1]}</b></h3><ol>${s.t.slice(0,n).map(t=>`<li>${t}</li>`).join('')}</ol></div>`}
