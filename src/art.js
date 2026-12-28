// Semua gambar digambar lewat canvas. Proyeksi isometrik: a ke kanan bawah, b ke kiri bawah.
const cv=document.getElementById('cv'),pena=cv.getContext('2d');let cx=pena;
// Kanvas memenuhi layar; S0 dan S1 = batas atas dan bawah bagian yang tidak tertutup panel
let W=0,H=0,S0=0,S1=0,U=8,OX=0,OY=0,viewT=null;const LA=14,LB=24,DISP='Lexend,system-ui,sans-serif';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=(a,b,z=0)=>[OX+(a-b)*.9*U,OY+(a+b)*.5*U-z*U];
const lot=i=>[(i%2)*LA,(i>>1)*LB];
function fit(){const r=cv.parentNode.getBoundingClientRect(),s=document.getElementById('stage').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);S0=s.top-r.top;S1=s.bottom-r.top;if(W===r.width&&H===r.height&&cv.width===Math.floor(W*d))return void(viewT=null);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);viewT=null}
const ROWS=()=>Math.ceil(Math.min(CFG.maxCourt,G.courts+1)/2);
// halaman depan: court di tengah celah antara papan judul dan panel tombol
const ruangJ=()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),t=cv.getBoundingClientRect().top;return[q('.spanduk').bottom-t,q('.start').top-t]};
function cam(n){const rows=ROWS(),A=2*LA-4,B=rows*LB-4,w=(A+B)*.9,h=(A+B)*.5;
  // jarak kamera ikut tinggi layar, supaya di HP pendek pun court, latar, dan papan tetap terlihat di antara baris atas dan pengatur tarif
 const T=S1-S0,t0=Math.min(84,T*.21),t1=Math.min(70,T*.2),lb=(W-20)/w,J=mode==='title'&&ruangJ(),u=J?Math.max(lb*.72,Math.min(lb,(J[1]-J[0]+50)/h)):Math.max(lb*.72,Math.min(lb,(T-t0-t1)/(h+12))),x=W/2-(A-B)/2*.9*u,y=J?(J[0]+J[1])/2-(A+B)/4*u:S0+t0+12*u+(T-t0-t1-(h+12)*u)/2;
 if(!viewT)viewT=[u,x,y];else viewT=viewT.map((v,i)=>v+([u,x,y][i]-v)*.06);[U,OX,OY]=viewT}
function poly(pts,f,s,lw=1){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();if(f){cx.fillStyle=gelap(f);cx.fill()}if(s){cx.strokeStyle=gelap(s);cx.lineWidth=lw;cx.stroke()}}
function seg(p,q,c,lw){cx.strokeStyle=gelap(c);cx.lineWidth=lw;cx.beginPath();cx.moveTo(...p);cx.lineTo(...q);cx.stroke()}
const flat=(a,b,w,d,z,f,s,lw)=>poly([P(a,b,z),P(a+w,b,z),P(a+w,b+d,z),P(a,b+d,z)],f,s,lw);
function box(a,b,w,d,h,l,r,t,z=0){poly([P(a,b+d,z),P(a+w,b+d,z),P(a+w,b+d,z+h),P(a,b+d,z+h)],l);poly([P(a+w,b,z),P(a+w,b+d,z),P(a+w,b+d,z+h),P(a+w,b,z+h)],r);if(t)flat(a,b,w,d,z+h,t)}
const mix=(a,b,t)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));a=f(a);b=f(b);return"#"+a.map((v,i)=>(v+(b[i]-v)*t|0).toString(16).padStart(2,"0")).join("")};
const ROOF=[['#e4614d','#f07a63'],['#d9703f','#ea8a56'],['#c9553f','#dd6f55'],['#8f6a5c','#a88272']],WALL=[['#d8bd97','#f1dcb4'],['#a9c6bb','#cde3d6'],['#dcae9b','#f4cfbd'],['#b3bfd3','#d9e2ee']];
const HOUSES=[];for(const r of[-22,-12]){for(let b=-22;b<82;b+=9)HOUSES.push([r,b]);for(let a=-3;a<44;a+=9)HOUSES.push([a,r])}
HOUSES.sort((x,y)=>x[0]+x[1]-y[0]-y[1]);
// jendela di dinding kiri (s=0) dan kanan (s=1): kaca dengan bayangan di tepi atasnya
function kaca(a,b,z,w,t,s,nyala){const q=(p,y)=>s?P(a,b+p,y):P(a+p,b,y),T=TN;if(nyala)TN=0;poly([q(0,z),q(w,z),q(w,z+t),q(0,z+t)],nyala?'#ffdf7a':s?'#5b87a6':'#456b8c');poly([q(0,z+t*.72),q(w,z+t*.72),q(w,z+t),q(0,z+t)],nyala?'#f3bd4c':s?'#3d6483':'#304f6d');TN=T}
// gedung atap datar dengan bibir atap: c=[dinding kiri, dinding kanan, bibir, lantai atap]
function gedung(a,b,w,d,h,c,o={}){const[x,y]=P(a+w*.5,b+d);bayang(a,b,w,d);box(a,b,w,d,h,c[0],c[1],c[2]);const e=.55;flat(a+e,b+e,w-e*2,d-e*2,h,mix(c[3],'#3a3040',.22));poly([P(a+e,b+e+.55,h),P(a+e+.55,b+e+.55,h),P(a+w-e,b+e+.55,h),P(a+w-e,b+d-e,h),P(a+e+.55,b+d-e,h),P(a+e+.55,b+e+.55,h)],c[3]);
 if(o.trim){const g=o.tt||.8;box(a-.25,b-.25,w+.5,d+.5,g,mix(o.trim,'#000000',.2),mix(o.trim,'#ffffff',.08),mix(o.trim,'#ffffff',.22),h);flat(a+.45,b+.45,w-.9,d-.9,h+g,mix(c[3],'#3a3040',.25));flat(a+.95,b+.95,w-1.4,d-1.4,h+g,c[3])}
 const lt=o.lt||2.3,m=TN>.35;for(let z=o.z0||1.1,n=0;z+1.2<h;z+=lt,n++)for(let k=0;k<Math.floor((w-.6)/2.3);k++){const s=.7+k*2.35,f=((o.i||0)*7+k*3+n*5)%3;kaca(a+s,b+d,z,1.35,1.3,0,m&&f>0);kaca(a+w,b+s,z,1.35,1.3,1,m&&f<2)}
 if(o.ac)tempel('ac',...P(a+w*.62,b+d*.45,h),.8)}
const bayang=(a,b,w,d)=>poly([P(a-1.6,b+.6),P(a+w-.2,b+d+1.1),P(a+w,b+d),P(a,b)],'rgba(38,52,30,.20)');
const KTR=[['#b99d80','#ead3a4','#fbeccb','#ecdcc0'],['#8fb2d1','#bcd6e8','#e2f1fa','#cfdde4'],['#b79a8c','#dcbfad','#f2ded0','#d9c4b8'],['#7f9fbf','#a7c6df','#cfe4f2','#a8c0d0']];
function house(a,b,i,night){
 if(G.loc!=='permukiman'){const big=G.loc==='strategis',h=big?7+(i*7%5)*2.6:4.4+(i*5%3)*1.7;return gedung(a,b,7.4,7.4,h,KTR[i%4],{i,ac:i%3===1})}
 const w=WALL[i%4],r=ROOF[(i*3+1)%4],h=3.4+(i*7%3)*.7,d=7,m=d/2;bayang(a,b,d,d);box(a,b,d,d,h,w[0],w[1]);
 const A=P(a-.6,b+d+.6,h),B=P(a+d+.6,b+d+.6,h),C=P(a+d+.6,b-.6,h),D=P(a-.6,b-.6,h),T1=P(a+m,b+d+.6,h+3),T2=P(a+m,b-.6,h+3);
 poly([A,B,T1],w[0]);poly([D,A,T1,T2],r[0]);poly([B,C,T2,T1],r[1]);const gr=mix(r[0],'#5a1f1a',.3);for(let k=1;k<7;k++){const t=k*d*1.17/7-.6;seg(P(a+d+.6,b+t,h),P(a+m,b+t,h+3),gr,.8)}seg(B,C,gr,1.6);seg(A,B,mix(w[0],'#5a4030',.3),1.4);seg(T1,B,mix(r[1],'#ffffff',.35),1.6);seg(T1,A,mix(r[0],'#ffffff',.2),1.4);
 const m2=TN>.35&&i%3;for(const x of[1.1,4.2]){kaca(a+x,b+d,1.2,1.7,1.5,0,m2);kaca(a+d,b+x,1.2,1.7,1.5,1,m2)}}
// gedung fasilitas milik pemain, menggantikan bangunan di belakang court
const FSPOT=[[1,-11],[10,-11],[19,-11],[-11,1],[-11,10],[-11,19]];
// label papan nama: potongan gambar untuk yang ada, sisanya pil berwarna sama
const FNAMA=u=>({wc:'WC sultan',toko:'Toko raket'})[u.k]||u.n,FL={kafe:[137,88,1],toko:[133,86,1],gym:[103,79,1],fisio:[149,89,1],wc:[132,103,1]};
const facilL=()=>UPS.filter(u=>u.fas&&G.up[u.k]).map((u,j)=>[u,...FSPOT[j]]).sort((x,y)=>x[1]+x[2]-y[1]-y[2]);
function facil(){for(const[u,a,b]of facilL()){const p=P(a+8.4,b+8.4);if(u.k!=='gym')bayang(a,b,8.4,8.4);if(u.k==='wc'?tempel('wc',...P(a+6.4,b+9.2),1):['kafe','toko','fisio'].includes(u.k)&&tempel(u.k,p[0],p[1],1))continue;
  if(u.k==='gym'){gedung(a,b,8.4,8.4,3.9,['#b8a690','#d6c5ac','#8d95a5','#8b93a3'],{trim:'#5d6b83',tt:.9,lt:9,i:1});continue}gedung(a,b,8.4,8.4,4.2,['#d8c3a0','#f2e2c2','#efe0c4','#d9ccb8'],{trim:u.col,lt:9,i:1})}}
function facilN(){LBLP=[];const s=Math.max(.95,41/118/(U/SKL)),k=U/SKL*s,L=facilL().map(([u,a,b])=>{const p=P(a+4.2,b+4.2,u.k==='wc'?5:6),q=SENI['L_'+u.k];return[u,p,q?(q[2]-q[4])*k+5:50]}),g=Math.min(0,...L.map(([,p,r])=>W-p[0]-r)),T=TN,q0=SENI.L_kafe[3]*k,turun=L.length>1&&Math.min(...L.map(x=>x[1][1]))-q0*1.3<S0+50;TN=0;
 // layar pendek: pil tulisan saja, disusun ke bawah; layar terkecil tanpa label
 if(turun){if(W<340){TN=T;return}L.sort((x,y)=>x[1][1]-y[1][1])}
 // gedung di tepi kanan: semua labelnya digeser bersama supaya tidak terpotong dan tidak bertumpuk
 for(const[u,p]of L){const x=p[0]+(p[0]>W*.5?g:0),q=SENI['L_'+u.k],y=lega(x,turun?Math.max(p[1]-14,S0+64):p[1],q&&!turun?q[2]*k*.96:92,q&&!turun?q[3]*k*.62:23,turun?1:-1);if(turun||!tempel('L_'+u.k,x,y,s))bubble(x,y,FNAMA(u),u.col,'#fff',11,7)}TN=T}
// tiga pesaing utama tampil besar, sisanya bangunan kecil di belakang
const RSPOT=[[-10,-10],[-1,-20],[-20,-1]],RKCL=[[8,-20],[-20,8],[17,-20],[-20,17],[26,-20],[-20,26]];
const utamaR=()=>{const L=G.rival||[],m=L.filter(v=>v.mega);return[...m,...L.filter(v=>!v.mega)]};
// papan nama lapangan pemain, berdiri di pinggir jalan kanan bawah, di atas pengatur tarif
function plang(){if(!G.merek||mode==='title')return;const s=W<380?11:13;cx.font=`700 ${s}px ${DISP}`;const w=cx.measureText(G.merek).width+24,x=W-w/2-10,y=S1-84;for(const d of[-.3,.3]){seg([x+w*d,y+8],[x+w*d,y+32],'#5b3a22',5);seg([x+w*d-1,y+8],[x+w*d-1,y+32],'#9a673d',2)}bubble(x,y,G.merek,'#e2393b','#fff',s,11);plangS(y-s-16)}
const RWN=['#c5c9d2','#eceef2','#ffffff','#dde0e6'];
function rivalK(){utamaR().slice(3,3+RKCL.length).forEach((v,i)=>{const[a,b]=RKCL[i];gedung(a,b,7,7,3.6,RWN,{trim:v.col,i})})}
function rivals(){utamaR().slice(0,3).map((v,i)=>[v,...RSPOT[i],i]).sort((x,y)=>x[1]+x[2]-y[1]-y[2]).forEach(([v,a,b,i])=>gedung(a,b,8,8,5.6,RWN,{trim:v.col,i,ac:1}))}
function crowd(){if(!R)return;const e=ROWS()*LB,n=Math.min(12,Math.round(R.crowd||0));for(let k=0;k<n;k++){const f=FOLK[(k*3+R.seed)%FOLK.length],x=1+(k%6)*3.4,y=e-2.2+(k>5?1.7:0),p=P(x,y);person(cx,p[0],p[1],U*3.6,f,TIERS[k%4].c,calm?0:now*3+k,k%2?1:-1)}
 for(const w of R.walk){const q=Math.min(1,w.t),a=w.x+(w.a-w.x)*q,b=w.y+(w.b-w.y)*q,p=P(a,b);for(let j=0;j<2;j++)person(cx,p[0]+j*U*1.6,p[1]+j*U*.6,U*3.7,orangK((w.f+j)%FOLK.length),TIERS[(w.f+j)%4].c,now*12+j,w.a>w.x?1:-1)}}
// layar Trekkr Leaderboard di antara dua baris court
const PAPAN=()=>[9,21.2];
function papan(){LBLP=[];if(!G.papan)return;const[a,b]=PAPAN();if(!tempel('papan',...P(a+.6,b+.3),1.05)){box(a+.4,b,.4,.4,2,'#2a3242','#1a2130');box(a+4.8,b,.4,.4,2,'#2a3242','#1a2130');box(a-.2,b-.1,6,.7,5,'#232a38','#161b26','#3a4356',2)}
 if(R&&G.kl.length){const p=P(a+2.8,b,8.6),t='#1 '+G.kl[0].n;cx.font=`700 11px ${DISP}`;LBLP.push([p[0],p[1],cx.measureText(t).width+24,24]);bubble(p[0],p[1],t,'#1d2f52','#fff',11,8)}}
const inFac=o=>{const n=UPS.filter(u=>u.fas&&G.up[u.k]).length;return[...FSPOT.slice(0,n),...RSPOT.slice(0,(G.rival||[]).length),...RKCL.slice(0,Math.max(0,(G.rival||[]).length-3))].some(([a,b])=>o[0]<a+8.5&&o[0]+7.6>a-.5&&o[1]<b+8.5&&o[1]+7.6>b-.5)};
// mobil: potongan gambar menghadap kiri bawah; yang di jalan depan dibalik
function car(a,b,i,along){const x=along?a+4:a+2,y=along?b+2:b+4,p=P(x-.6,y-.6);if(tempel(['mmerah','mbiru','mkuning','mbiru'][i%4],p[0],p[1],1,along))return;const c=['#e3222b','#9cc4e4','#ffc91f','#f2f2f2'][i%4],w=along?4:2,d=along?2:4;box(a,b,w,d,1,mix(c,'#000000',.2),c,c);box(a+w*.2,b+d*.2,w*.6,d*.6,.8,'#8fb4c9','#cfe4f2',mix(c,'#ffffff',.25),1)}
const VAN=()=>{const e=ROWS()*LB;return[24,e+3.4]};
function bubble(x,y,t,bg,fg,s=14,pad=7){cx.font=`700 ${s}px ${DISP}`;const w=cx.measureText(t).width+pad*2+4,h=s+pad*1.3+2;x=Math.max(w/2+4,Math.min(W-w/2-4,x));cx.fillStyle='rgba(20,30,60,.28)';rr(x-w/2-1,y-h/2+2,w+2,h+2,h/2+1);cx.fillStyle=bg.length===7?mix(bg,bg==='#ffffff'||bg==='#fffdf4'?'#14213d':'#ffffff',.38):'#fff';rr(x-w/2-1.5,y-h/2-1.5,w+3,h+3,h/2+2);cx.fillStyle=bg;rr(x-w/2,y-h/2,w,h,h/2);cx.fillStyle='#ffffff26';rr(x-w/2+3,y-h/2+1.5,w-6,h*.4,h*.2);cx.fillStyle=fg;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(t,x,y+1)}
function rr(x,y,w,h,r){cx.beginPath();if(cx.roundRect)cx.roundRect(x,y,w,h,r);else cx.rect(x,y,w,h);cx.fill()}
// barang di tangan karyawan: pel punya Mas Udin, nota punya kasir
function alat(c,k,u,sw){c.save();c.translate(2.9*u,-5*u-sw*u);if(/^(tas|bola|uang|kue)$/.test(k)){alat6(c,k,u,sw);c.restore();return}if(k==='ember'){c.rotate(-.5+sw*.3);c.fillStyle='#1667c7';c.strokeStyle='#14213d';c.lineWidth=.22*u;c.beginPath();c.moveTo(-1.3*u,-.6*u);c.lineTo(1.3*u,-.6*u);c.lineTo(.95*u,1.9*u);c.lineTo(-.95*u,1.9*u);c.closePath();c.fill();c.stroke();c.fillStyle='#8fd0f5';c.beginPath();c.ellipse(0,-.6*u,1.3*u,.42*u,0,0,7);c.fill();c.stroke();c.restore();return}
 if(k==='toa'){c.rotate(-.15+sw*.15);c.fillStyle='#fff';c.strokeStyle='#14213d';c.lineWidth=.22*u;c.beginPath();c.moveTo(-.5*u,-1.1*u);c.lineTo(2.2*u,-2.3*u);c.lineTo(2.2*u,.7*u);c.lineTo(-.5*u,-.3*u);c.closePath();c.fill();c.stroke();c.fillStyle='#e3222b';c.fillRect(-1*u,-1.15*u,.6*u,.95*u);c.fillRect(0,-.3*u,.4*u,1.2*u);c.restore();return}
 if(k==='fogging'){c.rotate(.1+sw*.08);c.fillStyle='#8f97a8';c.strokeStyle='#14213d';c.lineWidth=.22*u;c.beginPath();c.rect(-1.1*u,-.9*u,2*u,1.5*u);c.fill();c.stroke();c.fillStyle='#14213d';c.fillRect(.9*u,-.6*u,2.7*u,.7*u);c.fillStyle='#e3222b';c.fillRect(-.8*u,-.6*u,.7*u,.7*u);c.restore();return}
 if(k==='sapu'){c.rotate(.12+sw*.15);c.strokeStyle='#a9713a';c.lineWidth=.45*u;c.beginPath();c.moveTo(0,-3*u);c.lineTo(0,4*u);c.stroke();c.fillStyle='#fff';c.strokeStyle='#14213d';c.lineWidth=.2*u;c.beginPath();c.moveTo(-.5*u,3.4*u);c.lineTo(.5*u,3.4*u);c.lineTo(1.1*u,4.8*u);c.lineTo(-1.1*u,4.8*u);c.closePath();c.fill();c.stroke()}
 else if(k==='koper'){c.fillStyle='#2b2f3a';c.strokeStyle='#8a93a6';c.lineWidth=.25*u;c.beginPath();c.rect(-1.7*u,.5*u,3.8*u,2.8*u);c.fill();c.stroke();c.beginPath();c.arc(.2*u,.5*u,.8*u,Math.PI,0);c.stroke();c.fillStyle='#ffc91f';c.fillRect(-.2*u,1.6*u,.8*u,.5*u)}
 else{c.rotate(.15+sw*.2);c.fillStyle='#fff';c.strokeStyle='#14213d';c.lineWidth=.2*u;c.beginPath();c.rect(-.9*u,-2.5*u,1.9*u,2.7*u);c.fill();c.stroke();c.beginPath();for(const y of[-1.9,-1.300,-.7]){c.moveTo(-.5*u,y*u);c.lineTo(.6*u,y*u)}c.stroke()}c.restore()}
// Orang: s = tinggi badan px
function person(c,x,y,s,f,shirt,pose=0,face=1){const u=s/10;c.save();c.translate(x,y);c.scale(face,1);
 c.fillStyle='#0003';c.beginPath();c.ellipse(0,0,2.6*u,.9*u,0,0,7);c.fill();
 const st=Math.sin(pose)*1.1*u,hop=-Math.abs(Math.sin(pose))*.5*u;c.lineCap='round';
 c.strokeStyle=f.sk;c.lineWidth=1.1*u;c.beginPath();c.moveTo(-.7*u,-3*u+hop);c.lineTo(-.8*u-st,-.5*u);c.moveTo(.7*u,-3*u+hop);c.lineTo(.8*u+st,-.5*u);c.stroke();
 c.fillStyle='#fff';c.beginPath();c.ellipse(-.6*u-st,-.4*u,.95*u,.5*u,0,0,7);c.ellipse(1*u+st,-.4*u,.95*u,.5*u,0,0,7);c.fill();
 c.translate(0,hop);
 if(f.h==='long'){c.fillStyle=f.hc;c.beginPath();c.ellipse(0,-6.9*u,2.3*u,2.9*u,0,0,7);c.fill()}
 c.fillStyle='#22304f';c.beginPath();c.roundRect?c.roundRect(-1.6*u,-4*u,3.2*u,1.6*u,.5*u):c.rect(-1.6*u,-4*u,3.2*u,1.6*u);c.fill();
 c.fillStyle=shirt;c.beginPath();c.roundRect?c.roundRect(-1.8*u,-6.4*u,3.6*u,3.1*u,1*u):c.rect(-1.8*u,-6.4*u,3.6*u,3.1*u);c.fill();
 c.fillStyle='#00000024';c.beginPath();c.ellipse(-1.2*u,-4.7*u,.75*u,1.45*u,0,0,7);c.fill();c.fillStyle='#ffffff30';c.beginPath();c.ellipse(.7*u,-5.5*u,.75*u,.6*u,0,0,7);c.fill();
 const sw=Math.sin(pose*1.3)*.7;c.strokeStyle=f.sk;c.lineWidth=.95*u;c.beginPath();c.moveTo(1.5*u,-5.7*u);c.lineTo(2.8*u,-5*u-sw*u);c.moveTo(-1.6*u,-5.7*u);c.lineTo(-2.4*u,-4.4*u);c.stroke();
 if(f.alat)alat(c,f.alat,u,sw);else{c.save();c.translate(2.9*u,-5.1*u-sw*u);c.rotate(.5+sw*.6);c.fillStyle='#14213d';c.fillRect(-.2*u,-1.4*u,.5*u,1.5*u);c.beginPath();c.ellipse(0,-2.5*u,1.15*u,1.45*u,0,0,7);c.fill();c.fillStyle='#d2f802';c.beginPath();c.ellipse(0,-2.5*u,.7*u,.98*u,0,0,7);c.fill();c.restore()}
 c.fillStyle=f.sk;c.beginPath();c.arc(0,-7.8*u,1.95*u,0,7);c.fill();c.fillStyle='#00000014';c.beginPath();c.ellipse(-.9*u,-7*u,.95*u,1.1*u,.5,0,7);c.fill();
 c.fillStyle=f.hc;c.beginPath();
 if(f.h==='hijab'){c.arc(0,-7.9*u,2.25*u,0,7);c.moveTo(0,0);c.ellipse(0,-6.1*u,2.1*u,1.1*u,0,0,7);c.fill();c.fillStyle=f.sk;c.beginPath();c.ellipse(.25*u,-7.7*u,1.4*u,1.45*u,0,0,7);c.fill()}
 else if(f.h==='cap'){c.arc(0,-8.2*u,1.95*u,Math.PI,0);c.rect(0,-8.5*u,2.9*u,.55*u);c.fill();c.strokeStyle='#14213d55';c.lineWidth=.2*u;c.stroke()}
 else if(f.h==='peci'){c.rect(-1.85*u,-10.5*u,3.7*u,2.1*u);c.fill()}
 else if(f.h==='bald'){c.arc(0,-7.8*u,1.9*u,2.6,3.6);c.fill();c.fillStyle='#e3222b';c.fillRect(-1.85*u,-8.9*u,3.7*u,.6*u)}
 else{c.arc(0,-8.1*u,1.98*u,Math.PI*.95,Math.PI*2.02);c.fill()}
 c.fillStyle='#ffffff2b';c.beginPath();c.ellipse(.3*u,-9.1*u,1*u,.5*u,-.2,0,7);c.fill();c.fillStyle='#ff6b5a55';c.beginPath();c.arc(-.15*u,-7.05*u,.4*u,0,7);c.arc(1.6*u,-7.05*u,.35*u,0,7);c.fill();
 c.fillStyle='#14213d';c.beginPath();c.arc(.4*u,-7.7*u,.25*u,0,7);c.arc(1.25*u,-7.7*u,.25*u,0,7);c.fill();
 c.strokeStyle='#14213d';c.lineWidth=.22*u;c.beginPath();c.arc(.8*u,-7.1*u,.45*u,.2,2.9);c.stroke();
 if(f.kaca){c.fillRect(-.3*u,-8.1*u,2.1*u,.8*u)}
 if(f.kumis||f.n==='Bapak Kompetitif'){c.lineWidth=.45*u;c.beginPath();c.moveTo(.2*u,-7.15*u);c.lineTo(1.5*u,-7.15*u);c.stroke()}
 c.restore()}
const pics={};function pic(fi,t){const k=fi+'_'+t;if(!pics[k]){const c=document.createElement('canvas');c.width=84;c.height=112;person(c.getContext('2d'),34,107,100,FOLK[fi],TIERS[t].c);pics[k]=c.toDataURL()}return pics[k]}
const SPOT=[[3,5],[7,5],[3,15],[7,15]];
const RGK='#2c3a50';
function wall(p,q,h,g){const A=P(...p),B=P(...q),C=P(...q,h),D=P(...p,h);if(g){const x=cx.createLinearGradient(D[0],D[1],B[0],B[1]);x.addColorStop(0,'rgba(236,248,252,.42)');x.addColorStop(.55,'rgba(205,232,240,.16)');x.addColorStop(1,'rgba(236,248,252,.30)');poly([A,B,C,D],x);const l=(k,n)=>{const a=[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k],b=[p[0]+(q[0]-p[0])*(k+.12),p[1]+(q[1]-p[1])*(k+.12)];seg(P(...a,h*.2),P(...b,h*.85),n,U*.24)};l(.3,'#ffffff88');l(.42,'#ffffff44');seg(D,C,'#f4fbfdd0',Math.max(1.3,U*.22));return}
 poly([A,B,C,D],'rgba(44,58,80,.13)');cx.strokeStyle='rgba(44,58,80,.20)';cx.lineWidth=.6;cx.beginPath();for(let k=1;k<9;k++){const t=k/9,a=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];cx.moveTo(...P(...a));cx.lineTo(...P(...a,h))}for(let k=1;k<4;k++){cx.moveTo(...P(...p,h*k/4));cx.lineTo(...P(...q,h*k/4))}cx.stroke();seg(D,C,RGK,Math.max(1.4,U*.24))}
const post=(a,b,h)=>seg(P(a,b),P(a,b,h),RGK,Math.max(1.5,U*.27));
const LAPT={lokal:[['#58b57a','#3f9563'],['#63ad70','#478f58']],tiongkok:[['#3b8be0','#2063bd'],['#3b8be0','#2063bd']],spanyol:[['#ee7f4a','#d15a2c'],['#9267dc','#6c42bb']]};
function court(i,c,night){const[a,b]=lot(i),t=now,tp=G.jenis;
 poly([P(a-1.6,b+21.6),P(a+11.6,b+21.6),P(a+11.6,b+21.6,-.35),P(a-1.6,b+21.6,-.35)],'#b3a48f');poly([P(a+11.6,b-1.6),P(a+11.6,b+21.6),P(a+11.6,b+21.6,-.35),P(a+11.6,b-1.6,-.35)],'#c4b6a0');flat(a-1.6,b-1.6,13.2,23.2,0,'#dccfbb');cx.strokeStyle='#c9baa466';cx.lineWidth=.8;cx.beginPath();for(let k=0;k<7;k++){cx.moveTo(...P(a+10.6,b-1.6+k*3.6));cx.lineTo(...P(a+11.6,b-1.6+k*3.6))}for(let k=0;k<5;k++){cx.moveTo(...P(a-1.6+k*3,b+20.6));cx.lineTo(...P(a-1.6+k*3,b+21.6))}cx.stroke();
 flat(a-.45,b-.45,10.9,20.9,0,tp==='spanyol'?'#e3ab35':tp==='lokal'?'#8a7a62':'#1c4b8c');
 const wet=!!(R&&R.basah>0&&!G.atap),K=c.st==='seal'?['#8b93a2','#6f7888']:wet?['#4a78ab','#33587f']:LAPT[tp][i%2],g0=cx.createLinearGradient(...P(a+10,b),...P(a,b+20));g0.addColorStop(0,K[0]);g0.addColorStop(1,K[1]);
 flat(a,b,10,20,0,g0);const L='#fffffff0',lw=Math.max(1.1,U*.2);
 flat(a+.2,b+.2,9.6,19.6,0,null,L,lw);seg(P(a,b+3),P(a+10,b+3),L,lw);seg(P(a,b+17),P(a+10,b+17),L,lw);seg(P(a+5,b+3),P(a+5,b+17),L,lw);
 if(tp==='lokal'){for(const[x,y]of[[2,6],[8,13]]){const p=P(a+x,b+y);seg(p,[p[0]+U*1.4,p[1]+U*.5],'#2f6e47',1.5);seg([p[0]+U*1.4,p[1]+U*.5],[p[0]+U*2,p[1]-U*.1],'#2f6e47',1.5)}}
 if(wet)for(const[x,y,r]of[[3,5,2],[7,12,2.4],[4,16,1.7]]){const p=P(a+x,b+y);cx.fillStyle='#a9d5f3aa';cx.beginPath();cx.ellipse(p[0],p[1],r*U*1.1*1,r*U*.55*1,0,0,7);cx.fill()}
 // dinding belakang
 wall([a,b],[a+10,b],3,1);wall([a,b],[a,b+4],3,1);wall([a,b+4],[a,b+16],2.4,0);wall([a,b+16],[a,b+20],3,1);
 for(const y of[0,4,8,12,16,20])post(a,b+y,y>4&&y<16?2.4:3);post(a+5,b,3);post(a+10,b,3);
 const sz=U*(c.tag==='youth'?2.7:c.tag==='academy'?3.1:4),ps=c.players;
 const draw=k=>{const p=ps[k],s=SPOT[k],run=c.st==='play'&&!R?.rain;let x=s[0],y=s[1],po=0;if(run&&!calm){x+=Math.sin(t*2.3+k*2)*1.3;y+=Math.cos(t*1.9+k*1.7)*1.3;po=t*9+k*2}
  const q=P(a+x,b+y);if(p)person(cx,q[0],q[1],sz,orangK(p.f),TIERS[p.show].c,po,k<2?-1:1);
};
 draw(0);draw(1);
 // net: jaring, pita putih, dua tiang kuning
 poly([P(a,b+10),P(a+10,b+10),P(a+10,b+10,.95),P(a,b+10,.95)],'#1c284077');cx.strokeStyle='#1c284066';cx.lineWidth=.6;cx.beginPath();for(let k=1;k<20;k++){cx.moveTo(...P(a+k*.5,b+10));cx.lineTo(...P(a+k*.5,b+10,.95))}cx.stroke();seg(P(a,b+10,.95),P(a+10,b+10,.95),'#fff',U*.24);for(const x of[0,10])seg(P(a+x,b+10),P(a+x,b+10,1.25),'#f0b52e',Math.max(2,U*.42));
 if(c.st==='play'&&!(R&&R.rain)){const f=(t*1.15+i*.3)%2,k=f<1?f:2-f,x=5+Math.sin(Math.floor(t*1.15+i*.3)*2.4)*2.2,p=P(a+x,b+4+k*12,1+Math.sin(k*Math.PI)*3.6),g=P(a+x,b+4+k*12);cx.fillStyle='#0004';cx.beginPath();cx.ellipse(g[0],g[1],U*.4,U*.2,0,0,7);cx.fill();cx.fillStyle='#b9d41e';cx.beginPath();cx.arc(p[0],p[1],Math.max(2.4,U*.4),0,7);cx.fill();cx.fillStyle='#ecff6a';cx.beginPath();cx.arc(p[0]-.4,p[1]-.5,Math.max(1.7,U*.29),0,7);cx.fill()}
 draw(2);draw(3);
 wall([a+10,b],[a+10,b+4],3,1);wall([a+10,b+16],[a+10,b+20],3,1);wall([a,b+20],[a+10,b+20],3,1);
 for(const y of[4,16,20])post(a+10,b+y,3);post(a,b+20,3);post(a+5,b+20,3);
 if(G.atap){for(const y of[0,20]){post(a,b+y,6);post(a+10,b+y,6)}poly([P(a,b,6),P(a+5,b,7.6),P(a+5,b+20,7.6),P(a,b+20,6)],'#ffffff30','#ffffffb0',1.5);poly([P(a+10,b,6),P(a+5,b,7.6),P(a+5,b+20,7.6),P(a+10,b+20,6)],'#ffffff22','#ffffffb0',1.5)}
 if(night>.25)for(const[x,y]of[[-.6,10],[10.6,10]]){post(a+x,b+y,6.4);const p=P(a+x,b+y,6.6);const g=cx.createRadialGradient(p[0],p[1],0,p[0],p[1],U*4);g.addColorStop(0,'rgba(255,250,205,.75)');g.addColorStop(1,'rgba(255,250,205,0)');cx.fillStyle=g;cx.fillRect(p[0]-U*4,p[1]-U*4,U*8,U*8)}}
// papan di atas court digambar setelah semua court, supaya tidak tertutup court di depannya
function courtN(i,c){if(!R)return;const[a,b]=lot(i),t=now,m=P(a+5,b+10,5.4),PG={turnamen:[spP('turnamen')?namaP('turnamen'):'TURNAMEN','#d9343a','#fff'],regular:[namaP('regular',1),'#1d2f52','#ffd84d'],academy:[namaP('academy',1),'#2b78cf','#fff'],youth:['YOUTH','#e07a1f','#fff'],komunitas:['Komunitas','#2f9a63','#fff'],eksib:['EXHIBITION','#7f4cc4','#fff'],sirnas:['SIRNUS','#b3122a','#fff']}[c.tag];
 if(c.st==='fix')bubble(m[0],m[1]+(calm?0:Math.sin(t*6)*3),c.rs[0]+' '+rp(hargaRusak(c)),'#ffc91f','#14213d',14);
 else if(c.st==='gg')bubble(m[0],m[1]+(calm?0:Math.sin(t*9)*3),c.gg.n+(c.tap>1?' '+c.tap+'x':' Ketuk'),'#e3222b','#fff',14);
 else if(c.st==='seal')bubble(m[0],m[1],'DISEGEL','#e3222b','#fff',16);
 else if(c.st==='play'&&PG&&R.courts.findIndex(x=>x.st==='play'&&x.tag===c.tag)===i){cx.font=`700 12px ${DISP}`;bubble(m[0],lega(m[0],m[1],cx.measureText(PG[0]).width+22,25,1),PG[0],PG[1],PG[2],12,7)}}
function plotSale(i){const[a,b]=lot(i);if(i!==G.courts){for(const[x,y,s]of[[3,4,.8],[7,13,.9]])pohon(a+x,b+y,POHON[kotaL()],s,i);return}
 const p=P(a+5,b+11),k=U/SKL*1.3;if(!tempel('jual',p[0],p[1],1.3)){post(a+5,b+11,3);bubble(p[0],p[1]-U*4.2-6,'DIJUAL','#fffdf4','#c3262c',14);bubble(p[0],p[1]-U*4.2+17,rp(courtCost()),'#ffc91f','#14213d',13);return}
 cx.save();cx.translate(p[0]+3*k,p[1]-77*k);cx.rotate(-.028);cx.font=`700 ${Math.max(11,40*k)}px ${DISP}`;cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#2b2118';cx.fillText(rp(courtCost()),0,1);cx.restore()}
const drops=[...Array(70)].map(()=>[Math.random(),Math.random(),.6+Math.random()*.6]);
let now=0,floats=[];
function float(i,t,c='#fff',s=20){const[a,b]=lot(i),p=P(a+5,b+10,7);floats.push({x:p[0],y:p[1]-floats.filter(f=>f.l>1).length*14,t,c,s,l:1.5})}
// Skala dipasang ulang tiap frame: browser HP bisa mengosongkan memori kanvas (pindah aplikasi, hemat baterai) dan mengembalikan skala ke 1
function siapkan(){const d=cv.width/W;cx.setTransform(d,0,0,d,0,0);cx.globalAlpha=1}
const RUMPUT={bali:['#a9cb62','#8fb552'],bandung:['#a6c65c','#8bae4b'],jakarta:['#a4c260','#89a84d'],surabaya:['#b3c566','#97ad53'],makassar:['#adc763','#92b152']};
function langit(night,dusk,dawn){const g=cx.createLinearGradient(0,0,0,Math.max(S0+130,H*.42)),top=mix('#5fb0ee','#131b4a',night),bot=mix('#d3eefa','#3a3f86',night);g.addColorStop(0,top);g.addColorStop(1,bot);cx.fillStyle=g;cx.fillRect(0,0,W,H);const k=Math.max(dusk,dawn*.7);if(k>0){const q=cx.createLinearGradient(0,0,0,Math.max(S0+130,H*.42));q.addColorStop(0,'rgba(255,170,110,0)');q.addColorStop(1,`rgba(255,${172-night*40|0},${104+night*30|0},1)`);cx.globalAlpha=Math.min(1,k)*.85;cx.fillStyle=q;cx.fillRect(0,0,W,H);cx.globalAlpha=1}
 if(night<.8)for(const[x,y,r]of[[.13,18,15],[.8,34,20],[.98,S0*.55+20,17],[.02,S0*.6+16,16]]){cx.fillStyle=`rgba(255,255,255,${.92*(1-night)})`;cx.beginPath();for(const[p,q,s]of[[-1.3,.25,.62],[-.5,-.15,.85],[.45,-.3,1],[1.25,.2,.65]]){cx.moveTo(x*W+p*r+s*r,y+q*r);cx.arc(x*W+p*r,y+q*r,s*r,0,7)}cx.rect(x*W-1.4*r,y+r*.25,2.8*r,r*.62);cx.fill()}}
// tanah di sekitar lapangan: rumput, trotoar, jalan, zebra cross
function tanah(eb){const g=RUMPUT[kotaL()],kb=(a,b,w,d)=>{flat(a,b,w,d,0,'#d9ccb8');};
 poly([P(-13,-13),P(300,-13),P(300,300),P(-13,300)],g[0]);const q=cx.createLinearGradient(0,OY,0,H);q.addColorStop(0,'rgba(60,90,30,0)');q.addColorStop(1,'rgba(60,90,30,.28)');poly([P(-13,-13),P(300,-13),P(300,300),P(-13,300)],q);
 for(let i=0;i<90;i++){const a=-12+(i*37%109)*1.1,b=-12+(i*61%97)*1.2,p=P(a,b),s=U*.5;if(p[0]<-5||p[0]>W+5||p[1]>H)continue;cx.strokeStyle=gelap(i%2?'#83a63f':'#bcd66f');cx.lineWidth=1.1;cx.beginPath();for(const k of[-.7,0,.7]){cx.moveTo(p[0]+k*s*.5,p[1]);cx.lineTo(p[0]+k*s*1.3,p[1]-s*1.2)}cx.stroke();if(i%9===0){cx.fillStyle=gelap(['#fff3c9','#f7b0a8','#ffd75e'][i%3]);cx.beginPath();cx.arc(p[0]+s*2,p[1],1.5,0,7);cx.fill()}}
 // trotoar dan jalan
 flat(-60,eb-.2,102,1.6,0,'#d9ccb8');flat(-60,eb+9,89,1.3,0,'#d9ccb8');flat(27.6,-60,1.4,eb+60.6,0,'#d9ccb8');flat(37,-60,1.3,eb+69,0,'#d9ccb8');flat(24.8,-3,3,eb+3,0,'#d3c5b0');flat(37,eb+9,1.3,1.3,0,'#d9ccb8');flat(29,eb+9,9.3,1.3,0,'#d9ccb8');
 flat(-60,eb+1.4,97,7.6,0,'#746f70');flat(29,-60,8,eb+69,0,'#746f70');for(const[p,c]of[[P(-60,eb+1.4),P(29,eb+1.4)],[P(29,-60),P(29,eb+1.4)]].map((x,i)=>[x,'#b9ab97']))seg(p[0],p[1],c,1.6),seg([p[0][0],p[0][1]+1.4],[p[1][0],p[1][1]+1.4],'#5c5758',1);
 for(let x=-52;x<22;x+=7)flat(x,eb+5,3.4,.42,0,'#efece6');for(let y=-52;y<eb-6;y+=7)flat(32.8,y,.42,3.4,0,'#efece6');
 for(let k=0;k<7;k++)flat(29.6+k*1.05,eb-3.4,.6,3.6,0,'#f1eee8')}
// trotoar kanan: bangku penonton, bak bunga, lampu
const hiasan=eb=>{const L=[['bunga2',26.3,eb-4.5,1],['bangku1',27,eb-13,1],['bola',26.6,eb-17,1],['bangku2',27,eb-25,1],['bangku3',27,eb-36,1],['bunga2',26.3,eb-41,.9]].filter(x=>x[2]>-1);for(const[n,a,b,s]of L.sort((x,y)=>x[2]-y[2]))tempel(n,...P(a,b),s);for(const[a,b,k]of[[28.2,eb-9.5,0],[28.2,eb-30,0],[8,eb+.4,1],[-10,eb+.4,1]])if(b>-3){const p=P(a,b);tempel('lampu',p[0],p[1],.95,k);if(TN>.3){const T=TN,x=p[0]+(k?-1:1)*U*2.1,y=p[1]-U*6.6,g=cx.createRadialGradient(x,y,0,x,y,U*4.5);g.addColorStop(0,`rgba(255,236,170,${.7*T})`);g.addColorStop(1,'rgba(255,236,170,0)');cx.fillStyle=g;cx.fillRect(x-U*5,y-U*5,U*10,U*10)}}};
function scene(dt){now+=dt;if(!W)return;if(mode==='title'&&$('title').classList.contains('gbr'))return;siapkan();cam(G.courts);
 const h=R?R.hour:16.5,bl=(x,n)=>Math.round(x*n)/n,night=bl(h<17?0:h>19?1:(h-17)/2,16),dawn=bl(h<8?Math.min(1,(8-h)/2):0,8),dusk=bl(h>15.5&&h<19?1-Math.abs(h-17.3)/1.8:0,10),eb=ROWS()*LB,k=kotaL(),
  kj=[U.toFixed(2),OX.toFixed(1),OY.toFixed(1),S0|0,night,k,G.loc,seniOk].join();
 // jauh: langit, bukit atau laut, dan tanah seberang. Ombak dan awan bergerak 4 kali per detik
 lapisan('jauh',kj+[dusk,dawn,calm||k==='jakarta'?0:Math.floor(now*4)].join(),()=>{langit(night,dusk,dawn);TN=night;latarKota(night);TN=0});
 TN=night;kereta();TN=0;
 lapisan('dekat',kj+[ROWS(),G.courts,UPS.filter(u=>u.fas&&G.up[u.k]).map(u=>u.k),utamaR().map(v=>v.col)].join(),()=>{TN=night;tanah(eb);const L=HOUSES.map((o,i)=>[o,i]).filter(([o])=>!inFac(o)&&!kosongK(o));for(const[o,i]of L)house(o[0],o[1],i,night);rivalK();rivals();facil();pohonKota();facilN();hiasan(eb);pohonDepan(eb);TN=0});
 TN=night;const n=R?Math.min(6,1+R.courts.filter(c=>c.st==='play').length):4,j=calm?0:now*5;for(let i=0;i<n;i++)i%2?car(29.6,(j+i*31)%150-60,i,0):car(-60+(j*.9+i*27)%85,eb+6.1,i+1,1);TN=0;
 const O=[...Array(ROWS()*2).keys()],cc=i=>R?R.courts[i]:{st:'play',players:DEMO,t:0,dur:1,lbl:0};for(const i of O)i<G.courts?court(i,cc(i),night):plotSale(i);
 papan();for(const i of O)if(i<G.courts)courtN(i,cc(i));crowd();plang();
 if(R&&R.van){const[a,b]=VAN(),p=P(a,b);person(cx,p[0],p[1],U*4.6,{sk:'#a86f43',h:'cap',hc:'#ff7a1a',n:''},'#ff7a1a',now*5);bubble(p[0],p[1]-U*5.6,'Terus! '+'Usir '+R.van+'x','#ff7a1a','#fff',13)}
 if(R&&G.warga>60&&G.loc==='permukiman'){const l=HOUSES.map((o,i)=>[o,i]).filter(([o])=>(o[0]===-12&&o[1]>0&&o[1]<eb)||(o[1]===-12&&o[0]>0&&o[0]<28));l.forEach(([o,i],n)=>{if(n%3===0){const p=P(o[0]+7,o[1]+7,6+(calm?0:Math.sin(now*7+i)*.4));if(p[0]>25&&p[0]<W-25&&p[1]>S0+60)bubble(p[0],p[1],'BERISIK!','#e3222b','#fff',12)}})}
 if(R&&R.rain>0){cx.fillStyle='#24345a55';cx.fillRect(0,0,W,H);cx.strokeStyle='#d5ecffb0';cx.lineWidth=1.4;cx.beginPath();for(const d of drops){const y=((d[1]+now*d[2]*1.7)%1)*H,x=d[0]*W-y*.08;cx.moveTo(x,y);cx.lineTo(x-2,y+14)}cx.stroke()}
 if(R&&mode==='play'&&jalan('turnamen'))bubble(W/2,S0+78,'Pakai turnamenpadel.com','#ffd84d','#14213d',13,8);
 floats=floats.filter(f=>(f.l-=dt)>0);for(const f of floats){cx.globalAlpha=Math.min(1,f.l*2);cx.font=`700 ${f.s}px ${DISP}`;cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=6;cx.lineJoin='round';cx.strokeStyle='#1b2a4a';const y=f.y-(1.5-f.l)*34,w=cx.measureText(f.t).width/2+6,x=Math.max(w,Math.min(W-w,f.x));cx.strokeText(f.t,x,y);cx.fillStyle=f.c==='#fff'||f.c==='#ffffff'?'#ffd84d':f.c;cx.fillText(f.t,x,y);if(f.h!=null)muka(x-w-9,y-1,11,f.h);cx.globalAlpha=1}}
function muka(x,y,r,h){const m=Math.max(-1,Math.min(1,(h-50)/36))*r*.42,K=h<42?['#8fb4f5','#4a72cc']:h<62?['#ffe07a','#f0a92a']:['#6fe0a0','#24a566'],g=cx.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);g.addColorStop(0,K[0]);g.addColorStop(1,K[1]);cx.fillStyle='#1b2a4a';cx.beginPath();cx.arc(x,y,r+1.8,0,7);cx.fill();cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.fillStyle='#14213d';cx.beginPath();cx.arc(x-r*.35,y-r*.2,r*.15,0,7);cx.arc(x+r*.35,y-r*.2,r*.15,0,7);cx.fill();cx.lineWidth=2;cx.strokeStyle='#14213d';cx.beginPath();cx.moveTo(x-r*.45,y+r*.35);cx.quadraticCurveTo(x,y+r*.35+m*1.6,x+r*.45,y+r*.35);cx.stroke()}
const DEMO=[{f:0,show:0},{f:2,show:1},{f:1,show:2},{f:4,show:3}];
function hitCourt(x,y){const p=(x-OX)/(.9*U),k=(z)=>(y-OY+z*U)/(.5*U);for(const z of[0,2.5,5.4]){const q=k(z),a=(q+p)/2,b=(q-p)/2;for(let i=0;i<CFG.maxCourt;i++){const[c,d]=lot(i);if(a>c-1.8&&a<c+11.8&&b>d-1.8&&b<d+21.8&&i<=G.courts)return i}}return-1}
