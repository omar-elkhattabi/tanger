// Three against three on one hoop. No graphics here, so it can be played and measured on its own.
import { duo, as, isC, give } from './duo.js';
export const HX = 7.5, ZN = -1.55, ZF = 9.4, ARC = 6.75, RIM = 3.05, RR = .2286, BR = .121, BZ = -.375, G = 9.81, HL = HX, HW = ZF;
const hyp = Math.hypot, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a)*k, ez = k => k*k*(3 - 2*k), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export const MOVE = { cross:.44, behind:.5, spin:.64, step:.52, hesi:.4, fake:.56 }, REL = .5;
const emit = (g, e, o = {}) => g.ev.push({ e, ...o }), D0 = p => hyp(p.x, p.z), rn = (g, a, b) => a + g.rnd()*(b - a);
export const beyond = (x, z) => hyp(x, z) > ARC || Math.abs(x) > 6.6;
export function create(o){
  const g = { mode:'match', lock:o.lock ?? -1, diff:o.diff ?? 1, human:o.human ?? [true, false], teams:o.teams, rnd:o.rnd || Math.random, to:o.to || 11, sc:[0, 0], style:[0, 0], bank:[0, 0], t:0, pt:0, clock:0, shot:14, ph:'intro', ev:[], pl:[], ctl:-1, slow:1, need:false, off:0, stats:[0, 1].map(() => ({ made:0, shots:0, far:0, farA:0, reb:0, ast:0, stl:0, blk:0 })) };
  for (let t = 0; t < 2; t++) for (let i = 0; i < 3; i++) {
    const s = o.teams[t][i], h = s.h/100, n = v => clamp((v - 40)/58, 0, 1); let k; if (s.b) { const [a, b, c, d, e, f, u, r] = s.b.map(n); k = { pace:a, pas:b, mid:c, han:d, def:e, three:f, dnk:u, reb:r, blk:clamp(r*.6 + e*.4, 0, 1), fin:clamp(u*.5 + c*.3 + d*.2, 0, 1) }; }
    else { const [a, b, c, d, e] = s.r.map(n), T = (h - 1.7)*2.4; k = { pace:a, pas:b, mid:clamp(c*.55 + b*.3, 0, 1), han:clamp(d*.85 + .08, 0, 1), def:clamp(e*.8 + .1, 0, 1), three:clamp(c*.55 + b*.32, 0, 1), dnk:clamp(a*.55 + T*.7, 0, 1), reb:clamp(T*.8 + e*.35, 0, 1), blk:clamp(T*.7 + e*.35, 0, 1), fin:clamp(d*.5 + a*.25 + T*.3, 0, 1) }; }
    g.pl.push({ id:t*3 + i, t, i, s, h, ...k, pts:0, x:0, y:0, z:0, vx:0, vz:0, a:0, v:0, hand:-1, st:null, stun:0, cd:0, boost:0, think:g.rnd()*.3, held:true, tx:0, tz:0, plan:'', planT:0 }); }
  const by = t => g.pl.filter(p => p.t === t).sort((a, b) => a.h - b.h || a.id - b.id), A = by(0), B = by(1); A.forEach((p, i) => { p.man = B[i].id; B[i].man = p.id; });
  g.b = { x:0, y:1, z:8, vx:0, vy:0, vz:0, own:-1, to:-1, lock:-1, lockT:0, lastT:0, lastP:-1, ph:0, shot:null }; if (o.human?.[0] && o.human[1]) duo(g); place(g, g.rnd() < .5 ? 0 : 1); g.ph = 'intro'; return g;
}
const own = g => g.b.own >= 0 ? g.pl[g.b.own] : null, team = (g, t) => g.pl.filter(p => p.t === t), foes = (g, p) => g.pl.filter(q => q.t !== p.t);
const SPOTS = [[0, 7.7], [-5.3, 5.2], [5.3, 5.2], [-6.9, .7], [6.9, .7]];
export function place(g, t){
  const O = team(g, t).sort((a, b) => b.han + b.pas - a.han - a.pas), P = [[0, 8.1], [-5.2, 5.4], [5.2, 5.2]]; O.forEach((p, i) => { [p.x, p.z] = P[i]; const m = g.pl[p.man], d = hyp(p.x, p.z), k = i ? 2.2 : 1.7; m.x = p.x*(1 - k/d); m.z = p.z*(1 - k/d); m.a = Math.atan2(p.x - m.x, p.z - m.z); p.a = Math.atan2(-p.x, -p.z); });
  for (const p of g.pl) { p.vx = p.vz = p.v = p.y = 0; p.st = null; p.stun = p.cd = p.boost = p.planT = 0; p.held = true; p.beat = null; p.cel = 0; }
  Object.assign(g.b, { own:O[0].id, to:-1, shot:null, vx:0, vy:0, vz:0, lastT:t, lastP:O[0].id, lock:-1 }); g.off = t; g.need = false; g.shot = 14; g.ph = 'ready'; g.pt = 0; g.kick = t; carry(g, O[0], 1); give(g, t, O[0].id); if (g.duo || !g.human[t]) give(g, 1 - t, O[0].man);
}
export const next = (g, cut) => { if (g.sc.some(s => s >= g.to)) { g.ph = 'end'; g.pt = 0; emit(g, 'end'); return; } if (cut) { for (const q of g.pl) { q.cel = 0; q.st = null; q.y = 0; } return place(g, g.conc); } const t = g.conc, p = team(g, t).sort((a, b) => hyp(a.x - g.b.x, a.z - g.b.z) - hyp(b.x - g.b.x, b.z - g.b.z))[0]; for (const q of g.pl) { q.cel = 0; q.st = null; q.y = 0; } take(g, p); g.need = true; g.ph = 'play'; g.pt = 0; };
export const near = (g, t, skip = -1) => { let b = null, d = 1e9; for (const p of team(g, t)) { if (p.id === skip) continue; const q = hyp(p.x - g.b.x - g.b.vx*.2, p.z - g.b.z - g.b.vz*.2) + p.stun*3; if (q < d) { d = q; b = p; } } return b; };
export function swap(g, t){ if (g.lock >= 0) return; as(g, t); g.ctl = near(g, t, g.ctl).id; }
const guardOf = (g, p) => { let b = null, d = 9; for (const q of foes(g, p)) { const D = hyp(q.x - p.x, q.z - p.z) + (q.stun > .2 ? 2 : 0); if (D < d) { d = D; b = q; } } return [b, d]; };
function contest(g, p){ let c = 0; const D = D0(p) || 1; for (const q of foes(g, p)) { if (q.stun > .2) continue; const x = q.x - p.x, z = q.z - p.z, d = hyp(x, z), front = -(x*p.x + z*p.z)/(d*D || 1); const k = clamp(1.45 - d/1.35, 0, 1)*(q.y > .12 ? 1 : .55)*(.55 + .45*q.def)*(front > -.2 ? 1 : .45)*clamp(1 + (q.h - p.h)*1.4, .6, 1.3); c = Math.max(c, k); } return clamp(c, 0, 1); }
export function chance(p, D, q, c){
  let b = D < 1.8 ? .53 + .26*p.fin : D < 4.6 ? .37 + .27*p.mid : .23 + .33*p.three - Math.max(0, D - 7.4)*.09; if (q === 'perfect') b += (1 - b)*.55; else if (q === 'auto') b *= .93; else if (q === 'early' || q === 'late') b *= .42; return clamp(b*(1 - (q === 'perfect' ? .60 : .74)*c), .02, .97); }

/* ---- on the ball ---- */
function free(g, p, vx, vy, vz){ const b = g.b; b.own = -1; b.vx = vx; b.vy = vy; b.vz = vz; b.lock = p.id; b.lockT = .3; b.lastT = p.t; b.lastP = p.id; b.to = -1; b.shot = null; }
export function target(g, p, dx, dz){ const m = hyp(dx, dz), a = m > .25 ? Math.atan2(dx, dz) : p.a; let B = null, s = -1e9; for (const q of team(g, p.t)) { if (q === p) continue; const x = q.x - p.x, z = q.z - p.z, off = Math.abs(wrap(Math.atan2(x, z) - a)), v = -off*(m > .25 ? 3 : .8) + Math.min(2, lane(g, p, q.x, q.z)) + Math.min(2.5, guardOf(g, q)[1])*.5; if (v > s) { s = v; B = q; } } return B; }
function lane(g, p, X, Z){ let m = 9; const dx = X - p.x, dz = Z - p.z, L = dx*dx + dz*dz || 1; for (const q of foes(g, p)) { if (q.stun > .3) continue; const k = clamp(((q.x - p.x)*dx + (q.z - p.z)*dz)/L, .05, 1); m = Math.min(m, hyp(q.x - p.x - dx*k, q.z - p.z - dz*k)/(.6 + .5*k)); } return m; }
export function pass(g, p, dx, dz, how, who){ if (g.ph !== 'play' || p.st && !(p.st.k in MOVE) || g.b.own !== p.id) return; let q = who != null ? g.pl[who] : target(g, p, dx, dz); if (!q || q === p) return; if (how === true) { const r = team(g, p.t).filter(o => o !== p && !o.st && !o.stun && D0(o) < 4.6 && canDunk(o)).sort((a, b) => D0(a) - D0(b))[0]; if (r) q = r; } const lob = how === true && D0(q) < 4.6 && canDunk(q) && D0(p) > 3; p.st = { k:'pass', t:0, d:.38, to:q.id, lob, a:Math.atan2(q.x - p.x, q.z - p.z) }; }
function doPass(g, p){
  const q = g.pl[p.st.to], b = g.b; const hx = p.x + Math.sin(p.st.a)*.55, hz = p.z + Math.cos(p.st.a)*.55; b.x = hx; b.z = hz; b.y = p.h*.74; let D = hyp(q.x - hx, q.z - hz); g.passer = p.id; g.passT = g.t;
  if (p.st.lob) { const T = .78, X = 0, Z = .5; free(g, p, (X - hx)/T, (3.0 - b.y)/T + .5*G*T, (Z - hz)/T); b.to = q.id; b.oop = g.t + T; q.st = { k:'oop', t:0, d:1.35, x0:q.x, z0:q.z, at:T }; emit(g, 'pass', { p:p.id, lob:1 }); give(g, p.t, q.id); return; }
  const v = 10.5 + 3.5*p.pas, T = D/v, X = clamp(q.x + q.vx*T*.9, -HX + .3, HX - .3), Z = clamp(q.z + q.vz*T*.9, ZN + .3, ZF - .3), a = Math.atan2(X - hx, Z - hz) + (g.rnd() - .5)*.05*(1 - p.pas); D = hyp(X - hx, Z - hz); const t = D/v;
  free(g, p, Math.sin(a)*v, (q.h*.70 - b.y)/Math.max(.05, t) + .5*G*t, Math.cos(a)*v); b.to = q.id; b.tried = 0; emit(g, 'pass', { p:p.id }); give(g, p.t, q.id);
}
export const rate = s => { const n = s.b ? s.b : null; if (n) return Math.round((n[0]*.1 + n[1]*.12 + n[2]*.15 + n[3]*.15 + n[4]*.15 + n[5]*.13 + n[6]*.1 + n[7]*.1)*.55 + Math.max(...n)*.45); const [a, b, c, d, e] = s.r, T = clamp((s.h - 170)*2.4 + 40, 40, 98); return Math.round((a*.2 + b*.18 + c*.17 + d*.25 + e*.2)*.5 + Math.max(d, c, e*.96)*.3 + T*.2); };
export const windowOf = (g, p) => [.068, .043, .031][g.diff]*(p.st?.fade ? .75 : 1)*(.7 + .6*(beyond(p.x, p.z) ? p.three : p.mid));
export const canDunk = p => p.h*1.29 + .48 + .62*p.dnk > 3.3;
export function shoot(g, p, down){ // press starts it, letting go times it
  if (p.t !== g.off || g.ph !== 'play') return; const S = p.st;
  if (!down) { if (S && S.k === 'jumper' && S.rel == null) { if (S.t < .17) { S.rel = REL; S.q = 'auto'; } else S.rel = Math.max(.30, S.t); } return; }
  if (g.b.own !== p.id || S && !(S.k in MOVE)) return; if (g.need) { emit(g, 'needclear', { p:p.id }); return; }
  const D = D0(p), toward = -(p.vx*p.x + p.vz*p.z)/(D || 1);
  if (D < 1.5 || D < 3.6 && toward > 1.6) return finish(g, p, D, toward);
  p.st = { k:'jumper', t:0, d:1.08, rel:isC(g, p) ? null : REL, q:null, a:Math.atan2(-p.x, -p.z), side:p.hand, x:p.x, z:p.z, fade:S && S.k === 'step' ? 1 : 0, J:.30 + .22*p.dnk }; emit(g, 'gather', { p:p.id });
}
function finish(g, p, D, toward){
  const ux = p.x/(D || 1), uz = p.z/(D || 1), dunk = canDunk(p) && (toward > 2.2 || D < 1.5 && p.h > 1.98 && p.dnk > .6) && D < 3.5 && contest(g, p) < .8 && uz > -.35, E = dunk ? .46 : .82; const sx = Math.abs(ux) < .25 ? p.hand*-.35 : 0;
  const d = clamp(.32 + (D - E)/Math.max(4.2, toward*1.05), .42, .74); p.st = { k:dunk ? 'dunk' : 'layup', t:0, d:d + (dunk ? .72 : .45), rel:d, x0:p.x, z0:p.z, x1:ux*E + sx*(dunk ? .2 : 1), z1:Math.max(uz*E, dunk ? .12 : .2), a:Math.atan2(-p.x, -p.z), side:dunk ? -1 : p.x > .6 ? 1 : p.x < -.6 ? -1 : p.hand, J:dunk ? Math.max(.35, 3.24 - p.h*1.30) : .46 + .25*p.dnk, two:dunk && p.id % 3 === 1 }; if (!dunk) p.st.side = -1; emit(g, 'drive', { p:p.id, dunk });
}
function launch(g, p, q, y0){
  const b = g.b, D = D0(p), far = beyond(p.x, p.z), c = contest(g, p), S = p.st, st = g.stats[p.t], pr = chance(p, S.k === 'layup' ? 1 : D, q, c) + (S.k === 'layup' ? .08 : 0) - (S.fade ? .06 : 0);
  st.shots++; if (far) st.farA++; const bl = foes(g, p).find(f => f.st?.k === 'jump' && f.y > .15 && hyp(f.x - p.x, f.z - p.z) < 1.25 && Math.cos(Math.atan2(f.x - p.x, f.z - p.z) - Math.atan2(-p.x, -p.z)) > -.1 && !f.st.done);
  if (bl) { bl.st.done = 1; const k = (.12 + .42*bl.blk + (bl.h + bl.y - p.h - p.y)*.55)*(S.k === 'layup' ? 1.15 : .62)*(g.human[bl.t] ? [1.35, 1.1, .9][g.diff] : [.7, 1, 1.2][g.diff]); if (g.rnd() < k) { const a = Math.atan2(p.x - bl.x, p.z - bl.z) + rn(g, -.9, .9); b.y = y0; free(g, bl, Math.sin(a)*rn(g, 2.5, 5), rn(g, 1, 3.2), Math.cos(a)*rn(g, 2.5, 5)); b.shot = null; g.stats[bl.t].blk++; g.shot = Math.max(g.shot, 5); emit(g, 'block', { p:bl.id, q:p.id }); return; } }
  const make = g.rnd() < pr; let X = rn(g, -.05, .05), Z = rn(g, -.05, .05); if (!make) { const a = q === 'early' ? 0 : q === 'late' ? Math.PI : g.rnd()*6.28, r = rn(g, .235, .33 + (q === 'early' || q === 'late' ? .05 : 0) + .004*D), f = Math.atan2(p.x, p.z) + a + rn(g, -.5, .5); X = Math.sin(f)*r; Z = Math.cos(f)*r; }
  b.y = y0; const L = hyp(b.x - X, b.z - Z), ya = S.k === 'layup' ? Math.max(y0 + .12, 3.32) : Math.max(y0 + .35, RIM + .85 + .12*L), T = Math.sqrt(2*(ya - y0)/G) + Math.sqrt(2*(ya - RIM)/G); const bx = b.x, bz = b.z; free(g, p, (X - bx)/T, Math.sqrt(2*G*(ya - y0)), (Z - bz)/T); b.shot = { p:p.id, t:p.t, make, far, q, c, hit:0, at:g.t, T, k:S.k }; b.lockT = .5; emit(g, 'shot', { p:p.id, q, far, k:S.k, make });
}
function score(g, p, far, k, clean){ g.reb = 0; const v = far ? 2 : 1, st = g.stats[p.t]; g.sc[p.t] += v; st.made++; if (far) st.far++; p.pts += v; g.scorer = p.id; g.goalT = p.t; g.conc = 1 - p.t; g.ph = 'goal'; g.pt = 0; g.lastK = k; if (g.passer >= 0 && g.passer !== p.id && g.pl[g.passer].t === p.t && g.t - g.passT < 4) { st.ast++; g.assist = g.passer; } else g.assist = -1; g.passer = -1; emit(g, 'score', { p:p.id, t:p.t, v, k, clean, win:g.sc[p.t] >= g.to }); }
function take(g, p, quiet){
  g.reb = 0; const b = g.b, was = g.off, loose = !b.shot && b.to < 0; b.own = p.id; b.ct = quiet ? -9 : g.t; b.vx = b.vy = b.vz = 0; b.to = -1; b.shot = null; p.held = true; p.hold = 0; b.ph = 0; if (p.st?.k !== 'oop') p.st = null; if (!quiet && was !== p.t) { g.off = p.t; g.need = !beyond(p.x, p.z); g.shot = 14; emit(g, 'turn', { t:p.t, p:p.id }); for (const q of g.pl) q.planT = 0; } b.lastT = p.t; b.lastP = p.id; give(g, p.t, p.id); if ((g.duo || !g.human[p.t]) && was !== p.t) give(g, 1 - p.t, p.man); }
export function trick(g, p, dx, dz){
  if (p.st || p.cd > 0 || g.b.own !== p.id || g.ph !== 'play') return; const m = hyp(dx, dz), D = D0(p) || 1, hoop = Math.atan2(-p.x, -p.z), [q, qd] = guardOf(g, p); if (m < .3) return start(g, p, p.held ? 'fake' : 'hesi', hoop, q, qd);
  const a = Math.atan2(dx, dz), rel = wrap(a - hoop); if (Math.abs(rel) > 2.1) return start(g, p, 'step', a, q, qd); if (Math.abs(rel) < .5) return start(g, p, qd < 1.45 ? 'spin' : 'hesi', hoop, q, qd);
  const side = rel > 0 ? 1 : -1; start(g, p, p.hand === side ? 'behind' : 'cross', a, q, qd, side);
}
function start(g, p, k, a, q, qd, side){
  const S = p.st = { k, t:0, d:MOVE[k], a, a0:p.a, x:p.x, z:p.z, h0:p.hand, side:side || -p.hand, q:q?.id ?? -1 }; p.held = k === 'fake'; p.cd = .28; const same = p.last === k ? .16 : 0; p.last = k; emit(g, 'move', { p:p.id, k }); if (!q || qd > 2.3 || q.stun || k === 'step') return;
  if (k === 'fake') { if (!isC(g, q)) if (g.rnd() < .62 - .32*q.def + (D0(p) < 7.4 ? .1 : -.25) - same) { S.bite = q.id; } return; }
  const mv = (q.vx*Math.sin(a) + q.vz*Math.cos(a)), hum = g.human[p.t] ? [.16, .06, -.04][g.diff] : [-.12, -.05, .02][g.diff], pr = .30 + .36*p.han - .30*q.def + clamp(-mv*.09, -.12, .22) + hum - same + (k === 'spin' ? .06 : k === 'hesi' ? -.08 : 0); S.ok = g.rnd() < pr; S.fall = S.ok && k !== 'hesi' && g.rnd() < .12 + clamp(-mv*.07, 0, .25);
}
function runMove(g, p, dt){
  const S = p.st, k = clamp(S.t/S.d, 0, 1), sn = Math.sin(S.a), cs = Math.cos(S.a), hoop = Math.atan2(-p.x, -p.z); let v = 0, face = hoop, a = S.a;
  if (S.k === 'cross' || S.k === 'behind') { v = k < .3 ? 1.6 : 5.4; if (k > .5) p.hand = S.side; face = hoop + clamp(wrap(S.a - hoop), -1, 1)*ez(k)*.8; }
  else if (S.k === 'spin') { const w = Math.sin(Math.PI*k)*S.side*.95; a = hoop + w; v = 3.6; face = hoop + S.side*6.283*ez(k); if (k > .5) p.hand = S.side; }
  else if (S.k === 'step') { v = k < .2 ? 1 : k < .75 ? 5.0 : 1.2; face = hoop; } else if (S.k === 'hesi') { a = hoop; v = k < .55 ? .7 : 5; } else if (S.k === 'fake') { v = 0; face = hoop; }
  p.vx = lerp(p.vx, Math.sin(a)*v, Math.min(1, 14*dt)); p.vz = lerp(p.vz, Math.cos(a)*v, Math.min(1, 14*dt)); p.x += p.vx*dt; p.z += p.vz*dt; p.v = hyp(p.vx, p.vz); p.a = S.k === 'spin' ? wrap(face) : wrap(p.a + clamp(wrap(face - p.a), -10*dt, 10*dt));
  if (!S.done && k > .38) { S.done = 1; const q = S.q >= 0 ? g.pl[S.q] : null; if (S.bite != null) { const f = g.pl[S.bite]; if (!f.st) f.st = { k:'jump', t:0, d:.86, J:.45, bite:1 }; } if (S.ok && q) { q.stun = S.fall ? .95 : S.k === 'hesi' ? .34 : .5; q.beat = S.fall ? 'fall' : 'panna'; q.beatS = S.side; q.st = null; if (S.fall) emit(g, 'ankle', { p:p.id, q:q.id }); } }
  if (k >= 1) { p.st = null; p.boost = S.k === 'step' || S.k === 'fake' ? 0 : .7; }
}
export function tackle(g, p, block){ // Block or Steal
  if (p.st || p.stun || p.cd > 0 || g.b.own === p.id) return; if (block) { p.st = { k:'jump', t:0, d:.80, J:.42 + .30*p.dnk }; emit(g, 'leap', { p:p.id }); return; }
  const b = g.b; p.st = { k:'steal', t:0, d:.40, a:Math.atan2(b.x - p.x, b.z - p.z) }; emit(g, 'reach', { p:p.id });
}
function tryStep(g, p){ const b = g.b, o = own(g); p.st.done = 1; p.cd = .55; if (!o || o.t === p.t || o.st && ['jumper', 'layup', 'dunk', 'pass'].includes(o.st.k)) { if (!o && b.y < 1.6 && hyp(b.x - p.x, b.z - p.z) < 1) take(g, p); return; }
  const d = hyp(b.x - p.x, b.z - p.z); if (d > 1.15) { return; } const ex = o.st && o.st.k !== 'fake' ? .16 : 0, sprint = o.v > 5 ? .07 : 0, k = (.06 + .30*p.def - .20*o.han + ex + sprint + (o.held ? -.03 : .03))*(g.human[p.t] ? [1.7, 1.25, .95][g.diff] : [.45, .75, 1.1][g.diff]);
  if (g.rnd() < k) { g.stats[p.t].stl++; o.st = null; o.stun = .4; o.beat = null; emit(g, 'steal', { p:p.id, q:o.id }); if (g.rnd() < .6) take(g, p); else free(g, p, Math.sin(p.a)*-2 + rn(g, -2, 2), 1.5, Math.cos(p.a)*2 + rn(g, 1, 3)); } else p.lag = .38; }

/* ---- bodies ---- */
function move(g, p, dx, dz, spr, dt){
  const b = g.b, has = b.own === p.id, l = hyp(dx, dz), m = Math.min(1, l), def = p.t !== g.off; let top = spr ? 4.8 + 2*p.pace : 3.5 + .5*p.pace; if (has) top *= .90 + .07*p.han; if (def) top *= .95; if (p.boost > 0) top *= 1.17; if (p.lag > 0) top *= .45; if (def && !g.human[p.t]) top *= [.86, .92, .98][g.diff];
  if (has && m > .1 && g.t - (b.ct ?? -9) > .24) p.held = false; const tx = m > .08 ? dx/l*top*m : 0, tz = m > .08 ? dz/l*top*m : 0, ac = (has ? 17 : 19)*dt, ex = tx - p.vx, e2 = tz - p.vz, e = hyp(ex, e2); if (e > ac) { p.vx += ex/e*ac; p.vz += e2/e*ac; } else { p.vx = tx; p.vz = tz; }
  p.x += p.vx*dt; p.z += p.vz*dt; const v = p.v = hyp(p.vx, p.vz); const o = own(g); let want = v > .6 ? Math.atan2(p.vx, p.vz) : p.a; p.guard = 0;
  if (has) { if (v < 1.4) want = Math.atan2(-p.x, -p.z); } else if (def && g.ph !== 'goal') { const f = o && hyp(o.x - p.x, o.z - p.z) < 3.4 ? o : null, w = f || b; if (v < 4.7 || f) { want = Math.atan2(w.x - p.x, w.z - p.z); p.guard = f ? 1 : .5; } } else if (v < 3.4) want = Math.atan2(b.x - p.x, b.z - p.z);
  p.a = wrap(p.a + clamp(wrap(want - p.a), -10*dt, 10*dt));
}
const mass = p => clamp(.68 + (p.h - 1.85)*1.35 + .4*p.reb, .6, 1.35); // how hard he is to move
function bodies(g){
  for (const p of g.pl) { p.x = clamp(p.x, -HX + .25, HX - .25); p.z = clamp(p.z, ZN + .25, ZF - .2); }
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const p = g.pl[i], q = g.pl[j]; if (p.st?.k === 'spin' || q.st?.k === 'spin' || p.y > .5 || q.y > .5) continue; const x = q.x - p.x, z = q.z - p.z, d = hyp(x, z) || .01, m = .68; if (d < m) { const w = f => f.stun > .3 ? .8 : f.st?.k === 'jumper' || f.scr > 0 ? .1 : .5, a = w(p)/mass(p), c = w(q)/mass(q), k = (m - d)/d; p.x -= x*k*a/(a + c); p.z -= z*k*a/(a + c); q.x += x*k*c/(a + c); q.z += z*k*c/(a + c);
    for (const [f, h, s] of [[p, q, 1], [q, p, -1]]) if (g.b.own === f.id && f.t !== h.t && !h.stun) { const n = (f.vx*x + f.vz*z)*s/d; if (n > 0) { const e = clamp(.8*Math.pow(mass(h)/mass(f), .55), .5, .95); f.vx -= x*s/d*n*e; f.vz -= z*s/d*n*e; } } if (p.t !== q.t) for (const [f, h] of [[p, q], [q, p]]) if (h.scr > 0 && f.t !== g.off) f.lag = Math.max(f.lag || 0, .3); } }
}
/* ---- the ball ---- */
const at = (p, side, fwd) => [p.x + Math.cos(p.a)*side + Math.sin(p.a)*fwd, p.z - Math.sin(p.a)*side + Math.cos(p.a)*fwd];
export function carry(g, p, snap, dt = 1){ // where the ball sits in his hands or under them
  const b = g.b, S = p.st, h = p.h; let x, y, z, k = snap ? 1 : Math.min(1, 26*dt); const u = S ? S.t : 0;
  if (S && S.k === 'jumper') { const a = ez(clamp(u/.30, 0, 1)), r = ez(clamp((u - .30)/.2, 0, 1)); [x, z] = at(p, -.06 - .06*a, .34 - .10*a + .10*r); y = lerp(h*.60, h*1.05, a) + r*h*.16 + p.y; }
  else if (S && (S.k === 'layup' || S.k === 'dunk')) { const a = ez(clamp(u/S.rel, 0, 1)); if (S.k === 'dunk') { [x, z] = at(p, lerp(-.2, S.two ? 0 : -.14, a), lerp(.3, .34, a)); const w = clamp((u - S.rel*.55)/(S.rel*.45), 0, 1); y = lerp(h*.6, h*1.30, ez(clamp(u/(S.rel*.8), 0, 1))) + p.y; if (w > 0) { x = lerp(x, 0, w*w); z = lerp(z, 0, w*w); y = lerp(y, RIM + .2, w*w); } } else { [x, z] = at(p, S.side*lerp(.22, .14, a), lerp(.32, .30, a)); y = lerp(h*.58, h*1.26, a) + p.y; } }
  else if (S && S.k === 'pass') { [x, z] = at(p, 0, .30 + .28*clamp(u/.12, 0, 1)); y = h*.72; } else if (S && S.k === 'fake') { const a = Math.sin(Math.PI*clamp(u/S.d, 0, 1)); [x, z] = at(p, -.08, .32); y = lerp(h*.62, h*1.02, a); }
  else if (S && S.k === 'oop') { return; } else if (p.held) { [x, z] = at(p, -.10, .33); y = h*.62; if (!snap) { k = Math.min(1, (g.t - (b.ct ?? -9) < .24 ? 13 : 16)*dt); b.x += p.vx*dt*(1 - k); b.z += p.vz*dt*(1 - k); } }
  else { const v = p.v || 0; let side = p.hand*(.30 + .02*v), fwd = .30 + .055*v, H = h*(v > 3.5 ? .56 : .47), low = 0;
    if (S && (S.k === 'cross' || S.k === 'behind' || S.k === 'spin')) { const q = clamp(S.t/S.d, 0, 1), c = Math.cos(Math.PI*clamp((q - .12)/.66, 0, 1)); side = lerp(S.side, S.h0, (c + 1)/2)*.40; fwd = S.k === 'behind' ? .30 - .62*Math.sin(Math.PI*clamp((q - .1)/.7, 0, 1)) : S.k === 'spin' ? .26 : .42; low = 1; y = BR + (h*.36)*Math.abs(Math.cos(Math.PI*clamp((q - .05)/.8, 0, 1))); if (q > .4 && !S.bnc) { S.bnc = 1; b.ph = .5; emit(g, 'dribble', { v:3 }); } }
    if (!low) { const f0 = b.ph; b.ph = (b.ph + (snap ? 0 : dt)*(1.95 + .05*v)) % 1; if (f0 < .5 && b.ph >= .5) emit(g, 'dribble', { v:2 + v*.3 }); y = BR + (H - BR)*Math.pow(Math.abs(Math.cos(Math.PI*b.ph)), .8); } [x, z] = at(p, side, fwd); k = snap ? 1 : Math.min(1, 24*dt); b.x += p.vx*dt*(1 - k); b.z += p.vz*dt*(1 - k); b.x += (x - b.x)*k; b.z += (z - b.z)*k; b.y += (y - b.y)*(snap ? 1 : Math.min(1, 34*dt)); return; }
  b.x += (x - b.x)*k; b.y += (y - b.y)*k; b.z += (z - b.z)*k;
}
function fly(g, dt){
  const b = g.b, n = Math.ceil(dt/(1/240)), h = dt/n; for (let i = 0; i < n; i++) { const y0 = b.y; b.vy -= G*h; b.x += b.vx*h; b.y += b.vy*h; b.z += b.vz*h; const sh = b.shot;
    if (b.y < BR) { b.y = BR; if (b.vy < -.8) emit(g, 'bounce', { v:-b.vy }); b.vy = b.vy < -.8 ? -b.vy*.74 : 0; b.vx *= .86; b.vz *= .86; }
    // board
    if (Math.abs(b.x) < .9 + BR*.5 && b.y > 2.9 - BR*.5 && b.y < 3.95 + BR*.5 && b.z - BR < BZ && b.z > BZ - .1 && b.vz < 0) { b.z = BZ + BR; b.vz *= -.62; b.vx *= .9; if (sh) sh.hit++; emit(g, 'board', { v:Math.abs(b.vz) }); }
    else if (Math.abs(b.x) < .9 && b.y > 2.9 && b.y < 3.95 && b.z + BR > BZ - .05 && b.z < BZ && b.vz > 0) { b.z = BZ - .05 - BR; b.vz *= -.5; }
    // rim
    const r = hyp(b.x, b.z) || 1e-6; if (!(sh && sh.make) && Math.abs(b.y - RIM) < .16 && r < RR + .2 && g.ph === 'play') { const nx = b.x/r*RR, nz = b.z/r*RR, x = b.x - nx, y = b.y - RIM, z = b.z - nz, d = hyp(x, y, z) || 1e-6, m = BR + .009; if (d < m) { const u = x/d, v = y/d, w = z/d, q = b.vx*u + b.vy*v + b.vz*w; b.x = nx + u*m; b.y = RIM + v*m; b.z = nz + w*m; if (q < 0) { b.vx -= 1.56*q*u; b.vy -= 1.56*q*v; b.vz -= 1.56*q*w; if (sh) sh.hit++; if (q < -.6) emit(g, 'rim', { v:-q }); } if (sh && sh.hit > 9) { b.vx += u*.5; b.vz += w*.5; } } }
    if (g.ph === 'play' && y0 >= RIM && b.y < RIM && hyp(b.x, b.z) < RR - .02 && b.vy < 0) { const s = sh ? g.pl[sh.p] : g.pl[b.lastP]; b.vx *= .18; b.vz *= .18; b.vy *= .5; b.net = .3; emit(g, 'net', { x:b.x, z:b.z, v:hyp(b.vx, b.vy) }); score(g, s, sh ? sh.far : false, sh ? sh.k : 'tip', sh && !sh.hit); if (sh) sh.make = false; }
    if (b.net > 0) { b.net -= h; b.vx *= .97; b.vz *= .97; if (b.vy < -2.6) b.vy = -2.6; } }
}
const landing = b => { const y = 2.1, k = b.vy*b.vy + 2*G*(b.y - y), T = b.y > y || k > 0 && b.vy > 0 ? (b.vy + Math.sqrt(Math.max(0, k)))/G : .12; return [b.x + b.vx*T, b.z + b.vz*T, T]; };
function catches(g){
  const b = g.b, sh = b.shot; if (sh && !sh.hit && g.t - sh.at < sh.T - .02) return; let B = null, s = 9;
  for (const p of g.pl) { if (p.id === b.lock && b.lockT > 0 || p.stun > .15 || p.st && !['jump', 'steal', 'oop'].includes(p.st.k)) continue; const d = hyp(b.x - p.x, b.z - p.z), up = p.h*1.24 + p.y + (p.st?.k === 'jump' ? .08 : 0); if (p.st?.k === 'oop') continue;
    if (b.to >= 0 && p.t === b.lastT && p.id !== b.to && d > .3) continue; const pas = b.to >= 0 && p.t !== b.lastT, R = p.id === b.to ? .72 : pas ? .46 : isC(g, p) ? .74 : .58 + (sh || g.reb ? .22*(p.reb - .5) : 0); if (d > R || b.y > up || b.y < .1 && p.y > .2) continue; if (pas) { if (b.tried & 1 << p.id) continue; b.tried |= 1 << p.id; if (g.rnd() > .34 + .36*p.def + (p.st ? .15 : 0)) continue; } const q = d - .3*p.reb; if (q < s) { s = q; B = p; } }
  if (!B) return; const pas = b.to >= 0, opp = B.t !== b.lastT; if (sh || g.reb) { g.stats[B.t].reb++; emit(g, 'reb', { p:B.id, off:B.t === g.off }); } else if (pas && opp) { g.stats[B.t].stl++; emit(g, 'steal', { p:B.id, cut:1 }); } else emit(g, 'catch', { p:B.id }); const off = B.t === g.off; g.reb = 0; if (off && (sh || !pas)) g.shot = Math.max(g.shot, 9); take(g, B); if (off && !pas) g.need = false; if (B.y > .05) B.st = { k:'jump', t:.45, d:.8, J:Math.max(.2, B.y), done:1 };
}

/* ---- thinking ---- */
function go(g, p, X, Z, spr, dt, stop = .25){ const x = X - p.x, z = Z - p.z, d = hyp(x, z); move(g, p, d < stop ? 0 : x*Math.min(1, 1.6/d), d < stop ? 0 : z*Math.min(1, 1.6/d), spr && d > .9, dt); return d; }
// goes to a place, sets himself there, and stays until the place has really moved
function to(g, p, X, Z, far, keep, dt){ const j = hyp(X - (p.gx ?? X), Z - (p.gz ?? Z)); if (p.gx == null || j > 5) { p.gx = X; p.gz = Z; } else { const k = 1 - Math.exp(-9*dt); p.gx += (X - p.gx)*k; p.gz += (Z - p.gz)*k; } const x = p.gx - p.x, z = p.gz - p.z, d = hyp(x, z); if (p.rest) { if (d < keep) return move(g, p, 0, 0, false, dt); p.rest = false; } if (d < .16) { p.rest = true; return move(g, p, 0, 0, false, dt); } p.fast = d > far + (p.fast ? -.7 : .2); const m = p.fast ? 1 : clamp(d/.8, .3, 1); return move(g, p, x/d*m, z/d*m, p.fast, dt); }
function onBall(g, p, dt){
  const H = g.diff, D = D0(p) || 1, [q, qd] = guardOf(g, p), hx = -p.x/D, hz = -p.z/D; p.think -= dt; p.planT -= dt;
  if (g.need) { const a = Math.atan2(p.x || .3, Math.max(.5, p.z + 1)); return go(g, p, clamp(Math.sin(a)*7.7, -6.4, 6.4), Math.max(3.4, Math.cos(a)*7.7), true, dt); }
  if (p.think <= 0 && !p.st) { p.think = [.42, .32, .24][H]*rn(g, .7, 1.3); const c = clamp(1.45 - qd/1.35, 0, 1)*.7, far = beyond(p.x, p.z), val = chance(p, D, 'good', c)*(far ? 2 : 1)*(D > 8.2 ? .5 : 1), late = g.shot < 4 ? (4 - g.shot)*.22 : 0, tow = -(p.vx*p.x + p.vz*p.z)/D;
    if (D < 2.9 && (tow > 1.6 || D < 1.5)) { p.vx = p.vx || .1; return shoot(g, p, true); }
    let best = null, bv = 0; for (const m of team(g, p.t)) { if (m === p || m.stun) continue; const L = lane(g, p, m.x, m.z), o = guardOf(g, m)[1], cc = clamp(1.45 - o/1.35, 0, 1)*.7, V = chance(m, D0(m), 'good', cc)*(beyond(m.x, m.z) ? 2 : 1)*clamp(L - .35, 0, 1); if (V > bv) { bv = V; best = m; } }
    const thr = (.70 - late) + (g.shot > 11 ? .14 : 0); if (val > thr && val >= bv*.92 && g.rnd() < .75) return shoot(g, p, true); if (best && bv > val + .06 && bv > .52 && g.rnd() < .55 + (qd < 1.2 ? .2 : 0)) return pass(g, p, best.x - p.x, best.z - p.z);
    if (qd < 1.9 && g.rnd() < (.16 + .34*p.han)*[.6, .85, 1][H]) { const r = g.rnd(), s = g.rnd() < .5 ? 1 : -1, ho = Math.atan2(hx, hz); return r < .55 ? trick(g, p, Math.sin(ho + s*1), Math.cos(ho + s*1)) : r < .72 ? trick(g, p, hx, hz) : r < .87 ? trick(g, p, -hx, -hz) : trick(g, p, 0, 0); } }
  if (p.planT <= 0) { p.planT = rn(g, .8, 1.7); p.plan = g.rnd() < .46 + .25*p.fin + (g.shot < 7 ? .3 : 0) ? 'drive' : 'probe'; p.sx = g.rnd() < .5 ? -1 : 1; p.tx = clamp(p.x + rn(g, -4, 4), -6, 6); p.tz = clamp(rn(g, 4.8, 8), 3, 8.4); if (hyp(p.tx, p.tz) < 6.3) p.tz = 7.2; }
  if (p.plan === 'drive' || D < 5) { let x = hx, z = hz; for (const f of foes(g, p)) { if (f.stun > .2) continue; const dx = p.x - f.x, dz = p.z - f.z, d = hyp(dx, dz) || 1; if (d < 2.1 && dx*hx + dz*hz < .2) { const s = Math.sign(dx*hz - dz*hx) || p.sx, w = (2.1 - d)*.85; x += hz*s*w; z += -hx*s*w; } } return move(g, p, x, z, true, dt); } return go(g, p, p.tx, p.tz, false, dt);
}
function offBall(g, p, dt){
  const b = g.b, o = own(g); if (p.scr > 0) { p.scr -= dt; const d = o && g.pl[o.man]; if (!o || o.t !== p.t || !d) p.scr = 0; else { const a = Math.atan2(-o.x, -o.z), s = p.side ||= Math.sign(wrap(Math.atan2(p.x - o.x, p.z - o.z) - a)) || 1, X = d.x + Math.sin(a + s*1.57)*.72, Z = d.z + Math.cos(a + s*1.57)*.72; const q = go(g, p, X, Z, true, dt, .3); if (q < .5) p.set = (p.set || 0) + dt; if (p.set > 1) { p.scr = 0; p.set = 0; p.side = 0; p.cut = 1.5; } return; } }
  p.think -= dt; if (p.cut > 0) { p.cut -= dt; const D = D0(p); if (D < 1.9) p.cut = 0; return go(g, p, p.x*.12, 1.0, true, dt); }
  if (p.think <= 0) { p.think = rn(g, .8, 1.8); const m = g.pl[p.man], ln = guardOf(g, p)[1], busy = team(g, p.t).some(q => q !== p && (q.cut > 0 || q.scr > 0)); if (o && !g.need && !busy && D0(p) > 4 && D0(o) > 4.2) { const just = g.passer === p.id && g.t - (g.passT || -9) < 1.2, r = g.rnd(); if (r < (just ? .55 : ln > 1.6 ? .26 : .14)) { p.cut = 1.6; return; } if (r > .88 && !g.human[p.t] && hyp(o.x - p.x, o.z - p.z) < 6.5) { p.scr = 2.8; p.set = 0; p.side = 0; emit(g, 'screen', { p:p.id }); return; } }
    let s = -9; for (const [X, Z] of SPOTS) { const db = hyp(X - b.x, Z - b.z); let mt = 9, fo = 9; for (const q of team(g, p.t)) if (q !== p && q !== o) mt = Math.min(mt, hyp((q.tx ?? q.x) - X, (q.tz ?? q.z) - Z)); for (const q of foes(g, p)) if (q !== m) fo = Math.min(fo, hyp(q.x - X, q.z - Z)); const v = Math.min(5, db)*.5 + Math.min(5, mt)*.7 + Math.min(3, fo)*.3 - hyp(X - p.x, Z - p.z)*.18 + g.rnd()*.7 - (db < 2.6 ? 3 : 0); if (v > s) { s = v; p.tx = X; p.tz = Z; } } }
  to(g, p, p.tx, p.tz, 3, 1, dt);
}
function defend(g, p, dt){
  const o = own(g) || (g.b.to >= 0 ? g.pl[g.b.to] : null), H = g.diff, m = g.pl[p.man], hum = g.human[p.t]; if (!o) return offLoose(g, p, dt); const D = D0(o) || 1, od = g.pl[o.man], S = o.st, d = hyp(o.x - p.x, o.z - p.z);
  const beaten = !g.need && D < 6 && (od.stun > .1 || D0(od) > D + .15 || hyp(od.x - o.x, od.z - o.z) > 2.6), helper = beaten && team(g, p.t).filter(q => q !== od).sort((a, c) => D0(a) - D0(c))[0] === p;
  if (S && !p.st && !p.stun && d < 2.0 && (S.k === 'jumper' || S.k === 'layup' || S.k === 'dunk')) { p.seen = (p.seenS === S ? p.seen : 0) + dt; p.seenS = S; const re = [.30, .22, .15][hum ? 1 : H], tim = S.k === 'jumper' ? S.t > .16 : S.t > S.rel - .34; if (p.seen > re && tim && !S['j' + p.id]) { S['j' + p.id] = 1; if (g.rnd() < [.55, .75, .9][hum ? 1 : H]) { p.vx += (o.x - p.x)*.8; p.vz += (o.z - p.z)*.8; return tackle(g, p, true); } } }
  if (p === od || helper || g.dbl && hum && p.id !== g.ctl && team(g, p.t).filter(q => q.id !== g.ctl).sort((a, c) => hyp(a.x - o.x, a.z - o.z) - hyp(c.x - o.x, c.z - o.z))[0] === p) { const k = helper ? Math.min(D*.55, 1.4) : g.need ? 2.0 : D < 3 ? .85 : o.three < .35 ? 1.45 : 1.12, X = o.x + o.vx*.16 - o.x/D*k, Z = o.z + o.vz*.16 - o.z/D*k; if (d < 1.15 && !p.st && !p.cd && !S && g.rnd() < dt*(hum ? .10 : [.10, .20, .34][H])) tackle(g, p, false); return go(g, p, X, Z, d > 2.2 || o.v > 4, dt, .12); }
  const M = D0(m) || 1, sag = helper ? 0 : clamp(1.1 + M*.16, 1, 2.3), X = m.x - m.x/M*sag + (o.x - m.x)*.12, Z = m.z - m.z/M*sag + (o.z - m.z)*.12; to(g, p, X, Z, 1.4, .45, dt);
}
function offLoose(g, p, dt){ const b = g.b, [X, Z, T] = landing(b), sh = b.shot, mine = near2(g, p.t, X, Z) === p; if (sh && !sh.hit && sh.make) { if (p.t !== sh.t && mine) return go(g, p, 0, 1, false, dt); return move(g, p, 0, 0, false, dt); }
  if (sh && !sh.hit) { const m = g.pl[p.man], a = Math.atan2(m.x, m.z), r = p.t === sh.t ? 2.2 : 1.5; return go(g, p, mine ? Math.sin(a)*1.3 : Math.sin(a)*r, mine ? Math.max(.4, Math.cos(a)*1.3) : Math.max(.3, Math.cos(a)*r), true, dt); }
  if (mine || hyp(X - p.x, Z - p.z) < 1.6) { const d = hyp(X - p.x, Z - p.z); if (!p.st && !p.stun && d < .95 && b.y > p.h*1.2 && T < .42 && T > .12 && b.vy < 1) { p.st = { k:'jump', t:0, d:.8, J:.35 + .3*p.dnk, done:1 }; return; } return go(g, p, X, Z, true, dt, .1); } move(g, p, 0, 0, false, dt); }
const near2 = (g, t, x, z) => team(g, t).reduce((a, q) => hyp(q.x - x, q.z - z) + q.stun*3 < hyp(a.x - x, a.z - z) + a.stun*3 ? q : a);
export function screen(g){ const o = own(g); if (!o || !g.human[o.t]) return; const q = team(g, o.t).filter(p => p !== o).sort((a, b) => hyp(a.x - o.x, a.z - o.z) - hyp(b.x - o.x, b.z - o.z))[0]; q.scr = 3.2; q.set = 0; q.side = 0; q.cut = 0; emit(g, 'screen', { p:q.id }); }

/* ---- one tick ---- */
const jumpY = (t, a, b, J) => { const k = clamp((t - a)/(b - a), 0, 1); return J*4*k*(1 - k); };
function acting(g, p, dt){ // a man in the middle of something; true when it owns his body
  const S = p.st, b = g.b; S.t += dt; const slowdown = k => { const f = Math.pow(k, dt); p.vx *= f; p.vz *= f; p.x += p.vx*dt; p.z += p.vz*dt; p.v = hyp(p.vx, p.vz); }, face = (a, r = 12) => p.a = wrap(p.a + clamp(wrap(a - p.a), -r*dt, r*dt));
  if (S.k in MOVE) { if (b.own !== p.id) { p.st = null; return true; } runMove(g, p, dt); return true; }
  if (S.k === 'jumper') { slowdown(S.t < .26 ? .004 : .25); face(S.a); p.y = jumpY(S.t, .27, .93, S.J); if (S.rel == null && S.t > REL + .24) { S.rel = S.t; S.q = 'late'; } if (!S.done && S.rel != null && S.t >= S.rel && b.own === p.id) { S.done = 1; let q = S.q; const W = windowOf(g, p), e = S.rel - REL; if (!q) { if (isC(g, p)) q = Math.abs(e) < W ? 'perfect' : Math.abs(e) < .125 ? 'good' : e < 0 ? 'early' : 'late'; else { const r = g.rnd(), H = g.human[p.t] ? 1 : g.diff; q = r < [.12, .25, .36][H] ? 'perfect' : r > [.72, .87, .93][H] ? 'late' : 'good'; } } launch(g, p, q, p.h*1.22 + p.y); } if (S.t >= S.d) { p.st = null; p.y = 0; } return true; }
  if (S.k === 'layup' || S.k === 'dunk') { const k = clamp(S.t/S.rel, 0, 1), m = lerp(k, ez(k), .35), x = lerp(S.x0, S.x1, m), z = lerp(S.z0, S.z1, m); if (S.t < S.rel) { p.vx = (x - p.x)/dt; p.vz = (z - p.z)/dt; p.x = x; p.z = z; p.v = hyp(p.vx, p.vz); } else if (S.k === 'layup') slowdown(.05); else { p.vx = p.vz = 0; p.v = 0; } face(S.a, 14);
    if (S.k === 'dunk') { const up = S.rel*.42, hang = S.rel + (S.done ? .24 : 0); p.y = S.t < up ? 0 : S.t < S.rel ? S.J*Math.sin(Math.PI/2*clamp((S.t - up)/(S.rel - up), 0, 1)) : S.t < hang ? S.J : S.J*(1 - clamp((S.t - hang)/.34, 0, 1)**2); } else p.y = jumpY(S.t, S.rel*.45, S.d - .05, S.J);
    if (!S.done && S.t >= S.rel) { S.done = 1; if (b.own === p.id) { if (S.k === 'layup') launch(g, p, 'good', p.h*1.26 + p.y); else { const bl = foes(g, p).find(f => f.st?.k === 'jump' && f.y > .3 && hyp(f.x - p.x, f.z - p.z) < 1.05 && !f.st.done), st = g.stats[p.t]; st.shots++; if (bl && g.rnd() < .10 + .35*bl.blk - .2*p.dnk) { bl.st.done = 1; free(g, bl, rn(g, -4, 4), 2, rn(g, 2, 5)); g.stats[bl.t].blk++; emit(g, 'block', { p:bl.id, q:p.id }); } else { b.x = 0; b.z = 0; b.y = RIM - .02; free(g, p, 0, -4.6, .1); b.net = .3; emit(g, 'net', { x:0, z:0, v:6 }); score(g, p, false, S.oop ? 'oop' : 'dunk', 1); } } } }
    if (S.t >= S.d) { p.st = null; p.y = 0; } return true; }
  if (S.k === 'oop') { const T = S.at, k = clamp(S.t/T, 0, 1); const x = lerp(S.x0, S.x0*.12, ez(k)), z = lerp(S.z0, .62, ez(k)); if (S.t < T) { p.vx = (x - p.x)/dt; p.vz = (z - p.z)/dt; p.x = x; p.z = z; p.v = hyp(p.vx, p.vz); } face(Math.atan2(-p.x*.3, -1), 12); const J = Math.max(.4, 3.24 - p.h*1.30); p.y = S.t < T*.5 ? 0 : S.t < T + .2 ? J*Math.sin(Math.PI/2*clamp((S.t - T*.5)/(T*.5), 0, 1)) : J*(1 - clamp((S.t - T - .2)/.34, 0, 1)**2); if (!S.done && S.t >= T - .02) { S.done = 1; if (b.own < 0 && b.to === p.id) { const c = contest(g, p); g.stats[p.t].shots++; if (g.rnd() < .9 - .6*c && canDunk(p)) { b.x = b.z = 0; b.y = RIM - .02; free(g, p, 0, -4.6, .1); b.net = .3; emit(g, 'net', { x:0, z:0, v:6 }); score(g, p, false, 'oop', 1); } else { b.to = -1; b.shot = { p:p.id, t:p.t, make:false, hit:1, at:g.t, T:0, k:'tip', far:false }; } } } if (S.t >= S.d) { p.st = null; p.y = 0; } return true; }
  if (S.k === 'jump') { p.y = jumpY(S.t, .10, .72, S.J); slowdown(.35); if (g.b.own !== p.id) face(Math.atan2(b.x - p.x, b.z - p.z), 6); if (S.t >= S.d) { p.st = null; p.y = 0; p.cd = S.bite ? .5 : .2; } return true; }
  if (S.k === 'steal') { slowdown(.2); face(S.a, 9); if (!S.done && S.t > .12) tryStep(g, p); if (S.t >= S.d && p.st === S) p.st = null; return true; }
  if (S.k === 'pass') { slowdown(.08); face(S.a, 16); if (!S.done && S.t >= .12) { S.done = 1; if (b.own === p.id) doPass(g, p); } if (S.t >= S.d) p.st = null; return true; }
  return false;
}
export function step(g, dt, inp){ as(g, 0); g.inp = inp; tick(g, dt, inp); as(g, 0); if (g.lock >= 0) g.ctl = g.lock; }
function tick(g, dt, inp){ if (g.lock >= 0) g.ctl = g.lock;
  g.t += dt; g.pt += dt; const b = g.b; if (g.ph === 'intro' || g.ph === 'end') return; b.lockT -= dt;
  if (g.ph === 'ready') { for (const p of g.pl) if (b.own !== p.id) p.a = wrap(p.a + clamp(wrap(Math.atan2(b.x - p.x, b.z - p.z) - p.a), -6*dt, 6*dt)); if (g.pt > .8) { g.ph = 'play'; g.pt = 0; emit(g, 'whistle'); } return; }
  if (g.ph === 'dead') { fly(g, dt); for (const p of g.pl) { if (p.st) acting(g, p, dt); else move(g, p, 0, 0, false, dt); } return; }
  if (g.ph === 'goal') { fly(g, dt); const c = g.pl[g.scorer], r = team(g, g.conc).reduce((a, q) => hyp(q.x - b.x, q.z - b.z) < hyp(a.x - b.x, a.z - b.z) ? q : a); for (const p of g.pl) { p.stun = Math.max(0, p.stun - dt); if (p.st) { acting(g, p, dt); continue; } if (p.stun) continue; if (p === r && g.pt > .4) go(g, p, b.x, b.z, false, dt, .35); else if (p === c) { if (g.pt > .5) go(g, p, clamp(p.x*1.6, -5, 5), 5.2, false, dt); else move(g, p, 0, 0, false, dt);  } else { /* the two without the ball run out to the wings, and their men go with them */ const m = p.t === c.t ? g.pl[p.man] : p, w = team(g, g.conc).filter(q => q !== r).sort((a, q) => a.x - q.x), i = w.indexOf(m), k = p.t === c.t ? .68 : 1; if (i < 0) go(g, p, 0, 4.6, false, dt, .4); else go(g, p, (i ? 5.4 : -5.4)*k, 5.2*k, g.pt > .25, dt, .4); } } bodies(g); return; }
  const o0 = own(g); g.clock += dt; if (o0) { const s = g.shot; g.shot -= dt; if (g.shot <= 0 && !(o0.st && ['jumper', 'layup', 'dunk'].includes(o0.st.k))) { emit(g, 'clockout', { t:o0.t }); return out(g, 1 - o0.t); } if (Math.ceil(s) !== Math.ceil(g.shot) && g.shot < 3) emit(g, 'tick'); }
  for (const p of g.pl) { if (g.duo) { as(g, p.t); inp = g.inp || { x:0, z:0 }; } p.cel = 0; p.cd = Math.max(0, p.cd - dt); p.boost = Math.max(0, p.boost - dt); p.lag = Math.max(0, (p.lag || 0) - dt);
    if (p.stun > 0) { p.stun = Math.max(0, p.stun - dt); if (!p.stun) p.beat = null; const f = Math.pow(.02, dt); p.vx *= f; p.vz *= f; p.x += p.vx*dt; p.z += p.vz*dt; p.v = hyp(p.vx, p.vz); p.y = 0; if (b.own !== p.id) { p.st = null; continue; } }
    if (p.st) { acting(g, p, dt); if (g.ph !== 'play') return; continue; }
    const mine = g.human[p.t] && p.id === g.ctl; if (mine && b.to !== p.id && !(g.lock >= 0 && b.own !== p.id && hyp(inp.x, inp.z) <= .1)) { const m = hyp(inp.x, inp.z), L = b.own < 0 && b.to < 0; if (m > .1 || b.own === p.id || !L) { let x = inp.x, z = inp.z; if (p.t !== g.off && m > .1 && b.own >= 0 && g.diff < 2) { /* a little help staying in front */ const o = g.pl[b.own], D = D0(o) || 1, X = o.x - o.x/D*1.1 - p.x, Z = o.z - o.z/D*1.1 - p.z, d = hyp(X, Z), k = d < 2.5 ? [.42, .24][g.diff] : 0; x = lerp(x, X/(d || 1)*Math.min(1, d*1.5)*m, k); z = lerp(z, Z/(d || 1)*Math.min(1, d*1.5)*m, k); } move(g, p, x, z, inp.run, dt); if (L && m > .1) { const [X, Z, T] = landing(b); if (hyp(X - p.x, Z - p.z) < .9 && b.y > p.h*1.2 && T < .4 && T > .1 && b.vy < 1 && (!b.shot || b.shot.hit)) p.st = { k:'jump', t:0, d:.8, J:.35 + .3*p.dnk, done:1 }; } continue; } }
    if (b.own === p.id) onBall(g, p, dt); else if (b.to === p.id) { const x = b.x + b.vx*.16 - p.x, z = b.z + b.vz*.16 - p.z, d = hyp(p.x - b.x, p.z - b.z), L = hyp(b.vx, b.vz) || 1, off = ((p.x - b.x)*b.vz - (p.z - b.z)*b.vx)/L; if (d < 2) move(g, p, x*.8, z*.8, false, dt); else move(g, p, -off*b.vz/L*1.6 + p.vx*.15, off*b.vx/L*1.6 + p.vz*.15, true, dt); } else if (b.own < 0 && b.to < 0) offLoose(g, p, dt); else if (p.t === g.off) offBall(g, p, dt); else defend(g, p, dt); }
  bodies(g); const o = own(g); if (o) { carry(g, o, 0, dt); o.hold = (o.hold || 0) + dt; if (g.need && beyond(o.x, o.z) && !o.y) { g.need = false; emit(g, 'clear', { t:o.t }); } }
  else { const sh = b.shot; if (sh && sh.hit) { g.reb = 1; } fly(g, dt); if (g.ph !== 'play') return; if (sh && sh.make && b.y < 2.2 && b.vy < 0) sh.make = false; catches(g); const lo = b.y < .4 ? .12 : .5; if (b.own < 0 && (Math.abs(b.x) > HX + lo || b.z < ZN - lo - .1 || b.z > ZF + lo)) { emit(g, 'out', { t:1 - b.lastT }); return out(g, b.shot ? 1 - b.shot.t : 1 - b.lastT); } if (b.to >= 0 && g.t - g.passT > 1.4) b.to = -1; }
}
function out(g, t){ g.ph = 'dead'; g.pt = 0; g.give = t; g.b.shot = null; g.b.to = -1; g.reb = 0; if (g.b.own >= 0) { const p = g.pl[g.b.own]; p.st = null; p.y = 0; free(g, p, 0, 1, 0); } emit(g, 'dead', { t }); }
export const restart = g => place(g, g.give);
