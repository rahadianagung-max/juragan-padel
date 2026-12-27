// ---------- modal awal: selalu pas untuk biaya bangun dan 3 bulan operasi, jadi tidak ada sisa pinjaman yang menganggur
// Program ikut dihitung sebagai biaya operasi (PROGD, per court per bulan): ini klub olahraga, bukan kos-kosan
// D.sb: sumber sisa kebutuhan ('bank', 'inv', 'dua'). D.bank dan D.inv dihitung dari situ
const BLNKERJA=3,PROGD=20,MAKSP=10000,naik10=x=>Math.ceil(x/10-.001)*10;
const kerjaD=()=>{const g=Object.assign(fresh(),{asal:D.kota,loc:D.loc,jenis:D.jenis,courts:D.n,up:D.up});return sewaLahan(D.loc,D.n)+opsOf(g)+gajiOf(g)+PROGD*D.n},butuhD=()=>naik10(biaya()+BLNKERJA*kerjaD());
const sendiriD=()=>tabung()+(D.mobil?200:0),mertuaD=()=>D.mertua?Math.min(400,Math.max(0,butuhD()-sendiriD())):0,kurangD=()=>Math.max(0,butuhD()-sendiriD()-mertuaD());
function susunModal(){if(!D.sb)return;const k=kurangD(),b=D.sb==='bank'?Math.min(k,MAKSP):D.sb==='inv'?Math.max(0,k-MAKSP):naik10(k/2);D.bank=Math.min(b,k);D.inv=k-D.bank}
// ---------- investor bagi hasil bertingkat (waterfall): modalnya balik dulu, baru laba dibagi menurut hasil negosiasi
// NEGO: [porsi laba sebelum modalnya balik, sesudahnya] kalau investor menanggung hampir semua modal. Porsinya mengecil kalau modalnya cuma sebagian
const NEGO={bagi:{n:'Standar',p:[.8,.6]},cepat:{n:'Cepat balik',p:[.9,.4]}};
const porsiW=(t,inv,total)=>{const f=Math.min(1,inv/total/.75);return NEGO[t].p.map(x=>Math.max(.1,Math.round(x*f*20)/20))};
// simpanan lama (tanpa G.invW) tetap memakai perjanjian lamanya
const sisaW=g=>g.invW?Math.max(0,g.pinjam.inv-g.pinjam.bagi):0,balikW=g=>!!g.invW&&sisaW(g)<.05;
const persenInv=g=>g.invW?g.invW[balikW(g)?1:0]:bagiInv(g.inv);
function setorInv(g,op){if(g.invT!=='bagi'||!(op>0))return 0;if(!g.invW)return op*bagiInv(g.inv);const[a,b]=g.invW,s=sisaW(g);return op*a<=s?op*a:s+(op-s/a)*b}
// ---------- kesabaran investor. G.invR: berapa bulan beruntun tidak ada setoran. Setelah modalnya balik, beliau tidak bisa mengkudeta
const SABAR={tegur:3,kudeta:6};
function hitungInv(setor){if(!G.invW||G.invT!=='bagi'||sultanK())return;G.invR=setor>0?0:(G.invR||0)+1;if(setor>0)G.invJ=0}
const marahInv=()=>G.invW&&G.invT==='bagi'&&!balikW(G)&&!sultanK()?G.invR||0:0;
const sisaSabar=()=>SABAR.kudeta-marahInv();
function cekInv(){if(G.invC===G.month)return false;const n=marahInv();if(n<SABAR.tegur)return false;G.invC=G.month;if(n>=SABAR.kudeta)return kudetaInv();if(n!==SABAR.tegur||G.invJ)return false;G.invJ=1;ukur('investor',{aksi:'ditegur',bulan:G.month});snd('bad');
 ask('Om Investor minta ketemu',`"Sudah ${n} bulan saya tidak terima setoran. Saya buka laporanmu, isinya foto senja di court 1." Beliau tidak marah. Beliau cuma menaruh proposal dari orang yang mau membeli tempat ini.\n\nKalau ${SABAR.kudeta} bulan beruntun tanpa setoran, kamu diganti.`,[
  ['Tunjukkan rencana program bulan ini',()=>{G.invR=n-1;semuaPuas(1);return'Untuk pertama kalinya beliau mengangguk. "Nah, ini baru klub olahraga. Yang kemarin itu kos-kosan pakai kaca." Kamu dapat tambahan waktu sebulan. Sekarang programnya harus benar-benar jalan.'}],
  ['Ajak beliau main, biar jatuh cinta lagi (Rp5 jt)',()=>{money(-5);if(Math.random()<.5){G.invR=n-1;return'Beliau menang 6-4 dan pulang dengan senang. Kamu dapat tambahan waktu sebulan. Lawannya sudah kamu titipi pesan.'}return'Beliau kalah 6-0, lalu bertanya berapa biaya court ini per jam, berapa yang kosong, dan kenapa. Kesabarannya tidak bertambah.'}],
  ['Bilang pasar lagi lesu',()=>'"Lapangan sebelah penuh." Kalian berdua menoleh ke jendela. Memang penuh.']],{w:['Om Investor','Juragan'],s:['Setoran saya mana?','Lagi otw, Om']});return true}
function kudetaInv(){const s=sisaW(G);ukur('investor',{aksi:'kudeta',bulan:G.month});snd('bad');
 ask('Rapat pemegang saham',`Rapatnya di court-mu sendiri, dan kamu tidak diundang. Agendanya satu: mengganti kamu. ${marahInv()} bulan tanpa setoran, dan modal ${rp(s)} belum kembali.`,[
  ...(G.cash>=s?[[`Kembalikan sisa modalnya (${rp(s)})`,()=>{G.cash-=s;hud();G.pinjam.bagi=G.pinjam.inv;G.invR=0;return'Rapatnya bubar. Beliau tetap dapat bagi hasil, tapi kursi beliau pindah ke barisan penonton.'}]]:[]),
  ['Serahkan kuncinya',()=>{$('modal').hidden=true;paused=false;last=0;ukur('bangkrut',{bulan:G.month-1,level:pangkat()+1,sebab:'kudeta'});mode='report';R=null;bust(1);return null}]],{w:['Om Investor','Mas Udin'],s:['Yang setuju, angkat raket','Saya cuma menyapu, Pak']});return true}
// kartu di layar Rencana: berapa bulan lagi kesabarannya habis
function kartuInv(){const n=marahInv();return n<2?'':`<div class="kbr"><small>Investor</small><h3>${n} bulan tanpa setoran</h3><p>${sisaSabar()>1?`Kesabarannya tinggal ${sisaSabar()} bulan. Satu bulan untung saja sudah menghitung ulang dari nol.`:'Ini bulan terakhir. Kalau rugi lagi, kamu dikudeta.'}</p></div>`}
// bangkrut disimpan sebagai bangkrut: memuat ulang halaman membuka kartunya lagi, bukan mengulang bulannya
function bukaHabis(){R=null;mode='report';hud();tawarAkhirK()||bust()}
// ---------- halaman modal
function modalPage(){siapD();D.modal=1;susunModal();mode='plan';snap(modalPage);
 const src=(on,n,v,d,x='')=>`<div class="src ${on?'on':''}"><b>${n}</b><em>${v}</em><span>${d}</span>${x}</div>`,mini=(k,o,cur)=>`<div class="mini">${o.map(([v,l])=>`<button data-k="${k}" data-v="${v}" class="${String(cur)===String(v)?'on':''}" aria-pressed="${String(cur)===String(v)}">${l}</button>`).join('')}</div>`;
 const g=asG(),b=biaya(),butuh=butuhD(),kj=butuh-b,ada=dana(),kurang=butuh-ada,cukup=kurang<.05,utang=kurangD(),harga=Math.round(fairOf(g)/10)*10,be=impas(g,harga),ris=be<.4?(mewahOf(D.n,D.jenis,D.up)?'Menantang di awal':'Aman'):be<.6?'Menantang':be<.8?'Nekat':be<1?'Cari penyakit':'Penuh pun tekor',W=D.inv&&NEGO[D.t]?porsiW(D.t,D.inv,ada):null,ps=x=>Math.round(x*100)+'%';
 const kartuB=D.bank?src(1,`Bank ${rp(D.bank)}`,`cicil ${rp(bankBln(g))}/bln`,`Bunga 1% per bulan dari sisa utang, ${tenorB(D.bank)} bulan. Dibayar terus, untung atau rugi.${D.bank>2500?' Jaminannya rumah. Penghuninya belum diberi tahu.':''}`):'';
 const kartuI=D.inv?src(1,`Investor ${rp(D.inv)}`,W?`${ps(W[0])} laba`:`bayar ${rp(invBln(g))}/bln`,W?`Modalnya balik dulu: ${ps(W[0])} laba buat investor, ${ps(1-W[0])} buatmu. Setelah ${rp(D.inv)} kembali, jadi ${ps(W[1])} banding ${ps(1-W[1])}. Kalau rugi kamu tidak setor, tapi ${SABAR.kudeta} bulan beruntun tanpa setoran, kamu dikudeta.`:`Janji manis: balik 1,5x dalam ${tenorI(D.inv)} bulan, untung atau rugi.`,`<span style="margin-top:8px;font-weight:700;color:var(--ink)">Negosiasi</span>`+mini('t',[['bagi',NEGO.bagi.n],['cepat',NEGO.cepat.n],['janji','Janji 1,5x']],D.t)):'';
 $('plan').innerHTML=`<div class="top"><div><small>Langkah 2 dari 3</small><h2>Kumpulkan uangnya</h2></div></div><div class="body">
 <div class="goal" style="margin:0 0 16px"><small>${(D.merek||'').trim()||'Tanpa nama'}: ${D.n} court ${COURT[D.jenis].n}, ${LOC[D.loc].n} ${KOTA[D.kota].n}</small><h3 style="display:flex;justify-content:space-between;gap:10px"><span>Butuh ${rp(butuh)}</span><span style="flex:none;color:${cukup?'#5fe39a':'#ff9b8f'}">${cukup?'Cukup':'Kurang '+rp(kurang)}</span></h3><div class="bar"><i style="width:${lim(ada/butuh*100,0,100)}%;background:${cukup?'#2fbf78':'var(--yel)'}"></i></div><p style="margin:10px 0 0;font-size:14px;line-height:1.4">Bangun ${rp(b)}, ditambah modal kerja ${rp(kj)} untuk ${BLNKERJA} bulan sewa, staf, listrik, dan program. Setelah itu, lapangannya harus hidup sendiri.</p></div>
 ${infoMewah()}<h3>Uang sendiri</h3><div class="pk">
 ${src(1,'Tabungan',rp(tabung()),'Hasil bertahun-tahun nggak ngopi.')}
 ${src(D.mobil,'Jual mobil','+Rp200 jt','Tanpa cicilan. Survei lokasi naik ojol.',mini('mobil',[[0,'Jangan'],[1,'Jual']],D.mobil))}
 ${src(D.mertua,'Pinjam mertua',D.mertua?'+'+rp(mertuaD()):'maks. Rp400 jt','Cicil Rp10 jt/bulan, tanpa bunga. Bunganya berupa pertanyaan.',mini('mertua',[[0,'Jangan'],[1,'Pinjam']],D.mertua))}
 </div>${utang>0?`<h3>Sisanya ${rp(utang)}, dari siapa?</h3><p class="note">Pinjamannya pas sesuai kebutuhan. Tidak ada yang mau membiayai uang menganggur.</p><div class="pk h3">${[['bank','Bank','Cicilan tetap'],['inv','Investor','Bagi laba'],['dua','Separuh','Dua-duanya']].map(([k,n,d])=>`<button data-k="sb" data-v="${k}" class="${D.sb===k?'on':''}" aria-pressed="${D.sb===k}"><b>${n}</b><em>${d}</em></button>`).join('')}</div><div class="pk">${kartuB}${kartuI}</div>${D.sb!=='dua'&&D.bank&&D.inv&&utang>MAKSP?`<p class="note">Satu sumber paling banyak ${rp(MAKSP)}, jadi sisanya dari yang lain.</p>`:''}`:'<p class="note">Uangmu sendiri sudah cukup. Tidak perlu pinjam siapa-siapa.</p>'}
 </div><div class="foot"><div class="sum"><div>Terkumpul<b>${rp(ada)}</b></div><div>${cukup?'Modal kerja':'Kurang'}<b class="${cukup?'':'bad'}">${rp(cukup?ada-b:kurang)}</b></div><div style="grid-column:1/-1">${cukup?`${cicil(g)>=1?`Cicilan ${rp(cicil(g))}/bln. `:''}Court harus terisi <b style="display:inline" class="${be>=.6?'bad':''}">${Math.round(be*100)}%</b> (${ris})`:'Pilih dulu sisanya dari bank, investor, atau separuh-separuh.'}</div></div>
 <div style="display:grid;grid-template-columns:auto 1fr;gap:10px"><button class="btn alt" id="bk" style="margin:0;padding-left:16px;padding-right:16px">Ubah bangunan</button><button class="btn" id="ok2" style="margin:0" ${cukup?'':'disabled'}>${cukup?'Bangun!':'Uang kurang'}</button></div></div>`;
 keep('plan');
 $('plan').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const v=b.dataset.v;D[b.dataset.k]=isNaN(v)?v:+v;modalPage()});$('bk').onclick=()=>buildPage();
 $('ok2').onclick=()=>{if(!cukup)return;const o=G;G=asG();G.runs=o.runs;G.sound=o.sound;G.dseen=o.dseen;G.kbr=o.kbr;G.lg=o.lg;G.courtAwal=D.n;G.mewah=mewahOf(D.n,D.jenis,D.up);G.up={...D.up};G.atap=D.atap;G.izin=D.izin;G.cash=ada-b;G.modal=ada;G.bangun=Math.round(b);G.bep=0;G.invW=W;if(W)G.invT='bagi';G.pinjam={bank:D.bank,mertua:G.mertua,inv:D.inv,t:W?'bagi':D.t,bunga:0,bagi:0,sejak:1};G.price=harga;G.month=1;isiArea();save();ukur('mulai',{kota:D.kota,court:D.n,tamu:AKUN.st==='masuk'?0:1,sumber:D.inv?D.bank?'dua':'inv_'+D.t:D.bank?'bank':'sendiri'});catatMain();proyek()}}
