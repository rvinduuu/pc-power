// Keeps a copy of the page on the phone, so it opens on networks that block
// github.io. The copy is shown at once and refreshed whenever the site is reachable.
const CACHE='pcpower-1',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!='GET'||u.origin!=location.origin)return;
  const key=e.request.mode=='navigate'?'./':e.request;
  const fresh=caches.open(CACHE).then(async c=>{const r=await fetch(key,{cache:'no-cache'});if(r.ok)await c.put(key,r.clone());return r});
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.open(CACHE).then(c=>c.match(key)).then(hit=>hit||fresh));
});
