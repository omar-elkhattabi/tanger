// Renderer, asset loading and quality settings
import * as THREE from 'three';
export const A='assets/';
// a firmer film look: deeper contrast and fuller colour than plain AgX
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('color = AgXOutsetMatrix * color;','color=pow(max(color,vec3(0.)),vec3(1.30))*1.05;float lk=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),lk+1.16*(color-lk));color*=mix(vec3(.90,.98,1.10),vec3(1.01,1.,.985),smoothstep(.10,.62,lk));color=AgXOutsetMatrix*color;');
export const Q={px:1.5,shadow:2048,men:1,grass:1,trees:1,near:55,name:'high'};
export function setQuality(n){
  const P={low:{px:1,shadow:0,grass:0,trees:.45,near:22,tstep:8},mid:{px:1.8,shadow:1024,grass:.45,trees:.75,near:28,tstep:6},high:{px:1.8,shadow:2048,grass:1,trees:1,near:60,tstep:4}}[n]||{};Object.assign(Q,P,{name:n});}
const mobile=matchMedia('(pointer:coarse)').matches;
export const isTouch=mobile;
setQuality(mobile?'mid':'high');Q.men=mobile?1.2:2;
export let R=null;
export function renderer(canvas){
  R=new THREE.WebGLRenderer({canvas,antialias:!mobile||devicePixelRatio<2.5,powerPreference:'high-performance'});
  R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.AgXToneMapping;R.toneMappingExposure=1;R.shadowMap.type=THREE.PCFShadowMap;resize();return R}
export function resize(){if(!R)return;R.setPixelRatio(Math.min(devicePixelRatio,Q.px));R.setSize(innerWidth,innerHeight,false)}
// files travel in packs, one per battlefield, material or map tile
const MIME={jpg:'image/jpeg',png:'image/png',webp:'image/webp',json:'application/json'},PK={};
const packOf=u=>{let m;return(m=u.match(/^geo\/(\w+?)(_[hlnmf])?\.\w+$/))?'g_'+m[1]:(m=u.match(/^tex\/(\w+?)(_n)?\.jpg$/))?'t_'+m[1]:u.startsWith('plant/')?'plant':(m=u.match(/^map\/t\/(\d\d)/))?'m_'+m[1]:null};
export async function blob(u){const k=packOf(u);if(!k){const r=await fetch(A+u);if(!r.ok)throw new Error('Could not load '+u);return r.blob()}
 const P=await(PK[k]=PK[k]||fetch(A+'pk/'+k+'.bin').then(async r=>{if(!r.ok)throw new Error('Could not load '+k);const b=await r.arrayBuffer(),n=new DataView(b).getUint32(0,true);return{b,o:4+n,H:JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))}}).catch(e=>{delete PK[k];throw e}));const h=P.H[u];if(!h)throw new Error('Missing '+u);if(/^[gm]_/.test(k)){P.t=(P.t||0)+1;clearTimeout(P.c);P.c=setTimeout(()=>delete PK[k],20000)}return new Blob([new Uint8Array(P.b,P.o+h[0],h[1])],{type:MIME[u.split('.').pop()]})}
export async function image(u){const b=URL.createObjectURL(await blob(u));try{return await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('Could not load '+u));i.src=b})}finally{URL.revokeObjectURL(b)}}
export const drop=re=>{for(const u in cache)if(re.test(u)){cache[u].then(t=>t.dispose()).catch(()=>{});delete cache[u]}};
const cache={};
export const tex=(u,srgb=1,rep=1)=>cache[u]||(cache[u]=image(u).then(i=>{const t=new THREE.Texture(i);t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=mobile?4:8;t.needsUpdate=true;return t}).catch(e=>{delete cache[u];throw e}));
const jc={};export const json=u=>jc[u]||(jc[u]=blob(u).then(b=>b.text()).then(JSON.parse));
// raw pixels of a lossless PNG
export async function pixels(u){
  const b=await blob(u);
  const i=await createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'});
  const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.height).data;return{w:i.width,h:i.height,d}}
export const clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const h2=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
export function noise(x,y){const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(h2(i,j),h2(i+1,j),a),lerp(h2(i,j+1),h2(i+1,j+1),a),b)}
export const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise(x,y);x=x*2.03+17;y=y*2.03+9;a*=.5}return s};
