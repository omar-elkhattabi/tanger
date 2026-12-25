// What to do now: a first season led by the hand, then one clear suggestion at a time
import {BLD,TECH} from './world.js';import {U} from './units.js';import {clamp} from './gfx.js';import {$,ic,esc,store,toast} from './ui.js';import * as SFX from './sfx.js';
const word=o=>o>.66?'You should win':o>.5?'The odds are with you':o>.38?'It could go either way':'They are stronger';
export const guide={
 // the enemies this army could go for, nearest first
 foes(a){const s=this,w=s.w,M=s.mpMax(a),out=[];if(!s.fl||s.sel!==a)s.fl=s.flood(a,Math.max(1,M*a.mp));const D=s.fl.D;const str=a.units.reduce((q,u)=>q+U[u.id].$*u.men/U[u.id].m*(1+u.xp*.08),0)*(1+a.g.lv*.07);
  for(const c in w.c){const q=w.c[c];if(q.o===w.me||!w.atWar(w.me,q.o))continue;const d=w.dist(a,c);if(d>M*2.2)continue;const p=w.pos[c];let r=1e9;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)r=Math.min(r,D[((p[1]|0)+j)*512+(p[0]|0)+i]??1e9);const now=r<=M*a.mp+.01;const df=[...w.garrison(c),...w.armies(q.o).filter(b=>w.dist(b,c)<2.5).flatMap(b=>b.units)].reduce((q,u)=>q+U[u.id].$*u.men/U[u.id].m,0)*(q.b.wall?1.3+q.b.wall*.12:1);out.push({c,now,n:now?1:Math.max(2,Math.ceil(d*1.5/M)),o:str/(str+df),d})}
  return out.sort((x,y)=>y.now-x.now||(y.o>.5)-(x.o>.5)||x.d-y.d).slice(0,3)},
 orders(a){const s=this,w=s.w;if(a.mp<.04)return`<p class=tip>${a.amb?'They lie hidden. Whoever comes this way will not see them.':'This army has marched. It can move again next season.'}</p>`;const L=s.foes(a);s.tg=new Set(L.filter(t=>t.now).map(t=>t.c));const lw=`<div class=lw><button data-do=amb class="${a.amb?'on':''}">${ic('hide',18)} ${a.amb?'Lying in ambush':'Lie in ambush'}</button>${L[0]?.now?`<button data-do=raidl data-c=${L[0].c}>${ic('raid',18)} Raid the land</button>`:''}</div>`;if(!L.length)return`<div class=ods><p class=tip>Tap a place on the lit ground to march there. No enemy town is near.</p>${lw}</div>`;return`<div class=ods>${L.map(t=>`<button data-do=strike data-c=${t.c}>${ic(t.now?'sword':'run',18)}<b>${t.now?'Attack':'March on'} ${esc(w.name(t.c))}</b><small>${t.now?word(t.o):`${t.n} seasons away`}</small></button>`).join('')}${lw}</div>`},
 // one thing worth doing, in order of weight
 advise(){const s=this,w=s.w,f=w.f[w.me],no=(s.no&&s.no.t===w.turn&&s.no.w===w)?s.no:(s.no={t:w.turn,w});const L=[];
  for(const a of w.armies(w.me)){if(a.mp<.5||no['a'+a.id])continue;const near=Object.keys(w.c).some(c=>w.c[c].o!==w.me&&w.atWar(w.me,w.c[c].o)&&w.dist(a,c)<s.mpMax(a)*.9);if(!near)continue;const keep=s.fl,sel=s.sel;s.fl=null;const T=s.foes(a).filter(t=>t.now&&t.o>.5)[0];s.fl=sel?.units&&sel!==a?keep:s.fl;if(!T){no['a'+a.id]=1;continue}L.push({k:'a'+a.id,i:'sword',t:`${a.g.n} can attack ${w.name(T.c)}. ${word(T.o)}.`,b:'Show me',f:()=>{s.focus(a);s.pick(a)}});break}
  const c=w.cities(w.me).filter(c=>!c.bq&&!no['c'+c.k]).sort((a,b)=>w.M.cities[b.k].w-w.M.cities[a.k].w).find(c=>Object.keys(BLD).some(b=>c.b[b]<BLD[b].max&&(!BLD[b].port||w.M.cities[c.k].p)&&w.bcost(c.k,b,w.me)<=f.gold*.6));
  if(!w.armies(w.me).length&&!no.men){const h=w.cities(w.me)[0];if(h)L.push({k:'men',i:'men',t:'You have no army. Raise troops in one of your towns.',b:'Show me',f:()=>{s.focus({k:h.k});s.pick(h)}})}
  if(c)L.push({k:'c'+c.k,i:'town',t:`Nothing is being built in ${w.name(c.k)}.`,b:'Build',f:()=>{s.focus({k:c.k});s.pick(c)}});
  if(!f.res&&!no.craft&&Object.keys(f.tech).length<TECH.length)L.push({k:'craft',i:'book',t:'Your scholars have nothing to study.',b:'Choose',f:()=>s.p_craft('craft')});
  if(w.sg&&!no.pat&&f.gold>1500&&!Object.values(w.pat||{}).some(v=>v))L.push({k:'pat',i:'star',t:'Nobody is paid to build, write or teach.',b:'Choose',f:()=>s.p_craft('art')});
  return L[0]},
 COACH:[
  {t:'This is your army. Tap it.',at:s=>s.w.armies(s.w.me)[0],ok:s=>s.sel?.units&&s.sel.f===s.w.me},
  {t:'It can go anywhere on the lit ground this season. Tap a place there, or an enemy town below.',ok:(s,c)=>c.moved},
  {t:'Now a town. Tap one of yours to build in it and raise troops.',at:s=>s.w.cities(s.w.me)[0],ok:s=>s.sel?.k&&s.sel.o===s.w.me},
  {t:'When you have given your orders, end the season. Then the others move.',end:1,ok:(s,c)=>s.w.turn>c.turn}],
 adv(){const s=this,w=s.w,d=$('#adv');if(!d||s.busy)return;document.body.classList.remove('pend');s.pulse=null;
  if(!store.get('coach',0)&&!s.co)s.co={i:0,turn:w.turn};
  if(s.co){while(s.COACH[s.co.i]&&s.COACH[s.co.i].ok(s,s.co)){s.co.i++;s.co.turn=w.turn;s.co.moved=0;if(s.co.i===2)s.sel?.units&&s.pick(null)}const q=s.COACH[s.co.i];if(q){const x=q.at?.(s);const hid=!$('#pan').hidden;s.pulse=x;if(x&&s.co.f!==s.co.i){s.co.f=s.co.i;s.focus(x)}if(q.end)document.body.classList.add('pend');d.innerHTML=`<em>${s.co.i+1} of ${s.COACH.length}</em><span>${q.t}</span><button data-a=skip>Skip</button>`;d.onclick=e=>{if(e.target.closest('button')){s.co=null;store.set('coach',1);s.adv()}};d.hidden=hid;return}s.co=null;store.set('coach',1);if(w.sg)toast('The strip at the top is the story. Tap it whenever you want the next chapter.',6500)}
  if(s.sel||!$('#pan').hidden){d.hidden=true;return}const q=s.advise();if(!q){document.body.classList.add('pend');d.innerHTML=`${ic('star',20)}<span>${w.sg?.m==='real'?'All is in order. End the season, or go on to the next chapter above.':'All your orders are given. End the season.'}</span>`;d.onclick=null;d.hidden=false;return}
  d.innerHTML=`${ic(q.i,20)}<span>${esc(q.t)}</span><button data-a=go class=main>${q.b}</button><button data-a=no aria-label="Not now">${ic('x',16)}</button>`;d.hidden=false;d.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;SFX.play('tap');if(b.dataset.a==='no'){s.no[q.k]=1;s.adv()}else{s.no[q.k]=1;q.f()}}}
};
