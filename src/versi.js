// ---------- pemberitahuan versi baru: game yang dibiarkan terbuka (atau dipasang di HP) tidak tahu ada pembaruan
// gabung.js mengisi VERSI dan menulis game/versi.txt. Dicek saat Atur strategi atau home dibuka (paling sering tiap 5 menit) dan saat game dilihat lagi setelah ditinggal.
// Di home langsung muat ulang sendiri, sekali per versi. Di Atur strategi pemain yang mengetuk. Saat bulan berjalan tidak diganggu.
const VERSI='__VERSI__',VB={t:Date.now(),ada:false};
function pitaVersi(){const b=$('plan').querySelector('.body');if(!b||$('vbr'))return;const e=document.createElement('button');e.id='vbr';e.innerHTML='<b>Ada versi baru</b><span>Ketuk untuk memperbarui. Progresmu aman.</span>';
 e.onclick=async()=>{e.disabled=true;ukur('perbarui');await kirimA().catch(()=>{});if(AKUN.pilih)return;tandaL(1);location.reload()};b.prepend(e)}
const diJudul=()=>mode==='title'&&!$('title').hidden&&$('modal').hidden&&$('akun').hidden&&!document.hidden;
async function muatVersi(){try{if(sessionStorage.getItem('juragan-versi')===VB.ada)return;sessionStorage.setItem('juragan-versi',VB.ada)}catch(e){return}
 ukur('perbarui',{cara:'otomatis'});await kirimA().catch(()=>{});if(!AKUN.pilih&&diJudul())location.reload()}
const kabarV=()=>diAtur()?pitaVersi():diJudul()?muatVersi():0;
async function cekVersi(jeda=3e5){if(!WAJIB)return;if(VB.ada)return kabarV();if(Date.now()-VB.t<jeda)return;VB.t=Date.now();
 try{const r=await fetch('/game/versi.txt',{cache:'no-store'}),v=(await r.text()).trim();if(r.ok&&/^[0-9a-f]{12}$/.test(v)&&v!==VERSI){VB.ada=v;kabarV()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)cekVersi(6e4)});
