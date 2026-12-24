// Hand-designed maps (docs/25D_INTERACTIVE_UPGRADE_PLAN.md, step 3). One text file per map in js/data/maps/, one for
// each town style and size: the same style and size always give the same town, whatever the seed. Nothing is random.
//
// What a map file says, one thing per line (positions in tiles, # starts a comment):
//   size W H
//   river WIDTH  y:x y:x ...           the river's west bank at those heights, with a smooth line between them
//   trunk|main|street|lane h|v X Y LENGTH WIDTH    (a street over the river becomes a bridge)
//   centre X Y                         where the 2.5D view opens
//   place NAME | LETTER | X Y W H       a neighbourhood; LETTER is the game's usual district letter (js/data/town.js)
//   KIND X Y s|e [* | WxH]              a building in the last place, its door on the south or east wall (the two walls
//                                       the 2.5D camera sees); * = turned the other way; WxH = its own size
//   grow X Y LAND                       a 14x11 plot the town grows on, in building order
//   KINDOFTREE X Y   |   row KINDOFTREE X Y STEPX STEPY COUNT
//
// The result is a town with the same street data as the "Real town" layout (town.real), so routes, junctions, bus lines,
// the mini-map, floods and saves work as they are. New here: doors on north-south streets, and paths from a door to the
// street that walk around other buildings.
(function (LES) {
  'use strict';
  const T = 16, TM = LES.TownMaps = { maps: {} };
  TM.add = (type, size, text) => { TM.maps[`${type}-${size}`] = text; };
  // Every map of the game. The page itself loads those of a mixed town; LES.TownMaps.ready(settings, then) brings the others.
  const TYPES = ['mixed', 'capital', 'industrial', 'university', 'resort', 'farming'], SIZES = ['kampung', 'pekan', 'bandar', 'bandaraya', 'metropolis'];
  TM.has = (type, size) => TYPES.includes(type || 'mixed') && SIZES.includes(LES.MAP_ALIASES[size] || size);
  TM.missing = cfg => { // the maps these settings (one town, or up to three) can ask for and that are not here yet
    const n = cfg.townType ? 1 : Math.max(1, Number(cfg.towns) || 1), types = cfg.townType ? [cfg.townType] : [cfg.town1Type, cfg.town2Type, cfg.town3Type].slice(0, n).map(t => t || 'mixed');
    return [...new Set(types)].filter(t => TYPES.includes(t)).flatMap(t => SIZES.map(z => `${t}-${z}`)).filter(id => !TM.maps[id]);
  };
  // Calls then() at once when everything is here, otherwise when it has arrived (then(false) when a file could not be read).
  TM.WAIT = 20000;
  TM.ready = function (cfg, then) {
    const ids = (cfg.layout || LES.DEFAULTS.layout) === 'designed' ? TM.missing(cfg) : []; let left = ids.length, ok = true;
    if (!left || typeof document === 'undefined') { then(true); return; }
    for (const id of ids) {
      // A file that never answers counts as not read after 20 seconds, so a start can never hang; a late one is still kept for next time.
      const el = document.createElement('script'), wait = setTimeout(() => done(false), TM.WAIT); let told = false;
      const done = good => { if (told) return; told = true; clearTimeout(wait); if (!good) el.remove(); ok = ok && good && !!TM.maps[id]; if (!--left) then(ok); };
      el.onload = () => done(true); el.onerror = () => done(false); el.src = `js/data/maps/${id}.js`; document.head.appendChild(el);
    }
  };

  // Footprints (tiles, with the door on the south wall) and what each kind is; the same numbers as LES.fillBlock.
  const home = (tier, cap) => ({ tier, cap, home: true }), venue = { venue: true }, decor = { decor: true }, scenery = { scenery: true };
  const KIND = {
    kampung: [3, 3, home(0, 4)], flat: [5, 9, home(1, 40)], terrace: [12, 2, home(2, 12)], condo: [3, 9, home(3, 40)], bungalow: [5, 4, home(4, 6)],
    shoplot: [4, 3], office: [4, 10], techhub: [4, 10], bank: [4, 4], bursa: [7, 4], mall: [6, 9], mamak: [5, 4], hawker: [7, 5],
    university: [13, 9], kolej: [6, 5], library: [6, 5], hall: [6, 4], hospital: [7, 8], school: [5, 8], park: [8, 11], gym: [5, 6],
    factory: [12, 8], workshop: [6, 4], warehouse: [6, 4], construction: [14, 4], welfare: [6, 3], depot: [6, 4], memorial: [6, 8],
    cinema: [6, 5, venue], karaoke: [6, 4, venue], bowling: [6, 4, venue], futsal: [6, 5, venue], finedine: [6, 4, venue], lounge: [4, 10, venue], spa: [6, 4, venue], golf: [14, 11, venue],
    masjid: [7, 9], tokong: [5, 4], kuil: [5, 4], gereja: [5, 3], police: [4, 4], jail: [3, 4], court: [6, 4], prison: [9, 6], rehab: [4, 6],
    townhall: [8, 8], padang: [11, 4, decor], padi: [12, 5, decor], station: [9, 5], rail: [14, 2, { decor: true, rail: true }],
    lake: [14, 11, scenery], hill: [14, 11, scenery], forest: [14, 11, scenery],
  };
  const TREES = new Set(['rain', 'palm', 'bush']);

  // The text as a plan: streets, places (with their buildings), plots to grow on, trees.
  TM.read = function (text) {
    const P = { W: 0, H: 0, river: null, segs: [], places: [], grow: [], trees: [] };
    text.split('\n').forEach((raw, ln) => {
      const line = raw.replace(/#.*/, '').trim();
      if (!line) return;
      const f = line.split(/\s+/), k = f[0], n = f.map(Number), fail = why => { throw new Error(`Map line ${ln + 1}: ${why}: ${line}`); };
      if (k === 'size') { P.W = n[1]; P.H = n[2]; }
      else if (k === 'centre') P.centre = { x: n[1] * T, y: n[2] * T };
      else if (k === 'river') P.river = { w: n[1], at: f.slice(2).map(q => q.split(':').map(Number)) };
      else if (k === 'trunk' || k === 'main' || k === 'street' || k === 'lane') {
        if (f.length !== 6 || n.slice(2).some(Number.isNaN)) fail('a street needs h|v x y length width');
        P.segs.push({ id: P.segs.length, h: f[1] === 'h', x: n[2], y: n[3], len: n[4], rw: n[5], kind: k === 'lane' ? 'street' : k, lane: k === 'lane' });
      } else if (k === 'place') {
        const [name, code, box] = line.slice(6).split('|').map(q => q.trim()), b = box.split(/\s+/).map(Number);
        P.places.push({ name, code, x: b[0], y: b[1], w: b[2], h: b[3], items: [] });
      } else if (k === 'grow') P.grow.push({ x: n[1], y: n[2], wild: f[3] });
      else if (k === 'row') for (let i = 0; i < n[6]; i++) P.trees.push([f[1], n[2] + n[4] * i, n[3] + n[5] * i]);
      else if (TREES.has(k)) P.trees.push([k, n[1], n[2]]);
      else if (KIND[k]) {
        if (!'se'.includes(f[3] ? f[3][0] : 'x')) fail('a building needs its door side, s or e');
        const size = f[4] ? f[4].split('x').map(Number) : null, turned = f[3].endsWith('*') !== (f[3][0] === 'e'), [w, h] = size || (turned ? [KIND[k][1], KIND[k][0]] : KIND[k]);
        P.places[P.places.length - 1].items.push({ kind: k, x: n[1], y: n[2], w, h, side: f[3][0] });
      } else fail('unknown word');
    });
    if (P.river) { // the west bank for every row, on a smooth curve through the given points
      const a = P.river.at; P.river.pts = [];
      for (let y = 0; y <= P.H; y++) {
        let i = 0;
        while (i + 2 < a.length && a[i + 1][0] <= y) i++;
        const p0 = a[Math.max(0, i - 1)], p1 = a[i], p2 = a[i + 1], p3 = a[Math.min(a.length - 1, i + 2)], t = Math.min(1, (y - p1[0]) / (p2[0] - p1[0])), m1 = (p2[1] - p0[1]) / 2, m2 = (p3[1] - p1[1]) / 2;
        P.river.pts.push(Math.round(10 * ((2 * t ** 3 - 3 * t * t + 1) * p1[1] + (t ** 3 - 2 * t * t + t) * m1 + (3 * t * t - 2 * t ** 3) * p2[1] + (t ** 3 - t * t) * m2)) / 10);
      }
      delete P.river.at;
      for (const s of P.segs) if (s.h) { const x = P.river.pts[s.y + Math.floor(s.rw / 2)]; if (s.x < x + P.river.w && s.x + s.len > x) s.bridge = { x0: Math.floor(x) - 1, x1: Math.ceil(x) + P.river.w + 1 }; }
    }
    return P;
  };

  TM.build = function (type, size) {
    size = LES.MAP_ALIASES[size] || size;
    const id = `${type || 'mixed'}-${size}`; if (!TM.maps[id]) throw new Error(`The map ${id} is not loaded.`);
    const M = TM.read(TM.maps[id]);
    const real = { W: M.W, H: M.H, designed: true, segs: M.segs, parcels: [], river: M.river, sea: null, hills: [], open: [], shape: 'designed', trees: M.trees, centre: M.centre };
    const town = { size, T, W: M.W, H: M.H, cols: 0, rows: 0, roadsY: [], roadsX: [], real, map: id, buildings: [], byKind: {}, kinds: {}, homesByTier: [[], [], [], [], []], shoplots: [], lots: [], blocks: [] };
    town.add = LES.townAdder(town);
    const low = p => !!(M.river && Math.abs(p.x + p.w / 2 - M.river.pts[Math.min(M.H, Math.round(p.y + p.h / 2))]) < M.river.w + 12); // near the water: floods first
    const names = LES.BUILDING_NAMES, sceneryNames = LES.SCENERY_NAMES, seen = {};
    for (const p of M.places) {
      const block = { code: p.code, name: p.name, c: town.blocks.length, r: 0, x: p.x, y: p.y, px: p.x, py: p.y, pw: p.w, ph: p.h, low: low(p) };
      town.blocks.push(block);
      for (const it of p.items) {
        const n = seen[it.kind] = (seen[it.kind] || 0) + 1, extra = KIND[it.kind][2] || {};
        const label = extra.home || it.kind === 'shoplot' || it.kind === 'rail' ? '' : extra.scenery ? sceneryNames[it.kind][(n - 1) % sceneryNames[it.kind].length] : (n > 1 && names[`${it.kind}2`]) || names[it.kind];
        town.add(it.kind, label, it.x, it.y, it.w, it.h, Object.assign({ block, side: it.side }, extra));
      }
    }
    for (const p of M.grow) {
      const block = { code: 'L', c: town.blocks.length, r: 0, x: p.x, y: p.y, px: p.x, py: p.y, pw: 14, ph: 11, wild: p.wild, low: low({ x: p.x, y: p.y, w: 14, h: 11 }) };
      town.blocks.push(block);
      LES.fillBlock(town, block, 'L');
    }
    const st = town.buildings[town.byKind.station], q = TM.out(town, st);
    town.gateway = { x: 0, y: q.pts[q.pts.length - 1].y };
    town.busLines = LES.RealTown.busLines(town);
    return town;
  };

  // A building of a designed map. Without a side (the town growing on a plot) the door is on the south wall.
  TM.addBuilding = function (town, kind, label, x, y, w, h, extra) {
    const side = (extra && extra.side) || 's', door = side === 'e' ? { x: (x + w) * T, y: Math.round((y + h / 2) * T) } : { x: Math.round((x + w / 2) * T), y: (y + h) * T };
    const b = Object.assign({ id: town.buildings.length, kind, label, x, y, w, h, roadY: door.y, doorBelow: side === 's', door, side }, extra || {});
    town.buildings.push(b);
    if (!(kind in town.byKind)) town.byKind[kind] = b.id;
    (town.kinds[kind] = town.kinds[kind] || []).push(b.id);
    if (b.tier !== undefined) town.homesByTier[b.tier].push(b.id);
    if (kind === 'shoplot') town.shoplots.push(b.id);
    return b;
  };

  // ---------------- From a door to the street ----------------
  // What stands on each tile: 0 free ground, 1 a building or water, 2 + n a street (n = its number).
  TM.ground = function (town) {
    const n = town.buildings.length;
    if (town._ground && town._ground.n === n) return town._ground;
    const { W, H } = town, g = new Int16Array(W * H), P = town.real, set = (x0, y0, w, h, v) => { for (let y = Math.max(0, y0); y < Math.min(H, y0 + h); y++) for (let x = Math.max(0, x0); x < Math.min(W, x0 + w); x++) g[y * W + x] = v; };
    if (P.river) for (let y = 0; y < H; y++) set(Math.floor(P.river.pts[y]), y, P.river.w + 1, 1, 1);
    for (const b of town.buildings) if (!['lot', 'builtlot', 'rail', 'padang'].includes(b.kind)) set(b.x, b.y, b.w, b.h, 1);
    P.segs.forEach((s, i) => (s.h ? set(s.x, s.y, s.len, s.rw, 2 + i) : set(s.x, s.y, s.rw, s.len, 2 + i)));
    Object.defineProperty(town, '_ground', { value: { n, g, out: new Map() }, enumerable: false, configurable: true, writable: true });
    return town._ground;
  };
  // The shortest way on foot from a door to a street: its points (the last one on the street's centre line) and the street.
  TM.out = function (town, b) {
    const G = TM.ground(town), hit = G.out.get(b.id);
    if (hit) return hit;
    const { W, H } = town, S = town.real.segs, g = G.g, first = b.side === 'e' ? 0 : 1, DX = [1, 0, 0, -1], DY = [0, 1, -1, 0];
    const start = b.side === 'e' ? [b.x + b.w, Math.floor((b.door.y - 1) / T)] : [Math.floor((b.door.x - 1) / T), b.y + b.h];
    let end = -1;
    const from = new Map(), q = [];
    if (start[0] < W && start[1] < H) { const s0 = start[1] * W + start[0]; if (g[s0] !== 1) { from.set(s0, -1); q.push(s0); } }
    for (let i = 0; i < q.length && end < 0; i++) {
      const c = q[i], x = c % W, y = (c - x) / W;
      if (g[c] >= 2) { end = c; break; }
      const came = from.get(c), dir = came < 0 ? first : [0, 1, 2, 3].find(d => c - came === DX[d] + DY[d] * W);
      for (const d of [dir, 0, 1, 2, 3]) { const nx = x + DX[d], ny = y + DY[d], m = ny * W + nx; if (nx < 0 || ny < 0 || nx >= W || ny >= H || g[m] === 1 || from.has(m)) continue; from.set(m, c); q.push(m); }
    }
    if (end < 0) { const none = { pts: [{ x: b.door.x, y: b.door.y }], seg: -1 }; G.out.set(b.id, none); return none; }
    const tiles = [];
    for (let c = end; c >= 0; c = from.get(c)) tiles.push([c % W, Math.floor(c / W)]);
    tiles.reverse();
    const seg = g[end] - 2, s = S[seg], pts = [{ x: b.door.x, y: b.door.y }];
    let line = true; // still on the straight line out of the door: keep the door's own middle
    tiles.forEach(([x, y], i) => {
      if (i && (b.side === 'e' ? y !== tiles[0][1] : x !== tiles[0][0])) line = false;
      pts.push({ x: line && b.side !== 'e' ? b.door.x : (x + 0.5) * T, y: line && b.side === 'e' ? b.door.y : (y + 0.5) * T });
    });
    const e = pts[pts.length - 1];
    pts.push(s.h ? { x: e.x, y: (s.y + s.rw / 2) * T } : { x: (s.x + s.rw / 2) * T, y: e.y });
    const out = [pts[0]]; // corners only
    for (let i = 1; i < pts.length; i++) { const a = out[out.length - 1], c = pts[i], n = pts[i + 1]; if (n && ((a.x === c.x && c.x === n.x) || (a.y === c.y && c.y === n.y))) continue; if (c.x !== a.x || c.y !== a.y) out.push(c); }
    const r = { pts: out, seg };
    G.out.set(b.id, r);
    return r;
  };
  // A whole trip: out of one door, along the streets, in at the other.
  TM.trip = function (town, a, b) {
    const A = TM.out(town, a), B = TM.out(town, b), qa = A.pts[A.pts.length - 1], qb = B.pts[B.pts.length - 1];
    const mid = A.seg < 0 || B.seg < 0 || A.seg === B.seg ? [] : LES.RealTown.between(town, { seg: A.seg, door: qa }, { seg: B.seg, door: qb });
    return mid ? { out: A.pts, mid, in: B.pts.slice().reverse() } : null; // null: no way through
  };
  TM.path = function (town, a, b) { const t = TM.trip(town, a, b); return t ? [...t.out, ...t.mid, ...t.in] : [a.door, b.door]; };
})(globalThis.LES = globalThis.LES || {});
