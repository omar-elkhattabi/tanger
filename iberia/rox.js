// Cinéma Roxy, Tangier: the lobby, the foyer with its black stair, the room, and a window where the film shows through. Runs in its own worker, so it stays smooth.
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
void main(){vec3 N=normalize(vN),V=cam-vW;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 L=vP.a>.5?vP.rgb:L3(texture2D(lmap,vL).rgb)*K,a=vec3(.5),c;float al=1.,f0=.04,ro=.4,met=0.,F9=.96,wob=0.,mq=0.;L=mix(vec3(dot(L,vec3(.33,.55,.12))),L,.95);
 vec2 W2=abs(N.x)>.5?vW.zy:vW.xy,P2=vW.xz;float near=1.-smoothstep(3.,9.,dist);
#ifdef RELB
 vec3 rl=texture2D(rel,vU).rgb;
#endif
#ifdef ST
 {vec4 n1=texture2D(nz,W2*.14),n2=texture2D(nz,P2*.9);a=abs(N.y)>.6&&vW.y<4.?vec3(.400,.255,.170)*(.90+.2*n1.g):vec3(.70,.60,.42)*(.94+.10*n1.g);ro=.6;f0=.03;}
#endif
#ifdef LUN
 {a=vec3(.115,.045,.026)*mix(.55,1.5,rl.r)*mix(.5,1.,rl.g);BUMP(BH);ro=.38;f0=.045;}
#endif
#ifdef RLF
 {a=vec3(.70,.60,.42)*mix(.46,1.04,rl.g);BUMP(BH);ro=.6;f0=.03;}
#endif
#ifdef ROS
 {a=vec3(.64,.52,.37)*mix(.46,1.04,rl.g);vec2 c_=fract((vU-RU.xy)/(RU.zw-RU.xy))-.5;float r=length(c_)*2.,in_=smoothstep(.72,.68,r);a=mix(a,vec3(.36,.26,.13)*mix(.35,1.1,rl.r),in_);a=mix(a,vec3(.018,.015,.012),rl.b*in_);BUMP(BH);ro=.5;f0=.04;}
#endif
#ifdef BZP
 {bool fr=vW.z>28.;a=fr?mix(vec3(.560,.370,.105),vec3(.930,.690,.270),smoothstep(.05,.75,rl.r)):mix(vec3(.335,.150,.060),vec3(.880,.640,.290),smoothstep(.05,.70,rl.r));a*=mix(.42,1.,rl.g);N=bmp(N,rl.r,(fr?.055:.085)*(1.-.70*smoothstep(5.,18.,dist)),dist);met=fr?.75:.45;ro=fr?.30:.38;f0=.05;}
#endif
#ifdef MARB
 {vec2 p=W2;if(abs(N.y)>.7)p=P2;p.x+=floor(p.x/.92)*3.7;vec2 q=mat2(.80,.60,-.60,.80)*p;vec4 n1=texture2D(nz,q*vec2(.30,.11)+.3),n2=texture2D(nz,q*vec2(.95,.16)+n1.g*.10),n4=texture2D(nz,p*3.1),n5=texture2D(nz,q*vec2(1.9,.30)+n2.b*.07);float v=abs(n2.g-.5),v2=abs(n5.g-.5+.15*(n1.b-.5)),v3=abs(n5.b-.56);a=mix(vec3(.600,.520,.330),vec3(.755,.690,.520),smoothstep(.25,.75,n1.g*.6+.4*n2.b));a=mix(a,vec3(.43,.38,.235),smoothstep(.45,.80,n2.b)*.75);a=mix(a,vec3(.265,.245,.165),(1.-smoothstep(.0,.085,v))*.80*smoothstep(.22,.50,n1.b+.25*n4.g));a=mix(a,vec3(.20,.175,.12),(1.-smoothstep(.0,.030,v2))*.72);a=mix(a,vec3(.86,.82,.71),(1.-smoothstep(0.,.022,v3))*.35);a*=.95+.08*n4.g;
  float px=abs(N.y)>.7?P2.x:W2.x,jx=abs(fract(px/.92)-.5)*.92,fw=fwidth(px)+1e-4;float j_=smoothstep(.46-.0018-fw,.46,jx)*min(1.,.0036/fw);a*=1.-.5*j_*step(abs(N.y),.7);ro=.10+.10*n4.g;f0=.05;N=normalize(N+(vec3(n4.g,n4.b,n1.g)-.5)*.010*near);}
#endif
#ifdef MRB2
 {vec2 p=W2;if(abs(N.y)>.7)p=P2;vec2 q=mat2(.86,.5,-.5,.86)*p;vec4 n1=texture2D(nz,q*.55+.3),n2=texture2D(nz,q*vec2(1.3,2.1)+n1.g*.45),n4=texture2D(nz,p*3.),n5=texture2D(nz,q*vec2(3.1,4.6)+n2.b*.3);float v=abs(n2.g-.5),v2=abs(n5.g-.5);a=vec3(.0150,.0150,.0170)*(.7+.9*n1.g);a=mix(a,vec3(.075,.078,.085),smoothstep(.55,.9,n2.b)*.5);a=mix(a,vec3(.42,.42,.42),(1.-smoothstep(.0,.017,v))*.55*smoothstep(.35,.65,n1.b));a=mix(a,vec3(.26,.26,.27),(1.-smoothstep(.0,.016,v2))*.34*smoothstep(.5,.75,n1.g));ro=.08+.10*n4.g;f0=.055;}
#endif
#ifdef MF
 {vec2 p=vW.xz;vec4 t=tile(p,.50,.0022);vec2 ti=floor(p/.50);vec2 q=mat2(.72,.69,-.69,.72)*(p+ti*vec2(1.7,2.3));vec4 n1=texture2D(nz,q*vec2(.42,.20)),n2=texture2D(nz,q*vec2(1.5,.6)+n1.g*.3),n3=texture2D(nz,p*6.1);float v=abs(n2.g-.5);a=mix(vec3(.520,.515,.480),vec3(.690,.680,.640),.55*t.y+.45*n1.g);a=mix(a,vec3(.34,.34,.33),smoothstep(.55,.85,n2.b)*.45);a=mix(a,vec3(.27,.27,.265),(1.-smoothstep(0.,.05,v))*.42);
  if(vW.y<.5){vec2 o=p-vec2(0.,.6);float r=length(o),an=atan(o.y,o.x),fw=fwidth(r)+1e-4;vec2 a1=abs(o),a2=abs(mat2(.7071,.7071,-.7071,.7071)*o);float d8=min(max(a1.x,a1.y),max(a2.x,a2.y)),ring=1.-smoothstep(.085-fw,.085+fw,abs(r-1.62)),star=1.-smoothstep(.060-fw,.060+fw,abs(d8-1.02)),in_=0.;star=max(star,1.-smoothstep(.030-fw,.030+fw,abs(d8-.86)));float dk=max(ring,star*(1.-in_));
   vec2 b=abs(p)-vec2(1.98,0.);float sk=(vW.x>-4.4&&p.y>2.75&&p.y<6.5)?1.-smoothstep(.34-fw,.34+fw,length(max(vec2(b.x,3.45-p.y),0.))):0.;dk=max(dk,sk);a=mix(a,vec3(.060,.062,.066)*(.7+.8*n1.g)+vec3(.16)*(1.-smoothstep(0.,.02,v)),dk);}
  a=mix(a,a*.45,t.x*.6);ro=.085+.09*n2.g;f0=.05;N=normalize(N+(vec3(n2.g,n2.b,n1.g)-.5)*.008*near);}
#endif
#ifdef GUA
 {vec4 n1=texture2D(nz,W2*.22),n2=texture2D(nz,W2*7.);float up=step(3.05,vW.y)*step(vW.z,10.5);vec3 g=vec3(.062,.076,.095),r=vec3(.150,.026,.032);a=mix(vec3(.110,.022,.026),mix(g,r,step(abs(vW.x),2.7)),up)*(.86+.2*n1.g)*(.9+.2*n2.b*near);vec2 q=abs(fract(W2/vec2(.8,.45))-.5)*vec2(.8,.45);float fw=fwidth(W2.x)+fwidth(W2.y)+1e-4,e=min(.4-q.x,.225-q.y);a*=1.-.5*(1.-smoothstep(.003,.003+fw,e))*min(1.,.006/fw)*up;ro=.8;f0=.025;}
#endif
#ifdef TZ
 {vec2 p=abs(N.y)>.6?vW.xz:vec2(vW.x+vW.z,vW.y);vec4 n1=texture2D(nz,p*.16),n2=texture2D(nz,p*2.1),n3=texture2D(nz,p*13.);float fw=fwidth(p.x)+fwidth(p.y);vec2 w=abs(fract(p/.0062)-.5);float tf=(w.x+w.y-.5)*clamp(1.-fw/.006,0.,1.);a=(vW.z>9.9?vec3(.255,.036,.022):vec3(.235,.020,.027))*(.84+.24*n1.g)*(.90+.18*n2.g)*(1.+.45*tf+.28*(n3.r-.5)*near);a=mix(a,a*.74,smoothstep(.55,.85,n2.b)*.35);ro=.95;f0=.012;}
#endif
#ifdef QT
 {vec2 p=vW.xz;vec4 t=tile(p,.205,.005);vec4 n=texture2D(nz,p*2.3),n1=texture2D(nz,p*.13),n3=texture2D(nz,p*9.);a=mix(vec3(.270,.098,.052),vec3(.345,.140,.078),t.y)*(.84+.24*n.g)*(.90+.18*n1.g);a=mix(a,a*.72,smoothstep(.55,.8,n3.g)*.35*near);a=mix(a,vec3(.115,.075,.055),t.x*.75);a=mix(a,a*.6,gum(p)*.3);ro=.40+.22*n.b+.2*t.x;f0=.035;}
#endif
#ifdef TRV
 {vec4 n1=texture2D(nz,W2*.13+.2),n2=texture2D(nz,W2*3.1);a=vec3(.765,.665,.330)*(.94+.11*n1.g)*(.98+.04*n2.g);ro=.34+.12*n1.b;f0=.035;N=normalize(N+(vec3(n2.g,n2.b,n1.g)-.5)*.022*near);}
#endif
#ifdef PL
 {vec4 n1=texture2D(nz,vW.xz*.12+vW.y*.1);a=(vW.z<9.95?vec3(.735,.725,.695):vec3(.745,.665,.500))*(.95+.08*n1.g);ro=vW.z>9.9?.85:.62+.1*n1.b;f0=.03;}
#endif
#ifdef SKY
 if(lin>.5){gl_FragColor=vec4(vec3(.55,.60,.66)*.45,1.);return;}{vec2 e=min(vU,1.-vU)*vec2(1.78,1.);float d=min(e.x,e.y);float k=1.-smoothstep(0.,.035,d);float w=(h1(gl_FragCoord.xy*.5)-.5)*.03;gl_FragColor=vec4(0.,0.,0.,clamp(k*k*.85+.05+w,0.,1.));return;}
#endif
#ifdef CUT
 {float t=texture2D(map,vU).g,w_=fwidth(t)*.7+.05;al=smoothstep(.40-w_,.40+w_,t)*.9;if(al<.02)discard;a=vec3(.085,.06,.04);f0=.02;ro=.8;}
#endif
#ifdef PAINT
 {float g0=floor(vC.a+.5),mt=floor(g0/32.),g=(g0-mt*32.)/31.;a=vC.rgb;vec4 n=texture2D(nz,W2*.8+P2*.3);if(mt>.5&&mt<1.5){met=1.;vec4 b=texture2D(nz,vec2(dot(vW,vec3(.31,.0,.29)),vW.y*7.+dot(vW,vec3(.0,.0,.1))));a*=1.04*(.90+.12*b.r)*(.90+.18*n.g);ro=.46-.28*g+.12*n.g;if(g>.99){ro=0.;a=vC.rgb*.95;mq=1.;}}else if(mt>1.5&&mt<3.5){vec2 q=mt<2.5?W2:W2.yx;q+=P2*.37;vec4 w1=texture2D(nz,q*vec2(9.,.55)),w2=texture2D(nz,q*vec2(38.,1.3)),w3=texture2D(nz,q*vec2(2.1,.3));a*=(.70+.42*w1.g)*(.86+.24*w2.b)*(.88+.22*w3.b);f0=.045;ro=.34+.2*w2.g;}else if(mt>3.5&&mt<4.5){vec4 n2=texture2D(nz,W2*5.3+P2*4.1),n3=texture2D(nz,W2*1.3+P2*.9);float rm=1.-clamp(dot(N,V),0.,1.);a*=(.55+1.25*rm*rm)*(.80+.34*n3.g)*(.86+.28*n2.r*near);a+=vC.rgb*.35*pow(rm,4.);ro=.97;f0=.008;if(vW.z>30.2&&vW.z<31.4)L+=vec3(.95,.66,.46)*(.10+.62*smoothstep(6.5,.4,vW.y));else if(vW.z>27.9&&vW.z<29.)L+=vec3(.5,.34,.24)*.5;}else{vec4 n2=texture2D(nz,W2*3.1+P2*1.7);a*=.955+.07*n.g;a*=1.-.06*near*smoothstep(.55,.8,n2.b);f0=.045*smoothstep(.0,.35,g);ro=.75-.58*g+.08*n2.g;N=normalize(N+(vec3(n2.g,n2.b,n.g)-.5)*.016*near*g);}}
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
 R=box(r,lv);if(met>.5)c+=mix(a,vec3(1.),fr*.6)*mix(R,L*.62,.22*(1.-mq));else{float F=f0+(max(1.-ro,f0)-f0)*fr;c=c*(1.-F)+R*F*(1.-.35*ro);}}else if(met>.5)c=a*L*.62;
#endif
#endif
 if(lin<.5){vec2 q=gl_FragCoord.xy/res-.5;c=film(c*ex*(1.-.22*dot(q,q)));c=pow(c,vec3(.4545));c=mix(c,c*c*(3.-2.*c),.30);c+=(h1(gl_FragCoord.xy)-.5)*.007;}
#ifdef GLASS
 c*=1.;
#endif
 
#if !defined(GLASS)&&!defined(CUT)
 al=1.;
#endif
 gl_FragColor=vec4(c,al);}`;
const HV=`attribute vec4 p;varying vec2 u;varying float k;void main(){u=position.xy;vec4 v=viewMatrix*vec4(p.xyz,1.);k=smoothstep(.8,4.,-v.z);v.xyz*=1.-min(.4,p.w*.4)/max(length(v.xyz),.6);v.xy+=position.xy*p.w;gl_Position=projectionMatrix*v;}`,HF=`precision highp float;varying vec2 u;varying float k;void main(){float r=length(u);if(r>1.)discard;float a=1.-r;gl_FragColor=vec4(vec3(.20,.150,.080)*a*a*a*k,1.);}`;
const M={mf:{s:'MF',fl:1},trv:{s:'TRV',fl:1},st:{s:'ST'},rlf:{s:'RLF',r:1,bh:.10},lunr:{s:'LUN',r:1,bh:.16},ros:{s:'ROS',r:1,bh:.12},bzp:{s:'BZP',r:1},gua:{s:'GUA'},tz:{s:'TZ'},qt:{s:'QT',fl:1},mp:{s:'MARB'},mr:{s:'MRB2'},pl:{s:'PL'},sky:{s:'SKY'},win:{s:'WIN',v:1,we:3.0},win2:{s:'WIN',v:2,we:1.0},win3:{s:'WIN',v:3,we:1.5},win4:{s:'WIN',v:4,we:1.3},clk:{s:'CLK'},cut:{s:'CUT',tr:1},paint:{s:'PAINT',cod:1},sign:{s:'SIGN'},signe:{s:'SIGNE'},emis:{s:'EMIS',cod:1},glass:{s:'GLASS',tr:1,ga:.05}};
export async function open(cv,o,say){const A=o.base,q=o.v||'',R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;const say2=x=>say&&say(x);
 let got_=0;const pull=async u=>{for(let i=0;;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status+' '+u);const b=await r.arrayBuffer();clearTimeout(t);say2({k:'p',v:.5*++got_/5});return b}catch(e){clearTimeout(t);if(i>1)throw e}}};
 const tex=async(n,mm)=>{const b=new Blob([await pull(A+'rox-'+n+'.webp'+q)],{type:'image/webp'}),i=await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b)),t=new T.Texture(i);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.NoColorSpace;t.generateMipmaps=!!mm;t.minFilter=mm?T.LinearMipmapLinearFilter:T.LinearFilter;t.anisotropy=mm?Math.min(6,R.capabilities.getMaxAnisotropy()):1;t.needsUpdate=true;t.onUpdate=()=>{t.onUpdate=null;i.close?.()};return t};
 const[buf,lm,lm1,sg,rel]=await Promise.all([pull(A+'rox-hall.bin'+q).then(async b=>{const u=new Uint8Array(b);return u[0]===31&&u[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}),tex('lm0'),tex('lm1'),tex('signs',1),tex('relief',1)]);
 // wear and dirt: a small sheet of cloudy grain, made here
 const nz=(()=>{const n=256,d=new Uint8Array(n*n*4);let s=7;const rnd=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;const f=[8,16,4,128].map((b0,ch)=>{const v=new Float32Array(n*n);let am=1,su=0;for(let b=b0,o_=0;o_<(ch===0?1:4)&&b<=n;b*=2,o_++){const g=new Float32Array(b*b).map(()=>rnd());for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x*b/n,Y=y*b/n,i=X|0,j=Y|0;let u=X-i,w=Y-j;u=u*u*(3-2*u);w=w*w*(3-2*w);const G=(a,c)=>g[(c%b)*b+a%b];v[y*n+x]+=am*((G(i,j)*(1-u)+G(i+1,j)*u)*(1-w)+(G(i,j+1)*(1-u)+G(i+1,j+1)*u)*w)}su+=am;am*=.55}return v.map(x=>x/su)});for(let i=0;i<n*n;i++){d[i*4]=rnd()*255;d[i*4+1]=Math.max(0,Math.min(1,(f[1][i]-.5)*1.9+.5))*255;d[i*4+2]=Math.max(0,Math.min(1,(f[2][i]-.5)*1.9+.5))*255;d[i*4+3]=255}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
 const U8=new Uint8Array(buf),n=new Uint32Array(buf.slice(0,4))[0],H=JSON.parse(new TextDecoder().decode(U8.subarray(4,4+n)));let off=4+n;const v3=(x,y,z)=>new T.Vector3(x,y,z);
 const gf={c:2305,i:false,f:0};{const gl=R.getContext(),o_=gl.frontFace.bind(gl);gl.frontFace=m=>{gf.c=m;o_(gf.i?m^1:m)};gf.f=i=>{gf.i=i;gl.frontFace(gf.c)}}
 const S=new T.Scene(),mir=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),m2=new T.PerspectiveCamera(),c4=new T.Vector4(),vp=new T.Matrix4(),q4=new T.Vector4();S.background=new T.Color(0x0a0808);const cam=new T.PerspectiveCamera(70,1,.1,130);
 const EN=[[[0.,2.2,1.2],[-4.4,0.,-2.9],[4.4,3.5,6.5]],[[0.,2.4,20.],[-8.6,-1.,10.],[8.6,11.2,31.]],[[0.,5.0,5.6],[-7.2,2.24,-2.9],[7.2,7.0,9.9]]].map(e=>({eC:{value:v3(...e[0])},eA:{value:v3(...e[1])},eB:{value:v3(...e[2])},env:{value:null}})),cubes=EN.map(()=>new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));
 const sh={plo:{value:v3(...H.lo)},psp:{value:v3(...H.sp)},KV:{value:H.kv},lin:{value:0},res:{value:new T.Vector2()},ex:{value:1},cam:{value:v3(0,0,0)},refl:{value:0},nz:{value:nz},map:{value:sg},rel:{value:rel},skym:{value:rel},mir:{value:lm},mVP:{value:new T.Matrix4()},mY:{value:0}};
 const ms=[],geos=[],meshes=[];const mk=(k,zi)=>{const d=M[k],df={[d.s]:1};if(d.cod)df.COD=1;if(d.fl)df.FLOOR_=1;if(d.def)df[d.def]=1;if(d.r)df.RELB=1;if(d.bh)df.BH=d.bh.toFixed(3);if(d.v){df.WIN=d.v;df.WE=d.we.toFixed(2)}if(k==='ros')df.RU='vec4('+H.ros.map(v=>v.toFixed(6)).join()+')';if(d.ga)df.GA=d.ga.toFixed(2);const e=EN[zi],l=['mf','qt','trv','mp','mr','pl'].includes(k)?0:1;
  const m=new T.ShaderMaterial({defines:df,vertexShader:VS,fragmentShader:FS,side:d.tr?T.DoubleSide:T.FrontSide,transparent:!!d.tr,depthWrite:!d.tr,blending:d.tr?T.CustomBlending:T.NormalBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...sh,...e,lmap:{value:l?lm1:lm},K:{value:H.k[l]}}});m.userData={k,fl:!!d.fl};ms.push(m);return m},MC={},mat=(k,z)=>MC[k+z]||(MC[k+z]=mk(k,z));
 {const nv=H.nv,a=new Uint16Array(nv*8);for(let i=0;i<8;i++){let p=0;const lo=U8.subarray(off,off+nv),hi=U8.subarray(off+nv,off+2*nv);off+=2*nv;for(let j=0;j<nv;j++){p=(p+lo[j]+(hi[j]<<8))&65535;a[j*8+i]=p}}
  const nt=H.nt,b0=U8.subarray(off,off+nt),b1=U8.subarray(off+nt,off+2*nt),b2=U8.subarray(off+2*nt,off+3*nt),ix=nv<65536?new Uint16Array(nt):new Uint32Array(nt);let p=0;for(let j=0;j<nt;j++){const z=b0[j]|b1[j]<<8|b2[j]<<16;p+=(z>>>1)^-(z&1);ix[j]=p}
  const ib=new T.InterleavedBuffer(a,8),I=new T.BufferAttribute(ix,1),q0=new T.InterleavedBufferAttribute(ib,4,0,false),q1=new T.InterleavedBufferAttribute(ib,4,4,false);for(const[b,gs]of H.p){const g=new T.BufferGeometry();g.setAttribute('q0',q0);g.setAttribute('q1',q1);g.setAttribute('position',q0);g.setIndex(I);g.boundingSphere=new T.Sphere(v3(b[0],b[1],b[2]),b[3]);const me=new T.Mesh(g,gs.map(([k,s,l],i)=>{g.addGroup(s,l,i);return mat(k,b[4])}));me.userData.z=b[4];S.add(me);meshes.push(me);geos.push(g)}}
 const HL=H.lg;
 const hg=new T.InstancedBufferGeometry();{const p=new T.PlaneGeometry(2,2);hg.setIndex(p.index);hg.setAttribute('position',p.attributes.position)}hg.instanceCount=HL.length/4;hg.setAttribute('p',new T.InstancedBufferAttribute(new Float32Array(HL),4));const hm=new T.ShaderMaterial({vertexShader:HV,fragmentShader:HF,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}),halo=new T.Mesh(hg,hm);halo.frustumCulled=false;halo.renderOrder=9;halo.visible=false;S.add(halo);
 for(const e of EN)e.env.value=cubes[0].texture;
 {const seen=new Set(),Q=[];S.traverse(o=>{if(o.isMesh)for(const m of[].concat(o.material)){const id=JSON.stringify(m.defines||0);if(!seen.has(id)){seen.add(id);Q.push([o,m])}}});const all=Q.length;let done=0;const okp=m=>{const p=R.properties.get(m).currentProgram;return !p||p.isReady()};const lane=async()=>{for(let j;j=Q.shift();){const[o,m]=j,k=o===halo?o:new T.Mesh(o.geometry,m);try{R.compile(k,cam,S)}catch(e){}for(let i=0;i<3000&&!okp(m);i++)await new Promise(f=>setTimeout(f,12));done++;say2({k:'p',v:.5+.42*done/all});await new Promise(f=>setTimeout(f,0))}};await Promise.all([lane(),lane(),lane()])}
 EN.forEach((e,i)=>{const cc=new T.CubeCamera(.1,130,cubes[i]);cc.position.copy(e.eC.value);cc.updateMatrixWorld(true);sh.cam.value.copy(cc.position);sh.lin.value=1;for(const x of EN)x.env.value=cubes[(i+1)%2].texture;for(const m of ms)if(m.transparent)m.visible=false;cc.update(R,S);for(const m of ms)m.visible=true});EN.forEach((e,i)=>e.env.value=cubes[i].texture);sh.lin.value=0;
 const PI=Math.PI,AT={door:[-9.1,1.5,PI*.5,.03],in:[-9.1,1.5,PI*.5,.03],salle:[0,11.3,0,.06]},P={x:0,z:0,y:0,h:1.65,yaw:0,pit:0,vx:0,vz:0,ty:0,tp:0},LX=0.,ZC=12.;
 // the floor under a point, the one nearest to where the feet already are
 const floor=(x,z,y=0)=>{const m=y+.62,ax=Math.abs(x);let b=z<9.6?0:-.05*(Math.min(Math.max(z,10),28)-10);const t=h=>{if(h<=m&&h>b)b=h};if(z<10){if(ax<1.8&&z>3.3&&z<7.3)t(Math.min(2.24,.16+(z-3.4)/.3*.16));if(ax<=2.42&&z>=7.3)t(2.24);const u=ax-2.4,v=z-7.5,rr=(3.9-2.24)/10;if(u>=0&&ax<4.1){if(v>=0)t(2.24+rr*(.5+4*Math.atan2(u,v)/(PI/2)));else if(z>5.5)t(Math.min(3.9,2.24+rr*(4.5-v/.28)))}if(ax>2.3||z<4.45)if(!(ax<4.07&&z>5.82))t(z<8.6||ax<5.5?3.9:Math.min(4.29,3.9+(z-8.6)/.7*.39))}for(const[x0,z0,x1,z1,y0,y1,a]of H.stp)if(x>=x0&&x<=x1&&z>=z0&&z<=z1)t(y0+(y1-y0)*(a?(z-z0)/(z1-z0):(x-x0)/(x1-x0)));if(z>=10&&z<17.3+.014*x*x)t(z>14.75||ax>6.2&&ax<7.1?4.29:4.29+.5*Math.min(9,Math.max(0,(15.-z)/.95)));return b};
 const put=a=>{[P.x,P.z,P.yaw,P.pit]=a;P.y=floor(P.x,P.z,a[4]??0);P.eye=a[5]??null;P.ty=P.yaw;P.tp=P.pit;P.rol=a[6]||0;P.vx=P.vz=0};put(o.at&&o.at.length?o.at:AT[o.at]||AT.door);
 let vk=null,was='',idle=0,jx=0,jy=0,beat=0,W=0,HH=0,live=true,l=0,qk=o.q||1,slow=0,cnt=0,exv=0,nr=null,mf=0,my=9,mp=9,mx=9e9,mz=0,me_=0;
 const size=(w,h)=>{W=w;HH=h;const x=Math.max(2,Math.round(w*qk)),y=Math.max(2,Math.round(h*qk));R.setSize(x,y,false);cam.aspect=w/h;cam.fov=o.fov||(w<h?76:62);cam.updateProjectionMatrix();mir.setSize(Math.max(64,x*.5|0),Math.max(64,y*.5|0));sh.res.value.set(x,y)};size(o.w,o.h);
 const push=()=>{for(let k=0;k<3;k++)for(const[a,b,c,d,lv]of H.col){const RD=.26;if(lv===1){if(P.y>1.6)continue}else if(lv===2){if(P.y<1.6)continue}else if(lv===3){if(P.y<2.9)continue}else if(lv===4){if(P.y>3.2)continue}else if(lv===5){if(P.y<1.6||P.y>3.6)continue}
  const ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((P.x-a)*ex+(P.z-b)*ez)/(ex*ex+ez*ez+1e-9))),dx=P.x-a-ex*t,dz=P.z-b-ez*t,r=Math.hypot(dx,dz);if(r<RD&&r>1e-5){P.x+=dx/r*(RD-r);P.z+=dz/r*(RD-r)}}};
 const want=()=>(P.z<9.?.90:P.z>12.?1.25:.90+.35*(P.z-9.)/3.)*(o.exa||1);
 const draw=()=>{const y=P.eye??P.y+P.h;exv=o.still||!exv?want():exv+(want()-exv)*.05;sh.ex.value=exv;cam.position.set(P.x,y,P.z);cam.rotation.order='YXZ';cam.rotation.set(P.pit,P.yaw+PI,P.rol||0);cam.updateMatrixWorld();sh.cam.value.copy(cam.position);
  for(const m of meshes)m.renderOrder=Math.round(Math.max(0,m.geometry.boundingSphere.center.distanceTo(cam.position)-m.geometry.boundingSphere.radius*.8)*2);
  // the floor's own picture: the room seen from under it, everything lower cut away
  const Y=0;if(P.z<10.4&&P.y>-.1&&P.pit<cam.fov*.0087+.02&&(o.still||mf++%2===0||Math.abs(P.yaw-my)+Math.abs(P.pit-mp)>.015||Math.hypot(P.x-mx,P.z-mz)+Math.abs(y-me_)>.05)){my=P.yaw;mp=P.pit;mx=P.x;mz=P.z;me_=y;m2.position.set(P.x,2*Y-y,P.z);m2.rotation.order='YXZ';m2.rotation.set(-P.pit,P.yaw+PI,-(P.rol||0));m2.updateMatrixWorld();m2.matrixWorldInverse.copy(m2.matrixWorld).invert();m2.projectionMatrix.copy(cam.projectionMatrix);const E=m2.projectionMatrix.elements;E[5]*=-1;
   {const N=v3(0,1,0).transformDirection(m2.matrixWorldInverse),P0=v3(P.x,Y+.004,P.z).applyMatrix4(m2.matrixWorldInverse);c4.set(N.x,N.y,N.z,-P0.dot(N));sh.mVP.value.multiplyMatrices(m2.projectionMatrix,m2.matrixWorldInverse);q4.set((Math.sign(c4.x)+E[8])/E[0],Math.sign(c4.y)/Math.abs(E[5])+E[9]/E[5],-1,(1+E[10])/E[14]);c4.multiplyScalar(2/c4.dot(q4));E[2]=c4.x;E[6]=c4.y;E[10]=c4.z+1;E[14]=c4.w}
   m2.projectionMatrixInverse.copy(m2.projectionMatrix).invert();sh.lin.value=1;sh.refl.value=0;sh.mir.value=lm;sh.cam.value.copy(m2.position);for(const m of ms)if(m.userData.fl||m.transparent)m.visible=false;gf.f(true);R.setRenderTarget(mir);R.clear();R.render(S,m2);gf.f(false);for(const m of ms)m.visible=true;sh.lin.value=0;sh.cam.value.copy(cam.position)}sh.mir.value=mir.texture;
  sh.refl.value=1;halo.visible=true;R.setRenderTarget(null);
  // where the screen falls in the picture, as a CSS matrix for a sheet 960 by 540 px; nothing when it is behind, or out of the picture
  {const m=vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).elements,q=(x,y,z,w)=>[0,1,3].map(r=>m[r]*x+m[4+r]*y+m[8+r]*z+m[12+r]*w),mg=.012,sx=-(8.64+mg*2)/960,sy=-(4.86+mg*2)/540,U=q(sx,0,0,0),V_=q(0,sy,0,0),O=q(4.32+mg,1.18+4.86+mg,31.5,1),c=([x,y,w])=>[(x+w)*.5*W,(w-y)*.5*HH,0,w];let on=P.z<31&&(P.z>8.6||P.y<1.5&&P.x>2.5&&P.x<4.6&&P.z>2);if(on){let a=9,b=-9,c_=9,d=-9,f=0;for(const[u,v]of[[0,0],[960,0],[0,540],[960,540]]){const w=O[2]+U[2]*u+V_[2]*v;if(w<.05){f++;continue}const x=(O[0]+U[0]*u+V_[0]*v)/w,y=(O[1]+U[1]*u+V_[1]*v)/w;a=Math.min(a,x);b=Math.max(b,x);c_=Math.min(c_,y);d=Math.max(d,y)}on=f<1&&a<1&&b>-1&&c_<1&&d>-1}const K=on?[...c(U),...c(V_),0,0,O[2],0,...c(O)].map(v=>+(v/O[2]).toPrecision(8)).join():'';if(K!==vk){vk=K;say2({k:'film',m:K})}}R.render(S,cam);halo.visible=false};
 const step=dt=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=2.9,tx=(s*-jy-c*jx)*sp,tz=(c*-jy+s*jx)*sp,k=1-Math.exp(-dt*7);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;P.x+=P.vx*dt;P.z+=P.vz*dt;
  push();const f=floor(P.x,P.z,P.y);P.y+=(f-P.y)*(1-Math.exp(-dt*18));const e=1-Math.exp(-dt*16);P.yaw+=(P.ty-P.yaw)*e;P.pit+=(P.tp-P.pit)*e;
  const n_=P.x<-8.3&&P.z<4?'st':null;if(n_!==nr){nr=n_;say2({k:'near',id:n_})}};
 const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const tick=t=>{if(!live)return;const rd=(t-l)/1000,dt=Math.min(.05,Math.max(0,rd));l=t;if(t-beat>450)jx=jy=0;P.eye=null;step(dt);if(rd>0&&rd<.4){slow=slow*.94+rd*.06;if(slow>.024&&qk>.55&&cnt>60&&cnt%60===0){qk*=.85;size(W,HH)}}cnt++;const k_=P.x.toFixed(4)+P.z.toFixed(4)+P.y.toFixed(3)+P.yaw.toFixed(4)+P.pit.toFixed(4)+W+HH+qk+Math.abs(exv-want()).toFixed(2);if(k_!==was){was=k_;idle=0}else idle++;if(idle<4||cnt<30)draw();raf(tick)};
 say2({k:'p',v:.95});await new Promise(f=>setTimeout(f,0));draw();say2('ready');if(!o.still){l=performance.now();raf(tick)}
 return m=>{if(m.k==='j'){jx=m.x;jy=m.y;beat=performance.now()}else if(m.k==='l'){P.ty-=m.x;P.tp=Math.max(-1.2,Math.min(1.35,P.tp-m.y))}else if(m.k==='size')size(m.w,m.h);else if(m.k==='at'){put(m.id!=null?AT[m.id]||AT.door:m.at);if(m.fov!==undefined||m.w){o.fov=m.fov;size(m.w||W,m.h||HH)}if(o.still)draw()}else if(m.k==='walk'){for(let i=0;i<(m.n||60);i++){jx=m.x||0;jy=m.y??-1;step(1/60)}jx=jy=0;if(o.still&&m.draw)draw();return{x:P.x,z:P.z,y:P.y,yaw:P.yaw}}else if(m.k==='end'){live=false;geos.forEach(g=>g.dispose());for(const x of[mir,sg,lm,lm1,nz,rel,...cubes,hg,hm,...ms])x.dispose();R.dispose();R.forceContextLoss?.()}}}
if(typeof document==='undefined'){let f=null,w=[];self.onmessage=async e=>{const m=e.data;if(m.cv){try{f=await open(m.cv,m,x=>postMessage(x));for(const q of w)f(q)}catch(x){postMessage('bad '+x)}}else f?f(m):w.push(m)}}
