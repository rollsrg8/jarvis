self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 if(new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request));
});
