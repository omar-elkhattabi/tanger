// the way from one place to another: the scene bends into a hole, the hole becomes a tunnel, the next scene opens at its end.
// drawn by its own worker, so it never stutters while the next place is being built behind it
(()=>{const FS=`#version 300 es
precision highp float;out vec4 O;uniform vec2 uR;uniform float uT,uA,uB,uZ,uHA,uHB,uS;uniform sampler2D uP,uN;
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec2 path(float z){return vec2(sin(z*.21)*1.15+sin(z*.087+1.)*1.5,cos(z*.17)*.95+sin(z*.119+2.)*1.1);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 stars(vec2 q,float w,float den){vec3 c=vec3(0.);for(int i=0;i<2;i++){float k=float(i);vec2 g=q*(16.+22.*k)+k*31.7,id=floor(g),f=fract(g)-.5;float r=h2(id+k*7.),m=step(1.-den,r);vec2 o=(vec2(h2(id+3.1),h2(id+9.4))-.5)*.6;f-=o;f.y/=w;float d=length(f);c+=m*mix(vec3(.65,.80,1.35),vec3(1.4,1.05,.68),h2(id+5.))*(.0022/(d*d+.0016))*(.35+.65*h2(id+17.))*smoothstep(.5,.2,length(fract(g)-.5));}return c;}
vec3 tunnel(vec2 p,float t){
 float Z=uZ;vec2 c0=path(Z);vec2 dir=(path(Z+1.6)-c0)/1.6;vec3 rd=normalize(vec3(p*.92+dir*.85,1.));vec3 ro=vec3(c0,Z);rd.xy*=rot(.10*sin(t*.5));
 vec3 col=vec3(0.),tr=vec3(1.);float s=.5+.22*h2(p*431.+fract(t)*7.),st_=.18;
 for(int i=0;i<34;i++){vec3 q=ro+rd*s;vec2 e=q.xy-path(q.z);float r=length(e),a=atan(e.y,e.x),tw=a+q.z*.30;
  float R=2.0+.30*sin(q.z*.55+a*2.)+.20*sin(a*3.-q.z*.38);
  vec3 cy=vec3(cos(tw)*1.9,sin(tw)*1.9,q.z*.50),wp=cy+.55*vec3(n3(cy*1.3+7.),n3(cy*1.3+17.),0.);float f=n3(wp*1.2)*.50+n3(wp*2.9+4.)*.28+n3(wp*6.3+9.)*.15+n3(wp*13.+2.)*.07;
  float sh=r-R+1.55*(f-.5);float den=smoothstep(-.28,.30,sh);
  if(den>.01){float al=(1.-exp(-den*st_*3.4))*smoothstep(28.,11.,s);float fil=pow(1.-abs(2.*n3(wp*vec3(2.1,2.1,.8)+21.)-1.),13.)+.7*pow(1.-abs(2.*n3(wp*vec3(4.9,4.9,1.6)+53.)-1.),17.);
   float hot=smoothstep(.50,.78,n3(vec3(cos(tw),sin(tw),q.z*.16)*1.5+40.)),lit=smoothstep(.62,.36,f),deep=smoothstep(2.,20.,s);
   vec3 cA=mix(vec3(.004,.010,.040),vec3(.022,.115,.30),lit),cB=mix(vec3(.030,.006,.020),vec3(.46,.12,.035),lit);vec3 b=mix(cA,cB,hot);
   b+=fil*(.25+.75*lit)*mix(vec3(.05,.34,.95),vec3(1.5,.55,.14),hot)*.55;b*=.55+2.6*deep*lit+.25;
   float pulse=exp(-pow((fract(q.z*.045-t*.55)-.5)*12.,2.));b*=1.+1.3*pulse;
   col+=tr*al*b*exp(-s*.018);tr*=1.-al;}
  st_=.16+s*.050;s+=st_;if(tr.g<.02||s>30.)break;}
 // light far down the throat, and the stars seen through thin places, drawn long by the speed
 vec2 e=p-(path(Z+15.)-c0-dir*15.*0.)/15.*1.+dir*.85*0.;float d=length(p-((path(Z+13.)-c0)/13.-dir*.85)*1.05);col+=tr*(vec3(1.05,.74,.46)*(.06+.62*exp(-d*7.))+vec3(.16,.34,.75)*.35*exp(-d*2.2))+vec3(1.0,.72,.46)*.42*exp(-d*9.)+vec3(.20,.42,.85)*.12*exp(-d*3.);
 float an=atan(p.y,p.x),lr=log(length(p)+.02);vec2 sq=vec2(an*1.9,lr*1.6-Z*.18);col+=(tr*.8+.2)*stars(sq,3.+5.*uS,.10)*smoothstep(.05,.5,length(p))*(.6+uS);
 return col;}
vec3 pic(sampler2D s,vec2 q,float ab){vec2 a=vec2(uR.y/uR.x,1.);vec2 u=q*a*.5+.5,m=vec2(ab)*(u-.5);u.y=1.-u.y;m.y=-m.y;u=1.-abs(1.-mod(u,2.));vec3 c=vec3(texture(s,u+m).r,texture(s,u).g,texture(s,u-m).b);return pow(c,vec3(2.2));}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 p=(gl_FragCoord.xy*2.-uR)/uR.y;float r=length(p),mx=length(vec2(uR.x/uR.y,1.));vec2 d=p/max(r,1e-4);
 vec3 T=vec3(0.);bool scene=false;vec3 c=vec3(0.);float full=0.;
 float eA=uA*uA*(3.-2.*uA),RA=mx*1.5*pow(eA,2.2),eB=uB*uB*(3.-2.*uB),RB=mx*1.7*pow(eB,2.6)+.012*step(.001,uB);
 bool inA=uHA>.5&&uA<1.&&r>RA,inB=uHB>.5&&uB>0.&&r<RB;
 if(!inA){vec2 q=p;if(uA<1.&&RA>1e-3)q=p*mix(1.,1.+.7*pow(min(1.,r/RA),6.),1.-eA);if(uB>0.&&RB>1e-3&&!inB)q=d*max(.02,r-RB*RB*.55/max(r,1e-3))*1.;T=tunnel(q,uT);c=aces(T*1.25);}
 if(inA){float k=RA*RA/(r*r);vec2 s=p*(1.-k*1.05)*(1.-.10*eA);s=rot(.9*k*eA)*s;float ab=.012*k+.004*eA;vec3 a=pic(uP,s,ab);float g=smoothstep(0.,.22,uA);c=a*mix(1.,.80+.5*k,g);
  float e=r-RA;c+=g*(vec3(.55,.80,1.25)*.030/(abs(e-.012)+.012)*exp(-e*5.)+vec3(1.2,.78,.42)*.010/(abs(e-.05*RA)+.010)*exp(-e*7.));}
 if(inB){float x=r/RB;float w=smoothstep(.45,1.,uB);vec2 s=mix(d*(asin(min(1.,x))/1.5708)*mx*1.05,p,w);s=rot((1.-w)*.8*x*x)*s;vec3 a=pic(uN,s,.010*(1.-w)*x);float ed=1.-x;c=a*mix(1.,smoothstep(0.,.05,ed)*.35+.65,1.-w)+(1.-w)*(vec3(.6,.85,1.3)*.05*exp(-ed*16.)*2.+vec3(1.3,.85,.45)*.10*exp(-ed*40.));}
 else if(uHB>.5&&uB>0.){float e=r-RB;c+=vec3(.7,.88,1.25)*.012/(e+.014)*exp(-e*5.)*(1.-smoothstep(.75,1.,uB));}
 c=pow(max(c,0.),vec3(1./2.2));c+=(h2(gl_FragCoord.xy+fract(uT)*61.)-.5)/255.*1.5;O=vec4(c,1.);}`;
const engine=(cv,post)=>{const g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!g)return null;const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o},P=g.createProgram();g.attachShader(P,mk(g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}'));g.attachShader(P,mk(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);const U={};for(const k of['uR','uT','uA','uB','uZ','uHA','uHB','uS','uP','uN'])U[k]=g.getUniformLocation(P,k);
 const tex=i=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));return t};tex(0);tex(1);
 const put=(i,b)=>{g.activeTexture(g.TEXTURE0+i);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,b);b.close?.()};
 const S={on:false,t:0,l:0,A:1,B:0,ha:0,hb:0,z:0,v:3,dA:1.25,dB:1.35,min:0,since:0,w:1,h:1,wait:null,q:1,n:0,ac:0};const raf=typeof requestAnimationFrame==='function'?f=>requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const size=()=>{const w=Math.max(2,Math.round(S.w*S.q)),h=Math.max(2,Math.round(S.h*S.q));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
 const draw=()=>{size();g.viewport(0,0,cv.width,cv.height);g.uniform2f(U.uR,cv.width,cv.height);g.uniform1f(U.uT,S.t);g.uniform1f(U.uA,S.A);g.uniform1f(U.uB,S.B);g.uniform1f(U.uZ,S.z);g.uniform1f(U.uHA,S.ha);g.uniform1f(U.uHB,S.hb);g.uniform1f(U.uS,Math.min(1,(S.v-3)/9));g.uniform1i(U.uP,0);g.uniform1i(U.uN,1);g.drawArrays(g.TRIANGLES,0,3)};
 const step=dt=>{S.t+=dt;S.since+=dt;S.v+=((S.B>0?5:12)-S.v)*Math.min(1,dt*1.3);S.z+=S.v*dt;if(S.A<1)S.A=Math.min(1,S.A+dt/S.dA);if(S.wait&&S.A>=1&&S.since>S.min){put(1,S.wait);S.wait=null;S.hb=1;S.B=1e-3}if(S.B>0&&S.B<1){S.B=Math.min(1,S.B+dt/S.dB)}};
 const run=n=>{if(!S.on)return;const rd=(n-S.l)/1000,dt=Math.min(.05,Math.max(0,rd)||.016);S.l=n;step(dt);draw();if(rd<.5){S.ac=S.ac*.9+rd*.1;if(++S.n>24&&S.ac>.024&&S.q>.34&&S.B<=0){S.q*=.85;S.n=0}}if(S.B>=1){S.on=false;post('done');return}raf(run)};
 return{S,step,draw,msg(m){if(m.k==='size'){S.w=m.w;S.h=m.h;if(m.q)S.q=m.q}else if(m.k==='in'){S.w=m.w;S.h=m.h;S.B=0;S.hb=0;S.wait=null;S.since=0;S.min=m.min||0;S.v=3;S.n=0;S.ac=0;if(m.b){put(0,m.b);S.ha=1;S.A=0}else{S.ha=0;S.A=1}if(!S.on){S.on=true;S.l=performance.now();raf(run)}}else if(m.k==='out')S.wait=m.b}}};
if(typeof document==='undefined')return;
const slow=matchMedia('(prefers-reduced-motion: reduce)').matches;let cv=document.createElement('canvas');cv.id='warp';cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:none;z-index:9;background:#02040a;touch-action:none';document.body.append(cv);const deaf=()=>{for(const e of['pointerdown','touchstart','click'])cv.addEventListener(e,q=>{q.stopPropagation();q.preventDefault()},{passive:false})};deaf();
let last=null,send=null,done=null,up=false,E=null;const fin=()=>{done?.();done=null};const DP=Math.min(1.5,devicePixelRatio||1),dim=()=>({w:Math.round(innerWidth*DP),h:Math.round(innerHeight*DP)}),Q0=/still/.test(location.hash)?.3:matchMedia('(pointer:coarse)').matches?.62:.75;
const here=()=>{try{E=engine(cv,x=>x==='done'&&fin());send=E?m=>E.msg(m):null}catch(x){console.warn('warp',x);send=null}};
try{if(!cv.transferControlToOffscreen||/warpmain/.test(location.hash))throw 0;const src='const FS='+JSON.stringify(FS)+';const engine='+engine.toString()+';let E=null;onmessage=e=>{const m=e.data;if(m.cv){try{E=engine(m.cv,x=>postMessage(x))}catch(x){postMessage("bad "+x)}if(!E)postMessage("bad");return}E&&E.msg(m)}';const w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'}))),o=cv.transferControlToOffscreen();w.postMessage({cv:o},[o]);w.onmessage=e=>{if(e.data==='done')fin();else{console.warn('warp',e.data);w.terminate();const n=cv.cloneNode();cv.replaceWith(n);cv=n;deaf();here();if(send){send({k:'size',...dim(),q:Q0});if(up&&last)send({...last,b:null})}else fin()}};send=(m,t)=>w.postMessage(m,t||[])}
catch(e){here()}
send?.({k:'size',...dim(),q:Q0});addEventListener('resize',()=>send?.({k:'size',...dim()}));
const snap=async c=>{try{return await createImageBitmap(c)}catch(e){return null}};
window.WARP={get up(){return up},E:()=>E,FS,
 // c: the canvas that shows the scene just drawn, or nothing when there is none yet
 async in(c,min){if(up)return;up=true;const p=c?snap(c):null,b=p&&await p;if(!send||slow){cv.style.transition='opacity .4s';cv.style.opacity=0;cv.style.display='block';void cv.offsetWidth;cv.style.opacity=1;await new Promise(r=>setTimeout(r,c?420:0));return}last={k:'in',min:min||0,...dim()};send({...last,b},b?[b]:[]);cv.style.opacity=1;cv.style.transition='';if(b)await new Promise(r=>setTimeout(r,60));cv.style.display='block';if(b)await new Promise(r=>setTimeout(r,1300))},
 async out(c){if(!up)return;const b=await snap(c);if(!send||slow||!b){cv.style.transition='opacity .5s';cv.style.opacity=0;setTimeout(()=>{cv.style.display='none'},520);up=false;return}await new Promise(r=>{done=r;send({k:'out',b},[b]);setTimeout(()=>done===r&&fin(),9000)});cv.style.display='none';up=false}}})();
