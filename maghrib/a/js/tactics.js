// The little war: who can see whom, lying in wait, striking and slipping away, and what the ground gives
import {clamp,lerp} from './gfx.js';
const foot=d=>!d.h&&!d.guns;
export const tactics={
 // twice a second: cover, height and sight of every unit
 spot(){const s=this,f=s.f;for(const u of s.units){if(u.gone||!u.men.length)continue;const w=Math.min(s.width(u),36)*.35,c=Math.cos(u.yaw),q=Math.sin(u.yaw);let cv=f.cover(u.cx,u.cz)*2;for(const k of[-1,1])cv+=f.cover(u.cx+c*w*k,u.cz-q*w*k);u.cov=cv/4;const h=f.h(u.cx,u.cz);let m=0;for(let i=0;i<6;i++)m+=f.h(u.cx+Math.cos(i*1.05)*55,u.cz+Math.sin(i*1.05)*55);u.up=h-m/6;if(u.shots>(u.sh0||0)){u.sh0=u.shots;u.loud=s.t+8}}
  for(const u of s.units){if(u.gone)continue;let r=u.d.h?640:u.d.guns?560:480;const still=!u.moving&&u.eng<.05;if(!u.d.guns&&u.cov>.16){const k=clamp((u.cov-.16)/.3,0,1);r=lerp(r,(still?(u.wait?34:62):150)*(u.d.h?1.9:1),k)}if(u.wait&&still)r*=.72;if(u.d.stealth)r*=.75;if((u.loud||0)>s.t)r=Math.max(r,420);let seen=u.eng>.05||u.rout||s.siege;if(!seen)for(const e of s.units){if(e.side===u.side||e.gone||e.rout)continue;const D=Math.hypot(e.cx-u.cx,e.cz-u.cz),R=r*(1+clamp((e.up||0)/60,-.15,.45));if(D<R&&(D<30||s.clear(e,u))){seen=true;break}}
   if(seen){u.lastS=s.t;if(!u.seen){u.seen=true;if(u.dark&&s.t-u.dark>25)u.fresh=s.t+5}}else if(s.t<1||s.t-(u.lastS??-99)>4){if(u.seen)u.dark=s.t;u.seen=false}}},
 clear(a,b){const f=this.f,h1=f.h(a.cx,a.cz)+(a.d.h?3:2),h2=f.h(b.cx,b.cz)+(b.d.h?2.6:1.8);for(let i=1;i<10;i++){const t=i/10;if(f.h(lerp(a.cx,b.cx,t),lerp(a.cz,b.cz,t))>lerp(h1,h2,t)+.3)return false}return true},
 // the first blow from hiding
 spring(u,e){const s=this;if(u.seen&&!((u.fresh||0)>s.t)||(u.amb||0)>s.t-40||s.siege)return;u.amb=s.t+9;u.wait=false;const back=Math.cos(Math.atan2(u.cx-e.cx,u.cz-e.cz)-e.yaw);e.mor-=back<.2?19:13;e.sup=Math.min(60,e.sup+16);for(const q of s.units)if(q.side===e.side&&q!==e&&!q.gone&&Math.hypot(q.cx-e.cx,q.cz-e.cz)<70)q.mor-=4;u.mor+=6;u.seen=true;u.lastS=s.t;(s.amb=s.amb||[]).push({u,e})},
 // the best ground within reach
 haven(u,R,o={}){const s=this,f=s.f;let bx=u.cx,bz=u.cz,bs=-1e9;const E=o.from;for(let i=0;i<(o.n||70);i++){const a=i*2.39996,d=R*Math.sqrt((i+.5)/(o.n||70)),x=clamp(u.cx+Math.sin(a)*d,-430,430),z=clamp(u.cz+Math.cos(a)*d,-430,430);if(f.depth(x,z)>.3)continue;const w=Math.min(s.width(u),30)*.4;let c=f.cover(x,z)*2+f.cover(x+w,z)+f.cover(x-w,z)+f.cover(x,z+6);c/=5;const h=f.h(x,z);let sc=(o.cover||0)*c*60+(o.high||0)*(h-f.h(u.cx,u.cz))*1.4-d*.06;if(E){const D=Math.hypot(x-E.cx,z-E.cz),D0=Math.hypot(u.cx-E.cx,u.cz-E.cz);if(o.away)sc+=clamp(D-D0,-60,60)*.9;if(o.keep)sc-=Math.abs(D-o.keep)*.5;if(o.dead&&!s.clear(E,{cx:x,cz:z,d:u.d}))sc+=16}if(o.near)sc-=Math.hypot(x-o.near[0],z-o.near[1])*.12;for(const q of s.units)if(q!==u&&q.side===u.side&&!q.gone){const p=q.cur&&q.cur.k==='mv'?[q.cur.x,q.cur.z]:[q.cx,q.cz];if(Math.hypot(p[0]-x,p[1]-z)<20)sc-=14}if(sc>bs){bs=sc;bx=x;bz=z}}return{x:bx,z:bz,s:bs}},
 lie(u){const s=this;s.stop(u);u.wait=true;u.raid=false;u.atk=null;if(foot(u.d)&&u.form!=='loose'&&u.cov<.3&&u.d.k!=='pike')s.setForm(u,'loose')},
 // called for units that wait or harry
 little(u){const s=this,d=u.d;if(u.rout||u.gone)return;const e=s.enemyNear(u,900);
  if(u.wait){if(u.moving)return;if(!e)return;const T=u.openAt?u.openAt:d.k==='rifle'||d.k==='mg'?d.R*.42:d.R&&d.k!=='skirm'?d.R*.62:d.k==='skirm'?26:d.h?80:30;if(e.d<T||u.recent>1||e.d<60&&u.seen&&e.e.atk===u){u.wait=false;s.springing=1;if(d.R&&u.ammo>=1&&d.k!=='gen')u.fire=true;else s.order(u,{k:'atk',u:e.e,run:true})}return}
  if(!u.raid||!e)return;const w=e.e,D=e.d,near=(d.k==='rifle'?70:d.k==='gun'||d.k==='miss'?40:d.h?28:20)*(w.d.h&&!d.h?1.9:1);if(u.eng>.4)return;
  if(D<near||u.eng>.05||u.fat>78&&D<near*2.4){if(u.cur&&u.cur.k==='mv'&&u.away)return;const h=s.haven(u,d.h?120:75,{from:w,away:1,cover:.8,high:.5,dead:u.ammo<1||u.fat>60,n:44});u.away=1;s.order(u,{k:'mv',x:h.x,z:h.z,run:true,yaw:Math.atan2(w.cx-h.x,w.cz-h.z)})}
  else if(u.ammo>=1&&D>d.R*.92&&!u.cur&&u.fat<55){u.away=0;const h=s.haven(u,Math.min(90,D-d.R*.7),{from:w,keep:d.R*.8,cover:.7,high:.5,n:44});s.order(u,{k:'mv',x:h.x,z:h.z,run:!!d.h,yaw:Math.atan2(w.cx-h.x,w.cz-h.z)})}
  else if(u.ammo<1&&!u.told){u.told=1;u.raid=false}}
};
// hill and desert peoples fight this way when the enemy comes to them
export const WILD=['rif','tribes20','amazigh','mauri','almohad','numid'];
export function prepare(sim,U,enemyZ){let n=0;const E={cx:0,cz:enemyZ,d:{h:0}};for(const u of U){if(u.gen||u.d.guns||u.d.k==='mg')continue;if(u.d.h||['skirm'].includes(u.d.k)||u.i%3===2&&u.d.R){u.raid=true;continue}const h=sim.haven(u,95,{from:E,cover:1,high:.25,dead:1,n:120});if(sim.f.cover(h.x,h.z)<.15&&sim.clear(E,{cx:h.x,cz:h.z,d:u.d}))continue;sim.setForm(u,'loose');sim.place(u,h.x,h.z,Math.atan2(-h.x,enemyZ-h.z));u.wait=true;n++}return n}
