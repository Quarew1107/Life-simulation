// The 2.5D look (docs/25D_INTERACTIVE_UPGRADE_PLAN.md, step 3): the town seen from an angle, on the same canvas.
// PILOT: the "Storybook Ink" art (js/render/iso-kit.js) comes in one batch at a time (docs/ART_ASSET_LIST.md). In so far:
// A ground, roads, homes; B people, vehicles, trees; C shops and leisure; D public places (iso-places.js); E weather, light and
// festivals (iso-air.js); F, G the insides (iso-room.js). Ten kinds of place are still plain blocks (batches H to L).
//
// The simulation keeps its flat map. This file only turns map positions into screen positions and back:
//   across = x - y      down = (x + y) / 2 - height        (map pixels; one tile = 16)
// so x runs down-right on screen, y runs down-left, and a door on a south or east wall faces the camera.
//
// How a frame is drawn: the ground (grass, water, streets, shadows) is painted once into pieces and reused; everything
// that stands up (buildings, trees, lamps) and everyone who moves is drawn back to front, each from a small ready-made
// picture (a "sprite") kept for the current zoom. Nothing here changes the simulation.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, T = 16, TAU = Math.PI * 2;
  const Base = LES.Renderer, Iso = LES.Iso = {}, KIT = globalThis.IsoKit, HM = LES.IsoHomes, GR = LES.IsoGround, FAR = 3600; // (FAR: how far roads and rails run on beyond the map, in map pixels)
  const TW = LES.IsoTown, ST = LES.IsoStreet, PE = LES.IsoPeople, PL = LES.IsoPlaces, AIR = LES.IsoAir, SZ = LES.IsoSize, SIG = LES.IsoSigns, EN = LES.IsoEnds, TR = LES.IsoTurn, LD = LES.IsoLand, C_IVORY = '#FFF3DC', BENCH = [-1.2, -2.35, 1.2, 0.8]; // batch B: street things and people
  const INK = '#3B2A1D', KERB = 0.3; // the street is painted 0.3 tiles wider each side, so two cars can pass
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { a = rgb(a); b = rgb(b); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const dim = c => '#' + rgb(c).map((v, i) => Math.round(v * [0.86, 0.785, 0.84][i]).toString(16).padStart(2, '0')).join('');
  const light = c => mix(c, '#FFFBEA', 0.34);

  // ---------------- What stands on a building's plot (plain blocks) ----------------
  // kind: [wall, roof, height in tiles]. Kinds that are not here are flat ground (parks, fields, water).
  const BLOCK = {
    kampung: ['#D9A462', '#D2603F', 2.6], terrace: ['#FFF3DC', '#D2603F', 3.2], flat: ['#F3D9A4', '#C9D3D6', 7.6], condo: ['#A9D6E4', '#2EC4B6', 10.5], bungalow: ['#FFF3DC', '#33466B', 3.6],
    shoplot: ['#FFC94D', '#D2603F', 5], office: ['#8FB9D6', '#33466B', 12], techhub: ['#7FD6CC', '#33466B', 9], bank: ['#C9D3D6', '#33466B', 4.6], bursa: ['#FFF3DC', '#E8503A', 5.4], hq: ['#8FB9D6', '#E8503A', 13],
    mall: ['#FF9440', '#FFF3DC', 6], mamak: ['#E8503A', '#D2603F', 2.4], hawker: ['#6CC24A', '#2E7D4F', 2.6],
    university: ['#E9B08A', '#D2603F', 5], kolej: ['#E9B08A', '#D2603F', 4.4], library: ['#FFF3DC', '#2EC4B6', 3.8], hall: ['#FFC94D', '#2E7D4F', 3.6], school: ['#FFF3DC', '#33466B', 4.2], privschool: ['#FFF3DC', '#2E7D4F', 4.6],
    hospital: ['#FFFFFF', '#E8503A', 6], privhosp: ['#FFFFFF', '#2EC4B6', 7], gym: ['#FF9440', '#33466B', 3.4], factory: ['#C9D3D6', '#8a939a', 4.6], workshop: ['#C9D3D6', '#D2603F', 3], warehouse: ['#B9C4C8', '#33466B', 3.2],
    construction: ['#D9A462', '#FFC94D', 3], welfare: ['#FFF3DC', '#2E7D4F', 3], depot: ['#FFC94D', '#666C75', 3], station: ['#FFF3DC', '#D2603F', 3.6],
    cinema: ['#8E5BA6', '#E8503A', 4.6], karaoke: ['#D85C9A', '#33466B', 3.6], bowling: ['#4C93D9', '#FFF3DC', 3.4], finedine: ['#FFF3DC', '#8E5BA6', 3.4], lounge: ['#33466B', '#D85C9A', 9], spa: ['#BFE3C2', '#2E7D4F', 3.2],
    masjid: ['#FFF3DC', '#2EC4B6', 6], tokong: ['#E8503A', '#FFC94D', 3.8], kuil: ['#FFC94D', '#4C93D9', 4.8], gereja: ['#FFFFFF', '#D2603F', 5],
    police: ['#FFFFFF', '#33466B', 3.8], jail: ['#B9C4C8', '#666C75', 3], court: ['#FFF3DC', '#C9D3D6', 4.6], prison: ['#B9C4C8', '#666C75', 3.6], rehab: ['#BFE3C2', '#666C75', 3.2], townhall: ['#FFF3DC', '#D2603F', 5.6],
    arena: ['#4C93D9', '#FFF3DC', 5], aquatic: ['#A9D6E4', '#33466B', 4], artscentre: ['#D85C9A', '#FFF3DC', 5], gamingcafe: ['#8E5BA6', '#2EC4B6', 3], researchcentre: ['#A9D6E4', '#FFF3DC', 6], memorial: ['#FFF3DC', '#C9D3D6', 4],
  };
  const FLAT = { padang: '#7CCB57', park: '#7ED05A', golf: '#8ADB63', padi: '#A8C84A', lake: '#6EC3DB', forest: '#5FA848', hill: '#74B552', memorial: '#CDE3A8', futsal: '#3FA66B', gym: '#8FCF5F', tennis: '#3F8FB5', bballcourt: '#D98A5B', construction: '#D8B98A', prison: '#C9BFA8', lot: '#B7CF78', mamak: '#EBC9A0', hawker: '#EBC9A0' };
  const ART = kind => (HM.has(kind) ? HM : TW && TW.has(kind) ? TW : PL && PL.has(kind) ? PL : null); // who draws this kind of building (null: still a plain block)
  // The boxes of one building, in tiles: food stalls leave the front half open for tables, a prison has a yard, ...
  function boxes(b) {
    const s = BLOCK[b.kind];
    if ((!s && !(PL && PL.has(b.kind))) || (TW && TW.OPEN.has(b.kind))) return [];
    if (PL && PL.has(b.kind)) { const [x0, y0, x1, y1, h] = PL.at(b); return [{ b, x0, y0, x1, y1, h, kind: b.kind, body: PL.body(b) }]; } // body: its walls, where the plot has a garden or a yard too
    let { x, y, w, h: d } = b;
    if (b.kind === 'mamak' || b.kind === 'hawker') { if (b.side === 'e') { w -= 2; if (b.back) x += 2; } else { d -= 2; if (b.back) y += 2; } }
    else if (b.kind === 'prison') w = 5;
    else if (b.kind === 'construction') { x += w - 5; w = 4; d = 2; }
    else if (b.kind === 'memorial') { x += w / 2 - 0.6; y += d / 2 - 0.6; w = d = 1.2; }
    return [{ b, x0: x, y0: y, x1: x + w, y1: y + d, h: ART(b.kind) ? ART(b.kind).height(b) : s[2], kind: b.kind }];
  }

  // ---------------- Little pictures (sprites), kept per zoom step ----------------
  const LV = [0.125, 0.18, 0.25, 0.35, 0.5, 0.71, 1, 1.41, 2, 2.83, 4, 5.66, 8];
  const level = s => { for (let i = 0; i < LV.length; i++) if (LV[i] >= s * 0.84) return i; return LV.length - 1; };
  const pt = (x, y, z) => [x - y, (x + y) / 2 - (z || 0)];
  function poly(g, p, fill, line) { g.beginPath(); for (const q of p) g.lineTo(q[0], q[1]); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = INK; g.lineWidth = line; g.lineJoin = 'round'; g.stroke(); } }
  // A block with its near corner of the plan at 0,0: w along x, d along y, h high. e = the night-lights layer.
  function block(g, e, w, d, h, o) {
    const S = (u, v) => pt(u, d, v), E = (u, v) => pt(w, d - u, v), top = [pt(0, 0, h), pt(w, 0, h), pt(w, d, h), pt(0, d, h)];
    poly(g, [S(0, 0), S(w, 0), S(w, h), S(0, h)], o.wall, 0.05);
    poly(g, [E(0, 0), E(d, 0), E(d, h), E(0, h)], dim(o.wall), 0.05);
    poly(g, top, light(o.roof), 0.05);
    poly(g, [pt(0.35, 0.35, h), pt(w - 0.35, 0.35, h), pt(w - 0.35, d - 0.35, h), pt(0.35, d - 0.35, h)], o.snow ? '#F4F8FB' : o.roof);
    if (o.plain) return;
    const n = Math.max(1, Math.floor((h - 0.5) / 1.6)), fl = (h - 0.4) / n;
    for (const [W, len, side] of [[S, w, 's'], [E, d, 'e']]) {
      const cols = Math.max(1, Math.floor(len / 1.25)), step = len / cols;
      for (let r = 0; r < n; r++) for (let c = 0; c < cols; c++) {
        const u = c * step + step / 2 - 0.27, v = r * fl + 0.55, isDoor = r === 0 && o.side === side && c === Math.floor(cols / 2), q = [W(u, v), W(u + 0.54, v), W(u + 0.54, v + 0.75), W(u, v + 0.75)];
        if (isDoor) { poly(g, [W(len / 2 - 0.42, 0), W(len / 2 + 0.42, 0), W(len / 2 + 0.42, 1.5), W(len / 2 - 0.42, 1.5)], '#8A4B2E', 0.04); continue; }
        if (r === 0 && o.side === side && Math.abs(u + 0.27 - len / 2) < 0.75) continue;
        poly(g, q, side === 's' ? '#CFEAF2' : '#8FBCCB');
        if (hash(o.seed * 131 + r * 17 + c * 7 + (side === 's' ? 3 : 0)) % 100 < 46) poly(e, q, side === 's' ? '#FFD97A' : '#F2B85C');
      }
    }
  }
  const treeLook = { green: ['#4FA24A', '#6CC24A'], palm: '#3E9B57' };
  const SHAPE = { // name: [box around it in tiles: left, top, right, bottom], draw(g, lights, options)
    rain: [[-2.6, -5.2, 2.6, 0.6], (g, e, o) => { poly(g, [[-0.16, 0], [0.16, 0], [0.1, -2], [-0.1, -2]], '#8A5A3A', 0.05); const c = o.tree || treeLook.green; for (const [x, y, r, k] of [[-0.9, -2.5, 1.25, 0], [0.95, -2.4, 1.15, 0], [0, -3.3, 1.5, 0], [-0.3, -3.6, 0.95, 1]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.82, 0, 0, TAU); if (!k) { g.strokeStyle = INK; g.lineWidth = 0.1; g.stroke(); } } for (const [x, y, r, k] of [[-0.9, -2.5, 1.25, 0], [0.95, -2.4, 1.15, 0], [0, -3.3, 1.5, 0], [-0.4, -3.6, 0.95, 1]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.82, 0, 0, TAU); g.fillStyle = o.snow && k ? '#F4F8FB' : c[k]; g.fill(); } }],
    palm: [[-1.8, -4.9, 1.8, 0.5], (g, e, o) => { poly(g, [[-0.12, 0], [0.12, 0], [0.22, -3.6], [0.06, -3.6]], '#B98552', 0.05); for (let i = 0; i < 7; i++) { const a = -Math.PI + i / 6 * Math.PI, x = 0.14 + Math.cos(a) * 1.45, y = -3.7 + Math.sin(a) * 0.95 + 0.42; g.beginPath(); g.moveTo(0.14, -3.75); g.quadraticCurveTo(0.14 + Math.cos(a) * 0.9, -4.1 + Math.sin(a) * 0.7, x, y); g.strokeStyle = INK; g.lineWidth = 0.36; g.lineCap = 'round'; g.stroke(); g.strokeStyle = o.snow ? '#DDEBE4' : treeLook.palm; g.lineWidth = 0.27; g.stroke(); } }],
    bush: [[-0.8, -0.9, 0.8, 0.4], (g, e, o) => { g.beginPath(); g.ellipse(0, -0.25, 0.6, 0.42, 0, 0, TAU); g.strokeStyle = INK; g.lineWidth = 0.09; g.stroke(); g.fillStyle = o.snow ? '#EAF2EE' : treeLook.green[1]; g.fill(); }],
    lamp: [[-2.2, -3.6, 2.2, 1.2], (g, e) => { poly(g, [[-0.06, 0], [0.06, 0], [0.05, -3], [-0.05, -3]], '#2E7D4F', 0.04); g.beginPath(); g.arc(0, -3.1, 0.17, 0, TAU); g.fillStyle = '#FFF3DC'; g.fill(); g.lineWidth = 0.05; g.strokeStyle = INK; g.stroke(); const r = e.createRadialGradient(0, 0, 0, 0, 0, 2); r.addColorStop(0, 'rgba(255,190,95,.75)'); r.addColorStop(1, 'rgba(255,170,80,0)'); e.save(); e.scale(1, 0.55); e.fillStyle = r; e.fillRect(-2.2, -2.2, 4.4, 4.4); e.restore(); e.beginPath(); e.arc(0, -3.1, 0.2, 0, TAU); e.fillStyle = '#FFF0B8'; e.fill(); }],
    stop: [[-1, -2.5, 1, 0.5], (g, e, o) => { poly(g, [[-0.05, 0], [0.05, 0], [0.05, -2.1], [-0.05, -2.1]], '#666C75', 0.04); poly(g, [[-0.42, -2.3], [0.42, -2.3], [0.42, -1.6], [-0.42, -1.6]], o.col, 0.05); poly(g, [[-0.26, -2.1], [0.26, -2.1], [0.26, -1.85], [-0.26, -1.85]], '#FFF3DC'); }],
    signal: [[-0.5, -2.6, 0.5, 0.3], (g, e, o) => { poly(g, [[-0.05, 0], [0.05, 0], [0.05, -1.4], [-0.05, -1.4]], '#3a3f47'); poly(g, [[-0.2, -1.3], [0.2, -1.3], [0.2, -2.4], [-0.2, -2.4]], '#23272e', 0.04); [['red', '#ff4d4d', -2.18], ['amber', '#ffbe0b', -1.85], ['green', '#57d38c', -1.52]].forEach(([k, c, y]) => { g.beginPath(); g.arc(0, y, 0.12, 0, TAU); g.fillStyle = o.on === k ? c : '#4a4f57'; g.fill(); if (o.on === k) { e.beginPath(); e.arc(0, y, 0.16, 0, TAU); e.fillStyle = c; e.fill(); } }); }],
    // A person: a plain peg for now (shirt, skin and hair colours are theirs).
    peg: [[-0.7, -2.1, 0.7, 0.35], (g, e, o) => {
      const k = { baby: 0.42, child: 0.68, elder: 0.93 }[o.group] || 1, sit = o.sit ? 0.35 : 0;
      g.beginPath(); g.ellipse(0.1, 0, 0.36 * k, 0.15 * k, 0, 0, TAU); g.fillStyle = 'rgba(74,47,107,.3)'; g.fill();
      g.save(); g.scale(k, k); g.translate(0, sit);
      const body = (x0, x1, y0, y1, r, c) => { g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, r); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.055; g.stroke(); };
      if (!o.sit) body(-0.2, 0.2, -0.55, 0, 0.08, o.legs);
      body(-0.29, 0.29, -1.08, -0.45, 0.2, o.top);
      g.beginPath(); g.arc(0, -1.3, 0.3, 0, TAU); g.fillStyle = o.skin; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.055; g.stroke();
      g.beginPath(); g.arc(0, -1.33, 0.3, Math.PI * 1.02, Math.PI * 1.98); g.fillStyle = o.hair; g.fill();
      g.restore();
    }],
    // Vehicles: one block and a cabin, lengthways along x or y.
    car: [[-2.7, -3.2, 2.7, 1.7], (g, e, o) => {
      const L = o.len || 2, W = o.wid || 0.95, H = o.high || 0.62, part = (a0, a1, z0, z1, wall, roof) => {
        const f = o.axis === 'x' ? (u, v, z) => pt(u - L / 2, v - W / 2, z) : (u, v, z) => pt(v - W / 2, u - L / 2, z), s = o.axis === 'x';
        const long = [f(a0, W, z0), f(a1, W, z0), f(a1, W, z1), f(a0, W, z1)], end = [f(a1, 0, z0), f(a1, W, z0), f(a1, W, z1), f(a1, 0, z1)];
        poly(g, long, s ? wall : dim(wall), 0.045); poly(g, end, s ? dim(wall) : wall, 0.045); poly(g, [f(a0, 0, z1), f(a1, 0, z1), f(a1, W, z1), f(a0, W, z1)], roof, 0.045);
        return f;
      };
      const q = pt(0, 0, 0); g.beginPath(); g.ellipse(q[0] + 0.1, q[1] + 0.02, L * 0.75, L * 0.38, 0, 0, TAU); g.fillStyle = 'rgba(74,47,107,.22)'; g.fill();
      if (o.kind === 'bike') { part(0, L, 0.1, 0.5, '#2b2d42', '#44475a'); const c = pt(0, 0, 0.5); g.beginPath(); g.roundRect(c[0] - 0.24, c[1] - 0.75, 0.48, 0.8, 0.18); g.fillStyle = o.col; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.05; g.stroke(); g.beginPath(); g.arc(c[0], c[1] - 0.95, 0.27, 0, TAU); g.fillStyle = '#E8503A'; g.fill(); g.stroke(); return; }
      if (o.kind === 'bus' || o.kind === 'train') { const f = part(0, L, 0.2, H, o.col, light(o.col)); const n = Math.round(L / 0.75); for (let i = 0; i < n; i++) { const a = (i + 0.2) * L / n, b = (i + 0.8) * L / n; poly(g, [f(a, W, H * 0.5), f(b, W, H * 0.5), f(b, W, H * 0.85), f(a, W, H * 0.85)], '#CFEAF2'); poly(e, [f(a, W, H * 0.5), f(b, W, H * 0.5), f(b, W, H * 0.85), f(a, W, H * 0.85)], '#FFE9A8'); } return; }
      part(0, L, 0.15, H, o.col, light(o.col));
      const f = part(L * 0.22, L * 0.72, H, H + 0.42, '#A9D6E4', light(o.col));
      if (o.band) poly(g, [f(0, W, 0.3), f(L, W, 0.3), f(L, W, 0.45), f(0, W, 0.45)], '#33466B');
      if (o.siren) { const c = pt(0, 0, H + 0.5); g.beginPath(); g.arc(c[0], c[1], 0.15, 0, TAU); g.fillStyle = o.siren === 1 ? '#E8503A' : '#3a86ff'; g.fill(); }
      const lamp = f(o.dir > 0 ? L : 0, W * 0.5, 0.35); e.beginPath(); e.arc(lamp[0], lamp[1], 0.3, 0, TAU); e.fillStyle = 'rgba(255,240,184,.8)'; e.fill();
    }],
  };
  class Sprites {
    constructor() { this.m = new Map(); this.bytes = 0; this.cap = 24e6; this.night = false; const c = document.createElement('canvas'); c.width = c.height = 1; this.none = c.getContext('2d'); }
    // The picture of a thing at a zoom step; made the first time it is needed, the least used ones dropped at the cap.
    // ink = a kit drawing: it gets the shared outer ink line, and its lights are cut where something stands before them.
    // under = what lies beneath the ink line (the shadow of something that moves).
    get(key, lv, box, draw, ink, under) {
      const k = `${key}|${lv}`; let s = this.m.get(k);
      if (s) { this.m.delete(k); this.m.set(k, s); if (this.night && !s.lit) this.light(s, draw, ink); return s; }
      while (lv > 0 && (box[2] - box[0]) * (box[3] - box[1]) * (LV[lv] * T) ** 2 > 1.3e6) lv--; // a very big building is a little softer up close
      const u = LV[lv] * T, W = Math.ceil((box[2] - box[0]) * u) + 2, H = Math.ceil((box[3] - box[1]) * u) + 2, img = document.createElement('canvas');
      img.width = W; img.height = H;
      const g = img.getContext('2d'); g.setTransform(u, 0, 0, u, 1 - box[0] * u, 1 - box[1] * u);
      g.glass = []; draw(g, this.none);
      if (ink) this.line(img, g, W, H, u * (ink === true ? 1 : ink));
      if (under) { g.setTransform(u, 0, 0, u, 1 - box[0] * u, 1 - box[1] * u); g.globalCompositeOperation = 'destination-over'; under(g); g.globalCompositeOperation = 'source-over'; }
      s = { img, lit: null, ax: 1 / u - box[0], ay: 1 / u - box[1], w: W / u, h: H / u, bytes: W * H * 4, u }; // (in tiles)
      this.m.set(k, s); this.bytes += s.bytes;
      if (this.night) this.light(s, draw, ink);
      while (this.bytes > this.cap && this.m.size > 1) { const [k0, s0] = this.m.entries().next().value; this.m.delete(k0); this.bytes -= s0.bytes; s0.img.width = 0; if (s0.lit) s0.lit.width = 0; }
      return s;
    }
    // The night half, half as sharp: the thing in black with its lights on top. Added onto the dark town, black changes
    // nothing, but it does cover the lights of whatever stands behind it.
    line(img, g, W, H, u) {
      const name = W * H < 60000 ? '_tmp0' : '_tmp', c = this[name] || (this[name] = document.createElement('canvas')), r = KIT.OUT * u, n = r < 0.5 ? 6 : r < 1.2 ? 8 : 12; // (a small one for people: wiping a big one is slow)
      if (c.width < W || c.height < H) { c.width = Math.max(c.width, W); c.height = Math.max(c.height, H); }
      const q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'copy'; q.drawImage(img, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = INK; q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'source-over';
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); for (const p of g.glass || []) { g.beginPath(); g.rect(0, 0, W, H); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.clip('evenodd'); } // (see-through parts keep the town behind them)
      g.globalCompositeOperation = 'destination-over'; for (let i = 0; i < n; i++) g.drawImage(c, 0, 0, W, H, Math.cos(i / n * TAU) * r, Math.sin(i / n * TAU) * r, W, H); g.restore();
    }
    light(s, draw, ink) {
      const c = document.createElement('canvas'), e = c.getContext('2d'), W = s.img.width, H = s.img.height, k = s.u / 2;
      c.width = Math.ceil(W / 2); c.height = Math.ceil(H / 2);
      e.drawImage(s.img, 0, 0, W / 2, H / 2); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#000'; e.fillRect(0, 0, c.width, c.height); e.globalCompositeOperation = 'source-over';
      e.setTransform(k, 0, 0, k, s.ax * k, s.ay * k);
      if (ink) { // the kit rubs out a light behind whatever it paints later, so its lights get their own layer first
        const c2 = document.createElement('canvas'), e2 = c2.getContext('2d'), n = this.none; c2.width = c.width; c2.height = c.height; e2.setTransform(e.getTransform()); n.setTransform(e.getTransform());
        n.lightLayer = e2; draw(n, e2); n.lightLayer = null; e.setTransform(1, 0, 0, 1, 0, 0); e.drawImage(c2, 0, 0);
      } else draw(this.none, e);
      s.lit = c; s.bytes += c.width * c.height * 4; this.bytes += c.width * c.height * 4;
    }
    has(key, lv) { return this.m.has(`${key}|${lv}`); }
    near(key, lv) { for (let d = 1; d < 8; d++) for (const l of [lv - d, lv + d]) { const s = this.m.get(`${key}|${l}`); if (s && (s.lit || !this.night)) return s; } return null; }
    shape(name, lv, o, key) { const S = SHAPE[name]; return this.get(`${name}|${key}`, lv, S[0], (g, e) => S[1](g, e, o)); }
    clear() { this.m.clear(); this.bytes = 0; }
  }

  // ---------------- The standing things of a town, sorted back to front once ----------------
  // How wide a road is at a point (half, in map pixels).
  Iso.roadHalf = function (town, h, c, at) {
    if (!town.real) return T;
    if (!town._isoSegs) { const m = new Map(); for (const s of town.real.segs) { const k = (s.h ? 'h' : 'v') + ((s.h ? s.y : s.x) + s.rw / 2) * T; if (!m.has(k)) m.set(k, []); m.get(k).push(s); } Object.defineProperty(town, '_isoSegs', { value: m, enumerable: false, configurable: true }); }
    for (const s of town._isoSegs.get((h ? 'h' : 'v') + c) || []) { const a = (s.h ? s.x : s.y) * T; if (at >= a && at <= a + s.len * T) return s.rw * T / 2; }
    return T;
  };
  Iso.stopAt = (town, q) => ({ x: q.x + Iso.roadHalf(town, false, q.x, q.y) + 1.1 * T, y: q.y - Iso.roadHalf(town, true, q.y, q.x) - 0.65 * T });
  const inFront = (a, x, y) => x <= a.x0 + 1e-6 || y <= a.y0 + 1e-6; // is block a nearer to the camera than the point x, y?
  // The plant drawn for a tree or bush of the map: the same place always gets the same one, to suit the country.
  const PLANT = { rain: 4, palm: 4.6, pine: 4.3, banana: 3.1, bamboo: 3.9, bush: 0.7, hibiscus: 1.2 };
  const CROWN = { rain: 2.2, palm: 1.8, pine: 1.3, banana: 1.4, bamboo: 1.2, bush: 0.5, hibiscus: 0.5 }; if (LD) { Object.assign(PLANT, LD.TREES); for (const k in LD.TREES) CROWN[k] = LD.CROWNS[k]; } // how far a crown reaches beyond the trunk on screen
  Iso.plantOf = function (town, kind, x, y, wild) {
    const h = hash(Math.round(x * 100) * 31 + Math.round(y * 100) * 17), cold = ['uk', 'us', 'cn'].includes(LES.Countries.active), own = LD && ST && LD.tree(kind, h, wild);
    if (!ST) return kind;
    if (own) return own;
    if (kind === 'rain') return cold ? (h % 3 === 0 ? 'pine' : 'rain') : wild && h % 6 === 0 ? 'bamboo' : 'rain';
    if (kind === 'palm') return !cold && !wild && h % 3 === 0 ? 'banana' : 'palm';
    return kind === 'bush' && h % 3 === 0 && !cold ? 'hibiscus' : kind;
  };
  const own = b => PL && (PL.has(b.kind) || PL.land(b)); // batch D draws the whole plot
  const back = (b, draw) => (!b.back ? draw : (g, e) => { KIT.back = true; try { draw(g, e); } finally { KIT.back = false; } }); // seen from behind
  class Scene {
    constructor(town) {
      const it = this.items = [], paths = GR.paths(town), grid = this.grid = GR.grid(town, paths), ends = this.ends = EN ? EN.of(town, grid) : [], size = this.size = SZ ? SZ.plan(town, grid, paths) : new Map(), yards = GR.yards(town, grid, paths);
      this.marks = yards.marks;
      // Open land beyond the last plots (Real towns): woods, oil palm and padi fields, drawn like the empty plots of the town.
      this.extra = ((town.real && town.real.open) || []).flatMap((o, i) => (o.wild === 'padi' ? [0, 1].map(k => ({ id: -1000 - i * 2 - k, kind: 'padi', x: o.px + 1, y: o.py + 0.5 + k * 5, w: 12, h: 5 })) : [{ id: -1000 - i * 2, kind: 'lot', block: o, x: o.px, y: o.py, w: o.pw, h: o.ph }]));
      for (const b of town.buildings) this.stand(b);
      for (const b of this.extra) this.stand(b);
      const near = it.filter(a => a.art === 'part'), solid = it.filter(a => a.b).map(a => { const q = (a.body || [a.x0, a.y0, a.x1, a.y1]).slice(0, 4); q.m = a.s ? 0.4 : 0; return q; });
      // A bigger house takes a strip of its yard: what stood in that strip moves out with the wall, or is left away.
      const inside = (x0, y0, x1, y1) => solid.find(s => x0 < s[2] && x1 > s[0] && y0 < s[3] && y1 > s[1]), room = q => {
        if (q.fence) { const h = q.axis === 'x', at = h ? q.y : q.x; for (const s of solid) { const lo = h ? s[1] : s[0], hi = h ? s[3] : s[2], from = h ? s[0] : s[1], to = h ? s[2] : s[3]; if (at + 0.06 <= lo || at - 0.06 >= hi) continue; const a = h ? q.x : q.y, e = a + q.len; if (e <= from || a >= to) continue; const l = from - a, r = e - to, keep = Math.floor(Math.max(l, r) * 4) / 4; if (keep < 0.5) return null; q = Object.assign({}, q, { len: keep }); if (r > l) q[h ? 'x' : 'y'] = e - keep; } return q; }
        let s = inside(q.x - q.rx, q.y - q.r, q.x + q.rx, q.y + q.r); if (!s) return q;
        const dx = q.x < (s[0] + s[2]) / 2 ? s[0] - q.x - q.rx - 0.04 : s[2] - q.x + q.rx + 0.04, dy = q.y < (s[1] + s[3]) / 2 ? s[1] - q.y - q.r - 0.04 : s[3] - q.y + q.r + 0.04, n = Object.assign({}, q); if (Math.abs(dx) < Math.abs(dy)) n.x += dx; else n.y += dy;
        return inside(n.x - n.rx, n.y - n.r, n.x + n.rx, n.y + n.r) || it.some(a => a.art === 'fence' && n.x - n.rx < a.x1 && n.x + n.rx > a.x0 && n.y - n.r < a.y1 && n.y + n.r > a.y0) ? null : n;
      };
      for (const o of [...yards.items.filter(q => q.fence), ...yards.items.filter(q => !q.fence)]) { // fences and what stands in the yards
        const q = room(o); if (!q) continue;
        if (q.fence) { const X = q.axis === 'x' ? q.len : 0, Y = q.axis === 'x' ? 0 : q.len; it.push({ art: 'fence', q, x: q.x, y: q.y, x0: q.x - (X ? 0 : 0.05), y0: q.y + (Y ? 0.06 : -0.05), x1: q.x + (X || 0.05), y1: q.y + (Y ? Y - 0.06 : 0.05), h: q.h, kind: 'fence', run: [q.fence, q.axis, q.len], thin: q.fence === 'mesh' || q.fence === 'chain', key: `fence|${q.fence}|${q.axis}|${q.len}`, box: [-Y - 0.4, -q.h - 0.35, X + 0.4, (X + Y) / 2 + 0.35], draw: (g, e) => HM.fence(g, e, q.fence, q.axis, q.len) }); }
        else it.push({ art: 'yard', x: q.x, y: q.y, x0: q.x - q.rx, y0: q.y - q.r, x1: q.x + q.rx, y1: q.y + q.r, h: q.h, kind: 'yard', key: `yard|${q.yard}|${q.v}`, box: HM.YARD[q.yard][0], draw: (g, e) => HM.YARD[q.yard][1](g, q, e) });
      }
      const add = (kind, x, y, h, r, o) => (kind !== 'lamp' || !inside(x - r, y - r, x + r, y + r)) && it.push({ shape: kind, x, y, x0: x - r, y0: y - r, x1: x + r, y1: y + r, h, kind, o: o || {} });
      const P0 = town.real, trees = P0 && P0.trees ? P0.trees : [];
      for (const [k, x, y] of trees) if (!LES.townBlockBuilt(town, x, y) && !near.some(a => x > a.x0 - 0.9 && x < a.x1 + 0.9 && y > a.y0 - 0.9 && y < a.y1 + 0.9) && !solid.some(q => x > q[0] - q.m && x < q[2] + q.m && y > q[1] - q.m && y < q[3] + q.m) && !ends.some(q => q.R && Math.hypot(x - q.cx, y - q.cy) < q.R + 0.9)) { const v = Iso.plantOf(town, k, x, y); add(v, x, y, PLANT[v], k === 'bush' ? 0.3 : 0.25); }
      for (const b of town.buildings) { // woods, parks and hills get trees by a fixed pattern
        const n = own(b) ? 0 : b.kind === 'forest' || (b.kind === 'lot' && !b.built && b.block.wild === 'forest') ? 26 : b.kind === 'hill' ? 12 : b.kind === 'park' && !b.decor ? 7 : b.kind === 'golf' ? 6 : b.kind === 'lot' && !b.built ? 9 : 0;
        for (let i = 0; i < n; i++) { const a = hash(b.id * 97 + i * 7 + 1), x = b.x + 0.7 + (a % 1000) / 1000 * (b.w - 1.4), y = b.y + 0.7 + ((a >>> 12) % 1000) / 1000 * (b.h - 1.4), edge = Math.min(x - b.x, b.x + b.w - x, y - b.y, b.y + b.h - y); if ((b.kind === 'park' || b.kind === 'golf') && edge > 1.8) continue; const v = Iso.plantOf(town, b.kind === 'lot' && b.block.wild === 'palm' ? 'palm' : b.kind === 'lot' && b.block.wild === 'scrub' ? 'bush' : i % 5 === 4 ? 'bush' : 'rain', x, y, b.kind === 'forest' || b.kind === 'lot'); add(v, x, y, PLANT[v], 0.25); }
      }
      for (const q of LES.roadPieces(town).pieces) { // street lamps, on the pavement on the far side of the street
        const len = q.len / T, x = q.x / T, y = q.y / T;
        for (let k = 3.5; k < len - 1.5; k += 7) q.h ? add('lamp', x + k, y - 0.42, 3, 0.1) : add('lamp', x - 0.42, y + k, 3, 0.1);
        if (q.bridge) for (const yy of [y - 0.95, y + (q.rw || 2) + 0.95]) { const X = q.bridge.x0 - 0.5, L = Math.round((q.bridge.x1 + 0.5 - X) * 4) / 4; it.push({ art: 'fence', x: X, y: yy, x0: X, y0: yy - 0.05, x1: X + L, y1: yy + 0.05, h: 0.75, kind: 'rail', run: ['bridge', 'x', L], key: `fence|bridge|x|${L}`, box: [-0.4, -1.1, L + 0.4, L / 2 + 0.35], draw: (g, e) => HM.fence(g, e, 'bridge', 'x', L) }); }
      }
      for (const b of town.buildings) if (EN && (b.kind === 'rail' || b.rail)) { const x = b.x + b.w - 0.15, y = b.y + 0.2; it.push(Object.assign({ art: 'end', kind: 'end', x, y, x0: x - 0.1, y0: y, x1: x + 0.1, y1: y + 1.6, h: 0.9, run: ['closed', 'y', 1.6] }, EN.board(1.6, 'y'))); } // the end of the rails
      if (EN) { const E = EN.things(town, ends, grid); const clear = q => !it.some(a => a.x0 < q.x1 + 0.2 && a.x1 > q.x0 - 0.2 && a.y0 < q.y1 + 0.2 && a.y1 > q.y0 - 0.2), move = (q, d) => (q.h0 ? Object.assign({}, q, { x: q.x + d, x0: q.x0 + d, x1: q.x1 + d }) : Object.assign({}, q, { y: q.y + d, y0: q.y0 + d, y1: q.y1 + d })); for (const q of E.out) { const p = (q.sign ? [0, 0.8, -0.8, 1.6] : [0]).map(d => move(q, d)).find(clear); if (p) it.push(Object.assign({ art: 'end', kind: 'end' }, p)); } for (const [x, y] of E.plant) add('bush', x, y, PLANT.bush, 0.3); } // road ends
      const seen = new Set();
      for (const l of town.busLines || []) for (const s of l.stops) { const q = Iso.stopAt(town, s.pt), k = `${q.x}|${q.y}`; if (seen.has(k)) continue; seen.add(k); add('stop', q.x / T, q.y / T - 0.3, 2.3, 0.1, { col: l.colour }); }
      this.places(town, add);
      this.furnish(town, add, grid);
      this.town = town; this.W = town.W; this.H = town.H; this.rot = 0;
      this.finish();
    }
    // The boxes of a building, and what stands apart on its plot.
    stand(b) {
      const it = this.items; it.push(...this.boxes(b)); if (!own(b)) return;
      const f = this.size.get(b.id) || { s: 1, ox: 0, oy: 0 }, X = v => f.ox + v * f.s, Y = v => f.oy + v * f.s; // (a bigger building: its gate, trees and flags move out with it)
      for (const q of PL.parts(b)) it.push({ art: 'part', s: f.s, x: X(q.x0), y: Y(q.y0), x0: X(q.x0), y0: Y(q.y0), x1: X(q.x1), y1: Y(q.y1), h: q.h * f.s, kind: 'part', place: true, thin: q.thin, wide: q.wide && q.wide * f.s, of: b.id, key: q.key, box: q.box, draw: back(b, (g, e) => q.draw(g, e, Iso.look)) });
    }
    at(b) { return this.tb ? this.tb.get(b.id) || b : b; } // the building as this side of the town sees it
    finish() {
      for (const a of this.items) { a.l = a.x0 - a.y1; a.r = a.x1 - a.y0; a.t = (a.x0 + a.y0) / 2 - a.h; a.b0 = (a.x1 + a.y1) / 2; a.m = (a.x0 + a.x1 + a.y0 + a.y1) / 2; const m = CROWN[a.shape]; if (m) { a.l -= m; a.r += m; } if (a.wide) { a.l -= a.wide; a.r += a.wide; } }
      this.sort();
      this.slots = new Int32Array(this.W * this.H).fill(-1);
    }
    // The box of a building as it is drawn: a little bigger than its plot, where there is room (js/render/iso-size.js).
    boxes(b) { b = this.at(b); const f = this.size.get(b.id); return f ? boxes(b).map(a => SZ.big(a, f)) : boxes(b); }
    // What stands on open places: goals, swings, tables, flags. A tree in the way is left out.
    places(town, add) {
      if (!TW) return;
      const it = this.items;
      for (const b of town.buildings) {
        const mine = []; TW.fittings(b, (kind, x, y, o) => { const [rx, ry, h] = TW.SIZES[kind]; add(kind, x, y, h, rx, o); const a = it[it.length - 1]; a.y0 = y - ry; a.y1 = y + ry; a.place = true; mine.push(a); }, Iso.seats);
        if (b.kind === 'futsal') for (const [axis, x, y, len] of [['x', b.x, b.y, b.w], ['y', b.x, b.y, b.h], ['y', b.x + b.w, b.y, b.h], ['x', b.x, b.y + b.h, b.w / 2 - 1], ['x', b.x + b.w / 2 + 1, b.y + b.h, b.w / 2 - 1]]) { const X = axis === 'x' ? len : 0, Y = axis === 'x' ? 0 : len; it.push({ art: 'fence', x, y, x0: x - (X ? 0 : 0.05), y0: y + (Y ? 0.06 : -0.05), x1: x + (X || 0.05), y1: y + (Y ? Y - 0.06 : 0.05), h: 1.1, kind: 'fence', run: ['chain', axis, len], thin: true, key: `fence|chain|${axis}|${len}`, box: [-Y - 0.4, -1.45, X + 0.4, (X + Y) / 2 + 0.35], draw: (g, e) => HM.fence(g, e, 'chain', axis, len) }); }
        const near = b.kind === 'park' ? 1.8 : 0.35; // (nor right in front of the swings and the fountain)
        if (mine.length) for (let i = it.length - 1; i >= 0; i--) { const a = it[i]; if (CROWN[a.shape] && !a.place && mine.some(m => a.x > m.x0 - 0.35 && a.x < m.x1 + near && a.y > m.y0 - 0.35 && a.y < m.y1 + near)) it.splice(i, 1); }
      }
    }
    // Benches, bins, stalls and the like, between the street lamps, wherever the pavement is free.
    furnish(town, add, grid) {
      if (!ST) return;
      const it = this.items, big = it.filter(a => a.kind !== 'fence'), W = town.W, near = (x, y) => { let best = 7, k = 'home'; for (const b of town.buildings) { if (b.kind !== 'shoplot' && b.kind !== 'mall' && b.kind !== 'factory' && b.kind !== 'warehouse') continue; const d = Math.max(b.x - x, x - b.x - b.w, b.y - y, y - b.y - b.h); if (d < best) { best = d; k = b.kind === 'factory' || b.kind === 'warehouse' ? 'work' : 'shop'; } } return k; };
      const segs = town.real && town.real.segs;
      for (const q of LES.roadPieces(town).pieces) {
        if (q.bridge || (segs && segs[q.h ? q.j : q.c] && segs[q.h ? q.j : q.c].lane)) continue;
        const len = q.len / T, x = q.x / T, y = q.y / T;
        for (let k = 5.4, i = 0; k < len - 1.6; k += 7, i++) {
          const h = hash(Math.round(x * 91 + y * 57 + k * 13)); if (h % 4 === 0) continue;
          const X = q.h ? x + k : x - 0.72, Y = q.h ? y - 0.72 : y + k, k0 = ST.along(q, i, near(X, Y), h >>> 4), kind = k0 === 'hibiscus' ? Iso.plantOf(town, 'bush', X, Y) : k0, r = ST.SIZE[kind] || 0.2, d = Math.min(r, 0.25);
          if (grid[Math.floor(Y) * W + Math.floor(X)] !== 2) continue;
          if (big.some(a => X + r + 0.12 > a.x0 && X - r - 0.12 < a.x1 && Y + d + 0.12 > a.y0 && Y - d - 0.12 < a.y1)) continue;
          add(kind, X, Y, ST.TALL[kind] || 0.9, d, { v: h >>> 9 & 7 }); const a = it[it.length - 1]; a.x0 = X - r; a.x1 = X + r; a.prop = true; big.push(a);
        }
      }
    }
    // Back to front: whatever overlaps on screen is put in the right order (a list of "a before b", walked from the back).
    sort() {
      const it = this.items.sort((a, b) => a.l - b.l), n = it.length, next = it.map(() => []), wait = new Int32Array(n);
      const behind = (f, o) => { const x = (o.x0 + o.x1) / 2, y = (o.y0 + o.y1) / 2; return Math.max(f.x0, Math.min(f.x1, x)) + Math.max(f.y0, Math.min(f.y1, y)) < x + y; }; // a fence is long and thin: its nearest point counts
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n && it[j].l < it[i].r; j++) {
        const a = it[i], b = it[j];
        if (a.t >= b.b0 || b.t >= a.b0) continue;
        const ab = a.x1 <= b.x0 + 1e-6 || a.y1 <= b.y0 + 1e-6, ba = b.x1 <= a.x0 + 1e-6 || b.y1 <= a.y0 + 1e-6, first = ab === ba ? (a.art === 'fence' ? behind(a, b) : b.art === 'fence' ? !behind(b, a) : a.m <= b.m) : ab;
        if (first) { next[i].push(j); wait[j]++; } else { next[j].push(i); wait[i]++; }
      }
      const out = [], done = new Uint8Array(n), heap = []; // a small heap: the farthest back first
      const less = (a, b) => it[a].m < it[b].m;
      const push = v => { heap.push(v); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (!less(heap[i], heap[p])) break; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };
      const pop = () => { const v = heap[0], e = heap.pop(); if (heap.length) { heap[0] = e; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && less(heap[c + 1], heap[c])) c++; if (!less(heap[c], heap[i])) break; [heap[i], heap[c]] = [heap[c], heap[i]]; i = c; } } return v; };
      for (let i = 0; i < n; i++) if (!wait[i]) push(i);
      this.loops = 0;
      while (out.length < n) {
        if (!heap.length) { let best = -1; for (let i = 0; i < n; i++) if (!done[i] && wait[i] > 0 && (best < 0 || less(i, best))) best = i; wait[best] = 0; this.loops++; push(best); } // three blocks in a ring: break it at the back
        const i = pop();
        if (done[i]) continue;
        done[i] = 1; out.push(it[i]);
        for (const j of next[i]) if (!done[j] && --wait[j] === 0) push(j);
      }
      this.items = out;
      out.forEach((a, i) => { a.i = i; });
    }
    // Where someone standing at a map position comes in that order: just before the first thing nearer to the camera.
    slot(x, y) {
      x /= T; y /= T;
      const { W, H } = this, tx = Math.floor(x), ty = Math.floor(y), ok = tx >= 0 && ty >= 0 && tx < W && ty < H, k = ty * W + tx;
      if (ok && this.slots[k] >= 0) return this.slots[k];
      const cx = tx + 0.5, cy = ty + 0.5, u = cx - cy, v = (cx + cy) / 2;
      let r = this.items.length;
      for (const a of this.items) if (a.l < u + 1 && a.r > u - 1 && a.b0 > v - 2 && a.t < v + 0.5 && inFront(a, cx, cy)) { r = a.i; break; }
      if (ok) this.slots[k] = r;
      return r;
    }
  }
  LES.townBlockBuilt = (town, x, y) => { const b = LES.townBlockAt(town, x, y); return !!(b && b.code !== 'L' && town.lots.some(id => town.buildings[id].block === b)); }; // trees on a plot go when it is built on

  // ---------------- The ground, painted once into pieces ----------------
  const CH = 512;
  class Ground {
    constructor() { this.m = new Map(); this.cap = 40; }
    setTown(town, version, rot) { this.town = town; this.version = version; this.rot = rot || 0; this.reset(); }
    reset() { for (const c of this.m.values()) c.width = 0; this.m.clear(); this.over = null; this.look = null; }
    refresh() {}
    get theme() {
      if (this.look) return this.look;
      const day = LES_DAY(), season = LES.Ambience.season(day), snow = LES.Ambience.snowCover(day) > 0;
      return this.look = { snow, season, month: monthOf(day), grass: snow ? '#E8EFF2' : season === 'autumn' ? '#B9C25C' : season === 'winter' ? '#A9B87C' : '#8FCF5F', patch: snow ? ['#F3F7F9', '#DCE6EA'] : season === 'autumn' ? ['#C6CE6C', '#AAB44E'] : season === 'winter' ? ['#B5C28C', '#9BAB6E'] : ['#9BD86A', '#84C557'], tuft: season === 'autumn' ? '#8A8A34' : '#4F9440', worn: season === 'autumn' ? '#CDBB6A' : '#B4CC6E' };
    }
    draw(g, r, budget) {
      const s = r.z * r.dpr, x1 = r.cx + r.vw / r.z, y1 = r.cy + r.vh / r.z;
      let lv = level(s), a;
      for (;; lv--) { const c = CH / LV[lv]; a = [Math.floor(r.cx / c), Math.floor(r.cy / c), Math.floor(x1 / c), Math.floor(y1 / c)]; if (lv === 0 || (a[2] - a[0] + 1) * (a[3] - a[1] + 1) <= this.cap) break; }
      const c = CH / LV[lv], miss = [], t0 = performance.now();
      for (let j = a[1]; j <= a[3]; j++) for (let i = a[0]; i <= a[2]; i++) if (!this.m.has(`${lv}|${i}|${j}`)) miss.push([i, j]);
      const mx = (a[0] + a[2]) / 2, my = (a[1] + a[3]) / 2; // the middle of the screen first
      miss.sort((p, q) => Math.hypot(p[0] - mx, p[1] - my) - Math.hypot(q[0] - mx, q[1] - my));
      let left = miss.length;
      for (const [i, j] of miss) { if (left < miss.length && performance.now() - t0 > budget) break; this.m.set(`${lv}|${i}|${j}`, this.paint(LV[lv], i * c, j * c, CH, CH)); left--; }
      if (left) { // not all painted yet: the whole map, small, underneath
        if (!this.over) { const { W, H } = Iso.sceneOf(this.town, this.rot), w = (W + H) * T, k = Math.min(0.25, 1400 / w); this.over = { k, x: -H * T, img: this.paint(k, -H * T, 0, Math.ceil(w * k), Math.ceil(w * k / 2)) }; }
        const o = this.over; g.fillStyle = this.theme.grass; g.fillRect(0, 0, r.cv.width, r.cv.height);
        g.drawImage(o.img, (o.x - r.cx) * s, -r.cy * s, o.img.width / o.k * s, o.img.height / o.k * s);
      }
      for (let j = a[1]; j <= a[3]; j++) for (let i = a[0]; i <= a[2]; i++) {
        const k = `${lv}|${i}|${j}`, img = this.m.get(k);
        if (!img) continue;
        this.m.delete(k); this.m.set(k, img); // (recently used)
        const px = Math.round((i * c - r.cx) * s), py = Math.round((j * c - r.cy) * s);
        g.drawImage(img, px, py, Math.round(((i + 1) * c - r.cx) * s) - px, Math.round(((j + 1) * c - r.cy) * s) - py);
      }
      this.keep = Math.min(this.cap, (a[2] - a[0] + 1) * (a[3] - a[1] + 1) + 8); // (the rest of the memory is for the buildings)
      while (this.m.size > this.keep) { const [k, v] = this.m.entries().next().value; this.m.delete(k); v.width = 0; }
      this.pending = left;
    }
    // One piece: s = pixels per map pixel, ox/oy = its top left corner on the tilted plane.
    paint(s, ox, oy, w, h) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'), town = this.town, L = this.theme, W = town.W * T, H = town.H * T;
      g.fillStyle = L.grass; g.fillRect(0, 0, w, h);
      const r = this.rot, sc = Iso.sceneOf(town, r), base = sc.base || sc, up = () => g.setTransform(s * T, 0, 0, s * T, -ox * s, -oy * s), view = { x0: ox / T, y0: oy / T, x1: (ox + w / s) / T, y1: (oy + h / s) / T };
      up(); GR.grass(g, sc, sc.grid, L, view, s);
      const M = TR.mat(r, W, H), flat = () => { g.setTransform(s, s / 2, -s, s / 2, -ox * s, -oy * s); if (r) g.transform(...M); };
      flat(); // from here on everything is drawn as a flat map (turned by the canvas when the view is turned)
      const x1 = ox + w / s, y1 = oy + h / s;
      const see0 = (x, y, ww, hh, m = 0) => x + ww - y + m > ox && x - y - hh - m < x1 && (x + y + ww + hh) / 2 + m > oy && (x + y) / 2 - m < y1;
      const see = !r ? see0 : (x, y, ww, hh, m) => { const q = TR.box(r, W, H, x, y, x + ww, y + hh); return see0(q[0], q[1], q[2] - q[0], q[3] - q[1], m); }, fv = TR.unbox(r, W, H, oy + ox / 2, oy - x1 / 2, y1 + x1 / 2, y1 - ox / 2);
      const R = (x, y, ww, hh, col) => { if (!see(x, y, ww, hh)) return; g.fillStyle = col; g.fillRect(x, y, ww, hh); };
      GR.water(g, town, W, H, { x0: fv[0], y0: fv[1], x1: fv[2], y1: fv[3] });
      const P0 = town.real;
      for (const o of (P0 && P0.open) || []) R(o.px * T, o.py * T, o.pw * T, o.ph * T, o.wild === 'padi' ? FLAT.padi : FLAT.forest);
      for (const b of base.extra.length ? town.buildings.concat(base.extra) : town.buildings) {
        const rail = b.kind === 'rail' || b.rail;
        if (!(rail ? see(-FAR, b.y * T, (b.x + b.w) * T + FAR, b.h * T, 4) : see(b.x * T, b.y * T, b.w * T, b.h * T, 40))) continue;
        if (!PL || !(rail || PL.has(b.kind) || PL.land(b))) { this.flat(g, b, L); continue; }
        up();
        if (rail) { if (r) { g.transform(1, 0.5, -1, 0.5, 0, 0); g.transform(...TR.mat(r, town.W, town.H)); g.transform(0.5, -0.5, 1, 1, 0, 0); } g.translate(-b.y, b.y / 2); PL.track(g, Math.max(-FAR / T, Math.floor(r ? fv[0] / T : view.x0 + b.y) - 1), Math.min(b.x + b.w, Math.ceil(r ? fv[2] / T : view.x1 + b.y + 2) + 1), L); }
        else { const q = sc.at(b), f = sc.size.get(b.id), o = f ? pt(f.ox + q.x * f.s, f.oy + q.y * f.s, 0) : pt(q.x, q.y, 0); g.translate(o[0], o[1]); if (f) g.scale(f.s, f.s); if (q.back) { const c = pt(q.w, q.h, 0); g.translate(c[0], c[1]); g.scale(-1, -1); } PL.ground(g, q, L); }
        flat();
      }
      GR.drawYards(g, base.marks, see, L);
      this.streets(g, town, see, s, base);
      g.setTransform(s, s / 2, -s, s / 2, -ox * s, -oy * s); this.shadows(g, town, see0, sc);
      return c;
    }
    flat(g, b, L) {
      const lawn = ['padang', 'park', 'golf', 'hill', 'lot', 'gym'].includes(b.kind) && !L.snow && (L.season === 'autumn' || L.season === 'winter'); // (mown grass fades with the seasons too)
      const c = b.kind === 'lot' && b.built ? null : b.kind === 'padang' || b.kind === 'park' ? (L.snow ? '#DDE8E4' : lawn ? mix(FLAT[b.kind], L.grass, 0.6) : FLAT[b.kind]) : lawn ? mix(FLAT[b.kind], L.grass, 0.6) : FLAT[b.kind], X = b.x * T, Y = b.y * T, W = b.w * T, H = b.h * T;
      if (b.kind === 'rail' || b.rail) { g.fillStyle = '#B9A88C'; g.fillRect(-FAR, Y, X + W + FAR, H); /* the line comes from the west and ends at the station */ g.fillStyle = '#7A5A40'; for (let x = -FAR; x < X + W; x += 9) g.fillRect(x, Y + 5, 4, H - 10); g.fillStyle = '#5B616B'; g.fillRect(-FAR, Y + 9, X + W + FAR, 2); g.fillRect(-FAR, Y + H - 11, X + W + FAR, 2); return; }
      if (!c) return;
      const edge = (r) => { g.beginPath(); g.roundRect(X + 1, Y + 1, W - 2, H - 2, r); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 1; g.stroke(); };
      if (b.kind === 'lake') { GR.lake(g, X, Y, W, H); return; }
      if (b.kind === 'hill') { for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(X + W / 2 - k * 5, Y + H / 2 - k * 5, W * (0.5 - k * 0.1), H * (0.5 - k * 0.1), 0, 0, TAU); g.fillStyle = mix(FLAT.hill, '#D6EE9C', k * 0.2); g.fill(); g.strokeStyle = 'rgba(59,42,29,.45)'; g.lineWidth = 1; g.stroke(); } return; }
      if (b.kind === 'lot') { g.fillStyle = L.snow ? '#E1E8E4' : c; g.fillRect(X, Y, W, H); g.setLineDash([7, 5]); g.strokeStyle = 'rgba(59,42,29,.5)'; g.lineWidth = 1.5; g.strokeRect(X + 2, Y + 2, W - 4, H - 4); g.setLineDash([]); return; }
      if (b.kind === 'forest') { g.beginPath(); g.roundRect(X - 8, Y - 8, W + 16, H + 16, 40); g.fillStyle = c; g.fill(); return; }
      edge(b.kind === 'park' || b.kind === 'golf' ? 24 : 4);
      if (b.kind === 'padi') { g.strokeStyle = '#7FA83A'; g.lineWidth = 1.5; for (let x = X + 10; x < X + W - 4; x += 9) { g.beginPath(); g.moveTo(x, Y + 4); g.lineTo(x, Y + H - 4); g.stroke(); } g.strokeStyle = '#C9B06A'; g.lineWidth = 3; g.beginPath(); g.moveTo(X + W / 2, Y); g.lineTo(X + W / 2, Y + H); g.moveTo(X, Y + H / 2); g.lineTo(X + W, Y + H / 2); g.stroke(); }
      if (TW && (TW.OPEN.has(b.kind) || b.kind === 'mamak' || b.kind === 'hawker')) { TW.ground(g, b, L); return; }
      if (b.kind === 'padang') { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.5; g.strokeRect(X + 12, Y + 10, W - 24, H - 20); g.beginPath(); g.arc(X + W / 2, Y + H / 2, Math.min(W, H) * 0.18, 0, TAU); g.moveTo(X + W / 2, Y + 10); g.lineTo(X + W / 2, Y + H - 10); g.stroke(); }
      if (b.kind === 'park') { g.strokeStyle = '#F4DDB4'; g.lineWidth = 7; g.beginPath(); g.ellipse(X + W / 2, Y + H / 2, W / 2 - 9, H / 2 - 10, 0, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(X + W / 2, Y + H / 2, W * 0.2, H * 0.16, 0, 0, TAU); g.fillStyle = '#6EC3DB'; g.fill(); }
      if (b.kind === 'golf') { for (const [u, v] of [[0.25, 0.3], [0.7, 0.35], [0.45, 0.75]]) { g.beginPath(); g.ellipse(X + W * u, Y + H * v, 20, 13, 0, 0, TAU); g.fillStyle = '#B9EE8A'; g.fill(); g.beginPath(); g.ellipse(X + W * u + 24, Y + H * v + 8, 9, 6, 0, 0, TAU); g.fillStyle = '#F4DDB4'; g.fill(); } }
      if (['futsal', 'tennis', 'bballcourt'].includes(b.kind)) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.5; g.strokeRect(X + 7, Y + 7, W - 14, H - 14); g.beginPath(); g.moveTo(X + W / 2, Y + 7); g.lineTo(X + W / 2, Y + H - 7); g.stroke(); }
      if (b.kind === 'mamak' || b.kind === 'hawker') for (const q of LES.Iso.seats(b)) if (q.table) { g.beginPath(); g.arc(q.x, q.y, 5, 0, TAU); g.fillStyle = '#FFF3DC'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1; g.stroke(); }
    }
    streets(g, town, see, s, sc) {
      let { pieces, nodes } = LES.roadPieces(town); const S = town.real && town.real.segs, K = KERB * T, isLane = q => !!(S && S[q.h ? q.j : q.c] && S[q.h ? q.j : q.c].lane);
      pieces = pieces.map(q => (!EN || !EN.main(town, q) ? q : Object.assign({}, q, { x: q.x <= 0 ? -FAR : q.x, w: q.w + (q.x <= 0 ? FAR + q.x : 0) + (q.x + q.w >= town.W * T ? FAR : 0) }))); // the main road goes on beyond the map
      const touch = (n, q) => { const b = q.h ? [q.x, q.y, q.w, (q.rw || 2) * T] : [q.x, q.y, (q.rw || 2) * T, q.h2]; return b[0] < n.x + (n.w || 32) + 3 && b[0] + b[2] > n.x - 3 && b[1] < n.y + (n.h || 32) + 3 && b[1] + b[3] > n.y - 3; };
      const small = new Set(S ? nodes.filter(n => { const t = pieces.filter(q => touch(n, q)); return t.length && t.every(isLane); }) : []); // where only lanes meet
      const box = (q, m) => (q.h ? [q.x, q.y - m, q.w, (q.rw || 2) * T + 2 * m] : [q.x - m, q.y, (q.rw || 2) * T + 2 * m, q.h2]), nb = (n, m) => [n.x - m, n.y - m, (n.w || 2 * T) + 2 * m, (n.h || 2 * T) + 2 * m];
      const all = (m, col, laneCol, laneM) => { for (const q of pieces) { const l = isLane(q), b = box(q, l && laneM !== undefined ? laneM : m); if (see(...b)) { g.fillStyle = l && laneCol ? laneCol : col; g.fillRect(...b); } } for (const n of nodes) { const l = small.has(n), b = nb(n, l && laneM !== undefined ? laneM : m); if (see(...b)) { g.fillStyle = l && laneCol ? laneCol : col; g.fillRect(...b); } } for (const q of sc.ends) EN.coat(g, q, q.lane && laneM !== undefined ? laneM : m, q.lane && laneCol ? laneCol : col, see); };
      const door = b => { const f = sc.size.get(b.id); return f ? [f.ox * T + b.door.x * f.s, f.oy * T + b.door.y * f.s] : [b.door.x, b.door.y]; };
      g.strokeStyle = GR.pave().base; g.lineWidth = 11; g.lineJoin = 'round'; // paths from the doors
      if (town.real && town.real.designed) for (const b of town.buildings) { if (b.decor || b.scenery || !see(b.x * T - 160, b.y * T - 160, b.w * T + 320, b.h * T + 320)) continue; const p = LES.TownMaps.out(town, b).pts, [X, Y] = door(b), e = b.side === 'e'; g.beginPath(); g.moveTo(X, Y); p.forEach((q, i) => { if (i === 1 && p.length > 1) e ? g.lineTo(q.x, Y) : g.lineTo(X, q.y); if (i > 1 || (i === 1 && p.length > 2)) g.lineTo(q.x, q.y); }); g.stroke(); }
      else for (const b of town.buildings) if (!b.decor && !b.scenery && see(b.x * T, b.y * T - 90, b.w * T, b.h * T + 180)) { const [X, Y] = door(b); g.beginPath(); g.moveTo(X, Y); g.lineTo(X, b.roadY); g.stroke(); }
      all(T + 0.7, INK, INK, K + 4); all(T, GR.pave().base, '#E5D3B0', K + 3.4);
      for (const q of pieces) if (!isLane(q)) for (const b of q.h ? [[q.x, q.y - T, q.w, T], [q.x, q.y + (q.rw || 2) * T, q.w, T]] : [[q.x - T, q.y, T, q.h2], [q.x + (q.rw || 2) * T, q.y, T, q.h2]]) for (let k = 0, L = Math.max(b[2], b[3]); k < L; k += 256) { const c = q.h ? [b[0] + k, b[1], Math.min(256, L - k), T] : [b[0], b[1] + k, T, Math.min(256, L - k)]; if (see(...c)) GR.slabs(g, ...c, s); }
      for (const n of nodes) { const b = nb(n, T); if (!small.has(n) && see(...b)) GR.slabs(g, ...b, s); }
      all(K + 3.2, INK, '#E5D3B0', K + 3.2); all(K + 2.6, '#FFF3DC', '#E5D3B0', K + 2.6); all(K + 0.5, INK); all(K, '#666C75', '#8A8D90'); // the kerb, then the street
      for (const q of pieces) if (see(...box(q, 8))) GR.street(g, q, isLane(q), s, K, sc.ends);
      const RD = (LD && LD.of('look', 'road')) || {}; g.fillStyle = RD.line || '#FFF3DC';
      for (const q of pieces) { // centre lines; a trunk road also has lane lines
        if (isLane(q) || !see(...box(q, 0))) continue;
        const w = (q.rw || 2) * T, len = q.h ? q.w : q.h2;
        if (RD.kerb) { g.fillStyle = RD.kerb; for (const c of [-K + 5, w + K - 6.2]) q.h ? g.fillRect(q.x, q.y + c, len, 1.1) : g.fillRect(q.x + c, q.y, 1.1, len); g.fillStyle = RD.line || '#FFF3DC'; } // (yellow lines along the kerb)
        if (RD.solid) { for (const c of [-2, 1]) q.h ? g.fillRect(q.x + 3, q.y + w / 2 + c, len - 6, 1.3) : g.fillRect(q.x + w / 2 + c, q.y + 3, 1.3, len - 6); if (q.rw !== 4) continue; g.fillStyle = '#FFF3DC'; }
        for (let k = 8; k + 12 < len; k += 24) for (const c of RD.solid ? [w / 4 - 2, w * 3 / 4 + 2] : q.rw === 4 ? [w / 2, w / 4 - 2, w * 3 / 4 + 2] : [w / 2]) q.h ? g.fillRect(q.x + k, q.y + c - 1, 12, 2) : g.fillRect(q.x + c - 1, q.y + k, 2, 12);
      }
      for (const q of sc.ends) EN.top(g, q, see);
      for (const n of LES.junctions(town)) {
        const w = n.w || 2 * T, h = n.h || 2 * T;
        if (!see(n.x - 24, n.y - 24, w + 48, h + 48)) continue;
        if (n.type === 'roundabout') { g.beginPath(); g.arc(n.x + w / 2, n.y + h / 2, Math.min(w, h) * 0.3, 0, TAU); g.fillStyle = '#7ED05A'; g.fill(); g.strokeStyle = '#FFF3DC'; g.lineWidth = 3; g.stroke(); }
        if (n.type !== 'lights') continue;
        GR.lights(g, n, K, !['us', 'cn'].includes(Iso.world ? Iso.world.cfg.country : 'my'));
        g.fillStyle = '#FFF3DC'; // zebra crossings on the streets that meet here
        if (RD.dots) { for (const d of [5, 13]) { for (let k = 1; k + 2 <= h; k += 5) { if (n.W) g.fillRect(n.x - K - d, n.y + k, 2, 2.4); if (n.E) g.fillRect(n.x + w + K + d - 2, n.y + k, 2, 2.4); } for (let k = 1; k + 2 <= w; k += 5) { if (n.N) g.fillRect(n.x + k, n.y - K - d, 2.4, 2); if (n.S) g.fillRect(n.x + k, n.y + h + K + d - 2, 2.4, 2); } } continue; } // (a pelican crossing: two rows of dots)
        for (let k = 0; k + 4 <= h; k += 8) { if (n.W) g.fillRect(n.x - K - 14, n.y + k + 2, 9, 4); if (n.E) g.fillRect(n.x + w + K + 5, n.y + k + 2, 9, 4); }
        for (let k = 0; k + 4 <= w; k += 8) { if (n.N) g.fillRect(n.x + k + 2, n.y - K - 14, 4, 9); if (n.S) g.fillRect(n.x + k + 2, n.y + h + K + 5, 4, 9); }
      }
    }
    // Shadows fall to the right, one flat tone, however many overlap.
    shadows(g, town, see, sc) {
      g.beginPath();
      for (const b of town.buildings) for (const a of sc.boxes(b)) {
        const q = a.body || [a.x0, a.y0, a.x1, a.y1], h = Math.min(a.body ? q[4] : ART(b.kind) ? ART(b.kind).eaves(b) * (a.s || 1) : a.h, 8), sx = h * 0.5 * T, sy = -h * 0.28 * T, x0 = q[0] * T, y0 = q[1] * T, x1 = q[2] * T, y1 = q[3] * T;
        if (!see(x0, y0 + sy, x1 - x0 + sx, y1 - y0 - sy)) continue;
        g.moveTo(x0, y1); g.lineTo(x1, y1); g.lineTo(x1 + sx, y1 + sy); g.lineTo(x1 + sx, y0 + sy); g.lineTo(x0 + sx, y0 + sy); g.lineTo(x0, y0); g.closePath();
      }
      for (const [k, x0, y0] of (town.real && town.real.trees) || []) { const [x, y] = TR.pt(sc.rot, town.W, town.H, x0, y0); if (k === 'bush' || !see(x * T, y * T, 40, 40, 40)) continue; const X = (x + 0.75) * T, Y = (y - 0.4) * T; g.moveTo(X + 20, Y); g.ellipse(X, Y, 20, 13, 0, 0, TAU); }
      g.fillStyle = 'rgba(74,47,107,.24)'; g.fill();
    }
    // The night lights that were gathered while drawing (called by Ambience.drawScreen).
    drawLights(g) { if (!this.lights) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.globalCompositeOperation = 'screen'; g.drawImage(this.lights, 0, 0, g.canvas.width, g.canvas.height); g.restore(); }
  }
  Iso.level = level;
  // One town as a still picture, px wide (the map of several towns, js/render/region-view.js): its own small renderer, no people. head = the room above for tall buildings.
  Iso.picture = function (w, px) {
    const c = document.createElement('canvas'), r = new LES.Renderer(c), was = Iso.world, look = Iso.look, t = w.town, HEAD = 190; Object.setPrototypeOf(r, IsoRenderer.prototype);
    r.w = w; r.town = t; r.z = px / ((t.W + t.H) * T); r.dpr = 1; r.vw = px; r.vh = ((t.W + t.H) * T / 2 + HEAD) * r.z; r.cx = -t.H * T; r.cy = -HEAD; c.width = Math.ceil(r.vw); c.height = Math.ceil(r.vh);
    try {
      r.buildStatic(); Iso.look = r.tiles.theme; const g = r.ctx, at = (x, y) => r.scr(x * T, y * T), q = [at(0, 0), at(t.W, 0), at(t.W, t.H), at(0, t.H)];
      g.save(); g.beginPath(); q.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.clip(); r.tiles.draw(g, r, Infinity); g.restore();
      r.objects(g, [], [], 0.25, false, 0, true);
    } finally { if (r.tiles && r.tiles.reset) r.tiles.reset(); if (r._spr) r._spr.clear(); Iso.world = was; Iso.look = look; setWork(was); }
    return { img: c, head: HEAD * r.z };
  };
  Iso.sceneOf = (town, r) => { if (!town._isoScene) Object.defineProperty(town, '_isoScene', { value: new Scene(town), enumerable: false, configurable: true, writable: true }); const base = town._isoScene; if (!r) return base; const l = base.sides || (base.sides = []); return l[r] || (l[r] = TR.scene(base, r)); };
  const monthOf = day => U.dayToDate(day).month, WORK = LES.IsoWork, setWork = w => { if (WORK) WORK.type = (w && (w.cfg.townType || w.cfg.town1Type)) || null; }; // (js/render/iso-work.js: fields through the year, empty land of farming and industrial towns)
  const LES_DAY = () => { const w = Iso.world; return w && w.lastDay > 0 ? w.lastDay : 0; };

  // Tables in the open front of a food stall, and the two seats beside each (map pixels).
  Iso.seats = function (b) {
    const out = [], e = b.side === 'e', n = Math.max(1, Math.floor((e ? b.h : b.w) / 1.6)), len = (e ? b.h : b.w) * T;
    for (let k = 0; k < n; k++) { const u = (k + 0.5) * len / n, v = 15, x = e ? (b.x + b.w) * T - v : b.x * T + u, y = e ? b.y * T + u : (b.y + b.h) * T - v; out.push({ x, y, table: true }, e ? { x, y: y - 9 } : { x: x - 9, y }, e ? { x, y: y + 9 } : { x: x + 9, y }); }
    return out;
  };

  // ---------------- The renderer: the same people and plans, another camera ----------------
  class IsoRenderer extends Base {
    get iso() { return true; }
    get halfPerson() { return 12; }

    // ---- camera (cx, cy = the top left of the screen on the tilted plane) ----
    resize() { super.resize(); const d = Math.min(2, this.dpr); if (d !== this.dpr) { this.dpr = d; this.cv.width = Math.round(this.vw * d); this.cv.height = Math.round(this.vh * d); } }
    worldSize() { const t = this.town, s = (t.W + t.H) * T; return { W: s, H: s / 2 }; }
    get rot() { return this._rot || 0; }
    toScreen(x, y, h) { if (this._rot) [x, y] = TR.pt(this._rot, this.town.W * T, this.town.H * T, x, y); return this.scr(x, y, h); }
    scr(x, y, h) { return { x: (x - y - this.cx) * this.z, // (a place that is turned already)
      y: ((x + y) / 2 - (h || 0) - this.cy) * this.z }; }
    toMap(sx, sy) { const u = this.cx + sx / this.z, v = this.cy + sy / this.z, q = TR.un(this.rot, this.town.W * T, this.town.H * T, v + u / 2, v - u / 2); return { x: q[0], y: q[1] }; }
    coverZoom() { return Math.max(this.fitZoom(), U.clamp(this.vw / 2100, 0.36, 0.62)); }
    fit() { const t = this.town, c = (t.real && t.real.centre) || { x: t.W * T / 2, y: t.H * T / 2 }; this.z = this.coverZoom(); this.centerOn(c.x, c.y, 1); }
    clampCam() { // the middle of the screen stays on the map
      if (!this.town) return;
      this.z = U.clamp(this.z, this.fitZoom() * 0.9, 5);
      const m = this.toMap(this.midX, this.midY), x = U.clamp(m.x, 0, this.town.W * T), y = U.clamp(m.y, 0, this.town.H * T);
      if (x !== m.x || y !== m.y) { const q = TR.pt(this.rot, this.town.W * T, this.town.H * T, x, y); this.cx = q[0] - q[1] - this.midX / this.z; this.cy = (q[0] + q[1]) / 2 - this.midY / this.z; }
    }
    // Turn the view a quarter (1 or -1; or to a side with set). What is in the middle stays in the middle.
    turnView(d, set) {
      const r = ((set === undefined ? this.rot + d : set) % 4 + 4) % 4; if (r === this.rot) return r;
      if (!this.town) { this._rot = r; return r; }
      const c = this.toMap(this.midX, this.midY + 10 * this.z); this._rot = r; this.view(); this.centerOn(c.x, c.y, 1);
      return r;
    }
    view() { this.tiles.setTown(this.town, this.w ? this.w.townVersion : 0, this.rot); this.scene = Iso.sceneOf(this.town, this.rot); }
    centerOn(x, y, k) { if (this._rot) [x, y] = TR.pt(this._rot, this.town.W * T, this.town.H * T, x, y); super.centerOn(x - y, (x + y) / 2 - 10, k); }
    buildStatic() {
      setWork(this.w);
      Iso.world = this.w;
      if (!this._ground) this._ground = new Ground();
      if (!this._spr) this._spr = new Sprites();
      this.tiles = this._ground;
      this._spr.clear(); this._was = null;
      Object.defineProperty(this.town, '_isoScene', { value: null, enumerable: false, configurable: true, writable: true });
      this.view();
      this.bgVersion = this.w ? this.w.townVersion : 0;
    }

    // ---- ways through town: walkers on the pavement, cars in their lane (left in Malaysia and the UK) ----
    trip(a, b) {
      const t = this.town;
      if (a.id === b.id) return null;
      if (t.real && t.real.designed) return LES.TownMaps.trip(t, a, b);
      const p = LES.townPath(t, a, b);
      return p.length < 3 ? null : { out: p.slice(0, 2), mid: p.slice(2, -2), in: p.slice(-2) };
    }
    lanes(R, drive) {
      const pts = [], right = ['us', 'cn'].includes(this.w.cfg.country), at = (l, v) => (l.h ? { x: v, y: l.c } : { x: l.c, y: v });
      let prev = null;
      for (let i = 0; i + 1 < R.length; i++) {
        const A = R[i], B = R[i + 1], h = Math.abs(A.y - B.y) < 1;
        if (A.x === B.x && A.y === B.y) continue;
        const a = h ? A.x : A.y, b = h ? B.x : B.y, half = Iso.roadHalf(this.town, h, h ? A.y : A.x, (a + b) / 2), dir = Math.sign(b - a);
        const off = drive ? (h ? -dir : dir) * (right ? -1 : 1) * (half + KERB * T) / 2 : -(half + 0.65 * T), l = { h, c: (h ? A.y : A.x) + off, a, b };
        if (!prev) pts.push(at(l, a)); else if (prev.h !== h) pts.push(h ? { x: prev.c, y: l.c } : { x: l.c, y: prev.c }); else pts.push(at(prev, prev.b), at(l, a));
        prev = l;
      }
      if (prev) pts.push(at(prev, prev.b));
      return pts;
    }
    way(a, b, tr, drive) { // from spot a to spot b: out along the path, the streets, in along the path
      if (!tr) return [a, b];
      return [a, ...tr.out.slice(1, -1), ...this.lanes([tr.out[tr.out.length - 1], ...tr.mid, tr.in[0]], drive), ...tr.in.slice(1, -1), b];
    }
    route(p, a, b, fromB, toB, lane) { const bs = this.town.buildings; return LES.polyline(this.way(a, b, this.trip(bs[fromB] || bs[0], bs[toB] || bs[0]), lane > 0)); }
    drivePoints(stops, home) {
      const bs = this.town.buildings, pts = [home];
      for (let k = 1; k < stops.length; k++) { const t = this.trip(bs[stops[k - 1]], bs[stops[k]]); if (t) pts.push(...this.lanes([t.out[t.out.length - 1], ...t.mid, t.in[0]], true)); }
      pts.push(home);
      return pts;
    }
    leavePoints(b, st) { return this.way(b.door, st.door, this.trip(b, st), false); }
    busLegs(a, b, s1, s2, fromB, toB) {
      const t = this.town, w1 = Iso.stopAt(t, s1.pt), w2 = Iso.stopAt(t, s2.pt);
      if (!t.real) return { L1: LES.polyline([a, { x: a.x, y: w1.y }, w1]), L2: LES.polyline([w2, { x: b.x, y: w2.y }, b]), wait: w1 };
      const G = LES.RealTown.graph(t), leg = (id, s) => {
        const q = t.buildings[id], o = t.real.designed ? LES.TownMaps.out(t, q) : { pts: [q.door, { x: q.door.x, y: q.roadY }], seg: q.seg }, e = o.pts[o.pts.length - 1];
        const n = G.nodes.findIndex(v => v.x === s.pt.x && v.y === s.pt.y), on = G.onSeg.findIndex(l => l.includes(n));
        if (o.seg < 0 || n < 0) return [];
        const mid = G.onSeg[o.seg].includes(n) ? [s.pt] : LES.RealTown.between(t, { seg: o.seg, door: e }, { seg: on, door: s.pt }) || [];
        return [...o.pts.slice(1, -1), ...this.lanes([e, ...mid], false)];
      };
      return { L1: LES.polyline([a, ...leg(fromB, s1), w1]), L2: LES.polyline([w2, ...leg(toB, s2).reverse(), b]), wait: w1 };
    }
    seatsOf(b) { return Iso.seats(b).filter(q => !q.table); }

    // ---------------- One frame ----------------
    frame(t, fast, now) {
      const g = this.ctx, w = this.w;
      if (!w || !this.tiles) return;
      Iso.world = w; setWork(w);
      const today = w.lastDay < 0 ? 0 : w.lastDay;
      const seasonMoved = LES.Art.setSeason(LES.Ambience.season(today)), snowMoved = LES.Art.setSnow(LES.Ambience.snowCover(today));
      if (seasonMoved || snowMoved || this.bgVersion !== w.townVersion) { this.buildStatic(); this.anim.clear(); } else if (WORK && !fast && this.tiles.look && this.tiles.look.month !== undefined && WORK.stage(this.tiles.look.month) !== WORK.stage(monthOf(today)) && w.town.buildings.concat((this.scene && this.scene.extra) || []).some(b => b.kind === 'padi')) this.tiles.reset(); // (the rice has grown)
      LES.Art.setDay(today);
      if (this.follow && this.selectedId >= 0) {
        const p = w.people[this.selectedId];
        if (p && p.alive && !p.away) { const pos = this.posOf(p, t, fast); if (!pos.riding) this.centerOn(pos.x, pos.y, 0.15); }
      }
      const room = LES.Room ? LES.Room.target(this, t, fast) : null;
      this.roomState = room ? (room.paused ? 'paused' : 'on') : null;
      if (room && !room.paused) { LES.Room.draw(this, g, room, t, now); return; }

      const s = this.z * this.dpr, tm = t * 1440, flat = () => { g.setTransform(s, s / 2, -s, s / 2, -this.cx * s, -this.cy * s); if (this.rot) g.transform(...TR.mat(this.rot, this.town.W * T, this.town.H * T)); };
      g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.globalAlpha = 1;
      Iso.look = this.tiles.theme;
      this.tiles.draw(g, this, fast ? 4 : 7);
      const dots = this.z < 0.42 || (w.counts.living > 1500 && this.z < 0.8), { list, inside } = this.collect(t, fast, dots);
      this.train(list, fast, tm);
      const wx = LES.Ambience.weather(today);
      if (AIR) AIR.extras(list, w, fast, wx, (this.nightLevel || 0) > 0.3); else this.extras(list, w);
      flat();
      if (w.crime) this.drawTurf(g, w);
      this.marks(g, w, now, !fast && wx.id === 'rain');
      if (dots && !fast) this.drawTraffic(g, list, tm);
      this.objects(g, list, inside, t, fast, now, dots);
      if (AIR) AIR.over(this, g, w, now, fast); else this.sky(g, w, now, fast);
      if (!dots) this.drawBadges(g);
      this.drawInside(g, inside, tm);
      this.drawNight(g, t, fast);
      if (AIR) { if (!fast) { const sun = LES.Ambience.sun(today); AIR.dusk(g, this, AIR.golden((t * 24 + 6) % 24, sun.rise, sun.set)); } AIR.sky(this, g, w, t, now, fast, this.nightLevel || 0); } else LES.Ambience.drawScreen(this, g, w, t, now, fast, this.nightLevel || 0);
      if (SIG) SIG.draw(this, g);
      this.drawLabels(g, w);
    }

    // Everything that stands up, back to front.
    objects(g, list, inside, t, fast, now, dots) {
      const w = this.w, items = this.scene.items, s = this.z * this.dpr, lv = level(s), x0 = this.cx / T, y0 = this.cy / T, x1 = x0 + this.vw / this.z / T, y1 = y0 + this.vh / this.z / T, tm = t * 1440;
      const night = !fast && (this.nightLevel || 0) > 0.05, k = s * T, spr = this._spr, look = this.tiles.theme, today = Math.max(0, w.lastDay), fest = LES.Ambience.festival(today), blink = Math.floor((now || 0) / 500) % 2;
      const seen = q => { const u = (q.x - q.y) / T, v = (q.x + q.y) / 2 / T; return u > x0 - 4 && u < x1 + 4 && v > y0 - 2 && v < y1 + 4; };
      if (!dots) { const c = this.toMap(this.vw / 2, this.vh / 2), r = (this.vw + this.vh) / this.z; this.badges = this.arrange(list, c.x - r, c.y - r, c.x + r, c.y + r); } else this.badges = [];
      if (!dots && !fast && this.z > 0.55) this.signals(list, now);
      if (this.rot) list = list.map(it => this.turned(it));
      this.outside(list);
      const move = [];
      for (const it of list) if (!it.skip && !it.gone && seen(it)) { it.key = this.scene.slot(it.x, it.y); it.d = it.x + it.y; move.push(it); }
      const cars = move.filter(it => it.train), ck = Math.min(...cars.map(it => it.key)); for (const it of cars) it.key = ck; // a train's carriages stay in their own order
      move.sort((a, b) => a.key - b.key || a.d - b.d);
      const sel = this.selectedId >= 0 ? move.find(it => it.p && it.p.id === this.selectedId) : null, su = sel ? (sel.x - sel.y) / T : 0, sv = sel ? (sel.x + sel.y) / 2 / T - 0.75 : 0;
      let li = null;
      if (night) { li = this._li || (this._li = document.createElement('canvas')); const W = Math.ceil(this.cv.width / 2), H = Math.ceil(this.cv.height / 2); if (li.width !== W || li.height !== H) { li.width = W; li.height = H; } else li.getContext('2d').clearRect(0, 0, W, H); }
      const e = li && li.getContext('2d');
      this.tiles.lights = li; spr.night = night; spr.cap = Math.max(20e6, 62e6 - this.tiles.m.size * CH * CH * 4); // ground and pictures share about 62 MB
      const put = (p, u, v, f = 1) => { // a sprite with its anchor at u, v on the tilted plane (tiles), f times its size
        const X = (u - p.ax * f - x0) * k, Y = (v - p.ay * f - y0) * k, W = p.w * k * f, H = p.h * k * f;
        g.drawImage(p.img, X, Y, W, H);
        if (e) e.drawImage(p.lit, X / 2, Y / 2, W / 2, H / 2);
      };
      this.screenPos = [];
      g.setTransform(1, 0, 0, 1, 0, 0);
      let m = 0, drawn = 0;
      // Kit drawings take longer to make: past a few milliseconds a frame, the picture of another zoom step stands in.
      const t0 = performance.now(), kit = (key, box, draw, ink = true, under, plain, f = 1) => { const l = f > 1 ? level(s * f) : lv; return (!spr.has(key, l) && performance.now() - t0 > 9 && (spr.near(key, l) || (plain && plain()))) || spr.get(key, l, box, draw, ink, under); };
      const small = this.z < 0.5, wet = AIR && !small ? AIR.flood(w) : null;
      for (let i = 0; i <= items.length; i++) {
        while (m < move.length && move[m].key <= i) { this.mover(g, move[m++], put, lv, dots, tm, now, fast, today, kit); drawn++; }
        if (i === items.length) break;
        const a = items[i];
        if (a.r < x0 - 0.6 || a.l > x1 + 0.6 || a.b0 < y0 || a.t > y1 + 0.5) continue;
        if (small && (a.kind === 'lamp' ? !night : a.prop || (a.place && a.h < 2.5) || a.kind === 'stop' || a.kind === 'bush' || a.kind === 'hibiscus' || a.kind === 'yard')) continue; // far out: only what can be seen
        if (a.of !== undefined && AIR && a.of === AIR.market) continue; // (the festival market stands on this plot)
        drawn++;
        if (a.art) { if (small && a.sign) continue; put(kit(a.key, a.box, a.draw, !a.thin, undefined, undefined, a.s), a.x - a.y, (a.x + a.y) / 2, a.s); continue; }
        if (a.shape && ST && ST.ART[a.shape]) {
          const A = ST.art(a.shape), v = a.kind === 'bush' ? hash(Math.round(a.x * 77 + a.y * 131)) % 6 : a.o.v || 0, o = { snow: look.snow, season: look.season, col: a.o.col, v, text: a.o.text, R: a.o.R }, F = a.flip ? TR.flip : null, dr = (c, l) => A[1](c, l, o);
          put(kit(`st${LD ? LD.tag() : ''}|${a.shape}|${a.o.col || ''}|${a.o.text || ''}|${v}|${look.snow}|${look.season || ''}${F ? '|f' : ''}${o.R ? '|R' : ''}`, F ? F.box(A[0]) : A[0], F ? F.draw(dr) : dr), a.x - a.y, (a.x + a.y) / 2);
          if (a.kind === 'lamp' && w.gov && w.gov.campaign && !small) { const c = w.gov.campaign, p = this.scr(a.x * T, a.y * T, 2.3 * T); g.fillStyle = INK; g.fillRect(p.x * this.dpr - 0.03 * k, p.y * this.dpr - 0.03 * k, 0.76 * k, 0.48 * k); g.fillStyle = c[i % c.length].colour; g.fillRect(p.x * this.dpr, p.y * this.dpr, 0.7 * k, 0.42 * k); }
          continue;
        }
        if (a.shape) {
          put(spr.shape(a.shape, lv, { snow: look.snow, tree: look.season === 'autumn' ? ['#C9803A', '#E8A44A'] : look.season === 'winter' ? ['#8C8468', '#A39A78'] : look.season === 'spring' ? ['#6DB85A', '#F2B8CF'] : null, col: a.o.col }, a.o.col || ''), a.x - a.y, (a.x + a.y) / 2);
          if (a.kind === 'lamp' && w.gov && w.gov.campaign && !small) { const c = w.gov.campaign, p = this.scr(a.x * T, a.y * T, 2.6 * T); g.fillStyle = c[i % c.length].colour; g.fillRect(p.x * this.dpr, p.y * this.dpr, 0.7 * k, 0.42 * k); }
          continue;
        }
        const raw = a.raw || a, wd = raw.x1 - raw.x0, dp = raw.y1 - raw.y0, b = a.b, st = b ? BLOCK[b.kind] : ['#EBD9B0', '#FFF3DC', 0.65], seed = b ? b.id % 5 : 0;
        const D = b && ART(b.kind), trade = b && b.kind === 'shoplot' ? this.trade(b) : '', pic = D ? kit(`${D.key(b, trade)}|${look.snow}${b.back ? '|b' : ''}`, D.box(b), back(b, (c, l) => D.draw(c, l, b, D === PL ? look : look.snow, trade)), true, undefined, undefined, a.s) : spr.get(`${a.kind}|${wd}|${dp}|${b ? b.side || (b.doorBelow ? 's' : 'n') : ''}|${seed}|${look.snow}`, lv, [-dp - 0.2, -raw.h - 0.2, wd + 0.2, (wd + dp) / 2 + 0.2], (c, l) => block(c, l, wd, dp, raw.h, { wall: st[0], roof: st[1], side: b ? b.side || (b.doorBelow ? 's' : 'n') : '', seed, snow: look.snow, plain: !b || lv < 2 }));
        const hides = sel && i >= sel.key && this.covers(a, su, sv);
        if (hides) g.globalAlpha = 0.3;
        put(pic, a.x0 - a.y0, (a.x0 + a.y0) / 2, a.s);
        if (b && b.kind === 'shoplot' && !small && !b.back) this.sign(g, a, b, k, e);
        if (b && fest && !fast && !small && !b.back && (b.home || b.kind === 'shoplot' || b.kind === 'mall')) { if (AIR) { const F = AIR.front(b, raw, fest.id, D && D.front ? D.front(b) : raw.h - 0.25, w.cfg.country || 'my'); put(kit(F.key, F.box, F.draw), a.x0 - a.y0, (a.x0 + a.y0) / 2, a.s); } else this.lightsUp(g, e, a, b, fest, blink, k); }
        if (wet && b && !b.back) { const F = AIR.wet(w, b, raw, wet); if (F) put(kit(F.key, F.box, F.draw), a.x0 - a.y0, (a.x0 + a.y0) / 2, a.s); }
        if (hides) g.globalAlpha = 1;
        if (b && !AIR && b.id === this.selectedBuilding) this.outline(g, a, k);
      }
      this.drawn = drawn;
    }
    // Something that moves, as the turned view sees it (the real one is left alone).
    turned(it) {
      const r = this.rot, W = this.town.W * T, H = this.town.H * T, q = Object.create(it), p = TR.pt(r, W, H, it.x, it.y); q.x = p[0]; q.y = p[1]; q.real = it;
      if (it.dx || it.dy) [q.dx, q.dy] = TR.dir(r, it.dx || 0, it.dy || 0);
      if (it.pic && it.pic.w) { const b = TR.box(r, W, H, it.x, it.y, it.x + it.pic.w * T, it.y + it.pic.d * T); q.x = b[0]; q.y = b[1]; if (r % 2) q.pic = it.pic.other(); }
      return q;
    }
    // Someone whose place lies inside a building that stands up (the gym, a building site) is shown in front of its door side
    // (behind it when the door is at the back). Only where they are drawn moves.
    outside(list) {
      const sc = this.scene, by = sc.byB || (sc.byB = sc.items.reduce((m, a) => (a.b ? m.set(a.b.id, (m.get(a.b.id) || []).concat(a)) : m), new Map()));
      for (const it of list) {
        if (!it.p || it.at === undefined || !it.area) continue;
        for (const a of by.get(it.at) || []) {
          const x = it.x / T, y = it.y / T; if (x <= a.x0 || x >= a.x1 || y <= a.y0 || y >= a.y1) continue;
          const b = a.b, k = 0.35 + (it.p.id % 3) * 0.22;
          if (b.back) { if (b.side === 'e') it.x = (a.x0 - k) * T; else it.y = (a.y0 - k) * T; }
          else if (b.side === 'e') it.x = (a.x1 + k) * T; else if (b.side === 'w') it.x = (a.x0 - k) * T; else it.y = (b.doorBelow || !b.side && b.door && b.door.y > (b.y + b.h / 2) * T ? a.y1 + k : a.y0 - k) * T;
          break;
        }
      }
    }
    // Is a point on the tilted plane (tiles) inside the block's picture?
    covers(a, u, v) {
      if (a.body) { const [x0, y0, x1, y1, , h] = a.body; a = { x0, y0, x1, y1, h }; }
      if (u < a.x0 - a.y1 || u > a.x1 - a.y0) return false;
      return v >= Math.max(a.x0, a.y0 + u) - u / 2 - a.h && v <= Math.min(a.x1, a.y1 + u) - u / 2;
    }

    // One moving thing: a person, a vehicle, a bus, a train carriage, a traffic light...
    mover(g, it, put, lv, dots, tm, now, fast, today, kit) {
      const spr = this._spr, u = (it.x - it.y) / T, v = (it.x + it.y) / 2 / T, w = this.w, blink = 1 + Math.floor((now || 0) / 250) % 2;
      const axis = () => (it.dx || !it.dy ? 'x' : 'y'), dir = it.dx || it.dy || 1;
      const ride = (name, o, key, X = u, V = v) => { const A = ST.art(name); put(kit(`go${LD ? LD.tag() : ''}|${name}|${key}|${o.axis}|${o.dir}`, A[0], (c, l) => A[1](c, l, o), true, c => A[2] && A[2](c, o)), X, V); };
      if (it.pic) { if (!it.small || this.z >= 0.8) put(kit(it.pic.key, it.pic.box, it.pic.draw), u, v); return; }
      if (it.shape && ST) { const A = ST.ART[it.shape]; put(kit(`st|${it.shape}|${it.id}`, A[0], (c, l) => A[1](c, l, it.o)), u, v); return; }
      if (it.shape) { put(spr.shape(it.shape, lv, it.o, it.id), u, v); return; }
      if (it.box) { const b = it.box; put(spr.get(`box|${b.id}`, lv, [-b.d - 0.2, -b.h - 0.2, b.w + 0.2, (b.w + b.d) / 2 + 0.2], (c, l) => block(c, l, b.w, b.d, b.h, { wall: b.wall, roof: b.roof, side: 's', seed: 1, plain: true })), u, v); return; }
      if (it.bus) {
        const o0 = it.real || it, q = LES.busPointAt(it.line, it.pos + 4), hx = Math.sign(q.x - o0.x), hy = hx ? 0 : Math.sign(q.y - o0.y), [dx, dy] = TR.dir(this.rot, hx, hy), half = Iso.roadHalf(this.town, !!hx, hx ? o0.y : o0.x, hx ? o0.x : o0.y), R = ['us', 'cn'].includes(w.cfg.country) ? -1 : 1, o = (half + KERB * T) / 2 / T * R;
        const x = it.x / T + dy * o, y = it.y / T - dx * o;
        if (ST) { ride('bus', { kind: 'bus', col: it.line.colour, axis: dx ? 'x' : 'y', dir: dx || dy || 1 }, it.line.colour, x - y, (x + y) / 2); return; }
        put(spr.shape('car', lv, { kind: 'bus', len: 3.3, wid: 1.05, high: 1.75, col: it.line.colour, axis: dx ? 'x' : 'y' }, `bus|${it.line.colour}|${dx ? 'x' : 'y'}`), x - y, (x + y) / 2);
        return;
      }
      if (it.train && ST) { const [tx, ty] = TR.dir(this.rot, 1, 0); ride('train', { kind: 'train', col: it.col, engine: it.engine, axis: tx ? 'x' : 'y', dir: tx || ty }, `${it.col}|${!!it.engine}`); return; }
      if (it.train) { put(spr.shape('car', lv, { kind: 'train', len: 1.85, wid: 1, high: 1.8, col: it.col, axis: 'x' }, `train|${it.col}`), u, v); return; }
      if (dots) {
        if (it.police) return;
        const oc = this.overlay && this.overlay !== 'none' ? LES.Extras.overlayColour(w, it.p, this.overlay, this.selectedId >= 0 ? w.people[this.selectedId] : null) : null, q = this.scr(it.x, it.y, 6), d = 4 * this.dpr;
        g.fillStyle = INK; g.fillRect(q.x * this.dpr - d / 2 - 1, q.y * this.dpr - d / 2 - 1, d + 2, d + 2);
        g.fillStyle = oc || (it.mode > 0 ? '#f4f1e8' : it.p.look.shirt); g.fillRect(q.x * this.dpr - d / 2, q.y * this.dpr - d / 2, d, d);
        if (it.p.custom) this.star(g, q.x * this.dpr, q.y * this.dpr - 8 * this.dpr);
        this.screenPos.push({ id: it.p.id, x: q.x, y: q.y });
        return;
      }
      if (ST && (it.police || (it.moving && it.mode === 4))) { ride('car', { kind: 'police', col: C_IVORY, siren: blink, axis: axis(), dir }, `police|${blink}`); if (it.p) this.at(it, 8); return; }
      if (it.police || (it.moving && it.mode === 4)) { put(spr.shape('car', lv, { col: '#FFFFFF', band: true, siren: blink, axis: axis(), dir }, `police|${axis()}|${blink}|${dir}`), u, v); if (it.p) this.at(it, 8); return; }
      const p = it.p;
      if (ST && it.moving && it.mode > 0) {
        const [name, o] = ST.drives(w, it); o.axis = axis(); o.dir = dir > 0 ? 1 : -1; let key = `${o.kind}|${o.col}`;
        if (name === 'bike') { const f = PE.figure(w, p, P.age(w, p), this.outfitOf(it, null, today), 'ride', o.dir < 0 ? 'back' : 'front', (o.axis === 'x') === (o.dir > 0), null); key += '|' + f.key; Object.defineProperty(o, 'man', { get: () => Object.assign(f.o(), { hat: 'helmet', head: ST.PAINT[(p.id >> 3) % 8] }) }); }
        ride(name, o, key); this.at(it, 8); this.crown(g, it, 2.2);
        return;
      }
      if (it.moving && it.mode > 0) {
        const bike = it.mode === 1, col = bike ? p.look.shirt : it.mode === 3 ? '#23232b' : ['#E8503A', '#4C93D9', '#FFF3DC', '#2EC4B6', '#FFC94D', '#8d99ae', '#33466B', '#FF9440'][p.id % 8];
        put(spr.shape('car', lv, { kind: bike ? 'bike' : 'car', len: bike ? 1.15 : 2, wid: bike ? 0.35 : 0.95, col, axis: axis(), dir }, `${bike}|${col}|${axis()}|${dir}`), u, v);
        this.at(it, 8); this.crown(g, it, 2.2);
        return;
      }
      const age = P.age(w, p), group = age < 3 ? 'baby' : !p.adult ? 'child' : age >= 65 ? 'elder' : 'adult';
      if (this.overlay && this.overlay !== 'none') {
        const oc = LES.Extras.overlayColour(w, p, this.overlay, this.selectedId >= 0 ? w.people[this.selectedId] : null), q = this.scr(it.x, it.y), d = this.dpr * this.z;
        if (oc) { g.fillStyle = oc; g.beginPath(); g.ellipse(q.x * this.dpr, q.y * this.dpr, 11 * d, 5.5 * d, 0, 0, TAU); g.fill(); } else if (this.overlay === 'family') g.globalAlpha = 0.35;
      }
      const act = this.activityAt(it, tm), out = this.outfitOf(it, act, today), L = p.look, top = out === 'prisoner' ? '#FF9440' : L.shirt, sit = it.sit && !it.bench;
      const o = { group, sit, top, skin: L.skin || '#E3AE82', hair: group === 'elder' ? '#E6E0D6' : L.hair || '#3A2A22', legs: L.pants || '#33466B' }, step = it.moving && !it.sit && Math.floor((now || 0) / 180 + p.id) % 2 ? 0.07 : 0;
      const peg = () => spr.shape('peg', lv, o, `${group}|${sit}|${o.top}|${o.skin}|${o.hair}|${o.legs}`);
      if (PE) { // walking right or down the screen faces us; up the screen shows the back
        const [pose, seat, st] = PE.doing(it, act, out, age, now, this.z < 1.2), dx = it.dx || 0, dy = dx ? 0 : it.dy || 0, away = it.moving && !it.sit ? dx < 0 || dy < 0 : !it.sit && it.face === 'back', right = it.moving && !it.sit ? dx > 0 || dy < 0 : p.id % 2 === 1, F = PE.figure(w, p, age, out, pose, away ? 'back' : 'front', right, st);
        // Past the time a frame allows, the last picture of the same person stands in (a plain figure for someone new).
        const was = this._was || (this._was = new Map()), pic = kit(seat ? `${F.key}|${seat}` : F.key, seat === 'bench' ? BENCH : PE.box, c => PE.draw(c, F.o(), seat), 0.65, c => PE.shadow(c, age < 13 ? 0.75 : 1), () => { const s = was.get(p.id); return s && s.img.width > 1 && (s.lit || !spr.night) ? s : peg(); });
        was.set(p.id, pic); put(pic, u, v);
      } else put(peg(), u, v - step);
      if (g.globalAlpha !== 1) g.globalAlpha = 1;
      this.at(it, 12);
      this.crown(g, it, 1.95);
      if (act && !it.moving && !it.queue && !it.sit && this.z >= 1.7 && !fast) { const q = this.scr(it.x, it.y, 2.1 * T); g.setTransform(this.dpr * 1.6, 0, 0, this.dpr * 1.6, 0, 0); LES.Ambience.bubble(g, q.x / 1.6, q.y / 1.6, LES.Actions.ICONS[act.act] || '•'); g.setTransform(1, 0, 0, 1, 0, 0); }
    }
    at(it, h) { const q = this.scr(it.x, it.y, h); this.screenPos.push({ id: it.p.id, x: q.x, y: q.y }); }
    crown(g, it, h) { // a millionaire's gold mark, a star for your own cast
      const rich = P.goalWorth(this.w, it.p) >= U.RM(1e6);
      if (!rich && !it.p.custom) return;
      const q = this.scr(it.x, it.y, h * T), d = this.dpr;
      if (rich) { g.fillStyle = '#f2c14e'; g.fillRect(q.x * d - 3 * d, q.y * d + 2 * d, 6 * d, 3 * d); }
      if (it.p.custom) this.star(g, q.x * d, q.y * d - 4 * d);
    }
    star(g, x, y) { const r = 6 * this.dpr; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = '#f2c14e'; g.fill(); g.strokeStyle = '#3a2a00'; g.lineWidth = this.dpr; g.stroke(); }

    // A strip along a building's door wall at height v (tiles): the four corners on screen, in device pixels.
    wall(a, b, u0, u1, v0, v1) {
      const e = b.side === 'e', s = a.s || 1, f = (u, v) => { const q = e ? this.scr(a.x1 * T, (a.y1 - u * s) * T, v * s * T) : this.scr((a.x0 + u * s) * T, a.y1 * T, v * s * T); return [q.x * this.dpr, q.y * this.dpr]; };
      return [f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1)];
    }
    // The shop's sign: who rents it now, in the colour of its trade.
    trade(b) { const id = this.w.shoplotOwner[b.id], z = id === undefined ? null : this.w.biz[id]; return !z ? 'none' : ['restaurant', 'retail', 'workshop'].includes(z.type) ? z.type : 'other'; }
    sign(g, a, b, k, e) {
      const w = this.w, id = w.shoplotOwner[b.id], biz = id === undefined ? null : w.biz[id], S = a.s || 1, len = (b.side === 'e' ? a.y1 - a.y0 : a.x1 - a.x0) / S, K0 = k * S;
      const col = !biz ? '#D9CDB2' : biz.type === 'restaurant' ? '#C23A34' : biz.type === 'workshop' ? '#2F5D94' : biz.type === 'retail' ? '#12806F' : '#6A479C', [z0, z1] = (LD && LD.of('town', 'shoplot') || {}).board || [1.8, 2.93], f = (z1 - z0) / 1.13, K1 = K0 * f, q = this.wall(a, b, 0.04, len - 0.04, z0, z1), half = p => p.map(c => [c[0] / 2, c[1] / 2]);
      poly(g, q, col); g.strokeStyle = INK; g.lineWidth = Math.max(1.2, 0.07 * K0); g.lineJoin = 'round'; g.stroke();
      if (e) poly(e, half(q), mix(col, '#FFE9B0', 0.45)); // (lit at night)
      if (this.z < 0.75) return;
      const p = this.wall(a, b, 0.13, len - 0.13, z0 + 0.09 * f, z1 - 0.09 * f); g.beginPath(); for (const c of p) g.lineTo(c[0], c[1]); g.closePath(); g.strokeStyle = biz ? '#FFE3A0' : '#8A745A'; g.lineWidth = Math.max(0.8, 0.035 * K0); g.stroke();
      const sg = LES.Countries.pack.town.signs, text = biz ? biz.name.toUpperCase() : (sg && sg.SEWA) || 'SEWA', sl = b.side === 'e' ? -0.5 : 0.5, L = (len - 0.08) * K0, mark = SIG && biz ? 0.95 : 0;
      for (const [c, z] of e ? [[g, 1], [e, 0.5]] : [[g, 1]]) {
        c.save(); c.setTransform(z, sl * z, 0, z, q[3][0] * z, q[3][1] * z); c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillStyle = biz ? '#FFF8E6' : '#4A3728';
        if (mark) { c.beginPath(); c.arc(0.56 * K1, 0.565 * K1, 0.37 * K1, 0, TAU); c.fill(); SIG.glyph(c, SIG.TRADE[biz.type] || SIG.TRADE.other, 0.56 * K1, 0.565 * K1, 0.56 * K1, z < 1 ? '#5A4634' : col); c.fillStyle = '#FFF8E6'; }
        c.font = `800 ${0.62 * K1}px "Trebuchet MS", Inter, sans-serif`; c.fillText(text, mark * K1 + (L - mark * K1) / 2, 0.585 * K1, L - (mark + 0.36) * K1); c.restore();
      }
    }
    // Festival lights along the front.
    lightsUp(g, e, a, b, fest, blink, k) {
      const len = (b.side === 'e' ? a.y1 - a.y0 : a.x1 - a.x0) / (a.s || 1), COL = { cny: ['#E8503A', '#FFC94D'], raya: ['#FFC94D', '#6CC24A'], deepavali: ['#D85C9A', '#FFC94D', '#4C93D9'], christmas: ['#E8503A', '#6CC24A', '#FFF3DC'] }[fest.id] || ['#E8503A', '#FFF3DC', '#4C93D9'], n = Math.floor(len / 0.6);
      for (let i = 0; i < n; i++) { const q = this.wall(a, b, (i + 0.5) * len / n, 0, TW && TW.has(b.kind) ? TW.front(b) : a.h - 0.25, 0)[0]; g.beginPath(); g.arc(q[0], q[1], (0.08 + ((i + blink) % 2) * 0.03) * k, 0, TAU); g.fillStyle = COL[(i + blink) % COL.length]; g.fill(); if (e) { e.beginPath(); e.arc(q[0] / 2, q[1] / 2, 0.09 * k, 0, TAU); e.fillStyle = g.fillStyle; e.fill(); e.globalAlpha = 0.3; e.beginPath(); e.arc(q[0] / 2, q[1] / 2, 0.24 * k, 0, TAU); e.fill(); e.globalAlpha = 1; } } // (they glow at night)
    }
    outline(g, a, k) {
      if (a.body) { const [x0, y0, x1, y1, , h] = a.body; a = { x0, y0, x1, y1, h }; }
      const c = (x, y, h) => { const q = this.scr(x * T, y * T, h * T); return [q.x * this.dpr, q.y * this.dpr]; };
      g.beginPath(); for (const q of [c(a.x0, a.y1, 0), c(a.x1, a.y1, 0), c(a.x1, a.y0, 0), c(a.x1, a.y0, a.h), c(a.x0, a.y0, a.h), c(a.x0, a.y1, a.h)]) g.lineTo(q[0], q[1]); g.closePath();
      g.strokeStyle = '#3ec7b5'; g.lineWidth = Math.max(2, 0.14 * k); g.stroke();
    }

    // On the ground, before anything that stands on it: the chosen plot, flood water, memorial lanterns.
    marks(g, w, now, rain) {
      if (AIR) {
        const see = (x, y, ww, hh) => { if (this.rot) { const q = TR.box(this.rot, this.town.W * T, this.town.H * T, x, y, x + ww, y + hh); x = q[0]; y = q[1]; ww = q[2] - x; hh = q[3] - y; } const u0 = this.cx, u1 = u0 + this.vw / this.z, v0 = this.cy, v1 = v0 + this.vh / this.z; return x + ww - y > u0 && x - y - hh < u1 && (x + y + ww + hh) / 2 > v0 && (x + y) / 2 < v1; }, F = AIR.flood(w);
        if (rain && this.z >= 0.5) AIR.puddles(g, this.town, see);
        if (F) AIR.sheet(g, this.town, F, now, see);
        const b = this.selectedBuilding >= 0 ? this.town.buildings[this.selectedBuilding] : null;
        if (b) { const v = this.scene.at(b), f = this.scene.size.get(b.id) || { s: 1, ox: 0, oy: 0 }; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); AIR.corners(this, g, f.ox + v.x * f.s, f.oy + v.y * f.s, f.ox + (v.x + v.w) * f.s, f.oy + (v.y + v.h) * f.s); g.restore(); }
      } else this.oldMarks(g, w, now);
      const fallen = w.stats.deaths ? w.people.filter(p => !p.alive && p.gen === 0 && !p.migrant).length : 0; // a small flame in the memorial garden for each founder who has died
      if (fallen) for (const id of this.town.kinds.memorial || []) { const b = this.town.buildings[id], cols = Math.floor((b.w * T - 16) / 8); for (let i = 0; i < Math.min(fallen, cols * 14); i++) { g.fillStyle = i % 2 ? '#FFC94D' : '#E8503A'; g.beginPath(); g.arc(b.x * T + 10 + (i % cols) * 8, b.y * T + 10 + Math.floor(i / cols) * 8, 1.9, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.4; g.stroke(); } }
    }
    oldMarks(g, w, now) {
      const t = this.town, gv = w.gov, quad = (bl, c) => { g.fillStyle = c; g.fillRect((bl.px ?? bl.x) * T - 6, (bl.py ?? bl.y) * T - 6, (bl.pw || 14) * T + 12, (bl.ph || 11) * T + 12); };
      const s = LES.Seasons && LES.Seasons.on(w) ? LES.Seasons.state(w) : null, f = s && s.flood;
      if (gv && gv.flood && w.day < gv.flood.until) { for (const i of gv.flood.blocks) if (t.blocks[i]) quad(t.blocks[i], `rgba(140,110,70,${0.5 + 0.05 * Math.sin((now || 0) / 600)})`); } else if (f && w.day < f.until) for (const i of f.blocks) if (t.blocks[i]) quad(t.blocks[i], 'rgba(120,90,55,.35)');
      if (this.selectedBuilding >= 0) { const b = t.buildings[this.selectedBuilding]; if (b) { g.strokeStyle = '#3ec7b5'; g.lineWidth = 3; g.setLineDash([6, 4]); g.strokeRect(b.x * T - 3, b.y * T - 3, b.w * T + 6, b.h * T + 6); g.setLineDash([]); } }
    }
    // The relief tent and the festival market, while they are up.
    extras(list, w) {
      const t = this.town, hall = t.byKind.hall !== undefined ? t.buildings[t.byKind.hall] : null, box = (id, x, y, wd, d, h, wall, roof) => list.push({ x: x * T, y: y * T, box: { id, w: wd, d, h, wall, roof } });
      if (hall && LES.Floods && LES.Floods.reliefOpen(w)) box('tent', hall.x + hall.w + 0.3, hall.y + 1, 2.4, 2, 1.7, '#FFFFFF', '#4C93D9');
      if (LES.Seasons && LES.Seasons.on(w) && LES.Seasons.rushFestival(w)) { const lot = t.lots.map(id => t.buildings[id]).find(b => b && !b.built); if (lot) for (let i = 0; i < 4; i++) box(`stall${i % 2}`, lot.x + 1.5 + i * 3, lot.y + 7.5, 2, 1.6, 1.5, '#FFF3DC', i % 2 ? '#E8503A' : '#FFC94D'); }
    }
    signals(list, now) {
      const CY = 20000;
      for (const n of LES.junctions(this.town)) {
        if (n.type !== 'lights') continue;
        const t = ((now + n.phase * CY) % CY) / CY, ns = t < 0.4 ? 'green' : t < 0.5 ? 'amber' : 'red', ew = t < 0.5 ? 'red' : t < 0.9 ? 'green' : 'amber', w = n.w || 2 * T, h = n.h || 2 * T;
        list.push({ shape: 'signal', x: n.x - 9, y: n.y - 9, o: { on: ns }, id: ns }, { shape: 'signal', x: n.x + w + 9, y: n.y - 9, o: { on: ew }, id: ew });
      }
    }
    train(list, fast, tm) { // the same timetable as the flat map; it stops beside a station that would hide it
      const t = this.town, r = (t.kinds.rail || [])[0], st = t.buildings[t.byKind.station], c = ((tm - 30) % 120 + 120) % 120;
      if (fast || r === undefined || !st || c >= 24 || tm < 30 || tm > 1000) return;
      const L = 120, stop = t.buildings[r].y < st.y ? (st.x + t.buildings[r].y + 1 - st.y - st.h) * T : (st.x + st.w) * T - 4, y = t.buildings[r].y * T + 16, ease = k => k * k * (3 - 2 * k), head = c < 8 ? -L + (stop + L) * ease(c / 8) : c < 16 ? stop : stop - (stop + L) * ease((c - 16) / 8);
      for (let i = 0; i < 4; i++) list.push({ train: true, x: head - i * 30 - 14, y, col: i ? '#FFF3DC' : '#33466B', engine: !i });
    }
    // Smoke from the factories, birds and the shadows of clouds.
    sky(g, w, now, fast) {
      const sec = U.reducedMotion() ? 0 : (now || 0) / 1000, t = this.town, d = this.dpr;
      for (const id of t.kinds.factory || []) { const b = t.buildings[id]; for (let k = 0; k < 4; k++) { const ph = (sec * 0.25 + k / 4) % 1, q = this.toScreen((b.x + 2) * T, (b.y + 2) * T, (4.8 + ph * 2.6) * T); g.fillStyle = `rgba(235,235,240,${0.55 * (1 - ph)})`; g.beginPath(); g.arc((q.x + ph * 14 * this.z) * d, q.y * d, (4 + ph * 9) * this.z * d, 0, TAU); g.fill(); } }
      if (fast) return;
      const { W, H } = this.worldSize();
      for (let f = 0; f < 2; f++) { const ph = (sec / 40 + f * 0.5) % 1, x = (-t.H * T + ph * W - this.cx) * this.z * d, y = (H * (0.25 + 0.4 * f) - this.cy) * this.z * d; g.strokeStyle = INK; g.lineWidth = 1.4 * d; for (let k = 0; k < 5; k++) { const a = Math.sin(sec * 7 + k) * 2.5 * d, X = x - k * 10 * d, Y = y + Math.abs(k - 2) * 6 * d; g.beginPath(); g.moveTo(X - 5 * d, Y - a); g.lineTo(X, Y); g.lineTo(X + 5 * d, Y - a); g.stroke(); } }
      g.fillStyle = 'rgba(20,40,30,.07)';
      for (let c = 0; c < 4; c++) { const x = (((sec * 8 + c * 1300) % (W + 700)) - 350 - t.H * T - this.cx) * this.z * d, y = (H * ((c * 0.27 + 0.15) % 1) - this.cy) * this.z * d; g.beginPath(); g.ellipse(x, y, 190 * this.z * d, 80 * this.z * d, 0, 0, TAU); g.fill(); }
    }

    // ---- counts and badges, in screen pixels ----
    tag(g, x, y, text, fill, ink) { if (AIR) return AIR.chip(g, x, y, text, fill === '#3ec7b5' ? '#FFD34D' : '#FFF6E3', INK, 10.5); g.font = '600 10px Inter, system-ui, sans-serif'; g.textBaseline = 'middle'; const w = Math.ceil(g.measureText(text).width) + 8; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - w / 2 + 1, y - 6, w, 14); g.fillStyle = fill; g.fillRect(x - w / 2, y - 7, w, 14); g.fillStyle = ink; g.fillText(text, x - w / 2 + 4, y + 0.5); return [x - w / 2, y - 7, x + w / 2, y + 7]; }
    drawBadges(g) {
      this.badgeHits = []; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const b of this.badges || []) { const q = this.toScreen(this.town.buildings[b.bid].door.x, this.town.buildings[b.bid].door.y, 3.4 * T); if (q.x < -40 || q.y < -20 || q.x > this.vw + 40 || q.y > this.vh + 20) continue; const [x0, y0, x1, y1] = this.tag(g, q.x, q.y, `+${b.n}`, '#3ec7b5', '#08221f'); this.badgeHits.push({ bid: b.bid, x0, y0, x1, y1 }); }
    }
    drawInside(g, inside, tm) {
      if (tm < LES.SLOT_A - 30 || tm >= LES.SLOT_END || this.z < 0.8) return;
      g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const [id, n] of inside) { const b = this.town.buildings[id]; if (!b || b.home || n <= 0) continue; const a = this.scene.boxes(b)[0], c = a && a.body, q = c ? this.scr(c[2] * T, c[3] * T, c[5] * T) : a ? this.scr(a.x1 * T, a.y1 * T, a.h * T) : this.toScreen((b.x + b.w) * T, (b.y + b.h) * T); if (q.x < -20 || q.y < -20 || q.x > this.vw + 20 || q.y > this.vh + 20) continue; this.tag(g, q.x, q.y - 10, `☺ ${n}`, 'rgba(16,20,26,.85)', '#f4f1e8'); }
    }

    // Names over people, a ring under the chosen one, and lines to their friends and rivals.
    drawLabels(g, w) {
      if (!AIR) { super.drawLabels(g, w); return; }
      g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const at = id => this.screenPos.find(q => q.id === id), label = (id, c, text) => { const q = at(id); if (q) AIR.chip(g, Math.round(q.x), Math.round(q.y - 20 * this.z - 13), text, c, INK); };
      this.richIds.slice(0, 3).forEach((id, i) => { if (id !== this.selectedId) label(id, '#FFD34D', `${['👑', '2nd', '3rd'][i]} ${w.people[id].first} ${U.fmtMoney(w.people[id].nw)}`); });
      if (this.hoverId >= 0 && this.hoverId !== this.selectedId) label(this.hoverId, '#FFF6E3', P.name(w.people[this.hoverId]));
      const sp = this.selectedId >= 0 ? at(this.selectedId) : null;
      if (sp) {
        if (LES.Ties && LES.Ties.on(w)) { // rivals (red) and allies (green): dashed lines to the ones on screen
          g.save(); g.lineWidth = 2; g.setLineDash([5, 4]);
          for (const x of LES.Ties.of(w, w.people[this.selectedId])) {
            const q = w.people[LES.Ties.other(x, w.people[this.selectedId])], hb = q && q.homeId >= 0 ? this.town.buildings[q.homeId] : null, o = q && (at(q.id) || (hb ? this.toScreen((hb.x + hb.w / 2) * T, (hb.y + hb.h / 2) * T) : null)); // indoors: their home
            if (!o) continue;
            g.strokeStyle = x.k === 'feud' ? '#e76f51' : '#5cc98a'; g.globalAlpha = 0.5 + 0.4 * x.heat / 100; g.beginPath(); g.moveTo(sp.x, sp.y); g.lineTo(o.x, o.y); g.stroke();
          }
          g.restore();
        }
        const z = Math.max(0.55, this.z), y = sp.y + 12 * this.z, top = sp.y - 15 * this.z;
        if (this.roomState !== 'on') for (const [c, lw] of [[INK, 4.4], ['#FFD34D', 2.4]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.ellipse(sp.x, y, 9.5 * z, 4.7 * z, 0, 0, TAU); g.stroke(); }
        g.beginPath(); g.moveTo(sp.x - 5, top - 1); g.lineTo(sp.x + 5, top - 1); g.lineTo(sp.x, top + 6); g.closePath(); g.fillStyle = '#FFD34D'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.4; g.lineJoin = 'round'; g.stroke();
        const q = P.name(w.people[this.selectedId]); AIR.chip(g, Math.round(sp.x), Math.round(top - 13), q, '#FFFFFF', INK);
      }
      if (LES.Spectator) LES.Spectator.draw(this, g, w);
    }

    // The building under a screen point: the nearest block first, then flat ground (parks, fields, plots).
    pickBuilding(sx, sy) {
      if (this.roomState === 'on') return -1;
      const tag = SIG ? SIG.at(sx, sy) : -1; if (tag >= 0 && this.town.buildings[tag]) return tag; // its name sign
      const u = (this.cx + sx / this.z) / T, v = (this.cy + sy / this.z) / T, it = this.scene.items;
      for (let i = it.length - 1; i >= 0; i--) if (it[i].b && this.covers(it[i], u, v)) return it[i].b.id;
      const m = this.toMap(sx, sy), x = m.x / T, y = m.y / T;
      for (let i = this.town.buildings.length - 1; i >= 0; i--) { const b = this.town.buildings[i]; if (b.kind !== 'builtlot' && x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) return b.id; }
      return -1;
    }
  }
  LES.IsoRenderer = IsoRenderer;

  // Switch the look of a running map: the same renderer object, so everything that holds on to it keeps working.
  Iso.turn = function (r, on) {
    if (!!r.iso === !!on) return;
    const c = r.town ? (r.iso ? r.toMap(r.midX, r.midY) : { x: r.cx + r.midX / r.z, y: r.cy + r.midY / r.z }) : null;
    if (on) r._flat = r.tiles;
    Object.setPrototypeOf(r, on ? IsoRenderer.prototype : Base.prototype);
    r.tiles = on ? null : r._flat || null;
    r.anim.clear(); r.cityRoutes = new Map(); r.badges = []; r.badgeHits = [];
    if (!on) { if (r._ground) r._ground.reset(); if (r._spr) r._spr.clear(); r._li = null; }
    if (!r.town) return;
    r.buildStatic(); r.resize();
    r.z = on ? Math.max(r.coverZoom(), r.z * 0.8) : Math.max(r.coverZoom(), r.z * 1.25);
    r.centerOn(c.x, c.y, 1); r.clampCam();
  };
})(globalThis.LES = globalThis.LES || {});
