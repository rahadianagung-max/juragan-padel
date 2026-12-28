// ---------- kunjungan Om Investor: datang karena ada sebabnya, dan ucapannya menyebut angka bulan lalu
// Hanya untuk modal bagi hasil. G.invK bulan kunjungan terakhir, G.invS cerita yang sudah keluar [{k,m}], G.upB fasilitas yang baru dibeli {k,m}, G.invL kekalahan tanding terakhir {n,m}
const TMI={jeda:4,ulang:12,biasa:.45},rgL=()=>rp(Math.abs(Math.round(G.netL||0))),isiL=()=>Math.round((G.occL||0)*100)+'%';
const puasI=(...v)=>{const p=puasG();GK.forEach((g,i)=>p[g]=lim(p[g]+v[i],3,99));sinkron()},kasI=j=>{G.cash+=j;hud()}; // uang investor bukan laba
const untungI=()=>Math.max(40,12*G.courts),barengI=x=>!!x&&G.month-x.m<=1;
// sebab: sg 1 = segera disampaikan, selain itu menunggu kebetulan supaya tidak datang tiap jeda habis
const SEBAB={
 kalah:{sg:1,ya:()=>barengI(G.invL)},mewah:{sg:1,ya:()=>barengI(G.upB)&&!!UPS.find(u=>u.k===G.upB.k)},
 hampir:{sg:1,ya:()=>G.invT==='bagi'&&!!G.invW&&sisaW(G)>0&&G.pinjam.bagi>=.85*G.pinjam.inv},
 tekor:{ya:()=>G.netL<-5},sepi:{ya:()=>G.occL<.4},tipis:{ya:()=>G.netL>0&&G.netL<untungI()},untung:{ya:()=>G.netL>=untungI()}};
const ALASK={makassar:'Sekalian makan coto.',bandung:'Istri saya sudah pesan jaket.',jakarta:'Saya butuh alasan pakai jas.',surabaya:'Saya kuat rawonnya, belum tentu panasnya.',bali:'Istri saya sudah pesan vila.'};
// kota yang belum dibuka; kalau semuanya sudah, beliau mulai melirik luar negeri
function kotaI(){const L=Object.keys(KOTA).filter(k=>k!==kotaAsal()&&!G.cab.some(v=>v.k===k)),k=one(L);return k?[KOTA[k].n,ALASK[k]]:['Madrid','Kota sini sudah habis kita buka.']}
const kecilI=s=>s[0].toLowerCase()+s.slice(1),fasI=()=>UPS.find(u=>u.k===G.upB.k);
const TAMUI=[
 {k:'kota',s:'untung',buat(){const[K,a]=kotaI();return{t:`"Kapan kita buka di ${K}?"`,b:`Bulan lalu untung ${rgL()}. Om Investor belum duduk, tapi sudah menggambar peta di tisu. "Kapan kita buka di ${K}? ${a}"`,w:['Om Investor','Juragan'],s:[`${K}, kapan?`,'Duduk dulu, Om'],o:[
  ['Buatkan hitungannya (Rp4 jt)',()=>{money(-4);nama(3);return`Kesimpulannya: ${K} itu jauh. Beliau puas sekali, karena kesimpulannya dijilid. ${siapCabang()?'Syarat cabangmu sudah lengkap.':'Syarat cabangmu belum lengkap.'}`}],
  ['Ajak beliau main dulu di sini',()=>{puasI(1,-4,5,-1);return`Beliau main 20 menit. Bolanya sampai di ${K} duluan.`}],
  ['"Kalau court di sini sudah penuh"',()=>{puasI(1,3,-1,-4);return'Beliau mengangguk, lalu menghitung kursi kosong satu per satu. Keras-keras, di depan member.'}]]}}},
 {k:'patung',s:'untung',buat:()=>({t:'Om Investor minta patung',b:`Untung ${rgL()} bulan lalu. "Menurut saya lobi ini masih kurang satu hal." Kamu menebak dispenser. Ternyata maksudnya beliau sendiri, ukuran asli.`,w:['Om Investor','Mas Udin'],s:['Dari perunggu, ya','Saya punya semen, Om'],o:[
  ['Bikin, ukuran kecil saja (Rp6 jt)',()=>{money(-6);nama(2);puasI(2,-1,7,1);return'Jadi titik kumpul. "Ketemu di Om, ya." Beliau mengira itu bentuk hormat.'}],
  ['Mas Udin yang bikin',()=>{puasI(1,2,5,-3);nama(-2);return'Hasilnya mirip Mas Udin. Om Investor tetap berfoto di sebelahnya, agak jauh.'}],
  ['Pasang fotonya di pintu toilet',()=>{puasI(3,1,2,-2);nama(-1);return'Beliau bangga. Sekarang beliau orang yang paling sering dicari di gedung ini.'}]]})},
 {k:'keponakan',s:'untung',buat:()=>({t:'Titipan: satu keponakan',b:`"Bulan lalu untung ${rgL()}. Tempat yang untung butuh direktur. Kebetulan keponakan saya sedang tidak sibuk." Dia sudah tidak sibuk selama empat tahun.`,w:['Om Investor','Mbak Kasir'],s:['Dia bisa Excel','Buka atau tutup?'],o:[
  ['Terima jadi direktur (Rp5 jt)',()=>{money(-5);puasI(2,-2,4,-3);if(G.invR)G.invR--;return'Hari pertama dia rapat dengan dirinya sendiri. Notulennya rapi, dan ada yang tidak setuju.'}],
  ['Suruh mulai dari parkiran',()=>{puasI(4,1,2,-2);return'Sebulan kemudian kartu namanya jadi: Direktur Kiri, Kanan, Op.'}],
  ['Tolak halus',()=>{puasI(-1,3,-1,1);nama(-2);return'Beliau paham. Besoknya datang keponakan yang lain.'}]]})},
 {k:'roi',s:'tipis',when:()=>!G.owe,buat:()=>({t:'Investor hitung balik modal',b:`"Bulan lalu untung ${rgL()}. Dua tahun balik modal, kan?" Hitungannya ditulis di tisu. Di situ tidak ada listrik, gaji, perawatan, atau hujan.`,w:['Om Investor','Juragan'],s:['Sudah saya hitung','Tisunya kurang, Om'],o:[
  ['Tunjukkan hitungan yang jujur',()=>{nama(-2);puasI(0,2,0,2);return'Dia diam lama, lalu minta tisu baru. Setidaknya sekarang listrik sudah ditulis.'}],
  ['Janji dua tahun, minta tambahan (+Rp30 jt)',()=>{talang(30,8);return'Kas +Rp30 jt. Lima bulan ke depan dipotong Rp8 jt per bulan, dan tisunya dilaminating.'}]]})},
 {k:'bensin',s:'tipis',buat:()=>({t:'"Untungnya habis buat bensin saya"',b:`Laba bulan lalu ${rgL()}. Om Investor memegang struk bensin di tangan kiri dan laporanmu di tangan kanan. Beliau belum bilang mana yang lebih tebal.`,w:['Om Investor','Mbak Kasir'],s:['Ini untungnya saja?','Itu sudah semuanya, Om'],o:[
  ['Ganti bensinnya (Rp2 jt)',()=>{money(-2);if(G.invR)G.invR--;puasI(0,-1,2,1);return'Beliau terharu, lalu pulang lewat jalan yang lebih jauh.'}],
  ['Tunjukkan jam yang masih kosong',()=>{puasI(3,2,-1,-3);return'"Jadi siang itu kosong karena tidak ada acaranya, bukan karena panas?" Beliau baru saja mengerti bisnis ini. Tahun keempat.'}],
  ['Tawari naik sepeda',()=>{puasI(2,3,4,-4);nama(-1);return'Minggu depannya beliau datang naik sepeda. Sepedanya 90 juta.'}]]})},
 {k:'pivot',s:'tipis',buat:()=>({t:'"Kita pivot"',b:`Untung ${rgL()} bulan lalu. Om Investor baru pulang seminar dan sekarang bicaranya lain. "Kita pivot, scale up, lalu synergy." Mas Udin mengira itu nama tiga pukulan baru.`,w:['Om Investor','Mas Udin'],s:['Pivot dulu','Kaki kiri atau kanan?'],o:[
  ['Kirim beliau ke seminar lagi (Rp3 jt)',()=>{money(-3);puasI(2,2,2,2);return'Tiga hari tanpa telepon. Produktivitas semua orang naik, termasuk kucing court.'}],
  ['Biarkan beliau rapat dengan member',()=>{puasI(-3,-2,5,3);nama(1);return'Member kantoran mencatat serius. Dua orang memasukkannya ke presentasi mereka sendiri.'}],
  ['Terjemahkan: "Jadi, tambah program?"',()=>{puasI(2,4,-1,-3);return'"Nah, itu maksud saya." Butuh 40 menit untuk sampai ke satu kalimat itu.'}]]})},
 {k:'kosan',s:'sepi',buat:()=>({t:'"Ini klub atau kos-kosan?"',b:`Court terisi ${isiL()} bulan lalu. Om Investor berdiri di pinggir court kosong, mendengar gemanya sendiri. "Ini klub olahraga, atau kos-kosan pakai kaca?"${!G.prog.length&&!G.papan?' Bulan ini kebetulan juga tidak ada program.':''}`,w:['Om Investor','Mas Udin'],s:['Halo? Haloo?','Itu saya, Om'],o:[
  ['Bikin malam kenalan member (Rp5 jt)',()=>{money(-5);G.member+=4;puasI(6,-1,5,1);return'Empat orang daftar jadi member. Dua di antaranya sekarang pacaran, jadi pasti balik lagi.'}],
  ['Suruh beliau isi court kosongnya (+Rp4 jt)',()=>{money(4);puasI(-2,-5,4,-1);return'Beliau datang membawa tiga teman. Court terisi sejam, keluhannya terisi dua halaman.'}],
  ['Salahkan cuaca',()=>{puasI(-1,-3,1,-1);nama(-1);return G.atap?'Beliau menunjuk ke atas. Court-mu beratap.':'Beliau menunjuk ke atas. Langitnya cerah sekali.'}]]})},
 {k:'invmtg',s:'sepi',when:()=>G.merek!=='Padel Verse',buat:()=>({t:'Investor minta rapat dadakan',b:`"Terisi ${isiL()}. Aku lihat di TikTok, padel sebelah pakai robot. Kita kapan? Oh iya, nama tempatnya ganti jadi Padel Verse ya."`,w:['Om Investor','Juragan'],s:['Robotnya bisa smash','Kita sepinya di sini, Om'],o:[
  ['Ganti nama demi modal (+Rp25 jt)',()=>{const o=merek();G.merek='Padel Verse';rate(-.08);kasI(25);return`${o} resmi jadi Padel Verse. Investor senang dan nambah Rp25 jt, pelanggan nyasar. Namanya bisa diganti lagi di tab Klub.`}],
  ['Kirim grafik yang naik',()=>{puasI(0,-2,1,1);return'Sumbu Y-nya tidak ditulis. Dia puas sekali.'}],
  ['Mas Udin pakai kostum robot (Rp2 jt)',()=>{money(-2);puasI(3,-2,7,-1);return'Pengunjung antre foto. Robotnya minta istirahat makan siang.'}]]})},
 {k:'eskepal',s:'sepi',buat:()=>({t:'"Banting harga saja"',b:`Court terisi ${isiL()}. Om Investor punya resep. "Potong setengah. Dulu waktu usaha es kepal saya sepi, saya juga begitu."`,w:['Om Investor','Juragan'],s:['Pasti ramai','Es kepalnya mana, Om?'],o:[
  ['Turunkan tarif 15%',()=>{G.price=Math.max(100,Math.round(G.price*.85/5)*5);puasI(4,-1,2,3);return`Tarif jadi Rp${G.price} ribu. Pesaing ikut turun sebelum beliau selesai minum.`}],
  ['Kasih alasan balik, bukan diskon (Rp3 jt)',()=>{money(-3);puasI(2,5,2,-1);return'Beliau mencatat: orang balik karena ada yang dikejar. Lalu beliau bertanya, "Dikejar siapa?"'}],
  ['Tanya kabar es kepalnya',()=>{puasI(-1,1,3,-2);return'Hening 20 detik. Beliau mendadak ingin melihat court 1.'}]]})},
 {k:'telepon',s:'tekor',buat:()=>({t:'Tiga telepon sebelum sarapan',b:`Bulan lalu rugi ${rgL()}. "Saya tidak panik," kata Om Investor, di telepon ketiga, jam 05.40. Suaranya sangat tenang, seperti orang yang latihan dulu.`,w:['Om Investor','Juragan'],s:['Saya tenang, lho','Ini jam berapa, Om?'],o:[
  ['Kirim rencana perbaikan (Rp3 jt)',()=>{money(-3);G.invR=Math.max(0,(G.invR||0)-1);return'Beliau membaca semuanya, lalu membalas satu jempol. Kesabarannya kembali sebulan.'}],
  ['Titipkan HP ke Mbak Kasir',()=>{puasI(2,1,3,-3);return'Beliau curhat 40 menit, lalu booking court untuk Sabtu. Mbak Kasir minta naik gaji.'}],
  ['Matikan HP sampai jam 9',()=>{puasI(-1,2,-2,1);nama(-2);return'Jam 9 lewat satu detik ada telepon keempat. Masih tenang.'}]]})},
 {k:'hemat',s:'tekor',buat:()=>({t:'Om Investor turun tangan berhemat',b:`Rugi ${rgL()} bulan lalu, jadi beliau mulai berhemat sendiri. Lampu court 2 dimatikan. "Ada empat orang di dalam, tapi mereka diam saja." Mereka sedang match point.`,w:['Om Investor','Bapak Kompetitif'],s:['Hemat Rp300, lumayan','ITU MATCH POINT!'],o:[
  ['Nyalakan, ganti minumnya (Rp2 jt)',()=>{money(-2);puasI(2,5,1,2);return'Poinnya diulang. Yang tadi hampir kalah berterima kasih ke Om Investor.'}],
  ['Sebut "Padel Gelap", jual tiket (+Rp6 jt)',()=>{money(6);puasI(-5,-6,7,-2);return'Laris. Skornya tidak ada yang tahu, begitu juga letak bolanya.'}],
  ['Kasih beliau tugas menghitung handuk',()=>{puasI(1,2,2,-2);return'Hilang tiga. Beliau menyusun daftar tersangka. Kamu nomor dua.'}]]})},
 {k:'aura',s:'tekor',buat:()=>({t:'Om Investor bawa ahli energi ruangan',b:`Rugi ${rgL()} bulan lalu, dan beliau yakin sebabnya bukan jadwal kosong. "Auranya tertutup." Ahlinya menunjuk ke pojok court 1. Memang tertutup. Itu terpal.`,w:['Om Investor','Mas Udin'],s:['Auranya gelap','Itu terpal, Om'],o:[
  ['Buka terpalnya sambil hormat (Rp2 jt)',()=>{money(-2);puasI(3,3,2,1);return'Ternyata di baliknya ada 40 bola dan satu payung. Beliau menganggap auranya langsung keluar.'}],
  ['Geser meja kasir sesuai petunjuk',()=>{puasI(-2,-1,4,-2);return'Mejanya sekarang menghadap tembok. Rezekinya dari depan, Mbak Kasir menghadap ke belakang.'}],
  ['Kasih ahlinya kelas gratis',()=>{puasI(4,-3,1,-1);nama(1);return'Dia langsung daftar bulan depan. Katanya energi di court 2 cocok untuk backhand.'}]]})},
 {k:'uangsaya',s:'mewah',buat(){const u=fasI();return{t:`${u.n}, ${rp(u.c)}`,b:`Om Investor mengelilingi ${kecilI(u.n)} tiga kali sambil memegang nota. "Yang keringatan kok cuma saya?"`,w:['Om Investor','Juragan'],s:['Ini uang saya, kan?','Uang kita, Om'],o:[
  ['Beri akses gratis seumur hidup',()=>{puasI(1,-1,3,-3);if(G.invR)G.invR--;return'Beliau datang tiap hari jam 6, membawa keluarga, dan pulang waktu tutup.'}],
  ['Tempel nama beliau di pintunya (Rp3 jt)',()=>{money(-3);nama(2);puasI(1,0,3,2);return'Beliau memegang papan namanya lama sekali. Notanya dilipat, masuk saku.'}],
  ['Jelaskan dengan grafik',()=>{puasI(0,3,-2,3);nama(-1);return'22 halaman. Beliau tertidur di halaman 4, dan bangun sambil bilang setuju.'}]]}}},
 {k:'resmi',s:'mewah',buat(){const u=fasI();return{t:'Beliau mau menggunting pita',b:`Om Investor datang pakai jas untuk meresmikan ${kecilI(u.n)}. Sudah bawa gunting dan pidato enam halaman. Padahal sudah dibuka duluan, dan tidak ada pitanya.`,w:['Om Investor','Mbak Kasir'],s:['Pitanya mana?','Sudah buka, Om'],o:[
  ['Tutup sebentar, resmikan ulang (Rp3 jt)',()=>{money(-3);nama(4);puasI(1,-4,6,-1);return'Pidatonya 40 menit. Pitanya digunting dua kali, karena fotografernya telat.'}],
  ['Kasih net bekas untuk digunting',()=>{puasI(3,2,4,-1);nama(-1);return'Fotonya bagus. Net-nya ternyata yang masih dipakai.'}],
  ['Biarkan beliau pidato ke kasir',()=>{puasI(2,3,1,0);nama(-3);return'Mbak Kasir tepuk tangan sendirian, lalu menagih minumnya.'}]]}}},
 {k:'mulaisuka',s:'hampir',buat(){const s=sisaW(G);return{t:'"Saya mulai suka padel"',b:`Modal beliau tinggal ${rp(s)} lagi kembali. Mendadak Om Investor ramah. Beliau hafal nama semua karyawan, kecuali kamu.`,w:['Om Investor','Mas Udin'],s:['Udin, apa kabar?','Siapa ini?'],o:[
  ...(G.cash-s>=2*biayaTetap()?[[`Lunasi sisanya sekarang (${rp(s)})`,()=>{kasI(-s);G.pinjam.bagi=G.pinjam.inv;G.invR=0;return'Beliau menghitung dua kali, lalu memeluk ATM. Mulai sekarang bagian labanya mengecil.'}]]:[]),
  ['Ajak ikut kelas pemula (Rp1 jt)',()=>{money(-1);puasI(6,-3,3,0);return'Beliau paling rajin. Bandejanya dinamai "Balik Modal".'}],
  ['Tanya, "Nama saya siapa, Om?"',()=>{puasI(1,2,4,-2);return'"Kamu... yang di court itu." Hampir benar.'}]]}}},
 {k:'raketbaru',s:'hampir',buat:()=>({t:'Raket 7 juta, dipakai menunjuk grafik',b:`Modalnya sudah kembali ${Math.floor(G.pinjam.bagi/G.pinjam.inv*100)}%. Om Investor merayakannya dengan raket baru, dan sejauh ini raket itu baru dipakai untuk menunjuk layar proyektor.`,w:['Om Investor','Coach'],s:['Lihat garis ini naik','Itu dipukul, Om'],o:[
  ['Carikan coach sabar (Rp3 jt)',()=>{money(-3);puasI(5,1,2,1);return'Pelajaran pertama: bagian mana yang dipegang. Pelajaran kedua minggu depan.'}],
  ['Tandingkan lawan Bocil Akademi',()=>{puasI(3,5,2,-4);nama(1);return'Kalah 0-6. Beliau bertanya apakah bocilnya bisa dibeli.'}],
  ['Biarkan, memang cocok buat rapat',()=>{puasI(-2,-1,2,4);return'Sekarang semua peserta rapat membawa raket. Rapatnya jadi lebih cepat selesai.'}]]})},
 {k:'arisan',s:'kalah',buat:()=>({t:'Om Investor malu di arisan',b:`Kabar kalah dari ${G.invL.n} sampai ke arisan lebih cepat daripada ke kamu. "Yang menang itu temannya teman saya. Saya sampai tidak ambil lauk."`,w:['Om Investor','Coach'],s:['Saya ditanya terus','Saya juga, Om'],o:[
  ['Tambah latihan tim (Rp4 jt)',()=>{money(-4);puasI(1,7,1,1);return'Timnya latihan sampai malam. Om Investor menonton sambil makan lauk.'}],
  ['Bilang itu strategi jangka panjang',()=>{puasI(0,-4,4,-1);return'Beliau menyebarkannya di arisan. Sekarang tujuh orang percaya kamu kalah dengan sengaja.'}],
  ['Titipkan rendang ke arisannya (Rp1 jt)',()=>{money(-1);nama(3);puasI(0,-2,3,0);return'Topiknya langsung berganti. Resepnya sekarang lebih terkenal daripada timmu.'}]]})},
 {k:'pelatih',s:'kalah',buat:()=>({t:'"Mulai besok saya yang melatih"',b:`Setelah kalah dari ${G.invL.n}, Om Investor menonton 40 video padel dalam semalam. Pagi ini beliau datang membawa peluit, papan taktik, dan mata merah.`,w:['Om Investor','Coach'],s:['Formasi 4-3-3!','Kita cuma berdua'],o:[
  ['Kasih satu sesi, biar puas',()=>{puasI(2,-5,6,-1);return'Isinya yel-yel 45 menit dan foto bersama. Semangat naik, bolanya tidak sempat keluar.'}],
  ['Angkat jadi "Penasihat Teknis" (Rp2 jt)',()=>{money(-2);puasI(1,3,2,1);if(G.invR)G.invR--;return'Kursinya paling empuk dan paling jauh dari lapangan. Beliau menasihati lewat peluit.'}],
  ['Sita peluitnya',()=>{puasI(1,4,-2,2);nama(-1);return'Beliau punya cadangan. Dua.'}]]})}];
// dipanggil dari event(): true kalau beliau datang. Cerita yang sama libur setahun, dan sebab yang terakhir dihindari kalau ada sebab lain
function tamuInv(){if(G.pst||G.month<3||!G.invT||!(G.pinjam&&G.pinjam.inv)||sultanK()||G.month-G.invK<TMI.jeda)return false;
 const S=G.invS=(G.invS||[]).filter(x=>G.month-x.m<TMI.ulang),ada=TAMUI.filter(x=>!S.some(y=>y.k===x.k)&&SEBAB[x.s].ya()&&(!x.when||x.when())),sg=ada.filter(x=>SEBAB[x.s].sg);
 if(!ada.length||!sg.length&&Math.random()>TMI.biasa)return false;const L=sg.length?sg:ada,akhir=S.length?TAMUI.find(x=>x.k===S.at(-1).k).s:'',lain=L.filter(x=>x.s!==akhir),x=pilihP(lain.length?lain:L,x=>'i:'+x.k),d=x.buat();catatP('i:'+x.k);
 S.push({k:x.k,m:G.month});G.invK=G.month;ukur('investor',{aksi:'tamu',sebab:x.s,cerita:x.k});ask(d.t,d.b,d.o.map(([l,f])=>[l.replace(/(Rp[\d.,]+) jt/,'$1\u00a0jt'),f]),{w:d.w,s:d.s});return true}
