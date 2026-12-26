// ---------- laporan pemain berhenti: penyebabnya diambil dari yang benar-benar terjadi bulan itu, bukan kalimat acak
// n: alasan, q: ucapan mereka (bergantian tiap bulan), o: obatnya
const PERGI={
 academy:{n:'Tidak tambah jago',q:['Setahun main, servis saya masih doa.','Lawan saya kursus. Saya kursus lihat dia menang.','Bandeja saya masih seperti menepuk nyamuk.']},
 papan:{n:'Tidak tahu posisinya',q:['Saya ini jago atau cuma percaya diri?','Menang terus lawan teman kantor. Itu prestasi atau jabatan?','Semua di sini mengaku Silver. Buktinya mana?']},
 regular:{n:'Tidak ada target minggu ini',q:['Main, pulang, main, pulang. Kayak ngantor.','Menang hari ini, minggu depan tidak ada yang ingat.','Lawan saya itu-itu saja. Bekalnya pun saya hafal.']},
 turnamen:{n:'Tidak ada yang dikejar',q:['Latihan terus. Buat apa, buat siapa?','Lemari piala saya isinya gelas bekas selai.','Sudah siap tanding. Tandingnya yang tidak ada.']},
 hidup:{n:'Urusan hidup',L:[['Istri bilang pilih. Saya pilih.','Semoga bahagia. Tidak ada obatnya.'],['Lutut saya bunyinya sudah seperti engsel pagar.','Cedera. Obatnya istirahat, bukan diskon.'],['Pindah dinas ke Sorong, Kak. Titip salam buat net.','Pindah kota. Tidak ada obatnya.'],['Baru punya bayi. Sekarang yang teriak malam-malam bukan saya.','Dia balik kira-kira 18 tahun lagi, bawa partner.'],['Skripsi saya ternyata belum selesai.','Doakan saja. Dosennya juga main padel.']]}};
const giliran=(L,x=0)=>L[(G.month+x)%L.length],ucapP=k=>giliran(PERGI[k].q);
const hargaR=v=>Math.round(v.price*(v.promo>0?.75:1)),palingMurah=()=>[...G.rival].sort((a,b)=>hargaR(a)-hargaR(b))[0];
const termurah=()=>G.rival.length?Math.min(...G.rival.map(v=>v.price*(v.promo>0?.75:1))):0;
// soal harga: menyebut pesaing termurah di area beserta tarifnya bulan ini
function pergiHarga(){const v=palingMurah(),c=v?hargaR(v):0,d=G.price-c,w=Math.round(fair()),mahal=G.price>w*1.1;
 return{n:d>0?'Pindah ke yang lebih murah':'Tarifnya kemahalan',q:d>0?giliran([`${v.n} cuma Rp${c} ribu, Kak. Di sini Rp${G.price} ribu. Prinsip.`,`Di ${v.n} Rp${c} ribu${v.promo>0?', lagi promo pula':''}. Selisihnya bisa buat bakso.`,`Saya sayang tempat ini. Tapi ${v.n} lebih murah Rp${d} ribu.`]):`Rp${G.price} ribu sejam? Itu sudah sama raketnya?`,
  o:(mahal?`Tarif wajarmu sekarang sekitar Rp${w} ribu. `:'')+(d>0?'Penyewa memang begitu. Yang punya tujuan jarang pindah.':'Turunkan sedikit, atau beri alasan untuk bayar segitu.')}}
// penyebab kesal per hal. q kosong: pakai keluhan di KOMEN, supaya sama dengan yang mereka ucapkan di lapangan
const matikan=k=>`Matikan aturan "${ATURAN[k].n}" di Rencana, kalau memang lebih banyak yang kesal.`;
const KELUH={
 macet:{n:'Court macet dibiarkan',q:['Dobel booking. Dua-duanya disuruh sabar.','Kucingnya diurus belakangan, kami juga.','Yang ngaret dibiarkan. Yang tepat waktu dihukum.'],o:()=>{const L=R.log,t=L.nGg-L.beres;return`${t} dari ${L.nGg} court macet tidak sempat diurus. ${G.up.resep?'Ketuk lebih cepat.':'Ketuk lebih cepat, atau pekerjakan Mbak Resepsionis galak.'}`}},
 telat:{n:()=>`${R.log.telat[0]}, kelamaan dibetulkan`,q:()=>KELUHR[R.log.telat[0]]||'Rusaknya sudah kami anggap dekorasi.',o:()=>`${R.log.telat.length} kerusakan kelamaan dibiarkan bulan ini. Ketuk court-nya begitu rusak${G.up.udin?'':', atau pekerjakan Mas Udin'}.`},
 tarif:{n:'Tarifnya kemahalan',o:()=>`Tarif wajarmu sekarang sekitar Rp${Math.round(fair())} ribu.`},
 court:{n:'Court-nya kurang bagus',o:()=>'Court lokal murah di depan, mahal di belakang. Imbangi dengan fasilitas.'},
 usang:{n:'Court-nya sudah tua',q:['Rumputnya botak, sama seperti saya. Tapi saya tidak disewakan.'],o:()=>`Kondisi court tinggal ${Math.round(G.kondisi)}%. Renovasi di Kantor Juragan.`},
 parkir:{n:'Kesal soal parkir',o:()=>`Parkirmu ${PARKIR[G.parkir].n}. Turunkan di Kantor Juragan.`},
 antre:{n:'Kelamaan antre',o:()=>G.up.tunggu?'Ruang tunggunya sudah ada. Yang kurang court-nya.':'Tambah court, atau minimal ruang tunggu ber-AC.'},
 tutup:{n:'Tutupnya kesorean',o:()=>'Jam malam dari warga. Lain kali jaga emosi warga sebelum mereka rapat.'},
 liar:{n:'Diperas tukang parkir liar',o:()=>G.liar==='jatah'?'Kamu yang memilih bayar jatah. Tukangnya jadi merasa resmi.':'Begitu dia muncul di jalan, ketuk sampai pergi.'},
 mentok:{n:'Tidak tahu naik level atau tidak',o:()=>'Obatnya: Liga Trekkr atau Trekkr Leaderboard.'},
 manja:{n:'Sudah terbiasa mewah',o:()=>'Standar mereka naik tiap bulan. Tambah fasilitas atau program yang belum pernah ada.'},
 turnamen:{n:'Court habis dipakai turnamen',o:()=>'Turnamen bikin ramai, tapi yang mau main biasa tersingkir. Beri jeda beberapa bulan.'},
 sirnas:{n:'Court habis dipakai Sirnus',o:()=>'Demi bangsa, tapi jangan tiap bulan.'},
 regular:{n:'Malam habis dipakai liga',o:()=>'Harga yang wajar. Yang ikut liga jauh lebih betah.'},
 academy:{n:'Siang penuh anak les',o:()=>'Harga yang wajar. Academy mengisi jam yang tadinya kosong.'},
 youth:{n:'Kalah sama anak kelas 5 SD',o:()=>'Tidak ada obatnya. Anaknya memang jago.'},
 papan:{n:'Malu peringkatnya kelihatan',o:()=>'Ajak ikut academy. Yang malu biasanya cuma butuh naik dua peringkat.'},
 komunitas:{n:'Terganggu acara komunitas',o:()=>'Jangan undang komunitas dua bulan berturut-turut.'},
 influ:{n:'Terganggu syuting influencer',o:()=>'Cukup sesekali. Yang datang karena konten jarang jadi member.'},
 promo:{n:'Promonya cuma siang',o:()=>'Orang kantor butuh alasan malam: liga, bukan diskon.'},
 prime:{n:'Jam pulang kantor dimahalkan',o:()=>'Harga prime menambah uang, juga menambah musuh. Imbangi dengan parkir atau ruang tunggu.'},
 neon:{n:'Silau lampu neon',o:()=>'Fotonya bagus, smash-nya meleset. Imbangi dengan liga.'},
 sponN:{n:'Nama liga jadi nama merek',o:()=>'Di kontrak berikutnya, tolak ganti nama.'},
 sponG:{n:'Kalah rebutan sama tamu sponsor',o:()=>'Di kontrak berikutnya, minta uang tunai, bukan main gratis.'},
 lounge:{n:'Merasa bukan VIP',o:()=>'Lounge memang bukan untuk semua. Beri yang lain alasan sendiri untuk balik.'}};
const KELUHR={'Baut lepas':'Pagarnya bunyi tiap kena bola. Saya kira perkusi.','Net sobek':'Bola saya lewat di tengah net. Poinnya buat siapa?','Lampu mati':'Separuh court gelap. Lawan saya selalu pilih sisi terang.','Rumput sobek':'Saya tersandung rumput, lalu ditertawakan rumputnya.','Kaca retak':'Kaca retak dari minggu lalu, saya kira itu dekorasi.'};
const nK=(o,...a)=>typeof o==='function'?o(...a):o;
// bobot tiap penyebab: seberapa kesal dikali seberapa banyak kelompoknya. Yang sudah punya baris sendiri (tujuan, harga) tidak dihitung dua kali
function sebabKesal(sudah=[]){const S={},L=R.log,w=GRUP;GK.forEach(g=>{for(const{k,d}of faktor(g))if(d<0)S[k]=(S[k]||0)-d*w[g].w[G.loc]});
 if(sudah.includes('harga'))delete S.tarif;if(sudah.includes('papan')||sudah.includes('regular'))delete S.mentok;if(S.manja)S.manja*=.4;
 const t=(L.nGg||0)-(L.beres||0);if(t>1)S.macet=t*.7;if((L.telat||[]).length)S.telat=L.telat.length*2;
 return Object.entries(S).filter(x=>x[1]>=.6).sort((a,b)=>b[1]-a[1])}
function isiSebab(k){const x=KELUH[k]||{};if(k.startsWith('d_'))return{n:'Masih kesal '+(NAMA[k]||'urusan kemarin'),q:(KOMEN[k]||[])[1]||'Saya masih ingat kejadian itu.',o:'Jawabanmu waktu itu masih diingat. Biasanya reda dalam sebulan.'};
 const q=x.q?Array.isArray(x.q)?giliran(x.q):nK(x.q):(KOMEN[k]||[])[1];return{n:nK(x.n)||'Kesal soal '+(NAMA[k]||'tempatnya'),q:q||'Pokoknya kurang sreg, Kak.',o:nK(x.o)||(ATURAN[k]?matikan(k):'Imbangi dengan hal yang mereka suka.')}}
function alasanPergi(){const W={};for(const k of KK)if(terbuka(k))W[k]=aktifK(k)?0:KUNCI[k].b*(1-nyala[k]());const c=termurah(),x=c?G.price/c-1:0;W.harga=(x>.08?Math.min(.3,.06+.35*x):0)+(G.price>fair()*1.1?.12:0);W.layanan=.45*(1-lim(rataPuas()/72,0,1));W.hidup=.05;
 const t=Object.values(W).reduce((a,b)=>a+b,0);return Object.entries(W).map(([k,w])=>({k,p:w/t})).filter(x=>x.p>=.08).sort((a,b)=>b.p-a.p).slice(0,3)}
const BOSAN='Mereka tidak bosan padel. Mereka bosan karena mainnya tidak ke mana-mana.';
// baris laporan. "Kesal dengan tempatnya" dipecah jadi paling banyak dua penyebab nyata
function barisPergi(){const A=alasanPergi(),ks=A.map(a=>a.k);return A.flatMap(({k,p})=>{
  if(KUNCI[k])return[{k,p,n:PERGI[k].n,q:ucapP(k),o:'Obatnya: '+KUNCI[k].n}];if(k==='harga')return[{k,p,...pergiHarga()}];if(k==='hidup'){const[q,o]=giliran(PERGI.hidup.L);return[{k,p,n:PERGI.hidup.n,q,o}]}
  const S=sebabKesal(ks).slice(0,2);if(!S.length)return[{k,p,n:'Kurang betah',q:'Tempatnya biasa saja, Kak. Saya juga.',o:'Belum ada yang bikin kesal, belum ada juga yang bikin kangen. Tambah fasilitas atau program.'}];
  if(S[1]&&(S[1][1]<S[0][1]*.35||A.length>2&&p<.12))S.pop();const j=S.reduce((s,x)=>s+x[1],0);return S.map(([s,w])=>({k,s,p:p*w/j,...isiSebab(s)}))}).sort((a,b)=>b.p-a.p)}
function kartuPergi(){if(G.pst||!R||!R.log)return'';const n=Math.round(R.log.kabur||0);
 if(n<1)return G.month>4&&G.member<8?`<div class="pg"><h3>Tidak ada yang berhenti bulan ini</h3><p class="note">Karena yang tersisa cuma Mas Udin, dan dia digaji.</p></div>`:'';
 const A=barisPergi().slice(0,n),J=A.map(x=>Math.max(1,Math.floor(n*x.p)));while(J.reduce((a,b)=>a+b,0)>n)J[J.indexOf(Math.max(...J))]--;
 return`<div class="pg"><h3>${n} pemain berhenti. Alasan terbanyak:</h3>${A.map((x,i)=>`<div><b>${x.n}</b><em>${J[i]} orang</em><span>"${x.q}"</span><small>${x.o}</small>${x.k==='academy'&&giliranAc()?`<p class="pgA">Kamu juga merasa begitu di lapangan beneran? ${tautP('academy','pergi','m')}</p>`:''}</div>`).join('')}<p>${KUNCI[A[0].k]?BOSAN:A[0].k==='harga'?'Yang datang karena murah akan pergi karena ada yang lebih murah.':A[0].k==='layanan'?'Tujuannya sudah ada. Sekarang tempatnya jangan bikin kesal.':'Pemainmu sudah punya tujuan. Yang pergi pun berjanji akan balik.'}</p></div>`}
