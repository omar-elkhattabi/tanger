// contact shade, light bleed, haze and film response, all in one small chain
import * as T from 'three';
const V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const DEP='uniform sampler2D tD;uniform vec2 px;uniform mat4 iP;uniform vec2 nf;float lz(float d){return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}vec3 vp(vec2 q){float d=texture2D(tD,q).r;vec4 p=iP*vec4(q*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}\n';
export class Post{
 constructor(R,sun,touch){this.R=R;this.touch=touch;this.sun=sun;this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array([0,0,2,0,0,2]),2));this.q=new T.Mesh(g);this.q.frustumCulled=false;this.s=new T.Scene();this.s.add(this.q);
  const M=(f,u,x={})=>new T.ShaderMaterial({vertexShader:V,fragmentShader:'varying vec2 u;\n'+f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,...x});const v=x=>({value:x});
  const D={tD:v(null),px:v(new T.Vector2()),iP:v(new T.Matrix4()),nf:v(new T.Vector2(.1,1000))};this.D=D;
  this.ao=M(DEP+`uniform float pr;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float d0=texture2D(tD,u).r;if(d0>=1.){gl_FragColor=vec4(1.,1.,0.,1.);return;}vec3 P=vp(u);vec3 a=vp(u+vec2(px.x,0.))-P,b=P-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-P,d=P-vp(u-vec2(0.,px.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d;vec3 N=normalize(cross(dx,dy));
 float z=-P.z,occ=0.,w=0.,ph=ign(gl_FragCoord.xy)*6.2831;for(int i=0;i<NS;i++){float k=(float(i)+.5)/float(NS),r=mix(.05,1.,k*k)*(i%2==0?.55:1.9);float sr=min(r*pr/z,.22);float t=ph+float(i)*2.39996;vec2 o=vec2(cos(t),sin(t))*sr*vec2(px.x/px.y,1.);vec3 q=vp(u+o)-P;float l=dot(q,q);float R2=i%2==0?.6:4.4;occ+=max(0.,dot(q,N)-.02-.0015*z)/(l+.02)*smoothstep(R2,0.,l)*sqrt(l+.02);w+=1.;}
 float A=clamp(1.-2.05*occ/w,0.,1.);A=mix(A,1.,smoothstep(90.,220.,z));gl_FragColor=vec4(A,0.,z,1.);}`,{...D,pr:v(1)},{defines:{NS:touch?8:16}});
  this.bl=M(`uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,u);float s=c.r,w=1.;for(int i=1;i<=4;i++)for(int j=-1;j<=1;j+=2){vec4 q=texture2D(t,u+d*float(i*j));float k=exp(-abs(q.b-c.b)*(6./(.6+c.b*.12)))*(1.-float(i)*.15);s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,c.b,1.);}`,{t:v(null),d:v(new T.Vector2())});
  this.dn=M(`uniform sampler2D t;uniform vec2 d;uniform float th;vec3 f(vec2 q){vec3 c=min(texture2D(t,q).rgb,vec3(24.));float l=max(c.r,max(c.g,c.b));return th>0.?c*max(0.,l-th)/(l+.001):c;}void main(){gl_FragColor=vec4((f(u)*4.+f(u+d)+f(u-d)+f(u+vec2(d.x,-d.y))+f(u+vec2(-d.x,d.y)))*.125,1.);}`,{t:v(null),d:v(new T.Vector2()),th:v(0)});
  this.up=M(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);c+=texture2D(t,u+vec2(-2.*d.x,0.)).rgb+texture2D(t,u+vec2(2.*d.x,0.)).rgb+texture2D(t,u+vec2(0.,2.*d.y)).rgb+texture2D(t,u+vec2(0.,-2.*d.y)).rgb;c+=2.*(texture2D(t,u+d).rgb+texture2D(t,u-d).rgb+texture2D(t,u+vec2(d.x,-d.y)).rgb+texture2D(t,u+vec2(-d.x,d.y)).rgb);gl_FragColor=vec4(c/12.,1.);}`,{t:v(null),d:v(new T.Vector2())},{blending:T.AdditiveBlending,transparent:true});
  this.fin=M(DEP+`uniform sampler2D tC,tA,tB;uniform vec3 S;uniform mat4 cw;uniform float ex;
vec3 gt(vec3 x){const float P=1.,a=1.02,m=.24,l=.36,c=1.2,b=0.;float l0=(P-m)*l/a,S0=m+l0,S1=m+a*l0,C2=a*P/(P-S1);vec3 w0=1.-smoothstep(0.,m,x),w2=step(m+l0,x),w1=1.-w0-w2;return m*pow(x/m,vec3(c))*w0+(m+a*(x-m))*w1+(P-(P-S1)*exp(-C2*(x-S0)/P))*w2;}
void main(){vec3 c=texture2D(tC,u).rgb;float d=texture2D(tD,u).r;vec3 P=vp(u);float z=length(P);vec3 rd=normalize((cw*vec4(P,0.)).xyz);
 vec3 a4=texture2D(tA,u).rgb;float ao=a4.r;float lum=dot(c,vec3(.3,.6,.1));ao=mix(ao,1.,smoothstep(1.2,4.,lum)*.5);c*=d<1.?mix(vec3(1.),vec3(ao,ao*1.0,ao),1.):vec3(1.);
 float sd=max(0.,dot(rd,S));vec3 hz=mix(vec3(.62,.78,.98),vec3(1.7,1.42,1.08),pow(sd,5.)*.85)*1.05;if(d<1.){float f=.93*(1.-exp(-max(0.,z-12.)*.0010));c=mix(c,hz,f);}else c*=1.;
 c+=texture2D(tB,u).rgb*.055;c+=vec3(1.,.82,.58)*pow(sd,10.)*.05;
 c*=ex;c=gt(max(c,0.));float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.10);c=mix(c,c*vec3(1.025,1.,.955),smoothstep(.25,.95,g));c=mix(c*vec3(.965,.995,1.05),c,smoothstep(0.,.35,g));
 vec2 q=u-.5;c*=1.-.34*dot(q,q);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
 float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));c+=(n-.5)*.012;gl_FragColor=vec4(c,1.);}`,{...D,tC:v(null),tA:v(null),tB:v(null),S:v(sun),cw:v(new T.Matrix4()),ex:v(.78)});
  this.size()}
 size(){for(const k of['rt','a','b'])this[k]?.dispose();this.bm?.forEach(t=>t.dispose());const s=this.R.getDrawingBufferSize(new T.Vector2()),h=T.HalfFloatType,o={type:h,depthBuffer:false};this.w=s.x;this.h=s.y;
  this.rt=new T.WebGLRenderTarget(s.x,s.y,{type:h,samples:4});this.rt.depthTexture=new T.DepthTexture(s.x,s.y,T.UnsignedIntType);const k=this.touch?.5:.6,aw=Math.ceil(s.x*k),ah=Math.ceil(s.y*k);this.a=new T.WebGLRenderTarget(aw,ah,o);this.b=new T.WebGLRenderTarget(aw,ah,o);this.bm=[];for(let i=2;i<=32;i*=2)this.bm.push(new T.WebGLRenderTarget(Math.ceil(s.x/i),Math.ceil(s.y/i),o))}
 pass(m,t){this.q.material=m;this.R.setRenderTarget(t);this.R.render(this.s,this.cam)}
 render(scene,cam){const R=this.R,D=this.D,sh=R.shadowMap.autoUpdate;R.setRenderTarget(this.rt);R.render(scene,cam);R.shadowMap.autoUpdate=false;const ac=R.autoClear;R.autoClear=true;D.tD.value=this.rt.depthTexture;D.px.value.set(1/this.a.width,1/this.a.height);D.iP.value.copy(cam.projectionMatrixInverse);D.nf.value.set(cam.near,cam.far);this.ao.uniforms.pr.value=cam.projectionMatrix.elements[5]*.5;this.pass(this.ao,this.a);
  const b=this.bl.uniforms;b.t.value=this.a.texture;b.d.value.set(1/this.a.width,0);this.pass(this.bl,this.b);b.t.value=this.b.texture;b.d.value.set(0,1/this.a.height);this.pass(this.bl,this.a);
  let src=this.rt;const d=this.dn.uniforms;this.bm.forEach((t,i)=>{d.t.value=src.texture;d.d.value.set(.5/t.width,.5/t.height);d.th.value=i?0:1.7;this.pass(this.dn,t);src=t});R.autoClear=false;const u=this.up.uniforms;for(let i=this.bm.length-1;i>0;i--){u.t.value=this.bm[i].texture;u.d.value.set(.5/this.bm[i].width,.5/this.bm[i].height);this.pass(this.up,this.bm[i-1])}R.autoClear=true;
  const f=this.fin.uniforms;f.tC.value=this.rt.texture;f.tA.value=this.a.texture;f.tB.value=this.bm[0].texture;f.cw.value.copy(cam.matrixWorld);this.pass(this.fin,null);R.autoClear=ac;R.shadowMap.autoUpdate=sh}
}
