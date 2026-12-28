// ---------- drama gelombang keempat, semuanya dari masukan pemilik game: coach dan murid, pencari sultan, cedera, EO bingung, ibu ambisius, kejutan ulang tahun, pemburu hadiah
// v:3 = paling baru, didahulukan pilihDrama. Empat drama punya lanjutan lewat e (muncul bulan berikutnya)
STAF.push(
 {n:'Mbak Privat',h:'long',hc:'#2b1a14',sk:'#dba377',baju:'#d9487d'},{n:'Pak Suami',h:'short',hc:'#3a3a3a',sk:'#c98d5e',baju:'#7a6a4f'},
 {n:'Mbak Glamor',h:'long',hc:'#b8742a',sk:'#e6b48a',baju:'#7a35b5',kaca:1,alat:'tas'},{n:'Om Sultan',h:'bald',hc:'#2b2b2b',sk:'#cf9768',baju:'#f3ead2',kaca:1},
 {n:'Mas EO',h:'short',hc:'#14213d',sk:'#cf9768',baju:'#14213d',alat:'toa'},{n:'Ibu Ambi',h:'hijab',hc:'#0f766e',sk:'#c98d5e',baju:'#ff7a1a',alat:'nota'},{n:'Calon Kiper',h:'short',hc:'#2a1c14',sk:'#cf9768',baju:'#2fbf78',alat:'bola'},
 {n:'Pemburu Hadiah',h:'cap',hc:'#7a4a2b',sk:'#b97a4b',baju:'#7a4a2b',kaca:1,alat:'uang'},{n:'Panitia Kue',h:'hijab',hc:'#d9487d',sk:'#dba377',baju:'#ffc91f',alat:'kue'});
T_AWAL.push('eobingung','bounty');
{const awal=DRAMA.length,les=()=>!!jalan('academy'),murid=n=>{if(les())G.murid=lim(G.murid+n,0,16*G.courts)};DRAMA.push(
 // ----- coach dan murid
 {k:'coachmurid',v:3,when:les,n:'coach dan muridnya',fx:'hati',t:'Les privat enam kali seminggu',w:['Coach','Mbak Privat'],s:['Besok latihan lagi?','Libur juga bisa, Coach'],b:'Sudah tiga bulan, servisnya belum pernah masuk, dan pulangnya tidak pernah keringatan. Suaminya curiga, lalu bertanya ke kasir, "Jangan-jangan lapangannya ber-AC?"',km:['Coach sekarang mengajar semua murid. Termasuk saya, akhirnya.','Saya les seminggu sekali, pulang basah kuyup. Ternyata lapangannya tidak ber-AC.'],o:[
  {l:'Ajak suaminya ikut les',c:-1,p:[3,2,7,2],e:'suamiles',h:'Suaminya datang hari Sabtu. Coach mendadak mengajar dari seberang net, lalu dari seberang parkiran.'},
  {l:'Les privat pindah ke court depan kasir',p:[4,2,-4,5],h:'Empat sisi kaca, persis di depan Mbak Kasir. Les berkurang jadi seminggu sekali, dan servisnya langsung masuk.'},
  {l:'Ganti coach-nya',c:-5,f:()=>murid(-2),p:[2,4,-2,4],h:'Coach penggantinya galak dan sudah punya cucu. Sekarang semua murid pulang keringatan.'},
  {l:'Pura-pura tidak lihat',c:3,f:()=>nama(-4),p:[-6,-2,6,-7],h:'Satu court tahu, satu grup tahu, satu kelurahan tahu. Yang belum tahu cuma suaminya, dan dia baru beli raket.'}]},
 {k:'suamiles',x:1,n:'suami yang ikut les',t:'Suaminya kini partner tetap coach',w:['Coach','Pak Suami','Mbak Privat'],s:['Bandejanya cakep, Bro!','Aku di sini, lho'],b:'Niatnya mengawasi. Sekarang dia dan coach main berdua tiap malam, punya salam khusus dan kaus kembar. Istrinya ke kasir, minta jadwal suaminya dicetak.',km:['Mereka bertiga sekarang akur. Skornya yang tidak.','Suami saya pulang jam 11, ngakunya latihan. Ternyata benar.'],o:[
  {l:'Daftarkan suaminya dan coach ke liga',c:-2,p:[1,7,4,-2],h:'Menang tiga kali berturut-turut. Istrinya jadi suporter, dan bingung harus meneriakkan nama siapa.'},
  {l:'Jadwalkan suami istri main berdua',c:-1,p:[5,-3,6,3],h:'Set pertama kaku. Di set kedua mereka kompak lagi, sama-sama menyalahkan coach.'},
  {l:'Tagih les untuk bertiga',c:6,p:[-3,1,-5,-2],h:'Mereka bayar tanpa protes. Salam khususnya sekarang untuk tiga orang.'}]},
 // ----- pencari sultan
 {k:'anicari',v:3,n:'pencari sultan',t:'Member baru, belum pernah pegang raket',w:['Mbak Glamor','Om Sultan'],s:['Om sendirian aja?','Saya nunggu istri'],b:'Matanya tidak pernah ke bola, tapi ke bapak-bapak di lapangan sebelah. Mereka mendadak main sambil menahan perut.',km:['Sekarang yang dipamerkan backhand, bukan kunci mobil.','Suami saya pamit padel pakai parfum. Saya ikut.'],o:[
  {l:'Ajak dia main beneran',c:-1,p:[5,5,-2,3],h:'Ternyata jago. Omnya kalah 0-6, dan sekarang omnya yang minta ditraktir.'},
  {l:'Tutup parkiran VIP pakai tirai',c:-3,p:[1,2,-4,6],h:'Mobil mewah tidak kelihatan lagi. Seminggu kemudian dia sudah hafal harga sepatu.'},
  {l:'Bikin sesi kenalan resmi',c:4,p:[-2,-4,8,-4],h:'Di kolom status, 19 orang menulis "rumit". Formulirnya difoto. Malam itu banyak yang tidur di sofa.'},
  {l:'Biarkan, kopi mahal jadi laku',c:6,f:()=>nama(-4),p:[-5,-3,4,-7],e:'sultanpalsu',h:'Om-om memesan kopi termahal sambil menahan perut. Istri-istri mulai memesan meja sebelahnya.'}]},
 {k:'sultanpalsu',x:1,n:'sultan yang ternyata palsu',t:'Sultannya ternyata sewa mobil',w:['Mbak Glamor','Om Sultan'],s:['Itu mobil RENTAL?','Per jam, sih'],b:'Mobilnya sewaan, jamnya pinjaman, dan court-nya belum dibayar dua bulan. Mbak Glamor datang ke kasir membawa rincian kerugian waktu, tiga bulan, lengkap dengan bensin.',km:['Sekarang bayar court tepat waktu. Penagihnya terlalu teliti.','Yang mobilnya paling mahal ternyata paling lama bayarnya.'],o:[
  {l:'Rekrut dia jadi bagian penagihan',c:5,p:[-3,3,-5,2],h:'Seminggu semua tunggakan lunas. Dia satu-satunya yang tahu siapa yang benar-benar punya uang.'},
  {l:'Kasih mereka voucher main berdua',c:-1,p:[3,-2,7,-1],h:'Dua orang yang sama-sama pura-pura kaya akhirnya cocok. Mereka patungan satu es teh.'},
  {l:'Tagih sultannya sampai lunas',c:3,p:[1,4,-3,3],h:'Dicicil enam kali. Kacamata hitamnya sekarang dipakai untuk masuk lewat pintu belakang.'}]},
 // ----- cedera
 {k:'tenniselbow',v:3,n:'siku yang mogok',t:'Main 3 kali, ke fisionya 6 kali',w:['Bapak Kompetitif','Mbak Kasir'],s:['Ini cuma pegal','Gelasnya jatuh lagi, Pak'],b:'Semua bola dia pukul asal kencang, sampai kena tennis elbow. Dia tersinggung dengan namanya, karena merasa main padel. Angkat gelas sudah tidak kuat.',km:['Siku saya sembuh. Skornya yang masih sakit.','Dipijat, diperban, disuruh libur. Yang terakhir paling sakit.'],o:[
  {l:()=>G.up.fisio?'Antar ke fisioterapi kita':'Panggilkan fisioterapis',c:-2,p:()=>G.up.fisio?[4,6,2,5]:[3,3,1,3],h:()=>G.up.fisio?'Fisionya bilang istirahat dua minggu. Dia menawar jadi dua hari, lalu dua jam.':'Fisionya datang besok lusa. Untung kasir punya es batu. Kalau ada fisioterapi sendiri, dia tidak perlu menunggu.'},
  {l:'Suruh coaching dulu',c:-3,p:[6,4,-1,3],h:'Ternyata selama ini dia memegang raket seperti memegang palu. Kata coach, "Makanya, coaching dulu, Pak."'},
  {l:'Larang main seminggu',p:[2,-7,1,5],h:'Hari kedua dia ketahuan main pakai tangan kiri. Yang bikin kesal, dia menang.'},
  {l:'Jual pelindung siku warna-warni',c:5,p:[-2,-3,5,-4],h:'Laku 40 biji. Yang sikunya sehat ikut pakai, biar kelihatan atlet.'}]},
 {k:'keseleo',v:3,n:'keseleo di menit keempat',t:'Katanya olahragawan sejati',w:['Founder Startup','Anak Kos'],s:['Saya hafal semua liga!','Hafal di depan TV'],b:'Menit keempat, pergelangan kakinya memilih arah lain. Setelah ditanya, ternyata dia penonton liga Eropa sejati, di depan TV, sambil ngemil.',km:['Pemanasannya lebih lama dari mainnya. Kaki saya setuju.','Saya jatuh, videonya naik. Kaki bengkak, pengikut juga.'],o:[
  {l:'Es batu dan antar pulang',c:-1,p:[6,-2,3,4],h:'Dia pulang pincang sambil booking untuk bulan depan. Semangatnya tidak ikut keseleo.'},
  {l:'Wajib pemanasan 10 menit',p:[5,-5,-2,5],h:'Satu gedung peregangan dipimpin Mas Udin. Bapak Kompetitif mencatatnya sebagai jam yang hilang.'},
  {l:'Buka kelas "Baru Gerak Lagi"',c:-4,f:()=>{G.member+=4;murid(3)},p:[8,-3,4,2],h:'Penuh dalam sehari. Minggu pertama belajar jalan. Minggu kedua belajar jalan ke arah bola. +4 member.'},
  {l:'Unggah video jatuhnya',f:()=>nama(5),p:[-7,1,6,-6],h:'Ditonton 300 ribu kali. Komentar teratas dari dokternya: "Kan sudah saya bilang."'}]},
 // ----- ibu ambisius
 {k:'ibuambi',v:3,when:les,n:'ibu yang terlalu semangat',t:'Ibunya mau juara, anaknya mau jadi kiper',w:['Ibu Ambi','Calon Kiper'],s:['Fokus, Nak! FOKUS!','Ma, itu GOL!'],b:'Lesnya lima kali seminggu, semua dipilih ibunya. Tiap bola padel datang, anaknya menangkap pakai dua tangan, lalu berguling.',km:['Anak saya boleh pilih sendiri. Dia pilih tidur siang.','Anak saya ikut les tujuh kali seminggu. Yang capek saya, yang nonton.'],o:[
  {l:'Biar anaknya yang memilih',f:()=>murid(-1),p:[7,-2,4,2],h:'Anaknya pamit ke lapangan bola sambil lari. Itu pertama kalinya coach melihat dia lari.'},
  {l:'Suruh ibunya coba ikut kelas',c:-1,f:()=>murid(1),p:[4,1,6,-2],e:'ibujuara',h:'Baru 10 menit ibunya minta istirahat. Dari pinggir court terdengar suara anaknya, "Fokus, Ma! FOKUS!"'},
  {l:'Tambah les jadi tujuh kali',c:6,p:[-8,2,-6,-2],h:'Ibunya puas. Anaknya hafal semua jadwal, kecuali jadwal tidur.'},
  {l:'Bikin jam bebas, boleh kaki',c:-1,p:[6,-8,6,1],h:'Anak-anak main sepak bola pakai bola padel. Gawangnya tas raket Ibu Ambi.'}]},
 {k:'ibujuara',x:1,n:'ibu yang jadi juara',t:'Ibunya juara, anaknya masuk SSB',w:['Ibu Ambi','Calon Kiper'],s:['Mama menang, Nak!','Aku kiper utama, Ma!'],b:'Sejak ikut kelas, ibunya latihan paling rajin dan minggu ini juara kelas pemula. Anaknya diterima di sekolah sepak bola. Sekarang yang jadi masalah: siapa mengantar siapa.',km:['Ibunya di court, anaknya di gawang. Bapaknya jadi sopir.','Saya kalah dari ibu-ibu yang buru-buru mau jemput anak di SSB.'],o:[
  {l:'Buka kelas khusus orang tua',c:-2,f:()=>murid(4),p:[8,-2,5,2],h:'Yang daftar 14 orang tua. Anak-anaknya duduk di pinggir, membawa bekal dan ekspektasi.'},
  {l:'Pajang foto mereka berdua',c:-1,f:()=>nama(4),p:[4,-1,6,2],h:'Satu pegang raket, satu pegang bola. Tulisannya: "Dua-duanya pilihan sendiri."'},
  {l:'Tantang ibu-ibu klub sebelah',f:()=>nama(3),p:[-2,8,3,-3],h:'Menang 6-3. Anaknya minta bonus kemenangan: sarung tangan kiper baru.'}]},
 // ----- ulang tahun
 {k:'kejutan',v:3,n:'kejutan ulang tahun',fx:'pesta',t:'SURPRISE! Salah orang',w:['Panitia Kue','Bapak Kompetitif'],s:['SELAMAT ULTAAAH!','Kok kalian tahu?'],b:'Lampu dimatikan, 30 orang jongkok di court 2 sambil pegang kue. Pintu terbuka, semua berteriak. Yang masuk bapak-bapak booking jam 8. Sekarang dia menangis terharu.',km:['Bukan ulang tahun saya, tapi dapat kue. Bintang lima.','Balon masuk court saya. Dihitung in.'],o:[
  {l:'Rayakan dua-duanya',c:-2,p:[4,-4,9,3],h:'Kuenya dibagi dua. Yang ulang tahun asli datang belakangan, dan disuruh antre.'},
  {l:'Jual paket ulang tahun di court',c:7,p:[1,-7,6,-4],h:'Laku lima paket. Balonnya ikut main, dan dua kali menang poin.'},
  {l:'Jam 8 ya jam 8, lampu nyala',p:[-1,6,-7,6],h:'Tiup lilin, potong kue, dan pidato selesai dalam 40 detik. Rekor gedung.'},
  {l:'Kue boleh, asal tidak dilempar',p:[3,1,-2,2],h:'Semua tertib. Krimnya dioleskan ke muka pakai sendok, pelan-pelan, sambil antre.'}]},
 // ----- turnamen
 {k:'eobingung',tr:1,n:'EO yang belum paham padel',t:'Panitianya baru cari arti "deuce"',w:['Mas EO','Mantan Tenis'],s:['Yang kalah dapat encore?','Yang kalah pulang, Mas'],b:'Biasanya dia mengurus konser. Sekarang 64 pasang dijadwalkan di dua court, selesai jam 5 sore. Menurut dia, round robin itu Robin yang muter-muter.',km:['EO-nya belajar cepat. Robin-nya sudah berhenti muter.','Semifinal saya jam 2 pagi. Lawannya mimpi.'],o:[
  {l:'Pindahkan bagannya ke turnamenpadel.com',c:-2,p:[2,6,-1,4],h:'Bagannya rapi, urutan mainnya jelas. Baru kelihatan 64 pasang tidak akan muat, jadi acaranya dibagi dua hari.'},
  {l:'Kamu urus pertandingan, dia urus panggung',c:-4,p:[4,4,5,2],h:'Pertandingannya lancar. Panggungnya punya asap dan lampu sorot, jadi ada dua servis yang hilang.'},
  {l:'Tiap match cukup satu game',p:[-2,-9,4,3],h:'Selesai jam 5 tepat. Finalnya empat menit, sudah termasuk salaman.'},
  {l:'Lanjut sampai pagi, kopi laku',c:5,f:()=>warga(8),p:[-5,-2,3,-9],h:'Semifinal mulai jam 2 pagi. Peserta termuda sudah dijemput, peserta tertua sudah jalan pagi.'}]},
 {k:'bounty',tr:1,n:'pemburu hadiah',t:'Pemburu hadiah turun dari bus malam',w:['Pemburu Hadiah','Anak Kos'],s:['Hadiahnya tunai?','Saya daftar demi kaus'],b:'Minggu lalu dia menang di kota sebelah. Brosurmu cuma dia baca bagian hadiahnya. Di tasnya ada tiga piala yang belum sempat dibawa pulang.',km:['Pemburunya masuk kelas atas. Kami yang biasa bisa bernapas.','Juaranya datang naik bus, pulang bawa uang pendaftaran saya.'],o:[
  {l:()=>G.papan?'Cek levelnya di Trekkr':'Masukkan ke kelas tertinggi',c:-1,p:()=>G.papan?[6,5,-1,3]:[4,2,-2,1],h:()=>G.papan?'Levelnya pas di kelas atas. Lawannya sesama pemburu, dan mereka sudah saling hafal nomor rekening.':'Dia protes, katanya masih pemula. Tiga piala di tasnya ikut berbunyi.'},
  {l:'Ganti hadiahnya jadi voucher',c:4,p:[4,-8,2,1],h:'Dia membaca brosur barunya selama dua detik, lalu naik bus berikutnya.'},
  {l:'Jadikan bintang tamu',c:-4,f:()=>nama(5),p:[2,6,6,-2],h:'Orang datang untuk melihat dia kalah. Dia menang, lalu menagih uang transpor.'},
  {l:'Silakan, yang penting bayar',c:3,p:[-8,-4,2,-4],e:'grupbounty',h:'Dia juara sebelum makan siang. Di foto podium dia tersenyum ke amplopnya, bukan ke kamera.'}]},
 {k:'grupbounty',x:1,n:'rombongan pemburu hadiah',t:'Satu minibus pemburu hadiah datang',w:['Pemburu Hadiah','Mbak Kasir'],s:['Rombongan 14, Mbak','Beginner semua, Mas?'],b:'Tempatmu disebar di grup "Info Hadiah", anggotanya 52 orang. Catatannya: "Lawan ramah, kopi enak, panitia percaya apa saja."',km:['Syaratnya jelas sekarang. Yang datang benar-benar mau main.','Finalnya sesama rombongan. Mereka suit di parkiran.'],o:[
  {l:()=>G.papan?'Wajib punya riwayat match di Trekkr':'Wajib tulis riwayat turnamen',c:-1,p:()=>G.papan?[6,5,-3,3]:[3,3,-3,1],h:'Sepuluh orang batal ikut. Empat sisanya mendadak ingat pernah juara.'},
  {l:'Buat turnamen khusus pemburu',c:8,f:()=>nama(3),p:[-4,8,3,-5],h:'Semua finalis sudah pernah saling mengalahkan. Hadiahnya berputar di minibus yang sama.'},
  {l:'Umumkan hadiahnya sarung bantal',p:[2,-7,6,1],h:'Minibusnya putar balik di lampu merah. Peserta lokal malah bertambah, ternyata banyak yang butuh sarung bantal.'}]});
for(const d of DRAMA.slice(awal)){NAMA['d_'+d.k]='urusan '+d.n;KOMEN['d_'+d.k]=d.km}}
// barang bawaan tokoh baru
function alat6(c,k,u,sw){c.rotate(.1+sw*.12);c.strokeStyle='#14213d';c.lineWidth=.22*u;const bulat=(x,y,r,w)=>{c.fillStyle=w;c.beginPath();c.arc(x*u,y*u,r*u,0,7);c.fill()};
 if(k==='tas'){c.beginPath();c.arc(0,.5*u,.9*u,Math.PI,0);c.stroke();c.fillStyle='#e3222b';c.beginPath();c.moveTo(-1.2*u,.4*u);c.lineTo(1.2*u,.4*u);c.lineTo(1.5*u,2.4*u);c.lineTo(-1.5*u,2.4*u);c.closePath();c.fill();c.stroke();bulat(0,1.1,.3,'#ffc91f')}
 if(k==='bola'){bulat(.2,-.9,1.45,'#fff');c.beginPath();c.arc(.2*u,-.9*u,1.45*u,0,7);c.stroke();bulat(.2,-.9,.52,'#14213d');for(let i=0;i<5;i++)bulat(.2+Math.cos(i*1.257-1.57)*1.12,-.9+Math.sin(i*1.257-1.57)*1.12,.27,'#14213d')}
 if(k==='uang'){c.fillStyle='#d8a75e';c.beginPath();c.moveTo(-.5*u,-1.9*u);c.lineTo(.7*u,-1.9*u);c.quadraticCurveTo(2.2*u,.2*u,1.6*u,1.1*u);c.lineTo(-1.4*u,1.1*u);c.quadraticCurveTo(-2*u,.2*u,-.5*u,-1.9*u);c.fill();c.stroke();c.fillStyle='#14213d';c.font=`800 ${1.5*u}px Lexend,sans-serif`;c.textAlign='center';c.fillText('Rp',.1*u,.5*u)}
 if(k==='kue'){c.fillStyle='#fff';c.beginPath();c.rect(-1.7*u,-.9*u,3.4*u,1.5*u);c.fill();c.stroke();c.fillStyle='#ff8fb0';c.fillRect(-1.6*u,-.85*u,3.2*u,.6*u);for(const x of[-.9,0,.9]){c.fillStyle='#1667c7';c.fillRect((x-.12)*u,-1.8*u,.24*u,.9*u);bulat(x,-2.05,.24,'#ffc91f')}}}
// hati melayang (coach dan murid) dan kertas warna-warni (kejutan ulang tahun)
function hatiF(c,w,h,t){for(let i=0;i<6;i++){const f=(t*.22+i/6)%1,x=w*.5+Math.sin(f*5+i*2)*w*.07,y=h*.8-f*h*.5,s=4+(i%3)*1.6;c.globalAlpha=f<.85?1:(1-f)/.15;c.fillStyle='#ff4f7a';c.beginPath();c.moveTo(x,y+s);c.bezierCurveTo(x-s*1.7,y-s*.2,x-s*.8,y-s*1.4,x,y-s*.4);c.bezierCurveTo(x+s*.8,y-s*1.4,x+s*1.7,y-s*.2,x,y+s);c.fill()}c.globalAlpha=1}
function kertasF(c,w,h,t){for(let i=0;i<34;i++){const x=(i*47.3+Math.sin(t*2+i)*7)%w,y=(i*29.7+t*(26+i%5*7))%(h+12)-6;c.save();c.translate(x,y);c.rotate(t*2+i);c.fillStyle=['#e3222b','#ffc91f','#2fbf78','#1667c7','#ff8fb0'][i%5];c.fillRect(-2.6,-1.4,5.2,2.8);c.restore()}}
