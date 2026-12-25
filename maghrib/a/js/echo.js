// Echo: what your battle did to the next centuries. The true map is known at the years below; between them your world
// follows it wherever your change does not reach, and leaves it wherever it does.
import {CAMPS,MAPS} from './campaigns.js';import {START,camp} from './starts.js';import {CH,BATTLES} from './chronicle.js';import {rng,clamp} from './gfx.js';import {EARLY} from './early.js';
const ALIAS={frk:'fra',gha:'gha'};const key=k=>ALIAS[k]||k;
// house -> [side of the sea, culture through time, colour, last year its own story could plausibly run without a lucky turn]
const SIDE={mau:'M',num:'M',ber:'M',bar:'M',mid:'M',alm:'M',alh:'M',mar:'M',wat:'M',saa:'M',ala:'M',reb:'M',mak:'M',abd:'M',amz:'M',hib:'M',rif:'M',jba:'M',mor:'M',zay:'M',haf:'M',ham:'M',zir:'M',alg:'M',tnu:'M',ifr:'U',and:'A',gra:'A',sev:'A',bad:'A',zar:'A',ott:'O',tun:'O',son:'S',gha:'S',mal:'S',mli:'S',rom:'R',byz:'R'};
const side=k=>SIDE[k]||'E';const muslim=s=>'MAUOS'.includes(s);
// a power that history shows growing out of another
const FROM={spa:['cas','ara','gra'],mak:['ala'],ala:['saa'],mor:['mak','ala','amz'],sar:['gen'],nap:['ang'],ang:['nor'],tun:['haf'],wat:['mar'],amz:['mak'],hib:['mak'],alg:['ott'],tnu:['tun'],mli:['son','mal'],son:['mal'],mal:['gha'],cas:['ast'],fra:['fra']};
const NOW={y:1962,f:{mor:['Morocco','makhzen',0xb52a2a,'tangier fes rabat anfa marrakesh safi essaouira agadir tinmel tadla sijilmasa draa taza ajdir oujda noun'],alg:['Algeria','tribes20',0x3f8a4a,'tlemcen oran algiers bejaia cirta biskra ouargla tuat'],tnu:['Tunisia','tribes20',0xe8dfc6,'tunis kairouan'],lib:['Libya','tribes20',0x6a7a8a,'tripoli ghadames benghazi'],mli:['Mali','sahel',0xd1a13a,'timbuktu gao taghaza'],mrt:['Mauritania','sahel',0x9a7b52,'walata'],spa:['Spain','spain20',0xd0952f,'ceuta melilla toledo burgos leon santiago seville cordoba cadiz murcia badajoz granada almeria valencia zaragoza barcelona palma pamplona canary saguia'],por:['Portugal','spain20',0x3f7ab0,'lisbon porto silves'],fra:['France','france20',0x2c4f9a,'paris bordeaux toulouse marseille lyon poitiers'],ita:['Italy','france20',0x4a8a6a,'genoa milan venice rome naples cagliari palermo syracuse']}};
Object.assign(SIDE,{lib:'M',mrt:'S',car:'R',pho:'R',syx:'M',grk:'R',vis:'E',sue:'E',van:'R',ost:'E',idr:'M',mkn:'M',mgh:'M',ifn:'M',nek:'M',ceu:'M',hil:'M',rus:'M',agh:'U',fat:'U',tol:'A',alr:'A',mur:'A',hin:'M',dil:'M',ili:'M'});
Object.assign(FROM,{agh:['ifr'],fat:['agh','ifr'],tol:['and'],sev:['and'],bad:['and'],gra:['and','alh'],zar:['and'],alr:['and'],zir:['fat'],ham:['zir','fat'],mkn:['idr'],mgh:['mkn','idr'],haf:['alh'],zay:['alh'],hin:['mar'],dil:['saa'],ili:['saa'],nor:['byz'],ita:['sar']});
let RL=null;
export function real(){if(RL)return RL;const L=[];const add=(y,C)=>{const o={},f={};for(const k0 in C.f){const k=key(k0),F=C.f[k0];f[k]={n:F.n,cul:F.cul,col:F.col,lead:F.lead};for(const c of F.cities)o[c]=k}L.push({y,o,f,war:C.war,ally:C.ally})};
 for(const s in START){const b=BATTLES.find(b=>b.id===s);if(!b||CAMPS[b.camp].map!=='big')continue;const C=camp(b.camp,s);if(!L.some(q=>q.y===C.year))add(C.year,C)}for(const k in CAMPS)if(CAMPS[k].map==='big'&&!L.some(q=>q.y===CAMPS[k].year))add(CAMPS[k].year,CAMPS[k]);
 for(const E of EARLY){const o={},f={};for(const k in E.f){const[n,cul,col,c,lead]=E.f[k];f[k]={n,cul,col,lead};for(const q of c.split(' '))if(q)o[q]=k}L.push({y:E.y,o,f,war:E.war,ally:E.ally})}
 {const o={},f={};for(const k in NOW.f){const[n,cul,col,c]=NOW.f[k];f[k]={n,cul,col};for(const q of c.split(' '))o[q]=k}L.push({y:NOW.y,o,f});L.push({y:1976,o:{...o,saguia:'mor'},f:{...f}})}
 L.sort((a,b)=>a.y-b.y);const cs=Object.keys(MAPS.big.cities);
 // a town a snapshot leaves unnamed keeps no great ruler; the Rif is its own power from 1909 to 1926
 for(const q of L)for(const c of cs)q.o[c]=q.o[c]||'ind';return RL=L}
export const realAt=y=>{let r=real()[0];for(const q of real())if(q.y<=y)r=q;return r};
const CUL=[[1500,{M:'alaouite',A:'andalus',E:'iberia_gun',S:'sahel',O:'ottoman'}],[1800,{M:'makhzen',A:'makhzen',E:'spain19',S:'sahel',O:'ottoman'}],[1905,{M:'rif',A:'rif',E:'spain20',S:'sahel',O:'tribes20'}]];
export function culAt(p,y){let c=p.cul;for(const[t,m]of CUL)if(y>=t&&(p.cy??-999)<t&&m[side(p.k)])c=m[side(p.k)];return c}
const CN=c=>MAPS.big.cities[c].n;
// A = {y, o:{city:key}, f:{key:{n,cul,col}}, push:{key:strength -1..1}}
export function run(A,adj,seed=1,end=1976,noB=0){const R=rng(seed|0||1),L=real(),cs=Object.keys(MAPS.big.cities),ix={};cs.forEach((c,i)=>ix[c]=i);const nb=cs.map(()=>[]);for(const[a,b]of adj){nb[a].push(cs[b]);nb[b].push(cs[a])}
 const S={y:A.y,o:{...A.o},f:{},push:{...A.push},leg:{...A.leg}},ev=[],out=[{y:A.y,o:{...A.o}}],late={};for(const k in A.f)S.f[k]={k,cy:A.y,since:A.y,...A.f[k]};let start=realAt(A.y);
 const P=k=>S.push[k]||0,has=k=>cs.some(c=>S.o[c]===k),held=k=>cs.filter(c=>S.o[c]===k);
 const touched=c=>S.o[c]!==(cur.o[c]||'ind');let cur=start;if(A.o.ajdir==='rif'&&start.o.ajdir!=='rif')cur={...start,o:{...start.o,ajdir:'rif'},f:{...start.f,rif:A.f.rif}};const leg=(c,y)=>{const l=S.leg[c];return l?l[0]*Math.pow(.5,Math.max(0,y-l[1])/260):0};for(const c of cs)if(S.o[c]!==(cur.o[c]||'ind')&&!S.leg[c])S.leg[c]=[.75,A.y];
 const set=(y,c,k,why)=>{const from=S.o[c];if(from===k)return;S.o[c]=k;if(why==='win')S.leg[c]=[.7,y];if((why==='late'||why==='line')&&P(from)>P(k))S.push[k]=Math.max(P(k),P(from)*.75);ev.push({y,c,from,to:k,why})};
 const fights=noB?[]:BATTLES.filter(b=>CAMPS[b.camp]&&b.id!==A.from).map(b=>({b,y:yOf(b)})).filter(q=>q.y>A.y).sort((a,b)=>a.y-b.y);
 const steps=[...L.filter(q=>q.y>A.y&&q.y<=end).map(q=>({y:q.y,snap:q})),...fights.filter(q=>q.y<=end).map(q=>({y:q.y+.5,b:q.b}))].sort((a,b)=>a.y-b.y);let py=A.y,ls=noB?Math.min(A.y,realAt(A.y).y):A.y;
 for(const st of steps){const dt=Math.max(0,st.y-py);for(const k in S.push)S.push[k]*=Math.pow(.5,dt/120);
  if(st.b){battle(st.b,st.y|0);py=st.y;continue}
  const nx=st.snap,span=Math.max(1,nx.y-ls),when=()=>Math.round(py+Math.max(1,nx.y-py)*(.15+R()*.8));
  // houses that history ends or replaces
  const alive=new Set(cs.map(c=>S.o[c]));const arises=k=>{if(alive.has(k))return true;const fr=FROM[k];if(cur.f[k])return false;if(fr){const q=fr.find(j=>alive.has(j));if(q)return true}return !fr||fr.every(j=>!cur.f[j]||!alive.has(j)||P(j)<.4)};
  const grown={};for(const k in nx.f)if(!alive.has(k)&&!cur.f[k]&&FROM[k]){const q=FROM[k].find(j=>alive.has(j)&&!nx.f[j]);if(q)grown[q]=grown[q]||k}
  for(const q in grown){const k=grown[q],y=when(),mine=held(q).filter(c=>touched(c)||nx.o[c]!=='ind');S.f[k]={k,...nx.f[k],cy:nx.y,since:y};S.push[k]=P(q)*.8;for(const c of held(q))if(nx.o[c]===k||touched(c)||S.o[c]!==cur.o[c])set(y,c,k,'line')}
  for(const c of cs){const a=S.o[c],was=cur.o[c],to=nx.o[c];if(a===to)continue;const y=when();
   if(a===was){ // on history's track so far: does the true change still happen here?
    if(to==='ind'){if(P(a)<.3||!alive.has(a))set(y,c,'ind','hist');continue}
    if(!nx.f[to])continue;const ok=arises(to),edge=P(to)-P(a)+(R()-.5)*.5;if(ok&&edge>-.42){S.f[to]=S.f[to]&&has(to)?{...S.f[to],...nx.f[to],cy:nx.y}:{k:to,...nx.f[to],cy:nx.y,since:y};set(y,c,to,'hist')}else{S.kept=(S.kept||0)+1;S.leg[c]=[.7,y]}}
   else{ // already elsewhere: houses age, and the old road pulls back
    const F=S.f[a],age=F?st.y-F.since:0;if(a==='ind'){if(nx.f[to]&&arises(to)&&R()<.6&&(leg(c,st.y)<.35||side(to)!=='E')){S.f[to]=S.f[to]||{k:to,...nx.f[to],cy:nx.y,since:y};set(y,c,to,'pull')}continue}
    const lg=leg(c,st.y),real_=side(to)===side(a)||to==='ind'||muslim(side(to))&&muslim(side(a));const old=!nx.f[a]&&age>150*(1+Math.max(0,P(a)));
    if(old&&nx.f[to]&&to!=='ind'){const near=real_||lg<.2&&nb[ix[c]].some(q=>S.o[q]===to);if(near&&R()<Math.min(.8,span/55)){S.f[to]=S.f[to]||{k:to,...nx.f[to],cy:nx.y,since:y};set(y,c,to,real_?'late':'pull')}}
    else if(nx.f[to]&&to!=='ind'&&!real_&&alive.has(to)&&nb[ix[c]].some(q=>S.o[q]===to)){const eu=side(to)==='E'?(st.y>1830?.35:st.y>1500?.04:0):0;if(P(to)+eu-P(a)-lg*1.25+(R()-.5)*.6>.14&&R()<span/85)set(y,c,to,'pull')}}}
  for(const k in nx.f)if(S.f[k]&&has(k)){S.f[k]={...S.f[k],...nx.f[k],cy:nx.y,since:S.f[k].since}}
  // the strong take what lies next to them
  for(const k of Object.keys(S.f).filter(k=>P(k)>.30&&has(k)).sort((a,b)=>P(b)-P(a))){let n=Math.min(5,Math.round(P(k)*span/22+.35));for(let t=0;t<n;t++){const T=[];for(const c of held(k))for(const q of nb[ix[c]]){const o=S.o[q];if(o===k)continue;if(o!=='ind'&&side(o)===side(k)&&P(o)>-.2)continue;const v=(o==='ind'?.4:-P(o))+P(k)-(muslim(side(k))&&MAPS.big.cities[q].lat>43.4?.7:0)-(!muslim(side(k))&&MAPS.big.cities[q].lat<33.4&&st.y<1830?.55:0)-(MAPS.big.cities[q].lat<24&&side(k)!=='S'?.35:0)+R()*.3;T.push([v,q])}T.sort((a,b)=>b[0]-a[0]);if(!T.length||T[0][0]<.55)break;set(when(),T[0][1],k,'win')}}
  // a Moroccan house that has lost Morocco and still holds the peninsula is simply Al-Andalus by now
  for(const k of Object.keys(S.f)){if(side(k)!=='M'||!has(k)||st.y-S.f[k].since<170)continue;const h=held(k);if(h.length&&h.every(c=>MAPS.big.cities[c].lat>36.1&&MAPS.big.cities[c].lon<4)){const y=when();S.f.and={k:'and',n:'Al-Andalus',cul:'andalus',col:0x4f9a63,cy:st.y,since:y};S.push.and=P(k);for(const c of h){const l=S.leg[c];set(y,c,'and','line');S.leg[c]=l}}}
  const gone=new Set();for(const e of ev)if(e.c&&e.from!=='ind'&&!has(e.from)&&!late[e.from]){late[e.from]=1;gone.add(e.from)}for(const k of gone)ev.push({y:Math.max(...ev.filter(e=>e.c&&e.from===k).map(e=>e.y)),end:k,n:S.f[k]?.n||k});
  cur=nx;ls=nx.y;py=st.y;out.push({y:nx.y,o:{...S.o}})}
 // would it still be fought?
 function battle(b,y){const s=START[b.id]?.s;if(!s)return;let[a,d]=s.map(key);const C=CAMPS[b.camp],nm=[b.a.n,b.b.n];const rifM=C.map==='rif',spot=near(b);const hold=S.o[spot]!=='ind'&&S.f[S.o[spot]];const up=k=>{if(k==='rif')return S.o.ajdir!==undefined&&(side(S.o.ajdir)!=='E'||P('rif')>-.6);if(has(k))return true;const g=(FROM[k]||[]).find(j=>has(j));return !!g&&!cur.f[k]};
  const e={y,b:b.id,t:b.t,yr:b.y};const same=()=>{e.x='Fought, and it ends as it did in our world.';e.same=1;ev.push(e);if(b.id==='alhucemas'&&S.o.ajdir==='rif')set(y+1,'ajdir','spa','hist')};
  if([spot,...nb[ix[spot]]].every(c=>!touched(c))&&Math.abs(P(a))<.12&&Math.abs(P(d))<.12)return same();const A1=up(a),B1=up(d);
  if(!A1||!B1){const m=!A1?nm[0]:nm[1];e.never=1;e.x=`Never fought. ${m} ${plural(m)?'are':'is'} not there to fight it.`;ev.push(e);return}
  const meet=b.id==='tondibi'||rifM||[spot,...nb[ix[spot]]].some(c=>S.o[c]===a||(FROM[a]||[]).includes(S.o[c]))&&[spot,...nb[ix[spot]]].some(c=>S.o[c]===d||(FROM[d]||[]).includes(S.o[c]));
  if(!meet){e.never=1;e.x=`Never fought. The border no longer runs past ${CN(spot)}${hold?`, which belongs to ${the(hold.n)}`:''}.`;ev.push(e);return}
  const w=b.w==='d'?0:b.w==='a'?1:-1,v=w*.5+P(a)-P(d)+(R()-.5)*.34,r=v>.1?'a':v<-.1?'b':'d';if(r===b.w)return same();
  const W=r==='a'?a:d,X=r==='a'?d:a;if(r!=='d'){S.push[W]=clamp(P(W)+.45,-1,1);S.push[X]=clamp(P(X)-.45,-1,1)}e.x=r==='d'?'Fought to a standstill. In our world '+(b.w==='a'?nm[0]:nm[1])+' won it.':`This time the victory goes to ${the(r==='a'?nm[0]:nm[1])}.`;e.flip=1;ev.push(e)}
 ev.sort((p,q)=>p.y-q.y);return{ev,out,S,start:A}}
const PL=/(ids|ads|ums|ers|yads|vids|its|dis|sis|tes|nks|rds|nes|ans|uls|bes|ans)$/;export const the=n=>PL.test(n)||/^(Rif|Ghana|Regency|Beylik|Kingdom|Two|Free)/.test(n)?'the '+n:n;export const plural=n=>PL.test(n)||/ and /.test(n);
const yOf=b=>b.n;
const SPOT={cirta:'cirta',tingis:'tangier',aedemon:'fes',tahuda:'biskra',guadalete:'cadiz',nobles:'tangier',bagdoura:'fes',zallaqa:'badajoz',buhayra:'marrakesh',marrakesh:'marrakesh',alarcos:'toledo',navas:'cordoba',ecija:'cordoba',salado:'cadiz',ceuta:'ceuta',tangier1437:'tangier',mamora:'rabat',agadir:'agadir',laban:'fes',makhazin:'tangier',tondibi:'gao',tangier1664:'tangier',larache:'tangier',chelif:'algiers',isly:'oujda',tetouan:'ceuta',lobo:'melilla',bouothman:'marrakesh',herri:'tadla',abarran:'ajdir',annual:'ajdir',uarga:'fes',alhucemas:'ajdir',bougafer:'draa'};
// would this battle still be fought in a world like this one? returns '' if so, or the reason it is not
export function still(b,o,f,adj,push={}){const s=START[b.id]?.s;if(!s)return'';const[a,d]=s.map(key),cs=Object.keys(MAPS.big.cities),spot=near(b),i=cs.indexOf(spot),N=[spot,...adj.filter(e=>e[0]===i||e[1]===i).map(e=>cs[e[0]===i?e[1]:e[0]])];const nm=[b.a.n,b.b.n],cur=realAt(b.n-.6);const is=(c,k)=>o[c]===k||(FROM[k]||[]).includes(o[c])&&!cur.f[k];const up=k=>cs.some(c=>is(c,k));
 if(CAMPS[b.camp]?.map==='rif')return o.ajdir===undefined||side(o.ajdir)!=='E'?'':'The Rif is already under another flag.';if(b.id==='tondibi')return up(a)&&up(d)?'':`${up(a)?nm[1]:nm[0]} ${plural(up(a)?nm[1]:nm[0])?'are':'is'} not there to fight it.`;
 for(const[k,n]of[[a,nm[0]],[d,nm[1]]])if(!up(k)&&!cs.some(c=>o[c]===k))return`${n} ${plural(n)?'are':'is'} not there to fight it.`;if(!N.some(c=>is(c,a))&&!N.some(c=>is(c,d))){const h=f[o[spot]];return`The border no longer runs past ${CN(spot)}${h?`, which belongs to ${the(h.n)}`:''}.`}return''}
export const sideOf=side,succ=FROM,keyOf=key;
export const near=b=>SPOT[b.id]||'fes';
// the world just after a battle
export function after(c,w){const S=START[c.id];if(!S||!CAMPS[c.camp])return null;const y=S.y,big=CAMPS[c.camp].map==='big';const base=big?(()=>{const C=camp(c.camp,c.id),o={},f={};for(const k0 in C.f){const k=key(k0),F=C.f[k0];f[k]={n:F.n,cul:F.cul,col:F.col,lead:F.lead};for(const q of F.cities)o[q]=k}for(const q in MAPS.big.cities)o[q]=o[q]||'ind';return{o,f}})():(()=>{const r=realAt(y);const f={...r.f};const o={...r.o};const F=CAMPS.rif.f.rif;f.rif={n:F.n,cul:F.cul,col:F.col,lead:F.lead};o.ajdir='rif';return{o,f}})();
 const push={},[a,b]=S.s.map(key),flip=w!==c.w;if(flip){if(w==='d'){push[c.w==='a'?a:b]=-.3}else{const W=w==='a'?a:b,X=w==='a'?b:a;push[W]=.85;push[X]=-.75;if(X==='spa'&&W==='rif')push.fra=-.35;const sp=near(c);if(base.o[sp]===X){base.o[sp]=W}}}
 return{y,...base,push,from:c.id,flip}}
// a campaign in progress
export function ofWorld(W){const o={},f={},big=W.C.map==='big',r=big?null:realAt(W.year);if(big)for(const c in MAPS.big.cities){const k=W.c[c]?.o||'ind';o[c]=k==='ind'?k:key(k)}else{Object.assign(o,r.o);Object.assign(f,r.f);for(const c in o)if(W.c[c]){const k=W.c[c].o;o[c]=k==='int'?'ind':key(k)}}for(const k in W.C.f){const F=W.C.f[k];if(!W.f[k].dead)f[key(k)]={n:F.n,cul:F.cul,col:F.col,lead:F.lead}}
 const push={},R=realAt(W.year),n=(o,k)=>Object.values(o).filter(x=>x===k).length;for(const k in f){const a=n(o,k),b=n(R.o,k);if(a||b)push[k]=clamp((a-b)/Math.max(6,b)*.9,-.9,.9)}const me=key(W.me);push[me]=clamp((push[me]||0)+.15,-.9,1);return{y:W.year|0,o,f,push,flip:1,me}}
// start playing in any year of your own world
export function campaignAt(sim,A,y){const o={...A.o};for(const e of sim.ev)if(e.y<=y&&e.c)o[e.c]=e.to;const f={},r=realAt(y);const base=Object.keys(CAMPS).filter(k=>CAMPS[k].map==='big').sort((a,b)=>Math.abs(CAMPS[a].year-y)-Math.abs(CAMPS[b].year-y))[0];
 for(const c in o)if(o[c]!=='ind'){const k=o[c],S=sim.S.f[k]||A.f[k];if(!S)continue;f[k]=f[k]||{n:r.f[k]?.n||S.n,cul:culAt({...S,k},y),col:S.col,lead:r.f[k]?.lead||'The ruler of '+S.n,gold:5000,cities:[]};f[k].cities.push(c)}
 const K=Object.keys(f),war=[],adjS=new Set();for(const k of K)f[k].cities.sort((a,b)=>MAPS.big.cities[b].w-MAPS.big.cities[a].w);for(const k of K){f[k].gold=3500+f[k].cities.length*380}
 return{base,C:{map:'big',year:y,step:.5,n:'Your world, '+(y<=0?`${-y} BC`:y),d:'The map your own battle made.',goal:Math.min(30,20),f,war,ally:[]}}}
