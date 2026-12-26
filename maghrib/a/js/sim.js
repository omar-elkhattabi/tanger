// Battle simulation. Every man is simulated; units give him a place, morale and orders.
import {U} from './units.js';
import {CLIP,LEN} from './crowd.js';
import {clamp,lerp} from './gfx.js';import {tactics} from './tactics.js';
export const DT=1/20;const CELL=3,GN=540,OFF=810;
const HP={cav:58,hcav:66,lcav:50,hacav:50,gen:120,geninf:110};
export const mounted=d=>!!d.h,ranged=d=>!!d.R;
export const FORMS={line:{n:'Line',sx:1,sz:1,r:1},wide:{n:'Thin line',sx:1.05,sz:1,r:.5},column:{n:'Column',sx:1,sz:1.1,r:3.2},loose:{n:'Loose order',sx:2.3,sz:2.2,r:.8},square:{n:'Square',sx:1,sz:1,r:1},wedge:{n:'Wedge',sx:1.15,sz:1.05,r:1},wall:{n:'Shield wall',sx:.78,sz:.8,r:1.3},crescent:{n:'Crescent',sx:1.1,sz:1,r:.8}};
export const formsFor=d=>{if(d.k==='art'||d.k==='mg')return['line'];const f=['line','wide','column','loose'];if(mounted(d))f.push('wedge','crescent');else{f.push('square');if(['spear','inf','pike'].includes(d.k))f.push('wall')}return f};
export class Sim{
 constructor(field,rand){this.f=field;this.R=rand||Math.random;this.t=0;this.units=[];this.n=0;this.cap=0;this.ev=[];this.fx=[];this.shots=[];this.over=null;this.walls=null;this.heat=0;this.log=[]}
 alloc(cap){this.cap=cap;for(const k of['px','pz','ox','oz','vx','vz','yaw','oy','hp','cd','at','rowT','rnd','tx','tz','chg','hx','hz','y','oyy','bl'])this[k]=new Float32Array(cap);for(const k of['st','clip','det','flag'])this[k]=new Uint8Array(cap);for(const k of['u','slot','tg','nxt','kills'])this[k]=new Int32Array(cap);this.head=new Int32Array(GN*GN)}
 // st: 0 alive 1 dying/dead 2 left the field
 addUnit(id,side,x,z,yaw,o={}){const d=U[id],m=Math.max(1,Math.round((o.men||d.m)*(o.scale||1)));const w=mounted(d)?1.75:d.k==='pike'?1.05:.98,h=mounted(d)?3.0:d.k==='pike'?1.15:1.25;
  const u={i:this.units.length,id,d,side,n0:m,start:m,x,z,yaw,tx:x,tz:z,tyaw:yaw,men:[],form:'line',w,h,q:[],atk:null,run:false,fire:true,ammo:d.A||0,mor:d.q+(o.xp||0)*3,mor0:d.q+(o.xp||0)*3,fat:0,rout:0,gone:false,xp:o.xp||0,kills:0,lost:0,recent:0,ai:!!o.ai,hold:false,cx:x,cz:z,eng:0,name:o.name||d.n,ref:o.ref,ld:0,flankT:0,sup:0,ab:0,abT:0,gen:d.k==='gen'||d.k==='geninf',guns:[],climb:false,shots:0,seen:true,atkBonus:o.atk||0};
  u.files=this.defFiles(u);if(d.guns){u.w=3;for(let g=0;g<d.guns;g++)u.guns.push({x,z,yaw,cd:this.R()*d.L*.6,rec:0,a:1})}
  for(let k=0;k<m;k++){const i=this.n++;this.u[i]=u.i;this.st[i]=0;this.hp[i]=(HP[d.k]||30)*(1+u.xp*.05);this.rnd[i]=this.R();this.cd[i]=this.R()*1.5;this.tg[i]=-1;u.men.push(i);this.slot[i]=k}
  this.units.push(u);this.place(u,x,z,yaw);return u}
 defFiles(u){const n=u.men.length||u.n0,F=FORMS[u.form],b=mounted(u.d)?Math.ceil(n/3):u.d.k==='pike'?Math.ceil(Math.sqrt(n*2)):Math.ceil(n/4);if(u.d.guns)return n;return clamp(Math.round(b/F.r),1,n)}
 width(u){return u.files*u.w*FORMS[u.form].sx}
 slotPos(u,k,out){const n=u.men.length,F=FORMS[u.form],sx=u.w*F.sx,sz=u.h*F.sz;let X,Z;
  if(u.d.guns){const g=k%u.d.guns,r=k/u.d.guns|0;X=(g-(u.d.guns-1)/2)*7+(r%2?.95:-.95);Z=-.2-(r>>1)*1.5}
  else if(u.form==='square'){const per=n,s=Math.max(3,Math.ceil(per/8)),ring=k<s*4?0:1,q=ring?k-s*4:k,ss=Math.max(1,ring?Math.ceil((per-s*4)/4):s),side=Math.floor(q/ss)%4,t=(q%ss+.5)/ss-.5,h=s*u.w/2-(ring?1.2:0);X=[t*2*h,h,-t*2*h,-h][side];Z=[h,-t*2*h,-h,t*2*h][side];out[2]=[0,Math.PI/2,Math.PI,-Math.PI/2][side]}
  else if(u.form==='wedge'){let r=0,c=k;while(c>r*2){c-=r*2+1;r++}X=(c-r)*sx;Z=-r*sz*.75+u.h*2}
  else{const c=k%u.files,r=k/u.files|0,last=r===((n-1)/u.files|0)?n-r*u.files:u.files;X=(c-(last-1)/2)*sx;Z=-r*sz;if(u.form==='crescent')Z+=Math.abs(X)**1.6*.05-2;if(u.form==='loose'){const q=Math.sin(k*12.9898)*43758.5;X+=((q-Math.floor(q))-.5)*sx*.6;const e=Math.sin(k*78.233)*12543.1;Z+=((e-Math.floor(e))-.5)*sz*.6}}
  if(u.form!=='square')out[2]=0;const c=Math.cos(u.yaw),s=Math.sin(u.yaw);out[0]=u.x+X*c+Z*s;out[1]=u.z-X*s+Z*c;return out}
 place(u,x,z,yaw){u.x=u.tx=x;u.z=u.tz=z;u.yaw=u.tyaw=yaw;const o=[0,0,0];u.men.forEach((i,k)=>{this.slot[i]=k;this.slotPos(u,k,o);this.px[i]=this.ox[i]=o[0]+(this.rnd[i]-.5)*.25;this.pz[i]=this.oz[i]=o[1]+(this.R()-.5)*.25;this.yaw[i]=this.oy[i]=yaw+o[2];this.vx[i]=this.vz[i]=0;this.y[i]=this.oyy[i]=this.f.h(this.px[i],this.pz[i]);this.clip[i]=0;this.at[i]=this.R()*3});u.guns.forEach((g,k)=>{const X=(k-(u.guns.length-1)/2)*7;g.x=x+X*Math.cos(yaw)+Math.sin(yaw)*1.2;g.z=z-X*Math.sin(yaw)+Math.cos(yaw)*1.2;g.yaw=yaw});this.cen(u)}
 cen(u){let x=0,z=0,n=0;for(const i of u.men)if(!this.det[i]){x+=this.px[i];z+=this.pz[i];n++}if(!n)for(const i of u.men){x+=this.px[i];z+=this.pz[i];n++}if(n){u.cx=x/n;u.cz=z/n}}
 reslot(u){ // give every man the nearest sensible place
  const c=Math.cos(u.yaw),s=Math.sin(u.yaw),A=u.men.map(i=>{const x=this.px[i]-u.cx,z=this.pz[i]-u.cz;return[i,x*c-z*s,x*s+z*c]});
  if(u.d.guns||u.form==='square'||u.form==='wedge'){if(!u.d.guns)A.sort((a,b)=>b[2]-a[2]);u.men=A.map(a=>a[0])}else{A.sort((a,b)=>b[2]-a[2]);const o=[];for(let r=0;r<A.length;r+=u.files)o.push(...A.slice(r,r+u.files).sort((a,b)=>a[1]-b[1]));u.men=o.map(a=>a[0])}
  u.men.forEach((i,k)=>this.slot[i]=k)}
 setForm(u,f){u.form=f;u.files=this.defFiles(u);this.reslot(u)}
 // orders ---------------------------------------------------------------
 order(u,o,add){if(u.rout||u.gone)return;if(!add&&o.k==='mv')u.hunt=0;if(!add&&(o.k==='mv'&&!o.lie||o.k==='atk'))u.wait=false;if(!add){u.late=o.k==='atk'&&o.late?this.t+70:0;u.gw=0;u.gh=null}u.oT=this.t;u.hold=false;if(!add){u.q=[];u.cur=null}u.q.push(o);if(!u.cur)this.next(u)}
 next(u){const o=u.q.shift();u.cur=o||null;u.atk=null;if(!o)return;u.run=!!o.run;if(o.k==='atk'){u.atk=o.u;return}
  const back=o.yaw!==undefined&&Math.cos(o.yaw-u.yaw)<-.3;if(o.files&&!u.d.guns)u.files=clamp(o.files,1,u.men.length);
  let yaw=o.yaw;if(yaw===undefined)yaw=Math.hypot(o.x-u.x,o.z-u.z)>12?Math.atan2(o.x-u.x,o.z-u.z):u.yaw;u.tyaw=yaw;u.tx=clamp(o.x,-745,745);u.tz=clamp(o.z,-745,745);
  const dir=Math.atan2(u.tx-u.x,u.tz-u.z),far=Math.hypot(u.tx-u.x,u.tz-u.z)>16;const want=far?dir:yaw;if(Math.cos(want-u.yaw)<.55){u.yaw=want;u.x=u.cx;u.z=u.cz;this.reslot(u)}u.route=this.path(u)}
 stop(u){u.hunt=0;u.q=[];u.cur=null;u.atk=null;u.tx=u.x;u.tz=u.z;u.tyaw=u.yaw;u.route=null}
 // walls ----------------------------------------------------------------
 setWalls(w){this.walls=w}
 path(u){u.gw=0;if(!this.walls)return null;const ft=!mounted(u.d)&&!u.d.guns;const W=this.walls,a=W.inside(u.x,u.z),b=W.inside(u.tx,u.tz);if(a===b)return null;let best=null,bd=1e9;for(const g of W.segs)if(g.broken||(g.gate&&(u.side===W.side||g.broken))){const d=Math.hypot(g.cx-u.x,g.cz-u.z)+Math.hypot(g.cx-u.tx,g.cz-u.tz);if(d<bd){bd=d;best=g}}if(!best){if(ft)return null;const g=W.segs.find(g=>g.gate);if(!g)return null;u.gw=1;const q=a?-34:34;return[[g.cx+g.nx*q,g.cz+g.nz*q]]}if(ft&&bd>Math.hypot(u.x-u.tx,u.z-u.tz)+(u.side===W.side?1e9:150))return null;const s=a?1:-1;return[[best.cx-best.nx*9*s*-1*-1,best.cz-best.nz*9*s*-1*-1],[best.cx+best.nx*10*s,best.cz+best.nz*10*s]]}
 // tick -----------------------------------------------------------------
 grid(){const h=this.head;h.fill(-1);for(let i=0;i<this.n;i++)if(this.st[i]===0){const a=(this.px[i]+OFF)/CELL|0,b=(this.pz[i]+OFF)/CELL|0;if(a<0||b<0||a>=GN||b>=GN)continue;const c=b*GN+a;this.nxt[i]=h[c];h[c]=i}}
 step(){const s=this,dt=DT;s.t+=dt;s.tick=(s.tick||0)+1;s.ox.set(s.px);s.oz.set(s.pz);s.oy.set(s.yaw);s.oyy.set(s.y);s.grid();
  for(const u of s.units)if(!u.gone)s.unit(u,dt);
  for(const u of s.units)if(!u.gone)s.men_(u,dt);
  s.shoot(dt);if(s.tick%10===0){s.morale(.5);s.spot()}if(s.tick%20===0)s.judge()}
 enemyNear(u,r){let b=null,bd=r;for(const e of this.units)if(e.side!==u.side&&!e.gone&&!e.rout&&e.seen!==false){const d=Math.hypot(e.cx-u.cx,e.cz-u.cz)-(Math.min(this.width(e),40)*.25);if(d<bd){bd=d;b=e}}return b&&{e:b,d:bd}}
 unit(u,dt){const s=this;if(!u.men.length){u.gone=true;return}if((s.tick+u.i)%4===0)s.cen(u);u.abT=Math.max(0,u.abT-dt);u.ab=Math.max(0,u.ab-dt);u.sup=Math.max(0,u.sup-dt*4);
  if((s.tick+u.i)%40===0&&u.dirty){u.dirty=0;if(u.eng<.15||u.men.length<u.n0*.5){u.files=Math.min(u.files,u.men.length);s.reslot(u)}}
  if(u.rout){u.wait=u.raid=false;s.flee(u,dt);return}if((u.wait||u.raid)&&(s.tick+u.i*3)%16===0)s.little(u);
  let tx=u.tx,tz=u.tz,yaw=u.tyaw,go=true;const d=u.d;
  if(u.atk){const e=u.atk;if(e.gone||e.rout&&!mounted(d)||(e.rout&&Math.hypot(e.cx-u.x,e.cz-u.z)>160)){u.atk=null;u.tx=u.x=u.cx;u.tz=u.z=u.cz;u.tyaw=u.yaw;s.next(u);if(u.hunt&&!u.atk&&!u.cur){let b=null,bd=260;for(const q of s.units){if(q.side===u.side||q.gone||q.rout||q.seen===false)continue;const D=Math.hypot(q.cx-u.cx,q.cz-u.cz)+s.units.filter(o=>o.side===u.side&&o.atk===q).length*45;if(D<bd){bd=D;b=q}}if(b)s.order(u,{k:'atk',u:b,run:bd<70})}return}
   const dx=e.cx-u.x,dz=e.cz-u.z,D=Math.hypot(dx,dz);yaw=Math.atan2(dx,dz);const rg=ranged(d)&&u.ammo>0&&u.fire&&!u.melee;
   if(rg){const R=d.R*(d.k==='skirm'?.8:.82);if(D<R&&s.los(u,e)){tx=u.x;tz=u.z;go=false}else{tx=e.cx;tz=e.cz}}
   else{const stand=(u.h*2+(mounted(d)?1:.4));tx=e.cx-Math.sin(yaw)*Math.min(stand,D);tz=e.cz-Math.cos(yaw)*Math.min(stand,D);if(!u.run&&D<(mounted(d)?95:38)&&u.eng<.1)u.run=true;if(D<(mounted(d)?90:40)&&u.eng<.1&&!u.chgT){u.chgT=9;s.fx.push({k:'charge',u})}}
   // horse cannot fight a wall: it waits out of bowshot until a way in is open
   if(s.walls&&mounted(d)&&u.side!==s.walls.side){if(u.gh===null||(s.tick+u.i)%30===0){u.gh=0;if(s.walls.inside(u.cx,u.cz)!==s.walls.inside(e.cx,e.cz)){const a=u.tx,b=u.tz;u.tx=e.cx;u.tz=e.cz;const r=s.path(u),w=u.gw;u.gw=0;u.tx=a;u.tz=b;if(w){const g=s.walls.segs.find(g=>g.gate);u.gh=[g.cx+g.nx*125+(u.i%5-2)*34*g.tx,g.cz+g.nz*125+(u.i%5-2)*34*g.tz];u.route=null}else if(r&&!(u.route&&u.route.length))u.route=r}}if(u.gh){[tx,tz]=u.gh;go=true;if(u.chgT)u.chgT=0;yaw=Math.atan2(e.cx-u.x,e.cz-u.z)}}
   if(Math.cos(yaw-u.yaw)<.2&&u.eng<.2){u.yaw=yaw;u.x=u.cx;u.z=u.cz;s.reslot(u)}}
  if(u.chgT)u.chgT=Math.max(0,u.chgT-dt);
  if(u.route&&u.route.length){[tx,tz]=u.route[0];if(Math.hypot(tx-u.x,tz-u.z)<6){u.route.shift()}yaw=Math.atan2(tx-u.x,tz-u.z)}
  // horse and guns cannot climb: they wait before the gate and go in when it falls
  let hold=false;if(u.gw&&!(u.route&&u.route.length)){if((s.tick+u.i)%30===0){const r=s.path(u);if(!u.gw)u.route=r}if(u.gw){tx=u.x;tz=u.z;hold=true}}
  // horse sent in with the foot stays level with it until the lines meet
  if(u.late&&u.atk){const F=s.units.filter(q=>q.side===u.side&&!q.gone&&!q.rout&&!mounted(q.d)&&!q.guns.length&&!q.gen&&q.atk);if(!F.length||s.t>u.late||u.eng>.05||F.some(q=>q.eng>.1||q.men.length<q.n0*.86||ranged(q.d)&&q.d.R>60&&Math.hypot(q.cx-q.atk.cx,q.cz-q.atk.cz)<q.d.R*.9)||s.units.some(q=>q.side===u.side&&q.rout&&!mounted(q.d)))u.late=0;else{const f=Math.min(...F.map(q=>Math.hypot(q.cx-q.atk.cx,q.cz-q.atk.cz)));if(Math.hypot(u.cx-u.atk.cx,u.cz-u.atk.cz)<f+14)go=false}}
  const dx=tx-u.x,dz=tz-u.z,D=Math.hypot(dx,dz);let mv=D>.6&&go;
  // a crowd stuck at the wall looks for another way
  if(s.walls&&u.cur&&!hold&&(s.tick+u.i*7)%360===0){const p=u.lp;u.lp=[u.cx,u.cz];if(p&&mv&&D>14&&u.eng<.1&&Math.hypot(p[0]-u.cx,p[1]-u.cz)<4){u.x=u.cx;u.z=u.cz;const g=s.walls.near(u.cx,u.cz).g,b=s.walls.segs.find(q=>q.broken);u.route=b?[[b.cx+b.nx*10,b.cz+b.nz*10],[b.cx-b.nx*10,b.cz-b.nz*10]]:[[u.cx+g.tx*26*(s.R()<.5?1:-1)+g.nx*8*(s.walls.inside(u.cx,u.cz)?-1:1),u.cz+g.nz*8*(s.walls.inside(u.cx,u.cz)?-1:1)]]}}
  // turn, then travel
  const face=mv&&D>14&&!u.atk?Math.atan2(dx,dz):yaw;let da=Math.atan2(Math.sin(face-u.yaw),Math.cos(face-u.yaw));const tr=(mounted(d)?1.5:1.1)*dt*(u.d.guns?.6:1);u.yaw+=clamp(da,-tr,tr);
  if(mv){let sp=(u.run?d.s*(1-.35*u.fat/100):Math.min(d.s*.45,mounted(d)?3.8:1.95)*(u.march||1));if(u.form==='wall'||u.form==='square')sp*=.6;if(u.form==='column')sp*=1.12;if(s.f.inRiver(u.x,u.z))sp*=.45;if(Math.abs(da)>.9)sp*=.25;
   const dp=u.h*Math.max(.8,(Math.ceil(u.men.length/u.files)-1)/2),lag=Math.hypot(u.cx-u.x+Math.sin(u.yaw)*dp,u.cz-u.z+Math.cos(u.yaw)*dp);sp*=clamp(1.5-lag/9,.12,1);if(u.eng>.12&&!u.chgT)sp*=.16;const m=Math.min(D,sp*dt);u.x+=dx/D*m;u.z+=dz/D*m;u.moving=1}
  else if(!hold){if(u.moving&&!u.atk){u.moving=0;if(u.q.length)s.next(u);else{if(u.cur&&u.cur.k!=='atk')u.cur=null;u.run=false}}}
  u.fat=clamp(u.fat+dt*(u.eng>.1?.42*(1+s.heat*.5):mv?(u.run?.62*(1+s.heat*.6):.03+s.heat*.05):-.7),0,100);
  if(ranged(d)&&u.fire&&!u.wait&&u.ammo>0&&u.eng<.25&&(!mv||mounted(d)||d.k==='skirm'))s.volley(u,dt);
  if(u.guns.length)s.guns(u,dt,mv)}
 los(u,e){if(this.d3===undefined)this.d3=0;const f=this.f,a=f.h(u.cx,u.cz)+2.2,b=f.h(e.cx,e.cz)+1.6;const arc=!['gun','rifle','mg','hacav'].includes(u.d.k)||u.d.G<30;const lift=u.d.k==='art'?14:arc?9:.8;for(let i=1;i<8;i++){const t=i/8,x=lerp(u.cx,e.cx,t),z=lerp(u.cz,e.cz,t);if(f.h(x,z)>lerp(a,b,t)+lift*Math.sin(t*Math.PI))return false}
  return true}
 pickTarget(u){const d=u.d;if(u.atk&&!u.atk.gone&&Math.hypot(u.atk.cx-u.cx,u.atk.cz-u.cz)<d.R*1.02&&this.los(u,u.atk))return u.atk;let b=null,bs=-1e9;for(const e of this.units){if(e.side===u.side||e.gone||e.seen===false)continue;const D=Math.hypot(e.cx-u.cx,e.cz-u.cz);if(D>d.R)continue;if(e.eng>.3&&!['rifle','mg'].includes(d.k))if(D>1e9)continue;let sc=-D/d.R*1.2-(e.rout?1.4:0)-(e.eng>.25?1.2:0);const a=Math.atan2(e.cx-u.cx,e.cz-u.cz);if(!mounted(d)&&Math.cos(a-u.yaw)<.35)sc-=1.5;if(d.k==='art'||d.k==='mg')sc+=e.men.length/120;if(!this.los(u,e))continue;if(sc>bs){bs=sc;b=e}}return b}
 volley(u,dt){const s=this,d=u.d;if((s.tick+u.i)%8===0)u.tgt=s.pickTarget(u);const e=u.tgt;if(!e||e.gone){return}
  if(d.k==='art')return;const D=Math.hypot(e.cx-u.cx,e.cz-u.cz);if(!u.moving&&!u.atk&&!mounted(d)){const a=Math.atan2(e.cx-u.x,e.cz-u.z);const q=Math.atan2(Math.sin(a-u.yaw),Math.cos(a-u.yaw));if(Math.abs(q)<.9)u.tyaw=u.yaw+clamp(q,-.02,.02)}
  const maxRank=['gun','rifle'].includes(d.k)&&!s.f.siege?(u.form==='loose'||u.ab>0?9:2+(s.f.h(u.cx,u.cz)-s.f.h(e.cx,e.cz)>4?3:0)):99;
  if(d.k==='mg'){u.mgc=(u.mgc||0)-dt;if(u.mgc<=0){u.mgc=d.L/Math.max(1,Math.ceil(u.men.length/4));const w=u.men[(s.R()*Math.min(u.men.length,3))|0];s.fireOne(u,w,e,D);u.ammo-=1/12;u.burst=(u.burst||0)+1;if(u.burst>22){u.burst=0;u.mgc=1.3}e.sup=Math.min(60,e.sup+1.1)}return}
  const vol=u.ab>0&&d.k!=='skirm';let n=0;for(const i of u.men){if(s.st[i]||s.det[i]===2)continue;s.cd[i]-=dt*(vol?1.6:1)*(1-u.fat*.003)*(1-Math.min(.45,u.sup*.008));if(s.cd[i]<=0&&s.tg[i]<0){const k=s.slot[i];if((u.form==='square'?false:(k/u.files|0)>=maxRank))continue;s.cd[i]=d.L*(.82+s.R()*.36);s.fireOne(u,i,e,D);n++}}
  if(n){if(!u.seen||(u.fresh||0)>s.t)s.spring(u,e);u.ammo=Math.max(0,u.ammo-n/Math.max(1,u.men.length));u.shots+=n}}
 fireOne(u,i,e,D){const s=this,d=u.d,sm=['gun','rifle','mg','hacav'].includes(d.k)&&d.G>30;if(!e.men.length)return;const j=e.men[s.R()*e.men.length|0],dx=s.px[j]-s.px[i],dz=s.pz[j]-s.pz[i],r=Math.hypot(dx,dz);s.setClip(i,CLIP.shoot);s.yaw[i]=Math.atan2(dx,dz);
  const cov=s.f.cover(s.px[j],s.pz[j]),up=clamp((s.y[i]-s.y[j])/40,-.18,.22);let p=d.P*((u.amb||0)>s.t?1.28:1)*(1.12-.72*(r/d.R)**1.3)*(1-cov*.75)*(1+up)*(1-u.fat*.0025)*(1+u.xp*.05);
  p=Math.min(.95,p*(u.skill||1));if(s.march)p*=e.mar&&!e.rout?.115:.95;if(e.form==='loose')p*=.62;if(e.d.stealth&&!e.moving)p*=.72;if(e.moving&&mounted(e.d))p*=.7;if(mounted(d)&&u.moving)p*=.7;if(e.crew)p*=.6;if(s.walls&&s.onWall(j))p*=.42;
  const face=Math.cos(s.yaw[j]-Math.atan2(-dx,-dz)),sh=!sm&&['inf','spear'].includes(e.d.k)?(face>.3?(e.form==='wall'?.72:.5):.05):0;p*=1-sh;
  const tof=sm?r/520:r/(d.k==='skirm'||r<60&&d.G>16&&d.R<60?24:42)+.05,hit=s.R()<p,ex=hit?s.px[j]:s.px[j]+(s.R()-.5)*7,ez=hit?s.pz[j]:s.pz[j]+(s.R()-.5)*7;
  s.shots.push({t:s.t+.42+tof,j:hit?j:-1,g:d.G*(.75+s.R()*.5),ap:sm?.75:d.k==='miss'&&d.G>20?.55:.15,u,x:ex,z:ez});
  s.fx.push({k:sm?'gun':d.R<60?'jav':d.o==='archer'&&d.G<14&&d.id==='tribal_sling'?'stone':'arrow',x:s.px[i],y:s.y[i]+(mounted(d)?2.2:1.45),z:s.pz[i],ex,ey:s.f.h(ex,ez)+(hit?1.2:0),ez,t:s.t+.42,tof,mod:['rifle','mg'].includes(d.k),mg:d.k==='mg'})}
 guns(u,dt,mv){const s=this,d=u.d,c=Math.cos(u.yaw),n=u.men.length;if((s.tick+u.i)%10===0&&u.fire&&u.ammo>0)u.tgt=u.wallT&&!u.wallT.broken?null:s.pickTarget(u);const e=u.tgt;
  u.guns.forEach((g,k)=>{const X=(k-(u.guns.length-1)/2)*7,gx=u.x+X*c+Math.sin(u.yaw)*1.2,gz=u.z-X*Math.sin(u.yaw)+c*1.2;g.x+=clamp(gx-g.x,-.09,.09);g.z+=clamp(gz-g.z,-.09,.09);g.rec*=.9;const a=u.wallT&&!u.wallT.broken?Math.atan2(u.wallT.cx-g.x,u.wallT.cz-g.z):e&&!mv?Math.atan2(e.cx-g.x,e.cz-g.z):u.yaw;const q=Math.atan2(Math.sin(a-g.yaw),Math.cos(a-g.yaw));g.yaw+=clamp(q,-.02,.02);
   if(d.k!=='art'||mv||!u.fire||u.ammo<=0||n<=k*4)return;g.cd-=dt*(n>=(k+1)*4?1:.5);if(g.cd>0||Math.abs(q)>.12)return;
   if(u.wallT&&!u.wallT.broken){const w=u.wallT,D=Math.hypot(w.cx-g.x,w.cz-g.z);if(D>d.R){return}s.boom(u,g,w.cx,w.cz,D,w)}else if(e&&!e.gone&&e.men.length){const j=e.men[s.R()*e.men.length|0],D=Math.hypot(s.px[j]-g.x,s.pz[j]-g.z),er=(1.05-d.P)*D*.09;s.boom(u,g,s.px[j]+(s.R()-.5)*er*2+s.vx[j]*D/260,s.pz[j]+(s.R()-.5)*er*2+s.vz[j]*D/260,D,null)}})}
 boom(u,g,x,z,D,w){const s=this,d=u.d,shell=d.id==='howitzer'||d.id==='fr75'||d.id==='rif_gun';g.cd=d.L*(.85+s.R()*.3);g.rec=1;u.ammo-=1/u.guns.length;u.shots++;const tof=D/(shell?330:190);s.fx.push({k:'cannon',x:g.x+Math.sin(g.yaw)*1.5,z:g.z+Math.cos(g.yaw)*1.5,y:s.f.h(g.x,g.z)+.8,ex:x,ez:z,ey:s.f.h(x,z),yaw:g.yaw,t:s.t,tof,shell});s.shots.push({t:s.t+tof,blast:shell?7.5:0,ball:!shell,x,z,u,g:d.G,yaw:g.yaw,w})}
 blast(x,z,r,g,u){const s=this;for(let i=0;i<s.n;i++)if(!s.st[i]){const D=Math.hypot(s.px[i]-x,s.pz[i]-z);if(D<r){const c=s.f.cover(s.px[i],s.pz[i]);s.hurt(i,g*(1-D/r)*(1-c*.6)*(.5+s.R()),u,1);const q=(1-D/r)*6;s.vx[i]+=(s.px[i]-x)/(D+.3)*q;s.vz[i]+=(s.pz[i]-z)/(D+.3)*q}}for(const e of s.units)if(Math.hypot(e.cx-x,e.cz-z)<r+16){e.sup=Math.min(60,e.sup+12);e.mor-=e.side!==u?.side?1.4:0}s.fx.push({k:'blast',x,z,y:s.f.h(x,z),r});s.f.stain(x,z,r*.8,0)}
 shoot(){const s=this,S=s.shots;let w=0;for(const q of S){if(q.t>s.t){S[w++]=q;continue}
   if(q.air||q.blast){if(q.w){q.w.hp-=q.g*1.4;s.wallCheck(q.w);s.fx.push({k:'blast',x:q.x,z:q.z,y:s.f.h(q.x,q.z)+3,r:4})}else s.blast(q.x,q.z,q.blast,q.g,q.u);continue}
   if(q.ball){if(q.w){q.w.hp-=q.g*1.5;s.wallCheck(q.w);s.fx.push({k:'stone',x:q.x,z:q.z,y:s.f.h(q.x,q.z)+3});continue}const c=Math.sin(q.yaw),d=Math.cos(q.yaw);let kills=0;s.fx.push({k:'bounce',x:q.x,z:q.z,y:s.f.h(q.x,q.z)});for(let i=0;i<s.n&&kills<7;i++)if(!s.st[i]){const X=s.px[i]-q.x,Z=s.pz[i]-q.z,L=X*c+Z*d,W=Math.abs(X*d-Z*c);if(L>-3&&L<15&&W<.85){s.hurt(i,q.g*(.6+s.R()*.6),q.u,1);kills++}}for(const e of s.units)if(e.side!==q.u.side&&Math.hypot(e.cx-q.x,e.cz-q.z)<18)e.sup=Math.min(60,e.sup+7);continue}
   if(q.j>=0&&!s.st[q.j]){s.hurt(q.j,q.g,q.u,q.ap);const e=s.units[s.u[q.j]];e.sup=Math.min(60,e.sup+1.6)}else{const e=s.units[0];s.fx.push({k:'puff',x:q.x,z:q.z,y:s.f.h(q.x,q.z)})}}S.length=w}
 hurt(i,g,by,ap){const s=this;if(s.st[i])return;const e=s.units[s.u[i]];g=Math.max(1,g-e.d.r*1.5*(1-ap));s.hp[i]-=g;s.bl[i]=Math.min(1,s.bl[i]+g/45);if(s.hp[i]<=0)s.die(i,by)}
 die(i,by){const s=this,u=s.units[s.u[i]];s.st[i]=1;s.clip[i]=s.R()<.55?CLIP.dieA:CLIP.dieB;s.at[i]=0;s.bl[i]=1;const k=u.men.indexOf(i);if(k>=0)u.men.splice(k,1);u.lost++;u.recent+=1;u.dirty=1;if(by){by.kills++}s.fx.push({k:'die',x:s.px[i],z:s.pz[i],y:s.y[i],h:mounted(u.d)});if(s.R()<.5)s.f.stain(s.px[i],s.pz[i],1.4,1);if(s.lead===i){s.lead=-1;s.fx.push({k:'leaddead'})}
  if(!u.men.length){u.gone=true;s.fx.push({k:'wiped',u});if(u.gen)s.genDead(u)}else if(u.gen&&u.men.length<u.n0*.3&&!u.gd&&s.R()<.35){u.gd=1;s.genDead(u)}}
 genDead(u){if(u.gdone)return;u.gdone=1;this.fx.push({k:'general',u});for(const e of this.units)if(e.side===u.side)e.mor-=e===u?10:16;else e.mor+=6}
 setClip(i,c){if(this.clip[i]!==c){this.clip[i]=c;this.at[i]=0}else if(c===CLIP.shoot||c===4||c===5)this.at[i]=0}
 onWall(i){return this.y[i]-this.f.h(this.px[i],this.pz[i])>2.5}
 men_(u,dt){const s=this,d=u.d,mt=mounted(d),o=[0,0,0],reach=(d.k==='pike'?4.2:d.k==='spear'?2.7:mt?2.9:1.75),rad=mt?.95:.42;let eng=0,vmax=(u.run||u.rout?d.s*1.12:Math.max(d.s*.52,mt?4:2.1))*(1-.3*u.fat/100);if(u.eng>.1||u.chgT)vmax=Math.max(vmax,d.s*.9);const aggr=u.atk||u.eng>0||!u.hold;
  for(let k=0;k<u.men.length;k++){const i=u.men[k];if(s.st[i])continue;let gx,gz,gy=u.yaw,free=false;
   if(s.lead===i&&s.ctl){gx=s.px[i]+s.ctl.x*4;gz=s.pz[i]+s.ctl.z*4;gy=s.ctl.yaw;free=true}
   else if(s.det[i]){gx=s.hx[i];gz=s.hz[i];gy=s.hy_?.[i]??u.yaw}
   else if(u.atk&&u.eng>.04&&s.tg[i]<0&&!ranged(d)&&d.k!=='lcav'&&u.form!=='wall'&&u.form!=='square'&&u.atk.men.length&&!s.walls){const q=u.atk.men[(i*7)%u.atk.men.length],X=s.px[q]-s.px[i],Z=s.pz[q]-s.pz[i],L=Math.hypot(X,Z);if(L<48){gx=s.px[q]-X/L*reach;gz=s.pz[q]-Z/L*reach;gy=Math.atan2(X,Z)}else{s.slotPos(u,s.slot[i],o);gx=o[0];gz=o[1];gy=u.yaw+o[2]}}
   else{s.slotPos(u,s.slot[i],o);gx=o[0];gz=o[1];gy=u.yaw+o[2]}
   if(u.rout){gx=s.px[i]+(u.fx_||0)*9+(s.rnd[i]-.5)*7;gz=s.pz[i]+(u.fz_||0)*9+(s.rnd[i]*7%1-.5)*4;gy=Math.atan2(gx-s.px[i],gz-s.pz[i])}
   const x=s.px[i],z=s.pz[i];
   // find a man to fight
   if(!u.rout&&s.clip[i]!==12&&(s.tick+i)%6===0){const seek=u.eng>.02||u.atk?(mt?5.5:4.6):3.4;let b=-1,bd=seek*seek;const ca=(x+OFF)/CELL|0,cb=(z+OFF)/CELL|0;for(let a=ca-2;a<=ca+2;a++)for(let c=cb-2;c<=cb+2;c++){if(a<0||c<0||a>=GN||c>=GN)continue;for(let j=s.head[c*GN+a];j>=0;j=s.nxt[j]){const e=s.units[s.u[j]];if(e.side===u.side||s.st[j])continue;const X=s.px[j]-x,Z=s.pz[j]-z,D=X*X+Z*Z+(e.rout?6:0);if(D<bd&&Math.abs(s.y[j]-s.y[i])<2.2){bd=D;b=j}}}s.tg[i]=b}
   let j=s.tg[i];if(j>=0&&(s.st[j]||u.rout)){j=s.tg[i]=-1}
   let sp=vmax;if(j>=0){eng++;const X=s.px[j]-x,Z=s.pz[j]-z,D=Math.hypot(X,Z),R=reach*.8;if(!free){gx=s.px[j]-X/D*R;gz=s.pz[j]-Z/D*R;if(!aggr&&D>reach*1.6){s.slotPos(u,s.slot[i],o);gx=o[0];gz=o[1]}}gy=Math.atan2(X,Z);if(!ranged(d)||d.k==='skirm'||D<4)s.cd[i]-=dt;else if(ranged(d))s.cd[i]-=dt*.2;
     if(D<reach&&s.cd[i]<=0){s.strike(u,i,j,D);s.cd[i]=(mt?1.5:1.35)*(.75+s.R()*.55)*(1+u.fat*.004)}
     else if(mt&&D<reach+.6&&s.chg[i]>d.s*.55){s.strike(u,i,j,D);s.cd[i]=1.1}}
   // steer
   let dx=gx-x,dz=gz-z,D=Math.hypot(dx,dz),want=free?(s.ctl.m*d.s*1.08):Math.min(sp,D*(D>2?1.7:2.3));if(D<.12)want=0;let ax=D>.01?dx/D*want:0,az=D>.01?dz/D*want:0;
   const slope=(s.f.h(x+(ax>0?1:-1),z)-s.f.h(x,z))*Math.sign(ax)*.5+(s.f.h(x,z+(az>0?1:-1))-s.f.h(x,z))*Math.sign(az)*.5;if(want>.5){const m=clamp(1-slope*.9,.45,1.12);ax*=m;az*=m}
   const wd=s.f.depth(x,z);if(wd>.25){const m=clamp(1-wd*.45,.25,1);ax*=m;az*=m}
   // spread out from neighbours
   const ca=(x+OFF)/CELL|0,cb=(z+OFF)/CELL|0,fx=(x+OFF)/CELL-ca>.5?1:-1,fz=(z+OFF)/CELL-cb>.5?1:-1;let sx=0,sz=0;for(let a=0;a<2;a++)for(let c=0;c<2;c++){const q=(cb+c*fz)*GN+ca+a*fx;if(q<0||q>=GN*GN)continue;for(let m=s.head[q];m>=0;m=s.nxt[m]){if(m===i)continue;const X=x-s.px[m],Z=z-s.pz[m],e=s.units[s.u[m]],rr=rad+(mounted(e.d)?.95:.42);const D2=X*X+Z*Z;if(D2<rr*rr&&D2>1e-6){const D=Math.sqrt(D2),en=e.side!==u.side,f=(rr-D)/rr*(en?9:4.5)*(mounted(e.d)&&!mt?1.7:mt&&!mounted(e.d)?.45:1);sx+=X/D*f;sz+=Z/D*f}}}
   const ac=mt?4.2:9;s.vx[i]+=clamp(ax+sx-s.vx[i],-ac*dt*(mt?2.2:1.8),ac*dt*(mt?2.2:1.8));s.vz[i]+=clamp(az+sz-s.vz[i],-ac*dt*(mt?2.2:1.8),ac*dt*(mt?2.2:1.8));
   let nx=x+s.vx[i]*dt,nz=z+s.vz[i]*dt,lift=0;
   if(s.walls){s.gx_=gx;s.gz_=gz;const r=s.walls.move(s,u,i,x,z,nx,nz,dt);nx=r[0];nz=r[1];lift=r[2];if(r[3]){s.px[i]=nx;s.pz[i]=nz;s.vx[i]=s.vz[i]=0;s.yaw[i]=r[4];s.tg[i]=-1;s.y[i]=s.f.h(nx,nz)+lift;s.clip[i]=CLIP.climb;s.at[i]=lift/.98*LEN[12];continue}}
   if((s.tick+i)%2===0){const bl=s.f.blockG?.get((nx/10|0)*9973+(nz/10|0));if(bl)for(const b of bl){const X=nx-b[0],Z=nz-b[1],D=Math.hypot(X,Z),q=b[2]+rad*.7;if(D<q&&D>.01){nx=b[0]+X/D*q;nz=b[1]+Z/D*q}}}
   if(s.f.hasSea&&!lift){const a=s.f.sea-s.f.h(nx,nz);if(a>.9&&a>s.f.sea-s.f.h(x,z)){nx=x;nz=z;s.vx[i]*=.2;s.vz[i]*=.2}}
   s.px[i]=nx;s.pz[i]=nz;const v=Math.hypot(s.vx[i],s.vz[i]);s.chg[i]=Math.max(v,s.chg[i]-dt*3);const gyv=v>.7&&(j<0||v>2.6)&&!(D<1.2&&v<1.2)?Math.atan2(s.vx[i],s.vz[i]):gy;let dy=Math.atan2(Math.sin(gyv-s.yaw[i]),Math.cos(gyv-s.yaw[i]));if(s.clip[i]!==CLIP.shoot||s.at[i]>.9)s.yaw[i]+=clamp(dy,-(mt?3.4:7)*dt,(mt?3.4:7)*dt);
   const gh=s.f.h(nx,nz),wdep=s.f.depth(nx,nz);const ty=(lift>0?gh+lift:gh+Math.max(0,wdep-(mt?1.15:.85)));s.y[i]=lift>0?ty:s.y[i]+clamp(ty-s.y[i],-4*dt*3,Math.max(.3,6*dt));if(lift<=0&&s.y[i]<ty)s.y[i]=ty;
   // animation
   s.at[i]+=dt*(s.clip[i]===1?clamp(v/(mt?1.6:1.46),.3,1.9):s.clip[i]===2||s.clip[i]===11?clamp(v/(mt?7.6:3.6),.5,1.5):1);const c=s.clip[i],busy=(c===4||c===5)&&s.at[i]<LEN[c]*.95||(c===6)&&s.at[i]<1.45&&v<1.2||(c===7)&&s.at[i]<2.55&&v<.6;
   if(!busy){let w=CLIP.idle;if(v>(mt?4.6:2.5))w=(u.chgT||j>=0)&&!u.rout?CLIP.charge:CLIP.run;else if(v>.42)w=CLIP.walk;else if(j>=0||u.eng>.05)w=CLIP.guard;else if(u.cheer>s.t)w=CLIP.cheer;else if(c===CLIP.shoot&&['gun','rifle','hacav'].includes(d.k))w=CLIP.load;else if(u.form==='wall'||u.form==='square'||u.near)w=CLIP.guard;if(w!==c){s.clip[i]=w;s.at[i]=s.rnd[i]*2}}
   if(Math.abs(nx)>790||Math.abs(nz)>790){if(u.rout){s.st[i]=2;u.men.splice(k,1);u.fled=(u.fled||0)+1;k--;if(!u.men.length)u.gone=true}else{s.px[i]=clamp(nx,-788,788);s.pz[i]=clamp(nz,-788,788)}}}
  u.eng=lerp(u.eng,u.men.length?eng/u.men.length:0,.25)}
 strike(u,i,j,D){const s=this,e=s.units[s.u[j]],d=u.d,ed=e.d;if(!u.seen||(u.fresh||0)>s.t)s.spring(u,e);s.setClip(i,s.R()<.5?4:5);const back=Math.cos(s.yaw[j]-s.yaw[i]);const flank=back>.35?.30:back>-.35?.14:0;let c=s.chg[i]>d.s*.5&&!u.rout?d.c*clamp(s.chg[i]/d.s,0,1.15):0;if(u.form==='wedge')c*=1.25;s.chg[i]*=.35;
  const sp=['spear','pike'].includes(d.k),esp=['spear','pike'].includes(ed.k),mt=mounted(d),em=mounted(ed);if(mt&&esp&&back<-.35&&!e.moving){c*=e.form==='wall'||e.form==='square'?.05:.25;if(s.R()<(ed.k==='pike'?.75:.42))s.hurt(i,ed.g*1.6+s.chg[i]*2,e,.3)}else if(mt&&e.form==='square'&&back<-.2)c*=.2;
  let def=ed.d*(flank?.45:1)*(e.form==='wall'?1.25:1)*(e.rout?.2:1)*(s.tg[j]>=0&&s.tg[j]!==i?.85:1);let a=d.a+c*.45+u.xp*1.2+u.atkBonus+(u.ab>0?4:0)+((u.amb||0)>s.t?7:0);if(ranged(d)&&d.k!=='skirm'&&d.k!=='gen'&&d.k!=='geninf'&&!['rifle','gun'].includes(d.k))a*=.8;if(sp&&em)a+=7;const hi=clamp((s.y[i]-s.y[j])*.06,-.12,.12);
  let p=clamp(.36+(a-def)*.021+flank+hi-u.fat*.0018,.06,.94);if(u.skill)p=clamp(p*Math.sqrt(u.skill),.04,.95);if(s.lead===i)p=Math.min(.97,p+.25);if(s.R()<p){let g=d.g*(.65+s.R()*.7)+c*.9;if(sp&&em)g*=1.5;s.hurt(j,g,u,.15);if(s.st[j])s.kills[i]++;if(c>9){const q=c*.12;s.vx[j]+=Math.sin(s.yaw[i])*q;s.vz[j]+=Math.cos(s.yaw[i])*q;e.mor-=c*.035}}
  if(flank)e.flankT=s.t;s.fx.push({k:'clash',x:s.px[j],z:s.pz[j],y:s.y[j]})}
 morale(dt){const s=this,b=[0,0],shk=clamp(.35+s.t/300,.35,1);for(const u of s.units)if(!u.gone&&!u.rout)b[u.side]+=u.men.length;
  const gen=[0,1].map(k=>s.units.find(u=>u.side===k&&u.gen&&!u.gdone&&!u.gone));const dr=s.units.filter(u=>u.d.aura&&!u.gone&&!u.rout);
  for(const u of s.units){if(u.gone)continue;const loss=u.recent/u.n0;u.recent*=Math.pow(.86,dt*2);let m=0;m-=loss*46*shk*dt;const frac=u.men.length/u.n0;const g=gen[u.side],gd=g?Math.hypot(g.cx-u.cx,g.cz-u.cz):999;
   const cap=u.mor0*(.42+.58*frac)+(gd<90?9:0)-(u.fat>70?(u.fat-70)*.35:0)-u.sup*.42;for(const q of dr){const D=Math.hypot(q.cx-u.cx,q.cz-u.cz);if(D<150)m+=(q.side===u.side?.9:-.8)*dt}
   let pr=0;if(s.t-u.flankT<3)pr+=3.2*(u.form==='square'?.2:1);if(u.eng>.1){let f=0,e=0;for(const q of s.units)if(!q.gone&&!q.rout&&Math.hypot(q.cx-u.cx,q.cz-u.cz)<34)q.side===u.side?f+=q.men.length:e+=q.men.length;pr+=clamp((e/(f+1)-1.1)*1.6,-.5,3.4)}m-=Math.min(pr,3.4)*shk*clamp(82/u.mor0,.8,1.25)*dt;
   {let c=0;for(const q of s.units)if(q!==u&&q.rout&&!q.gone&&q.side===u.side&&Math.hypot(q.cx-u.cx,q.cz-u.cz)<60&&!q.shat)c++;m-=Math.min(c,2)*.8*shk*dt}
   const r=Math.min(6,b[1-u.side]/(b[u.side]+1));if(r>2.4)m-=(r-2.4)*.5*dt;u.mor+=m;if(u.mor<cap)u.mor+=Math.min(cap-u.mor,(u.eng>.1?.35:2.4)*dt);else u.mor-=Math.min(u.mor-cap,1.7*dt);
   if(!u.rout&&(u.mor<=0||frac<.1&&u.n0>14)){u.rout=1;u.q=[];u.cur=null;u.atk=null;u.route=null;u.rT=s.t;s.fx.push({k:'rout',u});u.routs=(u.routs||0)+1;if(frac<.3||u.routs>2)u.shat=1;for(const q of s.units)if(q!==u&&q.side===u.side&&Math.hypot(q.cx-u.cx,q.cz-u.cz)<70)q.mor-=5*shk;else if(q.side!==u.side)q.mor+=2.5;if(s.lead>=0&&s.u[s.lead]===u.i)s.lead=-1}
   else if(u.rout&&!u.shat){const e=s.enemyNear(u,95);if(!e&&s.t-u.rT>9){u.mor+=(gd<140?7:3.4)*dt;if(u.mor>u.mor0*.34){u.rout=0;u.x=u.cx;u.z=u.cz;u.tx=u.x;u.tz=u.z;u.yaw=u.tyaw=u.home;s.reslot(u);s.fx.push({k:'rally',u})}}else u.mor=Math.min(u.mor,2)}
   u.near=!!s.enemyNear(u,80)}}
 flee(u,dt){const s=this;if((s.tick+u.i)%10===0||u.fx_===undefined){let x=0,z=u.side===0?1:-1;if(s.sideZ)z=s.sideZ[u.side];if(s.march){const m=s.march;if(u.side===m.side){const p=m.R.near(u.cx,u.cz),q=m.R.at(Math.min(m.R.len,p.s+50));x=(q[0]-u.cx)/50;z=(q[1]-u.cz)/50}else{const p=m.R.near(u.cx,u.cz),q=m.R.at(p.s);x=(u.cx-q[0])/(p.d+1);z=(u.cz-q[1])/(p.d+1)}}x+=u.cx>0?.12:-.12;for(const e of s.units)if(e.side!==u.side&&!e.gone){const X=u.cx-e.cx,Z=u.cz-e.cz,D=Math.hypot(X,Z);if(D<90&&D>1){x+=X/D*(1-D/90)*.9;z+=Z/D*(1-D/90)*.9}}if(s.f.hasSea&&s.f.depth(u.cx+x*60,u.cz+z*60)>1){const t=x;x=z;z=-t*.2}const L=Math.hypot(x,z)||1;u.fx_=x/L;u.fz_=z/L}u.x=u.cx;u.z=u.cz;u.run=true;u.yaw=Math.atan2(u.fx_,u.fz_);u.fat=Math.min(100,u.fat+dt*.3)}
 judge(){if(this.over||this.march)return;const c=[0,1].map(k=>this.units.filter(u=>u.side===k&&!u.gone&&!u.rout).length);if(!c[0]||!c[1]){const k=c[0]?1:0;this.brk=(this.brk||0)+1;if(this.brk>24||!c[0]&&!c[1]||!this.units.some(u=>u.side===k&&!u.gone&&!u.shat)){this.over={w:c[0]?0:c[1]?1:-1};return}}else this.brk=0;
  // decided: one side has only its general, guns or a handful of men left
  const st=[0,1].map(k=>{let m=0,n=0,r=0;for(const u of this.units)if(u.side===k){n+=u.n0;if(!u.gone&&!u.rout){r+=u.men.length;if(!u.gen&&!u.guns.length)m+=u.men.length}}return{m,n,r}});this.dec=this.dec||[0,0];for(const k of[0,1]){const lost=st[k].m<st[k].n*.07&&st[1-k].m>st[k].r*2.2;this.dec[k]=lost?this.dec[k]+1:0;if(this.dec[k]>=9){for(const u of this.units)if(u.side===k&&!u.gone)u.rout=u.rout||1;this.over={w:1-k,gone:1};return}}
  if(this.flagPt&&this.walls){const p=this.flagPt,a=this.walls.side;let A=0,D=0;for(const u of this.units)if(!u.gone&&!u.rout&&Math.hypot(u.cx-p.x,u.cz-p.z)<34)u.side===a?D++:A++;p.hold=A&&!D?(p.hold||0)+1:Math.max(0,(p.hold||0)-1);if(p.hold>=45)this.over={w:1-a}}}
 wallCheck(w){if(w.hp<=0&&!w.broken){w.broken=true;this.fx.push({k:'breach',x:w.cx,z:w.cz,y:this.f.h(w.cx,w.cz),w});for(const u of this.units){if(u.side===this.walls.side)u.mor-=7;else if(u.cur&&u.cur.k==='mv'&&!u.gone&&!u.rout&&u.eng<.1&&this.walls.inside(u.tx,u.tz)&&!this.walls.inside(u.cx,u.cz)){const r=this.path(u);if(r&&!u.gw)u.route=r}}}}
}
// City wall: a curved line of segments that infantry can climb and guns can break
export class Walls{
 constructor(f,side,z0,dir,n=16){this.side=side;this.segs=[];this.H=7.2;this.T=2.6;const W=30,arc=[];for(let i=0;i<=n;i++){const t=i/n*2-1;arc.push([t*n*W/2*(1-.10*t*t),z0-dir*Math.pow(Math.abs(t),2.6)*150])}this.arc=arc;for(let i=0;i<n;i++){const[a,b]=[arc[i],arc[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L;let nx=-tz,nz=tx;if(nz*dir<0){nx=-nx;nz=-nz}const gate=i===(n>>1)||(n>10&&(i===3||i===n-4));this.segs.push({i,ax:a[0],az:a[1],bx:b[0],bz:b[1],cx:(a[0]+b[0])/2,cz:(a[1]+b[1])/2,tx,tz,nx,nz,L,gate:gate&&i===(n>>1),hp:gate&&i===(n>>1)?520:900,broken:false})}this.dir=dir;for(const g of this.segs)g.hp0=g.hp}
 // n points out of the city; inside is negative side
 near(x,z){let b=null,bd=1e9,bl=0;for(const g of this.segs){const X=x-g.ax,Z=z-g.az,l=clamp(X*g.tx+Z*g.tz,0,g.L),d=Math.hypot(x-g.ax-g.tx*l,z-g.az-g.tz*l);if(d<bd){bd=d;b=g;bl=l}}const s=(x-b.ax)*b.nx+(z-b.az)*b.nz;return{g:b,d:bd,s,l:bl}}
 inside(x,z){const q=this.near(x,z);return q.s<0}
 move(sim,u,i,x,z,nx,nz,dt){const q=this.near(nx,nz),g=q.g;if(q.d>this.T+2.4)return[nx,nz,0];if(g.broken)return[nx,nz,0];const T=this.T,own=u.side===this.side,mt=mounted(u.d)||u.d.guns,mid=Math.abs(q.l-g.L/2)<3.6;
  if(g.gate&&own&&mid&&!u.rout)return[nx,nz,0];
  const s0=(x-g.ax)*g.nx+(z-g.az)*g.nz,lift0=Math.max(0,sim.y[i]-sim.f.h(x,z)),edge=T+.45;
  if(g.gate&&!own&&mid&&q.d<edge+1.4&&!mt){if((sim.tick+i)%14===0){g.hp-=3.4;sim.fx.push({k:'clash',x:nx,z:nz,y:sim.y[i]+1});sim.wallCheck(g);sim.setClip(i,4)}if(q.s>0&&q.s<edge){nx=x;nz=z}return[nx,nz,0]}
  if(!own&&!mt){const sg=s0>=0?1:-1,away=((sim.gx_-g.ax)*g.nx+(sim.gz_-g.az)*g.nz)*sg>T+.3,l0=(x-g.ax)*g.tx+(z-g.az)*g.tz,A=Math.abs(s0),yaw=Math.atan2(-g.nx*sg,-g.nz*sg),oc=g.oc||(g.oc={}),W=(l,h,y,c)=>[g.ax+g.tx*l+g.nx*h*sg,g.az+g.tz*l+g.nz*h*sg,y,c,yaw];
   if(lift0>.25&&A>=T-.05&&A<5&&!u.rout){const up=lift0+(away?-3:1.5)*dt;if(!away&&up>=this.H)return W(l0,T-.3,this.H);if(away&&up<.3)return W(l0,4.6,0);const si=Math.round(l0/2.2),o=oc[si]||(oc[si]={t:-9,v:9,p:9});if(o.t!==sim.tick){o.p=o.t===sim.tick-1?o.v:9;o.t=sim.tick;o.v=9}o.v=Math.min(o.v,up);return W(l0+clamp(si*2.2-l0,-.1,.1),4.4-.16*up,up,1)}
   if(!away&&A<4.9&&lift0<=.25&&!u.rout){let b=null,bc=99;for(let k=-6;k<=6;k++){const si=Math.round(l0/2.2)+k,l=si*2.2;if(l<4.6||l>g.L-4.6||g.gate&&!g.broken&&Math.abs(l-g.L/2)<9.2)continue;const o=oc[si],busy=o&&sim.tick-o.t<2&&Math.min(o.v,o.p)<1.4,c=Math.abs(l-l0)+(busy?2.4:0);if(c<bc){bc=c;b=[si,l,busy]}}
    if(b){const d=b[1]-l0;if(Math.abs(d)<.5&&!b[2]&&A<4.75){const o=oc[b[0]]||(oc[b[0]]={});o.t=sim.tick;o.v=o.p=.3;if((sim.R()<.2)||!o.f){o.f=1;sim.fx.push({k:'ladder',g,l:b[1],x:g.ax+g.tx*b[1]+g.nx*(T+1.1)*sg,z:g.az+g.tz*b[1]+g.nz*(T+1.1)*sg,s:sg})}return W(b[1],4.35,.3,1)}const L=l0+clamp(d,-1.8*dt,1.8*dt),n=(nx-g.ax)*g.nx+(nz-g.az)*g.nz,h=Math.max(b[2]?4.8:4.6,Math.abs(n));return W(Math.abs(d)<.5?(nx-g.ax)*g.tx+(nz-g.az)*g.tz:L,h,0)}
    const h=Math.max(4.6,A);return W(l0+(l0<g.L/2?1:-1)*1.8*dt,h,0)}
   if(Math.abs(q.s)<T&&lift0>this.H-1.2)return[nx,nz,this.H];
   if(away&&lift0<=.25){const tw=q.l<4||q.l>g.L-4||g.gate&&!g.broken&&Math.abs(q.l-g.L/2)<8.6,e=tw?4.2:edge;if(Math.abs(q.s)<e){const k=e*sg-q.s;return[nx+g.nx*k,nz+g.nz*k,0]}return[nx,nz,0]}}
  if(Math.abs(q.s)>edge)return[nx,nz,0];
  // defenders do not jump over their own wall: they hold the parapet
  if(own&&!mt&&!u.rout&&lift0>this.H-1&&q.s>T-.5){const k=T-.5-q.s;return[nx+g.nx*k,nz+g.nz*k,this.H]}
  if(mt){const k=edge*(s0>=0?1:-1)-q.s;return[nx+g.nx*k,nz+g.nz*k,0]}
  // climbing: rise first, then cross; defenders use stairs
  const rate=own?4.2:1.25,on=Math.abs(q.s)<T,sg=s0>=0?1:-1,away=((sim.gx_-g.ax)*g.nx+(sim.gz_-g.az)*g.nz)*sg>T+.3;if(!away&&lift0>=this.H-.12&&Math.abs(s0)>=T-.05){const k=(T-.2)*sg-s0;return[x+g.nx*k,z+g.nz*k,this.H]}if(!(away&&lift0>=.5&&Math.abs(s0)>=T-.05)&&lift0<this.H-.05&&(Math.abs(s0)>=T-.05||lift0<.5)){const up=Math.min(this.H,lift0+rate*dt);if(!own&&(sim.tick+i)%30===0)sim.fx.push({k:'ladder',g,l:q.l,x:g.ax+g.tx*q.l+g.nx*(T+1.1)*(s0>0?1:-1),z:g.az+g.tz*q.l+g.nz*(T+1.1)*(s0>0?1:-1),s:s0>0?1:-1});const hold=(edge-.1)*(s0>=0?1:-1),k=hold-s0;return[x+g.nx*clamp(k,-.1,.1)+g.tx*0,z+g.nz*clamp(k,-.1,.1),up]}
  if(on)return[nx,nz,this.H];// leaving: step down quickly
  const dn=Math.max(0,lift0-(own?6:3.4)*dt);if(Math.abs(q.s)>=T&&dn>.3){const hold=(edge-.1)*Math.sign(q.s),k=hold-q.s;return[nx+g.nx*k,nz+g.nz*k,dn]}return[nx,nz,dn]}
}

Object.assign(Sim.prototype,tactics);
