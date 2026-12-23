// Storybook Ink, batches I to K: what looks different in another country, in the 2.5D view (docs/ART_ASSET_LIST.md).
// js/render/iso-uk.js, iso-us.js and iso-cn.js hold the drawings; this file holds the switch and the pieces they share.
//
//   LD.of(part, kind)   the country's own drawing, or null: then the usual one is drawn. Malaysia has none: nothing changes there.
//   LD.home / town / place / fence / ...   put a drawing on the list (it also goes to DR.list, for the gallery and the tests)
// A building is drawn from its own plan: w = along the street, d = away from it, the front wall at y = d. o = { c: colours 0-3, v: variant, ... }
(function (LES) {
  'use strict';
  const DR = LES.IsoArt, HM = LES.IsoHomes; if (!DR || !HM) return;
  const T = DR.T, { C, INK, IN, FINE, mix, tones, rnd, poly, line, hash, front, side, WHITE, OAK, GLASS } = T, K = DR.K;
  const LD = LES.IsoLand = { sets: { uk: {}, us: {}, cn: {} }, force: null };
  LD.on = () => { const c = LD.force || (LES.Countries && LES.Countries.active); return LD.sets[c] ? c : null; };
  LD.of = (part, kind) => { const c = LD.on(), p = c && LD.sets[c][part]; return (p && p[kind]) || null; };
  LD.tag = () => LD.on() || ''; // goes into the name of every kept picture, so a new world in another country never shows the old one
  const BATCH = { uk: 'I', us: 'J', cn: 'K' }, put = (cc, part, kind, it) => { const s = LD.sets[cc]; (s[part] = s[part] || {})[kind] = it; return it; };
  const show = (cc, id, o) => DR.add(BATCH[cc], `${cc}.${id}`, o);
  // it = { size: [w, d] for the gallery, h: [height of each design], front, eaves, draw: [design, ...] }
  const building = part => (cc, kind, it) => { put(cc, part, kind, it); it.draw.forEach((f, i) => show(cc, `${kind}.${i}`, { w: it.size[0], d: it.size[1], h: it.h[i % it.h.length], pad: 0.95, group: part === 'homes' ? 'Homes' : 'Shops and food', draw: (G, o) => f(Object.assign(HM.tools.frame(G.g, G.e || DR.blind, G.L ? 'L' : 'R'), { e: G.e }), Object.assign({ c: i % 4, v: 0, trade: 'retail' }, o), it.size[0], it.size[1]) })); };
  LD.home = building('homes'); LD.town = building('town');
  // A public place: the same as DR.add (whole plot), with its walls for shadows and clicks: body = [x0, y0, x1, y1, eaves, roof].
  LD.place = (cc, kind, it) => put(cc, 'places', kind, Object.assign(show(cc, kind, Object.assign({ group: 'Public' }, it)), { body: it.body }));
  LD.put = put; LD.show = show;

  // ================= Shared pieces =================
  const L = LD.T = {};
  // A wall of bricks: the colour, then a few short bricks, a little lighter or darker.
  L.brick = (W, u, v, w, h, c, o = {}) => { W.rect(u, v, w, h, c, o.lw); const r = rnd(Math.round(u * 13 + v * 7 + w * 31 + h * 17) + (o.seed || 3)), n = Math.min(90, Math.round(w * h * 2.4)); for (let i = 0; i < n; i++) { const a = 0.17 + r() * 0.1, x = u + 0.05 + r() * (w - a - 0.1), y = v + 0.05 + Math.round(r() * (h - 0.14) / 0.12) * 0.12; if (w > a + 0.12 && y + 0.08 < v + h) W.rect(x, y, a, 0.085, mix(c, i % 2 ? INK : WHITE, 0.16), 0); } };
  // Painted boards: one line for each board.
  L.boards = (W, u, v, w, h, c, step = 0.22, o = {}) => { W.rect(u, v, w, h, c, o.lw); const ink = mix(W.c(c), INK, 0.26); if (o.up) for (let x = u + step; x < u + w - 0.03; x += step) W.line(x, v, x, v + h, FINE, ink); else for (let y = v + step; y < v + h - 0.03; y += step) W.line(u, y, u + w, y, FINE, ink); };
  L.stone = (W, u, v, w, h, c, o = {}) => { W.rect(u, v, w, h, c, o.lw); const r = rnd(Math.round(u * 19 + w * 23 + h * 5) + 7), n = Math.min(60, Math.round(w * h * 2)); for (let i = 0; i < n; i++) { const a = 0.18 + r() * 0.16, b = 0.12 + r() * 0.06, x = u + 0.04 + r() * (w - a - 0.08), y = v + 0.04 + r() * (h - b - 0.08); if (w > a + 0.1) W.shape([[x, y + b * 0.4], [x + a * 0.2, y + b], [x + a * 0.8, y + b * 0.95], [x + a, y + b * 0.4], [x + a * 0.7, y], [x + a * 0.2, y]], mix(c, i % 2 ? INK : WHITE, 0.14), 0, true); } };
  // A sash window with a stone lintel above.
  L.sash = (W, u, v, w, h, o = {}) => { W.window(u, v, w, h, Object.assign({ frame: WHITE }, o)); if (o.lintel !== null && !o.arch) W.rect(u - 0.1, v + h + 0.05, w + 0.2, 0.12, o.lintel || '#E9DFC8', FINE); };
  // A chimney with its pots.
  L.chimney = (G, x, y, z, h, c, pots = 2, w = 0.5, d = 0.42) => { G.box(x, y, z, x + w, y + d, z + h, c, IN); G.box(x - 0.05, y - 0.05, z + h, x + w + 0.05, y + d + 0.05, z + h + 0.09, mix(c, INK, 0.12), FINE); for (let i = 0; i < pots; i++) T.tube(G, x + w * (i + 0.5) / pots, y + d / 2, z + h + 0.09, z + h + 0.34, 0.06, C.terra); };
  // A small roof with its pointed end to the street: ridge along y. face(W) draws on the triangle (or the whole gable wall).
  L.gableY = (G, x0, x1, y0, y1, z, rise, col, o = {}) => {
    const m = (x0 + x1) / 2, ov = o.ov === undefined ? 0.14 : o.ov, a = (x1 - x0) / 2, k = 1 + ov / a, s = f => (u, t) => [m + f * a * k * (1 - t), y0 + (y1 + ov - y0) * u, z - rise * (k - 1) + rise * k * t], n = o.rows === undefined ? 3 : o.rows;
    G.slope('back', s(-1), col, 0); poly(G.g, [G.p(x0, y1, z), G.p(x1, y1, z), G.p(m, y1, z + rise)], G.shade('front', o.wall || WHITE)); if (o.face) o.face(front(G, x0, x1, y1, z)); G.slope('side', s(1), col, n, 5, Math.max(5, Math.round((y1 - y0) * 3)));
    const trim = o.trim || WHITE; for (const f of [-1, 1]) { const q = [0, 1].map(t => s(f)(1, t)); poly(G.g, [G.p(q[0][0], q[0][1], q[0][2] + 0.03), G.p(q[1][0], q[1][1], q[1][2] + 0.03), G.p(q[1][0], q[1][1], q[1][2] - 0.11), G.p(q[0][0], q[0][1], q[0][2] - 0.11)], G.shade('front', trim), FINE); }
  };
  // A window that stands out of the roof.
  L.dormer = (G, x, y0, y1, z, w, h, c, roof, o = {}) => { G.box(x - w / 2, y0, z, x + w / 2, y1, z + h, c, IN); front(G, x - w / 2, x + w / 2, y1, z).window(w * 0.22, h * 0.2, w * 0.56, h * 0.62, { frame: WHITE, off: o.off }); if (o.flat) G.box(x - w / 2 - 0.08, y0, z + h, x + w / 2 + 0.08, y1 + 0.1, z + h + 0.09, roof, FINE); else L.gableY(G, x - w / 2, x + w / 2, y0, y1, z + h, w * 0.5, roof, { rows: 0, ov: 0.09, trim: o.trim, wall: c }); };
  // A bay window: a small box in front of the wall, glass on the front and the side. n = panes along the front.
  L.bay = (G, x, y, w, out, z0, z1, c, o = {}) => { G.box(x, y, z0, x + w, y + out, z1, c, IN); const F = front(G, x, x + w, y + out, z0), S = side(G, y, y + out, x + w, z0), n = o.n || 2, a = (w - 0.12) / n, v = o.v === undefined ? 0.42 : o.v, h = Math.min(o.h || 0.85, z1 - z0 - v - 0.12); for (let i = 0; i < n; i++) F.window(0.06 + i * a + 0.07, v, a - 0.14, h, { frame: o.frame || WHITE, off: o.off && i === 0, curtain: o.curtain }); if (out > 0.3) S.window(out * 0.2, v, out * 0.6, h, { frame: o.frame || WHITE, off: o.off }); if (o.roof) { const p = [G.p(x - 0.06, y + out + 0.06, z1), G.p(x + w + 0.06, y + out + 0.06, z1), G.p(x + w - out * 0.4, y, z1 + (o.rise || 0.34)), G.p(x + out * 0.4, y, z1 + (o.rise || 0.34))]; poly(G.g, p, G.shade('front', o.roof), IN); poly(G.g, [G.p(x + w + 0.06, y, z1), p[1], p[2]], G.shade('side', o.roof), IN); } else G.box(x - 0.05, y, z1, x + w + 0.05, y + out + 0.05, z1 + 0.09, o.top || WHITE, FINE); };
  // Railings of black iron along a line on the ground.
  L.rails = (G, x0, x1, y, h = 0.55, c = '#3E3648') => { const W = front(G, x0, x1, y); for (let u = 0.04; u <= W.len; u += 0.14) W.line(u, 0, u, h, FINE * 1.3, c); W.line(0, h - 0.08, W.len, h - 0.08, IN, c); W.line(0, 0.1, W.len, 0.1, FINE, c); };
  // A long striped awning, or a plain one.
  L.awning = (G, x0, x1, y, z, out, drop, c, stripes = true) => { if (G.back) return; if (stripes) return K.awning(G, x0, x1, y, z, out, drop, c); const q = (x, a, v) => G.p(x, y + a, z + v); poly(G.g, [q(x0, 0, 0), q(x1, 0, 0), q(x1, out, -drop), q(x0, out, -drop)], G.shade('top', c)); poly(G.g, [q(x0, out, -drop), q(x1, out, -drop), q(x1, out, -drop - 0.14), q(x0, out, -drop - 0.14)], G.shade('front', c), FINE); poly(G.g, [q(x1, 0, 0), q(x1, out, -drop), q(x1, out, -drop - 0.14)], G.shade('side', c), FINE); };
  // A shop window with a painted front round it, a name board and wares behind the glass. u = from, w = wide.
  L.shop = (G, W, u, w, c, text, o = {}) => { const h = o.h || 1.7, two = [C.tomato, C.yellow, C.teal, C.mango, C.leaf, WHITE]; W.rect(u, 0, w, h, c); const dw = Math.min(0.62, w * 0.3), gx = u + 0.12, gw = w - dw - 0.42; W.rect(gx, 0.38, gw, h - 0.62, '#7A4B2C', FINE); if (G.e) W.light(W.quad(gx, 0.38, gw, h - 0.62), '#FFC463');
    const shut = /^shut(\d)/.exec(o.trade || ''); if (shut) { const c = LES.SHUT[Number(shut[1])][0]; W.rect(gx, 0.38, gw, h - 0.62, c, FINE); for (let i = 1; i < 6; i++) W.line(gx, 0.38 + i * (h - 0.62) / 6, gx + gw, 0.38 + i * (h - 0.62) / 6, 0.03); } // closed for the day
    if (o.trade === 'none') { W.rect(gx, 0.38, gw, h - 0.62, '#CFC8BC', FINE); W.rect(gx + gw / 2 - 0.4, 0.75, 0.8, 0.36, WHITE, FINE); W.line(gx + gw / 2 - 0.26, 0.93, gx + gw / 2 + 0.26, 0.93, 0.04); }
    else for (const g of G.e ? [G.g, G.e] : [G.g]) for (let i = 0, n = Math.floor(gw / 0.28); i < n; i++) { const b = 0.16 + ((i * 7 + (o.v || 0)) % 4) * 0.08, x = gx + 0.08 + i * (gw - 0.1) / n; K.trace(g, W.quad(x, 0.4, 0.18, b + 0.1)); g.fillStyle = two[(i * 5 + (o.v || 0)) % 6]; g.fill(); if (i % 2) { K.trace(g, W.quad(x - 0.02, 0.88, 0.2, 0.2)); g.fillStyle = two[(i * 3 + 2 + (o.v || 0)) % 6]; g.fill(); } }
    W.line(gx + gw / 2, 0.38, gx + gw / 2, h - 0.24, IN, W.c(c)); W.shape([[gx + 0.05, h - 0.5], [gx + 0.05, h - 0.28], [gx + gw * 0.45, h - 0.28]], 'rgba(255,255,255,.35)', 0);
    if (W.back) W.window(u + w - dw - 0.12, 0.6, dw * 0.8, 0.6); else { W.rect(u + w - dw - 0.14, 0, dw, h - 0.24, mix(c, INK, 0.28), IN); W.rect(u + w - dw - 0.04, 0.55, dw - 0.2, h - 0.9, C.sky, FINE); W.light(W.quad(u + w - dw - 0.04, 0.55, dw - 0.2, h - 0.9), '#FFD58A'); W.line(u + w - 0.24, 0.62, u + w - 0.24, 0.78, 0.04, C.yellow); }
    W.rect(u - 0.03, h, w + 0.06, o.bh || 0.42, o.board || mix(c, INK, 0.2)); if (text) T.board(G, W, u + 0.1, h + 0.03, w - 0.2, 0.36, text, null, o.ink || '#FFE9B8'); };
  // Flag bunting, lanterns in a row and other lines from a to b: draw(point, i) at n places on a hanging line.
  L.swag = (G, a, b, dip, n, draw, c = OAK) => { const P = t => { const p = [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t), q = G.p(...p); return [q[0], q[1] + dip * 4 * t * (1 - t)]; }; line(G.g, Array.from({ length: 13 }, (_, i) => P(i / 12)), FINE, c, true); for (let i = 0; i < n; i++) draw(P((i + 0.5) / n), i); };
  L.hanging = (G, x, y, z, c = [C.rose, C.yellow, C.tomato]) => { const p = G.p(x, y, z); line(G.g, [[p[0] - 0.14, p[1]], [p[0], p[1] - 0.3], [p[0] + 0.14, p[1]]], FINE); T.form(G.g, T.cloud(p[0], p[1] + 0.02, 0.24, 0.17, 7, 5), '#5DB548', { w: FINE, off: [-0.03, -0.04] }); for (const [a, b, i] of [[-0.12, 0.02, 0], [0.02, 0.09, 1], [0.13, -0.02, 2], [-0.02, -0.07, 0]]) poly(G.g, T.oval(p[0] + a, p[1] + b, 0.05, 0.045), c[i], 0.012, true); }; // a basket of flowers
  void hash; void side; void tones; void GLASS;
})(globalThis.LES = globalThis.LES || {});
