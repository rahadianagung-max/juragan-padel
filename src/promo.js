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
