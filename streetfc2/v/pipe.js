// How a picture is made: the scene in full light, a touch of softness on the brightest parts, then film tone.
import * as T from './three.module.js';
const quad = (u, fs) => { const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms:u, depthTest:false, depthWrite:false, toneMapped:false, vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader:'varying vec2 v;' + fs })); m.frustumCulled = false; const s = new T.Scene(); s.add(m); return { s, u }; };
export class Pipe {
  constructor(r, scene){ this.r = r; this.scene = scene; this.oc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.soft = true; r.toneMapping = T.NoToneMapping; r.info.autoReset = false; const o = { type:T.HalfFloatType, minFilter:T.LinearFilter, magFilter:T.LinearFilter };
    this.main = new T.WebGLRenderTarget(4, 4, { ...o, samples:4 }); this.D = [0, 1, 2, 3, 4].map(() => new T.WebGLRenderTarget(4, 4, { ...o, depthBuffer:false }));
    this.pre = quad({ t:{ value:null }, e:{ value:new T.Vector2 } }, 'uniform sampler2D t;uniform vec2 e;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*e).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));c*=max(l-.72,0.)/max(l,.001);return c/(1.+l*.35);}void main(){gl_FragColor=vec4((g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25,1.);}');
    this.down = quad({ t:{ value:null }, e:{ value:new T.Vector2 } }, 'uniform sampler2D t;uniform vec2 e;void main(){vec3 c=texture2D(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=texture2D(t,v+o*e*1.4).rgb*3.;}gl_FragColor=vec4(c/16.,1.);}');
    this.up = quad({ t:{ value:null }, e:{ value:new T.Vector2 } }, 'uniform sampler2D t;uniform vec2 e;void main(){vec3 c=vec3(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(t,v+vec2(float(x),float(y))*e).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(c/16.,1.);}'); this.up.s.children[0].material.blending = T.AdditiveBlending; this.up.s.children[0].material.transparent = true;
    this.out = quad({ t:{ value:null }, b:{ value:null }, k:{ value:.10 }, ex:{ value:1 } }, `uniform sampler2D t,b;uniform float k,ex;
      vec3 fit(vec3 c){vec3 a=c*(c+.0245786)-.000090537,d=c*(.983729*c+.4329510)+.238081;return a/d;}
      void main(){vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*k;c*=ex;vec2 q=v-.5;c*=1.-dot(q,q)*.42;
      c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c/.6;c=fit(c);c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);
      c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06);c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}`); }
  size(w, h, d){ const W = Math.max(2, Math.round(w*d)), H = Math.max(2, Math.round(h*d)); if (W === this.W && H === this.H) return; this.W = W; this.H = H; this.main.setSize(W, H); let a = Math.round(Math.min(W/2, 900)), k = H/W; this.D.forEach((t, i) => t.setSize(Math.max(2, a >> i), Math.max(2, Math.round(a*k) >> i))); }
  pass(p, from, to, src){ p.u.t.value = from.texture; p.u.e?.value.set(1/src.width, 1/src.height); this.r.setRenderTarget(to); this.r.render(p.s, this.oc); }
  render(cam){ const r = this.r; r.info.reset(); r.autoClear = false; cam.updateMatrixWorld();
    r.setRenderTarget(this.main); r.setClearColor(0x020308, 1); r.clear(); r.render(this.scene, cam); const D = this.D; r.autoClear = false;
    this.out.u.k.value = this.soft ? .10 : 0; if (this.soft) { this.pass(this.pre, this.main, D[0], this.main); for (let i = 1; i < 5; i++) this.pass(this.down, D[i - 1], D[i], D[i - 1]); for (let i = 4; i > 0; i--) this.pass(this.up, D[i], D[i - 1], D[i]); }
    this.out.u.t.value = this.main.texture; this.out.u.b.value = D[0].texture; r.setRenderTarget(null); r.render(this.out.s, this.oc); }
}
