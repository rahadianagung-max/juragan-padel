// ---------- ukur: Google Analytics, properti yang sama dengan Trekkr, dan tombol ajak teman lewat WhatsApp
// Hanya aktif di *.trekkr.online. Yang dikirim cuma kejadian dan angka game, tanpa nama lapangan, nama, atau email.
const GA='G-6PGLZP7EPD',UKUR=/(^|\.)trekkr\.online$/.test(location.hostname);
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
const ukur=(n,d)=>{if(UKUR)gtag('event','juragan_'+n,d||{})};
if(UKUR){const u=new URL(location.href),dari={wa:'whatsapp',badge:'badge',threads:'threads'}[u.searchParams.get('dari')],pulang=/access_token|error/.test(u.hash);
 u.searchParams.delete('dari');if(!pulang&&location.search.includes('dari='))history.replaceState(null,'',u.pathname+u.search+u.hash);
 // alamat dibersihkan dulu dari email, token, dan kode login, sama seperti di Trekkr
 for(const k of['e','email','t','token','code','key','access_token','refresh_token'])u.searchParams.delete(k);u.hash='';
 if(dari){u.searchParams.set('utm_source',dari);u.searchParams.set('utm_medium','share');u.searchParams.set('utm_campaign','juragan_padel')}
 gtag('js',new Date());gtag('config',GA,{page_location:u.toString(),...(pulang?{ignore_referrer:true}:{})});
 // sepulang dari Google, alamat halaman memuat token: tunggu sampai akun.js membersihkannya
 (function pasang(){if(/access_token|error/.test(location.hash))return setTimeout(pasang,400);const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.append(s)})()}
// ---------- ajak teman lewat WhatsApp: teksnya disusun saat tombol diketuk, memakai angka terbaru
const ALAMAT='https://juragan.trekkr.online/';
// akun Trekkr di Threads dan Instagram: disebut di semua teks Threads, teks badge, dan gambar badge (bukan di WhatsApp)
const SOSMED='@trekkrpadel',tanpaAt=s=>s.replace(/@(?=[\w.])/g,''),sebutS=s=>`${tanpaAt(s)}\n\nGame dari ${SOSMED}`; // nama lapangan pemain tidak boleh menyebut akun orang lain
const linkThr=(s,u)=>`https://www.threads.com/intent/post?text=${encodeURIComponent(sebutS(s))}&url=${encodeURIComponent(u)}&tag=padel`;
function teksWA(t){const u=ALAMAT+'?dari=wa',k=t==='klasemen'&&teksKla()||t==='tantang'&&teksLg()&&teksLg()+' '+u||t==='ending'&&AKT&&teksAk(AKT)+' '+u;if(k)return k;if(G.month<2)return'Emang lo pikir gampang ngurus lapangan padel? Cobain Juragan Padel, gratis di browser HP: '+u;
 const A=angkaPamer();return`Gue lagi ngurus ${merek()} di game Juragan Padel. ${A.bln} bulan jalan, ${A.laba<0?'sudah rugi':'sudah laba'} ${rp(Math.abs(A.laba))}. Emang lo pikir gampang ngurusnya? Coba kalahin gue: ${u}`.replace(/\u00a0/g,' ')}
const tombolWA=t=>`<a class="btn wa" data-wa="${t}" href="https://wa.me/" target="_blank" rel="noopener">Ajak teman lewat WhatsApp</a>`;
document.addEventListener('click',e=>{const a=e.target.closest('[data-wa]');if(!a)return;a.href='https://wa.me/?text='+encodeURIComponent(teksWA(a.dataset.wa));ukur('bagikan',{cara:'wa',tempat:a.dataset.wa})},true);
