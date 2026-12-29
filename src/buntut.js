// ---------- keputusan berbuntut: pilihan di drama lama ditagih beberapa bulan kemudian
// BUNTUT: k drama asalnya, i nomor pilihannya, j [paling cepat, paling lama] bulan, y isyarat halus di layar hasil, lalu isi adegannya.
// o: {l tulisan, c uang (juta, minus = bayar), p kepuasan [pemula, kompetitif, sosial, kantoran], f dampak lain, h hasil}
// Menunggu di G.bt [{k,i,m,d bulan dipilih}]; satu cerita tidak terulang dalam BTN.ulang bulan (G.btU). Hanya di pusat.
// duluan: peluang drama yang punya buntut dipilih lebih dulu; jauh: boleh muncul lagi setelah sekian cerita lain (sekitar 20 bulan)
const BTN={ulang:24,duluan:.55,jauh:60};
STAF.push({n:'Polisi Siber',h:'cap',hc:'#22304f',sk:'#c98d5e',baju:'#22304f',alat:'nota'},{n:'Pemilik Sebelah',h:'short',hc:'#8a8f98',sk:'#cf9768',baju:'#7c3aed',kumis:1},{n:'Mantan Calo',h:'cap',hc:'#1b2a4a',sk:'#b97a4b',baju:'#b3151d',kaca:1},{n:'Pak Dewan',h:'peci',hc:'#14213d',sk:'#c08452',baju:'#f4f4f0',kumis:1,alat:'nota'});
const untungan=(a,b)=>Math.random()<.5?a():b();
const BUNTUT=[
 {k:'bocil',i:1,j:[4,6],y:'Bocilnya mencatat sesuatu di buku PR.',t:'Bocil yang kamu suruh diam masuk TV',w:['Bocil Akademi','Bapak Kompetitif'],s:['Makasih, Om!','Jangan sebut saya'],
  b:'Dia juara nasional. "Terima kasih buat lapangan yang menyuruh saya diam, biar Om-nya nggak malu." Om-nya sekarang terkenal se-Indonesia.',o:[
  {l:'Undang dia latihan di sini',c:-8,p:[6,-4,3,0],f:()=>nama(6),h:'Dia datang bawa tiga piala dan satu surat dari Om-nya. Isinya somasi.'},
  {l:'Minta maaf di media sosial',p:[2,-7,6,1],f:()=>nama(3),h:'Permintaan maafmu ditonton 900 ribu orang. Om-nya ikut ditandai.'},
  {l:'Bela Om-nya',p:[-5,7,-3,2],f:()=>{G.member+=2},h:'Om-nya langsung bayar member untuk dua temannya. Syaratnya satu, TV di kantin dimatikan.'}]},
 {k:'bocil',i:0,j:[4,6],y:'Bocilnya menyimpan tangkapan layarnya.',t:'30 bapak-bapak menyerbu kasir',w:['Bapak Kompetitif','Bocil Akademi'],s:['Ajari saya bandeja!','Om lagi?'],
  b:'Bocil di foto itu juara, lalu menyebut lapanganmu di TV. Besoknya 30 bapak-bapak datang mendaftar. Motivasinya bukan prestasi, tapi dendam ke anak SD.',o:[
  {l:'Buka kelas "Balas Dendam"',c:8,p:[-3,8,-2,2],f:()=>{if(jalan('academy'))G.murid=lim(G.murid+6,0,16*G.courts)},h:'Penuh sampai akhir tahun. Materi pertama: menerima kenyataan.'},
  {l:'Tanding ulang, jual tiket',c:5,p:[3,-7,7,0],f:()=>nama(4),h:'Tiga puluh lawan satu, bergiliran. Bocilnya masih sempat mengerjakan PR.'},
  {l:'Masukkan ke kelas pemula',c:-2,p:[-4,2,1,4],f:()=>{G.member+=6},h:'Mereka satu kelas dengan bocil lain. Kalah lagi, tapi sekarang lebih merata.'}]},
 {k:'nunggak',i:1,j:[3,5],y:'Dia mencatat namamu baik-baik.',t:'Cicilan ke-10 lunas, orangnya sudah naik jabatan',w:['Anak Kos','Mbak Kasir'],s:['Sewa setahun, ya','Ini Mas Nunggak?'],
  b:'Dia sekarang memegang anggaran kantor 400 orang, dan ingat siapa yang dulu sabar. Langsung mau sewa setahun. Lalu dia berbisik, "Kuitansinya dilebihkan dikit, ya."',o:[
  {l:'Boleh sewa, kuitansinya asli',c:12,p:[-3,-5,-1,8],f:()=>{G.member+=4},h:'Dia menghela napas, lalu setuju. Jam 7 malam sekarang isinya rapat sambil pegang raket.'},
  {l:'Bisa diatur',p:[-2,-3,-2,1],f:()=>untungan(()=>money(28),()=>{money(-22);nama(-6);R.bt=1}),h:()=>R.bt?'Auditor kantornya ikut mendaftar member. Uangnya dikembalikan, plus denda, plus rompi buat dia.':'Uangnya masuk dua kali lipat. Kamu sekarang kaget tiap ada orang bawa map.'},
  {l:'Tolak, masih trauma menagih',p:[3,4,1,-7],h:'Dia sewa di lapangan sebelah. Setahun, bayar di muka, tunai.'}]},
 {k:'nunggak',i:0,j:[3,5],y:'Fotonya lupa diberi tanggal turun.',t:'Foto penunggak itu masih di kasir',w:['Anak Kos','Bapak Kompetitif'],s:['Om, saya bisa jelaskan','Ini kamu, kan?'],
  b:'Utangnya sudah lama lunas, fotonya lupa diturunkan. Bapak calon istrinya ternyata main di sini. "Court Rp3 juta saja nunggak, apalagi anak saya."',o:[
  {l:'Jelaskan ke bapaknya',c:-4,p:[5,-2,5,2],h:'Bapaknya luluh. Kamu diundang ke resepsinya, dan isi amplopmu sudah ditentukan.'},
  {l:'"Itu foto member teladan, Pak"',p:[2,-2,6,-3],f:()=>untungan(()=>nama(3),()=>{nama(-5);R.bt=1}),h:()=>R.bt?'Bapaknya membaca tulisan kecil di bawahnya: "NUNGGAK". Sekarang kamu ikut tidak direstui.':'Bapaknya percaya, dan minta fotonya sendiri dipajang di sebelahnya.'},
  {l:'Utang ya utang',c:4,p:[-7,6,-4,3],h:'Pernikahannya batal, kasirmu jadi disiplin. Semua tunggakan lunas sore itu juga.'}]},
 {k:'jamempat',i:1,j:[2,4],y:'Kuncinya dikembalikan. Rasanya agak hangat.',t:'Satu kunci, sekarang jadi tujuh',w:['Founder Startup','Mas Udin'],s:['Iurannya sudah lunas','Lunas ke siapa?'],
  b:'Diam-diam ada komunitas subuh 22 orang, lengkap dengan ketua, seragam, dan bendahara. Bendaharanya galak soal iuran. Setornya bukan ke kamu.',o:[
  {l:'Resmikan, iurannya lewat kasir',c:7,p:[-2,-5,2,3],f:()=>{G.member+=6;warga(8)},h:'Bendaharanya menangis waktu serah terima. Kasnya ternyata lebih sehat dari kasmu.'},
  {l:'Ganti semua gembok',c:-5,p:[3,4,-6,-5],f:()=>warga(-10),h:'Besoknya mereka main di depan gerbang, net-nya jemuran. Satu RT tidur nyenyak, kecuali yang punya jemuran.'},
  {l:'Daftar jadi anggotanya',c:-2,p:[2,-3,7,4],f:()=>nama(3),h:'Kamu bayar iuran untuk main di lapanganmu sendiri. Bulan pertama sudah ditegur karena telat.'}]},
 {k:'salahgrup',i:1,j:[2,3],y:'Satu member menawarkan bantuan. Foto profilnya berseragam.',t:'Kasus "HP kasir dibajak" terpecahkan',w:['Polisi Siber','Mbak Kasir'],s:['Ketemu, cuma 4 menit','Saya diam saja, Bos'],
  b:'Satu member ternyata polisi siber, dan dengan senang hati menyelidiki. Hasilnya: tidak ada pembajak. Yang ada kasir yang kesal dan bos yang mengarang. Grup member ganti nama jadi "Korban Bos Pelit".',o:[
  {l:'Mengaku, traktir satu grup',c:-6,p:[4,1,7,2],f:()=>nama(4),h:'Traktirannya tisu, satu orang satu gulung. Kali ini tidak kamu hitung.'},
  {l:'Naikkan bonus kasir',c:-3,p:[1,2,-2,3],h:'Mbak Kasir langsung lupa semuanya. Ternyata ingatannya ada tarifnya.'},
  {l:'Tuduh polisinya yang membajak',p:[-3,-4,4,-6],f:()=>nama(-5),h:'Dia tersenyum, lalu mencatat pelat nomormu.'}]},
 {k:'coachsebelah',i:2,j:[3,5],y:'Kata Mas Udin, yang menerima buburnya bukan Coach.',t:'Buburmu dimakan pemilik sebelah',w:['Pemilik Sebelah','Juragan'],s:['Cuma kamu yang jenguk','Itu buat Coach...'],
  b:'Hari itu dia memang sakit. "Karyawan saya 12, investor saya 3. Yang jenguk cuma musuh." Dia mengajak damai. Coach-mu ketahuan sehat walafiat.',o:[
  {l:'Damai, 6 bulan tanpa perang harga',p:[-4,-1,-3,-2],f:()=>{G.damai=G.month+6;for(const v of G.rival)v.promo=0;pasar()},h:'Kalian salaman, dan satu area ikut berhenti banting harga. Pemain yang hobinya mengadu harga kalian mendadak kehilangan pekerjaan.'},
  {l:'Minta Coach-nya saja',c:-6,p:[7,5,-2,2],f:()=>{if(jalan('academy'))G.murid=lim(G.murid+4,0,16*G.courts)},h:'Coach kembali penuh waktu. Dia minta tunjangan bubur.'},
  {l:'Kirim tagihan buburnya',c:1,p:[-1,4,-4,-1],f:()=>{nama(-3);const v=G.rival.find(v=>!v.mega);if(v){v.promo=2;pasar()}},h:'Rp18 ribu, dibayar lunas. Besoknya tarif di sana turun lagi.'}]},
 {k:'handuk',i:2,j:[2,4],y:'Satu handuk dibawa orang yang kopernya berstiker bandara.',t:'Handuk "HASIL CURIAN" sampai ke luar negeri',w:['Selebgram','Mbak Kasir'],s:['Beli di mana, Kak?','Itu nggak dijual'],
  b:'Handukmu dipakai anak pejabat yang sedang liburan, dan fotonya viral. Komentar teratas: "Akhirnya ada yang jujur."',o:[
  {l:'Jual versi resminya',c:10,p:[-3,-1,6,-4],f:()=>nama(2),h:'Laku 200 lembar. Yang asli tetap lebih dicari, karena harus dicuri.'},
  {l:'Minta handuknya dikembalikan',p:[3,5,-4,4],f:()=>nama(-3),h:'Dikembalikan lewat ajudan, sudah dicuci dan disetrika. Katanya itu pengembalian pertama tahun ini.'},
  {l:'Pura-pura tidak kenal',p:[-1,-2,-3,2],f:()=>nama(7),h:'Logomu memenuhi separuh foto. Kamu tetap bilang itu lapangan lain.'}]},
 {k:'calo',i:1,j:[5,7],y:'Dia juga minta nomor tukang kacamu.',t:'Mantan calomu buka lapangan sendiri',w:['Mantan Calo','Juragan'],s:['Dari yang terbaik!','Kok nunjuk saya?'],
  b:'Enam court, dibayar tunai. Di pidatonya dia bilang, "Saya belajar memeras dari yang terbaik," lalu menunjuk kamu. Semua tepuk tangan.',
  aw:()=>{if(G.rival.length<AREA.maks&&!G.rival.some(v=>v.n==='Padel Jam Tujuh')){G.rival.push(pesA({n:'Padel Jam Tujuh',x:1.25,q:1.05,col:'#7c2d12',d:'Slotnya habis dalam 4 detik. Yang membeli mereka, yang menjual lagi juga mereka.'}));pasar()}},o:[
  {l:'Naik panggung, tagih royalti',c:7,p:[-4,-3,1,-1],f:()=>nama(-4),h:'Dibayar di tempat, difoto wartawan. Judul beritanya bukan "Royalti".'},
  {l:'Bikin aturan anti-calo sekarang',c:-6,p:[6,3,3,6],h:'Telat setengah tahun, tapi pemainmu tepuk tangan. Lebih pelan dari yang di sana.'},
  {l:'Rekrut dia jadi admin booking',c:-3,p:[-4,-2,-3,3],f:()=>{G.member+=8},h:'Slotmu sekarang selalu habis dalam 4 detik. Kamu memutuskan tidak bertanya.'}]},
 {k:'caleg',i:1,j:[5,7],y:'Dia bertanya pajaknya dihitung dari mana, lalu mencatat.',t:'Yang balihonya kamu pajaki, menang sungguhan',w:['Pak Dewan','Juragan'],s:['Program 100 hari!','Itu kan bercanda'],
  b:'Dia keterusan nyaleg, dan menang. Program 100 hari pertamanya: pajak padel. Kamu protes, dia senyum. "Lho, kan Juragan yang ngajarin."',o:[
  {l:'Bayar, minta kuitansi',c:-9,p:[2,1,-1,4],f:()=>nama(2),h:'Kuitansinya keluar tiga bulan lagi, lengkap dengan fotonya ukuran baliho.'},
  {l:'Tawari main gratis tiap Rabu',c:-2,p:[-5,-6,0,3],f:()=>nama(-3),h:'Pajaknya ditunda. Yang datang 19 orang, yang main cuma ajudannya.'},
  {l:'Ajak pemain protes bareng',p:[3,4,6,-6],f:()=>untungan(()=>nama(5),()=>{money(-14);R.bt=1}),h:()=>R.bt?'Protesnya berhasil, pajaknya dihapus dan diganti retribusi. Angkanya sama.':'Protesnya viral, pajaknya batal. Dia mengaku itu usulnya sejak awal.'}]},
 {k:'kurang',i:0,j:[4,6],y:'Malamnya terdengar bunyi "pok" dari court yang sudah tutup.',t:()=>G.papan?'Peringkat 3 Trekkr Leaderboard: Udin':'Yang ditakuti satu grup WA: Udin',w:['Mas Udin','Bapak Kompetitif'],s:['Permisi, mau menang','Audit ELO-nya!'],
  b:'Gajinya UMR, backhand-nya tidak. Tiap malam dia latihan lawan tembok, pakai raket sewaan. Bapak Kompetitif, yang raketnya Rp7 juta, baru saja kalah 6-1 dan minta ELO-nya diaudit.',o:[
  {l:'Sponsori dia ke turnamen',c:-6,p:[5,-3,6,2],f:()=>nama(6),h:'Dia juara. Pidatonya singkat: "Maaf, lantainya belum sempat saya pel."'},
  {l:'Jadikan lawan latihan berbayar',c:7,p:[-3,6,1,-4],h:'Antrenya dua minggu. Yang kalah wajib mengepel, jadi lantainya tetap bersih.'},
  {l:'Audit, demi Bapak Kompetitif',c:-1,p:[-5,5,-4,1],h:'Hasilnya keluar. ELO Mas Udin memang salah, seharusnya lebih tinggi.'}]},
 {k:'bintanglima',i:2,j:[3,5],y:'BudiAsli bertanya, masih mau paket berikutnya?',t:'Semua bintang limamu dihapus',w:['Tim HRD','Mbak Kasir'],s:['BudiAsli itu siapa?','Saya cuma bantu, Bos'],
  b:'BudiAsli juga memberi bintang 5 ke klinik sunat, tukang tambal ban, dan mantannya. Kalimatnya sama semua: "Pelayanan ramah, pasti balik lagi." Ulasanmu dihapus semua, termasuk yang asli.',aw:()=>nama(-5),o:[
  {l:'Minta member menulis ulang',c:-3,p:[3,2,4,3],f:()=>nama(3),h:'Masuk 40 ulasan jujur, rata-ratanya 3,9. Semuanya membahas tisu.'},
  {l:'Sewa BudiAsli lagi',c:-1,p:[-4,-5,1,-5],f:()=>untungan(()=>nama(10),()=>{nama(-6);R.bt=1}),h:()=>R.bt?'Ketahuan dalam sehari. BudiAsli sekarang membuka kelas etika digital.':'Bintangnya balik dalam semalam. Kalimatnya sudah beda: "Pelayanan ramah, PASTI balik lagi."'},
  {l:'Biarkan kosong, apa adanya',p:[2,5,-4,4],f:()=>{nama(-2);G.member+=2},h:'Yang datang malah bertambah. Mereka penasaran seburuk apa.'}]}];
const BTK=new Set(BUNTUT.map(x=>x.k)),cariBt=(k,i)=>BUNTUT.find(x=>x.k===k&&x.i===i);
// dipanggil saat pilihan drama diambil; mengembalikan isyarat untuk ditempel di kalimat hasil
function catatBt(k,i){const x=!G.pst&&cariBt(k,i);if(!x||G.month-((G.btU||{})[k+i]??-99)<BTN.ulang||(G.bt||[]).some(y=>y.k===k))return'';
 (G.bt=G.bt||[]).push({k,i,d:G.month,m:G.month+x.j[0]+Math.floor(Math.random()*(x.j[1]-x.j[0]+1))});return' '+x.y}
const siapBt=()=>(G.bt||[]).filter(y=>y.m<=G.month&&cariBt(y.k,y.i)&&DRAMA.some(d=>d.k===y.k)).sort((a,b)=>a.m-b.m)[0];
// di tengah bulan, menempati giliran drama. true kalau tampil; paling banyak satu tiap bulan
function buntutT(){const y=!G.pst&&G.btM!==G.month&&siapBt();if(!y)return false;const x=cariBt(y.k,y.i),d=DRAMA.find(d=>d.k===y.k),n=G.month-y.d;G.btM=G.month;G.bt=G.bt.filter(z=>z!==y);(G.btU=G.btU||{})[y.k+y.i]=G.month;R.bt=0;if(x.aw)x.aw();
 ask(isiD(x.t),`Ingat ini? ${n} bulan lalu: ${isiD(d.t)}. Kamu memilih "${isiD(d.o[y.i].l).replace(/["“”]/g,'')}".\n\n${isiD(x.b)}`,x.o.map((o,i)=>[o.l+(o.c?` (${o.c>0?'+':''}${rp(Math.abs(o.c)).replace(/ /g,'\u00a0')})`:''),()=>{if(o.c)money(o.c);if(o.f)o.f();puasI(...o.p);ukur('buntut',{cerita:y.k+y.i,pilihan:i+1,jeda:n});hud();return isiD(o.h)}]),{w:x.w,s:x.s});return true}
// kalimat menggantung di Laporan, sebulan sebelum tagihannya datang
const NANTI=['Ada yang menelepon kasir. Katanya dia masih ingat kamu.','Mas Udin bilang ada yang mencarimu. Orangnya tidak meninggalkan nama.','Satu keputusan lamamu sedang dalam perjalanan ke sini.'];
const kartuBt=()=>!G.pst&&siapBt()?`<div class="msb"><small>Bulan depan</small><p class="gt">${NANTI[G.month%NANTI.length]}</p></div>`:'';
