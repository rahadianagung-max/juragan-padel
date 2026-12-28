// ---------- drama gelombang kelima: fitur Trekkr, Trekkr Academy, dan turnamenpadel.com lewat kejadian lucu, bukan lewat tombol promo
// Yang disebut di sini harus benar-benar ada di produknya: rapor 12 kemampuan, naik divisi liga, badge Giant Slayer (menang dari pasangan yang ELO-nya 200 lebih tinggi), partner terbaik, Quick Match, jadwal otomatis
// v:4 = paling baru, didahulukan pilihDrama sampai semuanya pernah muncul
STAF.push(
 {n:'Pak Duet',h:'short',hc:'#2a1c14',sk:'#c98d5e',baju:'#1667c7'},{n:'Bu Duet',h:'long',hc:'#3b2a1c',sk:'#dba377',baju:'#e3222b'},
 {n:'Pelamar Coach',h:'short',hc:'#1d1a1a',sk:'#cf9768',baju:'#f3ead2',kaca:1,alat:'nota'},{n:'Panitia Sebelah',h:'cap',hc:'#e06a00',sk:'#b97a4b',baju:'#e06a00',alat:'toa'});
{const awal=DRAMA.length,les=()=>!!jalan('academy'),liga=()=>!!jalan('regular'),ukurP=()=>!!G.papan||liga(),murid=n=>{if(les())G.murid=lim(G.murid+n,0,16*G.courts)};DRAMA.push(
 // ----- turnamenpadel.com, sudah bisa muncul sebelum pemain boleh membuat turnamen
 {k:'bagantisu',v:4,when:()=>!G.pst,n:'turnamen sebelah',t:'Bagan turnamen sebelah ditulis di tisu',w:['Panitia Sebelah','Mantan Tenis'],s:['Lawanmu yang ini','Itu noda soto, Mas'],b:'Bagannya ditulis di tisu warung, lalu ketumpahan kuah. Sekarang tidak ada yang tahu siapa yang lolos semifinal, dan 12 pasang mengungsi ke tempatmu.',km:['Pindah ke sini, tahu main jam berapa. Kemewahan.','Saya juara tiga. Atau juara soto. Tidak jelas.'],o:[
  {l:'Tampung, atur ulang di turnamenpadel.com',c:-3,f:()=>{G.member+=3;nama(4)},p:[4,6,3,3],h:'Diundi, jadwalnya keluar, selesai jam 5 sore. Baru kali ini pesertanya kalah tanpa menuduh siapa pun. +3 member.'},
  {l:'Sewakan court, bagan urusan mereka',c:7,p:[-2,-4,2,-1],h:'Semua merasa lolos. Finalnya diikuti enam pasang.'},
  {l:'Kirim tisu satu pak ke sebelah',p:[-1,-2,6,-2],h:'Lengkap dengan pulpen. Panitianya terharu, lalu menambah satu babak.'}]},
 // ----- academy
 {k:'rapormurid',v:4,when:les,n:'rapor academy',t:'Rapor keluar, bandejanya dapat 4',w:['Bapak Kompetitif','Coach'],s:['Saya minta remedial!','Servisnya juga, Pak'],b:'Rapor academy menilai 12 kemampuan. Bandejanya dapat 4. Sekarang dia duduk di parkiran, menyusun kalimat supaya istrinya mau tanda tangan.',km:['Nilai saya naik dua angka. Saya foto, saya kirim ke ibu.','Rapor saya disembunyikan di tas raket. Ketahuan juga.'],o:[
  {l:'Buka jam remedial',c:-2,f:()=>murid(2),p:[7,3,-1,2],h:'Sebulan kemudian nilainya jadi 6. Rapornya ditempel di kulkas, menutupi rapor anaknya.'},
  {l:'Tempel semua nilai di dekat kasir',p:[-6,6,3,-5],h:'Yang nilainya bagus mendadak sering beli minum. Yang lain bayar lewat transfer, dari mobil.'},
  {l:'Jual paket dongkrak nilai',c:6,f:()=>nama(-4),p:[-3,-7,1,-2],h:'Nilainya jadi 9. Bolanya tetap lewat di atas kepala, sekarang dengan percaya diri.'},
  {l:'Undang istrinya ambil rapor',p:[2,-5,8,1],h:'Istrinya membaca sampai bawah, lalu bertanya ke coach, "Kalau cuci piring, dinilai juga?"'}]},
 {k:'coachmelamar',v:4,when:les,n:'pelamar coach',t:'CV-nya tujuh halaman, ELO-nya Beginner',w:['Pelamar Coach','Mbak Kasir'],s:['Saya pernah di Madrid','Transit 4 jam, Mas'],b:'Dia melamar jadi coach. Ada fotonya bareng juara dunia, ternyata patung lilin. Di Trekkr levelnya Beginner, dan kalah terakhirnya kemarin sore.',km:['Coach barunya bawa rencana latihan. Bukan bawa map foto.','Pelajaran pertama saya cara pose. Bolanya menyusul.'],o:[
  {l:'Cari coach lewat Trekkr Academy',c:-5,f:()=>murid(2),p:[7,5,-1,4],h:'Yang datang membawa rencana latihan. Murid pertama pulang sudah bisa bandeja, dan bisa mengejanya.'},
  {l:'Uji dulu lawan Bocil Akademi',p:[2,4,6,-3],h:'Kalah 2-6. Bocilnya memberi masukan dengan sangat sopan. Itu yang paling sakit.'},
  {l:'Terima jadi tukang foto',c:-2,p:[1,-1,7,3],h:'Ternyata bakatnya di situ. Sekarang semua member punya foto bareng patung lilin.'},
  {l:'Terima saja, murah',c:5,p:[-8,-5,2,-3],h:'Pelajaran pertama cara berpose. Pelajaran kedua cara transit.'}]},
 // ----- Trekkr: liga, badge, partner terbaik, Quick Match
 {k:'sengajakalah',v:4,when:liga,n:'raja divisi bawah',t:'Sengaja kalah biar tidak naik divisi',w:['Mantan Tenis','Anak Kos'],s:['Aduh, meleset lagi','Itu servis ke parkiran?'],b:'Satu kemenangan lagi dia naik divisi. Malam ini servisnya mendarat di atap, di kantin, dan di mobilnya sendiri. Katanya, "Enakan jadi raja di sini."',km:['Rajanya sudah naik divisi. Kami di bawah mulai bernapas.','Kalah dari orang yang sengaja kalah. Rekor baru.'],o:[
  {l:'Naikkan, ELO-nya jelas',p:[7,-2,1,3],h:'Malam pertama di atas dia kalah 1-6 sungguhan. Itu pertama kalinya dia pulang keringatan.'},
  {l:'Bikin piala "Raja Divisi Bawah"',c:-2,p:[-2,2,8,-1],h:'Pialanya setinggi botol kecap. Dia terharu. Baru hari Kamis dia sadar itu sindiran.'},
  {l:'Kasih hadiah buat yang naik divisi',c:-5,f:()=>nama(3),p:[3,8,3,2],h:'Kopi gratis sebulan. Mendadak semua servisnya masuk, ke kotak yang benar.'},
  {l:'Biarkan, dia rajin bayar',c:3,p:[-8,-3,2,-2],h:'Lawannya sudah hafal. Kalau dia mulai batuk, berarti sebentar lagi mau kalah.'}]},
 {k:'giantslayer',v:4,when:ukurP,n:'sang Giant Slayer',t:'Sekali menang, dibahas tiga bulan',w:['Anak Kos','Bapak Kompetitif'],s:['Panggil saya Slayer','Waktu itu saya flu!'],b:'Dia mengalahkan pasangan yang ELO-nya 200 lebih tinggi, lalu dapat badge Giant Slayer di Trekkr. Badge-nya jadi foto profil, jadi kaus, dan jadi salam pembuka tiap rapat.',km:['Saya juga mau badge itu. Tinggal cari raksasa yang lagi flu.','Satu grup WA isinya cerita satu match itu.'],o:[
  {l:'Adakan tanding ulang, jual tiket',c:5,p:[1,5,5,-4],h:'Penuh. Kali ini dia kalah 2-6, dan kaus badge-nya dibalik.'},
  {l:'Buat dinding badge member',c:-3,f:()=>nama(3),p:[4,6,5,1],h:'Semua mau namanya di situ. Antrean menantang Bapak Kompetitif sekarang sampai bulan depan.'},
  {l:'Cerita kemenangan maksimal 5 menit',p:[-2,3,-5,6],h:'Dia selesai dalam 4 menit 50 detik, sudah termasuk bagian gerak lambatnya.'},
  {l:'Kirim obat flu ke yang kalah',c:-1,p:[1,-6,7,0],h:'Flunya sembuh tiga bulan lalu. Alasannya belum.'}]},
 {k:'partnerterbaik',v:4,when:ukurP,n:'partner terbaik',t:'Partner terbaiknya bukan istrinya',w:['Pak Duet','Bu Duet'],s:['Itu cuma statistik, Ma','SISCA ITU SIAPA?'],b:'Trekkr menghitung dengan siapa dia paling sering menang. Muncul nama Sisca, 82 persen. Nama istrinya tidak ada. Istrinya sudah membacanya tiga kali, makin lama makin pelan.',km:['Partner terbaik saya sekarang istri. Kata data, bukan kata saya.','Semua orang mengecek partnernya. Parkiran jadi tegang.'],o:[
  {l:'Kasih dia latihan sama istrinya',c:-2,p:[4,-2,7,3],h:'Sebulan kemudian angkanya naik. Rahasianya, suaminya disuruh diam selama main.'},
  {l:'Daftarkan suami istri ke fixmix',c:-1,p:[1,6,4,-2],h:'Menang sekali. Istrinya minta angkanya dicetak, dibingkai, lalu dikirim ke rumah Sisca.'},
  {l:'Panggil Sisca, duduk bertiga',p:[-1,-4,8,-3],h:'Sisca datang membawa suaminya. Ternyata suaminya juga baru tahu. Sekarang yang bertanya ada dua orang.'},
  {l:'Bilang sistemnya lagi error',p:[2,-7,1,2],h:'Suaminya memelukmu. Sepuluh menit kemudian Sisca mengunggah angka yang sama, pakai emoji hati.'}]},
 {k:'sembilanorang',v:4,n:'sembilan orang satu court',t:'Yang bilang "ikut" sembilan orang',w:['Geng Arisan','Anak Kos'],s:['Aku yang bikin grup!','Aku yang bawa bola!'],b:'Court-nya satu, dan tidak ada yang menghitung. Sekarang semua pemanasan bersamaan. Bolanya tidak punya jalan lewat, jadi ikut berdiri.',km:['Giliran mainnya jelas. Yang istirahat juga jelas: saya terus.','Datang bersembilan, main berdua, sisanya jadi komentator.'],o:[
  {l:'Buat gilirannya di Trekkr Quick Match',p:[5,-2,7,-1],h:'Sekali ketuk, giliran dan skornya beres. Yang tadinya ribut soal giliran sekarang ribut soal peringkat.'},
  {l:'Buka satu court lagi, separuh harga',c:4,p:[4,2,5,-5],h:'Rombongan jam berikutnya datang tepat waktu dan menemukan arisan. Mereka diajak foto.'},
  {l:'Siapa cepat dia main',p:[-7,7,-5,1],h:'Yang main empat orang tercepat. Lima sisanya membuat grup WA baru, tanpa mereka.'},
  {l:'Lima yang sisa jadi penonton berbayar',c:3,p:[-5,1,3,-4],h:'Mereka bayar, lalu menuntut hak penonton: bersorak tiap servis, termasuk servis lawan.'}]});
 for(const d of DRAMA.slice(awal)){NAMA['d_'+d.k]='urusan '+d.n;KOMEN['d_'+d.k]=d.km}}
