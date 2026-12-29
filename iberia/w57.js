// the lobby of 119 West 57th Street (Emery Roth, 1926): the vaulted passage, the lantern room, the lift hall. Runs in its own worker, so it stays smooth.
import * as T from '../lib/three/build/three.module.js';
const VS=`attribute vec4 q0;attribute vec4 q1;uniform vec3 plo,psp;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform float KV;
void main(){vec4 w=vec4(plo+q0.xyz/65535.*psp,1.);vW=w.xyz;float a=floor(q0.w/256.),b=q0.w-a*256.;vec2 o=vec2(a,b)/255.*2.-1.;vec3 n=vec3(o.x,1.-abs(o.x)-abs(o.y),o.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);vN=normalize(n);
#ifdef ATL
vU=q1.xy/65535.;
#else
vU=q1.xy/65535.*32.-16.;
#endif
#ifdef COD
float r=floor(q1.x/256.),h=floor(q1.y/256.);vC=vec4(r,q1.x-r*256.,h,q1.y-h*256.);vC.rgb=pow(vC.rgb/255.,vec3(2.2));
#endif
vL=q1.zw/vec2(32767.,65535.);vP=vec4(0.);if(q1.z>=32768.){float a_=q1.z-32768.,h_=floor(a_/256.),b_=floor(q1.w/256.),g_=h_*8.+floor((q1.w-b_*256.)/32.);vP=vec4(max(vec3(g_+(a_-h_*256.-128.)*2.,g_,g_+(b_-128.)*2.),0.)/1023.,1.);vP.rgb=pow(vP.rgb,vec3(2.2))*KV;}gl_Position=projectionMatrix*modelViewMatrix*w;}`;
const FS=`precision highp float;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform sampler2D map,nmap,lmap,mir,terr;uniform samplerCube env;uniform vec3 cam,col,eC,eA,eB,sun;uniform float K,lin,refl,rough,ex,hallz;uniform vec2 res;uniform mat4 mVP;uniform sampler2D wm0,wm1,wm2;uniform vec4 wp[3];uniform mat4 wv[3];uniform float dbg,eb;uniform float gl[5*NGL];uniform vec3 dl[NDL];
vec3 L3(vec3 c){return c*(c*(c*.305306+.682171)+.012523);}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 film(vec3 c){c=max(c,0.);return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
vec3 box(vec3 r,float l){vec3 q=max((eA-vW)/r,(eB-vW)/r);float t=min(q.x,min(q.y,q.z));bool in_=all(greaterThan(vW,eA-.7))&&all(lessThan(vW,eB+.7));return min(textureLod(env,in_&&t>0.?vW+r*t-eC:r,l).rgb,vec3(12.));}
// where the ray meets the room, and what the wall's own mirror picture shows there: seen from the eye put behind the wall
float far_(vec3 r){vec3 q=max((eA-vW)/r,(eB-vW)/r);float t=min(q.x,min(q.y,q.z));return t>0.&&t<40.?t:6.;}
vec4 wall_(vec3 G,vec3 r,vec2 wo){vec3 Q=vW+r*far_(r);for(int i=0;i<3;i++){if(wp[i].w>90.)continue;float d=dot(wp[i].xyz,vW)-wp[i].w;if(dot(G,wp[i].xyz)<.985||d<-.05||d>.16)continue;vec4 h=wv[i]*vec4(abs(d)<.004?vW:Q,1.);vec2 u=h.xy/h.w*.5+.5+wo;u=clamp(u,.002,.998);vec3 c=i==0?textureLod(wm0,u,.35).rgb:i==1?textureLod(wm1,u,.35).rgb:textureLod(wm2,u,.35).rgb;return vec4(min(c,vec3(10.)),1.);}return vec4(0.);}
// the milk-glass lamps and the small ceiling lights, as polished stone gives them back
vec3 lamps(vec3 p,vec3 r,float ro){vec3 s=vec3(0.);
 if(p.z>hallz){for(int i=0;i<NGL;i++){vec3 o=vec3(gl[i*5],gl[i*5+1],gl[i*5+2])-p,R=vec3(gl[i*5+3],gl[i*5+4],gl[i*5+3]);float z=length(o);vec3 a=o/R,d=r/R;float t=dot(a,d)/dot(d,d);if(t<.12)continue;float e=length(a-d*t),w=.03+ro*z/R.x;s+=vec3(1.,.95,.86)*(smoothstep(1.+w,1.-w,e)*4.2*min(1.,1./(1.+w*w*2.))+.35*exp(-e*e*.55))*smoothstep(9.,3.,z);}}
 else if(r.y>.01)for(int i=0;i<NDL;i++){float t=(dl[i].y-p.y)/r.y;if(t>0.&&t<12.){float e=length(p.xz+r.xz*t-dl[i].xz),w=ro*t+.012;s+=vec3(1.,.97,.93)*(smoothstep(.055+w,max(.0,.045-w),e)*14.*min(1.,.004/(w*w)+.2)+exp(-e*e*26.)*.5);}}
 return s;}
#define HZ step(vW.z,hallz)
void main(){vec3 N=normalize(vN),V=cam-vW;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 G0=N,L=vP.a>.5?vP.rgb:L3(texture2D(lmap,vL).rgb)*K,c=vec3(0.);float al=1.,nv=clamp(dot(N,V),0.,1.);L=mix(vec3(dot(L,vec3(.33,.55,.12))),L,.62);
#if defined(ORN)||defined(LEAF)
 vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 n3=texture2D(nmap,vU).rgb;vec3 n_=vec3((n3.rg*2.-1.)*NK,0.);n_.z=sqrt(max(.05,1.-dot(n_.xy,n_.xy)));vec3 Tn=normalize(cross(dy,N)*ux.x+cross(N,dx)*uy.x),Bn=normalize(cross(dy,N)*ux.y+cross(N,dx)*uy.y);float sg=dot(cross(dx,dy),N)<0.?-1.:1.;N=normalize(Tn*n_.x*sg+Bn*n_.y*sg+N*n_.z);
 vec3 ld=normalize(sun-vW);if(vW.z<hallz)ld=normalize(vec3(.35*sin(vW.z*4.2726),.9,0.)+G0*.6);float n0=max(dot(G0,ld),.0),n1=max(dot(N,ld),0.),sh=(.42+.58*n1)/(.42+.58*max(n0,.30));
#endif
#ifdef STONE
 vec3 m=L3(texture2D(map,vU).rgb),a=mix(vec3(dot(m,vec3(.36,.52,.12))),m,mix(.72,.56,HZ))*mix(vec3(1.30,1.25,1.16),vec3(1.10,1.09,1.05),HZ)*col;
 #ifdef DESK
 vec2 dq=vU*vec2(.30,.62)+texture2D(map,vU*.21).gb*.22;float v_=dot(L3(texture2D(map,dq).rgb),vec3(.33)),vf=texture2D(terr,vU*3.1).g;a=mix(vec3(.022,.0105,.0060),vec3(.075,.036,.019),smoothstep(.12,.34,v_))*(.85+.3*vf)+vec3(.24,.16,.11)*smoothstep(.40,.62,v_);
 #endif
 if(dist<3.5&&lin<.5){float f=1.-smoothstep(.8,3.5,dist);vec3 t=texture2D(map,vU*5.3+.17).rgb;a*=mix(1.,clamp(t.g/.52,.72,1.30),f*.55);}
 #ifndef DESK
 {float am=dot(a,vec3(.3,.55,.15));a*=mix(mix(1.,.27/max(am,.05),.38)*vec3(.80,.835,.86),vec3(.84,.945,1.10),HZ);a=mix(a,a*a*3.1,.16*HZ);if(HZ>.5&&abs(N.y)<.3){vec2 q=vec2(abs(N.x)>.5?vW.z:vW.x,vW.y)/vec2(1.02,.44);q.x+=.5*mod(floor(q.y),2.)+.31*h1(vec2(floor(q.y),4.));vec2 id=floor(q),f=min(fract(q),1.-fract(q))*vec2(1.02,.44);float t_=h1(id+1.7),u_=h1(id+9.1);a*=mix(vec3(.80,.80,.82),vec3(1.20,1.17,1.12),t_)*mix(vec3(1.),vec3(1.10,.95,.80),step(.80,u_));a*=mix(1.,mix(.72,1.,smoothstep(.0006,.0035,min(f.x,f.y))),1.-smoothstep(3.,8.,dist));}}
 #endif
 c=a*L;if(refl>.5){float F=F0_*1.35+(1.-F0_)*pow(1.-nv,3.6)*.9;vec3 r=reflect(-V,N);float wob=texture2D(map,vU*1.7).g-.5;r=normalize(r+cross(N,vec3(.3,.8,.5))*wob*.006);vec4 wl=wall_(G0,reflect(-V,G0),vec2(wob*.0022,wob*.0030));vec3 R=wl.a>.5?wl.rgb:box(r,rough)+lamps(vW,r,.0035+rough*.012);c=c*(1.-F)+R*F;if(dbg>.5)c=dbg>1.5?box(reflect(-V,G0),.0)+lamps(vW,reflect(-V,G0),.004):wl.a>.5?wl.rgb:vec3(0.,.3,0.);}
#endif
#ifdef PLAIN
 float g=texture2D(terr,vU*.6).r;c=col*L*(.955+.07*g);
#endif
#ifdef MAT
 float g=texture2D(terr,vW.xz*2.9).r,g2=texture2D(terr,vW.zx*.8+.3).g;c=col*L*mix(.75,(.45+1.1*g)*(.8+.4*g2),1.-smoothstep(3.,9.,dist));
#endif
#ifdef ORN
 vec3 a=L3(texture2D(map,vU).rgb);float mx=max(a.r,max(a.g,a.b)),sa=(mx-min(a.r,min(a.g,a.b)))/(mx+1e-4),gd=smoothstep(.62,.82,sa)*step(a.b,a.g*.75);
 if(dot(vN,V)<0.&&vW.z<hallz)L*=1.;a=mix(vec3(dot(a,vec3(.33))),a,mix(.80,1.,gd));c=a*L*sh*mix(1.,.92,gd);if(gd>.02&&refl>.5){vec3 r=reflect(-V,N);float sp=pow(max(dot(N,normalize(ld+V)),0.),26.);c=mix(c,a*(L*.38*sh+box(r,3.6)*1.05*n3.b)+vec3(1.,.80,.42)*L*sp*1.5,gd);}
#endif
#ifdef LEAF
 float cav=.36+.74*smoothstep(.12,.95,n3.b);vec2 q_=vU*vec2(.9,2.1);float pt=texture2D(terr,q_*.23+.4).g*.5+.25;vec3 b=mix(vec3(.085,.042,.014),vec3(.50,.300,.122),smoothstep(.30,.97,n3.b)*(.70+.45*pt));vec3 r=reflect(-V,N),h_=normalize(ld+V);
 vec3 R=refl>.5?box(r,2.7+pt*.8):L*.8;c=b*cav*(L*(.10+.34*sh*sh)+R*.62)+b*L*pow(max(dot(N,h_),0.),30.)*1.1*cav;
#endif
#ifdef METAL
 float pt=texture2D(map,vec2(vW.x+vW.z,vW.y*.6)*.31).g*1.35-.12,p2=texture2D(map,vec2(vW.x-vW.z,vW.y*1.3)*.13+.3).g*1.35-.12;vec3 b=mix(vec3(.33,.19,.068),vec3(.62,.40,.17),.25+.75*pt*p2+.25*p2)*col;vec3 r=reflect(-V,N);vec3 R=refl>.5?box(r,1.7+pt*1.2):L*.8;c=b*(L*.26+R*(.74+.4*pow(1.-nv,4.)));
#endif
#ifdef PAINT
 float g0=floor(vC.a+.5),mt=floor(g0/32.),g=(g0-mt*32.)/31.;vec3 a=vC.rgb;
 if(mt>5.5&&mt<6.5){float pt=texture2D(map,vec2(vW.x+vW.z,vW.y*.6)*.31).g*1.35-.12,p2=texture2D(map,vec2(vW.x-vW.z,vW.y*1.3)*.13+.3).g*1.35-.12;vec3 b=mix(vec3(dot(a,vec3(.4,.5,.1))),a,.86)*(.72+.50*pt*p2+.22*p2),r=reflect(-V,N);vec3 R=refl>.5?box(r,.8+(1.-g)*4.):L*.8;c=b*(L*.30+R*(.85+.4*pow(1.-nv,4.)));}
 else{float t=texture2D(terr,vW.xz*.9+vW.y).r;if(mt>3.5&&mt<4.5)a*=.75+.5*t;c=a*L;if(refl>.5&&g>.25){float F=(.04+.90*pow(1.-nv,5.))*g;vec3 r=reflect(-V,N);c=mix(c,box(r,(1.-g)*5.+.3)+lamps(vW,r,.004+.03*(1.-g)),F);}}
#endif
#ifdef EMIS
 c=vC.rgb*vC.a/16.*eb;if(vC.a>30.)c*=.60+.40*smoothstep(.0,.75,nv);
#endif
#ifdef NUM
 float t_=texture2D(map,vU).g;if(t_<.36)discard;c=vec3(.30,.29,.285)*L*(.55+.8*texture2D(terr,vW.xz*2.9).r);
#endif
#ifdef GOLDC
 vec4 t=texture2D(map,vU);vec3 a=L3(t.rgb);float mx=max(a.r,max(a.g,a.b)),sa=(mx-a.b)/(mx+1e-4);if(sa<.5)discard;c=mix(vec3(dot(a,vec3(.4))),a,.62)*vec3(3.3,3.0,2.5);
#endif
#ifdef MOSAIC
 vec3 a=L3(texture2D(map,vU).rgb);float g=texture2D(terr,vU*vec2(9.,6.3)).r;vec3 r=reflect(-V,normalize(N+vec3(g-.5,texture2D(terr,vU*vec2(7.,5.)+.4).g-.5,0.)*.25));c=a*L*1.12;if(refl>.5)c=mix(c,box(r,1.5),.05+.3*pow(1.-nv,5.));
#endif
#ifdef FLOOR
 vec3 t=texture2D(terr,vW.xz/.27).rgb,t2=texture2D(terr,vW.zx/.23+.37).rgb;vec3 a;float ch=t.b;
 vec3 pale=mix(vec3(.30,.275,.205),mix(vec3(.21,.195,.15),vec3(.47,.45,.385),smoothstep(.10,.70,t.r))*mix(vec3(1.),vec3(1.06,.96,.78),t.g),ch);pale*=mix(1.,.22,ch*smoothstep(.93,.96,t2.g*.5+t.g*.5+.12*t.r)*step(.5,t.b));
 vec3 dark=mix(vec3(.088,.084,.079),mix(vec3(.052,.050,.049),vec3(.40,.385,.355),smoothstep(.36,.98,t.r)),ch);
 if(vW.z<hallz){pale*=vec3(.86,.90,.98);dark*=vec3(.90,.98,1.12);}vec3 yel=mix(vec3(.42,.255,.070),mix(vec3(.34,.19,.05),vec3(.66,.47,.20),t.r),ch);
 #ifdef CHK
 vec2 i=floor(vU);float od=mod(i.x+i.y,2.);vec2 f=abs(fract(vU+.5)-.5),fw=fwidth(vU)+1e-5;vec2 e2=clamp((f-.0)/fw+.0,0.,1.);float ed=min(f.x,f.y);
 vec2 s_=sin(vU*3.14159265);float pr=s_.x*s_.y;float bl=clamp(pr/(fwidth(pr)+1e-5)+.5,0.,1.);a=mix(dark,pale,bl);vec2 ln=clamp((vec2(.011)-f)/fw+.5,0.,1.)*min(vec2(1.),vec2(.022)/fw);a=mix(a,vec3(.36,.235,.12),max(ln.x,ln.y)*.85);
 #elif defined(YEL)
 a=yel;
 #else
 a=dark*1.05;
 #endif
 c=a*L*col;
 if(refl>.5){float F=.050+.95*pow(1.-nv,4.6);vec4 h_=mVP*vec4(vW,1.);vec2 s=h_.xy/h_.w*.5+.5;float fd=1.-smoothstep(2.,8.,dist);s+=(t.rg-.5)*vec2(.0015,.0030)*fd;float sp=.030,w=0.;vec3 R=vec3(0.);for(int k=0;k<3;k++){float f_=float(k)-1.,g=1.-.45*f_*f_;R+=g*min(textureLod(mir,vec2(s.x,s.y+f_*sp*.8),1.2+abs(f_)*1.2+1.1*smoothstep(6.,20.,dist)).rgb,vec3(10.));w+=g;}R/=w;c=mix(c,R,clamp(F*(.88+.2*t.r),0.,1.));}
#endif
#ifdef GLASS
 float F=.045+.95*pow(1.-nv,5.);vec3 r=reflect(-V,N);c=(refl>.5?box(r,.3)+lamps(vW,r,.003):vec3(0.))*F;al=F*.85+.02;
#endif
#ifdef STREET
 vec3 t_=L3(texture2D(map,vU).rgb);c=(t_*1.7+pow(t_,vec3(.7))*.22)*vec3(.74,.91,1.22);
#endif
 if(lin<.5){vec2 q=gl_FragCoord.xy/res-.5;float e_=ex;c=film(c*e_*(1.-.24*dot(q,q)));c=pow(c,vec3(.4545));c=mix(c,c*c*(3.-2.*c),.34);c+=(h1(gl_FragCoord.xy)-.5)*.006;}gl_FragColor=vec4(c,al);}`;
const HV=`attribute vec4 p;attribute vec3 c;varying vec2 u;varying vec3 k;void main(){u=position.xy;k=c;vec4 v=viewMatrix*vec4(p.xyz,1.);v.xyz*=1.-min(.45,p.w*.5)/max(length(v.xyz),.6);v.xy+=position.xy*p.w;gl_Position=projectionMatrix*v;}`,HF=`precision highp float;varying vec2 u;varying vec3 k;void main(){float r=length(u);if(r>1.)discard;float a=1.-r;gl_FragColor=vec4(k*a*a*a,1.);}`;
const M={marble:{s:'STONE',m:'marble',f:.055,r:.35},dark:{s:'STONE',m:'dark',f:.055,r:.5},desk:{s:'STONE',m:'marble',def:'DESK',f:.065,r:.25},mosaic:{s:'MOSAIC',m:'mosaic',atl:1},bronze:{s:'METAL'},leaf:{s:'LEAF',n:'doorn',atl:1,nk:1.25},orn:{s:'ORN',m:'orn',n:'ornn',atl:1,nk:1.15},cream:{s:'PLAIN',c:0xe0d2c0},plaster:{s:'PLAIN',c:0xf0ece4},mat:{s:'MAT',c:0x3a3536},paint:{s:'PAINT',cod:1},emis:{s:'EMIS',cod:1},goldc:{s:'GOLDC',m:'orn',atl:1},num:{s:'NUM',m:'orn',atl:1},chk:{s:'FLOOR',def:'CHK'},terd:{s:'FLOOR'},yel:{s:'FLOOR',def:'YEL'},street:{s:'STREET',m:'view',atl:1},glaze:{s:'GLASS',atl:1,tr:1}};
const NR={glaze:1,mat:1,dark:1};
export async function open(cv,o,say){const A=o.base,q=o.v||'';const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.autoClear=true;const say2=x=>say&&say(x);
 const gf={c:2305,i:false,f:0};{const gl=R.getContext(),o_=gl.frontFace.bind(gl);gl.frontFace=m=>{gf.c=m;o_(gf.i?m^1:m)};gf.f=i=>{gf.i=i;gl.frontFace(gf.c)}}
 let got_=0;const pull=async u=>{for(let i=0;;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status+' '+u);const b=await r.arrayBuffer();clearTimeout(t);say2({k:'p',v:.45*++got_/11});return b}catch(e){clearTimeout(t);if(i>1)throw e}}};
 const WR={marble:1,dark:1,terr:1},tex=async(n,f)=>{const b=new Blob([await pull(A+(f||'w57-'+n)+'.webp'+q)],{type:'image/webp'});const i=await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b));const t=new T.Texture(i);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=WR[n]?T.RepeatWrapping:T.ClampToEdgeWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(n==='orn'||n==='ornn'||n==='marble'?6:4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;t.onUpdate=()=>{t.onUpdate=null;i.close?.()};return t};
 const NM=['orn','ornn','doorn','marble','dark','terr','mosaic'];
 const[buf,lm,lm1,view,...tx]=await Promise.all([pull(A+'w57-hall.bin'+q).then(async b=>{const u=new Uint8Array(b);return u[0]===31&&u[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}),tex('lm0'),tex('lm1'),tex('view','chanin-view'),...NM.map(n=>tex(n))]);const TX={view};NM.forEach((n,i)=>TX[n]=tx[i]);for(const t of[lm,lm1]){t.generateMipmaps=false;t.minFilter=T.LinearFilter}
 const U8=new Uint8Array(buf),n=new Uint32Array(buf.slice(0,4))[0],H=JSON.parse(new TextDecoder().decode(U8.subarray(4,4+n)));let off=4+n;const s_=H.s,[xW,xE,xR,hW,hE,lW]=H.x,[zD,zB0,zB1,zA0,zA1,zL,zN,zS,zE]=H.z;
 const S=new T.Scene();S.background=new T.Color(0x0a0807);const cam=new T.PerspectiveCamera(70,1,.05,60),mir=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const v3=(x,y,z)=>new T.Vector3(x,y,z),EN=[[v3(0,1.9,(zB0+zB1)/2),v3(xW,0,zB1-.6),v3(xR,4.4,zD)],[v3(0,1.9,(zA0+zA1)/2),v3(xW,0,zL),v3(xR,4.4,zA0+.6)],[v3(0,2.1,(zL+zN)/2),v3(lW,0,zN),v3(xR,4.75,zL)],[v3((hW+hE)/2,1.6,zS-6),v3(hW,0,zE),v3(hE,2.9,zS)]].map(e=>({eC:{value:e[0]},eA:{value:e[1]},eB:{value:e[2]},env:{value:null}})),cubes=EN.map(()=>new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));
 const SUN=[v3(0,3.1,(zB0+zB1)/2),v3(0,3.1,(zB0+zB1)/2),v3(0,3.1,(zA0+zA1)/2),v3((.44-1.155)*s_,3.3,H.gl.length?(-(-4.05+53.2))*s_:0),v3(0,2.7,zS-5)].map(v=>({value:v}));
 const sh={plo:{value:v3(...H.lo)},psp:{value:v3(...H.sp)},KV:{value:H.kv},lin:{value:0},mir:{value:lm},res:{value:new T.Vector2()},ex:{value:1},terr:{value:TX.terr},dl:{value:H.dl},gl:{value:H.gl},cam:{value:v3(0,0,0)},mVP:{value:new T.Matrix4()},hallz:{value:zN},refl:{value:0}};
 const WPL=[['x',1,xW,zL,2.77],['x',-1,xE,zL,2.77],['x',-1,xR,zN,-.40],['x',-1,hE,zE,zN],['x',1,hW,zE,zN],['z',1,zE,hW,hE],['z',1,zN,lW,xR],['x',1,lW,zN,zL],['z',-1,zL,lW,xR],['z',-1,zS,hW,-3.33],['z',-1,-18.81,-3.33,hE]].map(([a,g,d,b0,b1],i)=>({rm:[[1],[1],[1,2],[3],[3],[3],[2],[2],[2],[3],[3]][i],n:v3(a==='x'?g:0,0,a==='z'?g:0),d:d*g,a,p:d,b0,b1})),
  WR3=[0,1,2].map(()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));Object.assign(sh,{wm0:{value:lm},wm1:{value:lm},wm2:{value:lm},wp:{value:[0,1,2].map(()=>new T.Vector4(0,0,0,99))},wv:{value:[0,1,2].map(()=>new T.Matrix4())},dbg:{value:0},eb:{value:1}});
 const meshes=[],ms=[],geos=[],root=new T.Group();S.add(root);
 const mat=(k,lv,zi)=>{const d=M[k],df={[d.s]:1,NDL:H.dl.length/3,NGL:H.gl.length/5,F0_:(d.f||.05).toFixed(3),NK:(d.nk||1).toFixed(2)};if(d.atl)df.ATL=1;if(d.cod)df.COD=1;if(d.def)df[d.def]=1;const e=EN[[0,0,1,2,3][zi]];
  const m=new T.ShaderMaterial({defines:df,vertexShader:VS,fragmentShader:FS,side:d.tr?T.DoubleSide:T.FrontSide,transparent:!!d.tr,depthWrite:!d.tr,blending:d.tr?T.CustomBlending:T.NormalBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...sh,...e,sun:SUN[zi],lmap:{value:lv?lm1:lm},K:{value:H.k[lv]},map:{value:TX[d.m]||TX.marble},nmap:{value:TX[d.n]||TX.ornn},col:{value:new T.Color().setHex(d.c??0xffffff,T.SRGBColorSpace)},rough:{value:d.r??.4}}});m.userData={k,fl:d.s==='FLOOR'};ms.push(m);return m};
 for(const c of'LB'){const h=H.c[c],nv=h.nv,a=new Uint16Array(nv*8);for(let i=0;i<8;i++){let p=0;const lo=U8.subarray(off,off+nv),hi=U8.subarray(off+nv,off+2*nv);off+=2*nv;for(let j=0;j<nv;j++){p=(p+lo[j]+(hi[j]<<8))&65535;a[j*8+i]=p}}
  const nt=h.nt,b0=U8.subarray(off,off+nt),b1=U8.subarray(off+nt,off+2*nt),b2=U8.subarray(off+2*nt,off+3*nt);off+=3*nt;const ix=nv<65536?new Uint16Array(nt):new Uint32Array(nt);let p=0;for(let j=0;j<nt;j++){const z=b0[j]|b1[j]<<8|b2[j]<<16;p+=(z>>>1)^-(z&1);ix[j]=p}
  const ib=new T.InterleavedBuffer(a,8),I=new T.BufferAttribute(ix,1),q0=new T.InterleavedBufferAttribute(ib,4,0,false),q1=new T.InterleavedBufferAttribute(ib,4,4,false);h.p.forEach(([b,gs])=>{const g=new T.BufferGeometry();g.setAttribute('q0',q0);g.setAttribute('q1',q1);g.setAttribute('position',q0);g.setIndex(I);g.boundingSphere=new T.Sphere(v3(b[0],b[1],b[2]),b[3]);const mm=gs.map(([k,s,l],i)=>{g.addGroup(s,l,i);return mat(k,c==='B'?1:0,b[4])});const me=new T.Mesh(g,mm);me.userData.z=b[4];root.add(me);meshes.push(me);geos.push(g)})}
 // light spreading in the air round each lamp
 const HL=[];for(let i=0;i<H.gl.length;i+=5){const r=H.gl[i+3]/s_;HL.push([H.gl[i],H.gl[i+1],H.gl[i+2],.18+r*1.1,.30,.27,.22])}for(let i=0;i<H.dl.length;i+=3)HL.push([H.dl[i],H.dl[i+1]-.02,H.dl[i+2],.26,.42,.42,.46]);HL.push([(.44-1.155)*s_,3.3,-49.15*s_,.9,.34,.24,.12]);
 const hg=new T.InstancedBufferGeometry();{const p=new T.PlaneGeometry(2,2);hg.setIndex(p.index);hg.setAttribute('position',p.attributes.position)}hg.instanceCount=HL.length;hg.setAttribute('p',new T.InstancedBufferAttribute(new Float32Array(HL.flatMap(h=>h.slice(0,4))),4));hg.setAttribute('c',new T.InstancedBufferAttribute(new Float32Array(HL.flatMap(h=>h.slice(4))),3));const hm=new T.ShaderMaterial({vertexShader:HV,fragmentShader:HF,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),halo=new T.Mesh(hg,hm);halo.frustumCulled=false;halo.renderOrder=9;halo.visible=false;S.add(halo);
 {const seen=new Set(),Q=[];S.traverse(o=>{if(o.isMesh)for(const m of[].concat(o.material)){const id=JSON.stringify(m.defines||0);if(!seen.has(id)){seen.add(id);Q.push([o,m])}}});const all=Q.length;let done=0;const okp=m=>{const p=R.properties.get(m).currentProgram;return !p||p.isReady()};const lane=async()=>{for(let j;j=Q.shift();){const[o,m]=j,k=o.isInstancedMesh||o===halo?o:new T.Mesh(o.geometry,m);try{R.compile(k,cam,S)}catch(e){}for(let i=0;i<3000&&!okp(m);i++)await new Promise(f=>setTimeout(f,12));done++;say2({k:'p',v:.45+.47*done/all});await new Promise(f=>setTimeout(f,0))}};await Promise.all([lane(),lane(),lane()])}
 EN.forEach((e,i)=>{const cc=new T.CubeCamera(.05,60,cubes[i]);cc.position.copy(e.eC.value);cc.updateMatrixWorld(true);sh.cam.value.copy(cc.position);sh.lin.value=1;for(const x of EN)x.env.value=cubes[(i+1)%4].texture;for(const m of ms)if((m.userData.k==='emis'&&i<3)||m.userData.k==='glaze')m.visible=false;cc.update(R,S);for(const m of ms)m.visible=true});EN.forEach((e,i)=>e.env.value=cubes[i].texture);sh.lin.value=0;
 const PI=Math.PI,AT={'42':[0,zD-1.0,PI,.05],door:[0,zD-1.0,PI,.05],room:[(1-1.155)*s_,zL-.6,PI,.12],lifts:[(-1.2-1.155)*s_,zS-1.1,PI+.62,.04]},P={x:0,z:0,y:0,h:1.65,yaw:0,pit:0,vx:0,vz:0,ty:0,tp:0};
 const put=a=>{[P.x,P.z,P.yaw,P.pit]=a;P.eye=a[4]??null;P.ty=P.yaw;P.tp=P.pit;P.rol=a[5]||0;P.sh=a[6]||0;P.vx=P.vz=0};put(o.at&&o.at.length?o.at:AT[o.at]||AT.door);
 let was='',idle=0,jx=0,jy=0,beat=0,W=0,HH=0,live=true,l=0,qk=o.q||1,slow=0,cnt=0,exv=0;
 const size=(w,h)=>{W=w;HH=h;const x=Math.max(2,Math.round(w*qk)),y=Math.max(2,Math.round(h*qk));R.setSize(x,y,false);cam.aspect=w/h;cam.fov=o.fov||(w<h?76:62);cam.updateProjectionMatrix();mir.setSize(Math.max(64,x*.42|0),Math.max(64,y*.42|0));for(const w of WR3)w.setSize(Math.max(64,x*.6|0),Math.max(64,y*.6|0));sh.res.value.set(x,y)};size(o.w,o.h);
 const RD=.24,push=()=>{for(let k=0;k<3;k++)for(const[a,b,c,d]of H.col){const ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((P.x-a)*ex+(P.z-b)*ez)/(ex*ex+ez*ez+1e-9))),dx=P.x-a-ex*t,dz=P.z-b-ez*t,r=Math.hypot(dx,dz);if(r<RD&&r>1e-5){P.x+=dx/r*(RD-r);P.z+=dz/r*(RD-r)}}};
 const mw=new T.PerspectiveCamera(),RF=new T.Matrix4(),q4=new T.Vector4(),q3=new T.Vector3(),c4=new T.Vector4(),pv=new T.Matrix4();mw.matrixAutoUpdate=false;mw.matrixWorldAutoUpdate=false;
 // the walls in view, each with the piece of the screen it covers
 const inView=()=>{pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);const L=[];for(const w of WPL){const e=w.n.dot(cam.position)-w.d;if(e<.03||e>9)continue;let x0=9,x1=-9,y0=9,y1=-9,n=0;const pt=[];for(let i=0;i<=24;i++)for(const y of[-.05,1.5,3,4.8]){const b=w.b0+(w.b1-w.b0)*i/24;q4.set(w.a==='x'?w.p:b,y,w.a==='x'?b:w.p,1).applyMatrix4(pv);if(q4.w<=.05){pt.push(null);continue}const X=q4.x/q4.w,Y=q4.y/q4.w;pt.push([X,Y]);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y);if(Math.abs(X)<1.1&&Math.abs(Y)<1.1)n++}for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){/* looks straight at it, however near it stands */const v=q3.set(i/3.02,j/2.02,.5).applyMatrix4(cam.projectionMatrixInverse).transformDirection(cam.matrixWorld),c=-v.dot(w.n);if(c<.001)continue;const t=e/c,X=cam.position.x+v.x*t,Z=cam.position.z+v.z*t,Y=cam.position.y+v.y*t;if(Y<-4.3||Y>8.4)continue;let k;if(w.A){const dx=w.B[0]-w.A[0],dz=w.B[1]-w.A[1];k=((X-w.A[0])*dx+(Z-w.A[1])*dz)/(dx*dx+dz*dz)}else k=((w.a==='x'?Z:X)-w.b0)/(w.b1-w.b0);if(k>=0&&k<=1){n+=6;x0=Math.min(x0,i/3-.34);x1=Math.max(x1,i/3+.34);y0=Math.min(y0,j/2-.51);y1=Math.max(y1,j/2+.51)}}if(!n||x0>1||x1<-1||y0>1||y1<-1)continue;if(pt.includes(null)){const s=w.n.clone().applyMatrix4(cam.matrixWorldInverse).setLength(1);/* it runs past the eye */x0=Math.min(x0,q4.w<=.05&&0?0:(s.x>0?-1:x0));x1=Math.max(x1,s.x<0?1:x1);y0=-1;y1=1}L.push([n*(w.rm.includes(cam.position.z>zL?1:cam.position.z>zN?2:3)?5:1),w,[x0,y0,x1,y1]])}return L.sort((a,b)=>b[0]-a[0]).slice(0,3)};
 let wk='';const walls=()=>{const L=inView(),key=L.map(l=>WPL.indexOf(l[1])).join(),one=(sh.eb.value=3.4)&&key===wk&&slow>.019&&!o.still&&idle<1;wk=key;sh.lin.value=1;sh.refl.value=0;for(const m of ms)if(m.userData.k==='glaze')m.visible=false;gf.f(true);for(let i=0;i<3;i++){const p=sh.wp.value[i];if(!L[i]){p.set(0,0,0,99);continue}if(one&&i!==cnt%L.length)continue;const[,w,b]=L[i],{n,d}=w;p.set(n.x,n.y,n.z,d);
   RF.set(1-2*n.x*n.x,0,-2*n.x*n.z,2*d*n.x, 0,1,0,0, -2*n.x*n.z,0,1-2*n.z*n.z,2*d*n.z, 0,0,0,1);mw.matrixWorld.multiplyMatrices(RF,cam.matrixWorld);mw.matrix.copy(mw.matrixWorld);mw.matrixWorldInverse.copy(mw.matrixWorld).invert();mw.projectionMatrix.copy(cam.projectionMatrix);sh.wv.value[i].multiplyMatrices(mw.projectionMatrix,mw.matrixWorldInverse);
   // nothing behind the wall may stand in the way: the near plane is laid onto the wall itself
   {const N=n.clone().transformDirection(mw.matrixWorldInverse),P0=n.clone().multiplyScalar(d-.004).applyMatrix4(mw.matrixWorldInverse),E=mw.projectionMatrix.elements;c4.set(N.x,N.y,N.z,-P0.dot(N));q4.set((Math.sign(c4.x)+E[8])/E[0],(Math.sign(c4.y)+E[9])/E[5],-1,(1+E[10])/E[14]);c4.multiplyScalar(2/c4.dot(q4));E[2]=c4.x;E[6]=c4.y;E[10]=c4.z+1;E[14]=c4.w;mw.projectionMatrixInverse.copy(mw.projectionMatrix).invert()}
   sh.cam.value.setFromMatrixPosition(mw.matrixWorld);const t=WR3[i],cl=v=>Math.max(0,Math.min(1,v*.5+.5)),X0=Math.floor(cl(b[0]-.06)*t.width),Y0=Math.floor(cl(b[1]-.06)*t.height);t.scissorTest=true;t.scissor.set(X0,Y0,Math.max(1,Math.ceil(cl(b[2]+.06)*t.width)-X0),Math.max(1,Math.ceil(cl(b[3]+.06)*t.height)-Y0));sh['wm'+i].value=lm;R.setRenderTarget(t);R.clear();R.render(S,mw)}
  gf.f(false);for(const m of ms)m.visible=true;for(let i=0;i<3;i++)sh['wm'+i].value=WR3[i].texture;sh.eb.value=1};
 const m2=new T.PerspectiveCamera();let my=0,mp=0,mf=0,mx=9e9,mz=0;
 // the eye settles to each room: the lift hall is the brighter one
 const want=()=>{const t=Math.max(0,Math.min(1,(zL-P.z+.6)/(zL-zS+1.4)));return EXA+(EXB-EXA)*t},EXA=o.exa||.52,EXB=o.exb||.36;
 const draw=()=>{const y=P.eye??P.y+P.h;exv=o.still||!exv?want():exv+(want()-exv)*.06;sh.ex.value=(o.ex||1)*exv;const z=P.z;for(const m of meshes){const i=m.userData.z;m.renderOrder=Math.round(Math.max(0,m.geometry.boundingSphere.center.distanceTo(sh.cam.value)-m.geometry.boundingSphere.radius*.8)*4)}halo.renderOrder=9999;
  cam.position.set(P.x,y,P.z);cam.rotation.order='YXZ';cam.rotation.set(P.pit,P.yaw+PI,P.rol||0);if(P.sh){cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=2*P.sh;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}cam.updateMatrixWorld();
  m2.position.set(P.x,-y,P.z);m2.rotation.order='YXZ';m2.rotation.set(-P.pit,P.yaw+PI,-(P.rol||0));m2.updateMatrixWorld();m2.matrixWorldInverse.copy(m2.matrixWorld).invert();m2.projectionMatrix.copy(cam.projectionMatrix);m2.projectionMatrix.elements[5]*=-1;m2.projectionMatrixInverse.copy(m2.projectionMatrix).invert();
  sh.mir.value=lm;sh.lin.value=1;sh.refl.value=0;sh.cam.value.copy(m2.position);if((P.pit-cam.fov*.00873<.03||P.sh)&&(o.still||mf++%2===0||Math.hypot(P.x-mx,P.z-mz)>.2||Math.abs(P.yaw-my)+Math.abs(P.pit-mp)>.02)){my=P.yaw;mp=P.pit;mx=P.x;mz=P.z;sh.mVP.value.multiplyMatrices(m2.projectionMatrix,m2.matrixWorldInverse);for(const m of ms)if(m.userData.fl||NR[m.userData.k])m.visible=false;gf.f(true);{const f=Math.max(.06,Math.min(1,.5-.5*Math.tan(P.pit)/Math.tan(cam.fov*.008727)+.07+Math.abs(P.rol||0)+Math.abs(P.sh||0)*.5));mir.scissorTest=true;mir.scissor.set(0,0,mir.width,Math.ceil(mir.height*f))}R.setRenderTarget(mir);R.clear();R.render(S,m2);gf.f(false);for(const m of ms)m.visible=true}
  sh.mir.value=mir.texture;for(let i=0;i<3;i++)sh['wm'+i].value=lm;walls();sh.lin.value=0;sh.refl.value=1;sh.cam.value.copy(cam.position);R.setRenderTarget(null);halo.visible=true;R.render(S,cam);halo.visible=false};
 const step=dt=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=2.3,tx=(s*-jy-c*jx)*sp,tz=(c*-jy+s*jx)*sp,k=1-Math.exp(-dt*7);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;P.x+=P.vx*dt;P.z+=P.vz*dt;push();const e=1-Math.exp(-dt*16);P.yaw+=(P.ty-P.yaw)*e;P.pit+=(P.tp-P.pit)*e};
 const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const tick=t=>{if(!live)return;const rd=(t-l)/1000,dt=Math.min(.05,Math.max(0,rd));l=t;if(t-beat>450)jx=jy=0;P.eye=null;step(dt);if(rd>0&&rd<.4){slow=slow*.94+rd*.06;if(slow>.024&&qk>.55&&cnt>60&&cnt%60===0){qk*=.85;size(W,HH)}}cnt++;const k_=P.x.toFixed(4)+P.z.toFixed(4)+P.yaw.toFixed(4)+P.pit.toFixed(4)+W+HH+qk+Math.abs(exv-want()).toFixed(2);if(k_!==was){was=k_;idle=0}else idle++;if(idle<4||cnt<30)draw();raf(tick)};
 say2({k:'p',v:.95});await new Promise(f=>setTimeout(f,0));draw();say2('ready');if(!o.still){l=performance.now();raf(tick)}
 return m=>{if(m.k==='j'){jx=m.x;jy=m.y;beat=performance.now()}else if(m.k==='l'){P.ty-=m.x;P.tp=Math.max(-1.2,Math.min(1.35,P.tp-m.y))}else if(m.k==='size')size(m.w,m.h);else if(m.k==='dbg'){sh.dbg.value=m.v}else if(m.k==='at'){put(m.id!=null?AT[m.id]||AT.door:m.at);if(m.fov!==undefined||m.w){o.fov=m.fov;size(m.w||W,m.h||HH)}if(o.still)draw()}else if(m.k==='walk'){for(let i=0;i<(m.n||60);i++){jx=m.x||0;jy=m.y??-1;step(1/60)}jx=jy=0;if(o.still&&m.draw)draw();return{x:P.x,z:P.z,yaw:P.yaw}}else if(m.k==='end'){live=false;geos.forEach(g=>g.dispose());for(const x of[...tx,view,lm,lm1,...cubes,mir,...WR3,hg,hm,...ms])x.dispose();R.dispose();R.forceContextLoss?.()}}}
if(typeof document==='undefined'){let f=null,w=[];self.onmessage=async e=>{const m=e.data;if(m.cv){try{f=await open(m.cv,m,x=>postMessage(x));for(const q of w)f(q)}catch(x){postMessage('bad '+x)}}else f?f(m):w.push(m)}}
