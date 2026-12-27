// ---------- pancingan: drama bisa dibagikan ke Threads, dan yang mengetuk linknya langsung memainkan drama itu di layar depan
// Link /d/<kunci drama> dibuka lewat game/d/<kunci>.html (judul dan gambar pratinjau sendiri), lalu diteruskan ke /?d=<kunci>.
// Halaman dan gambarnya dibuat oleh alat/drama.js. Jalankan lagi setiap menambah atau mengubah drama.
const PC=(()=>{const u=new URL(location.href),k=u.searchParams.get('d');if(k===null)return'';u.searchParams.delete('d');history.replaceState(null,'',u.pathname+u.search+u.hash);return/^[a-z0-9]{1,24}$/.test(k)?k:''})();
const tanpaHarga=s=>s.replace(/\s*\((aturan tetap|\+?Rp)[^)]*\)$/,'');
// pilih: pilihan yang sudah diambil, atau kosong kalau pemain minta pendapat dulu. Batas postingan Threads 500 huruf, link dihitung terpisah
function teksT(d,t,b,opsi,pilih){const A='POV: kamu punya lapangan padel.\n\n',i=`${t}${/[.!?"]$/.test(t)?'':'.'}\n${b}\n\n`;
 const L=opsi.map((o,n)=>`${n+1}. ${tanpaHarga(o)}`).join('\n'),z=pilih?`Aku pilih: ${tanpaHarga(pilih)}.\nKalau kamu?`:`${L}\n\nKamu pilih yang mana?`,s=(A+i+z).replace(/\u00a0/g,' ');return s.length<=440?s:(i+'Kamu bakal gimana?').replace(/\u00a0/g,' ')}
const linkT=(d,s)=>`https://www.threads.com/intent/post?text=${encodeURIComponent(s)}&url=${encodeURIComponent(ALAMAT+'d/'+d.k)}&tag=padel`;
function tombolT(m,d,t,b,opsi,pilih,tempat){const a=document.createElement('a');a.className=pilih?'btn thr':'ak-x thr-t';a.textContent=pilih?'Share drama ini ke Threads':'Tanya warga Threads dulu';a.href=linkT(d,teksT(d,t,b,opsi,pilih));a.target='_blank';a.rel='noopener';a.onclick=()=>ukur('bagikan',{cara:'threads',tempat,drama:d.k});m.append(a)}

// ---- yang datang dari link: satu drama utuh, tanpa menyentuh progres siapa pun
function saksi(f){const g=G,r=R;try{G=Object.assign(fresh(),{papan:1,loc:'strategis',courts:4,month:6});R={jw:Math.random()<.6?1:0,courts:[],cab:[]};return f()}finally{G=g;R=r}}
function pancing(k){const d=DRAMA.find(x=>x.k===k);if(!d||mode!=='title')return;
 const S=saksi(()=>({t:isiD(d.t),b:isiD(d.b),o:d.o.map(o=>({l:isiD(o.l),c:o.c||0,p:isiD(o.p),h:isiD(o.h)}))})),m=$('mbox'),opsi=S.o.map(o=>o.l);ukur('pancing',{aksi:'lihat',drama:k});
 m.innerHTML='<canvas class="ad" aria-hidden="true"></canvas><p class="pc-l">Kamu yang punya lapangannya</p><h2></h2><p></p>';m.querySelector('h2').textContent=S.t;m.lastChild.textContent=S.b;
 S.o.forEach((o,i)=>{const e=document.createElement('button');e.className='btn ch'+(i?' alt':'');e.textContent=o.l+(o.c?` (${o.c>0?'+':''}${rp(Math.abs(o.c)).replace(' ','\u00a0')})`:'');e.onclick=()=>hasil(o);m.append(e)});$('modal').hidden=false;m.scrollTop=0;panggung(m.firstChild,d);
 function hasil(o){ukur('pancing',{aksi:'pilih',drama:k});const ada=!!(store.get()&&G.month>0);
  m.innerHTML=`<h2>Oke, Juragan</h2><p></p><div class="rp hs">${GK.map((g,i)=>`<div>${wajah(lim(55+o.p[i]*4,3,99),34)}<b class="${o.p[i]<0?'mn':o.p[i]>0?'ps':''}">${o.p[i]>0?'+':''}${o.p[i]}</b><small>${GRUP[g].n}</small></div>`).join('')}</div><p><b>Ini baru satu dari ${DRAMA.length} drama.</b> Kalau semuanya datang bergantian, sanggup?</p><button class="btn" id="pcM">${ada?'Lanjut urus lapanganku':'Siapa takut! Mulai main'}</button>`;
  m.children[1].textContent=o.h;$('pcM').onclick=()=>{ukur('pancing',{aksi:'main',drama:k});$('modal').hidden=true;m.innerHTML='';if(ada)return;let n=0;(function mulai(){if(mode!=='title'||!$('akun').hidden)return;const b=$('new');if(!b.disabled)return store.get()&&G.month>0?0:b.click();if(n++<40)setTimeout(mulai,250)})()};
  tombolT(m,d,S.t,S.b,opsi,o.l,'pancing');m.scrollTop=0}}
if(PC)addEventListener('load',()=>siapHuruf().then(()=>pancing(PC)));
