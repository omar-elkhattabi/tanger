// Running, walking, backing and side-stepping: the professional recordings, played at the pace the man is really moving. Nothing bends a joint by hand.
import { A, Pose } from "./people.js";
const hyp = Math.hypot, clamp = (v, a, b) => v < a ? a : v > b ? b : v, ez = k => k*k*(3 - 2*k), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), sm = (a, b, x) => ez(clamp((x - a)/(b - a), 0, 1));
const LOOPS = ['m_idle', 'm_walk', 'm_jog', 'm_run', 'm_sprint', 'm_back', 'm_walkback', 'm_sl', 'm_sr', 'm_swl', 'm_swr'];
const qmul = (a, b) => [a[0]*b[3] + a[3]*b[0] + a[1]*b[2] - a[2]*b[1], a[1]*b[3] + a[3]*b[1] + a[2]*b[0] - a[0]*b[2], a[2]*b[3] + a[3]*b[2] + a[0]*b[1] - a[1]*b[0], a[3]*b[3] - a[0]*b[0] - a[1]*b[1] - a[2]*b[2]];
// what is left of the old pose melts away while the new movement plays on underneath: no frozen blends, no jumps
export class Melt {
  constructor(){ this.q = new Float32Array(88); this.r = new Float32Array(3); this.T = 0; this.t = 9; }
  start(from, to, T){ for (let k = 0; k < 88; k += 4) { const i = [-to.q[k], -to.q[k+1], -to.q[k+2], to.q[k+3]], o = qmul(i, from.q.subarray(k, k + 4)), s = o[3] < 0 ? -1 : 1; for (let m = 0; m < 4; m++) this.q[k+m] = o[m]*s; } for (let m = 0; m < 3; m++) this.r[m] = from.root[m] - to.root[m]; this.T = T; this.t = 0; }
  apply(P, dt){ if (this.t >= this.T) return; this.t += dt; const u = clamp(this.t/this.T, 0, 1), w = 1 - u*u*u*(u*(6*u - 15) + 10); if (w < .001) return; for (let k = 0; k < 88; k += 4) { const a = 2*Math.acos(clamp(this.q[k+3], -1, 1)), s0 = Math.sin(a/2); if (s0 < 1e-4) continue; const s = Math.sin(a*w/2)/s0, r = qmul(P.q.subarray(k, k + 4), [this.q[k]*s, this.q[k+1]*s, this.q[k+2]*s, Math.cos(a*w/2)]); for (let m = 0; m < 4; m++) P.q[k+m] = r[m]; } for (let m = 0; m < 3; m++) P.root[m] += this.r[m]*w; }
}
const mixOf = (v, rel) => {
  const W = {}, add = (k, w) => { if (w > 0) W[k] = (W[k] || 0) + w; }, c = Math.cos(rel), s = Math.sin(rel), f = Math.max(0, c), b = Math.max(0, -c), l = Math.max(0, s), r = Math.max(0, -s), F = f*f, B = b*b, L = l*l, R = r*r;
    const idle = 1 - sm(.12, .9, v), mv = 1 - idle, jog = sm(1.25, 2.1, v), run = clamp((v - 2.0)/3.1, 0, 1), spr = .6*sm(5.2, 7, v), q = sm(1.6, 3, v);
    add('m_idle', idle); add('m_walk', mv*F*(1 - jog)); add('m_jog', mv*F*jog*(1 - run)); add('m_run', mv*F*jog*run*(1 - spr)); add('m_sprint', mv*F*jog*run*spr);
    add('m_walkback', mv*B*(1 - q)); add('m_back', mv*B*q); add('m_swl', mv*L*(1 - q)); add('m_sl', mv*L*q); add('m_swr', mv*R*(1 - q)); add('m_sr', mv*R*q);
    return W; };
// how far one stride of this exact blend really carries a man, read off his planted boot
const TAB = {}; const reach1 = (v, rel) => { const W = mixOf(v, rel), P = new Pose(), N = 60, X = []; let S = 0; for (const k in W) if (k !== 'm_idle') S += W[k]; if (!S) return 1.5;
  for (let i = 0; i < N; i++) { P.begin(); for (const k in W) if (k !== 'm_idle') { const C = A.clip[k]; P.add(k, C.lf + (i/N)/C.ns*(C.n - 1), W[k]/S); } P.end(); P.fk(); X.push([17, 21].map(j => { const t = P.at(j), a = P.at(j - 1); return [t[0], t[2], Math.min(t[1] - .019, a[1] - .118)]; })); }
  const sn = Math.sin(rel), cs = Math.cos(rel), D = []; for (const f of [0, 1]) { const lo = Math.min(...X.map(x => x[f][2])); for (let i = 0; i < N; i++) { const a = X[i][f], b = X[(i + 1) % N][f]; if (a[2] < lo + .02 && b[2] < lo + .02) D.push(-((b[0] - a[0])*sn + (b[1] - a[1])*cs)*N); } }
  D.sort((x, y) => x - y); return Math.max(.7, D[D.length >> 1] || 1.5); };
const strideOf = (v, rel) => { const q = Math.min(28, Math.max(1, v*4)), i = Math.floor(q), f = q - i, r = ((Math.round(rel/(Math.PI/8)) % 16) + 16) % 16, g = j => TAB[j*16 + r] ??= reach1(j/4, r*Math.PI/8); return g(i)*(1 - f) + g(Math.min(28, i + 1))*f; };
export class Gait {
  constructor(seed){ this.w = {}; for (const k of LOOPS) this.w[k] = k === 'm_idle' ? 1 : 0; this.ph = seed*.37 % 3; this.idle = seed*41; this.v = 0; this.rel = 0; this.lean = 0; this.roll = 0; this.px = 0; this.pz = 0; this.stop = null; this.fast = 0; }
  // speed v (metres a second at this man's own size), rel = travel against where he faces
  pose(P, p, dt, sc, o = {}){
    const V = hyp(p.vx, p.vz)/sc; this.v += (V - this.v)*Math.min(1, 16*dt); const v = this.v, ta = V > .35 ? wrap(Math.atan2(p.vx, p.vz) - p.a) : this.rel*.98; this.rel = wrap(this.rel + wrap(ta - this.rel)*Math.min(1, 12*dt));
    const W = mixOf(v, this.rel), mv = 1 - (W.m_idle || 0);
    const e = Math.min(1, 11*dt); let S = 0, st = 0, sw = 0; for (const k of LOOPS) { this.w[k] += ((W[k] || 0) - this.w[k])*e; if (this.w[k] < .002) this.w[k] = 0; S += this.w[k]; }
    st = strideOf(v, this.rel); this.stride = st; let go = Math.max(v, .2*mv)*dt/st; if (o.touch != null && v > 1) { let d = .41 + (o.touch - 4.71)/6.283 - this.ph; d -= Math.round(d); go += clamp(d*4*dt, -.28*go, .28*go); } this.ph = (this.ph + go + 3) % 3; this.idle += dt*30;
    P.begin(); for (const k of LOOPS) if (this.w[k]) { const C = A.clip[k]; P.add(k, k === 'm_idle' ? this.idle : C.lf + (this.ph % C.ns)/C.ns*(C.n - 1), this.w[k]/S); } P.end();
    // he leans from the ground up, like a cyclist: into the bend and into the push, as much as the real forces ask for
    const ax = (p.vx - this.px)/Math.max(dt, .004), az = (p.vz - this.pz)/Math.max(dt, .004); this.px = p.vx; this.pz = p.vz; const fa = ax*Math.sin(p.a) + az*Math.cos(p.a), sa = ax*Math.cos(p.a) - az*Math.sin(p.a);
    this.lean += (clamp(Math.atan(fa/9.8)*.30, -.16, .17) - this.lean)*Math.min(1, 6*dt); this.roll += (clamp(Math.atan(sa/9.8)*.55, -.36, .36)*Math.min(1, v/3) - this.roll)*Math.min(1, 7*dt);
    return v; }
  tilt(P){ const x = this.lean, z = -this.roll; if (Math.abs(x) + Math.abs(z) < .003) return; P.fk(); const Y = [16, 20].map(j => P.at(j)[1]), h = P.root[1]; P.turn(0, x, 0, z); P.root[0] += -Math.sin(z)*h; P.root[2] += Math.sin(x)*h; P.root[1] = h*Math.cos(x)*Math.cos(z); P.turn(4, -x*.5, 0, -z*.45); P.turn(5, -x*.3, 0, -z*.35); P.fk(); [16, 20].forEach((j, i) => { const a = P.at(j); a[1] = Y[i]; P.reach(j - 2, a, 1); }); }
}
// a boot on the floor stays where it was put
export class Plant {
  constructor(){ this.k = [{ x:0, z:0, l:null }, { x:0, z:0, l:null }]; }
  apply(P, p, dt, sc, on, max = .20){
    P.fk(); const c = Math.cos(p.a), s = Math.sin(p.a); let lo = 9; for (const j of [16, 20]) lo = Math.min(lo, P.at(j)[1] - .118, P.at(j + 1)[1] - .019); if (lo < 0) { P.root[1] -= lo; P.fk(); }
    for (const h of [0, 1]) { const j = h ? 20 : 16, k = this.k[h], a = P.at(j), t = P.at(j + 1), low = Math.min(a[1] - .118, t[1] - .019), wx = p.x + (t[0]*c + t[2]*s)*sc, wz = p.z + (-t[0]*s + t[2]*c)*sc; k.on = on && low < (k.on ? .030 : .014);
      // dragged too far: he picks the boot up and puts it down again, he never skates on it
      const go = () => { k.l = null; k.r = [k.x, k.z]; k.rt = 0; }, fade = () => { if (!k.r) { k.x = k.z = 0; return; } k.rt += dt; const u = clamp(k.rt/.24, 0, 1), w = 1 - u*u*u*(u*(6*u - 15) + 10); k.x = k.r[0]*w; k.z = k.r[1]*w; if (u >= 1) k.r = null; };
      if (k.up > 0) { k.up -= dt; fade(); } else if (k.on) { if (!k.l) { k.l = [wx + k.x, wz + k.z]; k.r = null; } k.x = k.l[0] - wx; k.z = k.l[1] - wz; if (hyp(k.x, k.z) > max) { k.up = .24; go(); } } else { if (k.l) go(); fade(); }
      const lift = k.up > 0 ? .05*Math.sin(Math.PI*k.up/.24)**2 : 0;
      if (hyp(k.x, k.z) > .002 || lift) P.reach(h ? 18 : 14, [a[0] + (k.x*c - k.z*s)/sc, a[1] + lift, a[2] + (k.x*s + k.z*c)/sc], 1); } }
}
