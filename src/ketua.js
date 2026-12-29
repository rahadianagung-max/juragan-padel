// ---------- Ketua PDPI: maju jadi ketua provinsi (level 4), lalu nasional (level 5, setelah satu masa jabatan yang diterima)
// Dua angka yang saling tarik: pm = padel maju, kk = dugaan KKN (0-100). Kebijakan untuk diri sendiri menghasilkan uang, tapi kk naik.
// PDPI, para tokoh, komisi, dan semua kejadiannya karangan. Yang ditertawakan kelakuan orang yang memegang jabatan, bukan orang atau lembaga nyata.
// dk = dukungan pengurus: kebijakan bersih menguranginya karena tidak ada yang kebagian. Di bawah 35% programmu bisa disabotase, 0% kena mosi tidak percaya.
// G.kt: l jabatan (0/1/2), sisa bulan, pm, kk, u uang yang mampir, k kebijakan terpilih, op tiga pilihan bulan ini, pn/nn masa jabatan yang diterima, tl kali teladan, w warisan (tambahan pengunjung), lagi bulan boleh maju lagi
const KTB={lama:[0,6,8],kamp:[0,40,120],suara:[0,27,38],pm:20,dk:55,sabot:35,copot:12,pudar:[0,7,10],bagus:70,terima:38,wMaks:.12};
const ktG=()=>G.kt?(G.kt.dk==null&&(G.kt.dk=KTB.dk),G.kt):(G.kt={l:0,dk:KTB.dk,sisa:0,pm:0,kk:0,u:0,k:'',op:[],opM:0,seen:[],pn:0,nn:0,tl:0,w:0,lagi:0,aud:0,und:0});
const jabat=()=>G.pst?0:(G.kt||{}).l||0;
const namaKt=l=>'Ketua PDPI '+(l===2?'Nasional':'Provinsi');
const ktGelar=()=>{const k=G.kt;return!k?'':k.l?namaKt(k.l):k.nn?'Mantan '+namaKt(2):k.pn?'Mantan '+namaKt(1):''};
// padel yang maju menambah pengunjung semua lapangan, termasuk punyamu
const padelK=()=>{const k=G.kt;return k?1+k.w+(k.l?k.pm/100*.06*k.l:0):1};
const ktUbah=(pm,kk,dk=0)=>{const k=ktG();k.dk=lim(k.dk+dk,0,100);k.pm=lim(k.pm+pm,0,100);k.kk=lim(k.kk+kk,0,100)};
const tanda=x=>(x>0?'+':'')+Math.round(x);
// kejujuran bikin pengurus gerah, bagi-bagi bikin mereka betah
const dkKb=b=>({p:-13,m:9,s:12})[b.j],dkIn=kk=>Math.round(kk<0?kk*.9:kk*.5);
const barKt=(k,a,b,d)=>`<div class="ms"><b>Padel maju</b><span>${Math.round(k.pm)}%${a?` (${tanda(a)})`:''}</span><i><u class="${k.pm>=KTB.bagus?'ok':''}" style="width:${lim(k.pm,3,100)}%"></u></i></div><div class="ms"><b>Dugaan KKN</b><span>${Math.round(k.kk)}%${b?` (${tanda(b)})`:''}</span><i><u class="${k.kk>=60?'kkn':''}" style="width:${lim(k.kk,3,100)}%"></u></i></div>${k.dk==null?'':`<div class="ms"><b>Dukungan pengurus</b><span>${Math.round(k.dk)}%${d?` (${tanda(d)})`:''}</span><i><u class="${k.dk<KTB.sabot?'kkn':''}" style="width:${lim(k.dk,3,100)}%"></u></i></div>`}`;
// dipakai ask(): perubahan dua angka itu setelah satu keputusan
const ktSnap=()=>jabat()?{pm:G.kt.pm,kk:G.kt.kk,dk:ktG().dk}:null;
const hasilKt=a=>{if(!a||!jabat())return'';const k=G.kt,x=Math.round(k.pm)-Math.round(a.pm),y=Math.round(k.kk)-Math.round(a.kk),z=Math.round(k.dk)-Math.round(a.dk);return x||y||z?`<div class="ks" style="margin:0 0 14px">${barKt(k,x,y,z)}</div>`:''};

// ---------- kebijakan bulanan tingkat provinsi. Tambahannya dan seluruh program nasional ada di src/pdpi.js. j: p untuk padel, s untuk diri sendiri, m di tengah. c biaya, g uang masuk (juta, tingkat provinsi)
const KBJ={
 ranking:{j:'p',n:'Ranking resmi satu provinsi',c:20,pm:12,kk:-3,d:'Semua klub pakai Trekkr Leaderboard. Siluman padel kehabisan tempat sembunyi.'},
 liga:{j:'p',n:'Liga antarkota',c:25,pm:13,kk:-3,d:'Liga Trekkr serentak di semua klub. Grup WA serentak juga ributnya.'},
 coach:{j:'p',n:'Sertifikasi coach',c:22,pm:12,kk:-3,d:'Lewat Trekkr Academy. Yang belajar dari video 30 detik wajib ujian ulang.'},
 kalender:{j:'p',n:'Kalender turnamen resmi',c:18,pm:11,kk:-3,d:'Pakai turnamenpadel.com. Tidak ada lagi lima turnamen di Sabtu yang sama.'},
 sekolah:{j:'p',n:'Padel masuk sekolah',c:30,pm:14,kk:-4,d:'Guru olahraganya antusias. Kaca jendela kelasnya tidak.'},
 wasit:{j:'p',n:'Sekolah wasit garis',c:15,pm:9,kk:-3,d:'Mata pelajaran utama: tetap tenang waktu diteriaki.'},
 daerah:{j:'p',n:'Court pertama di kota kecil',c:35,pm:16,kk:-4,d:'Bolanya dikirim duluan. Lapangannya menyusul, seperti biasa.'},
 seleksi:{j:'s',n:'Semua seleksi di court-mu',g:45,pm:2,kk:15,d:'"Tempat paling netral," kata pemiliknya.'},
 kantor:{j:'s',n:'Kantor PDPI mengontrak di lobimu',g:32,pm:0,kk:11,d:'Kontraknya ditandatangani kamu dan kamu. Negosiasinya alot.'},
 raket:{j:'s',n:'Raket wajib dari koperasi sepupu',g:55,pm:-3,kk:19,d:'Merek "Sepupu Sport". Garansinya sampai Lebaran.'},
 izin:{j:'s',n:'Pesaing wajib isi formulir 48 halaman',g:0,pm:-4,kk:14,d:'Mutu pesaing turun. Formulirmu sudah dicap dari kemarin.',f:()=>{for(const v of G.rival){v.q=Math.max(.6,v.q*.93);v.promo=0}pasar()}},
 spanduk:{j:'s',n:'Spanduk "Ayo Padel" bergambar kamu',g:0,pm:1,kk:10,d:'Namamu naik. Kata "padel" ada di pojok, ukuran 8.',f:()=>nama(16)},
 bola:{j:'s',n:'Bola resmi hanya dijual di kasirmu',g:40,pm:-2,kk:14,d:'Harganya resmi juga. Resmi mahal.'},
 pelatda:{j:'m',n:'Pemusatan latihan di tempatmu',g:20,pm:8,kk:8,d:'Dapat harga teman. Temannya kamu sendiri.'},
 festival:{j:'m',n:'Festival padel rakyat di tempatmu',c:12,pm:9,kk:5,d:'Main gratis sehari. Rakyatnya banyak yang pulang jadi member.',f:()=>{G.member+=12;nama(5)}},
 sponsorp:{j:'m',n:'Cari sponsor untuk PDPI',g:12,pm:7,kk:5,d:'Logo sponsornya besar. Logo PDPI-nya jadi catatan kaki.'},
 iuran:{j:'m',n:'Naikkan iuran klub',g:26,pm:-3,kk:4,d:'Rinciannya: administrasi, lain-lain, dan lain-lain (2).'},
 akun:{j:'m',n:'Satu akun resmi PDPI',c:5,pm:5,kk:0,d:'Selama ini ada sebelas. Tiga di antaranya jualan sprei.'}};
const kaliKt=()=>jabat()===2?1.9:1;
const biayaKb=k=>Math.round((KBJ[k].c||0)*kaliKt()),uangKb=k=>Math.round((KBJ[k].g||0)*kaliKt()*(.5+G.courts/8));
const biayaKt=()=>jabat()&&ktG().k?biayaKb(ktG().k):0;
const kasKt=()=>!G.titip&&jabat()&&ktG().k?uangKb(ktG().k)-biayaKb(ktG().k):0;
// satu untuk padel, satu untuk diri sendiri, satu di tengah; tidak mengulang pilihan bulan lalu
function pilihanKt(){const k=ktG();if(k.opM===G.month&&k.op.length)return k.op;const L=k.op;k.op=['p','m','s'].map(j=>undiKb(j,L));k.opM=G.month;k.k='';return k.op}
const efekKb=b=>`Padel maju ${tanda(b.pm)||0}, KKN ${tanda(b.kk)||0}, pengurus ${tanda(dkKb(b))}`;

// ---------- kursi ketua di tab Klub
const NOTKT='<p class="note">PDPI, tokoh, dan kejadiannya karangan game ini. KPK di sini singkatan Komisi Pemburu Koper.</p>';
function modalKt(){const lg=!!jalan('regular')||G.siapL.includes('regular'),s=sirG();return[
 ['Nama tempat',lim(G.fame/70,0,1),`${Math.round(G.fame)} dari 100`,'Naikkan nama lewat promosi.'],
 ['Pengalaman turnamen',(G.pernah.turnamen?.6:0)+(s.n?.4:0),s.n?`${s.n}x tuan rumah Sirnus`:G.pernah.turnamen?'Pernah':'Belum pernah','Gelar turnamen, atau jadi tuan rumah Sirkuit Nusantara.'],
 ['Data dan liga',(G.papan?.5:0)+(lg?.5:0),G.papan&&lg?'Lengkap':G.papan||lg?'Separuh':'Tidak ada','Pasang Leaderboard dan jalankan Liga Trekkr.'],
 ['Pembinaan',(jalan('academy')?.45:0)+(jalan('youth')?.3:0)+(G.atlet?.25:0),jalan('youth')?'Junior jalan':jalan('academy')?'Academy jalan':'Tidak ada','Buka Padel academy, lalu youth academy.'],
 ['Pemain puas',lim((rataPuas()-35)/35,0,1),Math.round(rataPuas())+'%','Bikin pemain lebih puas.']]}
const nilaiKt=l=>modalKt().reduce((s,x)=>s+x[1],0)*13+(l===2?14+Math.min(2,ktG().tl)*4:12);
const peluangKt=l=>{const v=nilaiKt(l)+12;return v<54?['Kecil']:v<63?['Lumayan']:['Besar']};
// jabatan yang bisa dikejar sekarang: nasional setelah satu masa provinsi diterima
const incar=()=>ktG().pn&&terbuka('ketuaN')?2:1;
const alasanKt=l=>{const k=ktG();return!terbuka(l===2?'ketuaN':'ketua')?'Level '+FITUR[l===2?'ketuaN':'ketua']:G.month<k.lagi?`Bisa lagi bulan ${k.lagi}`:!G.pernah.turnamen?'Gelar turnamen dulu':G.cash-biayaJr()<KTB.kamp[l]?'Uang kurang':''};
function kartuKt(calon){if(G.pst||G.month<2)return'';const k=ktG();
 if(!k.l){if(!calon)return'';if(!terbuka('ketua'))return segera('ketua')?`<h3>Kursi ketua</h3><div class="pk">${kunciL('Jadi Ketua PDPI Provinsi','ketua')}</div>`:'';
  const l=incar(),x=alasanKt(l);return`<h3>Kursi ketua</h3><p class="note">${l===2?'Rekam jejakmu di provinsi diterima. Sekarang kursi yang lebih empuk.':'Mengatur padel satu provinsi. Honornya nol, godaannya tidak.'}${k.pn&&!terbuka('ketuaN')?` Tingkat nasional terbuka di level ${FITUR.ketuaN}.`:''}</p><div class="pk"><button id="ktc" ${x?'disabled':''}><b>Maju jadi ${namaKt(l)}</b><em>${x||rp(KTB.kamp[l])}</em><span>Peluang menang: ${peluangKt(l)[0].toLowerCase()}. Ketuk untuk cek modal suaramu.</span></button></div>`}
 if(calon)return'';const kasK=G.cash-biayaJr()-G.siap.reduce((s,x)=>s+hargaBuka(x),0);
 return`<h3>${namaKt(k.l)}</h3><p class="note">Sisa jabatan ${k.sisa} bulan. ${k.l===2?'Programnya skala negara: lebih mahal, lebih ramai, lebih susah disembunyikan. ':''}Pilih satu${k.l===2?'':' kebijakan'}. Kalau tidak ada, bulan ini cuma rapat koordinasi. Kemajuan padel turun ${KTB.pudar[k.l]}% tiap bulan kalau tidak dijaga.</p><div class="ks" style="margin:0 0 10px">${barKt(k)}${k.kk>=60?'<p style="color:var(--red);font-weight:700">KPK (Komisi Pemburu Koper) mulai rajin lewat depan lapanganmu.</p>':k.kk>=45?'<p>Grup WA mulai menghitung sepupumu.</p>':''}${k.dk<KTB.sabot?'<p style="color:var(--red);font-weight:700">Pengurus gerah karena tidak ada yang kebagian. Programmu bisa tersangkut di meja mereka.</p>':''}</div>${k.l===2&&k.oli&&!(k.dn||[]).includes('olim3')?`<p class="note"><b>Jalan ke Olimpiade: ${k.oli} dari 3 tahap lolos.</b> Tahap berikutnya ditawarkan lagi selama kamu menjabat.</p>`:''}<div class="pk">${pilihanKt().map(x=>{const b=KBJ[x],c=biayaKb(x),g=uangKb(x),on=k.k===x,m=!on&&c>kasK;return`<button data-kb="${x}" class="${on?'on':''}" aria-pressed="${on}" ${m?'disabled':''}><b>${b.n}</b><em>${m?'Uang kurang':c?rp(c):g?'+'+rp(g):'Gratis'}</em><span>${b.d}</span><span><strong>${efekKb(b)}${b.e?'.':''}</strong>${b.e?' Ada babak lanjutan di tengah bulan.':''}</span></button>`}).join('')}</div>`}
function pasangKt(){if($('ktc'))$('ktc').onclick=()=>bukaCalon(incar());$('plan').querySelectorAll('[data-kb]').forEach(b=>b.onclick=()=>{const k=ktG(),x=b.dataset.kb;k.k=k.k===x?'':x;snd('pok');rencana()})}


// ---------- pencalonan: tiga adegan kampanye, lalu musyawarah. Pilihan: [tulisan, fungsi -> [suara, cerita, KKN, uang]]
let KP=null;
const LAWANKT=[['Kotak Kosong','Tidak pernah berjanji, jadi tidak pernah ingkar.'],['Bos Genset','Kampanyenya paling terang.'],['Juragan Sprei','Punya sebelas akun media sosial.'],['Ketua Lama','Pamitnya sudah empat kali.'],['Sultan Seberang Kali','Belum pernah main padel. Baru beli timnya.'],['Mantan Wasit','Semua orang masih marah kepadanya.'],['Ahli Strategi Warung Kopi','Tahu semua solusi. Belum pernah ditanya.']];
const untung2=(p,a,b)=>Math.random()<p?a:b;
const KAMP=[
 {t:'Tim suksesmu berbisik soal "serangan fajar"',o:[
  ['Bagi grip dan jadwal liga',()=>[6,'Dibagikan jam 5 pagi. Yang bangun cuma bapak-bapak lari. Untung mereka semua punya hak suara.',0,-4]],
  ['Bagi amplop',()=>untung2(.6,[12,'Isinya uang bensin dan stiker wajahmu. Uangnya diambil, stikernya dikembalikan. Suaranya naik.',13,-14],[-7,'Salah alamat. Satu amplop sampai ke lawanmu. Dia berterima kasih dari podium.',15,-14])],
  ['Tidur saja, besok capek',()=>[1,'Tim sukses kecewa. Sudah telanjur beli senter.',0,0]]]},
 {t:'Debat calon: "Apa programmu untuk padel?"',o:[
  ['Ranking, liga, dan pembinaan',()=>G.papan&&G.siapL.includes('regular')||G.papan&&jalan('regular')?[9,'Kamu tunjukkan yang sudah jalan di lapanganmu. Lawanmu ikut mencatat.',0,0]:[2,'Programnya bagus. Lalu ada yang bertanya kenapa di tempatmu sendiri belum ada.',0,0]],
  ['Satu kelurahan satu court',()=>untung2(.55,[8,'Tepuk tangan panjang. Tidak ada yang bertanya uangnya dari mana, termasuk kamu.',3,0],[-5,'Pak Lurah mengangkat tangan: "Tanahnya di mana?" Hening.',0,0])],
  ['"Saya tidak mau menjelekkan lawan, tapi..."',()=>untung2(.45,[7,'Penonton suka. Ada yang membuatnya jadi nada dering.',2,0],[-6,'Ternyata mikrofon lawanmu juga menyala. Dia punya daftar yang lebih panjang.',2,0])]]},
 {t:'Lawan terkuat mau mundur, asal kebagian kursi',o:[
  ['Terima, jadikan wakil ketua',()=>[10,'Hari pertama minta ruangan. Hari kedua minta sopir. Hari ketiga minta ruangan buat sopirnya.',9,0]],
  ['Buatkan jabatan: Bidang Handuk',()=>[6,'Dia bangga sekali. Kartu namanya langsung dicetak 500 lembar.',5,0]],
  ['Tolak, adu program saja',()=>[4,'Kedengarannya aneh di ruangan itu. Dua klub sampai bertepuk tangan.',-2,0]]]},
 {t:'Tujuh klub di daftar pemilih tidak punya lapangan',o:[
  ['Minta didata ulang',()=>[5,'Setelah dicek, dua di antaranya grup arisan. Panitia pura-pura baru tahu.',-3,0]],
  ['Ajak ngopi ketujuhnya',()=>[10,'Yang datang satu orang, ganti topi tujuh kali. Suaranya tetap dihitung tujuh.',11,-3]],
  ['Daftarkan klub kedelapan',()=>untung2(.5,[8,'Namanya "Klub Padel Pasti Ada". Lolos verifikasi dalam sehari.',10,0],[-8,'Panitia minta foto lapangannya. Kamu kirim foto lapangan tenis yang dipotong.',10,0])]]},
 {t:'Baliho lawan berdiri tepat di depan lapanganmu',o:[
  ['Tempel jadwal liga di bawahnya',()=>[6,'Orang berhenti membaca jadwalnya. Wajah lawanmu jadi latar belakang.',0,0]],
  ['Pasang tandingan yang lebih besar',()=>[5,'Balihomu menutupi matahari sampai jam 10. Tetangga menitip jemuran di talinya.',2,-9]],
  ['Bikin lomba foto lucu bersamanya',()=>untung2(.6,[8,'Tiga ratus orang ikut. Lawanmu ikut juga, dan menang juara dua.',0,-2],[-3,'Fotonya viral. Yang jadi terkenal malah dia.',0,-2])]]},
 {t:'Lembaga survei menawarkan hasil yang bagus',o:[
  ['Beli paket "unggul 104%"',()=>untung2(.5,[9,'Tidak ada yang mengecek jumlahnya. Yang penting grafiknya naik.',10,-10],[-7,'Seorang murid SD mengoreksinya di kolom komentar. Like-nya 12 ribu.',10,-10])],
  ['Tanya pemain sendiri',()=>rataPuas()>=60?[8,`${Math.round(rataPuas())}% bilang puas, sisanya minta diskon. Angka jujurnya malah dipercaya.`,-2,0]:[-3,'Yang keluar di posisi pertama: toiletnya.',0,0]],
  ['Tolak, "yang penting doa"',()=>[2,'Lembaganya pamit, lalu merilis surveimu di angka 3%.',0,0]]]}];
function bukaCalon(l){const S=modalKt(),r=[...S].sort((a,b)=>a[1]-b[1])[0],p=peluangKt(l)[0];
 bukaS(`<h2>Maju jadi ${namaKt(l)}?</h2><p>${l===2?'Tiga puluh delapan provinsi punya hak suara, dan semuanya punya titipan.':'Dua puluh tujuh klub punya hak suara. Sebagian punya lapangan.'} Ini modal suaramu.</p><div class="ks" style="margin:0 0 12px">${S.map(x=>`<div class="ms"><b>${x[0]}</b><span>${x[2]}</span><i><u class="${x[1]>=.8?'ok':''}" style="width:${lim(x[1]*100,3,100)}%"></u></i></div>`).join('')}<p>Peluang ${p.toLowerCase()}. ${r[1]<.8?`Paling lemah: ${r[0].toLowerCase()}. ${r[3]}`:'Modalmu kuat. Tinggal menjaga mulut.'}</p></div><p class="note">Masa jabatan ${KTB.lama[l]} bulan. Cara main kotor menambah suara, dan ikut terbawa sebagai dugaan KKN. Terlalu bersih juga berisiko: pengurusnya kabur.</p>${NOTKT}<button class="btn ch" id="sa">Daftar jadi calon (${rp(KTB.kamp[l])})</button><button class="btn ch alt" id="sx">Nanti dulu</button>`);
 $('sx').onclick=tutupS;$('sa').onclick=()=>{const k=ktG();money(-KTB.kamp[l]);k.lagi=G.month+3;save();hud();ukur('ketua',{aksi:'maju',tingkat:l});KP={l,v:nilaiKt(l),kk:0,h:'',i:0,q:[...KAMP].sort(()=>Math.random()-.5).slice(0,3),lw:[...LAWANKT].sort(()=>Math.random()-.5).slice(0,2)};snd('qm');adeganKt()}}
function adeganKt(){const q=KP.q[KP.i],m=bukaS(`<h2>Kampanye ${KP.i+1} dari 3</h2>${KP.h?`<p class="note">${KP.h}</p>`:`<p class="note">Lawanmu: ${KP.lw.map(x=>`<b>${x[0]}</b>. ${x[1]}`).join(' ')}</p>`}<p>${q.t}</p>${q.o.map((o,i)=>`<button class="btn ch${i?' alt':''}" data-jw="${i}">${o[0]}</button>`).join('')}`);
 m.querySelectorAll('[data-jw]').forEach(b=>b.onclick=()=>{const[v,h,kk,c]=q.o[b.dataset.jw][1]();KP.v+=v;KP.kk+=kk;KP.h=h+(c?` (${rp(c)})`:'');if(c)money(c);snd(v>0?'pok':'bad');++KP.i<3?adeganKt():hasilCalon()})}
// suara dibagi menurut kuadrat nilai; peringkat pertama selalu unggul minimal satu suara
function bagiSuara(N,V){const t=V.reduce((s,v)=>s+v*v,0),S=V.map(v=>Math.floor(N*v*v/t)),u=V.map((v,i)=>i).sort((a,b)=>V[b]-V[a]);S[u[0]]+=N-S.reduce((a,b)=>a+b,0);if(S[u[0]]===S[u[1]]){S[u[0]]++;S[S[u[2]]>0?u[2]:u[1]]--}return S}
function hasilCalon(){const k=ktG(),l=KP.l,v=lim(KP.v+rnd(-5,5),8,99),V=[v,...KP.lw.map(()=>rnd(42,l===2?76:70))],S=bagiSuara(KTB.suara[l],V),T=[[merek(),S[0],V[0],1],...KP.lw.map((x,i)=>[x[0],S[i+1],V[i+1],0])].sort((a,b)=>b[2]-a[2]),ok=!!T[0][3],h=KP.h,kk=lim(KP.kk,0,45),r=modalKt().sort((a,b)=>a[1]-b[1])[0];KP=null;
 if(ok){Object.assign(k,{l,sisa:KTB.lama[l],pm:KTB.pm,kk,u:0,k:'',op:[],opM:0,seen:[],dn:[],hs:[],aud:0,dk:lim(KTB.dk+kk*.4,0,80)});nama(l===2?20:12)}save();ukur('ketua',{aksi:ok?'menang':'kalah',tingkat:l});snd(ok?'seru':'bad');
 bukaS(`<h2>${ok?`Kamu ${namaKt(l)}!`:T[0][0]==='Kotak Kosong'?'Kalah dari Kotak Kosong':'Belum terpilih'}</h2><p class="note">${h}</p><div class="struk" style="margin:0 0 14px">${T.map((x,i)=>`<div${x[3]?' style="font-weight:800"':''}><span>${i+1}. ${x[0]}</span><b>${x[1]} suara</b></div>`).join('')}</div><p>${ok?`Dilantik ${KTB.lama[l]} bulan. Karangan bunganya sepanjang dua court, separuhnya dari orang yang butuh izin. Tiap bulan pilih satu kebijakan di tab Klub.${kk>=20?' Bisik-bisik soal kampanyemu ikut dilantik.':''}`:`${T[0][0]==='Kotak Kosong'?'Dia tidak datang ke pelantikan. Tetap dianggap lebih menjanjikan.':T[0][0]+' yang dilantik.'} Titik terlemahmu ${r[0].toLowerCase()}. ${r[3]} Bisa maju lagi bulan ${k.lagi}.`}</p><button class="btn" id="bt">Lanjut</button>`);$('bt').onclick=tutupS}

// ---------- jalannya jabatan
function mulaiKt(){if(!jabat())return;const k=ktG(),L=R.log;R.ktAt=rnd(20,27);if(Math.random()<.5)R.evAt=1e9;if(!k.k){ktUbah(-4,0);L.hasil.push(`${namaKt(k.l)}: rapat koordinasi`);return say('Rapat koordinasi selesai. Hasilnya: akan ada rapat koordinasi.')}
 const b=KBJ[k.k],c=biayaKb(k.k),g=uangKb(k.k);if(c){G.cash-=c;L.prog+=c}if(g){G.cash+=g;L.kt+=g;if(b.j==='s')k.u+=g}const sb=b.j==='p'&&k.dk<KTB.sabot&&Math.random()<.6;ktUbah(sb?Math.round(b.pm*.3):b.pm,b.kk,dkKb(b));if(b.f)b.f();if(!sb){R.ktE=b.e||'';(k.dn=k.dn||[]).push(k.k)}if(sb){L.hasil.push(`${b.n}: disabotase pengurus`);k.k='';hud();return say(`${b.n} tersangkut. Proposalnya hilang di meja Pak Sekjen, mejanya juga hilang.`)}L.hasil.push(`${b.n}: ${efekKb(b).toLowerCase().replace('kkn','KKN')}`);hud();say(`${namaKt(k.l)} mengetok palu: ${b.n}. ${b.j==='s'?'Yang tepuk tangan cuma sepupumu.':'Yang tepuk tangan lebih dari biasanya.'}`);k.k=''}
// akhir bulan: publik pelan-pelan lupa, program pelan-pelan pudar
function bulanKt(L){if(!jabat())return;const k=ktG();const puji=rataPuas()>=65&&G.fame>=60;k.sisa--;ktUbah(-KTB.pudar[k.l],-3,puji?6:0);if(puji&&k.dk<60)L.hasil.push('Pemain membelamu: dukungan pengurus +6');if(k.kk>=45){nama(-4);semuaPuas(-1.5);L.hasil.push('Bisik-bisik KKN: nama turun, pemain manyun')}}
// awal bulan; true kalau ada yang harus dijawab
function cekKt(){const k=ktG();if(k.l)return k.kk>=100?copotKt():k.sisa<=0?lpj():k.dk<=0?mosiKt():k.kk>=60&&G.month>k.aud&&Math.random()<(k.kk-40)/60?auditKt():false;
 const l=incar();if(terbuka(l===2?'ketuaN':'ketua')&&k.und<l&&G.month>=k.lagi){k.und=l;ask(l===2?'Dipanggil ke pusat':'Kursi Ketua PDPI Provinsi kosong',l===2?'Pak Sekjen menelepon. Kursi Ketua PDPI Nasional mau kosong, katanya, "tapi jangan bilang siapa-siapa." Lima menit kemudian ada di grup.':'Ketua lama mundur, alasannya mau fokus memperbaiki backhand. Pak Sekjen datang membawa map kosong dan bertanya, "Juragan berminat?"',[['Lihat syaratnya',()=>'Ada di tab Klub, bagian Kursi ketua. Kamu bisa memajukan padel, atau memajukan diri sendiri.'],['Nanti dulu, urus lapangan',()=>'Pak Sekjen mengangguk. "Semua juga awalnya bilang begitu." Kursinya tetap ada di tab Klub.']],{w:['Pak Sekjen','Bapak Kompetitif'],s:['Berminat?','Saya juga!']});return true}return false}
function lepasKt(l){const k=ktG();k.l=0;k.sisa=0;k.k='';k.op=[];k.opM=0;return l}
function copotKt(){const k=ktG(),l=k.l,d=Math.round(Math.min(Math.max(15,k.u*.7),Math.max(0,G.cash-2*biayaTetap())));lepasKt();k.lagi=G.month+KTB.copot;money(-d);nama(-28);semuaPuas(-7);save();ukur('ketua',{aksi:'dicopot',tingkat:l});snd('bad');
 bukaS(`<h2>Kamu dicopot</h2><p>Kongres luar biasa selesai dalam 11 menit, rekor PDPI. Yang membacakan keputusannya sepupumu sendiri.</p><div class="struk" style="margin:0 0 14px"><div><span>Uang yang sempat mampir</span><b>${rp(k.u)}</b></div><div><span>Dikembalikan</span><b>-${rp(d)}</b></div></div><p>Namamu anjlok dan pemain malu memakai kausmu. Bisa maju lagi bulan ${k.lagi}, kalau orang sudah lupa. Biasanya sudah.</p><button class="btn" id="bt">Pulang ke lapangan</button>`);$('bt').onclick=tutupS;return true}
function auditKt(){const k=ktG(),b=Math.round(Math.max(12,k.u*.5));k.aud=G.month+1;
 ask('KPK datang',`Komisi Pemburu Koper. Petugasnya bertiga, bawa printer sendiri. Yang ditanya: kenapa semua kuitansi PDPI bau parfum kasirmu. Uang yang sempat mampir ke tempatmu ${rp(k.u)}.`,[
  [`Buka semua buku, kembalikan ${rp(b)}`,()=>{money(-b);k.u=Math.max(0,k.u-b);ktUbah(3,-38);nama(4);return'Mereka kaget ada bukunya. Kamu dapat map bertulisan "Kooperatif", dan Pak Sekjen mendadak cuti.'}],
  ['"Berkasnya hanyut kebanjiran"',()=>{if(Math.random()<.4){ktUbah(0,-15);return'Mereka mengecek cuaca. Hari itu memang hujan. Kamu selamat, tapi sekarang harus ingat pernah kebanjiran.'}ktUbah(-4,22);nama(-8);return'Kantornya di lantai dua. Petugasnya mencatat, pelan-pelan, sambil menatapmu.'}],
  ['Mundur dengan alasan kesehatan',()=>{const l=lepasKt(k.l);k.lagi=G.month+6;nama(-6);save();ukur('ketua',{aksi:'mundur',tingkat:l});return`Suratnya bilang butuh istirahat total. Sorenya kamu main tiga set. Bisa maju lagi bulan ${k.lagi}.`}]],{w:['Petugas KPK','Pak Sekjen'],s:['Ini kuitansi apa?','Saya cuma sekjen']});return true}
// terlalu bersih: pengurus menggugat. Pemain yang puas dan nama yang besar jadi pembela
function mosiKt(){const k=ktG(),p=lim(.1+G.fame/250+(rataPuas()-40)/100,.1,.75),habis=(n,a)=>{const l=lepasKt(k.l);k.lagi=G.month+4;nama(n);save();ukur('ketua',{aksi:a,tingkat:l})};
 ask('Mosi tidak percaya: "Ketua terlalu bersih"','Tuduhannya empat: tidak ada uang rapat, tidak ada titipan, tidak ada jas, dan bendahara terpaksa membawa bekal. Dua pertiga pengurus sudah tanda tangan. Yang lain sedang mencari pulpen.',[
  [`Lawan, sidangnya disiarkan langsung (peluang ${p<.35?'kecil':p<.55?'lumayan':'besar'})`,()=>{if(Math.random()<p){ktUbah(4,0,42);nama(6);return'Penontonnya 40 ribu, semuanya pemain padel. Satu per satu pengurus menghapus tanda tangannya, memakai penghapus yang dibeli sendiri.'}habis(5,'dilengserkan');return'Kamu dilengserkan karena terlalu bersih. Pemain mengantarmu pulang ramai-ramai. Penggantimu langsung memesan jas.'}],
  ['Bagi-bagi jabatan supaya tenang',()=>{ktUbah(-7,17,45);return'Sekarang ada Bidang Net Kiri dan Bidang Net Kanan. Keduanya minta mobil dinas.'}],
  ['Mundur sambil menunjukkan saldo',()=>{habis(4,'mundur');return'Saldonya utuh. Ruangan hening, lalu ada yang bertanya, "Jadi selama ini boleh diambil?"'}]],{w:['Pak Sekjen','Founder Startup'],s:['Ini demi organisasi','Uang rapatnya mana?']});return true}
// laporan akhir jabatan
function lpj(){const k=ktG(),l=k.l,n=KTB.suara[l],pm=Math.round(k.pm),kk=Math.round(k.kk),h=pm>=KTB.bagus&&kk<35?2:pm>=KTB.terima&&kk<65?1:0,tidur=Math.round(rnd(2,5)),ya=Math.round((n-tidur)*[.3,.68,.94][h]);lepasKt();
 if(h){if(kk<25)k.ber=1;l===2?k.nn++:k.pn++;const w=[0,.02,.04][h]*l;k.w=Math.min(KTB.wMaks,k.w+w);k.lagi=G.month+1;nama([0,6,20][h]);if(h===2){k.tl++;semuaPuas(5);G.member+=15*l}}else{k.lagi=G.month+8;nama(-12);semuaPuas(-3)}
 save();ukur('ketua',{aksi:['lpj_ditolak','lpj_catatan','lpj_teladan'][h],tingkat:l});snd(h?'seru':'bad');
 bukaS(`<h2>${h===2?l===2?'Tokoh Padel Nasional!':'Ketua teladan!':h?'Laporan diterima, dengan catatan':'Laporan ditolak'}</h2><p>${h===2?l===2?'Padel dimainkan di mana-mana, dan tidak ada satu pun court yang diberi nama kamu. Itu juga dicatat sebagai rekor.':'Seluruh ruangan berdiri. Awalnya dikira mau pulang, ternyata tepuk tangan.':h?'Catatannya 14 halaman. Laporannya sendiri tiga.':'Bagian "lain-lain" ternyata bab terpanjang. Rapat ditutup, yang dipuji cuma konsumsinya.'}</p><div class="ks" style="margin:0 0 12px">${barKt({pm,kk})}</div><div class="struk" style="margin:0 0 14px"><div><span>Menerima</span><b>${ya}</b></div><div><span>Menolak</span><b>${n-tidur-ya}</b></div><div><span>Tertidur</span><b>${tidur}</b></div></div>${(k.hs||[]).length?`<h3>Yang tercatat di masamu</h3><ul class="cek">${k.hs.map(x=>`<li class="ya">${x}</li>`).join('')}</ul>`:''}<p>${h?`Padel yang lebih ramai ikut ke tempatmu: pengunjung ${'+'+num(k.w*100,0)}% untuk seterusnya.${h===2?` Member +${15*l}.`:''} ${l===1?terbuka('ketuaN')?'Kursi nasional sekarang terbuka untukmu.':`Kursi nasional terbuka di level ${FITUR.ketuaN}.`:'Kamu boleh maju lagi, atau kembali mengepel bareng Mas Udin.'}`:`Supaya diterima, padel harus maju minimal 38% dan dugaan KKN di bawah 65%. Bisa maju lagi bulan ${k.lagi}.`}</p><button class="btn" id="bt">Lanjut</button>`);$('bt').onclick=tutupS;return true}

// ---------- intrik: satu kejadian tiap bulan selama menjabat, kecuali programnya punya babak lanjutan (src/pdpi.js). l: 1 provinsi, 2 nasional, kosong = keduanya
// pilihan: [tulisan, uang, padel maju, KKN, kepuasan [pemula, kompetitif, sosial, member], cerita]
STAF.push({n:'Pak Sekjen',h:'peci',hc:'#14213d',sk:'#b97a4b',baju:'#7a6a4f',alat:'nota'},{n:'Wartawan',h:'short',hc:'#3b2a1c',sk:'#cf9768',baju:'#1667c7',alat:'nota'});
const INTRIK=[
 {k:'sepupu',t:'Empat pengurus baru, satu nama belakang',w:['Pak Sekjen','Mas Udin'],s:['Kebetulan, Ketua','Itu ponakan saya'],b:'Bendahara, humas, perlengkapan, dan seksi konsumsi. Semua sepupumu. Kolom "keahlian" di formulirnya diisi "rajin datang".',o:[
  ['Batalkan, buka seleksi',0,6,-7,[1,3,0,2],'Yang daftar 60 orang. Yang lolos tetap ada satu sepupumu, dan ternyata dia memang jago.'],
  ['Sisakan yang bisa kerja',0,2,5,[0,0,1,0],'Tersisa satu. Yang tiga pamit sambil mengembalikan seragam yang belum sempat dibuka.'],
  ['Lantik semuanya',0,-3,14,[0,-3,2,-2],'Rapat pengurus sekarang digabung dengan arisan keluarga. Lebih hemat, katanya.']]},
 {k:'tender',t:'Tender bola: satu peserta, alamatnya rumahmu',w:['Pak Sekjen','Wartawan'],s:['Pesertanya siap','Ini rumah siapa?'],b:'Pengumumannya ditempel di belakang pintu gudang, jam 11 malam, selama 15 menit. "Sudah sesuai prosedur," kata Pak Sekjen.',o:[
  ['Ulang, umumkan terbuka',0,7,-8,[1,3,1,2],'Sembilan peserta datang. Harganya turun separuh, dan bolanya kali ini bulat semua.'],
  ['Menang, tapi kasih diskon',16,1,9,[0,-1,0,0],'Diskonnya 2%. Dibulatkan ke bawah jadi nol.'],
  ['Pindahkan alamatnya ke tetangga',30,-3,15,[-1,-3,0,-2],'Tetanggamu sekarang direktur utama. Dia baru tahu waktu ada kiriman 4.000 bola.']]},
 {k:'raker',t:'Rapat kerja tiga hari, agendanya satu',w:['Pak Sekjen','Tim HRD'],s:['Hotelnya ada kolam','Agendanya mana?'],b:'Tiga hari di hotel pinggir pantai. Agenda tunggalnya: menentukan tanggal rapat kerja berikutnya.',o:[
  ['Pindah ke lobi, dua jam selesai',0,6,-5,[0,2,2,2],'Selesai dalam 40 menit. Sisanya dipakai mencari alasan kenapa dulu butuh tiga hari.'],
  ['Berangkat, tapi satu hari',-8,2,2,[0,0,1,0],'Dua jam rapat, enam jam menunggu bus. Kesimpulannya: lain kali naik bus lain.'],
  ['Berangkat penuh, plus outbound',-18,-4,9,[-1,-3,2,-2],'Tanggalnya belum sempat dibahas. Flying fox-nya dibahas sampai tiga kali.']]},
 {k:'jas',t:'Anggaran jas lebih besar dari anggaran atlet',w:['Pak Sekjen','Bocil Akademi'],s:['Biar berwibawa','Raket aku patah, Om'],b:'Empat puluh jas pengurus, bordir emas. Di baris bawah ada "atlet: menyesuaikan".',o:[
  ['Tukar barisnya',0,8,-6,[2,4,0,2],'Atlet dapat raket baru. Pengurus dapat pin. Pinnya dipakai di mana-mana, termasuk di piyama.'],
  ['Jas untuk pengurus inti saja',-6,1,3,[0,-1,1,0],'Setelah pengumuman itu, semua orang mendadak pengurus inti.'],
  ['Setujui, penampilan itu penting',-14,-5,8,[-1,-4,1,-2],'Fotonya gagah. Di belakang, atletnya memegang raket yang dilakban.']]},
 {k:'wartawan',t:'"Kenapa kantor PDPI ada di lobi Ketua?"',w:['Wartawan','Mbak Kasir'],s:['Boleh lihat kontrak?','Bos lagi keluar, Kak'],b:'Kamu berdiri tepat di belakang Mbak Kasir waktu dia bilang kamu sedang keluar.',o:[
  ['Buka semua kontraknya',0,3,-12,[1,2,1,2],'Beritanya terbit: "Ketua Tunjukkan Kontrak". Pembacanya kecewa, mereka menunggu yang seru.'],
  ['Senyum, "nanti ada rilis"',0,-1,5,[0,-1,0,-1],'Rilisnya tidak pernah ada. Senyummu jadi stiker WhatsApp.'],
  ['Ajak main, gratis setahun',-3,-1,9,[0,-2,3,-1],'Beritanya tidak terbit. Bandejanya sekarang bagus, dan semua orang bertanya siapa yang bayar.']]},
 {k:'titipan',t:'Ada titipan di daftar tim daerah',w:['Founder Startup','Bapak Kompetitif'],s:['Anaknya semangat','Ranking berapa?'],b:'Namanya masuk pakai pulpen, di atas daftar yang diketik. Peringkatnya 412. Catatan di sampingnya: "titipan, tolong diperhatikan".',o:[
  ['Kembali ke data ranking',0,8,-7,[1,6,0,2],'Trekkr Leaderboard dibuka di layar besar. Tidak ada yang bisa menitip ke angka.'],
  ['Jadikan pembawa bola',0,1,3,[1,1,3,0],'Ternyata dia bahagia. Titipannya memang cuma ingin dekat lapangan.'],
  ['Loloskan',28,-7,16,[-2,-9,1,-3],'Kalah 6-0, 6-0 dalam 19 menit. Orang tuanya puas, fotonya bagus-bagus.']]},
 {k:'dualisme',l:2,t:'PDPI sekarang ada dua',w:['Pak Sekjen','Bapak Kompetitif'],s:['Kami yang asli','Kami lebih asli'],b:'Calon yang kalah melantik dirinya sendiri di restoran padang. Namanya "PDPI yang Sebenarnya". Logonya sama, cuma lebih miring.',o:[
  ['Undang tanding, pemenang diakui',-6,8,-3,[1,6,5,3],'Kalian menang 7-6 di set ketiga. Mereka langsung bergabung, lalu minta kursi.'],
  ['Rangkul, bagi jabatan',0,2,8,[0,-1,2,0],'Pengurus sekarang 112 orang. Rapat pleno harus memakai tribun.'],
  ['Balas-balasan surat',0,-7,3,[-1,-3,2,-2],'Sudah 31 surat. Materainya bisa untuk membangun satu court.']]},
 {k:'kongres',t:'Kongres luar biasa di kafe sebelah',w:['Pak Sekjen','Founder Startup'],s:['Cuma ngopi kok','Kita ganti siapa?'],b:'Empat belas pengurus ingin mengganti kamu. Rapat rahasianya bocor karena mereka memesan meja atas nama "Kudeta, 14 orang".',o:[
  ['Datang, buka laporan kerja',0,5,-6,[0,3,1,2],'Kamu presentasi 20 menit. Yang bertahan mendengarkan cuma barista, dan dia mendukungmu.'],
  ['Bayari kopinya',-3,1,4,[0,0,4,1],'Kudetanya batal. Mereka minta jadwal kudeta bulanan.'],
  ['Kasih jabatan wakil ketua semua',0,-3,10,[0,-2,1,-1],'Sekarang ada 14 wakil ketua. Yang jadi anggota tinggal kamu.']]},
 {k:'bantuan',t:'Bantuan 500 raket tertahan di gudang',w:['Pak Sekjen','Bocil Akademi'],s:['Stikernya belum jadi','Kapan, Om?'],b:'Raketnya siap dari bulan lalu. Belum dibagikan karena stiker wajahmu masih dicetak ulang. Yang pertama kurang senyum.',o:[
  ['Bagikan hari ini tanpa stiker',0,10,-6,[3,3,2,2],'Anak-anak main sampai magrib. Tidak ada yang tahu itu dari kamu, dan ternyata rasanya enak.'],
  ['Tunggu stikernya',0,-2,8,[-1,-2,0,-1],'Stikernya jadi. Ukurannya menutupi lubang raket, jadi semua servis terasa berat.'],
  ['Jual separuh lewat kasir',24,-6,16,[-2,-4,0,-3],'Tulisan "TIDAK DIPERJUALBELIKAN" kamu tutup dengan label harga. Labelnya transparan.']]},
 {k:'studi',l:2,t:'Studi banding ke Spanyol: 19 orang, 1 atlet',w:['Pak Sekjen','Selebgram'],s:['Ini tugas negara','Bawa koper kosong'],b:'Delegasinya lengkap: pengurus, keluarga pengurus, dan fotografer keluarga pengurus. Atletnya duduk dekat toilet pesawat.',o:[
  ['Balik: 8 pasang atlet, 1 pendamping',-20,11,-8,[1,7,0,2],'Mereka pulang membawa jurus baru. Pengurus yang batal berangkat membawa dendam.'],
  ['Kurangi jadi 9 orang',-10,3,3,[0,1,0,0],'Laporannya dua halaman: satu tentang padel, satu tentang harga sepatu.'],
  ['Berangkat semua',8,-4,16,[-1,-5,1,-3],'Hasil studinya: Spanyol jauh. Lampirannya 1.400 foto.']]},
 {k:'pujian',t:'40 akun memuji, salah ketiknya sama semua',w:['Wartawan','Anak SCBD'],s:['Copas, ya?','Ketau terbaik!'],b:'"Ketau PDPI terbaik sepanjnag masa." Empat puluh akun, menit yang sama, dan salah satunya masih memakai foto toko sprei.',o:[
  ['Bubarkan, minta maaf',0,3,-8,[1,2,2,2],'Permintaan maafmu disukai 12 ribu orang asli. Rasanya beda.'],
  ['Betulkan ejaannya',-2,-1,6,[0,-1,1,0],'Sekarang tulisannya "Ketua PDPI terbaik sepanjang masa". Tetap di menit yang sama.'],
  ['Tambah jadi 400 akun',-8,-3,12,[-1,-3,3,-2],'Tagarmu nomor satu. Isinya orang membahas kenapa tagarmu nomor satu.']]},
 {k:'tamu',t:'Tamu penting harus menang',w:['Founder Startup','Pak Sekjen'],s:['Saya jarang kalah','Ketua, tolong...'],b:'Main persahabatan. Pak Sekjen berbisik supaya skornya "dijaga". Tamunya baru saja memukul bola pakai gagang.',o:[
  ['Main jujur',0,5,-4,[1,5,1,2],'6-0. Dia diam lama, lalu daftar academy. Sekarang dia yang paling rajin.'],
  ['Pasangkan dengan pemain terbaik',0,2,1,[0,2,3,1],'Dia menang tanpa menyentuh bola. Pidato kemenangannya 25 menit.'],
  ['Ngalah dengan sopan',12,-3,9,[0,-5,2,-1],'Smash-nya mengenai kaca, kamu bertepuk tangan. Besoknya dana "pembinaan" cair, tanpa keterangan.']]},
 {k:'hibah',t:'Dana hibah cair sore, hangus tengah malam',w:['Pak Sekjen','Mbak Kasir'],s:['Pokoknya habiskan!','Toko sudah tutup, Pak'],b:'Kalau tidak terpakai, tahun depan jatahnya dipotong. Sekarang jam 7 malam. Pak Sekjen sudah membuka katalog kursi pijat.',o:[
  ['Net dan bola untuk klub daerah',0,11,-3,[2,4,1,2],'Dua puluh klub ditelepon malam itu. Sembilan mengira kamu penipu.'],
  ['Kembalikan',0,1,-12,[0,1,0,1],'Petugasnya panik. Formulir pengembalian belum pernah ada, jadi kamu yang diminta merancangnya.'],
  ['"Pusat latihan nasional", di court-mu',42,0,17,[1,-3,1,-1],'Rumputmu baru semua. Papan namanya cuma dipasang waktu ada pemeriksaan.']]},
 {k:'bentrok',t:'Final daerah bentrok dengan hajatan Pak Sekjen',w:['Pak Sekjen','Tim HRD'],s:['Tanggalnya cantik','Finalnya gimana?'],b:'Undangannya sudah disebar, 800 orang. Final juga sudah disebar, 64 pasangan. Tempatnya sama.',o:[
  ['Final jalan, hajatan geser',0,7,-4,[1,6,-1,2],'Jadwalnya sudah terkunci di turnamenpadel.com. Pak Sekjen kalah oleh sistem.'],
  ['Digabung saja',5,2,4,[1,-2,8,0],'Pengantin duduk di kursi wasit. Tamu bertepuk tangan tiap ada yang jatuh.'],
  ['Final diundur "karena cuaca"',0,-7,8,[-1,-7,0,-3],'Cuacanya cerah sekali. Enam puluh empat pasangan mengirim foto langitnya.']]},
 {k:'rekening',t:'Iuran klub masuk rekening pribadi',w:['Pak Sekjen','Wartawan'],s:['Biar cepat, Ketua','Atas nama siapa?'],b:'Rekening resminya "sedang maintenance" sejak tiga ketua lalu. Bendahara bilang uangnya aman, sambil memakai jam baru.',o:[
  ['Buat rekening resmi, umumkan saldo',0,6,-10,[0,3,1,3],'Untuk pertama kalinya klub tahu saldonya. Untuk pertama kalinya juga saldonya nyata.'],
  ['Minta bukti transfer tiap bulan',0,1,2,[0,0,0,0],'Bukti yang dikirim foto layar kalkulator.'],
  ['Pindahkan ke rekeningmu',26,-5,18,[-1,-4,0,-3],'"Sementara," katamu. Kata itu sekarang jadi nama grup WA-nya.']]},
 {k:'bonus',l:2,t:'Atlet juara, bonusnya "sedang diproses"',w:['Mantan Tenis','Pak Sekjen'],s:['Sudah delapan bulan','Tinggal paraf'],b:'Cek raksasanya sudah difoto. Uangnya belum. Teller bank menolak ceknya karena tidak muat lewat pintu.',o:[
  ['Talangi dari kas lapangan',-20,10,-5,[1,7,1,3],'Atletnya menangis. Kasirmu juga, untuk alasan yang berbeda.'],
  ['Cari sponsor untuk bonusnya',0,5,3,[0,3,1,1],'Cair penuh. Syaratnya mereka tidur memakai kaus sponsor.'],
  ['Potong biaya administrasi 30%',14,-7,15,[-1,-8,0,-4],'Rinciannya: cetak cek raksasa, sewa pintu lebih besar, dan lain-lain.']]},
 {k:'aturan',t:'Usul: bola keluar tetap masuk kalau Ketua yang pukul',w:['Pak Sekjen','Bapak Kompetitif'],s:['Demi wibawa','DEMI APA?'],b:'Pasal 14 ayat 3. Pengusulnya pengurus yang kemarin minta parkir gratis. Yang setuju sudah sebelas orang, dan kamu belum bilang tidak.',o:[
  ['Coret, sahkan aturan wasit',0,6,-6,[1,5,1,2],'Skor tetap tenis, garis tetap garis. Pengusulnya bertanya, "Parkirnya jadi, kan?"'],
  ['Berlaku hari ulang tahunmu saja',0,-1,4,[0,-3,5,0],'Kamu ulang tahun tiga kali tahun ini.'],
  ['Sahkan',0,-6,11,[-1,-9,3,-3],'Kamu belum terkalahkan. Lawanmu juga belum ada yang mau main lagi.']]},
 {k:'wasit',t:'Wasitnya Mas Udin, pemainnya binaanmu',w:['Mas Udin','Bapak Kompetitif'],s:['Saya netral, Bos','Itu siapa yang gaji?'],b:'Final tingkat daerah. Wasit aslinya terjebak macet, jadi panitia mencari orang netral. Mas Udin maju sambil memakai seragam lapanganmu.',o:[
  ['Tunggu wasit resmi',0,5,-5,[0,5,0,2],'Mulai dua jam terlambat. Tim binaanmu kalah tipis, dan seluruh tribun menyalamimu.'],
  ['Mas Udin, tapi ganti baju',0,0,4,[0,-2,4,0],'Dia adil sekali. Terlalu adil: timmu dihukum tiga kali, sebagian karena utang kopi.'],
  ['Biarkan saja',0,-5,12,[-1,-8,2,-2],'Semua bola timmu masuk, termasuk yang mendarat di parkiran.']]}];
// babak lanjutan program bulan ini (R.ktE) didahulukan; kalau tidak ada, satu intrik yang belum pernah muncul di masa jabatan ini
function intrikKt(){const k=ktG(),e=R&&R.ktE;if(e&&AGENDA[e]){R.ktE='';return adeganPd(AGENDA[e],e)}
 const sah=d=>(!d.l||d.l===k.l)&&(!d.when||d.when());let P=INTRIK.filter(d=>sah(d)&&!k.seen.includes(d.k));if(!P.length)P=[...INTRIK.filter(sah)].sort((a,b)=>k.seen.lastIndexOf(a.k)-k.seen.lastIndexOf(b.k)).slice(0,3);const d=P.find(x=>x.when&&!k.seen.includes(x.k))||one(P);k.seen=k.seen.filter(x=>x!==d.k);k.seen.push(d.k);return adeganPd(d)}
