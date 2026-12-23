// The room behind the setup page (Heritage house design, docs/NEW_UI_BUILD_PLAN.md): old cement tiles, daylight through the
// shutters of the country, and a timber table on which the model town stands. Seen from the same angle as the model.
//   LES.SetupRoom.fit(size, w, h) = how wide the model's ground gets in a w x h picture: { hw: half its width, U: one tile }
//   LES.SetupRoom.draw(canvas, w, h, { country, cx, by, hw, dark, evening })   (cx, by) = the front corner of the ground
// evening: the Evening design instead: a stone plinth in front of hills and the last light of the day.
(function (LES) {
  'use strict';
  const R = LES.SetupRoom = {}, INK = '#2B231C';
  const TILES = { my: ['#2F6257', '#C86F55', '#E9C46A', '#F3EEDD'], uk: ['#3B5568', '#A5523F', '#D9B25E', '#EFEBDD'], us: ['#48655C', '#B5673F', '#E0B869', '#F2EDDD'], cn: ['#2F5F6B', '#A8392C', '#E0B34F', '#F3EEDD'] };
  const WIDE = { kampung: 13, pekan: 17, bandar: 23, bandaraya: 29, metropolis: 36 }; // tiles, as in setup-art.js
  R.HIGH = { kampung: 3.5, pekan: 4.5, bandar: 8.6, bandaraya: 11.5, metropolis: 14 }; // room above the ground for the tallest building
  R.fit = (size, w, h) => { const n = WIDE[size] || WIDE.bandar, U = Math.min(w / (n * 2 + 1.2), h / (n + (R.HIGH[size] || 8.6))); return { hw: n * U, U }; };

  const trace = (g, p) => { g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); };
  const poly = (g, p, fill, lw, ink) => { trace(g, p); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = ink || INK; g.stroke(); } };
  const oval = (g, x, y, a, fill, lw, ink) => { g.beginPath(); g.arc(x, y, a, 0, 7); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); } };
  const diamond = (cx, by, T) => [[cx, by - T], [cx + T, by - T / 2], [cx, by], [cx - T, by - T / 2]];
  const shadow = (g, cx, by, T, a, blur) => { g.save(); g.filter = `blur(${blur}px)`; poly(g, diamond(cx, by, T), `rgba(14,18,14,${a})`); g.restore(); };

  // One tile, z x z pixels: a flower in the middle, rings that meet in the corners.
  function tile(cc, z) {
    const [a, b, y, iv] = TILES[cc] || TILES.my, c = document.createElement('canvas'), g = c.getContext('2d'), m = z / 2; c.width = c.height = z;
    g.fillStyle = iv; g.fillRect(0, 0, z, z); g.globalAlpha = 0.62;
    for (const [u, v] of [[0, 0], [z, 0], [0, z], [z, z]]) { oval(g, u, v, 58, a, 2, 'rgba(43,35,28,.6)'); oval(g, u, v, 44, iv, 1.5, 'rgba(43,35,28,.5)'); oval(g, u, v, 30, y, 1.5, 'rgba(43,35,28,.5)'); oval(g, u, v, 13, a); }
    for (let i = 0; i < 8; i++) {
      const d = new Path2D(i % 2 ? 'M0-6C-8-16-7-26 0-34C7-26 8-16 0-6Z' : 'M0-8C-13-24-10-40 0-52C10-40 13-24 0-8Z');
      g.save(); g.translate(m, m); g.rotate(i * Math.PI / 4); g.fillStyle = i % 2 ? a : b; g.fill(d); g.lineWidth = 1.6; g.strokeStyle = 'rgba(43,35,28,.6)'; g.stroke(d); g.restore();
    }
    oval(g, m, m, 9, y, 1.5, 'rgba(43,35,28,.6)'); g.globalAlpha = 1; g.lineWidth = 3; g.strokeStyle = 'rgba(70,62,48,.55)'; g.strokeRect(0, 0, z, z);
    return c;
  }

  // Daylight on the floor: slats (Malaysia, America), sash panes (Britain) or lattice (China), in the floor's own coordinates.
  function light(g, cc, z) {
    g.fillStyle = 'rgba(255,238,190,1)';
    for (const [u, v] of [[-5.6, -2.2], [-1.9, -5.2], [2.2, 1.4]]) {
      const x = u * z, y = v * z;
      if (cc === 'uk') { for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) g.fillRect(x + i * z * 0.95, y + j * z * 0.95, z * 0.86, z * 0.86); }
      else if (cc === 'cn') { for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) g.fillRect(x + i * z * 0.42, y + j * z * 0.42, z * 0.33, z * 0.33); }
      else for (let i = 0; i < 2; i++) for (let j = 0; j < 13; j++) g.fillRect(x + i * z * 1.15, y + j * z * 0.29, z, z * 0.17);
    }
  }

  function paint(c, W, H, o, d) {
    const g = c.getContext('2d'), z = 160, t = 88, cc = o.country, mid = o.by - o.hw / 2;
    const floor = q => q.setTransform(d * t / z, d * t / z / 2, -d * t / z, d * t / z / 2, o.cx * d, mid * d);
    floor(g); g.fillStyle = g.createPattern(tile(cc, z), 'repeat'); g.fillRect(-z * 30, -z * 30, z * 60, z * 60);
    g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = 'rgba(204,202,186,.70)'; g.fillRect(0, 0, W, H); // an old, worn floor, quieter than the plaques on it
    const lc = document.createElement('canvas'), l = lc.getContext('2d'); lc.width = c.width; lc.height = c.height; floor(l); light(l, cc, z);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'soft-light'; g.filter = `blur(${1.6 * d}px)`; g.drawImage(lc, 0, 0); g.restore();
    const s = g.createRadialGradient(o.cx, mid, o.hw * 0.7, o.cx, mid, Math.max(W, H) * 0.72); s.addColorStop(0, 'rgba(40,44,34,0)'); s.addColorStop(1, 'rgba(34,40,32,.62)'); g.fillStyle = s; g.fillRect(0, 0, W, H);
    // the table
    const k = Math.min(1, o.hw / 240), T = o.hw + 44 * k, by = o.by + 22 * k, leg = 78 * k, th = 17 * k, y = by - T; g.lineJoin = 'round';
    shadow(g, o.cx + 18, by + leg, T * 1.02, 0.5, 16 * k);
    for (const [x, y0] of [[o.cx - T + 26 * k, by - T / 2 + 4], [o.cx + T - 26 * k, by - T / 2 + 4], [o.cx, by - 8]]) { const w = 15 * k, f = g.createLinearGradient(x - w, 0, x + w, 0); f.addColorStop(0, '#7A5638'); f.addColorStop(1, '#4F3725'); poly(g, [[x - w, y0], [x + w, y0], [x + w * 0.66, y0 + leg], [x - w * 0.66, y0 + leg]], f, 1.6); }
    poly(g, [[o.cx - T, y + T / 2], [o.cx, by], [o.cx, by + th], [o.cx - T, y + T / 2 + th]], '#77563A', 1.8); poly(g, [[o.cx + T, y + T / 2], [o.cx, by], [o.cx, by + th], [o.cx + T, y + T / 2 + th]], '#5E432D', 1.8); poly(g, diamond(o.cx, by, T), '#94704E', 1.8);
    g.save(); trace(g, diamond(o.cx, by, T)); g.clip(); g.lineWidth = 1.1; g.strokeStyle = 'rgba(43,28,18,.30)'; g.beginPath(); for (let i = 1; i < 9; i++) { const q = T * i / 9; g.moveTo(o.cx - q, by - T + q / 2); g.lineTo(o.cx - q + T, by - T / 2 + q / 2); } g.stroke();
    g.globalCompositeOperation = 'soft-light'; poly(g, [[o.cx - T, by - T], [o.cx + T * 0.3, by - T], [o.cx + T * 0.1, by], [o.cx - T, by]], 'rgba(255,240,206,.6)'); g.restore();
    shadow(g, o.cx + 8 * k, o.by + 9 * k, o.hw * 1.01, 0.42, 7 * k);
    if (o.dark) { // High contrast: the room steps back
      g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(30,34,44,.78)'; g.fillRect(0, 0, W, H); g.restore();
      const w = g.createRadialGradient(o.cx, mid, 0, o.cx, mid, o.hw * 1.5); w.addColorStop(0, 'rgba(255,214,150,.30)'); w.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = w; g.fillRect(0, 0, W, H);
    }
  }

  const down = (g, y0, y1, ...cs) => { const f = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => f.addColorStop(i / (cs.length - 1), c)); return f; };
  function paintEvening(c, W, H, o, d) {
    const g = c.getContext('2d'), hz = H * 0.5, mid = o.by - o.hw / 2; g.setTransform(d, 0, 0, d, 0, 0); g.lineJoin = 'round';
    const glow = (x, y, r, col) => { const f = g.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, col); f.addColorStop(1, 'rgba(255,186,104,0)'); g.fillStyle = f; g.fillRect(0, 0, W, H); };
    g.fillStyle = down(g, 0, hz + 40, '#16232F', '#2E4556', '#7F7078', '#D9976A'); g.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) { const x = (i * 379) % W, y = (i * 137) % (hz * 0.55); g.beginPath(); g.arc(x, y, i % 9 ? 0.8 : 1.3, 0, 7); g.fillStyle = `rgba(255,244,214,${0.75 - y / hz})`; g.fill(); }
    glow(o.cx + 180, hz + 10, 520, 'rgba(255,176,104,.42)');
    ['#5C5F70', '#444E5D', '#2E3C46', '#202E35'].forEach((col, i) => { g.beginPath(); g.moveTo(-10, H); for (let x = -10; x <= W + 24; x += 14) { const t = x / W * 6.3; g.lineTo(x, hz - 40 + i * 26 - 26 * Math.sin(t * (0.8 + i * 0.35) + i * 2.1) - 13 * Math.sin(t * 2.3 + i)); } g.lineTo(W + 24, H); g.closePath(); g.fillStyle = col; g.fill(); });
    g.fillStyle = down(g, hz + 80, H, 'rgba(18,28,32,0)', '#141F24', '#10191D'); g.fillRect(0, 0, W, H);
    const k = Math.min(1, o.hw / 240), T = o.hw + 34 * k, by = o.by + 17 * k, th = 30 * k, y = by - T, ink = 'rgba(8,12,14,.75)', top = g.createLinearGradient(o.cx - T, 0, o.cx + T, 0); top.addColorStop(0, '#3C484C'); top.addColorStop(1, '#525E60');
    shadow(g, o.cx, by + 60 * k, T * 1.12, 0.55, 26 * k);
    poly(g, [[o.cx - T, y + T / 2], [o.cx, by], [o.cx, by + th], [o.cx - T, y + T / 2 + th]], '#263135', 1.4, ink); poly(g, [[o.cx + T, y + T / 2], [o.cx, by], [o.cx, by + th], [o.cx + T, y + T / 2 + th]], '#1C2528', 1.4, ink); poly(g, diamond(o.cx, by, T), top, 1.4, ink);
    g.beginPath(); g.moveTo(o.cx - T, by - T / 2); g.lineTo(o.cx, by); g.lineTo(o.cx + T, by - T / 2); g.lineWidth = 1.5; g.strokeStyle = 'rgba(255,206,140,.45)'; g.stroke();
    shadow(g, o.cx, o.by + 8 * k, o.hw * 1.01, 0.5, 7 * k); glow(o.cx, mid, o.hw * 1.35, 'rgba(255,186,104,.30)');
  }

  const kept = new Map(); // finished rooms, so that changing a setting does not draw everything again
  R.draw = (c, W, H, o) => {
    const d = Math.min(2, Math.max(1, window.devicePixelRatio || 1)), key = [W, H, d, o.country, Math.round(o.cx), Math.round(o.by), Math.round(o.hw), !!o.dark, !!o.evening].join('|');
    if (!kept.has(key)) { if (kept.size > 7) kept.delete(kept.keys().next().value); const t = document.createElement('canvas'); t.width = Math.round(W * d); t.height = Math.round(H * d); (o.evening ? paintEvening : paint)(t, W, H, o, d); kept.set(key, t); }
    if (c._room === key) return;
    c._room = key; c.width = Math.round(W * d); c.height = Math.round(H * d); c.style.width = `${W}px`; c.style.height = `${H}px`; c.getContext('2d').drawImage(kept.get(key), 0, 0);
  };
})(globalThis.LES = globalThis.LES || {});
