// Storybook Ink, batch B: vehicles, trees and plants, and the things that stand in a street (docs/ART_ASSET_LIST.md).
// Each entry of LES.IsoStreet.ART is [box, draw(g, lights, options)], in tiles, standing on 0, 0. Used by js/render/iso.js.
(function (LES) {
  'use strict';
  const K = globalThis.IsoKit; if (!K) return;
  const { C, INK, IN, FINE, iso, mix, tones, rnd, poly, line, form, limb, oval, cloud, cyl, frame, stroke } = K;
  const D = K.D, TYRE = '#4A4048', DUSK = '#54366B', TAU = Math.PI * 2;
  const glow = (e, p, c) => { if (!e) return; K.trace(e, p, true); e.fillStyle = c || '#FFF0B8'; e.fill(); };

  // ---------------- Vehicles ----------------
  // A vehicle is built nose first along its street. o.axis = 'x' or 'y', o.dir = 1 (towards the camera) or -1 (away: we see
  // its back). L, W = length and width in the kit's units; the whole is drawn at SCALE so it fits a lane.
  const SCALE = 0.76;
  function chassis(g, e, o, L, W) {
    const G = frame(g, e, o.axis === 'y' ? 'R' : 'L'), away = o.dir < 0, X = u => (away ? L - u : u), H = { G, away, L, W, X };
    const seen = (a, z, b, y) => { const nx = z - y, nz = b - a; return nx + nz > 0 ? (nx > nz * 1.2 ? 2 : nx > nz * 0.3 ? 1 : 0) : -1; };
    // A side profile [along, up, glass?] stretched across the body from y0 to y1.
    H.body = (pf, y0, y1, col) => {
      let q = pf; if (away) q = pf.map((_, i) => { const p = pf[pf.length - 1 - i], n = pf[pf.length - 2 - i]; return [L - p[0], p[1], n ? n[2] : 0]; });
      for (let i = 0; i + 1 < q.length; i++) { const [a, z, gl] = q[i], [b, y] = q[i + 1], k = seen(a, z, b, y); if (k < 0) continue; const f = k === 2 ? G.shade('side', col) : k === 1 ? tones(col)[1] : tones(col)[0]; poly(g, [G.p(a, y0, z), G.p(b, y0, y), G.p(b, y1, y), G.p(a, y1, z)], f, 0); stroke(g, 0.012, f); line(g, [G.p(a, y0, z), G.p(b, y0, y)], IN); if (k === 2 || (k === 1 && !gl)) line(g, [G.p(a, y0, z), G.p(a, y1, z)], FINE); if (gl) poly(g, [G.p(a, y0 + 0.08, z), G.p(b, y0 + 0.08, y), G.p(b, y1 - 0.08, y), G.p(a, y1 - 0.08, z)], C.sky, IN); }
      poly(g, q.map(p => G.p(p[0], y1, p[1])), G.shade('front', col), IN);
    };
    H.wheel = (x, y, r = 0.29, back) => { const at = (R) => Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU; return G.p(X(x) + Math.cos(a) * R, y, r + Math.sin(a) * R); }); poly(g, at(r), TYRE, IN, true); if (!back) { poly(g, at(r * 0.5), C.ivory, FINE, true); poly(g, at(r * 0.17), TYRE, 0, true); } };
    H.side = (pts, y, c, w = FINE) => poly(g, pts.map(p => G.p(X(p[0]), y, p[1])), c, w);
    H.pane = (pts, y) => H.side(pts, y, G.L ? C.sky : mix(C.sky, DUSK, 0.25));
    H.crease = (pts, y, w = FINE, c = INK) => line(g, pts.map(p => G.p(X(p[0]), y, p[1])), w, c);
    // The end that faces us: headlights and number plate, or tail lights when it drives away.
    H.end = (z, o2 = {}) => { const E = G.wall('side', 0, W, L - 0.01, 0), s = o2.w || 0.26; for (const u of [0.1, W - 0.1 - s]) { E.rect(u, z, s, 0.17, away ? C.tomato : C.ivory, FINE); E.light(E.quad(u, z, s, 0.17), away ? '#FF6A50' : '#FFF0B8'); } if (!o2.plain) { E.rect(0, 0.25, W, 0.12, C.steel, FINE); E.rect(W / 2 - 0.21, 0.27, 0.42, 0.1, C.ivory, FINE); if (!away) E.rect(W / 2 - 0.23, z - 0.07, 0.46, 0.13, C.navy, FINE); } return E; };
    return H;
  }
  // (The drawing and its lights are moved and scaled together.)
  const together = (g, e, k, x, y, f) => { const q = e && e !== g ? [g, e] : [g]; for (const c of q) { c.save(); c.scale(k, k); c.translate(x, y); } f(); for (const c of q) c.restore(); };
  const centred = (g, e, o, L, W, f) => { const c = o.axis === 'y' ? iso(W / 2, L / 2) : iso(L / 2, W / 2); together(g, e, SCALE, -c[0], -c[1], f); };
  const shadeOf = (L, W) => (g, o) => centred(g, null, o, L, W, () => shade(g, o, L, W)); // the shadow, painted under the ink line
  const shade = (g, o, L, W) => { const a = o.axis === 'y' ? [[0, 0], [W, 0], [W, L], [0, L]] : [[0, 0], [L, 0], [L, W], [0, W]], c = iso(0.38, -0.1), p = a.map(q => iso(q[0], q[1])); K.trace(g, p.concat([p[0]]).map(q => [q[0] + c[0], q[1] + c[1]])); g.fillStyle = 'rgba(74,47,107,.26)'; g.fill(); };
  const box = (l, h) => [-l, -h, l + 0.35, l * 0.62 + 0.4];
  function car(g, e, o) {
    const kind = o.kind || 'small', col = o.col || C.tomato, small = kind === 'small', L = small ? 2.35 : 2.7, W = small ? 1.2 : 1.3;
    centred(g, e, o, L, W, () => {
      const H = chassis(g, e, o, L, W), { G } = H, r = L - 0.55;
      H.wheel(o.dir < 0 ? 0.5 : r, 0.1, 0.29, true);
      if (kind === 'pickup') {
        H.body([[0, 0.25], [0, 0.9], [1.2, 0.9], [2.0, 0.92], [2.5, 0.84], [2.66, 0.7], [2.7, 0.27]], 0, W, col);
        const a = Math.min(H.X(0.12), H.X(1.1)), b = Math.max(H.X(0.12), H.X(1.1)), q = (x0, y0, x1, y1, z) => [G.p(x0, y0, z), G.p(x1, y0, z), G.p(x1, y1, z), G.p(x0, y1, z)]; poly(g, q(a, 0.12, b, W - 0.12, 0.9), mix(col, INK, 0.45), FINE);
        for (const [u, c] of [[0.3, C.timber], [0.68, C.mango]]) { const x = H.X(u) - (H.away ? 0.32 : 0); G.box(x, 0.3, 0.75, x + 0.32, 0.85, 1.12, c, FINE); }
        H.body([[1.15, 0.9], [1.2, 1.5], [1.78, 1.5, 1], [2.14, 0.9]], 0.08, W - 0.08, col); H.pane([[1.27, 0.97], [1.3, 1.38], [1.72, 1.38], [1.96, 0.97]], W - 0.08);
      } else {
        H.body(small ? [[0, 0.25], [0, 0.8], [0.08, 0.95], [1.65, 0.95], [2.15, 0.84], [2.32, 0.68], [2.35, 0.27]] : [[0, 0.25], [0, 0.74], [0.1, 0.88], [0.5, 0.93], [1.95, 0.93], [2.5, 0.82], [2.66, 0.67], [2.7, 0.27]], 0, W, col);
        const T = small ? [[0.06, 0.95, 1], [0.22, 1.52], [1.28, 1.52, 1], [1.8, 0.95]] : [[0.22, 0.93, 1], [0.55, 1.48], [1.45, 1.5, 1], [2.02, 0.93]]; H.body(T, 0.09, W - 0.09, col);
        if (small) { H.pane([[0.25, 1.0], [0.35, 1.4], [0.72, 1.4], [0.72, 1.0]], W - 0.09); H.pane([[0.82, 1.0], [0.82, 1.4], [1.22, 1.4], [1.56, 1.0]], W - 0.09); } else { H.pane([[0.45, 0.98], [0.64, 1.37], [0.94, 1.38], [0.94, 0.98]], W - 0.09); H.pane([[1.04, 0.98], [1.04, 1.38], [1.42, 1.37], [1.78, 0.98]], W - 0.09); }
      }
      const door = small ? 0.77 : kind === 'pickup' ? 1.16 : 0.98; H.crease([[door, 0.86], [door, 0.4]], W); H.crease([[door + 0.85, 0.86], [door + 0.8, 0.6]], W); H.crease([[door + 0.12, 0.72], [door + 0.28, 0.72]], W, IN);
      if (kind === 'police') { H.side([[0.02, 0.5], [L - 0.05, 0.5], [L - 0.05, 0.68], [0.02, 0.68]], W, C.navy); for (let i = 0; i < 6; i++) H.side([[0.3 + i * 0.36, 0.5], [0.48 + i * 0.36, 0.5], [0.48 + i * 0.36, 0.59], [0.3 + i * 0.36, 0.59]], W, C.yellow, 0); }
      if (kind === 'taxi' && col === C.yellow) for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) H.side([[0.1 + i * 0.27, 0.52 + j * 0.09], [0.37 + i * 0.27, 0.52 + j * 0.09], [0.37 + i * 0.27, 0.61 + j * 0.09], [0.1 + i * 0.27, 0.61 + j * 0.09]], W, INK, 0);
      H.wheel(0.55, W + 0.01); H.wheel(r, W + 0.01); H.end(0.5);
      const top = small ? 1.52 : 1.49, cx = H.X(small ? 0.8 : 1.0);
      if (kind === 'taxi') { G.box(cx - 0.12, W / 2 - 0.28, top, cx + 0.12, W / 2 + 0.28, top + 0.2, C.ivory, FINE); if (e) glow(e, [G.p(cx + 0.12, W / 2 - 0.28, top), G.p(cx + 0.12, W / 2 + 0.28, top), G.p(cx + 0.12, W / 2 + 0.28, top + 0.2), G.p(cx + 0.12, W / 2 - 0.28, top + 0.2)], '#FFE39A'); }
      if (kind === 'police') for (const [k, c, on] of [[-0.42, '#E8503A', o.siren === 1], [0.02, '#3A86FF', o.siren === 2]]) { G.box(cx - 0.12, W / 2 + k, top, cx + 0.12, W / 2 + k + 0.4, top + 0.18, on ? c : mix(c, INK, 0.35), FINE); if (on) { const p = G.p(cx, W / 2 + k + 0.2, top + 0.1); glow(e, oval(p[0], p[1], 0.42, 0.34), c); } }
      if (kind === 'lux') H.crease([[0.1, 0.62], [L - 0.15, 0.62]], W, 0.035, C.yellow);
    });
  }
  function van(g, e, o) { // a lorry: a cab and a box
    const L = 3.3, W = 1.4, col = o.col || C.teal;
    centred(g, e, o, L, W, () => {
      const H = chassis(g, e, o, L, W), { G } = H; H.wheel(H.away ? 0.6 : 2.7, 0.1, 0.32, true);
      const cab = () => { H.body([[2.3, 0.28], [2.3, 1.85], [2.85, 1.85, 1], [3.12, 1.1], [3.28, 1.0], [3.3, 0.28]], 0.04, W - 0.04, col); H.pane([[2.45, 1.12], [2.45, 1.7], [2.8, 1.7], [2.98, 1.12]], W - 0.04); H.crease([[2.42, 1.05], [2.42, 0.45]], W - 0.04); };
      const load = () => { const a = Math.min(H.X(0), H.X(2.22)), b = Math.max(H.X(0), H.X(2.22)); G.box(a, 0, 0.3, b, W, 0.48, TYRE, FINE); G.box(a, 0, 0.48, b, W, 2.15, C.ivory); H.side([[0.05, 0.95], [2.17, 0.95], [2.17, 1.3], [0.05, 1.3]], W, col); for (const u of [0.55, 1.1, 1.65]) H.crease([[u, 0.55], [u, 2.1]], W, 0.014); };
      if (H.away) { cab(); load(); const E = G.wall('side', 0, W, L - 0.01, 0); E.rect(0.12, 0.6, W - 0.24, 1.4, mix(C.ivory, C.steel, 0.4), FINE); E.line(W / 2, 0.6, W / 2, 2.0, FINE); } else { load(); cab(); }
      H.wheel(0.6, W + 0.01, 0.32); H.wheel(2.7, W + 0.01, 0.32); H.end(H.away ? 0.33 : 0.55, { plain: H.away, w: 0.22 });
    });
  }
  function coach(g, e, o) { // the town bus and a train carriage
    if (o.kind === 'bus' && !o.plain && LES.IsoLand && LES.IsoLand.of('look', 'bus')) o = Object.assign({}, o, LES.IsoLand.of('look', 'bus'), { line: o.col });
    const train = o.kind === 'train', L = train ? 2.35 : 4.3, W = train ? 1.3 : 1.45, top = train ? 2.2 : o.deck ? 3.5 : 2.3, col = o.paint || o.col || C.teal, z0 = 0.3;
    centred(g, e, o, L, W, () => {
      const H = chassis(g, e, o, L, W), { G } = H, lo = train && !o.engine ? C.ivory : col; if (!train) H.wheel(H.away ? 0.8 : 3.4, 0.1, 0.33, true);
      if (o.engine && !H.away) H.body([[0, z0], [0, top], [1.7, top, 1], [2.15, top - 0.55], [2.35, 1.0], [2.35, z0]], 0, W, lo); else G.box(0, 0, z0, L, W, top, lo);
      if (!(o.engine && !H.away)) G.box(0.12, 0.12, top, L - 0.12, W - 0.12, top + 0.1, mix(lo, C.steel, 0.5), FINE);
      const S = (u0, u1, v0, v1, c, w) => H.side([[u0, v0], [u1, v0], [u1, v1], [u0, v1]], W, c, w), lit = (u0, u1, v0, v1) => { if (e) { K.trace(e, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(p => G.p(H.X(p[0]), W, p[1]))); e.fillStyle = '#FFE0A0'; e.fill(); } };
      S(0, L - (o.engine ? 0.12 : 0), z0 + 0.42, z0 + 0.6, train ? C.tomato : C.ivory, FINE);
      const n = train ? 3 : 6, m = L - (o.engine ? 0.75 : 0.1); for (let i = 0; i < n; i++) { const a = 0.14 + i * (m - 0.1) / n, b = a + (m - 0.1) / n - 0.1, door = !train && i === n - 1; if (door) { S(a, b, 0.42, 1.95, G.L ? C.sky : mix(C.sky, DUSK, 0.25), IN); H.crease([[(a + b) / 2, 0.42], [(a + b) / 2, 1.95]], W); lit(a, b, 0.42, 1.95); } else { S(a, b, 1.2, 1.88, G.L ? C.sky : mix(C.sky, DUSK, 0.25), IN); lit(a, b, 1.2, 1.88); } }
      if (o.deck) { S(0, L, 2.02, 2.24, C.ivory, FINE); for (let i = 0; i < 6; i++) { const a = 0.14 + i * (L - 0.2) / 6, b = a + (L - 0.2) / 6 - 0.1; S(a, b, 2.42, 3.12, G.L ? C.sky : mix(C.sky, DUSK, 0.25), IN); lit(a, b, 2.42, 3.12); } }
      if (o.school) for (const v of [0.98, 1.08]) S(0, L, v, v + 0.045, INK, 0);
      if (train) for (const u of [0.5, L - 0.6]) { H.wheel(u, W + 0.01, 0.24); H.wheel(u + 0.28, W + 0.01, 0.24); } else { H.wheel(0.8, W + 0.01, 0.33); H.wheel(3.4, W + 0.01, 0.33); }
      if (train && !o.engine) { const E = G.wall('side', 0, W, L, 0); E.rect(W / 2 - 0.25, 0.4, 0.5, 1.5, C.steel, FINE); return; }
      const E = H.end(train ? 0.6 : 0.55, { plain: train }); if (!train) { E.rect(0.12, 1.1, W - 0.24, 0.78, C.sky, IN); E.rect(0.25, 1.95, W - 0.5, 0.22, INK, FINE); if (o.deck) E.rect(0.12, 2.42, W - 0.24, 0.72, C.sky, IN); if (o.line && !o.school) E.rect(0.12, 0.92, W - 0.24, 0.12, o.line, FINE); if (!H.away) { E.rect(0.4, 2.0, W - 0.8, 0.11, C.yellow, 0); E.light(E.quad(0.4, 2.0, W - 0.8, 0.11), '#FFC94D'); } }
    });
  }
  function bike(g, e, o) { // a motorbike or a bicycle, with its rider (o.man = the kit's options for the person)
    const pedal = o.kind === 'bicycle', L = 1.75, W = 0.1;
    centred(g, e, o, L, W, () => {
      const G = frame(g, e, o.axis === 'y' ? 'R' : 'L'), away = o.dir < 0, X = u => (away ? L - u : u), c = o.col || C.teal, S = y => p => p.map(q => { const s = G.p(X(q[0]), y, q[1]); return q[2] ? [s[0], s[1], 1] : s; }), A = S(0.1), B = S(0);
      const ring = (x, r, f, z = 0.27) => f(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; }));
      const man = () => { if (!o.man) return; const p = G.p(X(pedal ? 0.6 : 0.55), 0.05, pedal ? 0.42 : 0.36); g.save(); g.translate(p[0], p[1]); const k = 0.98 / SCALE; g.scale(k, k); K.person(g, o.man); g.restore(); };
      const bar = () => { limb(g, [G.p(X(1.18), -0.2, 1.08), G.p(X(1.2), 0.1, 1.05), G.p(X(1.18), 0.38, 1.08)], 0.06, C.navy); const h = G.p(X(away ? 0.04 : 1.33), 0.1, away ? 0.72 : 0.9); form(g, oval(h[0], h[1], away ? 0.07 : 0.1, away ? 0.06 : 0.1), away ? C.tomato : C.ivory, { off: [-0.03, -0.03] }); glow(e, oval(h[0], h[1], 0.09, 0.09), away ? '#FF6A50' : '#FFF0B8'); };
      const frameOf = () => {
        if (pedal) { for (const x of [0.32, 1.42]) { const R = ring(x, 0.33, A, 0.33); K.trace(g, R, true); g.strokeStyle = TYRE; g.lineWidth = 0.075; g.stroke(); line(g, A([[x - 0.3, 0.33], [x + 0.3, 0.33]]), 0.014, C.steel); line(g, A([[x, 0.03], [x, 0.63]]), 0.014, C.steel); } for (const l of [[[0.32, 0.33], [0.62, 0.8], [1.2, 0.85], [0.8, 0.33], [0.32, 0.33]], [[0.8, 0.33], [0.6, 0.92]], [[1.42, 0.33], [1.2, 0.85], [1.18, 1.05]]]) limb(g, A(l), 0.055, c); form(g, A([[0.42, 0.9], [0.5, 0.99], [0.78, 0.96], [0.74, 0.9]]), TYRE); return; }
        for (const x of [0.3, 1.45]) { poly(g, ring(x, 0.27, B), TYRE, IN, true); poly(g, ring(x, 0.27, A), TYRE, IN, true); poly(g, ring(x, 0.15, A), C.steel, FINE, true); }
        limb(g, A([[1.45, 0.28], [1.25, 0.95]]), 0.07, C.steel); const bod = [[0.05, 0.62], [0.2, 0.78], [0.75, 0.74], [0.95, 0.5], [1.12, 0.98], [1.32, 0.95], [1.2, 0.5], [1.0, 0.3], [0.55, 0.3], [0.4, 0.5]]; poly(g, B(bod), tones(c)[2], IN, true); form(g, A(bod), c, { off: [-0.04, -0.07] }); form(g, A([[0.08, 0.74], [0.15, 0.88], [0.5, 0.88], [0.85, 0.84], [0.82, 0.74], [0.45, 0.74]]), C.navy, { off: [-0.02, -0.04] }); form(g, A([[1.28, 0.52, 1], [1.72, 0.48, 1], [1.68, 0.58], [1.45, 0.62]]), c);
      };
      if (away) { bar(); frameOf(); man(); } else { frameOf(); if (!pedal) { man(); bar(); } else { bar(); man(); } }
      if (o.crate) { const x = X(0.12), a = Math.min(x, x + (away ? -0.55 : 0.55) * (away ? -1 : -1)); G.box(Math.min(a, x) , -0.22, 0.85, Math.max(a, x) , 0.32, 1.4, C.mango, FINE); }
    });
  }

  // ---------------- Trees and plants ----------------
  const leafy = o => (o.season === 'autumn' ? { leaf: '#E8A44A', dark: '#C9703A' } : o.season === 'winter' ? { leaf: '#A39A78', dark: '#847B60' } : o.season === 'spring' ? { leaf: '#F2B8CF', dark: '#7DBB62' } : {});
  const flowers = (g, n, seed, x, y, rx, ry, c) => { const r = rnd(seed); for (let i = 0; i < n; i++) { const a = r() * TAU, k = Math.sqrt(r()); poly(g, oval(x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k, 0.075, 0.07), c, FINE, true); } };
  const scaled = (g, k, f) => { g.save(); g.scale(k, k); f(); g.restore(); };
  const ART = {
    rain: [[-3.0, -4.8, 3.0, 0.7], (g, e, o) => scaled(g, 0.82, () => D.raintree.draw(g, e, Object.assign({ snow: o.snow }, leafy(o))))],
    palm: [[-2.4, -5.1, 2.4, 0.6], (g, e, o) => scaled(g, 0.92, () => D.palm.draw(g, e))],
    pine: [[-1.6, -4.7, 1.6, 0.5], (g, e, o) => { form(g, [[-0.16, 0.05], [0.18, 0.05], [0.13, -0.9, 1], [-0.12, -0.9, 1]], mix(C.timber, INK, 0.3), { off: [-0.07, 0] }); const c = mix(C.forest, C.leaf, 0.12); for (const [y, w, h] of [[-0.55, 1.35, 1.5], [-1.5, 1.12, 1.35], [-2.4, 0.85, 1.25], [-3.2, 0.55, 1.05]]) { const n = 5, p = [[0, y - h, 1]]; for (let i = 0; i <= n; i++) { const x = w - 2 * w * i / n; p.push([x, y + (i % 2 ? 0.02 : 0.16) - Math.abs(x / w) * 0.12, 1]); } form(g, p, c, { off: [-0.12, -0.06] }); if (o.snow) poly(g, [[0, y - h, 1], [w * 0.42, y - h * 0.45], [w * 0.12, y - h * 0.52], [-w * 0.1, y - h * 0.38], [-w * 0.4, y - h * 0.48]], '#F4F8FB', FINE, true); } }],
    banana: [[-1.7, -3.5, 1.7, 0.5], g => { const leaf = (x0, y0, x1, y1, bend, c) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - bend, up = [], lo = [], mid = []; for (let i = 0; i <= 7; i++) { const t = i / 7, x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * mx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * my + t * t * y1, w = 0.3 * Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.94)); mid.push([x, y]); up.push([x - w * 0.35, y - w]); lo.unshift([x + w * 0.35, y + w * (i % 2 ? 0.75 : 1)]); } form(g, up.concat(lo), c, { off: [-0.05, -0.08] }); line(g, mid, FINE, tones(c)[2], true); }; const dk = mix(C.forest, C.leaf, 0.45);
      leaf(0.05, -1.7, 0.7, -3.1, 0.3, dk); leaf(-0.05, -1.7, -0.75, -3.0, 0.3, dk); form(g, [[-0.22, 0.06], [0.24, 0.06], [0.13, -1.0], [0.12, -1.8], [-0.12, -1.8], [-0.13, -1.0]], mix(C.leaf, C.timber, 0.55), { off: [-0.08, 0] }); leaf(0.05, -1.75, 1.45, -1.35, 0.95, C.leaf); leaf(-0.05, -1.75, -1.45, -1.3, 0.95, C.leaf); leaf(0, -1.75, 0.15, -3.05, 0.1, C.leaf); limb(g, [[0.1, -1.7], [0.34, -1.5], [0.36, -1.25]], 0.06, dk); for (let i = 0; i < 4; i++) form(g, [[0.22, -1.35 + i * 0.1], [0.36, -1.28 + i * 0.1], [0.52, -1.38 + i * 0.1], [0.36, -1.2 + i * 0.1]], C.yellow, { w: FINE }); }],
    bamboo: [[-1.5, -4.3, 1.5, 0.5], (g, e, o) => { const r = rnd(7), c = '#A8C35A'; for (let i = 0; i < 7; i++) { const x = -0.55 + i * 0.18, y = (i % 2) * 0.12, h = 2.7 + r() * 0.9, b = (x + 0.02) * 0.75 + (r() - 0.5) * 0.3, at = t => [x + b * t * t, y - h * t]; limb(g, [at(0), at(0.35), at(0.7), at(1)], 0.1, i % 3 ? c : mix(c, C.forest, 0.25)); for (let k = 1; k < 6; k++) { const p = at(k / 6); line(g, [[p[0] - 0.05, p[1]], [p[0] + 0.05, p[1]]], FINE); } for (let k = 0; k < 4; k++) { const p = at(0.55 + k * 0.15), s = k % 2 ? 1 : -1; form(g, [p, [p[0] + s * 0.25, p[1] - 0.12], [p[0] + s * 0.55, p[1] + 0.1, 1], [p[0] + s * 0.22, p[1] + 0.05]], o.snow ? '#DDE9DD' : C.leaf, { w: FINE, off: [-0.03, -0.03] }); } } }],
    bush: [[-0.9, -1.0, 0.9, 0.4], (g, e, o) => { form(g, cloud(0, -0.28, 0.6, 0.36, 8, 3 + (o.v || 0), 0.3), o.snow ? '#EAF2EE' : leafy(o).dark || C.leaf, { off: [-0.07, -0.1] }); if (!o.snow && o.season !== 'winter' && o.v % 2) flowers(g, 5, o.v + 2, 0, -0.34, 0.42, 0.2, [C.yellow, C.rose, C.ivory][o.v % 3]); }],
    hibiscus: [[-1.0, -1.5, 1.0, 0.4], (g, e, o) => { form(g, cloud(0, -0.55, 0.68, 0.62, 9, 5, 0.25), o.snow ? '#EAF2EE' : mix(C.forest, C.leaf, 0.55), { off: [-0.08, -0.14] }); if (!o.snow) for (const [x, y] of [[-0.32, -0.8], [0.22, -0.92], [0.4, -0.45], [-0.12, -0.42], [-0.45, -0.38]]) { form(g, cloud(x, y, 0.15, 0.14, 5, 3), C.tomato, { w: FINE, off: [-0.02, -0.03] }); poly(g, oval(x, y, 0.035, 0.035), C.yellow, 0, true); } }],
    flowerbed: [[-1.2, -0.8, 1.2, 0.7], (g, e, o) => { const G = frame(g, e, 'L'); G.box(-0.8, -0.3, 0, 0.8, 0.3, 0.16, C.terra, FINE); poly(g, [G.p(-0.72, -0.22, 0.16), G.p(0.72, -0.22, 0.16), G.p(0.72, 0.22, 0.16), G.p(-0.72, 0.22, 0.16)], '#8A5A3A', FINE); const col = [C.tomato, C.yellow, C.rose, C.ivory]; for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) { const p = iso(-0.6 + i * 0.24, -0.1 + j * 0.2, 0.16); form(g, cloud(p[0], p[1] - 0.05, 0.12, 0.08, 5, i + 2), o.snow ? '#EAF2EE' : C.leaf, { w: FINE, off: [0, 0] }); if (!o.snow && o.season !== 'winter') poly(g, oval(p[0], p[1] - 0.16, 0.07, 0.065), col[(i + j + (o.v || 0)) % 4], FINE, true); } }],

    // ---------------- Street things ----------------
    lamp: [[-2.2, -3.4, 2.2, 1.3], (g, e, o) => { const r = e && e.createRadialGradient(0.4, 0.25, 0, 0.4, 0.25, 1.7); together(g, e, 0.88, 0, 0, () => D.lamp.draw(g, e)); if (r) { r.addColorStop(0, 'rgba(255,190,95,.75)'); r.addColorStop(1, 'rgba(255,170,70,0)'); e.save(); e.translate(0, 0.14); e.scale(1, 0.5); e.fillStyle = r; e.beginPath(); e.arc(0.4, 0.25, 1.7, 0, TAU); e.fill(); e.restore(); } }],
    signal: [[-0.6, -2.9, 0.6, 0.3], (g, e, o) => { cyl(g, 0, 0, 0, 0.16, 0.12, C.steel); limb(g, [[0, -0.15], [0, -1.6]], 0.08, '#5B616B'); form(g, [[-0.24, -1.45, 1], [0.24, -1.45, 1], [0.24, -2.65], [-0.24, -2.65]], '#3E434C', { off: [-0.05, 0] }); [['red', '#FF5A48', -2.4], ['amber', '#FFC21A', -2.06], ['green', '#5BDB8E', -1.72]].forEach(([k, c, y]) => { poly(g, oval(0, y, 0.13, 0.13), o.on === k ? c : '#23262C', FINE, true); if (o.on === k) glow(e, oval(0, y, 0.2, 0.2), c); }); }],
    stop: [[-1.7, -3.0, 1.7, 1.2], (g, e, o) => { // the bus shelter, with the sign in the line's colour
      const G = frame(g, e, 'L'); if (!o.sign) { for (const x of [-0.95, 0.88]) G.box(x, -0.42, 0, x + 0.07, -0.35, 1.95, C.steel, FINE); const W = G.wall('front', -0.9, 0.9, -0.38, 0); g.save(); g.globalAlpha *= 0.55; W.rect(0, 0.35, 1.8, 1.35, C.sky, 0); g.restore(); W.rect(1.15, 0.5, 0.5, 0.95, C.ivory, FINE); W.rect(1.22, 0.95, 0.36, 0.42, o.col, 0); G.box(-0.8, -0.32, 0.36, 0.3, -0.05, 0.44, C.timber, FINE); for (const x of [-0.7, 0.12]) G.box(x, -0.25, 0, x + 0.07, -0.1, 0.36, C.steel, FINE); G.box(-1.1, -0.55, 1.95, 1.1, 0.22, 2.08, o.col); W.light(W.quad(1.15, 0.5, 0.5, 0.95), '#FFF0B8'); }
      const x = o.sign ? 0 : 1.2, p = iso(x, 0.15); limb(g, [[p[0], p[1]], [p[0], p[1] - 2.25]], 0.06, '#5B616B'); form(g, [[p[0] - 0.33, p[1] - 1.75], [p[0] + 0.33, p[1] - 1.75], [p[0] + 0.33, p[1] - 2.4], [p[0] - 0.33, p[1] - 2.4]], o.col, { off: [-0.05, -0.04] }); poly(g, [[p[0] - 0.2, p[1] - 1.92], [p[0] + 0.2, p[1] - 1.92], [p[0] + 0.2, p[1] - 2.22], [p[0] - 0.2, p[1] - 2.22]], C.ivory, FINE); line(g, [[p[0] - 0.2, p[1] - 2.04], [p[0] + 0.2, p[1] - 2.04]], FINE); }],
    bench: [[-1.2, -1.4, 1.2, 0.8], g => LES.IsoPeople.SEAT.bench(g)],
    bin: [[-0.5, -1.0, 0.5, 0.3], (g, e, o) => { cyl(g, 0, 0, 0, 0.55, 0.19, o.v % 2 ? C.forest : '#4C93D9', { taper: 0.85 }); const p = iso(0, 0, 0.55); form(g, oval(p[0], p[1] - 0.05, 0.21, 0.13), tones(C.steel)[1], { w: FINE, off: [-0.03, -0.03] }); poly(g, [[-0.1, -0.42], [0.08, -0.36], [0.08, -0.29], [-0.1, -0.35]], INK, 0); }],
    postbox: [[-0.5, -1.6, 0.5, 0.3], g => { cyl(g, 0, 0, 0, 0.12, 0.22, INK); cyl(g, 0, 0, 0.12, 1.05, 0.19, C.tomato); const p = iso(0, 0, 1.05); form(g, [[-0.24, p[1] + 0.02], [-0.2, p[1] - 0.16], [0, p[1] - 0.24], [0.2, p[1] - 0.16], [0.24, p[1] + 0.02], [0, p[1] + 0.12]], C.tomato, { off: [-0.04, -0.04] }); line(g, [[-0.12, -0.82], [0.1, -0.8]], 0.05); poly(g, [[-0.11, -0.65], [0.09, -0.63], [0.09, -0.4], [-0.11, -0.42]], C.ivory, FINE); }],
    hydrant: [[-0.5, -1.0, 0.5, 0.3], g => { cyl(g, 0, 0, 0, 0.1, 0.19, C.mango); cyl(g, 0, 0, 0.1, 0.52, 0.13, C.tomato); for (const s of [-1, 1]) form(g, oval(s * 0.17, -0.38, 0.08, 0.07), C.yellow, { w: FINE, off: [-0.02, -0.02] }); form(g, [[-0.16, -0.5], [-0.12, -0.66], [0, -0.73], [0.12, -0.66], [0.16, -0.5], [0, -0.44]], C.tomato, { off: [-0.03, -0.03] }); }],
    rack: [[-1.3, -1.4, 1.3, 0.9], g => { const G = frame(g, null, 'L'); for (let i = 0; i < 4; i++) { const x = -0.6 + i * 0.4, a = G.p(x, 0.18, 0), b = G.p(x, 0.18, 0.5), c = G.p(x, -0.18, 0.5), d = G.p(x, -0.18, 0); limb(g, [d, c, b, a], 0.05, C.steel); } g.save(); const p = iso(0.05, 0.02); g.translate(p[0], p[1]); bike(g, null, { kind: 'bicycle', axis: 'y', dir: 1, col: C.teal, still: true }); g.restore(); }],
    cart: [[-1.45, -2.9, 1.45, 1.05], (g, e, o) => { const G = frame(g, e, 'L'), c = [C.tomato, C.teal, C.mango][o.v % 3]; const wh = (x, y) => { poly(g, Array.from({ length: 14 }, (_, i) => G.p(x + Math.cos(i / 14 * TAU) * 0.24, y, 0.24 + Math.sin(i / 14 * TAU) * 0.24)), TYRE, IN, true); poly(g, Array.from({ length: 12 }, (_, i) => G.p(x + Math.cos(i / 12 * TAU) * 0.1, y, 0.24 + Math.sin(i / 12 * TAU) * 0.1)), C.ivory, FINE, true); }; G.box(-0.65, -0.32, 0.3, 0.65, 0.32, 0.95, c); const F = G.wall('front', -0.65, 0.65, 0.32, 0.3); for (let i = 0; i < 5; i += 2) F.rect(i * 0.26, 0.04, 0.26, 0.5, C.ivory, 0); G.box(-0.7, -0.37, 0.95, 0.7, 0.37, 1.02, C.steel, FINE); for (const [x, k] of [[-0.35, C.mango], [0.05, C.leaf], [0.4, C.yellow]]) cyl(g, ...(G.L ? [x, 0] : [0, x]), 1.02, 1.22, 0.13, k); wh(-0.35, 0.34); wh(0.35, 0.34); for (const x of [-0.6, 0.55]) G.box(x, -0.03, 1.02, x + 0.05, 0.02, 1.9, C.ivory, FINE); K.awning(G, -0.75, 0.75, -0.4, 2.2, 0.85, 0.32, c); }],
    news: [[-1.3, -2.6, 1.3, 0.9], (g, e, o) => { const G = frame(g, e, 'L'); G.box(-0.6, -0.4, 0, 0.6, 0.15, 1.7, C.forest); const F = G.wall('front', -0.6, 0.6, 0.15, 0); F.rect(0.1, 0.7, 1.0, 0.8, '#5A4A5E', FINE); F.light(F.quad(0.1, 0.7, 1.0, 0.8), '#FFD58A'); for (let i = 0; i < 4; i++) F.rect(0.14 + i * 0.24, 0.95, 0.19, 0.3, [C.tomato, C.yellow, C.teal, C.rose][i], FINE); G.box(-0.6, 0.15, 0.55, 0.6, 0.45, 0.68, C.timber, FINE); for (let i = 0; i < 3; i++) G.box(-0.5 + i * 0.36, 0.18, 0.68, -0.22 + i * 0.36, 0.42, 0.74 + (i % 2) * 0.05, C.ivory, FINE); G.box(-0.72, -0.5, 1.7, 0.72, 0.4, 1.84, C.mango); }],
    cone: [[-0.4, -0.9, 0.4, 0.3], g => { poly(g, [iso(-0.18, -0.18), iso(0.18, -0.18), iso(0.18, 0.18), iso(-0.18, 0.18)], C.mango, FINE); form(g, [[-0.15, 0.0], [0, 0.07], [0.15, 0.0], [0.04, -0.62], [-0.04, -0.62]], C.mango, { off: [-0.05, 0] }); poly(g, [[-0.1, -0.24], [0, -0.2], [0.1, -0.24], [0.075, -0.38], [0, -0.35], [-0.075, -0.38]], C.ivory, 0); }],
    phone: [[-0.8, -2.6, 0.8, 0.6], (g, e) => { const G = frame(g, e, 'L'), c = C.tomato; G.box(-0.32, -0.32, 0, 0.32, 0.32, 1.95, c); for (const f of ['front', 'side']) { const W = G.wall(f, -0.32, 0.32, 0.32, 0); W.rect(0.1, 0.4, 0.44, 1.2, C.sky, IN); for (const v of [0.8, 1.2]) W.line(0.1, v, 0.54, v, FINE, W.c(C.ivory)); W.line(0.32, 0.4, 0.32, 1.6, FINE, W.c(C.ivory)); W.rect(0.08, 1.68, 0.48, 0.16, C.ivory, FINE); W.light(W.quad(0.1, 0.4, 0.44, 1.2), '#FFF0B8'); } G.box(-0.36, -0.36, 1.95, 0.36, 0.36, 2.08, c); }],

    // ---------------- Vehicles ----------------
    car: [box(1.75, 2.1), (g, e, o) => car(g, e, o), shadeOf(2.6, 1.27)],
    lorry: [box(2.1, 2.7), (g, e, o) => van(g, e, o), shadeOf(3.3, 1.4)],
    bus: [box(2.6, 4.2), (g, e, o) => coach(g, e, o), shadeOf(4.3, 1.45)],
    train: [box(1.7, 2.7), (g, e, o) => coach(g, e, o), shadeOf(2.35, 1.3)],
    bike: [[-1.3, -2.5, 1.3, 0.9], (g, e, o) => bike(g, e, o), g => { g.beginPath(); g.ellipse(0.12, 0.02, 0.66, 0.26, 0, 0, TAU); g.fillStyle = 'rgba(74,47,107,.26)'; g.fill(); }],
  };
  // Which vehicle someone drives (drawing only): by their job, else always the same one for the same person.
  const VAN = new Set(['warehouseop', 'factory']), TRUCK = new Set(['construction', 'carpenter', 'plumber', 'electrician', 'mechanic']);
  const PAINT = [C.tomato, '#4C93D9', C.ivory, C.teal, '#B7C0CC', '#8E6BB0', C.navy, C.mango];
  function drives(w, it) {
    const p = it.p, col = PAINT[p.id % 8], job = p.job && p.job.jobId, a = p.plan && p.plan.find(s => s && s.act === 'GIG' && s.sub === 'ehailing');
    if (it.mode === 1) return w.cfg.country === 'us' ? ['car', { kind: 'small', col }] : ['bike', { kind: 'motor', col }]; // (the first step up is a used car in the US)
    if (a) return ['car', { kind: 'taxi', col: (LES.IsoLand && LES.IsoLand.of('look', 'taxi')) || C.yellow }];
    if (it.mode === 3) return ['car', { kind: 'lux', col: '#4A4458' }];
    if (VAN.has(job)) return ['lorry', { col }]; if (TRUCK.has(job)) return ['car', { kind: 'pickup', col }];
    return ['car', { kind: p.id % 3 ? 'small' : 'family', col }];
  }
  // What stands along the streets, always the same for the same map: things on free pavement, on the far side of the street.
  // taken(x, y, r) says whether a place is free; kinds near the shops differ from those near the homes.
  const SHOPS = ['bin', 'rack', 'bench', 'postbox', 'news', 'cart', 'bin', 'phone', 'flowerbed', 'cart'], HOMES = ['hibiscus', 'bin', 'hydrant', 'flowerbed', 'postbox', 'bench', 'hibiscus', 'bin'], YARDS = ['cone', 'bin', 'cone', 'hydrant'];
  const TURNS = new Set(['rack', 'bench', 'news', 'cart', 'phone', 'flowerbed']), SIZE = { bench: 0.55, rack: 0.6, cart: 0.6, news: 0.6, flowerbed: 0.6, phone: 0.32, hibiscus: 0.3 }, TALL = { cart: 2.2, news: 1.9, phone: 2.1, postbox: 1.3 };
  function along(q, i, near, h) { const list = near === 'shop' ? SHOPS : near === 'work' ? YARDS : HOMES, k = list[h % list.length]; return !q.h && TURNS.has(k) ? 'bin' : k; }
  const art = name => (LES.IsoLand && LES.IsoLand.of('street', name)) || ART[name]; // (another country's own drawing, if it has one)
  LES.IsoStreet = { ART, art, drives, along, SIZE, TALL, PAINT };
})(globalThis.LES = globalThis.LES || {});
