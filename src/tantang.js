// ---------- Tantang Lapangan Sebelah: adu tiga pasangan (putra, putri, fixmix) dengan taruhan kas
// Dua macam lawan. Pesaing di area (G.rival): dimainkan di tengah bulan, dihitung di src/laga.js, dan bisa sampai bangkrut. Juragan lain: strategi dipilih dan dikirim ke server saat menantang,
// lawannya punya 6 jam untuk menjawab (fungsi jp_tantang, trekkrgit: supabase/migrations/34_juragan_tantang.sql). Pemain andalan: src/andalan.js. Peluang di peluangT harus sama dengan jp_tantang_adu.
// Jadwal, pertanyaan strategi di tengah bulan, dan hasil di Laporan: src/laga.js. Uang hanya ada di game. G.lg.t = buku taruhan {id: yang sudah dibayar, 0 = sudah beres}, jadi tidak pernah tercatat dua kali.
const LG={d:null,at:0,v:'',t:null,p:null,l:null,h:null,jam:0,sbk:0,gagal:'',ket:''};
const KAT=['Putra','Putri','Fixmix'],PROGT=['regular','academy','papan'],NPROG=['Liga mingguan','Academy','Leaderboard'];
const TKL={lob:'Banyakin lob',depan:'Main di depan',sabar:'Main sabar',kencang:'Main kencang'},kcl=k=>TKL[k].toLowerCase();
const MENANGI={lob:'depan',depan:'sabar',sabar:'kencang',kencang:'lob'},penangkal=t=>Object.keys(MENANGI).find(k=>MENANGI[k]===t);
const TARUH=[['Santai',1],['Serius',3],['Habis-habisan',6]],BIAYALG=[5,10,20,40,60],dasarT=()=>BIAYALG[lim(lvl(),1,5)-1]; // juta, ikut level supaya tetap terasa
const HDL={juara:[10,6,3],kas:1.2,maks:3}; // juara: kelipatan taruhan dasar. kas: isi satu hp pesaing, dalam taruhan dasar
const bukuLg=()=>{const g=G.lg=G.lg&&typeof G.lg==='object'?G.lg:{};if(!g.t){g.t={};g.l=0;g.i=0;
 // liga lama: biaya yang masih tertahan dikembalikan
 for(const k in g.b||{})if(g.b[k]>0)G.cash+=g.b[k];delete g.b}return g};
const sisaLg=d=>{d=Math.max(0,d);const j=Math.floor(d/3600),m=Math.floor(d%3600/60);return j?`${j} jam${m?` ${m} menit`:''}`:m?`${m} menit`:'kurang dari semenit'};
const lagaT=()=>LG.d?LG.d.laga:[],masukT=()=>lagaT().filter(l=>l.status==='tunggu'&&!l.aku),keluarT=()=>lagaT().filter(l=>l.status==='tunggu'&&l.aku),usaiT=l=>l.status==='selesai'&&l.lw,baruT=()=>lagaT().filter(l=>usaiT(l)&&bukuLg().t[l.id]!==0);

// ---- tim. Namanya karangan. Program menguatkan pasangannya masing-masing
const NPA=['Bayu','Reza','Tomi','Yoga','Fajar','Galih','Hendra','Ivan','Niko','Oki','Rio','Surya','Dito','Adit'],NPI=['Rani','Dewi','Maya','Putri','Lia','Nina','Sari','Tari','Wulan','Gita','Mega','Intan','Citra','Yuni'],JRS=Object.keys(TKL);
const hashT=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;h^=h>>>15;return Math.imul(h,2246822507)>>>0},urutT=(L,s)=>[...L].sort((a,b)=>hashT(s+a)-hashT(s+b));
const namaTim=s=>{const a=urutT(NPA,s),i=urutT(NPI,s);return[a[0]+'/'+a[1],i[0]+'/'+i[1],a[2]+'/'+i[2]]};
function timKu(){const g=bukuLg(),H=G.pst||G,p=H.progB||{},s=50+(p.youth?4:0)+Math.round(lim(G.pst?+G.pst.loyal||0:loyalG(),0,1)*6);if(!g.tim)g.tim=namaTim('kita'+Math.random()).map(n=>({nama:n,jago:one(JRS)}));
 return g.tim.map((x,i)=>{const a=andalan(i);return{...x,nama:a?namaPA(x.nama,a.n,i):x.nama,pl:a?a.n:'',kuat:s+((i===2?G.papan:p[PROGT[i]])?10:0)+(a?tambahA(a.e):0)}})}
function timR(v){const s=lim(Math.round(50+(v.q-.7)*14),47,64)+(v.mega?6:0);return namaTim(v.n).map((n,i)=>({nama:n,kuat:s+hashT(v.n+i)%9-4,jago:JRS[hashT(v.n+'j'+i)%4]}))}
const rataT=t=>Math.round(t.reduce((a,x)=>a+x.kuat,0)/3);
const kasR=v=>v.mega?1e9:Math.max(1,Math.round(v.hp*dasarT()*HDL.kas)),areaT=()=>G.pst||G.month<2?[]:G.rival.filter(v=>!v.tutup);

// ---- undian satu partai: strategi paling menentukan, lalu kekuatan, lalu jurus andalan
const peluangT=(a,b,s,t)=>lim(1/(1+Math.exp(-((a.kuat-b.kuat)*.5+(MENANGI[s]===t?18:MENANGI[t]===s?-18:0)+(a.jago===s?5:0)-(b.jago===t?5:0))/14)),.07,.93);

// ---- taruhan lawan juragan lain, sekali per laga. Yang sudah selesai ditahan di G.lg.s sampai Laporan (usaiTg). Saat memegang cabang ditahan juga supaya masuknya ke klub pusat
function bukukanLg(d){if(G.pst||!G.month)return null;const b=bukuLg().t,h={u:0,f:0,p:0,y:0,balik:0,juara:0,tolak:''},ada={};let ubah=0;
 for(const l of d.laga){const k=l.id,t=+l.taruhan;ada[k]=1;if(b[k]===0)continue;if(l.status==='tunggu'){if(l.aku&&b[k]==null){b[k]=t;G.cash-=t;ubah=1}continue}if(l.status==='selesai')continue;
  const p=b[k]||0;b[k]=0;ubah=1;if(p){G.cash+=p;h.balik+=p}if(l.status==='tolak'){h.f+=l.aku?1:-1;if(l.aku&&l.lw)h.tolak=l.lw.nama}}
 if(d.juara){const k='p'+d.juara.pekan;ada[k]=1;if(b[k]==null){const u=dasarT()*HDL.juara[d.juara.no-1];b[k]=0;money(u);h.u+=u;h.f+=9-2*d.juara.no;h.p+=3;h.juara=d.juara.no;ubah=1}}
 for(const k in b)if(!ada[k]&&!(G.lg.s||{})[k])delete b[k];if(h.f)nama(h.f);if(h.p)semuaPuas(h.p);if(ubah){save();hud()}return h.balik||h.juara||h.f?h:null}
const tdT=(n,f=x=>x)=>(n<0?'-':'+')+f(Math.abs(n));
const efekT=h=>[h.u&&`kas ${tdT(h.u,rp)}`,h.f&&`nama klub ${tdT(h.f)}`,h.p&&`kepuasan pemain +${h.p}`,h.y&&`loyalitas member +${Math.round(h.y*100)}%`].filter(Boolean).join(', ');
function kabarH(h){if(!h)return'';const x=efekT(h);
 return`<p class="us lg-u" role="status">${h.juara?`<b>Peringkat ${h.juara} pekan lalu!</b> `:''}${h.tolak?`<b>${amanH(h.tolak)} menolak tantanganmu.</b> `:''}${x?x[0].toUpperCase()+x.slice(1)+'.':''}${h.balik?` Taruhan ${rp(h.balik)} kembali.`:''}</p>`}

// ---- tanda hadir dari server (on): 2 sedang online, 1 main dalam sejam terakhir. Yang online sudah didahulukan di daftar dari server
const tandaOn=n=>n===2?' <i class="onl">Online</i>':n===1?' <i class="onl br">Baru main</i>':'';
const onlineT=()=>LG.d&&LG.d.boleh&&LG.d.sisa&&!G.pst?LG.d.calon.filter(c=>c.on===2&&!c.halang):[];

// ---- baris di tab Tanding dan kartu di tab Program
function posLg(){const m=masukT().length,k=keluarT().length;return m?m>1?`${m} juragan menantangmu!`:'Kamu ditantang! Jawab sekarang':jadT()?`Laga bulan ini lawan ${jadT().n}`:baruT().length?'Hasilnya keluar di Laporan':k?'Menunggu jawaban lawan':onlineT().length?`${onlineT().length} juragan sedang online`:G.pst?'Kembali ke pusat dulu untuk menantang':'Rebut kas mereka, sampai bangkrut'}

const isiKartuT=()=>{const m=masukT()[0],u=baruT()[0];return m?`<button class="lg-l" data-liga><span><b>${amanH(m.lw.nama)} menantangmu!</b>Taruhan ${rp(+m.taruhan)}, sisa ${sisaLg(m.batas)}</span><em>Jawab</em></button>`:kartuJ('<button data-liga>Ubah</button>')||(u&&!G.pst?`<div class="lg-l"><span><b>Laga lawan ${amanH(u.lw.nama)} sudah selesai</b>Hasilnya keluar di Laporan akhir bulan ini</span></div>`:kartuN(keluarT()[0]))};
const kartuN=l=>l?`<div class="lg-l"><span><b>Menunggu ${amanH(l.lw.nama)} menjawab${tandaOn(l.lw.on)}</b>Laganya belum main. Sisa waktu mereka ${sisaLg(l.batas)}</span></div>`:'';

const terimaLg=d=>{LG.d=d;LG.at=Date.now();LG.gagal='';const g=bukuLg(),b=g.t;let br=0;g.s=g.s||{};for(const l of d.laga)if(usaiT(l)&&b[l.id]!==0&&!g.s[l.id]&&G.month){g.s[l.id]=l;br=1;if(b[l.id]==null&&!l.wo&&!G.pst){b[l.id]=+l.taruhan;G.cash-=l.taruhan;hud()}}g.i=d.laga.some(l=>l.status==='tunggu')?1:0;if(d.tim)g.tim=d.tim.map(x=>({nama:x.asli||x.nama,jago:x.jago}));if(br)save();return d};
// tengok diam-diam: semenit sekali kalau ada tantangan jalan, selain itu satu setengah menit, supaya yang sedang online cepat tahu dirinya ditantang
async function intipLg(){if(!WAJIB||G.month<2||AKUN.st!=='masuk'||AKUN.pilih||Date.now()-LG.at<(bukuLg().i?6e4:9e4))return;LG.at=Date.now();
 try{const d=await rpcJ('jp_tantang',{});if($('lgM'))return;const ada=bukuLg().s||{},lama=new Set(Object.keys(ada));terimaLg(d);const l=Object.values(bukuLg().s).find(l=>l.aku&&!lama.has(String(l.id)));if(l&&mode==='play')say(l.wo?`${l.lw.nama} tidak menjawab dalam 6 jam. Lihat di Laporan.`:`${l.lw.nama} sudah menjawab! Laganya langsung main, hasilnya di Laporan.`);if($('lgP'))$('lgP').textContent=posLg();if($('lgR'))$('lgR').innerHTML=isiKartuT();segarTitik()}catch(e){}}

// ---- layar utama: tantangan masuk, pilih lawan, klasemen
const barisT=(k,n,s,b,mati)=>`<li><div><strong>${n}</strong><small>${s}</small></div><button ${k}${mati?' disabled':''}>${b}</button></li>`;
const HALANG={jalan:'Berjalan',besok:'Besok lagi',sibuk:'Lagi sibuk'};
function daftarArea(){if(G.pst)return'<p class="note">Selesaikan dulu urusan di cabang untuk menantang lapangan lain.</p>';const s=!!jadT(),L=areaT().map(v=>[v,G.rival.indexOf(v)]).sort((a,b)=>kasR(a[0])-kasR(b[0])),
 b=([v,i])=>barisT(`data-tr="${i}"`,v.n,`${v.mega?'Kas tidak terbatas':'Kas sekitar '+rp(kasR(v))}, kekuatan ${rataT(timR(v))}`,'Tantang',s);
 return`<h3 class="lg-t">Pesaing di areamu</h3><p class="note">${s?'Satu laga tiap bulan. Batalkan dulu kalau mau ganti lawan.':'Satu laga tiap bulan. Habiskan kasnya, tempatnya tutup.'}${bukuLg().k?` Sudah kamu bangkrutkan: ${bukuLg().k}.`:''}</p><ul class="tt-l">${L.slice(0,3).map(b).join('')}</ul>${L.length>3?`<details class="rvl"><summary>${L.length-3} lapangan lain</summary><ul class="tt-l">${L.slice(3).map(b).join('')}</ul></details>`:''}`}
function daftarOrang(){const d=LG.d;if(LG.gagal)return`<h3 class="lg-t">Juragan lain</h3><p class="note" id="lgW">${LG.gagal==='keluar'?'Kamu keluar dari akun. Masuk lagi untuk menantang pemain lain.':'Belum tersambung. Menantang pemain lain butuh internet.'}</p><button class="btn alt" id="lgU">${LG.gagal==='keluar'?'Masuk':'Coba lagi'}</button>`;
 if(!d)return'<h3 class="lg-t">Juragan lain</h3><p class="note" id="lgW">Mencari juragan yang sedang aktif...</p>';if(!d.boleh)return'<h3 class="lg-t">Juragan lain</h3><p class="note">Supaya bisa menantang dan ditantang, isi nama juragan dan tampilkan lapanganmu di Klasemen Juragan.</p>';
 const b=c=>barisT(`data-to="${amanH(c.kode)}"`,amanH(c.nama)+tandaOn(c.on),`${jurH(c)}, level ${+c.level}, kekuatan ${rataT(c.tim)}`,HALANG[c.halang]||'Tantang',c.halang||!d.sisa||G.pst);
 return`<h3 class="lg-t">Juragan lain</h3><p class="note">${d.sisa?`${onlineT().length?'Pemain sungguhan. Yang bertanda Online bisa langsung menjawab, yang lain paling lama 6 jam.':'Pemain sungguhan yang peringkatnya dekat denganmu. Laganya main setelah mereka menjawab, paling lama 6 jam.'} Sisa ${+d.sisa} tantangan hari ini.`:'Jatah 3 tantangan hari ini habis. Besok buka lagi.'}</p>${d.calon.length?`<ul class="tt-l">${d.calon.slice(0,4).map(b).join('')}</ul>${d.calon.length>4?`<details class="rvl"><summary>${d.calon.length-4} juragan lain</summary><ul class="tt-l">${d.calon.slice(4).map(b).join('')}</ul></details>`:''}`:'<p class="note">Belum ada juragan lain yang aktif pekan ini.</p>'}`}
const tabelLg=T=>T.length?`<ol class="kll">${T.map(k=>`<li class="${k.aku?'aku':''}"><b>${+k.no}</b><div><strong>${amanH(k.nama)}</strong><small>${k.juragan?`<b>${jurH(k)}</b>, `:''}${+k.uang?`kas ${tdT(+k.uang,rp)}`:'kas tetap'}</small></div><em>${+k.poin} poin</em></li>`).join('')}</ol>`:'<p class="note">Belum ada yang bertanding pekan ini. Poin pertama masih gratis diperebutkan.</p>';
const rinciTim=()=>{const T=timKu(),H=G.pst||G,p=H.progB||{};return`<details class="rvl lg-k"><summary>Kenapa timmu ${rataT(T)} dari 75</summary><ul class="cek">${T.map((x,i)=>{const a=i===2?G.papan:p[PROGT[i]];return`<li class="${a?'ya':''}">${KAT[i]} ${amanH(x.nama)}: ${x.kuat}. ${a?`${NPROG[i]} jalan, +10`:`${NPROG[i]} belum jalan, bisa +10`}</li>`}).join('')}<li class="${p.youth?'ya':''}">Youth Academy: +4 untuk semua</li><li class="${loyalG()>.5?'ya':''}">Member yang betah: sampai +6 untuk semua</li><li class="${T.some(x=>x.pl)?'ya':''}">Pemain andalan dari leaderboard: +1 sampai +5 untuk pasangannya</li></ul><p>Semua mulai dari 50. Uang dan jumlah court tidak menambah kekuatan.</p></details>`};
const ATLG='<details class="rvl lg-k"><summary>Cara main</summary><ul class="lg-j"><li><b>Lawan pesaing di area</b> Pilih lawan dan taruhannya sebelum buka bulan, satu laga tiap bulan. Strateginya ditanya selagi kamu mengurus court.</li><li><b>Lawan juragan lain</b> Pilih strategi, lalu kirim. Laganya baru main setelah mereka menjawab.</li><li><b>Hasilnya di Laporan</b> Semua skor dibuka di akhir bulan.</li><li><b>Menang dua partai</b> Taruhannya milikmu.</li><li><b>Satu strategi tiap pasangan</b> Lob mengalahkan main di depan, main di depan mengalahkan main sabar, main sabar mengalahkan main kencang, main kencang mengalahkan lob.</li><li><b>Baca jurusnya</b> Tiap pasangan lebih jago dengan satu strategi. Lawanmu juga bisa melihat punyamu.</li><li><b>Pilih pemain andalan</b> Ambil dari Trekkr Leaderboard di lapanganmu. Peringkatnya ikut naik kalau menang, turun kalau kalah.</li><li><b>Batas 6 jam lawan pemain</b> Tidak menjawab berarti kalah WO: nama klub turun, kas aman. Jam 23.00 sampai 07.00 WIB tidak dihitung.</li><li><b>Klasemen pekanan</b> Menang 3 poin, kalah tapi main 1, menang WO 1. Tiga teratas dapat hadiah kas tiap Senin.</li></ul></details>';
function utamaT(){const d=LG.d,M=masukT(),K=keluarT(),U=lagaT().filter(usaiT).slice(0,3);
 return`<h2>Tantang Lapangan Sebelah</h2>${LG.ket?`<p class="us lg-u" role="status">${LG.ket}</p>`:''}${kabarH(LG.h)}
 ${M.map(l=>{const c=G.cash<l.taruhan;return`<div class="lg-h main"><small>Jawab dalam ${sisaLg(l.batas)}</small><h3>${amanH(l.lw.nama)} menantangmu!</h3><p>${l.lw.juragan?jurH(l.lw)+' b':'B'}ertaruh ${rp(+l.taruhan)}. Kekuatan tim mereka ${rataT(l.lw.tim)}, timmu ${rataT(l.tim)}.</p><button class="btn" data-tj="${+l.id}"${c?' disabled':''}>${c?`Kasmu kurang dari ${rp(+l.taruhan)}`:'Susun jawaban'}</button><button class="ak-x" data-tx="${+l.id}">Tolak, nama klub -1</button></div>`}).join('')}
 ${K.map(l=>`<div class="lg-l"><span><b>Menunggu ${amanH(l.lw.nama)}${tandaOn(l.lw.on)}</b>Laganya belum main. Taruhan ${rp(+l.taruhan)}, sisa ${sisaLg(l.batas)}</span><button data-tb="${+l.id}">Tarik</button></div>`).join('')}
 ${!M.length&&!K.length&&!U.length&&!jadT()?'<p>Pilih lawan dan taruhannya di sini. Lawan pesaing di area, strateginya ditanya di tengah bulan. Lawan juragan lain, tunggu mereka menjawab. Semua hasilnya keluar di Laporan.</p>':''}
 ${kartuJ('<button data-tz>Batalkan</button>')}${barisBN()}${barisA()}${onlineT().length?daftarOrang()+daftarArea():daftarArea()+daftarOrang()}
 ${U.length?`<h3 class="lg-t">Tantangan terakhir</h3><ul class="tt-l">${U.map(l=>bukuLg().t[l.id]!==0?`<li><div><strong>Lawan ${amanH(l.lw.nama)} sudah selesai</strong><small>Hasilnya keluar di Laporan ${G.pst?'setelah kamu kembali ke pusat':'akhir bulan'}</small></div></li>`:barisT(`data-tu="${+l.id}"`,`${l.menang?'Menang':'Kalah'}${l.wo?' WO':' '+skorT(l)} lawan ${amanH(l.lw.nama)}`,l.wo?'Taruhan tidak berpindah':`Kas ${tdT(l.menang?+l.taruhan:-l.taruhan,rp)}`,'Ulasan')).join('')}</ul>`:''}
 ${d&&d.boleh?`<h3 class="lg-t">Klasemen pekan ini</h3>${baruT().length?'<p class="note">Dibuka lagi setelah hasil lagamu keluar di Laporan.</p>':tabelLg(d.tabel)}`:''}${ATLG}${rinciTim()}
 <p class="note">Taruhannya hanya uang di dalam game. Yang terlihat pemain lain: nama juragan, nama lapangan, level, kekuatan dan jurus andalan tim, tanda kalau kamu sedang atau baru saja main, strategi setelah laga selesai, dan hasilnya. Nama pasangan dan pemain andalannya karangan. <a href="https://trekkr.online/privacy" target="_blank" rel="noopener">Kebijakan Privasi</a></p>`}

// ---- layar strategi
const sasaranT=()=>{const t=LG.t;return t.v?{nama:t.v.n,sub:t.v.d,tim:timR(t.v),aku:timKu(),dasar:dasarT(),kas:kasR(t.v)}:t.c?{nama:amanH(t.c.nama),sub:jurH(t.c),tim:t.c.tim,aku:timKu(),dasar:+t.c.dasar,kas:1e9,on:1,ada:t.c.on}:{nama:amanH(t.l.lw.nama),sub:jurH(t.l.lw),tim:t.l.lw.tim,aku:t.l.tim,tetap:+t.l.taruhan}};
const taruhT=(s,i)=>s.tetap||Math.min(s.dasar*TARUH[i][1],s.kas);
function aturT(){const s=sasaranT(),p=LG.p,pil=s.tetap||s.on,isi=!pil||p.a.every(Boolean),siap=isi&&(s.tetap||p.t!=null),u=siap?taruhT(s,p.t):0,kas=s.tetap?G.cash:kasTg(),kurang=siap&&kas<u;
 return`<h2>Lawan ${s.nama}${tandaOn(s.ada)}</h2><p>${[s.sub&&s.sub.replace(/\.$/,''),s.tetap?`taruhan ${rp(s.tetap)}`:''].filter(Boolean).join(', ')}. ${s.tetap?'Pilih satu strategi tiap pasangan.':s.on?'Pilih strategi dan taruhannya, lalu kirim. Laganya baru main setelah mereka menjawab, paling lama 6 jam.':'Baca dulu kebiasaan mereka. Strateginya ditanya di tengah bulan.'}</p>${!s.tetap&&papanJalan()?`<button class="lg-l" data-pa="atur"><span><b>Pemain andalan</b>${s.aku.filter(x=>x.pl).map(x=>x.pl).join(', ')||'Belum dipilih'}</span><em>${s.aku.some(x=>x.pl)?'Ganti':'Pilih'}</em></button>`:''}
 ${KAT.map((k,i)=>`<section class="tt-p"><h3>${k}</h3><div class="tt-v"><div><small>Timmu</small><b>${amanH(s.aku[i].nama).replace('/','/<wbr>')}</b><span>Kekuatan ${+s.aku[i].kuat}<br>Jurus: ${kcl(s.aku[i].jago)}</span></div><div><small>Mereka</small><b>${amanH(s.tim[i].nama).replace('/','/<wbr>')}</b><span>Kekuatan ${+s.tim[i].kuat}<br>Jurus: ${kcl(s.tim[i].jago)}</span></div></div>
 ${!pil?'':`<div class="lg-o tt-o" role="group" aria-label="Strategi ${k}">${JRS.map(j=>`<button data-ts="${i},${j}" class="${p.a[i]===j?'on':''}" aria-pressed="${p.a[i]===j}"><b>${TKL[j]}</b><small>unggul atas ${kcl(MENANGI[j]).replace('banyakin ','').replace('main ','')}</small></button>`).join('')}</div>`}</section>`).join('')}
 ${s.tetap?'':`<h3 class="lg-t">Berapa taruhannya?</h3><div class="lg-o">${TARUH.map(([n],i)=>{const x=taruhT(s,i),habis=x>=s.kas;return i&&taruhT(s,i-1)>=s.kas?'':`<button data-tt="${i}" class="${p.t===i?'on':''}" aria-pressed="${p.t===i}"${kas<x?' disabled':''}><b>${rp(x)}</b><small>${habis?'Semua kas mereka':n}</small></button>`}).join('')}</div>`}
 <button class="btn" id="lgS"${siap&&!kurang?'':' disabled'}>${!siap?!isi?'Lengkapi strategi tiga pasangan':'Pilih taruhannya':kurang?`Kasmu kurang dari ${rp(u)}`:s.tetap?`Terima tantangan, ${rp(u)}`:s.on?`Kirim tantangan, ${rp(u)}`:`Jadwalkan laga, ${rp(u)}`}</button><button class="ak-x" id="lgK">Kembali</button>`}

// ---- ulasan sesudah tanding. hasil: [[menang?, skor dari sisi pemenang]]
const skorT=l=>{const a=l.hasil.filter(x=>x[0]).length;return`${a}-${3-a}`};
const balikS=(s,w)=>(w?s:s.split(', ').map(y=>y.split('-').reverse().join('-')).join(', ')).split(', ').map(y=>`<i>${y}</i>`).join(', ');
// [pasanganmu yang unggul, mereka yang unggul]
const SEBABT={lob:[['Lob pasanganmu terus melewati kepala mereka. Yang di depan sibuk lari mundur.','Mereka maju ke net, bolanya lewat di atas. Begitu terus sampai selesai.'],['Lob mereka terus melewati kepala pasanganmu. Yang di depan sibuk lari mundur.','Pasanganmu maju ke net, bolanya lewat di atas. Begitu terus sampai selesai.']],
 depan:[['Bola sabar mereka dipotong di net sebelum sempat jadi reli.','Mereka menunggu bola enak, pasanganmu sudah berdiri di depan dan mengambil semuanya.'],['Bola sabar pasanganmu dipotong di net sebelum sempat jadi reli.','Pasanganmu menunggu bola enak, mereka sudah berdiri di depan dan mengambil semuanya.']],
 sabar:[['Semua bola kencang mereka memantul di kaca dan dibalikin pelan. Mereka error sendiri.','Mereka memukul makin keras, pasanganmu makin santai. Yang capek duluan mereka.'],['Semua bola kencang pasanganmu memantul di kaca dan dibalikin pelan. Akhirnya error sendiri.','Pasanganmu memukul makin keras, mereka makin santai. Yang capek duluan kamu.']],
 kencang:[['Lob mereka tanggung, langsung dismes sampai keluar lapangan.','Tiap lob mereka turun, pasanganmu sudah menunggu dengan raket di atas.'],['Lob pasanganmu tanggung, langsung dismes sampai keluar lapangan.','Tiap lob pasanganmu turun, mereka sudah menunggu dengan raket di atas.']]};
function ulasT(l,i){const s=l.atur[i],t=l.lw.atur[i],w=l.hasil[i][0],g=l.tim[i].kuat-l.lw.tim[i].kuat,n=hashT(l.hasil[i][1]+s+t+i)%2,jl=l.lw.tim[i].jago===t;
 if(MENANGI[s]===t)return w?SEBABT[s][0][n]:`Strategimu sudah tepat. ${g<=-6?'Merekanya memang lebih kuat.':'Bola pentingnya saja yang jatuh di sisi mereka.'}`;
 if(MENANGI[t]===s)return(w?`Strategimu terbaca, tapi ${g>=6?'pasanganmu lebih kuat.':'pasanganmu menang di poin-poin penting. Jangan diulang.'}`:SEBABT[t][1][n]+` Penangkalnya ${kcl(penangkal(t))}.`)+(!w&&jl?' Padahal itu jurus andalan mereka.':'');
 return`${s===t?`Dua-duanya ${kcl(s)}.`:'Strateginya sama-sama tidak menangkal.'} ${Math.abs(g)>=6?w===(g>0)?'Yang lebih kuat yang menang.':'Yang lebih lemah malah yang menang.':w?'Pasanganmu menang di bola-bola terakhir.':'Pasanganmu kalah di bola-bola terakhir.'}${w?'':` Lain kali lawan dengan ${kcl(penangkal(t))}.`}`}
function coachT(l){const tp=l.atur.filter((s,i)=>MENANGI[s]===l.lw.atur[i]).length,bc=l.atur.filter((s,i)=>MENANGI[l.lw.atur[i]]===s).length,jg=l.lw.atur.filter((t,i)=>t===l.lw.tim[i].jago).length,x=[],H=G.pst||G,p=H.progB||{},T=[0,1,2].filter(i=>!l.hasil[i][0]&&!(i===2?G.papan:p[PROGT[i]]));
 x.push(tp===3?'Tiga strategi tepat semua. Coach minta naik gaji.':tp>bc?`${tp} strategimu tepat, ${bc?bc+' terbaca':'tidak ada yang terbaca'}. Persiapannya kelihatan.`:bc>tp?`${bc} strategimu terbaca lawan. Coach curiga ada yang bocor di grup WA.`:tp?'Saling menebak, sama kuat.':'Tidak ada strategi yang benar-benar menangkal. Tadi itu murni adu kekuatan.');
 if(jg>=2)x.push(`Mereka memakai jurus andalan di ${jg} partai, jadi lain kali pasang penangkalnya.`);else if(!jg)x.push('Mereka sengaja tidak memakai jurus andalannya.');
 if(T.length){const i=T.sort((a,b)=>l.tim[a].kuat-l.tim[b].kuat)[0];x.push(`Pasangan ${KAT[i].toLowerCase()}mu bisa lebih kuat 10 kalau ${NPROG[i]} jalan.`)}return x.join(' ')}
function hasilT(){const l=LG.l,m=l.menang,h=l.ef;
 return`<h2>${m?'Menang':'Kalah'}${l.wo?' WO':' '+skorT(l)} lawan ${amanH(l.lw.nama)}</h2>${h?kabarH(h):''}
 ${l.kas?`<div class="tt-k"><p>${l.bkr?`<b>${amanH(l.lw.nama)} bangkrut!</b> Awal bulan depan tempatnya tutup, dan pemainnya mulai pindah.`:`Kas mereka ${m?'turun':'naik'} dari ${rp(l.kas[0])} jadi ${rp(l.kas[1])}.`}</p><div class="bar"><i style="width:${lim(l.kas[1]/Math.max(...l.kas)*100,0,100)}%"></i></div></div>`:''}
 ${l.wo?`<p>${m?'Mereka tidak menjawab dalam 6 jam. Kabarnya masih cari parkir. Taruhanmu kembali.':'Kamu tidak menjawab dalam 6 jam. Kas aman, tapi grup WA padel sudah ramai.'}</p>`:`<div class="lg-h ${m?'ya':''}">${l.hasil.map(([w,s],i)=>`<div class="lg-r"><b class="${w?'ps':'mn'}">${KAT[i]}: ${w?'menang':'kalah'} ${balikS(s,w)}</b><span>${amanH(l.tim[i].nama)} ${kcl(l.atur[i])}, ${amanH(l.lw.tim[i].nama)} ${kcl(l.lw.atur[i])}.</span><span class="tt-u">${ulasT(l,i)}</span>${teksA(l.tim[i],w)}</div>`).join('')}</div><h3>Kata coach</h3><p>${coachT(l)}</p>`}
 <a class="btn wa" data-wa="tantang" href="https://wa.me/" target="_blank" rel="noopener">${m?'Pamer':'Curhat'} di WhatsApp</a><a class="ak-x thr-t" id="lgT" target="_blank" rel="noopener">${m?'Pamer':'Curhat'} ke Threads</a>
 <div class="tk"><h3>Mau tanding yang beneran?</h3><p>Yang di sini cuma permainan. Liga Trekkr dimainkan pasangan sungguhan di lapangan sungguhan.</p>${tautP('regular','liga','m')}</div><button class="btn alt" id="lgK">${LG.lap?'Kembali ke Laporan':'Tantang yang lain'}</button>`}
function teksLg(){const l=LG.l;if(!l)return'';const m=l.menang;return`${amanT(merek())} ${m?'menang':'kalah'}${l.wo?' WO':' '+skorT(l)} ${m?'atas':'dari'} ${amanT(l.lw.nama)} di Juragan Padel.${l.bkr?' Lapangannya sampai bangkrut.':''}\n${m?'Siapa lagi yang mau setor kas?':'Strateginya terbaca semua. Tolong ada yang balasin.'}`}

// ---- menggambar dan memasang tombol
function gambarLg(atas){const y=!atas&&$('lgM')?$('akun').firstChild.scrollTop:0,buka=[...$('akun').querySelectorAll('details')].map(x=>x.open&&x.querySelector('summary').textContent).filter(Boolean),A=$('akun');
 kotakA(`${LG.v==='atur'?aturT():LG.v==='hasil'?hasilT():LG.v==='andalan'?andalanT():utamaT()}<p class="ak-m" id="lgM" role="alert" hidden></p>${LG.v==='atur'||LG.v==='andalan'||LG.lap?'':'<button class="ak-x" id="akX">Tutup</button>'}`);
 pasangMuka(A);A.querySelectorAll('details').forEach(x=>{if(buka.includes(x.querySelector('summary').textContent))x.open=true});A.firstChild.scrollTop=y;const on=(s,f)=>A.querySelectorAll(s).forEach(b=>b.onclick=()=>f(b)),cari=i=>lagaT().find(l=>l.id===+i);
 if($('akX'))$('akX').onclick=tutupLg;if($('paS'))$('paS').onclick=tutupPA;if($('lgK'))$('lgK').onclick=()=>{snd('pok');LG.lap?tutupLg():keUtama()};if($('lgU'))$('lgU').onclick=()=>LG.gagal==='keluar'?kotakMasuk():bukaLg();
 on('[data-tr]',b=>keAtur({v:G.rival[+b.dataset.tr]}));on('[data-to]',b=>keAtur({c:LG.d.calon.find(c=>c.kode===b.dataset.to)}));on('[data-tj]',b=>keAtur({l:cari(b.dataset.tj)}));on('[data-tu]',b=>keHasil(cari(b.dataset.tu)));
 on('[data-tz]',()=>{snd('pok');delete bukuLg().j;save();gambarLg()});on('[data-tx]',b=>aksiLg({p_aksi:'tolak',p_id:+b.dataset.tx},b));on('[data-tb]',b=>aksiLg({p_aksi:'batal',p_id:+b.dataset.tb},b));
 const pilih=q=>{snd('pok');gambarLg();const f=A.querySelector(q);if(f)f.focus({preventScroll:true})};on('[data-ts]',b=>{const[i,j]=b.dataset.ts.split(',');LG.p.a[+i]=j;pilih(`[data-ts="${b.dataset.ts}"]`)});on('[data-tt]',b=>{LG.p.t=+b.dataset.tt;pilih(`[data-tt="${b.dataset.tt}"]`)});
 if($('lgS'))$('lgS').onclick=e=>kirimT(e.currentTarget);if($('lgT')){$('lgT').href=linkThr(teksLg(),ALAMAT+'?dari=threads');$('lgT').onclick=()=>ukur('bagikan',{cara:'threads',tempat:'tantang'})}}
function keUtama(){Object.assign(LG,{v:'utama',t:null,p:null,l:null,h:null,ket:''});if(LG.d)catatT(1);else gambarLg(1)}
function keAtur(t){snd('pok');Object.assign(LG,{v:'atur',t,p:{a:['','',''],t:null},h:null,ket:''});gambarLg(1)}
function keHasil(l,h){Object.assign(LG,{v:'hasil',l,t:null,p:null,h:h||null,ket:''});gambarLg(1)}
function kirimT(b){const t=LG.t,a=[...LG.p.a];if(t.l)return aksiLg({p_aksi:'jawab',p_id:t.l.id,p_atur:a},b);if(t.c)return aksiLg({p_aksi:'tantang',p_kode:t.c.kode,p_tingkat:LG.p.t+1,p_atur:a},b);
 if(jadT()||G.pst||t.v&&(t.v.tutup||!G.rival.includes(t.v)))return keUtama();jadwalkan(t,LG.p.t);ukur('tantang',{aksi:'jadwal'});snd('seru');keUtama()}
// jawaban server: catat uang yang dititipkan dan yang kembali. Laga yang selesai menunggu Laporan
function segarLg(d){terimaLg(d);catatT()}
function catatT(atas){const h=bukukanLg(LG.d);if(h&&h.u>0)snd('cash');LG.h=h;gambarLg(atas)}
async function aksiLg(arg,b){const a=arg.p_aksi,t=b.textContent;if(LG.sbk)return;b.disabled=true;b.textContent='Mengirim...';LG.sbk=1;
 try{const ke=LG.t&&LG.t.c?LG.t.c.nama:'';if(a==='jawab'||a==='tantang')await kirimA();if(AKUN.pilih)return;const d=await rpcJ('jp_tantang',arg);ukur('tantang',{aksi:a});if(!$('lgM')){bukukanLg(terimaLg(d));return}
  Object.assign(LG,{v:'utama',t:null,p:null});if(a==='jawab'&&!d.tolak&&!d.basi){LG.ket=`Jawaban terkirim, tiga partai sudah dimainkan. Hasilnya keluar di Laporan ${G.pst?'setelah kamu kembali ke pusat':'akhir bulan'}.`;snd('pok')}else if(a==='tantang'&&!d.tolak&&!d.basi){LG.ket=`Tantangan terkirim ke ${amanH(ke)}. Laganya baru main setelah mereka menjawab, paling lama 6 jam.`;snd('seru')}else LG.ket='';
  segarLg(d);if(LG.v==='utama'){if(a!=='batal'||d.basi)$('akun').firstChild.scrollTop=0}
  if(d.basi||d.tolak){LG.ket='Keadaannya sudah berubah sejak layar ini dibuka. Ini yang terbaru.';gambarLg(1)}}
 catch(e){if(e.ganti||!$('lgM'))return;b.disabled=false;b.textContent=t;$('lgM').hidden=false;$('lgM').textContent=e.keluar?'Kamu keluar dari akun. Masuk lagi dulu.':e.kode?'Servernya sedang bingung. Coba lagi sebentar.':'Belum tersambung. Cek internet, lalu coba lagi.';$('lgM').scrollIntoView({block:'center'})}finally{LG.sbk=0}}
// selama layarnya terbuka: cek tiap 15 detik kalau ada yang ditunggu, selain itu semenit sekali untuk memperbarui tanda online
async function detakLg(){if(!$('lgM')){clearInterval(LG.jam);LG.jam=0;return}if(document.hidden||LG.sbk||LG.v!=='utama'||!lagaT().some(l=>l.status==='tunggu')&&Date.now()-LG.at<6e4)return;
 LG.sbk=1;try{const kunci=L=>JSON.stringify(L.map(l=>[l.id,l.status])),lama=LG.d,d=await rpcJ('jp_tantang',{});if($('lgM')&&LG.v==='utama'&&LG.d===lama&&lama){const on=d=>JSON.stringify([d.calon.map(c=>[c.kode,c.on,c.halang]),d.laga.map(l=>l.lw&&l.lw.on)]);if(kunci(lama.laga)!==kunci(d.laga))segarLg(d);else{const beda=on(lama)!==on(d);terimaLg(d);if(beda)gambarLg()}}}catch(e){}LG.sbk=0}
function tutupLg(){clearInterval(LG.jam);LG.jam=0;Object.assign(LG,{lap:0,v:'',t:null,p:null,l:null,h:null,ket:''});tutupA();if(diAtur())gambarRencana()}
async function bukaLg(){ukur('tantang',{aksi:'buka'});const g=bukuLg();if(!g.l){g.l=1;save()}jagaA();Object.assign(LG,{lap:0,v:'utama',t:null,p:null,l:null,h:null,ket:'',gagal:''});if(LG.d)catatT(1);else gambarLg(1);
 // kekuatan dibaca dari simpanan di akun, jadi kirim dulu yang terbaru
 try{await Promise.race([kirimA(),new Promise(r=>setTimeout(r,4000))]);if(AKUN.pilih||!$('lgM'))return;const d=await rpcJ('jp_tantang',{});if(!$('lgM')||LG.v!=='utama'){terimaLg(d);return}segarLg(d);clearInterval(LG.jam);LG.jam=setInterval(detakLg,15e3)}
 catch(e){if(e.ganti||!$('lgM'))return;LG.gagal=e.keluar?'keluar':'luring';if(LG.v==='utama')gambarLg()}}
document.addEventListener('click',e=>{if(e.target.closest('[data-liga]'))bukaLg()});
