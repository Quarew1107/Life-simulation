// Storybook Ink: the isometric drawing kit. The 2.5D view uses it (js/render/iso.js, iso-homes.js), and so does the sample page (tools/iso-kit/).
// Everything is drawn by this code: no pictures, no libraries. One palette, one ink line, one light, one scale.
//
// Units: 1 = one map tile edge. x runs down-right on screen, y runs down-left, z is up. 2:1 isometric, no perspective.
// Light: from the top left. Walls facing down-left (L) are sunny, walls facing down-right (R) are in shade.
// An adult is 1.5 units tall. Outer line OUT, inner line IN, fine line FINE (in units), the same for every object.
(function (root) {
  'use strict';
  const INK = '#3B2A1D', OUT = 0.02, IN = 0.034, FINE = 0.022;
  const C = { ivory: '#FFF3DC', yellow: '#FFC94D', tomato: '#E8503A', terra: '#D2603F', mango: '#FF9440', leaf: '#6CC24A', forest: '#2E7D4F', teal: '#2EC4B6', sky: '#A9D6E4', timber: '#D9A462', road: '#666C75', skin: '#E3AE82', navy: '#33466B', steel: '#C9D3D6', rose: '#F2868F', glow: '#FFC861' };
  // The game's mask colours (tools/art-import.py): light, main, shadow.
  const MASK = { skin: ['#FF8080', '#FF0000', '#990000'], hair: ['#80FF80', '#00CC00', '#006600'], top: ['#8080FF', '#0000FF', '#000099'], bottom: ['#FFFF80', '#E0E000', '#808000'], shoes: ['#00FFFF', '#00FFFF', '#008080'], head: ['#FFC080', '#FF8000', '#994C00'] };

  // ---------- colour ----------
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { a = rgb(a); b = rgb(b); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const dim = c => '#' + rgb(c).map((v, i) => Math.round(v * [0.86, 0.785, 0.84][i]).toString(16).padStart(2, '0')).join(''); // shade keeps its colour: yellow turns orange, never grey
  const tones = c => Array.isArray(c) ? c : [mix(c, '#FFFBEA', 0.34), c, dim(c)]; // light, main, shadow
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

  // ---------- space ----------
  const iso = (x, y, z = 0) => [x - y, (x + y) / 2 - z];

  // ---------- paths ----------
  // Points are [x, y] or [x, y, 1] (1 = sharp corner). Smooth paths pass through every point.
  function trace(g, p, smooth, open) {
    const n = p.length; g.beginPath(); g.moveTo(p[0][0], p[0][1]);
    if (!smooth) { for (let i = 1; i < n; i++) g.lineTo(p[i][0], p[i][1]); if (!open) g.closePath(); return; }
    const at = i => open ? p[Math.max(0, Math.min(n - 1, i))] : p[(i + n) % n], k = 1 / 6;
    for (let i = 0; i < (open ? n - 1 : n); i++) {
      const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
      const t1 = b[2] ? [0, 0] : [(c[0] - a[0]) * k, (c[1] - a[1]) * k], t2 = c[2] ? [0, 0] : [(d[0] - b[0]) * k, (d[1] - b[1]) * k];
      g.bezierCurveTo(b[0] + t1[0], b[1] + t1[1], c[0] - t2[0], c[1] - t2[1], c[0], c[1]);
    }
    if (!open) g.closePath();
  }
  function stroke(g, w = IN, col = INK) { if (!w) return; g.lineWidth = w; g.strokeStyle = col; g.lineJoin = g.lineCap = 'round'; g.stroke(); }
  function hide(g, p, smooth, open, w) { // whatever is painted later stands in front, so it covers the light layer there
    const e = g.lightLayer; if (!e) return; e.save(); e.setTransform(g.getTransform()); e.globalCompositeOperation = 'destination-out'; trace(e, p, smooth, open);
    if (!open) { e.fillStyle = '#000'; e.fill(); } stroke(e, w, '#000'); e.restore();
  }
  function poly(g, p, fill, w = IN, smooth) { trace(g, p, smooth); if (fill) { g.fillStyle = fill; g.fill(); } stroke(g, w); if (fill) hide(g, p, smooth, false, w); }
  function line(g, p, w = FINE, col = INK, smooth) { trace(g, p, smooth, true); stroke(g, w, col); hide(g, p, smooth, true, w); }
  // The one shading rule for round things: the shape in shadow colour, then the same shape again moved towards the light.
  function form(g, p, col, o = {}) {
    const t = tones(col), off = o.off || [-0.05, -0.05], sm = o.smooth !== false;
    trace(g, p, sm); g.save(); g.clip(); g.fillStyle = t[2]; g.fill();
    g.save(); g.translate(off[0], off[1]); trace(g, p, sm); g.fillStyle = t[1]; g.fill(); g.restore();
    if (o.inside) o.inside(t);
    g.restore(); trace(g, p, sm); stroke(g, o.w === undefined ? IN : o.w); hide(g, p, sm, false, o.w === undefined ? IN : o.w);
  }
  const oval = (x, y, rx, ry, n = 12, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * 6.2832; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; });
  // A thick rounded limb: ink, colour, and a strip of shade along its lower right.
  function limb(g, p, w, col, lw = IN) {
    const t = tones(col); trace(g, p, true, true); stroke(g, w + lw * 2, INK); stroke(g, w, t[2]); hide(g, p, true, true, w + lw * 2);
    g.save(); g.translate(-w * 0.13, -w * 0.07); trace(g, p, true, true); stroke(g, w * 0.72, t[1]); g.restore();
  }

  // See-through parts (glass, a net): the outer ink line is not painted behind them. The renderer asks for the list (g.glass = []).
  const glass = (g, p) => { if (!g.glass) return; const m = g.getTransform(); g.glass.push(p.map(q => [m.a * q[0] + m.c * q[1] + m.e, m.b * q[0] + m.d * q[1] + m.f])); };

  // ---------- a building frame: 'L' = front faces down-left (sunny), 'R' = front faces down-right (shade) ----------
  // The same plan is really turned; every wall takes its light from the side it ends up on, and signs always read left to right.
  function frame(g, e, facing) {
    const L = facing !== 'R', back = root.IsoKit.back, G = { g, e, L, back };
    G.p = (x, y, z) => L ? iso(x, y, z) : iso(y, x, z);
    G.shade = (face, c) => { const t = tones(c); return face === 'top' ? t[0] : ((face === 'front') === L ? t[1] : t[2]); };
    G.wall = (face, a0, a1, at, z = 0) => { // front: x from a0 to a1 at y; side: y from a0 to a1 at x
      const sunny = (face === 'front') === L, len = a1 - a0, along = u => sunny ? a0 + u : a1 - u;
      const pt = (u, v) => face === 'front' ? G.p(along(u), at, z + v) : G.p(at, along(u), z + v);
      return wallTools(g, e, { pt, len, along, sunny, face, back: back && face === 'front' }); // (back: a building seen from behind; its front wall has no sign and no main door)
    };
    G.box = (x0, y0, z0, x1, y1, z1, c, w = IN) => {
      poly(g, [G.p(x0, y0, z1), G.p(x1, y0, z1), G.p(x1, y1, z1), G.p(x0, y1, z1)], G.shade('top', c), w);
      poly(g, [G.p(x0, y1, z0), G.p(x1, y1, z0), G.p(x1, y1, z1), G.p(x0, y1, z1)], G.shade('front', c), w);
      poly(g, [G.p(x1, y0, z0), G.p(x1, y1, z0), G.p(x1, y1, z1), G.p(x1, y0, z1)], G.shade('side', c), w);
    };
    // A curved roof slope: f(u, t) gives a point, u along the eave 0..1, t from eave 0 to ridge 1.
    G.slope = (face, f, c, rows, seed = 7, o2) => {
      const P = (u, t) => G.p(...f(u, t)), N = 10, edge = [], t = tones(c), r = rnd(seed);
      for (let i = 0; i <= N; i++) edge.push(P(i / N, 0)); for (let i = 1; i <= N; i++) edge.push(P(1, i / N));
      for (let i = N - 1; i >= 0; i--) edge.push(P(i / N, 1)); for (let i = N - 1; i > 0; i--) edge.push(P(0, i / N));
      const sunny = (face === 'front') === L, main = sunny ? t[1] : t[2], alt = sunny ? t[0] : mix(t[1], t[2], 0.55);
      poly(g, edge, main);
      for (let k = 1; k <= rows; k++) { // a few loose tiles per row, not every tile
        const v = k / (rows + 0.35), n = Math.max(5, o2 || 13);
        line(g, Array.from({ length: 21 }, (_, i) => P(i / 20, v)), FINE, mix(main, INK, 0.55));
        for (let i = 0; i < n; i++) if (r() < 0.42) {
          const a = (i + (k % 2) * 0.5) / n, b = Math.min(1, a + 1 / n), v0 = (k - 1) / (rows + 0.35);
          const vm = v0 + (v - v0) * 0.4, q = [[...P(a, v), 1], P(a + 0.004, vm), P((a * 3 + b) / 4, v0 + 0.03), P((a + b) / 2, v0 + 0.012), P((a + b * 3) / 4, v0 + 0.03), P(b - 0.004, vm), [...P(b, v), 1]];
          trace(g, q, true); g.fillStyle = r() < 0.4 ? mix(main, alt, 0.6) : r() < 0.6 ? main : mix(main, INK, 0.08); g.fill(); line(g, q, FINE, mix(main, INK, 0.5), true);
        }
      }
      trace(g, edge); stroke(g, IN);
    };
    return G;
  }
  function wallTools(g, e, W) {
    const { pt, sunny } = W, T = (c, k) => tones(c)[k];
    W.c = c => T(c, sunny ? 1 : 2);
    W.quad = (u, v, w, h) => [pt(u, v), pt(u + w, v), pt(u + w, v + h), pt(u, v + h)];
    W.rect = (u, v, w, h, c, lw = IN, raw) => poly(g, W.quad(u, v, w, h), raw ? c : W.c(c), lw);
    W.line = (u0, v0, u1, v1, w = FINE, col) => line(g, [pt(u0, v0), pt(u1, v1)], w, col || INK);
    W.shape = (p, c, lw = IN, smooth) => poly(g, p.map(q => { const s = pt(q[0], q[1]); return q[2] ? [s[0], s[1], 1] : s; }), c && W.c(c), lw, smooth);
    W.light = (p, col) => { trace(e, p); e.fillStyle = col || C.glow; e.fill(); };
    W.plane = (gg, fn) => { const o = pt(0, 0), a = pt(1, 0), b = pt(0, 1); gg.save(); gg.transform(a[0] - o[0], a[1] - o[1], o[0] - b[0], o[1] - b[1], o[0], o[1]); fn(gg); gg.restore(); };
    W.text = (s, u, v, size, col, gg = g) => W.plane(gg, q => { q.font = `800 ${size}px "Trebuchet MS", "Segoe UI", sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = col; q.fillText(s, u, -v); });
    W.shadow = (u, v, w, h, a = 0.22) => { trace(g, W.quad(u, v, w, h)); g.fillStyle = `rgba(70,40,95,${a})`; g.fill(); };
    W.window = (u, v, w, h, o = {}) => {
      const fr = o.frame || C.ivory, sh = o.shutter, sw = w * 0.5;
      if (o.arch) W.shape([[u - 0.05, v, 1], [u - 0.05, v + h, 1], [u + w * 0.2, v + h + 0.16], [u + w / 2, v + h + 0.22], [u + w * 0.8, v + h + 0.16], [u + w + 0.05, v + h, 1], [u + w + 0.05, v, 1]], fr, IN, true);
      W.rect(u - 0.05, v - 0.05, w + 0.1, h + 0.1, fr);
      W.rect(u, v, w, h, sunny ? C.sky : mix(C.sky, '#54366B', 0.25), FINE, true);
      trace(g, [pt(u, v + h * 0.45), pt(u, v + h), pt(u + w * 0.75, v + h)]); g.fillStyle = 'rgba(255,255,255,.45)'; g.fill();
      if (!o.off) W.light(W.quad(u, v, w, h));
      W.line(u + w / 2, v, u + w / 2, v + h, IN, W.c(fr)); W.line(u, v + h * 0.52, u + w, v + h * 0.52, IN, W.c(fr));
      if (o.curtain) { W.shape([[u, v + h, 1], [u + w * 0.42, v + h, 1], [u + w * 0.2, v + h * 0.5], [u, v + h * 0.2, 1]], o.curtain, FINE, true); if (!o.off) W.light([pt(u, v + h * 0.2), pt(u, v + h), pt(u + w * 0.4, v + h), pt(u + w * 0.2, v + h * 0.5)], '#F2A255'); }
      if (sh) for (const k of [0, 1]) {
        const x = k ? u + w + 0.05 : u - 0.05 - sw; W.rect(x, v - 0.03, sw, h + 0.06, sh);
        for (let i = 1; i < 5; i++) W.line(x + 0.05, v + h * i / 5, x + sw - 0.05, v + h * i / 5, FINE, mix(W.c(sh), INK, 0.5));
      }
      W.rect(u - 0.12, v - 0.14, w + 0.24, 0.09, fr); W.shadow(u - 0.1, v - 0.22, w + 0.24, 0.08);
    };
    W.door = (u, w, h, c, o = {}) => {
      W.rect(u - 0.06, 0, w + 0.12, h + 0.06, o.frame || C.ivory); W.rect(u, 0, w, h, c);
      W.line(u + w / 2, 0.02, u + w / 2, h - 0.02, FINE);
      for (const k of [0, 1]) W.rect(u + w * (0.08 + k * 0.5), h * 0.12, w * 0.34, h * 0.34, mix(c, INK, 0.12), FINE);
      for (const k of [0, 1]) { const q = [u + w * (0.08 + k * 0.5), h * 0.56, w * 0.34, h * 0.32]; W.rect(...q, C.sky, FINE); W.light(W.quad(...q)); }
      const d = pt(u + w * 0.58, h * 0.5); poly(g, oval(d[0], d[1], 0.03, 0.03), C.yellow, FINE);
    };
    if (W.back) { W.text = () => {}; W.door = (u, w, h, c, o = {}) => (u + w > W.len * 0.5 ? W.window(u + w * 0.12, h * 0.42, w * 0.76, h * 0.42, { frame: o.frame }) : (W.rect(u - 0.04, 0, w * 0.7 + 0.08, h * 0.86 + 0.04, C.steel), W.rect(u, 0, w * 0.7, h * 0.86, mix(c, INK, 0.25)), W.line(u + 0.1, h * 0.42, u + 0.18, h * 0.42, 0.04))); }
    return W;
  }
  function cyl(g, x, y, z0, z1, r, col, o = {}) {
    const a = iso(x, y, z0), b = iso(x, y, z1), t = tones(col), R = r * 1.3, h = R / 2, r0 = R * (o.taper || 1);
    const side = [[b[0] - R, b[1], 1], [b[0] - R * 0.7, b[1] + h * 0.7], [b[0], b[1] + h], [b[0] + R * 0.7, b[1] + h * 0.7], [b[0] + R, b[1], 1], [a[0] + r0, a[1], 1], [a[0] + r0 * 0.7, a[1] + h * 0.7], [a[0], a[1] + h], [a[0] - r0 * 0.7, a[1] + h * 0.7], [a[0] - r0, a[1], 1]];
    form(g, side, col, { off: [-R * 0.7, 0] }); poly(g, oval(b[0], b[1], R, h, 16), o.top || t[0], IN, true);
  }

  // ---------- buildings ----------
  const D = {}; // name -> { box: [left, top, right, bottom] in units, draw(g, e, options), shadow(options) }

  function gable(G, o) { // ridge along x; curved slopes; the gable end and its boards on the side
    const { x0, x1, y0, y1, ze, zr, ov = 0.3, col, rows = 5, lift = 0.14, sag = 0.5, trim = C.ivory, ends } = o, ym = (y0 + y1) / 2;
    const prof = t => t - sag * t * (1 - t), up = (u, t) => lift * Math.pow(2 * u - 1, 2) * (0.35 + 0.65 * t);
    const X = u => x0 - ov + (x1 - x0 + 2 * ov) * u, run = (y1 - y0) / 2 + ov, drop = (zr - ze) * ov / run;
    const f = (u, t) => [X(u), ym + run * (1 - t), ze - drop * 0.4 + (zr - ze + drop * 0.4) * prof(t) + up(u, t)], bk = (u, t) => { const p = f(u, t); return [p[0], 2 * ym - p[1], p[2]]; };
    if (ends) ends();
    G.slope('back', bk, col, 0); G.slope('front', f, col, rows, o.seed);
    const N = 8, rim = (fn, d) => Array.from({ length: N + 1 }, (_, i) => { const p = fn(1, i / N); return G.p(p[0], p[1], p[2] + d); });
    for (const fn of [bk, f]) poly(G.g, rim(fn, 0.03).concat(rim(fn, -0.13).reverse()), G.shade('side', trim));
    const eave = d => Array.from({ length: 11 }, (_, i) => { const p = f(i / 10, 0); return G.p(p[0], p[1], p[2] + d); });
    poly(G.g, eave(0.02).concat(eave(-0.1).reverse()), G.shade('front', trim));
    return f;
  }

  D.kampung = {
    box: [-4.4, -4.9, 4.4, 3.6],
    draw(g, e, o = {}) {
      const G = frame(g, e, o.facing), w = 2.9, d = 2.1, f = 0.62, wall = o.wall || C.timber, trim = o.trim || C.teal, roof = o.roof || C.terra, ze = f + 1.75, zr = 4.15;
      const post = (x, y, z0, z1, c = mix(C.timber, INK, 0.28), r = 0.085) => G.box(x - r, y - r, z0, x + r, y + r, z1, c, FINE);
      for (const y of [0.15, d / 2, d - 0.12]) for (const x of [0.15, w / 2, w - 0.12]) post(x, y, 0, f, y < d - 0.2 && x < w - 0.2 ? mix(C.timber, INK, 0.5) : undefined);
      G.box(-0.06, -0.06, f - 0.12, w + 0.06, d + 0.06, f, mix(C.timber, INK, 0.18));
      const F = G.wall('front', 0, w, d, f), S = G.wall('side', 0, d, w, f);
      for (const W of [F, S]) { W.rect(0, 0, W.len, 1.75, wall); for (let i = 1; i < 7; i++) W.line(0, i * 0.25, W.len, i * 0.25, FINE, mix(W.c(wall), INK, 0.25)); W.shadow(0, 1.5, W.len, 0.25); }
      F.window(0.42, 0.62, 0.42, 0.72, { shutter: trim, curtain: C.ivory }); F.door(1.2, 0.56, 1.32, trim); F.window(w - 0.84, 0.62, 0.42, 0.72, { shutter: trim, curtain: C.ivory });
      S.window(0.44, 0.62, 0.4, 0.72, { shutter: trim, curtain: C.ivory }); S.window(1.3, 0.62, 0.4, 0.72, { shutter: trim, curtain: C.ivory });
      const ends = () => { const T = (y, z) => G.p(w, y, z); poly(g, [T(0, ze), T(d, ze), T(d / 2, zr - 0.25)], G.shade('side', C.ivory)); const S2 = G.wall('side', 0, d, w, ze); for (let i = -3; i <= 3; i++) S2.line(d / 2 + i * 0.12, 0.35, d / 2 + i * 0.05, 1.15 - Math.abs(i) * 0.12, IN, G.shade('side', trim)); };
      gable(G, { x0: 0, x1: w, y0: 0, y1: d, ze, zr, col: roof, rows: 6, ov: 0.36, lift: 0.22, ends, seed: 11 });
      // porch
      const cx = F.along(1.48), a = cx - 0.62, b = cx + 0.62, py = d + 0.85;
      for (const x of [a + 0.08, b - 0.08]) post(x, py - 0.08, 0, f);
      G.box(a, d + 0.02, f - 0.12, b, py, f, mix(C.timber, INK, 0.12));
      for (const x of [a + 0.08, b - 0.08]) post(x, py - 0.08, f, f + 1.32, C.ivory, 0.06);
      const PS = G.wall('side', d + 0.05, py, b - 0.04, f), PF = G.wall('front', a, b, py, f);
      const rail = (W, u0, u1) => { W.rect(u0, 0.42, u1 - u0, 0.07, C.ivory, FINE); for (let u = u0 + 0.08; u < u1; u += 0.13) W.line(u, 0, u, 0.42, IN, W.c(C.ivory)); W.line(u0, 0.4, u1, 0.4, FINE); };
      rail(PS, 0.04, 0.8);
      // small porch roof with its gable to the street
      const pz = f + 1.3, rz = pz + 0.72, k = 0.2, R = (x, y, z) => G.p(x, y, z);
      const sl = s => (u, t) => [cx + s * (0.62 + k) * (1 - t), d - 0.1 + (py + k - d + 0.1) * u, pz - 0.08 + (rz - pz + 0.08) * (t - 0.3 * t * (1 - t))];
      G.slope('back', sl(-1), roof, 0); poly(g, [R(a, py, pz), R(b, py, pz), R(cx, py, rz - 0.12)], G.shade('front', C.ivory)); G.slope('side', sl(1), roof, 3, 5, 6);
      const c0 = G.p(cx, py, pz + 0.27); poly(g, oval(c0[0], c0[1], 0.1, 0.11), G.shade('front', trim), FINE, true);
      for (const s of [-1, 1]) { const q = [0, 0.25, 0.5, 0.75, 1].map(t => sl(s)(1, t)); poly(g, q.map(p => R(p[0], p[1], p[2] + 0.03)).concat(q.map(p => R(p[0], p[1], p[2] - 0.1)).reverse()), G.shade('front', trim)); }
      // steps, down to the street
      for (let i = 0; i < 3; i++) G.box(cx - 0.34, py + i * 0.2, 0, cx + 0.34, py + (i + 1) * 0.2, f - 0.15 * (i + 1), i % 2 ? C.timber : mix(C.timber, INK, 0.08));
    },
    shadow: o => { const s = o.facing === 'R' ? (x, y, z) => [y, x, z] : (x, y, z) => [x, y, z]; return [[s(0, 0, 0), s(2.9, 0, 0), s(2.9, 2.1, 0), s(0, 2.1, 0), s(-0.3, 1, 4.1), s(3.2, 1, 4.1), s(3.2, 2.4, 2.4), s(3.2, -0.3, 2.4)], [s(0.9, 2.1, 0), s(2.1, 2.1, 0), s(2.1, 3.0, 0), s(0.9, 3.0, 0), s(1.5, 3, 2.5)]]; }
  };

  D.shophouse = {
    box: [-4, -6.5, 4.2, 3.4],
    draw(g, e, o = {}) {
      const G = frame(g, e, o.facing), w = 3, d = 2.7, h1 = 2.05, h2 = 4.05, zr = 5.15, wall = o.wall || C.yellow, sh = o.shutter || C.forest, trim = C.ivory, rc = d - 0.85;
      // ground floor: shop front set back behind the five-foot walkway
      const S = G.wall('side', 0, d, w, 0), SB = G.wall('side', 0, rc, w, 0), B = G.wall('front', 0, w, rc, 0);
      poly(g, [G.p(0, rc, 0), G.p(w, rc, 0), G.p(w, d, 0), G.p(0, d, 0)], mix(C.terra, '#54366B', 0.4), FINE);
      B.rect(0, 0, w, h1, dim(wall)); B.rect(0.4, 0, 2.2, 1.62, '#7A4B2C', IN, true); B.light(B.quad(0.4, 0, 2.2, 1.62), '#FFC463');
      const jar = [C.tomato, C.yellow, C.teal, C.mango, C.leaf, C.ivory], lit = gg => { // drawn twice: by day, and glowing at night
        const R = (u, v, a, b, c) => { trace(gg, B.quad(u, v, a, b)); gg.fillStyle = c; gg.fill(); stroke(gg, FINE); };
        for (let r = 0; r < 3; r++) { const v = 0.5 + r * 0.36; R(1.45, v - 0.05, 1.05, 0.05, C.timber); for (let i = 0; i < 5; i++) R(1.5 + i * 0.2, v, 0.14, 0.17 + (i * 7 % 3) * 0.03, jar[(i * 5 + r * 2) % 6]); }
        R(0.55, 0, 0.62, 1.4, mix(C.teal, '#FFFFFF', 0.2)); R(0.62, 0.7, 0.48, 0.6, C.ivory);
      }; lit(g); lit(e);
      { const q = (x, y) => G.L ? [x, y] : [y, x]; G.box(1.3, rc + 0.04, 0, 2.5, rc + 0.34, 0.62, C.teal, FINE); G.box(1.25, rc, 0.62, 2.55, rc + 0.4, 0.69, C.ivory, FINE); cyl(g, ...q(1.55, rc + 0.2), 0.69, 0.95, 0.1, C.steel); cyl(g, ...q(2.0, rc + 0.2), 0.69, 0.83, 0.05, C.mango, { top: C.ivory }); cyl(g, ...q(2.25, rc + 0.2), 0.69, 0.83, 0.05, C.mango, { top: C.ivory }); }
      SB.rect(0, 0, rc, h1, wall); SB.window(0.75, 0.75, 0.42, 0.75, { shutter: sh });
      const pil = x => { G.box(x, d - 0.3, 0, x + 0.3, d, h1, trim); const P = G.wall('front', x, x + 0.3, d, 0), Q = G.wall('side', d - 0.3, d, x + 0.3, 0); for (const K of [P, Q]) K.rect(0, 0, 0.3, 0.3, sh); };
      pil(0); pil(w - 0.3);
      // upper floor
      const F = G.wall('front', 0, w, d, h1), U = G.wall('side', 0, d, w, h1);
      for (const W of [F, U]) { W.rect(0, 0, W.len, h2 - h1, wall); W.rect(0, 0, W.len, 0.12, trim); W.rect(0, 0.58, W.len, 0.08, trim, FINE); W.shadow(0, 1.72, W.len, 0.28); }
      for (let i = 0; i < 3; i++) F.window(0.36 + i * 0.93, 0.86, 0.42, 0.72, { shutter: sh, arch: true, curtain: i === 1 ? null : C.ivory });
      U.window(0.6, 0.86, 0.42, 0.72, { shutter: sh, arch: true, off: true }); U.window(1.65, 0.86, 0.42, 0.72, { shutter: sh, arch: true });
      gable(G, { x0: 0, x1: w, y0: 0, y1: d, ze: h2, zr, col: o.roof || C.tomato, rows: 4, ov: 0.24, lift: 0.05, sag: 0.25, seed: 5, ends: () => poly(g, [G.p(w, 0, h2), G.p(w, d, h2), G.p(w, d / 2, zr - 0.1)], G.shade('side', wall)) });
      // sign, then a striped awning over the walkway
      const N = G.wall('front', 0.35, w - 0.35, d + 0.06, h1); N.rect(0, 0.16, w - 0.7, 0.38, C.forest); N.text(o.sign || 'KEDAI KOPI', (w - 0.7) / 2, 0.34, 0.25, C.ivory); N.text(o.sign || 'KEDAI KOPI', (w - 0.7) / 2, 0.34, 0.25, '#FFE9A8', e);
      awning(G, 0.05, w - 0.05, d, h1 + 0.05, 0.5, 0.2, o.awning || C.tomato);
    },
    shadow: o => { const s = o.facing === 'R' ? (x, y, z) => [y, x, z] : (x, y, z) => [x, y, z]; return [[s(0, 0, 0), s(3, 0, 0), s(3, 2.7, 0), s(0, 2.7, 0), s(0, 1.35, 5.1), s(3.2, 1.35, 5.1), s(3.2, 2.9, 4), s(3.2, -0.2, 4)]]; }
  };
  function awning(G, x0, x1, y, z, out, drop, col) {
    if (G.back) return;
    const n = Math.round((x1 - x0) / 0.3), W = G.wall('front', x0, x1, y + out, z - drop);
    const g = G.g, P = i => x0 + (x1 - x0) * i / n;
    poly(g, [G.p(x1, y, z), G.p(x1, y + out, z - drop), G.p(x1, y, z - drop)], G.shade('side', col));
    for (let i = 0; i < n; i++) poly(g, [G.p(P(i), y, z), G.p(P(i + 1), y, z), G.p(P(i + 1), y + out, z - drop), G.p(P(i), y + out, z - drop)], tones(i % 2 ? C.ivory : col)[G.L ? 1 : 2], FINE);
    for (let i = 0; i < n; i++) { const a = i * W.len / n, b = W.len / n; W.shape([[a, 0, 1], [a + b, 0, 1], [a + b * 0.9, -0.12], [a + b / 2, -0.18], [a + b * 0.1, -0.12]], i % 2 ? C.ivory : col, FINE, true); }
    line(g, [G.p(x0, y, z), G.p(x1, y, z), G.p(x1, y + out, z - drop), G.p(x0, y + out, z - drop), G.p(x0, y, z)], IN);
  }

  D.mamak = {
    box: [-2.6, -3.6, 3.2, 2.6],
    draw(g, e, o = {}) {
      const G = frame(g, e, o.facing), w = 2.3, d = 1.35, z = 2.15, pole = (x, y) => G.box(x - 0.04, y - 0.04, 0, x + 0.04, y + 0.04, z, C.steel, FINE);
      pole(0.06, 0.06); pole(w - 0.06, 0.06);
      const B = G.wall('front', 0, w, 0.06, 0); B.rect(0.1, 0.7, w - 0.2, 1.1, mix(C.teal, '#54366B', 0.2)); for (let i = 0; i < 6; i++) B.rect(0.25 + i * 0.32, 1.15, 0.2, 0.28, [C.yellow, C.ivory, C.tomato][i % 3], FINE); B.rect(0.15, 1.08, w - 0.3, 0.06, C.timber, FINE);
      G.box(0, d - 0.75, 0, w, d, 0.95, C.steel); G.box(-0.06, d - 0.8, 0.95, w + 0.06, d + 0.06, 1.03, C.ivory);
      const F = G.wall('front', 0, w, d, 0); for (let i = 0; i < 6; i++) if (i % 2 === 0) F.rect(i * w / 6, 0.1, w / 6, 0.8, C.tomato, FINE); else F.rect(i * w / 6, 0.1, w / 6, 0.8, C.yellow, FINE);
      // on the counter: glass case with roti, the tea urn, glasses of teh tarik
      const q = (x, y) => G.L ? [x, y] : [y, x];
      G.box(0.12, d - 0.6, 1.03, 0.85, d - 0.15, 1.42, C.sky, FINE); const K = G.wall('front', 0.12, 0.85, d - 0.15, 1.03); for (let i = 0; i < 3; i++) { const p = K.pt(0.15 + i * 0.21, 0.13); poly(g, oval(p[0], p[1], 0.1, 0.06), C.timber, FINE, true); } K.light(K.quad(0, 0, 0.73, 0.39), 'rgba(255,215,119,.8)');
      cyl(g, ...q(1.25, d - 0.4), 1.03, 1.5, 0.19, C.steel); const u = iso(...q(1.25, d - 0.4), 1.5); poly(g, oval(u[0], u[1] - 0.07, 0.06, 0.05), C.navy, FINE, true);
      for (let i = 0; i < 3; i++) { cyl(g, ...q(1.65 + i * 0.2, d - 0.2 - (i % 2) * 0.12), 1.03, 1.22, 0.055, C.mango, { top: C.ivory }); }
      pole(0.06, d - 0.02); pole(w - 0.06, d - 0.02);
      const hi = z + 0.42; poly(g, [G.p(w + 0.15, -0.15, z + 0.1), G.p(w + 0.15, d + 0.3, z + 0.1), G.p(w + 0.15, d / 2, hi)], G.shade('side', C.ivory));
      const n = 8, X = i => -0.15 + (w + 0.3) * i / n;
      for (let i = 0; i < n; i++) poly(g, [G.p(X(i), d / 2, hi), G.p(X(i + 1), d / 2, hi), G.p(X(i + 1), d + 0.3, z + 0.1), G.p(X(i), d + 0.3, z + 0.1)], tones(i % 2 ? C.ivory : C.teal)[G.L ? 1 : 2], FINE);
      const V = G.wall('front', -0.15, w + 0.15, d + 0.3, z + 0.1), VS = G.wall('side', -0.15, d + 0.3, w + 0.15, z + 0.1);
      for (const [W, m] of [[V, n], [VS, 5]]) for (let i = 0; i < m; i++) { const b = W.len / m, a = i * b; W.shape([[a, 0, 1], [a + b, 0, 1], [a + b * 0.9, -0.14], [a + b / 2, -0.2], [a + b * 0.1, -0.14]], i % 2 ? C.ivory : C.teal, FINE, true); }
      line(g, [G.p(-0.15, d / 2, hi), G.p(w + 0.15, d / 2, hi), G.p(w + 0.15, d + 0.3, z + 0.1), G.p(-0.15, d + 0.3, z + 0.1), G.p(-0.15, d / 2, hi)], IN);
      const N = G.wall('front', 0.4, w - 0.4, d + 0.34, z - 0.42); N.rect(0, 0, w - 0.8, 0.34, C.tomato); N.text(o.sign || 'MAMAK', (w - 0.8) / 2, 0.16, 0.25, C.ivory); N.text(o.sign || 'MAMAK', (w - 0.8) / 2, 0.16, 0.25, '#FFE9A8', e);
      for (const x of [0.15, w - 0.15]) { const p = G.p(x, d + 0.2, z - 0.22); line(g, [p, G.p(x, d + 0.2, z + 0.05)], FINE); poly(g, oval(p[0], p[1], 0.07, 0.08), C.yellow, FINE, true); trace(e, oval(p[0], p[1], 0.08, 0.09), true); e.fillStyle = '#FFF0B8'; e.fill(); }
    },
    shadow: o => { const s = o.facing === 'R' ? (x, y, z) => [y, x, z] : (x, y, z) => [x, y, z]; return [[s(0, 0.6, 0), s(2.3, 0.6, 0), s(2.3, 1.35, 0), s(0, 1.35, 0), s(-0.15, 1.6, 2.2), s(2.45, 1.6, 2.2), s(2.45, -0.15, 2.2)]]; }
  };
  D.table = { box: [-1.6, -1.4, 1.6, 1.2], draw(g) {
    const stool = (x, y) => cyl(g, x, y, 0, 0.42, 0.17, C.tomato, { taper: 1.15 });
    stool(-0.62, 0.05); stool(0.05, -0.62); cyl(g, 0, 0, 0, 0.7, 0.07, C.steel); cyl(g, 0, 0, 0.7, 0.77, 0.42, C.ivory);
    cyl(g, -0.12, 0.05, 0.77, 0.95, 0.055, C.mango, { top: C.ivory }); cyl(g, 0.16, -0.08, 0.77, 0.95, 0.055, C.mango, { top: C.ivory }); stool(0.62, 0.05);
  }, shadow: () => [[[-0.4, -0.4, 0], [0.4, -0.4, 0], [0.4, 0.4, 0], [-0.4, 0.4, 0], [0.4, 0, 0.7]]] };

  // ---------- trees (drawn facing the viewer, with the same line and the same light) ----------
  function cloud(x, y, rx, ry, n, seed, flat = 0) { // a leaf clump: soft bumps with small sharp valleys between them
    const r = rnd(seed), p = [];
    for (let i = 0; i < n; i++) {
      const a = (i + (r() - 0.5) * 0.3) / n * 6.2832, b = a + 3.1416 / n, k = 1 + (r() - 0.5) * 0.12, sq = v => v > 0 ? v * (1 - flat) : v;
      p.push([x + Math.cos(a) * rx * 0.93, y + sq(Math.sin(a)) * ry * 0.93, 1]);
      for (const m of [-0.5, 0.5]) { const q = b + m * 2.2 / n; p.push([x + Math.cos(q) * rx * 1.08 * k, y + sq(Math.sin(q)) * ry * 1.08 * k]); }
    }
    return p;
  }
  function leafTicks(g, x, y, rx, ry, n, seed, col) { const r = rnd(seed); for (let i = 0; i < n; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 0.75, X = x + Math.cos(a) * rx * q, Y = y + Math.sin(a) * ry * q; line(g, [[X - 0.07, Y - 0.02], [X, Y + 0.035], [X + 0.07, Y - 0.02]], FINE, col, true); } }
  D.raintree = {
    box: [-3.6, -5.6, 3.6, 0.8],
    draw(g, e, o = {}) { // o.leaf, o.dark: other colours (seasons); o.snow: snow on top
      const bark = mix(C.timber, INK, 0.22), lf = o.leaf || C.leaf, t = tones(lf), dk = o.dark || mix(C.forest, C.leaf, 0.25);
      form(g, cloud(0.1, -3.35, 2.75, 0.75, 13, 5, 0.35), mix(o.dark || C.forest, '#54366B', 0.18), { off: [-0.1, -0.2] });
      form(g, [[-0.62, 0.1, 1], [-0.3, -0.16], [-0.24, -0.6], [-0.26, -1.3], [-0.6, -2.0], [-1.55, -2.9, 1], [-1.3, -3.05, 1], [-0.42, -2.35], [-0.12, -3.1, 1], [0.12, -3.1, 1], [0.2, -2.3], [1.15, -3.0, 1], [1.4, -2.85, 1], [0.5, -1.95], [0.26, -1.3], [0.28, -0.6], [0.36, -0.14], [0.68, 0.12, 1], [0.3, 0.07], [0.12, 0.2, 1], [-0.08, 0.08], [-0.34, 0.2, 1], [-0.36, 0.09]], bark, { off: [-0.14, 0] });
      for (const [x, y, s] of [[-0.08, -0.6, 1], [0.05, -1.2, -1]]) line(g, [[x, y], [x + 0.03 * s, y - 0.18], [x - 0.02, y - 0.36]], FINE, INK, true);
      const L = [[1.95, -3.55, 0.95, 0.55, dk, 9], [-1.95, -3.5, 1.0, 0.55, dk, 4], [0.95, -3.95, 1.2, 0.7, dk, 8], [-0.75, -4.0, 1.35, 0.75, lf, 3], [0.35, -4.45, 1.25, 0.6, lf, 12], [-1.75, -3.85, 0.85, 0.48, lf, 6]];
      for (const [x, y, rx, ry, c, s] of L) { form(g, cloud(x, y, rx, ry, 9, s), c, { off: [-0.09, -0.16] }); leafTicks(g, x + 0.1, y + 0.05, rx, ry, 6, s + 3, mix(c, INK, 0.45)); }
      for (const [x, y] of [[-1.1, -4.35], [0.15, -4.75], [-2.1, -4.05]]) { poly(g, cloud(x, y, o.snow ? 0.75 : 0.38, o.snow ? 0.24 : 0.15, 6, 9), o.snow ? '#F4F8FB' : t[0], 0, true); }
    },
    shadow: () => [{ blob: [1.6, -0.9, 2.5, 1.05] }, { blob: [0.2, 0, 0.5, 0.22] }]
  };
  D.palm = {
    box: [-2.6, -5.6, 2.6, 0.6],
    draw(g) {
      const top = [0.55, -4.1], tr = [[-0.24, 0.05], [-0.16, -0.7], [-0.12, -1.7], [0.05, -2.8], [0.42, -4.1, 1], [0.66, -4.1, 1], [0.34, -2.8], [0.16, -1.7], [0.13, -0.7], [0.26, 0.06], [0, 0.0]];
      const frond = (a, len, droop, c, back) => { // one curved leaf: a smooth upper edge, a few broad fingers hanging below
        const dx = Math.cos(a) * len, dy = Math.sin(a) * len, at = t => [top[0] + dx * t, top[1] + dy * t + droop * t * t], N = 6, up = [], lo = [], sp = [];
        for (let i = 0; i <= 8; i++) { const t = i / 8, p = at(t), w = 0.2 * Math.sin(Math.PI * Math.min(1, 0.1 + 0.9 * t)); sp.push(p); up.push([p[0], p[1] - w]); }
        for (let i = N; i > 0; i--) { const t1 = i / N, t0 = (i - 0.55) / N, p = at(Math.min(1, t1 + 0.03)), q = at(t0), w = 0.42 * Math.sin(Math.PI * (0.16 + 0.74 * t1)); lo.push([p[0] + Math.sign(dx) * 0.05, p[1] + w, 1], [q[0], q[1] + w * 0.42, 1]); }
        const t = tones(c), sun = dx < 0;
        poly(g, up.map((p, i) => i === 8 ? [p[0], p[1], 1] : p).concat(lo), back ? t[2] : sun ? t[1] : mix(t[1], t[2], 0.6), IN, true);
        trace(g, up.concat(sp.slice().reverse())); g.fillStyle = back ? t[1] : sun ? t[0] : t[1]; g.fill(); line(g, up, IN, INK, true); line(g, sp, FINE, INK, true);
      };
      for (const [a, l, d] of [[-0.35, 1.7, 0.9], [-2.75, 1.7, 0.9], [-1.95, 1.5, 0.25]]) frond(a, l, d, mix(C.forest, C.leaf, 0.35), true);
      form(g, tr, mix(C.timber, INK, 0.12), { off: [-0.09, 0] });
      for (let i = 1; i < 9; i++) { const t = i / 9.3, y = -4.1 * t, x = 0.55 * t * t; line(g, [[x - 0.12, y - 0.02], [x, y + 0.04], [x + 0.11, y - 0.02]], FINE, INK, true); }
      for (const [a, l, d] of [[-1.1, 1.6, 0.45], [0.25, 1.75, 0.8], [2.85, 1.85, 0.75], [0.95, 1.25, 0.55], [2.2, 1.35, 0.5], [-2.4, 1.6, 0.35]]) frond(a, l, d, C.leaf);
      for (const [x, y] of [[-0.14, 0.14], [0.14, 0.17], [0, 0.27]]) form(g, oval(top[0] + x, top[1] + y, 0.13, 0.14), C.mango, { off: [-0.04, -0.04] });
    },
    shadow: () => [{ blob: [2.6, 0.35, 1.0, 0.42] }, { blob: [0.2, 0.02, 0.4, 0.16] }]
  };
  D.bush = { box: [-1, -1, 1, 0.4], draw(g, e, o = {}) { form(g, cloud(0, -0.28, 0.6, 0.36, 8, o.seed || 3, 0.3), C.leaf, { off: [-0.07, -0.1] }); if (o.flower) { const r = rnd(o.seed || 3); for (let i = 0; i < 6; i++) { const x = (r() - 0.5) * 0.9, y = -0.3 - (r() - 0.4) * 0.35; poly(g, oval(x, y, 0.075, 0.07), o.flower, FINE, true); } } }, shadow: () => [{ blob: [0.12, 0.02, 0.62, 0.24] }] };

  // ---------- street ----------
  D.lamp = {
    box: [-1, -3.9, 1.2, 0.4],
    draw(g, e) {
      cyl(g, 0, 0, 0, 0.3, 0.12, C.forest); limb(g, [[0, -0.3], [0, -3.0]], 0.09, C.forest);
      limb(g, [[0, -2.8], [0.02, -3.2], [0.22, -3.42], [0.48, -3.3]], 0.06, C.forest); poly(g, oval(0, -2.78, 0.09, 0.06), C.yellow, FINE, true);
      form(g, [[0.24, -3.18, 1], [0.34, -3.36], [0.5, -3.42], [0.66, -3.36], [0.76, -3.18, 1]], C.forest); const l = [[0.3, -3.17, 1], [0.7, -3.17, 1], [0.62, -2.88], [0.5, -2.82], [0.38, -2.88]];
      form(g, l, C.ivory, { off: [-0.08, 0] }); trace(e, l, true); e.fillStyle = '#FFF0B8'; e.fill();
    },
    shadow: () => [{ blob: [0.1, 0.02, 0.24, 0.11] }], lights: [[0.5, 0, 2.9, 3.4]]
  };
  function soften(p) { // round the corners of a side profile; a segment marked [.., .., 1] (glass) stays one flat pane
    const o = [p[0]]; for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1], b = p[i], c = p[i + 1], L = q => Math.min(0.4, 0.12 / Math.hypot(q[0] - b[0], q[1] - b[1])), l1 = L(a), l2 = L(c), A = [b[0] + (a[0] - b[0]) * l1, b[1] + (a[1] - b[1]) * l1], Z = [b[0] + (c[0] - b[0]) * l2, b[1] + (c[1] - b[1]) * l2]; o.push(A, [(A[0] + Z[0] + 2 * b[0]) / 4, (A[1] + Z[1] + 2 * b[1]) / 4], [Z[0], Z[1], b[2]]); } o.push(p[p.length - 1]); return o;
  }
  D.car = {
    box: [-2.2, -2, 3.2, 2],
    draw(g, e, o = {}) {
      const G = frame(g, e, o.facing), c = o.col || C.tomato, w = 1.3;
      const ext = (pf, y0, y1, col, glass) => {
        pf = soften(pf); if (glass) glass = pf.map(p => p[2]); const s = pf.length; // top and nose surfaces, from the back forwards
        for (let i = 0; i < s - 1; i++) { const [a, z] = pf[i], [b, y] = pf[i + 1], nx = z - y, nz = b - a; if (nx + nz <= 0) continue; const k = nx > nz * 1.2; const tt = col; const f = k ? G.shade('side', tt) : nx > nz * 0.3 ? tones(tt)[1] : tones(tt)[0]; poly(g, [G.p(a, y0, z), G.p(b, y0, y), G.p(b, y1, y), G.p(a, y1, z)], f, 0); stroke(g, 0.012, f); line(g, [G.p(a, y0, z), G.p(b, y0, y)], IN); if (i > 0 && i % 5 === 0 && !glass) 0; if (glass && glass[i]) poly(g, [G.p(a, y0 + 0.08, z), G.p(b, y0 + 0.08, y), G.p(b, y1 - 0.08, y), G.p(a, y1 - 0.08, z)], C.sky, IN); }
        poly(g, pf.map(p => G.p(p[0], y1, p[1])), G.shade('front', col), IN);
      };
      const wheel = (x, y, back) => { const W = G.wall('front', x - 0.3, x + 0.3, y, 0), at = (r, v = 0.29) => Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 6.2832; return W.pt(0.3 + Math.cos(a) * r, v + Math.sin(a) * r); }); poly(g, at(0.29), '#4A4048', IN, true); if (!back) { poly(g, at(0.15), C.ivory, FINE, true); poly(g, at(0.05), '#4A4048', 0, true); } };
      wheel(2.15, 0.1, true);
      ext([[0, 0.25], [0, 0.72], [0.1, 0.86], [0.6, 0.92], [1.95, 0.92], [2.5, 0.8], [2.66, 0.66], [2.7, 0.27]], 0, w, c);
      ext([[0.18, 0.9], [0.32, 1.35], [0.52, 1.5], [1.45, 1.5, 1], [2.02, 0.9]], 0.1, w - 0.1, c, true);
      const S = G.wall('front', 0, 2.7, w - 0.1, 0), A = u => G.L ? u : 2.7 - u, sg = p => p.map(q => S.pt(A(q[0]), q[1]));
      for (const q of [[[0.38, 0.95], [0.5, 1.36], [0.92, 1.38], [0.92, 0.95]], [[1.02, 0.95], [1.02, 1.38], [1.42, 1.37], [1.78, 0.95]]]) { poly(g, sg(q), G.L ? C.sky : mix(C.sky, '#54366B', 0.25), FINE); }
      { const a = G.p(1.55, 0.3, 1.37), b = G.p(1.72, 0.3, 1.2), a2 = G.p(1.55, 0.55, 1.37), b2 = G.p(1.86, 0.4, 1.05); trace(g, [a, b, b2, a2]); g.fillStyle = 'rgba(255,255,255,.6)'; g.fill(); const h = G.p(1.86, w + 0.05, 0.98); form(g, oval(h[0], h[1], 0.09, 0.08), c, { off: [-0.03, -0.03] }); } const N = G.wall('front', 0, 2.7, w, 0), n = p => p.map(q => N.pt(A(q[0]), q[1])); line(g, n([[0.97, 0.88], [0.97, 0.4]]), FINE); line(g, n([[1.85, 0.88], [1.8, 0.6]]), FINE); line(g, n([[1.08, 0.74], [1.22, 0.74]]), IN);
      wheel(0.55, w + 0.01); wheel(2.15, w + 0.01);
      const E = G.wall('side', 0, w, 2.69, 0); for (const u of [0.1, w - 0.36]) { E.rect(u, 0.5, 0.26, 0.17, C.ivory, FINE); E.light(E.quad(u, 0.5, 0.26, 0.17), '#FFF0B8'); } E.rect(0.42, 0.42, 0.46, 0.13, C.navy, FINE); E.rect(0, 0.25, w, 0.12, C.steel, FINE); E.rect(0.44, 0.27, 0.42, 0.1, C.ivory, FINE);
    },
    shadow: o => { const s = o.facing === 'R' ? (x, y, z) => [y, x, z] : (x, y, z) => [x, y, z]; return [[s(0, 0, 0), s(2.7, 0, 0), s(2.7, 1.3, 0), s(0, 1.3, 0), s(2.5, 0.1, 1), s(0.5, 0.1, 1.4), s(1.5, 0.1, 1.4)]]; }
  };
  D.bike = {
    box: [-1.6, -1.9, 2.2, 1.2],
    draw(g, e, o = {}) {
      const G = frame(g, e, o.facing), c = o.col || C.teal, S = y => p => p.map(q => { const s = G.p(q[0], y, q[1]); return q[2] ? [s[0], s[1], 1] : s; }), A = S(0.1), B = S(0);
      const ring = (x, r, f) => f(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 6.2832; return [x + Math.cos(a) * r, 0.27 + Math.sin(a) * r]; }));
      for (const x of [0.3, 1.45]) { poly(g, ring(x, 0.27, B), '#4A4048', IN, true); poly(g, ring(x, 0.27, A), '#4A4048', IN, true); poly(g, ring(x, 0.15, A), C.steel, FINE, true); }
      limb(g, A([[1.45, 0.28], [1.25, 0.95]]), 0.07, C.steel);
      const bod = [[0.05, 0.62], [0.2, 0.78], [0.75, 0.74], [0.95, 0.5], [1.12, 0.98], [1.32, 0.95], [1.2, 0.5], [1.0, 0.3], [0.55, 0.3], [0.4, 0.5]];
      poly(g, B(bod), tones(c)[2], IN, true); form(g, A(bod), c, { off: [-0.04, -0.07] }); form(g, A([[0.08, 0.74], [0.15, 0.88], [0.5, 0.88], [0.85, 0.84], [0.82, 0.74], [0.45, 0.74]]), C.navy, { off: [-0.02, -0.04] });
      limb(g, [G.p(1.18, -0.18, 1.08), G.p(1.2, 0.1, 1.05), G.p(1.18, 0.36, 1.08)], 0.06, C.navy); const h = G.p(1.33, 0.1, 0.9); form(g, oval(h[0], h[1], 0.1, 0.1), C.ivory, { off: [-0.03, -0.03] }); trace(e, oval(h[0], h[1], 0.09, 0.09), true); e.fillStyle = '#FFF0B8'; e.fill();
      form(g, A([[1.28, 0.52, 1], [1.72, 0.48, 1], [1.68, 0.58], [1.45, 0.62]]), c);
    },
    shadow: o => { const s = o.facing === 'R' ? (x, y, z) => [y, x, z] : (x, y, z) => [x, y, z]; return [[s(0, 0.2, 0), s(1.7, 0.2, 0), s(1.7, -0.1, 0), s(1.3, 0, 0.9), s(0.1, 0, 0.7)]]; }
  };

  // ---------- people ----------
  // Local units: 1 unit tall = 0.015 tiles, so an adult is 100. y is up. Parts use the game's mask names, so a figure can be
  // drawn straight in one resident's colours, or in the exact mask colours (look = 'mask').
  const K = 0.015;
  const BODY = {
    adult: { hip: 27, sh: 52, hy: 71, r: 20, bw: 12.5, hw: 11, leg: 10, arm: 7.5 },
    child: { hip: 16, sh: 33, hy: 50, r: 18.5, bw: 9.5, hw: 8.5, leg: 8, arm: 6.2 },
    elder: { hip: 24, sh: 47, hy: 65, r: 19.5, bw: 12.5, hw: 12, leg: 9.5, arm: 7.2 }
  };
  function person(g, o) {
    const m = o.mask, part = (k, d) => m ? MASK[k] : tones(o[k] || d);
    const col = { skin: part('skin', C.skin), hair: part('hair', '#5A3D33'), top: part('top', C.teal), bottom: part('bottom', C.navy), shoes: part('shoes', INK), head: part('head', C.rose) };
    const B = Object.assign({}, BODY[o.age || 'adult'], o.body), back = o.view === 'back', fx = o.flip ? -1 : 1, lw = 1.9, wk = o.walk === undefined ? null : Math.sin(o.walk * 6.2832);
    g.save(); g.scale(K, K);
    const M = p => p.map(q => [q[0] * fx, -q[1], q[2]]), F = (p, c, x = {}) => form(g, M(p), c, Object.assign({ w: lw, off: [-2.6, -1.4] }, x));
    const Ln = (p, w = 1.7, c = INK) => line(g, M(p), w, c, true), Li = (p, w, c) => limb(g, M(p), w, c, lw), dot = (x, y, rx, ry, c) => { trace(g, M(oval(x, y, rx, ry)), true); g.fillStyle = c; g.fill(); };
    const kit = { g, F, Ln, Li, dot, col, B, lw, M, back };
    if (o.age === 'baby') { baby(kit, o); g.restore(); return; }
    const hat0 = o.hat === 'tudung', lean = o.lean || 0, s = wk === null ? 0 : wk, wc = wk === null ? 0 : Math.cos(o.walk * 6.2832), bob = wk === null ? 0 : Math.abs(wc) * 1.6, long = o.bottomKind === 'skirt' || o.bottomKind === 'sarong';
    const foot = (sx, k) => { const lift = wk === null ? 0 : Math.max(0, sx * wc * (back ? -1 : 1)) * 6; return [sx * 5.5 + k * (back ? -6 : -7) + (wk === null ? sx * 0.8 : 0), 3 + lift + k * (back ? 2.5 : -2.5) + sx * -1]; };
    const leg = (sx, k) => {
      const f = foot(sx, k), up = f[1] > 5.5 ? 3 : 0, h = [sx * 5 + lean * 0.3, B.hip + bob]; const sho = (x, y) => F([[x + 5.6, y - 3], [x + 6, y + 2], [x + 0.5, y + 5], [x - 5, y + 3], [x - 9, y + 0.2], [x - 7.6, y - 3.3]], col.shoes, { off: [-1.2, -1.6] });
      if (o.bottomKind === 'shorts') { Li([h, [(h[0] + f[0]) / 2 - 1, (h[1] + f[1]) / 2], [f[0], f[1] + 2]], B.leg * 0.72, col.skin); sho(f[0], f[1]); Li([h, [h[0] + (f[0] - h[0]) * 0.35, h[1] + (f[1] - h[1]) * 0.42]], B.leg * 1.12, col.bottom); }
      else { sho(f[0], f[1]); Li([h, [(h[0] + f[0]) / 2 - (back ? -up : up) - (k > 0 ? 2 : 0), (h[1] + f[1]) / 2 + up * 0.5], [f[0], f[1] + 3.5]], B.leg, col.bottom); }
    };
    const arm = (side, a) => { // a = [elbow dx, elbow dy, hand dx, hand dy] from the shoulder
      const p0 = [side * (B.bw - 1.5) + lean, B.sh - 4], e1 = [p0[0] + a[0], p0[1] + a[1]], h = [p0[0] + a[2], p0[1] + a[3]], sl = o.sleeve === undefined ? 0.5 : o.sleeve;
      Li([p0, e1, h], B.arm * 0.82, col.skin); { const dx = h[0] - e1[0], dy = h[1] - e1[1], l = Math.hypot(dx, dy) || 1, u = [dx / l, dy / l], v = [u[1], -u[0]], z = B.arm * 0.56, at = (a, b, c) => [h[0] + u[0] * a * z + v[0] * b * z * -side, h[1] + u[1] * a * z + v[1] * b * z * -side, c];
        F([at(-0.8, -0.75), at(0.5, -0.95), at(1.35, -0.35), at(1.3, 0.35), at(0.75, 0.75), at(0.95, 1.35), at(0.45, 1.6), at(-0.2, 1.0), at(-0.8, 0.75)], col.skin, { off: [-1, -1] }); }
      if (o.hold && o.hold.side === side) o.hold.draw(kit, h);
      const q = sl < 1 ? [p0, [p0[0] + a[0] * sl * 1.4, p0[1] + a[1] * sl * 1.4]] : [p0, e1, [e1[0] + (h[0] - e1[0]) * 0.72, e1[1] + (h[1] - e1[1]) * 0.72]];
      Li(q, B.arm * 1.12, col.top);
    };
    const sw = s * 7, L = B.sh - B.hip, arms = o.arms || [[-3, -L * 0.42, -2 + sw, -L * 0.86], [3, -L * 0.42, 2 - sw, -L * 0.86]], far = back ? 1 : -1;
    if (wk !== null && !o.arms) { arms[0] = [-3 + sw * 0.4, -L * 0.42, -3 + sw, -L * 0.8]; arms[1] = [3 - sw * 0.4, -L * 0.42, 3 - sw, -L * 0.8]; }
    const A = side => arms[side < 0 ? 0 : 1];
    if (o.hair3 !== 'none') hairBack(kit, o, lean);
    const sitLeg = sx => { const h0 = [sx * 5, B.hip + 2], kn = [sx * 5.5 - 10, B.hip - 4 + sx * -1.5], ft = [sx * 5.5 - 11, 4 + sx * -1.5]; F([[ft[0] + 5.6, ft[1] - 3], [ft[0] + 6, ft[1] + 2], [ft[0] + 0.5, ft[1] + 5], [ft[0] - 5, ft[1] + 3], [ft[0] - 9, ft[1] + 0.2], [ft[0] - 7.6, ft[1] - 3.3]], col.shoes, { off: [-1.2, -1.6] }); Li([kn, [ft[0], ft[1] + 5]], B.leg * 0.95, o.bottomKind === 'shorts' ? col.skin : col.bottom); Li([h0, kn], B.leg * 1.08, col.bottom); };
    if (!(o.armFront && o.armFront.includes(far))) arm(far, A(far));
    if (!o.sit) { leg(far, back ? -s : s); leg(-far, back ? s : -s); }
    g.translate(0, -bob);
    // body
    const w = B.bw, h = B.hw, bl = B.belly || 0;
    if (o.bottomKind === 'skirt') F([[-h - 1, B.hip + 4], [-h - 4 + s * 2, 7, 1], [0, 4.5], [h + 4 + s * 2, 7, 1], [h + 1, B.hip + 4], [0, B.hip + 8]], col.bottom);
    if (o.bottomKind === 'sarong') { F([[-h, B.hip + 4], [-h - 1.5, 7, 1], [0, 5], [h + 1.5, 7, 1], [h, B.hip + 4], [0, B.hip + 7]], col.bottom); for (const x of [-6, 1, 8]) Ln([[x, B.hip], [x * 1.08, 7]], 1.1, col.bottom[0]); for (const y of [12, 18]) Ln([[-h, y], [0, y - 1.6], [h, y]], 1.1, col.bottom[0]); }
    const hem = o.topKind === 'kurung' ? 13 : o.topKind === 'melayu' ? B.hip - 5 : B.hip - 1, fl = o.topKind === 'kurung' ? 4.5 : 1;
    F([[-5 + lean, B.sh + 3], [-w + lean, B.sh - 2], [-w - 0.6 - bl + lean * 0.5, B.sh - L * 0.55], [-h - fl, hem, 1], [0, hem - 2], [h + fl, hem, 1], [w + 0.6 + bl + lean * 0.5, B.sh - L * 0.55], [w + lean, B.sh - 2], [5 + lean, B.sh + 3]], col.top, { off: [-4, -1] });
    if (!back && !hat0) Ln([[-4.5 + lean, B.sh + 1], [-1.5 + lean, B.sh - 3], [2.5 + lean, B.sh + 1]], 1.4);
    if (o.bump && !back) { F(oval(-w * 0.32, B.sh - L * 0.86, w * 0.92, L * 0.42), col.top, { off: [-3, -2.2] }); F(oval(-w * 0.1, B.sh - L * 0.5, w * 0.6, L * 0.2), col.top[1], { w: 0, off: [0, 0] }); }
    if (o.wear) wear(kit, o.wear, { L, hem, lean });
    if (o.trim) o.trim(kit);
    if (o.sit) { sitLeg(-1); sitLeg(1); }
    arm(-far, A(-far)); if (o.armFront && o.armFront.includes(far)) arm(far, A(far));
    // head
    g.save(); g.translate((lean * 1.3 + (o.hx || 0)) * fx, -B.hy); g.rotate((o.tilt || 0) * fx); if (o.neck && !back && !hat0 && looks()) looks().neck(o.neck, pen(kit, B.r), (B.sh + 1 - B.hy) / B.r, o.neckC || C.tomato); g.scale(...HEAD); head(kit, o); g.restore();
    g.restore();
  }
  function hairBack(k, o, lean) {
    const { g, F, B, col, back } = k, r = B.r; if (back) return; g.save(); g.translate((lean * 1.3) * (o.flip ? -1 : 1), -B.hy); g.rotate((o.tilt || 0) * (o.flip ? -1 : 1)); g.scale(...HEAD); if (o.hat === 'tudung') { g.restore(); return; } if (looks() && !(o.hat && !looks().LIGHT.has(o.hat) && o.hairKind === 'afro')) looks().behind(o.hairKind, pen(k, r));
    if (o.hairKind === 'bunches') for (const s of [-1, 1]) F([[s * r * 0.8, r * 0.62], [s * r * 1.25, r * 0.98], [s * r * 1.62, r * 0.6], [s * r * 1.55, -r * 0.05], [s * r * 1.3, -r * 0.35], [s * r * 1.05, r * 0.1]], col.hair);
    if (o.hairKind === 'ponytail') F([[r * 0.7, r * 0.8], [r * 1.35, r * 0.85], [r * 1.7, r * 0.2], [r * 1.55, -r * 0.7], [r * 1.3, -r * 1.05], [r * 1.2, -r * 0.4], [r * 0.95, r * 0.2]], col.hair);
    if (o.hairKind === 'bun') F(oval(r * 0.45, r * 1.38, r * 0.42, r * 0.38), col.hair);
    if (o.hairKind === 'braids') for (const s of [-1, 1]) for (let i = 3; i >= 0; i--) F(oval(s * r * (1.02 + i * 0.03), -r * (0.35 + i * 0.36), r * 0.23, r * 0.25), i === 3 ? o.ribbon || C.tomato : col.hair);
    if (o.hairKind === 'long' || o.hairKind === 'wavy') F([[-r * 1.05, r * 0.4], [-r * 1.15, -r * 0.6], [-r * 0.9, -r * 1.5], [0, -r * 1.65], [r * 0.95, -r * 1.5], [r * 1.2, -r * 0.6], [r * 1.05, r * 0.4]], col.hair);
    g.restore();
  }
  function face(k, o, r) {
    const { Ln, dot, col } = k, big = o.small ? 1.35 : 1, ey = -r * (0.1 + (o.eyeLow || 0)), gap = o.eyeGap || 0, e1 = -r * (0.6 + gap), e2 = r * (0.14 + gap), ez = o.eyeSize || 1;
    if (!o.mask) for (const x of [-0.74, 0.34]) dot(r * x, -r * 0.42, r * 0.16, r * 0.11, mix(col.skin[1], '#F0605A', 0.42));
    if (o.eyes === 'happy') for (const x of [e1, e2]) Ln([[x - r * 0.12, ey - r * 0.03], [x, ey + r * 0.1], [x + r * 0.12, ey - r * 0.03]], 1.9 * big);
    else for (const [x, w] of [[e1, 0.105], [e2, 0.12]]) { dot(x, ey, r * w * big * ez, r * 0.165 * big * ez, INK); if (!o.small) dot(x - r * 0.03, ey + r * 0.06, r * 0.045, r * 0.052, '#FFFFFF'); }
    if (o.lashes) for (const [x, d] of [[e1, -1], [e2, 1]]) { const y = o.eyes === 'happy' ? ey - r * 0.02 : ey + r * 0.07; Ln([[x + d * r * 0.11, y], [x + d * r * 0.22, y + r * 0.08]], 1.6); }
    if (o.freckles) for (const p of [[-0.82, -0.3], [-0.7, -0.34], [0.3, -0.32], [0.44, -0.3]]) dot(p[0] * r, p[1] * r, r * 0.028, r * 0.028, col.skin[2]);
    if (o.eyes === 'calm') for (const x of [e1, e2]) { dot(x, ey + r * 0.15, r * 0.17, r * 0.09, col.skin[1]); Ln([[x - r * 0.15, ey + r * 0.05], [x, ey + r * 0.09], [x + r * 0.15, ey + r * 0.05]], 1.6); }
    if (o.wrinkles) { for (const p of [[[-0.86, -0.22], [-0.92, -0.32]], [[0.42, -0.2], [0.5, -0.3]], [[-0.44, 0.44], [-0.2, 0.47], [0.02, 0.44]]]) Ln(p.map(a => [a[0] * r, a[1] * r]), 1.1, col.skin[2]); }
    const br = o.brow || INK, bw = o.browBold ? 2.3 : 1.25, bt = o.mood === 'sad' ? 0.07 : 0; for (const x of [e1, e2]) { const q = (x === e1 ? -1 : 1) * bt * r; Ln([[x - r * 0.1, r * 0.235 + q], [x, r * 0.265], [x + r * 0.1, r * 0.235 - q]], bw, br); }
    if (o.nose === 'round') { dot(-r * 0.3, -r * 0.3, r * 0.115, r * 0.085, col.skin[2]); dot(-r * 0.32, -r * 0.28, r * 0.075, r * 0.05, col.skin[0]); } else if (o.nose === 'long') Ln([[-r * 0.25, -r * 0.06], [-r * 0.41, -r * 0.31], [-r * 0.26, -r * 0.36]], 1.5, col.skin[2]); else Ln([[-r * 0.3, -r * 0.24], [-r * 0.37, -r * 0.31], [-r * 0.28, -r * 0.34]], 1.4, col.skin[2]);
    if (o.beard) beard(k, o, r);
    if (o.mood === 'sad') Ln([[-r * 0.38, -r * 0.62], [-r * 0.24, -r * 0.54], [-r * 0.08, -r * 0.62]], 1.8);
    else if (o.mood === 'calm') Ln([[-r * 0.38, -r * 0.55], [-r * 0.22, -r * 0.575], [-r * 0.06, -r * 0.54]], 1.8);
    else if (o.mood === 'surprised') k.F(oval(-r * 0.23, -r * 0.58, r * 0.1, r * 0.12), '#B4403C', { w: 1.3, off: [0, 0] });
    else if (o.mouth === 'open') { k.F([[-r * 0.44, -r * 0.48, 1], [-r * 0.24, -r * 0.52], [-r * 0.02, -r * 0.47, 1], [-r * 0.1, -r * 0.68], [-r * 0.26, -r * 0.74], [-r * 0.4, -r * 0.64]], '#B4403C', { w: 1.4, off: [0, 0] }); }
    else { Ln([[-r * 0.46, -r * 0.47], [-r * 0.36, -r * 0.57], [-r * 0.23, -r * 0.61], [-r * 0.1, -r * 0.57], [0, -r * 0.46]], 1.9); }
  }
  function beard(k, o, r) { const q = p => p.map(a => [a[0] * r, a[1] * r, a[2]]), c = o.beardCol || k.col.hair; if (o.beard === 'goatee') k.F(q([[-0.4, -0.72], [-0.22, -0.68], [-0.04, -0.72], [-0.1, -1.0], [-0.24, -1.08], [-0.36, -0.98]]), c, { w: 1.3 });
    else { k.F(q([[-0.98, -0.12, 1], [-0.72, -0.32], [-0.24, -0.36], [0.4, -0.32], [0.86, 0.02, 1], [0.88, -0.38], [0.58, -0.8], ...(o.beard === 'long' ? [[0.3, -1.3], [-0.14, -1.62], [-0.52, -1.26]] : [[0.16, -1.08], [-0.17, -1.17], [-0.54, -0.98]]), [-0.86, -0.6], [-0.96, -0.3]]), c, { w: 1.4 }); k.F(q([[-0.48, -0.5], [-0.24, -0.46], [0, -0.5], [-0.08, -0.68], [-0.24, -0.72], [-0.4, -0.66]]), k.col.skin, { w: 0, off: [0, 0] }); } }
  // Clothes details drawn over the plain top: worked out from the body's own size, so they fit every build.
  function wear(k, w, d) { const { g, F, Ln, dot, B, back, M } = k, y = f => B.sh + 2 - (B.sh - d.hem) * f, X = (B.bw + B.hw) / 2, m = d.lean * 0.6 - (back ? 0 : 1.5), wash = (p, c) => { trace(g, M(p)); g.fillStyle = c; g.fill(); };
    const band = (f, c, h = 3.4) => { const a = X - 0.6; wash([[m * 0 - a, y(f)], [0, y(f) - 1.4], [a, y(f)], [a, y(f) - h], [0, y(f) - h - 1.4], [-a, y(f) - h]], c); };
    if (w === 'tie' && !back) { F([[m - 4.5, y(0.02), 1], [m, y(0.2), 1], [m + 4.5, y(0.02), 1]], C.ivory, { w: 1.3 }); F([[m - 1.4, y(0.15), 1], [m + 1.4, y(0.15), 1], [m + 2.2, y(0.68), 1], [m, y(0.8), 1], [m - 2.2, y(0.68), 1]], C.tomato, { w: 1.3 }); }
    if (w === 'vest') { band(0.42, C.ivory); if (!back) Ln([[m, y(0.1)], [m, y(1)]], 1.4); wash([[-X * 0.62, y(0.03)], [-X * 0.36, y(0.03)], [-X * 0.36, y(0.42)], [-X * 0.62, y(0.42)]], C.ivory); wash([[X * 0.4, y(0.03)], [X * 0.66, y(0.03)], [X * 0.66, y(0.42)], [X * 0.4, y(0.42)]], C.ivory); }
    if (w === 'coat' && !back) { F([[m - 5, y(0), 1], [m, y(0.42), 1], [m + 5, y(0), 1]], C.teal, { w: 1.3 }); Ln([[m, y(0.42)], [m, y(1)]], 1.4); Ln([[X * 0.3, y(0.62)], [X * 0.75, y(0.6)]], 1.3); }
    if (w === 'apron' && !back) F([[m - 6, y(0.16), 1], [m + 6, y(0.16), 1], [m + 8, y(0.5)], [m + 9.5, y(1.3), 1], [m - 9.5, y(1.3), 1], [m - 8, y(0.5)]], C.forest, { w: 1.5 });
    if (w === 'sash') wash([[-X * 0.95, y(0.02)], [-X * 0.35, y(0)], [X * 0.98, y(0.86)], [X * 0.7, y(1.02)]], C.yellow);
    // Batch B: the rest of the 24 outfits.
    if (w === 'bib') { if (!back) F([[m - 6.5, y(0.24), 1], [m + 6.5, y(0.24), 1], [X * 0.92, y(1), 1], [-X * 0.92, y(1), 1]], k.col.bottom, { w: 1.4 }); for (const s of [-1, 1]) Ln([[(back ? 0 : m) + s * 5.5, y(0.26)], [s * B.bw * 0.55, y(0)]], 2.6, k.col.bottom[1]); if (!back) for (const s of [-1, 1]) dot(m + s * 5, y(0.32), 1.1, 1.1, C.yellow); }
    if (w === 'knots') { if (!back) { Ln([[m, y(0.02)], [m + 4, y(0.2)], [X * 0.8, y(0.3)]], 1.5, C.yellow[1] || C.yellow); for (const f of [0.35, 0.55, 0.75]) { Ln([[m - 3, y(f)], [m + 3, y(f)]], 1.6, C.yellow); } } band(0.97, C.yellow, 1.8); }
    if (w === 'beads') { band(0.9, C.yellow, 3); for (let i = -2; i <= 2; i++) dot(i * X * 0.36, y(0.97), 1.4, 1.6, C.tomato); if (!back) for (const [x, f] of [[-7, 0.1], [-4, 0.22], [0, 0.28], [4, 0.22], [7, 0.1]]) dot(m + x, y(f), 1.7, 1.7, x % 2 ? C.tomato : C.yellow); }
    if (w === 'placket' && !back) { Ln([[m, y(0.05)], [m, y(0.5)]], 1.6, C.yellow); for (const f of [0.18, 0.32, 0.46]) dot(m, y(f), 1.1, 1.1, C.mango); }
    if (w === 'number') { band(0.55, C.ivory, 4.2); if (!back) for (const x of [-4, -1, 2]) Ln([[m + x, y(0.57)], [m + x, y(0.7)]], 1.2); }
    if (w === 'belt') { band(0.93, INK, 2.6); if (!back) { dot(m, y(1), 1.8, 1.4, C.yellow); dot(X * 0.42, y(0.32), 2.2, 2.4, C.yellow); Ln([[-X * 0.7, y(0.3)], [-X * 0.3, y(0.3)]], 1.5, C.ivory); } }
    if (w === 'stripe') { band(0.42, C.yellow, 3); band(0.8, C.yellow, 2.4); if (!back) Ln([[m, y(0.05)], [m, y(1)]], 1.2); }
    if (w === 'hood' && !back) Ln([[m - 6, y(0.02)], [m, y(0.5)], [m + 6, y(0.02)]], 2.4, C.yellow);
    if (w === 'posy') { if (!back) { dot(-X * 0.45, y(0.3), 2.6, 2.6, C.rose); dot(-X * 0.45, y(0.3), 1, 1, C.yellow); } band(0.8, C.rose, 1.6); }
    if (w === 'collar' && !back) { F([[m - 5, y(0), 1], [m, y(0.2), 1], [m + 5, y(0), 1]], C.ivory, { w: 1.3 }); Ln([[m, y(0.2)], [m, y(1)]], 1.1); for (const f of [0.4, 0.65]) dot(m + 1.6, y(f), 0.8, 0.8, C.ivory); }
    if (w === 'pack') { for (const s of [-1, 1]) Ln([[s * B.bw * 0.62, y(0)], [s * B.bw * 0.6, y(0.7)]], 2.8, C.tomato); if (back) { F([[-X * 0.8, y(0.05)], [X * 0.8, y(0.05)], [X * 0.86, y(1)], [-X * 0.86, y(1)]], C.tomato, { w: 1.6 }); Ln([[-X * 0.6, y(0.6)], [X * 0.6, y(0.6)]], 1.3); } }
    if (w === 'badge' && !back) { dot(X * 0.42, y(0.32), 2, 2.2, C.yellow); Ln([[m, y(0.1)], [m, y(0.95)]], 1.2); }
  }
  const FACES = { // the lower face by shape: cheek, jaw and a real chin (owner, Dec 2026: the ball looked too round)
    oval: [[-0.97, -0.16], [-0.87, -0.52], [-0.52, -0.9], [-0.17, -1.05], [0.2, -0.96], [0.62, -0.66], [0.89, -0.24]],
    round: [[-0.98, -0.2], [-0.9, -0.58], [-0.55, -0.88], [-0.14, -0.98], [0.3, -0.91], [0.74, -0.64], [0.95, -0.24]],
    square: [[-0.96, -0.2], [-0.92, -0.62], [-0.62, -0.96], [-0.18, -1.05], [0.28, -1.0], [0.77, -0.72], [0.94, -0.26]],
    heart: [[-0.98, -0.06], [-0.84, -0.42], [-0.46, -0.84], [-0.19, -1.05], [0.1, -0.9], [0.54, -0.54], [0.88, -0.12]],
    long: [[-0.94, -0.18], [-0.83, -0.6], [-0.5, -1.0], [-0.17, -1.17], [0.22, -1.07], [0.6, -0.74], [0.86, -0.26]],
  };
  // The outline of the face; a child's is a little shorter and softer. The whole head is drawn a little narrower than high (HEAD).
  const HEAD = [0.94, 1.02], skullOf = (shape, kid) => [[0, 0.98], [-0.7, 0.77], [-0.98, 0.2], ...(FACES[shape] || FACES.oval).map((p, i) => (kid ? [p[0] * 0.5 + FACES.round[i][0] * 0.5, (p[1] * 0.5 + FACES.round[i][1] * 0.5) * 0.97] : p)), [0.98, 0.16], [0.7, 0.77]];
  // The pen for the extra looks (js/render/iso-looks.js), in the head's own numbers.
  const pen = (k, r) => { const q = p => p.map(a => [a[0] * r, a[1] * r, a[2]]); return { F: (p, c, z) => k.F(q(p), c, Object.assign({ off: [-2, -1.6] }, z)), Ln: (p, w, c) => k.Ln(q(p), w, c), O: (a, b, rx, ry) => oval(a, b, rx, ry), dot: (a, b, rx, ry, c) => k.dot(a * r, b * r, rx * r, ry * r, c), wash: (p, c) => { trace(k.g, k.M(q(p)), true); k.g.fillStyle = c; k.g.fill(); }, hair: k.col.hair, skin: k.col.skin, head: k.col.head, back: k.back }; }, looks = () => (root.LES || {}).IsoLooks;
  function head(k, o) {
    const LK = looks(), hat = o.hat, { g, F, Ln, dot, col, B, back } = k, r = B.r, q = p => p.map(a => [a[0] * r, a[1] * r, a[2]]), H = hat && ['afro', 'mohawk', 'quiff', 'undercut'].includes(o.hairKind) && !(LK && LK.LIGHT.has(hat)) ? 'short' : o.hairKind || 'short', a = LK && pen(k, r);
    const skull = q(skullOf(o.face, o.age === 'child'));
    if (hat === 'tudung') {
      const out = q([[0, 1.18], [-0.72, 0.98], [-1.1, 0.38], [-1.08, -0.3], [-1.0, -0.8], [-1.12, -1.3], [-0.55, -1.75], [0.15, -1.85], [0.85, -1.62], [1.22, -1.15], [1.1, -0.65], [1.17, 0], [1.08, 0.55], [0.68, 1.02]]);
      F(out, col.head, { off: [-4, -2] });
      if (back) { Ln(q([[-0.3, -0.5], [0.05, -0.9], [0.1, -1.6]]), 1.6); Ln(q([[0.5, -0.4], [0.45, -1.0], [0.6, -1.4]]), 1.6); return; }
      F(q([[-0.14, 0.74], [-0.66, 0.52], [-0.88, 0.02], [-0.78, -0.42], [-0.48, -0.8], [-0.16, -0.95], [0.18, -0.84], [0.5, -0.46], [0.63, 0.06], [0.4, 0.56]]), col.skin, { off: [-2, 1.5] });
      face(k, o, r); Ln(q([[-0.1, -0.95], [0.3, -1.05], [0.8, -0.85]]), 1.6); Ln(q([[-0.5, -1.0], [-0.1, -1.3], [0.6, -1.35]]), 1.6); dot(-0.12 * r, -1.0 * r, r * 0.08, r * 0.08, C.yellow); return;
    }
    F(skull, col.skin, { off: [-3, -1.5] });
    if (back && a && LK.behindHead(H, a)) { if (!hat) for (const s of H === 'bald' || H === 'mohawk' ? [-1, 1] : []) F(oval(s * r * 1.02, -r * 0.14, r * 0.14, r * 0.2), col.skin, { off: [-0.6, -0.6] }); }
    else if (back) { // the back of the head is all hair
      const nape = { short: -0.55, side: -0.55, messy: -0.6, buzz: -0.38, bob: -1.0, bunches: -0.5, bun: -0.4, ponytail: -0.4, braids: -0.5 }[H], up = H === 'bun' || H === 'ponytail';
      const base = H === 'elder' ? [[-1.02, 0.1], [-0.98, -0.5], [-0.4, -0.78], [0.4, -0.78], [0.98, -0.5], [1.02, 0.1], [0.4, 0.0], [-0.4, 0.0]]
        : H === 'curly' ? cloud(0, 0.32, 1.14, 0.98, 14, 8)
        : H === 'long' || H === 'wavy' ? [[0, 1.2], [-0.78, 0.95], [-1.1, 0.3], [-1.16, -0.6], H === 'wavy' ? [-1.28, -0.95] : [-1.1, -1.1], [-0.86, -1.66], [-0.3, -1.58], [0.1, -1.76], [0.5, -1.58], [0.9, -1.64], H === 'wavy' ? [1.3, -0.95] : [1.12, -1.1], [1.16, -0.6], [1.1, 0.3], [0.78, 0.95]]
        : H === 'messy' ? [[0, 1.2], [-0.35, 1.4, 1], [-0.6, 1.08], [-1.02, 1.06, 1], [-1.04, 0.5], [-1.24, 0.3, 1], [-1.04, -0.05], [-1.0, -0.5, 1], [-0.62, -0.42], [-0.4, -0.76, 1], [-0.1, -0.48], [0.2, -0.78, 1], [0.5, -0.44], [0.92, -0.56, 1], [1.02, -0.05], [1.24, 0.26, 1], [1.04, 0.5], [1.08, 1.02, 1], [0.6, 1.08], [0.3, 1.42, 1]]
        : [[0, 1.2], [-0.78, 0.95], [-1.1, 0.3], [-1.02, nape + 0.32], [-0.62, nape, H === 'bob' ? 1 : 0], [0, nape - 0.08], [0.62, nape, H === 'bob' ? 1 : 0], [1.02, nape + 0.32], [1.1, 0.3], [0.78, 0.95]];
      if (H !== 'elder' && !hat && H !== 'bob' && H !== 'long' && H !== 'wavy') for (const s of [-1, 1]) F(oval(s * r * 1.02, -r * 0.14, r * 0.14, r * 0.2), col.skin, { off: [-0.6, -0.6] });
      F(q(base), col.hair, { off: [-2.4, -2.6] });
      if (H !== 'elder') Ln(q([[-0.62, 0.72], [-0.3, 0.94], [0.05, 0.96]]), 2.6, col.hair[0]);
      if (up) { const y = H === 'bun' ? 1.02 : 0.5; for (const p of [[[-0.86, -0.05], [-0.4, y - 0.3]], [[-0.4, -0.38], [-0.12, y - 0.4]], [[0.4, -0.38], [0.12, y - 0.4]], [[0.86, -0.05], [0.4, y - 0.3]]]) Ln(q(p), 1.2); }
      else if (H === 'braids' || H === 'bunches') Ln(q([[0, 1.12], [0.03, 0.4], [0, nape]]), 1.4, col.skin[2]);
      else if (H !== 'elder' && H !== 'curly' && H !== 'buzz') for (const x of [-0.45, 0, 0.45]) Ln(q([[x, (nape || -1.5) + 0.62], [x * 1.1, (nape || -1.5) + 0.2]]), 1.2);
      if (H === 'curly') for (const p of [[-0.5, 0.4], [0.1, 0.62], [0.5, 0.1], [-0.2, -0.1]]) Ln(q([[p[0] - 0.14, p[1]], [p[0], p[1] - 0.12], [p[0] + 0.14, p[1]]]), 1.2);
      if (H === 'bun') F(oval(0, r * 1.05, r * 0.46, r * 0.42), col.hair);
      if (H === 'ponytail') { F(q([[-0.2, 0.5], [-0.34, -0.2], [-0.42, -0.9], [-0.08, -1.62, 1], [0.32, -1.0], [0.34, -0.2], [0.2, 0.5]]), col.hair); F(oval(0, r * 0.46, r * 0.26, r * 0.15), o.ribbon ? tones(o.ribbon) : C.tomato, { off: [-0.8, -0.8] }); }
      if (H === 'braids') for (const s of [-1, 1]) for (let i = 4; i >= 0; i--) F(oval(s * r * (0.72 - i * 0.03), -r * (0.4 + i * 0.32), r * 0.22, r * 0.23), i === 4 ? o.ribbon || C.tomato : col.hair, { off: [-1.2, -1.2] });
      if (H === 'bunches') for (const s of [-1, 1]) { F(q([[s * 0.8, 0.5], [s * 1.25, 0.95], [s * 1.6, 0.5], [s * 1.5, -0.15], [s * 1.2, -0.3]]), col.hair); dot(s * r * 0.95, r * 0.6, r * 0.13, r * 0.13, o.ribbon || C.tomato); }
    } else {
      F(q([[0.8, 0.12], [1.02, 0.12], [1.12, -0.1], [1.0, -0.34], [0.82, -0.3]]), col.skin, { off: [-1, -1] }); Ln(q([[0.92, 0], [0.99, -0.12], [0.92, -0.2]]), 1.2, col.skin[2]);
      face(k, o, r);
      const HAIR = {
        short: [[0.84, -0.1, 1], [1.08, 0.12], [1.12, 0.62], [0.68, 1.12], [0, 1.26], [-0.72, 1.1], [-1.1, 0.6], [-1.04, 0.12, 1], [-0.88, 0.42], [-0.5, 0.56, 1], [-0.05, 0.4], [0.5, 0.46], [0.74, 0.3]],
        messy: [[0.84, -0.12, 1], [1.12, 0.15], [1.22, 0.55, 1], [0.98, 0.72], [0.95, 1.15, 1], [0.5, 1.12], [0.25, 1.42, 1], [-0.1, 1.18], [-0.5, 1.34, 1], [-0.66, 1.02], [-1.14, 0.92, 1], [-1.04, 0.5], [-1.06, 0.1, 1], [-0.78, 0.5], [-0.62, 0.28, 1], [-0.36, 0.55], [-0.14, 0.3, 1], [0.12, 0.56], [0.38, 0.32, 1], [0.6, 0.45], [0.74, 0.2]],
        bunches: [[0.82, -0.05, 1], [1.08, 0.2], [1.05, 0.7], [0.62, 1.12], [0, 1.22], [-0.68, 1.08], [-1.06, 0.62], [-1.03, 0.1, 1], [-0.86, 0.3], [-0.45, 0.36], [0, 0.34], [0.45, 0.36], [0.72, 0.28]],
        bob: [[0.72, -0.62, 1], [1.12, -0.55], [1.2, 0.3], [0.8, 1.05], [0, 1.24], [-0.75, 1.08], [-1.12, 0.5], [-1.1, -0.4], [-0.92, -0.6, 1], [-0.88, 0.1], [-0.8, 0.36], [0, 0.32], [0.62, 0.36], [0.76, 0]],
        elder: [[0.82, -0.32, 1], [1.12, -0.1], [1.14, 0.35], [0.95, 0.5, 1], [0.86, 0.2]]
      };
      HAIR.long = HAIR.wavy = HAIR.bunches; HAIR.ponytail = HAIR.braids = HAIR.bun = [[0.84, -0.05, 1], [1.08, 0.2], [1.05, 0.7], [0.62, 1.12], [0, 1.2], [-0.68, 1.06], [-1.06, 0.6], [-1.02, 0.08, 1], [-0.8, 0.5], [-0.3, 0.78, 1], [0.3, 0.62], [0.74, 0.3]];
      HAIR.buzz = [[0.86, 0.02, 1], [1.02, 0.25], [0.98, 0.66], [0.6, 1.02], [0, 1.1], [-0.62, 1.0], [-1.0, 0.6], [-1.0, 0.22, 1], [-0.7, 0.5], [0, 0.58], [0.6, 0.46]];
      HAIR.side = [[0.84, -0.12, 1], [1.1, 0.15], [1.12, 0.7], [0.66, 1.16], [0, 1.24], [-0.5, 1.34], [-1.12, 1.0], [-1.16, 0.5], [-1.02, 0.14, 1], [-0.8, 0.52], [-0.2, 0.5], [0.3, 0.7, 1], [0.6, 0.5], [0.76, 0.24]];
      HAIR.curly = cloud(0.02, 0.72, 1.08, 0.6, 11, 8).map(p => [p[0], p[1], p[2]]);
      if (o.hairKind === 'wavy') HAIR.wavy = [[0.82, -0.3, 1], [1.2, -0.2], [1.1, 0.2], [1.24, 0.5], [0.95, 0.85], [0.6, 1.2], [0, 1.24], [-0.62, 1.16], [-1.1, 0.8], [-1.08, 0.4], [-1.18, 0.05], [-0.98, -0.2, 1], [-0.88, 0.24], [-0.5, 0.52], [0.1, 0.66, 1], [0.5, 0.42], [0.74, 0.2]];
      const own = a && LK.front[H]; if (H !== 'bald') F(q(HAIR[H] || own || HAIR.short), col.hair, { off: [-2.4, -2.6] }); else if (!hat) Ln(q([[-0.5, 0.8], [-0.2, 0.9]]), 2.2, '#FFFBF0');
      if (own) LK.over(H, a);
      if (H !== 'elder' && H !== 'bald') { Ln(q([[-0.66, 0.8], [-0.32, 0.97], [0.06, 0.98]]), 2.6, col.hair[0]); Ln(q([[0.24, 0.94], [0.36, 0.9]]), 2.6, col.hair[0]); for (const p of [[[-0.5, 0.6], [-0.42, 0.78]], [[0.32, 0.5], [0.5, 0.74]], [[0.84, 0.3], [0.88, 0.6]]]) Ln(q(p), 1.2); }
      if (H === 'bunches') for (const s of [-1, 1]) dot(s * r * 0.98, r * 0.62, r * 0.13, r * 0.13, o.ribbon || C.tomato);
      if (o.moustache) F(q([[-0.6, -0.5], [-0.42, -0.38], [-0.24, -0.42], [-0.06, -0.38], [0.12, -0.5], [-0.05, -0.52], [-0.24, -0.5], [-0.44, -0.53]]), C.ivory, { w: 1.3 });
      if (o.glasses) for (const x of [-0.6, 0.14]) { trace(g, k.M(oval(x * r, -r * 0.1, r * 0.25, r * 0.24)), true); g.fillStyle = o.glasses === 4 ? '#3E3648' : 'rgba(255,255,255,.28)'; g.fill(); stroke(g, 1.7); }
      if (o.glasses === 4) Ln(q([[-0.38, -0.04], [-0.1, -0.04]]), 1.8); if (a && o.ear) LK.ear(o.ear, a); if (a && o.mark) LK.mark(o.mark, a);
    }
    if (a && LK.hats[hat]) LK.hats[hat](a);
    if (hat === 'kopiah') { F(q([[-0.98, 0.42, 1], [-0.86, 1.02], [-0.3, 1.24], [0.4, 1.24], [0.9, 1.0], [1.02, 0.44, 1], [0.5, 0.36], [-0.45, 0.34]]), col.head, { off: [-4, 0] }); Ln(q([[-0.9, 0.62], [0, 0.56], [0.96, 0.64]]), 1.2, col.head[2]); }
    if (hat === 'cap') { F(q([[-0.98, 0.42, 1], [-0.9, 0.95], [-0.4, 1.28], [0.35, 1.28], [0.92, 0.95], [1.06, 0.4, 1], [0.4, 0.42], [-0.4, 0.42]]), col.head, { off: [-3, -1.5] }); if (!back) F(q([[-0.96, 0.52, 1], [-0.3, 0.5], [0.22, 0.5, 1], [-0.1, 0.26], [-0.9, 0.18], [-1.46, 0.26], [-1.4, 0.42]]), col.head, { off: [-1, -2] }); }
    if (hat === 'hardhat') { F(q([[-0.98, 0.5, 1], [-0.86, 1.05], [-0.35, 1.36], [0.35, 1.36], [0.9, 1.05], [1.04, 0.5, 1]]), col.head, { off: [-3, -2] }); F(q([[-0.3, 1.34], [-0.12, 1.46], [0.12, 1.46], [0.3, 1.34], [0.16, 0.6, 1], [-0.24, 0.6, 1]]), col.head, { w: 1.4 }); F(q([[-1.3, 0.42], [-1.1, 0.58], [0, 0.56], [1.0, 0.6], [1.16, 0.44], [0, 0.36]]), col.head, { off: [0, -1.5] }); }
    if (hat === 'chef') { F(q(cloud(0.02, 1.38, 0.95, 0.42, 7, 6)), C.ivory, { off: [-3, -2] }); F(q([[-0.92, 0.46, 1], [-0.84, 1.16, 1], [0.88, 1.16, 1], [0.98, 0.46, 1], [0, 0.36]]), C.ivory, { off: [-4, 0] }); }
    if (hat === 'turban') { F(q([[-1.02, 0.32, 1], [-1.18, 0.8], [-0.7, 1.36], [0.05, 1.5], [0.78, 1.34], [1.2, 0.8], [1.06, 0.32, 1], [0.5, 0.42], [-0.18, 0.72, 1], [-0.6, 0.44]]), col.head, { off: [-4, -2] }); for (const p of [[[-0.18, 0.74], [0.5, 1.0], [1.1, 0.95]], [[-0.18, 0.74], [0.5, 0.74], [1.1, 0.6]], [[-0.2, 0.76], [-0.7, 0.94], [-1.1, 0.8]], [[-0.18, 0.78], [-0.4, 1.16], [-0.72, 1.3]]]) Ln(q(p), 1.4); }
    if (hat === 'helmet') { F(q([[1.06, -0.3, 1], [1.2, 0.2], [1.08, 0.9], [0.5, 1.36], [-0.3, 1.38], [-0.95, 1.0], [-1.14, 0.42, 1], [-0.4, 0.4], [0.5, 0.42], [0.72, 0.1], [0.78, -0.3, 1]].map(a => (back ? [-a[0], a[1], a[2]] : a))), col.head, { off: [-3, -2] }); if (back) F(q([[-1.14, 0.9], [0, 1.4], [1.14, 0.9], [1.16, -0.2], [0.7, -0.5], [-0.7, -0.5], [-1.16, -0.2]]), col.head, { off: [-3, -2] }); Ln(q([[-0.8, 0.86], [0, 1.02], [0.85, 0.84]]), 3, C.ivory); }
    if (hat === 'peaked') { F(q([[-1.0, 0.46, 1], [-1.28, 0.98], [-0.5, 1.4], [0.45, 1.4], [1.26, 0.98], [1.04, 0.46, 1]]), col.head, { off: [-3, -2] }); F(q([[-1.02, 0.62, 1], [0, 0.66], [1.06, 0.62, 1], [1.04, 0.4, 1], [0, 0.4], [-1.0, 0.4, 1]]), INK, { w: 1.3, off: [0, 0] }); if (!back) { F(q([[-1.04, 0.42, 1], [0.35, 0.4, 1], [0.1, 0.2], [-0.8, 0.12], [-1.32, 0.24]]), INK, { w: 1.3, off: [0, 0] }); dot(-0.22 * r, 0.98 * r, r * 0.14, r * 0.15, C.yellow); } }
    if (hat === 'mortar') { F(q([[-0.94, 0.42, 1], [-0.88, 0.95], [0.9, 0.95], [1.0, 0.42, 1], [0, 0.36]]), col.head, { off: [-3, 0] }); F(q([[-1.5, 1.02, 1], [0, 1.44, 1], [1.5, 1.02, 1], [0, 0.66, 1]]), col.head, { off: [-2, -2] }); Ln(q([[0, 1.05], [1.05, 0.98], [1.1, 0.45]]), 1.8, C.yellow); dot(1.1 * r, 0.38 * r, r * 0.1, r * 0.16, C.yellow); }
    if (hat === 'beanie') { F(q([[-1.02, 0.4, 1], [-0.96, 0.98], [-0.4, 1.4], [0.4, 1.4], [0.98, 0.98], [1.08, 0.4, 1], [0, 0.32]]), col.head, { off: [-3, -2] }); F(q([[-1.1, 0.6], [0, 0.56], [1.14, 0.6], [1.12, 0.32], [0, 0.26], [-1.1, 0.32]]), col.head, { w: 1.4 }); }
    if (hat === 'songkok') { F(q([[-1.02, 0.42, 1], [-0.88, 1.2], [-0.3, 1.42], [0.4, 1.42], [0.92, 1.18], [1.06, 0.44, 1], [0.5, 0.34], [-0.45, 0.32]]), col.head, { off: [-4, 0] }); Ln(q([[-0.82, 1.08], [-0.2, 1.24], [0.5, 1.22], [0.86, 1.05]]), 1.4, col.head[0]); }
  }
  function baby(k, o) {
    const { g, F, Ln, Li, dot, col, B } = k, r = 15; k.B = { r };
    for (const s of [-1, 1]) { Li([[s * 6, 6], [s * 12, 6], [s * 13 - 2, 3.5]], 7, col.bottom); F(oval(s * 14 - 2, 3.5, 4, 3.6), col.skin, { off: [-1, -1] }); }
    F([[-6, 20], [-9.5, 12], [-10, 5], [0, 1.5], [10, 5], [9.5, 12], [6, 20]], col.top, { off: [-3, -1] }); if (k.back) Ln([[-3, 15.5], [0, 13], [3, 15.5]], 1.4); else F([[-4, 17], [-5, 10], [0, 7.5], [5, 10], [4, 17], [0, 15.5]], C.ivory, { w: 1.4 });
    Li([[-8, 16], [-14, 17], [-17, 23]], 6, col.top); F(oval(-17.5, 24.5, 3.6, 3.6), col.skin, { off: [-1, -1] }); Li([[8, 15], [13, 12], [14, 9]], 6, col.top); F(oval(14.2, 8, 3.6, 3.6), col.skin, { off: [-1, -1] });
    g.save(); g.translate(0, -31); g.rotate(-0.06); F([[0.05, 0.98], [-0.72, 0.74], [-1.05, 0.05], [-0.98, -0.45], [-0.5, -0.84], [0, -0.92], [0.5, -0.84], [0.98, -0.45], [1.05, 0.05], [0.74, 0.74]].map(a => [a[0] * r, a[1] * r]), col.skin, { off: [-2.4, -1.2] });
    for (const s of k.back ? [-1, 1] : [1]) F(oval(s * r * 1.02, -r * 0.12, 2.6, 3), col.skin, { off: [-0.6, -0.6] }); if (!k.back) face(k, Object.assign({ mouth: 'open' }, o), r); F([[-0.3, 0.86, 1], [-0.12, 1.12], [0.16, 1.32], [0.4, 1.16], [0.28, 1.02], [0.12, 1.1], [0.2, 0.86, 1]].map(a => [a[0] * r, a[1] * r]), col.hair, { w: 1.6 }); g.restore();
  }
  D.person = { box: [-1.1, -2.2, 1.1, 0.35], draw(g, e, o) { person(g, o); }, shadow: o => [{ blob: [0.12, 0.01, o.age === 'baby' ? 0.32 : 0.3, 0.12] }] };

  // ---------- one object -> one finished sprite: the drawing, the shared outer ink line, and a separate light layer ----------
  function sprite(name, o = {}, U = 32) {
    const d = D[name], [x0, y0, x1, y1] = d.box, w = Math.ceil((x1 - x0) * U), h = Math.ceil((y1 - y0) * U), mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const a = mk(), li = mk(), out = mk(), set = c => { const g = c.getContext('2d'); g.setTransform(U, 0, 0, U, -x0 * U, -y0 * U); return g; };
    const ga = set(a), gl = set(li); ga.lightLayer = gl; d.draw(ga, gl, o);
    // The outer ink line: the silhouette stamped round itself. People are small, so theirs is lighter, or the ink swallows them.
    const g = out.getContext('2d'), r = (name === 'person' ? 0.65 : 1) * (root.ISO_OUT === undefined ? OUT : root.ISO_OUT) * U, n = 16;
    if (r > 0) for (let i = 0; i < n; i++) g.drawImage(a, Math.cos(i / n * 6.2832) * r, Math.sin(i / n * 6.2832) * r);
    g.globalCompositeOperation = 'source-in'; g.fillStyle = INK; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; g.drawImage(a, 0, 0);
    return { img: out, light: li, ax: -x0 * U, ay: -y0 * U, U };
  }
  root.IsoKit = { C, INK, OUT, IN, FINE, MASK, D, iso, mix, tones, rnd, trace, stroke, poly, line, form, limb, oval, cloud, cyl, glass, frame, gable, awning, sprite, person, FACES, HEAD, skullOf };
})(typeof window !== 'undefined' ? window : this);
