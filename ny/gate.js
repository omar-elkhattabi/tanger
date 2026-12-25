// The way to New York: stand before the lizard on the counter in Kasbah Collective and finish the line.
const LIZ=[222.85,18.63],NEAR=2;
const css=document.createElement('style');css.textContent=`
#rose{position:fixed;left:50%;transform:translateX(-50%);top:calc(16px + env(safe-area-inset-top));display:flex;align-items:center;gap:.36em;max-width:calc(100vw - 24px);padding:9px 10px 9px 20px;border-radius:28px;background:rgba(20,28,36,.82);color:#fff;font:600 18px/1 -apple-system,"SF Pro Text",Inter,Roboto,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s;z-index:5}
#rose.on{opacity:1;pointer-events:auto}
#rose input{width:84px;height:40px;padding:0 12px;margin:0;border:0;border-radius:20px;background:rgba(255,255,255,.94);color:#22303b;font:inherit;outline:0;-webkit-appearance:none;user-select:text;-webkit-user-select:text;touch-action:manipulation}
#rose input:focus{box-shadow:0 0 0 2px #7d1a1c}
#rose.no{animation:no .3s}@keyframes no{25%{margin-left:-7px}75%{margin-left:7px}}
@media(max-width:560px){#rose{top:calc(250px + env(safe-area-inset-top))}}`;
document.head.append(css);
const f=document.createElement('form');f.id='rose';f.innerHTML='<label for="rosei">A rose is a rose is a</label><input id="rosei" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="go">';
document.body.append(f);const i=f.querySelector('input');let gone=false,on=false;
i.tabIndex=-1;
// typing must not drive the game
for(const e of['keydown','keyup','keypress','pointerdown','pointerup','touchstart'])f.addEventListener(e,q=>q.stopPropagation());
const right=()=>/^\s*(a\s+)?rose(\s+is\s+a\s+rose)*\s*[.…]*\s*$/i.test(i.value);
const go=()=>{if(gone)return;gone=true;i.blur();const l=document.getElementById('load');l.querySelector('b').textContent='New York';l.style.transition='opacity .5s';l.style.display='grid';l.style.pointerEvents='auto';requestAnimationFrame(()=>requestAnimationFrame(()=>{l.style.opacity=1}));
  const w=window.G.NET.S.code,o=/\/offline\//.test(location.pathname);window.G.stow();setTimeout(()=>{location.href=(o?'ny':'../ny/')+(w?'#with='+w:'')},620)};
i.addEventListener('input',()=>{if(right())go()});
f.addEventListener('submit',e=>{e.preventDefault();if(right())return go();f.classList.remove('no');void f.offsetWidth;f.classList.add('no');i.select()});
// coming back with the browser's own back button
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
setInterval(()=>{const G=window.G;if(!window.READY||!G||gone)return;const n=!G.BIG.open&&(navigator.onLine||/\/offline\//.test(location.pathname))&&Math.hypot(G.wx(G.pos.x)-LIZ[0],G.wz(G.pos.z)-LIZ[1])<NEAR;if(n===on)return;on=n;f.classList.toggle('on',n);i.tabIndex=n?0:-1;if(!n){i.blur();i.value=''}},200);
