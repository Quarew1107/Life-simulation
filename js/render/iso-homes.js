// Storybook Ink, batch A: homes, fences and yards for the 2.5D view (docs/ART_ASSET_LIST.md). Drawn with js/render/iso-kit.js.
//
// A home is drawn from its own plan: w = along the street, d = away from it, the front wall at y = d. The kit turns the plan
// for a street on the other side, so light and signs stay right. Everything stays inside the plot (roofs overhang a little).
// LES.IsoHomes.draw(kind, plan, lights)  look(b) = which design and colours a building has (fixed by its number)
(function (LES) {
  'use strict';
  const K = globalThis.IsoKit; if (!K) return;
  const { C, INK, IN, FINE, iso, mix, tones, rnd, poly, line, form, oval, cloud, cyl, gable } = K;
  const SNOW = '#F1F6F9'; let snowy = false; // on snowy days the roofs are white
  const frame = (g, e, f) => { const G = K.frame(g, e, f); if (snowy) { const s = G.slope; G.slope = (face, fn, col, ...r) => s(face, fn, SNOW, ...r); } return G; };
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
  const PAINT = { mint: '#BFE3C2', peach: '#FFD0A0', cream: '#FFF3DC', butter: '#FFE08A', blue: '#A9D6E4', rose: '#F6B9B4', lilac: '#D9C6E8', sand: '#EAD0A0', brick: '#D98A6A' };
  const slab = '#D9CDB8', dark = '#54366B';

  // A flat roof with a low wall round it. zt = top of the wall.
  function flatRoof(G, x0, y0, x1, y1, z, c, h = 0.28, floor = '#C9BFB0') {
    if (snowy) floor = SNOW;
    const g = G.g, t = 0.16, q = (a, b, e, f, v) => [G.p(a, b, v), G.p(e, b, v), G.p(e, f, v), G.p(a, f, v)];
    G.box(x0, y0, z, x1, y1, z + h, c); // the wall, then the sunken floor inside it
    poly(g, q(x0 + t, y0 + t, x1 - t, y1 - t, z + h), G.shade('side', c), FINE);
    K.trace(g, [G.p(x0 + t, y0 + t, z + h), G.p(x1 - t, y0 + t, z + h), G.p(x1 - t, y1 - t, z + h), G.p(x0 + t, y1 - t, z + h)]); g.save(); g.clip();
    poly(g, q(x0 + t, y0 + t, x1 - t, y1 - t, z + 0.05).map(p => [p[0], p[1]]), floor, FINE); g.restore();
  }
  // A hipped roof: four slopes, the ridge along x.
  function hip(G, o) {
    const { x0, x1, y0, y1, ze, zr, ov = 0.3, col, rows = 4, trim = C.ivory } = o, ym = (y0 + y1) / 2, run = (y1 - y0) / 2 + ov, X0 = x0 - ov, X1 = x1 + ov, in0 = Math.min(run, (X1 - X0) / 2 - 0.05), z = t => ze + (zr - ze) * (t - 0.18 * t * (1 - t));
    const front = (u, t) => [X0 + in0 * t + (X1 - X0 - 2 * in0 * t) * u, ym + run * (1 - t), z(t)], back = (u, t) => { const p = front(u, t); return [p[0], 2 * ym - p[1], p[2]]; };
    const right = (u, t) => [X1 - in0 * t, ym - run * (1 - t) + 2 * run * (1 - t) * u, z(t)], left = (u, t) => { const p = right(u, t); return [X0 + X1 - p[0], p[1], p[2]]; };
    G.slope('back', back, col, 0); G.slope('back', left, col, 0); G.slope('front', front, col, rows, o.seed, o.tiles); G.slope('side', right, col, rows, (o.seed || 3) + 2, Math.max(5, Math.round((o.tiles || 13) * run / (X1 - X0) * 2)));
    const rim = (a, b, face) => poly(G.g, [G.p(...a, ze + 0.02), G.p(...b, ze + 0.02), G.p(...b, ze - 0.12), G.p(...a, ze - 0.12)], G.shade(face, trim), FINE);
    rim([X0, ym + run], [X1, ym + run], 'front'); rim([X1, ym - run], [X1, ym + run], 'side');
    line(G.g, [G.p(X1, ym + run, ze), G.p(X1 - in0, ym, zr)], IN * 1.4, G.shade('top', col)); line(G.g, [G.p(X0 + in0, ym, zr), G.p(X1 - in0, ym, zr)], IN * 1.4, G.shade('top', col));
  }
  const pots = (G, x, y, z, n, seed) => { for (let i = 0; i < n; i++) { const q = G.L ? [x + i * 0.32, y] : [y, x + i * 0.32]; plant(G.g, q[0], q[1], z, seed + i, 0.8); } };
  function plant(g, x, y, z, seed, k = 1) { const p = iso(x, y, z + 0.22 * k), c = [C.tomato, C.rose, C.yellow, null][seed % 4]; cyl(g, x, y, z, z + 0.2 * k, 0.1 * k, C.terra); form(g, cloud(p[0], p[1] - 0.17 * k, 0.21 * k, 0.2 * k, 6, seed + 3), C.leaf, { w: FINE, off: [-0.03, -0.05] }); if (c) for (const [a, b] of [[-0.08, -0.2], [0.09, -0.14], [0.01, -0.3]]) poly(g, oval(p[0] + a * k, p[1] + b * k, 0.04 * k, 0.04 * k, 6), c, 0.012, true); }

  const HOMES = {
    // ---- a timber house on stilts (the approved sample house) and a painted one with a zinc roof and a veranda ----
    kampung: [(g, e, o) => K.D.kampung.draw(g, e, { facing: o.facing, wall: [C.timber, '#E8C27A', '#C98F5A', '#D9A462'][o.c], trim: [C.teal, C.forest, C.ivory, '#4C93D9'][o.c], roof: snowy ? SNOW : [C.terra, '#C9643F', C.tomato, '#8E6A8A'][o.c] }),
      (g, e, o) => {
        const G = frame(g, e, o.facing), w = 2.9, d = 1.75, dv = 2.55, f = 0.36, ze = f + 1.62, wall = [PAINT.mint, PAINT.blue, PAINT.butter, PAINT.rose][o.c], trim = C.ivory, zinc = ['#9DB3BE', '#8FAE9E', '#B8A6A0', '#9DB3BE'][o.c], wood = mix(C.timber, INK, 0.2);
        G.box(0, 0, 0, w, dv, f, slab); G.box(-0.04, -0.04, f - 0.06, w + 0.04, dv + 0.04, f + 0.02, mix(C.timber, INK, 0.1), FINE);
        const F = G.wall('front', 0, w, d, f), S = G.wall('side', 0, d, w, f);
        for (const W of [F, S]) { W.rect(0, 0, W.len, 1.65, wall); for (let i = 1; i < 6; i++) W.line(0, i * 0.27, W.len, i * 0.27, FINE, mix(W.c(wall), INK, 0.18)); W.shadow(0, 1.2, W.len, 0.45); }
        F.window(0.3, 0.55, 0.5, 0.66, { shutter: C.forest, curtain: C.ivory }); F.door(1.22, 0.52, 1.24, C.forest); F.window(2.1, 0.55, 0.5, 0.66, { shutter: C.forest, off: o.v % 2 });
        S.window(0.55, 0.55, 0.5, 0.66, { shutter: C.forest, curtain: C.ivory });
        const s = f + 0.02; pots(G, 0.35, d + 0.35, s, 2, o.v + 2); { const x = 2.05, q = (a, b, z0, a1, b1, z1, c) => G.box(a, b, z0, a1, b1, z1, c, FINE); q(x, d + 0.12, s, x + 0.62, d + 0.42, s + 0.3, wood); q(x, d + 0.12, s + 0.3, x + 0.62, d + 0.18, s + 0.6, wood); } // pots and a bench on the veranda
        for (const x of [0.05, 0.97, w - 1.05, w - 0.12]) G.box(x, dv - 0.12, s, x + 0.08, dv - 0.04, ze + 0.02, trim, FINE);
        const V = G.wall('front', 0, w, dv - 0.06, s), rail = (W, a, b) => { const x0 = Math.min(W.along(0) === 0 ? a : w - b, 9), x1 = x0 + b - a; W.rect(x0, 0.4, x1 - x0, 0.07, trim, FINE); for (let u = x0 + 0.08; u < x1; u += 0.15) W.line(u, 0, u, 0.42, IN, W.c(trim)); };
        rail(V, 0.1, 1.0); rail(V, w - 1.0, w - 0.1);
        hip(G, { x0: 0, x1: w, y0: 0, y1: dv, ze, zr: ze + 1.25, ov: 0.24, col: zinc, rows: 0, trim }); // corrugated zinc: lines down the slope
        const run = dv / 2 + 0.24, X0 = -0.24, X1 = w + 0.24, zz = t => ze + 1.25 * (t - 0.18 * t * (1 - t)), n = 16;
        for (let i = 1; i < n; i++) { const x = X0 + (X1 - X0) * i / n, m = Math.min(1, (x - X0) / run, (X1 - x) / run); line(g, [0, 0.5, 1].map(k => G.p(x, dv / 2 + run * (1 - m * k), zz(m * k))), FINE, mix(G.shade('front', zinc), INK, 0.32)); }
        for (let i = 1; i < n * 0.8; i++) { const y = -0.24 + 2 * run * i / (n * 0.8), m = 1 - Math.abs(y - dv / 2) / run; line(g, [0, 0.5, 1].map(k => G.p(X1 - run * m * k, y, zz(m * k))), FINE, mix(G.shade('side', zinc), INK, 0.32)); }
        if (o.v % 3 === 0) { const q = [G.p(1.9, dv / 2 + run * 0.55, zz(0.45)), G.p(2.25, dv / 2 + run * 0.55, zz(0.45)), G.p(2.25, dv / 2 + run * 0.2, zz(0.8)), G.p(1.9, dv / 2 + run * 0.2, zz(0.8))]; poly(g, q, mix(C.terra, zinc, 0.35), FINE); } // a rusty patch
        for (let i = 0; i < 2; i++) G.box(w / 2 - 0.36, dv + i * 0.2, 0, w / 2 + 0.36, dv + (i + 1) * 0.2, f - 0.13 * (i + 1), slab, FINE);
      }],

    // ---- a row of link houses: tiled roof and car porches; or newer ones with flat fronts and timber screens ----
    terrace: [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), n = Math.max(1, Math.round(w / 2)), U = w / n, y1 = d - 0.55, h1 = 1.55, h2 = 3.0, cols = [[PAINT.cream, PAINT.peach], [PAINT.butter, PAINT.cream], [PAINT.mint, PAINT.cream], [PAINT.cream, PAINT.blue]][o.c];
      const F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0), end = cols[(n - 1) % 2]; S.rect(0, 0, y1, h2, end); S.window(y1 / 2 - 0.2, 1.95, 0.4, 0.6, { off: o.v % 2 });
      const at = i => (G.L ? i : n - 1 - i) * U; // unit i starts here along the wall
      for (let i = 0; i < n; i++) {
        const u = at(i), c = cols[i % 2], k = hash(o.v * 31 + i), door = [C.forest, C.tomato, '#4C93D9', '#8A4B2E', C.teal][k % 5];
        F.rect(u, 0, U, h2, c, FINE); F.rect(u + 0.2, 0, 0.5, 1.2, door, FINE); F.window(u + 1.0, 0.35, 0.72, 0.75, { off: k % 3 === 0, curtain: k % 2 ? C.ivory : null });
        F.window(u + 0.28, 1.95, 0.56, 0.66, { off: k % 5 < 2, curtain: k % 4 ? C.ivory : null }); F.window(u + 1.16, 1.95, 0.56, 0.66, { off: k % 7 < 3 }); F.shadow(u, h2 - 0.2, U, 0.2); F.shadow(u, h1 - 0.4, U, 0.4, 0.28);
      }
      gable(G, { x0: 0, x1: w, y0: 0, y1, ze: h2, zr: h2 + 0.95, col: [C.terra, C.tomato, '#B9643F', '#B85C6A'][o.c], rows: 4, ov: 0.2, lift: 0, sag: 0.05, seed: 9, ends: () => poly(g, [G.p(w, 0, h2), G.p(w, y1, h2), G.p(w, y1 / 2, h2 + 0.88)], G.shade('side', end)) });
      for (let i = 1; i < n; i++) { const q = [G.p(i * U, y1 / 2, h2 + 0.97), G.p(i * U, y1 + 0.2, h2 - 0.08)]; line(g, q, 0.1, INK); line(g, q, 0.055, G.shade('front', C.ivory)); } // the walls between the houses show as low ribs up the roof
      for (let i = 0; i < n; i++) { // car porch: a slab on two posts, a low wall, sometimes a small car or pots under it
        const x = i * U, k = hash(o.v * 57 + i);
        G.box(x + 0.04, y1, 0, x + 0.12, d, 0.6, C.ivory, FINE); if (k % 3 === 0) pots(G, x + 1.05, d - 0.25, 0, 2, k % 9); else if (k % 3 === 1) bin(g, ...(G.L ? [x + 1.6, d - 0.22] : [d - 0.22, x + 1.6]), 0, k % 2 ? C.forest : C.teal);
        G.box(x + 0.1, d - 0.12, 0, x + 0.2, d - 0.02, h1, C.ivory, FINE); G.box(x + U - 0.2, d - 0.12, 0, x + U - 0.1, d - 0.02, h1, C.ivory, FINE);
        G.box(x + 0.03, y1, h1, x + U - 0.03, d + 0.06, h1 + 0.12, cols[i % 2]);
      }
    }, (g, e, o, w, d) => {
      const G = frame(g, e, o.facing), n = Math.max(1, Math.round(w / 2)), U = w / n, y1 = d - 0.35, h1 = 1.5, h2 = 3.15, c1 = [C.ivory, PAINT.sand, C.ivory, PAINT.lilac][o.c], acc = [C.teal, C.mango, C.leaf, '#4C93D9'][o.c], F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0);
      S.rect(0, 0, y1, h2, c1); S.rect(0, 1.45, y1, 0.1, acc, FINE); S.window(y1 / 2 - 0.22, 2.0, 0.44, 0.66, { off: o.v % 2 });
      for (let i = 0; i < n; i++) { const u = (G.L ? i : n - 1 - i) * U, k = hash(o.v * 41 + i); F.rect(u, 0, U, h2, c1, FINE); F.rect(u + 1.25, 0, 0.5, 1.2, [C.navy, '#8A4B2E', C.forest][k % 3], FINE); F.window(u + 0.25, 0.3, 0.8, 0.85, { off: k % 3 === 0, frame: C.navy }); F.shadow(u, h1 - 0.35, U, 0.35, 0.28); }
      flatRoof(G, 0, 0, w, y1, h2, c1, 0.2);
      for (let i = 0; i < n; i++) { // the upper room stands out over the door; its window has a timber or painted screen
        const x = i * U + 0.12, k = hash(o.v * 23 + i), c = i % 2 ? acc : C.ivory; G.box(x, y1, h1, x + U - 0.24, d, h2 - 0.08, c); const B = G.wall('front', x, x + U - 0.24, d, h1);
        B.window(0.18, 0.4, 0.78, 0.82, { off: k % 5 < 2, frame: C.navy, curtain: k % 2 ? C.ivory : null }); B.rect(1.12, 0.12, 0.5, 1.3, C.timber, FINE); for (let j = 1; j < 6; j++) B.line(1.12 + j * 0.083, 0.14, 1.12 + j * 0.083, 1.4, FINE, mix(B.c(C.timber), INK, 0.45));
        if (k % 2) tank(g, ...(G.L ? [x + 1.2, 0.6] : [0.6, x + 1.2]), h2 + 0.06);
      }
    }],

    // ---- walk-up flats: open corridors with doors, or a stair tower and balconies ----
    flat: [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), n = 4, H = 1.75, zt = n * H + 0.2, c = [PAINT.butter, PAINT.peach, PAINT.mint, PAINT.blue][o.c], acc = [C.mango, C.tomato, C.forest, '#4C93D9'][o.c], F = G.wall('front', 0, w, d, 0), S = G.wall('side', 0, d, w, 0), bay = w / Math.max(2, Math.round(w / 1.8)), m = Math.round(w / bay), mid = m >> 1;
      S.rect(0, 0, d, zt, c); S.rect(S.len / 2 - 0.55, 0, 1.1, zt, acc, FINE); for (let f = 0; f < n; f++) { for (const u of d > 3.5 ? [0.55, S.len - 1.0] : [0.5]) { S.window(u, f * H + 0.7, 0.46, 0.62, { off: hash(o.v * 7 + f * 3 + (u > 1 ? 1 : 0)) % 5 < 2, frame: C.ivory }); } if (f) S.rect(0, f * H, d, 0.07, C.ivory, FINE); }
      S.text(String.fromCharCode(65 + o.v % 6), S.len / 2, zt - 0.85, 0.95, C.ivory);
      F.rect(0, 0, w, zt, mix(c, dark, 0.12));
      for (let f = 0; f < n; f++) {
        const z = f * H; F.shadow(0, z + H - 0.42, w, 0.42, 0.3);
        for (let i = 0; i < m; i++) { const u = i * bay, k = hash(o.v * 91 + f * 13 + i * 5); if (i === mid) continue; F.rect(u + 0.14, z + 0.08, 0.46, 1.15, [C.forest, C.teal, '#8A4B2E', C.navy][k % 4], FINE); F.window(u + 0.86, z + 0.55, 0.62, 0.62, { off: k % 5 < 2, curtain: k % 3 ? null : C.ivory }); }
        if (f) for (let i = 0; i < m; i++) if (i !== mid) { const u = i * bay, k = hash(o.v * 17 + f * 5 + i); F.rect(u, z, bay, 0.62, c, FINE); F.rect(u, z + 0.55, bay, 0.09, C.ivory, FINE); if (k % 4 === 0) laundry(F, u + 0.2, z + 0.5, bay - 0.4, k); else if (k % 4 === 1) { const p = F.pt(u + 0.4 + (k % 5) * 0.12, z + 0.66); form(g, cloud(p[0], p[1] - 0.1, 0.24, 0.16, 6, k % 20 + 2), C.leaf, { w: FINE, off: [-0.03, -0.04] }); } }
      }
      { const u = mid * bay; F.rect(u, 0, bay, zt, acc); F.rect(u + bay / 2 - 0.5, 0, 1.0, 1.35, '#5A4A5E', FINE); F.light(F.quad(u + bay / 2 - 0.5, 0, 1.0, 1.35), '#FFC463'); for (let f = 1; f < n; f++) for (let j = 0; j < 4; j++) F.rect(u + bay / 2 - 0.45, f * H + 0.25 + j * 0.28, 0.9, 0.14, mix(acc, INK, 0.45), 0); } // the stairs, with air bricks
      flatRoof(G, 0, 0, w, d, zt, C.ivory); G.box(mid * bay + 0.1, d * 0.3, zt + 0.05, mid * bay + bay - 0.1, d * 0.62, zt + 0.95, c); for (const x of [0.14, 0.8]) tank(g, ...(G.L ? [w * x, d * 0.45] : [d * 0.45, w * x]), zt + 0.05, 1.2);
    }, (g, e, o, w, d) => {
      const G = frame(g, e, o.facing), n = 4, H = 1.75, zt = n * H + 0.2, y1 = d - 0.35, c = [PAINT.cream, PAINT.sand, PAINT.lilac, PAINT.cream][o.c], acc = [C.teal, C.terra, '#7A5AA8', C.leaf][o.c], F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0), m = Math.max(2, Math.round(w / 2.2)), bay = w / m;
      S.rect(0, 0, y1, zt, c); for (let f = 0; f < n; f++) { S.rect(0, f * H + 0.32, S.len, 0.2, acc, FINE); for (const u of y1 > 3.5 ? [0.6, S.len / 2 - 0.25, S.len - 1.1] : [0.5]) S.window(u, f * H + 0.75, 0.5, 0.62, { off: hash(o.v * 5 + f * 3 + Math.round(u)) % 5 < 2 }); }
      F.rect(0, 0, w, zt, c); for (let f = 0; f < n; f++) for (let i = 0; i < m; i++) { const u = (G.L ? i : m - 1 - i) * bay, k = hash(o.v * 71 + f * 11 + i * 3); if (f === 0 && i === m >> 1) { F.rect(u + 0.35, 0, bay - 0.7, 1.35, C.sky, IN); F.light(F.quad(u + 0.35, 0, bay - 0.7, 1.35)); F.line(u + bay / 2, 0, u + bay / 2, 1.35, IN); continue; } F.window(u + 0.3, f * H + 0.5, 0.55, 0.82, { off: k % 5 < 2, curtain: k % 2 ? C.ivory : null }); F.rect(u + 1.05, f * H + 0.1, 0.62, 1.22, mix(C.sky, C.navy, 0.25), FINE, true); if (k % 3) F.light(F.quad(u + 1.05, f * H + 0.1, 0.62, 1.22)); F.shadow(u, (f + 1) * H - 0.3, bay, 0.3); }
      flatRoof(G, 0, 0, w, y1, zt, acc);
      for (let f = 1; f < n; f++) for (let i = 0; i < m; i++) { const x = i * bay + 0.15, k = hash(o.v * 29 + f * 7 + i), z = f * H; G.box(x, y1, z - 0.06, x + bay - 0.3, d, z + 0.02, C.ivory, FINE); G.box(x, y1, z + 0.02, x + bay - 0.3, d, z + 0.52, k % 2 ? acc : c, FINE); const B = G.wall('front', x, x + bay - 0.3, d, z); if (k % 5 === 0) laundry(B, 0.15, 0.5, bay - 0.6, k); else if (k % 5 < 3) { const p = B.pt(0.35 + k % 3 * 0.3, 0.58); form(g, cloud(p[0], p[1] - 0.08, 0.26, 0.17, 6, k % 20 + 2), C.leaf, { w: FINE, off: [-0.03, -0.04] }); } }
      G.box((m >> 1) * bay + 0.1, y1, 1.42, (m >> 1) * bay + bay - 0.1, d + 0.25, 1.54, acc); for (const x of [0.2, 0.5, 0.82]) tank(g, ...(G.L ? [w * x, d * 0.4] : [d * 0.4, w * x]), zt + 0.05, 1.1);
    }],

    // ---- condominiums: glass balconies and a roof garden; or slim timber screens with green ledges ----
    condo: [(g, e, o, w, d) => condo(g, e, o, w, d, 0), (g, e, o, w, d) => condo(g, e, o, w, d, 1)],

    // ---- bungalows: two flat-roofed boxes with a car porch; or a wide tiled roof with a pillared porch ----
    bungalow: [(g, e, o, w, d) => {
      const G = frame(g, e, o.facing), c = [C.ivory, C.ivory, PAINT.sand, C.ivory][o.c], acc = [C.timber, C.navy, C.forest, C.terra][o.c], y1 = d - 0.75, h1 = 1.75, h2 = 3.4, a = w * 0.42;
      const F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0), u0 = (x, len) => (G.L ? x : w - x - len);
      S.rect(0, 0, y1, h1, c); S.window(S.len / 2 - 0.5, 0.5, 1.0, 0.85, { frame: C.navy }); F.rect(0, 0, w, h1, c);
      F.rect(u0(0.25, a - 0.4), 0, a - 0.4, 1.3, mix(C.steel, c, 0.3), IN); for (let i = 1; i < 5; i++) F.line(u0(0.25, a - 0.4), i * 0.26, u0(0.25, a - 0.4) + a - 0.4, i * 0.26, FINE); // garage door
      F.door(u0(a + 0.2, 0.6), 0.6, 1.32, acc); F.window(u0(a + 1.15, 1.35), 0.3, 1.35, 1.05, { frame: C.navy, curtain: C.ivory }); F.shadow(0, h1 - 0.35, w, 0.35, 0.28);
      flatRoof(G, 0, 0, w, y1, h1, c, 0.14); const x0 = a - 0.35, X = w - 0.1, D0 = 0.15, D1 = y1 + 0.3; // the upper box, set to one side
      G.box(x0, D0, h1 + 0.1, X, D1, h2, c); const B = G.wall('front', x0, X, D1, h1 + 0.1), R = G.wall('side', D0, D1, X, h1 + 0.1), L = B.len; const v = (x, len) => (G.L ? x : L - x - len);
      B.rect(v(0.15, 0.85), 0.15, 0.85, 1.25, acc, FINE); for (let i = 1; i < 8; i++) B.line(v(0.15, 0.85) + i * 0.106, 0.17, v(0.15, 0.85) + i * 0.106, 1.38, FINE, mix(B.c(acc), INK, 0.45)); B.window(v(1.25, 1.3), 0.35, Math.min(1.3, L - 1.5), 0.88, { frame: C.navy, off: o.v % 2 }); R.window(R.len / 2 - 0.4, 0.4, 0.8, 0.8, { frame: C.navy, curtain: C.ivory });
      G.box(x0 - 0.18, D0 - 0.1, h2, X + 0.18, D1 + 0.18, h2 + 0.14, snowy ? SNOW : mix(C.navy, C.steel, 0.25)); { const z = h2 + 0.15, a0 = x0 + 0.35, b0 = D0 + 0.4, W = 1.5, B1 = 1.1, Q = (a, b) => G.p(a, b, z + 0.12); poly(g, [Q(a0, b0), Q(a0 + W, b0), Q(a0 + W, b0 + B1), Q(a0, b0 + B1)], '#3F6FA8', IN); for (let i = 1; i < 4; i++) line(g, [Q(a0 + W * i / 4, b0), Q(a0 + W * i / 4, b0 + B1)], FINE, C.sky); line(g, [Q(a0, b0 + B1 / 2), Q(a0 + W, b0 + B1 / 2)], FINE, C.sky); tank(g, ...(G.L ? [X - 0.4, D0 + 0.45] : [D0 + 0.45, X - 0.4]), z, 0.9); } pots(G, 0.4, y1 - 0.5, h1 + 0.14, 3, o.v);
      for (const x of [0.12, a - 0.12]) G.box(x, d - 0.14, 0, x + 0.12, d - 0.02, 1.42, acc, FINE); G.box(0, y1, 1.42, a + 0.1, d + 0.06, 1.56, C.ivory); // car porch
    }, (g, e, o, w, d) => {
      const G = frame(g, e, o.facing), c = [PAINT.cream, PAINT.mint, PAINT.peach, C.ivory][o.c], roof = ['#4A6A9A', C.terra, C.forest, C.tomato][o.c], y1 = d - 0.7, h = 1.85, F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0), m = w / 2;
      for (const W of [F, S]) { W.rect(0, 0, W.len, h, c); W.rect(0, 0, W.len, 0.22, mix(C.terra, c, 0.35), FINE); W.shadow(0, h - 0.35, W.len, 0.35); }
      F.window(0.45, 0.6, 0.95, 0.78, { shutter: roof, curtain: C.ivory }); F.window(w - 1.4, 0.6, 0.95, 0.78, { shutter: roof, curtain: C.ivory, off: o.v % 2 }); F.door(m - 0.38, 0.76, 1.42, '#8A4B2E'); S.window(0.5, 0.6, 0.6, 0.78, { curtain: C.ivory }); S.window(S.len - 1.15, 0.6, 0.6, 0.78, { off: o.v % 3 === 0 });
      hip(G, { x0: 0, x1: w, y0: 0, y1, ze: h, zr: h + 1.75, ov: 0.35, col: roof, rows: 5, seed: 13, tiles: 15 });
      G.box(m - 0.95, y1, 0, m + 0.95, d, 0.12, slab, FINE); for (const x of [m - 0.85, m + 0.68]) { cyl(g, ...(G.L ? [x + 0.08, d - 0.14] : [d - 0.14, x + 0.08]), 0.12, 1.55, 0.09, C.ivory); }
      const pz = 1.55, rz = 2.4, sl = s => (u, t) => [m + s * 1.12 * (1 - t), y1 - 0.5 + (d + 0.2 - y1 + 0.5) * u, pz + (rz - pz) * t], R = G.p; // the porch gable, facing the street
      G.box(m - 0.95, y1, pz - 0.1, m + 0.95, d, pz + 0.02, C.ivory, FINE); G.slope('back', sl(-1), roof, 0); poly(g, [R(m - 0.92, d, pz), R(m + 0.92, d, pz), R(m, d, rz - 0.08)], G.shade('front', C.ivory)); G.slope('side', sl(1), roof, 3, 5, 6);
      for (const s of [-1, 1]) { const q = [0, 1].map(t => sl(s)(1, t)); poly(g, [R(q[0][0], q[0][1], q[0][2] + 0.03), R(q[1][0], q[1][1], q[1][2] + 0.03), R(q[1][0], q[1][1], q[1][2] - 0.1), R(q[0][0], q[0][1], q[0][2] - 0.1)], G.shade('front', C.ivory), FINE); }
    }],
  };
  function condo(g, e, o, w, d, kind) {
    const G = frame(g, e, o.facing), n = 5, h0 = 2.0, H = 1.75, zt = h0 + (n - 1) * H + 0.15, y1 = d - 0.4, c = kind ? [C.ivory, PAINT.sand, PAINT.cream, C.steel][o.c] : [C.ivory, C.ivory, PAINT.cream, PAINT.blue][o.c], acc = [C.teal, '#4C93D9', C.mango, C.navy][o.c], F = G.wall('front', 0, w, y1, 0), S = G.wall('side', 0, y1, w, 0), m = Math.max(2, Math.round(w / 1.8)), bay = w / m, mid = m >> 1, glass = mix(C.sky, acc, 0.22);
    S.rect(0, 0, S.len, zt, c); S.rect(S.len / 2 - 0.28, 0, 0.56, zt, kind ? C.timber : glass, FINE); for (let f = 0; f < n; f++) { const z = f ? h0 + (f - 1) * H : 0; if (f) S.rect(0, z - 0.06, S.len, 0.09, kind ? C.timber : C.ivory, FINE); for (const u of S.len > 3.4 ? [0.35, S.len - 0.85] : [0.28, S.len - 0.72]) S.window(u, z + 0.55, 0.44, 0.75, { off: hash(o.v * 3 + f * 7 + Math.round(u)) % 5 < 2, frame: C.ivory }); }
    F.rect(0, 0, w, zt, c); F.rect(0.15, 0, w - 0.3, h0 - 0.35, mix(C.sky, C.navy, 0.18), IN, true); for (let i = 1; i < m * 2; i++) F.line(0.15 + i * (w - 0.3) / (m * 2), 0, 0.15 + i * (w - 0.3) / (m * 2), h0 - 0.35, FINE); F.light(F.quad(0.15, 0, w - 0.3, h0 - 0.35), '#FFD58A'); F.shadow(0.15, h0 - 0.8, w - 0.3, 0.45, 0.3); // the lobby
    for (let f = 1; f < n; f++) { const z = h0 + (f - 1) * H; for (let i = 0; i < m; i++) { const u = (G.L ? i : m - 1 - i) * bay, k = hash(o.v * 61 + f * 11 + i * 3); F.rect(u + 0.16, z + 0.08, bay - 0.32, H - 0.45, glass, IN); F.line(u + bay / 2, z + 0.08, u + bay / 2, z + H - 0.37, IN, F.c(C.ivory)); if (k % 5 > 1) F.light(F.quad(u + 0.16, z + 0.08, (bay - 0.32) * (k % 2 ? 1 : 0.5), H - 0.45)); if (k % 3 === 0) F.rect(u + 0.2, z + 0.1, 0.3, H - 0.5, C.ivory, FINE); F.shadow(u, z + H - 0.45, bay, 0.4, 0.3); } }
    flatRoof(G, 0, 0, w, y1, zt, C.ivory, 0.3, kind ? '#C9B08A' : '#B9D98A'); // a roof garden
    { const q = (x, y) => (G.L ? [x, y] : [y, x]), r = rnd(o.v + 5), bush = (x, y, s) => { const p = iso(...q(x, y), zt + 0.1); form(g, cloud(p[0], p[1] - 0.22 * s, 0.42 * s, 0.32 * s, 7, 3 + Math.round(r() * 20)), r() < 0.5 ? C.leaf : mix(C.forest, C.leaf, 0.3), { w: FINE, off: [-0.05, -0.07] }); }; for (let i = 0; i < Math.round(w / 1.6); i++) bush(0.7 + i * 1.5, 0.5 + r() * 0.5, 1); const x = w * 0.42; for (const [a, b] of [[x, 0.7], [x + 1.5, 0.7], [x, y1 - 0.55], [x + 1.5, y1 - 0.55]]) G.box(a, b, zt + 0.1, a + 0.09, b + 0.09, zt + 1.05, C.ivory, FINE); G.box(x - 0.12, 0.6, zt + 1.05, x + 1.7, y1 - 0.38, zt + 1.15, kind ? C.timber : acc); for (let i = 1; i < 6; i++) line(g, [G.p(x - 0.12 + i * 0.3, 0.6, zt + 1.15), G.p(x - 0.12 + i * 0.3, y1 - 0.38, zt + 1.15)], FINE); }
    for (let f = 1; f < n; f++) { const z = h0 + (f - 1) * H; for (let i = 0; i < m; i++) {
      const x = i * bay + 0.1, X = x + bay - 0.2, k = hash(o.v * 43 + f * 5 + i); G.box(x, y1, z - 0.08, X, d, z + 0.04, kind ? C.timber : C.ivory, FINE);
      if (kind) { G.box(x, d - 0.14, z + 0.04, X, d, z + 0.3, c, FINE); const B = G.wall('front', x, X, d, z); for (let j = 0; j < 3; j++) { const p = B.pt(0.25 + j * (B.len - 0.4) / 2.4, 0.34); form(g, cloud(p[0], p[1] - 0.07, 0.27, 0.17, 6, (k + j * 3) % 20 + 2), (k + j) % 3 ? C.leaf : mix(C.forest, C.leaf, 0.35), { w: FINE, off: [-0.03, -0.04] }); } if ((i + f) % 2) for (let j = 0; j < 4; j++) { const u = B.len - 0.12 - j * 0.13; B.rect(u, 0.3, 0.07, H - 0.42, C.timber, 0.014); } }
      else { const a = G.g.globalAlpha; for (const [W, len] of [[G.wall('front', x, X, d, z + 0.04), X - x], [G.wall('side', y1, d, X, z + 0.04), d - y1]]) { if (!i) K.glass(g, W.quad(0, 0, len, 0.56)); g.globalAlpha = 0.55; W.rect(0, 0, len, 0.56, glass, 0); g.globalAlpha = a; W.rect(0, 0.54, len, 0.07, C.ivory, FINE); W.line(0, 0, 0, 0.56, FINE); W.line(len, 0, len, 0.56, FINE); if (len > 1) W.line(len / 2, 0, len / 2, 0.56, FINE); } if (k % 4 === 0) { const B = G.wall('front', x, X, d, z), p = B.pt(0.3, 0.66); form(g, cloud(p[0], p[1] - 0.05, 0.2, 0.17, 6, k % 20 + 2), C.leaf, { w: FINE, off: [-0.03, -0.04] }); } }
    } }
    G.box(mid * bay + 0.05, y1, h0 - 0.42, mid * bay + bay - 0.05, d + 0.3, h0 - 0.28, acc);
  }
  // Clothes drying on a pole along a wall.
  function laundry(W, u, v, len, k) { const cl = [C.tomato, C.ivory, '#4C93D9', C.yellow, C.rose, C.teal]; W.line(u, v, u + len, v, IN, C.steel); let x = u + 0.06; for (let i = 0; x < u + len - 0.2; i++) { const a = 0.18 + ((k >> i) & 1) * 0.08, h = 0.28 + ((k >> (i + 3)) & 1) * 0.1; W.shape([[x, v, 1], [x + a, v, 1], [x + a + 0.01, v - h], [x + a / 2, v - h - 0.03], [x - 0.01, v - h]], cl[(k + i * 5) % 6], FINE); x += a + 0.07; } }
  function tank(g, x, y, z, k = 1) { cyl(g, x, y, z, z + 0.55 * k, 0.24 * k, C.steel, { top: '#EDF3F4' }); const p = iso(x, y, z + 0.55 * k); poly(g, oval(p[0], p[1] - 0.05, 0.1 * k, 0.06 * k), C.steel, FINE, true); }
  function bin(g, x, y, z, c) { cyl(g, x, y, z, z + 0.42, 0.13, c, { taper: 0.85 }); const p = iso(x, y, z + 0.42); poly(g, oval(p[0], p[1] - 0.05, 0.07, 0.035), tones(c)[2], FINE, true); }

  // ---------------- Fences: a run of `len` tiles, along x or along y, height included in the box ----------------
  const FENCE = {
    picket: [0.62, W => { const n = Math.round(W.len / 0.2); for (const v of [0.18, 0.42]) W.rect(0, v, W.len, 0.06, C.ivory, FINE); for (let i = 0; i <= n; i++) { const u = Math.min(W.len - 0.1, i * W.len / n); W.shape([[u, 0], [u + 0.1, 0], [u + 0.1, 0.5], [u + 0.05, 0.6], [u, 0.5]], C.ivory, FINE); } }],
    bamboo: [0.72, W => { const n = Math.round(W.len / 0.13); for (let i = 0; i < n; i++) { const u = i * W.len / n, h = 0.6 + (hash(i * 7 + n) % 5) * 0.025; W.rect(u, 0, W.len / n, h, i % 3 ? '#D8C06A' : '#C4B45A', FINE); if (i % 2) W.line(u, 0.3, u + W.len / n, 0.3, FINE, '#8A7A3A'); } W.rect(0, 0.42, W.len, 0.05, C.timber, FINE); }],
    terracewall: [0.6, W => { W.rect(0, 0, W.len, 0.5, C.ivory); W.rect(-0.02, 0.5, W.len + 0.04, 0.08, C.terra, FINE); for (let u = 0.3; u < W.len - 0.3; u += 0.6) W.rect(u, 0.17, 0.26, 0.18, mix(C.terra, INK, 0.15), FINE); }],
    bungalowwall: [0.95, W => { W.rect(0, 0, W.len, 0.4, C.ivory); W.rect(0, 0.38, W.len, 0.06, C.steel, FINE); for (let u = 0.12; u < W.len; u += 0.17) W.line(u, 0.44, u, 0.86, IN, C.navy); W.rect(0, 0.8, W.len, 0.05, C.navy, FINE); for (let u = 0; u <= W.len + 0.01; u += Math.max(1.5, W.len / Math.max(1, Math.round(W.len / 2)))) { const a = Math.min(u, W.len - 0.18); W.rect(a, 0, 0.18, 0.92, C.ivory, FINE); } }],
    condorail: [0.9, W => { W.rect(0, 0, W.len, 0.18, C.steel, FINE); for (let u = 0.08; u < W.len; u += 0.16) W.line(u, 0.18, u, 0.82, IN, C.forest); W.rect(0, 0.74, W.len, 0.06, C.forest, FINE); }],
    mesh: [0.95, W => { for (let u = 0.25; u < W.len; u += 0.25) W.line(u, 0.04, u, 0.88, FINE, '#8FA0A8'); for (const v of [0.24, 0.46, 0.68]) W.line(0, v, W.len, v, FINE, '#8FA0A8'); W.line(0, 0.88, W.len, 0.88, IN, C.leaf); for (let u = 0; u <= W.len; u += W.len / Math.max(1, Math.round(W.len / 1.5))) W.line(u, 0, u, 0.92, 0.06, C.forest); }],
    chain: [0.95, W => { for (let u = -0.8; u < W.len; u += 0.2) { const a = Math.max(0, u), b = Math.min(W.len, u + 0.8); W.line(a, 0.05 + a - u, b, 0.05 + b - u, 0.012, '#9AA6AC'); W.line(a, 0.85 - (a - u), b, 0.85 - (b - u), 0.012, '#9AA6AC'); } W.line(0, 0.87, W.len, 0.87, IN, C.steel); for (let u = 0; u <= W.len; u += W.len / Math.max(1, Math.round(W.len / 1.5))) W.line(u, 0, u, 0.93, 0.06, '#8A969C'); }],
  };
  FENCE.bridge = [0.75, W => { W.rect(0, 0, W.len, 0.66, C.ivory); for (let u = 0.2; u < W.len - 0.25; u += 0.4) W.shape([[u, 0.14, 1], [u, 0.4, 1], [u + 0.11, 0.5], [u + 0.22, 0.4, 1], [u + 0.22, 0.14, 1]], mix(C.steel, INK, 0.25), FINE, true); W.rect(-0.04, 0.62, W.len + 0.08, 0.12, C.ivory, FINE); }];
  function fence(g, e, type, axis, len) {
    const G = frame(g, e, axis === 'x' ? 'L' : 'R'); // (along x it faces down-left, along y down-right)
    if (type === 'hedge') { const n = Math.max(2, Math.round(len / 0.55)); for (let i = 0; i < n; i++) { const t = axis === 'x' ? i : n - 1 - i, a = (i + 0.5) * len / n, p = axis === 'x' ? iso(a, 0) : iso(0, a); form(g, cloud(p[0], p[1] - 0.24, 0.42, 0.34, 7, 4 + t % 9, 0.35), i % 3 ? mix(C.forest, C.leaf, 0.45) : mix(C.forest, C.leaf, 0.7), { w: FINE, off: [-0.05, -0.08] }); } return; }
    FENCE[type][1](G.wall('front', 0, len, 0, 0));
  }

  // ---------------- Things in a yard ----------------
  const YARD = { // name: [box, draw]
    pot: [[-0.5, -0.9, 0.5, 0.3], (g, o) => plant(g, 0, 0, 0, o.v, 1.25)],
    bin: [[-0.4, -0.8, 0.4, 0.3], (g, o) => bin(g, 0, 0, 0, o.v % 2 ? C.forest : C.teal)],
    tank: [[-0.75, -2.4, 0.75, 0.5], g => { for (const [a, b] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) { const p = iso(a, b), q = iso(a, b, 1.1); line(g, [p, q], 0.07, INK); line(g, [p, q], 0.045, C.steel); } const G = frame(g, null, 'L'); G.box(-0.3, -0.3, 1.1, 0.3, 0.3, 1.18, C.timber, FINE); tank(g, 0, 0, 1.18, 1.15); }],
    laundry: [[-1.4, -2.1, 1.4, 1.0], (g, o) => { const G = frame(g, g, 'L'), post = x => { G.box(x - 0.04, -0.04, 0, x + 0.04, 0.04, 1.3, C.timber, FINE); G.box(x - 0.04, -0.2, 1.24, x + 0.04, 0.2, 1.31, C.timber, FINE); }; post(-0.95); const W = G.wall('front', -0.95, 0.95, 0, 0); laundry(W, 0.1, 1.22, 1.7, o.v); post(0.95); }],
    guard: [[-1.4, -2.9, 1.4, 1.1], (g, o, e) => { const G = frame(g, e, 'L'); G.box(-0.5, -0.5, 0, 0.5, 0.5, 1.75, C.ivory); const F = G.wall('front', -0.5, 0.5, 0.5, 0), S = G.wall('side', -0.5, 0.5, 0.5, 0); F.rect(0.12, 0.75, 0.76, 0.65, C.sky, IN); F.light(F.quad(0.12, 0.75, 0.76, 0.65)); S.rect(0.3, 0, 0.45, 1.4, C.navy, FINE); G.box(-0.65, -0.65, 1.75, 0.65, 0.65, 1.9, C.teal); }],
  };

  // ---------------- What the renderer asks for ----------------
  const H = { kampung: [4.0, 3.2], terrace: [3.9, 3.35], flat: [7.4, 7.4], condo: [9.3, 9.3], bungalow: [3.5, 3.5] };
  // The look of one building: its design, colours and small differences, always the same for the same building.
  function look(b) { const k = hash(b.id * 31 + 7), o = b.src || b, near = hash(Math.round(o.x / 30) * 7 + Math.round(o.y / 12) * 13); // (src: the building as it stands, when the view is turned)
     return { kind: b.kind, v: b.kind === 'kampung' ? k % 2 : near % 2, c: (b.kind === 'kampung' || b.kind === 'bungalow' ? k >>> 4 : near >>> 5) % 4, s: (k >>> 9) % 3, facing: b.side === 'e' ? 'R' : 'L' }; }
  const own = kind => (LES.IsoLand ? LES.IsoLand.of('homes', kind) : null), tall = b => (own(b.kind) || { h: H[b.kind] }).h[look(b).v], tag = () => (LES.IsoLand ? LES.IsoLand.tag() : ''); // (another country's own houses: js/render/iso-land.js)
  LES.IsoHomes = {
    tools: { frame, flatRoof, hip, plant, pots, tank, bin, PAINT, SNOW, snow: v => { snowy = !!v; } }, // (shared with js/render/iso-town.js)
    HOMES, FENCE, YARD, fence, plant,
    has: kind => !!HOMES[kind],
    height: tall,
    eaves: b => (own(b.kind) || {}).eaves || ({ kampung: 3, terrace: 3.3, bungalow: 2.6 }[b.kind] || tall(b)), // (for the shadow)
    look,
    key: b => { const l = look(b); return `home${tag()}|${b.kind}|${l.v}|${l.c}|${l.s}|${l.facing}|${b.w}|${b.h}`; },
    box: b => { const h = tall(b); return [-b.h - 0.95, -h - 1.0, b.w + 0.95, (b.w + b.h) / 2 + 0.7]; },
    draw: (g, e, b, snow) => { const l = look(b), R = l.facing === 'R'; snowy = !!snow; const q = own(b.kind), o = { facing: l.facing, c: l.c, v: l.s + l.c * 3 }, w = R ? b.h : b.w, d = R ? b.w : b.h; if (q) q.draw[l.v](frame(g, e, l.facing), o, w, d); else HOMES[b.kind][l.v](g, e, o, w, d); },
  };
})(globalThis.LES = globalThis.LES || {});
