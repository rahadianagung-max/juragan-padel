// ---------- pasang sebagai aplikasi (PWA): tombol di Kantor Juragan dan di layar jeda, tautan langsung /pasang
// Berkas lain: /sw.js (tetap terbuka saat offline) dan /game/manifest.webmanifest.
const PSG={ev:null,ua:navigator.userAgent},diApp=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const iosP=/iPhone|iPad|iPod/.test(PSG.ua)||/Macintosh/.test(PSG.ua)&&navigator.maxTouchPoints>1,dalamP=/Instagram|FBAN|FBAV|FB_IAB|Line\/|TikTok|musical_ly|; wv\)/i.test(PSG.ua);
const sembunyiP=v=>document.documentElement.classList.toggle('terpasang',v);sembunyiP(diApp||!WAJIB);if(diApp)ukur('buka_app')
addEventListener('beforeinstallprompt',e=>{if(!WAJIB)return;e.preventDefault();PSG.ev=e;sembunyiP(false);if($('psP'))$('psP').hidden=false});
addEventListener('appinstalled',()=>{PSG.ev=null;sembunyiP(true);ukur('pasang');if($('psL'))tutupA()});
const tombolPasang=t=>`<button class="btn psg" data-pasang="${t}">Buat shortcut di HP</button>`;
function langkahP(){if(dalamP)return[`Ketuk menu <b>⋮</b> atau <b>•••</b> di pojok layar.`,`Pilih <b>Buka di ${iosP?'Safari':'Chrome'}</b>. Kalau tidak ada, salin alamat di bawah lalu buka di sana.`,'Caranya langsung muncul di sana.'];
 if(iosP)return['Ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas). Kalau tidak terlihat, ketuk <b>•••</b> dulu.','Gulir, lalu pilih <b>Tambah ke Layar Utama</b> (Add to Home Screen).','Ketuk <b>Tambah</b>. Ikonnya muncul di layar utama.'];
 if(/Android/.test(PSG.ua))return['Ketuk menu <b>⋮</b> di pojok browser.','Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.','Ketuk <b>Instal</b>. Ikonnya muncul di layar utama.'];
 return['<b>Di HP:</b> buka alamat di bawah, lalu ikuti petunjuknya.','<b>Di komputer:</b> pakai Chrome atau Edge, lalu klik ikon instal di ujung kolom alamat.']}
function kotakPasang(){const tamu=WAJIB&&AKUN.st!=='masuk'&&G.month>0;
 kotakA(`<h2>Buat shortcut di HP</h2><p>Buka game langsung dari ikonnya, layar penuh, dan tetap bisa main saat sinyal putus. Tidak memakan memori besar.</p>${iosP&&tamu?'<p><b>Di iPhone, aplikasinya menyimpan data terpisah dari Safari.</b> Progres tanpa akun tidak ikut pindah. Masuk dulu supaya tersimpan.</p>':''}<ol class="ps-l" id="psL">${langkahP().map(x=>`<li>${x}</li>`).join('')}</ol><button class="btn" id="psP" ${PSG.ev?'':'hidden'}>Buat sekarang</button><button class="btn alt" id="psS">Salin alamatnya</button><button class="ak-x" id="akX">Tutup</button>`);
 // dari Instagram dkk: alamat dibawa ke browser, supaya petunjuknya langsung muncul di sana
 if(dalamP)history.replaceState(null,'','/?pasang=1');$('psP').onclick=()=>{tutupA();pasangApp('petunjuk')};
 $('psS').onclick=e=>{const b=e.currentTarget,u=ALAMAT+'pasang',no=()=>{b.textContent=u;b.style.userSelect='text'};try{navigator.clipboard.writeText(u).then(()=>{b.textContent='Tersalin!'},no)}catch(x){no()}};$('akX').onclick=()=>{if(dalamP)history.replaceState(null,'','/');tutupA()}}
async function pasangApp(t){ukur('mau_pasang',{tempat:t});const e=PSG.ev;if(!e)return kotakPasang();PSG.ev=null;try{await e.prompt();await e.userChoice}catch(x){kotakPasang()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pasang]');if(b)pasangApp(b.dataset.pasang)});
const pasangSW=()=>'serviceWorker'in navigator?navigator.serviceWorker.register('/sw.js').catch(()=>{}):0;
if(WAJIB)addEventListener('load',pasangSW);
if(/[?&]pasang=/.test(location.search)&&!location.hash){history.replaceState(null,'',location.pathname);if(!diApp)addEventListener('load',()=>setTimeout(kotakPasang,300))}
// ---------- layar penuh otomatis di browser Android, supaya baris alamat tidak memakan tinggi layar. iPhone tidak mendukung.
// Diminta saat pemain mengetuk tombol main. Kalau pemain keluar sendiri (tombol kembali), tidak dipaksa lagi sampai game dibuka ulang.
const LP={tolak:false,sendiri:false,catat:false},penuhBisa=()=>/Android/.test(PSG.ua)&&!dalamP&&!diApp&&document.fullscreenEnabled&&top===self;
function layarPenuh(){if(!penuhBisa()||LP.tolak||document.fullscreenElement)return;try{const p=document.documentElement.requestFullscreen({navigationUI:'hide'});if(p)p.then(()=>{if(!LP.catat){LP.catat=true;ukur('layar_penuh')}},()=>{})}catch(x){}}
function keluarPenuh(){if(!document.fullscreenElement)return;LP.sendiri=true;document.exitFullscreen().catch(()=>{LP.sendiri=false})}
document.addEventListener('click',e=>{if(mode!=='title'&&$('akun').hidden&&e.target.closest&&e.target.closest('#new,#cont,#buka,#lapis,#pause'))layarPenuh()});
// pindah aplikasi atau buka tautan juga menutup layar penuh; itu bukan penolakan, jadi dibedakan lewat status halaman
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement)return;if(LP.sendiri){LP.sendiri=false;return}setTimeout(()=>{if(!document.hidden&&document.hasFocus())LP.tolak=true},700)});
// papan ketik bisa menutupi isian saat layar penuh: formulir masuk kembali ke tampilan biasa, isian lain digeser ke atas
document.addEventListener('focusin',e=>{const t=e.target;if(!document.fullscreenElement||!t.matches('input:not([type=checkbox])'))return;if(t.closest('#akun'))keluarPenuh();else setTimeout(()=>t.scrollIntoView({block:'start'}),300)});
