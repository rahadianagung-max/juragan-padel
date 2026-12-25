// Service worker Juragan Padel: syarat pasang sebagai aplikasi, dan game tetap terbuka saat sinyal putus.
// Jaringan selalu didahulukan, jadi versi baru langsung terpakai. Salinan hanya cadangan.
'use strict';
const C='juragan-1',AUTH='https://trekkr.online/trekkr-auth.js',INTI=['/','/game/manifest.webmanifest','/game/icon.png','/game/icon-192.png'];
const ambilAuth=()=>fetch(AUTH,{mode:'cors',credentials:'omit'});
const taruh=(k,r)=>r.ok&&!r.redirected?caches.open(C).then(c=>c.put(k,r)):0;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(Promise.allSettled([...INTI.map(u=>fetch(u).then(r=>taruh(u,r))),ambilAuth().then(r=>taruh(AUTH,r))]))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('juragan-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// jaringan dulu; kalau gagal, atau lebih dari 6 detik dan sudah ada salinan, pakai salinan
function dulu(e,k,minta){const net=minta().then(r=>{const s=r.clone();e.waitUntil(Promise.resolve(taruh(k,s)).catch(()=>{}));return r});net.catch(()=>{});
 const lama=new Promise(ok=>setTimeout(ok,6000)).then(()=>caches.match(k)).then(r=>r||net);
 return Promise.race([net,lama]).catch(()=>caches.match(k).then(r=>r||Response.error()))}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.href===AUTH)return e.respondWith(dulu(e,AUTH,ambilAuth));
 // kunci salinan tanpa ?... supaya isi alamat (kode, email) tidak ikut tersimpan
 if(u.origin===location.origin&&INTI.includes(u.pathname))return e.respondWith(dulu(e,u.pathname,()=>fetch(q)));
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.match(u.href).then(r=>r||fetch(u.href,{mode:'cors',credentials:'omit'}).then(r=>{const s=r.clone();e.waitUntil(Promise.resolve(taruh(u.href,s)).catch(()=>{}));return r})))});
