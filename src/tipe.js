// ---------- tipe lapangan pesaing: tiap yang baru buka membawa masalahnya sendiri, jadi obatnya tidak selalu sama
// j kunci (diputar lewat G.dseen, awalan p:), a yang terancam, g bobot per kelompok (pemula, kompetitif, sosial, kantoran), d cerita
// sy syarat supaya obatnya lebih murah dan lebih ampuh, sn sebutannya di tombol, ss saran kalau belum
// o: [obat, jalan tengah, jebakan]: l tulisan, c biaya per court (cr: biaya tetap), r bagian member yang tetap pindah, f efek lain, h hasil. Urutannya diacak
// lj: kabar 2-3 bulan kemudian, tt: lapangannya sekalian tutup
const TPL={rugi:.1,obat:.4,abai:.8,lanjut:.6};
const progL=k=>!!(jalan(k)||(G.progB||{})[k]||(G.siap||[]).includes(k)),syP=k=>()=>progL(k);
const TIPE=[
 {j:'artis',n:'Padel Settingan',x:1.08,q:1.06,col:'#c026d3',a:'member sosial',g:[0,0,1,0],w:['Selebgram','Pasutri'],s:['Ini privasi kami','Sudah live, Kak'],sy:syP('komunitas'),sn:'komunitasmu jalan',ss:'program komunitas',
  d:v=>`Pemiliknya artis. Pernikahannya disiarkan, ributnya disiarkan, sekarang court-nya dibuka tepat waktu filmnya sepi. Bayar Rp${v.price} ribu, dapat main satu jam dan jadi figuran di klarifikasinya.`,
  o:[{l:'Bikin malam komunitas',c:4,h:'Di sini yang bertengkar suami istri sungguhan. Tidak ada sponsornya.'},
   {l:'Undang selebgram tandingan',cr:15,r:.5,f:()=>nama(6),h:'Tarifnya Rp15 juta. Dia main empat menit, tiga menitnya mencari sudut muka.'},
   {l:'Bikin gosip sendiri',r:1,f:()=>{nama(3);puasI(0,-1,-6,-2)},h:'Judulnya "Juragan dan Mas Udin Pisah Ranjang". Istri Mas Udin baru tahu selama ini satu ranjang.'}],
  tt:1,lj:'Court-nya tutup, artisnya menangis di podcast. Episode itu untungnya lebih besar dari setahun jualan court.'},
 {j:'gudang',n:'Court-dus Bekas',x:.76,q:.92,col:'#92683a',a:'pemula',g:[1,0,0,0],w:['Mas Udin','Anak Kos'],s:['Industrial look, Kak','Itu tikus pakai raket?'],sy:syP('academy'),sn:'academy-mu jalan',ss:'academy',
  d:()=>'Izinnya masih gudang, pajaknya gudang, baunya juga gudang. Pintu daruratnya ada, di belakang 400 kardus mi instan.',
  o:[{l:'Buka kelas pemula',c:4,h:'Mereka pindah ke sini. Yang pertama mereka tanya: "Boleh bernapas biasa?"'},
   {l:'Sebar foto pintu daruratnya',r:.55,f:()=>nama(1),h:'Viral. Mereka menanggapi cepat: fotonya diprotes, pintunya tidak.'},
   {l:'Banting harga 15%',r:.8,f:v=>bantingT(v),h:v=>`Mereka turun lagi jadi Rp${v.price} ribu. Kamu tidak bisa menang lawan orang yang tidak bayar listrik.`}],
  lj:'Petugas datang memeriksa. Pulangnya bawa dua kardus mi, hasilnya "layak dengan catatan".'},
 {j:'angin',n:'Padel Masuk Angin',x:.9,q:.96,col:'#0284c7',a:'semua member, selama cerah',g:[.5,.5,.5,.5],w:['Founder Startup','Bapak Kompetitif'],s:['Ini konsep, Kak','Ini hujan, Mas'],fx:'hujan',sy:()=>!!G.atap,sn:'court-mu beratap',ss:'atap court',
  d:()=>'Court-nya terbuka, tanpa atap. Katanya konsep "kembali ke alam". Aslinya uang atapnya habis buat bayar konsultan konsep.',
  o:[{l:'Buka liga malam',c:4,h:'Hujan turun, uang mereka tidak dikembalikan. Alasannya: alam tidak bisa di-refund.'},
   {l:'Bikin sesi sunset tandingan',r:.55,f:()=>puasI(0,-1,2,0),h:'Matahari terbenam di balik ruko cuci motor. Tetap difoto.'},
   {l:'Sewa pawang hujan',c:3,r:1,h:'Dia dibayar kamu supaya hujan di sana, dan dibayar mereka supaya hujan di sini. Yang basah kamu, yang kaya dia.'}],
  lj:'Mereka akhirnya pasang atap. Terpal hajatan, masih ada nama pengantinnya.'},
 {j:'cuci',n:'Padel Cuci Kering',x:.78,q:.95,col:'#0f766e',a:'orang kantoran',g:[0,0,0,1],w:['Mbak Kasir','Anak SCBD'],s:['Struknya mau berapa?','Kan saya belum main'],sy:syP('regular'),sn:'ligamu jalan',ss:'liga mingguan',
  d:()=>'Pengunjungnya empat orang seminggu, omzetnya tiga miliar. Coach-nya tidak bisa main padel, tapi hafal nomor rekening semua keponakan bos.',
  o:[{l:'Program jelas, struk asli',c:4,h:'Orang kantoran terharu. Sudah lama mereka tidak melihat struk yang angkanya benar.'},
   {l:'Diamkan saja',r:.6,h:'Mereka jadi sponsor seminar antikorupsi. Pemiliknya pembicara utama.'},
   {l:'Tiru resepnya',c:-8,r:.8,f:()=>{nama(-7);puasI(-3,-3,-3,-6)},h:'Omzetmu naik, tidurmu turun. Sekarang tiap ada mobil hitam lewat, Mas Udin tiarap.'}],
  tt:1,lj:'Komisi Pemburu Koper menggerebek. Pemiliknya mendadak sakit, kursi roda sudah disiapkan sejak minggu lalu.'},
 {j:'ndan',n:'Padel Siap Ndan',x:.95,q:1.05,col:'#7a5c1e',a:'pemain kompetitif',g:[0,1,0,0],w:['Bapak Kompetitif','Anak Kos'],s:['Itu bola masuk?','Siap, masuk, Ndan!'],sy:()=>!!G.papan,sn:'leaderboard-mu jalan',ss:'Trekkr Leaderboard',
  d:()=>'Di sini tidak pernah ada bad call. Bukan karena wasitnya bagus, tapi karena tidak ada yang berani protes. Kalah 0-6 pun jawabannya "siap, kurang tangkas".',
  o:[{l:'Bikin liga pakai leaderboard',c:4,h:'Di sini pangkat tidak ikut dihitung. Beliau turun ke peringkat 14, dan baru kali ini merasa main padel.'},
   {l:'Ajak laga persahabatan',c:1,r:.5,f:()=>nama(3),h:'Datang satu peleton. Parkirnya rapi sekali, tukang parkir liarmu mendadak cuti.'},
   {l:'Protes soal parkir mereka',r:1,f:()=>nama(-5),h:'Kamu yang disuruh minggir. Dengan sopan, tiga kali.'}],
  lj:'Member mereka diam-diam daftar di tempatmu. Alasannya: rindu berantem soal garis.'},
 {j:'utara',n:'Court-ub Utara',x:1.12,q:1.12,col:'#38a3c9',a:'orang kantoran dan geng arisan',g:[0,0,.7,.7],w:['Founder Startup','Geng Arisan'],s:['Segar, kan?','Kaki saya masih ada?'],sy:()=>loyalG()>=.5,sn:'membermu loyal',ss:'member yang loyal',
  d:()=>'Suhunya 16 derajat. Olahraga tanpa keringat, untuk orang yang bayar mahal supaya terlihat habis olahraga. Di kasir dijual semprotan "Efek Keringat", Rp85 ribu.',
  o:[{l:'Pasang kipas dan handuk dingin',c:4,h:'Untuk pertama kalinya mereka berkeringat asli. Dua orang panik, mengira bocor.'},
   {l:'Jual kaus "Keringat Asli"',c:-1.5,r:.6,h:'Laris di member sebelah. Dicuci sebelum dipakai, supaya tidak benar-benar berkeringat.'},
   {l:'Ikut pasang AC di court',c:9,r:.7,h:'Tagihan listriknya datang pakai amplop hitam. Petugas listriknya ikut berbela sungkawa.'}],
  lj:'AC-nya mati sehari. Ada 14 orang dilarikan ke klinik, diagnosisnya: berolahraga.'},
 {j:'modal',n:'Court-ang Modal',a:'pemula',g:[1,0,0,0],w:['Anak Kos','Mantan Tenis'],s:['Murah, Kak!','Net saya balikin!'],sy:syP('academy'),sn:'academy-mu jalan',ss:'academy',
  d:v=>`Tarifnya cuma Rp${v.price} ribu. Net-nya pinjam tetangga, bolanya pinjam anak tetangga, dan listriknya, ya, tetangga juga.`,
  o:[{l:'Buka kelas pemula',c:4,h:'Ternyata yang mereka cari bukan murah, tapi ada yang memberi tahu cara servis.'},
   {l:'Traktir tetangganya',cr:1,r:.5,h:'Net-nya diminta balik saat final. Kamu tidak menyuruh, kamu cuma menraktir.'},
   {l:'Banting harga 15%',r:.8,f:v=>bantingT(v),h:'Kalian saling turun. Yang untung cuma pemain, dan dia tetap menawar.'}],
  lj:'Investornya bertanya kapan balik modal. Pemiliknya menjawab: "Modal yang mana, Pak?"'},
 {j:'model',n:'Padel Model',a:'member sosial',g:[0,0,1,0],w:['Selebgram','Anak SCBD'],s:['Candid, ya!','Take ke-31, Kak'],sy:syP('komunitas'),sn:'komunitasmu jalan',ss:'program komunitas',
  d:()=>'Cerminnya 40, raketnya sewaan, keringatnya dari botol semprot. Satu jam booking: 55 menit foto, 5 menit mencari yang bisa main.',
  o:[{l:'Bikin acara komunitas',c:4,h:'Mereka datang buat foto, pulangnya punya teman. Fotonya malah lupa diunggah.'},
   {l:'Undang mereka tanding',r:.55,f:()=>puasI(0,3,-2,0),h:'Mereka kalah 0-6, 0-6. Caption-nya: "Bukan soal menang."'},
   {l:'Pasang cermin juga',c:5,r:.8,h:'Bolanya kena cermin. Sekarang tujuh tahun sial, plus cicilan.'}],
  tt:1,lj:'Mereka ganti jadi studio foto. Pelanggannya tetap sama, dan tidak ada yang sadar.'},
 {j:'makan',n:'Padel-icious',a:'geng arisan',g:[.3,0,1,0],w:['Geng Arisan','Bapak Kompetitif'],s:['Bakso dulu, yuk','Kan belum main'],sy:syP('regular'),sn:'ligamu jalan',ss:'liga mingguan',
  d:()=>'Main 30 menit, makan tiga jam. Membakar 200 kalori, mengisi 1.800. Mereka menyebutnya gaya hidup sehat.',
  o:[{l:'Liga mingguan, yang kalah traktir',c:4,h:'Makannya tetap, tapi sekarang ada yang dikejar. Terutama yang kalah.'},
   {l:'Buka menu sendiri',c:2,r:.5,h:'Mas Udin jadi koki. Dua orang sembuh dari kebiasaan makan di luar.'},
   {l:'Larang bawa makanan',r:1,f:()=>puasI(-2,0,-6,-1),h:'Satpammu menyita 14 rantang. Malamnya kasirmu mulas berjamaah.'}],
  tt:1,lj:'Court-nya dibongkar demi tambah meja. Usaha padelnya paling sukses sejak tidak ada padelnya.'},
 {j:'garong',n:'Court-ing Garong',a:'coach dan member loyal',g:[.5,.6,0,0],w:['Founder Startup','Coach'],s:['Gajimu berapa?','Bos saya di belakangmu'],sy:syP('regular'),sn:'ligamu jalan',ss:'liga mingguan',
  d:()=>'Mereka tidak pernah pasang lowongan. Mereka cukup duduk di kafemu, pesan air putih, lalu menyebut angka.',
  o:[{l:'Jadikan coach kapten tim liga',c:3,h:'Dia menolak tawaran dua kali lipat. Katanya di sana tidak ada klasemennya, jadi tidak ada yang bisa dipamerkan ke tetangga.'},
   {l:'Naikkan honor',c:5,r:.25,h:'Dia bertahan. Besoknya semua karyawan mendadak punya tawaran dari sebelah.'},
   {l:'Bajak balik karyawan mereka',c:4,r:1,f:()=>{if(jalan('academy'))G.murid*=.8},h:'Berhasil. Ternyata itu mantan karyawanmu yang dulu kamu pecat.'}],
  lj:'Coach yang dibajak minta kembali. Gajinya memang dua kali lipat, dibayarnya dua kali setahun.'},
 {j:'lurah',n:'Court Pak Lurah',a:'semua member, pelan-pelan',g:[.5,.5,.5,.5],w:['Om Sultan','Anak Kos'],s:['Ini cuma imbauan','KTP saya kapan jadi?'],sy:syP('turnamen'),sn:'turnamenmu jalan',ss:'turnamen',
  d:()=>'Warga "diimbau" main di sana. Imbauannya tidak wajib. Yang tidak datang cuma ditanya kenapa, setiap mau mengurus surat.',
  o:[{l:'Gelar turnamen antar-RT',c:4,f:()=>nama(2),h:'Kalau RT-nya ikut, imbauannya kalah sama gengsi. RT 03 sampai menyewa coach.'},
   {l:'Undang beliau membuka acara',c:1,r:.5,f:()=>{nama(3);puasI(0,-2,0,-3)},h:'Sambutannya 50 menit, potong pitanya enam kali karena fotonya kurang.'},
   {l:'Pura-pura tidak terima surat',r:1,f:()=>nama(-5),h:'Suratnya dikirim lagi, kali ini ditempel di pagarmu. Isinya soal izin pagar.'}],
  tt:1,lj:'Masa jabatannya habis. Pelanggannya juga, di hari yang sama. Court-nya jadi tempat parkir.'},
 {j:'ajar',n:'Court-ang Ajar',a:'pemain kompetitif',g:[0,1,0,0],w:['Coach','Mantan Tenis'],s:['Raketnya dijual saja','Siap, Coach. Hiks'],sy:()=>!!G.papan,sn:'leaderboard-mu jalan',ss:'Trekkr Leaderboard',
  d:()=>'Coach-nya terlalu jujur. "Backhand Bapak itu musibah nasional." Muridnya menangis, lalu perpanjang paket.',
  o:[{l:'Leaderboard, lawan yang seimbang',c:4,h:'Mereka tidak butuh dimaki, mereka butuh peringkat. Angkanya sama kejamnya, tapi tidak meludah.'},
   {l:'Suruh Coach-mu lebih galak',r:.55,f:()=>puasI(-3,1,0,0),h:'Coach mencoba. "Pukulanmu... kurang tepat, maaf." Lalu dia minta cuti.'},
   {l:'Balas maki di kolom komentar',r:1,f:()=>{nama(-4);puasI(-1,-4,0,-2)},h:'Kalian berdebat 200 balasan. Yang menang algoritma.'}],
  lj:'Coach-nya bilang ke pemiliknya bahwa bisnis ini musibah. Kali ini juga benar.'},
 {j:'kembar',n:'Kembaran',x:.94,q:1.02,col:'#57534e',a:'member baru',g:[.8,0,.4,0],w:['Founder Startup','Mbak Kasir'],s:['Kami yang asli','Itu nomor saya, Mas'],sy:()=>PRG.filter(progL).length>=3,sn:'3 programmu jalan',ss:'minimal tiga program',
  d:()=>'Nama, warna, dan programnya menyalin punyamu, sampai nomor WA kasirmu ikut tercetak di spanduknya. Bedanya mereka menambahkan kata "Asli".',
  o:[{l:'Bikin program baru',c:4,h:'Mereka menyalin lagi, tapi telat sebulan. Sekarang mereka merayakan 17 Agustus di bulan September.'},
   {l:'Terima semua telepon nyasar',r:.5,f:()=>nama(1),h:'Kasirmu menjawab ramah: "Iya, betul, yang asli di sini." Booking naik, kasirnya serak.'},
   {l:'Kirim somasi',c:4,r:1,h:'Mereka membalas dengan somasi yang isinya sama persis. Tanda tangannya juga.'}],
  lj:'Mereka meniru sampai utangnya. Bagian itu ternyata paling mirip.'}];
const PRG=['academy','papan','regular','turnamen','youth','komunitas','influ','promo'],TIPEK=Object.fromEntries(TIPE.map(t=>[t.j,t]));
// yang belum ada di daftar pesaing ditambahkan; semuanya ditandai j supaya tidak ikut terpakai sebagai pesaing lama
for(const t of TIPE){const r=RIVAL.find(v=>v.n===t.n);if(r)Object.assign(r,{j:t.j});else RIVAL.push({n:t.n,x:t.x,q:t.q,col:t.col,d:'',j:t.j})}
const kembarN=()=>((G.merek||'').replace(/[<>&"'`]/g,'').trim()||'Padel Kita')+' Asli';
const namaT=t=>t.j==='kembar'?kembarN():t.n,acakT=n=>[...Array(n).keys()].sort(()=>Math.random()-.5);
// tarif ikut turun, seperti "Ikut turunkan tarif 15%" di area.js
function bantingT(v){G.price=Math.max(100,Math.round(G.price*.85/5)*5);v.price=Math.max(40,Math.round(v.price*.75/5)*5);v.promo=2}
// lapangan bertipe yang siap buka; murah bergantian dengan yang bagus. null kalau semuanya sudah ada di area ini
function tipeBaru(){const ada=t=>G.rival.some(v=>v.j===t.j||v.n===namaT(t)),B=TIPE.filter(t=>!ada(t)),q=t=>RIVAL.find(v=>v.j===t.j).q,S=B.filter(t=>G.rivN%2===0?q(t)<1:q(t)>=1),L=S.length?S:B;if(!L.length)return null;
 const t=pilihP(L,t=>'p:'+t.j);catatP('p:'+t.j);return{...pesA(RIVAL.find(v=>v.j===t.j)),n:namaT(t)}}
// member yang bisa hilang kalau salah menanggapi. Member yang loyal lebih susah digoda
const terancam=()=>Math.max(2,Math.round(G.member*TPL.rugi*(1-.5*loyalG())));
const pindahM=n=>{G.member=Math.max(0,G.member-n);return n?` ${n} member pindah ke sana.`:' Tidak ada member yang pindah.'};
const biayaT=(o,yes)=>o.cr!=null?o.cr:Math.round((o.c||0)*G.courts*(yes?.5:1)),tulisC=c=>rp(Math.abs(c)).replace(/ /g,'\u00a0');
function tanggapT(v,x,i){const t=TIPEK[x.j],o=t.o[i],yes=!i&&t.sy(),c=biayaT(o,yes);
 return{c,l:o.l+(c||yes?` (${[yes?t.sn:'',c?(c<0?'+':'')+tulisC(c):''].filter(Boolean).join(', ')})`:''),f:()=>{const H=terancam(),n=Math.round(H*(i?o.r:yes?0:TPL.obat));if(c)money(-c);o.f&&o.f(v);const e=i?i===2?-3:0:yes?5:3;puasI(...t.g.map(g=>g*e));v.hp+=i?i===2?1:0:yes?-2.5:-1;
  const h=typeof o.h==='function'?o.h(v):o.h;if(i<2&&(!t.tt||!i)&&Math.random()<TPL.lanjut)G.rvL={m:G.month+(Math.random()<.5?2:3),j:t.j,n:v.n,r:i};pasar();ukur('pesaing_tanggap',{tipe:t.j,pilihan:['obat','tengah','jebakan'][i]});
  return h+pindahM(n)+(i||yes?'':` Lebih ampuh kalau ada ${t.ss}.`)}}}
// pilihan yang tidak terbayar disembunyikan dan disebut di keterangan, supaya tidak ada tombol yang gagal diam-diam
const bayarO=L=>{const M=L.filter(o=>o.c<=0||G.cash>=o.c);return M.length?M:[[...L].sort((a,b)=>a.c-b.c)[0]]},kurangO=L=>{const M=bayarO(L),K=L.filter(o=>!M.includes(o));return K.length?`\n\nKasmu belum cukup untuk: ${K.map(o=>o.l).join('; ')}.`:''};
{const lama={...RVN.baru},urut=(v,x)=>(x.u||[0,1,2]).map(i=>tanggapT(v,x,i)),tarif=v=>`Tarifnya Rp${v.price} rb, tarifmu Rp${G.price} rb`;
Object.assign(RVN.baru,{n:(v,x)=>x.j?`${v.n} baru buka`:lama.n(v,x),s:(v,x)=>x.j?`Yang terancam: ${TIPEK[x.j].a}. ${tarif(v)}.`:lama.s(v,x),b:(v,x)=>x.j?`${TIPEK[x.j].d(v)}\n\nYang terancam: ${TIPEK[x.j].a}. ${tarif(v)}. Sekarang ada ${totalA()} lapangan berebut pemain yang sama.${kurangO(urut(v,x))}`:lama.b(v,x),
 o:(v,x)=>x.j?bayarO(urut(v,x)).map(o=>[o.l,o.f]):lama.o(v,x),ad:x=>x.j&&{w:TIPEK[x.j].w,s:TIPEK[x.j].s,ltr:x.j,fx:TIPEK[x.j].fx},
 abai:(v,x)=>x.j?`${v.n} kamu biarkan.${pindahM(Math.round(terancam()*TPL.abai))}`:lama.o(v,x)[lama.d][1]()})}
// ---------- lapangan yang gulung net: empat cerita, bergiliran. c biaya, mm member yang bisa diambil
const GULUNG={
 jual:{w:['Mas Udin','Anak Kos'],s:['Kaca murah, Kak!','Es kepalnya berapa?'],t:v=>`${v.n} dijual cepat, butuh uang`,b:()=>'Pemiliknya kembali ke usaha lama, es kepal. Semuanya dilepas: daftar member, kaca, sampai mesin es yang belum sempat dipindahkan.',
  o:(v,x)=>[{l:'Ambil membernya',c:x.c,f:()=>{G.member+=x.mm;nama(5);return`${x.mm} member pindah ke kamu. Sebagian masih menawar, kebiasaan dari sana.`}},
   {l:'Beli kacanya',c:Math.round(x.c*.2),f:()=>{if(G.babak===2)G.kondisi=Math.min(100,G.kondisi+12);semuaPuas(3);return'Kacanya bagus. Masih ada bekas muka orang yang menabraknya.'}},
   {l:'Beli mesin es kepalnya',c:4,f:()=>{puasI(3,-1,5,1);return'Laris. Sekarang ada yang booking court cuma supaya boleh antre es.'}}]},
 kabur:{w:['Geng Arisan','Bapak Kompetitif'],s:['Paket saya gimana?','Pintunya digembok'],t:v=>`${v.n} tutup tanpa pamit`,b:(v,x)=>`Pagi ini gerbangnya digembok, nomor adminnya tidak aktif. ${x.mm*2} member masih punya sisa paket, dan sekarang mereka berdiri di depan kasirmu.`,
  o:(v,x)=>[{l:'Terima paketnya',c:Math.round(x.mm*1.6),f:()=>{const n=Math.round(x.mm*.7);G.member+=n;nama(4);return`${n} orang jadi member. Mereka datang bawa struk dan dendam. Dendamnya dipindahkan ke court 2.`}},
   {l:'Beri diskon',c:Math.round(x.mm*.4),f:()=>{const n=Math.round(x.mm*.3);G.member+=n;return`${n} orang mendaftar. Sisanya masih menunggu admin yang nomornya tidak aktif itu.`}},
   {l:'Bilang bukan urusanmu',c:0,f:()=>{nama(-3);return'Secara hukum kamu benar. Secara bintang di Google, tidak.'}}]},
 pesta:{fx:'pesta',w:['Selebgram','Juragan'],s:['Ramai banget, ya','Lho, kenapa tutup?'],t:v=>`Pesta perpisahan ${v.n}`,b:()=>'Malam terakhirnya paling ramai sepanjang sejarah. "Kalau tiap hari seramai ini, kami tidak perlu tutup," kata pemiliknya. Semua yang hadir mengangguk, tidak ada yang merasa.',
  o:(v,x)=>[{l:'Datang bawa formulir',c:3,f:()=>{const n=Math.round(x.mm*.25);G.member+=n;nama(-2);return`${n} orang mengisi sambil menangis. Dua di antaranya mengira itu buku tamu.`}},
   {l:'Rekrut coach-nya',c:20,f:()=>{if(jalan('academy'))G.murid=lim(G.murid+6,0,16*G.courts);puasI(5,3,0,0);return'Coach-nya bergabung malam itu juga. Syaratnya cuma satu: tempatmu jangan ikut tutup.'}},
   {l:'Kirim karangan bunga',c:1,f:()=>{nama(3);return'Tulisannya "Turut Berduka, Semoga Kuat". Kali ini tidak salah kirim.'}}]},
 kos:{w:['Founder Startup','Anak Kos'],s:['Kamar mandi dalam, Kak','Net-nya ke mana?'],t:v=>`${v.n}: "Bukan tutup, cuma rebranding"`,b:()=>'Bulan depan jadi kos-kosan 14 kamar. Akhirnya jujur. Dari dulu juga bisnisnya kos-kosan.',
  o:(v,x)=>[{l:'Ambil membernya',c:Math.round(x.c*.9),f:()=>{G.member+=Math.round(x.mm*.9);nama(4);return`${Math.round(x.mm*.9)} member pindah. Mereka kaget ada liga, kelas, dan peringkat. Selama ini cuma ditagih sewa.`}},
   {l:'Beri ucapan selamat',c:0,f:()=>{nama(3);return'Pemiliknya terharu. Kamu ditawari diskon kamar, asal bayar setahun.'}},
   {l:'Sewa satu kamar buat Mas Udin',c:3,f:()=>{semuaPuas(2);return'Kamarnya bekas court 1. Garis servisnya masih ada, jadi Mas Udin tidur di area penerima.'}}]}};
{const lama={...RVN.gulung},isi=(v,x)=>GULUNG[x.g].o(v,x).map(o=>({...o,l:o.l+(o.c?` (${tulisC(o.c)})`:''),f:()=>{if(o.c)money(-o.c);ukur('pesaing_gulung',{cerita:x.g,pilihan:o.l});return o.f()}}));
Object.assign(RVN.gulung,{n:(v,x)=>x.g?GULUNG[x.g].t(v):lama.n(v,x),s:(v,x)=>x.g?({jual:'Member, kaca, dan mesin es kepalnya dilepas.',kabur:'Membernya sekarang berdiri di depan kasirmu.',pesta:'Malam terakhirnya malah penuh.',kos:'Bulan depan jadi kos-kosan 14 kamar.'})[x.g]:lama.s(v,x),
 b:(v,x)=>x.g?GULUNG[x.g].b(v,x)+(x.t?' Kas terakhirnya habis di pertandingan lawan kamu.':'')+kurangO(isi(v,x)):lama.b(v,x),o:(v,x)=>x.g?bayarO(isi(v,x)).map(o=>[o.l,o.f]):lama.o(v,x),ad:x=>x.g&&{w:GULUNG[x.g].w,s:GULUNG[x.g].s,ltr:x.g,fx:GULUNG[x.g].fx}})}
const gulungT=()=>{const g=pilihP(Object.keys(GULUNG),k=>'g:'+k);catatP('g:'+g);return g};
// ---------- kabar lanjutan: tanpa tombol, hasilnya langsung berlaku. true kalau ada
RVN.lanjut={n:v=>`Kabar dari ${v.n}`,s:(v,x)=>`${TIPEK[x.j].lj}${x.d?` ${x.d} membernya daftar di tempatmu.`:''}`,b:()=>'',o:()=>[]};
function lanjutT(){const l=G.rvL;if(!l||G.month<l.m)return false;G.rvL=null;const v=G.rival.find(x=>x.n===l.n),t=TIPEK[l.j];if(!v||!t)return false;const d=Math.max(1,Math.round(terancam()*(l.r?.25:.6)));G.member+=d;
 if(t.tt){G.rival=G.rival.filter(x=>x!==v);G.rivNext=Math.max(G.rivNext,G.month+2)}else v.q=Math.max(.7,v.q-.03);pasar();kabarBaruRv('lanjut',v,{j:l.j,d});return true}
// ---------- latar tiap tipe, digambar di belakang orangnya
function latarT(c,k,w,h,t){const y=h*.68,F=(s,a,b,p,q)=>{c.fillStyle=s;c.fillRect(a,b,p,q)},O=(s,a,b,r)=>{c.fillStyle=s;c.beginPath();c.arc(a,b,r,0,7);c.fill()},Z=(s,...p)=>{c.fillStyle=s;c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.fill()},
 X=(s,a,b,z,u,m)=>{c.fillStyle=u;c.font=`700 ${z}px Lexend,system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,a,b,m);c.textBaseline='alphabetic'},G1=(s,l)=>{c.strokeStyle=s;c.lineWidth=l},m=w/2,court=()=>{F('#1667c7',0,y,w,h);F('#fff',0,h*.8,w,2.5)};
 if(k==='artis'){F('#3b0f3f',0,0,w,y);for(let i=0;i<w/16;i++)F(i%2?'#5b1a60':'#4a144e',i*16,0,16,y);for(const i of[-1,1]){const a=m+i*w*.36,b=m+Math.sin(t+i)*w*.12;Z('#fff3b033',[a-4,0],[a+4,0],[b+34,y],[b-34,y])}F('#5a2a63',0,y,w,h);F('#14213d',m-15,y-34,30,20);O('#8fd0f5',m,y-24,6.5);Z('#14213d',[m-3,y-14],[m+3,y-14],[m+13,y+14],[m+9,y+14],[m,y-6],[m-9,y+14],[m-13,y+14]);if(Math.sin(t*5)>-.3)O('#ff3b3b',m+10,y-30,2.6);return}
 if(k==='gudang'){F('#8d8577',0,0,w,y);for(let r=0;r<3;r++){const b=y-r*y*.32;for(let i=0;i<w/30+1;i++){const s=22+(i*7+r*5)%7,a=i*30-(r%2)*12;F(['#c99a5b','#b98848','#d7ac70'][(i+r)%3],a,b-s-3,27,s);F('#a5763a',a+11,b-s-3,5,s)}F('#5b6472',0,b-3,w,4)}F('#7b7468',0,y,w,h);const a=(t*38)%(w+60)-30;c.fillStyle='#3d3a36';c.beginPath();c.ellipse(a,y+3,8,4.5,0,0,7);c.fill();O('#3d3a36',a+8,y+1,3.6);G1('#3d3a36',1.6);c.beginPath();c.moveTo(a-7,y+3);c.quadraticCurveTo(a-14,y-2+Math.sin(t*9)*2,a-19,y+2);c.stroke();return}
 if(k==='angin'){F('#8ea3b4',0,0,w,y);for(let i=0;i<4;i++){const a=(i*w*.3+t*14)%(w+80)-40;for(const[p,q,r]of[[0,0,15],[15,4,12],[-15,4,11]])O('#c9d4dc',a+p,y*.5+q+(i%2)*9,r)}for(const a of[w*.05,w*.5,w*.95]){const s=Math.sin(t*3+a)*5+9;G1('#5b4630',5);c.beginPath();c.moveTo(a,y);c.quadraticCurveTo(a,y*.75,a+s*.6,y*.6);c.stroke();O('#3f8a4f',a+s,y*.56,14);O('#4fa261',a+s+8,y*.6,10)}court();return}
 if(k==='cuci'){F('#cfeee4',0,0,w,y);for(let i=0;i<w/16;i++)F('#bfe3d7',i*16,0,1.5,y);for(let i=0;i<Math.ceil(w/52)+1;i++){const a=i*52-8;F('#fff',a,y-46,44,46);F('#d5dbe4',a,y-46,44,8);O('#9fb0c4',a+22,y-18,14);O('#274b73',a+22,y-18,11);c.save();c.translate(a+22,y-18);c.rotate(t*2.4+i);F('#4fbf7a',-7,-3.5,14,7);F('#d9f7e4',-2,-1.5,4,3);c.restore()}F('#e9eef4',0,y,w,h);for(let i=0;i<6;i++){const a=(i*67+t*22)%w,b=(i*41+t*26)%(y*.7)+12;c.save();c.translate(a,b);c.rotate(Math.sin(t*2+i));F('#4fbf7a',-7,-3.5,14,7);O('#d9f7e4',0,0,2);c.restore()}return}
 if(k==='ndan'){F('#d8e6ee',0,0,w,y);F('#eef3f6',w*.02,y*.5,w*.96,y*.5);for(let i=0;i<8;i++)F('#9db4c4',w*(.05+i*.12),y*.6,w*.06,y*.2);F('#5f6f7d',0,y,w,h);for(let i=0;i<w/30+1;i++)F('#fff',i*30,y+7,2.5,h);const s=Math.max(0,Math.sin(t*.8))*.5;c.save();c.translate(m-40,y-6);c.rotate(-s);for(let i=0;i<8;i++)F(i%2?'#fff':'#e3222b',i*11,-3,11,6);c.restore();F('#14213d',m-46,y-14,9,22);for(const a of[w*.06,w*.5+58,w*.94]){Z('#ff7a00',[a-7,y+8],[a+7,y+8],[a+2,y-12],[a-2,y-12]);F('#fff',a-4,y-3,8,3.4)}return}
 if(k==='utara'){F('#d9f1fb',0,0,w,y);for(const a of[w*.08,w*.92-50+16]){F('#fff',a,y*.44,50,17);F('#a9c4d2',a+4,y*.44+12,42,2.5);G1('#8fd0f5',1.6);for(let i=0;i<4;i++){c.beginPath();c.moveTo(a+8+i*11,y*.44+20);c.lineTo(a+6+i*11+Math.sin(t*6+i)*3,y*.44+32);c.stroke()}}for(let i=0;i<w/11;i++)Z('#a8ddf3',[i*11,0],[i*11+9,0],[i*11+4.5,7+(i*5)%11]);F('#eefaff',0,y,w,h);for(const[a,s]of[[m,1]]){O('#fff',a,y+3,13*s);O('#fff',a,y-14,9*s);O('#14213d',a-3,y-16,1.3);O('#14213d',a+3,y-16,1.3);Z('#ff8a00',[a,y-13.5],[a+9,y-12],[a,y-11]);G1('#e3222b',3.4);c.beginPath();c.moveTo(a-7,y-7);c.lineTo(a+7,y-7);c.stroke()}for(let i=0;i<32;i++)O('#fff',(i*53+Math.sin(t+i)*9)%w,(i*29+t*24)%h,1.9);return}
 if(k==='modal'){F('#ffe7b8',0,0,w,y);Z('#c96f4a',[-5,y*.62],[w*.2,y*.34],[w*.42,y*.62]);F('#f3d9b0',w*.02,y*.6,w*.36,y*.4);Z('#b35c3a',[w*.6,y*.62],[w*.8,y*.36],[w+5,y*.62]);F('#ecd0a4',w*.63,y*.6,w*.35,y*.4);court();G1('#8a6a42',3);c.beginPath();c.moveTo(m-44,y+10);c.lineTo(m-44,y*.52);c.moveTo(m+44,y+10);c.lineTo(m+44,y*.52);c.stroke();G1('#14213d',1.6);c.beginPath();c.moveTo(m-44,y*.56);c.quadraticCurveTo(m,y*.68,m+44,y*.56);c.stroke();[['#e3222b',-27],['#fff',-7],['#ffc91f',13],['#2fbf78',31]].forEach(([s,a],i)=>{const b=y*.6+(1-Math.abs(a)/44)*6;c.save();c.translate(m+a,b);c.rotate(Math.sin(t*3+i)*.12);F(s,-7,0,14,17);F(s,-10,0,20,6);c.restore()});return}
 if(k==='model'){F('#f6d5e6',0,0,w,y);for(let i=0;i<Math.ceil(w/44);i++){const a=i*44+5;F('#c98a2b',a,y*.36,34,y*.64);F('#e4f3fb',a+3,y*.36+3,28,y*.64-3);Z('#ffffffaa',[a+6,y*.9],[a+20,y*.42],[a+26,y*.42],[a+12,y*.9])}F('#e9a9c8',0,y,w,h);for(let i=0;i<5;i++){const s=Math.max(0,Math.sin(t*3+i*1.9)),a=w*(.1+i*.2),b=y*(.5+(i%3)*.13);Z('#fff',[a-8*s,b],[a,b-2*s],[a+8*s,b],[a,b+2*s]);Z('#fff',[a,b-8*s],[a+2*s,b],[a,b+8*s],[a-2*s,b])}return}
 if(k==='makan'){F('#ffd9a0',0,0,w,y);for(let i=0;i<w/40;i++){G1('#8a4a24',1.2);c.beginPath();c.moveTo(i*40+20,0);c.lineTo(i*40+20,y*.4);c.stroke();O('#e3222b',i*40+20,y*.46,7)}F('#c98d5e',0,y,w,h);F('#1c7fb8',m-30,y-22,60,26);F('#fff',m-26,y-18,52,13);X('BAKSO',m,y-11,10,'#e3222b');F('#14213d',m-34,y-26,68,5);O('#2b2b2b',m-18,y+6,6);O('#2b2b2b',m+18,y+6,6);F('#aab4c2',m-14,y-38,28,12);for(let i=0;i<4;i++){const f=(t*.5+i/4)%1;O(`rgba(255,255,255,${.75*(1-f)})`,m-8+i*5+Math.sin(f*6+i)*4,y-40-f*24,3+f*6)}return}
 if(k==='garong'){F('#2b2f52',0,0,w,y);O('#ffe9a8',w*.93,y*.5,10);F('#3a3f69',0,y*.52,w,y*.48);for(let i=0;i<Math.ceil(w/40);i++)F(i%2?'#ffd98a':'#f5b85a',i*40,y*.5,40,8);F('#1f2340',0,y,w,h);F('#f4ead0',m-25,y*.62,50,34);X('DICARI',m,y*.62+9,9.5,'#c8202a');X('COACH',m,y*.62+20,9.5,'#14213d');X('hidup-hidup',m,y*.62+29,6.5,'#14213d');for(const a of[w*.03,w*.5]){const b=Math.sin(t*1.3+a)>.93?.3:2;c.fillStyle='#fff';c.beginPath();c.ellipse(a+(a>w*.4?40:8),y*.76,3,b,0,0,7);c.ellipse(a+(a>w*.4?50:18),y*.76,3,b,0,0,7);c.fill()}return}
 if(k==='lurah'){F('#cfe7f5',0,0,w,y);Z('#b35c3a',[w*.1,y*.48],[w*.2,y*.28],[w*.8,y*.28],[w*.9,y*.48]);F('#f7f1dd',w*.13,y*.48,w*.74,y*.52);F('#c9b98a',0,y,w,h);F('#14213d',m-33,y*.56,66,30);X('ANTREAN',m,y*.56+8,8,'#fff');X(String(1204+Math.floor(t/2)%7),m,y*.56+20,13,'#ff5a3c');for(const a of[w*.05,w*.95]){F('#8a93a8',a-1.5,y*.3,3,y*.7);const s=Math.sin(t*4+a)*2;Z('#ffc91f',[a,y*.32],[a+15,y*.36+s],[a,y*.46])}return}
 if(k==='ajar'){F('#e7ecf3',0,0,w,y);court();F('#6b4a2b',m-42,y*.44,84,48);F('#1f5f46',m-38,y*.44+4,76,40);X('BACKHAND',m,y*.44+13,9.5,'#fff');X('2',m-10,y*.44+31,19,'#ff8f8f');X('/100',m+13,y*.44+33,10,'#fff');G1('#ff8f8f',2);c.beginPath();c.ellipse(m-10,y*.44+30,12,10,Math.sin(t*2)*.08,0,7);c.stroke();return}
 if(k==='kembar'){F('#bfe3f7',0,0,w,y);F('#8b95a5',0,y,w,h);[[w*.01,'PADEL'],[w*.51,'PADEL ASLI']].forEach(([a,s],i)=>{F('#fff',a,y*.5,w*.48,y*.5);F('#e3222b',a,y*.5,w*.48,15);X(s,a+w*.24,y*.5+8,10,'#fff');for(let j=0;j<6;j++)F(j%2?'#fff':'#ffc91f',a+j*w*.08,y*.5+15,w*.08,6);F('#5aa9d6',a+w*.2,y*.5+27,w*.09,y*.5-27)});Z('#ffc91f',[w*.985,y*.42],[w*.95,y*.46],[w*.985,y*.5]);return}
 if(k==='jual'){F('#bfe3f7',0,0,w,y);F('#d6dbe3',w*.08,y*.42,w*.84,y*.58);for(let i=0;i<6;i++)F('#9fd3ee',w*(.11+i*.135),y*.5,w*.1,y*.5);F('#8b95a5',0,y,w,h);c.save();c.translate(m,y*.62);c.rotate(-.05+Math.sin(t*2)*.012);F('#ffc91f',-56,-10,112,20);X('DIJUAL CEPAT',0,1,12,'#c8202a');c.restore();[['#ff5a7a',-12],['#3fc27a',0],['#ffb21f',12]].forEach(([s,a])=>{O(s,m+a,y+1,6.5);Z('#f4ead0',[m+a-5,y+4],[m+a+5,y+4],[m+a,y+16])});return}
 if(k==='kabur'){F('#cdd6e0',0,0,w,y);F('#7d8794',w*.1,y*.4,w*.8,y*.6);for(let i=0;i<12;i++)F('#69737f',w*.1,y*.4+i*y*.05,w*.8,2);F('#8b95a5',0,y,w,h);F('#fff',m-24,y*.5,48,27);X('TUTUP',m,y*.5+9,11,'#c8202a');X('jangan dicari',m,y*.5+20,6.5,'#14213d');const s=Math.sin(t*5)*1.5;G1('#5b6472',3.4);c.beginPath();c.arc(m+s,y-12,6,Math.PI,0);c.stroke();F('#ffb21f',m-9+s,y-12,18,14);O('#14213d',m+s,y-6,2.2);return}
 if(k==='pesta'){F('#2c2f63',0,0,w,y);for(let i=0;i<w/18;i++)O(['#ffc91f','#ff5a7a','#5fd3ff','#7ee08a'][(i+Math.floor(t*3))%4],i*18+6,y*.36+Math.sin(i*.8)*5,3);court();for(const[a,s,i]of[[.05,'#ff5a7a',0],[.13,'#ffc91f',1],[.5,'#5fd3ff',2],[.88,'#7ee08a',3],[.96,'#ff8a00',4]]){const b=y*.62+Math.sin(t*1.5+i)*5;G1('#ffffff88',1);c.beginPath();c.moveTo(w*a,b+10);c.lineTo(w*a,y);c.stroke();c.fillStyle=s;c.beginPath();c.ellipse(w*a,b,9,11,0,0,7);c.fill()}return}
 if(k==='kos'){F('#cfe7f5',0,0,w,y);F('#f1e3c4',w*.03,y*.36,w*.94,y*.64);for(let i=0;i<7;i++){const a=w*(.06+i*.13);F('#8a5a34',a,y*.62,w*.075,y*.38);O('#ffc91f',a+w*.06,y*.82,1.6);X(String(i+1),a+w*.037,y*.7,8.5,'#fff')}F('#1667c7',0,y,w,h);F('#fff',0,h*.8,w,2.5);F('#e3222b',m-57,y*.4,114,18);X('KOS 14 KAMAR',m,y*.4+9.5,11.5,'#fff');G1('#14213d',1);c.beginPath();c.moveTo(m-34,y*.9);c.lineTo(m+34,y*.9);c.stroke();[['#ff8a00',-22],['#5aa9d6',0],['#d9487d',22]].forEach(([s,a],i)=>F(s,m+a-6,y*.9,12,11+Math.sin(t*3+i)))}}
