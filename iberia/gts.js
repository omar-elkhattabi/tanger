// Grand Central Terminal, behind the gates of the Main Concourse: the long walk that joins all the ways down, the ramps and platforms of tracks 20 to 33 and the trains that stand there. Runs in its own worker.
import * as T from '../lib/three/build/three.module.js';
const VS=`attribute vec4 q0;attribute vec4 q1;uniform vec3 plo,psp;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform float KV;
void main(){vec4 w=vec4(plo+q0.xyz/65535.*psp,1.);vW=w.xyz;float a=floor(q0.w/256.),b=q0.w-a*256.;vec2 o=vec2(a,b)/255.*2.-1.;vec3 n=vec3(o.x,1.-abs(o.x)-abs(o.y),o.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);vN=normalize(n);vU=q1.xy/65535.;
#ifdef COD
float r=floor(q1.x/256.),h=floor(q1.y/256.);vC=vec4(r,q1.x-r*256.,h,q1.y-h*256.);vC.rgb=pow(vC.rgb/255.,vec3(2.2));
#endif
vL=q1.zw/vec2(32767.,65535.);vP=vec4(0.);if(q1.z>=32768.){float a_=q1.z-32768.,h_=floor(a_/256.),b_=floor(q1.w/256.),g_=h_*8.+floor((q1.w-b_*256.)/32.);vP=vec4(max(vec3(g_+(a_-h_*256.-128.)*2.,g_,g_+(b_-128.)*2.),0.)/1023.,1.);vP.rgb=pow(vP.rgb,vec3(2.2))*KV;}gl_Position=projectionMatrix*modelViewMatrix*w;}`;
const FS=`precision highp float;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform sampler2D map,lmap,nz;uniform samplerCube env;uniform vec3 cam,eC,eA,eB;uniform float K,lin,refl,ex,mY;uniform vec2 res;uniform sampler2D mir;uniform mat4 mVP;
vec3 L3(vec3 c){return c*(c*(c*.305306+.682171)+.012523);}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 film(vec3 c){c=max(c,0.);return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
vec3 box(vec3 r,float l){vec3 q=max((eA-vW)/r,(eB-vW)/r);float t=min(q.x,min(q.y,q.z));bool in_=all(greaterThan(vW,eA-.5))&&all(lessThan(vW,eB+.5));return min(textureLod(env,in_&&t>0.?vW+r*t-eC:r,l).rgb,vec3(9.));}
vec3 joint(vec2 p,float s,float w,float d){vec2 q=fract(p/s)-.5,f=abs(q);float b=(w*2.2+.0012)/s;vec2 e=smoothstep(.5-b,.5-w*.4/s,f)*sign(q)*(1.-smoothstep(1.2,5.,d));return vec3(e.x,0.,e.y);}
vec4 tile(vec2 p,float s,float w){vec2 q=p/s,i=floor(q),f=abs(fract(q)-.5),fw=fwidth(q)+1e-5;float e=max(f.x,f.y),a=.5-w/s,m=smoothstep(a-max(fw.x,fw.y),a+max(fw.x,fw.y)*.6,e);m*=min(1.,w/s*3./max(fw.x+fw.y,1e-4)+.0);return vec4(m,h1(i+.5),h1(i+7.3),e);}
// old chewing gum, trodden flat: a few dark rounds
float gum(vec2 p){vec2 q=p/.43,i=floor(q);float g=0.;for(int k=0;k<2;k++){vec2 j_=i+vec2(float(k)*17.,float(k)*31.);vec2 c=vec2(h1(j_),h1(j_+3.7))*.7+.15;float r=.020+.030*h1(j_+9.1);g=max(g,smoothstep(r,r*.55,length(fract(q)-c))*step(.52,h1(j_+5.3)));}return g;}
void main(){vec3 N=normalize(vN),V=cam-vW;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 L=vP.a>.5?vP.rgb:L3(texture2D(lmap,vL).rgb)*K,a=vec3(.5),c;float al=1.,f0=.04,ro=.4,met=0.,F9=.96,wob=0.;L=mix(vec3(dot(L,vec3(.33,.55,.12))),L,.75);
 vec2 W2=abs(N.x)>.5?vW.zy:vW.xy,P2=vW.xz;float fl=0.,near=1.-smoothstep(3.,9.,dist);
#ifdef WT
 {vec2 p=vec2(W2.x,W2.y-fl);vec4 t=tile(p,TS,.0014),n1=texture2D(nz,W2*.11),n2=texture2D(nz,W2*.9),n5=texture2D(nz,W2*7.);a=TC*(.975+.05*t.y)*mix(vec3(1.),vec3(1.015,1.,.97),t.z);a*=mix(1.,.93,smoothstep(.45,.8,n1.b));a*=mix(1.,.72,smoothstep(.75,.0,p.y)*(.35+.65*n2.g));a*=mix(1.,.90,smoothstep(1.9,2.5,p.y)*n1.g);float j_=t.x*smoothstep(14.,3.,dist)+t.x*.35*smoothstep(3.,14.,dist);a=mix(a,a*GRT*(.8+.4*n2.b),j_);
  ro=.10+.05*n2.g+.4*t.x;f0=.055*(1.-t.x*.9);vec3 e=joint(p,TS,.0014,dist);vec2 b=(vec2(t.y,t.z)-.5)*.014+(n2.gb-.5)*.012;vec3 X=abs(N.x)>.5?vec3(0,0,1):vec3(1,0,0);N=normalize(N+X*(b.x*near+e.x*.55)+vec3(0.,b.y*near+e.z*.55,0.));}
#endif
#ifdef FQ
 {vec2 p=P2;float bd=step(abs(fract(p.y/2.828+.18)-.5),.107)+step(abs(fract(p.x/3.434+.02)-.5),.088);vec4 t=tile(p,.203,.0048),n1=texture2D(nz,p*.7),n2=texture2D(nz,p*.09),n3=texture2D(nz,p*6.3),n4=texture2D(nz,p*2.3);vec3 b=mix(mix(vec3(.372,.200,.128),vec3(.415,.228,.147),t.y),mix(vec3(.150,.130,.112),vec3(.172,.148,.126),t.z),min(bd,1.));a=b*(.93+.14*n1.g)*(.84+.30*mix(.5,n3.r,near))*(.92+.16*n4.g);
  float wear=smoothstep(.40,.75,n2.b);a*=mix(1.,.80,wear);a=mix(a,mix(vec3(.060,.048,.040),vec3(.030,.025,.021),n4.g),t.x*mix(.55,.92,near));a=mix(a,a*.38,gum(p)*.75);ro=.30+.12*n4.g+.10*wear+.4*t.x;f0=.045*(1.-.8*t.x);N=normalize(N+joint(p,.203,.0048,dist)*.42+vec3(n4.g-.5,0.,n4.b-.5)*.018*near);}
#endif
#ifdef ROSE
 {vec2 p=P2-vec2(25.2,-1.5);float r=length(p),th=atan(p.y,p.x),fw=max(fwidth(p.x),fwidth(p.y))+1e-4;vec2 cq=fract(p/.0262)-.5;float gj=smoothstep(.40,.47,max(abs(cq.x),abs(cq.y)))*smoothstep(9.,2.,dist);
  vec3 cr=vec3(.50,.425,.270),bl=vec3(.035,.042,.215),rd=vec3(.40,.050,.038),dk=vec3(.022,.034,.028),ye=vec3(.55,.29,.040),gn=vec3(.030,.110,.062);a=mix(cr,bl,smoothstep(4.0-fw,4.0+fw,r));
  float k=floor(th/.785398+.5),al_=th-k*.785398;vec2 l=r*vec2(cos(al_),sin(al_));float odd=mod(k,2.),L_=odd>.5?3.95:4.05;float hwid=max(0.,(L_-l.x)*.128)*step(l.x,L_);float in_=smoothstep(hwid+fw,hwid-fw,abs(l.y));a=mix(a,mix(rd,dk,smoothstep(-fw,fw,l.y)),in_*step(.45,r));
  float a2=mod(th,.785398)-.392699;float yl=abs(r*sin(a2));a=mix(a,ye,smoothstep(.052+fw,.052-fw,yl)*smoothstep(.55,.6,r)*step(r,5.4));
  vec2 g=vec2(dot(p,vec2(.7071,-.7071)),dot(p,vec2(.7071,.7071)));if(r>4.0&&g.x>0.&&abs(g.y)<(6.6-g.x)*.62&&g.x>3.2){a=gn;vec2 u=(g-vec2(4.62,0.))/vec2(.30,.24);float n_=max(step(abs(abs(u.y)-.8),.16)*step(abs(u.x),1.),step(abs(u.x+u.y*1.05),.24)*step(abs(u.y),.9)*step(abs(u.x),1.));a=mix(a,ye,n_);}
  a=mix(a,vec3(.045,.050,.044),smoothstep(.80+fw,.80-fw,r));vec4 n1=texture2D(nz,p*.6),n2=texture2D(nz,p*2.7);vec2 id=floor(p/.0262);a*=(.90+.18*h1(id))*(.90+.18*n1.g);a=mix(a,vec3(.05,.045,.038),gj*.75);a*=mix(1.,.78,smoothstep(.45,.8,texture2D(nz,p*.12).b));ro=.36+.12*n2.g;f0=.04;}
#endif
#ifdef FG
 {vec2 p=P2;vec4 t=tile(p,.305,.0021),n1=texture2D(nz,p*1.9),n2=texture2D(nz,p*.09),n3=texture2D(nz,p*5.3),n4=texture2D(nz,p*3.7+.4);vec3 b=TC;float sp=1.;
 #ifdef FO
 float bd=step(abs(fract((p.y+8.)/3.1)-.5),.10)+step(p.x,28.95)+step(31.4,p.x);b=mix(vec3(.300,.130,.080),vec3(.175,.158,.140),min(bd,1.));
 #endif
 #ifdef FP
 float d=abs(p.y+7.);b=p.x>52.?(d>2.72&&d<3.03?vec3(.115,.108,.100):vec3(.375,.350,.310)):d<1.53?vec3(.255,.165,.140):d<1.84?vec3(.115,.105,.10):d>2.72?vec3(.14,.13,.12):vec3(.300,.280,.252);sp=p.x>52.?.45:1.;
 #endif
 float gr=mix(.5,n3.r,near),ch=mix(.5,n4.g,near);a=b*(.965+.07*t.y)*(1.+sp*((gr-.5)*.62+(ch-.5)*.50))*(.92+.16*n1.g);a=mix(a,b*.30,smoothstep(.80,.92,n3.r)*sp*.7*near);a=mix(a,a*.36,t.x*mix(.6,1.,near));float dirt=smoothstep(.42,.8,n2.b);a*=mix(1.,.80,dirt);a=mix(a,a*.42,gum(p+7.)*.7);ro=.34+.12*n1.g+.12*dirt+.4*t.x;f0=.042*(1.-.8*t.x);N=normalize(N+joint(p,.305,.0021,dist)*.35);}
#endif
#ifdef FY
 {vec2 q=P2/.061,f=fract(q)-.5;float d=length(f),k=smoothstep(.34,.20,d);vec4 n1=texture2D(nz,P2*.8),n3=texture2D(nz,P2*.12);float fd=1.-smoothstep(4.,11.,dist);a=vec3(.56,.335,.060)*mix(.90,mix(.74,1.10,k),fd)*(.80+.30*n1.g);a=mix(a,vec3(.13,.10,.06),smoothstep(.45,.9,n3.b)*.60*(.5+.8*n1.b));vec4 t=tile(P2,.61,.003);a*=1.-.5*t.x;N=normalize(N+vec3(f.x,0.,f.y)*smoothstep(.12,.3,d)*smoothstep(.42,.3,d)*fd*1.1);ro=.6;f0=.03;}
#endif
#ifdef CP
 {vec2 q=P2/.915,f=abs(fract(q)-.5)*.915;float j=.4575-max(f.x,f.y);vec2 i=floor(q);float k=h1(i);vec4 n=texture2D(nz,P2*.33),n2=texture2D(nz,P2*1.7),n3=texture2D(nz,P2*.07);
  vec2 zc=floor(vec2(i.x+1.,i.y)/vec2(4.,5.));float pf=step(.48,h1(zc+2.7))*step(.06,h1(i+9.1)),hole=0.;                // some fields are of punched sheet
  a=vec3(.350,.296,.240)*(.90+.16*k)*(.90+.20*n.g);a=mix(a,vec3(.150,.118,.090),smoothstep(.50,.80,n3.g*.6+n2.b*.4)*.55);
  if(pf>.5){vec2 h=P2/vec2(.0300,.0260);h.x+=mod(floor(h.y),2.)*.5;vec2 c=(fract(h)-.5)*vec2(.0300,.0260);float fw=max(fwidth(P2.x),fwidth(P2.y))+1e-5,d=length(c)-.0104,m=smoothstep(fw*.7,-fw*.7,d);m=mix(m,.43,smoothstep(.006,.022,fw));m*=smoothstep(.020,.026,j);hole=m;a*=mix(1.,.10,m);}
  a*=mix(.34,1.,smoothstep(.0035,.0035+max(.005,fwidth(P2.x)),j));a=mix(a,a*1.10,smoothstep(.03,.02,j)*pf);
  N=normalize(N+vec3(h1(i+3.)-.5,0.,h1(i+5.)-.5)*.022+(vec3(n2.g,n2.b,n.g)-.5)*.012*near);f0=.030*(1.-hole);ro=.42+.14*n.g+.3*pf;}
#endif
#ifdef VLT
 {float y=vW.y+10.2,th=atan(y-1.95,-7.-vW.z);vec2 p=vec2(vW.x*.12,th*.9);vec4 n1=texture2D(nz,p),n2=texture2D(nz,p*vec2(4.3,1.3)),n3=texture2D(nz,vec2(vW.x*.35,th*.12)),n4=texture2D(nz,p*13.);a=vec3(.50,.465,.375)*(.88+.20*n1.g)*(.93+.12*n4.g);float ly=y+.9*(n3.g-.5)+.35*(n2.g-.5),so=smoothstep(3.1,1.95,ly);a=mix(a,vec3(.135,.115,.088),so*(.35+.55*n2.g));a=mix(a,vec3(.30,.235,.155),smoothstep(.50,.95,n2.b*.6+n1.b*.4)*.45);float fk=n1.b*.45+n2.g*.35+n4.g*.20;a=mix(a,vec3(.24,.205,.155),smoothstep(.60,.76,fk)*.40);a=mix(a,vec3(.105,.085,.065),smoothstep(.735,.80,fk+.06*(n4.b-.5))*.7);float s=abs(fract((vW.x-44.6)/2.4+.5)-.5)*2.4;a*=mix(.80,1.,smoothstep(.002,.014,s+.01*n4.g));float dr=texture2D(nz,vec2(vW.x*1.9,th*.07)).g;a*=mix(1.,.72,smoothstep(.62,.85,dr)*smoothstep(4.6,2.2,y));N=normalize(N+(vec3(n2.g,n2.b,n4.g)-.5)*.055*near+vec3(n1.g-.5,0.,n1.b-.5)*.05);ro=.20+.12*n2.g+.35*so;f0=.055*(1.-.6*so);}
#endif
#ifdef TRK
 {vec4 n=texture2D(nz,W2*vec2(.5,.16)),n2=texture2D(nz,W2*2.1);a=vec3(.034,.030,.026)*(.5+1.*n.g)*(.7+.6*n2.r);a=mix(a,vec3(.10,.055,.03),smoothstep(.55,.8,n.b)*.4);ro=.5;f0=.035;}
#endif
#ifdef STRP
 {float s=step(.5,fract((vW.x+vW.y)/.42));vec4 n=texture2D(nz,W2*.7);a=mix(vec3(.56,.52,.46),vec3(.42,.055,.045),s)*(.45+.65*n.g);ro=.6;}
#endif
#ifdef SS
 {vec4 n=texture2D(nz,vec2(W2.x*.22,W2.y*7.)),n2=texture2D(nz,W2*.33),n3=texture2D(nz,vec2(W2.x*.05,W2.y*2.));float y=vW.y+.93;float gr_=texture2D(nz,vec2(vW.z*.9,vW.y*.06)).g;a=vec3(.54,.53,.50)*(.93+.10*n.r)*(.92+.14*n2.g);met=1.;ro=.25+.10*n.g+.08*n2.b;a*=mix(1.,.55,smoothstep(.45,-.55,y+.25*(n2.g-.5)));a*=mix(1.,.90,smoothstep(.55,.8,n3.g));a*=mix(1.,.80,smoothstep(.55,.9,gr_)*(.4+.6*smoothstep(.9,2.1,y)));ro+=.12*smoothstep(.5,.9,gr_);N=normalize(N+vec3((n2.g-.5)*.012,(n3.g-.5)*.020,(n2.b-.5)*.012));}
#endif
#ifdef TER
 {vec2 p=P2;vec4 t=tile(p,1.22,.0016),n1=texture2D(nz,p*1.9),n3=texture2D(nz,p*5.7),n4=texture2D(nz,p*3.3+.4),n2=texture2D(nz,p*.11);vec3 b=mix(vec3(.118,.066,.040),vec3(.088,.060,.041),step(.62,t.y));a=b*(.95+.10*t.z)*(1.+((mix(.5,n3.r,near)-.5)*.9+(n4.g-.5)*.5));a=mix(a,vec3(.42,.34,.22),smoothstep(.86,.97,n3.r)*.6*near);a*=.80+.30*n2.g;a=mix(a,a*.4,t.x*mix(.5,1.,near));a=mix(a,a*.5,gum(p)*.5);ro=.16+.12*n1.g+.25*t.x;f0=.045;N=normalize(N+vec3(n4.g-.5,0.,n4.b-.5)*.012*near);}
#endif
#ifdef PLT
 {vec2 p=P2+vec2(0.,0.);
 #ifdef RMP
 p.y=(vW.z+9.35)*1.005;vec3 b0=vec3(.355,.225,.165);
 #else
 vec3 b0=vec3(.385,.270,.205);
 #endif
 vec4 t=tile(p,.61,.0024),n1=texture2D(nz,p*1.7),n2=texture2D(nz,p*.09),n3=texture2D(nz,p*5.3),n4=texture2D(nz,p*3.1+.3);a=b0*(.96+.07*t.y)*mix(vec3(1.),vec3(1.03,.985,.96),t.z);a*=1.+((mix(.5,n3.r,near)-.5)*.42+(mix(.5,n4.g,near)-.5)*.40);a*=.90+.18*n1.g;float w_=smoothstep(.38,.78,n2.b);a*=mix(1.,.76,w_);a=mix(a,vec3(.055,.046,.040),t.x*mix(.55,.95,near));a=mix(a,a*.40,gum(p+3.)*.7);
  float st=smoothstep(.60,.86,texture2D(nz,p*vec2(.31,.17)).b);a*=mix(1.,.70,st*.8);ro=.44+.16*n1.g+.18*w_+.3*t.x;f0=.040*(1.-.8*t.x);N=normalize(N+joint(p,.61,.0024,dist)*.40+vec3(n4.g-.5,0.,n4.b-.5)*.016*near);}
#endif
#ifdef GRW
 {vec4 n=texture2D(nz,W2*vec2(.35,.11)+P2*.05),n2=texture2D(nz,W2*1.7+P2*.9),n3=texture2D(nz,vec2(W2.x*.9,W2.y*.05)+.3),n4=texture2D(nz,W2*6.1);if(abs(N.y)>.6){n=texture2D(nz,P2*.3);n2=texture2D(nz,P2*1.9);n3=n;n4=texture2D(nz,P2*6.);}float h=vW.y+2.17;a=mix(vec3(.095,.086,.070),vec3(.165,.150,.122),n.g)*(.75+.5*n2.g)*(.88+.24*n4.g);a=mix(a,vec3(.022,.020,.017),smoothstep(.42,.74,n3.g+.25*(n2.b-.5))*.85);a=mix(a,vec3(.26,.235,.19),smoothstep(.70,.80,n.b+.18*(n2.g-.5))*.7);a=mix(a,vec3(.12,.060,.030),smoothstep(.68,.9,n3.b)*.45);float bd=abs(fract(h/.61+.5)-.5)*.61;a*=mix(.72,1.,smoothstep(.002,.012,bd+.012*n4.g));N=normalize(N+(vec3(n2.g,n2.b,n4.g)-.5)*.16*near);ro=.8;f0=.03;}
#endif
#ifdef WAL
 {float h=vW.y+2.17+.0;vec2 p=vec2(vW.z,vW.y);vec4 n=texture2D(nz,p*vec2(.21,.13)),n2=texture2D(nz,p*1.13),n3=texture2D(nz,vec2(p.x*.8,p.y*.045)+.2),n4=texture2D(nz,p*4.7);float pe=n.b*.52+n2.g*.33+n4.g*.15,ed=.50+.05*sin(p.x*.7)-.06*smoothstep(1.5,4.5,h);vec3 cr=vec3(.46,.385,.265)*(.84+.24*n2.g)*(.92+.14*n4.g),co=vec3(.150,.128,.098)*(.6+.8*n2.b)*(.8+.4*n4.g),gr=vec3(.088,.098,.070)*(.74+.5*n2.g);float up=smoothstep(2.35,2.45,h+.05*(n4.g-.5));float k=smoothstep(ed-.012,ed+.012,pe);vec3 top=mix(cr,co,k);top=mix(top,top*.52,(1.-smoothstep(0.,.030,abs(pe-ed-.02)))*.8);vec3 bot=mix(gr,co*.8,smoothstep(.60,.64,pe));a=mix(bot,top,up);a=mix(a,vec3(.030,.025,.020),smoothstep(.52,.86,n3.g)*.78);a=mix(a,vec3(.14,.075,.035),smoothstep(.64,.92,n3.b)*.45*up);a*=mix(.45,1.,smoothstep(.0,1.1,h));a*=mix(1.,.35,smoothstep(3.9,5.4,h));float dE=dFdx(k)+dFdy(k);N=normalize(N+(vec3(n2.g,n2.b,n4.g)-.5)*.13*near);ro=.62;f0=.035;}
#endif
#ifdef BAL
 {vec2 p=P2/.052;vec2 ip=floor(p),fp=fract(p);float d1=9.,d2=9.;vec2 id=vec2(0.);for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(float(i),float(j)),o_=vec2(h1(ip+g),h1(ip+g+5.7))*.86+.07;float d=length(g+o_-fp);if(d<d1){d2=d1;d1=d;id=ip+g;}else d2=min(d2,d);}float e=smoothstep(.02,.22,d2-d1),fd=1.-smoothstep(3.,9.,dist),k=h1(id+2.1);vec4 n=texture2D(nz,P2*.4),n2=texture2D(nz,P2*3.);vec3 st=mix(vec3(.105,.095,.082),vec3(.20,.18,.155),k)*(.7+.5*n2.g);a=mix(vec3(.105,.094,.080)*(.75+.5*n2.g),st*mix(.16,1.,e),fd);a*=.55+.6*n.g;a=mix(a,vec3(.075,.045,.026),smoothstep(.5,.8,n.b)*.55);N=normalize(N+vec3(h1(id+3.)-.5,0.,h1(id+8.)-.5)*1.1*fd);ro=.85;f0=.025;}
#endif
#ifdef MPL
 {vec2 p=W2;float r_=floor(p.y/.46);vec2 q=vec2(p.x/.92+.5*mod(r_,2.),p.y/.46);vec2 f=abs(fract(q)-.5)*vec2(.92,.46);float j_=min(.46-f.x,.23-f.y);vec4 n=texture2D(nz,p*.5),n2=texture2D(nz,p*3.);a=vec3(.60,.46,.29)*(.93+.12*h1(floor(q)))*(.88+.2*n.g)*(.94+.12*n2.g);a*=mix(.55,1.,smoothstep(.0015,.006,j_));a*=mix(.70,1.,smoothstep(.0,.8,p.y));ro=.42;f0=.045;}
#endif
#ifdef PAINT
 {float g0=floor(vC.a+.5),mt=floor(g0/32.),g=(g0-mt*32.)/31.;a=vC.rgb;vec4 n=texture2D(nz,W2*.8+P2*.3);if(mt>.5&&mt<1.5){met=1.;vec4 b=texture2D(nz,vec2(dot(vW,vec3(.31,.0,.29)),vW.y*7.+dot(vW,vec3(.0,.0,.1))));a*=1.04*(.90+.12*b.r)*(.90+.18*n.g);ro=.46-.28*g+.12*n.g;}else{vec4 n2=texture2D(nz,W2*3.1+P2*1.7);a*=.955+.07*n.g;a*=1.-.06*near*smoothstep(.55,.8,n2.b);f0=.045*smoothstep(.0,.35,g);ro=.75-.58*g+.08*n2.g;N=normalize(N+(vec3(n2.g,n2.b,n.g)-.5)*.016*near*g);}}
#endif
#ifdef SIGN
 a=L3(texture2D(map,vU).rgb);f0=.04;ro=.25;
#endif
#ifdef SIGNT
 {vec4 s_=texture2D(map,vU);if(s_.a<.45)discard;a=L3(s_.rgb);L=vec3(LT_);f0=.04;ro=.35;}
#endif
#ifdef MSH
 {vec2 q=vec2(W2.x+W2.y,W2.x-W2.y)/.078;vec2 f=abs(fract(q)-.5),fw=fwidth(q);float e=max(f.x,f.y),w_=.055;float al_=smoothstep(.5-w_-max(fw.x,fw.y),.5-w_+.02,e)*min(1.,.34/max(fw.x,fw.y));if(al_<.30+.5*h1(gl_FragCoord.xy)*step(.25,max(fw.x,fw.y)))discard;a=vec3(.30,.30,.29);L=vec3(.55,.53,.48);f0=.08;ro=.4;}
#endif
#ifdef EMW
 {float y=vW.y/2.5,x=abs(fract((vW.x+6.75)*.5)-.5);vec4 n=texture2D(nz,vW.xy*vec2(.4,.7));c=mix(vec3(.62,.42,.22),vec3(1.9,1.35,.72),smoothstep(.1,.95,y))*(.75+.5*n.g)*(1.-.35*smoothstep(.35,.0,y));gl_FragColor=vec4(lin<.5?pow(film(c*ex),vec3(.4545)):c,1.);return;}
#endif
#ifdef EMIS
 c=vC.rgb*vC.a/16.;gl_FragColor=vec4(lin<.5?pow(film(c*ex),vec3(.4545)):c,1.);return;
#endif
#ifdef SIGNE
 c=L3(texture2D(map,vU).rgb)*3.6;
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
const HV=`attribute vec4 p;varying vec2 u;varying float k;void main(){u=position.xy;vec4 v=viewMatrix*vec4(p.xyz,1.);k=smoothstep(.8,3.,-v.z);v.xyz*=1.-min(.4,p.w*.4)/max(length(v.xyz),.6);v.xy+=position.xy*p.w;gl_Position=projectionMatrix*v;}`,HF=`precision highp float;varying vec2 u;varying float k;void main(){float r=length(u);if(r>1.)discard;float a=1.-r;gl_FragColor=vec4(vec3(.17,.155,.125)*a*a*a*k,1.);}`;
const M={ter:{s:'TER',fl:1},rmp:{s:'PLT',def:'RMP'},plt:{s:'PLT',fl:1},fy:{s:'FY',fl:1},mpl:{s:'MPL'},mf:{s:'FG',tc:[.42,.36,.29]},grw:{s:'GRW'},wal:{s:'WAL'},bal:{s:'BAL'},ss:{s:'SS'},paint:{s:'PAINT',cod:1},sign:{s:'SIGN'},signt:{s:'SIGNT',lt:.62},signe:{s:'SIGNE'},emis:{s:'EMIS',cod:1},emw:{s:'EMW'},msh:{s:'MSH',ds:1},glassd:{s:'GLASS',tr:1,ga:.42}};
export async function open(cv,o,say){const A=o.base,q=o.v||'',R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;const say2=x=>say&&say(x);
 let got_=0;const pull=async u=>{for(let i=0;;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status+' '+u);const b=await r.arrayBuffer();clearTimeout(t);say2({k:'p',v:.5*++got_/4});return b}catch(e){clearTimeout(t);if(i>1)throw e}}};
 const tex=async(n,mm)=>{const b=new Blob([await pull(A+'gts-'+n+'.webp'+q)],{type:'image/webp'}),i=await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b)),t=new T.Texture(i);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.NoColorSpace;t.generateMipmaps=!!mm;t.minFilter=mm?T.LinearMipmapLinearFilter:T.LinearFilter;t.anisotropy=mm?Math.min(6,R.capabilities.getMaxAnisotropy()):1;t.needsUpdate=true;t.onUpdate=()=>{t.onUpdate=null;i.close?.()};return t};
 const[buf,lm,lm1,sg]=await Promise.all([pull(A+'gts-hall.bin'+q).then(async b=>{const u=new Uint8Array(b);return u[0]===31&&u[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}),tex('lm0'),tex('lm1'),tex('signs',1)]);
 // wear and dirt: a small sheet of cloudy grain, made here
 const nz=(()=>{const n=256,d=new Uint8Array(n*n*4);let s=7;const rnd=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;const f=[8,16,4,128].map((b0,ch)=>{const v=new Float32Array(n*n);let am=1,su=0;for(let b=b0,o_=0;o_<(ch===0?1:4)&&b<=n;b*=2,o_++){const g=new Float32Array(b*b).map(()=>rnd());for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x*b/n,Y=y*b/n,i=X|0,j=Y|0;let u=X-i,w=Y-j;u=u*u*(3-2*u);w=w*w*(3-2*w);const G=(a,c)=>g[(c%b)*b+a%b];v[y*n+x]+=am*((G(i,j)*(1-u)+G(i+1,j)*u)*(1-w)+(G(i,j+1)*(1-u)+G(i+1,j+1)*u)*w)}su+=am;am*=.55}return v.map(x=>x/su)});for(let i=0;i<n*n;i++){d[i*4]=rnd()*255;d[i*4+1]=Math.max(0,Math.min(1,(f[1][i]-.5)*1.9+.5))*255;d[i*4+2]=Math.max(0,Math.min(1,(f[2][i]-.5)*1.9+.5))*255;d[i*4+3]=255}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
 const U8=new Uint8Array(buf),n=new Uint32Array(buf.slice(0,4))[0],H=JSON.parse(new TextDecoder().decode(U8.subarray(4,4+n)));let off=4+n;const v3=(x,y,z)=>new T.Vector3(x,y,z),YP=-.95;
 const gf={c:2305,i:false,f:0};{const gl=R.getContext(),o_=gl.frontFace.bind(gl);gl.frontFace=m=>{gf.c=m;o_(gf.i?m^1:m)};gf.f=i=>{gf.i=i;gl.frontFace(gf.c)}}
 const S=new T.Scene(),mir=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),m2=new T.PerspectiveCamera(),c4=new T.Vector4(),q4=new T.Vector4();S.background=new T.Color(0x040404);const cam=new T.PerspectiveCamera(70,1,.05,110);
 const EN=[[[29.6,1.7,-4.5],[-2.6,0,-9.35],[87.2,3.3,0]],[[3.8,.9,-27],[-2.6,-2.17,-112],[10.4,3.3,-9]],[[35.7,.9,-27],[17.8,-2.17,-112],[66,3.3,-9]],[[80.5,.9,-27],[73.4,-2.17,-112],[87.2,3.3,-9]]].map(e=>({eC:{value:v3(...e[0])},eA:{value:v3(...e[1])},eB:{value:v3(...e[2])},env:{value:null}})),cubes=EN.map(()=>new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));
 const sh={plo:{value:v3(...H.lo)},psp:{value:v3(...H.sp)},KV:{value:H.kv},lin:{value:0},res:{value:new T.Vector2()},ex:{value:1},cam:{value:v3(0,0,0)},refl:{value:0},nz:{value:nz},map:{value:sg},tm:{value:0},mir:{value:lm},mVP:{value:new T.Matrix4()},mY:{value:-99}};
 const ms=[],geos=[],meshes=[];const mk=(k,zi)=>{const d=M[k],df={[d.s]:1};if(d.cod)df.COD=1;if(d.fl)df.FLOOR_=1;if(d.def)df[d.def]=1;if(d.tc)df.TC='vec3('+d.tc.map(v=>v.toFixed(3)).join()+')';if(d.ts){df.TS=d.ts.toFixed(3);df.GRT=d.gr.toFixed(2)}if(d.ga)df.GA=d.ga.toFixed(2);if(d.lt)df.LT_=d.lt.toFixed(2);const e=EN[zi>3?zi-3:zi],l=zi>3?1:0;
  const m=new T.ShaderMaterial({defines:df,vertexShader:VS,fragmentShader:FS,side:d.tr||d.ds?T.DoubleSide:T.FrontSide,transparent:!!d.tr,depthWrite:!d.tr,blending:d.tr?T.CustomBlending:T.NormalBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...sh,...e,lmap:{value:l?lm1:lm},K:{value:H.k[l]}}});m.userData={k,fl:!!d.fl};ms.push(m);return m},MC={},mat=(k,z)=>MC[k+z]||(MC[k+z]=mk(k,z));
 {const nv=H.nv,a=new Uint16Array(nv*8);for(let i=0;i<8;i++){let p=0;const lo=U8.subarray(off,off+nv),hi=U8.subarray(off+nv,off+2*nv);off+=2*nv;for(let j=0;j<nv;j++){p=(p+lo[j]+(hi[j]<<8))&65535;a[j*8+i]=p}}
  const nt=H.nt,b0=U8.subarray(off,off+nt),b1=U8.subarray(off+nt,off+2*nt),b2=U8.subarray(off+2*nt,off+3*nt),ix=nv<65536?new Uint16Array(nt):new Uint32Array(nt);let p=0;for(let j=0;j<nt;j++){const z=b0[j]|b1[j]<<8|b2[j]<<16;p+=(z>>>1)^-(z&1);ix[j]=p}
  const ib=new T.InterleavedBuffer(a,8),I=new T.BufferAttribute(ix,1),q0=new T.InterleavedBufferAttribute(ib,4,0,false),q1=new T.InterleavedBufferAttribute(ib,4,4,false);for(const[b,gs]of H.p){const g=new T.BufferGeometry();g.setAttribute('q0',q0);g.setAttribute('q1',q1);g.setAttribute('position',q0);g.setIndex(I);g.boundingSphere=new T.Sphere(v3(b[0],b[1],b[2]),b[3]);const me=new T.Mesh(g,gs.map(([k,s,l],i)=>{g.addGroup(s,l,i);return mat(k,b[4])}));me.userData.z=b[4];S.add(me);meshes.push(me);geos.push(g)}}
 const HL=[];for(let i=0;i<H.lg.length;i+=5){const[x,y,z,a,b]=H.lg.slice(i,i+5);const L=Math.max(a,b),k=Math.max(1,Math.round(L/.8));for(let j=0;j<k;j++){const d=((j+.5)/k-.5)*L;HL.push(x+(a>=b?d:0),y-.03,z+(a>=b?0:d),.42)}}
 const hg=new T.InstancedBufferGeometry();{const p=new T.PlaneGeometry(2,2);hg.setIndex(p.index);hg.setAttribute('position',p.attributes.position)}hg.instanceCount=HL.length/4;hg.setAttribute('p',new T.InstancedBufferAttribute(new Float32Array(HL),4));const hm=new T.ShaderMaterial({vertexShader:HV,fragmentShader:HF,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),halo=new T.Mesh(hg,hm);halo.frustumCulled=false;halo.renderOrder=9;halo.visible=false;S.add(halo);
 for(const e of EN)e.env.value=cubes[0].texture;
 {const seen=new Set(),Q=[];S.traverse(o=>{if(o.isMesh)for(const m of[].concat(o.material)){const id=JSON.stringify(m.defines||0);if(!seen.has(id)){seen.add(id);Q.push([o,m])}}});const all=Q.length;let done=0;const okp=m=>{const p=R.properties.get(m).currentProgram;return !p||p.isReady()};const lane=async()=>{for(let j;j=Q.shift();){const[o,m]=j,k=o===halo?o:new T.Mesh(o.geometry,m);try{R.compile(k,cam,S)}catch(e){}for(let i=0;i<3000&&!okp(m);i++)await new Promise(f=>setTimeout(f,12));done++;say2({k:'p',v:.5+.42*done/all});await new Promise(f=>setTimeout(f,0))}};await Promise.all([lane(),lane(),lane()])}
 EN.forEach((e,i)=>{const cc=new T.CubeCamera(.05,110,cubes[i]);cc.position.copy(e.eC.value);cc.updateMatrixWorld(true);sh.cam.value.copy(cc.position);sh.lin.value=1;for(const x of EN)x.env.value=cubes[(i+1)%4].texture;for(const m of ms)if(m.transparent)m.visible=false;cc.update(R,S);for(const m of ms)m.visible=true});EN.forEach((e,i)=>e.env.value=cubes[i].texture);sh.lin.value=0;
 const PI=Math.PI,AT={gate:[27.5,-.6,PI,-.02],trk:[19.3,-.6,PI,-.02],trk29:[27.5,-.6,PI,-.02],trk2:[31.7,-.6,PI,-.02],trk3:[52.0,-.6,PI,-.02],trk4:[56.4,-.6,PI,-.02],trk5:[64.3,-.6,PI,-.02],plat:[24.4,-24,PI-.12,0]},P={x:0,z:0,y:0,h:1.65,yaw:0,pit:0,vx:0,vz:0,ty:0,tp:0};
 const floor=(x,z)=>YP*Math.min(1,Math.max(0,(-9.35-z)/9.15));
 const put=a=>{[P.x,P.z,P.yaw,P.pit]=a;P.y=floor(P.x,P.z);P.eye=a[5]??null;P.ty=P.yaw;P.tp=P.pit;P.rol=a[6]||0;P.vx=P.vz=0};put(o.at&&o.at.length?o.at:AT[o.at]||AT.gate);
 let was='',idle=0,jx=0,jy=0,beat=0,W=0,HH=0,live=true,l=0,qk=o.q||1,slow=0,cnt=0,exv=0,nr=null,mf=0,my=9,mp=9,mx=9e9,mz=0;
 const size=(w,h)=>{W=w;HH=h;const x=Math.max(2,Math.round(w*qk)),y=Math.max(2,Math.round(h*qk));R.setSize(x,y,false);cam.aspect=w/h;cam.fov=o.fov||(w<h?76:62);cam.updateProjectionMatrix();mir.setSize(Math.max(64,x*.5|0),Math.max(64,y*.5|0));sh.res.value.set(x,y)};size(o.w,o.h);
 const push=()=>{for(let k=0;k<3;k++)for(const[a,b,c,d,lv]of H.col){const RD=lv===3?.12:.26,ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((P.x-a)*ex+(P.z-b)*ez)/(ex*ex+ez*ez+1e-9))),dx=P.x-a-ex*t,dz=P.z-b-ez*t,r=Math.hypot(dx,dz);if(r<RD&&r>1e-5){P.x+=dx/r*(RD-r);P.z+=dz/r*(RD-r)}}};
 const want=()=>(1.12+.55*Math.max(0,Math.min(1,(P.z+12)/6)))*(o.exa||1);
 const draw=()=>{const y=P.eye??P.y+P.h;exv=o.still||!exv?want():exv+(want()-exv)*.05;sh.ex.value=exv;cam.position.set(P.x,y,P.z);cam.rotation.order='YXZ';cam.rotation.set(P.pit,P.yaw+PI,P.rol||0);cam.updateMatrixWorld();sh.cam.value.copy(cam.position);
  for(const m of meshes){m.visible=true;m.renderOrder=Math.round(Math.max(0,m.geometry.boundingSphere.center.distanceTo(cam.position)-m.geometry.boundingSphere.radius*.8)*4)}
  // the floor's own picture: the room seen from under it, everything lower cut away
  const Y=P.z>-13?0:YP;sh.mY.value=Y;if(P.pit<cam.fov*.0087+.02&&(o.still||mf++%2===0||Math.abs(P.yaw-my)+Math.abs(P.pit-mp)>.015||Math.hypot(P.x-mx,P.z-mz)>.06)){my=P.yaw;mp=P.pit;mx=P.x;mz=P.z;m2.position.set(P.x,2*Y-y,P.z);m2.rotation.order='YXZ';m2.rotation.set(-P.pit,P.yaw+PI,-(P.rol||0));m2.updateMatrixWorld();m2.matrixWorldInverse.copy(m2.matrixWorld).invert();m2.projectionMatrix.copy(cam.projectionMatrix);const E=m2.projectionMatrix.elements;E[5]*=-1;
   {const N=v3(0,1,0).transformDirection(m2.matrixWorldInverse),P0=v3(P.x,Y+.004,P.z).applyMatrix4(m2.matrixWorldInverse);c4.set(N.x,N.y,N.z,-P0.dot(N));sh.mVP.value.multiplyMatrices(m2.projectionMatrix,m2.matrixWorldInverse);q4.set((Math.sign(c4.x)+E[8])/E[0],Math.sign(c4.y)/Math.abs(E[5])+E[9]/E[5],-1,(1+E[10])/E[14]);c4.multiplyScalar(2/c4.dot(q4));E[2]=c4.x;E[6]=c4.y;E[10]=c4.z+1;E[14]=c4.w}
   m2.projectionMatrixInverse.copy(m2.projectionMatrix).invert();sh.lin.value=1;sh.refl.value=0;sh.mir.value=lm;sh.cam.value.copy(m2.position);for(const m of ms)if(m.userData.fl||m.transparent)m.visible=false;gf.f(true);R.setRenderTarget(mir);R.clear();R.render(S,m2);gf.f(false);for(const m of ms)m.visible=true;sh.lin.value=0;sh.cam.value.copy(cam.position)}sh.mir.value=mir.texture;
  sh.refl.value=1;halo.visible=true;R.setRenderTarget(null);R.render(S,cam);halo.visible=false};
 const step=dt=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=2.3,tx=(s*-jy-c*jx)*sp,tz=(c*-jy+s*jx)*sp,k=1-Math.exp(-dt*7);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;P.x+=P.vx*dt;P.z+=P.vz*dt;
  push();const f=floor(P.x,P.z);P.y+=(f-P.y)*(1-Math.exp(-dt*18));const e=1-Math.exp(-dt*16);P.yaw+=(P.ty-P.yaw)*e;P.pit+=(P.tp-P.pit)*e;
  const n_=P.z>.2?(P.x<23?'trk':P.x<29.6?'trk29':P.x<42?'trk2':P.x<54?'trk3':P.x<60?'trk4':'trk5'):null;if(n_!==nr){nr=n_;say2({k:'near',id:n_})}};
 const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const tick=t=>{if(!live)return;const rd=(t-l)/1000,dt=Math.min(.05,Math.max(0,rd));l=t;if(t-beat>450)jx=jy=0;P.eye=null;sh.tm.value=(t/1000)%60;step(dt);if(rd>0&&rd<.4){slow=slow*.94+rd*.06;if(slow>.024&&qk>.55&&cnt>60&&cnt%60===0){qk*=.85;size(W,HH)}}cnt++;const k_=P.x.toFixed(4)+P.z.toFixed(4)+P.y.toFixed(3)+P.yaw.toFixed(4)+P.pit.toFixed(4)+W+HH+qk+Math.abs(exv-want()).toFixed(2);if(k_!==was){was=k_;idle=0}else idle++;if(idle<4||cnt<30)draw();raf(tick)};
 say2({k:'p',v:.95});await new Promise(f=>setTimeout(f,0));draw();say2('ready');if(!o.still){l=performance.now();raf(tick)}
 return m=>{if(m.k==='j'){jx=m.x;jy=m.y;beat=performance.now()}else if(m.k==='l'){P.ty-=m.x;P.tp=Math.max(-1.2,Math.min(1.35,P.tp-m.y))}else if(m.k==='size')size(m.w,m.h);else if(m.k==='at'){put(m.id!=null?AT[m.id]||AT.gate:m.at);if(m.fov!==undefined||m.w){o.fov=m.fov;size(m.w||W,m.h||HH)}if(o.still)draw()}else if(m.k==='walk'){for(let i=0;i<(m.n||60);i++){jx=m.x||0;jy=m.y??-1;step(1/60)}jx=jy=0;if(o.still&&m.draw)draw();return{x:P.x,z:P.z,y:P.y,yaw:P.yaw}}else if(m.k==='end'){live=false;geos.forEach(g=>g.dispose());for(const x of[mir,sg,lm,lm1,nz,...cubes,hg,hm,...ms])x.dispose();R.dispose();R.forceContextLoss?.()}}}
if(typeof document==='undefined'){let f=null,w=[];self.onmessage=async e=>{const m=e.data;if(m.cv){try{f=await open(m.cv,m,x=>postMessage(x));for(const q of w)f(q)}catch(x){postMessage('bad '+x)}}else f?f(m):w.push(m)}}
