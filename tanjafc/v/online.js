// A friend in the same game. One phone runs the match; the other one sees it turned round, so both always play as the left-hand side of their own screen.
import { as } from "./duo.js";

import { makeLink } from "./link.js";

export const VERSION = 2;

const PF = [ "stun", "beat", "beatS", "held", "guard", "leap", "flip", "cel", "out", "home", "look", "hand", "yc", "tT", "tF" ], BF = [ "own", "to", "lastT", "lastP", "hands", "air", "wall", "lock" ], GF = [ "ph", "sc", "bank", "style", "half", "set", "pen", "shoot", "taker", "keeper", "kick", "conc", "scorer", "goalT", "need", "off", "gold", "dead", "lastPass", "reb", "lastK", "pk" ];

const ACT = [ "pass", "shoot", "trick", "tackle", "light", "superSlide", "again", "swap", "onetwo", "loft", "screen", "penKick", "penDive" ], TEAM = new Set([ "swap", "onetwo", "loft" ]), NOP = new Set([ "screen", "penKick", "penDive" ]), REPLY = new Set([ "again", "superSlide", "onetwo", "loft" ]);

const r3 = (k, v) => typeof v !== "number" || Number.isInteger(v) ? v : Math.round(v * 1e3) / 1e3, js = v => JSON.stringify(v, r3), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), num = v => Number.isFinite(v) ? v : 0;

export function makeOnline(X) {
 let L = null, state = "off", host = false, peer = null, ready = false, last = null, due = 0, evs = [], Q = [], E = [], seq = 0, got0 = 0, pr = null, old = null, bo = [ 0, 0 ], head = 0, base = null, sent = "", sentT = 0, statT = 0, jit = 60, rate = 1;
 const now = () => performance.now(), send = (o, fast) => L?.send(o, fast);
 function open(as, code) {
  close();
  const link = makeLink((k, d) => {
   if (link !== L) return;
   if (k === "code") X.changed("code", d); else if (k === "open") {
    const back = state === "lost";
    state = "on";
    host = link.isHost;
    last = null;
    base = null;
    got0 = 0;
    seq = 0;
    X.changed(back ? "back" : "open");
   } else if (k === "switch") {
    last = null;
    host || send({
     k: "full"
    });
   } else if (k === "lost") {
    state = "lost";
    X.changed("lost");
   } else if (k === "fail") {
    state = "off";
    L = null;
    X.changed("fail", d);
   } else k === "msg" && got(d);
  }, VERSION);
  L = link;
  state = as === "host" ? "wait" : "join";
  host = as === "host";
  as === "host" ? link.host() : link.join(code);
 }
 function close() {
  const l = L;
  L = null;
  state = "off";
  peer = null;
  ready = false;
  last = null;
  Q = [];
  E = [];
  cur = null;
  l?.stop();
 }
 function got(m) {
  if (m.k === "s") {
   host || queue(m);
   return;
  }
  if (m.k === "d") {
   if (!host) {
    m.f && (E = E.filter(e => e.T > m.T));
    E.push(m);
    if (E.length > 600) {
     E = [];
     send({
      k: "full"
     });
    }
   }
   return;
  }
  if (m.k === "i") {
   if (host && num(m.n) > got0) {
    got0 = num(m.n);
    input(m);
   }
   return;
  }
  if (m.k === "a") {
   host && action(m);
   return;
  }
  if (m.k === "me") {
   peer = {
    club: String(m.club),
    idx: m.idx || {}
   };
   X.changed("me", m);
   return;
  }
  if (m.k === "ready") {
   if (host) {
    ready = true;
    last = null;
   }
   return;
  }
  if (m.k === "full") {
   last = null;
   return;
  }
  if (m.k === "bye") {
   close();
   X.changed("bye");
   return;
  }
  X.changed(m.k, m);
 }
 /* ---- the phone that runs the match ---- */ function input(m) {
  const g = X.g;
  if (!g?.duo) return;
  const u = g.U[1], x = num(m.x), z = num(m.z), l = Math.max(1, Math.hypot(x, z));
  u.inp = {
   x: x / l,
   z: z / l,
   run: !!m.r
  };
  u.press2 = u.call = !!m.p;
  u.dbl = !!m.d;
  u.wantShot = m.w == null ? null : num(m.w);
  u.wantAim = m.wa == null ? null : num(m.wa);
 }
 function action(m) {
  const g = X.g, S = X.S;
  if (!g?.duo || X.screen !== "game" || !ACT.includes(m.f) || typeof S[m.f] !== "function") return;
  const A = Array.isArray(m.a) ? m.a.map(v => v === null || typeof v === "boolean" ? v ?? void 0 : num(v)) : [];
  as(g, 1);
  try {
   if (TEAM.has(m.f)) S[m.f](g, 1); else if (m.f === "screen") g.b.own >= 0 && g.pl[g.b.own].t === 1 && S.screen(g); else if (m.f === "penKick") g.pen?.t === 1 && S.penKick(g, A[0], A[1]); else if (m.f === "penDive") g.pen?.t === 0 && S.penDive(g, A[0]); else {
    const p = g.pl[m.p];
    if (!p || p.t !== 1) return;
    const ball = m.f === "pass" || m.f === "trick" || m.f === "shoot" && A[0] !== false;
    if (ball && g.ph === "play" && g.b.own !== p.id) return;
    if (ball && p.st && p.st.k !== "juggle") return;
    if (ball && g.ph === "set" && g.taker !== p.id) return;
    u1(g).pw = num(m.pw);
    if (m.f === "shoot" && false) {
     const S0 = p.st;
     S.shoot(g, p, false);
     if (S0 && S0.k === "jumper" && S0.rel != null && m.at != null && !S0.done) {
      const t = num(m.at);
      if (t < .17) {
       S0.rel = S.REL;
       S0.q = "auto";
      } else {
       S0.rel = Math.max(.3, Math.min(S0.t, t));
       S0.q === "auto" && (S0.q = null);
      }
     }
    } else S[m.f](g, p, ...A);
   }
  } catch (e) {
   console.error(e);
  } finally {
   as(g, 0);
  }
 }
 const u1 = g => g.U[1];
 function tick() {
  const g = X.g;
  if (!host || state !== "on" || !g?.duo) return;
  for (const e of g.ev) evs.push(js(e));
  const t = now();
  if (!ready || t < due && !evs.some(e => /"cut"|"goal"|"score"|"end"/.test(e))) return;
  due = Math.max(due + (L?.way === "r" ? 60 : 33), t - 10);
  snap(g, t);
 }
 function snap(g, t) {
  const full = !last;
  last ||= {
   p: [],
   b: "",
   g: {},
   st: []
  };
  const m = {
   k: "d",
   T: Math.round(t),
   f: full ? 1 : 0
  }, M = {
   k: "s",
   T: m.T,
   n: [ g.t, g.pt, g.clock, g.shot ?? 0 ].map(v => Math.round(v * 1e3) / 1e3),
   c: g.U[1].ctl,
   P: [],
   B: [ g.b.x, g.b.y, g.b.z, g.b.vx, g.b.vy, g.b.vz ].map(v => Math.round(v * 100)).concat(Math.round((g.b.ph || 0) * 1e3))
  }, d = {};
  g.pl.forEach((p, i) => {
   M.P.push(Math.round(p.x * 100), Math.round(p.z * 100), Math.round((p.y || 0) * 100), Math.round(wrap(p.a) * 1e3), Math.round(p.vx * 100), Math.round(p.vz * 100), Math.round((p.v || 0) * 100), p.st ? Math.round(p.st.t * 1e3) : -1);
   const o = {};
   for (const k of PF) p[k] !== void 0 && (o[k] = p[k]);
   const a = js(o);
   if (last.p[i] !== a) {
    last.p[i] = a;
    (d[i] ||= {}).f = o;
   }
   let s = "null";
   if (p.st) {
    const {t: _, ...q} = p.st;
    s = js(q);
   }
   if (last.st[i] !== s) {
    last.st[i] = s;
    (d[i] ||= {}).s = p.st ? JSON.parse(s) : 0;
   }
  });
  Object.keys(d).length && (m.d = d);
  const b = {};
  for (const k of BF) b[k] = g.b[k];
  b.shot = g.b.shot ? {
   t: g.b.shot.t,
   hit: g.b.shot.hit,
   make: g.b.shot.make,
   k: g.b.shot.k
  } : null;
  const bs = js(b);
  if (last.b !== bs) {
   last.b = bs;
   m.b = b;
  }
  const G = {};
  for (const k of GF) {
   let v = g[k];
   if (k === "pen" && v) {
    const {wait: wait, want: want, rnd: rnd, ...q} = v;
    v = q;
   }
   v === void 0 && (v = null);
   const s = js(v);
   if (last.g[k] !== s) {
    last.g[k] = s;
    G[k] = v;
   }
  }
  if (full || t > statT || g.ph === "end" && last.end !== 1) {
   statT = t + 1500;
   last.end = g.ph === "end" ? 1 : 0;
   G.stats = g.stats;
  }
  Object.keys(G).length && (m.g = G);
  if (evs.length) {
   m.e = evs.map(e => JSON.parse(e));
   evs = [];
  }
  (full || m.d || m.b || m.g || m.e) && L?.send(JSON.parse(js(m)));
  L?.send(M, true);
 }
 /* ---- the other phone ---- */ function queue(m) {
  const t = now();
  if (base === null) {
   base = t - m.T;
   head = m.T - 70;
  }
  const off = t - m.T;
  off < base ? base = off : base += Math.min(2, .01 * (off - base));
  const late = off - base;
  jit = late > jit ? jit + .25 * (late - jit) : jit * .996 + late * .004;
  if (cur && m.T <= cur.T) return;
  let i = Q.length;
  while (i && Q[i - 1].T > m.T) i--;
  Q.splice(i, 0, m);
  Q.length > 400 && Q.splice(0, 300);
 }
 let cur = null;
 const flip = {
  N: 0,
  rot: 1
 }, id = v => v == null || v < 0 ? v : (v + flip.N) % (flip.N * 2), tm = v => v === 0 ? 1 : v === 1 ? 0 : v, sw = a => Array.isArray(a) && a.length === 2 ? [ a[1], a[0] ] : a;
 function meta(k, v) {
  const r = flip.rot;
  if (v == null) return v;
  switch (k) {
  case "sc":
  case "bank":
  case "style":
  case "stats":
   return sw(v);

  case "set":
   return {
    ...v,
    t: tm(v.t),
    x: v.x * r,
    z: v.z * r
   };

  case "pk":
   return {
    id: id(v.id)
   };

  case "dead":
   return typeof v === "object" ? {
    ...v,
    t: tm(v.t),
    x: v.x * r,
    z: v.z * r,
    id: id(v.id)
   } : v;

  case "pen":
   return {
    ...v,
    t: tm(v.t)
   };

  case "shoot":
   return {
    ...v,
    turn: tm(v.turn),
    n: sw(v.n),
    i: sw(v.i)
   };

  case "taker":
  case "keeper":
  case "scorer":
   return id(v);

  case "kick":
  case "conc":
  case "goalT":
  case "off":
   return tm(v);

  case "lastPass":
   return {
    ...v,
    id: id(v.id),
    t: tm(v.t)
   };
  }
  return v;
 }
 function stOf(s) {
  if (!s) return null;
  const r = flip.rot, o = {
   ...s,
   t: 0
  };
  if (r < 0) {
   o.a != null && (o.a = wrap(o.a + Math.PI));
   if (o.k === "dive") {
    o.side = -o.side;
    o.z = -o.z;
    o.vz = -o.vz;
   }
   o.aim != null && (o.aim = -o.aim);
  }
  return o;
 }
 function apply(g, m) {
  const r = flip.rot;
  if (m.f) for (const p of g.pl) p.st = null;
  if (m.g) for (const k in m.g) {
   k === "ph" && m.g[k] !== g.ph && (g.wait = 0);
   g[k] = meta(k, m.g[k]) ?? void 0;
  }
  if (m.b) {
   for (const k of BF) g.b[k] = [ "own", "to", "lastP", "lock" ].includes(k) ? id(m.b[k]) ?? -1 : k === "lastT" ? tm(m.b[k]) : m.b[k];
   g.b.shot = m.b.shot ? {
    ...m.b.shot,
    t: tm(m.b.shot.t)
   } : null;
  }
  if (m.d) for (const i in m.d) {
   const p = g.pl[id(+i)], d = m.d[i];
   if (!p) continue;
   if (d.f) for (const k of PF) p[k] = d.f[k] ?? (k === "stun" ? 0 : k === "beat" ? null : void 0);
   d.s !== void 0 && (p.st = stOf(d.s));
  }
  if (m.e) for (const e of m.e) {
   const o = {
    ...e
   };
   o.p != null && (o.p = id(o.p));
   typeof o.q === "number" && o.e !== "shot" && (o.q = id(o.q));
   o.t != null && (o.t = tm(o.t));
   if (r < 0) {
    o.x != null && (o.x = -o.x);
    o.z != null && (o.z = -o.z);
   }
   g.ev.push(o);
  }
 }
 function place(g, a, b, k) {
  const r = flip.rot;
  for (const p of g.pl) {
   const o = id(p.id) * 8, j = Math.hypot(a.P[o] - b.P[o], a.P[o + 1] - b.P[o + 1]) > 220, q = j ? k < 1 ? 0 : 1 : k, l = (n, s) => (a.P[o + n] + (b.P[o + n] - a.P[o + n]) * q) / s;
   p.x = l(0, 100) * r;
   p.z = l(1, 100) * r;
   p.y = l(2, 100);
   const A = a.P[o + 3] / 1e3, D = wrap(b.P[o + 3] / 1e3 - A);
   p.a = wrap(A + D * q + (r < 0 ? Math.PI : 0));
   p.vx = l(4, 100) * r;
   p.vz = l(5, 100) * r;
   p.v = l(6, 100);
  }
  const j = Math.hypot(a.B[0] - b.B[0], a.B[2] - b.B[2]) > 320, q = j ? k < 1 ? 0 : 1 : k, l = (n, s) => (a.B[n] + (b.B[n] - a.B[n]) * q) / s;
  g.b.x = l(0, 100) * r;
  g.b.y = l(1, 100);
  g.b.z = l(2, 100) * r;
  g.b.vx = l(3, 100) * r;
  g.b.vy = l(4, 100);
  g.b.vz = l(5, 100) * r;
  const da = a.B[6], db = b.B[6];
  g.b.ph = (Math.abs(db - da) > 500 ? db : da + (db - da) * q) / 1e3;
  const N = i => a.n[i] + (b.n[i] - a.n[i]) * (b.n[i] < a.n[i] - .5 && i < 2 ? 1 : k);
  g.t = N(0);
  g.pt = N(1);
  g.clock = N(2);
 }
 function pump(dt) {
  const g = X.g;
  if (host || !g?.view) return;
  flip.N = g.pl.length / 2;
  flip.rot = g.mode === "pens" ? 1 : -1;
  pushInput();
  if (!cur) {
   const f = E.findIndex(e => e.f);
   if (f < 0 || !Q.length) {
    if (now() - (g.ask || 0) > 1e3) {
     g.ask = now();
     send({
      k: "full"
     });
    }
    return;
   }
   E.splice(0, f);
   cur = Q.shift();
   head = Math.max(cur.T, E[0].T);
   while (E.length && E[0].T <= head) apply(g, E.shift());
  }
  const want = now() - base - Math.min(140, (L?.way === "r" ? 60 : 30) + jit * 1.3), gap = want - head;
  Math.abs(gap) > 500 ? head = want : head += dt * 1e3 * (1 + Math.max(-.2, Math.min(.5, gap / 160)));
  for (const p of g.pl) p.st && (p.st.t += dt * rate);
  while (E.length && E[0].T <= head) apply(g, E.shift());
  let moved = false;
  while (Q.length && Q[0].T <= head) {
   cur = Q.shift();
   moved = true;
  }
  g.ctl = id(cur.c);
  if (moved) for (const p of g.pl) {
   const t = cur.P[id(p.id) * 8 + 7];
   p.st && t >= 0 && (p.st.t = t / 1e3 + Math.max(0, head - cur.T) / 1e3 * rate);
  }
  const a = cur, b = Q[0];
  if (b) {
   const span = Math.max(1, b.T - a.T), k = Math.max(0, Math.min(1, (head - a.T) / span));
   rate = Math.max(0, Math.min(1.2, 1e3 * (b.n[0] - a.n[0]) / span));
   place(g, a, b, k);
  } else {
   /* nothing newer yet: carry on for a moment the way everything was going */ place(g, a, a, 1);
   const t = Math.max(0, Math.min(.12, (head - a.T) / 1e3)) * rate;
   for (const p of g.pl) {
    p.x += p.vx * t;
    p.z += p.vz * t;
   }
   if (g.b.own < 0) {
    g.b.x += g.b.vx * t;
    g.b.z += g.b.vz * t;
   }
  }
  lead(g, dt);
 }
 /* his own man answers the thumb at once. The other phone has the last word: what it says later pulls him gently to the right place */ function lead(g, dt) {
  const S = X.S, c = g.pl[g.ctl], b = g.b, t = now(), ok = c && X.screen === "game" && g.ph === "play" && !c.st && !c.stun && !c.out && !c.gk && !(c.y > .05) && b.to !== c.id, calm = Math.exp(9 * -dt);
  if (old) {
   const o = g.pl[old.id];
   old.ox *= calm;
   old.oz *= calm;
   if (o && old.id !== g.ctl) {
    o.x += old.ox;
    o.z += old.oz;
   }
   (Math.hypot(old.ox, old.oz) < .02 || old.id === g.ctl) && (old = null);
  }
  if (!c) return;
  if (!pr || pr.id !== c.id || pr.g !== g) {
   pr && pr.g === g && Math.hypot(pr.ox, pr.oz) > .05 && (old = {
    id: pr.id,
    ox: pr.ox,
    oz: pr.oz
   });
   pr = {
    g: g,
    id: c.id,
    x: c.x,
    z: c.z,
    vx: c.vx,
    vz: c.vz,
    a: c.a,
    ox: 0,
    oz: 0,
    h: []
   };
  }
  if (ok) {
   const i = X.inp(), has = b.own === c.id, pc = c.pace || .5, big = S.HL > 40, top = (big ? i.run ? 6.9 + 1.9 * pc : 4.3 + .4 * pc : i.run ? 5.9 + 1.6 * pc : 3.6 + .4 * pc) * (has ? .93 + .05 * (c.dri || .5) : 1), k = Math.min(1, dt * (has ? 7 : 9));
   pr.vx += (i.x * top - pr.vx) * k;
   pr.vz += (i.z * top - pr.vz) * k;
   pr.x += pr.vx * dt;
   pr.z += pr.vz * dt;
   const D = Math.min(420, (L?.rtt || 60) + (t - base - head) + 18);
   pr.h.push([ t, pr.x, pr.z ]);
   while (pr.h.length > 2 && pr.h[1][0] < t - D) pr.h.shift();
   const q = pr.h[0];
   let ex = 0, ez = 0;
   if (q[0] <= t - D + 40) {
    ex = c.x - q[1];
    ez = c.z - q[2];
   }
   if (Math.hypot(ex, ez) > 2.4) {
    pr.x += ex;
    pr.z += ez;
    pr.h.length = 0;
   } else {
    const f = Math.min(1, dt * 6);
    ex *= f;
    ez *= f;
    pr.x += ex;
    pr.z += ez;
    for (const w of pr.h) {
     w[1] += ex;
     w[2] += ez;
    }
   }
   pr.ox = pr.x - c.x;
   pr.oz = pr.z - c.z;
   const m = Math.hypot(pr.ox, pr.oz), M = big ? 2.2 : 1.7;
   if (m > M) {
    pr.ox *= M / m;
    pr.oz *= M / m;
    pr.x = c.x + pr.ox;
    pr.z = c.z + pr.oz;
   }
   const v = Math.hypot(pr.vx, pr.vz);
   if (v > .8) {
    const d = wrap(Math.atan2(pr.vx, pr.vz) - pr.a);
    pr.a = wrap(pr.a + Math.max(-11 * dt, Math.min(11 * dt, d)));
   } else pr.a = c.a;
   c.vx = pr.vx;
   c.vz = pr.vz;
   c.v = v;
   c.a = pr.a;
  } else {
   pr.ox *= calm;
   pr.oz *= calm;
   pr.x = c.x + pr.ox;
   pr.z = c.z + pr.oz;
   pr.vx = c.vx;
   pr.vz = c.vz;
   pr.a = c.a;
   pr.h.length = 0;
  }
  c.x += pr.ox;
  c.z += pr.oz;
  if (b.own === c.id) bo = [ pr.ox, pr.oz ]; else {
   bo[0] *= calm;
   bo[1] *= calm;
  }
  b.x += bo[0];
  b.z += bo[1];
 }
 function pushInput() {
  const g = X.g, i = X.screen === "game" ? X.inp() : {
   x: 0,
   z: 0
  }, r = flip.rot, m = {
   k: "i",
   x: Math.round(i.x * r * 100) / 100,
   z: Math.round(i.z * r * 100) / 100,
   r: i.run ? 1 : 0,
   p: g.press2 ? 1 : 0,
   d: g.dbl ? 1 : 0,
   w: g.wantShot ?? null,
   wa: g.wantAim == null ? null : g.wantAim * r
  }, s = JSON.stringify(m), t = now();
  if (s === sent ? t - sentT < 120 : t - sentT < 15) return;
  sent = s;
  sentT = t;
  m.n = ++seq;
  send(m, true);
 }
 /* the actions go to the other phone; everything that only looks at the match stays as it is */ function wrapSim(S) {
  const o = {
   ...S
  };
  for (const f of [ "step", "next", "arrange", "restart", "place" ]) o[f] && (o[f] = () => {});
  let dv = null;
  for (const f of ACT) S[f] && (o[f] = (g, ...A) => {
   const r = flip.rot, m = {
    k: "a",
    f: f
   };
   if (TEAM.has(f)) {
    const ok = !REPLY.has(f) || S[f](g, 0);
    ok && send(m);
    return ok;
   }
   if (NOP.has(f)) {
    m.a = f === "penKick" ? [ A[0], (A[1] || 0) * r ] : f === "penDive" ? [ (A[0] || 0) * r ] : [];
    if (f === "penDive") {
     const s = m.a[0] + "|" + g.sc + (g.shoot ? g.shoot.n.map(a => a.length) : "");
     if (s === dv) return;
     dv = s;
    }
    send(m);
    return;
   }
   const p = A.shift();
   if (!p) return;
   m.p = id(p.id);
   if (REPLY.has(f)) {
    const ok = S[f](g, p);
    ok && send(m);
    return ok;
   }
   if (f === "pass") {
    A[0] *= r;
    A[1] *= r;
    A[3] != null && (A[3] = id(A[3]));
    m.pw = g.pw || 0;
   } else if (f === "trick") {
    A[0] = (A[0] || 0) * r;
    A[1] = (A[1] || 0) * r;
   } else f === "shoot" && A[1] != null && (A[1] *= r);
   m.a = A.map(v => v === void 0 ? null : v);
   send(m);
  });
  return o;
 }
 return {
  host: () => open("host"),
  join: c => open("join", c),
  leave() {
   close();
  },
  send: send,
  tick: tick,
  pump: pump,
  wrapSim: wrapSim,
  get on() {
   return state === "on" || state === "lost";
  },
  get state() {
   return state;
  },
  get isHost() {
   return host;
  },
  get peer() {
   return peer;
  },
  get code() {
   return L?.code || "";
  },
  get way() {
   return L?.way;
  },
  get rtt() {
   return L?.rtt;
  },
  get lag() {
   return Math.round(now() - base - head);
  },
  begin() {
   ready = false;
   last = null;
   evs = [];
   Q = [];
   E = [];
   cur = null;
   pr = old = null;
   bo = [ 0, 0 ];
   got0 = 0;
   base = null;
   due = 0;
   jit = 60;
   sent = "";
  },
  arrived() {
   send({
    k: "ready"
   });
  },
  get ready() {
   return ready;
  }
 };
}