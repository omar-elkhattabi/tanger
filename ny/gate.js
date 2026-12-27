// The way to New York: stand before the lizard on the counter in Kasbah Collective and finish the line.
const LIZ=[222.85,18.63],NEAR=2;
const css=document.createElement('style');css.textContent=`
#rose{position:fixed;left:50%;transform:translateX(-50%);top:calc(16px + env(safe-area-inset-top));display:flex;align-items:center;gap:.36em;max-width:calc(100vw - 24px);padding:9px 10px 9px 20px;border-radius:28px;background:rgba(20,28,36,.82);color:#fff;font:600 18px/1 -apple-system,"SF Pro Text",Inter,Roboto,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s;z-index:5}
#rose.on{opacity:1;pointer-events:auto}
#rose input{width:84px;height:40px;padding:0 12px;margin:0;border:0;border-radius:20px;background:rgba(255,255,255,.94);color:#22303b;font:inherit;outline:0;-webkit-appearance:none;user-select:text;-webkit-user-select:text;touch-action:manipulation}
#rose input:focus{box-shadow:0 0 0 2px #7d1a1c}
#rose.no{animation:no .3s}@keyframes no{25%{margin-left:-7px}75%{margin-left:7px}}
@media(max-width:560px){#rose{top:calc(250px + env(safe-area-inset-top))}}`;
css.textContent+=`#d55{position:fixed;left:50%;transform:translateX(-50%);top:calc(16px + env(safe-area-inset-top));height:52px;padding:0 26px;border:0;border-radius:26px;background:rgba(255,255,255,.95);color:#1c2730;font:600 18px/1 -apple-system,"SF Pro Text",Inter,Roboto,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s;z-index:5;touch-action:manipulation}#d55.on{opacity:1;pointer-events:auto}@media(max-width:560px){#d55{top:calc(250px + env(safe-area-inset-top))}}`;document.head.append(css);
const f=document.createElement('form');f.id='rose';f.innerHTML='<label for="rosei">A rose is a rose is a</label><input id="rosei" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="go">';
document.body.append(f);const i=f.querySelector('input');let gone=false,on=false;
i.tabIndex=-1;
// typing must not drive the game
for(const e of['keydown','keyup','keypress','pointerdown','pointerup','touchstart'])f.addEventListener(e,q=>q.stopPropagation());
const right=()=>/^\s*(a\s+)?rose(\s+is\s+a\s+rose)*\s*[.…]*\s*$/i.test(i.value);
const go=async()=>{if(gone)return;gone=true;i.blur();f.classList.remove('on');on=false;await window.G.travel('ny/a/');i.value='';gone=false};
i.addEventListener('input',()=>{if(right())go()});
f.addEventListener('submit',e=>{e.preventDefault();if(right())return go();f.classList.remove('no');void f.offsetWidth;f.classList.add('no');i.select()});
setInterval(()=>{const G=window.G;if(!window.READY||!G||gone)return;if(!window.CITYF&&Math.hypot(G.wx(G.pos.x)-LIZ[0],G.wz(G.pos.z)-LIZ[1])<14)window.WARP?.ready();const n=!G.BIG.open&&!window.CITYF&&Math.hypot(G.wx(G.pos.x)-LIZ[0],G.wz(G.pos.z)-LIZ[1])<NEAR;if(n===on)return;on=n;f.classList.toggle('on',n);i.tabIndex=n?0:-1;if(!n){i.blur();i.value=''}},200);

// The second way over: the doors of the Cinéma Rif open on East 55th Street, between Lexington and Third.
const RIF=[499.5,495.2],d55=document.createElement('button');d55.id='d55';d55.type='button';d55.textContent='55th Street';d55.tabIndex=-1;document.body.append(d55);let dn=false;
for(const e of['pointerdown','touchstart','keydown'])d55.addEventListener(e,q=>q.stopPropagation());
d55.addEventListener('click',async e=>{e.stopPropagation();if(gone||!dn)return;gone=true;d55.classList.remove('on');dn=false;await window.G.travel('e55/a/');gone=false});
setInterval(()=>{const G=window.G;if(!window.READY||!G||gone)return;const d=window.CITYF?1e9:Math.hypot(G.wx(G.pos.x)-RIF[0],G.wz(G.pos.z)-RIF[1]);if(d<16)window.WARP?.ready();const n=!G.BIG.open&&d<4;if(n===dn)return;dn=n;d55.classList.toggle('on',n);d55.tabIndex=n?0:-1},200);
