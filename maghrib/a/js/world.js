// Campaign rules: provinces, money, armies, diplomacy, research and the rival rulers
import {camp} from './starts.js';import {CAMPS,MAPS} from './campaigns.js';import {ROSTER,U} from './units.js';import {clamp,rng} from './gfx.js';import {roster,bName,tName} from './era.js';
export const BLD={farm:{n:'Fields and water',max:3,c:[500,1100,2200],d:['+80 income, faster growth','+90 income, faster growth','+110 income, faster growth'],i:'Khettaras, the underground channels of Marrakesh, were dug from Almoravid times on.'},souk:{n:'Souk',max:3,c:[600,1300,2600],d:['+120 income','+140 income','+180 income, trade pays more'],i:'Caravans carried salt south and gold north.'},port:{n:'Harbour',max:2,port:1,c:[800,1800],d:['+150 income, armies sail farther','+220 income'],i:'Salé, Ceuta and Tangier lived from the strait.'},barr:{n:'Barracks',max:3,c:[600,1400,2600],d:['Better infantry','Elite infantry','Veteran recruits'],i:'Moulay Ismail housed his Black army in kasbahs across the country.'},stab:{n:'Stables',max:2,c:[700,1700],d:['Cavalry','Heavy cavalry'],i:'The Barb horse comes from these plains.'},forge:{n:'Arsenal',max:2,c:[900,2000],d:['Guns and specialists','Units start more experienced'],i:'Hassan I built an arms factory in Fez, the Makina.'},wall:{n:'Walls',max:2,c:[700,1700],d:['Attackers must storm a wall','Stronger garrison'],i:'Marrakesh was walled in 1126 against the Almohads.'},learn:{n:'Madrasa',max:2,c:[700,1600],d:['+4 learning, +8 order','+6 learning, +10 order'],i:'The Marinids built the Bou Inania in Fez between 1350 and 1355.'}};
export const TECH=[{k:'water',n:'Khettaras',d:'Fields earn 40% more',c:26},{k:'caravan',n:'Caravan roads',d:'Souks and trade earn 30% more',c:30},{k:'drill',n:'Drill',d:'New units start with one rank',c:34},{k:'horse',n:'Horse breeding',d:'Cavalry costs 20% less',c:34},{k:'law',n:'Just taxes',d:'+12 order everywhere',c:40},{k:'forts',n:'Ribats',d:'Garrisons fight harder, walls cost half',c:44},{k:'maps',n:'Geographers',d:'Armies move 25% farther',c:48},{k:'coin',n:'Sound coinage',d:'+15% income',c:56},{k:'siege',n:'Siegecraft',d:'Attackers lose less to walls, artillery costs less',c:60},{k:'envoy',n:'Envoys',d:'Other rulers trust you more',c:60}];
const NAMES={magh:['Ali','Umar','Ibrahim','Musa','Yusuf','Dawud','Idris','Hammu','Ziri','Muhammad','Said','Yahya','Tashfin','Brahim','Amghar','Moha','Haddou','Allal','Bouchta','Driss'],eur:['Alfonso','Fernando','Juan','Pedro','Diego','Gonzalo','Louis','Henri','Guillaume','Robert','Álvaro','Martín','Nuno','Sancho','Ramiro'],rom:['Lucius','Quintus','Gnaeus','Titus','Marcus','Publius','Aulus'],sah:['Sonni','Musa','Alfa','Daoud','Balla','Moussa','Kanta']};
const TR=[['Bold','+2 attack'],['Patient','+2 defence'],['Marcher','moves farther'],['Generous','+5 morale'],['Builder','cheaper building where he stands']];
const cultN=c=>['rome'].includes(c)?'rom':['sahel'].includes(c)?'sah':['frank','iberia_med','latin','iberia_gun','english','france19','spain19','spain20','france20','gaul','iberian'].includes(c)?'eur':'magh';
export class World{
 static create(id,me,o={}){const w=new World();w.id=id;w.st=o.start;if(o.alt)w.alt=o.alt;const C=w.C,M=MAPS[C.map];w.me=me||Object.keys(C.f)[0];w.turn=0;w.year=o.year??C.year;w.diff=o.diff??1;w.seed=(Math.random()*1e9)|0;w.log=[];w.nid=1;w.msgs=[];w.f={};w.c={};w.a={};w.stat={won:0,lost:0,cities:0};
  for(const k in C.f){const f=C.f[k];w.f[k]={k,gold:f.gold*(k===w.me?1:w.diff===2?1.25:w.diff===0?.7:1),rel:{},war:{},ally:{},trade:{},vassal:null,tech:{},res:null,rp:0,dead:false,truce:{}}}
  const own={};for(const k in C.f)for(const c of C.f[k].cities)own[c]=k;
  for(const c in M.cities){const d=M.cities[c],o=own[c]||'ind';w.c[c]={k:c,o,pop:8+d.w*7,ord:o==='ind'?60:78,b:{farm:d.w>1?1:0,souk:d.w>2?1:0,port:d.p&&d.w>1?1:0,barr:d.w>2?1:0,stab:0,forge:0,wall:d.w>2?1:0,learn:0},q:[],bq:null,hold:0,first:o}}
  for(const k in C.f)for(const j in C.f)if(k!==j)w.f[k].rel[j]=cultN(C.f[k].cul)===cultN(C.f[j].cul)?6:-6;
  for(const p of C.war){const[a,b]=p.split(' ');w.setWar(a,b,true)}for(const p of C.ally){const[a,b]=p.split(' ');w.f[a].ally[b]=w.f[b].ally[a]=1;w.f[a].trade[b]=w.f[b].trade[a]=1;w.f[a].rel[b]=w.f[b].rel[a]=45}
  for(const k in C.f){const f=C.f[k],R={u:w.ros(f.cul)},cs=f.cities,n=k===w.me?clamp(Math.round(cs.length/9),2,4):clamp(Math.round(cs.length/5),1,4);for(let i=0;i<n;i++){const cap=cs[Math.min(cs.length-1,Math.floor(i*cs.length/n))];const L=[];const u=R.u;const size=k===w.me?(f.boost?9:7):5+Math.min(4,cs.length/3|0);for(let j=0;j<size;j++)L.push(w.mk(u[j%Math.min(u.length,j<3?2:u.length)],0));w.addArmy(k,cap,L,i===0?f.lead:null)}}
  w.goal();w.mission();return w}
 static load(j){return Object.assign(new World(),j)}
 get C(){return this.alt||camp(this.id,this.st)}get M(){return MAPS[this.C.map]}
 F(k){return this.C.f[k]||{n:'Independent',cul:cultAt(this,k),col:0x9b8f7a,cities:[]}}
 ros(cul){return roster(cul,this.year)}
 name(c){const d=this.M.cities[c];return d.alt[this.id]||d.n}
 mk(id,xp){return{id,men:U[id].m,xp:xp||0}}
 cityCul(c){const o=this.c[c].o;if(o!=='ind')return this.F(o).cul;const la=this.M.cities[c].lat;return la<20?'sahel':la>43.2||la>36.2&&this.M.cities[c].lon>8?(this.year<700?'gaul':'latin'):la>36.2?(this.year<700?'iberian':'andalus'):this.year<700?'mauri':this.year>1500?(this.year>1880?'tribes20':'alaouite'):'amazigh'}
 cities(k){return Object.values(this.c).filter(c=>c.o===k)}armies(k){return Object.values(this.a).filter(a=>a.f===k)}
 addArmy(f,c,units,lead){const id='a'+this.nid++,p=this.pos?this.pos[c]:null;const L=NAMES[cultN(this.F(f).cul)],nm=lead||L[Math.random()*L.length|0]+(cultN(this.F(f).cul)==='magh'?' ibn '+L[Math.random()*L.length|0]:'');return this.a[id]={id,f,at:c,x:p?p[0]:0,y:p?p[1]:0,mp:1,units,g:{n:nm,xp:0,lv:0,tr:null,king:!!lead}}}
 bindPos(P){this.pos={};Object.keys(this.M.cities).forEach((c,i)=>this.pos[c]=P[i]);for(const a of Object.values(this.a))if(a.at){a.x=this.pos[a.at][0];a.y=this.pos[a.at][1]}}
 // relations
 atWar(a,b){return a!==b&&(a==='ind'||b==='ind'||!!this.f[a]?.war[b])}
 setWar(a,b,q){if(!this.f[a]||!this.f[b]||a===b)return;const A=this.f[a],B=this.f[b];A.war[b]=B.war[a]=1;delete A.ally[b];delete B.ally[a];delete A.trade[b];delete B.trade[a];A.rel[b]=Math.min(A.rel[b]??0,-40);B.rel[a]=Math.min(B.rel[a]??0,-40);if(A.vassal===b)A.vassal=null;if(B.vassal===a)B.vassal=null;if(!q){this.note(`${this.F(a).n} and ${this.F(b).n} are at war`,'war');for(const k in B.ally)if(k!==a&&!this.f[k].dead&&!this.atWar(k,a)&&!A.ally[k])if(k!==this.me)this.setWar(k,a,true)}}
 peace(a,b){delete this.f[a].war[b];delete this.f[b].war[a];this.f[a].truce[b]=this.f[b].truce[a]=this.turn+8;this.f[a].rel[b]=Math.max(-15,this.f[a].rel[b]);this.f[b].rel[a]=Math.max(-15,this.f[b].rel[a]);this.note(`${this.F(a).n} and ${this.F(b).n} make peace`,'peace')}
 note(t,k,c){this.log.unshift({t,k,c,y:this.year,n:this.turn});this.log.length=Math.min(60,this.log.length)}
 power(k){return this.armies(k).reduce((s,a)=>s+this.str(a),0)+this.cities(k).length*260+this.f[k].gold*.05}
 str(a){return a.units.reduce((s,u)=>s+U[u.id].$*(u.men/U[u.id].m)*(1+u.xp*.1),0)*(1+a.g.lv*.06)}
 garrison(c){const q=this.c[c],cul=this.cityCul(c),R=this.ros(cul),n=2+(this.F(q.o).cities?.[0]===c&&this.f[q.o]?1:0)+(q.b.wall||0)+(this.M.cities[c].w>3?1:0);const L=[];for(let i=0;i<n;i++){const id=R[i%Math.min(R.length,n>3?3:2)];L.push({id,men:Math.round(U[id].m*(.55+.12*this.M.cities[c].w)*clamp(q.gar??1,.15,1)),xp:q.o!=='ind'&&this.f[q.o]?.tech.forts?1:0,gar:1})}return L}
 // money
 income(k){let t=k===this.me?220:110;const f=this.f[k];for(const c of this.cities(k))t+=this.cityIncome(c.k);for(const j in f.trade)if(!this.f[j].dead)t+=60+Math.min(110,this.cities(j).length*9);if(f.tech.caravan)t*=1.05;const up=this.upkeep(k);for(const j in this.f)if(this.f[j].vassal===k&&!this.f[j].dead)t+=this.cities(j).length*45;if(f.vassal)t*=.8;return{t:Math.round(t*(k!==this.me?(this.diff===2?1.2:this.diff===0?.8:1):1)),up:Math.round(up),net:Math.round(t*(k!==this.me?(this.diff===2?1.2:this.diff===0?.8:1):1)-up)}}
 cityIncome(c){const q=this.c[c],T=this.f[q.o]?.tech||{},w=this.M.cities[c].w;let t=30+w*42+q.pop*2;t+=[0,80,170,280][q.b.farm]*(T.water?1.4:1)+[0,120,260,440][q.b.souk]*(T.caravan?1.3:1)+[0,150,370][q.b.port];return Math.round(t*.62*clamp(q.ord/80,.25,1.05)*(T.coin?1.15:1))}
 upkeep(k){return this.armies(k).reduce((s,a)=>s+a.units.reduce((q,u)=>q+U[u.id].$*.105,0),0)*(this.C.step===.25?.55:.85)*(k===this.me&&this.cities(k).length<6?.5:1)}
 cost(id,k){const T=this.f[k].tech,d=U[id];let c=d.$;if(d.h&&T.horse)c*=.8;if(d.k==='art'&&T.siege)c*=.75;return Math.round(c/10)*10}
 bcost(c,b,k){const l=this.c[c].b[b];let v=BLD[b].c[l];if(b==='wall'&&this.f[k].tech.forts)v*=.5;return Math.round(v)}
 can(c,id){const q=this.c[c],R=this.ros(this.F(q.o).cul),i=R.indexOf(id),d=U[id],b=q.b;if(i<0)return'';if(['art','mg'].includes(d.k))return b.forge>0?'':'Needs an arsenal';if(d.k==='hcav'||d.h&&d.$>850)return b.stab>1?'':'Needs great stables';if(d.h&&i>0&&d.$>500)return b.stab>0?'':'Needs stables';if(d.$>=640)return b.barr>1?'':'Needs large barracks';if(d.$>=480)return b.barr>0?'':'Needs barracks';return''}
 learning(k){return 4+this.cities(k).reduce((s,c)=>s+[0,4,10][c.b.learn],0)+Math.floor(this.cities(k).length/4)}
 // fights
 auto(A,D,wall){ // strengths -> casualties, returns winner index
  const pw=(L,o)=>L.reduce((s,u)=>{const d=U[u.id];return s+u.men*(d.a+d.d+d.r+d.g+(d.R?d.G*.32*Math.min(1.6,d.A/20):0)+(d.h?9:0))*(1+u.xp*.08)},0)*(o||1);let a=pw(A.units,1+(A.lv||0)*.07),b=pw(D.units,(1+(D.lv||0)*.07)*(wall?1.35+wall*.18:1.06));const r=.86+Math.random()*.28;a*=r;const w=a>b?0:1,k=clamp(w?a/b:b/a,.05,1);const hit=(L,f)=>{for(const u of L){u.men=Math.round(u.men*clamp(1-f*(.7+Math.random()*.6),0,1))}};hit(w?A.units:D.units,.62+k*.34);hit(w?D.units:A.units,.07+k*k*.42);const gd=Math.random()<(w?.2:.05);return{w,k,gd:gd?0:-1}}
 cull(a){a.units=a.units.filter(u=>u.men>U[u.id].m*.09);if(!a.units.length)this.kill(a)}
 kill(a){if(a.g.king&&a.f===this.me)this.note(`${a.g.n} is lost with his army`,'bad');delete this.a[a.id]}
 capture(c,k){const q=this.c[c],o=q.o;q.o=k;q.q=[];q.bq=null;q.ord=Math.min(q.ord,42)+(k===q.first?25:0);q.gar=.35;q.hold=0;const loot=Math.round(150+this.M.cities[c].w*160+q.b.souk*120);if(this.f[k])this.f[k].gold+=loot;for(const b of['farm','souk','barr'])if(q.b[b]>0&&Math.random()<.18)q.b[b]--;this.note(`${this.F(k).n} take ${this.name(c)}${o!=='ind'?' from '+this.F(o).n:''}`,k===this.me?'good':o===this.me?'bad':'',c);if(k===this.me)this.stat.cities++;if(o!=='ind'&&!this.cities(o).length&&!this.f[o].dead){this.f[o].dead=true;for(const a of this.armies(o))delete this.a[a.id];this.note(`${this.F(o).n} is no more`,'war')}return loot}
 gainXp(a,n){a.g.xp+=n;const L=Math.min(8,Math.floor(Math.sqrt(a.g.xp/60)));if(L>a.g.lv){a.g.lv=L;return true}return false}
 // turn
 endTurn(){const s=this;s.msgs=[];const order=Object.keys(s.f).filter(k=>!s.f[k].dead);const fights=[];
  for(const k of order){const f=s.f[k],i=s.income(k);f.gold+=i.net;if(f.gold<0){f.gold=0;for(const a of s.armies(k))for(const u of a.units)u.men=Math.round(u.men*.9);if(k===s.me)s.msgs.push({k:'bad',t:'The treasury is empty. Unpaid soldiers are going home.'})}
   if(f.res){f.rp+=s.learning(k);const t=TECH.find(t=>t.k===f.res);if(f.rp>=t.c){f.rp-=t.c;f.tech[f.res]=1;f.res=null;if(k===s.me)s.msgs.push({k:'tech',t:`${tName(s,t)} learned. ${t.d}.`})}}
   for(const c of s.cities(k)){c.gar=Math.min(1,(c.gar??1)+.22);c.hold++;const T=(f.tech.law?12:0)+[0,8,18][c.b.learn];const away=c.first!==k?-9:4;const g=s.armies(k).some(a=>s.dist(a,c.k)<4)?14:0;const target=clamp(66+T+away+g-Math.max(0,s.cities(k).length-14)*.8,5,100);c.ord+=clamp(target-c.ord,-7,7);c.pop=clamp(c.pop+(.25+c.b.farm*.28)*(c.ord/70),4,60);
    if(c.bq){c.bq.t--;if(c.bq.t<=0){c.b[c.bq.b]++;if(k===s.me)s.msgs.push({k:'build',t:`${bName(s,c.bq.b,BLD[c.bq.b].n)} finished in ${s.name(c.k)}.`,c:c.k});c.bq=null}}
    if(c.q.length){const L=c.q.splice(0,2+(c.b.barr>1?1:0)).map(u=>s.mk(u,(f.tech.drill?1:0)+(c.b.barr>2?1:0)+(c.b.forge>1?1:0)));let a=s.armies(k).find(a=>s.dist(a,c.k)<2.5&&a.units.length<20);while(L.length){if(!a)a=s.addArmy(k,c.k,[]);while(L.length&&a.units.length<20)a.units.push(L.shift());a=null}if(k===s.me)s.msgs.push({k:'men',t:`New troops are ready in ${s.name(c.k)}.`,c:c.k})}
    if(c.ord<22&&Math.random()<.3){s.note(`${s.name(c.k)} throws out its ${k===s.me?'governor':'masters'}`,k===s.me?'bad':'',c.k);if(k===s.me)s.msgs.push({k:'bad',t:`${s.name(c.k)} has rebelled. Order there had collapsed.`,c:c.k});c.o='ind';c.ord=60;c.gar=1;if(!s.cities(k).length)f.dead=true}}
   for(const a of s.armies(k)){a.mp=1;const own=s.nearCity(a);if(own&&own.o===k&&s.dist(a,own.k)<4)for(const u of a.units){const m=U[u.id].m;if(u.men<m)u.men=Math.min(m,u.men+Math.ceil(m*.16))}}
   for(const j in f.rel){const t=(f.ally[j]?45:0)+(f.trade[j]?14:0)-(f.war[j]?55:0)+(s.f[j]?.tech.envoy?10:0);f.rel[j]+=clamp(t-f.rel[j],-2.5,2.5)*.6}}
  s.turn++;s.year+=s.C.step;if(s.year>=0&&s.C.year<0&&s.year<1&&!s.z){s.z=1}
  s.events();s.checkMission();return order.filter(k=>k!==s.me)}
 dist(a,c){const p=this.pos[c];return Math.hypot(a.x-p[0],a.y-p[1])}
 nearCity(a){let b=null,d=1e9;for(const c in this.c){const q=this.dist(a,c);if(q<d){d=q;b=this.c[c]}}return b}
 events(){const s=this,me=s.f[s.me],my=s.cities(s.me);if(!my.length)return;const r=Math.random();const c=my[Math.random()*my.length|0],n=s.name(c.k);
  if(s.turn>1&&r<.24){const E=[
   ()=>({t:'Rain at last',x:`The wells of ${n} are full and the harvest will be good.`,o:[['Store the grain','+10 order here',()=>c.ord=Math.min(100,c.ord+10)],['Sell it','+400 gold',()=>me.gold+=400]]}),
   ()=>({t:'A salt caravan',x:`Merchants from the desert ask for protection on the road to ${n}.`,o:[['Give them an escort','-200 gold, richer town',()=>{me.gold-=200;c.pop+=5}],['Tax them','+350 gold, -8 order',()=>{me.gold+=350;c.ord-=8}]]}),
   ()=>({t:'Two tribes, one well',x:`Near ${n} two families are close to blood over water. They ask you to judge.`,o:[['Share it by days','+12 order',()=>c.ord+=12],['Send soldiers','+3 order, -100 gold',()=>{c.ord+=3;me.gold-=100}]]}),
   ()=>({t:'Locusts',x:`The sky over ${n} went dark at noon. The barley is gone.`,o:[['Open the granaries','-450 gold',()=>me.gold-=450],['Let them manage','-22 order',()=>c.ord-=22]]}),
   ()=>({t:'A scholar at the gate',x:`A jurist driven from his own city offers to teach in ${n}.`,o:[['Welcome him','+12 learning',()=>me.rp+=12],['Send him on','+100 gold',()=>me.gold+=100]]}),
   ()=>({t:'Craftsmen in flight',x:`Weavers and tile-makers from across the strait have reached ${n} with nothing but their tools.`,o:[['Settle them','-300 gold, much richer town',()=>{me.gold-=300;c.pop+=11}],['Let them pass','Nothing changes',()=>{}]]}),
   ()=>({t:'Old soldiers',x:'Veterans of an earlier war ask to serve once more.',o:[['Take them','One experienced unit',()=>{const a=s.armies(s.me)[0];const u=s.mk(s.ros(s.F(s.me).cul)[Math.min(3,s.ros(s.F(s.me).cul).length-1)],3);if(a&&a.units.length<20)a.units.push(u);else s.addArmy(s.me,c.k,[u])}],['Pension them','-150 gold, +8 order',()=>{me.gold-=150;c.ord+=8}]]})];s.msgs.push({k:'event',e:E[Math.random()*E.length|0]()})}
  // offers from other rulers
  for(const k in s.f){if(k===s.me||s.f[k].dead)continue;const f=s.f[k],R=f.rel[s.me]??0;if(f.war[s.me]){if(s.turn>3&&Math.random()<.10&&(s.power(k)<s.power(s.me)*.75||Object.keys(f.war).length>2))s.msgs.push({k:'offer',from:k,o:'peace'})}else if(!f.trade[s.me]&&R>-8&&Math.random()<.05)s.msgs.push({k:'offer',from:k,o:'trade'});else if(f.trade[s.me]&&!f.ally[s.me]&&R>26&&Math.random()<.06)s.msgs.push({k:'offer',from:k,o:'ally'})}}
 // diplomacy: score > 0 means yes
 weigh(k,o,by=this.me){const s=this,f=s.f[k],R=(f.rel[by]??0)+(s.f[by].tech.envoy?10:0),p=s.power(k),q=s.power(by),r=q/(p+1),L=[];const add=(v,t)=>{if(Math.abs(v)>=1)L.push([Math.round(v),t])};
  add(R*.6,R>=0?'They like you':'They distrust you');
  if(o==='peace'){add(clamp((r-1)*28,-40,40),r>1?'You are stronger':'You look weak');add(Math.max(0,Object.keys(f.war).length-1)*12,'They have other wars');add(8,'War is costly');if(s.armies(by).some(a=>{const c=s.nearCity(a);return c&&c.o===k&&s.dist(a,c.k)<14}))add(10,'Your army is near')}
  if(o==='trade'){add(14,'Trade profits both')}
  if(o==='ally'){add(-16,'Alliances bind');const com=Object.keys(f.war).filter(x=>s.f[by].war[x]&&!s.f[x].dead).length;add(com*22,'You share an enemy');add(f.trade[by]?8:0,'You already trade')}
  if(o==='vassal'){add(clamp((r-3.2)*22,-70,45),r>3.2?'You could crush them':'They can still fight');add(-22,'Pride');add(-s.cities(k).length*5,'Their size')}
  if(o==='tribute'){add(clamp((r-1.6)*20,-50,30),r>1.6?'They fear you':'They do not fear you');add(-18,'Gold is dear')}
  return{v:L.reduce((a,b)=>a+b[0],0),L}}
 // rival rulers move
 aiPlan(k){const s=this,f=s.f[k],F=s.F(k),R=s.ros(F.cul),my=s.cities(k);if(!my.length)return[];
  if(!f.res){const t=TECH.filter(t=>!f.tech[t.k]);if(t.length)f.res=t[Math.random()*Math.min(3,t.length)|0].k}
  const inc=s.income(k),war=Object.keys(f.war).filter(j=>!s.f[j].dead);
  for(const c of my)if(!c.bq&&f.gold>1500&&Math.random()<.5){const o=c.ord<45?['learn','souk']:['barr','farm','souk','wall','stab','port','forge','learn'];const b=o.find(b=>c.b[b]<BLD[b].max&&(!BLD[b].port||s.M.cities[c.k].p)&&s.bcost(c.k,b,k)<f.gold*.5);if(b){f.gold-=s.bcost(c.k,b,k);c.bq={b,t:2}}}
  const fr=my.filter(c=>s.adj(c.k).some(j=>s.atWar(k,s.c[j].o)));const max=clamp(2+my.length*.35,2,6);
  for(const c of (fr.length?fr:my).sort(()=>Math.random()-.5).slice(0,3)){const near=s.armies(k).find(a=>s.dist(a,c.k)<3);if(!near&&s.armies(k).length>=max)continue;if(near&&near.units.length>15)continue;for(let i=0;i<3&&c.q.length<3;i++){const op=R.filter(id=>!s.can(c.k,id)&&s.cost(id,k)<f.gold-300);if(!op.length||inc.net-c.q.length*50<-250)break;const id=op[Math.random()*op.length|0];f.gold-=s.cost(id,k);c.q.push(id)}}
  // now and then a new war, or an end to one
  if(!war.length&&Math.random()<.10&&s.turn>4){const nb=new Set(my.flatMap(c=>s.adj(c.k)).map(c=>s.c[c].o));nb.delete(k);nb.delete('ind');const t=[...nb].filter(j=>!f.ally[j]&&(f.truce[j]||0)<s.turn&&(f.rel[j]??0)<18&&s.power(k)>s.power(j)*1.1)[0];if(t){s.setWar(k,t);if(t===s.me)s.msgs.push({k:'bad',t:`${F.n} has declared war on you.`})}}
  if(war.length>1&&Math.random()<.16){const j=war.filter(j=>j!==s.me).sort((a,b)=>s.power(b)-s.power(a))[0];if(j)s.peace(k,j)}
  const mv=[];for(const a of s.armies(k)){const S=s.str(a);let best=null,bs=-1e9;const land=(x)=>s.adjAll(a);
    for(const c in s.c){const q=s.c[c];if(!s.atWar(k,q.o))continue;const d=s.dist(a,c);if(d>95)continue;const g=s.garrison(c).reduce((t,u)=>t+U[u.id].$*u.men/U[u.id].m,0)*(1.15+q.b.wall*.35),df=s.armies(q.o).filter(b=>s.dist(b,c)<5).reduce((t,b)=>t+s.str(b),0);if(q.o===s.me&&(s.turn<3&&(s.diff??1)<2||s.turn<10&&s.hitT===s.turn))continue;const need=(g+df)*(q.o===s.me?(s.turn<10?[3,2.3,1.6][s.diff??1]:[1.5,1.2,1.05][s.diff??1]):1.05);if(S<need)continue;const v=s.M.cities[c].w*9+(q.first===k?16:0)-d*.55+(q.o==='ind'?4:0)+(q.o===s.me?s.diff*3:0);if(v>bs){bs=v;best={a,c}}}
    // threatened home comes first
    const th=my.find(c=>Object.values(s.a).some(b=>s.atWar(k,b.f)&&b.f!=='ind'&&s.dist(b,c.k)<13&&s.str(b)<S*1.15));if(th&&s.dist(a,th.k)<60){const b=Object.values(s.a).filter(b=>s.atWar(k,b.f)&&s.dist(b,th.k)<13).sort((x,y)=>s.dist(x,th.k)-s.dist(y,th.k))[0];if(b){mv.push({a,army:b});continue}}
    if(best&&(a.units.length>4||S>2600)){mv.push(best);if(s.c[best.c].o===s.me)s.hitT=s.turn}else{const h=(fr.length?fr:my).sort((x,y)=>s.dist(a,x.k)-s.dist(a,y.k))[0];if(h&&s.dist(a,h.k)>2)mv.push({a,go:h.k})}}
  return mv}
 adj(c){return this.adjm?.[c]||[]}
 bindAdj(L){const K=Object.keys(this.M.cities);this.adjm={};for(const[a,b]of L){(this.adjm[K[a]]=this.adjm[K[a]]||[]).push(K[b]);(this.adjm[K[b]]=this.adjm[K[b]]||[]).push(K[a])}}
 // goals to chase
 mission(){const s=this,me=s.f[s.me];if(s.mis&&!s.mis.done)return;const my=new Set(s.cities(s.me).map(c=>c.k));const near=Object.keys(s.c).filter(c=>!my.has(c)&&(s.adjm?[...my].some(m=>s.adj(m).includes(c)):s.atWar(s.me,s.c[c].o)));const t=near.sort(()=>Math.random()-.5).sort((a,b)=>(s.atWar(s.me,s.c[b].o)&&s.c[b].o!=='ind'?1:0)-(s.atWar(s.me,s.c[a].o)&&s.c[a].o!=='ind'?1:0))[0];const O=[t&&{k:'take',c:t,t:`Take ${s.name(t)}`,g:1200},{k:'gold',n:Math.round((s.income(s.me).t+350)/100)*100,t:'',g:900},{k:'learn',n:Object.keys(me.tech).length+1,t:'Learn one more craft of rule',g:700},{k:'trade',n:Object.keys(me.trade).length+1,t:'Open trade with another ruler',g:700}].filter(Boolean);const m=O[s.turn<2?0:Math.random()*O.length|0];if(m.k==='gold')m.t=`Raise yearly income to ${m.n}`;m.done=0;s.mis=m}
 checkMission(){const s=this,m=s.mis;if(!m){s.mission();return}const me=s.f[s.me];const ok=m.k==='take'?s.c[m.c].o===s.me:m.k==='gold'?s.income(s.me).t>=m.n:m.k==='learn'?Object.keys(me.tech).length>=m.n:Object.keys(me.trade).length>=m.n;if(ok){me.gold+=m.g;s.msgs.push({k:'good',t:`${m.t}: done. The council grants ${m.g} gold.`});m.done=1;s.mission()}}
 goal(){return{have:this.cities(this.me).length,need:this.need||(this.need=Math.max(this.C.goal,Math.min(Object.keys(this.c).length-6,this.cities(this.me).length+(this.C.map==='rif'?9:15))))}}
 save(){const o={...this};delete o.pos;delete o.adjm;return o}
}
const cultAt=(w,k)=>'amazigh';
