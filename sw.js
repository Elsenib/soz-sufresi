const V='soz-v1';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Network first for the page (so updates arrive), cache first for everything else.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const page=e.request.mode==='navigate';
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(e.request);
  const net=fetch(e.request).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(e.request,res.clone());return res}).catch(()=>hit);
  return page?net.then(r=>r||hit):(hit||net)}))});
