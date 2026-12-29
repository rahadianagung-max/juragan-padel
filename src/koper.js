// ---------- Om Koper: tawaran uang cucian saat lapangan mau bangkrut
// Diterima: auto sultan beberapa bulan, lalu pasti ditangkap KPK dan permainan tamat. Ditolak saat kas menipis: nama naik dan member patungan.
// KPK di game ini Komisi Pemburu Koper. Semua tokoh dan kejadiannya karangan. Uangnya tidak dihitung laba, jadi level dan klasemen tidak terpengaruh.
// G.kpr: m bulan kopernya datang, h bulan penangkapan, on 1 = sedang sultan, a/b tawaran awal dan tawaran terakhir sudah pernah datang
const KOPER=10000;
const kpr=()=>G.kpr||(G.kpr={on:0,m:0,h:0,a:0,b:0});
const sultanK=()=>!!(G.kpr&&G.kpr.on);
STAF.push({n:'Om Koper',h:'short',hc:'#14213d',sk:'#c98d5e',baju:'#14213d',alat:'koper',kaca:1},{n:'Petugas KPK',h:'cap',hc:'#5b6478',sk:'#c98d5e',baju:'#5b6478',alat:'nota'},{n:'Juragan',h:'short',hc:'#3b2a1c',sk:'#cf9768',baju:'#ff7a1a',alat:'sapu'});
// kalau rugi begini terus, dua bulan lagi bangkrut
const kritisK=()=>G.cash<0||G.netL<0&&G.cash+2*G.netL<CFG.debtLimit;
function terimaK(lanjut){const k=kpr();k.on=1;G.habis=0;k.m=G.month;k.h=G.month+3;G.cash+=KOPER;nama(30);semuaPuas(4);save();hud();ukur('koper',{aksi:'terima',bulan:G.month});snd('seru');
 const m=bukaS(`<div class="nl"><img data-lc="4" alt=""><small>Tanpa kuitansi</small><h2>Auto Sultan!</h2></div><div class="struk" style="margin:0 0 14px"><div><span>Isi koper</span><b>+${rp(KOPER)}</b></div><div><span>Kas sekarang</span><b>${rp(G.cash)}</b></div><div><span>Asal uang</span><b>"Jangan tanya"</b></div></div><p>Semua fitur sampai level 5 terbuka sementara. Orang bank mendadak memanggilmu "Kakanda". Uang koper tidak dihitung laba, jadi tidak menaikkan level atau klasemen.</p><p class="note">Di seberang jalan ada gerobak bakso baru. Tidak ada yang pernah melihatnya menjual bakso.</p><button class="btn" id="bt">Hidup sultan</button>`);pasangPamer(m);$('bt').onclick=lanjut;return true}
const ADEGANK={w:['Om Koper','Mas Udin'],s:['Tidak perlu kuitansi','Bos, itu berat']};
// tawaran di awal bulan
function tawarK(){kpr().a=1;ukur('koper',{aksi:'ditawari',bulan:G.month});ask('Om Koper datang tanpa janji',`Kopernya hitam, kacamatanya hitam, kopinya juga hitam. "Saya dengar lapanganmu sakit. Ini ${rp(KOPER)}. Tidak usah dikembalikan, cukup dilewatkan. Anggap saja lapanganmu mesin cuci."`,[
 [`Terima kopernya (+${rp(KOPER)})`,()=>{terimaK(tutupS);return null}],
 ['Tolak: "Kami cuma mencuci handuk"',()=>{const d=Math.round(lim(30+G.member*.25,30,90));money(d);nama(8);semuaPuas(2);ukur('koper',{aksi:'tolak',bulan:G.month});return`Om Koper pergi, kopinya belum dibayar. Ceritanya menyebar, dan member patungan ${rp(d)} supaya lapangan ini tetap buka. Sekarang giliran programmu yang bekerja.`}]],ADEGANK);return true}
const bisaAkhirK=()=>{const k=kpr();return!k.b&&!k.on&&G.month>=3};
// tawaran terakhir, tepat sebelum bangkrut; true kalau dialognya muncul
function tawarAkhirK(){if(!bisaAkhirK())return false;const k=kpr();k.b=1;ukur('koper',{aksi:'ditawari_akhir',bulan:G.month});ask('Lapanganmu sudah bangkrut. Lalu ada yang mengetuk',`Petugas bank baru saja pulang membawa kunci cadangan. Di pintu yang sama masuk Om Koper. "${k.a?'Masih mau mencuci handuk?':'Saya dengar lapanganmu sakit.'} Isinya ${rp(KOPER)}. Tidak usah dikembalikan, cukup dilewatkan."`,[
 [`Terima kopernya (+${rp(KOPER)})`,()=>{terimaK(()=>{$('modal').hidden=true;paused=false;last=0;if(!R)return shop();G.saran=kumpulSaran(G.blokL);report()});return null}],
 ['Tolak, bangkrut dengan kepala tegak',()=>{$('modal').hidden=true;paused=false;last=0;ukur('bangkrut',{bulan:G.month-1,level:pangkat()+1});bust();return null}]],ADEGANK);return true}
// ---------- hidup sultan: satu kejadian tiap awal bulan. Pilihan: [tulisan, uang, geser bulan penangkapan, cerita]
const SULTAN=[
 {t:'Court-mu tercatat terisi 214%',w:['Om Koper','Mbak Kasir'],s:['Rapikan angkanya','Jam 3 pagi, Bos?'],b:'Supaya kopernya "wajar", Om Koper minta struk sewa palsu. Mbak Kasir menghitung: untuk mencapai angka itu, court harus buka 51 jam sehari.',o:[
  ['Cetak struknya',0,-1,'Tercatat 96 orang main jam 3 pagi. Semuanya bernama Budi, semuanya bayar tunai.'],
  ['Catat sebagai sewa handuk',0,0,'Kamu resmi jadi penyewa handuk terbesar se-Asia. Handukmu masih dua belas.'],
  ['Beli mobil sport buat Mas Udin',-1500,-1,'Dipakai mengantar pel. Fotonya viral, dan yang memberi "suka" pertama akun bernama KPK.']]},
 {t:'Tukang bakso di depan tidak punya bakso',w:['Petugas KPK','Mas Udin'],s:['Habis, Bang','Dari pagi habis'],b:'Sudah tiga minggu. Gerobaknya punya antena, dan mangkuknya menghadap ke kantormu. Mas Udin mulai curiga, soalnya sambalnya juga tidak ada.',o:[
  ['Ajak dia main padel',0,1,'Bandejanya rapi. Tiap ganti sisi, dia bicara ke kerah bajunya.'],
  ['Pesan bakso 200 porsi',-6,0,'Dia panik, lalu datang 200 porsi sungguhan. Kuitansinya lengkap, dan ditembuskan ke kantor pusat.'],
  ['Kabur studi banding ke luar negeri',-300,-1,'Di bandara, petugas imigrasinya memakai celemek bakso.']]},
 {t:'Om Koper ganti nomor',w:['Mbak Kasir','Mas Udin'],s:['Nomornya tidak aktif','Fotonya jadi kucing'],b:'Pesan terakhirnya: "Saya tidak kenal Anda." Padahal profilnya masih foto kalian berdua di court 1.',o:[
  ['Kubur kopernya di bawah court 2',-20,0,'Pantulan bola di court 2 sekarang aneh. Mantan Tenis langsung tahu.'],
  ['Sumbangkan semuanya, buru-buru',-3000,0,'Panti, masjid, dan lomba burung. Semuanya minta kuitansi.'],
  ['Pura-pura tidak terjadi apa-apa',0,0,'Kamu menyapu halaman sambil bersiul. Kamu belum pernah menyapu halaman.']]}];
function dramaK(){const k=kpr(),d=SULTAN[Math.min(G.month-k.m,SULTAN.length)-1];ask(d.t,d.b,d.o.map(([l,c,g,h])=>[l+(c?` (${rp(-c).replace(' ','\u00a0')})`:''),()=>{if(c)money(c);k.h=lim(k.h+g,G.month+1,k.m+4);return h}]),{w:d.w,s:d.s});return true}
function tangkapK(){const k=kpr(),j=h=>()=>{$('modal').hidden=true;paused=false;last=0;tamatK(h);return null};ukur('koper',{aksi:'ditangkap',bulan:G.month});snd('bad');
 ask('KPK datang jam 5 pagi',`Tukang baksonya turun duluan, kali ini tanpa celemek. "Selamat pagi, Komisi Pemburu Koper." Di belakangnya ada 14 petugas, dua kamera, dan pesaingmu yang kebetulan lari pagi.`,[
  ['Ikut baik-baik',j('Kamu sempat minta waktu untuk mematikan lampu court. Petugasnya menghargai itu.')],
  ['Sembunyi di mesin cuci',j('Tempat pertama yang mereka periksa. Katanya, "Selalu di situ."')],
  ['"Itu koper titipan teman"',j('Petugas bertanya nama temannya. Kamu menjawab "Om". Ternyata sembilan orang lain juga menjawab begitu.')]],{w:['Petugas KPK','Juragan'],s:['Baksonya habis, Pak','Saya cuma nyapu']});return true}
function tamatK(h){const o=G,n=o.month-kpr().m,txt=`${o.merek||'Lapangan padelku'}: sultan ${n} bulan, lalu dijemput Komisi Pemburu Koper jam 5 pagi. Rompinya oranye, cocok buat main malam. Emang lo pikir gampang ngurus lapangan padel? https://juragan.trekkr.online`;
 $('report').innerHTML=`<div class="top"><div><small>Bulan ${o.month}</small><h2>Sultan ${n} bulan</h2></div></div><div class="body"><p style="font-size:17px">${h}</p><div class="struk"><div><span>Isi koper</span><span>${rp(KOPER)}</span></div><div><span>Disita</span><span>${rp(Math.max(0,o.cash))}, ${o.courts} court, dan 12 handuk</span></div><div><span>Bertahan</span><span>${o.month-1} bulan</span></div><div class="tot"><span>Yang tersisa</span><span>1 rompi oranye</span></div></div><div class="goal"><h3>Uang cucian tidak pernah bersih</h3><p style="margin-top:5px;font-size:15px">Lapangan yang sepi diselamatkan program dan pemain yang betah, bukan koper.</p></div><p class="note">KPK di sini singkatan Komisi Pemburu Koper, dan ceritanya karangan. Tabungan awal berikutnya lebih besar Rp50 jt, kali ini sah.</p>${kotakAk(o.runs,'Lapangan ini bisa berakhir dengan cara lain')}<button class="btn alt" id="copy">Salin ceritanya</button></div><div class="foot"><button class="btn" id="again">Mulai lagi, yang halal</button></div>`;
 mode='report';R=null;G=fresh(o.runs+1);bawaG(o);save();hud();show('report');$('copy').onclick=e=>copy(e.target,txt);$('again').onclick=()=>{D=null;buildPage()}}
const kartuKpr=()=>!sultanK()?'':`<div class="kbr takhta"><small>Sultan dadakan, bulan ke-${G.month-G.kpr.m+1}</small><h3>Kasmu wangi deterjen</h3><p>Uang koper tidak dihitung laba, dan bulan-bulan ini tidak masuk rekor.</p><p class="lw">${['Ada gerobak bakso baru di seberang jalan.','Gerobak baksonya sekarang punya antena.','Tukang baksonya mulai mencatat jam pulangmu.','Tukang baksonya membawa 14 teman.'][Math.min(3,G.month-G.kpr.m)]}</p></div>`;
// dipanggil sekali tiap awal bulan, paling dulu
function cekK(){const k=G.kpr;if(sultanK())return G.month>=k.h?tangkapK():G.month>k.m?dramaK():false;return!G.pst&&G.month>=3&&!(k&&(k.a||k.b))&&kritisK()?tawarK():false}
