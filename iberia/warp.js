// from one place to another: the last picture stays, softens, and the next place comes up through it. Between Tangier and New York, a ride through the Chrysler Building.
(()=>{const SRC=document.currentScript.src,A=new URL('a/',SRC).href,V=new URL(SRC).search,NYC=/\/ny\/|offline\/ny/.test(location.pathname)||/offline\/?\??.*ny/.test(location.search);
const st=document.createElement('style');st.textContent=`#warp{position:fixed;inset:0;z-index:9;display:none;overflow:hidden;background:#8fa3ae;touch-action:none;opacity:1}#warp>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0}
#warp .p{transform:scale(1.001);transition:transform 14s linear}#warp.go .p{transform:scale(1.035)}#warp video{opacity:0;transition:opacity 1s;background:#1a100c}#warp video.on{opacity:1}@media(prefers-reduced-motion:reduce){#warp .p,#warp.go .p{transform:none}}`;document.head.append(st);
const B=document.createElement('div');B.id='warp';for(const e of['pointerdown','touchstart','click'])B.addEventListener(e,q=>{q.stopPropagation();q.preventDefault()},{passive:false});document.body.append(B);
let up=false,vid=null,pic=null;const W=t=>new Promise(r=>setTimeout(r,t)),still=/still/.test(location.hash);
const RIDE={src:A+'ride.mp4'+V,hold:0,on:false};     // hold: the second at which the ride waits when the next place is not ready
const video=()=>{if(vid||!RIDE.on||still)return vid;const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.disableRemotePlayback=true;v.src=RIDE.src;vid=v;v.load();return v};
const show=el=>{B.replaceChildren(el);pic=el;el.className='p';B.style.transition='none';B.style.opacity=1;B.style.display='block';void B.offsetWidth;B.classList.add('go')};
window.WARP={get up(){return up},RIDE,
 ready(){video()},
 // c: the canvas that shows the scene just drawn, or nothing when there is none yet; ride: through the building
 async in(c,min,ride){if(up)return;up=true;B.classList.remove('go');
  if(c){const k=document.createElement('canvas'),s=Math.min(1,1400/Math.max(c.width,c.height));k.width=Math.round(c.width*s);k.height=Math.round(c.height*s);k.getContext('2d').drawImage(c,0,0,k.width,k.height);show(k)}
  else{const i=new Image();i.alt='';i.decoding='sync';i.src=(NYC?new URL('../ny/a/',SRC).href:A)+(innerWidth<innerHeight?'openp':'open')+'.webp'+V;show(i)}
  if(ride&&video()){const v=vid;B.append(v);v.className='';try{v.currentTime=0;await Promise.race([v.play(),W(2500)]);void v.offsetWidth;v.classList.add('on');RIDE.live=true;v.ontimeupdate=()=>{if(RIDE.hold&&!RIDE.go&&v.currentTime>=RIDE.hold)v.pause()};await W(1000)}catch(e){RIDE.live=false;v.remove()}}
  await W(c?40:0)},
 async out(){if(!up)return;
  if(RIDE.live){const v=vid;RIDE.go=true;try{v.paused&&!v.ended&&await v.play();await new Promise(r=>{const q=()=>{if(v.ended||v.currentTime>=v.duration-.9){clearInterval(i);r()}},i=setInterval(q,60);setTimeout(()=>{clearInterval(i);r()},22000)})}catch(e){}}
  B.style.transition='opacity '+(still?0:.9)+'s ease-in-out';B.style.opacity=0;await W(still?0:920);B.style.display='none';if(vid){vid.pause();vid.remove()}RIDE.live=RIDE.go=false;B.replaceChildren();up=false}}})();
