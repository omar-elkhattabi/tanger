// The game itself: no graphics here, so it can be played and measured on its own.
import { duo, as, isC, give } from './duo.js';
export const HL = 14, HW = 8, GW = 1.6, GH = 2.05, R = .11, G = 9.81;
import { flags, traits } from './traits.js';
const hyp = Math.hypot, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a)*k;
const wrap = a => { while (a > Math.PI) a -= 2*Math.PI; while (a < -Math.PI) a += 2*Math.PI; return a; };
export const TRICK = { panna:.66, elastico:.46, roulette:.74, drag:.42, stepover:.5, flick:.34, sombrero:.8 };
const PTS = { panna:60, elastico:30, roulette:40, drag:15, stepover:15, flick:15, sombrero:70, wall:15, volley:40 };
const dir = t => t ? -1 : 1;
export function create(o){
  const g = { lock:o.lock ?? -1, open:!!o.open, dead:null, mode:o.mode || 'match', diff:o.diff ?? 1, human:o.human ?? [true, false], teams:o.teams, rnd:o.rnd || Math.random, sc:[0, 0], bank:[0, 0], style:[0, 0], t:0, clock:o.secs || 180, ph:'intro', pt:0, ev:[], pl:[], ctl:-1, kick:0, slow:1, stats:[0, 1].map(() => ({ shots:0, saves:0, tricks:0, pannas:0, passes:0, tackles:0 })), hist:['', ''] };
  for (let t = 0; t < 2; t++) for (let i = 0; i < 4; i++) { const s = o.teams[t][i], r = s.r.map(v => clamp((v - 40)/58, 0, 1)); g.pl.push({ id:t*4 + i, t, i, gk:i === 0, s, pace:r[0], pas:r[1], sho:r[2], dri:r[3], def:r[4], f:flags(s), agi:.84 + .21*r[3] + .09*r[0] - Math.max(0, s.h - 184)*.006 + (traits(s).includes('dribbler') ? .10 : 0), x:0, z:0, vx:0, vz:0, a:0, st:null, stun:0, inv:0, cd:0, boost:0, tx:0, tz:0, think:g.rnd()*.4, out:false, want:0, last:'' }); }
  g.b = { x:0, y:R, z:0, vx:0, vy:0, vz:0, cz:0, own:-1, lock:-1, lockT:0, to:-1, shot:null, lastT:0, lastP:-1, ph:0, air:0, wall:0 };
  if (o.human?.[0] && o.human[1]) duo(g); place(g, g.rnd() < .5 ? 0 : 1); g.ph = 'intro'; return g;
}
export const live = (g, t) => g.pl.filter(p => p.t === t && !p.out);
const own = g => g.b.own >= 0 ? g.pl[g.b.own] : null;
export function place(g, t){ g.dead = null;
  const H = [[-13.1, 0], [-1.1, 0], [-5, -4.2], [-5, 4.2]];
  for (const p of g.pl) { const s = dir(p.t), [x, z] = H[p.i]; p.x = (p.i === 1 && p.t !== t ? -3.4 : x)*s; p.z = z*s; if (p.out) { p.x = s*-HL*.6; p.z = HW + 3; } p.vx = p.vz = 0; p.a = Math.PI/2*s; p.st = null; p.stun = p.inv = p.cd = p.boost = 0; }
  let k = g.pl[t*4 + 1]; if (k.out) { k = live(g, t).find(p => !p.gk) || g.pl[t*4]; k.x = -1.1*dir(t); k.z = 0; }
  Object.assign(g.b, { x:0, y:R, z:0, vx:0, vy:0, vz:0, cz:0, own:-1, lock:-1, lockT:0, to:-1, shot:null, air:0 }); g.taker = k.id; g.kick = t; g.ph = 'ready'; g.pt = 0; auto(g);
}
// seconds until a man gets to the ball, or in front of the one who has it
export function eta(g, p){ const b = g.b, o = own(g), s = dir(p.t), v = 5.4 + 1.2*p.pace, to = !o && b.to >= 0 && g.pl[b.to].t !== p.t && !b.shot ? g.pl[b.to] : null, tr = to ? hyp(to.x - b.x, to.z - b.z)/Math.max(5, hyp(b.vx, b.vz)) : 2; let T; if (o) { if (o === p) return 0; const l = hyp(-s*HL - o.x, o.z) || 1; T = hyp(o.x + o.vx*.3 + (-s*HL - o.x)/l*.8 - p.x - p.vx*.18, o.z + o.vz*.3 - o.z/l*.8 - p.z - p.vz*.18)/v; const past = (p.x - o.x)*s; if (past > .3) T += Math.min(.8, .22 + past*.12); }
  else { T = 3; for (let k = 0; k <= Math.min(2, tr); k += .12) { const f = (1 - Math.exp(-.55*k))/.55, x = clamp(b.x + b.vx*f, -HL, HL), z = clamp(b.z + b.vz*f, -HW, HW), y = b.y + b.vy*k - .5*G*k*k; if (y < 1.6 && hyp(x - p.x - p.vx*.18, z - p.z - p.vz*.18) < v*k*.92 + .45) { T = k; break; } } if (T === 3 && to) { const l = hyp(-s*HL - to.x, to.z) || 1; T = .1 + hyp(to.x + to.vx*.2 + (-s*HL - to.x)/l*.8 - p.x - p.vx*.18, to.z + to.vz*.2 - to.z/l*.8 - p.z - p.vz*.18)/v; const past = (p.x - to.x)*s; if (past > .3) T += Math.min(.8, .22 + past*.12); } else if (T === 3) T = 1 + hyp(b.x - p.x, b.z - p.z)/v; } return T + p.stun + (p.st?.k === 'slide' ? .6 : 0); }
const best = (g, t, skip = -1) => { let b = null, d = 1e9; for (const p of g.pl) { if (p.t !== t || p.out || p.gk || p.id === skip) continue; const q = eta(g, p); if (q < d) { d = q; b = p; } } return [b, d]; };
// the one who goes: yours is always the man you hold
const first = (g, t) => { as(g, t); const c = g.human[t] && !(g.lock >= 0) ? g.pl[g.ctl] : null; return c && c.t === t && !c.gk && !c.out ? c : best(g, t)[0] || near(g, t); };
function auto(g){ if (g.lock >= 0) { g.ctl = g.lock; return; } if (g.dead) return; for (const t of [0, 1]) if (g.human[t]) { as(g, t); const b = g.b, o = own(g); if (o && o.t === t) { g.ctl = o.id; g.swT = g.t; g.swK = ''; continue; } if (b.to >= 0 && b.lastT === t && g.pl[b.to].t === t && !g.pl[b.to].gk) { g.ctl = b.to; continue; }
  const c = g.pl[g.ctl], bad = !c || c.out || c.gk || c.t !== t; if (!bad && g.swL > g.t) continue; const key = `${b.own}|${b.to}|${b.lastP}`, fresh = key !== g.swK; if (!bad && !fresh && g.t < (g.swN || 0)) continue; g.swN = g.t + .10; const [q, d] = best(g, t); if (!q || q === c) { g.swK = key; continue; } if (bad) { g.ctl = q.id; g.swK = key; continue; }
  if (c.st && ['poke', 'slide'].includes(c.st.k)) continue; const e = eta(g, c), i = g.inp || { x:0, z:0 }, m = hyp(i.x, i.z), x = b.x - c.x, z = b.z - c.z, l = hyp(x, z) || 1, going = m > .3 && (i.x*x + i.z*z)/(m*l) > .5, gap = (q.id === g.swF && g.t - (g.swT || -9) < 1.8 ? .60 : 0) + (fresh ? b.to >= 0 ? .12 : .24 : going ? e < .5 ? 9 : e < .9 ? .50 : .36 : .28);
  if (e - d > gap && g.t - (g.swT || -9) > (fresh ? .18 : .40)) { g.swF = c.id; g.ctl = q.id; g.swT = g.t; c.auto = 0; emit(g, 'switch', { p:q.id }); } g.swK = key; } }
function near(g, t, skip = -1){ let b = null, d = 1e9; const s = dir(t); for (const p of live(g, t)) { if (p.gk || p.id === skip) continue; const q = hyp(p.x - g.b.x - g.b.vx*.25, p.z - g.b.z - g.b.vz*.25) + ((p.x - g.b.x)*s > .6 ? 1.6 : 0) + p.stun*3; if (q < d) { d = q; b = p; } } return b || live(g, t)[0]; }
const press = (g, p) => { let d = 9; for (const q of g.pl) if (q.t !== p.t && !q.out && !q.stun) d = Math.min(d, hyp(q.x - p.x, q.z - p.z)); return d; };
function lane(g, t, x, z, X, Z){ let m = 9; const dx = X - x, dz = Z - z, L = dx*dx + dz*dz || 1; for (const q of g.pl) { if (q.t === t || q.out || q.stun > .3) continue; const k = clamp(((q.x - x)*dx + (q.z - z)*dz)/L, .06, 1); m = Math.min(m, hyp(q.x - x - dx*k, q.z - z - dz*k)/(.55 + .6*k)); } return m; }
const emit = (g, e, o = {}) => g.ev.push({ e, ...o });
export function points(g, p, k){ const again = g.hist[p.t] === k ? .4 : 1; g.hist[p.t] = k; const v = Math.round(PTS[k]*again); if (g.style[p.t] < 1) { g.style[p.t] = Math.min(1, g.style[p.t] + v/260); if (g.style[p.t] >= 1) emit(g, 'full', { t:p.t }); } if (g.mode === 'panna') g.bank[p.t] = Math.min(9, g.bank[p.t] + (k === 'panna' || k === 'sombrero' ? 2 : k === 'elastico' || k === 'roulette' ? 1 : 0)); emit(g, 'style', { t:p.t, k, v, p:p.id }); }

/* ---- on the ball ---- */
export const AIR = .32; // how fast a struck ball loses pace
// when a flying ball gets to x, and where it is then
export function meet(b, x){ const c = b.shot ? AIR : .06, q = 1 - c*(x - b.x)/(b.vx || 1e-6); if (!(q > .02)) return null; const T = -Math.log(q)/c, E = (1 - q)/c; return { T, z:b.z + b.vz*E + b.cz/c*(T - E), y:b.y + b.vy*T - .5*(G + (b.dip || 0))*T*T }; }
function free(g, p, vx, vy, vz){ const b = g.b; b.dip = 0; b.kt = g.t; b.own = -1; b.vx = vx; b.vy = vy; b.vz = vz; b.cz = 0; b.lock = p.id; b.lockT = .28; b.lastT = p.t; b.lastP = p.id; b.to = -1; b.shot = null; b.air = 0; b.wall = 0; }
export function target(g, p, dx, dz){
  const m = hyp(dx, dz); let best = null, bs = -1e9; const ux = m > .2 ? dx/m : Math.sin(p.a), uz = m > .2 ? dz/m : Math.cos(p.a);
  for (const q of live(g, p.t)) { if (q === p || q.stun > .4) continue; const x = q.x + q.vx*.3 - p.x, z = q.z + q.vz*.3 - p.z, d = hyp(x, z) || 1, off = Math.acos(clamp((x*ux + z*uz)/d, -1, 1)); const s = -off*(m > .2 ? 4.2 : 1.6) + Math.min(2.4, lane(g, p.t, p.x, p.z, q.x, q.z))*.9 + Math.min(3, press(g, q))*.35 - Math.max(0, d - 11)*.15 - (d < 2.2 ? 2 : 0) + (g.human[p.t] && g.pw || 0)*Math.min(2.2, d*.16) - (q.gk ? 1.8 : 0) + (q.x - p.x)*dir(p.t)*.05; if (s > bs) { bs = s; best = q; } }
  return best;
}
const back = (g, p) => { as(g, p.t); const r = g.ret; if (!r || !g.human[p.t] || r.T < g.t || r.id === p.id || g.pl[r.id].t !== p.t || g.pl[r.id].out) return null; g.ret = null; return g.pl[r.id]; };
export function pass(g, p, dx, dz, chip){
  if (p.st && !['juggle'].includes(p.st.k)) return; const q = back(g, p) || target(g, p, dx, dz); if (!q) return; p.st = { k:'pass', t:0, d:.34, hit:p.gk ? .16 : .1, to:q.id, chip:chip || g.b.y > .45, foot:1 }; const a = Math.atan2(q.x - p.x, q.z - p.z); p.st.a = a; if (p.gk && g.b.hands) { p.st.hand = chip ? 'over' : 'roll'; p.st.d = .6; p.st.hit = .32; }
}
function doPass(g, p){ g.lastPass = { id:p.id, t:g.t };
  const q = g.pl[p.st.to], b = g.b; let D = hyp(q.x - b.x, q.z - b.z), chip = p.st.chip; const v = chip ? 8 + D*.35 : clamp(8.6 + D*.8, 9.6, 17)*(.94 + .1*p.pas), T = D/v*(chip ? 1 : 1.1), lead = q.gk ? 0 : .8;
  let X = clamp(q.x + q.vx*T*lead, -HL + .6, HL - .6), Z = clamp(q.z + q.vz*T*lead, -HW + .5, HW - .5); if (!chip && !q.gk) { let bl = lane(g, p.t, b.x, b.z, X, Z), X0 = X, Z0 = Z; if (bl < 1.25) for (const [i, j] of [[.9, 0], [-.9, 0], [0, .9], [0, -.9], [.9, .9], [-.9, .9], [.9, -.9], [-.9, -.9], [1.7, 0], [0, 1.7], [0, -1.7], [-1.7, 0]]) { const x = clamp(X0 + i, -HL + .6, HL - .6), z = clamp(Z0 + j, -HW + .5, HW - .5), l = lane(g, p.t, b.x, b.z, x, z) - hyp(i, j)*.10; if (l > bl + .04) { bl = l; X = x; Z = z; } } }
  const e = (1 - p.pas)*.05*(g.human[p.t] ? .5 : 1)*(p.f.maker ? .45 : 1); let a = Math.atan2(X - b.x, Z - b.z) + (g.rnd() - .5)*e; D = hyp(X - b.x, Z - b.z);
  free(g, p, Math.sin(a)*v, chip ? Math.min(6, G*(D/v)*.5) : .25, Math.cos(a)*v); b.to = q.id; g.stats[p.t].passes++; emit(g, 'kick', { p:p.id, v, pass:1 }); if (!q.gk && !p.gk) { const s = dir(p.t), x = clamp(p.x + s*(4 + 2.5*g.rnd()), -HL + 1.5, HL - 2.2); if ((x - p.x)*s > 1.8 && g.rnd() < .62) { const z0 = (q.z > p.z ? -1 : 1)*(1.5 + 2*g.rnd()); p.run = 1.5; p.think = 1.2; p.pk = `-1|${q.id}`; p.rest = false; p.gx = null; p.tx = x; p.tz = clamp(p.z + z0, -HW + 1.1, HW - 1.1); } }
  if (!q.gk) give(g, p.t, q.id); if (p.st.two) onetwo(g, p.t); else if (p.st.lift) loft(g, p.t);
}
export function again(g, p){ const S = p && p.st; if (!S || S.done || !['shot', 'volley'].includes(S.k) || S.pen) return false; S.fin = Math.min(2, (S.fin || 0) + 1); const h = Math.max(S.hit, S.t + .13); S.d += h - S.hit; S.hit = h; return true; } // second tap: placed, third: chipped
export function onetwo(g, t){ as(g, t); const o0 = own(g)?.st; if (o0 && o0.k === 'pass' && !o0.done && own(g).t === t && !own(g).gk) { o0.two = 1; return true; } const L = g.lastPass; if (!L || g.t - L.t > .6 || g.pl[L.id].t !== t) return false; const p = g.pl[L.id], s = dir(t); if (p.gk) return false; p.run = 2.8; p.think = 1.6; p.tx = clamp(p.x + s*5, -HL + 1, HL - 2); p.tz = clamp(p.z*.9, -HW + 1, HW - 1); g.ret = { id:p.id, T:g.t + 3.5 }; return true; }
export function loft(g, t){ const o0 = own(g)?.st; if (o0 && o0.k === 'pass' && !o0.done && own(g).t === t && !own(g).gk) { o0.lift = 1; return true; } const L = g.lastPass, b = g.b; if (!L || g.t - L.t > .4 || b.own >= 0 || b.lastT !== t || b.y > .8 || b.to < 0) return false; const q = g.pl[b.to], v = hyp(b.vx, b.vz) || 1, D = hyp(q.x + q.vx*.5 - b.x, q.z + q.vz*.5 - b.z); b.vy = clamp(.5*G*D/v, 1.5, 9); b.air = 1; return true; }
export function shoot(g, p, pow, aim){
  if (p.gk) return pass(g, p, dir(p.t), 0, true); if (p.st && p.st.k !== 'juggle') return; const b = g.b, s = dir(p.t), vol = b.y > .4; const back = Math.cos(p.a - Math.PI/2*s) < -.25;
  p.st = { k:vol && back && b.y > .8 ? 'bicycle' : vol ? 'volley' : 'shot', t:0, d:(vol ? .64 : .66), hit:(vol ? .18 : .23), pow, aim, foot:1, a:Math.atan2(s*HL - p.x, (aim ?? 0)*GW*.8 - p.z) }; if (p.st.k === 'bicycle') { p.st.d = .95; p.st.hit = .24; p.st.y0 = b.y; p.st.a = wrap(p.st.a + Math.PI); }
}
function doShot(g, p){
  const b = g.b, s = dir(p.t), S = p.st, D = hyp(s*HL - b.x, b.z), hot = g.style[p.t] >= 1, k = g.pl[(1 - p.t)*4]; if (hot) g.style[p.t] = 0;
  let aim = S.aim; if (aim == null) aim = k.z > .1 ? -.8 : k.z < -.1 ? .8 : (g.rnd() < .5 ? -.8 : .8);
  const v = (17.5 + 13.5*S.pow)*(.9 + .16*p.sho)*(hot ? 1.22 : 1)*(S.k === 'shot' ? 1 : 1.06), er = (g.human[1 - p.t] ? [1.8, 1.1, 1.05][g.diff] : 1)*(.10 + .42*(1 - p.sho))*(p.f.finisher && D < 8 ? .7 : 1)*(p.f.long && D >= 8 ? .65 : 1)*(D/9)*(press(g, p) < 1.3 ? 1.35 : 1)*(hot ? .35 : 1)*(S.k === 'bicycle' ? 1.35 : 1), n = () => g.rnd() + g.rnd() + g.rnd() - 1.5;
  const F = S.fin || 0, v1 = F === 1 ? v*.80 : F === 2 ? 7.5 + D*.45 : v, Z = clamp(aim, -1, 1)*GW*.79 + n()*er*.85*(F ? .6 : 1), Y = F === 2 ? 1.45 + n()*er*.3 : clamp(.28 + S.pow*1.3 + n()*er*.6, .13, 3), X = s*HL, L = hyp(X - b.x, Z - b.z), c = AIR, dip = F === 2 ? 0 : (F ? 2 : 1 + 6*S.pow), T = Math.max(.12, -Math.log(Math.max(.2, 1 - c*L/v1))/c), E = (1 - Math.exp(-c*T))/c, cz = F === 1 ? (Z > b.z ? -1 : 1)*(8 + 6*p.sho) : F === 2 ? 0 : (g.rnd() < .5 ? -1 : 1)*(2 + 6*p.sho)*(hot ? 1.5 : 1)*(D > 5 ? 1 : 0);
  free(g, p, (X - b.x)/E, (Y - b.y)/T + .5*(G + dip)*T, (Z - b.z - cz/c*(T - E))/E); b.dip = dip; b.cz = cz; b.shot = { t:p.t, p:p.id, at:g.t, hot, k:S.k }; g.stats[p.t].shots++; if (S.k !== 'shot') points(g, p, 'volley'); emit(g, 'kick', { p:p.id, v, shot:1, hot, k:S.k });
}
function ahead(g, p, a, reach){ let b = null, d = reach; for (const q of g.pl) { if (q.t === p.t || q.out || q.gk || q.stun > .25) continue; const x = q.x - p.x, z = q.z - p.z, D = hyp(x, z); if (D < d && Math.cos(Math.atan2(x, z) - a) > .62) { d = D; b = q; } } return b; }
export function trick(g, p, dx, dz){
  const b = g.b, m = hyp(dx, dz), a = m > .3 ? Math.atan2(dx, dz) : p.a; if (p.gk || p.cd > 0) return;
  if (p.st && p.st.k === 'juggle' && b.y > .5) { const q = ahead(g, p, a, 3); return start(g, p, 'sombrero', a, q); }
  if (p.st) return; const rel = wrap(a - p.a), q = ahead(g, p, m > .3 ? a : p.a, 2.5), qd = q ? hyp(q.x - p.x, q.z - p.z) : 9;
  if (m < .3) return start(g, p, 'flick', p.a, null);
  if (Math.abs(rel) > 2.1) return start(g, p, 'drag', a, null);
  if (Math.abs(rel) > .62) { const c = near1(g, p); return start(g, p, c && c[1] < 1.25 ? 'roulette' : 'elastico', a, c && c[1] < 2.4 ? c[0] : null, Math.sign(rel)); }
  return start(g, p, q ? (qd < .8 ? 'roulette' : 'panna') : 'stepover', a, q);
}
function near1(g, p){ let b = null, d = 9; for (const q of g.pl) if (q.t !== p.t && !q.out && !q.gk) { const D = hyp(q.x - p.x, q.z - p.z); if (D < d) { d = D; b = q; } } return b && [b, d]; }
function start(g, p, k, a, q, side){
  const b = g.b, S = p.st = { k, t:0, d:TRICK[k], a0:p.a, a, x:p.x, z:p.z, bx:b.x, bz:b.z, q:q ? q.id : -1, side:side || (g.rnd() < .5 ? -1 : 1), foot:1, ok:true }; p.cd = .22; g.stats[p.t].tricks++;
  if (q) { const same = g.hist[p.t] === k ? .22 : 0, base = { panna:.60, elastico:.72, roulette:.8, sombrero:.78 }[k] ?? 1, late = q.st && (q.st.k === 'poke' || q.st.k === 'slide') ? .35 : 0, hard = g.human[p.t] ? [.22, .15, .09][g.diff] : [-.25, -.2, -.15][g.diff]; S.ok = g.rnd() < base + .28*p.dri - .3*q.def + (p.f.dribbler ? .12 : 0) - (q.f.wall ? .08 : 0) - same + late + hard; }
  if (k === 'panna') { const D = hyp(q.x - p.x, q.z - p.z); S.go = D + 1.35; S.a = Math.atan2(q.x - p.x, q.z - p.z); const w = Math.abs(p.z) > HW - 1.6 ? -Math.sign(p.z)*Math.sign(Math.sin(S.a) || 1) : S.side; S.side = w || 1; }
  if (k === 'sombrero') { S.go = q ? hyp(q.x - p.x, q.z - p.z) + 1.6 : 2.6; S.y0 = b.y; if (q) S.a = Math.atan2(q.x - p.x, q.z - p.z); }
  p.inv = S.ok ? S.d*.92 : .1; emit(g, 'trick', { p:p.id, k, ok:S.ok });
}
const ez = k => k*k*(3 - 2*k);
function runTrick(g, p, dt){ // scripted feet, free result
  const S = p.st, b = g.b, k = clamp(S.t/S.d, 0, 1), sn = Math.sin(S.a), cs = Math.cos(S.a), rx = -cs, rz = sn; let u = 0, w = 0, bu = 0, bw = 0, by = R, face = S.a; const q = S.q >= 0 ? g.pl[S.q] : null;
  if (S.k === 'panna') { if (S.ok && k > .06 && k < .8 && S.q >= 0) { /* he goes for the ball, not with the runner */ const f = g.pl[S.q], l = f.vx*rx + f.vz*rz, m = -S.side*(k < .5 ? 1.1 : .3); f.vx += rx*(m - l)*Math.min(1, 20*dt); f.vz += rz*(m - l)*Math.min(1, 20*dt); } u = S.go*ez(k) - .3*k; w = S.side*.74*Math.sin(Math.PI*Math.pow(k, 1.35)); bu = lerp(.4, S.go + .15, clamp((k - .12)/.62, 0, 1)); bw = 0;
    if (!S.ok && k > .34) { free(g, p, sn*1.5 + rx*S.side*1.2, .8, cs*1.5 + rz*S.side*1.2); b.lock = p.id; b.lockT = .5; p.st = null; p.stun = .35; return; } }
  else if (S.k === 'elastico') { const o = -.32*Math.sin(Math.PI*clamp(k/.42, 0, 1)); u = 1.35*ez(k); bu = u + .42; bw = 0; w = 0; const oa = S.a - S.side*Math.PI/2; bw = 0; b.x = p.x + Math.sin(S.a)*(.42) + Math.sin(oa)*-o*1.2; face = lerp(S.a0, S.a0 + wrap(S.a - S.a0), ez(clamp((k - .3)/.6, 0, 1))); bu = u + .42 + o*1.1; }
  else if (S.k === 'roulette') { u = 1.75*ez(k); bu = u + .1 + .26*Math.cos(k*6.28); bw = S.side*.24*Math.sin(k*6.28); face = S.a + S.side*6.283*ez(k); }
  else if (S.k === 'drag') { u = .5*ez(clamp((k - .35)/.65, 0, 1)); const f0 = S.a0; const m = ez(k); b.x = lerp(S.bx, S.x + sn*.95, m); b.z = lerp(S.bz, S.z + cs*.95, m); b.y = R; face = S.a0 + wrap(S.a - S.a0)*ez(clamp((k - .2)/.75, 0, 1)); }
  else if (S.k === 'stepover') { u = 1.9*k; bu = u + .5; }
  else if (S.k === 'sombrero') { u = S.go*.94*ez(k); bu = lerp(.35, S.go + .1, k); by = Math.max(R, S.y0*(1 - k) + R*k + 4*2.25*k*(1 - k)); }
  else if (S.k === 'flick') { p.vx *= .94; p.vz *= .94; p.x += p.vx*dt; p.z += p.vz*dt; b.x = p.x + Math.sin(p.a)*.36; b.z = p.z + Math.cos(p.a)*.36; b.y = lerp(R, .5, ez(k)); if (k >= 1) { p.st = { k:'juggle', t:0, d:1.05 }; b.vy = 4.3; points(g, p, 'flick'); } return; }
  const nx = clamp(S.x + sn*u + rx*w, -HL + .4, HL - .4), nz = clamp(S.z + cs*u + rz*w, -HW + .4, HW - .4); p.vx = lerp(p.vx, (nx - p.x)/dt, .5); p.vz = lerp(p.vz, (nz - p.z)/dt, .5); p.x = nx; p.z = nz; p.a = wrap(face);
  if (S.k !== 'drag') { b.x = clamp(S.x + sn*bu + rx*bw, -HL + R, HL - R); b.z = clamp(S.z + cs*bu + rz*bw, -HW + R, HW - R); b.y = by; }
  if (!S.done && k > (S.k === 'panna' ? .45 : .4)) { S.done = 1; if (S.ok) { if (q) { q.stun = { panna:.95, elastico:.6, roulette:.6, sombrero:.8 }[S.k] || 0; q.beat = S.k; q.beatS = S.side; } if (S.k === 'panna') { g.stats[p.t].pannas++; emit(g, 'panna', { p:p.id, q:S.q }); } points(g, p, S.k); } else if (q && S.k !== 'panna' && hyp(q.x - b.x, q.z - b.z) < 1.5) { steal(g, q, p); return; } }
  if (k >= 1) { p.st = null; p.a = wrap(S.a); const v = S.k === 'drag' ? 2 : 5.2; p.vx = sn*v; p.vz = cs*v; b.y = Math.max(R, by); p.boost = S.k === 'drag' ? .2 : .8; p.cd = .28; }
}
function steal(g, q, p){ const a = q.a, S = q.st, sl = S && S.k === 'slide'; g.stats[q.t].tackles++; p.st = null; p.stun = Math.max(p.stun, sl ? .85 : S && !S.soft ? .62 : .46); p.beat = sl ? 'fall' : 'robbed'; p.beatS = Math.sin(a - p.a) > 0 ? 1 : -1; p.vx += Math.sin(a)*(sl ? 1.5 : 1); p.vz += Math.cos(a)*(sl ? 1.5 : 1);
  if (g.human[q.t] || g.rnd() < .55 + .3*q.def) { take(g, q); if (!sl) q.st = null; q.inv = Math.max(q.inv, .7); q.boost = .7; } else free(g, q, Math.sin(a)*3.4 + (g.rnd() - .5)*3, .8, Math.cos(a)*3.4 + (g.rnd() - .5)*3); emit(g, 'steal', { p:q.id, q:p.id }); }
function take(g, p){ const b = g.b, was = b.lastT; b.hands = p.gk && !(b.lastT === p.t && b.lastP >= 0 && b.lastP !== p.id) && hyp(p.x + dir(p.t)*HL, p.z) < 4.5; b.sp = hyp(b.vx, b.vz) > 3 && !b.hands ? { vx:b.vx, vz:b.vz, t:g.t } : null; b.own = p.id; b.vx = b.vz = b.vy = b.cz = 0; b.shot = null; b.air = 0; if (b.to === p.id && b.wall && b.lastT === p.t) points(g, p, 'wall'); b.to = -1; b.wall = 0; b.lastT = p.t; b.lastP = p.id; p.hold = 0; if (was !== p.t) { g.hist[p.t] = ''; emit(g, 'turn', { t:p.t }); } give(g, p.t, p.id); if (g.human[1 - p.t] && was !== p.t) give(g, 1 - p.t, near(g, 1 - p.t).id); }
export function light(g, p){ if (g.ph !== 'play' || p.gk) return; tackle(g, p, false, true); }
export function superSlide(g, p){ const S = p.st; if (!S || S.k !== 'slide' || S.sup || S.t > .32) return false; S.sup = 1; S.v0 = (S.v0 || 5)*1.3; S.d += .12; return true; }
// he goes for the ball where it is going to be, at the pace of the man who has it
const REACH = { x:1.9, o:2.0, q:2.9 };
export function tackle(g, p, slide, soft){ const b = g.b, c = own(g), hum = g.human[p.t] && isC(g, p); if (p.gk) return;
  if (hum) { const k = slide ? 'q' : soft ? 'x' : 'o'; if (p.st || p.stun || p.cd > 0) { p.ask = { k, t:g.t + .28 }; return; } p.ask = null; const d = hyp(b.x - p.x, b.z - p.z);
    if (c && c.t !== p.t && d > REACH[k]) { const q = live(g, p.t).filter(q => q !== p && !q.gk && !q.stun && !q.st && hyp(b.x - q.x, b.z - q.z) < 1.7)[0]; if (q && g.lock < 0) { g.ctl = q.id; g.swT = g.t; emit(g, 'switch', { p:q.id }); return tackle(g, q, slide, soft); } p.auto = 1.6; p.autoK = k; return; } }
  if (p.st || p.stun || p.cd > 0) return; const a = Math.atan2(b.x + (c ? c.vx : b.vx)*.1 - p.x, b.z + (c ? c.vz : b.vz)*.1 - p.z); if (Math.abs(wrap(a - p.a)) < (hum ? 2.6 : 1.5)) p.a = a; p.auto = 0;
  p.st = { k:slide ? 'slide' : 'poke', t:0, d:slide ? .86 : soft ? .42 : .50, a:p.a, foot:1, soft, v0:hyp(p.vx, p.vz) };
  if (hum && c && c.t !== p.t && !c.gk && !c.st && !c.inv && !c.stun && hyp(c.x - p.x, c.z - p.z) > .75 && g.rnd() < [.04, .12, .24][g.diff]*(.5 + c.dri) + (c.f.dribbler ? .06 : 0)) { /* a good one sees it coming and knocks it past him */ const w = p.z > c.z ? -1 : 1; c.inv = .42; c.boost = .55; c.think = .3; c.vz += w*2.6*(Math.abs(c.z + w) > HW - .8 ? -1 : 1); }
  emit(g, 'lunge', { p:p.id, slide }); }
// who comes out with it: the angle and the timing decide, not a die
function wins(g, p, c, S){ const sl = S.k === 'slide', back = Math.cos(Math.atan2(p.x - c.x, p.z - c.z) - c.a) < -.55, sk = .22*(p.def - c.dri) + (p.f.wall ? .06 : 0) + (p.f.strong ? .04 : 0) - (c.f.dribbler ? .05 : 0) - (c.f.strong ? .05 : 0);
  if (g.human[p.t]) return g.rnd() < (sl ? [1.05, .98, .92] : S.soft ? [1, .80, .72] : [1.05, .92, .84])[g.diff] - (back ? S.soft ? .30 : sl ? .10 : .16 : 0) + sk;
  return g.rnd() < (g.human[c.t] ? [.26, .56, .66][g.diff] : .60) + (sl ? .1 : 0) - (back ? .22 : 0) + sk; }
export function swap(g, t){ if (g.lock >= 0) return; as(g, t); const q = best(g, t, g.ctl)[0]; if (q) g.ctl = q.id; g.swL = g.t + 1; g.swT = g.t; }

/* ---- bodies ---- */
/* a runner bends his run: he leans into the turn and gives up pace for it, instead of sliding round */
function steer(p, tx, tz, dt, has){ const v = hyp(p.vx, p.vz), w = hyp(tx, tz), ag = p.agi; if (w < .05) { const k = Math.max(0, v - 22*dt)/(v || 1); p.vx *= k; p.vz *= k; return; }
  const hd = Math.atan2(tx, tz); if (v < 1.3) { const ac = 24*dt, ex = tx - p.vx, ez = tz - p.vz, e = hyp(ex, ez); if (e > ac) { p.vx += ex/e*ac; p.vz += ez/e*ac; } else { p.vx = tx; p.vz = tz; } return; }
  const h0 = Math.atan2(p.vx, p.vz), d = wrap(hd - h0), A = Math.abs(d), turn = Math.min(13, 26*ag*(has || 1)/Math.max(1.6, v)), w1 = p.w = (p.w || 0) + (clamp(d*11, -turn, turn) - (p.w || 0))*Math.min(1, 22*dt), h = h0 + (Math.abs(w1*dt) > A ? d : w1*dt), want = w*(A > 2.35 ? .12 : 1 - .62*Math.pow(Math.min(1, A/2.2), 1.3)), v1 = want > v ? Math.min(want, v + 18*(p.f.quick ? 1.14 : 1)*(1 - .35*Math.min(1, v/8))*dt) : Math.max(want, v - 22*(A > 2.35 ? 1.25 : 1)*dt); p.vx = Math.sin(h)*v1; p.vz = Math.cos(h)*v1; }
function move(g, p, dx, dz, spr, dt){
  const has = g.b.own === p.id, m = Math.min(1, hyp(dx, dz)); let top = spr ? 5.7 + 1.5*p.pace : 3.7 + .4*p.pace; if (has) top *= .9 + .05*p.dri; if (p.boost > 0) top *= 1.16; if (g.b.own >= 0 && g.pl[g.b.own].t !== p.t && !g.human[p.t]) top *= [.80, .94, .97][g.diff];
  const tx = m > .08 ? dx/hyp(dx, dz)*top*m : 0, tz = m > .08 ? dz/hyp(dx, dz)*top*m : 0, _ = steer(p, tx, tz, dt, has ? spr ? .96 : 1.14 : 0);
  p.x += p.vx*dt; p.z += p.vz*dt; const v = hyp(p.vx, p.vz); let want = p.a; if (v > .5) want = Math.atan2(p.vx, p.vz); if (!has && v < 4.4) { const bd = Math.atan2(g.b.x - p.x, g.b.z - p.z); want = v < .5 ? bd : p.look ? bd : want; } p.a = wrap(p.a + clamp(wrap(want - p.a), -(9 + 5*Math.min(1, v/3))*dt, (9 + 5*Math.min(1, v/3))*dt)); p.v = v;
}
function bodies(g, dt){
  for (const p of g.pl) { if (p.out) continue; const L = p.gk ? HL + .1 : HL - .32; p.x = clamp(p.x, -L, L); p.z = clamp(p.z, -HW + .3, HW - .3); const D = g.dead; if (D && p.t !== D.t && !p.gk) { const x = p.x - D.x, z = p.z - D.z, d = hyp(x, z) || 1; if (d < 2.6) { p.x += x/d*Math.min(5*dt, 2.6 - d); p.z += z/d*Math.min(5*dt, 2.6 - d); } } }
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const p = g.pl[i], q = g.pl[j]; if (p.out || q.out || p.st?.k === 'panna' || q.st?.k === 'panna' || p.st?.k === 'sombrero' || q.st?.k === 'sombrero') continue; const x = q.x - p.x, z = q.z - p.z, d = hyp(x, z) || .01, m = .62; if (d < m) { const k = (m - d)/2/d, o = g.b.own; const w = p.t === q.t ? 1 : 1 + .62*((q.f.strong ? 1 : 0) - (p.f.strong ? 1 : 0)); /* a strong man gives no ground */ p.x -= x*k*w; p.z -= z*k*w; q.x += x*k*(2 - w); q.z += z*k*(2 - w); if (p.t !== q.t && (o === p.id || o === q.id)) { const c = o === p.id ? p : q, r = c === p ? q : p; const sh = (c.f.strong ? .55 : 1)*(r.f.strong ? 1.35 : 1); const front = Math.cos(Math.atan2(r.x - c.x, r.z - c.z) - Math.atan2(c.vx, c.vz)) > .45 && hyp(c.vx, c.vz) > 1.6, mine = isC(g, r); if (front && !c.st && !c.inv && !r.stun && !(c.gk && g.b.hands) && !r.st && !(r.cd > 0) && !(r.gk) && g.rnd() < dt*sh*(mine ? 1.6 : isC(g, c) ? [1, 2.4, 3.4][g.diff] : 1.6)) tackle(g, r, false, true); } } }
}
/* ---- the ball ---- */
// no walls: the ball goes out and comes back with a kick-in, a corner or the keeper
function out(g){
  const b = g.b, s = Math.sign(b.x) || 1, end = Math.abs(b.x) > HL; let t = 1 - b.lastT, k = 'in', x = clamp(b.x, -HL + .5, HL - .5), z = Math.sign(b.z)*(HW - .35);
  if (end) { const def = s > 0 ? 1 : 0; if (t === def) { k = 'goal'; x = s*(HL - 1.3); z = 0; } else { k = 'corner'; x = s*(HL - .4); z = (Math.sign(b.z) || 1)*(HW - .4); } }
  const c = k === 'goal' ? g.pl[t*4] : live(g, t).filter(p => !p.gk).sort((a, e) => hyp(a.x - x, a.z - z) - hyp(e.x - x, e.z - z))[0] || g.pl[t*4];
  g.dead = { t, k, x, z, T:0, id:c.id }; b.shot = null; b.to = -1; b.cz = 0; for (const p of g.pl) if (p.st && p.st.k !== 'dive') p.st = null; if (!c.gk) give(g, t, c.id); emit(g, 'out', { p:c.id, t, k });
}
function deadball(g, dt){ const b = g.b, d = g.dead, c = g.pl[d.id]; d.T += dt;
  if (d.T < .55) { const f = Math.pow(.02, dt); b.vy -= G*dt; b.vx *= f; b.vz *= f; b.x += b.vx*dt; b.z += b.vz*dt; b.y = Math.max(R, b.y + b.vy*dt); if (b.y === R) b.vy = 0; } else { b.x = d.x; b.z = d.z; b.y = R; b.vx = b.vz = b.vy = 0; }
  if (d.T > .6 && (hyp(c.x - d.x, c.z - d.z) < .6 || d.T > 3.4)) { g.dead = null; c.x = d.x - Math.sign(d.x)*(d.k === 'in' ? 0 : .2); c.z = d.z; c.a = d.k === 'in' ? (d.z > 0 ? Math.PI : 0) : Math.PI/2*(d.k === 'goal' ? dir(d.t) : -Math.sign(d.x)); c.stun = 0; take(g, c); c.inv = .9; c.think = .35; } }
const soak = (b, o, x, z, dt) => { const q = b.sp, w = 15; for (const [k, v, X] of [['x', 'vx', x], ['z', 'vz', z]]) { const T = o[v], e = X - b[k]; q[v] += (w*w*e - 2*w*(q[v] - T))*dt; b[k] += q[v]*dt; } };
function ball(g, dt){ if (g.dead) return deadball(g, dt);
  const b = g.b, o = own(g); b.lockT -= dt; if (b.lockT <= 0) b.lock = -1;
  if (o) { b.px = b.x; b.pz = b.z; const S = o.st;
    if (S && S.k === 'juggle') { b.vy -= G*dt; b.y += b.vy*dt; const x = o.x + Math.sin(o.a)*.4, z = o.z + Math.cos(o.a)*.4; b.x += (x - b.x)*Math.min(1, 12*dt); b.z += (z - b.z)*Math.min(1, 12*dt); if (b.y < .34 && b.vy < 0) { b.y = Math.max(R, b.y); o.st = null; o.cd = .1; } }
    else if (S && S.k === 'bicycle' && !S.done) { /* up over him, where his foot meets it */ const k = Math.min(1, S.t/S.hit), q = Math.min(1, 14*dt); b.y = lerp(S.y0, 1.74, k) + .16*Math.sin(Math.PI*k); b.x += (o.x + Math.sin(o.a)*.2 - b.x)*q; b.z += (o.z + Math.cos(o.a)*.2 - b.z)*q; } else if (S && S.k in TRICK) { /* placed by the trick */ }
    else if (o.gk && b.hands) { if (S && S.hand) inHand(b, o, S); else if (S && S.k === 'dive') { const h = gloves(S), s = dir(o.t); b.x = o.x + s*(.42 - .10*h[2]); b.z = o.z + h[0]; b.y = Math.max(R, h[1]); } else { b.x += (o.x + Math.sin(o.a)*.32 - b.x)*Math.min(1, 16*dt); b.z += (o.z + Math.cos(o.a)*.32 - b.z)*Math.min(1, 16*dt); b.y += (1.02 - b.y)*Math.min(1, 9*dt); } }
    else if (S && S.k === 'shot' && !S.done && b.y < .6) { const l = .50 + .02*(o.v || 0), side = .12, k = Math.min(1, 15*dt), x = o.x + Math.sin(S.a)*l - Math.cos(S.a)*side, z = o.z + Math.cos(S.a)*l + Math.sin(S.a)*side; b.sp = null; b.x += (x - b.x)*k + o.vx*dt*(1 - k); b.z += (z - b.z)*k + o.vz*dt*(1 - k); b.y += (R - b.y)*Math.min(1, 14*dt); }
    else { const v = o.v || 0; b.ph += dt*(5 + v*1.25); const tw = v > 1 ? Math.min(1, Math.abs(o.w || 0)/7) : 0, l = (.40 + .035*v + .05*v*(.5 + .5*Math.sin(b.ph)))*(1 - .34*tw), side = .13; const x = o.x + Math.sin(o.a)*l - Math.cos(o.a)*side*(v < 1 ? 0 : 1), z = o.z + Math.cos(o.a)*l + Math.sin(o.a)*side*(v < 1 ? 0 : 1), k = Math.min(1, (15 + 11*tw)*dt); if (b.sp && (g.t - b.sp.t > .36 || o.st)) b.sp = null; if (b.sp) soak(b, o, x, z, dt); else { b.x += (x - b.x)*k + o.vx*dt*(1 - k); b.z += (z - b.z)*k + o.vz*dt*(1 - k); } b.y += (R - b.y)*Math.min(1, 14*dt); }
    b.x = clamp(b.x, -HL + R, HL - R); b.z = clamp(b.z, -HW + R, HW - R); return; }
  b.vz += b.cz*dt; b.vy -= (G + (b.shot ? b.dip || 0 : 0))*dt; const dr = b.shot ? AIR : b.y > R + .02 ? .06 : .55; b.vx -= b.vx*dr*dt; b.vz -= b.vz*dr*dt; if (b.y <= R + .02) { const v = hyp(b.vx, b.vz), f = Math.max(0, v - 1.3*dt)/(v || 1); b.vx *= f; b.vz *= f; }
  const ox = b.x; b.x += b.vx*dt; b.y += b.vy*dt; b.z += b.vz*dt; let hit = 0;
  if (b.y < R) { b.y = R; if (b.vy < -1.2) { hit = -b.vy*.4; b.vy *= -.58; emit(g, 'bounce', { v:-b.vy }); } else b.vy = 0; b.cz *= .5; }
  if (b.y > 3.6) { b.y = 3.6; b.vy = -Math.abs(b.vy)*.3; }
  const wall = (ax, s, v) => { b[ax] = s*v; const w = b['v' + ax]; b['v' + ax] = -w*.74; b.cz = 0; b.wall = 1; if (Math.abs(w) > 1.5) emit(g, 'wall', { v:Math.abs(w), high:b.y > .95 }); if (b.shot) { b.shot = null; } };
  if (g.open && g.ph === 'play' && Math.abs(b.z) > HW + R) return out(g); if (!g.open && Math.abs(b.z) > HW - R) wall('z', Math.sign(b.z), HW - R);
  const s = Math.sign(b.x) || 1;
  if (Math.abs(b.x) > HL - R && g.ph === 'play') {
    const post = [-GW, GW].find(z => Math.abs(b.z - z) < .16 && b.y < GH + .1), bar = Math.abs(b.y - GH) < .16 && Math.abs(b.z) < GW;
    if (Math.abs(ox) <= HL && (post !== undefined || bar)) { b.x = s*(HL - .17); b.vx *= -.62; if (bar) b.vy += (b.y > GH ? 2 : -2); else b.vz += (b.z - post)*22; b.shot = null; b.cz = 0; emit(g, 'post', { v:hyp(b.vx, b.vz) }); }
    else if (Math.abs(b.z) < GW && b.y < GH) { if (Math.abs(b.x) > HL + R) return goal(g, s > 0 ? 0 : 1); }
    else if (!g.open) wall('x', s, HL - R); else if (Math.abs(b.x) > HL + R) return out(g);
  }
  if (g.ph === 'goal') { if (Math.abs(b.x) > HL + .85) { b.x = s*(HL + .85); b.vx *= -.08; b.vz *= .3; b.vy *= .3; } if (Math.abs(b.x) > HL && Math.abs(b.z) > GW - R) { b.z = Math.sign(b.z)*(GW - R); b.vz *= -.1; } }
  if (g.ph !== 'play') return;
  const sp = hyp(b.vx, b.vz); let best = null, bd = 9;
  for (const p of g.pl) { if (p.out || p.id === b.lock || p.stun > .15 || p.st && !['run'].includes(p.st.k) && !(p.gk && p.st.k === 'dive')) continue; if (p.gk && b.shot && b.shot.t !== p.t) continue; const d = hyp(b.x - p.x, b.z - p.z), r = p.id === b.to ? .92 : b.shot ? .27 : b.to >= 0 && g.pl[b.to].t !== p.t ? (g.t - (b.kt || 0) < .16 ? .12 : sp > 9 ? .25 : .38) : sp > 10 ? .46 : .62; if (d < r && b.y < (p.gk ? 2 : 1.35) && d < bd) { bd = d; best = p; } }
  if (best) { const p = best, mine = p.id === b.to || p.t === b.lastT; if (!mine && sp > 9.5 && g.rnd() > .55 + .35*p.def || b.shot && !mine && sp > 13) { if (!(b.nod > g.t)) { b.nod = g.t + .25; b.lock = p.id; b.lockT = .25; b.vx *= -.22 + g.rnd()*.4; b.vz = b.vz*.4 + (g.rnd() - .5)*5; b.vy = 1 + g.rnd()*2; b.shot = null; b.to = -1; b.cz = 0; emit(g, 'block', { p:p.id }); } } else { const hi = b.y > .55, vy = b.vy; take(g, p); emit(g, 'touch', { p:p.id }); if (hi && !p.gk) { p.st = { k:'juggle', t:.35, d:1.05 }; b.vy = Math.max(1.6, Math.min(3, -vy*.35)); } } }
}
function inHand(b, o, S){ // the keeper's roll, overarm throw and drop kick
  const k = clamp(S.t/S.hit, 0, 1), c = Math.cos(o.a), n = Math.sin(o.a); let side = 0, f = .3, y = 1; if (S.hand === 'roll') { side = -.26; f = k < .5 ? lerp(.25, -.42, k*2) : lerp(-.42, .5, k*2 - 1); y = k < .5 ? lerp(1, .85, k*2) : lerp(.85, .22, k*2 - 1); } else if (S.hand === 'over') { side = -.30; f = k < .55 ? lerp(.2, -.38, k/.55) : lerp(-.38, .32, (k - .55)/.45); y = k < .55 ? lerp(1, 1.75, k/.55) : lerp(1.75, 2.15, (k - .55)/.45); } else { f = .3 + .25*k; y = lerp(1, .42, k*k); }
  b.x = o.x + c*side + n*f; b.z = o.z - n*side + c*f; b.y = y; }
function goal(g, t){
  const b = g.b, p = g.pl[b.lastP], og = p.t !== t; g.ph = 'goal'; g.pt = 0; const worth = g.mode === 'panna' ? 1 + g.bank[t] : 1; g.sc[t] += worth; g.bank = [0, 0]; g.scorer = og ? near(g, t).id : p.id; g.goalT = t; emit(g, 'goal', { t, p:g.scorer, og, worth, y:b.y, z:b.z, v:hyp(b.vx, b.vz), hot:b.shot?.hot, k:b.shot?.k }); g.conc = 1 - t;
  if (g.mode === 'last') { const c = live(g, t).filter(q => !q.gk), out = c.find(q => q.id === g.scorer) || c[0]; g.leave = out ? out.id : -1; }
}
const over = g => g.mode === 'last' ? g.sc.some(s => s >= 3) || g.clock <= 0 && g.sc[0] !== g.sc[1] : g.mode === 'match' ? g.sc.some(s => s >= 5) || g.clock <= 0 && g.sc[0] !== g.sc[1] : g.clock <= 0 && g.sc[0] !== g.sc[1];
export function next(g){ if (g.leave >= 0) { g.pl[g.leave].out = true; g.leave = -1; } if (over(g)) { g.ph = 'end'; g.pt = 0; emit(g, 'end'); } else place(g, g.conc); }

/* ---- keepers ---- */
function keeper(g, p, dt){
  const b = g.b, s = dir(p.t), gx = -s*HL, S = p.st, foe = b.shot && b.shot.t !== p.t;
  if (b.own === p.id) { p.hold += dt; if (g.human[p.t] && g.ctl === p.id && p.hold < 8 && g.inp) { if (S) { if (S.k === 'dive' && S.t >= S.d) p.st = null; return; } const i = g.inp; if (b.hands) { p.look = 0; move(g, p, i.x*.42, i.z*.42, false, dt); p.x = s*clamp(p.x*s, -HL + 1, -HL + 4); p.z = clamp(p.z, -4, 4); } else move(g, p, i.x, i.z, i.run, dt); if (p.x*s < -HL + 1) { p.x = s*(-HL + 1); p.vx = 0; } return; } p.a = wrap(p.a + clamp(wrap(Math.PI/2*s - p.a), -6*dt, 6*dt)); if (S) { if (S.k === 'dive' && S.t >= S.d) p.st = null; return; } p.vx *= .85; p.vz *= .85; p.v = 0; const m = b.hands ? .9 : .35; if (p.hold > m) { const q = live(g, p.t).filter(q => q !== p).sort((a, c) => Math.min(3, press(g, c)) + Math.min(2.5, lane(g, p.t, p.x, p.z, c.x, c.z)) - Math.min(3, press(g, a)) - Math.min(2.5, lane(g, p.t, p.x, p.z, a.x, a.z)))[0]; if (q) pass(g, p, q.x - p.x, q.z - p.z, lane(g, p.t, p.x, p.z, q.x, q.z) < .9); } return; }
  if (S && S.k === 'dive') { // his hands and the ball arrive together, or he is honestly short of it
    const u = clamp(S.t/S.T, 0, 1), aft = Math.max(0, S.t - S.T); p.vx = p.vz = 0; p.v = 0; p.z = S.z0 + S.side*(S.go*u*(2 - u) + (S.far > .7 ? .16*(1 - Math.exp(-aft*7)) : 0)); p.a = wrap(p.a + clamp(wrap(Math.PI/2*s - p.a), -12*dt, 12*dt));
    if (S.t >= S.d) p.st = null; if (foe && !S.done && (b.x - p.x)*s <= .44) { S.done = 1; if (S.save && b.y < 2.5) saved(g, p, S, b); else b.miss = 1; } return; }
  if (foe && Math.sign(b.vx) === -s && !S) { const m = meet(b, p.x + s*.42); b.seen = (b.seenBy === b.shot ? b.seen : 0) + dt; b.seenBy = b.shot; p.look = 1; p.a = wrap(p.a + clamp(wrap(Math.PI/2*s - p.a), -9*dt, 9*dt)); p.vx *= .8;
    if (!m || m.T < 0 || Math.abs(m.z) > GW + .45 || m.y > GH + .4) { p.vz *= .85; p.z += p.vz*dt; p.v = Math.abs(p.vz); return; } // going wide: he leaves it
    const lv = g.human[1 - p.t] ? g.diff : g.human[p.t] ? 2 - g.diff : 1, re = [.21, .17, .145][lv] - .05*p.def + (b.shot.hot ? .05 : 0) - (hyp(b.x - gx, b.z) < 9.5 ? .085 : 0) /* close in he reads the backswing */, z = m.z, y = clamp(m.y, .12, 2.35), T = m.T, d = z - p.z, far = Math.abs(d), late = b.seen < re;
    if (late && T > .10) { p.vz *= .8; p.z += p.vz*dt; p.v = Math.abs(p.vz); return; }
    const go = .20 + Math.min(1.7, far)*.17; if (!late && T > go) { const v = clamp(d*7, -2.3 - p.def, 2.3 + p.def); p.vz = lerp(p.vz, v, Math.min(1, 10*dt)); p.z = clamp(p.z + p.vz*dt, -1.45, 1.45); p.v = Math.abs(p.vz); return; }
    const q = .42 + .72*Math.sqrt(g.rnd()), R = (late ? .55 : .56 + clamp(T - .02, 0, .32)*(3.0 + 1.5*p.def) - (y > 1.75 && far > .8 ? .22 : 0) - (y < .4 && far > 1 ? .16 : 0))*q*(g.human[p.t] ? [1.24, .96, .84][g.diff] : g.human[1 - p.t] ? [.80, .91, 1.10][g.diff] : 1)*(b.shot.hot ? .8 : 1), save = far < R;
    const arm = far < .45 ? far : Math.min(far, .45 + Math.min(1, (far - .45)/.8)*.62); let gone = Math.max(0, far - arm); if (!save) gone = Math.max(0, Math.min(gone, R - arm) - .24);
    p.st = { k:'dive', t:0, T:Math.max(.07, T), d:Math.max(.07, T) + (far > .7 ? 1.05 : .42), side:Math.sign(d) || 1, far, arm:!save && !gone ? Math.min(arm, Math.max(.2, far - .34)) : arm, y, z0:p.z, go:gone, save }; emit(g, 'dive', { p:p.id }); return; }
  const bx = b.x + b.vx*.1, bz = b.z + b.vz*.1, D = hyp(bx - gx, bz), own1 = own(g), thru = own1 && own1.t !== p.t && D < 8 && !g.pl.some(q => q.t === p.t && !q.gk && !q.out && (q.x - b.x)*s < -.2 && Math.abs(q.z - b.z*.7) < 1.6), out = clamp(.5 + (D < 9 ? (9 - D)*.17 : 0) + (thru ? 1.0 : 0), .5, Math.max(.5, Math.min(thru ? 2.7 : 1.7, D - 1.1))), l = D || 1; let X = gx + (bx - gx)/l*out, Z = bz/l*out*1.15; Z = clamp(Z, -1.35, 1.35); X = gx + s*Math.max(.35, Math.abs(X - gx));
  if (b.own < 0 && !b.shot && D < 3.6 && hyp(b.vx, b.vz) < 7) { X = b.x; Z = b.z; } const O = own(g), rush = g.human[p.t] && g.call && (!O || O.t !== p.t) && D < 9; if (rush) { X = b.x; Z = b.z; if (O && !O.inv && hyp(b.x - p.x, b.z - p.z) < .95 && g.rnd() < dt*4) { O.stun = .45; O.st = null; g.stats[p.t].saves++; take(g, p); return; } } const dx = X - p.x, dz = Z - p.z, d = hyp(dx, dz); p.look = 1; const v = Math.min(rush ? 5.6 : 4.8, d*7); if (own1 && own1.t !== p.t && !own1.inv && !own1.st && !g.human[p.t] && hyp(b.x - p.x, b.z - p.z) < .85 && g.rnd() < dt*[1.2, 2.2, 3][g.diff]) { own1.stun = .4; g.stats[p.t].saves++; take(g, p); return; } p.vx = lerp(p.vx, d ? dx/d*v : 0, Math.min(1, 12*dt)); p.vz = lerp(p.vz, d ? dz/d*v : 0, Math.min(1, 12*dt)); p.x += p.vx*dt; p.z += p.vz*dt; p.v = hyp(p.vx, p.vz); p.a = wrap(p.a + clamp(wrap(Math.atan2(b.x - p.x, b.z - p.z) - p.a), -9*dt, 9*dt));
}
// where his gloves are, sideways from him and up, at any moment of a save
export function gloves(S){ const e = u => u*u*(3 - 2*u), u = e(clamp(S.t/S.T, 0, 1)), a = Math.max(0, S.t - S.T); if (!a) return [S.side*S.arm*u, 1 + (S.y - 1)*u, 0]; if (S.far > .7) { const f = clamp(a/.27, 0, 1), up = e(clamp((S.t - S.d + .52)/.50, 0, 1)); return [S.side*S.arm*(1 - .12*f)*(1 - up), (S.y + (.15 - S.y)*f*f)*(1 - up) + 1.02*up, up]; } const up = e(clamp((a - .04)/.26, 0, 1)); return [S.side*S.arm*(1 - up), S.y + (1.04 - S.y)*up, up]; }
function saved(g, p, S, b){ const v = hyp(b.vx, b.vz), hot = b.shot?.hot, s = dir(p.t), hold = hot ? 0 : S.far < .55 ? v < 21 ? .92 : .6 : S.far < 1.25 ? v < 18 ? .6 : .25 : .08; g.stats[p.t].saves++; b.x = p.x + s*.42; b.z = p.z + S.side*S.arm; b.y = S.y;
  if (g.rnd() < hold) { take(g, p); b.hands = true; emit(g, 'save', { p:p.id, held:1 }); return; }
  b.lastT = p.t; b.lastP = p.id; b.lock = p.id; b.lockT = .55; b.shot = null; b.cz = 0; b.to = -1; const w = S.side; // strong hands: away from the goal, and wide when he can
  if (S.far > .6) { b.vx = s*(1.5 + g.rnd()*3); b.vz = w*(5 + g.rnd()*3.5); } else { b.vx = s*(4 + g.rnd()*3); b.vz = (g.rnd() - .5)*8; } b.vy = S.y > 1.5 ? 2.5 + g.rnd()*2 : 1 + g.rnd()*1.6; emit(g, 'save', { p:p.id, held:0 }); }

/* ---- thinking ---- */
// gets to a place, stops there, and stays until it is worth moving again
function to(g, p, X, Z, far, keep, slow, dt){ const j = hyp(X - (p.gx ?? X), Z - (p.gz ?? Z)); if (p.gx == null || j > 6) { p.gx = X; p.gz = Z; } else { const k = 1 - Math.exp(-dt*(hyp(p.gx - p.x, p.gz - p.z) > 3 ? 5 : 8)); p.gx += (X - p.gx)*k; p.gz += (Z - p.gz)*k; } const x = p.gx - p.x, z = p.gz - p.z, d = hyp(x, z); if (p.rest) { if (d < (g.idle > .8 ? Math.min(keep, .5) : keep)) return move(g, p, 0, 0, false, dt); p.rest = false; } if (d < .28) { p.rest = true; return move(g, p, 0, 0, false, dt); } p.fast = d > far + (p.fast ? -.8 : .2); const m = p.fast ? 1 : Math.min(1, Math.max(.36, d/slow)); return move(g, p, x/d*m, z/d*m, p.fast, dt); }
function brain(g, p, dt){
  const b = g.b, o = own(g), s = dir(p.t); p.think -= dt; p.look = 0;
  if (o === p) { // on the ball
    const D = hyp(s*HL - p.x, p.z), pr = press(g, p), hard = g.diff;
    if (p.st?.k === 'juggle') { if (p.st.t > .5 && b.y > .5 && D < 9 && g.rnd() < dt*6) shoot(g, p, .5 + g.rnd()*.4, null); }
    else if ((p.think <= 0 || pr < (g.human[1 - p.t] ? [1.4, 1.75, 2.5][g.diff] : 1.5) && p.think < (g.human[1 - p.t] ? [.3, .36, .6][g.diff] : .30) && p.hurry !== g.b.lastP && (p.hurry = g.b.lastP, true)) && !p.st) { p.think = (g.human[1 - p.t] ? [.46, .34, .25] : [.42, .3, .2])[hard]*(.7 + g.rnd()*.6); const open = lane(g, p.t, p.x, p.z, s*HL, 0), c = ahead(g, p, Math.atan2(s*HL - p.x, -p.z*.6), 2.1);
      const want = (g.human[1 - p.t] ? [.42, .80, .80][hard] : 1)*(D < 5 ? 1 : D < 8 ? .8 : D < 11 ? .34 : 0)*(open > .5 ? 1 : .35)*(.7 + .5*p.sho);
      if (g.rnd() < want) return shoot(g, p, clamp(.25 + g.rnd()*.55, 0, 1), g.rnd() < .35 + .08*hard ? null : (g.rnd() < .5 ? -1 : 1)*(.35 + g.rnd()*.65));
      const cq = c && hyp(c.x - p.x, c.z - p.z); if (c && cq > .85 && cq < 2 && g.rnd() < (.18 + .5*p.dri)*[.5, .6, .85][hard]) { const r = g.rnd(), a = Math.atan2(c.x - p.x, c.z - p.z); return r < .36 ? trick(g, p, Math.sin(a), Math.cos(a)) : trick(g, p, Math.sin(p.a + (r < .68 ? .95 : -.95)), Math.cos(p.a + (r < .68 ? .95 : -.95))); }
      let best = null, bs = -9; for (const q of live(g, p.t)) { if (q === p || q.gk && pr > 1.2) continue; const L = lane(g, p.t, p.x, p.z, q.x, q.z), v = Math.min(2, L)*1.1 + Math.min(3, press(g, q))*.6 + (q.x - p.x)*s*.13 - (q.gk ? 2 : 0) - (L < 1 ? 2.8 : 0) + (q.id === g.lock ? (press(g, q) > 1.8 ? 1.3 : .3) : 0); if (v > bs) { bs = v; best = q; } } if (best && bs > 1.1 && g.rnd() < (pr < 2 ? .8 : best.id === g.lock ? .42 : .2)) return pass(g, p, best.x - p.x, best.z - p.z, false); }
    let ax = s*HL - p.x, az = -p.z*(D < 7 ? .9 : .35), l = hyp(ax, az) || 1; ax /= l; az /= l; for (const q of g.pl) { if (q.t === p.t || q.out) continue; const x = p.x - q.x, z = p.z - q.z, d = hyp(x, z) || 1; if (d < 2.6) { const f = (2.6 - d)*.55/d; ax += x*f*.4 - z*f*(x*0 + (p.z > q.z ? -1 : 1))*0; az += z*f + (Math.abs(z) < .4 ? (p.z > 0 ? -.6 : .6) : 0); } } if (Math.abs(p.z) > HW - 1.2) az -= Math.sign(p.z)*.7; return move(g, p, ax, az, pr > 2.2 || p.boost > 0, dt);
  }
  if (b.to === p.id) { const T = .22, x = b.x + b.vx*T - p.x, z = b.z + b.vz*T - p.z, L = hyp(b.vx, b.vz) || 1, off = ((p.x - b.x)*b.vz - (p.z - b.z)*b.vx)/L; const near0 = hyp(p.x - b.x, p.z - b.z) < 3; return move(g, p, near0 ? x : p.vx*.2 - off*b.vz/L*1.6 + x*.12, near0 ? z : p.vz*.2 + off*b.vx/L*1.6 + z*.12, true, dt); }
  const att = o ? o.t === p.t : b.lastT === p.t && b.own < 0, mates = live(g, p.t).filter(q => !q.gk);
  if (!o && first(g, p.t) === p && !b.shot) return move(g, p, b.x + b.vx*.3 - p.x, b.z + b.vz*.3 - p.z, true, dt);
  if (att) { const pk = `${b.own}|${b.to}`; if (p.think <= 0 || p.pk !== pk && !(p.run > 0) && p.think > .12 && g.rnd() < .5) { p.pk = pk; p.think = .45 + g.rnd()*.35; let bs = -99; const others = mates.filter(q => q !== p && q !== o); const tx0 = p.tx, tz0 = p.tz; for (let k = 0; k < 19; k++) { const same = k === 18; if (same && tx0 == null) break; const X = same ? tx0 : clamp(b.x + s*(-3.5 + g.rnd()*10.5), -HL + 1.5, HL - 1.6), Z = same ? tz0 : (g.rnd()*2 - 1)*(HW - 1.1); const db = hyp(X - b.x, Z - b.z); if (db < 3.8) continue; let op = 9; for (const q of g.pl) if (q.t !== p.t && !q.out) op = Math.min(op, hyp(q.x - X, q.z - Z)); let sp = 9; for (const q of others) sp = Math.min(sp, hyp((q.tx || q.x) - X, (q.tz || q.z) - Z)); const v = Math.min(3, op)*1.2 + Math.min(1.8, lane(g, p.t, b.x, b.z, X, Z))*2.9 + Math.min(5, sp)*.85 - Math.max(0, 4.6 - sp)*1.5 + (same ? g.idle > .8 ? -1 : 1.1 : 0) + (X - b.x)*s*.16 - Math.abs(db - 6.6)*.16 - hyp(X - p.x, Z - p.z)*.16 + (hyp(s*HL - X, Z) < 5 ? .7 : 0); if (v > bs) { bs = v; p.tx = X; p.tz = Z; } } }
    p.look = hyp(p.tx - p.x, p.tz - p.z) < 1; const d0 = o ? hyp(p.x - o.x, p.z - o.z) : 9; if (d0 < 3.4 && !(p.run > 0)) { /* out of his way */ const e = Math.sign(p.z - o.z - o.vz*.2 || 1), z = Math.abs(p.z + e*2) > HW - .8 ? -e : e, l0 = hyp(p.tx - p.x, p.tz - p.z) || 1, x = (p.tx - p.x)/l0*.6 + s*.4, y = (p.tz - p.z)/l0*.4 + z*.8, l = hyp(x, y) || 1; p.gx = null; p.rest = false; return move(g, p, x/l, y/l, o.v > 3.4, dt); } return to(g, p, p.tx, p.tz, p.run > 0 ? .6 : p.x*s < b.x*s + 1 && p.tx*s > p.x*s + 1 ? 1.2 : 2.4, 1, 1, dt); }
  // defending
  const c = o || g.pl[b.lastP], presser = o && o.gk && b.hands ? null : first(g, p.t); const cx = c.x, cz = c.z, gx = -s*HL;
  if (p === presser || g.human[p.t] && g.ctl >= 0 && presser && presser.id === g.ctl && mates.filter(q => q.id !== g.ctl).sort((a, e) => hyp(a.x - cx, a.z - cz) - hyp(e.x - cx, e.z - cz))[0] === p && g.call) { const l = hyp(gx - cx, cz) || 1, k = [1.35, 1.27, 1.1][g.human[p.t] ? 2 : g.diff]*clamp(1.35 - .45*(g.idle || 0), .5, 1), X = cx + c.vx*.18 + (gx - cx)/l*k, Z = cz + c.vz*.18 - cz/l*k, d = hyp(cx - p.x, cz - p.z), D = hyp(X - p.x, Z - p.z); p.look = d < 3.2; if (o && !p.st && !p.cd && d < 1.5 && (!g.human[p.t] || g.lock >= 0 && p.id !== g.lock) && g.rnd() < dt*(g.human[1 - p.t] ? [.30, 1.0, 1.5] : g.human[p.t] ? [1.1, .9, .7] : [.55, 1.15, 1.9])[g.diff]*(1 + Math.min(2, g.idle || 0))*(o.st ? .5 : 1)) { tackle(g, p, false); p.cd = .7; return; } return move(g, p, (X - p.x)*Math.min(1, 1.4/(D || 1)), (Z - p.z)*Math.min(1, 1.4/(D || 1)), D > 1.1, dt); }
  const foes = live(g, 1 - p.t).filter(q => !q.gk && q !== c), mine = mates.filter(q => q !== presser); let q = foes.find(f => f.id === p.mk); const taken = f => mine.some(m => m !== p && m.mk === f.id); if (!q || g.t > (p.mkT || 0) || taken(q)) { q = [...foes].sort((a, e) => hyp(a.x - p.x, a.z - p.z) + (taken(a) ? 9 : 0) - hyp(e.x - p.x, e.z - p.z) - (taken(e) ? 9 : 0))[0]; p.mk = q ? q.id : -1; p.mkT = g.t + 1.4 + g.rnd()*.6; } let X, Z; if (q) { const lo = !g.human[p.t] && g.human[1 - p.t] ? [.16, .08, .04][g.diff] : 0; X = lerp(q.x, gx, .26 + lo) + (b.x - q.x)*.10; Z = lerp(q.z, 0, .24) + (b.z - q.z)*.14; } else { X = lerp(b.x, gx, .55); Z = b.z*.4; } { const dx = X - b.x, dz = Z - b.z, d = hyp(dx, dz) || 1, min = Math.min(3, .8 + Math.abs(b.x - gx)*.35); if (d < min) { X = b.x + dx/d*min; Z = b.z + dz/d*min; } for (const m of mine) { if (m === p) continue; const x = X - (m.gx ?? m.x), z = Z - (m.gz ?? m.z), l = hyp(x, z) || .1; if (l < 2.4 && p.i > m.i) { X += x/l*(2.4 - l)*.7; Z += (z || (p.i & 1 ? 1 : -1))/l*(2.4 - l)*.7; } } X = clamp(X, -HL + .8, HL - .8); Z = clamp(Z, -HW + .7, HW - .7); }
  p.look = 1; to(g, p, X, Z, 1.8, .7, .9, dt);
}

/* ---- one tick ---- in: {x, z, run} stick in world axes ---- */
export function step(g, dt, inp){ as(g, 0); g.inp = inp; tick(g, dt, inp); as(g, 0); }
function tick(g, dt, inp){
  g.t += dt; g.pt += dt;
  if (g.ph === 'intro' || g.ph === 'end') return;
  if (g.ph === 'ready') { if (g.pt > 1.1) { g.ph = 'play'; take(g, g.pl[g.taker]); g.b.lastT = g.kick; emit(g, 'whistle'); } return; }
  if (g.ph === 'goal') { ball(g, dt); const c = g.pl[g.scorer]; for (const p of g.pl) { if (p.out) continue; if (p.st && (p.st.t += dt) > p.st.d) p.st = null; p.stun = Math.max(0, p.stun - dt); if (p.st) continue; if (!p.gk && g.pt > .5) { /* everyone jogs back to his own half */ const s = dir(p.t), X = [0, -2.4, -5, -5][p.i]*s - p.x, Z = [0, .6, -4.2, 4.2][p.i]*s - p.z, d = hyp(X, Z) || 1, m = Math.min(1, d/1.2)*(d < .3 ? 0 : 1); move(g, p, X/d*m, Z/d*m, false, dt); } else if (false) { const X = c.x*.6, Z = 5.4, d = hyp(X - p.x, Z - p.z); if (g.pt < 1.5 && d > .6) move(g, p, X - p.x, Z - p.z, true, dt); else { move(g, p, 0, 0, false, dt); p.a = wrap(p.a + clamp(wrap(-p.a), -7*dt, 7*dt)); p.cel = 1; } } else if (p.t === c.t && !p.gk && g.pt > .5) { const k = p.id % 4, X = c.x + (k & 1 ? 1.5 : -1.5), Z = c.z - .7, d = hyp(X - p.x, Z - p.z); move(g, p, d > .5 ? X - p.x : 0, d > .5 ? Z - p.z : 0, d > 3, dt); if (d < .7) p.cel = 1; } else move(g, p, 0, 0, false, dt); } bodies(g, dt); return; }
  { const O = own(g); g.idle = O && !O.gk && O.v < 1.8 && !O.st ? (g.idle || 0) + dt : Math.max(0, (g.idle || 0) - dt*3); } g.clock -= dt; if (g.clock <= 0 && over(g)) { g.ph = 'end'; g.pt = 0; emit(g, 'end'); return; } if (g.clock <= 0 && !g.gold) { g.gold = 1; emit(g, 'gold'); }
  for (const p of g.pl) { if (p.out) continue; if (g.duo) { as(g, p.t); inp = g.inp || { x:0, z:0 }; } if (g.dead && g.dead.id === p.id) { p.stun = 0; p.st = null; const x = g.dead.x - p.x, z = g.dead.z - p.z, l = hyp(x, z) || 1, m = Math.min(1, l/.8); move(g, p, x/l*m, z/l*m, l > 2, dt); continue; } p.cel = 0; if (p.run > 0) p.run -= dt; p.cd = Math.max(0, p.cd - dt); p.inv = Math.max(0, p.inv - dt); p.boost = Math.max(0, p.boost - dt); const S = p.st, b = g.b;
    if (p.stun > 0) { p.stun = Math.max(0, p.stun - dt); if (!p.stun) p.beat = null; const f = Math.pow(.02, dt); p.vx *= f; p.vz *= f; p.x += p.vx*dt; p.z += p.vz*dt; p.v = hyp(p.vx, p.vz); if (S && !(S.k in TRICK)) p.st = null; if (b.own !== p.id) continue; }
    if (p.ask) { if (g.t > p.ask.t || !isC(g, p) || b.own >= 0 && g.pl[b.own].t === p.t) p.ask = null; else if (!S && !p.stun && !(p.cd > 0)) { const k = p.ask.k; p.ask = null; tackle(g, p, k === 'q', k === 'x'); if (p.st) continue; } }
    if (S) { S.t += dt;
      if (S.k in TRICK) { if (b.own !== p.id) p.st = null; else runTrick(g, p, dt); continue; }
      if (['shot', 'volley', 'bicycle', 'pass'].includes(S.k)) { const f = Math.pow(S.k === 'shot' ? S.t < S.hit ? .30 : S.t < S.hit + .16 ? .22 : .03 : .08, dt); p.vx *= f; p.vz *= f; p.x += p.vx*dt; p.z += p.vz*dt; p.v = hyp(p.vx, p.vz); p.a = wrap(p.a + clamp(wrap(S.a - p.a), -13*dt, 13*dt)); if (!S.done && S.t >= S.hit) { S.done = 1; if (b.own === p.id) S.k === 'pass' ? doPass(g, p) : doShot(g, p); } if (S.t >= S.d) p.st = null; continue; }
      if (S.k === 'poke' || S.k === 'slide') { const sl = S.k === 'slide', c = own(g), foe = c && c.t !== p.t ? c : null, hu = g.human[p.t], hx = foe ? foe.vx : b.vx, hz = foe ? foe.vz : b.vz;
        if (b.own === p.id) { const f = Math.pow(sl ? .10 : .3, dt); p.vx *= f; p.vz *= f; p.x += p.vx*dt; p.z += p.vz*dt; p.v = hyp(p.vx, p.vz); if (S.t >= S.d) { p.st = null; p.cd = 0; } continue; }
        const X = b.x + hx*.07 - p.x, Z = b.z + hz*.07 - p.z, D = hyp(X, Z) || .01, end = sl ? .46 : .26;
        if (!S.done && S.t < (sl ? hu ? .30 : .12 : hu ? .26 : .08) && b.y < 1) { const w = (sl ? 8 : 16)*dt; S.a = wrap(S.a + clamp(wrap(Math.atan2(X, Z) - S.a), -w, w)); }
        const sn = Math.sin(S.a), cs = Math.cos(S.a), run = hx*sn + hz*cs, chase = foe && !S.done && hu; let sp = sl ? Math.min(S.t < .12 && !S.done ? Math.max(3, D*14) : 99, Math.max(chase ? run + 4.2 : 0, Math.max(S.v0 || 0, 5) + 2.6)*Math.max(0, 1 - Math.pow(S.t/.70, 2))) : S.t < end ? chase ? clamp(run + Math.min(5.2, (D - .45)*9), 1.2, 10) : 4.4 : Math.max(1, (S.v0 || 0)*.3); if (sl && S.sup) sp *= 1.2; p.vx = sn*sp; p.vz = cs*sp; p.x += p.vx*dt; p.z += p.vz*dt; p.v = sp; p.a = S.a;
        if (!S.done && S.t > (sl && hu ? .012 : .05) && S.t < (sl ? .52 : hu ? .36 : .32)) { const x = b.x - p.x, z = b.z - p.z, d = hyp(x, z), on = Math.cos(Math.atan2(x, z) - S.a) > (hu ? .05 : .3); if (d < (sl ? 1.15 : hu ? 1.0 : .95) && on && b.y < .8) {
          if (foe) { S.done = 1; if (foe.inv > 0) { p.stun = hu ? .42 : .6; p.beat = 'miss'; p.st = null; emit(g, 'beaten', { p:p.id }); continue; } if (foe.gk && b.hands) {} else if (wins(g, p, foe, S)) { steal(g, p, foe); continue; } }
          else if (!c && b.lock !== p.id) { S.done = 1; take(g, p); if (!sl) p.st = null; continue; } } }
        if (S.t >= S.d) { p.st = null; p.cd = sl ? .18 : .06; } continue; }
      if (S.k !== 'juggle' && !p.gk) { if (S.t >= S.d) p.st = null; continue; } if (S.k === 'juggle' && S.t > S.d + .6) p.st = null; }
    if (p.gk) keeper(g, p, dt); else if (g.human[p.t] && p.id === g.ctl && inp && !(g.lock >= 0 && b.own !== p.id && hyp(inp.x, inp.z) < .1)) { const m = hyp(inp.x, inp.z); if (b.to === p.id && (m < .25 || hyp(b.x - p.x, b.z - p.z) > 1.6)) brain(g, p, dt); else { const foe = b.own >= 0 && g.pl[b.own].t !== p.t, loose = b.own < 0 && b.to < 0; if (p.auto > 0 && !(b.own >= 0 && !foe)) { p.auto -= dt; const o = foe ? g.pl[b.own] : b, X = b.x + (o.vx || 0)*.22 - p.x, Z = b.z + (o.vz || 0)*.22 - p.z, D = hyp(X, Z) || 1; p.look = D < 3; p.boost = Math.max(p.boost, .05); if (foe && hyp(b.x - p.x, b.z - p.z) < (p.autoK === 'q' ? 2.6 : 1.8) && !(p.cd > 0)) { const k = p.autoK; p.auto = 0; tackle(g, p, k === 'q', k !== 'o' && k !== 'q'); continue; } move(g, p, X/D, Z/D, true, dt); continue; } p.auto = 0; const o = foe ? g.pl[b.own] : b, x = b.x + (foe ? o.vx*.25 : b.vx*.2) - p.x, z = b.z + (foe ? o.vz*.25 : b.vz*.2) - p.z, l = hyp(x, z) || 1, toward = m > .2 ? (inp.x*x + inp.z*z)/(m*l) : 0, help = b.to === p.id ? .55 : loose && l < 3.6 ? .5 : foe && l < 5 && toward > .25 ? .45 : 0; if (foe && toward > .25 && l > 1.2) p.boost = Math.max(p.boost, .05); p.look = b.own !== p.id && l < 3; move(g, p, inp.x*(1 - help) + x/l*help*m, inp.z*(1 - help) + z/l*help*m, inp.run, dt); } } else brain(g, p, dt); }
  bodies(g, dt); ball(g, dt); if (g.ph === 'play') auto(g); if (g.lock >= 0) g.ctl = g.lock;
}
