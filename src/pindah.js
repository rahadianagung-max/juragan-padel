// ---------- pindah browser: pemain dari dalam aplikasi (Instagram, Threads, dan sejenisnya) tidak bisa masuk dengan Google di sana
// Progres tamu dibawa lewat bagian # di alamat, yang tidak pernah dikirim ke server. Berkas ini harus dimuat paling awal: alamat dibersihkan sebelum ukur.js membacanya.
// Isi link bisa dipalsukan orang, dan game ini berbagi sesi dengan Trekkr. Jadi semua yang masuk disaring dulu: lihat saringB().
const BAWA=(()=>{const m=/^#bawa=([\w-]*)/.exec(location.hash);if(!m)return'';history.replaceState(null,'',location.pathname+location.search);return m[1].length<4e4?m[1]:''})();
const iosB=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,namaB=iosB?'Safari':'Chrome';
const dalamApp=()=>{const u=navigator.userAgent;return!!(TA()&&TA().inApp())||/Barcelona|Bytedance|Telegram|Twitter|Snapchat|LinkedInApp/i.test(u)||iosB&&!/Safari\//.test(u)&&!navigator.standalone};
const bisaB=o=>!!o&&(o.month===1||o.month===2)&&Math.abs(o.life||0)<5e3&&Math.abs(o.cash||0)<2e4; // hanya progres tamu: sebelum wajib login

// ---- kirim
async function bungkusB(o){const s=new Blob([JSON.stringify(o)]);let j='0',b=s;if(window.CompressionStream){j='1';b=await new Response(s.stream().pipeThrough(new CompressionStream('deflate-raw'))).blob()}
 const a=new Uint8Array(await b.arrayBuffer());let t='';for(const x of a)t+=String.fromCharCode(x);return j+btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function alamatB(){const d=store.get();if(d)delete d.jalan;let h='';if(!AKUN.uid&&bisaB(d))try{h='#bawa='+await bungkusB(d)}catch(e){}return ALAMAT+h}
const bukaDi=u=>{const x=u.replace(/^https:\/\//,'');return iosB?'x-safari-https://'+x:`intent://${x}#Intent;scheme=https;package=com.android.chrome;end`};
async function salinB(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();a.setSelectionRange(0,t.length);let r=false;try{r=document.execCommand('copy')}catch(x){}a.remove();return r}}
// pengganti tombol Google di layar login
async function panelB(g,pesan){const u=await alamatB(),ikut=u.includes('#');if(!g.isConnected)return;
 g.innerHTML=`<a class="btn" id="akP">Buka di ${namaB}</a><p class="note">Di ${namaB} kamu bisa masuk dengan Google, tanpa kode.${ikut?` <b>${amanH(merek())} ikut pindah.</b>`:''}</p><button class="ak-x" id="akQ">Tidak terbuka? Salin link</button><p class="ak-a">atau pakai email di sini</p>`;
 $('akP').href=bukaDi(u);$('akP').onclick=()=>{ukur('pindah_browser',{ke:namaB.toLowerCase(),bawa:ikut?1:0});setTimeout(()=>{if(!document.hidden&&$('akQ'))pesan(`Kalau ${namaB} tidak terbuka, ketuk Salin link, lalu tempel di ${namaB}.`)},2000)};
 $('akQ').onclick=async()=>{const r=await salinB(u);if(!$('akQ'))return;ukur('pindah_browser',{ke:'salin',bawa:ikut?1:0});pesan(r?`Link tersalin. Buka ${namaB}, lalu tempel di kolom alamat.`:'Link belum bisa disalin di sini. Pakai email saja, ya.',r)}}

// ---- terima
// teks polos saja: tanpa tag, tanpa tanda kutip, tanpa alamat. Kunci hanya huruf dan angka
const teksB=s=>{s=s.slice(0,400).replace(/<[^>]*>/g,'').replace(/"([^"]*)"/g,'“$1”').replace(/'/g,'’').replace(/[<>&"`\\\u0000-\u001f]/g,'');return/url\s*\(|:\/\/|(javascript|data|vbscript)\s*:/i.test(s)?'':s};
function saringB(o){let n=0;const f=(v,d)=>{if(++n>6000||d>9)throw 0;if(v===null||typeof v==='boolean')return v;if(typeof v==='number')return Number.isFinite(v)?v:0;if(typeof v==='string')return teksB(v);
  if(Array.isArray(v)){if(v.length>300)throw 0;return v.map(x=>f(x,d+1))}
  const r={};for(const k of Object.keys(v)){if(!/^\w{1,24}$/.test(k)||/^(__proto__|constructor|prototype)$/.test(k))throw 0;r[k]=f(v[k],d+1)}return r};
 const r=f(o,0),F=fresh();for(const k in F)if(k in r&&F[k]!==null&&r[k]!==null&&(typeof F[k]!==typeof r[k]||Array.isArray(F[k])!==Array.isArray(r[k])))throw 0;
 const punya=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);if(!punya(LOC,r.loc)||!punya(COURT,r.jenis)||!punya(ASAL,r.asal)||!PARKIR[r.parkir]||!Number.isInteger(r.courts)||r.courts<1||r.courts>CFG.maxCourt)throw 0;
 r.merek=bersih(typeof o.merek==='string'?teksB(o.merek):'');delete r.jalan;return r}
async function bukaB(t){let a=Uint8Array.from(atob(t.slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 if(t[0]==='1'){const r=new Blob([a]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),L=[];let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>2e5){r.cancel().catch(()=>{});throw 0}L.push(value)}a=new Uint8Array(await new Blob(L).arrayBuffer())}
 return JSON.parse(new TextDecoder().decode(a))}
// true kalau progresnya dipasang. Progres atau akun yang sudah ada di browser ini tidak pernah ditimpa
async function terimaB(){const d=store.get();if(!BAWA||infoA().uid||d&&d.month>0)return false;
 try{const o=await bukaB(BAWA);if(!o||typeof o!=='object'||!bisaB(o))return false;const r=saringB(o);muatG(r);store.set(r);hud();pasar();$('when').textContent=diMana();ukur('pindah_tiba',{bulan:r.month});return true}
 catch(e){muatG(null);store.set(null);return false}}
