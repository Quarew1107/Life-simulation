// Storybook Ink, batch C: shops, food places, leisure, offices and money (docs/ART_ASSET_LIST.md). Drawn with js/render/iso-kit.js.
//
// As with the homes, a building is drawn from its own plan: w = along the street, d = away from it, the front wall at y = d.
//   LES.IsoTown.draw(g, lights, building, snow, trade)   trade = what a shop sells now (it changes the front)
//   LES.IsoTown.fittings(building, add)                  what stands on an open place: goals, swings, tables, flags...
(function (LES) {
  'use strict';
  const K = globalThis.IsoKit, HM = LES.IsoHomes, ST = LES.IsoStreet; if (!K || !HM || !ST) return;
  const { C, INK, IN, FINE, iso, mix, tones, rnd, poly, line, form, limb, oval, cloud, cyl, gable, awning, trace } = K;
  const { frame, flatRoof, hip, plant, pots, tank, PAINT, SNOW } = HM.tools;
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
  const DARK = '#3E3648', GLASS = mix(C.sky, C.navy, 0.16), BLUE = '#4C93D9', ROSE = '#D85C9A', PLUM = '#7A5AA8', PAVE = '#E8DAC0', TAU = Math.PI * 2;
  let snowy = false;
  const SG = t => { const s = LES.Countries && LES.Countries.pack && LES.Countries.pack.town && LES.Countries.pack.town.signs; return (s && s[t]) || t; };

  // ---------------- Pieces ----------------
  const ring = (u, v, r, n = 14, ry = r) => Array.from({ length: n }, (_, i) => [u + Math.cos(i / n * TAU) * r, v + Math.sin(i / n * TAU) * ry]);
  const disc = (W, u, v, r, c, lw = FINE) => W.shape(ring(u, v, r), c, lw, true);
  // A sign: a board with letters that fit, and the letters glow at night.
  function board(W, e, u, v, w, h, text, bg, fg = C.ivory, glow = '#FFE9A8') { if (bg) W.rect(u, v, w, h, bg); const s = Math.min(h * 0.68, (w - 0.16) / (text.length * 0.64)); W.text(text, u + w / 2, v + h / 2, s, fg); if (e) W.text(text, u + w / 2, v + h / 2, s, glow, e); }
  function glassWall(W, u, v, w, h, cols, rows, o = {}) { // panes; some rooms are dark at night
    W.rect(u, v, w, h, o.c || GLASS, IN); const a = w / cols, b = h / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const k = hash((o.seed || 1) * 131 + r * 17 + c * 7); if (k % 100 < (o.lit || 60)) W.light(W.quad(u + c * a + 0.03, v + r * b + 0.03, a - 0.06, b - 0.06), k % 3 ? '#FFDD94' : '#F2B85C'); if (k % 9 === 0) { W.shape([[u + c * a + 0.06, v + r * b + 0.1], [u + c * a + a * 0.55, v + r * b + b - 0.06], [u + c * a + a * 0.85, v + r * b + b - 0.06], [u + c * a + a * 0.35, v + r * b + 0.1]], mix(o.c || GLASS, '#FFFFFF', 0.4), 0); } }
    for (let c = 1; c < cols; c++) W.line(u + c * a, v, u + c * a, v + h, FINE); for (let r = 1; r < rows; r++) W.line(u, v + r * b, u + w, v + r * b, o.bar ? 0.05 : FINE, o.bar ? W.c(o.bar) : undefined);
  }
  const ac = (G, x, y, z, k = 1) => { G.box(x, y, z, x + 0.7 * k, y + 0.5 * k, z + 0.42 * k, C.steel, FINE); const W = G.wall('front', x, x + 0.7 * k, y + 0.5 * k, z); disc(W, 0.35 * k, 0.21 * k, 0.14 * k, mix(C.steel, INK, 0.35)); };
  const at = (G, x, y) => (G.L ? [x, y] : [y, x]);
  const bulb = (g, e, p, r, c, glow) => { poly(g, oval(p[0], p[1], r, r), c, FINE, true); if (e) { trace(e, oval(p[0], p[1], r * 1.5, r * 1.5), true); e.fillStyle = glow || c; e.fill(); } };
  function umbrella(G, x, y, z, c, k = 1) { const g = G.g, q = at(G, x, y), p = iso(q[0], q[1], z), t = [p[0], p[1] - 1.25 * k], r = 0.62 * k; line(g, [p, t], 0.05); const n = 6, rim = i => [t[0] + Math.cos(Math.PI * i / n) * -r, t[1] + 0.32 * k + Math.sin(Math.PI * i / n) * r * 0.32]; for (let i = 0; i < n; i++) poly(g, [[t[0], t[1] - 0.05], rim(i), rim(i + 1)], i % 2 ? C.ivory : c, FINE); }
  const topiary = (G, x, y, z = 0, k = 1) => { const q = at(G, x, y), p = iso(q[0], q[1], z + 0.2 * k); cyl(G.g, q[0], q[1], z, z + 0.26 * k, 0.13 * k, C.ivory); form(G.g, [[p[0] - 0.22 * k, p[1] - 0.1], [p[0], p[1] + 0.02], [p[0] + 0.22 * k, p[1] - 0.1], [p[0] + 0.12 * k, p[1] - 0.6 * k], [p[0], p[1] - 0.85 * k], [p[0] - 0.12 * k, p[1] - 0.6 * k]], C.forest, { w: FINE, off: [-0.05, -0.04] }); };
  // Walls of a plain box of w x d x h with a darker foot. Returns the front and the side wall.
  function walls(G, w, d, h, c, foot) { const F = G.wall('front', 0, w, d, 0), S = G.wall('side', 0, d, w, 0); S.rect(0, 0, d, h, c); F.rect(0, 0, w, h, c); if (foot) for (const W of [S, F]) W.rect(0, 0, W.len, 0.22, foot, FINE); return [F, S]; }
  const doors = (W, u, w, h, c = GLASS, fr = DARK) => { W.rect(u - 0.07, 0, w + 0.14, h + 0.07, fr); W.rect(u, 0, w, h, c, FINE); W.light(W.quad(u, 0, w, h), '#FFD58A'); W.line(u + w / 2, 0, u + w / 2, h, IN, W.c(fr)); for (const k of [-0.07, 0.07]) W.line(u + w / 2 + k, h * 0.38, u + w / 2 + k, h * 0.6, 0.035, W.c(C.ivory)); };

  // ---------------- The ground floor of a shop: what it sells ----------------
  const JARS = [C.tomato, C.yellow, C.teal, C.mango, C.leaf, C.ivory];
  function shopFront(G, W, x0, w, trade, k) { // W = the shop wall, from u = x0, w wide, 1.6 high
    const g = G.g, H = 1.62;
    if (trade === 'none') { W.rect(x0, 0, w, H, C.steel); for (let i = 1; i < 9; i++) W.line(x0, i * H / 9, x0 + w, i * H / 9, FINE, mix(W.c(C.steel), INK, 0.4)); W.rect(x0 + w / 2 - 0.42, 0.62, 0.84, 0.42, C.ivory, FINE); W.line(x0 + w / 2 - 0.28, 0.9, x0 + w / 2 + 0.28, 0.9, FINE); W.line(x0 + w / 2 - 0.28, 0.77, x0 + w / 2 + 0.16, 0.77, FINE); return; } // to let: the shutter is down
    W.rect(x0, 0, w, H, trade === 'workshop' ? '#6A6470' : '#7A4B2C', IN); W.light(W.quad(x0, 0, w, H), '#FFC463');
    const two = f => { f(g, 0); if (W.e) f(W.e, 1); }, R = (gg, u, v, a, b, c) => { trace(gg, W.quad(x0 + u, v, a, b)); gg.fillStyle = c; gg.fill(); K.stroke(gg, FINE); };
    if (trade === 'restaurant') two(q => { R(q, 0.1, 0.95, w * 0.55, 0.5, DARK); for (let i = 0; i < 3; i++) { R(q, 0.18 + i * w * 0.17, 1.03, w * 0.13, 0.34, [C.ivory, C.yellow, C.ivory][i]); } R(q, 0.1, 0, w * 0.58, 0.62, C.tomato); R(q, 0.05, 0.62, w * 0.62, 0.08, C.ivory); for (let i = 0; i < 4; i++) R(q, 0.2 + i * 0.35, 0.7, 0.2, 0.13, [C.mango, C.leaf, C.yellow, C.tomato][i]); R(q, w * 0.74, 0, w * 0.2, 1.35, C.teal); });
    else if (trade === 'workshop') two(q => { for (let i = 0; i < 4; i++) R(q, 0.15 + i * 0.3, 1.05, 0.12, 0.35, [C.tomato, C.yellow, C.steel, BLUE][i]); R(q, 0.1, 0.98, 1.3, 0.05, C.timber); R(q, 0.15, 0, 0.9, 0.55, C.tomato); R(q, 0.15, 0.26, 0.9, 0.04, INK); R(q, w - 1.15, 0, 0.95, 0.75, BLUE); R(q, w - 1.05, 0.35, 0.75, 0.3, C.sky); });
    else if (trade === 'retail') two(q => { for (let r = 0; r < 3; r++) { const v = 0.35 + r * 0.42, m = Math.floor((w - 1.1) / 0.24); R(q, 0.1, v - 0.05, w - 1.05, 0.05, C.timber); for (let i = 0; i < m; i++) R(q, 0.16 + i * 0.24, v, 0.16, 0.18 + ((i * 7 + r) % 3) * 0.04, JARS[(i * 5 + r * 2 + k) % 6]); } R(q, w - 0.8, 0, 0.62, 1.38, mix(C.sky, '#FFFFFF', 0.3)); });
    else two(q => { R(q, 0.1, 0.3, w - 1.05, 1.12, C.sky); R(q, 0.25, 0.3, 0.5, 0.42, C.timber); R(q, 0.34, 0.72, 0.32, 0.25, DARK); R(q, w - 0.8, 0, 0.62, 1.38, C.sky); });
  }
  const wallE = (G, face, a, b, at_, z) => { const W = G.wall(face, a, b, at_, z); W.e = G.e; return W; };
  // What stands in front of the shop, under the five-foot way.
  function wares(G, w, rc, trade, k) {
    if (trade === 'retail') for (let i = 0; i < 2; i++) { const x = 0.45 + i * 0.7; G.box(x, rc + 0.08, 0, x + 0.55, rc + 0.45, 0.4, C.timber, FINE); for (let j = 0; j < 3; j++) { const p = iso(...at(G, x + 0.12 + j * 0.16, rc + 0.27), 0.45); form(G.g, oval(p[0], p[1], 0.1, 0.09), [C.mango, C.leaf, C.tomato][(i + j + k) % 3], { w: FINE, off: [-0.02, -0.03] }); } }
    if (trade === 'restaurant') { const q = at(G, w * 0.45, rc + 0.42); cyl(G.g, ...q, 0, 0.5, 0.05, C.steel); cyl(G.g, ...q, 0.5, 0.56, 0.24, C.ivory); for (const s of [-0.42, 0.42]) cyl(G.g, ...at(G, w * 0.45 + s, rc + 0.42), 0, 0.3, 0.12, C.tomato, { taper: 1.15 }); }
    if (trade === 'workshop') for (let i = 0; i < 3; i++) cyl(G.g, ...at(G, 0.65, rc + 0.35), i * 0.16, i * 0.16 + 0.15, 0.2, '#4A4048', { top: C.steel });
    if (trade === 'other') plant(G.g, ...at(G, 0.5, rc + 0.3), 0, k, 1.1);
  }

  // ---------------- Buildings: kind -> [height, designs] ----------------
  const B = {
    // ---- shophouses: shuttered windows and tiles; an art deco front with a stepped top; a newer one with glass and fins ----
    shoplot: [[5.1, 4.7, 4.55], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), wall = [C.yellow, PAINT.mint, PAINT.rose, PAINT.blue][o.c], sh = [C.forest, C.tomato, C.teal, C.navy][o.c], h1 = 1.95, h2 = 4.15, rc = d - 0.8;
      shopBase(G, w, d, rc, h1, wall, sh, o); const F = G.wall('front', 0, w, d, h1), U = G.wall('side', 0, d, w, h1);
      for (const W of [F, U]) { W.rect(0, 0, W.len, h2 - h1, wall); W.rect(0, 0.82, W.len, 0.1, C.ivory, FINE); } F.shadow(0, h2 - h1 - 0.25, w, 0.25);
      for (let i = 0; i < 4; i++) F.window(0.3 + i * 0.94, 1.12, 0.38, 0.68, { shutter: sh, arch: true, curtain: (i + o.v) % 3 ? C.ivory : null, off: (i + o.v) % 4 === 0 });
      U.window(0.65, 1.1, 0.4, 0.66, { shutter: sh }); U.window(1.85, 1.1, 0.4, 0.66, { shutter: sh, off: true });
      gable(G, { x0: 0, x1: w, y0: 0, y1: d, ze: h2, zr: 5.1, col: snowy ? SNOW : [C.tomato, C.terra, '#B9643F', C.tomato][o.c], rows: 4, ov: 0.14, lift: 0, sag: 0.2, seed: 5 + o.v, ends: () => poly(g, [G.p(w, 0, h2), G.p(w, d, h2), G.p(w, d / 2, 5.02)], G.shade('side', wall)) });
      awning(G, 0.05, w - 0.05, d, h1 + 0.02, 0.42, 0.2, [C.tomato, C.forest, C.teal, C.mango][(o.c + o.v) % 4]);
    }, (g, e, o, w, d) => {
      const G = frame(g, e, o.facing), wall = [PAINT.cream, PAINT.peach, PAINT.butter, PAINT.lilac][o.c], acc = [C.teal, C.terra, C.forest, PLUM][o.c], h1 = 1.95, h2 = 4.2, rc = d - 0.8;
      shopBase(G, w, d, rc, h1, wall, acc, o); flatRoof(G, 0, 0, w, d, h2 - 0.05, wall, 0.22); const F = G.wall('front', 0, w, d, h1), U = G.wall('side', 0, d, w, h1);
      for (const W of [F, U]) { W.rect(0, 0, W.len, h2 - h1 + 0.17, wall); W.rect(0, 0.86, W.len, 0.07, acc, FINE); W.rect(0, 2.02, W.len, 0.07, acc, FINE); }
      F.rect(0.35, 1.1, w - 0.7, 0.74, C.ivory); for (let i = 0; i < 5; i++) { const u = 0.42 + i * (w - 0.84) / 5, a = (w - 0.84) / 5 - 0.07; F.rect(u, 1.17, a, 0.6, C.sky, FINE); if ((i + o.v) % 3) F.light(F.quad(u, 1.17, a, 0.6)); } F.rect(0.25, 1.86, w - 0.5, 0.08, acc, FINE); F.shadow(0.3, 1.76, w - 0.6, 0.1);
      F.shape([[w / 2 - 0.95, 2.4, 1], [w / 2 - 0.95, 2.62, 1], [w / 2 - 0.6, 2.62, 1], [w / 2 - 0.6, 2.84, 1], [w / 2 + 0.6, 2.84, 1], [w / 2 + 0.6, 2.62, 1], [w / 2 + 0.95, 2.62, 1], [w / 2 + 0.95, 2.4, 1]], wall); for (const x of [-0.2, 0, 0.2]) F.rect(w / 2 + x - 0.05, 2.1, 0.1, 0.62, acc, FINE);
      U.window(0.65, 1.12, 0.45, 0.62, { frame: acc }); U.window(1.85, 1.12, 0.45, 0.62, { frame: acc, off: true }); if (o.v % 2) tank(g, ...at(G, 0.8, 0.9), h2 - 0.05, 1); ac(G, 2.4, 0.7, h2);
      awning(G, 0.05, w - 0.05, d, h1 + 0.02, 0.42, 0.2, acc);
    }, (g, e, o, w, d) => {
      const G = frame(g, e, o.facing), wall = [C.ivory, PAINT.sand, PAINT.mint, C.ivory][o.c], acc = [C.navy, C.mango, C.forest, C.tomato][o.c], h1 = 1.95, h2 = 4.3, rc = d - 0.8;
      shopBase(G, w, d, rc, h1, wall, acc, o); flatRoof(G, 0, 0, w, d, h2, wall, 0.24); const F = G.wall('front', 0, w, d, h1), U = G.wall('side', 0, d, w, h1);
      for (const W of [F, U]) W.rect(0, 0, W.len, h2 - h1 + 0.24, wall); glassWall(F, 0.25, 1.0, w - 1.45, 1.15, 4, 2, { seed: o.v + 3 }); F.rect(w - 1.0, 0.95, 0.75, 1.28, C.timber, FINE); for (let i = 1; i < 6; i++) F.line(w - 1.0 + i * 0.125, 0.97, w - 1.0 + i * 0.125, 2.21, FINE, mix(F.c(C.timber), INK, 0.45));
      F.rect(0.12, 2.24, w - 0.24, 0.1, acc, FINE); U.window(0.65, 1.12, 0.5, 0.66, { frame: acc }); U.rect(1.85, 1.0, 0.6, 0.4, C.steel, FINE); U.rect(1.85, 1.6, 0.6, 0.4, C.steel, FINE); ac(G, 0.6, 0.7, h2 + 0.03); ac(G, 1.7, 0.7, h2 + 0.03);
      G.box(0, d, h1 - 0.03, w, d + 0.42, h1 + 0.05, acc, FINE);
    }]],

    // ---- the mamak stall: open front, a counter with roti and a tea urn, a striped roof over it ----
    mamak: [[2.95], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), z = 2.1, wall = [PAINT.mint, PAINT.butter, PAINT.peach, PAINT.blue][o.c], acc = [C.teal, C.tomato, C.forest, C.teal][o.c], bk = 0.75;
      G.box(0, 0, 0, w, d, 0.06, PAVE, FINE); G.box(0, 0, 0.06, w, bk, z, wall); const W = wallE(G, 'front', 0, w, bk, 0.06); W.rect(0.2, 0.62, w - 0.4, 1.2, mix(acc, DUSK, 0.25)); W.light(W.quad(0.2, 0.62, w - 0.4, 1.2), '#FFC463');
      for (let i = 0; i < 7; i++) W.rect(0.35 + i * (w - 0.7) / 7, 1.22, 0.3, 0.42, [C.yellow, C.ivory, C.tomato][i % 3], FINE); W.rect(0.3, 1.1, w - 0.6, 0.07, C.timber, FINE); for (let i = 0; i < 9; i++) W.rect(0.4 + i * (w - 0.8) / 9, 0.72, 0.2, 0.25 + (i % 3) * 0.05, JARS[i % 6], FINE);
      const y0 = d - 0.62, y1 = d - 0.1; G.box(0.2, y0, 0.06, w - 0.2, y1, 0.92, C.steel); G.box(0.14, y0 - 0.05, 0.92, w - 0.14, y1 + 0.05, 1.0, C.ivory); const F = G.wall('front', 0.2, w - 0.2, y1, 0.06), n = 10; for (let i = 0; i < n; i++) F.rect(i * F.len / n, 0.06, F.len / n, 0.74, i % 2 ? C.yellow : C.tomato, FINE);
      const c = (x, r, a, b, col, top) => cyl(g, ...at(G, x, d - 0.36), a, b, r, col, top ? { top } : {}); G.box(0.35, y0 + 0.05, 1.0, 1.35, y1 - 0.05, 1.42, C.sky, FINE); const Kc = G.wall('front', 0.35, 1.35, y1 - 0.05, 1.0); for (let i = 0; i < 4; i++) { const p = Kc.pt(0.16 + i * 0.22, 0.12); poly(g, oval(p[0], p[1], 0.11, 0.06), C.timber, FINE, true); } Kc.light(Kc.quad(0, 0, 1, 0.4), 'rgba(255,215,119,.8)');
      c(1.85, 0.2, 1.0, 1.5, C.steel); c(2.4, 0.26, 1.0, 1.08, INK); c(2.4, 0.18, 1.08, 1.13, C.yellow); for (let i = 0; i < 4; i++) c(3.0 + i * 0.22, 0.06, 1.0, 1.2, C.mango, C.ivory); G.box(w - 1.05, y0 + 0.08, 1.0, w - 0.4, y1 - 0.08, 1.3, C.tomato, FINE);
      for (const x of [0.1, w / 2, w - 0.1]) G.box(x - 0.04, d - 0.08, 0.06, x + 0.04, d, z + 0.06, C.ivory, FINE);
      flatRoof(G, 0, 0, w, 0.9, z, acc, 0.4); awning(G, -0.08, w + 0.08, 0.85, z + 0.42, d - 0.85 + 0.35, 0.42, acc);
      const N = G.wall('front', w / 2 - 1.2, w / 2 + 1.2, d + 0.06, z + 0.22); board(N, e, 0, 0, 2.4, 0.52, (o.label || 'Mamak').toUpperCase(), C.tomato); for (let i = 0; i < 8; i++) { const p = G.p(0.25 + i * (w - 0.5) / 7, d + 0.32, z - 0.28); bulb(g, e, p, 0.06, C.yellow, '#FFF0B8'); }
    }]],

    // ---- the hawker centre: a big airy roof on posts over a row of stalls ----
    hawker: [[3.8], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), z = 2.55, roof = snowy ? SNOW : [C.forest, C.terra, BLUE, C.teal][o.c], n = Math.max(3, Math.round(w / 1.35)), U = w / n;
      G.box(0, 0, 0, w, d, 0.06, PAVE, FINE); G.box(0, 0, 0.06, w, 0.5, z, PAINT.cream); const W = wallE(G, 'front', 0, w, 0.5, 0.06);
      if (e) { trace(e, [G.p(0, 0.5, 0.06), G.p(w, 0.5, 0.06), G.p(w, d, 0.06), G.p(0, d, 0.06)]); e.fillStyle = 'rgba(255,205,130,.55)'; e.fill(); } // (lit all evening)
      for (let i = 0; i < n; i++) { const u = i * U, c = [C.tomato, C.teal, C.mango, BLUE, C.leaf][(i + o.v) % 5]; W.rect(u + 0.08, 0.55, U - 0.16, 0.85, '#5A4A5E', FINE); W.light(W.quad(u + 0.08, 0.55, U - 0.16, 0.85), '#FFC463'); for (let j = 0; j < 3; j++) W.rect(u + 0.18 + j * (U - 0.3) / 3, 0.62, 0.2, 0.3 + ((i + j) % 2) * 0.1, JARS[(i * 2 + j) % 6], FINE); W.rect(u + 0.05, 1.46, U - 0.1, 0.46, c, FINE); W.line(u + 0.25, 1.75, u + U - 0.25, 1.75, 0.05, W.c(C.ivory)); W.line(u + 0.35, 1.6, u + U - 0.35, 1.6, 0.035, W.c(C.ivory)); }
      for (let i = 0; i < n; i++) { const x = i * U, c = [C.tomato, C.teal, C.mango, BLUE, C.leaf][((G.L ? i : n - 1 - i) + o.v) % 5]; G.box(x + 0.1, 0.85, 0.06, x + U - 0.1, 1.25, 0.85, C.steel, FINE); G.box(x + 0.06, 0.8, 0.85, x + U - 0.06, 1.3, 0.92, c, FINE); cyl(g, ...at(G, x + U * 0.35, 1.05), 0.92, 1.15, 0.14, i % 2 ? C.steel : INK); cyl(g, ...at(G, x + U * 0.72, 1.05), 0.92, 1.02, 0.12, C.ivory, { top: [C.yellow, C.leaf, C.mango][i % 3] }); }
      for (const [x, y] of [[0.4, d - 0.75], [w * 0.36, d - 0.75], [w * 0.66, d - 0.75], [w - 0.9, d - 0.75]]) table(g, ...at(G, x + 0.2, y), 0.06, hash(x * 10) % 3);
      for (const x of [0.06, w / 3, w * 2 / 3, w - 0.06]) G.box(x - 0.06, d - 0.14, 0.06, x + 0.06, d - 0.02, z + 0.1, C.ivory, FINE); G.box(0, d - 0.16, z - 0.04, w, d, z + 0.1, C.ivory, FINE);
      hip(G, { x0: 0, x1: w, y0: 0, y1: d, ze: z + 0.1, zr: 3.7, ov: 0.35, col: roof, rows: 4, seed: 21, tiles: 18 });
      const N = G.wall('front', w / 2 - 1.7, w / 2 + 1.7, d + 0.36, z - 0.02); board(N, e, 0, 0, 3.4, 0.5, SG('HAWKER CENTRE'), C.tomato); for (let i = 0; i < 9; i++) bulb(g, e, G.p(0.3 + i * (w - 0.6) / 8, d + 0.3, z - 0.18), 0.055, C.yellow, '#FFF0B8');
    }]],

    // ---- the mall: a glass hall in the middle, coloured panels, banners and a big sign ----
    mall: [[6.2], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 5, c = PAINT.cream, a1 = [C.mango, ROSE, C.teal, C.tomato][o.c], a2 = [C.teal, C.yellow, C.mango, BLUE][o.c], m = w / 2, gw = Math.min(3.2, w * 0.4);
      const [F, S] = walls(G, w, d, h, c, C.steel);
      S.rect(0, 1.75, d, 0.16, a1, FINE); S.rect(0, 3.3, d, 0.16, a2, FINE); for (let i = 0; i < Math.floor(d / 1.5); i++) { const u = 0.4 + i * 1.5; S.rect(u, 2.05, 0.95, 1.05, [a1, a2, C.ivory][i % 3], FINE); S.rect(u, 3.6, 0.95, 1.05, [C.ivory, a1, a2][i % 3], FINE); S.rect(u, 0.35, 0.95, 1.2, GLASS, FINE); S.light(S.quad(u, 0.35, 0.95, 1.2), '#FFD58A'); }
      const side = (w - gw) / 2 - 0.35, sh = Math.max(1, Math.floor(side / 1.4)); for (const x0 of [0.25, w - 0.25 - side]) {
        for (let i = 0; i < sh; i++) { const u = x0 + i * side / sh, W = side / sh - 0.14; F.rect(u, 0.22, W, 1.32, GLASS, FINE); F.light(F.quad(u, 0.22, W, 1.32), '#FFD58A'); for (let j = 0; j < 2; j++) F.rect(u + 0.18 + j * W * 0.45, 0.24, W * 0.25, 0.62 + (j + i) % 2 * 0.15, [ROSE, C.yellow, C.teal, C.tomato][(i + j) % 4], FINE); F.rect(u, 1.54, W, 0.2, i % 2 ? a1 : a2, FINE); }
        F.rect(x0, 2.05, side, 2.55, x0 < 1 ? a1 : a2); F.rect(x0 + 0.25, 2.3, side - 0.5, 2.05, C.ivory, FINE); if (x0 < 1) { F.shape(ring(x0 + side / 2, 3.35, 0.72), C.rose, FINE, true); F.shape([[x0 + side / 2 - 0.42, 2.75, 1], [x0 + side / 2 - 0.42, 3.45, 1], [x0 + side / 2 + 0.42, 3.45, 1], [x0 + side / 2 + 0.42, 2.75, 1]], C.tomato, FINE); F.shape([[x0 + side / 2 - 0.2, 3.45], [x0 + side / 2 - 0.16, 3.78], [x0 + side / 2 + 0.16, 3.78], [x0 + side / 2 + 0.2, 3.45]], null, 0.05); } else { for (let i = 0; i < 3; i++) F.rect(x0 + side / 2 - 0.66 + i * 0.46, 2.55, 0.36, [0.8, 1.45, 1.1][i], [C.teal, C.mango, ROSE][i], FINE); } }
      flatRoof(G, 0, 0, w, d, h, c, 0.3); for (let i = 0; i < 3; i++) ac(G, 0.7 + i * 1.05, 0.8, h + 0.05, 1.2); { const x0 = m - 1.3, y0 = d * 0.3; G.box(x0, y0, h + 0.05, x0 + 2.6, y0 + 1.5, h + 0.6, C.ivory, FINE); const p = (x, y) => G.p(x, y, h + 0.62); for (let i = 0; i < 4; i++) poly(g, [p(x0 + 0.12 + i * 0.6, y0 + 0.12), p(x0 + 0.62 + i * 0.6, y0 + 0.12), p(x0 + 0.62 + i * 0.6, y0 + 1.38), p(x0 + 0.12 + i * 0.6, y0 + 1.38)], C.sky, FINE); }
      const x0 = m - gw / 2, x1 = m + gw / 2, y = d + 0.35; G.box(x0, d, 0, x1, y, h + 0.55, C.ivory); const A = G.wall('front', x0, x1, y, 0); glassWall(A, 0.16, 1.75, gw - 0.32, 2.35, 5, 4, { lit: 85, seed: 4 + o.v }); doors(A, gw / 2 - 0.75, 1.5, 1.45); A.shape([[0.35, 1.95], [gw - 0.5, 3.2], [gw - 0.5, 3.36], [0.35, 2.12]], C.steel, FINE);
      board(A, e, 0.1, 4.25, gw - 0.2, 0.95, SG('REZEKI MALL'), a1); G.box(x0 - 0.12, y, 1.55, x1 + 0.12, y + 0.4, 1.68, a1); topiary(G, x0 - 0.35, y + 0.05); topiary(G, x1 + 0.3, y + 0.05);
    }]],

    // ---- fine dining: a cream villa with tall lit windows, gold trim and clipped trees ----
    finedine: [[4.4], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), y1 = d - 0.55, h = 2.6, c = C.ivory, wine = '#8A3550', gold = '#D9A93E', roof = snowy ? SNOW : '#8C4660';
      const F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0); G.box(-0.02, y1, 0, w + 0.02, d, 0.14, PAVE, FINE); for (const W of [S, F]) { W.rect(0, 0, W.len, h, c); W.rect(0, 0, W.len, 0.3, PAINT.sand, FINE); W.rect(0, h - 0.24, W.len, 0.14, gold, FINE); W.shadow(0, h - 0.5, W.len, 0.26); }
      const tall = (W, u) => { W.rect(u, 0.5, 0.62, 1.25, '#FFE3A0', IN, true); W.shape([[u, 1.75, 1], [u + 0.08, 2.0], [u + 0.31, 2.1], [u + 0.54, 2.0], [u + 0.62, 1.75, 1]], '#FFE3A0', IN, true); W.light(W.quad(u, 0.5, 0.62, 1.55), '#FFD98A'); W.shape([[u, 1.9], [u + 0.2, 1.8], [u + 0.1, 1.2], [u, 0.8]], wine, FINE, true); W.shape([[u + 0.62, 1.9], [u + 0.42, 1.8], [u + 0.52, 1.2], [u + 0.62, 0.8]], wine, FINE, true); W.line(u + 0.31, 0.5, u + 0.31, 2.05, FINE); W.rect(u - 0.08, 0.38, 0.78, 0.12, gold, FINE); };
      for (const x of [0.4, 1.35, w - 1.97, w - 1.02]) tall(F, x); for (let i = 0; i < 2; i++) tall(S, S.len * (0.28 + i * 0.44) - 0.31);
      F.rect(w / 2 - 0.42, 0.1, 0.84, 1.6, gold); F.rect(w / 2 - 0.33, 0.1, 0.66, 1.5, wine, FINE); F.line(w / 2, 0.1, w / 2, 1.6, FINE); for (const s of [-1, 1]) F.rect(w / 2 + s * 0.17 - 0.09, 0.75, 0.18, 0.6, '#FFE3A0', FINE, true); F.light(F.quad(w / 2 - 0.26, 0.75, 0.52, 0.6));
      hip(G, { x0: 0, x1: w, y0: 0, y1, ze: h, zr: 4.2, ov: 0.3, col: roof, rows: 5, seed: 17, tiles: 16 });
      awning(G, w / 2 - 0.85, w / 2 + 0.85, y1, 2.15, 0.75, 0.3, wine); const N = G.wall('front', w / 2 - 1.55, w / 2 + 1.55, y1 + 0.34, h - 0.24); board(N, e, 0, 0, 3.1, 0.46, SG('RESTORAN MEWAH'), '#4A2338', '#F2D27A', '#FFE39A');
      for (const x of [0.2, w - 0.25]) topiary(G, x, d - 0.2, 0.14); for (const x of [w / 2 - 0.62, w / 2 + 0.62]) { const p = G.p(x, d - 0.12, 0.14); line(g, [p, [p[0], p[1] - 0.75]], 0.05); bulb(g, e, [p[0], p[1] - 0.85], 0.11, '#FFE9A8', '#FFE39A'); } poly(g, [G.p(w / 2 - 0.3, y1, 0.15), G.p(w / 2 + 0.3, y1, 0.15), G.p(w / 2 + 0.3, d, 0.15), G.p(w / 2 - 0.3, d, 0.15)], C.tomato, FINE);
    }]],

    // ---- the bar: a glass tower with a roof terrace, umbrellas and a pool ----
    lounge: [[9.6], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 8.4, c = '#6F7FB8', gold = C.yellow, F = G.wall('front', 0, w, d, 0), S = G.wall('side', 0, d, w, 0), m = Math.max(3, Math.round(w / 1.1)), n = Math.max(3, Math.round(d / 1.1));
      for (const [W, k, s] of [[S, n, 3], [F, m, 1]]) { W.rect(0, 0, W.len, h, C.navy); glassWall(W, 0.15, 1.9, W.len - 0.3, h - 2.2, k, 5, { c, seed: s + o.v, bar: gold, lit: 70 }); W.rect(0.15, 0.1, W.len - 0.3, 1.45, mix(C.sky, C.navy, 0.35), FINE); W.light(W.quad(0.15, 0.1, W.len - 0.3, 1.45), '#FFD58A'); for (let i = 1; i < k; i++) W.line(0.15 + i * (W.len - 0.3) / k, 0.1, 0.15 + i * (W.len - 0.3) / k, 1.55, FINE); W.rect(0, 1.6, W.len, 0.2, gold, FINE); }
      flatRoof(G, 0, 0, w, d, h, C.navy, 0.16, C.timber); const z = h + 0.08, P = (x, y) => G.p(x, y, z + 0.02), X = Math.min(3, w * 0.36), Y = Math.min(1.7, d * 0.42);
      G.box(w - X - 0.5, 0.45, z, w - 0.4, 0.45 + Y, z + 0.14, C.ivory, FINE); { const q = (x, y) => G.p(x, y, z + 0.15), pool = [q(w - X - 0.36, 0.58), q(w - 0.54, 0.58), q(w - 0.54, 0.32 + Y), q(w - X - 0.36, 0.32 + Y)]; poly(g, pool, '#6EC3DB', FINE); if (e) { trace(e, pool); e.fillStyle = '#5FC9E0'; e.fill(); } }
      G.box(0.4, 0.4, z, Math.min(2.6, w * 0.4), 1.0, z + 0.95, C.timber, FINE); { const W = G.wall('front', 0.4, Math.min(2.6, w * 0.4), 1.0, z); for (let i = 0; i < 6; i++) W.rect(0.12 + i * (W.len - 0.2) / 6, 0.42, 0.14, 0.3, JARS[i], FINE); W.light(W.quad(0.06, 0.36, W.len - 0.12, 0.45), '#FFB95E'); }
      const spots = w > d ? [[0.9, d - 0.8], [w * 0.36, d - 0.8], [w * 0.62, d - 0.7], [w - 1, d - 0.7]] : [[0.9, d * 0.45], [w - 1, d * 0.5], [0.9, d * 0.72], [w - 1.1, d - 1]]; spots.forEach(([x, y], i) => { cyl(g, ...at(G, x, y), z, z + 0.35, 0.2, C.ivory); umbrella(G, x, y, z, [ROSE, C.teal, C.mango, C.yellow][i % 4], 0.95); });
      const V = G.wall('front', 0, w, d - 0.02, h + 0.14), VS = G.wall('side', 0, d, w - 0.02, h + 0.14); for (const W of [VS, V]) { const a = g.globalAlpha; K.glass(g, W.quad(0, 0, W.len, 0.42)); g.globalAlpha = a * 0.5; W.rect(0, 0, W.len, 0.42, C.sky, 0); g.globalAlpha = a; W.line(0, 0.42, W.len, 0.42, 0.05, W.c(gold)); W.line(0, 0.45, W.len, 0.45, FINE); const k = Math.round(W.len / 0.7); for (let i = 0; i <= k; i++) { const p = W.pt(i * W.len / k, 0.62 - Math.abs(Math.sin(i * 1.57)) * 0.12); bulb(g, e, p, 0.05, '#FFE9A8', '#FFE39A'); } }
      const N = G.wall('front', Math.max(0.1, w / 2 - 2), Math.min(w - 0.1, w / 2 + 2), d + 0.05, h - 0.85); board(N, e, 0, 0, N.len, 0.78, SG('SKY LOUNGE'), '#2B2A55', C.yellow, '#FFD766'); doors(F, w / 2 - 0.5, 1.0, 1.35, '#FFE3A0', gold); G.box(w / 2 - 0.85, d, 1.5, w / 2 + 0.85, d + 0.45, 1.62, gold);
    }]],

    // ---- karaoke: a purple front with a big microphone and coloured lights ----
    karaoke: [[4.3], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 3.4, c = [PLUM, '#5B62A8', '#A8508E', PLUM][o.c], [F, S] = walls(G, w, d, h, c, DARK), neon = [ROSE, C.teal, C.yellow];
      for (let i = 0; i < 3; i++) { const u = 0.45 + i * (S.len - 0.9 - 0.7) / 2; S.shape(ring(u + 0.35, 1.9, 0.42), C.ivory, IN, true); S.shape(ring(u + 0.35, 1.9, 0.32), neon[i], FINE, true); S.light(ring(u + 0.35, 1.9, 0.32).map(q => S.pt(...q)), neon[i]); }
      flatRoof(G, 0, 0, w, d, h, c, 0.26); ac(G, 0.6, 0.6, h + 0.03); ac(G, 1.7, 0.6, h + 0.03); const U = (x, l) => (G.L ? x : w - x - l);
      for (let i = 0; i < 5; i++) { const u = U(0.35 + i * 0.62, 0.42); F.rect(u, 0.55, 0.42, 1.05, neon[i % 3], IN); F.light(F.quad(u, 0.55, 0.42, 1.05), neon[i % 3]); F.rect(u + 0.08, 0.63, 0.1, 0.89, mix(neon[i % 3], '#FFFFFF', 0.5), 0); }
      doors(F, U(3.75, 0.95), 0.95, 1.5, '#4A3A60', ROSE); F.shape([[U(3.55, 1.35), 1.72, 1], [U(3.55, 1.35) + 1.35, 1.72, 1], [U(3.55, 1.35) + 1.35, 1.9, 1], [U(3.55, 1.35), 1.9, 1]], ROSE); 
      board(F, e, U(0.25, 4.3), 2.1, 4.3, 0.78, SG('KARAOKE & BAR'), '#3B2A60', '#FFD9F0', '#FF9AD5'); for (let i = 0; i < 12; i++) bulb(g, e, F.pt(U(0.25, 4.3) + 0.15 + i * 4 / 11, 2.98), 0.055, neon[i % 3], neon[i % 3]);
      { const m = F.pt(U(4.85, 0.9) + 0.45, 1.75), p = [m[0], m[1] + 0.1]; limb(g, [[p[0] - 0.22, p[1] + 0.55], [p[0] + 0.02, p[1] - 0.55]], 0.24, C.steel); form(g, oval(p[0] + 0.08, p[1] - 0.95, 0.42, 0.44), C.steel, { off: [-0.1, -0.1] }); for (const k of [-0.2, 0, 0.2]) { line(g, [[p[0] - 0.24, p[1] - 0.95 + k], [p[0] + 0.4, p[1] - 0.95 + k]], FINE); line(g, [[p[0] + 0.08 + k, p[1] - 1.3], [p[0] + 0.08 + k, p[1] - 0.6]], FINE); } limb(g, [[p[0] - 0.28, p[1] - 0.52], [p[0] + 0.36, p[1] - 0.44]], 0.13, C.yellow); }
    }]],

    // ---- the cinema: a lit marquee with bulbs, posters and a reel of film on top ----
    cinema: [[5.6], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 4, c = [PAINT.peach, PAINT.butter, PAINT.rose, PAINT.cream][o.c], red = '#C7404A', y1 = d - 0.4, F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0);
      for (const W of [S, F]) { W.rect(0, 0, W.len, h, c); W.rect(0, 0, W.len, 0.25, red, FINE); W.rect(0, h - 0.3, W.len, 0.16, red, FINE); } for (let i = 0; i < 3; i++) { const u = 0.5 + i * (S.len - 1.0 - 0.8) / 2; S.rect(u, 0.6, 0.8, 1.25, C.yellow, IN); S.rect(u + 0.08, 0.68, 0.64, 1.09, [C.teal, C.navy, ROSE][i], FINE); disc(S, u + 0.4, 1.35, 0.2, [C.yellow, C.tomato, C.ivory][i]); S.rect(u + 0.16, 0.78, 0.48, 0.12, C.ivory, FINE); }
      flatRoof(G, 0, 0, w, y1, h, c, 0.28); ac(G, 0.6, 0.6, h + 0.05, 1.1);
      const m = w / 2; F.shape([[m - 1.5, 2.3, 1], [m - 1.5, 4.2, 1], [m - 1.05, 4.2, 1], [m - 1.05, 4.75, 1], [m + 1.05, 4.75, 1], [m + 1.05, 4.2, 1], [m + 1.5, 4.2, 1], [m + 1.5, 2.3, 1]], red); for (const u of [m - 1.25, m + 1.1]) F.rect(u, 2.4, 0.15, 1.75, C.yellow, FINE);
      { const cu = m, cv = 4.0; disc(F, cu, cv, 0.62, C.steel, IN); for (let i = 0; i < 5; i++) disc(F, cu + Math.cos(i * TAU / 5 + 0.3) * 0.36, cv + Math.sin(i * TAU / 5 + 0.3) * 0.36, 0.14, DARK); disc(F, cu, cv, 0.09, DARK); }
      F.rect(0.5, 0, w - 1, 1.62, '#6B3048', IN); F.light(F.quad(0.5, 0, w - 1, 1.62), '#FFC463'); for (let i = 0; i < 4; i++) { const u = [0.62, 1.4, w - 2.1, w - 1.32][i]; F.rect(u, 0.35, 0.62, 1.05, C.ivory, FINE); F.rect(u + 0.06, 0.41, 0.5, 0.93, [BLUE, C.mango, C.leaf, C.tomato][i], FINE); disc(F, u + 0.31, 0.98, 0.16, C.ivory); } doors(F, m - 0.6, 1.2, 1.4, '#FFE3A0', red);
      G.box(0.35, y1, 1.62, w - 0.35, d + 0.35, 2.42, C.ivory); const M = G.wall('front', 0.35, w - 0.35, d + 0.35, 1.62); board(M, e, 0.18, 0.14, M.len - 0.36, 0.52, SG('PAWAGAM'), red, '#FFE9A8', '#FFE9A8'); const MS = G.wall('side', y1, d + 0.35, w - 0.35, 1.62); for (const W of [M, MS]) { const k = Math.max(2, Math.round(W.len / 0.36)); for (let i = 0; i < k; i++) for (const v of [0.07, 0.73]) bulb(g, e, W.pt((i + 0.5) * W.len / k, v), 0.05, (i % 2) ? C.yellow : C.mango, '#FFE39A'); }
    }]],

    // ---- bowling: a rounded roof with a giant pin and ball ----
    bowling: [[5.0], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 2.5, c = [PAINT.blue, PAINT.mint, PAINT.cream, PAINT.peach][o.c], acc = [C.tomato, C.navy, C.teal, C.tomato][o.c], roof = snowy ? SNOW : [BLUE, C.forest, C.navy, C.terra][o.c], [F, S] = walls(G, w, d, h, c, acc), n = 10, top = 1.05, arc = t => [d * t, h + Math.sin(Math.PI * t) * top];
      poly(g, Array.from({ length: n + 1 }, (_, i) => { const q = arc(i / n); return G.p(w, q[0], q[1]); }), G.shade('side', c)); for (let i = 0; i < 3; i++) { const u = S.len * (i + 0.5) / 3; S.window(u - 0.28, 0.85, 0.56, 0.8, { frame: C.ivory, off: i === 1 }); } S.rect(0, 2.05, S.len, 0.16, acc, FINE); disc(S, S.len / 2, h + 0.42, 0.3, acc); 
      for (let i = 0; i < n; i++) { const a = arc(i / n), b = arc((i + 1) / n), t = tones(roof), k = i / n; const q = [G.p(-0.12, a[0], a[1]), G.p(w + 0.12, a[0], a[1]), G.p(w + 0.12, b[0], b[1]), G.p(-0.12, b[0], b[1])]; poly(g, q, G.L ? (k < 0.62 ? t[0] : t[1]) : k < 0.62 ? t[0] : t[2], 0); K.stroke(g, 0.012, G.L ? (k < 0.62 ? t[0] : t[1]) : k < 0.62 ? t[0] : t[2]); }
      { const P = (x, k) => { const q = arc(k); return G.p(x, q[0], q[1]); }, side = x => Array.from({ length: n + 1 }, (_, i) => P(x, i / n)); for (let i = 1; i < 8; i++) line(g, side(i * w / 8), FINE, mix(G.shade('front', roof), INK, 0.35)); line(g, side(-0.12).slice(0), IN); line(g, side(w + 0.12), IN * 1.6); line(g, [P(-0.12, 1), P(w + 0.12, 1)], IN); line(g, [P(-0.12, 0), P(w + 0.12, 0)], IN); }
      const U = (x, l) => (G.L ? x : w - x - l); glassWall(F, U(0.3, 2.3), 0.4, 2.3, 1.15, 4, 1, { lit: 99, seed: 2 }); for (let i = 0; i < 3; i++) { const u = U(0.3, 2.3) + 0.45 + i * 0.7, pin = [[u - 0.09, 0.45], [u - 0.13, 0.7], [u - 0.05, 0.95], [u - 0.09, 1.12], [u, 1.25], [u + 0.09, 1.12], [u + 0.05, 0.95], [u + 0.13, 0.7], [u + 0.09, 0.45]]; F.shape(pin, C.ivory, FINE, true); F.rect(u - 0.055, 0.92, 0.11, 0.05, C.tomato, 0); } doors(F, U(3.0, 0.9), 0.9, 1.45, GLASS, acc); F.window(U(4.4, 0.95), 0.55, 0.95, 0.85, { frame: acc });
      G.box(0.4, d, 1.7, w - 1.2, d + 0.12, 2.42, acc); board(G.wall('front', 0.4, w - 1.2, d + 0.12, 1.7), e, 0.05, 0.05, w - 1.7, 0.62, SG('BOWLING'), null);
      { const q = G.p(w - 0.95, d * 0.62, h + 0.75), x = q[0], y = q[1]; form(g, oval(x + 0.62, y - 0.32, 0.44, 0.44), acc === C.navy ? C.tomato : C.navy, { off: [-0.12, -0.12] }); for (const [a, b] of [[0.55, -0.48], [0.7, -0.5], [0.63, -0.36]]) poly(g, oval(x + a, y + b, 0.045, 0.045), INK, 0, true); form(g, [[x - 0.24, y + 0.05], [x - 0.36, y - 0.5], [x - 0.14, y - 1.05], [x - 0.22, y - 1.4], [x, y - 1.7], [x + 0.22, y - 1.4], [x + 0.14, y - 1.05], [x + 0.36, y - 0.5], [x + 0.24, y + 0.05]], C.ivory, { off: [-0.09, -0.05] }); for (const v of [-0.98, -1.12]) line(g, [[x - 0.15, y + v], [x, y + v + 0.05], [x + 0.15, y + v]], 0.07, C.tomato); }
    }]],

    // ---- the spa: a calm pavilion with a two-tier roof, timber screens and a stone path ----
    spa: [[4.6], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), f = 0.22, y1 = d - 0.8, h = f + 1.75, c = [PAINT.cream, PAINT.sand, PAINT.mint, PAINT.cream][o.c], wood = C.timber, dk = mix(C.timber, INK, 0.25), roof = snowy ? SNOW : ['#5E8C74', '#A8694A', '#4F7F86', '#5E8C74'][o.c];
      G.box(0, 0, 0, w, d, f, PAVE, FINE); const F = G.wall('front', 0.2, w - 0.2, y1, f), S = G.wall('side', 0.1, y1, w - 0.2, f); for (const W of [S, F]) { W.rect(0, 0, W.len, 1.75, c); W.shadow(0, 1.35, W.len, 0.4); }
      const screen = (W, u, a) => { W.rect(u, 0.12, a, 1.3, '#FFE3A0', IN, true); W.light(W.quad(u, 0.12, a, 1.3), '#FFD08A'); const n = Math.round(a / 0.16); for (let i = 0; i <= n; i++) W.line(u + i * a / n, 0.12, u + i * a / n, 1.42, 0.035, W.c(wood)); for (const v of [0.12, 0.77, 1.42]) W.line(u, v, u + a, v, 0.05, W.c(dk)); };
      screen(F, 0.3, 1.45); screen(F, F.len - 1.75, 1.45); screen(S, S.len / 2 - 0.65, 1.3); F.rect(F.len / 2 - 0.5, 0, 1.0, 1.42, dk); F.rect(F.len / 2 - 0.42, 0, 0.84, 1.34, '#7FB7A8', FINE); F.light(F.quad(F.len / 2 - 0.42, 0, 0.84, 1.34), '#FFD08A'); F.line(F.len / 2, 0, F.len / 2, 1.34, FINE);
      for (const x of [0.12, w * 0.33, w * 0.67, w - 0.22]) G.box(x, d - 0.42, f, x + 0.1, d - 0.32, h, dk, FINE);
      hip(G, { x0: 0.05, x1: w - 0.05, y0: 0, y1: d - 0.25, ze: h, zr: h + 1.25, ov: 0.25, col: roof, rows: 4, seed: 23, tiles: 17, trim: wood }); const a = w * 0.3, b = w * 0.7, y0 = d * 0.24, y2 = d * 0.62, z = h + 1.0; G.box(a, y0, z - 0.35, b, y2, z + 0.35, c, FINE); const T = G.wall('front', a, b, y2, z - 0.35); for (let i = 0; i < 5; i++) { T.rect(0.18 + i * (T.len - 0.36) / 5, 0.28, (T.len - 0.36) / 5 - 0.08, 0.3, '#FFE3A0', FINE, true); T.light(T.quad(0.18 + i * (T.len - 0.36) / 5, 0.28, (T.len - 0.36) / 5 - 0.08, 0.3)); }
      hip(G, { x0: a, x1: b, y0, y1: y2, ze: z + 0.35, zr: z + 1.2, ov: 0.28, col: roof, rows: 3, seed: 29, tiles: 9, trim: wood });
      const N = G.wall('front', w / 2 - 0.85, w / 2 + 0.85, d + 0.02, h - 0.08); board(N, e, 0, 0, 1.7, 0.5, SG('SPA'), dk, '#F2E9C8', '#FFE9A8'); { const p = at(G, 0.75, d - 0.12), q = iso(...p, f + 0.3); cyl(g, ...p, f, f + 0.3, 0.26, C.steel, { top: '#6EC3DB' }); form(g, oval(q[0], q[1] - 0.05, 0.09, 0.07), C.rose, { w: FINE, off: [-0.02, -0.02] }); } plant(g, ...at(G, w - 0.7, d - 0.15), f, 3, 1.3); plant(g, ...at(G, w - 1.15, d - 0.15), f, 4, 1.1);
    }]],

    // ---- offices: a glass tower with a lobby; or a stone one with tall fins and a lower wing ----
    office: [[12.2, 12.0], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 11.4, c = [mix(C.sky, C.navy, 0.2), '#7FB7C9', '#8FA9D6', '#9CC4B8'][o.c], fr = [C.navy, C.ivory, C.navy, C.forest][o.c], F = G.wall('front', 0, w, d, 0), S = G.wall('side', 0, d, w, 0);
      for (const [W, s] of [[S, 5], [F, 2]]) { W.rect(0, 0, W.len, h, fr); glassWall(W, 0.14, 2.1, W.len - 0.28, h - 2.4, Math.max(3, Math.round(W.len / 0.85)), 7, { c, seed: s + o.v, lit: 48 }); for (let i = 1; i < 7; i++) W.rect(0.05, 2.1 + i * (h - 2.4) / 7 - 0.06, W.len - 0.1, 0.12, C.ivory, FINE); W.rect(0.14, 0.12, W.len - 0.28, 1.65, GLASS, FINE); W.light(W.quad(0.14, 0.12, W.len - 0.28, 1.65), '#FFD58A'); const n = Math.round(W.len / 1.1); for (let i = 1; i < n; i++) W.rect(i * W.len / n - 0.07, 0, 0.14, 1.85, C.ivory, FINE); }
      flatRoof(G, 0, 0, w, d, h, C.ivory, 0.35); G.box(w * 0.22, d * 0.25, h + 0.05, w * 0.72, d * 0.52, h + 0.8, C.steel, FINE); ac(G, w * 0.25, d * 0.62, h + 0.05, 1.2); ac(G, w * 0.55, d * 0.62, h + 0.05, 1.2); doors(F, w / 2 - 0.55, 1.1, 1.5); G.box(w / 2 - 1.0, d, 1.65, w / 2 + 1.0, d + 0.5, 1.78, fr);
      board(G.wall('front', 0.3, w - 0.3, d + 0.03, h - 0.75), e, 0, 0, w - 0.6, 0.8, SG('MENARA'), [C.tomato, C.teal, C.mango, C.navy][o.c]); topiary(G, 0.45, d + 0.12); topiary(G, w - 0.45, d + 0.12);
    }, (g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 11.2, h1 = 5.4, dy = d * 0.42, c = [PAINT.sand, PAINT.cream, C.steel, PAINT.peach][o.c], acc = [C.teal, C.navy, C.mango, C.forest][o.c];
      const fins = (W, z0, z1, s) => { const n = Math.max(3, Math.round(W.len / 0.72)), a = W.len / n, m = Math.round((z1 - z0) / 1.45); for (let i = 0; i < n; i++) { W.rect(i * a + 0.14, z0, a - 0.28, z1 - z0, GLASS, FINE); for (let r = 0; r < m; r++) { const k = hash(s * 31 + i * 7 + r * 13); if (k % 100 < 50) W.light(W.quad(i * a + 0.14, z0 + r * (z1 - z0) / m + 0.1, a - 0.28, (z1 - z0) / m - 0.2)); W.rect(i * a + 0.14, z0 + r * (z1 - z0) / m - 0.06, a - 0.28, 0.12, acc, FINE); } } };
      { const S = G.wall('side', 0, dy, w, 0); G.box(0, 0, 0, w, dy, h, c); fins(S, 1.0, h - 0.5, 4 + o.v); fins(G.wall('front', 0, w, dy, 0), h1 + 0.6, h - 0.5, 6 + o.v); flatRoof(G, 0, 0, w, dy, h, c, 0.32); G.box(w * 0.3, dy * 0.25, h + 0.05, w * 0.75, dy * 0.65, h + 0.75, C.steel, FINE); }
      G.box(0, dy, 0, w, d, h1, c); const F = G.wall('front', 0, w, d, 0), S = G.wall('side', dy, d, w, 0); fins(S, 1.0, h1 - 0.45, 8 + o.v); fins(F, 2.2, h1 - 0.45, 9 + o.v); flatRoof(G, 0, dy, w, d, h1, c, 0.28, '#B9D98A'); for (const [x, y] of [[0.8, dy + 1.2], [w - 0.9, dy + 2.2], [1, d - 1]]) plant(g, ...at(G, x, y), h1 + 0.08, 3, 1.5); umbrella(G, w - 1.1, d - 1.2, h1 + 0.08, acc);
      F.rect(0.2, 0.05, w - 0.4, 1.7, GLASS, FINE); F.light(F.quad(0.2, 0.05, w - 0.4, 1.7), '#FFD58A'); doors(F, w / 2 - 0.55, 1.1, 1.45, GLASS, acc); board(G.wall('front', 0.25, w - 0.25, d + 0.04, 1.75), e, 0, 0, w - 0.5, 0.55, SG('MENARA'), acc); topiary(G, 0.4, d + 0.12); topiary(G, w - 0.4, d + 0.12);
    }]],

    // ---- the tech hub: stacked boxes, each turned a little out, a screen and a roof garden ----
    techhub: [[9.4], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), acc = [C.teal, C.mango, PLUM, BLUE][o.c], lv = [[0, 0, w, d, 0, 2.3, C.ivory], [0, 0, w, d * 0.8, 2.3, 4.6, C.steel], [0, 0, w * 0.96, d * 0.58, 4.6, 6.9, C.ivory], [0, 0, w * 0.92, d * 0.34, 6.9, 8.6, C.steel]];
      // (drawn from the ground up: each box stands back from the one below)
      lv.forEach(([x0, y0, x1, y1, z0, z1, c], i) => {
        G.box(x0, y0, z0, x1, y1, z1, c); const F = G.wall('front', x0, x1, y1, z0), S = G.wall('side', y0, y1, x1, z0), H = z1 - z0;
        glassWall(S, 0.2, 0.45, S.len - 0.4, H - 0.85, Math.max(2, Math.round(S.len / 0.8)), 2, { c: i % 2 ? mix(C.teal, C.sky, 0.5) : GLASS, seed: i * 3 + o.v, lit: 66 }); if (i) glassWall(F, 0.2, 0.45, F.len - 0.4, H - 0.85, 4, 2, { c: i % 2 ? mix(C.teal, C.sky, 0.5) : GLASS, seed: i * 5 + o.v, lit: 66 }); for (const W of [F, S]) W.rect(0, H - 0.24, W.len, 0.16, acc, FINE);
        flatRoof(G, x0, y0, x1, y1, z1, c, 0.22, i < 3 ? '#B9D98A' : undefined); const ny = lv[i + 1] ? lv[i + 1][3] : 0; if (i < 3) { plant(g, ...at(G, 0.7, (ny + y1) / 2 + 0.2), z1 + 0.06, i + 2, 1.5); plant(g, ...at(G, x1 - 1.7, (ny + y1) / 2), z1 + 0.06, 7, 1.5); if (i !== 1) umbrella(G, x1 - 0.85, (ny + y1) / 2 + 0.25, z1 + 0.06, [acc, C.yellow, C.tomato][i], 0.95); }
      });
      const z = 8.65, x = w * 0.45, y = d * 0.17; { const p = G.p(x, y, z); line(g, [p, [p[0], p[1] - 0.6]], 0.08); form(g, [[p[0] - 0.42, p[1] - 0.95], [p[0] - 0.1, p[1] - 0.45], [p[0] + 0.45, p[1] - 0.55], [p[0] + 0.1, p[1] - 0.72]], C.ivory, { off: [-0.05, -0.05] }); line(g, [[p[0] + 0.05, p[1] - 0.7], [p[0] + 0.22, p[1] - 1.05]], 0.05); bulb(g, e, [p[0] + 0.24, p[1] - 1.1], 0.06, C.tomato, '#FF6A50'); }
      const F = G.wall('front', 0, w, d, 0); F.rect(0.2, 0, w - 0.4, 1.5, GLASS, FINE); F.light(F.quad(0.2, 0, w - 0.4, 1.5), '#CFF0E4'); for (let i = 1; i < 5; i++) F.line(0.2 + i * (w - 0.4) / 5, 0, 0.2 + i * (w - 0.4) / 5, 1.5, FINE); doors(F, w / 2 - 0.5, 1.0, 1.35, C.sky, acc); board(G.wall('front', 0.3, w - 0.3, d + 0.03, 1.5), e, 0, 0, w - 0.6, 0.6, 'TECH HUB', DARK, '#9FF0E0', '#9FF0E0');
    }]],

    // ---- the bank: a stone front with columns, a gable with a coin and a cash machine ----
    bank: [[4.9], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 3.3, c = [PAINT.cream, C.steel, PAINT.sand, PAINT.cream][o.c], acc = [C.navy, C.forest, '#8A3550', C.teal][o.c], y1 = d - 0.7, f = 0.3, F = G.wall('front', 0, w, y1, f), S = G.wall('side', 0, y1, w, f), U = (x, l) => (G.L ? x : w - x - l);
      G.box(-0.02, 0, 0, w + 0.02, d, f, C.steel, FINE); for (const W of [S, F]) { W.rect(0, 0, W.len, h - f, c); W.rect(0, 0, W.len, 0.35, mix(c, INK, 0.14), FINE); for (let i = 1; i < 4; i++) W.line(0, i * 0.62, W.len, i * 0.62, FINE, mix(W.c(c), INK, 0.22)); } for (const k of [0.28, 0.72]) S.window(S.len * k - 0.27, 0.8, 0.54, 1.2, { frame: C.ivory, arch: true });
      doors(F, w / 2 - 0.42, 0.84, 1.55, GLASS, acc); F.window(U(0.35, 0.5), 0.75, 0.5, 1.1, { frame: C.ivory }); F.rect(U(w - 0.9, 0.55), 0.45, 0.55, 1.05, acc, FINE); F.rect(U(w - 0.9, 0.55) + 0.1, 0.95, 0.35, 0.3, C.sky, FINE); F.light(F.quad(U(w - 0.9, 0.55) + 0.1, 0.95, 0.35, 0.3), '#9FF0E0'); F.rect(U(w - 0.9, 0.55) + 0.1, 0.68, 0.35, 0.1, C.ivory, FINE);
      flatRoof(G, 0, 0, w, y1, h, c, 0.26); ac(G, 0.6, 0.6, h + 0.03); const n = w > 3.5 ? 4 : 3; for (let i = 0; i < n; i++) { const x = 0.3 + i * (w - 0.6) / (n - 1), q = at(G, x, d - 0.24); G.box(x - 0.2, d - 0.44, f, x + 0.2, d - 0.04, f + 0.12, C.ivory, FINE); cyl(g, ...q, f + 0.12, h - 0.42, 0.14, C.ivory); G.box(x - 0.2, d - 0.44, h - 0.42, x + 0.2, d - 0.04, h - 0.3, C.ivory, FINE); }
      G.box(-0.08, y1 - 0.05, h - 0.3, w + 0.08, d + 0.04, h + 0.28, c); board(G.wall('front', 0.2, w - 0.2, d + 0.04, h - 0.26), e, 0, 0, w - 0.4, 0.48, SG('BANK'), acc); const P = G.wall('front', -0.1, w + 0.1, d + 0.04, h + 0.28), W = P.len; for (const [x, face] of [[-0.1, 'top'], [w + 0.1, 'side']]) poly(g, [G.p(x, y1, h + 0.28), G.p(w / 2, y1, h + 1.35), G.p(w / 2, d + 0.04, h + 1.35), G.p(x, d + 0.04, h + 0.28)], G.shade(face, snowy ? SNOW : acc)); P.shape([[0, 0, 1], [W, 0, 1], [W / 2, 1.07, 1]], C.ivory); P.shape([[0.42, 0.13, 1], [W - 0.42, 0.13, 1], [W / 2, 0.86, 1]], c, FINE); disc(P, W / 2, 0.4, 0.23, C.yellow); P.rect(W / 2 - 0.035, 0.27, 0.07, 0.26, C.mango, 0);
      for (let i = 0; i < 2; i++) G.box(w / 2 - 0.8, d + i * 0.16, 0, w / 2 + 0.8, d + (i + 1) * 0.16, f - 0.1 * (i + 1), C.ivory, FINE);
    }]],

    // ---- the stock exchange: columns, a board of rising prices and a golden bull ----
    bursa: [[5.6], [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), h = 4.7, y1 = d - 0.6, f = 0.3, c = PAINT.cream, acc = C.navy, F = G.wall('front', 0, w, y1, f), S = G.wall('side', 0, y1, w, f); G.box(-0.02, 0, 0, w + 0.02, d, f, C.steel, FINE);
      for (const [W, k] of [[S, 3], [F, 6]]) { W.rect(0, 0, W.len, h - f, c); glassWall(W, 0.2, 0.3, W.len - 0.4, 1.7, k, 2, { lit: 80, seed: k }); W.rect(0, 2.15, W.len, 0.14, acc, FINE); }
      S.rect(0.3, 2.5, S.len - 0.6, 1.3, DARK); S.light(S.quad(0.3, 2.5, S.len - 0.6, 1.3), '#2B4A40'); for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const u = 0.45 + i * (S.len - 0.9) / 4, v = 2.62 + r * 0.29, up = (r * 3 + i) % 4, q = S.quad(u, v, 0.42, 0.1); poly(g, q, up ? '#6FE09A' : '#FF7A66', 0); S.light(q, up ? '#6FE09A' : '#FF7A66'); }
      flatRoof(G, 0, 0, w, y1, h, c, 0.3); ac(G, 0.7, 0.6, h + 0.05, 1.1); ac(G, w - 1.9, 0.6, h + 0.05, 1.1); doors(F, w / 2 - 0.6, 1.2, 1.5, GLASS, acc);
      for (let i = 0; i < 6; i++) { const x = 0.35 + i * (w - 0.7) / 5; G.box(x - 0.15, d - 0.36, f, x + 0.15, d - 0.06, 2.3, C.ivory); } G.box(-0.06, y1 - 0.02, 2.3, w + 0.06, d, 4.75, acc);
      const N = G.wall('front', 0, w, d, 2.3), a = 0.25, W = w - 0.5; N.rect(a, 0.78, W, 1.45, '#22343C', FINE); N.light(N.quad(a, 0.78, W, 1.45), '#1E3A38'); const pts = Array.from({ length: 13 }, (_, i) => [a + 0.2 + i * (W - 0.4) / 12, 0.98 + i * 0.065 + [0, 0.16, 0.05, 0.2, 0.1][i % 5]]); for (let i = 0; i < 12; i++) { const q = N.quad(pts[i][0], 0.86, (W - 0.4) / 12 * 0.6, (pts[i][1] - 0.86) * 0.62); poly(g, q, i % 4 === 2 ? '#C9604F' : '#3E8A66', 0); N.light(q, i % 4 === 2 ? '#C9604F' : '#3E8A66'); } const L = pts.map(q => N.pt(...q)); line(g, L, 0.08, '#8CF0B0'); if (e) line(e, L, 0.09, '#8CF0B0'); board(N, e, 0.25, 0.12, W, 0.55, SG('BURSA'), null, '#FFE9A8');
      { G.box(w - 1.25, d + 0.02, 0, w - 0.3, d + 0.42, 0.3, C.ivory, FINE); const x = G.p(w - 0.77, d + 0.22, 0.3)[0], y = G.p(w - 0.77, d + 0.22, 0.3)[1], au = C.yellow; for (const k of [-0.3, -0.14, 0.18, 0.32]) limb(g, [[x + k, y - 0.25], [x + k, y + 0.02]], 0.1, mix(au, INK, 0.12)); form(g, [[x - 0.44, y - 0.4], [x - 0.35, y - 0.62], [x + 0.05, y - 0.58], [x + 0.35, y - 0.55], [x + 0.42, y - 0.32], [x + 0.1, y - 0.2], [x - 0.35, y - 0.22]], au, { off: [-0.05, -0.06] }); form(g, oval(x - 0.48, y - 0.42, 0.15, 0.14), au, { off: [-0.03, -0.03] }); for (const s of [-1, 1]) line(g, [[x - 0.48 + s * 0.08, y - 0.54], [x - 0.48 + s * 0.2, y - 0.64], [x - 0.48 + s * 0.17, y - 0.74]], 0.05, C.ivory); }
      for (let i = 0; i < 2; i++) G.box(w / 2 - 1.2, d + i * 0.16, 0, w / 2 + 1.2, d + (i + 1) * 0.16, f - 0.1 * (i + 1), C.ivory, FINE);
    }]],
  };
  const DUSK = '#54366B';
  // The ground floor all shophouses share: the shop set back behind a covered way with two pillars.
  function shopBase(G, w, d, rc, h1, wall, acc, o) {
    const g = G.g, S = G.wall('side', 0, rc, w, 0), F = wallE(G, 'front', 0, w, rc, 0);
    poly(g, [G.p(0, rc, 0), G.p(w, rc, 0), G.p(w, d, 0), G.p(0, d, 0)], mix(C.terra, DUSK, 0.35), FINE); F.rect(0, 0, w, h1, mix(wall, DUSK, 0.2)); shopFront(G, F, 0.4, w - 0.8, o.trade, o.v); F.shadow(0, h1 - 0.4, w, 0.4, 0.3); wares(G, w, rc, o.trade, o.v);
    S.rect(0, 0, rc, h1, wall); S.window(0.7, 0.75, 0.45, 0.75, { shutter: acc });
    for (const x of [0, w - 0.28]) { G.box(x, d - 0.28, 0, x + 0.28, d, h1, C.ivory); G.wall('front', x, x + 0.28, d, 0).rect(0, 0, 0.28, 0.35, acc, FINE); G.wall('side', d - 0.28, d, x + 0.28, 0).rect(0, 0, 0.28, 0.35, acc, FINE); }
  }

  // ---------------- What stands on open places (added to the street things) ----------------
  function table(g, x, y, z, v) { const c = (a, b, r, col, o) => cyl(g, x, y, z + a, z + b, r, col, o); c(0, 0.5, 0.05, C.steel); c(0.5, 0.57, 0.27, C.ivory); const p = iso(x, y, z + 0.57), k = [C.mango, C.leaf, C.tomato][v % 3]; cyl(g, x - 0.1, y + 0.05, z + 0.57, z + 0.72, 0.045, C.mango, { top: C.ivory }); poly(g, oval(p[0] + 0.12, p[1] - 0.02, 0.13, 0.07), C.ivory, FINE, true); poly(g, oval(p[0] + 0.12, p[1] - 0.05, 0.07, 0.045), k, FINE, true); }
  const post = (G, x, y, h, c = C.ivory, t = 0.035) => G.box(x - t, y - t, 0, x + t, y + t, h, c, FINE);
  const net = (g, a, b, c, d, n = 6) => { g.save(); g.globalAlpha *= 0.75; const L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; for (let i = 1; i < n; i++) { line(g, [L(a, b, i / n), L(d, c, i / n)], 0.014, C.ivory); line(g, [L(a, d, i / n), L(b, c, i / n)], 0.014, C.ivory); } g.restore(); };
  const FLAG = { my: (g, P) => { for (let i = 0; i < 8; i++) poly(g, [P(0, i / 8), P(1, i / 8), P(1, (i + 1) / 8), P(0, (i + 1) / 8)], i % 2 ? C.ivory : C.tomato, 0); poly(g, [P(0, 0), P(0.5, 0), P(0.5, 0.5), P(0, 0.5)], C.navy, 0); const m = P(0.24, 0.25); poly(g, oval(m[0], m[1], 0.09, 0.09), C.yellow, 0, true); } };
  Object.assign(ST.ART, {
    stool: [[-0.4, -0.7, 0.6, 0.3], g => LES.IsoPeople.SEAT.stool(g)],
    table: [[-0.6, -1.1, 0.6, 0.35], (g, e, o) => table(g, 0, 0, 0, o.v)],
    // goals, seen from their near side: 'x' = the goal faces along x (its line runs along y)
    goal: [[-1.3, -1.8, 1.3, 1.0], (g, e, o) => { const k = o.k || 0.8, h = 0.95, s = o.v ? -1 : 1, p = (x, y, z) => iso(x, y, z), bx = -s * 0.42; const A = p(0, -k, 0), B1 = p(0, k, 0), A1 = p(0, -k, h), B2 = p(0, k, h), a = p(bx, -k, 0), b = p(bx, k, 0); for (const q of [[a, b, B2, A1], [A, a, A1], [B1, b, B2]]) K.glass(g, q); net(g, a, b, B2, A1, 9); net(g, A, a, A1, A1, 4); net(g, B1, b, B2, B2, 4); line(g, [a, b], 0.03); for (const q of [[a, A1], [b, B2]]) line(g, q, 0.03); for (const q of [[A, A1], [B1, B2], [A1, B2]]) { line(g, q, 0.11); line(g, q, 0.065, C.ivory); } }],
    // a basketball hoop; v 0 looks along +x (its back to the street on the left), v 1 the other way
    hoop: [[-1.3, -2.8, 1.3, 0.8], (g, e, o) => { const s = o.v ? -1 : 1, P = (x, y, z) => iso(x * s, y, z), q = (y0, y1, z0, z1) => [P(0.22, y0, z0), P(0.22, y1, z0), P(0.22, y1, z1), P(0.22, y0, z1)]; const ringAt = () => { const r = Array.from({ length: 13 }, (_, i) => P(0.42 + Math.cos(i / 12 * TAU) * 0.18, Math.sin(i / 12 * TAU) * 0.18, 1.55)); for (let i = 0; i < 6; i++) line(g, [r[i * 2], P(0.42 + Math.cos(i / 6 * TAU) * 0.1, Math.sin(i / 6 * TAU) * 0.1, 1.25)], 0.02, C.ivory); line(g, r, 0.075); line(g, r, 0.045, C.mango); }, pole = () => { cyl(g, 0, 0, 0, 0.12, 0.14, C.steel); limb(g, [P(0, 0, 0.1), P(0, 0, 1.75), P(0.2, 0, 1.85)], 0.08, C.steel); }, face = () => { poly(g, q(-0.46, 0.46, 1.45, 2.15), C.ivory, IN); if (s > 0) poly(g, q(-0.17, 0.17, 1.55, 1.85), null, 0.05); }; if (s > 0) { pole(); face(); ringAt(); } else { ringAt(); face(); pole(); } }],
    flagpole: [[-0.5, -4.4, 1.7, 0.3], (g, e, o) => { cyl(g, 0, 0, 0, 0.18, 0.2, C.steel); limb(g, [[0, -0.15], [0, -4.0]], 0.05, C.ivory); poly(g, oval(0, -4.08, 0.08, 0.08), C.yellow, FINE, true); const wave = t => Math.sin(t * 5) * 0.06, P = (u, v) => [0.05 + u * 1.35, -3.9 + v * 0.8 + wave(u)]; const rim = []; for (let i = 0; i <= 8; i++) rim.push(P(i / 8, 0)); for (let i = 8; i >= 0; i--) rim.push(P(i / 8, 1)); g.save(); trace(g, rim); g.clip(); g.fillStyle = o.col === 'my' ? C.ivory : [C.teal, C.mango, C.tomato][o.v % 3]; g.fill(); if (o.col === 'my') FLAG.my(g, P); g.restore(); line(g, rim.concat([rim[0]]), IN); }],
    stand: [[-3.4, -4.2, 3.4, 2.4], (g, e, o) => { // a small covered grandstand with people-coloured seats
      const G = frame(g, e, 'L'), a = -2.1, b = 2.1; for (let i = 2; i >= 0; i--) { const y1 = 0.4 - i * 0.26, z = 0.3 + i * 0.32; G.box(a, -0.4, 0, b, y1, z, i % 2 ? C.steel : C.ivory, FINE); for (let k = 0; k < 13; k++) { const x = a + 0.2 + k * 0.31; if (hash(k * 7 + i * 31) % 5) G.box(x, y1 - 0.2, z, x + 0.18, y1 - 0.06, z + 0.13, [C.tomato, C.teal, C.yellow, BLUE][(k + i) % 4], FINE); } } for (const x of [a + 0.08, 0, b - 0.08]) G.box(x - 0.05, -0.4, 0.9, x + 0.05, -0.3, 2.15, C.ivory, FINE); G.box(a - 0.15, -0.45, 2.15, b + 0.15, 0.55, 2.28, snowy ? SNOW : BLUE); }],
    flood: [[-0.8, -4.7, 0.8, 0.3], (g, e) => { cyl(g, 0, 0, 0, 0.15, 0.13, C.steel); limb(g, [[0, -0.1], [0, -3.9]], 0.07, C.steel); form(g, [[-0.5, -3.85, 1], [0.5, -3.85, 1], [0.5, -4.5, 1], [-0.5, -4.5, 1]], DARK, { off: [0, 0] }); for (let i = 0; i < 6; i++) { const p = [-0.32 + (i % 3) * 0.32, -4.33 + Math.floor(i / 3) * 0.32]; bulb(g, e, p, 0.11, '#FFF3C0', '#FFF6D8'); } }],
    swings: [[-1.4, -2.3, 1.4, 1.0], g => { const G = frame(g, null, 'L'), h = 1.5, L = (a, b, w, c) => { line(g, [a, b], w + 0.04); line(g, [a, b], w, c); }; for (const x of [-0.95, 0.95]) for (const y of [-0.35]) L(G.p(x, y, 0), G.p(x, 0, h), 0.055, C.tomato); L(G.p(-0.95, 0, h), G.p(0.95, 0, h), 0.06, C.tomato); [[-0.45, 0.12, C.yellow], [0.4, -0.1, C.teal]].forEach(([x, s, c]) => { for (const k of [-0.14, 0.14]) line(g, [G.p(x + k, 0, h), G.p(x + k, s, 0.42)], FINE); G.box(x - 0.2, s - 0.08, 0.38, x + 0.2, s + 0.08, 0.44, c, FINE); }); for (const x of [-0.95, 0.95]) L(G.p(x, 0.35, 0), G.p(x, 0, h), 0.055, C.tomato); }],
    slide: [[-1.7, -3.1, 1.7, 1.1], g => { const G = frame(g, null, 'L'); for (const [x, y] of [[-0.95, -0.25], [-0.45, -0.25], [-0.95, 0.25], [-0.45, 0.25]]) post(G, x, y, 1.75, BLUE, 0.045); G.box(-1.0, -0.3, 0.9, -0.4, 0.3, 0.98, C.yellow, FINE); for (let i = 0; i < 4; i++) line(g, [G.p(-1.0, -0.2, 0.2 + i * 0.2), G.p(-1.0, 0.2, 0.2 + i * 0.2)], 0.04, C.ivory); const f = t => 0.95 * (1 - t) * (1 - t * 0.35), E = (y, d) => Array.from({ length: 9 }, (_, i) => G.p(-0.4 + i / 8 * 1.4, y, f(i / 8) + 0.06 + d)); poly(g, E(-0.22, 0).concat(E(0.22, 0).reverse()), C.mango); poly(g, E(0.22, 0.16).concat(E(0.22, -0.05).reverse()), tones(C.mango)[1]); const r = (x, y) => G.p(x, y, 1.75), t = G.p(-0.7, 0, 2.2); poly(g, [r(-1.08, 0.38), r(-0.32, 0.38), t], tones(C.tomato)[1]); poly(g, [r(-0.32, 0.38), r(-0.32, -0.38), t], tones(C.tomato)[2]); }],
    seesaw: [[-1.3, -1.4, 1.3, 1.0], g => { const G = frame(g, null, 'L'); G.box(-0.12, -0.12, 0, 0.12, 0.12, 0.34, BLUE, FINE); const z = x => 0.4 + x * 0.24, q = (x, y, d = 0) => G.p(x, y, z(x) + d); poly(g, [q(-0.95, -0.1), q(0.95, -0.1), q(0.95, 0.1), q(-0.95, 0.1)], C.yellow); poly(g, [q(-0.95, 0.1), q(0.95, 0.1), q(0.95, 0.1, -0.07), q(-0.95, 0.1, -0.07)], tones(C.yellow)[1], FINE); for (const x of [-0.7, 0.7]) { line(g, [q(x, -0.1, 0.22), q(x, 0.1, 0.22)], 0.06, C.tomato); for (const y of [-0.1, 0.1]) line(g, [q(x, y), q(x, y, 0.22)], 0.05, C.tomato); } }],
    climb: [[-1.3, -2.0, 1.3, 0.9], g => { const cc = [C.tomato, C.yellow, C.teal, BLUE], n = 7; const P = (a, t) => { const r = 0.95 * Math.cos(t), z = 1.15 * Math.sin(t); return iso(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75, z); }, R = [0.45, 0.95]; const bar = (p, c) => { line(g, p, 0.075, INK, true); line(g, p, 0.04, c, true); }; for (let i = 0; i < n; i++) bar([0, 0.4, 0.8, 1.2, 1.57].map(t => P(i / n * TAU, t)), cc[i % 4]); for (const t of R) { const p = Array.from({ length: 15 }, (_, i) => P(i / 14 * TAU, t)); bar(p, C.ivory); } }],
    sandpit: [[-1.4, -1.0, 1.4, 0.9], g => { const G = frame(g, null, 'L'), q = (x, y, z = 0.1) => G.p(x, y, z); G.box(-0.7, -0.6, 0, 0.7, 0.6, 0.14, C.timber, FINE); poly(g, [q(-0.6, -0.5, 0.14), q(0.6, -0.5, 0.14), q(0.6, 0.5, 0.14), q(-0.6, 0.5, 0.14)], '#F4DDB4', FINE); form(g, [[-0.32, -0.12], [-0.2, -0.34], [0.05, -0.38], [0.22, -0.12]], '#EBC98E', { w: FINE, off: [-0.04, -0.04] }); form(g, [[0.32, -0.02, 1], [0.54, -0.02, 1], [0.58, -0.22, 1], [0.28, -0.22, 1]], C.tomato, { w: FINE, off: [-0.03, 0] }); line(g, [[-0.05, -0.38], [0.0, -0.6]], 0.03); poly(g, [[0, -0.6], [0.18, -0.55], [0.01, -0.48]], C.teal, FINE); }],
    fountain: [[-1.1, -2.0, 1.1, 0.7], (g, e) => { cyl(g, 0, 0, 0, 0.25, 0.7, C.ivory, { top: '#6EC3DB' }); cyl(g, 0, 0, 0.12, 0.75, 0.09, C.ivory); cyl(g, 0, 0, 0.75, 0.86, 0.32, C.ivory, { top: '#8FD3E6' }); for (const s of [-1, -0.45, 0.45, 1]) line(g, [[0, -1.25], [s * 0.3, -1.35], [s * 0.48, -0.75]], 0.045, '#E8F6FA', true); poly(g, oval(0, -1.3, 0.07, 0.12), '#E8F6FA', 0, true); }],
    board: [[-1.7, -1.7, 1.7, 1.2], (g, e, o) => { const G = frame(g, e, 'L'), t = o.text || '', w = Math.min(2.5, 0.5 + t.length * 0.2); for (const x of [-w / 2 + 0.12, w / 2 - 0.18]) G.box(x, -0.04, 0, x + 0.07, 0.03, 0.75, C.timber, FINE); G.box(-w / 2, -0.05, 0.42, w / 2, 0.05, 0.98, C.forest, FINE); board(G.wall('front', -w / 2, w / 2, 0.05, 0.42), e, 0.04, 0.05, w - 0.08, 0.46, t, null); }],
    pin: [[-0.4, -1.9, 1.0, 0.3], g => { poly(g, oval(0, 0, 0.13, 0.065), DARK, 0, true); line(g, [[0, 0], [0, -1.6]], 0.075); line(g, [[0, 0], [0, -1.6]], 0.035, C.ivory); poly(g, [[0.02, -1.62], [0.72, -1.4], [0.02, -1.15]], C.tomato, IN); }],
    buggy: [[-1.4, -2.3, 1.4, 1.1], (g, e) => { const G = frame(g, e, 'L'), wh = x => { const p = Array.from({ length: 12 }, (_, i) => G.p(x + Math.cos(i / 12 * TAU) * 0.18, 0.42, 0.18 + Math.sin(i / 12 * TAU) * 0.18)); poly(g, p, TYRE, IN, true); }; G.box(-0.7, -0.4, 0.2, 0.75, 0.4, 0.45, C.ivory); G.box(-0.45, -0.35, 0.45, -0.1, 0.35, 0.62, C.teal, FINE); G.box(-0.55, -0.35, 0.45, -0.45, 0.35, 0.95, C.teal, FINE); G.box(0.5, -0.38, 0.45, 0.72, 0.38, 0.62, C.ivory, FINE); for (const [x, y] of [[-0.55, -0.35], [0.5, -0.35], [-0.55, 0.35], [0.5, 0.35]]) line(g, [G.p(x, y, 0.5), G.p(x, y, 1.35)], 0.045); G.box(-0.7, -0.45, 1.35, 0.62, 0.45, 1.43, C.ivory); wh(-0.45); wh(0.48); }],
    clubhouse: [[-4.4, -5.2, 4.4, 3.0], (g, e, o) => { g.save(); if (e && e !== g) e.save(); const q = iso(-2.1, -1.3); for (const c of e && e !== g ? [g, e] : [g]) c.translate(q[0], q[1]); HM.tools.snow(o.snow); snowy = !!o.snow;
      const G = frame(g, e, 'L'), w = 4.2, d = 2.6, y1 = d - 0.7, h = 1.75, F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0); G.box(0, y1, 0, w, d, 0.12, C.timber, FINE); for (const W of [S, F]) { W.rect(0, 0, W.len, h, C.ivory); W.shadow(0, h - 0.4, W.len, 0.4); } S.window(S.len / 2 - 0.4, 0.55, 0.8, 0.75, { frame: C.forest }); glassWall(F, 0.3, 0.25, 1.35, 1.15, 3, 1, { lit: 99 }); doors(F, 1.9, 0.7, 1.35, GLASS, C.forest); F.window(3.0, 0.5, 0.8, 0.8, { frame: C.forest, curtain: C.ivory }); for (const x of [0.06, 1.35, 2.75, w - 0.14]) G.box(x, d - 0.12, 0.12, x + 0.08, d - 0.04, h, C.ivory, FINE); hip(G, { x0: 0, x1: w, y0: 0, y1: d, ze: h, zr: 3.0, ov: 0.25, col: snowy ? SNOW : C.terra, rows: 4, seed: 31, tiles: 14 }); board(G.wall('front', w / 2 - 1.2, w / 2 + 1.2, d + 0.27, h - 0.28), e, 0, 0, 2.4, 0.42, SG('KELAB GOLF'), C.forest); HM.tools.snow(false); g.restore(); if (e && e !== g) e.restore(); }],
  });
  const TYRE = '#4A4048';

  // ---------------- Flat places: the ground itself (map pixels, 16 a tile) and what stands on it ----------------
  const T = 16, SIZES = { swings: [1.05, 0.45, 1.6], slide: [1.05, 0.4, 2.2], seesaw: [1, 0.2, 0.8], climb: [0.72, 0.72, 1.2], sandpit: [0.72, 0.62, 0.4], fountain: [0.75, 0.75, 1.3], board: [1.2, 0.08, 1], goal: [0.45, 0.8, 1], hoop: [0.2, 0.45, 2.3], stand: [2.15, 0.42, 2.3], flood: [0.15, 0.15, 4.5], flagpole: [0.2, 0.2, 4.2], pin: [0.1, 0.1, 1.6], buggy: [0.75, 0.45, 1.45], clubhouse: [2.15, 1.35, 3], table: [0.28, 0.28, 0.75], stool: [0.1, 0.1, 0.36], bench: [0.65, 0.3, 0.8], umbrella: [0.3, 0.3, 1.4] };
  const hoops = () => ['us', 'cn'].includes(((LES.Countries && LES.Countries.pack && LES.Countries.pack.art) || {}).style); // the small court is for basketball there
  const wide = b => b.w >= 6 && b.h >= 6;
  const pond = b => ({ x: b.x + b.w * 0.5, y: b.y + b.h * 0.68, rx: b.w * 0.2, ry: b.h * 0.13 });
  function ground(g, b, L) { // draws the marks of a place; the coloured plot is already there
    const X = b.x * T, Y = b.y * T, W = b.w * T, H = b.h * T, white = 'rgba(255,250,235,.9)', el = (x, y, a, c, f, s, lw = 1) => { g.beginPath(); g.ellipse(x, y, a, c, 0, 0, TAU); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw; g.stroke(); } }, stripe = (x, y, w, h, n, c) => { g.fillStyle = c; for (let i = 0; i < n; i += 2) g.fillRect(x + i * w / n, y, w / n, h); };
    const pitch = (x, y, w, h) => { g.strokeStyle = white; g.lineWidth = 1.4; g.strokeRect(x, y, w, h); g.beginPath(); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.stroke(); el(x + w / 2, y + h / 2, Math.min(w, h) * 0.16, Math.min(w, h) * 0.16, null, white, 1.4); const k = Math.min(h * 0.5, 40); g.strokeRect(x, y + h / 2 - k / 2, k * 0.42, k); g.strokeRect(x + w - k * 0.42, y + h / 2 - k / 2, k * 0.42, k); };
    if (b.kind === 'padang') { if (!L.snow) stripe(X + 6, Y + 6, W - 12, H - 12, 12, 'rgba(255,255,220,.13)'); W >= H ? pitch(X + 14, Y + 12, W - 28, H - 24) : (g.save(), g.translate(X + W / 2, Y + H / 2), g.rotate(Math.PI / 2), pitch(-H / 2 + 14, -W / 2 + 12, H - 28, W - 24), g.restore()); }
    if (b.kind === 'futsal' && hoops()) { // a painted basketball court
      g.fillStyle = '#4C93D9'; g.fillRect(X + 2, Y + 2, W - 4, H - 4); g.fillStyle = '#E39A5C'; g.fillRect(X + 9, Y + 9, W - 18, H - 18); const k = Math.min(H * 0.34, 26), cy = Y + H / 2; g.fillStyle = '#D2714F'; g.fillRect(X + 9, cy - k / 2, k, k); g.fillRect(X + W - 9 - k, cy - k / 2, k, k); g.strokeStyle = white; g.lineWidth = 1.4; g.strokeRect(X + 9, Y + 9, W - 18, H - 18); for (const x of [X + 9, X + W - 9 - k]) g.strokeRect(x, cy - k / 2, k, k); g.beginPath(); g.moveTo(X + W / 2, Y + 9); g.lineTo(X + W / 2, Y + H - 9); g.stroke(); el(X + W / 2, cy, 9, 9, null, white, 1.4);
      for (const s of [1, -1]) { g.beginPath(); g.arc(s > 0 ? X + 9 : X + W - 9, cy, Math.min(H / 2 - 11, 30), s > 0 ? -Math.PI / 2 : Math.PI / 2, s > 0 ? Math.PI / 2 : Math.PI * 1.5); g.stroke(); }
    } else if (b.kind === 'futsal') { stripe(X + 6, Y + 6, W - 12, H - 12, 8, 'rgba(255,255,220,.12)'); pitch(X + 9, Y + 9, W - 18, H - 18); }
    if (b.kind === 'gym') { // the running track round a small pitch
      const r = Math.min(W, H) * 0.42, rr = (i, f, s, lw) => { g.beginPath(); g.roundRect(X + i, Y + i, W - 2 * i, H - 2 * i, Math.max(2, r - i)); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw; g.stroke(); } };
      rr(2, '#D2714F', INK, 1); for (const i of [6, 10]) rr(i, null, 'rgba(255,250,235,.75)', 0.8); rr(15, L.snow ? '#DDE8E4' : '#7CCB57', 'rgba(59,42,29,.6)', 0.8); g.strokeStyle = white; g.lineWidth = 1; g.beginPath(); g.moveTo(X + 19, Y + H / 2); g.lineTo(X + W - 19, Y + H / 2); g.stroke(); el(X + W / 2, Y + H / 2, 7, 7, null, white, 1);
    }
    if (b.kind === 'park') {
      const big = wide(b), path = L.snow ? '#EFE6D6' : '#F4DDB4'; const p = (lw, c) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.ellipse(X + W / 2, Y + H / 2, Math.max(3, W / 2 - 9), Math.max(3, H / 2 - 10), 0, 0, TAU); if (big) { g.moveTo(X + W / 2, Y + H * 0.5); g.lineTo(X + W - 9, Y + H * 0.5); g.moveTo(X + W / 2, Y + H * 0.5); g.lineTo(X + 9, Y + H * 0.5); } g.stroke(); }; if (b.w > 2.5 && b.h > 2.5) { p(9, 'rgba(59,42,29,.45)'); p(7.4, path); }
      if (big) { const q = pond(b); el(q.x * T, q.y * T, q.rx * T + 4, q.ry * T + 4, '#EBD3A0', INK, 1); el(q.x * T, q.y * T, q.rx * T, q.ry * T, L.snow ? '#BFDDE6' : '#6EC3DB'); el(q.x * T - 5, q.y * T - 4, q.rx * T * 0.6, q.ry * T * 0.5, 'rgba(255,255,255,.28)'); if (!L.snow) for (const [a, c] of [[0.55, 0.45], [-0.6, 0.5], [0.3, -0.62]]) { el((q.x + a * q.rx) * T, (q.y + c * q.ry) * T, 3.4, 2.8, '#6CC24A', 'rgba(59,42,29,.6)', 0.6); el((q.x + a * q.rx) * T, (q.y + c * q.ry) * T - 1, 1.2, 1.1, '#F6B9D0'); } }
      else if (!L.snow) { const r = rnd(b.id + 3); for (let i = 0; i < b.w * b.h; i++) el(X + 6 + r() * (W - 12), Y + 6 + r() * (H - 12), 1.3, 1.3, [C.yellow, C.rose, C.ivory, C.tomato][i % 4]); }
    }
    if (b.kind === 'golf') { // long fairways, greens with a flag, sand and water
      const fair = L.snow ? '#E6EFEA' : '#A2E070', green = L.snow ? '#F1F6F3' : '#C2F090'; for (const [u, v, a, c, r] of GOLF.map(q => q.f)) { g.beginPath(); g.ellipse(X + W * u, Y + H * v, W * a, H * c, r, 0, TAU); g.fillStyle = fair; g.fill(); g.strokeStyle = 'rgba(59,42,29,.25)'; g.lineWidth = 0.8; g.stroke(); }
      for (const q of GOLF) { el(X + W * q.u, Y + H * q.v, 17, 13, green, 'rgba(59,42,29,.5)', 0.9); el(X + W * q.u + q.s[0], Y + H * q.v + q.s[1], 10, 6.5, '#F4DDB4', INK, 0.9); } el(X + W * 0.5, Y + H * 0.5, 22, 13, '#EBD3A0', INK, 0.9); el(X + W * 0.5, Y + H * 0.5, 19, 10.5, '#6EC3DB');
    }
    if (b.kind === 'mamak' || b.kind === 'hawker') { g.strokeStyle = 'rgba(120,80,50,.28)'; g.lineWidth = 0.7; g.beginPath(); for (let x = X + 12; x < X + W; x += 12) { g.moveTo(x, Y + 2); g.lineTo(x, Y + H - 2); } for (let y = Y + 12; y < Y + H; y += 12) { g.moveTo(X + 2, y); g.lineTo(X + W - 2, y); } g.stroke(); }
  }
  const GOLF = [{ u: 0.2, v: 0.72, s: [20, 8], f: [0.22, 0.6, 0.13, 0.22, 0.15] }, { u: 0.78, v: 0.74, s: [-21, 9], f: [0.72, 0.68, 0.19, 0.13, -0.2] }, { u: 0.3, v: 0.2, s: [20, 6], f: [0.36, 0.24, 0.2, 0.12, 0.1] }];
  // add(kind, x, y, options): x and y in tiles. The caller leaves out what would stand on something else.
  function fittings(b, add, seats) {
    const x = b.x, y = b.y, w = b.w, h = b.h, cx = x + w / 2, cy = y + h / 2, cc = LES.Countries && LES.Countries.active;
    if (b.kind === 'mamak' || b.kind === 'hawker') for (const [i, q] of seats(b).entries()) { if (q.table) add('table', q.x / T, q.y / T, { v: i }); else add('stool', q.x / T - 0.03, q.y / T - 0.03); }
    if (b.kind === 'padang') { if (w >= h) { add('goal', x + 0.95, cy, { v: 0 }); add('goal', x + w - 0.95, cy, { v: 1 }); } for (let i = 0; i < 3; i++) add('flagpole', cx - 1.8 + i * 1.8, y + 0.35, { v: i, col: i === 1 && (cc === 'my' || !cc) ? 'my' : undefined }); add('board', x + w - 1.6, y + h - 0.35, { text: SG('PADANG') }); }
    if (b.kind === 'futsal') { const k = hoops() ? 'hoop' : 'goal'; add(k, x + (k === 'hoop' ? 0.45 : 0.7), cy, { v: 0 }); add(k, x + w - (k === 'hoop' ? 0.45 : 0.7), cy, { v: 1 }); add('flood', x + 0.25, y + 0.25); add('flood', x + w - 0.25, y + 0.25); add('board', cx, y + h - 0.2, { text: SG('FUTSAL') }); }
    if (b.kind === 'gym') { add('stand', cx, y + 0.42); for (const [a, c] of [[0.2, 0.2], [w - 0.2, 0.2], [0.2, h - 0.2], [w - 0.2, h - 0.2]]) add('flood', x + a, y + c); add('board', cx, y + h - 0.12, { text: SG('STADIUM') }); }
    if (b.kind === 'park') { if (!wide(b)) return; const q = pond(b), k = b.id % 2; add('swings', cx - 1.0, y + h * 0.2); add(k ? 'climb' : 'sandpit', cx + 1.35, y + h * 0.2); add('slide', cx - 0.9, y + h * 0.36); add(k ? 'sandpit' : 'climb', cx + 0.95, y + h * 0.36); if (h > 9) add('seesaw', cx + 0.1, y + h * 0.445); add('fountain', q.x, q.y); add('board', cx, y + h - 0.2, { text: SG(b.label === 'Garden' ? 'TAMAN' : 'TAMAN TASIK') }); }
    if (b.kind === 'golf') { for (const q of GOLF) add('pin', x + w * q.u, y + h * q.v); add('clubhouse', x + w * 0.76, y + h * 0.24); add('buggy', x + w * 0.51, y + h * 0.34); }
  }

  // ---------------- What the renderer asks for ----------------
  function look(b) { const k = hash(b.id * 37 + 11); return { v: k % B[b.kind][1].length, c: (k >>> 4) % 4, s: (k >>> 9) % 3, facing: b.side === 'e' ? 'R' : 'L' }; }
  const size = b => (b.kind === 'mamak' || b.kind === 'hawker' ? (b.side === 'e' ? [b.w - 2, b.h] : [b.w, b.h - 2]) : [b.w, b.h]); // (the tables stand in front)
  LES.IsoTown = {
    B, SIZES, look, ground, fittings, OPEN: new Set(['padang', 'futsal', 'gym', 'park', 'golf']),
    has: kind => !!B[kind],
    height: b => B[b.kind][0][look(b).v],
    eaves: b => Math.min(8, B[b.kind][0][look(b).v] - ({ finedine: 1, spa: 1.6, bowling: 1.6, shoplot: 0.5, hawker: 0.7 }[b.kind] || 0.4)),
    front: b => ({ shoplot: [4.1, 4.3, 4.5], mall: [5.2] }[b.kind] || [LES.IsoTown.eaves(b)])[look(b).v] || 4, // top of the front wall (for festival lights)
    key: (b, trade) => { const l = look(b); return `town|${b.kind}|${l.v}|${l.c}|${l.s}|${l.facing}|${b.w}|${b.h}|${b.kind === 'mamak' ? b.label || '' : trade || ''}`; },
    box: b => { const h = LES.IsoTown.height(b), [w, d] = size(b); return [-d - 0.9, -h - 0.9, w + 0.9, (w + d) / 2 + 0.8]; },
    draw: (g, e, b, snow, trade) => { const l = look(b), [w, d] = size(b), R = l.facing === 'R'; HM.tools.snow(snow); snowy = !!snow; B[b.kind][1][l.v](g, e, { facing: l.facing, c: l.c, v: l.s + l.c * 3, trade: trade || 'none', label: b.label }, R ? d : w, R ? w : d); HM.tools.snow(false); snowy = false; },
  };
})(globalThis.LES = globalThis.LES || {});
