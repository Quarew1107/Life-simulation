// Turning the 2.5D view a quarter at a time (owner, Dec 2026; docs/ROTATE_VIEW_PLAN.md). Only the drawing turns: the town,
// its people, routes, saves and history are never touched. rot = 0 to 3 quarters; W, H = the size of the map as it is.
//   pt / un / dir / box / mat   a place, back again, a direction, a rectangle, the same as a canvas transform
//   scene(base, r)              the standing things of the town, seen from another side (sorted again)
// A building whose door is on the far side then shows its back: kit pictures drawn with IsoKit.back on (no sign, no door).
(function (LES) {
  'use strict';
  const T = 16, TR = LES.IsoTurn = {};
  TR.pt = (r, W, H, x, y) => (r === 1 ? [y, W - x] : r === 2 ? [W - x, H - y] : r === 3 ? [H - y, x] : [x, y]);
  TR.un = (r, W, H, x, y) => (r === 1 ? [W - y, x] : r === 2 ? [W - x, H - y] : r === 3 ? [y, H - x] : [x, y]);
  TR.dir = (r, x, y) => { const q = r === 1 ? [y, -x] : r === 2 ? [-x, -y] : r === 3 ? [-y, x] : [x, y]; return [q[0] + 0, q[1] + 0]; };
  const both = f => (r, W, H, x0, y0, x1, y1) => { const a = f(r, W, H, x0, y0), b = f(r, W, H, x1, y1); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]; };
  TR.box = both(TR.pt); TR.unbox = both(TR.un);
  TR.mat = (r, W, H) => (r === 1 ? [0, -1, 1, 0, 0, W] : r === 2 ? [-1, 0, 0, -1, W, H] : r === 3 ? [0, 1, -1, 0, H, 0] : [1, 0, 0, 1, 0, 0]);
  // Mirrored left to right: what ran along x now runs along y.
  TR.flip = { box: b => [-b[2], b[1], -b[0], b[3]], draw: fn => (g, e) => { const l = e && e !== g ? [g, e] : [g]; for (const c of l) { c.save(); c.scale(-1, 1); } fn(g, e); for (const c of l) c.restore(); } };
  // The remembered side.
  TR.saved = () => { try { return (Number(localStorage.getItem('les-iso-turn')) || 0) & 3; } catch (e) { return 0; } };
  TR.save = r => { try { localStorage.setItem('les-iso-turn', String(r)); } catch (e) { /* private window: for this visit only */ } };

  const STALL = { mamak: 1, hawker: 1 }; // their tables always stand on the open side
  TR.building = function (r, W, H, b) {
    const q = Object.create(b), [x0, y0, x1, y1] = TR.box(r, W, H, b.x, b.y, b.x + b.w, b.y + b.h), e = b.side === 'e';
    const [dx, dy] = TR.dir(r, ...(e ? [1, 0] : b.side === 'w' ? [-1, 0] : STALL[b.kind] || !b.door || b.side || b.doorBelow ? [0, 1] : [0, -1]));
    q.src = b; q.x = x0; q.y = y0; q.w = x1 - x0; q.h = y1 - y0; q.side = dx ? 'e' : null; q.doorBelow = true; q.back = dx < 0 || dy < 0;
    if (b.door) { const d = TR.pt(r, W * T, H * T, b.door.x, b.door.y); q.door = { x: d[0], y: d[1] }; }
    return q;
  };

  const TREE = new Set(['rain', 'palm', 'pine', 'banana', 'bamboo', 'bush', 'hibiscus', 'lamp', 'stop', 'flood', 'fountain', 'climb', 'pin']); // the same from every side
  function item(r, W, H, a) {
    const n = Object.assign({}, a), odd = r % 2 === 1, turned = axis => (odd ? (axis === 'x' ? 'y' : 'x') : axis);
    [n.x0, n.y0, n.x1, n.y1] = TR.box(r, W, H, a.x0, a.y0, a.x1, a.y1); [n.x, n.y] = TR.pt(r, W, H, a.x, a.y);
    if (a.run) { // fences, railings, closed-road boards: from the far end again
      const [type, axis, len] = a.run, ax = turned(axis), q = TR.box(r, W, H, a.x, a.y, a.x + (axis === 'x' ? len : 0), a.y + (axis === 'x' ? 0 : len)); n.x = q[0]; n.y = q[1];
      if (type === 'closed') { Object.assign(n, LES.IsoEnds.board(len, ax)); return n; }
      const X = ax === 'x' ? len : 0, Y = ax === 'x' ? 0 : len; n.run = [type, ax, len]; n.key = `fence|${type}|${ax}|${len}`; n.box = [-Y - 0.4, a.box[1], X + 0.4, (X + Y) / 2 + 0.35]; n.draw = (g, e) => LES.IsoHomes.fence(g, e, type, ax, len);
    } else if (a.shape === 'goal' || a.shape === 'hoop') { const [dx, dy] = TR.dir(r, a.o.v ? -1 : 1, 0); n.flip = !!dy; n.o = Object.assign({}, a.o, { v: dx + dy > 0 ? 0 : 1 }); }
    else if (a.shape === 'board') n.o = Object.assign({}, a.o, { R: odd });
    else if (odd && ((a.shape && !TREE.has(a.shape)) || (a.art === 'yard' && a.key.startsWith('yard|laundry')))) {
      n.flip = true; if (a.art) { n.key = a.key + '|f'; n.box = TR.flip.box(a.box); n.draw = TR.flip.draw(a.draw); n.flip = false; }
    }
    return n;
  }
  TR.scene = function (base, r) {
    const town = base.town, { W, H } = town, sc = Object.create(Object.getPrototypeOf(base)); let grid = null;
    Object.assign(sc, { base, rot: r, town, W: r % 2 ? H : W, H: r % 2 ? W : H, items: [], size: new Map(), tb: new Map(), ends: base.ends, marks: base.marks, extra: base.extra });
    Object.defineProperty(sc, 'grid', { get() { if (!grid) { grid = new Uint8Array(W * H); for (let y = 0; y < sc.H; y++) for (let x = 0; x < sc.W; x++) { const [a, b] = TR.un(r, W, H, x + 0.5, y + 0.5); grid[y * sc.W + x] = base.grid[Math.floor(b) * W + Math.floor(a)]; } } return grid; } });
    for (const b of town.buildings.concat(base.extra)) {
      const q = TR.building(r, W, H, b), f = base.size.get(b.id); sc.tb.set(b.id, q);
      if (f) { const [x, y] = TR.box(r, W, H, f.ox + b.x * f.s, f.oy + b.y * f.s, f.ox + (b.x + b.w) * f.s, f.oy + (b.y + b.h) * f.s); sc.size.set(b.id, { s: f.s, ox: x - q.x * f.s, oy: y - q.y * f.s }); }
      sc.stand(q);
    }
    for (const a of base.items) if (!a.b && a.art !== 'part') sc.items.push(item(r, W, H, a));
    sc.finish();
    return sc;
  };
})(globalThis.LES = globalThis.LES || {});
