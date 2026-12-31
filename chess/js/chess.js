// Chess rules and computer player. Works in a page (self.Chess) and in a worker (messages below).
(() => {
'use strict';
// 0x88 board. White pieces 1..6, black 9..14 (type | 8). P N B R Q K
const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, BL = 8;
const CH = '.pnbrqk';
const DIR = { 2: [-33, -31, -18, -14, 14, 18, 31, 33], 3: [-17, -15, 15, 17], 4: [-16, -1, 1, 16], 5: [-17, -16, -15, -1, 1, 15, 16, 17], 6: [-17, -16, -15, -1, 1, 15, 16, 17] };
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const sq = s => (s.charCodeAt(0) - 97) + (s.charCodeAt(1) - 49) * 16;
const nm = i => String.fromCharCode(97 + (i & 15), 49 + (i >> 4));
// castling rights lost when a square is touched: 1 K, 2 Q, 4 k, 8 q
const CR = new Uint8Array(128); CR[0] = 2; CR[7] = 1; CR[4] = 3; CR[112] = 8; CR[119] = 4; CR[116] = 12;
// zobrist
let seed = 0x9E3779B9; const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
const ZA = new Int32Array(16 * 128), ZB = new Int32Array(16 * 128), ZC = new Int32Array(32), ZE = new Int32Array(256), ZS = [rnd(), rnd()];
for (let i = 0; i < ZA.length; i++) { ZA[i] = rnd(); ZB[i] = rnd(); } for (let i = 0; i < 32; i++) ZC[i] = rnd(); for (let i = 0; i < 256; i++) ZE[i] = rnd();
// evaluation tables (a8..h1), middlegame and endgame
const T = {
1: ['0 0 0 0 0 0 0 0 98 134 61 95 68 126 34 -11 -6 7 26 31 65 56 25 -20 -14 13 6 21 23 12 17 -23 -27 -2 -5 12 17 6 10 -25 -26 -4 -4 -10 3 3 33 -12 -35 -1 -20 -23 -15 24 38 -22 0 0 0 0 0 0 0 0', '0 0 0 0 0 0 0 0 178 173 158 134 147 132 165 187 94 100 85 67 56 53 82 84 32 24 13 5 -2 4 17 17 13 9 -3 -7 -7 -8 3 -1 4 7 -6 1 0 -5 -1 -8 13 8 8 10 13 0 2 -7 0 0 0 0 0 0 0 0'],
2: ['-167 -89 -34 -49 61 -97 -15 -107 -73 -41 72 36 23 62 7 -17 -47 60 37 65 84 129 73 44 -9 17 19 53 37 69 18 22 -13 4 16 13 28 19 21 -8 -23 -9 12 10 19 17 25 -16 -29 -53 -12 -3 -1 18 -14 -19 -105 -21 -58 -33 -17 -28 -19 -23', '-58 -38 -13 -28 -31 -27 -63 -99 -25 -8 -25 -2 -9 -25 -24 -52 -24 -20 10 9 -1 -9 -19 -41 -17 3 22 22 22 11 8 -18 -18 -6 16 25 16 17 4 -18 -23 -3 -1 15 10 -3 -20 -22 -42 -20 -10 -5 -2 -20 -23 -44 -29 -51 -23 -15 -22 -18 -50 -64'],
3: ['-29 4 -82 -37 -25 -42 7 -8 -26 16 -18 -13 30 59 18 -47 -16 37 43 40 35 50 37 -2 -4 5 19 50 37 37 7 -2 -6 13 13 26 34 12 10 4 0 15 15 15 14 27 18 10 4 15 16 0 7 21 33 1 -33 -3 -14 -21 -13 -12 -39 -21', '-14 -21 -11 -8 -7 -9 -17 -24 -8 -4 7 -12 -3 -13 -4 -14 2 -8 0 -1 -2 6 0 4 -3 9 12 9 14 10 3 2 -6 3 13 19 7 10 -3 -9 -12 -3 8 10 13 3 -7 -15 -14 -18 -7 -1 4 -9 -15 -27 -23 -9 -23 -5 -9 -16 -5 -17'],
4: ['32 42 32 51 63 9 31 43 27 32 58 62 80 67 26 44 -5 19 26 36 17 45 61 16 -24 -11 7 26 24 35 -8 -20 -36 -26 -12 -1 9 -7 6 -23 -45 -25 -16 -17 3 0 -5 -33 -44 -16 -20 -9 -1 11 -6 -71 -19 -13 1 17 16 7 -37 -26', '13 10 18 15 12 12 8 5 11 13 13 11 -3 3 8 3 7 7 7 5 4 -3 -5 -3 4 3 13 1 2 1 -1 2 3 5 8 4 -5 -6 -8 -11 -4 0 -5 -1 -7 -12 -8 -16 -6 -6 0 2 -9 -9 -11 -3 -9 2 3 -1 -5 -13 4 -20'],
5: ['-28 0 29 12 59 44 43 45 -24 -39 -5 1 -16 57 28 54 -13 -17 7 8 29 56 47 57 -27 -27 -16 -16 -1 17 -2 1 -9 -26 -9 -10 -2 -4 3 -3 -14 2 -11 -2 -5 2 14 5 -35 -8 11 2 8 15 -3 1 -1 -18 -9 10 -15 -25 -31 -50', '-9 22 22 27 27 19 10 20 -17 20 32 41 58 25 30 0 -20 6 9 49 47 35 19 9 3 22 24 45 57 40 57 36 -18 28 19 47 31 34 39 23 -16 -27 15 6 9 17 10 5 -22 -23 -30 -16 -16 -23 -36 -32 -33 -28 -22 -43 -5 -32 -20 -41'],
6: ['-65 23 16 -15 -56 -34 2 13 29 -1 -20 -7 -8 -4 -38 -29 -9 24 2 -16 -20 6 22 -22 -17 -20 -12 -27 -30 -25 -14 -36 -49 -1 -27 -39 -46 -44 -33 -51 -14 -14 -22 -46 -44 -30 -15 -27 1 7 -8 -64 -43 -16 9 8 -15 36 12 -54 8 -28 24 14', '-74 -35 -18 -18 -11 15 4 -17 -12 17 14 17 17 38 23 11 10 17 23 15 20 45 44 13 -8 22 24 27 26 33 26 3 -18 -4 21 24 27 23 9 -11 -19 -3 11 21 23 16 7 -9 -27 -11 4 13 14 4 -5 -17 -53 -34 -21 -11 -28 -14 -24 -43'] };
const VM = [0, 82, 337, 365, 477, 1025, 0], VE = [0, 94, 281, 297, 512, 936, 0], PH = [0, 0, 1, 1, 2, 4, 0];
const MG = new Int16Array(16 * 128), EG = new Int16Array(16 * 128);
for (let t = 1; t < 7; t++) { const m = T[t][0].split(' ').map(Number), e = T[t][1].split(' ').map(Number); for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const i = r * 16 + f, w = (7 - r) * 8 + f, b = r * 8 + f; MG[t * 128 + i] = VM[t] + m[w]; EG[t * 128 + i] = VE[t] + e[w]; MG[(t | 8) * 128 + i] = VM[t] + m[b]; EG[(t | 8) * 128 + i] = VE[t] + e[b]; } }

class Game {
  constructor(fen) { this.b = new Uint8Array(128); this.kings = [0, 0]; this.load(fen || START); }
  load(fen) {
    const [p, s, c, e, h, f] = fen.split(' '); this.b.fill(0); let r = 7, x = 0;
    for (const ch of p) { if (ch === '/') { r--; x = 0; } else if (ch > '0' && ch < '9') x += +ch; else { const lo = ch.toLowerCase(), t = CH.indexOf(lo) | (ch === lo ? 8 : 0); this.b[r * 16 + x] = t; if ((t & 7) === K) this.kings[t >> 3] = r * 16 + x; x++; } }
    this.turn = s === 'b' ? 1 : 0; this.cr = 0; for (const k of c || '') this.cr |= { K: 1, Q: 2, k: 4, q: 8 }[k] || 0;
    this.ep = e && e !== '-' ? sq(e) : -1; this.half = +h || 0; this.full = +f || 1; this.hist = []; this.sum(); this.keys = [this.ha];
  }
  sum() { let a = 0, b = 0, mg = 0, eg = 0, ph = 0; for (let i = 0; i < 128; i++) { if (i & 0x88) { i += 7; continue; } const p = this.b[i]; if (p) { a ^= ZA[p * 128 + i]; b ^= ZB[p * 128 + i]; const s = p & 8 ? -1 : 1; mg += s * MG[p * 128 + i]; eg += s * EG[p * 128 + i]; ph += PH[p & 7]; } } a ^= ZC[this.cr]; b ^= ZC[16 + this.cr]; if (this.ep >= 0) { a ^= ZE[this.ep]; b ^= ZE[128 + this.ep]; } if (this.turn) { a ^= ZS[0]; b ^= ZS[1]; } this.ha = a; this.hb = b; this.mg = mg; this.eg = eg; this.ph = ph; }
  fen() { let o = ''; for (let r = 7; r >= 0; r--) { let e = 0; for (let f = 0; f < 8; f++) { const p = this.b[r * 16 + f]; if (!p) { e++; continue; } if (e) { o += e; e = 0; } const c = CH[p & 7]; o += p & 8 ? c : c.toUpperCase(); } if (e) o += e; if (r) o += '/'; } let c = ''; if (this.cr & 1) c += 'K'; if (this.cr & 2) c += 'Q'; if (this.cr & 4) c += 'k'; if (this.cr & 8) c += 'q'; return `${o} ${this.turn ? 'b' : 'w'} ${c || '-'} ${this.ep >= 0 ? nm(this.ep) : '-'} ${this.half} ${this.full}`; }
  attacked(s, by) {
    const b = this.b, c = by << 3; const pd = by ? [15, 17] : [-15, -17];
    for (const d of pd) { const t = s + d; if (!(t & 0x88) && b[t] === (P | c)) return true; }
    for (const d of DIR[2]) { const t = s + d; if (!(t & 0x88) && b[t] === (N | c)) return true; }
    for (let k = 0; k < 8; k++) { const d = DIR[5][k], dia = d & 1 && d !== 1 && d !== -1; let t = s + d, n = 1; while (!(t & 0x88)) { const p = b[t]; if (p) { if ((p & 8) === c) { const y = p & 7; if (y === Q || (y === K && n === 1) || y === (dia ? B : R)) return true; } break; } t += d; n++; } }
    return false;
  }
  check(side = this.turn) { return this.attacked(this.kings[side], side ^ 1); }
  // move = from | to<<7 | promo<<14 | flag<<18 (1 double, 2 ep, 4 castle)
  gen(caps, out = []) {
    const b = this.b, us = this.turn, c = us << 3;
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue; } const p = b[s]; if (!p || (p & 8) !== c) continue; const t = p & 7;
      if (t === P) {
        const d = us ? -16 : 16, last = us ? 0 : 7, f = s + d; const add = (to, fl) => { if ((to >> 4) === last) { out.push(s | to << 7 | Q << 14); if (!caps) out.push(s | to << 7 | N << 14, s | to << 7 | R << 14, s | to << 7 | B << 14); } else out.push(s | to << 7 | fl << 18); };
        if (!b[f]) { if (!caps || (f >> 4) === last) add(f, 0); if (!caps && (s >> 4) === (us ? 6 : 1) && !b[f + d]) out.push(s | (f + d) << 7 | 1 << 18); }
        for (const e of [d - 1, d + 1]) { const x = s + e; if (x & 0x88) continue; if (b[x] ? (b[x] & 8) !== c : false) add(x, 0); else if (x === this.ep && !b[x]) out.push(s | x << 7 | 2 << 18); }
      } else {
        const slide = t === B || t === R || t === Q; for (const d of DIR[t]) { let x = s + d; while (!(x & 0x88)) { const q = b[x]; if (!q) { if (!caps) out.push(s | x << 7); } else { if ((q & 8) !== c) out.push(s | x << 7); break; } if (!slide) break; x += d; } }
        if (t === K && !caps) { const h = us ? 112 : 0; if (s === h + 4 && !this.check()) { if (this.cr & (us ? 4 : 1) && !b[h + 5] && !b[h + 6] && !this.attacked(h + 5, us ^ 1)) out.push(s | (h + 6) << 7 | 4 << 18); if (this.cr & (us ? 8 : 2) && !b[h + 3] && !b[h + 2] && !b[h + 1] && !this.attacked(h + 3, us ^ 1)) out.push(s | (h + 2) << 7 | 4 << 18); } }
      }
    } return out;
  }
  put(p, i) { this.b[i] = p; const k = p * 128 + i; this.ha ^= ZA[k]; this.hb ^= ZB[k]; if (p & 8) { this.mg -= MG[k]; this.eg -= EG[k]; } else { this.mg += MG[k]; this.eg += EG[k]; } this.ph += PH[p & 7]; }
  rem(i) { const p = this.b[i], k = p * 128 + i; this.b[i] = 0; this.ha ^= ZA[k]; this.hb ^= ZB[k]; if (p & 8) { this.mg += MG[k]; this.eg += EG[k]; } else { this.mg -= MG[k]; this.eg -= EG[k]; } this.ph -= PH[p & 7]; return p; }
  make(m) { // returns false (and undoes) when it leaves the king in check
    const f = m & 127, t = m >> 7 & 127, pr = m >> 14 & 15, fl = m >> 18, us = this.turn; const u = { m, cap: 0, cs: -1, cr: this.cr, ep: this.ep, half: this.half, ha: this.ha, hb: this.hb, mg: this.mg, eg: this.eg, ph: this.ph }; const p = this.b[f];
    if (this.b[t]) { u.cap = this.b[t]; u.cs = t; this.rem(t); } else if (fl === 2) { const x = t + (us ? 16 : -16); u.cap = this.b[x]; u.cs = x; this.rem(x); }
    this.rem(f); this.put(pr ? pr | us << 3 : p, t); if ((p & 7) === K) this.kings[us] = t;
    if (fl === 4) { const h = us ? 112 : 0; if (t === h + 6) this.put(this.rem(h + 7), h + 5); else this.put(this.rem(h), h + 3); }
    this.ha ^= ZC[this.cr]; this.hb ^= ZC[16 + this.cr]; this.cr &= ~(CR[f] | CR[t]); this.ha ^= ZC[this.cr]; this.hb ^= ZC[16 + this.cr];
    if (this.ep >= 0) { this.ha ^= ZE[this.ep]; this.hb ^= ZE[128 + this.ep]; } this.ep = -1;
    if (fl === 1) { const e = t + (us ? 16 : -16), en = P | (us ^ 1) << 3; if ((!((t - 1) & 0x88) && this.b[t - 1] === en) || (!((t + 1) & 0x88) && this.b[t + 1] === en)) { this.ep = e; this.ha ^= ZE[e]; this.hb ^= ZE[128 + e]; } }
    this.half = u.cap || (p & 7) === P ? 0 : this.half + 1; if (us) this.full++; this.turn ^= 1; this.ha ^= ZS[0]; this.hb ^= ZS[1]; this.hist.push(u); this.keys.push(this.ha);
    if (this.attacked(this.kings[us], us ^ 1)) { this.undo(); return false; } return true;
  }
  undo() { const u = this.hist.pop(); if (!u) return; this.keys.pop(); this.turn ^= 1; const us = this.turn, f = u.m & 127, t = u.m >> 7 & 127, pr = u.m >> 14 & 15, fl = u.m >> 18; const p = pr ? P | us << 3 : this.b[t]; this.b[t] = 0; this.b[f] = p; if ((p & 7) === K) this.kings[us] = f; if (u.cap) this.b[u.cs] = u.cap; if (fl === 4) { const h = us ? 112 : 0; if (t === h + 6) { this.b[h + 7] = this.b[h + 5]; this.b[h + 5] = 0; } else { this.b[h] = this.b[h + 3]; this.b[h + 3] = 0; } } this.cr = u.cr; this.ep = u.ep; this.half = u.half; this.ha = u.ha; this.hb = u.hb; this.mg = u.mg; this.eg = u.eg; this.ph = u.ph; if (us) this.full--; return u; }
  moves(from) { const o = []; for (const m of this.gen(false)) { if (from !== undefined && (m & 127) !== from) continue; if (this.make(m)) { this.undo(); o.push(m); } } return o; }
  reps() { let n = 0; for (let i = this.keys.length - 1; i >= 0 && i >= this.keys.length - 1 - this.half; i -= 2) if (this.keys[i] === this.ha) n++; return n; }
  thin() { let n = 0, bb = [0, 0]; for (let i = 0; i < 128; i++) { if (i & 0x88) { i += 7; continue; } const t = this.b[i] & 7; if (t === P || t === R || t === Q) return false; if (t === N) n++; if (t === B) bb[(i >> 4) + i & 1]++; } return n + bb[0] + bb[1] <= 1 || (n === 0 && (!bb[0] || !bb[1])); }
  over() { if (!this.moves().length) return this.check() ? 'mate' : 'stalemate'; if (this.half >= 100) return 'fifty'; if (this.reps() >= 3) return 'repetition'; if (this.thin()) return 'material'; return null; }
  san(m) { const f = m & 127, t = m >> 7 & 127, pr = m >> 14 & 15, fl = m >> 18, p = this.b[f] & 7; let s; if (fl === 4) s = (t & 15) === 6 ? 'O-O' : 'O-O-O'; else { const x = this.b[t] || fl === 2; if (p === P) s = (x ? nm(f)[0] + 'x' : '') + nm(t) + (pr ? '=' + CH[pr].toUpperCase() : ''); else { const o = this.moves().filter(k => (k >> 7 & 127) === t && (k & 127) !== f && (this.b[k & 127] & 7) === p); let d = ''; if (o.length) d = !o.some(k => (k & 15) === (f & 15)) ? nm(f)[0] : !o.some(k => (k >> 4 & 7) === f >> 4) ? nm(f)[1] : nm(f); s = CH[p].toUpperCase() + d + (x ? 'x' : '') + nm(t); } } this.make(m); if (this.check()) s += this.moves().length ? '+' : '#'; this.undo(); return s; }
  perft(d) { if (!d) return 1; let n = 0; for (const m of this.gen(false)) if (this.make(m)) { n += this.perft(d - 1); this.undo(); } return n; }
}

// ---------------------------------------------------------------- computer player
const TS = 1 << 19, tk = new Int32Array(TS), tm = new Int32Array(TS), tv = new Int16Array(TS), td = new Int8Array(TS), tf = new Int8Array(TS);
const MATE = 30000; let nodes, stop, hist, kill, G;
function evalu(g) {
  const ph = Math.min(24, g.ph); let v = (g.mg * ph + g.eg * (24 - ph)) / 24; const b = g.b; let wb = 0, bb = 0; const wp = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], bp = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], wr = [9, 9, 9, 9, 9, 9, 9, 9, 9, 9], br = [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1];
  for (let i = 0; i < 128; i++) { if (i & 0x88) { i += 7; continue; } const p = b[i]; if (p === 1) { wp[(i & 15) + 1]++; wr[(i & 15) + 1] = Math.min(wr[(i & 15) + 1], i >> 4); } else if (p === 9) { bp[(i & 15) + 1]++; br[(i & 15) + 1] = Math.max(br[(i & 15) + 1], i >> 4); } else if (p === 3) wb++; else if (p === 11) bb++; }
  for (let i = 0; i < 128; i++) { if (i & 0x88) { i += 7; continue; } const p = b[i], f = (i & 15) + 1, r = i >> 4; if (!p) continue;
    if (p === 1) { if (wp[f] > 1) v -= 9; if (!wp[f - 1] && !wp[f + 1]) v -= 12; if (br[f] <= r && br[f - 1] <= r && br[f + 1] <= r) v += [0, 4, 8, 18, 38, 70, 120, 0][r]; }
    else if (p === 9) { if (bp[f] > 1) v += 9; if (!bp[f - 1] && !bp[f + 1]) v += 12; if (wr[f] >= r && wr[f - 1] >= r && wr[f + 1] >= r) v -= [0, 4, 8, 18, 38, 70, 120, 0][7 - r]; }
    else if (p === 4 || p === 12) { const s = p & 8 ? -1 : 1; if (!wp[f] && !bp[f]) v += 22 * s; else if (!(s > 0 ? wp[f] : bp[f])) v += 11 * s; }
    else if (p === 3 || p === 11 || p === 5 || p === 13) { const s = p & 8 ? -1 : 1; let m = 0; for (const d of DIR[p & 7]) { let x = i + d; while (!(x & 0x88) && !b[x]) { m++; x += d; } } v += s * m * ((p & 7) === 3 ? 4 : 1); }
    else if (p === 6 || p === 14) { const s = p & 8 ? -1 : 1, d = p & 8 ? -16 : 16; if (ph > 8) for (const o of [d - 1, d, d + 1]) if (!((i + o) & 0x88) && b[i + o] === (1 | p & 8)) v += s * 11; } }
  if (wb > 1) v += 28; if (bb > 1) v -= 28; v = Math.round(v); return (g.turn ? -v : v) + 10;
}
function order(g, ms, tt, ply) { const b = g.b, s = ms.map(m => { if (m === tt) return 1e9; const c = b[m >> 7 & 127] & 7, a = b[m & 127] & 7; if (c) return 1e7 + c * 100 - a; if (m >> 14 & 15) return 9e6; if (kill[ply * 2] === m) return 8e6; if (kill[ply * 2 + 1] === m) return 7e6; return hist[(b[m & 127] << 7 | m >> 7 & 127)]; }); const ix = ms.map((_, i) => i).sort((x, y) => s[y] - s[x]); return ix.map(i => ms[i]); }
const clock = () => { if ((++nodes & 1023) === 0 && performance.now() > stop) throw stop; };
function qs(g, a, z, ply) { clock(); const inC = g.check(); let e = -MATE + ply; if (!inC) { e = evalu(g); if (e >= z) return e; if (e > a) a = e; if (ply > 40) return e; } let best = e; for (const m of order(g, g.gen(!inC), 0, Math.min(ply, 60))) { if (!inC && !(m >> 14 & 15) && e + VE[g.b[m >> 7 & 127] & 7 || 1] + 150 < a) continue; if (!g.make(m)) continue; const v = -qs(g, -z, -a, ply + 1); g.undo(); if (v > best) { best = v; if (v > a) a = v; if (a >= z) break; } } return best; }
function ab(g, d, a, z, ply, nul) {
  clock(); if (ply && (g.half >= 100 || g.reps() >= 2)) return 0; const inC = g.check(); if (inC) d++; if (d <= 0) return qs(g, a, z, ply); if (ply > 60) return evalu(g);
  const i = (g.ha >>> 0) % TS, k = g.hb; let tt = 0; if (tk[i] === k) { tt = tm[i]; if (ply && td[i] >= d) { let v = tv[i]; if (v > MATE - 200) v -= ply; else if (v < -MATE + 200) v += ply; if (tf[i] === 0 || (tf[i] === 1 && v >= z) || (tf[i] === 2 && v <= a)) return v; } }
  const pv = z - a > 1; if (!pv && !inC && nul && d >= 3 && g.ph > 4 && evalu(g) >= z) { const ep = g.ep, ha = g.ha, hb = g.hb; if (ep >= 0) { g.ha ^= ZE[ep]; g.hb ^= ZE[128 + ep]; g.ep = -1; } g.turn ^= 1; g.ha ^= ZS[0]; g.hb ^= ZS[1]; g.keys.push(g.ha); let v; try { v = -ab(g, d - 3 - (d > 6 ? 1 : 0), -z, -z + 1, ply + 1, false); } finally { g.keys.pop(); g.turn ^= 1; g.ep = ep; g.ha = ha; g.hb = hb; } if (v >= z) return z; }
  let best = -MATE * 2, bm = 0, n = 0; const a0 = a; for (const m of order(g, g.gen(false), tt, ply)) { const quiet = !g.b[m >> 7 & 127] && !(m >> 14 & 15), pc = g.b[m & 127]; if (!g.make(m)) continue; n++; let v; try { if (n === 1) v = -ab(g, d - 1, -z, -a, ply + 1, true); else { let r = 0; if (d >= 3 && n > 3 && quiet && !inC && !g.check()) r = 1 + (n > 10 ? 1 : 0) + (d > 6 ? 1 : 0); v = -ab(g, d - 1 - r, -a - 1, -a, ply + 1, true); if (v > a && r) v = -ab(g, d - 1, -a - 1, -a, ply + 1, true); if (v > a && v < z) v = -ab(g, d - 1, -z, -a, ply + 1, true); } } finally { g.undo(); }
    if (v > best) { best = v; bm = m; if (v > a) a = v; if (a >= z) { if (quiet) { if (kill[ply * 2] !== m) { kill[ply * 2 + 1] = kill[ply * 2]; kill[ply * 2] = m; } hist[pc << 7 | m >> 7 & 127] += d * d; } break; } } }
  if (!n) return inC ? -MATE + ply : 0; let sv = best; if (sv > MATE - 200) sv += ply; else if (sv < -MATE + 200) sv -= ply; tk[i] = k; tm[i] = bm; tv[i] = sv; td[i] = d; tf[i] = best >= z ? 1 : best > a0 ? 0 : 2; return best;
}
const LV = [{ ms: 120, d: 2, n: 110 }, { ms: 350, d: 4, n: 34 }, { ms: 1100, d: 30, n: 0 }, { ms: 3200, d: 40, n: 0 }];
const BOOK = ['e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7', 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3', 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6', 'e2e4 e7e6 d2d4 d7d5 b1c3 g8f6 c1g5 f8e7', 'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5', 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8', 'd2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 d5c4', 'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8', 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4 e2e3 e8g8', 'c2c4 e7e5 b1c3 g8f6 g1f3 b8c6 g2g3', 'g1f3 d7d5 g2g3 g8f6 f1g2 e7e6 e1g1 f8e7'].map(s => s.split(' '));
const uci = m => nm(m & 127) + nm(m >> 7 & 127) + (m >> 14 & 15 ? CH[m >> 14 & 15] : '');
function think(fen, line, level, ms) {
  const g = new Game(); G = g; for (const u of line) { const m = g.moves().find(x => uci(x) === u); if (!m) { g.load(fen); break; } g.make(m); } const root = g.moves(); if (!root.length) return 0;
  const bk = BOOK.filter(b => b.length > line.length && line.every((x, i) => b[i] === x)); if (bk.length && level > 0 && !ms) { const u = bk[Math.random() * bk.length | 0][line.length]; const m = root.find(x => uci(x) === u); if (m) return m; }
  const L = ms ? { ms, d: 30, n: 0 } : LV[level] || LV[2]; hist = new Float64Array(16 << 7); kill = new Int32Array(200); nodes = 0; stop = performance.now() + L.ms; let best = root[0], dep = 0;
  if (L.n) { stop = performance.now() + 4000; let bv = -1e9; const dd = L.d; for (const m of root) { g.make(m); let v; try { v = -ab(g, dd - 1, -MATE * 2, MATE * 2, 1, false); } catch (e) { if (e !== stop) throw e; v = -evalu(g); } g.undo(); const w = v > MATE - 200 ? v : v + (Math.random() - .5) * 2 * L.n; if (w > bv) { bv = w; best = m; } } return best; }
  let val = 0; for (let d = 1; d <= L.d; d++) { const n0 = g.hist.length; try { let a = d > 4 ? val - 40 : -MATE * 2, z = d > 4 ? val + 40 : MATE * 2; val = ab(g, d, a, z, 0, false); if (val <= a || val >= z) val = ab(g, d, -MATE * 2, MATE * 2, 0, false); const i = (g.ha >>> 0) % TS; if (tk[i] === g.hb && root.includes(tm[i])) best = tm[i]; dep = d; if (Math.abs(val) > MATE - 200) break; } catch (e) { if (e !== stop) throw e; while (g.hist.length > n0) g.undo(); break; } }
  think.info = { dep, nodes, val }; return best;
}
const api = { Game, think, uci, nm, sq, START, TYPE: CH };
if (typeof module !== 'undefined') module.exports = api; else self.Chess = api;
if (typeof importScripts === 'function') onmessage = e => { const { id, fen, line, level, ms } = e.data; think.info = null; const m = think(fen, line, level, ms); postMessage({ id, m, v: think.info ? think.info.val : null }); };
})();
