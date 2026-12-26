// Thousands of animated soldiers: instanced skinned meshes, poses read from a bone-matrix texture
import * as THREE from 'three';
import {pixels,Q} from './gfx.js';
let MAT=null;const matTex=()=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const n=512,c=document.createElement('canvas');c.width=n;c.height=n*8;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const t=new THREE.DataArrayTexture(new Uint8Array(g.getImageData(0,0,n,n*8).data.buffer),n,n,8);t.format=THREE.RGBAFormat;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;ok(MAT=t)};i.onerror=()=>no(new Error('mat.jpg'));i.src='assets/mat.jpg'});
export const CLIP={idle:0,walk:1,run:2,guard:3,hitA:4,hitB:5,shoot:6,load:7,dieA:8,dieB:9,cheer:10,charge:11,climb:12};
export const LEN=[3.2,1.09,.75,1.6,1.05,1.0,1.5,2.6,1.25,1.4,1.1,.72,.8]; // seconds per clip
const LOOP=[1,1,1,1,0,0,0,0,0,0,1,1,1],N=16,NC=12;
export const HORSE=9,STATIC=10;
const HLEN=[4,1.1,.56,3,1.2,1.2,2,2,1.3,1.3,1.4,.5];
let H=null,anim=null;const geos={};
export async function loadArmy(){
  if(H)return;const[p]=await Promise.all([pixels('army.png'),matTex()]);const n=p.w*p.h,raw=new Uint8Array(n*3);for(let i=0,j=0;i<n;i++){raw[j++]=p.d[i*4];raw[j++]=p.d[i*4+1];raw[j++]=p.d[i*4+2]}
  const dv=new DataView(raw.buffer),L=dv.getUint32(0,true),blob=raw.slice(4,4+L).buffer,bv=new DataView(blob),hl=bv.getUint32(0,true);
  H=JSON.parse(new TextDecoder().decode(new Uint8Array(blob,4,hl)));let base=4+hl;base+=(4-base%4)%4;
  const an=H.anim,cnt=an.rows*an.bones*12,src=new Uint16Array(blob.slice(base+an.o,base+an.o+cnt*2));
  anim=new THREE.DataTexture(src,an.bones*3,an.rows,THREE.RGBAFormat,THREE.HalfFloatType);anim.minFilter=anim.magFilter=THREE.NearestFilter;anim.needsUpdate=true;
  for(const k in H.meshes){const m=H.meshes[k];geos[k]={cls:m.cls};for(const l of['l0','l1','l2','l3']){if(!m[l])continue;const e=m[l],nv=e.nv,a=new Uint8Array(blob,base+e.v,nv*17),P=new Float32Array(nv*3),Nn=new Int8Array(nv*4),B=new Uint8Array(nv*4),W=new Uint8Array(nv*4);
    for(let c=0;c<3;c++){let v=0;const o=c*2*nv;for(let i=0;i<nv;i++){v=v+(a[o+i]<<8|a[o+nv+i])&65535;P[i*3+c]=v/65535*e.sz[c]+e.mn[c]}}for(let c=0;c<11;c++){let v=0;const o=(6+c)*nv,T=c<4?Nn:c<8?B:W,k=c&3;for(let i=0;i<nv;i++){v=v+a[o+i]&255;T[i*4+k]=v}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));const na=new THREE.BufferAttribute(Nn,4);na.gpuType=THREE.FloatType;g.setAttribute('nrm',na);const ba=new THREE.BufferAttribute(B,4);g.setAttribute('bon',ba);g.setAttribute('wgt',new THREE.BufferAttribute(W,4,true));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(e.nv*3),3));
    {const q=new Uint8Array(blob,base+e.i,e.ni*2),I=new Uint16Array(e.ni);let v=0;for(let i=0;i<e.ni;i++){v=v+(q[i]<<8|q[e.ni+i])&65535;I[i]=v}g.setIndex(new THREE.BufferAttribute(I,1))};geos[k][l]=g}}
}
const VH=`
attribute vec4 nrm;attribute vec4 bon;attribute vec4 wgt;attribute vec4 iPos;attribute vec4 iAnim;attribute vec4 iMisc;
uniform sampler2D uAnim;uniform float uTime;varying vec3 vPal;varying float vMetal;varying float vAo;varying vec3 vObj;varying float vSlot;varying float vHi;varying vec4 vRnd;varying vec3 vN0;varying float vStr;uniform vec3 uPal[15];uniform vec2 uVar;
mat4 bm(float r,float b){int y=int(r),x=int(b)*3;return transpose(mat4(texelFetch(uAnim,ivec2(x,y),0),texelFetch(uAnim,ivec2(x+1,y),0),texelFetch(uAnim,ivec2(x+2,y),0),vec4(0.,0.,0.,1.)));}
mat4 skin(float r){mat4 m=bm(r,bon.x)*wgt.x;if(wgt.y>.004)m+=bm(r,bon.y)*wgt.y;if(wgt.z>.004)m+=bm(r,bon.z)*wgt.z;return m;}
`;
const VB=`
 vec3 P0=position;float slot=nrm.w;
 if(slot>8.5&&slot<9.5){float q=clamp(-(P0.z-.305),0.,2.);P0.x+=sin(q*5.-uTime*6.+iMisc.x*20.)*.11*q;P0.y+=sin(q*3.-uTime*4.+iMisc.x*9.)*.05*q;}
 vec3 Po=P0;
 // no two faces alike: width, jaw, nose, beard and the size of the turban
 if(P0.y>1.46&&abs(P0.x)<.22&&slot<5.5){vec4 g=fract(iMisc.x*vec4(37.13,59.31,83.77,113.9))-.5;float k=smoothstep(1.47,1.53,P0.y),e=fract(iMisc.x*151.3);
  P0.x*=1.+k*(g.x*.24+g.y*.30*exp(-pow((P0.y-1.548)/.026,2.)));
  if(slot<.5&&abs(P0.x)<.024&&P0.z>.128)P0.z+=g.z*.022*exp(-pow((P0.y-1.598)/.022,2.));
  if(slot<1.5&&P0.z>.05)P0.y+=g.w*.022*smoothstep(1.56,1.51,P0.y);
  if(slot>.5&&slot<1.5&&P0.y<1.585&&P0.z>.03){float q=smoothstep(1.556,1.50,P0.y);P0.y-=q*e*e*.05;P0.z+=q*e*.014+.003;}
  if(slot>3.5&&slot<4.5){float q=smoothstep(1.63,1.68,P0.y);P0.xz*=1.+q*g.z*.26;P0.y+=q*g.w*.05;}}
 mat4 S=skin(iAnim.x);if(iAnim.z>.01)S=S*(1.-iAnim.z)+skin(iAnim.y)*iAnim.z;
 float cy=cos(iPos.w),sy=sin(iPos.w);mat3 RY=mat3(cy,0.,-sy,0.,1.,0.,sy,0.,cy);
 vec3 wp=RY*((S*vec4(P0,1.)).xyz*iAnim.w)+iPos.xyz;
 vec3 wn=normalize(RY*(mat3(S)*nrm.xyz));
`;
export const SKYC={value:[new THREE.Vector3(.5,.65,.9),new THREE.Vector3(.35,.28,.2)]};
export function soldierMaterial(pal,simple){
  const m=new THREE.MeshStandardMaterial({roughness:.86,metalness:0,envMapIntensity:.9});
  m.uniforms_={uPal:{value:pal},uAnim:{value:anim},uTime:TIME,uMat:{value:MAT},uSky:SKYC,uVar:{value:new THREE.Vector2(...(pal.v||[0,0]))}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.uniforms_);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VH).replace('#include <beginnormal_vertex>',VB+'vec3 objectNormal=wn;').replace('#include <begin_vertex>',`vec3 transformed=wp;
     vStr=step(1.-uVar.y,fract(iMisc.x*211.3))*(.35+.4*fract(iMisc.x*317.));int si=int(slot+.5);vec3 c=uPal[si>14?0:si];float r=iMisc.x;float r2=fract(r*7.31),r3=fract(r*17.7);
     if(si==0)c*=mix(.62,1.18,r2);else if(si==1)c=mix(c,vec3(.25,.24,.22),step(.82,r3));else if(si==2||si==3||si==4){c*=mix(vec3(.62,.61,.59),vec3(1.18,1.15,1.1),r2*.6+r3*.4);c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.12,.98,.78),step(.68,r3)*.45*r2);}if(uVar.x>0.&&(si==2||si==3||si==4)){float q=fract(r*(si==2?41.3:si==3?57.9:73.1)),g=fract(r*91.7);vec3 k=si==4?(q<.62?vec3(.66,.60,.49):q<.74?vec3(.50,.40,.25):q<.86?vec3(.20,.125,.075):vec3(.33,.13,.09)):(q<.30?vec3(.56,.48,.36):q<.52?vec3(.27,.225,.17):q<.70?vec3(.155,.098,.058):q<.82?vec3(.060,.046,.038):q<.92?vec3(.40,.30,.18):vec3(.22,.24,.25));c=mix(c,k*mix(.8,1.15,g),step(1.-uVar.x,fract(r*133.1+float(si)*.37)));}
     if(si==12){vec3 k=r3<.40?vec3(.150,.072,.034):r3<.62?vec3(.075,.038,.020):r3<.76?vec3(.032,.024,.019):r3<.90?vec3(.30,.27,.235):vec3(.235,.150,.080);c=mix(c,k,.72)*mix(.72,1.22,r2);}
     vPal=c;vMetal=(si==5||si==11||si==14)?1.:0.;vAo=bon.w/255.;vObj=Po;vN0=nrm.xyz;vSlot=slot;vHi=iMisc.y;vRnd=vec4(r,iMisc.z,iMisc.w,0.);`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vPal;varying float vMetal;varying float vAo;varying vec3 vObj;varying float vSlot;varying float vHi;varying vec4 vRnd;varying vec3 vN0;varying float vStr;uniform mediump sampler2DArray uMat;uniform vec3 uSky[2];float gH,gR;
     vec3 tri(float k,vec3 p,vec3 w){vec3 c=vec3(0.);if(w.x>.08)c+=texture(uMat,vec3(p.zy,k)).rgb*w.x;if(w.y>.08)c+=texture(uMat,vec3(p.xz,k)).rgb*w.y;if(w.z>.08)c+=texture(uMat,vec3(p.xy,k)).rgb*w.z;return c/max(.2,dot(w,step(vec3(.08),w)));}
     float hs(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.72)))*43758.5);}`)
    .replace('#include <color_fragment>',`vec3 pc=vPal;int si=int(vSlot+.5);vec3 tw=pow(abs(vN0)+.001,vec3(4.));tw/=dot(tw,vec3(1.));vec3 q0=vObj+vec3(vRnd.x*.37,vRnd.x*.71,0.);gH=0.;gR=.9;vec3 m;
     if(si==2||si==3||si==4||si==9){m=tri(0.,q0*3.1,tw);vec3 f=tri(1.,q0*vec3(1.15,.95,1.15),tw);float up=smoothstep(1.62,1.42,vObj.y);pc*=.55+.9*m.g;pc*=mix(1.,.58+.84*f.r,.35+.65*up);gH=m.r*.00042+f.r*.016*(.3+.7*up);gR=.93;pc=mix(pc,pc*vec3(.60,.50,.38)+.012,smoothstep(.55,.02,vObj.y)*.7);pc*=.90+.2*sin(q0.y*3.+vRnd.x*50.)*sin(q0.x*5.);if(si==2&&vStr>0.){float a=atan(vObj.x,vObj.z)*(6.+3.*vRnd.x);float aa=fwidth(a);pc*=1.-vStr*smoothstep(.62-aa,.62+aa,abs(fract(a)*2.-1.))*(1.-smoothstep(.25,.7,aa));}}
     else if(si==5||si==11){m=tri(4.,q0*2.6,tw);pc*=.55+.9*m.g;gH=m.r*.0012;gR=mix(.26,.55,m.b);}
     else if(si==14){m=tri(3.,vObj*5.2,tw);pc*=.18+1.55*m.r;gH=m.r*.0042;gR=.42;}
     else if(si==6||si==10){m=tri(2.,q0*3.4,tw);pc*=.5+m.g;gH=m.r*.0016;gR=.55;}
     else if(si==8){m=tri(2.,q0*1.6,tw);vec3 f=tri(7.,q0*1.3,tw);pc*=(.45+1.1*m.g)*(.8+.4*f.r);gH=m.r*.0018;gR=.6;float rr=length(vObj.xy-vec2(vObj.x>0.?.3:-.3,1.05));pc*=1.-.25*smoothstep(.05,.45,rr);}
     else if(si==7){m=tri(5.,q0.yxz*vec3(1.,3.,3.),tw.yxz);pc*=.35+1.3*m.g;gH=m.r*.0012;gR=.8;}
     else if(si==1||si==12||si==13){m=tri(6.,q0*vec3(2.,si==12?1.2:2.2,2.),tw);pc*=.62+.76*m.g;gH=m.r*(si==12?.0006:.0035);gR=si==12?.76:.7;}
     else{m=tri(7.,q0*4.,tw);pc*=.80+.4*m.g;gH=m.r*.0005;gR=.56;vec3 h=vObj;float ax=abs(h.x);
      if(h.y>1.47&&ax<.12){float r=vRnd.x,r5=fract(r*31.7);vec3 E=vec3(.0287,1.6335,.1276);float de=length(vec3(ax,h.y,h.z)-E),nz=texture(uMat,vec3(h.xy*9.,6.)).g,n2=texture(uMat,vec3(h.xy*31.+r,0.)).r;
       pc*=mix(vec3(1.),vec3(1.16,.88,.82),.5*exp(-pow(length(vec2(ax-.040,h.y-1.590))/.017,2.))+.45*exp(-pow(length(vec2(ax,h.y-1.594))/.012,2.)));
       float so=exp(-pow(length(vec2((ax-E.x)/.024,(h.y-E.y-.003)/.013)),2.));pc*=1.-.42*so*step(.1,h.z);
       float br=smoothstep(.0052,.0020,abs(h.y-(E.y+.0195+.0035*sin((ax-.010)*70.)))+(ax-.03)*.03)*smoothstep(.008,.014,ax)*smoothstep(.052,.044,ax)*step(.09,h.z);
       vec3 hc=mix(vec3(.016,.011,.008),vec3(.30,.29,.27),step(.84,r5));hc*=.6+.9*nz;
       pc=mix(pc,hc,br*(.55+.45*n2));
       float my=1.5615,lp=smoothstep(.0085,.0050,abs(h.y-my)*(1.+ax*22.))*smoothstep(.026,.020,ax)*step(.10,h.z);pc=mix(pc,pc*vec3(.92,.55,.50),lp*.75);pc*=1.-.65*smoothstep(.0016,.0004,abs(h.y-my))*smoothstep(.024,.018,ax)*step(.10,h.z);
       if(si==0){float line=mix(1.5515,1.612,smoothstep(.022,.066,ax));float bd=smoothstep(line+.009,line-.007,h.y+(nz-.5)*.012)*smoothstep(1.492,1.515,h.y)*smoothstep(.005,.035,h.z);bd=max(bd,smoothstep(.040,.030,ax)*smoothstep(1.5695,1.5725,h.y)*smoothstep(1.5845,1.5790,h.y+ax*.25)*step(.1,h.z));bd=max(bd,smoothstep(.022,.030,ax)*smoothstep(.040,.033,ax)*smoothstep(1.583,1.575,h.y)*smoothstep(1.52,1.54,h.y)*step(.07,h.z));bd*=1.-lp;float full=mix(.62,1.,smoothstep(.15,.5,r));pc=mix(pc,hc*(1.-.0*bd),bd*full*(.72+.28*n2));gH+=bd*nz*.0035;gR=mix(gR,.8,bd);}
       if(de<.0162&&h.z>.128){vec2 g=vec2(ax-.0293,h.y-1.6322);float d=length(g);vec3 ey=vec3(.62,.56,.50)*(1.-.35*smoothstep(.004,.013,abs(g.x)));vec3 ir=mix(vec3(.055,.028,.012),vec3(.09,.06,.03),n2);ey=mix(ey,ir,smoothstep(.0064,.0056,d));ey=mix(ey,vec3(.004),smoothstep(.0030,.0024,d));ey*=smoothstep(.0095,.0040,g.y);pc=ey;gR=.12;gH=0.;}
      }else pc.r*=1.03;}
     if(vRnd.y>0.){float b=0.,ap=.6;vec3 qv=vObj*9.+vRnd.x*40.;for(int i=0;i<3;i++){b+=ap*(sin(qv.x)*sin(qv.y)*sin(qv.z));qv=qv.yzx*2.13+1.7;ap*=.55;}b=smoothstep(.12,.42,b);pc=mix(pc,vec3(.13,.018,.012),b*vRnd.y*.7);pc=mix(pc,vec3(.30,.24,.17),vRnd.y*.3);}
     diffuseColor.rgb=pc*mix(.38,1.,vAo);`)
    .replace('#include <normal_fragment_maps>',`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 R1=cross(sy,normal),R2=cross(normal,sx);float dt=dot(sx,R1)*faceDirection;vec3 g=sign(dt)*(dFdx(gH)*R1+dFdy(gH)*R2);float fa=1./(1.+length(vViewPosition)*.02);normal=normalize(abs(dt)*normal-g*fa);}`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vMetal>.5?.82:0.;')
    .replace('#include <emissivemap_fragment>','if(vMetal>.5){vec3 rv=reflect(-normalize(vViewPosition),normal);float ry=(vec4(rv,0.)*viewMatrix).y;totalEmissiveRadiance+=diffuseColor.rgb*mix(uSky[1],uSky[0],smoothstep(-.25,.35,ry+(gH-.002)*30.))*1.15*vAo;}totalEmissiveRadiance+=vHi*vec3(.20,.16,.07)*(.6+.4*vAo);')
    .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=mix(.35,1.,vAo);reflectedLight.indirectSpecular*=vAo;');
  };m.customProgramCacheKey=()=>'soldier14';return m}
export const TIME={value:0};
function depthMat(){const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uAnim:{value:anim},uTime:TIME,uPal:{value:Array(15).fill(new THREE.Vector3())},uVar:{value:new THREE.Vector2()}});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VH).replace('#include <begin_vertex>',VB+'vec3 transformed=wp;')};m.customProgramCacheKey=()=>'soldierD';return m}
let DM=null;
const V=c=>{const k=new THREE.Color(c);return new THREE.Vector3(k.r,k.g,k.b)};
export const SKINS={maghreb:0xa06a45,europe:0xc08a68,sahel:0x4a2c1d,sahara:0x7c4d30};
// how mixed the clothes of an outfit are: [share of men in another wool, share in striped cloth]
const MIX={riffian:[.72,.22],riffian_hood:[.62,.40],mukahla:[.6,.2],goumier:[.12,.9],mauri:[.5,0],r_mauri:[.45,0],archer:[.5,.1],muwahhid:[.5,.12],songhai:[.4,.15],r_lancer:[.38,.1],r_gun:[.5,.15],murabit:[.16,0],r_murabit:[.16,0],jund:[.3,0],xbow:[.25,0],spearman:[.25,0],pikeman:[.3,0],footknight:[.3,0],arquebus_eu:[.35,0],r_songhai:[.35,0],r_noble:[.2,0],gunner:[.45,0]};
export const mixed=(pal,o)=>{pal.v=MIX[o];return pal};
export const TWIN={riffian_hood:'riffian',riffian:'riffian_hood'};
export function palette(col,skin,flag,coat){return[V(skin),V(0x15100d),V(col[0]),V(col[1]),V(col[2]),V(0xb4b4b6),V(0x4a2e1c),V(0x5d3c20),V(col[3]),V(flag),V(0x100e0d),V(0xb98a3e),V(coat||0x6a4326),V(0x17110d),V(0x8d8f94)]}
// one batch = one outfit in one palette
export class Batch{
  constructor(scene,mesh,pal,cap){const g=geos[mesh];if(!g)throw new Error('mesh '+mesh);this.cls=g.cls;this.cap=cap;this.lod=[];this.pal=pal;DM=DM||depthMat();
    const mat=soldierMaterial(pal);
    for(const l of['l0','l1','l2','l3']){if(!g[l]){this.lod.push(null);continue}const ig=new THREE.InstancedBufferGeometry();ig.index=g[l].index;for(const k in g[l].attributes)ig.setAttribute(k,g[l].attributes[k]);
      const at={};for(const k of['iPos','iAnim','iMisc']){at[k]=new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4);at[k].setUsage(THREE.DynamicDrawUsage);ig.setAttribute(k,at[k])}
      ig.instanceCount=0;const me=new THREE.Mesh(ig,mat);me.frustumCulled=false;me.castShadow=(l==='l1'||l==='l3')&&Q.name==='high';me.receiveShadow=true;me.customDepthMaterial=DM;me.matrixAutoUpdate=false;scene.add(me);this.lod.push({me,ig,at,n:0})}
    // near men cast shadows through a light copy of the far mesh
    this.sg=[];for(const i of[0,2]){if(!this.lod[i])continue;const s0=new THREE.InstancedBufferGeometry();s0.index=g.l1.index;for(const k in g.l1.attributes)s0.setAttribute(k,g.l1.attributes[k]);for(const k in this.lod[i].at)s0.setAttribute(k,this.lod[i].at[k]);const h=new THREE.Mesh(s0,new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}));h.frustumCulled=false;h.castShadow=true;h.customDepthMaterial=DM;h.matrixAutoUpdate=false;h.layers.set(1);scene.add(h);this.sg.push([h,s0,this.lod[i]])}this.scene=scene}
  begin(){for(const o of this.lod)if(o)o.n=0}
  add(l,x,y,z,yaw,rowA,rowB,mix,scale,rnd,hi,blood){const o=this.lod[l]||this.lod[l===3?1:0];let i=o.n;if(i>=this.cap)return;o.n++;i*=4;const p=o.at.iPos.array,a=o.at.iAnim.array,m=o.at.iMisc.array;p[i]=x;p[i+1]=y;p[i+2]=z;p[i+3]=yaw;a[i]=rowA;a[i+1]=rowB;a[i+2]=mix;a[i+3]=scale;m[i]=rnd;m[i+1]=hi;m[i+2]=blood;m[i+3]=0}
  end(){for(const o of this.lod){if(!o)continue;o.ig.instanceCount=o.n;o.me.visible=o.n>0;if(o.n)for(const k in o.at){o.at[k].clearUpdateRanges();o.at[k].addUpdateRange(0,o.n*4);o.at[k].needsUpdate=true}}for(const[h,g,o]of this.sg){g.instanceCount=o.n;h.visible=o.n>0}}
  dispose(){for(const o of this.lod){if(!o)continue;this.scene.remove(o.me);o.ig.dispose();o.me.material.dispose()}for(const[h,g]of this.sg){this.scene.remove(h);g.dispose()}}
}
export const clipLen=(cls,c)=>cls===HORSE?HLEN[c]:LEN[c],loops=c=>LOOP[c];
// row pair for a clip at time t; out=[rowA,rowB,mix]
export function rows(cls,c,t,out){const L=clipLen(cls,c),b=c===12?2112+Math.min(cls,8)*N:(cls*NC+c)*N;let f=t/L*N;if(LOOP[c]){f=((f%N)+N)%N;const i=Math.floor(f);out[0]=b+i;out[1]=b+(i+1)%N;out[2]=f-i}else{f=Math.min(Math.max(f,0)*(N-1)/N,N-1.001);const i=Math.floor(f);out[0]=b+i;out[1]=b+i+1;out[2]=f-i}return out}
export const meshCls=k=>geos[k].cls;
