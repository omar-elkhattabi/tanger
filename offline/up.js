// fills the phone's storage, and keeps it up to date while one plays. Only at work on the offline address
const H=new URL('./',import.meta.url).href,B=new URL('../',H).href,C='tanger-1';
export const MINE=location.href.startsWith(H);
export const fill=async(say,lanes)=>{const c=await caches.open(C),r=await fetch(H+'files.json?h='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const txt=await r.text(),now=await c.match(H+'_map'),nxt=await c.match(H+'_next');if((now&&await now.text())===txt||(nxt&&await nxt.text())===txt)return false;
 const L=Object.entries(JSON.parse(txt)),K=new Set((await c.keys()).map(k=>k.url)),seen=new Set(),todo=[];let all=0,have=0;for(const[p,v]of L){if(seen.has(v[0]))continue;seen.add(v[0]);all+=v[1];if(K.has(H+'c/'+v[0]))have+=v[1];else todo.push([p,v])}say?.(have,all);
 const work=async()=>{for(let j;j=todo.shift();){const[p,v]=j;for(let t=0;;t++)try{const q=await fetch((/^https:/.test(p)?p:B+p)+'?h='+v[0],{cache:'no-store'});if(!q.ok)throw 0;await c.put(H+'c/'+v[0],new Response(await q.blob(),{headers:{'content-type':q.headers.get('content-type')||'application/octet-stream'}}));break}catch(e){if(t>4||e?.name==='QuotaExceededError')throw e;await new Promise(r=>setTimeout(r,900*(t+1)))}have+=v[1];say?.(have,all)}};
 await Promise.all(Array.from({length:lanes},work));await c.put(H+(now?'_next':'_map'),new Response(txt));navigator.serviceWorker.controller?.postMessage('map');return true};
if(MINE&&!window.FIRST&&'serviceWorker'in navigator&&window.caches){
 let ready=false,busy=false,at=0,hid=0;const look=async()=>{if(busy||!navigator.onLine||Date.now()-at<12e5)return;busy=true;at=Date.now();try{ready=await fill(null,2)||ready}catch(e){at=0}busy=false};
 const go=setInterval(()=>{if(window.READY){clearInterval(go);setTimeout(look,2e4);setInterval(look,3e5)}},1500);navigator.serviceWorker.register(H+'sw.js',{scope:H,updateViaCache:'none'}).catch(()=>0);
 // back after a while and a newer city is here: step into it on the same spot
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){hid=Date.now();return}const G=window.G;if(ready&&hid&&Date.now()-hid>12e4&&window.READY&&G){const w=G.NET.S.code;history.replaceState(null,'','#at='+[G.wx(G.pos.x),G.wz(G.pos.z),G.me.g.rotation.y].map(v=>v.toFixed(2)).join()+(w?'&with='+w:''));location.reload()}else look()})}
