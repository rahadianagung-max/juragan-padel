// ---------- masalah juragan: hasil riset keluhan pemilik lapangan di Threads. Menetap sampai dibereskan, makin lama makin parah.
// d: pengunjung turun, malam: hanya malam, ops: biaya operasional naik, rusak: biaya perbaikan naik, fama: nama lebih cepat dilupakan
// brt: masalah berat, baru muncul mulai level 3
// lawan: program yang meredam, dan membereskan setelah sebulan jalan (kecuali lama: hilang sendiri). o: [tulisan, biaya, jalankan, hasil, 1 = cuma menunda]
const MASALAH={
 sembunyi:{n:'Tidak kelihatan dari jalan',t:'Court-mu bagus, parkirannya luas, dan tidak ada yang tahu. Google Maps mengantar orang ke tukang las sebelah.',d:.11,o:[
  ['Pasang papan nama besar',()=>25,()=>nama(4),'Papan namamu menyala sampai dua kelurahan. Tukang las ikut dapat pelanggan.'],
  ['Tebang pohon di depan gerbang',()=>3,()=>{G.pohon=G.month},'Sekarang kelihatan jelas dari jalan. Oleh pelanggan, dan oleh petugas dinas pertamanan.',0,'Murah, tapi sepertinya itu bukan pohonmu']]},
 pohon:{x:1,n:'Pohonnya ternyata milik kota',t:'Wali kota datang sendiri, berdiri di depan tunggul, lalu diam 40 detik di depan kamera. Videonya sudah ke mana-mana.',d:.12,fama:.97,o:[
  ['Bayar denda dan tanam 10 pohon',()=>45,()=>nama(5),'Sepuluh pohon ditanam. Yang paling kecil diberi namamu, dan warga rajin menyiraminya.'],
  ['Pasang pohon plastik',()=>4,()=>nama(-4),'Dari jauh lumayan. Dari dekat ada label harganya.',1]]},
 kaca:{brt:1,n:'Kaca pasangan kontraktor murah',t:'Kata kontraktornya kaca ini kuat. Kata kaca ini, kontraktornya bohong.',rusak:.7,when:()=>G.jenis!=='spanyol',o:[
  ['Ganti kaca sesuai standar',()=>G.courts*9,()=>semuaPuas(2),'Kaca baru, bolanya memantul lurus. Pemain kehilangan satu alasan kalah.'],
  ['Tempel stiker "Jangan smash"',()=>1,()=>semuaPuas(-2),'Dipatuhi semua orang yang memang tidak bisa smash.',1]]},
 jenuh:{n:'Semua lahan kosong jadi lapangan padel',t:'Bekas kolam lele, bekas showroom, bekas kebun singkong. Semuanya sekarang "Padel Club".',d:.12,lama:3,lawan:['komunitas','regular'],o:[
  ['Kirim hadiah buat member setia',()=>G.courts*6,()=>{G.member+=4},'Kausnya dipakai main di tempat sebelah. Tetap promosi juga namanya.']]},
 medsos:{n:'Akun lapangan mati suri',t:'Postingan terakhirmu "Segera Dibuka!" dengan tiga tanda seru. Kamu sudah buka berbulan-bulan.',d:.05,fama:.965,when:()=>G.month>4&&!G.up.medsos,beres:()=>G.up.medsos,o:[
  ['Pekerjakan Mbak Admin medsos (gaji Rp5 jt/bln)',()=>20,()=>{G.up.medsos=1},'Hari pertama dia balas 340 komentar. Semuanya diawali "Halo kak".'],
  ['Serahkan ke keponakan',()=>2,()=>nama(2),'Dia bikin 14 video joget. Court-nya kelihatan di satu video, sedikit.',1]]},
 lampu:{brt:1,n:'Lampunya boros',t:'Tagihan listrikmu datang bersama petugasnya. Dia mau kenalan langsung.',ops:.12,o:[
  ['Ganti semua lampu ke LED',()=>G.courts*12,()=>semuaPuas(1),'Lebih terang, lebih hemat. Petugas listrik pamit dengan mata berkaca-kaca.'],
  ['Nyalakan separuh lampu',()=>0,()=>semuaPuas(-4),'Suasananya romantis. Bolanya hilang, tapi romantis.',1]]},
 booking:{n:'Booking-nya ribet',t:'Isi formulir, kirim bukti transfer, lalu tunggu balasan "siap kak" yang datangnya tiga jam kemudian.',d:.1,o:[
  ['Rapikan jadi satu pintu',()=>22,()=>semuaPuas(2),'Booking selesai dalam 20 detik. Admin punya waktu makan siang untuk pertama kalinya.'],
  ['Admin begadang jawab chat',()=>4,()=>semuaPuas(-1),'"Siap kak" sekarang datang 40 menit kemudian. Kadang isinya cuma "siap".',1]]},
 pok:{brt:1,n:'Suara "pok" direkam warga',t:'Warga merekam bunyi bola jam 10 malam, lalu mengunggahnya. Ada yang bikin remix-nya, dan enak.',d:.2,malam:1,when:()=>G.loc==='permukiman'&&!G.up.redam,beres:()=>G.up.redam,o:[
  ['Pasang peredam suara',()=>90,()=>{G.up.redam=1;warga(-30)},'Bunyi "pok" jadi "puk". Remix-nya kehilangan bahan baku.'],
  ['Mundurkan court satu meter',()=>15,()=>warga(-15),'Suaranya ikut mundur satu meter. Warga mengapresiasi usahanya.',1]]},
 host:{brt:1,n:'Host mabar lebih untung darimu',t:()=>`Dia sewa court dua jam Rp${G.price*2} rb, lalu menjual slotnya sampai terkumpul Rp${Math.round(G.price*5/10)*10} rb. Listriknya kamu yang bayar, sepatu barunya dia yang pakai.`,d:.14,malam:1,when:()=>G.member>=12,o:[
  ['Bikin mabar resmi sendiri',()=>16,()=>{G.member+=3},'Slotnya habis, harganya wajar. Host lama ikut daftar, bayar penuh.'],
  ['Minta setoran dari host',()=>-5,()=>semuaPuas(-3),'Dia setor. Lalu harga slotnya naik, dan pemain mengira itu idemu.',1]]},
 sewa:{n:'Cuma jadi tukang sewa lapangan',t:'Orang datang, main, pulang, lupa. Tidak ada alasan balik ke sini selain kebetulan lewat.',d:.1,when:()=>G.month>3&&!['academy','papan','regular','turnamen'].some(adaP),lawan:['academy','papan','regular','turnamen'],o:[]},
 jarang:{n:'Pemain mulai jarang datang',t:'Dulu main tiap hari, sekarang seminggu dua kali. Katanya mau "fokus keluarga". Keluarganya juga kaget.',d:.12,when:()=>G.member>=20,lawan:['regular','turnamen'],o:[
  ['Kirim voucher "Kami kangen"',()=>G.courts*3,()=>semuaPuas(1),'Voucher dipakai. Yang datang malah mantannya member itu.',1]]}};
// program sedang jalan (di layar Rencana, progB masih berisi program bulan lalu)
function adaP(k){return k==='papan'?!!G.papan:k==='academy'?!!jalan(k)||!!(R&&(G.progB||{})[k]):!!(G.progB||{})[k]}
const parahM=x=>1+Math.min(3,Math.max(0,G.month-x.m))*.2;
const redamM=(x,L)=>(MASALAH[x.k].lawan||[]).some(k=>L?L.includes(k)||(tetapP(k)&&adaP(k)):(mode!=='plan'||R||tetapP(k))&&adaP(k));
const kuatM=(x,L)=>parahM(x)*(redamM(x,L)?.35:1);
const jmlM=(g,s)=>(g.mas||[]).reduce((t,x)=>t+(MASALAH[x.k][s]||0)*kuatM(x),0);
const kaliM=h=>(G.mas||[]).reduce((t,x)=>{const p=MASALAH[x.k];return p.d&&(!p.malam||h>=18)?t*(1-p.d*kuatM(x)):t},1);
const opsM=g=>1+jmlM(g,'ops'),rusakM=g=>1+jmlM(g,'rusak'),famaM=()=>(G.mas||[]).reduce((t,x)=>t*(MASALAH[x.k].fama||1),1);
// awal bulan: yang sudah beres dicoret, lalu mungkin datang yang baru
function pilihMasalah(){G.masM=G.month;G.masB=[];G.mas=(G.mas||[]).filter(x=>{const p=MASALAH[x.k],b=x.m<G.month&&(p.beres&&p.beres()||(p.lama?G.month-x.m>=p.lama:(p.lawan||[]).some(adaP)));if(b)G.masB.push(x.k);return!b});
 if(G.pohon&&G.month>G.pohon){G.pohon=0;G.mas.push({k:'pohon',m:G.month});return}
 if(G.month<3||G.mas.length>=(lvl()>=3?2:1)||Math.random()>.5)return;
 const L=Object.keys(MASALAH).filter(k=>{const p=MASALAH[k];return!p.x&&!(p.brt&&lvl()<3)&&!G.mas.some(x=>x.k===k)&&!G.masB.includes(k)&&!(G.masL||[]).includes(k)&&(!p.when||p.when())});if(!L.length)return;
 const k=one(L);G.mas.push({k,m:G.month});G.masL=[...(G.masL||[]),k].slice(-6)}
function efekM(x,L){const p=MASALAH[x.k],v=n=>Math.round(n*kuatM(x,L)*100),o=[];if(p.d)o.push(`${p.malam?'Pengunjung malam':'Pengunjung'} turun ${v(p.d)}%`);if(p.ops)o.push(`biaya operasional naik ${v(p.ops)}%`);if(p.rusak)o.push(`biaya perbaikan court naik ${v(p.rusak)}%`);if(p.fama)o.push('namamu lebih cepat dilupakan');const s=o.join(', ');return s[0].toUpperCase()+s.slice(1)}
const sisaKas=L=>G.cash-L.reduce((s,k)=>s+hargaBuka(k),0);
function kartuMasalah(L){const B=(G.masB||[]).map(k=>MASALAH[k].n),kas=sisaKas(L);
 return(B.length?`<div class="kbr redam"><small>Masalah beres</small><h3>${B.join(', ')}</h3></div>`:'')+(G.mas||[]).map((x,i)=>{const p=MASALAH[x.k],r=redamM(x,L),lw=(p.lawan||[]).filter(terbuka).map(k=>PROG[k].s||PROG[k].n),u=G.month-x.m;
  return`<div class="kbr mas ${r?'redam':''}"><small>${p.brt?'Masalah berat':'Masalah juragan'}${u?`, sudah ${u} bulan`:''}</small><h3>${p.n}</h3><p>${isiD(p.t)}</p><p><b>${efekM(x,L)}.</b> ${p.lama?`Reda sendiri dalam ${p.lama-u} bulan.`:u<3?'Makin parah tiap bulan dibiarkan.':'Sudah separah-parahnya.'}</p>${lw.length?`<p class="lw">${r?`Sudah diredam${p.lama?'':', beres bulan depan'}.`:`Bisa ${p.lama?'diredam':'dibereskan'} dengan: ${lw.join(' atau ')}.`}</p>`:''}${p.o.map(([l,c,,,t,ct],j)=>{const h=c(),off=h>kas||t&&x.a;return`<button data-ms="${i}.${j}" ${off?'disabled':''}><b>${l}</b><em>${t&&x.a?'Sudah dicoba':h>0?rp(h):h<0?'+'+rp(-h):'Gratis'}</em><span>${ct?ct:t?'Cuma menunda, efeknya balik ke awal':'Langsung beres'}</span></button>`}).join('')}</div>`}).join('')}
function pasangMasalah(L){$('plan').querySelectorAll('[data-ms]').forEach(b=>b.onclick=()=>{const[i,j]=b.dataset.ms.split('.').map(Number),x=G.mas[i],[,c,f,h,t]=MASALAH[x.k].o[j],v=c();if(v>sisaKas(L)||t&&x.a)return;
 G.cash-=v;f();if(t){x.a=1;x.m=G.month}else G.mas.splice(i,1);snd(t?'pok':'seru');const m=$('mbox');m.innerHTML=`<h2>${v>0?rp(-v):v<0?'+'+rp(-v):'Oke, Juragan'}</h2><p>${h}</p><button class="btn">Lanjut</button>`;$('modal').hidden=false;m.querySelector('.btn').onclick=()=>{$('modal').hidden=true;rencana()}})}
// investor yang menghitung balik modal di kertas tisu
EVENTS.push({k:'roi',t:'Investor hitung balik modal',b:'"Dua tahun balik modal, kan?" Hitungannya ditulis di tisu. Di situ tidak ada listrik, gaji, perawatan, atau hujan.',when:()=>G.inv>0&&!G.owe,
 o:[['Tunjukkan hitungan yang jujur',()=>{nama(-2);return'Dia diam lama, lalu minta tisu baru. Setidaknya sekarang listrik sudah ditulis.'}],['Janji dua tahun, minta tambahan (+Rp30 jt)',()=>{money(30);G.owe=8;return'Kas +Rp30 jt. Lima bulan ke depan dipotong Rp8 jt per bulan, dan tisunya dilaminating.'}]]});
