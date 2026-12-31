// Players: one athletic body, swappable heads, recorded movement, and IK so feet and hands reach real targets.
import * as T from "./three.module.js";

import { TEAMS, PEOPLE as PP, MOVES, TONE } from "./data.js";

const NJ = 22, PAR = PP.parent, J = PP.J;

export const JI = {
 pelvis: 0,
 spine: 1,
 spine1: 2,
 chest: 3,
 neck: 4,
 head: 5,
 lclav: 6,
 larm: 7,
 lfore: 8,
 lhand: 9,
 rclav: 10,
 rarm: 11,
 rfore: 12,
 rhand: 13,
 lthigh: 14,
 lcalf: 15,
 lfoot: 16,
 ltoe: 17,
 rthigh: 18,
 rcalf: 19,
 rfoot: 20,
 rtoe: 21
};

const OFF = J.map((p, i) => i ? [ p[0] - J[PAR[i]][0], p[1] - J[PAR[i]][1], p[2] - J[PAR[i]][2] ] : [ 0, 0, 0 ]);

export const A = {
 geo: {},
 img: {},
 clip: {}
};

const imgs = {};

export async function bytes(u) {
 const s = atob(await fetch(u).then(r => {
  if (!r.ok) throw new Error("missing " + u);
  return r.text();
 })), b = new Uint8Array(s.length);
 for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
 return b.buffer;
}

export function img(u) {
 return imgs[u] || (imgs[u] = new Promise((r, x) => {
  const i = new Image;
  i.onload = () => r(i);
  i.onerror = () => x(new Error("missing " + u));
  i.src = u;
 }));
}

export async function loadPeople() {
 const [pb, mb] = await Promise.all([ "a/people.txt", "a/moves.txt" ].map(bytes));
 A.pb = pb;
 for (const c of MOVES) A.clip[c.name] = {
  ...c,
  root: new Float32Array(mb, c.r, c.n * 3),
  q: new Int16Array(mb, c.q, c.n * NJ * 4)
 };
 const L = {
  skin: "a/skin.webp",
  boots: "a/boots.webp",
  fold: "a/fold.webp",
  norm: "a/body_n.webp",
  rough: "a/rough.webp",
  ao: "a/ao.webp"
 };
 await Promise.all(Object.entries(L).map(async ([k, u]) => A.img[k] = await img(u)));
 A.norm = tex(A.img.norm, 0);
 A.rough = tex(A.img.rough, 0);
}

export function tex(im, srgb = 1, an = 4) {
 const t = new T.Texture(im);
 t.flipY = false;
 t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
 t.anisotropy = an;
 t.needsUpdate = true;
 return t;
}

// the open edge of the neck runs on down inside the shirt and holds on to the chest, so a bent neck never shows a gap
function neck(g) {
 const p = g.attributes.position, I = g.index.array, key = i => `${Math.round(p.getX(i) * 4e3)},${Math.round(p.getY(i) * 4e3)},${Math.round(p.getZ(i) * 4e3)}`, E = new Map, n = p.count;
 for (let t = 0; t < I.length; t += 3) for (let k = 0; k < 3; k++) {
  const a = I[t + k], b = I[t + (k + 1) % 3], u = key(a), v = key(b), q = u < v ? u + "|" + v : v + "|" + u;
  E.has(q) ? E.set(q, null) : E.set(q, [ a, b ]);
 }
 const L = [ ...E.values() ].filter(e => e && p.getY(e[0]) < 1.605 && p.getY(e[1]) < 1.605), V = new Map;
 for (const e of L) for (const i of e) V.has(i) || V.set(i, n + V.size);
 if (!L.length) return;
 const m = V.size;
 for (const k of [ "position", "normal", "uv", "skinIndex", "skinWeight" ]) {
  const o = g.attributes[k], z = o.itemSize, A2 = new o.array.constructor((n + m) * z);
  A2.set(o.array);
  for (const [i, j] of V) for (let c = 0; c < z; c++) A2[j * z + c] = o.array[i * z + c];
  g.setAttribute(k, new T.BufferAttribute(A2, z, o.normalized));
 }
 const P2 = g.attributes.position, si = g.attributes.skinIndex.array, sw = g.attributes.skinWeight.array;
 for (const j of V.values()) {
  P2.setXYZ(j, P2.getX(j) * .94, Math.min(P2.getY(j) - .05, 1.485), (P2.getZ(j) + .005) * .94 - .005);
  si.set([ 3, 0, 0, 0 ], j * 4);
  sw.set([ 255, 0, 0, 0 ], j * 4);
 }
 const F = [];
 for (const [a, b] of L) F.push(b, a, V.get(a), b, V.get(a), V.get(b));
 const J = new Uint16Array(I.length + F.length);
 J.set(I);
 J.set(F, I.length);
 g.setIndex(new T.BufferAttribute(J, 1));
}

const ss = (a, b, x) => {
 x = Math.max(0, Math.min(1, (x - a) / (b - a)));
 return x * x * (3 - 2 * x);
};

// a footballer's neck is short and thick; and hair sits on a skull, it is not a helmet
export const DROP = .024;
const PUFF = { 1: .034, 5: .030, 3: .017, 6: .020, 4: .015, 16: .017, 9: .012, 7: .006, 11: .006, 12: .008, 13: .006 };

function head(g, k) {
 const p = g.attributes.position, uv = g.attributes.uv, puff = PUFF[k] ?? .011;
 for (let i = 0; i < p.count; i++) {
  let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
  const up = ss(1.55, 1.605, y), nk = 1 + .13 * (1 - up), z0 = .008;
  // lids at rest: a calm look, not a stare
  if (z > .075 && !(uv.getY(i) > .83 && uv.getX(i) > .17 && uv.getX(i) < .37)) { const e = Math.exp(-(((Math.abs(x) - .0325) / .017) ** 4)); y += e * (-.0030 * Math.exp(-(((y - 1.7085) / .0042) ** 2)) + .0009 * Math.exp(-(((y - 1.6945) / .003) ** 2))); }
  // skull: half width .074, .101 above and .094 behind its middle
  const dx = x, dy = y - 1.71, dz = z - .012, e = Math.hypot(dx / .074, dy / .1, dz / (dz > 0 ? .115 : .094)), l = Math.hypot(dx, dy, dz);
  const m = Math.max(ss(1.735, 1.775, y), ss(.0, -.03, z) * ss(1.60, 1.66, y));
  if (m > 0 && e > .5) {
   const lim = l / e + puff, q = l > lim ? lim + (l - lim) * .22 : l, t = 1 + (q / l - 1) * m;
   x = dx * t;
   y = 1.71 + dy * t;
   z = .012 + dz * t;
  }
  p.setXYZ(i, x * nk * (1 + .04 * up), y - DROP * ss(1.5, 1.6, y) + (y - 1.6) * .04 * up, z0 + (z - z0) * nk * (1 + .04 * up));
 }
}

// muscle on the mannequin: every limb is filled out round its own bone, and the shoulders run up into the neck
const MUSCLE = { 2: 1.03, 3: 1.055, 6: 1.03, 7: 1.08, 8: 1.12, 10: 1.03, 11: 1.08, 12: 1.12, 14: 1.05, 15: 1.12, 18: 1.05, 19: 1.12 }, NEXT = { 2: 3, 3: 4, 6: 7, 7: 8, 8: 9, 10: 11, 11: 12, 12: 13, 14: 15, 15: 16, 18: 19, 19: 20 };

function athlete(g) {
 const p = g.attributes.position, si = g.attributes.skinIndex.array, sw = g.attributes.skinWeight.array, J = PP.J;
 for (let i = 0; i < p.count; i++) {
  const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
  let X = x, Y = y, Z = z;
  for (let c = 0; c < 4; c++) {
   const b = si[i * 4 + c], w = sw[i * 4 + c] / 255, k = MUSCLE[b];
   if (!k || !w) continue;
   const a = J[b], n = J[NEXT[b]], d = [ n[0] - a[0], n[1] - a[1], n[2] - a[2] ], l = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], t = Math.max(0, Math.min(1, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / l)), e = b === 8 || b === 12 || b === 15 || b === 19 ? Math.sin(Math.PI * Math.min(1, .25 + t)) : 1, q = (k - 1) * w * e;
   X += (x - a[0] - d[0] * t) * q;
   Y += (y - a[1] - d[1] * t) * q * (b < 4 ? 0 : 1);
   Z += (z - a[2] - d[2] * t) * q;
  }
  const r = Math.abs(x), t = ss(1.42, 1.48, y) * ss(.065, .1, r) * (1 - ss(.13, .2, r));
  p.setXYZ(i, X, Y + .02 * t, Z);
 }
}

// cloth hangs: the shirt stands off the waist, sleeves and shorts open towards the hem
function loose(g) {
 const p = g.attributes.position, uv = g.attributes.uv, J = PP.J;
 for (let i = 0; i < p.count; i++) {
  let x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = uv.getX(i), v = uv.getY(i), s = u > .5 ? 1 : 0, a = s ? 1 - u : u;
  if (a > .27 && v > .07 && v < .84 && Math.abs(x) < .24 && y > .86 && (a > .35 || v > .3)) {
   const t = ss(1.32, 1.0, y), th = Math.atan2(x, z), k = 1 + t * (.055 + .022 * Math.sin(th * 5 + y * 9) + .014 * Math.sin(th * 9 - y * 14));
   x *= k;
   z = z * k + (z < 0 ? -.006 : .004) * t;
   // a match shirt hangs over the hips, outside the shorts
   const h = ss(1.2, 1.0, y), e = Math.hypot(x / .194, (z - (z > 0 ? 0 : -.012)) / (z > 0 ? .184 : .166));
   if (h > 0) { const q = e < 1 && e > .3 ? 1 + (1 / e - 1) * ss(1.06, .99, y) : 1; x *= q; z *= q; y -= .085 * h; }
  } else if (a > .22 && a < .46 && v > .29 && v < .65 && y > 1.1) {
   const b = x > 0 ? 7 : 11, A0 = J[b], n = J[b + 1], d = [ n[0] - A0[0], n[1] - A0[1], n[2] - A0[2] ], l = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], t = ((x - A0[0]) * d[0] + (y - A0[1]) * d[1] + (z - A0[2]) * d[2]) / l, c = [ A0[0] + d[0] * t, A0[1] + d[1] * t, A0[2] + d[2] * t ], q = ss(.25, .7, t), R = [ x - c[0], y - c[1], z - c[2] ], w = Math.atan2(R[2], R[1]), k = 1 + q * (.035 + .02 * Math.sin(w * 4 + t * 7));
   x = c[0] + R[0] * k;
   y = c[1] + R[1] * k;
   z = c[2] + R[2] * k;
  } else if (v < .31 && a < .355 && y >= .95 || v < .31 && a < .355 && y > .87) {
   const t = .11 * ss(.87, .92, y);
   x *= 1 - t;
   z *= 1 - t * 1.25;
  } else if (v < .31 && a < .355 && y < .95) {
   const b = x > 0 ? 14 : 18, A0 = J[b], n = J[b + 1], t = (A0[1] - y) / (A0[1] - n[1]), cx = A0[0] + (n[0] - A0[0]) * t, cz = A0[2] + (n[2] - A0[2]) * t, q = ss(.1, .75, t), w = Math.atan2(x - cx, z - cz), k = 1 + q * (.10 + .035 * Math.sin(w * 5 + y * 11)), out = (x - cx) * Math.sign(x) > 0 ? 1 : .35;
   x = cx + (x - cx) * (1 + (k - 1) * out);
   z = cz + (z - cz) * k;
   z > .06 && (z -= .020 * ss(.085, .03, Math.abs(x)) * ss(.70, .78, y) * ss(.93, .86, y));
  }
  p.setXYZ(i, x, y, z);
 }
}

/* ---------- hair that has an edge: a few hundred small locks laid along the scalp ---------- */
let LOCK = null;

function lockTex() {
 if (LOCK) return LOCK;
 const c = document.createElement("canvas");
 c.width = 1024;
 c.height = 256;
 const g = c.getContext("2d");
 let q = 7;
 const R = () => (q = q * 16807 % 2147483647) / 2147483647;
 g.lineCap = "round";
 for (let t = 0; t < 8; t++) for (let i = 0; i < 46; i++) {
  const curl = t > 3, x0 = t * 128 + 14 + R() * 100, l = 256 * (.5 + .49 * R()), b = (R() - .5) * 40, v = 80 + R() * 150 | 0, ph = R() * 6, am = curl ? 7 + R() * 8 : 0;
  g.strokeStyle = `rgb(${v},${v},${v})`;
  let px = x0, py = 0;
  for (let k = 1; k <= 28; k++) {
   const f = k / 28, x = Math.max(t * 128 + 4, Math.min(t * 128 + 124, x0 + b * f * f + Math.sin(ph + f * 13) * am * Math.min(1, f * 4))), y = l * f;
   g.lineWidth = (curl ? 2.6 : 2.7) * (1 - f * .7);
   g.beginPath();
   g.moveTo(px, py);
   g.lineTo(x, y);
   g.stroke();
   px = x;
   py = y;
  }
 }
 LOCK = new T.CanvasTexture(c);
 LOCK.flipY = false;
 LOCK.anisotropy = 4;
 return LOCK;
}

// n locks, length on top, length at the sides, how far they stand off, curly
const CUT = { 0: [ 390, 0.0291, 0.0123, .42 ], 1: [ 315, 0.0269, 0.0224, .8, 1 ], 2: [ 420, 0.0269, 0.0134, .5 ], 3: [ 390, 0.0381, 0.0336, .16 ], 4: [ 390, 0.0403, 0.0291, .2 ], 5: [ 465, 0.0235, 0.0190, .95, 1 ], 6: [ 390, 0.0426, 0.0403, .2 ], 7: [ 372, .0080, .0050, .20 ], 8: [ 405, 0.0291, 0.0101, .45 ], 9: [ 420, 0.0336, 0.0269, .3 ], 10: [ 390, 0.0235, 0.0112, .5 ], 11: [ 336, .0070, .0050, .30, 1 ], 12: [ 300, 0.0146, 0.0090, .5 ], 13: [ 150, 0.0112, 0.0112, .3 ], 14: [ 420, 0.0291, 0.0134, .5 ], 15: [ 405, 0.0269, 0.0134, .45 ], 16: [ 405, 0.0403, 0.0358, .18 ] };

function locks(k, im, cut) {
 const name = "L" + k + (cut ? cut.join() : "");
 if (A.geo[name]) return A.geo[name];
 const c = document.createElement("canvas");
 c.width = c.height = 256;
 const cx = c.getContext("2d", { willReadFrequently: true });
 cx.drawImage(im, 0, 0, 256, 256);
 const D = cx.getImageData(0, 0, 256, 256).data, G = geo("h" + k), P = G.attributes.position, N = G.attributes.normal, U = G.attributes.uv, I = G.index.array, skin = .3 * REF[k][0] + .59 * REF[k][1] + .11 * REF[k][2];
 let q = 11 + k * 97;
 const R = () => (q = q * 16807 % 2147483647) / 2147483647, [n, top, side, off, curl] = cut || CUT[k], tri = [];
 let sum = 0;
 for (let t = 0; t < I.length; t += 3) {
  const [a, b, d] = [ I[t], I[t + 1], I[t + 2] ], y = (P.getY(a) + P.getY(b) + P.getY(d)) / 3 + DROP, z = (P.getZ(a) + P.getZ(b) + P.getZ(d)) / 3, x = Math.abs(P.getX(a) + P.getX(b) + P.getX(d)) / 3, u = (U.getX(a) + U.getX(b) + U.getX(d)) / 3, v = (U.getY(a) + U.getY(b) + U.getY(d)) / 3;
  if (v > .56 || y < 1.625 || z > .055 && y < 1.772 || z > .03 && y < 1.735 || x > .062 && z > -.035 && z < .04 && y < 1.728) continue;
  const o = ((v * 256 | 0) * 256 + (u * 256 | 0)) * 4, L = .3 * D[o] + .59 * D[o + 1] + .11 * D[o + 2];
  if (k === 14 ? x > .066 && y < 1.735 && z > -.03 || y < 1.65 || z > .075 && y < 1.77 : L > skin * .66) continue;
  const e = new T.Vector3(P.getX(b) - P.getX(a), P.getY(b) - P.getY(a), P.getZ(b) - P.getZ(a)).cross(new T.Vector3(P.getX(d) - P.getX(a), P.getY(d) - P.getY(a), P.getZ(d) - P.getZ(a))).length() / 2;
  sum += e * (z > .03 || y > 1.79 ? 1.5 : 1);
  tri.push([ sum, a, b, d ]);
 }
 const pos = [], nor = [], uv = [], sh = [], ix = [];
 if (tri.length) for (let i = 0; i < n; i++) {
  const s = R() * sum, t = tri.find(t => t[0] >= s) || tri[0];
  let u = R(), v = R();
  u + v > 1 && (u = 1 - u, v = 1 - v);
  const V = (B, m) => new T.Vector3(...[ 0, 1, 2 ].map(j => { const h = (m) => B.getComponent(m, j); return h(t[1]) * (1 - u - v) + h(t[2]) * u + h(t[3]) * v; })), o = V(P), nn = V(N).normalize();
  const hy = o.y + DROP, up = ss(1.745, 1.80, hy), front = ss(-.02, .05, o.z), L = (side + (top - side) * up) * (.7 + .6 * R());
  // away from the crown; on top the hair is brushed forward and a little across
  const f = curl ? new T.Vector3(R() - .5, R() - .5, R() - .5) : new T.Vector3(o.x * (1 - up * .6) * 6 + up * .35 * (k % 2 ? 1 : -1), -1 + up * .6, (-.35 * (1 - front) + front * .7) * (1 - up) * .4 + up * (o.z > -.045 ? 1 : -.8));
  f.x += (R() - .5) * .7;
  f.z += (R() - .5) * .7;
  f.y += (R() - .5) * .4;
  f.addScaledVector(nn, -f.dot(nn)).normalize();
  const w = new T.Vector3().crossVectors(nn, f).normalize().multiplyScalar((curl ? .0075 : .0068) * (.85 + .5 * R()) * Math.min(1, .4 + L * 24)), c0 = (curl ? 4 : 0) + (R() * 4 | 0), g0 = .72 + .22 * R(), lift = off * (.6 + .8 * R()), z = pos.length / 3;
  for (let j = 0; j < 3; j++) {
   const h = j / 2, m = o.clone().addScaledVector(f, L * h).addScaledVector(nn, .0012 + L * lift * h * (1.25 - .45 * h));
   for (const e of [ -1, 1 ]) {
    const a = m.clone().addScaledVector(w, e * (1 - .25 * h));
    pos.push(a.x, a.y, a.z);
    const nz = nn.clone().addScaledVector(f, .25 * h).normalize();
    nor.push(nz.x, nz.y, nz.z);
    uv.push((c0 + (e + 1) / 2) / 8, h * .98 + .005);
    sh.push(g0 * (.62 + .5 * h));
   }
  }
  ix.push(z, z + 1, z + 2, z + 1, z + 3, z + 2, z + 2, z + 3, z + 4, z + 3, z + 5, z + 4);
 }
 const g = new T.BufferGeometry, m = pos.length / 3, si = new Uint8Array(m * 4), sw = new Uint8Array(m * 4);
 for (let i = 0; i < m; i++) si[i * 4] = 5, sw[i * 4] = 255;
 g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
 g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
 g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
 g.setAttribute("lk", new T.Float32BufferAttribute(sh, 1));
 g.setAttribute("skinIndex", new T.BufferAttribute(si, 4));
 g.setAttribute("skinWeight", new T.BufferAttribute(sw, 4, true));
 g.setIndex(ix);
 return A.geo[name] = g;
}

// every triangle becomes four and bends to the surface it stands for, so no shoulder or skull shows its corners
function round(g) {
 const at = [ "position", "normal", "uv", "skinIndex", "skinWeight" ].map(k => g.attributes[k]), I = g.index.array, n = at[0].count, P = at[0], N = at[1], key = i => `${Math.round(P.getX(i) * 2e4)},${Math.round(P.getY(i) * 2e4)},${Math.round(P.getZ(i) * 2e4)}`, W = new Map, id = new Int32Array(n);
 const wn = [];
 for (let i = 0; i < n; i++) {
  const k = key(i);
  let j = W.get(k);
  if (j === undefined) W.set(k, j = wn.length), wn.push([ 0, 0, 0 ]);
  id[i] = j;
  wn[j][0] += N.getX(i);
  wn[j][1] += N.getY(i);
  wn[j][2] += N.getZ(i);
 }
 for (const v of wn) { const l = Math.hypot(...v) || 1; v[0] /= l; v[1] /= l; v[2] /= l; }
 const pos = [], nor = [], uv = [], si = [], sw = [], E = new Map, F = [], mid = (a, b) => {
  const k = a < b ? a * 65536 + b : b * 65536 + a;
  let m = E.get(k);
  if (m !== undefined) return m;
  m = n + pos.length / 3;
  E.set(k, m);
  const A1 = [ P.getX(a), P.getY(a), P.getZ(a) ], B1 = [ P.getX(b), P.getY(b), P.getZ(b) ], na = wn[id[a]], nb = wn[id[b]], d = [ 0, 1, 2 ].map(i => B1[i] - A1[i]), da = d[0] * na[0] + d[1] * na[1] + d[2] * na[2], db = -(d[0] * nb[0] + d[1] * nb[1] + d[2] * nb[2]), same = na[0] * nb[0] + na[1] * nb[1] + na[2] * nb[2] > .35 ? .125 : 0;
  // cubic through both ends, square to both normals
  for (let i = 0; i < 3; i++) pos.push((A1[i] + B1[i]) / 2 - (da * na[i] + db * nb[i]) * same);
  const q = [ N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b) ], l = Math.hypot(...q) || 1;
  nor.push(...q.map(v => Math.round(v / l * 127)));
  uv.push((at[2].getX(a) + at[2].getX(b)) / 2, (at[2].getY(a) + at[2].getY(b)) / 2);
  const w = {};
  for (const v of [ a, b ]) for (let c = 0; c < 4; c++) { const x = at[4].array[v * 4 + c]; x && (w[at[3].array[v * 4 + c]] = (w[at[3].array[v * 4 + c]] || 0) + x / 2); }
  const t = Object.entries(w).sort((x, y) => y[1] - x[1]).slice(0, 4), S = t.reduce((x, y) => x + y[1], 0), u = t.map(x => Math.round(x[1] / S * 255));
  u[0] += 255 - u.reduce((x, y) => x + y, 0);
  for (let c = 0; c < 4; c++) si.push(+(t[c]?.[0] ?? 0)), sw.push(u[c] ?? 0);
  return m;
 };
 for (let t = 0; t < I.length; t += 3) {
  const [ a, b, c ] = [ I[t], I[t + 1], I[t + 2] ], x = mid(a, b), y = mid(b, c), z = mid(c, a);
  F.push(a, x, z, x, b, y, z, y, c, x, y, z);
 }
 const o = new T.BufferGeometry;
 [ pos, nor, uv, si, sw ].forEach((v, i) => { const s = at[i], A2 = new s.array.constructor(s.array.length + v.length); A2.set(s.array); A2.set(v, s.array.length); o.setAttribute([ "position", "normal", "uv", "skinIndex", "skinWeight" ][i], new T.BufferAttribute(A2, s.itemSize, s.normalized)); });
 o.setIndex(new T.BufferAttribute(n + pos.length / 3 > 65535 ? new Uint32Array(F) : new Uint16Array(F), 1));
 return o;
}

function grown(k, m) {
 const name = `h${k}o${m}`;
 if (A.geo[name]) return A.geo[name];
 const g = geo(`h${k}o`).clone(), p = g.attributes.position;
 for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = 1 + (m - 1) * ss(1.60, 1.70, y); p.setXYZ(i, p.getX(i) * t, 1.70 + (y - 1.70) * t, p.getZ(i) < .05 ? p.getZ(i) * t : p.getZ(i)); }
 return A.geo[name] = g;
}

function pack(name, pos, nor, uv, sh, ix) {
 const g = new T.BufferGeometry, m = pos.length / 3, si = new Uint8Array(m * 4), sw = new Uint8Array(m * 4);
 for (let i = 0; i < m; i++) si[i * 4] = 5, sw[i * 4] = 255;
 g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
 g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
 g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
 g.setAttribute("lk", new T.Float32BufferAttribute(sh, 1));
 g.setAttribute("skinIndex", new T.BufferAttribute(si, 4));
 g.setAttribute("skinWeight", new T.BufferAttribute(sw, 4, true));
 g.setIndex(ix);
 return A.geo[name] = g;
}

// how far each head really reaches in every direction, so hair and bands sit on it and not in it
const HC = [ 0, 1.665, -.004 ], RA = 48, RE = 30;

function skull(k) {
 if (A.sk?.[k]) return A.sk[k];
 const m = new Float32Array(RA * RE), P = geo("h" + k).attributes.position;
 const at = (x, y, z) => [ (Math.atan2(x, z) / Math.PI / 2 + 1) % 1 * RA, (Math.atan2(y, Math.hypot(x, z)) / Math.PI + .5) * (RE - 1) ];
 for (let i = 0; i < P.count; i++) {
  const x = P.getX(i), y = P.getY(i) - HC[1], z = P.getZ(i) - HC[2], l = Math.hypot(x, y, z), [ u, v ] = at(x, y, z);
  // the ears do not count
  if (Math.abs(x) > .0835 && y < .06 && y > -.05) continue;
  for (const a of [ Math.floor(u), Math.floor(u) + 1 ]) { const j = Math.round(v) * RA + a % RA; m[j] = Math.max(m[j], l); }
 }
 for (let n = 0; n < 12; n++) for (let j = 0; j < RE; j++) for (let i = 0; i < RA; i++) if (!m[j * RA + i]) {
  let t = 0, c = 0;
  for (const [ a, b ] of [ [ 1, 0 ], [ -1, 0 ], [ 0, 1 ], [ 0, -1 ] ]) { const v = m[Math.max(0, Math.min(RE - 1, j + b)) * RA + (i + a + RA) % RA]; if (v) t += v, c++; }
  if (c) m[j * RA + i] = t / c;
 }
 const R = (x, y, z) => {
  const [ u, v ] = at(x, y, z), i = Math.floor(u), j = Math.min(RE - 2, Math.floor(v)), a = u - i, b = v - j, g = (p, q) => m[q * RA + p % RA];
  return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b;
 };
 return (A.sk ||= {})[k] = R;
}

// hair that falls: each lock runs over the skull, then hangs down past the ears and rests on the neck
function falls(k0, L) {
 const [ len, curl, back ] = L.long || [ 0, 0, 1 ], tail = L.tail || 0, name = "F" + [ k0, len, curl, back, tail ].join();
 if (A.geo[name]) return A.geo[name];
 let q = 4711;
 const R = () => (q = q * 16807 % 2147483647) / 2147483647, K = skull(k0), pos = [], nor = [], uv = [], sh = [], ix = [], V = T.Vector3, C = new V(...HC);
 // P: points measured from the middle of the head
 const lay = (P, w0, c0, g0, out) => {
  const z0 = pos.length / 3, n = P.length;
  for (let i = 0; i < n; i++) {
   const a = P[i], d = P[Math.min(n - 1, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize(), o = out ? a.clone().sub(out).normalize() : new V(a.x, Math.max(0, a.y) * .9, a.z).normalize(), s = new V().crossVectors(o, d).normalize(), w = w0 * (1 - .4 * i / (n - 1));
   for (const e of [ -1, 1 ]) {
    pos.push(a.x + s.x * w * e, a.y + HC[1] + s.y * w * e, a.z + HC[2] + s.z * w * e);
    nor.push(o.x, o.y, o.z);
    uv.push((c0 + (e + 1) / 2) / 8, i / (n - 1) * .97 + .01);
    sh.push(g0 * (.60 + .32 * i / (n - 1)));
   }
   if (i) { const k = z0 + i * 2 - 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
 };
 // where a tail is tied
 const kd = new V(0, .42, -.9).normalize(), knot = kd.clone().multiplyScalar(K(kd.x, kd.y, kd.z) + .008);
 const N = tail ? 420 : 600;
 for (let i = 0, g = 0; i < N && g < 6000; g++) {
  const th = R() * Math.PI * 2, el = Math.asin(-.05 + 1.04 * R() > 1 ? .99 : -.05 + 1.04 * R() - .0), d = new V(Math.sin(th) * Math.cos(el), Math.sin(el), Math.cos(th) * Math.cos(el)), p = d.clone().multiplyScalar(K(d.x, d.y, d.z)), y = p.y + HC[1], ax = Math.abs(p.x);
  if (p.z > .055 && y < (back && !tail || k0 === 14 ? 1.752 : 1.762) || p.z > .02 && y < 1.722 || p.z > -.035 && y < 1.705) continue;
  i++;
  const P = [ p.clone() ], side = p.x < 0 ? -1 : 1, ph = R() * 6, off = .002 + .008 * R() * (tail ? .6 : 1) + (curl ? .016 * R() : 0), over = ss(1.69, 1.79, y), S = 10, total = tail ? .22 : (.03 + .115 * over) * (.85 + .3 * R()) + len * (.78 + .34 * R()), ds = total / S, v = new V;
  for (let k = 1; k <= S; k++) {
   const u = p.clone().normalize(), low = p.y < .005;
   if (tail) v.copy(knot).sub(p);
   else if (low) v.set(v.x * .3, -1, p.z > -.03 ? -.35 : v.z * .3);
   else if (back) v.set(side * .22 * ss(-.05, .0, p.z), -.35 - .5 * ss(.02, -.07, p.z), -1.1 * ss(-.10, -.02, p.z) - .05);
   else v.set(side * 1.1 * ss(.085, .05, Math.abs(p.x)) * ss(-.07, -.01, p.z), -.8, p.z > .02 ? -.55 : -.12);
   if (!low || tail) v.addScaledVector(u, -v.dot(u));
   v.normalize();
   p.addScaledVector(v, ds);
   const l = p.length(), lim = K(p.x / l, p.y / l, p.z / l) + off + (low ? .004 : 0);
   if (!low || l < lim) p.multiplyScalar(lim / l);
   if (low) {
    const Y = p.y + HC[1], nr = .070 + .06 * ss(1.585, 1.50, Y), h = Math.hypot(p.x, p.z);
    if (h < nr) { p.x *= nr / h; p.z *= nr / h; }
    if (p.z > .025) p.z = .025;
    if (p.z > -.02 && Math.abs(p.x) < .080) p.x = side * .080;
   }
   const c = curl ? .0125 * Math.min(1, k / 3) : .0013;
   P.push(p.clone().add(new V(Math.sin(ph + k * (curl ? 1.9 : .8)) * c, 0, Math.cos(ph + k * (curl ? 2.2 : .7)) * c)));
   if (tail && p.distanceTo(knot) < .016) break;
  }
  P.length > 2 && lay(P, curl ? .0115 : .0098, (curl ? 4 : 0) + (R() * 4 | 0), .74 + .26 * R());
 }
 if (tail) for (let i = 0; i < 60; i++) {
  const a = R() * 6.28, w = .010 + .009 * R(), P = [], ln = tail * (.8 + .3 * R()), cc = knot.clone();
  for (let k = 0; k <= 7; k++) { const t = k / 7, b = .45 + 1.25 * Math.sin(Math.min(1, t * 1.1) * 2.6); P.push(new V(knot.x + Math.cos(a) * w * b, knot.y - ln * t * (.35 + .65 * t) + Math.sin(a) * w * b * (1 - t) * .8, knot.z - .026 * Math.sin(Math.min(1, t * 1.6) * 1.57) + Math.sin(a) * w * b * t)); }
  cc.y -= tail * .4; cc.z -= .02;
  lay(P, .0085, R() * 4 | 0, .75 + .25 * R(), cc);
 }
 return pack(name, pos, nor, uv, sh, ix);
}

// a band round the head, just behind the hairline
function bandGeo(k0, wide) {
 const name = "B" + k0 + wide;
 if (A.geo[name]) return A.geo[name];
 const pos = [], nor = [], uv = [], sh = [], ix = [], n = 64, K = skull(k0);
 for (let i = 0; i <= n; i++) {
  const a = i / n * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), y0 = 1.750 - .046 * (1 - c) / 2 - HC[1];
  for (const j of [ -1, 0, 1 ]) {
   const y = y0 + j * wide;
   let h = .095;
   for (let t = 0; t < 5; t++) { const l = Math.hypot(h, y), R = K(s * h, y, c * h); h *= R / l; }
   h += .0065 + (wide > .008 ? .012 * ss(1, .5, c) : 0) + .0055 * ss(.75, .2, c) + (j ? 0 : .0012);
   pos.push(s * h, y + HC[1], c * h + HC[2]);
   nor.push(s, j * .4, c);
   uv.push(i / n, (j + 1) / 2);
   sh.push(1);
  }
  if (i) for (const j of [ 0, 1 ]) { const k = (i - 1) * 3 + j; ix.push(k, k + 3, k + 1, k + 3, k + 4, k + 1); }
 }
 return pack(name, pos, nor, uv, sh, ix);
}

export function geo(name, buf = A.pb, P = PP.parts) {
 if (A.geo[name]) return A.geo[name];
 const d = P[name];
 let g = new T.BufferGeometry;
 g.setAttribute("position", new T.BufferAttribute(new Float32Array(buf, d.p, d.n * 3), 3));
 g.setAttribute("normal", new T.BufferAttribute(new Int8Array(buf, d.nr, d.n * 3), 3, true));
 g.setAttribute("uv", new T.BufferAttribute(new Float32Array(buf, d.u, d.n * 2), 2));
 g.setAttribute("skinIndex", new T.BufferAttribute(new Uint8Array(buf, d.i, d.n * 4), 4));
 g.setAttribute("skinWeight", new T.BufferAttribute(new Uint8Array(buf, d.w, d.n * 4), 4, true));
 g.setIndex(new T.BufferAttribute(new Uint16Array(buf, d.f, d.t), 1));
 name[0] === "h" ? head(g, parseInt(name.slice(1))) : /^body/.test(name) && (athlete(g), loose(g));
 /^h\d+l?$/.test(name) && neck(g);
 /^(body|h\d+)$/.test(name) && P === PP.parts && (g = round(g));
 g.boundingSphere = new T.Sphere(new T.Vector3(0, .9, 0), 2.2);
 return A.geo[name] = g;
}

/* ---------- basketball: bare shoulders, shorts to the knee ---------- */
/* ---------- kits ---------- */
export const SKIN = {
 a: "#d3a891",
 b: "#c79a80",
 c: "#b5896c",
 d: "#a07658",
 e: "#7b5540",
 f: "#5e4233",
 g: "#4c362b"
};

const rgb = h => [ 1, 3, 5 ].map(i => parseInt(h.slice(i, i + 2), 16));

function kitCanvas(p, kit, crest, gk, X, team) {
 const c = document.createElement("canvas");
 c.width = c.height = X;
 const g = c.getContext("2d"), k = gk ? gkKit(gk) : kit;
 const [a, b, trim, shorts, socks, band, ink, edge] = k.c, R = (col, x, y, w, h) => {
  g.fillStyle = col;
  g.fillRect(x * X, y * X, w * X, h * X);
 };
 R(a, 0, 0, 1, 1);
 if (k.kind === 0) {
  const w = .0465;
  for (let i = -4; i < 5; i++) i & 1 && R(b, .5 + i * w - w / 2, .06, w, .8);
 }
 // sleeves, then the trim that joins them to the body
  for (const s of [ 0, 1 ]) {
  g.save();
  if (s) {
   g.translate(X, 0);
   g.scale(-1, 1);
  }
  g.fillStyle = k.kind === 1 || gk ? b : a;
  g.beginPath();
  for (const [i, [x, y]] of [ [ .352, .31 ], [ .392, .345 ], [ .408, .4 ], [ .455, .45 ], [ .455, .5 ], [ .408, .54 ], [ .39, .575 ], [ .335, .607 ], [ .27, .64 ], [ .22, .6 ], [ .22, .3 ] ].entries()) i ? g.lineTo(x * X, y * X) : g.moveTo(x * X, y * X);
  g.closePath();
  g.fill();
  if (k.kind === 0) {
   g.save();
   g.clip();
   for (let i = 0; i < 2; i++) R(b, .286 + i * .052, .28, .026, .38);
   g.restore();
  }
  R(trim, .232, .3, .04, .34);
  g.restore();
 }
 g.fillStyle = trim;
 g.beginPath();
 g.ellipse(.5 * X, .478 * X, .046 * X, .043 * X, 0, 0, 7);
 g.fill();
 // shorts and socks
  for (const x of [ 0, .713 ]) {
  R(shorts, x, 0, .287, .207);
  R(trim, x, .194, .287, .009);
 }
 for (const x of [ .283, .65 ]) R(shorts, x, 0, .067, .302);
 for (const x of [ 0, .738 ]) {
  R(socks, x, .306, .262, .268);
  R(band, x, .338, .262, .022);
  R(band, x, .372, .262, .012);
 }
 // back: name and number, painted upside down on the sheet
 g.textAlign = "center";
 g.textBaseline = "middle";
 g.lineJoin = "round";
 const word = (s, x, y, h, w, fam) => {
  g.save();
  g.translate(x * X, y * X);
  g.font = `${fam} ${h * X}px "Archivo Narrow", "Arial Narrow", sans-serif`;
  const m = g.measureText(s).width;
  m > w * X && g.scale(w * X / m, 1);
  g.lineWidth = h * X * .09;
  g.strokeStyle = edge;
  g.fillStyle = ink;
  g.strokeText(s, 0, 0);
  g.fillText(s, 0, 0);
  g.restore();
 };
 g.save();
 g.translate(.5 * X, .29 * X);
 g.rotate(Math.PI);
 g.translate(-.5 * X, -.29 * X);
 word(String(p.num), .5, .305, .165, .2, 700);
 word(p.n.toUpperCase(), .5, .198, .04, .21, 700);
 g.restore();
 word(String(p.num), .5, .665, .062, .1, 700);
 if (crest && true) {
  const h = .05 * X, w = h * crest.width / crest.height;
  g.drawImage(crest, .553 * X - w / 2, .578 * X - h / 2, w, h);
 }
 // cloth folds over everything woven, then bare skin and boots on top
  g.globalCompositeOperation = "multiply";
 g.drawImage(A.img.fold, 0, 0, X, X);

 g.globalCompositeOperation = "source-over";
 const o = document.createElement("canvas");
 o.width = o.height = X;
 const q = o.getContext("2d"), want = rgb(SKIN[p.skin]), f = want.map((v, i) => v / TONE.skin[i] * [ .875, .86, .875 ][i]), mx = Math.max(1, ...f);
 q.drawImage(A.img.skin, 0, 0, X, X);
 if (mx > 1) {
  q.globalCompositeOperation = "lighter";
  q.globalAlpha = Math.min(1, mx - 1);
  q.drawImage(A.img.skin, 0, 0, X, X);
  q.globalAlpha = 1;
 }
 q.globalCompositeOperation = "multiply";
 q.fillStyle = `rgb(${f.map(v => Math.round(v / mx * 255))})`;
 q.fillRect(0, 0, X, X);
 if (gk) {
  q.fillStyle = "#e9e9e4";
  q.globalCompositeOperation = "source-over";
  q.fillRect(0, .8 * X, .23 * X, .2 * X);
  q.fillRect(.77 * X, .8 * X, .23 * X, .2 * X);
  q.globalCompositeOperation = "multiply";
  q.globalAlpha = .55;
  q.drawImage(A.img.skin, 0, 0, X, X);
  q.globalAlpha = 1;
 }
 q.globalCompositeOperation = "destination-in";
 q.drawImage(A.img.skin, 0, 0, X, X);
 g.drawImage(o, 0, 0);
 q.globalCompositeOperation = "source-over";
 q.clearRect(0, 0, X, X);
 q.drawImage(A.img.boots, 0, 0, X, X);
 q.globalCompositeOperation = "multiply";
 q.fillStyle = BOOT[p.num % BOOT.length];
 q.fillRect(0, 0, X, X);
 q.globalCompositeOperation = "destination-in";
 q.drawImage(A.img.boots, 0, 0, X, X);
 g.drawImage(o, 0, 0);
 g.globalCompositeOperation = "multiply";
 g.drawImage(A.img.ao, 0, 0, X, X);
 return c;
}

const BOOT = [ "#ffffff", "#3a3b40", "#ff6a3a", "#e6f04a", "#ffffff", "#58c7ff", "#3a3b40" ];

function gkKit(n) {
 const y = n === 2;
 return {
  kind: 2,
  c: y ? [ "#2c6b57", "#235746", "#e8e4d8", "#2c6b57", "#2c6b57", "#e8e4d8", "#ffffff", "#183d31" ] : [ "#d9c840", "#c4b434", "#26262b", "#26262b", "#d9c840", "#26262b", "#26262b", "#efe48a" ]
 };
}

/* ---------- what each man is known for ----------
 h head, c hair colour, cut [locks, top, sides, stand, curly], long [length, curl, swept back], tail length of a ponytail,
 band headband colour, bald shaved head, b beard strength, bt [cheeks and chin, moustache, chin only], tw which of the two faces */
const DB1 = [ .15, .095, .042 ], AUB = [ .12, .052, .022 ];
const LOOK = {
 Messi: { h: 3, c: [ .062, .038, .023 ], cut: [ 520, .040, .030, .2 ], b: 0 },
 Ronaldinho: { h: 7, tw: 1, c: [ .030, .020, .014 ], long: [ .165, 1, 1 ], band: "#f2f2f2", wide: .011, b: 48, bt: [ 0, .7, 1 ] },
 Puyol: { h: 6, c: [ .060, .035, .019 ], long: [ .150, 1, 0 ], b: 12 },
 Cruyff: { h: 3, c: [ .085, .050, .026 ], long: [ .105, 0, 0 ], b: 0 },
 Iniesta: { h: 12, b: 6 },
 Neymar: { h: 8, c: [ .20, .13, .06 ], cut: [ 560, .034, .005, .5 ], b: 30, bt: [ 0, .5, 1 ] },
 "Dani Alves": { h: 7, cut: [ 420, .006, .004, .2 ], b: 62 },
 Xavi: { h: 2, cut: [ 440, .018, .009, .5 ], b: 25 },
 Busquets: { h: 2, tw: 1, cut: [ 440, .024, .014, .45 ], b: 34 },
 Abidal: { h: 11, bald: 1, b: 8 },
 "Eto'o": { h: 11, tw: 1, bald: .8, b: 12, bt: [ 0, .6, 1 ] },
 Rivaldo: { h: 7, tw: 1, cut: [ 420, .010, .006, .3 ], b: 6 },
 Koeman: { h: 14, c: [ .24, .16, .075 ], cut: [ 460, .026, .018, .3 ], b: 0 },
 Guardiola: { h: 2, cut: [ 440, .022, .012, .3 ], b: 0 },
 Zidane: { h: 13, b: 16 },
 "Roberto Carlos": { h: 7, bald: 1, b: 0 },
 Ronaldo: { h: 11, bald: .9, b: 0 },
 "Makélélé": { h: 11, tw: 1, bald: 1, b: 0 },
 "Ronaldo|7": { h: 8, tw: 1, c: [ .045, .029, .018 ], cut: [ 460, .034, .012, .5, 1 ], b: 0 },
 Cristiano: { h: 8, cut: [ 460, .032, .007, .62 ], b: 4 },
 "Modrić": { h: 4, c: [ .16, .098, .045 ], long: [ .120, 0, 1 ], band: "#1a1a1a", b: 14 },
 Marcelo: { h: 5, big: 1.14, b: 18, bt: [ .3, .6, 1 ] },
 Ramos: { h: 16, c: [ .055, .034, .020 ], long: [ .095, 0, 1 ], band: "#f2f2f2", b: 66 },
 Benzema: { h: 7, cut: [ 420, .005, .003, .2 ], b: 92 },
 Bale: { h: 4, c: [ .065, .038, .020 ], tail: .045, b: 24 },
 Kroos: { h: 14, c: [ .25, .16, .07 ], cut: [ 460, .024, .010, .22 ], b: 10 },
 Casillas: { h: 8, cut: [ 440, .022, .011, .4 ], b: 50 },
 Carvajal: { h: 0, c: [ .045, .030, .018 ], cut: [ 440, .020, .009, .4 ], b: 78 },
 "Raúl": { h: 3, c: [ .036, .024, .016 ], cut: [ 440, .034, .030, .2, 1 ], b: 0 },
 "Vinícius": { h: 11, tw: 1, cut: [ 420, .014, .005, .6, 1 ], b: 6 },
 Hakimi: { h: 7, cut: [ 640, .024, .008, .85, 1 ], b: 40 },
 Amrabat: { h: 13, bald: 1, b: 99 },
 Ounahi: { h: 5, b: 14, bt: [ .3, .7, 1 ] },
 "Brahim Díaz": { h: 8, tw: 1, cut: [ 460, .030, .009, .5 ], b: 14 },
 Bounou: { h: 16, cut: [ 440, .030, .022, .25 ], b: 62 },
 Mazraoui: { h: 2, tw: 1, cut: [ 440, .024, .010, .45 ], b: 55 },
 "El Kaabi": { h: 7, tw: 1, cut: [ 420, .007, .005, .2 ], b: 66 },
 Beckham: { h: 14, c: [ .23, .15, .066 ], long: [ .030, 0, 0 ], b: 10 },
 Scholes: { h: 10, c: [ .20, .068, .020 ], b: 0 },
 Rooney: { h: 10, c: [ .070, .042, .024 ], cut: [ 420, .010, .007, .3 ], b: 20 },
 Cantona: { h: 2, cut: [ 420, .013, .010, .4 ], b: 36 },
 Keane: { h: 0, tw: 1, cut: [ 420, .008, .006, .3 ], b: 58 },
 Giggs: { h: 16, cut: [ 520, .030, .024, .6, 1 ], b: 10 },
 Schmeichel: { h: 14, c: [ .24, .16, .08 ], cut: [ 460, .030, .020, .3 ], b: 0 },
 "Vidić": { h: 0, cut: [ 420, .007, .005, .3 ], b: 24 },
 Ferdinand: { h: 7, cut: [ 420, .006, .004, .2 ], b: 8 },
 "Van Nistelrooy": { h: 3, c: [ .055, .035, .021 ], cut: [ 460, .030, .022, .3 ], b: 6 },
 Henry: { h: 11, bald: .75, b: 34, bt: [ 0, .8, 1 ] },
 Petit: { h: 14, c: [ .27, .185, .085 ], long: [ .155, 0, 1 ], b: 0 },
 Seaman: { h: 15, c: [ .060, .037, .022 ], tail: .10, b: 88, bt: [ .1, 1.5, .2 ] },
 Bergkamp: { h: 10, c: DB1, cut: [ 440, .020, .010, .35 ], b: 0 },
 "Pirès": { h: 16, c: [ .040, .027, .018 ], long: [ .070, 0, 1 ], b: 55, bt: [ .1, .9, 1 ] },
 Ljungberg: { h: 10, tw: 1, c: [ .24, .035, .022 ], cut: [ 460, .030, .004, .8 ], b: 6 },
 Vieira: { h: 11, bald: .6, b: 0 },
 Campbell: { h: 11, tw: 1, bald: 1, b: 0 },
 Adams: { h: 12, cut: [ 420, .014, .010, .3 ], b: 10 },
 "Fàbregas": { h: 3, c: [ .036, .024, .016 ], cut: [ 460, .034, .028, .25 ], b: 16 },
 "Van Persie": { h: 0, cut: [ 440, .022, .011, .4 ], b: 14 },
 Gullit: { h: 1, mesh: 1, c: [ .030, .021, .015 ], b: 90, bt: [ 0, 1.4, .1 ] },
 Rijkaard: { h: 5, big: .9, b: 40, bt: [ 0, 1, .2 ] },
 Pirlo: { h: 4, c: [ .050, .032, .020 ], long: [ .115, 0, 1 ], b: 46 },
 Maldini: { h: 16, c: [ .040, .027, .018 ], long: [ .085, 0, 1 ], b: 12 },
 Nesta: { h: 4, tw: 1, long: [ .130, 0, 1 ], band: "#1a1a1a", b: 22 },
 Gattuso: { h: 15, c: [ .040, .027, .018 ], long: [ .072, 0, 1 ], b: 99 },
 "Kaká": { h: 2, tw: 1, cut: [ 440, .022, .012, .35 ], b: 0 },
 "Van Basten": { h: 3, c: [ .072, .044, .026 ], cut: [ 460, .026, .016, .3 ], b: 0 },
 Baresi: { h: 12, b: 0 },
 Shevchenko: { h: 10, tw: 1, c: DB1, cut: [ 460, .028, .018, .28 ], b: 0 },
 Dida: { h: 11, bald: 1, b: 0 },
 Cafu: { h: 7, tw: 1, cut: [ 420, .008, .006, .4, 1 ], b: 6 },
 Seedorf: { h: 11, tw: 1, cut: [ 480, .016, .010, .7, 1 ], b: 10 },
 Inzaghi: { h: 8, tw: 1, cut: [ 460, .034, .022, .22 ], b: 10 },
 Salah: { h: 5, big: 1.02, b: 96 },
 Torres: { h: 14, c: [ .30, .205, .092 ], long: [ .085, 0, 0 ], band: "#f2f2f2", b: 0 },
 "Van Dijk": { h: 7, c: [ .026, .018, .013 ], tail: .055, b: 66 },
 Souness: { h: 3, c: [ .045, .030, .020 ], cut: [ 640, .030, .034, .8, 1 ], b: 96, bt: [ .05, 1.5, .15 ] },
 Rush: { h: 4, tw: 1, cut: [ 460, .024, .024, .3 ], b: 92, bt: [ 0, 1.5, 0 ] },
 Alonso: { h: 15, c: AUB, cut: [ 460, .024, .014, .35 ], b: 72 },
 Gerrard: { h: 0, c: [ .058, .036, .021 ], cut: [ 440, .016, .009, .4 ], b: 4 },
 Alisson: { h: 15, tw: 1, cut: [ 460, .026, .014, .3 ], b: 88 },
 "Suárez": { h: 9, cut: [ 460, .026, .016, .35 ], b: 8 },
 "Mané": { h: 11, cut: [ 460, .020, .004, .8, 1 ], b: 6 },
 Dalglish: { h: 10, c: DB1, long: [ .055, 0, 0 ], b: 0 },
 Robertson: { h: 10, tw: 1, c: [ .070, .042, .023 ], b: 42 },
 "Alexander-Arnold": { h: 7, cut: [ 520, .018, .006, .8, 1 ], b: 8 }
}, lookOf = p => p.me ? null : LOOK[p.n + "|" + p.num] || LOOK[p.n];

/* ---------- which head ---------- */ const HEAD = {
 Messi: 3,
 Ronaldinho: 1,
 Puyol: 6,
 Cruyff: 3,
 Iniesta: 12,
 Xavi: 2,
 "Piqué": 15,
 Neymar: 8,
 Marcelo: 5,
 Zidane: 13,
 "Modrić": 4,
 Kroos: 14,
 Cristiano: 8,
 Bale: 4,
 Benzema: 7,
 Ramos: 16,
 Bergkamp: 10,
 Petit: 14,
 "Pirès": 16,
 Ljungberg: 10,
 Hakimi: 7,
 Ounahi: 5,
 Amrabat: 13,
 "Brahim Díaz": 8,
 Bounou: 16,
 Dida: 11,
 Nesta: 4,
 Pirlo: 4,
 Maldini: 16,
 Beckham: 14,
 Rooney: 10,
 Cantona: 2,
 Scholes: 10,
 Gerrard: 0,
 Torres: 14,
 Salah: 5,
 "Van Dijk": 1,
 Adams: 12,
 Koeman: 14,
 "Dani Alves": 7,
 Rivaldo: 7,
 LeBron: 11,
 Curry: 7,
 "Dončić": 0,
 "Jokić": 15,
 "Gilgeous-Alexander": 5,
 Wembanyama: 1
};

const heads = (p, h) => {
 const of = a => a.map((_, i) => a[(h + i) % a.length]);
 if ("fg".includes(p.skin)) return p.vol > 14 ? of([ 5, 1 ]) : of([ 11, 7, 2, 15, 0 ]);
 if (p.skin === "e") return p.vol > 14 ? of([ 5, 1 ]) : p.vol < 0 ? of([ 11, 7 ]) : of([ 7, 11, 2, 15, 0 ]);
 if ("ly".includes(p.hair)) return of([ 14, 3, 10 ]);
 if (p.vol < 1) return of([ 13, 12 ]);
 if ("cd".includes(p.skin)) return p.vol > 17 ? of([ 5, 16, 6 ]) : of([ 7, 9, 15, 2, 16, 13, 8, 4 ]);
 return p.vol > 17 ? of([ 4, 6, 16 ]) : of([ 0, 2, 15, 8, 3, 4, 10, 9 ]);
}, hash = n => [ ...n ].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);

// in one team the same face is given out twice only when there is nothing else left
let GIVEN = null;

const give = () => {
 GIVEN = {};
 for (const [id, T] of Object.entries(TEAMS)) {
  if (id[0] === "_") continue;
  const n = {};
  for (const p of T.players) { const k = lookOf(p)?.h ?? HEAD[p.n]; k != null && (n[k] = (n[k] || 0) + 1); }
  for (const p of T.players) {
   if (lookOf(p)) continue;
   if (p.n in HEAD || p.n in GIVEN) {
    p.n in GIVEN && (n[GIVEN[p.n]] = (n[GIVEN[p.n]] || 0) + 1);
    continue;
   }
   let b = 0, bs = 99;
   heads(p, hash(p.n)).forEach((k, i) => {
    const v = (n[k] || 0) + i * .01 + (k === 9 || k === 13 && p.vol >= 1 ? .95 : 0);
    if (v < bs) {
     bs = v;
     b = k;
    }
   });
   GIVEN[p.n] = b;
   n[b] = (n[b] || 0) + 1;
  }
 }
};

export function headOf(p) {
 GIVEN || give();
 return p.hd ?? lookOf(p)?.h ?? HEAD[p.n] ?? GIVEN[p.n] ?? heads(p, hash(p.n))[0];
}

const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;

const REF = [[185, 135, 108], [145, 100, 70], [181, 134, 108], [177, 137, 113], [181, 142, 114], [102, 71, 51], [179, 135, 108], [165, 118, 87], [173, 129, 100], [177, 128, 85], [205, 149, 120], [72, 48, 34], [175, 125, 101], [184, 131, 103], [190, 147, 120], [161, 121, 103], [162, 123, 96]], REFB = {"0": [184, 135, 109], "2": [176, 132, 106], "4": [182, 143, 115], "5": [101, 70, 50], "7": [164, 116, 86], "8": [173, 129, 100], "11": [73, 48, 33], "15": [162, 122, 103], "16": [160, 121, 95]}, lin = v => (v /= 255) <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);

 // measured colour of each head's own neck and cheeks (src/tone.py)
// two men can share a skull and still have two faces
const twin = (k, p) => k in REFB && (lookOf(p) ? !!lookOf(p).tw : (hash(p.n) >> 3 & 1) === 1), refOf = (k, p) => twin(k, p) ? REFB[k] : REF[k];

const headTone = (k, p) => (new T.Color).setRGB(...rgb(SKIN[p.skin]).map((v, i) => Math.min(2.8, Math.max(.12, lin(v * .95) / lin(refOf(k, p)[i])))));

/* ---------- pose maths on flat arrays ---------- */ const qm = (o, i, a, j, b, k) => {
 const ax = a[j], ay = a[j + 1], az = a[j + 2], aw = a[j + 3], bx = b[k], by = b[k + 1], bz = b[k + 2], bw = b[k + 3];
 o[i] = ax * bw + aw * bx + ay * bz - az * by;
 o[i + 1] = ay * bw + aw * by + az * bx - ax * bz;
 o[i + 2] = az * bw + aw * bz + ax * by - ay * bx;
 o[i + 3] = aw * bw - ax * bx - ay * by - az * bz;
};

const rot = (o, i, q, j, v) => {
 const x = q[j], y = q[j + 1], z = q[j + 2], w = q[j + 3], tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]);
 o[i] = v[0] + w * tx + y * tz - z * ty;
 o[i + 1] = v[1] + w * ty + z * tx - x * tz;
 o[i + 2] = v[2] + w * tz + x * ty - y * tx;
};

const tq = new Float64Array(4), tr = new Float64Array(4), tv = new Float64Array(3);

export const arc = (a, b) => {
 const la = Math.hypot(...a) || 1, lb = Math.hypot(...b) || 1;
 let x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2], z = a[0] * b[1] - a[1] * b[0], w = la * lb + a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
 const l = Math.hypot(x, y, z, w) || 1;
 return [ x / l, y / l, z / l, w / l ];
};

export class Pose {
 constructor() {
  this.q = new Float32Array(NJ * 4);
  this.root = new Float32Array(3);
  this.G = new Float64Array(NJ * 4);
  this.P = new Float64Array(NJ * 3);
  this.w = 0;
 }
 begin() {
  this.q.fill(0);
  this.root.fill(0);
  this.w = 0;
 }
 add(name, t, w) {
  // t in frames (30 a second)
  if (w <= .001) return;
  const c = A.clip[name], n = c.n;
  if (c.loop) {
   t %= n - 1;
   t < 0 && (t += n - 1);
  } else t = Math.max(0, Math.min(n - 1.001, t));
  const i = Math.floor(t), f = t - i, a = i * NJ * 4, b = Math.min(n - 1, i + 1) * NJ * 4, Q = this.q;
  for (let k = 0; k < NJ * 4; k += 4) {
   let d = 0;
   for (let m = 0; m < 4; m++) d += Q[k + m] * c.q[a + k + m];
   const s = (d < 0 ? -1 : 1) * w / 32767;
   for (let m = 0; m < 4; m++) Q[k + m] += (c.q[a + k + m] * (1 - f) + c.q[b + k + m] * f) * s;
  }
  for (let m = 0; m < 3; m++) this.root[m] += (c.root[i * 3 + m] * (1 - f) + c.root[Math.min(n - 1, i + 1) * 3 + m] * f) * w;
  this.w += w;
 }
 end() {
  const Q = this.q;
  for (let k = 0; k < NJ * 4; k += 4) {
   const l = Math.hypot(Q[k], Q[k + 1], Q[k + 2], Q[k + 3]) || 1;
   Q[k] /= l;
   Q[k + 1] /= l;
   Q[k + 2] /= l;
   Q[k + 3] /= l;
  }
  if (this.w) for (let m = 0; m < 3; m++) this.root[m] /= this.w;
 }
 mix(from, w) {
  const Q = this.q, F = from.q;
  for (let k = 0; k < NJ * 4; k += 4) {
   let d = 0;
   for (let m = 0; m < 4; m++) d += Q[k + m] * F[k + m];
   const s = d < 0 ? -w : w;
   for (let m = 0; m < 4; m++) Q[k + m] = Q[k + m] * (1 - w) + F[k + m] * s;
   const l = Math.hypot(Q[k], Q[k + 1], Q[k + 2], Q[k + 3]) || 1;
   for (let m = 0; m < 4; m++) Q[k + m] /= l;
  }
  for (let m = 0; m < 3; m++) this.root[m] = this.root[m] * (1 - w) + from.root[m] * w;
 }
 copy(p) {
  this.q.set(p.q);
  this.root.set(p.root);
 }
 turn(j, x, y, z, pre = 1) {
  // extra rotation (radians, small-ish) in the parent's frame
  const a = Math.hypot(x, y, z);
  if (a < 1e-5) return;
  const s = Math.sin(a / 2) / a;
  tr[0] = x * s;
  tr[1] = y * s;
  tr[2] = z * s;
  tr[3] = Math.cos(a / 2);
  pre ? qm(tq, 0, tr, 0, this.q, j * 4) : qm(tq, 0, this.q, j * 4, tr, 0);
  for (let m = 0; m < 4; m++) this.q[j * 4 + m] = tq[m];
 }
 fk(from = 0) {
  const {q: q, G: G, P: P} = this;
  if (!from) {
   for (let m = 0; m < 4; m++) G[m] = q[m];
   for (let m = 0; m < 3; m++) P[m] = this.root[m];
   from = 1;
  }
  for (let j = from; j < NJ; j++) {
   const p = PAR[j];
   qm(G, j * 4, G, p * 4, q, j * 4);
   rot(tv, 0, G, p * 4, OFF[j]);
   for (let m = 0; m < 3; m++) P[j * 3 + m] = P[p * 3 + m] + tv[m];
  }
 }
 at(j) {
  return [ this.P[j * 3], this.P[j * 3 + 1], this.P[j * 3 + 2] ];
 }
 spinG(j, r) {
  // rotate joint j by world rotation r, keep the parent, then refresh below it
  qm(tq, 0, r, 0, this.G, j * 4);
  const p = PAR[j], inv = [ -this.G[p * 4], -this.G[p * 4 + 1], -this.G[p * 4 + 2], this.G[p * 4 + 3] ];
  qm(tr, 0, inv, 0, tq, 0);
  for (let m = 0; m < 4; m++) this.q[j * 4 + m] = tr[m];
 }
 reach(a, target, w = 1, pole = null) {
  // two-bone IK: a = thigh or upper arm; end joint keeps its own direction
  if (w <= .001) return;
  const b = a + 1, c = a + 2, pa = this.at(a), pb = this.at(b), pc = this.at(c), endG = this.G.slice(c * 4, c * 4 + 4), sub = (x, y) => [ x[0] - y[0], x[1] - y[1], x[2] - y[2] ];
  const t = pc.map((v, i) => v + (target[i] - v) * w), l1 = Math.hypot(...sub(pb, pa)), l2 = Math.hypot(...sub(pc, pb)), d = sub(t, pa), D0 = Math.hypot(...d) || 1e-6, D = Math.min(l1 + l2 - .004, Math.max(Math.abs(l1 - l2) + .02, D0)), u = d.map(v => v / D0);
  let k = pole || sub(pb, pa), h = k[0] * u[0] + k[1] * u[1] + k[2] * u[2];
  k = k.map((v, i) => v - u[i] * h);
  let kl = Math.hypot(...k);
  if (kl < .001) {
   k = [ 0, 0, a > 13 ? 1 : -1 ];
   h = k[2] * u[2];
   k = k.map((v, i) => v - u[i] * h);
   kl = Math.hypot(...k) || 1;
  }
  k = k.map(v => v / kl);
  const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), y = Math.sqrt(Math.max(0, l1 * l1 - x * x)), kn = pa.map((v, i) => v + u[i] * x + k[i] * y), en = pa.map((v, i) => v + u[i] * D);
  this.spinG(a, arc(sub(pb, pa), sub(kn, pa)));
  this.fk(a);
  this.spinG(b, arc(sub(this.at(c), this.at(b)), sub(en, this.at(b))));
  this.fk(b);
  const inv = [ -this.G[b * 4], -this.G[b * 4 + 1], -this.G[b * 4 + 2], this.G[b * 4 + 3] ];
  qm(tr, 0, inv, 0, endG, 0);
  for (let m = 0; m < 4; m++) this.q[c * 4 + m] = tr[m];
  this.fk(c);
 }
}

/* ---------- one scan, many men: jaw, length, nose, width, brow, and a beard that grows where beards grow ---------- */ const SHAPE = "uniform vec4 fa;uniform vec4 fb;varying vec3 vF;\nvec3 shapeFace(vec3 p){float d=p.y+.024-1.665,f=smoothstep(-.02,.07,p.z),n=exp(-(p.x*p.x/.00026+(d+.004)*(d+.004)/.0006));\nfloat jaw=smoothstep(.0,-.065,d)*smoothstep(-.135,-.085,d)*f,top=smoothstep(-.10,-.02,d);\np.x*=1.+fa.x*.15*jaw+fa.w*.065*top+n*fb.x*.32;p.y+=(-fa.y*.013*smoothstep(-.012,-.075,d)*smoothstep(-.145,-.09,d)+fb.y*.012*smoothstep(.06,.15,d))*f;\np.z+=fa.z*.011*n*f+fb.z*.0055*exp(-(d-.052)*(d-.052)/.00022)*f*smoothstep(.075,.03,abs(p.x))+fb.w*.007*exp(-(p.x*p.x/.0006+(d+.082)*(d+.082)/.0003))*f;return p;}";

const BEARD = "uniform vec4 bd;varying vec3 vF;\nfloat h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}";


// hair keeps its own colour whatever the skin is, and never shines like glass
const HAIR = "uniform vec4 hr;varying vec3 vF;\n", HAIRMASK = "float hl=dot(texelT,vec3(.3,.59,.11)),hd=vF.y-1.665,hm=smoothstep(.62*hr.w,.30*hr.w,hl)*smoothstep(-.045,-.015,hd)*max(smoothstep(.066,.045,vF.z),smoothstep(.052,.070,hd));\n";
const GROW = "vec3 texelT=texture2D(map,vMapUv).rgb;\n#include <map_fragment>\n" + HAIRMASK + "diffuseColor.rgb=mix(diffuseColor.rgb,mix(texelT*(dot(hr.rgb,vec3(.33))/.05),hr.rgb*clamp(hl/(.13*hr.w)+.15,bt.w<-.01?.62:.2,1.55),.6),hm*.9);\nif(bt.w<-.01)diffuseColor.rgb=mix(diffuseColor.rgb,hr.rgb*(.62+.5*n2(vec2(vF.x*600.,vF.z*90.))),smoothstep(.034,.052,hd-.076*smoothstep(-.02,.045,vF.z)+max(0.,-vF.z-.02)*1.2)*.92*min(1.,-bt.w));\nif(bt.w>.01)diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*sk*mix(vec3(.86,.90,.94),vec3(1.02,1.10,1.18),bt.w)*(.90+.16*n2(vF.xz*700.+vF.y*300.)),max(smoothstep(1.0*hr.w,.6*hr.w,hl)*smoothstep(.030,.055,hd-.050*smoothstep(.03,.055,vF.z)*smoothstep(.066,.056,abs(vF.x))+max(0.,-vF.z)*1.3+smoothstep(.0,-.03,vF.z)*.035),smoothstep(.078,.118,hd)*.9)*mix(.6,.97,bt.w));\ndiffuseColor.rgb=mix(diffuseColor.rgb,diffuse*sk*.86,smoothstep(1.590,1.568,vF.y)*max(smoothstep(.66,.74,texelT.b/max(texelT.r,.001)),smoothstep(1.12,1.4,hl/hr.w)));\nif(vMapUv.x>.19&&vMapUv.x<.36&&vMapUv.y>.84)diffuseColor.rgb*=.50+.22*smoothstep(1.706,1.694,vF.y);\nif(bd.w>.01){float d=vF.y-1.665,x=abs(vF.x),e=(n2(vF.xy*340.)-.5)*.010,ck=mix(-.056,.004,smoothstep(.030,.070,x))+e,\nm=smoothstep(ck+.012,ck-.014,d)*smoothstep(-.112,-.078,d+e)*smoothstep(.010,.055,vF.z)*mix(1.,.62,smoothstep(.045,.07,x));\nfloat mo=.86*smoothstep(.034,.020,x+e*.6)*smoothstep(-.016,-.026,d+e*.25)*smoothstep(-.066,-.040,d);if(bt.y>1.)mo=1.1*smoothstep(.037,.027,x+e*.5)*smoothstep(-.012,-.019,d+e*.2-x*.12)*smoothstep(-.054-x*.2,-.036-x*.2,d);m=max(max(m*bt.x,m*bt.z*smoothstep(.034,.022,x)),min(1.,mo*bt.y));\nvec2 l=vec2(x/.0235,(d+.0385)/.0078);m*=smoothstep(.85,bt.y>1.?1.1:1.45,length(l)*(bt.y>1.?1.12:1.))*(1.-.45*smoothstep(.006,.0,abs(d+.052))*smoothstep(.016,.007,x));\nfloat st=n2(vec2(vF.x*900.+vF.z*500.,vF.y*420.))*.5+n2(vF.xy*vec2(420.,200.))*.5,k=clamp(m*mix(.10,.80,bd.w)*smoothstep(0.,.25,bd.w)*(.72+.56*st),0.,.86);\ndiffuseColor.rgb=mix(diffuseColor.rgb,min(diffuseColor.rgb,bd.rgb*(.7+1.1*st)+diffuseColor.rgb*.10),k);}";

const HAIRC = {
 k: [ .021, .016, .013 ],
 d: [ .040, .027, .018 ],
 b: [ .075, .042, .022 ],
 r: [ .16, .06, .022 ],
 l: [ .26, .17, .075 ],
 y: [ .36, .25, .11 ],
 g: [ .3, .29, .28 ]
};

export function faceOf(p) {
 if (p.fc) return p.fc;
 let h = [ ...p.n + (p.me ? "" : p.num) ].reduce((a, c) => a * 33 + c.charCodeAt(0) >>> 0, 5381);
 const R = () => {
  h = Math.imul(h ^ h >>> 15, 2246822519) + 2654435769 >>> 0;
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
 }, G = () => .75 * (R() + R() + R() - 1.5);
 return p.me ? [ 0, 0, 0, 0, 0, 0, 0, 0 ] : [ G(), G(), G(), G(), G(), G(), G(), G() ];
}

/* ---------- a person in the scene ---------- */ export class Human {
 constructor() {
  const bones = J.map(() => new T.Bone);
  bones.forEach((b, i) => {
   i && bones[PAR[i]].add(b);
   b.position.set(...i ? OFF[i] : J[0]);
   b.matrixAutoUpdate = true;
  });
  this.bones = bones;
  this.g = new T.Group;
  this.g.add(bones[0]);
  this.skel = new T.Skeleton(bones, J.map(p => (new T.Matrix4).makeTranslation(-p[0], -p[1], -p[2])));
  this.body = this.mesh(geo("body"), this.mb = new T.MeshStandardMaterial({
   normalMap: A.norm,
   roughnessMap: A.rough,
   roughness: 1,
   envMapIntensity: 1,
   normalScale: new T.Vector2(1.7, 1.7)
  }));
  this.cut = {
   value: 0
  };
  this.mb.onBeforeCompile = s => {
   s.uniforms.cut = this.cut;
   s.vertexShader = "varying vec3 vBd;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvBd=position;");
   s.fragmentShader = "uniform float cut;varying vec3 vBd;\n" + s.fragmentShader.replace("#include <map_fragment>", "if(cut>0.&&(abs(vBd.x)<cut&&vBd.y>.98||cut>5.&&abs(vBd.x)>.29||cut>10.&&vBd.y>.155)) discard;\n#include <map_fragment>");
  };
  this.head = this.mesh(geo("h0"), this.mh = new T.MeshStandardMaterial({
   roughness: .58
  }));
  this.hair = this.mesh(geo("h1o"), this.mo = new T.MeshStandardMaterial({
   roughness: 1,
   envMapIntensity: .55,
   alphaTest: .45,
   side: T.DoubleSide
  }));
  this.hair.visible = false;
  this.fur = this.mesh(geo("h1o"), this.mf = new T.MeshStandardMaterial({
   map: lockTex(),
   roughness: .68,
   envMapIntensity: .5,
   alphaTest: .4,
   alphaToCoverage: true,
   side: T.DoubleSide
  }));
  this.fur.visible = false;
  this.fur.castShadow = false;
  this.fall = this.mesh(geo("h1o"), this.mf);
  this.fall.visible = this.fall.castShadow = false;
  this.band = this.mesh(geo("h1o"), new T.MeshStandardMaterial({ roughness: .85, side: T.DoubleSide }));
  this.band.visible = this.band.castShadow = false;
  this.bt = { value: new T.Vector4(1, 1, 0, 0) };
  this.skc = { value: new T.Vector3(.4, .25, .16) };
  this.pose = new Pose;
  this.fa = {
   value: new T.Vector4
  };
  this.fb = {
   value: new T.Vector4
  };
  this.bd = {
   value: new T.Vector4
  };
  this.hr = {
   value: new T.Vector4
  };
  this.mh.onBeforeCompile = s => {
   Object.assign(s.uniforms, {
    fa: this.fa,
    fb: this.fb,
    bd: this.bd,
    bt: this.bt,
    sk: this.skc
   });
   s.vertexShader = SHAPE + "\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvF=position+vec3(0.,.024,0.);transformed=shapeFace(transformed);");
   s.uniforms.hr = this.hr;
   s.fragmentShader = "uniform vec4 hr;uniform vec4 bt;uniform vec3 sk;\n" + BEARD + "\n" + s.fragmentShader.replace("#include <map_fragment>", GROW).replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.9,hm);");
  };
  this.mf.onBeforeCompile = s => {
   Object.assign(s.uniforms, {
    fa: this.fa,
    fb: this.fb,
    hr: this.hr
   });
   s.vertexShader = "attribute float lk;varying float vK;\n" + SHAPE + "\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvK=lk;vF=position;transformed=shapeFace(transformed);");
   s.fragmentShader = "varying float vK;\n" + HAIR + s.fragmentShader.replace("#include <map_fragment>", "vec4 hx=texture2D(map,vMapUv);diffuseColor=vec4(diffuse*hr.rgb*vK*(.50+.75*hx.r/max(hx.a,.35)),hx.a*smoothstep(0.,.07,vMapUv.y));").replace("#include <normal_fragment_begin>", "vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;");
  };
  this.mo.onBeforeCompile = s => {
   Object.assign(s.uniforms, {
    fa: this.fa,
    fb: this.fb,
    hr: this.hr
   });
   s.vertexShader = SHAPE + "\n" + s.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal=normalize(mix(position-vec3(0.,1.676,-.012),normal,.18));").replace("#include <begin_vertex>", "#include <begin_vertex>\nvF=position+vec3(0.,.024,0.);transformed=shapeFace(transformed);");
   s.fragmentShader = HAIR + s.fragmentShader.replace("#include <map_fragment>", "vec4 hx=texture2D(map,vMapUv);diffuseColor=vec4(hr.rgb*clamp(dot(hx.rgb,vec3(.3,.59,.11))/(.19*hr.w)+.25,.35,3.2),hx.a);").replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nif(!gl_FrontFacing)normal=-normal;").replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularColor=vec3(0.);material.specularF90=0.;");
  };
 }
 mesh(g, m) {
  const s = new T.SkinnedMesh(g, m);
  s.bind(this.skel, new T.Matrix4);
  s.castShadow = true;
  s.receiveShadow = true;
  s.frustumCulled = false;
  this.g.add(s);
  return s;
 }
 async dress(p, team, side, crest, gk, lite) {
  const key = p.n + team.code + side + (gk ? "g" + gk : "") + (lite ? "l" : "") + (p.me ? [ p.num, p.skin, p.hd, p.h, p.beard, p.fc ].join() : "");
  if (this.key === key) return;
  this.key = key;
  this.p = p;
  this.mb.map?.dispose();
  this.mb.map = tex(kitCanvas(p, team[side], crest, gk, lite ? 512 : 1024, team), 1, 8);
  this.mb.needsUpdate = true;
  const k = headOf(p), o = [ 1, 5, 6 ].includes(k), [m, n, op] = await Promise.all([ img(`a/h${k}${twin(k, p) ? "b" : ""}.webp`), img(`a/h${k}n.webp`), o ? img(`a/h${k}o.webp`) : null ]);
  if (this.key !== key) return;
  const share = (i, s) => {
   if (!lite) return i._t || (i._t = tex(i, s));
   if (i._l) return i._l;
   const c = document.createElement("canvas");
   c.width = c.height = 512;
   c.getContext("2d").drawImage(i, 0, 0, 512, 512);
   return i._l = tex(c, s);
  };
  this.lite = lite;
  this.low = !!lite;
  this.k = k;
  this.body.geometry = geo(lite ? "bodyl" : "body");
  const nm = A.norm;
  if (this.mb.normalMap !== nm) {
   this.mb.normalMap = nm;
   this.mb.needsUpdate = true;
  }
  this.head.geometry = geo("h" + k + (lite ? "l" : ""));
  this.mh.map = share(m, 1);
  this.mh.normalMap = share(n, 0);
  this.mh.color.copy(headTone(k, p));
  this.mh.needsUpdate = true;
  this.hasHair = !!o;
  const K = lookOf(p) || {}, mesh = !!o && (p.me || !lookOf(p) || k === 5 || !!K.mesh);
  this.hasHair = mesh;
  this.hair.visible = mesh;
  if (o) {
   this.hair.geometry = K.big ? grown(k, K.big) : geo(`h${k}o`);
   this.mo.map = share(op, 1);
   this.mo.needsUpdate = true;
   this.mo.color.copy(this.mh.color);
  }
  this.fur.geometry = locks(k, m, K.cut);
  this.furOn = !(K.bald || K.long || k === 6 && K.h);
  this.fur.visible = !this.low && this.furOn;
  this.fall.visible = !!(K.long || K.tail);
  if (this.fall.visible) this.fall.geometry = falls(k, K);
  this.band.visible = !!K.band;
  if (K.band) this.band.geometry = bandGeo(k, K.wide || .0045), this.band.material.color.set(K.band);
  this.bt.value.set(...K.bt || [ 1, 1, 0 ], K.bald || (K.long ? -1 : K.h === 14 || K.h === 10 ? -.7 : 0));
  this.skc.value.set(...refOf(k, p).map((v, i) => lin(v) * (k === 11 ? [ 1.13, 1.27, 1.42 ] : k === 7 ? [ 1, 1.05, 1.1 ] : [ 1, 1, 1 ])[i]));
  const F = faceOf(p);
  this.fa.value.set(F[0], F[1], F[2], F[3]);
  this.fb.value.set(F[4], F[5], F[6], F[7]);
  this.bd.value.set(...K.c && K.c[0] < .2 ? K.c : K.c ? K.c.map(v => v * .55) : HAIRC[p.hair] || HAIRC.k, clamp01((K.b ?? p.beard ?? 0) / 70));
  this.hr.value.set(...(K.c || HAIRC[p.hair] || HAIRC.k).map(v => v * 1.25 + .009), refOf(k, p).reduce((a, v, i) => a + lin(v) * [ .3, .59, .11 ][i], 0));
  this.g.scale.setScalar(p.h / 181 * 1);
 }
 shade(k) {
  if (this.sk === k && this.sh === this.key) return;
  if (this.sh !== this.key) {
   this.sh = this.key;
   this.tone = this.mh.color.clone();
  }
  this.sk = k;
  this.mb.color.setScalar(k);
  this.mh.color.copy(this.tone).multiplyScalar(k);
  this.mo.color.copy(this.mh.color);
  this.mf.color.setScalar(k);
 }
 full(on) {
  const l = this.lite && !on;
  if (this.k == null || this.low === l) return;
  this.low = l;
  this.body.geometry = geo(l ? "bodyl" : "body");
  this.head.geometry = geo("h" + this.k + (l ? "l" : ""));
  this.fur.visible = !l && this.furOn;
 }
 write(P = this.pose) {
  const b = this.bones, q = P.q;
  b[0].position.set(P.root[0], P.root[1], P.root[2]);
  for (let j = 0; j < NJ; j++) b[j].quaternion.set(q[j * 4], q[j * 4 + 1], q[j * 4 + 2], q[j * 4 + 3]);
 }
}