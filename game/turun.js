// ---------- turun tangan: pemain memegang satu cabang sendiri, pusat dijalankan manajer sementara
// G selalu berisi tempat yang sedang dimainkan. Saat di cabang, data pusat disimpan di G.pst dan data cabang dipasang ke G.
// Uang, utang, bulan, daftar cabang, dan leaderboard tetap satu untuk semua.
const LOKAL=['mewah','price','rating','warga','courts','loc','jenis','atap','izin','parkir','up','siapL','puas','atur','progB','bosan','antre','kenang','ekor','siluman','babak','babakM','kondisi','sewaX','sewaM','tanah','megaK','megaM','megaN','megaA','spon','sponM','sponU','kabar','kabM','kabL','mas','masL','masB','masM','pohon','opsX','upah','loyal','turM','fasL','saran','blokL','occL','buzz','early','liar','jam8','fame','member','siap','murid','prog','cd','pernah','influN','rival','rivN','rivNext'];
const petik=(o,K)=>Object.fromEntries(K.filter(k=>o[k]!==undefined).map(k=>[k,o[k]]));
// kota jadi lokasi main, tapi tidak ikut muncul di pilihan lokasi saat membangun
for(const k in KOTA){const K=KOTA[k];Object.defineProperty(LOC,k,{value:{n:K.n,s:K.s,tutup:24,minat:K.minat,x:K.x,daya:K.daya,bising:0,d:K.d}});for(const g in GRUP)GRUP[g].w[k]=GRUP[g].w[K.look]}
const cabKu=(g=G)=>g.pst?g.cab.find(v=>v.k===g.loc):null,diMana=()=>G.pst?KOTA[G.loc].n:'Bulan '+G.month;
const cicilCab=v=>v.bank>0?Math.min(v.bank,v.bankP)+v.bank*.01:0,gajiMC=g=>{const v=cabKu(g);return v?MGR[v.m].g+(v.naik||0):0};
// jalankan f seolah-olah pemain ada di pusat (hanya untuk membaca angka)
function diPusat(f){if(!G.pst)return f();const g=G;G={...g,...g.pst,pst:null,tamu:1};try{return f()}finally{G=g}}
const pasangLokal=(o,F=fresh())=>{for(const k of LOKAL)G[k]=o[k]!==undefined?o[k]:F[k]};
// ---------- pusat dipegang manajer: k = porsi pemasukan yang selamat, p = kepuasan per bulan, b = member dan popularitas yang pasti bertahan, l = program andalannya
const JAGA={keponakan:{b:.86,k:.93,p:-4,l:['promo'],d:'Jangan berharap banyak. Dia masih mencari saklar lampu.'},gym:{b:.92,k:.96,p:-1.5,l:['komunitas','promo'],d:'Tetap ramai, dan semua orang ditawari paket tahunan.'},pro:{b:.95,k:1,p:0,l:['regular','komunitas'],d:'Hampir serapi kamu. Kamu agak tersinggung.'}};
// satu bulan di pusat; H = data pusat. Mengembalikan hasil sebelum cicilan, tanpa mengubah apa pun
function bulanH(H,m){const g=G,J=JAGA[m];G={...g,...H,pst:null};try{G.price=Math.min(G.price,Math.round(fair()/5)*5);const L=[];for(const k of[...(H.spon&&H.spon.kas&&H.spon.a!=='turnamen'?[H.spon.a]:[]),...J.l])if(!L.includes(k)&&!tolak(k,L))L.push(k);
 const r=ramal(L),kotor=r.op-(1-J.k)*r.sw*.9-MGR[m].g,bagi=G.invT==='bagi'&&kotor>0?kotor*bagiInv(G.inv):0;return{r,bagi,net:kotor-bagi,occ:r.o*(.5+J.k/2)}}finally{G=g}}
const cicilP=g=>bankBln(g)+bank2Bln(g)+mertuaBln(g)+invBln(g)+(g.owe||0);
const TILEP={keponakan:'Katanya buat beli galon. Galonnya berapa ratus?',gym:'Ditulis sebagai "komisi atas penjualan ke diri sendiri".',pro:'Laporannya 40 slide. Selisihnya ada di slide 39.'};
function bulanPusat(cicilan){const H=G.pst,m=H.m,x=bulanH(H,m),r=x.r,A=r.akhir;let net=x.net-cicilan;H.curi=0;if(Math.random()>MGR[m].jujur){H.curi=Math.round(rnd(12,30));net-=H.curi}
 G.pinjam.bagi+=x.bagi;H.puasL=Math.round(r.K+JAGA[m].p);H.member=Math.max(H.member*JAGA[m].b,(H.member*r.setia+A.member-H.member)*(1+JAGA[m].p/150));H.fame=lim(Math.max(A.fame,H.fame*(JAGA[m].b+.02)),4,100);H.murid=A.murid;H.loyal=A.loyal;H.turM=A.turM;
 H.puas={};let s=0;for(const k of GK){H.puas[k]=lim(r.p[k]+JAGA[m].p,3,99);s+=GRUP[k].w[H.loc]*H.puas[k]}H.rating=lim(2+.03*s,1,5);H.occL=x.occ;H.prog=H.prog.filter(p=>tetapP(p.k));H.cd={};for(const k in H.bosan)H.bosan[k]=Math.max(0,H.bosan[k]-2);
 if(H.babak===2)H.kondisi=Math.max(0,H.kondisi-B2.aus[H.jenis]*(.5+x.occ));if(H.spon&&--H.spon.left<=0){H.sponU=H.spon.m;H.spon=null;H.sponM=G.month+1}
 H.net=net;H.bulan=(H.bulan||0)+1;return[`Court pusat (${MGR[m].n})`,net,null]}
const catatAc=v=>{v.ac=jalan('academy')?1:0;v.murid=v.ac?G.murid:0;v.acT=0};
// catat hasil bulan ini ke data cabang; SOP yang kamu ajarkan tetap menempel setelah pulang
function catatCab(net){const v=cabKu();if(!v)return;Object.assign(v,{occ:R.occ,net,harga:G.price,umur:(v.umur||0)+1,member:G.member,fame:lim(G.fame,4,100),rating:G.rating,n:G.courts,saing:lim(pangsa().me,.4,1),bank:Math.max(0,v.bank-v.bankP),sop:Math.min(.3,(v.sop||0)+.1)});
 catatAc(v);G.pst.menang=net>0?(G.pst.menang||0)+1:0;if(G.pst.menang>=2)G.pst.beres=1}
const NASIBAC={keponakan:'Academy tetap jalan, tapi dia mengira murid itu tamu yang kelamaan main.',gym:'Academy tetap jalan. Murid barunya sudah ditawari protein.',pro:'Academy tetap jalan, kurikulumnya sudah jadi 40 slide.'};
// ---------- berangkat dan pulang
function berangkat(i,m){const v=G.cab[i],H=petik(G,LOKAL),K=KOTA[v.k],o=v.lok||{};Object.assign(H,{m,saran:null,siap:[],bulan:0,menang:0});G.pst=H;
 pasangLokal({parkir:1,...o,loc:v.k,jenis:v.jenis,courts:v.n,prog:v.ac?[{k:'academy',left:1,w:1}]:[],murid:v.ac?v.murid:0,atap:1,izin:1,fame:v.fame,member:v.member,rating:v.rating,puas:null});G.price=Math.max(100,Math.round(fair()/10)*10);
 // pesaing setempat disesuaikan dengan porsi pengunjung cabang selama ini
 const s=lim(v.saing,.4,1);G.rival=s>.95?[]:(o.rival&&o.rival.length?o.rival:RIVAL.filter(x=>!H.rival.some(y=>y.n===x.n)&&x.n!==G.merek).sort(()=>Math.random()-.5).slice(0,s<.7?2:1)).map(x=>({...x,q:1,price:Math.round(fairOf(G)*x.x/5)*5,fas:1,promo:0,hp:9}));
 if(G.rival.length){const me=tarikKu(),t=G.rival.reduce((a,x)=>a+tarikRival(x),0),q=me*(1/s-1)/t;for(const x of G.rival)x.q=lim(q,.15,1.8)}
 snd('seru');viewT=null;kantorCab();$('shop').querySelector('.body').scrollTop=0;ask(`Kamu mendarat di ${K.n}`,`${ucap(v.k,'halo')}\n\n${MGR[v.m].n} menyambut di pintu sambil menyembunyikan sesuatu di laci. Bulan ini kamu yang atur tarif, program, dan drama di sini. Di pusat, ${MGR[m].n.toLowerCase()} sudah duduk di kursimu.`,[['Mari kita bereskan',()=>'Aturannya sama seperti di pusat. Pilih program, pasang tarif yang pas, lalu buka bulan.']])}
function pulang(){const v=cabKu(),H=G.pst,b=H.bulan;if(!v)return;catatAc(v);v.lok=petik(G,['atur','bosan','influN','rival','loyal','liar','turM','parkir','kenang','jam8','pernah']);pasangLokal(H);G.pst=null;snd('seru');viewT=null;shop();$('shop').querySelector('.body').scrollTop=0;
 ask('Kembali ke pusat',b?`${ucap(v.k,'dadah')}\n\n${MGR[H.m].n} menyerahkan kunci${H.curi?' dan nota yang agak basah':''}. Pemain di sini puas ${Math.round(rataPuas())}%. ${MGR[v.m].n} memegang ${KOTA[v.k].n} lagi, sekarang pakai SOP buatanmu.${v.ac?` ${NASIBAC[v.m]}`:''}`:'Kamu baru sampai, foto di depan papan nama, lalu pulang. Tiketnya tetap bayar sendiri.',[['Kursi ini masih hangat',()=>b?`${KOTA[v.k].n} jadi lebih rapi berkat SOP-mu. Efeknya luntur pelan-pelan, jadi tengok lagi kalau mulai merah.`:'Mas Udin pura-pura tidak melihat kopermu.']])}
// ---------- kenapa cabang rugi
function sebabRugi(v){const K=KOTA[v.k],M=MGR[v.m],sewa=luas(v.n)*K.s/12000,masuk=v.occ*v.n*.54*(v.harga||fairCab(v)),L=[],T=(p,t)=>L.push([p,t]);
 if(v.occ<.6&&v.fame<32)T(9-v.fame/10,`Namanya belum dikenal, court baru terisi ${Math.round(v.occ*100)}%.`);if(v.saing<.72)T(8-v.saing*4,`Pesaing mengambil ${Math.round(100-v.saing*100)}% pengunjung.`);
 if(M.mutu+(v.sop||0)<.95)T(7,`${M.n} belum bisa bikin pemain balik lagi.`);if(sewa>masuk*.38)T(sewa/Math.max(1,masuk)*8,`Sewa lahan ${rp(sewa)} makan ${Math.min(999,Math.round(sewa/Math.max(1,masuk)*100))}% pemasukan sewa court.`);
 if(cicilCab(v)>masuk*.2)T(6,`Cicilan bank cabang ${rp(cicilCab(v))} per bulan.`);if(v.rating<3.7)T(6.5,`Rating cuma ${num(v.rating)}.`);if(v.occ>.78&&v.n<CFG.maxCourt)T(5,'Court sudah ramai, tapi jumlahnya kurang untuk menutup biaya.');
 if(v.ac&&iuranCab(v)<PROG.academy.g)T(5.5,`Iuran academy ${rp(iuranCab(v))} belum menutup gaji coach ${rp(PROG.academy.g)}.`);
 return L.sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]).concat(L.length?[]:['Pengunjungnya belum cukup untuk menutup biaya bulanan.'])}
const cicilTeks=c=>c>.05?` setelah cicilan ${rp(c)}`:'';
function kartuJaga(m0,attr){const H=G.pst||petik(G,LOKAL),c=cicilP(G);return`<div class="pk">${Object.keys(MGR).map(k=>{const x=bulanH(H,k),n=x.net-c-(1-MGR[k].jujur)*21;return`<button data-${attr}="${k}" class="${m0===k?'on':''}" aria-pressed="${m0===k}"><b>${MGR[k].n}</b><em>${rp(MGR[k].g)}/bln</em><span>${JAGA[k].d}</span><span class="${n<0?'rg':'ut2'}">Perkiraan pusat <b>${n<0?'':'+'}${rp(Math.round(n/5)*5)}</b> per bulan${cicilTeks(c)}</span></button>`}).join('')}</div>`}
let jgM='gym';
function halAmbil(i){const v=G.cab[i],K=KOTA[v.k],m=$('mbox'),y=$('modal').hidden?0:m.scrollTop;
 m.innerHTML=`<h2>Ambil alih ${K.n}</h2><p>${v.net<0?`Bulan lalu rugi ${rp(-v.net)}.`:`Bulan lalu untung ${rp(v.net)}.`} Kamu main langsung di sana, dan bisa pulang tiap akhir bulan.</p>${v.net<0?`<h3>Kenapa rugi</h3><ul class="cek sbb">${sebabRugi(v).map(t=>`<li>${t}</li>`).join('')}</ul>`:''}<h3>Siapa yang jaga pusat?</h3>${kartuJaga(jgM,'jg')}<button class="btn" id="brk">Berangkat ke ${K.n}</button><button class="btn alt" id="bt">Tidak jadi</button>`;
 $('modal').hidden=false;m.scrollTop=y;m.querySelectorAll('[data-jg]').forEach(b=>b.onclick=()=>{jgM=b.dataset.jg;snd('pok');halAmbil(i)});$('brk').onclick=()=>berangkat(i,jgM);$('bt').onclick=()=>{$('modal').hidden=true}}
// ---------- target dan kantor selama di cabang
function kartuTugas(){const H=G.pst,n=Math.min(2,H.menang||0),k=KOTA[G.loc].n;return`<div class="goal" style="margin:0 0 18px"><small>Tugasmu di ${k}</small><h3 style="display:flex;justify-content:space-between;gap:10px"><span>${H.beres?`${k} sudah selamat!`:'Untung 2 bulan berturut-turut'}</span><span style="flex:none">${H.beres?'Beres':n+'/2'}</span></h3><div class="bar"><i style="width:${H.beres?100:n*50}%"></i></div><p style="margin-top:8px;font-size:14px">${H.beres?'Sudah aman ditinggal. Manajernya mencatat semua yang kamu lakukan, termasuk jam makan siangmu.':'Tiap bulan kamu di sini, manajer cabang belajar SOP-mu. Hasilnya tetap terasa setelah kamu pulang.'}</p></div>`}
function kantorCab(){mode='shop';R=null;const v=cabKu(),H=G.pst,K=KOTA[G.loc],top=$('shop').querySelector('.body')?.scrollTop||0,c=COURT[v.jenis].c,lain=G.cab.filter(x=>x!==v);
 $('shop').innerHTML=`<div class="top"><div><small>Bulan ${G.month}, kamu memegang cabang</small><h2>Kantor ${K.n}</h2></div><b>${rp(G.cash)}</b></div><div class="body">${kartuTugas()}
 <h3>${K.n}, ${v.n} court</h3><div class="struk" style="margin:8px 0 16px">${[['Bulan lalu',v.umur?rp(v.net):'-'],['Court terisi',v.umur?Math.round(v.occ*100)+'%':'-'],['Member',Math.round(G.member)],...(jalan('academy')?[['Murid academy',Math.round(G.murid)]]:[]),['Pemain puas',Math.round(rataPuas())+'%'],['Porsi pengunjung',Math.round(pangsa().me*100)+'%']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 ${v.net<0?`<ul class="cek sbb">${sebabRugi(v).map(t=>`<li>${t}</li>`).join('')}</ul>`:''}${v.n<CFG.maxCourt?`<button class="btn alt" id="tcb" style="margin:4px 0 20px" ${G.cash<c?'disabled':''}>Tambah court ${rp(c)}</button>`:''}
 <h3>Pusat dijaga</h3>${H.bulan?`<p class="note">Bulan lalu pusat ${H.net<0?'rugi '+rp(-H.net):'untung '+rp(H.net)}, terisi ${Math.round(H.occL*100)}%, pemain puas ${H.puasL}%.</p>${H.curi?`<p class="us" style="margin:8px 0 12px!important">Kas pusat selisih ${rp(H.curi)}. ${TILEP[H.m]}</p>`:''}`:'<p class="note">Hasilnya masuk laporan akhir bulan. Penjaganya bisa diganti tiap bulan.</p>'}${kartuJaga(H.m,'jg')}
 ${lain.length?`<h3>Cabang lain</h3><div class="struk" style="margin:8px 0 16px">${lain.map(x=>`<div><span>${KOTA[x.k].n}</span><b>${x.buka?`buka ${x.buka} bln lagi`:x.umur?rp(x.net):'baru buka'}</b></div>`).join('')}</div>`:''}${kartuUtang()}<p class="note">Fasilitas, cabang baru, dan ganti nama diurus dari pusat.</p>
 </div><div class="foot"><div class="dua2" style="margin:0"><button class="btn alt" id="plg">Pulang</button><button class="btn" id="go">Susun rencana</button></div></div>`;
 show('shop');$('shop').querySelector('.body').scrollTop=top;hud();save();pasangUtang($('shop'));$('go').onclick=()=>{G.siap=[];rencana()};$('plg').onclick=pulang;
 $('shop').querySelectorAll('[data-jg]').forEach(b=>b.onclick=()=>{H.m=jgM=b.dataset.jg;snd('pok');kantorCab()});if($('tcb'))$('tcb').onclick=()=>{if(G.cash<c)return;G.cash-=c;v.n=++G.courts;v.fame=G.fame=Math.min(100,G.fame+5);snd('seru');kantorCab()}}
