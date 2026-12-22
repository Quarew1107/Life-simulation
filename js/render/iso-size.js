// The 2.5D view draws buildings a little bigger than their plot (owner, Dec 2026): about 10% for homes, shops and offices,
// about 25% for the special ones (prison, bank, bursa, schools, hospitals, places of worship...). Only the picture grows.
// The plot, the door, the people inside and every number of the simulation stay as they are.
//
//   LES.IsoSize.plan(town, grid, paths)  ->  Map: building id -> { s, ox, oy }     (a map position x is drawn at ox + x * s)
//
// A building only grows into free ground: never onto a street, a pavement, the water, a neighbour or somebody's path.
// Where there is less room it grows less. Houses and shops that touch grow together as one row, so no gap or overlap appears.
(function (LES) {
  'use strict';
  const T = 16, SZ = LES.IsoSize = {};
  SZ.NORMAL = 1.1; SZ.SPECIAL_BY = 1.25;
  SZ.SPECIAL = new Set(['prison', 'jail', 'police', 'court', 'rehab', 'bank', 'bursa', 'school', 'privschool', 'university', 'kolej', 'library', 'hall', 'hospital', 'privhosp', 'welfare', 'townhall',
    'masjid', 'tokong', 'kuil', 'gereja', 'station', 'depot', 'mall', 'cinema', 'hq', 'researchcentre', 'arena', 'aquatic', 'artscentre']);
  // Open ground keeps its size: people, tables, goals and trees stand on it at their real places.
  const FIXED = new Set(['padang', 'park', 'golf', 'gym', 'futsal', 'tennis', 'bballcourt', 'padi', 'lake', 'forest', 'hill', 'rail', 'lot', 'builtlot', 'construction', 'memorial']);
  const SHARE = [0.5, 0.35, 0.65, 0.2, 0.8, 0, 1], TRIES = []; // how much of the growth goes to the left (or back); the middle first
  for (const a of SHARE) for (const b of SHARE) TRIES.push([a, b]);
  TRIES.sort((p, q) => Math.abs(p[0] - 0.5) + Math.abs(p[1] - 0.45) - Math.abs(q[0] - 0.5) - Math.abs(q[1] - 0.45));
  const apart = (a, b) => Math.max(b[0] - a[2], a[0] - b[2], b[1] - a[3], a[1] - b[3]); // free ground between two boxes (less than 0: they overlap)

  // The part of a plot that grows. Food stalls keep their open front with the tables where people sit.
  const front = b => (b.kind === 'mamak' || b.kind === 'hawker' ? 2 : 0);
  SZ.solid = b => (b.side === 'e' ? [b.x, b.y, b.x + b.w - front(b), b.y + b.h] : [b.x, b.y, b.x + b.w, b.y + b.h - front(b)]);

  SZ.plan = function (town, grid, paths) {
    const { W, H } = town, out = new Map(), rows = [], fixed = [];
    const add = (b, box) => { const q = { ids: [b.id], kind: b.kind, side: b.side, box, special: SZ.SPECIAL.has(b.kind) }; rows.push(q); return q; };
    town.buildings.forEach((b, i) => {
      if (b.kind === 'builtlot' || b.kind === 'rail' || b.rail) return;
      if (FIXED.has(b.kind)) { fixed.push({ box: [b.x, b.y, b.x + b.w, b.y + b.h], id: b.id }); return; }
      const box = SZ.solid(b); add(b, box);
      if (front(b)) fixed.push({ box: b.side === 'e' ? [box[2], b.y, b.x + b.w, b.y + b.h] : [b.x, box[3], b.x + b.w, b.y + b.h], id: b.id });
      void i;
    });
    // Rows: ordinary buildings of the same kind that touch along a whole side.
    for (let again = true; again;) {
      again = false;
      for (let i = 0; i < rows.length && !again; i++) for (let j = i + 1; j < rows.length; j++) {
        const a = rows[i], c = rows[j]; if (a.special || c.special || a.kind !== c.kind || a.side !== c.side) continue;
        const A = a.box, B = c.box, beside = A[1] === B[1] && A[3] === B[3] && (A[2] === B[0] || B[2] === A[0]), below = A[0] === B[0] && A[2] === B[2] && (A[3] === B[1] || B[3] === A[1]);
        if (!beside && !below) continue;
        a.box = [Math.min(A[0], B[0]), Math.min(A[1], B[1]), Math.max(A[2], B[2]), Math.max(A[3], B[3])]; a.ids.push(...c.ids); rows.splice(j, 1); again = true; break;
      }
    }
    const way = []; // people's paths, as thin boxes, each with the building it belongs to
    let n = 0; for (const b of town.buildings) if (!b.decor && !b.scenery) { const p = paths[n++]; for (let i = 1; i < p.length; i++) way.push({ id: b.id, box: [Math.min(p[i].x, p[i - 1].x) / T - 0.35, Math.min(p[i].y, p[i - 1].y) / T - 0.35, Math.max(p[i].x, p[i - 1].x) / T + 0.35, Math.max(p[i].y, p[i - 1].y) / T + 0.35] }); }
    rows.sort((a, b) => b.special - a.special || (b.box[2] - b.box[0]) * (b.box[3] - b.box[1]) - (a.box[2] - a.box[0]) * (a.box[3] - a.box[1]) || a.ids[0] - b.ids[0]);
    for (const q of rows) {
      const [x0, y0, x1, y1] = q.box, w = x1 - x0, h = y1 - y0, goal = q.special ? SZ.SPECIAL_BY : SZ.NORMAL, mine = new Set(q.ids), R = Math.max(w, h) * (goal - 1) + 0.5, reach = [x0 - R, y0 - R, x1 + R, y1 + R], stop = [];
      const block = (box, gap) => { if (apart(reach, box) < 0) stop.push([box, Math.min(gap, Math.max(0, apart(q.box, box)) + (apart(q.box, box) < 0 ? -9 : 0))]); }; // (what already touched it may go on touching)
      for (let y = Math.max(0, Math.floor(y0 - R)); y < Math.min(H, Math.ceil(y1 + R)); y++) for (let x = Math.max(0, Math.floor(x0 - R)), from = -1, e = Math.min(W, Math.ceil(x1 + R)); x <= e; x++) { const v = x < e ? grid[y * W + x] : 0, hard = v === 1 || v === 2 || v === 4; if (hard && from < 0) from = x; if (!hard && from >= 0) { block([from, y, x, y + 1], 0.12); from = -1; } }
      for (const o of rows) if (o !== q) block(o.now || o.box, 0.3);
      for (const o of fixed) if (!mine.has(o.id) || apart(q.box, o.box) >= 0) block(o.box, 0.2);
      for (const o of way) if (!mine.has(o.id)) block(o.box, 0.05);
      let hit = null;
      for (let s = goal; s > 1.004 && !hit; s -= 0.01) for (const [lx, ly] of TRIES) { const gx = w * (s - 1), gy = h * (s - 1), box = [x0 - gx * lx, y0 - gy * ly, x1 + gx * (1 - lx), y1 + gy * (1 - ly)]; if (box[0] < 0 || box[1] < 0 || box[2] > W || box[3] > H) continue; if (stop.every(([o, gap]) => apart(box, o) >= gap - 1e-6)) { hit = { s, box }; break; } }
      if (!hit) continue;
      q.now = hit.box;
      for (const id of q.ids) out.set(id, { s: hit.s, ox: hit.box[0] - x0 * hit.s, oy: hit.box[1] - y0 * hit.s });
    }
    return out;
  };
  // A box of a building as it is drawn (raw = the box on its plot, s = how much bigger it is).
  SZ.big = (a, f) => { if (!f) return a; const x = v => f.ox + v * f.s, y = v => f.oy + v * f.s, r = Object.assign({}, a, { x0: x(a.x0), y0: y(a.y0), x1: x(a.x1), y1: y(a.y1), h: a.h * f.s, s: f.s, raw: a }); if (a.body) r.body = [x(a.body[0]), y(a.body[1]), x(a.body[2]), y(a.body[3]), a.body[4] * f.s, a.body[5] * f.s]; return r; };
})(globalThis.LES = globalThis.LES || {});
