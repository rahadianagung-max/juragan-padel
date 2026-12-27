// ---------- perhatian owner: cabang yang cuma dititipkan ke manajer pelan-pelan melorot sampai merugi
// v.rw 0 sampai 1. Turun sendiri tiap bulan (tergantung manajer), naik kalau kamu ambil alih, dan sedikit lewat sidak.
// awal: saat baru buka atau cabang lama, pegang: naik per bulan dipegang sendiri, sidak: naik sekali sidak dan mentoknya, c: biaya sidak
const RW={awal:.6,pegang:.45,sidak:.2,mentok:.6,c:8,lalai:.35,turun:{keponakan:.16,gym:.12,pro:.09}};
const rawatC=v=>v.rw==null?RW.awal:v.rw;
// l: pengunjung yang datang, b: pemasukan yang selamat sampai ke kas, r: rating yang hilang
const efekR=v=>{const t=rawatC(v);return{l:.3+.75*t,b:.62+.38*t,r:.9*(1-t)}};
const labelR=t=>t>=.6?'Terurus':t>=RW.lalai?'Mulai longgar':'Jalan sendiri, ke arah yang salah';
const barR=v=>{const t=rawatC(v);return v.buka?'':`<span class="rwb"><span><b>Perhatian owner ${persenC(t)}</b>, ${labelR(t).toLowerCase()}</span><i><i style="width:${lim(t*100,4,100)}%;background:${t<RW.lalai?'var(--red)':t<.6?'var(--yel)':'#2fbf78'}"></i></i></span>`};
const bisaSidak=v=>!G.pst&&!v.buka&&G.sdk!==G.month&&G.cash>=RW.c&&rawatC(v)<RW.mentok-.01;
const SIDAK=['Kamu datang tanpa kabar. Manajernya mendadak menyapu, sapunya masih berlabel harga.','Kamu menyamar jadi pelanggan. Ketahuan, karena cuma kamu yang membaca papan aturan.','Rapat 20 menit, ngopi 2 jam. Anehnya semua langsung bekerja.','Kamu menemukan laci berisi 40 kunci loker. Lokernya cuma 12.'];
function sidakC(i){const v=G.cab[i];if(!bisaSidak(v))return;const a=rawatC(v);money(-RW.c);G.sdk=G.month;v.rw=Math.min(RW.mentok,a+RW.sidak);v.rwA=0;ukur('sidak',{kota:v.k});snd('seru');gambarRencana();ask(`Sidak di ${KOTA[v.k].n}`,one(SIDAK),[['Pulang sebelum macet',()=>`Perhatian owner naik dari ${persenC(a)} ke ${persenC(v.rw)}. Sidak cuma bisa sampai ${persenC(RW.mentok)}. Lebih dari itu, kamu harus ambil alih sendiri.`]])}
// kabar sekali saat perhatian jatuh; true kalau dialognya muncul
function kabarLalai(){const v=G.cab.find(v=>!v.buka&&v.umur&&v!==cabKu()&&!v.rwA&&rawatC(v)<RW.lalai);if(!v||G.pst)return false;v.rwA=1;const K=KOTA[v.k],M=MGR[v.m];
 ask(`${M.n} mulai mengaku owner`,`Bio Instagram-nya: "Founder & CEO, Padel ${K.n}". Court kosong tetap menyala, bola hilang dicatat sebagai "sedekah", dan pemain mulai lupa siapa kamu.`,[
  [`Sidak besok pagi (${rp(RW.c)})`,()=>{money(-RW.c);G.sdk=G.month;v.rw=Math.min(RW.mentok,rawatC(v)+RW.sidak);v.rwA=0;return`Bio-nya diganti jadi "Tim Padel ${K.n}". Perhatian owner naik ke ${persenC(v.rw)}, tapi luntur lagi kalau kamu tidak pernah ke sana.`}],
  ['Telepon dan marahi',()=>{v.rw=Math.min(1,rawatC(v)+.04);return'Dia menjawab "siap" sebelas kali. Kamu tidak yakin dia mendengar satu pun.'}],
  ['Percayakan saja, sudah digaji',()=>`Dia terharu, lalu mencetak kartu nama baru. Kalau mau diselamatkan, ambil alih ${K.n} dari tab Bangun.`]],{w:['Tim HRD','Mas Udin'],s:['Saya founder-nya','Lho, Bos siapa?']});return true}
