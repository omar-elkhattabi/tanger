// the ground floor of the Chrysler Building, walked through while the next place is being built. Runs in its own worker, so it stays smooth.
import * as T from '../lib/three/build/three.module.js';
const VS=`varying vec2 vU,vL;varying vec3 vW;attribute vec2 lm;uniform vec3 plo,psp;void main(){vU=uv*32.-16.;vL=lm;vec4 w=vec4(plo+position*psp,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`#define hf highp float
#define h2 highp vec2
#define h3 highp vec3
#define h4 highp vec4
precision mediump float;varying h2 vU,vL;varying h3 vW;uniform sampler2D map,lmap,mir,map2,ya,yb,yc,yd;uniform float hq,sk;uniform samplerCube env;uniform vec3 col;uniform h3 cam;uniform h4 eA[NE],eB[NE];uniform h2 eC[NE];uniform float K;uniform bool lin,refl,post;uniform h2 res;uniform sampler2D wm0,wm1,wm2;uniform h4 wp[3];uniform highp mat4 wv[3];uniform float dbg;
#if KIND==1
// the wall's own mirror picture: the room as seen from the eye put behind the wall
h4 wall_(h3 G,h2 wo){for(int i=0;i<3;i++){if(wp[i].w>90.)continue;hf d=dot(wp[i].xyz,vW)-wp[i].w;if(dot(G,wp[i].xyz)<.985||abs(d)>.10)continue;h4 h=wv[i]*vec4(vW-wp[i].xyz*d,1.);h2 u=clamp(h.xy/h.w*.5+.5+wo,.002,.998);h3 c=vec3(0.);for(int j=0;j<5;j++){h2 q=clamp(u+vec2(0.,(float(j)-2.)*.013),.002,.998);hf e=j==2?.28:j==1||j==3?.21:.15;c+=e*min(i==0?textureLod(wm0,q,1.4).rgb:i==1?textureLod(wm1,q,1.4).rgb:textureLod(wm2,q,1.4).rgb,vec3(14.));}return vec4(c,1.);   // honed stone: lights run a little up and down
}return vec4(0.);}
#endif
float h1(h2 p){hf q=fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);return q;}
#if KIND==1||KIND==3||KIND==4||KIND==6||KIND==7
float bx(hf u,hf h,hf w){hf q=smoothstep(-w,w,h-abs(u))*min(1.,h/w);return q;}
// what a ray meets at the ways out: the stepped lamps and the daylight in the doors
float sg_(h2 p,h2 a,h2 b){h2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float num(h2 u,hf sg){float d=min(min(sg_(u,vec2(-.07,3.50),vec2(-.20,3.24)),sg_(u,vec2(-.20,3.24),vec2(.0,3.24))),sg_(u,vec2(-.05,3.50),vec2(-.05,3.12)));
 if(sg<0.)d=min(d,min(min(sg_(u,vec2(.06,3.49),vec2(.19,3.49)),sg_(u,vec2(.19,3.49),vec2(.10,3.35))),min(sg_(u,vec2(.10,3.35),vec2(.20,3.22)),sg_(u,vec2(.20,3.22),vec2(.05,3.12)))));
 else d=min(d,min(min(sg_(u,vec2(.06,3.42),vec2(.13,3.50)),sg_(u,vec2(.13,3.50),vec2(.19,3.40))),min(sg_(u,vec2(.19,3.40),vec2(.05,3.12)),sg_(u,vec2(.05,3.12),vec2(.21,3.12)))));return d;}
vec3 ends(h3 p,h3 r,hf ro,hf sv){float nu=9.;hf k=0.;h3 h=p;float lx=0.;if(p.x<3.8){hf sg=sign(p.z);if(r.z*sg<.02)return vec3(0.);k=(sg*26.95-p.z)/r.z;h=p+r*k;if(ro<.03&&h.y>3.&&h.y<3.6&&abs(h.x-.665)<.3)nu=num(vec2(-(h.x-.665)*sg,h.y),sg);h.x=abs(h.x-.665);}else{if(r.x<.02)return vec3(0.);k=(30.95-p.x)/r.x;h=p+r*k;h.x=abs(h.z);lx=1.;}
 hf w=ro*k+.015,wv=w*sv;if(h.y<.2-wv||h.y>7.6||h.x>4.)return vec3(0.);float mid=smoothstep(.57+w,.57-w,h.x),top,side,sl;
 if(lx<.5){hf q=(h.x-1.06)/.485;top=mix(4.16-.33*floor(q),4.05,mid);side=smoothstep(1.06-w,1.06+w,h.x)*smoothstep(3.0+w,3.0-w,h.x);sl=abs(fract(q)-.5)*.485;}
 else{hf q=(h.x-.865)/.69;top=mix(6.36-.88*floor(q),7.25,mid);side=smoothstep(.86-w,.86+w,h.x)*smoothstep(3.62+w,3.62-w,h.x);sl=abs(fract(q)-.5)*.69;}
 if(mid>.5)sl=abs(h.x-.27);float g=max(mid,side)*smoothstep(2.82-wv,2.82+w,h.y)*smoothstep(top+wv,top-w,h.y)*(1.-.75*smoothstep(.045+w,.045-w,sl))*(1.-.35*smoothstep(.10,.22,sl));
 float d=ro>.045?0.:(smoothstep(.40+w,.40-w,h.x)+smoothstep(1.30-w,1.30+w,h.x)*smoothstep(2.76+w,2.76-w,h.x)*(1.-.8*smoothstep(.20+w,.20-w,abs(h.x-2.03))))*smoothstep(.75-w,.75+w,h.y)*smoothstep(2.18+w,2.18-w,h.y)*(1.-.7*smoothstep(.05+w,.05-w,abs(h.y-1.17)));
 g*=1.-.85*smoothstep(.024+w,.010,nu);return g*.80*vec3(1.,.72,.30)+d*.10*vec3(.55,.95,2.2);}
vec3 lamps(h3 p,h3 r,hf ro){hf az=abs(p.z);if(p.x<-.1&&az<16.6)return vec3(0.);vec3 e=vec3(0.);if(az>16.6&&p.x<3.8||p.x>19.)e=ends(p,r,ro,SV);if(az>(KIND==4?13.:17.7))return e;float s=0.;
 for(int i=0;i<NE;i++){hf d=dot(eC[i],r.xz);if(d>-.02)continue;hf t=dot(eC[i],eA[i].xy-p.xz)/d;if(t<.08)continue;h3 h=p+r*t;hf w=ro*t+.012,e1=eB[i].x;if(h.y<eB[i].y-w*2.||h.y>eB[i].z+w)continue;hf u=dot(h.xz-eA[i].xy,eA[i].zw);if(abs(u)>e1+w)continue;
  float a=bx(u,e1*(eB[i].w<1.5?.62:1.),w)*smoothstep(eB[i].y-w*1.8,eB[i].y+w*1.8,h.y)*smoothstep(eB[i].z+w,eB[i].z-w,h.y);
  if(eB[i].w<1.5)a*=1.-.9*bx(u,.045,w);else{hf g=(u/e1*.5+.5)*eB[i].w,q=min(fract(g),1.-fract(g))*2.*e1/eB[i].w;a*=(1.-.85*bx(q,.062,w))*(1.-.5*smoothstep(.1,.45,q));}
#ifdef STRIP
  if(eB[i].w<1.5)a*=1.7;
#endif
  s+=a;}
 
#ifdef STRIP
 return e*vec3(1.,.82,.6)+s*vec3(1.,.56,.17);
#else
 return e+s*vec3(1.,.72,.34);
#endif
}
#endif
#if KIND==8
vec3 wares(h2 u){h2 q=u*3.;hf X=(q.x+6.95)/3.28*3.;float P=floor(X),x=fract(X),y=(q.y-1.)/1.6;vec3 c=mix(vec3(.10,.13,.17),vec3(.035,.05,.075),smoothstep(.1,.7,y));c+=vec3(.55,.75,1.)*.9*smoothstep(.14,.0,y)*(.4+.6*x);c=mix(c,vec3(.10,.32,.95),smoothstep(.885,.895,y));
  hf row=(q.y-1.)*28.75;float ln=floor(row),col=floor(x*3.),rx=fract(x*3.),len=.35+.5*h1(vec2(ln,col+P*5.)),wd=fwidth(row);float t=step(.09,rx)*step(rx,len)*step(.22,h1(vec2(ln*3.,col+P)))*mix(step(.45,fract(row)),.42,clamp(wd*1.6-.4,0.,1.));bool pic=P==1.&&y>.16&&y<.52&&x>.10&&x<.90;
  c+=vec3(.75,.80,.82)*t*step(.18,y)*step(y,.84)*(pic?0.:.75);if(pic){float k=(y-.16)/.36;c=mix(vec3(.30,.26,.20),vec3(.62,.66,.66),k)*(.75+.35*sin(x*9.)*sin(x*23.+2.));c=mix(c,vec3(.10,.10,.10),step(k,.18+.45*h1(vec2(floor(x*16.),3.)))*.8);}return c;}
#endif
#if KIND==9
vec3 street(){h3 r=normalize(vW-cam),q=vec3(vW.x-.665,vW.y-1.65,0.),o;hf k;if(abs(vW.z)>16.5){hf sg=sign(vW.z);k=sg>0.?0.:1.;q=vec3(-sg*q.x,q.y,0.);o=vec3(-sg*r.x,r.y,r.z*sg);}else{k=2.;q=vec3(vW.z,q.y,0.);o=vec3(r.z,r.y,r.x);}
 o=normalize(q+o*22.);h2 h=vec2(atan(o.x,max(o.z,.001))/3.14159+.5,clamp((asin(o.y)*57.2958+16.)/50.,.003,.997));
 vec3 c=texture2D(map,vec2(clamp(h.x,.002,.998),(k+h.y)/3.)).rgb;c=mix(c,texture2D(map,vec2(.43,(k+.045)/3.)).rgb,smoothstep(-12.5,-15.,asin(o.y)*57.2958));float l=dot(c*c,vec3(.33));return mix(vec3(l),c*c,.85)*vec3(.80,.92,1.06);}
#endif
vec3 film(vec3 c){vec3 a=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return clamp(a,0.,1.);}
highp float oh(highp vec2 q){highp vec3 k=fract(vec3(q.xyx)*vec3(.1031,.1030,.0973));k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);}
float ox(highp vec2 p){highp vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(oh(i),oh(i+vec2(1.,0.)),f.x),mix(oh(i+vec2(0.,1.)),oh(i+vec2(1.,1.)),f.x),f.y);}
void main(){
#if KIND==4
 {hf d_=.9231*vW.x-.3846*(abs(vW.z)-14.1);if(vW.y<4.305&&d_<-.024&&d_>-.045&&vW.x>-.05&&vW.x<1.6&&abs(vW.z)>14.05&&abs(vW.z)<17.9)discard;}
#endif
#if KIND==13
 if(vW.x<.2&&vW.x>-.1&&abs(vW.z)>.74&&abs(vW.z)<.92&&vW.y<1.4&&vW.y>.8)discard;
#endif
h3 V=cam-vW;hf dist=length(V);V/=dist;
#if KIND==10||KIND==11
 h3 N=vec3(cos(vU.x)*cos(vU.y),sin(vU.y),sin(vU.x)*cos(vU.y));
#else
 h3 N=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(N,V)<0.)N=-N;
#endif
 vec3 a=col;
#if MAP
 h2 mu=vU;
#if KIND==2
 mu.x=abs(mu.x);
#endif
#if KIND==1
 h2 g1=dFdx(vU)*vec2(.872,1.),g2=dFdy(vU)*vec2(.872,1.);hf U=mod(vU.x*4.46+4.46,8.92)-4.46,dd=abs(U);vec2 sl=dd<.655?vec2(0.):dd<1.76?vec2(.655,1.76):dd<1.95?vec2(1.76,1.95):dd<2.6?vec2(1.95,2.6):dd<2.8?vec2(2.6,2.8):dd<3.63?vec2(2.8,3.63):dd<3.83?vec2(3.63,3.83):vec2(3.83,4.46);
 if(U<0.)dd=dd<.655?4.46+dd:sl.x+sl.y-dd;mu.x=dd/5.115;a=textureGrad(map,mu,g1,g2).rgb;
#elif KIND==3
 h2 g1=dFdx(vW.zx),g2=dFdy(vW.zx);hf mz=vW.z,mx=vW.x;
 if(abs(mz)<5.){h2 k=vec2(-1./20.4,-1./15.8);a=textureGrad(map,mx<15.6?vec2((5.1-mz)/20.4,1.-(mx+.1)/15.8):vec2((15.3-mz)/20.4,1.-(mx-15.5)/15.8),g1*k,g2*k).rgb;
  if(hq>0.){k=vec2(-1./10.2,-1./15.8);h2 j=vec2((5.1-mz)/10.2,0.);float y=mx<15.6?textureGrad(ya,vec2(j.x,1.-(mx+.1)/15.8),g1*k,g2*k).r:textureGrad(yb,vec2(j.x,1.-(mx-15.5)/15.8),g1*k,g2*k).r;a*=mix(1.,clamp((y+.015)/(dot(a,vec3(.299,.587,.114))+.015),0.,2.6),hq);}}
 else{hf sg=sign(mz);h2 k=vec2(1./14.,-sg/19.);a=textureGrad(map2,mz>0.?vec2((mz-4.9)/14.,1.-(mx+.1)/19.):vec2((18.9+mz)/14.,1.-(18.9-mx)/19.),g1*k,g2*k).rgb;
  if(hq>0.){k=vec2(1./14.,-sg/9.7);h2 j=mz>0.?vec2((mz-4.9)/14.,mx+.1):vec2((18.9+mz)/14.,18.9-mx);float y=j.y<9.5?textureGrad(yc,vec2(j.x,1.-(j.y+.1)/9.7),g1*k,g2*k).r:textureGrad(yd,vec2(j.x,1.-(j.y-9.4)/9.7),g1*k,g2*k).r;a*=mix(1.,clamp((y+.015)/(dot(a,vec3(.299,.587,.114))+.015),0.,2.6),hq);}}
#else
 a=texture2D(map,mu).rgb;
#endif
 float tx=a.g;a=pow(a,vec3(2.2));
#if KIND==0&&!EMIT
 if(vW.x>-.1&&(abs(vW.z)>17.||vW.x>19.))a*=vec3(1.5,1.08,.48);
#endif
#endif
 float az=abs(vW.z),out_=max(smoothstep(17.,20.5,az),.75*smoothstep(19.5,24.,vW.x));
#if KIND==1||KIND==2
 if(refl){hf fd=1.-smoothstep(1.2,4.,dist);if(fd>0.){float g=texture2D(map,mu*DET).g/max(textureLod(map,mu*DET,5.5).g,.02);a*=mix(1.,clamp(g,.5,1.7),fd*DAM);}}
#endif
#if KIND==1
 a=mix(a,mix(a,vec3(dot(a,vec3(.33)))*vec3(2.1,.62,.26)+vec3(.030,.006,.002),.62)*vec3(.92,.66,.50),out_);
#elif KIND==2
 a=mix(a,(a*.55+vec3(dot(a,vec3(.33)))*vec3(.62,.44,.15))*vec3(1.25,1.18,.98),out_);
#endif
 vec3 L=texture2D(lmap,vL).rgb;L=L*L*K*(.86+.14*L);float ll=dot(L,vec3(.36,.52,.12));L=mix(vec3(ll),L,.62)*vec3(1.03,1.,.94);
 float inn=(1.-smoothstep(-.75,-.12,vW.x))*step(az,9.3);L*=1.+inn*LIFT;
#if KIND==1
 a=pow(a,vec3(1.05))*mix(vec3(1.0,1.235,1.22),vec3(1.04,1.34,1.25),max(out_,inn));if(vW.x>-.1&&out_<.5){float hi=max(0.,ll-.38);L*=mix(vec3(1.),vec3(1.05,.94,.92),min(1.,hi*3.))/(1.+hi*.42);}a=mix(a,mix(vec3(dot(a,vec3(.33))),a,.9)*vec3(1.15,.86,.62),out_*.75);if(out_<.5&&vW.y>2.6&&vW.y<5.4){vec2 q_=vec2(vW.x,az);float yy_=vW.y-2.72,b_=0.,w_=.20+.36*max(yy_,0.);vec2 TT[7];TT[0]=vec2(.34,3.72);TT[1]=vec2(.34,9.5);TT[2]=vec2(9.42,11.36);TT[3]=vec2(12.66,8.88);TT[4]=vec2(16.78,5.71);TT[5]=vec2(20.05,4.51);TT[6]=vec2(29.95,4.51);for(int i=0;i<7;i++){vec2 e_=q_-TT[i];float d2=dot(e_,e_)-.10;if(d2<3.)b_+=exp(-max(d2,0.)/(w_*w_));}L+=vec3(8.5,5.4,3.5)*b_*smoothstep(-.06,.16,yy_)*(exp(-max(yy_,0.)*1.55)+vec3(5.,4.6,4.9)*b_*exp(-max(yy_,0.)*5.5));}float sp_=0.;if(inn>.5&&vW.x<-9.){hf d=3.74-vW.y,w=.16+.30*d;for(int i=0;i<2;i++){hf e=(az-6.705+(i==0?1.02:-1.02))/w;sp_+=exp(-e*e)*exp(-d*.62)*smoothstep(.0,.22,d);}}L*=mix(vec3(1.),vec3(.60,.385,.43),inn)*(1.+.7*inn*smoothstep(-8.7,-9.1,vW.x)*.45)*mix(vec3(1.),vec3(1.05,.84,.42)*.72,out_);if(inn>.5&&vW.x<-9.){L*=1.45;L+=vec3(27.,17.,17.)*sp_*(.30+1.6*min(dot(a,vec3(.5,.5,.4)),.35))*mix(.55,1.5,ox(vec2(vW.z*31.,vW.y*24.)));}if(inn>.5&&vW.x>-9.1&&vW.x<-.8){float gz_=0.;for(int i=0;i<4;i++){hf e=(vW.x+1.3+float(i)*2.1);gz_+=exp(-e*e*3.2);}L*=1.+gz_*(1.6*exp(-(3.7-vW.y)*1.1)+.25);}if(inn>.5)a=mix(vec3(dot(a,vec3(.36,.52,.12))),a,.66)*vec3(.98,1.0,.94);if(inn>.5&&vW.y<1.01&&vW.x>-2.1&&vW.x<-.6)a*=vec3(.34,.30,.27);if(vW.x>.02&&vW.x<1.3&&az<.74&&vW.y<1.08){       // the desk: five slabs, each with one cream band, turned about; a plain dark foot
  hf sa=atan(vW.z,vW.x-.03)*.645;h2 g9=vec2(sa*1.35/4.46,vW.y/8.3),gx=dFdx(g9),gy=dFdy(g9);hf ci=floor(sa/.41+.5),lo=sa-ci*.41,mi=mod(ci,2.)<.5?1.:-1.;
  h2 q9=vec2(.627+(lo*mi+.015*sin(ci*2.3))*1.35/4.46,.028+.034*mod(ci+4.,3.)+vW.y/8.3);vec3 b9=vW.y<.165?textureGrad(map,vec2(.02+sa*.12,.004+vW.y/8.3),gx,gy).rgb:textureGrad(map,q9,gx,gy).rgb;b9=pow(b9,vec3(2.2));
  float cr=smoothstep(.10,.30,b9.g);a=mix(b9*vec3(.95,.66,.55),b9*vec3(1.75,1.95,2.25),cr);if(vW.y<.165)a=b9*vec3(.62,.46,.40);a*=1.-.35*smoothstep(.0025,.0,abs(abs(lo)-.205));}
 if(N.x>.8&&vW.x<-4.){float zc=abs(abs(vW.z)-.95),hy=clamp((2.75-vW.y)/1.3,0.,1.),co=exp(-zc*zc/(.02+.42*hy*hy+.05*hy))*exp(-hy*1.5)*smoothstep(2.95,2.6,vW.y);float g_=dot(a,vec3(.4,.45,.15));a=max(mix(vec3(g_),a,1.18),vec3(0.))*mix(vec3(.62,.44,.40),vec3(1.30,1.20,1.10),smoothstep(.10,.34,g_))*(1.02+1.9*co);}
if(vW.x>30.5&&vW.y>2.8){L=vec3(.33,.155,.085)*(.7+.5*smoothstep(7.8,3.5,vW.y));}if(out_>.5&&(az>26.85||vW.x>30.5)){float m_=1.-smoothstep(.190,.196,abs(abs(vW.x-.665)-.868)),gr_=ox(vec2(vW.x*2.,vW.y*13.))*.6+ox(vec2(vW.x*5.,vW.y*47.))*.4,l_=dot(a,vec3(.4,.45,.15));if(vW.x>30.5)m_=smoothstep(.866,.862,az);a=mix(a,vec3(.150,.050,.014)*(.72+.62*gr_)+vec3(1.1,.62,.28)*l_*.5,m_*.9);}
#elif KIND==2
 a=pow(a,vec3(1.10))*vec3(.86,.84,.60);a*=mix(vec3(1.),vec3(1.34,1.10,.62),out_);L*=mix(vec3(1.),vec3(.92,.95,.86),out_)*mix(vec3(1.),vec3(1.02,.95,1.06),inn);a=mix(a,mix(vec3(dot(a,vec3(.36,.52,.12))),a,.58)*1.12,inn);
#elif KIND==3
 L=mix(vec3(dot(L,vec3(.33))),L,.15)*1.62/(.62+ll)*vec3(.96,1.03,1.28);if(sk>.5){float g=dot(a,vec3(.3,.6,.1));float bl=smoothstep(-.05,.35,(a.b-a.r)/(g+.02));a=mix(vec3(g),a,1.12-.55*bl)*vec3(1.12,.95,.62);g=dot(a,vec3(.3,.6,.1));a=mix(a,mix(vec3(g),vec3(.17),.18)*vec3(1.55,.90,.36),.40*smoothstep(4.,14.,dist));}
#elif KIND==4
 if(vW.y>4.2||vW.x<-.2)L=mix(L,mix(vec3(.50,.43,.36),vec3(.30,.105,.062),step(vW.x,-.2))*(1.-.30*smoothstep(-3.,-9.,vW.x)),.86)*mix(vec3(1.),vec3(1.55,1.02,.30),out_);if(vW.x<-.2&&out_<.5){float l_=dot(a,vec3(.4,.45,.15));a=max(mix(vec3(l_),a,1.35),vec3(0.))*mix(vec3(.62,.50,.46),vec3(1.34,1.14,.98),smoothstep(.10,.42,l_));}
#elif KIND==6
 if(vW.x<.16&&az>.66&&az<1.79&&vW.x>-.01)L=vec3(.31,.255,.235)*(.60+.40*smoothstep(0.,2.3,vW.y));
#endif
 float occ=clamp(dot(L,vec3(.33))*2.6+.10,0.,1.),nv=clamp(dot(N,V),0.,1.),q5=1.-nv;q5*=q5*q5*q5*q5;float F=F0+(1.-F0)*q5;vec3 c;
#if EMIT
 float hot=1.;
 #if KIND==5
 float yy=vW.y+.022*sin(vW.z*13.+2.*sin(vW.y*7.))+.014*sin(vW.z*29.-vW.y*21.)+.007*sin(vW.z*71.+vW.y*33.),t=smoothstep(4.93,5.12,yy);a=mix(vec3(1.,.93,.80),vec3(.86,.52,.13)*(.88+.10*sin(yy*19.)),t);float fl=1.-smoothstep(3.94,3.965,vW.y);hot=mix(1.,.55,t)*mix(1.,.62,fl)*(.80+.20*smoothstep(5.0,4.3,vW.y));if(lin)hot*=3.6;
 #elif KIND==8
 a=mix(wares(vU),vec3(.62,.72,.84),.30);
 #elif KIND==9
 a=street();if(vW.x<4.){float dc_=abs(vW.x-.665);a=pow(max(a,vec3(0.)),vec3(1.25))*vec3(.60,.86,1.28)*mix(1.15,.72,smoothstep(.7,1.2,dc_))+vec3(.0,.012,.05);}
 #elif KIND==14
 if(vU.x>.5){float e=(vU.x-.503)/.495;a=mix(a,vec3(.92,.68,.31),.40)*mix(.95,.90,e)*(1.-.62*smoothstep(.72,1.02,e))*mix(vec3(1.),vec3(.66,.50,.27),step(8.,vW.x))*(1.-.35*smoothstep(3.25,2.86,vW.y));}
 #elif MAP
 hf u4=fract(vU.x*4.);a=mix(a,mix(a*a,vec3(1.,.86,.56)*.62,.22)*mix(vec3(1.70,1.62,1.22),vec3(.95,.62,.22),smoothstep(.25,.95,u4)),out_);hot=mix(1.,1.0,out_);
 #endif
 
 #if MAP&&KIND==0
 a=mix(mix(vec3(dot(a,vec3(.36,.52,.12))),a,.55)*vec3(1.02,.99,.78),a,out_);
 if(out_<.5&&az>2.6){hf cr=smoothstep(.74,.985,u4)*(.80+.20*sin(vW.y*3.+vU.x*40.)),ho=smoothstep(.0,.10,u4),lt=dot(a,vec3(.33));{hf fo=floor(vU.x*4.),sl=floor(vW.y*.62+fo*.37+u4*.16),jn=abs(fract(vW.y*.62+fo*.37+u4*.16)-.5);h2 p=vec2(u4*.62+fo*3.7+sl*1.31,vW.y*.16+sl*5.3);p+=vec2(ox(p*vec2(1.5,2.6)),0.)*.34-.17;p.x+=.045*sin(vW.y*2.1+sl*2.+u4*3.);
  hf w1=ox(p*vec2(3.4,1.9)+3.)*.62+ox(p*vec2(8.,4.6))*.38,cl=ox(p*1.3+11.),v1=abs(ox(p*vec2(2.7,1.5)+21.)-.5),v2=abs(ox(p*vec2(5.6,3.1)+40.)-.5),fi=ox(p*vec2(26.,17.));
  vec3 st=mix(vec3(.86,.60,.27),vec3(1.06,.90,.60),smoothstep(.25,.75,w1));st=mix(st,vec3(.98,.70,.34),smoothstep(.55,.85,cl)*.6);
  st=mix(st,vec3(.40,.205,.070),smoothstep(.055,.0,v1)*.16*smoothstep(.35,.6,cl+.25*w1));st=mix(st,vec3(.52,.29,.10),smoothstep(.050,.0,v2)*.20);
  hf gq=p.x*9.+ox(p*vec2(2.2,1.1)+60.)*4.2+ox(p*vec2(6.,3.)+70.)*.9,gl=abs(fract(gq)-.5),gw=ox(p*vec2(1.7,.9)+90.);st*=1.-.24*smoothstep(.36,.50,gl)*smoothstep(.25,.6,gw);st*=1.-.13*smoothstep(.1,.45,abs(fract(gq*.5)-.5)*1.);
  st=pow(st,vec3(1.35,1.42,1.60))*.50*vec3(1.,1.,1.10);
  a=mix(st,a*vec3(1.05,1.,.86),.22)*mix(.55,1.,ho)*(.93+.14*(fi-.5)*2.*.6)*mix(.50,1.,smoothstep(.0,.012,jn));}a=mix(a,a*vec3(.50,.27,.10),min(1.,cr*1.05));hot*=lin?.86:.80;}
 if(vW.x<4.&&vW.y>2.6&&out_<.5){float ft=smoothstep(.05,.24,vU.y),f2=smoothstep(.030,.012,vU.y);a*=mix(vec3(.40,.265,.090),vec3(1.),ft);a=mix(a,vec3(.10,.040,.012),f2);}
 #endif
 c=a*EK*hot;
 #if KIND!=9
 c*=.55+.45*nv;
 #endif
 #if BRIGHT
 if(lin)c*=2.4;
 #endif
#else
 c=a*L*(1.-METAL*.8);
 if(refl){h3 r=reflect(-V,N);vec3 R;
 #if KIND==1
  h2 sh=vU*vec2(4.46,8.3);h2 m=abs(mod(sh+vec2(4.46,0.),vec2(8.92,99.))-vec2(4.46,0.));vec4 s1=step(vec4(.655,1.76,1.95,2.6),vec4(m.x)),s3=step(vec4(1.95,3.52,5.06,6.49),vec4(m.y));vec3 s2=step(vec3(2.8,3.63,3.83),vec3(m.x));h2 id=vec2(dot(s1,vec4(1.))+dot(s2,vec3(1.)),dot(s3,vec4(1.)))+floor(vU.x)*7.;
  h3 T=vec3(-N.z,0.,N.x);h3 n=normalize(N+T*((h1(id)-.5)*.0016+.0003*sin(vW.y*7.+id.x*3.))+vec3(0.,(h1(id+3.7)-.5)*.004,0.));r=reflect(-V,n);
  float tr_=1.;vec3 k_;{h4 wl=wall_(N,(vec2(h1(id),h1(id+3.7))-.5)*.0016);if(wl.a>.5){tr_=.34;float w_=max(wl.r,wl.g);k_=wl.rgb*mix(vec3(1.,.84,.60),vec3(1.05,1.22,1.05),out_)*mix(mix(.20,.58,smoothstep(.4,3.6,w_)),.27,out_);}else k_=lamps(vW,r,mix(.0095,.014,out_));if(dbg>.5){gl_FragColor=vec4(pow(film(dbg>1.5?lamps(vW,r,.0095)*3.:wl.a>.5?wl.rgb:vec3(0.,.3,0.)),vec3(.4545)),1.);return;}}k_=mix(k_,vec3(dot(k_,vec3(.45)))*vec3(1.10,.93,.66),.34*(1.-out_))*mix(1.,(.62+.30*sin(vW.y*2.1+vW.z*7.)+.20*sin(vW.y*6.7+vW.x*3.+vW.z*3.))*(1.-.55*step(.95,h1(floor(vec2((vW.z+vW.x)*171.+sin(vW.y*9.)*3.,vW.y*113.+sin(vW.z*13.)*4.))))),1.-out_);R=k_*mix(vec3(1.),vec3(.62,.41,.17),out_)*5.6*mix(.82+.45*dot(a,vec3(1.1)),.45+1.5*dot(a,vec3(1.1)),out_)+textureLod(env,r,6.).rgb*vec3(.50,.40,.28)*occ*(1.-.6*out_);F=mix(F,.11+.89*pow(1.-nv,2.4),out_);R+=tr_*out_*vec3(1.,.31,.050)*(.10+.50*(1.-nv)*(1.-nv))*(.6+1.6*dot(a,vec3(1.)))*(.55+.55*smoothstep(0.,4.2,vW.y))*(.8+.35*sin(vW.z*1.7+vW.y*.6+cam.z*.5));if(out_>.02){float hy=smoothstep(1.9,4.4,vW.y),ez=smoothstep(.6,.9,abs(N.z));R+=tr_*out_*vec3(1.,.50,.085)*hy*hy*(.62+.30*sin(vW.x*1.9+vW.z*1.1+vW.y*.8))*(1.-.35*ez);c*=mix(1.,(.55+.45*smoothstep(.0,3.2,vW.y))*(1.+1.7*ez),out_);}
 #elif KIND==2
  h2 s=gl_FragCoord.xy/res;s+=(vec2(tx)-.55)*vec2(.0010,.0016);hf sp=mix(.007,.020,nv);R=(min(textureLod(mir,s,.4).rgb,vec3(14.))*1.1+min(textureLod(mir,vec2(s.x,s.y+.38*sp),.9).rgb,vec3(14.))+min(textureLod(mir,vec2(s.x,s.y-.38*sp),.9).rgb,vec3(14.))+(min(textureLod(mir,vec2(s.x,s.y+sp),1.7).rgb,vec3(14.))+min(textureLod(mir,vec2(s.x,s.y-sp),1.7).rgb,vec3(14.)))*.55)*.238;
  float q4=1.-nv;F=.085+.915*pow(q4,3.0);F*=.92+.10*(tx-.5);F=mix(F,min(1.,F*1.55+.03),out_);R*=mix(vec3(1.),vec3(1.22,.97,.60),out_);if(out_>.02){float gz=smoothstep(17.,25.,az)*(1.-smoothstep(26.,26.9,az)*.3);R=R*1.35+out_*vec3(1.,.46,.085)*gz*(.13+.30*exp(-(vW.x-.665)*(vW.x-.665)*.45))*(.75+1.3*(tx-.5));}
 #elif KIND==3
  R=lamps(vW,r,.12)*vec3(1.68,1.93,2.27)*mix(.35,1.,smoothstep(3.5,8.,vW.x));
 #elif KIND==4
  float cor=max(step(17.,az)*step(4.2,vW.y),step(14.05,az)*step(4.2,vW.y)*step(vW.y,4.5)*step(N.y,-.5));
  if(cor>.5){       // one sheet of polished gold: the lamps stand in it upside down, a little uneven, as in the photograph
   hf gx=ox(vec2(vW.x*2.3+3.,vW.z*1.1))-.5,gz=ox(vec2(vW.x*5.1,vW.z*2.6+9.))-.5,gr=ox(vec2(vW.x*7.,vW.z*46.))-.5,gs=ox(vec2(vW.x*1.7+5.,vW.z*14.))-.5;h3 n=normalize(N+vec3(.0035*gx+.0025*gr,0.,.006*gz+.004*gr));r=reflect(-V,n);F=.30+.70*pow(1.-nv,2.0);
   vec3 g=vec3(.95,.50,.075),l_=vec3(0.);hf lf=ox(vec2(vW.x*8.,vW.z*2.2+31.)),lg=ox(vec2(vW.x*23.,vW.z*5.+3.)),lh=ox(vec2(vW.x*3.1+20.,vW.z*.8));for(int i=0;i<5;i++){hf t=float(i)-2.;l_+=lamps(vW,normalize(r+vec3(.007*(lg-.5)+.012*(lf-.5),0.,.055*t+.05*(lf-.5))),.034)*(.30-.05*abs(t));}l_*=(.30+1.15*lf)*(.55+.9*lg)*(.55+.9*lh);hf up=clamp((az-14.)/13.,0.,1.),ed=min(vW.x+2.4,3.73-vW.x);
   {hf bl=smoothstep(.55,1.15,l_.b/(l_.r+.004));l_=mix(l_,vec3(max(l_.r,l_.b*.45))*vec3(1.,.74,.26)*.40,bl);}R=l_*3.4*vec3(1.,.90,.68)+g*.38*up*up*up;c=g*(.115+.20*up*up)*(.62+.42*lf+.34*lg)*(1.+.30*gr+.35*gs+.25*gx)*(.86+.14*smoothstep(.0,.9,ed));c+=g*.30*smoothstep(.075,.055,ed)*smoothstep(.0,.02,ed);R*=1.-.6*smoothstep(.075,.055,ed);}
  else if(vW.x<-.2){h3 n=normalize(N+vec3(.010*sin(vW.x*5.+vW.z*2.),0.,.012*sin(vW.z*7.+vW.x)));r=reflect(-V,n);F=.16+.84*pow(1.-nv,2.2);float hx=abs(fract((vW.x+2.)/2.3)-.5);R=mix(vec3(.86,.36,.17),vec3(1.12,.53,.26),smoothstep(-9.,-3.,vW.x))*(.17+.10*exp(-hx*hx*9.)+.05*sin(vW.x*1.3+vW.z*.9));c*=vec3(1.02,.66,.47)*(.92+.05*sin(vW.x*31.+sin(vW.z*2.2)*1.7)+.04*sin(vW.x*83.+vW.z*1.6)+.03*sin(vW.x*11.+vW.z*.7));c=mix(c,vec3(1.,.385,.150)*dot(c,vec3(.45,.40,.15))*mix(1.9,1.25,abs(N.y)),.85);}
  else if(vW.x<4.3&&out_<.4){c*=.30;R=lamps(vW,r,.035)*1.6*vec3(1.,.8,.55);}else R=lamps(vW,r,.035)*4.2*vec3(1.,.9,.7)+textureLod(env,r,5.).rgb*vec3(.7,.55,.36)*occ*(1.-out_*.8);
 #elif KIND==7
  R=lamps(vW,r,.010)*2.4+textureLod(env,r,3.).rgb*.6*(1.-.95*out_);c*=1.-.8*out_;F=.09+.91*pow(1.-nv,2.8);
 #elif KIND==6
  R=min(textureLod(env,r,4.6).rgb,vec3(3.))+lamps(vW,r,.09)*(1.05+3.4*out_);a=mix(vec3(.45,.435,.41),a,.30);R*=mix(occ*.8+.2,.16,out_);if(inn>.5)R=mix(R,vec3(.25,.185,.13)*(.55+.45*N.y+.35*smoothstep(0.,1.1,vW.y)),.75);if(out_>.05){a=mix(a,vec3(.40+.06*dot(a,vec3(.33))),out_);R+=min(textureLod(env,r,2.6).rgb,vec3(2.2))*.24*out_;float al=abs(vW.z)>17.?r.x:r.z,g1=al*3.1+N.y*2.+.6,g2=al*1.7-.5;g1=sin(g1*2.);g1=max(g1,0.);R*=1.-.45*out_;hf br_=ox(vec2(al*9.+vW.x*3.,vW.y*1.3+7.))-.5,bs_=ox(vec2(vW.x*2.,vW.y*90.))-.5;R+=out_*vec3(.50,.46,.36)*(.16*smoothstep(.0,-.6,r.y)*(1.-smoothstep(.7,2.4,vW.y))*(1.+1.1*br_)+.035*(1.+bs_)+.62*g1*g1*g1*g1*(.35+.65*smoothstep(.3,2.5,vW.y))+.55*exp(-g2*g2*9.)+.30*smoothstep(1.9,2.55,vW.y)+.12*smoothstep(.9,.1,vW.y));}float cool=vW.x<1.2&&az<9.?1.-inn:.35*(1.-out_);R*=.95*1.*mix(mix(vec3(1.,.90,.74),vec3(1.05,.52,.115),out_),vec3(.80,.90,1.05),cool);
  if(vW.x<.62&&az<.53&&vW.y>1.16&&vW.y<3.2){float nx=abs(N.x);R=R*(.25+1.1*nx*nx*nx)+vec3(.20,.52,.72)*(exp((vW.y-3.12)*2.4)*1.5+.05)*(.18+.82*nx*nx);}
  else if(vW.x<1.2&&vW.y<2.3&&az<1.8){float q=(az-1.21)*2.,g1=(q+.35+(cam.z-vW.z)*.05)*3.,g2=(q-.5)*5.;R=R*vec3(.86,.62,.46)+vec3(.36,.240,.165)*(.62*exp(-g1*g1*.45+.5*sin(vW.y*2.3+az*3.)-.4)+.34*exp(-g2*g2*.6)+.30*smoothstep(.5,.0,abs(vW.y-.32)))*(.5+.5*smoothstep(0.,1.6,vW.y));if(vW.x<.3&&az>.68){float e=az+(cam.z*sign(vW.z)-1.2)*.05,y_=vW.y+(cam.y-1.6)*.2,b1=(e-1.02)*4.2,b2=(y_-1.42)*2.1,b3=(e-1.38)*3.4,b4=(y_-1.05)*1.9,br=.96+.04*sin(vW.y*23.+vW.z*3.)*sin(vW.z*11.);R=(R*vec3(.68,.66,.60)+vec3(.20,.17,.20)*exp(-b1*b1*1.5-b2*b2)*.62+vec3(.12,.09,.12)*exp(-b3*b3-b4*b4)*.5+vec3(.62,.54,.50)*exp(-b1*b1*5.-(y_-1.78)*(y_-1.78)*26.)*.42)*(br+.10*sin(vW.y*3.1+vW.z*5.+2.*sin(vW.y*1.7-vW.z*3.)));}}
 #elif KIND==13
  {float g=vW.z*2.2+N.y*1.5;R=min(textureLod(env,r,4.8).rgb,vec3(2.))*.50*vec3(1.,.97,.86)+vec3(.31,.295,.235)*(.55+.45*sin(vW.z*5.+vW.y*1.7+cam.z*.4+N.z*3.)+.5*max(N.y,0.))+vec3(.03)*sin(vW.y*1.0);}
 #elif KIND>9
  R=min(textureLod(env,r,4.4).rgb,vec3(3.))*(occ*.8+.25)*vec3(1.,.88,.70)+.10*pow(1.-nv,2.)*vec3(1.,.8,.5);
 #else
  R=min(textureLod(env,r,ROUGH*8.).rgb,vec3(3.))*(occ*.8+.2);F*=step(.01,F0);
 #endif
  if(METAL>.5){
 #if KIND==6
  c*=mix(vec3(1.),vec3(.8,.5,.16),out_);
 #endif
  if(vW.x<-.02&&vW.x>-2.15&&az<9.3&&vW.y<1.25){c*=vec3(.62,.38,.24);R*=vec3(.95,.62,.40);}c+=a*R+a*L*.12*q5;
 #if KIND==6
  if(vW.x<.16&&az>.60&&az<1.86&&vW.x>-.01&&vW.y<2.6){float sd=vW.z>0.?1.:0.,y=vW.y,vy=y+(cam.y-1.6)*.25,u=(vW.z>0.?1.225-az:az-1.225)+(cam.z-vW.z)*.030+(N.z)*.25,w=ox(vec2(u*3.+4.,y*2.3))-.5,w2=ox(vec2(u*9.+1.,y*5.+7.))-.5,sc=ox(vec2(vW.z*7.,y*160.))-.5,s2=ox(vec2(vW.z*2.,y*55.+3.))-.5;
   vec3 b=mix(vec3(.105,.076,.056),vec3(.255,.212,.178),smoothstep(.1,2.2,vy+w*.5));b+=vec3(.30,.255,.18)*exp(-(vy-2.10)*(vy-2.10)*16.)*(1.+w2*.7);b+=vec3(.12,.10,.085)*exp(-(vy-.28)*(vy-.28)*9.);
   float p1=u-.10+w*.34,q1=vy-1.52-w2*.22,p2=u-.22+w2*.2,q2=vy-1.40-w*.12,p3=u+.26+w*.3,q3=vy-1.66;b+=vec3(.115,.125,.33)*(exp(-p1*p1*13.-q1*q1*9.)*(.55+.75*sd)+exp(-p3*p3*22.-q3*q3*8.)*.55);b+=vec3(.42,.52,.95)*exp(-p2*p2*34.-q2*q2*300.)*sd*.75;b+=vec3(.20,.19,.24)*exp(-(u+.02)*(u+.02)*20.-(vy-1.0)*(vy-1.0)*5.)*sd*.6;
   b*=mix(.80,1.28,sd)*(1.+sc*.09+s2*.05+w2*.14);float k_=1.-clamp(N.x,0.,1.);b*=1.+k_*(2.4*N.y+1.1*N.z*(sd*2.-1.))-.25*smoothstep(.02,.3,k_);b=pow(max(b,vec3(0.)),vec3(1.35))*.62;
   {vec2 h_=vec2(abs(az-1.545),y-1.10);float pl=smoothstep(.004,.0,max(h_.x-.017,abs(h_.y)-.085)),sh_=smoothstep(.016,.0,max(h_.x-.017,abs(h_.y)-.085))*(1.-pl);b=mix(b*(1.-.6*sh_),vec3(.30,.27,.21)*(.75+.5*smoothstep(.0,.015,.017-h_.x)),pl);float kn=length(vec2(az-1.545,(y-1.055)*.8));b=mix(b,mix(vec3(.62,.56,.42),vec3(.10,.08,.06),smoothstep(.004,.022,length(vec2(az-1.541,(y-1.064)*.8)))),smoothstep(.022,.018,kn));}
   c=max(b*vec3(1.10,1.0,.84),vec3(.010));}
  if(out_>.05)c=mix(c,pow(max(dot(c,vec3(.36,.52,.12)),0.),1.35)*vec3(3.7,2.05,.52),out_);
 #endif
 }else c=mix(c,R,clamp(F,0.,1.));
 #if KIND==4
  if(vW.x<.3&&az<13.&&vW.y>2.7&&vW.y<4.6)c*=mix(vec3(1.),mix(vec3(.98,.62,.40),vec3(1.38,.96,.62),clamp(.10+.62*ox(vec2(vW.x*7.,vW.z*1.6))+.30*ox(vec2(vW.x*31.,vW.z*3.4)+9.)+.26*smoothstep(-3.,.2,vW.x),0.,1.))*mix(.94,1.06,ox(vec2(vW.x*90.,vW.z*6.))),smoothstep(.3,.8,abs(N.y)));if(vW.x<-.1&&az<9.&&vW.y>3.5&&vW.y<4.2){float po_=0.;for(int i=0;i<4;i++){vec2 e_=vec2(vW.x+1.3+float(i)*2.1,abs(az-6.705)-1.1);po_+=exp(-dot(e_*vec2(1.,1.5),e_*vec2(1.,1.5))*4.5)+.45*exp(-(e_.x*e_.x*7.+(az-6.705)*(az-6.705)*2.));}float fg_=ox(vec2(vW.x*46.,vW.z*2.2))*.6+ox(vec2(vW.x*17.,vW.z*5.+4.))*.4;c*=(1.12+.75*po_)*mix(.80,1.22,fg_)*vec3(1.,.96,.94);}
 #endif
 }
#endif
 if(!lin){c=film(c);c=pow(c,vec3(1./2.2));
#if KIND!=9
 float vs=out_*step(16.6,az);if(vs>.02){vec3 k_=c*c*(3.-2.*c);c=mix(c,k_*mix(vec3(1.,.96,.74),vec3(1.),smoothstep(.55,1.,dot(c,vec3(.33)))),vs*.55);}
#endif
}c=vec3(c.r>=0.?c.r:0.,c.g>=0.?c.g:0.,c.b>=0.?c.b:0.);gl_FragColor=vec4(min(c,vec3(24.)),1.);}`;
// the lens: a small picture of the lamps is drawn first, and its glow, with the darker corners, is laid over the finished view
const BF=`precision mediump float;varying highp vec2 u;uniform sampler2D b;uniform highp vec2 px;vec3 q(highp vec2 p,float l){return min(textureLod(b,p,l).rgb,vec3(12.));}
void main(){highp vec2 o=px*26.;vec3 w=q(u+o,3.6)+q(u-o,3.6)+q(u+vec2(o.x,-o.y),3.6)+q(u+vec2(-o.x,o.y),3.6);vec3 g=q(u,1.)*.42+q(u,2.4)*.30+w*.07;gl_FragColor=vec4(max(g-.25,0.)*vec3(.110,.084,.052),1.);}`;
const PF=`precision mediump float;varying highp vec2 u;uniform sampler2D b;void main(){vec2 e=u-.5;gl_FragColor=vec4(texture2D(b,u).rgb,1.-.15*dot(e,e));}`;
const M={marble:{map:1,f0:.055,kind:1},floor:{map:1,kind:2},mural:{map:1,f0:.035,kind:3},onyx:{map:1,E:2.12},milk:{c:0xffffff,E:.98,kind:5},lamp:{c:0xffe2b0,E:7.},glow:{c:0xffd48a,E:2.2},steel:{map:1,metal:1,f0:.6,rough:.36,kind:6},door:{map:1,f0:.05,rough:.35},wood:{c:0x9a6a34,f0:.10,rough:.4,kind:4},black:{c:0x141211,f0:.05,rough:.3},gilt:{c:0xb8893c,metal:1,rough:.5},bronze:{c:0x5a4632,metal:1,f0:.5,rough:.7},flag:{map:1,f0:.02,rough:.8},shop:{c:0x0c0a08,f0:.08,kind:7},dir:{c:0x5f86a8,E:1.15,kind:8},day:{map:1,E:1.45,kind:9},mat:{c:0x15120f,f0:.001},brass:{c:0xb9b3a0,metal:1,f0:.6,rough:.55,kind:13},sign:{map:1,E:2.5,kind:14},mural2:{map:1,f0:.035,kind:3},tri:{c:0xf4f1ea,E:.95},bowl:{c:0x6e655c,metal:1,kind:10},pole:{c:0xa09a90,metal:1,kind:11},grille:{map:1,E:0,metal:0,f0:.12,rough:.5}};
const TN=['marble','floor','mural','onyx','steel','door','flag','grille','street','sign','mural2'],F1=x=>{x=String(+x);return /[.e]/.test(x)?x:x+'.'};
export async function open(cv,o,say){const A=o.base,q=o.v||'';const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.autoClear=true;
 const gf={c:2305,i:false,f:0};{const gl=R.getContext(),o_=gl.frontFace.bind(gl);gl.frontFace=m=>{gf.c=m;o_(gf.i?m^1:m)};gf.f=i=>{gf.i=i;gl.frontFace(gf.c)}}
 let got_=0;const step_=()=>say({k:'p',v:.45*++got_/(TN.length+2)});const pull=async u=>{for(let i=0;;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status+' '+u);const b=await r.arrayBuffer();clearTimeout(t);step_();return b}catch(e){clearTimeout(t);if(i>1)throw e}}};
 // the sharp ceiling is stored locked; the city's password opens it. Without the key the plainer one is shown
 let ky=null;if(/^[0-9a-f]{64}$/.test(o.key||''))try{ky=await crypto.subtle.importKey('raw',new Uint8Array(o.key.match(/../g).map(v=>parseInt(v,16))),'AES-GCM',false,['decrypt'])}catch(e){}
 const SKY={mural:'0',mural2:'2','mural-a':'a','mural-b':'b','mural-c':'c','mural-d':'d'};let sky=!!ky;
 const file=async n=>{if(ky&&SKY[n])try{const b=await pull(A+'sky-'+SKY[n]+'.bin'+q);return await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b,0,12)},ky,new Uint8Array(b,12))}catch(e){sky=false;if(n[6])throw e}return pull(A+'lobby-'+n+'.webp'+q)};
 const tex=async(n,rep)=>{const b=new Blob([await file(n)],{type:'image/webp'}),i=await createImageBitmap(b,{imageOrientation:'flipY',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b)),t=new T.Texture(i);t.flipY=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=rep===2?T.MirroredRepeatWrapping:rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;t.onUpdate=()=>{t.onUpdate=null;i.close?.()};if(n[6]){t.format=T.RedFormat;t.unpackAlignment=1}return t};
 const[buf,lm,...tx]=await Promise.all([pull(A+'lobby-hall.bin'+q).then(async b=>{return new Uint8Array(b,0,2)[0]===31?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}),tex('lm'),...TN.map((n,i)=>tex(n,i<1?2:i===1||i>2&&i<5||n==='grille'))]);const TX={};TN.forEach((n,i)=>TX[n]=tx[i]);TX.day=TX.street;lm.generateMipmaps=false;lm.minFilter=T.LinearFilter;
 const n=new Uint32Array(buf,0,1)[0],H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),fc=new Uint16Array(buf,4+n,H.nv*8),f=(()=>{const o=new Uint16Array(H.nv*8);for(let c=0;c<8;c++)for(let i=0,k=c*H.nv;i<H.nv;i++)o[i*8+c]=fc[k+i];return o})(),ix=new Uint16Array(buf,4+n+H.nv*16,H.nt);{const X=i=>H.lo[0]+f[i*8]/65535*H.sp[0],Y=i=>H.lo[1]+f[i*8+1]/65535*H.sp[1],Z=i=>H.lo[2]+f[i*8+2]/65535*H.sp[2],C=[];for(const[k,s,c]of H.g)if(k==='bronze'){const U=new Set();for(let i=s;i<s+c;i++)U.add(ix[i]);for(const i of U){const y=Y(i);if(y<2.9)continue;const x=X(i),z=Z(i);let q=C.find(q=>Math.abs(q.x-x)<.125&&Math.abs(q.z-z)<.125);if(!q)C.push(q={x,z,a:[x,x,y,y,z,z],v:[]});const a=q.a;a[0]=Math.min(a[0],x);a[1]=Math.max(a[1],x);a[2]=Math.min(a[2],y);a[3]=Math.max(a[3],y);a[4]=Math.min(a[4],z);a[5]=Math.max(a[5],z);q.v.push(i)}}for(const q of C){const a=q.a;if(a[3]-a[2]<1.5||a[1]-a[0]>.19||a[5]-a[4]>.19)continue;const cx=(a[0]+a[1])/2,cz=(a[4]+a[5])/2;for(const i of q.v){f[i*8]=Math.round((cx+(X(i)-cx)*.52-H.lo[0])/H.sp[0]*65535);f[i*8+2]=Math.round((cz+(Z(i)-cz)*.52-H.lo[2])/H.sp[2]*65535)}}}
 const ib=new T.InterleavedBuffer(f,8),G=new T.BufferGeometry();G.setAttribute('position',new T.InterleavedBufferAttribute(ib,3,0,true));G.setAttribute('uv',new T.InterleavedBufferAttribute(ib,2,4,true));G.setAttribute('lm',new T.InterleavedBufferAttribute(ib,2,6,true));G.setIndex(new T.BufferAttribute(ix,1));
 const S=new T.Scene();S.background=new T.Color(.17,.066,.03);const cam=new T.PerspectiveCamera(70,1,.05,80),mir=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),cube=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const NE=H.em.length,sh={eA:{value:H.em.map(e=>new T.Vector4(e[0],e[1],e[2],e[3]))},eB:{value:H.em.map(e=>new T.Vector4(e[4],e[5],e[6],e[9]))},eC:{value:H.em.map(e=>new T.Vector2(e[7],e[8]))},post:{value:false},plo:{value:new T.Vector3(...H.lo)},psp:{value:new T.Vector3(...H.sp)},lmap:{value:lm},K:{value:H.k},ya:{value:lm},yb:{value:lm},yc:{value:lm},yd:{value:lm},hq:{value:0},sk:{value:0},cam:{value:new T.Vector3()},lin:{value:false},refl:{value:false},env:{value:null},mir:{value:null},res:{value:new T.Vector2()}};sh.sk.value=sky?1:0;Object.assign(sh,{wm0:{value:lm},wm1:{value:lm},wm2:{value:lm},wp:{value:[0,1,2].map(()=>new T.Vector4(0,0,0,99))},wv:{value:[0,1,2].map(()=>new T.Matrix4())},dbg:{value:0}});const ms=[];H.g.forEach(([k,s,c],i)=>{if(k==='flag')H.r.forEach(([b,g])=>{for(let j=g.length;j--;)if(g[j][0]===i)g.splice(j,1)});G.addGroup(s,k==='flag'?0:c,i);const d=M[k],m=new T.ShaderMaterial({defines:{NE,SV:k==='wood'?'9.':'1.',...(k==='mural2'?{DESK:1}:{}),...(k==='marble'?{STRIP:1}:{}),KIND:d.kind||0,MAP:d.map?1:0,EMIT:d.E?1:0,EK:F1(d.E||0),BRIGHT:d.E>=2?1:0,F0:F1(d.f0||.04),METAL:F1(d.metal||0),ROUGH:F1(d.rough||.4),LIFT:k==='floor'?'1.6':k==='door'?'.95':k==='steel'?'.8':d.metal?'(-.42)':'4.2',DET:k==='marble'?'vec2(6.7,5.3)':'vec2(7.)',DAM:k==='marble'?'.30':'.07'},vertexShader:VS,fragmentShader:FS,side:k==='mural'||k==='mural2'||k==='wood'||k==='flag'?T.DoubleSide:T.FrontSide,uniforms:{...sh,map:{value:TX[k==='mural2'?'mural':k]||lm},map2:{value:TX.mural2},col:{value:new T.Color().setHex(d.c||0xffffff,T.SRGBColorSpace)}}});ms.push(m)});
 const lite=ms.filter((m,i)=>['steel','bronze','black','gilt','flag','door','bowl','pole','grille','shop','mat','floor'].includes(H.g[i][0])),far=ms.filter((m,i)=>['bronze','black','gilt','grille','mat'].includes(H.g[i][0]));const hall=new T.Mesh(G,ms);H.r.forEach(([b,g])=>{const p=new T.BufferGeometry();for(const k in G.attributes)p.setAttribute(k,G.attributes[k]);p.setIndex(G.index);p.boundingSphere=new T.Sphere(new T.Vector3(b[0],b[1],b[2]),b[3]);for(const[i,s,c]of g)p.addGroup(s,c,i);const m=new T.Mesh(p,ms);m.matrixAutoUpdate=false;S.add(m)});

 // the brown arrow ledges at the foot of every onyx fold (lift.jpg)
 {const v=[],c=[],q=(a,b,d,e,k)=>{for(const p of[a,b,d,a,d,e])v.push(...p),c.push(...k.map(e=>e*2.6))};for(const sg of[-1,1])for(const [zc,y]of[[5.2,3.86],[5.95,4.09],[6.7,4.32],[7.46,4.09],[8.21,3.86]])for(const s of[-1,1]){const A=[.075,y+.045,sg*zc],B=[-.165,y+.265,sg*zc+s*.29],h=.052,a0=[A[0],A[1],A[2]],b0=[B[0]+.03,B[1],B[2]],a1=[A[0],A[1]+h,A[2]],b1=[B[0]+.03,B[1]+h,B[2]],a2=[-.17,A[1]+h+.05,A[2]],b2=[-.185,B[1]+h+.02,B[2]],a3=[-.17,A[1],A[2]],b3=[-.185,B[1],B[2]];q(a0,b0,b1,a1,s*sg>0?[.200,.085,.034]:[.255,.112,.046]);q(a1,b1,b2,a2,[.30,.155,.066]);q(a3,b3,b0,a0,[.085,.030,.012]);q(a0,a1,a2,a3,[.15,.06,.024]);q(b0,b1,b2,b3,[.13,.05,.02])}
  for(const sg of[-1,1])for(const x of[-1.1,-2.9,-4.7,-6.5])for(let i=0;i<10;i++){const a=i*.6283,b=a+.6283,r=.055;v.push(x,3.342,sg*6.7,x+r*Math.cos(a),3.342,sg*6.7+r*Math.sin(a),x+r*Math.cos(b),3.342,sg*6.7+r*Math.sin(b));for(let j=0;j<3;j++)c.push(3.2,2.7,2.1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(v),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(c),3));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}));m.matrixAutoUpdate=false;S.add(m)}

 {const W=512,Hh=1024,c=new OffscreenCanvas(W,Hh),g=c.getContext('2d'),X=x=>(x-205)/160*W,Y=y=>(y-150)/690*Hh,P=(a,k)=>{g.fillStyle=k;g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.closePath();g.fill()},RD='#8f1f28',WT='#d9cbb8',NV='#171c33',GO='#b9883c',mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const body=[[293,168],[306,168],[316,250],[322,320],[318,520],[319,800],[303,832],[262,752],[292,742],[294,712],[262,713],[216,696],[221,600],[238,460],[254,365],[272,262]];P(body,WT);
  // the fold at the left, its stripes crossing on a slant
  const lx=y=>y<365?272-(y-262)*.17:y<460?254-(y-365)*.168:y<600?238-(y-460)*.121:221-(y-600)*.05,ix=y=>284-(y-380)*.205;for(const y of[418,492,566,636])P([[lx(y),y],[ix(y-14),y-14],[ix(y+24),y+24],[lx(y+38),y+38]],RD);
  // the middle: long stripes running down the cloth
  const SS=(a,b,k)=>P([[a[0],a[1]],[b[0],b[1]],[b[2],b[3]],[a[2],a[3]]],k);SS([283,372,216,694],[294,372,238,702],RD);SS([294,372,238,702],[301,372,262,712],WT);SS([301,372,262,712],[307,372,284,712],RD);SS([307,372,284,712],[318,372,312,712],WT);
  P([[319,470],[319,600],[291,712],[284,712],[300,600]],RD);P([[319,640],[319,715],[296,775],[284,755],[296,712]],RD);P([[319,760],[319,800],[306,822],[300,790]],RD);
  // the short outer fold at the right
  P([[312,300],[326,320],[338,420],[350,500],[318,516],[316,380]],WT);for(const y of[338,404,470])P([[314,y+6],[329+(y-338)*.12,y-4],[333+(y-338)*.13,y+26],[316,y+36]],RD);
  P([[293,168],[306,168],[316,250],[323,318],[316,352],[303,380],[283,381],[252,370],[262,308],[280,222]],NV);
  g.fillStyle='#cfc9bc';for(const[x,y]of[[302,205],[301,232],[284,246],[276,276],[290,268],[306,270],[272,304],[286,298],[301,312],[316,296],[268,332],[284,336],[300,346],[262,356],[281,362]]){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=(i%2?.42:1)*8.2;g.lineTo(X(x)+Math.cos(a)*q,Y(y)+Math.sin(a)*q*.92)}g.fill()}
  g.lineCap='round';g.strokeStyle=GO;const G=(a,w)=>{g.lineWidth=w;g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.stroke()};G([[298,176],[286,300],[283,378],[252,520],[217,694]],5);G([[217,695],[240,704],[262,712],[293,712]],15);G([[292,714],[290,740],[262,752]],13);G([[262,752],[284,792],[303,830],[318,802]],15);G([[319,514],[349,501]],12);
  // light and shade of the folds, laid over whatever is there
  g.globalCompositeOperation='source-atop';const V=(a,b,w,k)=>{const q=g.createLinearGradient(X(a[0])-w,0,X(a[0])+w,0);void q;g.strokeStyle=k;g.filter='blur('+w*.45+'px)';g.lineWidth=w;g.beginPath();g.moveTo(X(a[0]),Y(a[1]));g.lineTo(X(b[0]),Y(b[1]));g.stroke();g.filter='none'};
  V([290,200],[224,690],20,'rgba(8,4,4,.55)');V([303,230],[250,706],16,'rgba(255,240,220,.16)');V([307,300],[276,712],18,'rgba(8,4,4,.45)');V([312,360],[302,800],16,'rgba(255,240,220,.14)');V([318,260],[319,800],18,'rgba(6,3,3,.62)');V([344,430],[350,500],14,'rgba(6,3,3,.4)');V([262,330],[216,690],14,'rgba(6,3,3,.5)');
  const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;t.premultiplyAlpha=false;
  const nx=18,ny=22,v=[],u=[],id=[],y1=2.835,y0=.445,hw=.281;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=i/nx,b=j/ny,d=Math.min(1,b*1.6);v.push(.42+.062*Math.sin(a*15.+b*1.3)*d+.03-.05*Math.abs(a-.5)*2,y1+(y0-y1)*b,3.25+.045-(a-.5)*2*hw);u.push(a,1-b)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;id.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}
  const G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute(v,3));G2.setAttribute('uv',new T.Float32BufferAttribute(u,2));G2.setIndex(id);const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:{value:t},lin:sh.lin},vertexShader:'varying vec2 u;varying vec3 w;void main(){u=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;varying vec2 u;varying vec3 w;uniform sampler2D t;uniform bool lin;void main(){vec4 q=texture2D(t,u);if(q.a<.5)discard;vec3 n=normalize(cross(dFdx(w),dFdy(w)));float l=.62+.42*abs(n.x)+.10*n.z;vec3 c=q.rgb/max(q.a,.01)*l*mix(.62,1.02,smoothstep(.4,2.7,w.y))*vec3(1.,.90,.80);gl_FragColor=vec4(lin?c*c*.8:c,1.);}'}),k=new T.Mesh(G2,m);k.frustumCulled=false;S.add(k)}
 // the tenants' board (l4): three lit sheets, the building's name upright, the lists too small to read in any photograph and so only hinted
 {const W=1530,H=765,c=new OffscreenCanvas(W,H),g=c.getContext('2d');let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,w=510,lin=(x0,y0,x1,y1,...st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([a,b])=>q.addColorStop(a,b));return q};
  g.fillStyle=lin(0,0,0,H,[0,'#0d1016'],[.45,'#3a3d42'],[.75,'#1a1c20'],[1,'#8f9196']);g.fillRect(0,0,W,H);
  g.fillStyle=lin(w,90,w,H,[0,'#7d8288'],[.5,'#46484b'],[1,'#15161a']);g.fillRect(w,90,w,H);
  // the city in grey behind the lists
  g.globalAlpha=.42;for(let i=0;i<46;i++){const x=rn()*1000,h=70+rn()*260,b=24+rn()*46;g.fillStyle=['#5a5e66','#2a2d33','#7c8087'][i%3];g.fillRect(x,H-h,b,h);g.fillStyle='rgba(225,230,238,.5)';for(let y=H-h+8;y<H-6;y+=9)for(let u=4;u<b-5;u+=7)rn()<.35&&g.fillRect(x+u,y,3,4)}g.globalAlpha=1;
  {const q=g.createRadialGradient(30,H,10,30,H,210);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.45,'rgba(235,240,248,.7)');q.addColorStop(1,'rgba(235,240,248,0)');g.fillStyle=q;g.fillRect(0,H-210,260,210)}
  // look up: the crown against an evening sky
  g.fillStyle=lin(0,90,0,430,[0,'#4f97dc'],[.45,'#9cc6e4'],[.75,'#e3b45c'],[1,'#a86a2a']);g.fillRect(2*w,90,w,340);g.fillStyle='#121318';g.fillRect(2*w,430,w,H);
  {const x=2*w+345,gl=a=>lin(x-a,0,x+a,0,[0,'#5b4234'],[.30,'#d9b48e'],[.46,'#fff0dc'],[.62,'#c99f7c'],[1,'#4c382e']);g.fillStyle=gl(74);g.fillRect(x-74,392,148,38);g.fillStyle=gl(62);g.fillRect(x-62,352,124,44);g.fillStyle='rgba(30,22,20,.75)';for(let u=-56;u<58;u+=12)g.fillRect(x+u,358,5,68);
   for(let k=0;k<7;k++){const a=58-k*7.4,b=354-k*17.5,h=62-k*3;g.beginPath();g.moveTo(x-a,b);g.bezierCurveTo(x-a,b-h*.7,x-a*.45,b-h,x,b-h);g.bezierCurveTo(x+a*.45,b-h,x+a,b-h*.7,x+a,b);g.closePath();g.fillStyle=gl(a);g.fill();g.strokeStyle='rgba(40,26,20,.65)';g.lineWidth=1.6;g.stroke();g.fillStyle='rgba(28,22,24,.85)';const n=Math.max(1,4-(k>>1));for(let e=-n;e<=n;e++){const f=e/(n+.6)*1.25,px=x+Math.sin(f)*a*.80,py=b-h*.10-Math.cos(f)*h*.70,z=5.2-k*.45;g.beginPath();g.moveTo(px-z,py+z);g.lineTo(px+Math.sin(f)*z*1.5,py-z*1.5);g.lineTo(px+z,py+z);g.fill()}}
   g.beginPath();g.moveTo(x-7,214);g.lineTo(x-1,104);g.lineTo(x+1,104);g.lineTo(x+7,214);g.fillStyle=gl(8);g.fill()}
  g.fillStyle=lin(0,0,W,0,[0,'#2f7fe0'],[.3,'#3b8ae6'],[.42,'#e8f4ff'],[.62,'#dff0ff'],[.7,'#4a9bee'],[.85,'#ffffff'],[1,'#dff0ff']);g.fillRect(0,0,W,84);
  g.fillStyle='#f4f6f8';g.textBaseline='middle';g.save();g.translate(56,H-20);g.rotate(-Math.PI/2);g.font='700 52px Futura,\"Century Gothic\",\"Helvetica Neue\",Arial,sans-serif';g.fillText('CHRYSLER BUILDING',0,0,620);g.restore();
  g.font='700 78px Futura,\"Century Gothic\",\"Helvetica Neue\",Arial,sans-serif';g.fillText('DIRECTORY',w+46,140,w-80);g.font='600 58px Futura,\"Century Gothic\",\"Helvetica Neue\",Arial,sans-serif';g.fillText('LOOK UP!',2*w+40,150,200);
  const col=(x,y0,y1,b)=>{for(let y=y0;y<y1;y+=11){if(rn()<.09)continue;g.fillStyle='rgba(240,244,248,'+(.55+rn()*.35)+')';let u=x;const e=x+b*(.45+rn()*.4);while(u<e){const k=6+rn()*20;g.fillRect(u,y,Math.min(k,e-u),4.4);u+=k+4}g.fillRect(x+b-20,y,12+rn()*8,4.4)}};
  col(112,130,370,170);col(112,400,700,170);col(305,150,440,170);col(w+30,205,430,215);col(w+270,205,430,215);col(w+30,470,730,215);col(w+270,470,730,215);col(2*w+30,455,735,215);col(2*w+270,455,690,215);
  g.fillStyle='#0a0b0e';g.fillRect(0,84,W,7);
  const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=8;const VL=2.754,u0=VL+18.563*.12,u1=u0+3.4,D=[.7929,-.6093],N=[-.6093,-.7929],P=(u,y)=>[1.55+D[0]*u-N[0]*.044,y,17.82+D[1]*u-N[1]*.044],G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute([...P(u1,.95),...P(u0,.95),...P(u0,2.65),...P(u1,2.65)],3));G2.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));G2.setIndex([0,1,2,0,2,3]);
  const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:{value:t},lin:sh.lin},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec2 u;uniform sampler2D t;uniform bool lin;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(lin?c*c*.8:c,1.);}'}),k=new T.Mesh(G2,m);k.frustumCulled=false;S.add(k)}
 // the gates' arms: two brown steel bars to a passage, folding back for whoever walks up
 const arms=[];{const g=new T.BoxGeometry(.034,.05,.60);g.translate(0,0,.30);const m=new T.ShaderMaterial({uniforms:{lin:sh.lin},vertexShader:'varying vec3 n,q;void main(){n=mat3(modelMatrix)*normal;q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec3 n,q;uniform bool lin;void main(){vec3 k=normalize(n);float s=.42+.58*max(k.y,0.)+.18*abs(k.x)+.10*sin(q.z*9.);vec3 c=vec3(.40,.29,.21)*s;gl_FragColor=vec4(lin?c*c:c,1.);}'});
  for(const s of[-1,1]){const z0=s>0?4.46:-8.95,f=v=>z0+.36+3.77*v;for(const[a,b]of[[.09,.50],[.50,.91]])for(const e of[0,1]){const k=new T.Mesh(g,m);k.position.set(-1.18,.905,e?f(b)-.15:f(a)+.15);k.userData={r:e?Math.PI:0,s:e?1:-1,z:(f(a)+f(b))/2,o:0};k.rotation.y=k.userData.r;S.add(k);arms.push(k)}}}
 const swing=dt=>{for(const k of arms){const u=k.userData,g=Math.abs(P.x+1.18)<1.5&&Math.abs(P.z-u.z)<1.1?1:0;u.o+=(g-u.o)*(1-Math.exp(-dt*7));k.rotation.y=u.r+u.s*u.o*1.5}};
 // the names over the doors, cut in metal as on the glass: tall thick-and-thin letters held by paired rods between the lamp covers
 const deco=(t,wd,hi)=>{const s=760,c=new OffscreenCanvas(Math.round(wd*s),Math.round(hi*s)),g=c.getContext('2d'),X=m=>(m+wd/2)*s,Y=m=>(hi-m)*s,sh=[];
  const P=(...p)=>sh.push(p),B=(x0,x1,y0,y1)=>P([x0,y0],[x1,y0],[x1,y1],[x0,y1]),rod=(y,x0,x1)=>{for(const d of[-.012,.012])B(x0,x1,y+d-.0028,y+d+.0028)};
  const arc=(cx,cy,rx,ry,a0,a1,t0,t1)=>{const o=[],n=26;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}for(let i=n;i>=0;i--){const a=a0+(a1-a0)*i/n,k=t0+t1*Math.max(0,Math.cos(a));o.push([cx+(rx-k)*Math.cos(a),cy+(ry-Math.min(k,.012))*Math.sin(a)])}P(...o)};
  if(t[0]==='L'){const w=wd/2;
   const L=.98;P([-.085,L+.045],[-.085,L+.315],[-.062,L+.30],[-.062,L+.045]);P([-.085,L+.045],[.085,L+.045],[.070,L+.018],[-.085,L+.018]);rod(L+.032,-w,-.085);rod(L+.032,.085,w);
   const E=.65;P([-.085,E],[-.085,E+.27],[-.066,E+.27],[-.066,E]);P([-.066,E+.27],[.085,E+.27],[.066,E+.235],[-.066,E+.235]);P([-.066,E+.155],[.072,E+.155],[.055,E+.122],[-.066,E+.122]);P([-.066,E+.035],[.085,E+.035],[.085,E],[-.066,E]);rod(E+.138,-w,w);
   const Q=.29;P([-.088,Q+.30],[-.044,Q+.30],[.092,Q],[.046,Q]);P([.084,Q+.30],[.068,Q+.30],[-.092,Q],[-.074,Q]);P([-.010,Q+.30],[.010,Q+.30],[0,Q+.262]);rod(Q+.17,-w,-.03);rod(Q+.17,.03,w);
   const A=.02;P([-.055,A+.18],[-.040,A+.18],[-.122,A],[-.132,A]);P([-.056,A+.18],[-.034,A+.18],[-.028,A],[-.056,A]);B(-.095,-.045,A+.050,A+.060);P([-.034,A+.18],[-.008,A+.18],[.022,A+.02],[.004,A]);P([.040,A+.18],[.050,A+.18],[.016,A],[.006,A]);B(.066,.088,A,A+.18);P([.088,A+.18],[.132,A+.18],[.122,A+.160],[.088,A+.160]);B(.088,.118,A+.092,A+.104);P([.088,A+.020],[.128,A+.020],[.136,A],[.088,A]);rod(A+.075,-w,w)}
  else{const D=.20,h=.29,w=wd/2;P([-.070,D+h],[-.056,D+h],[-.150,D+.098],[-.164,D+.098]);B(-.166,-.012,D+.080,D+.098);P([-.074,D+h],[-.036,D+h],[-.036,D+.012],[-.028,D],[-.082,D],[-.074,D+.012]);
   if(t[1]==='3'){P([.030,D+h],[.142,D+h],[.150,D+h-.036],[.040,D+h-.020]);P([.146,D+h-.034],[.132,D+h-.030],[.060,D+.160],[.076,D+.160]);arc(.078,D+.086,.078,.086,1.75,-2.5,.007,.030)}
   else{arc(.080,D+.215,.074,.075,2.8,-.55,.007,.030);P([.142,D+.176],[.108,D+.168],[.004,D+.022],[.030,D+.022]);P([.004,D+.026],[.140,D+.026],[.154,D+.052],[.160,D],[.004,D])}
   rod(D+.12,-w,-.166);rod(D+.12,.160,w);const A=0;arc(-.060,A+.112,.038,.036,.35,4.4,.006,.010);arc(-.062,A+.044,.040,.042,1.45,-2.7,.006,.016);P([.010,A+.150],[.118,A+.150],[.110,A+.134],[.018,A+.134]);B(.050,.076,A+.002,A+.150);for(const y of[.04,.075,.11])for(const e of[-1,1])e<0?B(-w,-.112,A+y-.003,A+y+.003):B(.086,w,A+y-.003,A+y+.003)}
  for(const[dx,dy,k]of[[.0045,.0045,'#d9a23f'],[0,0,'#1d1007']]){g.fillStyle=k;for(const p of sh){g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X(a)+dx*s,Y(b)-dy*s):g.moveTo(X(a)+dx*s,Y(b)-dy*s));g.closePath();g.fill()}}
  return c};
 const plaque=(c,w,h,x,y,z,nx,nz,cl)=>{const m=new T.CanvasTexture(c);m.colorSpace=T.NoColorSpace;m.anisotropy=8;const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:m,transparent:!cl}));p.position.set(x,y,z);p.rotation.y=Math.atan2(nx,nz);S.add(p)};
 const notice=()=>{const c=new OffscreenCanvas(270,290),g=c.getContext('2d');g.fillStyle='#8a7048';g.fillRect(0,0,270,46);g.fillStyle='#d0ad78';g.fillRect(0,50,270,240);g.fillStyle='#1c120b';g.textAlign='center';g.textBaseline='middle';const f=(t,y,z)=>{g.font='900 '+z+'px "Broadway","Limelight","Futura",sans-serif';g.fillText(t,135,y,250)};f('FDNY  ARCS',25,34);f('FIRE',118,38);f('COMMAND',166,38);f('STATION',214,38);return c};
 // names on the onyx, and the hour over the desk
 const label=(t,h,w,ink,bg)=>{const c=new OffscreenCanvas(512,Math.round(512*h/w)),g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)}g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';if('letterSpacing' in g)g.letterSpacing=bg?'0px':'10px';let z=c.height*.8;do{g.font=(bg?'500 ':t==='TIME'?'500 ':'700 ')+z+'px Futura,"Century Gothic","Avenir Next",sans-serif';z*=.95}while(g.measureText(t).width>490);g.fillText(t,256,c.height*.53);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;return x};let clock=null;const now=()=>new Date().toLocaleTimeString('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'}).replace(/ .M/,'').replace(':',' ');
 {const c=new OffscreenCanvas(256,128),g=c.getContext('2d');g.fillStyle='#2a0f0b';g.fillRect(0,0,256,128);g.strokeStyle='#8a6a3a';g.lineWidth=8;g.strokeRect(4,4,248,120);g.fillStyle='#ff3a22';g.font='700 86px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('EXIT',128,70);for(const s of[-1,1])plaque(c,.30,.15,.665,4.225,s*26.86,0,-s,1)}for(const[t,x,y,z,nx,nz,w]of H.sg){if(t[0]==='!'){plaque(notice(),.255,.274,x+nx*.004,y,z+nz*.004,nx,nz,1);continue}if(/ (ST|AVE)$/.test(t)){const L=t[0]==='L',W=L?.42:.44,h=L?1.32:.52;plaque(deco(t,W,h),W,h,x,y+(L?.24:.19)+h/2,z,nx,nz);continue}if(t[0]==='#'){const c=new OffscreenCanvas(128,280),g=c.getContext('2d');g.fillStyle='#8d7360';g.fillRect(0,0,128,280);g.fillStyle='#fffaf0';g.textAlign='center';g.textBaseline='middle';const[u,v]=t.slice(1).split(' ');g.font='700 92px "Century Gothic",Futura,"Avenir Next",sans-serif';g.fillText(u,64,78);g.fillText(v,64,208);g.font='600 26px Futura,sans-serif';g.fillText('TO',64,143);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.PlaneGeometry(.16,.35),new T.MeshBasicMaterial({map:m}));p.material.color.setScalar(1.6);p.position.set(x,y,z);p.rotation.y=Math.atan2(nx,nz);S.add(p);continue}const C=t==='TIME',O=t[0]==='@',L=t.split(' '),r=C?[[now(),.0,.15]]:O?[[t.slice(1),0,.15]]:t[0]==='L'?['L','E','X','AVE'].map((s,i)=>[s,.33-i*.24,.21]):[[L[0].slice(0,2),.14,.27],[L[1],-.12,.17]];for(const[s,dy,h]of r){const p=new T.Mesh(new T.PlaneGeometry(C?.36:O?.50:.40,h),new T.MeshBasicMaterial({map:label(s,h,C?.36:O?.50:.40,C?'#fff1d6':'#0a0502',C?'#0c0a09':null),transparent:!C}));p.position.set(x+nx*.012,y+dy,z+nz*.012);p.rotation.y=Math.atan2(nx,nz);S.add(p);if(C)clock=p}}
 // every shader is built before the first picture, three at a time, so that the page can say how far it has come
 {const seen=new Set(),Q=[];S.traverse(o=>{if(o.isMesh)for(const m of[].concat(o.material))if(!seen.has(m)){seen.add(m);Q.push([o,m])}});const all=Q.length;let done=0;const okp=m=>{const p=R.properties.get(m).currentProgram;return !p||p.isReady()};
  const lane=async()=>{for(let j;j=Q.shift();){const[o,m]=j;let k;if(o.isInstancedMesh)k=o;else{k=new T.Mesh(o.geometry,m)}try{R.compile(k,cam,S)}catch(e){}for(let i=0;i<3000&&!okp(m);i++)await new Promise(f=>setTimeout(f,12));done++;say({k:'p',v:.45+.47*done/all});await new Promise(f=>setTimeout(f,0))}};await Promise.all([lane(),lane(),lane()])}
 {const cc=new T.CubeCamera(.05,80,cube);cc.position.set(11,2.6,0);sh.lin.value=true;sh.cam.value.copy(cc.position);cc.update(R,S);sh.lin.value=false;sh.env.value=cube.texture;sh.mir.value=mir.texture;sh.refl.value=true}
 const okF=R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'),post=okF&&!o.plain,dn=post?new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}):null;sh.post.value=post;
 const pm=post&&new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.SrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,uniforms:{b:{value:dn.texture},px:{value:new T.Vector2()}},vertexShader:'varying highp vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:PF}),g2=post?new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false}):null,bm=post&&new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{b:{value:dn.texture},px:pm.uniforms.px},vertexShader:pm.vertexShader,fragmentShader:BF}),PS=new T.Scene(),pc=new T.Camera();let pq;if(post){pm.uniforms.b.value=g2.texture;const q=pq=new T.Mesh(new T.PlaneGeometry(2,2),pm);q.frustumCulled=false;PS.add(q)}
 {const L=[];for(const s of[-1,1])for(const j of[-1,1])for(let i=0;i<4;i++)L.push([-1.3-i*2.1,3.69,s*6.705+j*1.1],[.665+j*1.4,4.31,s*(18.4+i*2.4)]);const g=new T.CircleGeometry(.05,14);g.rotateX(Math.PI/2);const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:new T.Color(3.2,2.7,1.9)}),L.length),q=new T.Matrix4();L.forEach((p,i)=>m.setMatrixAt(i,q.makeTranslation(...p)));m.frustumCulled=false;S.add(m)}
 const P={y:o.at?.[4]??1.68,x:o.at?.[0]??17.6,z:o.at?.[1]??.35,yaw:o.at?.[2]??-Math.PI/2,pit:o.at?.[3]??.16,vx:0,vz:0,ty:0,tp:0};P.ty=P.yaw;P.tp=P.pit;let jx=0,jy=0,beat=0,W=0,HH=0,live=true,l=0,qk=o.q||1,slow=0,cnt=0;
 const D7=[-.6093,-.7929],WPL=[[0,D7,[1.55,17.82],[18.5,4.8],8.3],[0,[-.6093,.7929],[1.55,-17.82],[18.5,-4.8],8.3],[0,[1,0],[0,-14.1],[0,14.1],8.3],[1,[0,1],[18.5,-4.8],[31,-4.8],8.3],[1,[0,-1],[18.5,4.8],[31,4.8],8.3],[1,[-1,0],[31,-4.8],[31,4.8],8.3],[2,[1,0],[-2.4,14.1],[-2.4,27],4.3],[2,[1,0],[-2.4,-27],[-2.4,-14.1],4.3],[2,[-1,0],[3.7,17.8],[3.7,27],4.3],[2,[-1,0],[3.7,-27],[3.7,-17.8],4.3],[3,[1,0],[-9.2,4.8],[-9.2,8.6],3.7],[3,[1,0],[-9.2,-8.6],[-9.2,-4.8],3.7],[3,[0,-1],[-9.2,8.6],[-.24,8.6],3.7],[3,[0,1],[-9.2,-8.6],[-.24,-8.6],3.7],[3,[0,1],[-9.2,4.8],[-.24,4.8],3.7],[3,[0,-1],[-9.2,-4.8],[-.24,-4.8],3.7]].map(([rm,g,A,B,h])=>({rm,A,B,h,n:new T.Vector3(g[0],0,g[1]).normalize()})),
  WR3=[0,1,2].map(()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));
 // each wall's exact place, read off the building itself
 {const X=[];for(const[k,s,c]of H.g)if(k==='marble')for(let i=s;i<s+c;i+=3){const p=[0,1,2].map(j=>{const e=ix[i+j]*8;return[H.lo[0]+f[e]/65535*H.sp[0],H.lo[1]+f[e+1]/65535*H.sp[1],H.lo[2]+f[e+2]/65535*H.sp[2]]});X.push(p)}for(const w of WPL){let a=0,D=0,Nx=0,Nz=0;for(const[p,q,t]of X){const u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],v=[t[0]-p[0],t[1]-p[1],t[2]-p[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-6)continue;if((n[0]*w.n.x+n[2]*w.n.z)/l<.998)continue;const m=[(p[0]+q[0]+t[0])/3,(p[2]+q[2]+t[2])/3],d0=w.n.x*w.A[0]+w.n.z*w.A[1];if(Math.abs(m[0]*w.n.x+m[1]*w.n.z-d0)>.12)continue;Nx+=n[0];Nz+=n[2];a+=l;D+=l*(n[0]/l*m[0]+n[2]/l*m[1])}if(a){const l=Math.hypot(Nx,Nz);w.n.set(Nx/l,0,Nz/l)}w.d=a?D/a:w.n.x*w.A[0]+w.n.z*w.A[1]}}
 const size=(w,h)=>{W=w;HH=h;R.setSize(Math.round(w*qk),Math.round(h*qk),false);cam.aspect=w/h;cam.fov=o.fov||(w<h?74:62);cam.updateProjectionMatrix();mir.setSize(Math.max(64,Math.round(w*qk*.5)),Math.max(64,Math.round(h*qk*.5)));for(const t of WR3)t.setSize(Math.max(64,Math.round(w*qk*.55)),Math.max(64,Math.round(h*qk*.55)));sh.res.value.set(Math.round(w*qk),Math.round(h*qk));if(post){g2.setSize(Math.max(8,Math.round(w*qk/4)),Math.max(8,Math.round(h*qk/4)));dn.setSize(Math.max(8,Math.round(w*qk/4)),Math.max(8,Math.round(h*qk/4)));pm.uniforms.px.value.set(1/(w*qk),1/(h*qk))}};size(o.w,o.h);
 const push=()=>{for(let k=0;k<2;k++)for(const[a,b,c,d]of H.col){const ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((P.x-a)*ex+(P.z-b)*ez)/(ex*ex+ez*ez+1e-9))),dx=P.x-a-ex*t,dz=P.z-b-ez*t,r=Math.hypot(dx,dz);if(r<.45&&r>1e-5){P.x+=dx/r*(.45-r);P.z+=dz/r*(.45-r)}}};
 const mw=new T.PerspectiveCamera(),RF=new T.Matrix4(),q4=new T.Vector4(),q3=new T.Vector3(),c4=new T.Vector4(),pv=new T.Matrix4();mw.matrixAutoUpdate=false;mw.matrixWorldAutoUpdate=false;
 // the walls in view, each with the piece of the screen it covers
 const inView=()=>{pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);const L=[];for(const w of WPL){const e=w.n.dot(cam.position)-w.d;if(e<.03||e>26)continue;let x0=9,x1=-9,y0=9,y1=-9,n=0;const pt=[];for(let i=0;i<=24;i++)for(const y of[-.05,.5*w.h,w.h]){q4.set(w.A[0]+(w.B[0]-w.A[0])*i/24,y,w.A[1]+(w.B[1]-w.A[1])*i/24,1).applyMatrix4(pv);if(q4.w<=.05){pt.push(null);continue}const X=q4.x/q4.w,Y=q4.y/q4.w;pt.push([X,Y]);x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y);if(Math.abs(X)<1.1&&Math.abs(Y)<1.1)n++}for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){/* looks straight at it, however near it stands */const v=q3.set(i/3.02,j/2.02,.5).applyMatrix4(cam.projectionMatrixInverse).transformDirection(cam.matrixWorld),c=-v.dot(w.n);if(c<.001)continue;const t=e/c,X=cam.position.x+v.x*t,Z=cam.position.z+v.z*t,Y=cam.position.y+v.y*t;if(Y<-4.3||Y>8.4)continue;let k;if(w.A){const dx=w.B[0]-w.A[0],dz=w.B[1]-w.A[1];k=((X-w.A[0])*dx+(Z-w.A[1])*dz)/(dx*dx+dz*dz)}else k=((w.a==='x'?Z:X)-w.b0)/(w.b1-w.b0);if(k>=0&&k<=1){n+=6;x0=Math.min(x0,i/3-.34);x1=Math.max(x1,i/3+.34);y0=Math.min(y0,j/2-.51);y1=Math.max(y1,j/2+.51)}}if(!n||x0>1||x1<-1||y0>1||y1<-1)continue;if(pt.includes(null)){const s=w.n.clone().applyMatrix4(cam.matrixWorldInverse).setLength(1);/* it runs past the eye */x0=Math.min(x0,q4.w<=.05&&0?0:(s.x>0?-1:x0));x1=Math.max(x1,s.x<0?1:x1);y0=-1;y1=1}L.push([n*(w.rm===(P.x<-.3&&Math.abs(P.z)<9?3:Math.abs(P.z)>14.5&&P.x<4?2:P.x>19?1:0)?5:1),w,[x0,y0,x1,y1]])}return L.sort((a,b)=>b[0]-a[0]).slice(0,3)};
 let wk='',was_='';const walls=()=>{const L=inView(),key=L.map(l=>WPL.indexOf(l[1])).join(),one=key===wk&&slow>.018&&!o.still;const ps=P.x.toFixed(4)+P.z.toFixed(4)+P.yaw.toFixed(4)+P.pit.toFixed(4)+W+HH+qk+sh.hq.value;if(ps===was_&&!o.still){for(let i=0;i<3;i++)sh['wm'+i].value=WR3[i].texture;return}if(!one)was_=ps;wk=key;sh.lin.value=true;sh.refl.value=false;const gw=ms[H.g.findIndex(g=>g[0]==='glow')];gw.visible=false;gf.f(true);for(let i=0;i<3;i++){const p=sh.wp.value[i];if(!L[i]){p.set(0,0,0,99);continue}if(one&&i!==cnt%L.length)continue;const[,w,b]=L[i],{n,d}=w;p.set(n.x,n.y,n.z,d);
   RF.set(1-2*n.x*n.x,0,-2*n.x*n.z,2*d*n.x, 0,1,0,0, -2*n.x*n.z,0,1-2*n.z*n.z,2*d*n.z, 0,0,0,1);mw.matrixWorld.multiplyMatrices(RF,cam.matrixWorld);mw.matrix.copy(mw.matrixWorld);mw.matrixWorldInverse.copy(mw.matrixWorld).invert();mw.projectionMatrix.copy(cam.projectionMatrix);sh.wv.value[i].multiplyMatrices(mw.projectionMatrix,mw.matrixWorldInverse);
   // nothing behind the wall may stand in the way: the near plane is laid onto the wall itself
   {const N=n.clone().transformDirection(mw.matrixWorldInverse),P0=n.clone().multiplyScalar(d-.004).applyMatrix4(mw.matrixWorldInverse),E=mw.projectionMatrix.elements;c4.set(N.x,N.y,N.z,-P0.dot(N));q4.set((Math.sign(c4.x)+E[8])/E[0],(Math.sign(c4.y)+E[9])/E[5],-1,(1+E[10])/E[14]);c4.multiplyScalar(2/c4.dot(q4));E[2]=c4.x;E[6]=c4.y;E[10]=c4.z+1;E[14]=c4.w;mw.projectionMatrixInverse.copy(mw.projectionMatrix).invert()}
   sh.cam.value.setFromMatrixPosition(mw.matrixWorld);const t=WR3[i],cl=v=>Math.max(0,Math.min(1,v*.5+.5)),X0=Math.floor(cl(b[0]-.06)*t.width),Y0=Math.floor(cl(b[1]-.06)*t.height);t.scissorTest=true;t.scissor.set(X0,Y0,Math.max(1,Math.ceil(cl(b[2]+.06)*t.width)-X0),Math.max(1,Math.ceil(cl(b[3]+.06)*t.height)-Y0));sh['wm'+i].value=lm;R.setRenderTarget(t);R.clear();R.render(S,mw)}
  gf.f(false);gw.visible=true;for(let i=0;i<3;i++)sh['wm'+i].value=WR3[i].texture};
 const m2=new T.PerspectiveCamera();const pl=new T.Plane(new T.Vector3(0,1,0),0);
 const draw=()=>{cam.position.set(P.x,P.y,P.z);cam.rotation.set(0,0,0);cam.rotation.order='YXZ';cam.rotation.y=P.yaw+Math.PI;cam.rotation.x=P.pit;cam.rotation.z=P.rol||0;if(P.sh){cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=2*P.sh;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}cam.updateMatrixWorld();
  m2.copy(cam);m2.position.y=-P.y;m2.rotation.order='YXZ';m2.rotation.set(-P.pit,P.yaw+Math.PI,-(P.rol||0));m2.updateMatrixWorld();m2.projectionMatrix.copy(cam.projectionMatrix);m2.projectionMatrix.elements[5]*=-1;m2.projectionMatrixInverse.copy(m2.projectionMatrix).invert();
  if(P.pit-cam.fov*.00873<.02){sh.mir.value=lm;sh.lin.value=true;sh.refl.value=false;sh.cam.value.copy(m2.position);const fl=ms[H.g.findIndex(g=>g[0]==='floor')];fl.visible=false;for(const m of far)m.visible=false;gf.f(true);R.setRenderTarget(mir);R.clear();R.render(S,m2);gf.f(false);R.setRenderTarget(null);fl.visible=true;for(const m of far)m.visible=true;sh.mir.value=mir.texture;}for(let i=0;i<3;i++)sh['wm'+i].value=lm;walls();sh.lin.value=false;sh.refl.value=true;sh.cam.value.copy(cam.position);if(post){sh.lin.value=true;sh.refl.value=false;for(const m of lite)m.visible=false;R.setRenderTarget(dn);R.render(S,cam);pq.material=bm;R.setRenderTarget(g2);R.render(PS,pc);pq.material=pm;R.setRenderTarget(null);for(const m of lite)m.visible=true;sh.lin.value=false;sh.refl.value=true;R.render(S,cam);R.autoClear=false;R.render(PS,pc);R.autoClear=true}else R.render(S,cam)};
 const D42=[.665,24.9,Math.PI,.03];let nr=null;const near=()=>{const z=27-P.z,i=z<(nr?2.4:2)&&P.x<3.8?'42':null;if(i!==nr){nr=i;say({k:'near',id:i})}};
 const tick=t=>{if(!live)return;const rd=(t-l)/1000,dt=Math.min(.05,Math.max(0,rd));l=t;if(t-beat>450){jx=jy=0}const s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=2.5;const tx=(s*-jy-c*jx)*sp,tz=(c*-jy+s*jx)*sp,k=1-Math.exp(-dt*7);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;P.x+=P.vx*dt;P.z+=P.vz*dt;push();near();swing(dt);const e=1-Math.exp(-dt*16);P.yaw+=(P.ty-P.yaw)*e;P.pit+=(P.tp-P.pit)*e;if(clock&&++cnt%1800===0){clock.material.map=label(now(),.15,.36,'#ffe9c4','#0c0a09');clock.material.needsUpdate=true}
  if(rd>0&&rd<.4){slow=slow*.94+rd*.06;if(slow>.024&&qk>.55&&cnt>60&&cnt%60===0){qk*=.85;size(W,HH)}}cnt++;if(sh.hq.value<hqo)sh.hq.value=Math.min(1,sh.hq.value+dt*2);draw();(self.requestAnimationFrame||(f=>setTimeout(()=>f(performance.now()),16)))(tick)};
 const fine=[];let hqo=0;const more=(async()=>{try{for(const n of sky&&!o.plain?'abcd':''){const t=await tex('mural-'+n);if(!live){t.dispose();return}const gl=R.getContext();while(gl.getError());R.initTexture(t);if(gl.getError())throw 0;t.image.close?.();fine.push(t);sh['y'+n].value=t;await new Promise(f=>setTimeout(f,60))}if(fine.length===4)hqo=1}catch(e){}})();if(o.still){await more;sh.hq.value=hqo}
 say({k:'p',v:.95});await new Promise(f=>setTimeout(f,0));draw();say('ready');if(!o.still){l=performance.now();(self.requestAnimationFrame||(f=>setTimeout(()=>f(performance.now()),16)))(tick)}
 return m=>{if(m.k==='j'){jx=m.x;jy=m.y;beat=performance.now()}else if(m.k==='l'){P.ty-=m.x;P.tp=Math.max(-1.2,Math.min(1.35,P.tp-m.y))}else if(m.k==='size')size(m.w,m.h);else if(m.k==='dbg'){sh.dbg.value=m.v}else if(m.k==='at'){if(m.id){if(m.id!=='42')return;m={at:D42};P.vx=P.vz=0;jx=jy=0}[P.x,P.z,P.yaw,P.pit]=m.at;P.y=m.at[4]??1.68;P.rol=m.at[5]||0;P.sh=m.at[6]||0;if(m.fov){o.fov=m.fov;size(m.w||W,m.h||HH)}P.ty=P.yaw;P.tp=P.pit;draw()}else if(m.k==='end'){live=false;G.dispose();for(const x of[...tx,...fine,lm,cube,mir,...WR3,dn,g2,pm,bm])x&&x.dispose();R.dispose();R.forceContextLoss?.()}}}
if(typeof document==='undefined'){let f=null,w=[];self.onmessage=async e=>{const m=e.data;if(m.cv){try{f=await open(m.cv,m,x=>postMessage(x));for(const q of w)f(q)}catch(x){postMessage('bad '+x)}}else f?f(m):w.push(m)}}
