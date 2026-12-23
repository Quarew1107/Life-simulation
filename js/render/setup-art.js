// Pictures for the starting settings (js/ui/setup.js): little towns of every size and country, faces of every age and
// small ink signs for money, the economy and crime. Everything is drawn by code with the same pieces as the town.
//   LES.SetupArt.town(canvas, w, h, { country, size, sky, evening })   size = kampung .. metropolis, or 'home' (one home and a shop)
//   LES.SetupArt.face(canvas, w, { country, age, sex })       LES.SetupArt.sign(key, value) = an SVG text, or ''
(function (LES) {
  'use strict';
  const K = globalThis.IsoKit; if (!K || !LES.IsoHomes || !LES.IsoTown || !LES.IsoPlaces) return;
  const DR = LES.IsoArt, HM = LES.IsoHomes, TW = LES.IsoTown, PL = LES.IsoPlaces, ST = LES.IsoStreet, iso = K.iso, SA = LES.SetupArt = {};
  // Every scene: how many tiles wide, where the two streets run, and the buildings: kind, x, y, w, h, door side, number.
  const row = (kind, n, x, y, w, h, side, dx, id) => Array.from({ length: n }, (_, i) => [kind, x + i * dx, y, w, h, side, id + i * 3]);
  const SCENE = {
    home: { n: 11, ry: 8, b: [['HOME', 0.6, 3.6, 3, 3, 's', 2], ['shoplot', 5, 3.8, 4, 3, 's', 5]], t: [[1.5, 1.2], [5.5, 1.4], [9, 1.6]] },
    kampung: { n: 13, ry: 7, b: [...row('kampung', 3, 0.6, 3.2, 3, 3, 's', 4.1, 1), ['kampung', 1.4, 9.6, 3, 3, 'e', 13], ['kampung', 7, 9.6, 3, 3, 's', 16]], t: [[1.5, 1.2], [6, 1], [11, 1.4], [5.7, 11.3], [11.7, 11]] },
    pekan: { n: 17, ry: 8, b: [...row('shoplot', 4, 0.5, 4.4, 4, 3, 's', 4, 1), ['kampung', 1, 0.6, 3, 3, 's', 3], ['bungalow', 6, 0.2, 5, 4, 's', 4], ...row('kampung', 3, 1, 11.4, 3, 3, 's', 5, 21)], t: [[13, 1.2], [15.4, 2.4], [5.2, 15.4], [15.8, 15]] },
    bandar: { n: 23, ry: 12, b: [['flat', 1, 1.6, 5, 9, 's', 4], ['masjid', 7.4, 1.6, 7, 9, 's', 2], ['condo', 16, 1.6, 3, 9, 's', 6], ...row('shoplot', 5, 0.6, 15.2, 4, 3, 's', 4.3, 11), ['terrace', 1, 20.4, 12, 2, 's', 9]], t: [[20.6, 3], [20.6, 8], [15.4, 20.6], [19, 20.4]] },
    bandaraya: { n: 29, ry: 14, b: [['office', 1, 2.4, 4, 10, 's', 1], ['condo', 6.6, 2.4, 3, 9, 's', 4], ['mall', 11.4, 2.8, 6, 9, 's', 3], ['office', 19.4, 2.4, 4, 10, 's', 6], ['condo', 25, 2.4, 3, 9, 's', 7], ...row('shoplot', 6, 1, 17.4, 4, 3, 's', 4.6, 15), ...row('terrace', 2, 1, 23.6, 12, 2, 's', 13.6, 31)], t: [[4, 27.4], [12, 27.4], [21, 27.4]] },
    metropolis: { n: 36, ry: 14, b: [['techhub', 1, 2, 4, 10, 's', 1], ['office', 6.6, 2, 4, 10, 's', 4], ['lounge', 12.2, 2, 4, 10, 's', 2], ['office', 18, 2, 4, 10, 's', 7], ['techhub', 24, 2, 4, 10, 's', 5], ['condo', 30.4, 2.4, 3, 9, 's', 8], ['condo', 1.4, 18, 3, 9, 's', 11], ['office', 6.4, 17.4, 4, 10, 's', 13], ['mall', 12.4, 18, 6, 9, 's', 6], ['flat', 20.4, 18, 5, 9, 's', 9], ['condo', 27.6, 18, 3, 9, 's', 17], ['condo', 31.8, 18, 3, 9, 's', 12], ...row('shoplot', 7, 1, 31, 4, 3, 's', 4.9, 41)], t: [] },
  };
  const HOME = { my: ['kampung', 3, 3], uk: ['terrace', 6, 2], us: ['bungalow', 5, 4], cn: ['flat', 5, 9] };
  const TREE = { my: 'palm', uk: 'oak', us: 'maple', cn: 'willow' }; // one summer tree (the art sheet `uk.tree_oak` holds five, one for each season)
  const art = k => (HM.has(k) ? HM : TW.has(k) ? TW : PL);
  const force = (cc, f) => { const LD = LES.IsoLand, was = LD && LD.force, on = LES.Countries.active; if (LD) LD.force = cc; try { return f(); } finally { if (LD) LD.force = was; if (LES.Countries.active !== on) LES.Countries.use(on); } };
  const kept = new Map(); // finished pictures, so changing a setting does not draw everything again
  function paint(W, H, o) {
    const S = SCENE[o.size] || SCENE.home, cc = HOME[o.country] ? o.country : 'my', cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), n = S.n, list = S.b.map(q => q.slice());
    if (cc !== 'my') for (const q of list) if (q[0] === 'masjid') q.splice(0, 5, 'townhall', 7, 2.2, 8, 8); // (each country's own town hall)
    if (o.size === 'home') { const h = HOME[cc]; list[0] = [h[0], 0.5, 7 - h[2] - 0.2, h[1], h[2], 's', cc === 'cn' ? 4 : 2]; if (h[1] > 3) list[1][1] = h[1] + 1.2; }
    const sc = o.size === 'home' && HOME[cc][1] > 4 ? n + 1.5 : n, U = Math.min(W / (sc * 2 + 1.2), H / (sc + (o.high || ({ home: 3, kampung: 2, pekan: 3, bandar: 5, bandaraya: 9, metropolis: 11 }[o.size] || 3) + (o.size === 'home' && cc === 'cn' ? 6 : 0))));
    if (o.sky) { const s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#A8DDF5'); s.addColorStop(1, '#FFF3D0'); g.fillStyle = s; g.fillRect(0, 0, W, H); }
    g.setTransform(U, 0, 0, U, W / 2, H - (sc + 0.5) * U); // (0, 0) = the far corner of the ground
    const poly = (p, c, lw = 0.1) => { g.beginPath(); p.forEach((q, i) => { const t = iso(q[0], q[1], q[2] || 0); if (i) g.lineTo(t[0], t[1]); else g.moveTo(t[0], t[1]); }); g.closePath(); if (c) { g.fillStyle = c; g.fill(); } if (lw) { g.lineWidth = Math.max(lw, 1.2 / U); g.strokeStyle = K.INK; g.lineJoin = 'round'; g.stroke(); } };
    poly([[0, sc], [sc, sc], [sc, sc, -0.7], [0, sc, -0.7]], '#B9794A'); poly([[sc, 0], [sc, sc], [sc, sc, -0.7], [sc, 0, -0.7]], '#9C6239'); poly([[0, 0], [sc, 0], [sc, sc], [0, sc]], cc === 'my' ? '#8FD66C' : cc === 'us' ? '#A6D66C' : '#93CF76');
    const wide = n > 20 ? 2.2 : 1.6; poly([[0, S.ry], [sc, S.ry], [sc, S.ry + wide], [0, S.ry + wide]], '#8E8791', 0.05); g.setLineDash([0.6, 0.6]); g.beginPath(); { const a = iso(0.3, S.ry + wide / 2, 0), b = iso(sc - 0.3, S.ry + wide / 2, 0); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } g.lineWidth = 0.1; g.strokeStyle = '#FFF3D0'; g.stroke(); g.setLineDash([]);
    const items = list.map(([kind, x, y, w, h, side, id]) => ({ x: x + w, y: y + h, at: [x, y], b: { id, kind, x: Math.round(x), y: Math.round(y), w, h, side, door: { x: Math.round(x + w / 2), y: Math.round(y + h) }, label: '' } })).concat(S.t.map(([x, y], i) => ({ x, y, at: [x, y], tree: i })));
    items.sort((p, q) => (p.x + p.y) - (q.x + q.y));
    force(cc, () => { for (const it of items) { // each piece on its own sheet first, for the ink line round it
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), p = iso(it.at[0], it.at[1], 0); x.setTransform(U, 0, 0, U, W / 2 + p[0] * U, H - (sc + 0.5) * U + p[1] * U);
      try { if (it.b) art(it.b.kind).draw(x, DR.blind, it.b, false); else { const t = DR.by[TREE[cc]], a = !t && ST.art(TREE[cc]); if (t) DR.draw(x, null, t, { v: it.tree }); else if (a) a[1](x, DR.blind, { v: it.tree }); } } catch (err) { if (SA.strict) throw err; continue; }
      const r = Math.max(0.8, K.OUT * U), ink = DR.tint(c, K.INK); g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 8; i++) g.drawImage(ink, Math.cos(i / 8 * 6.283) * r, Math.sin(i / 8 * 6.283) * r); g.drawImage(c, 0, 0);
    } });
    return cv;
  }
  if (!DR.tint) DR.tint = (src, col) => { const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c; };
  const sheet = (c, w, h) => { const d = Math.max(2, window.devicePixelRatio || 1); c.width = w * d; c.height = h * d; c.style.width = `${w}px`; c.style.height = `${h}px`; return d; };
  // The same town after sunset: blue shade over everything, and two windows in three with the light on and a soft glow.
  function evening(cv) {
    const W = cv.width, H = cv.height, g = cv.getContext('2d'), im = g.getImageData(0, 0, W, H), a = im.data, lit = new ImageData(W, H), l = lit.data, q = Math.max(5, Math.round(W / 130)), on = new Map();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4; if (a[i + 3] < 8) continue; const r = a[i], v = a[i + 1], b = a[i + 2];
      if (r > 120 && b > 178 && b > r + 16 && v > r + 6) { // window glass
        const u = x / q | 0, t = y / (q * 1.4) | 0, k = u * 4096 + t; if (!on.has(k)) on.set(k, Math.abs(Math.sin(u * 127.1 + t * 311.7) * 43758.5) % 1 < 0.62);
        if (on.get(k)) { a[i] = 250; a[i + 1] = 196; a[i + 2] = 112; l[i] = 255; l[i + 1] = 176; l[i + 2] = 84; l[i + 3] = 255; continue; }
      }
      a[i] = r * 0.47 + 10; a[i + 1] = v * 0.53 + 12; a[i + 2] = b * 0.66 + 22;
    }
    const t = document.createElement('canvas'); t.width = W; t.height = H; t.getContext('2d').putImageData(lit, 0, 0);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(im, 0, 0); g.globalCompositeOperation = 'lighter'; for (const [k, al] of [[220, 0.22], [70, 0.45]]) { g.filter = `blur(${Math.max(1, Math.round(W / k))}px)`; g.globalAlpha = al; g.drawImage(t, 0, 0); } g.restore();
    return cv;
  }
  SA.SIZES = Object.keys(SCENE);
  SA.town = (c, w, h, o) => { const d = sheet(c, w, h), key = [w * d, h * d, o.country, o.size, !!o.sky, o.high || 0, !!o.evening].join('|'); if (!kept.has(key)) { if (kept.size > 60) kept.clear(); const p = paint(w * d, h * d, o); kept.set(key, o.evening ? evening(p) : p); } c.getContext('2d').drawImage(kept.get(key), 0, 0); };
  // A face of this country, by age.
  SA.face = (c, w, o) => {
    if (!LES.InkPortrait) return; const pack = LES.Countries.get(o.country) || {}, q = (pack.content && pack.content.castDefault) || {}, d = sheet(c, w, Math.round(w * 1.16)), age = o.age;
    const p = { id: 7, custom: true, sex: o.sex || 'F', adult: age >= 18, eth: q.eth || 'malay', happy: 70, look: { skin: o.skin || q.skin || '#D2955F', hair: age > 60 ? '#D8D2C8' : '#4A3226', shirt: o.shirt || '#E8503A', pants: '#33466B', style: o.style === undefined ? 1 : o.style, glasses: age > 60 ? 1 : 0, beard: 0, hat: 0 } };
    const f = LES.IsoPeople.base({ day: 0 }, p, age, undefined), g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0);
    const s = g.createLinearGradient(0, 0, 0, w * 1.16); const G = o.ground || ['#E3E6DA', '#C9D2C2']; s.addColorStop(0, G[0]); s.addColorStop(1, G[1]); g.fillStyle = s; g.fillRect(0, 0, w, w * 1.16); // a plain ground, like an old photograph
    LES.InkPortrait.draw(g, Object.assign({}, f, { man: p.sex === 'M', teen: age >= 13 && age < 18, print: 0, custom: true }), w, { mood: 'happy', back: false });
  };
  // Small signs for choices without a picture of their own.
  const svg = s => `<svg viewBox="0 0 72 44" width="72" height="44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
  const coins = l => svg(`<path d="M6 40H66"/>${l.map((n, i) => Array.from({ length: n }, (_, k) => `<rect x="${12 + i * 18}" y="${34 - k * 6}" width="13" height="6" rx="2.6" fill="#FFC94D" stroke="#3B2A1D"/>`).join('')).join('')}`);
  const mask = (x, c) => `<path d="M${x - 9} 18q9 -5 18 0q0 13 -6 13q-3 0 -3 -4q0 4 -3 4q-6 0 -6 -13z" fill="${c}" stroke="#3B2A1D"/><path d="M${x - 6} 21.5h3M${x + 3} 21.5h3" stroke="#FFF9EC" stroke-width="2.6"/>`;
  const SIGN = {
    wealthDist: { equal: coins([3, 3, 3]), moderate: coins([2, 3, 4]), unequal: coins([1, 1, 6]) },
    economy: { stable: svg('<path d="M6 40H66M6 40V6"/><path d="M8 28C24 25 46 22 66 17" stroke="#2E9E63" stroke-width="3.4"/>'), normal: svg('<path d="M6 40H66M6 40V6"/><path d="M8 30C16 14 24 14 32 24S48 32 66 12" stroke="#2C7FC0" stroke-width="3.4"/>'), volatile: svg('<path d="M6 40H66M6 40V6"/><path d="M8 26L18 9L27 34L38 11L47 36L56 14L66 28" stroke="#E8503A" stroke-width="3.4"/>') },
    crime: { off: svg('<path d="M36 5l15 5q1 20 -15 29q-16 -9 -15 -29z" fill="#6CC24A" stroke="#3B2A1D"/><path d="M29 21l5 6l9 -11" stroke="#FFF9EC" stroke-width="3.6"/>'), realistic: svg(mask(36, '#5B6B8C')), lively: svg(mask(24, '#5B6B8C') + mask(48, '#8E6BB8')), lawless: svg(mask(14, '#5B6B8C') + mask(36, '#E8503A') + mask(58, '#8E6BB8')) },
    dice: svg('<rect x="19" y="6" width="32" height="32" rx="7" fill="#FFF9EC" stroke="#3B2A1D"/><g fill="#3B2A1D" stroke="none"><circle cx="28" cy="15" r="2.8"/><circle cx="42" cy="15" r="2.8"/><circle cx="35" cy="22" r="2.8"/><circle cx="28" cy="29" r="2.8"/><circle cx="42" cy="29" r="2.8"/></g>'),
  };
  SA.sign = (key, v) => { const s = SIGN[key]; return typeof s === 'string' ? s : (s && s[v]) || ''; };
})(globalThis.LES = globalThis.LES || {});
