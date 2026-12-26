// ---------- tujuan: target berurutan supaya pemain selalu tahu harus mengejar apa
// v: angka sekarang, t: angka target, s: tulisan progres, c: cara mencapainya, h: hadiah uang (juta), dari: kalimat hadiah
const bagi=(v,t)=>`${Math.round(v)}/${t}`;
const TARGET=[
 {n:'Untung pertama',d:'Tutup satu bulan dengan untung',t:1,v:()=>{if(R&&mode==='play'){const n=neraca();return n.ti/n.to}return G.netL>0?1:0},s:v=>Math.min(100,Math.round(v*100))+'%',ok:()=>G.netL>0,h:10,
  c:'Isi court sampai batang Arus kas jadi hijau. Kalau court sepi, tambah program di layar Rencana.',dari:'Mertua yang transfer. Catatannya: "Jangan besar kepala."'},
 {n:'30 member',d:'Kumpulkan 30 member',t:30,v:()=>G.member,s:v=>bagi(v,30),h:10,
  c:'Undang komunitas untuk menambah member. Liga Trekkr bikin mereka tidak kabur.',dari:'Hasil patungan member ke-30, yang mengira ini arisan.'},
 {n:'Pemain puas 65%',d:'Bikin pemain puas 65%',t:65,v:()=>rataPuas()+.5,s:v=>Math.floor(v)+'%',h:10,
  c:'Ketuk deretan wajah di kiri layar. Di situ terlihat apa yang mereka suka dan apa yang bikin kesal.',dari:'Kotak saran akhirnya berisi uang. Biasanya berisi bungkus permen.'},
 {n:'Untung 3 bulan',d:'Untung 3 bulan berturut-turut',t:3,v:()=>G.untung||0,s:v=>bagi(v,3),h:15,
  c:'Jangan borong program. Cek perkiraan "Sisa" di bawah layar Rencana sebelum buka bulan.',dari:'Orang bank kirim bingkisan. Isinya brosur kredit dan sedikit uang.'},
 {n:'Punya 4 court',d:'Tambah court sampai 4',t:4,v:()=>G.courts,s:v=>bagi(v,4),h:20,lewat:()=>G.courtAwal>=4,
  c:'Tambah court di Kantor Juragan, kalau tiga centangnya sudah hijau. Mulai level 4, empat court boleh pitching Sirkuit Nusantara ke PDPI.',dari:'Pak Slamet kasih diskon las, dibayar mundur.'},
 {n:'100 member',d:'Kumpulkan 100 member',t:100,v:()=>G.member,s:v=>bagi(v,100),h:25,
  c:'Pasang Trekkr Leaderboard dan Padel academy. Satu menahan member lama, satu mencetak member baru.',dari:'Seratus orang, seratus ribu, satu yang bayar pakai koin.'},
 {n:'Loyalitas 70%',d:'Bikin loyalitas pemain 70%',t:70,v:()=>loyalG()*100+.5,s:v=>Math.floor(v)+'%',h:30,
  c:'Nyalakan empat kunci: Academy, Leaderboard, Liga Trekkr, dan turnamen.',dari:'Member patungan bikin patungmu. Bahannya bola bekas.'},
 {n:'Buka cabang',d:'Buka cabang di kota lain',t:4,v:()=>G.cab.length?4:SYARAT().filter(x=>x[1]).length,s:v=>`${v}/4 syarat`,ok:()=>G.cab.length>0,h:40,
  c:'Penuhi empat syarat cabang di Kantor Juragan, lalu pilih kotanya.',dari:'Pak Wali Kota menyumbang. Fotonya wajib dipajang di meja kasir.'},
 {n:'Raja Padel',d:'Cabang di 4 kota, jadi Raja Padel Nasional',t:4,v:()=>G.cab.filter(v=>!v.buka).length,s:v=>bagi(v,4),ok:()=>G.raja,h:0,
  c:'Pastikan tiap cabang untung sebelum membuka kota berikutnya.',dari:'Tidak ada hadiah lagi. Kamu sekarang yang kasih hadiah.'}];
const targetIni=()=>G.pst?null:TARGET[G.target||0],beres=x=>x.ok?x.ok():x.v()>=x.t;
// dipanggil di akhir bulan; mengembalikan target yang baru tercapai
function cekTarget(){const L=[];let x;while((x=targetIni())&&beres(x)){G.target=(G.target||0)+1;if(x.lewat&&x.lewat())continue;G.cash+=x.h;nama(4);L.push(x)}return L}
const batangT=x=>`<div class="bar"><i style="width:${lim(x.v()/x.t*100,0,100)}%"></i></div>`;
function kartuTarget(capai=[]){if(G.pst)return kartuTugas();const x=targetIni();return`<div class="goal" style="margin:0 0 18px">${capai.map(c=>`<h3 style="color:var(--yel)">Target tercapai: ${c.n}!</h3><p style="margin:4px 0 12px;font-size:14px">${c.h?`Hadiah ${rp(c.h)}. `:''}${c.dari}</p>`).join('')}${x?`<small>Target ${capai.length?'berikutnya':(G.target||0)+1+' dari '+TARGET.length}</small><h3 style="display:flex;justify-content:space-between;gap:10px"><span>${x.d}</span><span style="flex:none">${x.s(x.v())}</span></h3>${batangT(x)}<p style="margin-top:8px;font-size:14px">${x.c}</p>`:'<h3>Semua target tamat</h3><p style="margin-top:5px;font-size:14px">Kamu Raja Padel Nasional. Tinggal menjaga supaya grup WA tidak pecah.</p>'}</div>`}
let tgtK='';function panelTarget(){const e=$('tgt');if(G.pst){e.hidden=false;const u=R&&mode==='play'?neraca():null,v=u?lim(u.ti/u.to,0,1):0,k='c'+Math.round(v*100);if(k===tgtK)return;tgtK=k;e.innerHTML=`<span><em>Tugas: bikin ${KOTA[G.loc].n} untung</em><b>${Math.round(v*100)}%</b></span><i><i style="transform:scaleX(${v})"></i></i>`;return}const x=targetIni();if(!x){const q=G.tkh;if(!q||q.m!==G.month||!R||mode!=='play'){e.hidden=true;return}e.hidden=false;const u=UJI[q.k],a=u.v(),z='t'+u.s(a);if(z===tgtK)return;tgtK=z;e.innerHTML=`<span><em>Takhta: ${u.n.toLowerCase()} ${u.s(q.t)}</em><b>${u.s(a)}</b></span><i><i style="transform:scaleX(${lim(a/q.t,0,1)})"></i></i>`;return}e.hidden=false;const v=x.v(),k=G.target+x.s(v);if(k===tgtK)return;tgtK=k;e.innerHTML=`<span><em>Target: ${x.n}</em><b>${x.s(v)}</b></span><i><i style="transform:scaleX(${lim(v/x.t,0,1)})"></i></i>`}
function bukaTujuan(awal){if(G.pst)return diPusat(()=>bukaTujuan(awal));if(paused&&!beku&&!awal)return;paused=true;const m=$('mbox'),n=G.target||0,L=[['Bikin pemain puas','Yang puas datang lagi dan mengajak teman.'],['Beri mereka tujuan','Lewat Academy, Leaderboard, Liga, dan turnamen. Orang balik karena mau naik, bukan karena murah.'],['Isi court sampai untung','Uang sewa harus lebih besar dari biaya bulanan.'],['Perbesar bisnis','Tambah court, lalu buka cabang di kota lain.']];
 m.innerHTML=`<h2>${awal?'Misimu: jadi Raja Padel':'Tujuanmu'}</h2><p>Buka cabang di 4 kota. Mulainya dari satu lapangan ini.</p><ol class="tj">${L.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>${awal?kartuTarget():`${n<TARGET.length?kartuTarget():''}<h3>Daftar target</h3><ul class="tl">${TARGET.map((x,i)=>`<li class="${i<n?'ya':i===n?'ini':''}"><span>${x.d}</span><b>${i<n?'Beres':x.h?'+'+rp(x.h):'Tamat'}</b></li>`).join('')}</ul>`}${awal?'':kartuBep()}${awal?'<p class="note" style="margin:0 0 14px">Fitur dan tantangan baru datang tiap naik level.</p>':'<button class="btn alt" data-peta>Peta level</button>'}<button class="btn" id="bt">${awal?'Susun rencana pembukaan':'Kembali'}</button>`;pasangPeta(m);
 $('modal').hidden=false;m.scrollTop=0;$('bt').onclick=()=>{$('modal').hidden=true;paused=false;last=0}}
