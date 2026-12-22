/* A versão muda sozinha a cada montagem. Os rascunhos ficam no localStorage e não são tocados aqui. */
const VERSAO='d4f008edc91d',PRE='plantao-bolso-',CACHE=PRE+VERSAO;
const ARQ=['./',...["index.html", "manifest.webmanifest", "apple-touch-icon.png", "icone-192.png", "icone-512.png", "icone-maskable-512.png"]];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PRE)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='ativar')self.skipWaiting()});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open(CACHE);const r=await c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true});return r||fetch(q)})())});
