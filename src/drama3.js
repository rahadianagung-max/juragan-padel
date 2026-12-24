// ---------- drama khas kota cabang: hanya muncul saat pemain memegang cabang itu, dialognya bahasa daerah dan artinya ada di cerita
// kota: kunci KOTA, kl: komentar pemain setelahnya [puas, kesal], tiap isi [bahasa daerah, artinya]
{const awal=DRAMA.length;DRAMA.push(
 {k:'coto',kota:'makassar',n:'coto di court',t:'Kuah coto tumpah di garis servis',w:['Bapak Kompetitif','Tim HRD'],s:['Janganmi dilap','Licin mi, ces!'],b:'Daeng Volley sarapan coto di bangku pemain. Mangkuknya kena raket, kuahnya mendarat persis di garis servis. "Janganmi dilap, sayang kuahnya." (Jangan dilap, sayang kuahnya.)',kl:[["Enaknya cotonya, main ka' belakangan.",'Main belakangan saja'],['Licin ki court-nya, bau coto mi.','Licin dan bau coto']],o:[
  {l:'Bersihkan sampai kering',c:-4,p:[3,5,-1,4],h:'Court kering, tapi wangi ketumbar sampai Kamis. Tiga kucing mengantre di pintu.'},
  {l:'Buka pojok coto di pinggir court',c:-6,p:[4,-3,9,3],f:()=>nama(5),h:'Laku keras. Sekarang banyak yang datang bawa raket cuma sebagai alasan.'},
  {l:'Pasang tanda "Awas licin"',p:[-4,-5,2,-2],h:'Tandanya dipakai alas mangkuk berikutnya.'}]},
 {k:'sebentarpi',kota:'makassar',n:'janji "sebentar pi"',t:'"Sebentar pi" ternyata dua jam',w:['Anak SCBD','Anak Kos'],s:['Di mana ko?','Sebentar pi!'],b:'Lawan sudah menunggu dari jam 7. Tiap ditelepon, Cikali menjawab, "Sebentar pi, di jalan mi ini." (Sebentar lagi, sudah di jalan.) Di belakangnya terdengar suara gayung.',kl:[['Datang ji juga, bawa pisang epe pula.','Akhirnya datang juga'],['Sebentar pi, sebentar pi. Dua jam mi!','Sebentar apanya']],o:[
  {l:'Mulai tanpa dia',p:[-2,6,-5,4],h:'Main bertiga. Dia datang pas salaman, lalu minta masuk foto.'},
  {l:'Tunggu, semua dikasih teh',c:-3,p:[4,-5,7,-4],h:'Dia datang jam 9 bawa pisang epe satu kardus. Marahnya batal, lawannya kekenyangan.'},
  {l:'Kenakan denda telat',c:3,p:[-4,3,-6,2],h:'Dia bayar tunai, receh semua. Kasir menghitungnya sampai jam 10.'}]},
 {k:'anginlaut',kota:'makassar',n:'angin laut',t:'Angin laut ikut main',w:['Pasutri','Bocil Akademi'],s:['Out ki itu!','Angin ji itu, Om'],b:'Bola lob yang tadinya in jadi out, lalu in lagi, lalu hinggap di warung sebelah. Kata Ces Baru, "Bukan ka\' yang pukul, angin ji." (Bukan saya yang pukul, itu cuma angin.)',kl:[['Tidak ada mi angin, tidak ada mi alasan.','Angin hilang, alasan hilang'],["Kalah ka' dari angin. Angin!",'Saya kalah dari angin']],o:[
  {l:'Pasang jaring penahan angin',c:-9,p:[4,8,2,5],h:'Anginnya berhenti. Ternyata lob mereka memang begitu.'},
  {l:'Angin dianggap pemain kelima',p:[5,-6,6,-1],h:'Anginnya menang terus dan tidak pernah bayar sewa.'},
  {l:'Ulang semua poin yang kena angin',p:[2,3,-5,-7],h:'Tiga jam berlalu. Skornya masih 15-30.'}]},
 {k:'sage',kota:'bandung',n:'warna outfit',t:'Janjian sage, yang datang hijau hansip',w:['Geng Arisan','Anak SCBD'],s:['Sage, lain héjo!','Sami waé, Teh'],b:'Satu grup janjian baju sage green. Kang Cuti datang dengan hijau yang lain sendiri. Teh Outfit langsung duduk. "Sage, lain héjo kieu!" (Sage, bukan hijau begini!)',kl:[['Fotona alus, maénna mah duka.','Fotonya bagus, mainnya entah'],['Rék maén, malah jadi tukang poto.','Malah jadi tukang foto']],o:[
  {l:'Foto dulu, main belakangan',p:[1,-7,9,-3],h:'Sesi foto 50 menit, main 10 menit. Semua pulang bahagia, kecuali yang mau main.'},
  {l:'Main dulu, fotonya nanti',p:[3,6,-7,3],h:'"Nya enggeus atuh." (Ya sudah deh.) Dia main sambil cemberut, dan justru menang.'},
  {l:'Sewakan baju warna senada',c:4,p:[-3,-4,3,-6],h:'Laku dua. Yang satu tidak kembali, terakhir terlihat di kondangan.'}]},
 {k:'punten',kota:'bandung',n:'kebanyakan "mangga"',t:'Terlalu sopan, tidak ada yang servis',w:['Pasutri','Tim HRD'],s:['Mangga, Akang heula','Ah, Akang wé'],b:'Dua tim saling mempersilakan. "Mangga, Akang heula." (Silakan, Akang dulu.) Sudah 15 menit, belum ada satu bola pun yang dipukul.',kl:[['Someah pisan, can servis geus hatur nuhun.','Ramah sekali'],['Mangga waé ti tadi. Iraha servisna?','Kapan servisnya?']],o:[
  {l:'Undi pakai koin',p:[2,5,-4,3],h:'Yang menang undian berkata, "Mangga, Akang wé." Kembali ke awal.'},
  {l:'Tambah waktu gratis',c:-4,p:[6,-2,6,1],h:'Waktu tambahannya habis untuk bilang hatur nuhun.'},
  {l:'Mas Udin yang servis',p:[1,-5,4,-2],h:'Mas Udin servis ace ke dua sisi. Dua-duanya tepuk tangan dan minta maaf.'}]},
 {k:'tiris',kota:'bandung',n:'hawa dingin',t:'Main padel pakai jaket gunung',w:['Selebgram','Mantan Tenis'],s:['Tiris pisan, euy','Rakétna leupas!'],b:'Subuh 17 derajat. Pemainnya pakai kupluk dan sarung tangan tebal. Raketnya lepas, mendarat di gerobak bubur. "Hampura, Mang, tiris pisan." (Maaf, Mang, dingin sekali.)',kl:[['Bandrekna haneut, smash-na engké.','Bandreknya hangat'],['Ramo abdi beku, rakét ngapung.','Jari beku, raket terbang']],o:[
  {l:'Sediakan bandrek gratis',c:-4,p:[4,-1,8,3],h:'Habis 40 gelas. Bola yang dipukul cuma enam.'},
  {l:'Wajib pemanasan bareng',p:[-3,6,2,-5],h:'Pemanasannya 30 menit. Begitu badannya hangat, semua pulang.'},
  {l:'Ganti buburnya saja',c:-1,p:[2,1,-2,1],h:'Mang Bubur menyimpan raketnya. Sekarang dipakai mengaduk.'}]},
 {k:'ngegas',kota:'surabaya',n:'ngobrol dikira berantem',t:'Dikira berantem, ternyata ngobrol',w:['Mantan Tenis','Anak Kos'],s:['YO OPO SEH, CAK!','LHA KON IKU!'],b:'Dua orang teriak sampai satpam berlari datang. Ternyata mereka membahas menu makan siang. "Gak gelut, Pak. Iki ngobrol biasa." (Tidak berantem, Pak. Ini ngobrol biasa.)',kl:[['Iku guyub, duduk gelut.','Itu akrab, bukan berantem'],['Kupingku sik mbrebeng, Cak.','Telinga saya masih berdengung']],o:[
  {l:'Minta pelankan suara',p:[5,-5,-2,4],h:'Mereka berbisik. Bisikannya terdengar sampai parkiran.'},
  {l:'Biarkan, itu tanda akrab',p:[-5,5,3,-3],h:'Pengunjung baru takut 10 menit, lalu ikut teriak. Langsung dianggap saudara.'},
  {l:'Traktir es degan semua',c:-3,p:[4,3,5,2],h:'Mereka berterima kasih. Sambil teriak juga.'}]},
 {k:'sumuk',kota:'surabaya',n:'main jam 1 siang',t:'Jam 1 siang, sepatu mulai meleleh',w:['Bapak Kompetitif','Tim HRD'],s:['Iki jek adem, rek','Sepatuku lengket!'],b:'Sol sepatu lawannya sudah menempel di karpet, tapi Cak Vibora menolak pindah jam. "Iki jek adem, rek." (Ini masih adem.)',kl:[['Saiki adem, gak onok alasan kalah.','Adem, tak ada alasan kalah'],['Panase pol, raketku meh mateng.','Raket saya hampir matang']],o:[
  {l:'Pasang kipas kabut',c:-8,p:[6,3,5,7],h:'Sejuk seperti Tretes. Sekarang semua datang siang, dan tidak ada yang mau keluar.'},
  {l:'Istirahatkan court jam terpanas',p:[4,-8,1,2],h:'Cak Vibora main sendirian di parkiran. Lawannya tembok, dan temboknya menang.'},
  {l:'Adakan jam khusus tahan panas',p:[-6,8,4,-5],h:'Juaranya tukang es keliling, yang cuma numpang lewat.'}]},
 {k:'rujak',kota:'surabaya',n:'taruhan rujak cingur',t:'Kalah traktir rujak, kabur ke toilet',w:['Anak SCBD','Pasutri'],s:['Endi rujakku?','Sik, nang WC!'],b:'Taruhannya rujak cingur satu tim. Cak Lembur kalah 6-1, masuk toilet, dan belum keluar 40 menit. "Sik, Cak, wetengku mules." (Sebentar, Cak, perut saya mulas.)',kl:[['Rujake teko, mulese ilang.','Rujak datang, mulas hilang'],['Utang rujak iku dowo urusane.','Utang rujak panjang urusannya']],o:[
  {l:'Talangi rujaknya',c:-2,p:[3,2,6,1],h:'Begitu rujaknya datang, mulasnya sembuh. Dia yang makan paling banyak.'},
  {l:'Panggil lewat pengeras suara',p:[-4,3,7,-7],h:'Satu gedung mendengar namanya. Dia keluar, membayar, dan minta kuitansi.'},
  {l:'Larang taruhan makanan',p:[4,-4,-5,3],h:'Taruhannya ganti minuman. Rujaknya diblender.'}]},
 {k:'bulefasih',kota:'bali',n:'bule yang lebih fasih',t:'Bulenya lebih fasih bahasa Bali',w:['Founder Startup','Selebgram'],s:['Sing kenken, Bli!','Dia belajar di mana?'],b:'Mister Drop menang 6-0, lalu menghibur lawannya yang baru pindah dari ibu kota. "Sing kenken, Bli. Mani melajah buin." (Tidak apa-apa, Bli. Besok belajar lagi.)',kl:[['Bule-ne ngajahin tiang basa Bali. Lek!','Diajari bule. Malu!'],['Kalah teken bule, kalah masih basane.','Kalah main, kalah bahasa']],o:[
  {l:'Buka kelas bahasa bareng dia',c:-3,p:[7,-1,5,5],h:'Kelasnya penuh. Muridnya pendatang semua, yang duduk paling belakang malah orang lokal.'},
  {l:'Tanding ulang, wajib bahasa Inggris',p:[-4,4,6,-3],h:'Dia mendadak tidak mengerti. "Out itu apa, Bli?"'},
  {l:'Kasih dia harga warga lokal',c:-2,p:[3,4,-5,-1],h:'Dia terharu, lalu menawar lagi. Pakai bahasa Bali halus.'}]},
 {k:'bojog',kota:'bali',n:'monyet pencuri bola',t:'Monyet mencuri bola match point',w:['Geng Arisan','Bocil Akademi'],s:['Bolane! Bolane!','Ento, duur tembok!'],b:'Match point. Seekor monyet turun, mengambil bola, lalu duduk di atas kaca seperti wasit. Gek Sunset berteriak, "Bolane jemaka teken bojog!" (Bolanya diambil monyet!)',kl:[['Bojoge dueg, jani ngelah fans.','Monyetnya pintar, punya fans'],['Bojog maan poin, tiang maan lek.','Dia dapat poin, saya dapat malu']],o:[
  {l:'Tukar dengan pisang',c:-1,p:[4,1,6,-1],h:'Bolanya kembali. Besoknya dia datang lagi bersama tiga teman, dan enam bola hilang.'},
  {l:'Ulang poinnya',p:[1,-6,3,2],h:'Yang hampir menang jadi kalah. Monyetnya dapat ulasan bintang satu.'},
  {l:'Poinnya buat monyet',p:[3,-8,9,-4],h:'Skor akhir 6-4 untuk monyet. Dia pergi tanpa salaman.'}]},
 {k:'wfb',kota:'bali',n:'meeting di court',t:'Rapat online di tengah court',w:['Founder Startup','Tim HRD'],s:['Jebos, tiang meeting','Giliranmu servis!'],b:'Laptop Bli WFB menyala di bangku. Bosnya mengira itu latar virtual. "Jebos, tiang mute malu." (Sebentar, saya mute dulu.) Dia lupa. Smash-nya terdengar satu kantor.',kl:[['Wifi-ne kenceng, gaene sing pragat.','Wifi kencang, kerjaan tidak'],['Ada ane meeting, smash tiange bisik-bisik.','Smash harus pelan']],o:[
  {l:'Buka pojok kerja dan wifi',c:-7,p:[1,-2,6,9],h:'Penuh dari pagi. Yang main padel malah diminta jangan berisik.'},
  {l:'Larang laptop di court',p:[2,6,-1,-8],h:'Dia pindah ke HP, disimpan di kaus kaki. Gambar rapatnya naik turun.'},
  {l:'Undang bosnya ikut main',p:[1,-5,5,2],h:'Bosnya terbang ke Bali minggu itu juga. Sekarang tidak ada yang kerja.'}]});
for(const d of DRAMA.slice(awal)){d.when=()=>!!G.pst&&G.loc===d.kota;d.km=d.kl.map(x=>x[1]+'.');NAMA['d_'+d.k]='urusan '+d.n;KOMEN['d_'+d.k]=d.km;LOGAT[d.kota].k['d_'+d.k+'+']=d.kl[0];LOGAT[d.kota].k['d_'+d.k+'-']=d.kl[1]}}
