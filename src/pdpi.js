// ---------- program Ketua PDPI per tingkat. Provinsi mengurus klub dan kecamatan, nasional mengurus Spanyol, Olimpiade, dan Istana. Kerangkanya di src/ketua.js
// KBJ bertanda l:2 hanya untuk nasional, sisanya provinsi. e = babak lanjutan (AGENDA) yang muncul di tengah bulan, menggantikan intrik acak bulan itu
// Tokoh, panitia, dan pejabat di sini karangan dan tidak menunjuk siapa pun. Uang ditulis dalam ukuran provinsi, tingkat nasional dikalikan saat dipakai
Object.assign(KBJ,{
 lampu:{j:'p',n:'Lampu untuk court umum',c:16,pm:10,kk:-3,d:'Selama ini main malam mengandalkan lampu motor. Yang jongkok di dekat motor bukan wasit.'},
 lansia:{j:'p',n:'Padel sehat untuk lansia',c:14,pm:10,kk:-4,d:'Lututnya bunyi, lobnya mematikan. Yang muda minta pindah grup.'},
 katering:{j:'s',n:'Katering rapat dari kantinmu',g:34,pm:-1,kk:13,d:'Rapat jadi tiga kali seminggu. Agendanya nasi boks.'},
 kaldin:{j:'s',n:'Kalender dinding Ketua, 12 pose',g:0,pm:0,kk:9,d:'Bulan Agustus pakai kostum pejuang. Dipasang di semua klub, tepat menutupi jadwal liga.',f:()=>nama(14)},
 porprov:{j:'m',n:'Padel di pekan olahraga provinsi',c:14,pm:9,kk:3,e:'porprov',d:'Medalinya dua. Yang sudah mengaku juara ada empat kabupaten.'},
 pejabat:{j:'m',n:'Laga persahabatan antardinas',g:16,pm:5,kk:6,d:'Semua pesertanya ketua regu. Yang mengambil bola tidak ada.'},
 // ----- nasional, untuk padel
 spanyol:{l:2,j:'p',n:'Timnas tanding ke Spanyol',c:42,pm:13,kk:-3,e:'spanyol',d:'Empat pasang teratas Trekkr Leaderboard. Kopernya penuh sambal, raketnya dipangku.'},
 olim1:{l:2,j:'p',n:'Olimpiade 1: melobi panitia dunia',c:30,pm:11,kk:-3,e:'olim1',d:'Padel belum masuk Olimpiade. Kamu punya presentasi 40 halaman dan satu kardus kopi.'},
 olim2:{l:2,j:'p',n:'Olimpiade 2: laga ekshibisi',c:42,pm:13,kk:-3,e:'olim2',d:'Main di depan penonton yang datang untuk senam. Mereka duduk karena kursinya kosong.'},
 olim3:{l:2,j:'p',n:'Olimpiade 3: kirim kontingen',c:58,pm:16,kk:-4,e:'olim3',d:'Satu negara menonton jam 2 pagi. Separuhnya baru tahu dindingnya boleh dipakai.'},
 ligan:{l:2,j:'p',n:'Liga Trekkr 38 provinsi',c:36,pm:13,kk:-3,e:'ligan',d:'Satu klasemen untuk semua. Tiga puluh delapan alasan kenapa wasitnya salah.'},
 seltim:{l:2,j:'p',n:'Seleksi timnas terbuka',c:24,pm:11,kk:-4,e:'seltim',d:'Pakai data ranking. Kalimat "dia anak teman saya" tidak punya kolom.'},
 kabupaten:{l:2,j:'p',n:'Satu kabupaten satu court',c:52,pm:16,kk:-4,e:'kabupaten',d:'Lima ratus lebih kabupaten dan kota. Anggarannya cukup untuk separuh, semangatnya untuk semua.'},
 kurikulum:{l:2,j:'p',n:'Padel masuk kurikulum nasional',c:32,pm:12,kk:-3,d:'Soal ujian nomor 5: kalau bola kena kaca dulu, siapa yang harus minta maaf?'},
 serumpun:{l:2,j:'p',n:'Duel lawan negara tetangga',c:28,pm:11,kk:-3,e:'serumpun',d:'Yang diperebutkan satu piala dan hak mengaku duluan menemukan sambal.'},
 kalnas:{l:2,j:'p',n:'Kalender turnamen satu negara',c:16,pm:9,kk:-3,d:'Semua lewat turnamenpadel.com. Final tidak lagi bentrok dengan final yang lain.'},
 data:{l:2,j:'p',n:'Satu data pemain se-Indonesia',c:18,pm:10,kk:-4,d:'Trekkr Leaderboard di semua provinsi. Ternyata selama ini ada 14 juara nasional sekaligus.'},
 // ----- nasional, untuk diri sendiri
 pelatnas:{l:2,j:'s',n:'Pelatnas menginap di lapanganmu',g:52,pm:1,kk:17,e:'pelatnas',d:'Atlet tidur di gudang bola. Kuitansinya tertulis "hotel bintang empat".'},
 siar:{l:2,j:'s',n:'Hak siar timnas untuk kanal sepupu',g:58,pm:-3,kk:19,e:'siar',d:'Kanalnya biasa menyiarkan orang memancing. Komentatornya tetap yang itu.'},
 jersey:{l:2,j:'s',n:'Jersey timnas dari konveksi keluarga',g:48,pm:-2,kk:16,d:'Nomor punggungnya dijahit di depan. Katanya edisi terbatas.'},
 patung:{l:2,j:'s',n:'Patung Ketua setinggi 7 meter',g:0,pm:-1,kk:13,d:'Posenya smash. Bolanya juga dipahat, dan jelas sekali tidak kena.',f:()=>nama(20)},
 haripadel:{l:2,j:'s',n:'Hari Padel Nasional: ulang tahunmu',g:0,pm:0,kk:11,d:'Usulnya diterima dalam 4 menit. Kuenya sudah dipesan minggu lalu.',f:()=>{nama(12);semuaPuas(1.5)}},
 lisensi:{l:2,j:'s',n:'Lisensi court wajib tanda tanganmu',g:36,pm:-4,kk:17,d:'Pesaing antre tiga bulan. Lapanganmu lolos dalam satu tarikan napas.',f:()=>{for(const v of G.rival){v.q=Math.max(.6,v.q*.93);v.promo=0}pasar()}},
 // ----- nasional, di tengah
 maskapai:{l:2,j:'m',n:'Maskapai jadi sponsor timnas',g:18,pm:5,kk:5,d:'Syaratnya semua atlet hafal gerakan memasang sabuk pengaman.'},
 artis:{l:2,j:'m',n:'Laga amal bareng artis ibu kota',c:10,pm:6,kk:4,d:'Artisnya telat dua jam. Penontonnya tidak keberatan, kameranya juga.',f:()=>{G.member+=14;nama(6)}},
 halaman:{l:2,j:'m',n:'Court pajangan di halaman Istana',c:24,pm:8,kk:4,e:'halaman',d:'Rumput aslinya tidak boleh diinjak. Kamu membawa rumput sintetis.'},
 maskot:{l:2,j:'m',n:'Maskot timnas: Si Bandeja',c:8,pm:4,kk:2,d:'Badak pakai ikat kepala. Anak kecil menangis, sponsornya senang.'},
 film:{l:2,j:'m',n:'Film dokumenter PDPI',g:14,pm:3,kk:6,d:'Durasinya dua jam. Satu jam lima puluh menit isinya kamu menatap senja.'},
 kongdun:{l:2,j:'m',n:'Tuan rumah kongres padel dunia',c:18,pm:7,kk:5,e:'kongdun',d:'Delegasi 60 negara. Yang mereka tanyakan sama semua: kenapa macetnya hari Minggu juga?'}});
Object.assign(KBJ.sekolah,{e:'sekolah'});Object.assign(KBJ.daerah,{e:'daerah'});Object.assign(KBJ.seleksi,{e:'seleksi'});Object.assign(KBJ.liga,{e:'liga'});Object.assign(KBJ.festival,{e:'festival'});
STAF.push({n:'Ajudan',h:'short',hc:'#14213d',sk:'#c98d5e',baju:'#14213d',alat:'nota'},{n:'Panitia Dunia',h:'short',hc:'#9a9a9a',sk:'#f0c9a4',baju:'#5a6b86',alat:'nota'},{n:'Atlet Timnas',h:'short',hc:'#14213d',sk:'#b97a4b',baju:'#e3222b'},{n:'Pemain Spanyol',h:'long',hc:'#3b2a1c',sk:'#e6b48a',baju:'#ffc91f'},{n:'Pak Kades',h:'peci',hc:'#14213d',sk:'#a96b3d',baju:'#7a6a4f',alat:'nota'},{n:'Bu Guru',h:'hijab',hc:'#0b8a4d',sk:'#dba377',baju:'#0b8a4d',alat:'nota'});

// ---------- program mana yang ditawarkan. Olimpiade berurutan tiga tahap (k.oli = tahap yang sudah lolos, bertahan sampai jabatan berikutnya). Tahap yang gagal bisa diulang dengan peluang lebih besar (k.olg = kali gagal), kontingen sekali tiap jabatan
const OLIM=['olim1','olim2','olim3'];
const sahKb=(x,l)=>(KBJ[x].l||1)===l&&!OLIM.includes(x)&&(!['izin','lisensi'].includes(x)||G.rival.length);
function undiKb(j,lama){const k=ktG(),l=k.l||1,o=OLIM[k.oli||0];if(j==='p'&&l===2&&!lama.includes(o)&&!(k.dn||[]).includes('olim3'))return o;
 const L=Object.keys(KBJ).filter(x=>KBJ[x].j===j&&sahKb(x,l)&&!lama.includes(x)),B=L.filter(x=>!(k.dn||[]).includes(x));return one(B.length?B:L)}

// ---------- babak lanjutan. Pilihan biasa: [tulisan, uang, padel maju, KKN, kepuasan, cerita, prestasi?]
// Pilihan untung-untungan: [tulisan, biaya, peluang(), kalau berhasil, kalau gagal], isinya [uang, padel maju, KKN, kepuasan, cerita, prestasi?]
// Peluang timnas ikut padel maju, Leaderboard, dan atlet binaanmu. ltr = latar adegannya
const kuatN=(x=0)=>lim(.2+ktG().pm/170+(G.papan?.06:0)+(G.atlet?.08:0)+x,.12,.85);
const sebutP=p=>p<.38?'kecil':p<.58?'lumayan':'besar';
const AGENDA={
 // ----- provinsi
 sekolah:{ltr:'desa',t:'Hari pertama padel di sekolah',w:['Bu Guru','Bocil Akademi'],s:['Kacanya pecah tiga','Itu servis, Bu!'],b:'Lapangannya memakai halaman upacara. Tiang benderanya sudah dua kali dihitung sebagai "kaca".',o:[
  ['Kirim coach dan net sungguhan',-8,7,-3,[5,3,1,2],'Anak-anaknya antre rapi. Yang tidak mau berhenti justru kepala sekolahnya.'],
  ['Pakai net voli dulu',0,2,0,[1,-1,2,0],'Netnya dua meter lebih. Semua murid sekarang jago lob.'],
  ['Jual paket raket ke orang tua murid',22,-4,13,[-3,-1,0,-3],'Tertulis "sukarela", lengkap dengan tanggal jatuh tempo.']]},
 daerah:{ltr:'desa',t:'Court pertama di desa diresmikan',w:['Pak Kades','Pak Sekjen'],s:['Gabah saya kering!','Itu court, Pak'],b:'Sejak subuh lapangannya penuh gabah yang dijemur. Menurut warga, ini tempat jemur terbaik yang pernah dibangun pemerintah.',o:[
  ['Bagi jam: pagi gabah, sore padel',0,8,-3,[4,2,4,2],'Panen lancar, liga lancar. Bolanya kadang bau beras, dan ternyata pantulannya bagus.'],
  ['Pasang pagar dan satpam',-6,2,1,[-1,1,-2,0],'Courtnya steril. Yang main satu orang: satpamnya, melawan kaca.'],
  ['Resmikan, foto, pulang',0,-3,7,[-1,-2,1,-1],'Fotonya bagus. Tiangnya dibongkar sore itu juga, dipinjam untuk desa berikutnya.']]},
 seleksi:{t:'Seleksi di court-mu, yang lolos binaanmu',w:['Bapak Kompetitif','Mas Udin'],s:['Kok delapan-delapannya?','Kebetulan, Pak'],b:'Delapan yang lolos semuanya memakai kaus lapanganmu. Yang tidak lolos juga, tapi mereka beli sendiri.',o:[
  ['Ulang, pakai wasit dari kota lain',-6,8,-9,[1,6,0,2],'Lima binaanmu tetap lolos. Kali ini tidak ada yang bisa protes, dan itu mengecewakan semua orang.'],
  ['Tambah dua kursi untuk daerah lain',0,2,3,[0,1,2,0],'Dua kursi itu diperebutkan 60 orang. Selisih suaranya sampai ke tukang parkir.'],
  ['Tagih "biaya lapangan" ke peserta',26,-5,14,[-2,-6,0,-3],'Rinciannya: sewa, lampu, dan "rasa bangga".']]},
 liga:{t:'Dua kota berebut jadi tuan rumah final',w:['Bapak Kompetitif','Geng Arisan'],s:['Kota kami lebih tua','Kota kami lebih enak'],b:'Satu kota menawarkan stadion. Satu lagi menawarkan makan siang. Rapatnya tiga jam, dan dua jamnya membahas sambal.',o:[
  ['Pilih lewat klasemen Liga Trekkr',0,7,-4,[1,5,1,2],'Angkanya jelas. Kota yang kalah menerima, lalu mengirim sambalnya sebagai bentuk protes.'],
  ['Final dua kali, di dua kota',-10,4,0,[1,2,5,1],'Juaranya dua. Keduanya memasang spanduk "satu-satunya juara".'],
  ['Yang menyumbang paling besar',24,-5,14,[-1,-6,1,-2],'Final digelar di kota ketiga yang tidak ikut liga. Sumbangannya memang mengharukan.']]},
 festival:{t:'Festival gratis, yang datang 3.000 orang',w:['Geng Arisan','Mas Udin'],s:['Kami bawa tikar','Courtnya cuma segini'],b:'Kamu menyiapkan 40 raket. Yang datang 3.000 orang, satu odong-odong, dan pedagang cilok yang sudah punya nomor antrean.',o:[
  ['Main 5 menit per orang, tertib',-5,6,-1,[4,0,5,2],'Semua kebagian. Rekor pertandingan tersingkat: satu servis, dua-duanya kena jaring.'],
  ['Ubah jadi lomba keluarga',0,4,1,[3,-2,7,1],'Yang juara nenek berusia 71 tahun. Rahasianya, katanya, tidak pernah lari.'],
  ['Tarik biaya "kebersihan"',18,-4,11,[-3,-2,-3,-2],'Festival gratisnya jadi Rp20 ribu. Tempat sampahnya masih satu.']]},
 porprov:{ltr:'stadion',t:'Medali cuma dua, yang protes empat kabupaten',w:['Pak Kades','Bapak Kompetitif'],s:['Atlet kami sah','KTP-nya baru kemarin'],b:'Final pekan olahraga provinsi. Salah satu finalis baru pindah domisili kemarin sore, dan masih bertanya di mana letak kabupatennya.',o:[
  ['Cek riwayat main di Trekkr',0,7,-5,[1,6,0,2],'Riwayatnya lengkap, kotanya tidak pernah berubah. Dia mengaku, lalu bertanya jalan pulang.'],
  ['Final diulang tanpa dia',-4,3,0,[0,3,0,1],'Penggantinya menang. Dia pindahan juga, tapi sejak SD.'],
  ['Cetak medali tambahan',-6,-2,6,[1,-5,3,0],'Sekarang ada enam juara. Podiumnya diganti panggung dangdut.']]},
 // ----- nasional
 spanyol:{ltr:'spanyol',t:'Timnas di Madrid: set ketiga, 5-5',w:['Atlet Timnas','Pemain Spanyol'],s:['Kakinya gemetar, Pak','¡Vamos!'],b:'Lawannya juara daerah sana, umurnya 52, pemanasannya cuma minum kopi. Di tribun ada 11 orang Indonesia dan satu penanak nasi.',o:[
  ['Main sabar, semua bola dibalikin',0,()=>kuatN(.05),[40,12,-3,[2,8,3,4],'7-5! Lawannya menyalami kalian sambil bertanya apa isi botol kecil itu. Itu sambal, dan sekarang dia ketagihan.','Menang di Madrid'],[0,4,-1,[1,4,1,2],'Kalah 7-5, tapi penonton berdiri. Sebagian karena sopan, sebagian karena bus terakhir.']],
  ['Pinjam pelatih mereka sebulan',-22,9,-3,[2,6,1,3],'Pelatihnya ikut pulang ke Indonesia. Keluhannya cuma satu: kenapa jadwal latihannya jam 12 siang.'],
  ['Pengurus belanja dulu, final nanti',10,-7,15,[-1,-7,1,-4],'Atletnya main tanpa pendamping. Kopernya pulang beranak tiga.']]},
 olim1:{ltr:'stadion',t:'Panitia Olimpiade punya waktu 10 menit',w:['Panitia Dunia','Pak Sekjen'],s:['Ini tenis kecil?','Bukan, Mister!'],b:'Sebelum kamu ada cabang tarik tambang yang ingin kembali. Sesudah kamu ada catur di atas es. Ruangannya dingin, translatornya belum datang.',o:[
  ['Tunjukkan data pemain se-Indonesia',0,()=>kuatN(.14),[0,9,-4,[2,4,1,3],'Leaderboard-nya kamu buka, namanya tidak habis-habis digulir. Mereka memberi satu slot ekshibisi. Tahap 1 lolos.','Padel dapat slot ekshibisi Olimpiade'],[0,2,0,[0,1,0,0],'Wi-Fi-nya putus di nama ketujuh. Kamu diminta datang lagi, kali ini membawa colokan yang cocok.']],
  ['Ajak panitianya main langsung',-10,()=>kuatN(.08),[0,10,-2,[3,3,3,2],'Baru lima menit, jasnya sudah dilepas. Mereka minta satu game lagi, lalu setuju. Tahap 1 lolos.','Panitia Olimpiade ketagihan padel'],[0,1,0,[0,0,3,0],'Salah satu panitia keseleo di poin kedua. Keputusannya ditunda sampai dia bisa berdiri.']],
  ['Kirim bingkisan ke kamar hotel',-18,-3,15,[0,-3,0,-3],'Bingkisannya dikembalikan utuh. Kopinya tidak.']]},
 olim2:{ltr:'stadion',t:'Laga ekshibisi: penontonnya mau nonton senam',w:['Atlet Timnas','Panitia Dunia'],s:['Mereka salah kursi','Kalian punya 1 jam'],b:'Delapan ribu orang duduk menunggu pesenam. Yang keluar empat orang membawa raket bolong. Ada yang bertanya bolongnya rusak atau memang begitu.',o:[
  ['Reli panjang, banyak bola lewat kaca',0,()=>kuatN(.12),[0,11,-3,[3,5,4,3],'Reli 41 pukulan. Yang tadinya mau senam malah minta tanda tangan. Tahun depan padel dipertandingkan. Tahap 2 lolos.','Laga ekshibisi memukau dunia'],[0,3,0,[1,2,1,1],'Relinya cuma dua pukulan, gugup semua. Penonton bertepuk tangan waktu pesenamnya datang. Bisa dicoba lagi.']],
  ['Undang penonton turun ke court',-8,()=>kuatN(.06),[0,12,-2,[5,2,7,3],'Seorang kakek dari baris tiga membuat smash keluar kaca. Videonya ditonton 60 juta kali. Tahap 2 lolos.','Kakek baris tiga viral sedunia'],[0,2,1,[2,-1,4,0],'Yang turun 300 orang, courtnya satu. Petugas butuh dua jam untuk mengembalikan mereka ke kursi. Bisa dicoba lagi.']],
  ['Pidato Ketua dulu, 35 menit',0,-4,8,[-1,-4,-2,-2],'Tersisa 25 menit untuk main, dipakai untuk foto bersama. Panitia minta jadwal ulang tanpa pidato.']]},
 olim3:{ltr:'stadion',t:'Perebutan medali Olimpiade, jam 2 pagi WIB',w:['Atlet Timnas','Wartawan'],s:['Ibu saya nonton','Seluruh RT nonton!'],b:'Skornya 6-4, 3-6, 5-5. Di Indonesia tidak ada yang tidur. Sekolah diperkirakan kosong, kantor juga, dan bosnya ikut menonton.',o:[
  ['Percayakan pada pasangannya',0,()=>kuatN(-.12),[120,16,-5,[6,10,8,8],'7-5! Medali pertama padel Indonesia. Arak-arakannya macet enam jam, dan untuk pertama kalinya tidak ada yang mengeluh.','Medali Olimpiade'],[0,7,-2,[3,5,3,4],'Kalah 7-5. Peringkat empat dunia. Disambut di bandara seperti juara, karena memang tidak ada yang pernah sampai sejauh ini.','Peringkat 4 Olimpiade']],
  ['Minta strategi dari satu negara',0,()=>kuatN(-.2),[120,17,-4,[7,8,12,7],'Tujuh juta saran masuk. Yang dipakai dari ibu-ibu di Klaten: "Lob saja, Nak." Menang 7-5.','Medali Olimpiade berkat saran ibu-ibu'],[0,4,0,[2,1,7,2],'Kebanyakan sarannya "sikat". Disikat, keluar. Peringkat empat, dan grup WA keluarga pecah jadi dua.','Peringkat 4 Olimpiade']],
  ['Pastikan Ketua ada di semua foto',0,-6,13,[-2,-7,-1,-5],'Atletnya kalah konsentrasi karena kamu melambai. Fotomu tajam, medalinya tidak ada.']]},
 ligan:{t:'Liga nasional kena tiga zona waktu',w:['Pak Sekjen','Bapak Kompetitif'],s:['Mulai jam 7 ya','Jam 7 yang mana?'],b:'Tim Papua sudah pemanasan dua jam. Tim Jakarta baru bangun. Tim Bali bilang sedang di jalan, sama seperti minggu lalu.',o:[
  ['Kunci jadwal per zona di Trekkr',0,8,-4,[1,6,1,4],'Semua datang di jam yang sama untuk pertama kalinya. Tim Bali tetap di jalan, tapi jalannya benar.'],
  ['Final terpusat, semua diterbangkan',-24,6,1,[2,4,4,2],'Bagasinya 212 raket. Satu tertukar dengan alat pancing, dan pemiliknya sampai semifinal.'],
  ['Yang jauh dianggap WO',0,-8,6,[-2,-8,-1,-4],'Liga nasional sekarang isinya enam klub, semuanya satu kecamatan dengan kantormu.']]},
 seltim:{t:'Peringkat 1 seleksi timnas: tukang galon',w:['Bapak Kompetitif','Founder Startup'],s:['Dia belum kalah','Followers-nya berapa?'],b:'Namanya tidak dikenal, raketnya pinjaman, dan tidak ada satu pun lawannya yang dapat lebih dari dua game. Sponsor minta "yang lebih kamera".',o:[
  ['Yang nomor satu yang berangkat',0,10,-7,[3,8,3,4],'Dia berangkat memakai raketmu. Langganan galonnya sekarang diurus tetangga, seluruh gang ikut bangga.','Tukang galon masuk timnas'],
  ['Pasangkan dengan yang terkenal',6,3,4,[0,1,4,0],'Yang satu memukul, yang satu tersenyum. Anehnya mereka menang terus.'],
  ['Pilih yang followers-nya banyak',34,-8,15,[-1,-10,2,-4],'Kalah 6-0, 6-1. Satu game itu karena lawannya minta foto.']]},
 kabupaten:{ltr:'desa',t:'Court ke-100 dipakai lomba burung',w:['Pak Kades','Pak Sekjen'],s:['Kacanya bikin merdu','Itu untuk padel, Pak'],b:'Laporan dari lapangan: 60 court ramai, 25 jadi tempat jemuran, 14 jadi tempat rapat RT. Yang ke-100 sudah punya 80 sangkar.',o:[
  ['Kirim coach keliling Trekkr Academy',-16,11,-4,[6,4,2,4],'Sebulan kemudian burungnya pindah ke tribun. Juara lombanya sekarang bisa menirukan suara smash.'],
  ['Biarkan, asal malamnya padel',0,5,-1,[2,0,5,2],'Pagi kicau, malam padel. Pesertanya ternyata orang yang sama.'],
  ['Laporkan 100% terpakai',12,-6,13,[-1,-4,0,-3],'Secara teknis benar. Kolom "dipakai untuk apa" dihapus dari formulirnya.']]},
 serumpun:{ltr:'stadion',t:'Lawan negara tetangga: 1-1, sisa satu partai',w:['Atlet Timnas','Wartawan'],s:['Yang ini jangan kalah','Kolom komentar panas'],b:'Yang bertanding cuma empat orang. Yang bertengkar di kolom komentar 400 ribu, dan topiknya sudah pindah ke rendang.',o:[
  ['Turunkan pasangan ranking teratas',0,()=>kuatN(.08),[30,11,-3,[2,7,6,4],'Menang 6-4, 7-6. Rendangnya tetap belum disepakati.','Menang duel serumpun'],[0,3,0,[0,2,2,0],'Kalah 7-6 di set ketiga. Mereka mengirim karangan bunga. Isinya baik, tapi hurufnya besar sekali.']],
  ['Ajak main campur, lalu makan bersama',-8,6,-2,[2,-1,8,3],'Kedua tim pulang membawa resep yang sama, masing-masing yakin itu resepnya sendiri.'],
  ['Beli wasitnya kopi, yang mahal',-6,-6,14,[-1,-7,1,-3],'Wasitnya tidak tidur dua hari dan melihat semua bola. Termasuk yang tidak ada.']]},
 pelatnas:{t:'Atlet pelatnas makan mi instan tiga minggu',w:['Atlet Timnas','Wartawan'],s:['Rasa soto lagi, Pak','Hotelnya yang mana?'],b:'Di anggaran tertulis "menu gizi seimbang". Seimbangnya: Senin rasa soto, Selasa rasa kari.',o:[
  ['Ganti katering dan kasur sekarang',-24,8,-12,[1,7,0,3],'Atletnya makan ayam sambil menangis. Dua di antaranya baru tahu gudang bola itu punya jendela.'],
  ['Tambah telur',-3,1,2,[0,-1,1,0],'Telurnya setengah. Yang setengah lagi untuk laporan.'],
  ['Larang wartawan masuk dapur',12,-6,12,[-1,-6,0,-4],'Beritanya tetap terbit, sumbernya bungkus mi di tempat sampah.']]},
 siar:{t:'Siaran timnas diganti acara memancing',w:['Wartawan','Pak Sekjen'],s:['Skornya berapa?','Dapat gurame'],b:'Set ketiga, 5-5. Layarnya pindah ke kolam pancing karena kontrak kanalnya lebih dulu. Dua juta orang menatap gurame.',o:[
  ['Buka siaran gratis di mana saja',-10,8,-11,[3,4,4,3],'Malam itu warung kopi penuh. Sepupumu tidak menyapamu sampai Lebaran.'],
  ['Skor ditulis di pojok kolam',0,0,4,[0,-3,5,-1],'Rekor penonton. Tidak ada yang tahu mereka menonton padel atau gurame.'],
  ['Pasang harga untuk menonton',38,-7,14,[-3,-5,-2,-4],'Yang membayar 212 orang. Semuanya pencinta gurame.']]},
 halaman:{ltr:'istana',t:'Bolanya masuk ke halaman yang tidak boleh diinjak',w:['Ajudan','Atlet Timnas'],s:['Jangan ada yang gerak','Itu bola terakhir'],b:'Tamu negara menonton. Bola terakhir berhenti dua meter di atas rumput keramat. Ada protokol untuk kuda, tamu, dan hujan. Untuk bola belum.',o:[
  ['Minta izin resmi, tunggu suratnya',0,7,-4,[1,3,2,2],'Suratnya keluar dalam 40 menit, tujuh tanda tangan. Bolanya sekarang dipajang di museum.'],
  ['Pinjam galah tukang kebun',0,()=>.6,[0,9,0,[2,3,6,2],'Kena pada percobaan ketiga. Tamu negara berdiri dan bertepuk tangan. Itu dikira bagian dari permainannya.','Atraksi galah di Istana'],[0,-1,3,[0,0,4,-1],'Galahnya ikut jatuh ke rumput. Sekarang ada dua benda yang butuh izin.']],
  ['Bilang itu bola tim sebelah',0,-3,6,[-1,-3,2,-1],'Tim sebelahnya tamu negara. Pak Sekjen langsung membahas cuaca.']]},
 kongdun:{ltr:'stadion',t:'Kongres dunia: 60 negara, colokannya beda semua',w:['Panitia Dunia','Pak Sekjen'],s:['Where is venue?','Dekat kok, Mister'],b:'"Dekat" itu dua jam. Delegasi datang sambil membawa oleh-oleh yang dibeli di jalan tol.',o:[
  ['Ajukan tuan rumah Piala Dunia Padel',-12,()=>kuatN(),[60,13,-3,[3,5,4,5],'Menang tipis. Yang meyakinkan mereka bukan stadionnya, tapi martabak jam 11 malam.','Tuan rumah Piala Dunia Padel'],[0,3,0,[1,1,1,1],'Kalah satu suara. Suara itu ternyata milik Pak Sekjen, yang salah pencet.']],
  ['Pamerkan Sirkuit Nusantara',0,7,-2,[1,4,2,3],'Enam delegasi minta contekan jadwalnya. Satu minta contekan nasi boksnya.'],
  ['Jadikan ajang jualan raket sepupu',32,-5,15,[-1,-4,0,-3],'Delegasi pulang membawa raket "Sepupu Sport". Tiga patah di bagasi, dua patah waktu dipajang.']]}};
// intrik khusus nasional. when = baru muncul kalau syaratnya cukup, dan didahulukan
INTRIK.push(
 {k:'presiden',l:2,ltr:'istana',when:()=>ktG().pm>=55||(ktG().hs||[]).length>0,t:'Dipanggil Presiden',w:['Ajudan','Pak Sekjen'],s:['Waktunya 7 menit','Dasi saya mana?'],b:'Pesan ajudannya: jawab singkat, jangan swafoto, jangan mengajak main. Pak Sekjen sudah melanggar dua di antaranya sejak tempat parkir.',o:[
  ['Bawa data, minta court di tiap provinsi',0,12,-4,[3,4,3,4],'"Berapa orang yang main?" Kamu buka Leaderboard di tablet. Tujuh menit jadi empat puluh, dan 38 provinsi dapat jatah court.','Dipanggil Presiden, pulang bawa 38 court'],
  ['Bawa atlet, biar mereka yang bicara',0,8,-6,[2,7,1,3],'Atletnya gugup dan cuma minta satu hal: bola baru. Besoknya datang 4.000 bola, dikawal motor.','Dipanggil Presiden bareng atlet'],
  ['Titip proposal lapangan sendiri',45,-5,19,[-1,-5,0,-3],'Proposalnya 60 halaman, alamatnya cuma satu. Ajudannya membaca alamat itu dua kali.']]},
 {k:'anggaran',l:2,ltr:'istana',t:'Anggaran padel ada di bawah "lain-lain"',w:['Ajudan','Wartawan'],s:['Setelah pos sandal','Berapa, Pak?'],b:'Rapat anggaran olahraga, jam 11 malam. Padel dapat baris terakhir, tepat di bawah pengadaan sandal ruang ganti.',o:[
  ['Presentasi pakai jumlah pemain',0,9,-5,[2,3,1,3],'Baris padel naik ke tengah halaman. Sandalnya protes, tapi datanya kalah.'],
  ['Terima, asal rutin',12,3,2,[0,0,1,1],'Kecil tapi cair. Di negeri ini, itu termasuk prestasi.'],
  ['Naikkan sendiri angkanya pakai pulpen',36,-5,17,[-1,-4,0,-2],'Warna pulpennya beda. Kamu sekarang dikenal di tiga kementerian.']]},
 {k:'menteri',l:2,t:'Pejabatnya ganti, programnya mulai dari nol',w:['Ajudan','Pak Sekjen'],s:['Yang baru suka catur','Kita ganti nama?'],b:'Proposalmu sudah disetujui pejabat lama. Yang baru minta dipresentasikan ulang, dan bertanya kenapa bukan catur.',o:[
  ['Presentasi ulang dari awal',0,7,-4,[1,2,1,2],'Dia mendengarkan sampai habis, lalu minta diajari servis. Caturnya ditinggal, posisinya memang sudah kalah.'],
  ['Ganti judulnya: "Catur Berdiri"',0,3,3,[0,-2,5,0],'Lolos hari itu juga. Sekarang ada peserta yang datang membawa kuda.'],
  ['Kirim parsel sebesar meja',-14,-2,12,[0,-3,0,-2],'Parselnya dilaporkan ke Komisi Pemburu Koper. Isinya catur.']]});

// ---------- menjalankan satu adegan (intrik atau babak lanjutan)
const prestasiKt=x=>{if(x){const k=ktG();(k.hs=k.hs||[]).includes(x)||k.hs.push(x)}};
function adeganPd(d,e){const k=ktG(),X=k.l===2?1.6:1,u1=c=>Math.round(c*X),
 kena=(c,pm,kk,p,x)=>{const P=puasG();if(c)money(c);if(c>0&&kk>0)k.u+=c;ktUbah(pm,kk,dkIn(kk));GK.forEach((g,i)=>P[g]=lim(P[g]+p[i],3,99));prestasiKt(x);sinkron();hud()};
 ask(d.t,d.b,d.o.map(o=>{const c=u1(o[1]),uang=c?` (${c>0?'+':''}${rp(Math.abs(c)).replace(' ','\u00a0')})`:'';
  if(typeof o[2]!=='function')return[o[0]+uang,()=>{kena(c,o[2],o[3],o[4],o[6]);return o[5]}];
  const t=OLIM.indexOf(e),p=t>=0&&t<2?lim(o[2]()+(k.olg||0)*.12,0,.9):o[2]();return[`${o[0]}${uang}, peluang ${sebutP(p)}`,()=>{const ok=Math.random()<p,r=ok?o[3]:o[4];kena(c+u1(r[0]),r[1],r[2],r[3],r[5]);if(t>=0)k.olg=ok||t===2?0:(k.olg||0)+1;if(t>=0&&(ok||t===2)){k.oli=Math.min(2,t+1);if(t===2&&ok){nama(10);G.member+=20;ukur('ketua',{aksi:'medali',tingkat:2})}}return r[4]}]}),{w:d.w,s:d.s,ltr:d.ltr});return true}

// ---------- latar adegan: digambar sebelum orangnya
function latarPd(c,k,w,h,t){const y=h*.68,F=(s,a,b,p,q)=>{c.fillStyle=s;c.fillRect(a,b,p,q)};
 if(k==='stadion'){F('#1d2f5c',0,0,w,y);const n=Math.ceil(w/13);for(let r=0;r<4;r++)for(let i=0;i<n;i++){c.fillStyle=['#e3222b','#fff','#ffc91f','#5fa8ff','#2fbf78'][(i*3+r*5)%5];c.beginPath();c.arc(i*13+(r%2)*6,y*.44+r*y*.14+Math.sin(t*5+i+r)*1.6,3.6,0,7);c.fill()}
  F('#e3222b',0,y-5,w,5);F('#fff',0,y,w,5);const o=w*.5;F('#8a93a8',o-3,y*.72,6,y*.28);F('#d9dfec',o-10,y*.68,20,7);c.fillStyle='#ff8a00';c.beginPath();c.moveTo(o-8,y*.68);c.quadraticCurveTo(o-4+Math.sin(t*7)*4,y*.5,o+Math.sin(t*9)*3,y*.38);c.quadraticCurveTo(o+7,y*.54,o+8,y*.68);c.fill();c.fillStyle='#ffc91f';c.beginPath();c.ellipse(o,y*.6,3.6,y*.08,0,0,7);c.fill()}
 else if(k==='istana'){F('#cfe7f5',0,0,w,y);F('#f7f4ea',w*.08,y*.42,w*.84,y*.58);c.fillStyle='#fff';c.beginPath();c.moveTo(w*.3,y*.42);c.lineTo(w/2,y*.12);c.lineTo(w*.7,y*.42);c.fill();c.strokeStyle='#c9bfa3';c.lineWidth=2;c.stroke();for(let i=0;i<7;i++){const x=w*(.12+i*.12);F('#fff',x,y*.46,w*.03,y*.54);F('#d8cfb6',x+w*.022,y*.46,w*.008,y*.54)}F('#2f9e5b',0,y,w,h);for(const x of[w*.035,w*.9]){F('#14213d',x-1.5,y*.3,3,y*.75);F('#e3222b',x+1.5,y*.31,w*.055,y*.09);F('#fff',x+1.5,y*.4,w*.055,y*.09)}c.fillStyle='#c8202a';c.beginPath();c.moveTo(w*.42,y);c.lineTo(w*.58,y);c.lineTo(w*.7,h);c.lineTo(w*.3,h);c.fill()}
 else if(k==='spanyol'){F('#ffd98a',0,0,w,y);c.fillStyle='#fff3c4';c.beginPath();c.arc(w*.93,y*.24,y*.16,0,7);c.fill();F('#d9834a',0,y*.5,w,y*.5);c.fillStyle='#8a4a24';for(let i=0;i<Math.ceil(w/46);i++){const x=i*46+8;c.beginPath();c.moveTo(x,y);c.lineTo(x,y*.76);c.arc(x+15,y*.76,15,Math.PI,0);c.lineTo(x+30,y);c.fill()}for(let i=0;i<Math.ceil(w/18);i++){const x=i*18,b=y*.44+Math.sin(i*.7+t*2)*2;c.fillStyle=i%3===1?'#ffc91f':'#d5202a';c.beginPath();c.moveTo(x,b);c.lineTo(x+14,b);c.lineTo(x+7,b+11);c.fill()}F('#1667c7',0,y,w,h)}
 else if(k==='desa'){F('#bfe3f7',0,0,w,y);c.fillStyle='#7fb0a0';c.beginPath();c.moveTo(-5,y*.72);c.lineTo(w*.24,y*.18);c.lineTo(w*.48,y*.66);c.lineTo(w*.72,y*.26);c.lineTo(w+5,y*.72);c.fill();F('#8cc152',0,y*.64,w,y*.36);c.strokeStyle='#5f9a32';c.lineWidth=2;for(let i=0;i<Math.ceil(w/12);i++){const x=i*12+4;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(t*2+i)*2,y*.78);c.stroke()}}
 else return;
 if(k==='stadion'||k==='spanyol'||k==='desa'){F('#1667c7',0,y+(k==='stadion'?5:0),w,h);c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(0,h*.8);c.lineTo(w,h*.8);c.stroke()}}
