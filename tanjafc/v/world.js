// The court, the cage around it and the real place it stands in.
import * as T from './three.module.js';
import { GroundedSkybox } from './lib/GroundedSkybox.js';
import { img, tex, bytes } from './people.js';
import { PROPS } from './data.js';
export const HL = 14, HW = 8, GW = 1.6, GH = 2.05, GD = 1.05, CAGE = 3.7;
export const PLACES = [
  { id:'hansaplatz', name:'City square', h:3.1, spin:-.05, a:'#1c4650', b:'#a8432a', line:'#efe9da', key:['#fff0d8', 2.5, [-6, 13, 7]], fill:1.15, exp:.86, dim:.72, lamps:1, night:1 },
  { id:'under_bridge', name:'Under the bridge', h:2.6, spin:2.74, a:'#8f4a2a', b:'#c99a44', line:'#f6efdd', key:['#ffd9a0', 2.9, [9, 9, -5]], fill:1.15, exp:.86, dim:.80, lamps:0, night:0 },
  { id:'shanghai_bund', name:'Riverside', h:3, spin:.85, a:'#2b2f6b', b:'#a83a63', line:'#f1eef6', key:['#e6ecff', 2.5, [5, 13, 7]], fill:1.1, exp:.86, dim:.85, lamps:1, night:1 },
  { id:'urban_courtyard_02', name:'The estate', h:2, spin:.12, a:'#74372f', b:'#35694a', line:'#f2efe6', key:['#fff6e6', 2.2, [6, 12, 6]], fill:.6, exp:.82, dim:.98, lamps:0, night:0 },
  { id:'midtown', name:'Midtown', h:3.2, rad:150, disc:30, spin:4.6, a:'#26364a', b:'#8c2b33', line:'#f3efe6', key:['#fff4e2', 2.6, [7, 13, 8]], fill:.85, exp:.86, dim:.92, lamps:0, night:0 },
  { id:'socco', name:'Grand Socco', h:3.4, rad:150, disc:32, spin:0, a:'#1f4a6b', b:'#a5442f', line:'#f7f2e4', key:['#fff0d2', 3.0, [-7, 13, 7]], fill:.72, exp:.84, dim:.95, lamps:0, night:0 }
];
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const HI = new Set(['']);
export class World {
  constructor(scene, renderer){ this.s = scene; this.r = renderer; this.net = [{ value:new T.Vector4(0, 0, 0, 0) }, { value:new T.Vector4(0, 0, 0, 0) }]; this.time = { value:0 }; this.joy = { value:0 }; this.g = new T.Group(); scene.add(this.g); }
  async load(){
    const [pb, ...I] = await Promise.all([bytes('a/props.txt'), ...['conc', 'wear', 'paint', 'paint_n', 'wall', 'wall_n', 'crowd', 'ball', 'ball_n', 'lamp'].map(n => img(`a/${n}.webp`))]);
    [this.conc, this.wear, this.paint] = I; this.pn = tex(I[3], 0); this.pn.wrapS = this.pn.wrapT = T.RepeatWrapping; this.pn.repeat.set(7, 4);
    const rep = (t, x, y) => { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(x, y); return t; };
    const G = n => { const d = PROPS[n], g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pb, d.p, d.n*3), 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(pb, d.nr, d.n*3), 3, true)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(pb, d.u, d.n*2), 2)); g.setIndex(new T.BufferAttribute(new Uint16Array(pb, d.f, d.t), 1)); return g; };
    this.ball = new T.Mesh(G('ball'), new T.MeshStandardMaterial({ map:tex(I[7], 1), normalMap:tex(I[8], 0), roughness:.55, emissive:new T.Color('#ffffff'), emissiveMap:tex(I[7], 1), emissiveIntensity:0 })); this.ball.castShadow = true; this.s.add(this.ball);
    this.sun = new T.DirectionalLight('#fff', 2); this.sun.castShadow = true; this.sun.shadow.mapSize.set(1536, 1536); const c = this.sun.shadow.camera; c.left = -17; c.right = 17; c.top = 12; c.bottom = -12; c.near = 1; c.far = 45; this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .025; this.sun.shadow.radius = 4; this.s.add(this.sun, this.sun.target);
    // slab
    this.floorMat = new T.MeshStandardMaterial({ normalMap:this.pn, normalScale:new T.Vector2(.55, .55), roughness:.78 }); const slab = new T.Mesh(new T.PlaneGeometry(HL*2 + 2.6, HW*2 + 1.1).rotateX(-Math.PI/2), this.floorMat); slab.position.y = .012; slab.receiveShadow = true; this.g.add(slab);
    // low concrete boards
    const wm = new T.MeshStandardMaterial({ map:rep(tex(I[4], 1), 1, 1), normalMap:rep(tex(I[5], 0), 1, 1), roughness:.9 }); this.wallMat = wm;
    const cage = this.cage = new T.Group(); this.g.add(cage); const board = (x, z, w, d, h = .95) => { const g = new T.BoxGeometry(w, h, d), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const X = p.getX(i) + x, Y = p.getY(i), Z = p.getZ(i) + z; u.setXY(i, (Math.abs(n.getX(i)) > .5 ? Z : X)/2.6, Math.abs(n.getY(i)) > .5 ? Z/2.6 : .5 + Y/2.6); } const m = new T.Mesh(g, wm); m.position.set(x, h/2, z); m.receiveShadow = true; m.castShadow = true; cage.add(m); return m; };
    board(0, -HW - .1, HL*2 + .4, .2); this.near = board(0, HW + .1, HL*2 + .4, .2, .24);
    for (const s of [-1, 1]) for (const t of [-1, 1]) { const w = HW - GW; board(s*(HL + .1), t*(GW + w/2), .2, w); }
    // steel posts and wire
    const steel = this.steel = new T.MeshStandardMaterial({ color:'#5d646b', metalness:.75, roughness:.42 }), posts = [], tube = (x1, y1, z1, x2, y2, z2, r = .035) => { const a = new T.Vector3(x1, y1, z1), b = new T.Vector3(x2, y2, z2), l = a.distanceTo(b); posts.push([a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize()), l, r]); };
    for (let x = -HL; x <= HL + .1; x += 2.8) tube(x, 0, -HW - .1, x, CAGE, -HW - .1); tube(-HL, CAGE, -HW - .1, HL, CAGE, -HW - .1); tube(-HL, 2.3, -HW - .1, HL, 2.3, -HW - .1, .022);
    for (const s of [-1, 1]) { const X = s*(HL + .1); for (const z of [-HW, -5.4, -3.2, 3.2, 5.4, HW]) tube(X, 0, z, X, CAGE, z); tube(X, CAGE, -HW, X, CAGE, HW); tube(X, 2.3, -HW, X, 2.3, HW, .022); }
    const tubes = (arr, m) => { const im = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 8), m, arr.length), M = new T.Matrix4(); arr.forEach(([p, q, l, r], i) => im.setMatrixAt(i, M.compose(p, q, new T.Vector3(r, l, r)))); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; this.g.add(im); return im; };
    cage.add(tubes(posts, steel));
    const [wc, w] = cnv(256, 256); w.lineWidth = 11; w.lineCap = 'round'; for (const [c0, o] of [['#23272b', 3], ['#aab2b8', 0]]) { w.strokeStyle = c0; w.lineWidth = o ? 13 : 7; for (let i = -1; i < 4; i++) { w.beginPath(); w.moveTo(i*128 + o, 0); w.lineTo(i*128 + 256 + o, 256); w.moveTo(i*128 + 128 + o, 0); w.lineTo(i*128 - 128 + o, 256); w.stroke(); } }
    const wire = (W, H, x, y, z, ry) => { const t = tex(wc, 1, 8); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(W/.22, H/.22); const m = new T.Mesh(new T.PlaneGeometry(W, H), this.wireMat = new T.MeshStandardMaterial({ map:t, transparent:true, opacity:.8, side:T.DoubleSide, metalness:.4, roughness:.6, depthWrite:false })); m.position.set(x, y, z); m.rotation.y = ry; m.renderOrder = 3; cage.add(m); if (x < -HL) (this.back ||= []).push(m); return m; };
    const H1 = CAGE - .95; wire(HL*2, H1, 0, .95 + H1/2, -HW - .1, 0); for (const s of [-1, 1]) { for (const t of [-1, 1]) wire(HW - GW, H1, s*(HL + .1), .95 + H1/2, t*(GW + (HW - GW)/2), Math.PI/2); wire(GW*2, CAGE - GH, s*(HL + .1), GH + (CAGE - GH)/2, 0, Math.PI/2); }
    // goals
    const gp = []; const keep = posts.length; posts.length = 0;
    for (const s of [-1, 1]) { const x = s*HL, b = s*(HL + GD); for (const z of [-GW, GW]) { tube(x, 0, z, x, GH, z, .05); tube(x, GH, z, b, GH, z, .028); tube(b, 0, z, b, GH, z, .028); tube(x, .03, z, b, .03, z, .028); } tube(x, GH, -GW - .05, x, GH, GW + .05, .05); tube(b, GH, -GW, b, GH, GW, .028); tube(b, .03, -GW, b, .03, GW, .028); }
    tubes(posts, new T.MeshStandardMaterial({ color:'#eceae2', roughness:.35, metalness:.1 }));
    const [nc, n] = cnv(64, 64); n.strokeStyle = '#fff'; n.lineWidth = 5; n.strokeRect(0, 0, 64, 64);
    [-1, 1].forEach((s, i) => { const t = tex(nc, 1, 8); t.wrapS = t.wrapT = T.RepeatWrapping; const pl = (W, H, sx, sy, f) => { const g = new T.PlaneGeometry(W, H, sx, sy); const u = g.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, u.getX(k)*W/.12, u.getY(k)*H/.12); f(g); return g; };
      const parts = [pl(GW*2, GH, 16, 10, g => g.rotateY(Math.PI/2).translate(s*(HL + GD), GH/2, 0)), pl(GD, GH, 6, 10, g => g.translate(s*(HL + GD/2), GH/2, -GW)), pl(GD, GH, 6, 10, g => g.translate(s*(HL + GD/2), GH/2, GW)), pl(GD, GW*2, 6, 16, g => g.rotateX(-Math.PI/2).translate(s*(HL + GD/2), GH, 0))];
      const m = new T.MeshBasicMaterial({ map:t, transparent:true, opacity:.72, side:T.DoubleSide, depthWrite:false }), hit = this.net[i], tm = this.time;
      m.onBeforeCompile = sh => { sh.uniforms.hit = hit; sh.uniforms.tm = tm; sh.vertexShader = 'uniform vec4 hit;uniform float tm;\n' + sh.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=position; float a=tm-hit.w; float d=distance(position.yz,hit.yz); float k=hit.x*exp(-d*d*1.1)*(a<.12?a/.12:exp(-(a-.12)*2.4)*cos((a-.12)*9.)); transformed.x+=k; transformed.y+=.02*sin(position.z*3.+tm)*step(.1,position.y);`); };
      for (const g of parts) { const q = new T.Mesh(g, m); q.renderOrder = 2; q.frustumCulled = false; this.g.add(q); } });
    // floodlights
    this.lamps = new T.Group(); this.g.add(this.lamps); const lg = G('lamp'), gg = G('glass'), lm = new T.MeshStandardMaterial({ map:tex(I[9], 1), roughness:.6, metalness:.3 }), gm = new T.MeshBasicMaterial({ color:'#fffaf0' }), P2 = [];
    const [fc, f] = cnv(128, 128), gr = f.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,246,226,.95)'); gr.addColorStop(.12, 'rgba(255,240,212,.42)'); gr.addColorStop(.4, 'rgba(255,232,196,.09)'); gr.addColorStop(1, 'rgba(255,232,196,0)'); f.fillStyle = gr; f.fillRect(0, 0, 128, 128); const flare = new T.SpriteMaterial({ map:tex(fc, 1), blending:T.AdditiveBlending, depthWrite:false, transparent:true, toneMapped:false });
    for (const x of [-11.2, 0, 11.2]) { const z = -HW - .55, top = 6.6; const pole = new T.Mesh(new T.CylinderGeometry(.06, .09, top, 10), steel); pole.position.set(x, top/2, z); this.lamps.add(pole); const bar = new T.Mesh(new T.BoxGeometry(2.2, .08, .08), steel); bar.position.set(x, top, z); this.lamps.add(bar);
      for (const o of [-.75, 0, .75]) { const h = new T.Group(); h.position.set(x + o, top + .32, z + .1); h.scale.setScalar(2.4); h.lookAt(x*.6 + o, 0, 3); h.add(new T.Mesh(lg, lm), new T.Mesh(gg, gm)); const pane = new T.Mesh(new T.PlaneGeometry(.2, .12), gm); pane.position.z = .075; h.add(pane); this.lamps.add(h); } const sp = new T.Sprite(flare); sp.position.set(x, top + .3, z + .6); sp.scale.setScalar(5.2); this.lamps.add(sp); }
    this.crowdMap = tex(I[6], 1); this.crowd(this.crowdMap);
  }
  crowd(map, at0){
    const N = at0 ? at0.length : 124, g = new T.InstancedBufferGeometry(), q = new T.PlaneGeometry(1.2, 2.4).translate(0, 1.1, 0); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    const P = new Float32Array(N*3), D = new Float32Array(N*4); let sd = 5; const R = () => (sd = sd*16807 % 2147483647)/2147483647;
    for (let i = 0; i < N; i++) { let x, y = 0, z; if (at0) [x, y, z] = at0[i]; else if (i < 96) { const row = i % 3; x = -14.6 + ((i/3 | 0) + row*.33)/32*29.4 + R()*.4; z = -HW - 1.0 - row*.75 - R()*.2; y = row*.34; } else { const j = i - 96, s = j & 1 ? 1 : -1, r = (j >> 1) % 2; z = -7.3 + (j >> 2)*.86 + R()*.4; z = z > -2.1 ? z + 4.4 : z; x = s*(HL + 1.0 + r*.8 + R()*.3); y = r*.34; }
      P.set([x, y, z], i*3); D.set([(i*5 + (i/14 | 0)*3) % 14, R(), .94 + R()*.1, R()], i*4); }
    g.setAttribute('at', new T.InstancedBufferAttribute(P, 3)); g.setAttribute('who', new T.InstancedBufferAttribute(D, 4)); g.instanceCount = N;
    if (!at0) this.cm = new T.ShaderMaterial({ uniforms:{ map:{ value:map }, tm:this.time, joy:this.joy, tint:{ value:new T.Color(1, 1, 1) } }, side:T.DoubleSide,
      vertexShader:`attribute vec3 at;attribute vec4 who;uniform float tm,joy;varying vec2 vu,v2;varying float vs,vm;
      void main(){ vec3 to=cameraPosition-at; float a=atan(to.x,to.z); float hop=joy>who.w*.9?1.:0.; float k=tm*(hop>.5?5.:2.6)+who.y*20.; float kk=hop>.5?k:k*.8,f0=floor(kk),on=step(.1,sin(tm*.35+who.y*30.)); float fr=hop>.5?4.+mod(f0,4.):on*(1.+mod(f0,3.)),f2=hop>.5?4.+mod(f0+1.,4.):on*(1.+mod(f0+1.,3.)); vm=smoothstep(.25,.75,fract(kk)); v2=vec2((mod(who.x,2.)*8.+f2+uv.x)/16.,(floor(who.x/2.)+1.-uv.y)/7.);
        vec3 p=position; p*=who.z; p.y+=hop*abs(sin(tm*7.+who.y*9.))*.16; vec3 w=at+vec3(cos(a)*p.x,p.y,-sin(a)*p.x); vu=vec2((mod(who.x,2.)*8.+fr+uv.x)/16.,(floor(who.x/2.)+1.-uv.y)/7.); vs=.82+.25*who.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader:`uniform sampler2D map;uniform vec3 tint;varying vec2 vu,v2;varying float vs,vm;void main(){ vec4 c=mix(texture2D(map,vu),texture2D(map,v2),vm); if(c.a<.5)discard; gl_FragColor=vec4(c.rgb*tint*vs,1.); #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`.replace('; #include', ';\n#include') });
    const m = new T.Mesh(g, this.cm); m.frustumCulled = false; if (at0) return m; this.g.add(m);
  }
  walls(on){ if (this.cage.visible === on && this.drawn === on) return; this.cage.visible = on; if (this.place) this.floor(this.place); }
  floor(p){ this.drawn = this.cage.visible;
    const S = 70, W = Math.round((HL*2 + 2.6)*S), H = Math.round((HW*2 + 1.1)*S), [c, g] = cnv(W, H), [o, q] = cnv(W, H), px = v => v*S;
    const tile = (g, im, n, a = 1) => { const s = W/n; g.globalAlpha = a; for (let y = 0; y*s < H; y++) for (let x = 0; x < n; x++) { g.save(); g.translate((x + .5)*s, (y + .5)*s); g.scale(x & 1 ? -1 : 1, y & 1 ? -1 : 1); g.drawImage(im, -s/2 - .5, -s/2 - .5, s + 1, s + 1); g.restore(); } g.globalAlpha = 1; };
    tile(g, this.conc, 5);
    q.fillStyle = p.a; q.fillRect(0, 0, W, H); q.translate(W/2, H/2);
    const arc = (x, r, a, b) => { q.beginPath(); q.arc(px(x), 0, px(r), a, b); };
    q.fillStyle = p.b; arc(0, 2.6, 0, 7); q.fill(); for (const s of [-1, 1]) { arc(s*HL, 4.2, 0, 7); q.fill(); }
    q.fillRect(-W/2, -H/2, px(1.32), H); q.fillRect(W/2 - px(1.32), -H/2, px(1.32), H);
    q.strokeStyle = p.line; q.lineWidth = px(.09); arc(0, 2.6, 0, 7); q.stroke(); for (const s of [-1, 1]) { arc(s*HL, 4.2, 0, 7); q.stroke(); q.beginPath(); q.moveTo(s*px(HL), -px(HW)); q.lineTo(s*px(HL), px(HW)); q.stroke(); }
    if (!this.drawn) for (const s of [-1, 1]) { q.beginPath(); q.moveTo(-px(HL), s*px(HW)); q.lineTo(px(HL), s*px(HW)); q.stroke(); } q.beginPath(); q.moveTo(0, -px(HW)); q.lineTo(0, px(HW)); q.stroke(); q.fillStyle = p.line; arc(0, .16, 0, 7); q.fill(); for (const s of [-1, 1]) { arc(s*(HL - 6), .1, 0, 7); q.fill(); }
    q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'destination-out'; tile(q, this.wear, 4, .20); q.globalCompositeOperation = 'source-over';
    g.drawImage(o, 0, 0); g.globalCompositeOperation = 'soft-light'; tile(g, this.paint, 3, .34); g.globalCompositeOperation = 'multiply'; for (const [x0, y0, x1, y1] of [[0, 0, 0, px(1.3)], [0, H, 0, H - px(1.1)]]) { const l = g.createLinearGradient(x0, y0, x1, y1); l.addColorStop(0, 'rgba(20,16,14,.75)'); l.addColorStop(1, 'rgba(20,16,14,0)'); g.fillStyle = l; g.fillRect(0, 0, W, H); }
    g.globalCompositeOperation = 'source-over'; this.floorMat.map?.dispose(); this.floorMat.map = tex(c, 1, 8); this.floorMat.map.flipY = true; this.floorMat.map.needsUpdate = true; this.floorMat.needsUpdate = true;
  }
  async go(p){
    const n = this.want = p.id, [sky, raw] = await Promise.all([img(`a/${p.id}.jpg`), bytes(`a/${p.id}.txt`)]); if (this.want !== n) return; this.place = p; this.floor(p);
    const b = new Uint8Array(raw), F = new Float32Array(256*128*4); for (let i = 0; i < b.length; i += 4) { const e = Math.pow(2, b[i+3] - 128)/255; F[i] = b[i]*e; F[i+1] = b[i+1]*e; F[i+2] = b[i+2]*e; F[i+3] = 1; }
    const et = new T.DataTexture(F, 256, 128, T.RGBAFormat, T.FloatType); et.mapping = T.EquirectangularReflectionMapping; et.flipY = false; for (let y = 0; y < 64; y++) for (let x = 0; x < 1024; x++) { const i = y*1024 + x, j = (127 - y)*1024 + x, t = F[i]; F[i] = F[j]; F[j] = t; } et.needsUpdate = true;
    const pm = new T.PMREMGenerator(this.r), rt = pm.fromEquirectangular(et); pm.dispose(); et.dispose(); this.env?.dispose(); this.env = rt; this.s.environment = rt.texture; this.s.environmentIntensity = p.fill; this.floorMat.roughness = p.night ? .5 : .8; this.floorMat.envMapIntensity = p.night ? 1.5 : 1; this.s.environmentRotation.y = p.spin;
    if (this.sky) { this.s.remove(this.sky); this.sky.material.map.dispose(); this.sky.geometry.dispose(); this.sky.material.dispose(); }
    const st = new T.Texture(sky); st.colorSpace = T.SRGBColorSpace; st.anisotropy = 4; st.needsUpdate = true; if (p.rad) { this.sky = new T.Mesh(new T.SphereGeometry(p.rad, 96, 64).scale(1, 1, -1), new T.MeshBasicMaterial({ map:st, depthWrite:false })); this.sky.position.y = p.h; const pv = tex(await img(`a/pave-${p.id}.webp`), 1, 8); pv.wrapS = pv.wrapT = T.RepeatWrapping; pv.repeat.set(22, 22); const d = new T.Mesh(new T.CircleGeometry(p.disc, 64).rotateX(-Math.PI/2), new T.MeshBasicMaterial({ map:pv, toneMapped:false })); d.material.color.setScalar(p.dim); d.position.y = -p.h - .01; this.sky.add(d); } else { this.sky = new GroundedSkybox(st, p.h*2.2, 60, 64); this.sky.position.y = p.h*2.2 - .02; } this.sky.rotation.y = p.spin; this.sky.material.toneMapped = false; this.sky.material.color.setScalar(p.dim); this.sky.renderOrder = -5; this.s.add(this.sky); this.g.visible = true; this.s.background = null;
    this.sun.color.set(p.key[0]); this.sun.intensity = p.key[1]; this.sun.position.set(...p.key[2]); this.r.toneMappingExposure = p.exp*1.16; this.lamps.visible = !!p.lamps; this.cm.uniforms.tint.value.set(p.night ? '#c4b7a4' : '#ffffff').multiplyScalar(p.night ? .9 : 1.05); this.wallMat.color.set(p.night ? '#d8d4cc' : '#ffffff');
  }
  away(){ this.g.visible = false; if (this.sky) this.sky.visible = false; }
  back2(){ this.g.visible = true; this.s.background = null; if (this.sky) this.sky.visible = true; const p = this.place; if (!p) return; this.s.environment = this.env.texture; this.s.environmentIntensity = p.fill; this.s.environmentRotation.y = p.spin; this.sun.color.set(p.key[0]); this.sun.intensity = p.key[1]; this.r.toneMappingExposure = p.exp*1.16; }
  hit(side, y, z, k){ this.net[side > 0 ? 1 : 0].value.set(side*k, y, z, this.time.value); }
}
