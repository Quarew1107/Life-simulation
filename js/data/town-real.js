// "Real town" street layout (Dec 2026, docs/TOWN_LAYOUT_PLAN.md, approved by the owner as recommended).
// A third street layout beside 'grid' (Classic) and 'varied'. Those two keep their own code untouched (and so their
// stored fingerprints); everything here runs only for cfg.layout === 'real'.
//
// How the town is laid out (prototype: the design canvas board "Real town layout"):
// - The land is cut into north-south STRIPS of two to four plots. Inside a strip, east-west streets run at the strip's
//   own spacing, so streets do not line up from one strip to the next: where strips meet, a north-south road joins
//   them, and the streets meet it at staggered T-junctions (the "jogs" of a real town).
// - A trunk road (4 tiles wide) comes in from the station on the west edge and jogs across the town; the north-south
//   road nearest the centre is the main street (3 tiles wide), lined with shops. Some streets stop short of the next
//   road: cul-de-sacs.
// - A river may wind through: plots on it go; the trunk road and one or two other streets cross it on bridges, the
//   rest stop at the banks. The sea may cut off the east or south. Hills sit in a far corner.
// - Plots are the game's usual 14x11 district blocks (with spare ground around them), so every district filler,
//   building picture, room and the town's growth work as before. Which district goes where follows the same rules
//   as the other layouts (the centre, the rich corner, kampung far from it, industry at the edge...).
// Pure data and its helpers (routes, junctions, bus lines, road pieces), so the headless simulation can use it.
(function (LES) {
  'use strict';
  const BW = 14, BH = 11, T = 16;
  const RL = LES.RealTown = {};

  // ---------------- The plan ----------------
  // roads = 2 (new games since Dec 2026): the streets of neighbouring strips line up, so no two crossings are close together.
  // Without it the old rule stays, so saved games and the stored check values keep their streets.
  RL.plan = function (size, seed, type, roads) {
    const S = LES.MAP_SIZES[size], n = S.cols * S.rows, ex = LES.SCENERY_EXTRA[size] || [0, 0];
    const nScenery = (S.cols + ex[0]) * (S.rows + ex[1]) - n, need = n + nScenery;
    const R = new LES.RNG(`${seed}|real|${size}`);
    let P = null;
    for (let attempt = 0; attempt < 8 && !P; attempt++) P = layout(R, S, need, attempt, roads === 2);
    if (!P) throw new Error('Real town: could not fit the town on the map');
    assignDistricts(P, R, n, nScenery, type);
    return P;
  };

  function layout(R, S, need, attempt, lined) {
    const nr = S.rows + 1 + Math.floor(attempt / 2); // street rows (some will be lost to the river, the sea and the edge)
    const strips = [];
    let x = 3, cap = 0;
    while (cap < need * 1.22 + attempt * 6 || strips.length < 3) { // strips until there is room for the town and some open land
      const k = R.int(2, 4), cols = [];
      let cx = x;
      for (let i = 0; i < k; i++) {
        const pad = R.pick([0, 0, 1, 2, 3]);
        cols.push({ x: cx, w: BW + pad });
        cx += BW + pad;
        if (i < k - 1 && R.next() < 0.3) { cols[cols.length - 1].lane = true; cx += 2; } // a side road between two plots
      }
      strips.push({ x0: x, x1: cx, cols, dy: R.int(0, 6) });
      x = cx + 2; // the road between this strip and the next
      cap += k * nr;
    }
    const mainIdx = Math.max(0, Math.floor(strips.length * 0.42) - 1); // the road after this strip is the main street
    // Widths of the roads between strips (the main street is 3 wide); recompute x positions.
    x = 3;
    for (let s = 0; s < strips.length; s++) {
      const st = strips[s], shift = x - st.x0;
      st.x0 += shift; st.x1 += shift; for (const c of st.cols) c.x += shift;
      st.bw = s === mainIdx ? 3 : 2; // width of the road on this strip's east side
      x = st.x1 + st.bw;
    }
    const W0 = x + 2;
    // Rows inside each strip, with the trunk road picked near the station's row and widened to 4.
    const top = 3; let heights = null;
    for (const st of strips) {
      st.streets = []; st.bands = [];
      const mine = []; if (lined) st.dy = strips[0].dy;
      let y = top + st.dy;
      for (let r = 0; r <= nr; r++) {
        st.streets.push({ y, rw: 2 }); y += 2;
        if (r < nr) { const ph = heights ? heights[r] : BH + R.pick([0, 0, 1, 2, 3]); mine.push(ph); st.bands.push({ y, h: ph }); y += ph; }
      }
      if (lined && !heights) heights = mine;
    }
    let ty = strips[0].streets[Math.round(nr / 2)].y;
    for (const st of strips) { // the trunk: in each strip, the street nearest the last one (so it jogs a little)
      let best = 0;
      st.streets.forEach((s, i) => { if (Math.abs(s.y - ty) < Math.abs(st.streets[best].y - ty)) best = i; });
      st.trunk = best; st.streets[best].rw = 4; ty = st.streets[best].y;
      for (let i = best + 1; i < st.streets.length; i++) st.streets[i].y += 2; // make room for the wider road
      for (let i = best; i < st.bands.length; i++) st.bands[i].y += 2;
    }
    const H0 = Math.max(...strips.map(st => st.streets[st.streets.length - 1].y + 2)) + 3;
    // Terrain: the river, the sea, hills.
    const shape = R.pick(['river', 'river', 'coastal', 'crossroads', 'hill', 'railway']);
    const hasRiver = shape === 'river' || (shape !== 'railway' && R.next() < 0.45);
    const sea = shape === 'coastal' || R.next() < 0.25 ? { side: R.next() < 0.6 ? 'e' : 's', ph: R.next() * 6 } : null;
    if (sea) sea.base = sea.side === 'e' ? W0 - R.int(4, 16) : H0 - R.int(4, 12);
    const W = W0 + (sea && sea.side === 'e' ? 18 : 0), H = H0 + (sea && sea.side === 's' ? 14 : 0);
    const shore = t => sea.base + Math.round(3 * Math.sin(t / 9 + sea.ph) + 2 * Math.sin(t / 23));
    const river = hasRiver ? { x0: Math.round(W0 * (0.48 + R.next() * 0.14)), a: 3 + R.next() * 6, f: 9 + R.next() * 8, ph: R.next() * 6, w: 5 } : null;
    const riverX = y => Math.round(river.x0 + river.a * Math.sin(y / river.f + river.ph) + 2.5 * Math.sin(y / (river.f * 2.7)));
    const hills = [];
    if (shape === 'hill' || R.next() < 0.4) hills.push({ x: Math.round(W0 * (0.72 + R.next() * 0.2)), y: R.next() < 0.5 ? R.int(4, 12) : H0 - R.int(4, 12), r: R.int(10, 16) });
    const wet = (x0, y0, w, h, margin) => { // does a rectangle touch the river or the sea (with a margin)?
      if (river) for (let y = y0; y < y0 + h; y += 1) { const rx = riverX(y); if (x0 < rx + river.w + margin && x0 + w > rx - margin) return true; }
      if (sea) { if (sea.side === 'e') { for (let y = y0; y < y0 + h; y++) if (x0 + w > shore(y) - margin) return true; } else for (let xx = x0; xx < x0 + w; xx++) if (y0 + h > shore(xx) - margin) return true; }
      return false;
    };
    // Segments (tile rectangles). h: x, y, len, rw. v: x, y, len, rw.
    const segs = [];
    const addSeg = s => { s.id = segs.length; segs.push(s); return s; };
    strips.forEach((st, si) => {
      const westRoad = si > 0 ? strips[si - 1].bw : 0;
      st.streets.forEach((s, ri) => {
        const kind = ri === st.trunk ? 'trunk' : 'street';
        let x0 = si === 0 && kind === 'trunk' ? 0 : st.x0 - westRoad, x1 = st.x1 + st.bw; // end inside the roads on either side
        if (kind !== 'trunk' && si > 0 && R.next() < 0.14) x1 = st.x1 - R.int(3, 6); // a cul-de-sac (still reached from the west)
        if (si === 0 && kind !== 'trunk') x0 = st.x0;
        s.seg = addSeg({ h: true, x: x0, y: s.y, len: x1 - x0, rw: s.rw, kind, strip: si, row: ri });
      });
      // the road on this strip's east side, and side roads between plots
      const y0 = Math.min(st.streets[0].y, si + 1 < strips.length ? strips[si + 1].streets[0].y : Infinity);
      const y1 = Math.max(st.streets[st.streets.length - 1].y + 2, si + 1 < strips.length ? strips[si + 1].streets[strips[si + 1].streets.length - 1].y + 2 : 0);
      addSeg({ h: false, x: st.x1, y: y0, len: y1 - y0, rw: st.bw, kind: si === mainIdx ? 'main' : 'street', strip: si });
      for (const c of st.cols) if (c.lane) addSeg({ h: false, x: c.x + c.w, y: st.streets[0].y, len: st.streets[st.streets.length - 1].y + 2 - st.streets[0].y, rw: 2, kind: 'street', strip: si });
    });
    // The river: streets crossing it become bridges (the trunk always, two more at most) or stop at the banks;
    // north-south roads lose the part in the water.
    let bridges = 0;
    const out = [];
    for (const s of segs) {
      if (!river && !sea) { out.push(s); continue; }
      if (s.h) {
        const cy = s.y + s.rw / 2;
        const inSea = sea && (sea.side === 's' ? s.y + s.rw > shore(s.x + s.len / 2) - 2 : false);
        if (inSea) continue;
        let x0 = s.x, x1 = s.x + s.len;
        if (sea && sea.side === 'e') x1 = Math.min(x1, shore(Math.round(cy)) - 2);
        if (x1 - x0 < 4) continue;
        if (river) {
          const rx = riverX(Math.round(cy));
          if (x0 < rx + river.w && x1 > rx) {
            if (s.kind === 'trunk' || (bridges < 2 && R.next() < 0.25)) { if (s.kind !== 'trunk') bridges++; out.push(Object.assign(s, { x: x0, len: x1 - x0, bridge: { x0: rx - 1, x1: rx + river.w + 1 } })); continue; }
            if (rx - 2 - x0 >= 6) out.push(Object.assign({}, s, { x: x0, len: rx - 2 - x0 }));
            if (x1 - (rx + river.w + 2) >= 6) out.push(Object.assign({}, s, { x: rx + river.w + 2, len: x1 - (rx + river.w + 2) }));
            continue;
          }
        }
        out.push(Object.assign(s, { x: x0, len: x1 - x0 }));
      } else {
        // a north-south road: cut where it meets the water
        let y0 = s.y, cur = null;
        const end = s.y + s.len;
        for (let y = y0; y <= end; y++) {
          const dry = y < end && !wet(s.x, y, s.rw, 1, 2);
          if (dry && !cur) cur = Object.assign({}, s, { y, len: 0 });
          if (cur && dry) cur.len++;
          if (cur && !dry) { if (cur.len >= 4) out.push(cur); cur = null; }
        }
      }
    }
    // Keep only the streets joined to the trunk road (the river can cut some off), then re-number.
    const meet = (a, b) => a.h !== b.h && (a.h ? [a, b] : [b, a]).every(Boolean) && (() => { const h = a.h ? a : b, v = a.h ? b : a; return h.x <= v.x + v.rw - 1 && h.x + h.len - 1 >= v.x && v.y <= h.y + h.rw - 1 && v.y + v.len - 1 >= h.y; })();
    const reach = new Set(out.filter(s => s.kind === 'trunk' && s.strip === 0)), queue = [...reach]; // from the station's end of the trunk road
    while (queue.length) { const a = queue.pop(); for (const b of out) if (!reach.has(b) && meet(a, b)) { reach.add(b); queue.push(b); } }
    const segsF = out.filter(s => reach.has(s));
    segsF.forEach((s, i) => { s.id = i; });
    // Plots: each band of each strip, column by column, unless it is wet or on a hill.
    const parcels = [];
    strips.forEach((st, si) => st.bands.forEach((b, bi) => st.cols.forEach((c, ci) => {
      const px = c.x, py = b.y, pw = c.w, ph = b.h;
      if (wet(px, py, pw, ph, 1)) return;
      parcels.push({ px, py, pw, ph, strip: si, band: bi, col: ci, x: px + Math.floor((pw - BW) / 2), y: py + Math.floor((ph - BH) / 2),
        hill: hills.some(h => Math.hypot(px + pw / 2 - h.x, py + ph / 2 - h.y) < h.r + 6) });
    })));
    // Each plot faces the street above or below it (one that runs all along the plot).
    const covers = (s, p) => s.h && s.x <= p.px && s.x + s.len >= p.px + p.pw;
    for (const p of parcels) {
      p.segA = -1; p.segB = -1;
      for (const s of segsF) {
        if (!covers(s, p)) continue;
        if (s.y + s.rw === p.py) p.segA = s.id; else if (s.y === p.py + p.ph) p.segB = s.id;
      }
    }
    const usable = parcels.filter(p => p.segA >= 0 || p.segB >= 0);
    if (usable.length < need) return null;
    return { W, H, strips, segs: segsF, parcels: usable, river, sea, hills, shape, mainIdx, riverX: river ? null : undefined, _riverX: riverX, _shore: sea ? shore : null, need };
  }

  // ---------------- Districts (the same rules as the other layouts, on plot positions) ----------------
  function assignDistricts(P, R, n, nScenery, type) {
    const quota = LES.districtQuota(n, true, type);
    if (nScenery > 0) { quota.k = Math.round(nScenery * 0.4); quota.m = Math.round(nScenery * 0.35); quota.f = nScenery - quota.k - quota.m; }
    const mainSeg = P.segs.find(s => s.kind === 'main');
    const trunk = P.segs.filter(s => s.kind === 'trunk');
    const cx = mainSeg ? mainSeg.x + 1 : P.W * 0.42, cy = trunk.length ? trunk[0].y + 2 : P.H / 2;
    const xs = P.parcels.map(p => p.px), ys = P.parcels.map(p => p.py);
    const hx = Math.max(cx - Math.min(...xs), Math.max(...xs) - cx, 1), hy = Math.max(cy - Math.min(...ys), Math.max(...ys) - cy, 1), span = Math.max(P.W, P.H);
    const ctr = p => ({ x: p.px + p.pw / 2, y: p.py + p.ph / 2 });
    // Keep the plots nearest the centre for the town; the rest stays open land (forest, oil palm, scrub).
    const byDist = P.parcels.slice().sort((a, b) => dc(a) - dc(b) || a.px - b.px || a.py - b.py);
    function dc(p) { const c = ctr(p); return Math.max(Math.abs(c.x - cx) / hx, Math.abs(c.y - cy) / hy); }
    // The station and the gateway square first: the west strip, on the trunk road.
    const t0 = trunk.find(s => s.strip === 0);
    const west = P.parcels.filter(p => p.strip === 0 && p.col === 0).sort((a, b) => Math.abs(a.py - (t0 ? t0.y : cy)) - Math.abs(b.py - (t0 ? t0.y : cy)));
    const keep = new Set(byDist.slice(0, P.need));
    const st = west[0], gw = west[1];
    if (st && !keep.has(st)) { keep.delete(byDist[P.need - 1]); keep.add(st); }
    if (gw && !keep.has(gw)) { const drop = [...keep].filter(p => p !== st).sort((a, b) => dc(b) - dc(a))[0]; keep.delete(drop); keep.add(gw); }
    const kept = P.parcels.filter(p => keep.has(p));
    P.open = P.parcels.filter(p => !keep.has(p)).map(p => ({ px: p.px, py: p.py, pw: p.pw, ph: p.ph, wild: R.pick(['forest', 'forest', 'palm', 'padi']) }));
    P.parcels = kept;
    const rich = { x: P.W, y: R.next() < 0.5 ? 0 : P.H };
    const dRich = p => { const c = ctr(p); return (Math.abs(c.x - rich.x) + Math.abs(c.y - rich.y)) / span; };
    const placed = {};
    const nearest = (code, p) => { const list = placed[code]; if (!list || !list.length) return 1; const c = ctr(p); let best = Infinity; for (const q of list) { const d = ctr(q); best = Math.min(best, (Math.abs(d.x - c.x) + Math.abs(d.y - c.y)) / span); } return best; };
    const nearMain = p => (mainSeg ? Math.abs(ctr(p).x - cx) < 22 : false);
    const edge = p => { const c = ctr(p); return Math.min(c.x, P.W - c.x, c.y, P.H - c.y) / span; };
    const put = (code, p) => { p.code = code; (placed[code] = placed[code] || []).push(p); };
    if (st) put('N', st);
    if (gw) put('G', gw);
    const score = {
      O: p => -3 * dc(p) + 0.5 * nearest('O', p) + (nearMain(p) ? 0.6 : 0), H: p => -2 * dc(p) + 0.8 * nearest('H', p), M: p => -1.5 * dc(p) + 1.5 * nearest('M', p) + (nearMain(p) ? 0.5 : 0),
      U: p => -1 * dc(p) + 2 * nearest('U', p), Y: p => -1.2 * dc(p) - 1.2 * dRich(p) + 1.2 * nearest('Y', p), Z: p => -3 * dRich(p) + 2 * nearest('Z', p),
      B: p => -3 * dRich(p) + (p.hill ? 0.8 : 0), C: p => -1.5 * dRich(p) - 0.8 * dc(p), T: p => -Math.abs(dc(p) - 0.55) + 0.6 * nearest('T', p),
      I: p => 2 * dc(p) + 2 * dRich(p) + 1.5 * nearest('I', p) + (P.segs[p.segA] && P.segs[p.segA].kind === 'trunk' || P.segs[p.segB] && P.segs[p.segB].kind === 'trunk' ? 1 : 0),
      W: p => 2 * dc(p) + 1.5 * dRich(p) + 1.5 * nearest('W', p), F: p => -1.5 * nearest('I', p) + 0.8 * dRich(p) + 0.5 * nearest('F', p), R: p => -1 * nearest('F', p) + 1.5 * nearest('R', p),
      K: p => 2.5 * dRich(p) + 0.5 * dc(p) + (p.low ? 1 : 0), A: p => 2.5 * dRich(p) + 1.5 * dc(p), L: p => 2 * dc(p) + 0.6 * nearest('L', p),
      j: p => 1.2 * dc(p) + 2 * nearest('j', p), g: p => -2.5 * dc(p), S: p => -0.5 * dc(p) + 3 * nearest('S', p) + (nearMain(p) ? 1.5 : 0), D: p => -0.5 * dc(p) + 3 * nearest('D', p) + (nearMain(p) ? 0.8 : 0),
      k: p => 2 * dc(p) - 3 * edge(p) + (p.hill ? 1 : 0), m: p => 2.5 * dc(p) - 3 * edge(p) + (p.hill ? 2 : 0), f: p => 2 * dc(p) - 3 * edge(p) + (p.hill ? 1 : 0),
    };
    const spread = (code, p) => -0.5 * dc(p) + 3 * nearest(code, p);
    // Low-lying plots (next to the river or the sea) flood first.
    for (const p of kept) p.low = !!(P.river && Math.abs(ctr(p).x - P._riverX(Math.round(ctr(p).y))) < P.river.w + 12) || !!(P.sea && (P.sea.side === 'e' ? P._shore(Math.round(ctr(p).y)) - (p.px + p.pw) < 8 : P._shore(Math.round(ctr(p).x)) - (p.py + p.ph) < 8));
    const order = ['k', 'm', 'f', 'O', 'U', 'M', 'H', 'Z', 'Y', 'B', 'C', 'I', 'W', 'Q', 'P', 'E', 'J', 'j', 'g', 'D', 'V', 'S', 'R', 'F', 'K', 'A', 'L', 'T'];
    for (const code of order) for (let k = 0; k < (quota[code] || 0); k++) {
      let best = null, bestS = -Infinity;
      for (const p of kept) {
        if (p.code) continue;
        const v = (score[code] ? score[code](p) : spread(code, p)) + R.range(0, 0.6);
        if (v > bestS) { bestS = v; best = p; }
      }
      if (!best) break;
      put(code, best);
    }
    for (const p of kept) { if (!p.code) put('T', p); if (p.code === 'L') p.wild = R.pick(['forest', 'forest', 'palm', 'scrub']); }
    // Hand the river and shore as data (functions do not save): sampled points.
    if (P.river) P.river.pts = Array.from({ length: P.H + 1 }, (_, y) => P._riverX(y));
    if (P.sea) P.sea.line = Array.from({ length: (P.sea.side === 'e' ? P.H : P.W) + 1 }, (_, t) => P._shore(t));
    delete P._riverX; delete P._shore; delete P.riverX; delete P.strips;
  }

  // ---------------- The town object ----------------
  RL.build = function (size, seed, type, roads) {
    const P = RL.plan(size, seed, type, roads);
    const town = { size, T, W: P.W, H: P.H, cols: 0, rows: 0, roadsY: [], roadsX: [], real: P, buildings: [], byKind: {}, kinds: {}, homesByTier: [[], [], [], [], []], shoplots: [], lots: [], blocks: [] };
    town.add = LES.townAdder(town);
    P.parcels.forEach((p, i) => {
      const block = { code: p.code, c: i, r: 0, x: p.x, y: p.y, px: p.px, py: p.py, pw: p.pw, ph: p.ph, segA: p.segA, segB: p.segB, low: p.low };
      if (p.code === 'L') block.wild = p.wild;
      town.blocks.push(block);
      LES.fillBlock(town, block, p.code);
    });
    const stn = town.buildings[town.byKind.station];
    town.gateway = { x: 0, y: stn ? stn.roadY : Math.round(P.H / 2) * T };
    town.busLines = RL.busLines(town);
    return town;
  };

  // Where a building's door meets the street: the street above or below its plot, whichever is nearer.
  RL.doorRoad = function (town, block, cy) {
    const S = town.real.segs, a = block && block.segA >= 0 ? S[block.segA] : null, b = block && block.segB >= 0 ? S[block.segB] : null;
    const ca = a ? a.y + a.rw / 2 : null, cb = b ? b.y + b.rw / 2 : null;
    if (a && (!b || Math.abs(ca - cy) <= Math.abs(cb - cy))) return { seg: a.id, y: ca };
    if (b) return { seg: b.id, y: cb };
    let best = null; // no plot (should not happen): the nearest street
    for (const s of S) if (s.h) { const d = Math.abs(s.y + s.rw / 2 - cy); if (!best || d < best.d) best = { d, seg: s.id, y: s.y + s.rw / 2 }; }
    return best;
  };

  // ---------------- The street network: junctions, routes ----------------
  // Nodes: every junction (a street meeting a north-south road) and every dead end. Cached, never saved.
  RL.graph = function (town) {
    if (town._rgraph) return town._rgraph;
    const S = town.real.segs, nodes = [], at = new Map(), onSeg = S.map(() => []);
    const node = (x, y) => { const k = `${x},${y}`; let id = at.get(k); if (id === undefined) { id = nodes.length; nodes.push({ x, y, segs: [], dirs: { N: false, S: false, E: false, W: false }, jx: x, jy: y, jw: 0, jh: 0 }); at.set(k, id); } return id; };
    const H = S.filter(s => s.h), V = S.filter(s => !s.h);
    for (const h of H) for (const v of V) {
      if (h.x <= v.x + v.rw - 1 && h.x + h.len - 1 >= v.x && v.y <= h.y + h.rw - 1 && v.y + v.len - 1 >= h.y) {
        const id = node((v.x + v.rw / 2) * T, (h.y + h.rw / 2) * T), nd = nodes[id];
        Object.assign(nd, { jx: v.x * T, jy: h.y * T, jw: v.rw * T, jh: h.rw * T, junction: true });
        onSeg[h.id].push(id); onSeg[v.id].push(id);
      }
    }
    for (const s of S) { // dead ends
      const ends = s.h ? [[s.x * T, (s.y + s.rw / 2) * T], [(s.x + s.len) * T, (s.y + s.rw / 2) * T]] : [[(s.x + s.rw / 2) * T, s.y * T], [(s.x + s.rw / 2) * T, (s.y + s.len) * T]];
      for (const [x, y] of ends) {
        const near = onSeg[s.id].some(id => Math.abs((s.h ? nodes[id].x - x : nodes[id].y - y)) <= s.rw * T);
        if (!near) onSeg[s.id].push(node(x, y));
      }
    }
    const adj = nodes.map(() => []);
    S.forEach((s, i) => {
      const list = [...new Set(onSeg[i])].sort((a, b) => (s.h ? nodes[a].x - nodes[b].x : nodes[a].y - nodes[b].y));
      for (let k = 0; k + 1 < list.length; k++) {
        const a = list[k], b = list[k + 1], d = Math.abs(nodes[a].x - nodes[b].x) + Math.abs(nodes[a].y - nodes[b].y);
        adj[a].push([b, d]); adj[b].push([a, d]);
        if (s.h) { nodes[a].dirs.E = true; nodes[b].dirs.W = true; } else { nodes[a].dirs.S = true; nodes[b].dirs.N = true; }
      }
      onSeg[i] = list;
    });
    const g = { nodes, adj, onSeg, from: new Map() };
    Object.defineProperty(town, '_rgraph', { value: g, enumerable: false, configurable: true, writable: true });
    return g;
  };
  function shortest(g, src) {
    let t = g.from.get(src);
    if (t) return t;
    const n = g.adj.length, dist = new Float64Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1), done = new Uint8Array(n);
    dist[src] = 0;
    for (;;) {
      let u = -1, best = Infinity;
      for (let i = 0; i < n; i++) if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
      if (u < 0) break;
      done[u] = 1;
      for (const [v, d] of g.adj[u]) if (dist[u] + d < dist[v]) { dist[v] = dist[u] + d; prev[v] = u; }
    }
    t = { dist, prev };
    g.from.set(src, t);
    return t;
  }
  // The nodes either side of a door on its street.
  function doorEnds(town, b) {
    const g = RL.graph(town), list = g.onSeg[b.seg] || [], ax = town.real.segs[b.seg] && !town.real.segs[b.seg].h ? 'y' : 'x', x = b.door[ax], out = [];
    let left = null, right = null;
    for (const id of list) { const nx = g.nodes[id][ax]; if (nx <= x && (left === null || nx > g.nodes[left][ax])) left = id; if (nx >= x && (right === null || nx < g.nodes[right][ax])) right = id; }
    if (left !== null) out.push({ node: left, d: x - g.nodes[left][ax] });
    if (right !== null && right !== left) out.push({ node: right, d: g.nodes[right][ax] - x });
    return out;
  }
  RL.path = function (town, a, b) {
    if (town.real.designed) return LES.TownMaps.path(town, a, b);
    const pa = a.door, pb = b.door;
    if (a.seg === b.seg) return [pa, { x: pa.x, y: a.roadY }, { x: pb.x, y: b.roadY }, pb];
    const mid = RL.between(town, a, b);
    return mid ? [pa, { x: pa.x, y: a.roadY }, ...mid, { x: pb.x, y: b.roadY }, pb] : [pa, pb];
  };
  // The junctions on the way between two doors on different streets, or null.
  RL.between = function (town, a, b) {
    const g = RL.graph(town), A = doorEnds(town, a), B = doorEnds(town, b);
    let best = null;
    for (const ea of A) {
      const sp = shortest(g, ea.node);
      for (const eb of B) { const d = ea.d + sp.dist[eb.node] + eb.d; if (!best || d < best.d) best = { d, ea, eb, sp }; }
    }
    if (!best || !Number.isFinite(best.d)) return null;
    const ids = [];
    for (let v = best.eb.node; v >= 0; v = best.sp.prev[v]) { ids.push(v); if (v === best.ea.node) break; }
    return ids.reverse().map(id => ({ x: g.nodes[id].x, y: g.nodes[id].y }));
  };

  // Junction control: the trunk road and the main street get traffic lights, some quiet crossroads a roundabout.
  RL.junctions = function (town) {
    if (town._junc) return town._junc;
    const g = RL.graph(town), S = town.real.segs, R = new LES.RNG(`${town.size}|${town.W}x${town.H}|real-junctions`), out = [], round = [];
    g.nodes.forEach((nd, i) => {
      if (!nd.junction) return;
      const d = nd.dirs, deg = (d.N ? 1 : 0) + (d.S ? 1 : 0) + (d.E ? 1 : 0) + (d.W ? 1 : 0);
      if (deg < 3) return;
      const kinds = new Set(g.onSeg.map((list, si) => (list.includes(i) ? S[si].kind : null)).filter(Boolean));
      let type = 'giveway';
      if (kinds.has('trunk') && kinds.has('main')) type = 'roundabout';
      else if (kinds.has('trunk') || kinds.has('main')) type = 'lights';
      else if (deg === 4 && R.next() < 0.3 && !round.some(r => Math.abs(r.x - nd.x) + Math.abs(r.y - nd.y) < 30 * T)) type = 'roundabout';
      else if (R.next() < 0.15) type = 'lights';
      if (type === 'roundabout') round.push(nd);
      out.push({ x: nd.jx, y: nd.jy, w: nd.jw, h: nd.jh, c: i, j: 0, N: d.N, S: d.S, E: d.E, W: d.W, deg, type, phase: R.next() });
    });
    Object.defineProperty(town, '_junc', { value: out, enumerable: false, configurable: true });
    return out;
  };

  // Road pieces for drawing: each street between the junctions on it, and the junction squares.
  RL.pieces = function (town) {
    const g = RL.graph(town), S = town.real.segs, pieces = [], nodes = [];
    S.forEach((s, i) => {
      const cuts = g.onSeg[i].map(id => g.nodes[id]).filter(nd => nd.junction).map(nd => (s.h ? [nd.jx / T, nd.jx / T + nd.jw / T] : [nd.jy / T, nd.jy / T + nd.jh / T])).sort((a, b) => a[0] - b[0]);
      let from = s.h ? s.x : s.y;
      const end = s.h ? s.x + s.len : s.y + s.len;
      const emit = (a, b) => {
        if (b - a <= 0) return;
        if (s.h) pieces.push({ h: true, x: a * T, y: s.y * T, w: (b - a) * T, len: (b - a) * T, rw: s.rw, kind: s.kind, edge: a === 0, j: i, c: pieces.length, bridge: s.bridge && s.bridge.x0 < b && s.bridge.x1 > a ? s.bridge : null });
        else pieces.push({ h: false, x: s.x * T, y: a * T, h2: (b - a) * T, len: (b - a) * T, rw: s.rw, kind: s.kind, edge: a === 0, c: i, r: pieces.length });
      };
      for (const [c0, c1] of cuts) { if (c0 > from) emit(from, Math.min(c0, end)); from = Math.max(from, c1); }
      emit(from, end);
    });
    g.nodes.forEach(nd => { if (nd.junction) { const d = nd.dirs; nodes.push({ x: nd.jx, y: nd.jy, w: nd.jw, h: nd.jh, N: d.N, S: d.S, E: d.E, W: d.W, deg: (d.N ? 1 : 0) + (d.S ? 1 : 0) + (d.E ? 1 : 0) + (d.W ? 1 : 0) }); } });
    return { pieces, nodes };
  };

  // Bus lines: one along the trunk road (out and back), one up and down the main street.
  RL.busLines = function (town) {
    const g = RL.graph(town), S = town.real.segs, lines = [];
    const ends = kind => { const ids = new Set(); S.forEach((s, i) => { if (s.kind === kind) for (const id of g.onSeg[i]) if (!town.real.designed || g.nodes[id].junction || g.nodes[id].x === 0) ids.add(id); }); const list = [...ids].map(id => g.nodes[id]); return list.length ? [ids, list] : null; };
    const route = (aId, bId) => { const sp = shortest(g, aId); if (!Number.isFinite(sp.dist[bId])) return null; const ids = []; for (let v = bId; v >= 0; v = sp.prev[v]) { ids.push(v); if (v === aId) break; } return ids.reverse(); };
    const defs = [];
    const tr = ends('trunk');
    if (tr) { const ids = [...tr[0]].sort((a, b) => g.nodes[a].x - g.nodes[b].x); defs.push({ colour: '#e63946', ids: route(ids[0], ids[ids.length - 1]) }); }
    const mn = ends('main');
    if (mn) { const ids = [...mn[0]].sort((a, b) => g.nodes[a].y - g.nodes[b].y); defs.push({ colour: '#2a9d8f', ids: route(ids[0], ids[ids.length - 1]) }); }
    const name = (LES.townBusLineName || (() => 'Bus'))();
    defs.filter(d => d.ids && d.ids.length > 1).forEach((d, li) => {
      const fwd = d.ids.map(id => ({ x: g.nodes[id].x, y: g.nodes[id].y })), pts = fwd.concat(fwd.slice(1, -1).reverse());
      const segs = []; let len = 0;
      for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], l = Math.abs(b.x - a.x) + Math.abs(b.y - a.y); if (!l) continue; segs.push({ a, b, l, s0: len }); len += l; }
      const stops = []; for (const s of segs) if (!stops.some(st => Math.abs(st.pos - s.s0) < 1)) stops.push({ pos: s.s0, pt: { x: s.a.x, y: s.a.y } });
      lines.push({ id: li, name: `${name} ${li + 1}`, colour: d.colour, segs, len, stops, buses: Math.max(2, Math.round(len / (LES.BUS.speed * LES.BUS.headway))) });
    });
    return lines;
  };

  // Which block a tile belongs to (plots only). Cached, never saved.
  RL.blockAt = function (town, x, y) {
    if (!town._rblock) {
      const m = new Int32Array(town.W * town.H).fill(-1);
      town.blocks.forEach((bl, i) => { for (let yy = bl.py; yy < bl.py + bl.ph; yy++) for (let xx = bl.px; xx < bl.px + bl.pw; xx++) if (xx >= 0 && yy >= 0 && xx < town.W && yy < town.H) m[yy * town.W + xx] = i; });
      Object.defineProperty(town, '_rblock', { value: m, enumerable: false, configurable: true, writable: true });
    }
    const xi = Math.floor(x), yi = Math.floor(y);
    if (xi < 0 || yi < 0 || xi >= town.W || yi >= town.H) return undefined;
    const i = town._rblock[yi * town.W + xi];
    return i >= 0 ? town.blocks[i] : undefined;
  };
})(globalThis.LES = globalThis.LES || {});
