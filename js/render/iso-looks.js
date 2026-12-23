// More looks for people (owner, Dec 2026): extra hairstyles, hats, glasses, earrings, things round the neck and marks on the
// face. One drawing for the portrait (js/render/ink-portrait.js) and the small figure (js/render/iso-kit.js), so both match.
// Every function gets a pen `a` that works in the head's own numbers (the head is 1 round (0, 0), y up, looking to the left):
//   a.F(points, colour, options)  a.Ln(points, width, colour)  a.O(x, y, rx, ry) = an oval's points  a.dot(x, y, rx, ry, colour)
//   a.hair, a.skin, a.head = three tones each; a.back = seen from behind; a.fine = the big portrait (more detail).
(function (LES) {
  'use strict';
  const K = globalThis.IsoKit; if (!K) return;
  const { C, INK, mix, tones, cloud } = K, GOLD = '#E9B93C', WHITE = '#FFFBF0', DARK = '#3E3648';
  const LK = LES.IsoLooks = {};
  // The numbers a person's look can hold (saved with a person made in the cast creator). 0-9, 0-5, 0-3 and 0-4 are the old ones.
  LK.STYLE = { 10: 'bob', 11: 'pixie', 12: 'undercut', 13: 'afro', 14: 'bunches', 15: 'messy', 16: 'bald', 17: 'quiff', 18: 'halfup', 19: 'locs', 20: 'mohawk' };
  LK.HAT = { 6: 'straw', 7: 'beret', 8: 'band', 9: 'flower', 10: 'bucket' };
  LK.MAX = { face: 5, ear: 3, neck: 5, mark: 4 };
  LK.LIGHT = new Set(['band', 'flower']); // worn in the hair: the hairstyle stays as it is
  // The front hair of the new styles.
  LK.front = {
    pixie: [[0.8, -0.22, 1], [1.08, 0.0], [1.12, 0.6], [0.7, 1.12], [0.05, 1.27], [-0.66, 1.14], [-1.08, 0.66], [-1.06, 0.02, 1], [-0.92, -0.12, 1], [-0.86, 0.34], [-0.3, 0.42, 1], [0.35, 0.72, 1], [0.62, 0.42], [0.72, 0.12]],
    undercut: [[0.72, 0.52, 1], [1.02, 0.72], [0.86, 1.22], [0.2, 1.44], [-0.6, 1.36], [-1.12, 0.98], [-1.14, 0.62, 1], [-0.6, 0.66], [0.05, 0.58], [0.5, 0.62]],
    afro: cloud(0.02, 0.98, 1.2, 0.56, 12, 5),
    quiff: [[0.84, -0.1, 1], [1.05, 0.12], [1.06, 0.62], [0.8, 1.1], [0.32, 1.32], [-0.28, 1.58], [-0.92, 1.6], [-1.26, 1.28], [-1.16, 1.0], [-0.98, 0.84], [-1.02, 0.5], [-1.0, 0.14, 1], [-0.84, 0.52], [-0.5, 0.7], [0, 0.62], [0.5, 0.52], [0.74, 0.28]],
    halfup: [[0.82, -0.34, 1], [1.12, -0.1], [1.08, 0.7], [0.62, 1.12], [0, 1.2], [-0.68, 1.08], [-1.08, 0.6], [-1.1, -0.3, 1], [-0.92, 0.08], [-0.72, 0.5], [-0.25, 0.76, 1], [0.3, 0.56], [0.7, 0.18]],
    locs: [[0.88, -0.3, 1], [1.16, 0.0], [1.1, 0.72], [0.62, 1.18], [0, 1.28], [-0.7, 1.14], [-1.1, 0.68], [-1.14, -0.12], [-0.98, -0.3, 1], [-0.86, 0.22], [-0.5, 0.52], [0, 0.58], [0.5, 0.48], [0.74, 0.2]],
    mohawk: [[0.52, 0.76], [0.92, 0.98, 1], [0.66, 1.18], [0.66, 1.54, 1], [0.3, 1.34], [0.1, 1.74, 1], [-0.12, 1.42], [-0.44, 1.72, 1], [-0.52, 1.32], [-0.94, 1.42, 1], [-0.8, 0.98], [-0.6, 0.7], [-0.1, 0.8]],
  };
  const strand = (a, x, y0, y1, w, c) => { a.F([[x - w, y0, 1], [x - w * 1.05, (y0 + y1) / 2], [x - w * 0.7, y1 + w * 0.5], [x, y1], [x + w * 0.7, y1 + w * 0.5], [x + w * 1.05, (y0 + y1) / 2], [x + w, y0, 1]], c, { off: [-1, -0.6] }); if (a.fine) for (let y = y0 - 0.35; y > y1 + 0.2; y -= 0.26) a.Ln([[x - w * 0.8, y], [x + w * 0.8, y - 0.08]], 0.9, c[2]); };
  // Hair behind the head and shoulders (drawn first, front view).
  LK.behind = function (H, a) {
    if (H === 'afro') a.F(cloud(0.02, 0.32, 1.4, 1.24, 15, 5), a.hair);
    if (H === 'halfup') { a.F([[-1.05, 0.4], [-1.16, -0.6], [-1.08, -1.2], [-0.92, -1.72], [0, -1.8], [0.98, -1.72], [1.16, -1.2], [1.2, -0.5], [1.05, 0.4]], a.hair); a.F(a.O(0.3, 1.34, 0.38, 0.32), a.hair); }
    if (H === 'locs') for (const [x, y] of [[-1.02, -1.2], [1.06, -1.24], [-0.78, -1.52], [0.84, -1.56], [-0.5, -1.7], [0.56, -1.72]]) strand(a, x, 0.4, y, 0.17, a.hair);
  };
  // What lies over the front hair (after it is drawn).
  LK.over = function (H, a) {
    if (H === 'undercut' || H === 'mohawk') { const c = mix(a.hair[1], a.skin[1], 0.68); a.wash([[0.78, -0.02], [0.96, 0.14], [0.97, 0.5], [0.8, 0.74], [0.6, 0.7], [0.68, 0.3]], c); if (H === 'mohawk') a.wash([[-0.98, 0.3], [-0.72, 0.46], [-0.62, 0.72], [-0.74, 0.78], [-0.92, 0.6]], c); }
    if (H === 'locs') for (const [x, y] of [[-1.06, -0.62], [1.02, -0.66]]) strand(a, x, 0.5, y, 0.15, a.hair);
    if (H === 'locs') for (const p of [[[-0.6, 0.6], [-0.4, 1.1]], [[-0.15, 0.62], [-0.08, 1.2]], [[0.32, 0.6], [0.3, 1.16]], [[0.74, 0.4], [0.68, 1.0]]]) a.Ln(p, 1.2, a.hair[2]);
    if (H === 'halfup') a.Ln([[0.02, 1.2], [0.28, 1.1], [0.56, 1.16]], 1.3, a.hair[2]);
    if (H === 'quiff') for (const p of [[[-1.0, 1.36], [-0.5, 1.2], [-0.2, 0.8]], [[-0.7, 1.52], [-0.1, 1.24], [0.2, 0.76]]]) a.Ln(p, 1.2, a.hair[2]);
    if (H === 'afro' && !a.fine) for (const p of [[-0.6, 0.86], [0, 1.1], [0.55, 0.84]]) a.Ln([[p[0] - 0.13, p[1]], [p[0], p[1] - 0.12], [p[0] + 0.13, p[1]]], 1.1, a.hair[2]);
  };
  // The back of the head (the small figure walking away). True when it drew the hair.
  LK.behindHead = function (H, a) {
    const cap = (n, c) => a.F([[0, 1.2], [-0.78, 0.95], [-1.1, 0.3], [-1.02, n + 0.32], [-0.62, n], [0, n - 0.08], [0.62, n], [1.02, n + 0.32], [1.1, 0.3], [0.78, 0.95]], c || a.hair), shine = () => a.Ln([[-0.62, 0.72], [-0.3, 0.94], [0.05, 0.96]], 2.6, a.hair[0]);
    if (H === 'bald') { a.Ln([[-0.5, 0.74], [-0.2, 0.86]], 2.2, WHITE); return true; }
    if (H === 'afro') { a.F(cloud(0, 0.34, 1.4, 1.22, 15, 5), a.hair); for (const p of [[-0.6, 0.5], [0.1, 0.8], [0.6, 0.2], [-0.2, 0]]) a.Ln([[p[0] - 0.14, p[1]], [p[0], p[1] - 0.12], [p[0] + 0.14, p[1]]], 1.2, a.hair[2]); return true; }
    if (H === 'halfup' || H === 'locs') { a.F([[0, 1.2], [-0.78, 0.95], [-1.1, 0.3], [-1.16, -0.6], [-1.08, -1.1], [-0.86, -1.6], [0, -1.72], [0.86, -1.6], [1.08, -1.1], [1.16, -0.6], [1.1, 0.3], [0.78, 0.95]], a.hair); if (H === 'locs') for (const x of [-0.72, -0.36, 0, 0.36, 0.72]) a.Ln([[x * 0.8, 0.9], [x * 1.1, -0.4], [x * 1.1, -1.55]], 1.4, a.hair[2]); else { a.Ln([[-0.95, 0.1], [0, -0.1], [0.95, 0.1]], 1.3, a.hair[2]); a.F(a.O(0, 0.96, 0.4, 0.34), a.hair); } shine(); return true; }
    if (H === 'mohawk') { cap(-0.3, tones(mix(a.hair[1], a.skin[1], 0.5))); a.F([[-0.3, 1.0], [-0.2, 1.72, 1], [0, 1.5], [0.2, 1.7, 1], [0.3, 1.0], [0.22, -0.3], [0, -0.5, 1], [-0.22, -0.3]], a.hair); return true; }
    if (H === 'pixie' || H === 'quiff' || H === 'undercut') { cap(H === 'undercut' ? -0.2 : -0.46, H === 'undercut' ? tones(mix(a.hair[1], a.skin[1], 0.4)) : a.hair); if (H !== 'pixie') a.F([[-1.02, 0.42], [-0.96, 1.0], [-0.3, 1.5], [0.4, 1.44], [0.98, 0.98], [1.04, 0.42], [0, 0.2]], a.hair); shine(); return true; }
    return false;
  };
  // Hats 6 to 10.
  LK.hats = {
    straw(a) { const c = tones('#E8C66A'); a.F([[-1.72, 0.44], [-0.9, 0.74], [0, 0.8], [1.0, 0.74], [1.72, 0.46], [1.0, 0.24], [0, 0.2], [-1.0, 0.24]], c, { off: [-1, -2] }); a.F([[-0.92, 0.5, 1], [-0.8, 1.16], [-0.2, 1.38], [0.5, 1.34], [0.88, 1.1], [0.96, 0.52, 1], [0, 0.4]], c, { off: [-3, -1.5] }); a.F([[-0.94, 0.5, 1], [-0.9, 0.74, 1], [0, 0.66], [0.94, 0.76, 1], [0.97, 0.52, 1], [0, 0.4]], a.head, { w: 1.2, off: [-1, -1] }); for (const p of [[[-1.4, 0.44], [-1.1, 0.6]], [[1.1, 0.6], [1.42, 0.46]], [[-0.4, 1.0], [-0.1, 1.24]], [[0.3, 0.96], [0.46, 1.18]]]) a.Ln(p, 1, c[2]); },
    beret(a) { a.F([[-1.0, 0.5], [-1.36, 0.86], [-1.0, 1.24], [-0.1, 1.44], [0.8, 1.32], [1.26, 0.92], [1.08, 0.5], [0.4, 0.62], [-0.4, 0.62]], a.head, { off: [-3, -2.4] }); a.Ln([[-1.0, 0.52], [-0.4, 0.66], [0.4, 0.66], [1.06, 0.52]], 1.4, a.head[2]); a.Ln([[-0.1, 1.42], [-0.04, 1.6]], 2.6, INK); a.Ln([[-0.8, 1.06], [-0.2, 1.26]], 2.2, a.head[0]); },
    band(a) { a.F(a.back ? [[-1.1, 0.42], [-1.06, 0.72], [0, 0.84], [1.06, 0.72], [1.1, 0.42], [0, 0.52]] : [[-1.08, 0.4], [-1.02, 0.7], [-0.4, 0.88], [0.4, 0.88], [1.04, 0.68], [1.1, 0.38], [0.4, 0.58], [-0.4, 0.58]], a.head, { w: 1.4, off: [-1.4, -1.2] }); },
    flower(a) { const x = a.back ? -0.9 : 0.86, y = 0.5; for (let i = 0; i < 5; i++) { const t = i / 5 * 6.283 + 0.3; a.F(a.O(x + Math.cos(t) * 0.24, y + Math.sin(t) * 0.24, 0.2, 0.2), a.head, { w: 1.2, off: [-0.8, -0.8] }); } a.F(a.O(x, y, 0.13, 0.13), C.yellow, { w: 1.1, off: [-0.4, -0.4] }); },
    bucket(a) { a.F([[-0.96, 0.56, 1], [-0.82, 1.2], [-0.3, 1.36], [0.46, 1.34], [0.88, 1.16], [1.02, 0.56, 1], [0, 0.44]], a.head, { off: [-3, -1.6] }); a.F([[-0.98, 0.68], [0, 0.6], [1.02, 0.68], [1.36, 0.22], [0.5, 0.26], [-0.5, 0.28], [-1.36, 0.16]], a.head, { off: [-1.6, -2] }); a.Ln([[-1.18, 0.34], [-0.4, 0.42], [0.4, 0.4], [1.18, 0.38]], 1, a.head[2]); },
  };
  // Earrings: 1 studs, 2 hoops, 3 drops.
  LK.ear = function (n, a) {
    if (n === 1) a.F(a.O(1.0, -0.38, 0.075, 0.075), GOLD, { w: 1, off: [-0.4, -0.4] });
    if (n === 2) { const ring = Array.from({ length: 13 }, (_, i) => [1.0 + Math.sin(i / 12 * 6.283) * 0.17, -0.55 + Math.cos(i / 12 * 6.283) * 0.19]); a.Ln(ring, 3.2, INK); a.Ln(ring, 1.6, GOLD); }
    if (n === 3) { a.dot(1.0, -0.38, 0.05, 0.05, GOLD); a.F([[1.0, -0.42, 1], [0.9, -0.66], [1.0, -0.76], [1.1, -0.66]], C.teal, { w: 1.1, off: [-0.5, -0.5] }); }
  };
  // Round the neck (`y` = the neckline, `c` = the scarf's colour): 1 chain, 2 pearls, 3 scarf, 4 bow tie, 5 headphones.
  LK.neck = function (n, a, y, c) {
    const arc = d => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [-0.5 + t * 1.02, y + 0.1 - Math.sin(t * Math.PI) * d]; });
    if (n === 1) { a.Ln(arc(0.5), 2.8, INK); a.Ln(arc(0.5), 1.5, GOLD); a.F(a.O(0.01, y - 0.48, 0.1, 0.12), GOLD, { w: 1.1, off: [-0.5, -0.5] }); }
    if (n === 2) for (const p of arc(0.36)) a.F(a.O(p[0], p[1], 0.085, 0.085), WHITE, { w: 1, off: [-0.5, -0.5] });
    if (n === 3) { const t = tones(c); a.F([[0.3, y + 0.02, 1], [0.62, y - 0.1], [0.7, y - 0.74, 1], [0.36, y - 0.8, 1]], t, { off: [-1.4, -1] }); a.F([[-0.66, y + 0.26], [-0.7, y - 0.06], [-0.1, y - 0.3], [0.62, y - 0.08], [0.68, y + 0.26], [0, y + 0.06]], t, { off: [-2, -1.6] }); for (const p of [[[-0.5, y + 0.06], [0, y - 0.12], [0.5, y + 0.06]], [[0.44, y - 0.66], [0.42, y - 0.78]], [[0.58, y - 0.64], [0.58, y - 0.76]]]) a.Ln(p, 1.1, t[2]); }
    if (n === 4) { for (const s of [-1, 1]) a.F([[-0.02, y - 0.06, 1], [-0.02 + s * 0.38, y + 0.1, 1], [-0.02 + s * 0.38, y - 0.26, 1], [-0.02, y - 0.12, 1]], tones(c), { w: 1.3, off: [-1, -1] }); a.F(a.O(-0.02, y - 0.09, 0.09, 0.1), tones(c), { w: 1.2, off: [-0.5, -0.5] }); }
    if (n === 5) { const p = [[-0.62, y - 0.02], [-0.5, y + 0.2], [0, y + 0.02], [0.52, y + 0.2], [0.64, y - 0.02]]; a.Ln(p, 6.4, INK); a.Ln(p, 3.6, DARK); for (const s of [-1, 1]) { a.F(a.O(s * 0.6, y - 0.2, 0.2, 0.25), tones(c), { off: [-1, -1] }); a.F(a.O(s * 0.6, y - 0.2, 0.1, 0.13), DARK, { w: 1, off: [0, 0] }); } }
  };
  // Marks on the face: 2 beauty spot, 3 plaster, 4 rosy cheeks (1 = freckles, drawn with the face).
  LK.mark = function (n, a) {
    if (n === 2) a.dot(0.2, -0.56, a.fine ? 0.04 : 0.055, a.fine ? 0.04 : 0.055, mix(a.skin[2], INK, 0.7));
    if (n === 3) { a.F([[0.24, -0.34, 1], [0.34, -0.22, 1], [0.7, -0.4, 1], [0.6, -0.54, 1]], '#F3D9B4', { w: 1.2, smooth: false, off: [-0.8, -0.6] }); a.dot(0.44, -0.36, 0.03, 0.03, '#C99B6A'); a.dot(0.52, -0.4, 0.03, 0.03, '#C99B6A'); }
    if (n === 4) for (const x of [-0.78, 0.38]) a.dot(x, -0.4, 0.23, 0.15, mix(a.skin[1], '#F0504E', 0.5));
  };
  // What a look adds to the figure's options (js/render/iso-people.js, after the options every resident has).
  const FACES = ['oval', 'round', 'square', 'heart', 'long'];
  LK.apply = function (o, L, kid) {
    if (L.face) o.face = FACES[L.face - 1]; if (LK.STYLE[L.style]) o.hairKind = LK.STYLE[L.style];
    if (LK.HAT[L.hat] && L.style !== 3) { o.hat = LK.HAT[L.hat]; o.head = L.hatColour || C.tomato; }
    if (L.ear && L.style !== 3) o.ear = L.ear; if (L.neck && L.style !== 3) { o.neck = L.neck; o.neckC = L.neck === 3 ? L.scarf || C.tomato : L.hatColour || C.tomato; }
    if (L.mark) { if (L.mark === 1) o.freckles = true; else o.mark = L.mark; } if (L.beard === 5 && !kid) o.beard = 'long';
  };
  // The old flat pixel pictures have no drawing for the new choices: the nearest old one.
  const OLD = { style: { 10: 1, 11: 0, 12: 9, 13: 4, 14: 7, 15: 0, 16: 5, 17: 9, 18: 2, 19: 7, 20: 5 }, hat: { 6: 3, 7: 5, 8: 0, 9: 0, 10: 3 }, glasses: { 4: 1, 5: 1, 6: 2 }, beard: { 5: 3 } }, plain = new WeakMap();
  LK.plain = function (L) {
    if (!L || !(L.style > 9 || L.hat > 5 || L.glasses > 3 || L.beard > 4)) return L;
    let x = plain.get(L); if (!x) { x = Object.assign({}, L); for (const k in OLD) if (OLD[k][x[k]] !== undefined) x[k] = OLD[k][x[k]]; plain.set(L, x); } return x;
  };
})(globalThis.LES = globalThis.LES || {});
