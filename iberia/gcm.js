// Grand Central Madison: the Long Island Rail Road's concourse under Vanderbilt Avenue. Runs in its own worker, so it stays smooth.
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
vec3 film(vec3 c){c*=vec3(.975,1.,1.085);c=max(c,0.);return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
vec3 box(vec3 r,float l){vec3 q=max((eA-vW)/r,(eB-vW)/r);float t=min(q.x,min(q.y,q.z));bool in_=all(greaterThan(vW,eA-.5))&&all(lessThan(vW,eB+.5));return min(textureLod(env,in_&&t>0.?vW+r*t-eC:r,l).rgb,vec3(9.));}
vec3 joint(vec2 p,float s,float w,float d){vec2 q=fract(p/s)-.5,f=abs(q);float b=(w*2.2+.0012)/s;vec2 e=smoothstep(.5-b,.5-w*.4/s,f)*sign(q)*(1.-smoothstep(1.2,5.,d));return vec3(e.x,0.,e.y);}
vec4 tile(vec2 p,float s,float w){vec2 q=p/s,i=floor(q),f=abs(fract(q)-.5),fw=fwidth(q)+1e-5;float e=max(f.x,f.y),a=.5-w/s,m=smoothstep(a-max(fw.x,fw.y),a+max(fw.x,fw.y)*.6,e);m*=min(1.,w/s*3./max(fw.x+fw.y,1e-4)+.0);return vec4(m,h1(i+.5),h1(i+7.3),e);}
// old chewing gum, trodden flat: a few dark rounds
float gum(vec2 p){vec2 q=p/.43,i=floor(q);float g=0.;for(int k=0;k<2;k++){vec2 j_=i+vec2(float(k)*17.,float(k)*31.);vec2 c=vec2(h1(j_),h1(j_+3.7))*.7+.15;float r=.020+.030*h1(j_+9.1);g=max(g,smoothstep(r,r*.55,length(fract(q)-c))*step(.52,h1(j_+5.3)));}return g;}
void main(){vec3 N=normalize(vN),V=cam-vW;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 L=vP.a>.5?vP.rgb:L3(texture2D(lmap,vL).rgb)*K,a=vec3(.5),c;float al=1.,f0=.04,ro=.4,met=0.,F9=.96,wob=0.;L=mix(vec3(dot(L,vec3(.33,.55,.12))),L,.95);
 vec2 W2=abs(N.x)>.5?vW.zy:vW.xy,P2=vW.xz;float near=1.-smoothstep(3.,9.,dist);
#ifdef RELB
 vec3 rl=texture2D(rel,vU).rgb;
#endif
#ifdef ST
 {vec2 p=W2;vec2 b=vec2(.045,.030),t=vec2(p.x/b.x+.5*floor(p.y/b.y),p.y/b.y),i=floor(t),f=fract(t);vec2 m_=min(f,1.-f)*b;float e=min(m_.x,m_.y),fw=max(fwidth(p.x),fwidth(p.y))+1e-4,far=clamp(1.-fw*18.,0.,1.),j_=(1.-smoothstep(.001,.001+max(fw,.001),e))*far;vec4 n1=texture2D(nz,p*.11),n2=texture2D(nz,p*vec2(.05,.35));float h=mix(.5,h1(i),far);a=mix(vec3(.018,.030,.150),vec3(.070,.120,.420),clamp(.55*n2.g+.35*n1.g+.5*(h-.5)+.12,0.,1.));a=mix(a,vec3(.34,.42,.66),step(.94,h)*.55*far);a*=1.-.45*j_;ro=.16;f0=.06;N=normalize(N+(vec3(h1(i+2.)-.5,h1(i+3.)-.5,h1(i+4.)-.5)*.09*far));}
#endif
#ifdef RLF
 {a=vec3(.64,.52,.37)*mix(.46,1.04,rl.g)*(.93+.10*rl.r);a=mix(a,a*vec3(1.02,.95,.80),1.-rl.g);BUMP(BH);ro=.6;f0=.03;}
#endif
#ifdef ROS
 {a=vec3(.64,.52,.37)*mix(.46,1.04,rl.g);vec2 c_=fract((vU-RU.xy)/(RU.zw-RU.xy))-.5;float r=length(c_)*2.,in_=smoothstep(.72,.68,r);a=mix(a,vec3(.36,.26,.13)*mix(.35,1.1,rl.r),in_);a=mix(a,vec3(.018,.015,.012),rl.b*in_);BUMP(BH);ro=.5;f0=.04;}
#endif
#ifdef BZP
 {a=vec3(.17,.125,.070)*mix(.50,1.35,rl.r)*mix(.55,1.,rl.g);a=mix(a,vec3(.010,.009,.008),rl.b*.95);BUMP(.05);met=.35;ro=.42;}
#endif
#ifdef MARB
 {vec2 p=W2;if(abs(N.y)>.7)p=P2;vec4 n1=texture2D(nz,p*.21+.3),n2=texture2D(nz,p*vec2(.5,1.1)+n1.g*.12),n4=texture2D(nz,p*2.7);float v=abs(n2.g-.5),v2=abs(n1.b+.25*n4.g-.62);a=mix(vec3(.480,.355,.275),vec3(.600,.475,.380),clamp(.2+.65*n1.g*.6+.4*n2.b*.6,0.,1.));a*=.95+.09*n4.g;a=mix(a,a*vec3(.72,.62,.54),(1.-smoothstep(.0,.03,v))*.40);
  float jx=abs(fract(p.x/1.62)-.5)*1.62,fw=fwidth(p.x)+1e-4;float j_=smoothstep(.81-.002-fw,.81,jx)*min(1.,.004/fw);a*=1.-.35*j_*step(abs(N.y),.7);ro=.13+.10*n4.g;f0=.05;N=normalize(N+(vec3(n4.g,n4.b,n1.g)-.5)*.010*near);}
#endif
#ifdef MF
 {vec2 p=vW.xz;vec4 n1=texture2D(nz,p*.07),n2=texture2D(nz,p*.8),n4=texture2D(nz,p*1.3);float fw=fwidth(p.x)+fwidth(p.y)+1e-4;vec3 K=vec3(.695,.665,.560),g2=vec3(.455,.440,.385),g1=vec3(.255,.248,.235),dk=vec3(.095,.093,.095);a=K;
  #define AA(d) (1.-smoothstep(-fw*.5,fw*.5,d))
  #define BX(q,c,h) max(abs((q).x-(c).x)-(h).x,abs((q).y-(c).y)-(h).y)
  bool c4=p.y<0.&&p.y>-25.,c5=p.y>62.&&p.y<92.&&p.x>-12.7,c6=p.y>133.&&p.y<163.&&p.x>-12.7;
  if(c4||c5||c6){vec2 c=c4?vec2(.6,-12.6):c5?vec2(1.2,77.):vec2(1.2,148.),q=p-c;if(!c4)q=vec2(-q.y,-q.x);else q=vec2(-q.x,q.y);vec3 tn=c4?vec3(.575,.335,.230):c5?vec3(.400,.470,.395):vec3(.300,.395,.480);float r=length(p-c);
   a=mix(a,g2,AA(abs(r-7.5)-.42));a=mix(a,c4?K:mix(K,tn,.55),AA(abs(r-5.7)-1.2)*(c4?0.:1.));
   float D=1e3;for(int k=0;k<2;k++){vec2 z=q/vec2(2.55,3.6)-vec2(k==0?-1.02:1.02,0.);float d;if(k==0||c4){vec2 e=vec2(1.05,1.3),s0=z-vec2(-.72,-.30);float h=clamp(dot(s0,e)/dot(e,e),0.,1.);d=min(min(BX(z,vec2(.33,0.),vec2(.17,1.)),BX(z,vec2(.05,-.38),vec2(.85,.15))),length(s0-e*h)-.15);d=max(d,abs(z.y)-1.);}
     else{vec2 o=z-vec2(0.,-.36);float rg=abs(length(o)-.48)-.16;if(c5){d=min(min(BX(z,vec2(.02,.84),vec2(.58,.16)),BX(z,vec2(-.46,.45),vec2(.14,.5))),max(rg,-max(-o.x-.05,-abs(o.y)+.0)*step(o.x,-.0)*9.));}else{vec2 s0=z-vec2(-.48,-.36),e=vec2(.62,1.36);float h=clamp(dot(s0,e)/dot(e,e),0.,1.);d=min(rg,max(length(s0-e*h)-.16,abs(z.y)-1.));}}
     D=min(D,d);}
   float i_=AA(D*2.6);a=mix(a,mix(tn,tn*.72,step(.5,fract((q.x+q.y)*.14))),i_*AA(r-7.9));
   if(!c4){float an=abs(p.y-c.y);a=mix(a,dk,AA(max(BX(p,vec2(-7.6,c.y-3.2),vec2(2.3,.38)),-(r-5.))) );a=mix(a,dk,AA(BX(p,vec2(-7.6,c.y+3.2),vec2(2.3,.38))));}}
  else if(p.y>6.&&p.y<134.&&abs(p.x)<7.7&&!(p.y>61.&&p.y<93.)){float z0=p.y>90.?92.9:6.3,P2_=10.45,t=(p.y-z0)/P2_,f=fract(t),k=floor(t);float u=p.x/3.05+.5*mod(k,2.)+.25,w=abs(fract(u)-.5)*2.;float g=AA((w-(1.-f))*1.5);a=mix(a,mix(g1,g2,step(.5,fract(u*.5+.25))),g);float bd=min(f,1.-f)*P2_;a=mix(a,dk*1.35,AA(bd-.36));float ed=7.6-abs(p.x);a=mix(a,g1,AA(ed-.42));}
  else if(p.y>=0.&&p.y<6.4){float s_=abs(fract(p.x/2.4+.5)-.5)*2.4;a=mix(a,g1,AA(max(s_-.20,abs(p.y-3.15)-1.9)));a=mix(a,g2,AA(abs(p.y-.45)-.45));a=mix(a,g2,AA(abs(p.y-5.8)-.45));a=mix(a,dk,AA(abs(p.y-.02)-.06));}
  else if(p.y<=-25.){float c_=abs(fract((p.y+25.)/5.2)-.5)*5.2;a=mix(a,g2,AA(c_-.42));}
  else if(p.x<-12.)a=mix(a,g2,AA(min(abs(abs(p.y-(p.y>112.?148.:77.))-6.2),9.)-.3));
  // stone chips, each batch with its own colours
  float cf=1.-smoothstep(2.,7.,dist);vec3 b=a;for(int k=0;k<3;k++){float S_=k==0?.034:k==1?.021:.013;vec2 w=p/S_+float(k)*3.7,ci=floor(w),f=fract(w)-.5;float ch=h1(ci+float(k)*9.),c2=h1(ci+5.3),c3=h1(ci+11.7),an=c2*6.283;f-=(vec2(c2,c3)-.5)*.5;f=mat2(cos(an),-sin(an),sin(an),cos(an))*f;float q_=max(abs(f.x)*(.9+.5*c3),max(abs(f.x*.5+f.y*.8),abs(f.x*.6-f.y*.9))),r_=.10+.17*c3,w_=fw/S_*.8,in_=(1.-smoothstep(r_-w_,r_+w_,q_))*clamp(1.6-fw/S_*2.,0.,1.);vec3 t_=ch>.80?b*.22+.012:ch>.70?mix(b,vec3(.33,.24,.16),.8):ch<.16?min(b*1.45+.06,vec3(.84)):b;a=mix(a,t_,in_*(k==0?.85:.75)*cf);}a=mix(a,b*.955,1.-cf);
  a*=.96+.07*n1.g;a*=mix(1.,.95,smoothstep(.5,.85,n2.b));vec2 e=abs(fract(p/vec2(2.6,2.6)+.5)-.5)*2.6;float d=min(e.x,e.y);a*=1.-.35*(1.-smoothstep(.0015,.0015+fw,d))*min(1.,.004/fw);ro=.10+.07*n4.g;f0=.045;N=normalize(N+(vec3(n4.g,n4.b,n1.g)-.5)*.005*near);}
#endif
#ifdef GUA
 {vec2 p=abs(N.y)>.7?vW.xz:vec2(W2.x+.37*floor(vW.y/1.3),vW.y);float cf=1.-smoothstep(2.5,8.,dist),fw=fwidth(p.x)+fwidth(p.y)+1e-4;vec4 n1=texture2D(nz,p*.5);a=vec3(.058,.055,.058)*(.85+.3*n1.g);for(int k=0;k<2;k++){float S_=k==0?.030:.016;vec2 w=p/S_+float(k)*3.7,ci=floor(w),f=fract(w)-.5;float ch=h1(ci+float(k)*9.),c2=h1(ci+5.3),c3=h1(ci+11.7),an=c2*6.283;f-=(vec2(c2,c3)-.5)*.5;f=mat2(cos(an),-sin(an),sin(an),cos(an))*f;float q_=max(abs(f.x)*(.9+.5*c3),max(abs(f.x*.5+f.y*.8),abs(f.x*.6-f.y*.9))),r_=.09+.15*c3,w_=fw/S_*.8,in_=(1.-smoothstep(r_-w_,r_+w_,q_))*clamp(1.6-fw/S_*2.,0.,1.);a=mix(a,ch>.72?vec3(.44,.42,.39):ch>.45?vec3(.20,.19,.18):a,in_*.8*cf);}a+=vec3(.014)*(1.-cf);ro=.16+.10*n1.b;f0=.05;}
#endif
#ifdef TZ
 {bool tn=vW.x<-20.4&&vW.y<2.0&&abs(N.y)+abs(N.z)>.72&&vW.y<2.94-(-20.-vW.x)*.25;float u=-vW.x*.866-vW.y*.5;vec2 p=tn?vec2(u,(vW.y+.5774*(-20.5-vW.x))*.866+.22*abs(vW.z-(vW.z<112.?77.:148.))):W2;vec2 b=tn?vec2(.61,.082):vec2(.31,.078);vec2 t=vec2(p.x/b.x+h1(vec2(floor(p.y/b.y),2.))*.9,p.y/b.y),i=floor(t),f=fract(t);vec2 m_=min(f,1.-f)*b;float e=min(m_.x,m_.y),fw=max(fwidth(p.x),fwidth(p.y))+1e-4,j_=(1.-smoothstep(.0015,.0015+max(fw,.002),e))*min(1.,.006/fw);float h=h1(i),far=clamp(1.-fw*12.,0.,1.);bool bl=vW.z>112.;vec3 a0=tn?(bl?vec3(.160,.300,.390):vec3(.215,.410,.265)):(bl?vec3(.070,.190,.225):vec3(.120,.265,.165)),a1=tn?(bl?vec3(.215,.370,.460):vec3(.290,.500,.345)):(bl?vec3(.110,.250,.285):vec3(.170,.335,.215));a=mix(a0,a1,mix(.5,h,far));a=mix(a,a*.62,j_*.8);ro=tn?.30:.10;f0=.05;N=normalize(N+(vec3(h1(i+2.)-.5,h1(i+3.)-.5,h1(i+4.)-.5)*.030*far)*(1.-j_));}
#endif
#ifdef QT
 {vec2 p=vW.xz;vec4 t=tile(p,.205,.005);vec4 n=texture2D(nz,p*2.3),n1=texture2D(nz,p*.13),n3=texture2D(nz,p*9.);a=mix(vec3(.270,.098,.052),vec3(.345,.140,.078),t.y)*(.84+.24*n.g)*(.90+.18*n1.g);a=mix(a,a*.72,smoothstep(.55,.8,n3.g)*.35*near);a=mix(a,vec3(.115,.075,.055),t.x*.75);a=mix(a,a*.6,gum(p)*.3);ro=.40+.22*n.b+.2*t.x;f0=.035;}
#endif
#ifdef TRV
 {vec2 p=W2;vec2 t=p/vec2(1.30,1.02),c=floor(t);float o=h1(c+3.);vec2 q=p+o*vec2(3.1,5.7);vec4 n1=texture2D(nz,q*.21),n2=texture2D(nz,q*vec2(.62,.9)+n1.g*.3),n3=texture2D(nz,q*3.1),n4=texture2D(nz,q*vec2(.3,.5)+.3);a=mix(vec3(.735,.705,.640),vec3(.815,.795,.745),smoothstep(.25,.75,n1.g*.5+n2.g*.5));float v=abs(n2.b-.5+.2*(n3.g-.5)),v2=abs(n4.g-.5+.12*(n3.b-.5));a=mix(a,vec3(.60,.55,.46),(1.-smoothstep(0.,.055,v))*.26*smoothstep(.4,.65,n1.b));a=mix(a,vec3(.64,.60,.52),(1.-smoothstep(0.,.03,v2))*.20);a*=.975+.05*o;vec2 e=abs(fract(t)-.5)*vec2(1.30,1.02);float fw=fwidth(W2.x)+fwidth(W2.y)+1e-4,d=min(.65-e.x,.51-e.y);a*=1.-.30*(1.-smoothstep(.0012,.0012+fw,d))*min(1.,.003/fw);ro=.34+.12*n3.g;f0=.035;N=normalize(N+(vec3(n3.g,n3.b,n1.g)-.5)*.008*near);}
#endif
#ifdef PL
 {vec4 n1=texture2D(nz,vW.xz*.12+vW.y*.1);a=vec3(.72,.625,.49)*(.95+.08*n1.g);ro=.55+.1*n1.b;f0=.03;}
#endif
#ifdef SKY
 {vec3 s=texture2D(skym,vU).rgb;vec4 n1=texture2D(nz,vU*vec2(5.,4.)),n2=texture2D(nz,vU*vec2(31.,23.));vec2 bq=abs(fract(vU*vec2(30.,38.))-.5);float seam=smoothstep(.49,.5,max(bq.x,bq.y));a=vec3(.027,.118,.116)*(.86+.20*n1.g)*(.94+.12*n2.g)*(1.-.10*seam);float w_=fwidth(s.r)+.04,ln=smoothstep(.80-w_,.80+w_,s.r);a=mix(a,vec3(.42,.30,.085)*(.75+.5*n2.b),ln*.55);a=mix(a,vec3(.62,.50,.22),s.g*.75);L+=vec3(1.6,1.35,.8)*s.g*s.g*s.g*.9;ro=.7;f0=.02;}
#endif
#ifdef CUT
 {float t=texture2D(map,vU).g,w_=fwidth(t)*.7+.05;al=smoothstep(.40-w_,.40+w_,t)*.9;if(al<.02)discard;a=vec3(.011,.012,.018);f0=.0;ro=.9;}
#endif
#ifdef PAINT
 {float g0=floor(vC.a+.5),mt=floor(g0/32.),g=(g0-mt*32.)/31.;a=vC.rgb;vec4 n=texture2D(nz,W2*.8+P2*.3);if(mt>.5&&mt<1.5){met=1.;vec4 b=texture2D(nz,vec2(dot(vW,vec3(.31,.0,.29)),vW.y*7.+dot(vW,vec3(.0,.0,.1))));a*=1.04*(.90+.12*b.r)*(.90+.18*n.g);ro=.46-.28*g+.12*n.g;}else if(mt>1.5&&mt<3.5){vec2 q=mt<2.5?W2:W2.yx;q+=P2*.37;vec4 w1=texture2D(nz,q*vec2(9.,.55)),w2=texture2D(nz,q*vec2(38.,1.3)),w3=texture2D(nz,q*vec2(2.1,.3));a*=(.70+.42*w1.g)*(.86+.24*w2.b)*(.88+.22*w3.b);f0=.045;ro=.34+.2*w2.g;}else{vec4 n2=texture2D(nz,W2*3.1+P2*1.7);a*=.955+.07*n.g;a*=1.-.06*near*smoothstep(.55,.8,n2.b);f0=.045*smoothstep(.0,.35,g);ro=.75-.58*g+.08*n2.g;N=normalize(N+(vec3(n2.g,n2.b,n.g)-.5)*.016*near*g);}}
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
 vec3 vd=-V;vec2 q=p+vec2(abs(N.x)>.5?vd.z:vd.x,vd.y)/max(.15,abs(dot(vd,N)))*1.3;float gx2=abs(fract(q.x/.654)-.5)*.654,b2=smoothstep(.30,.27,gx2),hy=abs(fract((q.y-13.15)/3.85+.5)-.5)*3.85,cat=smoothstep(.10,.32,hy);
 float hg=clamp((vW.y-10.)/17.,0.,1.);vec3 sk=mix(vec3(.62,.80,1.02),vec3(.98,1.05,1.10),smoothstep(.30,.75,n1.g*.6+.4*hg));float bd=smoothstep(.44,.50,n1.b+.25*(.5-hg));sk=mix(sk,vec3(.30,.38,.47),bd*.55);c=sk*(.78+.3*n2.g)*(.90+.2*n3.g)*WE*mix(.42,1.,b2)*mix(.30,1.,cat);
#elif WIN==2
 c=mix(vec3(.24,.19,.13),mix(vec3(.40,.35,.28),vec3(.34,.36,.45),smoothstep(.40,.75,texture2D(nz,p*.034+.4).b)),clamp(.25+.09*(vW.y-8.)+.5*(texture2D(nz,p*.021).g-.5),0.,1.))*(.85+.3*n3.g)*WE;
#elif WIN==3
 float y3=vW.y>4.?vW.y-4.5:vW.y;c=mix(vec3(1.0,.74,.42),vec3(1.,.88,.68),clamp(y3/2.6,0.,1.))*(.16+.84*smoothstep(.2,2.5,y3+.9*(texture2D(nz,p*vec2(.23,.05)).g-.5)))*(.88+.2*n3.g)*WE;
#else
 float y=vW.y-1.13;c=mix(vec3(.10,.075,.045),vec3(.85,.62,.34),smoothstep(.35,1.5,y+.5*(n1.g-.5)))*(.7+.5*n2.b)*WE;c*=mix(.30,1.,smoothstep(.10,.95,y+.25*(texture2D(nz,p*vec2(1.1,.3)).g-.5)));
#endif
 }
#elif defined(CLK)
 c=L3(texture2D(map,vU).rgb)*1.9;
#elif defined(SIGNE)
 c=L3(texture2D(map,vU).rgb)*.95;
#else
#ifdef GLASS
 {float F=.05+.95*pow(1.-clamp(dot(N,V),0.,1.),5.);c=refl>.5?box(reflect(-V,N),.6)*F*.65:vec3(0.);c+=vec3(.012,.014,.015)*GA;al=GA+F*.7;}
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
const M={mf:{s:'MF',fl:1},trv:{s:'TRV',fl:1},st:{s:'ST'},rlf:{s:'RLF',r:1,bh:.10},lunr:{s:'RLF',r:1,bh:.16},ros:{s:'ROS',r:1,bh:.12},bzp:{s:'BZP',r:1},gua:{s:'GUA'},tz:{s:'TZ'},qt:{s:'QT',fl:1},mp:{s:'MARB'},mr:{s:'MARB'},pl:{s:'PL'},sky:{s:'SKY'},win:{s:'WIN',v:1,we:3.0},win2:{s:'WIN',v:2,we:1.0},win3:{s:'WIN',v:3,we:1.5},win4:{s:'WIN',v:4,we:1.3},clk:{s:'CLK'},cut:{s:'CUT',tr:1},paint:{s:'PAINT',cod:1},sign:{s:'SIGN'},signe:{s:'SIGNE'},emis:{s:'EMIS',cod:1},glass:{s:'GLASS',tr:1,ga:.05}};
export async function open(cv,o,say){const A=o.base,q=o.v||'',R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;const say2=x=>say&&say(x);
 let got_=0;const pull=async u=>{for(let i=0;;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status+' '+u);const b=await r.arrayBuffer();clearTimeout(t);say2({k:'p',v:.5*++got_/5});return b}catch(e){clearTimeout(t);if(i>1)throw e}}};
 const tex=async(n,mm)=>{const b=new Blob([await pull(A+'gcm-'+n+'.webp'+q)],{type:'image/webp'}),i=await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b)),t=new T.Texture(i);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.NoColorSpace;t.generateMipmaps=!!mm;t.minFilter=mm?T.LinearMipmapLinearFilter:T.LinearFilter;t.anisotropy=mm?Math.min(6,R.capabilities.getMaxAnisotropy()):1;t.needsUpdate=true;t.onUpdate=()=>{t.onUpdate=null;i.close?.()};return t};
 const[buf,lm,lm1,sg,rel]=await Promise.all([pull(A+'gcm-hall.bin'+q).then(async b=>{const u=new Uint8Array(b);return u[0]===31&&u[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}),tex('lm0'),tex('lm1'),tex('signs',1),tex('relief',1)]);
 // wear and dirt: a small sheet of cloudy grain, made here
 const nz=(()=>{const n=256,d=new Uint8Array(n*n*4);let s=7;const rnd=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;const f=[8,16,4,128].map((b0,ch)=>{const v=new Float32Array(n*n);let am=1,su=0;for(let b=b0,o_=0;o_<(ch===0?1:4)&&b<=n;b*=2,o_++){const g=new Float32Array(b*b).map(()=>rnd());for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x*b/n,Y=y*b/n,i=X|0,j=Y|0;let u=X-i,w=Y-j;u=u*u*(3-2*u);w=w*w*(3-2*w);const G=(a,c)=>g[(c%b)*b+a%b];v[y*n+x]+=am*((G(i,j)*(1-u)+G(i+1,j)*u)*(1-w)+(G(i,j+1)*(1-u)+G(i+1,j+1)*u)*w)}su+=am;am*=.55}return v.map(x=>x/su)});for(let i=0;i<n*n;i++){d[i*4]=rnd()*255;d[i*4+1]=Math.max(0,Math.min(1,(f[1][i]-.5)*1.9+.5))*255;d[i*4+2]=Math.max(0,Math.min(1,(f[2][i]-.5)*1.9+.5))*255;d[i*4+3]=255}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
 const U8=new Uint8Array(buf),n=new Uint32Array(buf.slice(0,4))[0],H=JSON.parse(new TextDecoder().decode(U8.subarray(4,4+n)));let off=4+n;const v3=(x,y,z)=>new T.Vector3(x,y,z);
 const gf={c:2305,i:false,f:0};{const gl=R.getContext(),o_=gl.frontFace.bind(gl);gl.frontFace=m=>{gf.c=m;o_(gf.i?m^1:m)};gf.f=i=>{gf.i=i;gl.frontFace(gf.c)}}
 const S=new T.Scene(),mir=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),m2=new T.PerspectiveCamera(),c4=new T.Vector4(),q4=new T.Vector4();S.background=new T.Color(0x9a9a98);const cam=new T.PerspectiveCamera(70,1,.1,230);
 const EN=[[[1.0,1.8,-12.0],[-14.0,0.0,-25.0],[12.0,4.05,0.0]],[[0.0,1.8,33.0],[-7.6,0.0,6.3],[7.6,4.6,61.1]],[[1.0,1.8,77.0],[-31.0,0.0,62.0],[12.0,4.05,92.0]],[[0.0,1.8,112.0],[-7.6,0.0,92.9],[7.6,4.6,132.1]],[[1.0,1.8,148.0],[-31.0,0.0,133.0],[12.0,4.05,163.0]]].map(e=>({eC:{value:v3(...e[0])},eA:{value:v3(...e[1])},eB:{value:v3(...e[2])},env:{value:null}})),cubes=EN.map(()=>new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));
 const sh={plo:{value:v3(...H.lo)},psp:{value:v3(...H.sp)},KV:{value:H.kv},lin:{value:0},res:{value:new T.Vector2()},ex:{value:1},cam:{value:v3(0,0,0)},refl:{value:0},nz:{value:nz},map:{value:sg},rel:{value:rel},skym:{value:rel},mir:{value:lm},mVP:{value:new T.Matrix4()},mY:{value:0}};
 const ms=[],geos=[],meshes=[];const mk=(k,zi)=>{const d=M[k],df={[d.s]:1};if(d.cod)df.COD=1;if(d.fl)df.FLOOR_=1;if(d.def)df[d.def]=1;if(d.r)df.RELB=1;if(d.bh)df.BH=d.bh.toFixed(3);if(d.v){df.WIN=d.v;df.WE=d.we.toFixed(2)}if(k==='ros')df.RU='vec4('+H.ros.map(v=>v.toFixed(6)).join()+')';if(d.ga)df.GA=d.ga.toFixed(2);const e=EN[zi],l=['mf','qt','trv','mp','mr','pl'].includes(k)?0:1;
  const m=new T.ShaderMaterial({defines:df,vertexShader:VS,fragmentShader:FS,side:d.tr?T.DoubleSide:T.FrontSide,transparent:!!d.tr,depthWrite:!d.tr,blending:d.tr?T.CustomBlending:T.NormalBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...sh,...e,lmap:{value:l?lm1:lm},K:{value:H.k[l]}}});m.userData={k,fl:!!d.fl};ms.push(m);return m},MC={},mat=(k,z)=>MC[k+z]||(MC[k+z]=mk(k,z));
 {const nv=H.nv,a=new Uint16Array(nv*8);for(let i=0;i<8;i++){let p=0;const lo=U8.subarray(off,off+nv),hi=U8.subarray(off+nv,off+2*nv);off+=2*nv;for(let j=0;j<nv;j++){p=(p+lo[j]+(hi[j]<<8))&65535;a[j*8+i]=p}}
  const nt=H.nt,b0=U8.subarray(off,off+nt),b1=U8.subarray(off+nt,off+2*nt),b2=U8.subarray(off+2*nt,off+3*nt),ix=nv<65536?new Uint16Array(nt):new Uint32Array(nt);let p=0;for(let j=0;j<nt;j++){const z=b0[j]|b1[j]<<8|b2[j]<<16;p+=(z>>>1)^-(z&1);ix[j]=p}
  const ib=new T.InterleavedBuffer(a,8),I=new T.BufferAttribute(ix,1),q0=new T.InterleavedBufferAttribute(ib,4,0,false),q1=new T.InterleavedBufferAttribute(ib,4,4,false);for(const[b,gs]of H.p){const g=new T.BufferGeometry();g.setAttribute('q0',q0);g.setAttribute('q1',q1);g.setAttribute('position',q0);g.setIndex(I);g.boundingSphere=new T.Sphere(v3(b[0],b[1],b[2]),b[3]);const me=new T.Mesh(g,gs.map(([k,s,l],i)=>{g.addGroup(s,l,i);return mat(k,b[4])}));me.userData.z=b[4];S.add(me);meshes.push(me);geos.push(g)}}
 const HL=H.lg;
 const hg=new T.InstancedBufferGeometry();{const p=new T.PlaneGeometry(2,2);hg.setIndex(p.index);hg.setAttribute('position',p.attributes.position)}hg.instanceCount=HL.length/4;hg.setAttribute('p',new T.InstancedBufferAttribute(new Float32Array(HL),4));const hm=new T.ShaderMaterial({vertexShader:HV,fragmentShader:HF,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),halo=new T.Mesh(hg,hm);halo.frustumCulled=false;halo.renderOrder=9;halo.visible=false;S.add(halo);
 for(const e of EN)e.env.value=cubes[0].texture;
 {const seen=new Set(),Q=[];S.traverse(o=>{if(o.isMesh)for(const m of[].concat(o.material)){const id=JSON.stringify(m.defines||0);if(!seen.has(id)){seen.add(id);Q.push([o,m])}}});const all=Q.length;let done=0;const okp=m=>{const p=R.properties.get(m).currentProgram;return !p||p.isReady()};const lane=async()=>{for(let j;j=Q.shift();){const[o,m]=j,k=o===halo?o:new T.Mesh(o.geometry,m);try{R.compile(k,cam,S)}catch(e){}for(let i=0;i<3000&&!okp(m);i++)await new Promise(f=>setTimeout(f,12));done++;say2({k:'p',v:.5+.42*done/all});await new Promise(f=>setTimeout(f,0))}};await Promise.all([lane(),lane(),lane()])}
 EN.forEach((e,i)=>{const cc=new T.CubeCamera(.1,130,cubes[i]);cc.position.copy(e.eC.value);cc.updateMatrixWorld(true);sh.cam.value.copy(cc.position);sh.lin.value=1;for(const x of EN)x.env.value=cubes[(i+1)%2].texture;for(const m of ms)if(m.transparent)m.visible=false;cc.update(R,S);for(const m of ms)m.visible=true});EN.forEach((e,i)=>e.env.value=cubes[i].texture);sh.lin.value=0;
 const PI=Math.PI,AT={bil:[8.2,-27.,-.32,.03],door:[8.2,-27.,-.32,.03],din:[.7,-48.6,0,.03],c44:[1.,-21.,0,.05],c45:[5.5,77.,-PI*.5,.04],c46:[5.5,148.,-PI*.5,.04]},P={x:0,z:0,y:0,h:1.65,yaw:0,pit:0,vx:0,vz:0,ty:0,tp:0},LX=0.,ZC=40.;
 // the floor under a point, the one nearest to where the feet already are
 const floor=()=>0;
 const put=a=>{[P.x,P.z,P.yaw,P.pit]=a;P.y=floor(P.x,P.z,a[4]??0);P.eye=a[5]??null;P.ty=P.yaw;P.tp=P.pit;P.rol=a[6]||0;P.vx=P.vz=0};put(o.at&&o.at.length?o.at:AT[o.at]||AT.door);
 let was='',idle=0,jx=0,jy=0,beat=0,W=0,HH=0,live=true,l=0,qk=o.q||1,slow=0,cnt=0,exv=0,nr=null,mf=0,my=9,mp=9,mx=9e9,mz=0,me_=0;
 const size=(w,h)=>{W=w;HH=h;const x=Math.max(2,Math.round(w*qk)),y=Math.max(2,Math.round(h*qk));R.setSize(x,y,false);cam.aspect=w/h;cam.fov=o.fov||(w<h?76:62);cam.updateProjectionMatrix();mir.setSize(Math.max(64,x*.5|0),Math.max(64,y*.5|0));sh.res.value.set(x,y)};size(o.w,o.h);
 const push=()=>{for(let k=0;k<3;k++)for(const[a,b,c,d,lv]of H.col){const RD=.26;if(lv===1){if(P.y>2.6)continue}else if(lv===3){if(P.y<2.6)continue}
  const ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((P.x-a)*ex+(P.z-b)*ez)/(ex*ex+ez*ez+1e-9))),dx=P.x-a-ex*t,dz=P.z-b-ez*t,r=Math.hypot(dx,dz);if(r<RD&&r>1e-5){P.x+=dx/r*(RD-r);P.z+=dz/r*(RD-r)}}};
 const want=()=>(P.z>4.&&P.z<62.||P.z>92.&&P.z<133.?1.72:2.1)*(o.exa||1);
 const draw=()=>{const y=P.eye??P.y+P.h;exv=o.still||!exv?want():exv+(want()-exv)*.05;sh.ex.value=exv;cam.position.set(P.x,y,P.z);cam.rotation.order='YXZ';cam.rotation.set(P.pit,P.yaw+PI,P.rol||0);cam.updateMatrixWorld();sh.cam.value.copy(cam.position);
  for(const m of meshes)m.renderOrder=Math.round(Math.max(0,m.geometry.boundingSphere.center.distanceTo(cam.position)-m.geometry.boundingSphere.radius*.8)*2);
  // the floor's own picture: the room seen from under it, everything lower cut away
  const Y=0;if(P.y>-1.2&&P.pit<cam.fov*.0087+.02&&(o.still||mf++%2===0||Math.abs(P.yaw-my)+Math.abs(P.pit-mp)>.015||Math.hypot(P.x-mx,P.z-mz)+Math.abs(y-me_)>.05)){my=P.yaw;mp=P.pit;mx=P.x;mz=P.z;me_=y;m2.position.set(P.x,2*Y-y,P.z);m2.rotation.order='YXZ';m2.rotation.set(-P.pit,P.yaw+PI,-(P.rol||0));m2.updateMatrixWorld();m2.matrixWorldInverse.copy(m2.matrixWorld).invert();m2.projectionMatrix.copy(cam.projectionMatrix);const E=m2.projectionMatrix.elements;E[5]*=-1;
   {const N=v3(0,1,0).transformDirection(m2.matrixWorldInverse),P0=v3(P.x,Y+.004,P.z).applyMatrix4(m2.matrixWorldInverse);c4.set(N.x,N.y,N.z,-P0.dot(N));sh.mVP.value.multiplyMatrices(m2.projectionMatrix,m2.matrixWorldInverse);q4.set((Math.sign(c4.x)+E[8])/E[0],Math.sign(c4.y)/Math.abs(E[5])+E[9]/E[5],-1,(1+E[10])/E[14]);c4.multiplyScalar(2/c4.dot(q4));E[2]=c4.x;E[6]=c4.y;E[10]=c4.z+1;E[14]=c4.w}
   m2.projectionMatrixInverse.copy(m2.projectionMatrix).invert();sh.lin.value=1;sh.refl.value=0;sh.mir.value=lm;sh.cam.value.copy(m2.position);for(const m of ms)if(m.userData.fl||m.transparent)m.visible=false;gf.f(true);R.setRenderTarget(mir);R.clear();R.render(S,m2);gf.f(false);for(const m of ms)m.visible=true;sh.lin.value=0;sh.cam.value.copy(cam.position)}sh.mir.value=mir.texture;
  sh.refl.value=1;halo.visible=true;R.setRenderTarget(null);R.render(S,cam);halo.visible=false};
 const step=dt=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=2.9,tx=(s*-jy-c*jx)*sp,tz=(c*-jy+s*jx)*sp,k=1-Math.exp(-dt*7);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;P.x+=P.vx*dt;P.z+=P.vz*dt;
  push();const f=floor(P.x,P.z,P.y);P.y+=(f-P.y)*(1-Math.exp(-dt*18));const e=1-Math.exp(-dt*16);P.yaw+=(P.ty-P.yaw)*e;P.pit+=(P.tp-P.pit)*e;
  const n_=P.z<-49.6?'din':P.x>7.2&&P.z<-29.&&P.z>-35.?'bil':null;if(n_!==nr){nr=n_;say2({k:'near',id:n_})}};
 const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const tick=t=>{if(!live)return;const rd=(t-l)/1000,dt=Math.min(.05,Math.max(0,rd));l=t;if(t-beat>450)jx=jy=0;P.eye=null;step(dt);if(rd>0&&rd<.4){slow=slow*.94+rd*.06;if(slow>.024&&qk>.55&&cnt>60&&cnt%60===0){qk*=.85;size(W,HH)}}cnt++;const k_=P.x.toFixed(4)+P.z.toFixed(4)+P.y.toFixed(3)+P.yaw.toFixed(4)+P.pit.toFixed(4)+W+HH+qk+Math.abs(exv-want()).toFixed(2);if(k_!==was){was=k_;idle=0}else idle++;if(idle<4||cnt<30)draw();raf(tick)};
 say2({k:'p',v:.95});await new Promise(f=>setTimeout(f,0));draw();say2('ready');if(!o.still){l=performance.now();raf(tick)}
 return m=>{if(m.k==='j'){jx=m.x;jy=m.y;beat=performance.now()}else if(m.k==='l'){P.ty-=m.x;P.tp=Math.max(-1.2,Math.min(1.35,P.tp-m.y))}else if(m.k==='size')size(m.w,m.h);else if(m.k==='at'){put(m.id!=null?AT[m.id]||AT.door:m.at);if(m.fov!==undefined||m.w){o.fov=m.fov;size(m.w||W,m.h||HH)}if(o.still)draw()}else if(m.k==='walk'){for(let i=0;i<(m.n||60);i++){jx=m.x||0;jy=m.y??-1;step(1/60)}jx=jy=0;if(o.still&&m.draw)draw();return{x:P.x,z:P.z,y:P.y,yaw:P.yaw}}else if(m.k==='end'){live=false;geos.forEach(g=>g.dispose());for(const x of[mir,sg,lm,lm1,nz,rel,...cubes,hg,hm,...ms])x.dispose();R.dispose();R.forceContextLoss?.()}}}
if(typeof document==='undefined'){let f=null,w=[];self.onmessage=async e=>{const m=e.data;if(m.cv){try{f=await open(m.cv,m,x=>postMessage(x));for(const q of w)f(q)}catch(x){postMessage('bad '+x)}}else f?f(m):w.push(m)}}
