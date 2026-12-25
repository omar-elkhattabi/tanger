import * as G from './gfx.js';import {Battle,portrait} from './battle.js';import {CH,BATTLES,AGES} from './chronicle.js';import {U,ROSTER} from './units.js';import {field} from './era.js';import * as SFX from './sfx.js';
import {$,$$,ic,esc,hex,dialog,toast,store,yr} from './ui.js';
export const game={battle:null,camp:null};
let lastT=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.1,(t-lastT)/1000||.016);lastT=t;const a=game.battle&&!game.battle.dead?game.battle:game.camp;if(a&&a.ready!==false&&!game.hold){a.frame(dt);perf(dt)}}
// drop detail when the phone cannot keep up
let pn=0,ps=0;function perf(dt){if(document.hidden)return;ps+=dt;if(++pn>=90){const f=pn/ps;pn=ps=0;if(f<27&&G.Q.px>1){G.Q.px=Math.max(1,G.Q.px-.25);G.resize()}else if(f<24&&G.Q.near>18)G.Q.near*=.7}}
export function loading(t,s,img){const l=$('#load');l.classList.remove('off');l.innerHTML=`<div><h1>${esc(t)}</h1><p>${esc(s||'')}</p><div class=pb><i></i></div><small></small></div>`;if(img)l.style.backgroundImage=`url(${img})`;return(p,m)=>{$('.pb i',l).style.width=p*100+'%';if(m)$('small',l).textContent=m}}
export const loaded=()=>$('#load').classList.add('off');
export async function fight(cfg){const p=loading(cfg.title||'Battle',cfg.intro||'');await new Promise(r=>setTimeout(r,60));G.R.shadowMap.autoUpdate=true;if(game.battle)game.battle=null;const b=game.battle=new Battle(cfg);b.ready=false;try{const pr=b.run((x,m)=>{p(x,m);if(x>=1){b.ready=true;loaded()}});const r=await pr;game.battle=null;G.R.info.reset();return r}catch(e){console.error(e);game.battle=null;loaded();await dialog(`<h2>The field could not be loaded</h2><p>${esc(e.message)}. Check your connection and try again.</p>`,[{t:'Back',main:1}]);return null}}
export const setup=(b,me=0,o={})=>{const yr0=parseInt(b.y.replace(/\D/g,''))*(/BC/.test(b.y)?-1:1);const f=s=>({n:s.n,cul:s.cul,col:s.col,atk:s.atk,gen:s.gen,units:[{id:ROSTER[s.cul].gen,name:s.gen},...field(s.u,yr0,s.cul).map(id=>({id}))]});return{id:b.id,title:b.t,site:b.site,sky:b.sky,siege:b.siege,air:b[b.b.air?'b':'a'].air,flank:b.b.flank,march:b.march,a:f(b.a),b:f(b.b),me,tip:me===0?b.tip:b.tipb||'',year:parseInt(b.y.replace(/\D/g,''))*(/BC/.test(b.y)?-1:1),intro:b.x[0],high:b.high,...o}};
window.game=game;window.dev={fight,setup,BATTLES,G};
G.renderer($('#gl'));requestAnimationFrame(loop);
// iOS can take the graphics away from a page in the background
{let t;const c=$('#gl');c.addEventListener('webglcontextlost',e=>{e.preventDefault();game.hold=1;game.camp?.saveNow?.();clearTimeout(t);t=setTimeout(()=>dialog('<h2>The picture was lost</h2><p>Your campaign is saved.</p>',[{t:'Reload',main:1}]).then(()=>location.reload()),2500)});c.addEventListener('webglcontextrestored',()=>{clearTimeout(t);game.hold=0})}
if(!window.TEST)import('./menu.js').then(m=>m.start());
