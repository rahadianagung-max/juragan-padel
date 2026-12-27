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
function barisA(){const T=timKu(),A=T.filter(t=>t.pl).map(t=>t.pl);return papanJalan()?`<button class="lg-l" data-pa="utama"><span><b>Timmu, kekuatan ${rataT(T)}</b>${A.length?'Andalan: '+A.join(', '):'Pilih andalan dari leaderboard supaya lebih kuat'}</span><em>${A.length?'Ganti':'Pilih'}</em></button>`:`<div class="lg-l"><span><b>Timmu, kekuatan ${rataT(T)}</b>Jalankan Trekkr Leaderboard atau Liga Mingguan untuk punya pemain andalan.</span></div>`}
function andalanT(){const T=timKu(),g=bukuLg(),siapa=n=>[0,1,2].find(j=>(andalan(j)||{}).n===n);
 return`<h2>Pilih pemain andalan</h2><p>Satu pemain leaderboard untuk tiap pasangan. Makin tinggi peringkatnya, makin kuat. Menang, angkanya naik. Kalah, turun.</p>
 ${KAT.map((k,i)=>{const L=G.kl.filter(x=>bolehA(x.n,i)),ini=andalan(i);return`<section class="tt-p"><h3>${k}, kekuatan ${T[i].kuat}</h3>${L.length?`<div class="lg-o tt-o" role="group" aria-label="Andalan ${k}">${L.map(x=>{const j=siapa(x.n),on=ini===x;return`<button data-pn="${i},${x.n}" class="${on?'on':''}" aria-pressed="${on}"><b>${x.n}</b><small>#${klJ(JKP[x.n]).indexOf(x)+1}${i===2?' '+KAT['aix'.indexOf(JKP[x.n])].toLowerCase():''}, kekuatan +${tambahA(x.e)}${!on&&j!=null?`<br>sekarang di ${KAT[j]}`:''}</small></button>`}).join('')}<button data-pn="${i}," class="${ini?'':'on'}" aria-pressed="${!ini}"><b>Tanpa andalan</b><small>${amanH(g.tim[i].nama)}</small></button></div>`:`<p class="note">Belum ada pemain ${k.toLowerCase()} di leaderboard. ${amanH(g.tim[i].nama)} tetap turun.</p>`}</section>`}).join('')}
 <button class="btn" id="paS">Selesai</button>`}
// dari: papan (Laporan), utama (layar Tantang), atur (layar strategi)
function bukaA(dari){snd('pok');ukur('andalan',{aksi:'buka',tempat:dari});if(!papanJalan())return;klIsi();LG.dr=dari;LG.v='andalan';gambarLg(1)}
function tutupPA(){snd('pok');const d=LG.dr;LG.dr='';if(d==='papan')tutupLg();else if(d==='atur'&&LG.t){LG.v='atur';gambarLg(1)}else keUtama()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-pa]'),b=e.target.closest('[data-pn]');if(a)bukaA(a.dataset.pa);else if(b){const s=b.dataset.pn,i=+s[0];pilihA(i,s.slice(2));if(s.slice(2))ukur('andalan',{aksi:'pilih',tempat:LG.dr});snd('pok');gambarLg();const f=document.querySelector(`[data-pn="${s}"]`);if(f)f.focus({preventScroll:true})}});
