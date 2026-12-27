// ---------- kabar lewat email: kotak centang di layar login, dan satu tawaran di tab Klub untuk pemain yang sudah masuk
// Dicatat lewat jalur persetujuan milik Trekkr (trekkr-auth.js flushConsent). Tidak ada hadiah di game: setuju harus murni karena mau.
// G.kbr: 0 belum ditawari, bulan saat ditawari, -1 sudah dijawab. Tawaran hanya tampil di satu bulan, tidak pernah ditanya ulang
const CKB='trekkr_auth_consent',KKB='juragan-padel-kabar',KIRIMB='Trekkr, TurnamenPadel, dan Trekkr Academy';
const centangB=()=>`<label class="ak-c"><input type="checkbox" id="akC"><span>Kabari saya kalau ada turnamen, liga, kelas padel baru, atau promo.<small>Email dari ${KIRIMB}. Bisa berhenti kapan saja.</small></span></label>`;
// dipanggil saat login dikirim: yang sudah mencentang tidak ditawari lagi di tab Klub
const catatB=v=>lsT(KKB,v?1:null);
function bolehB(){if(!WAJIB||AKUN.st!=='masuk'||AKUN.pilih||G.pst||G.month<4||G.kbr<0||G.kbr&&G.kbr!==G.month)return false;if(lsB(KKB)){G.kbr=-1;return false}return true}
function kartuKabarB(){if(!bolehB())return'';if(!G.kbr){G.kbr=G.month;ukur('kabar',{aksi:'tampil'})}
 return`<div class="ks" id="kbB"><h3>Mau dikabari lewat email?</h3><p>Kalau ada turnamen, liga, kelas padel baru, atau promo dari ${KIRIMB}. Dikirim ke <b style="overflow-wrap:anywhere">${amanH(AKUN.em)}</b>, bisa berhenti kapan saja.</p><div class="dua2"><button class="btn" id="kbY">Ya, kabari saya</button><button class="btn alt" id="kbT">Tidak, makasih</button></div><p id="kbM" role="status" hidden></p></div>`}
function pasangB(){if(!$('kbB'))return;const jawab=(a,t)=>{G.kbr=-1;save();ukur('kabar',{aksi:a});$('kbB').innerHTML=`<p style="margin:0" role="status">${t}</p>`};
 $('kbT').onclick=()=>jawab('tidak','Oke, tidak akan ditanya lagi.');
 $('kbY').onclick=async()=>{const b=[$('kbY'),$('kbT')];b.forEach(x=>x.disabled=true);let ok=false;
  try{if(await kunciA()){localStorage.setItem(CKB,'1');await TA().flushConsent();ok=!localStorage.getItem(CKB);localStorage.removeItem(CKB)}}catch(e){}
  if(!$('kbY')){if(ok){G.kbr=-1;save()}return}if(ok)return jawab('ya','Siap, nanti dikabari. Mau berhenti? Ada linknya di setiap email.');
  b.forEach(x=>x.disabled=false);$('kbM').hidden=false;$('kbM').textContent='Belum tersambung. Cek internet, lalu coba lagi.'}}
