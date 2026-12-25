// Menggabungkan src/ menjadi satu berkas game/index.html, supaya pemain cukup memuat satu berkas.
// Jalankan setiap selesai mengubah src/:  node gabung.js     (node gabung.js cek = hanya memeriksa)
const fs=require('fs'),path=require('path'),S=path.join(__dirname,'src'),T=path.join(__dirname,'game','index.html'),V=path.join(__dirname,'game','versi.txt');
let n=0,semua='';
let isi=fs.readFileSync(path.join(S,'index.html'),'utf8').replace(/<script src="\/game\/([\w-]+\.js)"><\/script>/g,(_,f)=>{
 const k=fs.readFileSync(path.join(S,f),'utf8').trimEnd();if(/<\/script|<!--/i.test(k))throw Error(f+' memuat tag yang memutus halaman');n++;semua+=k+'\n';return`<script>// ${f}\n${k}\n</script>\n`});
const lupa=fs.readdirSync(S).filter(f=>f.endsWith('.js')&&!isi.includes(`<script>// ${f}\n`));if(lupa.length)throw Error('Belum dipasang di src/index.html: '+lupa);
new(require('vm').Script)(semua,{filename:'gabungan'}); // gagal kalau ada nama global kembar atau salah tulis
// sidik isi: dipakai game untuk tahu ada versi baru (src/versi.js)
const versi=require('crypto').createHash('sha256').update(isi).digest('hex').slice(0,12);if(isi.split('__VERSI__').length!==2)throw Error('Penanda __VERSI__ harus ada satu');isi=isi.replace('__VERSI__',versi);
if(process.argv[2]==='cek'){const ok=fs.existsSync(T)&&fs.readFileSync(T,'utf8')===isi&&fs.existsSync(V)&&fs.readFileSync(V,'utf8')===versi+'\n';console.log(ok?'game/index.html sudah terbaru':'game/index.html ketinggalan, jalankan: node gabung.js');process.exit(ok?0:1)}
fs.mkdirSync(path.dirname(T),{recursive:true});fs.writeFileSync(T,isi);fs.writeFileSync(V,versi+'\n');console.log(`${n} skrip digabung, ${Math.round(Buffer.byteLength(isi)/1024)} KB`);
