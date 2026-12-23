// The name sign above a building in the 2.5D view: a round picture and the name, only while the mouse is on the building
// (owner, Dec 23 2026). Drawn in screen pixels, so it is readable at every zoom. Names: js/i18n/place-names.js.
//   LES.IsoSigns.draw(renderer, g, night)   LES.IsoSigns.at(sx, sy)  -> building id under a screen point, or -1
// View -> Building signs switches them off (kept in this browser).
(function (LES) {
  'use strict';
  const T = 16, INK = '#3B2A1D', S = LES.IsoSigns = { hits: [] }, IVORY = '#FFFBF0';
  const CIVIC = '#33466B', LAW = '#5B616B', CARE = '#D8432F', LEARN = '#2E7D4F', PRAY = '#0F7F75', MONEY = '#B8741A', FUN = '#B4407C', MOVE = '#2F78BE', FOOD = '#C9582A', GREEN = '#4C9A3A';
  const HEART = 'M12 20C3.5 14 3 9 5.5 7c2.2-1.8 5.3-1 6.5 1.800C13.2 6 16.3 5.2 18.5 7 21 9 20.5 14 12 20Z', CAP = 'M2 10l10-5 10 5-10 5zM6 12.500V17c3 2.6 9 2.6 12 0v-4.5', BOOK = 'M12 7C9 5 6 5 3 6v12c3-1 6-1 9 1 3-2 6-2 9-1V6c-3-1-6-1-9 1zM12 7v12', BALL = 'M12 3.500a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 8l4 3-1.5 4.500h-5L8 11z';
  const HOUSE = 'M3.500 11.500 12 4l8.500 7.500M5.500 10v10h13V10M10 20v-5.500h4V20', BLOCK = 'M5.500 20.500V4h13v16.500zM9 8h.1M15 8h.1M9 12h.1M15 12h.1M10.500 20.500v-4.500h3v4.500', TREE = 'M12 21v-6M12 15c-5.500 0-6.500-4.500-4-6.500C8 4 16 4 16 8.500c2.500 2 1.500 6.500-4 6.500z', HOME = '#A8573A', WAVE = 'M2.500 9c3-3 5 0 7.500 0s4.500-3 7-1.500 3 1.500 4.500.500M2.500 15.500c3-3 5 0 7.500 0s4.500-3 7-1.500 3 1.500 4.500.500', TOOL = 'M14.500 6.500a4.500 4.500 0 0 1 6-2.800l-3 3 .8 2 2 .8 3-3a4.500 4.500 0 0 1-6.300 5L8 20.500 4 16.500l9-9z';
  // kind: [picture on a 24 x 24 grid, colour, group, filled]
  const SIGN = S.SIGN = {
    townhall: ['M3.5 20h17M6 20v-9M10 20v-9M14 20v-9M18 20v-9M3 11l9-7 9 7z', CIVIC, 0], court: ['M12 4v16M7.5 20h9M5 7h14M5 7l-3 6.500h6zM19 7l-3 6.500h6z', LAW, 1], police: ['M12 3l8 3v6c0 5-4 7.8-8 9-4-1.2-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5', CIVIC, 0], jail: ['M4 4h16v16H4zM9.3 4v16M14.7 4v16', LAW, 2], prison: ['M4 4h16v16H4zM9.3 4v16M14.7 4v16', LAW, 0], rehab: [HEART, LEARN, 2],
    bank: ['M12 3.500a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM14.5 9.300c-1.8-1.5-5-1-5 .9 0 2.3 5.2 1.2 5.2 3.6 0 2-3.4 2.4-5.4.7M12 7v10', MONEY, 0], bursa: ['M4 18l5-6 4 3 7-9M15 6h5v5', MONEY, 0], hq: ['M12 3l2.7 5.8 6.3.7-4.7 4.2 1.3 6.3-5.6-3.200L6.4 20l1.3-6.300L3 9.500l6.3-.7z', MONEY, 1], mall: ['M5 8h14l1 12H4zM9 11V7a3 3 0 0 1 6 0v4', FUN, 0],
    school: [BOOK, LEARN, 0], privschool: [BOOK, LEARN, 1], university: [CAP, LEARN, 0], kolej: [CAP, LEARN, 2], library: ['M4 4h4.500v16H4zM8.5 4H13v16H8.500zM14.5 5.200l4-1L21 19l-4 1z', LEARN, 1], researchcentre: ['M9.5 3h5M10.5 3v6L5 19.500h14L13.5 9V3M7.5 15h9', LEARN, 1], hall: ['M8 11.500a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.400zM2 20c0-4.8 2.8-6.5 6-6.500s6 1.7 6 6.500M15.5 5.300a3.1 3.1 0 1 1 1 6.100M17 13.700c3 .2 5 2 5 6.3', CIVIC, 1],
    hospital: ['M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', CARE, 0, 1], privhosp: ['M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', CARE, 0, 1], welfare: ['M4 11l8-7 8 7v9H4zM12 17.500c-3-2-3-4.5-1.5-4.8.8-.1 1.3.3 1.5 1 .2-.7.7-1.1 1.5-1C15 13 15 15.5 12 17.500z', CARE, 2],
    masjid: ['M15 4a8.3 8.3 0 1 0 5.5 12.500A7.6 7.6 0 0 1 15 4z', PRAY, 0, 1], tokong: ['M3 9c4.5-.6 7-2.6 9-6 2 3.4 4.5 5.4 9 6M5.5 9.500V20h13V9.500M10 20v-6h4v6', PRAY, 1], kuil: ['M12 20c-4-2-5-7 0-14 5 7 4 12 0 14zM11 20c-5.5 0-8-4-8-9 3 0 5 1.4 6.3 4M13 20c5.5 0 8-4 8-9-3 0-5 1.4-6.3 4', PRAY, 1], gereja: ['M12 3v18M6.5 9h11', PRAY, 1],
    station: ['M6 3.500h12v13H6zM6 10h12M8.5 21l2-4.500M15.5 21l-2-4.5', MOVE, 0], depot: ['M4 5h16v12H4zM4 11h16M8 17v3M16 17v3', MOVE, 2],
    cinema: ['M3 6h18v12.500H3zM8 6v12.500M16 6v12.500M3 12h5M16 12h5', FUN, 1], karaoke: ['M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4', FUN, 3], bowling: ['M12 3.500a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM10 8.500h.1M14 8.500h.1M12 12h.1', FUN, 3], finedine: ['M6.5 3v6a2.5 2.5 0 0 0 5 0V3M9 11.500V21M17.5 3c-3.5 2.5-3.5 8 0 10v8', FOOD, 3], lounge: ['M5 4h14l-7 8.500zM12 12.500V20M8 20h8', FUN, 3], spa: ['M5 19C4 9 11 4 20 4c0 9-5 16-15 15zM5 19l8-8', LEARN, 3],
    mamak: ['M3 11h18c0 5-4 9-9 9s-9-4-9-9zM9 8c-1.2-2 1.2-2 0-4M14 8c-1.2-2 1.2-2 0-4', FOOD, 3], hawker: ['M3 11h18c0 5-4 9-9 9s-9-4-9-9zM9 8c-1.2-2 1.2-2 0-4M14 8c-1.2-2 1.2-2 0-4', FOOD, 2], gym: ['M8 5.500h8a6.5 6.5 0 0 1 0 13H8a6.5 6.5 0 0 1 0-13zM9 9.800h6a2.2 2.2 0 0 1 0 4.400H9a2.2 2.2 0 0 1 0-4.400z', GREEN, 2], futsal: [BALL, GREEN, 3], arena: [BALL, GREEN, 1], aquatic: ['M2.5 9c3-3 5 0 7.5 0s4.5-3 7-1.5 3 1.5 4.5.5M2.5 15.500c3-3 5 0 7.5 0s4.5-3 7-1.5 3 1.5 4.5.5', MOVE, 2],
    tennis: ['M12 3.500a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM5.5 6.500c4 3 4 8 0 11M18.5 6.500c-4 3-4 8 0 11', GREEN, 3], bballcourt: ['M12 3.500a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.500v17', FOOD, 3], artscentre: ['M12 3.500a8.5 8.5 0 1 0 0 17c2 0 1.5-1.5 1-2.5-.6-1.3.3-2.5 1.7-2.500h2.300c2 0 3.5-1.3 3.5-3.5 0-5-4-8.5-8.5-8.500zM8 10h.1M12 7.500h.1M16 10h.1', FUN, 1], gamingcafe: ['M7 8h10a5 5 0 0 1 4 8c-1.5 2-3 .5-4.5-1.500h-9C6 16.5 4.5 18 3 16a5 5 0 0 1 4-8zM8 10v3M6.5 11.500h3M16 11.500h.1', FUN, 3],
    park: ['M12 21v-6M12 15c-5.5 0-6.5-4.5-4-6.500C8 4 16 4 16 8.500c2.5 2 1.5 6.5-4 6.500z', GREEN, 3], golf: ['M8 21V4l9 3.5-9 3.500M5 21h11', GREEN, 3], memorial: [HEART, PRAY, 3], factory: ['M3 20V10l6 4v-4l6 4V5h4.500v15z', LAW, 2],
    kampung: [HOUSE, HOME], terrace: [HOUSE, HOME], bungalow: [HOUSE, HOME], flat: [BLOCK, HOME], condo: [BLOCK, HOME], office: [BLOCK, CIVIC], techhub: [BLOCK, MOVE], builtlot: [HOUSE, HOME],
    shoplot: ['M4 9.500 5.500 4h13L20 9.500zM5.500 9.500V20h13V9.500M9 20v-6h6v6', FUN], workshop: [TOOL, LAW], construction: [TOOL, MONEY], warehouse: ['M3.500 8 12 4l8.500 4v9L12 21l-8.500-4zM3.500 8l8.500 4 8.500-4M12 12v9', LAW], lot: ['M7 21V4M7 5h11l-3 3.500 3 3.500H7', GREEN], padang: ['M7 21V4M7 5h11l-3 3.500 3 3.500H7', GREEN],
    padi: ['M12 21V9M12 13c-4 0-5.500-3-5.500-6 3.500 0 5.500 2 5.500 6zM12 13c4 0 5.500-3 5.500-6-3.500 0-5.500 2-5.500 6z', GREEN], forest: [TREE, GREEN], hill: ['M2 19 9 7l4.500 7 2.500-3.500L22 19z', GREEN], lake: [WAVE, MOVE],
  };
  // What a shop sells, for the board over its door.
  S.TRADE = { restaurant: 'M7 3v6a2.5 2.5 0 0 0 5 0V3M9.5 11.500V21M17.5 3c-3.5 2.5-3.5 8 0 10v8', retail: 'M5 8h14l1 12H4zM9 11V7a3 3 0 0 1 6 0v4', workshop: 'M14.5 6.500a4.5 4.5 0 0 1 6-2.800l-3 3 .8 2 2 .8 3-3a4.5 4.5 0 0 1-6.3 5L8 20.5 4 16.500l9-9z', other: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16' };
  S.glyph = function (g, d, x, y, size, col) { const k = size / 24, p = kept[d] || (kept[d] = new Path2D(d)); g.save(); g.translate(x - 12 * k, y - 12 * k); g.scale(k, k); g.strokeStyle = col; g.lineWidth = 3; g.lineCap = g.lineJoin = 'round'; g.stroke(p); g.restore(); };
  const kept = {}, shape = k => kept[k] || (kept[k] = new Path2D(SIGN[k][0])), widths = new Map();
  const wide = (g, font, text) => { const k = font + text; let w = widths.get(k); if (w === undefined) { if (widths.size > 600) widths.clear(); widths.set(k, w = g.measureText(text).width); } return w; };
  S.on = () => { try { return localStorage.getItem('les-iso-signs') !== '0'; } catch (e) { return true; } };
  S.set = on => { try { localStorage.setItem('les-iso-signs', on ? '1' : '0'); } catch (e) { /* private window: for this visit only */ } S.off = !on; };
  S.name = b => (LES.UI && LES.UI.placeName ? LES.UI.placeName(b) : b.label || b.kind);
  S.disc = function (g, kind, x, y, r) {
    const q = SIGN[kind]; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = q[1]; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke();
    const k = r * 1.3 / 24; g.save(); g.translate(x - 12 * k, y - 12 * k); g.scale(k, k); g.strokeStyle = g.fillStyle = IVORY; g.lineWidth = 2.5; g.lineCap = g.lineJoin = 'round'; if (q[3]) g.fill(shape(kind)); g.stroke(shape(kind)); g.restore();
  };
  // The one building whose name shows: the one under the mouse, or the one just tapped on a touch screen (which has no hover).
  const TOUCH = typeof matchMedia === 'function' && matchMedia('(hover: none)').matches;
  S.which = r => (r.hoverB >= 0 ? r.hoverB : TOUCH && r.selectedBuilding >= 0 ? r.selectedBuilding : -1);
  S.draw = function (r, g) {
    S.hits.length = 0; if (S.off === undefined) S.off = !S.on();
    const id = S.which(r), sc = r.scene; if (S.off || id < 0 || r.roomState === 'on') return;
    const q = (sc.signs || (sc.signs = S.collect(r.town, sc))).get(id); if (!q) return;
    const R = 11, font = '800 12.5px ui-rounded, "Arial Rounded MT Bold", Inter, system-ui, sans-serif', soft = '600 11.5px Inter, system-ui, sans-serif', name = S.name(q.b), note = (r.hoverB === id && r.hoverNote) || '';
    g.setTransform(r.dpr, 0, 0, r.dpr, 0, 0); g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = font; const wn = wide(g, font, name); g.font = soft; const wt = note ? wide(g, soft, note) + 9 : 0;
    const p = r.scr(q.x * T, q.y * T, q.h * T), w = wn + wt + 12 + 2 * R, x = Math.max(w / 2 + 6, Math.min(r.vw - w / 2 - 6, p.x)), y = Math.max(R + 6, Math.min(r.vh - R - 6, p.y - 15 - R)), box = [x - w / 2, y - R - 1, x + w / 2, y + R + 1];
    if (y + R < p.y) for (const [c, k] of [[INK, 4], [IVORY, 1.4]]) { g.strokeStyle = c; g.lineWidth = k; g.beginPath(); g.moveTo(p.x, y + R); g.lineTo(p.x, p.y); g.stroke(); }
    g.beginPath(); g.roundRect(box[0], box[1], w, 2 * R + 2, R + 1); g.fillStyle = '#FFF6E3'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    g.fillStyle = INK; g.font = font; g.fillText(name, box[0] + 2 * R + 4.5, y + 1); if (note) { g.fillStyle = '#7A6350'; g.font = soft; g.fillText(note, box[0] + 2 * R + 4.5 + wn + 9, y + 1); }
    S.disc(g, q.b.kind, box[0] + R + 0.5, y, R - 0.6); S.hits.push([...box, id]);
  };
  // Which buildings get a sign, and the point above the roof where it stands (tiles).
  S.collect = function (town, sc) {
    const out = new Map(), at = new Map(); for (const a of sc.items) if (a.b && !at.has(a.b.id)) at.set(a.b.id, a);
    for (const b0 of town.buildings) {
      const b = sc.at(b0), q = SIGN[b.kind]; if (!q) continue; const a = at.get(b.id), c = a ? a.body ? { x0: a.body[0], y0: a.body[1], x1: a.body[2], y1: a.body[3], h: a.body[5] } : a : { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h, h: 0.4 };
      out.set(b0.id, { b: b0, x: (c.x0 + c.x1) / 2, y: (c.y0 + c.y1) / 2, h: c.h + 0.15 });
    }
    return out;
  };
  S.at = (sx, sy) => { for (let i = S.hits.length - 1; i >= 0; i--) { const h = S.hits[i]; if (sx >= h[0] && sx <= h[2] && sy >= h[1] && sy <= h[3]) return h[4]; } return -1; };
})(globalThis.LES = globalThis.LES || {});
