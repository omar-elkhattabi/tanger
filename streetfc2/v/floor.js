// The pitch is one glass screen. Everything that happens in the game is drawn on it, live.
import * as T from './three.module.js';
import { HL, HW, GW } from './sim.js';
export const FX = HL + 1.3, FZ = HW + .55;
const V2 = T.Vector2, V3 = T.Vector3, V4 = T.Vector4, arr = (n, f) => Array.from({ length:n }, f);
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const ctex = (c, an = 8) => { const t = new T.CanvasTexture(c); t.anisotropy = an; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.colorSpace = T.NoColorSpace; return t; };
const NR = 8, W2 = 512, H2 = 288;
/* light the ball and the feet leave behind: a small picture that is blurred and faded a little every frame */
class Paint {
  constructor(){ const o = { type:T.HalfFloatType, depthBuffer:false, minFilter:T.LinearFilter, magFilter:T.LinearFilter }; this.a = new T.WebGLRenderTarget(W2, H2, o); this.b = new T.WebGLRenderTarget(W2, H2, o); this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.s = new T.Scene();
    this.u = { was:{ value:null }, keep:{ value:.97 }, p0:{ value:new V2 }, p1:{ value:new V2 }, w:{ value:.1 }, c:{ value:new V3 }, F0:{ value:arr(8, () => new V4) }, FC:{ value:arr(8, () => new V3) }, dim:{ value:new V2(FX, FZ) } };
    const m = new T.ShaderMaterial({ uniforms:this.u, depthTest:false, depthWrite:false, vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader:`varying vec2 v;uniform sampler2D was;uniform float keep,w;uniform vec2 p0,p1,dim;uniform vec3 c;uniform vec4 F0[8];uniform vec3 FC[8];
      float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;float k=clamp(dot(p-a,d)/max(dot(d,d),1e-5),0.,1.);return length(p-a-d*k);}
      void main(){vec2 e=1./vec2(${W2}.,${H2}.);vec3 o=texture2D(was,v).rgb*.6+(texture2D(was,v+vec2(e.x,0.)).rgb+texture2D(was,v-vec2(e.x,0.)).rgb+texture2D(was,v+vec2(0.,e.y)).rgb+texture2D(was,v-vec2(0.,e.y)).rgb)*.1;o=max(o*keep-.0006,0.);
        vec2 p=vec2(v.x*2.-1.,1.-v.y*2.)*dim;float d=seg(p,p0,p1);o=max(o,c*smoothstep(w,w*.25,d));
        for(int i=0;i<8;i++){float q=seg(p,F0[i].xy,F0[i].zw);o=max(o,FC[i]*smoothstep(.34,.05,q));}
        gl_FragColor=vec4(o,1.);}` }); this.s.add(new T.Mesh(new T.PlaneGeometry(2, 2), m)); this.s.children[0].frustumCulled = false; }
  step(r, dt){ this.u.was.value = this.a.texture; this.u.keep.value = Math.exp(-dt*1.35); const t = r.getRenderTarget(); r.setRenderTarget(this.b); r.render(this.s, this.cam); r.setRenderTarget(t); [this.a, this.b] = [this.b, this.a]; }
  wipe(r){ const t = r.getRenderTarget(); for (const x of [this.a, this.b]) { r.setRenderTarget(x); r.setClearColor(0, 1); r.clear(); } r.setRenderTarget(t); }
}
export class Floor {
  constructor(renderer){ this.r = renderer; this.t = 0; this.paint = new Paint; [this.ac, this.ag] = canvas(2048, 1152); [this.mc, this.mg] = canvas(2048, 1152); [this.kc, this.kg] = canvas(512, 256); [this.nc, this.ng] = canvas(1024, 256);
    this.art = ctex(this.ac); this.msg = ctex(this.mc); this.clk = ctex(this.kc); this.nm = ctex(this.nc);
    const u = this.u = { tm:{ value:0 }, on:{ value:1 }, boot:{ value:99 }, cA:{ value:new T.Color }, cB:{ value:new T.Color }, tide:{ value:0 }, art:{ value:this.art }, msg:{ value:this.msg }, msgA:{ value:0 }, msgT:{ value:0 }, clk:{ value:this.clk }, clkA:{ value:0 }, paint:{ value:null }, refl:{ value:null }, rm:{ value:new T.Matrix4 }, reflOn:{ value:1 },
      rip:{ value:arr(NR, () => new V4(0, 0, -99, 0)) }, ripc:{ value:arr(NR, () => new V3) }, feet:{ value:arr(16, () => new V3(0, 0, 9)) }, ball:{ value:new V4 }, hal:{ value:arr(8, () => new V4) }, halc:{ value:arr(8, () => new V3) }, lane:{ value:new V4 }, lan2:{ value:new V4 }, lan2k:{ value:0 }, laneP:{ value:new V4 }, laneC:{ value:new V3 }, boom:{ value:new V4(0, 0, -99, 0) }, boomC:{ value:new V3 }, hot:{ value:0 }, rot:{ value:0 }, res:{ value:new V2(1, 1) }, art1:{ value:1 }, lines:{ value:1 } };
    const mat = this.mat = new T.ShaderMaterial({ uniforms:u, extensions:{}, vertexShader:'varying vec3 w;varying vec4 rp;uniform mat4 rm;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;rp=rm*p;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader:`
precision highp float;varying vec3 w;varying vec4 rp;uniform float rot,tm,on,boot,tide,msgA,msgT,clkA,reflOn,hot,art1,lines;uniform vec3 cA,cB,boomC,laneC;uniform sampler2D art,msg,clk,paint,refl;uniform float lan2k;uniform vec4 rip[${NR}],hal[8],ball,lane,lan2,laneP,boom;uniform vec3 ripc[${NR}],halc[8],feet[16];
#define HL ${HL.toFixed(1)}
#define HW ${HW.toFixed(1)}
float ln(float d,float h,float a){return 1.-smoothstep(h-a,h+a,abs(d));}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 p=w.xz;vec2 fw=fwidth(p);float aa=max(max(fw.x,fw.y)*.75,.004);
  /* boot: the light runs out from the centre */
  float br=length(p*vec2(.72,1.))-boot*11.,lit=on*smoothstep(1.2,-1.2,br),edge=on*exp(-br*br*9.)*step(boot,3.);
  /* what stirs the field */
  float en=0.;vec2 q=p;vec3 add=vec3(0.);
  for(int i=0;i<${NR};i++){float a=tm-rip[i].z;if(a<0.||a>1.7||rip[i].w<=0.)continue;vec2 d=p-rip[i].xy;float l=length(d),r=a*(9.+rip[i].w*5.),k=exp(-(l-r)*(l-r)*2.6)*rip[i].w*exp(-a*2.3);en+=k;q-=d/max(l,.01)*k*.5;add+=ripc[i]*k*1.1;}
  {vec2 d=p-ball.xy;float l=length(d),k=exp(-l*l*.55)*(.55+ball.w);q-=d*k*.42;en+=k*.55;}
  vec3 pt=texture2D(paint,vec2(p.x/${(2*FX).toFixed(2)}+.5,.5-p.y/${(2*FZ).toFixed(2)})).rgb;
  /* whose floor it is: a tide with a living edge */
  float wv=(n2(vec2(p.y*.55,tm*.35))-.5)*2.6+(n2(vec2(p.y*1.7,tm*.9+7.))-.5)*.9,s=p.x-tide-wv,side=smoothstep(-.12-aa,.12+aa,s);
  vec3 tc=mix(cA,cB,side);
  float slow=n2(p*.22+vec2(tm*.07,-tm*.05)),far=length(p*vec2(1./HL,1./HW));
  vec3 c=tc*(.060+.085*slow)*(1.15-.35*min(far,1.4));
  /* dots: each one a lamp that swells with what happens near it */
  vec2 g=q/.34;vec2 gi=floor(g),gf=fract(g)-.5;float per=n2(gi*.21+vec2(tm*.32,tm*.11)),rad=.10+.11*per+min(.30,en*.30+dot(pt,vec3(.12)));float da=clamp(aa/.34*1.2,.01,.5),dot_=(1.-smoothstep(rad-da,rad+da,length(gf)));dot_=mix(dot_,rad*rad*3.14,smoothstep(.28,.60,da));
  c+=tc*dot_*(.30+.42*per+en*1.6);
  c+=mix(cA,cB,.5+.5*sign(s))*exp(-abs(s)*2.4)*.20+vec3(1.)*exp(-abs(s)*13.)*.16;
  /* club art and the white lines */
  vec4 ar=texture2D(art,vec2(p.x/${(2*FX).toFixed(2)}+.5,.5-p.y/${(2*FZ).toFixed(2)}));c=mix(c,c*.62+tc*ar.r*.46+vec3(ar.r*.035),art1);
  float L=max(ln(length(p)-2.6,.045,aa),max(ln(length(vec2(abs(p.x)-HL,p.y))-4.2,.045,aa)*step(abs(p.x),HL),max(ln(abs(p.x)-HL,.045,aa),max(ln(p.x,.045,aa),ln(abs(p.y)-HW,.045,aa)))));L=max(L,1.-smoothstep(.09-aa,.09+aa,length(vec2(abs(p.x)-(HL-6.),p.y))));
  c=mix(c,vec3(.86),L*.86*lines);
  /* the clock in the middle */
  vec2 cu=rot>.5?vec2(p.y/4.4+.5,.5+p.x/2.2):vec2(p.x/4.4+.5,.5-p.y/2.2);if(clkA>0.&&all(greaterThan(cu,vec2(0.)))&&all(lessThan(cu,vec2(1.)))){float k=texture2D(clk,cu).r*clkA;c=mix(c,vec3(.6)+tc*.3,k*.5);}
  c+=pt*(1.5+1.3*dot_);c+=add*(.22+1.1*dot_);
  /* the pass or the shot he is about to play */
  if(laneP.x>0.)for(int n=0;n<2;n++){if(n==1&&lan2k<.5)break;vec2 a=n==0?lane.xy:lan2.xy,b=n==0?lane.zw:lan2.zw,d=b-a;float l=max(length(d),.01),k=dot(p-a,d)/l,o=abs(dot(p-a,vec2(-d.y,d.x))/l),wd=laneP.z*mix(.35,1.,clamp(k/l,0.,1.));float in_=smoothstep(.25,.6,k)*step(k,l)*(1.-smoothstep(wd-aa,wd+aa,o));
    float ch=smoothstep(.42,.30,abs(fract((k-o*.9)/.85-tm*laneP.w)-.5));c+=laneC*in_*(.16+.95*ch*laneP.y)*laneP.x;c+=laneC*(1.-smoothstep(wd-aa,wd+aa,abs(o-wd)+wd-.03))*step(k,l)*smoothstep(.25,.6,k)*laneP.x*.5;}
  /* rings under the men */
  for(int i=0;i<8;i++){if(hal[i].z<=0.)continue;vec2 d=p-hal[i].xy;float l=length(d),R=hal[i].z;float r=ln(l-R,.030+.014*hal[i].w,aa),gl=exp(-l*l/(R*R)*1.5);
    if(hal[i].w>.5){float a=atan(d.y,d.x),dash=smoothstep(.30,.36,abs(fract(a/6.2832*3.-tm*.35)-.5));r=max(r,ln(l-R*1.32,.026,aa)*dash);}
    c+=halc[i]*(r*(1.1+1.3*hal[i].w)+gl*(.22+.30*hal[i].w));}
  /* power: gold runs under everything */
  if(hot>0.){float v=n2(vec2(length(p-ball.xy)*1.3-tm*5.,atan(p.y-ball.y,p.x-ball.x)*2.));c+=vec3(1.,.62,.12)*hot*(.10+.9*dot_*v+.35*v*exp(-length(p-ball.xy)*.45));}
  /* a goal takes the whole floor */
  float ba=tm-boom.z;if(ba<7.){float l=length(p-boom.xy),R=ba*17.,in_=smoothstep(R,R-2.5,l),fl=exp(-ba*1.1);float ang=atan(p.y-boom.y,p.x-boom.x),ray=pow(n2(vec2(ang*9.+boom.w,ba*1.4)),2.)*exp(-ba*.55),ring=0.;for(int i=0;i<4;i++){float q2=l-(ba-float(i)*.32)*15.;ring+=exp(-q2*q2*1.1)*step(float(i)*.32,ba);}
    float out_=smoothstep(7.,6.,ba);vec3 bc=boomC;c=mix(c,bc*(.10+.34*dot_*(1.+2.*n2(gi*.3+tm*2.)))+bc*ray*.75,in_*out_*.92);c+=(bc*.8+.25)*ring*out_*.5+bc*fl*exp(-l*.22)*.7;}
  if(msgA>0.){float rv=clamp(msgT*2.6-(p.x+HL)/28.,0.,1.);vec2 mu=rot>.5?vec2(p.y/${(2*FZ).toFixed(2)}+.5,.5+p.x/${(2*FX).toFixed(2)}):vec2(p.x/${(2*FX).toFixed(2)}+.5,.5-p.y/${(2*FZ).toFixed(2)});float k=texture2D(msg,mu).r*msgA*rv;c=mix(c,vec3(1.02),k);}
  /* light swallowed by the boots on it */
  float oc=1.;for(int i=0;i<16;i++){vec2 d=p-feet[i].xy;float hh=feet[i].z;oc*=1.-.62*exp(-dot(d,d)*mix(62.,16.,clamp(hh*2.5,0.,1.)))*exp(-hh*4.);}
  oc*=1.-.5*exp(-dot(p-ball.xy,p-ball.xy)*70.)*exp(-ball.z*3.);
  c*=lit*mix(oc,1.,0.);c+=mix(cA,cB,.5+.5*sign(p.x))*edge*1.5+edge*.35;
  /* the panels */
  vec2 pn=abs(fract(p/2.)-.5)*2.;float sm=smoothstep(.0,.012,1.-max(pn.x,pn.y));c*=mix(.72,1.,sm);
  vec2 lp=fract(p/.026)-.5;float near=smoothstep(.010,.004,max(fw.x,fw.y));c*=mix(1.,1.45*smoothstep(.47,.26,max(abs(lp.x),abs(lp.y))),near*.75);
  /* glass over it all: it mirrors the men */
  vec3 V=normalize(cameraPosition-w);float f=pow(1.-clamp(V.y,0.,1.),4.);vec2 ru=rp.xy/rp.w;vec3 rf=vec3(0.);
  if(reflOn>.5){float sp=.0055;for(int i=0;i<5;i++){float o=float(i)-1.5;rf+=texture2D(refl,ru+vec2(0.,o*sp)).rgb*.2;}}
  c+=rf*(.10+.62*f)*mix(.75,1.,sm);
  gl_FragColor=vec4(max(c,0.),1.);
}` }); mat.toneMapped = false;
    this.mesh = new T.Mesh(new T.PlaneGeometry(FX*2, FZ*2).rotateX(-Math.PI/2), mat); this.mesh.position.y = .012; this.ri = 0; this.lastB = null; this.lastP = arr(8, () => null); this.glow = new T.Color; this.gl = new T.Color; }
  colors(a, b){ this.u.cA.value.set(a); this.u.cB.value.set(b); this.tide = this.u.tide.value; }
  ripple(x, z, col, amp = 1){ const i = this.ri = (this.ri + 1) % NR; this.u.rip.value[i].set(x, z, this.t, amp); const c = new T.Color(col); this.u.ripc.value[i].set(c.r, c.g, c.b); }
  boom(x, z, col){ this.u.boom.value.set(x, z, this.t, Math.random()*50); const c = new T.Color(col); this.u.boomC.value.set(c.r, c.g, c.b); }
  calm(){ this.u.boom.value.z = -99; for (const r of this.u.rip.value) r.w = 0; this.say(null); this.u.laneP.value.x = 0; this.lastB = null; this.paint.wipe(this.r); }
  start(){ this.u.boot.value = 0; }
  /* two crests, one in each half */
  crests(a, b, one){ const g = this.ag, W = 2048, H = 1152, S = W/(2*FX); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const put = (im, x, z, h) => { if (!im) return; const [c, q] = canvas(512, 512), k = Math.min(500/im.width, 500/im.height), w = im.width*k, t = im.height*k; q.drawImage(im, 256 - w/2, 256 - t/2, w, t); const d = q.getImageData(0, 0, 512, 512), D = d.data; for (let i = 0; i < D.length; i += 4) { const l = (D[i]*.35 + D[i+1]*.5 + D[i+2]*.15)/255, A = D[i+3]/255; D[i] = D[i+1] = D[i+2] = 255*A*(.06 + .94*Math.pow(l, 1.5)); D[i+3] = 255; } q.putImageData(d, 0, 0); g.globalCompositeOperation = 'lighter'; g.save(); g.translate(W/2 + x*S, H/2 + z*S); if (this.u.rot.value > .5 && !one) g.rotate(Math.PI/2); g.drawImage(c, -h*S/2, -h*S/2, h*S, h*S); g.restore(); };
    if (one) put(a, one[0], one[1], one[2]); else { put(a, -6.3, 0, 6.6); put(b, 6.3, 0, 6.6); } this.art.needsUpdate = true; }
  say(big, small){ if (!big) { this.sayT = 0; this.u.msgA.value = 0; this.want = 0; return; } const g = this.mg, W = 2048, H = 1152; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const f = (s, y, h, w) => { g.save(); g.translate(W/2, y); g.font = `900 ${h}px Archivo, sans-serif`; try { g.fontStretch = 'expanded'; } catch {} const m = g.measureText(s).width; const q = Math.min(1.35, w/m); if (this.u.rot.value > .5) { const z = Math.min(3.4, w/m); g.scale(z, z*.314); } else g.scale(q, 1); g.fillText(s, 0, 0); g.restore(); }; if (small && this.u.rot.value > .5) { f(big, H*.25, 480, W*.94); f(small, H*.45, 430, W*.6); } else if (small) { f(big, H*.40, 430, W*.90); f(small, H*.78, 300, W*.5); } else f(big, H*.5, 560, W*.9); this.msg.needsUpdate = true; this.want = 1; this.u.msgT.value = 0; this.u.msgA.value = 1; }
  time(s){ if (s === this.tk) return; this.tk = s; const g = this.kg; g.fillStyle = '#000'; g.fillRect(0, 0, 512, 256); if (s) { g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 190px Archivo, sans-serif'; const m = g.measureText(s).width; g.save(); g.translate(256, 136); g.scale(Math.min(1, 470/m), 1); g.fillText(s, 0, 0); g.restore(); } this.clk.needsUpdate = true; }
  tick(dt){ const u = this.u; this.t += dt; u.tm.value = this.t; u.boot.value += dt; u.msgT.value += dt; u.msgA.value += ((this.want || 0) - u.msgA.value)*Math.min(1, dt*9); if (u.msgA.value < .01) u.msgA.value = 0; u.tide.value += (this.tide - u.tide.value)*Math.min(1, dt*1.5); u.hot.value += ((this.hotW || 0) - u.hot.value)*Math.min(1, dt*4); u.clkA.value += ((this.clkW ?? 0) - u.clkA.value)*Math.min(1, dt*4);
    this.paint.step(this.r, dt); u.paint.value = this.paint.a.texture;
    /* how much light comes off it, for everything standing round */
    const k = (u.tide.value + HL)/(2*HL), ba = this.t - u.boom.value.z, a = u.cA.value, b = u.cB.value; this.gl.copy(b).lerp(a, Math.min(1, Math.max(0, k))).multiplyScalar(.55*u.on.value*Math.min(1, u.boot.value)); if (ba < 6) { const c = u.boomC.value, w = Math.exp(-ba*.6)*1.1; this.gl.r += c.x*w; this.gl.g += c.y*w; this.gl.b += c.z*w; } if (u.hot.value > .01) { this.gl.r += .5*u.hot.value; this.gl.g += .3*u.hot.value; } this.glow.lerp(this.gl, Math.min(1, dt*8)); }
}
