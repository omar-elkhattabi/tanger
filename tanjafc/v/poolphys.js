// Pool physics in metres and seconds: slide, roll, draw, follow, side, throw, swerve, cushion angles, jaws and drops.
export const PHYS = (() => {
  const R = .028575, M = .170, I = .4*M*R*R, G = 9.81, L = 1.27, W = .635;            // half length / half width of the cloth between the cushion noses
  const MUS = .20, MUR = .0105, MUSP = .044, HN = 1.27*R, SINC = HN/R - 1, COSC = Math.sqrt(1 - SINC*SINC);
  const CM = .060, SM = .0665, JL = .062;                                         // jaw geometry: half mouths, facing length
  // pockets and the cushion outline
  const cC = CM*Math.SQRT2, holes = [], segs = [], pts = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) holes.push({ x: sx*(L + .034), z: sz*(W + .034), r: .064, c: true, ax: sx*(L - .012), az: sz*(W - .012), nx: -sx*Math.SQRT1_2, nz: -sz*Math.SQRT1_2 });
  for (const sz of [-1, 1]) holes.push({ x: 0, z: sz*(W + .062), r: .061, c: false, ax: 0, az: sz*(W + .012), nx: 0, nz: -sz });
  const add = (x0, z0, x1, z1, jaw) => { const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz); let nx = -dz/l, nz = dx/l; if (nx*((x0 + x1)/2) + nz*((z0 + z1)/2) > 0 && !jaw) { nx = -nx; nz = -nz; } segs.push({ x0, z0, x1, z1, ux: dx/l, uz: dz/l, l, nx, nz, jaw: !!jaw }); };
  const a1 = 38*Math.PI/180, a2 = 73*Math.PI/180;
  for (const s of [-1, 1]) { for (const q of [-1, 1]) add(q*SM, s*W, q*(L - cC), s*W); add(s*L, -(W - cC), s*L, W - cC); }
  const jaw = (x, z, dx, dz, hx, hz) => { const s = { x0: x, z0: z, x1: x + dx*JL, z1: z + dz*JL, ux: dx, uz: dz, l: JL, jaw: true }; let nx = -dz, nz = dx; if (nx*(hx - x) + nz*(hz - z) < 0) { nx = -nx; nz = -nz; } s.nx = nx; s.nz = nz; segs.push(s); pts.push({ x, z }); };
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const hx = sx*(L + .034), hz = sz*(W + .034); jaw(sx*(L - cC), sz*W, sx*Math.cos(a1), sz*Math.sin(a1), hx, hz); jaw(sx*L, sz*(W - cC), sx*Math.sin(a1), sz*Math.cos(a1), hx, hz); }
  for (const sz of [-1, 1]) for (const q of [-1, 1]) jaw(q*SM, sz*W, -q*Math.cos(a2)*.9, sz*Math.sin(a2), 0, sz*(W + .062));
  const ball = (n, x, z) => ({ n, x, z, vx: 0, vz: 0, wx: 0, wy: 0, wz: 0, on: true, still: true, y: 0, vy: 0, qx: 0, qy: 0, qz: 0, qw: 1, drop: 0 });
  // strike: d = heading (unit x,z), V tip speed, a side (+ right) b height in ball radii, el cue elevation (rad)
  function strike(c, dx, dz, V, a, b, el){ const o = Math.hypot(a, b); if (o > .52) { a *= .52/o; b *= .52/o; }
    const cl = Math.cos(el), sl = Math.sin(el), k = 1 + M/.54 + 2.5*(a*a + b*b), v = 2*V/k*.98;
    // cue axis points down by el; the right-hand vector and the vertical-in-cue-plane vector
    const D = [dx*cl, -sl, dz*cl], X = [-dz, 0, dx], U = [dx*sl, cl, dz*sl], cc = Math.sqrt(1 - Math.min(.95, a*a + b*b)), r = [0, 1, 2].map(i => R*(a*X[i] + b*U[i] - cc*D[i])), J = M*v;
    c.wx = (r[1]*D[2] - r[2]*D[1])*J/I; c.wy = (r[2]*D[0] - r[0]*D[2])*J/I; c.wz = (r[0]*D[1] - r[1]*D[0])*J/I;
    const sq = -a*.030, ca = Math.cos(sq), sa = Math.sin(sq), h = v*cl; c.vx = (dx*ca - dz*sa)*h; c.vz = (dx*sa + dz*ca)*h; c.y = 0; c.vy = el > .42 ? v*sl*.52 : 0; c.still = false; }
  const cloth = (b, dt) => {
    if (b.y > 0 || b.vy > 0) { b.vy -= G*dt; b.y += b.vy*dt; if (b.y <= 0) { b.y = 0; b.vy = b.vy < -.35 ? -b.vy*.42 : 0; } if (b.y > 0) return; }
    // slip of the contact point: v + w x (0,-R,0)  ->  (vx + wz R, vz - wx R)
    const sx = b.vx + b.wz*R, sz = b.vz - b.wx*R, s = Math.hypot(sx, sz), v = Math.hypot(b.vx, b.vz);
    if (s > .004) { const dv = Math.min(MUS*G*dt, s*2/7), ux = sx/s, uz = sz/s; b.vx -= ux*dv; b.vz -= uz*dv; const k = dv*M*R/I; b.wz -= ux*k; b.wx += uz*k; }
    else { if (v > 1e-5) { const nv = Math.max(0, v - MUR*G*dt)/v; b.vx *= nv; b.vz *= nv; } b.wz = -b.vx/R; b.wx = b.vz/R; }
    if (b.wy) { const d = 2.5*MUSP*G/R*dt*.22; b.wy = Math.abs(b.wy) < d ? 0 : b.wy - Math.sign(b.wy)*d; }
    if (v < .0035 && s < .012) { b.vx = b.vz = b.wx = b.wz = 0; b.rest = (b.rest || 0) + dt; if (Math.abs(b.wy) < .8 || b.rest > .7) { b.wy = 0; b.rest = 0; b.still = true; } } else b.rest = 0; };
  function rail(b, nx, nz, soft){ // n points from the cushion to the ball
    const vn = b.vx*nx + b.vz*nz; if (vn >= 0) return 0; const rx = -nx*COSC, ry = SINC, rz = -nz*COSC, e = (soft ? .62 : .88 - .055*Math.min(4, -vn)), Jn = (1 + e)*M*(-vn)*COSC;
    let sx = b.vx + (b.wy*rz - b.wz*ry)*R, sy = (b.wz*rx - b.wx*rz)*R, sz = b.vz + (b.wx*ry - b.wy*rx)*R; const q = sx*rx + sy*ry + sz*rz; sx -= q*rx; sy -= q*ry; sz -= q*rz; const sh = sx*-nz + sz*nx, hx = sh*-nz, hz = sh*nx, ux = sx - hx, uz = sz - hz, sv = Math.hypot(ux, sy, uz), a = Math.abs(sh);
    let jx = 0, jy = 0, jz = 0; if (a > 1e-6) { const f = Math.min((soft ? .10 : .05 + .27*Math.min(1, a/2))*Jn, M*a*2/7)/a; jx -= hx*f; jz -= hz*f; } if (sv > 1e-6) { const f = Math.min((soft ? .06 : .10)*Jn, M*sv*2/7)/sv; jx -= ux*f; jy -= sy*f; jz -= uz*f; }
    const kn = Jn/COSC; b.vx += (nx*kn + jx)/M; b.vz += (nz*kn + jz)/M; b.wx += R*(ry*jz - rz*jy)/I; b.wy += R*(rz*jx - rx*jz)/I; b.wz += R*(rx*jy - ry*jx)/I; b.still = false; return -vn; }
  function hit(a, b){ const dx = b.x - a.x, dz = b.z - a.z, d2 = dx*dx + dz*dz; if (d2 >= 4*R*R || d2 < 1e-12) return 0; const hy = a.y - b.y; if (hy*hy + d2 >= 4*R*R) return 0; if (Math.abs(hy) > R*.9) { const t = hy > 0 ? a : b; t.vy = Math.max(t.vy, .25); return 0; } const d = Math.sqrt(d2), nx = dx/d, nz = dz/d, ov = (2*R - d)/2 + 1e-7; a.x -= nx*ov; a.z -= nz*ov; b.x += nx*ov; b.z += nz*ov;
    const vn = (a.vx - b.vx)*nx + (a.vz - b.vz)*nz; if (vn <= 0) return 0; const Jn = .5*(1 + .955)*M*vn;
    const wx = a.wx + b.wx, wy = a.wy + b.wy, wz = a.wz + b.wz; let sx = a.vx - b.vx + wy*nz*R, sy = (wz*nx - wx*nz)*R, sz = a.vz - b.vz - wy*nx*R; const q = sx*nx + sz*nz; sx -= q*nx; sz -= q*nz; const s = Math.hypot(sx, sy, sz);
    let jx = 0, jy = 0, jz = 0; if (s > 1e-6) { const mu = .00995 + .108*Math.exp(-1.088*s), Jt = Math.min(mu*Jn, M*s/7); jx = -sx/s*Jt; jy = -sy/s*Jt; jz = -sz/s*Jt; }
    a.vx += (-nx*Jn + jx)/M; a.vz += (-nz*Jn + jz)/M; b.vx += (nx*Jn - jx)/M; b.vz += (nz*Jn - jz)/M;
    // torque: r x J with r = +R n on a, and -R n with -J on b, so both turn the same way
    const tx = -nz*jy*R/I, ty = (nz*jx - nx*jz)*R/I, tz = nx*jy*R/I; for (const o of [a, b]) { o.wx += tx; o.wy += ty; o.wz += tz; o.still = false; } return vn; }
  const spin = (b, dt) => { const w = Math.hypot(b.wx, b.wy, b.wz); if (w < 1e-4) return; const h = w*dt/2, s = Math.sin(h)/w, x = b.wx*s, y = b.wy*s, z = b.wz*s, c = Math.cos(h), X = b.qx, Y = b.qy, Z = b.qz, Q = b.qw; b.qx = c*X + x*Q + y*Z - z*Y; b.qy = c*Y - x*Z + y*Q + z*X; b.qz = c*Z + x*Y - y*X + z*Q; b.qw = c*Q - x*X - y*Y - z*Z; const n = 1/Math.hypot(b.qx, b.qy, b.qz, b.qw); b.qx *= n; b.qy *= n; b.qz *= n; b.qw *= n; };
  // one step; ev collects {t, a, b, v, x, z}: 'b' ball-ball, 'r' rail, 'p' potted
  function step(B, dt, ev, vis){ let mv = false;
    for (const b of B) { if (!b.on || b.still) continue; mv = true; cloth(b, dt); b.x += b.vx*dt; b.z += b.vz*dt; if (vis) spin(b, dt); }
    if (!mv) return false;
    for (let i = 0; i < B.length; i++) { const a = B[i]; if (!a.on) continue; for (let j = i + 1; j < B.length; j++) { const b = B[j]; if (!b.on || (a.still && b.still)) continue; const dx = a.x - b.x; if (dx > .0572 || dx < -.0572) continue; const v = hit(a, b); if (v > 0) ev && ev.push({ t: 'b', a: a.n, b: b.n, v, x: (a.x + b.x)/2, z: (a.z + b.z)/2 }); } }
    for (const b of B) { if (!b.on || b.still) continue; const ax = Math.abs(b.x), az = Math.abs(b.z); if (ax < L - R - .002 && az < W - R - .002) continue; if (b.y > .024) { if (ax > L + .17 || az > W + .17) { b.on = false; b.drop = 0; b.pk = 0; ev && ev.push({ t: 'o', a: b.n, v: 0, x: b.x, z: b.z }); } continue; }
      let gone = false; for (let k = 0; k < 6; k++) { const h = holes[k]; if (Math.hypot(b.x - h.x, b.z - h.z) < h.r) { b.on = false; b.drop = 1; b.pk = k; ev && ev.push({ t: 'p', a: b.n, k, v: Math.hypot(b.vx, b.vz), x: b.x, z: b.z }); gone = true; break; } } if (gone) continue;
      for (const s of segs) { const px = b.x - s.x0, pz = b.z - s.z0, u = px*s.ux + pz*s.uz; if (u < 0 || u > s.l) continue; const d = px*s.nx + pz*s.nz; if (d < R && d > -R) { const v = rail(b, s.nx, s.nz, s.jaw); b.x += s.nx*(R - d); b.z += s.nz*(R - d); if (v) ev && ev.push({ t: 'r', a: b.n, v, x: b.x, z: b.z, jaw: s.jaw }); } }
      for (const p of pts) { const px = b.x - p.x, pz = b.z - p.z, d = Math.hypot(px, pz); if (d < R && d > 1e-6) { const v = rail(b, px/d, pz/d, true); b.x += px/d*(R - d); b.z += pz/d*(R - d); if (v) ev && ev.push({ t: 'r', a: b.n, v, x: b.x, z: b.z, jaw: true }); } }
      if (ax > L + .12 || az > W + .14) { b.on = false; b.drop = 1; b.pk = 0; ev && ev.push({ t: 'p', a: b.n, k: 0, v: 0, x: b.x, z: b.z }); } }
    return true; }
  const clone = B => B.map(b => ({ n: b.n, x: b.x, z: b.z, vx: b.vx, vz: b.vz, wx: b.wx, wy: b.wy, wz: b.wz, on: b.on, still: b.still, y: b.y, vy: b.vy, qx: 0, qy: 0, qz: 0, qw: 1 }));
  function run(B, dt, max){ const ev = []; let t = 0; while (t < max && step(B, dt, ev, false)) t += dt; return ev; }
  function rack(rnd){ const B = [ball(0, -L/2, 0)], s = 2*R + .00025, ord = [1, 9, 2, 10, 8, 3, 11, 7, 14, 4, 5, 13, 15, 6, 12]; let k = 0; for (let i = 0; i < 5; i++) for (let j = 0; j <= i; j++) { B.push(ball(ord[k++], L/2 + i*s*.8660254 + (rnd() - .5)*.0001, (j - i/2)*s + (rnd() - .5)*.0001)); } return B.sort((a, b) => a.n - b.n); }
  return { R, M, L, W, CM, SM, JL, cC, holes, segs, pts, ball, strike, step, run, rack, clone };
})();
// The rules of 8-ball and 9-ball, and a player who thinks about his next ball.
export const BRAIN = (() => {
  const P = PHYS, R = P.R, L = P.L, W = P.W, H = Math.hypot, D2 = 2*R;
  const kind = n => n === 0 ? "c" : n === 8 ? "8" : n < 8 ? "s" : "t";
  function legal(G, who){ const on = G.B.filter(b => b.on && b.n); if (G.dr === 1) return on; if (G.game === 9) { const m = Math.min(...on.map(b => b.n)); return on.filter(b => b.n === m); }
    const g = G.grp[who]; if (!g) return on.filter(b => b.n !== 8); const mine = on.filter(b => kind(b.n) === g); return mine.length ? mine : on.filter(b => b.n === 8); }
  const clear = (B, x0, z0, x1, z1, skip, w = D2*.985) => { const dx = x1 - x0, dz = z1 - z0, l2 = dx*dx + dz*dz; if (l2 < 1e-9) return true; for (const b of B) { if (!b.on || skip.includes(b.n)) continue; const u = Math.max(0, Math.min(1, ((b.x - x0)*dx + (b.z - z0)*dz)/l2)); if (H(x0 + dx*u - b.x, z0 + dz*u - b.z) < w) return false; } return true; };
  // where a ball has to go to drop: the open middle of the mouth, seen from the ball
  const mouth = h => h.c ? [h.ax - h.nx*-.0, h.az - h.nz*-.0] : [h.ax, h.az];
  // angular room (rad) the object ball has at a pocket
  function room(b, h){ const [mx, mz] = mouth(h), dx = mx - b.x, dz = mz - b.z, d = H(dx, dz); const ca = -(dx*h.nx + dz*h.nz)/(d || 1); if (ca < (h.c ? .60 : .52)) return 0; const half = (h.c ? P.CM : P.SM)*Math.pow(ca, h.c ? .6 : 1) - R*.86; return Math.max(0, half)/Math.max(.06, d); }
  function options(B, from, targets){ const out = []; for (const o of targets) for (let k = 0; k < 6; k++) { const h = P.holes[k], [mx, mz] = mouth(h), dx = mx - o.x, dz = mz - o.z, d = H(dx, dz); const rm = room(o, h); if (rm <= 0) continue; const ux = dx/d, uz = dz/d, gx = o.x - ux*D2, gz = o.z - uz*D2, cx = gx - from.x, cz = gz - from.z, cd = H(cx, cz); if (cd < .004) continue; const cut = (cx*ux + cz*uz)/cd; if (cut < .2) continue;
      if (!clear(B, o.x, o.z, mx, mz, [0, o.n]) || !clear(B, from.x, from.z, gx, gz, [0, o.n])) continue;
      // error allowed at the cue: pocket room shrunk by the throw distance and the cut
      const tol = rm*D2*cut/Math.max(.05, cd); out.push({ n: o.n, k, dx: cx/cd, dz: cz/cd, cd, d, cut, tol: Math.min(tol, .12) }); } return out.sort((a, b) => b.tol - a.tol); }
  const pot = (tol, sg) => { const z = tol/(sg*1.414); return Math.min(1, z < .02 ? 0 : Math.sqrt(1 - Math.exp(-z*z*1.2732))); };
  const LV = [{ sg: .013, sv: .10, look: 1, safe: 0, n: 5 }, { sg: .0062, sv: .06, look: 1, safe: .30, n: 8 }, { sg: .0021, sv: .025, look: 2, safe: .55, n: 12 }];
  function leave(G, B, who, sg){ const c = B[0]; if (!c.on) return 0; const o = options(B, c, legal({ ...G, B }, who)); let s = 0, w = 1; for (const x of o.slice(0, 3)) { s += w*pot(x.tol, sg)*(x.cd < .1 ? .8 : 1); w *= .25; } const near = Math.min(L - Math.abs(c.x), W - Math.abs(c.z)); return s*(near < R*1.6 ? .82 : 1); }
  // what a finished shot means. ev = events, s = {first, ...}
  function judge(G, ev, who, call){ const B = G.B, leg0 = G.legal0, r = { foul: null, pots: ev.filter(e => e.t === "p").map(e => e.a), first: null, keep: false, win: null, spot: [] }; const f = ev.find(e => e.t === "b" && (e.a === 0 || e.b === 0)); r.first = f ? (f.a || f.b) : null;
    const off = ev.filter(e => e.t === 'o').map(e => e.a), scr = r.pots.includes(0), good = r.pots.filter(n => n); const fi = ev.indexOf(f), rail = f && (good.length || ev.slice(fi + 1).some(e => e.t === "r" && !e.jaw)); for (const n of off) if (n) r.spot.push(n); if (scr) r.foul = "Cue ball potted"; else if (off.length) r.foul = "Off the table"; else if (r.first === null) r.foul = "No ball hit"; else if (!leg0.includes(r.first) && !G.brk) r.foul = "Wrong ball first"; else if (!rail && !G.brk) r.foul = "No cushion after contact"; else if (G.brk && G.game === 9 && r.first !== 1) r.foul = "Wrong ball first";
    if (G.game === 9) { if (r.pots.includes(9)) { if (r.foul) r.spot.push(9); else { r.win = who; return r; } } r.keep = !r.foul && good.length > 0; return r; }
    if (r.pots.includes(8)) { if (G.brk) r.spot.push(8); else { const e8 = ev.find(e => e.t === "p" && e.a === 8), on8 = leg0.length === 1 && leg0[0] === 8; r.win = !r.foul && on8 && (call === undefined || call === null || call === e8.k) ? who : 1 - who; r.why8 = r.win === who ? "" : !on8 ? "8 potted too early" : r.foul ? r.foul + " on the 8" : "8 in the wrong pocket"; return r; } }
    if (r.foul) return r; const g = G.grp[who]; if (G.brk) { r.keep = good.some(n => n !== 8); return r; }
    if (!g) { const fg = good.find(n => n !== 8); if (fg) { r.group = kind(fg); r.keep = true; } return r; } r.keep = good.some(n => kind(n) === g); return r; }
  // thinks a slice at a time so the picture never stops
  function* think(G, who, lv, rnd, sx){ const S = sx || LV[lv], c = G.B[0], leg = legal(G, who), leg0 = leg.map(b => b.n), G2 = { ...G, legal0: leg0 }; let best = null;
    const sim = (dx, dz, V, a, b, el, tmax) => { const B = P.clone(G.B); P.strike(B[0], dx, dz, V, a, b, el); const ev = P.run(B, .00125, tmax || 14); return { B, ev }; };
    const consider = (o, bank) => ({ o, bank });
    let list = options(G.B, c, leg).slice(0, S.n).map(o => consider(o));
    if (lv && list.length < 3) list = list.concat(banks(G, c, leg).slice(0, 5).map(o => consider(o, true)));
    const vs = [1.3, 2.0, 3.0, 4.4], sp = lv === 0 ? [[0, 0]] : lv === 1 ? [[0, 0], [0, -.35], [0, .3]] : [[0, 0], [0, -.4], [0, .35], [.32, .05], [-.32, .05]];
    for (const { o, bank } of list) { const need = Math.sqrt(2*.0105*9.81*(o.cd + o.d*(bank ? 1.4 : 1)/(o.cut*o.cut + .05)))*1.25 + .35; const pr = pot(o.tol, S.sg)*(bank ? .55 : 1); if (best && pr*1.7 < best.v) continue; let got = 0;
      for (const v0 of vs) { const V = Math.max(v0, need) *.72 + .1; if (V < need*.62) continue; if (o.cut < .5 && v0 > 3.2) continue; for (const [a, b] of sp) { if (got > (lv === 2 ? 11 : 5)) break; let ang = Math.atan2(o.dz, o.dx), ok = null; for (const da of [0, .5, -.5, 1.1, -1.1]) { const t = ang + da*Math.max(o.tol*.55, .0012), s = sim(Math.cos(t), Math.sin(t), V, a, b, .07); yield; const q = s.ev.find(e => e.t === "p" && e.a === o.n); if (q && (q.k === o.k || G.game === 9)) { ok = { t, s }; break; } } if (!ok) continue; got++;
          const Gs = { ...G2, B: ok.s.B }, j = judge(Gs, ok.s.ev, who, o.k); if (j.foul || (j.win !== null && j.win !== who)) continue; let v; if (j.win === who) v = pr*3; else if (!j.keep) v = .1*pr; else { const N = { ...G, B: ok.s.B, grp: j.group ? (who ? [j.group === "s" ? "t" : "s", j.group] : [j.group, j.group === "s" ? "t" : "s"]) : G.grp }; const lvN = leave(N, ok.s.B, who, S.sg), miss = leave({ ...N, grp: [...N.grp] }, ok.s.B, 1 - who, .006); v = pr*(1 + .75*lvN) - (1 - pr)*.35*miss - (Math.abs(a) + Math.abs(b))*.05 - (V > 3 ? .06 : 0) - Math.max(0, o.cd - 1.2)*.03; }
          if (!best || v > best.v) best = { v, pr, dx: Math.cos(ok.t), dz: Math.sin(ok.t), V, a, b, el: .07, call: o.k, n: o.n, type: bank ? "bank" : "pot" }; } } }
    // nothing worth it: play safe, or at least hit the right ball
    if (!best || best.pr < S.safe) { let sb = null; const T = lv === 2 ? 46 : lv === 1 ? 26 : 12; for (let i = 0; i < T; i++) { const o = leg[Math.floor(rnd()*leg.length)]; let x = o.x, z = o.z; if (rnd() < .45) { const r = Math.floor(rnd()*4); if (r === 0) z = 2*(W - R) - z; else if (r === 1) z = -2*(W - R) - z; else if (r === 2) x = 2*(L - R) - x; else x = -2*(L - R) - x; } const d = H(x - c.x, z - c.z), t = Math.atan2(z - c.z, x - c.x) + (rnd() - .5)*2*Math.asin(Math.min(1, D2*.95/Math.max(D2, d))), V = .7 + rnd()*2.1, b = (rnd() - .5)*.6, s = sim(Math.cos(t), Math.sin(t), V, 0, b, .07); yield; const j = judge({ ...G2, B: s.B }, s.ev, who, null); if (j.win !== null && j.win !== who) continue; const v = (j.foul ? -1.2 : 0) + (j.keep ? .3 : 0) - (j.foul ? 0 : leave({ ...G, B: s.B }, s.B, 1 - who, .006)); if (!sb || v > sb.v) sb = { v, pr: 0, dx: Math.cos(t), dz: Math.sin(t), V, a: 0, b, el: .07, call: null, type: "safe" }; }
      if (sb && (!best || (sb.v > -.45 && best.v < .55 + sb.v*.5))) best = sb; }
    if (!best) { const o = leg[0], d = H(o.x - c.x, o.z - c.z) || 1; best = { dx: (o.x - c.x)/d, dz: (o.z - c.z)/d, V: 2.4, a: 0, b: 0, el: .07, call: null, type: "hit" }; }
    // his hand is only as steady as his level
    const n = () => { let u = 0; for (let i = 0; i < 6; i++) u += rnd(); return (u - 3)*1.414; }, t = Math.atan2(best.dz, best.dx) + n()*S.sg*.8; best.dx = Math.cos(t); best.dz = Math.sin(t); best.V = Math.max(.35, best.V*(1 + n()*S.sv)); best.a += n()*S.sg*4; best.b += n()*S.sg*4; return best; }
  // one-cushion banks: aim at the pocket's mirror image
  function banks(G, c, leg){ const out = []; for (const o of leg) for (let k = 0; k < 6; k++) { const h = P.holes[k], [mx, mz] = mouth(h); for (const [ax, s] of [["z", 1], ["z", -1], ["x", 1], ["x", -1]]) { const lim = ax === "z" ? s*(W - R) : s*(L - R); if (ax === "z" ? Math.sign(mz) === s : Math.sign(mx) === s) continue; const ix = ax === "x" ? 2*lim - mx : mx, iz = ax === "z" ? 2*lim - mz : mz, dx = ix - o.x, dz = iz - o.z, d = H(dx, dz), u = ax === "z" ? (lim - o.z)/dz : (lim - o.x)/dx; if (!(u > .05 && u < .95)) continue; const bx = o.x + dx*u, bz = o.z + dz*u; if (Math.abs(bx) > L - .1 && ax === "z" || Math.abs(bz) > W - .1 && ax === "x" || (ax === "z" && Math.abs(bx) < .12)) continue; if (!clear(G.B, o.x, o.z, bx, bz, [0, o.n]) || !clear(G.B, bx, bz, mx, mz, [0, o.n])) continue; const ux = dx/d, uz = dz/d, gx = o.x - ux*D2, gz = o.z - uz*D2, cd = H(gx - c.x, gz - c.z), cut = ((gx - c.x)*ux + (gz - c.z)*uz)/(cd || 1); if (cut < .45 || cd < .01 || !clear(G.B, c.x, c.z, gx, gz, [0, o.n])) continue; const half = (h.c ? P.CM : P.SM)*.85 - R*.86; out.push({ n: o.n, k, dx: (gx - c.x)/cd, dz: (gz - c.z)/cd, cd, d, cut, tol: half/d*D2*cut/Math.max(.05, cd)*.8 }); } } return out.sort((a, b) => b.tol - a.tol); }
  // ball in hand: the spot with the best next shot
  function place(G, who, lv, rnd, kitchen){ let b = null; for (let i = 0; i < 260; i++) { const x = kitchen ? -L + R*2 + rnd()*(L/2 - R*3) : (rnd()*2 - 1)*(L - R*2), z = (rnd()*2 - 1)*(W - R*2); if (G.B.some(q => q.on && q.n && H(q.x - x, q.z - z) < D2*1.05)) continue; const o = options(G.B, { x, z }, legal(G, who))[0], v = o ? Math.min(o.tol, .03)*30 - Math.abs(o.cd - .45)*.4 + (o.cut < .985 ? .1 : 0) : -1; if (!b || v > b.v) b = { x, z, v }; } return b || { x: -L/2, z: 0 }; }
  return { kind, legal, options, banks, clear, judge, think, place, leave, pot, LV };
})();
