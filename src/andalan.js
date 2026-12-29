// ---------- pemain andalan: pemain Trekkr Leaderboard yang diturunkan di Tantang Lapangan Sebelah
// Satu pemain untuk tiap pasangan, pilihannya di G.lg.pl [putra, putri, fixmix]. Makin tinggi angkanya di leaderboard, makin kuat pasangannya (+1 sampai +5).
// Menang menaikkan angkanya, kalah menurunkan. Daftar nama dan hitungannya harus sama dengan jp_tantang_tim (trekkrgit: supabase/migrations/37_juragan_andalan.sql)
// a: putra, i: putri, x: datang sepaket berdua, hanya untuk fixmix
const JKP={'Bapak Kompetitif':'a','Anak SCBD':'a','Mantan Tenis':'a','Bocil Akademi':'a','Anak Kos':'a','Founder Startup':'a','Geng Arisan':'i','Selebgram':'i','Tim HRD':'i',Pasutri:'x','Daeng Volley':'a','Kang Smash':'a','Bang Chiquita':'a','Cak Vibora':'a','Bli Bandeja':'a'};
const NAIKA=18,papanJalan=()=>!!(G.papan||((G.pst||G).progB||{}).regular)&&G.kl.length>0;
const bolehA=(n,i)=>!!JKP[n]&&(i===2||JKP[n]===(i?'i':'a')),tambahA=e=>lim(Math.round((e-1300)/80),1,5);
const andalan=i=>{const n=(bukuLg().pl||[])[i],x=papanJalan()&&n&&G.kl.find(y=>y.n===n);return x&&bolehA(n,i)?x:null};
// pasangan aslinya "Bayu/Reza": andalan menggantikan yang sejenis, pasangannya tetap
const namaPA=(asli,n,i)=>{const[a,b]=asli.split('/');return JKP[n]==='x'?n:i===2&&JKP[n]==='i'?a+'/'+n:n+'/'+b};
// angka di leaderboard bergerak sesudah tanding
function gerakA(tim,hasil){let y=0;tim.forEach((t,i)=>{const x=t.pl&&hasil[i]&&G.kl.find(k=>k.n===t.pl);if(!x)return;const e=lim(x.e+(hasil[i][0]?NAIKA:-NAIKA),700,3600);x.d+=e-x.e;x.e=e;y=1});if(y)G.kl.sort((a,b)=>b.e-a.e)}
const teksA=(t,w)=>t.pl?`<span class="tt-u">${t.pl} ${w?'naik':'turun'} ${NAIKA} poin di leaderboard.</span>`:'';
function pilihA(i,n){const g=bukuLg(),p=[0,1,2].map(j=>(g.pl||[])[j]||'');for(let j=0;j<3;j++)if(n&&p[j]===n)p[j]='';p[i]=n;g.pl=p;save()}

// ---- baris di layar Tantang, dan layar pilihannya
// wajah kecil dari tokoh yang sama dengan di lapangan; dipasang belakangan supaya simpanan Laporan tidak membawa gambar
const MUKAP={},mukaP=n=>{if(MUKAP[n])return MUKAP[n];const c=document.createElement('canvas'),x=c.getContext('2d'),f=wajahB(n)||FOLK[7];c.width=c.height=112;x.fillStyle='#bfe3f7';x.fillRect(0,0,112,112);person(x,56,196,180,f,f.baju||'#1667c7',0,1);return MUKAP[n]=c.toDataURL()};
const pasangMuka=e=>e.querySelectorAll('img[data-mk]').forEach(i=>i.src=mukaP(i.dataset.mk)),imgMuka=n=>`<img data-mk="${n}" alt="" width="46" height="46">`;
// tim terkuat yang bisa disusun: peringkat 1 putra dan putri, lalu yang tertinggi dari sisanya untuk fixmix
const timTop=()=>{const a=klJ('a')[0],i=klJ('i')[0],x=[...G.kl].sort((p,q)=>q.e-p.e).find(k=>k!==a&&k!==i&&bolehA(k.n,2));return[a,i,x].map(k=>k?k.n:'')};
const sudahTop=()=>timTop().every((n,i)=>n===((andalan(i)||{}).n||''));
// kartu Trekkr Leaderboard: siapa pemain terbaik, dan yang sedang diturunkan. dari: papan (Laporan), utama (layar Tantang), tanding (tab Tanding)
function kartuTop(dari){if(G.pst||dari==='papan'&&!papanJalan())return'';
 if(!papanJalan())return`<div class="tl"><b class="tl-n">Trekkr Leaderboard</b><h3>Siapa pemain terbaikmu?</h3><p>Belum ketahuan. Jalankan Trekkr Leaderboard atau Liga Mingguan, lalu pemain teratasnya bisa kamu turunkan melawan lapangan lain.</p>${dari==='tanding'?`<button class="tl-b" data-tab="program">Pasang di tab Program</button>`:''}</div>`;
 klIsi();const T=timKu(),A=T.filter(t=>t.pl).map(t=>t.pl);
 return`<button class="tl" data-pa="${dari}"><b class="tl-n">Trekkr Leaderboard</b><span class="tl-h">Pemain terbaikmu</span><span class="tl-3">${['a','i','x'].map((t,i)=>{const x=klJ(t)[0];return x?`<span>${imgMuka(x.n)}<small>#1 ${KAT[i]}</small><strong>${x.n}</strong><i>${TIERE(x.e)}<br>ELO ${x.e}</i></span>`:''}).join('')}</span><span class="tl-k">${A.length?`Andalanmu: ${A.join(', ')}.`:'Belum ada yang kamu turunkan.'} Kekuatan tim ${rataT(T)}.</span><em class="tl-b">${A.length?'Ganti andalan':'Pilih andalan untuk diadu'}</em></button>`}
const barisA=()=>`${kartuTop('utama')}${papanJalan()?'':`<div class="lg-l"><span><b>Timmu, kekuatan ${rataT(timKu())}</b></span></div>`}`;
function andalanT(){const T=timKu(),g=bukuLg(),siapa=n=>[0,1,2].find(j=>(andalan(j)||{}).n===n),top=sudahTop(),TT=timTop();
 return`<b class="tl-n tr2">Trekkr Leaderboard</b><h2>Pilih pemain terbaik</h2><p>Satu pemain untuk tiap pasangan. Makin tinggi peringkatnya, makin kuat timmu. Menang, angkanya naik. Kalah, turun.</p>
 <button class="btn alt" id="paT"${top?' disabled':''}>${top?'Sudah pakai yang terbaik':'Pakai yang terbaik semua'}</button>
 ${KAT.map((k,i)=>{const L=G.kl.filter(x=>bolehA(x.n,i)),ini=andalan(i);return`<section class="tt-p"><h3>${k}, kekuatan ${T[i].kuat}</h3>${L.length?`<div class="lg-o tt-o pn2" role="group" aria-label="Andalan ${k}">${L.map(x=>{const j=siapa(x.n),on=ini===x,no=klJ(JKP[x.n]).indexOf(x)+1;return`<button data-pn="${i},${x.n}" class="${on?'on':''}" aria-pressed="${on}">${imgMuka(x.n)}<span><b>${x.n}</b><small>#${no}${i===2?' '+KAT['aix'.indexOf(JKP[x.n])].toLowerCase():''}, ${TIERE(x.e)}</small><small>Kekuatan +${tambahA(x.e)}${!on&&j!=null?`, sekarang di ${KAT[j]}`:''}</small></span>${x.n===TT[i]?'<i class="no1">Terbaik</i>':''}</button>`}).join('')}<button data-pn="${i}," class="${ini?'':'on'}" aria-pressed="${!ini}"><span><b>Tanpa andalan</b><small>${amanH(g.tim[i].nama)}</small></span></button></div>`:`<p class="note">Belum ada pemain ${k.toLowerCase()} di leaderboard. ${amanH(g.tim[i].nama)} tetap turun.</p>`}</section>`}).join('')}
 <button class="btn" id="paS">Selesai</button>`}
// dari: papan (Laporan), utama (layar Tantang), tanding (tab Tanding), atur (layar strategi)
function bukaA(dari){snd('pok');ukur('andalan',{aksi:'buka',tempat:dari});if(!papanJalan())return;klIsi();LG.dr=dari;LG.v='andalan';gambarLg(1)}
function tutupPA(){snd('pok');const d=LG.dr;LG.dr='';if(d==='papan'||d==='tanding')tutupLg();else if(d==='atur'&&LG.t){LG.v='atur';gambarLg(1)}else keUtama()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-pa]'),b=e.target.closest('[data-pn]');if(e.target.closest('#paT')){bukuLg().pl=timTop();save();ukur('andalan',{aksi:'terbaik',tempat:LG.dr});snd('seru');gambarLg(1);$('paS').focus({preventScroll:true})}else if(a)bukaA(a.dataset.pa);else if(b){const s=b.dataset.pn,i=+s[0];pilihA(i,s.slice(2));if(s.slice(2))ukur('andalan',{aksi:'pilih',tempat:LG.dr});snd('pok');gambarLg();const f=document.querySelector(`[data-pn="${s}"]`);if(f)f.focus({preventScroll:true})}});
