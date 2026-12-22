import { GROUPS, DISTRICTS, TOKEN } from './places.js';
import { LAND, AIR } from './look.js';
const C = Cesium, $ = id => document.getElementById(id), C3 = C.Cartesian3, rad = C.Math.toRadians, U = C.UniformType;
const phone = matchMedia('(max-width:759px)').matches, still = new URLSearchParams(location.search).has('still');
const esc = s => s.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
C.Ion.defaultAccessToken = TOKEN;
const viewer = new C.Viewer('map', { globe: false, baseLayer: false, animation: false, timeline: false, baseLayerPicker: false, geocoder: false, homeButton: false, sceneModePicker: false, navigationHelpButton: false, fullscreenButton: false, infoBox: false, selectionIndicator: false, skyBox: false, skyAtmosphere: false, requestRenderMode: true, maximumRenderTimeChange: Infinity, msaaSamples: phone ? 2 : 4 });
const scene = viewer.scene, cam = scene.camera, ctl = scene.screenSpaceCameraController; window.__v = viewer;
scene.fog.enabled = false; scene.highDynamicRange = false; if (scene.sun) scene.sun.show = false; if (scene.moon) scene.moon.show = false; scene.backgroundColor = new C.Color(0, 0, 0, 0); scene.postProcessStages.fxaa.enabled = false;
const dpr = devicePixelRatio || 1; let full = Math.min(dpr, phone ? 2.5 : 2) / dpr; viewer.resolutionScale = full; cam.frustum.fov = rad(50);
for (const t of [C.ScreenSpaceEventType.LEFT_DOUBLE_CLICK, C.ScreenSpaceEventType.LEFT_CLICK]) viewer.screenSpaceEventHandler.removeInputAction(t);
ctl.minimumZoomDistance = 130; ctl.maximumZoomDistance = 16000; ctl.inertiaSpin = ctl.inertiaTranslate = .92; ctl.inertiaZoom = .82;

// local frame: metres east, north, up from the medina
const F2E = C.Matrix4.inverseTransformation(C.Transforms.eastNorthUpToFixedFrame(C3.fromDegrees(-5.8110, 35.7860, 0)), new C.Matrix4());
const e2n = new C.Matrix4(), eye = new C3(), rot = new C.Matrix3(), tan = new C.Cartesian2(); let time = 0;
const tex = (f, o) => new C.TextureUniform({ url: 'map/' + f, minificationFilter: C.TextureMinificationFilter.LINEAR_MIPMAP_LINEAR, magnificationFilter: C.TextureMagnificationFilter.LINEAR, maximumAnisotropy: 8, ...o });
const land = new C.CustomShader({ lightingModel: C.LightingModel.UNLIT, fragmentShaderText: LAND, uniforms: { u_e2n: { type: U.MAT4, value: C.Matrix4.clone(C.Matrix4.IDENTITY) }, u_cam: { type: U.VEC3, value: new C3() }, u_time: { type: U.FLOAT, value: 0 }, u_shore: { type: U.SAMPLER_2D, value: tex('shore.webp', { repeat: false }) }, u_waves: { type: U.SAMPLER_2D, value: tex('waves.jpg', { repeat: true }) } } });
scene.postProcessStages.add(new C.PostProcessStage({ fragmentShader: AIR, uniforms: { u_r2n: () => rot, u_time: () => time, u_tan: () => { const t = Math.tan(cam.frustum.fovy / 2); return C.Cartesian2.fromElements(t * cam.frustum.aspectRatio, t, tan); } } }));
scene.preRender.addEventListener(() => { C.Matrix4.multiplyTransformation(F2E, cam.inverseViewMatrix, e2n); C.Matrix4.getTranslation(e2n, eye); C.Matrix4.getMatrix3(e2n, rot); land.setUniform('u_e2n', e2n); land.setUniform('u_cam', eye); land.setUniform('u_time', time); });

// frame loop: full speed while moving, a calm 20 a second for the water
let until = 0, last = performance.now(), flying = false; const wake = ms => { until = Math.max(until, performance.now() + ms); };
for (const e of ['pointerdown', 'pointermove', 'touchmove', 'wheel']) $('map').addEventListener(e, () => wake(1400), { passive: true });
function tick(now) { requestAnimationFrame(tick); if (still || document.hidden) return; if (now > until && now - last < 48) return; const dt = Math.min(.1, (now - last) / 1000); last = now; time += dt; hold(); scene.requestRender(); }

// a photograph seen from too low goes flat, so the nearer the ground the steeper the view
const floor = h => h < 260 ? -52 : h < 900 ? -52 + (h - 260) / 640 * 24 : h < 2600 ? -28 + (h - 900) / 1700 * 12 : -16;
function hold() { if (flying) return; const h = cam.positionCartographic.height - 60, m = rad(floor(h)); if (cam.pitch > m) { const c = centre(); const p = cam.pitch + (m - cam.pitch) * .18; if (c) { const d = C3.distance(c, cam.positionWC); cam.lookAt(c, new C.HeadingPitchRange(cam.heading, p, d)); cam.lookAtTransform(C.Matrix4.IDENTITY); } else cam.setView({ orientation: { heading: cam.heading, pitch: p, roll: 0 } }); if (cam.pitch - m > .002) wake(200); } }
const mid = new C.Cartesian2(); function centre() { try { mid.x = scene.canvas.clientWidth / 2; mid.y = scene.canvas.clientHeight / 2; const p = scene.pickPosition(mid); return p && C3.distance(p, cam.positionWC) < 3e4 ? C3.clone(p) : null; } catch (e) { return null; } }
const HT = new Map();
function visit(la, lo, d) { const h = HT.get(la + ',' + lo) ?? 80, r = Math.max(380, d * 1.15), p = Math.min(rad(-46), rad(floor(r * .72))); flying = true; wake(5000);
  const done = () => { flying = false; wake(400); }; cam.flyToBoundingSphere(new C.BoundingSphere(C3.fromDegrees(lo, la, h), 1), { offset: new C.HeadingPitchRange(cam.heading, d > 1200 ? rad(-34) : p, r), duration: still ? 0 : 3.2, easingFunction: C.EasingFunction.CUBIC_IN_OUT, complete: done, cancel: done }); }
window.__visit = visit;

// names on the map
const N = []; const add = (t, la, lo, d) => { const el = document.createElement(d ? 'button' : 'div'); el.className = d ? 'n' : 'n d'; el.textContent = t; if (d) el.onclick = () => visit(la, lo, d); $('names').appendChild(el); N.push({ el, la, lo, d, w: 0, pos: C3.fromDegrees(lo, la, 80) }); };
const area = new Set(DISTRICTS.map(d => d[0])); DISTRICTS.forEach(d => add(d[0], d[2], d[3], 0)); GROUPS.forEach(g => g[1].forEach(p => { if (!area.has(p[0])) add(p[0].replace(/ \(.*/, ''), p[2], p[3], p[4]); }));
const s2 = new C.Cartesian2();
scene.postRender.addEventListener(() => { $('needle').style.transform = 'rotate(' + -cam.heading + 'rad)'; const W = innerWidth, H = innerHeight, used = []; const o = N.map(n => ({ n, d: C3.distance(cam.positionWC, n.pos) })).sort((a, b) => a.d - b.d);
  for (const { n, d } of o) { let on = n.d ? d < Math.max(1500, n.d * 2.2) : d > 1500 && d < 9000; const p = on ? C.SceneTransforms.worldToWindowCoordinates(scene, n.pos, s2) : null; if (p) { n.w = n.w || n.el.offsetWidth; const y = p.y - (n.d ? 14 : 18), b = [p.x - n.w / 2, y, p.x + n.w / 2, y + 48]; on = b[0] > 4 && b[2] < W - 4 && b[1] > 64 && b[3] < H - (phone ? 110 : 24) && !(!phone && b[0] < 390 && b[1] < 90) && !used.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]); if (on) { used.push(b); n.el.style.transform = `translate(${b[0].toFixed(1)}px,${y.toFixed(1)}px)`; } } else on = false; n.el.classList.toggle('on', on); } });
async function heights() { const a = []; GROUPS.forEach(g => g[1].forEach(p => a.push([p[2], p[3]]))); DISTRICTS.forEach(d => a.push([d[2], d[3]])); try { const r = await scene.sampleHeightMostDetailed(a.map(p => C.Cartographic.fromDegrees(p[1], p[0]))); r.forEach((c, i) => { if (c && isFinite(c.height)) HT.set(a[i].join(','), c.height); }); N.forEach(n => { const h = HT.get(n.la + ',' + n.lo); if (h) n.pos = C3.fromDegrees(n.lo, n.la, h + 3); }); } catch (e) {} wake(300); }

// search
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), panel = $('panel'), q = $('q');
function list() { const k = q.value.trim(), f = norm(k); $('list').innerHTML = GROUPS.map(([g, it]) => { const m = it.filter(i => !k || norm(i[0]).includes(f) || i[1].includes(k)); return m.length ? '<h2>' + esc(g) + '</h2>' + m.map(i => `<button data-p="${i[2]},${i[3]},${i[4]}"><span>${esc(i[0])}</span><span lang="ar">${esc(i[1])}</span></button>`).join('') : ''; }).join('') || '<h2>Nothing found</h2>'; }
const open = v => { panel.classList.toggle('open', v); if (!v) { q.blur(); q.value = ''; } list(); };
q.onfocus = () => open(true); q.oninput = list; $('x').onclick = () => open(false); $('map').addEventListener('pointerdown', () => panel.classList.contains('open') && open(false)); addEventListener('keydown', e => e.key === 'Escape' && open(false)); list();
$('list').onclick = e => { const b = e.target.closest('button'); if (b) { open(false); visit(...b.dataset.p.split(',').map(Number)); } };
$('north').onclick = () => { const c = centre(); if (!c) return; flying = true; wake(1500); const done = () => { flying = false; }; cam.flyToBoundingSphere(new C.BoundingSphere(c, 1), { offset: new C.HeadingPitchRange(0, cam.pitch, C3.distance(c, cam.positionWC)), duration: .8, complete: done, cancel: done }); };

// start above the bay, looking over the medina
cam.setView({ destination: C3.fromDegrees(-5.8020, 35.7965, 820), orientation: { heading: rad(216), pitch: rad(-34), roll: 0 } }); requestAnimationFrame(tick);
try { const mb = v => v * 1048576, city = await C.createGooglePhotorealistic3DTileset({ onlyUsingWithGoogleGeocoder: true }, { maximumScreenSpaceError: phone ? 9 : 7, cacheBytes: mb(phone ? 260 : 900), maximumCacheOverflowBytes: mb(phone ? 90 : 400), customShader: land }); city.tileLoad.addEventListener(() => wake(250)); scene.primitives.add(city); window.__t = { city };
  const t0 = performance.now(), poll = setInterval(() => { wake(400); if ((city.tilesLoaded && performance.now() - t0 > 1500) || performance.now() - t0 > 9000) { clearInterval(poll); $('map').classList.add('on'); window.__ready = true; heights(); } }, 200);
} catch (e) { console.error(e); $('msg').textContent = 'The map could not load. Check the connection and open it again.'; }
