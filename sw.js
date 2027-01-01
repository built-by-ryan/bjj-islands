/* Newest first, asked for in a way that no copy along the road can answer. With no signal, the last copy still opens. */
const C='islands-3',F=['./','index.html','app.js','app.css','icon.png','icon-192.png','manifest.webmanifest'],newest=u=>fetch(u.split('?')[0]+'?n='+Date.now(),{cache:'no-store',credentials:'omit'});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(async f=>{const u=new URL(f,self.registration.scope).href,r=await newest(u);if(!r.ok)throw 0;await c.put(u,r)}))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('islands-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.txt'))return;const k=u.origin+u.pathname;
  e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(k),net=newest(k).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(!old)return net;return Promise.race([net.then(r=>r.ok?r:old,()=>old),new Promise(ok=>setTimeout(()=>ok(old),4000))])})())});
