// Storybook Ink, batch A: what lies on the ground in the 2.5D view (docs/ART_ASSET_LIST.md): soft grass, small marks,
// paving, kerbs and road marks, the river, and the yards of the homes with their fences. Used by js/render/iso.js.
// Two drawing spaces: "flat" = the map's own pixels (the canvas tilts them), "tilted" = the kit's units on the screen.
(function (LES) {
  'use strict';
  const K = globalThis.IsoKit, HM = LES.IsoHomes; if (!K || !HM) return;
  const { C, INK, FINE, iso, mix, poly, line, oval, cloud, trace } = K, T = 16, TAU = Math.PI * 2;
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
  const at = (x, y) => hash(x * 7919 + y * 104729 + 11), PAVE = '#F4DDB4', CONC = '#DDD3C0', EARTH = '#D9B77E', GRAVEL = '#D8CDB6', TAR = '#7D828A';
  const G = LES.IsoGround = {};

  // Water as outlines in map pixels (a river, a coast), and a forest edge.
  G.wet = function (town) {
    const W = town.W * T, H = town.H * T, Lt = town.layout, P0 = town.real, E = 225 * T, polys = []; let wood = null;
    if (P0 && P0.river) { const p = P0.river.pts, w = P0.river.w * T, q = p.map((x, y) => [x * T, y * T]); q.unshift([q[0][0] + 22 * T, -E]); q.push([q[q.length - 1][0] - 22 * T, H + E]); polys.push(q.concat(q.slice().reverse().map(([x, y]) => [x + w, y]))); }
    if (P0 && P0.sea) { const l = P0.sea.line, e = P0.sea.side === 'e', q = l.map((v, t) => (e ? [v * T, t * T] : [t * T, v * T])); q.unshift(e ? [q[0][0], -E] : [-E, q[0][1]]); q.push(e ? [q[q.length - 1][0], H + E] : [W + E, q[q.length - 1][1]]); q.push(...(e ? [[W + E, H + E], [W + E, -E]] : [[W + E, H + E], [-E, H + E]])); polys.push(q); }
    if (Lt && Lt.river >= 0) { const c = Lt.river, x = (town.colX[c] + 14 + Lt.padX[c]) * T, w = Lt.gapX[c] * T; polys.push([[x, -E], [x + w, -E], [x + w, H + E], [x, H + E]]); }
    if (Lt && Lt.edge && Lt.edge.size) { const e = Lt.edge, x = e.side === 'e' ? W - e.size * T : -E, y = e.side === 'e' ? -E : H - e.size * T, q = [[x, y], [W + E, y], [W + E, H + E], [x, H + E]]; if (e.kind === 'sea') polys.push(q); else wood = q; }
    return { polys, wood };
  };
  // What is on every tile: 0 grass, 1 street, 2 pavement, 3 building, 4 water, 5 a path to a door, 6 a yard. Made once per town.
  G.grid = function (town, paths) {
    const { W, H } = town, g = new Uint8Array(W * H), set = (x0, y0, x1, y1, v, keep) => { for (let y = Math.max(0, Math.floor(y0)); y < Math.min(H, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x < Math.min(W, Math.ceil(x1)); x++) if (!keep || !g[y * W + x]) g[y * W + x] = v; };
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const q = cv.getContext('2d', { willReadFrequently: true });
    q.scale(1 / T, 1 / T); q.fillStyle = q.strokeStyle = '#000'; q.lineWidth = 14; for (const p of G.wet(town).polys) { trace(q, p); q.fill(); q.stroke(); }
    const d = q.getImageData(0, 0, W, H).data; for (let i = 0; i < g.length; i++) if (d[i * 4 + 3] > 20) g[i] = 4;
    const { pieces, nodes } = LES.roadPieces(town), rw = p => p.rw || 2;
    for (const v of [2, 1]) { const m = v === 2 ? 1 : 0; for (const p of pieces) p.h ? set(p.x / T, p.y / T - m, (p.x + p.w) / T, p.y / T + rw(p) + m, v) : set(p.x / T - m, p.y / T, p.x / T + rw(p) + m, (p.y + p.h2) / T, v); for (const n of nodes) set(n.x / T - m, n.y / T - m, (n.x + (n.w || 32)) / T + m, (n.y + (n.h || 32)) / T + m, v); }
    for (const b of town.buildings) if (b.kind !== 'builtlot') set(b.x, b.y, b.x + b.w, b.y + b.h, 3);
    for (const p of paths) for (let i = 1; i < p.length; i++) set(Math.min(p[i].x, p[i - 1].x) / T - 0.3, Math.min(p[i].y, p[i - 1].y) / T - 0.3, Math.max(p[i].x, p[i - 1].x) / T + 0.3, Math.max(p[i].y, p[i - 1].y) / T + 0.3, 5, true);
    return g;
  };
  G.paths = town => { const out = []; for (const b of town.buildings) if (!b.decor && !b.scenery) out.push(town.real && town.real.designed ? LES.TownMaps.out(town, b).pts : [b.door, { x: b.door.x, y: b.roadY }]); return out; };

  // ---------------- Yards: the free ground round a home, its fence (open where people walk) and what stands in it ----------------
  const PLOT = { kampung: [1, 2], terrace: [0, 1], flat: [1, 2], condo: [1, 2], bungalow: [1, 2] }; // [at the sides and back, in front], tiles
  G.yards = function (town, grid, paths) {
    const { W } = town, items = [], marks = [], free = (x0, y0, x1, y1) => { if (x0 < 0 || y0 < 0 || x1 > town.W || y1 > town.H) return false; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const v = grid[y * W + x]; if (v && v !== 5) return false; } return true; };
    const trees = (town.real && town.real.trees) || []; // a fence stops at a tree
    const near = (x, y, r) => trees.some(q => Math.abs(q[1] - x) < r && Math.abs(q[2] - y) < r) || paths.some(p => { for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; if (x * T > Math.min(a.x, b.x) - r * T && x * T < Math.max(a.x, b.x) + r * T && y * T > Math.min(a.y, b.y) - r * T && y * T < Math.max(a.y, b.y) + r * T) return true; } return false; });
    const run = (type, axis, x, y, len) => { let from = -1; const n = Math.round(len * 4); for (let i = 0; i <= n; i++) { const u = (i + 0.5) / 4, ok = i < n && !near(axis === 'x' ? x + u : x, axis === 'x' ? y : y + u, 0.5); if (ok && from < 0) from = i; if (!ok && from >= 0) { const a = from / 4, l = (i - from) / 4; if (l >= 0.75) items.push({ fence: type, axis, len: l, x: axis === 'x' ? x + a : x, y: axis === 'x' ? y : y + a, h: type === 'hedge' ? 0.7 : HM.FENCE[type][0] }); from = -1; } } };
    for (const b of town.buildings) {
      if (!b.home || !PLOT[b.kind]) continue;
      const k = hash(b.id * 13 + 5), [m, mf] = PLOT[b.kind], e = b.side === 'e', far = !b.side && !b.doorBelow, p = { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h };
      const grow = (d, n) => { for (let i = 0; i < n; i++) { const q = d === 's' ? [p.x0, p.y1, p.x1, p.y1 + 1] : d === 'e' ? [p.x1, p.y0, p.x1 + 1, p.y1] : d === 'n' ? [p.x0, p.y0 - 1, p.x1, p.y0] : [p.x0 - 1, p.y0, p.x0, p.y1]; if (!free(...q)) return; if (d === 's') p.y1++; else if (d === 'e') p.x1++; else if (d === 'n') p.y0--; else p.x0--; } };
      grow(e ? 'e' : 's', far ? m : mf); grow('w', m); grow(e ? 's' : 'e', m); grow('n', m);
      for (let y = p.y0; y < p.y1; y++) for (let x = p.x0; x < p.x1; x++) if (!grid[y * W + x]) grid[y * W + x] = 6;
      const f = (e ? p.x1 - b.x - b.w : p.y1 - b.y - b.h), l = HM.look(b), big = b.kind === 'flat' || b.kind === 'condo', wide = e ? b.h : b.w;
      marks.push({ b, p, f, k, e });
      const fence = { kampung: [null, 'picket', 'bamboo', 'hedge', null][k % 5], terrace: null, flat: ['mesh', 'chain'][l.v], condo: ['condorail', 'hedge'][l.v], bungalow: ['bungalowwall', 'hedge'][l.v] }[b.kind], i = 0.12, own = LES.IsoLand && LES.IsoLand.of('fences', b.kind), kind = own ? own[k % own.length] : fence;
      if (kind && f > 0 && b.kind !== 'terrace') { const X0 = p.x0 + i, X1 = p.x1 - i, Y0 = p.y0 + i, Y1 = p.y1 - i; run(kind, 'x', X0, Y1, X1 - X0); run(kind, 'y', X1, Y0 + 0.06, Y1 - Y0 - 0.12); if (p.x0 < b.x) run(kind, 'y', X0, Y0 + 0.06, Y1 - Y0 - 0.12); if (p.y0 < b.y) run(kind, 'x', X0, Y0, X1 - X0); }
      if (b.kind === 'terrace' && f > 0) for (let n = Math.max(1, Math.round(wide / 2)), j = 0; j <= n; j++) { const u = Math.min(wide - 0.06, Math.max(0.06, j * wide / n)); e ? run(own ? kind : 'terracewall', 'x', b.x + b.w, b.y + u, f) : run(own ? kind : 'terracewall', 'y', b.x + u, b.y + b.h, f); } // low walls between the drives
      // Things in the yard, at free spots in front of the house or beside it.
      const put = (type, along, out, r, v) => { const x = e ? b.x + b.w + out : b.x + along, y = e ? b.y + along : b.y + b.h + out; const rx = type === 'laundry' ? 1 : r, m = 0.18; if (x < p.x0 + rx + m || x > p.x1 - rx - m || y < p.y0 + r + m || y > p.y1 - r - m || near(x, y, rx + 0.3) || (x + rx > b.x && x - rx < b.x + b.w && y + r > b.y && y - r < b.y + b.h)) return; items.push({ yard: type, x, y, r, rx, h: { pot: 0.8, bin: 0.55, tank: 2, laundry: 1.4, guard: 1.95 }[type], v }); };
      if (far) continue;
      if (b.kind === 'kampung') { if (k % 3 === 0) put('laundry', -0.5, 0.55, 0.3, k % 64); if (k % 4 === 1 && !own) put('tank', wide + 0.5, -0.8, 0.32, 0); put('pot', 0.3, 0.45, 0.2, k % 7); if (k % 2) put('pot', wide - 0.35, 0.5, 0.2, k % 5); put('bin', wide + 0.4, 0.5, 0.18, k); }
      if (b.kind === 'bungalow') { put('pot', wide * 0.42 + 0.95, 0.4, 0.2, k % 7); put('pot', wide - 0.4, 0.4, 0.2, k % 5); put('bin', 0.1, f - 0.4, 0.18, k); }
      if (big) { put('bin', 0.5, 0.45, 0.18, 0); put('bin', 0.9, 0.45, 0.18, 1); if (b.kind === 'condo') { if (!own || own.guard) put('guard', wide * 0.5 + 1.8, f - 0.75, 0.52, 0); for (let u = 1.6; u < wide; u += 1.7) put('pot', u, 0.4, 0.2, (k + u * 10) % 9 | 0); } }
    }
    return { items, marks };
  };
  // The yards' floors (flat space).
  G.drawYards = function (g, marks, see, L) {
    const ink = (c, w = 0.8) => { g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = w; g.stroke(); }, box = (x, y, w, h, c, r = 2, lw) => { g.beginPath(); g.roundRect(x, y, w, h, r); ink(c, lw); };
    for (const { b, p, f, k, e } of marks) {
      const X = p.x0 * T, Y = p.y0 * T, W = (p.x1 - p.x0) * T, H = (p.y1 - p.y0) * T;
      if (!see(X, Y, W, H, 8)) continue;
      const l = HM.look(b), wide = (e ? b.h : b.w) * T, deep = f * T, strip = (u, w, d0, d1, c, r) => { if (d1 > d0) e ? box((b.x + b.w) * T + d0, b.y * T + u, d1 - d0, w, c, r) : box(b.x * T + u, (b.y + b.h) * T + d0, w, d1 - d0, c, r); };
      if (!L.snow) { g.beginPath(); b.kind === 'kampung' ? g.rect(X, Y, W, H) : g.roundRect(X + 1, Y + 1, W - 2, H - 2, 6); g.fillStyle = b.kind === 'kampung' ? 'rgba(217,183,126,.35)' : 'rgba(126,208,90,.75)'; g.fill(); } // worn earth, or a cut lawn
      if (b.kind === 'kampung' && !L.snow) { g.fillStyle = EARTH; const E = [], cx = e ? (b.x + b.w) * T + 8 : b.door.x, cy = e ? b.door.y : (b.y + b.h) * T + 8; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = 0.8 + (hash(k + i) % 40) / 100; E.push([cx + Math.cos(a) * 19 * r, cy + Math.sin(a) * 13 * r]); } trace(g, E, true); g.fill(); }
      if (b.kind === 'terrace') for (let i = 0, n = Math.max(1, Math.round(wide / 32)), U = wide / n; i < n; i++) strip(i * U + 3, U - 8, -1, Math.max(deep, 6) + (f ? 0 : 0), CONC, 1);
      if (b.kind === 'bungalow') { strip(4, wide * 0.42 - 8, -10, deep, CONC, 2); for (let i = 0; i < 4 && i * 8 + 4 < deep; i++) strip(wide * 0.42 + 6 + (i % 2) * 3, 9, i * 8 + 1, i * 8 + 7, '#E6DCC6', 3); if (f > 1 && k % 2 && !L.snow) { const u = wide * 0.82, x = e ? (b.x + b.w) * T + 17 : b.x * T + u, y = e ? b.y * T + u : (b.y + b.h) * T + 17; g.beginPath(); g.ellipse(x, y, 10, 7, 0, 0, TAU); g.strokeStyle = '#B9B2A4'; g.lineWidth = 4; g.stroke(); ink('#6EC3DB'); } }
      if (b.kind === 'flat' && f) { strip(2, wide - 4, 1, deep - 3, l.v ? GRAVEL : TAR, 3); g.strokeStyle = 'rgba(255,243,220,.85)'; g.lineWidth = 1.4; g.beginPath(); for (let u = 10; u < wide - 6; u += 20) { if (Math.abs(u - wide / 2) < 16) continue; e ? (g.moveTo((b.x + b.w) * T + 4, b.y * T + u), g.lineTo((b.x + b.w) * T + deep - 6, b.y * T + u)) : (g.moveTo(b.x * T + u, (b.y + b.h) * T + 4), g.lineTo(b.x * T + u, (b.y + b.h) * T + deep - 6)); } g.stroke(); }
      if (b.kind === 'condo' && f) { strip(wide / 2 - 26, 52, 0, deep, PAVE, 3); }
    }
  };

  // ---------------- Grass (tilted space): soft patches, tufts, flowers, stones, fallen leaves ----------------
  G.grass = function (g, town, grid, L, view, s) {
    const { x0, y0, x1, y1 } = view, tx0 = Math.floor(y0 + x0 / 2) - 2, tx1 = Math.ceil(y1 + x1 / 2) + 2, ty0 = Math.floor(y0 - x1 / 2) - 2, ty1 = Math.ceil(y1 - x0 / 2) + 2;
    const seen = (p, m) => p[0] > x0 - m && p[0] < x1 + m && p[1] > y0 - m && p[1] < y1 + m, far = s < 0.35 ? 2.4 : 1, S = 5 * far;
    for (let j = Math.floor(ty0 / S); j <= ty1 / S; j++) for (let i = Math.floor(tx0 / S); i <= tx1 / S; i++) { const k = at(i, j), p = iso((i + (k % 90) / 90) * S, (j + ((k >>> 8) % 90) / 90) * S), r = far * (1.2 + ((k >>> 16) % 20) / 11); if (k % 4 === 3 || !seen(p, r * 1.4)) continue; poly(g, cloud(p[0], p[1], r, r * 0.34, 8, 5 + k % 40), L.patch[k % 2], 0, true); }
    if (s < 0.45 || L.snow) return;
    for (let y = ty0; y <= ty1; y++) for (let x = tx0; x <= tx1; x++) {
      const k = at(x, y) >>> 3; if (k % 9 > 1) continue;
      const v = x >= 0 && y >= 0 && x < town.W && y < town.H ? grid[y * town.W + x] : 0; if (v && v !== 6) continue;
      if (!v && [[2, 0], [-2, 0], [0, 2], [0, -2]].some(q => grid[(y + q[1]) * town.W + x + q[0]] === 4)) { const m = iso(x + 0.5, y + 0.5); if ((k >>> 17) % 3 === 0 && seen(m, 1)) { poly(g, cloud(m[0], m[1], 0.62, 0.24, 8, 3 + k % 20), '#A98A5C', 0, true); poly(g, cloud(m[0] - 0.08, m[1] - 0.03, 0.36, 0.12, 7, 5 + k % 20), '#C2A26E', 0, true); } continue; } // mud near the water
      const p = iso(x + 0.25 + (k >>> 5) % 50 / 100, y + 0.25 + (k >>> 11) % 50 / 100); if (!seen(p, 0.6)) continue;
      const w = (k >>> 17) % 16;
      if (w < 10 || v === 6) { line(g, [[p[0] - 0.09, p[1] - 0.1], [p[0] - 0.02, p[1]], [p[0], p[1] - 0.15], [p[0] + 0.03, p[1]], [p[0] + 0.1, p[1] - 0.1]], FINE, L.tuft); if (w < 4) for (const q of [0, 0.22]) poly(g, oval(p[0] + 0.2 + q, p[1] - 0.05 + q / 3, 0.055, 0.05, 7), [C.ivory, C.yellow, C.rose][w % 3], FINE, true); }
      else if (w < 12) { poly(g, oval(p[0], p[1], 0.13, 0.08, 7), C.steel, FINE, true); poly(g, oval(p[0] + 0.17, p[1] + 0.05, 0.08, 0.05, 7), '#B8C2C6', FINE, true); }
      else if (w < 14) { for (let i = 0; i < 5; i++) { const q = [p[0] - 0.3 + ((k >>> i) % 7) * 0.09, p[1] - 0.14 + ((k >>> (i + 2)) % 5) * 0.07]; poly(g, oval(q[0], q[1], 0.05, 0.028, 6), [C.mango, C.yellow, C.terra][i % 3], 0.012, true); } }
      else { poly(g, cloud(p[0], p[1], 0.42, 0.17, 7, 3 + k % 20), L.worn, 0, true); }
    }
  };
  // Paving slabs over a painted pavement (flat space): alternating tones and fine joints.
  const HERE = { base: PAVE, a: '#F8E6C4', b: '#EFD3A4', line: '#C9A777' };
  G.pave = () => (LES.IsoLand && LES.IsoLand.of('look', 'pave')) || HERE; // the paving stones of this country
  G.slabs = function (g, x, y, w, h, s) {
    if (s < 0.3) return; const P = G.pave();
    const n = Math.round(w / 8), m = Math.round(h / 8);
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = at((x >> 3) + i, (y >> 3) + j) % 7; if (k < 2) { g.fillStyle = k ? P.a : P.b; g.fillRect(x + i * 8, y + j * 8, 8, 8); } }
    g.strokeStyle = P.line; g.lineWidth = 0.35; g.beginPath(); for (let i = 0; i <= n; i++) { g.moveTo(x + i * 8, y); g.lineTo(x + i * 8, y + h); } for (let j = 0; j <= m; j++) { g.moveTo(x, y + j * 8); g.lineTo(x + w, y + j * 8); } g.stroke();
  };
  // Marks on a street (flat space): the shaded edge, manholes, cracks, puddles, a speed bump on small lanes.
  G.street = function (g, q, lane, s, KB, ends) {
    const len = q.h ? q.w : q.h2, w = (q.rw || 2) * T, R = (a, c, l, d, col) => { g.fillStyle = col; q.h ? g.fillRect(q.x + a, q.y + c, l, d) : g.fillRect(q.x + c, q.y + a, d, l); };
    R(0, -KB, len, 3.6, lane ? 'rgba(84,54,107,.13)' : 'rgba(84,54,107,.24)');
    if (s < 0.45) return;
    for (let a = 26; a < len - 20; a += 58) {
      const k = hash(Math.round(q.x + q.y * 3 + a)), u = a + k % 24, c = 6 + (k >>> 6) % Math.max(1, w - 12), P = (du, dc) => (q.h ? [q.x + u + du, q.y + c + dc] : [q.x + c + dc, q.y + u + du]), here = P(0, 0);
      if (ends && ends.some(e => e.R && Math.hypot(here[0] / T - e.cx, here[1] / T - e.cy) < e.R)) continue; // (nothing under the green island of a turning circle)
      if (k % 3 === 0) { const p = P(0, 0); g.beginPath(); g.arc(p[0], p[1], 3.6, 0, TAU); g.fillStyle = '#7D838B'; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.6; g.stroke(); g.beginPath(); g.arc(p[0], p[1], 2, 0, TAU); g.lineWidth = 0.4; g.stroke(); }
      else if (k % 3 === 1) { g.beginPath(); for (const v of [[0, 0], [4, 2], [7, 0.5], [11, 3]]) g.lineTo(...P(v[0], v[1])); g.moveTo(...P(4, 2)); g.lineTo(...P(5, 5)); g.strokeStyle = 'rgba(59,42,29,.5)'; g.lineWidth = 0.6; g.stroke(); }
      else if (lane) { const p = P(0, 0); g.beginPath(); g.ellipse(p[0], p[1], 7, 4.5, 0.4, 0, TAU); g.fillStyle = '#8FC4D6'; g.fill(); g.strokeStyle = 'rgba(59,42,29,.6)'; g.lineWidth = 0.5; g.stroke(); g.beginPath(); g.ellipse(p[0] - 1.5, p[1] - 1, 3, 1.4, 0.4, 0, TAU); g.fillStyle = 'rgba(255,255,255,.5)'; g.fill(); }
    }
    if (lane && len > 220) { const a = len / 2 - 4; R(a, -KB, 8, w + 2 * KB, '#5B6068'); for (let c = -KB + 1; c < w + KB - 3; c += 9) R(a, c, 8, 4.5, C.yellow); }
  };
  // At traffic lights: stop lines, arrows on the main road, a yellow box, a small island in the middle of the main road.
  G.lights = function (g, n, KB, left) {
    const w = n.w || 32, h = n.h || 32, x = n.x, y = n.y, bar = (a, b, c, d) => { g.fillStyle = C.ivory; g.fillRect(a, b, c, d); };
    const X = x + w + KB, Y = y + h + KB, x0 = x - KB, y0 = y - KB, mx = x + w / 2, my = y + h / 2, L = left ? 1 : 0; // the stop line is on the side traffic comes from
    if (n.W) bar(x0 - 19, L ? y0 + 1 : my + 1, 2.5, h / 2 + KB - 2); if (n.E) bar(X + 16.5, L ? my + 1 : y0 + 1, 2.5, h / 2 + KB - 2);
    if (n.N) bar(L ? mx + 1 : x0 + 1, y0 - 19, w / 2 + KB - 2, 2.5); if (n.S) bar(L ? x0 + 1 : mx + 1, Y + 16.5, w / 2 + KB - 2, 2.5);
    if (h >= 48 && w >= 32) { g.save(); g.beginPath(); g.rect(x + 2, y + 2, w - 4, h - 4); g.clip(); g.strokeStyle = C.yellow; g.lineWidth = 1.4; g.strokeRect(x + 2.7, y + 2.7, w - 5.4, h - 5.4); g.beginPath(); for (let k = -h; k < w; k += 12) { g.moveTo(x + k, y); g.lineTo(x + k + h, y + h); g.moveTo(x + k, y + h); g.lineTo(x + k + h, y); } g.lineWidth = 1; g.stroke(); g.restore(); }
    if (h >= 64) for (const [on, X1, d] of [[n.W, x0 - 34, 1], [n.E, X + 34, -1]]) if (on) {
      for (const f of [0.25, 0.75]) { const c = y + h * (d > 0 === !!L ? f / 2 : 0.5 + f / 2), a = X1 - d * 6; g.beginPath(); g.moveTo(a - d * 9, c - 1); g.lineTo(a, c - 1); g.lineTo(a, c - 4); g.lineTo(a + d * 7, c); g.lineTo(a, c + 4); g.lineTo(a, c + 1); g.lineTo(a - d * 9, c + 1); g.closePath(); g.fillStyle = C.ivory; g.fill(); }
      const ix = d > 0 ? x0 - 17 : X + 3; g.beginPath(); g.roundRect(ix, my - 4, 14, 8, 4); g.fillStyle = C.ivory; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.8; g.stroke(); g.beginPath(); g.roundRect(ix + 2, my - 2, 10, 4, 2); g.fillStyle = C.leaf; g.fill();
    }
  };
  // Beyond the last street the town used to end like a cut slab. Here lie fields, hedges and small woods, thinner with the distance.
  const FIELD = { green: ['#B4DD78', '#CBE394', '#7DBB55', '#E3DC8C', '#A3CC5E'], autumn: ['#CBCB74', '#D9CC82', '#B6B85C', '#E0C27A', '#C2B062'], winter: ['#B5C28C', '#C2CB9E', '#A3B07A', '#CFC9A0', '#B0B888'] };
  G.country = function (g, town, W, H, L, see, view, s) {
    if (!town.real || !town.real.designed) return; // (older towns end in their own coast and hills)
    const C0 = 20 * T, out = 120 * T, cols = L.snow ? ['#F3F7F9', '#E2EAEE', '#EDF2F4', '#DCE6EA', '#F7FAFB'] : FIELD[L.season] || FIELD.green, crown = L.snow ? '#B9CBC4' : L.season === 'autumn' ? '#C98B3F' : L.season === 'winter' ? '#8E9C68' : '#5FA848';
    const river = G.wet(town).polys, dry = (x, y, m) => !river.some(q => { let a = Infinity, b = -Infinity; for (let i = 0; i < q.length; i++) { const p = q[i], n = q[(i + 1) % q.length]; if ((p[1] <= y) !== (n[1] <= y)) { const v = p[0] + (y - p[1]) / (n[1] - p[1]) * (n[0] - p[0]); a = Math.min(a, v); b = Math.max(b, v); } } return x > a - m && x < b + m; });
    const rails = town.buildings.filter(b => b.kind === 'rail' || b.rail), roads = town.real.segs, open = (x, y, m) => { // not on the river, the railway or a road that leaves the town
      if (x > -m && x < W + m && y > -m && y < H + m) return false;
      if (rails.some(b => x < b.x * T && y > b.y * T - m && y < (b.y + b.h) * T + m)) return false;
      return dry(x, y, m + 8);
    };
    const x0 = Math.max(-out, view.x0), y0 = Math.max(-out, view.y0), x1 = Math.min(W + out, view.x1), y1 = Math.min(H + out, view.y1);
    for (let j = Math.floor(y0 / C0) - 1; j <= y1 / C0; j++) for (let i = Math.floor(x0 / C0) - 1; i <= x1 / C0; i++) {
      const X = i * C0, Y = j * C0, away = Math.max(-X - C0, X - W, -Y - C0, Y - H, 0) / out, k = at(i * 3 + 1, j * 3 + 2); if (away > 1 || !see(X, Y, C0, C0, 40)) continue;
      const fade = Math.max(0, 1 - away * away), half = (k >>> 5) % 2, parts = (k >>> 7) % 3 ? [[X, Y, half ? C0 / 2 : C0, half ? C0 : C0 / 2], [half ? X + C0 / 2 : X, half ? Y : Y + C0 / 2, half ? C0 / 2 : C0, half ? C0 : C0 / 2]] : [[X, Y, C0, C0]];
      parts.forEach(([a, b, w, h], n) => {
        const f = 9, z = hash(k + n * 77), clear = [[a, b], [a + w, b], [a, b + h], [a + w, b + h], [a + w / 2, b + h / 2]].every(p => open(p[0], p[1], T)); if (!clear || z % 5 === 0) return;
        g.globalAlpha = fade; g.beginPath(); g.roundRect(a + f, b + f, w - 2 * f, h - 2 * f, 7); g.fillStyle = cols[(z >>> 4) % 5]; g.fill(); g.strokeStyle = 'rgba(59,42,29,.28)'; g.lineWidth = 1.2; g.stroke();
        if (!L.snow && z % 3) { g.strokeStyle = 'rgba(59,42,29,.13)'; g.lineWidth = 2.4; g.beginPath(); if (z % 2) for (let q = f + 12; q < w - f; q += 14) { g.moveTo(a + q, b + f + 5); g.lineTo(a + q, b + h - f - 5); } else for (let q = f + 12; q < h - f; q += 14) { g.moveTo(a + f + 5, b + q); g.lineTo(a + w - f - 5, b + q); } g.stroke(); }
        g.globalAlpha = 1;
      });
      // Trees: along the field's edge, or a small wood. Round crowns, drawn upright on the tilted ground.
      const wood = k % 5 === 1, n = Math.round((wood ? 22 : 9) * (0.35 + 0.65 * fade)), list = [];
      for (let q = 0; q < n; q++) { const z = hash(k + q * 131 + 7), u = wood ? 30 + z % (C0 - 60) : z % C0, v = wood ? 30 + (z >>> 10) % (C0 - 60) : (z >>> 10) % 10 - 5, x = wood || q % 2 ? X + u : X + v, y = wood || q % 2 ? Y + (wood ? v : v) : Y + u; if (open(x, y, 1.6 * T)) list.push([x, y, 1.1 + (z >>> 20) % 40 / 50]); }
      const R = town._view || 0;
      for (const [x, y, r] of list.sort((a, b) => a[0] + a[1] - b[0] - b[1])) {
        g.save(); g.translate(x, y); g.fillStyle = 'rgba(74,47,107,.18)'; g.beginPath(); g.ellipse(3, 3, 11 * r, 11 * r, 0, 0, TAU); g.fill();
        g.rotate(-R * Math.PI / 2); g.transform(0.5, -0.5, 1, 1, 0, 0); // (upright: the canvas is tilted 2:1 here)
        g.strokeStyle = INK; g.lineWidth = 0.9; g.fillStyle = '#A9714B'; g.fillRect(-1.6 * r, -12 * r, 3.2 * r, 12 * r); g.fillStyle = crown; g.beginPath(); g.arc(-5 * r, -14 * r, 7 * r, 0, TAU); g.arc(5 * r, -14 * r, 7 * r, 0, TAU); g.arc(0, -21 * r, 8 * r, 0, TAU); g.stroke(); g.fill(); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.arc(-3 * r, -23 * r, 3.4 * r, 0, TAU); g.fill(); g.restore();
      }
    }
  };
  // Grass that hangs over the bank, stones and reeds, so the river does not run in a straight sandy frame.
  G.banks = function (g, q, L, view) {
    let area = 0; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; area += a[0] * b[1] - b[0] * a[1]; }
    const o = area > 0 ? 1 : -1;
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i + 1) % q.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!len || (a[1] < 0 && b[1] < 0 && a[1] === b[1])) continue;
      const ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len, nx = uy * o, ny = -ux * o;
      for (let d = 6 + hash(i * 31) % 12; d < len; d += 17) {
        const x = a[0] + ux * d, y = a[1] + uy * d; if (x < view.x0 - 30 || x > view.x1 + 30 || y < view.y0 - 30 || y > view.y1 + 30) continue;
        const k = hash(Math.round(x * 3 + y * 7)), out = 7.5 + (k >>> 3) % 4, r = 4.5 + (k >>> 7) % 5;
        if (k % 5 < 3) { g.beginPath(); g.ellipse(x + nx * out, y + ny * out, r * 1.5, r, Math.atan2(uy, ux), 0, TAU); g.fillStyle = L.patch[k % 2] || L.grass; g.fill(); }
        else if (k % 5 === 3) { for (const [e, c] of [[0, '#B8AFA4'], [4.6, '#CFC7BB']]) { g.beginPath(); g.ellipse(x + nx * 2 + ux * e, y + ny * 2 + uy * e, 3.2, 2.4, 0, 0, TAU); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.6; g.stroke(); } }
        else if (!L.snow) { g.strokeStyle = '#4F8F45'; g.lineWidth = 1.3; g.beginPath(); for (let e = -4; e <= 4; e += 2) { g.moveTo(x + ux * e, y + uy * e); g.lineTo(x + ux * e - 5, y + uy * e - 5); } g.stroke(); }
      }
    }
  };
  G.water = function (g, town, W, H, view, L) {
    const { polys, wood } = G.wet(town); g.lineJoin = 'round';
    if (wood) { g.fillStyle = '#5FA848'; trace(g, wood); g.fill(); }
    for (const q of polys) {
      trace(g, q); g.strokeStyle = INK; g.lineWidth = 15.4; g.stroke(); g.strokeStyle = '#D8B97E'; g.lineWidth = 14; g.stroke(); g.strokeStyle = '#EBD9A8'; g.lineWidth = 8; g.stroke(); g.fillStyle = '#6EC3DB'; g.fill();
      g.save(); g.clip(); trace(g, q); g.strokeStyle = '#4FA6C4'; g.lineWidth = 9; g.stroke(); g.save(); g.translate(5, 3); trace(g, q); g.strokeStyle = '#A9E0EA'; g.lineWidth = 4; g.stroke(); g.restore();
      g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1.1; g.lineCap = 'round'; g.beginPath(); // small ripples
      for (let y = Math.floor(view.y0 / 34); y <= view.y1 / 34; y++) for (let x = Math.floor(view.x0 / 34); x <= view.x1 / 34; x++) { const k = at(x, y); if (k % 3) continue; const a = x * 34 + (k >>> 4) % 26, b = y * 34 + (k >>> 9) % 26; g.moveTo(a, b); g.quadraticCurveTo(a + 4, b - 6, a + 8, b - 8); g.moveTo(a + 5, b + 3); g.quadraticCurveTo(a + 8, b - 1, a + 11, b - 3); }
      g.stroke(); g.restore();
      if (L) G.banks(g, q, L, view);
    }
  };
  G.lake = function (g, X, Y, W, H) { const e = (rx, ry, c, lw, st) => { g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, r = 1 + Math.sin(a * 3 + X) * 0.04; g.lineTo(X + W / 2 + Math.cos(a) * rx * r, Y + H / 2 + Math.sin(a) * ry * r); } g.closePath(); if (st) { g.strokeStyle = st; g.lineWidth = lw; g.stroke(); } if (c) { g.fillStyle = c; g.fill(); } }; e(W * 0.45, H * 0.43, null, 13, INK); e(W * 0.45, H * 0.43, '#6EC3DB', 11.4, '#EBD9A8'); e(W * 0.43, H * 0.41, null, 3, '#4FA6C4'); e(W * 0.26, H * 0.2, 'rgba(255,255,255,.25)'); };
})(globalThis.LES = globalThis.LES || {});
