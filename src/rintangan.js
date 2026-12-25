// ---------- rintangan: kabar tiap bulan, gangguan yang harus diketuk, upah yang naik, dan pesaing yang usil
// Kabar bulan ini diumumkan sebelum menyusun rencana. f(h): pengali pengunjung per jam, lawan: program yang meredam
const siangK=h=>h>=9&&h<16,KABAR={
 hujan:{n:'Musim hujan',t:'Langit mendung dari Senin sampai Minggu. Payung lebih laku dari raket.',e:'Hujan turun berkali-kali dan court tanpa atap bubar terus',f:()=>.94,air:1,atap:1},
 puasa:{n:'Bulan puasa',t:'Siang tidak ada yang kuat lari. Malam mendadak semua jadi atlet.',e:'Pagi sampai sore sepi sekali, malam lebih ramai',f:h=>h<17?.45:1.2,lawan:['regular']},
 ujian:{n:'Musim ujian sekolah',t:'Anak-anak belajar. Orang tuanya ikut stres, jadi ikut tidak main.',e:'Pagi sampai sore turun 45%',f:h=>h<17?.55:.95,lawan:['promo']},
 galian:{n:'Galian kabel di depan gerbang',t:'Lubangnya dalam, spanduknya bertulisan "Maaf 3 Hari". Itu tiga bulan lalu.',e:'Pengunjung turun 28% sepanjang hari',f:()=>.72,lawan:['promo','komunitas']},
 pickleball:{n:'Demam pickleball',t:'Semua orang mendadak pindah olahraga. Namanya mirip acar, tapi grup WA-nya ramai.',e:'Pengunjung turun 30%',f:()=>.7,lawan:['komunitas','turnamen']},
 lari:{n:'Semua orang jadi pelari',t:'Pemainmu sekarang bangun jam 4 pagi, lari 5 km, lalu upload 11 foto.',e:'Pagi turun 60%, sore turun 20%',f:h=>h<10?.4:.8,lawan:['regular','turnamen']},
 tua:{n:'Tanggal tua terpanjang',t:'Gajian masih jauh. Pemain mulai patungan air mineral.',e:'Pengunjung turun 25%, makin parah kalau tarifmu mahal',f:()=>G.price>fair()*1.03?.62:.75,lawan:['promo']},
 libur:{n:'Libur panjang',t:'Kota kosong. Pelangganmu semua di pantai, kirim foto kaki.',e:'Sore dan malam turun 40%',f:h=>h>=16?.6:.9,lawan:['influ','turnamen']},
 flu:{n:'Musim flu',t:'Satu orang bersin di ruang tunggu. Grup WA langsung sunyi.',e:'Pengunjung turun 25%',f:()=>.75,lawan:['academy']},
 listrik:{n:'Tarif listrik naik',t:'Tagihannya datang pakai amplop tebal. Lampu court dianggap barang mewah.',e:'Biaya operasional bulan ini naik 25%',f:()=>1,ops:1.25},
 bola:{n:'Harga bola meroket',t:'Kapalnya terlambat. Bola lama dipakai terus, pantulannya seperti jeruk.',e:'Biaya operasional naik 15% dan pengunjung turun 10%',f:()=>.9,ops:1.15},
 cerah:{n:'Cuaca sempurna',t:'Tidak panas, tidak hujan. Orang kantor mendadak punya urusan "di luar".',e:'Pengunjung naik 15%',f:()=>1.15,enak:1},
 gajian:{n:'Bonus akhir tahun cair',t:'Semua orang kaya selama sebelas hari.',e:'Sore dan malam naik 25%',f:h=>h>=16?1.25:1.05,enak:1}};
const kabarK=g=>g.kabM===g.month?KABAR[g.kabar]:null;
const redamK=(L=[])=>{const k=kabarK(G);return!!k&&(k.atap&&!!G.atap||(k.lawan||[]).some(x=>L.includes(x)||x==='academy'&&jalan(x)||(mode!=='plan'||R)&&(G.progB||{})[x]))};
const kaliK=h=>{const k=kabarK(G);if(!k)return 1;const m=k.f(h);return m<1&&redamK()?1-(1-m)*.35:m};
// biaya operasional: upah naik tiap tahun, ditambah kabar bulan ini
const opsK=g=>{const k=kabarK(g);return upahNaik()*(g.opsX||1)*(k&&k.ops||1)*opsM(g)};
function pilihKabar(){G.kabM=G.month;G.upah=0;if(G.month>12&&(G.month-1)%12===0&&(G.opsX||1)<1.7){G.opsX=(G.opsX||1)*1.07;G.upah=1}
 if(G.month<3||Math.random()<.22){G.kabar='';return}const enak=Math.random()<.16,L=Object.keys(KABAR).filter(k=>!!KABAR[k].enak===enak&&!(G.kabL||[]).includes(k)&&!(k==='hujan'&&G.atap));G.kabar=one(L.length?L:['bola']);G.kabL=[...(G.kabL||[]),G.kabar].slice(-6)}
function kartuKabar(L){const k=kabarK(G);if(!k&&!G.upah)return'';const ok=k&&redamK(L),nm=(k&&k.lawan||[]).filter(terbuka).map(x=>PROG[x].s||PROG[x].n);
 return`<div class="kbr ${k&&k.enak?'enak':ok?'redam':''}"><small>Kabar bulan ini</small>${k?`<h3>${k.n}</h3><p>${k.t}</p><p><b>${k.e}.</b></p>${nm.length||k.atap?`<p class="lw">${ok?'Sudah diredam, dampaknya tinggal sepertiga.':'Bisa diredam dengan: '+(k.atap?'atap court':nm.join(' atau '))+'.'}</p>`:''}`:''}${G.upah?`<p><b>Upah minimum naik.</b> Biaya operasional +7% mulai sekarang.</p>`:''}</div>`}
// ---------- gangguan di court: court macet sampai diketuk. n: tulisan di court, k: jumlah ketukan
const GANGGU=[
 {n:'Ngaret!',k:1,a:'Waktunya habis dari tadi. Katanya "satu poin lagi", dan ini poin ketujuh.',y:'Rombongan ngaret bubar. Foto bersamanya dilanjutkan di parkiran.',x:'Yang ngaret pulang sendiri, setelah pemain berikutnya keburu pergi.'},
 {n:'Nggak datang!',k:1,w:()=>!G.atur.dp,a:'Yang booking tidak muncul. Alasannya ban bocor, padahal biasanya naik ojol.',y:'Court dilempar ke daftar tunggu. Dalam 9 detik sudah ada yang mau.',x:'Court kosong menunggu orang yang ternyata lagi di mal.'},
 {n:'Ada kucing!',k:2,a:'Seekor kucing tidur tepat di garis servis. Tidak ada yang berani.',y:'Kucingnya pindah ke kursi wasit. Keputusannya lebih adil.',x:'Kucingnya bangun sendiri. Pemainnya sudah pulang.'},
 {n:'Dobel booking!',k:3,a:'Dua rombongan, satu court, dan dua-duanya pegang screenshot.',y:'Ditengahi. Mereka main bareng, sekarang satu grup WA.',x:'Dua rombongan sama-sama pulang, dan sama-sama kasih bintang dua.'},
 {n:'Lampu mati!',k:2,w:()=>R.hour>=17,a:'Lampu court padam. Bolanya masih terdengar, orangnya tidak kelihatan.',y:'Lampu nyala lagi. Ternyata ada yang numpang cas HP.',x:'Mereka main pakai senter HP, lalu menyerah.'},
 {n:'Ribut skor!',k:2,a:'"Tadi 30-15!" "15-30!" Permainan berhenti, debatnya tidak.',y:'Skor diulang dari 0-0. Dua-duanya merasa dirugikan, berarti adil.',x:'Debatnya habis bersamaan dengan jam sewanya.'}];
// makin ramai dan makin lama usahamu, makin sering terjadi
const peluangG=g=>.065+Math.min(.05,g.month*.006),lamaG=g=>g.up.resep?3.6:7;
function ganggu(c){const L=GANGGU.filter(x=>!x.w||x.w()),g=one(L);c.st='gg';c.players=[];c.gg=g;c.tap=g.k;c.t=lamaG(G);R.log.nGg++;snd('bad');say(g.a);if(!G.kenal.gg){G.kenal.gg=1;hint('Court macet! Ketuk court-nya sampai beres',5)}}
function ketukG(c,i){snd('pel');if(--c.tap>0)return;c.st='open';c.t=.15;R.log.beres++;semuaPuas(.3);say(c.gg.y);float(i,'Beres!','#b9f6ca',18)}
// tulisan di atas court juga bisa diketuk, tidak hanya court-nya
function kenaBalon(x,y){let k=-1,d=1e9;R.courts.forEach((c,i)=>{if(c.st!=='gg'&&c.st!=='fix')return;const[a,b]=lot(i),p=P(a+5,b+10,5.4),j=Math.abs(y-p[1])*2.5+Math.abs(x-Math.max(60,Math.min(W-60,p[0])));if(Math.abs(y-p[1])<19&&j<95&&j<d){d=j;k=i}});return k}
function jalanG(c,dt){R.log.macet+=dt;if((c.t-=dt)>0)return;c.st='open';c.t=.2;semuaPuas(-.7);if(!G.up.resep)say(c.gg.x)}
// ---------- pesaing usil
function usil(v){const c=G.courts*3,h=Math.max(3,Math.round(G.member*.1)),p=one(['review','susup','tiru']);
 if(p==='review')return ask('14 review bintang satu dalam semalam','Semua akunnya baru, semua fotonya bunga matahari, dan satu mengeluhkan kolam renang. Kamu tidak punya kolam renang.',[[`Ajak pemain asli kasih review (${rp(c)})`,()=>{money(-c);nama(3);return'Review asli masuk 60. Satu orang menulis cerpen tentang kopimu.'}],['Balas satu-satu dengan sopan',()=>{nama(-5);semuaPuas(1);return'"Terima kasih masukannya soal kolam renang." Balasanmu lebih viral dari review-nya, tapi ratingmu tetap turun sedikit.'}],['Biarkan, orang juga tahu',()=>{nama(-11);return`Orang ternyata tidak tahu. Yang senyum-senyum cuma ${v.n}.`}]]);
 if(p==='susup')return ask(`${v.n} menyusup ke grup WA`,'Ada anggota baru bernama "Member Setia". Tiap pagi dia kirim voucher tempat sebelah, lengkap dengan ucapan selamat pagi bergambar mawar.',[[`Balas dengan voucher sendiri (${rp(c)})`,()=>{money(-c);semuaPuas(2);return'Vouchermu lebih besar, mawarnya juga. Tidak ada yang pindah.'}],['Keluarkan dari grup',()=>{const n=Math.round(h*.45);G.member=Math.max(0,G.member-n);return`Dia keluar, tapi ${n} member sudah telanjur menukar voucher.`}],['Diam, pantau dulu',()=>{G.member=Math.max(0,G.member-h);v.hp+=2;return`${h} member pindah. Kamu sekarang hafal semua gambar mawar.`}]]);
 v.q+=.05;pasar();return ask(`${v.n} meniru semuanya`,'Programmu, warna court-mu, bahkan salah ketik di spandukmu ikut disalin.',[[`Bikin yang lebih baru (${rp(c)})`,()=>{money(-c);nama(7);return'Mereka baru selesai meniru yang lama. Kamu sudah dua langkah di depan.'}],['Pasang spanduk "Yang Asli"',()=>{nama(-2);semuaPuas(1);return'Besoknya mereka pasang spanduk yang sama, lebih besar.'}]])}
