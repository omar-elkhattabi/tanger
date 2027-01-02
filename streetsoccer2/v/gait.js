// Running, walking, backing and side-stepping: the professional recordings, played at the pace the man is really moving. Nothing bends a joint by hand.
import { A, Pose } from "./people.js";
const hyp = Math.hypot, clamp = (v, a, b) => v < a ? a : v > b ? b : v, ez = k => k*k*(3 - 2*k), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), sm = (a, b, x) => ez(clamp((x - a)/(b - a), 0, 1));
const LOOPS = ['m_idle', 'm_ready', 'm_walk', 'm_jogA', 'm_jogB', 'm_run', 'm_sprint', 'm_L_Dribble', 'm_back', 'm_walkback', 'm_sl', 'm_sr', 'm_swl', 'm_swr', 'm_L_RunDiagonal', 'm_L_RunDiagonal~', 'm_L_GkSidestep', 'm_L_GkSidestep~'], STILL = { m_idle:1, m_ready:1 };
const qmul = (a, b) => [a[0]*b[3] + a[3]*b[0] + a[1]*b[2] - a[2]*b[1], a[1]*b[3] + a[3]*b[1] + a[2]*b[0] - a[0]*b[2], a[2]*b[3] + a[3]*b[2] + a[0]*b[1] - a[1]*b[0], a[3]*b[3] - a[0]*b[0] - a[1]*b[1] - a[2]*b[2]];
// the old movement carries on for a moment under its own speed while the new one takes over, so nothing stops dead and nothing jumps
export class Melt {
  constructor(){ this.o = new Pose(); this.w = new Float32Array(66); this.rv = new Float32Array(3); this.T = 0; this.t = 9; this.b = new Pose(); }
  start(last, prev, dt, T){ this.o.copy(last); for (let j = 0; j < 22; j++) { const k = j*4, a = last.q, b = prev ? prev.q : last.q, r = qmul([-b[k], -b[k+1], -b[k+2], b[k+3]], [a[k], a[k+1], a[k+2], a[k+3]]), s = r[3] < 0 ? -1 : 1, l = hyp(r[0], r[1], r[2]), an = 2*Math.atan2(l, r[3]*s), f = l > 1e-6 ? s*Math.min(14, an/Math.max(dt, .004))/l : 0; for (let m = 0; m < 3; m++) this.w[j*3+m] = r[m]*f; } for (let m = 0; m < 3; m++) this.rv[m] = prev ? clamp((last.root[m] - prev.root[m])/Math.max(dt, .004), -2, 2) : 0; this.T = T; this.t = 0; }
  apply(P, dt){ if (this.t >= this.T) return; this.t += dt; const u = clamp(this.t/this.T, 0, 1), w = 1 - u*u*u*(u*(6*u - 15) + 10); if (w < .001) return; const d = .07*(1 - Math.exp(-this.t/.07)), B = this.b; for (let j = 0; j < 22; j++) { const k = j*4, x = this.w[j*3]*d, y = this.w[j*3+1]*d, z = this.w[j*3+2]*d, a = hyp(x, y, z), s = a > 1e-6 ? Math.sin(a/2)/a : .5, r = qmul(this.o.q.subarray(k, k + 4), [x*s, y*s, z*s, Math.cos(a/2)]); for (let m = 0; m < 4; m++) B.q[k+m] = r[m]; } for (let m = 0; m < 3; m++) B.root[m] = this.o.root[m] + this.rv[m]*d; P.mix(B, w); }
}
const mixOf = (v, rel, kind = 0) => {
  const W = {}, add = (k, w) => { if (w > .001) W[k] = (W[k] || 0) + w; }, still = 1 - sm(.12, .9, v), mv = 1 - still; add('m_idle', still);
  // the six ways he can be moving; between two of them he is a mix of just those two
  const a = Math.abs(rel)/(Math.PI/4), L = rel > 0, dg = sm(1.2, 2.2, v)*(1 - sm(4.4, 5.6, v)), F = a < 1 ? 1 - ez(a) : 0, D = a < 1 ? ez(a) : a < 2 ? 1 - ez(a - 1) : 0, S = a >= 1 && a < 2 ? ez(a - 1) : a >= 2 ? 1 - ez(clamp((a - 2)/2, 0, 1)) : 0, B = a >= 2 ? ez(clamp((a - 2)/2, 0, 1)) : 0, q = sm(1.6, 3, v);
  const f = mv*(F + D*(1 - dg)*(a < 1.4 ? 1 : 0)), d = mv*D*dg, side = mv*(S + D*(1 - dg)*(a < 1.4 ? 0 : 1)), b = mv*B;
  // forwards: walk, two paces of jog, run, sprint
  const jA = sm(1.2, 1.9, v), jB = clamp((v - 2.04)/1.25, 0, 1), rn = clamp((v - 3.29)/1.97, 0, 1), sp = .6*sm(5.3, 7, v), dr = kind === 1 ? .85*(1 - sm(2.9, 4.3, v))*jA : 0;
  add('m_walk', f*(1 - jA)); add('m_L_Dribble', f*dr); add('m_jogA', f*jA*(1 - jB)*(1 - dr/(jA || 1))); add('m_jogB', f*jA*jB*(1 - rn)*(1 - dr/(jA || 1))); add('m_run', f*jA*rn*(1 - sp)*(1 - dr/(jA || 1))); add('m_sprint', f*jA*rn*sp);
  add(L ? 'm_L_RunDiagonal~' : 'm_L_RunDiagonal', d); if (kind === 2) add(L ? 'm_L_GkSidestep~' : 'm_L_GkSidestep', side); else { add(L ? 'm_swl' : 'm_swr', side*(1 - q)); add(L ? 'm_sl' : 'm_sr', side*q); }
  add('m_walkback', b*(1 - q)); add('m_back', b*q); return W; };
// how far one stride of this exact blend really carries a man, read off his planted boot
const TAB = {}; const reach1 = (v, rel, kind) => { const W = mixOf(v, rel, kind), P = new Pose(), N = 60, X = []; let S = 0; for (const k in W) if (!STILL[k]) S += W[k]; if (!S) return 1.5;
  for (let i = 0; i < N; i++) { P.begin(); for (const k in W) if (!STILL[k]) { const C = A.clip[k]; P.add(k, C.lf + (i/N)/C.ns*(C.n - 1), W[k]/S); } P.end(); P.fk(); X.push([17, 21].map(j => { const t = P.at(j), a = P.at(j - 1); return [t[0], t[2], Math.min(t[1] - .019, a[1] - .118)]; })); }
  const sn = Math.sin(rel), cs = Math.cos(rel), D = []; for (const f of [0, 1]) { const lo = Math.min(...X.map(x => x[f][2])); for (let i = 0; i < N; i++) { const a = X[i][f], b = X[(i + 1) % N][f]; if (a[2] < lo + .02 && b[2] < lo + .02) D.push(-((b[0] - a[0])*sn + (b[1] - a[1])*cs)*N); } }
  D.sort((x, y) => x - y); return Math.max(.7, D[D.length >> 1] || 1.5); };
const strideOf = (v, rel, kind) => { const q = Math.min(28, Math.max(1, v*4)), i = Math.floor(q), f = q - i, r = ((Math.round(rel/(Math.PI/8)) % 16) + 16) % 16, g = j => TAB[kind*4096 + j*16 + r] ??= reach1(j/4, wrap(r*Math.PI/8), kind); return g(i)*(1 - f) + g(Math.min(28, i + 1))*f; };
export class Gait {
  constructor(seed){ this.w = {}; for (const k of LOOPS) this.w[k] = k === 'm_idle' ? 1 : 0; this.ph = seed*.37 % 6; this.idle = seed*41; this.v = 0; this.rel = 0; this.lean = 0; this.roll = 0; this.px = 0; this.pz = 0; this.stop = null; this.fast = 0; }
  // speed v (metres a second at this man's own size), rel = travel against where he faces
  pose(P, p, dt, sc, o = {}){
    const V = hyp(p.vx, p.vz)/sc; this.v += (V - this.v)*Math.min(1, 16*dt); const v = this.v, ta = V > .35 ? wrap(Math.atan2(p.vx, p.vz) - p.a) : this.rel*.98; this.rel = wrap(this.rel + wrap(ta - this.rel)*Math.min(1, 12*dt));
    const kind = o.kind || 0, W = mixOf(v, this.rel, kind), mv = 1 - (W.m_idle || 0); this.near = (this.near || 0) + ((o.near || 0) - (this.near || 0))*Math.min(1, 3*dt); if (W.m_idle) { W.m_ready = W.m_idle*this.near; W.m_idle -= W.m_ready; }
    const e = Math.min(1, 11*dt); let S = 0, st = 0, sw = 0; for (const k of LOOPS) { this.w[k] += ((W[k] || 0) - this.w[k])*e; if (this.w[k] < .002) this.w[k] = 0; S += this.w[k]; }
    st = strideOf(v, this.rel, kind); this.stride = st; let go = Math.max(v, .2*mv)*dt/st; if (o.touch != null && v > 1) { let d = .41 + (o.touch - 4.71)/6.283 - this.ph; d -= Math.round(d); go += clamp(d*4*dt, -.28*go, .28*go); } this.ph = (this.ph + go + 6) % 6; this.idle += dt*30;
    P.begin(); for (const k of LOOPS) if (this.w[k]) { const C = A.clip[k]; P.add(k, STILL[k] ? this.idle : C.lf + (this.ph % C.ns)/C.ns*(C.n - 1), this.w[k]/S); } P.end();
    // he leans from the ground up, like a cyclist: into the bend and into the push, as much as the real forces ask for
    const ax = (p.vx - this.px)/Math.max(dt, .004), az = (p.vz - this.pz)/Math.max(dt, .004); this.px = p.vx; this.pz = p.vz; const fa = ax*Math.sin(p.a) + az*Math.cos(p.a), sa = ax*Math.cos(p.a) - az*Math.sin(p.a);
    this.lean += (clamp(Math.atan(fa/9.8)*.30, -.16, .17) - this.lean)*Math.min(1, 6*dt); this.roll += (clamp(Math.atan(sa/9.8)*.55, -.36, .36)*Math.min(1, v/3) - this.roll)*Math.min(1, 7*dt);
    return v; }
  // lean comes from the ground up; with the ball, and in a turn, he also sits lower and gets his chest over it, with both boots left where the recording put them
  tilt(P, dt, low = 0){ this.sit = (this.sit || 0) + (low - (this.sit || 0))*Math.min(1, 5*dt); const x = this.lean, z = -this.roll, c = this.sit; if (Math.abs(x) + Math.abs(z) + c < .003) return; P.fk(); const F = [16, 20].map(j => P.at(j)), h = P.root[1]; P.turn(0, x, 0, z); P.root[0] += -Math.sin(z)*h; P.root[2] += Math.sin(x)*h; P.root[1] = h*Math.cos(x)*Math.cos(z) - c*.75; P.turn(1, c*1.1, 0, 0); P.turn(2, c*.9, 0, 0); P.turn(4, -x*.5 - c*.5, 0, -z*.45); P.turn(5, -x*.3 - c*.3, 0, -z*.35); P.fk(); [16, 20].forEach((j, i) => { const a = P.at(j); a[1] = F[i][1]; P.reach(j - 2, a, 1); }); }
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
      const lift = k.up > 0 ? .06*Math.sin(Math.PI*Math.pow(1 - k.up/.24, .55)) : 0;
      if (hyp(k.x, k.z) > .002 || lift) P.reach(h ? 18 : 14, [a[0] + (k.x*c - k.z*s)/sc, a[1] + lift, a[2] + (k.x*s + k.z*c)/sc], 1); } }
}
