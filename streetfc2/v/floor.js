// A plain court: dark, matt, white lines. The only thing marked on it is the man you have and the man you are passing to.
import * as T from './three.module.js';
import { HL, HW } from './sim.js';
import { img, tex } from './people.js';
export const FX = HL + 1.3, FZ = HW + .55;
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export class Floor {
  constructor(){ const u = this.u = { map:{ value:null }, feet:{ value:Array.from({ length:16 }, () => new T.Vector3(0, 0, 9)) }, ball:{ value:new T.Vector3(0, 0, 9) }, me:{ value:new T.Vector4 }, to:{ value:new T.Vector4 } };
    this.mesh = new T.Mesh(new T.PlaneGeometry(FX*2, FZ*2).rotateX(-Math.PI/2), new T.ShaderMaterial({ uniforms:u, vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader:`
precision highp float;varying vec3 w;uniform sampler2D map;uniform vec3 feet[16],ball;uniform vec4 me,to;
#define HL ${HL.toFixed(1)}
#define HW ${HW.toFixed(1)}
float ln(float d,float h,float a){return 1.-smoothstep(h-a,h+a,abs(d));}
void main(){vec2 p=w.xz,fw=fwidth(p);float aa=max(max(fw.x,fw.y)*.75,.004);
  float t=dot(texture2D(map,p/5.2).rgb,vec3(.333)),t2=dot(texture2D(map,p/17.+.37).rgb,vec3(.333));
  vec3 c=vec3(.074,.094,.112)*(.72+.55*t)*(.80+.40*t2);
  /* the lamps above are a little stronger over the middle */
  c*=1.22-.42*smoothstep(.2,1.35,length(p*vec2(1./HL,1./HW)));
  float L=max(ln(length(p)-2.6,.04,aa),max(ln(length(vec2(abs(p.x)-HL,p.y))-4.2,.04,aa)*step(abs(p.x),HL),max(ln(abs(p.x)-HL,.04,aa),max(ln(p.x,.04,aa),ln(abs(p.y)-HW,.04,aa)))));
  L=max(L,1.-smoothstep(.08-aa,.08+aa,length(vec2(abs(p.x)-(HL-6.),p.y))));c=mix(c,vec3(.50)*(.8+.3*t),L*.80);
  float oc=1.;for(int i=0;i<16;i++){vec2 d=p-feet[i].xy;float h=feet[i].z;oc*=1.-.60*exp(-dot(d,d)*mix(48.,12.,clamp(h*2.5,0.,1.)))*exp(-h*3.);}
  vec2 b=p-ball.xy;oc*=1.-.62*exp(-dot(b,b)*mix(70.,22.,clamp(ball.z*.6,0.,1.)))*exp(-ball.z*.8);c*=oc;
  if(me.z>0.)c=mix(c,vec3(.95),ln(length(p-me.xy)-me.z,.032,aa)*.9);
  if(to.z>0.)c=mix(c,vec3(.95),ln(length(p-to.xy)-to.z,.022,aa)*.38);
  gl_FragColor=vec4(c,1.);}` })); this.mesh.position.y = .012; }
  async load(){ const t = tex(await img('a/conc.webp'), 1, 8); t.wrapS = t.wrapT = T.RepeatWrapping; this.u.map.value = t; }
  marks(me, to){ const f = (v, p, r) => p ? v.set(p.x, p.z, r, 0) : v.set(0, 0, 0, 0); f(this.u.me.value, me, .52); f(this.u.to.value, to, .44); }
}
