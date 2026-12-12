// Town art: one shared palette and a small toolkit for drawing buildings in a 3/4
// top-down view (you see the roof and the front wall, with a soft cast shadow), the
// ground (grass, plots, roads, pavements, drains), trees and every building kind.
// Everything is drawn once into cached map tiles, so it costs nothing per frame.
// Presentation only: nothing here reads or changes the simulation.
// Tiles: A.setView(x0, y0, x1, y1) limits drawing to one area (world pixels) and every
// painter skips what lies outside it. Random details (trees, flowers, parked cars) come
// from small generators seeded by what and where they are, never from one shared
// sequence, so any area drawn on its own looks exactly the same as in the whole map.
(function (LES) {
  'use strict';
  const C = LES.C;
  const FONT = '"Silkscreen", "Press Start 2P", monospace';

  // ---- Palette (warm tropical; everything on the map samples from it) ----
  const PAL = {
    grass: ['#7fb054', '#88b95b', '#77a84e', '#93c264'], grassDark: '#628f42', tuft: '#5c8a3d',
    flowers: ['#f6d55c', '#ffffff', '#f28482', '#c77dff', '#ff9f1c'],
    lawn: '#8dc062', lawnStripe: '#84b85a', dirt: '#c9a46b', dirtDark: '#b38c56', sand: '#dcc191',
    concrete: '#d5cfc2', concreteLine: '#c4bdae', gravel: '#bdb5a3',
    asphalt: '#4b4f58', asphaltDark: '#43474f', asphaltLight: '#565b65', laneY: '#e9cf6a', laneW: '#ecebe4',
    kerb: '#a8a191', pave: '#d9cfb7', paveLine: '#c7bca2', drain: '#3f5d61', drainHi: '#5e8187',
    shadow: 'rgba(24,34,22,0.32)', outline: '#2c2a33',
    glass: '#8cc6de', glassDark: '#5f9ab6', glassHi: '#d2eef8', glassNight: '#ffd88a',
    wood: '#7a4f2b', woodDark: '#5c3b20', woodLight: '#a8743f',
    white: '#f7f4ec', cream: '#f2e8d2', sandWall: '#eadbb8',
    roof: { terracotta: '#c4603f', red: '#b5483a', brown: '#8a5a3c', blue: '#3e6f9e', green: '#3f7d5a', grey: '#7d8790', slate: '#55606b', zinc: '#9aa5ad', attap: '#a3804b', teal: '#2a8f84', purple: '#6c4f99', navy: '#24476b', maroon: '#7a2632' },
  };
  LES.PAL = PAL;
  // Country look (pack.art.style: 'uk' draws brick houses and seasonal trees; none = Malaysia) and
  // the season the trees show (set by the renderer from the date; null = evergreen tropics).
  const UKSTYLE = () => (LES.Countries.pack.art || {}).style === 'uk';
  const USSTYLE = () => (LES.Countries.pack.art || {}).style === 'us';
  const CNSTYLE = () => (LES.Countries.pack.art || {}).style === 'cn';
  const TEMPERATE = () => UKSTYLE() || USSTYLE() || CNSTYLE(); // no palms, lawns instead of sandy yards (UK, US: fields instead of paddies)
  const TILES = ['#efe9df', '#e4dccf', '#f2eadb', '#dfe3e6'], CNGREY = ['#9a9b97', '#a8a49a', '#8e9296'];
  const SIDING = ['#f4f1e8', '#cfe0e8', '#e8d9b5', '#d8e2cf', '#e9c9c0', '#d6d0e4'];
  let SEASON = null, SNOW = false, DAY = -1;
  // Variant of a building's look (0..n-1), fixed by its id: rows of shops and towers do not repeat exactly.
  const variant = (b, n) => hash(b.id * 7 + 3) % n;
  // Stage of the builder's yard project: 0 foundations, 1 frame, 2 nearly finished; it moves on every two
  // months by the date (each yard on its own timing). Presentation only (there is no build progress in the sim).
  const siteStage = b => (DAY < 0 ? 1 : Math.floor((DAY + hash(b.id * 13 + 1) % 60) / 60) % 3);
  const SNOWWHITE = '#f3f6fa', SNOWSHADE = '#d9e2ec';
  // Map sign words: Malaysia's by default, a pack's town.signs replaces them (keyed by the Malay text).
  const SG = text => { const t = LES.Countries.pack.town.signs; return (t && t[text]) || text; };
  const BRICK = ['#a5523d', '#b5614a', '#9a4b38', '#b8735a'], DOORS = ['#1d3557', '#7a2632', '#2d6a4f', '#14141a', '#f4f1e8'];

  // ---- Drawing area (null = everything) ----
  let VX0 = 0, VY0 = 0, VX1 = 0, VY1 = 0, VIEW = false;
  const setView = (x0, y0, x1, y1) => { VIEW = x0 !== undefined && x0 !== null; if (VIEW) { VX0 = x0; VY0 = y0; VX1 = x1; VY1 = y1; } };
  const vis = (x, y, w, h) => !VIEW || !(x > VX1 || y > VY1 || x + w < VX0 || y + h < VY0);

  // ---- Position-seeded random numbers (mulberry32) for decorations ----
  const tagHash = new Map();
  const tagOf = tag => { let h = tagHash.get(tag); if (h === undefined) { h = 2166136261; for (let i = 0; i < tag.length; i++) h = Math.imul(h ^ tag.charCodeAt(i), 16777619); tagHash.set(tag, h >>> 0); h >>>= 0; } return h; };
  function prng(tag, a, b) {
    let s = Math.imul(tagOf(tag) ^ Math.imul((a | 0) + 0x9e3779b9, 0x85ebca6b), 0xc2b2ae35) ^ Math.imul((b | 0) + 0x7f4a7c15, 0x27d4eb2f);
    const next = () => { let t = (s = (s + 0x6d2b79f5) | 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    next(); next();
    return { next, int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)), range: (lo, hi) => lo + (hi - lo) * next(), pick: arr => arr[Math.floor(next() * arr.length)] };
  }

  // ---- Small helpers ----
  const rect = (g, x, y, w, h, c) => { if (VIEW && (x > VX1 || y > VY1 || x + w < VX0 || y + h < VY0)) return; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.round(((n >> 16) & 255) * f)), gg = Math.min(255, Math.round(((n >> 8) & 255) * f)), b = Math.min(255, Math.round((n & 255) * f));
    return `#${((1 << 24) | (r << 16) | (gg << 8) | b).toString(16).slice(1)}`;
  }
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };

  // Soft L-shaped shadow cast down-right (light comes from the top-left).
  function castShadow(g, X, Y, W, H, d) {
    d = d || 4;
    g.fillStyle = PAL.shadow;
    g.fillRect(X + d, Y + H, W, d);
    g.fillRect(X + W, Y + d, d, H);
  }

  // Signboard with a drop shadow.
  function sign(g, text, cx, y, bg, fg) {
    if (SIGNS) g = SIGNS; // a picture-drawn building: only its sign is painted, onto the real map
    g.font = `8px ${FONT}`;
    const tw = Math.ceil(g.measureText(text).width);
    const x = Math.round(cx - tw / 2 - 3);
    rect(g, x + 1, y + 1, tw + 6, 11, 'rgba(0,0,0,0.35)');
    rect(g, x, y, tw + 6, 11, bg || '#20262e');
    rect(g, x, y, tw + 6, 1, 'rgba(255,255,255,0.25)');
    g.fillStyle = fg || '#f4f1e8';
    g.textBaseline = 'top';
    g.fillText(text, x + 3, y + 2);
  }

  // Roof painter over (X, Y, W, H). type: flat | gable | hip | shed | dome
  function roof(g, X, Y, W, H, col, type, o) {
    o = o || {};
    if (H <= 0) return;
    roofPaint(g, X, Y, W, H, col, type, o);
    if (SNOW) snowRoof(g, X, Y, W, H, type);
  }
  // Lying snow on a roof: a white cover with a shaded lower edge (flat roofs keep their parapet).
  function snowRoof(g, X, Y, W, H, type) {
    if (type === 'flat') { rect(g, X + 2, Y + 2, W - 4, H - 4, SNOWWHITE); rect(g, X + 2, Y + H - 3, W - 4, 1, SNOWSHADE); return; }
    if (type === 'shed') { rect(g, X, Y, W, Math.max(1, Math.round(H * 0.7)), SNOWWHITE); rect(g, X, Y + Math.round(H * 0.7), W, 1, SNOWSHADE); return; }
    const ridge = Math.round(Y + H * 0.4);
    rect(g, X, Y, W, ridge - Y, SNOWWHITE);
    rect(g, X, ridge, W, Math.max(1, Y + H - ridge - 1), '#e9eef4');
    rect(g, X, ridge - 1, W, 1, SNOWSHADE);
  }
  function roofPaint(g, X, Y, W, H, col, type, o) {
    if (type === 'flat') {
      rect(g, X, Y, W, H, shade(col, 1.05));
      rect(g, X + 2, Y + 2, W - 4, H - 4, col);
      rect(g, X + 2, Y + 2, W - 4, 1, shade(col, 0.85)); // parapet shadow
      rect(g, X, Y, W, 1, shade(col, 1.2));
      if (o.details) rooftop(g, X + 3, Y + 3, W - 6, H - 6, o.details, o.seed || 0);
      return;
    }
    if (type === 'shed') { // single slope toward the viewer, zinc ribs
      rect(g, X, Y, W, H, col);
      for (let x = X + 2; x < X + W - 1; x += 3) rect(g, x, Y, 1, H, shade(col, 0.88));
      rect(g, X, Y, W, 1, shade(col, 1.2));
      rect(g, X, Y + H - 1, W, 1, shade(col, 0.7));
      return;
    }
    // Pitched roof, ridge running left-right: the back slope is lit, the front slope darker.
    const ridge = Math.round(Y + H * 0.4);
    rect(g, X, Y, W, ridge - Y, shade(col, 1.12));
    rect(g, X, ridge, W, Y + H - ridge, col);
    if (o.tiles !== false) {
      for (let y = Y + 2; y < ridge; y += 3) rect(g, X, y, W, 1, shade(col, 1.0));
      for (let y = ridge + 2; y < Y + H - 1; y += 3) rect(g, X, y, W, 1, shade(col, 0.88));
    }
    rect(g, X, ridge - 1, W, 2, shade(col, 0.72)); // ridge cap
    if (type === 'hip') { // the two end slopes catch less light
      const e = Math.min(Math.round(H * 0.6), Math.round(W / 4));
      for (let i = 0; i < e; i++) {
        const t = i / e, top = Math.round(Y + (ridge - Y) * t), bot = Math.round(Y + H - (Y + H - ridge) * t);
        rect(g, X + i, top, 1, bot - top, shade(col, 0.8));
        rect(g, X + W - 1 - i, top, 1, bot - top, shade(col, 0.9));
      }
    }
    rect(g, X - 1, Y + H - 1, W + 2, 2, shade(col, 0.6)); // eaves
  }

  // Rooftop clutter on flat roofs: AC units, water tanks, solar panels, a helipad.
  function rooftop(g, X, Y, W, H, kind, seed) {
    if (W < 6 || H < 6) return;
    const r = k => (hash(seed * 97 + k) % 1000) / 1000;
    if (kind === 'tanks' || kind === 'mixed') {
      for (let i = 0; i < 2; i++) {
        const x = X + 2 + Math.floor(r(i) * Math.max(1, W - 10)), y = Y + 2 + Math.floor(r(i + 5) * Math.max(1, H - 9));
        rect(g, x + 1, y + 1, 7, 6, 'rgba(0,0,0,0.2)'); rect(g, x, y, 7, 6, '#e8e4da'); rect(g, x, y, 7, 2, '#ffffff'); rect(g, x + 1, y + 6, 1, 1, '#777'); rect(g, x + 5, y + 6, 1, 1, '#777');
      }
    }
    if (kind === 'ac' || kind === 'mixed') {
      const n = Math.max(2, Math.floor(W * H / 160));
      for (let i = 0; i < n; i++) {
        const x = X + Math.floor(r(i + 20) * (W - 5)), y = Y + Math.floor(r(i + 40) * (H - 4));
        rect(g, x, y, 5, 4, '#c9ced3'); rect(g, x + 1, y + 1, 3, 2, '#8e969e');
      }
    }
    if (kind === 'solar') {
      for (let y = Y + 1; y < Y + H - 4; y += 6) for (let x = X + 1; x < X + W - 6; x += 8) { rect(g, x, y, 7, 5, '#2b4a7a'); rect(g, x, y, 7, 1, '#5c84c0'); }
    }
    if (kind === 'helipad') {
      const cx = X + W / 2, cy = Y + H / 2;
      g.fillStyle = '#5a5f66'; g.beginPath(); g.arc(cx, cy, Math.min(W, H) / 2 - 1, 0, Math.PI * 2); g.fill();
      rect(g, cx - 4, cy - 4, 2, 8, '#f2c14e'); rect(g, cx + 2, cy - 4, 2, 8, '#f2c14e'); rect(g, cx - 2, cy - 1, 4, 2, '#f2c14e');
    }
    if (kind === 'pool') {
      rect(g, X + 2, Y + 2, W - 4, H - 4, '#e8e4da'); rect(g, X + 4, Y + 4, W - 8, H - 8, '#4fc1e0'); rect(g, X + 5, Y + 5, Math.max(2, W / 3), 1, '#a6e3f2');
    }
  }

  // Front wall (facade) over (X, Y, W, H): eaves shadow at the top, plinth at the bottom.
  function facade(g, X, Y, W, H, col) {
    if (H <= 0) return;
    rect(g, X, Y, W, H, col);
    rect(g, X, Y, W, 2, shade(col, 0.72));
    rect(g, X, Y + H - 2, W, 2, shade(col, 0.8));
    rect(g, X, Y, 1, H, shade(col, 1.08));
    rect(g, X + W - 1, Y, 1, H, shade(col, 0.82));
  }

  // A whole 3/4-view building: roof on top, front wall below, shadow and outline.
  // o: { wall, roof, roofType, wallH, details, seed, noShadow }
  function building(g, X, Y, W, H, o) {
    const wallH = Math.min(H - 2, o.wallH !== undefined ? o.wallH : Math.round(H * 0.4));
    if (!o.noShadow) castShadow(g, X, Y, W, H, o.shadow || 4);
    roof(g, X, Y, W, H - wallH, o.roof, o.roofType || 'flat', o);
    facade(g, X, Y + H - wallH, W, wallH, o.wall);
    g.strokeStyle = 'rgba(30,28,36,0.55)'; g.lineWidth = 1;
    g.strokeRect(X + 0.5, Y + 0.5, W - 1, H - 1);
    return { wallY: Y + H - wallH, wallH };
  }

  // Window rectangles seen while painting; the night layer lights some of them up.
  let lightRects = null;
  const addLight = (x, y, w, h, lit, c) => { if (lightRects) lightRects.push({ x, y, w, h, lit, c }); };
  // Row(s) of windows on a facade band.
  function windows(g, X, Y, W, H, cols, rows, o) {
    o = o || {};
    const lit = o.lit === undefined ? 0.6 : o.lit;
    const cw = W / cols, rh = H / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const ww = Math.max(2, Math.round(cw * (o.wide || 0.55))), hh = Math.max(2, Math.round(rh * (o.tall || 0.6)));
      const x = Math.round(X + c * cw + (cw - ww) / 2), y = Math.round(Y + r * rh + (rh - hh) / 2);
      if (o.frame) rect(g, x - 1, y - 1, ww + 2, hh + 2, o.frame);
      rect(g, x, y, ww, hh, o.col || PAL.glass);
      rect(g, x, y, ww, 1, PAL.glassHi);
      if (ww >= 4 && hh >= 4) rect(g, x + ww - 1, y + 1, 1, hh - 1, PAL.glassDark);
      if (o.sill) rect(g, x - 1, y + hh, ww + 2, 1, o.sill);
      if (lightRects && lit > 0) lightRects.push({ x, y, w: ww, h: hh, lit, c: o.night });
    }
  }
  function door(g, cx, bottom, w, h, col) {
    const x = Math.round(cx - w / 2);
    rect(g, x - 1, bottom - h - 1, w + 2, h + 1, shade(col, 0.6));
    rect(g, x, bottom - h, w, h, col);
    rect(g, x, bottom - h, w, 1, shade(col, 1.25));
    if (w >= 6) rect(g, x + w / 2, bottom - h, 1, h, shade(col, 0.75));
  }
  function awning(g, X, Y, W, a, b) {
    for (let x = 0; x < W; x += 4) rect(g, X + x, Y, Math.min(4, W - x), 4, (x / 4) % 2 ? a : b);
    rect(g, X, Y + 4, W, 1, 'rgba(0,0,0,0.25)');
  }
  function fence(g, X, Y, W, col) {
    rect(g, X, Y, W, 1, col);
    for (let x = X; x < X + W; x += 3) rect(g, x, Y - 2, 1, 3, col);
  }
  function car(g, x, y, col) { // parked car seen from above-front
    rect(g, x + 1, y + 1, 12, 7, 'rgba(0,0,0,0.25)');
    rect(g, x, y, 12, 7, col); rect(g, x + 2, y + 1, 8, 2, '#9fd3e0'); rect(g, x + 1, y + 6, 2, 1, '#111'); rect(g, x + 9, y + 6, 2, 1, '#111');
    rect(g, x, y + 4, 12, 1, shade(col, 0.75));
  }
  function bike(g, x, y, col) { rect(g, x, y + 2, 6, 2, col); rect(g, x, y + 4, 1, 1, '#111'); rect(g, x + 5, y + 4, 1, 1, '#111'); rect(g, x + 4, y, 1, 2, '#333'); }

  // ---- Trees and plants ----
  function rainTree(g, x, y, s, R) { // broad Malaysian rain tree / angsana (UK: oak or ash through the seasons)
    s = s || 1;
    const w = Math.round(14 * s), h = Math.round(11 * s);
    if (!vis(x - 2, y - 2, w + 12, h + 10)) { if (R) R.next(); return; } // (keep the generator in step)
    if (SEASON) { seasonalTree(g, x, y, w, h, s, R); return; }
    g.fillStyle = PAL.shadow; g.beginPath(); g.ellipse(x + w / 2 + 3, y + h + 2, w / 2, 3 * s, 0, 0, Math.PI * 2); g.fill();
    rect(g, x + w / 2 - 1, y + h - 3, 3, 5 * s, '#6e4e31');
    const blobs = [[0.5, 0.45, 0.5], [0.25, 0.55, 0.32], [0.75, 0.55, 0.32], [0.45, 0.25, 0.32], [0.7, 0.3, 0.26]];
    for (const [bx, by, br] of blobs) { g.fillStyle = '#3c7d3a'; g.beginPath(); g.ellipse(x + w * bx, y + h * by, w * br, h * br * 0.95, 0, 0, Math.PI * 2); g.fill(); }
    for (const [bx, by, br] of blobs.slice(3)) { g.fillStyle = '#58a04a'; g.beginPath(); g.ellipse(x + w * bx - 1, y + h * by - 1, w * br * 0.6, h * br * 0.55, 0, 0, Math.PI * 2); g.fill(); }
    rect(g, x + w * 0.35, y + h * 0.12, 2, 1, '#7cc35f');
    if (R && R.next() < 0.15) rect(g, x + w * 0.6, y + h * 0.4, 2, 2, '#f28482'); // flowering
  }
  function seasonalTree(g, x, y, w, h, s, R) {
    g.fillStyle = PAL.shadow; g.beginPath(); g.ellipse(x + w / 2 + 3, y + h + 2, w / 2, (SEASON === 'winter' ? 2 : 3) * s, 0, 0, Math.PI * 2); g.fill();
    rect(g, x + w / 2 - 1, y + h * 0.35, 2, h * 0.65 + 5 * s, '#5d4632');
    const v = R ? R.next() : 0.5;
    if (SEASON === 'winter') { // bare branches
      const bx = x + w / 2;
      for (const [dx, dy, len] of [[-1, 0.35, 0.45], [1, 0.3, 0.42], [-1, 0.6, 0.3], [1, 0.55, 0.32], [0, 0.1, 0.25]]) {
        const yy = Math.round(y + h * dy);
        for (let k = 0; k < Math.round(w * len); k++) rect(g, Math.round(bx + dx * k), yy - Math.round(k * 0.5), 1, 1, '#6b5440');
        if (SNOW) for (let k = 2; k < Math.round(w * len); k += 3) rect(g, Math.round(bx + dx * k), yy - Math.round(k * 0.5) - 1, 1, 1, SNOWWHITE);
      }
      return;
    }
    const cols = SEASON === 'autumn' ? (v < 0.5 ? ['#b5602a', '#d98b3a'] : ['#c9a13a', '#e2c15a']) : SEASON === 'spring' ? ['#5c9e45', '#8cc66a'] : ['#3e7a3c', '#5c9b4c'];
    const blobs = [[0.5, 0.42, 0.5], [0.28, 0.52, 0.3], [0.72, 0.52, 0.3], [0.5, 0.2, 0.3]];
    for (const [bx, by, br] of blobs) { g.fillStyle = cols[0]; g.beginPath(); g.ellipse(x + w * bx, y + h * by, w * br, h * br * 0.95, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = cols[1]; g.beginPath(); g.ellipse(x + w * 0.42, y + h * 0.28, w * 0.2, h * 0.16, 0, 0, Math.PI * 2); g.fill();
    if (SEASON === 'spring' && v < 0.25) for (let k = 0; k < 4; k++) rect(g, x + w * (0.3 + 0.12 * k), y + h * (0.3 + 0.1 * (k % 2)), 1, 1, '#f7c6d9'); // blossom
  }
  function conifer(g, x, y) { // UK gardens: a small evergreen instead of a palm
    if (!vis(x - 2, y - 2, 16, 20)) return;
    g.fillStyle = PAL.shadow; g.beginPath(); g.ellipse(x + 7, y + 15, 5, 2, 0, 0, Math.PI * 2); g.fill();
    rect(g, x + 6, y + 12, 2, 4, '#5d4632');
    for (let r = 0; r < 5; r++) rect(g, x + 6 - r, y + 2 + r * 2, 2 + 2 * r, 2, r % 2 ? '#2f5d3a' : '#3b6e45');
    if (SNOW) for (let r = 0; r < 5; r++) rect(g, x + 6 - r, y + 2 + r * 2, 1 + r, 1, SNOWWHITE);
  }
  function palm(g, x, y) {
    if (CNSTYLE()) { rainTree(g, x - 2, y - 2, 0.75); return; } // camphor and plane trees line Chinese streets
    if (TEMPERATE()) { conifer(g, x, y); return; }
    if (!vis(x - 4, y - 2, 22, 20)) return;
    g.fillStyle = PAL.shadow; g.beginPath(); g.ellipse(x + 7, y + 15, 6, 2, 0, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 10; i++) rect(g, x + 4 + Math.round(Math.sin(i / 3) * 1), y + 5 + i, 2, 1, i % 2 ? '#8a6a43' : '#9c7a4f');
    const fronds = [[-5, 2, 6, 2], [5, 2, 6, 2], [-3, -1, 5, 2], [4, -1, 5, 2], [0, -3, 3, 4], [-6, 4, 3, 1], [9, 4, 3, 1]];
    for (const [dx, dy, w, h] of fronds) rect(g, x + 3 + dx, y + 4 + dy, w, h, '#3f8f3a');
    rect(g, x + 2, y + 3, 6, 2, '#5fb34f');
    rect(g, x + 4, y + 5, 2, 2, '#6b4f2a'); // coconuts
  }
  function banana(g, x, y) {
    if (TEMPERATE()) { shrub(g, x + 2, y + 4, SEASON === 'winter' ? '#6d7f55' : '#4f8a41'); return; }
    if (!vis(x - 2, y, 16, 14)) return;
    rect(g, x + 4, y + 6, 2, 6, '#7b8f3a');
    for (const [dx, dy, w] of [[-3, 2, 6], [3, 1, 6], [0, -1, 4], [-2, 5, 4], [4, 5, 4]]) rect(g, x + 3 + dx, y + 3 + dy, w, 2, '#6fb342');
  }
  function shrub(g, x, y, col) {
    if (!vis(x - 1, y - 1, 11, 8)) return;
    g.fillStyle = PAL.shadow; g.fillRect(x + 2, y + 4, 7, 2);
    g.fillStyle = col || '#4f9441'; g.beginPath(); g.ellipse(x + 4, y + 3, 4, 3, 0, 0, Math.PI * 2); g.fill();
    rect(g, x + 2, y + 1, 2, 1, '#7cc35f');
  }

  // ---- Ground ----
  // Texture patterns are made once and reused for every tile (a pattern works on any canvas).
  const patterns = new Map();
  // Pattern tiles are painted on the CPU like the map tiles they fill (a GPU canvas drawn
  // into a CPU one has to be read back from the GPU each time).
  const smallCanvas = (w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; };
  const cpu2d = cv => cv.getContext('2d', { willReadFrequently: true });
  // (Made with the drawing area switched off: rect() skips anything outside the area being painted, which
  // would leave holes in a pattern first made while painting a tile away from the map's corner.)
  const memo = (key, make) => {
    let p = patterns.get(key);
    if (!p) { const v = VIEW; VIEW = false; try { p = make(); } finally { VIEW = v; } patterns.set(key, p); }
    return p;
  };
  const grassPattern = g => memo('grass', () => makeGrass(g));
  const tiledPattern = (g, base, line, size, mortar) => memo(`t${base}${line}${size}${mortar}`, () => makeTiled(g, base, line, size, mortar));
  const noisePattern = (g, base, a, b, n) => memo(`n${base}${a}${b}${n}`, () => makeNoise(g, base, a, b, n));
  function makeGrass(g) {
    const cv = smallCanvas(64, 64), G = { base: PAL.grass, tuft: PAL.tuft };
    const t = cpu2d(cv), R = new LES.RNG('grass-tile');
    rect(t, 0, 0, 64, 64, G.base[0]);
    for (let y = 0; y < 64; y += 2) for (let x = 0; x < 64; x += 2) {
      const v = R.next();
      if (v < 0.18) rect(t, x, y, 2, 2, G.base[1]); else if (v < 0.3) rect(t, x, y, 2, 2, G.base[2]); else if (v < 0.33) rect(t, x, y, 2, 2, G.base[3]);
    }
    for (let i = 0; i < 26; i++) { const x = R.int(0, 62), y = R.int(0, 61); rect(t, x, y, 1, 2, G.tuft); rect(t, x + 1, y + 1, 1, 1, G.tuft); }
    return g.createPattern(cv, 'repeat');
  }
  function makeTiled(g, base, line, size, mortar) {
    const cv = smallCanvas(size, size);
    const t = cpu2d(cv);
    rect(t, 0, 0, size, size, base);
    rect(t, 0, 0, size, 1, line); rect(t, 0, 0, 1, size, line);
    if (mortar) rect(t, size / 2, size / 2, 1, 1, line);
    return g.createPattern(cv, 'repeat');
  }
  function makeNoise(g, base, a, b, n) {
    const cv = smallCanvas(48, 48);
    const t = cpu2d(cv), R = new LES.RNG(`noise${base}`);
    rect(t, 0, 0, 48, 48, base);
    for (let i = 0; i < n; i++) rect(t, R.int(0, 47), R.int(0, 47), 1 + R.int(0, 1), 1, R.next() < 0.5 ? a : b);
    return g.createPattern(cv, 'repeat');
  }

  // Winter ground (review task 5): grass and lawns turn frosty through the winter months, or white under
  // lying snow (texture kept); roads, paving, water and painted greens stay as they are. Runs once per
  // painted tile area, after the buildings (gardens are painted with their houses) and before the trees.
  function winterGround(g, x0, y0, w, h) {
    if (!SNOW && SEASON !== 'winter') return;
    const m = g.getTransform(), cw = g.canvas.width, ch = g.canvas.height;
    const dx = Math.max(0, Math.floor(m.a * x0 + m.e)), dy = Math.max(0, Math.floor(m.d * y0 + m.f));
    const dw = Math.min(cw, Math.ceil(m.a * (x0 + w) + m.e)) - dx, dh = Math.min(ch, Math.ceil(m.d * (y0 + h) + m.f)) - dy;
    if (dw <= 0 || dh <= 0) return;
    const img = g.getImageData(dx, dy, dw, dh), px = new Uint32Array(img.data.buffer); // one 32-bit word per pixel (ABGR)
    const k = SNOW ? 0.82 : 0.3, tr = SNOW ? 240 : 205, tg = SNOW ? 244 : 216, tb = SNOW ? 248 : 214;
    let last = -1, out = 0;
    for (let i = 0; i < px.length; i++) {
      const v = px[i];
      if (v === last) { px[i] = out; continue; } // runs of the same colour (most of the ground)
      const r = v & 255, gg = (v >>> 8) & 255, b = (v >>> 16) & 255;
      last = v; out = v;
      // grass-like greens only (not green doors, awnings or roofs)
      if (gg > 110 && r > 70 && gg > r + 15 && b < r) out = ((v & 0xff000000) | (Math.round(b + (tb - b) * k) << 16) | (Math.round(gg + (tg - gg) * k) << 8) | Math.round(r + (tr - r) * k)) >>> 0;
      px[i] = out;
    }
    g.putImageData(img, dx, dy);
  }

  // Ground surface of each district block, before buildings are drawn on it.
  const PAVED = new Set(['O', 'H', 'S', 'M', 'D', 'X', 'V', 'Y', 'N', 'j', 'g']);
  const INDUSTRIAL = new Set(['I', 'W', 'G']);
  // ---- Art upgrade Phase 7: ground textures, pavements, road markings, fences, yards and parked cars from ChatGPT's
  // pictures (assets/art/art-P7.js). Each helper returns null / false without the pictures, and the code look stays.
  const P7 = new Map();
  const p7canvas = (id, turn) => { // a frame as its own canvas (turn: rotated a quarter turn clockwise)
    const k = `${id}|${turn ? 1 : 0}`; let cv = P7.get(k);
    if (cv) return cv;
    const f = LES.ArtPack.frames.get(id); cv = smallCanvas(turn ? f.h : f.w, turn ? f.w : f.h);
    const q = cv.getContext('2d'); q.imageSmoothingEnabled = false;
    if (turn) { q.translate(f.h, 0); q.rotate(Math.PI / 2); }
    q.drawImage(f.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
    P7.set(k, cv); return cv;
  };
  // A repeating texture from a picture (anchored to the map, so tiles painted apart still meet).
  function tex(g, id) {
    if (!artHas(id)) return null;
    const k = `pat|${id}`; let p = P7.get(k);
    if (!p) { p = g.createPattern(p7canvas(id), 'repeat'); P7.set(k, p); }
    return p;
  }
  const put = (g, id, x, y, turn) => { if (!artHas(id)) return false; const cv = p7canvas(id, turn); if (vis(x - 2, y - 2, cv.width + 4, cv.height + 4)) g.drawImage(cv, Math.round(x), Math.round(y)); return true; };
  const ROADKIT = () => `r.${CC()}`;
  const PAVE = { my: 'g.pave.my', uk: 'g.pave.uk', us: 'g.pave.us', cn: 'g.pave.cn' };
  const grassTex = g => tex(g, TEMPERATE() ? 'g.lawn.cool' : 'g.grass');
  // Fences round the plots of a block: [kit] by block code and country (null = no fence).
  const FENCE = {
    my: { K: 'picket', T: 'terrace', B: 'bungalow', C: 'condo', Q: 'mesh', e: 'mesh', E: 'hedge', U: 'hedge', I: 'chainlink', W: 'chainlink', r: 'chainlink' },
    uk: { K: 'ukbrick', T: 'ukrail', B: 'ukhedge', C: 'ukrail', Q: 'ukrail', e: 'ukrail', E: 'ukhedge', U: 'ukhedge', I: 'chainlink', W: 'chainlink', r: 'chainlink' },
    us: { K: 'uspicket', T: 'uspicket', B: 'usstone', C: 'usstone', Q: 'uschain', e: 'uschain', E: 'hedge', U: 'hedge', I: 'uschain', W: 'uschain', r: 'uschain' },
    cn: { K: 'cnwall', T: 'cnwall', B: 'cnwall', C: 'cnrail', Q: 'cnrail', e: 'cnrail', E: 'hedge', U: 'hedge', I: 'chainlink', W: 'chainlink', r: 'chainlink' },
  };
  function fences(g, town, bl, bi) {
    const kit = (FENCE[CC()] || {})[bl.code];
    if (!kit || !artHas(`f.${kit}.front`)) return;
    if (bl.code === 'K' && CC() === 'my' && bi % 2) { if (artHas('f.bamboo.front')) return fencesKit(g, bl, 'bamboo'); }
    fencesKit(g, bl, kit);
  }
  function fencesKit(g, bl, kit) {
    const T = 16, X = bl.x * T, Y = bl.y * T, gate = 6;
    if (!vis(X - 16, Y - 16, 14 * T + 32, 11 * T + 32)) return;
    for (let c = 0; c < 14; c++) put(g, `f.${kit}.front`, X + c * T, Y); // the back fence
    for (let r = 1; r < 10; r++) { put(g, `f.${kit}.side`, X, Y + r * T); put(g, `f.${kit}.side`, X + 13 * T, Y + r * T); }
    for (let c = 0; c < 14; c++) if (c !== gate && c !== gate + 1) put(g, `f.${kit}.front`, X + c * T, Y + 10 * T); // the front, with a gate
    put(g, `f.${kit}.gate`, X + gate * T, Y + 10 * T);
    if (bl.code === 'C') put(g, 'y.guardhouse', X + (gate + 2) * T, Y + 8 * T); // the condo's guardhouse and barrier
  }
  // Small things lying about: on grass, paving, kampung yards and roads (fixed by place).
  const DECALS = { grass: ['d.tuft', 'd.flowers', 'd.worn', 'd.stones', 'd.leaves', 'd.tuft'], pave: ['d.crackpave', 'd.puddle', 'd.paper', 'd.oil', 'd.grate'], yard: ['d.stones', 'd.leaves', 'd.worn', 'd.tuft'], road: ['d.crackroad', 'd.manhole', 'd.oil', 'd.tyres', 'd.puddle2'] };
  function decals(g, kind, X, Y, W, H, seed, n) {
    if (!artHas('d.tuft')) return;
    const R = prng(`decal:${kind}`, seed, X ^ Y), list = DECALS[kind];
    for (let i = 0; i < n; i++) { const id = R.pick(list), x = X + R.int(0, Math.max(0, W - 16)), y = Y + R.int(0, Math.max(0, H - 16)); put(g, id, x, y); }
  }
  // Kampung yards: a laundry pole and a water tank between the houses.
  function kampungYard(g, bl, bi) {
    if (!artHas('y.laundry')) return;
    const X = bl.x * 16, Y = bl.y * 16, R = prng('kyard', bi);
    put(g, TEMPERATE() ? 'y.wheelie' : 'y.laundry', X + (R.next() < 0.5 ? 4 : 8) * 16, Y + 4 * 16);
    if (!TEMPERATE()) put(g, 'y.tank', X + (R.next() < 0.5 ? 8 : 12) * 16, Y + 4 * 16 + 2);
  }

  const FLOWER_CELL = 60; // one flower per 900 px on average: 4 per 60x60 cell
  function drawGround(g, town) {
    const T = town.T, W = town.W * T, H = town.H * T;
    g.fillStyle = grassTex(g) || grassPattern(g);
    if (VIEW) g.fillRect(Math.max(0, VX0), Math.max(0, VY0), Math.min(W, VX1) - Math.max(0, VX0), Math.min(H, VY1) - Math.max(0, VY0)); else g.fillRect(0, 0, W, H);
    const c0 = VIEW ? Math.max(0, Math.floor(VX0 / FLOWER_CELL)) : 0, c1 = Math.ceil((VIEW ? Math.min(W, VX1) : W) / FLOWER_CELL);
    const r0 = VIEW ? Math.max(0, Math.floor(VY0 / FLOWER_CELL)) : 0, r1 = Math.ceil((VIEW ? Math.min(H, VY1) : H) / FLOWER_CELL);
    for (let cy = r0; cy < r1; cy++) for (let cx = c0; cx < c1; cx++) {
      const R = prng('flowers', cx, cy);
      for (let i = 0; i < 4; i++) rect(g, cx * FLOWER_CELL + R.int(0, FLOWER_CELL - 1), cy * FLOWER_CELL + R.int(0, FLOWER_CELL - 1), 1, 1, R.pick(PAL.flowers));
    }
    const pave = tiledPattern(g, PAL.concrete, PAL.concreteLine, 8, true), grav = noisePattern(g, PAL.gravel, '#aea691', '#cbc4b3', 220);
    const dirt = noisePattern(g, PAL.sand, PAL.dirtDark, '#e6d0a3', 160);
    town.blocks.forEach((bl, bi) => {
      const X = (bl.px !== undefined ? bl.px : bl.x) * T, Y = (bl.py !== undefined ? bl.py : bl.y) * T;
      const BW = (bl.pw || 14) * T, BH = (bl.ph || 11) * T;
      if (!vis(X - 22, Y - 12, BW + 44, BH + 24)) return;
      if (PAVED.has(bl.code)) { g.fillStyle = tex(g, PAVE[CC()]) || pave; g.fillRect(X + 2, Y + 2, BW - 4, BH - 4); decals(g, 'pave', X + 4, Y + 4, BW - 8, BH - 8, bi, 5); }
      else if (INDUSTRIAL.has(bl.code)) { g.fillStyle = tex(g, 'g.gravel') || grav; g.fillRect(X + 2, Y + 2, BW - 4, BH - 4); decals(g, 'pave', X + 4, Y + 4, BW - 8, BH - 8, bi, 4); }
      else if (bl.code === 'K' || bl.code === 'A') { // kampung: sandy yards and footpaths
        const R = prng('yard', bi);
        const sand = tex(g, 'g.sand'), earth = tex(g, 'g.earth'), lawnT = tex(g, 'g.lawn.cool');
        if (TEMPERATE()) { rect(g, X + 4, Y + 4, BW - 8, BH - 8, lawnT || PAL.lawn); rect(g, X + BW / 2 - 2, Y, 4, BH, tex(g, PAVE[CC()]) || PAL.pave); } // UK and US: gardens and a paved path
        else for (let i = 0; i < 14; i++) { g.fillStyle = sand || dirt; g.beginPath(); g.ellipse(X + R.int(10, BW - 10), Y + R.int(10, BH - 10), R.int(10, 22), R.int(6, 12), 0, 0, Math.PI * 2); g.fill(); }
        if (!TEMPERATE()) rect(g, X + BW / 2 - 3, Y, 6, BH, earth || PAL.dirt);
        decals(g, 'yard', X + 8, Y + 8, BW - 16, BH - 16, bi, 6); kampungYard(g, bl, bi);
      } else if (bl.code === 'T' || bl.code === 'B' || bl.code === 'C') { // tidy lawns
        const lawn = tex(g, TEMPERATE() ? 'g.lawn.cool' : 'g.lawn');
        rect(g, X + 4, Y + 4, BW - 8, BH - 8, lawn || PAL.lawn);
        if (!lawn) for (let y = Y + 4; y < Y + BH - 4; y += 8) rect(g, X + 4, y, BW - 8, 4, PAL.lawnStripe);
      } else if (!PAVED.has(bl.code)) decals(g, 'grass', X + 8, Y + 8, BW - 16, BH - 16, bi, 5);
      if (bl.code !== 'L') fences(g, town, bl, bi);
    });
    // Roads: built from the pieces that exist (varied towns drop some, a river replaces one). A piece may say how
    // wide it is (Real town: the trunk road 4 tiles, the main street 3); otherwise it is 2 tiles, as it always was.
    const { pieces, nodes } = LES.roadPieces(town);
    const L = town.layout;
    if (L) drawEdge(g, town);
    if (L) drawPlotExtras(g, town);
    if (L && L.river >= 0) drawRiver(g, town);
    if (L) drawGreenways(g, town);
    if (town.real) { drawRealLand(g, town); drawPlotExtras(g, town); }
    const asph = tex(g, 'g.asphalt') || noisePattern(g, PAL.asphalt, PAL.asphaltDark, PAL.asphaltLight, 260);
    const walk = tiledPattern(g, PAL.pave, PAL.paveLine, 6, false), K = ROADKIT(), kit = artHas(`${K}.pN`);
    const RW = 2 * T, ext = T + 8; // pavements run on through junctions; asphalt covers them where roads cross
    const pw = p => (p.rw ? p.rw * T : RW), nw = n => n.w || RW, nh = n => n.h || RW;
    const pvis = p => (p.h ? vis(p.x - 30, p.y - 30, p.w + 60, pw(p) + 60) : vis(p.x - 30, p.y - 30, pw(p) + 60, p.h2 + 60));
    for (const p of pieces) { // pavements and drains on both sides
      if (!pvis(p)) continue;
      const R2 = pw(p);
      g.fillStyle = walk;
      if (kit) { // the country's pavement strips: kerb, pavement and (Malaysia) the monsoon drain, in one picture
        if (p.h) { const x0 = p.x - (p.edge ? 0 : ext), w = p.w + (p.edge ? ext : 2 * ext); g.fillStyle = tex(g, `${K}.pN`); g.fillRect(x0, p.y - 8, w, 8); g.fillStyle = tex(g, `${K}.pS`); g.fillRect(x0, p.y + R2, w, 8); }
        else { const y0 = p.y - (p.edge ? 0 : ext), h = p.h2 + (p.edge ? ext : 2 * ext); g.fillStyle = tex(g, `${K}.pW`); g.fillRect(p.x - 8, y0, 8, h); g.fillStyle = tex(g, `${K}.pE`); g.fillRect(p.x + R2, y0, 8, h); }
        continue;
      }
      if (p.h) {
        const x0 = p.x - (p.edge ? 0 : ext), w = p.w + (p.edge ? ext : 2 * ext);
        g.fillRect(x0, p.y - 6, w, 6); g.fillRect(x0, p.y + R2, w, 6);
        rect(g, x0, p.y - 8, w, 2, PAL.drain); rect(g, x0, p.y + R2 + 6, w, 2, PAL.drain); rect(g, x0, p.y - 8, w, 1, PAL.drainHi);
      } else {
        const y0 = p.y - (p.edge ? 0 : ext), h = p.h2 + (p.edge ? ext : 2 * ext);
        g.fillRect(p.x - 6, y0, 6, h); g.fillRect(p.x + R2, y0, 6, h);
        rect(g, p.x - 8, y0, 2, h, PAL.drain); rect(g, p.x + R2 + 6, y0, 2, h, PAL.drain);
      }
    }
    g.fillStyle = asph;
    for (const p of pieces) { if (!pvis(p)) continue; if (p.h) g.fillRect(p.x, p.y, p.w, pw(p)); else g.fillRect(p.x, p.y, pw(p), p.h2); }
    for (const n of nodes) if (vis(n.x - 20, n.y - 20, nw(n) + 40, nh(n) + 40)) g.fillRect(n.x, n.y, nw(n), nh(n));
    for (const p of pieces) { // kerbs and lane markings (in the middle of the road)
      if (!pvis(p)) continue;
      const R2 = pw(p), mid = R2 / 2;
      if (p.h) {
        if (kit) { for (let x = p.x + 4; x < p.x + p.w - 7; x += 14) put(g, `${K}.dash`, x, p.y + mid - 1); decals(g, 'road', p.x, p.y + 2, p.w, R2 - 4, p.y, Math.floor(p.w / 120)); continue; }
        rect(g, p.x, p.y, p.w, 1, PAL.kerb); rect(g, p.x, p.y + R2 - 1, p.w, 1, PAL.kerb);
        for (let x = p.x + 4; x < p.x + p.w - 7; x += 14) rect(g, x, p.y + mid - 1, 7, 2, PAL.laneY);
      } else {
        if (kit) { for (let y = p.y + 4; y < p.y + p.h2 - 7; y += 14) put(g, `${K}.dash`, p.x + mid - 1, y, true); decals(g, 'road', p.x + 2, p.y, R2 - 4, p.h2, p.x, Math.floor(p.h2 / 120)); continue; }
        rect(g, p.x, p.y, 1, p.h2, PAL.kerb); rect(g, p.x + R2 - 1, p.y, 1, p.h2, PAL.kerb);
        for (let y = p.y + 4; y < p.y + p.h2 - 7; y += 14) rect(g, p.x + mid - 1, y, 2, 7, PAL.laneY);
      }
    }
    for (const n of nodes) {
      const W2 = nw(n), H2 = nh(n);
      if (!vis(n.x - 20, n.y - 20, W2 + 40, H2 + 40)) continue;
      if (n.deg >= 3 && kit) { // the country's zebra crossings (one per 2 tiles of road width)
        for (let k = 0; k < H2 / RW; k++) { if (n.W) put(g, `${K}.zebra`, n.x - 11, n.y + k * RW, true); if (n.E) put(g, `${K}.zebra`, n.x + W2 + 3, n.y + k * RW, true); }
        for (let k = 0; k < W2 / RW; k++) { if (n.N) put(g, `${K}.zebra`, n.x + k * RW, n.y - 11); if (n.S) put(g, `${K}.zebra`, n.x + k * RW, n.y + H2 + 3); }
      } else if (n.deg >= 3) { // zebra crossings on every arm of a junction
        for (let i = 0; i < H2 / 8; i++) { if (n.W) rect(g, n.x - 11, n.y + 2 + i * 8, 8, 4, PAL.laneW); if (n.E) rect(g, n.x + W2 + 3, n.y + 2 + i * 8, 8, 4, PAL.laneW); }
        for (let i = 0; i < W2 / 8; i++) { if (n.N) rect(g, n.x + 2 + i * 8, n.y - 11, 4, 8, PAL.laneW); if (n.S) rect(g, n.x + 2 + i * 8, n.y + H2 + 3, 4, 8, PAL.laneW); }
      }
      if (n.deg >= 2 && n.deg < 3) { rect(g, n.x + T - 3, n.y + T - 3, 6, 6, PAL.asphaltLight); rect(g, n.x + T - 2, n.y + T - 2, 4, 4, '#3a3d44'); } // manhole
    }
    drawJunctions(g, town, RW, asph);
    if (L) { drawAvenues(g, town, pieces); if (L.river >= 0) drawBridges(g, town); }
    if (town.real) drawRealStreets(g, town, pieces);
  }

  // ---- Real town (js/data/town-real.js): the river, the coast, hills and the open land, then bridges and palms ----
  function drawRealLand(g, town) {
    const P = town.real, T = town.T, W = town.W * T, H = town.H * T;
    for (const o of P.open || []) { // the land the town has not reached: oil palm, padi or forest
      const X = o.px * T, Y = o.py * T, w = o.pw * T, h = o.ph * T;
      if (!vis(X, Y, w, h)) continue;
      if (o.wild === 'padi') { rect(g, X + 4, Y + 4, w - 8, h - 8, '#9cc45a'); for (let y = Y + 8; y < Y + h - 6; y += 6) rect(g, X + 6, y, w - 12, 1, '#7fa84a'); rect(g, X + 4, Y + h / 2, w - 8, 2, '#c9b27a'); }
      else if (o.wild === 'palm') { const R = prng('rpalm', o.px, o.py); for (let y = Y + 10; y < Y + h - 10; y += 26) for (let x = X + 10 + (y / 26 % 2) * 12; x < X + w - 14; x += 26) palm(g, x, y - 18 + R.int(-2, 2)); }
      else { const R = prng('rforest', o.px, o.py); for (let i = 0; i < w * h / 700; i++) rainTree(g, X + R.int(0, w - 16), Y + R.int(0, h - 16), 0.8 + R.next() * 0.5, R); }
    }
    for (const hl of P.hills || []) { // forested hills in a far corner
      const X = hl.x * T, Y = hl.y * T, r = hl.r * T;
      if (!vis(X - r, Y - r, 2 * r, 2 * r)) continue;
      const R = prng('rhill', hl.x, hl.y);
      g.fillStyle = '#4f7f3c'; g.beginPath(); g.ellipse(X, Y, r, r * 0.8, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#5d8f45'; g.beginPath(); g.ellipse(X - r * 0.1, Y - r * 0.12, r * 0.65, r * 0.5, 0, 0, Math.PI * 2); g.fill();
      for (let i = 0; i < r * r / 900; i++) { const a = R.next() * Math.PI * 2, d = Math.sqrt(R.next()) * r * 0.85; rainTree(g, X + Math.cos(a) * d - 8, Y + Math.sin(a) * d * 0.8 - 8, 0.9 + R.next() * 0.5, R); }
    }
    if (P.sea) { // the coast: beach, surf and the sea, fishing boats offshore
      const east = P.sea.side === 'e', line = P.sea.line, len = east ? H : W;
      const k0 = VIEW ? Math.max(0, ((east ? VY0 : VX0) & ~1) - 2) : 0, k1 = VIEW ? Math.min(len, (east ? VY1 : VX1) + 2) : len;
      for (let k = k0; k < k1; k += 2) {
        const t = Math.min(line.length - 1, Math.floor(k / T)), d = line[t] * T + Math.sin(k / 17) * 3, span = (east ? W : H) - d;
        const band = (from, size, col) => (east ? rect(g, from, k, size, 2, col) : rect(g, k, from, 2, size, col));
        band(d - 26, 26, tex(g, 'g.beach') || PAL.sand); band(d, span, tex(g, 'g.sea') || '#3a8fc0'); band(d, 4, '#d7f0f7');
        if (k % 6 === 0) band(d + 12 + (k * 7) % 40, 1, '#62aad2');
      }
      const R = prng('rsea', 1);
      for (let i = 0; i < Math.max(2, len / 300); i++) { const k = R.int(20, len - 40), t = Math.min(line.length - 1, Math.floor(k / T)), off = line[t] * T + 30 + R.int(0, 60), x = east ? off : k, y = east ? k : off; rect(g, x, y + 4, 16, 4, '#b5483a'); rect(g, x + 2, y + 8, 12, 2, '#7a2632'); rect(g, x + 7, y - 4, 1, 8, '#6e4e31'); rect(g, x + 8, y - 3, 5, 5, '#f4f1e8'); }
    }
    if (P.river) { // the river winds down from the north, with muddy banks and reeds
      const pts = P.river.pts, rw = P.river.w * T, water = tex(g, 'g.river'), mud = tex(g, 'g.mud') || PAL.sand;
      const y0 = VIEW ? Math.max(0, (VY0 & ~1) - 2) : 0, y1 = VIEW ? Math.min(H, VY1 + 2) : H;
      for (let y = y0; y < y1; y += 2) {
        const t = y / T, i = Math.min(pts.length - 2, Math.floor(t)), f = t - i, x = (pts[i] + (pts[i + 1] - pts[i]) * f) * T;
        rect(g, x - 5, y, rw + 10, 2, mud); rect(g, x, y, rw, 2, water || '#3f8fb5');
        if (!water) rect(g, x + 3, y, rw - 6, 2, '#4a9cc2');
        if (y % 10 === 0) rect(g, x + rw / 2 + Math.sin(y) * rw / 3, y, 5, 1, '#7cc3e0');
      }
      const R = prng('rriver', 1);
      for (let i = 0; i < H / 40; i++) { const y = R.int(0, H - 6), t = Math.floor(y / T), side = R.next() < 0.5, x = pts[Math.min(pts.length - 1, t)] * T + (side ? -8 : rw + 6); rect(g, x, y, 1, 4, '#5f8f43'); rect(g, x + 2, y + 1, 1, 3, '#6fa34b'); }
    }
  }
  function drawRealStreets(g, town, pieces) {
    const T = town.T;
    for (const p of pieces) {
      const R2 = (p.rw || 2) * T;
      if (p.bridge && p.h) { // railings on the bridge
        const X0 = p.bridge.x0 * T, X1 = p.bridge.x1 * T;
        if (vis(X0, p.y - 12, X1 - X0, R2 + 24)) for (const yy of [p.y - 9, p.y + R2 + 7]) { rect(g, X0, yy, X1 - X0, 2, '#cfc6b0'); for (let x = X0; x < X1; x += 6) rect(g, x, yy - 2, 1, 2, '#a59f92'); }
      }
      if (!(p.h ? vis(p.x - 20, p.y - 40, p.w + 40, R2 + 80) : vis(p.x - 40, p.y - 20, R2 + 80, p.h2 + 40))) continue;
      const R = prng('ravenue', p.x, p.y);
      if (p.h && p.kind === 'trunk' && !p.bridge) for (let x = p.x + 14; x < p.x + p.w - 14; x += 40) { palm(g, x, p.y - 26); palm(g, x + 20, p.y + R2 + 2); } // palms along the trunk road
      if (!p.h && p.kind === 'main') for (let y = p.y + 8; y < p.y + p.h2 - 16; y += 40) { rainTree(g, p.x - 20, y, 0.7, R); rainTree(g, p.x + R2 + 6, y + 20, 0.7, R); } // shade trees on the main street
    }
  }

  // Roundabouts (island, ring, give-way teeth) and traffic-light stop lines and poles.
  // The lamps themselves are drawn each frame by the renderer (they change colour).
  function drawJunctions(g, town, RW, asph) {
    const T = town.T;
    for (const n of LES.junctions(town)) {
      const JW = n.w || RW, JH = n.h || RW, cx = n.x + JW / 2, cy = n.y + JH / 2, big = Math.max(JW, JH) > RW; // (a Real town's junction of wider roads is bigger)
      if (!vis(n.x - 24, n.y - 24, JW + 48, JH + 48)) continue;
      if (n.type === 'roundabout') {
        const ring = big ? Math.max(JW, JH) / 2 + 6 : 20;
        g.fillStyle = asph; g.beginPath(); g.arc(cx, cy, ring, 0, Math.PI * 2); g.fill();
        g.strokeStyle = PAL.laneW; g.lineWidth = 1; g.setLineDash([3, 3]); g.beginPath(); g.arc(cx, cy, ring - 6, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
        if (big) { g.fillStyle = '#d9d2c3'; g.beginPath(); g.arc(cx, cy, ring - 12, 0, Math.PI * 2); g.fill(); g.fillStyle = '#7fbf5a'; g.beginPath(); g.arc(cx, cy, ring - 13, 0, Math.PI * 2); g.fill(); rect(g, cx - 2, cy - 14, 4, 16, '#cfc6b0'); rect(g, cx - 4, cy + 1, 8, 3, '#a59f92'); rect(g, cx - 1, cy - 17, 2, 3, '#f2c14e'); continue; } // a monument on the big roundabout
        // A small central island (kept clear of the lanes vehicles drive in): kerb, grass, a shrub and flowers.
        if (put(g, `${ROADKIT()}.island`, cx - 12, cy - 12)) { /* the island picture */ } else {
        g.fillStyle = '#d9d2c3'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#7fbf5a'; g.beginPath(); g.arc(cx, cy, 5, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#3c7d3a'; g.beginPath(); g.arc(cx, cy - 1, 3, 0, Math.PI * 2); g.fill();
        for (const f of [[-4, 1, '#f28482'], [3, 1, '#ffd166'], [-1, 3, '#ffffff']]) rect(g, cx + f[0], cy + f[1], 1, 1, f[2]); }
        const teeth = (x, y, dx, dy) => { for (let k = 0; k < 3; k++) rect(g, x + dx * k * 5, y + dy * k * 5, 3, 3, PAL.laneW); };
        if (n.W) teeth(n.x - 4, n.y + JH / 2 + 2, 0, 1); if (n.E) teeth(n.x + JW + 1, n.y + 2, 0, 1); // give way to traffic on the roundabout (left-hand traffic)
        if (n.N) teeth(n.x + 2, n.y - 4, 1, 0); if (n.S) teeth(n.x + JW / 2 + 2, n.y + JH + 1, 1, 0);
      } else if (n.type === 'lights') {
        if (n.W) rect(g, n.x - 2, n.y + JH / 2, 2, JH / 2, PAL.laneW); if (n.E) rect(g, n.x + JW, n.y, 2, JH / 2, PAL.laneW); // stop lines on the inbound lanes
        if (n.N) rect(g, n.x, n.y - 2, JW / 2, 2, PAL.laneW); if (n.S) rect(g, n.x + JW / 2, n.y + JH, JW / 2, 2, PAL.laneW);
        for (const [px, py] of [[n.x - 6, n.y - 12], [n.x + JW + 4, n.y + JH - 4]]) { rect(g, px, py, 2, 12, '#4a4f57'); rect(g, px + 2, py + 11, 2, 2, 'rgba(0,0,0,0.25)'); } // poles
        for (const [px, py] of [[n.x + JW + 4, n.y - 12], [n.x - 6, n.y + JH - 4]]) { rect(g, px, py, 2, 12, '#4a4f57'); }
      }
    }
  }

  // A river winding down one north-south gap, with sandy banks and a few reeds.
  function drawRiver(g, town) {
    const T = town.T, c = town.layout.river, X0 = (town.colX[c] + 14 + town.layout.padX[c]) * T, Wd = town.layout.gapX[c] * T, H = (town.layout.edge.side === 's' ? town.H - town.layout.edge.size : town.H) * T;
    const R = prng('river', c), mid = X0 + Wd / 2, ph = R.next() * 6;
    if (!vis(X0 - 2 * T, 0, Wd + 4 * T, H)) return;
    if (UKSTYLE()) { // a canal: straight, stone-edged, a towpath on one side and moored narrowboats
      const y0 = VIEW ? Math.max(0, VY0 - 2) : 0, y1 = VIEW ? Math.min(H, VY1 + 2) : H, half = Math.round(T * 0.95);
      rect(g, mid - half - 10, y0, 2 * half + 20, y1 - y0, PAL.grass[2]);
      rect(g, mid - half - 9, y0, 7, y1 - y0, PAL.dirt); // towpath
      rect(g, mid - half - 2, y0, 2, y1 - y0, '#8d8f8a'); rect(g, mid + half, y0, 2, y1 - y0, '#8d8f8a'); // stone edges
      rect(g, mid - half, y0, 2 * half, y1 - y0, tex(g, 'g.river') || '#3d6e7a');
      for (let y = y0 - (y0 % 12); y < y1; y += 12) rect(g, mid - half / 2 + (y % 24 ? 4 : -4), y, 6, 1, '#5d8f9a');
      for (let y = 30; y < H - 40; y += 170) { // narrowboats
        if (y + 34 < y0 || y > y1) continue;
        const cols = [['#1d3557', '#c1121f'], ['#2d6a4f', '#e9c46a'], ['#7a2632', '#f1faee']][(y / 170 | 0) % 3];
        rect(g, mid + half - 9, y, 7, 34, cols[0]); rect(g, mid + half - 8, y + 4, 5, 26, cols[1]); rect(g, mid + half - 7, y + 6, 3, 22, '#5b4a3f');
      }
      return;
    }
    const at = y => mid + Math.sin(y / 70 + ph) * T * 0.55 + Math.sin(y / 23 + ph * 2) * 3;
    for (let y = VIEW ? Math.max(0, (VY0 & ~1) - 2) : 0; y < (VIEW ? Math.min(H, VY1 + 2) : H); y += 2) {
      const cx = at(y), half = T * 1.35 + Math.sin(y / 41 + ph) * 3;
      const water = tex(g, 'g.river');
      rect(g, cx - half - 4, y, 2 * half + 8, 2, tex(g, 'g.mud') || PAL.sand);
      rect(g, cx - half, y, 2 * half, 2, water || '#3f8fb5');
      if (!water) rect(g, cx - half + 3, y, 2 * half - 6, 2, '#4a9cc2');
      if (y % 10 === 0) rect(g, cx - half / 2 + Math.sin(y) * half / 2, y, 5, 1, '#7cc3e0');
    }
    for (let i = 0; i < H / 40; i++) { const y = R.int(0, H - 6), side = R.next() < 0.5 ? -1 : 1, x = at(y) + side * (T * 1.35 + 3); rect(g, x, y, 1, 4, '#5f8f43'); rect(g, x + 2, y + 1, 1, 3, '#6fa34b'); }
  }
  // Railings where roads cross the river.
  function drawBridges(g, town) {
    const T = town.T, c = town.layout.river, X0 = (town.colX[c] + 14 + town.layout.padX[c]) * T, Wd = town.layout.gapX[c] * T;
    for (let j = 0; j < town.rows; j++) {
      const y = town.roadsY[j] * T;
      for (const yy of [y - 9, y + 2 * T + 7]) { rect(g, X0, yy, Wd, 2, '#cfc6b0'); for (let x = X0; x < X0 + Wd; x += 6) rect(g, x, yy - 2, 1, 2, '#a59f92'); }
    }
  }
  // Where a road piece was dropped (superblocks) a shaded footpath joins the blocks.
  function drawGreenways(g, town) {
    const T = town.T, L = town.layout;
    const path = (x, y, w, h) => { rect(g, x, y, w, h, PAL.sand); rect(g, x, y, w, 1, PAL.dirtDark); };
    for (let c = 0; c < town.cols; c++) for (let r = 0; r < town.rows; r++) {
      if (L.vseg[c][r] || c === L.river) continue;
      const x = town.roadsX[c] * T, y0 = r === 0 ? 0 : (town.roadsY[r - 1] + 2) * T, y1 = town.roadsY[r] * T;
      if (!vis(x - 30, y0 - 10, 2 * T + 60, y1 - y0 + 30)) continue;
      const R = prng('gwv', c, r);
      rect(g, x - 10, y0 + 2, 2 * T + 20, y1 - y0 - 4, PAL.lawn); // the two blocks join into one superblock
      path(x + T - 3, y0, 6, y1 - y0);
      for (let y = y0 + 8; y < y1 - 16; y += 34) { rainTree(g, x - 2, y, 0.8, R); rainTree(g, x + T + 4, y + 16, 0.8, R); }
    }
    for (let j = 0; j < town.rows; j++) for (let c = 0; c < town.cols; c++) {
      if (L.hseg[j][c]) continue;
      const y = town.roadsY[j] * T, x0 = c === 0 ? 0 : (town.roadsX[c - 1] + 2) * T, x1 = town.roadsX[c] * T;
      if (!vis(x0 - 10, y - 30, x1 - x0 + 30, 2 * T + 60)) continue;
      const R = prng('gwh', j, c);
      rect(g, x0 + 2, y - 10, x1 - x0 - 4, 2 * T + 20, PAL.lawn);
      path(x0, y + T - 3, x1 - x0, 6);
      for (let x = x0 + 10; x < x1 - 20; x += 40) { shrub(g, x, y + 2); rainTree(g, x + 18, y + T + 4, 0.75, R); }
    }
  }
  // Spare ground around a varied town's buildings: car parks, playgrounds and gardens.
  const HOMES = new Set(['K', 'A', 'F', 'T', 'C', 'B', 'R']);
  function drawPlotExtras(g, town) {
    const T = town.T;
    town.blocks.forEach((bl, bi) => {
      if (bl.px === undefined || bl.code === 'L' || bl.code === 'Z' || bl.code === 'P') return;
      const strips = [];
      const wl = bl.x - bl.px, wr = bl.px + bl.pw - bl.x - 14, ht = bl.y - bl.py, hb = bl.py + bl.ph - bl.y - 11;
      if (wl >= 2) strips.push({ x: bl.px, y: bl.y, w: wl, h: 11 });
      if (wr >= 2) strips.push({ x: bl.x + 14, y: bl.y, w: wr, h: 11 });
      if (ht >= 2) strips.push({ x: bl.px, y: bl.py, w: bl.pw, h: ht });
      if (hb >= 2) strips.push({ x: bl.px, y: bl.y + 11, w: bl.pw, h: hb });
      strips.forEach((st, i) => {
        const X = st.x * T + 3, Y = st.y * T + 3, W = st.w * T - 6, H = st.h * T - 6;
        if (!vis(X - 4, Y - 6, W + 14, H + 12)) return;
        const pick = (bl.c * 7 + bl.r * 13 + i) % 3, R = prng('plot', bi, i);
        if (!HOMES.has(bl.code) || (bl.code === 'F' || bl.code === 'C') && pick === 0) carPark(g, X, Y, W, H, R);
        else if (pick === 1) playground(g, X, Y, W, H);
        else garden(g, X, Y, W, H, R);
      });
    });
  }
  function carPark(g, X, Y, W, H, R) {
    rect(g, X, Y, W, H, tex(g, 'g.carpark') || '#5a5e66'); rect(g, X, Y, W, 1, PAL.kerb); rect(g, X, Y + H - 1, W, 1, PAL.kerb);
    const across = W >= H, cars = artHas('c.down.0') && H >= 20;
    if (across) for (let x = X + 2; x + 14 < X + W; x += 16) { rect(g, x, Y + 2, 1, Math.min(cars ? 17 : 10, H - 4), '#e8e4da'); if (R.next() < 0.6) { const col = R.pick(['#e63946', '#457b9d', '#f1faee', '#2a9d8f', '#e9c46a', '#14141a']); if (cars) put(g, `c.down.${R.int(0, 5)}`, x + 2, Y + 2); else car(g, x + 2, Y + 3, col); } }
    else for (let y = Y + 2; y + 9 < Y + H; y += 10) { rect(g, X + 2, y, Math.min(16, W - 4), 1, '#e8e4da'); if (R.next() < 0.6) car(g, X + 3, y + 2, R.pick(['#e63946', '#457b9d', '#f1faee', '#2a9d8f', '#e9c46a'])); }
  }
  function playground(g, X, Y, W, H) {
    if (artHas('y.swings') && W >= 36 && H >= 18) { // the playground pictures on sand
      rect(g, X, Y, W, H, tex(g, 'g.sand'));
      const items = ['y.swings', 'y.slide', 'y.climb', 'y.sandpit', 'y.seesaw'];
      let x = X + 2; for (const id of items) { const [w, h] = LES.ArtPack.size(id); if (x + w > X + W - 2 || h > H - 2) break; put(g, id, x, Y + Math.floor((H - h) / 2)); x += w + 3; }
      return;
    }
    rect(g, X, Y, W, H, '#e3c98f'); rect(g, X + 1, Y + 1, W - 2, H - 2, '#ead6a3');
    const cx = X + Math.min(W, 40) / 2, cy = Y + Math.min(H, 30) / 2;
    rect(g, cx - 8, cy - 6, 2, 10, '#e63946'); rect(g, cx + 6, cy - 6, 2, 10, '#e63946'); rect(g, cx - 8, cy - 7, 16, 2, '#e63946'); // swings
    rect(g, cx - 4, cy - 4, 1, 6, '#555'); rect(g, cx + 2, cy - 4, 1, 6, '#555'); rect(g, cx - 5, cy + 2, 3, 1, '#2a9d8f'); rect(g, cx + 1, cy + 2, 3, 1, '#2a9d8f');
    if (W > 44 || H > 34) { const sx = X + W - 22, sy = Y + H - 18; rect(g, sx, sy, 4, 12, '#f4a261'); for (let i = 0; i < 10; i++) rect(g, sx + 4 + i, sy + 2 + i, 2, 1, '#3a86ff'); } // slide
  }
  function garden(g, X, Y, W, H, R) {
    rect(g, X, Y, W, H, tex(g, TEMPERATE() ? 'g.lawn.cool' : 'g.lawn') || '#7fbf5a');
    if (artHas('y.pond') && W >= 48 && H >= 30) { put(g, 'y.pond', X + W - 36, Y + 4); put(g, 'y.bench', X + 6, Y + H - 12); put(g, 'y.pots', X + 6, Y + 4); return; }
    for (let i = 0; i < Math.max(2, W * H / 500); i++) shrub(g, X + R.int(0, Math.max(1, W - 10)), Y + R.int(0, Math.max(1, H - 8)), R.pick(['#4f9441', '#d65a8a', '#f4a261', '#4f9441']));
    if (W >= 20 && H >= 10) { rect(g, X + W / 2 - 5, Y + H / 2, 10, 2, PAL.wood); rect(g, X + W / 2 - 5, Y + H / 2 + 2, 1, 2, PAL.woodDark); rect(g, X + W / 2 + 4, Y + H / 2 + 2, 1, 2, PAL.woodDark); }
  }
  // The coast (beach, sea and fishing boats) or a forested hill range along one edge.
  function drawEdge(g, town) {
    const e = town.layout.edge;
    if (!e || !e.size) return;
    const T = town.T, W = town.W * T, H = town.H * T, sz = e.size * T, R = prng('edge', e.side === 'e' ? 1 : 2);
    const east = e.side === 'e', len = east ? H : W, base = east ? W - sz : H - sz;
    if (!vis(east ? base - 40 : 0, east ? 0 : base - 40, east ? sz + 40 : W, east ? H : sz + 40)) return;
    const wav = k => Math.sin(k / 53) * 10 + Math.sin(k / 17) * 4;
    const k0 = VIEW ? Math.max(0, ((east ? VY0 : VX0) & ~1) - 2) : 0, k1 = VIEW ? Math.min(len, (east ? VY1 : VX1) + 2) : len;
    for (let k = k0; k < k1; k += 2) {
      const d = base + 10 + wav(k); // distance from the town side where the land ends
      const span = (east ? W : H) - d;
      const bandRect = (from, size, col) => east ? rect(g, from, k, size, 2, col) : rect(g, k, from, 2, size, col);
      if (e.kind === 'sea') {
        bandRect(d - 8, 8 + 18, tex(g, 'g.beach') || PAL.sand);
        bandRect(d + 18, span, tex(g, 'g.sea') || '#3a8fc0');
        bandRect(d + 18, 4, '#d7f0f7');
        if (k % 6 === 0) bandRect(d + 30 + (k * 7) % 40, 1, '#62aad2');
      } else {
        bandRect(d - 6, span + 6, '#4f7f3c');
        bandRect(d - 6, 3, '#3f6a30');
      }
    }
    if (e.kind === 'sea') {
      for (let i = 0; i < Math.max(2, len / 300); i++) { // fishing boats (perahu)
        const k = R.int(20, len - 40), off = base + 50 + R.int(0, sz - 80);
        const x = east ? off : k, y = east ? k : off;
        rect(g, x, y + 4, 16, 4, '#b5483a'); rect(g, x + 2, y + 8, 12, 2, '#7a2632'); rect(g, x + 7, y - 4, 1, 8, '#6e4e31'); rect(g, x + 8, y - 3, 5, 5, '#f4f1e8');
      }
    } else {
      for (let i = 0; i < len * sz / 260; i++) { const k = R.int(0, len - 10), off = base + 12 + R.int(0, sz - 24); rainTree(g, east ? off : k, east ? k : off, 0.9 + R.next() * 0.5, R); }
    }
  }

  // Tree-lined avenues: palms or rain trees in the verges beside the pavements.
  function drawAvenues(g, town, pieces) {
    const T = town.T, L = town.layout;
    for (const p of pieces) {
      if (!(p.h ? vis(p.x - 20, p.y - 40, p.w + 40, 2 * T + 80) : vis(p.x - 40, p.y - 20, 2 * T + 80, p.h2 + 40))) continue;
      const R = prng('avenue', p.x, p.y);
      if (p.h && L.avenueY.includes(p.j)) for (let x = p.x + 10; x < p.x + p.w - 10; x += 36) { palm(g, x, p.y - 26); palm(g, x + 18, p.y + 2 * T + 2); }
      if (!p.h && L.avenueX.includes(p.c)) for (let y = p.y + 6; y < p.y + p.h2 - 14; y += 36) { rainTree(g, p.x - 20, y, 0.75, R); rainTree(g, p.x + 2 * T + 6, y + 18, 0.75, R); }
    }
  }

  // ---- Building painters (3/4 view; every kind keeps its footprint) ----
  const SHOP_COLOURS = ['#f4a261', '#e9c46a', '#a8dadc', '#f6bd60', '#cdb4db', '#90be6d', '#f28482', '#84a59d'];
  const TERRACE_WALLS = ['#f3ead7', '#f6e1c6', '#e4eedb', '#f1dfe4', '#e2e8f0'];

  // ---- Country versions of shop lots and eateries (Malaysia keeps the shophouse, mamak and hawker centre) ----
  // UK: a Victorian high-street shop with a painted shopfront; US: a Main Street storefront with a
  // false-front parapet and an awning; China: a ground-floor shop under a tiled flat with a red signboard.
  // Outside Malaysia the business sign is a fascia above the shop window (shopSignBox), not the upper floor.
  const SHOPFRONT = {
    uk: ['#1f3d2b', '#1d3557', '#6b1f2a', '#1b1b22', '#2f4858', '#5b3a29'],
    us: ['#b23a48', '#2a6f97', '#2d6a4f', '#d08c2c', '#5c4d7d', '#3d405b'],
  };
  const US_BRICK = ['#9c5442', '#a9785a', '#c7a07a', '#8a8f94'];
  const shopSignBox = () => (artHas(`town.shoplot.${CC()}`) ? { y: 29, h: 7, lines: 1, style: TEMPERATE() ? (LES.Countries.pack.art || {}).style : 'my', art: true } // the picture's own sign band
    : TEMPERATE() ? { y: 22, h: 12, lines: 2, style: (LES.Countries.pack.art || {}).style } : { y: 7, h: 20, lines: 3, style: 'my' });
  function lantern(g, x, y) { // a red Chinese lantern with a gold tassel
    rect(g, x + 1, y - 1, 2, 1, '#c9a227'); rect(g, x, y, 4, 4, '#d62828'); rect(g, x + 1, y, 1, 4, '#ef476f'); rect(g, x + 1, y + 4, 2, 2, '#f2c14e');
    addLight(x, y, 4, 4, 1, 'rgba(255,90,60,0.95)');
  }
  function shopUK(g, b, X, Y, W, H) {
    // Variants: 0 brick with two sash windows, 1 brick with a wide oriel window and the chimney on the left,
    // 2 painted stucco without window boxes.
    const v = variant(b, 3), R = W - 1, brick = v === 2 ? ['#ece4d2', '#e4ddd0', '#efe6cf'][b.id % 3] : BRICK[b.id % BRICK.length], paint = SHOPFRONT.uk[b.id % SHOPFRONT.uk.length];
    castShadow(g, X, Y, R, H, 3);
    roof(g, X, Y, R, 7, v === 2 ? PAL.roof.slate : shade(PAL.roof.slate, v === 1 ? 0.9 : 1), 'gable');
    const cx = v === 1 ? X + 6 : X + R - 15;
    rect(g, cx, Y - 4, 9, 6, shade(v === 2 ? '#b5614a' : brick, 0.9)); rect(g, cx, Y - 4, 9, 1, '#cfc6b0'); // chimney stack and pots
    rect(g, cx + 1, Y - 7, 2, 3, '#b5614a'); rect(g, cx + 5, Y - 7, 2, 3, '#b5614a');
    facade(g, X, Y + 6, R, 16, brick);
    if (v !== 2) for (let y = Y + 10; y < Y + 21; y += 3) rect(g, X + 1, y, R - 2, 1, shade(brick, 0.92));
    if (v === 1) { // a wide oriel window on corbels
      rect(g, X + 18, Y + 8, 26, 2, '#e8e1d0'); rect(g, X + 19, Y + 10, 24, 10, '#f7f4ec'); rect(g, X + 20, Y + 11, 22, 8, PAL.glass);
      for (const mx of [X + 27, X + 34]) rect(g, mx, Y + 11, 1, 8, '#f7f4ec');
      rect(g, X + 20, Y + 20, 22, 1, shade(brick, 0.7)); addLight(X + 20, Y + 11, 22, 8, 0.35);
    }
    if (v !== 1) for (const wx of [X + 8, X + 41]) { // sash windows with stone lintels and a window box
      rect(g, wx - 1, Y + 8, 16, 2, '#e8e1d0');
      rect(g, wx, Y + 10, 14, 9, '#f7f4ec'); rect(g, wx + 1, Y + 11, 12, 7, PAL.glass); rect(g, wx + 1, Y + 14, 12, 1, '#f7f4ec'); rect(g, wx + 6, Y + 11, 1, 7, '#f7f4ec');
      addLight(wx + 1, Y + 11, 12, 7, 0.35);
      if (v === 0) { rect(g, wx, Y + 19, 14, 2, '#5b3a29'); for (let k = 0; k < 5; k++) rect(g, wx + 1 + k * 3, Y + 18, 2, 1, ['#f28482', '#f6d55c', '#ffffff'][(b.id + k) % 3]); }
    }
    rect(g, X, Y + 22, R, H - 22, paint); // the painted shopfront: fascia, pilasters, display window, recessed door
    rect(g, X, Y + 22, R, 1, shade(paint, 1.5)); rect(g, X, Y + 34, R, 1, shade(paint, 0.6));
    for (const px of [X, X + R - 3]) { rect(g, px, Y + 22, 3, H - 22, shade(paint, 1.3)); rect(g, px + 2, Y + 22, 1, H - 22, shade(paint, 0.8)); }
    rect(g, X + 5, Y + 36, 38, 8, PAL.glass); rect(g, X + 5, Y + 36, 38, 1, PAL.glassHi);
    for (let mx = X + 14; mx < X + 43; mx += 10) rect(g, mx, Y + 36, 1, 8, shade(paint, 1.3));
    rect(g, X + 5, Y + 44, 38, 3, shade(paint, 0.75)); // stallriser
    addLight(X + 5, Y + 36, 38, 8, 0.6, 'rgba(255,226,160,0.9)');
    rect(g, X + 47, Y + 36, 12, 11, shade(paint, 0.55)); door(g, X + 53, Y + 47, 8, 10, shade(paint, 1.15));
    rect(g, X + 47, Y + 36, 12, 2, '#9fd3e0'); // fanlight
  }
  function shopUS(g, b, X, Y, W, H) {
    // Variants: 0 stepped false front, 1 flat cornice with dentils, 2 a tall name panel and arched windows.
    const v = variant(b, 3), R = W - 1, wall = US_BRICK[b.id % US_BRICK.length], trim = SHOPFRONT.us[b.id % SHOPFRONT.us.length];
    castShadow(g, X, Y, R, H, 3);
    if (v === 0) { rect(g, X + 18, Y - 3, R - 36, 5, wall); rect(g, X + 18, Y - 3, R - 36, 1, '#e8e1d0'); } // stepped false-front parapet
    else if (v === 2) { rect(g, X + 10, Y - 6, R - 20, 8, wall); rect(g, X + 10, Y - 6, R - 20, 1, '#e8e1d0'); rect(g, X + 14, Y - 4, R - 28, 4, shade(wall, 0.8)); }
    rect(g, X, Y + 1, R, 6, '#6b6f76'); rect(g, X + 2, Y + 2, R - 4, 4, '#5d6168'); // flat roof behind it
    rect(g, X + 4, Y + 2, 6, 4, '#c9ced3'); rect(g, X + 5, Y + 3, 4, 2, '#8e969e'); // rooftop AC
    rect(g, X, Y + 6, R, 2, '#e8e1d0'); rect(g, X, Y + 8, R, 1, shade(wall, 0.6)); // cornice
    if (v === 1) for (let dx = 1; dx < R - 1; dx += 3) rect(g, X + dx, Y + 8, 1, 1, '#e8e1d0'); // dentils
    facade(g, X, Y + 8, R, 14, wall);
    for (const wx of [X + 6, X + 26, X + 46]) {
      rect(g, wx - 1, Y + 10, 13, 10, '#f4f1e8'); rect(g, wx, Y + 11, 11, 8, PAL.glass); rect(g, wx, Y + 14, 11, 1, '#f4f1e8'); addLight(wx, Y + 11, 11, 8, 0.35);
      if (v === 2) { rect(g, wx, Y + 11, 2, 1, wall); rect(g, wx + 9, Y + 11, 2, 1, wall); rect(g, wx, Y + 12, 1, 1, wall); rect(g, wx + 10, Y + 12, 1, 1, wall); } // arched tops
    }
    rect(g, X, Y + 22, R, 13, shade(trim, 0.55)); rect(g, X, Y + 22, R, 1, shade(trim, 1.2)); // sign band
    awning(g, X + 1, Y + 35, R - 2, trim, '#f4f1e8');
    rect(g, X, Y + 40, R, H - 40, '#8d99a6'); // aluminium storefront with plate glass and a door in the middle
    rect(g, X + 2, Y + 41, R - 4, 6, PAL.glass); rect(g, X + 2, Y + 41, R - 4, 1, PAL.glassHi);
    for (const mx of [X + 21, X + 41]) rect(g, mx, Y + 41, 1, 6, '#8d99a6');
    addLight(X + 2, Y + 41, R - 4, 6, 0.6, 'rgba(255,235,190,0.9)');
    rect(g, X + 27, Y + 41, 10, 7, '#5c6670'); rect(g, X + 28, Y + 42, 8, 5, '#9fd3e0'); rect(g, X + 34, Y + 44, 1, 1, '#d9d9d9');
  }
  function shopCN(g, b, X, Y, W, H) {
    // Variants: 0 flat roof with a water tank and solar heater, 1 a grey tiled pitched roof, 2 flat roof with potted plants on the sill.
    const v = variant(b, 3), R = W - 1, tile = TILES[b.id % TILES.length];
    castShadow(g, X, Y, R, H, 3);
    if (v === 1) roof(g, X, Y, R, 7, '#6c7378', 'gable');
    else {
      roof(g, X, Y, R, 7, '#b7b9b5', 'flat');
      rect(g, X + 6, Y + 1, 7, 4, '#e8e4da'); rect(g, X + 6, Y + 1, 7, 1, '#ffffff'); // water tank
      if (v === 0) for (let k = 0; k < 4; k++) rect(g, X + R - 20 + k * 3, Y + 1, 2, 5, '#2b4a7a'); // solar water heater
    }
    facade(g, X, Y + 6, R, 16, tile);
    for (let y = Y + 9; y < Y + 21; y += 4) rect(g, X + 1, y, R - 2, 1, shade(tile, 0.94)); // tile courses
    for (const wx of [X + 5, X + 42]) { // windows behind steel security cages
      rect(g, wx, Y + 10, 16, 9, PAL.glass); rect(g, wx, Y + 10, 16, 1, PAL.glassHi); addLight(wx, Y + 10, 16, 9, 0.4);
      rect(g, wx - 1, Y + 9, 18, 1, '#6c757d'); rect(g, wx - 1, Y + 19, 18, 2, '#6c757d');
      for (let k = 0; k < 18; k += 3) rect(g, wx - 1 + k, Y + 9, 1, 11, '#6c757d');
    }
    rect(g, X + 25, Y + 11, 8, 6, '#e9ecef'); rect(g, X + 26, Y + 12, 6, 3, '#adb5bd'); // AC unit
    rect(g, X + 23, Y + 9, 15, 1, '#6c757d'); for (let k = 0; k < 4; k++) rect(g, X + 34 + (k % 2) * 2, Y + 10, 2, 3 + k % 2, ['#e63946', '#3a86ff', '#ffffff', '#f2c14e'][(b.id + k) % 4]); // laundry pole
    if (v === 2) for (const wx of [X + 5, X + 42]) for (let k = 0; k < 4; k++) { rect(g, wx + 1 + k * 4, Y + 17, 3, 2, '#9c6644'); rect(g, wx + 1 + k * 4, Y + 15, 3, 2, k % 2 ? '#4f8a41' : '#6fb342'); } // potted plants
    rect(g, X, Y + 22, R, 12, '#b3261e'); rect(g, X, Y + 22, R, 1, '#f2c14e'); rect(g, X, Y + 33, R, 1, '#7a1712'); // red signboard
    rect(g, X, Y + 34, R, H - 34, shade(tile, 0.85)); // shopfront with a roll shutter half up
    rect(g, X + 3, Y + 35, R - 6, H - 37, '#5b4a3f'); rect(g, X + 3, Y + 35, R - 6, 3, '#9aa0a6'); rect(g, X + 3, Y + 37, R - 6, 1, '#7d838a');
    addLight(X + 3, Y + 38, R - 6, H - 40, 0.75, 'rgba(255,240,200,0.95)');
    for (let k = 0; k < 3; k++) rect(g, X + 8 + k * 18, Y + 42, 10, 5, ['#f4a261', '#90be6d', '#e9c46a'][(b.id + k) % 3]); // goods on the counter
    lantern(g, X + 1, Y + 35); lantern(g, X + R - 5, Y + 35);
  }
  function cafeUK(g, b, X, Y, W, H) { // a high-street café: painted front, striped awning, bistro tables, an A-board
    const s = building(g, X + 2, Y + 2, W - 4, 34, { wall: '#efe6d2', roof: PAL.roof.slate, roofType: 'gable', wallH: 18 });
    awning(g, X + 4, s.wallY + 1, W - 8, '#1d3557', '#f4f1e8');
    rect(g, X + 8, s.wallY + 7, W - 32, 9, PAL.glass); rect(g, X + 8, s.wallY + 7, W - 32, 1, PAL.glassHi); addLight(X + 8, s.wallY + 7, W - 32, 9, 0.9, 'rgba(255,226,160,0.95)');
    door(g, X + W - 15, Y + 36, 8, 10, '#1d3557');
    for (let k = 0; k < 4; k++) {
      const tx = X + 8 + k * 17, ty = Y + 44 + (k % 2) * 7;
      rect(g, tx + 1, ty + 1, 6, 5, 'rgba(0,0,0,0.2)'); rect(g, tx, ty, 6, 5, '#2b2d42'); rect(g, tx + 1, ty, 4, 1, '#565b65');
      rect(g, tx - 3, ty + 1, 2, 3, '#a8743f'); rect(g, tx + 7, ty + 1, 2, 3, '#a8743f');
    }
    rect(g, X + W - 10, Y + 40, 6, 9, '#1b1b22'); for (let k = 0; k < 3; k++) rect(g, X + W - 9, Y + 42 + k * 2, 4, 1, '#f4f1e8'); // chalk A-board
    for (const px of [X + 3, X + W - 20]) { rect(g, px, Y + 38, 12, 4, '#6b4423'); rect(g, px + 1, Y + 36, 10, 3, '#4f8a41'); }
    sign(g, (b.label || 'Café').toUpperCase(), X + W / 2, Y + 4, '#1d3557');
  }
  function dinerUS(g, b, X, Y, W, H) { // a stainless-steel diner with a red stripe, neon and a car park
    const s = building(g, X + 2, Y + 6, W - 4, 32, { wall: '#dfe4e8', roof: '#aeb7bf', roofType: 'gable', wallH: 17 });
    rect(g, X + 3, s.wallY + 2, W - 6, 2, '#c1121f'); rect(g, X + 3, s.wallY + 13, W - 6, 2, '#c1121f');
    windows(g, X + 6, s.wallY + 4, W - 12, 8, 8, 1, { col: '#ffe8a3', wide: 0.8, tall: 0.9, lit: 1, night: 'rgba(255,225,150,1)' });
    door(g, X + W / 2, Y + 38, 8, 9, '#8d99a6');
    rect(g, X + 2, Y + 42, W - 4, H - 44, PAL.asphalt);
    for (let k = 0; k < 5; k++) rect(g, X + 6 + k * 15, Y + 44, 1, 12, '#ecebe4');
    car(g, X + 8, Y + 47, '#2a6f97'); car(g, X + 38, Y + 47, '#e9c46a'); car(g, X + 53, Y + 47, '#b23a48');
    sign(g, (b.label || 'Diner').toUpperCase(), X + W / 2, Y + 1, '#c1121f', '#fff3c4');
  }
  function noodleCN(g, b, X, Y, W, H) { // a noodle shop: tiled front, red board and lanterns, folding tables and plastic stools
    const s = building(g, X + 2, Y + 2, W - 4, 34, { wall: TILES[b.id % TILES.length], roof: '#9a9b97', wallH: 18, details: 'tanks', seed: b.id });
    rect(g, X + 2, s.wallY, W - 4, 6, '#b3261e'); rect(g, X + 2, s.wallY, W - 4, 1, '#f2c14e');
    rect(g, X + 6, s.wallY + 7, W - 12, 10, '#5b4a3f'); addLight(X + 6, s.wallY + 7, W - 12, 10, 1, 'rgba(255,230,170,0.95)');
    rect(g, X + 10, s.wallY + 11, 10, 6, '#d8d0c0'); rect(g, X + 11, s.wallY + 9, 3, 2, 'rgba(255,255,255,0.6)'); // stove and steam
    lantern(g, X + 4, s.wallY + 7); lantern(g, X + W - 8, s.wallY + 7);
    for (let k = 0; k < 4; k++) {
      const tx = X + 8 + k * 17, ty = Y + 44 + (k % 2) * 8;
      rect(g, tx + 1, ty + 1, 9, 5, 'rgba(0,0,0,0.2)'); rect(g, tx, ty, 9, 5, '#e9ecef'); rect(g, tx, ty, 9, 1, '#ffffff');
      rect(g, tx - 3, ty + 1, 2, 2, '#3a86ff'); rect(g, tx + 10, ty + 1, 2, 2, '#e63946'); rect(g, tx + 3, ty + 6, 2, 2, '#3a86ff');
    }
    sign(g, (b.label || 'Noodles').toUpperCase(), X + W / 2, Y + 4, '#b3261e', '#ffd166');
  }
  function marketUK(g, b, X, Y, W, H) { // a Victorian market hall: brick ends, cast-iron columns, a glazed roof over the stalls
    castShadow(g, X, Y, W, H - 4, 4);
    rect(g, X, Y + 14, W, H - 18, '#5a4a40'); rect(g, X + 2, Y + 16, W - 4, H - 22, '#cfc6b0');
    for (let k = 0; k < 6; k++) { const sx = X + 4 + k * 18; awning(g, sx, Y + 17, 14, ['#2d6a4f', '#6b1f2a', '#1d3557'][k % 3], '#f4f1e8'); rect(g, sx, Y + 22, 14, 3, '#a8743f'); }
    for (let k = 0; k < 8; k++) { const tx = X + 8 + (k % 4) * 26, ty = Y + 36 + Math.floor(k / 4) * 18; rect(g, tx, ty, 12, 6, '#8a5a3c'); rect(g, tx, ty, 12, 1, '#a8743f'); for (let i = 0; i < 4; i++) rect(g, tx + 1 + i * 3, ty + 2, 2, 2, ['#e63946', '#f4a261', '#90be6d', '#f6d55c'][(i + k) % 4]); }
    roof(g, X - 1, Y, W + 2, 15, '#8fb3c4', 'gable', { tiles: false });
    for (let x = X + 3; x < X + W - 1; x += 8) rect(g, x, Y, 1, 15, '#2f4f3a'); // iron glazing bars
    rect(g, X - 1, Y + 5, W + 2, 1, '#2f4f3a');
    for (const ex of [X - 1, X + W - 7]) { rect(g, ex, Y + 2, 8, H - 6, BRICK[0]); rect(g, ex, Y + 2, 8, 2, '#e8e1d0'); } // brick end bays
    for (const px of [X + 28, X + 56, X + 84]) rect(g, px, Y + 14, 2, H - 18, '#2f4f3a');
    sign(g, SG('HAWKER CENTRE'), X + W / 2, Y + 2, '#2f4f3a');
  }
  function foodhallUS(g, b, X, Y, W, H) { // a food hall in an old brick warehouse, food trucks and picnic tables out front
    const s = building(g, X + 2, Y + 2, W - 4, 40, { wall: '#9c5442', roof: '#5d6168', wallH: 20, details: 'ac', seed: b.id });
    windows(g, X + 8, s.wallY + 3, W - 16, 14, 6, 1, { col: '#ffe8a3', frame: '#2b2d42', wide: 0.7, tall: 0.85, lit: 0.9, night: 'rgba(255,225,150,1)' });
    rect(g, X + 2, Y + 44, W - 4, H - 46, '#c9c2b2');
    const truck = (x, y, col) => { rect(g, x + 1, y + 1, 26, 12, 'rgba(0,0,0,0.25)'); rect(g, x, y, 26, 11, col); rect(g, x + 4, y + 3, 14, 4, '#3a2f28'); rect(g, x + 4, y + 2, 14, 1, '#f4f1e8'); rect(g, x + 20, y + 2, 5, 4, '#9fd3e0'); rect(g, x + 3, y + 11, 3, 2, '#111'); rect(g, x + 19, y + 11, 3, 2, '#111'); addLight(x + 4, y + 3, 14, 4, 1, 'rgba(255,225,150,1)'); };
    truck(X + 6, Y + 47, '#e9c46a'); truck(X + W - 34, Y + 47, '#2a9d8f');
    for (let k = 0; k < 3; k++) { const tx = X + 44, ty = Y + 46 + k * 10; rect(g, tx, ty, 16, 5, '#a8743f'); rect(g, tx, ty + 5, 16, 1, '#7a4f2b'); }
    sign(g, SG('HAWKER CENTRE'), X + W / 2, Y + 3, '#3d405b');
  }
  function foodstreetCN(g, b, X, Y, W, H) { // a food street: stall kiosks with red boards, strings of lanterns, low tables and stools
    rect(g, X, Y + 2, W, H - 4, '#b9b4a8'); for (let y = Y + 4; y < Y + H - 2; y += 6) rect(g, X, y, W, 1, '#aaa598'); // paving
    for (let k = 0; k < 4; k++) {
      const sx = X + 2 + k * 28;
      const s = building(g, sx, Y + 4, 24, 22, { wall: TILES[(b.id + k) % TILES.length], roof: '#5a6068', roofType: 'gable', wallH: 11, shadow: 2 });
      rect(g, sx, s.wallY, 24, 3, k % 2 ? '#b3261e' : '#d08c2c');
      rect(g, sx + 3, s.wallY + 4, 18, 6, '#5b4a3f'); addLight(sx + 3, s.wallY + 4, 18, 6, 1, 'rgba(255,230,170,0.95)');
    }
    for (const ly of [Y + 30, Y + 52]) { rect(g, X + 2, ly, W - 4, 1, '#3a2f28'); for (let x = X + 6; x < X + W - 6; x += 12) lantern(g, x, ly + 1); }
    for (let k = 0; k < 8; k++) { const tx = X + 8 + (k % 4) * 26, ty = Y + 38 + Math.floor(k / 4) * 20; rect(g, tx, ty, 10, 5, '#e9ecef'); rect(g, tx - 3, ty + 1, 2, 2, '#3a86ff'); rect(g, tx + 11, ty + 1, 2, 2, '#e63946'); }
    sign(g, SG('HAWKER CENTRE'), X + W / 2, Y + H - 12, '#b3261e', '#ffd166');
  }
  function pubUK(g, b, X, Y, W, H) { // a pub: dark painted front, gold lettering band, a hanging sign, baskets and benches
    const s = building(g, X + 2, Y + 2, W - 4, H - 16, { wall: '#1f3d2b', roof: PAL.roof.slate, roofType: 'gable', wallH: 26 });
    rect(g, X + W - 22, Y - 2, 9, 6, BRICK[2]); rect(g, X + W - 21, Y - 5, 2, 3, '#b5614a'); rect(g, X + W - 17, Y - 5, 2, 3, '#b5614a');
    rect(g, X + 2, s.wallY + 2, W - 4, 4, '#c9a227'); rect(g, X + 3, s.wallY + 3, W - 6, 2, '#1f3d2b');
    windows(g, X + 8, s.wallY + 9, W - 30, 12, 3, 1, { col: '#ffd88a', frame: '#c9a227', wide: 0.8, tall: 0.9, lit: 1, night: 'rgba(255,200,120,1)' });
    door(g, X + W - 14, Y + H - 14, 9, 13, '#6b1f2a');
    rect(g, X + W - 6, s.wallY - 2, 1, 4, '#1b1b22'); rect(g, X + W - 7, s.wallY - 3, 6, 1, '#1b1b22'); rect(g, X + W - 8, s.wallY + 2, 7, 8, '#c9a227'); rect(g, X + W - 7, s.wallY + 3, 5, 6, '#b3261e'); // hanging sign
    for (const hx of [X + 6, X + W / 2]) { rect(g, hx, s.wallY + 6, 6, 3, '#4f8a41'); rect(g, hx + 1, s.wallY + 6, 1, 1, '#f28482'); rect(g, hx + 4, s.wallY + 7, 1, 1, '#c77dff'); } // hanging baskets
    for (const bx of [X + 8, X + 36]) { rect(g, bx, Y + H - 10, 18, 3, '#8a5a3c'); rect(g, bx + 2, Y + H - 7, 2, 3, '#5c3b20'); rect(g, bx + 14, Y + H - 7, 2, 3, '#5c3b20'); }
    sign(g, SG('KARAOKE & BAR'), X + W / 2, Y + 1, '#1f3d2b', '#f2c14e');
  }
  function barUS(g, b, X, Y, W, H) { // a brick bar with neon beer signs and a pool-hall glow
    const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#7a3b2e', roof: '#3d405b', wallH: H - 18, details: 'ac', seed: b.id });
    for (let y = s.wallY + 3; y < Y + H - 4; y += 3) rect(g, X + 3, y, W - 6, 1, '#6c3427');
    windows(g, X + 8, s.wallY + 8, W - 28, 16, 3, 1, { col: '#3a2f28', frame: '#2b2d42', wide: 0.8, lit: 1, night: 'rgba(255,190,120,1)' });
    for (const [nx, c] of [[X + 12, '#ff4d6d'], [X + 40, '#4cc9f0']]) { rect(g, nx, s.wallY + 12, 10, 2, c); rect(g, nx + 2, s.wallY + 15, 6, 2, c); addLight(nx, s.wallY + 12, 10, 5, 1, c); }
    door(g, X + W - 14, Y + H - 2, 9, 12, '#2b2d42');
    sign(g, SG('KARAOKE & BAR'), X + W / 2, Y + 1, '#2b2d42', '#ff99c8');
  }
  // ---- Country versions of civic buildings, sport and scenery ----
  function bambooClump(g, x, y) { // China: a clump of bamboo instead of a rain tree
    if (!vis(x - 2, y - 4, 18, 26)) return;
    g.fillStyle = PAL.shadow; g.beginPath(); g.ellipse(x + 7, y + 20, 7, 2, 0, 0, Math.PI * 2); g.fill();
    for (let k = 0; k < 5; k++) { const sx = x + 1 + k * 3, top = y + (k % 2) * 4; rect(g, sx, top, 1, 21 - (k % 2) * 4, k % 2 ? '#6a9a3a' : '#7fb04a'); for (let j = top + 3; j < y + 20; j += 5) rect(g, sx, j, 1, 1, '#4d7a2a'); }
    for (let k = 0; k < 7; k++) rect(g, x - 1 + k * 2 + (k % 2), y + (k % 3) * 3 - 1, 4, 2, k % 2 ? '#4f8a41' : '#5f9f45');
  }
  function basketball(g, b, X, Y, W, H) { // US rec court / Chinese basketball court: painted court, keys, two hoops
    castShadow(g, X + 2, Y + 2, W - 4, H - 4, 3);
    const cn = CNSTYLE(), out = cn ? '#3b6ea5' : '#4a6d8c', court = cn ? '#c75b39' : '#c9a56b';
    rect(g, X + 2, Y + 2, W - 4, H - 4, out); rect(g, X + 6, Y + 6, W - 12, H - 12, court);
    g.strokeStyle = '#f4f1e8'; g.lineWidth = 1; g.strokeRect(X + 6.5, Y + 6.5, W - 13, H - 13);
    rect(g, X + W / 2, Y + 6, 1, H - 12, '#f4f1e8');
    g.beginPath(); g.arc(X + W / 2 + 0.5, Y + H / 2, 7, 0, Math.PI * 2); g.stroke();
    for (const [kx, dir] of [[X + 6, 1], [X + W - 6, -1]]) {
      rect(g, dir > 0 ? kx : kx - 14, Y + H / 2 - 6, 14, 12, cn ? '#a8442a' : '#b98e55');
      g.strokeRect((dir > 0 ? kx : kx - 14) + 0.5, Y + H / 2 - 5.5, 13, 11);
      rect(g, kx + (dir > 0 ? 1 : -3), Y + H / 2 - 4, 2, 8, '#f4f1e8'); rect(g, kx + (dir > 0 ? 3 : -5), Y + H / 2 - 1, 2, 2, '#e85d04'); // board and hoop
    }
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.strokeRect(X + 2.5, Y + 2.5, W - 5, H - 5); // chain-link fence
    sign(g, SG('FUTSAL'), X + W / 2, Y + H - 13, cn ? '#1d3557' : '#24476b');
  }
  // Memorial markers drawn live (ambience.js): Malaysia lanterns, UK poppies, US candles, China white chrysanthemums.
  const memorialMarker = () => (UKSTYLE() ? 'poppy' : USSTYLE() ? 'candle' : CNSTYLE() ? 'flower' : 'lantern');
  function memorialCentre(g, X, Y, W, H) { // the monument in the middle of the garden
    const cx = X + W / 2, cy = Y + H / 2;
    if (UKSTYLE()) { // a stone cenotaph with a wreath
      castShadow(g, cx - 6, cy - 22, 12, 34, 3);
      rect(g, cx - 10, cy + 6, 20, 6, '#b8ad95'); rect(g, cx - 6, cy - 22, 12, 28, '#d8d0bc'); rect(g, cx - 6, cy - 22, 3, 28, '#e8e1d0'); rect(g, cx - 8, cy - 24, 16, 3, '#c9bfa8');
      g.fillStyle = '#c1121f'; g.beginPath(); g.arc(cx, cy + 2, 4, 0, Math.PI * 2); g.fill(); rect(g, cx - 1, cy + 1, 2, 2, '#1b1b22');
      return true;
    }
    if (USSTYLE()) { // a granite wall of names and a flagpole
      castShadow(g, cx - 16, cy - 8, 32, 12, 3);
      rect(g, cx - 16, cy - 8, 32, 12, '#3d405b'); rect(g, cx - 16, cy - 8, 32, 2, '#5c6080');
      for (let k = 0; k < 4; k++) rect(g, cx - 13, cy - 4 + k * 2, 26, 1, '#8d99ae');
      rect(g, cx + 20, cy - 26, 1, 30, '#ddd'); for (let k = 0; k < 5; k++) rect(g, cx + 21, cy - 26 + k, 9, 1, k % 2 ? '#ffffff' : '#c1121f'); rect(g, cx + 21, cy - 26, 4, 3, '#1d3557');
      return true;
    }
    if (CNSTYLE()) { // a stone stele under a small tiled roof
      castShadow(g, cx - 8, cy - 18, 16, 28, 3);
      rect(g, cx - 10, cy + 6, 20, 5, '#9a9b97'); rect(g, cx - 6, cy - 14, 12, 20, '#c9c5bb'); for (let k = 0; k < 4; k++) rect(g, cx - 2, cy - 11 + k * 4, 4, 2, '#7d7a72');
      rect(g, cx - 10, cy - 19, 20, 5, '#3a3f44'); rect(g, cx - 12, cy - 21, 3, 2, '#3a3f44'); rect(g, cx + 9, cy - 21, 3, 2, '#3a3f44');
      return true;
    }
    return false;
  }
  // A small flag on a pole for the town hall (Malaysia keeps its own striped flag).
  function townFlag(g, fx, fy) {
    if (UKSTYLE()) { rect(g, fx, fy, 9, 5, '#1d3557'); rect(g, fx, fy + 1, 9, 3, '#f4f1e8'); rect(g, fx + 3, fy, 3, 5, '#f4f1e8'); rect(g, fx + 4, fy, 1, 5, '#c1121f'); rect(g, fx, fy + 2, 9, 1, '#c1121f'); return true; }
    if (CNSTYLE()) { rect(g, fx, fy, 9, 5, '#de2910'); rect(g, fx + 1, fy + 1, 2, 2, '#ffde00'); rect(g, fx + 4, fy, 1, 1, '#ffde00'); rect(g, fx + 4, fy + 2, 1, 1, '#ffde00'); return true; }
    if (USSTYLE()) { for (let k = 0; k < 5; k++) rect(g, fx, fy + k, 9, 1, k % 2 ? '#ffffff' : '#c1121f'); rect(g, fx, fy, 4, 3, '#1d3557'); rect(g, fx + 1, fy + 1, 1, 1, '#ffffff'); return true; }
    return false;
  }

  // ---- Art upgrade Phase 6: building fronts, trees and street details drawn by ChatGPT (assets/art/art-P6.js) ----
  // A building whose kind has a picture that fits its plot is drawn from it (homes: 2 versions per country,
  // some kinds per country, the rest shared); its sign still comes from the code-drawn look below, painted on
  // top. Lit windows at night are the picture's own windows; lying snow whitens its roof. Everything else, and
  // everything until the pictures have loaded, keeps the code-drawn look. Drawing only.
  let TOWNART = true, SIGNS = null;
  const setTownArt = on => { on = !!on; if (on === TOWNART) return false; TOWNART = on; return true; };
  const CC = () => (UKSTYLE() ? 'uk' : USSTYLE() ? 'us' : CNSTYLE() ? 'cn' : 'my');
  const artHas = id => TOWNART && !!LES.ArtPack && LES.ArtPack.ready && LES.ArtPack.has(id);
  const HOME_ART = new Set(['kampung', 'flat', 'terrace', 'condo', 'bungalow']);
  // Phase 8 (Nov 2026): open land drawn from pictures too: lakes, hills, forests, parks and the narrow plaza and
  // garden strips, the padang and the school field, golf, empty lots (four kinds; oil palm only in Malaysia), the
  // builder's yard by stage, the railway. Land has no windows to light and no roof to snow on.
  const LAND = new Set(['lake', 'hill', 'forest', 'park', 'padang', 'golf', 'lot', 'construction', 'rail', 'padi']); // (padi: the farm field of each country, Phase 8B)
  function frontIds(b) {
    const c = CC();
    if (HOME_ART.has(b.kind)) return [`town.${b.kind}.${c}.${1 + b.id % 2}`];
    if (b.kind === 'park' && b.w <= 3) return [`town.strip.${b.block && b.block.code === 'X' ? 'plaza' : 'garden'}`];
    if (b.kind === 'padang') return [b.w <= 4 ? 'town.padang.town' : 'town.padang.school'];
    if (b.kind === 'lot') { const v = c === 'my' ? [1, 2, 3, 4] : [1, 2, 4]; return [`town.lot.${v[b.id % v.length]}`]; }
    if (b.kind === 'construction') return [`town.construction.${1 + siteStage(b)}`];
    return [`town.${b.kind}.${c}`, `town.${b.kind}`];
  }
  function frontId(b) {
    if (!TOWNART || !LES.ArtPack || !LES.ArtPack.ready) return null;
    const fits = i => { const [fw, fh] = LES.ArtPack.size(i); return fw <= b.w * 16 && fh <= b.h * 16; }; // a picture bigger than the plot is not used
    return frontIds(b).find(i => LES.ArtPack.has(i) && fits(i)) || null;
  }
  // A canvas stand-in that draws nothing (the code-drawn look is run on it to paint only the signs).
  const NULLG = (() => { const P = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : P), set: () => true, apply: () => P }); return P; })();
  // Per picture: its windows (lit at night), where the roof ends, and a snowy copy.
  const fronts = new Map();
  function frontInfo(id) {
    let f = fronts.get(id);
    if (f) return f;
    const img = LES.ArtPack.pixels(id), W = img.width, H = img.height, d = img.data;
    if (/^town\.(lake|hill|forest|park|strip|padang|golf|lot|construction|rail|padi)\b/.test(id)) { f = { lights: [], roof: 0, snow: LES.ArtPack.toCanvas(img) }; fronts.set(id, f); return f; } // land: no windows, no roof
    const glass = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) { const r = d[i * 4], gg = d[i * 4 + 1], bb = d[i * 4 + 2]; if (d[i * 4 + 3] && bb - r > 45 && bb >= gg && bb > 100) glass[i] = 1; }
    let roof = Math.round(H * 0.5); // the roof ends where the first row of windows starts
    for (let y = Math.round(H * 0.15); y < H; y++) { let n = 0; for (let x = 0; x < W; x++) n += glass[y * W + x]; if (n >= 2) { roof = Math.max(1, y - 1); break; } }
    const lights = [], seen = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) {
      if (!glass[i] || seen[i]) continue;
      let x0 = W, y0 = H, x1 = -1, y1 = -1, n = 0;
      const st = [i]; seen[i] = 1;
      while (st.length) {
        const j = st.pop(), x = j % W, y = (j - x) / W; n++;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        for (const k of [x > 0 ? j - 1 : -1, x < W - 1 ? j + 1 : -1, y > 0 ? j - W : -1, y < H - 1 ? j + W : -1]) if (k >= 0 && glass[k] && !seen[k]) { seen[k] = 1; st.push(k); }
      }
      if (n >= 2 && y0 >= roof) lights.push({ x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 });
    }
    const sn = new ImageData(new Uint8ClampedArray(d), W, H), s = sn.data, white = [243, 246, 250];
    for (let y = 0; y < roof; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (!s[i + 3] || s[i] + s[i + 1] + s[i + 2] < 150) continue; // the outline stays
      for (let c = 0; c < 3; c++) s[i + c] = Math.round(s[i + c] * 0.3 + white[c] * 0.7);
    }
    f = { lights, roof, snow: LES.ArtPack.toCanvas(sn) };
    fronts.set(id, f);
    return f;
  }
  // Draw b from its picture (true), or leave it to the code-drawn look (false).
  function artFront(g, b) {
    const id = frontId(b);
    if (!id) return false;
    const X = b.x * 16, Y = b.y * 16, W = b.w * 16, H = b.h * 16, [fw, fh] = LES.ArtPack.size(id);
    const x = X + Math.floor((W - fw) / 2), y = Y + H - fh; // a smaller picture stands at the front of its plot
    if (!vis(x - 24, y - 24, fw + 48, fh + 48)) return true;
    const f = frontInfo(id);
    if (!LAND.has(b.kind)) castShadow(g, x, y, fw, fh, 3); // (land lies flat)
    if (SNOW) g.drawImage(f.snow, x, y); else LES.ArtPack.draw(g, id, x, y);
    for (const r of f.lights) addLight(x + r.x, y + r.y, r.w, r.h, 0.55);
    const keep = lightRects; lightRects = null; SIGNS = g;
    try { drawBuilding(NULLG, b); } catch (e) { /* a sign that cannot be painted is left out */ } finally { SIGNS = null; lightRects = keep; }
    return true;
  }
  // Where a picture-drawn building's roof ends (world y), for festival lights under the eaves; null otherwise.
  const eaves = b => { const id = frontId(b); if (!id) return null; const [, fh] = LES.ArtPack.size(id); return (b.y + b.h) * 16 - fh + frontInfo(id).roof; };
  // A street sprite with its feet at (cx, by), when the pictures are in; false otherwise.
  function prop(g, id, cx, by) {
    if (!artHas(id)) return false;
    const [w, h] = LES.ArtPack.size(id), x = Math.round(cx - w / 2), y = by - h;
    if (vis(x - 2, y - 2, w + 4, h + 4)) LES.ArtPack.draw(g, id, x, y);
    return true;
  }
  // Street lamps (the night glow sits on the lamp's head, LAMP_HEAD px above where it would be without them)
  // and small things in front of shops, stations, schools and the police station.
  const lampHead = () => (artHas('street.lamp') ? 20 : 0);
  const PROPS = {
    shoplot: c => [c === 'uk' ? 'street.postbox' : c === 'us' ? 'street.hydrant' : c === 'cn' ? 'street.bikerack' : 'street.motorbike', 'street.bin', null],
    mamak: c => [c === 'my' ? 'street.foodcart' : 'street.bench'], hawker: () => ['street.foodcart', 'street.bin'],
    station: c => ['street.bench', c === 'uk' ? 'street.phonebox' : 'street.newsstand'], school: () => ['street.bikerack'], kolej: () => ['street.bikerack'],
    police: () => ['street.cone', 'street.cone'], hospital: () => ['street.bench'], mall: () => ['street.bin', 'street.newsstand'],
    office: c => [c === 'my' ? 'street.motorbike' : 'street.bikerack'], library: () => ['street.bench'],
  };
  function drawStreet(g, town) {
    if (!artHas('street.lamp')) return;
    for (const p of LES.roadPieces(town).pieces) {
      if (p.h) { for (let x = p.x + 24; x < p.x + p.w; x += 72) prop(g, 'street.lamp', x, p.y); }
      else for (let y = p.y + 40; y < p.y + p.h2; y += 72) prop(g, 'street.lamp', p.x - 2, y + 2);
    }
    const c = CC();
    for (const b of town.buildings) {
      const list = PROPS[b.kind] && PROPS[b.kind](c);
      if (!list) continue;
      const X = b.x * 16, W = b.w * 16, by = (b.y + b.h) * 16 + 13, k = b.id % list.length, id = list[k];
      if (!id) continue;
      prop(g, id, b.id % 2 ? X + 6 : X + W - 6, by);
      if (list.length > 1 && b.kind !== 'shoplot') prop(g, list[(k + 1) % list.length], b.id % 2 ? X + W - 6 : X + 6, by);
    }
  }
  // A tree from the pictures for a slot of the code-drawn greenery ('palm', 'banana', 'shrub', 'tree').
  function treeArt(g, slot, px, py, R) {
    const tropic = !TEMPERATE(), cn = CNSTYLE(), winter = SEASON === 'winter';
    const big = winter ? 'street.wintertree' : tropic ? 'street.raintree' : (cn && R.next() < 0.3) ? 'street.raintree' : 'street.oak';
    const id = slot === 'palm' ? (tropic ? 'street.palm' : cn ? 'street.bamboo' : 'street.pine')
      : slot === 'banana' ? (tropic ? 'street.banana' : 'street.bush')
      : slot === 'shrub' ? (tropic && R.next() < 0.4 ? 'street.hibiscus' : 'street.bush')
      : big;
    if (!artHas(id)) return false;
    const [w] = LES.ArtPack.size(id);
    if (w >= 24 && R.next() < 0.45) return true; // big trees are thinned out: their crowns are twice as wide
    const cx = px + 8, by = py + 15;
    if (vis(cx - w / 2 - 2, by - 40, w + 4, 44)) { g.fillStyle = PAL.shadow; g.beginPath(); g.ellipse(cx + 2, by, Math.max(3, w / 3), 2, 0, 0, Math.PI * 2); g.fill(); }
    prop(g, id, cx, by + 1);
    return true;
  }

  function drawBuilding(g, b) {
    if (!SIGNS && artFront(g, b)) return;
    const T = 16, X = b.x * T, Y = b.y * T, W = b.w * T, H = b.h * T, R = prng(`b:${b.kind}`, b.id, b.built ? 1 : 0);
    switch (b.kind) {
      case 'kampung': { // Malay house on stilts with a steep attap/zinc roof and steps (UK: a brick house of rented rooms; US: a trailer)
        if (CNSTYLE()) { // an urban village: a narrow self-built house of rented rooms, tiled or grey brick, a flat roof with a water tank
          const wall = b.id % 2 ? TILES[b.id % TILES.length] : CNGREY[b.id % CNGREY.length];
          g.fillStyle = PAL.shadow; g.fillRect(X + 6, Y + 41, 38, 4);
          rect(g, X + 6, Y + 2, 36, 4, shade(wall, 0.78)); rect(g, X + 30, Y - 3, 8, 5, '#d8dadc'); rect(g, X + 30, Y - 3, 8, 1, '#ffffff'); // roof and water tank
          facade(g, X + 6, Y + 6, 36, 36, wall);
          for (let f = 0; f < 3; f++) { windows(g, X + 9, Y + 9 + f * 10, 30, 6, 3, 1, { col: PAL.glass, frame: '#c9ced3' }); rect(g, X + 7, Y + 15 + f * 10, 34, 1, shade(wall, 0.85)); }
          addLight(X + 10, Y + 30, 5, 4, 0.8);
          rect(g, X + 34, Y + 12, 4, 3, '#c9ced3'); // an air conditioner
          door(g, X + 24, Y + 42, 8, 9, '#6b6f74'); rect(g, X + 18, Y + 33, 3, 9, '#d62828'); rect(g, X + 27, Y + 33, 3, 9, '#d62828'); rect(g, X + 19, Y + 31, 10, 2, '#d62828'); // couplets
          rect(g, X + 4, Y + 20, 1, 12, '#888'); rect(g, X + 4, Y + 20, 3, 1, '#999'); rect(g, X + 2, Y + 21, 2, 3, R.pick(C.SHIRTS)); // laundry pole
          bike(g, X + 8, Y + 43, R.pick(['#e63946', '#1d3557', '#2a9d8f', '#f4a261']));
          break;
        }
        if (USSTYLE()) { // a mobile home on a rented lot: skirting, a stripe, steps, a pickup and a propane tank
          const body = ['#f1efe6', '#e6e1d3', '#dfe7e8', '#f2e6d0'][b.id % 4], stripe = ['#5d8aa8', '#8c5a3c', '#4f7d5a'][b.id % 3];
          g.fillStyle = PAL.shadow; g.fillRect(X + 6, Y + 37, 40, 4);
          rect(g, X + 4, Y + 18, 40, 3, '#b8b8b0'); rect(g, X + 4, Y + 21, 40, 15, body); rect(g, X + 4, Y + 27, 40, 2, stripe);
          rect(g, X + 4, Y + 36, 40, 3, '#8d8f8a');
          windows(g, X + 8, Y + 22, 20, 5, 3, 1, { col: PAL.glass, frame: '#ffffff' }); addLight(X + 9, Y + 22, 5, 4, 0.8);
          door(g, X + 36, Y + 36, 6, 12, '#6b4e3d'); rect(g, X + 32, Y + 36, 10, 2, '#9a8f80'); rect(g, X + 32, Y + 38, 10, 2, '#8a8070');
          rect(g, X + 44, Y + 30, 3, 6, '#e9ecef'); // propane tank
          if (b.id % 2) car(g, X + 6, Y + 40, ['#7a2632', '#1d3557', '#5c5c5c'][b.id % 3]);
          break;
        }
        if (UKSTYLE()) {
          const brick = BRICK[b.id % BRICK.length];
          g.fillStyle = PAL.shadow; g.fillRect(X + 6, Y + 40, 38, 5);
          rect(g, X + 34, Y + 1, 4, 7, shade(brick, 0.8)); rect(g, X + 34, Y + 1, 4, 1, '#55606b'); // chimney
          roof(g, X + 3, Y + 4, 42, 14, PAL.roof.slate, 'gable');
          facade(g, X + 5, Y + 18, 38, 24, brick);
          for (let yy = Y + 20; yy < Y + 41; yy += 3) rect(g, X + 5, yy, 38, 1, shade(brick, 0.88));
          windows(g, X + 8, Y + 21, 30, 7, 3, 1, { col: PAL.glass, frame: '#ffffff' });
          windows(g, X + 8, Y + 31, 14, 7, 2, 1, { col: PAL.glass, frame: '#ffffff' }); addLight(X + 9, Y + 32, 5, 5, 0.8);
          door(g, X + 33, Y + 42, 7, 10, DOORS[b.id % DOORS.length]);
          rect(g, X + 4, Y + 39, 3, 4, '#2b2d42'); rect(g, X + 8, Y + 39, 3, 4, '#2a9d8f'); // wheelie bins
          break;
        }
        g.fillStyle = PAL.shadow; g.fillRect(X + 8, Y + 40, 36, 5);
        for (const sx of [8, 18, 28, 38]) rect(g, X + sx, Y + 31, 2, 11, PAL.woodDark);
        const rc = b.id % 3 === 0 ? PAL.roof.zinc : b.id % 3 === 1 ? PAL.roof.attap : PAL.roof.terracotta;
        roof(g, X + 2, Y + 3, 44, 17, rc, b.id % 3 === 0 ? 'shed' : 'gable');
        rect(g, X + 2, Y + 3, 44, 1, shade(rc, 1.25));
        facade(g, X + 5, Y + 20, 38, 13, '#b07d48');
        for (let i = 7; i < 41; i += 3) rect(g, X + i, Y + 22, 1, 10, '#9a6a3a');
        rect(g, X + 10, Y + 23, 7, 6, PAL.woodDark); rect(g, X + 11, Y + 24, 5, 4, '#f0c96b'); addLight(X + 11, Y + 24, 5, 4, 0.8); // shuttered window
        rect(g, X + 30, Y + 22, 7, 11, PAL.wood); rect(g, X + 30, Y + 22, 7, 1, PAL.woodLight);
        for (let i = 0; i < 4; i++) rect(g, X + 31 + i * 2, Y + 33 + i * 2, 5, 1, PAL.woodLight); // tangga (steps)
        if (b.id % 2) { rect(g, X + 2, Y + 42, 1, 4, '#888'); rect(g, X + 2, Y + 41, 10, 1, '#999'); rect(g, X + 4, Y + 42, 2, 2, '#e63946'); rect(g, X + 7, Y + 42, 2, 2, '#457b9d'); } // laundry line
        break;
      }
      case 'flat': { // PPR flats: corridors, laundry poles, AC units and motorbikes below (China: an older walk-up estate)
        if (CNSTYLE()) { // six-storey work-unit blocks: grey render, caged balconies, AC units, e-bikes and a gate
          const wall = CNGREY[b.id % CNGREY.length], bw = Math.floor((W - 6) / 2) - 2;
          for (let k = 0; k < 2; k++) {
            const bx = X + 3 + k * (bw + 4), s0 = building(g, bx, Y + 6, bw, H - 10, { wall, roof: '#7d8790', wallH: H - 22, seed: b.id + k });
            const fh = (s0.wallH - 8) / 6;
            for (let f = 0; f < 6; f++) {
              const y = Math.round(s0.wallY + 2 + f * fh);
              windows(g, bx + 3, y, bw - 6, fh - 1, 3, 1, { col: f % 2 ? PAL.glassDark : PAL.glass, tall: 0.75 });
              for (let c = 0; c < 3; c++) if ((b.id + k + f + c) % 3 === 0) { const cx = bx + 3 + c * (bw - 6) / 3; rect(g, cx, y + 1, (bw - 6) / 3 - 1, 1, '#5b5f63'); for (let i = 0; i < 4; i++) rect(g, cx + i * 3, y + 1, 1, fh - 2, '#6b7075'); } // balcony cage
              if (R.next() < 0.5) rect(g, bx + bw - 6, y + fh - 4, 4, 2, '#e0e3e6');
              if (R.next() < 0.5) { const lx = bx + 4 + R.int(0, bw - 14); rect(g, lx, y + fh - 2, 7, 1, '#999'); rect(g, lx + 1, y + fh - 1, 2, 2, R.pick(C.SHIRTS)); }
            }
            door(g, bx + bw / 2, Y + H - 4, 7, 7, '#4b4f54');
          }
          for (let i = 0; i < 5; i++) bike(g, X + 4 + i * 8, Y + H - 3, R.pick(['#e63946', '#1d3557', '#2a9d8f', '#f4a261', '#ffffff']));
          sign(g, SG('PPR'), X + W / 2, Y + 1, '#8d2b2b');
          break;
        }
        const uk = UKSTYLE(), wall = uk ? (b.id % 2 ? '#b06a52' : '#c9b9a0') : USSTYLE() ? (b.id % 2 ? '#d9cdb8' : '#c5cbd3') : b.id % 2 ? '#e8dcc0' : '#d4e6da';
        const s = building(g, X + 3, Y + 2, W - 6, H - 6, { wall, roof: PAL.roof.grey, wallH: H - 24, details: 'tanks', seed: b.id });
        const fy = s.wallY + 3, floors = 9, fh = (s.wallH - 14) / floors;
        for (let f = 0; f < floors; f++) {
          const y = Math.round(fy + f * fh);
          rect(g, X + 4, y + fh - 2, W - 8, 1, shade(wall, 0.78)); // corridor slab
          windows(g, X + 6, y, W - 12, fh - 2, 5, 1, { col: f % 3 === 1 ? PAL.glassDark : PAL.glass, tall: 0.7 });
          if (R.next() < 0.7) { const lx = X + 6 + R.int(0, W - 20); rect(g, lx, y + fh - 3, 8, 1, '#999'); rect(g, lx + 1, y + fh - 2, 2, 2, R.pick(C.SHIRTS)); rect(g, lx + 4, y + fh - 2, 2, 3, R.pick(C.SHIRTS)); }
          if (R.next() < 0.4) rect(g, X + W - 8, y + 1, 3, 2, '#c9ced3');
        }
        door(g, X + W / 2, Y + H - 4, 10, 9, '#5b4a3f');
        for (let i = 0; i < 4; i++) bike(g, X + 4 + i * 8, Y + H - 4, R.pick(['#e63946', '#1d3557', '#2a9d8f', '#f4a261']));
        sign(g, SG('PPR'), X + W / 2, Y + 1, '#3d5a80');
        break;
      }
      case 'terrace': { // a row of two-storey link houses, each with its own porch
        const units = Math.floor(W / 32);
        castShadow(g, X + 1, Y, units * 32, H, 3);
        if (CNSTYLE()) { // a gated new estate (xiaoqu): tiled mid-rise towers with flat roofs, a garden and a guard post
          rect(g, X + 1, Y + H - 9, units * 32 - 2, 7, '#7fb069'); // the estate garden
          for (let i = 0; i < units; i++) {
            const ux = X + i * 32 + 4, wall = TILES[(b.id + i) % TILES.length], th = H - 8;
            rect(g, ux, Y - 4, 24, 4, shade(wall, 0.75)); rect(g, ux + 8, Y - 7, 8, 3, '#b0b5ba'); // roof and lift housing
            facade(g, ux, Y, 24, th, wall);
            for (let yy = Y + 3; yy < Y + th - 6; yy += 5) { windows(g, ux + 2, yy, 20, 4, 3, 1, { col: PAL.glass, tall: 0.8 }); rect(g, ux + 1, yy + 4, 22, 1, shade(wall, 0.85)); }
            rect(g, ux, Y + 1, 24, 2, (b.id + i) % 2 ? '#b5483a' : '#3e6f9e'); // a coloured crown
            door(g, ux + 12, Y + th, 6, 5, '#3a4a58');
          }
          rect(g, X + 2, Y + H - 4, 6, 3, '#e9ecef'); rect(g, X + 3, Y + H - 4, 4, 1, '#d62828'); // guard post
          break;
        }
        if (USSTYLE()) { // a street of detached clapboard houses: siding, gable roofs, front porches
          for (let i = 0; i < units; i++) {
            const ux = X + i * 32 + 2, wall = SIDING[(b.id + i) % SIDING.length];
            roof(g, ux, Y, 28, 11, [PAL.roof.slate, PAL.roof.brown, PAL.roof.grey][(b.id + i) % 3], 'gable');
            facade(g, ux, Y + 11, 28, H - 13, wall);
            for (let yy = Y + 12; yy < Y + H - 3; yy += 2) rect(g, ux, yy, 28, 1, shade(wall, 0.93));
            windows(g, ux + 3, Y + 13, 22, 6, 2, 1, { col: PAL.glass, frame: '#ffffff' });
            rect(g, ux + 1, Y + H - 11, 26, 2, '#e9e4da'); for (const px of [ux + 2, ux + 13, ux + 25]) rect(g, px, Y + H - 9, 1, 7, '#ffffff'); // porch
            door(g, ux + 19, Y + H - 3, 6, 9, DOORS[(b.id + i) % DOORS.length]);
            if ((b.id + i) % 3 === 0) car(g, ux + 2, Y + H - 9, ['#e63946', '#457b9d', '#e9e4da', '#2a9d8f'][(b.id + i) % 4]);
          }
          break;
        }
        if (UKSTYLE()) { // red-brick Victorian terraces: slate roofs, chimneys, bay windows, painted doors
          for (let i = 0; i < units; i++) {
            const ux = X + i * 32 + 1, brick = BRICK[(b.id + i) % BRICK.length];
            roof(g, ux, Y, 31, 11, PAL.roof.slate, 'gable');
            rect(g, ux + 24, Y - 3, 4, 5, shade(brick, 0.8));
            facade(g, ux, Y + 11, 31, H - 13, brick);
            for (let yy = Y + 13; yy < Y + H - 3; yy += 3) rect(g, ux, yy, 31, 1, shade(brick, 0.9));
            windows(g, ux + 3, Y + 13, 12, 6, 2, 1, { col: PAL.glass, frame: '#ffffff' });
            rect(g, ux + 2, Y + 21, 14, 9, '#efe9df'); windows(g, ux + 3, Y + 22, 12, 7, 3, 1, { col: PAL.glass, frame: '#ffffff' }); // bay window
            door(g, ux + 23, Y + H - 3, 6, 10, DOORS[(b.id + i) % DOORS.length]);
            rect(g, ux + 30, Y + 11, 1, H - 13, shade(brick, 0.7)); // party wall
            if ((b.id + i) % 3 === 0) car(g, ux + 3, Y + H - 9, ['#e63946', '#457b9d', '#e9e4da', '#2a9d8f'][(b.id + i) % 4]);
          }
          break;
        }
        for (let i = 0; i < units; i++) {
          const ux = X + i * 32 + 1, wall = TERRACE_WALLS[(b.id + i) % TERRACE_WALLS.length];
          roof(g, ux, Y, 31, 11, i % 2 ? PAL.roof.terracotta : PAL.roof.red, 'gable');
          facade(g, ux, Y + 11, 31, H - 13, wall);
          windows(g, ux + 3, Y + 13, 12, 6, 2, 1, { col: PAL.glass, frame: '#ffffff' });
          rect(g, ux + 18, Y + 13, 9, 10, '#d9d3c7'); rect(g, ux + 18, Y + 13, 9, 1, '#ffffff'); // porch grille
          for (let k = 0; k < 4; k++) rect(g, ux + 19 + k * 2, Y + 14, 1, 9, '#9aa0a6');
          rect(g, ux + 30, Y + 11, 1, H - 13, shade(wall, 0.75)); // party wall
          if ((b.id + i) % 3 === 0) car(g, ux + 3, Y + H - 9, ['#e63946', '#457b9d', '#e9e4da', '#2a9d8f'][(b.id + i) % 4]);
        }
        break;
      }
      case 'condo': { // tower with balconies, rooftop pool and gym
        const s = building(g, X + 3, Y, W - 6, H - 4, { wall: '#c4d6e2', roof: '#6f7f8c', wallH: H - 24, details: 'pool', seed: b.id });
        for (let yy = s.wallY + 4; yy < Y + H - 14; yy += 9) {
          rect(g, X + 5, yy, W - 10, 5, '#7fa7c2'); rect(g, X + 5, yy, W - 10, 1, PAL.glassHi);
          rect(g, X + 4, yy + 5, W - 8, 2, '#f1f5f8'); rect(g, X + 4, yy + 7, W - 8, 1, '#9fb0bd'); // balcony
        }
        rect(g, X + W / 2 - 1, Y - 6, 2, 7, '#5b6b78'); rect(g, X + W / 2 - 1, Y - 7, 2, 1, '#e63946');
        door(g, X + W / 2, Y + H - 4, 10, 8, '#3a4a58');
        break;
      }
      case 'bungalow': { // detached house: hip roof, lawn, gate, car porch and pool
        rect(g, X + 1, Y + 1, W - 2, H - 2, '#77b45e');
        for (let y = Y + 3; y < Y + H - 3; y += 6) rect(g, X + 1, y, W - 2, 3, '#6fab57');
        fence(g, X + 1, Y + H - 2, W - 2, '#f4f1e8');
        rect(g, X + 30, Y + H - 4, 14, 3, '#cfc6b0'); // gate
        const ukB = TEMPERATE(), rc = ukB ? [PAL.roof.slate, PAL.roof.brown, PAL.roof.red][b.id % 3] : [PAL.roof.blue, PAL.roof.red, PAL.roof.slate, PAL.roof.brown][b.id % 4];
        building(g, X + 6, Y + 6, 46, 36, { wall: UKSTYLE() ? BRICK[b.id % BRICK.length] : USSTYLE() ? SIDING[b.id % SIDING.length] : CNSTYLE() ? TILES[b.id % TILES.length] : PAL.white, roof: CNSTYLE() ? [PAL.roof.slate, PAL.roof.grey, PAL.roof.red][b.id % 3] : rc, roofType: 'hip', wallH: 14 });
        windows(g, X + 9, Y + 30, 20, 8, 2, 1, { col: PAL.glass, frame: '#ffffff' });
        door(g, X + 38, Y + 42, 7, 10, PAL.wood);
        rect(g, X + 20, Y + 44, 18, 13, '#d9d3c7'); car(g, X + 23, Y + 48, b.id % 2 ? '#14141a' : '#f1faee');
        if (ukB) { rect(g, X + 58, Y + 36, 14, 10, '#7a5a3a'); roof(g, X + 57, Y + 31, 16, 6, PAL.roof.green, 'shed'); rainTree(g, X + 58, Y + 6, 0.9); } // garden shed and a tree
        else { rect(g, X + 57, Y + 32, 18, 24, '#ffffff'); rect(g, X + 59, Y + 34, 14, 20, '#4fc1e0'); rect(g, X + 60, Y + 35, 6, 1, '#a6e3f2');
        palm(g, X + 60, Y + 6); }
        shrub(g, X + 4, Y + 46); shrub(g, X + 12, Y + 52, '#d65a8a');
        break;
      }
      case 'mamak': { // open-front restaurant with green-white awning and plastic tables outside
        if (UKSTYLE()) { cafeUK(g, b, X, Y, W, H); break; }
        if (USSTYLE()) { dinerUS(g, b, X, Y, W, H); break; }
        if (CNSTYLE()) { noodleCN(g, b, X, Y, W, H); break; }
        const s = building(g, X + 2, Y + 2, W - 4, 32, { wall: PAL.cream, roof: '#2f7d4f', roofType: 'shed', wallH: 14 });
        awning(g, X + 2, s.wallY, W - 4, '#2f9e5b', '#ffffff');
        rect(g, X + 6, s.wallY + 6, W - 12, 7, '#5b4a3f'); addLight(X + 6, s.wallY + 6, W - 12, 7, 1, 'rgba(255,230,160,0.95)'); // open front (mamak never closes)
        for (let k = 0; k < 5; k++) {
          const tx = X + 8 + k * 14, ty = Y + 42 + (k % 2) * 8;
          rect(g, tx + 1, ty + 1, 8, 5, 'rgba(0,0,0,0.2)'); rect(g, tx, ty, 8, 5, '#e9ecef'); rect(g, tx, ty, 8, 1, '#ffffff');
          rect(g, tx - 3, ty + 1, 2, 3, '#e63946'); rect(g, tx + 9, ty + 1, 2, 3, '#e63946');
        }
        sign(g, (b.label || 'Mamak').toUpperCase(), X + W / 2, Y + 4, '#1f6b40');
        break;
      }
      case 'hawker': { // big open-sided food court roof over rows of stalls
        if (UKSTYLE()) { marketUK(g, b, X, Y, W, H); break; }
        if (USSTYLE()) { foodhallUS(g, b, X, Y, W, H); break; }
        if (CNSTYLE()) { foodstreetCN(g, b, X, Y, W, H); break; }
        castShadow(g, X, Y, W, H - 4, 4);
        rect(g, X, Y + 14, W, H - 18, '#6b5a50');
        rect(g, X + 2, Y + 16, W - 4, H - 22, '#d8d0c0');
        for (let k = 0; k < 6; k++) { const sx = X + 4 + k * 18; rect(g, sx, Y + 16, 14, 7, SHOP_COLOURS[k % SHOP_COLOURS.length]); rect(g, sx, Y + 22, 14, 2, shade(SHOP_COLOURS[k % SHOP_COLOURS.length], 0.7)); }
        for (let k = 0; k < 8; k++) { const tx = X + 8 + (k % 4) * 26, ty = Y + 34 + Math.floor(k / 4) * 18; rect(g, tx, ty, 12, 6, '#f4f1e8'); rect(g, tx, ty + 6, 12, 1, '#a59f92'); }
        roof(g, X - 1, Y, W + 2, 15, '#c94c4c', 'gable');
        for (const px of [X + 1, X + W - 4]) rect(g, px, Y + 14, 3, H - 18, '#8a7a70');
        sign(g, SG('HAWKER CENTRE'), X + W / 2, Y + 2, '#7a1f1f');
        break;
      }
      case 'university': {
        rect(g, X, Y + 74, W, H - 74, '#7fbf5a');
        g.strokeStyle = '#c96a4a'; g.lineWidth = 3; g.strokeRect(X + 14, Y + 86, W - 28, H - 96);
        g.strokeStyle = '#f4f1e8'; g.lineWidth = 1; g.strokeRect(X + 28, Y + 96, W - 56, H - 116);
        const s = building(g, X + 6, Y + 16, W - 12, 56, { wall: '#efe4cc', roof: PAL.roof.navy, roofType: 'hip', wallH: 26 });
        windows(g, X + 12, s.wallY + 4, W - 24, 18, 14, 1, { col: PAL.glass, frame: '#c8b893' });
        const c = building(g, X + W / 2 - 16, Y + 2, 32, 70, { wall: '#f4ead6', roof: '#1d3b57', roofType: 'hip', wallH: 40, noShadow: true });
        rect(g, X + W / 2 - 6, c.wallY + 4, 12, 12, '#ffffff'); rect(g, X + W / 2 - 1, c.wallY + 6, 2, 6, '#333'); rect(g, X + W / 2, c.wallY + 10, 4, 2, '#333'); // clock
        door(g, X + W / 2, Y + 72, 12, 14, '#5b4a3f');
        for (const tx of [10, W - 26]) rainTree(g, X + tx, Y + H - 30, 1, R);
        sign(g, SG('UNIVERSITI REZEKI'), X + W / 2, Y + 75, '#24476b');
        break;
      }
      case 'kolej': {
        const s = building(g, X + 2, Y + 4, W - 4, H - 10, { wall: '#efe3c9', roof: '#6f8f3a', roofType: 'gable', wallH: 34 });
        windows(g, X + 6, s.wallY + 4, W - 12, 22, 5, 2, { col: PAL.glass, frame: '#d9ccb0' });
        door(g, X + W / 2, Y + H - 6, 10, 9, PAL.wood);
        sign(g, SG('KOLEJ VOKASIONAL'), X + W / 2, Y + H - 12, '#4d6a26');
        break;
      }
      case 'library': {
        const s = building(g, X + 2, Y + 4, W - 4, H - 10, { wall: '#e9e1d0', roof: PAL.roof.brown, roofType: 'gable', wallH: 36 });
        for (let i = 0; i < 6; i++) { rect(g, X + 9 + i * 14, s.wallY + 2, 4, 32, '#f8f4ea'); rect(g, X + 9 + i * 14, s.wallY + 2, 1, 32, '#ffffff'); rect(g, X + 12 + i * 14, s.wallY + 2, 1, 32, '#cfc6b0'); }
        door(g, X + W / 2, Y + H - 6, 10, 12, PAL.woodDark);
        sign(g, SG('LIBRARY'), X + W / 2, Y + H - 12, '#6b4423');
        break;
      }
      case 'hall': { // Dewan Komuniti: big Minangkabau-style swept roof
        const ukH = TEMPERATE(), s = building(g, X + 2, Y + 8, W - 4, H - 10, { wall: UKSTYLE() ? BRICK[1] : USSTYLE() ? '#e4dccb' : '#f0dcc0', roof: ukH ? PAL.roof.slate : '#b5651d', roofType: 'gable', wallH: 30 });
        if (!ukH) for (const ex of [X + 2, X + W - 8]) { rect(g, ex, Y + 2, 6, 8, '#b5651d'); rect(g, ex + (ex === X + 2 ? 0 : 4), Y, 2, 3, '#8e4d14'); } // Minangkabau horns
        windows(g, X + 8, s.wallY + 6, W - 16, 12, 5, 1, { col: PAL.glass });
        door(g, X + W / 2, Y + H - 2, 12, 12, PAL.wood);
        sign(g, SG('DEWAN'), X + W / 2, Y + H - 14, '#7a3f12');
        break;
      }
      case 'office': case 'techhub': {
        // Office variants: 0 blue-grey tower, 1 glass curtain wall with a dark crown, 2 stone-clad with punched windows and a spire.
        const tech = b.kind === 'techhub', v = tech ? 0 : variant(b, 3);
        const OW = ['#6c8aa3', '#4a7a96', '#cbb89a'][v], OR = ['#3e4e5c', '#2e4a5c', '#6d625a'][v];
        if (v === 2) { rect(g, X + W / 2 - 1, Y - 14, 2, 14, '#9aa0a6'); rect(g, X + W / 2 - 3, Y - 4, 6, 4, '#b5a383'); }
        const s = building(g, X + 2, Y, W - 4, H - 4, { wall: tech ? '#2e5f8a' : OW, roof: tech ? '#1d3b57' : OR, wallH: H - 22, details: tech ? 'solar' : ['mixed', 'ac', 'tanks'][v], seed: b.id });
        if (v === 1) {
          windows(g, X + 4, s.wallY + 3, W - 8, s.wallH - 18, 6, 16, { col: '#9fd8ef', wide: 0.92, tall: 0.82 });
          rect(g, X + 2, s.wallY, W - 4, 3, '#1f3442');
        } else if (v === 2) {
          windows(g, X + 6, s.wallY + 5, W - 12, s.wallH - 22, 3, 12, { col: '#a8c7dc', wide: 0.5, tall: 0.6, sill: '#b5a383' });
          for (let yy = s.wallY + 14; yy < Y + H - 20; yy += 14) rect(g, X + 2, yy, W - 4, 1, '#b5a383');
        } else windows(g, X + 5, s.wallY + 4, W - 10, s.wallH - 20, 4, 14, { col: tech ? '#7fd8f0' : '#a8c7dc', wide: 0.75, tall: 0.65 });
        if (tech) for (let yy = s.wallY + 10; yy < Y + H - 20; yy += 28) rect(g, X + 2, yy, W - 4, 2, '#3ec7b5');
        rect(g, X + W / 2 - 1, Y - 8, 2, 8, '#ccc');
        door(g, X + W / 2, Y + H - 4, 14, 11, '#203040');
        sign(g, tech ? 'TECH HUB' : SG('MENARA'), X + W / 2, Y + H + 1, tech ? '#13615a' : '#2b3a48');
        break;
      }
      case 'bank': { // neo-classical: pediment and columns
        const s = building(g, X + 2, Y + 4, W - 4, H - 6, { wall: '#ece7dc', roof: '#9aa0a6', roofType: 'hip', wallH: H - 22 });
        for (let i = 0; i < 4; i++) { const cx = X + 8 + i * ((W - 20) / 3); rect(g, cx, s.wallY + 3, 4, s.wallH - 6, '#ffffff'); rect(g, cx + 3, s.wallY + 3, 1, s.wallH - 6, '#cfc9bc'); }
        rect(g, X + 4, s.wallY, W - 8, 3, '#d8d2c4');
        door(g, X + W / 2, Y + H - 2, 8, 12, '#5b4a3f');
        sign(g, SG('BANK'), X + W / 2, Y + 2, '#8a6d1d', '#ffe9a8');
        break;
      }
      case 'researchcentre': { // Expansion 1: a two-storey lab with a slate-blue roof, aqua windows, a teal badge and a glass entrance
        const s = building(g, X + 4, Y + 10, W - 8, H - 30, { wall: '#d8e6e8', roof: '#3a5566', wallH: 46, details: 'ac', seed: b.id });
        rect(g, X + 16, Y + 12, 20, 8, '#6fbccb'); rect(g, X + 16, Y + 12, 20, 2, '#a6e3ee'); // rooftop skylight
        rect(g, X + W - 34, Y + 4, 10, 12, '#2b4a5c'); rect(g, X + W - 32, Y + 2, 6, 4, '#6fbccb'); // fume-hood vent stack
        for (const row of [s.wallY + 5, s.wallY + 25]) windows(g, X + 10, row, W - 20, 14, 7, 1, { col: '#6fbccb', frame: '#2b4a5c', wide: 0.7, tall: 0.85, lit: 0.7, night: 'rgba(170,235,245,0.95)' });
        rect(g, X + W / 2 - 14, s.wallY + 2, 28, 6, '#ffffff'); rect(g, X + W / 2 - 4, s.wallY + 2, 8, 6, '#2bbda9'); // badge
        rect(g, X + W / 2 - 12, Y + H - 34, 24, 14, '#2b4a5c'); rect(g, X + W / 2 - 10, Y + H - 32, 20, 12, '#9fd3e0'); rect(g, X + W / 2, Y + H - 32, 1, 12, '#2b4a5c'); // glass entrance
        addLight(X + W / 2 - 10, Y + H - 32, 20, 12, 1, 'rgba(190,240,250,0.95)');
        rect(g, X + 4, Y + H - 18, W - 8, 16, PAL.concrete); for (let k = 0; k < 6; k++) rect(g, X + 12 + k * 26, Y + H - 18, 1, 16, PAL.concreteLine); // forecourt
        car(g, X + 20, Y + H - 14, '#e9ecef'); car(g, X + W - 40, Y + H - 14, '#2a6f97');
        shrub(g, X + W / 2 - 24, Y + H - 22); shrub(g, X + W / 2 + 16, Y + H - 22);
        sign(g, (b.label || 'RESEARCH CENTRE').toUpperCase(), X + W / 2, Y - 2, '#2b4a5c', '#d8f3f6');
        break;
      }
      case 'bursa': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#24384c', roof: '#16222e', wallH: H - 18, details: 'ac', seed: b.id });
        rect(g, X + 8, s.wallY + 4, W - 16, 26, '#0e1620');
        g.strokeStyle = '#57d38c'; g.lineWidth = 2; g.beginPath();
        for (let i = 0; i <= 10; i++) { const xx = X + 10 + i * (W - 20) / 10, yy = s.wallY + 24 - i * 1.4 - (i % 3) * 3; if (i) g.lineTo(xx, yy); else g.moveTo(xx, yy); }
        g.stroke();
        door(g, X + W / 2, Y + H - 2, 14, 10, '#0e1620');
        sign(g, SG('BURSA'), X + W / 2, Y + 3, '#0e1620', '#57d38c');
        break;
      }
      case 'mall': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#ece3f6', roof: '#9b7fc4', wallH: H - 40, details: 'ac', seed: b.id });
        windows(g, X + 8, s.wallY + 6, W - 16, s.wallH - 44, 4, 3, { col: '#c9b8e8', frame: '#ffffff' });
        rect(g, X + 18, Y + H - 34, W - 36, 30, '#8fc1d8'); rect(g, X + 18, Y + H - 34, W - 36, 2, PAL.glassHi); rect(g, X + W / 2, Y + H - 34, 1, 30, '#5b7f94');
        awning(g, X + 14, Y + H - 38, W - 28, '#9b7fc4', '#ffffff');
        sign(g, SG('REZEKI MALL'), X + W / 2, Y + 4, '#5e3f8f');
        break;
      }
      case 'shoplot': { // two-storey shophouse; the business sign goes on the upper floor
        if (UKSTYLE()) { shopUK(g, b, X, Y, W, H); break; }
        if (USSTYLE()) { shopUS(g, b, X, Y, W, H); break; }
        if (CNSTYLE()) { shopCN(g, b, X, Y, W, H); break; }
        // Variants: 0 terracotta gable and three windows, 1 Straits style (ornate parapet, louvred shutters),
        // 2 zinc roof with a balcony rail.
        const col = SHOP_COLOURS[b.id % SHOP_COLOURS.length], v = variant(b, 3);
        castShadow(g, X, Y, W - 1, H, 3);
        if (v === 1) {
          roof(g, X, Y, W - 1, 7, '#d9cdb8', 'flat');
          rect(g, X + W / 2 - 11, Y - 4, 22, 5, shade(col, 1.1)); rect(g, X + W / 2 - 11, Y - 4, 22, 1, '#ffffff'); rect(g, X + W / 2 - 3, Y - 6, 6, 2, shade(col, 1.1)); // pediment
        } else roof(g, X, Y, W - 1, 7, v === 2 ? '#9aa3ab' : PAL.roof.terracotta, v === 2 ? 'shed' : 'gable');
        facade(g, X, Y + 6, W - 1, 22, col);
        if (v === 1) for (const wx of [X + 10, X + 38]) { // tall windows with green louvred shutters
          rect(g, wx, Y + 9, 15, 13, '#ffffff'); rect(g, wx + 1, Y + 10, 13, 11, '#2d6a4f');
          for (let ly = Y + 11; ly < Y + 21; ly += 2) rect(g, wx + 1, ly, 13, 1, '#3f8a63');
          rect(g, wx + 7, Y + 10, 1, 11, '#ffffff');
        }
        else for (const wx of [X + 6, X + 25, X + 44]) { rect(g, wx, Y + 10, 12, 9, v === 2 ? '#3d5a80' : '#ffffff'); rect(g, wx + 1, Y + 11, 10, 7, PAL.glass); rect(g, wx + 6, Y + 11, 1, 7, v === 2 ? '#3d5a80' : '#ffffff'); }
        if (v === 2) { rect(g, X + 2, Y + 20, W - 5, 1, '#3a3a3a'); for (let bx = X + 3; bx < X + W - 3; bx += 3) rect(g, bx, Y + 21, 1, 4, '#3a3a3a'); rect(g, X + 2, Y + 25, W - 5, 1, '#3a3a3a'); } // balcony rail
        addLight(X + 3, Y + 31, W - 7, 3, 0.5);
        rect(g, X, Y + 28, W - 1, H - 28, '#5b4a3f'); // five-foot way
        rect(g, X + 2, Y + 31, W - 5, H - 33, '#3a2f28');
        for (const px of [X, X + 21, X + 42, X + W - 3]) { rect(g, px, Y + 28, 2, H - 28, '#e2d9c9'); rect(g, px + 1, Y + 28, 1, H - 28, '#c9bfae'); }
        for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) rect(g, X + 4 + i * 21, Y + 33 + k * 3, 15, 1, '#6b5a4c'); // roller shutters
        break;
      }
      case 'hospital': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#f6f8f9', roof: '#2a9d8f', wallH: H - 34, details: 'helipad', seed: b.id });
        windows(g, X + 8, s.wallY + 4, W - 16, s.wallH - 28, 6, 4, { col: '#9fd3e0', frame: '#dfe7ea' });
        rect(g, X + W / 2 - 9, Y + H - 26, 18, 18, '#2a9d8f'); rect(g, X + W / 2 - 2, Y + H - 23, 4, 12, '#fff'); rect(g, X + W / 2 - 6, Y + H - 19, 12, 4, '#fff');
        rect(g, X + 6, Y + H - 14, 16, 9, '#ffffff'); rect(g, X + 6, Y + H - 10, 16, 2, '#e63946'); rect(g, X + 8, Y + H - 6, 3, 2, '#111'); rect(g, X + 17, Y + H - 6, 3, 2, '#111'); // ambulance
        sign(g, SG('HOSPITAL'), X + W / 2, Y + 1, '#1d6f66');
        break;
      }
      case 'school': {
        rect(g, X, Y + 50, W, H - 50, '#8bc34a');
        for (let y = Y + 52; y < Y + H; y += 8) rect(g, X, y, W, 4, '#83bb44');
        g.strokeStyle = '#f4f1e8'; g.lineWidth = 1; g.strokeRect(X + 8.5, Y + 56.5, W - 17, H - 64);
        const s = building(g, X + 2, Y + 4, W - 4, 44, { wall: '#f2d16b', roof: '#3b6ea8', roofType: 'gable', wallH: 26 });
        windows(g, X + 6, s.wallY + 3, W - 12, 20, 6, 2, { col: PAL.glass, frame: '#e8c45a' });
        rect(g, X + W - 10, Y + 52, 1, 20, '#ddd'); // flag pole: Jalur Gemilang
        for (let k = 0; k < 4; k++) rect(g, X + W - 9, Y + 52 + k, 8, 1, k % 2 ? '#ffffff' : '#d62828');
        rect(g, X + W - 9, Y + 52, 4, 2, '#1d3557'); rect(g, X + W - 8, Y + 52, 1, 1, '#ffd166');
        sign(g, SG('SEKOLAH'), X + W / 2, Y + 4, '#2c5282');
        break;
      }
      case 'privschool': { // private school: brick-and-white blocks around a courtyard, a crest and a gate
        rect(g, X, Y + H - 12, W, 12, '#d9cfc0');
        const s = building(g, X + 2, Y + 2, W - 4, H - 16, { wall: '#f7f3ea', roof: '#8c2f39', roofType: 'hip', wallH: H - 40, seed: b.id });
        windows(g, X + 8, s.wallY + 4, W - 16, s.wallH - 12, 6, 3, { col: PAL.glass, frame: '#b5838d' });
        rect(g, X + W / 2 - 7, s.wallY + 2, 14, 12, '#1d3557'); rect(g, X + W / 2 - 5, s.wallY + 4, 10, 8, '#f2c14e'); rect(g, X + W / 2 - 1, s.wallY + 5, 2, 6, '#1d3557'); // crest
        for (const gx of [X + W / 2 - 14, X + W / 2 + 11]) rect(g, gx, Y + H - 14, 3, 12, '#6b4f3a');
        rect(g, X + W / 2 - 11, Y + H - 13, 22, 2, '#2b2d42');
        sign(g, (b.label || 'PRIVATE SCHOOL').toUpperCase().slice(0, 22), X + W / 2, Y + 1, '#1d3557', '#f2c14e');
        break;
      }
      case 'privhosp': { // private hospital: glass tower on a podium, a canopy drop-off
        rect(g, X, Y + H - 14, W, 14, '#cfd8dc');
        const s = building(g, X + 6, Y, W - 12, H - 16, { wall: '#e8f1f5', roof: '#457b9d', wallH: H - 42, details: 'helipad', seed: b.id });
        windows(g, X + 10, s.wallY + 4, W - 20, s.wallH - 10, 5, 8, { col: '#a8dadc', wide: 0.8 });
        rect(g, X + 8, Y + H - 20, W - 16, 4, '#ffffff'); rect(g, X + 8, Y + H - 16, W - 16, 1, '#90a4ae'); // canopy
        rect(g, X + W - 18, Y + 6, 10, 10, '#e63946'); rect(g, X + W - 14, Y + 7, 2, 8, '#fff'); rect(g, X + W - 17, Y + 10, 8, 2, '#fff');
        sign(g, (b.label || 'PRIVATE HOSPITAL').toUpperCase().slice(0, 22), X + W / 2, Y + H - 12, '#1d3557');
        break;
      }
      case 'factory': { // saw-tooth roof, chimneys at fixed spots (smoke is drawn there)
        castShadow(g, X + 2, Y + 4, W - 4, H - 6, 5);
        for (let i = 0; i < W - 4; i += 16) { roof(g, X + 2 + i, Y + 4, 16, 14, '#8a949c', 'shed'); rect(g, X + 2 + i, Y + 4, 2, 14, '#b9d3e0'); }
        facade(g, X + 2, Y + 18, W - 4, H - 24, '#a3acb5');
        for (const cx of [X + 20, X + 44]) { rect(g, cx + 2, Y - 8, 8, 24, 'rgba(0,0,0,0.2)'); rect(g, cx, Y - 10, 8, 26, '#6c757d'); rect(g, cx, Y - 4, 8, 3, '#d62828'); rect(g, cx, Y - 10, 8, 1, '#8a939b'); }
        windows(g, X + 8, Y + 26, W - 16, 22, 10, 1, { col: '#c3d7e0', wide: 0.7 });
        rect(g, X + W - 40, Y + H - 28, 30, 22, '#5d666f'); for (let i = 0; i < 6; i++) rect(g, X + W - 40, Y + H - 26 + i * 4, 30, 1, '#4a525a');
        for (let i = 0; i < 3; i++) { rect(g, X + 10 + i * 18, Y + H - 14, 14, 8, '#c08552'); rect(g, X + 10 + i * 18, Y + H - 14, 14, 1, '#d9a273'); } // crates
        sign(g, SG('KILANG'), X + W / 2, Y + H - 14, '#3d454d');
        break;
      }
      case 'workshop': {
        const s = building(g, X + 2, Y + 4, W - 4, H - 6, { wall: '#c9b49b', roof: PAL.roof.zinc, roofType: 'shed', wallH: 40 });
        for (const gx of [X + 8, X + 52]) { rect(g, gx, s.wallY + 6, 34, 32, '#6c757d'); for (let i = 0; i < 8; i++) rect(g, gx, s.wallY + 8 + i * 4, 34, 1, '#58606a'); }
        rect(g, X + 46, Y + H - 10, 4, 6, '#2b2d42'); // oil drum
        sign(g, SG('BENGKEL'), X + W / 2, Y + 8, '#5a4632');
        break;
      }
      case 'warehouse': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 6, { wall: '#b8c4cc', roof: '#7c8a94', roofType: 'shed', wallH: 36 });
        rect(g, X + 10, s.wallY + 4, 40, 30, '#7c8a94'); for (let i = 0; i < 7; i++) rect(g, X + 10, s.wallY + 6 + i * 4, 40, 1, '#6a7780');
        rect(g, X + 60, Y + 42, 28, 14, '#f4f1e8'); rect(g, X + 88, Y + 46, 10, 10, '#2a9d8f'); rect(g, X + 64, Y + 55, 5, 3, '#222'); rect(g, X + 88, Y + 55, 5, 3, '#222'); // lorry
        sign(g, SG('GUDANG'), X + W / 2, Y + 10, '#4a5861');
        break;
      }
      case 'construction': { // the builder's yard: its project goes foundations -> frame -> nearly finished (siteStage)
        const stage = siteStage(b);
        rect(g, X, Y, W, H, SNOW ? '#e6e9ee' : '#c9ad7f');
        for (let i = 0; i < 40; i++) rect(g, X + R.int(0, W - 3), Y + R.int(0, H - 3), 3, 2, R.next() < 0.5 ? '#b39465' : '#d8bf92');
        if (stage === 0) { // foundations: an excavated pit, rebar mats, a poured slab, an excavator and a spoil heap
          rect(g, X + 40, Y + 14, 80, 40, '#8a6f4a'); rect(g, X + 40, Y + 14, 80, 2, '#6d5636');
          rect(g, X + 42, Y + 30, 36, 22, '#bfc3c6'); rect(g, X + 42, Y + 30, 36, 1, '#e1e4e6'); // poured slab
          for (let x = X + 80; x < X + 118; x += 4) rect(g, x, Y + 18, 1, 34, '#5a3d24');
          for (let y = Y + 18; y < Y + 52; y += 4) rect(g, X + 80, y, 38, 1, '#5a3d24'); // rebar
          rect(g, X + 132, Y + 30, 22, 12, '#f4c430'); rect(g, X + 136, Y + 24, 10, 7, '#f4c430'); rect(g, X + 138, Y + 26, 6, 3, '#9fd3e0'); // excavator
          rect(g, X + 130, Y + 42, 26, 5, '#2b2b2b'); for (let i = 0; i < 6; i++) rect(g, X + 154 + i * 3, Y + 22 - i * 2, 3, 3, '#e0b12a'); rect(g, X + 170, Y + 12, 6, 5, '#e0b12a');
          g.fillStyle = '#9c7a4f'; g.beginPath(); g.ellipse(X + 192, Y + 42, 20, 11, 0, 0, Math.PI * 2); g.fill(); // spoil heap
        } else if (stage === 1) { // the frame: slabs, columns and scaffolding
          castShadow(g, X + 40, Y + 6, 80, 50, 5);
          rect(g, X + 40, Y + 6, 80, 50, '#a7adb1');
          for (let i = 0; i < 5; i++) rect(g, X + 40 + i * 20, Y + 6, 3, 50, '#7a8086');
          for (let i = 0; i < 3; i++) rect(g, X + 40, Y + 6 + i * 20, 80, 3, '#7a8086');
          for (let i = 0; i < 6; i++) rect(g, X + 44 + i * 12, Y + 10, 1, 46, '#d9b44a'); // scaffold poles
        } else { // nearly finished: walls and windows in, scaffolding on one side
          const s = building(g, X + 40, Y - 6, 80, 62, { wall: '#e6dccb', roof: '#8e969e', wallH: 44, details: 'ac', seed: b.id });
          windows(g, X + 44, s.wallY + 4, 72, s.wallH - 10, 6, 3, { col: PAL.glass, wide: 0.6, tall: 0.6, lit: 0 });
          for (let i = 0; i < 3; i++) rect(g, X + 98 + i * 8, Y - 2, 1, 56, '#d9b44a');
          for (let yy = Y + 4; yy < Y + 54; yy += 12) rect(g, X + 96, yy, 24, 1, '#d9b44a');
          rect(g, X + 97, Y, 22, 52, 'rgba(46,125,79,0.25)'); // safety netting
        }
        if (stage > 0) { rect(g, X + 150, Y - 30, 5, 88, '#f4c430'); rect(g, X + 110, Y - 30, 100, 4, '#f4c430'); rect(g, X + 130, Y - 26, 1, 30, '#333'); rect(g, X + 126, Y + 4, 9, 6, PAL.woodLight); }
        for (let i = 0; i < W; i += 10) rect(g, X + i, Y + H - 2, 6, 2, i % 20 ? '#f4c430' : '#222'); // hoarding
        sign(g, SG('TAPAK BINAAN'), X + 30, Y + H - 14, '#7a5a1d');
        break;
      }
      case 'lake': { // an irregular lake with a sandy shore, reeds, a jetty and a boat
        if (CNSTYLE()) { // a lotus pond: stone edge, lotus pads, a zigzag bridge to a pavilion
          rect(g, X, Y, W, H, '#7fbf5a');
          const cx = X + W / 2, cy = Y + H / 2 + 4, rx = W / 2 - 18, ry = H / 2 - 20;
          g.fillStyle = '#b9b4a8'; g.beginPath(); g.ellipse(cx, cy, rx + 5, ry + 5, 0.1, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#3f8fa5'; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0.1, 0, Math.PI * 2); g.fill();
          for (let i = 0; i < 70; i++) { const a = R.range(0, Math.PI * 2), d = R.range(0.3, 0.92), x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d; rect(g, x, y, 6, 4, i % 3 ? '#4f8a41' : '#5f9f45'); if (i % 5 === 0) rect(g, x + 1, y - 1, 2, 2, '#f7a1c4'); }
          let bx = cx - rx - 4, by = cy + 6; // the zigzag bridge
          for (let k = 0; k < 5; k++) { const nx = bx + rx * 0.36, ny = by + (k % 2 ? 8 : -8); rect(g, bx, by, nx - bx, 3, '#d8d0c0'); rect(g, nx - 3, Math.min(by, ny), 3, Math.abs(ny - by) + 3, '#d8d0c0'); bx = nx; by = ny; }
          rect(g, cx - 6, cy - 10, 2, 7, '#b3261e'); rect(g, cx + 4, cy - 10, 2, 7, '#b3261e'); rect(g, cx - 9, cy - 15, 18, 5, '#3a3f44'); rect(g, cx - 11, cy - 17, 3, 2, '#3a3f44'); rect(g, cx + 8, cy - 17, 3, 2, '#3a3f44'); // pavilion
          for (const [tx, ty] of [[X + 10, Y + 6], [X + W - 30, Y + 8], [X + 14, Y + H - 36], [X + W - 26, Y + H - 32]]) bambooClump(g, tx, ty);
          sign(g, (b.label || 'LAKE').toUpperCase(), X + W / 2, Y + H - 14, '#1d6f8a');
          break;
        }
        rect(g, X, Y, W, H, '#7fbf5a');
        for (let i = 0; i < 40; i++) rect(g, X + R.int(0, W - 4), Y + R.int(0, H - 3), 4, 2, '#77b553');
        const cx = X + W / 2, cy = Y + H / 2 + 4, rx = W / 2 - 18, ry = H / 2 - 20;
        g.fillStyle = TEMPERATE() ? '#6fa04a' : PAL.sand; g.beginPath(); g.ellipse(cx, cy, rx + 6, ry + 6, 0.1, 0, Math.PI * 2); g.fill(); // UK, US: grassy banks
        g.fillStyle = '#3f8fb5'; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0.1, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#4fa3c7'; g.beginPath(); g.ellipse(cx - 6, cy - 4, rx - 14, ry - 12, 0.1, 0, Math.PI * 2); g.fill();
        for (let i = 0; i < 14; i++) rect(g, cx - rx / 2 + R.int(0, rx), cy - ry / 2 + R.int(0, ry), R.int(5, 10), 1, '#8fd0ea');
        for (let i = 0; i < 18; i++) { const a = R.range(0, Math.PI * 2), x = cx + Math.cos(a) * (rx + 3), y = cy + Math.sin(a) * (ry + 3); rect(g, x, y - 4, 1, 5, '#4f8a3a'); rect(g, x + 2, y - 3, 1, 4, '#5f9f45'); }
        rect(g, cx + rx - 30, cy - 2, 26, 4, PAL.woodLight); for (const px of [cx + rx - 28, cx + rx - 18, cx + rx - 8]) rect(g, px, cy + 2, 2, 3, PAL.woodDark); // jetty
        if (USSTYLE()) { rect(g, cx - 22, cy + 8, 16, 3, '#c1440e'); rect(g, cx - 20, cy + 9, 12, 1, '#7a2a08'); } // a canoe
        else if (UKSTYLE()) { rect(g, cx - 20, cy + 8, 14, 4, '#2f5d3a'); rect(g, cx - 18, cy + 9, 10, 2, '#a8743f'); for (const [dx, dy] of [[-34, -6], [-28, -2], [10, -14]]) { rect(g, cx + dx, cy + dy, 3, 2, '#f4f1e8'); rect(g, cx + dx + 2, cy + dy - 1, 1, 1, '#2f5d3a'); } } // a rowing boat and ducks
        else { rect(g, cx - 20, cy + 8, 14, 4, '#e76f51'); rect(g, cx - 18, cy + 6, 10, 2, '#f4f1e8'); } // a boat
        for (const [tx, ty] of [[X + 10, Y + 8], [X + W - 30, Y + 10], [X + 14, Y + H - 34], [X + W - 26, Y + H - 30]]) rainTree(g, tx, ty, 0.8, R);
        sign(g, (b.label || 'TASIK').toUpperCase(), X + W / 2, Y + H - 14, '#1d6f8a');
        break;
      }
      case 'hill': { // a forested hill: shaded slopes, rocks, a winding trail and a viewpoint hut (UK: open moorland)
        if (UKSTYLE()) {
          rect(g, X, Y, W, H, '#7f8f55');
          const mx = X + W / 2, my = Y + H / 2 + 8, heather = SEASON === 'summer' || SEASON === 'autumn' ? ['#86677e', '#7a5c70', '#6e5466'] : ['#7d6f5a', '#6f6350', '#655a49'];
          for (const [r, col] of [[96, '#76864e'], [74, heather[0]], [52, heather[1]], [30, heather[2]]]) { g.fillStyle = col; g.beginPath(); g.ellipse(mx, my, r, r * 0.7, 0, 0, Math.PI * 2); g.fill(); }
          g.strokeStyle = '#b59a6a'; g.lineWidth = 2; g.beginPath(); g.moveTo(mx - 80, Y + H - 4); g.bezierCurveTo(mx - 40, my + 30, mx + 50, my + 10, mx, my - 10); g.stroke(); // footpath
          for (let i = 0; i < 14; i++) rect(g, mx + R.int(-70, 70), my + R.int(-40, 40), R.int(3, 7), 2, '#9aa0a6'); // stones
          rect(g, mx - 9, my - 20, 18, 9, '#8d8f8a'); rect(g, mx - 6, my - 25, 11, 6, '#a3a59f'); // the tor
          for (let i = 0; i < 3; i++) rainTree(g, mx + R.int(-80, 60), my + R.int(-30, 20), 0.5, R);
          sign(g, (b.label || 'MOOR').toUpperCase(), X + W / 2, Y + H - 14, '#4a4e2f');
          break;
        }
        if (CNSTYLE()) { // karst: steep limestone towers with green caps, a pavilion on the tallest and a stream at their feet
          rect(g, X, Y, W, H, '#6fa34b');
          const base = Y + H - 26;
          g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.ellipse(X + W / 2, base + 2, W * 0.42, 14, 0, 0, Math.PI * 2); g.fill();
          const peaks = [];
          for (let i = 0; i < 5; i++) peaks.push({ x: X + 26 + i * (W - 52) / 4 + R.int(-8, 8), w: R.int(28, 42), h: R.int(48, Math.max(52, Math.min(100, H - 56))), y: base - R.int(0, 24) });
          peaks.sort((a, b2) => a.y - b2.y); // the ones further back first
          const top = peaks.reduce((m, p) => (p.h > m.h ? p : m), peaks[0]);
          for (const p of peaks) {
            const L = p.x - p.w / 2, T0 = p.y - p.h, sh = p.w * 0.45, fl = p.w * 0.22; // fl: the flared foot
            g.fillStyle = '#7b8f6c'; g.beginPath(); g.moveTo(L - fl, p.y); g.quadraticCurveTo(L + 2, p.y - p.h * 0.3, L + 3, T0 + sh); g.quadraticCurveTo(p.x, T0 - p.w * 0.2, L + p.w - 3, T0 + sh); g.quadraticCurveTo(L + p.w - 2, p.y - p.h * 0.3, L + p.w + fl, p.y); g.closePath(); g.fill();
            g.fillStyle = '#97aa86'; g.beginPath(); g.moveTo(L - fl, p.y); g.quadraticCurveTo(L + 2, p.y - p.h * 0.3, L + 3, T0 + sh); g.quadraticCurveTo(p.x - p.w * 0.25, T0, p.x, T0 + 1); g.lineTo(p.x - 3, p.y); g.closePath(); g.fill(); // the lit west face
            for (let k = 0; k < 3; k++) rect(g, L + 6 + k * (p.w - 12) / 2, T0 + sh + 4, 1, p.h * 0.4, '#6a7d5d'); // cliff streaks
            for (let k = 0; k < 12; k++) rect(g, L + R.int(1, p.w - 8), T0 + R.int(8, p.h - 6), R.int(4, 9), R.int(2, 4), k % 3 ? '#4c7f34' : '#5f9440'); // trees clinging to ledges
            rect(g, L - fl + 2, p.y - 4, p.w + 2 * fl - 4, 4, '#4c7f34'); // greenery round the foot
            g.fillStyle = '#4c7f34'; g.beginPath(); g.ellipse(p.x, T0 + p.w * 0.22, p.w * 0.36, p.w * 0.2, 0, 0, Math.PI * 2); g.fill();
          }
          const py = top.y - top.h + top.w * 0.12; // a pavilion (ting): red pillars under a dark upswept roof
          rect(g, top.x - 5, py - 2, 2, 6, '#b3261e'); rect(g, top.x + 3, py - 2, 2, 6, '#b3261e');
          rect(g, top.x - 8, py - 6, 16, 4, '#3a3f44'); rect(g, top.x - 10, py - 8, 3, 2, '#3a3f44'); rect(g, top.x + 7, py - 8, 3, 2, '#3a3f44'); rect(g, top.x - 2, py - 9, 4, 3, '#3a3f44');
          for (let k = 1; k < 9; k++) rect(g, top.x - 2 + (k % 2) * 4, top.y - k * (top.h - 14) / 9, 3, 1, '#d8d0c0'); // stone steps
          g.strokeStyle = '#5fa8c9'; g.lineWidth = 4; g.beginPath(); g.moveTo(X, Y + H - 8); g.bezierCurveTo(X + W * 0.3, Y + H, X + W * 0.6, Y + H - 22, X + W, Y + H - 10); g.stroke();
          sign(g, (b.label || 'HILL').toUpperCase(), X + W / 2, Y + H - 14, '#2d6a4f');
          break;
        }
        if (USSTYLE()) { // a wooded bluff: pines, a bare rock face to the south and a fire lookout tower on top
          rect(g, X, Y, W, H, '#7da450');
          const mx = X + W / 2, my = Y + H / 2 + 8;
          for (const [r, col] of [[96, '#6f9646'], [74, '#628a3f'], [52, '#587f39'], [30, '#4f7534']]) { g.fillStyle = col; g.beginPath(); g.ellipse(mx, my, r, r * 0.7, 0, 0, Math.PI * 2); g.fill(); }
          g.fillStyle = '#9c917e'; g.beginPath(); g.ellipse(mx + 12, my + 20, 58, 22, 0, 0, Math.PI); g.fill(); // the bluff's bare rock face
          g.fillStyle = '#b4aa96'; g.beginPath(); g.ellipse(mx + 4, my + 20, 40, 14, 0, 0, Math.PI); g.fill();
          for (let k = 0; k < 14; k++) { const fx = mx - 40 + k * 7; rect(g, fx, my + 22 + (k % 3) * 2, 1, 10 - (k % 4) * 2, '#7d7364'); } // cracks
          g.strokeStyle = '#c9a66b'; g.lineWidth = 2; g.beginPath(); g.moveTo(mx - 80, Y + H - 4); g.bezierCurveTo(mx - 70, my + 20, mx - 40, my - 4, mx, my - 14); g.stroke();
          for (let i = 0; i < 46; i++) { const a = R.range(0, Math.PI * 2), d = R.range(20, 86), px = mx + Math.cos(a) * d, py = my + Math.sin(a) * d * 0.62; if (py > my + 14 && Math.abs(px - mx - 12) < 56) continue; conifer(g, px - 7, py - 12); }
          rect(g, mx - 7, my - 30, 1, 16, '#5c3b20'); rect(g, mx + 6, my - 30, 1, 16, '#5c3b20'); rect(g, mx - 7, my - 22, 14, 1, '#5c3b20'); // lookout tower legs
          rect(g, mx - 9, my - 39, 18, 10, '#c9b48a'); rect(g, mx - 7, my - 37, 14, 4, '#9fd3e0'); rect(g, mx - 10, my - 41, 20, 3, '#6b4423');
          sign(g, (b.label || 'BLUFF').toUpperCase(), X + W / 2, Y + H - 14, '#3d5a2a');
          break;
        }
        rect(g, X, Y, W, H, '#6fa34b');
        const cx = X + W / 2, cy = Y + H / 2 + 10;
        for (const [r, col] of [[96, '#5f9440'], [74, '#558a3a'], [52, '#4c7f34'], [30, '#43742e']]) { g.fillStyle = col; g.beginPath(); g.ellipse(cx, cy, r, r * 0.7, 0, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.ellipse(cx + 20, cy + 12, 70, 40, 0, 0, Math.PI); g.fill(); // shade on the south slope
        g.strokeStyle = '#c9a66b'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 80, Y + H - 4); g.bezierCurveTo(cx - 40, cy + 30, cx + 50, cy + 10, cx, cy - 10); g.stroke(); // the trail
        for (let i = 0; i < 16; i++) { const a = R.range(0, Math.PI * 2), d = R.range(25, 85); rainTree(g, cx + Math.cos(a) * d - 8, cy + Math.sin(a) * d * 0.6 - 16, 0.55, R); }
        for (let i = 0; i < 6; i++) rect(g, cx + R.int(-60, 60), cy + R.int(-30, 30), R.int(4, 7), 3, '#9aa0a6');
        rect(g, cx - 8, cy - 22, 16, 8, PAL.woodLight); rect(g, cx - 10, cy - 26, 20, 4, '#8c2f39'); // viewpoint hut
        sign(g, (b.label || 'BUKIT').toUpperCase(), X + W / 2, Y + H - 14, '#2d6a4f');
        break;
      }
      case 'forest': { // dense forest reserve with a waterfall into a rock pool
        if (CNSTYLE()) { // a bamboo and camphor wood with a stone path and a small pavilion
          rect(g, X, Y, W, H, '#5f8f3c');
          g.strokeStyle = '#cfc9bc'; g.lineWidth = 4; g.beginPath(); g.moveTo(X + 10, Y + H - 4); g.bezierCurveTo(X + W * 0.3, Y + H * 0.4, X + W * 0.7, Y + H * 0.8, X + W - 10, Y + 10); g.stroke();
          for (let i = 0; i < 56; i++) { const tx = X + R.int(-2, W - 16), ty = Y + R.int(-4, H - 28); if (R.next() < 0.35) rainTree(g, tx, ty, R.range(0.7, 1), R); else bambooClump(g, tx, ty); } // bamboo among camphor trees
          rect(g, X + W / 2 - 6, Y + H / 2 - 4, 2, 7, '#b3261e'); rect(g, X + W / 2 + 4, Y + H / 2 - 4, 2, 7, '#b3261e'); rect(g, X + W / 2 - 9, Y + H / 2 - 9, 18, 5, '#3a3f44');
          sign(g, (b.label || 'FOREST').toUpperCase(), X + W / 2, Y + H - 14, '#1f4d2b');
          break;
        }
        if (TEMPERATE()) { // UK woods / US state forest: trees (US: many pines), a creek with a footbridge, a ranger cabin (US)
          rect(g, X, Y, W, H, '#4f8a3e');
          g.strokeStyle = '#4fa3c7'; g.lineWidth = 4; g.beginPath(); g.moveTo(X, Y + H * 0.35); g.bezierCurveTo(X + W * 0.35, Y + H * 0.6, X + W * 0.6, Y + H * 0.2, X + W, Y + H * 0.55); g.stroke();
          for (let i = 0; i < 64; i++) { const tx = X + R.int(-4, W - 20), ty = Y + R.int(-6, H - 30); if (USSTYLE() && R.next() < 0.6) conifer(g, tx, ty); else rainTree(g, tx, ty, R.range(0.6, 1), R); }
          rect(g, X + W * 0.45, Y + H * 0.4 - 6, 10, 14, PAL.woodLight); for (let k = 0; k < 4; k++) rect(g, X + W * 0.45, Y + H * 0.4 - 5 + k * 4, 10, 1, PAL.woodDark); // footbridge
          if (USSTYLE()) { rect(g, X + 12, Y + H - 40, 18, 10, '#7a4f2b'); rect(g, X + 10, Y + H - 44, 22, 5, '#4a5a3a'); rect(g, X + 19, Y + H - 36, 4, 6, '#3a2f28'); } // ranger cabin
          sign(g, (b.label || 'WOODS').toUpperCase(), X + W / 2, Y + H - 14, '#1f4d2b');
          break;
        }
        rect(g, X, Y, W, H, '#3f7a35');
        for (let i = 0; i < 26; i++) rainTree(g, X + R.int(-4, W - 24), Y + R.int(-6, H - 30), R.range(0.6, 1), R);
        const fx = X + W / 2 - 8;
        rect(g, fx - 10, Y + 20, 36, 40, '#8a8f96'); rect(g, fx - 6, Y + 24, 28, 34, '#9aa0a6'); // cliff
        rect(g, fx + 2, Y + 24, 10, 40, '#bfe6f5'); for (let y = Y + 26; y < Y + 62; y += 4) rect(g, fx + 3 + (y % 8 ? 0 : 4), y, 3, 2, '#ffffff'); // falling water
        g.fillStyle = '#4fa3c7'; g.beginPath(); g.ellipse(fx + 7, Y + 70, 26, 10, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#8fd0ea'; g.beginPath(); g.ellipse(fx + 4, Y + 68, 12, 4, 0, 0, Math.PI * 2); g.fill();
        sign(g, (b.label || 'HUTAN SIMPAN').toUpperCase(), X + W / 2, Y + H - 14, '#1f4d2b');
        break;
      }
      case 'park': {
        rect(g, X, Y, W, H, '#93c96b');
        g.fillStyle = '#8bc263'; for (let i = 0; i < 30; i++) g.fillRect(X + R.int(0, W - 4), Y + R.int(0, H - 3), 4, 2);
        g.strokeStyle = '#e2cf9f'; g.lineWidth = 5; g.beginPath(); g.ellipse(X + W / 2, Y + H / 2 + 10, Math.max(1, W / 2 - 8), Math.max(1, H / 2 - 32), 0, 0, Math.PI * 2); g.stroke();
        g.fillStyle = '#3f8fb5'; g.beginPath(); g.ellipse(X + W / 2, Y + H / 2 + 10, Math.max(1, W / 2 - 16), Math.max(1, H / 2 - 42), 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#4fa3c7'; g.beginPath(); g.ellipse(X + W / 2, Y + H / 2 + 8, Math.max(1, W / 2 - 18), Math.max(1, H / 2 - 45), 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#7cc3e0'; g.beginPath(); g.ellipse(X + W / 2 - 8, Y + H / 2 + 2, 14, 6, 0, 0, Math.PI * 2); g.fill();
        rect(g, X + W / 2 - 1, Y + H / 2 + 6, 2, 6, '#e2cf9f'); // fountain
        for (const [tx, ty] of [[4, 6], [W - 20, 10], [6, H - 30], [W - 22, H - 28], [W / 2 - 7, 2]]) rainTree(g, X + tx, Y + ty, 1, R);
        for (const [bx, by] of [[20, H - 40], [W - 36, 40]]) { rect(g, X + bx, Y + by, 10, 2, PAL.wood); rect(g, X + bx, Y + by + 2, 1, 2, PAL.woodDark); rect(g, X + bx + 9, Y + by + 2, 1, 2, PAL.woodDark); }
        sign(g, SG(b.label === 'Garden' ? 'TAMAN' : 'TAMAN TASIK'), X + W / 2, Y + H - 14, '#2d6a4f');
        break;
      }
      case 'gym': { // stadium: running track around a pitch, small stand
        rect(g, X + 2, Y + 2, W - 4, H - 4, '#c0573e');
        for (let i = 6; i < W / 2; i += 4) { g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1; g.strokeRect(X + i - 2.5, Y + i - 2.5, W - 2 * i + 5, H - 2 * i + 5); }
        rect(g, X + 12, Y + 12, W - 24, H - 24, '#6fb35a');
        for (let y = Y + 12; y < Y + H - 12; y += 6) rect(g, X + 12, y, W - 24, 3, '#67aa52');
        g.strokeStyle = '#f4f1e8'; g.strokeRect(X + 14.5, Y + 14.5, W - 29, H - 29);
        rect(g, X + 2, Y + 2, W - 4, 6, '#8d99ae'); for (let x = X + 4; x < X + W - 4; x += 3) rect(g, x, Y + 3, 2, 1, R.pick(C.SHIRTS));
        sign(g, SG('STADIUM'), X + W / 2, Y + H / 2 - 5, '#7a2e1e');
        break;
      }
      case 'welfare': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 6, { wall: '#f0e6d2', roof: '#9c6644', roofType: 'gable', wallH: 22 });
        windows(g, X + 24, s.wallY + 4, W - 34, 12, 4, 1, { col: PAL.glass });
        rect(g, X + 10, s.wallY + 5, 7, 7, '#ffffff'); rect(g, X + 12, s.wallY + 6, 3, 5, '#e63946'); rect(g, X + 11, s.wallY + 7, 5, 3, '#e63946');
        sign(g, SG('RUMAH KEBAJIKAN'), X + W / 2, Y + H - 4, '#6b3f22');
        break;
      }
      case 'padi': {
        if (UKSTYLE() || USSTYLE()) { // fields and hedgerows: barley (US: corn), pasture, a ploughed strip (China keeps its rice paddies)
          const fields = ['#d9c36a', '#8cb85a', '#a07c55', '#c9b25a'];
          for (let c = 0; c < W; c += 48) {
            const col = SEASON === 'winter' ? ['#8f9a6a', '#a07c55'][(c / 48 + b.id) % 2] : fields[(c / 48 + b.id) % fields.length];
            rect(g, X + c, Y, 48, H, col);
            for (let r = 2; r < H; r += 5) rect(g, X + c + 2, Y + r, 44, 1, shade(col, 0.9));
            rect(g, X + c, Y, 2, H, '#3f6b35'); // hedge
          }
          rect(g, X, Y, W, 2, '#3f6b35'); rect(g, X, Y + H - 2, W, 2, '#3f6b35');
          sign(g, SG('SAWAH PADI'), X + W / 2, Y + H / 2 - 5, '#4a6a1f');
          break;
        }
        for (let r = 0; r < H; r += 4) rect(g, X, Y + r, W, 4, r % 8 ? '#a6d36b' : '#8cc152');
        for (let r = 0; r < H; r += 4) for (let c = (r / 4) % 2 * 3; c < W; c += 6) rect(g, X + c, Y + r + 1, 1, 2, '#6fa33a');
        for (let c = 0; c < W; c += 48) { rect(g, X + c, Y, 3, H, '#6fb0c9'); rect(g, X + c, Y, 1, H, '#9fd0e0'); }
        for (const sx of [30, 130]) { rect(g, X + sx, Y + 20, 1, 14, PAL.wood); rect(g, X + sx - 4, Y + 22, 9, 1, PAL.wood); rect(g, X + sx - 2, Y + 18, 5, 3, '#c9a46b'); } // scarecrows
        sign(g, SG('SAWAH PADI'), X + W / 2, Y + H / 2 - 5, '#4a6a1f');
        break;
      }
      case 'depot': {
        const s = building(g, X + 2, Y + 4, W - 4, H - 6, { wall: '#d6d0c4', roof: PAL.roof.slate, roofType: 'shed', wallH: 36 });
        for (let i = 0; i < 3; i++) { rect(g, X + 8 + i * 28, s.wallY + 4, 22, 30, '#6c757d'); rect(g, X + 10 + i * 28, s.wallY + 20, 18, 12, '#e9c46a'); }
        sign(g, SG('DEPOT BAS'), X + W / 2, Y + 8, '#3d5a80');
        break;
      }
      case 'memorial': { // Taman Kenangan: garden of remembrance (lanterns are drawn live)
        rect(g, X, Y, W, H, '#7fb069');
        g.strokeStyle = '#e2cf9f'; g.lineWidth = 3; g.strokeRect(X + 8.5, Y + 8.5, W - 17, H - 17);
        if (!memorialCentre(g, X, Y, W, H)) {
        castShadow(g, X + W / 2 - 8, Y + H / 2 - 16, 16, 26, 3);
        rect(g, X + W / 2 - 8, Y + H / 2 - 10, 16, 20, '#cfc6b0'); rect(g, X + W / 2 - 5, Y + H / 2 - 16, 10, 6, '#b8ad95'); rect(g, X + W / 2 - 8, Y + H / 2 - 10, 16, 1, '#e8e1d0');
        }
        for (const [tx, ty] of [[2, 2], [W - 18, 4], [4, H - 26], [W - 20, H - 24]]) { if (CNSTYLE()) bambooClump(g, X + tx, Y + ty - 6); else rainTree(g, X + tx, Y + ty, 0.9, R); }
        sign(g, SG('TAMAN KENANGAN'), X + W / 2, Y + H - 14, '#4a5a3a');
        break;
      }
      case 'lot': {
        if (b.built) break;
        if (b.block && b.block.wild) { wildLot(g, b, X, Y, W, H, R); break; }
        rect(g, X + 6, Y + 6, W - 12, H - 12, '#9cc06f');
        for (let i = 0; i < 40; i++) rect(g, X + 8 + R.int(0, W - 18), Y + 8 + R.int(0, H - 18), 2, 2, R.next() < 0.5 ? '#8fb463' : '#b0cd84');
        g.strokeStyle = '#8b6b43'; g.lineWidth = 1; g.setLineDash([3, 3]); g.strokeRect(X + 6.5, Y + 6.5, W - 13, H - 13); g.setLineDash([]);
        rect(g, X + W / 2 - 1, Y + H / 2 - 4, 2, 14, '#6b4423');
        sign(g, SG('TANAH DIJUAL'), X + W / 2, Y + H / 2 - 12, '#7a5a1d');
        break;
      }
      case 'builtlot': break;
      case 'hq': {
        rect(g, X - 8, Y + H - 20, W + 16, 20, '#d9cfc0');
        const s = building(g, X + 2, Y, W - 4, H - 22, { wall: '#c9a227', roof: '#7a5c12', wallH: H - 44, details: 'helipad', seed: b.id });
        windows(g, X + 6, s.wallY + 4, W - 12, s.wallH - 14, 5, 12, { col: '#fff3c4', wide: 0.7 });
        rect(g, X + W / 2 - 1, Y - 14, 2, 14, '#ccc'); rect(g, X + W / 2 - 3, Y - 16, 6, 3, '#e63946');
        sign(g, (b.label || 'MENARA').toUpperCase(), X + W / 2, Y + H - 16, '#3d2b05', '#ffe9a8');
        break;
      }
      // ---- Places of worship ----
      case 'masjid': { // courtyard, prayer hall with a dome, a minaret
        rect(g, X + 2, Y + 2, W - 4, H - 4, '#e8e1d0');
        g.fillStyle = tiledPattern(g, '#efe9db', '#ddd4bf', 8, false); g.fillRect(X + 4, Y + 70, W - 8, H - 74);
        rect(g, X + 2, Y + 2, W - 4, 2, '#cfc6b0'); rect(g, X + 2, Y + H - 4, W - 4, 2, '#cfc6b0');
        const s = building(g, X + 12, Y + 26, W - 30, 46, { wall: '#f7f4ec', roof: '#e8e4da', wallH: 24 });
        for (let i = 0; i < 4; i++) { const ax = X + 18 + i * 16; rect(g, ax, s.wallY + 6, 8, 16, '#2a9d8f'); g.fillStyle = '#2a9d8f'; g.beginPath(); g.arc(ax + 4, s.wallY + 6, 4, Math.PI, 0); g.fill(); addLight(ax + 1, s.wallY + 7, 6, 14, 0.9, 'rgba(255,230,160,0.95)'); }
        const cx = X + 12 + (W - 30) / 2, cy = Y + 30;
        g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(cx + 3, cy + 6, 20, 8, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#1f7a6d'; g.beginPath(); g.arc(cx, cy + 4, 20, Math.PI, 0); g.fill(); // the dome
        g.fillStyle = '#2fa58f'; g.beginPath(); g.arc(cx - 5, cy - 2, 9, Math.PI, 0); g.fill();
        rect(g, cx - 20, cy + 3, 40, 3, '#1a5f56'); rect(g, cx - 1, cy - 22, 2, 6, '#f2c14e'); rect(g, cx - 3, cy - 24, 6, 2, '#f2c14e');
        const mx = X + W - 14; // minaret
        rect(g, mx + 2, Y + 10, 8, 66, 'rgba(0,0,0,0.2)'); rect(g, mx, Y + 8, 8, 66, '#f7f4ec'); rect(g, mx + 6, Y + 8, 2, 66, '#d9d3c7');
        rect(g, mx - 2, Y + 24, 12, 3, '#2a9d8f'); rect(g, mx - 2, Y + 50, 12, 3, '#2a9d8f');
        g.fillStyle = '#1f7a6d'; g.beginPath(); g.moveTo(mx - 1, Y + 9); g.lineTo(mx + 4, Y - 4); g.lineTo(mx + 9, Y + 9); g.fill();
        rect(g, mx + 3, Y - 8, 2, 5, '#f2c14e');
        palm(g, X + 4, Y + 80); palm(g, X + W - 22, Y + 92);
        sign(g, (b.label || 'MASJID').toUpperCase(), X + W / 2 - 6, Y + H - 14, '#1f6b40', '#f2e8cf');
        break;
      }
      case 'tokong': { // Chinese temple: red pillars, curved roof with upswept ends, lanterns, incense urn
        castShadow(g, X + 4, Y + 6, W - 8, H - 10, 3);
        facade(g, X + 6, Y + 24, W - 12, H - 30, '#c1121f');
        for (const px of [X + 10, X + W - 14]) rect(g, px, Y + 24, 4, H - 30, '#8d0801');
        door(g, X + W / 2, Y + H - 6, 14, 16, '#3d0c0c'); rect(g, X + W / 2 - 7, Y + H - 22, 14, 2, '#f2c14e');
        roof(g, X + 2, Y + 6, W - 4, 19, '#c94c2c', 'gable');
        rect(g, X + 2, Y + 6, W - 4, 2, '#f2c14e');
        for (const ex of [X - 2, X + W - 4]) { rect(g, ex, Y + 2, 6, 4, '#c94c2c'); rect(g, ex + (ex < X ? 0 : 4), Y, 2, 3, '#f2c14e'); } // upswept eaves
        rect(g, X + W / 2 - 6, Y + 3, 12, 3, '#2a9d8f'); // ridge ornament
        for (const lx of [X + 16, X + W - 20]) { rect(g, lx, Y + 27, 5, 6, '#e63946'); rect(g, lx + 2, Y + 33, 1, 2, '#f2c14e'); addLight(lx, Y + 27, 5, 6, 1, 'rgba(255,80,60,1)'); }
        rect(g, X + W / 2 - 4, Y + H + 1, 8, 4, '#8a6a43'); rect(g, X + W / 2 - 1, Y + H - 3, 1, 4, '#bbb'); // incense urn
        sign(g, SG('TOKONG'), X + W / 2, Y + 14, '#7a1f1f', '#ffd166');
        break;
      }
      case 'kuil': { // Hindu temple: a colourful stepped gopuram tower beside the hall
        castShadow(g, X + 2, Y + 8, W - 6, H - 10, 3);
        const hs = building(g, X + 30, Y + 22, W - 32, H - 24, { wall: '#f4e3c3', roof: '#e9c46a', wallH: 22, noShadow: true });
        windows(g, X + 34, hs.wallY + 4, W - 40, 10, 2, 1, { col: '#ffb703', lit: 1, night: 'rgba(255,190,60,1)' });
        const tiers = ['#e76f51', '#f4a261', '#2a9d8f', '#e9c46a', '#e63946'];
        for (let i = 0; i < 5; i++) { const tw = 26 - i * 4, ty = Y + H - 6 - (i + 1) * 11; rect(g, X + 4 + i * 2, ty, tw, 11, tiers[i]); rect(g, X + 4 + i * 2, ty, tw, 2, shade(tiers[i], 1.25)); for (let k = 0; k < tw; k += 4) rect(g, X + 5 + i * 2 + k, ty + 5, 2, 3, shade(tiers[i], 0.7)); }
        rect(g, X + 14, Y + H - 6 - 60, 6, 5, '#f2c14e');
        door(g, X + 17, Y + H - 4, 8, 10, '#5c3b20');
        sign(g, SG('KUIL'), X + W - 22, Y + H - 13, '#9c4221', '#ffe9a8');
        break;
      }
      case 'gereja': { // church: white walls, pitched roof, steeple with a cross
        const s = building(g, X + 4, Y + 10, W - 20, H - 12, { wall: '#f7f4ec', roof: '#55606b', roofType: 'gable', wallH: 16 });
        windows(g, X + 8, s.wallY + 3, W - 28, 10, 3, 1, { col: '#8ecae6', lit: 0.8, night: 'rgba(255,220,150,0.95)' });
        const tx = X + W - 18;
        rect(g, tx + 2, Y + 2, 12, H - 2, 'rgba(0,0,0,0.2)'); rect(g, tx, Y + 4, 12, H - 6, '#f7f4ec'); rect(g, tx + 9, Y + 4, 3, H - 6, '#d9d3c7');
        g.fillStyle = '#55606b'; g.beginPath(); g.moveTo(tx - 1, Y + 5); g.lineTo(tx + 6, Y - 8); g.lineTo(tx + 13, Y + 5); g.fill();
        rect(g, tx + 5, Y - 16, 2, 9, '#e8e4da'); rect(g, tx + 3, Y - 13, 6, 2, '#e8e4da'); // cross
        door(g, tx + 6, Y + H - 2, 6, 9, PAL.wood);
        break;
      }
      // ---- Justice ----
      case 'police': { // blue-and-white Balai Polis with a patrol car out front
        const s = building(g, X + 2, Y + 2, W - 4, H - 6, { wall: '#f4f6f8', roof: '#1d3557', wallH: 26, details: 'ac', seed: b.id });
        rect(g, X + 2, s.wallY + 2, W - 4, 3, '#1d3557');
        windows(g, X + 8, s.wallY + 8, W - 16, 10, 4, 1, { col: PAL.glass, lit: 1, night: 'rgba(200,230,255,0.95)' });
        door(g, X + W / 2, Y + H - 4, 10, 10, '#1d3557');
        rect(g, X + W - 26, Y + H - 12, 16, 8, '#f4f6f8'); rect(g, X + W - 26, Y + H - 9, 16, 2, '#1d3557'); rect(g, X + W - 20, Y + H - 14, 4, 2, '#e63946'); rect(g, X + W - 16, Y + H - 14, 2, 2, '#3a86ff');
        if (UKSTYLE()) { rect(g, X + W / 2 + 8, Y + H - 18, 1, 6, '#1b1b22'); rect(g, X + W / 2 + 6, Y + H - 22, 5, 5, '#1d3557'); rect(g, X + W / 2 + 7, Y + H - 21, 3, 3, '#8ecae6'); addLight(X + W / 2 + 7, Y + H - 21, 3, 3, 1, 'rgba(120,190,255,1)'); } // the blue lamp
        if (USSTYLE()) { rect(g, X + 6, Y + H - 30, 1, 24, '#ddd'); for (let k = 0; k < 5; k++) rect(g, X + 7, Y + H - 30 + k, 9, 1, k % 2 ? '#ffffff' : '#c1121f'); rect(g, X + 7, Y + H - 30, 4, 3, '#1d3557'); } // the flag out front
        sign(g, SG('POLIS'), X + W / 2, Y + 4, '#1d3557', '#f2e8cf');
        break;
      }
      case 'jail': { // police lock-up: barred windows
        const s = building(g, X + 2, Y + 4, W - 4, H - 8, { wall: '#c9ced3', roof: '#1d3557', wallH: 26 });
        for (let i = 0; i < 3; i++) { const wx = X + 6 + i * 12; rect(g, wx, s.wallY + 6, 8, 8, '#2b2d42'); for (let k = 1; k < 8; k += 2) rect(g, wx + k, s.wallY + 6, 1, 8, '#9aa0a6'); }
        door(g, X + W / 2, Y + H - 4, 8, 10, '#3d405b');
        sign(g, SG('LOKAP'), X + W / 2, Y + 2, '#2b2d42', '#f2e8cf');
        break;
      }
      case 'townhall': { // Dewan Bandaraya: white colonial-style hall with a clock tower and flags
        rect(g, X, Y + H - 26, W, 26, '#e8e1d0');
        const s = building(g, X + 6, Y + 18, W - 12, 80, { wall: '#f7f4ec', roof: '#b5483a', roofType: 'hip', wallH: 36 });
        windows(g, X + 12, s.wallY + 6, W - 24, 24, 7, 2, { col: PAL.glass, frame: '#e8e1d0', lit: 0.8 });
        for (let i = 0; i < 6; i++) rect(g, X + 16 + i * 18, s.wallY + 2, 3, s.wallH - 4, '#ffffff');
        const tx = X + W / 2 - 10;
        rect(g, tx + 3, Y + 2, 20, 30, 'rgba(0,0,0,0.2)'); rect(g, tx, Y, 20, 30, '#f7f4ec'); rect(g, tx + 16, Y, 4, 30, '#d9d3c7');
        g.fillStyle = '#b5483a'; g.beginPath(); g.moveTo(tx - 2, Y + 1); g.lineTo(tx + 10, Y - 12); g.lineTo(tx + 22, Y + 1); g.fill();
        rect(g, tx + 4, Y + 8, 12, 12, '#ffffff'); rect(g, tx + 9, Y + 10, 2, 6, '#333'); rect(g, tx + 10, Y + 14, 4, 2, '#333');
        door(g, X + W / 2, Y + 98, 16, 18, PAL.woodDark);
        for (const fx of [X + 8, X + W - 18]) { rect(g, fx, Y + H - 40, 1, 22, '#ddd'); if (townFlag(g, fx + 1, Y + H - 40)) continue; for (let k = 0; k < 4; k++) rect(g, fx + 1, Y + H - 40 + k, 9, 1, k % 2 ? '#ffffff' : '#d62828'); rect(g, fx + 1, Y + H - 40, 4, 2, '#1d3557'); }
        sign(g, SG('DEWAN BANDARAYA'), X + W / 2, Y + H - 14, '#7a2632', '#f2e8cf');
        break;
      }
      case 'padang': {
        rect(g, X, Y, W, H, '#7fbf5a'); for (let y = Y; y < Y + H; y += 8) rect(g, X, y, W, 4, '#77b553');
        g.strokeStyle = '#f4f1e8'; g.lineWidth = 1; g.strokeRect(X + 4.5, Y + 6.5, W - 9, H - 13);
        rect(g, X + W / 2 - 10, Y + 8, 20, 8, '#cfc6b0'); rect(g, X + W / 2 - 10, Y + 8, 20, 2, '#e8e1d0'); // the stage
        if (b.label !== 'Field') sign(g, SG('PADANG'), X + W / 2, Y + H - 14, '#2d6a4f');
        else { rect(g, X + 8, Y + H / 2 - 1, W - 16, 1, '#f4f1e8'); for (const gx of [X + 6, X + W - 9]) rect(g, gx, Y + H / 2 - 5, 3, 10, '#ffffff'); } // a school sports field
        break;
      }
      case 'court': { // court with columns and a dome-capped clock tower
        if (CNSTYLE()) { // a people's court: a grey stone block on a podium of steps, the red emblem over the door
          rect(g, X + 4, Y + H - 12, W - 8, 8, '#cfc9bc'); for (let k = 0; k < 3; k++) rect(g, X + 6 + k * 2, Y + H - 11 + k * 3, W - 12 - k * 4, 1, '#b8b2a5');
          const s = building(g, X + 4, Y + 2, W - 8, H - 14, { wall: '#bdb8ad', roof: '#9a9b97', wallH: 26, details: 'ac', seed: b.id });
          for (let i = 0; i < 5; i++) rect(g, X + 10 + i * ((W - 26) / 4), s.wallY + 3, 4, s.wallH - 5, '#d8d3c8');
          g.fillStyle = '#c1121f'; g.beginPath(); g.arc(X + W / 2, s.wallY + 5, 4, 0, Math.PI * 2); g.fill(); rect(g, X + W / 2 - 1, s.wallY + 4, 2, 2, '#ffd166');
          door(g, X + W / 2, Y + H - 12, 10, 12, '#5c3b20');
          sign(g, SG('MAHKAMAH'), X + W / 2, Y + H - 3, '#3d0c15', '#f2c14e');
          break;
        }
        const s = building(g, X + 2, Y + 4, W - 4, H - 8, { wall: '#eee6d6', roof: '#7a2632', roofType: 'hip', wallH: 26 });
        for (let i = 0; i < 6; i++) { const cx = X + 8 + i * ((W - 20) / 5); rect(g, cx, s.wallY + 3, 3, s.wallH - 6, '#ffffff'); rect(g, cx + 2, s.wallY + 3, 1, s.wallH - 6, '#cfc6b0'); }
        door(g, X + W / 2, Y + H - 4, 10, 13, '#5c3b20');
        g.fillStyle = '#c9a227'; g.beginPath(); g.arc(X + W / 2, Y + 6, 7, Math.PI, 0); g.fill();
        sign(g, SG('MAHKAMAH'), X + W / 2, Y + H - 3, '#3d0c15', '#f2c14e');
        break;
      }
      case 'prison': { // high walls, watchtowers, cell blocks and an exercise yard
        rect(g, X + 4, Y + 4, W - 4, H - 4, 'rgba(0,0,0,0.25)');
        rect(g, X, Y, W - 2, H - 2, '#8a8f96'); rect(g, X + 4, Y + 4, W - 10, H - 10, '#b8b3a6');
        rect(g, X, Y, W - 2, 2, '#a3a8ae');
        for (const [bx, by] of [[10, 10], [10, 44]]) { building(g, X + bx, Y + by, 58, 26, { wall: '#d6d0c4', roof: '#6c757d', wallH: 12, noShadow: true }); windows(g, X + bx + 3, Y + by + 16, 52, 6, 10, 1, { col: '#3a3d44', wide: 0.4, lit: 0.5, night: 'rgba(255,220,140,0.8)' }); }
        rect(g, X + 76, Y + 12, 54, 58, '#c9b48a'); g.strokeStyle = '#f4f1e8'; g.lineWidth = 1; g.strokeRect(X + 80.5, Y + 16.5, 46, 50); // yard
        for (const [tx, ty] of [[-3, -3], [W - 9, -3], [-3, H - 9], [W - 9, H - 9]]) { rect(g, X + tx, Y + ty, 10, 10, '#5d666f'); rect(g, X + tx + 2, Y + ty + 2, 6, 3, '#2b2d42'); }
        for (let x = X + 2; x < X + W - 4; x += 4) rect(g, x, Y - 2, 2, 2, '#c0c0c0'); // razor wire
        sign(g, SG('PENJARA'), X + W / 2 - 20, Y + H - 14, '#2b2d42', '#f2e8cf');
        break;
      }
      case 'rehab': {
        rect(g, X + 2, Y + 2, W - 4, H - 4, '#9cc06f');
        const s = building(g, X + 4, Y + 8, W - 8, 46, { wall: '#eef6e2', roof: '#52796f', roofType: 'gable', wallH: 22 });
        windows(g, X + 8, s.wallY + 4, W - 16, 12, 2, 1, { col: PAL.glass });
        door(g, X + W / 2, Y + 54, 8, 9, PAL.wood);
        garden(g, X + 6, Y + 60, W - 12, H - 70, R);
        sign(g, SG('PEMULIHAN'), X + W / 2, Y + 2, '#2f3e46', '#e9f5db');
        break;
      }
      // ---- Leisure venues ----
      case 'artscentre': { // talent careers (rev 18): a white arts centre with a curved copper roof, tall glass and banners (Phase 11 art replaces it)
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#f1f0ea', roof: '#b5651d', wallH: H - 22 });
        windows(g, X + 8, s.wallY + 6, W - 16, 20, 6, 1, { col: '#7fb7d9', wide: 0.8, lit: 1, night: 'rgba(255,214,150,1)' });
        for (let i = 0; i < 3; i++) rect(g, X + 10 + i * ((W - 30) / 2), s.wallY + 30, 6, 16, ['#c1121f', '#3a86ff', '#ffbe0b'][i]);
        door(g, X + W / 2, Y + H - 2, 16, 12, '#2b2d42');
        sign(g, SG('PUSAT SENI'), X + W / 2, Y + 1, '#6a040f', '#fff3e0');
        break;
      }
      case 'gamingcafe': { // talent careers (rev 18): a dark shopfront with neon screens (Phase 11 art replaces it)
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#1f1b2e', roof: '#11101a', wallH: H - 14 });
        for (let i = 0; i < 3; i++) rect(g, X + 7 + i * 14, s.wallY + 6, 10, 7, ['#00f5d4', '#9b5de5', '#f15bb5'][i]);
        addLight(X + 6, s.wallY + 4, W - 12, 2, 1, 'rgba(0,245,212,1)');
        door(g, X + W / 2, Y + H - 2, 10, 9, '#000000');
        sign(g, SG('CYBER CAFE'), X + W / 2, Y + 1, '#3c096c', '#e0fbfc');
        break;
      }
      case 'cinema': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#2b2d42', roof: '#14213d', wallH: H - 20 });
        rect(g, X + 8, s.wallY + 4, W - 16, 22, '#f2c14e'); rect(g, X + 10, s.wallY + 6, W - 20, 18, '#1b1b1b'); addLight(X + 8, s.wallY + 4, W - 16, 2, 1, 'rgba(255,220,120,1)');
        for (let i = 0; i < 6; i++) rect(g, X + 12 + i * 12, s.wallY + 10 + (i % 2) * 6, 6, 4, ['#e63946', '#3ec7b5', '#f4a261'][i % 3]);
        for (let i = 0; i < W - 8; i += 6) rect(g, X + 4 + i, s.wallY + 1, 3, 2, (i / 6) % 2 ? '#ffd166' : '#fff3c4');
        door(g, X + W / 2, Y + H - 2, 12, 10, '#8d0801');
        sign(g, SG('PAWAGAM'), X + W / 2, Y + 1, '#8d0801', '#ffe9a8');
        break;
      }
      case 'karaoke': {
        if (UKSTYLE()) { pubUK(g, b, X, Y, W, H); break; }
        if (USSTYLE()) { barUS(g, b, X, Y, W, H); break; }
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#3a0ca3', roof: '#240046', wallH: H - 18 });
        windows(g, X + 6, s.wallY + 6, W - 12, 18, 4, 1, { col: '#f72585', wide: 0.7, lit: 1, night: 'rgba(255,70,190,1)' });
        door(g, X + W / 2, Y + H - 2, 10, 10, '#10002b');
        sign(g, SG('KARAOKE & BAR'), X + W / 2, Y + 1, '#7209b7', '#ffe9ff');
        break;
      }
      case 'bowling': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#e9ecef', roof: '#457b9d', wallH: H - 18 });
        for (let i = 0; i < 5; i++) { rect(g, X + 10 + i * 16, s.wallY + 6, 4, 10, '#ffffff'); rect(g, X + 10 + i * 16, s.wallY + 9, 4, 1, '#e63946'); }
        g.fillStyle = '#e63946'; g.beginPath(); g.arc(X + W - 14, Y + H - 14, 5, 0, Math.PI * 2); g.fill();
        sign(g, SG('BOWLING'), X + W / 2, Y + 1, '#1d3557');
        break;
      }
      case 'futsal': {
        if (USSTYLE() || CNSTYLE()) { basketball(g, b, X, Y, W, H); break; }
        castShadow(g, X + 2, Y + 2, W - 4, H - 4, 3);
        rect(g, X + 2, Y + 2, W - 4, H - 4, '#2d6a4f'); rect(g, X + 5, Y + 5, W - 10, H - 10, '#52b788');
        for (let x = X + 5; x < X + W - 5; x += 8) rect(g, x, Y + 5, 4, H - 10, '#4aab7e');
        g.strokeStyle = '#f4f1e8'; g.lineWidth = 1; g.strokeRect(X + 5.5, Y + 5.5, W - 11, H - 11);
        rect(g, X + W / 2, Y + 5, 1, H - 10, '#f4f1e8');
        rect(g, X + 5, Y + H / 2 - 6, 4, 12, '#ffffff'); rect(g, X + W - 9, Y + H / 2 - 6, 4, 12, '#ffffff');
        g.strokeStyle = 'rgba(255,255,255,0.4)'; g.strokeRect(X + 2.5, Y + 2.5, W - 5, H - 5); // netting
        sign(g, SG('FUTSAL'), X + W / 2, Y + H - 13, '#1b4332');
        break;
      }
      case 'finedine': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#f8f1e7', roof: '#6b2737', roofType: 'hip', wallH: H - 22 });
        awning(g, X + 4, s.wallY, W - 8, '#a4133c', '#f8f1e7');
        windows(g, X + 6, s.wallY + 8, W - 12, 14, 4, 1, { col: '#ffe8a3', frame: '#c9a227', lit: 1 });
        door(g, X + W / 2, Y + H - 2, 8, 11, '#6b2737');
        sign(g, SG('RESTORAN MEWAH'), X + W / 2, Y + 1, '#3d0c15', '#f2c14e');
        break;
      }
      case 'lounge': {
        const s = building(g, X + 2, Y, W - 4, H - 2, { wall: '#1d3557', roof: '#0b132b', wallH: H - 20, details: 'pool', seed: b.id });
        windows(g, X + 5, s.wallY + 4, W - 10, s.wallH - 20, 3, 12, { col: '#a8dadc', wide: 0.75, lit: 0.85, night: 'rgba(170,220,255,0.95)' });
        rect(g, X, Y - 4, W, 6, '#f2c14e'); rect(g, X + 4, Y - 8, W - 8, 4, '#e9c46a');
        sign(g, SG('SKY LOUNGE'), X + W / 2, Y + H + 1, '#0b132b', '#f2c14e');
        break;
      }
      case 'spa': {
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#eef6e2', roof: '#52796f', roofType: 'hip', wallH: H - 22 });
        rect(g, X + W - 28, s.wallY + 4, 20, 14, '#ffffff'); rect(g, X + W - 26, s.wallY + 6, 16, 10, '#8ecae6');
        palm(g, X + 6, Y + 18);
        sign(g, SG('SPA'), X + W / 2, Y + 1, '#2f3e46', '#e9f5db');
        break;
      }
      case 'golf': {
        rect(g, X, Y, W, H, '#5a9e47');
        for (let i = 0; i < 260; i++) rect(g, X + R.int(0, W - 2), Y + R.int(0, H - 2), 2, 1, R.next() < 0.5 ? '#4f8f3e' : '#6db356');
        const fair = [[30, 40, 60, 30], [120, 60, 70, 34], [70, 120, 80, 30]];
        for (const [fx, fy, fw, fh] of fair) { g.fillStyle = '#8fd16a'; g.beginPath(); g.ellipse(X + fx, Y + fy, fw / 2, fh / 2, 0.3, 0, Math.PI * 2); g.fill(); g.fillStyle = '#9ad874'; g.beginPath(); g.ellipse(X + fx - 4, Y + fy - 3, fw / 3, fh / 3, 0.3, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = '#e9d8a6'; g.beginPath(); g.ellipse(X + 160, Y + 120, 16, 9, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#4fa3c7'; g.beginPath(); g.ellipse(X + 40, Y + 120, 20, 12, 0, 0, Math.PI * 2); g.fill();
        for (const [hx, hy] of [[44, 40], [140, 60], [86, 122]]) { rect(g, X + hx, Y + hy - 14, 1, 14, '#f4f1e8'); rect(g, X + hx + 1, Y + hy - 14, 6, 4, '#e63946'); rect(g, X + hx - 1, Y + hy, 3, 2, '#1b1b1b'); }
        const s = building(g, X + W - 72, Y + 6, 62, 38, { wall: '#fbf7ef', roof: '#7a1f1f', roofType: 'hip', wallH: 16 });
        windows(g, X + W - 68, s.wallY + 3, 54, 10, 5, 1, { col: PAL.glass });
        for (const [tx, ty] of [[6, 4], [100, 6], [8, 70], [200, 90], [180, 150]]) if (tx < W - 16 && ty < H - 18) rainTree(g, X + tx, Y + ty, 1, R);
        sign(g, SG('KELAB GOLF'), X + W - 40, Y + 2, '#3d0c15', '#f2c14e');
        break;
      }
      case 'station': {
        rect(g, X - 2, Y - 10, W + 4, 10, '#b8ad95'); // platform
        for (let i = 0; i < W; i += 12) rect(g, X + i, Y - 9, 6, 1, '#f4f1e8');
        rect(g, X - 2, Y - 2, W + 4, 2, '#f2c14e'); // platform edge line
        const s = building(g, X + 2, Y + 2, W - 4, H - 4, { wall: '#f2e8cf', roof: '#bc4749', roofType: 'hip', wallH: H - 26 });
        for (let i = 0; i < 3; i++) rect(g, X + 12 + i * 40, s.wallY + 4, 20, s.wallH - 10, PAL.glass);
        door(g, X + W / 2, Y + H - 2, 20, 16, PAL.wood);
        rect(g, X + W / 2 - 8, Y + 12, 16, 6, '#ffffff'); rect(g, X + W / 2 - 1, Y + 13, 2, 4, '#333');
        sign(g, SG('STESEN KERETAPI'), X + W / 2, Y + H - 2, '#386641', '#f2e8cf');
        break;
      }
      case 'rail': {
        rect(g, X, Y + 6, W + 32, 20, '#8a7f6e');
        for (let i = 0; i < 60; i++) rect(g, X + R.int(0, W + 30), Y + 6 + R.int(0, 19), 1, 1, R.next() < 0.5 ? '#776d5e' : '#9c917f');
        for (let i = 0; i < W + 32; i += 8) rect(g, X + i, Y + 8, 4, 16, '#5c4033');
        rect(g, X, Y + 11, W + 32, 2, '#c0c0c0'); rect(g, X, Y + 19, W + 32, 2, '#c0c0c0');
        rect(g, X, Y + 11, W + 32, 1, '#e8e8e8'); rect(g, X, Y + 19, W + 32, 1, '#e8e8e8');
        break;
      }
      default: building(g, X, Y, W, H, { wall: '#ccc', roof: '#999' });
    }
  }

  // Undeveloped land in a varied town: jungle, an oil palm estate or scrub (cleared when built on).
  function wildLot(g, b, X, Y, W, H, R) {
    const kind = b.block.wild;
    if (kind === 'palm') {
      rect(g, X + 2, Y + 2, W - 4, H - 4, '#8fae5a');
      for (let y = Y + 10; y < Y + H - 18; y += 22) for (let x = X + 8 + ((y / 22) % 2) * 11; x < X + W - 16; x += 22) palm(g, x, y);
      sign(g, SG('LADANG SAWIT'), X + W / 2, Y + H - 13, '#4a6a1f');
    } else if (kind === 'forest') {
      rect(g, X + 2, Y + 2, W - 4, H - 4, '#5d8f43');
      for (let i = 0; i < 46; i++) rainTree(g, X + R.int(0, W - 18), Y + R.int(0, H - 18), 0.8 + R.next() * 0.5, R);
      sign(g, SG('HUTAN'), X + W / 2, Y + H - 13, '#2d4a1f');
    } else {
      rect(g, X + 4, Y + 4, W - 8, H - 8, '#a3bf6e');
      for (let i = 0; i < 70; i++) rect(g, X + 6 + R.int(0, W - 14), Y + 6 + R.int(0, H - 14), 2, 2, R.next() < 0.5 ? '#8fb463' : '#c2b27a');
      for (let i = 0; i < 8; i++) shrub(g, X + R.int(6, W - 16), Y + R.int(6, H - 14));
      sign(g, SG('TANAH DIJUAL'), X + W / 2, Y + H / 2 - 12, '#7a5a1d');
    }
  }

  // Scatter of trees and plants on free ground (kampung gets palms and bananas).
  function drawGreenery(g, town, busy) {
    const T = town.T;
    const x0 = VIEW ? Math.max(0, Math.floor(VX0 / T) - 2) : 0, x1 = VIEW ? Math.min(town.W, Math.ceil(VX1 / T) + 1) : town.W;
    const y0 = VIEW ? Math.max(0, Math.floor(VY0 / T) - 2) : 0, y1 = VIEW ? Math.min(town.H, Math.ceil(VY1 / T) + 1) : town.H;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const R = prng('tree', x, y);
      if (busy[y * town.W + x] || R.next() > 0.3) continue;
      const px = x * T + R.int(0, 6), py = y * T + R.int(0, 4);
      const bl = LES.townBlockAt(town, x, y);
      const code = bl ? bl.code : '';
      const v = R.next();
      if (artHas('street.palm')) { treeArt(g, (code === 'K' || code === 'A') ? (v < 0.5 ? 'palm' : v < 0.75 ? 'banana' : 'tree') : (x < 15 && v < 0.6) ? 'palm' : v < 0.15 ? 'shrub' : 'tree', px, py, R); continue; }
      if (code === 'K' || code === 'A') { if (v < 0.5) palm(g, px, py); else if (v < 0.75) banana(g, px, py); else rainTree(g, px, py, 0.8, R); }
      else if (x < 15 && v < 0.6) palm(g, px, py);
      else if (v < 0.15) shrub(g, px + 2, py + 6);
      else rainTree(g, px, py, 0.9 + R.next() * 0.25, R);
    }
  }

  // Paint the whole static map; returns the window list for the night-light layer.
  function beginLights() { lightRects = []; }
  function takeLights() { const r = lightRects || []; lightRects = null; return r; }

  // The season trees show; returns true when it changed (the renderer then repaints the map).
  const setSeason = s => { if (s === SEASON) return false; SEASON = s; return true; };
  // Lying snow (set by the renderer from the weather); true when it changed, so the map is painted again.
  const setSnow = on => { on = !!on; if (on === SNOW) return false; SNOW = on; return true; };
  // The date, for the builder's yard stage (only the yards' tiles are painted again when a stage moves on).
  const setDay = d => { if (d === DAY) return false; DAY = d; return true; };
  LES.Art = { setTownArt, artHas, frontId, eaves, prop, lampHead, drawStreet, memorialMarker, shopSignBox, setSeason, setSnow, setDay, siteStage, variant, winterGround, beginLights, takeLights, PAL, rect, shade, sign, building, roof, facade, windows, door, awning, castShadow, rainTree, palm, banana, shrub, drawGround, drawBuilding, drawGreenery, setView, vis, prng };
})(globalThis.LES = globalThis.LES || {});
