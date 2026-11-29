/* عليم - ولي الأمر: Service Worker
   الصفحة: الشبكة أولاً ثم الكاش عند انقطاع النت. ملفات الموقع: الكاش أولاً. Firebase وغيره لا يُعترض. */
const CACHE='aleem-parent-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./logo.png'].map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('aleem-parent-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  if(u.origin===location.origin){e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(CACHE).then(x=>x.put(r,k))}return res})))}
});
