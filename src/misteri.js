// ---------- misteri "Siapa pengkhianatnya?": lima bab, satu bab tiap bulan, pelakunya beda tiap permainan
// Tiga petunjuk (wkt malam/ramai, isi uang/jadwal, tls rapi/berantakan) selalu menunjuk tepat satu orang. "kamu" tidak ada di daftar tersangka:
// kalau pelakunya kamu, jawaban yang benar adalah "Tidak ada yang cocok".
// G.ms: {x pelaku, n lapangan sebelah, b bab terakhir yang tampil, m bulan bab berikutnya, hl member yang hilang, s [salah tuduh], z 1 = ditutup, ep/epM kabar terakhir di Laporan, ag kabar lanjutan}
const MSR={mulai:3,rugi:.02,ulang:.6};
STAF.push({n:'Satpam Sebelah',h:'cap',hc:'#5b6478',sk:'#b97a4b',baju:'#5b6478',kumis:1});
const ORANG={
 udin:{n:'Mas Udin',wkt:0,isi:1,tls:1,d:'Pulang paling malam. Hafal jam kosong, karena harus mengepel. Daftar belanjanya tidak terbaca siapa pun.',a:'Dia dibayar gorengan, totalnya Rp42 ribu. "Masih lebih besar dari bonus Juragan."',p:'Pecat',j:'manajer'},
 kasir:{n:'Mbak Kasir',wkt:0,isi:0,tls:0,d:'Menutup kasir tiap malam. Tahu semua angka. Notanya bisa masuk pameran.',a:'Pacarnya kasir sebelah. Kamu kira mereka pacaran, ternyata audit.',p:'Pecat',j:'manajer'},
 coach:{n:'Coach',wkt:1,isi:1,tls:1,d:'Adanya cuma di jam ramai. Hafal jam les semua murid. Rapornya seperti resep dokter.',a:'Dia kerja di dua lapangan, dan mengaku setia di dua-duanya. Kata istrinya, memang begitu polanya.',p:'Pecat',j:'manajer'},
 bapak:{n:'Bapak Kompetitif',wkt:1,isi:1,tls:0,d:'Datang saat ramai, karena butuh penonton. Hafal jadwal main semua lawannya. Rekap skornya dijilid.',a:'Dia mau sebelah lebih kuat, biar menangnya berarti. Musim ini: menang 2, kalah 41, alasan 41.',p:'Coret dari member',j:'duta klub'},
 om:{n:'Om Investor',wkt:1,isi:0,tls:0,d:'Datang saat ramai, buat menghitung kepala. Yang dibaca cuma laba. Laporannya selalu pakai sampul.',a:'Dia modali kamu, dia modali sebelah. Kalian perang harga, dia makan malam dari dua-duanya.',p:'Blokir nomornya',j:'komisaris'},
 bank:{n:'Mas Bank',wkt:1,isi:0,tls:0,d:'Datang saat ramai, buat menghitung kepala. Yang dibaca cuma laba. Laporannya selalu pakai sampul.',a:'Dia menawari kamu pinjaman, dia menawari sebelah pinjaman. Kalian perang harga, dia makan bunga dari dua-duanya.',p:'Blokir nomornya',j:'komisaris'},
 kamu:{n:'Juragan',wkt:0,isi:0,tls:1}};
const BUKTI={wkt:['Bocornya selalu setelah lampu mati. Pantas ada yang rajin lembur tanpa minta uang lembur.','Bocornya siang bolong, di depan semua orang. Di negeri ini, itu justru paling aman.'],
 isi:['Dia tahu labamu sampai ke rupiahnya. Orang pajak saja belum.','Dia hafal jadwalmu seminggu penuh. Kamu sendiri masih tanya kasir.'],
 tls:['Tulisannya rapi, ada daftar isinya. Kerjaan orang ini di sini tidak pernah seniat itu.','Tulisannya "jatwal bulan ini, rahsia". Tiga hari kamu kira itu sandi.']};
const RINGKAS={wkt:['Bocornya malam, setelah lampu mati','Bocornya saat court ramai'],isi:['Yang bocor angka laba','Yang bocor jadwal'],tls:['Tulisannya rapi dan niat','Tulisannya cakar ayam']};
const tersangkaAwal=()=>['udin','kasir','coach','bapak',G.ms&&G.ms.o||(G.invT||G.pinjam&&G.pinjam.inv?'om':'bank')],tersangka=()=>tersangkaAwal().filter(k=>!G.ms.s.includes(k)),sblh=()=>(G.ms.n&&G.rival.some(v=>v.n===G.ms.n)?G.ms.n:'lapangan sebelah');
const petunjuk=k=>BUKTI[k][ORANG[G.ms.x][k]],PTJ=['wkt','isi','tls'],sudahPt=()=>PTJ.slice(0,Math.max(0,Math.min(3,G.ms.b-1))).map(k=>RINGKAS[k][ORANG[G.ms.x][k]]);
// member yang ikut bocor tiap bab; kembali kalau kasusnya terpecahkan
const bocorM=()=>Math.max(1,Math.round(G.member*MSR.rugi)),hilangMs=()=>{const n=Math.min(Math.floor(G.member),bocorM());G.member-=n;G.ms.hl+=n;return n?` ${n} member pindah ke ${sblh()}.`:''};
const BAB=[null,
 {t:'Promomu sudah tayang. Di sebelah.',w:['Mbak Kasir','Mas Udin'],s:['Itu promo kita, Bos!','Typo-nya juga sama'],b:()=>`Promomu baru tayang besok. Di ${sblh()} sudah tayang hari ini, lengkap dengan typo-nya.\n\nYang tahu cuma lima orang: ${tersangka().map(k=>ORANG[k].n).join(', ').replace(/, ([^,]+)$/,', dan $1')}.`,
  o:[['Kumpulkan semua orang',[2,3,-3,2],()=>'Lima orang duduk melingkar. Semuanya kaget. Kagetnya kompak, seperti sudah latihan.'],['Diam, pasang telinga',[-2,-1,2,1],()=>'Kamu pura-pura tidak tahu. Seisi lapangan juga pura-pura tidak tahu. Suasananya jadi sopan sekali.']],
  g:'Empat orang bilang "bukan saya". Satu bilang "bukan saya" sebelum ditanya.'},
 {t:'CCTV-nya merekam kucing',w:['Juragan','oren'],s:['Kamu lihat siapa?','Meong.'],b:()=>`Kameranya menghadap Si Oren, jadi pelakunya cuma terdengar. Tapi jamnya tercatat.\n\n${petunjuk('wkt')}`,
  o:[['Geser kameranya (Rp3\u00a0jt)',[1,3,-1,3],()=>{money(-3);return'Sekarang menghadap pintu kantor. Si Oren pindah ke depan pintu kantor.'}],['Interogasi kucingnya',[1,-3,5,-2],()=>'Dia minta didampingi tuna. Sampai kaleng ketiga, dia tetap menggunakan hak untuk diam.']],
  g:'Pemilik sebelah mengajak ngopi di parkiran. Katanya cuma mau tanya kabar.'},
 {t:'Pemilik sebelah keceplosan',w:['Pemilik Sebelah','Juragan'],s:()=>[ORANG[G.ms.x].isi?'Rabu sore kosong, ya?':'Labamu lumayan, ya','Kok kamu tahu?'],b:()=>`Baru satu teguk kopi, dia sudah keceplosan. Lalu buru-buru membahas cuaca.\n\n${petunjuk('isi')}`,
  o:[['Traktir lagi, biar lanjut (Rp1\u00a0jt)',[0,2,2,1],()=>{money(-1);return'Tiga gelas kemudian yang keceplosan malah kamu. Kopinya kamu juga yang bayar.'}],['Titip kabar palsu',[-3,2,-3,-1],()=>{const v=G.rival.find(v=>v.n===G.ms.n);if(v){v.q=Math.max(.7,v.q-.04);pasar()}return'Besoknya sebelah memasang spanduk "Padel Jam 3 Pagi, Pasti Ramai". Mas Udin tertawa. Kelima-limanya tertawa.'}]],
  g:'Ada kertas jatuh di dekat pagar sebelah. Kertasnya milik kantormu.'},
 {t:'Kertas di pagar sebelah',w:['Satpam Sebelah','Juragan'],s:['Bukan punya saya','Ini laporan siapa?'],b:()=>`Isinya rencana bulan depanmu, difotokopi dua kali. Satu arsip, satu buat yang di sana.\n\n${petunjuk('tls')}`,
  o:[['Tes tulisan semua karyawan',[2,3,-3,-3],()=>'Dua orang mendadak sakit tangan. Satu menulis pakai huruf cetak, sambil menatap matamu.'],['Simpan jadi barang bukti',[-1,-1,2,2],()=>'Kamu masukkan ke plastik klip, seperti di film. Plastiknya bekas gorengan.']],
  g:'Petunjuknya lengkap. Bulan depan kamu harus menunjuk satu orang, dan dia tahu itu.'}];
function mulaiMs(){const o=tersangkaAwal()[4],x=pilihP([...tersangkaAwal(),'kamu'],k=>'m:'+k);catatP('m:'+x);const L=G.rival.filter(v=>!v.mega);G.ms={x,o,n:L.length?one(L).n:'',b:0,m:G.month,hl:0,s:[],z:0}}
// di tengah bulan, menempati giliran drama. true kalau tampil
function misteriT(){if(G.pst||sultanK()||G.month<MSR.mulai)return false;if(!G.ms){if(!G.rival.length)return false;mulaiMs()}const M=G.ms;if(M.z||G.month<M.m)return false;if(M.b>=4)return tuduhT();
 const n=M.b+1,B=BAB[n];M.b=n;M.m=G.month+1;M.lb=G.month;
 ask(isiD(B.t),B.b(),B.o.map(([l,p,f],i)=>[l,()=>{const h=f();puasI(...p);const r=hilangMs();if(n===2)catatJj('interogasi',i);ukur('misteri',{bab:n,pilihan:i+1});return h+r}]),{w:B.w,s:isiD(B.s)});return true}
// bab 5: tombolnya berupa kartu orang, supaya petunjuk bisa dicocokkan di satu layar
function tuduhT(){const M=G.ms,L=tersangka(),dua=M.s.length;M.lb=G.month;
 ask(dua?'Tunjuk lagi. Ini yang terakhir.':'Siapa pengkhianatnya?',sudahPt().map((x,i)=>`${i+1}. ${x}.`).join('\n'),[...L.map(k=>[ORANG[k].n,()=>jawabMs(k)]),...(M.s.includes('kamu')?[]:[['Tidak ada yang cocok',()=>jawabMs('kamu')]])]);
 $('mbox').querySelectorAll('.btn.ch').forEach((b,i)=>{const k=L[i];b.classList.add('alt','org3');b.innerHTML=k?`${imgMuka(ORANG[k].n)}<span><b>${ORANG[k].n}</b><small>${ORANG[k].d}</small></span>`:'<span><b>Tidak ada yang cocok</b><small>Kelimanya punya alibi. Berarti ada orang keenam.</small></span>'});pasangMuka($('mbox'));return true}
const tutupMs=t=>{Object.assign(G.ms,{z:1,ep:t,epM:G.month+1})},pulihMs=()=>{const n=G.ms.hl;G.member+=n;G.ms.hl=0;return n?` ${n} member yang bocor balik lagi.`:''};
function jawabMs(k){const M=G.ms,O=ORANG[M.x],T=ORANG[k],benar=k===M.x;ukur('misteri',{bab:5,hasil:benar?'benar':'salah',pelaku:M.x,coba:M.s.length+1});
 if(benar&&k==='kamu'){ask('Pelakunya kamu sendiri',`Semua karyawan dikumpulkan, buktinya diputar, dan yang muncul akunmu. Tiap malam kamu pamer omzet, promo, sampai sandi Wi-Fi di story. Caption-nya: "Kerja dalam diam."`,[
   ['Minta maaf, traktir gorengan (Rp2\u00a0jt)',()=>{money(-2);puasI(4,3,5,4);nama(4);const r=pulihMs();tutupMs('Pelakunya kamu sendiri. Akunmu sekarang digembok, sandi Wi-Fi-nya sudah diganti.');return'Gorengannya habis dalam 3 menit. Mbak Kasir minta sandi akunmu, buat jaga-jaga.'+r}],
   ['"Akun saya dibajak"',()=>{puasI(-3,-2,3,-3);nama(-3);const r=pulihMs();tutupMs('Pelakunya kamu sendiri, dan semua orang tahu itu.');return'Tidak ada yang percaya. Caption-nya terlalu khas kamu.'+r}],
   ['Jadikan konten',()=>{puasI(-1,-5,6,-2);nama(8);const r=pulihMs();tutupMs('Pelakunya kamu sendiri. Videonya sudah ditonton 300 ribu orang.');return'Videonya lebih ramai dari lapangannya. Sebelah ikut membagikan.'+r}]],{w:['Mbak Kasir','Juragan'],s:['Ini akun siapa, Bos?','...saya bisa jelaskan']});return null}
 if(benar){const N=O.n;ask(`${N} mengaku`,O.a,[
   [O.p,()=>{puasI(2,5,-4,3);nama(3);const r=pulihMs();tutupMs(`Pelakunya ${N}. Sekarang dia ${O.j} di ${sblh()}.`);return`Besoknya dia jadi ${O.j} di ${sblh()}, bayarannya dua kali lipat. Ternyata berkhianat itu jenjang karier.${O.j==='manajer'?' Minggu depannya dia balik. Di sana disuruh kerja.':''}`+r}],
   ['Maafkan',()=>{puasI(5,-3,6,1);const r=pulihMs();tutupMs(`Pelakunya ${N}. Sudah dimaafkan, belum tentu sudah berhenti.`);M.ag={t:'maaf',m:G.month+2};return'Dia menangis, kamu menangis. Sambil menangis, dia memfoto laporanmu.'+r}],
   ['Jadikan agen ganda (Rp5\u00a0jt)',()=>{money(-5);puasI(-2,4,-1,-1);const r=pulihMs();tutupMs(`Pelakunya ${N}. Sekarang dia bekerja untukmu. Dan untuk ${sblh()}.`);M.ag={t:'ganda',m:G.month+2};return'Sekarang dia membohongi dua bos sekaligus. Akhirnya bakatnya terpakai.'+r}]],{w:[N,'Juragan'],s:['Saya khilaf, Bos','Khilaf kok berkala']});return null}
 M.s.push(k);const habis=M.s.length>1,sx=k==='kamu'?'Semua lega, terutama satu orang.':`${T.n} menangis. Netizen membela dia. Kamu bikin video minta maaf pakai kemeja putih. Yang merekam: pelaku aslinya.`;nama(-5);
 if(!habis){M.m=G.month+1;puasI(-2,-3,1,-2);return`${k==='kamu'?'Bukan itu jawabannya. ':'Salah orang. '}${sx}${hilangMs()} Bulan depan kamu masih punya satu kesempatan.`}
 M.hl=0;puasI(-2,-3,2,-2);tutupMs(M.x==='kamu'?'Pelakunya ternyata kamu sendiri, lewat story yang kamu unggah tiap malam.':`Pelakunya ${O.n}. Dia mengaku sendiri, karena kasihan melihatmu.`);
 return M.x==='kamu'?'Salah lagi. Mbak Kasir akhirnya memutar buktinya: story-mu sendiri, tiap malam, lengkap dengan omzet. Caption-nya: "Kerja dalam diam."':`Salah lagi. ${O.n} akhirnya mengaku sendiri, karena kasihan. ${O.a} Member yang bocor tidak balik.`}
// akhir bulan: kelanjutan yang dimaafkan atau dijadikan agen ganda. Hasilnya diundi, jadi tidak selalu sama
function bulanMs(){const M=G.ms;if(!M||!M.ag||G.pst||G.month<M.ag.m)return;const g=M.ag.t==='ganda',ok=Math.random()<MSR.ulang,N=ORANG[M.x].n,n=bocorM()*2,v=G.rival.find(v=>v.n===M.n);M.ag=null;
 if(g&&ok){G.member+=n;nama(3);if(v)v.q=Math.max(.7,v.q-.08);M.ep=`Berkat kabar palsu dari ${N}, ${sblh()} membuka kelas jam 3 pagi. ${n} membernya daftar di tempatmu.`}
 else if(g){G.member=Math.max(0,G.member-n);nama(-6);M.ep=`${N} ketahuan jadi agen ganda. ${sblh()[0].toUpperCase()+sblh().slice(1)} membacakan chat kalian di depan member. ${n} member pindah.`}
 else if(ok){semuaPuas(3);M.ep=`${N} datang minta kasbon. Ternyata sebelah berhenti membayar, jadi sekarang dia setia lagi.`}
 else{G.member=Math.max(0,G.member-n);M.ep=`Bocor lagi, orangnya sama. Kali ini ${N} mengirimimu undangan syukurannya. ${n} member pindah.`}
 M.epM=G.month;ukur('misteri',{bab:6,hasil:(g?'ganda':'maaf')+(ok?'_baik':'_buruk')})}
// berkas kasus di Laporan: petunjuk yang sudah terkumpul, ditutup satu kalimat menggantung
function kartuMs(){const M=G.ms;if(!M||G.pst)return'';if(M.z)return M.epM===G.month?`<div class="msb"><small>Kasus orang dalam</small><p class="gt">${M.ep}</p></div>`:'';if(!M.b)return'';
 const L=sudahPt(),salah=M.s.length?'Yang kamu tunjuk bukan pelakunya. Yang asli ikut menghibur dia.':'',baru=M.lb===G.month-1;return`<div class="msb"><small>Kasus orang dalam, bab ${M.b} dari 5</small>${L.length?`<ol>${L.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}<p class="gt">${salah||(baru?BAB[M.b].g:'Bulan ini tenang. Terlalu tenang.')}</p></div>`}
