/* Tanger from the phone's own storage. _map says which stored copy answers each address; _next is a finished update waiting for the next opening */
const C='tanger-1',B=new URL('../',self.registration.scope).href,H=self.registration.scope;let MAP=null;
const key=h=>H+'c/'+h,read=async(c,n)=>{const r=await c.match(H+n);return r?r.json():null};
const map=async()=>{if(MAP)return MAP;return MAP=await read(await caches.open(C),'_map')};
const turn=async()=>{const c=await caches.open(C),n=await read(c,'_next');if(!n)return;await c.put(H+'_map',new Response(JSON.stringify(n)));await c.delete(H+'_next');MAP=n;const k=new Set(Object.values(n).map(v=>key(v[0])));for(const q of await c.keys())if(q.url.startsWith(H+'c/')&&!k.has(q.url))await c.delete(q)};
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='map')MAP=null});
const give=async(n,q)=>{const m=await map(),v=m&&m[n];if(!v)return fetch(q);return await(await caches.open(C)).match(key(v[0]))||fetch(q)};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate'){if(!q.url.startsWith(H))return;e.respondWith((async()=>{try{await turn()}catch(x){}return give(q.url.split(/[?#]/)[0]===H+'ny'?'ny/index.html':'ville/index.html',q)})());return}
 const u=q.url.split(/[?#]/)[0];if(/[?&]h=/.test(q.url)||u.startsWith(H)&&!u.endsWith('up.js'))return;if(u.startsWith(B)||u.startsWith('https://cdn.jsdelivr.net/'))e.respondWith(give(u.startsWith(B)?u.slice(B.length):u,q))});
