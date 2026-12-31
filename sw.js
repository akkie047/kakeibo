// 通信があるときは最新を取り、ないときは控えた画面を出す。家計簿の記録はここでは扱わない
const C='kakeibo-app-1',F=['./','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(async()=>(await caches.match(q))||(q.mode==='navigate'&&await caches.match('./'))||Response.error()))});
