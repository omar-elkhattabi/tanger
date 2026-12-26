// Battlefield command for the computer, and for any of your units you hand over
import {mounted,ranged,FORMS} from './sim.js';
import {clamp} from './gfx.js';
export class Commander{
 constructor(sim,side,o={}){this.s=sim;this.side=side;this.atk=!!o.atk;this.siege=o.siege;this.skill=o.skill??1;this.t=o.delay||0;this.started=false;this.phase='open';this.modern=o.modern}
 step(dt){this.t-=dt;if(this.t>0)return;this.t=1.4+this.s.R()*.5;const s=this.s;
  // men holding a town do not stand by: without orders they answer whoever breaks in or stands on the square
  if(this.siege&&!this.atk&&s.walls&&s.flagPt){const F=s.flagPt,inn=s.units.filter(e=>e.side!==this.side&&!e.gone&&!e.rout&&s.walls.inside(e.cx,e.cz));if(inn.length)for(const u of s.units){if(u.side!==this.side||u.ai||u.gone||u.rout||u.cur||u.eng>.08||u.gen||u.d.k==='art'||u.held)continue;const near=inn.map(e=>[Math.hypot(e.cx-u.cx,e.cz-u.cz),e]).sort((a,b)=>a[0]-b[0])[0],sq=inn.find(e=>Math.hypot(e.cx-F.x,e.cz-F.z)<34),sh=['miss','gun','skirm'].includes(u.d.k)&&u.ammo>3;if(sh&&near[0]>22)continue;const t=near[0]<60?near[1]:sq;if(t)s.order(u,{k:'atk',u:t,run:true})}}
  const me=s.units.filter(u=>u.side===this.side&&!u.gone&&!u.rout&&u.ai),en=s.units.filter(u=>u.side!==this.side&&!u.gone&&!u.rout);if(!me.length||!en.length)return;
  const pow=L=>L.reduce((a,u)=>a+u.men.length*(u.d.a+u.d.d+u.d.g+(u.d.R?u.d.G*.4:0))/60,0);const mine=s.units.filter(u=>u.side===this.side&&!u.gone&&!u.rout),pm=pow(mine),pe=pow(en);
  const C={x:0,z:0},E={x:0,z:0};let n=0;for(const u of mine){C.x+=u.cx;C.z+=u.cz;n++}C.x/=n;C.z/=n;n=0;for(const u of en){E.x+=u.cx;E.z+=u.cz;n++}E.x/=n;E.z/=n;const D=Math.hypot(E.x-C.x,E.z-C.z),dir=Math.atan2(E.x-C.x,E.z-C.z);
  if(!this.atk){ // a defender stands, unless it is being shot apart or the enemy is ruined
   const lost=mine.reduce((a,u)=>a+u.lost,0)/mine.reduce((a,u)=>a+u.n0,1);const shot=en.reduce((a,u)=>a+u.shots,0)>mine.reduce((a,u)=>a+u.shots,0)*1.5+200;if((lost>.14&&shot&&!this.siege&&!this.modern)||pm>pe*2.1&&s.t>60&&!this.siege)this.atk=true}
  if(this.siege&&!this.atk)for(const g of s.walls.segs)if(g.broken&&!g.sent){g.sent=1;me.filter(u=>!u.wallGuard&&!u.gen&&!mounted(u.d)&&u.d.k!=='art'&&u.eng<.1).sort((p,q)=>Math.hypot(p.cx-g.cx,p.cz-g.cz)-Math.hypot(q.cx-g.cx,q.cz-g.cz)).slice(0,2).forEach((u,i)=>s.order(u,{k:'mv',x:g.cx-g.nx*(13+i*7),z:g.cz-g.nz*(13+i*7),yaw:Math.atan2(g.nx,g.nz),run:true}))}
  for(const u of me){const d=u.d;if(u.wait||u.raid&&u.eng<.3)continue;if(u.eng>.18){u.stuck=(u.stuck||0)+1;if(d.k==='lcav'&&u.stuck>5&&u.mor<u.mor0*.5&&s.R()<.4){this.away(u,E,90);u.stuck=0}continue}u.stuck=0;if(u.gen){this.general(u,C,E,dir,mine,D);continue}
   if(u.wallGuard)continue;
   if(this.siege&&this.atk&&d.k!=='art'&&d.k!=='mg'&&this.storm(u,s))continue;
   if(d.k==='art'){if(this.siege&&this.atk&&!(u.wallT&&!u.wallT.broken)){const W=s.walls;if(W&&!W.segs.some(g=>g.broken&&!g.gate)){const m=W.segs.slice(3,-3);u.wallT=m[(u.i*3)%m.length]}}const T=u.wallT&&!u.wallT.broken?{cx:u.wallT.cx,cz:u.wallT.cz}:s.enemyNear(u,2000)?.e;if(T){const q=Math.hypot(T.cx-u.cx,T.cz-u.cz);if(q>d.R*.85&&this.atk&&!u.cur)s.order(u,{k:'mv',x:u.cx+Math.sin(dir)*60,z:u.cz+Math.cos(dir)*60,yaw:dir})}continue}
   const near=s.enemyNear(u,2000);if(!near){if(this.atk&&!u.cur)s.order(u,{k:'mv',x:u.cx+Math.sin(dir)*45,z:u.cz+Math.cos(dir)*45,yaw:dir});continue}const e=near.e,q=near.d;
   if(ranged(d)&&u.ammo>0){const rif=['rifle','mg','gun'].includes(d.k);
    if(d.k==='hacav'||d.k==='skirm'){ // sting and slip away
      if(q<(d.k==='skirm'?17:30)&&!e.rout&&e.d.s<=d.s+.6&&s.R()<.7){this.away(u,e,d.R*.75);continue}if((this.atk||q<d.R*1.9)&&q>d.R*.72&&!u.cur){const a=Math.atan2(e.cx-u.cx,e.cz-u.cz),k=q-d.R*.62;s.order(u,{k:'mv',x:u.cx+Math.sin(a)*k,z:u.cz+Math.cos(a)*k,yaw:a,run:mounted(d)})}continue}
    if(this.siege&&this.atk&&!rif){if(q>d.R*.7&&!u.cur){const a=Math.atan2(e.cx-u.cx,e.cz-u.cz);s.order(u,{k:'mv',x:u.cx+Math.sin(a)*Math.min(60,q-d.R*.6),z:u.cz+Math.cos(a)*Math.min(60,q-d.R*.6),yaw:a})}continue}
    const want=rif?d.R*(this.atk?(d.k==='rifle'?.62:.7):.9):d.R*.72;
    if(rif&&d.k!=='mg'&&(e.mor<e.mor0*.38||pm>pe*1.7||u.shots>u.n0*(d.k==='rifle'?16:7))&&this.atk&&q<want*1.15&&u.mor>u.mor0*.5&&s.R()<.35){s.order(u,{k:'atk',u:e,run:true});u.melee=1;u.fire=q>40;continue}
    if(this.atk&&(q>want||!u.tgt)&&!u.cur){const a=Math.atan2(e.cx-u.cx,e.cz-u.cz),k=clamp(q-want*.92,14,d.k==='rifle'?48:80);if(d.k==='rifle'&&u.form!=='loose')s.setForm(u,'loose');s.order(u,{k:'mv',x:u.cx+Math.sin(a)*k,z:u.cz+Math.cos(a)*k,yaw:a,run:d.k==='rifle'&&q<d.R*1.2})}
    else if(!this.atk&&!rif&&q<26&&e.eng<.1&&s.R()<.5)this.away(u,e,55);continue}
   if(mounted(d)){const tg=this.prey(u,en.filter(e=>e.seen!==false),dir);if(!tg)continue;const foot=me.some(f=>!mounted(f.d)&&!ranged(f.d)&&!f.gen),with_=!foot||tg.eng>.1||s.t>150||me.some(f=>!mounted(f.d)&&!ranged(f.d)&&Math.hypot(f.cx-tg.cx,f.cz-tg.cz)<95)||d.k==='lcav';const go=with_&&(this.atk?(D<330||q<200):q<130||(e.eng>.2&&q<220));if(go&&this.ready(u,tg,s)){const fl=this.flankPt(u,tg);if(fl&&!u.fl){u.fl=1;s.order(u,{k:'mv',x:fl[0],z:fl[1],run:true});s.order(u,{k:'atk',u:tg,run:true},1)}else if(!u.cur||u.cur.k!=='atk'||u.atk!==tg&&s.R()<.15)s.order(u,{k:'atk',u:tg,run:true})}
     else if(this.atk&&!u.cur){const a=dir;s.order(u,{k:'mv',x:u.cx+Math.sin(a)*70,z:u.cz+Math.cos(a)*70,yaw:a})}continue}
   // foot
   const cav=mounted(e.d)&&q<75&&!e.rout;if(cav&&['spear','pike'].includes(d.k)&&u.form==='line'&&!u.cur?.k){s.setForm(u,'wall')}else if(!cav&&u.form==='wall'&&this.atk)s.setForm(u,'line');
   if(this.siege&&!this.atk){if(q<34||q<70&&s.walls.inside(e.cx,e.cz))s.order(u,{k:'atk',u:e});continue}
   if(this.siege&&this.atk){const W=s.walls,p=s.flagPt;const br=W.segs.filter(g=>g.broken);const guns=mine.some(v=>v.d.k==='art'&&v.ammo>3);if(guns&&!br.length&&s.t<100){if(!u.cur&&q>150)s.order(u,{k:'mv',x:u.cx+Math.sin(dir)*20,z:u.cz+Math.cos(dir)*20,yaw:dir});continue}
     if(q<38&&W.inside(u.cx,u.cz)===W.inside(e.cx,e.cz)){s.order(u,{k:'atk',u:e,run:true});continue}if(!u.cur||s.R()<.06){if(br.length){const g=br[u.i%br.length],sg=W.inside(u.cx,u.cz)?1:-1;if(sg<0){s.order(u,{k:'mv',x:g.cx+g.nx*14,z:g.cz+g.nz*14,run:true,files:9});s.order(u,{k:'mv',x:g.cx-g.nx*24,z:g.cz-g.nz*24,run:true},1);s.order(u,{k:'mv',x:p.x,z:p.z},1);continue}}s.order(u,{k:'mv',x:p.x+(s.R()-.5)*30,z:p.z+(s.R()-.5)*20})}continue}
   const strike=this.atk?105:48;if(q<strike){const tg=this.foe(u,en.filter(e=>e.seen!==false))||e;if(!u.cur||u.cur.k!=='atk'||s.R()<.08)s.order(u,{k:'atk',u:tg,run:this.atk&&q<42});}
   else if(this.atk&&!u.cur){const hold=mine.some(v=>ranged(v.d)&&v.ammo>v.d.A*.55&&v.tgt&&['miss','gun'].includes(v.d.k))&&q<120&&s.t<62;if(!hold){const lead=Math.min(...mine.filter(v=>!mounted(v.d)).map(v=>Math.hypot(E.x-v.cx,E.z-v.cz)));const my=Math.hypot(E.x-u.cx,E.z-u.cz);const k=my<lead+12?46:78;s.order(u,{k:'mv',x:u.cx+Math.sin(dir)*k,z:u.cz+Math.cos(dir)*k,yaw:dir})}}}}
 // once the wall is open everyone goes in: outside, through the gap, then for the flag
 storm(u,s){const W=s.walls,br=W.segs.filter(g=>g.broken),d=u.d,p=s.flagPt,shoots=['gun','miss'].includes(d.k);if(!br.length||s.t<(shoots?120:75))return false;const e=s.enemyNear(u,400),into=W.inside(u.cx,u.cz);
  if(into){if(e&&e.d<(shoots?34:60)&&W.inside(e.e.cx,e.e.cz)){if(!u.cur||u.cur.k!=='atk'){s.order(u,{k:'atk',u:e.e,run:true});if(shoots&&u.ammo<2)u.melee=1}}else if(!u.cur&&Math.hypot(u.cx-p.x,u.cz-p.z)>14)s.order(u,{k:'mv',x:p.x+(s.R()-.5)*22,z:p.z+(s.R()-.5)*22,run:true});return true}
  if(u.cur&&u.inBr&&s.R()>.05)return true;let g=br[0],bd=1e9;for(const q of br){const D=Math.hypot(q.cx-u.cx,q.cz-u.cz)+(q.i*7+u.i*13)%40;if(D<bd){bd=D;g=q}}u.inBr=1;const f=mounted(d)?5:9;
  s.order(u,{k:'mv',x:g.cx+g.nx*16,z:g.cz+g.nz*16,run:true,files:f});s.order(u,{k:'mv',x:g.cx-g.nx*26,z:g.cz-g.nz*26,run:true,files:f},1);s.order(u,{k:'mv',x:p.x+(s.R()-.5)*20,z:p.z+(s.R()-.5)*20,run:true},1);return true}
 ready(u,t,s){return u.mor>u.mor0*.3&&(u.fat<75)}
 prey(u,en){let b=null,bs=-1e9;for(const e of en){const q=Math.hypot(e.cx-u.cx,e.cz-u.cz);let v=-q/90;const k=e.d.k;if(k==='art'||k==='mg')v+=2.2;if(k==='miss'||k==='gun'||k==='skirm')v+=1.7;if(mounted(e.d))v+=.6;if(['spear','pike'].includes(k)&&e.eng<.2)v-=2.6;if(e.eng>.25)v+=1.5;if(e.gen)v+=.8;v+=1-e.mor/e.mor0;if(this.s.walls&&this.s.walls.inside(u.cx,u.cz)!==this.s.walls.inside(e.cx,e.cz))v-=5;if(v>bs){bs=v;b=e}}return bs>-6?b:null}
 foe(u,en){let b=null,bs=-1e9;for(const e of en){const q=Math.hypot(e.cx-u.cx,e.cz-u.cz);if(q>110)continue;const n=this.s.units.filter(v=>v.side===u.side&&v.atk===e).length;const v=-q/40-n*.9+(e.eng>.2?.5:0);if(v>bs){bs=v;b=e}}return b}
 flankPt(u,e){const q=Math.hypot(e.cx-u.cx,e.cz-u.cz);if(q<110||this.skill<.8)return null;const rx=Math.cos(e.yaw),rz=-Math.sin(e.yaw),sd=((u.cx-e.cx)*rx+(u.cz-e.cz)*rz)>=0?1:-1;const x=e.cx+rx*sd*95-Math.sin(e.yaw)*20,z=e.cz+rz*sd*95-Math.cos(e.yaw)*20;return Math.abs(x)<720&&Math.abs(z)<720&&this.s.f.depth(x,z)<.4?[x,z]:null}
 away(u,e,d){const x=e.cx??e.x,z=e.cz??e.z,a=Math.atan2(u.cx-x,u.cz-z)+(this.s.R()-.5)*.9;this.s.order(u,{k:'mv',x:u.cx+Math.sin(a)*d,z:u.cz+Math.cos(a)*d,yaw:a+Math.PI,run:true})}
 general(u,C,E,dir,mine,D){if(u.cur)return;const w=mine.filter(v=>v!==u&&v.eng>.1).sort((a,b)=>a.mor/a.mor0-b.mor/b.mor0)[0];const x=(w?w.cx:C.x)-Math.sin(dir)*34,z=(w?w.cz:C.z)-Math.cos(dir)*34;if(Math.hypot(x-u.cx,z-u.cz)>32&&!(this.siege&&!this.atk))this.s.order(u,{k:'mv',x,z,yaw:dir});else if(mine.length<3&&this.s.enemyNear(u,60))this.s.order(u,{k:'atk',u:this.s.enemyNear(u,60).e,run:true})}
}
// starting layout
export function deploy(sim,side,units,z,o={}){const face=side===0?Math.PI:0,back=side===0?1:-1;const G={front:[],mid:[],back:[],wing:[],gen:[]};for(const u of units){const k=u.d.k;(u.gen?G.gen:k==='art'||k==='mg'?G.back:mounted(u.d)?G.wing:['skirm'].includes(k)?G.front:['miss'].includes(k)?(o.siege?G.mid:G.front):G.mid).push(u)}
 const row=(L,zz,gap)=>{let w=L.reduce((a,u)=>a+(u.guns.length?16:sim.width(u))+gap,-gap),x=-w/2;for(const u of L){const W=u.guns.length?16:sim.width(u);sim.place(u,x+W/2,zz,face);u.home=face;x+=W+gap}return w};
 const cx=o.x||0;let mid=G.mid;let second=[];if(mid.length>7){second=mid.slice(7);mid=mid.slice(0,7)}const w=row(mid,z,7);row(second,z+back*26,9);row(G.front,z-back*24,10);row(G.back,z+back*(o.siege?30:20),40);if(!mid.length)row(G.front,z,10);
 const L=G.wing.filter((_,i)=>i%2===0),Rr=G.wing.filter((_,i)=>i%2===1);let x=-w/2-18;for(const u of L){const W=sim.width(u);sim.place(u,x-W/2,z+back*6,face);u.home=face;x-=W+9}x=w/2+18;for(const u of Rr){const W=sim.width(u);sim.place(u,x+W/2,z+back*6,face);u.home=face;x+=W+9}
 row(G.gen,z+back*48,10)}
