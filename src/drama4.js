// ---------- drama karyawan, sponsor, dan turnamen gelombang kedua
// STAF: karyawan yang bisa naik ke panggung drama. Bukan bagian FOLK, supaya tidak ikut datang sebagai tamu.
const STAF=[
 {n:'Mas Udin',h:'cap',hc:'#0b8a4d',sk:'#b97a4b',baju:'#0b8a4d',alat:'sapu'},
 {n:'Mbak Kasir',h:'hijab',hc:'#e06a00',sk:'#dba377',baju:'#14213d',alat:'nota'},
 {n:'Coach',h:'short',hc:'#3b2a1c',sk:'#c98d5e',baju:'#14213d'}];
// JUARAC: juara cabang (KOTA[k].pemain) yang masuk leaderboard pusat. Bukan bagian FOLK, tapi tetap harus punya wajah.
const JUARAC=[
 {n:'Daeng Volley',h:'bald',hc:'#1d1a1a',sk:'#a96f45',baju:'#c81e2c',kumis:1},
 {n:'Kang Smash',h:'cap',hc:'#1f9d63',sk:'#d9a377',baju:'#f59e0b'},
 {n:'Bang Chiquita',h:'peci',hc:'#1b2a4a',sk:'#b97a4b',baju:'#0f9d8a',kumis:1},
 {n:'Cak Vibora',h:'short',hc:'#241b17',sk:'#c08452',baju:'#0b8a4d',kaca:1},
 {n:'Bli Bandeja',h:'cap',hc:'#f4f4f0',sk:'#b5764a',baju:'#7c3aed'}];
const pemeran=n=>STAF.find(s=>s.n===n)||FOLK.find(f=>f.n===n)||JUARAC.find(f=>f.n===n);
const T_AWAL=['siluman','goodie','bagan','namatim'],T_TENGAH=['badcall','siluman','menangwo','molor','pialaburung','kram','drumband'];
{const awal=DRAMA.length,les=()=>!!jalan('academy'),adaS=()=>!!G.spon,tambahMurid=n=>{if(jalan('academy'))G.murid=lim(G.murid+n,0,16*G.courts)};DRAMA.push(
 // ----- karyawan
 {k:'coachsebelah',v:1,when:les,n:'coach kerja ganda',t:'Coach izin sakit, ketemu di court lain',w:['Coach','Anak SCBD'],s:['Ini terapi, Bos','Coach sehat?'],b:'Izinnya demam 39 derajat. Satu jam kemudian ada story dari lapangan sebelah: Coach sedang mengajar, pakai kaus yang kamu belikan.',km:['Coach-nya sekarang selalu ada. Sakitnya juga sembuh permanen.','Kelas saya batal, tapi coach-nya fit di lapangan lain.'],o:[
  {l:'Naikkan honor, minta setia',c:-8,p:[7,5,1,3],h:'Coach terharu dan sembuh saat itu juga. Suhu badannya turun begitu transfer masuk.'},
  {l:'Buat jadwal tetap, boleh kerja ganda',p:[2,3,-2,-3],h:'Hari Selasa dan Kamis milik sebelah. Kaus darimu tetap dipakai, untungnya ada logomu.'},
  {l:'Kirim bubur ke lapangan sebelah',c:-1,p:[-4,-3,7,1],h:'Diantar Mas Udin, lengkap dengan kartu "Cepat sembuh". Satu lapangan tepuk tangan. Coach pulang sebelum buburnya habis.'}]},
 {k:'coachcurhat',v:1,when:les,n:'coach curhat',t:'Les satu jam, 50 menit curhat',w:['Coach','Geng Arisan'],s:['Dia bilang bosan','Terus, Coach?'],b:'Muridnya bayar untuk belajar bandeja. Yang didapat kisah mantan Coach dari awal sampai blokir. Anehnya, tiga murid minta tambah jam.',km:['Forehand saya mulai jadi. Coach juga mulai move on.','Tiga kali les, yang saya kuasai cuma nama mantannya.'],o:[
  {l:'Curhat maksimal 5 menit',p:[6,4,-4,3],h:'Coach pasang timer. Di menit kelima ceritanya selalu berhenti di bagian paling seru.'},
  {l:'Buka kelas "Padel dan Curhat"',c:5,p:[-2,-5,10,1],h:'Penuh dalam sehari. Yang dibawa bukan raket, tapi tisu.'},
  {l:'Carikan Coach jodoh',c:-2,p:[1,-2,6,-3],h:'Berhasil. Sekarang 50 menit isinya cerita pacar baru, tapi nadanya lebih ceria.'}]},
 {k:'coachcontoh',v:1,when:les,n:'sertifikat coach',t:'Di sertifikat Coach ada tulisan "CONTOH"',w:['Mantan Tenis','Coach'],s:['Kok ada watermark?','Itu desainnya, Pak'],b:'Sertifikatnya dibingkai emas dan dipajang di kasir dua bulan. Baru hari ini ada yang membacanya sampai bawah.',km:['Coach-nya kursus beneran. Sekarang yang diajarkan juga beneran.','Sertifikatnya contoh, pelajarannya juga contoh.'],o:[
  {l:'Kursuskan sampai lulus',c:-7,p:[8,7,0,3],h:'Pulang dengan sertifikat asli dan ilmu baru: ternyata selama ini dia memegang raketnya kebalik.'},
  {l:'Turunkan bingkainya diam-diam',p:[-4,-6,2,-2],h:'Bekas pakunya kelihatan. Kamu tutup dengan foto Mas Udin.'},
  {l:'Uji di court lawan Mantan Tenis',p:[3,5,4,-4],h:'Coach menang 6-4. Tidak ada yang menanyakan kertas lagi, tapi court dipakai dua jam gratis.'}]},
 {k:'hajatan',v:1,n:'semua karyawan cuti',t:'Satu hajatan, semua karyawan cuti',w:['Mas Udin','Mbak Kasir'],s:['Sepupu saya nikah','Sepupu saya juga'],b:'Dulu Mas Udin membawa "teman-teman yang rajin". Ternyata satu keluarga besar. Sabtu ini sepupunya menikah, dan pegawai yang tersisa cuma kamu.',km:['Staf dadakannya sigap. Kasirnya bahkan bisa senyum.','Yang jaga kasir pemiliknya sendiri. Kembaliannya salah terus.'],o:[
  {l:'Sewa staf harian',c:-6,p:[3,2,1,5],h:'Semua berjalan lancar. Mas Udin agak tersinggung mendengarnya.'},
  {l:'Jaga sendiri dari pagi sampai malam',p:[-3,-3,4,-5],h:'Kamu jadi kasir, tukang pel, dan wasit. Jam 9 malam kamu minta naik gaji ke diri sendiri.'},
  {l:'Pindahkan hajatannya ke sini',c:4,p:[-3,-9,9,-4],h:'Pelaminan di court 1, prasmanan di court 2. Pengantinnya masuk lewat pintu kaca, diiringi "vamos".'}]},
 {k:'resignstiker',v:1,n:'resign lewat stiker',t:'Resign lewat stiker WhatsApp',w:['Mbak Kasir','Tim HRD'],s:['Kan sudah saya kirim','Ini stiker kucing'],b:'Jam 7 malam, antrean delapan orang, kasir kosong. Dicek di WhatsApp, ada satu stiker: kucing melambai, tulisannya "dadah".',km:['Kasirnya balik lagi. Antrean malam jadi manusiawi.','Antre bayar lebih lama dari main.'],o:[
  {l:'Tanya baik-baik, tambah gaji',c:-5,p:[4,2,4,6],h:'Ternyata itu stiker selamat malam. Dia tidak pernah resign, tapi gajinya sudah telanjur naik.'},
  {l:'Balas pakai stiker juga',p:[-2,0,6,-4],h:'Perang stiker sampai jam 11 malam. Hasil akhirnya dia masuk lagi, kalian berdua tidak tahu kenapa.'},
  {l:'Mas Udin pegang kasir',p:[2,-2,1,-3],h:'Kembaliannya selalu dibulatkan ke atas, "biar gampang, Bos". Untuk pertama kalinya kas selisih lebih kecil dari yang kamu takutkan.'}]},
 {k:'salahgrup',v:1,n:'kasir salah kirim grup',t:'"Bos pelit" terkirim ke grup member',w:['Mbak Kasir','Selebgram'],s:['Salah kirim, Bos!','Sudah di-screenshot'],b:'Pesannya: "Bos pelit, tisu toilet aja dihitung." Harusnya ke grup staf, masuknya ke grup berisi 240 member. Sudah dibaca 198 orang, dan 40 di antaranya setuju.',km:['Bosnya bisa ketawa. Tisunya sekarang juga dua lapis.','Tisu toiletnya memang dihitung. Saya saksinya.'],o:[
  {l:'Beli tisu satu truk, foto, kirim',c:-4,f:()=>nama(4),p:[4,1,8,4],h:'Fotonya dapat 160 jempol. Stoknya cukup sampai masa sewa tanah habis.'},
  {l:'"HP kasir dibajak"',p:[2,-3,-4,-2],h:'Tidak ada yang percaya. Pembajak mana yang tahu jumlah tisu di toiletmu?'},
  {l:'Balas: "Betul. Tersisa 14 lembar."',p:[0,2,6,-3],h:'Grup meledak. Sejak itu orang datang membawa tisu sendiri, sebagai donasi.'}]},
 {k:'slipgaji',v:1,n:'slip gaji bocor',t:'Slip gaji ketinggalan di printer',w:['Mas Udin','Coach'],s:['Kok gajimu segitu?','Itu sama bonus'],b:'Pagi ini semua karyawan tersenyum aneh. Mas Udin mengepel sambil menghitung. Coach dipanggil "Sultan" sejak jam 6.',km:['Stafnya kompak lagi. Handuknya datang tanpa keluhan.','Minta handuk, dijawab, "Tanya yang gajinya besar."'],o:[
  {l:'Ratakan sedikit, semua naik',c:-9,p:[5,4,5,6],h:'Damai. Mas Udin mentraktir Coach kopi, dan struknya dibingkai.'},
  {l:'Jelaskan aturan gaji satu per satu',p:[1,2,-3,3],h:'Rapat tiga jam. Semua paham, tidak ada yang setuju.'},
  {l:'Traktir makan, ganti topik',c:-2,p:[-1,-2,4,-1],h:'Selama makan tidak ada yang membahas gaji. Selesai makan, Mas Udin bertanya siapa yang bayar.'}]},
 {k:'ligamalam',v:1,n:'liga rahasia karyawan',t:'Jam 1 pagi, lampu court masih menyala',w:['Mas Udin','Mbak Kasir'],s:['Kami tes lampu, Bos','Skornya 5-4'],b:'Tagihan listrik naik, jadi kamu cek CCTV. Tiap malam ada liga rahasia antarkaryawan, lengkap dengan klasemen, komentator, dan tukang bakso.',km:['Stafnya jago main. Sekarang ada teman kalau kurang satu orang.','Bola sewaan sudah capek sebelum kami datang.'],o:[
  {l:'Resmikan, main sebelum jam 10 malam',c:-2,p:[6,3,6,1],h:'Semangat kerja naik. Pemain yang kurang orang sekarang tinggal menunjuk staf. Mas Udin selalu dipilih duluan.'},
  {l:'Buka untuk umum, jual tiket',c:6,p:[-1,4,5,-7],h:'Mas Udin punya suporter sendiri. Spanduknya "Pel, Peras, Smash".'},
  {l:'Kunci panel lampunya',p:[-3,0,-5,3],h:'Listrik turun. Senyum staf ikut dipadamkan.'}]},
 {k:'diskonsenyum',v:1,n:'diskon versi kasir',t:'Kasir punya kode promo sendiri',w:['Mbak Kasir','Anak Kos'],s:['Diskon senyum, Kak','Saya senyum terus'],b:'Di laporan ada kode "MANIS30", dipakai 64 kali bulan ini. Kamu tidak pernah membuatnya. Syaratnya cuma satu: senyumnya tulus, dinilai oleh Mbak Kasir.',km:['Datang murung, pulang hemat. Kasirnya psikolog.','Saya senyum tiga kali, tetap bayar penuh.'],o:[
  {l:'Resmikan jadi promo Senin pagi',c:-3,f:()=>nama(3),p:[6,-2,8,3],h:'Senin pagi penuh orang tersenyum tidak wajar. Yang lewat di depan mengira ini klinik gigi.'},
  {l:'Hapus kodenya, tegur kasir',c:3,p:[-5,1,-5,-1],h:'Kas bocornya berhenti. Mbak Kasir sekarang ramah sesuai SOP, yaitu tidak terlalu.'},
  {l:'Biarkan, asal kamu juga dapat',p:[1,-4,4,-2],h:'Kamu tersenyum ke kasir. Dia menatapmu lama, lalu bilang, "Harga normal, Bos."'}]},
 {k:'udinviral',v:1,n:'Mas Udin viral',t:'Mas Udin lebih terkenal dari lapangannya',w:['Mas Udin','Selebgram'],s:['Permisi, mau ngepel','Mas, tos dulu!'],b:'Videonya mengepel sambil mengembalikan smash pakai gagang pel ditonton 2 juta kali. Pagi ini 30 orang antre foto. Tidak ada yang menyewa court.',km:['Sempat main bareng Mas Udin. Kalah, tapi bangga.','Mau tanya loker, disuruh antre foto dulu.'],o:[
  {l:'Jadikan wajah lapangan',c:-3,e:'udinmanajer',f:()=>{nama(6);G.member+=4},p:[5,-3,9,2],h:'Balihonya setinggi 4 meter. Pelnya juga ikut difoto. +4 member.'},
  {l:'Jual foto bareng Rp50 ribu',c:5,e:'udinmanajer',p:[-3,-4,3,-3],h:'Laris. Mas Udin minta bagian 90%, katanya itu tarif artis.'},
  {l:'Suruh kerja seperti biasa',p:[-1,4,-6,4],h:'Lantai jadi paling bersih sekota. Tiap selesai mengepel tetap ada yang tepuk tangan.'}]},
 {k:'udinmanajer',x:1,n:'manajer Mas Udin',t:'Mas Udin datang membawa manajer',w:['Mas Udin','Founder Startup'],s:['Bicara sama dia, Bos','Kami punya rider'],b:'Ada surat permintaan: pel merek tertentu, air galon suhu ruang, dan tidak boleh ditatap sebelum jam 10. Manajernya ternyata keponakannya sendiri.',km:['Mas Udin tetap Mas Udin. Masih mau meminjamkan sandal.','Mau minta pel, harus lewat manajernya.'],o:[
  {l:'Penuhi, dia aset berharga',c:-6,f:()=>nama(4),p:[4,1,8,3],h:'Mas Udin bertahan. Pelnya sekarang punya loker sendiri, dan lokernya lebih besar dari punyamu.'},
  {l:'Tawar: pel baru dan hari libur',c:-2,p:[3,2,2,3],h:'Sepakat dalam dua menit. Ternyata yang banyak maunya cuma keponakannya.'},
  {l:'"Silakan coba jalur artis"',p:[-4,2,-7,-3],h:'Seminggu kemudian dia balik. Katanya dunia hiburan terlalu kotor, dan tidak ada yang mau mengepelnya.'}]},
 // ----- sponsor
 {k:'spanduktypo',sp:1,when:adaS,n:'spanduk salah ketik',t:'Spanduk 12 meter, salah satu huruf',w:['Tim HRD','Mbak Kasir'],s:['Itu bacaannya apa?','Jangan dieja, Kak'],b:()=>`Harusnya "${mS()} Mendukung Padel". Yang terpasang "${mS()} Menduduki Padel". Sudah tiga hari di pinggir jalan, dan baru sekarang ada yang membaca.`,km:['Spanduknya sudah benar. Agak kangen yang lama.','Tiap lewat spanduk itu, anak saya bertanya.'],o:[
  {l:'Cetak ulang malam ini',c:-4,p:[2,3,1,5],h:'Yang baru sudah benar. Yang lama dijadikan terpal gerobak siomay, jadi iklannya malah keliling kota.'},
  {l:'Tutup hurufnya pakai lakban',p:[-1,1,2,-5],h:'Dari jauh rapi. Dari dekat, sponsormu sekarang "Mendu Padel".'},
  {l:'Biarkan, ramai difoto',c:3,f:()=>nama(5),p:[-2,-3,8,-6],h:()=>`Viral. ${mS()} marah satu hari, lalu melihat angkanya, lalu minta typo lagi bulan depan.`}]},
 {k:'maskotsangkut',sp:1,when:adaS,n:'maskot sponsor tersangkut',t:'Maskot sponsor tersangkut di pintu court',w:['Bocil Akademi','Mas Udin'],s:['Om bolanya nangis','Tahan napas, Mas!'],b:()=>`${mS()} mengirim maskot berbentuk bola raksasa. Pintu court lebarnya satu meter. Maskotnya dua. Yang di dalam tidak bisa keluar, yang di luar tidak bisa masuk.`,km:['Maskotnya dilepas dengan selamat. Anak saya minta foto.','Terkurung 40 menit gara-gara bola berkaki.'],o:[
  {l:'Kempiskan pelan-pelan',p:[-5,4,-2,3],h:'Bunyinya panjang dan tidak sopan. Anak-anak menonton maskot favoritnya menjadi karpet.'},
  {l:'Dorong ramai-ramai',c:-1,p:[4,-3,8,-2],h:'Hitungan ketiga dia meluncur, menggelinding sampai kasir, dan menabrak stok kaus. Strike.'},
  {l:'Bongkar pintunya',c:-5,p:[5,3,4,3],h:'Selamat, tanpa goresan. Maskotnya membungkuk hormat, lalu tersangkut di pintu toilet.'}]},
 {k:'jingle',sp:1,when:adaS,n:'jingle sponsor',t:'Jingle sponsor diputar tiap ganti bola',w:['Bapak Kompetitif','Tim HRD'],s:['Kepalaku nyanyi','Lagi? LAGI?!'],b:()=>`Lagunya 8 detik, liriknya cuma "${mS()}, ${mS()}, hey!". Sudah diputar 190 kali hari ini. Ada pemain yang servis mengikuti iramanya.`,km:['Jingle-nya dibatasi. Suara di kepala saya mulai pamit.','Bangun jam 3 pagi, menyanyikan sponsor.'],o:[
  {l:'Putar hanya jam 12 dan jam 6',c:-3,p:[3,5,2,5],h:'Sponsor setuju dengan potongan kecil. Tepat jam 12 semua orang tetap ikut berteriak "hey!".'},
  {l:'Putar terus, bayarannya bagus',c:8,p:[-6,-9,1,-7],h:'Uangnya masuk. Mas Udin sekarang mengepel sesuai ketukan.'},
  {l:'Adakan lomba joget jingle',c:-1,p:[2,-7,10,-2],h:'Pemenangnya bapak-bapak umur 58. Videonya dipakai sponsor sampai tahun depan.'}]},
 {k:'saingansponsor',sp:1,when:adaS,n:'tawaran merek saingan',t:'Merek saingan berbisik di parkiran',w:['Founder Startup','Mas Udin'],s:['Dua kali lipat, Bos','Bos, dia lihat kita'],b:()=>`Pria berkacamata hitam menyodorkan koper. Isinya stiker. Katanya, "Tempel satu saja di toilet, ${mS()} tidak akan tahu." Orang ${mS()} sedang parkir di sebelahnya.`,km:['Tempat ini pegang janji. Jarang, lho.','Di toilet logonya beda. Saya jadi ragu mau masuk mana.'],o:[
  {l:'Tolak, tunjukkan kontraknya',p:[1,5,-1,3],f:()=>nama(2),h:()=>`${mS()} mendengar semuanya dan mengirim parsel. Isinya stiker juga.`},
  {l:'Terima, tempel di dalam lemari',c:9,p:[-2,-6,1,-6],h:'Yang tahu cuma kamu, Mas Udin, dan 240 orang di grup WhatsApp.'},
  {l:'Suruh dua merek tanding di court',c:2,p:[2,4,7,-5],h:'Direktur lawan direktur. Skor akhirnya 2-6, 6-2, lalu dua-duanya minta oksigen.'}]},
 {k:'laporansponsor',sp:1,when:adaS,n:'laporan untuk sponsor',t:'Sponsor minta laporan 87 halaman',w:['Tim HRD','Mbak Kasir'],s:['Mana grafiknya?','Itu sudah grafik, Bu'],b:()=>`${mS()} ingin tahu berapa kali logonya dilihat, oleh siapa, dan apakah mereka terharu. Tenggatnya besok jam 8 pagi.`,km:['Kasirnya kembali jaga kasir. Tidak lagi menggambar grafik.','Saya diwawancara soal logo waktu sedang match point.'],o:[
  {l:()=>G.papan?'Kirim data match dari Trekkr':'Hitung pemain dari buku tamu',p:()=>G.papan?[0,5,-2,3]:[-3,1,-1,-2],h:()=>G.papan?'Jumlah match, pemain aktif, dan peringkat, tiga halaman saja. Balasannya, "Wah, ini beneran?"':'Di buku tamu ada tiga "Hamba Allah" dan satu "Batman". Angkanya tetap mereka pakai.'},
  {l:'Bayar orang buat 87 halaman',c:-5,p:[1,1,2,5],h:'Halaman 12 sampai 80 isinya foto matahari terbenam. Sponsor membalas, "Sangat mendalam."'},
  {l:'Kirim video Mas Udin memeluk logo',p:[2,-3,7,-3],h:'Durasi 40 detik, tanpa kata-kata. Direkturnya menangis dan memperpanjang rapat.'}]},
 {k:'syutingiklan',sp:1,when:adaS,n:'syuting iklan sponsor',t:'Syuting iklan jam 7 malam',w:['Selebgram','Bapak Kompetitif'],s:['Sekali lagi ya Kak','Ini jam saya!'],b:()=>`Kru ${mS()} datang membawa 14 lampu dan satu asap buatan. Adegannya cuma senyum sambil servis. Sudah 46 kali diulang, dan bolanya belum pernah masuk.`,km:['Syutingnya siang, jam main saya aman. Terima kasih.','Jam saya dipakai orang yang tidak bisa servis.'],o:[
  {l:'Pindahkan syutingnya ke jam 11 siang',p:[1,5,-3,5],h:'Aktrisnya kepanasan, tapi keringatnya jadi asli. Sutradaranya puas.'},
  {l:'Izinkan, tagih jam mahal',c:9,p:[-3,-8,4,-7],h:'Selesai jam 11 malam di pengulangan ke-93. Servisnya akhirnya pakai komputer.'},
  {l:'Pemain asli jadi pemeran pengganti',c:3,p:[2,4,8,-4],h:'Tangannya Bapak Kompetitif, senyumnya aktris. Dia pamer ke semua orang, "Itu siku saya."'}]},
 // ----- turnamen: bagan dan nama tim muncul di awal, sisanya di tengah acara
 {k:'bagan',tr:1,n:'undian bagan',t:'Yang jago semua satu grup',w:['Mantan Tenis','Bapak Kompetitif'],s:['Ini grup neraka','Undinya di mana?!'],b:'Hasil undian: Grup A berisi empat unggulan. Grup D berisi pasangan pengantin baru, dua orang yang salah gedung, dan Mas Udin.',km:['Bagannya seimbang. Kalahnya jadi ikhlas.','Kalah dua kali di grup neraka. Grup sebelah lolos sambil makan siomay.'],o:[
  {l:()=>G.papan?'Atur unggulan pakai peringkat Trekkr':'Undi ulang di depan semua peserta',p:()=>G.papan?[4,8,-1,4]:[3,3,2,-3],h:()=>G.papan?'Yang jago disebar rata. Protes turun, karena semua bisa melihat angkanya sendiri.':'Diundi pakai toples kerupuk. Hasilnya grup neraka lagi, tapi kali ini semua jadi saksi.'},
  {l:'Biarkan, namanya juga undian',p:[-3,-7,4,2],h:'Mas Udin lolos ke perempat final tanpa berkeringat. Dia minta izin tidak mengepel dulu.'},
  {l:'Jual tiket nonton Grup A',c:6,p:[-1,2,5,-4],h:'Penuh. Final sebenarnya terjadi di hari pertama, jam 9 pagi.'}]},
 {k:'namatim',tr:1,n:'nama tim peserta',t:'MC menolak membaca nama tim',w:['Selebgram','Pasutri'],s:['Aku harus baca ini?','Itu nama serius'],b:'Yang terdaftar: "Suami Takut Kalah", "Cicilan Raket 24 Bulan", dan satu tim yang namanya 41 huruf tanpa spasi. Lawan pertamanya bernama "Menang WO".',km:['MC-nya total. Nama tim kami dibacakan pakai teater.','Tim kami dipanggil "Tim Nomor 14". Padahal rapat namanya dua jam.'],o:[
  {l:'Bacakan semua dengan khidmat',p:[3,-3,9,-2],h:'"Suami Takut Kalah" masuk lapangan diiringi musik haru. Istrinya memegang spanduk "Awas Kalau Kalah".'},
  {l:'Ganti jadi nomor saja',p:[-3,4,-7,4],h:'Lancar dan cepat. Tim 14 dan Tim 41 tertukar sampai semifinal.'},
  {l:'Hadiah buat nama terlucu',c:-3,p:[6,-1,8,3],h:'Pemenangnya "Bye", tim yang membuat tiga lawannya pulang karena mengira sudah lolos.'}]},
 {k:'menangwo',tr:1,n:'selebrasi menang WO',t:'Menang WO, selebrasinya 10 menit',w:['Anak SCBD','Anak Kos'],s:['VAMOOOS!','Lawannya siapa?'],b:'Lawannya tidak datang. Mereka tetap lari keliling court, membuka kaus, dan bertukar jersey dengan wasit. Jadwal mundur 10 menit.',km:['Jadwalnya jalan terus. Yang selebrasi silakan di parkiran.','Menunggu dua orang merayakan kemenangan atas kursi kosong.'],o:[
  {l:'Carikan lawan dari daftar tunggu',p:[4,6,3,-4],h:'Lawan penggantinya datang pakai sandal, menang 6-3. Jersey-nya diminta kembali.'},
  {l:'Lanjut ke match berikutnya',p:[-1,3,-5,4],h:'Musiknya dimatikan. Mereka menyelesaikan selebrasi dalam diam.'},
  {l:'Wawancara pemenangnya',p:[1,-6,8,-3],h:'"Kuncinya mental," katanya. Ditanya lawan terberat, jawabnya, "Macet."'}]},
 {k:'molor',tr:1,n:'jadwal turnamen molor',t:'Final jam 8, sekarang jam 11.40',w:['Bapak Kompetitif','Pasutri'],s:['Kapan mainnya?','Anak sudah tidur'],b:'Panitia bilang "sebentar lagi" sejak jam 7. Finalisnya sudah pemanasan empat kali, sekali di antaranya sambil tertidur.',km:['Jadwalnya dibenahi. Final selesai sebelum mata saya.','Juara jam 1 pagi. Yang menonton cuma tukang bakso.'],o:[
  {l:'Tambah panitia, court dipakai semua',c:-6,p:[4,6,3,6],h:'Tiga match jalan bersamaan. Final mulai 20 menit kemudian, dan penontonnya masih bangun.'},
  {l:'Pindahkan final ke besok pagi',p:[2,-4,-2,-3],h:'Satu finalis datang jam 6. Yang satu lagi datang jam 6 juga, tapi sore.'},
  {l:'Perpendek final, satu set saja',p:[1,-5,3,2],h:'Setnya berakhir 7-6 lewat tie-break 40 menit. Semua orang menatapmu.'},
  {l:'Jadwalkan ulang di turnamenpadel.com',c:-3,p:[3,7,-2,5],h:'Urutan main dan skornya muncul di TV. Peserta berhenti bertanya, dan panitia bingung mau panik soal apa.'}]},
 {k:'pialaburung',tr:1,n:'piala salah cetak',t:'Pialanya "Juara Lomba Burung Kicau"',w:['Geng Arisan','Mas Udin'],s:['Kok ada burungnya?','Sudah bagus, Bu'],b:'Tukang pialanya tertukar kiriman. Penyerahan hadiah 30 menit lagi, dan di kampung sebelah ada murai batu yang menerima piala berbentuk raket.',km:['Pialanya datang tepat waktu, tulisannya juga benar.','Di rumah saya sekarang ada piala burung. Tetangga menitipkan perkutut.'],o:[
  {l:'Tukar ke lomba burung, naik ojek',c:-2,p:[2,4,3,3],h:'Sampai di menit terakhir. Murai batunya sempat tidak mau melepas.'},
  {l:'Serahkan saja apa adanya',p:[-1,-5,8,-2],h:'Juaranya berpidato, lalu diminta berkicau. Dia berkicau. Suaranya lumayan.'},
  {l:'Tutup pakai stiker nama',p:[1,-2,-1,2],h:'Tulisannya rapi. Burungnya masih di puncak, sekarang memegang raket dari karton.'}]},
 {k:'kram',tr:1,n:'kram pura-pura',t:'Kram tiap kali tertinggal skor',w:['Mantan Tenis','Bocil Akademi'],s:['Aduh, betisku!','Tadi kaki kiri, Om'],b:'Skor 2-5, dia kram. Skor 3-5, kram lagi, di kaki yang berbeda. Waktu ada kopi gratis di pinggir court, dia lari paling depan.',km:['Istirahat medisnya diatur. Kram-nya langsung sembuh.','Lawan saya kram tiap saya mau menang.'],o:[
  {l:'Panggil fisio ke pinggir court',c:-4,p:[4,8,1,4],h:'Fisio menekan betisnya pelan. Dia bilang sembuh sebelum disentuh.'},
  {l:'Jatah istirahat medis satu kali',p:[1,5,-3,-2],h:'Kram keduanya ditolak. Dia menyelesaikan match dengan lari yang sangat sehat.'},
  {l:'Kasih waktu sepuasnya',p:[3,-8,2,-4],h:'Istirahat 25 menit. Lawannya kedinginan dan akhirnya kram sungguhan.'}]},
 {k:'drumband',tr:1,n:'suporter bawa drumben',t:'Suporternya membawa drumben',w:['Tim HRD','Anak SCBD'],s:['DUNG! DUNG! TRAK!','Servisku kapan?'],b:'Satu kantor mendukung bosnya: 22 orang, 4 drum, satu mayoret. Bosnya sudah kalah, tapi sewa seragamnya sampai sore.',km:['Suporternya seru, tapi tahu kapan harus diam.','Kalah karena drum. Benar-benar karena drum.'],o:[
  {l:'Boleh main saat jeda saja',p:[3,5,2,3],c:-1,h:'Pergantian court jadi terasa seperti upacara. Mas Udin mengepel sambil langkah tegap.'},
  {l:'Biarkan, suasananya hidup',f:()=>nama(3),p:[1,-9,9,-5],h:'Terdengar sampai tiga RT. Warga keluar rumah karena mengira 17 Agustus.'},
  {l:'Kontrak mereka untuk final',c:-4,p:[4,-2,8,2],h:'Final paling megah sekota. Mayoretnya dapat tepuk tangan lebih panjang dari juaranya.'}]});
for(const d of DRAMA.slice(awal)){NAMA['d_'+d.k]='urusan '+d.n;KOMEN['d_'+d.k]=d.km}}
