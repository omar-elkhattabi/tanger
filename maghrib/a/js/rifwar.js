// The Rif between 1920 and 1926, played on its own large map: each place changes hands on the day it did.
import {World} from './world.js';import {CAMPS} from './campaigns.js';import {realAt,the} from './echo.js';import {ROSTER} from './units.js';import {dialog,esc} from './ui.js';
export const RIF0=1920.4,RIF1=1926.5;
// year, place, who holds it from then on, what happened
const EV=[
[1920.79,'chaouen','spa','14 October 1920','Spain enters Chefchaouen.'],
[1921.04,'annual','spa','15 January 1921','Silvestre sets up his forward camp at Annual.'],
[1921.556,'annual','rif','22 July 1921','The camp of Annual is lost and the retreat becomes a flight.'],
[1921.566,'drius','rif','Late July 1921','Dar Drius is abandoned.'],
[1921.607,'arruit','rif','9 August 1921','Monte Arruit surrenders. Most of its men are killed after giving up their arms.'],
[1921.813,'arruit','spa','24 October 1921','Spain is back in Monte Arruit.'],
[1922.03,'drius','spa','January 1922','Spain retakes Dar Drius and stops there.'],
[1924.6,'ghomara','rif','Summer 1924','The valley of the Lau goes over to Abd el-Krim.'],
[1924.88,'chaouen','rif','November 1924','Spain leaves Chefchaouen in the rain, under fire all the way to Tetouan.'],
[1925.757,'ajdir','spa','Early October 1925','Ajdir falls after the landing in the bay. The government moves inland.'],
[1926.36,'annual','spa','May 1926','Spanish troops stand in Annual again.'],
[1926.39,'targuist','fra','May 1926','The French reach Targuist, the last seat of the Republic.']];
const SHARED=['ceuta','ajdir','melilla','oujda','taza','fes'];
export const onRif=w=>(w.alt||w.C)?.map==='rif';
export function rifAt(y){const o={};for(const k in CAMPS.rif.f)for(const c of CAMPS.rif.f[k].cities)o[c]=k;o.chaouen='spa';o.annual='ind';for(const e of EV)if(e[0]<=y)o[e[1]]=e[2];if(y>1924.65)for(const c in o)if(o[c]==='jba')o[c]='rif';return o}
export const rifEvents=(a,b)=>EV.filter(e=>e[0]>a&&e[0]<=b);
// what the wide map sees of it
export const bigOwners=w=>{const o={...w.big};for(const c of SHARED)if(w.c[c])o[c]=w.c[c].o==='jba'?'ind':w.c[c].o;return o};
export function rifPast(w,c,me){const y=w.year,now=rifAt(y)[c],e=EV.find(e=>e[0]>y&&e[1]===c&&e[2]===me),b=EV.filter(e=>e[0]<=y&&e[1]===c).pop();return{ok:!!e&&e[0]-y<1.2,t:e?`In history you took it: ${e[3]}. ${e[4]}`:now===me?'In history this place was yours at this time.':'In history the Rif never took this place.',notes:b?[`${b[3]}. ${b[4]}`]:[]}}
const lead=(k,y)=>k==='spa'?(y<1921.556?'Manuel Fernández Silvestre':y<1923.7?'Dámaso Berenguer':'Miguel Primo de Rivera'):k==='fra'?(y<1925.6?'Hubert Lyautey':'Philippe Pétain'):k==='rif'?'Abd el-Krim':CAMPS.rif.f[k].lead;
export function rifWorld(y,diff,from){const o=rifAt(y),f={},r=realAt(y);if(from&&!onRif(from)&&from.sg.m==='alt')for(const c of SHARED)if(from.c[c]&&['rif','spa','fra'].includes(from.c[c].o))o[c]=from.c[c].o;
 for(const c in o){const k=o[c];if(k==='ind')continue;f[k]=f[k]||{...CAMPS.rif.f[k],lead:lead(k,y),cities:[]};f[k].cities.push(c)}f.rif.cities.sort((a,b)=>(b==='ajdir')-(a==='ajdir'));f.rif.n='The Rif';f.rif.gold=2600;
 const fr=y>=1925.28,C={...CAMPS.rif,year:y,goal:99,d:'',f,war:[...(f.jba?['jba spa']:[]),'rif spa',...(fr?['rif fra']:[])],ally:['fra spa']};const W=World.create('rif','rif',{alt:C,diff,year:y});W.year=y;W.big={...r.o};W.bigF=JSON.parse(JSON.stringify(r.f));
 if(from){const A=from.f[from.me],B=W.f.rif;B.gold=Math.max(1500,Math.min(6000,A.gold));B.tech={...A.tech};for(const q of['tax','debt'])if(A[q]!==undefined)B[q]=A[q];W.art=from.art;W.works=from.works;W.pat=from.pat;W.log=from.log;W.stat=from.stat;W.nid=from.nid+500;W.sg={...from.sg};W.turn=0;W.big=bigNow(from)}
 grow(W,y);return W}
const bigNow=w=>{const o={};for(const c in realAt(1921).o)o[c]=w.c[c]?.o||'ind';return o};
// captured rifles arm more men each year
export function grow(w,y){const A=w.armies('rif'),n=A.reduce((q,a)=>q+a.units.length,0),want=y<1921.55?14:y<1921.62?20:y<1924?24:y<1925.7?34:20;const R=ROSTER.rif.u,own=w.cities('rif').map(c=>c.k);if(!own.length)return 0;let add=Math.min(14,want-n);const got=Math.max(0,add),p0=w.upkeep('rif');let i=0;while(add>0){const L=[];while(add>0&&L.length<8){L.push(w.mk(R[(n+i++)%R.length],1));add--}const a=w.armies('rif').find(a=>a.units.length+L.length<=16&&own.some(c=>w.pos&&w.dist(a,c)<3));if(a)a.units.push(...L);else w.addArmy('rif',own[i%own.length],L)}/* the tribes feed the men they send */if(w.f.rif.own!==undefined&&got)w.f.rif.own+=Math.round(Math.max(0,w.upkeep('rif')-p0)*.92);return got}
// time passes in the north; history moves the front unless you have left it
export async function rifTo(s,y){const w=s.w,a=w.year,real=w.sg.m==='real',E=real?rifEvents(a,y):[],ch=[];s.sgPass(Math.max(0,y-a));
 for(const e of E){const c=w.c[e[1]];if(!c||c.o===e[2])continue;c.o=e[2];c.ord=60;delete c.sg;ch.push(e);if(e[2]!==w.me)for(const b of w.armies(w.me))if(w.dist(b,e[1])<1.5){const h=w.cities(w.me).sort((p,q)=>w.dist(b,p.k)-w.dist(b,q.k))[0];if(h){b.x=w.pos[h.k][0];b.y=w.pos[h.k][1]}}else;else for(const b of w.armies('spa'))if(w.dist(b,e[1])<1.5){b.x=w.pos.melilla[0];b.y=w.pos.melilla[1];for(const u of b.units)u.men=Math.max(8,Math.round(u.men*.55))}}
 if(real&&a<1924.65&&y>=1924.65&&w.f.jba){for(const c of w.cities('jba'))c.o='rif';for(const b of w.armies('jba'))delete w.a[b.id];w.f.jba.dead=true}
 if(a<1925.28&&y>=1925.28&&w.f.fra&&!w.atWar('rif','fra')&&real)w.setWar('rif','fra',true);
 for(const k of['spa','fra'])if(w.f[k]&&w.alt?.f[k])w.alt.f[k].lead=lead(k,y);
 w.year=y;const n=w.me==='rif'?grow(w,y):0;if(ch.length)w.f.rif.gold+=ch.filter(e=>e[2]==='rif').length*600;s.owners();s.armies?.();s.ui();s.saveNow();
 if(ch.length||n>2)await dialog(`<h2>${ch.length?'The front moves':'More men gather'}</h2>${ch.length?`<ul class=chg>${ch.map(e=>`<li><b>${esc(e[3])}</b>${esc(e[4])}</li>`).join('')}</ul>`:''}${n>2?`<p>${n} new units have gathered, most of them with captured rifles.</p>`:''}`,[{t:'Go on',main:1}]);
 const c=ch.length?ch[ch.length-1][1]:null;if(c)s.focus({k:c})}
