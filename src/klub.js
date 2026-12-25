// ---------- angle utama game: ini klub olahraga, bukan kos-kosan
// Orang balik karena punya progres dan tujuan, bukan karena murah. Isinya: nasihat mertua, alasan pemain berhenti, dan cerita satu pemain.
// G.nas: jawaban ke mertua waktu pembukaan, G.nas2: nasihat kedua sudah lewat, G.kis: cerita pemain yang sedang diikuti
const NASIHAT='Mertua ikut meninjau. "Gampang ini, Nak. Sama kayak kos-kosan Bapak. Bangun, sewakan, tidur."';
const jawabNasihat=lanjut=>[['Siap, Pak. Tinggal terima uang',()=>{G.nas='kos';return lanjut()}],['Ini klub olahraga, Pak, bukan kos-kosan',()=>{G.nas='klub';return lanjut()}]];

// ---------- kenapa pemain berhenti. w: bobot, q: ucapan mereka, o: obatnya
const PERGI={
 academy:{n:'Tidak tambah jago',q:'Setahun main, servis saya masih doa.'},
 papan:{n:'Tidak tahu posisinya',q:'Saya ini jago atau cuma percaya diri?'},
 regular:{n:'Tidak ada target minggu ini',q:'Main, pulang, main, pulang. Kayak ngantor.'},
 turnamen:{n:'Tidak ada yang dikejar',q:'Latihan terus. Buat apa, buat siapa?'},
 harga:{n:'Pindah ke yang lebih murah',q:'Sebelah beda Rp20 ribu, Kak. Prinsip.',o:'Penyewa memang begitu. Yang punya tujuan jarang pindah.'},
 layanan:{n:'Kesal dengan tempatnya',q:'Handuknya lebih basah dari saya.',o:'Lihat keluhannya di Kata pemain.'},
 hidup:{n:'Urusan hidup',q:'Istri bilang pilih. Saya pilih.',o:'Pindah kota, cedera, atau menikah. Tidak ada obatnya.'}};
const termurah=()=>G.rival.length?Math.min(...G.rival.map(v=>v.price*(v.promo>0?.75:1))):0;
function alasanPergi(){const W={};for(const k of KK)if(terbuka(k))W[k]=aktifK(k)?0:KUNCI[k].b*(1-nyala[k]());const c=termurah(),x=c?G.price/c-1:0;W.harga=(x>.08?Math.min(.3,.06+.35*x):0)+(G.price>fair()*1.1?.12:0);W.layanan=.45*(1-lim(rataPuas()/72,0,1));W.hidup=.05;
 const t=Object.values(W).reduce((a,b)=>a+b,0);return Object.entries(W).map(([k,w])=>({k,p:w/t})).filter(x=>x.p>=.08).sort((a,b)=>b.p-a.p).slice(0,3)}
const BOSAN='Mereka tidak bosan padel. Mereka bosan karena mainnya tidak ke mana-mana.';
function kartuPergi(){if(G.pst||!R||!R.log)return'';const n=Math.round(R.log.kabur||0);
 if(n<1)return G.month>4&&G.member<8?`<div class="pg"><h3>Tidak ada yang berhenti bulan ini</h3><p class="note">Karena yang tersisa cuma Mas Udin, dan dia digaji.</p></div>`:'';
 const A=alasanPergi().slice(0,n),J=A.map(x=>Math.max(1,Math.floor(n*x.p)));while(J.reduce((a,b)=>a+b,0)>n)J[J.indexOf(Math.max(...J))]--;
 return`<div class="pg"><h3>${n} pemain berhenti. Alasan terbanyak:</h3>${A.map(({k},i)=>{const x=PERGI[k];return`<div><b>${x.n}</b><em>${J[i]} orang</em><span>"${x.q}"</span><small>${KUNCI[k]?`Obatnya: ${KUNCI[k].n}`:x.o}</small></div>`}).join('')}<p>${KUNCI[A[0].k]?BOSAN:A[0].k==='harga'?'Yang datang karena murah akan pergi karena ada yang lebih murah.':A[0].k==='layanan'?'Tujuannya sudah ada. Sekarang tempatnya jangan bikin kesal.':'Pemainmu sudah punya tujuan. Yang pergi pun berjanji akan balik.'}</p></div>`}

// ---------- cerita satu pemain: naik satu tangga tiap kali ada program yang memberinya tujuan baru
const TANGGA=[['academy','Bisa'],['papan','Posisi'],['regular','Target'],['turnamen','Puncak']];
const KISAH=[
 {n:'Pak Agus',h:'short',hc:'#8a8f98',sk:'#c98d5e',
  awal:'Umur 47, baru beli raket. Dari 10 servis, 9 nyangkut dan 1 masuk ke tas orang. "Buat keringetan aja, Bos."',
  academy:'Servisnya masuk. Dia menelepon istrinya dari court, tapi istrinya sedang rapat. "MASUK, MA!"',
  papan:'Namanya muncul di peringkat 48 dari 52. Fotonya disebar ke grup keluarga, yang 52-nya dipotong.',
  regular:'Menang match liga pertamanya, 7-6. Sekarang tiap Selasa malam di kalendernya tertulis "JANGAN DIGANGGU".',
  turnamen:'Tembus semifinal, lalu kalah dari bocil 13 tahun. Pulangnya diam. Besok paginya sudah latihan jam 6.',
  juara:'JUARA kelas Bronze. Pidatonya 11 menit, terima kasih untuk semua, termasuk orang yang tasnya dulu kena servis.',
  bosan:['"Mainnya gitu-gitu aja ya, Bos." Bulan ini dia cuma datang dua kali.','Raketnya dipajang di kantor. Kalau ditanya, "Oh, saya dulu pemain."'],
  pamit:'"Saya pamit, Bos. Bukan bosan padelnya. Berbulan-bulan main, saya tidak ke mana-mana." Sekarang dia ikut klub lari. Di sana ada medalinya.',
  balik:'Pak Agus muncul lagi di pintu. "Katanya sekarang ada yang bisa dikejar di sini?"'},
 {n:'Bu Rina',h:'hijab',hc:'#7b3fa0',sk:'#dba377',
  awal:'Datang karena diajak arisan. Main 5 menit, foto 40 menit. "Skornya berapa? Ada skornya?"',
  academy:'Bandejanya jadi. Arisannya kaget, karena bandeja yang mereka kenal tempat gorengan.',
  papan:'Dia baru sadar ada peringkat, dan ada Bu Dewi di atasnya. Arisan bulan ini agak tegang.',
  regular:'Menyalip Bu Dewi di pekan ketiga liga. Arisannya pindah hari supaya tidak bentrok jadwal match.',
  turnamen:'Masuk perempat final dan kalah tipis. Fotonya cuma satu. Lupa foto, terlalu fokus.',
  juara:'JUARA ganda putri. Pialanya jadi tempat kocokan arisan. Bu Dewi yang memegangi tasnya.',
  bosan:['"Fotonya sudah lengkap semua sudut, Kak. Terus ngapain lagi ya?"','Arisannya mulai survei tempat keramik. Katanya hasilnya bisa dibawa pulang.'],
  pamit:'"Seru kok, tapi habis foto ya sudah." Satu arisan pindah ke kelas keramik. Mangkuknya miring, tapi tiap minggu makin bagus, dan itu masalahnya.',
  balik:'Bu Rina kembali membawa mangkuk miring buat oleh-oleh. "Aku dengar Bu Dewi sudah masuk peringkat?"'},
 {n:'Dimas',h:'cap',hc:'#0e3f86',sk:'#bd8052',
  awal:'Anak kos, raket pinjaman, patungan dicicil dua kali. "Asal murah, Bang. Kalau sebelah lebih murah, ya maaf."',
  academy:'Ikut kelas, lalu mengajari teman kosnya pakai sapu. Pemilik kos mengirim surat teguran.',
  papan:'Naik 6 peringkat dalam sebulan. Sebelah kasih promo Rp50 ribu, dia tidak pindah. "Peringkat saya di sini, Bang."',
  regular:'Naik divisi di liga. Mi instannya diganti telur dua, katanya "program atlet".',
  turnamen:'Kalah di final kelas Silver. Dia tidur memeluk raket pinjaman. Pemilik raketnya belum berani menagih.',
  juara:'JUARA kelas Silver. Hadiahnya cukup buat beli raket sendiri. Yang pinjaman dikembalikan, lengkap dengan surat cinta.',
  bosan:['"Bang, sebelah Rp20 ribu lebih murah. Di sini bedanya apa ya?"','Datang cuma kalau ada yang bayarin. Bulan ini tidak ada yang bayarin.'],
  pamit:'Pindah ke sebelah demi selisih Rp20 ribu. Bulan depannya pindah lagi, selisih Rp10 ribu. "Kan cuma sewa lapangan, Bang."',
  balik:'Dimas balik. "Di sana murah, Bang, tapi saya main lawan orang beda-beda terus dan tidak tahu saya naik apa enggak."'}];
const TUNGGU={academy:'"Di sini ada yang bisa ngajarin nggak?"',papan:'"Sebenarnya saya ini peringkat berapa?"',regular:'"Ada lawan selevel yang rutin tiap minggu?"',turnamen:'"Kapan turnamennya? Saya sudah siap, termasuk siap kalah."',juara:'"Turnamen berikutnya kapan? Yang kemarin masih kebawa mimpi."'};
const TNAMA={academy:'Academy',papan:'Leaderboard',regular:'Liga Trekkr',turnamen:'Turnamen',juara:'turnamen berikutnya'};
// kunci berikutnya yang ditunggu tokoh; yang masih terkunci levelnya tidak ditagih
const tujuanK=k=>{const S=TANGGA.map(x=>x[0]).filter(x=>!k.s.includes(x));return S.find(terbuka)||S[0]||'juara'};
// yang belum bisa dipilih pemain tidak membuat tokohnya bosan
const halang=j=>!terbuka(j)?`terbuka di level ${FITUR[j]}`:PROG[j].m&&G.member<PROG[j].m?`butuh ${PROG[j].m} member`:'';
function bulanKisah(){if(G.pst)return;let k=G.kis;if(!k||k.t==='juara'){const i=k?k.i+1:0;G.kis={i,s:[],b:0,t:i<KISAH.length?'awal':'tamat'};return}if(k.t==='tamat')return;
 const P=G.progB||{},on={academy:!!jalan('academy'),papan:!!G.papan,regular:!!(jalan('regular')||P.regular),turnamen:!!(P.turnamen||P.sirnas)},baru=TANGGA.map(x=>x[0]).find(x=>on[x]&&!k.s.includes(x)),juara=k.s.length===4&&on.turnamen;
 if(k.pergi){if(baru||juara){k.pergi=0;k.b=0;k.t='balik';G.member+=2}else k.t='pergi';return}
 if(baru){k.s.push(baru);k.b=0;k.t=baru;G.member+=2;return}if(juara){k.t='juara';k.b=0;G.member+=4;nama(2);return}
 const j=tujuanK(k);if(j!=='juara'&&halang(j)){k.t='tunggu';return}
 k.b++;const sabar=j==='juara'?3:Object.values(on).some(Boolean)?2:0,x=k.b-sabar;if(x<=0)k.t='tunggu';else if(x<3)k.t='bosan'+x;else{k.t='pamit';k.pergi=1;G.member=Math.max(0,G.member-3)}}
const fotoS={};function fotoK(K,n){const id=K.n+n;if(!fotoS[id]){const c=document.createElement('canvas');c.width=172;c.height=190;person(c.getContext('2d'),66,182,170,K,[TIERS[0].c,TIERS[0].c,TIERS[1].c,TIERS[2].c,TIERS[3].c][n],.4);fotoS[id]=c.toDataURL()}return fotoS[id]}
function kartuKisah(){const k=G.kis,K=k&&KISAH[k.i];if(!K||G.pst||k.t==='tamat'||k.t==='pergi')return'';const j=tujuanK(k),b=k.t.startsWith('bosan'),buruk=b||k.t==='pamit',T=b?K.bosan[k.t.slice(-1)-1]:k.t==='tunggu'?TUNGGU[j]:K[k.t],
  judul={awal:'Kenalan dengan '+K.n,tunggu:K.n+' menunggu',balik:K.n+' kembali',pamit:K.n+' pamit',juara:K.n+' juara!'}[k.t]||(b?K.n+' mulai bosan':K.n+' naik tangga'),akhir=k.t==='juara',kunci=!akhir&&j!=='juara'&&halang(j),kaki=akhir?'Dari iseng sampai juara. Yang membuatnya balik bukan harga, tapi selalu ada yang dikejar.':k.t==='pamit'?'Dia pergi karena tidak punya alasan untuk balik. Beri dia tujuan, mungkin dia kembali.':kunci?`Yang dia tunggu: ${TNAMA[j]}, ${kunci}.`:`Yang dia butuhkan ${buruk?'sekarang':'berikutnya'}: ${TNAMA[j]}.`;
 return`<div class="kis${buruk?' bsn':akhir?' jwr':''}"><img src="${fotoK(K,k.s.length)}" alt=""><div><small>Cerita pemain</small><h3>${judul}</h3><p>${T}</p></div><ol>${[...TANGGA.map(([x,n])=>[n,k.s.includes(x)]),['Juara',akhir]].map(([n,y])=>`<li class="${y?'ya':''}">${n}</li>`).join('')}</ol><p class="kk1">${kaki}</p>${akhir||k.t==='pamit'?`<p class="kk2">${akhir?'Ceritamu sendiri sudah sampai mana?':'Pernah merasa begini juga? Mungkin kamu bukan bosan padel, cuma belum punya target.'} <a href="${PROG.papan.p[2]}" target="_blank" rel="noopener">${PROG.papan.p[3]}</a></p>`:''}</div>`}
// satu baris di layar Rencana: siapa yang sedang menunggu apa
function tungguKisah(L){const k=G.kis,K=k&&KISAH[k.i];if(!K||G.pst||k.t==='tamat'||k.t==='juara')return'';const j=tujuanK(k),x=j==='juara'?'turnamen':j;if(!terbuka(x))return'';
 return`<p class="tk1">${L.includes(x)||jalan(x)?`${K.n} sudah tanya jam berapa mulai.`:k.pergi?`${K.n} mungkin balik kalau ada ${TNAMA[j]}.`:`${K.n} menunggu ${TNAMA[j]}. ${TUNGGU[j]}`}</p>`}

// ---------- nasihat kedua: court sepi, mertua menyarankan turun harga
EVENTS.push({k:'nasihat',first:1,when:()=>!G.pst&&!G.nas2&&G.month>=3&&G.occL<.5,t:'Mertua menelepon: "Kok kosong?"',
 get b(){return`${G.nas==='klub'?'"Katanya klub. Klub apa yang isinya cicak?" ':''}"Kosan Bapak kalau kosong, ya sewanya diturunkan. Langsung penuh. Apa susahnya?"`},
 o:[['Turunkan tarif 20%',()=>{G.nas2=1;const a=impas(G,G.price);G.price=Math.max(100,Math.round(G.price*.8/5)*5);const b=impas(G,G.price);return`Tarif jadi Rp${G.price} rb. Seminggu agak ramai, lalu lapangan sebelah ikut turun dan penyewanya pindah lagi. Supaya impas, court sekarang harus terisi ${Math.round(b*100)}%, tadinya ${Math.round(a*100)}%.`}],
  ['Tanya pemain kenapa mereka berhenti',()=>{G.nas2=1;semuaPuas(1);const x=alasanPergi().find(x=>KUNCI[x.k]);return x?`Tidak ada yang menyebut harga duluan. Yang paling sering: "${PERGI[x.k].q}"\n\n${BOSAN} Coba ${KUNCI[x.k].n}.`:'"Tempatnya enak kok, Bos. Tujuannya juga ada. Kurang ramai saja." Berarti tinggal mengajak lebih banyak orang.'}],
  ['Ajak mertua main satu match',()=>{G.nas2=1;G.member+=1;return'Beliau kalah 6-0. Besok paginya sudah di depan gerbang, minta tanding ulang. "Bukan karena murah," katanya. "Bapak belum selesai sama orang itu."'}]]});
