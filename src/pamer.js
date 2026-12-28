// ---------- pamer: badge pangkat jadi gambar siap unggah (Story 9:16 atau Feed 4:5)
// badge = liontin di kalung yang makin norak tiap level; angkanya dicetak di struk
// l: warna logam [terang, tengah, gelap], m: warna muka, bg: latar, d: syarat, q: kalimat pamer
const PANGKAT=[
 {n:'Pejuang Cicilan',d:'Tutup bulan pertama',l:['#e6c492','#c69458','#8d6130'],m:['#d9ae74','#b98548'],bg:['#8a5a2c','#5f3a17'],q:['Punya lapangan padel. Punya cicilannya juga.','Owner, founder, sekaligus tukang pel.','Belum kaya, tapi sudah bisa bilang "court saya".']},
 {n:'Pengusaha Muda',d:'Total laba Rp150 jt, atau bertahan 8 bulan dan untung 2 bulan beruntun',l:['#ffffff','#dfe7f2','#8fa3bf'],m:['#3d8df0','#1257ab'],bg:['#1667c7','#0b3f80'],q:['Dulu booking. Sekarang yang punya.','Baru mulai, sudah ditanya kapan buka franchise.','Muda, punya court, jarang tidur.']},
 {n:'Bos Lapangan',d:'Total laba Rp600 jt, atau bertahan 10 bulan dan untung 2 bulan beruntun',l:['#ffd2a1','#cf8040','#7d4115'],m:['#12a45d','#07603a'],bg:['#0b8a4d','#064d2b'],q:['Main gratis di lapangan sendiri.','Pemain antre. Saya cukup mengangguk.','Grup WA-nya saya yang bikin, saya juga yang mute.']},
 {n:'Juragan Padel',d:'Total laba Rp1,5 M, atau bertahan 16 bulan dan untung 2 bulan beruntun',l:['#ffffff','#c5cfdb','#76839a'],m:['#f04048','#9c1017'],bg:['#cf1b24','#7d0b12'],q:['Tetangga mulai ikut-ikutan bikin court.','Tagihan datang terus. Smash tetap nyangkut net.','Kartu nama saya bentuknya raket.']},
 {n:'Sultan Padel',d:'Total laba Rp3 M, atau bertahan 24 bulan dan untung 2 bulan beruntun',l:['#fff6c2','#ffc91f','#a86c00'],m:['#7a35b5','#3f1268'],bg:['#6a24a5','#33105a'],q:['Sultan itu mental. Saldonya boleh menyusul.','Bank menelepon. Saya yang sibuk.','"Cuma lapangan kecil kok," kata saya, sengaja keras.']},
 {n:'Juragan Antarkota',d:'Buka cabang di kota lain',l:['#fff6c2','#ffc91f','#a86c00'],m:['#1f9bd1','#0a3d73'],bg:['#12337a','#081538'],q:['Meeting di mana? Kota yang mana dulu.','Kumpul keluarga sekarang pakai jadwal penerbangan.','Cabang saya lebih banyak dari teman saya.']},
 {n:'Raja Padel Nasional',d:'Cabang di 4 kota',l:['#fffbe0','#ffd23a','#a86c00'],m:['#e3222b','#7d0b12'],bg:['#ffc91f','#f08a00'],q:['Banyak kota, satu raja. Bandeja masih nyangkut.','Saya tidak ikut tren padel. Trennya yang ikut saya.','Kalau main kalah, lapangannya saya beli.']}];
const pangkatKini=()=>G.pst?diPusat(pangkatKini):G.raja?6:G.cab.some(v=>!v.buka)?5:(G.pk<1&&!lulusLv(1)?0:[4,3,2,1].find(lulusLv)||0); // level 2 tidak bisa dilompati dengan menunggu
// pangkat yang sudah diraih tidak turun lagi
const pangkat=()=>Math.max(G.pk,pangkatKini());
const RANK=()=>sultanK()?'Sultan Dadakan':PANGKAT[pangkat()].n;
// dipanggil di laporan; mengembalikan pangkat baru, atau -1
function cekPangkat(){const p=pangkat();if(p<=G.pk)return-1;G.pk=p;save();ukur('level',{level:p+1,bulan:G.month});return p}
// ---------- gambar
const TAU=Math.PI*2;
function logam(q,x,y,r,l){const g=q.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,l[1]);g.addColorStop(.28,l[0]);g.addColorStop(.5,l[1]);g.addColorStop(.75,l[2]);g.addColorStop(1,l[1]);return g}
const lingkar=(q,x,y,r)=>{q.beginPath();q.arc(x,y,r,0,TAU)};
function gerigi(q,x,y,r,n,dlm){q.beginPath();for(let i=0;i<n*2;i++){const a=i/n/2*TAU-Math.PI/2,k=i%2?r*dlm:r;q[i?'lineTo':'moveTo'](x+Math.cos(a)*k,y+Math.sin(a)*k)}q.closePath()}
function permata(q,x,y,r,c='#bdf3ff'){q.save();q.translate(x,y);q.fillStyle=c;gerigi(q,0,0,r,4,.92);q.fill();q.fillStyle='#fff';q.beginPath();q.moveTo(-r*.7,0);q.lineTo(0,-r*.8);q.lineTo(r*.15,0);q.closePath();q.fill();q.strokeStyle='#4aa9c4';q.lineWidth=r*.14;gerigi(q,0,0,r,4,.92);q.stroke();q.restore()}
function kilau(q,x,y,r,c='#fff'){q.fillStyle=c;q.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,k=i%2?r*.16:r;q[i?'lineTo':'moveTo'](x+Math.cos(a)*k,y+Math.sin(a)*k)}q.closePath();q.fill()}
function raketG(q,x,y,s,rot,w,g=0){q.save();q.translate(x,y);q.rotate(rot);q.scale(s,s);q.lineJoin='round';
 q.fillStyle='#14213d';q.fillRect(-7,34,14,46+g);q.fillStyle=w[1];q.fillRect(-9,74+g,18,9);
 q.beginPath();q.moveTo(-13,40);q.quadraticCurveTo(-46,14,-44,-18);q.arc(0,-20,44,Math.PI,0);q.quadraticCurveTo(46,14,13,40);q.closePath();q.fillStyle=w[0];q.fill();q.strokeStyle='#14213d';q.lineWidth=7;q.stroke();
 q.fillStyle='#14213d';for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(a*a+b*b<7){lingkar(q,a*13,-22+b*13,3.4);q.fill()}q.restore()}
function mahkota(q,x,y,s,l){q.save();q.translate(x,y);q.scale(s,s);q.lineJoin='round';q.beginPath();q.moveTo(-60,30);q.lineTo(-72,-28);q.lineTo(-34,-2);q.lineTo(0,-50);q.lineTo(34,-2);q.lineTo(72,-28);q.lineTo(60,30);q.closePath();q.fillStyle=logam(q,0,0,60,l);q.fill();q.strokeStyle='#14213d';q.lineWidth=7;q.stroke();for(const[a,b]of[[-72,-30],[0,-52],[72,-30]]){lingkar(q,a,b,10);q.fillStyle='#e3222b';q.fill();q.stroke()}for(const a of[-34,0,34])permata(q,a,14,9);q.restore()}
function sayap(q,x,y,r,l){for(const s of[-1,1]){q.save();q.translate(x,y);q.scale(s,1);for(let i=0;i<5;i++){q.save();q.translate(r*.72,-r*.12+i*r*.13);q.rotate(-.62+i*.27);q.beginPath();q.ellipse(r*.48,0,r*(.6-i*.07),r*.115,0,0,TAU);q.fillStyle=logam(q,r*.4,0,r*.5,l);q.fill();q.strokeStyle='#14213d';q.lineWidth=r*.025;q.stroke();q.restore()}q.restore()}}
// liontin di titik x,y dengan jari-jari r
function liontin(q,x,y,r,n){const p=PANGKAT[n],l=p.l;q.save();q.lineJoin='round';
 if(n>=5)sayap(q,x,y,r,l);
 q.save();q.shadowColor='rgba(0,0,0,.42)';q.shadowBlur=r*.16;q.shadowOffsetY=r*.08;
 if(!n){q.beginPath();[[-.93,-.82],[.12,-.95],[.95,-.78],[.9,.1],[.97,.86],[-.08,.93],[-.95,.84],[-.89,.02]].forEach(([a,b],i)=>q[i?'lineTo':'moveTo'](x+a*r,y+b*r));q.closePath()}
 else if(n===1){q.beginPath();q.roundRect(x-r*.84,y-r*.98,r*1.68,r*1.96,r*.2)}
 else if(n<4)lingkar(q,x,y,r);else gerigi(q,x,y,r*1.06,n===6?20:28,n===6?.86:.94);
 q.fillStyle=logam(q,x,y,r,l);q.fill();q.restore();q.strokeStyle='#14213d';q.lineWidth=r*.03;q.stroke();
 if(!n){q.save();q.clip();q.strokeStyle='rgba(95,58,23,.28)';q.lineWidth=r*.022;for(let i=-9;i<10;i++){q.beginPath();q.moveTo(x+i*r*.11,y-r);q.lineTo(x+i*r*.11,y+r);q.stroke()}q.restore()}
 else{if(n===1){q.beginPath();q.roundRect(x-r*.7,y-r*.7,r*1.4,r*1.54,r*.1)}else lingkar(q,x,y,r*.8);const g=q.createRadialGradient(x,y-r*.3,r*.1,x,y,r*.95);g.addColorStop(0,p.m[0]);g.addColorStop(1,p.m[1]);q.fillStyle=g;q.fill();q.strokeStyle='#14213d';q.lineWidth=r*.022;q.stroke()}
 if(n===6){q.save();q.translate(x,y);q.globalAlpha=.28;q.fillStyle='#ffd23a';for(let i=0;i<16;i++){q.rotate(TAU/16);q.beginPath();q.moveTo(0,0);q.lineTo(-r*.08,-r*.77);q.lineTo(r*.08,-r*.77);q.closePath();q.fill()}q.restore()}
 if(n>=4)for(let i=0,k=n===6?20:14;i<k;i++){const a=i/k*TAU+.157;if(n===6||i%2)permata(q,x+Math.cos(a)*r*.875,y+Math.sin(a)*r*.875,r*(n===6?.052:.045));else{lingkar(q,x+Math.cos(a)*r*.875,y+Math.sin(a)*r*.875,r*.035);q.fillStyle=l[2];q.fill()}}
 const s=r/150,w=n?['#ffc91f','#e3222b']:['#e9e4d2','#8d6130'];
 if(n<3){raketG(q,x-(n===2?r*.08:0),y-r*.12,s*1.18,n===1?0:-.32,w);if(n===2){lingkar(q,x+r*.4,y+r*.2,r*.14);q.fillStyle='#d2f802';q.fill();q.strokeStyle='#14213d';q.lineWidth=r*.03;q.stroke()}}
 else{const b=y+(n>3?r*.06:-r*.08),z=n>3?.92:1.02;raketG(q,x-r*.22,b,s*z*.94,-.58,['#fffdf4','#1667c7'],16);raketG(q,x+r*.22,b,s*z*.94,.58,w,16);if(n>3)mahkota(q,x,y-r*.62,s*.72,l)}
 if(!n){q.save();q.translate(x+r*.1,y-r*.25);q.rotate(.5);q.fillStyle='rgba(255,253,244,.92)';q.fillRect(-r*.34,-r*.07,r*.68,r*.14);q.restore();for(const[a,b,c]of[[-.8,-.8,-.7],[.82,-.76,.7]]){q.save();q.translate(x+a*r,y+b*r);q.rotate(c);q.fillStyle='rgba(255,240,190,.75)';q.fillRect(-r*.24,-r*.08,r*.48,r*.16);q.restore()}}
 // pita level
 const b=y+r*.66,h=r*.3,lb=r*.72;q.fillStyle='#14213d';for(const k of[-1,1]){q.beginPath();q.moveTo(x+k*lb*.8,b+h*.25);q.lineTo(x+k*lb*1.28,b+h*.25);q.lineTo(x+k*lb*1.12,b+h*.75);q.lineTo(x+k*lb*1.28,b+h*1.22);q.lineTo(x+k*lb*.8,b+h*1.22);q.closePath();q.fill()}
 q.beginPath();q.roundRect(x-lb,b,lb*2,h,r*.05);q.fillStyle='#fffdf4';q.fill();q.strokeStyle='#14213d';q.lineWidth=r*.03;q.stroke();q.fillStyle='#14213d';q.font=`400 ${r*.205}px "Titan One","Arial Black",sans-serif`;q.textAlign='center';q.textBaseline='middle';q.fillText('LEVEL '+(n+1),x,b+h*.54);
 q.restore()}
// kalung: dari kedua ujung atas ke titik gantung x,y
function kalung(q,x,y,n){const l=PANGKAT[n].l,lapis=[1,1,1,1,1,2,3][n];
 for(let j=lapis-1;j>=0;j--)for(const s of[-1,1]){const x0=x+s*(300+j*95),yy=y+(j?-j*8:0),kx=x+s*(210+j*85),ky=y-10,T=t=>[(1-t)**2*x0+2*(1-t)*t*kx+t*t*x,(1-t)**2*-60+2*(1-t)*t*ky+t*t*yy];
  if(n<2){q.beginPath();const a=T(0),c=T(1);q.moveTo(...a);q.quadraticCurveTo(kx,ky,...c);q.lineCap='round';if(n){q.strokeStyle='#14213d';q.lineWidth=40;q.stroke();q.strokeStyle='#ffc91f';q.lineWidth=30;q.stroke();q.strokeStyle='#e3222b';q.lineWidth=8;q.stroke()}else{q.strokeStyle='#5f1015';q.lineWidth=15;q.stroke();q.strokeStyle='#ff5b52';q.lineWidth=10;q.stroke();q.strokeStyle='rgba(255,255,255,.5)';q.lineWidth=2;q.stroke()}continue}
  const R=[0,0,13,21,34,31,31][n],jarak=R*1.32;let k=0,p=T(0);for(let t=.002;t<=1;t+=.002){const c=T(t);if(Math.hypot(c[0]-p[0],c[1]-p[1])<jarak)continue;const a=Math.atan2(c[1]-p[1],c[0]-p[0]);p=c;k++;q.save();q.translate(...c);q.rotate(a+(n>3?.5:k%2?.18:-.18));q.beginPath();q.ellipse(0,0,R,R*(n>3?.74:k%2?.66:.4),0,0,TAU);q.lineWidth=R*.62;q.strokeStyle='#14213d';q.stroke();q.lineWidth=R*.42;q.strokeStyle=logam(q,0,0,R,l);q.stroke();q.restore();if(n===6&&k%3===0)permata(q,c[0],c[1],R*.42)}}
 lingkar(q,x,y+6,24);q.lineWidth=20;q.strokeStyle='#14213d';q.stroke();q.lineWidth=12;q.strokeStyle=logam(q,x,y,24,l);q.stroke()}
// ---------- isi kartu
const kotaBuka=()=>G.cab.filter(v=>!v.buka);
function angkaPamer(){if(G.pst)return diPusat(angkaPamer);const c=kotaBuka(),court=G.courts+c.reduce((s,v)=>s+v.n,0),member=Math.round(G.member+c.reduce((s,v)=>s+(v.member||0),0)),bln=Math.max(1,G.month-1);
 return{laba:G.life,bln,setara:ktGelar()?`Merangkap ${ktGelar()}`.replace('Merangkap Mantan','Mantan'):G.bepM?teksBep():G.life>=10?`Setara ${num(Math.round(G.life/.025/100)*100,0)} es kopi susu @Rp25 rb`:G.life<0?'Boncos dulu, gaya tidak boleh ikut turun':'Baru buka, sudah sombong',
  st:[[String(court),c.length?`court di ${c.length+1} kota`:'court'],[num(member,0),'member'],[Math.round(G.occL*100)+'%','court terisi'],G.best>0?[rp(G.best),'rekor sebulan']:[Math.round(rataPuas())+'%','pemain puas']]}}
const muat=(q,t,w,s,f)=>{do q.font=f(s);while(q.measureText(t).width>w&&(s-=2)>18);return s};
const TITAN=s=>`400 ${s}px "Titan One","Arial Black",sans-serif`,LEX=(s,b=600)=>`${b} ${s}px Lexend,system-ui,sans-serif`;
function gambarPamer(n,story,iq){const c=document.createElement('canvas'),Wd=1080,Hg=story?1920:1350;c.width=Wd;c.height=Hg;const q=c.getContext('2d'),p=PANGKAT[n],A=angkaPamer(),x=Wd/2,y=story?640:316,r=story?250:195,emas=n===6,tk=emas?'#14213d':'#fff';
 const g=q.createLinearGradient(0,0,0,Hg);g.addColorStop(0,p.bg[0]);g.addColorStop(1,p.bg[1]);q.fillStyle=g;q.fillRect(0,0,Wd,Hg);
 // sinar di belakang badge, makin tinggi levelnya makin terang
 q.save();q.translate(x,y);q.globalAlpha=.05+n*.022;q.fillStyle=emas?'#fffbe0':n>3?'#ffc91f':'#fff';for(let i=0;i<18;i++){q.rotate(TAU/18);q.beginPath();q.moveTo(0,0);q.lineTo(-150,-2000);q.lineTo(150,-2000);q.closePath();q.fill()}q.restore();
 const top=y-r*(n===1?.98:n?1:.92);kalung(q,x,top-16,n);liontin(q,x,y,r,n);
 if(n>2)for(const[a,b,s]of[[-.8,-.72,46],[.92,-.5,34],[1.16,.22,28],[-1.02,.34,24],[1.34,-1.02,26],[-1.5,-.7,30],[1.55,.55,34]].slice(0,n+1))kilau(q,x+a*r,y+b*r,s);
 if(G.bepM)capBep(q,x+r*1.42,y+r*.62,story?112:96);
 q.textAlign='center';q.textBaseline='alphabetic';let b=y+r+(story?170:138);muat(q,p.n,960,story?124:104,TITAN);q.lineJoin='round';if(!emas){q.strokeStyle='#14213d';q.lineWidth=20;q.strokeText(p.n,x,b+5)}q.fillStyle=emas?'#7d0b12':n>3?'#ffc91f':'#fff';q.fillText(p.n,x,b);
 q.fillStyle=tk;const kt=p.q[iq%p.q.length];muat(q,kt,960,story?46:42,s=>LEX(s));q.fillText(kt,x,b+(story?82:68));
 // struk
 const sx=70,sw=Wd-140,sh=story?500:424,sy=story?1190:758;q.save();q.shadowColor='rgba(0,0,0,.35)';q.shadowBlur=36;q.shadowOffsetY=14;q.beginPath();q.moveTo(sx,sy);q.lineTo(sx+sw,sy);q.lineTo(sx+sw,sy+sh);for(let i=0;i<=26;i++)q.lineTo(sx+sw-i*sw/26,sy+sh+(i%2?22:0));q.closePath();q.fillStyle='#fffdf4';q.fill();q.restore();
 const k=story?1:.86,garis=v=>{q.strokeStyle='#b9b296';q.lineWidth=4;q.setLineDash([14,12]);q.beginPath();q.moveTo(sx+44,v);q.lineTo(sx+sw-44,v);q.stroke();q.setLineDash([])};
 q.fillStyle='#14213d';muat(q,merek(),sw-100,52*k,s=>LEX(s,800));q.fillText(merek(),x,sy+72*k);garis(sy+100*k);
 q.fillStyle='#58617a';q.font=LEX(36*k);q.fillText(`Total ${A.laba<0?'rugi':'laba'} ${A.bln} bulan`,x,sy+152*k);
 q.fillStyle=A.laba<0?'#c8141d':'#0a7a43';const lb=rp(Math.abs(A.laba));muat(q,lb,sw-100,136*k,TITAN);q.fillText(lb,x,sy+272*k);
 q.fillStyle='#14213d';muat(q,A.setara,sw-90,37*k,s=>LEX(s));q.fillText(A.setara,x,sy+328*k);garis(sy+358*k);
 const kw=(sw-50)/4;A.st.forEach(([v,t],i)=>{const kx=sx+25+kw*(i+.5);q.fillStyle='#14213d';muat(q,v,kw-18,58*k,TITAN);q.fillText(v,kx,sy+426*k);q.fillStyle='#58617a';muat(q,t,kw-10,33*k,s=>LEX(s));q.fillText(t,kx,sy+468*k)});
 const f=story?sy+sh+92:sy+sh+82;q.fillStyle=tk;q.font=LEX(story?37:34);q.fillText('Lapangannya virtual, sombongnya asli.',x,f);q.fillStyle=emas?'#7d0b12':'#ffc91f';muat(q,'juragan.trekkr.online  '+SOSMED,960,story?46:42,TITAN);q.fillText('juragan.trekkr.online  '+SOSMED,x,f+(story?60:54));
 return c}
const lencana=(n,s=180,kunci=0)=>{const c=document.createElement('canvas');c.width=c.height=s;const q=c.getContext('2d');liontin(q,s/2,s*.47,s*(n>4?.3:.4),n);if(kunci){q.globalCompositeOperation='source-in';q.fillStyle='#b9b296';q.fillRect(0,0,s,s)}return c.toDataURL()};
const siapHuruf=()=>document.fonts?Promise.race([Promise.all(['400 60px "Titan One"','600 40px Lexend','800 40px Lexend'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
// ---------- layar pamer
let pmS=1,pmQ=0;
const tulisanPamer=()=>{const A=angkaPamer();return`Level ${pangkat()+1}, ${RANK()}. ${tanpaAt(merek())}: ${A.st[0].join(' ')}, ${A.st[1].join(' ')}, total ${A.laba<0?'rugi':'laba'} ${rp(Math.abs(A.laba))}${G.bepM?`, ${teksBep().toLowerCase()}`:''}${ktGelar()?`, ${ktGelar()}`:''}${sirG().n?`, ${sirG().n}x tuan rumah Sirnus`:''}${G.atlet?`, cetak ${G.atlet} atlet junior${G.jrPl?` dan ${G.jrPl} piala`:''}`:''}${G.tkB?`, ${G.tkB}x beruntun mempertahankan takhta`:''} di game Juragan Padel. Kamu level berapa? Game dari ${SOSMED} ${ALAMAT}?dari=badge`.replace(/\u00a0/g,' ')};
function berkasPamer(u,n){const b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new File([a],n,{type:'image/png'})}
async function pamer(){const m=$('mbox'),n=pangkat();
 m.innerHTML=`<h2>Waktunya pamer</h2><div class="pm-g ${pmS?'':'fd'}"><img id="pmi" alt="Badge Level ${n+1}, ${PANGKAT[n].n}"></div><div class="mini"><button data-f="1">Story</button><button data-f="0">Feed</button><button id="pmq">Ganti kata</button></div><p class="note" id="pmt2" style="margin:12px 0 0;text-align:center">Di Instagram, tag <b>${SOSMED}</b> ya</p><button class="btn" id="pmb" style="margin-top:10px">Bagikan</button><button class="btn alt" id="pmd">Simpan gambar</button><p class="note" id="pmh" style="margin:12px 0 14px">Tombolnya tidak jalan? Tahan gambarnya, lalu simpan.</p>${tombolWA('badge')}<button class="btn yel" id="pmt">Salin teksnya</button>
 <h3 style="margin-top:20px">Koleksi badge</h3><ul class="pm-k">${PANGKAT.map((p,i)=>`<li class="${i>n?'pm-t':''}"><img alt="" data-l="${i}"><div><b>${i>n?'Level '+(i+1):p.n}</b><span>${i===n?'Badge kamu sekarang':i<n?'Sudah lewat':p.d}</span></div></li>`).join('')}</ul><button class="btn alt" id="bt">Kembali</button>`;
 $('modal').hidden=false;m.scrollTop=0;$('bt').onclick=()=>{$('modal').hidden=true};
 await siapHuruf();if(!$('pmi'))return;
 let url='',file=null;const nama=()=>`juragan-padel-level-${n+1}.png`,gambar=()=>{url=gambarPamer(n,pmS,pmQ).toDataURL('image/png');file=berkasPamer(url,nama());$('pmi').src=url;$('pmi').parentNode.classList.toggle('fd',!pmS);m.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',+b.dataset.f===pmS))};
 gambar();m.querySelectorAll('[data-l]').forEach(e=>e.src=lencana(+e.dataset.l,180,+e.dataset.l>n));
 m.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{pmS=+b.dataset.f;snd('pok');gambar()});$('pmq').onclick=()=>{pmQ++;snd('pok');gambar()};
 const tahan=()=>{$('pmh').textContent='Browser ini tidak mengizinkan. Tahan gambarnya, lalu pilih simpan.'},unduh=()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=nama();document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);$('pmh').textContent='Gambarnya disimpan ke folder unduhan. Kalau tidak ada, tahan gambarnya lalu simpan.'}catch(e){tahan()}};
 $('pmd').onclick=()=>{ukur('bagikan',{cara:'simpan',level:n+1});unduh()};$('pmt').onclick=e=>{ukur('bagikan',{cara:'salin',level:n+1});copy(e.currentTarget,tulisanPamer())};
 $('pmb').onclick=async()=>{const d={files:[file],text:tulisanPamer()};let bisa=false;try{bisa=!!navigator.canShare&&navigator.canShare(d)}catch(e){}if(!bisa){ukur('bagikan',{cara:'simpan',level:n+1});return unduh()}try{await navigator.share(d);ukur('bagikan',{cara:'badge',level:n+1});snd('cash')}catch(e){if(e.name!=='AbortError')tahan()}}}
const pasangPamer=e=>{pasangPeta(e);e.querySelectorAll('[data-pamer]').forEach(b=>b.onclick=pamer);siapHuruf().then(()=>e.querySelectorAll('[data-lc]').forEach(i=>i.src=lencana(+i.dataset.lc)))};
const kartuPangkat=()=>{const n=pangkat(),p=PANGKAT[n+1];return`<div class="goal pk-c"><img data-lc="${n}" alt=""><div><small>Level ${n+1}${sultanK()?', '+RANK():''}</small><h3>${PANGKAT[n].n}</h3><p>${p?`Menuju level ${n+2}, ${p.n}.`:G.tkR?`Takhta bertahan ${G.tkR}x beruntun.`:'Sudah paling atas. Tinggal menjaga takhta.'}</p></div>${p?`<div class="jlr">${jalurLevel()}</div>`:''}<div class="dua2 pkb"><button class="btn alt" data-peta>Peta level</button><button class="btn yel" data-pamer>Pamerkan badge</button></div></div>`};
