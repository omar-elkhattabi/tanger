// The ball. Nothing here knows about players: gravity, air, spin, grip on the ground, the fence, the posts, the net.
export const HL = 14, HW = 8, GW = 1.6, GH = 2.05, GD = 1.05, R = .11, G = 9.81;
export const hyp = Math.hypot, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a)*k;
export const wrap = a => { while (a > Math.PI) a -= 2*Math.PI; while (a < -Math.PI) a += 2*Math.PI; return a; };
const DRAG = .0125, LIFT = .0052, MU = .62, ROLL0 = .60, ROLLV = .14;
// what the ground does to the touching point: it skids until the ball turns exactly as fast as it travels
function grip(b, J){ const sx = b.vx + b.wz*R, sz = b.vz - b.wx*R, s = hyp(sx, sz); if (s < 1e-4) return 0; const j = Math.min(s/2.5, J), jx = -sx/s*j, jz = -sz/s*j; b.vx += jx; b.vz += jz; b.wx -= 1.5*jz/R; b.wz += 1.5*jx/R; return s; }
export const rolling = b => { b.wx = b.vz/R; b.wz = -b.vx/R; b.wy = 0; };
/* one small step. hit(kind, speed) is told what it struck */
export function fly(b, dt, hit){
  const v = hyp(b.vx, b.vy, b.vz), up = b.y > R + .004 || b.vy > .05;
  if (up) { const d = DRAG*v, ax = LIFT*(b.wy*b.vz - b.wz*b.vy), ay = LIFT*(b.wz*b.vx - b.wx*b.vz), az = LIFT*(b.wx*b.vy - b.wy*b.vx); b.vx += (ax - d*b.vx)*dt; b.vy += (ay - d*b.vy - G)*dt; b.vz += (az - d*b.vz)*dt; b.wy *= 1 - .25*dt; }
  else { b.y = R; b.vy = 0; const s = grip(b, MU*G*dt), h = hyp(b.vx, b.vz); if (h > 1e-5) { const n = Math.max(0, h - (ROLL0 + ROLLV*h)*dt)/h; b.vx *= n; b.vz *= n; if (s < .05) { b.wx = b.vz/R; b.wz = -b.vx/R; } } b.wy *= 1 - 2*dt; }
  const x0 = b.x; b.x += b.vx*dt; b.y += b.vy*dt; b.z += b.vz*dt;
  if (b.y < R) { b.y = R; const n = -b.vy; if (n > .01) { grip(b, MU*n*1.5); if (n > .75) { b.vy = n*(.60 - .008*Math.min(n, 12)); hit?.('bounce', n); } else b.vy = 0; } }
  if (b.ghost) return; const ax = Math.abs(b.x), sx = b.x < 0 ? -1 : 1;
  // the frame of the goal
  if (ax > HL - .3 && ax < HL + .3) { const dx = b.x - sx*HL;
    for (const pz of [-GW - .05, GW + .05]) { const dz = b.z - pz, d = hyp(dx, dz); if (d < R + .05 && b.y < GH + .1) { const nx = dx/(d || 1), nz = dz/(d || 1), vn = b.vx*nx + b.vz*nz; b.x = sx*HL + nx*(R + .051); b.z = pz + nz*(R + .051); if (vn < 0) { b.vx -= 1.68*vn*nx; b.vz -= 1.68*vn*nz; hit?.('post', -vn); } } }
    if (Math.abs(b.z) < GW + .05) { const dy = b.y - GH - .05, d = hyp(dx, dy); if (d < R + .05) { const nx = dx/(d || 1), ny = dy/(d || 1), vn = b.vx*nx + b.vy*ny; b.x = sx*HL + nx*(R + .051); b.y = GH + .05 + ny*(R + .051); if (vn < 0) { b.vx -= 1.68*vn*nx; b.vy -= 1.68*vn*ny; hit?.('post', -vn); } } } }
  const mouth = Math.abs(b.z) < GW && b.y < GH;
  if (ax > HL + R*.5 && b.net) { // in the net: cord, not wall
    const soft = (n, o) => { hit?.('net', Math.abs(n)); b.vx *= .72; b.vy *= .8; b.vz *= .72; };
    if (ax > HL + GD - R) { b.x = sx*(HL + GD - R); soft(b.vx); b.vx *= -.14; } if (Math.abs(b.z) > GW - R) { b.z = Math.sign(b.z)*(GW - R); soft(b.vz); b.vz *= -.16; } if (b.y > GH - R) { b.y = GH - R; soft(b.vy); b.vy = -Math.abs(b.vy)*.2; } if (ax < HL + R) { b.x = sx*(HL + R); b.vx = Math.abs(b.vx)*.2*sx; } }
  else if (ax > HL - R) { if (mouth) { if (ax > HL + R) b.net = sx; } else if (ax > HL + R*.6 && Math.abs(x0) > HL - R && b.y > GH) { b.x = sx*(HL - R); fence(b, 'x', sx, hit); } else { b.x = sx*(HL - R); if (b.vx*sx > 0) fence(b, 'x', sx, hit); } }
  if (Math.abs(b.z) > HW - R) { const s = b.z < 0 ? -1 : 1; b.z = s*(HW - R); if (b.vz*s > 0) fence(b, 'z', s, hit); }
}
// a steel kick-board to knee height, chain link above it: the board gives the ball back, the link swallows half
function fence(b, k, s, hit){ const board = b.y < 1, e = board ? .66 : .42, n = Math.abs(b['v' + k]); b['v' + k] = -s*n*e; const o = k === 'x' ? 'vz' : 'vx'; b[o] *= board ? .93 : .8; b.vy *= board ? .95 : .7; b.wx *= .5; b.wz *= .5; b.wy *= .4; hit?.('wall', n, board); }
export const copy = b => ({ x:b.x, y:b.y, z:b.z, vx:b.vx, vy:b.vy, vz:b.vz, wx:b.wx, wy:b.wy, wz:b.wz, net:0 });
// where a loose ball will be, every twentieth of a second for two seconds
export function path(b){ const q = copy(b), P = [{ t:0, x:q.x, y:q.y, z:q.z }]; for (let i = 1; i <= 44; i++) { fly(q, .025); fly(q, .025); P.push({ t:i*.05, x:q.x, y:q.y, z:q.z }); } return P; }
// when and where it crosses a line across the pitch
export function cross(b, X, max = 1.6){ const q = { ...copy(b), ghost:b.ghost }, s = Math.sign(X - q.x); if (q.vx*s <= .5) return null; for (let t = 0; t < max; t += .0125) { const x = q.x, y = q.y, z = q.z; fly(q, .0125); if ((q.x - X)*s >= -1e-6) { const k = clamp((X - x)/(q.x - x || 1), 0, 1); return { t:t + .0125*k, y:lerp(y, q.y, k), z:lerp(z, q.z, k) }; } if (q.vx*s <= .3) return null; } return null; }
/* along the ground, rolling: closed form */
const C = ROLL0/ROLLV;
export const rollS = (v, t) => { const T = Math.min(t, Math.log((v + C)/C)/ROLLV); return (v + C)*(1 - Math.exp(-ROLLV*T))/ROLLV - C*T; };
export const rollV = (v, t) => Math.max(0, (v + C)*Math.exp(-ROLLV*t) - C);
export function rollT(v, s){ let a = 0, b = Math.log((v + C)/C)/ROLLV; if (rollS(v, b) < s) return 9; for (let i = 0; i < 14; i++) { const m = (a + b)/2; rollS(v, m) < s ? a = m : b = m; } return b; }
// the pace a rolling ball needs to be s metres away after t seconds
export function need(s, t){ let a = 0, b = 24; for (let i = 0; i < 14; i++) { const m = (a + b)/2; rollS(m, t) < s ? a = m : b = m; } return b; }
/* a strike at a point on the goal line: turned and lifted until the flight really goes there */
export function strike(b, X, Y, Z, v, spin, side){ const q = { ...copy(b), ghost:1 }; let a = Math.atan2(X - b.x, Z - b.z), e = clamp((Y - b.y)/Math.abs(X - b.x) + .02, 0, .5); const set = () => { const c = Math.cos(e), dx = Math.sin(a), dz = Math.cos(a); q.x = b.x; q.y = Math.max(b.y, R + .006); q.z = b.z; q.vx = dx*v*c; q.vz = dz*v*c; q.vy = v*Math.sin(e); q.wx = dz*spin; q.wz = -dx*spin; q.wy = side; q.net = 0; };
  for (let i = 0; i < 6; i++) { set(); const r = { ...q }, c = cross(r, X); if (!c) { e = Math.min(.7, e + .06); continue; } const D = hyp(X - b.x, Z - b.z), dz = Z - c.z; a += (X > b.x ? -1 : 1)*dz/D*-Math.abs(Math.sin(a))*-1*.95; e = clamp(e + (Y - c.y)/D*.9, 0, .75); } set(); q.ghost = 0; return q; }
