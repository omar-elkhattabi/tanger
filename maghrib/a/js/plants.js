// Trees, scrub, rocks and grass, placed where the land cover of the real place has them
import * as THREE from 'three';
import {Q,tex,json,noise,rng,clamp,lerp,sstep,isTouch,R as GL} from './gfx.js';
import {Field} from './land.js';
import * as G from './gfx.js';
const TREES={dry:['olive','pine'],red:['palm','olive'],green:['oak','olive'],sand:['argan'],coast:['olive','argan']};
const FLORA={navas:['oak','pine'],alarcos:['oak'],zallaqa:['oak'],nobles:['oak','olive'],herri:['oak'],uarga:['olive','oak'],agadir:['argan'],aurunci:['oak','pine'],g_meseta:['oak'],abarran:['pine','olive'],annual:['olive','pine'],lobo:['pine','olive'],alhucemas:['pine','olive'],tondibi:['argan','palm'],marrakesh:['palm','olive'],buhayra:['palm','olive'],hassibeida:['palm'],g_dunes:['palm'],mamora:['oak'],tahuda:['argan']};
const LEAF={oak:[.50,.38,.34],olive:[.78,.60,.66],argan:[.66,.50,.36],pine:[.56,.46,.40],lentisk:[.50,.40,.34],oleander:[.58,.48,.40],scrub:[.95,.66,.52],palm:[.80,.80,.62]};
let PL=null;async function plants(){if(PL)return PL;const[H,b]=await Promise.all([json('plants.json'),fetch('assets/plants.bin').then(r=>r.arrayBuffer())]);PL={};for(const k in H){const o=PL[k]={leaf:H[k].leaf,bark:H[k].bark,v:H[k].v.map(q=>q.map(p=>{const g=new THREE.BufferGeometry(),a=new Int16Array(b,p.p,p.n*3),f=new Float32Array(p.n*3);for(let i=0;i<f.length;i++)f[i]=a[i]/1000;g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(b,p.m,p.n*3),3,true));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(b,p.u,p.n*2),2));g.setIndex(new THREE.BufferAttribute(new Uint16Array(b,p.i,p.c),1));g.computeBoundingBox();return g}))};
  // leaves are lit as one rounded crown, not as flat cards
  for(const q of o.v){const g=q[1],bb=g.boundingBox,c=bb.getCenter(new THREE.Vector3()),z=bb.getSize(new THREE.Vector3()),P=g.attributes.position,n=new Float32Array(P.count*3),v=new THREE.Vector3(),ao=new Float32Array(P.count);for(let i=0;i<P.count;i++){v.set((P.getX(i)-c.x)/z.x*2,(P.getY(i)-c.y+z.y*.18)/z.y*2,(P.getZ(i)-c.z)/z.z*2);const l=v.length();ao[i]=k==='palm'?clamp(.5+l*.5,0,1):clamp(.28+l*.72,0,1)*clamp(.62+(P.getY(i)-bb.min.y)/z.y*.5,0,1);v.multiplyScalar(1/(l||1));n[i*3]=v.x;n[i*3+1]=v.y;n[i*3+2]=v.z}g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('ao',new THREE.BufferAttribute(ao,1));const B=q[0];B.setAttribute('ao',new THREE.BufferAttribute(new Float32Array(B.attributes.position.count).fill(.8),1))}}return PL}
const leafTex=k=>tex(`plant/${k}.webp`,1,0),barkTex=k=>tex(`plant/bark_${k}.jpg`,1,1);
// eight views of a plant drawn once, for everything beyond arm's reach
async function impostor(kind,vi){const pl=(await plants())[kind],[bg,lg]=pl.v[vi],[lt,bt]=await Promise.all([leafTex(pl.leaf),barkTex(pl.bark)]),bb=lg.boundingBox.clone().union(bg.boundingBox),S=Math.max(bb.max.y,2*Math.max(-bb.min.x,bb.max.x,-bb.min.z,bb.max.z))*1.08,c=isTouch?192:320;
 const mk=(map,tint,nm,cut)=>new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{map:{value:map},ti:{value:new THREE.Vector3(...tint)}},vertexShader:'attribute float ao;varying vec2 u;varying vec3 n;varying float a;void main(){u=uv;n=normalMatrix*normal;a=ao;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D map;uniform vec3 ti;varying vec2 u;varying vec3 n;varying float a;void main(){vec4 c=texture2D(map,u);${cut?'if(c.a<.4)discard;':''}${nm?'vec3 q=normalize(n);gl_FragColor=vec4(q*.5+.5,1.);':'gl_FragColor=vec4(sqrt(c.rgb*ti*a),1.);'}}`});
 const sc=new THREE.Scene(),cam=new THREE.OrthographicCamera(-S/2,S/2,S,0,.1,200),rt=[0,1].map(()=>new THREE.WebGLRenderTarget(c*4,c*2,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,depthBuffer:true})),R=G.R,old=R.getRenderTarget(),cc=R.getClearColor(new THREE.Color()),ca=R.getClearAlpha(),tm=R.toneMapping,sh=R.shadowMap.enabled;R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=false;
 const show=bg.index.count<13000,mb=new THREE.Mesh(bg),ml=new THREE.Mesh(lg);if(show)sc.add(mb);sc.add(ml);const pr=R.getPixelRatio();
 for(let q=0;q<2;q++){mb.material=mk(bt,[.75,.68,.6],q,0);ml.material=mk(lt,LEAF[kind],q,1);R.setRenderTarget(rt[q]);R.setClearColor(q?0x8080ff:new THREE.Color().setRGB(...LEAF[kind].map((v,i)=>Math.sqrt(v*[.16,.22,.07][i])),THREE.LinearSRGBColorSpace),0);R.clear();R.autoClear=false;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cam.position.set(Math.sin(a)*60,14,Math.cos(a)*60);cam.lookAt(0,0,0);cam.position.y+=0;cam.updateMatrixWorld();rt[q].viewport.set((i%4)*c,(1-(i>>2))*c,c,c);rt[q].scissorTest=false;R.setRenderTarget(rt[q]);R.render(sc,cam)}R.autoClear=true}
 R.setRenderTarget(old);R.setClearColor(cc,ca);R.toneMapping=tm;R.shadowMap.enabled=sh;return{S,t:rt[0].texture,n:rt[1].texture}}
const imp={};const getImp=(k,v)=>imp[k+v]||(imp[k+v]=impostor(k,v));
Object.assign(Field.prototype,{
 async makePlants(R,o){const s=this,fl=FLORA[s.site]||TREES[s.look],K=s.kinds={},put=(kind,x,z,k)=>{const v=R()*(kind==='scrub'||kind==='palm'?2:2.99)|0;(K[kind+v]||(K[kind+v]={kind,v,P:[]})).P.push([x,s.base(x,z)-.06*k,z,k,R()*6.283,R()])};
  const clear=(x,z)=>{if(o.siege)return Math.hypot(x,z)<500;if(s.site[0]==='g'&&0)return false;return false},wet=(x,z)=>Math.abs(x)<1000&&Math.abs(z)<1000?s.depth(x,z)>-.9&&(s.water.length||s.hasSea):s.hasSea&&s.base(x,z)<s.sea+1.5;
  const den=Q.trees,cell=13,E=1950,big=[],sm=[];for(let j=-E;j<E;j+=cell)for(let i=-E;i<E;i+=cell){const x=i+R()*cell,z=j+R()*cell,c=s.lc(x,z);let p={10:.72,20:.07,30:.020,40:.022,50:.03,60:.003,90:.1}[c]||0;const cl=noise(x*.006+3,z*.006);p*=c===10?1:sstep(.3,.75,cl)*2.2;const st=Math.abs(x)<1000&&Math.abs(z)<1000?s.strm[(z/2+512|0)*1024+(x/2+512|0)]:0;if(st>.1&&c!==60)p=Math.max(p,.10);const mid=Math.abs(x)<300&&Math.abs(z)<330;if(mid)p*=c===10?.10:.16;if(R()>p||clear(x,z)||wet(x,z))continue;big.push([x,z,mid])}
  const cap=Math.round((isTouch?2600:9000)*den),keep=Math.min(1,cap/big.length);for(const[x,z]of big){if(R()>keep)continue;const kind=fl[noise(x*.004+50,z*.004)>.52&&fl[1]?1:0],k=.62+R()*.65;put(kind,x,z,k);if(Math.abs(x)<800&&Math.abs(z)<800){s.addCover(x,z,3.2*k,.42);s.blocks.push([x,z,.34*k])}}
  // forest on the hills beyond
  if(!isTouch||1){const n=isTouch?2500:9000,far=[];for(let i=0;i<n*6&&far.length<n;i++){const a=R()*6.283,r=1950+R()*R()*5200,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.max(Math.abs(x),Math.abs(z))<E)continue;const c=s.lc(x,z);if(R()<(({10:1,20:.10,30:.025,40:.03}[c])||0)&&!wet(x,z))far.push([x,z])}for(const[x,z]of far)put(fl[noise(x*.004+50,z*.004)>.52&&fl[1]?1:0],x,z,.7+R()*.7)}
  const sc=Math.round((isTouch?2600:15000)*den),L=[];for(let i=0;i<sc*9&&L.length<sc;i++){const x=(R()-.5)*1700,z=(R()-.5)*1700,c=s.lc(x,z),st=Math.abs(x)<800&&Math.abs(z)<800?s.strm[(z/2+512|0)*1024+(x/2+512|0)]:0,cl=noise(x*.03,z*.03);let p=({10:.35,20:1,30:.62,40:.10,60:.10,50:.12}[c]||0)*sstep(.30,.62,cl);if(st>.05&&st<.8)p=1;if(o.siege&&Math.hypot(x,z)<440)p*=.12;if(Math.abs(x)<280&&Math.abs(z)<300)p*=.5;if(R()>p||wet(x,z))continue;L.push([x,z,st])}
  for(const[x,z,st]of L){const kind=st>.05&&s.look!=='sand'&&R()<.6?'oleander':s.look==='sand'||R()<.55?'scrub':'lentisk',k=(kind==='scrub'?.55:.5)+R()*R()*1.5;put(kind,x,z,k);if(kind!=='scrub')s.addCover(x,z,1.5*k,.4)}
  const pl=await plants();s.near=[];for(const id in K){const{kind,v,P}=K[id],I=await getImp(kind,v),big=!['lentisk','oleander','scrub'].includes(kind),rad=big?100*(isTouch?.42:Q.name==='low'?.3:1):0;s.sprites(P,I,big,rad);if(!big)continue;const cap=big?46:70,[lt,bt]=await Promise.all([leafTex(pl[kind].leaf),barkTex(pl[kind].bark)]),mk=(g,m)=>{const i=new THREE.InstancedMesh(g,m,cap);i.count=0;i.frustumCulled=false;i.castShadow=Q.name==='high'||big;i.receiveShadow=true;s.g.add(i);return i},T=s.T;
   const wind=(m,leaf)=>{m.onBeforeCompile=h=>{h.uniforms.T=T;h.uniforms.sunD={value:s.sun};h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nuniform float T;attribute float ao;varying float vAo;').replace('#include <begin_vertex>',`#include <begin_vertex>
     vAo=ao;vec3 ip=instanceMatrix[3].xyz;float wn=sin(T*1.1+ip.x*.05+ip.z*.04)*.5+sin(T*2.3+ip.z*.2)*.3;transformed.xz+=vec2(.8,.5)*wn*.012*position.y*position.y*.25;${leaf?'transformed+=vec3(sin(T*3.1+position.y*4.+position.x*3.),cos(T*2.7+position.z*4.),sin(T*3.7+position.x*4.))*.018;':''}`);h.fragmentShader=h.fragmentShader.replace('#include <common>','#include <common>\nvarying float vAo;uniform vec3 sunD;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=vAo;').replace('#include <lights_fragment_end>',leaf?`#include <lights_fragment_end>
     {vec3 L=normalize((viewMatrix*vec4(sunD,0.)).xyz);float b=pow(max(dot(normalize(-vViewPosition),-L)*-1.*-1.,0.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,1.05,.5)*b*.9*vAo;}`:'#include <lights_fragment_end>')};m.customProgramCacheKey=()=>'plant'+leaf+s.site;return m};
   const lm=wind(new THREE.MeshStandardMaterial({map:lt,alphaTest:.42,side:THREE.DoubleSide,roughness:.85,color:new THREE.Color().setRGB(...LEAF[kind])}),1),bm=wind(new THREE.MeshStandardMaterial({map:bt,roughness:.95,color:new THREE.Color().setRGB(.75,.68,.6)}),0);const g=pl[kind].v[v];s.near.push({P,rad,l:mk(g[1],lm),b:g[0].index.count<13000?mk(g[0],bm):null,cap})}},
 pickTrees(c){const o=this._o||(this._o=new THREE.Object3D());for(const n of this.near||[]){let k=0;const r=n.rad*n.rad*1.05;for(const p of n.P){const dx=p[0]-c.x,dz=p[2]-c.z;if(dx*dx+dz*dz>r)continue;if(k>=n.cap)break;o.position.set(p[0],p[1],p[2]);o.rotation.y=p[4];o.scale.setScalar(p[3]);o.updateMatrix();n.l.setMatrixAt(k,o.matrix);if(n.b)n.b.setMatrixAt(k,o.matrix);k++}n.l.count=k;n.l.instanceMatrix.needsUpdate=true;if(n.b){n.b.count=k;n.b.instanceMatrix.needsUpdate=true}}},
 sprites(P,I,big,rad){const s=this,g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('normal',q.attributes.normal);const a=new Float32Array(P.length*4),b=new Float32Array(P.length*2);P.forEach((p,i)=>{a.set([p[0],p[1],p[2],p[3]*I.S],i*4);b[i*2]=p[4];b[i*2+1]=p[5]});g.setAttribute('ip',new THREE.InstancedBufferAttribute(a,4));g.setAttribute('ir',new THREE.InstancedBufferAttribute(b,2));g.instanceCount=P.length;
  const VS=sh=>`attribute vec4 ip;attribute vec2 ir;uniform vec3 eye;uniform float T;varying vec2 vU;varying float vR;varying vec3 bx,by,bz,vO;
   #include <common>
   ${sh?'':'#include <fog_pars_vertex>\n#include <shadowmap_pars_vertex>'}
   void main(){vec3 o=ip.xyz;vec3 v=${sh?'eye':'eye-o'};${sh?'':`if(dot(v.xz,v.xz)<${(rad*rad).toFixed(1)}){gl_Position=vec4(2.,2.,2.,1.);return;}`}float az=atan(v.x,v.z);vec3 f=normalize(vec3(v.x,0.,v.z)),r=vec3(f.z,0.,-f.x);float el=clamp(atan(v.y,length(v.xz)),0.,1.1),tl=el*.6;vec3 up=normalize(vec3(-f.x*sin(tl),cos(tl),-f.z*sin(tl)));
    float k=mod(floor((az-ir.x)/6.2831853*8.+.5),8.);vU=(vec2(mod(k,4.),1.-floor(k/4.))+clamp(uv,.012,.985))/vec2(4.,2.);vR=ir.y;bx=r;by=up;bz=cross(r,up);
    vec3 wp=o+r*(position.x*ip.w+sin(T*1.1+o.x*.05)*.010*ip.w*uv.y*uv.y)+up*((uv.y-.01)*ip.w);vO=o;vec4 worldPosition=vec4(wp,1.);vec4 mvPosition=viewMatrix*worldPosition;gl_Position=projectionMatrix*mvPosition;
    ${sh?'':`vec3 transformedNormal=normalize(cameraPosition-o);
    #include <shadowmap_vertex>
    #include <fog_vertex>`}
   }`;
  const U=THREE.UniformsUtils.merge([THREE.UniformsLib.lights,THREE.UniformsLib.fog]);Object.assign(U,{t:{value:I.t},nt:{value:I.n},eye:s.eyeU,T:s.T,sun:{value:s.sun},sc:{value:new THREE.Color(s.P[1]).multiplyScalar(s.P[0])},am:{value:s.P[2]},rN:s.gU.rN});
  const m=new THREE.ShaderMaterial({uniforms:U,lights:true,fog:true,side:THREE.DoubleSide,vertexShader:VS(0),fragmentShader:`uniform sampler2D t,nt,rN;uniform vec3 sun,sc;uniform float am;varying vec2 vU;varying float vR;varying vec3 bx,by,bz,vO;
   #include <common>
   #include <packing>
   #include <fog_pars_fragment>
   #include <lights_pars_begin>
   #include <shadowmap_pars_fragment>
   #include <shadowmask_pars_fragment>
   void main(){vec4 c=texture2D(t,vU);if(c.a<.45)discard;c.rgb/=c.a;vec3 al=c.rgb*c.rgb*mix(.75,1.3,vR);vec4 nn=texture2D(nt,vU);vec3 n=nn.xyz/max(nn.a,.3)*2.-1.;vec3 w=normalize(bx*n.x+by*n.y+bz*max(n.z,.1));float sh=getShadowMask();if(max(abs(vO.x),abs(vO.z))<1000.)sh*=texture2D(rN,vO.xz/2048.+.5).a;float d=max(dot(w,sun)*.72+.28,0.);vec3 V=normalize(vO-cameraPosition);float bk=pow(max(dot(V,sun),0.),3.);vec3 col=al*(sc*(d+bk*.5)*sh/PI*1.25+mix(vec3(.50,.40,.29),vec3(.56,.72,1.),w.y*.5+.5)*am*2./PI);gl_FragColor=vec4(col,1.);
   #include <fog_fragment>
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`});
  const me=new THREE.Mesh(g,m);me.frustumCulled=false;me.receiveShadow=true;if(Q.shadow&&big){me.castShadow=true;me.customDepthMaterial=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{t:{value:I.t},eye:{value:s.sun.clone().multiplyScalar(100)},T:s.T},vertexShader:VS(1),fragmentShader:`uniform sampler2D t;varying vec2 vU;
   #include <packing>
   void main(){if(texture2D(t,vU).a<.42)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`})}s.g.add(me)},
 async makeRocks(R){const s=this,J=await json('rocks.json'),fac={dry:1,coast:.9,green:.6,red:.6,sand:.9}[s.look];for(let q=0;q<2;q++){const t=await tex(`tex/rock${q+1}.jpg`),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(J[q].p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(J[q].n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(J[q].t,2));
   const n=(isTouch?170:480)*fac|0,m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({map:t,roughness:.95,color:0xffffff}),n),o=new THREE.Object3D(),w=s.wm,col=new THREE.Color();let c=0;for(let i=0;i<n*40&&c<n;i++){const x=(R()-.5)*1580,z=(R()-.5)*1580,u=((z/4+256|0)*512+(x/4+256|0))*4,p=w[u+1]/255*1.2+w[u+2]/255*.45+.02;if(R()>p)continue;const k=.35+R()**5*4.6*(.5+w[u+1]/255);if(Math.abs(x)<260&&Math.abs(z)<260&&k>1.6)continue;if((s.water.length||s.hasSea)&&s.depth(x,z)>.4)continue;o.position.set(x,s.h(x,z)-k*.10,z);o.rotation.set((R()-.5)*.4,R()*6.28,(R()-.5)*.4);o.scale.set(k,k*(.7+R()*.6),k);o.updateMatrix();m.setMatrixAt(c,o.matrix);m.setColorAt(c++,col.setRGB(1.15+R()*.3,1.05+R()*.25,.92+R()*.2));if(k>1.3){s.addCover(x,z,k*.95,.6);s.blocks.push([x,z,k*.36])}}m.count=c;m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();s.g.add(m)}},
 // blades round the eye, coloured by the photographed ground they grow from
 makeGrass(){const s=this;for(const L of (isTouch?[[9000,34,1]]:[[36000,29,1],[46000,130,2.3]])){const[n0,Rd,big]=L,n=Math.round(n0*Q.grass);if(!n)continue;const g=new THREE.InstancedBufferGeometry(),p=[],t=[],ix=[],R=rng(5+big);const nb=big>1?6:9;for(let q=0;q<nb;q++){const a=R()*6.283,r=Math.sqrt(R())*.34*big,h=(.16+R()*.30)*(big>1?1.25:1),w=(.0055+R()*.005)*(big>1?3.4:1),l=.06+R()*.22,b=R()*6.283,x=Math.cos(b)*r,z=Math.sin(b)*r,dx=Math.cos(a),dz=Math.sin(a),i=p.length/3,sg=big>1?1:2,S=[];for(let k=0;k<=sg;k++){const f=k/(sg+1),u=f*f*l,y=h*(f-.18*f*f)*1.15,ww=w*(1-f*.75);S.push([x-dz*ww+dx*u,y,z+dx*ww+dz*u],[x+dz*ww+dx*u,y,z-dx*ww+dz*u])}for(const v of S){p.push(...v);t.push(v[1]/h,q/nb)}p.push(x+dx*l,h*.95,z+dz*l);t.push(1,q/nb);for(let k=0;k<sg;k++){const c=i+k*2;ix.push(c,c+1,c+2,c+2,c+1,c+3)}const e=i+sg*2;ix.push(e,e+1,e+2)}
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('tq',new THREE.Float32BufferAttribute(t,2));g.setIndex(ix);const o=new Float32Array(n*4);for(let i=0;i<n*4;i++)o[i]=R();g.setAttribute('io',new THREE.InstancedBufferAttribute(o,4));g.instanceCount=n;
  const U=THREE.UniformsUtils.merge([THREE.UniformsLib.lights,THREE.UniformsLib.fog]);Object.assign(U,{hN:{value:s.gU.hN.value},wm:s.gU.wm,cN:s.gU.cN,rN:s.gU.rN,sct:s.scorch,c:s.gC=s.gC||{value:new THREE.Vector3()},T:s.T,Rd:{value:Rd},sun:{value:s.sun},sc:{value:new THREE.Color(s.P[1]).multiplyScalar(s.P[0])},am:{value:s.P[2]},rot:s.gU.rot,off:s.gU.off,ex:s.gU.ex,green:{value:s.look==='green'?1:s.look==='sand'?0:.42}});
  const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,fog:true,lights:true,uniforms:U,vertexShader:`attribute vec4 io;attribute vec2 tq;uniform highp sampler2D hN;uniform sampler2D wm,cN,rN,sct;uniform vec3 c;uniform float T,Rd,green,ex;uniform vec4 rot;uniform vec2 off;varying vec3 vC;varying float vy,vS;varying vec3 vN;
   #include <common>
   #include <fog_pars_vertex>
   #include <shadowmap_pars_vertex>
   float hs3(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs3(i),hs3(i+vec2(1,0)),f.x),mix(hs3(i+vec2(0,1)),hs3(i+vec2(1,1)),f.x),f.y);}
   float gh2(vec2 p){vec2 q=p/2.+512.-.5;ivec2 i=ivec2(floor(q));vec2 f=q-vec2(i);return mix(mix(texelFetch(hN,i,0).r,texelFetch(hN,i+ivec2(1,0),0).r,f.x),mix(texelFetch(hN,i+ivec2(0,1),0).r,texelFetch(hN,i+ivec2(1,1),0).r,f.x),f.y);}
   void main(){vec2 o=(io.xy-floor(io.xy-c.xz/(2.*Rd)+.5))*2.*Rd;o=mod(io.xy*2.*Rd-c.xz+Rd,2.*Rd)-Rd+c.xz;float d=distance(o,c.xz);vec2 uvw=o/2048.+.5;vec4 w=textureLod(wm,uvw,0.);vec4 q=textureLod(sct,o/1600.+.5,0.);float cl=vn(o*.16)*.55+vn(o*.7)*.45;float den=w.x*1.6*smoothstep(.16,.55,cl+w.x*.35)*(1.-q.r);float ed=${big>1?'smoothstep(17.,34.,d)*':''}(1.-smoothstep(Rd*.62,Rd*.98,d));if(io.z>den*ed||max(abs(o.x),abs(o.y))>950.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float s1=(.62+.75*io.w)*(.6+.75*w.x);float a=io.w*39.;float ca=cos(a),sa=sin(a);vec3 p=position;p.xz=mat2(ca,-sa,sa,ca)*p.xz;p*=s1;float y=tq.x;float gu=vn(o*.05+T*.55)*1.3-.35+sin(T*2.4+o.x*.7+o.y*.4+tq.y*9.)*.16;p.xz+=vec2(.86,.5)*gu*.17*y*y;p.y-=gu*gu*.03*y;vec3 wp=vec3(o.x+p.x,gh2(o+p.xz*.3)+p.y-.015,o.y+p.z);
    vec2 D=vec2(o.x*rot.x+o.y*rot.y,-o.x*rot.y+o.y*rot.x)+off;vec3 mc=pow(textureLod(cN,D/4096.+.5,0.).rgb,vec3(1.38))*1.06;float l=dot(mc,vec3(.3,.6,.1));vec3 dry=vec3(1.12,.94,.56)*(l*.9+.16),gr=vec3(.58,.74,.26)*(l*.8+.08);float gg=clamp(green+(mc.g-mc.r)*5.+(vn(o*.08+20.)-.5)*.9,0.,1.);mc*=ex;dry*=mix(1.,ex,.6);vC=mix(mix(mc,dry,.82),gr,gg*.85)*.62*mix(.75,1.25,fract(io.w*7.3+tq.y*3.));vy=y;vS=textureLod(rN,uvw,0.).a;vN=normalize(vec3(sin(a)*.25,1.,cos(a)*.25));
    vec4 worldPosition=vec4(wp,1.);vec4 mvPosition=viewMatrix*worldPosition;gl_Position=projectionMatrix*mvPosition;vec3 transformedNormal=vec3(0.,1.,0.);
    #include <shadowmap_vertex>
    #include <fog_vertex>
   }`,fragmentShader:`uniform vec3 sun,sc;uniform float am;varying vec3 vC;varying float vy,vS;varying vec3 vN;
   #include <common>
   #include <packing>
   #include <fog_pars_fragment>
   #include <lights_pars_begin>
   #include <shadowmap_pars_fragment>
   #include <shadowmask_pars_fragment>
   varying vec3 vWp;
   void main(){float sh=getShadowMask()*vS;vec3 V=normalize(vFD);float bk=pow(max(dot(V,sun),0.),4.);float d=.42+.58*max(sun.y,0.);vec3 k=vC*mix(.42,1.18,vy);gl_FragColor=vec4(k*(sc*(d*.9+bk*1.3*vy)*sh/PI+vec3(.58,.68,.86)*am*2./PI*mix(.55,1.,vy)),1.);
   #include <fog_fragment>
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`.replace('varying vec3 vWp;','')});
  const me=new THREE.Mesh(g,m);me.frustumCulled=false;me.receiveShadow=true;s.g.add(me);(s.gm=s.gm||[]).push([me,big>1?190:50])}}
});
export {Field};
export {getImp};
