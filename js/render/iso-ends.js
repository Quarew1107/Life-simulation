// Where a street stops (2.5D view; owner, Dec 2026: a proper end for every dead end). Only drawing: the streets of the
// simulation, the routes and the doors are not touched, so every kind of town gets this, old saves too.
//   circle   a round turning place with a kerb and a small green island, where there is free ground for it
//   stop     a closed kerb with a red and white board and a hedge, where a house, the river or a field is in the way
// Both have a "no through road" sign at the way in. A road that runs off the map is not a dead end: it goes on.
//   LES.IsoEnds.of(town, grid)  -> the ends, and marks their ground on the grid as pavement so no yard or tree takes it
(function (LES) {
  'use strict';
  const T = 16, INK = '#3B2A1D', K = globalThis.IsoKit, E = LES.IsoEnds = {};
  E.of = function (town, grid) {
    const { W, H } = town, S = town.real && town.real.segs, out = [], at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? -1 : grid[y * W + x]), road = (x, y) => at(x, y) === 1;
    const rails = town.buildings.filter(b => b.kind === 'rail'), edge = (x, y) => { const cx = Math.max(0, Math.min(W - 1, x)), cy = Math.max(0, Math.min(H - 1, y)), v = grid[cy * W + cx]; if (cx === x && cy === y) return v; return rails.some(b => y >= b.y - 1 && y <= b.y + b.h && x < b.x) ? 3 : v === 4 || v === 1 ? v : -1; }; // (just outside the map: the river, the rails and the main road run on there)
    for (const q of LES.roadPieces(town).pieces) {
      const h = !!q.h, rw = q.rw || 2, lane = !!(S && S[h ? q.j : q.c] && S[h ? q.j : q.c].lane), a = Math.round((h ? q.x : q.y) / T), len = Math.round((h ? q.w : q.h2) / T), side = Math.round((h ? q.y : q.x) / T);
      const tile = (u, v) => (h ? [u, side + v] : [side + v, u]), all = (u, f) => { for (let v = 0; v < rw; v++) if (!f(...tile(u, v))) return false; return true; };
      for (const dir of [-1, 1]) {
        let u = dir < 0 ? a : a + len - 1; const lim = h ? W : H; let n = 0;
        while (all(u + dir, road) && n++ < 8) u += dir; // over the crossing it meets, if any
        if (n > 7) continue;
        const end = dir < 0 ? u : u + 1; if ((end <= 0 || end >= lim) && E.main(town, q)) continue; // the main road runs on, off the map
        let turn = false; for (let k = 0; k < rw + 1 && !turn; k++) { const w = u - dir * k; if (road(...tile(w, -1)) || road(...tile(w, rw))) turn = true; } // a corner or a crossing
        if (turn) continue;
        out.push({ h, dir, end, side, rw, lane });
      }
    }
    const mid = q => q.side + q.rw / 2, xy = (q, along, off = 0) => (q.h ? [along, mid(q) + off] : [mid(q) + off, along]);
    for (const q of out) {
      // The biggest circle that fits, as near to the end of the street as can be.
      const free = (cx, cy, r) => { for (let y = Math.floor(cy - r); y <= Math.floor(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.floor(cx + r); x++) { const dx = Math.max(x - cx, 0, cx - x - 1), dy = Math.max(y - cy, 0, cy - y - 1); if (dx * dx + dy * dy >= r * r) continue; const v = edge(x, y); if (v === 3 || v === 4 || v === 5) return false; if (v === 1) { const w = q.h ? y : x; if (w < q.side || w >= q.side + q.rw) return false; } } return true; };
      find: for (const R of q.lane ? [1.75, 1.5] : q.rw > 2 ? [3, 2.6] : [2.35, 2.05, 1.8]) for (const t of [-1.2, -0.8, -0.4, 0, 0.5, 1, 1.5, 2, 2.6, 3.2]) {
        const along = q.end + q.dir * t, [cx, cy] = xy(q, along); if (!free(cx, cy, R + 0.72)) continue;
        if (t > 0) { let ok = true; for (let k = 0; k < Math.ceil(t) && ok; k++) for (let v = 0; v < q.rw && ok; v++) { const p = q.h ? [q.dir > 0 ? q.end + k : q.end - 1 - k, q.side + v] : [q.side + v, q.dir > 0 ? q.end + k : q.end - 1 - k], g = at(...p); if (g === 1 || g === 3 || g === 4) ok = false; } if (!ok) continue; }
        q.R = R; q.cx = cx; q.cy = cy; break find;
      }
      const mark = (x0, y0, x1, y1, r) => { for (let y = Math.max(0, Math.floor(y0)); y < Math.min(H, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x < Math.min(W, Math.ceil(x1)); x++) { if (r) { const dx = Math.max(x - q.cx, 0, q.cx - x - 1), dy = Math.max(y - q.cy, 0, q.cy - y - 1); if (dx * dx + dy * dy >= r * r) continue; } const i = y * W + x; if (!grid[i] || grid[i] === 5) grid[i] = 2; } };
      if (q.R) { mark(q.cx - q.R - 1, q.cy - q.R - 1, q.cx + q.R + 1, q.cy + q.R + 1, q.R + 0.72); q.island = !q.lane && q.R > 2 && !town.buildings.some(b => !b.decor && b.door && Math.hypot(b.door.x / T - q.cx, (b.roadY !== undefined && b.side !== 'e' ? b.roadY : b.door.y) / T - q.cy) < 1.4); }
      else { const e0 = q.dir < 0 ? q.end - 1 : q.end, b = q.h ? [e0, q.side - 1, e0 + 1, q.side + q.rw + 1] : [q.side - 1, e0, q.side + q.rw + 1, e0 + 1]; mark(...b); }
    }
    return out;
  };
  // The road that leaves the town: the trunk road, or (in the older kinds of town) the street of the gateway.
  E.main = (town, q) => !!q.h && (q.kind === 'trunk' || (!town.real && !!town.gateway && town.gateway.y >= q.y && town.gateway.y <= q.y + (q.rw || 2) * T));
  // Painted with the streets, one coat at a time (m = how far this coat reaches beyond the road, in map pixels).
  E.coat = function (g, q, m, col, see) {
    const a = q.end * T, s = q.side * T, w = q.rw * T; g.fillStyle = col;
    if (q.R) {
      const r = q.R * T + Math.min(m, 0.66 * T), cx = q.cx * T, cy = q.cy * T; if (!see(cx - r, cy - r, 2 * r, 2 * r)) return;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      const c = q.h ? cx : cy, lo = Math.min(a, c), hi = Math.max(a, c); if ((c - a) * q.dir > 0) q.h ? g.fillRect(lo, s - m, hi - lo, w + 2 * m) : g.fillRect(s - m, lo, w + 2 * m, hi - lo); // the last bit of street up to the circle
    } else { const k = Math.min(m, 0.75 * T), x0 = q.dir < 0 ? a - k : a, l = k; q.h ? see(x0, s - m, l, w + 2 * m) && g.fillRect(x0, s - m, l, w + 2 * m) : see(s - m, x0, w + 2 * m, l) && g.fillRect(s - m, x0, w + 2 * m, l); }
  };
  E.top = function (g, q, see) { // the island, and the arrow that sends cars round it
    if (!q.R || !q.island || !see((q.cx - 1) * T, (q.cy - 1) * T, 2 * T, 2 * T)) return; const r = (q.R - 1.55) * T;
    g.beginPath(); g.arc(q.cx * T, q.cy * T, r + 1.6, 0, Math.PI * 2); g.fillStyle = '#FFF3DC'; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.8; g.stroke(); g.beginPath(); g.arc(q.cx * T, q.cy * T, r, 0, Math.PI * 2); g.fillStyle = '#7ED05A'; g.fill();
  };
  // ---- what stands there: { x, y, x0, y0, x1, y1, h, key, box, draw } ----
  const board = (len, axis) => ({ key: `end|board|${len}|${axis}`, box: [-len - 0.7, -1.5, len + 0.7, len / 2 + 0.8], draw(g, e) {
    const G = K.frame(g, e, axis === 'x' ? 'L' : 'R'), C = K.C; // the board runs along the plan's x
    G.box(-0.1, -0.52, 0, len + 0.1, -0.14, 0.62, C.leaf, K.IN); for (let i = 0; i < len * 3; i++) { const p = G.p((i + 0.5) / 3, -0.33, 0.62 + (i % 2) * 0.05); K.line(g, [[p[0] - 0.08, p[1]], [p[0], p[1] - 0.05], [p[0] + 0.08, p[1]]], K.FINE, C.forest); }
    for (const x of [0.2, len - 0.2]) G.box(x - 0.05, -0.05, 0, x + 0.05, 0.05, 0.82, C.steel, K.FINE);
    const F = G.wall('front', 0, len, 0.07, 0.3); F.rect(0, 0, len, 0.46, C.ivory, K.IN); const n = Math.round(len / 0.36), a = len / n; for (let i = 0; i < n; i += 2) F.shape([[i * a, 0, 1], [i * a + a, 0, 1], [i * a + a, 0.46, 1], [i * a, 0.46, 1]], C.tomato, K.FINE);
  } });
  const sign = { key: 'end|sign', box: [-0.7, -2.7, 0.7, 0.5], draw(g, e) { // white T on blue, its top red: no through road
    const G = K.frame(g, e, 'L'), C = K.C; G.box(-0.045, -0.045, 0, 0.045, 0.045, 1.5, C.steel, K.FINE); const F = G.wall('front', -0.4, 0.4, 0.05, 1.42); F.rect(0, 0, 0.8, 0.86, '#2F78BE', K.IN); F.rect(0.32, 0.1, 0.16, 0.46, '#FFFFFF', 0, true); F.rect(0.14, 0.52, 0.52, 0.2, '#D8432F', 0.03, true);
  } };
  E.board = board;
  E.things = function (town, ends, grid) {
    const out = [], W = town.W, plant = [];
    for (const q of ends) {
      if (!q.R) { const len = q.rw + 0.3, off = q.side - 0.15, l = q.end + q.dir * 0.28; out.push(q.h ? Object.assign({ x: l, y: off, x0: l - 0.1, y0: off, x1: l + 0.1, y1: off + len, h: 0.9 }, board(len, 'y'), { run: ['closed', 'y', len] }) : Object.assign({ x: off, y: l, x0: off, y0: l - 0.1, x1: off + len, y1: l + 0.1, h: 0.9 }, board(len, 'x'), { run: ['closed', 'x', len] })); }
      else if (q.island) plant.push([q.cx, q.cy]);
      const back = q.end - q.dir * (q.R ? q.R * 2 + 2.2 : 3.2), o = -0.62, x = q.h ? back : q.side + o, y = q.h ? q.side + o : back, i = Math.floor(y) * W + Math.floor(x); // on the pavement that faces the camera less
      if (!q.lane && grid[i] === 2) out.push({ x, y, x0: x - 0.3, y0: y - 0.08, x1: x + 0.3, y1: y + 0.08, h: 2.3, key: sign.key, box: sign.box, draw: sign.draw, sign: true, h0: q.h });
    }
    return { out, plant };
  };
})(globalThis.LES = globalThis.LES || {});
