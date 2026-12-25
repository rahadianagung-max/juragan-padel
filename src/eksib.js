// ---------- match exhibition: di pusat mengundang pemain pro Spanyol, di cabang mengundang artis ibu kota
// Tujuannya satu: tempatmu ramai dan dikenal. Mahal, tidak bisa tiap bulan, dan ramainya cepat luntur kalau pemain tidak diberi alasan balik.
// Semua tamu karangan sendiri. f: nama naik, t: perkiraan tiket + bazar (juta), rasa urut GK
const TAMU={
 pro:{n:'Exhibition pro Spanyol',c:95,m:40,f:36,t:32,rasa:[4,12,5,5],d:'Pasangan pro Spanyol main satu malam di court-mu. Kontraknya minta air mineral 24 derajat dan dilarang disuruh karaoke.',e:'Satu kota datang menonton, nama melonjak',
  km:['Saya salaman sama pro Spanyol. Tangan ini pensiun cuci.','Habis lihat pro main, saya jadi tahu selama ini saya ngapain.'],
  siapa:[['Chema Remate dan Nacho Globo','Smash-nya keluar pagar dan mendarat di kelurahan sebelah.'],['Javi Víbora dan Toni Cristal','Mereka main santai. Santainya mereka itu final-nya kita.'],['Pepe Bandeja dan Curro Salida','Mereka minta sambal, lalu minta ambulans, lalu minta sambal lagi.']]},
 artis:{n:'Exhibition artis ibu kota',c:55,f:32,t:22,rasa:[4,-6,13,1],d:'Artis ibu kota main dua set di cabangmu. Yang datang satu artis, rombongannya sebelas orang.',e:'Satu kota datang menonton, nama cabang melonjak',
  km:['Selfie sama artis. Artisnya blur, tapi sayanya bagus.','Artisnya main dua game, fotonya dua jam.'],
  siapa:[['aktor sinetron 900 episode','Tiap kehilangan poin dia menoleh pelan ke kamera, tiga kali.'],['penyanyi galau','Kalah satu game langsung jadi satu lagu.'],['host gosip pagi','Skor belum selesai, gosip di ruang ganti sudah tayang.'],['presenter kuliner','Bolanya dicicip dulu. Katanya teksturnya "crunchy di luar".']]}};
const tamu=()=>TAMU[G.pst?'artis':'pro'],lesuE=g=>.72**(g.eksN||0);
PROG.eksib={s:'Exhibition',w:1,cd:7,col:'#7a2fc0'};for(const k of['n','c','m','d','e'])Object.defineProperty(PROG.eksib,k,{get:()=>tamu()[k],enumerable:true});
Object.defineProperty(RASA,'eksib',{get:()=>tamu().rasa,enumerable:true});Object.defineProperty(KOMEN,'eksib',{get:()=>tamu().km,enumerable:true});NAMA.eksib='match exhibition';
for(const[k,a,b]of[['jakarta',['Aye salaman ame artis! Tangan kagak dicuci.','Tangan tidak dicuci'],['Artisnye maen bentar, potonye dua jam.','Main sebentar, foto lama']],['makassar',["Foto ka' sama artis! Blur ji tapi.",'Foto sama artis, tapi blur'],['Dua game ji mainnya, fotonya dua jam.','Main sebentar, foto lama']],['bandung',['Abdi salaman jeung artis! Leungeun moal dikumbah.','Tangan tak dicuci'],['Artisna maén dua game, potona dua jam.','Main sebentar, foto lama']],['surabaya',['Aku salaman karo artis, rek! Gak wani adus.','Sampai tidak berani mandi'],['Artise main sedhela, fotone suwe.','Main sebentar, foto lama']],['bali',['Tiang maan selfie ajak artis! Blur gen.','Dapat selfie, tapi blur'],['Artise main abedik, foto makelo.','Main sebentar, foto lama']]]){LOGAT[k].k['eksib+']=a;LOGAT[k].k['eksib-']=b}
// gaung: selama beberapa minggu setelah acara nama hampir tidak memudar; lebih lama kalau ada program rutin yang menahan penonton
const pudar=()=>Math.max(G.up.medsos?.955:.915,G.gaung>0?.975:0),adaRutin=(L=[])=>!!G.papan||!!jalan('academy')||!!jalan('regular')||['papan','academy','regular'].some(k=>L.includes(k)),gaungE=L=>adaRutin(L)?9:5;
const tiketE=(T,g)=>T.t*(.55+g.fame/110)*(.7+g.courts*.1);
function mulaiEksib(){nama(12);say(G.pst?'Baliho artis terpasang. Mukanya artis, sikunya manajer cabang.':'Baliho pro Spanyol terpasang. Grup WA padel sekota mendadak bisa bahasa Spanyol.')}
// malam exhibition: pemain memilih siapa yang turun bareng tamu, hasilnya ditambah untung-untungan
function malamEksib(){const T=tamu(),pro=T===TAMU.pro,[nm,ulah]=one(T.siapa),r=Math.random(),q=lesuE(G),mutu=r<.2?.55:r<.75?1:1.35,juara=G.kl.length?G.kl[0].n:'Bapak Kompetitif',alasan=adaRutin();
 const beres=(kf,mem,p,h)=>{const P=puasG(),n0=G.fame,tk=tiketE(T,G)*q*mutu,mb=Math.round((mem+T.f*.12)*q*mutu*(alasan?1.5:1));G.eksN=(G.eksN||0)+1;GK.forEach((g,i)=>P[g]=lim(P[g]+p[i],3,99));sinkron();nama(T.f*q*mutu*kf);G.buzz=(G.buzz||0)+.12*q*mutu;G.gaung=gaungE();G.member+=mb;G.cash+=tk;R.log.tiket+=tk;const naik=Math.round(G.fame-n0);
  R.log.hasil.push(`Exhibition ${pro?'pro Spanyol':'artis'}: ${mutu>1?'pecah':mutu<1?'kurang greget':'ramai'}, +${mb} member`);snd(mutu<1?'bad':'seru');pasar();tray();
  return`${h} ${mutu>1?'Videonya ditonton sejuta orang, separuhnya mencari lokasimu.':mutu<1?pro?'Sayang salah satunya sakit perut di set kedua, jadi selesai lebih cepat.':'Sayang datangnya telat tiga jam, sebagian penonton sudah pulang.':ulah}\n\nTiket dan bazar ${rp(tk)}, nama naik ${naik}, +${mb} member. ${alasan?'Penonton punya alasan balik, jadi namamu awet sekitar dua bulan.':'Mereka datang demi tamunya. Gaungnya cuma sebulan. Supaya awet, beri alasan balik: academy, leaderboard, atau liga.'}`},
  aku=()=>{const m=Math.random()<.35;return beres(m?1.3:.95,3,[4,-4,8,2],m?'Kamu menang satu game! Skor 1-6, tapi yang satu itu sudah dicetak di kaus.':'Kamu kalah 0-6, 0-6. Satu tribun tetap meneriakkan namamu, sebagian karena kasihan.')};
 ask(pro?'Malam bersama pro Spanyol!':'Artis ibu kota sudah datang!',pro?`${nm} turun dari mobil. Tribun penuh, warga menonton dari atas genteng. Siapa yang turun melawan mereka?`:`Tamunya ${nm}. Jalanan macet, warung sebelah kehabisan es. Siapa yang turun bareng?`,pro?[
  [`Juara klasemen, ${juara}`,()=>beres(1.1,4,[-3,8,1,2],`${juara} kalah 2-6, 1-6, dan menceritakannya seperti menang.`)],
  ['Klinik gratis buat pemula',()=>beres(.85,9,[10,-3,3,1],'Tiga puluh pemula diajari memegang raket. Ternyata selama ini terbalik.')],
  ['Kamu sendiri',aku]]:[
  [`Juara lokal, ${G.pst?wakil(G.loc):juara}`,()=>beres(.9,8,[1,7,3,1],`${wakil(G.loc)} menang 6-2, lalu minta maaf ke manajer artisnya.`)],
  ['Foto dulu sepuasnya',()=>beres(1.15,3,[3,-8,11,-3],'Antrean fotonya 200 orang. Skor akhirnya 0-0, belum sempat servis.')],
  ['Kamu sendiri',aku]],pro?{w:['Mantan Tenis','Bapak Kompetitif'],s:['¡Vamos, amigo!','Pelan-pelan ya']}:{w:['Selebgram','Geng Arisan'],s:['Kamera sebelah mana?','AAA! Foto dong!']})}
// ---------- dari pusat: kebijakan sekali pakai untuk cabang yang dipegang manajer
KEB.artis={n:'Undang artis',c:TAMU.artis.c,f:TAMU.artis.f-6,l:.24,d:'Rp55 jt'};
const siapArtis=v=>!(v.art>0);
function artisCab(v,h){const t=TAMU.artis,tk=t.t*(.55+v.fame/110)*(.7+v.n*.1);v.keb='promo';v.art=3;v.artT=`Exhibition artis: tiket dan bazar ${rp(tk)}. ${one(['Warga menonton dari atas pohon.','Manajernya masuk semua foto.','Jalan depan macet, untuk pertama kalinya karena padel.'])}`;return tk}
