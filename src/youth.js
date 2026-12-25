// ---------- youth academy: terbuka setelah academy jalan 3 bulan. Anak-anak berlatih sore hari
// Hasilnya tiga: ada yang jadi atlet junior, orang tua yang mengantar ikut main, dan sesekali satu keluarga besar memesan court.
// G.acB = sudah berapa bulan academy jalan di tempat ini, G.anak = murid, G.atlet = atlet junior binaan. Di cabang: v.acB, v.yt, v.anak, v.atlet
const YT={bln:3,iuran:.33,awal:8,per:11};
PROG.youth={n:'Youth academy',s:'Youth',c:25,w:0,cd:0,g:9,col:'#e06a00',d:'Kelas anak tiap sore. Ada yang jadi atlet, dan orang tua yang mengantar pelan-pelan ikut beli raket. Gaji coach anak Rp9 jt/bulan.',e:'Mengisi sore, mencetak atlet, orang tua ikut main',
 p:['Anak cepat bisa kalau latihannya rutin','Orang tuanya juga. Mau latihan padel sungguhan, bukan cuma lewat game? Cek ke sini.',PROG.academy.p[2],PROG.academy.p[3]]};
RASA.youth=[10,-5,7,-3];NAMA.youth='youth academy';KOMEN.youth=['Anak saya les, saya ikut main. Sekarang dia yang nunggu saya.','Kalah 1-6 sama anak kelas 5 SD. Dia minta maaf.'];
for(const[k,a,b]of[['jakarta',['Anak aye nyang les, aye nyang ketagihan.','Anak les, saya yang ketagihan'],['Kalah ame anak SD. Malu aye, Bang.','Kalah sama anak SD, malu']],['makassar',["Anakku les, saya ji yang ketagihan.",'Anak les, saya yang ketagihan'],["Kalah ka' sama anak SD, minta maaf mi lagi.",'Kalah sama anak SD']],['bandung',['Budak les, abdi nu katagihan.','Anak les, saya yang ketagihan'],['Éléh ku budak SD, manéhna ménta hampura.','Kalah sama anak SD']],['surabaya',['Anakku sing les, aku sing ketagihan, rek.','Anak les, saya yang ketagihan'],['Kalah karo arek SD. Isin aku, rek.','Kalah sama anak SD, malu']],['bali',['Panak tiange les, tiang ane nagih.','Anak les, saya yang ketagihan'],['Kalah ajak anak SD. Lek atin tiange.','Kalah sama anak SD, malu']]]){LOGAT[k].k['youth+']=a;LOGAT[k].k['youth-']=b}
// simpanan lama belum mencatat lama academy, jadi dikira-kira dari jumlah muridnya
const kiraBln=m=>lim(Math.floor((m-4)/9),0,YT.bln);
const blnAc=()=>G.acB==null?(G.acB=jalan('academy')?kiraBln(G.murid):0):G.acB;
const jamAnak=h=>h>=15&&h<18,isiAnak=()=>.3+G.anak/22,porsiAnak=()=>Math.min(.7,isiAnak()/G.courts*1.3);
// kelas anak ditambah orang tua yang menyewa court sebelah sambil menunggu
const butuhAnak=()=>Math.min(G.courts*.5,isiAnak())+G.anak*.012;
const tumbuhAnak=()=>{G.anak=lim(G.anak+(.7+G.fame/45)*(G.rating/4),0,YT.per*G.courts);const o=G.anak*.055;G.member+=o;return o};
const iuranY=()=>jalan('youth')?G.anak*YT.iuran:0;
const tolakYouth=L=>!jalan('academy')?'Butuh academy':blnAc()<YT.bln?`Academy ${blnAc()}/${YT.bln} bulan`:'';
function mulaiYouth(){G.anak=YT.awal;G.ytM=G.month;say('Delapan anak datang. Yang ikut turun dari mobil ada 21 orang.')}
function tutupYouth(){G.prog=G.prog.filter(p=>p.k!=='youth');G.anak=0}
// akhir bulan: hitung umur academy, sebut hasil youth, lalu siapkan satu cerita untuk bulan depan
function bulanYouth(L){const b=blnAc();G.acB=jalan('academy')?b+1:0;if(G.acB===YT.bln&&!jalan('youth'))L.hasil.push(terbuka('youth')?'Academy genap 3 bulan, youth academy sudah bisa dibuka':`Academy genap 3 bulan. Youth academy terbuka di level ${FITUR.youth}`);if(!jalan('youth'))return;
 if(G.atlet)nama(1.5*Math.min(3,Math.ceil(G.atlet/2)));if(L.ortu>=1)L.hasil.push(`Youth academy: ${Math.round(G.anak)} anak, ${Math.round(L.ortu)} orang tua jadi member`);
 if(!G.ekor.some(e=>YK.includes(e.k)||YJ.includes(e.k))&&Math.random()<.8){const s=G.ytL||[],P=[...YK,...(!G.pst&&tim().length?YJ:[])].filter(k=>!s.includes(k)&&(k!=='atletjr'||G.month-(G.ytM||0)>=1&&G.anak>=12)),k=P.includes('atletjr')&&Math.random()<.5?'atletjr':one(P.length?P:YK.slice(1));G.ytL=[...s,k].slice(-5);G.ekor.push({k,m:G.month+1})}}
const YK=['atletjr','keluarga','nunggu','pagar','kelupaan','jersey'];
DRAMA.push(
 {k:'atletjr',x:1,n:'calon atlet junior',t:'Anak kelas 5 menang lawan pelatihnya',w:['Bocil Akademi','Mantan Tenis'],s:['Lagi, Coach?','Aku ada rapat'],b:'Skornya 6-1. Coach bilang tadi mengalah. Mukanya tidak bilang begitu. Ibunya bertanya pelan, "Ini serius bisa jadi atlet?"',km:['Ada atlet junior latihan di sini. Saya minta foto sebelum mahal.','Anaknya jago, bapaknya jadi manajer dadakan.'],o:[
  {l:'Biayai ke turnamen junior',c:-12,f:()=>{R.jw=Math.random()<.75;if(R.jw){lahirJr();nama(12)}else nama(3)},p:[5,6,3,1],h:()=>R.jw?'Pulang bawa piala! Tempatmu disebut di podium, lalu dia minta es krim. Dia langsung dicarikan pasangan dan masuk tim atlet.':'Kalah di semifinal, menangis 4 menit, lalu bertanya kapan latihan lagi. Mental atlet sudah ada.'},
  {l:'Latihan bareng pemain liga dulu',f:()=>{R.jw=Math.random()<.45;if(R.jw){lahirJr();nama(5)}},p:[4,-2,2,0],h:()=>R.jw?'Tiga bapak-bapak kalah berturut-turut. Dua bulan kemudian dia dapat pasangan dan masuk tim junior.':'Bapak Kompetitif kalah 4-6, lalu menyalahkan matahari. Mainnya jam 7 malam.'},
  {l:'Suruh fokus PR dulu',p:[-2,-5,2,3],h:'Dia mengerjakan PR di pinggir court. Semua contoh soalnya tentang bola.'}]},
 {k:'keluarga',x:1,n:'acara keluarga besar',t:'Satu keluarga besar pesan court',w:['Pasutri','Geng Arisan'],s:['Opa servis dulu!','Risolesnya mana?'],b:'Awalnya cuma mengantar les. Sekarang datang kakek, nenek, empat om, dan tante penjaga risoles. Para om bilang "mabar santai", lalu ganti sepatu.',km:['Opa menang 6-4 lawan om. Warisannya aman.','Mau main, courtnya dipakai arisan keluarga.'],o:[
  {l:'Buat paket acara keluarga',c:9,f:()=>{G.member+=5},p:[5,-6,9,-2],h:'Kakek-nenek lawan cucu, 6-3 untuk kakek-nenek. Katanya rahasianya tidak lari. +5 member, semuanya om.'},
  {l:'Gratiskan buat kakek nenek',f:()=>{G.member+=3;nama(6)},p:[6,-3,9,1],h:'Foto Oma melakukan bandeja sambil pegang tas menyebar ke 14 grup keluarga. +3 member.'},
  {l:'Tolak, court buat member',p:[-6,6,-8,3],h:'Mereka pindah ke rumah makan. Tantenya menulis ulasan panjang, risolesnya ikut dibahas.'}]},
 {k:'nunggu',x:1,n:'orang tua ketagihan',t:'Anaknya sudah selesai, bapaknya belum',w:['Pasutri','Bocil Akademi'],s:['Satu game lagi!','Pa, aku ngantuk'],b:'Dulu dia mengantar anak sambil main HP. Sekarang dia sewa court sebelah, punya tiga raket, dan anaknya yang menunggu sambil main HP.',km:['Niatnya mengantar anak. Sekarang anaknya yang mengantar saya.',''],o:[
  {l:'Bikin jam main orang tua',c:5,f:()=>{G.member+=6},p:[7,-3,5,2],h:'Penuh dalam sehari. Anaknya les, orang tuanya main, yang di rumah cuma kucing. +6 member.'},
  {l:'Daftarkan ke kelas pemula',f:()=>{G.murid=lim(G.murid+5,0,16*G.courts)},p:[8,1,3,-1],h:'Lima orang tua masuk academy. PR forehand-nya dikerjakan bareng anak.'},
  {l:'Ingatkan jam pulang',p:[-3,3,-2,2],h:'Dia pulang, lalu booking lagi dari parkiran.'}]},
 {k:'pagar',x:1,n:'coach dari pinggir pagar',t:'Ada coach baru, di luar pagar',w:['Bapak Kompetitif','Bocil Akademi'],s:['LOB! LOOOB!','Pa, malu'],b:'Seorang bapak berteriak dari menit pertama sampai pendinginan. Coach aslinya sudah tiga kali menoleh. Anaknya pura-pura tidak kenal.',km:['Pagarnya sekarang tenang. Anak saya akhirnya dengar coach-nya.','Yang les anaknya, yang serak bapaknya.'],o:[
  {l:'Garis penonton 5 meter dari pagar',c:-1,p:[6,3,-1,2],h:'Dia berdiri tepat di garis, membawa teropong. Tapi hening.'},
  {l:'Tantang dia main lawan anaknya',p:[5,3,7,1],h:'Bapak kalah 2-6. Sejak itu dia bertepuk tangan saja.'},
  {l:'Kasih dia peluit',p:[-7,-4,5,-5],h:'Kesalahan besar. Kelas sebelah ikut berhenti tiap 12 detik.'}]},
 {k:'kelupaan',x:1,n:'anak lupa dijemput',t:'Jam 7 malam, masih ada satu anak',w:['Bocil Akademi','Pasutri'],s:['Mas, nasi gorengnya enak','Kirain sama kamu!'],b:'Papa mengira dijemput Mama, Mama mengira dijemput Papa. Dua-duanya sedang main di court 3 dan 4. Anaknya makan bareng Mas Udin.',km:['Anak saya aman, kenyang, dan sekarang jago backhand.','Saya lupa anak. Skornya lagi 5-5.'],o:[
  {l:'Buat kartu jemput anak',c:-4,p:[8,0,5,4],h:'Tiap anak punya kartu. Dua kakek juga minta kartu.'},
  {l:'Umumkan lewat pengeras suara',p:[1,-3,4,-1],h:'"Orang tua dari Rafa, ditunggu anaknya." Tujuh orang tua berdiri.'},
  {l:'Jadikan dia lawan mainnya',p:[4,3,3,-2],h:'Satu keluarga main sampai jam 9. Mama dan anak menang 6-4.'}]},
 {k:'jersey',x:1,n:'warna jersey anak',t:'Grup wali murid: 412 pesan',w:['Geng Arisan','Tim HRD'],s:['Pastel dong','Yang tidak cepat kotor'],b:'Topiknya warna jersey. Sudah ada tiga kubu, satu polling, dan satu ibu yang keluar grup lalu masuk lagi. Anak-anaknya mau warna dinosaurus.',km:['Jersey anak saya ada dinosaurusnya. Saya juga mau.','Saya bisukan grupnya sampai 2030.'],o:[
  {l:'Ikuti maunya anak: dinosaurus',c:-3,f:()=>nama(4),p:[7,1,6,1],h:'Semua anak senang, dan sembilan orang tua pesan ukuran dewasa.'},
  {l:'Ikuti hasil polling',p:[2,2,-3,5],h:'Menang tipis: abu-abu. Tidak ada yang senang, jadi semua setara.'},
  {l:'Jual jersey keluarga satu set',c:6,p:[1,-3,6,-3],h:'Laku 14 set. Fotonya seperti lebaran, tapi pakai raket.'}]});
for(const k of YK){const d=DRAMA.find(d=>d.k===k);d.when=()=>!!jalan('youth');NAMA['d_'+k]='urusan '+d.n;KOMEN['d_'+k]=d.km}
// ---------- cabang yang dipegang manajer
const coachCab=v=>(v.ac?PROG.academy.g:0)+(v.yt?PROG.youth.g:0);
function bulanYt(v,mutu){v.acB=v.ac?(v.acB==null?kiraBln(v.murid):v.acB)+1:0;if(!v.ac||!v.yt){v.yt=0;v.anak=0;return}v.anak=lim(v.anak+(.7+v.fame/45)*(v.rating/4)*4*lim((mutu-.92)*5,-.6,.7),3,YT.per*v.n);v.member+=v.anak*.16}
