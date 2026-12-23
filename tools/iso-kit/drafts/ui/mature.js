// Shared pieces for the three calmer versions of idea C (c1, c2, c3). Loaded after kit.js. Demo pages only: the game loads nothing here.
// Line icons, plain portraits, the town model by day and by evening, and the rooms behind the setup and the character page.
// Everything is drawn by code. The pictures of towns and people are the game's own art.
const M = globalThis.M = { theme: D.q.get('theme') || 'storybook' };
M.dark = !['storybook', 'daylight'].includes(M.theme);
Object.assign(D.NEW.en, { sheet: 'Town plan' }); Object.assign(D.NEW.es, { sheet: 'Plano del pueblo' }); Object.assign(D.NEW.ja, { sheet: '町の図面' }); Object.assign(D.NEW.ko, { sheet: '마을 도면' }); Object.assign(D.NEW['zh-Hans'], { sheet: '城镇图纸' });

// ---- Icons: the same drawings as thin lines in the text colour, so they work in every theme ----
M.icon = (n, z = 24, w = 1.5) => D.icon(n, z).replace('class="ic"', 'class="li"').replace(/stroke="#3B2A1D" stroke-width="[\d.]+"/, `stroke="currentColor" stroke-width="${w}"`);

// ---- Portraits on a plain ground instead of the bright card ----
const sheetOf = (c, w, h) => { const d = Math.max(2, devicePixelRatio || 1); c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.width = `${w}px`; c.style.height = `${h}px`; const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return g; };
M.sheet = sheetOf;
M.tint = ['#E3E6DA', '#C9D2C2'];
M.plain = (c, o, w, mood, tint) => { const h = Math.round(w * 1.16), g = sheetOf(c, w, h), t = tint || M.tint, s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, t[0]); s.addColorStop(1, t[1]); g.fillStyle = s; g.fillRect(0, 0, w, h); LES.InkPortrait.draw(g, o, w, { mood, back: false }); };
M.person = (c, p, w, tint) => { const q = LES.InkPortrait.of(D.w, p); M.plain(c, q.o, w, q.mood, tint); };
M.face = (c, w, x, mood) => M.plain(c, D.fig(x), w, mood || 'neutral');
D.face = M.face; // (only on these pages: the choice pictures use the plain ground too)

// ?t=0.5 shows the town at another time of day (0 = midnight, 0.5 = noon)
M.t = parseFloat(new URLSearchParams(location.search).get('t'));
if (M.t >= 0) { const town = D.town; D.town = (cv, o) => { const r = town(cv, Object.assign({}, o, { t: M.t })), f = r.frame; r.frame = function (t, ...a) { return f.call(this, M.t, ...a); }; return r; }; }

M.word = s => s.replace(/^[^\p{L}¿¡]+/u, ''); // (a button's text without the little picture before it)

// The trees abroad: the art sheet holds one tree for each season; these pages show only the summer one. (The game's setup page shows all five by mistake.)
for (const k of ['uk.tree_oak', 'us.tree_maple', 'cn.tree_willow']) { const it = LES.IsoArt.by[k]; if (!it) continue; const all = it.draw; it.draw = (G, q) => { const g = G.g, a = G.p(1, 0.5), b = G.p(4, 0.5), dx = a[0] - b[0], dy = a[1] - b[1], real = g.translate; let n = 0; const save = g.save, restore = g.restore; let deep = 0; g.save = function () { save.call(g); deep++; if (deep === 1) { n++; if (n === 2) real.call(g, dx, dy); else { g.beginPath(); g.rect(0, 0, 0, 0); g.clip(); } } }; g.restore = function () { deep--; restore.call(g); }; try { all(G, q); } finally { delete g.save; delete g.restore; } }; }

// ---- The town model. In the evening its windows light up ----
M.model = (c, w, h, o) => {
  D.pic(c, w, h, o); if (!o.dusk) return; const g = c.getContext('2d'), W = c.width, H = c.height, im = g.getImageData(0, 0, W, H), a = im.data, lit = new ImageData(W, H), l = lit.data, q = Math.max(5, Math.round(W / 130)), on = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (a[i + 3] < 8) continue; const r = a[i], v = a[i + 1], b = a[i + 2];
    if (r > 120 && b > 178 && b > r + 16 && v > r + 6) { const k = `${x / q | 0},${y / (q * 1.4) | 0}`; if (!on.has(k)) on.set(k, Math.abs(Math.sin((x / q | 0) * 127.1 + (y / (q * 1.4) | 0) * 311.7) * 43758.5) % 1 < 0.62); if (on.get(k)) { a[i] = 250; a[i + 1] = 196; a[i + 2] = 112; l[i] = 255; l[i + 1] = 176; l[i + 2] = 84; l[i + 3] = 255; continue; } }
    a[i] = r * 0.47 + 10; a[i + 1] = v * 0.53 + 12; a[i + 2] = b * 0.66 + 22; }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(im, 0, 0); const t = document.createElement('canvas'); t.width = W; t.height = H; t.getContext('2d').putImageData(lit, 0, 0); g.globalCompositeOperation = 'lighter'; g.filter = `blur(${Math.round(W / 220)}px)`; g.globalAlpha = 0.22; g.drawImage(t, 0, 0); g.filter = `blur(${Math.round(W / 70)}px)`; g.globalAlpha = 0.45; g.drawImage(t, 0, 0); g.restore();
};

// ---- A small drawing pen: thin ink line, flat colour, soft light ----
const INK = '#2B231C';
const pen = g => { const st = (f, lw, c) => { if (f) { g.fillStyle = f; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = c || INK; g.stroke(); } }; g.lineJoin = 'round'; g.lineCap = 'round'; const P = {
  g, box: (x, y, w, h, f, lw = 1.5, r = 0, c) => { g.beginPath(); if (r) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); st(f, lw, c); },
  poly: (p, f, lw = 1.5, c) => { g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); st(f, lw, c); },
  line: (p, lw = 1.5, c) => { g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); st(null, lw, c); },
  oval: (x, y, a, b, f, lw = 1.5, c) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); st(f, lw, c); },
  path: (d, f, lw = 1.5, c) => { const q = new Path2D(d); if (f) { g.fillStyle = f; g.fill(q); } if (lw) { g.lineWidth = lw; g.strokeStyle = c || INK; g.stroke(q); } },
  at: (x, y, k, f) => { g.save(); g.translate(x, y); g.scale(k, k); f(); g.restore(); },
  down: (y0, y1, ...cs) => { const s = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => s.addColorStop(i / (cs.length - 1), c)); return s; }, side: (x0, x1, ...cs) => { const s = g.createLinearGradient(x0, 0, x1, 0); cs.forEach((c, i) => s.addColorStop(i / (cs.length - 1), c)); return s; },
  glow: (x, y, r, c, a = 1) => { const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, c); s.addColorStop(1, 'rgba(255,200,120,0)'); g.save(); g.globalAlpha = a; g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); },
  shade: (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); } }; return P; };
M.pen = pen;

const hills = (P, W, y, cs) => { cs.forEach((c, i) => { const g = P.g; g.beginPath(); g.moveTo(-10, y + 400); for (let x = -10; x <= W + 10; x += 14) { const t = x / W * 6.3; g.lineTo(x, y + i * 26 - 26 * Math.sin(t * (0.8 + i * 0.35) + i * 2.1) - 13 * Math.sin(t * 2.3 + i)); } g.lineTo(W + 10, y + 400); g.closePath(); g.fillStyle = c; g.fill(); }); };
const night = (P, W, H, a = 0.5) => { const g = P.g; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(44,56,86,${a})`; g.fillRect(0, 0, W, H); g.restore(); };
M.hills = hills;

// ---- Scenes for the setup, seen from the same angle as the model, so it really stands on something ----
const TILE = { my: ['#2F6257', '#C86F55', '#E9C46A', '#F3EEDD'], uk: ['#3B5568', '#A5523F', '#D9B25E', '#EFEBDD'], us: ['#48655C', '#B5673F', '#E0B869', '#F2EDDD'], cn: ['#2F5F6B', '#A8392C', '#E0B34F', '#F3EEDD'] };
// Where the model's ground lies on the screen: hw = half its width (its height is the same number), by = its front corner.
M.ground = (size, w, h, high) => { const n = { kampung: 13, pekan: 17, bandar: 23, bandaraya: 29, metropolis: 36 }[size], U = Math.min(w / (n * 2 + 1.2), h / (n + high)); return { hw: n * U, U }; };
M.HIGH = { kampung: 3.5, pekan: 4.5, bandar: 8.6, bandaraya: 11.5, metropolis: 14 };
const slab = (P, cx, by, T, th, top, l, r, lw = 1.8, c) => { const y = by - T; P.poly([[cx - T, y + T / 2], [cx, by], [cx, by + th], [cx - T, y + T / 2 + th]], l, lw, c); P.poly([[cx + T, y + T / 2], [cx, by], [cx, by + th], [cx + T, y + T / 2 + th]], r, lw, c); P.poly([[cx, y], [cx + T, y + T / 2], [cx, by], [cx - T, y + T / 2]], top, lw, c); };
const shadow = (P, cx, by, T, a, bl) => { const g = P.g; g.save(); g.filter = `blur(${bl}px)`; P.poly([[cx, by - T], [cx + T, by - T / 2], [cx, by], [cx - T, by - T / 2]], `rgba(14,18,14,${a})`, 0); g.restore(); };
// C1: a timber table on a floor of old cement tiles; daylight falls in through the shutters (louvres, sash panes or lattice, by country).
const floors = new Map();
M.study = (c, W, H, o) => { const k = [W, H, o.country, o.cx, Math.round(o.by), Math.round(o.hw)].join('|'); if (!floors.has(k)) { const t = document.createElement('canvas'); study(t, W, H, o); floors.set(k, t); } sheetOf(c, W, H); const g = c.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(floors.get(k), 0, 0); g.restore(); };
const study = (c, W, H, o) => {
  const g = sheetOf(c, W, H), P = pen(g), cc = o.country, [a, b, y, iv] = TILE[cc] || TILE.my, d = Math.max(2, devicePixelRatio || 1), t = 88, z = 160;
  const q = document.createElement('canvas'); q.width = q.height = z; { const k = q.getContext('2d'), p = pen(k), mix = 'rgba(243,238,221,'; p.shade(0, 0, z, z, iv); k.save(); k.globalAlpha = 0.62; for (const [u, v] of [[0, 0], [z, 0], [0, z], [z, z]]) { p.oval(u, v, 58, 58, a, 2, 'rgba(43,35,28,.6)'); p.oval(u, v, 44, 44, iv, 1.5, 'rgba(43,35,28,.5)'); p.oval(u, v, 30, 30, y, 1.5, 'rgba(43,35,28,.5)'); p.oval(u, v, 13, 13, a, 0); } for (let i = 0; i < 8; i++) { k.save(); k.translate(z / 2, z / 2); k.rotate(i * Math.PI / 4); p.path(i % 2 ? 'M0-6C-8-16-7-26 0-34C7-26 8-16 0-6Z' : 'M0-8C-13-24-10-40 0-52C10-40 13-24 0-8Z', i % 2 ? a : b, 1.6, 'rgba(43,35,28,.6)'); k.restore(); } p.oval(z / 2, z / 2, 9, 9, y, 1.5, 'rgba(43,35,28,.6)'); k.restore(); p.box(0, 0, z, z, null, 3, 0, 'rgba(70,62,48,.55)'); void mix; }
  const isoT = () => g.setTransform(d * t / z, d * t / z / 2, -d * t / z, d * t / z / 2, o.cx * d, (o.by - o.hw / 2) * d); g.save(); isoT(); g.fillStyle = g.createPattern(q, 'repeat'); g.fillRect(-z * 30, -z * 30, z * 60, z * 60); g.restore();
  P.shade(0, 0, W, H, 'rgba(204,202,186,.70)'); // an old, worn floor: quieter than the plaques on it
  { const lc = document.createElement('canvas'); lc.width = c.width; lc.height = c.height; const g0 = g, m = (() => { g.save(); isoT(); const q = g.getTransform(); g.restore(); return q; })(); { const g = lc.getContext('2d'); g.setTransform(m); g.fillStyle = 'rgba(255,238,190,1)'; for (const [u, v] of [[-5.6, -2.2], [-1.9, -5.2], [2.2, 1.4]]) { const X = u * z, Y = v * z; if (cc === 'uk') for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) g.fillRect(X + i * z * 0.95, Y + j * z * 0.95, z * 0.86, z * 0.86); else if (cc === 'cn') for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) g.fillRect(X + i * z * 0.42, Y + j * z * 0.42, z * 0.33, z * 0.33); else for (let k = 0; k < 2; k++) for (let j = 0; j < 13; j++) g.fillRect(X + k * z * 1.15, Y + j * z * 0.29, z, z * 0.17); } } g0.save(); g0.setTransform(1, 0, 0, 1, 0, 0); g0.globalCompositeOperation = 'soft-light'; g0.filter = `blur(${1.6 * d}px)`; g0.drawImage(lc, 0, 0); g0.restore(); }
  { const s = g.createRadialGradient(o.cx, o.by - o.hw / 2, o.hw * 0.7, o.cx, o.by - o.hw / 2, W * 0.72); s.addColorStop(0, 'rgba(40,44,34,0)'); s.addColorStop(1, 'rgba(34,40,32,.62)'); g.fillStyle = s; g.fillRect(0, 0, W, H); }
  const T = o.hw + 44, by = o.by + 22; shadow(P, o.cx + 18, by + 74, T * 1.02, 0.5, 16); for (const [x, y0] of [[o.cx - T + 26, by - T / 2 + 4], [o.cx + T - 26, by - T / 2 + 4], [o.cx, by - 8]]) P.poly([[x - 15, y0], [x + 15, y0], [x + 10, y0 + 78], [x - 10, y0 + 78]], P.side(x - 15, x + 15, '#7A5638', '#4F3725'), 1.6);
  slab(P, o.cx, by, T, 17, '#94704E', '#77563A', '#5E432D'); g.save(); g.beginPath(); g.moveTo(o.cx, by - T); g.lineTo(o.cx + T, by - T / 2); g.lineTo(o.cx, by); g.lineTo(o.cx - T, by - T / 2); g.closePath(); g.clip(); for (let i = 1; i < 9; i++) { const k = T * i / 9; P.line([[o.cx - k, by - T + k / 2], [o.cx - k + T, by - T / 2 + k / 2]], 1.1, 'rgba(43,28,18,.30)'); } g.globalCompositeOperation = 'soft-light'; P.poly([[o.cx - T, by - T], [o.cx + T * 0.3, by - T], [o.cx + T * 0.1, by], [o.cx - T, by]], 'rgba(255,240,206,.6)', 0); g.restore(); shadow(P, o.cx + 8, o.by + 9, o.hw * 1.01, 0.42, 7);
  if (M.dark) { night(P, W, H, 0.5); P.glow(o.cx, o.by - o.hw / 2, o.hw * 1.7, 'rgba(255,190,110,.46)'); }
};
// C3: the same model on a dark stone plinth, hills and the last light behind it (or a clear morning in the Daylight theme).
M.dusk = (c, W, H, o) => {
  const g = sheetOf(c, W, H), P = pen(g), hz = H * 0.5, day = o.day; P.shade(0, 0, W, H, day ? P.down(0, hz + 40, '#8FB6C8', '#C9DCD9', '#F4E8CC') : P.down(0, hz + 40, '#16232F', '#2E4556', '#7F7078', '#D9976A')); if (!day) { for (let i = 0; i < 70; i++) { const x = (i * 379) % W, y = (i * 137) % (hz * 0.55); P.oval(x, y, i % 9 ? 0.8 : 1.3, i % 9 ? 0.8 : 1.3, `rgba(255,244,214,${0.75 - y / hz})`, 0); } P.glow(o.cx + 180, hz + 10, 520, 'rgba(255,176,104,.42)'); }
  hills(P, W, hz - 40, day ? ['#A9C0BE', '#8DACA2', '#6F9484', '#557D6B'] : ['#5C5F70', '#444E5D', '#2E3C46', '#202E35']); P.shade(0, hz + 120, W, H, P.down(hz + 120, H, day ? 'rgba(85,125,107,0)' : 'rgba(18,28,32,0)', day ? '#4B705F' : '#141F24', day ? '#41644F' : '#10191D'));
  const T = o.hw + 34, by = o.by + 17; shadow(P, o.cx, by + 60, T * 1.12, 0.55, 26); slab(P, o.cx, by, T, 30, P.side(o.cx - T, o.cx + T, day ? '#8A938F' : '#3C484C', day ? '#A9B0AB' : '#525E60'), day ? '#6D7672' : '#263135', day ? '#59625E' : '#1C2528', 1.4, 'rgba(8,12,14,.75)'); P.line([[o.cx - T, by - T / 2], [o.cx, by], [o.cx + T, by - T / 2]], 1.5, day ? 'rgba(255,255,255,.5)' : 'rgba(255,206,140,.45)'); shadow(P, o.cx, o.by + 8, o.hw * 1.01, 0.5, 7); if (!day) P.glow(o.cx, o.by - o.hw / 2, o.hw * 1.35, 'rgba(255,186,104,.30)');
};
// C2: a drawing sheet. Faint construction lines, contour lines, the plan's edge with its measures, a north arrow.
M.sheetPlan = (c, W, H, o) => {
  const g = sheetOf(c, W, H), P = pen(g), s = getComputedStyle(document.documentElement), ln = s.getPropertyValue('--pl').trim() || '#33566F', al = (v, k) => { g.globalAlpha = k; v(); g.globalAlpha = 1; }, { cx, by, hw } = o, x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1;
  g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); const cy = by - hw / 2; for (let i = -40; i <= 40; i++) { const k = i * 34, big = i % 5 === 0; al(() => { P.line([[cx + k - 900, cy - 450], [cx + k + 900, cy + 450]], big ? 1.1 : 0.7, ln); P.line([[cx + k + 900, cy - 450], [cx + k - 900, cy + 450]], big ? 1.1 : 0.7, ln); }, big ? 0.22 : 0.10); }
  al(() => { for (let r = 0; r < 7; r++) { g.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832, R = 52 + r * 34 + 13 * Math.sin(a * 3 + r * 0.5) + 9 * Math.sin(a * 5 + 1), x = x1 - 62 + R * Math.cos(a) * 1.25, y = y0 + 70 + R * Math.sin(a) * 0.7; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.lineWidth = r % 3 ? 0.9 : 1.5; g.strokeStyle = ln; g.stroke(); } }, 0.36); g.restore();
  // the measures along the two front edges
  const f = 26, L = [cx - hw, by - hw / 2], F = [cx, by], Rr = [cx + hw, by - hw / 2], off = (p, sx) => [p[0] + sx * f * 0.62, p[1] + f]; const dim = (p, q, sx, text) => { const A = off(p, sx), B = off(q, sx); al(() => { P.line([[p[0] + sx * 5, p[1] + 8], [A[0] + sx * 5, A[1] + 8]], 1, ln); P.line([[q[0] + sx * 5, q[1] + 8], [B[0] + sx * 5, B[1] + 8]], 1, ln); P.line([A, B], 1.2, ln); for (const k of [A, B]) P.line([[k[0] - 5, k[1] + 5], [k[0] + 5, k[1] - 5]], 1.8, ln); }, 0.95); const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], ang = Math.atan2(B[1] - A[1], B[0] - A[0]); g.save(); g.translate(m[0], m[1]); g.rotate(Math.abs(ang) > 1.57 ? ang + Math.PI : ang); g.font = `600 15px ${s.getPropertyValue('--bf')}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width; g.fillStyle = s.getPropertyValue('--paper2').trim(); g.fillRect(-w / 2 - 9, -10, w + 18, 20); g.fillStyle = s.getPropertyValue('--tx').trim(); g.fillText(text, 0, 1); g.restore(); };
  dim(L, F, -1, o.left); dim(F, Rr, 1, o.right); shadow(P, cx + 6, by + 10, hw * 1.02, 0.28, 9);
  { const x = x0 + 34, y = y1 - 46; al(() => { P.oval(x, y, 20, 20, null, 1.1, ln); P.poly([[x, y - 28], [x + 8, y + 10], [x, y + 4], [x - 8, y + 10]], null, 1.2, ln); P.poly([[x, y - 28], [x, y + 4], [x - 8, y + 10]], ln, 0); }, 0.9); g.font = `600 13px ${s.getPropertyValue('--bf')}`; g.fillStyle = s.getPropertyValue('--tx').trim(); g.textAlign = 'center'; g.fillText('N', x, y - 34); }
};
// ---- Things that stand about in the rooms (drawn at 1:1, feet at 0, 0) ----
const bottle = (P, x, y, w, h, c, cap = '#C9A24E') => { P.path(`M${x} ${y}v${-h * 0.62}q0 ${-h * 0.12} ${w * 0.32} ${-h * 0.16}v${-h * 0.12}h${w * 0.36}v${h * 0.12}q${w * 0.32} ${h * 0.04} ${w * 0.32} ${h * 0.16}v${h * 0.62}Z`, c, 1.4); P.box(x + w * 0.28, y - h, w * 0.44, h * 0.13, cap, 1.3, 1); P.box(x + w * 0.16, y - h * 0.46, w * 0.68, h * 0.26, '#F4EFDF', 1); P.line([[x + w * 0.16, y - h * 0.58], [x + w * 0.16, y - h * 0.1]], 1.6, 'rgba(255,255,255,.4)'); };
const orchid = (P, x, y, k = 1) => P.at(x, y, k, () => { P.path('M-13 0l-3-24h32l-3 24Z', '#F3F0E6', 1.5); P.path('M-10-9h20M-11-15h22', null, 1.2, '#33618A'); P.path('M0-24c-22-6-32-2-38 6c14 4 28 2 38-6c20-10 34-6 40 4c-14 4-28 2-40-4Z', '#4E7D58', 1.4); P.path('M0-24c-2-30 4-54 24-68c8-5 18-6 26-2', null, 1.8, '#4E6B45'); for (const [a, b, s] of [[14, -80, 1], [28, -92, 1.1], [44, -95, 0.9], [6, -64, 0.8]]) P.at(a, b, s, () => { for (let i = 0; i < 5; i++) { P.g.save(); P.g.rotate(i * 1.257 - 1.57); P.oval(6, 0, 6, 4, '#EBC8D3', 1.1); P.g.restore(); } P.oval(0, 1, 2.4, 2.4, '#9E3A5C', 0.8); }); });
const pic = (P, x, y, w, h, o, dusk) => { const c = document.createElement('canvas'); M.model(c, w, h, Object.assign({ country: D.country, size: 'pekan', dusk }, o)); P.g.drawImage(c, x, y, w, h); };
const boards = (P, W, y0, H, a, b, line) => { P.shade(0, y0, W, H - y0, P.down(y0, H, a, b)); const cx = W / 2; for (let i = -16; i <= 16; i++) P.line([[cx + i * 62, y0], [cx + i * 150, H]], 1.1, line); P.line([[0, y0], [W, y0]], 1.6); };

// ---- C1: a Straits barber's shop. Glazed tiles, marble counter, brass, morning light through the shutters ----
M.rooms = {
  barber(P, W, H, R) {
    const g = P.g, [a, b, c, iv] = TILE[D.country] || TILE.my, dy = R.top - 26, cx = R.cx, fy = H - 58;
    P.shade(0, 0, W, H, P.down(0, dy, '#E9E6D6', '#D8DAC8')); P.box(-4, -4, W + 8, 30, '#F6F3E7', 1.5); P.line([[0, 20], [W, 20]], 1, 'rgba(43,35,28,.4)');
    for (let x = cx - 150 * 5; x < W + 150; x += 150) { P.path(`M${x - 42} 66q0-26 26-26h32q26 0 26 26Z`, '#54584C', 1.5); for (let k = -1; k < 2; k++) P.path(`M${x + k * 26} 64l-9-10 9-10 9 10Z`, '#F6F3E7', 1.2); } // air vents over the door, as on the old shophouses
    // the tiled lower wall with its patterned border
    const s = 46; P.shade(0, dy, W, fy - dy, a); for (let y = dy + 34; y < fy; y += s) for (let x = (cx % s) - s; x < W; x += s) { P.box(x, y, s, s, null, 1, 0, 'rgba(12,24,20,.42)'); P.line([[x + 3, y + s - 4], [x + 3, y + 4], [x + s - 5, y + 4]], 1.3, 'rgba(255,255,255,.17)'); }
    P.box(-4, dy, W + 8, 34, iv, 1.4); for (let x = (cx % 34) - 34; x < W; x += 34) P.at(x + 17, dy + 17, 1, () => { for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * 1.571); P.path('M0-2C-7-6-5-13 0-15C5-13 7-6 0-2Z', b, 0.9); g.restore(); } P.oval(0, 0, 2.6, 2.6, c, 0.8); P.line([[-17, -17], [-17, 17]], 1, 'rgba(43,35,28,.35)'); });
    P.box(-4, dy - 9, W + 8, 9, '#8A6242', 1.4);
    g.save(); g.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 11; i++) { const x = cx - 420 + i * 44; P.poly([[x, 26], [x + 25, 26], [x + 25 + H * 0.52, H], [x + H * 0.52, H]], `rgba(255,236,186,${0.62 - i * 0.03})`, 0); } g.restore();
    // the floor: cement tiles in perspective
    P.shade(0, fy, W, H - fy, '#E5DCC6'); const rows = [0, 0.16, 0.42, 1]; for (let r = 0; r < 3; r++) { const y0 = fy + (H - fy) * rows[r], y1 = fy + (H - fy) * rows[r + 1], k0 = 0.62 + rows[r] * 0.55, k1 = 0.62 + rows[r + 1] * 0.55; for (let i = -16; i < 16; i++) { const q = [[cx + i * 62 * k0, y0], [cx + (i + 1) * 62 * k0, y0], [cx + (i + 1) * 62 * k1, y1], [cx + i * 62 * k1, y1]], m = (u, v) => [(q[u][0] + q[v][0]) / 2, (q[u][1] + q[v][1]) / 2]; P.poly(q, (i + r) % 2 ? '#DCCFB2' : '#EEE6D2', 0.9, 'rgba(43,35,28,.45)'); P.poly([m(0, 1), m(1, 2), m(2, 3), m(3, 0)], (i + r) % 2 ? b : a, 0.8); } } P.line([[0, fy], [W, fy]], 1.6);
    // brass lamps and the framed view of the town
    for (const q of [-1, 1]) { const x = cx + q * (R.w / 2 + 27), y = R.y + 34; P.line([[x, y + 34], [x, y + 10]], 3, '#A67C2E'); P.oval(x, y + 38, 6, 6, '#C9A24E', 1.3); P.path(`M${x - 12} ${y + 10}l4-24h16l4 24Z`, '#FFF3D2', 1.4); P.glow(x, y, 88, 'rgba(255,226,160,.55)'); }
    { const w = 104, h = 82, x = cx + (R.w / 2 + R.px) / 2 + 12 - w / 2, y = R.y + 118; P.shade(x + 4, y + 7, w, h, 'rgba(20,20,14,.25)'); P.box(x, y, w, h, '#7B5636', 1.6); P.box(x + 7, y + 7, w - 14, h - 14, '#F7F3E6', 1.1); pic(P, x + 12, y + 14, w - 24, h - 26); }
    // the counter: marble top, timber drawers, brass handles
    const ch = 296, x0 = cx - ch, ty = R.top; P.shade(x0 + 8, ty + 16, ch * 2 - 16, H - ty, 'rgba(12,16,12,.28)'); P.box(x0 + 14, ty + 14, ch * 2 - 28, H - ty - 46, P.down(ty, H, '#84603F', '#5F432C'), 1.7); P.box(x0 + 14, H - 40, ch * 2 - 28, 12, '#4B3422', 1.5);
    for (const q of [-1, 1]) for (let i = 0; i < 2; i++) { const w = 96, x = cx + q * (ch - 24 - w / 2) - w / 2, y = ty + 28 + i * 54; P.box(x, y, w, 46, '#77553A', 1.3, 2); P.box(x + 5, y + 5, w - 10, 36, null, 1, 2, 'rgba(255,226,184,.22)'); P.path(`M${x + w / 2 - 12} ${y + 21}q12 11 24 0`, null, 2.6, '#D2AC58'); }
    P.box(x0, ty, ch * 2, 15, P.down(ty, ty + 15, '#FAF8F1', '#DAD7CB'), 1.6, 2); for (let i = 0; i < 9; i++) P.line([[x0 + 20 + i * 66, ty + 4], [x0 + 44 + i * 66, ty + 8], [x0 + 52 + i * 66, ty + 12]], 0.9, 'rgba(90,96,100,.35)');
    // on the counter
    { const x = x0 + 30; P.path(`M${x} ${ty}v-42h30v42Z`, 'rgba(170,205,212,.85)', 1.4); P.path(`M${x + 6} ${ty - 20}l-4-46h9l1 46M${x + 19} ${ty - 20}l6-52 6 1-6 51`, '#33424A', 1.2); P.box(x - 2, ty - 45, 34, 5, '#C9A24E', 1.2, 2); P.path(`M${x + 50} ${ty}v-22h26v22Z`, '#F4F0E2', 1.4); P.path(`M${x + 57} ${ty - 22}l2-16h8l2 16Z`, '#6E4B30', 1.2); P.path(`M${x + 55} ${ty - 38}q8-22 16 0Z`, '#E9DDC4', 1.2); P.box(x + 86, ty - 15, 26, 15, '#A5523F', 1.4, 3); P.line([[x + 87, ty - 10], [x + 111, ty - 10]], 1, '#F1D9A0'); }
    { const x = cx + ch - 132; bottle(P, x, ty, 19, 52, '#4C7F74'); bottle(P, x + 23, ty, 17, 40, '#B9803F'); bottle(P, x + 44, ty, 16, 47, '#7D3A33'); orchid(P, x + 88, ty, 0.92); }
  },
  // ---- C2: a tailor's workroom above the high street; the town of the chosen country lies outside the steel windows ----
  tailor(P, W, H, R) {
    const g = P.g, cx = R.cx, fy = H - 128, wy = fy - 74; P.shade(0, 0, W, H, '#E7EAE4');
    P.shade(0, 0, W, wy, P.down(0, wy, '#C5D9E0', '#E6ECE6', '#F3EEDF')); hills(P, W, wy - 190, ['#C3D3D2', '#AFC6BF', '#9DB8AB']); { const w = Math.min(W * 0.98, 1250), h = wy + 150; pic(P, (W - w) / 2, -10, w, h, { size: 'metropolis', high: 9 }); } P.shade(0, 0, W, wy, P.down(0, wy, 'rgba(231,238,236,.62)', 'rgba(231,238,236,.36)'));
    const m = 148; for (let x = cx % m - m / 2; x < W + m; x += m) { P.box(x - 2.5, -4, 5, wy + 4, '#4A5962', 0.9); } for (let y = 42; y < wy; y += 122) P.box(-4, y - 2, W + 8, 4, '#4A5962', 0.9); P.box(-4, wy, W + 8, 13, '#F3F2EA', 1.5); P.shade(0, wy + 13, W, fy - wy - 13, P.down(wy, fy, '#DADFD7', '#CBD2C9')); P.line([[0, wy + 20], [W, wy + 20]], 1, 'rgba(43,35,28,.2)'); P.box(-4, fy - 13, W + 8, 13, '#EEF0EA', 1.3);
    boards(P, W, fy, H, '#C5A67E', '#A98459', 'rgba(70,46,26,.42)');
    g.save(); g.globalCompositeOperation = 'soft-light'; for (let i = -2; i < 4; i++) { const x = cx + i * m - 40; P.poly([[x, fy], [x + 120, fy], [x + 210, H], [x + 70, H]], 'rgba(255,248,224,.8)', 0); } g.restore();
    const lx = cx - (R.w / 2 + R.px) / 2 - 12, rx = cx + (R.w / 2 + R.px) / 2 + 14, gy = fy + 56;
    // the dress form with a tape round its neck
    P.oval(lx, gy + 3, 40, 8, 'rgba(40,28,18,.22)', 0); P.line([[lx, gy - 6], [lx, gy - 122]], 5, '#4A3626'); for (const q of [-1, 0, 1]) P.line([[lx, gy - 22], [lx + q * 32, gy]], 4, '#4A3626'); P.path(`M${lx - 32} ${gy - 116}q-6-34 8-56q-14-26-10-56q3-16 24-20l2-14h16l2 14q21 4 24 20q4 30-10 56q14 22 8 56q-32 14-64 0Z`, P.side(lx - 34, lx + 34, '#DCCFB6', '#F0E7D3', '#C9B999'), 1.7); P.line([[lx, gy - 254], [lx, gy - 108]], 1, 'rgba(43,35,28,.35)'); P.path(`M${lx - 31} ${gy - 172}q31 10 62 0`, null, 1, 'rgba(43,35,28,.35)'); P.oval(lx, gy - 264, 9, 4, '#4A3626', 1.3);
    P.path(`M${lx - 15} ${gy - 246}q15 14 30 0M${lx - 15} ${gy - 246}q-8 40-3 84M${lx + 15} ${gy - 246}q8 34 5 66`, null, 5.5, INK); P.path(`M${lx - 15} ${gy - 246}q15 14 30 0M${lx - 15} ${gy - 246}q-8 40-3 84M${lx + 15} ${gy - 246}q8 34 5 66`, null, 3.4, '#E2B84E');
    // rolls of cloth in a crate, rolled plans behind
    [['#5B6F86', -34, 176], ['#A8533F', -14, 198], ['#D0A550', 7, 166], ['#5D7F68', 27, 186]].forEach(([c, x, h], i) => { P.box(rx + x, gy - h, 19, h - 6, P.side(rx + x, rx + x + 19, c, '#F7F1E0', c, c), 1.5, 3); P.shade(rx + x + 1, gy - h + 1, 17, h - 8, `${c}B8`); P.oval(rx + x + 9.5, gy - h, 9.5, 4.5, '#EFE6D0', 1.4); P.oval(rx + x + 9.5, gy - h, 3.6, 1.7, c, 1); });
    P.path(`M${rx - 46} ${gy}l-4-62h104l-4 62Z`, '#A97F51', 1.7); P.line([[rx - 48, gy - 42], [rx + 52, gy - 42]], 1.3); P.line([[rx - 47, gy - 21], [rx + 51, gy - 21]], 1.3);
    // the tailor's step under the mirror
    P.oval(cx, H - 32, 204, 14, 'rgba(40,28,18,.28)', 0); P.box(cx - 180, R.top, 360, H - R.top - 34, P.down(R.top, H, '#D7BB93', '#BC9869'), 1.7, 2); P.box(cx - 188, R.top - 4, 376, 15, '#E6CFAB', 1.6, 2);
  },
  // ---- C3: a dressing room in the evening; bulbs round the mirror, clothes on a rail, the town's lights outside ----
  evening(P, W, H, R) {
    const g = P.g, cx = R.cx, fy = H - 84; P.shade(0, 0, W, H, P.down(0, fy, '#22383D', '#1B2C32')); for (let x = cx - 171 * 5; x < W + 171; x += 171) { P.box(x - 72, 54, 144, 300, null, 1.2, 0, 'rgba(214,190,140,.20)'); P.box(x - 65, 61, 130, 286, null, 1, 0, 'rgba(0,0,0,.30)'); P.box(x - 72, 380, 144, fy - 410, null, 1.2, 0, 'rgba(214,190,140,.16)'); } P.box(-4, -4, W + 8, 30, '#1A2A2F', 1.2, 0, 'rgba(214,190,140,.35)'); P.box(-4, fy - 16, W + 8, 16, '#16252A', 1.2, 0, 'rgba(214,190,140,.25)');
    boards(P, W, fy, H, '#4A3527', '#2F2119', 'rgba(0,0,0,.38)');
    const lx = cx - (R.w / 2 + R.px) / 2 - 10, rx = cx + (R.w / 2 + R.px) / 2 + 14;
    // the window
    { const w = 78, x = rx - w / 2, y = 96, h = R.top - 176; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); P.shade(x, y, w, h, P.down(y, y + h, '#16243A', '#39496A', '#C48A66')); P.oval(x + 54, y + 40, 12, 12, '#F6E9C6', 0); P.oval(x + 48, y + 36, 10, 10, '#1D2C45', 0); for (let i = 0; i < 12; i++) P.oval(x + (i * 37) % w, y + 8 + (i * 53) % (h * 0.5), 0.9, 0.9, '#F3E7C8', 0); pic(P, x - 120, y + h - 178, 350, 230, { size: 'metropolis', high: 9 }, true); g.restore(); P.box(x, y, w, h, null, 6, 0, '#6A4C33'); P.box(x - 3, y - 3, w + 6, h + 6, null, 1.4); P.line([[x + w / 2, y], [x + w / 2, y + h]], 3.5, '#6A4C33'); P.line([[x, y + h * 0.42], [x + w, y + h * 0.42]], 3.5, '#6A4C33'); P.box(x - 9, y + h + 3, w + 18, 9, '#7A583B', 1.4); }
    for (const q of [-1, 1]) { const x = rx + q * 46; P.path(`M${x - 13} 80h26c5 100-1 190 2 ${R.top - 158}q-15 7-30 0c3 ${-(R.top - 158) + 190} -3 ${-(R.top - 158) + 100} 2 ${-(R.top - 158)}Z`, P.side(x - 15, x + 15, '#6E2F31', '#8B4142', '#5A2528'), 1.4); for (const k of [-6, 1, 7]) P.line([[x + k, 84], [x + k, R.top - 82]], 1, 'rgba(0,0,0,.28)'); } P.line([[rx - 60, 80], [rx + 60, 80]], 4.5, '#B08A45'); P.oval(rx - 61, 80, 5, 5, '#D2AC58', 1.2); P.oval(rx + 61, 80, 5, 5, '#D2AC58', 1.2);
    // the clothes rail
    { const y = R.y + 142, b = R.top - 4; P.line([[lx - 56, y], [lx - 56, b]], 4, '#A07C3E'); P.line([[lx + 56, y], [lx + 56, b]], 4, '#A07C3E'); P.line([[lx - 62, y], [lx + 62, y]], 5, '#C39B52'); [['#C9BFA9', 150, 0], ['#3E5B70', 128, 1], ['#9A4A3E', 172, 0], ['#5E7A64', 138, 1], ['#D9AF5A', 160, 0]].forEach(([c, h, k], i) => { const x = lx - 42 + i * 21; P.path(`M${x} ${y + 2}q-1 9 0 13`, null, 1.8, '#D2AC58'); P.path(k ? `M${x - 7} ${y + 16}l7-3 7 3 6 10v${h - 30}h-24v${-(h - 30)}Z` : `M${x - 5} ${y + 16}l5-3 5 3 4 12q-2 16 3 ${h - 40}q-12 7-24 0q5-${h - 58} 3-${h - 40}Z`, c, 1.5); P.line([[x - 1, y + 34], [x - 3, y + h - 24]], 1, 'rgba(0,0,0,.25)'); }); }
    // the dressing table
    const ch = 296, x0 = cx - ch, ty = R.top; P.box(x0 + 12, ty + 12, ch * 2 - 24, H - ty - 38, P.down(ty, H, '#5D4130', '#3C291D'), 1.7); for (const q of [-1, 1]) for (let i = 0; i < 2; i++) { const w = 96, x = cx + q * (ch - 22 - w / 2) - w / 2, y = ty + 26 + i * 54; P.box(x, y, w, 46, '#533929', 1.3, 2); P.box(x + 5, y + 5, w - 10, 36, null, 1, 2, 'rgba(255,214,150,.20)'); P.oval(x + w / 2, y + 23, 4.5, 4.5, '#D2AC58', 1.2); } P.box(x0, ty, ch * 2, 13, P.down(ty, ty + 13, '#7F5B40', '#5A3F2D'), 1.6, 2);
    { const x = x0 + 58; P.box(x - 15, ty - 6, 30, 6, '#B08A45', 1.3, 2); P.line([[x, ty - 6], [x, ty - 42]], 4, '#C39B52'); P.path(`M${x - 25} ${ty - 40}l10-36h30l10 36Z`, '#F8DFA8', 1.5); P.glow(x, ty - 50, 150, 'rgba(255,206,128,.60)'); P.box(x + 34, ty - 20, 40, 20, '#7A3337', 1.5, 3); P.line([[x + 35, ty - 13], [x + 73, ty - 13]], 1.2, '#D2AC58'); }
    { const x = cx + ch - 118; bottle(P, x - 14, ty, 17, 40, '#8FB3AC'); bottle(P, x + 7, ty, 15, 31, '#C48A66'); orchid(P, x + 58, ty, 0.98); }
    P.glow(cx, R.y + R.h * 0.45, 430, 'rgba(255,200,122,.34)');
  },
};
// The mirror: its frame on the room canvas, and what it reflects on its own canvas.
const FRAME = {
  barber(P, R) { const g = P.g, k = 20, a = r => { g.beginPath(); const x = R.x - r, y = R.y - r, w = R.w + r * 2, b = R.y + R.h + Math.min(r, 6); g.moveTo(x, b); g.lineTo(x, y + 78 + r); g.bezierCurveTo(x + 4, y - 4, x + w - 4, y - 4, x + w, y + 78 + r); g.lineTo(x + w, b); g.closePath(); }; g.save(); g.shadowColor = 'rgba(16,20,14,.45)'; g.shadowBlur = 22; g.shadowOffsetY = 9; a(k); g.fillStyle = P.side(R.x - k, R.x + R.w + k, '#8F6743', '#6E4B30', '#8F6743'); g.fill(); g.restore(); a(k); g.lineWidth = 1.7; g.strokeStyle = INK; g.stroke(); a(13); g.lineWidth = 2; g.strokeStyle = '#D2AC58'; g.stroke(); a(2); g.lineWidth = 1.6; g.strokeStyle = INK; g.stroke(); },
  tailor(P, R) { const g = P.g; g.save(); g.shadowColor = 'rgba(20,26,30,.4)'; g.shadowBlur = 24; g.shadowOffsetY = 10; P.box(R.x - 11, R.y - 11, R.w + 22, R.h + 17, '#2E3A43', 0, 2); g.restore(); P.box(R.x - 11, R.y - 11, R.w + 22, R.h + 17, P.side(R.x, R.x + R.w, '#43525E', '#2E3A43', '#43525E'), 1.6, 2); P.box(R.x - 2, R.y - 2, R.w + 4, R.h + 4, null, 1.4, 0, '#D9B25E'); for (const q of [0, 1]) { const x = q ? R.x + R.w + 11 : R.x - 11; P.oval(x, R.y + R.h * 0.44, 6, 6, '#D9B25E', 1.4); } },
  evening(P, R) { const g = P.g; g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 26; g.shadowOffsetY = 8; P.box(R.x - 30, R.y - 30, R.w + 60, R.h + 36, '#4A3325', 0, 8); g.restore(); P.box(R.x - 30, R.y - 30, R.w + 60, R.h + 36, P.side(R.x - 30, R.x + R.w + 30, '#6B4B34', '#4C3526', '#6B4B34'), 1.7, 8); P.box(R.x - 3, R.y - 3, R.w + 6, R.h + 6, null, 2, 2, '#D2AC58');
    const n = Math.max(4, Math.round(R.h / 82)); const at = []; for (let i = 0; i < n; i++) { const y = R.y + 22 + i * (R.h - 44) / (n - 1); at.push([R.x - 16, y], [R.x + R.w + 16, y]); } for (let i = 0; i < 4; i++) at.push([R.x + 34 + i * (R.w - 68) / 3, R.y - 16]); for (const [x, y] of at) { P.glow(x, y, 54, 'rgba(255,214,140,.55)'); P.oval(x, y, 8, 8, '#FFF1CC', 1.3); P.oval(x - 2, y - 2, 3, 3, '#FFFFFF', 0); } },
};
const GLASS = { barber: ['#CBD6CB', '#DDE2D3', '#A98B63', '#8D7150', 'rgba(255,240,200,.75)'], tailor: ['#D3DEDF', '#E7EAE1', '#C5A67E', '#A98459', 'rgba(255,255,255,.8)'], evening: ['#2C474C', '#3C5757', '#4F3828', '#36261B', 'rgba(255,206,128,.5)'] };
M.glass = (c, w, h, kind) => { const g = sheetOf(c, w, h), P = pen(g), [a, b, f1, f2, li] = GLASS[kind], fy = h * 0.79, dk = M.dark && kind !== 'evening'; P.shade(0, 0, w, fy, P.down(0, fy, a, b)); g.save(); g.filter = 'blur(2.5px)';
  if (kind === 'evening') { P.box(w * 0.08, h * 0.1, w * 0.34, h * 0.6, null, 2, 0, 'rgba(214,190,140,.35)'); P.box(w * 0.58, h * 0.1, w * 0.34, h * 0.6, null, 2, 0, 'rgba(214,190,140,.35)'); } else { P.box(w * 0.1, h * 0.12, w * 0.27, fy - h * 0.12, kind === 'barber' ? '#F2E8CB' : '#F5F4EA', 3, 0, 'rgba(70,60,46,.5)'); P.line([[w * 0.235, h * 0.12], [w * 0.235, fy]], 2.5, 'rgba(70,60,46,.45)'); for (let i = 1; i < 5; i++) P.line([[w * 0.1, h * 0.12 + (fy - h * 0.12) * i / 5], [w * 0.37, h * 0.12 + (fy - h * 0.12) * i / 5]], 2, 'rgba(70,60,46,.32)'); P.box(w * 0.66, h * 0.24, w * 0.22, h * 0.2, 'rgba(255,255,255,.35)', 2.5, 0, 'rgba(70,60,46,.4)'); }
  P.shade(-10, fy, w + 20, h - fy + 10, P.down(fy, h, f1, f2)); for (let i = -5; i < 6; i++) P.line([[w / 2 + i * 30, fy], [w / 2 + i * 66, h]], 1.4, 'rgba(40,26,16,.25)'); P.line([[-5, fy], [w + 5, fy]], 3, 'rgba(40,26,16,.4)'); g.restore();
  P.glow(w * (kind === 'evening' ? 0.5 : 0.22), h * 0.38, w * 0.9, li, 0.5); g.save(); g.filter = 'blur(5px)'; P.oval(w / 2, h * 0.905, w * 0.24, h * 0.022, 'rgba(24,16,10,.42)', 0); g.restore(); g.save(); g.globalAlpha = 0.13; P.poly([[w * 0.62, 0], [w * 0.8, 0], [w * 0.36, h], [w * 0.18, h]], '#fff', 0); P.poly([[w * 0.85, 0], [w * 0.9, 0], [w * 0.46, h], [w * 0.41, h]], '#fff', 0); g.restore(); if (dk) night(P, w, h, 0.34); };
// The whole character room. R: the mirror's place, the table's height and the panels' inner edge; the page uses the same numbers.
M.room = (c, W, H, kind, R) => { const P = pen(sheetOf(c, W, H)); M.rooms[kind](P, W, H, R); FRAME[kind](P, R); if (M.dark && kind !== 'evening') { night(P, W, H, 0.46); P.glow(R.cx, R.y + R.h * 0.4, 460, 'rgba(255,200,122,.26)'); } };
M.place = pw => { const W = innerWidth, H = innerHeight, cx = W / 2, w = Math.min(290, W * 0.24), top = H - 176, y = Math.max(84, H * 0.115); return { cx, w, x: cx - w / 2, y, h: top - y - 6, top, px: W / 2 - pw }; };

// ---- The character page: idea B's mirror between two shelves of choices. Each design gives it a room and its own frame style ----
M.mood = 'happy'; M.pg = 0;
M.looks = (kind, o) => {
  const { $, $$, T, esc } = D, L = D.LOOKS, sets = [[['hair', L.hair], ['face', L.face]], [['extras', L.extras.slice(0, 2)], ['clothes', [L.clothes[0], L.clothes[1], L.extras[2]]]]], S = sets[M.pg], pw = 24 + 322, R = M.place(pw), fr = o.fr || '';
  const shelf = ([k, l], side) => `<section class="shelf ${side}" ${fr}><h2>${esc(T(`ca.tab.${k}`))}</h2><div class="sc">${l.map(D.optHtml).join('')}</div></section>`;
  $('#app').innerHTML = `<canvas id="room" class="abs" style="left:0;top:0"></canvas><canvas id="gl" class="abs glass ${kind}" style="left:${R.x}px;top:${R.y}px"></canvas><canvas id="bd" class="abs" style="left:${R.x}px;top:${R.y}px"></canvas>
  <header class="abs rmhead"><h1 ${fr}>${esc(T('ca.create'))}</h1><nav role="tablist" ${fr}>${sets.map((q, i) => `<button role="tab" aria-selected="${i === M.pg}" data-pg="${i}">${esc(`${T(`ca.tab.${q[0][0]}`)} · ${T(`ca.tab.${q[1][0]}`)}`)}</button>`).join('')}</nav></header>
  ${shelf(S[0], 'l')}${shelf(S[1], 'r')}<div class="abs photo" style="left:${Math.round(R.cx - (R.w / 2 + R.px) / 2 - 12 - 46)}px;top:${Math.round(R.y + (kind === 'tailor' ? 6 : kind === 'evening' ? -8 : 118))}px"><canvas id="fc"></canvas></div>
  <div class="abs desk" style="left:${R.cx - 164}px;top:${R.top + 24}px"><div class="moods">${LES.InkPortrait.MOODS.map(m => `<button data-mood="${m}" aria-pressed="${m === M.mood}" aria-label="${esc(T('ca.mood'))} ${m}"><canvas></canvas></button>`).join('')}</div><div class="pair"><button class="alt">${esc(T('ca.random'))}</button><button class="go">${esc(T('ca.save'))}</button></div></div>`;
  M.room($('#room'), innerWidth, innerHeight, kind, R); M.glass($('#gl'), R.w, R.h, kind); M.R = R; M.me(); D.paintOpts(document, 50); if (o.after) o.after();
};
M.me = () => { const { $, $$ } = D, R = M.R; for (const q of $$('.moods button')) M.face(q.firstChild, 32, {}, q.dataset.mood); M.face($('#fc'), 84, {}, M.mood); D.body($('#bd'), R.w, R.h); };
