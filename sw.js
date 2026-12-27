const C='flashtab-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);const lib=/jsdelivr\.net|tessdata/.test(u.host);
if(!lib&&u.origin!==location.origin)return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r);if(lib&&hit)return hit;try{const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}catch(err){if(hit)return hit;throw err}}))});
