// ---------- Klasemen Juragan: papan rekor laba antar pemain, hanya untuk yang memilih ikut
// Data dari fungsi jp_klasemen dan jp_ikut (trekkrgit: supabase/migrations/26_juragan_klasemen.sql). Angkanya dihitung di browser: seru-seruan, bukan untuk hadiah.
const KLA={d:null,tab:'terkaya'};
const catatTahun=()=>{if(G.month===13)G.l12=G.life}; // total laba di akhir bulan 12, untuk papan Tahun Pertama
const posKla=()=>{const a=KLA.d&&KLA.d.aku;return a&&a.no?`Kamu nomor ${a.no} dari ${KLA.d.jumlah}`:'Adu laba dengan juragan lain'};
const tombolKla=()=>WAJIB?`<button class="btn alt klb" data-klas><span>Klasemen Juragan<small>${posKla()}</small></span></button>`:'';
const teksKla=()=>{const d=KLA.d,a=d&&d.aku;return a&&a.no&&d.buka?`${amanT(a.nama)} nomor ${a.no} dari ${d.jumlah} di Klasemen Juragan Padel. Rekor laba ${rp(a.laba)}. Emang lo bisa nyalip? ${ALAMAT}?dari=wa`.replace(/\u00a0/g,' '):''};
const amanT=s=>String(s).replace(/[*_~`]/g,'');
function barisKla(x){return`<li class="${x.aku?'aku':''}"><b>${x.no}</b><div><strong>${amanH(x.nama)}</strong><small>Level ${lim(x.level,1,7)}${x.court?`, ${x.court} court`:''}${x.cabang?`, ${x.cabang} cabang`:''}</small></div><em class="${x.laba<0?'m':''}">${rp(+x.laba)}</em></li>`}
function papanKla(){const d=KLA.d,L=d[KLA.tab]||[],t=KLA.tab==='tahun',a=d.aku;
 return`<div class="mini klt"><button data-kt="terkaya" class="${t?'':'on'}">Juragan Terkaya</button><button data-kt="tahun" class="${t?'on':''}">Tahun Pertama</button></div><p class="note">${t?'Total laba di akhir bulan 12. Semua dibandingkan di umur yang sama.':'Rekor total laba. Mulai dari nol tidak menghapus rekormu.'}</p>${L.length?`<ol class="kll">${L.map(barisKla).join('')}</ol>`:'<p class="note">Belum ada yang tamat tahun pertama. Jadi yang pertama?</p>'}${a&&t&&!a.no12?'<p class="note">Kamu masuk papan ini setelah menyelesaikan bulan 12.</p>':''}`}
function gambarKla(){const d=KLA.d,a=d.aku,n=d.jumlah,kr=d.min-n;
 kotakA(`<h2>Klasemen Juragan</h2>${a?`<div class="goal klk">${a.sembunyi?'<p>Nama lapanganmu disembunyikan pengelola. Ganti namanya, lalu hubungi admin Trekkr.</p>':a.no?`<h3>${d.buka?`Kamu nomor ${a.no} dari ${n}`:'Kamu sudah terdaftar'}</h3><p>${amanH(a.nama)}, rekor laba ${rp(+a.laba)}${a.no12?`. Tahun Pertama: nomor ${a.no12}`:''}</p>`:'<h3>Kamu sudah terdaftar</h3><p>Rekormu muncul setelah bulan berikutnya selesai.</p>'}</div>`:''}
 ${d.buka?papanKla():`<p>${n?`Baru ${n} juragan yang ikut.`:'Belum ada yang ikut.'} Papannya dibuka setelah ${d.min} juragan terdaftar${kr>0&&n?`, kurang ${kr} lagi`:''}.</p>`}
 ${a?`<a class="btn wa" data-wa="klasemen" href="https://wa.me/" target="_blank" rel="noopener">${d.buka&&a.no?'Pamer posisi di WhatsApp':'Ajak teman jadi saingan'}</a>`:`<p><b>Yang dilihat pemain lain:</b> nama lapangan, level, jumlah court dan cabang, serta laba. Nama dan emailmu tidak ditampilkan. <a href="https://trekkr.online/privacy" target="_blank" rel="noopener">Kebijakan Privasi</a></p><button class="btn" id="klI">Ikut klasemen</button>`}
 <div class="tk"><h3>Mau klasemen beneran buat klubmu?</h3><p>Trekkr Leaderboard mencatat ranking pemain dari pertandingan asli.</p><a href="${PROG.papan.p[2]}" target="_blank" rel="noopener">${PROG.papan.p[3]}</a></div>
 <p class="note">Buat seru-seruan, tanpa hadiah.${a?' <button class="kl-k" id="klK">Keluar dari klasemen</button>':''}</p><p class="ak-m" id="klP" role="alert" hidden></p><button class="ak-x" id="akX">Tutup</button>`);
 $('akX').onclick=tutupKla;$('akun').querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{const y=$('akun').firstChild.scrollTop;KLA.tab=b.dataset.kt;gambarKla();$('akun').firstChild.scrollTop=y});
 if($('klI'))$('klI').onclick=()=>ubahKla(true,$('klI'));
 if($('klK'))$('klK').onclick=e=>{const b=e.currentTarget;if(!b.dataset.y){b.dataset.y=1;b.textContent='Yakin? Rekormu dihapus. Ketuk lagi';return}ubahKla(false,b)}}
function tutupKla(){tutupA();const b=document.querySelector('#shop .klb small');if(b)b.textContent=posKla()}
async function ubahKla(ikut,b){b.disabled=true;try{if(ikut){await kirimA();if(AKUN.pilih)return}KLA.d=await rpcJ('jp_ikut',{p_ikut:ikut});ukur('klasemen',{aksi:ikut?'ikut':'keluar'});if(ikut)snd('seru');if($('klP'))gambarKla()}
 catch(e){if(e.ganti||!$('klP'))return;b.disabled=false;$('klP').hidden=false;$('klP').textContent=e.keluar?'Kamu keluar dari akun. Masuk lagi dulu.':e.kode?'Progresmu belum sampai ke server. Coba lagi sebentar.':'Belum tersambung. Cek internet, lalu coba lagi.'}}
async function bukaKla(){ukur('klasemen',{aksi:'buka'});kotakA('<h2>Klasemen Juragan</h2><p id="klM">Mengambil klasemen...</p><button class="ak-x" id="akX">Tutup</button>');$('akX').onclick=tutupKla;
 try{const d=await rpcJ('jp_klasemen');KLA.d=d;if($('klM'))gambarKla()}
 catch(e){if(e.ganti||!$('klM'))return;$('klM').textContent=e.keluar?'Kamu keluar dari akun. Masuk lagi dulu, lalu buka klasemennya.':'Klasemen butuh internet. Cek sambungan, lalu coba lagi.';const b=document.createElement('button');b.className='btn';b.textContent=e.keluar?'Masuk':'Coba lagi';b.onclick=e.keluar?()=>kotakMasuk():bukaKla;$('klM').after(b)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-klas]'))bukaKla()});
