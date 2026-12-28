// ---------- modal awal: selalu pas untuk biaya bangun dan 3 bulan operasi, jadi tidak ada sisa pinjaman yang menganggur
// Program ikut dihitung sebagai biaya operasi (PROGD, per court per bulan): ini klub olahraga, bukan kos-kosan
// D.sb: sumber sisa kebutuhan ('bank', 'inv', 'dua'). D.bank dan D.inv dihitung dari situ
const BLNKERJA=3,PROGD=20,MAKSP=10000,naik10=x=>Math.ceil(x/10-.001)*10;
const kerjaD=()=>{const g=Object.assign(fresh(),{asal:D.kota,loc:D.loc,jenis:D.jenis,courts:D.n,up:D.up});return sewaLahan(D.loc,D.n)+opsOf(g)+gajiOf(g)+PROGD*D.n},butuhD=()=>naik10(biaya()+BLNKERJA*kerjaD());
const sendiriD=()=>tabung()+(D.mobil?200:0),mertuaD=()=>D.mertua?Math.min(400,Math.max(0,butuhD()-sendiriD())):0,kurangD=()=>Math.max(0,butuhD()-sendiriD()-mertuaD());
function susunModal(){const k=kurangD(),b=D.sb==='bank'?Math.min(k,MAKSP):D.sb==='inv'?Math.max(0,k-MAKSP):naik10(k/2);D.bank=Math.min(b,k);D.inv=k-D.bank}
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
const TEGUR=[n=>`"Sudah ${n} bulan saya tidak terima setoran. Istri saya mengira saya bohong soal punya lapangan padel." Beliau minta dibuatkan surat keterangan, lengkap dengan stempel.`,
 n=>`"Sudah ${n} bulan saya tidak terima setoran. Saya buka laporanmu, isinya foto senja di court 1." Beliau tidak marah. Beliau cuma menaruh proposal dari orang yang mau membeli tempat ini.`,
 n=>`Om Investor datang membawa kalkulator dan kursi lipat sendiri. "${n} bulan tanpa setoran. Saya duduk di sini sampai ada yang masuk." Sejauh ini yang masuk baru kucing.`];
function cekInv(){if(G.invC===G.month)return false;const n=marahInv();if(n<SABAR.tegur)return false;G.invC=G.month;if(n>=SABAR.kudeta)return kudetaInv();if(n!==SABAR.tegur||G.invJ)return false;G.invJ=1;G.invK=G.month;ukur('investor',{aksi:'ditegur',bulan:G.month});snd('bad');
 ask('Om Investor minta ketemu',`${TEGUR[(G.invV=(G.invV||0)+1)%TEGUR.length](n)}\n\nKalau ${SABAR.kudeta} bulan beruntun tanpa setoran, kamu diganti.`,[
  ['Tunjukkan rencana program bulan ini',()=>{G.invR=n-1;semuaPuas(1);return'Untuk pertama kalinya beliau mengangguk. "Nah, ini baru klub olahraga. Yang kemarin itu kos-kosan pakai kaca." Kamu dapat tambahan waktu sebulan. Sekarang programnya harus benar-benar jalan.'}],
  ['Ajak beliau main, biar jatuh cinta lagi (Rp5 jt)',()=>{money(-5);if(Math.random()<.5){G.invR=n-1;return'Beliau menang 6-4 dan pulang dengan senang. Kamu dapat tambahan waktu sebulan. Lawannya sudah kamu titipi pesan.'}return'Beliau kalah 6-0, lalu bertanya berapa biaya court ini per jam, berapa yang kosong, dan kenapa. Kesabarannya tidak bertambah.'}],
  ['Bilang pasar lagi lesu',()=>'"Lapangan sebelah penuh." Kalian berdua menoleh ke jendela. Memang penuh.']],{w:['Om Investor','Juragan'],s:['Setoran saya mana?','Lagi otw, Om']});return true}
function kudetaInv(){const s=sisaW(G);ukur('investor',{aksi:'kudeta',bulan:G.month});snd('bad');
 ask('Rapat pemegang saham',`Rapatnya di court-mu sendiri, dan kamu tidak diundang. Agendanya satu: mengganti kamu. ${marahInv()} bulan tanpa setoran, dan modal ${rp(s)} belum kembali.`,[
  ...(G.cash>=s?[[`Kembalikan sisa modalnya (${rp(s)})`,()=>{G.cash-=s;hud();G.pinjam.bagi=G.pinjam.inv;G.invR=0;return'Rapatnya bubar. Beliau tetap dapat bagi hasil, tapi kursi beliau pindah ke barisan penonton.'}]]:[]),
  ['Serahkan kuncinya',()=>{$('modal').hidden=true;paused=false;last=0;ukur('bangkrut',{bulan:G.month-1,level:pangkat()+1,sebab:'kudeta'});mode='report';R=null;bust(1);return null}]],{w:['Om Investor','Mas Udin'],s:['Yang setuju, angkat raket','Saya cuma menyapu, Pak']});return true}

// bangkrut disimpan sebagai bangkrut: memuat ulang halaman membuka kartunya lagi, bukan mengulang bulannya
function bukaHabis(){R=null;mode='report';hud();tawarAkhirK()||bust()}
