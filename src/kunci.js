// ---------- empat kunci loyalitas: latihan, peringkat, ukur kemampuan, pembuktian. Saling menguatkan, lalu berputar lagi
// b: bobot terhadap loyalitas, a: alasan pemain balik, m: kalimat saat kuncinya belum menyala
const KUNCI={
 academy:{n:'Academy',a:'Isi jam sepi',b:.2,m:'Pagi dan siang biasanya kosong. Padel academy mengisinya dengan murid rutin.'},
 papan:{n:'Leaderboard',a:'Kejar peringkat',b:.22,m:'Pemain belum punya alasan buat balik minggu depan. Trekkr Leaderboard bikin mereka mengejar peringkat.'},
 regular:{n:'Liga Trekkr',a:'Ukur kemampuan',b:.25,m:'Pemain tidak tahu kemampuannya naik atau tidak. Liga Trekkr mengukurnya tiap minggu.'},
 turnamen:{n:'Turnamen',a:'Pembuktian',b:.24,m:'Pemainmu sudah latihan dan diukur, tapi belum dibuktikan. Saatnya bikin turnamen.'}};
const KK=Object.keys(KUNCI),IURAN=.42; // iuran: juta per murid per bulan
// seberapa menyala tiap kunci, 0 sampai 1
const nyala={
 academy:()=>jalan('academy')?lim(.45+G.murid/(9*G.courts)*.55,0,1):0,
 papan:()=>G.papan?(jalan('regular')||G.month-G.turM<=2?1:.6):0, // peringkat yang tidak bergerak cepat membosankan
 regular:()=>jalan('regular')||mode==='play'&&G.progB.regular?1:0,
 turnamen:()=>acara()?1:lim(1-(G.month-G.turM-1)/4,0,1)}; // gaungnya bertahan beberapa bulan
const targetLoyal=()=>(.12+KK.reduce((s,k)=>s+KUNCI[k].b*nyala[k](),0))*lim(rataPuas()/65,.5,1.05);
const loyalG=()=>G.loyal==null?(G.loyal=lim(targetLoyal(),0,1)):G.loyal;
const geserLoyal=()=>{G.loyal=lim(loyalG()+(targetLoyal()-loyalG())*.3,0,1)};
// court yang diisi kelas di jam sepi
const isiKelas=()=>.35+G.murid/20;
const pesertaT=(m,f)=>Math.round(lim((8+m/9+f/9)*(.75+.6*loyalG()),8,32));
// kunci yang saling membantu: lulusan academy tidak takut liga, turnamen per level tidak menakuti pemula
function rasaP(k){const r=RASA[k],a=jalan('academy')||(G.progB||{}).academy||G.siap.includes('academy'),p=G.papan||G.siap.includes('papan');if(!r)return r;
 return k==='regular'&&a?[3,...r.slice(1)]:k==='turnamen'&&p?[a?4:0,...r.slice(1)]:r}
const PROGRES=[5,5,1,4],MENTOK=[-3,-9,-1,-5];
const ukurPuas=i=>{const l=(G.progB||{}).regular,p=G.papan;return l&&p?['progres',PROGRES[i]]:!l&&!p&&G.month>4?['mentok',MENTOK[i]]:['progres',0]};
Object.assign(NAMA,{progres:'kemampuannya kelihatan naik',mentok:'tidak tahu naik level atau tidak'});
Object.assign(KOMEN,{progres:['ELO saya naik 12. Istri belum terkesan, tapi saya iya.',''],mentok:['','Main tiap minggu, tapi saya naik level apa naik berat badan?']});
// di laporan, program yang jalan bulan itu tetap dihitung menyala walau sudah selesai
const aktifK=(k,L=[])=>nyala[k]()>=.2||L.includes(k)||k==='turnamen'&&L.includes('sirnas')||mode!=='plan'&&!!(G.progB||{})[k];
const kunciMati=L=>KK.find(k=>terbuka(k)&&!aktifK(k,L));
function saranKunci(L){const k=kunciMati(L),z=KK.find(x=>!terbuka(x));return k?KUNCI[k].m:z?`Kunci berikutnya, ${KUNCI[z].n}, terbuka di level ${FITUR[z]}.`:'Empat kunci menyala. Yang kalah turnamen balik latihan, lalu mengejar peringkat lagi.'}
// kartu loyalitas; pilih: program yang sedang dicentang di layar Rencana
function kartuKunci(pilih=[],hasil,nanti){if(G.pst)return'';const v=Math.round(loyalG()*100),u=nanti==null?v:Math.round(nanti*100);
 return`<div class="ku"><h3><span>Loyalitas pemain</span><b>${v}%${u!==v?` jadi ±${u}%`:''}</b></h3><div class="ub"><i style="width:${v}%;background:${v<35?'var(--red)':v<60?'var(--yel)':'#2fbf78'}"></i></div><div class="tp"><span><b>${v}%</b> punya tujuan</span><span><b>${100-v}%</b> cuma penyewa</span></div><div class="k4">${KK.map(k=>{return`<div class="${aktifK(k,pilih)?'on':''}" style="--c:${PROG[k].col}"><b>${KUNCI[k].n}</b><span>${terbuka(k)?hasil&&hasil[k]||KUNCI[k].a:'Level '+FITUR[k]}</span></div>`}).join('')}</div><p>${saranKunci(pilih)}</p>${mode==='plan'?tungguKisah(pilih):''}</div>`}
// apa yang dihasilkan tiap kunci bulan ini, untuk laporan
function hasilKunci(){const L=R.log,t=L.tag;return{academy:t.academy?`±${Math.round(t.academy)} sesi kelas`:'',papan:G.papan?`${Math.round(L.setia*100)}% member balik`:'',regular:L.naik?`${L.naik} pemain naik level`:'',turnamen:L.pasang?`${L.pasang} pasangan`:''}}
// tiap minggu liga berjalan, sebagian pemain naik level
function naikLevel(){if(!jalan('regular'))return;const n=Math.round(G.member*rnd(.02,.05)+(jalan('academy')?G.murid*.08:0));R.log.naik+=n;if(jalan('academy'))G.member+=G.murid*.03}
const BISIK={
 academy:['Jam 10 pagi biasanya cuma ada cicak. Kini ada kelas, cicaknya ikut pemanasan.','Kelas siang penuh. Coach teriak "bandeja", satu murid jawab "makasih, sudah makan".','Murid academy pulang jam 2 siang. Dulu jam segitu yang main cuma angin.'],
 papan:['Ada yang turun satu peringkat. Dia booking tiga kali minggu ini.','Bapak Kompetitif lewat depan leaderboard. Katanya cuma mau ke toilet. Sudah lima kali.','Selisih 4 poin dengan peringkat di atasnya. Istrinya diberi tahu ada "lembur".'],
 regular:['Pekan liga selesai. Ada yang naik level, langsung ganti bio Instagram.','Liga bilang ELO-nya turun 9. Dia minta dihitung ulang, pakai jari.','Lawan selevel, skor 7-6. Dua-duanya merasa yang lebih jago.'],
 turnamen:['Yang bulan lalu kalah turnamen sudah latihan lagi. Fotonya lawannya ditempel di raket.','Piala turnamen masih dibahas di grup WA. Terutama oleh yang tidak dapat.'],
 kosong:['Siang ini court kosong. Mas Udin main lawan tembok, dan kalah.','"Saya jago lho di sini." Buktinya? "Ya, perasaan saya."']};
function bisikKunci(){if(G.pst)return;const L=KK.filter(k=>nyala[k]()>.2),k=L.length<2&&Math.random()<.5?'kosong':one(L);if(k)say(one(BISIK[k]))}
// yang kalah turnamen mencari tempat latihan
function dendam(ps){G.buzz=(G.buzz||0)+.012*ps;if(jalan('academy')){const n=Math.round(ps*.3);G.murid=lim(G.murid+n,0,16*G.courts);return`${n} peserta yang kalah langsung daftar Padel academy. Balas dendamnya dijadwalkan.`}return'Yang kalah bertanya, "Di sini ada kelas nggak?" Belum ada. Mereka latihan di tempat sebelah.'}
// ---------- drama di sekitar empat kunci: lucu dulu, pelajarannya menyusul
DRAMA.push(
 {k:'cicak',j:1,n:'court siang kosong',when:()=>!jalan('academy'),t:'Jam 11 siang, cuma ada cicak',w:['Anak Kos','Pasutri'],s:['Kok sepi?','Enak, bebas foto'],b:'Malam orang rebutan court. Siang begini Mas Udin main lawan tembok, dan temboknya unggul 6-2.',km:['Siang-siang ada kelas coba. Saya datang, saya meleset.','Siang di sini sepinya seperti hati saya.'],o:[
  {l:'Buka kelas coba gratis',c:-3,f:()=>{G.member+=3},p:[8,-1,2,0],h:'14 orang datang, sembilan tanya, "Yang rutin kapan, Kak?" Jam sepi ternyata cuma kurang guru. Itu gunanya Padel academy.'},
  {l:'Sewakan buat senam ibu-ibu',c:3,p:[1,-6,6,-2],h:'Laku. Tapi ada yang senam pakai raket tamu, dan net-nya jadi jemuran handuk.'},
  {l:'Biarkan Mas Udin latihan',p:[-1,3,-2,-1],h:'Sorenya skor jadi 6-3. Temboknya mulai diperhitungkan.'}]},
 {k:'wisuda',j:1,n:'wisuda academy',when:()=>jalan('academy'),t:'Murid academy minta wisuda',w:['Bocil Akademi','Pasutri'],s:['Aku lulus!','Tolong fotoin'],b:'Ada toga, ada pidato, ada yang menangis karena servisnya akhirnya masuk. Pertanyaan mereka cuma satu: "Habis ini ngapain?"',km:['Lulus kelas, langsung ada tantangan berikutnya.','Lulus academy, terus disuruh pulang. Hampa.'],o:[
  {l:()=>jalan('regular')?'Masukkan ke Liga Trekkr':'Janjikan liga bulan depan',p:()=>jalan('regular')?[9,3,1,2]:[3,-3,0,1],f:()=>{if(jalan('regular'))G.member+=6},h:()=>jalan('regular')?'Pekan pertama kalah, pekan kedua ELO-nya naik 14. Sekarang dia tahu latihannya ada hasilnya. +6 member.':'Mereka mencatat janjimu, lengkap dengan tanggal. Tanpa liga, tidak ada yang tahu mereka naik level atau cuma naik percaya diri.'},
  {l:'Jual paket foto wisuda',c:4,p:[-3,-2,5,0],h:'Laku keras. Satu orang belum pernah ikut kelas, tapi fotonya paling bagus.'},
  {l:'Tes akhir: lawan Bapak Kompetitif',p:[-4,7,3,1],h:'Muridnya kalah tipis. Bapak Kompetitif menang, tapi duduknya 40 menit.'}]},
 {k:'kilat',j:1,n:'mau jago seminggu',t:'"Coach, bisa jago seminggu?"',w:['Founder Startup','Tim HRD'],s:['Ada jalur cepat?','Budget ada'],b:'Dia mau ikut turnamen hari Minggu. Hari ini Selasa, dan dia baru tahu bolanya boleh memantul ke kaca.',km:['Dikasih tahu jujur, malah semangat latihan.','Dijanjikan jago seminggu. Sekarang minggu kelima.'],o:[
  {l:'Latihan dulu, ukur di liga, baru turnamen',p:[6,4,-2,-4],h:'Dia menulisnya di papan: "Roadmap Q1". Tapi minggu depannya dia benar-benar datang lagi.'},
  {l:'Jual kelas privat "Kilat"',c:6,p:[-4,-5,1,6],h:'Hari Minggu dia kalah 6-0, tapi pose siap terimanya sudah sangat jago.'},
  {l:'Pinjamkan kaus tim juara',c:-1,p:[1,-3,6,4],h:'Lawannya sempat takut selama satu servis.'}]},
 {k:'subuh',j:1,n:'pengejar peringkat',when:()=>G.papan,t:'Turun satu peringkat, datang jam 05.58',w:['Bapak Kompetitif','Anak SCBD'],s:['Buka gerbangnya!','Itu saya yang salip'],b:'Semalam dia disalip satu tingkat di leaderboard. Pagi ini dia sudah di gerbang, bawa bekal dan dendam.',km:['Peringkat saya balik lagi. Tidur saya belum.','Cuma mau main santai, malah diajak rebutan peringkat.'],o:[
  {l:'Buka lebih pagi khusus pengejar',c:-2,p:[-2,8,-1,5],h:'Besoknya yang datang sembilan orang. Semuanya mengaku "kebetulan bangun".'},
  {l:'Kabari lawan yang menyalip',f:()=>nama(3),p:[1,6,4,-4],h:'Lawannya datang 20 menit kemudian, masih pakai sarung. Begini cara satu papan bikin orang balik terus.'},
  {l:'Suruh pulang, tidur dulu',p:[4,-7,1,2],h:'Dia tidur di mobil, menghadap gerbang.'}]},
 {k:'caleg',j:1,n:'kampanye peringkat 1',when:()=>G.papan,t:'Baliho "Menuju Nomor 1"',w:['Selebgram','Mantan Tenis'],s:['Mohon doa restu','Peringkatmu 41'],b:'Dia pasang baliho di parkiran: "Bekerja untuk Backhand Rakyat". Di Trekkr Leaderboard dia peringkat 41 dari 43.',km:['Balihonya turun, peringkatnya naik. Adil.','Tiap parkir saya ditatap baliho.'],o:[
  {l:'Tantang naik 10 peringkat dulu',p:[2,7,-2,3],h:'Dia main tiap hari. Sebulan kemudian peringkat 38, dan balihonya diganti: "Terbukti Naik".'},
  {l:'Tarik pajak baliho',c:4,p:[-1,-2,3,-5],h:'Lunas. Besoknya ada tiga baliho baru, dan satu janji makan siang gratis.'},
  {l:'Pasang foto semua member',c:-3,p:[6,-4,8,1],h:'Parkiranmu sekarang mirip musim pemilu. Semua orang mencari fotonya sendiri.'}]},
 {k:'nomorsatu',j:1,n:'semua mengaku nomor satu',when:()=>!G.papan,t:'14 orang mengaku paling jago',w:['Bapak Kompetitif','Founder Startup'],s:['Saya nomor 1','Versi siapa?'],b:'Dua di antaranya belum pernah menang. Satu lagi baru daftar tadi pagi.',km:['Akhirnya ada catatan. Ternyata saya nomor sembilan.','Di sini jago itu dinilai dari suara.'],o:[
  {l:'Tulis peringkat di papan tulis',c:-1,p:[1,5,0,2],h:'Tiap malam ada yang menghapus dan menulis ulang namanya sendiri. Besok-besok pakai Trekkr Leaderboard saja, tidak bisa dihapus pakai lengan baju.'},
  {l:'Adu cepat minum es teh',p:[3,-7,6,1],h:'Juaranya Geng Arisan. Mereka tidak ikut mengaku, cuma haus.'},
  {l:'Akui semuanya nomor satu',f:()=>nama(-2),p:[4,-5,2,-1],h:'14 orang senang. Tidak ada yang kembali minggu depan, karena tidak ada yang dikejar.'}]},
 {k:'mentok',j:1,n:'main setahun tidak naik',when:()=>!jalan('regular'),t:'Setahun main, lawannya itu-itu saja',w:['Anak SCBD','Anak Kos'],s:['Aku membaik nggak sih?','Kausmu membaik'],b:'Tiap Selasa main dengan orang yang sama, kalah dengan skor yang sama, lalu makan bakso yang sama.',km:['Dicarikan lawan selevel. Akhirnya tahu saya naik.','Main terus, naiknya cuma tagihan.'],o:[
  {l:'Carikan lawan selevel',c:-1,p:[4,6,-1,3],h:'Skor 7-6, dua-duanya pulang sambil senyum. Kalau tiap minggu begini, namanya sudah Liga Trekkr.'},
  {l:'Sarankan raket baru',c:5,p:[-3,-4,2,4],h:'Raketnya 6 juta. Skornya tetap, tapi sekarang kalahnya lebih mahal.'},
  {l:'Bilang auranya naik',p:[2,-6,5,-1],h:'Dia percaya selama tiga hari. Aura tidak dihitung waktu tie-break.'}]},
 {k:'syukuran',j:1,n:'syukuran naik level',when:()=>jalan('regular'),t:'Syukuran naik level di Liga Trekkr',w:['Tim HRD','Geng Arisan'],s:['Alhamdulillah Bronze','Tumpengnya mana?'],b:'Dia naik ke Bronze. Ada tumpeng, MC, dan video perjalanan karier berdurasi 11 menit. Main baru empat bulan.',km:['Naik level dirayakan. Saya jadi ingin naik juga.','Baru Bronze, tamunya 80 orang.'],o:[
  {l:'Umumkan pakai TOA',f:()=>nama(3),p:[6,3,4,-5],h:'Satu gedung tepuk tangan. Besoknya enam orang tanya jadwal liga, semua mau tumpeng.'},
  {l:'Kasih piagam dan foto',c:-2,p:[6,4,5,3],h:'Piagamnya dilaminating dan dipajang di ruang tamu, tepat di atas ijazah.'},
  {l:'Tumpengnya jangan di court',p:[-2,4,-6,3],h:'Tumpengnya pindah ke parkiran. Tukang parkir ikut naik level.'}]},
 {k:'banding',j:1,n:'banding ELO',when:()=>jalan('regular'),t:'ELO turun, dia bawa pengacara',w:['Mantan Tenis','Anak SCBD'],s:['Kami ajukan banding','Saya kuasa hukumnya'],b:'ELO-nya turun 18 setelah kalah dari yang lebih rendah. Pengacaranya juga pemain, dan levelnya lebih tinggi.',km:['Angkanya apa adanya. Sakit, tapi jelas.','ELO bisa dinego ternyata. Saya juga mau.'],o:[
  {l:'Tunjukkan riwayat match-nya',p:[3,7,-1,4],h:'Semua match tercatat. Pengacaranya membaca sebentar, lalu pindah pihak.'},
  {l:'Tawari kelas tambahan',c:3,p:[3,-3,1,2],h:'Dia ambil paket 8 kali. Kasusnya ditutup, backhand-nya dibuka.'},
  {l:'Kembalikan 18 poin, damai',c:-1,p:[-5,-9,1,5],h:'Besoknya antrean banding sampai parkiran. Ada yang minta ELO-nya disamakan dengan umur.'}]},
 {k:'tantang',j:1,n:'dua grup saling tantang',when:()=>(G.papan||jalan('regular'))&&!jalan('turnamen'),t:'Dua grup WA saling tantang',w:['Bapak Kompetitif','Tim HRD'],s:['Kami raja malam','Kami raja siang'],b:'Grup "Liga Malam" dan "Lulusan Academy" sudah debat 600 pesan. Belum ada satu bola pun yang dipukul.',km:['Debatnya diselesaikan di court. Begitu harusnya.','600 pesan, nol pertandingan.'],o:[
  {l:'Buktikan di turnamen',c:-2,f:()=>{nama(6);delete G.cd.turnamen},p:[2,8,3,1],h:'Grup langsung hening, semua mendadak latihan. Turnamen bulan depan pasti seru, dan jedanya sudah kamu hapus.'},
  {l:'Selesaikan dengan suit',p:[3,-6,4,3],h:'Suit best of 101. Dua orang cedera pergelangan.'},
  {l:'Jual kaus dua kubu',c:5,p:[-2,-1,5,-4],h:'Habis semua. Ada yang beli dua-duanya, untuk jaga-jaga.'}]},
 {k:'kudahitam',tr:1,n:'kuda hitam academy',t:'Lulusan academy tembus semifinal',w:['Pasutri','Mantan Tenis'],s:['Baru setahun kok','Medis! Medis!'],b:'Dulu dia memegang raket terbalik. Sekarang lawannya minta istirahat medis, dengan keluhan "harga diri".',km:['Yang rajin latihan bisa sampai semifinal. Saya daftar.','Kuda hitamnya dicurigai. Padahal cuma rajin.'],o:[
  {l:'Kasih panggung, ceritakan prosesnya',f:()=>{nama(5);if(jalan('academy'))G.murid=lim(G.murid+5,0,16*G.courts)},p:[9,-2,4,2],h:'Latihan, peringkat, liga, lalu ini. Penonton terharu, dan beberapa langsung tanya jadwal kelas.'},
  {l:'Periksa riwayatnya dulu',p:[-4,6,-2,3],h:'Riwayatnya bersih: 41 match, 23 kalah, terus naik pelan-pelan. Yang protes disuruh baca keras-keras.'},
  {l:'Jual suvenir kuda',c:5,p:[-1,-3,6,-2],h:'Topengnya laku 60 buah. Semifinalnya terlihat seperti pacuan.'}]},
 {k:'piala',x:1,n:'piala dibawa ke mana-mana',t:'Pialanya ikut kondangan',w:['Bapak Kompetitif','Geng Arisan'],s:['Oh, ini? Piala','Pengantinnya mana?'],b:'Sejak juara bulan lalu, pialanya dibawa ke kantor, ke kondangan, dan ke bioskop dengan tiket sendiri. Yang kalah tidak bisa tidur.',km:['Musim depan piala itu pindah ke rumah saya.','Pialanya sudah lebih sering masuk TV dari saya.'],o:[
  {l:'Buka daftar tunggu balas dendam',f:()=>{G.member+=5},p:[-2,8,2,2],h:'22 orang daftar dan mulai latihan lagi. Satu turnamen, alasan main untuk berbulan-bulan. +5 member.'},
  {l:'Pinjam pialanya buat pajangan kasir',f:()=>nama(4),p:[3,-4,5,2],h:'Dia datang tiap hari untuk menjenguk. Sambil di sini, sekalian main.'},
  {l:'Bikin replika, dijual',c:6,p:[-3,-7,5,1],h:'Sekarang 30 orang juara. Juara aslinya minta sertifikat keaslian.'}]});
for(const d of DRAMA)if(!NAMA['d_'+d.k]){NAMA['d_'+d.k]='urusan '+d.n;KOMEN['d_'+d.k]=d.km}
