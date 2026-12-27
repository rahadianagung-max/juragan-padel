// ---------- pemberitahuan versi baru: game yang dibiarkan terbuka (atau dipasang di HP) tidak tahu ada pembaruan
// gabung.js mengisi VERSI dan menulis game/versi.txt. Dicek saat Atur strategi dibuka, paling sering tiap 5 menit; di sana progres sudah tersimpan.
const VERSI='__VERSI__',VB={t:Date.now(),ada:false};
function pitaVersi(){const b=$('plan').querySelector('.body');if(!b||$('vbr'))return;const e=document.createElement('button');e.id='vbr';e.innerHTML='<b>Ada versi baru</b><span>Ketuk untuk memperbarui. Progresmu aman.</span>';
 e.onclick=async()=>{e.disabled=true;ukur('perbarui');await kirimA().catch(()=>{});if(AKUN.pilih)return;tandaL(1);location.reload()};b.prepend(e)}
async function cekVersi(){if(!WAJIB)return;if(VB.ada)return pitaVersi();if(Date.now()-VB.t<3e5)return;VB.t=Date.now();
 try{const r=await fetch('/game/versi.txt',{cache:'no-store'}),v=(await r.text()).trim();if(r.ok&&/^[0-9a-f]{12}$/.test(v)&&v!==VERSI){VB.ada=true;if(diAtur())pitaVersi()}}catch(e){}}
