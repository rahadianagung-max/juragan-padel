// ---------- sepuluh ending rahasia. Di daftar semuanya "???" dengan satu isyarat; judulnya terbuka setelah ditemukan
// G.akh = kunci ending yang sudah ditemukan, ikut terbawa ke lapangan baru. Tiap ending tampil sekali, paling banyak satu tiap awal bulan.
// G.jj = pilihan drama yang pernah diambil {k+nomor: 1}; G.ak = penghitung bulan beruntun {p tanpa program, r rugi, d damai tanpa banting harga}
// Menemukan ending tidak mematikan lapangan: pemain boleh lanjut main atau mulai dari nol.
const AKH={program:9,rugi:3,nama:70,damai:12,tutupMata:3,bulan:60,beli:1500,beliM:18,beliJeda:8,loyal:.75};
STAF.push({n:'Bu Pengacara',h:'long',hc:'#2b1a12',sk:'#cf9768',baju:'#14213d',alat:'nota',kaca:1});
const jjG=()=>G.jj||(G.jj={}),akG=()=>G.ak||(G.ak={p:0,r:0,d:0}),akhG=()=>G.akh||(G.akh=[]);
const catatJj=(k,i)=>{if(!G.pst)jjG()[k+i]=1};
// pilihan "pura-pura tidak lihat" di tiap drama selingkuh
const TUTUPM={aniani:2,coachmurid:3,anicari:3,partnerterbaik:3,modus:2},matiin=()=>Object.keys(TUTUPM).filter(k=>jjG()[k+TUTUPM[k]]).length,
 pernahTegur=()=>Object.keys(TUTUPM).some(k=>[0,1,2,3].some(i=>i!==TUTUPM[k]&&jjG()[k+i]));
const lunasA=()=>totalUtang().sisa<.05,udinV=()=>jjG().udinviral0||jjG().udinviral1;
const ENDING=[
 {k:'jujur',t:'Akhirnya Jujur',y:'Jangan bikin apa-apa. Lihat saja nanti.',w:['Mas Udin','Anak Kos'],s:['Kamar 3, ada paket','Temboknya kok kaca?'],ya:()=>akG().p>=AKH.program,
  b:'Court-mu jadi 14 kamar. Penghuni kamar 3 protes, tembok kamarnya kaca semua. Papan namanya diganti: "Kos Padel, Khusus yang Pernah Optimis."'},
 {k:'udin',t:'Bos Baru, Pel Lama',y:'Hati-hati sama yang kerjanya paling rajin.',w:['Mas Udin','Juragan'],s:['Court 2 belum dipel','Siap, Bos Udin'],ya:()=>udinV()&&jjG().kurang0&&jjG().udinmanajer2,
  b:'Mas Udin membeli lapanganmu, tunai. Sumber dananya: jualan foto bareng, hadiah turnamen, dan gorengan. Kamu tetap dipekerjakan. Pelnya masih yang lama, belum pernah kamu ganti.'},
 {k:'oren',t:'Republik Oren',y:'Meong.',w:['oren','Mbak Kasir'],s:['Meong.','Kita kalah suara, Bos'],ya:()=>G.atur.oren&&jjG().anak0&&jjG().interogasi1,
  b:'Sekarang ada 31 kucing. Court 1 kotak pasir, court 2 tempat tidur, court 3 sengketa. Pendapatan naik tiga kali lipat. Tidak ada yang main padel.'},
 {k:'sebelah',t:'Musuh Seumur Hidup, Sah',y:'Bubur bisa mengubah segalanya.',w:['Pemilik Sebelah','Juragan'],s:['Namaku di depan','Sesuai abjad, dong'],ya:()=>G.damai&&akG().d>=AKH.damai,
  b:'Kalian menggabungkan dua lapangan. Rapat pertama membahas nama, delapan jam. Rapat kedua membahas siapa yang menang di rapat pertama. Bulan depan pagarnya dipasang lagi.'},
 {k:'motivator',t:'Motivator Padel',y:'Terkenal dulu, untung belakangan. Belakangan sekali.',w:['Juragan','Founder Startup'],s:['Kuncinya konsisten','Untungnya kapan, Kak?'],ya:()=>G.fame>=AKH.nama&&akG().r>=AKH.rugi,
  b:'Kamu membuka kelas "Rahasia Sukses Bisnis Padel", Rp4,9 juta per orang, langsung penuh. Akhirnya kamu untung dari padel, tanpa perlu ada lapangannya.'},
 {k:'pengacara',t:'Meja Pengacara',y:'Kamu tidak lihat apa-apa. Berkali-kali.',w:['Bu Pengacara','Mbak Kasir'],s:['Meja biasa, ya','Berkasnya nambah, Bu?'],ya:()=>matiin()>=AKH.tutupMata&&!pernahTegur(),
  b:'Seorang pengacara perceraian menyewa meja tetap di kantin. Dia penyewa paling tertib, dan kliennya datang sendiri dari court 2. Paket barunya: "Datang Berdua, Pulang Berdua. Bukan yang Tadi."'},
 {k:'bersih',t:'Terlalu Bersih',y:'Coba jujur terus. Kuat berapa lama?',w:['Petugas KPK','Juragan'],s:['Kok nggak ada apa-apa?','Maaf, Pak'],ya:()=>G.kpr&&(G.kpr.a||G.kpr.b)&&!G.kpr.m&&G.kt&&G.kt.ber&&!G.kt.l&&lunasA(),
  b:'Petugas tetap datang jam 5 pagi. "Laporan Bapak tidak ada yang aneh. Itu yang aneh." Tiga bulan diperiksa, hasilnya nihil. Kamu dijadikan bahan seminar, judulnya "Kasus yang Belum Terpecahkan".'},
 {k:'depan',t:'Olahraga Masa Depan',y:'Semua tren ada umurnya.',w:['Anak SCBD','Juragan'],s:['Pindah yuk, lagi naik','Yang pakai kok itu?'],ya:()=>G.month>AKH.bulan,
  b:'Semua orang mendadak pindah ke olahraga baru. Katanya lagi naik, sosial banget, dan belum banyak yang tahu. Namanya bulu tangkis.'},
 {k:'jual',t:'Kalkulator Berikutnya',y:'Jual saat semua orang masih percaya.',w:['Anak SCBD','Juragan'],s:['Ini pasti untung!','Pasti. Tanda tangan sini'],ya:()=>G.month>=AKH.beliM&&G.cash>=AKH.beli&&lunasA()&&G.month>=(G.tolakB||-99)+AKH.beliJeda,mulai:()=>tawarBeli(),
  a:()=>`Pembelinya anak muda, bawa kalkulator. "Rp300 ribu, kali 18 jam, kali ${G.courts} court, kali 30 hari." Matanya berbinar.`,b:'Kamu kenal mata itu. Kamu tanda tangan cepat-cepat.'},
 {k:'klub',t:'Ini Klub, Bukan Kos-kosan',y:'Tolak uangnya. Lihat siapa yang masih di sini.',w:['Bocil Akademi','Bapak Kompetitif'],s:['Kakinya dibuka, Om','Siap, Coach'],fx:'pesta',ya:()=>G.tolakB&&G.month>G.tolakB&&loyalG()>=AKH.loyal&&KK.every(k=>nyala[k]()>=.2),
  b:'Malam itu court penuh. Ada bocil yang dulu menang 6-0, sekarang melatih. Ada bapak yang dulu dia kalahkan, sekarang muridnya. Ada yang dulu nunggak, sekarang bayar duluan. Tidak ada yang bertanya soal harga. Mereka cuma bertanya, "Besok main jam berapa?"'}];
const adaAk=k=>akhG().includes(k),jmlAk=()=>ENDING.filter(e=>adaAk(e.k)).length;
// jalan yang sudah dimulai didahulukan, supaya kelanjutannya tidak menunggu bertahun-tahun
const jalurAk=k=>TUTUPM[k]!=null?!adaAk('pengacara')&&matiin()>0&&!pernahTegur():k==='udinviral'?!adaAk('udin')&&!!jjG().kurang0:k==='kurang'?!adaAk('udin')&&!!udinV():k==='kucing'?!adaAk('oren')&&!!jjG().interogasi1:false;
// dihitung tiap akhir bulan di pusat
function bulanAk(){if(G.pst||sultanK())return;const a=akG(),p=G.progB||{};a.p=G.papan||Object.keys(p).length?0:a.p+1;a.r=R.net<0?a.r+1:0;a.d=!G.damai||p.promo||G.price<.8*fair()?0:a.d+1}
// awal bulan. true kalau ada ending yang tampil
function cekAk(){if(G.pst||sultanK()||G.month<3)return false;const e=ENDING.find(e=>!adaAk(e.k)&&e.ya());if(!e)return false;e.mulai?e.mulai():bukaAk(e);return true}
function tawarBeli(){const e=ENDING.find(e=>e.k==='jual');ask('Ada yang mau membeli lapanganmu',`${e.a()} Dia menawar ${rp(G.courts*1500)}, tunai.`,[['Tanda tangan, cepat-cepat',()=>{bukaAk(e);return null}],
 ['Tolak, masih ada yang main di sini',()=>{G.tolakB=G.month;puasI(3,2,4,2);ukur('ending',{ending:'jual',aksi:'tolak',bulan:G.month});return'Dia pulang sambil tetap menghitung. Katanya kamu tidak mengerti bisnis. Seisi lapangan pura-pura tidak menguping.'}]],{w:e.w,s:['Ini pasti untung!','Hmm...']})}
const teksAk=e=>`${merek()} tamat dengan ending rahasia "${e.t}".\n\n${e.b}\n\nKetemu ${jmlAk()} dari ${ENDING.length}. Punyamu bakal tamat gimana?`;
let AKT=null;
function bukaAk(e){if(!adaAk(e.k))akhG().push(e.k);AKT=e;save();ukur('ending',{ending:e.k,aksi:'ketemu',bulan:G.month,jumlah:jmlAk()});snd('raya');
 const m=bukaS(`<canvas class="ad" aria-hidden="true"></canvas><small class="ak-n">Ending rahasia, ${jmlAk()} dari ${ENDING.length}</small><h2>${e.t}</h2><p>${e.b}</p><div class="ak-s"><a class="btn alt" id="akT" target="_blank" rel="noopener">Threads</a><a class="btn wa" data-wa="ending" href="https://wa.me/" target="_blank" rel="noopener">WhatsApp</a></div><button class="btn" id="akL">Anggap mimpi, lanjut main</button><button class="ak-x" id="akB">Tamat di sini, mulai lapangan baru</button>`);
 panggung(m.firstChild,{w:e.w,s:e.s,fx:e.fx});konfeti();$('akT').href=linkThr(teksAk(e),ALAMAT+'?dari=threads');$('akT').onclick=()=>ukur('bagikan',{cara:'threads',tempat:'ending'});
 $('akL').onclick=()=>{$('modal').hidden=true;paused=false;last=0;rencana()};
 $('akB').onclick=b=>{const t=b.currentTarget;if(!t.dataset.y){t.dataset.y=1;t.textContent=`Yakin? ${merek()} ditutup. Ketuk lagi`;return}ukur('ending',{ending:e.k,aksi:'tamat',bulan:G.month});tamatAk()}}
function tamatAk(){const o=G;$('modal').hidden=true;paused=false;last=0;R=null;JALAN=null;G=fresh(o.runs+1);bawaG(o);save();hud();D=null;buildPage()}
// yang ikut ke lapangan baru
function bawaG(o){G.sound=o.sound;G.dseen=o.dseen;G.kbr=o.kbr;G.lg=o.lg;G.akh=o.akh||[]}
// ---------- daftar di tab Klub, dan isyarat di Laporan serta di layar tamat
const barisAk=()=>G.pst?'':baris('data-akh',`Ending rahasia${G.akL?'':'<i class="bru">Baru</i>'}`,jmlAk()?`${jmlAk()} dari ${ENDING.length} ditemukan`:`${ENDING.length} cara tamat, belum ada yang ketemu`,'Lihat');
function daftarAk(){G.akL=1;const m=bukaS(`<h2>Ending rahasia</h2><p>${jmlAk()} dari ${ENDING.length} ditemukan. Yang sudah ketemu tetap tersimpan walau kamu mulai lapangan baru.</p><ol class="ak-d">${ENDING.map(e=>adaAk(e.k)?`<li class="ya"><b>${e.t}</b><span>${e.b}</span></li>`:`<li><b>???</b><span>${e.y}</span></li>`).join('')}</ol><button class="btn" id="bt">Kembali</button>`);$('bt').onclick=()=>{$('modal').hidden=true;paused=false;last=0;if(mode==='plan')gambarRencana()};return m}
document.addEventListener('click',e=>{if(e.target.closest('[data-akh]'))daftarAk()});
const isyaratAk=n=>{const L=ENDING.filter(e=>!adaAk(e.k));return L.length?L[n%L.length].y:''};
const kotakAk=(n,j)=>{const y=isyaratAk(n);return y?`<div class="msb"><small>${j}</small><p class="gt">${y}</p></div>`:''};
const kartuAk=()=>!G.pst&&G.month>4&&G.month%4===1?kotakAk((G.month-1)/4|0,`Bisikan ending rahasia, ${jmlAk()} dari ${ENDING.length} ketemu`):'';
