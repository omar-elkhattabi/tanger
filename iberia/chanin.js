// the Chanin Building, 122 East 42nd Street: the hall, the stair, the arcade below with its shops. Runs in its own worker, so it stays smooth.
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
vL=q1.zw/vec2(32767.,65535.);vP=vec4(0.);if(q1.z>=32768.){float a_=q1.z-32768.,r_=floor(a_/16.),b_=(a_-r_*16.)*65536.+q1.w,g_=floor(b_/1024.);vP=vec4(vec3(r_,g_,b_-g_*1024.)/1023.,1.);vP.rgb=pow(vP.rgb,vec3(2.2))*KV;}gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform sampler2D map,lmap,mir,terr;uniform samplerCube env;uniform vec3 cam,col,col2,eC,eA,eB;uniform float K,lin,refl,f0,rough,tex,own,time;uniform vec2 res;uniform float ch[6],bm[5];
#define BY -4.2
vec3 box(vec3 r,float l){vec3 q=max((eA-vW)/r,(eB-vW)/r);float t=min(q.x,min(q.y,q.z));return min(textureLod(env,t>0.?vW+r*t-eC:r,l).rgb,vec3(9.));}
float slab(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*smoothstep(b+w,b-w,x);}
// the hanging lamps and the amber brackets as a polished wall gives them back
vec3 lamps(vec3 p,vec3 r,float ro){vec3 s=vec3(0.);float l=max(length(r.xz),1e-3);vec2 d=r.xz/l;
 if(p.y>-.1){for(int i=0;i<6;i++){vec2 o=vec2(0.,ch[i])-p.xz;float t=dot(o,d);if(t<.2)continue;float e=abs(o.x*d.y-o.y*d.x),y=p.y+r.y/l*t,w=ro*t+.012;if(e>.5+w||y<3.3||y>6.4)continue;float a=smoothstep(.36+w,.36-w,e)*slab(y,4.12,5.44,w)*(.55+.45*smoothstep(.02,.05,abs(fract(e/.18)-.5)*.18))*.45+smoothstep(.22+w,.22-w,e)*slab(y,3.75,5.85,w)*.36;s+=vec3(1.,.90,.74)*a*5.;}
  for(int i=0;i<5;i++){vec2 o=vec2(r.x>0.?2.62:-2.62,bm[i])-p.xz;float t=dot(o,d);if(t<.3)continue;float e=abs(o.x*d.y-o.y*d.x),y=p.y+r.y/l*t,w=ro*t+.012;if(e>.3+w||y<5.6||y>6.4)continue;s+=vec3(1.,.55,.16)*smoothstep(.22+w,.22-w,e)*slab(y,5.72,6.22,w)*(.35+.65*smoothstep(.0,.03,abs(fract((y-5.72)/.135)-.88)*.135-.012))*2.6;}
 }else{float t=(-6.6-p.z)/(abs(r.z)<1e-3?1e-3:r.z);if(t>.1&&p.x>-1.7){vec3 h=p+r*t;float w=ro*t+.012,y=slab(h.y,BY+2.57,BY+2.86,w);if(y>0.)for(int i=0;i<4;i++){float g=i==0?1.35:i==1?6.75:i==2?11.9:16.3,x=h.x-g;if(abs(x)<.95)s+=vec3(1.,.78,.44)*y*smoothstep(.075+w,.075-w,abs(fract(x/.46)-.5)*.46)*6.;}}
  t=(-7.05-p.z)/(abs(r.z)<1e-3?1e-3:r.z);if(t>.1){vec3 h=p+r*t;float w=ro*t+.012,x=h.x+4.35;if(abs(x)<1.65)s+=vec3(1.,.78,.44)*slab(h.y,BY+2.30,BY+2.61,w)*smoothstep(.075+w,.075-w,abs(fract(x/.8)-.5)*.8)*6.;}}
 return s;}
vec3 film(vec3 c){c=max(c,0.);return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 N=normalize(vN),V=cam-vW;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 L=vP.a>.5?vP.rgb:pow(texture2D(lmap,vL).rgb,vec3(2.2))*K,c=vec3(0.);float al=1.,nv=clamp(dot(N,V),0.,1.),fr=pow(1.-nv,5.);
#ifdef STONE
 vec3 a=col;if(tex>.5){vec3 m=pow(texture2D(map,vU).rgb,vec3(2.2));a=tex>1.5?mix(col,col2,smoothstep(.30,.62,m.g)):m*col;}
 if(own>.5&&own<1.5){vec3 t=texture2D(terr,vU).rgb;a*=.62+.95*t.r*mix(vec3(.92,.96,1.05),vec3(1.12,.98,.86),t.g);}
 if(own>1.5&&own<2.5){vec3 t=texture2D(terr,vU*2.3).rgb,u=texture2D(terr,vU*.31+.4).rgb;a=mix(a,col2,smoothstep(.60,.95,t.r)*step(.5,u.g)*.7);}
 c=a*L;if(refl>.5&&f0>0.){vec3 r=reflect(-V,N);float F=f0+(1.-f0)*fr;vec3 R=box(r,rough*8.)+lamps(vW,r,rough*.12);c=mix(c,R,F);}
#endif
#ifdef FLOOR
 vec2 u=vU;if(own<.5)u=vec2(abs(vU.x)/2.85,vU.y);vec3 a=pow(texture2D(map,u).rgb,vec3(2.2));vec2 q=vW.xz/.55;vec3 t=texture2D(terr,q).rgb;float fd=1.-smoothstep(3.,11.,dist),lt=smoothstep(.30,.55,a.r);vec3 k=.50+1.15*t.r*mix(vec3(.90,.97,1.06),vec3(1.14,.98,.84),t.g);k=mix(vec3(1.02),k,fd*mix(1.,.42,lt));a*=k*(1.+.10*(texture2D(terr,q*.07).b-.5));c=a*L*col;
 if(refl>.5){float F=.055+.945*pow(1.-nv,4.4);vec3 R=vec3(0.);
  if(own<8.){vec2 s=gl_FragCoord.xy/res;s+=(t.rb-.4)*vec2(.0016,.0030)*fd;float sp=mix(.010,.040,nv),w=0.;for(int i=0;i<7;i++){float f=(float(i)-3.)/3.,g=1.-.55*f*f;R+=g*min(textureLod(mir,vec2(s.x,s.y+f*sp),1.+abs(f)*1.2).rgb,vec3(10.));w+=g;}R/=w;}
  c=mix(c,R,clamp(F*(.86+.3*t.r),0.,1.));}
#endif
#if defined(METAL)||defined(RELIEF)
 vec3 b=col;float cav=1.,hole=0.;
 #ifdef RELIEF
 vec4 s=texture2D(map,vU);vec3 n=vec3((s.rg*2.-1.)*own,0.);n.z=sqrt(max(.05,1.-dot(n.xy,n.xy)));vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 Tn=normalize(cross(dy,N)*ux.x+cross(N,dx)*uy.x),Bn=normalize(cross(dy,N)*ux.y+cross(N,dx)*uy.y);float sg=dot(cross(dx,dy),N)<0.?-1.:1.;N=normalize(Tn*n.x*sg+Bn*n.y*sg+N*n.z);hole=smoothstep(.16,.07,s.b);cav=.28+.86*smoothstep(.10,.85,s.b);
 #endif
 vec3 lp=vW.y>-.1&&abs(vW.x)<3.2?vec3(0.,vW.y>3.?5.2:3.6,vW.z+.6):vW.y>-.1?vec3(vW.x+.4,3.4,18.8):vec3(vW.x+.5,BY+2.7,-6.6);
 #ifdef RELIEF
 if(vW.y>.25&&vW.y<1.8&&rough<.29)lp=vec3(vW.x*.86,.10,vW.z);
 #endif
 vec3 ld=normalize(lp-vW),h=normalize(ld+V);float nl=clamp(dot(N,ld),0.,1.);c=b*L*(.26+.74*nl)*own2_*cav;
 if(refl>.5){vec3 r=reflect(-V,N);vec3 R=box(r,2.+rough*6.);c+=b*cav*(R*(.62+.38*fr)*mir2_+L*pow(clamp(dot(N,h),0.,1.),mix(60.,9.,rough))*1.7);}
 c*=1.-hole;
 #ifdef RELIEF
 if(tex>.5&&hole>.5)discard;
 #endif
#endif
#ifdef PAINT
 float g=vC.a/255.;vec3 a=vC.rgb;vec3 l=L;c=a*l;if(refl>.5&&g>.12){float F=(.04+.96*fr)*g;vec3 r=reflect(-V,N);c=c*(1.-F*.5)+(box(r,(1.-g)*7.+.6)*.8+l*pow(clamp(dot(N,normalize(V+vec3(.1,.9,.3))),0.,1.),20.+g*180.)*(1.2+5.*g))*F;}
#endif
#ifdef EMIS
 c=vC.rgb*vC.a/16.*(.62+.38*nv);c=mix(c,vec3(dot(c,vec3(.33)))*1.1,smoothstep(.35,1.,nv)*own);
#endif
#ifdef SIGN
 vec4 s=texture2D(map,vU);if(tex>.5&&s.a<.5)discard;vec3 a=pow(s.rgb,vec3(2.2));c=a*L+a*col;
 if(tex>.5){float y=vW.y-BY;c=a*(L*.55+vec3(1.,.92,.78)*mix(.10,.75,smoothstep(1.25,2.2,y)));}
 #ifdef CASE
 c=vec3(.80,.90,1.)*(.62+.25*smoothstep(.9,3.,vW.y));
 #endif
#endif
#ifdef GLASS
 if(tex>.5){vec4 s=texture2D(map,vU);al=s.a;c=pow(s.rgb,vec3(2.2))*(L+vec3(.12))*al;}else{float F=.045+.955*fr;vec3 r=reflect(-V,N);c=refl>.5?(box(r,.6)+lamps(vW,r,.004))*F:vec3(0.);al=F*.8;}
#endif
#ifdef STREET
 float x=abs(vW.x)>16.?vW.z:vW.x,y=vW.y,b=h1(vec2(floor(x*3.1),2.)),d=h1(vec2(floor(x*6.3),5.));c=mix(vec3(.34,.36,.38),vec3(.86,.98,1.12),smoothstep(.7,2.,y));c*=.5+.6*b;c=mix(c,vec3(.95,.62,.10),step(.86,d)*slab(y,.45,1.15,.12)*.8);c=mix(c,vec3(.10,.12,.14),step(d,.3)*slab(y,.2,1.5,.2)*.7);c*=1.1;
#endif
 if(lin<.5&&K<0.)c=film(c);gl_FragColor=vec4(c,al);}`;
const PF=`precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float ex;
vec3 film(vec3 c){c=max(c,0.);return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
vec3 hi(float l,float r){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*r*px;s+=min(textureLod(t,u+o,l).rgb,vec3(8.));}return s*.25;}
void main(){vec3 c=textureLod(t,u,0.).rgb;vec3 b=hi(3.,6.)*.42+hi(4.6,18.)*.34+hi(6.2,60.)*.24;c+=max(b-.35,0.)*vec3(1.,.88,.68)*.09;vec2 q=u-.5;c*=ex*(1.-.26*dot(q,q));c=film(c);c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.006;gl_FragColor=vec4(c,1.);}`;
// kind, sheet, and how it takes the light
const M={marble:{s:'STONE',m:'marble',f0:.05,rough:.10},rosso:{s:'STONE',m:'rosso',f0:.05,rough:.12},dado:{s:'STONE',m:'dado',f0:.05,rough:.10},black:{s:'STONE',c:0x15161a,c2:0x3c4440,own:2,f0:.05,rough:.10},blackm:{s:'STONE',m:'marble',tex:2,c:0x1c2826,c2:0x0c0f10,f0:.05,rough:.08},plaster:{s:'STONE',c:0xe2dccd},step:{s:'STONE',c:0x8a7e70,own:1,f0:.03,rough:.5},tilew:{s:'STONE',m:'tile',c:0xf0eee0,f0:.05,rough:.25},tiler:{s:'STONE',m:'tile',c:0x9a5638,f0:.04,rough:.4},tilec:{s:'STONE',m:'tile',c:0xf6f6f2},tileg:{s:'STONE',m:'tile',c:0xe2e0d8,f0:.04,rough:.35},tileb:{s:'STONE',m:'tile',c:0x40444a,f0:.04,rough:.4},mat:{s:'STONE',c:0x54392c,own:1},
 floorl:{s:'FLOOR',m:'fl_l',own:0,lv:0},floorp:{s:'FLOOR',m:'fl_p',own:1,lv:0},floora:{s:'FLOOR',m:'fl_a',own:2,lv:1},floorh:{s:'FLOOR',m:'fl_h',own:3,lv:1},
 bronze:{s:'METAL',c:0xc99a4c,rough:.42},iron:{s:'METAL',c:0x2c2620,rough:.35},gilt:{s:'METAL',c:0xc79c55,rough:.6},gilt2:{s:'METAL',c:0xd8ac52,rough:.55,d:1.5,g:.7},gold:{s:'METAL',c:0xc2a676,rough:.7,d:1.5,g:.55},mirror:{s:'METAL',c:0xf0f0f0,rough:-.3,d:0,g:1.5},
 brz:{s:'RELIEF',m:'bronze',atl:1,c:0xc9a058,rough:.45,own:1},brzg:{s:'RELIEF',m:'bronze',atl:1,c:0xd6a84e,rough:.28,own:1.1},brzd:{s:'RELIEF',m:'bronze',atl:1,c:0x5e4526,rough:.5,own:1,d:.8,g:.5},brzs:{s:'RELIEF',m:'bronze',atl:1,c:0x9a7434,rough:.4,own:1,tex:1,two:1},
 paint:{s:'PAINT',cod:1},emis:{s:'EMIS',cod:1,own:.25},sign:{s:'SIGN',m:'signs',atl:1,e:0},signe:{s:'SIGN',m:'signs',atl:1,e:1.5},signb:{s:'SIGN',m:'signs',atl:1,e:.35,two:1},sign2:{s:'SIGN',m:'signs',atl:1,tex:1,two:1},case:{s:'SIGN',m:'signs',atl:1,def:'CASE'},glass:{s:'GLASS',m:'signs',atl:1,tex:1,tr:1,two:1},glaze:{s:'GLASS',atl:1,tr:1,two:1},street:{s:'STREET',atl:1}};
const B=-4.2;
export async function open(cv,o,say){const A=o.base,q=o.v||'';const R=new T.WebGLRenderer({canvas:cv,antialias:!!o.plain,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.autoClear=true;const say2=x=>say&&say(x);
 const tex=async(n,rep)=>{const b=await(await fetch(A+'chanin-'+n+'.webp'+q)).blob(),i=await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b)),t=new T.Texture(i);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t};
 const NM=['marble','rosso','dado','terr','tile','fl_l','fl_a','fl_p','fl_h','bronze','signs'];
 const[buf,lm,...tx]=await Promise.all([fetch(A+'chanin-hall.bin'+q).then(async r=>{const b=await r.arrayBuffer(),u=new Uint8Array(b);return u[0]===31&&u[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}),tex('lm'),...NM.map((n,i)=>tex(n,i<9))]);const TX={};NM.forEach((n,i)=>TX[n]=tx[i]);lm.generateMipmaps=false;lm.minFilter=T.LinearFilter;
 const U8=new Uint8Array(buf),n=new Uint32Array(buf.slice(0,4))[0],H=JSON.parse(new TextDecoder().decode(U8.subarray(4,4+n)));let off=4+n;
 const S=new T.Scene();S.background=new T.Color(0x060403);const cam=new T.PerspectiveCamera(70,1,.05,70),mir=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),cubes=[0,1].map(()=>new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));
 const sh={plo:{value:new T.Vector3(...H.lo)},psp:{value:new T.Vector3(...H.sp)},lmap:{value:lm},K:{value:H.k},KV:{value:H.kv},cam:{value:new T.Vector3()},lin:{value:0},mir:{value:lm},res:{value:new T.Vector2()},terr:{value:TX.terr},ch:{value:H.ch},bm:{value:H.bm}},refl=[{value:0},{value:0}];
 const EN=[{eC:new T.Vector3(0,3.2,19.5),eA:new T.Vector3(-2.9,0,-5.4),eB:new T.Vector3(2.9,7,45.6)},{eC:new T.Vector3(5.2,B+1.7,-6.6),eA:new T.Vector3(-7.6,B,-9.2),eB:new T.Vector3(18,B+3.3,-2.7)}].map(e=>({eC:{value:e.eC},eA:{value:e.eA},eB:{value:e.eB},env:{value:null}}));
 const cells={},ms=[],geos=[];
 const mat=(k,lv)=>{const d=M[k],df={[d.s]:1};if(d.atl)df.ATL=1;if(d.cod)df.COD=1;if(d.def)df[d.def]=1;if(d.s==='METAL'||d.s==='RELIEF'){df.own2_=(d.d??1).toFixed(2);df.mir2_=(d.g??1).toFixed(2)}
  const m=new T.ShaderMaterial({defines:df,vertexShader:VS,fragmentShader:FS,side:d.two?T.DoubleSide:T.FrontSide,transparent:!!d.tr,depthWrite:!d.tr,blending:d.tr?T.CustomBlending:T.NormalBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...sh,...EN[lv],refl:d.s==='FLOOR'?refl[lv]:refl[0].all??=({value:0}),map:{value:TX[d.m]||TX.marble},col:{value:d.s==='SIGN'?new T.Color(d.e||0,d.e||0,d.e||0):new T.Color().setHex(d.c??0xffffff,T.SRGBColorSpace)},col2:{value:new T.Color().setHex(d.c2??0xffffff,T.SRGBColorSpace)},tex:{value:d.tex??(d.m?1:0)},own:{value:d.own??0},f0:{value:d.f0||0},rough:{value:d.rough??.4}}});if(d.s==='RELIEF'||d.s==='SIGN'||d.s==='GLASS')m.uniforms.tex.value=d.tex||0;m.userData={k,s:m.side,fl:d.s==='FLOOR'};ms.push(m);return m};
 for(const c of'LSB'){const h=H.c[c],nv=h.nv,a=new Uint16Array(nv*8);for(let i=0;i<8;i++){let p=0;const lo=U8.subarray(off,off+nv),hi=U8.subarray(off+nv,off+2*nv);off+=2*nv;for(let j=0;j<nv;j++){p=(p+lo[j]+(hi[j]<<8))&65535;a[j*8+i]=p}}
  const nt=h.nt,b0=U8.subarray(off,off+nt),b1=U8.subarray(off+nt,off+2*nt),b2=U8.subarray(off+2*nt,off+3*nt);off+=3*nt;const ix=nv<65536?new Uint16Array(nt):new Uint32Array(nt);let p=0;for(let j=0;j<nt;j++){const z=b0[j]|b1[j]<<8|b2[j]<<16;p+=(z>>>1)^-(z&1);ix[j]=p}
  const G=new T.BufferGeometry(),ib=new T.InterleavedBuffer(a,8);G.setAttribute('q0',new T.InterleavedBufferAttribute(ib,4,0,false));G.setAttribute('q1',new T.InterleavedBufferAttribute(ib,4,4,false));G.setAttribute('position',G.attributes.q0);G.setIndex(new T.BufferAttribute(ix,1));const lv=c==='B'?1:0,mm=h.g.map(([k,s,l],i)=>{G.addGroup(s,l,i);return mat(k,lv)}),e=new T.Mesh(G,mm);e.frustumCulled=false;S.add(e);cells[c]=e;geos.push(G)}
 const RA=ms.find(m=>!m.userData.fl).uniforms.refl;
 const post=!o.plain,hdr=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),pm=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:hdr.texture},px:{value:new T.Vector2()},ex:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:PF}),PS=new T.Scene(),pc=new T.Camera();{const z=new T.Mesh(new T.PlaneGeometry(2,2),pm);z.frustumCulled=false;PS.add(z)}
 for(const i of[0,1]){const cc=new T.CubeCamera(.05,70,cubes[i]);cc.position.copy(EN[i].eC.value);sh.cam.value.copy(cc.position);cells.L.visible=!i;cells.B.visible=!!i;EN[0].env.value=EN[1].env.value=cubes[1-i].texture;cc.update(R,S)}EN[0].env.value=cubes[0].texture;EN[1].env.value=cubes[1].texture;RA.value=1;
 const AT={42:[0,-2.5,0,.05],stair:[-1.6,5.1,-1.571,0],foot:[-4.3,-3.3,3.1416,0],shoes:[8.6,-6.2,3.6,-.02],eunice:[-4.5,-5.6,3.1416,-.02],subway:[15.5,-6.6,1.571,0]},P={x:0,z:0,y:0,h:1.65,yaw:0,pit:0,vx:0,vz:0,ty:0,tp:0,lv:0};
 const ST=(x,z)=>x<-3.1&&x>-5.4&&z<4&&z>-2.72,fy=()=>ST(P.x,P.z)?B*(4-P.z)/6.72:P.lv?B:0;
 const put=a=>{[P.x,P.z,P.yaw,P.pit]=a;P.eye=a[4]??null;P.lv=a[7]??(P.z<-5.6||(P.eye!=null&&P.eye<-1.5)||(P.x>3&&P.z<16)||(P.x<-3&&P.z<-1)?1:0);P.y=fy();P.ty=P.yaw;P.tp=P.pit;P.rol=a[5]||0;P.sh=a[6]||0;P.vx=P.vz=0};put(o.at&&o.at.length?o.at:AT[42]);
 let jx=0,jy=0,beat=0,W=0,HH=0,live=true,l=0,qk=o.q||1,slow=0,cnt=0,near=null;
 const size=(w,h)=>{W=w;HH=h;const x=Math.max(2,Math.round(w*qk)),y=Math.max(2,Math.round(h*qk));R.setSize(x,y,false);cam.aspect=w/h;cam.fov=o.fov||(w<h?74:60);cam.updateProjectionMatrix();mir.setSize(Math.max(64,x>>1),Math.max(64,y>>1));sh.res.value.set(x,y);hdr.setSize(x,y);pm.uniforms.px.value.set(1/x,1/y)};size(o.w,o.h);
 const RD=.25,push=()=>{const st=ST(P.x,P.z);for(let k=0;k<3;k++)for(const[a,b,c,d,f]of H.col){if(f===2?!(st||P.x<-2.8&&!P.lv||P.lv&&P.z>-3.2):f!==P.lv||st)continue;const ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((P.x-a)*ex+(P.z-b)*ez)/(ex*ex+ez*ez+1e-9))),dx=P.x-a-ex*t,dz=P.z-b-ez*t,r=Math.hypot(dx,dz);if(r<RD&&r>1e-5){P.x+=dx/r*(RD-r);P.z+=dz/r*(RD-r)}}};
 const m2=new T.PerspectiveCamera();
 const draw=()=>{const y=P.eye??P.y+P.h,st=P.x<-2.5&&P.z>-3.2&&P.z<6.5&&P.x>-5.6,L0=P.lv===0&&!ST(P.x,P.z)||P.y>-1.6,fl=P.y>-2.1?0:1,by=fl?B:0;
  pm.uniforms.ex.value=(o.ex||1)*(.60+.10*Math.min(1,Math.max(0,P.y/B)));cells.S.visible=P.lv?P.x<1.5:P.x<3&&P.z<16&&P.z>-1;cells.L.visible=!P.lv||P.y>-3.2;cells.B.visible=!!P.lv||P.y<-.05||(P.x<-.9&&P.z>1.5&&P.z<8);
  cam.position.set(P.x,y,P.z);cam.rotation.order='YXZ';cam.rotation.set(P.pit,P.yaw+Math.PI,P.rol||0);if(P.sh){cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=2*P.sh;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}cam.updateMatrixWorld();
  m2.position.set(P.x,2*by-y,P.z);m2.rotation.order='YXZ';m2.rotation.set(-P.pit,P.yaw+Math.PI,-(P.rol||0));m2.updateMatrixWorld();m2.projectionMatrix.copy(cam.projectionMatrix);m2.projectionMatrix.elements[5]*=-1;m2.projectionMatrixInverse.copy(m2.projectionMatrix).invert();
  sh.mir.value=lm;sh.lin.value=1;RA.value=0;refl[0].value=refl[1].value=0;sh.cam.value.copy(m2.position);const cv_=[cells.L.visible,cells.S.visible,cells.B.visible];if(fl){cells.L.visible=false;if(!st)cells.S.visible=false}else cells.B.visible=false;for(const m of ms){if(m.userData.fl||m.userData.k==='glaze')m.visible=false;m.side=m.userData.s===T.DoubleSide?T.DoubleSide:T.BackSide}R.setRenderTarget(mir);R.clear();R.render(S,m2);
  for(const m of ms){m.visible=true;m.side=m.userData.s}[cells.L.visible,cells.S.visible,cells.B.visible]=cv_;sh.mir.value=mir.texture;sh.lin.value=0;RA.value=1;refl[fl].value=1;sh.cam.value.copy(cam.position);R.setRenderTarget(hdr);R.clear();R.render(S,cam);R.setRenderTarget(null);R.render(PS,pc)};
 const step=dt=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=2.3*(ST(P.x,P.z)?.72:1),tx=(s*-jy-c*jx)*sp,tz=(c*-jy+s*jx)*sp,k=1-Math.exp(-dt*7);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;const a=ST(P.x,P.z);P.x+=P.vx*dt;P.z+=P.vz*dt;const b=ST(P.x,P.z);if(a&&!b)P.lv=P.z<0?1:0;push();P.y+=(fy()-P.y)*(1-Math.exp(-dt*14));const e=1-Math.exp(-dt*16);P.yaw+=(P.ty-P.yaw)*e;P.pit+=(P.tp-P.pit)*e;
  const nr=P.lv===0&&P.z<-3.45&&Math.abs(P.x)<3?'out':null;if(nr!==near){near=nr;say2({k:'near',id:nr})}};
 const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const tick=t=>{if(!live)return;const rd=(t-l)/1000,dt=Math.min(.05,Math.max(0,rd));l=t;if(t-beat>450)jx=jy=0;P.eye=null;step(dt);if(rd>0&&rd<.4){slow=slow*.94+rd*.06;if(slow>.024&&qk>.55&&cnt>60&&cnt%60===0){qk*=.85;size(W,HH)}}cnt++;draw();raf(tick)};
 draw();say2('ready');if(!o.still){l=performance.now();raf(tick)}
 return m=>{if(m.k==='j'){jx=m.x;jy=m.y;beat=performance.now()}else if(m.k==='l'){P.ty-=m.x;P.tp=Math.max(-1.2,Math.min(1.35,P.tp-m.y))}else if(m.k==='size')size(m.w,m.h);else if(m.k==='at'){put(m.id!=null?AT[m.id]||AT[42]:m.at);if(m.fov!==undefined||m.w){o.fov=m.fov;size(m.w||W,m.h||HH)}if(o.still)draw()}else if(m.k==='walk'){for(let i=0;i<(m.n||60);i++){jx=m.x||0;jy=m.y??-1;step(1/60)}jx=jy=0;if(o.still&&m.draw)draw();return{x:P.x,y:P.y,z:P.z,yaw:P.yaw,lv:P.lv}}else if(m.k==='end'){live=false;geos.forEach(g=>g.dispose());for(const x of[...tx,lm,...cubes,mir,hdr,pm,...ms])x.dispose();R.dispose();R.forceContextLoss?.()}}}
if(typeof document==='undefined'){let f=null,w=[];self.onmessage=async e=>{const m=e.data;if(m.cv){try{f=await open(m.cv,m,x=>postMessage(x));for(const q of w)f(q)}catch(x){postMessage('bad '+x)}}else f?f(m):w.push(m)}}
