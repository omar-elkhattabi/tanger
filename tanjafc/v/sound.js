// Crowd recordings plus short impact sounds shaped from noise.
let C, out, crowd, buf = {}, noise; export const snd = { on:true };
export async function start(){ if (C) { C.resume(); return; } try { C = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } out = C.createGain(); out.gain.value = snd.on ? .9 : 0; const k = C.createDynamicsCompressor(); out.connect(k).connect(C.destination);
  noise = C.createBuffer(1, C.sampleRate, C.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1; crowd = C.createGain(); crowd.gain.value = 0; crowd.connect(out);
  await Promise.all([['cheer', 'a/cheer.mp3']].map(async ([n, u]) => { try { buf[n] = await C.decodeAudioData(await (await fetch(u)).arrayBuffer()); } catch {} })); if (buf.crowd) for (const r of [1, .83]) { const s = C.createBufferSource(); s.buffer = buf.crowd; s.loop = true; s.playbackRate.value = r; s.connect(crowd); s.start(0, Math.random()*2); } }
export function mute(v){ snd.on = !v; if (out) out.gain.setTargetAtTime(v ? 0 : .9, C.currentTime, .05); }
export function level(){ /* no crowd hiss: he only wants the ball and the goal */ }
export function clip(n, v = 1, r = 1){ if (!C || !buf[n]) return; const s = C.createBufferSource(), g = C.createGain(); s.buffer = buf[n]; s.playbackRate.value = r; g.gain.value = v; s.connect(g).connect(out); s.start(); }
function hiss(f, q, v, d, type = 'bandpass', t = 0){ if (!C) return; const s = C.createBufferSource(), b = C.createBiquadFilter(), g = C.createGain(), n = C.currentTime + t; s.buffer = noise; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0008, n + d); s.connect(b).connect(g).connect(out); s.start(n, Math.random()*.6, d + .05); }
function thud(f, v, d){ if (!C) return; const o = C.createOscillator(), g = C.createGain(), n = C.currentTime; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(f*.42, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(out); o.start(n); o.stop(n + d + .02); }
export const kick = v => { const k = Math.min(1, v/24); thud(150 + 40*k, .35 + .5*k, .11); hiss(900 + 900*k, .8, .18 + .35*k, .05); };
export const bounce = v => { thud(190, Math.min(.4, v*.07), .07); hiss(700, .9, Math.min(.12, v*.02), .04); };
export const wall = (v, high) => { const k = Math.min(1, v/18); if (high) for (let i = 0; i < 7; i++) hiss(2100 + 700*Math.random()*i, 9, .2*k, .10 + .12*Math.random(), 'bandpass', i*.022); else { thud(105, .55*k, .13); hiss(480, .8, .3*k, .08); } };
export const post = () => { for (const f of [612, 1377, 2210]) thud2(f, .2, .7); }; const thud2 = (f, v, d) => { if (!C) return; const o = C.createOscillator(), g = C.createGain(), n = C.currentTime; o.frequency.value = f; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g).connect(out); o.start(n); o.stop(n + d); };
export const net = () => { hiss(1500, .6, .32, .28); hiss(3200, .8, .14, .4, 'bandpass', .04); };
export const step = () => hiss(1700, 1.2, .012, .03);
export const slide = () => hiss(1100, .7, .2, .4);
export const whistle = () => { if (!C) return; const n = C.currentTime, o = C.createOscillator(), l = C.createOscillator(), lg = C.createGain(), g = C.createGain(); o.type = 'triangle'; o.frequency.value = 2350; l.frequency.value = 34; lg.gain.value = 130; l.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(.12, n + .02); g.gain.setValueAtTime(.12, n + .26); g.gain.linearRampToValueAtTime(0, n + .33); o.connect(g).connect(out); o.start(n); l.start(n); o.stop(n + .35); l.stop(n + .35); };
export const dribble = v => { thud(128, Math.min(.34, .12 + v*.05), .085); hiss(420, 1.1, Math.min(.10, v*.025), .045); };
export const rim = v => { const k = Math.min(1, v/6); for (const [f, a, d] of [[410, .16, .20], [933, .10, .32], [1710, .05, .22]]) thud2(f, a*(.4 + k), d); thud(140, .3*k, .08); };
export const board = v => { const k = Math.min(1, v/6); thud(170, .25 + .3*k, .10); hiss(900, 2, .16*k, .07); };
export const swish = () => { hiss(2600, .7, .30, .16); hiss(1300, .8, .20, .30, 'bandpass', .05); };
export const squeak = () => { hiss(3100 + Math.random()*900, 14, .10, .07); };
export const click = v => { const k = Math.min(1, v/5); if (k < .004) return; hiss(4200, 3.2, .55*Math.pow(k, .7), .018); thud2(2350, .16*Math.pow(k, .8), .030); thud2(3900, .09*k, .018); };
export const cushion = v => { const k = Math.min(1, v/4); if (k < .02) return; thud(118, .42*k, .09); hiss(300, .8, .20*k, .06); };
export const drop = () => { thud(150, .45, .10); setTimeout(() => { thud(96, .40, .16); hiss(260, .9, .18, .16); }, 120); };
export const cue = v => { const k = Math.min(1, v/7); hiss(2100, 1.4, .20 + .35*k, .028); thud(310, .14 + .22*k, .045); };
