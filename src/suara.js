// ---------- suara: efek dan suasana kota. Semuanya dibuat dari kode (Web Audio), tanpa berkas audio, jadi tetap ada saat tanpa sinyal
// suM: 2 efek + suasana, 1 efek saja, 0 senyap. Disimpan per HP. Pengacaknya sendiri (suR) supaya tidak menggeser undian kejadian di jalan.js
const KSU='juragan-padel-suara',NSU=['Senyap','Efek saja','Suara'],SU={c:null,ketuk:0,akhir:0,jejak:{},diam:0,L:{}};
let suM=2,suB=(Date.now()|0)||7;
const suR=(a=0,b=1)=>{suB^=suB<<13;suB^=suB>>>17;suB^=suB<<5;return a+(suB>>>0)/4294967296*(b-a)};
const bolehSu=()=>suM>0&&G.sound!==false;
function mulaiSu(){let v=null;try{v=localStorage.getItem(KSU)}catch(e){}suM=v===null?G.sound===false?0:2:Math.max(0,Math.min(2,+v||0));G.sound=suM>0;tulisSu()}
function tulisSu(){$('mute').textContent=NSU[suM];$('mute').setAttribute('aria-label','Suara: '+['mati','efek saja','efek dan suasana'][suM]+'. Ketuk untuk mengganti')}
function gantiSu(){suM=(suM+2)%3;G.sound=suM>0;try{localStorage.setItem(KSU,suM)}catch(e){}tulisSu();if(suM)bukaSu();detakSu()}

// ---- mesin: efek dan suasana punya jalur sendiri, lalu lewat peredam supaya tidak pecah
function rakitSu(c,ke=c.destination){SU.c=c;const k=c.createDynamicsCompressor();k.threshold.value=-16;k.ratio.value=6;k.connect(ke);const g=v=>{const x=c.createGain();x.gain.value=v;x.connect(k);return x};SU.ef=g(2.5);SU.lt=g(0);
 const f=22050,buat=(d,isi)=>{const b=c.createBuffer(1,f*d,f),x=b.getChannelData(0);isi(x);return b};
 SU.putih=buat(3,x=>{for(let i=0;i<x.length;i++)x[i]=suR(-1,1)});
 SU.coklat=buat(4,x=>{const L=x.length,n=f*.4|0,y=new Float32Array(L+n);let a=0;for(let i=0;i<L+n;i++){a=(a+suR(-1,1)*.06)*.985;y[i]=a*3}for(let i=0;i<L;i++)x[i]=i<n?y[i]*Math.sqrt(i/n)+y[L+i]*Math.sqrt(1-i/n):y[i]}); // ujungnya disambung halus
 const lapis=(b,...S)=>{const s=c.createBufferSource(),v=c.createGain();s.buffer=b;s.loop=true;let n=s;for(const[t,fr,q]of S){const y=c.createBiquadFilter();y.type=t;y.frequency.value=fr;y.Q.value=q||.7;n.connect(y);n=y}v.gain.value=0;n.connect(v);v.connect(SU.lt);s.start(0,suR(0,2));return v.gain};
 SU.L={ram1:lapis(SU.putih,['bandpass',430,1.4],['lowpass',900]),ram2:lapis(SU.putih,['bandpass',860,2],['lowpass',1500]),jalan:lapis(SU.coklat,['bandpass',420,.6],['highpass',220],['lowpass',1100]),laut:lapis(SU.putih,['lowpass',620],['highpass',120]),hujan:lapis(SU.putih,['highpass',1300],['lowpass',7000]),kereta:lapis(SU.coklat,['bandpass',520,.8],['highpass',250])}}
// browser baru mengizinkan suara setelah layar diketuk
function bukaSu(){if(!SU.ketuk||!bolehSu())return null;if(!SU.c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}rakitSu(new A())}
 if(SU.c.state!=='running'){const p=SU.c.resume();if(p&&p.catch)p.catch(()=>{})}return SU.c}

// ---- alat: nada dan desis, keduanya lembut di awal dan akhir. o: tp jenis, ke frekuensi akhir, a lama naik, p kiri-kanan, di jalur
function keluarSu(o){const d=o.di||SU.ef;if(!o.p||!SU.c.createStereoPanner)return d;const n=SU.c.createStereoPanner();n.pan.value=o.p;n.connect(d);return n}
function kurvaSu(v,t,d,a){const g=SU.c.createGain(),x=g.gain;x.setValueAtTime(1e-4,t);x.linearRampToValueAtTime(Math.max(2e-4,v),t+Math.min(a,d*.5));x.exponentialRampToValueAtTime(1e-4,t+d);return g}
function nadaSu(f,t,d,v,o={}){const s=SU.c.createOscillator(),g=kurvaSu(v,t,d,o.a||.005);s.type=o.tp||'sine';s.frequency.setValueAtTime(f,t);if(o.ke)s.frequency.exponentialRampToValueAtTime(o.ke,t+d);let n=s;if(o.lp){n=SU.c.createBiquadFilter();n.type='lowpass';n.frequency.value=o.lp;s.connect(n)}n.connect(g);g.connect(keluarSu(o));s.start(t);s.stop(t+d+.03);return s}
function desSu(t,d,v,o={}){const s=SU.c.createBufferSource(),y=SU.c.createBiquadFilter(),g=kurvaSu(v,t,d,o.a||.003);s.buffer=SU.putih;s.loop=true;y.type=o.tp||'bandpass';y.frequency.setValueAtTime(o.f||1000,t);if(o.ke)y.frequency.exponentialRampToValueAtTime(o.ke,t+d);y.Q.value=o.q||.9;s.connect(y);y.connect(g);g.connect(keluarSu(o));s.start(t,suR(0,2.5));s.stop(t+d+.03)}
const tepukSu=(t,n,d,v,o={})=>{for(let i=0;i<n;i++){const x=suR();desSu(t+x*d,.05,v*suR(.4,1)*(1-x*.6),{f:suR(900,1900),q:1.1,p:suR(-.7,.7),...o})}};
const loncengSu=(f,t,d,v,o)=>{nadaSu(f,t,d,v*.8,o);nadaSu(f*2.76,t,d*.45,v*.25,o);nadaSu(f*5.4,t,d*.2,v*.15,o)};

// ---- efek. Angka pertama: jarak minimal (ms) supaya tidak bertumpuk saat dipercepat 3x
const BUNYI={
 ketuk:[40,t=>{nadaSu(620,t,.05,.09,{ke:380});desSu(t,.02,.05,{f:2600})}],
 pok:[50,t=>{nadaSu(760,t,.06,.12,{ke:470});desSu(t,.02,.06,{f:3000})}],
 // raket kena bola, kadang disusul pantulan kaca
 bola:[110,(t,p)=>{const v=suR(.45,1);desSu(t,.04,.17*v,{f:suR(1100,1700),p});nadaSu(suR(400,480),t,.07,.2*v,{ke:210,p});if(suR()<.35){const x=t+suR(.14,.24);nadaSu(suR(1250,1500),x,.05,.03*v,{ke:900,p});desSu(x,.03,.06*v,{f:2600,p})}}],
 in:[700,(t,p)=>{for(let i=0;i<3;i++)desSu(t+i*.11,.05,.07,{f:850,p})}],
 cash:[420,(t,p)=>{desSu(t,.03,.04,{tp:'highpass',f:5200,p});nadaSu(1865,t+.02,.09,.05,{tp:'triangle',p});nadaSu(2489,t+.08,.26,.06,{tp:'triangle',p});nadaSu(4978,t+.08,.12,.012,{p})}],
 bad:[350,t=>{[[294,.17],[277,.17],[233,.4]].forEach(([f,d],i)=>nadaSu(f,t+i*.17,d,.13,{tp:'sawtooth',lp:900,a:.02,ke:i>1?f*.86:f*.985}))}],
 seru:[500,t=>{[523,659,784,1047].forEach((f,i)=>{nadaSu(f,t+i*.085,i>2?.42:.14,.1,{tp:'triangle'});nadaSu(f/2,t+i*.085,i>2?.3:.1,.035,{tp:'square',lp:1400})});tepukSu(t+.3,16,.8,.09)}],
 raya:[900,t=>{[523,659,784,1047,784,1047].forEach((f,i)=>nadaSu(f,t+[0,.12,.24,.36,.54,.66][i],i>4?.7:.16,.11,{tp:'triangle'}));[262,330,392].forEach(f=>nadaSu(f,t+.66,.7,.045,{tp:'square',lp:1300}));tepukSu(t+.5,46,2.1,.1);nadaSu(900,t+.7,.5,.025,{ke:2100,p:-.4});nadaSu(1000,t+1.1,.45,.02,{ke:2300,p:.5})}],
 pel:[60,t=>{desSu(t,.12,.12,{f:1100,ke:2600,q:2});nadaSu(820,t,.1,.06,{ke:1500,tp:'triangle'})}],
 qm:[700,t=>[784,659,523,784].forEach((f,i)=>loncengSu(f,t+i*.2,.6,.09))],
 peluit:[900,t=>{for(const[x,d]of[[0,.12],[.18,.42]]){const s=nadaSu(2250,t+x,d,.06,{a:.015}),l=SU.c.createOscillator(),g=SU.c.createGain();l.frequency.value=30;g.gain.value=130;l.connect(g);g.connect(s.frequency);l.start(t+x);l.stop(t+x+d);desSu(t+x,d,.03,{f:2400,q:3,a:.015})}}],
 drama:[900,t=>{[[98,.2,0],[98,.2,.24],[73.4,1,.48]].forEach(([f,d,x])=>{nadaSu(f*2,t+x,d,.17,{tp:'sawtooth',lp:1500,a:.012});nadaSu(f*1.189*4,t+x,d,.05,{tp:'triangle'});desSu(t+x,.12,.14,{tp:'lowpass',f:420})})}],
 meong:[900,t=>{const c=SU.c,s=c.createOscillator(),y=c.createBiquadFilter(),g=kurvaSu(.22,t,.55,.09);s.type='sawtooth';s.frequency.setValueAtTime(430,t);s.frequency.linearRampToValueAtTime(690,t+.17);s.frequency.linearRampToValueAtTime(390,t+.55);y.type='bandpass';y.Q.value=3.5;y.frequency.setValueAtTime(700,t);y.frequency.linearRampToValueAtTime(1900,t+.2);y.frequency.linearRampToValueAtTime(750,t+.55);s.connect(y);y.connect(g);g.connect(SU.ef);s.start(t);s.stop(t+.58)}],
 padam:[500,t=>{desSu(t,.03,.16,{f:1800});nadaSu(420,t+.03,.55,.1,{ke:45,tp:'sawtooth',lp:900})}],
 rusak:[400,t=>{desSu(t,.16,.24,{tp:'lowpass',f:700});for(let i=0;i<4;i++)nadaSu(suR(1500,3300),t+.05+i*.06,.12,.06,{tp:'triangle',p:suR(-.4,.4)})}],
 klakson:[600,t=>{for(const x of[0,.17])for(const f of[415,523])nadaSu(f,t+x,.12,.045,{tp:'square',lp:1700,a:.01})}],
 guntur:[2500,t=>{desSu(t,2.2,.3,{tp:'lowpass',f:480,ke:110,a:.12});desSu(t+.25,1.2,.2,{tp:'lowpass',f:700,ke:160,a:.05,p:.4})}],
 laba:[900,t=>{[0,.07,.13,.2,.3].forEach((x,i)=>nadaSu([1319,1568,1760,2093,2637][i],t+x,i>3?.5:.1,.07,{tp:'triangle'}));desSu(t+.3,.08,.07,{tp:'highpass',f:5000});tepukSu(t+.4,10,.6,.06)}],
 rugi:[900,t=>{[[349,.2],[330,.2],[311,.2],[262,.75]].forEach(([f,d],i)=>nadaSu(f,t+i*.21,d,.13,{tp:'sawtooth',lp:850,a:.02,ke:i>2?f*.8:f*.98}))}]};
// p: letak kiri-kanan, -1 sampai 1
function snd(k,p=0){if(!bolehSu()||!BUNYI[k])return;try{const w=performance.now();if(w-(SU.jejak[k]||-1e4)<BUNYI[k][0])return;const c=bukaSu();if(!c||c.state!=='running'&&w-SU.ketuk>500)return;SU.jejak[k]=SU.akhir=w;SU.diam=0;BUNYI[k][1](c.currentTime+.006,p)}catch(e){}}
const sisiSu=i=>{const[a,b]=lot(i);return Math.max(-.7,Math.min(.7,(P(a+5,b+10)[0]/W-.5)*1.5))};

// ---- suasana: dipanggil 4 kali per detik, mengikuti kota, jam, hujan, dan ramainya court
const TT=(v,t,d,x)=>nadaSu(v,t,d,x,{di:SU.lt,p:suR(-.7,.7)});
const KHSU={ // sesekali, h: jam
 bali(t){const N=[277,311,415,440,554];let x=t;for(let i=0;i<5;i++){loncengSu(N[suR(0,5)|0]*2,x,1,.05,{di:SU.lt,p:.4});x+=suR(0,1)<.4?.16:.32}},
 bandung(t){const N=[523,587,659,784,880],p=-.4;for(let i=0;i<4;i++){const f=N[suR(0,5)|0];for(let j=0;j<7;j++)nadaSu(f,t+i*.42+j*.05,.07,.035,{tp:'triangle',di:SU.lt,p})}},
 surabaya(t){const p=suR(-.6,.6);[0,.17,.34,.7,.87].forEach(x=>loncengSu(1700,t+x,.3,.035,{di:SU.lt,p}))}, // tukang bakso
 jakarta(t,h){const p=suR(-.6,.6);if(h>17)[0,.14,.28,.56,.7,.84].forEach(x=>{nadaSu(950,t+x,.05,.07,{tp:'triangle',ke:800,di:SU.lt,p});desSu(t+x,.02,.05,{f:1900,di:SU.lt,p})});else for(const x of[0,.2])for(const f of[392,494])nadaSu(f,t+x,.13,.022,{tp:'square',lp:1100,a:.01,di:SU.lt,p})}, // nasi goreng tek-tek, siang klakson
 makassar(t,h){if(h>18)for(const f of[110,138])nadaSu(f,t,1.6,.06,{tp:'sawtooth',lp:420,a:.25,di:SU.lt,p:-.5});else for(let i=0;i<3;i++)nadaSu(suR(1250,1500),t+i*.27,.22,.03,{ke:850,tp:'triangle',a:.03,di:SU.lt,p:-.5})}}; // kapal, siang camar
function warnaSu(h,k,hujan){const t=SU.c.currentTime+.02;if(hujan)return;
 if(h<9.5&&suR()<.45){const f=suR(2600,3600),n=2+suR(0,3)|0,p=suR(-.8,.8);for(let i=0;i<n;i++)nadaSu(f*suR(.95,1.1),t+i*.11,.08,.025,{ke:f*suR(1.15,1.4),di:SU.lt,p,a:.02})}
 if(h>18.5&&suR()<.5){const f=suR(4100,4600),p=suR(-.8,.8);for(let i=0;i<4;i++)nadaSu(f,t+i*.05,.035,.014,{di:SU.lt,p,a:.01})}
 if(suR()<(k==='jakarta'||k==='surabaya'?.05:.025)){const s=suR()<.5?-1:1;desSu(t,2.4,.1,{tp:'lowpass',f:420,ke:240,a:1,di:SU.lt,p:s*.4})}
 if(suR()<.03)KHSU[k]&&KHSU[k](t,h)}
function aturSu(h,k,isi,hujan,rame){const c=SU.c,t=c.currentTime,L=SU.L,s=(g,v,x=.25)=>g.setTargetAtTime(v,t,x),r=hujan?.35:1,pantai=k==='bali'||k==='makassar';
 s(L.ram1,(.01+.04*isi+.022*rame)*r*suR(.35,1.7),.07);s(L.ram2,(.004+.024*isi+.014*rame)*r*suR(.15,1.9),.06);
 s(L.jalan,(k==='jakarta'||k==='surabaya'?.075:.04)*(h>21||h<7?.5:1));s(L.laut,pantai?.04+.035*Math.sin(t*.9):k==='surabaya'?.02:0,.4);s(L.hujan,hujan?.026:0,.5)}
function detakSu(){const c=SU.c;if(!c)return;const w=performance.now(),nyala=suM===2&&bolehSu()&&mode==='play'&&!!R&&!beku&&!document.hidden;
 if(c.state!=='running'){if(nyala)bukaSu();return}
 SU.lt.gain.setTargetAtTime(nyala?$('modal').hidden&&!paused?1:.35:0,c.currentTime,nyala?.35:.12);
 if(nyala){SU.diam=0;const k=kotaL(),n=R.courts.length||1,hj=R.rain>0;aturSu(R.hour,k,R.courts.filter(x=>x.st==='play').length/n,hj,Math.min(1,R.crowd/11));
  const s=typeof REL==='object'&&REL[k]&&!calm?(now*7)%130-34:-99;SU.L.kereta.setTargetAtTime(s>-12&&s<52?.13:0,c.currentTime,.5);if(!paused)warnaSu(R.hour,k,hj)}
 else if(++SU.diam>16&&w-SU.akhir>3500)c.suspend().catch(()=>{})} // hemat baterai saat tidak ada yang berbunyi
setInterval(()=>{try{detakSu()}catch(e){}},250);
for(const e of['pointerdown','pointerup','touchend','keydown'])document.addEventListener(e,()=>{SU.ketuk=performance.now();if(SU.c&&SU.c.state!=='running'||e!=='pointerdown'&&!SU.c)bukaSu()},{capture:true,passive:true});
// tombol yang belum punya bunyi sendiri dapat ketukan halus
document.addEventListener('click',e=>{SU.ketuk=performance.now();if(performance.now()-SU.akhir>90&&e.target.closest&&e.target.closest('button,a,summary,label'))snd('ketuk')});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SU.c)SU.c.suspend().catch(()=>{})});
