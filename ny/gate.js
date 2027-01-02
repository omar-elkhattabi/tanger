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
const go=async()=>{if(gone)return;gone=true;i.blur();f.classList.remove('on');on=false;await window.G.travel(null);i.value='';gone=false};
i.addEventListener('input',()=>{if(right())go()});
f.addEventListener('submit',e=>{e.preventDefault();if(right())return go();f.classList.remove('no');void f.offsetWidth;f.classList.add('no');i.select()});
setInterval(()=>{const G=window.G;if(!window.READY||!G||gone)return;if(!window.CITYF&&Math.hypot(G.wx(G.pos.x)-LIZ[0],G.wz(G.pos.z)-LIZ[1])<14)window.WARP?.ready();const n=!G.BIG.open&&!window.CITYF&&Math.hypot(G.wx(G.pos.x)-LIZ[0],G.wz(G.pos.z)-LIZ[1])<NEAR;if(n===on)return;on=n;f.classList.toggle('on',n);i.tabIndex=n?0:-1;if(!n){i.blur();i.value=''}},200);

// The doors: the Cinéma Rif opens on East 55th Street, the gate of the International Cemetery on Church Avenue in Brooklyn.
const DOORS=[[499.5,495.2,'55th Street','e55/a/',4],[-2195.6,834.4,'Church Avenue','chu/a/',5]],d55=document.createElement('button');d55.id='d55';d55.type='button';d55.tabIndex=-1;document.body.append(d55);let dn=null;
for(const e of['pointerdown','touchstart','keydown'])d55.addEventListener(e,q=>q.stopPropagation());
d55.addEventListener('click',async e=>{e.stopPropagation();if(gone||!dn)return;gone=true;const to=dn[3];d55.classList.remove('on');dn=null;await window.G.travel(to);gone=false});
setInterval(()=>{const G=window.G;if(!window.READY||!G||gone)return;let n=null;if(!window.CITYF)for(const o of DOORS){const d=Math.hypot(G.wx(G.pos.x)-o[0],G.wz(G.pos.z)-o[1]);if(d<16)window.WARP?.ready();if(d<o[4]&&!G.BIG.open)n=o}if(n===dn)return;dn=n;if(n)d55.textContent=n[2];d55.classList.toggle('on',!!n);d55.tabIndex=n?0:-1},200);

// On Lexington Avenue the doors of the Chrysler and the Chanin buildings lead into their halls.
const HD=[[-247.5,801,'MetLife Building','met','st'],[-96.4,994.75,'Chrysler Building','lobby',''],[-71.95,1025.4,'Chrysler Building','lobby','42'],[-120.9,1075.3,'Chanin Building','chanin','42'],[-139.3,1055.7,'Chanin Building','chanin','42'],[-118.4,954.6,'Grand Central Market','mkt','lex'],[-265,1027.2,'Grand Central Terminal','vdb','door'],[-214.6,1027.2,'Grand Central Terminal','gps','s42']],SD=[[806.6,1074.9,'Cinéma Goya','goy','door',[807.3,1073.7,2.618]],[814.75,1156.15,'Cinéma Roxy','rox','door',[813.55,1155.75,-1.934]],[2932.01,1847.13,'Gare Tanger Ville','gar','door',[2931.05,1845.37,-2.645]],[2900.06,1882.85,'Gare Tanger Ville','gar','n1',[2899.01,1880.91,-2.645]],[2907.97,1878.56,'Gare Tanger Ville','gar','n2',[2906.93,1876.63,-2.645]],[2989.42,1950.23,'Gare Tanger Ville','gar','s1',[2990.61,1952.43,0.496]],[2996.45,1946.42,'Gare Tanger Ville','gar','s2',[2997.64,1948.62,0.496]]],dh=d55.cloneNode();dh.id='dhall';dh.className='';dh.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(16px + env(safe-area-inset-top));height:52px;padding:0 26px;border:0;border-radius:26px;background:rgba(255,255,255,.95);color:#1c2730;font:600 18px/1 -apple-system,"SF Pro Text",Inter,Roboto,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s;z-index:5;touch-action:manipulation';document.body.append(dh);let hn=null;
if(matchMedia('(max-width:560px)').matches)dh.style.top='calc(366px + env(safe-area-inset-top))';for(const e of['pointerdown','touchstart','keydown'])dh.addEventListener(e,q=>q.stopPropagation());
dh.addEventListener('click',async e=>{e.stopPropagation();if(gone||!hn)return;gone=true;const h=hn;dh.style.opacity=0;await window.WARP.into(h[3],h[4],h[5])});
setInterval(()=>{const G=window.G;if(!window.READY||!G||gone)return;let n=null;if((window.CITYF==='e55/a/'||!window.CITYF)&&!G.BIG.open)for(const o of window.CITYF?HD:SD)if(Math.hypot(G.wx(G.pos.x)-o[0],G.wz(G.pos.z)-o[1])<4.5)n=o;if(n===hn)return;hn=n;if(n)dh.textContent=n[2];dh.style.opacity=n?1:0;dh.style.pointerEvents=n?'auto':'none';dh.tabIndex=n?0:-1},200);
