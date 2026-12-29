// the Chanin Building, 122 East 42nd Street: the hall, the stair, the arcade below with its shops. Runs in its own worker, so it stays smooth.
import * as T from '../lib/three/build/three.module.js';
const VS=`attribute vec4 q0;attribute vec4 q1;uniform vec3 plo,psp;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform float KV;
void main(){vec4 w=vec4(plo+q0.xyz/65535.*psp,1.);vW=w.xyz;float a=floor(q0.w/256.),b=q0.w-a*256.;vec2 o=vec2(a,b)/255.*2.-1.;vec3 n=vec3(o.x,1.-abs(o.x)-abs(o.y),o.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);vN=normalize(n);
#ifdef ATL
vU=q1.xy/65535.;
#else
vU=q1.xy/65535.*32.-16.;
#endif
#ifdef COD
float r=floor(q1.x/256.),h=floor(q1.y/256.);vC=vec4(r,q1.x-r*256.,h,q1.y-h*256.);vC.rgb=pow(vC.rgb/255.,vec3(2.2));
#endif
vL=q1.zw/vec2(32767.,65535.);vP=vec4(0.);if(q1.z>=32768.){float a_=q1.z-32768.,h_=floor(a_/256.),b_=floor(q1.w/256.),g_=h_*8.+floor((q1.w-b_*256.)/32.);vP=vec4(max(vec3(g_+(a_-h_*256.-128.)*2.,g_,g_+(b_-128.)*2.),0.)/1023.,1.);vP.rgb=pow(vP.rgb,vec3(2.2))*KV;}gl_Position=projectionMatrix*modelViewMatrix*w;}`;
const FS=`precision highp float;varying vec2 vU,vL;varying vec3 vW,vN;varying vec4 vC,vP;uniform sampler2D map,lmap,mir,terr;uniform samplerCube env;uniform vec3 cam,col,col2,eC,eA,eB;uniform float K,lin,refl,f0,rough,tex,own,ex;uniform vec2 res;uniform float ch[6],bm[5];uniform mat4 mVP;uniform vec3 dl[NDL];
#define BY -4.2
vec3 box(vec3 r,float l){vec3 q=max((eA-vW)/r,(eB-vW)/r);float t=min(q.x,min(q.y,q.z));bool in_=all(greaterThan(vW,eA-.6))&&all(lessThan(vW,eB+.6));return min(textureLod(env,in_&&t>0.?vW+r*t-eC:r,l).rgb,vec3(9.));}
float slab(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*smoothstep(b+w,b-w,x);}
// the hanging lamps and the amber brackets as a polished wall gives them back
vec3 lamps(vec3 p,vec3 r,float ro){vec3 s=vec3(0.);float l=max(length(r.xz),1e-3);vec2 d=r.xz/l;
 if(p.y>-.1){float hz=p.z+(abs(r.x)>.02?r.z*max(0.,-p.x/r.x):0.),i=clamp(floor((hz-6.)/6.4+.5),0.,5.);vec2 o=vec2(0.,6.+6.4*i)-p.xz;float t=dot(o,d);
  if(t>.2){float e=abs(o.x*d.y-o.y*d.x),y=p.y+r.y/l*t,w=ro*t+.012;if(own>2.5&&e<.9)s+=vec3(1.,.86,.66)*exp(-e*e*14.)*slab(y,2.1,6.3,1.1)*.55;if(e<.4+w&&y>3.3&&y<5.8){float a=smoothstep(.275+w,.275-w,e)*slab(y,3.97,4.98,w)*(.55+.45*smoothstep(.02,.05,abs(fract(e/.14)-.5)*.14))*.85+smoothstep(.185+w,.185-w,e)*slab(y,3.77,5.18,w)*.5+smoothstep(.08+w,.08-w,e)*slab(y,3.59,5.39,w)*.45;if(own>2.5){float u_=o.x*d.y-o.y*d.x;a*=(.34+.66*smoothstep(.10,.32,abs(fract(u_/.13)-.5)))*(.70+.30*smoothstep(.0,.05,abs(fract(y/.42)-.5)));}s+=vec3(1.,.90,.74)*a*(own>2.5?3.4:5.);}}
  float X=r.x>0.?2.62:-2.62;hz=p.z+(abs(r.x)>.02?r.z*max(0.,(X-p.x)/r.x):0.);i=clamp(floor((hz-9.2)/6.4+.5),0.,4.);o=vec2(X,9.2+6.4*i)-p.xz;t=dot(o,d);if(t>.3){float e=abs(o.x*d.y-o.y*d.x),y=p.y+r.y/l*t,w=ro*t+.012;if(e<.3+w&&y>5.6&&y<6.4)s+=vec3(1.,.55,.16)*smoothstep(.22+w,.22-w,e)*slab(y,5.72,6.22,w)*(.35+.65*smoothstep(.0,.03,abs(fract((y-5.72)/.135)-.88)*.135-.012))*2.6;}
 }else{p.x+=2.9;float t=(-6.6-p.z)/(abs(r.z)<1e-3?1e-3:r.z);if(t>.1&&p.x>-1.7){vec3 h=p+r*t;float w=ro*t+.012,y=slab(h.y,BY+2.57,BY+2.86,w);if(y>0.)for(int i=0;i<4;i++){float g=i==0?1.35:i==1?6.75:i==2?11.9:16.3,x=h.x-g;if(abs(x)<.95)s+=vec3(1.,.78,.44)*y*smoothstep(.075+w,.075-w,abs(fract(x/.46)-.5)*.46)*6.;}}
  t=(-7.05-p.z)/(abs(r.z)<1e-3?1e-3:r.z);if(t>.1){vec3 h=p+r*t;float w=ro*t+.012,x=h.x+4.35;if(abs(x)<1.65)s+=vec3(1.,.78,.44)*slab(h.y,BY+2.30,BY+2.61,w)*smoothstep(.075+w,.075-w,abs(fract(x/.8)-.5)*.8)*6.;}p.x-=2.9;}
 int i0=-1,i1=0;if(p.x<-2.8){if(p.z<6.4&&p.z>3.9&&p.y>BY-.1&&p.x>-11.)i0=DN0,i1=DN1;}else if(p.y>-.1){if(p.z<.2)i0=DN1,i1=DN2;else if(p.z>41.4)i0=DN2,i1=DN3;else if(p.x>3.)i0=DN3,i1=DN4;}
 if(i0>=0&&r.y>.01)for(int i=i0;i<i1;i++){float t=(dl[i].y-p.y)/r.y;if(t>0.&&t<14.){float e=length(p.xz+r.xz*t-dl[i].xz),w=ro*t+.02;s+=vec3(1.,.89,.70)*(smoothstep(.10+w,max(.0,.075-w),e)*8.5*min(1.,.012/(w*w)+.25)+exp(-e*e*9.)*.35);}}
 return s;}
vec3 film(vec3 c){c=max(c,0.);return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
vec3 L3(vec3 c){return c*(c*(c*.305306+.682171)+.012523);}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 N=normalize(vN),V=cam-vW;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 L=vP.a>.5?vP.rgb:L3(texture2D(lmap,vL).rgb)*K,c=vec3(0.);L=mix(vec3(dot(L,vec3(.33,.55,.12))),L,vW.y>-.1?.68:.84);float al=1.,nv=clamp(dot(N,V),0.,1.),fr=pow(1.-nv,5.);
 if(vW.y<-1.3&&vW.x>15.6)L*=mix(1.,1.75,smoothstep(15.6,16.4,vW.x));
#ifdef STONE
 vec3 a=col;if(tex>.5){vec3 m=L3(texture2D(map,vU).rgb);a=tex>1.5?mix(col,col2,smoothstep(.30,.62,m.g)):m*col;}
 if(own>2.5&&dist<4.2&&lin<.5){float d_=1.-smoothstep(1.,4.,dist);vec3 t=texture2D(map,vU*4.7+.13).rgb;float v=texture2D(map,vU.yx*13.1).g;a*=mix(1.,clamp(pow(t.g/.68,1.5),.6,1.4)*(.72+.42*v),d_*.75);}
 if(own>.5&&own<1.5){vec3 t=texture2D(terr,vU).rgb;a*=.62+.95*t.r*mix(vec3(.92,.96,1.05),vec3(1.12,.98,.86),t.g);}
 if(vW.y<-4.15&&vW.x>14.6&&N.y>.9&&tex>.5){vec2 p=vW.xz;float bd=step(abs(fract(p.y/2.7+.18)-.5),.11)+step(abs(fract(p.x/3.4+.02)-.5),.09);vec2 g=abs(fract(p/.202)-.5);float j=max(g.x,g.y);vec3 t=texture2D(terr,p*.7).rgb,id=texture2D(terr,floor(p/.202)*.137).rgb;a=vW.z<-13.6?vec3(.40,.325,.245):mix(vec3(.43,.185,.098),vec3(.150,.108,.078),min(bd,1.))*(.62+.6*id.r)*(.70+.6*t.g);a=mix(a,vec3(.035,.026,.020),smoothstep(.462,.485,j));a*=mix(1.,.62,smoothstep(.55,.9,texture2D(terr,p*.11).b));}   // the station's floor: red quarry tiles in dark borders
 if(own>1.5&&own<2.5){vec3 t=texture2D(terr,vU*2.3).rgb,u=texture2D(terr,vU*.31+.4).rgb;a=mix(a,col2,smoothstep(.60,.95,t.r)*step(.5,u.g)*.7);}
 if(vW.y<-4.15&&vW.x>3.35&&vW.x<14.6&&vW.z<-8.42&&N.y>.9){vec3 t=texture2D(terr,vW.xz*.21).rgb,u=texture2D(terr,vW.zx*.9+.3).rgb;a=vec3(.085,.092,.096)*(.50+1.05*t.g)*(.75+.5*u.b);a=mix(a,vec3(.12,.085,.055),smoothstep(.55,.9,t.b)*.4);vec2 q=abs(fract(vec2(vW.x/1.35,vW.z/.92+floor(vW.x/1.35)*.5))-.5)*vec2(1.35,.92);float j=min(.675-q.x,.46-q.y);a*=mix(.42,1.,smoothstep(.002,.007,j));
  vec2 m=vec2(vW.x-9.10,vW.z+11.75),k=vec2(.50,.80)-abs(m);if(min(k.x,k.y)>0.){vec2 h=abs(fract(m/.062)-.5);float ho=smoothstep(.30,.24,max(h.x,h.y))*step(.045,min(k.x,k.y));a=mix(vec3(.020,.019,.018)*(1.+.8*smoothstep(.40,.47,max(h.x,h.y))),vec3(.045,.045,.043),ho*.8)*mix(1.6,1.,smoothstep(0.,.02,min(k.x,k.y)));}}
 float gm=0.;if(own>2.5&&vW.y>3.44&&vW.y<6.25&&abs(N.y)<.2){float u_=(vW.z-9.2)/.4,e_=abs(fract(u_+.5)-.5)*.4,fw=fwidth(vW.z)+1e-5,w_=.012;gm=(1.-smoothstep(max(0.,w_-fw*.5),w_+fw*.5,e_))*min(1.,w_*2.4/max(fw,w_))*step(.9,abs(N.x))*step(1.8,vW.z);}
 float hw=own>2.5&&vW.y>-.1&&vW.z>.5&&vW.z<41.2&&abs(vW.x)<2.95?1.:0.;if(own>2.5&&hw<.5&&vW.y>-1.3){a*=mix(vec3(1.10,1.04,.92),vec3(1.16,.93,.60),step(vW.y,-1.3));if(vW.z<.5||vW.z>41.2)L*=1.35;}if(own>.2&&own<.4){float g=dot(a,vec3(.5,.35,.15));a=mix(a,vec3(g)*vec3(1.75,.60,.30),.72);a=mix(a,vec3(.30,.085,.036),.45)*vec3(1.55,1.25,1.1);L*=1.25;float q_=vW.y*.83+(vW.z+vW.x)*1.9+.42*sin(vW.y*2.7+vW.z*1.3+vW.x)+.19*sin(vW.y*7.3+vW.z*5.+vW.x*3.),p_=vW.y*1.37-(vW.z+vW.x)*2.6+.5*sin(vW.y*1.9+2.),e1=smoothstep(.030,.004,abs(fract(q_)-.5)),e2=smoothstep(.018,.002,abs(fract(p_*.61)-.5));a=mix(a,vec3(.95,.58,.40),clamp(e1*.5*step(.35,fract(floor(q_)*.618))+e2*.35,0.,.55));}if(hw>.5){a=mix(vec3(dot(a,vec3(.33))),a,.74)*vec3(.765,.752,.625);}
 c=a*L;if(refl>.5&&f0>0.){vec3 r=reflect(-V,N);float F=f0+(1.-f0)*mix(fr,pow(1.-nv,3.1),hw)+hw*.085;float k_=smoothstep(f0*1.12,f0*1.7,F);vec3 R=L*.30*(1.-k_)+lamps(vW,r,rough*mix(.07,.045,hw))*(1.+.25*hw);if((hw>.5||own>.2&&own<.4)&&max(abs(N.x),abs(N.z))<.985){float fz=sign(cam.z-vW.z);R=L*(.30+1.05*pow(max(dot(N,normalize(vec3(-sign(vW.x)*.8,0.,fz*.6))),0.),12.)+.8*pow(max(dot(N,normalize(vec3(-sign(vW.x)*.5,0.,-fz*.86))),0.),30.));F=.26;if(own<.5){R*=vec3(1.5,.75,.5);F=.22;}}if(k_>0.)R+=box(r,rough*6.)*k_;if(hw>.5&&abs(N.x)>.7){float zo=vW.z+r.z/max(abs(r.x),.05)*5.2,yo=vW.y+r.y/max(abs(r.x),.05)*5.2,e=abs(fract((zo-9.2)/.4+.5)-.5)*.4;R+=L*vec3(.40,.38,.34)*(.55+.45*sin(zo*7.9+1.3*sin(zo*2.3)))*slab(yo,1.,6.2,.5)+vec3(.66,.56,.40)*L*2.4*smoothstep(.028,.006,e)*slab(yo,2.3,6.2,.05);}c=mix(c,R,F);if(gm>0.){vec3 n2=normalize(N+cross(N,vec3(0.,1.,0.))*.55),n3=normalize(N-cross(N,vec3(0.,1.,0.))*.55);vec3 g=vec3(.50,.36,.20)*(L*.42+lamps(vW,reflect(-V,n2),.42)*.62+lamps(vW,reflect(-V,n3),.42)*.62);c=mix(c,g,gm*.92);}}
#endif
#ifdef FLOOR
 vec2 u=vU;if(own<.5)u=vec2(abs(vU.x)/2.85,vU.y);vec3 a=L3(texture2D(map,u).rgb);if(own<1.5)a*=vec3(.93,.99,1.06);vec2 q=vW.xz/(own>1.5?.92:.62);vec3 t=dist<10.5?texture2D(terr,q).rgb:vec3(.4);float fd=1.-smoothstep(3.5,10.,dist),lt=smoothstep(.30,.55,a.r);float cw=own>1.5?1.:.55;vec3 k=mix(vec3(1.),vec3(.20+1.95*t.r),cw)*mix(vec3(.90,.97,1.06),vec3(1.14,.98,.84),t.g);k=mix(vec3(1.02),k,fd*mix(1.,.45,lt));a*=k;if(own>1.5){float g_=dot(a,vec3(.3,.6,.1)),s1=texture2D(terr,vW.xz/.31).r,s2=texture2D(terr,vW.zx/.47+.3).b;a=mix(vec3(g_),a,mix(.25,.55,lt))*mix(vec3(.96,1.10,1.34),vec3(1.0,.96,1.12),lt)*mix(1.,.80,lt);float ch_=smoothstep(.50,.72,s1)*(.55+.9*s2)*(1.-smoothstep(2.5,8.,dist));a=a*mix(1.,.86,ch_*0.+fd*(1.-lt))+vec3(.11,.115,.108)*ch_*(1.-.55*lt);}c=a*L*col;
 if(refl>.5){float F=.055+.945*pow(1.-nv,4.4);vec3 R=vec3(0.);
  if(own<8.){vec4 h_=mVP*vec4(vW,1.);vec2 s=h_.xy/h_.w*.5+.5;s+=(t.rb-.4)*vec2(.0016,.0030)*fd;float sp=mix(.034,.040,nv),w=0.;for(int i=0;i<3;i++){float f=float(i)-1.,g=1.-.45*f*f;R+=g*min(textureLod(mir,vec2(s.x,s.y+f*sp*.8),1.1+abs(f)*1.0+.5*smoothstep(8.,24.,dist)).rgb,vec3(mix(10.,.42,smoothstep(9.,20.,dist))));w+=g;}R/=w;{float rl=dot(R,vec3(.3,.6,.1)),rs=smoothstep(.45,.95,(R.r-R.b)/(R.r+1e-3));R=mix(R,rl*vec3(1.42,.98,.46),.8*rs);}}
  c=mix(c,R,clamp(F*(.86+.3*t.r),0.,1.));}
#endif
#if defined(METAL)||defined(RELIEF)
 if(own>4.&&vW.y>6.){float zi=6.+6.4*clamp(floor((vW.z-6.)/6.4+.5),0.,5.),dz=vW.z-zi;vec3 La=vec3(1.,.86,.60)*(.25+1.05*exp(-dz*dz*.42-vW.x*vW.x*.5)+.20*exp(-dz*dz*.05));L=mix(L,La*(.55+.45*clamp(dot(L,vec3(.33))*2.,0.,1.)),.82);}
 vec3 b=col;if(own>4.)b=mix(mix(vec3(.510,.345,.185),vec3(.40,.335,.250),smoothstep(.25,.75,fract(abs(vW.x)*.78+.3))),b,smoothstep(.7,1.6,abs(vW.x)));float cav=1.,hole=0.;
 #ifdef RELIEF
 vec4 s=texture2D(map,vU);vec3 n=vec3((s.rg*2.-1.)*own,0.);n.z=sqrt(max(.05,1.-dot(n.xy,n.xy)));vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 Tn=normalize(cross(dy,N)*ux.x+cross(N,dx)*uy.x),Bn=normalize(cross(dy,N)*ux.y+cross(N,dx)*uy.y);float sg=dot(cross(dx,dy),N)<0.?-1.:1.;N=normalize(Tn*n.x*sg+Bn*n.y*sg+N*n.z);hole=smoothstep(.16,.07,s.b);cav=.28+.86*smoothstep(.10,.85,s.b);
 #if defined(FIG)||defined(PAT)
 N=normalize(cross(dx,dy));if(dot(N,V)<0.)N=-N;hole=0.;cav=1.;                 // the real panels: light and shade as photographed
 #endif
 #endif
 vec3 lp=vW.y>-.1&&abs(vW.x)<3.2?vec3(0.,vW.y>3.?5.2:3.6,vW.z+.6):vW.y>-.1?vec3(vW.x+.4,3.4,18.8):vec3(vW.x+.5,BY+2.7,-6.6);
 #ifdef PAT
 lp=vW.x<-3.1&&vW.x>-6.?vec3(vW.x+.3,2.7,vW.z+.7):vW.x>3.?vec3(vW.x,.10,mix(vW.z,18.8,.14)):vec3(vW.x*.86,.10,vW.z);
 #endif
 vec3 ld=normalize(lp-vW);
 if(vW.y>4.6)b=mix(vec3(dot(b,vec3(.33,.5,.17))),b,own>4.?.78:.45);
 #if defined(FIG)||defined(PAT)
 {float v=s.r,m=s.g;vec3 g_=mix(mix(vec3(.030,.018,.008),vec3(.31,.170,.045),smoothstep(.0,.42,v)),mix(vec3(.66,.405,.110),vec3(1.05,.77,.33),smoothstep(.62,1.,v)),smoothstep(.26,.74,v));g_*=mix(.05,1.,m);
 float sh_=pow(clamp(1.-abs(dot(reflect(-V,N),vec3(0.,1.,0.))-.12)*1.3,0.,1.),2.);c=g_*L*own2_*(.92+.75*sh_*v*v*m);c+=vec3(1.,.86,.58)*L*pow(v,5.)*m*.5*(.4+sh_);}
 #else
 vec3 h=normalize(ld+V);float nl=clamp(dot(N,ld),0.,1.);c=b*L*(.26+.74*nl)*own2_*cav;
 if(refl>.5){vec3 r=reflect(-V,N);vec3 R=rough>.49||dist>14.?L*.62*(.55+.45*clamp(r.y*.5+.5+.25*N.x,0.,1.)):box(r,2.+rough*6.);
 c+=b*cav*(R*(.62+.38*fr)*mir2_+L*pow(clamp(dot(N,h),0.,1.),mix(60.,9.,rough))*1.7);}
 #endif
 #ifndef RELIEF
 if(own>4.&&vW.y>6.&&vW.z>5.){float ax=abs(vW.x),bm=1.-smoothstep(.225,.245,abs(mod(vW.z-9.2+3.2,6.4)-3.2));float br=.5+.5*sin(vW.x*140.+2.2*sin(vW.z*.8+vW.x*19.)),bl=.5+.5*sin(vW.z*1.9+vW.x*3.1+1.4*sin(vW.z*.63+vW.x*7.));vec3 r=reflect(-V,normalize(N+vec3((br-.5)*.012+(bl-.5)*.04,0.,(bl-.5)*.04)));vec3 hl=vec3(0.);if(r.y<-.02){vec2 ph=vW.xz+r.xz*min((vW.y-4.6)/-r.y,30.);float zl=6.+6.4*clamp(floor((ph.y-6.)/6.4+.5),0.,5.);ph.y-=zl;ph*=vec2(1.,.55);hl=vec3(1.5,1.32,1.02)*exp(-dot(ph,ph)*1.1);}
  vec3 pn=c*vec3(.60,.575,.56)*(.86+.20*bl)*(1.+.07*(br-.5)*(1.-smoothstep(3.,7.,dist)))+hl*vec3(.46,.41,.33)*(.6+.8*fr);
  vec3 bn=pow(max(c,0.),vec3(1.15))*vec3(.25,.195,.15)*(.7+.6*bl)*mix(1.,1.5,smoothstep(2.1,2.75,ax))+hl*vec3(.30,.23,.14);
  c=mix(pn,bn,bm);}
 #endif
 #ifdef RELIEF
 if(vW.y>6.2&&abs(vW.x)<3.&&own<1.05){                 // the ceiling's edge: gold leaf worked in relief, every ridge drawn by the lamps
  vec3 q=vec3(-vW.x*.9,-1.2,2.4-abs(mod(vW.z-6.,6.4)-3.2)*.6),l1=normalize(q),l2=normalize(vec3(q.xy,-q.z)),r=reflect(-V,N);float A=max(dot(N,l1),0.),B2=max(dot(N,l2),0.),k1=pow(max(dot(r,l1),0.),9.)+pow(max(dot(r,l2),0.),9.);float sf_=step(vN.y,-.5);vec3 Lm=max(L,vec3(.085,.075,.055)*(1.+sf_));
  c=vec3(.33,.245,.140)*Lm*(mix(.08,.26,sf_)+.75*A+.75*B2)*mix(mix(.07,.12,sf_),1.45,smoothstep(.10,.80,s.b))*mix(1.,1.7,sf_)+vec3(1.,.88,.66)*Lm*k1*5.2*smoothstep(.30,.80,s.b);}
 #endif
 if(vW.y>-.1&&vW.y<3.4&&abs(vW.x)<3.1&&(vW.z>40.6&&vW.z<46.||vW.z<.9&&vW.z>-5.6)){float d_=.5+.5*dot(normalize(vec3(N.x,.3,N.z)),normalize(vec3(.4,.35,vW.z>20.?-.8:.8)));c=mix(c,dot(c,vec3(.33))*vec3(1.62,1.00,.36),.40)*(1.15+.65*d_)+vec3(.034,.024,.0105)*(.2+1.1*d_*d_);}
 if(vW.y>5.7&&vW.z>5.){float zi=9.2+6.4*clamp(floor((vW.z-9.2)/6.4+.5),0.,4.);vec3 g_=vec3(abs(vW.x)-2.55,(vW.y-6.1)*.8,vW.z-zi);c+=vec3(1.,.45,.10)*.82*(exp(-dot(g_,g_)*3.4)*.95+exp(-dot(g_,g_)*1.0)*.15)*(.35+.65*cav)*(own>4.?.42:1.)*(.6+.8*dot(b,vec3(.5)));}
 c*=1.-hole;
 #ifdef RELIEF
 if(tex>.5&&hole>.5)discard;
 #endif
#endif
#ifdef PAINT
 float g0=floor(vC.a+.5),mt=floor(g0/32.),g=(g0-mt*32.)/31.;vec3 a=vC.rgb;vec3 l=L;if(vW.y<-1.3&&vW.z<-8.32&&vW.x>-8.2&&vW.x<1.6)l=max(l*vec3(1.9,2.2,2.7),vec3(.34,.42,.56));if(vW.y>-.1&&vW.x<-2.95&&vW.x>-5.2&&vW.z>6.2&&vW.z<9.6)l=max(l*vec3(2.6,3.1,4.2),vec3(.55,.72,1.05));
 if(mt>.5&&dist<14.){vec3 an=abs(N);bool up=an.y>.7,sx=an.x>an.z;vec2 q=up?vW.xz:sx?vW.zy:vW.xy;float H=0.,fd=1.-smoothstep(6.,14.,dist);
  if(mt<2.5){vec2 w=mt<1.5?(up?vW.xz:vec2(sx?vW.z:vW.x,vW.y)):(up?vW.zx:vec2(vW.y,sx?vW.z:vW.x));float t=texture2D(map,w*vec2(2.0,.62)).r,b=texture2D(map,q*1.7+.3).b;vec3 a1=a*mix(vec3(.58,.50,.44),vec3(1.24,1.24,1.20),smoothstep(.20,.90,t))*(.80+.40*b);a=mix(a,a1,fd);g*=.75+.5*b;H=t*.0004;}
  else if(mt<3.5){q=vec2(dot(vW,vec3(.82,.12,.57)),dot(vW,vec3(-.22,.88,.41)));float t=texture2D(map,q*9.1).g,b=texture2D(map,q*1.9+.7).b;a=mix(a,a*(.84+.24*t)*(.80+.45*b),fd);g*=.80+.36*b;H=t*.00035+b*.0022;if(refl>.5){vec3 hr=reflect(-V,N);l+=0.*hr;a+=vec3(.055,.056,.058)*smoothstep(.35,.95,hr.y)*(.6+.8*b)+vec3(.22,.225,.23)*smoothstep(.80,.97,hr.y)*(.45+.8*b*b);}}
  else if(mt<4.5){float t=texture2D(map,vec2(dot(vW.xz,vec2(1.7,1.3)),vW.y*.22)).r,w=texture2D(map,q*23.).b;if(up)t=texture2D(map,vec2(vW.x*1.6+vW.z*.5,vW.z*.4)).r;a*=mix(1.,(.62+.72*t)*(.86+.28*w),fd);H=t*.004;g=0.;}
  else if(mt<5.5){float b=texture2D(map,q*.83).b,s=texture2D(map,q*5.1+.4).b;a=mix(a,a*(.76+.44*b)*mix(vec3(1.03,1.,.95),vec3(1.),b),fd)*(.94+.12*s);}
  else if(mt<6.5){q=vec2(dot(vW,vec3(.82,.12,.57)),dot(vW,vec3(-.22,.88,.41)));float b=texture2D(map,q*1.3).b,s=texture2D(map,q*7.+.2).b;float r=smoothstep(.50,1.,b*.70+s*.42);a=mix(a*(.80+.34*s),mix(a*.78,vec3(.17,.12,.075),.42),r*fd*.6);g=g*(.70+.5*b);H=s*.0004;if(refl>.5&&vW.y<-1.3&&vW.z<-9.&&vW.x<7.2){vec3 hr=reflect(-V,N);a+=(a*1.6+vec3(.035,.032,.026))*(smoothstep(.0,.9,hr.y)*.55+smoothstep(.72,.97,hr.y)*1.5)*(.35+.9*b*s)*g;}}
  else{q=vec2(dot(vW,vec3(.82,.12,.57)),dot(vW,vec3(-.22,.88,.41)));float b=texture2D(map,q*3.1).b,s=texture2D(map,q*9.7+.6).b;H=b*.018+s*.004;a*=.80+.36*s;}
  if(lin<.5&&H>0.){vec3 dx=dFdx(vW),dy=dFdy(vW),r1=cross(dy,N),r2=cross(N,dx);float dt=dot(dx,r1);vec3 gr=sign(dt)*(dFdx(H)*r1+dFdy(H)*r2);N=normalize(mix(N,normalize(abs(dt)*N-gr*fd),.85));l*=.62+.38*clamp(dot(N,vec3(.15,.85,.35))*.6+.62,0.,1.25)/.85;}
  nv=clamp(dot(N,V),0.,1.);fr=pow(1.-nv,5.);}
 c=a*l;if(refl>.5&&g>.12){float F=(.04+.96*fr)*g;vec3 r=reflect(-V,N);c=c*(1.-F*.5)+(box(r,(1.-g)*7.+.6)*.8+l*pow(clamp(dot(N,normalize(V+vec3(.1,.9,.3))),0.,1.),20.+g*180.)*(1.2+5.*g))*F;}
#endif
#ifdef EMIS
 c=vC.rgb*vC.a/16.*(.62+.38*nv);if(vW.y>5.5&&vW.y<6.5&&abs(vW.x)>2.2&&abs(vW.x)<2.9){float ti=fract((vW.y-5.62)/.118),li=smoothstep(.40,.52,ti)*smoothstep(1.,.93,ti);c=mix(vec3(.17,.085,.022)*(.45+.9*nv*nv),c*vec3(.66,.31,.065)*(.60+.55*smoothstep(5.65,6.2,vW.y)),li);}if(vW.y>3.2&&abs(vW.x)<.5&&lin<.5)c*=mix(.30,.92,smoothstep(.10,.80,nv))*mix(vec3(1.,.86,.66),vec3(1.),smoothstep(.1,.6,nv));c=mix(c,vec3(dot(c,vec3(.33)))*1.1,smoothstep(.35,1.,nv)*own);if(vW.y<-1.3){float mx=max(c.r,max(c.g,c.b)),sa=(mx-min(c.r,min(c.g,c.b)))/(mx+1e-4),h_=smoothstep(.35,.7,sa);float rd=step(c.g,c.r);c=mix(c,c*mix(2.4,1.9,rd)+mix(vec3(.45,.5,.35),vec3(.5,.20,.07),rd)*mx*smoothstep(.6,1.,nv),h_);if(vW.x>9.2&&vW.x<11.5&&vW.z>-8.9)c*=mix(mix(vec3(.34,.62,1.15),vec3(1.),smoothstep(.25,.85,nv)),vec3(1.),h_);}
#endif
#ifdef SIGN
 vec4 s=texture2D(map,vU);if(tex>.5&&s.a<.5)discard;vec3 a=L3(s.rgb);c=a*L+a*col;
 if(tex>.5){float y=vW.y-BY;c=a*(L*.55+vec3(1.,.92,.78)*mix(.10,.75,smoothstep(1.25,2.2,y)));}
 #ifdef CASE
 {float e_=abs(N.x)>.5?1.:.62,v_=smoothstep(.9,3.0,vW.y);c=mix(vec3(.60,.76,.92),vec3(1.05,1.10,1.12),v_)*(.90+.80*v_*v_)*e_;}
 #endif
#endif
#ifdef GLASS
 if(own>.5){vec3 t=texture2D(map,vec2((vW.x+vW.z)*1.3,vW.y*.55)).rgb;float k_=texture2D(map,vec2((vW.x-vW.z)*3.7,vW.y*1.1)).b;N=normalize(N+vec3(t.b-.5,(k_-.5)*.5,.5-t.b)*1.0);float F=.05+.95*pow(1.-clamp(abs(dot(N,V)),0.,1.),4.);c=(refl>.5?box(reflect(-V,N),1.6):vec3(.3))*F*1.1+vec3(.78,.86,.92)*.075*smoothstep(.45,.85,t.b*.6+k_*.4);al=.07+F*.45;}else if(tex>.5){vec4 s=texture2D(map,vU);al=s.a;c=L3(s.rgb)*(L+vec3(.62,.60,.55))*al;}else{float F=.045+.955*fr;vec3 r=reflect(-V,N);c=refl>.5?(box(r,.6)+lamps(vW,r,.004))*F:vec3(0.);al=F*.8;if(vW.x>2.70&&vW.x<3.92&&vW.z>16.9&&vW.z<20.7&&vW.y>-.1){float fr_=smoothstep(1.70,1.68,vW.y)*.90,gl=.72+.28*sin(vW.y*1.7+vW.z*2.1);c=c+mix(vec3(.80,.78,.70),vec3(.95,.72,.42),smoothstep(.6,.3,vW.y))*.50*gl*fr_;al=max(al,fr_);}}
#endif
#ifdef STREET
 vec3 t_=L3(texture2D(map,vU).rgb);c=(t_*2.5+pow(t_,vec3(.7))*.34)*vec3(.94,1.,1.10);
#endif
#ifndef STREET
#ifndef EMIS
 if(vW.y>-.1&&(vW.z<-6.6||vW.x>17.7)){c*=1.75;if(vW.z<-11.21||vW.x>21.92)c*=1.6;else if(vW.y<.03)c=mix(vec3(dot(c,vec3(.35,.5,.15))),c,.42)*.74;}     // daylight, under the open sky
#endif
#endif
 if(lin<.5){vec2 q=gl_FragCoord.xy/res-.5;c=film(c*ex*(1.-.26*dot(q,q)));c=pow(c,vec3(.4545));if(vW.y>-.1||vW.z>3.9&&vW.x<-2.9){float g_=dot(c,vec3(.3,.6,.1)),k0=.96;
#ifdef STONE
 k0=.82;
#endif
 c=mix(vec3(g_),c,mix(k0,.98,smoothstep(.0,.35,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b))-.28)));c=mix(c,c*c*(3.-2.*c),.42)*mix(.93,1.,smoothstep(.6,.95,g_));}
 else if(vW.y>=-1.3&&vW.x<-4.5&&vW.z>-8.3&&vW.y<-.5)c=mix(c,c*c*vec3(.92,.80,.56),.75);

#ifndef EMIS
 else if(vW.y<-1.3){float hl=smoothstep(-8.36,-8.26,vW.z),g_=dot(c,vec3(.3,.6,.1));                 // the arcade in amber lamplight, the shops behind the glass in cool tube light, as photographed
 vec3 w_=c*mix(vec3(1.07,.91,.62),vec3(1.06,.96,.76),smoothstep(.55,1.,g_));w_=mix(w_,w_*w_*(3.-2.*w_),.45)*.97;vec3 k_=mix(vec3(g_),c,.90)*vec3(.95,.985,1.02);k_*=1.16*mix(vW.x>3.2?1.02:.80,1.,smoothstep(.90,1.,g_));k_=mix(k_,k_*k_*(3.-2.*k_),.42)*mix(.95,1.03,smoothstep(.62,.95,g_));float ws=(1.-smoothstep(6.55,7.3,vW.x))*step(3.,vW.x)*smoothstep(8.9,9.5,-vW.z)*step(-13.,vW.z);vec3 kc=min(k_,vec3(1.));k_=mix(k_,mix(kc,kc*kc,.30)*vec3(1.,.96,.88),ws);c=mix(k_,w_,hl);}   // ws: the workshop under its old tubes, dimmer and yellower
#endif

 c+=(h1(gl_FragCoord.xy)-.5)*.006;}gl_FragColor=vec4(c,al);}`;
// a little light spreading in the air round each lamp
const HV=`attribute vec4 p;attribute vec3 c;varying vec2 u;varying vec3 k;void main(){u=position.xy;k=c;vec4 v=viewMatrix*vec4(p.xyz,1.);v.xyz*=1.-min(.45,p.w*.5)/max(length(v.xyz),.6);v.xy+=position.xy*p.w;gl_Position=projectionMatrix*v;}`,HF=`precision highp float;varying vec2 u;varying vec3 k;void main(){float r=length(u);if(r>1.)discard;float a=1.-r;gl_FragColor=vec4(k*a*a*a,1.);}`;
// kind, sheet, and how it takes the light
const M={marble:{s:'STONE',m:'marble',c:0xfaf6f0,own:3,f0:.085,rough:.09},rosso:{s:'STONE',m:'rosso',c:0xffd8bc,own:.3,f0:.07,rough:.12},dado:{s:'STONE',m:'dado',c:0xe0bd92,f0:.05,rough:.10},black:{s:'STONE',c:0x15161a,c2:0x3c4440,own:2,f0:.05,rough:.10},blackm:{s:'STONE',m:'marble',tex:2,c:0x1c2826,c2:0x0c0f10,f0:.05,rough:.08},plaster:{s:'STONE',c:0xe2dccd},step:{s:'STONE',c:0x8a7e70,own:1,f0:.03,rough:.5},tilew:{s:'STONE',m:'tile',c:0xf0eee0,f0:.05,rough:.25},tiler:{s:'STONE',m:'tile',c:0x9a5638,f0:.04,rough:.4},tilec:{s:'STONE',m:'tile',c:0xf6f6f2},tileg:{s:'STONE',m:'tile',c:0xe2e0d8,f0:.04,rough:.35},tileb:{s:'STONE',m:'tile',c:0x62666c,f0:.04,rough:.4},mat:{s:'STONE',c:0x54392c,own:1},
 floorl:{s:'FLOOR',m:'fl_l',own:0,lv:0},floorp:{s:'FLOOR',m:'fl_p',own:1,lv:0},floora:{s:'FLOOR',m:'fl_a',own:2,lv:1},floorh:{s:'FLOOR',m:'fl_h',own:3,lv:1},
 bronze:{s:'METAL',c:0xb8934f,rough:.42},iron:{s:'METAL',c:0x2c2620,rough:.35},gilt:{s:'METAL',c:0xb09c78,rough:.6},gilt2:{s:'METAL',c:0xb8985c,rough:.5,d:.95,g:.8},gold:{s:'METAL',own:5,c:0xa39478,rough:.7,d:1.22,g:.55},mirror:{s:'METAL',c:0xf0f0f0,rough:-.3,d:0,g:1.5},
 brz:{s:'RELIEF',m:'bronze',atl:1,c:0xae9268,rough:.45,own:1},brzg:{s:'RELIEF',m:'bronze',atl:1,c:0xb29263,rough:.28,own:1.1},grl:{s:'RELIEF',m:'grille',atl:1,c:0xb29263,rough:.27,own:1.05,def:'PAT'},fig:{s:'RELIEF',m:'figs',atl:1,c:0xb29263,rough:.33,own:1.,def:'FIG'},brzd:{s:'RELIEF',m:'bronze',atl:1,c:0x5e4526,rough:.5,own:1,d:.8,g:.5},brzs:{s:'RELIEF',m:'bronze',atl:1,c:0x9a7434,rough:.4,own:1,tex:1,two:1},
 paint:{s:'PAINT',cod:1,m:'mats'},emis:{s:'EMIS',cod:1,own:.12},sign:{s:'SIGN',m:'signs',atl:1,e:0},signe:{s:'SIGN',m:'signs',atl:1,e:1.5},signb:{s:'SIGN',m:'signs',atl:1,e:.35,two:1},sign2:{s:'SIGN',m:'signs',atl:1,tex:1,two:1},case:{s:'SIGN',m:'signs',atl:1,def:'CASE'},glass:{s:'GLASS',m:'signs',atl:1,tex:1,tr:1,two:1},glaze:{s:'GLASS',atl:1,tr:1,two:1},film:{s:'GLASS',m:'mats',atl:1,tr:1,two:1,own:1},street:{s:'STREET',m:'view',atl:1},pave:{s:'STONE',c:0x9b9993,own:1,f0:.03,rough:.6}};
const B=-4.2,DX=-2.9,NR={film:1,glaze:1,glass:1,bronze:1,iron:1,brz:1,brzs:1,brzd:1,brzg:1,grl:1,fig:1,mat:1,step:1,sign:1,dado:1};
export async function open(cv,o,say){const A=o.base,q=o.v||'';const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.autoClear=true;const say2=x=>say&&say(x);
 const gf={c:2305,i:false,f:0};{const gl=R.getContext(),o_=gl.frontFace.bind(gl);gl.frontFace=m=>{gf.c=m;o_(gf.i?m^1:m)};gf.f=i=>{gf.i=i;gl.frontFace(gf.c)}}
 let got_=0;const step_=()=>say2({k:'p',v:.45*++got_/18});const pull=async u=>{for(let i=0;;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status+' '+u);const b=await r.arrayBuffer();clearTimeout(t);step_();return b}catch(e){clearTimeout(t);if(i>1)throw e}}};
 // the grille by the stair comes out of a locked file: opened with the city's key, laid into its place on the sheet
 const stairs=async(i,bmp)=>{try{if(!/^[0-9a-f]{64}$/.test(o.key||'')||!self.OffscreenCanvas)return i;const ky=await crypto.subtle.importKey('raw',new Uint8Array(o.key.match(/../g).map(v=>parseInt(v,16))),'AES-GCM',false,['decrypt']),r=await fetch(A+'sky-gs.bin'+q);if(!r.ok)return i;const b=await r.arrayBuffer(),s=await bmp(new Blob([await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b,0,12)},ky,new Uint8Array(b,12))],{type:'image/webp'})),c=new OffscreenCanvas(i.width,i.height),x=c.getContext('2d',{alpha:false});x.drawImage(i,0,0);x.drawImage(s,2592,i.height-s.height);i.close?.();s.close?.();return c.transferToImageBitmap()}catch(e){return i}};
 const tex=async(n,rep)=>{const b=new Blob([await pull(A+'chanin-'+n+'.webp'+q)],{type:'image/webp'}),bmp=b=>createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b));let i=await bmp(b);if(n==='grille')i=await stairs(i,bmp);const t=new T.Texture(i);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(n==='terr'?1:n.startsWith('fl')||n==='signs'?6:2,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;t.onUpdate=()=>{t.onUpdate=null;i.close?.()};return t};
 const NM=['marble','rosso','dado','terr','tile','fl_l','fl_a','fl_p','fl_h','mats','bronze','grille','figs','signs','view'];
 const[buf,lm,lm1,...tx]=await Promise.all([pull(A+'chanin-hall.bin'+q).then(async b=>{const u=new Uint8Array(b);return u[0]===31&&u[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}),tex('lm0'),tex('lm1'),...NM.map((n,i)=>tex(n,i<10))]);const TX={};NM.forEach((n,i)=>TX[n]=tx[i]);for(const t of[lm,lm1]){t.generateMipmaps=false;t.minFilter=T.LinearFilter}
 const U8=new Uint8Array(buf),n=new Uint32Array(buf.slice(0,4))[0],H=JSON.parse(new TextDecoder().decode(U8.subarray(4,4+n)));let off=4+n;
 const AX=-8.23,AZ=-2.05,MB=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(AX,0,AZ),MI=MB.clone().invert(),wb=(x,z)=>[z+AX,AZ-x],bw=(x,z)=>[AZ-z,x-AX];   // the lower level keeps its own numbers; it stands a quarter turn round, across the foot of the stair
 const S=new T.Scene();S.background=new T.Color(0x060403);const cam=new T.PerspectiveCamera(70,1,.05,70),mir=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),cubes=[0,1].map(()=>new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}));
 const sh={plo:{value:new T.Vector3(...H.lo)},psp:{value:new T.Vector3(...H.sp)},KV:{value:H.kv},lin:{value:0},mir:{value:lm},res:{value:new T.Vector2()},ex:{value:1},terr:{value:TX.terr},dl:{value:H.dl},ch:{value:H.ch},bm:{value:H.bm}},refl=[{value:0},{value:0}];
 const EN=[{eC:new T.Vector3(0,3.2,19.5),eA:new T.Vector3(-2.9,0,-5.4),eB:new T.Vector3(2.9,7,45.6)},{eC:new T.Vector3(5.2+DX,B+1.7,-6.6),eA:new T.Vector3(-7.6+DX,B,-9.2),eB:new T.Vector3(18+DX,B+3.3,-2.7)}].map(e=>({eC:{value:e.eC},eA:{value:e.eA},eB:{value:e.eB},env:{value:null},cam:{value:new T.Vector3()},mVP:{value:new T.Matrix4()}})),eye=v=>{EN[0].cam.value.copy(v);EN[1].cam.value.copy(v).applyMatrix4(MI)};
 const cells={},ms=[],geos=[];
 const mat=(k,lv)=>{const d=M[k],df={[d.s]:1,NDL:H.dl.length/3};H.dn.forEach((v,i)=>df['DN'+i]=v);if(d.atl)df.ATL=1;if(d.cod)df.COD=1;if(d.def)df[d.def]=1;if(d.s==='METAL'||d.s==='RELIEF'){df.own2_=(d.d??1).toFixed(2);df.mir2_=(d.g??1).toFixed(2)}
  const m=new T.ShaderMaterial({defines:df,vertexShader:VS,fragmentShader:FS,side:d.two?T.DoubleSide:T.FrontSide,transparent:!!d.tr,depthWrite:!d.tr,blending:d.tr?T.CustomBlending:T.NormalBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...sh,...EN[lv],lmap:{value:lv?lm1:lm},K:{value:H.k[lv]},refl:d.s==='FLOOR'?refl[lv]:refl[0].all??=({value:0}),map:{value:TX[d.m]||TX.marble},col:{value:d.s==='SIGN'?new T.Color(d.e||0,d.e||0,d.e||0):new T.Color().setHex(d.c??0xffffff,T.SRGBColorSpace)},col2:{value:new T.Color().setHex(d.c2??0xffffff,T.SRGBColorSpace)},tex:{value:d.tex??(d.m?1:0)},own:{value:d.own??0},f0:{value:d.f0||0},rough:{value:d.rough??.4}}});if(d.s==='RELIEF'||d.s==='SIGN'||d.s==='GLASS')m.uniforms.tex.value=d.tex||0;m.userData={k,s:m.side,fl:d.s==='FLOOR'};ms.push(m);return m};
 for(const c of'LSB'){const h=H.c[c],nv=h.nv,a=new Uint16Array(nv*8);for(let i=0;i<8;i++){let p=0;const lo=U8.subarray(off,off+nv),hi=U8.subarray(off+nv,off+2*nv);off+=2*nv;for(let j=0;j<nv;j++){p=(p+lo[j]+(hi[j]<<8))&65535;a[j*8+i]=p}}
  const nt=h.nt,b0=U8.subarray(off,off+nt),b1=U8.subarray(off+nt,off+2*nt),b2=U8.subarray(off+2*nt,off+3*nt);off+=3*nt;const ix=nv<65536?new Uint16Array(nt):new Uint32Array(nt);let p=0;for(let j=0;j<nt;j++){const z=b0[j]|b1[j]<<8|b2[j]<<16;p+=(z>>>1)^-(z&1);ix[j]=p}
  const G=new T.BufferGeometry(),ib=new T.InterleavedBuffer(a,8);G.setAttribute('q0',new T.InterleavedBufferAttribute(ib,4,0,false));G.setAttribute('q1',new T.InterleavedBufferAttribute(ib,4,4,false));G.setAttribute('position',G.attributes.q0);G.setIndex(new T.BufferAttribute(ix,1));const lv=c==='B'?1:0,by={},e=new T.Group();G.boundingSphere=new T.Sphere(new T.Vector3(),1e4);h.p.forEach(([b,gs])=>{const g=new T.BufferGeometry();for(const k in G.attributes)g.setAttribute(k,G.attributes[k]);g.setIndex(G.index);g.boundingSphere=new T.Sphere(new T.Vector3(b[0],b[1],b[2]),b[3]);const mm=gs.map(([k,s,l],i)=>{g.addGroup(s,l,i);return by[k]??=mat(k,lv)});const me=new T.Mesh(g,mm);me.userData.i=b[4];e.add(me);geos.push(g)});S.add(e);cells[c]=e;geos.push(G)}
 const RA=ms.find(m=>!m.userData.fl).uniforms.refl;
 const HL=[];for(let i=0;i<6;i++){const z=6+6.4*i;HL.push([0,5.1,z,1.25,.30,.27,.21],[0,4.2,z,.9,.22,.20,.16]);if(i<5)for(const x of[-2.6,2.6])HL.push([x,5.97,9.2+6.4*i,.62,.34,.17,.05])}for(const g of[1.35,6.785,11.935,16.3])for(let j=0;j<4;j++)HL.push([DX+g+(j-1.5)*.46,B+2.74,-6.6,.42,.26,.20,.11]);for(const x of[-5.55,-4.75,-3.95,-3.15])HL.push([DX+x,B+2.46,-7.05,.42,.26,.20,.11]);for(const x of[12.88,13.63])HL.push([DX+x,B+1.66,-8.5,.52,.10,.15,.19],[DX+x,B+1.76,-8.5,.30,.34,.05,.03]);
 for(const h of HL)if(h[1]<-.5)[h[0],h[2]]=wb(h[0],h[2]);
 const hg=new T.InstancedBufferGeometry();{const q=new T.PlaneGeometry(2,2);hg.setIndex(q.index);hg.setAttribute('position',q.attributes.position)}hg.instanceCount=HL.length;hg.setAttribute('p',new T.InstancedBufferAttribute(new Float32Array(HL.flatMap(h=>h.slice(0,4))),4));hg.setAttribute('c',new T.InstancedBufferAttribute(new Float32Array(HL.flatMap(h=>h.slice(4))),3));const hm=new T.ShaderMaterial({vertexShader:HV,fragmentShader:HF,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),halo=new T.Mesh(hg,hm);halo.frustumCulled=false;halo.renderOrder=9;halo.visible=false;S.add(halo);
 // every shader is built before the first picture, three at a time, so that the page can say how far it has come
 {const seen=new Set(),Q=[];S.traverse(o=>{if(o.isMesh)for(const m of[].concat(o.material))if(!seen.has(m)){seen.add(m);Q.push([o,m])}});const all=Q.length;let done=0;const okp=m=>{const p=R.properties.get(m).currentProgram;return !p||p.isReady()};
  const lane=async()=>{for(let j;j=Q.shift();){const[o,m]=j;let k;if(o.isInstancedMesh)k=o;else{k=new T.Mesh(o.geometry,m)}try{R.compile(k,cam,S)}catch(e){}for(let i=0;i<3000&&!okp(m);i++)await new Promise(f=>setTimeout(f,12));done++;say2({k:'p',v:.45+.47*done/all});await new Promise(f=>setTimeout(f,0))}};await Promise.all([lane(),lane(),lane()])}
 for(const i of[0,1]){const cc=new T.CubeCamera(.05,70,cubes[i]);cc.position.copy(EN[i].eC.value);if(i){cc.position.applyMatrix4(MB);cc.rotation.y=Math.PI/2}cc.updateMatrixWorld(true);eye(cc.position);cells.L.visible=!i;cells.B.visible=!!i;for(const m of ms)if(m.userData.k==='emis'||m.userData.k==='brzs')m.visible=!!i;EN[0].env.value=EN[1].env.value=cubes[1-i].texture;cc.update(R,S)}EN[0].env.value=cubes[0].texture;EN[1].env.value=cubes[1].texture;RA.value=1;for(const m of ms)m.visible=true;
 const AT={42:[1.05,.95,-.60,.0],stair:[-1.6,5.1,-1.571,0],foot:[DX-4.3,-3.3,3.1416,0,null,0,0,1],shoes:[DX+8.6,-6.2,3.6,-.02,null,0,0,1],eunice:[DX-4.5,-5.6,3.1416,-.02,null,0,0,1],subway:[DX+15.5,-6.6,1.571,0,null,0,0,1]},P={x:0,z:0,y:0,h:1.65,yaw:0,pit:0,vx:0,vz:0,ty:0,tp:0,lv:0};
 cells.B.applyMatrix4(MB);cells.B.updateMatrixWorld(true);
 const X0=-4,X1=-10.72,XM=-10.95,ST=(x,z)=>x>XM&&x<-3.35&&z<6.25&&z>3.95,fy=()=>!ST(P.x,P.z)?P.lv?B:0:P.x>X0?0:Math.max(B,(X0-P.x)/(X0-X1)*B);
 // places below are given in that level's own numbers
 const put=a=>{[P.x,P.z,P.yaw,P.pit]=a;P.eye=a[4]??null;P.lv=a[7]?1:0;if(P.lv){[P.x,P.z]=wb(P.x,P.z);P.yaw+=Math.PI/2}P.y=fy();P.ty=P.yaw;P.tp=P.pit;P.rol=a[5]||0;P.sh=a[6]||0;P.vx=P.vz=0};put(o.at&&o.at.length?o.at:AT[42]);
 let was='',idle=0,jx=0,jy=0,beat=0,W=0,HH=0,live=true,l=0,qk=o.q||1,slow=0,cnt=0,near=null;
 const size=(w,h)=>{W=w;HH=h;const x=Math.max(2,Math.round(w*qk)),y=Math.max(2,Math.round(h*qk));R.setSize(x,y,false);cam.aspect=w/h;cam.fov=o.fov||(w<h?74:60);cam.updateProjectionMatrix();mir.setSize(Math.max(64,x*.42|0),Math.max(64,y*.42|0));sh.res.value.set(x,y);};size(o.w,o.h);
 const RD=.25,push=()=>{const st=ST(P.x,P.z);for(let k=0;k<3;k++)for(const[a,b,c,d,f]of H.col){if(f===2?!(st||P.x<-2.6&&!P.lv||P.lv&&P.x>-12):f!==P.lv||st)continue;const ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((P.x-a)*ex+(P.z-b)*ez)/(ex*ex+ez*ez+1e-9))),dx=P.x-a-ex*t,dz=P.z-b-ez*t,r=Math.hypot(dx,dz);if(r<RD&&r>1e-5){P.x+=dx/r*(RD-r);P.z+=dz/r*(RD-r)}}};
 const m2=new T.PerspectiveCamera();
 // the turning doors keep the walker between two leaves
 const RV=H.rv||[],TA=RV.map(()=>0),turn=(m,i)=>{const v=RV[i],dx=P.x-v[0],dz=P.z-v[1],d=Math.hypot(dx,dz);if(!P.lv&&d<v[2]+.28&&d>.05){const w=Math.atan2(dz,dx),a0=v[3]+Math.PI/4;let e=w-a0-TA[i];e-=Math.round(e/(Math.PI/2))*Math.PI/2;TA[i]+=e*Math.min(1,Math.max(0,(v[2]+.28-d)/.22))}const c=Math.cos(TA[i]),s=Math.sin(TA[i]);m.matrix.set(c,0,-s,v[0]-c*v[0]+s*v[1],0,1,0,0,s,0,c,v[1]-s*v[0]-c*v[1],0,0,0,1);m.matrixWorldNeedsUpdate=true};
 let my=0,mp=0,mf=0,mx=9e9,mz=0;const draw=()=>{const y=P.eye??P.y+P.h,st=P.x<-2.5&&P.z>3.5&&P.z<6.7&&P.x>-11.5,FT=P.x>-17.2&&P.x<-10.5&&P.z>.5&&P.z<9.5,fl=P.y>-1.3?0:1,by=fl?B:0;
  sh.ex.value=(o.ex||1)*(.60+.08*Math.min(1,Math.max(0,P.y/B)));cells.S.visible=P.lv?FT:P.x<3&&P.z<16&&P.z>-1;cells.L.visible=!P.lv||FT;cells.B.visible=!!P.lv||P.x<3&&P.z>1&&P.z<11;for(const m of cells.L.children){const i=m.userData.i;m.visible=i===8?P.z<12:i===9?P.x>2.5||P.z>12&&P.z<26:i>19?(m.matrixAutoUpdate=false,turn(m,i-20),i===22||i===23||P.z<20):i===6?P.x>2.5||P.z>9&&P.z<29:i>9?Math.abs(P.z-6-6.4*(i-10))<15.5:true}
  for(const c of'LSB')for(const m of cells[c].children){const s=m.geometry.boundingSphere;m.renderOrder=Math.round(Math.max(0,s.center.distanceTo(EN[c==='B'?1:0].cam.value)-s.radius*.8)*4)}halo.renderOrder=9999;
  cam.position.set(P.x,y,P.z);cam.rotation.order='YXZ';cam.rotation.set(P.pit,P.yaw+Math.PI,P.rol||0);if(P.sh){cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=2*P.sh;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}cam.updateMatrixWorld();
  m2.position.set(P.x,2*by-y,P.z);m2.rotation.order='YXZ';m2.rotation.set(-P.pit,P.yaw+Math.PI,-(P.rol||0));m2.updateMatrixWorld();m2.matrixWorldInverse.copy(m2.matrixWorld).invert();m2.projectionMatrix.copy(cam.projectionMatrix);m2.projectionMatrix.elements[5]*=-1;m2.projectionMatrixInverse.copy(m2.projectionMatrix).invert();
  sh.mir.value=lm;sh.lin.value=1;RA.value=0;refl[0].value=refl[1].value=0;eye(m2.position);if((P.pit-cam.fov*.00873<.03||P.sh)&&(o.still||mf++%2===0||Math.hypot(P.x-mx,P.z-mz)>.2||Math.abs(P.yaw-my)+Math.abs(P.pit-mp)>.02)){my=P.yaw;mp=P.pit;mx=P.x;mz=P.z;EN[0].mVP.value.multiplyMatrices(m2.projectionMatrix,m2.matrixWorldInverse);EN[1].mVP.value.multiplyMatrices(EN[0].mVP.value,MB);const cv_=[cells.L.visible,cells.S.visible,cells.B.visible];if(fl){cells.L.visible=false;if(!st)cells.S.visible=false}else cells.B.visible=false;for(const m of ms){if(m.userData.fl||NR[m.userData.k])m.visible=false}gf.f(true);{const f=Math.max(.06,Math.min(1,.5-.5*Math.tan(P.pit)/Math.tan(cam.fov*.008727)+.07+Math.abs(P.rol||0)+Math.abs(P.sh||0)*.5));mir.scissorTest=true;mir.scissor.set(0,0,mir.width,Math.ceil(mir.height*f))}R.setRenderTarget(mir);R.clear();R.render(S,m2);
  gf.f(false);for(const m of ms)m.visible=true;[cells.L.visible,cells.S.visible,cells.B.visible]=cv_}sh.mir.value=mir.texture;sh.lin.value=0;RA.value=1;refl[fl].value=1;eye(cam.position);R.setRenderTarget(null);halo.visible=true;R.render(S,cam);halo.visible=false};
 const step=dt=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw),sp=2.3*(ST(P.x,P.z)?.72:1),tx=(s*-jy-c*jx)*sp,tz=(c*-jy+s*jx)*sp,k=1-Math.exp(-dt*7);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;const a=ST(P.x,P.z);P.x+=P.vx*dt;P.z+=P.vz*dt;const b=ST(P.x,P.z);if(a&&!b)P.lv=P.x<-8?1:0;push();P.y+=(fy()-P.y)*(1-Math.exp(-dt*14));const e=1-Math.exp(-dt*16);P.yaw+=(P.ty-P.yaw)*e;P.pit+=(P.tp-P.pit)*e;
  const nr=P.lv===0&&P.z<-3.0&&P.z>-5&&Math.abs(P.x)<3?'out':null;if(nr!==near){near=nr;say2({k:'near',id:nr})}};
 const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const tick=t=>{if(!live)return;const rd=(t-l)/1000,dt=Math.min(.05,Math.max(0,rd));l=t;if(t-beat>450)jx=jy=0;P.eye=null;step(dt);if(rd>0&&rd<.4){slow=slow*.94+rd*.06;if(slow>.024&&qk>.55&&cnt>60&&cnt%60===0){qk*=.85;size(W,HH)}}cnt++;const k_=P.x.toFixed(4)+P.y.toFixed(4)+P.z.toFixed(4)+P.yaw.toFixed(4)+P.pit.toFixed(4)+W+HH+qk;if(k_!==was){was=k_;idle=0}else idle++;if(idle<4||cnt<30)draw();raf(tick)};
 say2({k:'p',v:.95});await new Promise(f=>setTimeout(f,0));draw();say2('ready');if(!o.still){l=performance.now();raf(tick)}
 if(o.dbg)self.DBG={ms,cells,draw,sh,mir,R};
 return m=>{if(m.k==='j'){jx=m.x;jy=m.y;beat=performance.now()}else if(m.k==='l'){P.ty-=m.x;P.tp=Math.max(-1.2,Math.min(1.35,P.tp-m.y))}else if(m.k==='size')size(m.w,m.h);else if(m.k==='at'){put(m.id!=null?AT[m.id]||AT[42]:m.at);if(m.fov!==undefined||m.w){o.fov=m.fov;size(m.w||W,m.h||HH)}if(o.still)draw()}else if(m.k==='walk'){for(let i=0;i<(m.n||60);i++){jx=m.x||0;jy=m.y??-1;step(1/60)}jx=jy=0;if(o.still&&m.draw)draw();return{x:P.x,y:P.y,z:P.z,yaw:P.yaw,lv:P.lv}}else if(m.k==='end'){live=false;geos.forEach(g=>g.dispose());for(const x of[...tx,lm,lm1,...cubes,mir,hg,hm,...ms])x.dispose();R.dispose();R.forceContextLoss?.()}}}
if(typeof document==='undefined'){let f=null,w=[];self.onmessage=async e=>{const m=e.data;if(m.cv){try{f=await open(m.cv,m,x=>postMessage(x));for(const q of w)f(q)}catch(x){postMessage('bad '+x)}}else f?f(m):w.push(m)}}
