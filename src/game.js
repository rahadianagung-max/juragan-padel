const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),one=a=>a[Math.random()*a.length|0];
const num=(n,d=1)=>n.toLocaleString('id-ID',{maximumFractionDigits:d});
function rp(j){const s=j<0?'-':'';j=Math.abs(j);return s+'Rp'+(j>=1000?num(j/1000,2)+'\u00a0M':num(j,j<10?1:0)+'\u00a0jt')}
const KEY='juragan-padel-v3',store={get(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}};
const fresh=(runs=0)=>({kbr:0,lg:{i:0,k:0,l:0},pst:null,pk:-1,mewah:0,month:0,cash:0,price:250,rating:3.8,warga:10,courts:2,loc:'ruko',asal:'jakarta',asM:null,jenis:'tiongkok',atap:0,izin:0,parkir:0,up:{},papan:0,kl:[],siapL:[],newsM:0,newsC:0,cab:[],untung:0,raja:0,puas:null,atur:{},progB:{},bosan:{},antre:0,puasM:0,kenang:[],kenal:{},ekor:[],dseen:[],siluman:0,target:0,courtAwal:0,babak:1,babakM:0,newsB:0,kondisi:100,sewaX:1,sewaM:0,tanah:0,megaK:0,megaM:0,megaN:0,megaA:'',merek:'',spon:null,sponM:0,sponU:'',sponL:[],newsS:0,kabar:'',kabM:0,kabL:[],mas:[],masL:[],masB:[],masM:0,pohon:0,opsX:1,upah:0,loyal:null,turM:-9,tv:2,pinjam:null,invW:null,invR:0,invJ:0,invC:0,habis:0,tlM:0,bank2:0,bank2A:0,bank2P:0,bunga2:0,fasL:null,saran:null,blokL:null,occL:0,netL:0,buzz:0,owe:0,pra:0,oweLeft:0,bangun:0,bep:null,bepL:0,bepM:0,bepNo:0,bepD:0,bepR:null,bepS:0,early:0,runs,life:0,best:0,seen:[],sound:true,bank:0,bankP:0,mertua:0,inv:0,invT:'',invLeft:0,modal:0,liar:'',
 fame:13,member:6,buka:0,siap:[],bukaH:'',murid:0,anak:0,atlet:0,jr:null,jrB:50,jrE:null,jrS:0,jrF:0,jrPl:0,prog:[],cd:{},pernah:{},influN:0,eksN:0,gaung:0,sir:null,rival:[],area:0,nomA:0,rivN:0,rivNext:3,lamaF:{},pjM:0,pjL:0,tkh:null,tkR:0,tkB:0,newsT:0,nas:'',nas2:0,kis:null});
let G,R=null,paused=false,beku=false,mode='title',speed=1;
function muatG(o){JALAN=o&&o.jalan||null;if(JALAN){o={...o};delete o.jalan}G=Object.assign(fresh(),o||{});if(o&&o.month)pindahLevel(o);
 if(o&&!o.tv&&o.target>=6)G.target=o.target+1} // simpanan lama: ada target baru di urutan ke-7
muatG(store.get());
{const L={'Padel Kita Bersama Jaya':0,'Padel Masih Cicilan':0,'Smash & Sip Club':13,'Court Handuk Tebal':13,'Court Kripto':9,'Padel Sambil Rebahan':10,'Padel Mantan Terindah':8,'Padel Katanya Murah':4,'Court Kata Dokter':7};for(const v of G.rival||[])if(v.mega)v.n='Court-porasi Raya';else if(v.n in L){const b=RIVAL[L[v.n]];v.n=b.n;v.d=b.d}} // simpanan lama: nama pesaing diperbarui
// ---------- nama lapangan pemain
const USUL=['Padel Kadal','Court Bude Sri','Padel-ivery','Court-ang Tidur','Padel Mang Ujang','Court-ma Manis','Padel Encok','Court Mbah Dukun','Padel Om Botak','Court-ir Kilat','Padel Kesel','Court-si Goyang'],NMAX=22;
const bersih=t=>String(t).replace(/[<>&"`]/g,'').replace(/\s+/g,' ').trimStart().slice(0,NMAX),merek=()=>G.merek||'Lapanganmu',usul=x=>one(USUL.filter(n=>n!==x));
const isianNama=v=>`<div class="nm"><input id="nm" maxlength="${NMAX}" value="${v}" placeholder="Contoh: ${USUL[0]}" aria-label="Nama lapangan" autocomplete="off" autocapitalize="words" enterkeyhint="done"><button id="nmx">Acak</button></div>`;
// f dipanggil tiap nama berubah
function pasangNama(f){const e=$('nm');e.oninput=()=>f(bersih(e.value));e.onkeydown=v=>{if(v.key==='Enter')e.blur()};$('nmx').onclick=()=>{e.value=usul(e.value);f(e.value)}}
function gantiNama(){const m=$('mbox');let v=G.merek;m.innerHTML=`<h2>Ganti nama lapangan</h2><p>Spanduk lama bisa dijadikan alas ngepel.</p>${isianNama(v)}<button class="btn" id="nmo" style="margin-top:14px">Simpan</button>`;$('modal').hidden=false;pasangNama(x=>v=x);$('nmo').onclick=()=>{G.merek=v.trim()||G.merek;$('modal').hidden=true;shop()}}
const save=()=>{if(mode==='play'&&R)return simpanJalan(1);dasarJ='';store.set(G);catatSimpan()};
// ---------- suara
let ac;function snd(k){if(!G.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const S={pok:[[520,.05]],in:[[420,.06],[620,.07]],cash:[[880,.07],[1175,.07],[1568,.13]],bad:[[220,.14],[160,.2]],seru:[[660,.07],[880,.07],[1100,.07],[1320,.16]],pel:[[300,.05]],qm:[[440,.08],[660,.08],[990,.08],[1480,.2]]}[k];let t=ac.currentTime;for(const[f,d]of S){const o=ac.createOscillator(),g=ac.createGain();o.type=k==='bad'?'sawtooth':'triangle';o.frequency.value=f;g.gain.setValueAtTime(k==='pok'?.05:.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);t+=d*.8}}catch(e){}}
// ---------- angka inti
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
// uang pinjaman masuk kas, bukan pendapatan: tidak ikut dihitung sebagai laba
function talang(j,cicil){G.cash+=j;G.owe=cicil;G.oweLeft=0;hud()}
// di luar bulan berjalan (kantor, rencana) dicatat ke G.pra, lalu masuk laporan bulan berikutnya
function money(j){G.cash+=j;if(mode==='play'&&R&&R.log)R.log.ev+=j;else G.pra=(G.pra||0)+j;hud()}
function rate(d){semuaPuas(d*30);hud()}
function warga(d){G.warga=lim(G.warga+d,0,100);hud()}
const nama=d=>{G.fame=lim(G.fame+d,0,100)};
const courtCost=()=>G.courts>=CFG.maxCourt?0:Math.round((COURT[G.jenis].c+(G.atap?CFG.atap:0))*(hypeOf(Math.max(1,G.month))<.85?.7:1));
const fairOf=g=>Math.min(LOC[g.loc].daya,COURT[g.jenis].p*LOC[g.loc].x)*(g.up.wc?1.1:1); // tarif wajar dibatasi daya beli lokasi
// bangunan mewah butuh nama: selama belum dikenal, pengunjung lebih sedikit dan belum rela bayar tarif elite.
// G.mewah 0-1 dicatat saat bangun (simpanan lama 0, jadi tidak terpengaruh); hilang lewat popularitas atau waktu
const mewahOf=(n,jenis,up)=>{const f=UPS.filter(u=>u.fas),x=(jenis==='spanyol'?.4:0)+.3*f.filter(u=>up[u.k]).length/f.length+.3*(n-2)/(CFG.maxCourt-2);return x<.25?0:x};
const asing=(g=G)=>(g.mewah||0)*lim(1-Math.max(g.fame/55,(g.month-1)/12),0,1);
const sepiAwal=a=>.75*a,tarifAwal=a=>.27*a;
const pctA=x=>Math.max(5,Math.round(x*20)*5);
const infoMewah=()=>{const g=asG();g.mewah=mewahOf(D.n,D.jenis,D.up);const a=asing(g);return a<.05?'':`<p class="us asg"><b>Mewah, tapi belum dikenal.</b> Pengunjung awal sekitar ${pctA(sepiAwal(a))}% lebih sedikit dan belum rela bayar tarif elite. Siapkan kas lebih, namanya baru naik setelah promosi atau berjalannya waktu.</p>`};

const fair=()=>fairOf(G)*(.6+G.rating/9.5)*(.7+.3*hypeOf(G.month))*(1-tarifAwal(asing()));
const minatHarga=(p=G.price)=>lim(1.9-.9*p/fair(),.08,1.4);
const nFas=()=>UPS.filter(u=>u.fas&&G.up[u.k]).length;
const jalan=k=>k==='papan'?G.papan:G.prog.find(p=>p.k===k);
// porsi member yang berhenti tiap minggu; makin loyal makin betah
const kaburan=()=>Math.max(.008,.1*(1-loyalG())**1.4)*(1.4-porsi()*.6)*(5.6-G.rating)/1.6*(ligaCab()?.85:1);
const peak=h=>h<9?1.05:h<15?(G.up.gym?.8:.55):h<17?.95:h<21?1.55:.8;
const tutup=()=>G.jam8===1?20:G.jam8===2?21:LOC[G.loc].tutup;
// ---------- biaya bulanan
const gajiOf=g=>UPS.reduce((s,u)=>s+(g.up[u.k]?u.g:0),0)+(g.liar==='jatah'?6:g.liar==='pegawai'?5:0)+gajiMC(g);
const opsOf=g=>(CFG.ops[0]+CFG.ops[1]*g.courts)*(LOC[g.loc].ops||1)*opsK(g);
const parkirPer=g=>PARKIR[g.parkir].v*(g.liar==='pegawai'?1.4:1);
// modal awal: pinjaman besar tenornya lebih panjang; investor besar minta porsi laba lebih besar
const tenorB=x=>x>2500?72:48,tenorI=x=>x>4000?48:24,bagiInv=x=>({1000:.3,1500:.4,2000:.5,3000:.6,4000:.65,6000:.7,8000:.72,10000:.75})[x]||0;
const bankBln=g=>g.bank>0?Math.min(g.bank,g.bankP)+g.bank*.01:0,mertuaBln=g=>Math.min(g.mertua,10),invBln=g=>g.invT==='janji'&&g.invLeft>0?g.inv*1.5/tenorI(g.inv):0;
const cicil=g=>g.pst?cicilCab(cabKu(g)):bankBln(g)+bank2Bln(g)+mertuaBln(g)+invBln(g);
// okupansi impas: berapa persen court harus terisi supaya semua biaya bulanan tertutup
function impas(g,price){const h=(g.jam8===1?20:g.jam8===2?21:LOC[g.loc].tutup)-6,fix=opsOf(g)+biayaRusak(g,.7)+biayaAturan(g)+sewaG(g)+gajiOf(g)+cicil(g)-jmlFas(g),per=fasSesi(g)+parkirPer(g);return fix/(g.courts*h/2*(price*.06*.9+per))}
// ---------- kerusakan court
const kaliRusak=g=>RUSAKX[g.jenis]*(g.up.udin?.5:1)*rusakM(g),hargaRusak=c=>Math.max(1,Math.round(c.rs[1]*kaliRusak(G)));
const biayaRusak=(g,o)=>o*g.courts*21*peluangRusak(g)*RUSAK.reduce((s,x)=>s+x[1],0)/RUSAK.length*kaliRusak(g); // perkiraan sebulan
function rusakin(c,n){c.st='fix';c.players=[];c.rs=n?RUSAK.find(x=>x[0]===n):one(RUSAK);c.t=G.up.udin?1:7;snd('bad');if(G.up.udin)return;const h=hargaRusak(c);say(`${c.rs[0]}. Perbaikan ${rp(h)}, kalau dibiarkan jadi ${rp(h*1.5)}.`);if(!G.kenal.rusak){G.kenal.rusak=1;hint('Court rusak! Ketuk court-nya sebelum biaya perbaikan naik',5)}}
function perbaiki(c,i,x=1){const h=hargaRusak(c)*x;G.cash-=h;R.log.rusak+=h;R.log.nRusak++;c.st='open';c.t=.25;float(i,'-'+rp(h),'#ff9b8f',18);hud()}
const isPrime=h=>h>=17&&h<21;
// ---------- persaingan: tiap tempat punya daya tarik, pengunjung terbagi sesuai porsinya
const tarikKu=()=>(G.rating/4)**1.6*minatHarga()**.6*COURT[G.jenis].suka*(1+.07*nFas())*(.7+.45*loyalG()+G.fame/250);
const tarikRival=v=>AREA.k*v.q*(v.mega?1:kuatPasar())*(1+.1*v.fas)*lim(1.9-.9*(v.price*(v.promo>0?.75:1))/(fairOf(G)*.95),.3,1.5)*(v.promo>0?1.15:1);
function pangsa(){const me=tarikKu(),rv=G.rival.map(tarikRival),t=me+rv.reduce((a,b)=>a+b,0);return{me:me/t,rv:rv.map(x=>x/t)}}
// ---------- kunjungan: sesi/hari dari orang lewat + member, lalu dibagi per jam
function sesi(){const s=porsi(),L=LOC[G.loc],pf=minatHarga(),l=loyalG(),b=.45+.4*l;
 return{lewat:L.minat*minatPuas()*(1-sepiAwal(asing()))*(.3+G.fame/75)*pf*hypeOf(G.month)*padelK()*s*PARKIR[G.parkir].suka*(1+(G.buzz||0))*(G.up.neon?1.08:1)*(R&&R.van?.75:1),member:G.member*.034*Math.sqrt(pf)*(1+.35*l)*(b+(1-b)*Math.min(1,s))}}
function butuh(h){const H=R.close-6,s=sesi(),k=jalan('komunitas');const z=kaliPuas();let d=(s.lewat+s.member*z)*2/H*peak(h)/R.mean*CFG.ramai*kaliK(h)*kaliM(h)*kaliKota(h);if(h<15&&jalan('promo'))d*=1.75;if(k)d+=.9*z;if(h>=18&&jalan('regular'))d+=(.35+Math.min(.9,G.member/110))*z;if(h<16&&jalan('academy'))d+=Math.min(G.courts*porsiKelas(),isiKelas())*z;if(jamAnak(h)&&jalan('youth'))d+=butuhAnak()*z;const g=gratisS(h);return d*(1+.7*g)+.45*G.courts*.5*g}
// ---------- satu bulan berjalan
function startRound(){hide();G.progB=Object.fromEntries(G.prog.map(p=>[p.k,1]));floats=[];for(const x of G.kl)x.d=0;mode='play';paused=beku=false;lapisJeda();const close=Math.min(tutup(),G.early>0?20:24);if(G.early>0)G.early--;
 let m=0,n=0;for(let h=6;h<close;h+=.5){m+=peak(h);n++}
 dasarJ='';R={t:0,bb:1+(Math.random()*2e9|0),un:0,hour:6,close,mean:m/n,end:CFG.minggu*4,week:0,courts:[...Array(G.courts)].map((_,i)=>({st:'open',players:[],t:.3+i*.35,dur:1})),busy:0,tot:0,crowd:0,walk:[],seed:Math.random()*9|0,rain:0,basah:0,van:0,
  rainAt:G.atap?1e9:(kabarK(G)||{}).air?rnd(3,8):Math.random()<.5?rnd(8,42):1e9,vanAt:G.liar==='usir'&&Math.random()<.6?rnd(6,36):1e9,evAt:G.month>1?rnd(7,20):rnd(14,24),drAt:G.month>1?rnd(27,43):rnd(34,43),dr2At:1e9,sayT:2,
  log:{fasK:{},rusak:0,nRusak:0,sewa:0,fas:0,parkir:0,ev:0,prog:0,masuk:0,tiket:0,spon:0,ortu:0,kelasY:0,kt:0,jrP:0,jrS:0,jrC:0,kelas:0,n:0,tolak:0,blok:[[0,0],[0,0],[0,0],[0,0]],hasil:[],nGg:0,beres:0,macet:0,telat:[],setia:1,kabur:0,tag:{},naik:0,pasang:0}};R.lb=R.lt=0;if(G.month>2&&Math.random()<.45){R.drAt=rnd(23,29);R.dr2At=rnd(37,44)} // bulan ramai: dua drama
 $('spd').textContent=speed+'x';$('pause').textContent='Jeda';$('when').textContent=`${diMana()}, mgg 1, 06.00`;$('day').firstElementChild.style.transform='scaleX(0)';tray();hud();pasar();
 G.pst?sayL(wakil(G.loc),depan(LOGAT[G.loc].halo)):say(G.month===1?'Pintu dibuka. Orang datang sendiri, tugasmu bikin mereka punya alasan.':`Bulan ${G.month} dimulai. ${one(['Kopi sudah diseduh, kaca sudah dilap.','Mas Udin sudah menyapu, sebagian.','Grup WA sudah ramai dari subuh.'])}`);
 hint(G.month===1?'Pengunjung masuk otomatis. Bulan ini jalankan rencanamu, atur tarif di bawah':'',7);}
const TAGF={youth:[5,5,5,5],sirnas:[3,0,5,6],eksib:[4,3,4,0],academy:[5,5,2,5],regular:[0,3,6,1],turnamen:[3,0,6,5],komunitas:[2,1,7,4]};
function isi(c,i,h){const pay={};let tag='';const T=acara(),X=i===0&&h>=16&&jalan('eksib');
 if(T&&T.left<=1)tag=T.k;else if(X)tag='eksib';else if(jamAnak(h)&&jalan('youth')&&(i===1||Math.random()<porsiAnak()))tag='youth';else if(h<16&&jalan('academy')&&Math.random()<Math.min(.8,isiKelas()/G.courts*1.3))tag='academy';else if(h>=18&&jalan('regular')&&Math.random()<.6)tag='regular';else if(jalan('komunitas')&&Math.random()<.45)tag='komunitas';
 c.g={academy:'pemula',youth:'pemula',regular:'kompetitif',turnamen:'kompetitif',sirnas:'kompetitif',komunitas:'sosial'}[tag]||pilihGrup();c.tag=tag;c.st='play';c.t=0;c.dur=rnd(1.9,3);c.h=h;const f=TAGF[tag];c.players=[0,1,2,3].map(k=>({f:f?f[k]:tokoh(c.g),show:tag==='academy'||tag==='youth'?k%2*(tag==='youth'):Math.random()*4|0}));
 const[a,b]=lot(i),e=ROWS()*LB;R.walk.push({t:0,x:i%2?24:10,y:e+3,a:a+5,b:b+20,f:Math.random()*FOLK.length|0});snd('in')}
function unit(c){const h=c.h;let u=G.price*.06;if(c.tag==='turnamen'||c.tag==='sirnas'||c.tag==='eksib')u=0;else if(c.tag==='academy')u*=.55;else if(c.tag==='youth')u*=.5;else if(c.tag==='komunitas')u*=.7;else if(h<15&&jalan('promo'))u*=.75;if(G.up.prime&&isPrime(h)&&c.tag!=='turnamen')u*=1.25;if(G.atur.pemula&&h>=11&&h<15)u*=.85;return c.tag==='turnamen'?0:u*tarifS(h)}
function step(dt){R.t+=dt;const W=CFG.minggu,H=R.close-6,wk=Math.min(3,R.t/W|0);R.hour=6+H*((R.t%W)/W);const h=R.hour,D=butuh(h),T=acara(),full=T&&T.left<=1;
 if(wk>R.week){R.week=wk;mingguan();simpanJalan(1)}
 for(const p of[...G.prog])if(!tetapP(p.k)&&(p.left-=dt/W)<=0){G.prog=G.prog.filter(x=>x!==p);G.cd[p.k]=PROG[p.k].cd;undi(()=>selesai(p));if(paused)return}
 for(const k in G.cd)if((G.cd[k]-=dt/W)<=0)delete G.cd[k];
 if(R.t>R.rainAt){R.rainAt=(kabarK(G)||{}).air?R.t+rnd(8,13):1e9;R.rain=2.6;R.basah=4;G.pst?sayL(wakil(G.loc),LOGAT[G.loc].hujan):say('Hujan. Yang main bubar, yang nonton pura-pura mau main.')}if(R.rain>0)R.rain-=dt;if(R.basah>0)R.basah-=dt;
 const tutupHujan=R.basah>0&&!G.atap,f=full?1:isiF(D),b=R.log.blok[h<11?0:h<15?1:h<19?2:3];let noise=0;
 R.courts.forEach((c,i)=>{const siap=c.st!=='seal';R.tot+=dt;b[1]+=dt;
  if(c.st==='play'){if(tutupHujan){bayar(c,i);return}c.t+=dt;R.busy+=dt;b[0]+=dt;noise++;if(Math.random()<dt*.5)snd('pok');if(c.t>=c.dur){bayar(c,i);if(Math.random()<peluangRusak(G))rusakin(c);else if(Math.random()<peluangG(G))ganggu(c);else if(Math.random()<f)isi(c,i,h)}}
  else if(c.st==='open'){if((c.t-=dt)<=0){c.t=rnd(.5,1.1);if(!tutupHujan&&(i===0&&h>=16&&jalan('eksib')||i===1&&jamAnak(h)&&jalan('youth')||Math.random()<f))isi(c,i,h)}}
  else if(c.st==='fix'){if((c.t-=dt)<=0){if(G.up.udin)perbaiki(c,i);else{R.log.telat.push(c.rs[0]);perbaiki(c,i,1.5);rate(-.05);say('Kelamaan rusak, terpaksa panggil tukang darurat. Lebih mahal, dan dia minta kopi.')}}}
  else if(c.st==='gg')jalanG(c,dt);
  else if((c.t-=dt)<=0)c.st='open'});
 const lebih=full?0:Math.max(0,D-G.courts);R.log.tolak+=lebih*dt*H/2/R.end;R.crowd+=((full?11:jalan('eksib')?7:jalan('komunitas')?5:1)+Math.min(8,D*1.2+lebih*4)-1-R.crowd)*Math.min(1,dt*1.5);R.lb+=lebih*dt;R.lt+=dt;
 for(const w of R.walk)w.t+=dt*1.5;R.walk=R.walk.filter(w=>w.t<1);
 if(R.t>R.vanAt){R.vanAt=1e9;R.van=4;hint('Tukang parkir liar balik lagi! Ketuk orangnya',4)}
 if(G.loc==='permukiman'&&noise){G.warga=Math.min(100,G.warga+dt*noise**.7*(h>=18?1.9:.35)*(G.up.redam?.35:1)*(G.atur.dj?1.35:1)*(G.atur.senyap?.7:1));if(G.warga>=100)return undi(pakRT)}
 if((R.sayT-=dt)<=0){R.sayT=rnd(4,6.5);celetuk()}
 if(R.jrQ&&R.jrQ.length&&R.t>R.jrQ[0].at)return undi(()=>tandingJr(R.jrQ.shift()));
 if(R.t>R.evAt)return undi(()=>{R.evAt=1e9;return event()});if(T&&((!T.d1&&T.left<=.92)||(T.d1&&!T.d2&&T.left<=.5)))return undi(()=>T.k==='sirnas'?dramaSir(T):dramaTurnamen(T));if(R.t>R.ktAt)return undi(()=>{R.ktAt=1e9;return intrikKt()});if(R.t>R.drAt&&undi(()=>{R.drAt=R.dr2At;R.dr2At=1e9;return dramaPemain()}))return
 if(R.t>=R.end)endRound()}
function bayar(c,i){const H=R.close-6,k=c.t*H/2/R.end,u=unit(c)*k,kf=k*(c.tag==='turnamen'||c.tag==='sirnas'?2:1),per=fasSesi(G)*kf,pk=parkirPer(G)*k,L=R.log;L.sewa+=u;for(const x of FASU)if(G.up[x.k]&&x.m)catatFas(L,x.k,x.m*kf);L.parkir+=pk;L.n+=k*30;if(c.tag)L.tag[c.tag]=(L.tag[c.tag]||0)+k*30;G.cash+=u+per+pk;const tot=u+per+pk;if(tot>.5){float(i,'+'+rp(tot),'#ffc91f',17);floats[floats.length-1].h=puasG()[c.g||'pemula'];snd('cash')}c.st='open';c.t=rnd(.05,.25);c.players=[];hud()}
// tiap minggu: rating mendekati mutu, member tumbuh atau kabur, nama memudar
function mingguan(){puasMinggu(R.lt?lim(R.lb/R.lt/G.courts*1.5,0,1):0);R.lb=R.lt=0;G.fame=Math.max(4,G.fame*pudar()*famaM());if(G.gaung>0)G.gaung--;
 const kunj=sesi().lewat*Math.min(1,R.busy/R.tot+.3),naik=kunj*.22*(G.rating/4)**2,kabur=G.member*kaburan()+desakan();R.log.setia*=1-kaburan();R.log.kabur+=kabur;klasemen();naikLevel();geserLoyal();mingguS();if(mode==='play'&&Math.random()<.6)bisikKunci();G.member=Math.max(0,G.member+naik-kabur);
 if(jalan('academy')){G.murid=lim(G.murid+(1.2+G.fame/30)*(G.rating/4),0,16*G.courts);G.member+=G.murid*.05}if(jalan('youth'))R.log.ortu+=tumbuhAnak();pasar();hud()}
// ---------- klasemen Trekkr: nama dan ELO, skala tier mengikuti Trekkr
const TIERE=e=>e<900?'Beginner':e<1200?'Upper Beginner':e<1500?'Lower Bronze':e<1800?'Bronze':e<2100?'Upper Bronze':e<2500?'Silver':e<3000?'Gold':'Platinum';
function klBaru(){G.kl=[...FOLK].sort(()=>Math.random()-.5).slice(0,6).map((f,i)=>({n:f.n,e:Math.round(1640-i*62+rnd(-20,20)),d:0})).sort((a,b)=>b.e-a.e)}
// kursi kosong di Leaderboard (cabang dijual) diisi pemain lain, supaya selalu enam nama
function klIsi(){for(const f of FOLK){if(!G.kl.length||G.kl.length>=6)break;if(!G.kl.some(x=>x.n===f.n))G.kl.push({n:f.n,e:Math.round(rnd(1320,1420)),d:0})}G.kl.sort((a,b)=>b.e-a.e)}
function klasemen(){klIsi();const liga=jalan('regular');if(!G.kl.length||!(G.papan||liga))return;const top=G.kl[0].n;for(const x of G.kl)if(liga||Math.random()<.5){const d=Math.round(rnd(6,liga?38:22))*(Math.random()<.5-(x.e-1500)/1600?1:-1),e=Math.round(lim(x.e+d,700,3600));x.d+=e-x.e;x.e=e}G.kl.sort((a,b)=>b.e-a.e);
 if(mode==='play'&&(liga||Math.random()<.4))say(G.kl[0].n!==top?`${G.kl[0].n} menyalip ${top} di leaderboard Trekkr. Grup WA langsung panas.`:one([`${top} masih #1. Sudah tiga hari pakai jaket sendiri bertulisan "Number One".`,`${G.kl[G.kl.length-1].n} di posisi buncit. Katanya raketnya belum "nyatu".`]))}
const tabelKl=(n=5)=>`<div class="kl">${G.kl.slice(0,n).map((x,i)=>`<i>${i+1}</i><span class="${i?'':'n1'}">${x.n}</span><i>${x.k?KOTA[x.k].n:TIERE(x.e)}</i><b class="${x.d<0?'dn':'up'}">${x.d?(x.d>0?'+':'')+x.d:'='}</b>`).join('')}</div>`;
function bukaPapan(){paused=true;const m=$('mbox'),p=PROG.papan;m.innerHTML=`<h2>Trekkr Leaderboard</h2><p>${p.d}</p><div class="tk" style="margin:0 5px 18px 0"><h3>${p.p[0]}</h3>${tabelKl(6)}<p>${p.p[1]}</p>${tautP('papan','papan')}</div><button class="btn alt" id="bt">Kembali</button>`;$('modal').hidden=false;$('bt').onclick=()=>{$('modal').hidden=true;paused=false;last=0}}
// ---------- program
const slot=()=>CFG.tim+(G.up.manajer?1:0),pakai=()=>G.prog.filter(p=>!tetapP(p.k)).length;
// arus kas bulan berjalan; dipakai panel bawah dan laporan akhir bulan supaya angkanya selalu sama
// tutup: iuran, gym, dan DP sudah dicatat ke R.log (dipanggil dari endRound)
function neraca(tutup){const L=R.log,ac=jalan('academy'),fb=tutup?[]:fasBulan(G),gym=fb.reduce((s,x)=>s+x[1],0),kelas=tutup?L.kelas:ac?G.murid*IURAN:0,yt=jalan('youth'),kelasY=tutup?L.kelasY:iuranY(),dp=tutup?L.dp||0:G.atur.dp?L.sewa*.05:0,row=[],utang=[],jml=a=>a.reduce((s,x)=>s+x[1],0);
 const masuk=[['Sewa court',L.sewa],...FASU.map(u=>[u.n,(L.fasK[u.k]||0)+(fb.find(x=>x[0]===u.k)||[0,0])[1]]),['DP hangus',dp],['Iuran academy',kelas],['Iuran youth academy',kelasY],['Turnamen',L.masuk],['Tiket exhibition',L.tiket],['Sponsor',L.spon],['Hadiah tanding atlet',L.jrP],['Sponsor atlet',L.jrS],['Urusan ketua PDPI',L.kt],['Parkir',L.parkir]].filter(x=>x[1]>0);
 row.push(...(G.tanah?[]:[['Sewa lahan',sewaG(G)]]),['Listrik, staf, kebersihan',opsOf(G)]);const gj=gajiOf(G)+(ac?PROG.academy.g:0)+(yt?PROG.youth.g:0);if(gj)row.push([G.pst?ac?'Gaji manajer + coach':'Gaji manajer cabang':'Fasilitas + karyawan',gj]);const ba=biayaAturan(G);if(ba)row.push(['Aturan main',ba]);row.push(['Pajak hiburan 10%',L.sewa*.1]);
 const op=jml(masuk)+L.ev+(L.pra||0)-L.prog-L.rusak-L.jrC-jml(row),kas=G.cash+(tutup?0:gym+kelas+kelasY+dp),bb=bankBln(G),mb=mertuaBln(G),ib=invBln(G);
 if(G.pst){const v=cabKu(),c=cicilCab(v);if(c)utang.push(['Cicilan bank cabang',c]);if(v.inv&&op>0)utang.push([`Jatah investor cabang ${persenC(jatahInv(v))}`,op*jatahInv(v)])}else{if(bb)utang.push(['Cicilan bank',bb]);if(bank2Bln(G))utang.push(['Cicilan pinjaman kedua',bank2Bln(G)]);if(mb)utang.push(['Cicil ke mertua',mb]);if(ib)utang.push(['Janji ke investor',ib]);else if(G.invT==='bagi'&&op>0){const s=setorInv(G,op);utang.push([`Bagi hasil investor ${Math.round(s/op*100)}%`,s])};if(G.owe)utang.push(['Cicilan grup WA',G.owe])}if(kas<0)utang.push(['Bunga paylater',-kas*.05]);
 const pra=L.pra||0,ti=jml(masuk)+Math.max(0,L.ev)+Math.max(0,pra),to=jml(row)+jml(utang)+L.prog+L.rusak+L.jrC+Math.max(0,-L.ev)+Math.max(0,-pra);return{masuk,row,utang,op,ti,to,net:ti-to}}
const barisKas=(a,b,m)=>`<div class="${m?'m':''}"><span>${a}</span><span>${m?'-':''}${rp(b)}</span></div>`;
const sisaProg=(p,k)=>k==='academy'?Math.round(G.murid)+' murid':k==='youth'?Math.round(G.anak)+' anak':k==='turnamen'||k==='sirnas'?(p.left>1?k==='sirnas'?'Persiapan':'Promosi':'Tanding!'):`Sisa ${Math.ceil(p.left)} mgg`;
let trayKey='';const kunci=()=>G.prog.map(p=>p.k+sisaProg(p,p.k)).join();
function tray(){if(!R)return;const kol=(j,id,a)=>`<div><h4>${j}<b id="${id}"></b></h4>${a.map((t,i)=>`<p><span>${t}</span><span id="${id+i}"></span></p>`).join('')}</div>`;
 $('queue').innerHTML=`<button id="kas" aria-label="Rincian arus kas"><span class="kj">Arus kas bulan ${G.month}<b id="kn"></b></span><span class="kb"><i id="kbar"></i></span><span class="kk">${kol('Masuk','ki',['Sewa court','Fasilitas, parkir','Lain-lain'])}${kol('Keluar','ko',['Operasional','Cicilan','Program, drama'])}</span></button><div class="pj">${G.prog.map(p=>`<button data-k="${p.k}" style="--c:${PROG[p.k].col}"><b>${namaP(p.k,1)}</b><span>${sisaProg(p,p.k)}</span></button>`).join('')||'<p>Tanpa program. Pilih lagi di awal bulan depan.</p>'}</div>`;trayKey=kunci();arusKas()}
function arusKas(){if(!R||!$('kas'))return;const n=neraca(),L=R.log,v=(k,l)=>l.filter(x=>k.includes(x[0])).reduce((s,x)=>s+x[1],0),t=(i,x)=>$(i).textContent=rp(x<.05?0:x),court=v(['Sewa court'],n.masuk),fas=v([...FASU.map(u=>u.n),'Parkir'],n.masuk),ops=n.row.reduce((s,x)=>s+x[1],0)+L.rusak,ut=n.utang.reduce((s,x)=>s+x[1],0),ok=n.net>=0;
 t('ki',n.ti);t('ki0',court);t('ki1',fas);t('ki2',n.ti-court-fas);t('ko',n.to);t('ko0',ops);t('ko1',ut);t('ko2',n.to-ops-ut);
 $('kn').textContent=ok?'Untung '+rp(n.net):'Kurang '+rp(-n.net);$('kas').className=ok?'ok':'';$('kbar').style.transform=`scaleX(${lim(n.ti/n.to,0,1)})`;
 if(ok&&!R.impas&&R.t>2){R.impas=1;snd('seru');hint('Biaya bulan ini sudah tertutup. Mulai sekarang untung!',4)}}
function bukaKas(){if(!R)return;paused=true;const n=neraca(),L=R.log,r=barisKas,m=$('mbox');
 m.innerHTML=`<h2>Arus kas bulan ${G.month}</h2><p>Kas ${rp(G.cash)} di atas belum dipotong tagihan. Semua tagihan ditarik di akhir bulan, kecuali biaya program dan perbaikan court yang sudah dibayar di depan.</p><div class="struk" style="margin:0 0 14px"><h4>Uang masuk</h4>${n.masuk.map(x=>r(x[0],x[1])).join('')||r('Belum ada',0)}${L.ev>.01?r('Kejadian bulan ini',L.ev):''}${L.pra>.01?r('Urusan sebelum buka',L.pra):''}<h4>Uang keluar</h4>${L.pra<-.01?r('Urusan sebelum buka',-L.pra,1):''}${L.prog?r('Biaya program',L.prog,1):''}${L.jrC?r('Latihan dan tanding atlet',L.jrC,1):''}${L.rusak?r(`Perbaikan court (${L.nRusak}x)`,L.rusak,1):''}${L.ev<-.01?r('Kejadian bulan ini',-L.ev,1):''}${[...n.row,...n.utang].map(x=>r(x[0],x[1],1)).join('')}<div class="tot"><span>${n.net<0?'Masih kurang':'Sudah untung'}</span><span>${rp(Math.abs(n.net))}</span></div></div>${G.cab.length?`<p class="note">${G.pst?'Hasil pusat, cicilannya, dan cabang lain':'Hasil cabang'} baru dihitung di akhir bulan.</p>`:''}<button class="btn alt" id="ku">Rincian utang dan cara ekspansi</button><button class="btn" id="bt">Kembali</button>`;
 $('modal').hidden=false;m.scrollTop=0;$('ku').onclick=()=>bukaUtang(2);$('bt').onclick=()=>{$('modal').hidden=true;paused=false;last=0}}
const promoBox=(p,a)=>p?`<div class="tk" style="margin:4px 5px 18px 0"><h3>${p[0]}</h3><p style="margin:5px 0 11px;font-size:14px">${p[1]}</p>${a}</div>`:'';
function buka(k){const p=PROG[k],run=jalan(k),m=$('mbox');if(!run)return;paused=true;
 m.innerHTML=`<h2>${namaP(k)}</h2>${spP(k)?kepalaS(G.spon.m,'Sponsor '+sebutA[k]+' ini'):''}<p>${p.d}</p><div class="struk" style="margin:0 0 14px"><div><span>Efek</span><b style="text-align:right">${p.e}</b></div><div><span>Status</span><b>${sisaProg(run,k)}</b></div></div>${promoBox(p.p,p.p&&tautP(k,'program',k==='youth'?'mv':'vm'))}<button class="btn alt" id="bt">Kembali</button>`;$('modal').hidden=false;m.scrollTop=0;
 $('bt').onclick=()=>{$('modal').hidden=true;paused=false;last=0}}
function mulai(k){const p=PROG[k],c=hargaBuka(k);G.cash-=c;R.log.prog+=c;G.progB[k]=1;if(k==='papan'){G.papan=1;if(!G.kl.length)klBaru();say('Leaderboard menyala. Bapak Kompetitif langsung minta match ulang.');return}G.prog.push({k,left:p.w||1,w:p.w||1});G.pernah[k]=1;snd('qm');
 if(k==='academy'){G.murid=6;G.acB=0;say('Coach datang. Aksennya Madrid, KTP-nya Bekasi.')}if(k==='regular'){if(!G.kl.length)klBaru();say('Liga Trekkr dimulai. Yang ngaku Beginner langsung keringat dingin.')}
 if(k==='komunitas'){nama(5);say('Komunitas datang 40 orang. Yang sudah transfer 11.')}if(k==='promo')say('Promo siang jalan. Mendadak banyak yang izin ke dokter gigi.');if(k==='turnamen'){nama(6);say('Undian pakai roda putar. Rodanya tetap diprotes.')}if(k==='influ')say('Influencer tiba bersama 3 asisten dan 1 ring light.');if(k==='eksib')mulaiEksib();if(k==='sirnas')mulaiSir();if(k==='youth')mulaiYouth()}
function selesai(p){const L=R.log.hasil,k=p.k;
 if(k==='komunitas'){const n=Math.round(rnd(7,14)*G.rating/4);G.member+=n;L.push(`Komunitas: +${n} member`);say(`Komunitas pulang. ${n} orang jadi member, sisanya janji "nanti dikabarin".`)}
 if(k==='promo')say('Promo siang selesai. Dokter gigi kembali sepi.');
 if(k==='regular'){rate(.05);L.push((spP(k)?namaP(k,1):'Liga Trekkr')+': juaranya '+G.kl[0].n);say(`Musim liga selesai. ${G.kl[0].n} juara, klasemennya dilaminating sendiri.`)}
 if(k==='influ'){const r=Math.random(),q=.82**G.influN;G.influN++;const d=r<.5?rnd(18,27)*q:r<.85?rnd(7,12)*q:2;nama(d);const t=r<.5?'VIRAL! Videonya masuk FYP, ibumu ikut share.':r<.85?'Lumayan. 3.000 like, separuhnya dari Bangladesh.':'Zonk. Dia malah posting restoran sebelah. Kamu kebagian blur.';L.push('Influencer: '+(r<.5?'viral':r<.85?'lumayan':'zonk'));hint(t,5);say(t);snd(r<.85?'seru':'bad')}
 if(k==='eksib')malamEksib();if(k==='turnamen')juara();if(k==='sirnas')juaraSir(p);pasar();tray()}
function juara(){const T=[...TIM].sort(()=>Math.random()-.5).slice(0,4),a=one([0,1]),b=one([2,3]),w=one([a,b]),ps=pesertaT(G.member,G.fame),daftar=ps*.6,judul=kasT()?SPON[G.spon.m].n:'',spon=judul?bayarT():Math.random()<.35+G.fame/160?rnd(25,45)*(.6+G.fame/110):0,ngibul=!!G.siluman;G.siluman=0;if(ngibul)T[w]='Tim Masih Belajar';G.cash+=daftar+spon;R.log.masuk+=daftar+spon;nama(17);G.member+=ps*.5;G.turM=G.month;R.log.pasang=ps;const dd=dendam(ps);if(Math.random()<.6)G.ekor.push({k:'piala',m:G.month+1});rate(ngibul?-.15:.15);R.log.hasil.push(`Turnamen: ${ps} pasangan${judul?', sponsor '+judul:spon?', dapat sponsor':', tanpa sponsor'}`);snd('seru');
 paused=true;$('mbox').innerHTML=`<h2>Juara: ${T[w]}!</h2><div class="brk"><div>${T.map((t,i)=>`<span class="${i===a||i===b?'win':''}">${t}</span>`).join('')}</div><div><span class="${w===a?'win':''}">${T[a]}</span><span class="${w===b?'win':''}">${T[b]}</span></div><div><span class="win">${T[w]}</span></div></div>
 <p>${ngibul?'Si siluman juara kelas Beginner. Pidatonya: "Jujur, saya juga kaget."':judul?`Selamat datang di ${judul} Open. Pialanya bentuk logo, dan hadiah utamanya foto bareng spanduk.`:spon?'Sponsor puas, spanduknya masuk semua foto. Termasuk foto toilet.':'Seru, tapi sponsor belum tertarik. Naikkan nama tempatmu dulu.'}</p><p>${dd}</p>${promoBox(['Mau bikin turnamen beneran?',ngibul?'Ya pakai turnamenpadel.com. Mau tahu level asli pemain sebelum kena siluman? Cek di Trekkr.':'Ya pakai turnamenpadel.com. Undian, jadwal, dan skor live beres. Goodie bag tetap urusanmu.'],tautP('turnamen','juara')+(ngibul?tautP('papan','juara','m').replace('<a ','<a class="dua" '):''))}<div class="struk" style="margin:0 0 14px"><div><span>Pendaftaran ${ps} pasangan</span><b>${rp(daftar)}</b></div><div><span>Sponsor${judul?' '+judul:''}</span><b>${spon?rp(spon):'-'}</b></div></div><button class="btn" id="bt">Tutup acara</button>`;$('mbox').scrollTop=0;$('modal').hidden=false;$('bt').onclick=()=>{$('modal').hidden=true;paused=false;last=0;tray()}}
// ---------- kejadian
function ask(t,b,opts,ad){paused=true;const m=$('mbox'),bagi=ad&&DRAMA.includes(ad),opsi=opts.map(o=>o[0]);m.innerHTML=(ad?'<canvas class="ad" aria-hidden="true"></canvas>':'')+'<h2></h2><p></p>';m.querySelector('h2').textContent=t;{const p=m.querySelector('p');p.textContent=b;p.style.whiteSpace='pre-line'}opts.forEach(([l,f],i)=>{const e=document.createElement('button');e.className='btn ch'+(i?' alt':'');e.textContent=l;e.onclick=()=>{const c0=G.cash,p0={...puasG()},kt0=ktSnap(),res=f();if(res==null)return;simpanJalan();const d=G.cash-c0;m.innerHTML='<h2></h2><p></p>'+hasilPuas(p0)+hasilKt(kt0)+'<button class="btn">Lanjut</button>';m.children[0].textContent=d>.01?'+'+rp(d):d<-.01?rp(d):'Oke, Juragan';m.children[1].textContent=res;m.querySelector('.btn').onclick=()=>{$('modal').hidden=true;paused=false;last=0;pasar();tray();if(mode==='plan')rencana();if(R&&R.t>=R.end)endRound()};if(bagi)tombolT(m,ad,t,b,opsi,l,'hasil')};m.append(e)});if(bagi)tombolT(m,ad,t,b,opsi,'','tanya');$('modal').hidden=false;if(ad)panggung(m.firstChild,ad)}
function event(){if(G.month===1){const e=one(BUKA_EV);return ask(e.t,e.b,e.o)}if(dramaPuas())return;const f=EVENTS.find(e=>e.first&&e.when());if(f&&Math.random()<.75)return ask(f.t,f.b,f.o);if(!G.izin&&G.month>=3&&Math.random()<.45)return sidak();let p=EVENTS.filter(e=>!e.first&&!G.seen.includes(e.k)&&(!e.when||e.when()));if(!p.length){G.seen=[];p=EVENTS.filter(e=>!e.first&&(!e.when||e.when()))}const e=one(p);G.seen.push(e.k);ask(e.t,e.b,e.o)}
function sidak(){const c=CFG.izin;ask('Sidak! Mana izinnya?','Petugas datang bawa stiker segel ukuran jumbo. Kamu bawa senyum. Senyum tidak termasuk dokumen PBG.',[[`Urus izin sekarang (${rp(c+25)}, termasuk denda)`,()=>{if(G.cash<c+25)return'Uangmu kurang, jadi petugasnya menunggu. '+seal(7);money(-c-25);G.izin=1;return'Izin beres. Kamu sekarang spesies langka: lapangan yang berizin.'}],['Pasrah disegel sementara',()=>seal(11)]])}
function seal(s){R.courts.forEach(c=>{c.st='seal';c.t=s;c.players=[]});rate(-.1);nama(-6);return'Semua court disegel hampir seminggu. Stikernya lumayan estetik.'}
function pakRT(){const n=10+G.courts*6;ask('Pak RT datang, bawa 11 warga','"Bunyi pok-pok-pok itu masuk ke mimpi istri saya. Di mimpinya pun dia kalah."',[[`Kompensasi + bingkisan (${rp(n)})`,()=>{money(-n);G.warga=25;return'Warga pulang bawa bingkisan. Dua orang malah daftar member.'}],['Janji tutup jam 20.00 bulan depan',()=>{G.early=1;G.warga=30;return'Warga tenang. Jam paling ramai kamu juga ikut tenang.'}]])}
// ---------- akhir bulan
function endRound(){siapRaya();R.courts.forEach((c,i)=>{if(c.st==='play')bayar(c,i);else if(c.st==='fix')perbaiki(c,i)});mingguan();const L=R.log;
 R.occ=R.busy/R.tot;R.be=impas(G,G.price);for(const[k,v]of fasBulan(G)){catatFas(L,k,v);G.cash+=v}G.fasL={};for(const u of FASU)if(G.up[u.k])G.fasL[u.k]=L.fasK[u.k]||0;if(jalan('academy')){L.kelas=G.murid*IURAN;G.cash+=L.kelas}L.kelasY=iuranY();G.cash+=L.kelasY;
 if(G.atur.dp){L.dp=L.sewa*.05;G.cash+=L.dp}const{row,utang,op,ti,to}=neraca(1),sisa0=totalUtang().sisa,cp=G.pst?cicilP(G):0;G.pinjam.bunga+=G.bank*.01;G.pinjam.bagi+=(utang.find(x=>x[0].startsWith('Bagi hasil'))||[0,0])[1];if(!G.pst)hitungInv(op);
 if(bankBln(G))G.bank=Math.max(0,G.bank-G.bankP);if(G.bank2>0){G.bunga2+=G.bank2*P2.bunga;G.bank2=G.bank2-G.bank2P<.05?0:G.bank2-G.bank2P}G.mertua-=mertuaBln(G);if(invBln(G)&&--G.invLeft<=0){G.inv=0;G.invT=''}if(G.owe){if(!G.oweLeft)G.oweLeft=5;if(--G.oweLeft<=0){G.owe=0;G.oweLeft=0}}
 ausBulan();bulanYouth(L);if(G.pst)catatCab(ti-to);else catatBep(op);const cab=bulanCab(cp);G.pst?cekAsal(G.pst.net||0,G.pst.occL||0):cekAsal(ti-to,R.occ);const jrA=bulanJr(L),hc=cab.reduce((s,x)=>s+x[1],0),keluar=[...row,...utang].reduce((s,x)=>s+x[1],0),net=ti-to+hc;G.cash+=hc-keluar;R.balik=sisa0-totalUtang().sisa;R.cab=cab;G.untung=net>0?(G.untung||0)+1:0;R.costs=[...(L.prog?[['Biaya program',L.prog]]:[]),...(L.jrC?[['Latihan dan tanding atlet',L.jrC]]:[]),...(L.rusak?[[`Perbaikan court (${L.nRusak}x)`,L.rusak]]:[]),...row];R.utang=utang;
 if(!sultanK())G.life+=net;catatPajak(net);G.best=Math.max(G.best,net);R.net=net;if(G.month===1){const v=nilaiBuka(R.occ,R.be),b=BUKA[v];R.buka=b;G.bukaH=v;nama(b.f);rate(b.r);G.member+=b.m}G.occL=R.occ;G.netL=net;G.untB=net>0?(G.untB||0)+1:0;G.blokL=L.blok.map(x=>x[1]?x[0]/x[1]:0);G.month++;bulanBep();bulanKt(L);catatTahun();akhirS(L);G.warga=Math.max(0,G.warga-22);G.buzz=(G.buzz||0)*.4;G.influN*=.8;G.eksN=(G.eksN||0)*.8;G.kenang=G.kenang.filter(x=>--x.n>0);for(const k in PROG)if(PROG[k].w)G.bosan[k]=G.progB[k]?(G.bosan[k]||0)+1:Math.max(0,(G.bosan[k]||0)-2);
 {const s=pangsa();R.share=s.me;R.porsi=porsi();R.nomA=nomorA(s);R.nomL=G.nomA;G.nomA=R.nomA}bulanKisah();mode='report';R.ti=ti;G.saran=G.cash>CFG.debtLimit?kumpulSaran(G.blokL):null;R.capai=G.cash>CFG.debtLimit?cekTarget():[];R.tkh=G.cash>CFG.debtLimit?nilaiTakhta():null;G.habis=G.cash>CFG.debtLimit?0:1;save();hud();hint('');if(G.cash>CFG.debtLimit||!bisaAkhirK())ukur(G.cash<=CFG.debtLimit?'bangkrut':'bulan',{bulan:G.month-1,level:pangkat()+1});G.cash<=CFG.debtLimit?tawarAkhirK()||bust():report()}
function copy(b,t){const ok=()=>{b.textContent='Tersalin! Tempel di grup padel'},no=()=>{b.textContent=t;b.style.userSelect='text'};try{navigator.clipboard.writeText(t).then(ok,no)}catch(e){no()}}
function sponsor(done){const m=$('mbox');let s=5;m.innerHTML=`<div class="tk" style="margin:0 5px 5px 0"><h3>Main bareng tanpa ribut skor</h3><p>Pakai Trekkr Quick Match: bikin Americano atau Mexicano langsung di browser, dan ELO tiap pemain ikut dihitung. Cek ke sini.</p>${tautP('quick','bonus','m')}<button id="cls" disabled></button></div>`;$('modal').hidden=false;const b=$('cls'),tick=()=>{b.textContent=s>0?`Bonus dalam ${s} detik`:'Ambil bonus';b.disabled=s>0;if(s-->0)setTimeout(tick,1000)};tick();b.onclick=()=>{$('modal').hidden=true;done()}}
function bust(kudeta){const o=G,S=!kudeta&&o.bank+o.bank2>0&&o.bank+o.bank2>=o.inv?['Court disita bank.','Orang bank yang dulu cuma mau ngopi sekarang pegang kuncinya.']:kudeta||o.inv>0?['Kamu dikudeta investor.',(o.merek||'Lapanganmu')+' resmi berganti nama jadi Padel-ema. Kamu dapat 1 kaus.']:['Balik kerja kantoran.','Lapangan dibeli orang yang yakin padel nggak akan pernah jenuh. HRD menyambutmu dengan senyum.'],txt=`${o.merek||'Lapangan padelku'} DIJUAL RUGI di bulan ${o.month-1}. ${o.courts} court${o.cash<0?', minus '+rp(-o.cash):''}. Ada yang minat? Nego sampai jadi. https://juragan.trekkr.online`;
 $('report').innerHTML=`<div class="top"><div><small>Bulan ${o.month-1}</small><h2>${S[0]}</h2></div></div><div class="body"><p style="font-size:17px">${S[1]}</p><div class="struk"><div><span>Bertahan</span><span>${o.month-1} bulan</span></div><div><span>Court terakhir</span><span>${o.courts}</span></div><div class="tot"><span>Kas</span><span>${rp(o.cash)}</span></div></div><p class="note">Pengalaman pahit ada harganya: tabungan awal berikutnya lebih besar Rp50 jt.</p><br><button class="btn alt" id="copy">Salin iklan jual lapangan</button></div><div class="foot"><button class="btn" id="again">Bangkit lagi</button></div>`;
 G=fresh(o.runs+1);G.sound=o.sound;G.dseen=o.dseen;G.kbr=o.kbr;G.lg=o.lg;save();show('report');$('copy').onclick=e=>copy(e.target,txt);$('again').onclick=()=>{D=null;buildPage()}}
// ---------- modal & rencana bangun
let D=null;
const tabung=()=>500+Math.min(G.runs,6)*50,dana=()=>sendiriD()+mertuaD()+D.bank+D.inv;
const asG=()=>Object.assign(fresh(),{merek:(D.merek||'').trim()||usul(),asal:D.kota,loc:D.loc,jenis:D.jenis,courts:D.n,up:D.up,parkir:D.parkir,bank:D.bank,bankP:D.bank/tenorB(D.bank),mertua:mertuaD(),inv:D.inv,invT:D.inv?D.t:'',invLeft:tenorI(D.inv)});
const MAKSDANA=()=>tabung()+200+400+2*MAKSP;
const siapD=()=>{if(!D){D={kota:'jakarta',loc:'ruko',jenis:'tiongkok',n:2,atap:0,izin:1,parkir:1,up:{},mobil:0,mertua:0,bank:0,inv:0,sb:'',t:'bagi',merek:usul()}}G.asal=D.kota};
const biaya=()=>(G.asal=D.kota,0)+COURT[D.jenis].c*D.n+(D.atap?CFG.atap*D.n:0)+CFG.dasar+(D.izin?CFG.izin:0)+sewaLahan(D.loc,D.n)*CFG.deposit+UPS.reduce((s,u)=>s+(D.up[u.k]?u.c:0),0);
// langkah 1: pilih mau membangun apa; ke: bagian yang dituju saat kembali dari halaman modal
function buildPage(ke){siapD();mode='plan';snap(buildPage);const g=Object.assign(asG(),{bank:0,mertua:0,inv:0,invT:''}),harga=Math.round(fairOf(g)/10)*10,be=impas(g,harga),b=biaya(),lebih=butuhD()-MAKSDANA();
 const pk=(k,o,cur,f)=>`<div class="pk">${Object.entries(o).map(([i,x])=>`<button data-k="${k}" data-v="${i}" class="${String(cur)===i?'on':''}"><b>${x.n}</b><em>${f(x)}</em><span>${x.d}</span></button>`).join('')}</div>`;
 const mahal=COURT[D.jenis].p*LOC[D.loc].x>LOC[D.loc].daya;
 $('plan').innerHTML=`<div class="top"><div><small>Langkah 1 dari 3</small><h2>Mau bangun apa?</h2></div></div><div class="body">
 <h3>Nama lapanganmu</h3>${isianNama(D.merek)}
 <p class="note" style="margin-bottom:14px">Sekarang pilih impianmu. Uangnya dicari di langkah berikutnya, termasuk modal kerja 3 bulan, dan semua pilihan ini masih bisa diubah.</p>
 ${pilihAsal()}
 <h3 id="s-loc">Lokasi di ${KOTA[D.kota].n}</h3>${pk('loc',Object.fromEntries(Object.entries(LOC).map(([k,x])=>[k,{...x,d:`${x.d} Sudah ada ${x.pes} lapangan lain.`}])),D.loc,x=>'sewa '+rp(luas(D.n)*x.s/12000)+'/bln')}
 <h3 id="s-jenis">Jenis lapangan</h3>${pk('jenis',COURT,D.jenis,x=>rp(x.c)+'/court')}
 ${mahal?'<p class="note" style="margin:-8px 0 16px;color:var(--red)">Warga sekitar nggak kuat bayar tarif court semewah ini. Pilih lokasi lebih elite atau court lebih murah.</p>':''}
 <h3 id="s-n">Jumlah court</h3><div class="price"><button id="cm" aria-label="Kurangi court">-</button><div><b>${D.n} court</b><span class="note">peminat awal di sini cukup untuk ±${Math.max(2,Math.round(LOC[D.loc].minat/3.4))} court</span></div><button id="cp" aria-label="Tambah court">+</button></div><br>
 <h3 id="s-fas">Pelengkap</h3><div class="pk">
 <button data-t="atap" class="${D.atap?'on':''}"><b>Atap semua court</b><em>${rp(CFG.atap*D.n)}</em><span>Bebas drama hujan.</span></button>
 <button data-t="izin" class="${D.izin?'on':''}"><b>Izin PBG + SLF</b><em>${rp(CFG.izin)}</em><span>Tanpa ini hemat, tapi siap-siap disegel.</span></button></div>
 <h3>Fasilitas</h3><div class="pk">${UPS.filter(u=>u.fas).map(u=>`<button data-u="${u.k}" class="${D.up[u.k]?'on':''}"><b>${u.n}</b><em>${rp(u.c)}</em><span>${u.d}</span>${infoFas(u,g,.55)}</button>`).join('')}</div>
 <h3>Parkir</h3><div class="pk h3">${PARKIR.map((p,i)=>`<button data-k="parkir" data-v="${i}" class="${D.parkir===i?'on':''}"><b>${p.n}</b><em>${['Ramai','Standar','Sepi'][i]}</em></button>`).join('')}</div>
 ${infoMewah()}
 </div><div class="foot"><div class="sum"><div>Biaya bangun<b class="${lebih>0?'bad':''}">${rp(b)}</b></div><div>Biaya jalan<b>${rp(kerjaD())}/bln</b></div><div style="grid-column:1/-1">${lebih>0?`Kemahalan. Semua sumber uang digabung cuma ${rp(MAKSDANA())}.`:`Sebelum cicilan, court harus terisi <b style="display:inline">${Math.round(be*100)}%</b> biar nggak tekor`}</div></div>
 <button class="btn" id="nx" style="margin:0" ${lebih>0?'disabled':''}>${lebih>0?'Kurangi '+rp(lebih)+' dulu':D.modal?'Kembali ke modal':'Lanjut cari uangnya'}</button></div>`;
 keep('plan');pasangNama(v=>D.merek=v);if(ke&&$('s-'+ke))$('s-'+ke).scrollIntoView({block:'start'});const q=(s,f)=>$('plan').querySelectorAll(s).forEach(b=>b.onclick=()=>{f(b.dataset);buildPage()});
 q('[data-k]',d=>D[d.k]=isNaN(d.v)?d.v:+d.v);q('[data-t]',d=>D[d.t]=D[d.t]?0:1);q('[data-u]',d=>{D.up={...D.up};D.up[d.u]?delete D.up[d.u]:D.up[d.u]=1});
 $('cm').onclick=()=>{D.n=Math.max(2,D.n-1);buildPage()};$('cp').onclick=()=>{D.n=Math.min(CFG.maxCourt,D.n+1);buildPage()};$('nx').onclick=()=>modalPage()}
function proyek(){const M=[['Tiga bulan kemudian...','Kaca sempat terpasang terbalik. Mandor pulang kampung dua kali. Entah bagaimana, '+merek()+' akhirnya berdiri di '+namaKota()+', di antara '+G.rival.length+' lapangan padel lain.'],['Akhirnya jadi juga','Tukang bilang "minggu depan beres" selama sebelas minggu. Minggu ke-12 dia benar, dan spanduk '+merek()+' dipasang di '+namaKota()+', bersebelahan dengan spanduk '+G.rival.length+' lapangan lain.']],m=one(M);hide();mode='title';hud();ask(m[0],m[1]+'\n\n'+NASIHAT,jawabNasihat(()=>{rencana();bukaTujuan(1);return null}))}
// ---------- rencana bulanan: program dipilih sebelum bulan dibuka
const hargaBuka=k=>G.month===1&&PROG[k].cb||PROG[k].c,tetapP=k=>!PROG[k].w;
const rataPuncak=c=>{let m=0,n=0;for(let h=6;h<c;h+=.5){m+=peak(h);n++}return m/n};
// ramalan: okupansi sebulan dan member yang bertahan, dengan program yang dipilih
function ramal(L){const simpan=[G,R],c=Math.min(tutup(),G.early>0?20:24),lama=G.prog;G={...G,up:{...G.up},puas:{...puasG()},progB:Object.fromEntries([...lama.map(p=>p.k),...L].map(k=>[k,1]))};const tm=G.member,tf=G.fame;let sewa=0;R={close:c,mean:rataPuncak(c)};if(L.includes('komunitas'))G.fame+=5;if(L.includes('eksib'))G.fame+=12;if(L.includes('turnamen'))G.fame+=6;if(L.includes('sirnas'))G.fame+=10;if(L.includes('academy'))G.murid=6;if(L.includes('youth'))G.anak=YT.awal;if(L.includes('papan'))G.papan=1;let tot=0,setia=1;
 for(let w=0;w<4;w++){G.prog=[...lama.filter(p=>tetapP(p.k)||p.left>w).map(p=>({k:p.k,left:p.left-w})),...L.filter(k=>k!=='papan'&&(tetapP(k)||w<PROG[k].w)).map(k=>({k,left:PROG[k].w-w}))];let s=0,n=0,u=0,lb=0;const T=acara(),penuh=T&&T.left<=1,km=jalan('komunitas'),ac=jalan('academy'),yt=jalan('youth');
  for(let h=6;h<c;h+=.5){const D=penuh?0:butuh(h),f=penuh?1:isiF(D),q=2.45*f/(2.45*f+.8*(1-f)+f*peluangG(G)*(G.up.resep?2.2:3));s+=q;n++;lb+=Math.max(0,D-G.courts);if(!penuh)u+=q*(h<15&&jalan('promo')?.77:1)*(km?.87:1)*(ac&&h<16?1-.45*Math.min(.8,isiKelas()/G.courts*1.3):1)*(yt&&jamAnak(h)?1-.5*porsiAnak():1)*(G.atur.pemula&&h>=11&&h<15?.85:1)*(G.up.prime&&isPrime(h)?1.25:1)*(L.includes('eksib')&&w===0&&h>=16?1-1/G.courts:1)*tarifS(h)}tot+=s/n;sewa+=u/n;puasMinggu(lim(lb/n/G.courts*1.5,0,1));
  if(w===0&&L.includes('influ'))G.fame+=16*.82**G.influN;if(w===0&&L.includes('eksib')){G.fame=Math.min(100,G.fame+tamu().f*lesuE(G));G.member+=8*lesuE(G);G.buzz=(G.buzz||0)+.12*lesuE(G);G.gaung=gaungE(L)}if(w===1&&L.includes('komunitas'))G.member+=10;geserLoyal();mingguS();if(penuh){const sn=T.k==='sirnas';G.turM=G.month;G.buzz=(G.buzz||0)+.2;G.fame=Math.min(100,G.fame+(sn?26:17));G.member+=sn?pasangSirN(G)*.4:5;if(sn)G.gaung=gaungE(L)}setia*=1-kaburan();G.fame*=pudar();G.member+=sesi().lewat*.2;if(jalan('academy'))G.murid+=2;if(yt)tumbuhAnak()}
 const o=tot/4,jam=G.courts*(c-6)/2,per=fasSesi(G)+parkirPer(G),sw=sewa/4*jam*G.price*.06,ps=pesertaT(tm,tf),
  op=sw*(.9+(G.atur.dp?.05:0))+per*o*jam+jmlFas(G)+(jalan('academy')?G.murid*IURAN-PROG.academy.g:0)+(jalan('youth')?iuranY()-PROG.youth.g:0)+(G.progB.turnamen?ps*.6+(kasT()||Math.min(1,.35+tf/140)*35*(.6+tf/110)):0)+(L.includes('eksib')?tiketE(tamu(),{fame:tf+12,courts:G.courts})*lesuE(G):0)+(L.includes('sirnas')?jmlSir({courts:G.courts,fame:tf+10}):0)+kasS(L)+jrNet()+kasKt()-sewaG(G)-opsOf(G)-biayaRusak(G,o)-gajiOf(G)-biayaAturan(G)-L.reduce((s,k)=>s+hargaBuka(k),0),
  net=op-cicil(G)-(G.pst?(op>0?op*jatahInv(cabKu()):0):setorInv(G,op)+(G.owe||0)-G.cab.reduce((s,v)=>s+(v.buka?0:v.net||0),0)),p=G.puas,K=rataPuas(),akhir={member:G.member,fame:G.fame,murid:G.murid,anak:G.anak,loyal:G.loyal,turM:G.turM};
 const loyal=G.loyal;[G,R]=simpan;return{o,setia,p,K,net,loyal,op,sw,akhir}}
const nilaiBuka=(o,be)=>o>=Math.max(.75,be+.1)?'pecah':o>=be?'lumayan':'krik';
const biayaTetap=()=>biayaAturan(G)+sewaG(G)+opsOf(G)+gajiOf(G)+cicil(G)+(jalan('academy')?PROG.academy.g:0)+(jalan('youth')?PROG.youth.g:0);
function tolak(k,L){const p=PROG[k];if(jalan(k))return tetapP(k)?'Aktif':'Masih jalan';if(!terbuka(k))return'Level '+FITUR[k];if(k==='eksib'&&G.month===1)return'Mulai bulan 2';if(k==='youth'){const x=tolakYouth(L);if(x)return x}if(k==='sirnas'){const s=sirG();if(!s.st||G.pst)return'Menangkan pitching';if(G.month<s.mulai)return'Mulai bulan '+s.mulai;if(L.includes('turnamen')||L.includes('eksib'))return'Bentrok acara lain'}if((k==='turnamen'||k==='eksib')&&L.includes('sirnas'))return'Court dipakai Sirnus';if(G.month>1&&p.m&&G.member<p.m)return`Butuh ${p.m} member`;if(G.cd[k])return'Jeda '+Math.ceil(G.cd[k])+' mgg';if(!tetapP(k)&&pakai()+L.filter(x=>!tetapP(x)).length>=slot())return'Tim penuh';if(hargaBuka(k)>G.cash+paylaterT()-biayaJr()-biayaKt()-L.reduce((s,x)=>s+hargaBuka(x),0))return'Uang kurang';return''}
const keepT={f:null,y:0};
function snap(f){const b=$('plan').querySelector('.body');keepT.y=b&&!$('plan').hidden&&keepT.f===f?b.scrollTop:0;keepT.f=f}
function keep(id){const y=keepT.y;show(id);$(id).querySelector('.body').scrollTop=y}
const labelHarga=()=>{const f=G.price/fair();return f<.8?'Kemurahan':f<1.08?'Pas':f<1.3?'Agak mahal':'Kemahalan'};
// ---------- tampilan
function hide(){$('app').className='';for(const i of['title','plan','report','modal'])$(i).hidden=true}
function show(i){hide();$(i).hidden=false;$(i).querySelector('.body')?.scrollTo(0,0)}
function hud(){$('cash').textContent=rp(G.cash);$('cash').style.color=G.cash<0?'#ff8b8b':'';$('ok').textContent=(R&&R.tot?Math.round(R.busy/R.tot*100):0)+'%';$('rate').textContent=Math.round(rataPuas())+'%';panelPuas();panelTarget();panelUtang();$('mb').textContent=Math.round(G.member);$('wchip').hidden=G.loc!=='permukiman'||mode!=='play';const w=$('wg');w.style.width=G.warga+'%';w.style.background=G.warga>65?'#e3222b':G.warga>40?'#ffc91f':'#2fbf78';$('tv').textContent='Rp'+G.price+' rb';$('tl').textContent=labelHarga()}
let hintT=0;function hint(t,s=0){$('hint').textContent=t;hintT=s}
const say=t=>{$('say').textContent=t};
$('queue').addEventListener('click',e=>{if(!R||mode!=='play')return;const b=e.target.closest('[data-k]');if(b)buka(b.dataset.k);else if(e.target.closest('#kas'))bukaKas()});
cv.addEventListener('pointerdown',e=>{if(mode!=='play'||!R||paused)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(R.van){const p=P(...VAN());if(Math.abs(x-p[0])<38&&y<p[1]+14&&y>p[1]-U*6-16){snd('pel');if(--R.van<=0){R.van=0;say('Tukang parkir liar mundur teratur. Terus, terus, op!')}return}}
 const kb=kenaBalon(x,y),i=kb<0?hitCourt(x,y):kb,c=R.courts[i];if(c&&c.st==='fix'){perbaiki(c,i);return snd('pel')}if(c&&c.st==='gg')return ketukG(c,i);
 if(G.papan){const[a,b]=PAPAN(),p=P(a+2.8,b,4.5);if(Math.abs(x-p[0])<30&&Math.abs(y-p[1])<U*4+14)return bukaPapan()}
 if(i===G.courts&&!c)hint('Kavling dijual. Beli di tab Bangun akhir bulan',2.5)});
const tarif=v=>{G.price=lim(G.price+v,100,700);hud();pasar();snd('pok')};$('tm').onclick=()=>tarif(-10);$('tp').onclick=()=>tarif(10);
$('puas').onclick=bukaPuas;$('tgt').onclick=()=>bukaTujuan();$('dompet').onclick=()=>{if(mode==='play')bukaUtang()};$('spd').onclick=()=>{speed=speed===1?2:speed===2?3:1;$('spd').textContent=speed+'x'};
$('mute').onclick=()=>{G.sound=!G.sound;$('mute').textContent=G.sound?'Suara':'Senyap'};$('mute').textContent=G.sound?'Suara':'Senyap';
function jeda(v){if(mode!=='play')return;beku=v;lapisJeda()}
// lapisan transparan saat dijeda; tarif tetap di atasnya supaya bisa diatur
function lapisJeda(){$('lapis').hidden=!beku;$('app').classList.toggle('jeda',beku);$('pause').textContent=beku?'Lanjut':'Jeda'}
$('lapis').onclick=()=>jeda(false);
$('pause').onclick=()=>jeda(!beku);document.addEventListener('visibilitychange',()=>{if(document.hidden)jeda(true)});
// kembali ke halaman depan. Bulan yang sedang jalan disimpan dulu, lalu dilanjutkan dari titik yang sama (jalan.js)
function keHome(){simpanJalan(1);const d=store.get();if(d)muatG(d);R=null;D=null;LIHAT=null;viewT=null;floats=[];paused=beku=false;lapisJeda();hint('');mode='title';show('title');$('app').className='home';$('queue').innerHTML='';$('say').textContent='';trayKey='';hud();pasar();$('when').textContent=diMana();segarJudul()}
$('home').onclick=()=>{if(mode!=='play'||!$('modal').hidden)return;ask('Kembali ke halaman depan?',`Bulan ${G.month} dijeda di sini. Nanti dilanjutkan dari titik yang sama, bukan dari awal bulan.`,[['Lanjut main',()=>{$('modal').hidden=true;paused=false;last=0}],['Ya, ke halaman depan',keHome]])};
document.addEventListener('click',e=>{if(e.target.closest('[data-home]'))keHome()});
$('cont').onclick=()=>JALAN?lanjutJalan():G.habis?bukaHabis():G.month===1&&!G.buka?rencana():shop();
$('new').onclick=()=>{if(tahanAkun())return;if(!$('cont').hidden&&!sure){sure=true;const ak=WAJIB&&AKUN.st==='masuk';if(ak)kirimA();$('new').innerHTML='Yakin? Ketuk lagi untuk hapus progres'+(ak?'<small>Rekor klasemenmu tidak ikut terhapus</small>':'');$('new').classList.add('ykn');return}const s=G.dseen,kb=G.kbr,lg=G.lg;JALAN=null;G=fresh(G.runs);G.dseen=s;G.kbr=kb;G.lg=lg;D=null;buildPage()};
mulaiAkun();
let last=0,hudT=0;function loop(t){const dt=last?Math.min(.05,(t-last)/1000):0;last=t;
 if(mode==='play'&&R&&!paused){if(!beku)for(let i=0;i<speed&&mode==='play'&&!paused;i++)step(dt);if(hintT>0&&(hintT-=dt)<=0)hint('');
  if(mode==='play'){const h=Math.floor(R.hour);$('when').textContent=`${diMana()}, mgg ${R.week+1}, ${String(h).padStart(2,'0')}.00`;$('day').firstElementChild.style.transform=`scaleX(${Math.min(1,R.t/R.end)})`;
   detakJ(dt);if((hudT+=dt)>.4){hudT=0;hud();pasar();if(kunci()!==trayKey)tray();arusKas()}}}
 if(mode==='play'||mode==='title'||mode==='lihat')adegan(beku||paused?0:dt||.016);requestAnimationFrame(loop)}
new ResizeObserver(fit).observe($('stage'));fit();hud();pasar();$('when').textContent=diMana();requestAnimationFrame(loop);
