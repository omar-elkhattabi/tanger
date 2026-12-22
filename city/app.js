import { GROUPS, DISTRICTS, TOKEN } from './places.js';
import { GROUND, ROOF, DETAIL, TREE, WALL, SKY } from './shaders.js';
const C = Cesium, $ = id => document.getElementById(id), C3 = C.Cartesian3, rad = C.Math.toRadians, V3 = C.UniformType.VEC3, F = C.UniformType.FLOAT;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mobile = /iPhone|iPad|Android/.test(navigator.userAgent) || matchMedia('(max-width:700px)').matches;
const HI = !mobile, opt = new URLSearchParams(location.search);
C.Ion.defaultAccessToken = TOKEN;
const viewer = new C.Viewer('map', { globe: false, baseLayer: false, animation: false, timeline: false, baseLayerPicker: false, geocoder: false, homeButton: false, sceneModePicker: false, navigationHelpButton: false,
  fullscreenButton: false, infoBox: false, selectionIndicator: false, skyBox: false, skyAtmosphere: false, requestRenderMode: true, maximumRenderTimeChange: Infinity, msaaSamples: HI ? 4 : 1, contextOptions: { webgl: { powerPreference: 'high-performance', alpha: false } } });
const scene = viewer.scene, cam = scene.camera, ctl = scene.screenSpaceCameraController; window.__v = viewer;
scene.fog.enabled = false; scene.highDynamicRange = false; if (scene.sun) scene.sun.show = false; if (scene.moon) scene.moon.show = false; scene.backgroundColor = new C.Color(0, 0, 0, 0);
scene.postProcessStages.fxaa.enabled = !HI; cam.frustum.fov = rad(mobile ? 58 : 52);
let scale = Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2) / (devicePixelRatio || 1); viewer.resolutionScale = scale;
ctl.minimumZoomDistance = 18; ctl.maximumZoomDistance = 14000; ctl.inertiaSpin = .93; ctl.inertiaTranslate = .93; ctl.inertiaZoom = .85; ctl.maximumTiltAngle = rad(88);
viewer.screenSpaceEventHandler.removeInputAction(C.ScreenSpaceEventType.LEFT_DOUBLE_CLICK); viewer.screenSpaceEventHandler.removeInputAction(C.ScreenSpaceEventType.LEFT_CLICK);

// ---- the local frame: metres east, north and up from the medina
const O = C3.fromDegrees(-5.8110, 35.7860, 0), E2F = C.Transforms.eastNorthUpToFixedFrame(O), F2E = C.Matrix4.inverseTransformation(E2F, new C.Matrix4());
const toFixed = (e, n, u) => C.Matrix4.multiplyByPoint(E2F, new C3(e, n, u), new C3());

// ---- light through the day. keys by the sun's height in degrees
const K = [   // elev, sun, ambient, ground bounce, zenith, horizon, glow, exposure, haze, night
  [-20, [0, 0, 0], [.013, .020, .042], [.007, .008, .013], [.010, .018, .045], [.050, .058, .085], [0, 0, 0], 1.25, .00005, 1],
  [-9, [0, 0, 0], [.026, .042, .090], [.012, .014, .022], [.030, .065, .175], [.200, .170, .200], [.16, .07, .04], 1.20, .00006, 1],
  [-3, [.10, .03, .01], [.110, .130, .220], [.040, .038, .044], [.060, .130, .340], [.360, .230, .270], [1.25, .34, .07], 1.05, .00008, .75],
  [1.5, [1.75, .64, .19], [.235, .255, .360], [.100, .080, .068], [.090, .210, .520], [.470, .330, .330], [2.10, .66, .13], .86, .00008, .20],
  [7, [3.05, 1.68, .78], [.300, .370, .510], [.170, .135, .105], [.085, .255, .660], [.400, .530, .760], [1.25, .58, .23], .84, .00007, 0],
  [18, [3.45, 2.62, 1.78], [.330, .465, .670], [.240, .205, .160], [.065, .255, .720], [.340, .560, .880], [.55, .36, .20], .76, .00005, 0],
  [45, [3.80, 3.38, 2.80], [.370, .540, .790], [.300, .270, .220], [.045, .220, .690], [.300, .550, .900], [.24, .21, .17], .70, .00004, 0],
  [75, [3.90, 3.55, 3.02], [.380, .560, .820], [.310, .280, .230], [.040, .205, .660], [.290, .540, .900], [.18, .17, .15], .68, .00004, 0]];
const L = { sun: new C3(0, 0, 1), sunc: new C3(), amb: new C3(), gnd: new C3(), zen: new C3(), hor: new C3(), glow: new C3(), expo: 1, haze: .00006, night: 0, lit: .3, dark: .4, hour: 18.6, t: 0, elev: 0 };
const r2n = new C.Matrix3(), lightDir = new C3();
function setHour(h) {
  L.hour = h; const la = rad(35.786), dec = rad(11), ha = rad((h - 13.38) * 15);                    // late April, Morocco time
  const e = -Math.cos(dec) * Math.sin(ha), u = Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha), n = Math.cos(la) * Math.sin(dec) - Math.sin(la) * Math.cos(dec) * Math.cos(ha);
  C3.fromElements(e, n, u, L.sun); const el = L.elev = C.Math.toDegrees(Math.asin(u)); let i = 0; while (i < K.length - 2 && el > K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], t = Math.min(1, Math.max(0, (el - a[0]) / (b[0] - a[0]))), mx = (k, o) => C3.fromElements(...[0, 1, 2].map(j => a[k][j] + (b[k][j] - a[k][j]) * t), o), m1 = k => a[k] + (b[k] - a[k]) * t;
  mx(1, L.sunc); mx(2, L.amb); mx(3, L.gnd); mx(4, L.zen); mx(5, L.hor); mx(6, L.glow); L.expo = m1(7); L.haze = m1(8); L.night = m1(9);
  const hh = ((h % 24) + 24) % 24; L.lit = hh > 17 ? .48 - .30 * Math.max(0, hh - 21.5) / 2.5 : hh < 5 ? .10 : .22;
  const s = L.sunc.x * Math.max(u, .12) + .001; L.dark = Math.max(.30, Math.min(.92, (L.amb.y * 1.15) / (L.amb.y * 1.15 + s) + .06)); if (el < 1) L.dark = L.dark + (1 - L.dark) * Math.min(1, 1 - el);
  const d = u > .05 ? L.sun : new C3(e, n, .05); C.Matrix4.multiplyByPointAsVector(E2F, d, lightDir); C3.normalize(lightDir, lightDir); C3.negate(lightDir, lightDir);
  scene.light = new C.DirectionalLight({ direction: C3.clone(lightDir), intensity: 2 }); scene.shadowMap.enabled = shadows && el > 1; scene.shadowMap.darkness = L.dark;
  wake(1200); }
const NAMES = { u_sun: ['sun', V3], u_sunc: ['sunc', V3], u_amb: ['amb', V3], u_gnd: ['gnd', V3], u_zen: ['zen', V3], u_hor: ['hor', V3], u_glow: ['glow', V3], u_expo: ['expo', F], u_haze: ['haze', F], u_time: ['t', F], u_night: ['night', F], u_lit: ['lit', F], u_dark: ['dark', F] };
const shaders = []; let shadows = !opt.has('flat'), seaH = 41.6;
const tex = (f, o = {}) => new C.TextureUniform({ url: 'city/' + f, repeat: false, minificationFilter: C.TextureMinificationFilter.LINEAR_MIPMAP_LINEAR, magnificationFilter: C.TextureMagnificationFilter.LINEAR, maximumAnisotropy: HI ? 8 : 4, ...o });
const S2 = C.UniformType.SAMPLER_2D;
function mk(fs, extra = {}) {
  const u = { u_e2n: { type: C.UniformType.MAT4, value: C.Matrix4.clone(C.Matrix4.IDENTITY) }, u_cam: { type: V3, value: new C3() }, u_shad: { type: F, value: 1 }, u_seaH: { type: F, value: seaH }, u_city: { type: S2, value: tex(HI ? 'city.webp' : 'city_m.webp') }, ...extra };
  for (const k in NAMES) u[k] = { type: NAMES[k][1], value: L[NAMES[k][0]] };
  const s = new C.CustomShader({ lightingModel: C.LightingModel.UNLIT, uniforms: u, fragmentShaderText: fs }); shaders.push(s); return s; }
const e2n = new C.Matrix4(), camN = new C3(), r3 = new C.Matrix3();
scene.preRender.addEventListener(() => {
  C.Matrix4.multiplyTransformation(F2E, cam.inverseViewMatrix, e2n); C.Matrix4.getTranslation(e2n, camN); C.Matrix4.getMatrix3(e2n, r2n);
  for (const s of shaders) { s.setUniform('u_e2n', e2n); s.setUniform('u_cam', camN); s.setUniform('u_shad', scene.shadowMap.enabled ? 1 : 0); s.setUniform('u_seaH', seaH); for (const k in NAMES) s.setUniform(k, L[NAMES[k][0]]); } });

// ---- shadows that follow the camera
const sm = scene.shadowMap; sm.softShadows = HI; sm.size = HI ? 2048 : 1024; sm.maximumDistance = HI ? 2600 : 1300; sm.fadingEnabled = true; sm.normalOffset = true; Object.assign(sm._primitiveBias, { polygonOffsetFactor: 2.2, polygonOffsetUnits: 6, normalOffsetScale: 1.6, depthBias: .00012 });
const tanV = new C.Cartesian2(); const skyU = { u_r2n: () => r2n, u_tan: () => { const t = Math.tan(cam.frustum.fovy / 2); return C.Cartesian2.fromElements(t * cam.frustum.aspectRatio, t, tanV); }, u_shad: () => 0 }; for (const k in NAMES) if (k !== 'u_lit') skyU[k] = () => L[NAMES[k][0]];
scene.postProcessStages.add(new C.PostProcessStage({ fragmentShader: SKY, uniforms: skyU }));

// ---- frame loop: runs while something moves; the sea keeps breathing
let until = 0, last = performance.now(), slow = 0, frames = 0; const wake = ms => { until = Math.max(until, performance.now() + ms); };
const still = opt.has('still');
function tick(now) { requestAnimationFrame(tick); const dt = Math.min(.1, (now - last) / 1000); if (document.hidden) { last = now; return; } if (now > until && now - last < 48) return; last = now; if (still) return; L.t += dt; life(dt); if (orbit) turn(dt); scene.requestRender();
  if (now < until && ready) { frames++; slow = slow * .96 + dt * .04; if (frames > 90 && slow > .042) { frames = 0; slow = .02; ease(); } } }
let step = 0; function ease() { step++; if (step === 1) { sm.maximumDistance *= .6; viewer.resolutionScale = scale * .85; } else if (step === 2) { shadows = false; setHour(L.hour); } else if (step === 3) viewer.resolutionScale = scale * .7; }
cam.percentageChanged = .001; cam.changed.addEventListener(() => wake(400)); for (const e of ['pointerdown', 'pointermove', 'wheel', 'touchmove']) $('map').addEventListener(e, () => wake(1500), { passive: true });

// ---- traffic and street lamps after dark
let cars = [], carPts, lampPts; const pv = new C3();
async function loadLife() { const d = await (await fetch('city/life.json')).json(); lampPts = scene.primitives.add(new C.PointPrimitiveCollection({ modelMatrix: E2F })); carPts = scene.primitives.add(new C.PointPrimitiveCollection({ modelMatrix: E2F, blendOption: C.BlendOption.TRANSLUCENT }));
  const near = new C.NearFarScalar(120, 2.2, 5000, .35), fadeL = new C.NearFarScalar(200, .95, 7000, .25);
  for (let i = 0; i < d.l.length; i += 3) lampPts.add({ position: new C3(d.l[i] / 10, d.l[i + 1] / 10, d.l[i + 2] / 10), color: C.Color.fromBytes(255, 196, 128, 255), pixelSize: 3.2, scaleByDistance: near, translucencyByDistance: fadeL });
  const R = d.r.map(([one, a]) => { const p = []; for (let i = 0; i < a.length; i += 3) p.push([a[i] / 10, a[i + 1] / 10, a[i + 2] / 10 + 1.2]); const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { one, p, s, len: s[s.length - 1] }; });
  const tot = R.reduce((a, r) => a + r.len, 0), N = HI ? 900 : 420;
  for (const r of R) { const n = Math.round(r.len / tot * N + Math.random() * .6); for (let i = 0; i < n; i++) { const dir = r.one || Math.random() < .5 ? 1 : -1;
    cars.push({ r, dir, x: Math.random() * r.len, v: 7 + Math.random() * 8, h: carPts.add({ color: C.Color.fromBytes(255, 244, 222, 255), pixelSize: 3.4, scaleByDistance: near, translucencyByDistance: fadeL }), b: carPts.add({ color: C.Color.fromBytes(255, 48, 30, 255), pixelSize: 2.8, scaleByDistance: near, translucencyByDistance: fadeL }) }); } }
  life(0); }
const put = (r, x, off, pt) => { x = Math.min(r.len, Math.max(0, x)); let i = 1; while (i < r.s.length - 1 && r.s[i] < x) i++; const a = r.p[i - 1], b = r.p[i], g = r.s[i] - r.s[i - 1] || 1, t = (x - r.s[i - 1]) / g, nx = -(b[1] - a[1]) / g, ny = (b[0] - a[0]) / g; pv.x = a[0] + (b[0] - a[0]) * t + nx * off; pv.y = a[1] + (b[1] - a[1]) * t + ny * off; pv.z = a[2] + (b[2] - a[2]) * t; pt.position = pv; };
function life(dt) { if (!carPts) return; const on = L.night > .3; carPts.show = lampPts.show = on; if (!on) return; for (const c of cars) { c.x += c.v * dt * c.dir; if (c.x > c.r.len) c.x -= c.r.len; else if (c.x < 0) c.x += c.r.len; const o = c.r.one ? 0 : -3.2 * c.dir; put(c.r, c.x, o, c.h); put(c.r, c.x - 4.5 * c.dir, o, c.b); } }

// ---- flights: arrive low, then drift slowly round the place until touched
let orbit = null, ready = false; const stop = () => { orbit = null; }; for (const e of ['pointerdown', 'wheel']) $('map').addEventListener(e, stop, { passive: true });
function turn(dt) { orbit.a += dt * .035; cam.lookAt(orbit.c, new C.HeadingPitchRange(orbit.a, orbit.p, orbit.r)); cam.lookAtTransform(C.Matrix4.IDENTITY); wake(200); }
function groundH(la, lo) { try { const c = C.Cartographic.fromDegrees(lo, la); const h = scene.sampleHeight(c); return isFinite(h) && h > 20 && h < 400 ? h : null; } catch (e) { return null; } }
function visit(la, lo, d, hd) { stop(); const k = la.toFixed(5) + ',' + lo.toFixed(5), h = HT[k] ?? groundH(la, lo) ?? 75, c = C3.fromDegrees(lo, la, h + 6), r = Math.min(d, 2600) * .82, p = rad(d > 900 ? -20 : -24), a = hd ?? cam.heading;
  document.body.classList.add('moving'); wake(6000); cam.flyToBoundingSphere(new C.BoundingSphere(c, 1), { offset: new C.HeadingPitchRange(a, p, r), duration: opt.has('still') ? 0 : 4.2, easingFunction: C.EasingFunction.QUINTIC_IN_OUT, maximumHeight: 1600, complete: () => { document.body.classList.remove('moving'); orbit = { c, p, r, a }; wake(500); }, cancel: () => document.body.classList.remove('moving') }); }
const HT = {};

// ---- names
const LB = [], box = $('labels'); const addL = (t, la, lo, k, u) => { const el = document.createElement('div'); el.className = 'lb ' + k; el.textContent = t; box.appendChild(el); LB.push({ el, la, lo, k, w: 0, u, pos: C3.fromDegrees(lo, la, 90) }); };
const dn = new Set(DISTRICTS.map(d => d[0])); DISTRICTS.forEach(d => addL(d[0], d[2], d[3], 'pl', 75)); GROUPS.forEach(g => g[1].forEach(p => { if (!dn.has(p[0]) && p[4] < 700) addL(p[0].replace(/ \(.*/, ''), p[2], p[3], 'lm', 12); }));
async function settle() { const all = [...LB]; try { const got = await scene.sampleHeightMostDetailed(all.map(l => C.Cartographic.fromDegrees(l.lo, l.la)), [], 1.5); got.forEach((c, i) => { if (c && isFinite(c.height)) { all[i].pos = C3.fromDegrees(all[i].lo, all[i].la, c.height + all[i].u); HT[all[i].la.toFixed(5) + ',' + all[i].lo.toFixed(5)] = c.height; } }); } catch (e) {} wake(300); }
const s2 = new C.Cartesian2(), dv = new C3(); let lt = 0;
scene.postRender.addEventListener(() => { $('needle').style.transform = 'rotate(' + -cam.heading + 'rad)'; const W = innerWidth, H = innerHeight, used = [];
  const o = LB.map(l => ({ l, d: C3.distance(cam.positionWC, l.pos) })).sort((a, b) => (a.l.k === b.l.k ? a.d - b.d : a.l.k === 'lm' ? -1 : 1));
  for (const { l, d } of o) { let on = l.k === 'lm' ? d < 1500 : d > 1100 && d < 8000; C3.subtract(l.pos, cam.positionWC, dv); if (C3.dot(dv, cam.directionWC) < 0) on = false; const p = on && C.SceneTransforms.worldToWindowCoordinates(scene, l.pos, s2);
    if (p) { l.w = l.w || l.el.offsetWidth; const x = p.x, y = p.y - (l.k === 'lm' ? 46 : 12), b = [x - l.w / 2 - 8, y - 6, x + l.w / 2 + 8, y + 26]; on = b[0] > 0 && b[2] < W && b[1] > 84 && b[3] < H - 110 && !used.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]); if (on) { used.push(b); l.el.style.transform = `translate(${(x - l.w / 2).toFixed(1)}px,${y.toFixed(1)}px)`; } } else on = false;
    l.el.classList.toggle('on', on); } });

// ---- time of day
const T = $('time'), cv = T.querySelector('canvas'); const X = h => (h - 4) / 20;                              // the strip runs 04:00 to 24:00
function drawTime() { const w = T.clientWidth, h = T.clientHeight, r = Math.min(3, devicePixelRatio || 1); if (cv.width !== w * r) { cv.width = w * r; cv.height = h * r; } const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); const hz = h * .62, elev = q => { const la = rad(35.786), dec = rad(11), ha = rad((q - 13.38) * 15); return Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha); }, y = q => hz - elev(q) * h * (elev(q) > 0 ? .52 : .40);
  g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(0, hz); g.lineTo(w, hz); g.stroke(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.85)'; g.beginPath(); for (let i = 0; i <= 80; i++) { const q = 4 + 20 * i / 80; g[i ? 'lineTo' : 'moveTo'](8 + (w - 16) * i / 80, y(q)); } g.stroke();
  const x = 8 + (w - 16) * X(L.hour), yy = y(L.hour); g.beginPath(); g.arc(x, yy, 9, 0, 7); g.fillStyle = L.elev > 0 ? '#ffd27a' : '#cfe0ff'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(11,17,24,.55)'; g.stroke();
  const m = Math.round(L.hour * 60 / 5) * 5, s = String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); $('hour').textContent = s; $('hour').style.left = Math.min(w - 20, Math.max(20, x)) + 'px'; T.setAttribute('aria-valuenow', L.hour.toFixed(2)); T.setAttribute('aria-valuetext', s); }
const goto = h => { setHour(Math.min(24, Math.max(4, h))); drawTime(); }; let drag = false; const at = e => { const b = T.getBoundingClientRect(); goto(4 + 20 * (e.clientX - b.left - 8) / (b.width - 16)); };
T.addEventListener('pointerdown', e => { drag = true; T.setPointerCapture(e.pointerId); at(e); }); T.addEventListener('pointermove', e => drag && at(e)); for (const e of ['pointerup', 'pointercancel']) T.addEventListener(e, () => { drag = false; });
T.addEventListener('keydown', e => { const d = { ArrowRight: .25, ArrowLeft: -.25, ArrowUp: 1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); goto(L.hour + d); } }); addEventListener('resize', () => { drawTime(); wake(500); });

// ---- places
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function list(f = '') { const k = norm(f.trim()); let h = ''; for (const [g, it] of GROUPS) { const m = it.filter(i => !k || norm(i[0]).includes(k) || i[1].includes(f.trim())); if (m.length) h += '<h3>' + esc(g) + '</h3>' + m.map(i => `<button data-p="${i[2]},${i[3]},${i[4]}"><span>${esc(i[0])}</span><span lang="ar">${esc(i[1])}</span></button>`).join(''); } $('list').innerHTML = h || '<h3>Nothing found</h3>'; }
list(); $('q').addEventListener('input', e => list(e.target.value)); const sheet = $('sheet'), show = v => { sheet.classList.toggle('on', v); if (!v) $('q').blur(); }; $('open').onclick = () => show(!sheet.classList.contains('on')); $('shut').onclick = () => show(false); $('map').addEventListener('pointerdown', () => show(false)); addEventListener('keydown', e => e.key === 'Escape' && show(false));
$('list').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; show(false); visit(...b.dataset.p.split(',').map(Number)); });
const mid = () => { try { const p = scene.pickPosition(new C.Cartesian2(innerWidth / 2, innerHeight / 2)); return p && C3.distance(p, cam.positionWC) < 2e4 ? p : null; } catch (e) { return null; } }, zoom = k => { stop(); const c = mid(), d = c ? C3.distance(c, cam.positionWC) : 600; wake(900); cam.flyTo({ destination: C3.add(cam.positionWC, C3.multiplyByScalar(cam.directionWC, d * k, new C3()), new C3()), orientation: { heading: cam.heading, pitch: cam.pitch, roll: 0 }, duration: .6 }); };
$('zin').onclick = () => zoom(.4); $('zout').onclick = () => zoom(-.6); $('north').onclick = () => { stop(); wake(1200); const c = mid(); if (!c) return cam.flyTo({ destination: cam.positionWC, orientation: { heading: 0, pitch: cam.pitch, roll: 0 }, duration: .8 }); cam.flyToBoundingSphere(new C.BoundingSphere(c, 1), { offset: new C.HeadingPitchRange(0, cam.pitch, C3.distance(c, cam.positionWC)), duration: .9 }); };

// ---- opening: over the bay toward the kasbah
const START = { destination: C3.fromDegrees(-5.7900, 35.7990, 300), orientation: { heading: rad(228), pitch: rad(-8), roll: 0 } }, HOME = { destination: C3.fromDegrees(-5.8030, 35.7937, 165), orientation: { heading: rad(222), pitch: rad(-10), roll: 0 } };
setHour(+(opt.get('h') || 7.75)); drawTime(); cam.setView(START); requestAnimationFrame(tick);
const bar = $('bar').firstChild, prog = v => bar.style.width = v + '%';
(async () => { try {
  const M = mobile ? 1 : 0, mb = v => v * 1024 * 1024;
  const ground = await C.createGooglePhotorealistic3DTileset({ onlyUsingWithGoogleGeocoder: true }, { maximumScreenSpaceError: M ? 20 : 12, cacheBytes: mb(M ? 200 : 700), maximumCacheOverflowBytes: mb(M ? 80 : 300), shadows: C.ShadowMode.RECEIVE_ONLY });
  ground.customShader = mk(GROUND, { u_seaN: { type: S2, value: tex('sea.jpg', { repeat: true }) } }); ground.shadows = C.ShadowMode.RECEIVE_ONLY; ground.enableCollision = true; scene.primitives.add(ground); prog(25);
  const add = async (u, sh, mode, sse, cache) => { const t = await C.Cesium3DTileset.fromUrl(u, { maximumScreenSpaceError: sse, cacheBytes: mb(cache), maximumCacheOverflowBytes: mb(cache / 2), skipLevelOfDetail: false, preloadFlightDestinations: true }); t.customShader = sh; t.shadows = mode; t.tileLoad.addEventListener(() => wake(200)); scene.primitives.add(t); return t; };
  const SM = C.ShadowMode;
  const wallT = add('city/walls.json', mk(WALL(HI ? 22 : 10), { u_fac: { type: S2, value: tex('facade.webp') }, u_relief: { type: S2, value: tex('relief.webp') }, u_mask: { type: S2, value: tex('mask.webp') } }), SM.ENABLED, 6, M ? 170 : 600);
  const roofT = add('tiles/roof/tileset.json', mk(ROOF), SM.RECEIVE_ONLY, M ? 12 : 6, M ? 90 : 256), treeT = add('city/trees.json', mk(TREE, { u_trees: { type: S2, value: tex('trees.webp') } }), SM.ENABLED, 8, M ? 40 : 120), detT = add('city/detail.json', mk(DETAIL), SM.ENABLED, M ? 14 : 6, M ? 80 : 400);
  const [w, r, tr, de] = await Promise.all([wallT, roofT, treeT, detT]); r.enableCollision = true; r.imageryLayers.add(C.ImageryLayer.fromProviderAsync(C.IonImageryProvider.fromAssetId(3830182))); window.__t = { ground, walls: w, roofs: r, trees: tr, detail: de }; prog(45); loadLife();
  ground.tileLoad.addEventListener(() => wake(200)); const t0 = performance.now(); const poll = setInterval(() => { const el = performance.now() - t0, done = ground.tilesLoaded && w.tilesLoaded; prog(Math.min(96, 45 + el / 180)); if ((done && el > 2500) || el > 14000) { clearInterval(poll); reveal(); } }, 250);
} catch (e) { $('err').textContent = 'The city could not load. Check the connection and open the page again.'; console.error(e); } })();
function reveal() { prog(100); $('load').style.opacity = 0; $('load').style.pointerEvents = 'none'; setTimeout(() => $('load').remove(), 1700); wake(9000); window.__setHour = goto; window.__visit = visit; window.__L = L; window.__life = life; window.__sea = v => { seaH = v; };
  if (still) { settle(); ready = true; return; } cam.flyTo({ ...HOME, duration: 8, easingFunction: C.EasingFunction.CUBIC_OUT, complete: () => { ready = true; settle(); } }); setTimeout(() => { ready = true; }, 9000); }
