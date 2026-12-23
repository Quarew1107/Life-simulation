// The photos of the life album and the moment cards, in the 2.5D drawings: a painted place, the people as they looked that day
// (the figures of js/render/iso-people.js) and a frame round it. LES.AlbumArt.draw(canvas, w, photo, fx); everything is drawn here,
// nothing is loaded. A photo is 248 x 184 units; the picture inside the frame is 220 x 156, with the floor line at y = 112.
(function (LES) {
  'use strict';
  const K = globalThis.IsoKit; if (!K || typeof document === 'undefined') return;
  const { C, INK, mix, sprite } = K, AA = LES.AlbumArt = { W: 248, H: 184 }, PW = 220, PH = 156, FL = 112, TAU = Math.PI * 2, WHITE = '#FFFBF0', WOOD = '#C98F55', GREEN = '#5DAE55';

  // ---- A small pen: every shape has the ink line of the town ----
  const pen = g => {
    const st = (f, lw, c) => { if (f) { g.fillStyle = f; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = c || INK; g.stroke(); } };
    const P = {
      g, box: (x, y, w, h, f, lw = 1.3, r = 0) => { g.beginPath(); if (r) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); st(f, lw); },
      poly: (p, f, lw = 1.3) => { g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); st(f, lw); },
      line: (p, lw = 1.3, c) => { g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); st(null, lw, c); },
      oval: (x, y, a, b, f, lw = 1.3, c) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); st(f, lw, c); },
      path: (d, f, lw = 1.3, c) => { const q = new Path2D(d); if (f) { g.fillStyle = f; g.fill(q); } if (lw) { g.lineWidth = lw; g.strokeStyle = c || INK; g.stroke(q); } },
      down: (y0, y1, a, b) => { const s = g.createLinearGradient(0, y0, 0, y1); s.addColorStop(0, a); s.addColorStop(1, b); return s; },
      fill: (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); },
      glow: (x, y, r, c) => { const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, c); s.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); },
    };
    return P;
  };
  // ---- Things that stand in several scenes ----
  const floor = (P, a, b) => { P.fill(0, FL, PW, PH - FL, P.down(FL, PH, a, b)); for (let i = -6; i < 7; i++) P.line([[110 + i * 24, FL], [110 + i * 46, PH]], 0.8, 'rgba(59,42,29,.22)'); P.line([[0, FL], [PW, FL]], 1.3); };
  const wall = (P, a, b, skirt = WHITE) => { P.fill(0, 0, PW, FL, P.down(0, FL, a, b)); P.box(-3, FL - 7, PW + 6, 7, skirt, 1); };
  const sky = (P, a = '#A9D6E4', b = '#EAF4E4') => { P.fill(0, 0, PW, FL, P.down(0, FL, a, b)); for (const [x, y, k] of [[34, 20, 1], [178, 28, 0.8], [112, 12, 0.6]]) P.path(`M${x - 16 * k} ${y + 5 * k}q-4 -${7 * k} ${7 * k} -${7 * k}q${4 * k} -${9 * k} ${13 * k} -${3 * k}q${11 * k} -${3 * k} ${11 * k} ${8 * k}Z`, WHITE, 0); };
  const lawn = (P, a = '#A6D97B', b = '#7CC05A') => { P.fill(0, FL - 8, PW, PH, P.down(FL - 8, PH, a, b)); P.line([[0, FL - 8], [PW, FL - 8]], 1.2); for (const [x, y] of [[18, 126], [60, 146], [170, 130], [202, 148], [120, 150]]) P.path(`M${x} ${y}l2 -5l2 5l2 -4l1 4`, null, 1, '#4F9440'); };
  const tree = (P, x, y, k = 1, c = GREEN) => { P.path(`M${x - 3 * k} ${y}l1 -${22 * k}h${4 * k}l1 ${22 * k}Z`, '#A9714B', 1.2); P.path(`M${x - 17 * k} ${y - 20 * k}q-${9 * k} -${11 * k} ${3 * k} -${17 * k}q${1 * k} -${15 * k} ${15 * k} -${12 * k}q${14 * k} -${3 * k} ${15 * k} ${12 * k}q${11 * k} ${8 * k} ${1 * k} ${18 * k}q-${17 * k} ${8 * k} -${34 * k} -${1 * k}Z`, c, 1.3); P.oval(x - 7 * k, y - 38 * k, 5 * k, 3 * k, 'rgba(255,255,255,.3)', 0); };
  const plant = (P, x, y, k = 1) => { for (const [a, b] of [[-13, -24], [-6, -33], [2, -36], [9, -30], [14, -21]]) P.path(`M${x} ${y - 12 * k}q${a * 0.2 * k} ${b * 0.7 * k} ${a * k} ${b * k}q${(4 - a * 0.1) * k} ${12 * k} ${-a * k} ${-b * k}Z`, GREEN, 1.1); P.path(`M${x - 9 * k} ${y - 13 * k}h${18 * k}l-${3 * k} ${13 * k}h-${12 * k}Z`, C.terra, 1.3); };
  const flowers = (P, x, y, cols, k = 1) => { for (let i = 0; i < 7; i++) { const a = -0.3 - i * 0.42, X = x + Math.cos(a) * 11 * k * (i % 2 ? 0.65 : 1), Y = y + Math.sin(a) * 9 * k - (i % 2) * 4 * k; P.oval(X, Y, 4.2 * k, 4 * k, cols[i % cols.length], 1); P.oval(X, Y, 1.3 * k, 1.3 * k, C.yellow, 0); } };
  const vase = (P, x, y, cols, k = 1) => { P.line([[x, y - 8 * k], [x - 5 * k, y - 20 * k]], 1.4, GREEN); P.line([[x, y - 8 * k], [x + 5 * k, y - 20 * k]], 1.4, GREEN); flowers(P, x, y - 18 * k, cols, k); P.path(`M${x - 4 * k} ${y - 13 * k}h${8 * k}q${5 * k} ${7 * k} ${1 * k} ${13 * k}h-${10 * k}q-${4 * k} -${6 * k} ${1 * k} -${13 * k}Z`, C.sky, 1.2); };
  const pane = (P, x, y, w, h, day = true) => { P.box(x, y, w, h, P.down(y, y + h, day ? '#A9D6E4' : '#54608E', day ? '#EAF4E4' : '#C98BA0'), 0); P.g.save(); P.g.beginPath(); P.g.rect(x, y, w, h); P.g.clip(); if (day) { P.oval(x + w * 0.25, y + h + 4, w * 0.45, h * 0.35, '#8BCB66', 1); P.oval(x + w * 0.85, y + h + 6, w * 0.4, h * 0.5, GREEN, 1); } P.g.restore(); P.box(x, y, w, h, null, 3.6); P.g.strokeStyle = WHITE; P.g.lineWidth = 2; P.g.strokeRect(x, y, w, h); P.line([[x + w / 2, y], [x + w / 2, y + h]], 2.6); P.line([[x + w / 2, y], [x + w / 2, y + h]], 1.4, WHITE); P.box(x - 4, y + h + 1, w + 8, 4, WHITE, 1.1); };
  const drape = (P, x, w, h, c, left) => { const d = left ? 1 : -1; P.path(`M${x} 0h${w * d}q${-w * 0.1 * d} ${h * 0.45} ${-w * 0.45 * d} ${h * 0.6}q${w * 0.2 * d} ${h * 0.2} ${w * 0.1 * d} ${h * 0.4}h${-w * 0.65 * d}Z`, c, 1.4); for (const f of [0.25, 0.5, 0.75]) P.line([[x + w * f * d, 2], [x + w * f * 0.55 * d, h * 0.58]], 1, mix(c, INK, 0.35)); P.path(`M${x} ${h * 0.57}h${w * 0.56 * d}v5h${-w * 0.56 * d}Z`, C.yellow, 1.1); };
  const bunting = (P, y, sag, cols, n = 11) => { const at = t => [t * (PW + 8) - 4, y + Math.sin(t * Math.PI) * sag]; P.line(Array.from({ length: 21 }, (_, i) => at(i / 20)), 1.1); for (let i = 0; i < n; i++) { const a = at((i + 0.12) / n), b = at((i + 0.88) / n); P.poly([a, b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 13]], cols[i % cols.length], 1.1); } };
  const balloon = (P, x, y, c, k = 1, text) => { P.path(`M${x} ${y + 15 * k}q${5 * k} ${14 * k} -${2 * k} ${30 * k}`, null, 1); P.poly([[x - 2.5 * k, y + 17 * k], [x + 2.5 * k, y + 17 * k], [x, y + 13 * k]], c, 1); P.oval(x, y, 12 * k, 14.5 * k, c, 1.3); P.oval(x - 4 * k, y - 6 * k, 2.6 * k, 4 * k, 'rgba(255,255,255,.5)', 0); if (text) { P.g.font = `700 ${15 * k}px Georgia, serif`; P.g.textAlign = 'center'; P.g.textBaseline = 'middle'; P.g.fillStyle = INK; P.g.fillText(text, x, y + 1); P.g.textBaseline = 'alphabetic'; } };
  const gift = (P, x, y, w, h, c, r) => { P.box(x, y - h, w, h, c); P.fill(x + w / 2 - 2, y - h + 0.7, 4, h - 1.4, r); P.box(x - 1.5, y - h - 3, w + 3, 5, mix(c, WHITE, 0.2), 1.2); P.path(`M${x + w / 2} ${y - h - 3}q-9 -8 -8 -1q1 3 8 1q9 -8 8 -1q-1 3 -8 1Z`, r, 1); };
  const lamp = (P, x, c = C.yellow) => { P.line([[x, 0], [x, 14]], 1.3); P.path(`M${x - 4} 14h8l6 11h-20Z`, c, 1.3); P.glow(x, 32, 34, 'rgba(255,226,150,.5)'); };

  // ---- The places ----
  const SC = AA.SCENES = {
    hospital(P) {
      wall(P, '#DFF0EA', '#C9E3DB'); P.fill(0, 66, PW, 3, '#8CC7BE'); floor(P, '#E8E4D6', '#CFC9B8'); pane(P, 20, 18, 48, 40);
      P.path('M10 14h72M14 14q4 30 -2 52h14q-2 -28 6 -52Z', '#F7E3B0', 1.3); P.box(172, 16, 30, 30, WHITE, 1.3, 3); P.box(184, 21, 6, 20, C.tomato, 0); P.box(177, 28, 20, 6, C.tomato, 0);
      P.line([[152, 116], [152, 40], [160, 36]], 2.2, '#7D8C93'); P.box(156, 38, 9, 15, '#CFEAF2', 1.2, 2); P.box(160, 62, 7, 54, '#B9C7CC'); P.box(166, 84, 64, 20, '#8FD0C6', 1.4, 3); P.path('M166 86q2 -14 18 -13h14v13Z', WHITE, 1.3); P.box(166, 98, 64, 12, WHITE, 1.3); P.oval(176, 116, 4, 4, '#5B616B');
      P.box(8, 82, 34, 34, WOOD, 1.4, 2); P.line([[8, 98], [42, 98]], 1.1); P.oval(25, 91, 1.6, 1.6, C.yellow, 0.8); vase(P, 25, 82, [C.rose, WHITE, '#F6C667']);
    },
    school(P) {
      sky(P); tree(P, 204, 104, 1.1); tree(P, 12, 104, 1);
      P.box(34, 44, 152, 60, '#F6E3B4'); P.poly([[26, 46], [46, 24], [174, 24], [194, 46]], C.terra); for (let x = 52; x < 178; x += 15) P.line([[x, 25], [x - 8, 45]], 0.9, mix(C.terra, INK, 0.3)); P.poly([[90, 34], [110, 12], [130, 34]], '#F6E3B4'); P.oval(110, 27, 6, 6, WHITE); P.line([[110, 27], [110, 23]], 1.1); P.line([[110, 27], [113, 28]], 1.1);
      for (const x of [42, 64, 138, 160]) { P.box(x, 54, 17, 17, C.sky, 1.2); P.line([[x + 8.5, 54], [x + 8.5, 71]], 1); P.box(x, 80, 17, 15, C.sky, 1.2); } P.box(92, 62, 36, 42, '#8A5A3C'); P.line([[110, 62], [110, 104]], 1.2); P.box(88, 56, 44, 6, WHITE);
      lawn(P); P.path('M88 104h44l34 52h-112Z', '#EAD7AE', 1.2); for (const [x, d] of [[0, 1], [150, 1]]) for (let i = 0; i < 6; i++) P.box(x + i * 12 * d, 92, 5, 24, WHITE, 1.1); P.line([[0, 100], [70, 100]], 2); P.line([[150, 100], [220, 100]], 2);
    },
    stage(P) {
      P.fill(0, 0, PW, FL, P.down(0, FL, '#7C3B45', '#B0525A')); P.fill(40, 0, 140, FL, P.down(0, FL, '#F3E3BE', '#E4CB95')); P.box(62, 22, 96, 28, C.navy, 1.4, 3); P.path('M110 26l16 7l-16 7l-16 -7Z', C.yellow, 1.2); P.path('M101 38v5q9 5 18 0v-5', C.yellow, 1.2); P.line([[126, 33], [127, 42]], 1.4, C.yellow); P.line([[70, 46], [90, 46]], 1.4, C.yellow); P.line([[130, 46], [150, 46]], 1.4, C.yellow);
      floor(P, '#C98F55', '#A8713F'); drape(P, 0, 62, 118, C.tomato, true); drape(P, PW, 62, 118, C.tomato, false); P.path('M0 0h220v12q-14 12 -27 0q-14 12 -28 0q-14 12 -27 0q-14 12 -28 0q-14 12 -27 0q-14 12 -28 0q-14 12 -28 0q-14 12 -27 0Z', '#C93F30', 1.4);
      for (const x of [70, 150]) { P.g.fillStyle = 'rgba(255,240,190,.22)'; P.g.beginPath(); P.g.moveTo(x, 6); P.g.lineTo(x - 34, 156); P.g.lineTo(x + 34, 156); P.g.fill(); } plant(P, 24, 146, 1); plant(P, 198, 146, 1);
    },
    office(P) {
      wall(P, '#E7E1CE', '#D8CFB6'); floor(P, '#B9C2BE', '#97A39F'); P.box(66, 12, 92, 50, P.down(12, 62, '#A9D6E4', '#F3E7C8'), 0);
      for (const [x, h, c] of [[70, 26, '#8FA9B8'], [84, 36, '#A9BDC6'], [98, 22, '#C2B79C'], [112, 40, '#7E9BAF'], [128, 28, '#B9A98C'], [142, 34, '#9DB4BE']]) { P.box(x, 62 - h, 13, h, c, 1); for (let y = 66 - h; y < 58; y += 6) P.fill(x + 3, y, 7, 2, 'rgba(255,255,255,.55)'); }
      P.box(66, 12, 92, 50, null, 3.4); P.g.strokeStyle = WHITE; P.g.lineWidth = 1.8; P.g.strokeRect(66, 12, 92, 50); P.line([[112, 12], [112, 62]], 2.4); P.line([[112, 12], [112, 62]], 1.2, WHITE);
      P.box(8, 16, 40, 96, WOOD); for (const y of [38, 62, 86]) P.line([[8, y], [48, y]], 1.4); [[12, C.tomato], [17, C.teal], [22, C.yellow], [29, C.navy], [36, C.leaf]].forEach(([x, c], i) => { P.box(x, 22 + (i % 2) * 2, 5, 16 - (i % 2) * 2, c, 1); P.box(x, 47 - (i % 3), 5, 15 + (i % 3), [C.leaf, C.mango, C.navy, C.rose, C.teal][i], 1); }); P.box(13, 72, 28, 14, WHITE, 1.1); P.box(13, 96, 28, 15, '#E9D3A0', 1.1);
      P.box(160, 82, 66, 6, '#A9714B'); P.box(164, 88, 24, 34, WOOD); P.line([[164, 104], [188, 104]], 1); P.oval(176, 96, 1.6, 1.6, INK, 0); P.box(180, 54, 34, 24, '#4A4F58', 1.4, 2); P.box(183, 57, 28, 17, '#9ED3E6', 0.8); P.box(193, 78, 8, 4, '#4A4F58', 1); P.box(166, 74, 8, 8, C.tomato, 1.1, 1); plant(P, 60, 132, 0.8);
    },
    park(P) {
      sky(P); for (const [x, k, c] of [[14, 1, '#79C063'], [50, 0.8, GREEN], [172, 0.9, '#79C063'], [206, 1.2, GREEN]]) tree(P, x, 105, k * 1.15, c); lawn(P); P.oval(112, 112, 54, 10, '#7CC5DE', 1.3); P.line([[84, 111], [98, 111]], 1.2, WHITE); P.line([[120, 114], [138, 114]], 1.2, WHITE);
      for (const [x, y, c] of [[14, 140, C.rose], [26, 148, C.yellow], [38, 138, WHITE], [188, 142, C.yellow], [202, 136, C.rose], [210, 150, WHITE]]) { P.line([[x, y], [x, y + 6]], 1.2, '#4F9440'); P.oval(x, y, 3.4, 3.2, c, 1); P.oval(x, y, 1.1, 1.1, C.mango, 0); }
      P.path('M0 156q70 -34 220 -8v8Z', '#EAD7AE', 1.2);
    },
    wedding(P, o) {
      const cn = o.style === 'cn', arch = o.style === 'arch';
      if (arch) {
        sky(P, '#BFE0EA', '#F6EBD2'); tree(P, 10, 104, 1.2); tree(P, 212, 104, 1.2); lawn(P); for (const [x, c] of [[62, 0], [158, 0]]) P.box(x - 3, 40, 6, 86, WHITE, 1.2);
        P.g.lineWidth = 9; P.g.strokeStyle = INK; P.g.beginPath(); P.g.arc(110, 46, 48, Math.PI, 0); P.g.stroke(); P.g.lineWidth = 6.5; P.g.strokeStyle = GREEN; P.g.stroke();
        for (let i = 0; i < 17; i++) { const a = Math.PI + i / 16 * Math.PI; P.oval(110 + Math.cos(a) * 48, 46 + Math.sin(a) * 48, 5.6, 5.4, [WHITE, C.rose, '#F9D9DE'][i % 3], 1); } for (const x of [62, 158]) for (let i = 0; i < 5; i++) P.oval(x + (i % 2 ? 3 : -3), 54 + i * 12, 4.6, 4.4, [C.rose, WHITE][i % 2], 1);
        P.path('M84 104h52l22 52h-96Z', '#F7F0E0', 1.2); return;
      }
      wall(P, cn ? '#C93F3A' : '#F6E9CC', cn ? '#A92E30' : '#EBD3A0', C.yellow); floor(P, cn ? '#B8453F' : '#E3C27F', cn ? '#8E2F31' : '#CDA45C');
      if (cn) { // double happiness between two lanterns
        P.oval(110, 42, 34, 34, C.yellow, 1.6); P.oval(110, 42, 29, 29, '#D8443C', 1.2); const y = '#FFE08A'; for (const s of [-1, 1]) { const x = 110 + s * 10.5; for (const [a, h] of [[8.5, 23], [6, 28], [8.5, 37], [6.5, 41.500], [8.5, 46]]) P.line([[x - a, h], [x + a, h]], 1.9, y); P.line([[x, 19], [x, 28]], 1.9, y); P.box(x - 5.5, 31, 11, 4, null, 0); P.g.strokeStyle = y; P.g.lineWidth = 1.700; P.g.strokeRect(x - 5.500, 31, 11, 4); P.g.strokeRect(x - 6, 50, 12, 7); }
        for (const x of [30, 190]) { P.line([[x, 0], [x, 18]], 1.3); P.oval(x, 32, 17, 14, C.tomato, 1.4); P.oval(x, 32, 7, 14, null, 1); P.box(x - 7, 17, 14, 4, C.yellow, 1.1); P.box(x - 7, 43, 14, 4, C.yellow, 1.1); P.line([[x, 47], [x, 60]], 2, C.yellow); P.glow(x, 32, 30, 'rgba(255,210,120,.35)'); }
      } else { // the pelamin: a dais with an arch, drapes and flowers
        P.path('M50 112V48q0 -36 60 -36q60 0 60 36v64Z', '#FFF6E0', 1.6); P.path('M58 112V50q0 -29 52 -29q52 0 52 29v62Z', '#E9C6CF', 1.3); for (let i = 0; i < 9; i++) P.line([[64 + i * 11.5, 30 + Math.abs(i - 4) * 2.4], [64 + i * 11.5, 112]], 0.9, 'rgba(59,42,29,.25)');
        for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * 0.105); flowers(P, 110 + Math.cos(a) * 60, 46 + Math.sin(a) * 33, [C.rose, WHITE, C.yellow], 0.55); } P.box(72, 74, 76, 38, C.yellow, 1.5, 8); P.box(77, 79, 66, 30, '#F7EBCB', 1.1, 6); P.line([[110, 79], [110, 109]], 1);
        drape(P, 0, 46, 116, '#D98A9B', true); drape(P, PW, 46, 116, '#D98A9B', false);
      }
      P.box(24, 122, 172, 5, null, 0); for (const x of [22, 198]) { P.path(`M${x - 5} 146l2 -22h6l2 22Z`, C.yellow, 1.3); flowers(P, x, 122, cn ? [C.yellow, C.rose, WHITE] : [WHITE, C.rose, '#F9D9DE'], 1); }
    },
    shop(P) {
      P.fill(0, 0, PW, FL, '#F0D9A8'); for (let y = 6; y < FL; y += 9) P.line([[0, y], [PW, y]], 0.8, 'rgba(59,42,29,.18)'); P.box(16, 8, 188, 22, C.navy, 1.5, 2); for (let i = 0; i < 5; i++) P.path(`M${62 + i * 24} 13l2 4l4.400 .5l-3.200 3l.8 4.300l-4 -2l-4 2l.8 -4.300l-3.200 -3l4.400 -.5Z`, C.yellow, 1);
      P.box(20, 48, 62, 50, P.down(48, 98, '#CFEAF2', '#F6EBD2')); P.box(138, 48, 62, 50, P.down(48, 98, '#CFEAF2', '#F6EBD2')); [[26, C.tomato], [40, C.yellow], [54, C.teal], [66, C.mango]].forEach(([x, c], i) => { P.box(x, 82 - (i % 2) * 6, 11, 16 + (i % 2) * 6, c, 1.1, 2); P.box(x + 119, 84 - ((i + 1) % 2) * 7, 11, 14 + ((i + 1) % 2) * 7, [C.leaf, C.rose, C.navy, C.yellow][i], 1.1, 2); }); P.box(14, 98, 74, 14, WOOD); P.box(132, 98, 74, 14, WOOD);
      P.box(90, 44, 40, 68, '#6E4A34'); P.box(95, 50, 30, 46, '#F3E3B8', 1.2); P.oval(122, 84, 1.8, 1.8, C.yellow, 1); for (let i = 0; i < 10; i++) P.path(`M${10 + i * 20} 32h20l1 13q-11 7 -22 0Z`, i % 2 ? WHITE : C.tomato, 1.2);
      floor(P, '#D9CDB6', '#BFB297'); P.line([[0, 126], [60, 131], [110, 132], [160, 131], [220, 126]], 7.6); P.line([[0, 126], [60, 131], [110, 132], [160, 131], [220, 126]], 5, C.tomato);
    },
    townhall(P) {
      sky(P, '#9CCDE0', '#F3EBD0'); P.box(28, 46, 164, 66, '#F7ECD0'); P.poly([[22, 47], [110, 14], [198, 47]], '#EBD8AC'); P.oval(110, 35, 7, 7, C.yellow); for (let i = 0; i < 6; i++) { const x = 40 + i * 26; P.box(x, 52, 10, 56, WHITE, 1.2); P.box(x - 2, 49, 14, 4, WHITE, 1); P.box(x - 2, 105, 14, 5, WHITE, 1); } P.box(96, 64, 28, 46, '#7A4E36'); P.line([[110, 64], [110, 110]], 1.1);
      for (const [y, m] of [[108, 0], [114, 10], [120, 20]]) P.box(20 - m, y, 180 + 2 * m, 7, '#E9E1CC', 1.1); P.fill(0, 127, PW, 30, '#CFC6AE'); for (const [x, c, d] of [[12, C.tomato, 1], [208, C.navy, -1]]) { P.line([[x, 130], [x, 18]], 2.4, '#8A6A4C'); P.path(`M${x} 20q${10 * d} -6 ${20 * d} 0q${8 * d} 5 ${14 * d} 0v20q${-8 * d} 5 ${-16 * d} 0q${-8 * d} -5 ${-18 * d} 0Z`, c, 1.3); }
      bunting(P, 0, 9, [C.tomato, WHITE, C.navy, C.yellow], 13);
    },
    retire(P) {
      wall(P, '#F5E5C3', '#EACF9C'); floor(P, '#C98F55', '#A8713F'); pane(P, 82, 20, 56, 40); P.oval(40, 40, 15, 15, C.yellow, 1.5); P.oval(40, 40, 11.500, 11.500, WHITE, 1.1); P.line([[40, 40], [40, 32]], 1.6); P.line([[40, 40], [46, 43]], 1.6); bunting(P, 2, 10, [C.teal, C.yellow, C.tomato, WHITE]);
      P.box(160, 88, 62, 30, WHITE); for (let i = 0; i < 4; i++) P.path(`M${160 + i * 15.500} 88q7.700 14 15.500 0`, C.yellow, 1.1); P.box(172, 72, 30, 16, '#F7D9C0', 1.3, 2); P.path('M172 76q5 6 10 0q5 6 10 0q5 6 10 0v-4h-30Z', C.rose, 1.1); P.line([[187, 72], [187, 64]], 2, C.teal); P.oval(187, 61, 2, 3, C.mango, 0.9); gift(P, 8, 128, 26, 20, C.teal, C.yellow); gift(P, 28, 136, 20, 14, C.tomato, WHITE); balloon(P, 164, 34, C.rose, 0.8); balloon(P, 184, 26, C.teal, 0.8);
    },
    remember(P, o) {
      P.fill(0, 0, PW, PH, P.down(0, PH, '#CFCBC0', '#A8A396')); P.glow(110, 58, 110, 'rgba(255,240,205,.75)'); P.box(-4, 118, 228, 44, WHITE); P.box(-4, 118, 228, 7, '#E7E1D2', 1.1);
      if (o.lost) { P.box(76, 18, 68, 80, '#4B4038', 1.6); P.box(81, 23, 58, 70, WHITE, 1.1); const c = document.createElement('canvas'), k = 5; c.width = 52 * k; c.height = 62 * k; const g = c.getContext('2d'); g.scale(k, k); LES.InkPortrait.draw(g, o.lost, 53, { mood: 'calm' }); P.g.save(); P.g.filter = 'saturate(.45)'; P.g.drawImage(c, 84, 26, 52, 62); P.g.restore(); P.path('M136 18l8 0v8Z', INK, 0); P.path('M124 18l20 20v-7l-13 -13Z', INK, 0); P.path('M80 98l-6 20M140 98l6 20', null, 2, '#4B4038'); }
      for (const [x, k] of [[26, 1.25], [54, 1], [166, 1], [194, 1.25]]) vase(P, x, 120, [WHITE, '#F6F0DC', '#EFE3C0'], k * 1.15);
      for (const x of [74, 146]) { P.box(x - 3.500, 104, 7, 15, '#FBF4E2', 1.2, 1); P.glow(x, 97, 20, 'rgba(255,205,110,.75)'); P.path(`M${x} 90q5 7 0 12q-5 -5 0 -12Z`, C.mango, 1); }
    },
    newhome(P) {
      sky(P); tree(P, 206, 106, 1.2); P.box(36, 48, 140, 60, '#FBE9C4'); P.poly([[24, 50], [52, 16], [160, 16], [188, 50]], C.terra); for (let x = 60; x < 162; x += 14) P.line([[x, 17], [x - 9, 49]], 0.9, mix(C.terra, INK, 0.3)); P.box(140, 8, 13, 22, '#C98F6E'); P.box(90, 58, 32, 50, C.teal, 1.5); P.box(95, 63, 22, 14, '#CFEAF2', 1.1); P.oval(117, 86, 1.900, 1.900, C.yellow, 1); P.path('M84 58q22 -16 44 0Z', WHITE, 1.3);
      for (const x of [46, 134]) { P.box(x, 62, 32, 26, C.sky); P.line([[x + 16, 62], [x + 16, 88]], 1.2); P.line([[x, 75], [x + 32, 75]], 1.2); P.box(x - 3, 88, 38, 6, WOOD, 1.1); flowers(P, x + 9, 88, [C.rose, C.yellow], 0.5); flowers(P, x + 24, 88, [WHITE, C.rose], 0.5); }
      lawn(P); P.path('M92 104h30l20 52h-70Z', '#EAD7AE', 1.2); for (const [x, y, w, h] of [[8, 146, 34, 25], [16, 121, 24, 19], [180, 148, 32, 23]]) { P.box(x, y - h, w, h, '#D9A462'); P.line([[x, y - h + 6], [x + w, y - h + 6]], 1); P.fill(x + w / 2 - 3, y - h + 0.7, 6, h - 1.4, '#EBC795'); }
    },
    party(P) {
      P.fill(0, 0, PW, FL, P.down(0, FL, '#3E4A78', '#7C5C94')); floor(P, '#8E6AA0', '#6A4E80'); for (let i = 0; i < 14; i++) { const a = Math.PI + i / 13 * Math.PI; P.g.fillStyle = i % 2 ? 'rgba(255,224,138,.16)' : 'rgba(255,224,138,.05)'; P.g.beginPath(); P.g.moveTo(110, 100); P.g.arc(110, 100, 170, a, a + Math.PI / 13); P.g.fill(); }
      for (const [x, y, k, c] of [[24, 42, 1.1, C.yellow], [44, 62, 0.9, C.rose], [16, 76, 0.8, C.teal], [196, 40, 1.1, C.yellow], [176, 60, 0.9, C.teal], [206, 76, 0.8, C.rose]]) balloon(P, x, y, c, k); for (const [x, y, s] of [[72, 20, 6], [110, 12, 8], [148, 20, 6]]) P.path(`M${x} ${y - s}l${s * 0.3} ${s * 0.7}l${s * 0.75} ${s * 0.1}l-${s * 0.55} ${s * 0.5}l${s * 0.15} ${s * 0.75}l-${s * 0.65} -${s * 0.36}l-${s * 0.65} ${s * 0.36}l${s * 0.15} -${s * 0.75}l-${s * 0.55} -${s * 0.5}l${s * 0.75} -${s * 0.1}Z`, C.yellow, 1.1);
      for (const [x, y, n] of [[14, 148, 4], [30, 150, 6], [188, 150, 6], [206, 148, 4]]) for (let i = 0; i < n; i++) { P.oval(x, y - i * 4, 9, 3.400, C.yellow, 1.1); P.oval(x, y - i * 4 - 0.6, 5.500, 1.800, null, 0.7, '#B8862E'); }
    },
    birthday(P, o) {
      wall(P, '#D9ECE6', '#BFDDD6'); floor(P, '#D9A462', '#B98048'); bunting(P, 0, 12, [C.tomato, C.yellow, C.teal, WHITE, C.rose]); const n = String(o.age || '');
      n.split('').forEach((d, i) => balloon(P, 110 + (i - (n.length - 1) / 2) * 25, 34, [C.yellow, C.mango, C.yellow][i], 0.9, d)); balloon(P, 26, 48, C.rose, 1); balloon(P, 46, 38, C.teal, 0.85); balloon(P, 194, 48, C.teal, 1); balloon(P, 174, 38, C.tomato, 0.85); gift(P, 6, 140, 28, 22, C.tomato, C.yellow); gift(P, 186, 142, 26, 20, C.navy, C.rose);
    },
  };
  // In front of the people: the birthday table with its cake, the lectern of a new councillor.
  const FRONT = {
    birthday(P, o) { P.box(38, 134, 144, 30, WHITE, 1.4, 3); for (let i = 0; i < 9; i++) P.path(`M${38 + i * 16} 134q8 13 16 0Z`, i % 2 ? C.tomato : C.yellow, 1.1); const x = o.n > 1 ? 110 : 152; P.oval(x, 134, 24, 4.500, '#D9E3E2', 1.1); P.box(x - 18, 119, 36, 15, '#F7D9C0', 1.3, 3); P.path(`M${x - 18} 122q4.500 6 9 0q4.500 6 9 0q4.500 6 9 0q4.500 6 9 0v-3h-36Z`, C.rose, 1.1); for (const d of [-10, 0, 10]) { P.line([[x + d, 119], [x + d, 110]], 2.200, C.teal); P.glow(x + d, 106, 9, 'rgba(255,205,110,.7)'); P.oval(x + d, 106.500, 1.700, 2.800, C.mango, 0.8); } },
    townhall(P) { P.path('M140 156l3 -34h34l3 34Z', WOOD, 1.4); P.box(138, 117, 44, 6, '#A9714B', 1.300, 1); P.line([[160, 117], [156, 108]], 1.500); P.oval(155.500, 106.500, 2.500, 3, INK, 0); P.oval(160, 138, 7, 7, C.yellow, 1.1); },
  };
  // A newborn in a blanket, held in front of the chest.
  const bundle = (P, x, y, skin, c) => { P.g.save(); P.g.translate(x, y); P.g.scale(1.15, 1.15); P.g.translate(-x, -y); P.path(`M${x - 17} ${y + 1}q3 -10 15 -9q16 -1 19 8q-4 10 -18 10q-14 0 -16 -9Z`, c, 1.4); P.oval(x - 9, y - 1, 7, 6.500, skin, 1.200); P.path(`M${x - 11.500} ${y - 0.500}q1.200 1.500 2.400 0M${x - 7.500} ${y - 0.500}q1.200 1.500 2.400 0`, null, 0.900); P.path(`M${x} ${y - 7}q7 7 2 16`, null, 0.900); P.g.restore(); };

  // ---- Frames ----
  const FRAMES = { wood: ['#C98F55', '#A8713F', '#E9C08A'], white: ['#FBF6E8', '#DDD3BC', '#FFFFFF'], gold: ['#EDC25A', '#C2933A', '#FBE7A6'], black: ['#4B4642', '#2F2B29', '#6C6660'] };
  function frame(P, style) {
    const [a, b, c] = FRAMES[style] || FRAMES.wood, g = P.g, W = AA.W, H = AA.H, F = 10;
    P.poly([[0.7, 0.7], [W - 0.7, 0.7], [W - F, F], [F, F]], c, 0); P.poly([[0.7, 0.7], [F, F], [F, H - F], [0.7, H - 0.7]], a, 0); P.poly([[W - 0.7, 0.7], [W - 0.7, H - 0.7], [W - F, H - F], [W - F, F]], a, 0); P.poly([[0.7, H - 0.7], [F, H - F], [W - F, H - F], [W - 0.7, H - 0.7]], b, 0);
    for (const [x, y, u, v] of [[0, 0, F, F], [W, 0, W - F, F], [0, H, F, H - F], [W, H, W - F, H - F]]) P.line([[x, y], [u, v]], 0.9, 'rgba(59,42,29,.55)'); P.box(0.8, 0.8, W - 1.6, H - 1.6, null, 1.6); g.strokeStyle = 'rgba(59,42,29,.35)'; g.lineWidth = 0.8; g.strokeRect(5, 5, W - 10, H - 10); P.box(F, F, W - 2 * F, H - 2 * F, null, 1.2);
    if (style === 'gold') for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H]]) { const s = x ? -1 : 1, t = y ? -1 : 1; P.path(`M${x + 1.5 * s} ${y + 1.5 * t}h${22 * s}q${-3 * s} ${8 * t} ${-10 * s} ${7 * t}q${1 * s} ${4 * t} ${-5 * s} ${5 * t}q0 ${7 * t} ${-7 * s} ${10 * t}Z`, c, 1.2); P.oval(x + 7.500 * s, y + 7.500 * t, 2.200, 2.200, C.tomato, 0.9); }
  }

  // ---- Who stands there, and what they wear ----
  const ageOn = (p, day) => Math.max(0, (day - p.birthDay) / 365);
  function wear(kind, p, age, style) {
    const man = p.sex === 'M';
    if (kind === 'school' || (kind === 'schoolDone' && age < 20)) return age >= 3 ? 'school' : undefined;
    if (kind === 'graduated' || kind === 'schoolDone') return 'gown'; if (kind === 'firstJob' || kind === 'newJob' || kind === 'promoted') return 'office'; if (kind === 'elected') return 'business'; if (kind === 'business') return 'apron';
    if (kind === 'married') return p.eth === 'malay' ? (man ? 'bajuMelayu' : 'kurung') : p.eth === 'indian' ? (man ? 'kurta' : 'saree') : style === 'cn' ? 'cny' : 'wedding';
    return undefined;
  }
  const POSES = { graduated: 'cheer', schoolDone: 'cheer', school: 'wave', firstJob: 'office', newJob: 'office', promoted: 'cheer', elected: 'wave', business: 'wave', jackpot: 'cheer', birthday: 'cheer', home: 'carry', together: 'talk1', retired: 'wave' };
  AA.wedding = (w, a, b) => { const c = LES.Countries.of(w.cfg), e = [a && a.eth, b && b.eth]; return e.some(x => x === 'malay' || x === 'indian') ? 'pelamin' : e.some(x => x === 'chinese' || x === 'han') || c === 'cn' ? 'cn' : 'arch'; };
  // The options of a figure: the person as they were that day.
  AA.figure = function (w, p, day, outfit, mood, pose, flip) {
    const age = ageOn(p, day), q = Object.create(p, { adult: { value: age >= 18 }, pregnancy: { value: null } }), PE = LES.IsoPeople, o = PE.base(w, q, age, outfit);
    if (o.age === 'baby') return o; return PE.pose(o, mood, pose || 'stand', 'front', !!flip, null);
  };

  const done = new WeakMap(); // photo entry -> the finished picture (a moment card draws it every frame)
  function picture(w, ph, scale) {
    const kinds = LES.Album.KINDS[ph.kind], key = `${ph.kind}|${scale}|${ph.day}`, hit = ph.e && done.get(ph.e); if (hit && hit.key === key && hit.w === w) return hit.c;
    const c = document.createElement('canvas'), g = c.getContext('2d'), P = pen(g), who = LES.Album.cast(w, ph).slice(0, 2); c.width = Math.round(AA.W * scale); c.height = Math.round(AA.H * scale); g.scale(scale, scale); g.lineJoin = 'round'; g.lineCap = 'round';
    const style = ph.kind === 'married' ? AA.wedding(w, who[0] && who[0].p, who[1] && who[1].p) : '', prm = (ph.e && ph.e.params) || {}, lost = ph.kind === 'lost' && prm.other ? w.people.find(q => q && LES.P.name(q) === prm.other) : null;
    const o = { style, age: prm.age, n: who.length, lost: lost ? Object.assign({}, AA.figure(w, lost, Math.min(ph.day, lost.deathDay || ph.day)), { man: lost.sex === 'M' }) : null };
    g.save(); g.beginPath(); g.rect(10, 10, AA.W - 20, AA.H - 20); g.clip(); g.translate(14, 14); g.fillStyle = WHITE; g.fillRect(-4, -4, AA.W, AA.H); g.beginPath(); g.rect(0, 0, PW, PH); g.clip();
    (SC[kinds[0]] || SC.park)(P, o);
    const feet = kinds[0] === 'remember' ? 0 : 150, mood = ph.kind === 'born' ? 3 : 2, gap = 66;
    if (feet) who.forEach((m, i) => {
      const age = ageOn(m.p, ph.day), kid = age < 13, x = PW / 2 + (i - (who.length - 1) / 2) * gap, f = AA.figure(w, m.p, ph.day, wear(ph.kind, m.p, age, style), mood, m.holds || m.baby ? 'bump' : POSES[ph.kind] || 'stand', who.length > 1 && i === 1), U = (age < 3 ? 56 : 60) * scale, s = sprite('person', f, U);
      g.fillStyle = 'rgba(74,47,107,.24)'; g.beginPath(); g.ellipse(x + 3, feet, age < 3 ? 17 : 25, 5.5, 0, 0, TAU); g.fill();
      g.drawImage(s.img, x - s.ax / scale, feet - s.ay / scale, s.img.width / scale, s.img.height / scale);
      if (m.holds || m.baby) bundle(P, x + (who.length > 1 && i === 1 ? 4 : -1), feet - 31, m.holds && m.holds.look && m.holds.look.skin || f.skin, m.holds && m.holds.sex === 'M' ? C.sky : m.holds ? '#F9C3CB' : '#FBE3A6');
    });
    if (FRONT[kinds[0]]) FRONT[kinds[0]](P, o);
    g.restore(); g.save(); g.beginPath(); g.rect(14, 14, PW, PH); g.lineWidth = 1; g.strokeStyle = 'rgba(59,42,29,.6)'; g.stroke(); g.restore(); frame(P, kinds[1]);
    if (ph.e) done.set(ph.e, { key, w, c }); return c;
  }

  // The effect on a moment card, t = seconds since it opened.
  const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const FX = {
    hearts(P, t) { for (let i = 0; i < 9; i++) { const f = (t * 0.35 + rnd(i)) % 1, x = 26 + rnd(i * 3 + 1) * 196 + Math.sin((t + i) * 2) * 5, y = 150 - f * 128, k = 0.55 + rnd(i * 7) * 0.5; P.g.globalAlpha = Math.min(1, 3 - f * 3); P.path(`M${x} ${y + 7 * k}q-${11 * k} -${8 * k} -${6 * k} -${13 * k}q${4 * k} -${3 * k} ${6 * k} ${2 * k}q${2 * k} -${5 * k} ${6 * k} -${2 * k}q${5 * k} ${5 * k} -${6 * k} ${13 * k}Z`, i % 3 ? C.rose : C.tomato, 1.1); } P.g.globalAlpha = 1; },
    confetti(P, t) { const g = P.g; for (let i = 0; i < 34; i++) { const f = (t * (0.28 + rnd(i) * 0.22) + rnd(i * 5)) % 1, x = 14 + rnd(i * 3 + 2) * 220 + Math.sin(t * 3 + i) * 4, y = 12 + f * 156; g.save(); g.translate(x, y); g.rotate(t * 3 + i); g.fillStyle = [C.tomato, C.yellow, C.teal, C.rose, WHITE][i % 5]; g.fillRect(-2.6, -1.5, 5.2, 3); g.restore(); } },
    sparkle(P, t) { for (let i = 0; i < 10; i++) { const f = (t * 0.9 + rnd(i)) % 1, k = Math.sin(f * Math.PI) * (4 + rnd(i * 9) * 4), n = Math.floor(t * 0.9 + rnd(i)), x = 24 + rnd(i * 3 + n) * 200, y = 22 + rnd(i * 5 + n * 3) * 88; if (k > 0.6) P.path(`M${x} ${y - k}q${k * 0.15} ${k * 0.85} ${k} ${k}q-${k * 0.85} ${k * 0.15} -${k} ${k}q-${k * 0.15} -${k * 0.85} -${k} -${k}q${k * 0.85} -${k * 0.15} ${k} -${k}Z`, '#FFF3C8', 0.9); } },
    candle(P, t) { for (const x of [88, 160]) P.glow(x, 110, 24 + Math.sin(t * 5 + x) * 4, 'rgba(255,205,110,.5)'); },
  };
  // One photo in canvas c (as large as its canvas allows). fx = { kind, t } draws the effect of a moment card too.
  AA.draw = function (c, w, ph, fx) {
    const g = c.getContext('2d'), k = Math.min(c.width / AA.W, c.height / AA.H), x = (c.width - AA.W * k) / 2, y = (c.height - AA.H * k) / 2, img = picture(w, ph, k);
    g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.clearRect(0, 0, c.width, c.height); g.drawImage(img, x, y);
    if (fx && FX[fx.kind]) { g.save(); g.setTransform(k, 0, 0, k, x, y); g.beginPath(); g.rect(14, 14, PW, PH); g.clip(); FX[fx.kind](pen(g), fx.t || 0); g.restore(); }
  };
})(globalThis.LES = globalThis.LES || {});
