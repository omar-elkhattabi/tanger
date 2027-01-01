// Turns a player's state into a moving body: blends the recorded runs, then puts boots and gloves where the ball really is.
import { A, JI, Pose, arc } from "./people.js";
import { TRICK, FALL, gloves } from './sim.js';
const lerp = (a, b, k) => a + (b - a)*k;
/* three sets of real runners: no two men near each other move the same way */ const SETS = ['', '2', '3'].map(k => ['idle', 'walk', 'jog' + k, 'run' + k, 'fast' + k, 'sprint' + k]), VS = {}, hyp = Math.hypot, clamp = (v, a, b) => v < a ? a : v > b ? b : v, ez = k => k*k*(3 - 2*k), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const KICK = { shot:'shot', volley:'shot2', pass:'pass' };
// a smooth path through timed points
const track = (K, t) => { let i = 0; const n = K.length; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n-1][0]) return K[n-1].slice(1); while (t > K[i+1][0]) i++; const a = K[Math.max(0, i-1)], b = K[i], c = K[i+1], d = K[Math.min(n-1, i+2)], h = c[0] - b[0], u = (t - b[0])/h, u2 = u*u, u3 = u2*u; return b.slice(1).map((v, j) => { const w = c[j+1], m = (w - a[j+1])/(c[0] - a[0] || h)*h, q = (d[j+1] - v)/(d[0] - b[0] || h)*h; return (2*u3 - 3*u2 + 1)*v + (u3 - 2*u2 + u)*m + (3*u2 - 2*u3)*w + (u3 - u2)*q; }); };
const TORSO = [[-.24, 0, .06, 0, 0], [-.10, -.62, -.06, -.13, -.05], [-.03, -.28, .10, -.24, -.10], [0, .06, .16, -.26, -.11], [.07, .46, .08, -.22, -.04], [.15, .66, -.08, -.14, .02], [.28, .34, .02, -.05, -.02], [.43, 0, .06, 0, 0]]; // turn, bend, tilt, height
const ARMS = [[-.24, 0, .2, 0, -.2], [-.10, .55, 1.05, -.55, -.35], [0, -.10, .95, .15, -.55], [.12, -.75, .55, .75, -.75], [.28, -.30, .35, .35, -.45], [.43, 0, .2, 0, -.2]];
// how far each single joint may turn from standing, in radians: spine, chest, neck, head, collarbones, wrists, ankles, toes
const SPAN = [[1, .60], [2, .50], [3, .50], [4, .65], [5, .60], [6, .42], [10, .42], [9, 1.15], [13, 1.15], [16, 1.25], [20, 1.25], [17, .85], [21, .85]];
const nz = v => { const l = Math.hypot(...v); return v.map(x => x/l); };
const ss2 = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
const RAWM = () => typeof RAWMOVE !== 'undefined' && RAWMOVE;
export class Mover {
  constructor(h, seed){ this.h = h; this.ph = seed*.37 % 1; this.v = 0; this.seed = seed; this.lean = 0; this.roll = 0; this.prev = new Pose(); this.fade = 0; this.key = 'run'; this.lx = 0; this.lz = 0; this.yaw = 0; this.hips = 0; this.act = 0; this.idle = seed*13; this.plant = [null, null]; const f = k => { const v = Math.sin((seed + 1)*12.9898*k)*43758.5453; return (v - Math.floor(v))*2 - 1; }; this.my = [f(1), f(2), f(3), f(4)]; this.tw = 0; this.brake = 0; }
  local(p, x, y, z){ const s = this.h.g.scale.x, dx = (x - p.x)/s, dz = (z - p.z)/s, c = Math.cos(p.a), n = Math.sin(p.a); return [dx*c - dz*n, y/s, dx*n + dz*c]; }
  update(g, p0, dt, o = {}){
    if (this.va == null || p0.home !== undefined || p0.gk || p0.pk || hyp(p0.x - (this.ox ?? p0.x), p0.z - (this.oz ?? p0.z)) > 1.5) { this.va = p0.a; this.vw = 0; } this.ox = p0.x; this.oz = p0.z;
    { const e = wrap(p0.a - this.va), top = p0.st && p0.st.k === 'slide' ? 9 : 8.5, want = clamp(e*16, -top, top); this.vw += (want - this.vw)*Math.min(1, 24*dt); const st = this.vw*dt; this.va = wrap(Math.abs(st) > Math.abs(e) && st*e > 0 ? p0.a : this.va + st); }
    const p = Object.create(p0); p.a = this.va;
    const P = this.h.pose, S = p.st, b = g.b, has = b.own === p.id, sc = this.h.g.scale.x; const v = this.v += (hyp(p.vx, p.vz) - this.v)*Math.min(1, 14*dt); P.begin();
    let key = 'run'; if (S) key = S.k; else if (p.cel && g.ph === 'goal') key = 'cel'; else if (p.beat && p.stun) key = 'beat';
    if (key !== this.key) { this.prev.copy(this.last || P); this.fade = 1; this.key = key; this.act = 0; } this.act += dt; this.fade = Math.max(0, this.fade - dt*(key === 'run' ? 5 : key === 'slide' ? 5 : key === 'beat' ? 9 : 8.5));
    const rel0 = v > .4 ? wrap(Math.atan2(p.vx, p.vz) - p.a) : 0;
    // direction of travel against where the chest points: hips turn, stride can run backwards
    let rel = v > .4 ? wrap(Math.atan2(p.vx, p.vz) - p.a) : 0, back = 1; this.bk = Math.abs(rel) > (this.bk ? 1.5 : 1.95); if (this.bk) { rel = wrap(rel + Math.PI); back = -1; } this.hp = (this.hp || 0) + (clamp(rel, -1.15, 1.15) - (this.hp || 0))*Math.min(1, 15*dt); this.hips += (this.hp - this.hips)*Math.min(1, 15*dt);
    const LO = SETS[this.seed % 3], V = VS[this.seed % 3] ||= LO.map(n => n === 'idle' ? 0 : A.clip[n].sp); let i = 0; while (i < LO.length - 2 && v > V[i+1]) i++; const k0 = clamp((v - V[i])/(V[i+1] - V[i]), 0, 1), k1 = i === 1 ? ez(clamp((k0 - .15)/.6, 0, 1)) : k0; this.gs = (this.gs || 0) + (i + k1 - (this.gs || 0))*Math.min(1, (i + k1 > (this.gs || 0) ? 13 : 9)*dt); i = Math.min(LO.length - 2, Math.floor(this.gs)); const k = this.gs - i, ca = A.clip[LO[i]], cb = A.clip[LO[i+1]];
    /* one stride covers exactly the ground the boots push back, so nothing skates */ const D1 = cb.st*sc, D0 = i ? ca.st*sc : D1*.62, stride = D0 + (D1 - D0)*k; this.ph = (this.ph + back*v*dt/stride + 1) % 1; this.idle += dt*30;
    const at = c => c.name === 'idle' ? this.idle : (this.ph + c.lf/(c.n - 1))*(c.n - 1);
    const mm = false; 
    P.add(LO[i], at(ca), 1 - k); P.add(LO[i+1], at(cb), k); P.end();
    const q = Math.atan2(b.x - p.x, b.z - p.z) - p.a, bd = hyp(b.x - p.x, b.z - p.z);
    // a crouched, ready stance when defending or waiting
    const bend = clamp(Math.abs(this.w1 || 0)/6, 0, 1)*Math.min(1, v/3), hot = p.gk && g.ph === 'play' && !has && (b.shot ? b.shot.t !== p.t : b.own >= 0 && g.pl[b.own].t !== p.t && bd < 24), low = p.gk && !(has && !b.hands) ? (hot ? .13 : .02) : (!has && b.own >= 0 && g.pl[b.own].t !== p.t && bd < 4.5 ? .1 : has && v < 5 ? .055 : .03)*(v < 5.5 ? 1 : .3) + (p.gk ? 0 : .045*bend);
    this.low = (this.low || 0) + (low + this.brake*.55 - (this.low || 0))*Math.min(1, 7*dt);
    const ax = (p.vx - this.lx)/Math.max(dt, .004), az = (p.vz - this.lz)/Math.max(dt, .004); this.lx = p.vx; this.lz = p.vz; const e1 = Math.min(1, 12*dt), fa = this.fa = (this.fa || 0) + (clamp(ax*Math.sin(p.a) + az*Math.cos(p.a), -22, 22) - (this.fa || 0))*e1, sa = this.sa = (this.sa || 0) + (clamp(ax*Math.cos(p.a) - az*Math.sin(p.a), -26, 26) - (this.sa || 0))*e1;
    this.lean += (clamp(fa*.012, -.2, .2) - this.lean)*Math.min(1, 9*dt); this.roll += (clamp(sa*.0165, -.40, .40)*Math.min(1, v/3.2) - this.roll)*Math.min(1, 9*dt);
    const run = !S || S.k === 'juggle' || S.k === 'stepover'; P.fk(); const F0 = [P.at(16), P.at(20)], R0 = [...P.root];
    if (run) { P.turn(0, 0, this.hips, 0);  P.turn(1, 0, -this.hips*.45, 0); P.turn(2, 0, -this.hips*.3, 0); P.turn(3, 0, -this.hips*.25, 0); P.turn(0, this.lean + (this.low > .08 ? .16 : .03), 0, -this.roll); P.turn(1, this.low*1.2, 0, this.roll*.3);
      /* he looks and turns his chest into the bend first, sits down to brake, and every man carries himself his own way */
      this.w1 = (this.w1 || 0) + ((p.w || 0) - (this.w1 || 0))*Math.min(1, 14*dt); this.tw += (clamp(this.w1*.055, -.34, .34)*Math.min(1, v/2.5) - this.tw)*Math.min(1, 10*dt); this.brake += (clamp(-fa*.011 - .04, 0, .17)*Math.min(1, v/2) - this.brake)*Math.min(1, 9*dt); const m = this.my, w = Math.min(1, v/3);
      P.turn(2, m[1]*.045*w, this.tw*.55, 0); P.turn(3, 0, this.tw*.6, 0); P.turn(4, -m[1]*.04*w, 0, 0); P.turn(7, 0, 0, (.03 + .035*m[2])*w + this.brake*1.2); P.turn(11, 0, 0, -(.03 + .035*m[2])*w - this.brake*1.2); P.turn(8, 0, -.16*m[3]*w, 0); P.turn(12, 0, .16*m[3]*w, 0); P.turn(0, -this.brake*1.1, 0, 0); }
    if (this.low > .03 && v < 2.5 && !mm) for (const [s, a] of [[1, 7], [-1, 11]]) { const w = ez(1 - v/2.5)*clamp((this.low - .03)*12, 0, 1); P.turn(a, -.25*w, 0, s*.38*w); P.turn(a + 1, -.65*w, 0, 0); }
    const lie = key === 'beat' && p.beat in FALL, full = lie || S && S.k === 'slide'; if (full) { this.low = 0; this.lean *= .8; this.roll *= .8; }
    { const w = clamp(1 - v/.9, 0, 1), near = p.gk || S || g.dead ? 0 : clamp((9 - bd)/6, 0, 1); this.ready = (this.ready || 0) + (near - (this.ready || 0))*Math.min(1, 3*dt);
      if (w > 0 && !S && key === 'run' && !p.gk && p.home === undefined) { const t = this.idle/30, m = this.my, q = this.ready*w, br = Math.sin(t*(1.7 + .3*m[0]))*w, sh = Math.sin(t*(.62 + .12*m[1]) + this.seed)*w;
        P.root[0] += .022*sh; P.root[1] -= .045*q + .004*Math.abs(sh); P.turn(0, .05*q, 0, -.030*sh); P.turn(1, .07*q, .05*sh, .020*sh); P.turn(3, -.016*br, 0, 0); P.turn(4, -.06*q + .010*br, 0, .012*sh);
        P.turn(7, -.10*q, 0, .10*q + .010*br); P.turn(11, -.10*q, 0, -.10*q - .010*br); P.turn(8, -.30*q - .06*w, 0, 0); P.turn(12, -.30*q - .06*w, 0, 0); } }
    let ik = 1; const kA = S ? clamp(S.t/S.d, 0, 1) : 0;
    if (S && S.hand && S.hand !== 'punt') this.arm(P, g, p, S); else if (S && (S.k === 'shot' || S.k === 'volley')) this.strike(P, g, p, S); else if (S && KICK[S.k]) this.kick(P, g, p, S); else if (S && S.k === 'bicycle') this.bicycle(P, S, kA); else if (S && S.k === 'dive') this.dive(P, g, p, S); else if (S && S.k === 'slide') this.slide(P, S, p); else if (S && S.k === 'head') { const u = Math.sin(Math.PI*clamp(S.t/.5, 0, 1)); P.root[1] += .34*u; P.turn(1, -.35*Math.cos(S.t*9)*u, 0, 0); P.turn(4, .5*u*(S.t > .12 ? 1 : -1), 0, 0); P.turn(7, -.5*u, 0, .8*u); P.turn(11, -.5*u, 0, -.8*u); }
    else if (!S && p.leap != null && g.t - p.leap < .44 && g.t >= p.leap) { /* up for the high ball before it arrives */ const u = Math.sin(Math.PI*(g.t - p.leap)/.44); P.root[1] += .34*u; P.turn(1, -.22*u, 0, 0); P.turn(4, -.3*u, 0, 0); P.turn(7, -.5*u, 0, .8*u); P.turn(11, -.5*u, 0, -.8*u); }
    else if (S && S.k === 'throw' || g.ph === 'set' && g.set?.k === 'throw' && g.taker === p.id) { const k = S ? clamp(S.t/.5, 0, 1) : 0, w = S ? clamp((S.d - S.t)/.2, 0, 1) : 1; P.turn(1, (S ? -.28 + .75*k : -.18)*w, 0, 0); P.fk(); for (const h of [1, -1]) P.reach(h > 0 ? 7 : 11, [h*.13, 1.93 - .45*k, -.12 + .75*k], w, [h*.8, .2, -.3]); }
    else if (S && S.k === 'poke') this.poke(P, g, p, S); else if (S && S.k in TRICK) this.trick(P, g, p, S, kA);
    else if (key === 'cel') { const c = ['cel0', 'flip', 'cel1', 'cart', 'cel3'][(this.seed + g.sc[0] + g.sc[1]*2) % 5], n = p.id === g.scorer ? c : this.seed & 1 ? 'cel0' : 'clap', C = A.clip[n], f = this.act*30; P.begin(); P.add(n, C.n < 60 ? f % (C.n + 34) : f % C.n, 1); P.end(); }
    else if (lie) { P.begin(); P.add(p.beat, (FALL[p.beat] - p.stun)*30, 1); P.end(); }
    else if (key === 'beat') { const k = clamp(p.stun/.9, 0, 1), s = -(p.beatS || 1); P.turn(0, .1*k, 0, s*.38*k); P.turn(1, .25*k, s*.4*k, 0); P.turn(7, 0, 0, .7*k); P.turn(11, 0, 0, -.7*k); P.root[1] -= .1*k; }
    if (p.gk && !S && !has && p.home === undefined && g.ph === 'play') { const o = b.own >= 0 ? g.pl[b.own] : null, on = b.shot || o && o.t !== p.t || !o && b.lastT !== p.t; this.rdy = (this.rdy || 0) + ((on ? 1 : .25) - (this.rdy || 0))*Math.min(1, 7*dt); const w = this.rdy*(1 - clamp((v - 3)/2.5, 0, 1)); P.root[1] -= .13*w; P.turn(1, .24*w, 0, 0); P.turn(4, -.2*w, 0, 0); P.fk(); for (const q of [1, -1]) { P.reach(q > 0 ? 7 : 11, [q*.31, .93, .43], w*.92, [q*.55, -1, -.55]); if (v < .6) P.reach(q > 0 ? 14 : 18, [q*.25, .118, q*.03], w, [q*.5, 0, 1]); } } else this.rdy = 0;
    if (p.home !== undefined) { const m = [0, 1, 2, 0][p.home]; if (m === 1) { P.fk(); for (const s of [1, -1]) P.reach(s > 0 ? 7 : 11, [s*.17, .98, .03], 1, [s*1, 0, -.55]); } else if (m === 2) { P.turn(0, 0, .22, 0); P.turn(5, 0, -.15, 0); } }
    // two feet on the floor when he crouches
    if (!mm || !run) P.root[1] -= this.low*(1 - Math.min(1, v/7)*.5); P.fk();
    if ((run || key === 'beat') && !full) { // the boots belong to the floor: he leans over them, they do not tip with him
      const hc = Math.cos(this.hips), hs = Math.sin(this.hips), sx = run ? -.88*Math.sin(this.roll)*.9 : 0, sz = run ? -.88*Math.sin(this.lean)*.55 : 0, old = run ? 0 : 1; if (run) { P.root[1] -= .88*(1 - Math.cos(this.roll)) + (this.dp || 0); P.fk(); } for (const f of [0, 1]) { const j = f ? 20 : 16, e = F0[f], X = e[0] - R0[0], Z = e[2] - R0[2], y = Math.max(.118, e[1]); let t = old ? P.at(j) : [P.root[0] + X*hc + Z*hs + sx + (f ? -1 : 1)*this.low*.75*clamp(1 - v/5, .2, 1), y, P.root[2] - X*hs + Z*hc + sz]; const h = P.at(j - 2), kn = P.at(j - 1), hy = this.hips, q = [t[0] - h[0], t[1] - h[1], t[2] - h[2]], L = Math.hypot(...q); if (L > .78) { const u = Math.sqrt(Math.max(.01, .6084 - q[1]*q[1]))/(hyp(q[0], q[2]) || 1); if (u < 1) t = [h[0] + q[0]*u, t[1], h[2] + q[2]*u]; }
        P.reach(j - 2, t, 1, [kn[0] - h[0] + (f ? -.05 : .05) + .22*Math.sin(hy), kn[1] - h[1], kn[2] - h[2] + .22*Math.cos(hy)]); if (run && Math.abs(this.roll) > .01) { const w = this.roll*.42; P.spinG(j, [0, 0, Math.sin(w), Math.cos(w)]); P.fk(j); } } }
    if (!RAWM() && p.home === undefined) this.pin(P, p, v, dt, sc, run && !full && v < .9); this.du = lerp(i ? ca.du : cb.du, cb.du, k);
    // the touch itself: the nearer boot goes out to the ball, pushes, and comes back into the stride
    if (run && !full && (!p.gk || !b.hands)) { const rt = 5 + v*1.25, f0 = has && !g.dead && b.ph > 0 && !b.sp && v > .8 ? ((b.ph - 4.71) % 6.283 + 6.283) % 6.283 : 3, ago = f0/rt, nx = (6.283 - f0)/rt, L = this.local(p, b.x, b.y, b.z), near = L[2] > -.1 && L[2] < 1.15 && L[1] < .5, aim = has && near && nx < .17 ? 1 - Math.max(0, nx)/.17 : has && near && ago < .12 ? 1 - ago/.12 : 0;
      this.tw2 = (this.tw2 || 0) + (ez(aim) - (this.tw2 || 0))*Math.min(1, 16*dt); if (this.tw2 < .03) this.tf = this.ph > .42 && this.ph < .92 ? 0 : 1; this.tg ||= [0, .2, .4]; for (const i of [0, 1, 2]) this.tg[i] += (L[i] - this.tg[i])*Math.min(1, 14*dt);
      const sw = this.tf ? (this.ph + .5) % 1 : this.ph, air = ss2(.34, .5, sw)*(1 - ss2(.97, 1, sw)*.5), w = this.tw2*(v < 2 ? .8 : air*.62); if (w > .01) { const f = this.tf ? 18 : 14, sd = this.tf ? -1 : 1, T = this.tg, A0 = P.at(f + 2), X = clamp(T[0], sd > 0 ? -.06 : -.38, sd > 0 ? .38 : .06); P.reach(f, [X, Math.max(.125, Math.min(.42, T[1]*.5 + .08)), clamp(T[2] - .17, A0[2] - .25, Math.min(.58, A0[2] + .30))], w, [sd*.2, .2, 1]); } }
    if (S && S.k === 'juggle' && has) { const L = this.local(p, b.x, b.y, b.z); if (L[1] < .75) { const w = clamp((.8 - L[1])/.35, 0, 1); P.reach(18, [L[0]*.6 - .05, L[1] - .02, L[2] - .10], w); } }
    if (p.gk && has && b.hands && !(S && S.k === 'pass')) { const L = this.local(p, b.x, b.y, b.z); for (const s of [1, -1]) P.reach(s > 0 ? 7 : 11, [L[0] + s*.12, L[1] + .02, L[2] - .05], 1, [s*.8, -.8, -.2]); }
    // eyes on the ball
    if (!full && !(S && ['bicycle', 'slide', 'dive'].includes(S.k)) && key !== 'cel') { const y = clamp(wrap(q), -1.1, 1.1)*clamp((bd - .35)/.9, 0, 1), t1 = bd < 1.6 ? .26 : .04; this.y1 = (this.y1 || 0) + (y - (this.y1 || 0))*Math.min(1, 9*dt); this.yaw += (this.y1 - this.yaw)*Math.min(1, 9*dt); this.t1 = (this.t1 || 0) + (t1 - (this.t1 || 0))*Math.min(1, 6*dt); const t = this.gz = (this.gz || 0) + (this.t1 - (this.gz || 0))*Math.min(1, 6*dt); P.turn(4, t*.5, this.yaw*.35, 0); P.turn(5, t*.5, this.yaw*.45, 0); }
    if (this.fade > 0) P.mix(this.prev, ez(this.fade));
    if (!(typeof RAWMOVE !== 'undefined' && RAWMOVE)) this.human(P);
    if (!full && key !== 'cel' && p.home === undefined && !(S && ['dive', 'bicycle', 'slide'].includes(S.k))) if (!(typeof RAWMOVE !== "undefined" && RAWMOVE)) this.ground(P, p, v, dt, !!S && S.k !== 'juggle' || p.leap != null && g.t - p.leap < .5 || key === 'beat');
    if (p.home === undefined) this.plants(P, p, v, dt, sc, !full && (run || S && S.k in TRICK) && key !== 'beat' && key !== 'cel', S);
    if (full && p.home === undefined) { P.fk(); for (const j of [16, 20]) { const a = P.at(j), t = P.at(j + 1), up = Math.max(.085 - a[1], .028 - t[1], 0); if (up > .003) P.reach(j - 2, [a[0], a[1] + up, a[2]], 1, [0, .6, .8]); } for (const j of [15, 19]) { const y = P.at(j)[1]; if (y < .06) P.root[1] += .06 - y, P.fk(); } }
    // nothing on him may jump: a change too quick for a body is spread over a few pictures
    if (this.last && !full && !(S && ['shot', 'volley', 'pass'].includes(S.k)) && p.home === undefined) { P.fk(); let m = 1; const q = Math.max(.5, dt*60); for (const [j, l] of [[5, .07], [9, .22], [13, .22], [16, .34], [20, .34]]) { const a = P.at(j), o = this.lp?.[j]; if (o) m = Math.max(m, Math.hypot(a[0] - o[0], a[1] - o[1], a[2] - o[2])/(l*q)); } if (m > 1 && m < 40) P.mix(this.last, 1 - 1/m); }
    if (!(typeof RAWMOVE !== 'undefined' && RAWMOVE)) this.human(P, 1);
    P.fk(); this.lp ||= {}; for (const j of [5, 9, 13, 16, 20]) this.lp[j] = [...P.at(j)]; (this.last ||= new Pose()).copy(P);
    this.h.g.position.set(p.x, .012, p.z); this.h.g.rotation.y = p.a; if (!o.dry) this.h.write(P);
  }
  kick(P, g, p, S){ // recorded strike, timed so the boot meets the ball
    const c = A.clip[KICK[S.k]], hitF = c.hit, t = S.t < S.hit ? hitF - (S.hit - S.t)*30*1.15 : hitF + (S.t - S.hit)*30*.95, x0 = this.prev; const w = ez(clamp(S.t/Math.max(.10, S.hit*1.05), 0, 1))*ez(clamp((S.d - S.t)/.16, 0, 1)); const T = this.tmp ||= new Pose(); T.begin(); T.add(c.name, t, 1); T.end(); { const y = 2*Math.atan2(T.q[1], T.q[3]), m = wrap(y); T.turn(0, 0, -m*.6, 0); } T.root[0] *= .2; T.root[2] *= .15; P.mix(T, w); P.fk();
    const n = clamp(1 - Math.abs(S.t - S.hit)/.09, 0, 1); if (n > 0 && !S.done || n > .3) { const B = S.done ? this.bl : (this.bl = this.local(p, g.b.x, g.b.y, g.b.z)); if (B) P.reach(18, [clamp(B[0], -.45, .3), Math.max(.12, B[1] + .02), clamp(B[2] - .16, -.2, .75)], n*.85); }
    const pl = P.at(16), lift = .075*Math.sin(Math.PI*clamp(S.t/S.hit, 0, 1)); if (pl[1] < .24) P.reach(14, [pl[0], .118 + lift, pl[2]], w); }
  // what a body can do: no shoulder, elbow, hip, knee, back or neck ever goes past what a man's joints allow
  human(P, only){
    P.fk(); const lim = (j, max) => { const q = P.q, k = j*4, w = Math.min(1, Math.abs(q[k+3])), a = 2*Math.acos(w); if (a <= max) return 0; const s = Math.sin(max/2)/(Math.sin(a/2) || 1)*(q[k+3] < 0 ? -1 : 1); q[k] *= s; q[k+1] *= s; q[k+2] *= s; q[k+3] = Math.cos(max/2); return 1; };
    if (!only) { let n = 0; for (const [j, m] of SPAN) n += lim(j, m); n && P.fk(); }
    const inv = (j, v) => { const x = -P.G[j*4], y = -P.G[j*4+1], z = -P.G[j*4+2], w = P.G[j*4+3], a = 2*(y*v[2] - z*v[1]), b = 2*(z*v[0] - x*v[2]), c = 2*(x*v[1] - y*v[0]); return [v[0] + w*a + y*c - z*b, v[1] + w*b + z*a - x*c, v[2] + w*c + x*b - y*a]; }, fwd = (j, v) => { const x = P.G[j*4], y = P.G[j*4+1], z = P.G[j*4+2], w = P.G[j*4+3], a = 2*(y*v[2] - z*v[1]), b = 2*(z*v[0] - x*v[2]), c = 2*(x*v[1] - y*v[0]); return [v[0] + w*a + y*c - z*b, v[1] + w*b + z*a - x*c, v[2] + w*c + x*b - y*a]; };
    const dir = j => { const a = P.at(j), b = P.at(j + 1), d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1; return d.map(v => v/l); }, set = (j, base, was, now) => { const l = Math.hypot(...now) || 1; now = now.map(v => v/l); if (was[0]*now[0] + was[1]*now[1] + was[2]*now[2] > .99999) return; P.spinG(j, arc(fwd(base, was), fwd(base, now))); P.fk(j); };
    for (const s of [1, -1]) {
      // shoulder, seen from the chest: back 27 degrees with the arm down, less as it lifts; behind him it stays outside the ribs
      const a = s > 0 ? 7 : 11, u = inv(3, dir(a)), o = u.map(v => v), up = clamp(u[1] + .2, 0, 1); let out = u[0]*s, z = u[2]; if (typeof LIMLOG !== 'undefined') LIMLOG(0, -z, out, u[1]);
      z = Math.max(z, -lerp(.46 + .38*clamp(this.v/3, 0, 1), .24, up)); const near = z < 0 ? .16 + .22*Math.min(1, -z/.5) : lerp(.16, -.55, clamp(z/.5, 0, 1)); out = Math.max(out, near); const r = Math.sqrt(Math.max(.01, 1 - Math.min(.98, out*out + z*z))); set(a, 3, o, [out*s, u[1] < 0 ? -r : r, z]);
      // elbow: a hinge that closes forwards and across, never backwards
      const U = inv(3, dir(a)), f = inv(3, dir(a + 1)), al = f[0]*U[0] + f[1]*U[1] + f[2]*U[2], W = [-.45*s, .35, .82], wu = W[0]*U[0] + W[1]*U[1] + W[2]*U[2], F = nz(W.map((v, k) => v - wu*U[k])), e = f.map((v, k) => v - al*U[k]), m = Math.hypot(...e); if (typeof LIMLOG !== 'undefined') LIMLOG(1, m > .05 ? (e[0]*F[0] + e[1]*F[1] + e[2]*F[2])/m : 1, m, al);
      { const n = Math.max(m, .10), c = m > .01 ? (e[0]*F[0] + e[1]*F[1] + e[2]*F[2])/m : 1; let g = m > .01 ? e.map(v => v/m) : F; if (c < .26) { const o2 = nz(g.map((v, k) => v - c*F[k]).map(v => v || 1e-6)); g = F.map((v, k) => v*.26 + o2[k]*.9656); } const a2 = Math.max(-.82, al), n2 = Math.sqrt(1 - Math.min(.99, a2*a2)); set(a + 1, 3, f, U.map((v, k) => v*a2 + g[k]*Math.max(n, n2 > n ? n2 : n))); }
      if (only) continue;
      // hip: 35 degrees behind, no further across than the other leg, no split; the boot goes where the leg can take it
      const h = s > 0 ? 14 : 18, q = inv(0, dir(h)), w = q.map(v => v), back = Math.max(q[2], -.58 - .20*clamp(this.v/3, 0, 1)), side = clamp(q[0]*s, -.36, .72); if (typeof LIMLOG !== 'undefined') LIMLOG(2, -q[2], q[0]*s, q[1]); set(h, 0, w, [side*s, q[1], back]);
      // knee: points where he faces, and never folds the other way
      const H = P.at(h), K = P.at(h + 1), Q = P.at(h + 2), ha = [Q[0] - H[0], Q[1] - H[1], Q[2] - H[2]], hl = Math.hypot(...ha) || 1, hu = ha.map(v => v/hl), kv = [K[0] - H[0], K[1] - H[1], K[2] - H[2]], kd = kv[0]*hu[0] + kv[1]*hu[1] + kv[2]*hu[2], of = kv.map((v, k) => v - kd*hu[k]), ol = Math.hypot(...of), fw = fwd(0, [.18*s, .25, 1]), fd = fw[0]*hu[0] + fw[1]*hu[1] + fw[2]*hu[2], fp = nz(fw.map((v, k) => v - fd*hu[k])), kc = ol > .004 ? (of[0]*fp[0] + of[1]*fp[1] + of[2]*fp[2])/ol : 1; if (typeof LIMLOG !== 'undefined') LIMLOG(3, kc, ol, 0);
      if (kc < .70) { let g = fp; if (ol > .004 && kc > -.6) { const o2 = nz(of.map((v, k) => v/ol - kc*fp[k])); g = fp.map((v, k) => v*.70 + o2[k]*.714); } P.reach(h, Q, 1, g); }
    }
  }
  pin(P, p, v, dt, sc, on){
    const c = Math.cos(p.a), s = Math.sin(p.a), K = this.pins ||= [{ x:0, z:0, l:null }, { x:0, z:0, l:null }]; P.fk();
    for (const h of [0, 1]) { const j = h ? 20 : 16, k = K[h], a = P.at(j), t = P.at(j + 1), low = Math.min(a[1] - .118, t[1] - .019), wx = p.x + (a[0]*c + a[2]*s)*sc, wz = p.z + (-a[0]*s + a[2]*c)*sc; k.on = on && (k.on ? low < .042 : low < .022) && !(k.on && a[1] > .30);
      if (k.on) { if (!k.l) k.l = [wx + k.x, wz + k.z]; k.x = k.l[0] - wx; k.z = k.l[1] - wz; const d = hyp(k.x, k.z), m = .16; if (d > m) { k.x *= m/d; k.z *= m/d; k.l = [wx + k.x, wz + k.z]; } } else { k.l = null; const e = Math.exp(-12*dt); k.x *= e; k.z *= e; }
      if (hyp(k.x, k.z) > .003) P.reach(h ? 18 : 14, [a[0] + (k.x*c - k.z*s)/sc, a[1], a[2] + (k.x*s + k.z*c)/sc], 1); }
  }
  plants(P, p, v, dt, sc, on, S){
    let ov = 0; P.fk(); for (const h of [0, 1]) { const k = this.pl2?.[h]; if (!k) continue; if (k.l) k.y = clamp(wrap(k.a - p.a), -.6, .6); else k.y = (k.y || 0)*Math.exp(-11*dt); if (Math.abs(k.y) > .005) { const q = k.y/2, j = h ? 20 : 16; P.spinG(j, [0, Math.sin(q), 0, Math.cos(q)]); P.fk(j); } } const c = Math.cos(p.a), s = Math.sin(p.a), K = this.pl2 ||= [{ x:0, z:0, l:null }, { x:0, z:0, l:null }];
    for (const h of [0, 1]) { const j = h ? 20 : 16, k = K[h], a = P.at(j), t = P.at(j + 1), wx = p.x + (t[0]*c + t[2]*s)*sc, wz = p.z + (-t[0]*s + t[2]*c)*sc, sw = h ? (this.ph + .5) % 1 : this.ph;
      const act = S && !h && t[1] < .07 && ((S.k === 'pass' || S.k === 'shot') && S.t > S.hit - (S.k === 'pass' ? .015 : .16) && S.t < S.hit + .17 || S.k === 'poke' && S.t < .26);
      const down = act || on && !(S && h) && v >= .9 && sw < this.du - .01 && t[1] < .075;
      if (down) { if (!k.l) { k.l = [wx + k.x, wz + k.z]; k.a = p.a; k.s = [wx, wz]; } let x = k.l[0] - wx, z = k.l[1] - wz; const d = hyp(x, z), m = act ? .45 : .34; k.e = [wx - k.s[0], wz - k.s[1], p.a]; if (d > m) { x *= m/d; z *= m/d; k.l = [wx + x, wz + z]; } k.x = x; k.z = z; }
      else { /* next landing: as far ahead of the drift as it will fall behind it */ k.l = null; const q = 1 - Math.exp(-13*dt); let tx = 0, tz = 0; if (on && v >= .9 && k.e) { const r = p.a - k.e[2], C = Math.cos(r), N = Math.sin(r), X = k.e[0]*C + k.e[1]*N, Z = -k.e[0]*N + k.e[1]*C, l = hyp(X, Z), w = Math.min(1, .17/(l*.5 || 1))*.5; tx = X*w; tz = Z*w; } k.u = (k.u || 0) + (tx - (k.u || 0))*q; k.w = (k.w || 0) + (tz - (k.w || 0))*q; k.x += (k.u - k.x)*q; k.z += (k.w - k.z)*q; }
      if (hyp(k.x, k.z) < .002) continue;
      const H = P.at(j - 2); let T = [a[0] + (k.x*c - k.z*s)/sc, a[1], a[2] + (k.x*s + k.z*c)/sc];
      // never further than the leg goes: the knee keeps a little bend
      { const q = [T[0] - H[0], T[1] - H[1], T[2] - H[2]], L = Math.hypot(...q), m = .778; if (L > m) { if (down && !act) ov = Math.max(ov, L - m + .006); const u = Math.sqrt(Math.max(.01, m*m - q[1]*q[1]))/(hyp(q[0], q[2]) || 1); if (u < 1) { T[0] = H[0] + q[0]*u; T[2] = H[2] + q[2]*u; } } }
      P.reach(j - 2, T, 1); }
    this.dp = clamp((this.dp || 0) + ov*Math.min(1, 22*dt) - (this.dp || 0)*Math.min(1, 2.2*dt), 0, .085); }
  // standing men stand: nobody sits in the air, no foot hangs on its toes, somebody's boot is always on the floor
  ground(P, p, v, dt, free){
    P.fk(); const F = [16, 20];
    const up = p.leap != null || p.st && ['head', 'volley', 'throw'].includes(p.st.k); if (!free || !up) { const lim = free ? .775 : v > 2 ? .70 : p.gk ? .74 : .77, y = P.root[1]; if (y < lim) { const at = F.map(j => P.at(j)); P.root[1] = lim - (lim - y)*.28; P.fk(); F.forEach((j, i) => { at[i][1] = Math.max(.118, at[i][1]); P.reach(j - 2, at[i], 1); }); } }
    let c = 9; for (const j of F) c = Math.min(c, P.at(j)[1] - .118, P.at(j + 1)[1] - .019);
    const want = c < 0 ? -c : up && free ? 0 : -Math.max(c*(1 - clamp((v - 1.2)/1.2, 0, 1)), 0); this.gy = (this.gy || 0) + (want - (this.gy || 0))*Math.min(1, 18*dt); if (Math.abs(this.gy) > .002) { P.root[1] += this.gy; P.fk(); }
    // nobody stands with his boots glued together
    if (!free && v < .8 && !(p.gk && v > 1)) { const w = 1 - clamp((v - .2)/.6, 0, 1), L = P.at(16), Q2 = P.at(20), wd = L[0] - Q2[0], need = (.29 + .10*(this.ready || 0) - wd)*w; if (need > .01 && Math.abs(L[2] - Q2[2]) < .5) { L[0] += need/2; Q2[0] -= need/2; P.reach(14, L, 1, [.18, 0, 1]); P.reach(18, Q2, 1, [-.18, 0, 1]); } }
    if (!free && v < .9) { const w = 1 - clamp((v - .3)/.6, 0, 1), Y = F.map(j => P.at(j)[1]), lo = Math.min(...Y); F.forEach((j, i) => { const e = w*(1 - clamp((Y[i] - lo - .05)/.08, 0, 1)); if (e > .02 && Y[i] > .121) { const q = P.at(j); q[1] = lerp(q[1], .118, e); P.reach(j - 2, q, 1); } }); }
    for (const j of F) { const a = P.at(j), t = P.at(j + 1), d = [t[0] - a[0], t[1] - a[1], t[2] - a[2]], floor = .014 - a[1], flat = Math.max(-.099, floor), near = (1 - clamp((a[1] - .125)/.05, 0, 1))*(1 - clamp((v - .5)/.8, 0, 1)), y = Math.max(floor, d[1] + (flat - d[1])*near*(free ? 0 : 1)); if (Math.abs(y - d[1]) < .004) continue; const h = Math.hypot(d[0], d[2]) || .01, l = Math.hypot(h, d[1]), yy = clamp(y, -l*.98, l*.98), q = Math.sqrt(l*l - yy*yy)/h; P.spinG(j, arc(d, [d[0]*q, yy, d[2]*q])); P.fk(j); }
  }
  strike(P, g, p, S){ // plant beside it, open the hips, whip the leg through and carry on after the ball
    const t = S.t - S.hit, pw = S.fin === 2 ? .2 : clamp(.35 + .75*(S.pow ?? .5), .3, 1)*(S.fin === 1 ? .7 : 1), w = clamp(S.t/.05, 0, 1)*ez(clamp((S.d - S.t)/.17, 0, 1)), T0 = (this.tmp2 ||= new Pose()); T0.copy(P);
    const [y, x, z, h] = track(TORSO, t), [la, lz, ra, rz] = track(ARMS, t), k = .6 + .4*pw; P.turn(0, x*k + (t > 0 ? -.10*pw*ez(clamp(t/.1, 0, 1))*(1 - clamp((t - .1)/.2, 0, 1)) : 0), y*k*.75, z*k); P.turn(2, 0, -y*k*.45, -z*k*.35); P.turn(3, .05*k, -y*k*.5, -z*k*.35); P.turn(7, la*k, 0, lz*k); P.turn(11, ra*k, 0, rz*k); P.turn(8, 0, -.35*k, 0); P.turn(12, 0, .35*k, 0); P.root[1] += h*k; P.root[0] *= .3; P.root[2] *= .3; P.fk();
    if (!S.done || !this.bl) this.bl = this.local(p, g.b.x, g.b.y, g.b.z); const B = this.bl, bx = clamp(B[0], -.42, .22), by = clamp(B[1] + .03, .13, 1.05), bz = clamp(B[2] - .13, .05, .72), f0 = P.at(20), sc = this.h.g.scale.x;
    // the standing foot stays where it was put while the body goes over it
    if (S.pl !== 1 && t > -.10) { S.pl = 1; const q = [bx + .27, bz - .03], c = Math.cos(p.a), n = Math.sin(p.a); S.px = p.x + (q[0]*c + q[1]*n)*sc; S.pz = p.z + (-q[0]*n + q[1]*c)*sc; }
    const g0 = P.at(16), pl = S.pl ? this.local(p, S.px, 0, S.pz) : [bx + .27, 0, bz + .02], a = ez(clamp((t + .22)/.12, 0, 1)), off = ez(clamp((t - .20)/.16, 0, 1)), L = [g0[0] + (pl[0] - g0[0])*a, .118 + .07*Math.sin(Math.PI*a) + .10*Math.sin(Math.PI*off), g0[2] + (Math.max(-.55, pl[2]) - g0[2])*a]; L[0] += (.13 - L[0])*off; L[2] += (.10 - L[2])*off;
    P.reach(14, L, 1, [.16, .05, 1]);
    const F = track([[-.24, ...f0], [-.10, -.24, .46 + .16*pw, -.60], [-.035, -.20, .24, -.16], [0, bx, by, bz], [.045, bx*.5 + .02, by + .16 + .12*pw, bz + .26], [.12, .12, .55 + .55*pw, .86], [.20, .18, .52 + .46*pw, .74], [.31, .02, .20 + .08*pw, .46], [.43, -.12, .12, .22]], t); P.reach(18, F, 1, [t < 0 ? -.35 : .05, t < -.03 ? -.5 : .1, 1]);
    const toe = track([[-.24, 0], [-.10, .75], [0, .62], [.12, .35], [.31, 0], [.43, 0]], t)[0]; P.turn(20, toe, 0, 0); if (w < 1) P.mix(T0, 1 - w); }
  arm(P, g, p, S){ // roll it out low, or hurl it over the shoulder
    const k = clamp(S.t/S.hit, 0, 1), w = clamp(S.t/.08, 0, 1)*clamp((S.d - S.t)/.18, 0, 1), roll = S.hand === 'roll'; P.turn(1, (roll ? .55*k : -.18 + .45*k)*w, (roll ? -.2 : -.5 + .9*k)*w, 0); if (roll) { P.turn(0, .30*k*w, 0, 0); P.root[1] -= .22*k*w; } P.fk(); const B = g.b.own === p.id ? this.local(p, g.b.x, g.b.y, g.b.z) : roll ? [-.12, .85, .62] : [-.05, 1.35, .62]; P.reach(11, [B[0], B[1] + (roll ? .06 : -.04), B[2] - .05], w, [-1, roll ? .1 : .5, -.4]); P.reach(7, [.34, roll ? .95 : 1.35, .38], w*.7, [1, 0, -.4]); }
  bicycle(P, S, k){ const T = this.tmp ||= new Pose(), c = A.clip.flip; T.begin(); T.add('flip', 6 + k*(c.n - 12), 1); T.end(); T.root[0] *= .3; T.root[2] *= .3; P.mix(T, clamp(k*8, 0, 1)*clamp((1 - k)*7, 0, 1)); }
  poke(P, g, p, S){ const k = S.t < .16 ? ez(S.t/.16) : ez(clamp((S.d - S.t)/.24, 0, 1)); P.turn(0, .14*k, 0, 0); P.turn(1, .22*k, -.2*k, 0); P.root[1] -= .17*k; P.root[2] += .1*k; P.turn(7, -.2*k, 0, .7*k); P.turn(11, .3*k, 0, -.6*k); P.fk(); P.reach(18, [-.05, .13, .92], k); P.reach(14, [.17, .118, -.18], k); }
  slide(P, S){ // the recorded sweep: down on his side, studs first, hand on the floor, and up off it
    P.begin(); P.add('slide', S.t*30, 1); P.end(); const k = ez(clamp(S.t/.09, 0, 1))*ez(clamp((.62 - S.t)/.16, 0, 1)); P.turn(1, -.34*k, 0, .10*k); P.turn(2, -.12*k, 0, 0); P.turn(4, .28*k, 0, 0); P.fk(); P.reach(18, [-.04, .17, P.root[2] + .96], k, [0, .6, .5]); P.turn(20, -.45*k, 0, 0); }
dive(P, g, p, S){ // load, throw himself at it, land on his side, get up with it
    const L = (-Math.sign(Math.sin(p.a)) || 1)*S.side, sc = this.h.g.scale.x, h = gloves(S), up = 1 - h[2], u = ez(clamp(S.t/S.T, 0, 1)), aft = Math.max(0, S.t - S.T), far = clamp((S.far - .5)/.7, 0, 1), f = clamp(aft/.27, 0, 1), y = S.y/sc, B = P.root[1];
    if (far > 0) { const lay = far*(u*(y > 1.3 ? 1.0 : 1.22) + f*(y > 1.3 ? .50 : .26))*up, load = Math.sin(Math.PI*clamp(S.t/S.T/.55, 0, 1)), top = lerp(.34, 1.08, clamp((y - .25)/1.7, 0, 1)), at = lerp(B - .12, top, u*far) + .10*Math.sin(Math.PI*u)*far; P.root[1] = lerp(B, lerp(at, lerp(B - .12, .21, far), f*f) - .15*load*(1 - u), up); P.turn(0, .10*up, 0, -L*lay); P.turn(1, .08*up, 0, -L*.16*up*far); P.fk();
      const py = P.root[1]; P.reach(L > 0 ? 14 : 18, [P.root[0] - L*(.20 + .56*far*u), Math.max(.12, py - lerp(.86, .20, far*u)), -.04], up*Math.min(1, S.t/.08), [0, .2, 1]); P.reach(L > 0 ? 18 : 14, [P.root[0] - L*(.30 + .30*far*u), Math.max(.14, py - lerp(.72, -.02, far*u)), .20*u], up*Math.min(1, S.t/.08), [0, .3, 1]); }
    else { const dn = clamp((.95 - y)/.8, 0, 1)*u*up, hi = clamp((y - 1.75)/.5, 0, 1)*u*up; P.root[1] = B - .44*dn - .06*up + .20*hi; P.root[0] += L*S.arm*.45*u*up; P.turn(0, .30*dn, 0, -L*.18*u*up); P.turn(1, .42*dn, 0, 0); P.fk(); if (!hi) for (const q of [1, -1]) P.reach(q > 0 ? 14 : 18, [q*.21 + (q === L ? L*S.arm*.5*u*up : 0), .118, .04], up, [q*.5, 0, 1]); }
    P.fk(); const X = L*Math.abs(h[0])/sc, Y = Math.max(.12, h[1]/sc), Z = .42 - .14*h[2]; for (const q of [1, -1]) P.reach(q > 0 ? 7 : 11, far > 0 && up > .3 ? [X - L*.02, Y + q*L*.10*(1 - f) + (f ? .03 : 0), Z - .06] : [X + q*.11, Y, Z - .07], Math.min(1, S.t/.07), [q*.7, -.5, -.3]); }
  trick(P, g, p, S, k){ const b = g.b, L = this.local(p, b.x, b.y, b.z), up = Math.sin(Math.PI*k); P.turn(7, 0, 0, .5*up); P.turn(11, 0, 0, -.5*up); P.turn(1, .16*up, 0, 0); P.root[1] -= .07*up; P.fk();
    const near = hyp(L[0], L[2]) < .85 && L[1] < .7, R = (f, t, w) => P.reach(f ? 18 : 14, t, clamp(w, 0, 1));
    if (S.k === 'panna') { if (k < .34) R(1, [L[0]*.5, .15, clamp(L[2] - .12, 0, .75)], 1 - k/.34); }
    else if (S.k === 'elastico') { P.turn(0, 0, 0, .22*S.side*Math.sin(6.28*k)); P.fk(); if (near) R(1, [clamp(L[0], -.5, .35), .16, clamp(L[2] - .1, 0, .75)], k < .7 ? 1 : 0); }
    else if (S.k === 'roulette') { const f = k < .5 ? 1 : 0; if (near) R(f, [L[0], .31, L[2]], Math.sin(Math.PI*((k*2) % 1))*1.4); }
    else if (S.k === 'drag') { if (near && k < .6) R(1, [L[0], .30, clamp(L[2], -.5, .7)], 1 - k/.6); }
    else if (S.k === 'stepover') { const a = k*6.28*1.5; if (k < .8) R(1, [L[0] - .05 + .26*Math.sin(a), .16 + .16*Math.abs(Math.cos(a/2)), clamp(L[2], 0, .6) + .16*Math.cos(a)], 1 - k/.8 + .4); }
    else if (S.k === 'flick') R(1, [L[0]*.6, clamp(L[1] - .02, .13, .5), clamp(L[2] - .12, 0, .6)], up*1.5);
    else if (S.k === 'sombrero') { if (k < .3) R(1, [L[0], clamp(L[1] - .1, .2, .8), clamp(L[2] - .1, 0, .6)], 1 - k/.3); } }
}
