/* serves the app from the phone's own storage; its files are locked and opened here */
const C="lib1",B=self.registration.scope;let K=null,MAP=null;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{await self.clients.claim();try{const c=await caches.open(C),o=await c.match(B+"_map");if(!o)return;const m=await o.json(),r=await fetch(B+"files.json?"+Date.now(),{cache:"no-store"});if(!r.ok)return;const n=await r.json();
  if(n["index.html"][0]===m["index.html"][0])return;const u=B+"x/"+n["index.html"][0],p=await fetch(u);if(!p.ok)return;await c.put(u,p);await c.put(B+"_map",new Response(JSON.stringify(n)));MAP=null}catch(e){}})()));
self.addEventListener("message",e=>{if(e.data==="map")MAP=null;if(e.data==="key")K=null;if(e.ports[0])e.ports[0].postMessage(1)});
const TYPE={html:"text/html;charset=utf-8",json:"application/json",mp3:"audio/mpeg",mp4:"audio/mp4",webp:"image/webp",png:"image/png",jpg:"image/jpeg",woff:"font/woff",otf:"font/otf",ttf:"font/ttf",woff2:"font/woff2"};
async function key(c){if(K)return K;const r=await c.match(B+"_key");if(!r)return null;const s=(await r.text()).replace(/-/g,"+").replace(/_/g,"/");
  return K=await crypto.subtle.importKey("raw",Uint8Array.from(atob(s),x=>x.charCodeAt(0)),"AES-GCM",false,["decrypt"])}
async function open(path){const c=await caches.open(C),k=await key(c);if(!k)return null;
  if(!MAP){const m=await c.match(B+"_map");if(!m)return null;MAP=await m.json()}
  const f=MAP[path];if(!f)return null;const u=B+"x/"+f[0];let r=await c.match(u);
  if(!r){r=await fetch(u);if(!r.ok)return new Response("",{status:502});await c.put(u,r.clone()).catch(()=>0)}
  const b=await r.arrayBuffer(),d=await crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(b,1,12)},k,new Uint8Array(b,13));
  let body=d;if(new Uint8Array(b,0,1)[0])body=new Blob([d]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Response(body,{headers:{"content-type":TYPE[path.split(".").pop()]||"application/octet-stream"}})}
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||!u.href.startsWith(B))return;
  const p=u.href.slice(B.length).split(/[?#]/)[0];if(p.startsWith("x/")||p==="files.json"||p==="sw.js")return;
  if(e.request.mode==="navigate"){const q=p===""||p.endsWith("/")?p+"index.html":p.endsWith("/index.html")||p==="index.html"?p:p+"/index.html";e.respondWith(open(q).then(r=>r||fetch(e.request)).catch(()=>fetch(e.request)));return}
  if(p==="icon.png"){e.respondWith(caches.open(C).then(async c=>(await c.match(u.href))||fetch(e.request).then(r=>{if(r.ok)c.put(u.href,r.clone());return r})));return}
  e.respondWith(open(p).then(r=>r||fetch(e.request)))});
