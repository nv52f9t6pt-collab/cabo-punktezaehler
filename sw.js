// Lädt zuerst aus dem Netz und nutzt ohne Internet die gespeicherte Kopie.
const C='cabo-1',F=['./','icon.svg','manifest.webmanifest','https://cdn.jsdelivr.net/npm/qrcode-generator@2.0.4/dist/qrcode.js','https://cdn.jsdelivr.net/npm/@fontsource/bitter@5.3.1/files/bitter-latin-500-normal.woff2','https://cdn.jsdelivr.net/npm/@fontsource/bitter@5.3.1/files/bitter-latin-800-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
