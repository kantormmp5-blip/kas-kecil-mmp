const C='mmpkk-v2',A=['./','index.html','manifest.json','logo.jpg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
const same=new URL(e.request.url).origin===location.origin;
e.respondWith(caches.open(C).then(async c=>{
if(same){try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)c.put(e.request,r.clone());return r}
catch(_){return(await c.match(e.request,{ignoreSearch:true}))||Response.error()}}
const m=await c.match(e.request);if(m)return m;
const r=await fetch(e.request);if(r&&(r.ok||r.type==='opaque'))c.put(e.request,r.clone());return r}))});
