// ---------- tim atlet junior: anak berbakat dari youth academy dipasangkan (padel selalu berdua), dilatih, tanding di dalam dan luar negeri, dan dilirik sponsor
// Timnya satu untuk semua tempat dan diatur dari pusat. Selama juragan di cabang, coach pusat yang menjaga dan sponsor tetap membayar.
// Semua turnamen, hadiah, dan merek di sini karangan game.
// satu isi tim = satu pasangan. a: m dua anak {n nama, g gambar, s sifat, ps sisi main}, c kekompakan, u umur, bl bulan sejak ulang tahun, k kemampuan, t tenaga, sp sponsor, tw tawaran, uang hasil untuk court, pl piala, r rencana, ced bulan cedera, cn siapa yang cedera, dm bulan tanpa tanding
const JR={maks:3,seleksi:10,jeda:3,latih:4,pro:18};
const SIFAT={rajin:['Rajin','Latihan lebih cepat naik'],baja:['Tahan banting','Tidak gampang capek'],panggung:['Jago panggung','Makin kuat di final'],mabuk:['Mabuk pesawat','Lemah di luar negeri'],bintang:['Bintang medsos','Sponsor bayar lebih'],lapar:['Lapar terus','Uang makan Rp1 jt/bulan']};
// putra dan putri tidak pernah dicampur: pasangan selalu sesama putra atau sesama putri
const NAMAP=['Bimo','Gio','Arka','Damar','Rangga','Juna','Elang','Vino','Dimas','Raka'],NAMAW=['Naya','Kirana','Tiara','Salsa','Mika','Sekar','Laras','Intan','Nadin','Ayu'],NAMAJ=[...NAMAP,...NAMAW];
const jk=x=>NAMAW.includes(x.n)?'putri':'putra',jkP=a=>jk(a.m[0]);
// mx: kemampuan paling tinggi yang boleh ikut, lv: tingkat lawan, c: biaya berangkat, h: hadiah juara, l: luar negeri
const EVJ={
 lurah:{n:'Piala Kelurahan',lv:26,mx:50,c:4,h:24,q:'Pialanya lebih tinggi dari Pak Lurah.'},
 mal:{n:'Junior Atrium Mal',lv:38,mx:65,c:7,h:45,q:'Ditonton 200 orang. Yang 180 sebenarnya antre boba.'},
 sirju:{n:'Sirnus Junior',lv:50,c:12,h:80,q:'Satu bus pulang bernyanyi. Sopirnya ikut menangis.'},
 kejur:{n:'Kejurnas Kata Panitia',lv:60,c:16,h:120,q:'Medalinya asli. Tulisannya salah eja.'},
 kl:{n:'Kuala Lumpur Junior',l:1,lv:53,c:32,h:180,q:'Menang di negeri orang, lalu minta nasi lemak tiga piring.'},
 bkk:{n:'Bangkok Tom Yum Open',l:1,lv:59,c:36,h:220,q:'Matanya merah. Katanya terharu, padahal kuahnya.'},
 sg:{n:'Singapura Kiasu Cup',l:1,lv:66,c:44,h:290,q:'Jadwalnya tepat waktu sampai detik. Kamu yang kaget.'},
 dxb:{n:'Dubai Sultan Junior',l:1,lv:74,c:60,h:450,q:'Handuknya bordir emas. Tiga ikut masuk koper Mas Udin.'},
 mad:{n:'Madrid Junior Masters',l:1,lv:83,c:75,h:720,q:'Spanyol terdiam. Lalu semuanya minta resep sambalnya.'}};
const SPJ=['Susu Tumbuh ke Samping','Bimbel Nilai Pas-pasan','Nugget Bentuk Raket','Minyak Telon Atlet','Kecap Nomor Tiga','Sandal Anti Hilang','Mi Rebus Jam Dua Belas','Kaus Kaki Sebelah'];
const nm=a=>a.m[0].n+'/'+a.m[1].n,nd=a=>a.m[0].n+' dan '+a.m[1].n,sf=(a,k)=>a.m.some(x=>x.s===k);
function bocah(bukan=[],j=one(['putra','putri'])){const ada=[...(G.jr||[]).flatMap(a=>a.m||[a]),...bukan],n=one((j==='putri'?NAMAW:NAMAP).filter(x=>!ada.some(y=>y.n===x))),S=Object.keys(SIFAT);return{n,g:NAMAJ.indexOf(n),s:one(S.filter(k=>!bukan.some(y=>y.s===k))),ps:one(['kiri','kanan']),k:Math.round(rnd(22,38))}}
// beda sisi langsung nyambung, sisi yang sama rebutan bola dulu
const awalC=(x,y)=>x.ps===y.ps?30:55;
const pasangkan=(x,y,plus=0)=>({m:[x,y].sort((a,b)=>a.ps<b.ps?1:-1).map(({n,g,s,ps})=>({n,g,s,ps})),c:awalC(x,y),u:12+(Math.random()*3|0),bl:Math.random()*8|0,k:Math.round((x.k+y.k)/2+plus),t:90,sp:null,tw:null,uang:0,pl:0,r:'latih',ced:0,dm:0});
function pasanganBaru(plus=0){const x=bocah(),y=bocah([x],jk(x));y.ps=x.ps==='kiri'?'kanan':'kiri';return pasangkan(x,y,plus)}
// simpanan lama: atletnya masih sendirian, jadi dicarikan pasangan
const tim=()=>{if(!G.jr){G.jr=[];for(let i=0;i<Math.min(JR.maks,Math.ceil((G.atlet||0)/2));i++)G.jr.push(pasanganBaru(8))}
 G.jr.forEach(a=>{if(a.m){if(jk(a.m[0])!==jk(a.m[1])){const{n,g,s}=bocah([a.m[0]],jkP(a));a.m[1]={n,g,s,ps:a.m[1].ps}}return}const x={n:a.n,g:a.g,s:a.s,ps:'kiri'},y=bocah([x],jk(x));y.ps='kanan';a.m=[x,y].map(({n,g,s,ps})=>({n,g,s,ps}));a.c=50;delete a.n;delete a.g;delete a.s;G.atlet=(G.atlet||0)+1});return G.jr};
// anak dari cerita youth academy langsung dicarikan pasangan dan masuk tim kalau masih ada tempat
function lahirJr(){const T=tim();G.atlet=(G.atlet||0)+2;if(T.length<JR.maks)T.push(pasanganBaru(10))}
const adaYouth=()=>jalan('youth')||G.cab.some(v=>v.yt&&!v.buka),bagJr=()=>(G.jrB||50)/100;
function evBulan(){if(!G.jrE||G.jrE.m!==G.month){const a=Math.max(0,...tim().map(x=>x.k)),L=Object.keys(EVJ).filter(k=>EVJ[k].l),pas=L.filter(k=>EVJ[k].lv<a+16);G.jrE={m:G.month,k:[one(['lurah','mal']),one(['sirju','kejur']),one(pas.length?pas.slice(-3):['kl'])]}}return G.jrE.k}
// ---------- peluang: tiga babak, makin jauh makin berat. Makin banyak piala, makin dipelajari lawan
const kuatJ=(a,e)=>a.k+(a.t-70)*.2+(a.c-90)*.2-Math.min(10,a.pl)-(e.l&&sf(a,'mabuk')?8:0),pJ=x=>1/(1+Math.exp(-x/12));
const babakJ=(a,e,b=0)=>[-6,0,5].map((d,i)=>pJ(kuatJ(a,e)-e.lv-d+(i?b:0)+(i===2&&sf(a,'panggung')?7:0)));
const juaraJ=(a,e)=>babakJ(a,e).reduce((x,y)=>x*y,1),harapJ=(a,e)=>{const[p,q,r]=babakJ(a,e);return e.h*(p*q*r+p*q*(1-r)*.5+p*(1-q)*.2)*bagJr()};
const HADIAH=[0,.2,.5,1];
// ---------- uang
const biayaR=(a,r=a.r)=>(sf(a,'lapar')?1:0)+(a.ced?0:EVJ[r]?EVJ[r].c:r==='latih'?JR.latih:0);
const biayaJr=()=>G.pst||G.titip?0:tim().reduce((s,a)=>s+biayaR(a),0);
const sponJr=()=>tim().reduce((s,a)=>s+(a.sp?a.sp.v*bagJr():0),0)+(G.jrF||0);
// untuk ramalan: sponsor dan perkiraan hadiah dikurangi biaya; di cabang nol karena timnya milik pusat
const jrNet=()=>G.pst?0:sponJr()-biayaJr()+(G.titip?0:tim().reduce((s,a)=>s+(EVJ[a.r]&&!a.ced?harapJ(a,EVJ[a.r]):0),0));
// saat bulan dibuka: biaya keluar, sponsor masuk, jadwal tanding dipasang
function bukaJr(){if(G.pst)return;const L=R.log,T=tim();L.jrC=biayaJr();L.jrS=sponJr();G.jrF=0;G.cash+=L.jrS-L.jrC;R.jrQ=T.filter(a=>EVJ[a.r]&&!a.ced).map((a,i)=>({a,k:a.r,at:R.end*(.34+.17*i)}));const l=R.jrQ.find(x=>EVJ[x.k].l);if(l)say(`${nd(l.a)} berangkat ke luar negeri. Kopernya berisi raket dan mi instan.`)}
// ---------- tanding: satu arahan di semifinal menentukan
const LAWAN=[
 ['Smash mereka kencang, tapi napasnya pendek.',{sabar:9,net:0,lob:-8}],
 ['Berdua nempel di net, seperti antre sembako.',{lob:9,sabar:0,net:-8}],
 ['Jago dari belakang, tapi panik kalau kalian maju.',{net:9,lob:0,sabar:-8}],
 ['Tidak pernah salah, tapi gampang bosan.',{net:9,sabar:-8,lob:0}],
 ['Saling menyalahkan. Raketnya sudah ganti dua kali hari ini.',{sabar:9,lob:0,net:-8}],
 ['Dua-duanya tinggi, tapi malas lari mundur.',{lob:9,net:0,sabar:-8}]];
const TAKTIK={lob:['Lob terus ke belakang','Bolanya naik, lawannya mundur, para ibu merem.'],net:['Maju, kuasai net','Mereka maju bareng tanpa ragu. Kamu yang ragu.'],sabar:['Sabar, tunggu mereka salah','Satu reli 43 pukulan. Penonton sempat pesan kopi.']};
const skorJ=m=>{const S=[['6-3','6-4'],['7-5','6-2'],['6-4','3-6','6-4'],['7-6','4-6','7-5'],['6-1','6-3']],s=one(S);return(m?s:s.map(x=>x.split('-').reverse().join('-'))).join(', ')};
function tandingJr({a,k}){const e=EVJ[k];a.dm=0;a.main=e.l?2:1;if(Math.random()>babakJ(a,e)[0])return hasilJr(a,e,0,'');const l=one(LAWAN);snd('seru');
 const m=bukaS(`<div class="jrk">${mukaJ(a)}<div><h2>Semifinal!</h2><p>${nd(a)}, ganda ${jkP(a)} ${e.n}</p></div></div><p>Set ketiga, 5-5, 40-40. ${nd(a)} menoleh ke bangku, menunggu arahanmu.</p><p class="us" style="margin:0 0 14px!important">Lawannya: ${l[0]}</p>${Object.keys(TAKTIK).map((t,i)=>`<button class="btn ch${i?' alt':''}" data-tk="${t}">${TAKTIK[t][0]}</button>`).join('')}`);
 m.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{const t=b.dataset.tk,v=l[1][t],p=babakJ(a,e,v),r=Math.random()>p[1]?1:Math.random()>p[2]?2:3;hasilJr(a,e,r,`${TAKTIK[t][1]} ${v>0?'Arahanmu tepat.':v<0?r===3?'Arahanmu keliru, untung mereka pura-pura tidak dengar.':'Ternyata itu yang ditunggu lawannya.':''}`)})}
// r: 0 kalah di 8 besar, 1 di semifinal, 2 di final, 3 juara
const KALAH=['Mereka minta maaf, lalu minta es krim. Dua-duanya diterima.','Tangisnya 4 menit. Setelah itu mereka mencatat kesalahan, masing-masing kesalahan pasangannya.','Hampir. Bapak-bapaknya yang lebih lama menangis.'],TENGAH='Bola datang ke tengah. Dua-duanya bilang "kamu!", lalu sama-sama menonton bolanya lewat.';
function hasilJr(a,e,r,h){const L=R.log,j=e.h*HADIAH[r],b=j*bagJr(),f=r===3?lim(e.h/28,3,14):r===2?2:0;a.c=lim(a.c+[-6,0,2,4][r],5,100);G.cash+=b;L.jrP+=b;a.uang+=b;a.hs=r;if(r===3){a.pl++;G.jrPl=(G.jrPl||0)+1}if(f)nama(f);if(r===3&&jalan('youth'))G.anak=lim(G.anak+3,0,YT.per*G.courts);
 L.hasil.push(`${nm(a)} ${['kalah di 8 besar','sampai semifinal','jadi runner-up','juara'][r]} ${e.n}`);snd(r===3?'seru':b?'cash':'bad');hud();simpanJalan();const B=['8 besar','Semifinal','Final'];
 bukaS(`<div class="jrk">${mukaJ(a)}<div><h2>${r===3?`Juara!`:r===2?'Runner-up!':'Belum juara'}</h2><p>${nd(a)}, ganda ${jkP(a)} ${e.n}</p></div></div><p>${h?h+' ':''}${r===3?e.q:a.c<50?TENGAH:KALAH[r]}</p><div class="struk" style="margin:0 0 14px">${B.slice(0,Math.min(3,r+1)).map((n,i)=>`<div><span>${n}</span><b>${i<r?'Menang':'Kalah'} ${skorJ(i<r).split(', ').map(x=>`<span style="white-space:nowrap">${x}</span>`).join(' ')}</b></div>`).join('')}${j?`<div><span>Hadiah</span><b>${rp(j)}</b></div><div><span>Bagian court</span><b>${G.jrB||50}%</b></div><div class="tot"><span>Bagianmu</span><span>+${rp(b)}</span></div>`:`<div class="tot"><span>Hadiah</span><span>-</span></div>`}</div>${f?`<p class="note">Nama court naik ${Math.round(f)}.</p>`:''}<button class="btn" id="bt">Lanjut</button>`);$('bt').onclick=tutupS}
// ---------- akhir bulan
function bulanJr(L){const T=tim();if(!T.length)return;const jauh=!!G.pst,H=jauh?[]:L.hasil,pergi=[];
 for(const a of T){const e=EVJ[a.r]&&!a.ced?EVJ[a.r]:null,cap=sf(a,'baja')?.7:1,naik=x=>{a.k=lim(a.k+x*(1-a.k/125)*(sf(a,'rajin')?1.25:1)*(G.jrB===30?1.2:1),5,99)};
  if(a.ced){a.ced--;a.t=lim(a.t+40,0,100);if(!a.ced)H.push(a.m[a.cn||0].n+' sembuh, siap latihan lagi')}
  else if(jauh){naik(rnd(1.5,3));a.t=lim(a.t+12,0,100)}
  else if(e){const t0=a.t;naik(rnd(3,5));a.t=lim(a.t+8-(e.l?40:30)*cap,0,100);if(t0<35&&Math.random()<.35){a.ced=2;a.cn=Math.random()*2|0;H.push(`${a.m[a.cn].n} cedera 2 bulan, ${a.m[1-a.cn].n} ikut menunggu`)}}
  else if(a.r==='latih'){const t0=a.t;naik(rnd(4,6.5));a.t=lim(a.t+8-16*cap,0,100);if(t0<18&&Math.random()<.2){a.ced=1;a.cn=Math.random()*2|0;H.push(`${a.m[a.cn].n} kelelahan sebulan, ${a.m[1-a.cn].n} ikut menunggu`)}}
  else a.t=lim(a.t+50,0,100);
  a.c=lim(a.c+(jauh?2:a.ced?1:a.r==='latih'?4:e?1:2),5,100);if(!jauh)a.dm=e?0:a.dm+1;
  if(a.sp){a.sp.left--;if(a.dm>=3){H.push(`${a.sp.m} mundur, ${nm(a)} terlalu lama tidak tanding`);a.sp=null}else if(a.sp.left<=0){H.push(`Kontrak ${a.sp.m} dengan ${nm(a)} selesai`);a.sp=null}}
  a.tw=null;if(!jauh&&!a.sp&&a.k>=34&&Math.random()<.12+a.k/300+Math.min(.25,a.pl*.06)+(e&&a.hs===3?.35:0)){const pakai=T.flatMap(x=>[x.sp&&x.sp.m,x.tw&&x.tw.m]);a.tw={m:one(SPJ.filter(m=>!pakai.includes(m))),v:Math.round((3+a.k*.2+Math.min(12,a.pl*2))*(sf(a,'bintang')?1.4:1)*rnd(.85,1.15)),bln:6};H.push(`${a.tw.m} mau mensponsori ${nm(a)}`)}
  a.hs=null;a.r=a.ced||a.t<35?'libur':'latih';
  if(++a.bl>=12){a.bl=0;a.u++;if(a.u>=JR.pro){const f=Math.round(10+a.k*.9+a.pl*4);G.jrF=(G.jrF||0)+f;nama(6);pergi.push(a);L.hasil.push(`${nm(a)} genap ${JR.pro} tahun dan jadi pro, uang pembinaan ${rp(f)} masuk bulan depan`)}}
  else if(!jauh&&G.jrB===70&&a.k>45&&Math.random()<.1){pergi.push(a);rate(-.05);H.push(`${nm(a)} pindah ke academy lain, orang tuanya merasa potonganmu kebesaran`)}}
 G.jr=T.filter(a=>!pergi.includes(a))}
// ---------- tampilan
const wajahJ=(a,sedih)=>{const c=['#e3222b','#1667c7','#0b8a4d','#e06a00','#7a35b5'][a.g%5],r=jk(a)==='putri',s=['#f2c196','#d99a6c','#b9774c'][a.g%3];return`<svg class="mkj" viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="14" fill="${c}"/><path d="M12 60Q14 46 30 46Q46 46 48 60Z" fill="#fff"/>${r?'<path d="M13 28Q10 48 17 50L43 50Q50 48 47 28Z" fill="#2b1c14"/>':''}<circle cx="30" cy="31" r="15" fill="${s}"/><path d="M14 29Q14 11 30 11Q46 11 46 29Q38 22 30 23Q22 22 14 29Z" fill="#2b1c14"/><path d="M14.500 26Q30 18 45.500 26L45.500 30Q30 22 14.500 30Z" fill="#ffc91f"/><circle cx="24.500" cy="33" r="2" fill="#14213d"/><circle cx="35.500" cy="33" r="2" fill="#14213d"/><path d="M25 39Q30 ${sedih?36:43} 35 39" stroke="#14213d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`};
const mukaJ=a=>`<span class="duaj">${a.m.map((x,i)=>wajahJ(x,a.ced&&a.cn===i)).join('')}</span>`;
const rencanaJ=a=>a.ced?`cedera ${a.ced} bln`:EVJ[a.r]?EVJ[a.r].n:a.r==='latih'?'latihan':'libur';
// bagian di tab Tanding
function kartuTim(){if(G.pst||G.month<2||!(adaYouth()||tim().length))return'';if(!terbuka('tim'))return`<h3>Tim atlet junior</h3><div class="pk">${kunciL('Bina pasangan atlet','tim')}</div>`;const T=tim(),b=biayaJr(),s=sponJr(),tw=T.filter(a=>a.tw);
 return`<h3>Tim atlet junior</h3><p class="note">Padel selalu berdua, jadi atletnya berpasangan. Court dapat bagian ${G.jrB||50}% dari semua hasilnya.</p><div class="pk"><button id="timj"><b>${T.length?'Atur tim':'Bentuk pasangan pertama'}</b><em>${T.length?T.length+' pasang':rp(JR.seleksi)}</em><span>${T.length?T.map(a=>`${nm(a)}: ${rencanaJ(a)}`).join('. ')+'.':'Pilih dua anak berbakat dari youth academy.'}</span>${b||s?`<span class="ut2">${b?`Biaya ${rp(b)}`:''}${b&&s?', ':''}${s?`sponsor ${rp(s)}`:''}</span>`:''}${tw.length?`<span class="rg">Ada tawaran sponsor untuk ${tw.map(nm).join(' dan ')}</span>`:''}</button></div>`}
const pasangTim=()=>{if($('timj'))$('timj').onclick=()=>{timI=Math.max(0,tim().findIndex(a=>a.tw));bukaTim()}};
let timI=0;
const kasJr=()=>G.cash-taruhJ()-G.siap.reduce((s,k)=>s+hargaBuka(k),0)-biayaJr()-biayaKt();
function bukaTim(y){const T=tim();timI=lim(timI,0,Math.max(0,T.length-1));const a=T[timI],kas=kasJr(),bar=(n,v,ok,x)=>`<div class="ms"><b>${n}</b><span>${x}</span><i><u class="${ok?'ok':''}" style="width:${lim(v,3,100)}%"></u></i></div>`;
 const E=a?['latih','libur',...evBulan()].map(k=>{const e=EVJ[k],on=a.r===k,isi=e&&T.find(x=>x!==a&&x.r===k&&!x.ced&&jkP(x)===jkP(a)),h=biayaR(a,k)-biayaR(a),x=on?'':a.ced?'Cedera':isi?`Diisi ${nm(isi)}`:e&&e.l&&!terbuka('luar')?'Level '+FITUR.luar:e&&e.l&&a.k<40?'Kemampuan min. 40':e&&a.k>e.mx?'Sudah terlalu jago':h>kas?'Uang kurang':'',p=e?Math.round(juaraJ(a,e)*100):0;
  return`<button data-rj="${k}" class="${on?'on':''}" aria-pressed="${on}" ${x?'disabled':''}><b>${e?e.n:k==='latih'?'Latihan':'Libur dan kerjakan PR'}</b><em>${x||(e?rp(e.c):k==='latih'?rp(JR.latih):'Gratis')}</em><span>${e?`${e.l?'Luar negeri. ':''}Juara ${rp(e.h)}, bagianmu ${rp(e.h*bagJr())}. Peluang juara <strong>${p}%</strong>`:k==='latih'?'Kemampuan dan kompak naik, tenaga turun sedikit':'Tenaga pulih banyak'}</span></button>`}).join(''):'';
 const jd=(G.jrS||0)+JR.jeda,bs=T.length>=JR.maks?`tim penuh, maksimal ${JR.maks} pasang`:!adaYouth()?'butuh youth academy':G.jrS&&G.month<jd?`lagi bulan ${jd}`:kas<JR.seleksi?'uang kurang':'';
 const m=bukaS(`<h2 style="margin-bottom:12px">Tim atlet junior</h2>${T.length>1?`<div class="mini" style="margin:0 0 12px">${T.map((x,i)=>`<button data-tj="${i}" class="${i===timI?'on':''}">${x.m[0].n}<br>${x.m[1].n}${x.tw?' (!)':''}</button>`).join('')}</div>`:''}${a?`<h3 style="margin-bottom:8px">${nd(a)}</h3><p class="note" style="margin:-4px 0 10px">Ganda ${jkP(a)}, ${a.u} tahun</p>${a.m.map((x,i)=>`<div class="jrk kcl">${wajahJ(x,a.ced&&a.cn===i)}<p><b>${x.n}, sisi ${x.ps}. ${SIFAT[x.s][0]}.</b> ${SIFAT[x.s][1]}.</p></div>`).join('')}
 <div class="ks" style="margin:0 0 12px">${bar('Kemampuan',a.k,a.k>=60,Math.round(a.k))}${bar('Kompak',a.c,a.c>=60,a.c<45?'Masih rebutan bola':Math.round(a.c)+'%')}${bar('Tenaga',a.t,a.t>=60,a.ced?`${a.m[a.cn||0].n} cedera ${a.ced} bulan`:a.t<35?'Capek, rawan cedera':Math.round(a.t)+'%')}<p>${a.pl} piala, sudah menghasilkan ${rp(a.uang)} buat court.${a.sp?` Sponsor <b>${a.sp.m}</b>: bagianmu ${rp(a.sp.v*bagJr())}/bln, sisa ${a.sp.left} bulan.`:''}</p>${a.sp&&a.dm>=2?`<p class="rgj">Bulan ini harus tanding, atau sponsornya mundur.</p>`:''}</div>
 ${a.tw?`<div class="goal twj" style="margin:0 0 14px"><small>Tawaran sponsor</small><h3>${a.tw.m}</h3><p style="font-size:14px;margin:5px 0 10px">${rp(a.tw.v)} per bulan selama ${a.tw.bln} bulan, bagianmu ${rp(a.tw.v*bagJr())}. Syaratnya jangan absen tanding 3 bulan.</p><div class="mini"><button data-sj="ya" class="on">Terima</button><button data-sj="nego" ${a.tw.ng?'disabled':''}>Nego</button><button data-sj="tidak">Tolak</button></div></div>`:''}
 <h3>Bulan ini</h3><div class="pk">${E}</div>`:'<p>Youth academy punya banyak anak. Beberapa memukul bola lebih kencang dari coach-nya. Pilih dua untuk dibina jadi satu pasangan.</p>'}
 <h3>Bagian court</h3><div class="mini" style="margin:6px 0 4px">${[30,50,70].map(x=>`<button data-bj="${x}" class="${(G.jrB||50)===x?'on':''}" aria-pressed="${(G.jrB||50)===x}">${x}%</button>`).join('')}</div><p class="note" style="margin-bottom:14px">${{30:'Orang tua senang, anak berkembang lebih cepat.',50:'Adil. Tidak ada yang menulis status sindiran.',70:'Untung besar, tapi atlet bagus bisa dibawa pindah orang tuanya.'}[G.jrB||50]}</p>
 <button class="btn ch alt" id="slj" ${bs?'disabled':''}>${bs?'Seleksi bakat: '+bs:`Seleksi bakat (${rp(JR.seleksi)})`}</button><button class="btn" id="bt">Selesai</button><p class="note" style="margin-top:12px">Turnamen, hadiah, dan sponsor junior ini karangan game.</p>`);
 if(y!=null)m.scrollTop=y;save();const ul=()=>bukaTim(m.scrollTop);
 m.querySelectorAll('[data-tj]').forEach(b=>b.onclick=()=>{timI=+b.dataset.tj;snd('pok');bukaTim()});m.querySelectorAll('[data-rj]').forEach(b=>b.onclick=()=>{a.r=b.dataset.rj;snd('pok');ul()});m.querySelectorAll('[data-bj]').forEach(b=>b.onclick=()=>{G.jrB=+b.dataset.bj;snd('pok');ul()});
 m.querySelectorAll('[data-sj]').forEach(b=>b.onclick=()=>jawabSJ(a,b.dataset.sj));$('slj').onclick=seleksiJ;$('bt').onclick=tutupS}
function kabarJ(j,t){const m=bukaS('<h2></h2><p></p><button class="btn" id="bt">Lanjut</button>');m.querySelector('h2').textContent=j;m.querySelector('p').textContent=t;$('bt').onclick=()=>bukaTim()}
function jawabSJ(a,x){const w=a.tw;if(x==='ya'){a.sp={m:w.m,v:w.v,left:w.bln};a.tw=null;a.dm=0;snd('cash');return kabarJ('Deal!',`${w.m} sekarang ada di baju ${nd(a)}. Kalau berdiri berdampingan, logonya baru terbaca lengkap.`)}
 if(x==='nego'){if(Math.random()<.55){w.v=Math.round(w.v*1.3);w.ng=1;snd('seru');return kabarJ('Naik!',`Kamu diam sepuluh detik. Mereka panik dan menaikkan jadi ${rp(w.v)} per bulan.`)}a.tw=null;snd('bad');return kabarJ('Mereka pamit','Kamu diam sepuluh detik. Mereka juga. Lalu mereka pulang.')}
 a.tw=null;snd('pok');kabarJ('Ditolak halus',`${nd(a)} tetap dapat satu kardus contoh produk.`)}
// empat calon yang semuanya putra atau semuanya putri (bergantian supaya timnya seimbang), pilih dua. Sisi main yang berbeda langsung kompak
let CJ=null;
function seleksiJ(){money(-JR.seleksi);G.jrS=G.month;const w=tim().filter(a=>jkP(a)==='putri').length*2-tim().length,j=w>0?'putra':w<0?'putri':one(['putra','putri']);CJ={a:[],p:[],j};for(let i=0;i<4;i++)CJ.a.push(bocah(CJ.a,j));if(CJ.a.every(x=>x.ps===CJ.a[0].ps))CJ.a[3].ps=CJ.a[0].ps==='kiri'?'kanan':'kiri';save();hud();snd('seru');pilihJ()}
function pilihJ(y){const P=CJ.p.map(i=>CJ.a[i]),[x,z]=P,m=bukaS(`<h2>Seleksi ${CJ.j}</h2><p>Pilih dua anak untuk jadi satu pasangan ganda ${CJ.j}. Idealnya satu main di kiri, satu di kanan.</p><div class="pk" style="margin-bottom:10px">${CJ.a.map((a,i)=>`<button data-pj="${i}" class="cj${CJ.p.includes(i)?' on':''}" aria-pressed="${CJ.p.includes(i)}">${wajahJ(a)}<b>${a.n}, sisi ${a.ps}</b><em>${a.k}</em><span>${SIFAT[a.s][0]}: ${SIFAT[a.s][1].replace(/^./,c=>c.toLowerCase())}</span></button>`).join('')}</div><p class="note" style="margin:0 0 12px;min-height:40px">${z?x.ps===z.ps?`Dua-duanya sisi ${x.ps}. Awalnya bakal rebutan bola.`:'Kiri dan kanan lengkap, langsung nyambung.':'Angka di kanan adalah kemampuan. Orang tua mereka sudah menatapmu dari tadi.'}</p><button class="btn" id="psg" ${z?'':'disabled'}>${z?`Pasangkan ${x.n} dan ${z.n}`:`Pilih ${2-P.length} lagi`}</button>`);
 if(y!=null)m.scrollTop=y;m.querySelectorAll('[data-pj]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pj;CJ.p=CJ.p.includes(i)?CJ.p.filter(k=>k!==i):[...CJ.p,i].slice(-2);snd('pok');pilihJ(m.scrollTop)});
 $('psg').onclick=()=>{G.jr.push(pasangkan(x,z));G.atlet=(G.atlet||0)+2;timI=G.jr.length-1;CJ=null;snd('seru');bukaTim()}}
// ---------- drama tim, hanya kalau ada atletnya
const YJ=['tengahj','logoj','koperj','wawanj'],satuJ=()=>one(tim());
DRAMA.push(
 {k:'tengahj',x:1,n:'pasangan rebutan bola',t:'Bola tengah, dua-duanya diam',w:['Bocil Akademi','Bocil Akademi'],s:['Itu bolamu!','BOLAMU!'],b:'Bola lewat persis di tengah pasangan juniormu. Setelah itu mereka tidak bicara tiga hari. Komunikasinya lewat coach.',km:['Anak-anaknya kompak. Saya dan pasangan saya belum.','Pasangan juniornya berantem. Persis saya dan suami.'],o:[
  {l:'Latihan komunikasi tanpa raket',c:-3,f:()=>{const a=satuJ();if(a)a.c=lim(a.c+18,5,100)},p:[4,3,4,1],h:'Mereka belajar teriak "aku!" di parkiran. Tukang parkir ikut mundur. Kompaknya naik.'},
  {l:'Traktir makan, sepiring berdua',c:-1,f:()=>{const a=satuJ();if(a)a.c=lim(a.c+10,5,100)},p:[3,1,6,1],h:'Awalnya diam. Lalu ayamnya tinggal satu, dan mereka terpaksa berunding.'},
  {l:'Biarkan, nanti juga baikan',f:()=>{const a=satuJ();R.jw=Math.random()<.5;if(a)a.c=lim(a.c+(R.jw?6:-12),5,100)},p:[-1,-2,0,1],h:()=>R.jw?'Benar. Besoknya mereka kompak lagi, melawan coach-nya.':'Tidak baikan. Sekarang mereka servis sambil memunggungi. Kompaknya turun.'}]},
 {k:'logoj',x:1,n:'logo sponsor atlet',t:'Logonya lebih besar dari anaknya',w:['Bocil Akademi','Founder Startup'],s:['Ini jubah?','Biar kelihatan'],b:'Ada merek lokal yang mau bayar sekali ini saja. Syaratnya logo di depan, belakang, dua lengan, dan jidat.',km:['Bajunya bersih. Kelihatan anaknya, bukan iklannya.','Itu atlet atau baliho?'],o:[
  {l:'Ambil semua logonya',c:14,p:[-3,-6,4,1],h:'Dia tanding seperti spanduk berjalan. Lawannya sibuk membaca.'},
  {l:'Cukup satu logo di lengan',c:6,p:[3,4,2,3],h:'Rapi. Mereknya senang karena fotonya masih bisa dipakai lebaran.'},
  {l:'Tolak, dia masih anak-anak',f:()=>nama(4),p:[7,2,4,2],h:'Orang tuanya terharu dan menceritakannya ke 6 grup.'}]},
 {k:'koperj',x:1,n:'raket atlet ketinggalan',t:'Kopernya sampai, raketnya tidak',w:['Bocil Akademi','Tim HRD'],s:['Isinya mukena Mama','Tasnya sama!'],b:'Salah satu atlet juniormu salah ambil tas di bandara. Raketnya sekarang dibawa rombongan umrah.',km:['Atletnya diurus sungguhan di sini.','Tanding pakai raket pinjaman. Kasihan.'],o:[
  {l:'Belikan raket baru',c:-7,f:()=>{const a=satuJ();if(a)a.k=lim(a.k+3,5,99)},p:[4,4,2,1],h:'Raket barunya lebih enak. Kemampuannya naik 3, dan dia tidur sambil memeluknya.'},
  {l:'Kejar rombongannya',f:()=>{const a=satuJ();if(a)a.t=lim(a.t-15,0,100)},p:[2,1,5,-1],h:'Ketemu di ruang tunggu. Raketnya kembali, sudah didoakan 40 orang. Atletnya kecapekan.'},
  {l:'Pinjam raket Mas Udin',p:[1,-4,5,0],h:'Raketnya berat dan ada bekas ulekan. Backhand-nya malah jadi pedas.'}]},
 {k:'wawanj',x:1,n:'wawancara atlet junior',t:'Wawancara pertama di TV lokal',w:['Selebgram','Bocil Akademi'],s:['Rahasianya apa?','PR saya belum'],b:'Reporter bertanya siapa yang paling berjasa. Mikrofonnya sudah di depan mulut anaknya, dan kamu berdiri paling dekat kamera.',km:['Anaknya lucu di TV. Saya jadi daftar les.','Juragannya masuk kamera terus.'],o:[
  {l:'Biarkan dia jawab sendiri',f:()=>nama(8),p:[6,2,6,1],h:'"Terima kasih Mama, dan Mas Udin yang punya nasi goreng." Potongannya ditonton sekota.'},
  {l:'Bisikkan nama court-mu',f:()=>nama(5),p:[0,1,-2,3],h:'Dia menyebutnya, lalu menambahkan "disuruh bilang begitu".'},
  {l:'Kamu yang jawab',f:()=>nama(-3),p:[-4,-3,3,-2],h:'Kamu bicara 6 menit. Yang tayang cuma anaknya menguap di belakangmu.'}]});
for(const k of YJ){const d=DRAMA.find(d=>d.k===k);d.when=()=>!G.pst&&tim().length>0;NAMA['d_'+k]='urusan '+d.n;KOMEN['d_'+k]=d.km}
