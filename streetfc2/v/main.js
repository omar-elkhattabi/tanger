import * as T from "./three.module.js";

import { loadPeople, Human, img } from "./people.js";

import { World, PLACES } from "./world.js";

import { Pipe } from "./pipe.js";
import { bank } from "./ai.js";

import { deepen } from "./extra.js";

import { makeTrophy } from "./trophy.js";

import { traits, TRAIT } from "./traits.js";

import { TEAMS, PHOTO, FACE } from "./data.js";

import { Mover } from "./body.js";

import * as Street from "./sim.js";

import { makeOnline } from "./online.js";

import * as au from "./sound.js";

deepen(TEAMS);

const $ = q => document.querySelector(q), clamp = (v, a, b) => v < a ? a : v > b ? b : v, hyp = Math.hypot, touch = (Object.keys(TEAMS), matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0), el = (t, c, x) => {
 const e = document.createElement(t);
 c && (e.className = c);
 x != null && (e.textContent = x);
 return e;
};

const LEVEL = [ "Easy", "Normal", "Hard" ], ROUND = [ "Quarter-final", "Semi-final", "Final" ], MODES = {
 street: [ [ "match", "Match", "First to five, or three minutes" ], [ "panna", "Panna", "Beat men to bank points, score to keep them" ], [ "last", "Last man standing", "Score and lose a player. First to run out wins" ], [ "cup", "Cup", "Three rounds, one winner" ] ]
};

let S = Street;

/* ---------- what is remembered ---------- */ const KEY = "street.two.1", opt = {
 sport: "street",
 club: "irt",
 foe: "bar",
 place: "arena",
 mode: {
  street: "match"
 },
 fp: false,
 level: 1,
 walls: true,
 run: true,
 four: {},
 sound: true,
 played: {},
 cup: {}
};

try {
 const o = JSON.parse(localStorage.getItem(KEY) || "{}");
 Object.assign(opt, o, {
  mode: {
   ...opt.mode,
   ...o.mode
  }
 });
 opt.sport = "street";
 for (const c of [ "club", "foe" ]) TEAMS[opt[c]] || (opt[c] = c === "club" ? "irt" : "bar");
} catch {}

let ON = null, foe0 = null;

const save = () => {
 try {
  localStorage.setItem(KEY, JSON.stringify(foe0 ? {
   ...opt,
   foe: foe0
  } : opt));
 } catch {}
};

const over = p => {
 const [a, b, c, d, e] = p.r;
 return p.pos === "GK" ? e : Math.round(Math.max(a * .2 + b * .25 + c * .15 + d * .25 + e * .15, a * .25 + b * .2 + c * .3 + d * .25, a * .2 + b * .15 + d * .1 + e * .55));
};

const clubs = () => Object.keys(TEAMS), mode = () => ON?.on && [ "cup", "ladder" ].includes(opt.mode[opt.sport]) ? "match" : opt.mode[opt.sport], cup = () => mode() === "cup" ? opt.cup[opt.sport] : null, four = k => {
 const P = TEAMS[k].players, v = opt.four[k];
 if (Array.isArray(v) && v.length === 4 && v.every(i => P[i]) && P[v[0]].pos === "GK") return v;
 const best = f => P.map((p, i) => [ i, p ]).filter(([, p]) => f(p.pos)).sort((a, b) => over(b[1]) - over(a[1])).map(a => a[0]), f = best(p => /W|ST/.test(p));
 return [ best(p => p === "GK")[0], f[0], best(p => /B/.test(p))[0], f[1] ];
};

const pick = k => four(k), front = k => four(k);

const crest = k => `a/c-${TEAMS[k]?.src || k}.webp`, place = () => PLACES.find(p => p.id === opt.place) || PLACES[0], light = h => {
 const [r, g, b] = [ 1, 3, 5 ].map(i => parseInt(h.slice(i, i + 2), 16));
 return (r * .3 + g * .59 + b * .11) / 255;
}, accent = k => {
 const c = TEAMS[k].col;
 return light(c[0]) > .85 ? c[1] : c[0];
}, tone = c => light(c[0]) < .16 ? c[1] : c[0], photo = n => PHOTO[n] ? PHOTO[n][2] : null, faceCss = f => `url(a/p-${f}.webp)`;

function paint() {
 const a = GLOW[opt.club]?.[0] || accent(opt.club), r = document.documentElement.style;
 r.setProperty("--c", a);
 r.setProperty("--on", light(a) > .6 ? "#141416" : "#fff");
}

/* ---------- scene ---------- */ const canvas = $("#view"), R = (() => {
 try {
  return new T.WebGLRenderer({
   canvas: canvas,
   antialias: false,
   alpha: false,
   powerPreference: "high-performance",
   preserveDrawingBuffer: !!window.TEST
  });
 } catch (e) {
  $("#load .big").textContent = "No 3D here";
  const n = el("p", "", "This browser has 3D graphics switched off. Open it in Safari or Chrome.");
  n.style.cssText = "margin:14px 24px 0;text-align:center";
  $("#load i").replaceWith(n);
  throw e;
 }
})();

const scene = new T.Scene, cam = new T.PerspectiveCamera(32, 2, .15, 420), world = new World(scene, R), pipe = new Pipe(R, scene, world.floor), draw3 = () => pipe.render(cam);

const fl2 = world.floor, U2 = fl2.u;

let W = 1, H = 1, tall = false, dpr = Math.min(2, devicePixelRatio || 1);

function size() {
 W = innerWidth;
 H = innerHeight;
 tall = H > W * 1.05;
 R.setPixelRatio(dpr);
 R.setSize(W, H, false);
 pipe.size(W, H, dpr);
 if (U2.rot.value !== +tall) { U2.rot.value = +tall; g && scr[0] && screen !== "home" && fl2.crests(...scr); }
 cam.aspect = W / H;
 cam.updateProjectionMatrix();
}

addEventListener("resize", () => {
 size();
 camSnap = true;
 draw3();
});

// what this phone can hold: remembered, and only changed between two plays
const Q = { low: 0, high: 0 }, setQ = () => {
 const d = +opt.dpr || 0;
 if (d && Math.abs(d - dpr) > .01) {
  dpr = Math.min(d, devicePixelRatio || 1);
  size();
 }
 pipe.q = opt.flat ? 0 : 2;
};

const humans = [], movers = [], mv = () => movers;

/* the colours a club puts on the floor; the second is used when two are alike */
const GLOW = { irt: [ "#1257ff", "#19c3ff" ], mar: [ "#e8102c", "#00a85a" ], bar: [ "#d4004a", "#2a55ff" ], rma: [ "#7d4dff", "#ffb432" ], ars: [ "#ff1626", "#ffb400" ], mil: [ "#ff1030", "#8b9cc4" ], mun: [ "#ff2a12", "#ffc800" ], liv: [ "#ee0a28", "#00c4ae" ] }, glows = (a, b) => {
 const A = (GLOW[a] || [ accent(a), "#ffffff" ])[0], B = GLOW[b] || [ accent(b), "#ffffff" ], d = c => { const f = h => [ 1, 3, 5 ].map(i => parseInt(h.slice(i, i + 2), 16)), x = f(A), y = f(c); return hyp(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
 return [ A, d(B[0]) > 150 ? B[0] : B[1] ];
};
let glowNow = [ "#1257ff", "#d4004a" ];

async function dress(slot, k, idx, side, gk, lite) {
 if (!humans[slot]) {
  humans[slot] = new Human;
  scene.add(humans[slot].g);
  humans[slot].g.traverse(o => o.layers.enable(1));
  movers[slot] = new Mover(humans[slot], slot + 1);
 }
 await humans[slot].dress(TEAMS[k].players[idx], TEAMS[k], side, await img(crest(k)), gk, lite, false);
}

const far = (a, b) => {
 const c = i => [ 1, 3, 5 ].map(q => parseInt(i.slice(q, q + 2), 16)), d = (x, y) => hyp(...c(x).map((v, i) => v - c(y)[i]));
 return Math.min(d(a[0], b[0]), 400) + Math.min(d(a[1], b[1]), 400) * .35 + Math.min(d(a[0], b[1]), d(a[1], b[0])) * .5;
}, kitFor = (k, f) => {
 const a = far(TEAMS[k].home.c, TEAMS[f].home.c);
 return a < 250 && far(TEAMS[k].home.c, TEAMS[f].away.c) > a ? "away" : "home";
};

$("#friend").onclick = () => friend();

async function venue() {
 world.cage && world.walls(opt.walls);
 world.ball.visible = true;
 const p = place();
 world.place !== p && await world.go(p);
 world.back2();
 }

/* ---------- home ---------- */ let screen = "load", T0 = 0, g = null, homeJob = 0;

const SPOT4 = [ [ -1.62, 0, .16 ], [ -.52, .32, .05 ], [ .58, .08, -.08 ], [ 1.66, -.2, -.2 ] ], spots = () => SPOT4, LAY = [ "home", "sheet", "hud", "pause", "end", "rep", "versus", "legend" ], show = id => {
 for (const n of LAY) $("#" + n).hidden = n !== id;
};

async function home() {
 noChamp();
 for (const id of [ "prev", "nextc", "names" ]) $("#" + id).hidden = false;
 $("#club img").hidden = $("#osquad").hidden = $("#oplace").hidden = false;
 screen = "home";
 g = null;
 replay = null;
 camSnap = true;
 S = Street;
 $("#meter").hidden = true;
 clubs().includes(opt.club) || (opt.club = "irt");
 clubs().includes(opt.foe) || (opt.foe = "bar");
 show("home");
 paint();
 ON.on && ON.peer && (opt.foe = ON.peer.club);
 const k = opt.club, my = ++homeJob;
 opt.foe !== k || ON.on || (opt.foe = clubs().find(x => x !== k));
 save();
 tell();
 au.level(.1);
 $("#club img").src = crest(k);
 $("#ofoe small").textContent = ON.on ? "Friend" : "Against";
 $("#club h1").textContent = TEAMS[k].name;
 labels();
 world.joy.value = .1;
 {
  const f0 = opt.foe;
  glowNow = glows(k, f0);
  world.colors(glowNow[0], glowNow[0]);
  fl2.calm();
  fl2.clkW = 0;
  fl2.hotW = 0;
  fl2.tide = 30;
  U2.lines.value = .8;
  img(crest(k)).then(i => { if (screen === "home" && opt.club === k) { fl2.crests(i, null, [ 0, .9, 11 ]); world.screen(i, null, "", "", glowNow[0], glowNow[0]); } });
  world.board([ TEAMS[k].name, TEAMS[k].code, TEAMS[k].name, TEAMS[k].code ]);
  fl2.start();
 }
 const f = front(k);
 await Promise.all(f.map((i, s) => dress(s, k, i, "home", s === 0 && true ? 1 : 0)));
 if (my !== homeJob || screen !== "home") return;
 humans.forEach((h, i) => {
  h.g.visible = i < f.length;
  h.full(1);
  h.shade(1);
 });
 $("#names").innerHTML = "";
 for (const i of f) $("#names").append(el("span", "", TEAMS[k].players[i].n));
}

function labels() {
 const c = cup();
 $("#osquad strong").textContent = "Your four";
 $("#omode").hidden = false;
 $("#omode small").textContent = c ? "Cup" : "Mode";
 $("#omode strong").textContent = c ? ROUND[c.r] : MODES[opt.sport].find(m => m[0] === mode())[1];
 $("#oplace small").textContent = "Place";
 $("#oplace strong").textContent = place().name;
 $("#ofoe strong").textContent = TEAMS[c ? c.foes[c.r] : opt.foe].name;
}

function turn(d) {
 const K = clubs(), n = K.length;
 opt.club = K[(K.indexOf(opt.club) + d + n) % n];
 opt.cup = {};
 opt.foe !== opt.club || ON.on || (opt.foe = K[(K.indexOf(opt.club) + 1) % n]);
 mode() === "cup" && (opt.cup.street = draw());
 home();
}

$("#prev").onclick = () => turn(-1);

$("#nextc").onclick = () => turn(1);

const draw = () => ({
 r: 0,
 foes: clubs().filter(k => k !== opt.club).sort(() => Math.random() - .5).slice(0, 3)
});

/* ---------- choosing ---------- */ function sheet(title, build) {
 screen = "sheet";
 show("sheet");
 $("#sheet h2").textContent = title;
 const b = $("#body");
 b.innerHTML = "";
 b.style.cssText = "min-height:0;flex:1;display:flex;flex-direction:column;gap:10px";
 build(b);
}

$("#sheet .close").onclick = () => {
 [ "wait", "join" ].includes(ON.state) && ON.leave();
 home();
};

const cards = (items, on, pick) => b => {
 const p = el("div");
 p.id = "pick";
 for (const [k, name, sub, bg, im] of items) {
  const c = el(pick ? "button" : "div", "card");
  bg && (c.style.backgroundImage = `linear-gradient(0deg,#0d0d10d0,#0d0d1010 70%),url(${bg})`);
  if (im) {
   const i = el("img");
   i.src = im;
   i.alt = "";
   c.append(i);
  }
  c.append(el("strong", "", name));
  sub && c.append(el("small", "", sub));
  c.setAttribute("aria-pressed", k === on);
  pick && (c.onclick = () => pick(k));
  p.append(c);
 }
 b.append(p);
};

const setting = (name, items, key, after) => b => {
 const r = el("div", "set");
 r.append(el("span", "", name));
 for (const [v, n] of items) {
  const c = el("button", "", n);
  c.setAttribute("aria-pressed", opt[key] === v);
  c.onclick = () => {
   opt[key] = v;
   save();
   for (const q of r.querySelectorAll("button")) q.setAttribute("aria-pressed", q === c);
   after?.();
  };
  r.append(c);
 }
 b.append(r);
};

$("#omode").onclick = () => sheet("Mode", b => {
 setting("Walls", [ [ true, "On" ], [ false, "Off" ] ], "walls", () => world.walls(opt.walls))(b);
 ON.on || setting("Difficulty", LEVEL.map((n, i) => [ i, n ]), "level")(b);
 cards(MODES[opt.sport].filter(m => !ON.on || m[0] !== "cup"), mode(), k => {
  opt.mode[opt.sport] = k;
  k !== "cup" || opt.cup[opt.sport] || (opt.cup[opt.sport] = draw());
  home();
 })(b);
});

$("#oplace").onclick = () => sheet("Place", cards(PLACES.map(p => [ p.id, p.name, "", `a/t-${p.id}.webp` ]), opt.place, k => {
 opt.place = k;
 fade(async () => {
  await venue();
  await home();
 });
}));

$("#ofoe").onclick = () => {
 if (ON.on) return friend();
 const c = cup();
 if (c) return sheet("Cup", cards(c.foes.map((f, i) => [ i, TEAMS[f].name, ROUND[i] + (i < c.r ? ", won" : ""), "", crest(f) ]), c.r));
 sheet("Against", cards(clubs().filter(k => k !== opt.club).map(k => [ k, TEAMS[k].name, "", "", crest(k) ]), opt.foe, k => {
  opt.foe = k;
  home();
 }));
};

$("#osquad").onclick = () => squad(1);

const row = (p, on, f) => {
 const ph = photo(p.n), r = el("button", "pl" + (ph ? " ph" : "")), n = el("span");
 n.append(document.createTextNode(p.n), el("small", "", [ p.pos, ...traits(p).map(k => TRAIT[k]) ].join(", ")));
 r.append(el("b", "", p.num));
 if (ph) {
  const i = el("i"), k = ph[ph.length - 1];
  i.style.backgroundImage = faceCss(k);
  i.style.backgroundPosition = FACE[k];
  i.style.backgroundSize = "190%";
  r.append(i);
 }
 r.append(n, el("em", "", over(p)));
 r.setAttribute("aria-pressed", on);
 r.onclick = f;
 return r;
};

function squad(slot) {
 const k = opt.club, P = TEAMS[k].players, cur = [ ...pick(k) ], val = over;
 sheet("Your four", b => {
  const top = el("div");
  top.style.cssText = `display:grid;grid-template-columns:repeat(${W < 700 ? 2 : 4},minmax(0,1fr));gap:6px`;
  const list = el("div");
  list.id = "list";
  cur.forEach((i, s) => top.append(row(P[i], s === slot, () => squad(s))));
  P.map((p, i) => i).filter(i => P[i].pos === "GK" === (slot === 0) && !cur.includes(i)).sort((a, c) => val(P[c]) - val(P[a])).forEach(i => list.append(row(P[i], false, () => {
   cur[slot] = i;
   opt["four"][k] = cur;
   save();
   squad(slot);
  })));
  b.append(top, list);
 });
}

function fade(f) {
 const e = $("#fade");
 e.style.opacity = 1;
 return new Promise(r => setTimeout(async () => {
  try {
   await f();
  } catch (x) {
   console.error(x);
  } finally {
   e.style.opacity = 0;
   r();
  }
 }, 170));
}

/* ---------- a match ---------- */ const HOLD = touch ? "Flick the small stick" : "Press Ctrl with an arrow", TIPS = {
 street: [ "Hold {o} longer for a harder shot", HOLD + " at a man: through his legs", "{o} twice for a finesse shot, three times to chip", "{x} twice: pass and go, the next pass finds him", "Beat men to fill your bar for a power shot" ]
};

let sides = [ "home", "home" ], hudKey = "", tipN = 0, buf = null, rec = [], replay = null, slow = 1, slowT = 0, shake = 0, foe = "bar", perf = {
 t: 0,
 n: 0,
 cool: 2
}, legendT = 0;

async function begin(o = {}) {
 if (ON.on) {
  ON.begin();
  lighter();
 }
 au.start();
 const c = cup(), sp = opt.sport;
 mode() !== "cup" || c || (opt.cup[opt.sport] = draw());
 foe = ON.on ? ON.peer.club : cup() ? cup().foes[cup().r] : opt.foe;
 screen = "wait";
 setQ();
 sides = [ "home", kitFor(opt.club, foe) ];
 homeJob++;
 S = Street;
 ON.on && !ON.isHost && (S = ON.wrapSim(S));
 const t0 = performance.now();
 await fade(async () => {
  versus();
 });
 const n = 4, G1 = 1, a = pick(opt.club), b = ON.on ? theirs() : pick(foe), kits = [ TEAMS[opt.club].home.c[0], TEAMS[foe][sides[1]].c[0] ], gk = kits.some(c => parseInt(c.slice(1, 3), 16) > 200 && parseInt(c.slice(3, 5), 16) > 150 && parseInt(c.slice(5), 16) < 120) ? 2 : 1;
 for (let i = 0; i < n; i++) {
  await Promise.all([ dress(i, opt.club, a[i], "home", i || !G1 ? 0 : gk, false), dress(i + n, foe, b[i], sides[1], i || !G1 ? 0 : gk, false) ]);
  i % 3 === 2 && await new Promise(r => setTimeout(r));
 }
 await new Promise(r => setTimeout(r, window.TEST ? 0 : Math.max(0, 2300 - (performance.now() - t0))));
 await fade(async () => {
  noChamp();
  humans.forEach((h, i) => {
   h.g.visible = i < n * 2;
   h.g.scale.setScalar(h.p.h / 181);
  });
  const lv = cup() ? Math.min(2, opt.level + (cup().r === 2 ? 1 : 0)) : opt.level;
  g = S.create({
   lock: -1,
   tac: [ 0, 0 ],
   open: !opt.walls,
   mode: mode() === "cup" ? "match" : mode(),
   diff: ON.on ? 1 : lv,
   human: [ true, ON.on && ON.isHost ],
   teams: [ a.map(i => TEAMS[opt.club].players[i]), b.map(i => TEAMS[foe].players[i]) ]
  });
  g.sport = sp;
  ON.on && !ON.isHost && (g.view = 1);
  for (const m of movers) {
   m.v = 0;
   m.fade = 0;
   m.hips = 0;
   m.key = "run";
  }
  const im = $("#score").querySelectorAll("img");
  im[0].src = crest(opt.club);
  im[1].src = crest(foe);
  const cd = $("#score").querySelectorAll(".code");
  cd[0].textContent = TEAMS[opt.club].code;
  cd[1].textContent = TEAMS[foe].code;
  const mi = $("#score").querySelectorAll(".m i");
  mi[0].style.background = tone(TEAMS[opt.club].home.c);
  mi[1].style.background = tone(TEAMS[foe][sides[1]].c);
  kitDot = [ tone(TEAMS[opt.club].home.c), tone(TEAMS[foe][sides[1]].c) ];
  rec = [];
  replay = null;
  buf = null;
  hudKey = "";
  ctxNow = "";
  glowNow = glows(opt.club, foe);
  world.colors(...glowNow);
  fl2.calm();
  U2.tide.value = 0;
  fl2.tide = 0;
  U2.lines.value = 1;
  U2.halc.value.forEach((v, i) => { const c = new T.Color(glowNow[i > 3 ? 1 : 0]).lerp(new T.Color("#fff"), .25); v.set(c.r, c.g, c.b); });
  Promise.all([ img(crest(opt.club)), img(crest(foe)) ]).then(([ a, b ]) => { fl2.crests(a, b); world.screen(a, b, 0, 0, ...glowNow); scr = [ a, b ]; });
  boards();
  fl2.start();
  $("#hud").className = "layer";
  $("#clock").hidden = false;
  $("#call").className = "big";
  screen = "game";
  show("hud");
  T0 = 0;
  g.pt = 0;
  world.joy.value = .5;
  au.level(.34);
  camSnap = true;
  drawStick();
  g.view && ON.arrived();
 });
 opt.played[sp] = (opt.played[sp] || 0) + 1;
 document.body.classList.toggle("known", opt.played[sp] > 3);
 save();
}

function versus() {
 const v = $("#versus");
 v.innerHTML = "";
 for (const [k, c] of [ [ opt.club, "a" ], [ foe, "b" ] ]) {
  const d = el("div", "side " + c), i = el("i"), m = el("img"), who = pick(k).map(i => TEAMS[k].players[i]).filter(p => photo(p.n));
  d.style.background = accent(k);
  if (who.length) {
   const f = photo(who[Math.random() * who.length | 0].n);
   i.style.backgroundImage = faceCss(f[f.length - 1]);
   i.style.backgroundPosition = FACE[f[f.length - 1]];
   if (tall) {
    i.style[c === "a" ? "bottom" : "top"] = "44%";
    layFace(i, f[f.length - 1], W, H * .56, c === "a" ? .58 : .46, c === "a" ? .52 : .46);
   } else i.style[c === "a" ? "right" : "left"] = "42%";
  } else i.style.background = `radial-gradient(circle at ${c === "a" ? 26 : 74}% 40%, ${TEAMS[k].col[0]}, ${TEAMS[k].col[1]} 85%)`;
  m.src = crest(k);
  m.alt = "";
  d.append(i, m, el("h2", "big", TEAMS[k].name));
  v.append(d);
 }
 show("versus");
}

$("#play").onclick = () => go();

let tipT = 0, scr = [];

const boards = () => world.board([ TEAMS[opt.club].name, `${TEAMS[opt.club].code} ${g ? g.sc[0] : 0} – ${g ? g.sc[1] : 0} ${TEAMS[foe].code}`, TEAMS[foe].name, `${TEAMS[opt.club].code} ${g ? g.sc[0] : 0} – ${g ? g.sc[1] : 0} ${TEAMS[foe].code}` ]);

const callout = (t, sub) => {
 const c = $("#call");
 c.classList.remove("slow");
 $("#tip").style.visibility = "hidden";
 clearTimeout(tipT);
 tipT = setTimeout(() => $("#tip").style.visibility = "", 1600);
 c.classList.remove("on");
 c.offsetWidth;
 c.textContent = t;
 sub && c.append(el("small", "", sub));
 c.classList.add("on");
};

const NAME = {
 panna: "Panna",
 elastico: "Elastico",
 roulette: "Roulette",
 sombrero: "Over his head",
 wall: "Off the wall",
 volley: "Volley"
};

let joyT = 0;

const joy = t => {
 joyT = Math.max(joyT, t);
};

function events() {
 for (const e of g.ev) {
  const p = e.p != null ? g.pl[e.p] : null;
  if (e.e === "kick") {
   au.kick(e.v);
   fl2.ripple(g.b.x, g.b.z, e.hot ? "#ffb020" : e.shot ? "#ffffff" : glowNow[p.t], e.hot ? 2.2 : e.shot ? .9 + e.v * .02 : .32);
   if (e.shot) {
    joy(0);
    if (e.hot) {
    }
    if (e.k === "bicycle") {
    }
   }
  } else if (e.e === "wall" || e.e === "post") {
   fl2.ripple(g.b.x, g.b.z, "#ffffff", Math.min(1.3, .25 + e.v * .04));
   au.kick(e.v * .5);
  } else if (e.e === "bounce") {
   e.v > 1.6 && fl2.ripple(g.b.x, g.b.z, glowNow[g.b.lastT], .3);
  } else if (e.e === "steal") {
   fl2.ripple(p.x, p.z, glowNow[p.t], .9);
  } else if (e.e === "smash") {
   fl2.ripple(p.x, p.z, "#ffffff", 1.3);
  } else if (e.e === "panna") {
   fl2.ripple(p.x, p.z, glowNow[p.t], 1.7);
   joy(1.2);
  } else if (e.e === "style") [ "panna", "sombrero" ].includes(e.k) && e.t === 0 && callout(NAME[e.k]); else if (e.e === "full" && e.t === 0) setTimeout(() => g && callout("Power shot", "Your next shot is a rocket"), 700); else if (e.e === "save") {
   au.kick(9);
   if (e.pen) {
    callout("Saved");
    joy(p.t === 0 ? 2 : 0);
   }
  } else if (e.e === "gold") callout("Next goal wins"); else if (e.e === "foul") { callout(e.card === "red" ? "Red card" : e.card === "yellow" ? "Yellow card" : e.pen ? "Penalty" : "Foul", p.s.n + (e.card && e.pen ? ", penalty" : "")); if (e.card) { $("#call").prepend(el("i", "card " + e.card)); $("#call").classList.add("slow"); } } else if (e.e === "offside") callout("Offside", p.s.n); else if (e.e === "out" && e.k !== "free" && e.k !== "pen") e.k === "corner" && callout("Corner", TEAMS[e.t ? foe : opt.club].name); else if (e.e === "cut") {
   const G0 = g;
   fade(async () => {
    if (g !== G0) return;
    S.arrange(g);
    g.cut = 0;
    camSnap = true;
    rec = [];
    hudKey = "";
   });
  } else if (e.e === "half") {
   callout("Half-time", `${g.sc[0]} – ${g.sc[1]}`);
   const G0 = g;
   setTimeout(() => g === G0 && fade(async () => {
    S.next(g);
    camSnap = true;
    rec = [];
    hudKey = "";
   }), 2400);
  } else if (e.e === "pengoal") {
   world.hit(1, e.y, e.z, .7);
   au.net();
   au.clip("cheer", e.t === 0 ? 1 : .5);
   joy(e.t === 0 ? 3 : 0);
  } else if (e.e === "goal") {
   world.hit(g.b.x > 0 ? 1 : -1, e.y, e.z, Math.min(.75, e.v * .032));
   au.net();
   au.clip("cheer", e.t === 0 ? 1 : .55);
   joy(6);
   const s = g.pl[e.p], gt = g.goalT;
   fl2.boom(g.b.x, g.b.z, glowNow[gt]);
   fl2.tide = gt ? -30 : 30;
   fl2.hotW = 0;
   setTimeout(() => g && g.ph === "goal" && fl2.say(e.og ? TEAMS[gt ? foe : opt.club].name.toUpperCase() : s.s.n.toUpperCase(), `${g.sc[0]} – ${g.sc[1]}`), 420);
   boards();
   world.screen(...scr, ...g.sc, ...glowNow);
   (e.worth > 1 || e.og) && callout(e.worth > 1 ? `${e.worth} points` : "Own goal");
   g.shown = false;
   g.legend = e.og || !PHOTO[s.s.n] ? null : s;
  } else if (e.e === "end") {
   const G0 = g;
   setTimeout(() => g === G0 && finish(), 1500);
  }
 }
 g && (g.ev.length = 0);
}

function mini() {
 const c = $("#mini"), on = false;
 c.hidden = !on;
 if (!on) return;
 const x = c.getContext("2d"), w = c.width, h = c.height, X = v => (v + 53) / 106 * w, Z = v => (v + 35) / 70 * h;
 x.clearRect(0, 0, w, h);
 x.strokeStyle = "rgba(255,255,255,.55)";
 x.lineWidth = 2;
 x.strokeRect(2, 2, w - 4, h - 4);
 x.beginPath();
 x.moveTo(w / 2, 2);
 x.lineTo(w / 2, h - 2);
 x.stroke();
 g.pl.forEach(p => {
  if (p.out) return;
  x.fillStyle = p.t ? kitDot[1] : kitDot[0];
  x.beginPath();
  x.arc(X(p.x), Z(p.z), p.id === g.ctl ? 7 : 5, 0, 7);
  x.fill();
  if (p.id === g.ctl) {
   x.strokeStyle = "#fff";
   x.lineWidth = 2.5;
   x.stroke();
  }
 });
 x.fillStyle = "#ffe14d";
 x.beginPath();
 x.arc(X(g.b.x), Z(g.b.z), 4, 0, 7);
 x.fill();
}

let pace = 1;

let kitDot = [ "#fff", "#000" ];

function hud() {
 mini();
 g.b;
 const c = g.pl[g.ctl], att = attacking(), k = [ g.sc, Math.ceil(Math.max(0, g.clock)), g.bank, att, c?.id, g.gold, g.style.map(v => v.toFixed(2)), g.ph, g.set?.k, g.pk?.id, g.pl.map(p => p.yc || 0).join("") ].join();
 if (k === hudKey) return;
 hudKey = k;
 const hc = $("#hud").classList, n = $("#score").querySelectorAll(".n"), bk = $("#score").querySelectorAll(".bank"), m = $("#score").querySelectorAll(".m i");
 hc.toggle("goal", [ "goal", "end", "half" ].includes(g.ph));
 hc.toggle("kick", false);
 hc.toggle("pk", !!g.pk && g.pl[g.pk.id].t === 0);
 hc.toggle("keep", false);
 for (const t of [ 0, 1 ]) {
  n[t].textContent = g.sc[t];
  $("#score").querySelectorAll(".cd")[t].innerHTML = g.pl.filter(p => p.t === t && p.yc).map(p => `<i class="${p.yc > 1 ? "red" : "yellow"}"></i>`).join("");
  bk[t].textContent = g.mode === "panna" && g.bank[t] ? "+" + g.bank[t] : "";
  m[t].style.transform = `scaleX(${g.style[t]})`;
  m[t].parentNode.style.visibility = "";
 }
 const s = Math.ceil(Math.max(0, g.clock));
 $("#clock").textContent = g.gold ? "Gold" : `${s / 60 | 0}:${String(s % 60).padStart(2, "0")}`;
 g.ph;
 $("#who").textContent = c ? c.s.n : "";
 $("#bo").classList.toggle("full", g.style[0] >= 1);
 const sp = g.sport;
 $("#tip").innerHTML = sym(g.pk && g.pl[g.pk.id].t === 0 ? "Aim, then hold {o}" : (opt.played[sp] || 0) <= 4 && (g.ph === "ready" || (sp === "street" ? g.clock > 172 : g.clock < 9) || g.half === 2 && g.clock < g.len / 2 + 8) ? TIPS[sp][(tipN + Math.max(0, (opt.played[sp] || 0) - 1)) % TIPS[sp].length] : "");
}

/* ---------- controls ---------- */ const attacking = () => {
 const b = g.b;
 if (g.dead) return g.dead.t === 0;
 if (g.ph === "set" || g.ph === "dead") return g.set?.t === 0;
 return b.own >= 0 ? g.pl[b.own].t === 0 : b.to >= 0 && g.pl[b.to].t === 0;
};

const stick = {
 id: null,
 x: 0,
 y: 0,
 ox: 0,
 oy: 0
}, held = {
 x: 0,
 o: 0,
 q: 0,
 t: 0,
 l: 0
}, keys = {}, now = () => performance.now() / 1e3;

function raw() {
 let x = stick.x, y = stick.y, run = hyp(x, y) > (opt.run ? .5 : .92);
 const kx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0), ky = (keys.ArrowDown || keys.KeyS ? 1 : 0) - (keys.ArrowUp || keys.KeyW ? 1 : 0);
 if (kx || ky) {
  const l = hyp(kx, ky);
  x = kx / l;
  y = ky / l;
  run = !!(keys.ShiftLeft || keys.ShiftRight) !== opt.run;
 }
 const p = padNow();
 if (p) {
  let px = p.axes[0] || 0, py = p.axes[1] || 0;
  const B = i => p.buttons[i]?.pressed ? 1 : 0, dx = B(15) - B(14), dy = B(13) - B(12);
  if (dx || dy) {
   const l = hyp(dx, dy);
   px = dx / l;
   py = dy / l;
  }
  const l = hyp(px, py);
  if (l > .18) {
   const m = Math.min(1, (l - .18) / .74);
   x = px / l * m;
   y = py / l * m;
   run = opt.run ? m > .5 : !!(B(7) || B(5));
  }
 }
 if (opt.run && run) {
  const l = hyp(x, y) || 1;
  x /= l;
  y /= l;
 }
 return {
  x: x,
  y: y,
  run: run || sprint
 };
}

let sprint = false;

/* a controller: it plays, and it moves through the menus. While it is in use the buttons on the glass are gone; touch the glass in a match and they are back */ let padOn = false, padId = -1;

const padB = {}, padF = {
 el: null,
 x: 0,
 y: 0,
 scr: "",
 t: 0,
 d: ""
};

const padAct = p => p.buttons.some(b => b.pressed) || p.axes.some((v, i) => i < 4 && Math.abs(v) > .4), padNow = () => {
 let P;
 try {
  P = [ ...navigator.getGamepads?.() || [] ].filter(p => p && p.connected && p.buttons.length > 9);
 } catch {
  return null;
 }
 const a = P.find(padAct);
 a && (padId = a.index);
 return P.find(p => p.index === padId) || P[0] || null;
};

function padUse(v) {
 if (padOn === v) return;
 padOn = v;
 document.body.classList.toggle("pad", v);
 hudKey = "";
 if (v) {
  stick.id = null;
  stick.x = stick.y = 0;
 } else padMark(null);
 screen === "pause" && padKeys();
}

const padKeys = () => {
 const q = $("#pskill");
 q && (padOn || touch) && (q.innerHTML = padOn ? `Skills: right stick &nbsp; L1 switches${opt.run ? "" : " &nbsp; R2 sprints"} &nbsp; Hold a button for power` : "Skills: small stick, or flick the big one twice &nbsp; Hold a button for power");
};

function padMark(e) {
 if (padF.el === e) return;
 padF.el?.classList.remove("pf");
 padF.el = e;
 if (e) {
  e.classList.add("pf");
  e.scrollIntoView({
   block: "nearest",
   inline: "nearest"
  });
  const b = e.getBoundingClientRect();
  padF.x = b.left + b.width / 2;
  padF.y = b.top + b.height / 2;
 }
}

const padList = () => {
 const L = LAY.map(n => $("#" + n)).find(e => e && !e.hidden && ![ "hud", "rep", "versus", "legend", "table" ].includes(e.id));
 return L ? [ ...L.querySelectorAll("button,input") ].filter(e => !e.disabled && e.getClientRects().length && getComputedStyle(e).visibility !== "hidden") : [];
};

function padMove(dx, dy) {
 const L = padList(), c = padF.el && L.includes(padF.el) ? padF.el : null;
 if (!c) return;
 const a = c.getBoundingClientRect(), X = a.left + a.width / 2, Y = a.top + a.height / 2;
 let b = null, s = 1e9;
 for (const e of L) {
  if (e === c) continue;
  const q = e.getBoundingClientRect(), gx = dx > 0 ? q.left - a.right : dx < 0 ? a.left - q.right : Math.max(0, q.left - a.right, a.left - q.right), gy = dy > 0 ? q.top - a.bottom : dy < 0 ? a.top - q.bottom : Math.max(0, q.top - a.bottom, a.top - q.bottom), mx = q.left + q.width / 2 - X, my = q.top + q.height / 2 - Y;
  if (dx ? gx < -6 || mx * dx < 4 : gy < -6 || my * dy < 4) continue;
  const v = dx ? Math.max(0, gx) + gy * 3 + Math.abs(my) * .35 : Math.max(0, gy) + gx * 3 + Math.abs(mx) * .35;
  if (v < s) {
   s = v;
   b = e;
  }
 }
 b && padMark(b);
}

function padMenu(p, hit) {
 const L = padList(), key = LAY.find(n => !$("#" + n).hidden);
 if (!L.length) {
  padMark(null);
  return;
 }
 if (key !== padF.scr || !L.includes(padF.el)) {
  const same = key === padF.scr && padF.el, near = same && L.map(e => {
   const b = e.getBoundingClientRect();
   return [ hyp(b.left + b.width / 2 - padF.x, b.top + b.height / 2 - padF.y), e ];
  }).sort((a, b) => a[0] - b[0])[0];
  padF.scr = key;
  padMark(near && near[0] < 90 ? near[1] : {
   home: $("#play"),
   pause: $("#resume"),
   end: $("#again")
  }[key] || L.find(e => e.classList.contains("go")) || L.find(e => e.getAttribute("aria-pressed") === "true") || L.find(e => !e.matches(".close,.bk")) || L[0]);
 }
 const x = p.axes[0] || 0, y = p.axes[1] || 0, B = i => p.buttons[i]?.pressed, d = B(12) || y < -.6 && Math.abs(y) > Math.abs(x) ? "u" : B(13) || y > .6 && Math.abs(y) > Math.abs(x) ? "d" : B(14) || x < -.6 ? "l" : B(15) || x > .6 ? "r" : "";
 const t = now();
 if (d !== padF.d) {
  padF.d = d;
  padF.t = t + .38;
  d && padMove(d === "r" ? 1 : d === "l" ? -1 : 0, d === "d" ? 1 : d === "u" ? -1 : 0);
 } else if (d && t > padF.t) {
  padF.t = t + .13;
  padMove(d === "r" ? 1 : d === "l" ? -1 : 0, d === "d" ? 1 : d === "u" ? -1 : 0);
 }
 if (hit(0)) {
  const e = padF.el;
  e && (e.tagName === "INPUT" ? e.focus() : e.click());
  return;
 }
 if (hit(1)) {
  screen === "pause" ? resume() : key === "end" ? $("#back").hidden || $("#back").click() : L.find(e => e.matches(".close,.bk"))?.click();
  return;
 }
 key === "home" && (hit(7) || hit(5) ? $("#nextc").click() : (hit(6) || hit(4)) && $("#prev").click());
}

function padTick() {
 const p = padNow();
 if (!p) {
  if (padOn) {
   padUse(false);
   screen === "game" && pause();
  }
  return;
 }
 padAct(p) && padUse(true);
 if (!padOn) return;
 const was = {
  ...padB
 };
 p.buttons.forEach((b, i) => {
  padB[i] = b.pressed;
 });
 const hit = i => padB[i] && !was[i], any = [ 0, 1, 2, 3, 9 ].some(hit);
 if (screen !== "game") {
  for (const k in held) held[k] = 0;
  padF.r = 0;
  if (screen === "pause" && hit(9)) return resume();
  return padMenu(p, hit);
 }
 padF.scr = "";
 padMark(null);
 if (hit(9)) return pause();
 if (replay || !$("#legend").hidden) {
  any && endReplay();
  return;
 }
 [ [ 0, "x" ], [ 1, "o" ], [ 2, "q" ], [ 3, "t" ], [ 4, "l" ] ].forEach(([i, k]) => {
  !!padB[i] !== !!was[i] && press(k, !!padB[i]);
 });
 const rx = p.axes[2] || 0, ry = p.axes[3] || 0;
 if (hyp(rx, ry) > .7) {
  if (!padF.r) {
   padF.r = 1;
   flick(rx, ry);
  }
 } else hyp(rx, ry) < .3 && (padF.r = 0);
 hit(11) && skill(0, 0);
}

addEventListener("pointerdown", e => {
 padOn && e.pointerType === "touch" && padUse(false);
}, true);

const turnIn = (x, y) => fp() ? fpIn(x, y) : tall && true ? {
 x: -y,
 z: x
} : {
 x: x,
 z: y
}, flick = (x, y) => {
 const v = turnIn(x, y);
 skill(v.x, v.z);
};

const inp = () => {
 const r = raw();
 if (fp()) return {
  ...fpIn(r.x, r.y),
  run: r.run
 };
 return tall && true ? {
  x: -r.y,
  z: r.x,
  run: r.run
 } : {
  x: r.x,
  z: r.y,
  run: r.run
 };
};

const ICO = {
 x: '<svg viewBox="0 0 32 32" stroke="#7fb0ff"><path d="M8 8l16 16M24 8 8 24"/></svg>',
 o: '<svg viewBox="0 0 32 32" stroke="#ff4f6a"><circle cx="16" cy="16" r="9.5"/></svg>',
 q: '<svg viewBox="0 0 32 32" stroke="#ff79d2"><rect x="7" y="7" width="18" height="18" rx="1"/></svg>',
 t: '<svg viewBox="0 0 32 32" stroke="#3ee8c4"><path d="M16 6 27 25H5z"/></svg>'
}, sym = s => (padOn ? s.replace(/Flick the small stick|Press Ctrl with an arrow/, "Flick the right stick").replace("Aim with the arrows", "Aim with the stick").replace("Hold left or right to dive", "Push the stick the way you will dive") : s).replace(/\{([xoqt])\}/g, (_, k) => `<i class="ic">${ICO[k]}</i>`);

for (const k in ICO) $("#b" + k).querySelector("u").innerHTML = ICO[k];

const CTX = {
 atk: {
  x: "Pass",
  o: "Shoot",
  t: "Through",
  q: "Lob · Cross",
  l: ""
 },
 call: {
  x: "Call for it",
  o: "",
  t: "Through",
  q: "Cross",
  l: ""
 },
 def: {
  x: "Light tackle",
  o: "Tackle",
  t: "Hold: press",
  q: "Slide",
  l: "Switch"
 },
 pen: {
  x: "Shoot",
  o: "Shoot",
  t: "Shoot",
  q: "Shoot",
  l: ""
 },
 save: {
  x: "Dive",
  o: "Dive",
  t: "Dive",
  q: "Dive",
  l: ""
 },
 hatk: {
  x: "Pass",
  o: "Move",
  t: "Lob",
  q: "Shoot",
  l: "Screen"
 },
 hdef: {
  x: "Switch",
  o: "Jump",
  t: "Jump",
  q: "Steal",
  l: "Double"
 }
};

let ctxNow = "";

CTX.def1 = {
 ...CTX.def,
 l: ""
};

let ctxT = 0, ctxW = "";

function context(c) {
 if (c === ctxNow) {
  ctxW = "";
  return;
 }
 if (ctxNow && c !== ctxW) {
  ctxW = c;
  ctxT = T0;
  return;
 }
 if (ctxNow && T0 - ctxT < .35) return;
 ctxW = "";
 ctxNow = c;
 for (const k of [ "x", "o", "q", "t" ]) $("#b" + k + " span").textContent = CTX[c][k];
 $("#bl").textContent = "Switch";
 $("#bl").classList.toggle("off", !CTX[c].l);
}

const taps = {}, tapN = k => {
 const t = now(), q = taps[k] ||= {
  t: -9,
  n: 0
 };
 q.n = t - q.t < .42 ? q.n + 1 : 1;
 q.t = t;
 return q.n;
};

function skill(x, z) {
 if (screen !== "game" || replay || g.ph !== "play") return;
 const o = g.b.own >= 0 ? g.pl[g.b.own] : null;
 o && o.t === 0 && !o.gk && act({
  k: "t",
  x: x,
  z: z
 });
}

function press(k, down) {
 // x, o, q (square), t (triangle), l (L1), as on the pad he knows
 if (screen !== "game" || false) return;
 const btn = $("#b" + k);
 btn.classList.toggle("down", down);
 if (replay) {
  down && endReplay();
  return;
 }
 const i = inp(), c = g.pl[g.ctl];
 if (g.ph !== "play" && g.ph !== "set") {
  down && (held[k] = 0);
  return;
 }
 const att = attacking(), n = down ? tapN(k) : 0;
 if (down) {
  if (att && n === 2 && k === "x" && S.onetwo(g, 0)) {
   held.x = 0;
   return;
  }
  if (att && n === 2 && (k === "t" || k === "q") && S.loft(g, 0)) {
   held[k] = 0;
   return;
  }
  if (k === "o" && n > 1 && c && S.again(g, c)) {
   held.o = 0;
   callout(c.st.fin === 2 ? "Chip" : "Finesse");
   return;
  }
  if (k === "l") {
   att || S.swap(g, 0);
   return;
  }
  held[k] = now();
  if (att) ; else {
   held[k] = 0;
   if (k === "t") g.press2 = g.call = true; else {
    if (!c) return;
    if (k === "x") S.light(g, c); else {
     if (k === "q" && n > 1 && S.superSlide(g, c)) return;
     S.tackle(g, c, k === "q");
    }
   }
  }
 } else {
  k === "t" && (g.press2 = g.call = false);
  const h = held[k] ? now() - held[k] : 0;
  if (!held[k]) return;
  held[k] = 0;
  if (!att) return;
  act(k === "o" ? {
   k: "s",
   pow: clamp((h - .05) / .65, .1, 1),
   aim: hyp(i.x, i.z) > .3 && Math.abs(i.z) > .22 ? clamp(i.z * 1.25, -1, 1) : null
  } : {
   k: "p",
   x: i.x,
   z: i.z,
   how: k === "q" ? 1 : k === "t" ? 2 : 0,
   pw: clamp((h - .2) / .45, 0, 1)
  });
 }
}

const busy = o => o.st && o.st.k !== "juggle";

function act(a) {
 if (g.ph === "set") return run(g.pl[g.taker], a);
 const o = g.b.own >= 0 ? g.pl[g.b.own] : null;
 o && o.t === 0 && !busy(o) ? run(o, a) : buf = {
  ...a,
  till: now() + .55
 };
}

function run(o, a) {
 buf = null;
 g.pw = a.pw || 0;
 if (g.lock >= 0 && o.id !== g.lock) {
  const m = g.pl[g.lock];
  a.k === "p" && S.pass(g, o, m.x - o.x, m.z - o.z, a.how);
  return;
 }
 a.k === "p" ? S.pass(g, o, a.x, a.z, a.how === 2 ? 2 : a.how === 1) : a.k === "s" ? S.shoot(g, o, a.pow, a.aim) : S.trick(g, o, a.x, a.z);
}

for (const k of [ "x", "o", "q", "t", "l" ]) {
 const b = $("#b" + k);
 b.addEventListener("pointerdown", e => {
  e.preventDefault();
  try {
   b.setPointerCapture(e.pointerId);
  } catch {}
  press(k, true);
 });
 for (const n of [ "pointerup", "pointercancel" ]) b.addEventListener(n, e => {
  e.preventDefault();
  press(k, false);
 });
 b.addEventListener("contextmenu", e => e.preventDefault());
}

{
 const b = $("#bS"), on = v => e => {
  e.preventDefault();
  sprint = v;
  b.classList.toggle("down", v);
 };
 b.addEventListener("pointerdown", e => {
  try {
   b.setPointerCapture(e.pointerId);
  } catch {}
  on(true)(e);
 });
 for (const n of [ "pointerup", "pointercancel" ]) b.addEventListener(n, on(false));
 b.addEventListener("contextmenu", e => e.preventDefault());
 const s = $("#rst"), cap = s.querySelector("i");
 let id = null, fired = 0, o = [ 0, 0 ];
 s.addEventListener("pointerdown", e => {
  e.preventDefault();
  id = e.pointerId;
  fired = 0;
  try {
   s.setPointerCapture(id);
  } catch {}
  const r = s.getBoundingClientRect();
  o = [ r.left + r.width / 2, r.top + r.height / 2 ];
  s.classList.add("on");
 });
 s.addEventListener("pointermove", e => {
  if (e.pointerId !== id) return;
  let x = (e.clientX - o[0]) / 34, y = (e.clientY - o[1]) / 34;
  const l = hyp(x, y);
  if (l > 1) {
   x /= l;
   y /= l;
  }
  cap.style.transform = `translate(${x * 24}px,${y * 24}px)`;
  if (l > .75 && !fired) {
   fired = 1;
   flick(x, y);
  }
  l < .3 && (fired = 0);
 });
 for (const n of [ "pointerup", "pointercancel" ]) s.addEventListener(n, e => {
  if (e.pointerId !== id) return;
  id = null;
  cap.style.transform = "";
  s.classList.remove("on");
  fired || n !== "pointerup" || skill(0, 0);
 });
}

addEventListener("pointerdown", e => {
 if (screen !== "game" || e.target.closest("button,#rst")) return;
 if (replay || !$("#legend").hidden) {
  endReplay();
  return;
 }
 if (e.pointerType !== "mouse" && e.clientX > W * .5 && nearest(e)) return;
 if (e.pointerType === "mouse" || stick.id !== null || e.clientX > W * (tall ? .52 : .5)) return;
 fl.on = 0;
 Object.assign(stick, {
  id: e.pointerId,
  ox: clamp(e.clientX, 70, W),
  oy: Math.min(H - 70, e.clientY),
  x: 0,
  y: 0
 });
 drawStick();
});

addEventListener("pointermove", e => {
 if (e.pointerId !== stick.id) return;
 const m = 50;
 let x = (e.clientX - stick.ox) / m, y = (e.clientY - stick.oy) / m, l = hyp(x, y);
 if (l > 1.5) {
  stick.ox += x / l * (l - 1.5) * m;
  stick.oy += y / l * (l - 1.5) * m;
 }
 if (l > 1) {
  x /= l;
  y /= l;
 }
 l < .14 && (x = y = 0);
 stick.x = x;
 stick.y = y;
 twice(l, x, y);
 drawStick();
});

for (const n of [ "pointerup", "pointercancel" ]) addEventListener(n, e => {
 if (e.pointerId === stick.id) {
  stick.id = null;
  stick.x = stick.y = 0;
  drawStick();
 }
});

// a thumb that lands beside a button still means that button
function nearest(e) {
 let b = null, d = tall ? 70 : 84;
 for (const id of [ "bx", "bo", "bq", "bt", "bl", "rst" ]) {
  const n = $("#" + id), r = n.getBoundingClientRect();
  if (!r.width) continue;
  const q = hyp(Math.max(0, Math.abs(e.clientX - r.left - r.width / 2) - r.width / 2), Math.max(0, Math.abs(e.clientY - r.top - r.height / 2) - r.height / 2)) + (id === "rst" ? 14 : 0);
  if (q < d) {
   d = q;
   b = n;
  }
 }
 if (!b) return false;
 e.snapped = true;
 const E = (t, v) => b.dispatchEvent(new PointerEvent(t, { pointerId: v.pointerId, pointerType: "touch", clientX: v.clientX, clientY: v.clientY, cancelable: true, bubbles: false }));
 E("pointerdown", e);
 if (!b.hasPointerCapture?.(e.pointerId)) {
  const mv = v => v.pointerId === e.pointerId && E("pointermove", v), up = v => {
   if (v.pointerId !== e.pointerId) return;
   E("pointerup", v);
   removeEventListener("pointermove", mv);
   removeEventListener("pointerup", up);
   removeEventListener("pointercancel", up);
  };
  addEventListener("pointermove", mv);
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
 }
 return true;
}

const fl = {
 t: -9,
 on: 0,
 x: 0,
 y: 0
};

function twice(l, x, y) {
 if (l < .35) {
  fl.on = 0;
  return;
 }
 if (l < .8 || fl.on) return;
 fl.on = 1;
 const t = now(), k = hyp(x, y) || 1;
 x /= k;
 y /= k;
 if (t - fl.t < .38 && x * fl.x + y * fl.y > .6) {
  fl.t = -9;
  flick(x, y);
 } else {
  fl.t = t;
  fl.x = x;
  fl.y = y;
 }
}

 // the move stick flicked twice the same way is a skill too
const insetL = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sl")) || 0;

function drawStick() {
 if (!touch) return;
 const s = $("#stick"), on = stick.id !== null;
 s.hidden = false;
 s.style.opacity = on ? 1 : .7;
 s.style.left = (on ? stick.ox : tall ? 72 : 106 + insetL) + "px";
 s.style.top = (on ? stick.oy : H - (tall ? 88 : 98)) + "px";
 s.firstElementChild.style.transform = `translate(${stick.x * 38}px,${stick.y * 38}px)`;
 s.classList.toggle("run", hyp(stick.x, stick.y) > .92);
}

const KB = {
 KeyK: "x",
 KeyL: "o",
 Space: "o",
 KeyJ: "q",
 KeyI: "t",
 KeyQ: "l",
 MetaLeft: "o",
 MetaRight: "o"
};

addEventListener("keydown", e => {
 if (e.repeat) return;
 keys[e.code] = 1;
 if (screen === "game" && e.ctrlKey && e.code.startsWith("Arrow")) {
  e.preventDefault();
  keys[e.code] = 0;
  flick(...{
   ArrowUp: [ 0, -1 ],
   ArrowDown: [ 0, 1 ],
   ArrowLeft: [ -1, 0 ],
   ArrowRight: [ 1, 0 ]
  }[e.code]);
  return;
 }
 if (e.code.startsWith("Meta") && (screen !== "game" || attacking())) return;
 if (screen === "game" && KB[e.code]) {
  e.preventDefault();
  press(KB[e.code], true);
 }
 e.code !== "Escape" && e.code !== "KeyP" || (screen === "game" ? pause() : screen === "pause" && resume());
 if (screen === "home" && true) {
  e.code === "ArrowLeft" && turn(-1);
  e.code === "ArrowRight" && turn(1);
 }
});

addEventListener("keyup", e => {
 keys[e.code] = 0;
 KB[e.code] && press(KB[e.code], false);
});

const pts = new Map;

let pd = 0;

const zoom = z => {
 opt.zoom = clamp(z, .7, 2.2);
 save();
};

addEventListener("pointerdown", e => {
 if (screen === "game" && e.target === canvas || e.target.id === "hud") {
  e.pointerId !== stick.id && !e.snapped && pts.set(e.pointerId, [ e.clientX, e.clientY ]);
  pd = 0;
 }
});

addEventListener("pointermove", e => {
 if (!pts.has(e.pointerId)) return;
 pts.set(e.pointerId, [ e.clientX, e.clientY ]);
 if (pts.size < 2 || false) return;
 const [a, b] = [ ...pts.values() ], d = hyp(a[0] - b[0], a[1] - b[1]);
 pd && zoom((opt.zoom || 1) * d / pd);
 pd = d;
});

for (const n of [ "pointerup", "pointercancel" ]) addEventListener(n, e => {
 pts.delete(e.pointerId);
 pd = 0;
});

addEventListener("wheel", e => {
 screen === "game" && zoom((opt.zoom || 1) * Math.exp(.0012 * -e.deltaY));
}, {
 passive: true
});

addEventListener("blur", () => {
 for (const k in keys) keys[k] = 0;
 screen !== "game" || window.TEST || pause();
});

document.addEventListener("visibilitychange", () => {
 document.hidden && screen === "game" && pause();
});

let sx = null;

$("#home").addEventListener("pointerdown", e => {
 sx = e.target.closest("button") ? null : e.clientX;
});

$("#home").addEventListener("pointerup", e => {
 sx !== null && Math.abs(e.clientX - sx) > 50 && turn(e.clientX < sx ? 1 : -1);
 sx = null;
});

/* ---------- pause and end ---------- */ function pause(quiet) {
 if (screen !== "game") return;
 ON.on && quiet !== true && ON.send({
  k: "pause"
 });
 $("#pause h2").textContent = "Paused";
 $("#quit").textContent = "Quit";
 screen = "pause";
 stick.id = null;
 stick.x = stick.y = 0;
 show("pause");
 const L = [ "{x} pass, twice for a one-two", "{o} shoot, twice finesse, three times chip", "{t} through &nbsp; {q} lob or cross. Twice lifts it", "Defending: {x} light tackle, {o} tackle, {q} slide (twice: super slide), hold {t} to press" ];
 $("#keys").innerHTML = [ ...L, touch ? "Skills: small stick, or flick the big one twice &nbsp; Hold a button for power" : "Arrows move, Shift sprints, Space shoots, K I J, Q switches, Ctrl and arrows for skills" ].map((t, i, A) => `<div${i === A.length - 1 && true ? ' id="pskill"' : ""}>${sym(t)}</div>`).join("");
 padKeys();
 ON.on && $("#keys").append(el("div", "", `Connection ${Math.round(ON.rtt || 0)} ms${ON.way === "r" ? ", through a relay" : ""}, picture ${Math.round(perf.f || 0)} a second`));
 tags();
 au.level(.08);
}

$("#view1").onclick = () => {
 opt.fp = !opt.fp;
 camSnap = true;
 save();
 tags();
 g && camera(.016);
};

const tags = () => {
 $("#view1").hidden = false;
 const cap = (q, a, b) => $(q).replaceChildren(el("small", "", a), el("strong", "", b));
 cap("#view1", "View", opt.fp ? "First person" : "Normal");
 cap("#snd", "Sound", opt.sound ? "On" : "Off");
 cap("#lvl", "Difficulty", LEVEL[opt.level]);
 $("#arun").hidden = false;
 $("#lvl").hidden = ON.on;
 cap("#arun", "Sprint", opt.run ? "Auto" : "Button");
 document.body.classList.toggle("arun", !!opt.run);
};

$("#arun").onclick = () => {
 opt.run = !opt.run;
 sprint = false;
 save();
 tags();
};

document.body.classList.toggle("arun", !!opt.run);
document.body.classList.toggle("known", (opt.played.street || 0) > 3);

function resume(quiet) {
 if (ON.on && quiet !== true) {
  if (ON.state === "lost") return;
  ON.send({
   k: "resume"
  });
 }
 screen = "game";
 show(replay && !replay.hold ? "rep" : "hud");
 drawStick();
 au.level(.34);
}

addEventListener("pointerdown", () => { g && g.ph === "intro" && screen === "game" && !ON.on && (g.fast = 1); });

$("#pausebtn").onclick = () => pause();

$("#resume").onclick = () => resume();

$("#snd").onclick = () => {
 opt.sound = !opt.sound;
 au.mute(!opt.sound);
 save();
 tags();
};

$("#lvl").onclick = () => {
 opt.level = (opt.level + 1) % 3;
 g && (g.diff = g.base = opt.level);
 save();
 tags();
};

$("#quit").onclick = () => (ON.send({
 k: "quit"
}), fade(home));

$("#back").onclick = () => {
 ON.send({
  k: "quit"
 });
 fade(home);
};

let trophy = null, champ = 0;

const noChamp = () => {
 champ && (world.ball.visible = true);
 champ = 0;
 trophy && (trophy.visible = false);
 $("#end").classList.remove("champ");
};

function champView() {
 // the cup, alone on the pitch
 trophy || scene.add(trophy = makeTrophy());
 trophy.visible = true;
 const z = 0, t = T0 - champ, a = .5 * Math.sin(t * .22) - .32, D = tall ? 3.5 : 2.7 + .5 * Math.exp(1.2 * -t), rx = Math.cos(a), rz = -Math.sin(a), side = tall ? 0 : .52, up = tall ? -.02 : -.1;
 trophy.position.set(0, 0, z);
 trophy.rotation.y = t * .35;
 trophy.userData.m.forEach((m, i) => {
  m.envMapIntensity = [ 1.9, 1.5 ][i];
 });
 for (const h of humans) h && (h.g.visible = false);
 world.ball.visible = false;
 cam.position.set(Math.sin(a) * D, 1.34, z + Math.cos(a) * D);
 cam.lookAt(-rx * side, 1.24 + up, z - rz * side);
 cam.fov = tall ? 34 : 27;
 cam.updateProjectionMatrix();
 follow(0, z);
 camSnap = true;
}

function finish() {
 if (!g || g.ph !== "end") return;
 const c = cup(), won = g.sc[0] > g.sc[1], level = g.sc[0] === g.sc[1];
 screen = "end";
 show("end");
 let title = won ? "You win" : level ? "Draw" : "You lose", next = "Play again";
 if (c) {
  if (won && c.r === 2) {
   title = "Champions";
   champ = T0;
   opt.cup[opt.sport] = null;
   next = "New cup";
  } else if (won) {
   c.r++;
   next = ROUND[c.r];
  } else {
   title = "Out of the cup";
   opt.cup[opt.sport] = null;
   next = "New cup";
  }
  save();
 }
 $("#end").classList.toggle("champ", !!champ);
 level || fl2.boom(0, 0, glowNow[won ? 0 : 1]);
 fl2.tide = level ? 0 : won ? 30 : -30;
 champ || (tall ? fl2.say(`${g.sc[0]} – ${g.sc[1]}`) : fl2.say(null));
 g.pt = 0;
 if (won) {
  au.clip("cheer", 1);
  joy(champ ? 30 : 9);
 }
 $("#end h2").textContent = title;
 $("#final").innerHTML = `<img alt="" src="${crest(opt.club)}"><span class="big">${g.sc[0]} – ${g.sc[1]}</span><img alt="" src="${crest(foe)}">`;
 const s = g.stats, L = [ [ "Shots", "shots" ], [ "Saves", "saves" ], [ "Skills", "tricks" ], [ "Pannas", "pannas" ], [ "Passes", "passes" ], [ "Tackles", "tackles" ], [ "Fouls", "fouls" ] ];
 $("#stats").innerHTML = L.map(([n, k]) => `<b>${Array.isArray(k) ? k[0] : s[0][k]}</b><span>${n}</span><b>${Array.isArray(k) ? k[1] : s[1][k]}</b>`).join("");
 $("#again").textContent = next;
 $("#back").hidden = false;
 au.level(.14);
}

$("#again").onclick = () => go();

/* ---------- goal screen and replay ---------- */
// where the face is in each photo: x, y, width over height. Upright, the photo is laid so the face is where it should be
const FC = {
 adams: [ .53, .64, .645 ],
 bergkamp: [ .42, .25, 1.485 ],
 cruyff: [ .57, .3, 1.664 ],
 henry: [ .565, .2, 1.78 ],
 iniesta: [ .6, .1, .697 ],
 "messi-goal": [ .655, .31, 1.78 ],
 messi: [ .4, .1, .702 ],
 pires: [ .5, .32, 1 ],
 puyol: [ .37, .28, 1.6 ],
 ronaldinho: [ .53, .27, 1 ],
 vieira: [ .56, .22, .502 ],
 wright: [ .42, .1, .77 ],
 xavi: [ .45, .23, 1.78 ]
};

function layFace(e, f, w, h, x, y) {
 const c = FC[f];
 if (!c) return;
 const ih = Math.max(h, w / c[2]) * 1.02, iw = ih * c[2];
 e.style.backgroundSize = `${iw}px ${ih}px`;
 e.style.backgroundPosition = `${clamp(w * x - iw * c[0], w - iw, 0)}px ${clamp(h * y - ih * c[1], h - ih, 0)}px`;
}

function legend(s) {
 $("#call").replaceChildren();
 const P = PHOTO[s.s.n], k = s.t ? foe : opt.club, l = $("#legend"), i = el("i"), d = el("div"), p = el("p", "", P ? P[0] : TEAMS[k].name);
 l.innerHTML = "";
 if (P) {
  const f = P[2][Math.random() * P[2].length | 0];
  i.style.backgroundImage = faceCss(f);
  i.style.backgroundPosition = FACE[f];
  tall && layFace(i, f, W, H, .5, .3);
  p.append(el("small", "", P[1]));
 } else {
  const c = accent(k);
  i.style.background = `url(${crest(k)}) ${tall ? "50% 34%/68% auto" : "68% 50%/auto 62%"} no-repeat, linear-gradient(100deg, #0d0d10 20%, ${c})`;
 }
 d.append(el("b", "big", `${g.sc[0]} – ${g.sc[1]}`), el("h2", "big", s.s.n), p);
 l.append(i, d);
 show("legend");
 legendT = P ? 2.9 : 2;
}

function record(dt) {
 /* every picture keeps its own time; it stops soon after the goal so the move is still there */ rec.t = (rec.t || 0) + dt;
 if (g.ph === "goal") {
  rec.goal ??= rec.t;
  if (rec.t - rec.goal > .95) return;
 }
 if (rec.length && rec.t - rec[rec.length - 1].at < 1 / 46) return;
 rec.push({
  at: rec.t,
  b: [ g.b.x, g.b.y, g.b.z ],
  p: g.pl.map((p, i) => p.out || !mv()[i].last || false ? null : [ p.x, p.z, p.a, Float32Array.from(mv()[i].last.q), [ ...mv()[i].last.root ] ])
 });
 for (;rec.length > 60 && rec[0].at < rec.t - 4.2; ) rec.shift();
}

function startReplay() {
 const n = rec.length, at = rec.goal ?? rec.t;
 if (n < 30 || at - rec[0].at < .6) {
  replay = {
   hold: 1
  };
  return fade(async () => next());
 }
 const cut = Math.max(rec[0].at, at - 3), end = Math.min(rec[n - 1].at, at + .85);
 replay = {
  hold: 1
 };
 fade(async () => {
  replay = {
   f: cut,
   end: end,
   side: g.goalT ? -1 : 1,
   z: Math.random() < .5 ? 1 : -1,
   look: null,
   goal: at,
   from: cut,
   take: 0,
   who: g.scorer
  };
  show("rep");
  fl2.calm();
  fl2.tide = 0;
  U2.tide.value = 0;
  U2.hal.value.forEach(v => v.z = 0);
  U2.clkA.value = fl2.clkW = 0;
  lb = null;
  trail.mesh.visible = false;
 });
}

function endReplay() {
 g?.view && ($("#legend").hidden === false || replay && !replay.hold && !replay.done) && ON.send({
  k: "skip"
 });
 if (!$("#legend").hidden) {
  legendT = 0;
  return;
 }
 if (!replay || replay.hold || replay.done) return;
 replay.done = 1;
 fade(async () => next());
}

function next() {
 replay = null;
 if (!g) return;
 setQ();
 $("#call").className = "big";
 S.next(g, true);
 fl2.say(null);
 fl2.calm();
 fl2.tide = 0;
 g.view && (g.wait = 1);
 rec = [];
 tipN++;
 buf = null;
 camSnap = true;
 for (const m of mv()) {
  m.fade = 0;
  m.key = "run";
 }
 screen === "game" && show("hud");
 hudKey = "";
 humans.forEach((h, i) => {
  h.g.visible = !!g.pl[i] && !g.pl[i].out;
 });
}

function playReplay(dt) {
 const r = replay;
 if (r.hold || r.done) return;
 r.f += dt * (r.take ? r.f > r.goal + .15 ? .7 : .36 : r.goal - r.f < .5 ? .55 : .95);
 if (!r.take && r.f >= r.goal + .16) {
  /* and once more from behind the goal */ r.take = 1;
  r.f = Math.max(r.from, r.goal - .8);
  r.look = null;
 }
 if (r.f >= r.end - .01) {
  endReplay();
  r.f = r.end - .011;
 }
 let i = 0;
 while (i < rec.length - 2 && rec[i + 1].at <= r.f) i++;
 const a = rec[i], b = rec[i + 1], k = clamp((r.f - a.at) / (b.at - a.at || 1), 0, 1), L = (x, y) => x + (y - x) * k;
 world.ball.position.set(L(a.b[0], b.b[0]), L(a.b[1], b.b[1]), L(a.b[2], b.b[2]));
 a.p.forEach((p, n) => {
  const q = b.p[n], h = humans[n];
  h.g.visible = !!(p && q);
  if (!p || !q) return;
  h.full(hyp(p[0] - cam.position.x, p[1] - cam.position.z) < 13);
  h.g.position.set(L(p[0], q[0]), .012, L(p[1], q[1]));
  h.g.rotation.y = p[2] + Math.atan2(Math.sin(q[2] - p[2]), Math.cos(q[2] - p[2])) * k;
  const P = h.pose;
  P.q.set(p[3]);
  P.root.set(p[4]);
  P.mix({
   q: q[3],
   root: q[4]
  }, k);
  h.write(P);
 });
 if (lb) { const P = fl2.paint.u, C = U2[g.goalT ? "cB" : "cA"].value; P.p0.value.set(...lb); P.p1.value.set(world.ball.position.x, world.ball.position.z); P.w.value = .24; const lo = Math.exp(-world.ball.position.y); P.c.value.set((C.r + .2) * lo, (C.g + .2) * lo, (C.b + .2) * lo); U2.ball.value.set(world.ball.position.x, world.ball.position.z, world.ball.position.y, .2); }
 lb = [ world.ball.position.x, world.ball.position.z ];
 humans.forEach((h, n) => n < 8 && feet(h, n, !h.g.visible));
 const bx = world.ball.position.x, bz = world.ball.position.z, by = world.ball.position.y, hl = S.HL, hw = S.HW, B = 1;
 const near = r.take ? 1.2 : 2.2;
 if (r.take) {
  /* inside the net, the shot comes at you */ cam.position.set(r.side * (hl + .62), 1.05, (rec[rec.length - 1].b[2] > 0 ? -1 : 1) * 1.05);
 } else {
  /* alongside the move, always from the same side, far enough to see who is free */ const q = rec[Math.min(rec.length - 1, i + 16)].b, X = clamp((bx + q[0]) / 2 - r.side * 2.6, 2 - hl, hl - 3), Z = clamp(bz * .35 + r.z * 6.6, -hw + .5, hw - .5);
  r.px = r.px == null ? X : r.px + (X - r.px) * Math.min(1, dt * 2.6);
  r.pz = r.pz == null ? Z : r.pz + (Z - r.pz) * Math.min(1, dt * 2);
  cam.position.set(r.px, 1.65, r.pz);
 }
 for (let n = 0; n < humans.length; n++) {
  const h = humans[n];
  h.g.visible && hyp(h.g.position.x - cam.position.x, h.g.position.z - cam.position.z) < near && (h.g.visible = false);
 }
 r.look ||= new T.Vector3(bx, .8, bz);
 r.look.lerp(r.take ? wl.set(bx * .75 + r.side * (hl - 5) * .25, .5 + by * .5, bz * .8) : wl.set(bx + r.side * 1.2, .7 + by * .35, bz), Math.min(1, dt * 8));
 cam.lookAt(r.look);
 cam.fov = tall ? r.take ? 54 : 50 : r.take ? 46 : 38;
 cam.updateProjectionMatrix();
 follow(bx, bz);
}

/* ---------- camera ---------- */ let camSnap = true;

const cp = new T.Vector3, cl = new T.Vector3, wp = new T.Vector3, wl = new T.Vector3;

const follow = (x, z) => {};

/* ---------- through his own eyes ---------- */ const FP = {
 a: 0,
 id: -1,
 t: 0,
 p: new T.Vector3,
 from: new T.Vector3,
 y: -.3,
 hid: null,
 on: false
}, fp = () => opt.fp && !!g && !replay && [ "play", "ready", "dead", "set" ].includes(g.ph) && [ "game", "pause" ].includes(screen) && !!g.pl[g.ctl];

const fpIn = (x, y) => {
 const s = Math.sin(FP.a), c = Math.cos(FP.a);
 return {
  x: -y * s - x * c,
  z: -y * c + x * s
 };
}, wr = a => Math.atan2(Math.sin(a), Math.cos(a));

function eyes(dt) {
 const p = g.pl[g.ctl], h = humans[g.ctl], b = g.b, own = b.own === p.id, sc = h.g.scale.x, H = mv()[g.ctl].last ? h.pose.at(5) : [ 0, 1.6, 0 ], s = Math.sin(p.a), c = Math.cos(p.a), v = hyp(p.vx, p.vz), first = !FP.on;
 if (FP.hid !== h) {
  if (FP.hid) {
   FP.hid.head.visible = true;
   FP.hid.hair.visible = !!FP.hid.hasHair;
   FP.hid.cut.value = 0;
  }
  FP.hid = h;
 }
 if (FP.id !== p.id) {
  FP.from.copy(FP.p);
  FP.t = first ? 0 : .32;
  FP.id = p.id;
 }
 FP.on = true;
 h.head.visible = h.hair.visible = false;
 h.cut.value = 12;
 const d = hyp(b.x - p.x, b.z - p.z), aim = own ? v > .8 ? Math.atan2(p.vx, p.vz) : p.a : d > 1.2 ? Math.atan2(b.x - p.x, b.z - p.z) : p.a, e = wr(aim - FP.a), rate = own ? 2.6 : 4.2;
 FP.a = first ? aim : wr(FP.a + clamp(e * rate, -3.4, 3.4) * dt);
 const down = own ? tall ? -.6 : -.55 : -clamp(.34 - d * .012, .1, .34);
 FP.y += (down - FP.y) * Math.min(1, dt * 4);
 const fw = -.06, Y = (H[1] * .35 + (p.h || h.p.h / 100) * .93 / sc * .65) * sc + .07 + (p.y || 0);
 V.set(p.x + (H[0] * c * .3 + H[2] * s * .55) * sc + Math.sin(FP.a) * fw, Y, p.z + (-H[0] * s * .3 + H[2] * c * .55) * sc + Math.cos(FP.a) * fw);
 /* never through the fence */ V.x = clamp(V.x, .5 - S.HL, S.HL - .5);
 V.z = clamp(V.z, .5 - S.HW, S.HW - .5);
 first && FP.p.copy(V);
 FP.p.lerp(V, 1 - Math.exp(26 * -dt));
 FP.t = Math.max(0, FP.t - dt);
 const k = FP.t / .32;
 cam.position.copy(FP.p).lerp(FP.from, k * k * (3 - 2 * k));
 if (shake > 0) {
  shake -= dt;
  cam.position.y += .03 * (Math.random() - .5);
 }
 const cy = Math.cos(FP.y);
 cam.up.set(0, 1, 0);
 wl.set(cam.position.x + Math.sin(FP.a) * cy, cam.position.y + Math.sin(FP.y), cam.position.z + Math.cos(FP.a) * cy);
 cam.lookAt(wl);
 cam.near = .06;
 cam.fov = tall ? 84 : 76;
 cam.updateProjectionMatrix();
 cp.copy(cam.position);
 cl.copy(wl);
 for (const m of world.back || []) m.visible = true;
 follow(p.x, p.z);
 tagsFP();
}

function noEyes() {
 if (!FP.on) return;
 FP.on = false;
 if (FP.hid) {
  FP.hid.head.visible = true;
  FP.hid.hair.visible = !!FP.hid.hasHair;
  FP.hid.cut.value = 0;
  FP.hid = null;
 }
 cam.near = .15;
 camSnap = true;
 for (const e of $("#tagsfp").children) e.hidden = true;
}

function tagsFP() {
 const box = $("#tagsfp");
 let n = 0;
 for (const q of g.pl) {
  if (q.t || q.id === g.ctl || q.out) continue;
  const d = hyp(q.x - cam.position.x, q.z - cam.position.z);
  pv.set(q.x, (q.h || q.s.h / 100) + .32 + (q.y || 0), q.z).project(cam);
  if (pv.z > 1 || Math.abs(pv.x) > 1.05 || Math.abs(pv.y) > 1.1 || d > 55) continue;
  const e = box.children[n] || box.appendChild(el("span"));
  n++;
  e.hidden = false;
  e.textContent !== q.s.n && (e.textContent = q.s.n);
  e.style.transform = `translate(${(pv.x + 1) / 2 * W}px,${(1 - pv.y) / 2 * H}px) translate(-50%,-100%) scale(${clamp(1.15 - d * .012, .62, 1)})`;
  e.style.opacity = clamp(1.3 - d / 45, .35, 1);
 }
 for (;n < box.children.length; n++) box.children[n].hidden = true;
}

function camera(dt) {
 if (champ && screen === "end") return champView();
 if (fp()) return eyes(dt);
 noEyes();
 let fov = 32;
 const wide = clamp((W / H - 1.3) / .9, 0, 1);
 if (g) {
  const b = g.b, c = g.pl[g.ctl];
  let fx = b.x * .86 + (c ? c.x * .14 : 0) + (g.lock >= 0 && c ? clamp(.3 * (c.x - b.x), -9, 9) : 0);
  let fz = b.z, ex = 0;
  tall && c && c.x < b.x && (fx -= clamp(.5 * (b.x - c.x - 1.6), 0, 2.4)) /* his man stays above the buttons */;
  if (tall && c && [ "play", "dead" ].includes(g.ph)) {
   /* upright the picture is narrow: look between his man and the ball, a little ahead of it, and step back when they are apart */ const B = false, dz = c.z - b.z, vz = b.own >= 0 ? g.pl[b.own].vz : b.vz, want = clamp((hyp(c.x - b.x, dz * 1.5) - (B ? 5 : 2.6)) * (B ? .85 : .7), 0, B ? 13 : 4.5);
   g.ex = (g.ex || 0) + (want - (g.ex || 0)) * Math.min(1, dt * (want > (g.ex || 0) ? 5 : 1.4));
   ex = g.ex;
   fz += clamp(dz * .46, B ? -7 : -3, B ? 7 : 3) + clamp(vz * .24, B ? -3 : -1.2, B ? 3 : 1.2);
  }
  if (g.ph !== "goal" && g.ph !== "goalx") {
   /* a calm operator: small movements of the ball leave the picture still, bigger ones move it once, smoothly */ const f = camSnap || !g.fc ? g.fc = { x: fx, z: fz, X: fx, Z: fz, u: 0, w: 0 } : g.fc, dx = tall ? .8 : 1.7, dz = tall ? .7 : 1.5, e = Math.min(.05, dt), W0 = 3.6;
   f.X = clamp(f.X, fx - dx, fx + dx);
   f.Z = clamp(f.Z, fz - dz, fz + dz);
   f.u += (W0 * W0 * (f.X - f.x) - 2 * W0 * f.u) * e;
   f.w += (W0 * W0 * (f.Z - f.z) - 2 * W0 * f.w) * e;
   f.x += f.u * e;
   f.z += f.w * e;
   fx = f.x;
   fz = f.z;
  } else g.fc = null;
  if (g.ph === "intro") {
   /* down out of the roof while the floor lights up */
   const e = clamp(g.pt / 2.3, 0, 1), k = 1 - (1 - e) ** 3;
   tall ? (wp.set(-9 - 2.4 * k, 20 - 12.1 * k, 0), wl.set(-3 + 5.4 * k, .3, 0), fov = 52) : (wp.set(0, 19 - 13.9 * k, 9 + (8 + 3 * (1 - wide)) * k), wl.set(0, 1.1 * k, -1), fov = 46 - 14 * k);
   camSnap = true;
  } else if (g.ph === "goal" || screen === "end") {
   /* up and back, so the whole floor can be read */
   const s = Math.sign(b.x || 1), e = Math.min(1, g.pt / 2.6), k = e * e * (3 - 2 * e);
   if (tall) { wp.set(-15 - 3 * k, 13 + 5 * k, 0); wl.set(-.5, 0, 0); fov = 62; } else { wp.set(s * (8 - 7 * k), 5.2 + 7.2 * k, 17 + 2.2 * k); wl.set(s * (9 - 8.4 * k), .4 * (1 - k), -.6 * k); fov = 32 + 6 * k; }
  } else if (g.ph === "goalx") {
   const s = g.pl[g.scorer];
   g.shown || (g.shown = camSnap = true);
   const k = g.pt - 1.05, L = 1;
   wp.set(s.x + (tall ? 0 : -.9 * L) + k * .25, 1, S.HW + 4.6 < s.z + 4 ? S.HW + 4.6 : s.z + (tall ? 5.8 : 4.6) * L - k * .3);
   wl.set(s.x + (tall ? 0 : -.55), 1.12, s.z);
   fov = tall ? 40 : 33;
  } else if (tall) {
   const side = (k, m) => Math.sign(fz) * Math.max(Math.abs(fz) * k, Math.abs(fz) - m);
   wp.set(clamp(fx - 11.4 - ex * .8, -S.HL - 12, S.HL), 7.9 + ex * .55, side(.6, 1.9));
   wl.set(clamp(fx + 2.4 - ex * .15, -S.HL, S.HL - .5), .3, side(.74, 1.3));
   fov = 52;
  } else {
   const R1 = touch && !padOn ? 3.1 : 0; /* at that end he looks a little further, so the goal is clear of the buttons */
   wp.set(clamp(fx * .86 + (R1 * clamp((fx - 4) / 5, 0, 1) + (R1 ? 1.2 * clamp((fx + 5) / 5, 0, 1) : 0)), -8.4, 8.4 + R1 * 1.3), 5.1, 17 + 3 * (1 - wide) + fz * .14);
   wl.set(clamp(fx * .92 + (R1 * clamp((fx - 4) / 5, 0, 1) + (R1 ? 1.2 * clamp((fx + 5) / 5, 0, 1) : 0)), -9.4, 9.4 + R1 * 1.3), 1.1, fz * .28 - 1);
   fov = 32;
  }
  follow(b.x, b.z);
 } else {
  const s = Math.sin(T0 * .16) * .35;
  if (tall) {
   wp.set(s, 1.35, 9.1);
   wl.set(0, .7, 0);
   fov = clamp(2 * Math.atan(2.45 / 9.1 / cam.aspect) * 57.3, 30, 62);
  } else {
   wp.set(-1.12 + s, 1.12, 7.4);
   wl.set(-1.12, .70, 0);
   fov = 25;
  }
  follow(0, 0);
 }
 for (const m of world.back || []) m.visible = !(g && tall);
 const k = camSnap ? 1 : 1 - Math.exp(-dt * (g && (g.ph === "goal" || screen === "end") ? 4.5 : 14));
 cp.lerp(wp, k);
 cl.lerp(wl, k);
 camSnap = false;
 cam.position.copy(cp);
 if (shake > 0) {
  shake = Math.max(0, shake - dt);
  const q = .045 * (shake / .3) ** 2;
  cam.position.x += Math.sin(T0 * 41) * q;
  cam.position.y += Math.sin(T0 * 53 + 1) * q * .7;
 }
 cam.lookAt(cl);
 g && screen !== "end" && ![ "goal", "pen" ].includes(g.ph) && (fov = 2 * Math.atan(Math.tan(fov / 114.6) / (opt.zoom || 1)) * 57.3);
 cam.fov = cam.fov < 1 ? fov : cam.fov + (fov - cam.fov) * k;
 cam.updateProjectionMatrix();
}

/* ---------- the trace of a hard shot ---------- */ const trail = (() => {
 const N = 12, P = [], pos = new Float32Array(N * 6), col = new Float32Array(N * 8).fill(1), geo = new T.BufferGeometry, I = [];
 for (let i = 0; i < N - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
 geo.setAttribute("position", new T.BufferAttribute(pos, 3));
 geo.setAttribute("color", new T.BufferAttribute(col, 4));
 geo.setIndex(I);
 const m = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
 m.frustumCulled = false;
 m.renderOrder = 5;
 m.visible = false;
 scene.add(m);
 let k = 0;
 const a = new T.Vector3, c = new T.Vector3, u = new T.Vector3;
 return {
  mesh: m,
  step(b, dt) {
   const v = hyp(b.vx, b.vz), on = b.own < 0 && v > 14 && g.ph === "play";
   k += ((on ? Math.min(1, (v - 14) / 9 + .35) : 0) - k) * Math.min(1, dt * (on ? 20 : 9));
   P.unshift([ b.x, b.y + .012, b.z ]);
   P.length > N && P.pop();
   if (b.own >= 0 || hyp(P[0][0] - (P[1]?.[0] ?? P[0][0]), P[0][2] - (P[1]?.[2] ?? P[0][2])) > 2) P.length = 1;
   m.visible = k > .02 && P.length > 3;
   if (!m.visible) return;
   for (let i = 0; i < N; i++) {
    const p = P[Math.min(i, P.length - 1)], q = P[Math.min(i + 1, P.length - 1)], o = P[Math.max(0, Math.min(i, P.length - 1) - 1)], w = .085 * (1 - i / (N - 1));
    a.set(o[0] - q[0], o[1] - q[1], o[2] - q[2]);
    c.set(cam.position.x - p[0], cam.position.y - p[1], cam.position.z - p[2]);
    u.crossVectors(a, c).normalize().multiplyScalar(w);
    pos.set([ p[0] + u.x, p[1] + u.y, p[2] + u.z, p[0] - u.x, p[1] - u.y, p[2] - u.z ], i * 6);
    col[i * 8 + 3] = col[i * 8 + 7] = .34 * k * (1 - i / (N - 1));
   }
   geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true;
  }
 };
})();

/* ---------- the loop ---------- */ const M4 = new T.Matrix4, V3 = new T.Vector3, V = new T.Vector3, QI = new T.Quaternion, bq = new T.Quaternion, ax = new T.Vector3, pv = new T.Vector3;

let bx0 = 0, bz0 = 0;

const col3 = c => new T.Color(c), WHT = [ 1, 1, 1 ];
let lb = null, lf = [], laneK = 0;
function feet(h, n, out) {
 /* where the boots are */
 const S = h.g.scale.x, cs = Math.cos(h.g.rotation.y), sn = Math.sin(h.g.rotation.y);
 [ 16, 20 ].forEach((j, q) => { const a = h.pose.at(j), t = h.pose.at(j + 1), x = (a[0] + t[0]) / 2 * S, z = (a[2] + t[2]) / 2 * S; U2.feet.value[n * 2 + q].set(out ? 99 : h.g.position.x + x * cs + z * sn, h.g.position.z - x * sn + z * cs, Math.max(0, Math.min(a[1], t[1] + .02) * S - .03)); });
}

function live2(dt, i) {
 const b = g.b, P = fl2.paint.u, on = [ "play", "ready", "set" ].includes(g.ph), O = b.own >= 0 ? g.pl[b.own] : null, tm = O ? O.t : b.lastT, C = fl2.u[tm ? "cB" : "cA"].value, v = O ? hyp(O.vx, O.vz) : hyp(b.vx, b.vz, b.vy);
 /* the trail of the ball */
 if (!lb || hyp(lb[0] - b.x, lb[1] - b.z) > 3) lb = [ b.x, b.z ];
 const hotS = !!b.shot?.hot, k = O ? .35 + Math.min(.4, v * .05) : Math.min(1.6, .35 + v * .055), lo = Math.exp(-Math.max(0, b.y - .11) * 1.1);
 P.p0.value.set(...lb); P.p1.value.set(b.x, b.z); P.w.value = O ? .20 : .17 + Math.min(.34, v * .011);
 hotS ? P.c.value.set(2.4 * lo, 1.3 * lo, .25 * lo) : P.c.value.set((C.r * .8 + .18) * k * lo, (C.g * .8 + .18) * k * lo, (C.b * .8 + .18) * k * lo);
 lb = [ b.x, b.z ];
 g.pl.forEach((p, n) => {
  const c = U2[p.t ? "cB" : "cA"].value, s = Math.min(.30, hyp(p.vx, p.vz) * .035) + (p.boost > 0 ? .3 : 0) + (p.st?.k === "slide" ? .6 : 0), l = lf[n] || [ p.x, p.z ];
  P.F0.value[n].set(p.out ? 99 : l[0], l[1], p.out ? 99 : p.x, p.z); P.FC.value[n].set(c.r * s, c.g * s, c.b * s); lf[n] = hyp(l[0] - p.x, l[1] - p.z) > 2 ? null : [ p.x, p.z ];
  feet(humans[n], n, p.out);
  const me = p.id === g.ctl && on && screen !== "end"; U2.hal.value[n].set(p.x, p.z, p.out || g.ph === "goal" || g.ph === "end" ? 0 : me ? .56 : .40, me ? 1 : 0);
  const H = U2.halc.value[n], c2 = me ? WHT : [ c.r * .85 + .10, c.g * .85 + .10, c.b * .85 + .10 ]; H.set(...c2);
 });
 U2.ball.value.set(b.x, b.z, Math.max(0, b.y - .11), O ? 0 : Math.min(.8, v * .03));
 /* the floor leans to whoever is pushing */
 const push = clamp(b.x * .62 + (O ? (O.t ? -1 : 1) * 2.2 : 0), -10, 10); g.ph === "goal" || (fl2.tide = push);
 fl2.hotW = g.style[0] >= 1 && O?.t === 0 || hotS && b.lastT === 0 ? .8 : 0;
 fl2.clkW = on ? .75 : 0; const s = Math.ceil(Math.max(0, g.clock)); fl2.time(g.gold ? "GOLD" : `${s / 60 | 0}:${String(s % 60).padStart(2, "0")}`);
 /* the ball he is about to play, or the one on its way */
 const c = g.pl[g.ctl]; let L = null;
 if (on && c && screen === "game" && !replay) {
  if (b.own === g.ctl && held.o && !c.st) { const pw = clamp((now() - held.o - .05) / .65, .05, 1), az = i && hyp(i.x, i.z) > .3 && Math.abs(i.z) > .22 ? clamp(i.z * 1.25, -1, 1) : null; L = [ b.x, b.z, S.HL, az == null ? 0 : az * 1.26, .10 + .16 * pw, 1.5 + pw * 4, [ 1, 1 - .55 * pw, .9 - .85 * pw ], .8 + pw * .5 ]; }
  else if (b.own === g.ctl) { const q = S.target(g, c, i?.x || 0, i?.z || 0); if (q && hyp(i?.x || 0, i?.z || 0) > .3) { L = [ b.x, b.z, q.x, q.z, .07, 1.3, [ .8, .9, 1 ], .5 ]; U2.hal.value[q.id].w = .4; const d0 = Street.lane(g, 0, b.x, b.z, q.x, q.z), B = d0 < .62 && !g.open ? bank(g, 0, b.x, b.z, q.x, q.z) : null; if (B && B.L > d0 + .35 && B.L > .7) L[8] = B; } }
  else if (b.own < 0 && b.to >= 0 && g.pl[b.to].t === 0) { const q = g.pl[b.to]; U2.hal.value[q.id].w = 1; }
 }
 laneK += ((L ? L[7] : 0) - laneK) * Math.min(1, dt * 14);
 if (L) { const B = L[8]; U2.lan2k.value = B ? 1 : 0; B && U2.lan2.value.set(B.wx, B.wz, L[2], L[3]); U2.lane.value.set(L[0], L[1], B ? B.wx : L[2], B ? B.wz : L[3]); U2.laneC.value.set(...L[6]); U2.laneP.value.set(laneK, 1, L[4], L[5]); } else U2.laneP.value.x = laneK < .02 ? 0 : laneK;
}

function project() {
 const s = $("#names").children;
 for (let i = 0; i < s.length; i++) {
  const Q = spots()[i];
  if (!Q) continue;
  pv.set(Q[0], -.12, Q[1] + .3).project(cam);
  s[i].style.left = (pv.x + 1) / 2 * W + "px";
  s[i].style.top = Math.min(H - (tall ? 270 : 118), (1 - pv.y) / 2 * H) + "px";
 }
}

export function frame(dt) {
 if (g?.view) {
  ON.pump(dt);
  if ((replay && !replay.hold && !replay.done || !$("#legend").hidden) && ![ "goal", "end" ].includes(g.ph)) {
   $("#legend").hidden || show("hud");
   g.legend = null;
   replay = {
    hold: 1
   };
   fade(async () => next());
  }
 } else g?.duo && g.ph === "intro" && !ON.ready && (g.pt = Math.min(g.pt, .2));
 T0 += dt;
 world.time.value += dt;
 joyT = Math.max(0, joyT - dt);
 const b0 = g?.b, hot = g && false ? clamp((Math.abs(b0.x) - 28) / 20, 0, 1) * .28 : 0, j = g ? joyT > 0 ? 1.1 : .1 + hot + .1 * (g.style[0] + g.style[1]) : 0;
 world.joy.value += (j - world.joy.value) * Math.min(1, dt * 5);
 if (g) {
  if (replay && !replay.hold) playReplay(dt); else if (screen === "game" || screen === "end") {
   if (slowT > 0) {
    slowT -= dt;
    slowT <= 0 && (slow = 1);
   }
   pace += (slow - pace) * Math.min(1, dt * (slow < pace ? 16 : 7));
   let left = Math.min(g.duo ? .1 : .05, dt) * pace, i = null;
   if (g.ph === "intro" && g.pt > (g.fast ? 0 : 2.5)) {
    g.ph = "ready";
    g.pt = 0;
   }
   while (left > 1e-5) {
    const h = Math.min(1 / 60, left);
    left -= h;
    i = inp();
    S.step(g, h, screen === "game" ? i : {
     x: 0,
     z: 0
    });
    if (buf) if (now() > buf.till) buf = null; else {
     const o = g.b.own >= 0 ? g.pl[g.b.own] : null;
     o && o.t === 0 && g.ph === "play" && !busy(o) ? run(o, buf) : o && o.t === 1 && (buf = null);
    }
    g.b.own >= 0 && (g.wantShot = null);
   }
   held.o && now() - held.o > .95 && press("o", false);
   for (const k of [ "x", "o", "q", "t" ]) $("#b" + k).style.setProperty("--p", held[k] ? clamp((now() - held[k] - .05) / .65, 0, 1) : 0);
   ON.tick();
   events();
   if (!g) return;
   const d = Math.min(.05, dt) * pace;
   g.pl.forEach((p, n) => {
    const h = humans[n];
    h.g.visible = !p.out;
    if (p.out) return;
    const m = movers[n];
    m.ph;
    m.update(g, p, d);
   });
   record(d);
   const b = g.b, B = world.ball, bk = 1;
   if (B.scale.x !== bk) {
    B.scale.setScalar(bk);
    B.material.emissiveIntensity = bk > 1 ? .42 : 0;
   }
   if (g.ph !== "set" || g.set.k !== "throw" || g.pl[g.taker].st?.done) B.position.set(b.x, b.y + .012 + .11 * (bk - 1), b.z); else {
    const p = g.pl[g.taker];
    B.position.set(p.x + Math.sin(p.a) * .05, 2.02 * p.s.h / 181, p.z + Math.cos(p.a) * .05);
   }
   const mx = b.x - bx0, mz = b.z - bz0, l = hyp(mx, mz);
   if (l > 1e-4 && l < 2) {
    ax.set(mz / l, 0, -mx / l);
    B.quaternion.premultiply(bq.setFromAxisAngle(ax, Math.min(b.y > .3 || b.shot ? 13 * d : .5, l / .11)));
   }
   bx0 = b.x;
   bz0 = b.z;
   trail.step(b, d);
   live2(d, i);
   const sz = 1;
   B.scale.setScalar(sz);
   if (screen === "game") {
    hud();
    context(attacking() ? "atk" : "def");
   }
   if (g.ph === "goal" && screen === "game") if ($("#legend").hidden) {
    if (g.pt > 3.5 && !replay && !g.wait) {
     g.gt = g.pt;
     if (g.legend) {
      const s = g.legend;
      g.legend = null;
      legend(s);
     } else startReplay();
    }
   } else {
    legendT -= dt;
    if (legendT <= 0) {
     show("hud");
     startReplay();
    }
   }
  }
 } else {
  SPOT4.forEach(([x, z, a], i) => {
   const m = movers[i], h = humans[i];
   if (!m || !h.g.visible) return;
   m.update({
    b: {
     x: cam.position.x * .6 + Math.sin(T0 * .4 + i * 2),
     z: 7,
     y: .1,
     own: 9
    },
    pl: {
     9: {
      t: 9
     }
    },
    ph: "home",
    sc: [ 0, 0 ]
   }, {
    x: x,
    z: z,
    a: a + Math.sin(T0 * .5 + i) * .05,
    home: i,
    vx: 0,
    vz: 0,
    gk: false
   }, dt);
  });
  world.ball.position.set(-.18, .122, .72);
 }
 replay && !replay.hold || camera(dt);
 g || project();
 world.tick(dt, cam);
 draw3();
}

const lighter = () => {
 if (dpr > 1.5) {
  dpr = 1.5;
  size();
  draw3();
 }
};

let last = 0;

function loop(t) {
 const dt = Math.min(.1, (t - last) / 1e3 || .016);
 last = t;
 requestAnimationFrame(loop);
 padTick();
 if ([ "pause", "load", "wait", "sheet" ].includes(screen) || false) {
  screen !== "load" && screen !== "wait" && draw3();
  return;
 }
 frame(dt);
 if (screen === "game") {
  perf.t += dt;
  perf.n++;
  if (perf.t > 1.5) {
   const f = perf.n / perf.t;
   perf.f = f;
   perf.t = perf.n = 0;
   if (f < 50) {
    Q.high = 0;
    if (++Q.low > 1) {
     Q.low = 0;
     dpr > 1.55 ? opt.dpr = 1.5 : opt.flat ? opt.dpr = Math.max(.75, dpr * (f < 36 ? .75 : .87)) : opt.flat = true;
     save();
     f < 26 && setQ();
    }
   } else {
    Q.low = 0;
    if (f > 57 && ++Q.high > 60) {
     Q.high = 0;
     opt.dpr = Math.min(2, dpr * 1.12);
     save();
    }
   }
  }
 }
}

/* ---------- a friend ---------- */ const cfg = () => ({
 sport: "street",
 place: opt.place,
 walls: opt.walls,
 mode: mode()
});

let cfg0 = "", me0 = "", noteT = 0;

function note(t) {
 const n = $("#note");
 n.textContent = t;
 n.hidden = false;
 clearTimeout(noteT);
 noteT = setTimeout(() => n.hidden = true, 3200);
}

function tell(first) {
 if (!ON.on || false) return;
 const k = opt.club, m = {
  k: "me",
  club: k,
  idx: {
   four: four(k)
  }
 }, c = JSON.stringify(cfg());
 (first ? ON.isHost : c !== cfg0) && (m.cfg = cfg());
 cfg0 = c;
 const s = JSON.stringify(m);
 if (s === me0 && !first) return;
 me0 = s;
 ON.send(m);
}

function theirs() {
 const k = ON.peer.club, P = TEAMS[k].players, v = ON.peer.idx?.["four"], n = 4;
 return Array.isArray(v) && v.length === n && v.every(i => P[i]) && new Set(v).size === n ? v : pick(k);
}

async function take(c) {
 if (!c || c.sport !== "street") return false;
 const d = c.place !== opt.place;
 PLACES.some(x => x.id === c.place) && (opt.place = c.place);
 opt.walls = !!c.walls;
 MODES[c.sport].some(x => x[0] === c.mode) && (opt.mode[c.sport] = c.mode);
 cfg0 = JSON.stringify(cfg());
 d ? await venue() : world.cage && world.walls(opt.walls);
 return d;
}

async function go() {
 if (!ON.on) return begin();
 if (ON.state === "lost" || !ON.peer) return;
 if (!ON.isHost) {
  $("#play").textContent = "Starting";
  setTimeout(() => $("#play").textContent = "Play", 2500);
  return ON.send({
   k: "play"
  });
 }
 if ([ "game", "wait", "pause" ].includes(screen)) return;
 ON.send({
  k: "start",
  cfg: cfg()
 });
 begin();
}

function friend(why) {
 sheet("Friend", b => {
  b.id = "body";
  const w = el("div", "fr");
  b.append(w);
  if (ON.on) {
   w.append(el("p", "", "Your friend is here. Either of you can press Play."));
   const x = el("button", "opt", "Leave");
   x.onclick = () => {
    ON.leave();
    left();
    home();
   };
   w.append(x);
   return;
  }
  if (!window.TEST && !/github\.io$|^localhost$/.test(location.hostname)) {
   w.append(el("p", "", "Playing a friend works in the app on your Home Screen."));
   return;
  }
  const a = el("div", "frb"), c = el("strong", "big", "· · · · ·");
  c.id = "code";
  a.append(el("span", "", "Your code"), c, el("small", "", "He opens Friend in his app and types it"));
  const j = el("div", "frb"), i = el("input"), x = el("button", "go big", "Join"), l = el("div", "frj");
  i.id = "his";
  i.inputMode = "numeric";
  i.maxLength = 5;
  i.autocomplete = "off";
  i.setAttribute("aria-label", "His code");
  i.placeholder = "00000";
  l.append(i, x);
  const st = el("small", "", why || "Or type the code on his screen");
  st.id = "frs";
  j.append(el("span", "", "His code"), l, st);
  w.append(a, j);
  const join = () => {
   const v = i.value.replace(/\D/g, "");
   if (v.length !== 5) return i.focus();
   if (v === ON.code) {
    st.textContent = "That is your own code. Type his";
    return;
   }
   i.blur();
   a.style.opacity = .35;
   st.textContent = "Looking for him";
   x.disabled = true;
   ON.join(v);
  };
  x.onclick = join;
  i.oninput = () => {
   i.value = i.value.replace(/\D/g, "");
   i.value.length === 5 && join();
  };
  i.onkeydown = e => {
   e.stopPropagation();
   e.key === "Enter" && join();
  };
  ON.host();
 });
}

function left() {
 if (foe0) {
  opt.foe = foe0;
  foe0 = null;
 }
 me0 = cfg0 = "";
}

ON = makeOnline({
 get g() {
  return g;
 },
 get S() {
  return Street;
 },
 get screen() {
  return screen;
 },
 inp: () => inp(),
 changed: async (k, m) => {
  if (k === "code") {
   const c = $("#code");
   c && (c.textContent = m);
  } else if (k === "open") {
   foe0 ||= opt.foe;
   me0 = "";
   cfg0 = JSON.stringify(cfg());
   tell(true);
   note("Your friend is here");
   screen === "sheet" && fade(home);
  } else if (k === "fail") {
   const t = {
    none: "Nobody has that code open. Check it with him",
    full: "He is already playing somebody",
    version: "One of you has the older game. Close the app and open it again, both of you"
   }[m] || "That did not work";
   screen === "sheet" && friend(t);
  } else if (k === "me") {
   if (!TEAMS[m.club]) return;
   opt.foe = m.club;
   if (m.cfg && [ "home", "sheet", "end" ].includes(screen)) {
    const was = opt.sport;
    await take(m.cfg);
    (screen === "home" || was !== opt.sport && screen === "sheet") && fade(home);
   } else screen === "home" && labels();
  } else if (k === "play") ON.isHost && go(); else if (k === "start") {
   if (ON.isHost) return;
   screen = "wait";
   await take(m.cfg);
   noChamp();
   begin();
  } else if (k === "pause") pause(true); else if (k === "resume") screen === "pause" && resume(true); else if (k === "skip") ON.isHost && endReplay(); else if (k === "quit") {
   if ([ "game", "pause", "end", "wait" ].includes(screen)) {
    note("Your friend went back to the menu");
    fade(home);
   }
  } else if (k === "lost") if (screen === "game" || screen === "pause") {
   pause(true);
   $("#pause h2").textContent = "Waiting for your friend";
  } else note("Your friend dropped out. Waiting for him"); else if (k === "back") {
   note("Your friend is back");
   tell(true);
   screen === "pause" && resume(true);
  } else if (k === "bye") {
   left();
   note("Your friend left");
   screen !== "load" && fade(home);
  }
 }
});

/* ---------- start ---------- */ (async () => {
 let n = 0;
 const tick = p => p.then(v => {
  $("#load b").style.width = ++n / 5 * 100 + "%";
  return v;
 });
 try {
  size();
  au.mute(!opt.sound);
  await Promise.all([ tick(loadPeople()), tick(world.load()), tick(Promise.race([ Promise.all([ document.fonts.load('700 40px "Archivo Narrow"'), document.fonts.load('900 40px Archivo') ]), new Promise(r => setTimeout(r, 2500)) ]).catch(() => {})) ]);
  await tick(venue());
  await tick(home());
  $("#load").style.opacity = 0;
  setTimeout(() => $("#load").remove(), 500);
  window.TEST ? window.API = {
   get mvs() {
    return movers;
   },
   FP: FP,
   Human: Human,
   frame: frame,
   press: press,
   stick: stick,
   opt: opt,
   begin: begin,
   home: home,
   venue: venue,
   world: world,
   cam: cam,
   R: R,
   humans: humans,
   padTick: padTick,
   get padOn() {
    return padOn;
   },
   get padEl() {
    return padF.el;
   },
   get S() {
    return S;
   },
   ON: ON,
   friend: friend,
   go: go,
   get g() {
    return g;
   },
   get screen() {
    return screen;
   },
   get replay() {
    return replay;
   }
  } : requestAnimationFrame(loop);
  if (navigator.serviceWorker?.controller) {
   const fresh = () => {
    [ "home", "load" ].includes(screen) && !ON.on && ON.state === "off" ? location.reload() : setTimeout(fresh, 2e3);
   };
   navigator.serviceWorker.addEventListener("message", e => {
    if (e.data !== "new") return;
    e.ports[0]?.postMessage("ok");
    fresh();
   });
  }
 } catch (e) {
  console.error(e);
  $("#load .big").textContent = "Could not load";
  const b = el("button", "close", "Try again");
  b.style.marginTop = "16px";
  b.onclick = () => location.reload();
  $("#load i").replaceWith(b);
 }
})();