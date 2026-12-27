// ---------- perayaan modal kembali: bank, mertua, investor, dan bank tiap cabang dirayakan sekali saat uangnya sudah balik
// G.ray: yang sudah dirayakan. Simpanan lama yang sudah lunas sebelum fitur ini ada dianggap sudah dirayakan
STAF.push({n:'Mas Bank',h:'short',hc:'#14213d',sk:'#dba377',baju:'#1667c7',alat:'nota'},{n:'Ibu Mertua',h:'hijab',hc:'#0f766e',sk:'#c98d5e',baju:'#d9487d',alat:'nota'},{n:'Om Investor',h:'short',hc:'#8a8f98',sk:'#cf9768',baju:'#2b2f3a',kaca:1,alat:'nota'});
const BALIK={
 bank:()=>G.pinjam.bank>0&&G.bank<.05,
 mertua:()=>G.pinjam.mertua>0&&G.mertua<.05,
 janji:()=>G.pinjam.inv>0&&G.pinjam.t==='janji'&&G.invT!=='janji',
 bagi:()=>G.pinjam.inv>0&&G.pinjam.t==='bagi'&&G.pinjam.bagi>=G.pinjam.inv-.05,
 bank2:()=>G.bank2A>0&&!(G.bank2>.05)};
const sudahBalik=()=>G.pinjam?Object.keys(BALIK).filter(k=>BALIK[k]()):[];
// cabang yang utangnya lunas; tandanya (v.rb) ikut cabangnya, jadi hilang kalau cabangnya dijual
const cabLunas=()=>G.cab.filter(v=>v.bankP>0&&!(v.bank>.05)&&!v.rb),cabR=k=>k.startsWith('cab_')&&G.cab.find(v=>v.k===k.slice(4));
function siapRaya(){if(!G.pinjam)return;if(!G.ray){G.ray={};for(const k of sudahBalik())G.ray[k]=1}if(!G.rayC){G.rayC=1;for(const v of cabLunas())v.rb=1}}
const antreRaya=()=>{siapRaya();return G.ray?[...sudahBalik().filter(k=>!G.ray[k]),...cabLunas().map(v=>'cab_'+v.k)]:[]};
const NRAYA={bank:'Utang bank',mertua:'Uang mertua',janji:'Uang investor',bagi:'Modal investor',bank2:'Pinjaman kedua'};
// c: biaya, n: popularitas, p: kepuasan. Pesta besar biayanya ikut jumlah court
const RAYA={
 bank:{t:'Utang bank lunas!',w:['Mas Bank','Juragan'],s:['Kami kehilangan Kakak','Saya tidak'],
  b:()=>`${rp(G.pinjam.bank)} sudah kembali semua${G.pinjam.bunga>=1?`, ditambah bunga ${rp(G.pinjam.bunga)}`:''}. Bank mengirim karangan bunga. Tulisannya "Turut Berduka Cita atas Berakhirnya Cicilan Anda".`,
  o:[['Potong tumpeng bentuk raket, undang semua pemain',1,5,4,'Raketnya habis duluan, gagangnya tersisa. Semua pemain pulang bawa kotak nasi dan cerita bahwa padel ternyata bisa lunas.'],
   ['Bakar surat utangnya di depan court',2,2,1,'Ternyata yang dibakar fotokopinya. Yang asli masih di bank, tapi asapnya tetap terasa merdeka.'],
   ['Bingkai surat lunasnya, pajang di kasir',0,1,0,'Tiap ada yang bayar sewa, kamu menunjuk bingkainya. Sudah tiga orang pura-pura terharu.']]},
 mertua:{t:'Uang mertua lunas!',w:['Ibu Mertua','Juragan'],s:['Ibu hitung dulu, ya','Sudah tiga kali, Bu'],
  b:()=>`${rp(G.pinjam.mertua)} kembali utuh, tanpa bunga. Untuk pertama kalinya di grup keluarga namamu disebut lengkap, bukan "yang main padel itu".`,
  o:[['Pesta keluarga besar di court',1,4,5,'Empat puluh dua sepupu datang, dua yang bisa main. Pemain lain ikut makan dan sekarang memanggil beliau "Ibu" juga.'],
   ['Belikan Ibu raket dan sepatu baru',4,1,2,'Dipakai besoknya, jam 6 pagi, lawan anak SCBD. Anak SCBD-nya minta istirahat.'],
   ['Sungkem dan ucapkan terima kasih',0,0,1,'"Iya, Nak." Beliau diam sebentar. "Kapan buka cabang dekat rumah Ibu?"']]},
 janji:{t:'Investor sudah dibayar lunas!',w:['Om Investor','Juragan'],s:['Mau putaran kedua?','Mau pulang, Om'],
  b:()=>`Modal ${rp(G.pinjam.inv)} sudah kembali jadi ${rp(G.pinjam.inv*1.5)}, persis seperti janjimu. Beliau terharu. Dari sembilan usaha yang dimodali, baru kamu yang masih mengangkat telepon.`,
  o:[['Gelar malam apresiasi, lengkap dengan cek raksasa',1,6,3,'Ceknya tidak muat di pintu, jadi difoto di parkiran. Fotonya masuk tiga grup alumni dan satu undangan seminar.'],
   ['Ajak beliau main satu match perpisahan',2,2,2,'Beliau kalah 6-1 dan menyebutnya "koreksi sehat". Penontonnya ramai.'],
   ['Kirim bukti transfer dan stiker jempol',0,1,0,'Dibalas stiker jempol juga. Transaksi terbesar dalam hidupmu ditutup dengan dua jempol.']]},
 bagi:{t:'Modal investor sudah balik!',w:['Om Investor','Juragan'],s:['Sekarang tinggal cuan','Cuan siapa, Om?'],
  b:()=>`Total bagi hasil yang kamu setor sudah melewati modalnya, ${rp(G.pinjam.inv)}. ${G.invW?`Mulai sekarang bagiannya ${Math.round(G.invW[1]*100)}%, dan ${Math.round(100-G.invW[1]*100)}% laba jadi milikmu.`:'Bagi hasilnya tetap jalan sesuai perjanjian.'} Beliau menyebutnya "kemitraan". Kamu menyebutnya halaman empat, huruf kecil.`,
  o:[['Gelar syukuran balik modal bareng pemain',1,6,3,'Beliau pidato 40 menit tentang visi. Pemain bertahan karena ada sate.'],
   ['Kasih beliau plakat "Investor Paling Sabar"',2,2,1,'Plakatnya dipajang di ruang tamunya, di sebelah plakat dari usaha es kepal.'],
   ['Rayakan sendiri di pojok court',0,0,1,'Kamu, segelas es teh, dan lampu yang belum dimatikan. Mas Udin ikut duduk tanpa bertanya.']]},
 bank2:{t:'Pinjaman kedua juga lunas!',w:['Mas Bank','Juragan'],s:['Yang ketiga, Kak?','Jangan mulai, Mas'],
  b:()=>`${rp(G.bank2A)} kembali semua. Di bank, fotomu dipajang di dinding. Bukan dinding yang itu, dinding nasabah teladan.`,
  o:[['Syukuran sate bareng semua pemain',1,5,4,'Dua ratus tusuk habis dalam satu set. Tusuknya dipakai mencatat skor.'],
   ['Traktir semua yang main hari ini es teh',2,2,2,'Yang main hari ini mendadak 60 orang. Sebagian tidak membawa raket.'],
   ['Tepuk tangan sendiri, lanjut kerja',0,0,0,'Tepuk tangannya pelan, tapi tulus.']]}};
const RKOTA={
 makassar:'Mas Bank datang mengantar surat lunas, lalu diajak makan coto. Suratnya baru diserahkan setelah mangkuk ketiga.',
 bandung:'Mas Bank terlambat dua jam karena macet, lalu terlambat lagi karena mampir ke factory outlet. Surat lunasnya dibungkus tas belanja.',
 jakarta:'Surat lunasnya dikirim lewat kurir. Kurirnya sempat nyasar, karena di jalan yang sama ada tujuh lapangan padel.',
 surabaya:'Mas Bank datang jam 1 siang dan langsung diajak main. Surat lunasnya basah, tapi tanda tangannya masih terbaca.',
 bali:'Mas Bank datang mengantar surat lunas, lalu memperpanjang dinasnya seminggu. Alasannya "verifikasi lapangan". Lapangannya di pantai.'},
RMGR={keponakan:'Keponakanmu mengaku dari awal sudah yakin. Ibunya yang menyuruh.',gym:'Manajermu langsung menawari petugas banknya member tahunan.',pro:'Manajermu menyiapkan laporan pelunasan 40 slide. Slide terakhirnya cuma bertuliskan "Akhirnya".'};
const kartuCabR=v=>({t:`Utang cabang ${KOTA[v.k].n} lunas!`,w:['Mas Bank','Juragan'],s:['Buka cabang lagi, Kak?','Saya baru napas'],
 b:()=>`${rp(v.bankP*48)} sudah kembali setelah 48 kali cicilan. ${RKOTA[v.k]} ${RMGR[v.m]}`,
 o:[[`Pesta besar di court ${KOTA[v.k].n}`,1,6,0,'Semua pemain diundang, dan yang datang dua kali lipatnya. Sisanya mengaku pemain bulan depan.'],
  ['Traktir manajer dan semua karyawannya',3,2,0,'Mereka pilih tempat yang paling mahal, lalu minta notanya atas nama pusat.'],
  ['Kirim ucapan selamat di grup karyawan',0,1,0,'Dibalas 14 stiker dan satu pertanyaan soal bonus. Pertanyaannya kamu balas pakai stiker.']]});
const biayaRaya=(c,v)=>c===1?6+(v?v.n:G.courts)*4:c;
const namaR=(v,n)=>{if(!v||v===cabKu())nama(n);else v.fame=lim(v.fame+n,0,100)},namaBalik=k=>cabR(k)?'Utang cabang '+KOTA[k.slice(4)].n:NRAYA[k];
// dipanggil di awal Rencana, atau langsung saat pemain melunasi sendiri. Satu per satu kalau lunasnya bersamaan
function cekRaya(){const k=antreRaya()[0];if(!k)return false;const v=cabR(k),x=v?kartuCabR(v):RAYA[k],t=totalUtang(),habis=k!=='bagi'&&k!=='bep'&&t.awal&&t.sisa<.05&&antreRaya().length===1;if(v)v.rb=1;else G.ray[k]=1;if(mode==='plan')gambarRencana();ukur('modal_kembali',{sumber:k,bulan:G.month});snd('seru');
 ask(habis?'Merdeka dari cicilan!':x.t,x.b()+(habis?`\n\nIni pinjaman terakhirmu. ${bagiHasil()?'Yang tersisa hanya bagi hasil investor.':'Mulai bulan ini tidak ada cicilan lagi.'}`:''),
  x.o.map(([l,c,n,p,h])=>[l,biayaRaya(c,v),n,p,h]).filter(o=>!o[1]||G.cash>=o[1]).map(([l,c,n,p,h])=>[l+(c?` (${rp(c)})`:' (gratis)'),()=>{if(c)money(-c);if(n)namaR(v,n);if(p)semuaPuas(p);konfeti();return h+(n?`\n\nPopularitas${v?' cabang '+KOTA[v.k].n:''} +${n}.`:'')}]),{w:x.w,s:x.s,fx:k==='bagi'||k==='bep'?'balik':'lunas'});
 konfeti();if(mode!=='play')save();return true}
// kabar kecil di laporan akhir bulan; pestanya menunggu di layar Rencana
const kabarRaya=()=>{const L=antreRaya();return L.length?`<p class="rya">${L.map(namaBalik).join(' dan ')} sudah kembali semua! Siapkan tumpeng, kita rayakan sebelum buka bulan ini.</p>`:''};
// tumpeng dan umbul-umbul di panggung kartu
function umbulR(c,w,h,t){const W5=['#e3222b','#ffc91f','#2fbf78','#1667c7','#fff'];c.lineWidth=1.5;c.strokeStyle='#14213d';
 for(let i=0;i<13;i++){const a=w*i/12,b=h*.36+Math.sin(i/12*Math.PI)*9;c.fillStyle=W5[i%5];c.beginPath();c.moveTo(a-7,b);c.lineTo(a+7,b);c.lineTo(a+Math.sin(t*3+i)*1.5,b+12);c.closePath();c.fill();c.stroke()}}
function pestaR(c,w,h,t,s){const y=0,x=0;c.save();c.translate(w/2,h-10);if(h<125)c.scale(.78,.78);c.lineWidth=1.5;c.strokeStyle='#14213d';
 c.fillStyle='#0b8a4d';c.beginPath();c.ellipse(x,y,31,7,0,0,7);c.fill();c.stroke();c.fillStyle='#ffc91f';c.beginPath();c.moveTo(x-19,y-2);c.quadraticCurveTo(x-6,y-26,x,y-40);c.quadraticCurveTo(x+6,y-26,x+19,y-2);c.closePath();c.fill();c.stroke();
 for(const[a,q]of[[-24,'#e3222b'],[-14,'#7a4a2b'],[14,'#7a4a2b'],[24,'#e3222b']]){c.fillStyle=q;c.beginPath();c.arc(x+a,y-3,4,0,7);c.fill()}
 c.save();c.translate(x,y-40);c.rotate(Math.sin(t*2.5)*.05);c.beginPath();c.moveTo(0,2);c.lineTo(0,-17);c.stroke();c.fillStyle='#e3222b';c.beginPath();c.rect(-25,-19,50,16);c.fill();c.stroke();c.fillStyle='#fff';c.font='800 11px Lexend,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,-10.5);c.textBaseline='alphabetic';c.restore();c.restore()}
// konfeti di atas seluruh layar, tidak menghalangi ketukan, hilang sendiri
function konfeti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const o=$('konf');if(o)o.remove();const e=document.createElement('canvas');e.id='konf';e.setAttribute('aria-hidden','true');$('modal').parentNode.append(e);const w=e.width=e.clientWidth,h=e.height=e.clientHeight,c=e.getContext('2d'),W5=['#e3222b','#ffc91f','#2fbf78','#1667c7','#d9487d','#fff'],L=Array.from({length:90},(_,i)=>({x:rnd(0,w),y:rnd(-h*.6,-10),v:rnd(150,300),g:rnd(0,6),s:rnd(5,10),w:W5[i%6]}));let a=0;
 const f=ms=>{if(!e.isConnected)return;a=a||ms;const t=(ms-a)/1000;if(t>4)return e.remove();c.clearRect(0,0,w,h);c.globalAlpha=Math.min(1,(4-t)*1.5);for(const p of L){c.save();c.translate(p.x+Math.sin(t*2+p.g)*18,p.y+p.v*t);c.rotate(p.g+t*4);c.scale(1,Math.cos(t*6+p.g));c.fillStyle=p.w;c.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);c.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)}
