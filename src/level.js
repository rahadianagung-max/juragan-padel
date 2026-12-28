// ---------- level: fitur terbuka bertahap, dan tiap level membawa tantangan baru
// Level naik di laporan akhir bulan (G.pk + 1). Level 0 = bulan pembukaan. Syaratnya ada di JALUR, nama dan badge-nya di PANGKAT (pamer.js).
// Level 2 sampai 5 punya dua jalan: laba (juta) atau lama bertahan (bulan), mana yang lebih dulu. Level 6 dan 7 lewat cabang.
// Jalur bertahan juga menuntut 2 bulan untung beruntun (un). Dua-duanya harus disertai ujian loyalitas (u, persen): menunggu saja, tanpa program, tidak menaikkan level.
// un: jalur bertahan juga menuntut untung sekian bulan beruntun (G.untB), supaya level tidak datang sendiri
const JALUR=[0,{l:150,b:8,un:2,u:40},{l:600,b:10,un:2,u:45},{l:1500,b:16,un:2,u:55},{l:3000,b:24,un:2,u:65}];
let tanpaUji=0;
const lulusUji=i=>tanpaUji||Math.round(loyalG()*100)>=JALUR[i].u;
const kurangUn=i=>Math.max(0,(JALUR[i].un||0)-(G.untB||0));
const lulusBth=i=>G.month-1>=JALUR[i].b&&(tanpaUji||!kurangUn(i));
const lulusLv=i=>(G.life>=JALUR[i].l||lulusBth(i))&&lulusUji(i);
const FITUR={papan:1,regular:1,influ:1,atur:1,turnamen:2,eksib:2,sponsor:2,pinjam:2,youth:3,tim:4,sirnas:4,cabang:4,ketua:4,luar:5,ketuaN:5,mewah:5};
// b: yang terbuka, t: tantangan baru, s: persiapannya
const ISI=[
 {b:['Trekkr Leaderboard','Liga Mingguan Trekkr','Undang influencer','Aturan main'],t:['Court terisi mengikuti kepuasan. Pemain yang kesal bolos, sebanyak apa pun programmu.','Pesaing baru terus buka. Satu area bisa sampai 10 lapangan.','Kabar buruk dan masalah juragan mulai berdatangan.'],s:'Pasang Leaderboard dan Liga supaya pemain punya alasan balik.'},
 {b:['Turnamen','Exhibition pro Spanyol','Sponsor','Pinjaman kedua dari bank'],t:['Pesaing mulai usil: review palsu, menyusup ke grup WA, dan meniru programmu.'],s:'Jaga kepuasan pemain, dan sisakan kas untuk membalas.'},
 {b:['Youth academy'],t:['Court yang ramai mengundang investor buka di sebelahmu.','Karyawan minta naik gaji, dan member pindah kalau tidak kebagian jam.','Masalah juragan makin berat, dan bisa datang dua sekaligus.'],s:'Simpan kas untuk 2 bulan biaya. Masalah yang dibiarkan makin parah.'},
 {b:['Cabang di kota lain','Tim atlet junior','Pitching Sirkuit Nusantara','Maju jadi Ketua PDPI Provinsi'],t:['Cabang yang cuma dititipkan ke manajer bakal merugi. Kamu harus sesekali turun tangan.','Court-porasi Raya, jaringan raksasa, buka di seberang jalan.','Sewa lahan naik tiap tahun, dan court mulai menua.','Kursi ketua mengundang titipan dan dugaan KKN.'],s:'Siapkan dana renovasi, dan jangan sampai peringkatmu di area turun.'},
 {b:['Tanding atlet ke luar negeri','Lounge VIP','Kolam es dan sauna','Ketua PDPI Nasional, kalau laporan provinsimu diterima'],t:['Petugas pajak datang tiap 3 bulan, minta 10% dari laba.'],s:'Jangan habiskan semua laba. Sebagian bukan milikmu.'},
 {b:['Ambil alih cabang sendiri','Exhibition artis ibu kota di cabang'],t:['Manajer cabang bisa khilaf, dan cabang bisa rugi.'],s:'Pantau perhatian owner di tiap cabang. Sidak atau ambil alih sebelum merah.'},
 {b:['Mahkota Raja Padel'],t:['Tiap bulan ada penantang yang mengincar takhtamu.'],s:'Lihat tantangannya di Perlu diurus sebelum buka bulan.'}];
function lvl(){return G.pk+1}
// yang sudah dipakai pemain sebelum ada level tetap terbuka (G.lamaF)
function terbuka(k){return!FITUR[k]||lvl()>=FITUR[k]||sultanK()&&FITUR[k]<=5||!!(G.lamaF&&G.lamaF[k])}
// yang terkunci hanya ditampilkan samar kalau tinggal satu level lagi
const segera=k=>!terbuka(k)&&FITUR[k]<=lvl()+1;
const kunciL=(n,k)=>`<button class="kci" disabled><b>${n}</b><em>Level ${FITUR[k]}</em></button>`;
const baruL=(k,coba)=>FITUR[k]===lvl()&&!coba?'<i class="bru">Baru</i>':'';
// simpanan dari sebelum ada level
function pindahLevel(o){if(o.lamaF)return;const p=o.pst||o,q=x=>({...(p.pernah||{}),...(o.pernah||{})})[x]||(o.prog||[]).some(y=>y.k===x)||(p.prog||[]).some(y=>y.k===x)||(o.siap||[]).includes(x)?1:0,tim=(o.jr||[]).length||o.atlet?1:0;
 G.lamaF={papan:o.papan||(o.siap||[]).includes('papan')?1:0,regular:q('regular'),influ:q('influ'),turnamen:q('turnamen'),eksib:q('eksib'),youth:q('youth'),atur:Object.values(o.atur||{}).some(Boolean)?1:0,sponsor:o.spon||p.spon?1:0,pinjam:o.bank2A?1:0,tim,luar:tim,sirnas:o.sir?1:0,cabang:(o.cab||[]).length?1:0};
 if(o.month>1){tanpaUji=1;G.pk=Math.max(G.pk,pangkatKini());tanpaUji=0}}
// ---------- jarak ke level berikutnya
// bulan yang masih harus ditutup sebelum naik, menurut laba bulan lalu atau lama bertahan; null = belum bisa diperkirakan
function sisaLevel(){const n=lvl(),j=JALUR[n];if(n===0)return 1;if(j){const b=Math.max(j.b-(G.month-1),kurangUn(n)),l=G.netL>0?Math.ceil(Math.max(.01,j.l-G.life)/G.netL):99;return Math.max(1,Math.min(b,l))}
 const T=G.cab.filter(v=>v.buka>0).map(v=>v.buka).sort((a,b)=>a-b);if(n===5)return T[0]||null;if(n===6)return G.cab.length>=4?T[T.length-1]||1:null;return null}
function jalurLevel(){const n=lvl(),j=JALUR[n],bar=(a,b,v)=>`<div class="jl"><span>${a}</span><b>${b}</b></div><div class="bar"><i style="width:${lim(v*100,0,100)}%"></i></div>`;
 if(n>6)return'';if(!j)return n?bar('Cabang buka',`${G.cab.filter(v=>!v.buka).length}/${n===5?1:4}`,G.cab.filter(v=>!v.buka).length/(n===5?1:4)):'';
 return bar('Total laba',`${rp(G.life)} / ${rp(j.l)}`,G.life/j.l)+bar('atau lama bertahan',`${Math.max(0,G.month-1)} / ${j.b} bulan`,(G.month-1)/j.b)+(j.un?bar('sambil untung beruntun',`${Math.min(j.un,G.untB||0)} / ${j.un} bulan`,(G.untB||0)/j.un):'')+bar('dan ujian loyalitas',`${Math.round(loyalG()*100)}% / ${j.u}%`,loyalG()*100/j.u)}
// kabar burung: muncul dua bulan sebelum naik level, supaya pemain sempat bersiap
function kartuAntar(){if(G.pst||G.month<2)return'';const n=lvl(),s=n>6?null:sisaLevel(),x=ISI[n],j=JALUR[n],rugi=j&&j.b-(G.month-1)<=2&&kurangUn(n)&&!(G.netL>0);if(!s||s>2&&!rugi)return'';
 if(j&&!lulusUji(n))return`<div class="kbr antar"><small>Kabar burung</small><h3>Level ${n+1} tertahan ujian loyalitas</h3><p>Loyalitas pemainmu ${Math.round(loyalG()*100)}%, butuh ${j.u}%. Menyewakan jam saja tidak dihitung, pemain harus punya alasan balik.</p><p class="lw">Cara menaikkannya: ${saranKunci(G.siap||[])}</p></div>`;
 if(rugi)return`<div class="kbr antar"><small>Kabar burung</small><h3>Level ${n+1} menunggu bulan yang untung</h3><p>Bertahan saja belum cukup. Tutup ${j.un} bulan beruntun dengan untung, atau kumpulkan total laba ${rp(j.l)}.</p><p class="lw">Lihat sebabnya di Hasil bulan: mana biaya yang belum balik, dan program apa yang kurang.</p></div>`;
 return`<div class="kbr antar"><small>Kabar burung</small><h3>${s>1?'Sekitar 2 bulan lagi':j&&(j.b>G.month||kurangUn(n))?'Kalau labanya terjaga, akhir bulan ini':'Akhir bulan ini'}: level ${n+1}</h3><p><b>Akan terbuka:</b> ${x.b.join(', ')}.</p><p class="lw">Tantangannya: ${x.t.join(' ')}</p><p><b>Siap-siap:</b> ${x.s}</p></div>`}
// kartu di Rekomendasi: dua syarat dan satu langkah menuju level berikutnya. Syaratnya tetap dari JALUR, di sini hanya diringkas
const HADLV=['','bisa bikin turnamen','bisa buka youth academy','bisa buka cabang di kota lain','atlet tanding ke luar negeri'];
// syarat Untung: total laba, atau jalur bertahan kalau itu yang lebih dekat
function syaratUntung(j){const m=G.month-1,k=kurangUn(lvl()),s=j.b-m,tb=Math.max(s,k),tl=G.netL>0?Math.ceil(Math.max(.01,j.l-G.life)/G.netL):99;
 if(G.life>=j.l||lulusBth(lvl()))return{ok:1,s:'Beres',v:1,sisa:0};
 if(tb<=2||G.netL>0&&tb<tl)return k>=s?{s:`${j.un-k} dari ${j.un} bulan untung beruntun`,v:(j.un-k)/j.un,sisa:G.netL>0?tb:99}:{s:`Bertahan ${m} dari ${j.b} bulan`,v:m/j.b,sisa:G.netL>0?tb:99};
 return{s:`${rp(Math.round(G.life))} dari ${rp(j.l)}`,v:lim(G.life/j.l,0,1),sisa:tl}}
// langkahnya diambil dari saran bulan ini: kunci loyalitas dulu kalau pemain belum betah, selain itu yang paling perlu
function langkahLevel(betah,r){const k=x=>x.l[0]==='p'&&KUNCI[x.l.slice(2)];return(betah?r[0]:r.find(k))||null}
function kartuMenuju(r){const n=lvl(),j=JALUR[n];if(G.pst||!j)return['',null];
 const U=syaratUntung(j),l=Math.round(loyalG()*100),B={ok:lulusUji(n),v:lim(l/j.u,0,1)},x=langkahLevel(B.ok,r),
  h=U.ok?(B.v>=.85?'Tinggal sedikit lagi':'Tinggal bikin pemain betah'):B.ok?(U.sisa<=2?'Tinggal sedikit lagi':'Tinggal bikin untung'):U.sisa<=2&&B.v>=.85?'Tinggal sedikit lagi':G.netL<=0&&B.v<.5?'Dua syarat belum jalan':'Dua syarat lagi',
  bar=(a,s,o)=>`<div class="r"><span>${a}</span><em>${s}</em><div class="bar"><i class="${o.v<.4?'m':''}" style="width:${o.v*100}%"></i></div></div>`,
  a=x?(B.ok?x.t:KUNCI[x.l.slice(2)].m):'',L=x?[namaSol(x.l),a||efekSol(x.l)]:B.ok?['Jaga bulan ini tetap untung','Cek perkiraannya di bawah layar sebelum buka bulan.']:['Pertahankan program yang jalan','Pemain makin betah sedikit demi sedikit, asal programnya tidak putus.'];
 return[`<div class="ml"><div class="h"><img alt="" data-ml="${n}"><div><small>Menuju Level ${n+1}</small><h3>${h}</h3><small>Hadiahnya: ${HADLV[n]}</small></div></div>${bar('Untung',U.s,U)}${bar('Pemain betah',B.ok?'Beres':`${l}% dari ${j.u}%`,B)}<div class="n"><small>Langkah berikutnya</small><b>${L[0]}</b><p>${L[1]}</p>${a?`<p class="e">${!B.ok&&x.t&&x.t!==a?`Bulan lalu: ${x.t}`:efekSol(x.l)}</p>`:''}</div></div>`,x]}
// ---------- layar naik level; dari = level sebelumnya, karena bisa loncat lebih dari satu
function rayaLevel(dari){const n=lvl(),L=ISI.slice(dari,n),B=L.flatMap(x=>x.b),T=L.flatMap(x=>x.t),m=$('mbox');
 m.innerHTML=`<div class="nl"><img data-lc="${n-1}" alt=""><small>Naik ke level ${n}</small><h2>${PANGKAT[n-1].n}</h2></div><div class="nlb"><h3>Terbuka sekarang</h3><ul>${B.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="nlb tt"><h3>Tantangan baru</h3><ul>${T.map(x=>`<li>${x}</li>`).join('')}</ul><p>${L[L.length-1].s}</p></div><button class="btn alt" data-pamer>Pamerkan badge</button><button class="btn" id="bt">Siap</button>`;
 $('modal').hidden=false;m.scrollTop=0;snd('raya');pasangPamer(m);$('bt').onclick=()=>{$('modal').hidden=true}}
// ---------- peta level: semua yang sudah dan akan datang
function bukaPeta(){const m=$('mbox'),n=lvl();m.innerHTML=`<h2>Peta level</h2><p>Tiap level membuka mainan baru, dan mengundang masalah baru.</p>${PANGKAT.map((p,i)=>`<div class="pt ${i<n?'ya':i===n?'ini':''}"><img alt="" data-pl="${i}"><div><small>Level ${i+1}${i===n-1?', kamu di sini':i===n?', berikutnya':''}</small><b>${p.n}</b><p>${p.d}.</p><p>${JALUR[i]?`<strong>Ujian:</strong> loyalitas pemain ${JALUR[i].u}%.</p><p>`:''}<strong>Terbuka:</strong> ${ISI[i].b.join(', ')}.</p><p class="lw"><strong>Tantangan:</strong> ${ISI[i].t.join(' ')}</p></div></div>`).join('')}<button class="btn" id="bt" style="margin-top:14px">Kembali</button>`;
 $('modal').hidden=false;m.scrollTop=0;m.querySelectorAll('[data-pl]').forEach(e=>e.src=lencana(+e.dataset.pl,150,+e.dataset.pl>=n));$('bt').onclick=()=>{$('modal').hidden=true;if(mode==='play'){paused=false;last=0}}}
const pasangPeta=e=>e.querySelectorAll('[data-peta]').forEach(b=>b.onclick=bukaPeta);
// ---------- tantangan level 5: pajak tiap 3 bulan, 10% dari laba yang terkumpul (G.pjL); cadangan 2 bulan biaya tidak disentuh
const PAJAK={bln:3,p:.1};
const taksirPajak=()=>Math.round(Math.max(0,G.pjL||0)*PAJAK.p);
function catatPajak(net){if(lvl()<5)return;if(!G.pjM){G.pjM=G.month+PAJAK.bln;G.pjL=0;return}G.pjL=(G.pjL||0)+net}
function tagihPajak(){if(!G.pjM||G.month<G.pjM)return false;const x=Math.min(taksirPajak(),Math.round(Math.max(0,G.cash-2*biayaTetap())));G.pjM=G.month+PAJAK.bln;G.pjL=0;if(x<5)return false;const k=Math.max(2,Math.round(x*.05));
 ask('Petugas pajak datang',`Laba tiga bulan terakhir sudah dihitung, dan hitungannya lebih rapi dari punyamu. Tagihannya ${rp(x)}.`,[
  [`Bayar lunas (${rp(x)})`,()=>{money(-x);nama(3);return'Dapat stiker "Wajib Pajak Teladan". Kamu tempel di kaca, tepat di garis pandang pesaing.'}],
  [`Sewa konsultan dulu (${rp(k)}, hasilnya untung-untungan)`,()=>{const y=Math.random()<.5,b=Math.round(x*(y?.75:1.2));money(-b-k);return y?`Konsultannya menemukan potongan yang sah: raket ternyata alat produksi. Total jadi ${rp(b+k)}.`:`Konsultannya malah menemukan yang belum dilaporkan. Dia bangga sekali. Total ${rp(b+k)}.`}],
  ['Bilang "ini cuma hobi, Pak"',()=>{if(Math.random()<.12){money(-Math.round(x*.8));return'Petugasnya ternyata pemain padel juga. Dia paham perasaanmu, lalu tetap menagih, diskon sedikit.'}money(-Math.round(x*1.35));semuaPuas(1);return'"Hobi kok punya mesin kasir empat?" Kena denda 35%. Pemain yang menonton terhibur.'}]]);return true}
// ---------- tantangan level 7: tiap bulan ada penantang takhta dengan ujian yang berganti-ganti
// G.tkh: {m bulan, k jenis, t sasaran, n penantang}; G.tkR berapa kali beruntun bertahan, G.tkB rekornya
const UJI={
 occ:{n:'Court terisi',s:v=>Math.round(v)+'%',v:()=>R&&R.tot?R.busy/R.tot*100:0,h:()=>R.occ*100,t:()=>lim(Math.round(G.occL*100)+3,65,88)},
 net:{n:'Untung sebulan',s:v=>rp(Math.round(v)),v:()=>{const n=neraca();return n.ti-n.to},h:()=>R.net,t:()=>Math.round(Math.max(60,G.netL*1.05)/5)*5},
 puas:{n:'Pemain puas',s:v=>Math.floor(v+.5)+'%',v:()=>rataPuas(),h:()=>rataPuas(),t:()=>lim(Math.round(rataPuas())+2,60,76)},
 loyal:{n:'Loyalitas pemain',s:v=>Math.floor(v+.5)+'%',v:()=>loyalG()*100,h:()=>loyalG()*100,t:()=>lim(Math.round(loyalG()*100)+2,55,78)}};
const PENANTANG=[['Sultan Smash dari kota sebelah','Dia datang naik helikopter sewaan. Sewanya per jam, jadi pidatonya cepat.'],['Ratu Padel Pantura','Dua belas court di pinggir jalan raya. Penontonnya sopir truk semua.'],['Bos Padel Terapung','Lapangannya di atas danau. Bola yang keluar langsung jadi milik ikan.'],['Keponakan pejabat','Belum punya court, tapi sudah punya gelar juara.'],['Mantan mitra bisnismu','Dia bilang idenya semua dari dia. Termasuk namamu.'],['Raja Tenis yang pindah agama olahraga','Dia masih menyebut kacanya "pagar yang aneh".']];
function siapTakhta(){if(lvl()<7||G.pst||G.tkh&&G.tkh.m===G.month)return;const k=one(Object.keys(UJI).filter(x=>!G.tkh||x!==G.tkh.k));G.tkh={m:G.month,k,t:UJI[k].t(),n:Math.random()*PENANTANG.length|0}}
const hadiahT=()=>Math.min(100,40+10*(G.tkR||0));
// di akhir bulan, sebelum laporan; uangnya di luar neraca, sama seperti hadiah target
function nilaiTakhta(){const x=G.tkh;if(G.pst||!x||x.m!==G.month-1||x.ok!=null)return null;const v=UJI[x.k].h(),ok=v>=x.t-.5,h=ok?hadiahT():0;x.ok=ok?1:0;if(ok){G.cash+=h;G.tkR=(G.tkR||0)+1;G.tkB=Math.max(G.tkB||0,G.tkR);nama(6)}else{G.tkR=0;nama(-8)}return{ok,h,v:UJI[x.k].s(v),t:UJI[x.k].s(x.t),n:PENANTANG[x.n][0],u:UJI[x.k].n.toLowerCase()}}
const hasilTakhta=r=>!r?'':`<div class="goal" style="margin:0 0 18px"><small>Penantang takhta</small><h3 style="color:var(--yel)">${r.ok?'Takhta bertahan!':'Mahkotamu miring'}</h3><p style="margin-top:4px;font-size:14px">${r.ok?`${r.n} pulang sambil minta foto. Hadiah ${rp(r.h)}, sudah ${G.tkR}x beruntun.`:`${r.n} menang. ${r.u[0].toUpperCase()+r.u.slice(1)} ${r.v}, padahal butuh ${r.t}. Bulan depan rebut lagi.`}</p></div>`;
// dipanggil sekali tiap awal bulan; true kalau ada kejadian yang harus dijawab
function tantangLevel(){siapTakhta();return tagihPajak()}
