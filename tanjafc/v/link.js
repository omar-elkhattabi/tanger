// The line between two phones. First straight from phone to phone; if a network will not allow that, through a public message relay.
const PRE = 'tanjafc-2-', RELAY = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'], enc = new TextEncoder(), dec = new TextDecoder();
let lib = null; const load = () => lib ||= new Promise((ok, no) => { if (window.Peer) return ok(); const s = document.createElement('script'); s.src = 'peer.js'; s.onload = ok; s.onerror = () => { lib = null; no(new Error('peer')); }; document.head.append(s); });
/* just enough of MQTT to say something and hear something */
function relay(url, topicIn, topicOut, on){
  let ws, alive = true, ready = false, ping = 0, buf = new Uint8Array(0); const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }, len = n => { const o = []; do { let d = n % 128; n = n/128 | 0; if (n) d |= 128; o.push(d); } while (n); return o; }, pack = (h, body) => new Uint8Array([h, ...len(body.length), ...body]);
  const open = () => { if (!alive) return; try { ws = new WebSocket(url, 'mqtt'); } catch { return; } ws.binaryType = 'arraybuffer';
    ws.onopen = () => ws.send(pack(0x10, [...str('MQTT'), 4, 2, 0, 30, ...str('t' + Math.random().toString(36).slice(2, 14))]));
    ws.onmessage = e => { const a = new Uint8Array(e.data), n = new Uint8Array(buf.length + a.length); n.set(buf); n.set(a, buf.length); buf = n;
      for (;;) { if (buf.length < 2) return; let m = 1, l = 0, i = 1, d; do { if (i >= buf.length) return; d = buf[i++]; l += (d & 127)*m; m *= 128; } while (d & 128); if (buf.length < i + l) return; const h = buf[0] >> 4, body = buf.slice(i, i + l); buf = buf.slice(i + l);
        if (h === 2) { ws.send(pack(0x82, [0, 1, ...str(topicIn), 0])); clearInterval(ping); ping = setInterval(() => ws.readyState === 1 && ws.send(new Uint8Array([0xC0, 0])), 20000); } else if (h === 9) { ready = true; on('open'); } else if (h === 3) { const t = body[0]*256 + body[1]; on('data', dec.decode(body.subarray(2 + t))); } } };
    ws.onclose = () => { ready = false; buf = new Uint8Array(0); clearInterval(ping); if (alive) setTimeout(open, 2500); }; ws.onerror = () => {}; }; open();
  return { send(s){ if (!ready || ws.readyState !== 1) return; const t = enc.encode(topicOut), b = enc.encode(s), L = len(t.length + 2 + b.length), o = new Uint8Array(1 + L.length + 2 + t.length + b.length); o[0] = 0x30; o.set(L, 1); let i = 1 + L.length; o[i++] = t.length >> 8; o[i++] = t.length & 255; o.set(t, i); o.set(b, i + t.length); ws.send(o); }, close(){ alive = false; clearInterval(ping); try { ws.close(); } catch {} }, get ready(){ return ready; } };
}
/* one end of the line. on(kind, data): 'code', 'open', 'msg', 'lost', 'fail' */
export function makeLink(on, v){
  const me = Math.random().toString(36).slice(2, 10); let host = false, code = '', peer = null, con = null, rel = [], tx = null, kind = '', live = false, last = 0, friend = null, dead = false, tick = 0, t0 = 0, rtt = 0; const now = () => performance.now();
  const raw = (o, way) => { const s = JSON.stringify(o); try { (way || tx)?.(s); } catch {} };
  const viaPeer = s => { if (con?.open) con.send(s); };
  function heard(s, way, k){ let m; try { m = JSON.parse(s); } catch { return; } if (!m || typeof m !== 'object') return;
    if (m.k === '_hi') { // the one who joins says hello until he is answered
      if (!host) return; if (friend && friend !== m.id && live) return raw({ k:'_no', why:'full' }, way); if (m.v !== v) return raw({ k:'_no', why:'version' }, way); if (tx && kind === 'p' && k === 'r' && live) return; friend = m.id; tx = way; kind = k; last = now(); raw({ k:'_ok', id:me, v }); up(); return; }
    if (m.k === '_ok') { if (host || tx && kind === 'p' && k === 'r' && live) return; tx = way; kind = k; last = now(); up(); return; }
    if (m.k === '_no') { if (!host && !live) { stop(); on('fail', m.why); } return; }
    if (k !== kind) return; last = now(); if (m.k === '_p') return raw({ k:'_q', t:m.t }); if (m.k === '_q') { rtt = rtt ? rtt*.8 + (now() - m.t)*.2 : now() - m.t; return; } if (!live) up(); on('msg', m); }
  function up(){ if (live) return; live = true; on('open'); }
  const wire = c => { c.on('data', d => heard(typeof d === 'string' ? d : JSON.stringify(d), s => { if (c.open) c.send(s); }, 'p')); c.on('open', () => { if (!host) hi(); }); c.on('close', () => { if (c === con && kind === 'p') { tx = null; kind = ''; } }); c.on('error', () => {}); };
  function hi(){ const m = { k:'_hi', id:me, v }; if (con?.open) raw(m, viaPeer); if (now() - t0 > 5000 || live) for (const r of rel) raw(m, s => r.send(s)); }
  function relays(){ rel = RELAY.map(u => { const r = relay(u, PRE + code + (host ? '/h' : '/g'), PRE + code + (host ? '/g' : '/h'), (k, d) => { if (k === 'data') heard(d, s => r.send(s), 'r'); }); return r; }); }
  async function open(){ try { await load(); } catch { return; } if (dead) return; const P = peer = new window.Peer(host ? PRE + code : undefined, { debug:0 });
    P.on('open', () => { if (P !== peer) return; if (host) on('code', code); else dial(); }); P.on('connection', c => { con = c; wire(c); }); P.on('disconnected', () => { if (!dead && P === peer) setTimeout(() => { try { if (!P.destroyed) P.reconnect(); } catch {} }, 1500); });
    P.on('error', e => { if (dead || P !== peer) return; if (e.type === 'unavailable-id' && host && !live) { P.destroy(); for (const r of rel) r.close(); newCode(); relays(); open(); } }); }
  function dial(){ if (host || !peer || peer.destroyed || !peer.open) return; con = peer.connect(PRE + code, { reliable:true, serialization:'raw' }); if (con) wire(con); }
  const newCode = () => { code = String(10000 + Math.floor(Math.random()*90000)); on('code', code); };
  function beat(){ if (dead) return; const n = now(); if (live) { raw({ k:'_p', t:n }); if (n - last > 5000) { live = false; tx = null; kind = ''; t1 = n; on('lost'); } }
    if (!live && !host) { hi(); if (n - t1 > 4000) { t1 = n; if (!con?.open) dial(); } if (!was && n - t0 > 28000) { stop(); on('fail', 'none'); } } if (live) was = true; }
  let t1 = 0, was = false; function stop(){ dead = true; live = false; clearInterval(tick); for (const r of rel) r.close(); rel = []; try { peer?.destroy(); } catch {} tx = null; }
  return { host(){ host = true; t0 = t1 = now(); newCode(); relays(); open(); tick = setInterval(beat, 1000); }, join(c){ host = false; code = c; t0 = t1 = now(); relays(); open(); tick = setInterval(beat, 1000); }, send(o){ if (live) raw(o); }, stop(){ if (live) raw({ k:'bye' }); const d = () => stop(); live ? setTimeout(d, 150) : d(); dead = true; }, get live(){ return live; }, get way(){ return kind; }, get rtt(){ return rtt; }, get code(){ return code; }, get isHost(){ return host; } };
}
