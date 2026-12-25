// A basketball player in motion: recorded runs, slides, shots and layups, with hands that really meet the ball.
import { A, Pose } from './people.js';
import { REL, RIM } from './hoops.js';
const LO = ['idle', 'walk', 'jog', 'run', 'sprint'], V = [0, 1.15, 2.7, 4.1, 6.4], hyp = Math.hypot, clamp = (v, a, b) => v < a ? a : v > b ? b : v, ez = k => k*k*(3 - 2*k), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), LA = 7, RA = 11, LL = 14, RL = 18;
export class HMover {
  constructor(h, seed){ this.h = h; this.seed = seed; this.ph = seed*.37 % 1; this.v = 0; this.idle = seed*13; this.hips = this.lean = this.roll = this.low = this.gw = this.yaw = this.lx = this.lz = this.sp = this.act = this.fade = this.dw = 0; this.key = 'run'; this.prev = new Pose(); this.tmp = new Pose(); this.foot = [0, .5]; }
  local(p, x, y, z){ const s = this.h.g.scale.x, dx = (x - p.x)/s, dz = (z - p.z)/s, c = Math.cos(p.a), n = Math.sin(p.a); return [dx*c - dz*n, y/s, dx*n + dz*c]; }
  clip(P, name, f, w){ const T = this.tmp; T.begin(); T.add(name, f, 1); T.end(); P.mix(T, clamp(w, 0, 1)); }
  update(g, p, dt){
    const P = this.h.pose, S = p.st, b = g.b, has = b.own === p.id, sc = this.h.g.scale.x, v = this.v += (hyp(p.vx, p.vz) - this.v)*Math.min(1, 14*dt), air = (p.y || 0)/sc, SK = S?.k; P.begin();
    let key = 'run'; if (S && !['pass', 'steal'].includes(SK)) key = SK; else if (p.cel && g.ph === 'goal') key = 'cel'; else if (p.beat && p.stun) key = 'beat'; if (key !== this.key) { this.prev.copy(this.last || P); this.fade = 1; this.key = key; this.act = 0; } this.act += dt; this.fade = Math.max(0, this.fade - dt*(key === 'run' ? 5 : 9));
    // running, in whichever direction the hips point
    let rel = v > .4 ? wrap(Math.atan2(p.vx, p.vz) - p.a) : 0, back = 1; const dir = rel; if (Math.abs(rel) > 1.75) { rel = wrap(rel + Math.PI); back = -1; } this.hips += (clamp(rel, -1.15, 1.15) - this.hips)*Math.min(1, 10*dt);
    let i = 0; while (i < 3 && v > V[i+1]) i++; const k = clamp((v - V[i])/(V[i+1] - V[i]), 0, 1), ca = A.clip[LO[i]], cb = A.clip[LO[i+1]], cyc = c => c.name === 'idle' ? 0 : (c.n - 1)/30, D0 = i ? ca.sp*sc*cyc(ca) : cb.sp*sc*cyc(cb), D1 = cb.sp*sc*cyc(cb); this.ph = (this.ph + back*v*dt/Math.max(.6, (D0 + (D1 - D0)*k)*(i > 2 ? 1.18 : 1)) + 1) % 1; this.idle += dt*30;
    const at = c => c.name === 'idle' ? this.idle : (this.ph + c.lf/(c.n - 1))*(c.n - 1); P.add(LO[i], at(ca), 1 - k); P.add(LO[i+1], at(cb), k); P.end();
    const bd = hyp(b.x - p.x, b.z - p.z), q = Math.atan2(b.x - p.x, b.z - p.z) - p.a, run = key === 'run' || ['cross', 'behind', 'spin', 'step', 'hesi', 'fake'].includes(SK), dr = has && !p.held && run;
    // stances: the recorded defensive slide, the low handle
    const gw = run && p.guard && !has && v < 5 ? (p.guard > .8 ? 1 : .6)*clamp((5 - v)/.8, 0, 1) : 0; this.gw += (gw - this.gw)*Math.min(1, 8*dt); if (this.gw > .02) this.clip(P, 'guard', 40 + 9*Math.sin(this.idle*.045 + this.seed), this.gw);
    const dw = dr ? clamp((3.6 - v)/2, 0, 1) : 0; this.dw += (dw - this.dw)*Math.min(1, 8*dt); if (this.dw > .02) this.clip(P, 'handle', 26 + 16*Math.sin(this.idle*.05), this.dw*.8);
    const low = dr ? (S ? .15 : v < 5 ? .07 : .04) : has ? .06 : run ? .03 : 0; this.low += (low - this.low)*Math.min(1, 8*dt);
    const ax = (p.vx - this.lx)/Math.max(dt, .004), az = (p.vz - this.lz)/Math.max(dt, .004); this.lx = p.vx; this.lz = p.vz; const fa = ax*Math.sin(p.a) + az*Math.cos(p.a), sa = ax*Math.cos(p.a) - az*Math.sin(p.a); this.lean += (clamp(fa*.012, -.2, .2) - this.lean)*Math.min(1, 6*dt); this.roll += (clamp(sa*.017, -.32, .32) - this.roll)*Math.min(1, 7*dt);
    const loco = 1 - this.gw; if (run) { P.turn(0, 0, this.hips*loco, 0); P.turn(1, 0, -this.hips*.45*loco, 0); P.turn(2, 0, -this.hips*.3*loco, 0); P.turn(3, 0, -this.hips*.25*loco, 0); P.turn(0, this.lean + .03*loco + (dr ? .06 : 0), 0, -this.roll); P.turn(1, 0, 0, this.roll*.3); }
    P.root[1] -= this.low;
    // whole-body actions
    if (SK === 'jumper') { const r = S.rel, t = S.t, f = S.done ? 18 + (t - r)*29 : 18 - (REL - Math.min(t, REL))*33; this.clip(P, 'jumper', Math.min(40, f), clamp(t/.1, 0, 1)); if (S.fade) P.turn(0, -.14*Math.sin(Math.PI*clamp(t/.9, 0, 1)), 0, 0); }
    else if (SK === 'layup' || SK === 'dunk' || SK === 'oop') { const r = SK === 'oop' ? S.at : S.rel, t = S.t, f = t < r ? 25 - (r - t)*31 : 25 + (t - r)*26; const w = SK === 'oop' ? clamp((t - r*.25)/.15, 0, 1) : clamp(t/.12, 0, 1); this.clip(P, 'layup', clamp(f, 0, 43), w); if (SK !== 'layup' && air > .1) { const w2 = clamp(air/.4, 0, 1); P.turn(RL, .5*w2, 0, 0); P.turn(RL + 1, .9*w2, 0, 0); P.turn(LL + 1, .55*w2, 0, 0); } }
    else if (SK === 'jump') { const u = clamp(S.t/.14, 0, 1)*clamp((S.d - S.t)/.14, 0, 1), dip = Math.sin(Math.PI*clamp(S.t/.2, 0, 1))*.12; P.root[1] -= dip; const w = clamp(air/.25, 0, 1); for (const a of [LL, RL]) { P.turn(a, -.18*w, 0, 0); P.turn(a + 1, .5*w, 0, 0); } P.turn(1, -.08*w, 0, 0); this.up = u; }
    else if (key === 'cel') { const n = p.id === g.scorer ? ['cel0', 'cel1', 'cel3'][(this.seed + g.sc[0]) % 3] : 'clap', C = A.clip[n], f = this.act*30; P.begin(); P.add(n, f % C.n, 1); P.end(); }
    else if (key === 'beat' && p.beat === 'fall') { const k = p.stun > .7 ? ez((.95 - p.stun)/.25) : ez(clamp(p.stun/.5, 0, 1)); P.turn(0, -.75*k, 0, .35*k); P.root[1] = P.root[1]*(1 - k) + .24*k; for (const a of [LL, RL]) P.turn(a, -.5*k, 0, 0); P.fk(); for (const h of [1, -1]) P.reach(h > 0 ? LA : RA, [h*.40, .08, -.42], k, [h, .2, -.6]); }
    else if (key === 'beat') { const k = clamp(p.stun/.5, 0, 1), s = -(p.beatS || 1); P.turn(0, -.12*k, 0, s*.30*k); P.turn(1, 0, s*.4*k, 0); P.root[1] -= .06*k; }
    if (p.home !== undefined && p.home === 1) P.turn(0, 0, .15, 0); P.root[1] += air; P.fk();
    // feet
    if ((run || key === 'beat') && p.beat !== 'fall' && air < .02) { const s = 1 - Math.min(1, v/7)*.5, w = this.gw, Q = [P.at(16), P.at(20)]; this.sp = (this.sp + v*dt/sc/(4*(.13 + .045*v))) % 1; const amp = Math.min(.34, .13 + .045*v)*clamp(v/.5, 0, 1), dx = Math.sin(dir), dz = Math.cos(dir);
      for (const f of [0, 1]) { const sg = f ? -1 : 1, y0 = Q[f][1] - .118; let t = [Q[f][0] + sg*this.low*.8, Math.max(.118, .118 + y0 + this.low*s), Q[f][2]]; if (w > .02) { const u = (this.sp + f*.5) % 1, m = u < .5 ? 1 - 4*u : -1 + 4*(u - .5), up = u < .5 ? 0 : Math.sin(Math.PI*(u - .5)*2)*.10*clamp(v/.6, 0, 1); const G = [sg*.31 + dx*m*amp, .118 + up, .02 + sg*.05 + dz*m*amp]; t = t.map((a, j) => a + (G[j] - a)*w); }
        const h = P.at(f ? RL : LL), kn = P.at(f ? RL + 1 : LL + 1), hy = this.hips*loco; P.reach(f ? RL : LL, t, 1, [kn[0] - h[0] + sg*(.05 + .25*w) + .22*Math.sin(hy), kn[1] - h[1], kn[2] - h[2] + .22*Math.cos(hy) + .1*w]); } }
    this.hands(P, g, p, S, SK, has, dr, v, air, dt);
    // eyes: on the rim when shooting, else on the ball or the man
    if (key !== 'cel' && !(SK === 'dunk')) { let y, t; if (has && (SK === 'jumper' || p.held || SK === 'layup')) { y = wrap(Math.atan2(-p.x, -p.z) - p.a); t = -.12; } else if (has) { y = .15*Math.sin(this.idle*.02); t = .02; } else { y = wrap(q); t = clamp((1.5 - b.y)*.25/Math.max(.8, bd), -.35, .3); } y = clamp(y, -1.1, 1.1); this.yaw += (y - this.yaw)*Math.min(1, 8*dt); P.turn(4, t*.5, this.yaw*.35, 0); P.turn(5, t*.5, this.yaw*.45, 0); }
    if (this.fade > 0) P.mix(this.prev, ez(this.fade)); (this.last ||= new Pose()).copy(P); this.h.g.position.set(p.x, .012, p.z); this.h.g.rotation.y = p.a; this.h.write(P);
  }
  hands(P, g, p, S, SK, has, dr, v, air, dt){
    const b = g.b, L = this.local(p, b.x, b.y, b.z), two = (dx, w = 1, dy = -.02, back = .10) => { P.reach(RA, [L[0] - dx, L[1] + dy, L[2] - back], w, [-.7, -.7, -.4]); P.reach(LA, [L[0] + dx, L[1] + dy, L[2] - back], w, [.7, -.7, -.4]); };
    if (p.home !== undefined) { if (p.home === 1) P.reach(RA, [L[0] - .13, L[1] + .02, L[2] + .02], 1, [-1, .1, -.5]); else if (p.home === 0) { P.reach(RA, [.10, 1.13, .19], 1, [-1, -.5, -.1]); P.reach(LA, [-.06, 1.20, .16], 1, [1, -.5, -.1]); } return; }
    if (has && SK === 'jumper' && !S.done) { const w = clamp(S.t/.1, 0, 1), up = clamp((S.t - .12)/.2, 0, 1); P.reach(RA, [L[0] - .05 + .02*up, L[1] - .10*up - .02, L[2] - .10 - .02*up], w, [-.5, -.5 + .4*up, .4]); P.reach(LA, [L[0] + .13, L[1] - .04, L[2] - .03], w, [1, -.5, .1]); }
    else if (has && (SK === 'layup' || SK === 'dunk') && !S.done) { const k = clamp(S.t/S.rel, 0, 1), w = clamp(S.t/.08, 0, 1); P.reach(RA, [L[0], L[1] - .10, L[2] - .10], w, [-.6, .1, .3]); if (S.two || k < .55) P.reach(LA, [L[0] + .13, L[1] - .02, L[2] - .04], S.two ? w : w*clamp((.55 - k)/.15, 0, 1), [.8, -.3, .2]); }
    else if ((SK === 'dunk' || SK === 'oop') && S.done) { const r = SK === 'dunk' ? S.rel : S.at, u = S.t - r, w = clamp((.34 - u)/.12, 0, 1), R = this.local(p, 0, RIM + .02, .18); if (w > 0) { P.reach(RA, [R[0] - .04, R[1], R[2]], w, [-.6, .1, .3]); if (S.two) P.reach(LA, [R[0] + .14, R[1], R[2]], w, [.8, 0, .3]); } }
    else if (SK === 'oop') { const w = clamp((S.t - S.at*.55)/(S.at*.4), 0, 1); if (w > 0) P.reach(RA, [L[0], Math.min(L[1] - .06, 2.5 + air), L[2] - .08], w, [-.6, .1, .3]); }
    else if (SK === 'pass') { const w = clamp((S.d - S.t)/.14, 0, 1); if (has && !S.done) two(.12); else { const e = [0, p.h*.74/this.h.g.scale.x, .62]; P.reach(RA, [-.10, e[1], e[2]], w, [-.7, -.7, 0]); P.reach(LA, [.10, e[1], e[2]], w, [.7, -.7, 0]); } }
    else if (SK === 'jump') { const w = this.up || 0, h = clamp(L[1], 1.7, 2.32) + air*.5, x = clamp(L[0], -.5, .5), z = clamp(L[2], .05, .5); P.reach(RA, [x - .10, Math.min(h, 2.33 + air), z], w, [-.6, 0, .2]); P.reach(LA, [x + .14, Math.min(h - .12, 2.2 + air), z], w*.85, [.6, 0, .2]); }
    else if (SK === 'steal') { const w = Math.sin(Math.PI*clamp(S.t/S.d, 0, 1)), a = L[0] > 0 ? LA : RA; P.reach(a, [clamp(L[0], -.7, .7), clamp(L[1], .5, 1.3), clamp(L[2], .2, .85)], w, [a === LA ? 1 : -1, -.2, 0]); }
    else if (has && (p.held || SK === 'fake')) two(.13);
    else if (dr) { const r = L[0] < 0 ? RA : LA, sw = SK === 'cross' || SK === 'behind' || SK === 'spin', top = (v > 3.5 ? .92 : .80) - (sw ? .14 : 0); this.hh = (this.hh ?? top) + (Math.max(L[1] + .10, top - .10) - (this.hh ?? top))*Math.min(1, 30*dt); const near = sw && Math.abs(L[0]) < .16 ? .4 : 1; P.reach(r, [L[0]*1.02, this.hh, L[2] - .07], near, [r === LA ? 1 : -1, .25, -.8]);
      const o = r === LA ? RA : LA, s = o === LA ? 1 : -1, w = .55*clamp(1.4 - v/6, .35, 1); P.reach(o, [s*.36, .98, .30], w, [s, -.3, -.6]); }
    else if (b.to === p.id && hyp(L[0], L[2]) < 2.6) two(.13, clamp((2.6 - hyp(L[0], L[2]))/1.2, 0, 1), 0, .05);
  }
}
