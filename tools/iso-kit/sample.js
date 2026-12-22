// The step 2 sample: one small street, drawn with iso-kit.js. Not part of the game.
(function (root) {
  'use strict';
  const K = root.IsoKit, { C, INK, iso, mix } = K;
  const bag = side => ({ side, draw(k, h) { k.Ln([[h[0], h[1]], [h[0] - 1, h[1] - 7]], 1.4); k.F([[h[0] - 5, h[1] - 7], [h[0] - 6, h[1] - 15], [h[0] - 1, h[1] - 18], [h[0] + 4, h[1] - 15], [h[0] + 3, h[1] - 7]], C.mango, { w: 1.6 }); k.Ln([[h[0], h[1] - 9], [h[0] + 4, h[1] + 1]], 1.6, C.tomato); } });
  const basket = side => ({ side, draw(k, h) { const x = h[0], y = h[1]; k.dot(x - 4, y - 8, 4, 4, C.leaf); k.dot(x + 3, y - 7, 4, 4, C.tomato); k.F([[x - 10, y - 9, 1], [x + 10, y - 9, 1], [x + 7, y - 20], [x - 7, y - 20]], C.timber, { w: 1.8 }); k.Ln([[x - 9, y - 9], [x - 4, y + 1], [x + 4, y + 1], [x + 9, y - 9]], 1.8); k.Ln([[x - 8, y - 14], [x + 8, y - 14]], 1.2); } });
  const stick = side => ({ side, draw(k, h) { k.Li([[h[0] + 3, h[1] + 3], [h[0] - 1, h[1] + 4], [h[0] - 2, h[1]], [h[0] - 3, 1]], 2.6, C.timber); } });
  const PEOPLE = {
    man: { age: 'adult', hairKind: 'short', hair: '#4A3A44', trim: k => { if (!k.back) k.Ln([[-1.5, 48], [-1.5, 29]], 1.2); for (const [x, y] of [[-8, 44], [-6, 34], [4, 41], [7, 32], [2, 31]]) { k.dot(x, y, 2.3, 1.2, C.ivory); k.dot(x, y, 1, 2.3, C.ivory); } }, top: '#4C93D9', bottom: C.navy, shoes: '#B9764A', arms: [[-7, -9, -14, -3], [5, -10, 7, -20]], hold: bag(-1), tilt: -0.07, lean: -1, walk: 0.2, skin: '#D79B6E' },
    woman: { age: 'adult', hat: 'tudung', head: C.rose, topKind: 'kurung', bottomKind: 'skirt', top: C.teal, bottom: C.teal, shoes: C.tomato, sleeve: 1, trim: k => { for (const [x, y] of [[-7, 42], [1, 36], [-8, 29], [4, 24], [-3, 18], [9, 17], [8, 40]]) { k.dot(x, y, 2, 2, C.ivory); k.dot(x, y, 0.8, 0.8, C.tomato); } }, arms: [[-3, -11, -7, -18], [4, -11, 3, -16]], hold: basket(1), tilt: 0.07, lashes: true, lean: 1 },
    boy: { age: 'child', trim: k => { k.g.lineCap = 'butt'; k.Ln([[-10.2, 25], [0, 23.4], [10.2, 25]], 3, C.ivory); }, hairKind: 'messy', hair: '#4A3A44', top: C.tomato, bottom: C.navy, bottomKind: 'shorts', shoes: C.ivory, arms: [[-7, 3, -12, 14], [8, -4, 13, 2]], mouth: 'open', tilt: 0.1, walk: 0.24, freckles: true, skin: '#D79B6E' },
    girl: { age: 'child', trim: k => { if (!k.back) { for (const a of [0, 1.26, 2.52, 3.78, 5.04]) k.dot(-1.5 + Math.cos(a) * 2.2, 24 + Math.sin(a) * 2.2, 1.5, 1.5, C.ivory); k.dot(-1.5, 24, 1.3, 1.3, C.tomato); } }, hairKind: 'bunches', top: C.yellow, bottom: C.teal, bottomKind: 'shorts', shoes: C.tomato, arms: [[-5, -5, -4, -11], [8, 2, 13, 13]], tilt: -0.1, lashes: true, lean: -1, skin: '#EDBE94' },
    elder: { age: 'elder', trim: k => { if (!k.back) for (const y of [41, 36, 31]) k.dot(-3.5, y, 0.95, 0.95, C.ivory); }, hairKind: 'elder', hair: '#EDE6DA', hat: 'songkok', head: '#3A3350', top: C.leaf, topKind: 'melayu', bottom: C.navy, bottomKind: 'sarong', shoes: '#B9764A', sleeve: 0.9, moustache: true, glasses: true, eyes: 'happy', brow: '#EDE6DA', arms: [[-6, -8, -12, -14], [5, -9, 5, -20]], hold: stick(-1), lean: -2, skin: '#C98F66', body: { belly: 2 } },
    baby: { age: 'baby', top: C.mango, bottom: C.mango }
  };
  root.SAMPLE_PEOPLE = PEOPLE;

  function scene(W, H, U, cx, cy, night, only) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.setTransform(U, 0, 0, U, W / 2 - cx * U, H / 2 - cy * U);
    const quad = (x0, y0, x1, y1, c, w = 0) => K.poly(g, [iso(x0, y0), iso(x1, y0), iso(x1, y1), iso(x0, y1)], c, w), r = K.rnd(42);
    // ground
    g.fillStyle = '#8FCF5F'; g.fillRect(-60, -60, 140, 140);
    for (let i = 0; i < 26; i++) { const p = iso(-8 + r() * 26, -10 + r() * 24); K.poly(g, K.cloud(p[0], p[1], 0.7 + r(), 0.25 + r() * 0.3, 8, 5 + i), r() < 0.5 ? '#9BD86A' : '#84C557', 0, true); }
    for (let i = 0; i < 150; i++) { const p = iso(-8 + r() * 26, -10 + r() * 24); K.line(g, [[p[0] - 0.09, p[1] - 0.1], [p[0] - 0.02, p[1]], [p[0], p[1] - 0.15], [p[0] + 0.03, p[1]], [p[0] + 0.1, p[1] - 0.1]], K.FINE, '#4F9440'); if (r() < 0.25) for (const q of [0, 0.22]) K.poly(g, K.oval(p[0] + 0.2 + q, p[1] - 0.05 + q / 3, 0.055, 0.05), r() < 0.5 ? C.ivory : C.yellow, K.FINE, true); }
    const Y0 = 0, Y1 = 3.9;
    for (const [a, b] of [[Y0 - 1.15, Y0], [Y1, Y1 + 1.15]]) { quad(-30, a, 40, b, '#F4DDB4', K.IN); for (let x = -12; x < 22; x++) { quad(x, a, x + 0.5, b, x % 2 ? '#F8E6C4' : '#EFD3A4'); K.line(g, [iso(x, a), iso(x, b)], K.FINE, '#C9A777'); K.line(g, [iso(x + 0.5, a), iso(x + 0.5, b)], K.FINE, '#C9A777'); } K.line(g, [iso(-30, (a + b) / 2), iso(40, (a + b) / 2)], K.FINE, '#C9A777'); K.line(g, [iso(-30, a), iso(40, a)], K.IN); }
    quad(-30, Y0, 40, Y1, C.road, K.IN); quad(-30, Y0, 40, Y0 + 0.16, C.ivory, K.IN); quad(-30, Y1 - 0.02, 40, Y1 + 0.14, C.ivory, K.IN); quad(-30, Y0 + 0.16, 40, Y0 + 0.42, mix(C.road, '#54366B', 0.25));
    for (let x = -12; x < 22; x += 1.6) if (x + 0.85 < 7.9 || x > 9.5) quad(x, 1.87, x + 0.85, 2.03, C.ivory);
    for (let i = 0; i < 6; i++) quad(8.2, 0.5 + i * 0.55, 9.3, 0.8 + i * 0.55, C.ivory);
    quad(0.55, -1.7, 1.6, -1.15, '#F4DDB4', K.IN);

    const things = [
      ['raintree', -2.6, -3.0], ['kampung', -0.4, -4.4], ['shophouse', 6.3, -4.0], ['mamak', 10.8, -2.9], ['table', 12.6, -0.6], ['palm', 10.3, -4.6], ['palm', 2.6, 8.3],
      ['lamp', 4.75, -0.25], ['lamp', 10.4, 4.2], ['car', 2.0, 0.3, { col: C.tomato }], ['bike', 14.0, 0.35, { col: C.teal }],
      ['bush', 3.6, -1.75, { flower: C.rose, seed: 4 }], ['bush', 5.4, -2.6, { seed: 21 }], ['bush', -0.9, -1.7, { seed: 8, flower: C.yellow }], ['bush', 9.9, -1.6, { seed: 31, flower: C.ivory }], ['bush', 5.4, 7.6, { seed: 12, flower: C.rose }], ['bush', 1.9, 5.1, { flower: C.yellow, seed: 14 }], ['bush', 8.2, 6.0, { flower: C.tomato, seed: 9 }],
      ['person', 10.5, -0.55, PEOPLE.elder], ['person', 6.5, -0.5, PEOPLE.man], ['person', 7.6, 4.6, PEOPLE.woman], ['person', 5.3, 6.0, PEOPLE.boy], ['person', 3.0, 5.4, PEOPLE.girl], ['person', 4.4, 6.5, PEOPLE.baby]
    ];
    const depth = { kampung: [1.45, 1.6], shophouse: [1.5, 1.8], mamak: [1.1, 1.0], car: [1.35, 0.7], bike: [0.8, 0.1] };
    const key = t => { const d = depth[t[0]] || [0, 0]; return t[1] + d[0] + t[2] + d[1]; };
    things.sort((a, b) => key(a) - key(b));
    // shadows on the ground: one flat tone, away from the light (to the right)
    const sh = document.createElement('canvas'); sh.width = W; sh.height = H; const s = sh.getContext('2d'); s.setTransform(g.getTransform()); s.fillStyle = '#4A2F6B';
    for (const [n, x, y, o = {}] of things) for (const q of K.D[n].shadow ? K.D[n].shadow(o) : []) {
      if (q.blob) { const p = iso(x, y); s.beginPath(); s.ellipse(p[0] + q.blob[0], p[1] + q.blob[1], q.blob[2], q.blob[3], 0, 0, 7); s.fill(); }
      else { K.trace(s, hull(q.map(v => iso(x + v[0] + v[2] * 0.5, y + v[1] - v[2] * 0.28)))); s.fill(); }
    }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = night ? 0.12 : 0.26; g.drawImage(sh, 0, 0); g.restore();
    // objects, back to front; lights go to their own layer, hidden by whatever stands in front of them
    const li = document.createElement('canvas'); li.width = W; li.height = H; const l = li.getContext('2d'), px = (x, y) => { const p = iso(x, y); return [(p[0] - cx) * U + W / 2, (p[1] - cy) * U + H / 2]; };
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
    for (const [n, x, y, o] of things) { const sp = K.sprite(n, Object.assign({}, o, n === 'person' && U < 26 ? { small: true } : 0), U), p = px(x, y); g.drawImage(sp.img, p[0] - sp.ax, p[1] - sp.ay); l.globalCompositeOperation = 'destination-out'; l.drawImage(sp.img, p[0] - sp.ax, p[1] - sp.ay); l.globalCompositeOperation = 'source-over'; l.drawImage(sp.light, p[0] - sp.ax, p[1] - sp.ay); }
    g.restore();
    if (night) nightfall(g, W, H, U, px, li, things);
    return cv;
  }
  function hull(p) { p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), h = q => { const r = []; for (const v of q) { while (r.length > 1 && c(r[r.length - 2], r[r.length - 1], v) <= 0) r.pop(); r.push(v); } r.pop(); return r; }; return h(p).concat(h(p.reverse())); }
  function nightfall(g, W, H, U, px, li, things) {
    const m = document.createElement('canvas'); m.width = W; m.height = H; const q = m.getContext('2d'); q.fillStyle = '#5665B4'; q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'lighter';
    const pool = (x, y, r, a, dz = 0) => { const p = px(x, y), k = q.createRadialGradient(0, 0, 0, 0, 0, r * U); k.addColorStop(0, `rgba(255,190,95,${a})`); k.addColorStop(0.5, `rgba(255,170,80,${a * 0.45})`); k.addColorStop(1, 'rgba(255,160,70,0)'); q.save(); q.translate(p[0], p[1] - dz * U); q.scale(1, 0.62); q.fillStyle = k; q.beginPath(); q.arc(0, 0, r * U, 0, 7); q.fill(); q.restore(); };
    for (const [n, x, y] of things) { if (n === 'lamp') pool(x + 0.3, y, 3.6, 0.85, 0.6); if (n === 'mamak') pool(x + 1.2, y + 1.7, 3.2, 0.8, 0.7); if (n === 'shophouse') pool(x + 1.5, y + 3, 2.9, 0.7, 0.5); if (n === 'kampung') pool(x + 1.5, y + 2.9, 2.2, 0.45, 0.8); if (n === 'car') pool(x + 4, y + 0.7, 1.7, 0.5); }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.drawImage(m, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 0.93; g.drawImage(li, 0, 0);
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.24; g.filter = `blur(${U * 0.16}px)`; g.drawImage(li, 0, 0); g.restore(); g.filter = 'none';
  }
  function peopleSheet(U, extra) {
    const names = Object.keys(PEOPLE), W = Math.round(U * 11), H = Math.round(U * (extra ? 4.9 : 2.7)), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.fillStyle = '#F6E7C8'; g.fillRect(0, 0, W, H);
    const put = (o, x, y, u = U) => { const s = K.sprite('person', o, u); g.fillStyle = 'rgba(74,47,107,.22)'; g.beginPath(); g.ellipse(x + 0.12 * u, y, 0.42 * u, 0.13 * u, 0, 0, 7); g.fill(); g.drawImage(s.img, x - s.ax, y - s.ay); };
    names.forEach((n, i) => put(PEOPLE[n], U * (1 + i * 1.8), U * 2.35));
    if (extra) { const u = U * 0.8, y = U * 4.5, st = (o, i) => put(o, U * (0.7 + i * 1.07), y, u), m = Object.assign({}, PEOPLE.man, { arms: null, hold: null }); for (let i = 0; i < 4; i++) st(Object.assign({}, m, { walk: i / 4 + 0.001 }), i); st(Object.assign({}, m, { view: 'back', walk: 0.25 }), 4); st(Object.assign({}, PEOPLE.woman, { view: 'back', hold: null }), 5); st(Object.assign({}, PEOPLE.girl, { view: 'back' }), 6); st(Object.assign({}, PEOPLE.man, { mask: true }), 7); st(Object.assign({}, PEOPLE.woman, { mask: true }), 8); st(Object.assign({}, m, { flip: true, skin: '#8D5A3B', top: C.mango, hairKind: 'messy' }), 9); }
    return cv;
  }
  function directions(U) { // the same two plans turned to face each street direction
    const cv = document.createElement('canvas'); cv.width = 22 * U; cv.height = 11 * U; const g = cv.getContext('2d'); g.fillStyle = '#8FCF5F'; g.fillRect(0, 0, cv.width, cv.height);
    [['kampung', 'L', 3.2, 6.4], ['kampung', 'R', 8.2, 6.4], ['shophouse', 'L', 13.6, 6.9], ['shophouse', 'R', 18.6, 6.9]].forEach(([n, f, x, y]) => { const s = K.sprite(n, { facing: f }, U); g.drawImage(s.img, x * U - s.ax, y * U - s.ay); });
    return cv;
  }
  function perf() { // how long sprites take to draw, and how much memory they need (tight boxes)
    const out = {}, list = [['kampung'], ['shophouse'], ['mamak'], ['raintree'], ['palm'], ['car'], ['bike'], ['lamp'], ['person', PEOPLE.man], ['person', PEOPLE.woman]];
    for (const U of [16, 32, 64]) { let px = 0, png = 0; const ms = {}; for (const [n, o] of list) { const t0 = performance.now(); let s; for (let i = 0; i < 5; i++) { s = K.sprite(n, o || {}, U); s.img.getContext('2d').getImageData(0, 0, 1, 1); s.light.getContext('2d').getImageData(0, 0, 1, 1); } ms[n + (o ? o.hairKind || o.hat : '')] = +((performance.now() - t0) / 5).toFixed(1);
        const d = s.img.getContext('2d').getImageData(0, 0, s.img.width, s.img.height).data; let a = 1e9, b = 1e9, c = -1, e = -1; for (let i = 3; i < d.length; i += 4) if (d[i]) { const x = (i >> 2) % s.img.width, y = (i >> 2) / s.img.width | 0; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); e = Math.max(e, y); } px += (c - a + 1) * (e - b + 1); png += s.img.toDataURL().length; }
      out['U' + U] = { ms, tightKB: Math.round(px * 4 / 1024), pngKB: Math.round(png / 1024) }; }
    // the exact mask colours: solid pixels of the mask figure, and the same figure drawn directly
    const M = new Set(Object.values(K.MASK).flat().concat([INK])), s = K.sprite('person', Object.assign({}, PEOPLE.man, { mask: true, hold: null, trim: null }), 64), d = s.img.getContext('2d').getImageData(0, 0, s.img.width, s.img.height).data; let on = 0, hit = 0; const parts = {};
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] === 255) { on++; const h = '#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase(); if (M.has(h)) hit++; for (const p in K.MASK) if (K.MASK[p].includes(h)) parts[p] = (parts[p] || 0) + 1; }
    out.mask = { solid: on, exact: +(100 * hit / on).toFixed(1), parts }; return out;
  }
  root.IsoSample = { perf, scene, peopleSheet, directions };
})(window);
