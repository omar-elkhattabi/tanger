// Players: one athletic body, swappable heads, recorded movement, and IK so feet and hands reach real targets.
import * as T from './three.module.js';
import { TEAMS, PEOPLE as PP, MOVES, HMOVES, TONE } from './data.js';
const NJ = 22, PAR = PP.parent, J = PP.J;
export const JI = { pelvis:0, spine:1, spine1:2, chest:3, neck:4, head:5, lclav:6, larm:7, lfore:8, lhand:9, rclav:10, rarm:11, rfore:12, rhand:13, lthigh:14, lcalf:15, lfoot:16, ltoe:17, rthigh:18, rcalf:19, rfoot:20, rtoe:21 };
const OFF = J.map((p, i) => i ? [p[0]-J[PAR[i]][0], p[1]-J[PAR[i]][1], p[2]-J[PAR[i]][2]] : [0, 0, 0]);
export const A = { geo:{}, img:{}, clip:{} };
const imgs = {};
export async function bytes(u){ const s = atob(await fetch(u).then(r => { if (!r.ok) throw new Error('missing ' + u); return r.text(); })), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; }
export function img(u){ return imgs[u] || (imgs[u] = new Promise((r, x) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => x(new Error('missing ' + u)); i.src = u; })); }
export async function loadPeople(){
  const [pb, mb] = await Promise.all(['a/people.txt', 'a/moves.txt'].map(bytes));
  A.pb = pb;
  for (const c of MOVES) A.clip[c.name] = { ...c, root:new Float32Array(mb, c.r, c.n*3), q:new Int16Array(mb, c.q, c.n*NJ*4) };
  const L = { skin:'a/skin.webp', boots:'a/boots.webp', fold:'a/fold.webp', norm:'a/body_n.webp', rough:'a/rough.webp' };
  await Promise.all(Object.entries(L).map(async ([k, u]) => A.img[k] = await img(u)));
  A.norm = tex(A.img.norm, 0); A.rough = tex(A.img.rough, 0);
}
export async function loadHoops(){ if (A.clip.jumper) return; const mb = await bytes('a/hoopmoves.txt'); for (const c of HMOVES) A.clip[c.name] = { ...c, root:new Float32Array(mb, c.r, c.n*3), q:new Int16Array(mb, c.q, c.n*NJ*4) }; }
export function tex(im, srgb = 1, an = 4){ const t = new T.Texture(im); t.flipY = false; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = an; t.needsUpdate = true; return t; }
// the open edge of the neck runs on down inside the shirt and holds on to the chest, so a bent neck never shows a gap
function neck(g){
  const p = g.attributes.position, I = g.index.array, key = i => `${Math.round(p.getX(i)*4e3)},${Math.round(p.getY(i)*4e3)},${Math.round(p.getZ(i)*4e3)}`, E = new Map(), n = p.count;
  for (let t = 0; t < I.length; t += 3) for (let k = 0; k < 3; k++) { const a = I[t+k], b = I[t+(k+1)%3], u = key(a), v = key(b), q = u < v ? u + '|' + v : v + '|' + u; if (E.has(q)) E.set(q, null); else E.set(q, [a, b]); }
  const L = [...E.values()].filter(e => e && p.getY(e[0]) < 1.605 && p.getY(e[1]) < 1.605), V = new Map(); for (const e of L) for (const i of e) if (!V.has(i)) V.set(i, n + V.size); if (!L.length) return; const m = V.size;
  for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) { const o = g.attributes[k], z = o.itemSize, A2 = new o.array.constructor((n + m)*z); A2.set(o.array); for (const [i, j] of V) for (let c = 0; c < z; c++) A2[j*z + c] = o.array[i*z + c]; g.setAttribute(k, new T.BufferAttribute(A2, z, o.normalized)); }
  const P2 = g.attributes.position, si = g.attributes.skinIndex.array, sw = g.attributes.skinWeight.array; for (const j of V.values()) { P2.setXYZ(j, P2.getX(j)*.94, Math.min(P2.getY(j) - .05, 1.485), (P2.getZ(j) + .005)*.94 - .005); si.set([3, 0, 0, 0], j*4); sw.set([255, 0, 0, 0], j*4); }
  const F = []; for (const [a, b] of L) F.push(b, a, V.get(a), b, V.get(a), V.get(b)); const J = new Uint16Array(I.length + F.length); J.set(I); J.set(F, I.length); g.setIndex(new T.BufferAttribute(J, 1));
}
export function geo(name, buf = A.pb, P = PP.parts){
  if (A.geo[name]) return A.geo[name];
  const d = P[name], g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(buf, d.p, d.n*3), 3));
  g.setAttribute('normal', new T.BufferAttribute(new Int8Array(buf, d.nr, d.n*3), 3, true));
  g.setAttribute('uv', new T.BufferAttribute(new Float32Array(buf, d.u, d.n*2), 2));
  g.setAttribute('skinIndex', new T.BufferAttribute(new Uint8Array(buf, d.i, d.n*4), 4));
  g.setAttribute('skinWeight', new T.BufferAttribute(new Uint8Array(buf, d.w, d.n*4), 4, true));
  g.setIndex(new T.BufferAttribute(new Uint16Array(buf, d.f, d.t), 1));
  if (/^h\d+l?$/.test(name)) neck(g);
  g.boundingSphere = new T.Sphere(new T.Vector3(0, .9, 0), 2.2);
  return A.geo[name] = g;
}

/* ---------- basketball: bare shoulders, shorts to the knee ---------- */
const inPoly = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < (P[j][0] - P[i][0])*(y - P[i][1])/(P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
const ARM = [[.366, .30], [.398, .345], [.412, .40], [.442, .455], [.442, .50], [.412, .54], [.392, .58], [.335, .615], [.27, .645], [.215, .645], [.215, .30]];
function hoopGeo(){
  if (A.geo.hoop) return A.geo.hoop; const b = geo('body'), g = b.clone(), P = g.attributes.position, U = g.attributes.uv, I = g.attributes.skinIndex, Wt = g.attributes.skinWeight;
  // the old sleeve ends in a cuff: fold it away inside the arm, whose middle sits a little off the bone
  const mid = [0, 1].map(s => { const a = J[s ? 11 : 7], c = J[s ? 12 : 8], d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], L2 = d[0]*d[0] + d[1]*d[1] + d[2]*d[2], o = [0, 0, 0]; let n = 0; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), m = Math.min(U.getX(i), 1 - U.getX(i)); if (x > 0 === !!s || y < 1 || U.getY(i) < .60 || m > .3) continue; const t = ((x - a[0])*d[0] + (y - a[1])*d[1] + (z - a[2])*d[2])/L2; if (t < .85 || t > 1.1) continue; o[0] += x - a[0] - d[0]*t; o[1] += y - a[1] - d[1]*t; o[2] += z - a[2] - d[2]*t; n++; } const c0 = o.map(v => v/(n || 1)); let rr = 0; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), m = Math.min(U.getX(i), 1 - U.getX(i)); if (x > 0 === !!s || y < 1 || U.getY(i) < .60 || m > .3) continue; const t = ((x - a[0])*d[0] + (y - a[1])*d[1] + (z - a[2])*d[2])/L2; if (t < .74 || t > .95) continue; rr += Math.hypot(x - a[0] - d[0]*t - c0[0], y - a[1] - d[1]*t - c0[1], z - a[2] - d[2]*t - c0[2]); c0.n = (c0.n || 0) + 1; } c0.r = rr/(c0.n || 1); return c0; });
  for (let i = 0; i < P.count; i++) { const u = U.getX(i), v = U.getY(i), m = Math.min(u, 1 - u), x = P.getX(i), y = P.getY(i), z = P.getZ(i), s = x > 0 ? 0 : 1;
    const ja = J[s ? 11 : 7], jc = J[s ? 12 : 8], jd = [jc[0] - ja[0], jc[1] - ja[1], jc[2] - ja[2]], jl = jd[0]**2 + jd[1]**2 + jd[2]**2, jt = ((x - ja[0])*jd[0] + (y - ja[1])*jd[1] + (z - ja[2])*jd[2])/jl;
    if (y > 1 && !(v > .575 && m < .3) && jt > .56 && jt < .9 && Math.hypot(x - ja[0] - jd[0]*jt, y - ja[1] - jd[1]*jt, z - ja[2] - jd[2]*jt) < .13) { const o = mid[s], q = [ja[0] + jd[0]*jt + o[0], ja[1] + jd[1]*jt + o[1], ja[2] + jd[2]*jt + o[2]], r = Math.hypot(x - q[0], y - q[1], z - q[2]) || 1, k = mid[s].r*(jt > .66 ? .84 : 1.03)/r; P.setXYZ(i, q[0] + (x - q[0])*k, q[1] + (y - q[1])*k, q[2] + (z - q[2])*k); U.setXY(i, u < .5 ? .30 : .70, v < .29 ? .46 : Math.max(.38, Math.min(.54, v))); }
    else if (y > 1 && v > .575 && m < .3 && jt > .3 && jt < .76) { const o = mid[s], q = [ja[0] + jd[0]*jt + o[0], ja[1] + jd[1]*jt + o[1], ja[2] + jd[2]*jt + o[2]], r = Math.hypot(x - q[0], y - q[1], z - q[2]) || 1, k = Math.min(1, mid[s].r*.84/r); P.setXYZ(i, q[0] + (x - q[0])*k, q[1] + (y - q[1])*k, q[2] + (z - q[2])*k); }
    else if (y > 1.05 && m > .215 && inPoly(m, v, ARM)) { const a = J[s ? 11 : 7], c = J[s ? 12 : 8], d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], L = Math.hypot(...d), t = Math.max(-.2, Math.min(1.1, ((x - a[0])*d[0] + (y - a[1])*d[1] + (z - a[2])*d[2])/L/L)), w0 = Math.max(0, Math.min(1, t/.5)), q = [a[0] + d[0]*t + mid[s][0]*w0, a[1] + d[1]*t + mid[s][1]*w0, a[2] + d[2]*t + mid[s][2]*w0], r = Math.hypot(x - q[0], y - q[1], z - q[2]) || 1, e0 = mid[s].r*1.03, R = t < .5 ? .070 + (e0 - .070)*Math.pow(Math.max(0, t)/.5, .8) : e0, k = r > R ? (R + (r - R)*(t < .12 ? .55 : .06))/r : 1; P.setXYZ(i, q[0] + (x - q[0])*k, q[1] + (y - q[1])*k, q[2] + (z - q[2])*k); }
    else if (y > .35 && y < 1.15 && Math.abs(x) < .32 && v < .2085 && m < .287) { const f = Math.max(0, v/.207 - .25)/.75, a = J[s ? 18 : 14], c = J[s ? 19 : 15], d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], L = Math.hypot(...d), t = ((x - a[0])*d[0] + (y - a[1])*d[1] + (z - a[2])*d[2])/L/L, q = [a[0] + d[0]*t, a[1] + d[1]*t, a[2] + d[2]*t], e = .105*f*f; const o = 1 + .10*f; P.setXYZ(i, q[0] + (x - q[0])*o + d[0]/L*e, q[1] + (y - q[1])*o + d[1]/L*e, q[2] + (z - q[2])*o + d[2]/L*e); }
    else if (y < .56 && m < .27 && v > .31 && v < .575) { const a = J[s ? 19 : 15], c = J[s ? 20 : 16], d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], L = Math.hypot(...d), t = ((x - a[0])*d[0] + (y - a[1])*d[1] + (z - a[2])*d[2])/L/L, q = [a[0] + d[0]*t, a[1] + d[1]*t, a[2] + d[2]*t]; P.setXYZ(i, q[0] + (x - q[0])*.95, q[1] + (y - q[1])*.95, q[2] + (z - q[2])*.95); } }
  // points that sat together stay together, or the armpit tears open
  const O = b.attributes.position, K = i => `${O.getX(i).toFixed(4)},${O.getY(i).toFixed(4)},${O.getZ(i).toFixed(4)}`, M = new Map(); for (let i = 0; i < P.count; i++) { if (O.getY(i) < .95) continue; const d = Math.hypot(P.getX(i) - O.getX(i), P.getY(i) - O.getY(i), P.getZ(i) - O.getZ(i)); if (d > 1e-5) { const k = K(i), h = M.get(k); if (!h || d < h[3]) M.set(k, [P.getX(i), P.getY(i), P.getZ(i), d]); } } for (let i = 0; i < P.count; i++) { if (O.getY(i) < .95) continue; const h = M.get(K(i)); if (h) P.setXYZ(i, h[0], h[1], h[2]); }
  g.boundingSphere = b.boundingSphere; return A.geo.hoop = g;
}
function hoopNorm(){ if (A.hnorm) return A.hnorm; const c = document.createElement('canvas'), X = c.width = c.height = 1024, g = c.getContext('2d'); g.drawImage(A.img.norm, 0, 0, X, X); g.fillStyle = 'rgb(128,128,255)'; for (const s of [0, 1]) { g.save(); if (s) { g.translate(X, 0); g.scale(-1, 1); } g.beginPath(); ARM.forEach(([x, y], i) => i ? g.lineTo(x*X, y*X) : g.moveTo(x*X, y*X)); g.fill(); g.fillRect(0, .305*X, .27*X, .19*X); g.restore(); } return A.hnorm = tex(c, 0); }

/* ---------- kits ---------- */
export const SKIN = { a:'#d9a88c', b:'#cf9c7c', c:'#bd8b68', d:'#a97853', e:'#81543a', f:'#62402e', g:'#503426' };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function kitCanvas(p, kit, crest, gk, X, hoop, team){
  const c = document.createElement('canvas'); c.width = c.height = X; const g = c.getContext('2d'), k = gk ? gkKit(gk) : kit;
  const [a, b, trim, shorts, socks, band, ink, edge] = k.c, R = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x*X, y*X, w*X, h*X); };
  R(a, 0, 0, 1, 1);
  if (k.kind === 0) { const w = .0465; for (let i = -4; i < 5; i++) if (i & 1) R(b, .5 + i*w - w/2, .06, w, .80); }
  // sleeves, then the trim that joins them to the body
  if (!hoop) for (const s of [0, 1]) { g.save(); if (s) { g.translate(X, 0); g.scale(-1, 1); }
    g.fillStyle = k.kind === 1 || gk ? b : a; g.beginPath();
    for (const [i, [x, y]] of [[.352, .31], [.392, .345], [.408, .40], [.455, .45], [.455, .50], [.408, .54], [.39, .575], [.335, .607], [.27, .64], [.22, .60], [.22, .30]].entries()) i ? g.lineTo(x*X, y*X) : g.moveTo(x*X, y*X); g.closePath(); g.fill();
    if (k.kind === 0) { g.save(); g.clip(); for (let i = 0; i < 4; i++) R(b, .286 + i*.052, .28, .026, .38); g.restore(); }
    R(trim, .232, .30, .040, .34); g.restore(); }
  const armPath = () => { g.beginPath(); ARM.forEach(([x, y], i) => i ? g.lineTo(x*X, y*X) : g.moveTo(x*X, y*X)); g.closePath(); }, both = f => { for (const s of [0, 1]) { g.save(); if (s) { g.translate(X, 0); g.scale(-1, 1); } f(); g.restore(); } };
  if (hoop) both(() => { armPath(); g.strokeStyle = trim; g.lineWidth = .022*X; g.lineJoin = 'round'; g.stroke(); });
  g.fillStyle = trim; g.beginPath(); g.ellipse(.5*X, .478*X, .046*X, .043*X, 0, 0, 7); g.fill();
  // shorts and socks
  for (const x of [0, .713]) { R(shorts, x, 0, .287, .207); R(trim, x, .194, .287, .009); }
  for (const x of [.283, .65]) R(shorts, x, 0, .067, .302);
  for (const x of [0, .738]) { R(socks, x, .306, .262, .268); R(band, x, .338, .262, .022); R(band, x, .372, .262, .012); }
  if (hoop) { for (const x of [.262, .70]) R(trim, x, 0, .038, .207); for (const x of [.262, .65]) R(a, x, .207, .088, .11); for (const x of [0, .738]) { R('#f4f4f2', x, .30, .262, .28); R(band, x, .505, .262, .010); } }
  // back: name and number, painted upside down on the sheet
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const word = (s, x, y, h, w, fam) => { g.save(); g.translate(x*X, y*X); g.font = `${fam} ${h*X}px "Archivo Narrow", "Arial Narrow", sans-serif`; const m = g.measureText(s).width; if (m > w*X) g.scale(w*X/m, 1); g.lineWidth = h*X*.09; g.strokeStyle = edge; g.fillStyle = ink; g.strokeText(s, 0, 0); g.fillText(s, 0, 0); g.restore(); };
  g.save(); g.translate(.5*X, .29*X); g.rotate(Math.PI); g.translate(-.5*X, -.29*X); word(String(p.num), .5, .305, .165, .2, 700); word(p.n.toUpperCase(), .5, .198, .040, .21, 700); g.restore();
  if (hoop) { word(team.code, .5, .572, .034, .17, 700); word(String(p.num), .5, .645, .098, .16, 700); } else word(String(p.num), .5, .665, .062, .1, 700);
  if (crest && !hoop) { const h = .050*X, w = h*crest.width/crest.height; g.drawImage(crest, .553*X - w/2, .578*X - h/2, w, h); }
  // cloth folds over everything woven, then bare skin and boots on top
  g.globalCompositeOperation = 'multiply'; g.drawImage(A.img.fold, 0, 0, X, X); g.globalCompositeOperation = 'source-over';
  const o = document.createElement('canvas'); o.width = o.height = X; const q = o.getContext('2d'), want = rgb(SKIN[p.skin]), f = want.map((v, i) => v/TONE.skin[i]*[.875, .860, .875][i]), mx = Math.max(1, ...f);
  q.drawImage(A.img.skin, 0, 0, X, X); if (mx > 1) { q.globalCompositeOperation = 'lighter'; q.globalAlpha = Math.min(1, mx - 1); q.drawImage(A.img.skin, 0, 0, X, X); q.globalAlpha = 1; }
  q.globalCompositeOperation = 'multiply'; q.fillStyle = `rgb(${f.map(v => Math.round(v/mx*255))})`; q.fillRect(0, 0, X, X);
  if (gk) { q.fillStyle = '#e9e9e4'; q.globalCompositeOperation = 'source-over'; q.fillRect(0, .80*X, .23*X, .2*X); q.fillRect(.77*X, .80*X, .23*X, .2*X); q.globalCompositeOperation = 'multiply'; q.globalAlpha = .55; q.drawImage(A.img.skin, 0, 0, X, X); q.globalAlpha = 1; }
  if (hoop) both(() => { q.globalCompositeOperation = 'source-over'; });
  if (hoop) { const t = document.createElement('canvas'); t.width = t.height = X; t.getContext('2d').drawImage(o, 0, 0); q.globalCompositeOperation = 'source-over'; for (const s of [0, 1]) q.drawImage(t, s ? .71*X : .03*X, .665*X, .26*X, .05*X, s ? .70*X : 0, .572*X, .30*X, .095*X); q.globalCompositeOperation = 'multiply'; }
  if (hoop) both(() => { g.save(); armPath(); g.clip(); g.drawImage(o, .035*X, .655*X, .19*X, .12*X, .205*X, .29*X, .25*X, .37*X); g.restore(); g.drawImage(o, 0, .235*X, .286*X, .066*X, 0, .305*X, .275*X, .195*X); });
  q.globalCompositeOperation = 'destination-in'; q.drawImage(A.img.skin, 0, 0, X, X); g.drawImage(o, 0, 0);
  q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, X, X); q.drawImage(A.img.boots, 0, 0, X, X); q.globalCompositeOperation = 'multiply'; q.fillStyle = BOOT[p.num % BOOT.length]; q.fillRect(0, 0, X, X); q.globalCompositeOperation = 'destination-in'; q.drawImage(A.img.boots, 0, 0, X, X); g.drawImage(o, 0, 0);
  return c;
}
const BOOT = ['#ffffff', '#3a3b40', '#ff6a3a', '#e6f04a', '#ffffff', '#58c7ff', '#3a3b40'];
function gkKit(n){ const y = n === 2; return { kind:2, c: y ? ['#2c6b57', '#235746', '#e8e4d8', '#2c6b57', '#2c6b57', '#e8e4d8', '#ffffff', '#183d31'] : ['#d9c840', '#c4b434', '#26262b', '#26262b', '#d9c840', '#26262b', '#26262b', '#efe48a'] }; }

/* ---------- which head ---------- */
const HEAD = { 'Messi':3, 'Ronaldinho':1, 'Puyol':6, 'Cruyff':3, 'Iniesta':12, 'Xavi':2, 'Piqué':15, 'Neymar':8, 'Marcelo':5, 'Zidane':13, 'Modrić':4, 'Kroos':14, 'Cristiano':8, 'Bale':4, 'Benzema':7, 'Ramos':16, 'Bergkamp':14, 'Petit':14, 'Pirès':16, 'Ljungberg':10, 'Hakimi':7, 'Ounahi':5, 'Amrabat':13, 'Brahim Díaz':8, 'Bounou':16, 'Dida':11, 'Nesta':4, 'Pirlo':4, 'Maldini':16, 'Beckham':14, 'Rooney':10, 'Cantona':2, 'Scholes':10, 'Gerrard':0, 'Torres':14, 'Salah':5, 'Van Dijk':1, 'Adams':12, 'Koeman':14, 'Dani Alves':7, 'Rivaldo':7, 'LeBron':11, 'Curry':7, 'Durant':11, 'Giannis':11, 'Dončić':0, 'Jokić':15, 'Gilgeous-Alexander':5, 'Edwards':7, 'Wembanyama':1, 'Tatum':7 };
const heads = (p, h) => { const of = a => a.map((_, i) => a[(h + i) % a.length]);
  if ('fg'.includes(p.skin)) return p.vol > 14 ? of([5, 1]) : of([11, 11, 7]);
  if (p.skin === 'e') return p.vol > 14 ? of([5, 1]) : p.vol < 0 ? of([11]) : of([7, 11, 9]);
  if ('ly'.includes(p.hair)) return of([14, 3, 10]);
  if (p.vol < 1) return of([13, 12]);
  if ('cd'.includes(p.skin)) return p.vol > 17 ? of([5, 16, 6]) : of([7, 9, 15, 2, 16, 13, 8, 4]);
  return p.vol > 17 ? of([4, 6, 16]) : of([0, 2, 15, 8, 3, 4, 10, 9]);
}, hash = n => [...n].reduce((a, c) => a*31 + c.charCodeAt(0) >>> 0, 7);
// in one team the same face is given out twice only when there is nothing else left
let GIVEN = null; const give = () => { GIVEN = {}; for (const [id, T] of Object.entries(TEAMS)) { if (id[0] === '_') continue; const n = {}; for (const p of T.players) if (p.n in HEAD) n[HEAD[p.n]] = (n[HEAD[p.n]] || 0) + 1; for (const p of T.players) { if (p.n in HEAD || p.n in GIVEN) { if (p.n in GIVEN) n[GIVEN[p.n]] = (n[GIVEN[p.n]] || 0) + 1; continue; } let b = 0, bs = 99; heads(p, hash(p.n)).forEach((k, i) => { const v = (n[k] || 0) + i*.01 + (k === 9 || k === 13 && p.vol >= 1 ? .95 : 0); if (v < bs) { bs = v; b = k; } }); GIVEN[p.n] = b; n[b] = (n[b] || 0) + 1; } } };
export function headOf(p){ if (!GIVEN) give(); return p.hd ?? HEAD[p.n] ?? GIVEN[p.n] ?? heads(p, hash(p.n))[0]; }
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const REF = [[199,138,110],[168,113,77],[191,131,104],[169,125,101],[178,133,105],[133,89,65],[173,123,95],[176,120,86],[171,118,90],[165,114,75],[203,143,115],[88,55,37],[180,117,91],[181,119,89],[200,148,117],[175,121,99],[172,122,94]], lin = v => (v /= 255) <= .04045 ? v/12.92 : Math.pow((v + .055)/1.055, 2.4); // measured colour of each head's own neck and cheeks (src/tone.py)
const headTone = (k, p) => new T.Color().setRGB(...rgb(SKIN[p.skin]).map((v, i) => Math.min(2.8, Math.max(.12, lin(v*.95)/lin(REF[k][i])))));

/* ---------- pose maths on flat arrays ---------- */
const qm = (o, i, a, j, b, k) => { const ax=a[j], ay=a[j+1], az=a[j+2], aw=a[j+3], bx=b[k], by=b[k+1], bz=b[k+2], bw=b[k+3]; o[i]=ax*bw+aw*bx+ay*bz-az*by; o[i+1]=ay*bw+aw*by+az*bx-ax*bz; o[i+2]=az*bw+aw*bz+ax*by-ay*bx; o[i+3]=aw*bw-ax*bx-ay*by-az*bz; };
const rot = (o, i, q, j, v) => { const x=q[j], y=q[j+1], z=q[j+2], w=q[j+3], tx=2*(y*v[2]-z*v[1]), ty=2*(z*v[0]-x*v[2]), tz=2*(x*v[1]-y*v[0]); o[i]=v[0]+w*tx+y*tz-z*ty; o[i+1]=v[1]+w*ty+z*tx-x*tz; o[i+2]=v[2]+w*tz+x*ty-y*tx; };
const tq = new Float64Array(4), tr = new Float64Array(4), tv = new Float64Array(3);
const arc = (a, b) => { const la = Math.hypot(...a) || 1, lb = Math.hypot(...b) || 1; let x = a[1]*b[2]-a[2]*b[1], y = a[2]*b[0]-a[0]*b[2], z = a[0]*b[1]-a[1]*b[0], w = la*lb + a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; const l = Math.hypot(x, y, z, w) || 1; return [x/l, y/l, z/l, w/l]; };
export class Pose {
  constructor(){ this.q = new Float32Array(NJ*4); this.root = new Float32Array(3); this.G = new Float64Array(NJ*4); this.P = new Float64Array(NJ*3); this.w = 0; }
  begin(){ this.q.fill(0); this.root.fill(0); this.w = 0; }
  add(name, t, w){ // t in frames (30 a second)
    if (w <= .001) return; const c = A.clip[name], n = c.n; if (c.loop) { t %= n - 1; if (t < 0) t += n - 1; } else t = Math.max(0, Math.min(n - 1.001, t));
    const i = Math.floor(t), f = t - i, a = i*NJ*4, b = Math.min(n - 1, i + 1)*NJ*4, Q = this.q;
    for (let k = 0; k < NJ*4; k += 4) {
      let d = 0; for (let m = 0; m < 4; m++) d += Q[k+m]*c.q[a+k+m]; const s = (d < 0 ? -1 : 1)*w/32767;
      for (let m = 0; m < 4; m++) Q[k+m] += (c.q[a+k+m]*(1 - f) + c.q[b+k+m]*f)*s; }
    for (let m = 0; m < 3; m++) this.root[m] += (c.root[i*3+m]*(1 - f) + c.root[Math.min(n - 1, i + 1)*3+m]*f)*w;
    this.w += w;
  }
  end(){ const Q = this.q; for (let k = 0; k < NJ*4; k += 4) { const l = Math.hypot(Q[k], Q[k+1], Q[k+2], Q[k+3]) || 1; Q[k]/=l; Q[k+1]/=l; Q[k+2]/=l; Q[k+3]/=l; } if (this.w) for (let m = 0; m < 3; m++) this.root[m] /= this.w; }
  mix(from, w){ const Q = this.q, F = from.q; for (let k = 0; k < NJ*4; k += 4) { let d = 0; for (let m = 0; m < 4; m++) d += Q[k+m]*F[k+m]; const s = d < 0 ? -w : w; for (let m = 0; m < 4; m++) Q[k+m] = Q[k+m]*(1 - w) + F[k+m]*s; const l = Math.hypot(Q[k], Q[k+1], Q[k+2], Q[k+3]) || 1; for (let m = 0; m < 4; m++) Q[k+m] /= l; } for (let m = 0; m < 3; m++) this.root[m] = this.root[m]*(1 - w) + from.root[m]*w; }
  copy(p){ this.q.set(p.q); this.root.set(p.root); }
  turn(j, x, y, z, pre = 1){ // extra rotation (radians, small-ish) in the parent's frame
    const a = Math.hypot(x, y, z); if (a < 1e-5) return; const s = Math.sin(a/2)/a; tr[0]=x*s; tr[1]=y*s; tr[2]=z*s; tr[3]=Math.cos(a/2);
    pre ? qm(tq, 0, tr, 0, this.q, j*4) : qm(tq, 0, this.q, j*4, tr, 0); for (let m = 0; m < 4; m++) this.q[j*4+m] = tq[m]; }
  fk(from = 0){ const { q, G, P } = this; if (!from) { for (let m = 0; m < 4; m++) G[m] = q[m]; for (let m = 0; m < 3; m++) P[m] = this.root[m]; from = 1; }
    for (let j = from; j < NJ; j++) { const p = PAR[j]; qm(G, j*4, G, p*4, q, j*4); rot(tv, 0, G, p*4, OFF[j]); for (let m = 0; m < 3; m++) P[j*3+m] = P[p*3+m] + tv[m]; } }
  at(j){ return [this.P[j*3], this.P[j*3+1], this.P[j*3+2]]; }
  spinG(j, r){ // rotate joint j by world rotation r, keep the parent, then refresh below it
    qm(tq, 0, r, 0, this.G, j*4); const p = PAR[j], inv = [-this.G[p*4], -this.G[p*4+1], -this.G[p*4+2], this.G[p*4+3]]; qm(tr, 0, inv, 0, tq, 0); for (let m = 0; m < 4; m++) this.q[j*4+m] = tr[m]; }
  reach(a, target, w = 1, pole = null){ // two-bone IK: a = thigh or upper arm; end joint keeps its own direction
    if (w <= .001) return; const b = a + 1, c = a + 2, pa = this.at(a), pb = this.at(b), pc = this.at(c), endG = this.G.slice(c*4, c*4 + 4), sub = (x, y) => [x[0]-y[0], x[1]-y[1], x[2]-y[2]];
    const t = pc.map((v, i) => v + (target[i] - v)*w), l1 = Math.hypot(...sub(pb, pa)), l2 = Math.hypot(...sub(pc, pb)), d = sub(t, pa), D0 = Math.hypot(...d) || 1e-6, D = Math.min(l1 + l2 - .004, Math.max(Math.abs(l1 - l2) + .02, D0)), u = d.map(v => v/D0);
    let k = pole || sub(pb, pa), h = k[0]*u[0]+k[1]*u[1]+k[2]*u[2]; k = k.map((v, i) => v - u[i]*h); let kl = Math.hypot(...k); if (kl < 1e-3) { k = [0, 0, a > 13 ? 1 : -1]; h = k[2]*u[2]; k = k.map((v, i) => v - u[i]*h); kl = Math.hypot(...k) || 1; } k = k.map(v => v/kl);
    const x = (l1*l1 - l2*l2 + D*D)/(2*D), y = Math.sqrt(Math.max(0, l1*l1 - x*x)), kn = pa.map((v, i) => v + u[i]*x + k[i]*y), en = pa.map((v, i) => v + u[i]*D);
    this.spinG(a, arc(sub(pb, pa), sub(kn, pa))); this.fk(a); this.spinG(b, arc(sub(this.at(c), this.at(b)), sub(en, this.at(b)))); this.fk(b);
    const inv = [-this.G[b*4], -this.G[b*4+1], -this.G[b*4+2], this.G[b*4+3]]; qm(tr, 0, inv, 0, endG, 0); for (let m = 0; m < 4; m++) this.q[c*4+m] = tr[m]; this.fk(c); }
}

/* ---------- one scan, many men: jaw, length, nose, width, brow, and a beard that grows where beards grow ---------- */
const SHAPE = `uniform vec4 fa;uniform vec4 fb;varying vec3 vF;
vec3 shapeFace(vec3 p){float d=p.y-1.665,f=smoothstep(-.02,.07,p.z),n=exp(-(p.x*p.x/.00026+(d+.004)*(d+.004)/.0006));
float jaw=smoothstep(.0,-.065,d)*smoothstep(-.135,-.085,d)*f,top=smoothstep(-.10,-.02,d);
p.x*=1.+fa.x*.15*jaw+fa.w*.065*top+n*fb.x*.32;p.y+=(-fa.y*.013*smoothstep(-.012,-.075,d)*smoothstep(-.145,-.09,d)+fb.y*.012*smoothstep(.06,.15,d))*f;
p.z+=fa.z*.011*n*f+fb.z*.0055*exp(-(d-.052)*(d-.052)/.00022)*f*smoothstep(.075,.03,abs(p.x))+fb.w*.007*exp(-(p.x*p.x/.0006+(d+.082)*(d+.082)/.0003))*f;return p;}`;
const BEARD = `uniform vec4 bd;varying vec3 vF;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
const GROW = `#include <map_fragment>
if(bd.w>.01){float d=vF.y-1.665,x=abs(vF.x),e=(n2(vF.xy*340.)-.5)*.010,ck=mix(-.056,.004,smoothstep(.030,.070,x))+e,
m=smoothstep(ck+.012,ck-.014,d)*smoothstep(-.112,-.078,d+e)*smoothstep(.010,.055,vF.z)*mix(1.,.62,smoothstep(.045,.07,x));
float mo=.86*smoothstep(.034,.020,x+e*.6)*smoothstep(-.016,-.026,d+e*.25)*smoothstep(-.066,-.040,d);m=max(m,mo);
vec2 l=vec2(x/.0235,(d+.0385)/.0078);m*=smoothstep(.85,1.45,length(l))*(1.-.45*smoothstep(.006,.0,abs(d+.052))*smoothstep(.016,.007,x));
float st=n2(vec2(vF.x*900.+vF.z*500.,vF.y*420.))*.5+n2(vF.xy*vec2(420.,200.))*.5,k=clamp(m*mix(.34,.80,bd.w)*smoothstep(0.,.25,bd.w)*(.72+.56*st),0.,.86);
diffuseColor.rgb=mix(diffuseColor.rgb,min(diffuseColor.rgb,bd.rgb*(.7+1.1*st)+diffuseColor.rgb*.10),k);}`;
const HAIRC = { k:[.016, .012, .010], d:[.035, .022, .014], b:[.075, .042, .022], r:[.16, .060, .022], l:[.26, .17, .075], y:[.36, .25, .11], g:[.30, .29, .28] };
export function faceOf(p){ if (p.fc) return p.fc; let h = [...p.n + (p.me ? '' : p.num)].reduce((a, c) => a*33 + c.charCodeAt(0) >>> 0, 5381); const R = () => { h = Math.imul(h ^ h >>> 15, 2246822519) + 0x9e3779b9 >>> 0; h ^= h >>> 13; return (h >>> 0)/4294967296; }, G = () => (R() + R() + R() - 1.5)*1.25; return p.me ? [0, 0, 0, 0, 0, 0, 0, 0] : [G(), G(), G(), G(), G(), G(), G(), G()]; }

/* ---------- a person in the scene ---------- */
export class Human {
  constructor(){
    const bones = J.map(() => new T.Bone()); bones.forEach((b, i) => { if (i) bones[PAR[i]].add(b); b.position.set(...(i ? OFF[i] : J[0])); b.matrixAutoUpdate = true; });
    this.bones = bones; this.g = new T.Group(); this.g.add(bones[0]); this.skel = new T.Skeleton(bones, J.map(p => new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2])));
    this.body = this.mesh(geo('body'), this.mb = new T.MeshStandardMaterial({ normalMap:A.norm, roughnessMap:A.rough, roughness:1, envMapIntensity:1 }));
    this.cut = { value:0 }; this.mb.onBeforeCompile = s => { s.uniforms.cut = this.cut; s.vertexShader = 'varying vec3 vBd;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvBd=position;'); s.fragmentShader = 'uniform float cut;varying vec3 vBd;\n' + s.fragmentShader.replace('#include <map_fragment>', 'if(cut>0.&&(abs(vBd.x)<cut&&vBd.y>.98||cut>5.&&abs(vBd.x)>.29||cut>10.&&vBd.y>.155)) discard;\n#include <map_fragment>'); }; this.head = this.mesh(geo('h0'), this.mh = new T.MeshStandardMaterial({ roughness:.58 })); this.hair = this.mesh(geo('h1o'), this.mo = new T.MeshStandardMaterial({ roughness:.75, alphaTest:.45, side:T.DoubleSide })); this.hair.visible = false; this.pose = new Pose();
    this.fa = { value:new T.Vector4() }; this.fb = { value:new T.Vector4() }; this.bd = { value:new T.Vector4() };
    this.mh.onBeforeCompile = s => { Object.assign(s.uniforms, { fa:this.fa, fb:this.fb, bd:this.bd }); s.vertexShader = SHAPE + '\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvF=position;transformed=shapeFace(transformed);'); s.fragmentShader = BEARD + '\n' + s.fragmentShader.replace('#include <map_fragment>', GROW); };
    this.mo.onBeforeCompile = s => { Object.assign(s.uniforms, { fa:this.fa, fb:this.fb }); s.vertexShader = SHAPE + '\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvF=position;transformed=shapeFace(transformed);'); };
  }
  mesh(g, m){ const s = new T.SkinnedMesh(g, m); s.bind(this.skel, new T.Matrix4()); s.castShadow = true; s.receiveShadow = true; s.frustumCulled = false; this.g.add(s); return s; }
  async dress(p, team, side, crest, gk, lite, hoop){
    const key = p.n + team.code + side + (gk ? 'g' + gk : '') + (lite ? 'l' : '') + (hoop ? 'b' : '') + (p.me ? [p.num, p.skin, p.hd, p.h, p.beard, p.fc].join() : ''); if (this.key === key) return; this.key = key; this.p = p;
    this.mb.map?.dispose(); this.mb.map = tex(kitCanvas(p, team[side], crest, gk, lite ? 512 : 1024, hoop, team), 1, 8); this.mb.needsUpdate = true;
    const k = headOf(p), o = `h${k}o` in PP.parts, [m, n, op] = await Promise.all([img(`a/h${k}.webp`), img(`a/h${k}n.webp`), o ? img(`a/h${k}o.webp`) : null]); if (this.key !== key) return;
    const share = (i, s) => { if (!lite) return i._t || (i._t = tex(i, s)); if (i._l) return i._l; const c = document.createElement('canvas'); c.width = c.height = 512; c.getContext('2d').drawImage(i, 0, 0, 512, 512); return i._l = tex(c, s); }; this.lite = lite; this.low = !!lite; this.k = k; this.body.geometry = hoop ? hoopGeo() : geo(lite ? 'bodyl' : 'body'); this.hoop = hoop; const nm = hoop ? hoopNorm() : A.norm; if (this.mb.normalMap !== nm) { this.mb.normalMap = nm; this.mb.needsUpdate = true; } this.head.geometry = geo('h' + k + (lite ? 'l' : '')); this.mh.map = share(m, 1); this.mh.normalMap = share(n, 0); this.mh.color.copy(headTone(k, p)); this.mh.needsUpdate = true;
    this.hasHair = !!o; this.hair.visible = !!o; if (o) { this.hair.geometry = geo(`h${k}o`); this.mo.map = share(op, 1); this.mo.needsUpdate = true; this.mo.color.copy(this.mh.color); }
    const F = faceOf(p); this.fa.value.set(F[0], F[1], F[2], F[3]); this.fb.value.set(F[4], F[5], F[6], F[7]); this.bd.value.set(...(HAIRC[p.hair] || HAIRC.k), clamp01((p.beard || 0)/70)); this.g.scale.setScalar(p.h/181*(1.0));
  }
  shade(k){ if (this.sk === k && this.sh === this.key) return; if (this.sh !== this.key) { this.sh = this.key; this.tone = this.mh.color.clone(); } this.sk = k; this.mb.color.setScalar(k); this.mh.color.copy(this.tone).multiplyScalar(k); this.mo.color.copy(this.mh.color); }
  full(on){ if (this.hoop) return; const l = this.lite && !on; if (this.k == null || this.low === l) return; this.low = l; this.body.geometry = geo(l ? 'bodyl' : 'body'); this.head.geometry = geo('h' + this.k + (l ? 'l' : '')); }
  write(P = this.pose){ const b = this.bones, q = P.q; b[0].position.set(P.root[0], P.root[1], P.root[2]); for (let j = 0; j < NJ; j++) b[j].quaternion.set(q[j*4], q[j*4+1], q[j*4+2], q[j*4+3]); }
}
