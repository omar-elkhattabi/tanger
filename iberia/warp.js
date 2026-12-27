// from one place to another: the last picture stays, softens, and the next place comes up through it. Between Tangier and New York, the hall of the Chrysler Building.
(()=>{const SRC=document.currentScript.src,A=new URL('a/',SRC).href,V=new URL(SRC).search,E55=(/\/(e55|chu)\b/.exec(location.pathname)||[])[1],NYC=!!E55||/\/ny\/|(offline|app)\/ny/.test(location.pathname)||/offline\/?\??.*ny/.test(location.search);
const st=document.createElement('style');st.textContent=`#warp{position:fixed;inset:0;z-index:9;display:none;overflow:hidden;background:#8fa3ae;touch-action:none;opacity:1}#warp>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0}
#warp .p{transform:scale(1.001);transition:transform 14s linear}#warp.go .p{transform:scale(1.035)}#warp .hall{opacity:0;transition:opacity 1.1s ease-in-out}#warp .hall.on{opacity:1}#warp .ui{pointer-events:none;color:#fff;font:400 15px/1.42 -apple-system,"SF Pro Text",Inter,Roboto,sans-serif}
#warp .st{position:absolute;width:120px;height:120px;border-radius:50%;background:rgba(20,28,36,.18);border:1.5px solid rgba(255,255,255,.55);left:calc(24px + env(safe-area-inset-left));bottom:calc(30px + env(safe-area-inset-bottom));box-sizing:border-box}#warp .st i{position:absolute;left:32px;top:32px;width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.25)}@media(hover:hover) and (pointer:fine){#warp .st{display:none}}
#warp section{position:absolute;left:14px;right:14px;max-width:430px;margin:0 auto;top:calc(16px + env(safe-area-inset-top));padding:13px 16px 14px;border-radius:16px;background:rgba(20,28,36,.80);transition:opacity .6s}#warp section.off{opacity:0}#warp section b{display:block;font-size:17px;font-weight:600;margin-bottom:4px}#warp section b span{font-weight:400;opacity:.78;margin-left:.5em}#warp section p{margin:0}
#warp button{pointer-events:auto;position:absolute;left:50%;transform:translateX(-50%);bottom:calc(176px + env(safe-area-inset-bottom));height:52px;padding:0 26px;border:0;border-radius:26px;background:rgba(255,255,255,.95);color:#1c2730;font:600 18px/1 -apple-system,"SF Pro Text",Inter,Roboto,sans-serif;white-space:nowrap;opacity:0;transition:opacity .5s;touch-action:manipulation;box-shadow:0 6px 24px rgba(0,0,0,.35)}#warp button.on{opacity:1}@media(max-height:500px){#warp button{bottom:calc(24px + env(safe-area-inset-bottom))}}@media(prefers-reduced-motion:reduce){#warp .p,#warp.go .p{transform:none}}`;document.head.append(st);
const B=document.createElement('div');B.id='warp';for(const e of['pointerdown','touchstart','click'])B.addEventListener(e,q=>{q.stopPropagation();q.preventDefault()},{passive:false});document.body.append(B);
let up=false,pic=null;const W=t=>new Promise(r=>setTimeout(r,t)),still=/still/.test(location.hash);

// ---- the Chrysler Building's hall, to walk in while the next place is built
let HALL=null;const mkc=()=>{const c=document.createElement('canvas');c.className='hall';return c};
const lobby=()=>{if(HALL)return HALL;const H=HALL={cv:mkc(),send:()=>0,end:()=>0},DP=Math.min(devicePixelRatio||1,2),dim=()=>({w:innerWidth,h:innerHeight});
 H.ready=new Promise(res=>{const o={k:'cv',base:A,v:V,q:Math.min(DP,1.6),still,...dim()},got=x=>{if(x==='ready')res(true)};
  const here=async()=>{try{const f=await(await import(new URL('lobby.js',SRC).href+V)).open(H.cv,o,got);H.send=f;H.end=()=>f({k:'end'})}catch(e){console.warn('hall',e);res(false)}};
  try{if(!H.cv.transferControlToOffscreen||/hallmain/.test(location.hash))throw 0;const w=new Worker(new URL('lobby.js',SRC).href+V,{type:'module'});let ok=false;w.onerror=e=>{if(!ok){ok=true;w.terminate();const n=mkc();H.cv.replaceWith(n);H.cv=n;here()}};const c=H.cv.transferControlToOffscreen();w.onmessage=e=>{if(e.data==='ready'){ok=true;got('ready')}else w.onerror(e)};w.postMessage({...o,cv:c},[c]);H.send=m=>w.postMessage(m);H.end=()=>{w.postMessage({k:'end'});setTimeout(()=>w.terminate(),200)}}catch(e){here()}});
 H.size=()=>H.send({k:'size',...dim()});addEventListener('resize',H.size);return H};
const walk=(H,to)=>{                                  // the stick, looking about, and the way on
 const u=document.createElement('div');u.className='ui';u.innerHTML='<div class="st"><i></i></div><section><b>Chrysler Building <span>1930</span></b></section><button type="button" hidden></button>';const kb=u.querySelector('.st'),k=kb.firstChild,bt=u.querySelector('button'),nt=u.querySelector('section');bt.textContent=to;B.append(u);
 let sj=null,sl=null,jx=0,jy=0,on=true;const keys={};const put=()=>{k.style.transform=`translate(${jx*34}px,${jy*34}px)`};
 const dn=e=>{if(e.target===bt)return;const r=kb.getBoundingClientRect(),x=e.clientX,y=e.clientY;if(e.pointerType!=='mouse'&&x<innerWidth*.46&&y>innerHeight*.45&&!sj){sj={id:e.pointerId,x:Math.hypot(x-r.x-60,y-r.y-60)<80?r.x+60:x,y:Math.hypot(x-r.x-60,y-r.y-60)<80?r.y+60:y};mv(e)}else if(!sl)sl={id:e.pointerId,x,y}};
 const mv=e=>{if(sj?.id===e.pointerId){let a=(e.clientX-sj.x)/46,b=(e.clientY-sj.y)/46;const l=Math.hypot(a,b);if(l>1){a/=l;b/=l}jx=a;jy=b;put()}else if(sl?.id===e.pointerId){const s=3.4/Math.max(420,Math.min(innerWidth,innerHeight));H.send({k:'l',x:(e.clientX-sl.x)*s,y:(e.clientY-sl.y)*s});sl.x=e.clientX;sl.y=e.clientY}};
 const uu=e=>{if(sj?.id===e.pointerId){sj=null;jx=jy=0;put()}else if(sl?.id===e.pointerId)sl=null};
 B.addEventListener('pointerdown',dn,true);addEventListener('pointermove',mv,true);addEventListener('pointerup',uu,true);addEventListener('pointercancel',uu,true);
 const kd=e=>{const c=e.code;if(/^(Arrow|Key[WASDQE])/.test(c)){keys[c]=e.type==='keydown';e.stopPropagation();e.preventDefault()}};addEventListener('keydown',kd,true);addEventListener('keyup',kd,true);
 const t=setInterval(()=>{let x=jx,y=jy;if(keys.KeyW||keys.ArrowUp)y=-1;if(keys.KeyS||keys.ArrowDown)y=1;if(keys.KeyA)x=-1;if(keys.KeyD)x=1;const q=(keys.ArrowRight||keys.KeyE?1:0)-(keys.ArrowLeft||keys.KeyQ?1:0);if(q)H.send({k:'l',x:q*.05,y:0});H.send({k:'j',x,y})},33);
 return{go:()=>new Promise(r=>{bt.hidden=false;void bt.offsetWidth;bt.classList.add('on');nt.classList.add('off');const f=e=>{e.stopPropagation();e.preventDefault();bt.disabled=true;r()};bt.addEventListener('pointerup',f,{once:true});bt.addEventListener('click',f,{once:true})}),end(){on=false;clearInterval(t);B.removeEventListener('pointerdown',dn,true);removeEventListener('pointermove',mv,true);removeEventListener('pointerup',uu,true);removeEventListener('pointercancel',uu,true);removeEventListener('keydown',kd,true);removeEventListener('keyup',kd,true)}}};
let WK=null;
const show=el=>{B.replaceChildren(el);pic=el;el.className='p';B.style.transition='none';B.style.opacity=1;B.style.display='block';void B.offsetWidth;B.classList.add('go')};
window.WARP={get up(){return up},
 ready(){if(!still)lobby()},
 get hall(){return HALL},
 // c: the canvas that shows the scene just drawn, or nothing when there is none yet; ride: through the building
 async in(c,min,ride){if(up)return;up=true;B.classList.remove('go');
  if(c){const k=document.createElement('canvas'),s=Math.min(1,1400/Math.max(c.width,c.height));k.width=Math.round(c.width*s);k.height=Math.round(c.height*s);k.getContext('2d').drawImage(c,0,0,k.width,k.height);show(k)}
  else{const i=new Image();i.alt='';i.decoding='sync';i.src=(NYC?new URL('../'+(E55||'ny')+'/a/',SRC).href:A)+(innerWidth<innerHeight?'openp':'open')+'.webp'+V;show(i)}
  if(ride&&(!still||ride==='test')){const H=lobby();B.append(H.cv);const ok=await Promise.race([H.ready,W(6000)]);if(ok){H.size();void H.cv.offsetWidth;H.cv.classList.add('on');WK=walk(H,ride);await W(1150)}else{H.end();H.cv.remove();HALL=null}}
  await W(c?40:0)},
 async out(){if(!up)return;
  if(WK){await WK.go();WK.end();WK=null}
  B.style.transition='opacity '+(still?0:.9)+'s ease-in-out';B.style.opacity=0;await W(still?0:920);B.style.display='none';if(HALL&&HALL.cv.parentNode===B){removeEventListener('resize',HALL.size);HALL.end();HALL=null}B.replaceChildren();up=false}}})();
