// ---------- kabar di HP (notifikasi): saat lapangan ditantang, dan saat hasil tantangan sendiri keluar
// Server: trekkrgit supabase/migrations/36_juragan_kabar.sql dan supabase/functions/juragan-kabar. Yang menampilkan pesannya /sw.js.
// Izin melekat di browser, bukan di akun, jadi catatannya di HP ini: KBN {uid, ep: alamat kiriman, at}. KBT: bulan tawaran di layar rencana, -1 sudah dijawab
const KBN='juragan-padel-bunyi',KBT='juragan-padel-bunyi-tawar',BN={sbk:0,psn:'',buka:/[?&]tantang=/.test(location.search)};
const bisaBN='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
// nyala, mati, pasang (perlu shortcut atau browser asli dulu), blokir, atau '' = tidak didukung
function stBN(){if(!WAJIB||AKUN.st!=='masuk')return'';const s=lsB(KBN);if(bisaBN&&s&&s.uid===AKUN.uid&&Notification.permission==='granted')return'nyala';
 if(dalamP||iosP&&!diApp)return'pasang';return!bisaBN?'':Notification.permission==='denied'?'blokir':'mati'}

// ---- baris di layar Tantang, dan satu tawaran di tab Tanding mulai bulan 3
function barisBN(){const s=stBN();if(!s||LG.d&&!LG.d.boleh)return'';
 return s==='nyala'?`<p class="note bn-n"><span>${BN.psn||'Kabar di HP ini menyala.'}</span><button data-bn="mati">Matikan</button></p>`:s==='blokir'?'<p class="note bn-n">Notifikasi diblokir di browser ini. Izinkan lewat setelan situsnya, lalu buka lagi layar ini.</p>'
  :`<div class="lg-l"><span><b>Kabari lewat HP</b>${BN.psn||(s==='pasang'?dalamP?'Buka dulu gamenya di browser biasa':'Di iPhone, buat shortcut dulu':'Saat ditantang dan saat hasilnya keluar')}</span><button data-bn="${s==='pasang'?'pasang':'nyala'}"${BN.sbk?' disabled':''}>${s==='pasang'?'Caranya':'Nyalakan'}</button></div>`}
// tercatat pernah ditawarkan hanya kalau tawarannya benar-benar digambar
const bolehBN=()=>{const s=stBN(),t=lsB(KBT);return(s==='mati'||s==='pasang')&&G.month>2&&!G.pst&&G.kbr!==G.month&&(!t||t===G.month)};
function tawarBN(){const s=stBN(),t=lsB(KBT);if(BN.jwb===G.month)return`<div class="ks"><p style="margin:0" role="status">${BN.psn}</p></div>`;
 if(!bolehBN())return'';if(!t){lsT(KBT,G.month);ukur('notif',{aksi:'tampil'})}
 return`<div class="ks"><h3>Kabari kalau ada yang menantang?</h3><p>Juragan lain bisa mengajak lapanganmu tanding, dan waktumu menjawab hanya 6 jam.${s==='pasang'?dalamP?' Buka dulu gamenya di browser biasa.':' Di iPhone, buat shortcut dulu supaya bisa bunyi.':''}</p><div class="dua2"><button class="btn" data-bn="${s==='pasang'?'pasang':'nyala'}"${BN.sbk?' disabled':''}>${s==='pasang'?'Lihat caranya':'Ya, kabari'}</button><button class="btn alt" data-bn="nanti">Tidak usah</button></div></div>`}
function segarBN(){if($('lgM')&&LG.v==='utama')gambarLg();if($('lgR'))$('lgR').innerHTML=isiKartuT();if($('lgB'))$('lgB').innerHTML=tawarBN()}

// ---- menyalakan dan mematikan
const u8=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
// melepas alamat tidak butuh sesi, jadi tetap bisa setelah keluar akun
const lepasBN=ep=>muatTA().then(()=>fetch(TA().SUPA_URL+'/rest/v1/rpc/jp_kabar',{method:'POST',keepalive:true,headers:{apikey:TA().SUPA_ANON,Authorization:'Bearer '+TA().SUPA_ANON,'Content-Type':'application/json'},body:JSON.stringify({p_aksi:'mati',p_endpoint:ep})})).then(r=>{if(!r.ok)throw r.status});
async function daftarBN(baru){const uid=AKUN.uid,d=await rpcJ('jp_kabar',{p_aksi:'kunci'});if(!d.kunci)throw{kode:1};await pasangSW();const reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();
 if(s&&baru){await s.unsubscribe().catch(()=>{});s=null} // sisa pendaftaran lama bisa memakai kunci lain
 if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(d.kunci)});const k=s.toJSON().keys,lama=lsB(KBN);
 const r=await rpcJ('jp_kabar',{p_aksi:'nyala',p_endpoint:s.endpoint,p_p256dh:k.p256dh,p_auth:k.auth});if(!r.ok)throw{kode:2};
 if(uid!==AKUN.uid)return lepasBN(s.endpoint);if(lama&&lama.ep!==s.endpoint)lepasBN(lama.ep).catch(()=>{});lsT(KBN,{uid,ep:s.endpoint,at:Date.now()})}
async function matikanBN(){const s=lsB(KBN);if(!s)return;await lepasBN(s.ep);lsT(KBN,null);try{const g=await navigator.serviceWorker.getRegistration(),x=g&&await g.pushManager.getSubscription();if(x)await x.unsubscribe()}catch(e){}}
// b: tombol yang diketuk. Izin harus diminta langsung saat tombol diketuk, jadi jangan ada await sebelumnya
async function ketukBN(b){const a=b.dataset.bn,rcn=!!b.closest('#plan'),tempat=rcn?'rencana':'tantang',jawab=()=>{if(rcn){lsT(KBT,-1);BN.jwb=G.month}};if(BN.sbk)return;BN.psn='';
 if(a==='nanti'){ukur('notif',{aksi:'nanti'});BN.psn='Oke. Kalau berubah pikiran, tombolnya ada di layar Tantang Lapangan Sebelah.';jawab();return segarBN()}
 if(a==='pasang'){ukur('notif',{aksi:'pasang',tempat});if(rcn)lsT(KBT,-1);return kotakPasang()}
 BN.sbk=1;const izin=a==='nyala'?Notification.requestPermission():0;segarBN();
 try{if(a==='mati'){await matikanBN();ukur('notif',{aksi:'mati'})}
  else if(await izin!=='granted'){ukur('notif',{aksi:'tolak',tempat});BN.psn=rcn?'Belum diizinkan. Kalau berubah pikiran, tombolnya ada di layar Tantang Lapangan Sebelah.':'Belum diizinkan oleh browsermu';jawab()}
  else{await daftarBN(1);ukur('notif',{aksi:'nyala',tempat});BN.psn='Siap! Pesan percobaan segera masuk ke HP ini.';jawab()}}
 catch(e){if(e&&e.ganti)return;ukur('notif',{aksi:'gagal',tempat});BN.psn='Belum berhasil. Cek internet, lalu coba lagi.';if(rcn)awan(BN.psn)}finally{BN.sbk=0;segarBN()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bn]');if(b)ketukBN(b)});
// setiap masuk: samakan alamat kiriman dengan akun yang sedang dipakai, dan perbarui seminggu sekali
async function selarasBN(){const s=lsB(KBN);if(!s||!bisaBN)return;try{if(AKUN.st!=='masuk'||s.uid!==AKUN.uid||Notification.permission!=='granted')return await matikanBN();
  const g=await navigator.serviceWorker.getRegistration(),x=g&&await g.pushManager.getSubscription();if(!x||x.endpoint!==s.ep||Date.now()-s.at>6048e5)await daftarBN()}catch(e){}}

// ---- pesannya diketuk, atau tiba saat game sedang dilihat
async function bukaBN(){BN.buka=false;if(mode==='title'||G.habis||G.month<2||!$('akun').hidden&&!$('lgM'))return;if(mode==='play')jeda(true);ukur('notif',{aksi:'buka'});LG.at=0;await bukaLg();
 if($('lgM')&&LG.v==='utama'&&LG.d&&!LG.gagal&&!LG.h&&!masukT().length){LG.ket=baruT().length?'Tantanganmu sudah dijawab. Selesaikan bulan ini, hasilnya keluar di Laporan.':'Tantangan itu sudah selesai atau ditarik. Mau cari lawan lain?';gambarLg(1)}}
const KBR={tantang:'Ada juragan yang menantang lapanganmu',hasil:'Tantanganmu dijawab. Hasilnya di Laporan',tolak:'Tantanganmu ditolak',wo:'Lawanmu tidak menjawab, kamu menang WO'};
function tibaBN(j){hapusBN();if(!KBR[j]||AKUN.st!=='masuk')return;LG.at=0;if($('lgM'))detakLg();else if(mode==='plan')intipLg();else if(mode==='play')awan(KBR[j])}
// game sudah terbuka berarti kabarnya sudah dilihat
const hapusBN=()=>bisaBN&&navigator.serviceWorker.getRegistration().then(g=>g&&g.getNotifications()).then(L=>(L||[]).forEach(n=>n.tag!=='halo'&&n.close())).catch(()=>{});
if(WAJIB){if(bisaBN)navigator.serviceWorker.addEventListener('message',e=>{const d=e.data||{};if(d.buka)mode==='title'?(BN.buka=true,$('cont').hidden?tandaL(1):$('cont').click()):bukaBN();else if(d.kabar)tibaBN(d.kabar)});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)hapusBN()});hapusBN();
 if(BN.buka){history.replaceState(null,'',location.pathname+location.hash);tandaL(1)}
 document.addEventListener('click',e=>{if(BN.buka&&e.target.closest('#cont'))bukaBN()})}
