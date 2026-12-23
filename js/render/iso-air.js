// Storybook Ink, batch E in the game: weather, light and sky, festival decorations on the buildings, flood, the relief tent
// and the festival market, and the marks on the map, in the 2.5D view only. The drawings themselves: js/render/iso-sky.js.
// Drawing only: the world is read, never changed.
(function (LES) {
  'use strict';
  const DR = LES.IsoArt, HM = LES.IsoHomes; if (!DR) return;
  const K = DR.K, { C, INK, IN, FINE, TAU, mix, poly, line, form, oval, WHITE, BLUE, ROSE, OAK, WOOD } = Object.assign({ C: K.C, INK: K.INK, IN: K.IN, FINE: K.FINE, TAU: Math.PI * 2, mix: K.mix, poly: K.poly, line: K.line, form: K.form, oval: K.oval }, DR.T);
  const { bulbs, pelita, diya, ketupat, kolam, xmas, gift, lantern, bunting, myFlag, sandbag, burst, puffy, bird, mynah, tube, ball, bar } = DR.T, T = 16;
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
  const AIR = LES.IsoAir = { burst }, YEL = C.yellow, GREEN = '#7CD98A';

  // ================= Festivals on the houses and shops =================
  const COLS = { raya: [YEL, GREEN], cny: [C.tomato, YEL], midautumn: [C.mango, ROSE, YEL], deepavali: [ROSE, YEL, BLUE], christmas: [C.tomato, GREEN, WHITE], gawai: [C.tomato, YEL, '#4A4048'], halloween: [C.mango, '#8E5BA6'], easter: ['#F9C3D6', YEL, '#A9DCF0', '#CDEB9A'], bonfire: [C.mango, C.tomato, YEL], thanksgiving: [C.mango, '#B5652F', YEL], qingming: ['#CDEB9A', WHITE], labour: [C.tomato, YEL], dragonboat: [GREEN, C.tomato, YEL], newyear: [YEL, C.teal, ROSE] };
  const FLAGS = new Set(['merdeka', 'nationalday', 'july4']);
  // The things on the pavement before the front wall. u = along the front, n = how many fit.
  const bits = (G, id, len, D, z, v) => {
    const y = D + 0.32, mid = len / 2;
    if (id === 'raya') { for (let u = 0.35; u < len - 0.2; u += 0.72) if (Math.abs(u - mid) > 0.55) pelita(G, u, y); for (let u = 0.5; u < len - 0.3; u += 1.15) { const p = G.p(u, D + 0.08, z - 0.32); ketupat(G.g, p[0], p[1], 0.85); } }
    else if (id === 'cny' || id === 'midautumn') { const n = Math.max(2, Math.min(7, Math.round(len / 1.1))); for (let i = 0; i < n; i++) lantern(G, (i + 0.5) * len / n, D + 0.14, z + 0.02, 1.05); if (id === 'cny') for (const u of [mid - 0.85, mid + 0.85]) { tube(G, u, y, 0, 0.3, 0.17, '#D8382E'); ball(G, u, y, 0.3, 0.27, '#4FA544'); const p = G.p(u, y, 0.52); for (const [a, b] of [[-0.13, 0], [0.09, -0.1], [0.14, 0.08], [-0.04, 0.1]]) poly(G.g, oval(p[0] + a, p[1] + b, 0.055, 0.055), C.mango, 0.014, true); } }
    else if (id === 'deepavali') { if (v % 2 === 0) kolam(G, mid, D + 0.72, 0.52); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.5; diya(G, mid + Math.cos(a) * 0.8, D + 0.72 + Math.sin(a) * 0.62, 0, 0.8); } }
    else if (id === 'christmas') { if (v % 3 !== 2) { xmas(G, 0.6, D + 0.45, 0.72); gift(G, 1.1, D + 0.4, 0.26, C.tomato, YEL); gift(G, 0.25, D + 0.85, 0.24, BLUE, WHITE); } }
    else if (id === 'gawai') { for (const [u, c] of [[mid - 0.9, '#6A3F2A'], [mid + 0.9, '#4A5A3A']]) { tube(G, u, y, 0, 0.18, 0.14, c); ball(G, u, y, 0.1, 0.23, c); tube(G, u, y, 0.52, 0.62, 0.13, c); } }
    else if (id === 'easter') { tube(G, mid - 0.9, y, 0, 0.16, 0.22, '#C99A5C'); for (const [a, b, c] of [[-0.12, 0, '#F29BB8'], [0.02, -0.06, YEL], [0.13, 0.02, '#7FC4E8'], [0, 0.07, '#A9D977']]) { const p = G.p(mid - 0.9, y, 0.2); poly(G.g, oval(p[0] + a, p[1] + b, 0.075, 0.1), c, FINE, true); } const p = G.p(mid + 0.85, y); poly(G.g, oval(p[0], p[1] - 0.15, 0.14, 0.17), WHITE, FINE, true); for (const s of [-0.055, 0.055]) poly(G.g, oval(p[0] + s, p[1] - 0.52, 0.04, 0.14), WHITE, FINE, true); poly(G.g, oval(p[0], p[1] - 0.36, 0.11, 0.1), WHITE, FINE, true); for (const s of [-0.04, 0.04]) poly(G.g, oval(p[0] + s, p[1] - 0.37, 0.014, 0.016), INK, 0, true); for (let u = 0.3; u < len - 0.2; u += 0.8) if (Math.abs(u - mid) > 1.3) DR.T.flower(G, u, y, v % 2 ? YEL : '#F29BB8', 1); }
    else if (id === 'bonfire') { for (const s of [-1, 1]) { const x = mid + s * 0.9; for (const k of [-0.1, 0, 0.1]) bar(G, [x + k, y, 0], [x + k * 1.6, y, 0.5], 0.05, [C.tomato, YEL, BLUE][Math.round(k * 10) + 1]); const p = G.p(x, y, 0.72); burst(G.g, G.e, p[0], p[1], 0.24, YEL, 8); } }
    else if (id === 'thanksgiving') { for (const [u, r, c] of [[mid - 1.0, 0.2, C.mango], [mid - 0.68, 0.13, '#E9B93C'], [mid + 0.85, 0.16, C.mango]]) { ball(G, u, y, 0, r, c); const p = G.p(u, y, r * 2); line(G.g, [[p[0], p[1] + 0.03], [p[0] + 0.03, p[1] - 0.07]], 0.05, '#5DA548'); } for (const k of [-0.1, 0, 0.1]) { const p = G.p(mid + 1.2, y, 0); line(G.g, [[p[0] + k * 0.4, p[1]], [p[0] + k, p[1] - 0.62]], 0.055, '#D9B04A'); } }
    else if (id === 'qingming') { for (const s of [-0.8, 0.8]) { tube(G, mid + s, y, 0, 0.24, 0.12, WHITE); for (const [a, b] of [[-0.1, 0], [0.08, -0.05], [0, -0.13]]) { const p = G.p(mid + s, y, 0.36); poly(G.g, oval(p[0] + a, p[1] + b, 0.075, 0.07), v % 2 ? WHITE : YEL, FINE, true); } } }
    else if (id === 'dragonboat') { for (let u = 0.5; u < len - 0.3; u += 1.1) { const p = G.p(u, D + 0.08, z - 0.1); line(G.g, [p, [p[0], p[1] + 0.25]], 0.03, C.tomato); poly(G.g, [[p[0], p[1] + 0.2], [p[0] + 0.15, p[1] + 0.45], [p[0] - 0.15, p[1] + 0.45]], '#5DA548', FINE); line(G.g, [[p[0] - 0.08, p[1] + 0.34], [p[0] + 0.09, p[1] + 0.38]], 0.025, WHITE); } }
    else if (id === 'halloween') for (const [u, r] of [[mid - 0.75, 0.17], [mid + 0.8, 0.14]]) { ball(G, u, y, 0, r, C.mango); const p = G.p(u, y, r); for (const s of [-0.06, 0.06]) poly(G.g, [[p[0] + s - 0.035, p[1]], [p[0] + s + 0.035, p[1]], [p[0] + s, p[1] - 0.06]], INK, 0); line(G.g, [[p[0] - 0.07, p[1] + 0.05], [p[0], p[1] + 0.08], [p[0] + 0.07, p[1] + 0.05]], 0.03); }
  };
  const garland = (G, id, len, D, z, my) => {
    const n = Math.max(1, Math.round(len / 2.6)), a = len / n, P = u => G.p(u, D + 0.08, z), cn = LES.Countries && LES.Countries.active === 'cn';
    if (id === 'qingming') return; // (a quiet day)
    if (cn && (id === 'nationalday' || id === 'labour')) { for (let i = 0; i < Math.max(1, Math.round(len / 1.5)); i++) { const m = Math.max(1, Math.round(len / 1.5)), p = P((i + 0.5) * len / m), q = [p[0], p[1] - 0.1]; line(G.g, [q, [q[0] + 0.12, q[1] - 0.72]], 0.04, INK); const f = (u, v) => [q[0] + 0.12 + u, q[1] - 0.72 + v + Math.sin(u * 7) * 0.03]; poly(G.g, [f(0, 0), f(0.28, 0), f(0.56, 0), f(0.56, 0.36), f(0.28, 0.36), f(0, 0.36)], '#DE2F2A', FINE, true); poly(G.g, Array.from({ length: 10 }, (_, k) => { const A = k / 10 * TAU - TAU / 4, r = k % 2 ? 0.035 : 0.085, c = f(0.14, 0.14); return [c[0] + Math.cos(A) * r, c[1] + Math.sin(A) * r]; }), YEL, 0); } return; }
    if (FLAGS.has(id)) { for (let i = 0; i < n; i++) bunting(G, P(i * a + 0.05), P((i + 1) * a - 0.05), 0.16, Math.max(3, Math.round(a / 0.55)), (p, q, k) => (my ? myFlag(G.g, p[0], p[1] + 0.02, (q[0] - p[0]) * 0.95, 0.24, 0.008) : poly(G.g, [[p[0], p[1]], [q[0], q[1]], [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 0.26]], [C.tomato, WHITE, BLUE][k % 3], 0.018))); return; }
    if (id === 'cny' || id === 'midautumn') return;
    for (let i = 0; i < n; i++) bulbs(G, P(i * a + 0.04), P((i + 1) * a - 0.04), 0.13, Math.max(4, Math.round(a / 0.42)), COLS[id] || COLS.newyear);
  };
  // One building's decorations: { key, box, draw }, hung from its far corner like the building itself. front = height of the front wall.
  AIR.front = function (b, a, id, front, country) {
    const R = b.side === 'e', W = a.x1 - a.x0, H = a.y1 - a.y0, len = R ? H : W, D = R ? W : H, z = b.home && front < 5 ? { kampung: 2.62, bungalow: 2.3, terrace: 3 }[b.kind] || front - 0.12 : Math.min(front, front > 5 ? 2.5 : front) - 0.12, v = hash(b.id * 7 + 3) % 6, k = v % 6;
    return { key: `fest|${id}|${len}|${D}|${z.toFixed(2)}|${R ? 1 : 0}|${id === 'deepavali' ? k % 2 : id === 'christmas' ? k % 3 : 0}|${country === 'my' ? 1 : 0}`, box: [-H - 1.4, -z - 1.6, W + 1.4, (W + H) / 2 + 1.5], draw(g, e) { const G = HM.tools.frame(g, e || DR.blind, R ? 'R' : 'L'); garland(G, id, len, D, z, country === 'my'); bits(G, id, len, D, z, k); } };
  };

  // ================= Flood =================
  const inBlocks = (t, l, b) => (l || []).some(i => { const q = t.blocks[i]; if (!q) return false; const x = q.px ?? q.x, y = q.py ?? q.y; return b.x >= x - 0.5 && b.y >= y - 0.5 && b.x < x + (q.pw || 14) && b.y < y + (q.ph || 11); });
  AIR.flood = function (w) { // { blocks, mud } while the water stands or the mud is being cleared, or null
    const s = LES.Seasons && LES.Seasons.on(w) ? LES.Seasons.state(w) : null, f = s && s.flood, gv = w.gov;
    return gv && gv.flood && w.day < gv.flood.until ? { blocks: gv.flood.blocks, mud: false } : f && w.day < f.until ? { blocks: f.blocks, mud: true } : null;
  };
  // Sandbags by the doors while the water is up, ruined furniture outside afterwards.
  AIR.wet = function (w, b, a, F) {
    if (!F || !b.home || !inBlocks(w.town || LES.Iso.world.town, F.blocks, b)) return null;
    const R = b.side === 'e', W = a.x1 - a.x0, H = a.y1 - a.y0, len = R ? H : W, D = R ? W : H, v = hash(b.id + 11) % 3; if (F.mud && v === 0) return null;
    return { key: `wet|${F.mud}|${len}|${D}|${R}`, box: [-H - 1.2, -2, W + 1.2, (W + H) / 2 + 1.7], draw(g, e) { const G = HM.tools.frame(g, e || DR.blind, R ? 'R' : 'L'); if (F.mud) { const q = DR.by['flood.rubbish'], p = G.p(Math.max(0, len - 2.6), D + 0.2), l = [g]; g.save(); g.translate(p[0], p[1]); g.scale(0.6, 0.6); q.draw(HM.tools.frame(g, DR.blind, R ? 'R' : 'L'), {}); g.restore(); void l; } else for (let r = 0; r < 2; r++) for (let u = 0.35 + r * 0.24; u < len - 0.3 - r * 0.24; u += 0.47) sandbag(G, u, D + 0.3, r * 0.19, 0.95); } };
  };
  // On the flat map (map pixels): brown water with slow ripples, or patches of mud.
  AIR.sheet = function (g, t, F, now, see) {
    const sec = LES.U.reducedMotion() ? 0 : (now || 0) / 1000;
    for (const i of F.blocks) {
      const q = t.blocks[i]; if (!q) continue;
      const X = (q.px ?? q.x) * T, Y = (q.py ?? q.y) * T, W = (q.pw || 14) * T, H = (q.ph || 11) * T; if (!see(X, Y, W, H)) continue;
      if (!F.mud) { g.globalAlpha = 0.86; g.fillStyle = '#B08F68'; g.strokeStyle = '#7E6248'; g.lineWidth = 0.7; g.beginPath(); g.roundRect(X - 6, Y - 6, W + 12, H + 12, 14); g.fill(); g.stroke(); g.globalAlpha = 1; g.strokeStyle = '#E9D9B8'; g.lineWidth = 0.9; g.beginPath(); g.roundRect(X - 4.6, Y - 4.6, W + 9.2, H + 9.2, 13); g.stroke(); g.lineCap = 'round'; for (let k = 0; k < W * H / 900; k++) { const h = hash(i * 977 + k), x = X + (h % 997) / 997 * (W - 14) + Math.sin(sec * 0.7 + k) * 2, y = Y + ((h >>> 10) % 991) / 991 * (H - 4); g.strokeStyle = k % 3 ? '#F2E6CC' : '#8D6F50'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4, y + 2, x + 9, y); g.stroke(); } }
      else for (let k = 0; k < W * H / 2400; k++) { const h = hash(i * 613 + k * 31), x = X + (h % 997) / 997 * W, y = Y + ((h >>> 10) % 991) / 991 * H, r = 6 + (h >>> 21) % 9; g.fillStyle = k % 3 ? 'rgba(185,148,104,.85)' : 'rgba(166,127,85,.85)'; g.beginPath(); for (let j = 0; j < 9; j++) { const a = j / 9 * TAU, R = r * (0.75 + ((h >>> j) % 5) / 12); g.lineTo(x + Math.cos(a) * R * 1.4, y + Math.sin(a) * R); } g.closePath(); g.fill(); }
    }
  };
  // Puddles on the streets in the rain (on the flat map).
  AIR.puddles = function (g, t, see) {
    g.lineWidth = 0.5;
    for (const q of LES.roadPieces(t).pieces) {
      const len = q.h ? q.w : q.h2, rw = (q.rw || 2) * T;
      for (let k = 20; k < len - 16; k += 46) { const h = hash(Math.round(q.x * 3 + q.y * 7 + k)); if (h % 3 === 0) continue; const a = q.x + (q.h ? k : 4 + h % (rw - 8)), b = q.y + (q.h ? 4 + h % (rw - 8) : k); if (!see(a - 12, b - 12, 24, 24)) continue; const r = 5 + (h >>> 8) % 6; g.beginPath(); for (let j = 0; j < 10; j++) { const u = j / 10 * TAU, R = r * (0.8 + ((h >>> j) % 4) / 10); g.lineTo(a + Math.cos(u) * R * (q.h ? 1.5 : 0.8), b + Math.sin(u) * R * (q.h ? 0.8 : 1.5)); } g.closePath(); g.fillStyle = 'rgba(156,195,211,.8)'; g.fill(); g.strokeStyle = 'rgba(59,42,29,.55)'; g.stroke(); }
    }
  };

  // ================= The relief tent, the festival market, mynahs in the park =================
  const pic = (id, facing) => { const it = DR.by[id], R = facing === 'R'; return { key: `e|${id}|${R ? 'R' : 'L'}`, box: DR.box(it, facing), draw: (g, e) => DR.draw(g, e, it, { facing }), w: it.w, d: it.d, other: () => pic(id, 'R') }; };
  AIR.extras = function (list, w, fast, wx, night) {
    const t = LES.Iso.world.town, hall = t.byKind.hall !== undefined ? t.buildings[t.byKind.hall] : null, big = hall && LES.Iso.sceneOf(t).size.get(hall.id); AIR.market = -1;
    if (hall && LES.Floods && LES.Floods.reliefOpen(w)) list.push({ x: ((big ? big.ox + (hall.x + hall.w) * big.s : hall.x + hall.w) + 0.2) * T, y: (hall.y + 0.8) * T, pic: pic('flood.tent') });
    if (LES.Seasons && LES.Seasons.on(w) && LES.Seasons.rushFestival(w)) { const lot = t.lots.map(id => t.buildings[id]).find(b => b && !b.built); if (lot) { AIR.market = lot.id; for (const [x, y] of [[1, 2.2], [7.4, 2.2], [1, 6.6], [7.4, 6.6]]) list.push({ x: (lot.x + x) * T, y: (lot.y + y) * T, pic: pic('fest.market') }); } }
    if (!fast && !night && wx.id === 'clear') for (const id of (t.kinds.park || []).slice(0, 12)) { const b = t.buildings[id], h = hash(b.id + 5); list.push({ x: (b.x + b.w * 0.3 + h % 3) * T, y: (b.y + b.h * 0.7) * T, small: true, pic: { key: `mynahs|${h % 2}`, box: [-1, -0.8, 1.6, 0.9], draw: g => { const G = K.frame(g, null, 'L'); for (const [x, y, f] of [[0, 0, 0], [0.5, 0.25, 1], [0.9, -0.1, h % 2]]) mynah(G, x, y, f); } } }); }
  };

  // ================= Weather, sky and fireworks, over the finished town =================
  AIR.golden = (hr, rise, set) => (hr >= set - 2.25 && hr < set + 0.25 ? Math.min(1, hr - (set - 2.25), (set + 0.25 - hr) / 0.8) : hr >= rise - 0.5 && hr < rise + 1 ? -Math.min(1, (rise + 1 - hr) / 1.2) * 0.8 : 0); // (minus = dawn)
  const cover = (g, cw, ch, c, op) => { g.globalCompositeOperation = op || 'source-over'; g.fillStyle = c; g.fillRect(0, 0, cw, ch); g.globalCompositeOperation = 'source-over'; };
  AIR.dusk = function (g, r, k) { if (!k) return; const cw = r.cv.width, ch = r.cv.height, q = g.createLinearGradient(0, 0, cw, ch), m = (a, c) => mix('#FFFFFF', c, Math.abs(k) * a); q.addColorStop(0, m(0.62, k > 0 ? '#FFD49A' : '#FFE3D0')); q.addColorStop(1, m(0.62, k > 0 ? '#D9AEBE' : '#C9CDF0')); g.setTransform(1, 0, 0, 1, 0, 0); cover(g, cw, ch, q, 'multiply'); };
  // Where lightning strikes: the highest of a few roofs in the picture (the same roof for the whole strike).
  let hitK = -1, hitB = -1;
  const strike = function (r, k) {
    if (!LES.IsoSigns) return null; const sc = r.scene, m = sc.signs || (sc.signs = LES.IsoSigns.collect(r.town, sc)), at = q => r.scr(q.x * T, q.y * T, q.h * T);
    if (k !== hitK || !m.has(hitB)) { hitK = k; hitB = -1; const on = [...m.values()].filter(q => { const p = at(q); return p.x > r.vw * 0.08 && p.x < r.vw * 0.92 && p.y > r.vh * 0.22 && p.y < r.vh * 0.85; }); if (!on.length) return null; let best = null; for (let i = 0; i < 7; i++) { const q = on[hash(k * 31 + i) % on.length]; if (!best || q.h > best.h) best = q; } hitB = best.b.id; }
    const p = at(m.get(hitB)); return { x: p.x * r.dpr, y: p.y * r.dpr };
  };
  AIR.sky = function (r, g, w, t, now, fast, night) {
    if (fast) return;
    const day = w.lastDay < 0 ? 0 : w.lastDay, wx = LES.Ambience.weather(day), cw = r.cv.width, ch = r.cv.height, d = r.dpr, still = LES.U.reducedMotion(), sec = still ? 0 : (now || 0) / 1000, rnd = i => (hash(i * 7919 + 13) % 10007) / 10007;
    if (night > 0 && r.tiles) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.85 * night; r.tiles.drawLights(g); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.setTransform(1, 0, 0, 1, 0, 0); }
    if (wx.id === 'haze') { // thicker far away: four flat veils with soft edges
      for (const [h, a] of [[1, 0.17], [0.66, 0.13], [0.42, 0.14], [0.22, 0.16]]) { g.globalAlpha = a; g.fillStyle = '#E8D3AC'; g.beginPath(); g.moveTo(0, 0); g.lineTo(cw, 0); if (h === 1) { g.lineTo(cw, ch); g.lineTo(0, ch); } else for (let i = 9; i >= 0; i--) { const x = cw * i / 9; g.quadraticCurveTo(x + cw / 18, ch * h + 22 * d, x, ch * h + Math.sin(sec * 0.1 + i) * 4 * d); } g.fill(); }
      g.globalAlpha = 1;
    }
    if (wx.id === 'heat') cover(g, cw, ch, 'rgba(255,190,90,0.14)');
    if (wx.id === 'snow') { cover(g, cw, ch, 'rgba(220,230,245,0.14)'); g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); for (let i = 0; i < 170; i++) { const q = (1.2 + rnd(i) * 2.1) * d, x = (rnd(i * 17) * cw + Math.sin(sec + i) * 12 * d + sec * 10 * d) % cw, y = (rnd(i * 31 + 5) * ch + sec * 34 * d * (0.6 + rnd(i))) % ch; g.moveTo(x + q, y); g.arc(x, y, q, 0, TAU); } g.fill(); }
    if (wx.id === 'rain') {
      if (wx.storm) { const q = g.createLinearGradient(0, 0, 0, ch); q.addColorStop(0, '#7F8BB4'); q.addColorStop(0.5, '#98A5C6'); q.addColorStop(1, '#A9B6D0'); cover(g, cw, ch, q, 'multiply'); } else cover(g, cw, ch, wx.heavy ? '#B9C9DC' : '#D3DDE8', 'multiply');
      const wind = wx.storm ? 0.62 + Math.sin(sec * 0.45) * 0.1 : 0.32, n = Math.round((wx.storm ? 420 : wx.heavy ? 300 : 150) * Math.min(1.4, Math.max(0.5, cw * ch / (900 * 600 * d * d)))); g.lineCap = 'round';
      for (const [a, k, lw] of [[0.5, 0.7, 1], [0.85, 1.15, 1.5]]) { g.globalAlpha = a; g.strokeStyle = '#DDEFF7'; g.lineWidth = lw * d; g.beginPath(); for (let i = 0; i < n / 2; i++) { const j = i + (k > 1 ? 5000 : 0), l = (9 + rnd(j * 3) * 9) * k * d, y = (rnd(j * 29 + 1) * ch + sec * 620 * d * (0.75 + rnd(j) * 0.5)) % (ch + 30) - 15, x = (rnd(j * 13) * cw + cw * 4 - y * wind) % cw; g.moveTo(x, y); g.lineTo(x - l * wind, y + l); } g.stroke(); }
      g.globalAlpha = 0.8; g.lineWidth = 1.1 * d; g.beginPath(); // splashes on the ground
      for (let i = 0; i < n / 4; i++) { const ph = (sec * 2.2 + rnd(i * 5)) % 1, c = Math.floor(sec * 2.2 + rnd(i * 5)), x = rnd(i * 41 + c * 17) * cw, y = rnd(i * 23 + c * 29) * ch, q = (1.5 + ph * 4.5) * d * Math.min(1.4, r.z); if (still) continue; g.moveTo(x - q, y); g.ellipse(x, y, q, q * 0.45, 0, Math.PI, TAU); g.moveTo(x + q * 1.1, y - q * 0.5); g.lineTo(x + q * 1.6, y - q * 1.2); g.moveTo(x - q * 1.1, y - q * 0.5); g.lineTo(x - q * 1.6, y - q * 1.2); } g.stroke(); g.globalAlpha = 1;
      if (wx.storm) LES.Ambience.lightning(g, cw, ch, d, sec, k => strike(r, k));
    }
    const fest = LES.Ambience.festival(day), art = (LES.Countries.pack && LES.Countries.pack.art) || {};
    if (fest && (art.fireworks || ['newyear', 'merdeka']).includes(fest.id) && night > 0.5) for (let k = 0; k < 3; k++) {
      const f = sec * 0.42 + k / 3, n = Math.floor(f), ph = still ? 0.6 : f % 1, x = cw * (0.18 + 0.3 * k + rnd(n * 3 + k) * 0.08), y = ch * (0.2 + rnd(n * 5 + k) * 0.16), u = 30 * d, c = [YEL, ROSE, C.teal, C.mango, GREEN][(n + k) % 5];
      if (ph < 0.25) { const p = ph / 0.25; g.strokeStyle = '#FFE9A8'; g.lineWidth = 2 * d; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + (1 - p) * ch * 0.4 + 14 * d); g.lineTo(x, y + (1 - p) * ch * 0.4); g.stroke(); continue; }
      const p = (ph - 0.25) / 0.75; g.save(); g.translate(x, y + p * p * 14 * d); g.scale(u, u); g.globalAlpha = Math.max(0, 1 - p * p * 1.05); burst(g, null, 0, 0, 0.5 + Math.sqrt(p) * 1.6, c, 16); g.restore(); g.globalAlpha = 1;
    }
    if (LES.RecordsUI) LES.RecordsUI.draw(g, r, now || 0);
  };
  // Smoke, birds and clouds (between the buildings and the night).
  AIR.over = function (r, g, w, now, fast) {
    const t = r.town, d = r.dpr, sec = LES.U.reducedMotion() ? 0 : (now || 0) / 1000, u = r.z * d * T, wx = LES.Ambience.weather(w.lastDay < 0 ? 0 : w.lastDay);
    for (const id of t.kinds.factory || []) {
      const b = r.scene.at(t.buildings[id]), f = r.scene.size.get(id) || { s: 1, ox: 0, oy: 0 };
      for (const cx of [2.2, 4.2]) { const [x, y] = b.side === 'e' ? [1.4, cx] : [cx, 1.4], q = r.scr((f.ox + (b.x + x) * f.s) * T, (f.oy + (b.y + y) * f.s) * T, 6.75 * f.s * T); if (q.x < -160 || q.y < -60 || q.x > r.vw + 160 || q.y > r.vh + 160) continue;
        g.save(); g.setTransform(u, 0, 0, u, q.x * d, q.y * d); for (let k = 3; k >= 0; k--) { const ph = (sec * 0.16 + k / 4 + cx) % 1, R = 0.18 + ph * 0.36, X = ph * 1.5, Y = -0.15 - ph * 1.7; g.globalAlpha = (1 - ph) * 0.95; form(g, oval(X, Y, R, R * 0.86, 12), '#EFEDE6', { w: FINE, off: [-R * 0.2, -R * 0.25] }); } g.restore(); }
    }
    g.globalAlpha = 1; if (fast) { g.setTransform(1, 0, 0, 1, 0, 0); return; }
    const { W, H } = r.worldSize(), at = (x, y) => g.setTransform(u, 0, 0, u, (x - r.cx) * r.z * d, (y - r.cy) * r.z * d), on = (x, y, m) => { const X = (x - r.cx) * r.z, Y = (y - r.cy) * r.z; return X > -m && Y > -m && X < r.vw + m && Y < r.vh + m; };
    for (let c = 0; c < 4; c++) { const x = ((sec * 8 + c * 1300) % (W + 700)) - 350 - r.scene.H * T, y = H * ((c * 0.27 + 0.15) % 1); if (!on(x, y, 420)) continue; at(x, y); g.fillStyle = 'rgba(40,60,50,.1)'; g.beginPath(); g.ellipse(0, 0, 11, 4.8, 0, 0, TAU); g.fill(); if (r.z < 0.75 && wx.id !== 'haze') { const q = r._spr.get('cloud', LES.Iso.level(r.z * d * 4.2), [-2, -1.4, 2, 0.5], h => puffy(h, 0, 0, 1.1, 1), true); g.globalAlpha = 0.86 * Math.min(1, (0.75 - r.z) / 0.15); g.drawImage(q.img, -q.ax * 4.2, -11 - q.ay * 4.2, q.w * 4.2, q.h * 4.2); g.globalAlpha = 1; } }
    if ((r.nightLevel || 0) < 0.6 && wx.id !== 'rain' && r.z >= 0.42) for (let f = 0; f < 2; f++) { const ph = (sec / 40 + f * 0.5) % 1, x = -r.scene.H * T + ph * W, y = H * (0.25 + 0.4 * f); if (!on(x, y, 120)) continue; at(x, y); for (let k = 0; k < 7; k++) bird(g, -Math.abs(k - 3) * 0.62, (k - 3) * 0.5, 1.15, Math.sin(sec * 7 + k * 0.9) > 0, f ? '#8A6244' : '#5A5266'); }
    g.setTransform(1, 0, 0, 1, 0, 0);
  };

  // ================= Marks on the map =================
  // A name or a number on a rounded tag (screen pixels). Gives the box it covers.
  AIR.chip = function (g, x, y, text, c, tc, size = 11) {
    g.font = `700 ${size}px ui-rounded, "Arial Rounded MT Bold", Inter, system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const w = Math.ceil(g.measureText(text).width) + size * 1.1, h = Math.round(size * 1.65); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h * 0.42); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke(); g.fillStyle = tc || INK; g.fillText(text, x, y + 0.5); g.textAlign = 'left';
    return [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
  };
  // Yellow corners round the chosen building (near sides only: the far one is behind it).
  AIR.corners = function (r, g, x0, y0, x1, y1) {
    const p = (x, y) => { const q = r.scr(x * T, y * T); return [q.x * r.dpr, q.y * r.dpr]; }, m = 0.3, a = Math.min(1.1, (x1 - x0) * 0.35, (y1 - y0) * 0.35); x0 -= m; y0 -= m; x1 += m; y1 += m; g.lineCap = 'round'; g.lineJoin = 'round';
    for (const [c, w] of [[INK, 0.24], [C.yellow, 0.13]]) { g.strokeStyle = c; g.lineWidth = Math.max(c === INK ? 5 : 2.6, w * T * r.z) * r.dpr; g.beginPath(); for (const [i, j, k] of [[[x0 + a, y1], [x0, y1], [x0, y1 - a]], [[x1 - a, y1], [x1, y1], [x1, y1 - a]], [[x1, y0 + a], [x1, y0], [x1 - a, y0]], [[x0 + a, y0], [x0, y0], [x0, y0 + a]]]) { g.moveTo(...p(...i)); g.lineTo(...p(...j)); g.lineTo(...p(...k)); } g.stroke(); }
  };
})(globalThis.LES = globalThis.LES || {});
