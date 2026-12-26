// ---------- promo: ke mana tiap tombol promo membawa pemain, dan pencatatan kliknya
// v: untuk yang punya lapangan atau klub (langsung ke formulir kontak), m: untuk yang cuma mau main
const TUJU={
 academy:{v:['https://academy.trekkr.online/','Buka academy di lapanganku'],m:['https://academy.trekkr.online/daftar','Aku mau ikut latihan']},
 regular:{v:['https://trekkr.online/get-listed','Pasang di lapanganku'],m:['https://liga.trekkr.online/','Lihat Liga Trekkr']},
 papan:{v:['https://trekkr.online/get-listed','Pasang di klubku'],m:['https://trekkr.online/rankings','Cek ranking pemain'],j:['https://trekkr.online/join','Cek namaku di Trekkr']},
 turnamen:{v:['https://turnamenpadel.com/','Bikin di turnamenpadel.com']},
 youth:{v:['https://academy.trekkr.online/','Buka academy di lapanganku'],m:['https://academy.trekkr.online/daftar','Daftar latihan']},
 quick:{m:['https://trekkr.online/quick','Cek Quick Match']}};
// *.trekkr.online memakai Google Analytics yang sama dengan game, jadi cukup ref supaya sumber aslinya tidak tertimpa.
// academy juga membaca dari (tombol mana) untuk asal lead. turnamenpadel.com terpisah, jadi diberi utm
function alamatP(k,w,t){const u=new URL(TUJU[k][w][0]);u.searchParams.set('ref','juragan-padel');if(k==='academy'||k==='youth')u.searchParams.set('dari',(w==='v'?'venue':'pemain')+'-'+t);else if(!/(^|\.)trekkr\.online$/.test(u.hostname))for(const[a,b]of[['source','juragan-padel'],['medium','game'],['campaign',k],['content',(w==='v'?'venue':'pemain')+'-'+t]])u.searchParams.set('utm_'+a,b);return u.toString()}
// s: siapa saja yang ditawari, urut dari tombol utama; t: tempat munculnya
const tautP=(k,t,s='vm')=>[...s].filter(w=>TUJU[k][w]).map((w,i)=>`<a href="${alamatP(k,w,t).replace(/&/g,'&amp;')}" data-pr="${k},${w},${t}" target="_blank" rel="noopener"${i?' class="dua"':''}>${TUJU[k][w][1]}</a>`).join('');
document.addEventListener('click',e=>{const a=e.target.closest('[data-pr]');if(!a)return;const[k,w,t]=a.dataset.pr.split(',');ukur('klik_promo',{promo:k,untuk:w==='v'?'venue':'pemain',tempat:t,level:G&&G.month?lvl():0})},true);
// tombol academy di laporan: paling banyak sekali per laporan dan tiga bulan sekali, supaya tidak terasa iklan. R.acP menjaga jawabannya tetap sama kalau laporan digambar ulang
function giliranAc(){if(G.pst||!R)return false;if(R.acP==null){const b=G.month-1;R.acP=G.acT==null||b-G.acT>=3;if(R.acP&&(jalan('academy')||adaPergiAc()))G.acT=b}return R.acP}
const adaPergiAc=()=>Math.round((R.log||{}).kabur||0)>0&&alasanPergi().some(x=>x.k==='academy');
function kartuAcL(b){if(!jalan('academy')||!R||!giliranAc())return'';const n=Math.round(G.murid),L=R.log;
 return`<div class="tk" id="lapAc"><h3>${n} murid datang pagi dan siang</h3><p>Iuran mereka ${rp(L.kelas||0)} bulan ini, pagi terisi ${Math.round(b[0]*100)}% dan siang ${Math.round(b[1]*100)}%. ${giliran(['Tanpa mereka, jam 10 pagi isinya cuma nyamuk dan Mas Udin.','Sebagian masih memegang raket seperti memegang sutil. Tapi mereka datang terus.','Minggu depan mereka balik lagi, karena PR bandeja-nya belum selesai.'])} Punya lapangan beneran? Coach, modul, dan sistemnya disiapkan Trekkr Academy.</p>${tautP('academy','laporan')}</div>`}
