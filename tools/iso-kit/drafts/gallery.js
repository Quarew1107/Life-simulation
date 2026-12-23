// The gallery page of the drafts: one picture per drawing, by day or night, turned either way, at three sizes.
(function (LES) {
  'use strict';
  const DR = LES.IsoArt, K = globalThis.IsoKit;
  // One drawing on its own canvas. U = pixels per tile. Adds the outer ink line, a soft shadow for buildings and the night.
  DR.picture = (it, U, o = {}) => {
    const b = DR.box(it, o.facing), w = Math.ceil((b[2] - b[0]) * U), h = Math.ceil((b[3] - b[1]) * U), mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const c = mk(), g = c.getContext('2d'), lc = mk(), l = lc.getContext('2d'); for (const x of [g, l]) x.setTransform(U, 0, 0, U, -b[0] * U, -b[1] * U); g.lightLayer = o.night ? l : null;
    if (it.dark) { o = Object.assign({}, o, { night: true }); g.lightLayer = l; } DR.draw(g, o.night ? l : null, it, o); const out = mk(), q = out.getContext('2d'), r = it.flat ? 0 : K.OUT * U;
    if (r) { for (let i = 0; i < 12; i++) q.drawImage(c, Math.cos(i / 12 * 6.283) * r, Math.sin(i / 12 * 6.283) * r); q.globalCompositeOperation = 'source-in'; q.fillStyle = K.INK; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'source-over'; if (!'DEH'.includes(it.batch) || /^(tennis|bballcourt)$/.test(it.id)) DR.clear(q, g, w, h); } 
    if (it.full) { const B = mk(), x = B.getContext('2d'); x.setTransform(U, 0, 0, U, -b[0] * U, -b[1] * U); x.fillStyle = '#7FD05B'; x.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]); if (it.back) it.back(K.frame(x, DR.blind, o.facing), o); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(out, 0, 0); q.clearRect(0, 0, w, h); q.drawImage(B, 0, 0); }
    q.drawImage(c, 0, 0);
    if (o.night) { q.globalCompositeOperation = 'multiply'; q.drawImage(DR.tint(out, '#6C78B4'), 0, 0); q.globalCompositeOperation = 'source-over'; q.drawImage(lc, 0, 0); } if (it.over) { q.setTransform(U, 0, 0, U, -b[0] * U, -b[1] * U); it.over(q, b, K.frame(q, DR.blind, o.facing), o); q.setTransform(1, 0, 0, 1, 0, 0); } return out;
  };
  // Glass and nets stay see-through: no ink behind a place that is only half painted.
  DR.clear = (q, g, w, h) => { const a = g.getImageData(0, 0, w, h).data, O = q.getImageData(0, 0, w, h), o = O.data, A = (x, y) => a[(y * w + x) * 4 + 3]; let n = 0; for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) { const v = A(x, y); if (v > 0 && v < 215 && A(x - 2, y) && A(x + 2, y) && A(x, y - 2) && A(x, y + 2) && A(x - 1, y - 1) && A(x + 1, y + 1)) { o[(y * w + x) * 4 + 3] = 0; n++; } } if (n) q.putImageData(O, 0, 0); };
  DR.tint = (src, col) => { const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c; };
  DR.unit = it => (it.unit ? it.unit : it.batch === 'D' || it.batch === 'H' ? (it.w * it.d > 60 ? 26 : 34) : 46);
  const $ = id => document.getElementById(id); if (!$('m')) return;
  const NAMES = { D: 'D: places', E: 'E: sky and festivals', F: 'F: homes', G: 'G: public rooms', H: 'H: more places', I: 'I: United Kingdom', J: 'J: United States', K: 'K: China', L: 'L: farms and industry' }; let batch = 'D', night = false, facing = 'L';
  const show = () => { const m = $('m'); m.innerHTML = ''; document.body.className = (night ? 'night ' : '') + (batch === 'F' || batch === 'G' ? 'in' : ''); const l = DR.list.filter(i => i.batch === batch), gs = [...new Set(l.map(i => i.group))]; $('n').textContent = `${l.length} drawings`; for (const gr of gs) { const h = document.createElement('h2'); h.textContent = gr; const d = document.createElement('div'); d.className = 'g'; m.append(h, d); for (const it of l.filter(i => i.group === gr)) { const x = document.createElement('div'); x.className = 'i'; const cv = DR.picture(it, DR.unit(it) * Number($('z').value) * devicePixelRatio, { night, facing }); cv.style.width = cv.width / devicePixelRatio + 'px'; const p = document.createElement('p'); p.textContent = it.id + (it.note ? ` (${it.note})` : ''); x.append(cv, p); d.append(x); } } };
  for (const k of Object.keys(NAMES)) { const b = document.createElement('button'); b.textContent = NAMES[k]; b.onclick = () => { batch = k; [...$('b').children].forEach(x => x.setAttribute('aria-pressed', x === b)); show(); }; b.setAttribute('aria-pressed', k === batch); $('b').append(b, ' '); }
  $('night').onclick = () => { night = !night; $('night').setAttribute('aria-pressed', night); show(); }; $('turn').onclick = () => { facing = facing === 'L' ? 'R' : 'L'; $('turn').setAttribute('aria-pressed', facing === 'R'); show(); }; $('z').onchange = show;
  if (!location.search.includes('quiet')) show();
})(globalThis.LES = globalThis.LES || {});
