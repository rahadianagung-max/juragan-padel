// ---------- sponsor: datang kalau court, academy, atau liga penuh. Bisa diambil, dinego, atau ditolak
// Semua merek plesetan, logonya gambar sendiri. k: royal atau pelit, d: pembuka, y: saat deal, x: saat ditolak
const lg=(b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 48 48">${b}</svg>`;
const SPON={
 nikmat:{n:'Nikmat',s:'Just Duit.',w:'#111111',k:1.2,d:'Perwakilannya datang pakai sepatu lari, padahal turun dari mobil.',y:'Kontraknya satu halaman. Isinya cuma "Just Duit".',x:'Dia bilang "Just Dosa", lalu lari. Larinya bagus.',
  l:lg('<path d="M5 25Q4 40 19 36Q33 32 45 10Q32 24 20 26Q13 27 13 17Q6 18 5 25Z" fill="#e3222b"/><path d="M9 19Q8 12 14 8Q14 12 17 15Q14 20 9 19Z" fill="#2f9e4f"/><path d="M10 27Q11 32 17 31" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>')},
 adadeh:{n:'Adadeh',s:'Impossible Is Nyicil.',w:'#1d3f8f',k:1.15,d:'Garisnya tiga. Yang satu patah waktu dibawa naik ojek.',y:'Stafmu dapat jaket garis tiga. Mas Udin dapat yang garisnya dua setengah.',x:'"Adadeh," katanya. Ternyata itu keluhan sekaligus nama merek.',
  l:lg('<path d="M4 40L10 40L6 31L1 34Z M14 40L22 40L14 21L7 25Z" fill="#1d3f8f"/><path d="M26 40L34 40L27 24L20 28Z" fill="#1d3f8f"/><path d="M30 21L37 17L45 27L39 32Z" fill="#1d3f8f"/><path d="M27 21L30 23L29 18L33 20" stroke="#e3222b" stroke-width="2" fill="none"/>')},
 bablas:{n:'Bablas',s:'Sekali smash, bablas ke parkiran.',w:'#0b63b8',k:1,d:'Raketnya terkenal kencang. Bolanya belum pernah ada yang kembali.',y:'Bonusnya 40 bola. Sekarang tersisa 11, sisanya sudah bablas.',x:'Dia pamit sambil servis perpisahan. Kaca spion tamu pecah satu.',
  l:lg('<path d="M4 38L22 10M13 40L31 12" stroke="#0b63b8" stroke-width="6" stroke-linecap="round"/><circle cx="38" cy="12" r="7.500" fill="#d2e23a" stroke="#14213d" stroke-width="2"/><path d="M33 8Q38 12 36 19" stroke="#fff" stroke-width="2" fill="none"/>')},
 hedeh:{n:'Hedeh',s:'Raketnya ringan, harganya hedeh.',w:'#e06a00',k:.95,d:'Setiap presentasi selalu diawali helaan napas panjang.',y:'Tanda tangan sambil menghela napas. Itu sudah versi paling semangatnya.',x:'"Hedeh..." Lalu dia pergi pelan sekali.',
  l:lg('<path d="M24 4Q42 6 41 26Q40 44 24 44Q8 44 7 26Q6 6 24 4Z" fill="#e06a00"/><path d="M13 21L20 23M35 21L28 23" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M17 34Q24 28 31 34" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>')},
 wislah:{n:'Wislah',s:'Bola keluar? Wislah.',w:'#c8102e',k:.95,d:'Merek paling sabar. Kalah, menang, telat bayar, jawabannya sama.',y:'Ditanya soal pasal 7, jawabnya "Wis, lah". Langsung tanda tangan.',x:'"Wislah," katanya tulus. Kamu yang jadi tidak enak.',
  l:lg('<circle cx="24" cy="24" r="21" fill="#c8102e"/><path d="M9 16Q13 36 17 34Q21 32 24 19Q26 36 31 34Q36 31 34 15Q38 12 41 16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')},
 pumalas:{n:'Pumalas',s:'Forever Rebahan.',w:'#22242b',k:.9,d:'Rapatnya jam 9. Mereka datang jam 2, lalu minta bantal.',y:'Kontraknya ditandatangani sambil tiduran. Tanda tangannya miring.',x:'Mereka belum dengar penolakanmu. Masih tidur di sofa lobi.',
  l:lg('<path d="M4 38Q3 26 18 25Q34 24 36 34Q37 39 30 39L8 39Q4 39 4 38Z" fill="#22242b"/><circle cx="36" cy="32" r="8" fill="#22242b"/><path d="M29 28L30 19L36 25ZM37 25L43 19L43 29Z" fill="#22242b"/><path d="M32 33L35 33M38 33L41 33" stroke="#ffc91f" stroke-width="2" stroke-linecap="round"/><path d="M5 34Q-1 28 5 22" stroke="#22242b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20 9L27 9L20 17L27 17M31 4L36 4L31 10L36 10" stroke="#1667c7" stroke-width="2.400" fill="none"/>')},
 asyiks:{n:'Asyiks',s:'Jiwanya sehat, lututnya menyusul.',w:'#1b3aa6',k:1,d:'Sepatunya empuk sekali. Tiga orang ketiduran waktu mencoba.',y:'Asyik! Itu komentar resminya, dan juga isi siaran persnya.',x:'"Asyiks juga sih ditolak," katanya. Matanya berkaca-kaca.',
  l:lg('<path d="M25 25Q29 21 25 18Q18 15 15 23Q13 34 24 36Q38 36 39 22Q38 7 22 7Q7 9 5 26" stroke="#1b3aa6" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M30 41Q38 41 43 34" stroke="#e3222b" stroke-width="4" fill="none" stroke-linecap="round"/>')},
 bulupadel:{n:'Bulupadel',s:'Raket paling lentik di kelasnya.',w:'#0f7a4a',k:1.05,d:'Logonya banteng garang. Bulu matanya hasil perawatan tiga jam.',y:'Bantengnya foto bareng. Minta sudut kiri, katanya lebih lentik.',x:'Bantengnya mendengus, lalu merapikan bulu mata.',
  l:lg('<path d="M12 16Q2 16 3 5Q9 11 17 11L31 11Q39 11 45 5Q46 16 36 16L33 34Q24 46 15 34Z" fill="#0f7a4a"/><path d="M14 22Q18 18 22 22M26 22Q30 18 34 22" stroke="#fff" stroke-width="2.600" fill="none"/><path d="M14 21L11 17M17 19L16 15M31 19L32 15M34 21L37 17" stroke="#14213d" stroke-width="2" stroke-linecap="round"/><ellipse cx="24" cy="35" rx="6" ry="4" fill="#ffd9c2"/>')},
 lakosong:{n:'Lakosong',s:'Kerahnya mahal, dompetnya kosong.',w:'#1c7a3b',k:1.2,d:'Logonya buaya. Setelah dilihat dekat, ternyata cicak.',y:'Semua staf dapat polo. Harganya setara cicilan, jadi dipakai bergantian.',x:'Cicaknya turun dari kerah dan pulang lewat plafon.',
  l:lg('<path d="M4 14Q10 8 16 14Q28 14 32 24Q34 36 44 34Q42 42 32 39Q24 35 22 27Q14 25 8 21Q3 19 4 14Z" fill="#1c9a4b"/><circle cx="9.500" cy="14.500" r="1.800" fill="#fff"/><path d="M16 23L11 31L7 30M11 31L12 35M25 16L30 9L34 10M30 9L29 5M25 32L18 38L15 36M18 38L19 42M32 25L40 22L42 25M40 22L41 18" stroke="#1c9a4b" stroke-width="2.600" fill="none" stroke-linecap="round"/>')},
 molorex:{n:'Molorex',s:'Jam mewah untuk orang telat.',w:'#0c5b3f',k:1.35,d:'Janjiannya jam 10. Datangnya jam 1, tapi jam tangannya bagus sekali.',y:'Uangnya cair tepat waktu. Orangnya yang belum datang.',x:'Suratmu baru dibaca minggu depan. Mereka memang begitu.',
  l:lg('<path d="M8 38L4 17L14 27L16 9L24 25L33 10L34 27L45 20L40 38Z" fill="#d9a514"/><circle cx="4.500" cy="16" r="3" fill="#d9a514"/><circle cx="16" cy="8" r="3" fill="#d9a514"/><circle cx="33" cy="9" r="3" fill="#d9a514"/><path d="M45 20Q47 26 43 28" stroke="#d9a514" stroke-width="3" fill="none"/><path d="M9 41L39 41" stroke="#0c5b3f" stroke-width="4" stroke-linecap="round"/>')},
 redbubur:{n:'Red Bubur',s:'Memberimu sayap. Sayap ayam.',w:'#c4122f',k:1.1,d:'Minuman energi rasa bubur. Tim diaduk dan tim tidak diaduk ikut rapat.',y:'Rapat dua jam, 110 menitnya debat diaduk atau tidak.',x:'Mereka pergi. Kerupuknya ditinggal, sudah melempem.',
  l:lg('<circle cx="24" cy="17" r="12" fill="#ffc91f"/><path d="M4 23L44 23Q42 41 24 41Q6 41 4 23Z" fill="#c4122f"/><path d="M14 41L34 41L32 45L16 45Z" fill="#7d0b1d"/><path d="M17 15Q14 11 17 7M24 13Q21 9 24 5M31 15Q28 11 31 7" stroke="#14213d" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M11 29Q24 35 37 29" stroke="#fff" stroke-width="2.400" fill="none"/>')},
 gatelade:{n:'Gatelade',s:'Diminum segar, kok gatal?',w:'#d9480f',k:1.05,d:'Produknya warna oranye menyala. Begitu juga jari yang minum.',y:'Kulkasnya datang hari itu juga. Yang minum garuk-garuk, tapi segar.',x:'Dia garuk kepala, lalu pulang. Mungkin bingung, mungkin produknya.',
  l:lg('<path d="M28 2L9 27L21 27L15 46L39 19L26 19L33 2Z" fill="#f76707" stroke="#14213d" stroke-width="2" stroke-linejoin="round"/><path d="M3 11L9 14M2 17L8 18M40 32L46 34M38 38L44 41" stroke="#2f9e4f" stroke-width="2.600" stroke-linecap="round"/>')}};
const SK=Object.keys(SPON),SBLN=3;
// ---------- nama program ikut sponsor; Trekkr tetap mesinnya
const spP=k=>G.spon&&G.spon.nm&&G.spon.a===k?SPON[G.spon.m].n:'';
const namaP=(k,s)=>{const m=spP(k);return!m?s?PROG[k].s:PROG[k].n:k==='regular'?`Liga ${m}`+(s?'':' by Trekkr'):k==='academy'?`Academy ${m}`:`${m} Open`};
const sebutA={academy:'academy',regular:'liga',turnamen:'turnamen'},jadiA=(a,n)=>a==='regular'?`Liga ${n}`:a==='academy'?`Academy ${n}`:`${n} Open`;
// ---------- seberapa penuh: tiga ukuran yang dilirik sponsor
function penuhS(){const c=G.courts,ac=jalan('academy'),li=(G.progB||{}).regular||jalan('regular'),km=16*c,kl=12*c,ps=li?Math.min(kl,Math.round(G.member/2)):0,mu=ac?Math.min(km,Math.round(G.murid)):0,o=Math.round(G.occL*100);
 return[{k:'court',n:'Court',v:o,m:80,t:`${o}% dari 80%`},{k:'academy',n:'Academy',v:mu,m:Math.ceil(km*.85),t:ac?`${mu} dari ${km} murid`:'Belum dibuka'},{k:'regular',n:'Liga mingguan',v:ps,m:kl,t:li?`${ps} dari ${kl} peserta`:'Belum jalan'}].map(x=>({...x,ok:x.v>=x.m}))}
// ---------- efek kontrak yang sedang jalan
const gratisS=h=>G.spon&&G.spon.g&&h<17?G.spon.g:0; // porsi sesi pagi sampai sore yang digratiskan
const tarifS=h=>{const g=gratisS(h);return g?1-g*(1-G.spon.tg):1};
const kasS=(L=[])=>{const s=G.spon;return s&&s.kas&&s.a!=='turnamen'&&(jalan(s.a)||L.includes(s.a))?s.kas:0};
const kasT=()=>G.spon&&G.spon.a==='turnamen'?G.spon.kas:0;
const mingguS=()=>{const g=G.spon?G.spon.g:0;if(g){G.member+=1.6*G.courts*g;G.fame=lim(G.fame+1.3*g,0,100)}};
function faktorS(add,i){const s=G.spon;if(!s)return;if(s.nm)add('sponN',[0,-5,4,-1][i]);if(s.g)add('sponG',[8,-3,6,2][i]*s.g)}
Object.assign(NAMA,{sponN:'nama jadi merek',sponG:'main gratis dari sponsor'});
Object.assign(KOMEN,{sponN:['Spanduk sponsornya bagus buat latar foto.','Saya juara liga, tapi pialanya bentuk logo.'],sponG:['Gratis! Saya bawa sepupu, mertua, dan satpam komplek.','Yang gratisan datang serombongan, saya antre sama mereka.']});
// dibayar di awal bulan, asal programnya memang dijalankan
function bayarS(){const x=kasS(),s=G.spon;if(!s)return;if(x){G.cash+=x;R.log.spon=x;s.tot+=x;say(`${SPON[s.m].n} transfer ${rp(x)}. Beritanya: "Semoga ${sebutA[s.a]}-nya ramai".`)}else if(s.g)say(`Main gratis dari ${SPON[s.m].n} jalan. Grup WA mendadak hidup lagi.`)}
function bayarT(){const s=G.spon,x=kasT();if(x){s.tot+=x;s.kas=0;s.lunas=1}return x}
// akhir bulan: masa kontrak berkurang
function akhirS(L){const s=G.spon;if(!s)return;if(--s.left>0&&!(s.lunas&&!s.g))return;const n=SPON[s.m].n;L.hasil.push(s.kas&&s.a==='turnamen'?`Kontrak ${n} hangus, turnamennya tidak pernah ada`:`Kontrak ${n} selesai${s.tot?', total '+rp(s.tot):''}`);G.sponU=s.kas&&s.a==='turnamen'?'':s.m;G.spon=null;G.sponM=G.sponU?G.month:G.month+2}
// ---------- tawaran
let TS=null;
function tawarSponsor(){if(!terbuka('sponsor')||G.spon||G.month<4||G.month<(G.sponM||0))return false;const P=penuhS(),ok=P.filter(x=>x.ok),n=ok.length,U=G.sponU;G.sponU='';if(!n||Math.random()>(U?.4:[0,.35,.55,.8][n])){if(U)G.sponM=G.month+2;return false}
 const as=ok.filter(x=>x.k!=='court').map(x=>x.k),L=SK.filter(k=>!(G.sponL||[]).includes(k)),m=U?U:one(L.length?L:SK),a=as.length&&(n<3||Math.random()<.7)?one(as):'turnamen';
 G.sponL=[...(G.sponL||[]),m].slice(-8);const s=SPON[m],kas=Math.max(8,G.courts*(7+G.fame/12)*s.k*(1+.2*(n-1))*(m===U?1.15:1)*rnd(.92,1.08));
 TS={m,a,n,kas,tg:.9,r:0,pil:'kombo',ulang:m===U,buntu:0,ket:'',penuh:ok};G.sponM=G.month+2;layarTawar();return true}
const kasP=(p=TS.pil)=>p==='gratis'?0:Math.max(5,Math.round(TS.kas*(p==='kombo'?.6:1)))*(TS.a==='turnamen'?SBLN:1);
const kepalaS=(m,kecil)=>`<div class="sp" style="--c:${SPON[m].w}">${SPON[m].l}<div><b>${SPON[m].n}</b><span>${kecil||'"'+SPON[m].s+'"'}</span></div></div>`;
const isiPaket=p=>{const t=TS,n=SPON[t.m].n,per=t.a==='turnamen'?'':'/bln',pc=Math.round(t.tg*100);return{
 kas:['Uang tunai',`+${rp(kasP('kas'))}${per}`,`Nama ${sebutA[t.a]} jadi <strong>${jadiA(t.a,n)}</strong>.`],
 gratis:['Main gratis','Court ramai',`Main gratis sampai jam 5 sore. Sponsor bayar ${pc}% tarifnya, nama tetap.`],
 kombo:['Kombinasi',`+${rp(kasP('kombo'))}${per}`,`Jadi <strong>${jadiA(t.a,n)}</strong>, dan separuh sesi sebelum jam 5 sore gratis.`]}[p]};
function bukaS(h){paused=true;const m=$('mbox');m.innerHTML=h;$('modal').hidden=false;m.scrollTop=0;return m}
function tutupS(){TS=null;$('modal').hidden=true;paused=false;last=0;if(mode==='plan')rencana()}
function layarTawar(){const t=TS,s=SPON[t.m],al=t.penuh.map(x=>({court:'court',academy:'academy',regular:'liga'}[x.k]));
 const m=bukaS(`<h2>${t.ulang?`${s.n} balik lagi!`:'Ada sponsor masuk!'}</h2>${kepalaS(t.m)}<p>${t.ket||`Kabarnya ${al.length>2?'court, academy, dan liga':al.join(' dan ')} sudah penuh. ${s.d}`}</p><div class="pk ps3">${['kas','gratis','kombo'].map(p=>{const i=isiPaket(p);return`<button data-pt="${p}" class="${t.pil===p?'on':''}" aria-pressed="${t.pil===p}"><b>${i[0]}</b><em>${i[1]}</em>${t.pil===p?`<span>${i[2]}</span>`:''}</button>`}).join('')}</div><p class="note">${t.a==='turnamen'?`Kontrak ${SBLN+1} bulan, cair saat turnamen.`:`${SBLN} bulan, cair selama ${sebutA[t.a]} jalan.`}</p><button class="btn ch" id="sa">Ambil</button><div class="dua2"><button class="btn ch yel" id="sn" ${t.buntu?'disabled':''}>${t.buntu?'Harga mati':t.r?'Nego lagi':'Nego'}</button><button class="btn ch alt" id="sx">Tolak</button></div>`);
 m.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{t.pil=b.dataset.pt;snd('pok');const y=m.scrollTop;layarTawar();m.scrollTop=y});
 $('sa').onclick=ambilS;$('sn').onclick=negoS;$('sx').onclick=tolakS}
const peluangS=b=>{const t=TS;return{ya:lim((b?.34:.62)+.07*(t.n-1)-.13*t.r,.08,.85),kabur:(b?.24:.08)+.14*t.r}};
function negoS(){const t=TS,s=SPON[t.m],kata=p=>p.kabur<.1?'Aman':p.kabur<.25?'Agak berani':p.kabur<.4?'Nekat':'Cari perkara';
 const O=[['Minta naik 20%',.2,.07,0],['Minta naik 50%, muka datar',.5,.14,1]];
 const m=bukaS(`<h2>Nego dengan ${s.n}</h2>${kepalaS(t.m)}<p>${['Mereka tersenyum. Itu senyum orang yang sudah menyiapkan angka cadangan.','Senyumnya mulai tipis. Kopinya juga sudah habis.','Mereka melihat jam, lalu melihat pintu.','Dia sudah berdiri. Kamu masih bicara.'][Math.min(3,t.r)]}</p>${O.map((o,i)=>`<button class="btn ch${i?' yel':''}" data-ng="${i}">${o[0]} (${kata(peluangS(o[3]))})</button>`).join('')}<button class="btn ch alt" id="sb">Nggak jadi nego</button>`);
 $('sb').onclick=layarTawar;m.querySelectorAll('[data-ng]').forEach(b=>b.onclick=()=>{const o=O[b.dataset.ng],p=peluangS(o[3]),r=Math.random();
  if(r<p.ya){t.kas*=1+o[1];t.tg=Math.min(1,t.tg+o[2]);t.r++;t.ket=one(['Mereka telepon bos, lalu bos telepon istrinya. Disetujui! Angkanya naik.','Kamu diam 11 detik. Mereka panik dan menaikkan tawaran.','"Oke, tapi jangan bilang lapangan lain." Angkanya naik.']);snd('cash');return layarTawar()}
  if(r<p.ya+p.kabur){snd('bad');G.sponM=G.month+2;const v=one(G.rival);if(v)v.hp+=2;return hasilS('Sponsornya kabur',`${s.x} ${v?`Besoknya spanduk ${s.n} terpasang di ${v.n}.`:'Kopinya belum sempat dibayar.'}`)}
  t.buntu=1;t.ket=one(['"Segitu sudah mentok, Bos." Dia menunjukkan dompetnya. Isinya struk.','Mereka pura-pura sinyal jelek. Angkanya tetap.','"Kami ini sponsor, bukan mertua." Harga mati.']);snd('bad');layarTawar()})}
function hasilS(j,t,logo){const m=bukaS(`<h2></h2>${logo?kepalaS(logo.m,logo.t):''}<p></p><button class="btn" id="bt">Lanjut</button>`);m.querySelector('h2').textContent=j;m.querySelector('p').textContent=t;$('bt').onclick=tutupS}
function tolakS(){const t=TS,s=SPON[t.m],v=one(G.rival);G.sponM=G.month+2;if(v)v.hp+=2;const p=puasG();p.kompetitif=lim(p.kompetitif+3,3,99);sinkron();hasilS('Sponsor ditolak',`${s.x} ${v?`Besoknya spanduk mereka muncul di ${v.n}.`:''} Pemain kompetitif bangga tempatmu tidak dijual.`)}
function ambilS(){const t=TS,s=SPON[t.m],p=t.pil,nm=p!=='gratis',T=nm&&t.a==='turnamen';
 G.spon={m:t.m,a:t.a,nm:nm?1:0,kas:kasP(),g:{kas:0,gratis:1,kombo:.5}[p],tg:t.tg,left:SBLN+(T?1:0),tot:0};if(nm&&!jalan(t.a)&&!G.siap.includes(t.a)&&!tolak(t.a,G.siap))G.siap=[...G.siap,t.a];nama(3);snd('seru');
 hasilS('Deal!',`${s.y} ${T?'Sekarang tinggal bikin turnamennya, uangnya cair hari itu juga.':nm?`Pasang ${sebutA[t.a]} di rencana tiap bulan, supaya uangnya cair.`:'Siapkan court, rombongan gratisan sudah di jalan.'}`,{m:t.m,t:nm?jadiA(t.a,s.n):'Sponsor main gratis'})}
// ---------- kartu di laporan dan kantor
function kartuS(){if(G.pst)return'';const s=G.spon;if(s){const M=SPON[s.m];return`<div class="ks"><h3>Sponsor</h3>${kepalaS(s.m,`${s.nm?jadiA(s.a,M.n):'Sponsor main gratis'}, sisa ${s.left} bulan`)}<p>${[s.kas?s.a==='turnamen'?`${rp(s.kas)} cair saat turnamen digelar.`:`${rp(s.kas)} cair tiap bulan ${sebutA[s.a]} jalan.`:'',s.g?`${s.g<1?'Separuh sesi':'Semua sesi'} sebelum jam 5 sore gratis, sponsor membayar ${Math.round(s.tg*100)}% tarifnya.`:'',s.tot?`Sudah masuk ${rp(s.tot)}.`:''].filter(Boolean).join(' ')}</p></div>`}
 if(!terbuka('sponsor'))return'';const P=penuhS(),n=P.filter(x=>x.ok).length;return`<div class="ks"><h3>Daya tarik sponsor</h3>${P.map(x=>`<div class="ms"><b>${x.n}</b><span>${x.ok?'Penuh!':x.t}</span><i><u class="${x.ok?'ok':''}" style="width:${lim(x.v/x.m*100,3,100)}%"></u></i></div>`).join('')}<p>${G.month<4||G.month<(G.sponM||0)?'Sponsor masih pikir-pikir, tunggu sekitar sebulan.':n?`${['','Satu','Dua','Tiga'][n]} sudah penuh. Sponsor bisa datang awal bulan depan${n<3?', makin banyak yang penuh makin besar peluangnya':''}.`:'Penuhi salah satu saja, sponsor mulai melirik.'}</p></div>`}
// pengingat di layar Rencana supaya uang sponsor tidak hangus
function ingatS(L){const s=G.spon;if(!s)return'';const n=SPON[s.m].n,ya=jalan(s.a)||L.includes(s.a);return`<div class="is">${SPON[s.m].l}<p>${s.kas?ya?`<b>${rp(s.kas)} dari ${n}</b> cair bulan ini.`:s.a==='turnamen'?`<b>${n} menunggu.</b> Gelar turnamen dalam ${s.left} bulan untuk mencairkan ${rp(s.kas)}.`:`<b>${rp(s.kas)} dari ${n} hangus</b> kalau ${sebutA[s.a]} tidak dijalankan bulan ini.`:`<b>${n}</b> menggratiskan ${s.g<1?'separuh':'semua'} sesi sebelum jam 5 sore.`} Sisa ${s.left} bulan.</p></div>`}
// ---------- papan sponsor di atas papan namamu
const GS={};function gbrS(m){if(!GS[m]){GS[m]=new Image();GS[m].src='data:image/svg+xml,'+encodeURIComponent(SPON[m].l)}return GS[m]}
function plangS(y){const s=G.spon;if(!s||mode==='title')return;const M=SPON[s.m],z=W<380?11:13,g=gbrS(s.m),h=z+13;cx.font=`700 ${z}px ${DISP}`;const w=cx.measureText(M.n).width+h+10,x=W-w-6;cx.fillStyle='#14213d';rr(x-2,y-h/2-2,w+4,h+4,8);cx.fillStyle='#fff';rr(x,y-h/2,w,h,6);if(g.complete&&g.naturalWidth)cx.drawImage(g,x+4,y-h/2+2,h-4,h-4);cx.fillStyle=M.w;cx.textAlign='left';cx.textBaseline='middle';cx.fillText(M.n,x+h+3,y+1)}
// ---------- drama selama kontrak berjalan
const mS=()=>G.spon?SPON[G.spon.m].n:'Sponsor';
DRAMA.push(
 {k:'logobesar',n:'logo sponsor kebesaran',when:()=>!!G.spon,t:()=>`${mS()} minta logonya lebih besar`,w:['Tim HRD','Bapak Kompetitif'],s:['Kurang besar, Kak','Bolanya mana?'],b:'Sudah di net, di kaca, di lantai, dan di toilet. Sekarang mereka melirik dahi Mas Udin.',km:['Logonya dibatasi. Akhirnya bola kelihatan lagi.','Kacanya penuh logo. Saya servis ke arah spanduk.'],o:[
  {l:'Pasang di semua kaca',c:9,p:[-3,-9,2,-4],h:'Uang masuk. Sekarang pemain menebak posisi lawan dari suara napasnya.'},
  {l:'Cukup di net dan kaus staf',p:[2,5,-2,2],h:'Mereka setuju setelah dikirimi foto. Kausnya Mas Udin sampai menutupi lutut.'},
  {l:'Dahi Mas Udin saja',c:4,p:[4,-3,6,-3],h:'Mas Udin minta 20%. Dia jadi orang yang paling sering difoto bulan ini.'}]},
 {k:'mereklain',n:'sepatu merek saingan',when:()=>!!G.spon,t:'Pemain pakai merek saingan',w:['Founder Startup','Selebgram'],s:['Ini sepatu mahal!','Tutup pakai lakban'],b:()=>`Orang ${mS()} mau foto promosi. Di tengah foto ada pemain dengan sepatu, tas, dan ikat kepala merek sebelah.`,km:['Dikasih kaus baru gratis. Kesetiaan saya pada merek lama selesai di situ.','Sepatu dua juta saya dilakban. Pakai lakban bening pula.'],o:[
  {l:'Tutup logonya pakai lakban',c:5,p:[0,-5,-4,-6],h:'Rapi. Pas lari bunyinya "kresek", lawannya jadi tidak fokus.'},
  {l:'Kasih dia kaus sponsor',c:-2,p:[3,2,6,3],h:'Dia ganti baju, minta juga buat istri, anak, dan sopir.'},
  {l:'Biarkan, foto dari jauh',p:[1,4,-3,3],h:'Fotonya dari parkiran. Yang paling jelas malah gerobak siomay.'}]},
 {k:'goodiesisa',n:'kaus sponsor XS',when:()=>!!G.spon,t:'Kiriman 200 kaus, semuanya XS',w:['Bapak Kompetitif','Geng Arisan'],s:['Ini kaus boneka?','Muat di lengan'],b:()=>`${mS()} mengirim hadiah buat pemain. Bapak-bapak sudah antre, dan sudah ada satu yang nyangkut di kepala.`,km:['Kausnya kekecilan, tapi jadi lap raket paling wangi.','Dapat kaus XS. Saya anggap itu target diet.'],o:[
  {l:'Kasih ke murid academy',p:[8,-1,3,1],f:()=>{if(jalan('academy'))G.murid=lim(G.murid+3,0,16*G.courts)},h:'Pas semua di anak-anak. Ibunya langsung foto, tag sana-sini, dan tanya jadwal kelas.'},
  {l:'Bagikan saja, siapa tahu muat',p:[-2,-4,8,-2],h:'Tiga orang nekat memakainya. Dua masih belum bisa melepasnya.'},
  {l:'Tukar ukuran (kirim balik)',c:-2,p:[2,3,2,3],h:'Datang lagi dua minggu kemudian. Sekarang semuanya XXXL, tapi cukup buat berdua.'}]},
 {k:'bossponsor',n:'bos sponsor ikut main',when:()=>!!G.spon,t:'Bos sponsor ikut main',w:['Founder Startup','Bapak Kompetitif'],s:['Saya harus menang','Serius ini?'],b:()=>`Bos ${mS()} turun ke court dan bisik-bisik, "Atur ya, biar saya menang." Lawannya Bapak Kompetitif, yang tidak pernah mengalah bahkan ke anaknya.`,km:['Bosnya kalah 6-0, tapi skornya jujur. Hormat.','Bos sponsor menang terus. Wasitnya ikut digaji ya?'],o:[
  {l:'Main jujur, skor dicatat di Trekkr',p:[4,9,-2,3],f:()=>nama(4),h:'Kalah 6-1. Besoknya dia minta coach. Ternyata lebih seru tahu level sendiri daripada dimenangkan.'},
  {l:'Suruh lawannya mengalah',c:8,p:[-3,-11,0,-4],h:'Bapak Kompetitif mengalah satu poin, lalu demam dua hari.'},
  {l:'Carikan lawan selevel',p:[5,4,3,-3],h:'Lawannya sama-sama baru belajar. Tiga jam, skor 7-6, dan dua-duanya minta rekaman.'}]});
for(const d of DRAMA.slice(-4)){d.sp=1;NAMA['d_'+d.k]='urusan '+d.n;KOMEN['d_'+d.k]=d.km}
