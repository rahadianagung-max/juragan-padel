// ---------- drama hasil riset obrolan pemain padel di Threads: situasinya umum, tokoh dan kalimatnya karangan sendiri
{const awal=DRAMA.length;DRAMA.push(
 {k:'gendong',v:1,n:'partner yang merasa menggendong',t:'"Capek gendong dia terus!"',w:['Mantan Tenis','Anak Kos'],s:['Punggungku pegal','Aku dengar, lho'],b:'Dia mengeluh ke host dengan suara satu gedung. Partnernya berdiri tepat di sebelahnya, memegang botol minum, menatap lantai.',km:['Partner diputar tiap ronde. Yang nyebelin jadi rata.','Dibilang beban di depan umum. Raketku ikut sedih.'],o:[
  {l:'Partner diputar tiap ronde',p:[7,-4,4,2],h:'Sekarang semua kebagian digendong. Dia juga, di ronde tiga, oleh ibu-ibu arisan.'},
  {l:'Pasangkan berdasarkan level di Trekkr',c:-2,p:[4,7,1,3],h:'Ternyata selisih level mereka cuma 12 poin. Yang merasa menggendong mendadak sakit pinggang.'},
  {l:'Suruh dia menggendong beneran',p:[2,-5,9,-2],h:'Satu putaran court, disaksikan semua orang. Besoknya tidak ada lagi yang mengeluh capek gendong.'}]},
 {k:'kiri',v:1,n:'rebutan sisi kiri',t:'Semua mau main di kiri',w:['Bapak Kompetitif','Tim HRD'],s:['Aku kiri ya','Aku juga kiri'],b:'Dua orang berdiri di kiri, sisi kanan kosong seperti rumah angker. Bola lob datang, dan keduanya cuma melompat di tempat.',km:['Baru tahu sisi kanan juga dapat bola.','Partner minta kiri, lob-nya tetap buat saya.'],o:[
  {l:'Undi pakai suit',p:[3,-2,5,1],h:'Suitnya best of seven. Waktu sewa habis di skor 3-3.'},
  {l:'Coach ajari main dua sisi',c:-3,p:[7,6,1,3],h:'Mereka baru tahu di kanan juga ada bola. Dua orang langsung tanya jadwal kelas.'},
  {l:'Sisi kiri kena biaya tambahan',c:4,p:[-5,-6,-4,2],h:'Laku. Ada yang bayar sisi kiri, lalu berdiri di tengah supaya tidak rugi.'}]},
 {k:'fotograf',v:1,n:'fotografer tidak datang',t:'Fotografer dibayar, tidak muncul',w:['Selebgram','Pasutri'],s:['Mana fotografernya?','Sudah full makeup'],b:'Rombongan datang naik pesawat, bajunya kembar, posenya sudah latihan. Fotografernya centang satu sejak subuh.',km:['Tidak ada fotografer, tapi fotonya malah paling lucu.','Jauh-jauh datang, pulangnya cuma bawa foto parkiran.'],o:[
  {l:'Carikan fotografer pengganti',c:-4,p:[2,1,9,4],f:()=>nama(4),h:'Datang 20 menit kemudian. 640 foto, 12 yang matanya terbuka semua.'},
  {l:'Mas Udin yang motret',p:[3,-1,5,-3],h:'Hasilnya 80 foto lutut dan satu foto jempol. Yang jempol dicetak besar.'},
  {l:'Kasih rekaman CCTV',p:[-1,2,-5,1],h:'Sudutnya dari atas, warnanya abu-abu. Mirip berita kriminal, tapi smash-nya kelihatan.'}]},
 {k:'wasitibu',v:1,n:'wasit dadakan',t:'Wasit batal, diganti ibu kantin',w:['Bapak Kompetitif','Geng Arisan'],s:['Itu in, Bu!','In itu apa, Nak?'],b:'Wasit resmi hilang satu jam sebelum acara. Ibu kantin naik ke kursi wasit sambil bawa kipas. Tiap ditanya in atau out, jawabnya, "Bagus itu, Nak."',km:['Ibu kantin wasit terbaik. Yang ribut tidak dikasih gorengan.','Bola saya masuk. Kata wasitnya, "Kasihan, ulang saja."'],o:[
  {l:'Pertahankan Ibu kantin',p:[6,-9,7,-2],h:'Keputusannya selalu "ulang saja, biar adil". Pertandingan selesai jam 11 malam.'},
  {l:'Panggil wasit cadangan',c:-4,p:[1,8,-1,3],h:'Tiba dengan peluit sendiri. Ibu kantin turun takhta, tapi kipasnya ditinggal.'},
  {l:'Pemain hitung sendiri',p:[2,-3,1,2],h:'Skornya 40-30. Atau 30-40. Tergantung kamu bertanya ke sisi mana.'}]},
 {k:'setorskor',v:1,j:1,n:'skor berubah saat dilaporkan',t:'Skor berubah di jalan ke meja host',w:['Anak SCBD','Bapak Kompetitif'],s:['Tadi 6-0, Kak','6-4, woy!'],b:'Di court skornya 6-4. Sampai di meja host jadi 6-0. Jaraknya cuma delapan meter, tapi empat game rontok di jalan.',km:['Skor dicatat bareng. Tidak ada game yang rontok di jalan.','Menang di court, kalah di meja host.'],o:[
  {l:'Kedua tim konfirmasi skor',p:[4,8,-2,3],h:'Skor baru sah kalau dua-duanya setuju. Delapan meter itu sekarang jadi jalan yang jujur.'},
  {l:'Tanding ulang',c:2,p:[-3,4,2,-5],h:'Hasilnya 7-6, lewat tie-break. Sekarang yang protes gantian.'},
  {l:'Percaya yang lapor duluan',p:[-4,-9,1,2],h:'Sejak itu pemain selesai match langsung sprint ke meja host. Larinya lebih serius dari mainnya.'}]},
 {k:'kebanyakan',v:1,n:'peserta kebanyakan',t:'Host salah hitung, kelebihan 6 orang',w:['Pasutri','Tim HRD'],s:['Kami sudah bayar!','Boleh gantian?'],b:'Host mengira pesan tiga court, padahal dua. Sekarang dia keliling bertanya pelan, "Ada yang mau pulang? Sukarela."',km:['Hampir disuruh pulang, malah dapat court tambahan.','Sudah bayar, sudah pemanasan, disuruh pulang.'],o:[
  {l:'Buka court tambahan gratis',c:-5,f:()=>{G.member+=3},p:[7,2,6,4],h:'Enam orang selamat. Tiga langsung jadi member, dan host-nya mencium tangan kasir.'},
  {l:'Semua main, waktunya dipotong',p:[3,-6,4,-3],h:'Tiap orang main 9 menit. Pemanasannya 10.'},
  {l:'Host yang mengalah, tidak main',p:[3,4,-2,2],h:'Host duduk di pinggir sambil bagi-bagi air. Wajahnya seperti kiper cadangan.'}]},
 {k:'kencang',v:1,n:'smash kencang ke pemula',t:'Fun match, tapi smash-nya dendam',w:['Founder Startup','Geng Arisan'],s:['Kan boleh smash','Ini arisan, Mas'],b:'Di undangan tertulis "santai, ramah pemula". Dia smash ke ibu-ibu lima kali, tiga di antaranya masuk net.',km:['Yang kencang dipisah. Alisku aman.','Katanya fun match. Saya main sambil sembunyi di balik partner.'],o:[
  {l:'Lawankan dengan yang selevel lebih tinggi',p:[6,5,3,1],c:-1,h:'Lima menit kemudian dia bertanya apakah ini masih fun match.'},
  {l:'Suruh main pakai tangan kiri',p:[5,-6,6,1],h:'Akhirnya pelan. Ternyata yang kanan juga tidak jauh lebih akurat.'},
  {l:'Biarkan, namanya olahraga',p:[-9,4,-7,1],f:()=>nama(-3),h:'Ibu-ibu pindah tempat. Seluruh arisan ikut, termasuk uang kas dan risolesnya.'}]},
 {k:'gearsultan',v:1,n:'raket seharga motor',t:'Raketnya seharga motor, servisnya nyangkut',w:['Founder Startup','Bocil Akademi'],s:['Ini karbon 18K','Om, bolanya di sana'],b:'Raket edisi terbatas, sepatu edisi terbatas, tas edisi terbatas. Servis yang masuk juga terbatas: satu.',km:['Raketku biasa saja, tapi coach-nya bagus.','Raket sudah ganti empat kali. Yang salah berarti lapangannya.'],o:[
  {l:'Tawarkan kelas privat',c:5,p:[2,4,-3,3],h:'Setelah enam sesi, servisnya masuk 7 dari 10. Raketnya tetap disalahkan untuk yang tiga.'},
  {l:'Tukar raket sama Bocil Akademi',p:[7,3,4,-6],h:'Bocil menang pakai raket motor. Bocil juga menang pakai raket sewaan. Suasana jadi hening.'},
  {l:'Jualkan raket yang lebih mahal',c:9,p:[-4,-7,3,2],h:'Dia beli. Servisnya masih nyangkut, tapi sekarang bunyinya lebih mewah.'}]},
 {k:'raketkw',v:1,n:'raket palsu',t:'Raket ori, tapi mereknya "Bablass"',w:['Anak Kos','Mantan Tenis'],s:['Beli di toko resmi','S-nya dua, Bang'],b:'Dapat diskon 85% dari toko bernama "Rakett Officiall". Smash pertama, kepala raketnya terbang duluan dari bolanya.',km:['Dicek dulu raketnya. Ternyata punyaku juga S-nya dua.','Raketku patah, diskonnya tidak bisa dikembalikan.'],o:[
  {l:'Buka jasa cek raket',c:3,p:[4,3,-2,-1],h:'Dari 31 raket yang dicek, 9 palsu. Satu ternyata raket nyamuk.'},
  {l:'Pinjamkan raket sewaan',c:-1,p:[7,1,3,2],h:'Raket sewaanmu warnanya pudar, tapi kepalanya setia sama gagangnya.'},
  {l:'Pajang di dinding "Museum KW"',p:[-3,2,8,-1],h:'Jadi tempat foto paling ramai. Penyumbangnya minta namanya disamarkan.'}]},
 {k:'eventsepi',v:1,n:'bazar sepi',t:'Janji 1.000 pengunjung, datang 37',w:['Tim HRD','Geng Arisan'],s:['Dimsum saya utuh','Sebentar lagi ramai'],b:'EO menyewa tempatmu untuk "Festival Padel Terbesar". Tenant sudah masak sejak subuh. Yang datang 37 orang, 20 di antaranya keluarga EO.',km:['Tenant-nya ditolong. Dimsumnya jadi enak dua kali.','Sepi sekali. MC-nya menyapa saya pakai nama lengkap.'],o:[
  {l:'Kembalikan sebagian uang tenant',c:-8,f:()=>nama(7),p:[4,1,8,4],h:'Tenant bikin video terima kasih sambil menangis. Dimsumnya ikut muncul, dan ikut viral.'},
  {l:'Ajak semua pemain beli dagangan',c:-2,p:[3,-3,6,2],h:'Semua main sambil mengunyah. Ada yang vamos dengan mulut penuh cilok.'},
  {l:'"Itu urusan EO"',c:3,f:()=>nama(-8),p:[-4,1,-8,-2],h:'Uang sewanya aman. Videonya sudah ditonton 2 juta kali, dan papan namamu terbaca jelas.'}]},
 {k:'tenisan',v:1,n:'pemain tenis yang meremehkan',t:'"Padel itu olahraga hura-hura"',w:['Mantan Tenis','Geng Arisan'],s:['Ini tenis diskon','Coba aja dulu, Pak'],b:'Anak tenis dan anak badminton duduk di tribun, tertawa sejak pemanasan. Komentarnya lebih banyak dari poinnya.',km:['Yang dulu tertawa sekarang rebutan court jam 7.','Main padel ditonton anak tenis, rasanya seperti sidang skripsi.'],o:[
  {l:'Tantang main satu set',p:[1,8,4,-3],f:()=>{G.member+=2},h:'Bolanya mantul dari kaca, dia masih mencari di depan. Kalah 6-2, lalu diam-diam daftar member.'},
  {l:'Kasih satu jam gratis',c:-2,p:[4,3,3,4],h:'"Lumayan sih," katanya di jam pertama. Di jam ketiga dia minta sisi kiri.'},
  {l:'Setel musik lebih keras',p:[2,-4,7,-6],h:'Hura-huranya jadi resmi. Anak tenis ikut goyang, tapi tetap merasa lebih teknis.'}]},
 {k:'outfitdoang',v:1,n:'outfit lengkap tanpa main',t:'Outfit lengkap, tidak pernah main',w:['Selebgram','Anak SCBD'],s:['Habis padel nih','Raketnya masih segel'],b:'Tiap Sabtu dia datang, foto 40 menit, beli kopi, lalu pulang. Di fotonya tertulis "3 jam nonstop". Keringatnya dari botol semprot.',km:['Diajak main akhirnya. Ternyata padel itu lari juga.','Dia foto di court kosong. Sebenarnya court itu giliranku.'],o:[
  {l:'Sediakan pojok foto sendiri',c:-4,p:[2,4,8,3],h:'Ada kaca, net palsu, dan bola yang ditempel di udara. Antreannya melebihi court asli.'},
  {l:'Ajak main beneran 10 menit',p:[6,-1,2,1],c:-1,h:'Dia tertawa, jatuh, dan minta lagi. Fotonya kali ini blur, tapi dia pasang juga.'},
  {l:'Sewa botol semprot Rp20 ribu',c:2,p:[-1,-4,5,-2],h:'Ludes sebelum siang. Ada varian "keringat dua set" dan "keringat final".'}]},
 {k:'modus',v:1,n:'modus kenalan',t:'"Kak, backhand-nya bagus"',w:['Anak SCBD','Selebgram'],s:['Mau aku ajarin?','Barusan aku menang'],b:'Satu pemain mengirim pesan yang sama ke 14 peserta mabar. Ketahuan karena ke-14 orang itu satu grup WA.',km:['Diperingatkan juga akhirnya. Mabar tenang lagi.','Backhand saya dipuji. Padahal saya belum sempat pukul bola.'],o:[
  {l:'Peringatkan, jangan ganggu peserta',p:[5,1,3,4],f:()=>{G.member=Math.max(0,G.member-1)},c:-1,h:'Dia minta maaf ke 14 orang. Teks permintaan maafnya juga sama semua.'},
  {l:'Bikin sesi "Mabar Jomblo" resmi',c:5,p:[1,-5,8,-3],h:'Penuh dalam satu jam. Tiga pasangan jadian, dan satu orang salah daftar, dikira sesi biasa.'},
  {l:'Biarkan, sudah dewasa',p:[-6,1,-5,-2],h:'Pesan ke-15 terkirim ke istri Bapak Kompetitif. Sekarang dia latihan lari, bukan padel.'}]},
 {k:'klausul',v:1,n:'pasal anti selingkuh',when:()=>G.member>=30,t:'Pasal 14: dilarang selingkuh',w:['Pasutri','Tim HRD'],s:['Tolong ditambahkan','Buat jaga-jaga'],b:'Sekelompok istri dan suami datang membawa draf aturan mixed double. Pasal 14 sudah dicetak tebal, digarisbawahi, dan dilaminating.',km:['Ada kelas pasutri. Berantemnya sekarang terjadwal.','Baca aturan mabar, rasanya seperti tanda tangan KPR.'],o:[
  {l:'Setujui, lengkap dengan materai',p:[2,-3,5,-6],h:'Tiga orang mendadak batal ikut. Semua mencatat namanya.'},
  {l:'Buka kelas khusus pasutri',c:-3,p:[6,-2,8,3],f:()=>{G.member+=3},h:'Namanya "Padel Sakinah". Ribut soal bola lob, damai di parkiran.'},
  {l:'Tolak, ini lapangan bukan KUA',p:[-2,6,-5,3],h:'Drafnya ditarik. Besoknya pasal itu muncul sebagai stiker di semua botol minum.'}]},
 {k:'sinis',v:1,j:1,n:'pemula disinisi',t:'Sesi ramah pemula, mukanya tidak',w:['Anak Kos','Mantan Tenis'],s:['Aku baru dua kali','Hhhh...'],b:'Tiap pemula meleset, yang jago memutar bola mata. Sudah 23 kali. Bola matanya sekarang lebih capek dari kakinya.',km:['Ada sesi khusus pemula. Meleset pun ditepuki.','Saya meleset, dia menghela napas sampai kaca berembun.'],o:[
  {l:'Pisahkan sesi menurut level',p:[8,4,-3,2],h:'Pemula ketemu pemula. Rally terpanjangnya empat pukulan, dirayakan seperti juara dunia.'},
  {l:'Jadikan dia asisten coach',c:-2,p:[5,3,2,3],h:'Disuruh mengajar, dia baru sadar dulu juga begitu. Bola matanya kembali normal.'},
  {l:'Diamkan, biar mental terlatih',p:[-9,6,-3,1],f:()=>{G.member=Math.max(0,G.member-3)},h:'Mentalnya memang terlatih. Terlatih mencari tempat lain, bertiga.'}]});
for(const d of DRAMA.slice(awal)){NAMA['d_'+d.k]='urusan '+d.n;KOMEN['d_'+d.k]=d.km}}
