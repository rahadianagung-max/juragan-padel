// ---------- Sirkuit Nusantara: punya 4 court, boleh pitching ke PDPI untuk jadi tuan rumah satu seri
// PDPI, syarat, biaya, dan penilaiannya karangan game. Panelnya dibuat serius; yang ditertawakan selalu si juragan.
// G.sir: n kali jadi tuan rumah, st 1 = hak tuan rumah di tangan, mulai/batas = bulan boleh digelar, lagi = bulan boleh pitching lagi, p kali pitching
const SIRB={court:4,pitch:15,jeda:3,ulang:6};
const sirG=()=>G.sir||(G.sir={n:0,st:0,mulai:0,batas:0,lagi:0,p:0});
PROG.sirnas={n:'Tuan rumah Sirnus',s:'Sirnus',c:130,w:2,cd:4,col:'#b3122a',d:'Satu seri Sirkuit Nusantara di tempatmu. Seminggu persiapan, seminggu tanding. Semua court dipakai atlet dari berbagai kota.',e:'Satu negara menonton, nama melonjak'};
RASA.sirnas=[-6,18,8,-12];NAMA.sirnas='jadi tuan rumah Sirnus';KOMEN.sirnas=['Atlet nasional main di court yang biasa saya pakai kalah.','Seminggu nggak bisa booking. Katanya demi bangsa.'];
const acara=()=>jalan('turnamen')||jalan('sirnas');
// kesiapan 0-1 per hal, sama bobotnya; ini yang bisa disiapkan pemain sebelum pitching
const siapSir=()=>[
 ['Jumlah court',lim(.6+(G.courts-4)*.2,0,1),`${G.courts} court`,'Tambah court di tab Bangun.'],
 ['Pengalaman turnamen',(G.pernah.turnamen?.55:0)+(G.pernah.turnamen&&G.month-G.turM<=4?.25:0)+(sirG().n?.2:0),G.pernah.turnamen?G.month-G.turM<=4?'Masih hangat':'Sudah lama':'Belum pernah','Gelar turnamen sendiri dulu.'],
 ['Data level pemain',(G.papan?.6:0)+(jalan('regular')||G.siapL.includes('regular')?.4:0),G.papan?jalan('regular')||G.siapL.includes('regular')?'Lengkap':'Tanpa liga':'Tidak ada','Pasang Leaderboard dan jalankan Liga Trekkr.'],
 ['Fasilitas',lim((nFas()+(G.atap?1.5:0))/5,0,1),`${nFas()} fasilitas${G.atap?', beratap':''}`,'Tambah fasilitas di tab Bangun.'],
 ['Nama dan kepuasan',lim(G.fame/140+rataPuas()/200,0,1),`Puas ${Math.round(rataPuas())}%`,'Naikkan nama lewat promosi dan jaga pemain tetap puas.']];
const nilaiSiap=()=>siapSir().reduce((s,x)=>s+x[1],0)*15+Math.min(3,Math.ceil((G.atlet||0)/2))*3+(jabat()?10:0);
const peluangSir=()=>{const v=nilaiSiap()+10-3*Math.min(3,sirG().n);return v<60?['Kecil','bad']:v<72?['Lumayan','']:['Besar','ok']};
const alasanSir=()=>{const s=sirG();return!terbuka('sirnas')?'Level '+FITUR.sirnas:G.courts<SIRB.court?`Butuh ${SIRB.court} court`:G.month<s.lagi?`Bisa lagi bulan ${s.lagi}`:G.cash<SIRB.pitch?'Uang kurang':''};
// hak tuan rumah hangus kalau tidak digelar; selama juragan bertugas di cabang, batasnya ikut mundur
function cekSir(){const s=sirG();if(!s.st)return;if(G.pst){s.batas=Math.max(s.batas,G.month+1);return}if(G.month>s.batas){s.st=0;s.lagi=G.month+SIRB.ulang;nama(-12);ask('Hak tuan rumah pindah','Tiga bulan kamu bilang "sebentar lagi". Seri Sirnus-nya akhirnya dipindah ke kota lain.',[['Terima dengan lapang dada',()=>`Spanduk selamat datangnya kamu balik, jadi taplak meja kasir. Bisa pitching lagi bulan ${s.lagi}.`]]);return true}}
function kartuSir(kartu){if(G.pst||G.month<2)return'';const s=sirG();
 if(jalan('sirnas')||s.st)return`<h3>Sirkuit Nusantara</h3><p class="note">${G.month<s.mulai?`Kamu terpilih! Bisa digelar mulai bulan ${s.mulai}, paling lambat bulan ${s.batas}.`:`Kamu terpilih! Gelar paling lambat bulan ${s.batas}, atau haknya pindah ke kota lain.`}</p><div class="pk">${kartu('sirnas')}</div>`;
 if(!terbuka('sirnas'))return segera('sirnas')?`<h3>Sirkuit Nusantara</h3><div class="pk">${kunciL('Pitching ke PDPI','sirnas')}</div>`:'';const x=alasanSir(),p=peluangSir();return`<h3>Sirkuit Nusantara</h3><p class="note">${G.courts<SIRB.court?`Dengan ${SIRB.court} court kamu boleh pitching ke PDPI (Persatuan Drama Padel Indonesia) untuk jadi tuan rumah.`:`Pitching ke PDPI (Persatuan Drama Padel Indonesia) untuk jadi tuan rumah. Tidak memakai jatah program.${s.n?` Sudah ${s.n}x jadi tuan rumah.`:''}`}</p><div class="pk"><button id="pit" ${x?'disabled':''}><b>Pitching ke PDPI</b><em>${x||rp(SIRB.pitch)}</em><span>${G.courts<SIRB.court?`Court-mu baru ${G.courts}.`:`Peluang menang: ${p[0].toLowerCase()}. Ketuk untuk cek kesiapan.`}</span></button></div>`}
const pasangSir=()=>{if($('pit'))$('pit').onclick=bukaPit};
const NOTSIR='<p class="note">PDPI, Sirkuit Nusantara, dan penilaiannya karangan game ini.</p>';
function bukaPit(){const S=siapSir(),p=peluangSir(),l=[...S].sort((a,b)=>a[1]-b[1])[0];
 const m=bukaS(`<h2>Siap jadi tuan rumah?</h2><p>Panel PDPI (Persatuan Drama Padel Indonesia) menilai lima hal ini, lalu memberi tiga pertanyaan. Dua kota lain juga ikut.</p><div class="ks" style="margin:0 0 12px">${S.map(x=>`<div class="ms"><b>${x[0]}</b><span>${x[2]}</span><i><u class="${x[1]>=.8?'ok':''}" style="width:${lim(x[1]*100,3,100)}%"></u></i></div>`).join('')}<p>Peluang ${p[0].toLowerCase()}. ${l[1]<.8?`Paling lemah: ${l[0].toLowerCase()}. ${l[3]}`:'Semua sudah kuat, tinggal jangan salah ngomong.'}${G.atlet?` ${G.atlet} atlet junior binaanmu ikut menambah nilai.`:''}</p></div>${NOTSIR}<button class="btn ch" id="sa">Kirim proposal (${rp(SIRB.pitch)})</button><button class="btn ch alt" id="sx">Nanti dulu</button>`);
 $('sx').onclick=tutupS;$('sa').onclick=()=>{const s=sirG();money(-SIRB.pitch);s.lagi=G.month+SIRB.jeda;s.p++;save();hud();PT={v:nilaiSiap(),q:[...TANYA].sort(()=>Math.random()-.5).slice(0,3),i:0,h:''};snd('qm');tanyaPit()}}
// jawaban: [tulisan, nilai, reaksi]. Mengaku punya yang tidak dimiliki itu judi
let PT=null;
const bual=(ya,a,b,c)=>ya?[8,a]:Math.random()<.35?[4,b]:[-8,c],judi=(a,b)=>Math.random()<.45?[7,a]:[-5,b];
const TANYA=[
 {t:'Kalau hujan, pertandingannya bagaimana?',o:[
  ['Court kami beratap',()=>bual(G.atap,'Panel menengok ke atas. Memang ada atapnya. Semua mengangguk.','Panel percaya. Kamu langsung mencari nomor tukang atap.','Panel minta foto atapnya. Kamu mengirim foto langit.')],
  ['Ada jadwal cadangan dan tim pel',()=>[4,'Tim pelnya Mas Udin. Panel mencatat namanya dengan hormat.']],
  ['Kami punya pawang langganan',()=>judi('Hari itu mendung, lalu mendadak cerah. Panel berhenti bertanya.','Pawangnya ikut hadir. Di luar hujan deras.')]]},
 {t:'Bagaimana memastikan peserta tidak salah kelas?',o:[
  ['Kami punya data level dari leaderboard',()=>bual(G.papan,'Kamu tunjukkan Trekkr Leaderboard. Ada yang bertanya cara daftarnya.','Kamu bilang datanya "sedang sinkron". Lolos.','Kamu membuka spreadsheet. Isinya jadwal piket.')],
  ['Seleksi dulu, plus surat pernyataan',()=>[4,'Suratnya bermeterai. Siluman padel paling takut meterai.']],
  ['Kelihatan dari sepatunya',()=>judi('Kamu menebak level satu panelis dari sepatunya, dan benar.','Panelis melihat sepatunya sendiri, lalu mencoret sesuatu.')]]},
 {t:'Pernah mengurus turnamen dengan banyak peserta?',o:[
  ['Pernah, ini laporannya',()=>bual(G.pernah.turnamen,'Undian, jadwal, dan skornya rapi semua. Panel berhenti di foto podium.','Yang kamu tunjukkan foto lomba 17 Agustus. Untung ada raketnya.','Laporannya satu halaman, isinya "alhamdulillah lancar".')],
  ['Belum sebesar ini, tapi timnya siap',()=>[4,'Jujur itu jarang di ruangan ini. Panel mencatatnya.']],
  ['Kami biasa mengurus hajatan 1.000 tamu',()=>judi('Panel tertawa. Ternyata logistiknya memang mirip.','Panel bertanya di mana wasitnya. Kamu menjawab, "Di meja prasmanan."')]]},
 {t:'Kalau ada atlet cedera?',o:[
  ['Ada fisioterapi di tempat',()=>bual(G.up.fisio,'Panel melihat ruangannya. Satu panelis sekalian periksa pinggang.','Panel tidak sempat mengecek. Kamu mendadak jago mengganti topik.','Ruang fisionya ternyata gudang bola. Panel duduk di ember.')],
  ['Kerja sama dengan klinik terdekat',()=>[4,'Kliniknya 400 meter. Panel suka angka yang jelas.']],
  ['Minyak urut dan doa',()=>judi('Satu panelis diam-diam minta merek minyaknya.','Panel minta jawaban lain. Kamu menawarkan balsem.')]]},
 {t:'Dananya dari mana?',o:[
  ['Kas kami cukup',()=>bual(G.cash>=PROG.sirnas.c*2.5,'Kamu tunjukkan saldonya. Panel minta duduk lebih dekat.','Kamu bacakan angkanya sambil batuk. Tidak ada yang bertanya lagi.','Panel melihat saldonya, lalu menawarkanmu minum.')],
  ['Gabungan sponsor, tiket, dan pendaftaran',()=>[4,'Tabelnya rapi. Kolom "lain-lain" untung tidak ditanyakan.']],
  ['Mertua sudah setuju',()=>judi('Mertuamu menelepon saat itu juga. Suaranya sangat meyakinkan.','Mertuamu ternyata belum diberi tahu.')]]},
 {t:'Parkir dan akses untuk tamu dari luar kota?',o:[
  ['Parkir kami gratis',()=>bual(G.parkir===0,'Panel tadi memang parkir gratis. Poin penuh.','Tidak ada panelis yang bawa mobil hari itu.','Satu panelis mengeluarkan karcis parkirmu dari saku.')],
  ['Ada bus antar-jemput dari hotel',()=>[4,'Busnya dipinjam dari rombongan ziarah. Kursinya empuk.']],
  ['Tukang parkir liarnya hafal semua mobil',()=>judi('Dia membantu panel keluar parkiran dengan sempurna.','Dia masuk ruangan dan meminta dua ribu.')]]}];
function tanyaPit(){const q=PT.q[PT.i],m=bukaS(`<h2>Pertanyaan ${PT.i+1} dari 3</h2>${PT.h?`<p class="note">${PT.h}</p>`:''}<p>"${q.t}"</p>${q.o.map((o,i)=>`<button class="btn ch${i?' alt':''}" data-jw="${i}">${o[0]}</button>`).join('')}`);
 m.querySelectorAll('[data-jw]').forEach(b=>b.onclick=()=>{const[v,h]=q.o[b.dataset.jw][1]();PT.v+=v;PT.h=h;PT.i++;snd(v>0?'pok':'bad');PT.i<3?tanyaPit():hasilPit()})}
const SAINGS=['Smash-terpiece Court','Padel Tengah Sawah','Court Belakang Mal','Padel Pinggir Tol','Lob-ster Padel','Court Bekas Kolam'];
function hasilPit(){const s=sirG(),v=Math.round(lim(PT.v+rnd(-5,5),5,99)),pool=SAINGS.filter(n=>n!==G.merek).sort(()=>Math.random()-.5),T=[[merek(),v,1],...[0,1].map(i=>[pool[i],Math.round(rnd(45,80)+3*Math.min(3,s.n)),0])].sort((a,b)=>b[1]-a[1]||b[2]-a[2]),ok=T[0][2],h=PT.h;PT=null;
 if(ok){s.st=1;s.mulai=G.month+1;s.batas=G.month+3;nama(6);if(jabat())ktUbah(0,14);const p=puasG();p.kompetitif=lim(p.kompetitif+5,3,99);sinkron()}save();snd(ok?'seru':'bad');
 const l=siapSir().sort((a,b)=>a[1]-b[1])[0];
 const m=bukaS(`<h2>${ok?'Kamu tuan rumah Sirnus!':'Belum rezeki'}</h2><p class="note">${h}</p><div class="struk" style="margin:0 0 14px">${T.map((x,i)=>`<div${x[2]?' style="font-weight:800"':''}><span>${i+1}. ${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div><p>${ok?`${jabat()?'Ketua PDPI-nya kamu, tuan rumahnya kamu. Semua panelis pura-pura kaget, dan dugaan KKN naik.':'Mas Udin sujud syukur di garis servis.'} Gelar serinya antara bulan ${s.mulai} dan ${s.batas} dari tab Program. Siapkan ${rp(PROG.sirnas.c)}.`:`${T[0][0]} yang terpilih. Titik terlemahmu ${l[0].toLowerCase()}. ${l[3]} Bisa pitching lagi bulan ${s.lagi}.`}</p><button class="btn" id="bt">Lanjut</button>`);$('bt').onclick=tutupS}
// ---------- pelaksanaan
function mulaiSir(){const s=sirG();s.st=0;s.lagi=G.month+SIRB.ulang;nama(10);say('Kontingen pertama tiba. Kopernya lebih banyak dari court-mu.')}
const pasangSirN=g=>Math.round(g.courts*11+g.fame*.12),uangSir=g=>({daftar:pasangSirN(g)*.6,tiket:g.courts*7*(.6+g.fame/110),spon:45*(.6+g.fame/110)});
const jmlSir=g=>{const u=uangSir(g);return u.daftar+u.tiket+u.spon};
// dua kejadian selama seri; q menambah atau mengurangi mutu acara
const DSIR=[
 {k:'lampu',t:'Lampu court 2 kedip-kedip',b:'Skor 5-5, 40-40. Lampunya ikut tegang. Kedua pasangan menatapmu.',w:['Mantan Tenis','Bapak Kompetitif'],s:['Ini disko?','Ulang poinnya!'],o:[['Panggil teknisi kilat',8,.08,[1,5,2,2],'Teknisinya datang 6 menit, pakai sandal. Seluruh tribun berdiri tepuk tangan.'],['Pindah ke court sebelah',0,0,[0,1,0,0],'300 penonton pindah bersamaan. Yang di depan jadi di belakang, dan sebaliknya.'],['Bilang ini efek panggung',0,-.1,[2,-7,4,-2],'Penonton suka. Wasitnya tidak.']]},
 {k:'hotel',t:'Kamar hotel kurang 14',b:'Rombongan dari tiga kota datang bersamaan. Hotelnya mengira padel itu nama travel.',w:['Tim HRD','Geng Arisan'],s:['Kami berdelapan','Kasurnya satu?'],o:[['Sewakan vila',12,.08,[0,4,4,1],'Vilanya ada kolam. Dua atlet hampir lupa bertanding.'],['Titipkan ke rumah member',0,.03,[3,3,6,0],'Member rebutan jadi tuan rumah. Satu atlet dijodohkan dengan keponakan Bu RT.'],['Gelar kasur di lobi',0,-.1,[-2,-6,1,-5],'Lobi jadi posko mudik. Ada yang antre mandi jam 4 pagi.']]},
 {k:'garis',t:'Protes garis di semifinal',b:'Bolanya masuk atau keluar? Satu tribun punya rekaman, sudutnya beda semua.',w:['Bapak Kompetitif','Founder Startup'],s:['MASUK!','KELUAR!'],o:[['Serahkan penuh ke wasit',0,.06,[0,6,0,2],'Wasit memutuskan dalam 5 detik. Grup WA membahasnya 5 minggu.'],['Pasang kamera garis',10,.1,[1,8,2,2],'Rekamannya jelas: bolanya keluar, dan di pojok ada orang curi gorengan.'],['Tanya penonton',0,-.12,[1,-9,5,-3],'Tribun kiri bilang masuk. Tribun kanan bilang kiri bohong.']]},
 {k:'pejabat',t:'Sambutan sudah 40 menit',b:'Tamu kehormatan masih di halaman 3 dari 9. Atlet sudah pemanasan dua kali.',w:['Founder Startup','Tim HRD'],s:['Dan yang ketujuh...','Zzz'],o:[['Putar musik pelan-pelan',0,.05,[2,4,4,2],'Seperti di acara penghargaan. Beliau mengira itu tanda hormat, lalu turun dengan bangga.'],['Kasih raket, ajak servis pertama',2,.08,[4,2,6,1],'Servisnya masuk! Beliau minta diulang empat kali buat difoto.'],['Tunggu saja',0,-.08,[-3,-5,-3,-4],'Selesai menit ke-71. Penonton sudah memesan makan siang kedua.']]},
 {k:'jajan',t:'Penonton protes harga air',b:'Air mineral dijual Rp25 ribu. Ada yang bilang lebih murah minum air shower.',w:['Selebgram','Mantan Tenis'],s:['Emas cair?','Saya puasa saja'],o:[['Bagikan air gratis',9,.07,[6,3,5,4],'Antreannya lebih panjang dari antrean tiket final.'],['Turunkan jadi Rp8 ribu',0,.03,[3,1,2,2],'Harga dunia nyata. Penonton terharu.'],['Namai "air edisi nusantara"',0,-.08,[-4,-3,1,-4],'Terjual 11 botol. Sembilan dibeli kolektor.']]}];
function dramaSir(T){const d=pilihP(DSIR.filter(x=>x.k!==T.d1),x=>'s:'+x.k);catatP('s:'+d.k);if(T.d1)T.d2=d.k;else T.d1=d.k;R.drAt=1e9;
 ask(d.t,d.b,d.o.map(([l,c,q,p,h])=>[l+(c?` (Rp${c}\u00a0jt)`:''),()=>{const P=puasG();if(c)money(-c);T.q=(T.q||0)+q;GK.forEach((g,i)=>P[g]=lim(P[g]+p[i],3,99));sinkron();hud();return h}]),{w:d.w,s:d.s});return true}
function juaraSir(p){const s=sirG(),q=lim(1+(p.q||0)+rnd(-.08,.08),.7,1.3),u=uangSir(G),ps=pasangSirN(G),A=[...TIM].sort(()=>Math.random()-.5),sk=one(['6-4, 3-6, 7-5','7-6, 6-7, 7-6','6-3, 6-4','4-6, 6-2, 6-4']);u.spon*=q;u.tiket*=q;const t=u.daftar+u.tiket+u.spon,n0=G.fame,mb=Math.round(ps*.4*q);
 s.n++;G.cash+=t;R.log.masuk+=t;R.log.pasang=ps;G.turM=G.month;nama(26*q);G.member+=mb;G.buzz=(G.buzz||0)+.22*q;G.gaung=gaungE();rate(q>=.95?.15:-.05);R.log.hasil.push(`Tuan rumah Sirnus: ${ps} pasangan, +${mb} member`);snd('seru');
 bukaS(`<h2>Juara Sirnus: ${A[0]}!</h2><p>Final lawan ${A[1]}, ${sk.split(', ').map(x=>`<span style="white-space:nowrap">${x}</span>`).join(', ')}. ${q>=1.1?'Acaranya rapi sekali. Kota lain menelepon, minta diajari.':q>=.95?'Acaranya lancar. Yang hilang cuma dua kursi dan satu wasit garis, wasitnya sudah ketemu.':'Acaranya selesai, walau rundown-nya sudah jadi legenda.'} Nama naik ${Math.round(G.fame-n0)}, +${mb} member.</p><div class="struk" style="margin:0 0 14px"><div><span>Daftar ${ps} pasangan</span><b>${rp(u.daftar)}</b></div><div><span>Tiket dan bazar</span><b>${rp(u.tiket)}</b></div><div><span>Sponsor seri</span><b>${rp(u.spon)}</b></div></div>${promoBox(['Mau bikin turnamen klub sendiri?','Yang ini cuma simulasi. Kalau turnamen klubmu beneran, pakai turnamenpadel.com.'],tautP('turnamen','sirnus'))}<button class="btn" id="bt">Tutup acara</button>`);$('bt').onclick=()=>{$('modal').hidden=true;paused=false;last=0;tray()}}
