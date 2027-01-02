// Gare Tanger Ville: the old hall of 2003 and the new one of 2018. Runs in its own worker, so it stays smooth.
import * as T from '../lib/three/build/three.module.js';
const VS=`attribute vec4 q0;attribute vec4 q1;uniform vec3 plo,psp;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform float KV;
void main(){vec4 w=vec4(plo+q0.xyz/65535.*psp,1.);vW=w.xyz;float a=floor(q0.w/256.),b=q0.w-a*256.;vec2 o=vec2(a,b)/255.*2.-1.;vec3 n=vec3(o.x,1.-abs(o.x)-abs(o.y),o.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);vN=normalize(n);vU=q1.xy/65535.;
#ifdef COD
float r=floor(q1.x/256.),h=floor(q1.y/256.);vC=vec4(r,q1.x-r*256.,h,q1.y-h*256.);vC.rgb=pow(vC.rgb/255.,vec3(2.2));
#endif
vL=q1.zw/vec2(32767.,65535.);vP=vec4(0.);if(q1.z>=32768.){float a_=q1.z-32768.,h_=floor(a_/256.),b_=floor(q1.w/256.),g_=h_*8.+floor((q1.w-b_*256.)/32.);vP=vec4(max(vec3(g_+(a_-h_*256.-128.)*2.,g_,g_+(b_-128.)*2.),0.)/1023.,1.);vP.rgb=pow(vP.rgb,vec3(2.2))*KV;}gl_Position=projectionMatrix*modelViewMatrix*w;}`;
const ST=`attribute vec2 so;uniform float tm;uniform vec4 es;varying vec3 vW,vN;varying vec2 vU,vL;varying vec4 vC,vP;
void main(){float Le=es.w,h=mod(so.x+(so.y>0.?1.:-1.)*tm*.5,Le),x=es.x-.55+h,t=clamp((x-es.x)/(es.y-es.x),0.,1.),g=.57735,y=-(x-es.x)*g;float e0=x-es.x,e1=es.y-x;y=e0<.5?-g*pow(max(e0+.5,0.),2.)*.5:e1<.5?es.z+g*pow(max(e1+.5,0.),2.)*.5:y;y=min(y,0.);vec3 p=position;vU=uv;vN=normal;vec4 w=vec4(p.x+x,p.y+y,p.z+(so.y>0.?-6.05:-7.95),1.);vW=w.xyz;vL=vec2(0.);vC=vec4(.05,.05,.052,8.);vP=vec4(vec3(1.3,1.22,1.05)*mix(.55,1.,smoothstep(.0,.5,abs(t-.5))),1.);gl_Position=projectionMatrix*modelViewMatrix*w;}`;
const FS=`precision highp float;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform sampler2D map,lmap,nz;uniform samplerCube env;uniform vec3 cam,eC,eA,eB;uniform float K,lin,refl,ex,mY;uniform vec2 res;uniform sampler2D mir;uniform mat4 mVP;
vec3 L3(vec3 c){return c*(c*(c*.305306+.682171)+.012523);}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
uniform sampler2D rel,skym;
vec3 bmp(vec3 n,float h,float k,float d){vec3 dx=dFdx(vW),dy=dFdy(vW);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,n),r2=cross(n,dx);float t=dot(dx,r1);vec3 g=sign(t)*(hx*r1+hy*r2)*k;return normalize(abs(t)*n-g);}
#define BUMP(k) N=bmp(N,rl.r,k*(1.-smoothstep(45.,90.,dist)*.5),dist)
vec3 film(vec3 c){c=max(c,0.);return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
vec3 box(vec3 r,float l){vec3 q=max((eA-vW)/r,(eB-vW)/r);float t=min(q.x,min(q.y,q.z));bool in_=all(greaterThan(vW,eA-.5))&&all(lessThan(vW,eB+.5));return min(textureLod(env,in_&&t>0.?vW+r*t-eC:r,l).rgb,vec3(9.));}
vec3 joint(vec2 p,float s,float w,float d){vec2 q=fract(p/s)-.5,f=abs(q);float b=(w*2.2+.0012)/s;vec2 e=smoothstep(.5-b,.5-w*.4/s,f)*sign(q)*(1.-smoothstep(1.2,5.,d));return vec3(e.x,0.,e.y);}
vec4 tile(vec2 p,float s,float w){vec2 q=p/s,i=floor(q),f=abs(fract(q)-.5),fw=fwidth(q)+1e-5;float e=max(f.x,f.y),a=.5-w/s,m=smoothstep(a-max(fw.x,fw.y),a+max(fw.x,fw.y)*.6,e);m*=min(1.,w/s*3./max(fw.x+fw.y,1e-4)+.0);return vec4(m,h1(i+.5),h1(i+7.3),e);}
// old chewing gum, trodden flat: a few dark rounds
float gum(vec2 p){vec2 q=p/.43,i=floor(q);float g=0.;for(int k=0;k<2;k++){vec2 j_=i+vec2(float(k)*17.,float(k)*31.);vec2 c=vec2(h1(j_),h1(j_+3.7))*.7+.15;float r=.020+.030*h1(j_+9.1);g=max(g,smoothstep(r,r*.55,length(fract(q)-c))*step(.52,h1(j_+5.3)));}return g;}
const float ex0=.95;
void main(){vec3 N=normalize(vN),V=cam-vW;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 L=vP.a>.5?vP.rgb:L3(texture2D(lmap,vL).rgb)*K,a=vec3(.5),c;float al=1.,f0=.04,ro=.4,met=0.,F9=.96,wob=0.;L=mix(vec3(dot(L,vec3(.33,.55,.12))),L,.95);
 vec2 W2=abs(N.x)>.5?vW.zy:vW.xy,P2=vW.xz;float near=1.-smoothstep(3.,9.,dist);
#ifdef RELB
 vec3 rl=texture2D(rel,vU).rgb;
#endif
#ifdef ST
 {vec2 p=abs(N.y)>.75?vW.xz:vec2(W2.x,vW.y);vec2 g=vec2(.92,.60);vec2 q=p/g,i=floor(q),f=min(fract(q),1.-fract(q))*g;float e=min(f.x,f.y),fw=max(fwidth(p.x),fwidth(p.y))+1e-4,j_=(1.-smoothstep(.0015,.0015+max(fw,.002),e))*min(1.,.005/fw);vec4 n1=texture2D(nz,p*.15+i*.21),n2=texture2D(nz,p*vec2(.5,2.1)+i*.13),n3=texture2D(nz,p*3.1);
  a=mix(vec3(.600,.490,.350),vec3(.720,.620,.470),clamp(h1(i)*.55+.6*(n1.g-.25),0.,1.))*(.94+.10*n3.g);a=mix(a,a*vec3(.84,.74,.60),smoothstep(.55,.75,n2.g)*.5);a=mix(a,a*.5,j_*.7);ro=.16+.12*n3.g;f0=.05;N=normalize(N+(vec3(n3.g,n3.b,n1.g)-.5)*.010*near);}
#endif
#ifdef RLF
 {a=vec3(.62,.52,.375)*mix(.34,1.04,rl.g)*(.93+.10*rl.r);a=mix(a,a*vec3(1.02,.95,.80),1.-rl.g);BUMP(BH);ro=.6;f0=.03;}
#endif
#ifdef ROS
 {vec4 n1=texture2D(nz,vW.xz*.3);a=vec3(.815,.805,.775)*(.98+.03*n1.g);float up_=-N.y;a*=mix(.78,1.03,smoothstep(.30,.98,up_))*(1.+.16*N.x+.10*N.z);ro=.7;f0=.02;}
#endif
#ifdef BZP
 {a=vec3(.17,.145,.095)*mix(.35,1.35,rl.r)*mix(.6,1.,rl.g);a=mix(a,vec3(.022,.021,.018),rl.b*.8);BUMP(.05);met=.6;ro=.42;}
#endif
#ifdef MARB
 {vec2 p=abs(N.y)>.7?P2:vec2(W2.x+W2.y*0.+vW.z*step(abs(N.x),.5)*.0,vW.y);vec4 n1=texture2D(nz,p*.31+.3),n2=texture2D(nz,p*vec2(.7,1.0)+n1.g*.25),n4=texture2D(nz,p*2.9);float v=abs(n2.g-.5),v2=abs(n2.b+.2*n4.g-.58);a=mix(vec3(.300,.095,.050),vec3(.480,.190,.110),clamp(n1.g*.8+.3*n4.b-.1,0.,1.));a=mix(a,vec3(.72,.52,.40),(1.-smoothstep(.0,.020,v))*.60);a=mix(a,vec3(.16,.05,.03),(1.-smoothstep(0.,.014,v2))*.5);ro=.11+.08*n4.g;f0=.05;N=normalize(N+(vec3(n4.g,n4.b,n1.g)-.5)*.010*near);}
#endif
#ifdef STRP
 {float y=vW.y/.2085,i=floor(y),f=fract(y);float fw=fwidth(vW.y)+1e-4;float w_=W2.x;vec4 n1=texture2D(nz,vec2(w_*.25,i*.37)),n2=texture2D(nz,vec2(w_*.9,vW.y*2.)+i*.2),n4=texture2D(nz,vec2(w_,vW.y)*3.1);float od=mod(i,2.);float k=h1(vec2(floor(w_/.9+.5*od),i));
  vec3 br=mix(vec3(.130,.058,.040),vec3(.215,.100,.070),clamp(.5*k+.6*(n2.g-.2),0.,1.)),cr=mix(vec3(.480,.360,.265),vec3(.610,.480,.370),clamp(.5*k+.6*(n2.g-.2),0.,1.));float s_=clamp((fract(vW.y/.417)-.0)/max(fw/.417,.004),0.,1.)*clamp((.5-fract(vW.y/.417))/max(fw/.417,.004)+.5,0.,1.);a=mix(br,cr,s_)*(.94+.10*n4.g);float jy=min(f,1.-f)*.2085,jx=abs(fract(w_/.9+.5*od)-.5);jx=(.5-jx)*.9;float j_=(1.-smoothstep(.0015,.0015+max(fw,.002),min(jx,jy)))*min(1.,.005/fw);a=mix(a,a*.6,j_*.6);ro=.14+.10*n4.g;f0=.05;N=normalize(N+(vec3(n4.g,n4.b,n1.g)-.5)*.010*near);}
#endif
#ifdef MF
 {vec2 p=vW.xz;vec4 n1=texture2D(nz,p*.05),n2=texture2D(nz,p*.8),n3=texture2D(nz,p*5.3);float fw=fwidth(p.x)+fwidth(p.y)+1e-4,cf=1.-smoothstep(1.,5.,dist);float ch=h1(floor(p/.009)),c2=h1(floor(p/.021)+3.);
  vec2 k=vec2(73.15,74.5),h=vec2(6.25,22.8);vec2 dq=abs(p-k)-h;float d=max(dq.x,dq.y);float aa=max(fw,.004);
  vec2 g=vec2(1.2,.6);float ry=floor(p.y/g.y);vec2 q=vec2(p.x/g.x+.5*mod(ry,2.),p.y/g.y),i=floor(q),f=min(fract(q),1.-fract(q))*g;float e=min(f.x,f.y);
  a=vec3(.385,.382,.376)*(.93+.10*h1(i))*(.92+.16*n1.g);a*=.95+.10*n2.g;a=mix(a,a*mix(.62,1.30,ch),.34*cf);a=mix(a,vec3(.16),step(.90,c2)*.34*cf);a=mix(a,vec3(.74),step(c2,.06)*.25*cf);ro=.10+.07*n2.g;
  vec2 lp=abs(mod(p-vec2(67.1,103.)+5.75,11.5)-5.75);float ln=1.-smoothstep(.85-aa,.85+aa,min(lp.x,lp.y)),sq=(1.-smoothstep(.85-aa,.85+aa,max(lp.x,lp.y)));a=mix(a,vec3(.300,.300,.300)*(.72+.56*mix(.5,ch,cf))*(.9+.2*n2.b),ln*.85);ro=mix(ro,.42,ln);a=mix(a,vec3(.018,.018,.019),sq);ro=mix(ro,.07,sq);
  float ou=1.-smoothstep(1.15-aa,1.15+aa,d),in_=1.-smoothstep(-aa,aa,d);a=mix(a,vec3(.020,.020,.021)*(.8+.5*n2.g),ou);ro=mix(ro,.07,ou);
  {vec2 g2=vec2(1.5,.30);float r2=floor(p.y/g2.y);vec2 q2=vec2(p.x/g2.x+h1(vec2(r2,2.))*.7,p.y/g2.y),i2=floor(q2),f2=min(fract(q2),1.-fract(q2))*g2;vec4 v1=texture2D(nz,p*vec2(.35,2.6)+i2*.17);vec3 b=mix(vec3(.440,.412,.372),vec3(.565,.535,.490),clamp(h1(i2)*.6+.5*(v1.g-.3),0.,1.))*(.95+.1*n2.g);a=mix(a,b,in_);ro=mix(ro,.20+.10*v1.b,in_);e=mix(e,min(f2.x,f2.y),step(.5,in_));}
  float j_=(1.-smoothstep(.0018,.0018+max(fw,.002),e))*min(1.,.006/fw);a=mix(a,mix(a*.55,vec3(.55),.25),j_*.7*(1.-step(.5,ou)*(1.-step(.5,in_))));f0=.05;N=normalize(N+(vec3(n2.g,n2.b,n1.g)-.5)*.008*near);}
#endif
#ifdef GUA
 {float bz=step(abs(N.x),abs(N.z)),cz=vW.z>49.3?52.98+2.7:44.43;vec2 c_=vec2(vW.x-41.9,vW.z-(vW.z>52.8?55.68:44.43));float t=bz>.5?atan(c_.y/4.2,max(vW.y+3.95,.0)/2.3+1e-3):atan(c_.x/4.2,max(vW.y+3.95,.0)/2.3+1e-3);vec2 p=bz>.5?vec2(c_.x,t*4.1):vec2(t*4.1,c_.y);p=vec2(p.x+p.y,p.y-p.x)*.7071/.155;
  vec2 i=floor(p),f=p-i;float k=mod(i.x-i.y,4.);vec2 id,l,sz;if(k<1.5){id=vec2(i.x-k,i.y);l=vec2(f.x+k,f.y);sz=vec2(2.,1.);}else{float u=k<2.5?1.:0.;id=vec2(i.x,i.y-u)+.37;l=vec2(f.x,f.y+u);sz=vec2(1.,2.);}
  vec2 m_=min(l,sz-l)*.155;float e=min(m_.x,m_.y),fw=max(fwidth(p.x),fwidth(p.y))*.155+1e-4,w=.0075,j_=(1.-smoothstep(w,w+max(fw,.003),e))*min(1.,.024/fw);float h=h1(id),h2=h1(id+5.1);vec4 n1=texture2D(nz,vW.xz*.09+.3),n2=texture2D(nz,p*.42+id*.13);
  a=mix(vec3(.430,.325,.225),vec3(.600,.480,.350),h);a=mix(a,vec3(.500,.445,.375),h2*h2*.55);a*=.86+.24*n2.g;a*=.88+.22*n1.g;a=mix(a,vec3(.700,.625,.505)*(.85+.25*n2.b),j_*.88);ro=mix(.38+.18*n2.b,.8,j_);f0=.045;
  float ed=smoothstep(w,w+.02,e);N=normalize(N+(vec3(h1(id+2.)-.5,0.,h1(id+3.)-.5)*.055+(vec3(n2.g,n2.b,n2.r)-.5)*.03*near)*ed);}
#endif
#ifdef TZ
 {vec4 n1=texture2D(nz,vW.xz*.1);a=vec3(.690,.685,.670)*(.97+.05*n1.g);if(vW.y>4.&&vW.y<14.&&N.y<-.5&&vW.z<39.){vec2 q=abs(fract(vW.xz/1.2)-.5)*1.2;float fw=fwidth(vW.x)+fwidth(vW.z)+1e-4;a=mix(vec3(.70,.67,.61),vec3(.42,.40,.36),(1.-smoothstep(.004,.004+fw,.6-max(q.x,q.y)))*min(1.,.016/fw)*.8);}ro=.6;f0=.025;}
#endif
#ifdef QT
 {float u=abs(N.y)>.7?vW.x:W2.x,pt=.064,x=u/pt,i=floor(x),f=abs(fract(x)-.5)*2.,fw=fwidth(x)*2.+1e-4;float gp=smoothstep(.72-fw,.72+fw,f)*min(1.,.8/fw);float k=h1(vec2(i,3.)),k2=h1(vec2(floor(u/1.28),7.));vec4 w1=texture2D(nz,vec2(u*9.,vW.y*.55)+k),w2=texture2D(nz,vec2(u*30.,vW.y*1.1)+k);a=mix(vec3(.560,.350,.165),vec3(.720,.490,.260),clamp(.45*k+.4*w1.g+.15*k2,0.,1.))*(.86+.22*w2.b);a*=mix(1.,.16,gp);ro=.42+.2*w2.g;f0=.04*(1.-gp);float sl=(fract(x)-.5)*2.;vec3 tx=abs(N.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.);N=normalize(N+tx*sl*abs(sl)*.35*(1.-smoothstep(4.,14.,dist)));}
#endif
#ifdef TRV
 {vec2 p=vW.xz;vec4 n1=texture2D(nz,p*.08),n2=texture2D(nz,p*.9),n3=texture2D(nz,p*vec2(.5,.35)+n1.g*.2),n4=texture2D(nz,p*2.7);float fw=fwidth(p.x)+fwidth(p.y)+1e-4,aa=max(fw,.003),cf=1.-smoothstep(1.,5.,dist),ch=h1(floor(p/.010));float vn=abs(n3.g-.5);
  vec3 bg=vec3(.545,.455,.350)*(.92+.16*n1.g);bg=mix(bg,bg*mix(.55,1.35,ch),.36*cf);vec3 rd=vec3(.330,.115,.062)*(.75+.5*n2.g);rd=mix(rd,vec3(.62,.42,.30),(1.-smoothstep(0.,.022,vn))*.55);vec3 bk=vec3(.024,.030,.028),gn=vec3(.020,.060,.045)*(.7+.7*n2.g);gn=mix(gn,vec3(.20,.30,.25),(1.-smoothstep(0.,.018,abs(n3.b-.5)))*.35);vec3 cr=vec3(.800,.715,.580)*(.94+.10*n2.g);cr=mix(cr,cr*vec3(.86,.76,.62),(1.-smoothstep(0.,.03,vn))*.45);
  a=bg;ro=.13;vec2 o=vec2(75.,22.5),b=vec2(5.315,5.45);vec2 q=p-vec2(67.03,11.6);vec2 m_=abs(mod(q+b*.5,b)-b*.5);float l=min(m_.x,m_.y);float w1=.52,w2=.70;a=mix(a,bk,1.-smoothstep(w2-aa,w2+aa,l));a=mix(a,rd*.72,1.-smoothstep(w1-aa,w1+aa,l));a=mix(a,bk,1.-smoothstep(w2-aa,w2+aa,max(m_.x,m_.y)));
  if(l>w2+.2){vec2 t=mod(q,b)-w2-.35;vec2 ce=vec2(1.28,.92),ti=floor(t/ce),tf=fract(t/ce)*ce;bool on=q.x<0.||q.x>15.94||q.y<0.;if(on&&mod(ti.x+ti.y,2.)<.5&&tf.y<.20&&tf.x<.66){float k=mod(tf.x,.22);float tr=step(abs(k-.11),.11*(1.-tf.y/.20));a=mix(a,bk,tr*step(.012,tf.y));}}
  vec2 c=p-vec2(74.7,20.2);float r=length(c);if(r<5.96){a=gn;if(r<5.62&&r>4.80)a=rd;if(r<4.52)a=cr;a=mix(a,gn,smoothstep(4.52-aa,4.52+aa,r)*(1.-smoothstep(4.80-aa,4.80+aa,r)));
   float th=atan(c.y,c.x)+.20;float bd=0.;if(r<4.5)for(int k=0;k<8;k++){float an=float(k)*.7853982-.20;vec2 d=vec2(cos(an),sin(an));float u=dot(c,d),v=abs(dot(c,vec2(-d.y,d.x)));float rr=length(vec2(u-1.72,v+1.40));float e=rr-2.95;if(u>-.9&&u<4.35)bd=max(bd,(1.-smoothstep(-aa,aa,e))*smoothstep(-.27-aa,-.27+aa,e));}
   if(r<4.5)a=mix(a,rd*1.15,bd);float sa=abs(mod(th*8./6.2831853*2.,2.)-1.);float sr=mix(.62,1.02,sa);if(r<1.1)a=mix(a,gn,1.-smoothstep(sr-aa,sr+aa,r));}
  ro=.10+.08*n2.g;f0=.05;N=normalize(N+(vec3(n2.g,n2.b,n1.g)-.5)*.010*near);}
#endif
#ifdef PL
 {vec4 n1=texture2D(nz,vW.xz*.12+vW.y*.1);a=vec3(.800,.785,.745)*(.97+.05*n1.g);ro=.62;f0=.025;}
#endif
#ifdef SKY
 {vec3 t=texture2D(skym,vU).rgb;t=mix(vec3(dot(t,vec3(.3,.6,.1))),t,1.04);c=L3(t)*1.18/max(1.001-.72*L3(t),.12)*.66/ex0;gl_FragColor=vec4(lin<.5?pow(film(c*ex),vec3(.4545)):c,1.);return;}
#endif
#ifdef CUT
 {vec2 uv=vU;float t=texture2D(map,uv).g,w_=fwidth(t)*.7+.05;al=smoothstep(.46-w_,.46+w_,t);if(al<.03)discard;vec4 n=texture2D(nz,W2*1.7);a=vec3(.400,.455,.445)*(.88+.2*n.g);f0=.10;ro=.38;}
#endif
#ifdef PAINT
 {float g0=floor(vC.a+.5),mt=floor(g0/32.),g=(g0-mt*32.)/31.;a=vC.rgb;vec4 n=texture2D(nz,W2*.8+P2*.3);if(mt>.5&&mt<1.5){met=1.;vec4 b=texture2D(nz,vec2(dot(vW,vec3(.31,.0,.29)),vW.y*7.+dot(vW,vec3(.0,.0,.1))));a*=1.04*(.90+.12*b.r)*(.90+.18*n.g);ro=.46-.28*g+.12*n.g;}else{vec4 n2=texture2D(nz,W2*3.1+P2*1.7);a*=.955+.07*n.g;a*=1.-.06*near*smoothstep(.55,.8,n2.b);f0=.045*smoothstep(.0,.35,g);ro=.75-.58*g+.08*n2.g;N=normalize(N+(vec3(n2.g,n2.b,n.g)-.5)*.016*near*g);}}
#endif
#ifdef STEP_
 {float gr=abs(fract(vW.z/.0135)-.5)*2.,fd=1.-smoothstep(1.5,5.,dist);a=N.y>.5?vec3(.055)*mix(.8,mix(.15,1.5,smoothstep(.35,.6,gr)),fd):vec3(.045)*mix(.8,mix(.3,1.3,gr),fd);if(N.y>.5&&(vU.x>.94||vU.y<.035||vU.y>.965))a=vec3(.55,.36,.04);met=0.;f0=.06;ro=.35;}
#endif
#ifdef SIGN
 a=L3(texture2D(map,vU).rgb);f0=.04;ro=.25;
#endif
#ifdef EMIS
 c=vC.rgb*vC.a/16.;gl_FragColor=vec4(lin<.5?pow(film(c*ex),vec3(.4545)):c,1.);return;
#endif
#ifdef WIN
 {vec2 p=vec2(W2.x,vW.y);float gx=abs(fract(p.x/.327+.5)-.5)*.327,fw=fwidth(p.x)+1e-4;vec4 n1=texture2D(nz,p*vec2(.055,.03)+.2),n2=texture2D(nz,floor(p/vec2(.327,.80))*.137),n3=texture2D(nz,p*vec2(.5,.9));
#if WIN==1
 c=mix(vec3(.86,.94,1.04),vec3(.56,.74,1.0),clamp((vW.y-6.)/12.,0.,1.)*.7+.3*n1.g)*(.94+.08*n3.g)*WE;
#else
 {vec4 w1=texture2D(nz,vW.xz*.55+vec2(.11,.07)),w2=texture2D(nz,vW.xz*1.7+.3);vec3 Nw=normalize(vec3((w1.g-.5)*.16+(w2.g-.5)*.10,1.,(w1.b-.5)*.16+(w2.b-.5)*.10));float fr=.03+.97*pow(1.-clamp(dot(Nw,V),0.,1.),5.);c=vec3(.040,.075,.075)*(.5+L*.4);c+=refl>.5?box(reflect(-V,Nw),.8)*(fr+.10):vec3(.1);}
#endif
 }
#elif defined(CLK)
 c=L3(texture2D(map,vU).rgb)*1.9;
#elif defined(SIGNE)
 c=L3(texture2D(map,vU).rgb)*2.6;
#else
#ifdef GLASS
 {float F=.05+.95*pow(1.-clamp(dot(N,V),0.,1.),5.);c=refl>.5?box(reflect(-V,N),.6)*F:vec3(0.);c+=vec3(.012,.014,.015)*GA;al=GA+F*.7;}
#else
 float nv=clamp(dot(N,V),0.,1.),fr=pow(1.-nv,5.);c=a*L*(1.-met*.82);
 if(refl>.5){vec3 r=reflect(-V,N);float lv=ro*6.;vec3 R;
#ifdef FLOOR_
 if(abs(vW.y-mY)<.03){vec4 h_=mVP*vec4(vW,1.);vec2 s=h_.xy/h_.w*.5+.5+clamp(N.xz,-.12,.12)*vec2(.02,.035)*(1.-smoothstep(.8,3.5,dist));float sp=.012+ro*.055,w_=0.;R=vec3(0.);for(int i=0;i<5;i++){float f=float(i)-2.,g_=exp(-f*f*.35);R+=g_*min(textureLod(mir,vec2(s.x+(mod(float(i),2.)-.5)*sp*.35,s.y+f*sp),1.6+ro*4.+abs(f)*.4).rgb,vec3(7.));w_+=g_;}R/=w_;}else
#endif
 R=box(r,lv);if(met>.5)c+=mix(a,vec3(1.),fr*.6)*mix(R,L*.62,.22);else{float F=f0+(max(1.-ro,f0)-f0)*fr;c=c*(1.-F)+R*F*(1.-.35*ro);}}else if(met>.5)c=a*L*.62;
#endif
#endif
 if(lin<.5){vec2 q=gl_FragCoord.xy/res-.5;c=film(c*ex*(1.-.22*dot(q,q)));c=pow(c,vec3(.4545));c=mix(c,c*c*(3.-2.*c),.30);c+=(h1(gl_FragCoord.xy)-.5)*.007;}
#ifdef GLASS
 c*=1.;
#endif
 gl_FragColor=vec4(c,al);}`;
const HV=`attribute vec4 p;varying vec2 u;varying float k;void main(){u=position.xy;vec4 v=viewMatrix*vec4(p.xyz,1.);k=smoothstep(.8,4.,-v.z);v.xyz*=1.-min(.4,p.w*.4)/max(length(v.xyz),.6);v.xy+=position.xy*p.w;gl_Position=projectionMatrix*v;}`,HF=`precision highp float;varying vec2 u;varying float k;void main(){float r=length(u);if(r>1.)discard;float a=1.-r;gl_FragColor=vec4(vec3(.20,.150,.080)*a*a*a*k,1.);}`;
const M={mf:{s:'MF',fl:1},trv:{s:'TRV',fl:1},tz:{s:'TZ'},mp:{s:'MARB'},mr:{s:'STRP'},st:{s:'ST'},pl:{s:'PL'},qt:{s:'QT'},ros:{s:'ROS'},sky:{s:'SKY'},win:{s:'WIN',v:1,we:3.2},win4:{s:'WIN',v:4,we:1.},cut:{s:'CUT',tr:1},paint:{s:'PAINT',cod:1},sign:{s:'SIGN'},signe:{s:'SIGNE'},emis:{s:'EMIS',cod:1},glass:{s:'GLASS',tr:1,ga:.045}};
export async function open(cv,o,say){const A=o.base,q=o.v||'',R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;const say2=x=>say&&say(x);
 let got_=0;const pull=async u=>{for(let i=0;;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status+' '+u);const b=await r.arrayBuffer();clearTimeout(t);say2({k:'p',v:.5*++got_/5});return b}catch(e){clearTimeout(t);if(i>1)throw e}}};
 const tex=async(n,mm)=>{const b=new Blob([await pull(A+'gar-'+n+'.webp'+q)],{type:'image/webp'}),i=await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b)),t=new T.Texture(i);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.NoColorSpace;t.generateMipmaps=!!mm;t.minFilter=mm?T.LinearMipmapLinearFilter:T.LinearFilter;t.anisotropy=mm?Math.min(6,R.capabilities.getMaxAnisotropy()):1;t.needsUpdate=true;t.onUpdate=()=>{t.onUpdate=null;i.close?.()};return t};
 const[buf,lm,lm1,sg,skym]=await Promise.all([pull(A+'gar-hall.bin'+q).then(async b=>{const u=new Uint8Array(b);return u[0]===31&&u[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}),tex('lm0'),tex('lm1'),tex('signs',1),tex('sky',1)]);
 // wear and dirt: a small sheet of cloudy grain, made here
 const nz=(()=>{const n=256,d=new Uint8Array(n*n*4);let s=7;const rnd=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;const f=[8,16,4,128].map((b0,ch)=>{const v=new Float32Array(n*n);let am=1,su=0;for(let b=b0,o_=0;o_<(ch===0?1:4)&&b<=n;b*=2,o_++){const g=new Float32Array(b*b).map(()=>rnd());for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x*b/n,Y=y*b/n,i=X|0,j=Y|0;let u=X-i,w=Y-j;u=u*u*(3-2*u);w=w*w*(3-2*w);const G=(a,c)=>g[(c%b)*b+a%b];v[y*n+x]+=am*((G(i,j)*(1-u)+G(i+1,j)*u)*(1-w)+(G(i,j+1)*(1-u)+G(i+1,j+1)*u)*w)}su+=am;am*=.55}return v.map(x=>x/su)});for(let i=0;i<n*n;i++){d[i*4]=rnd()*255;d[i*4+1]=Math.max(0,Math.min(1,(f[1][i]-.5)*1.9+.5))*255;d[i*4+2]=Math.max(0,Math.min(1,(f[2][i]-.5)*1.9+.5))*255;d[i*4+3]=255}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
 const U8=new Uint8Array(buf),n=new Uint32Array(buf.slice(0,4))[0],H=JSON.parse(new TextDecoder().decode(U8.subarray(4,4+n)));let off=4+n;const v3=(x,y,z)=>new T.Vector3(x,y,z);
 const gf={c:2305,i:false,f:0};{const gl=R.getContext(),o_=gl.frontFace.bind(gl);gl.frontFace=m=>{gf.c=m;o_(gf.i?m^1:m)};gf.f=i=>{gf.i=i;gl.frontFace(gf.c)}}
 const S=new T.Scene(),mir=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),m2=new T.PerspectiveCamera(),c4=new T.Vector4(),q4=new T.Vector4();S.background=new T.Color(0x5a4c36);const cam=new T.PerspectiveCamera(70,1,.1,240);
 const EN=[[[75.,2.4,21.],[62.4,0.,.2],[89.,15.,38.]],[[64.,3.,52.5],[8.,0.,16.],[96.,14.9,75.]],[[73.,3.,99.],[56.,0.,60.],[93.,14.9,115.5]]].map(e=>({eC:{value:v3(...e[0])},eA:{value:v3(...e[1])},eB:{value:v3(...e[2])},env:{value:null}})),cubes=EN.map(()=>new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));
 const sh={plo:{value:v3(...H.lo)},psp:{value:v3(...H.sp)},KV:{value:H.kv},lin:{value:0},res:{value:new T.Vector2()},ex:{value:1},cam:{value:v3(0,0,0)},refl:{value:0},nz:{value:nz},map:{value:sg},rel:{value:sg},skym:{value:skym},mir:{value:lm},mVP:{value:new T.Matrix4()},mY:{value:0}};
 const ms=[],geos=[],meshes=[];const mk=(k,zi)=>{const d=M[k],df={[d.s]:1};if(d.cod)df.COD=1;if(d.fl)df.FLOOR_=1;if(d.def)df[d.def]=1;if(d.r)df.RELB=1;if(d.bh)df.BH=d.bh.toFixed(3);if(d.v){df.WIN=d.v;df.WE=d.we.toFixed(2)}if(k==='ros')df.RU='vec4('+H.ros.map(v=>v.toFixed(6)).join()+')';if(d.ga)df.GA=d.ga.toFixed(2);const e=EN[zi],l=['mf','trv'].includes(k)?0:1;
  const m=new T.ShaderMaterial({defines:df,vertexShader:VS,fragmentShader:FS,side:d.tr?T.DoubleSide:T.FrontSide,transparent:!!d.tr,depthWrite:!d.tr,blending:d.tr?T.CustomBlending:T.NormalBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...sh,...e,lmap:{value:l?lm1:lm},K:{value:H.k[l]}}});m.userData={k,fl:!!d.fl};ms.push(m);return m},MC={},mat=(k,z)=>MC[k+z]||(MC[k+z]=mk(k,z));
 {const nv=H.nv,a=new Uint16Array(nv*8);for(let i=0;i<8;i++){let p=0;const lo=U8.subarray(off,off+nv),hi=U8.subarray(off+nv,off+2*nv);off+=2*nv;for(let j=0;j<nv;j++){p=(p+lo[j]+(hi[j]<<8))&65535;a[j*8+i]=p}}
  const nt=H.nt,b0=U8.subarray(off,off+nt),b1=U8.subarray(off+nt,off+2*nt),b2=U8.subarray(off+2*nt,off+3*nt),ix=nv<65536?new Uint16Array(nt):new Uint32Array(nt);let p=0;for(let j=0;j<nt;j++){const z=b0[j]|b1[j]<<8|b2[j]<<16;p+=(z>>>1)^-(z&1);ix[j]=p}
  const ib=new T.InterleavedBuffer(a,8),I=new T.BufferAttribute(ix,1),q0=new T.InterleavedBufferAttribute(ib,4,0,false),q1=new T.InterleavedBufferAttribute(ib,4,4,false);for(const[b,gs]of H.p){const g=new T.BufferGeometry();g.setAttribute('q0',q0);g.setAttribute('q1',q1);g.setAttribute('position',q0);g.setIndex(I);g.boundingSphere=new T.Sphere(v3(b[0],b[1],b[2]),b[3]);const me=new T.Mesh(g,gs.map(([k,s,l],i)=>{g.addGroup(s,l,i);return mat(k,b[4])}));me.userData.z=b[4];S.add(me);meshes.push(me);geos.push(g)}}
 const HL=H.lg;
 const hg=new T.InstancedBufferGeometry();{const p=new T.PlaneGeometry(2,2);hg.setIndex(p.index);hg.setAttribute('position',p.attributes.position)}hg.instanceCount=HL.length/4;hg.setAttribute('p',new T.InstancedBufferAttribute(new Float32Array(HL),4));const hm=new T.ShaderMaterial({vertexShader:HV,fragmentShader:HF,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),halo=new T.Mesh(hg,hm);halo.frustumCulled=false;halo.renderOrder=9;halo.visible=false;S.add(halo);
 for(const e of EN)e.env.value=cubes[0].texture;
 {const seen=new Set(),Q=[];S.traverse(o=>{if(o.isMesh)for(const m of[].concat(o.material)){const id=JSON.stringify(m.defines||0);if(!seen.has(id)){seen.add(id);Q.push([o,m])}}});const all=Q.length;let done=0;const okp=m=>{const p=R.properties.get(m).currentProgram;return !p||p.isReady()};const lane=async()=>{for(let j;j=Q.shift();){const[o,m]=j,k=o===halo?o:new T.Mesh(o.geometry,m);try{R.compile(k,cam,S)}catch(e){}for(let i=0;i<3000&&!okp(m);i++)await new Promise(f=>setTimeout(f,12));done++;say2({k:'p',v:.5+.42*done/all});await new Promise(f=>setTimeout(f,0))}};await Promise.all([lane(),lane(),lane()])}
 EN.forEach((e,i)=>{const cc=new T.CubeCamera(.1,130,cubes[i]);cc.position.copy(e.eC.value);cc.updateMatrixWorld(true);sh.cam.value.copy(cc.position);sh.lin.value=1;for(const x of EN)x.env.value=cubes[(i+1)%2].texture;for(const m of ms)if(m.transparent)m.visible=false;cc.update(R,S);for(const m of ms)m.visible=true});EN.forEach((e,i)=>e.env.value=cubes[i].texture);sh.lin.value=0;
 const PI=Math.PI,AT={door:[75.6,2.2,0,.08],mid:[73.2,53.6,0,.08],n1:[30.5,18.2,0.3,.08],n2:[39.5,18.2,0.2,.08],s1:[73.2,112.6,PI,.1],s2:[67.2,112.6,PI,.1]},P={x:0,z:0,y:0,h:1.65,yaw:0,pit:0,vx:0,vz:0,ty:0,tp:0},LX=75.,ZC=60.;
 // the floor under a point, the one nearest to where the feet already are
 const floor=()=>0;
 const put=a=>{[P.x,P.z,P.yaw,P.pit]=a;P.y=floor(P.x,P.z,a[4]??0);P.eye=a[5]??null;P.ty=P.yaw;P.tp=P.pit;P.rol=a[6]||0;P.vx=P.vz=0};put(o.at&&o.at.length?o.at:AT[o.at]||AT.door);
 let was='',idle=0,jx=0,jy=0,beat=0,W=0,HH=0,live=true,l=0,qk=o.q||1,slow=0,cnt=0,exv=0,nr=null,mf=0,my=9,mp=9,mx=9e9,mz=0,me_=0;
 const size=(w,h)=>{W=w;HH=h;const x=Math.max(2,Math.round(w*qk)),y=Math.max(2,Math.round(h*qk));R.setSize(x,y,false);cam.aspect=w/h;cam.fov=o.fov||(w<h?76:62);cam.updateProjectionMatrix();mir.setSize(Math.max(64,x*.5|0),Math.max(64,y*.5|0));sh.res.value.set(x,y)};size(o.w,o.h);
 const push=()=>{for(let k=0;k<3;k++)for(const[a,b,c,d,lv]of H.col){const RD=.26;if(lv===0){if(P.y>2.2)continue}else if(lv===5){if(P.y>-1.5)continue}else if(lv===6){if(P.y>2.2||P.y<-1.2)continue}else if(lv===1){if(P.y<4.6)continue}else if(lv===3){if(P.y<1.4||P.y>4.4)continue}else if(lv===4){if(P.y>.6)continue}
  const ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((P.x-a)*ex+(P.z-b)*ez)/(ex*ex+ez*ez+1e-9))),dx=P.x-a-ex*t,dz=P.z-b-ez*t,r=Math.hypot(dx,dz);if(r<RD&&r>1e-5){P.x+=dx/r*(RD-r);P.z+=dz/r*(RD-r)}}};
 const want=()=>(P.z<39?1.2:.80)*(o.exa||1);
 const draw=()=>{const y=P.eye??P.y+P.h;exv=o.still||!exv?want():exv+(want()-exv)*.05;sh.ex.value=exv;cam.position.set(P.x,y,P.z);cam.rotation.order='YXZ';cam.rotation.set(P.pit,P.yaw+PI,P.rol||0);cam.updateMatrixWorld();sh.cam.value.copy(cam.position);
  for(const m of meshes)m.renderOrder=Math.round(Math.max(0,m.geometry.boundingSphere.center.distanceTo(cam.position)-m.geometry.boundingSphere.radius*.8)*2);
  // the floor's own picture: the room seen from under it, everything lower cut away
  const Y=0;if(P.y>-1.2&&P.pit<cam.fov*.0087+.02&&(o.still||mf++%2===0||Math.abs(P.yaw-my)+Math.abs(P.pit-mp)>.015||Math.hypot(P.x-mx,P.z-mz)+Math.abs(y-me_)>.05)){my=P.yaw;mp=P.pit;mx=P.x;mz=P.z;me_=y;m2.position.set(P.x,2*Y-y,P.z);m2.rotation.order='YXZ';m2.rotation.set(-P.pit,P.yaw+PI,-(P.rol||0));m2.updateMatrixWorld();m2.matrixWorldInverse.copy(m2.matrixWorld).invert();m2.projectionMatrix.copy(cam.projectionMatrix);const E=m2.projectionMatrix.elements;E[5]*=-1;
   {const N=v3(0,1,0).transformDirection(m2.matrixWorldInverse),P0=v3(P.x,Y+.004,P.z).applyMatrix4(m2.matrixWorldInverse);c4.set(N.x,N.y,N.z,-P0.dot(N));sh.mVP.value.multiplyMatrices(m2.projectionMatrix,m2.matrixWorldInverse);q4.set((Math.sign(c4.x)+E[8])/E[0],Math.sign(c4.y)/Math.abs(E[5])+E[9]/E[5],-1,(1+E[10])/E[14]);c4.multiplyScalar(2/c4.dot(q4));E[2]=c4.x;E[6]=c4.y;E[10]=c4.z+1;E[14]=c4.w}
   m2.projectionMatrixInverse.copy(m2.projectionMatrix).invert();sh.lin.value=1;sh.refl.value=0;sh.mir.value=lm;sh.cam.value.copy(m2.position);for(const m of ms)if(m.userData.fl||m.transparent)m.visible=false;gf.f(true);R.setRenderTarget(mir);R.clear();R.render(S,m2);gf.f(false);for(const m of ms)m.visible=true;sh.lin.value=0;sh.cam.value.copy(cam.position)}sh.mir.value=mir.texture;
  sh.refl.value=1;halo.visible=true;R.setRenderTarget(null);R.render(S,cam);halo.visible=false};
 const step=dt=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=2.9,tx=(s*-jy-c*jx)*sp,tz=(c*-jy+s*jx)*sp,k=1-Math.exp(-dt*7);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;P.x+=P.vx*dt;P.z+=P.vz*dt;
  push();const f=floor(P.x,P.z,P.y);P.y+=(f-P.y)*(1-Math.exp(-dt*18));const e=1-Math.exp(-dt*16);P.yaw+=(P.ty-P.yaw)*e;P.pit+=(P.tp-P.pit)*e;
  const n_=P.z<1.5&&P.x>62&&P.x<90?'door':P.z<17.6&&P.x<54?(P.x<35?'n1':'n2'):P.z>113.6?(P.x<70.2?'s2':'s1'):null;if(n_!==nr){nr=n_;say2({k:'near',id:n_})}};
 const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const tick=t=>{if(!live)return;const rd=(t-l)/1000,dt=Math.min(.05,Math.max(0,rd));l=t;if(t-beat>450)jx=jy=0;P.eye=null;step(dt);if(rd>0&&rd<.4){slow=slow*.94+rd*.06;if(slow>.024&&qk>.55&&cnt>60&&cnt%60===0){qk*=.85;size(W,HH)}}cnt++;const k_=P.x.toFixed(4)+P.z.toFixed(4)+P.y.toFixed(3)+P.yaw.toFixed(4)+P.pit.toFixed(4)+W+HH+qk+Math.abs(exv-want()).toFixed(2);if(k_!==was){was=k_;idle=0}else idle++;if(idle<4||cnt<30)draw();raf(tick)};
 say2({k:'p',v:.95});await new Promise(f=>setTimeout(f,0));draw();say2('ready');if(!o.still){l=performance.now();raf(tick)}
 return m=>{if(m.k==='j'){jx=m.x;jy=m.y;beat=performance.now()}else if(m.k==='l'){P.ty-=m.x;P.tp=Math.max(-1.2,Math.min(1.35,P.tp-m.y))}else if(m.k==='size')size(m.w,m.h);else if(m.k==='at'){put(m.id!=null?AT[m.id]||AT.door:m.at);if(m.fov!==undefined||m.w){o.fov=m.fov;size(m.w||W,m.h||HH)}if(o.still)draw()}else if(m.k==='walk'){for(let i=0;i<(m.n||60);i++){jx=m.x||0;jy=m.y??-1;step(1/60)}jx=jy=0;if(o.still&&m.draw)draw();return{x:P.x,z:P.z,y:P.y,yaw:P.yaw}}else if(m.k==='end'){live=false;geos.forEach(g=>g.dispose());for(const x of[mir,sg,lm,lm1,nz,skym,...cubes,hg,hm,...ms])x.dispose();R.dispose();R.forceContextLoss?.()}}}
if(typeof document==='undefined'){let f=null,w=[];self.onmessage=async e=>{const m=e.data;if(m.cv){try{f=await open(m.cv,m,x=>postMessage(x));for(const q of w)f(q)}catch(x){postMessage('bad '+x)}}else f?f(m):w.push(m)}}
