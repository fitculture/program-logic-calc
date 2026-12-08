// Keeps the tracker working offline. Only this site's own files are cached; food lookups are never cached here.
const V='fc-tracker-v1';
const FILES=['./','index.html','manifest.json','vendor/zxing.min.js','icons/icon-192.png','icons/icon-512.png'].concat([400,500,600,700,800].map(w=>'fonts/montserrat-latin-'+w+'-normal.woff2'));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
