// Towns modelled house by house (tools/cities.py) and set on the real slopes
import * as THREE from 'three';
import {pixels} from './gfx.js';
let D=null;export async function cities(){if(D)return D;const p=await pixels('city.png'),n=p.w*p.h,raw=new Uint8Array(n*3);for(let i=0,j=0;i<n;i++){raw[j++]=p.d[i*4];raw[j++]=p.d[i*4+1];raw[j++]=p.d[i*4+2]}
 const L=new DataView(raw.buffer).getUint32(0,true),b=raw.slice(4,4+L),hl=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+hl))),a=b.subarray(4+hl);D={};
 for(const k in H){const h=H[k],nv=h.n,q=nv/4,P=new Float32Array(nv*3),N=new Int8Array(nv*4),C=new Uint8Array(nv*4);let o=h.o;for(let c=0;c<3;c++){let v=0;for(let i=0;i<nv;i++){v=v+(a[o+i]<<8|a[o+nv+i])&65535;P[i*3+c]=(v>32767?v-65536:v)/32767*h.s}o+=nv*2}for(let c=0;c<3;c++){for(let i=0;i<q;i++){const v=a[o+i]<<24>>24;for(let e=0;e<4;e++)N[(i*4+e)*4+c]=v}o+=q}for(let c=0;c<3;c++){let v=0;for(let i=0;i<nv;i++){v=v+a[o+i]&255;C[i*4+c]=v}o+=nv}for(let i=0;i<q;i++)for(let e=0;e<4;e++)C[(i*4+e)*4+3]=a[o+i];
  const I=nv>65535?new Uint32Array(q*6):new Uint16Array(q*6);for(let i=0;i<q;i++){const v=i*4;I.set([v,v+1,v+2,v,v+2,v+3],i*6)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('col',new THREE.BufferAttribute(C,4,false));g.setIndex(new THREE.BufferAttribute(I,1));// plainer versions: the biggest faces first
  const ar=new Float32Array(q);for(let i=0;i<q;i++){const a_=i*12,ux=P[a_+3]-P[a_],uy=P[a_+4]-P[a_+1],uz=P[a_+5]-P[a_+2],vx=P[a_+6]-P[a_],vy=P[a_+7]-P[a_+1],vz=P[a_+8]-P[a_+2];ar[i]=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)*(N[i*16+1]>90?2.2:1)}const O=[...ar.keys()].sort((x,y)=>ar[y]-ar[x]);const less=f=>{const n=Math.max(300,q*f|0),J=new I.constructor(Math.min(n,q)*6);for(let i=0;i<Math.min(n,q);i++){const v=O[i]*4;J.set([v,v+1,v+2,v,v+2,v+3],i*6)}const w=new THREE.BufferGeometry();for(const a in g.attributes)w.setAttribute(a,g.attributes[a]);w.setIndex(new THREE.BufferAttribute(J,1));return w};
  D[k]={g,lo:less(.45),far:less(.2),R:h.R,palm:h.palm}}return D}
const HF=`uniform sampler2D hT;uniform vec2 WW;uniform float zs;float hq(vec2 p){vec2 q=(p/WW+.5)*float(textureSize(hT,0).x)-.5;ivec2 i=ivec2(floor(q));vec2 f=q-vec2(i);float h=mix(mix(texelFetch(hT,i,0).r,texelFetch(hT,i+ivec2(1,0),0).r,f.x),mix(texelFetch(hT,i+ivec2(0,1),0).r,texelFetch(hT,i+ivec2(1,1),0).r,f.x),f.y);return h>0.?.12+h*zs:-.12;}`;
export {HF};
export function cityMat(U){const m=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});const patch=(q,dep)=>{Object.assign(q.uniforms,U);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\n'+HF+(dep?'':'attribute vec4 col;varying vec4 vC;varying vec3 oP;varying vec3 oN;')).replace('#include <project_vertex>',`vec4 wp4=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wp4=instanceMatrix*wp4;
 #endif
 vec2 cc=vec2(0.);
 float gh=hq(wp4.xz);wp4.y+=gh<0.?-3.:gh;vec4 mvPosition=viewMatrix*wp4;gl_Position=projectionMatrix*mvPosition;${dep?'':'vC=col;oP=position;oN=normal;'}`).replace('#include <worldpos_vertex>',`#if defined(USE_SHADOWMAP)||defined(USE_ENVMAP)||defined(DISTANCE)
 vec4 worldPosition=wp4;
 #endif`)};
 m.onBeforeCompile=q=>{patch(q,0);q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
 varying vec4 vC;varying vec3 oP;varying vec3 oN;float ch(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+vec2(1,1)),f.x),f.y);}float cR;`)
 .replace('#include <map_fragment>',`vec3 c=pow(vC.rgb/255.,vec3(2.2));int mt=int(vC.a+.5);float dd=length(vViewPosition),nr=1.-smoothstep(30.,95.,dd);cR=.93;vec3 an=abs(oN);vec2 uq=an.y>.7?oP.xz:an.x>an.z?oP.zy:oP.xy;
  if(mt==0){float st=cn(vec2(uq.x*2.3,uq.y*.55))*.6+cn(uq*5.)*.4;c*=mix(1.,.80+.38*st,an.y>.7?.6:1.);c*=.95+.10*cn(uq*17.)*nr;}
  else if(mt==1){vec2 t=an.x>an.z?oP.zx:oP.xz;float r=fract(t.x*7.);float rr=smoothstep(.0,.35,r)*smoothstep(1.,.65,r);c*=mix(1.,.62+.55*rr,nr);c*=.80+.4*ch(floor(vec2(t.x*7.,oP.y*9.)))*nr+.2*(1.-nr);cR=.8;}
  else if(mt==3){cR=.35;}
  diffuseColor.rgb=c;`).replace('#include <roughnessmap_fragment>','float roughnessFactor=cR;')};m.customProgramCacheKey=()=>'city';
 const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});d.onBeforeCompile=q=>patch(q,1);d.customProgramCacheKey=()=>'cityD';return[m,d]}
