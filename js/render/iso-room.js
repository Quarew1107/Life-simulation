// Storybook Ink, batches F and G in the game: the inside view of a home, a school, a shop, a stadium... in 2.5D.
// The plan of the room, who is in it and what each one does still come from room.js and public-room.js. This file only
// puts them on a tilted floor: a room is its floor and its two far walls, open at the front like a doll's house.
// The furniture and the poses: iso-rooms-home.js, iso-rooms-public.js, iso-rooms-sport.js, iso-acts.js. 1 unit = 1 tile.
// Drawing only: nothing here changes the world.
(function (LES) {
  'use strict';
  const DR = LES.IsoArt; if (!DR) return;
  const K = DR.K, { C, INK, IN, FINE, mix, tones, trace, line, poly, form, oval } = K, TAU = Math.PI * 2, T = DR.T;
  const { WHITE, OAK, DARK, front, side, flat, path, patch, onTop, bar, tube, at, man, kneel, pose, backSit, soft, counter, hob, wok, potOn, tvFlat, standFan, TEAK, HONEY, CHAR, LINEN } = T, STEEL = C.steel, SLATE = '#8D969E';
  const RM = LES.IsoRoom = {}, WALL = 2;
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };

  // ================= Which drawing stands for which piece of the plan =================
  const ALT = {
    'anim.tv': 'home.tv_cabinet', 'anim.lamp': 'home.bedside', 'anim.fan': 'home.fan_standing', 'keep.cert_gold': 'home.certificate', 'keep.cert_blue': 'home.certificate', 'keep.frame_wedding': 'home.photo_small', 'keep.frame_oval': 'home.photo_small', 'keep.frame_square': 'home.photo_small',
    'keep.trophy_gold': 'home.trophy', 'keep.trophy_silver': 'home.trophy', 'keep.medal': 'home.trophy', 'keep.vase': 'iso.vase', 'keep.retire_clock': 'home.clock', 'keep.books': 'home.books', 'keep.doll': 'home.toybox', 'keep.keyboard': 'home.toy_car', 'keep.kite': 'home.ball', 'keep.drawing_house': 'home.drawing', 'keep.drawing_family': 'home.drawing', 'keep.drawing_cat': 'home.drawing', 'keep.baby_shoes': null, 'keep.badge': null,
  };
  const FLOORS = { floor: 'home.floor_wood', floor_bed: 'my.floor_bed', floor_kitchen: 'home.floor_kitchen', wall: 'my.wall', wall_kitchen: 'my.wall_kitchen', window: 'home.window_shutter', window_curtain: 'home.window_nako' };
  const OWN = {}; // pieces drawn here: narrow kitchen units, rows of seats seen from behind, a television that is on, a vase
  RM.drawingOf = function (id) {
    const cw = /^(uk|us|cn)\.(wall|wall_kitchen)(\.\d)?$/.exec(id); if (cw) return OWN[`${cw[1]}.${cw[2]}`];
    let k = id.replace(/\.\d+$/, ''); if (k in ALT) k = ALT[k]; if (!k) return null;
    const p = k.split('.'), j = p[0] + '.' + p.slice(1).join('_'); if (OWN[j]) return OWN[j]; if (DR.by[j]) return DR.by[j];
    return DR.by[FLOORS[p.slice(1).join('_')]] || null;
  };
  const own = (id, w, d, h, draw, o) => { OWN[id] = Object.assign({ id, w, d, h, pad: 0.35, opts: [{}], draw }, o); };
  own('iso.vase', 0.35, 0.35, 0.6, G => { tube(G, 0.17, 0.17, 0, 0.24, 0.1, '#5E8CC4', { taper: 0.8 }); T.plantTop(G, 0.17, 0.17, 0.22, 'bush', 0.42); });
  const paint = (top, body) => ({ top, body });
  for (const [id, u] of [['home.stove_slim', paint('#8D969E', HONEY)], ['mod.counter_hob_slim', paint(WHITE, '#C9A27A')]]) own(id, 0.98, 0.66, 1.2, G => { const z = counter(G, 0.98, u.body, u.top, 1); hob(G, 0.12, 0.1, z, true); potOn(G, 0.33, 0.31, z); });
  for (const [id, u] of [['home.sink_slim', paint(LINEN, HONEY)], ['mod.sink_slim', paint(WHITE, '#C9A27A')]]) own(id, 0.98, 0.66, 1.2, G => { const z = counter(G, 0.98, u.body, u.top, 1); T.sink(G, 0.1, 0.1, z); });
  // Painted walls for the homes abroad (the wooden ones are Malaysian).
  for (const [k, c, rail, foot, tile] of [['uk', '#DDE3CC', '#F7F1E2', '#F7F1E2', '#E9EEF0'], ['us', '#D3DFE8', '#F7F1E2', '#F7F1E2', '#F3E6CC'], ['cn', '#F6EBD6', '#D9A86C', '#A8543A', '#D6E8DC']]) for (const kit of [0, 1]) own(`${k}.wall${kit ? '_kitchen' : ''}`, 2, 0.1, 2, G => { const W = front(G, 0, 2, 0); W.rect(0, 0, 2, 2, c, 0); if (kit) { W.rect(0, 0.14, 2, 0.86, tile, FINE); for (let i = 1; i < 8; i++) W.line(i * 0.25, 0.14, i * 0.25, 1, 0.012, mix(tile, INK, 0.25)); for (const v of [0.36, 0.57, 0.79]) W.line(0, v, 2, v, 0.012, mix(tile, INK, 0.25)); } else if (k === 'uk') for (let i = 0; i < 8; i++) W.rect(i * 0.25 + 0.06, 0.8, 0.1, 1.1, mix(c, WHITE, 0.3), 0); if (!kit && k !== 'cn') W.rect(0, 0.74, 2, 0.07, rail, FINE); W.rect(0, 0, 2, 0.14, foot, FINE); W.rect(0, 1.9, 2, 0.1, rail, FINE); });
  const SLIM = { 'home.stove_counter': 'home.stove_slim', 'mod.counter_hob': 'mod.counter_hob_slim', 'home.sink_counter': 'home.sink_slim', 'mod.sink': 'mod.sink_slim' };
  // Rows of seats that look at the screen, the stage or the altar: you see their backs. The people sit in them, so the backs come after.
  const ROWS = { 'pub.cinema_seats': ['#B8323A', 0.86, 4], 'pub.theatre_seats': [C.tomato, 0.9, 4], 'pub.pew': [TEAK, 0.8, 1], 'pub.court_bench': [HONEY, 0.78, 1] };
  for (const id in ROWS) { const [c, t, n] = ROWS[id], w = 2.1, s = w / n; own(id, w, 0.62, 1, G => { if (n > 1) for (let i = 0; i < n; i++) soft(G, i * s + 0.02, 0, 0.18, (i + 1) * s - 0.02, 0.46, 0.44, mix(c, WHITE, 0.1), 0.06, FINE); else G.box(0, 0.02, 0.3, w, 0.44, 0.38, c); }, { over: G => { if (n > 1) for (let i = 0; i < n; i++) soft(G, i * s + 0.02, 0.44, 0.1, (i + 1) * s - 0.02, 0.6, t, c, 0.1); else { G.box(0, 0.46, 0, w, 0.56, t, c); const W = front(G, 0, w, 0.56); W.rect(0.1, 0.32, w - 0.2, 0.3, mix(c, WHITE, 0.16), FINE); } } }); }
  own('pub.cell', 2, 1.4, 2, G => { flat(G, 0, 0, 2, 1.34, '#A9ABB2', IN); G.box(0, 0, 0, 2, 0.08, 1.9, '#B8B6B4'); G.box(0.1, 0.12, 0.3, 1.3, 0.62, 0.42, SLATE); soft(G, 0.12, 0.14, 0.42, 1.28, 0.6, 0.54, '#8FA7C4', 0.06, FINE); }, { over: G => { G.box(0, 1.28, 1.82, 2, 1.36, 1.92, SLATE, FINE); for (let i = 0; i <= 10; i++) bar(G, [0.03 + i * 0.194, 1.32, 0], [0.03 + i * 0.194, 1.32, 1.82], 0.045, STEEL); G.box(0, 1.28, 0.86, 2, 1.36, 0.94, SLATE, FINE); } });
  const tvOn = { 'home.tv_cabinet': [0.3, 0.05, 0.42, 1.1, 0.72], 'mod.tv_stand': [0.3, 0.2, 0.45, 1.2, 0.7] };

  // ================= Where people sit, stand and lie at each piece =================
  // seats: [x, y, z, how] in the piece's own tiles; hide = boxes [x0, y0, z0, x1, y1, z1] in front of them.
  const FAR = 'sit', NEAR = 'near';
  const desk1 = { seats: [[0.8, 0.42, 0.06, FAR]], hide: [[0, 0.68, 0, 1.7, 1.38, 0.75], [0.56, 1.0, 0.75, 1.12, 1.1, 1.26]] }, recep = w => ({ seats: [[w / 2, 0.38, 0.06, FAR]], hide: [[0, 0.42, 0, w, 1.1, 0.88], [w * 0.6, 0.62, 0.88, w * 0.6 + 0.5, 0.72, 1.32]] });
  const lie = (d, z, xs, w) => ({ beds: xs.map(x => [x, z, w]), d }), single = lie(1.9, 0.54, [0.48], 0.98), bunk = { beds: [[0.48, 1.44, 0.94], [0.48, 0.54, 0.94]], d: 1.85, under: [[0, 0, 1.2, 1, 1.9, 1.5]] };
  const AT = {
    'pub.office_desk': desk1, 'pub.doctor_desk': desk1, 'pub.teacher_desk': { seats: [[0.88, 0.4, 0.06, FAR]], hide: [[0.05, 0.62, 0, 1.65, 1.28, 0.7], [0.1, 0.72, 0.7, 0.52, 1.04, 1.0]] }, 'pub.judge': { seats: [[1.35, 0.4, 0.5, FAR]], hide: [[0, 0.55, 0, 2.7, 1.45, 1.05]] },
    'pub.drawing_desk': { seats: [[0.75, 0.34, 0.1, FAR]], hide: [[0, 0.55, 0, 1.5, 1.4, 0.74]] }, 'pub.witness': { seats: [[0.56, 0.5, 0.06, FAR]], hide: [[-0.03, 0.82, 0, 1.13, 1, 0.92]] },
    'pub.reception': recep(2.4), 'pub.hosp_reception': recep(2.3), 'pub.welfare_counter': recep(2.4), 'pub.police_desk': recep(2.4),
    'pub.student_desk': { seats: [[0.43, 0.97, 0, NEAR]] }, 'pub.gaming_desk': { seats: [[0.7, 1.0, 0, NEAR]] }, 'pub.gaming_desk_back': { seats: [[0.7, 0.4, 0.06, FAR]], hide: [[0, 0.6, 0.6, 1.4, 1.28, 0.72], [0.28, 0.98, 0.72, 1.12, 1.1, 1.34]] },
    'pub.reading_table': { seats: [[0.48, 0.38, 0.06, FAR], [1.24, 0.38, 0.06, FAR]], hide: [[0.05, 0.55, 0, 1.65, 1.45, 0.62]] }, 'pub.meeting_table': { seats: [[0.65, 0.4, 0.06, FAR], [1.95, 0.4, 0.06, FAR]], hide: [[0.35, 0.72, 0, 2.25, 1.6, 0.68]] },
    'pub.court_table': { seats: [[0.85, 0.28, 0, FAR], [0.2, 0.95, 0, FAR]], hide: [[0.42, 0.42, 0.55, 1.28, 1.28, 0.69]] }, 'my.mamak_table': { seats: [[0.85, 0.28, 0, FAR], [0.2, 0.95, 0, FAR]], hide: [[0.45, 0.45, 0.6, 1.25, 1.25, 0.68]] },
    'pub.rest_table': { seats: [[0.66, 0.38, 0.06, FAR], [0.62, 1.72, 0, NEAR]], hide: [[0.05, 0.57, 0, 1.25, 1.47, 0.71]] }, 'pub.hall_table': { seats: [[0.38, 0.36, 0.06, FAR], [2.24, 0.36, 0.06, FAR]], hide: [[0.05, 0.62, 0, 2.55, 1.44, 0.7]] },
    'pub.steel_table': { seats: [[0.53, 0.28, 0.02, FAR], [1.18, 0.28, 0.02, FAR]], hide: [[0.05, 0.45, 0.55, 1.65, 1.08, 0.69]] }, 'pub.counsel': { seats: [[0.96, 0.4, 0.06, FAR], [0.28, 1.1, 0.06, FAR]], hide: [[0.6, 0.6, 0.5, 1.3, 1.3, 0.62]] },
    'mod.dining_set': { seats: [[0.66, 0.38, 0.06, FAR], [1.36, 0.38, 0.06, FAR]], hide: [[0.2, 0.65, 0, 1.8, 1.6, 0.75]] },
    'home.sofa_rattan': { seats: [[0.55, 0.6, 0.1, FAR], [1.15, 0.6, 0.1, FAR], [1.75, 0.6, 0.1, FAR]] }, 'mod.sofa': { seats: [[0.6, 0.62, 0.1, FAR], [1.2, 0.62, 0.1, FAR], [1.8, 0.62, 0.1, FAR]] },
    'pub.wait_chairs': { seats: [[0.26, 0.42, 0.06, FAR], [0.78, 0.42, 0.06, FAR], [1.82, 0.42, 0.06, FAR]] }, 'pub.gallery_bench': { seats: [[0.5, 0.5, 0.08, FAR], [1.5, 0.5, 0.08, FAR]] },
    'pub.circle': { seats: [[0.41, 0.87, 0.06, FAR], [0.78, 0.4, 0.06, FAR], [1.62, 0.5, 0.06, FAR], [0.62, 1.95, 0.06, FAR]] }, 'pub.drum_kit': { seats: [[1.0, 0.34, 0, FAR]], hide: [[0.4, 0.62, 0, 1.65, 1.5, 0.72]] }, 'pub.grand_piano': { seats: [[0.85, 1.8, 0, NEAR]] },
    'pub.treadmill': { seats: [[0.45, 1.05, 0.17, 'run']] }, 'pub.cell': { seats: [[1.2, 0.95, 0, 'stand']] }, 'pub.stage': { seats: [[1.5, 0.85, 0.36, 'stand']] }, 'pub.massage_bed': { beds: [[0.44, 0.62, 0.7]], d: 2, across: true }, 'pub.winners_podium': { seats: [[1.25, 0.45, 0.62, 'stand']] },
    'home.bed_double': lie(2.1, 0.54, [0.56, 1.54], 1.03), 'mod.bed_double': lie(2.1, 0.54, [0.56, 1.54], 1.03), 'home.bed_single_blue': single, 'home.bed_single_pink': single, 'mod.bed_single_blue': single, 'mod.bed_single_green': single, 'home.tilam': lie(1.7, 0.17, [0.32, 0.8], 0.54), 'mob.bunk': bunk, 'pub.bunk': bunk, 'pub.hosp_bed': lie(2, 0.52, [0.5], 1.03), 'home.cot': { cot: true },
  };
  AT['uk.pub_table'] = AT['us.booth'] = AT['pub.rest_table']; AT['cn.round_table'] = AT['my.mamak_table']; // (the seats stand where they do at the usual tables: js/render/iso-rooms-abroad.js)
  for (const id in ROWS) AT[id] = { seats: ROWS[id][2] > 1 ? [[0.26, 0.3, 0.04, 'back'], [1.31, 0.3, 0.04, 'back'], [1.83, 0.3, 0.04, 'back']] : [[0.35, 0.3, 0.02, 'back'], [1.05, 0.3, 0.02, 'back'], [1.75, 0.3, 0.02, 'back']] };
  for (const id of ['stadium_seats', 'arena_seats', 'pool_seats', 'spectator_bench', 'tennis_bench']) AT['pub.' + id] = { seats: [[0.26, 0.42, 0.06, FAR], [0.78, 0.42, 0.06, FAR], [1.82, 0.42, 0.06, FAR]] };
  const STANDS = new Set(['pub.checkout', 'pub.stall', 'pub.roti', 'pub.coffee', 'pub.bar', 'pub.bank_counter', 'pub.snack_counter', 'my.tehtarik', 'pub.lab_bench', 'pub.podium', 'pub.conveyor', 'uk.pub_bar', 'us.diner_counter', 'cn.noodle_counter']); // the staff stand behind these
  const TOP = { 'home.display_cabinet': 1.92, 'home.bookshelf': 1.65, 'mod.bookshelf': 1.72, 'home.desk': 0.75, 'mod.desk': 0.76 };
  const PARTNER = { seat: /table|dining/, table: /table|counsel|booth/, desk: /desk|judge|witness/, sofa: /sofa/, bed: /bed|bunk|tilam|cot/, cot: /cot/, bunk: /bunk/, wait: /wait/, student: /student/, bench: /bench/, audience: /seats|bench|pew/, counter: /./, circle: /circle/, cell: /cell/, massage: /massage/, run: /treadmill/, drums: /drum/, piano: /piano/, seat2: /bench/, gamef: /gaming/, gameb: /gaming/, cook: /stove|hob/, line: /conveyor/, work: /./, altar: /./, lift: /weights/, sing: /karaoke/, easel: /easel/, teach: /podium|stage|witness/, nurse: /bed/ };

  // ================= The layout of one room =================
  const cut = n => (n < 0 ? 0 : n);
  RM.layout = function (plan) {
    const rows = plan.rows, cols = rows[0].length, n = rows.length, D = n - 2 + 0.3, L = plan.look || {}, out = [], walls = [], over = new Map(), base = plan.base || '', sport = LES.Room.SPORT_ROOMS.includes(base);
    const add = (it, q, extra) => { const p = Object.assign({ it, q, id: q.id, k: 1, cx: (it.x + it.w / 2) / 16, y1: (it.y + it.h - 32) / 16, z: 0, subs: [] }, extra); out.push(p); return p; };
    const size = p => { const w = p.q.w * p.k, d = p.q.d * p.k; p.x0 = Math.max(0.03, Math.min(cols - 0.03 - w, p.cx - w / 2)); p.x1 = p.x0 + w; let y0 = p.y1 - d; if (p.stands) y0 = Math.max(0.74, y0); else if (y0 < 0.45 && !p.free) y0 = 0.04; y0 = Math.max(0.04, Math.min(D - d, y0)); p.y0 = y0; p.yy = y0 + d; p.h = p.q.h * p.k; };
    const small = [], pong = base === 'badminton' && plan.items.filter(it => /pingpong_table/.test(it.id)).length > 2; // (a table-tennis match: its table stands where the net was)
    for (const it of plan.items) {
      if (pong && /net$/.test(it.id)) continue;
      if (/pitch_circle|court_circle|arena_circle|bkey|goal$/.test(it.id)) continue; // drawn with the markings of the court
      if (/flood[._](water|mud|scrub)/.test(it.id)) { over.set(`${Math.round((it.y - 16) / 16)},${Math.round(it.x / 16)}`, RM.drawingOf(it.id)); continue; }
      let q = RM.drawingOf(it.id); if (!q) continue;
      if (it.wall) { walls.push({ it, q, cx: (it.x + it.w / 2) / 16 }); continue; }
      const desk = it.keep || (it.key % 1 > 0.05 && it.key % 1 < 0.2);
      if (it.floor) { add(it, q, { flat: true }); continue; }
      if (desk && it.key > 0) { small.push([it, q]); continue; }
      if (SLIM[q.id] && it.w < 21) q = OWN[SLIM[q.id]];
      add(it, q, { stands: STANDS.has(q.id), free: it.key === -1 || it.id === L.chair, chair: it.id === L.chair, toy: it.key === -1 });
    }
    const solid = out.filter(p => !p.flat && !p.chair && !p.toy); solid.forEach(size);
    // Pieces drawn bigger than the old ones: shrink or shift the ones that would stand in each other.
    for (let t = 0; t < 4; t++) for (let i = 0; i < solid.length; i++) for (let j = i + 1; j < solid.length; j++) {
      const a = solid[i], b = solid[j], ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.yy, b.yy) - Math.max(a.y0, b.y0); if (ox < 0.05 || oy < 0.05) continue;
      if (ox <= oy || oy > 0.7) { const f = Math.max(0.8, Math.abs(a.cx - b.cx) / ((a.x1 - a.x0 + b.x1 - b.x0) / 2) * 0.98), m = a.cx < b.cx ? [a, b] : [b, a]; for (const p of m) if (p.k * f >= 0.68) p.k *= f; size(a); size(b); const left = Math.min(m[0].x1, m[1].x1) - Math.max(m[0].x0, m[1].x0); if (left > 0.05) { m[0].cx -= left / 2; m[1].cx += left / 2; size(a); size(b); } }
      else { const [u, v] = a.y0 < b.y0 ? [a, b] : [b, a]; if (v.yy + oy <= D) { v.y1 = v.yy + oy; v.free = true; } else u.y1 -= oy; size(a); size(b); }
    }
    // Chairs round a dining table: two behind it, one at each end.
    const tables = solid.filter(p => p.it.id === (L.S || {}).T), last = { back: 0 };
    for (const p of out.filter(p => p.chair)) {
      const tb = tables.slice().sort((a, b) => Math.abs(a.it.x + a.it.w / 2 - p.it.x - p.it.w / 2) - Math.abs(b.it.x + b.it.w / 2 - p.it.x - p.it.w / 2))[0]; size(p); if (!tb) continue;
      if (p.it.key < tb.it.key - 1) { if (tb.y0 < 0.5) { tb.y1 += 0.5 - tb.y0; tb.free = true; size(tb); } const k = p.it.x + p.it.w / 2 < tb.it.x + tb.it.w / 2 ? 0.27 : 0.73; p.cx = tb.x0 + k * (tb.x1 - tb.x0); p.y1 = tb.y0 + 0.1; p.free = true; last.back++; }
      else { const l = p.it.x < tb.it.x; p.cx = l ? tb.x0 - p.q.w * 0.42 : tb.x1 + p.q.w * 0.42; p.y1 = tb.y0 + 0.3 + p.q.d; p.free = true; }
      size(p);
    }
    const sofa = solid.find(p => /sofa/.test(p.id) && AT[p.id]), rug = out.find(p => p.flat); if (rug) { if (sofa) { rug.cx = (sofa.x0 + sofa.x1) / 2; rug.y1 = sofa.yy + 0.12 + rug.q.d; } rug.free = true; size(rug); }
    const front1 = solid.find(p => /coffee_table/.test(p.id)); if (front1 && sofa) { front1.cx = (sofa.x0 + sofa.x1) / 2; front1.y1 = sofa.yy + 0.55 + front1.q.d; front1.free = true; size(front1); }
    let toy = 0; for (const p of out.filter(p => p.toy)) { p.k = 0.9; if (rug) { p.cx = rug.x0 + 0.4 + toy * 0.95; p.y1 = rug.yy - 0.05; toy++; } size(p); }
    for (const [it, q] of small) { // keepsakes on a cabinet, a shelf or a desk, a drawing on the fridge
      const o = solid.filter(p => Math.abs(p.it.key + 0.1 - it.key) < 0.05).sort((a, b) => Math.abs(a.it.x + a.it.w / 2 - it.x - it.w / 2) - Math.abs(b.it.x + b.it.w / 2 - it.x - it.w / 2))[0]; if (!o) continue;
      const wall = q.d < 0.15, f = /fridge/.test(o.id), k = wall ? 0.6 : 0.78, u = Math.max(0.1, Math.min(0.9, (it.x + it.w / 2 - o.it.x) / o.it.w)), p = { it, q, id: q.id, k, z: f ? 0.95 * o.k : (TOP[o.id] || o.q.h * 0.95) * o.k, subs: [] };
      p.x0 = Math.max(o.x0, Math.min(o.x1 - q.w * k, o.x0 + u * (o.x1 - o.x0) - q.w * k / 2)); p.y0 = f ? o.yy : wall ? o.y0 + 0.2 : (o.y0 + o.yy) / 2 - q.d * k / 2; p.x1 = p.x0 + q.w * k; p.yy = p.y0 + q.d * k; p.h = q.h * k; o.subs.push(p);
    }
    // Low walls between the rooms: runs of | and -.
    const parts = [], W0 = 0.07, isW = ch => ch === '|' || ch === '-' || ch === 'D', H = 0.42;
    for (let c = 0; c < cols; c++) for (let r = 1; r < n - 1; r++) if (rows[r][c] === '|' && rows[r - 1][c] !== '|') { let e = r; while (e + 1 < n - 1 && rows[e + 1][c] === '|') e++; parts.push([c + 0.5 - W0, r === 1 ? 0 : r - 1.5, c + 0.5 + W0, isW(rows[e + 1][c] || ' ') && e + 1 < n - 1 ? e + 0.5 - W0 : e, H]); }
    for (let r = 1; r < n - 1; r++) for (let c = 0; c < cols; c++) if (rows[r][c] === '-' && rows[r][c - 1] !== '-') { let e = c; while (e + 1 < cols && rows[r][e + 1] === '-') e++; parts.push([c && rows[r][c - 1] === '|' ? c - 0.5 : c, r - 0.5 - W0, e + 1 < cols && rows[r][e + 1] === '|' ? e + 1.5 : e + 1, r - 0.5 + W0, H]); }
    const rail = rows.findIndex(x => x.includes('=')); // the balcony of a flat
    return { rows, cols, n, D, pieces: out, solid, walls, over, parts, rail, base, sport, at: new Map(), tv: out.find(p => p.it.tv), stage: base === 'stage' };
  };

  // Where someone of the plan stands, sits or lies in this layout (worked out once for each spot).
  RM.spot = function (L, m) {
    const key = `${m.kind}|${m.x}|${m.y}|${m.act === 'podium'}`; let s = m.kind === 'play' && m.act !== 'podium' ? null : L.at.get(key); if (s) return s;
    const X = Math.max(0.3, Math.min(L.cols - 0.3, m.x / 16)), Y = Math.max(0.3, Math.min(L.D - 0.15, (m.y - 32) / 16 + (m.view === 'top' && m.kind === 'play' ? 0.4 : 0)));
    s = { x: X, y: Y, z: L.stage && Y < 3.6 ? 0.3 : 0, how: 'stand' };
    if (L.base === 'pool' && m.kind === 'play' && m.act !== 'podium') s.swim = true;
    const re = m.act === 'podium' ? /winners/ : PARTNER[m.kind], near = re ? L.solid.filter(p => re.test(p.id)).map(p => { const r = p.it, dx = Math.max(r.x - m.x, 0, m.x - r.x - r.w), dy = Math.max(r.y - m.y, 0, m.y - r.y - r.h); return [dx * dx + dy * dy + Math.abs(r.x + r.w / 2 - m.x) * 0.02 + Math.abs(r.y + r.h / 2 - m.y) * 0.01, p]; }).sort((a, b) => a[0] - b[0])[0] : null, o = near && near[0] < 1600 ? near[1] : null;
    const on = (a, i) => { const q = a.seats[Math.min(i, a.seats.length - 1)]; return { own: o, x: o.x0 + q[0] * o.k, y: o.y0 + q[1] * o.k, z: (q[2] || 0) * o.k + (L.stage && o.y0 < 3 ? 0.3 : 0), how: q[3], hide: a.hide, k: o.k }; };
    if (o) {
      const a = AT[o.id], f = (m.x - o.it.x) / Math.max(1, o.it.w), mid = (o.x0 + o.x1) / 2;
      if (m.kind === 'seat' && L.pieces.some(p => p.chair)) { const ch = L.pieces.filter(p => p.chair).sort((p, q) => Math.abs(p.it.x + p.it.w / 2 - m.x) + Math.abs(p.it.key - m.key) - Math.abs(q.it.x + q.it.w / 2 - m.x) - Math.abs(q.it.key - m.key))[0]; if (ch && Math.abs(ch.it.x + ch.it.w / 2 - m.x) < 6) s = { own: ch, x: ch.x0 + 0.26, y: ch.y0 + 0.4, z: 0.06, how: FAR }; else if (a && a.seats) s = on(a, f > 0.5 ? 1 : 0); }
      else if (a && a.beds) { const i = a.beds.length > 1 ? (/bunk/.test(o.id) ? (m.y > o.it.y + 8 ? 1 : 0) : f > 0.5 ? 1 : 0) : 0, q = a.beds[i]; if (m.kind === 'nurse') s = { x: Math.min(L.cols - 0.3, o.x1 + 0.35), y: o.yy - 0.4, z: 0, how: 'stand' }; else s = { own: o, x: o.x0 + q[0] * o.k, y: o.y0, z: q[1] * o.k, w: q[2] * o.k, d: a.d * o.k, how: 'lie', across: a.across, hide: i && a.under, k: o.k }; }
      else if (a && a.cot) s = { own: o, x: o.x0 + 0.62, y: o.y0 + 0.4, z: 0.47, how: 'cot' };
      else if (a && a.seats && !['cook', 'altar', 'lift'].includes(m.kind)) s = on(a, a.seats.length > 2 ? Math.round(cut(f) * (a.seats.length - 1)) : f > 0.5 ? 1 : 0), m.kind === 'circle' && (s = on(a, (m.x > o.it.x + o.it.w / 2 ? 1 : 0) + (m.y > o.it.y + 24 ? 2 : 0)));
      else if (m.kind === 'desk') s = { own: o, x: o.x0 + 0.65 * o.k, y: o.yy + 0.28, z: 0, how: NEAR };
      else if (m.kind === 'cook') s = { x: mid, y: o.yy + 0.3, z: 0, how: 'cook' };
      else if (['counter', 'bench', 'teach', 'line'].includes(m.kind)) s = { x: Math.max(o.x0 + 0.3, Math.min(o.x1 - 0.3, o.x0 + (m.kind === 'line' ? 0.15 + 0.7 * (f > 0.5 ? 1 : 0) : 0.5) * (o.x1 - o.x0))), y: Math.max(0.3, o.y0 - 0.24), z: 0, how: 'behind' };
      else if (m.kind === 'work') s = { x: mid, y: Math.min(L.D - 0.15, o.yy + 0.38), z: 0, how: 'work' };
      else if (m.kind === 'altar') s = { x: Math.max(0.3, mid + (f - 0.5) * 2.2), y: o.yy + 0.7, z: 0, how: 'altar' };
      else if (m.kind === 'easel') s = { x: o.x0 - 0.2, y: o.yy - 0.12, z: 0, how: 'paint' };
      else if (m.kind === 'sing' || m.kind === 'lift') s = { x: mid + (m.kind === 'sing' ? Math.max(-0.95, Math.min(0.95, (m.x - o.it.x - o.it.w / 2) / 12)) : 0), y: Math.min(L.D - 0.1, o.yy + 0.35), z: 0, how: 'stand' };
    }
    if (L.base === 'pool' && s.how === 'stand' && m.kind !== 'play') { const p1 = L.n - 2.65; if (s.x > 0.6 && s.y > 1.3 && s.y < p1 + 0.25) s.y = s.y < (1.55 + p1) / 2 ? 1.22 : Math.min(L.D - 0.12, p1 + 0.35); } // (beside the water, not in it)
    L.at.set(key, s); return s;
  };

  // ================= People =================
  const scale = (kid, a) => (kid ? a.map(q => q.map(v => v * 0.68)) : a);
  const ARMS = { lap: [[-6, -11, -9, -18], [6, -11, 2, -18]], rest: [[-8, -6, -15, -4], [8, -4, 16, 0]], eat: [[-6, -9, -9, 2], [4, -10, -5, -16]], write: [[-6, -9, -12, -13], [3, -9, -6, -14]], type: [[-5, -10, -8, -15], [4, -11, -4, -16]], back: [[-6, -8, -5, 1], [6, -8, 5, 1]], up: [[-8, 2, -12, 13], [8, 2, 12, 13]], stir: [[-8, -2, -9, 8], [6, -9, 6, -18]], both: [[-6, -10, -10, -15], [6, -10, 8, -15]], clap: [[-7, -9, -4, -4], [7, -9, 4, -4]], pad: [[-6, -10, 2, -17], [6, -10, -2, -17]] };
  const spoon = { side: -1, draw(k, h) { k.Ln([[h[0], h[1] - 3], [h[0] + 3, h[1] + 8]], 1.8, STEEL); } };
  // The person `m` on the spot `s`: { key, i, draw(G) } with the feet (or the seat) at the origin.
  RM.person = function (m, s, kid, baby, info) {
    const mm = /^person\.\w+\.([a-z_]+)(?:\.(\d))?$/.exec(m.frame) || [], name = s.swim ? 'swim' : mm[1] || 'stand', i = mm[2] ? +mm[2] % 2 : 0, id = m.p.id, h = hash(id * 13 + 7), play = m.kind === 'play', flip = play ? !m.flip : s.how === 'paint' ? true : h % 2 === 1, who = kid ? 'boy' : 'ali', arms = a => scale(kid, ARMS[a]);
    const sit = (a, o) => G => man(G, 0, 0, who, Object.assign({ sit: true, arms: arms(a) }, o)), ret = (k, draw, st = 0, extra) => Object.assign({ key: `${k}|${st}|${flip ? 1 : 0}`, draw }, extra);
    if (baby) {
      if (s.how === 'cot' || s.how === 'lie') return ret('babysleep', G => { g0(G, g => { g.rotate(-1.05); g.scale(0.72, 0.72); K.person(g, DR.as({ age: 'baby', eyes: 'happy', mood: 'calm' })); }); soft(G, 0.08, -0.22, -0.02, 0.6, 0.22, 0.08, '#FFE08A', 0.12, FINE); });
      if (name === 'crawl') return ret('crawl', G => at(G, -0.5, -0.35, H => DR.by['act.crawl'].draw(H, {})), i);
      return ret('baby' + name, G => g0(G, g => K.person(g, DR.as({ age: 'baby', mood: name === 'cry' ? 'sad' : undefined, mouth: name === 'cry' ? 'open' : undefined, eyes: name === 'lie' ? 'happy' : undefined }))));
    }
    if (s.how === 'lie') { const big = kid ? 1.15 : 0.98; return ret(`lie${s.w.toFixed(2)}|${s.d.toFixed(2)}|${s.across ? 1 : 0}|${s.own.id}`, G => sleeper(G, who, s, kid, big, s.own.id), 0, { box: s.across ? [-1, -1.6, 2.6, 1.8] : [-2.5, -1.5, 1.6, 2] }); }
    if (s.how === NEAR || s.how === 'back') { const up = name === 'hand', a = up ? [[-14, 18, -21, 42], [6, -9, 4, -15]] : name === 'cheer' || name === 'fan' ? arms('up') : name === 'clap' ? arms('clap') : arms('back'), o = { view: 'back', arms: a };
      return s.how === 'back' ? ret('sitb' + (up ? 'h' : name === 'cheer' ? 'c' : ''), G => { G.g.save(); G.g.translate(0, kid ? 0.02 : 0.05); man(G, 0, 0, who, o, 0.02); G.g.restore(); }) : ret('near' + (up ? 'h' : ''), G => backSit(G, 0, 0, who, o, /gaming/.test(s.own ? s.own.id : '') ? '#6A5A9A' : /student/.test(s.own ? s.own.id : '') ? HONEY : C.tomato)); }
    if (s.how === FAR) { const z = kid ? 0.14 : 0, a = /eat|feast/.test(name) ? 'eat' : name === 'write' ? 'write' : /type|game|controller|keys/.test(name) ? (name === 'controller' ? 'pad' : 'type') : name === 'cheer' || name === 'fan' ? (i ? 'up' : 'clap') : name === 'clap' ? 'clap' : /sofa|rest/.test(name) && h % 2 ? 'rest' : 'lap'; return ret('sit' + a, G => at3(G, z, () => sit(a, a === 'eat' ? { hold: spoon } : a === 'up' ? { mouth: 'open' } : null)(G)), a === 'up' ? 1 : 0); }
    if (s.how === 'run') return ret('run', G => man(G, 0, 0, who, { view: 'back', walk: 0.2 + i * 0.5, arms: arms('back') }), i);
    if (s.how === 'cook') return ret('cook', G => man(G, 0, 0, who, { view: 'back', arms: arms('stir') }));
    if (s.how === 'altar') return ret('altar', G => man(G, 0, 0, who, { view: 'back', arms: scale(kid, [[-3, -10, 5, -9], [3, -10, -5, -9]]) }));
    if (s.how === 'behind') return name === 'talk' && !kid ? free('talk') : ret('counter', G => man(G, 0, 0, who, { arms: arms('both') }));
    if (s.how === 'work') return name === 'carry' && !kid ? free('carrybox') : name === 'repair' && h % 3 && !kid ? free('repair') : ret('work', G => man(G, 0, 0, who, { view: 'back', arms: arms(i ? 'stir' : 'back') }), i);
    if (s.how === 'paint') return ret('paint', G => pose(G, 0, 0, who, { flip: true, arms: scale(kid, [i ? [-11, -4, -21, 4] : [-11, -6, -20, -2], [4, -10, 2, -18]]), hold: { side: -1, draw(k, q) { k.Ln([[q[0] + 3, q[1] - 2], [q[0] - 8, q[1] + 4]], 3.2); k.Ln([[q[0] + 3, q[1] - 2], [q[0] - 8, q[1] + 4]], 1.6, C.mango); } } }), i);
    if (name === 'swim') return ret('swim', G => T.swimmer(G, 0, 0, who, flip, i, h % 3 ? C.tomato : C.yellow), i);
    if (m.act === 'pray' || name === 'pray') return ret('pray' + (m.mat ? 'm' : ''), G => { if (m.mat) T.prayerMat(G, -0.42, -0.85, 0.85, 1.5, '#2F8F7E'); kneel(G, 0, 0, who, { view: 'back', arms: scale(kid, [[-3, -10, 5, -5], [3, -10, -5, -5]]) }); }, 0, { box: [-1.9, -2, 1.6, 1.3] });
    if (name === 'baby') return ret('hold', G => at(G, -0.4, -0.3, H => DR.by['act.baby'].draw(H, {})));
    if (name === 'play') return ret('play', G => kneel(G, 0, 0, who, { arms: scale(true, i ? [[-7, -6, -14, -8], [7, -7, 11, -14]] : [[-7, -8, -14, -13], [7, -5, 12, -9]]), mouth: 'open' }), i);
    if (name === 'podium' || (name === 'cheer' && m.act === 'podium')) return free('cheer');
    if (name === 'salam') return ret('salam', G => pose(G, 0, 0, who, { flip, eyes: 'happy', arms: scale(kid, [[-9, -9, -21, -11], [3, -10, 2, -19]]) }));
    if (name === 'bow') return ret('actbow', G => pose(G, 0, 0, who, { flip, rot: -0.6, tilt: 0.2, eyes: 'calm', arms: [[-7, -8, -3, -14], [8, -9, 4, -15]], armFront: [-1, 1] }));
    if (name === 'keys') return ret('counter', G => man(G, 0, 0, who, { arms: arms('both') }));
    const F = { paint: null, game: null, bed: null, lie: null, controller: null, run: 'jog', stand: null, watch: h % 2 && !kid ? 'watch' : null, serve: 'serve', type: null, write: null, eat: null, sofa: null, sitback: null, hand: 'cheer', feast: null, sleep_head: null, cook: null }, f = name in F ? F[name] : name;
    if (f) { const r = free(f); if (r) return r; }
    const back = (m.kind === 'front' && h % 4) || (m.kind === 'browse' && h % 2) || m.view === 'back';
    return ret(back ? 'standb' : 'stand', G => man(G, 0, 0, who, back ? { view: 'back' } : { flip, arms: h % 5 === 1 ? arms('lap') : undefined }));
    function free(n) { const it = DR.by[(kid ? 'child.' : 'adult.') + n]; return it && it.one ? ret('do' + n, G => at(G, -it.w1 / 2, -it.d / 2, H => it.one(H, i, flip)), i, { box: [-1.7, -2.5, 1.7, 1.1] }) : null; }
  };
  const g0 = (G, fn) => { const p = G.p(0, 0, 0), g = G.g; g.save(); g.translate(p[0], p[1]); fn(g); g.restore(); };
  const at3 = (G, z, fn) => { G.g.save(); G.g.translate(0, -z); fn(); G.g.restore(); };
  // Asleep: the head on the pillow, a blanket up to the chin.
  const BLANKET = { 'home.bed_double': '#FFE3B8', 'mod.bed_double': '#9DB6C9', 'home.bed_single_blue': '#8FB8DC', 'home.bed_single_pink': '#F4AFC0', 'mod.bed_single_blue': '#8FB8DC', 'mod.bed_single_green': '#A5C99A', 'home.tilam': '#FFD9A8', 'mob.bunk': '#8FB8DC', 'pub.bunk': '#8FA7C4', 'pub.hosp_bed': '#8FC8D6', 'pub.massage_bed': '#A8DCC8' };
  function sleeper(G, who, s, kid, k, id) {
    const w = s.w, d = s.d, g = G.g, c = BLANKET[id] || '#8FB8DC';
    if (s.across) { const p = G.p(1.02, 0.4 * s.k, 0.04); g.save(); g.translate(p[0], p[1]); g.rotate(-1.05); g.scale(k, k); K.person(g, DR.as({ eyes: 'happy', mood: 'calm' })); g.restore(); soft(G, 0.42, 0.02, -0.08, d - 0.55, 0.76, 0.24, c, 0.14); return; }
    const p = G.p(-0.02, kid ? 1.0 : 1.08, 0.06); g.save(); g.translate(p[0], p[1]); g.rotate(G.L ? 1.02 : -1.02); g.scale(k * 0.95, k * 0.95); K.person(g, DR.as(Object.assign({ eyes: 'happy', mood: 'calm' }, kid ? { age: 'child' } : null))); g.restore();
    soft(G, -w / 2, 0.76, -0.12, w / 2, d + 0.02, 0.11, c, 0.2); patch(G, [[-w / 2 + 0.05, 0.8], [w / 2 - 0.05, 0.8], [w / 2 - 0.05, 0.95], [-w / 2 + 0.05, 0.95]], WHITE, FINE, false, 0.11);
  }

  // ================= The floor and the walls (one picture, kept while the room stays the same) =================
  const kept = new Map();
  const quad = (G, x0, y0, x1, y1, z = 0) => [G.p(x0, y0, z), G.p(x1, y0, z), G.p(x1, y1, z), G.p(x0, y1, z)];
  const clipTo = (g, l) => { g.beginPath(); for (const q of l) { q.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); } g.clip(); };
  function floors(G, L, plan, b) {
    const rows = L.rows, look = plan.look || {}, zone = LES.Room.zones(rows), by = new Map(), n = L.n, D = L.D;
    const put = (it, r, c) => { if (!it) return; if (!by.has(it)) by.set(it, []); by.get(it).push([c, r - 1]); };
    for (let r = 1; r < n; r++) for (let c = 0; c < L.cols; c++) {
      const q = Math.min(r, n - 2), ch = rows[q][c], z = zone[q][c], kit = !plan.group && (ch === 'k' || (/[A-VX-Za-jl-z]/.test(ch) && !'DE'.includes(ch) && [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([u, v]) => (rows[q + u] || '')[c + v] === 'k')));
      let id = ch === '=' ? 'my.floor_kitchen' : kit ? look.floorKitchen[0] : (z === 'parents' || z === 'kids') && look.floorBed ? look.floorBed : look.floor[0]; const f = look.floorAt && look.floorAt(q, c); if (f) id = f.replace(/line(_o)?$|lane$|rope$|edge$/, m => (/^(line|line_o)$/.test(m) ? '' : m === 'lane' && !/water/.test(f) ? '' : m === 'rope' ? '' : m === 'edge' ? (/stage/.test(f) ? '' : m) : ''));
      put(L.over.get(`${r},${c}`) || RM.drawingOf(L.base === 'pool' && /water|pool/.test(id) ? 'pub.floor.deck' : id) || DR.by['home.floor_wood'], r, c);
    }
    for (const [it, cells] of by) {
      G.g.save(); clipTo(G.g, cells.map(([x, y]) => quad(G, x - 0.01, y, x + 1.01, Math.min(D, y + 1.01))));
      const seen = new Set(); for (const [x, y] of cells) { const X = x >> 1 << 1, Y = y >> 1 << 1, k = X + ',' + Y; if (seen.has(k)) continue; seen.add(k); G.g.save(); clipTo(G.g, [quad(G, X - 0.01, Y - 0.01, X + 2.01, Y + 2.01)]); const p = G.p(X + 1, Y + 1); G.g.translate(p[0], p[1]); G.g.scale(1.03, 1.03); at(G0(G), -1, -1, H => it.draw(H, {})); G.g.restore(); }
      G.g.restore();
    }
    // Where two kinds of floor meet: a thin line, not a step.
    for (let r = 1; r < n - 1; r++) for (let c = 0; c < L.cols; c++) if (!plan.group && c + 1 < L.cols && (rows[r][c] === 'k') !== (rows[r][c + 1] === 'k') && '.k'.includes(rows[r][c]) && '.k'.includes(rows[r][c + 1])) path(G, [[c + 1, r - 1], [c + 1, r]], FINE, INK);
    if (L.sport) markings(G, L); if (L.stage) { G.box(0.02, 0, 0, L.cols - 0.02, 3.6, 0.3, '#A9663C'); for (let y = 0.4; y < 3.5; y += 0.4) path(G, [[0.05, y], [L.cols - 0.05, y]], 0.016, '#7A4430', 0.3); const W = front(G, 0.02, L.cols - 0.02, 3.6); for (let u = 0.6; u < L.cols - 0.4; u += 0.95) { W.rect(u, 0.08, 0.16, 0.12, '#FFE9A8', 0.014); W.light && W.light(W.quad(u, 0.08, 0.16, 0.12), '#FFE9A8'); } }
    // The door mat by the way in.
    for (let r = 1; r < n; r++) { const c = rows[r].indexOf('E'); if (c < 0) continue; const y = Math.min(D - 0.55, r - 0.75); if (r === n - 1) { flat(G, c - 0.15, D - 0.62, c + 1.15, D - 0.12, '#B8623C', FINE); flat(G, c - 0.05, D - 0.52, c + 1.05, D - 0.22, null, 0.016); } else flat(G, c + 0.1, y, c + 0.9, y + 0.6, '#B8623C', FINE); }
    if (L.rail > 0) { for (let x = 0; x < L.cols; x += 2) { const it = DR.by['mod.railing']; at(G, x, D - 0.12, H => it.draw(H, {})); } }
  }
  const G0 = G => G; // (the floor pieces are drawn round their middle, a hair bigger, so that their edge lines fall outside the cut)
  // The lines of the courts, the pitch and the pool.
  function markings(G, L) {
    const c = L.cols, y0 = L.base === 'stadium' ? 2 : 1, y1 = L.base === 'stadium' ? L.n - 4 : L.n - 3, g = G.g, W = '#FFFAF0', my = (y0 + y1) / 2, mx = c / 2, P = (pts, w = 0.06, col = W, cl) => path(G, cl ? pts.concat([pts[0]]) : pts, w, col, 0, false), R = (a, b, d, e, w, col) => P([[a, b], [d, b], [d, e], [a, e]], w, col, true), arc = (x, y, r, a, b, w) => P(Array.from({ length: 25 }, (_, i) => { const t = a + (b - a) * i / 24; return [x + Math.cos(t) * r, y + Math.sin(t) * r]; }), w);
    void g;
    if (L.base === 'stadium' || L.base === 'futsal') {
      const a = 1, e = c - 1, k = L.base === 'stadium' ? 1 : 0.8; if (k === 1) for (const y of [1.33, 1.66, L.n - 3.66, L.n - 3.33]) P([[0, y], [c, y]], 0.035); R(a + 0.12, y0 + 0.12, e - 0.12, y1 - 0.12); P([[mx, y0 + 0.12], [mx, y1 - 0.12]]); arc(mx, my, 0.95 * k, 0, TAU); onTop(G, mx, my, 0.08, 0.08, W, 0, 0);
      for (const s of [0, 1]) { const X = v => (s ? e - 0.12 - v : a + 0.12 + v); P([[X(0), my - 1.3 * k], [X(1.7 * k), my - 1.3 * k], [X(1.7 * k), my + 1.3 * k], [X(0), my + 1.3 * k]]); P([[X(0), my - 0.75 * k], [X(0.7 * k), my - 0.75 * k], [X(0.7 * k), my + 0.75 * k], [X(0), my + 0.75 * k]]); }
    } else if (L.base === 'arena') {
      R(1.1, y0 + 0.1, c - 1.1, y1 - 0.1); P([[mx, y0 + 0.1], [mx, y1 - 0.1]]); onTop(G, mx, my, 0.9, 0.9, '#D86A45', 0, 0); arc(mx, my, 0.9, 0, TAU);
      for (const s of [0, 1]) { const X = v => (s ? c - 1.1 - v : 1.1 + v); patch(G, [[X(0), my - 0.8], [X(2.1), my - 0.8], [X(2.1), my + 0.8], [X(0), my + 0.8]], '#D86A45', 0); P([[X(0), my - 0.8], [X(2.1), my - 0.8], [X(2.1), my + 0.8], [X(0), my + 0.8]]); arc(X(2.1), my, 0.8, s ? TAU / 4 : -TAU / 4, s ? TAU * 0.75 : TAU / 4); P(Array.from({ length: 21 }, (_, i) => { const t = -1.35 + i * 0.135; return [X(0.4 + Math.cos(t) * 2.7), my + Math.sin(t) * 2.2]; })); }
    } else if (L.base === 'badminton' || L.base === 'tennis') {
      const t = L.base === 'tennis', a = t ? 1.6 : 2.6, e = c - a, h = t ? 2.1 : 1.5; R(a, my - h, e, my + h); P([[a, my - h * 0.78], [e, my - h * 0.78]]); P([[a, my + h * 0.78], [e, my + h * 0.78]]); for (const s of [-1, 1]) { const x = mx + s * (t ? 2.2 : 1.1); P([[x, my - h * 0.78], [x, my + h * 0.78]]); P([[mx, my], [x, my]]); if (!t) P([[x, my], [mx + s * (mx - a), my]]); }
    } else if (L.base === 'pool') {
      const a = 0.85, e = c - 0.35, p0 = 1.55, p1 = y1 + 0.35; flat(G, a - 0.12, p0 - 0.12, e + 0.12, p1 + 0.12, WHITE, FINE); flat(G, a, p0, e, p1, C.water || '#5CC0DC', FINE); patch(G, [[a, p0], [e, p0], [e, p0 + 0.16], [a, p0 + 0.16]], '#4A9DBA', 0);
      const n = 4, s = (p1 - p0) / n; for (let i = 0; i < n; i++) { P([[a + 0.4, p0 + (i + 0.5) * s], [e - 0.4, p0 + (i + 0.5) * s]], 0.07, '#4A9DBA'); if (i) for (let x = a + 0.1, j = 0; x < e - 0.15; x += 0.27, j++) flat(G, x, p0 + i * s - 0.05, x + 0.2, p0 + i * s + 0.05, j % 2 ? WHITE : C.tomato, 0.014, 0.02); } for (let i = 0; i < 40; i++) { const x = a + 0.3 + (hash(i * 7) % 1000) / 1000 * (e - a - 0.9), y = p0 + 0.2 + (hash(i * 13) % 1000) / 1000 * (p1 - p0 - 0.3); P([[x, y], [x + 0.14, y - 0.05], [x + 0.28, y]], 0.03, '#D8F2F7'); }
    }
  }
  // A goal at the end of the pitch, seen from the side: posts, bar and a see-through net.
  function goal(G, x, y, w, dir, h = 1.05) {
    const d = 0.55 * dir, a = y - w / 2, b = y + w / 2, g = G.g, net = (p, q, r, s, n, m) => { const L = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]; for (let i = 0; i <= n; i++) line(g, [L(p, q, i / n), L(s, r, i / n)], 0.014, 'rgba(255,255,255,.95)'); for (let i = 0; i <= m; i++) line(g, [L(p, s, i / m), L(q, r, i / m)], 0.014, 'rgba(255,255,255,.95)'); K.glass && K.glass(g, [p, q, r, s]); };
    const f = [G.p(x, a, 0), G.p(x, b, 0), G.p(x, b, h), G.p(x, a, h)], k = [G.p(x - d, a, 0), G.p(x - d, b, 0), G.p(x - d * 0.5, b, h), G.p(x - d * 0.5, a, h)]; net(k[3], k[2], k[1], k[0], 9, 5); net(f[3], k[3], k[0], f[0], 3, 5); net(f[2], k[2], k[1], f[1], 3, 5); net(f[3], f[2], k[2], k[3], 9, 2);
    bar(G, [x, a, 0], [x, a, h], 0.08, WHITE); bar(G, [x, a, h], [x, b, h], 0.08, WHITE); bar(G, [x, b, h], [x, b, 0], 0.08, WHITE);
  }
  function shell(G, L, plan, b, w) { // the slab, the floor, the two walls with their windows and pictures
    const g = G.g, c = L.cols, D = L.D, look = plan.look || {}, th = 0.14, sport = L.sport && L.base !== 'pool' && L.base !== 'arena' && L.base !== 'badminton', H = WALL;
    G.box(0, 0, -0.22, c, D, 0, '#B8895C'); floors(G, L, plan, b);
    const wallId = look.wall[0], main = RM.drawingOf(wallId) || DR.by['my.wall'], kit = RM.drawingOf(look.wallKitchen || wallId) || main, F = K.frame(g, G.e || DR.blind, 'R');
    const panel = (Q, it, u, slip) => { g.save(); clipTo(g, [[Q.p(u, 0, 0), Q.p(u + 1.01, 0, 0), Q.p(u + 1.01, 0, H), Q.p(u, 0, H)]]); const U = (u + slip >> 1 << 1) - slip, p = Q.p(U + 1, 0, H / 2); g.translate(p[0], p[1]); g.scale(1.03, 1.03); g.translate(-p[0], -p[1]); at(Q, U, 0, J => it.draw(J, {})); g.restore(); };
    // each piece twice, first moved one tile along, so that nothing shows through where two pieces meet
    for (const slip of [1, 0]) {
      for (let y = 0; y < Math.ceil(D); y++) { g.save(); clipTo(g, [[F.p(y, 0, 0), F.p(Math.min(D, y + 1.02), 0, 0), F.p(Math.min(D, y + 1.02), 0, H), F.p(y, 0, H)]]); panel(F, !plan.group && 'k'.includes(L.rows[Math.min(L.n - 2, y + 1)][0]) ? kit : main, y, slip); g.restore(); }
      for (let x = 0; x < c; x++) panel(G, 'FCKk'.includes(L.rows[1][x]) && !plan.group ? kit : main, x, slip);
    }
    line(g, [G.p(0, 0, 0), G.p(0, 0, H)], IN); line(g, [G.p(0, D, 0), G.p(0, 0, 0), G.p(c, 0, 0)], IN);
    G.box(-th, -th, H, c, 0, H + 0.08, '#D9A86C'); G.box(-th, 0, H, 0, D, H + 0.08, '#D9A86C'); // the tops of the walls
    G.wall('front', -th, 0, D, 0).rect(0, 0, th, H, mix('#D9A86C', WHITE, 0.12)); G.wall('side', -th, 0, c, 0).rect(0, 0, th, H, mix('#D9A86C', INK, 0.08));
    const hang = (Q, it, u, k = 1) => { const lift = liftOf(it), p = Q.p(u - it.w * k / 2, 0.01, lift + (k < 1 ? 0.1 : 0)), o = Q.p(0, 0, 0); g.save(); g.translate(p[0], p[1]); g.scale(k, k); g.translate(-o[0], -o[1]); if (Q.e && Q.e !== g) { Q.e.save(); Q.e.translate(p[0], p[1]); Q.e.scale(k, k); } it.draw(Q, {}); if (Q.e && Q.e !== g) Q.e.restore(); g.restore(); };
    const wins = []; for (let x = 0; x < c; x++) if (L.rows[0][x] === 'W') wins.push(x + 0.5);
    const taken = []; for (const a of L.walls) taken.push([a.cx - a.q.w / 2, a.cx + a.q.w / 2]);
    if (!sport && L.base !== 'cinema' && L.base !== 'stage') for (const x of wins) { const it = RM.drawingOf(look.window[(Math.round(x) * 7 + b.id) % look.window.length]); if (it && !taken.some(t => x + 0.6 > t[0] && x - 0.6 < t[1])) hang(G, it, Math.max(0.9, Math.min(c - 0.9, x))); }
    if (!sport && !['cinema', 'stage', 'gaming', 'bowling', 'karaoke'].includes(L.base)) for (const y of D > 7.5 ? [2.2, D - 2.2] : [D * 0.55]) { const it = RM.drawingOf(look.window[look.window.length - 1]); if (it) hang(F, it, y); }
    const labels = [], tall = L.solid.filter(p => p.y0 < 0.3 && p.h > 1.3);
    for (const a of L.walls) {
      const it = a.q, k = /photo_small|certificate|clock/.test(it.id) ? 1.05 : 1; let u = Math.max(it.w * k / 2 + 0.06, Math.min(c - it.w * k / 2 - 0.06, a.cx)); void tall;
      hang(G, it, u, k); const lift = liftOf(it), q = [[u - it.w / 2, lift], [u + it.w / 2, lift], [u + it.w / 2, lift + it.h], [u - it.w / 2, lift + it.h]].map(p => G.p(p[0], 0, p[1]));
      if (a.it.label) labels.push({ label: a.it.label, pts: q });
      if (a.it.paint && w) faces(G, u - it.w / 2 + 0.07, lift + 0.1, it.w - 0.14, it.h * 0.78 - 0.1, a.it.paint, w);
    }
    return labels;
  }
  const liftOf = it => (/scoreboard|clock/.test(it.id) ? Math.max(0, WALL - it.h - 0.05) : it.h < 1.45 ? 1.28 - it.h / 2 : 0);
  // The real people in a framed photo.
  function faces(G, u, v, w, h, ids, world) {
    const ppl = (Array.isArray(ids) ? ids : []).map(id => world.people[id]).filter(Boolean).slice(0, 4); if (!ppl.length) return;
    const W = front(G, u, u + w, 0.012, v), g = G.g; W.rect(0, 0, w, h, '#F6E2BC', FINE);
    ppl.forEach((p, i) => { const age = Math.min(LES.P.age(world, p), p.alive ? 200 : 70), o = LES.IsoPeople.figure(world, p, age, null, 'stand', 'front', false, null).o(), q = W.pt((i + 0.5) * w / ppl.length, 0), kid = age < 13, s = Math.min(0.42, h * 0.62, w / ppl.length * 0.95); const c = [W.pt(0.02, 0.02), W.pt(w - 0.02, 0.02), W.pt(w - 0.02, h - 0.02), W.pt(0.02, h - 0.02)]; g.save(); clipTo(g, [c]); g.translate(q[0], q[1] + s * (kid ? 0.75 : 1.15)); g.scale(s * 1.7, s * 1.7); K.person(g, Object.assign(o, { mood: undefined, mouth: undefined, eyes: 'happy' })); g.restore(); });
  }

  // ================= Drawing the room =================
  // Back to front: a stands before b when it is nearer in x or in y; for things that share ground, the middle decides.
  function sorted(l) {
    const n = l.length, out = [], st = new Int8Array(n), E = 0.03;
    const behind = (a, b) => { const p = a.x1 <= b.x0 + E || a.y1 <= b.y0 + E, q = b.x1 <= a.x0 + E || b.y1 <= a.y0 + E; return p !== q ? p : a.x0 + a.x1 + a.y0 + a.y1 < b.x0 + b.x1 + b.y0 + b.y1; };
    const visit = i => { if (st[i]) return; st[i] = 1; for (let j = 0; j < n; j++) if (j !== i && !st[j] && over2(l[j], l[i]) && behind(l[j], l[i])) visit(j); out.push(l[i]); };
    const idx = l.map((_, i) => i).sort((a, b) => l[a].x0 + l[a].x1 + l[a].y0 + l[a].y1 - l[b].x0 - l[b].x1 - l[b].y0 - l[b].y1); for (const i of idx) visit(i); return out;
  }
  const over2 = (a, b) => a.l < b.r && a.r > b.l; // only what can touch on screen matters
  const hull = (x, y, z, k, q) => { const P = (a, b, c) => [x + a * k - (y + b * k), (x + a * k + y + b * k) / 2 - z - c * k], [x0, y0, z0, x1, y1, z1] = q; return [P(x0, y0, z1), P(x1, y0, z1), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0), P(x0, y1, z1)]; };
  RM.dark = hr => (hr >= 22 || hr < 5 ? 0.55 : hr >= 19 ? (hr - 19) / 3 * 0.55 : hr < 6.5 ? (6.5 - hr) / 1.5 * 0.55 : 0);
  let uid = 0;
  RM.render = function (r, g, b, plan, sig, people, scene, t, now, more) {
    const w = r.w, cw = r.cv.width, ch = r.cv.height, hr = LES.Room.hour(t), sec = LES.U.reducedMotion() ? 0 : (now || 0) / 1000;
    const its = plan.items, end = its[its.length - 1]; let L = r._isoLay; // (a match adds its podium or table to a fresh plan every frame: the pieces themselves stay the same)
    if (!L || L.first !== its[0] || L.count !== its.length || L.last !== end.id) { L = RM.layout(plan); L.uid = ++uid; L.first = its[0]; L.count = its.length; L.last = end.id; r._isoLay = L; }
    const D = L.D, wide = L.cols + D + 0.7, high = (L.cols + D) / 2 + WALL + 1.0, P = r.pad || { l: 0, r: 0, t: 0, b: 0 }, pd = r.dpr || 1, u = Math.min((cw - (P.l + P.r) * pd) / wide, (ch - (P.t + P.b) * pd) / high), ox = (cw + (P.l - P.r) * pd - (L.cols - D) * u) / 2, oy = (ch + (P.t - P.b) * pd - ((L.cols + D) / 2 + 0.22 - WALL - 0.1) * u) / 2; // (in the part of the map that is not covered)
    const film = L.base === 'cinema' && LES.IsoFilm && L.walls.find(a => a.q.id === 'pub.cinema_screen'), dark = Math.max(film ? 0.42 : 0, RM.dark(hr)), night = dark > 0.03, lampOn = hr >= 19 || hr < 6.5, spr = r._spr, lv = LES.Iso.level(u / 16); spr.night = night; spr.cap = 44e6;
    // The floor and the walls.
    const key = `${b.id}|${sig}|${L.uid}|${u.toFixed(2)}|${cw}x${ch}|${Math.round(ox)}|${Math.round(oy)}`; let S = kept.get(key);
    if (!S || S.w !== w) {
      if (kept.size > 1) { const [k0, s0] = kept.entries().next().value; kept.delete(k0); s0.cv.width = 0; if (s0.li) s0.li.width = 0; }
      S = { cv: Object.assign(document.createElement('canvas'), { width: cw, height: ch }), w, labels: null, li: null }; const q = S.cv.getContext('2d'); q.fillStyle = '#EADBBB'; q.fillRect(0, 0, cw, ch); q.setTransform(u, 0, 0, u, ox, oy); q.glass = [];
      const li = S.li = Object.assign(document.createElement('canvas'), { width: Math.ceil(cw / 2), height: Math.ceil(ch / 2) }), e = li.getContext('2d'); e.setTransform(u / 2, 0, 0, u / 2, ox / 2, oy / 2);
      DR.cast = null; S.labels = shell(K.frame(q, e, 'L'), L, plan, b, w); kept.set(key, S);
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(S.cv, 0, 0);
    let li = null; if (night) { li = r._roomLi || (r._roomLi = document.createElement('canvas')); if (li.width !== S.li.width || li.height !== S.li.height) { li.width = S.li.width; li.height = S.li.height; } li = li.getContext('2d'); li.setTransform(1, 0, 0, 1, 0, 0); li.globalCompositeOperation = 'copy'; li.drawImage(S.li, 0, 0); li.globalCompositeOperation = 'source-over'; }
    if (film) { // the film on the screen (js/render/iso-film.js), on the slant of the wall; its light goes to the light layer too
      const it = film.q, x0 = Math.max(it.w / 2 + 0.06, Math.min(L.cols - it.w / 2 - 0.06, film.cx)) - it.w / 2 + 0.5, z1 = liftOf(it) + 1.92, pic = LES.IsoFilm.frame(sec);
      const lay = (c, k) => { c.setTransform(3 * u * k / pic.width, 1.5 * u * k / pic.width, 0, 1.48 * u * k / pic.height, (ox + (x0 - 0.13) * u) * k, (oy + ((x0 + 0.13) / 2 - z1) * u) * k); }; // (0.13: the front of the frame)
      g.save(); lay(g, 1); g.beginPath(); for (const [a, c] of [[7, 0], [pic.width - 7, 0], [pic.width, 70], [pic.width, pic.height], [0, pic.height], [0, 70]]) g.lineTo(a, c); g.clip(); g.drawImage(pic, 0, 0); g.restore(); // (the curtains hang over the top corners)
      if (li) { lay(li, 0.5); li.fillStyle = '#000'; li.fillRect(0, 0, pic.width, pic.height); li.globalAlpha = 0.4; li.drawImage(pic, 0, 0); li.globalAlpha = 1; li.setTransform(1, 0, 0, 1, 0, 0); const X = (ox + (x0 + 1.5 - 1.6) * u) / 2, Y = (oy + (x0 + 3.1) / 2 * u) / 2, R = 3.4 * u / 2, q = li.createRadialGradient(X, Y, 1, X, Y, R); q.addColorStop(0, 'rgba(190,214,255,.34)'); q.addColorStop(1, 'rgba(190,214,255,0)'); li.save(); li.translate(0, Y * 0.45); li.scale(1, 0.55); li.fillStyle = q; li.fillRect(X - R, Y - R, 2 * R, 2 * R); li.restore(); }
    }
    const put = (s, X, Y, z, k = 1) => { const sx = ox + (X - Y - s.ax * k) * u, sy = oy + ((X + Y) / 2 - z - s.ay * k) * u, W = s.w * k * u, H = s.h * k * u; g.drawImage(s.img, sx, sy, W, H); if (li && s.lit) li.drawImage(s.lit, sx / 2, sy / 2, W / 2, H / 2); return [sx, sy, W, H]; };
    const pic = (it, o, extra = '', draw) => spr.get(`rm|${it.id}|${extra}`, lv, DR.box(it, 'L'), draw || ((q, e) => { DR.cast = null; DR.draw(q, e, it, o || {}); }), true);
    // What stands in the room, and who.
    const list = [], sofaBusy = people.some(m => m.act === 'sofa'), cooking = people.some(m => m.kind === 'cook'), groups = new Map(), f3 = Math.floor(sec / 0.3) % 3, zOf = p => (L.stage && p.y0 < 3 ? 0.3 : 0);
    const thing = (x0, y0, x1, y1, h, draw) => { const a = { x0, y0, x1, y1, l: x0 - y1 - 0.4, r: x1 - y0 + 0.4, h, draw }; list.push(a); return a; };
    for (const p of L.pieces) {
      const z = zOf(p), it = p.q;
      const draw = () => {
        const tv = tvOn[p.id], fan = p.id === 'home.fan_standing' && people.length && hr > 9 && hr < 22;
        if (tv && sofaBusy) put(pic(it, null, 'tv' + f3, (q, e) => { DR.cast = null; DR.draw(q, e, it, {}); tvFlat(K.frame(q, e, 'L'), ...tv, f3); }), p.x0, p.y0, z, p.k);
        else if (fan) put(pic(it, null, 'on' + f3, (q, e) => standFan(K.frame(q, e, 'L'), 0.27, 0.27, 0, f3 * 0.7)), p.x0, p.y0, z, p.k);
        else put(pic(it, null, (p.it.lamp && !lampOn) || tv ? 'off' : '', (p.it.lamp && !lampOn) || tv ? (q, e) => { DR.cast = null; DR.draw(q, DR.blind, it, {}); void e; } : null), p.x0, p.y0, z, p.k);
        for (const s of p.subs) put(pic(s.q), s.x0, s.y0, s.z, s.k);
        const seated = groups.get(p); if (seated) { seated.sort((a, c) => a.s.x + a.s.y - c.s.x - c.s.y); for (const m of seated) m.draw(); }
        if (it.over) put(pic(it, null, 'over', (q, e) => it.over(K.frame(q, e, 'L'), {})), p.x0, p.y0, z, p.k);
        if (cooking && /stove|hob/.test(p.id)) { g.lineCap = 'round'; for (const a of [0.55, 0.75]) { const q = [ox + (p.x0 + a * p.k - p.y0 - 0.3 * p.k) * u, oy + ((p.x0 + a * p.k + p.y0 + 0.3 * p.k) / 2 - 1.12 * p.k) * u]; for (const [c, lw] of [['rgba(90,75,80,.55)', 0.075], ['#FFFFFF', 0.045]]) { g.strokeStyle = c; g.lineWidth = lw * u; g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(q[0] + Math.sin(i * 1.2 + sec * 3 + a * 9) * 0.05 * u, q[1] - i * 0.09 * u); g.stroke(); } } }
      };
      if (p.flat) p._d = draw; else thing(p.x0, p.y0, p.x1, p.yy, p.h, draw);
    }
    for (const p of L.pieces) if (p.flat) p._d();
    for (const [x0, y0, x1, y1, h] of L.parts) thing(x0, y0, x1, y1, h, () => { const s = spr.get(`rm|part|${(x1 - x0).toFixed(2)}|${(y1 - y0).toFixed(2)}`, lv, [-(y1 - y0) - 0.1, -h - 0.1, x1 - x0 + 0.1, (x1 - x0 + y1 - y0) / 2 + 0.1], q => { K.frame(q, null, 'L').box(0, 0, 0, x1 - x0, y1 - y0, h, '#D9A86C'); }, true); put(s, x0, y0, 0); });
    if (L.base === 'stadium' || L.base === 'futsal') { const y = L.base === 'stadium' ? (2 + L.n - 4) / 2 : (1 + L.n - 3) / 2, gw = L.base === 'stadium' ? 1.9 : 1.6; for (const [x, dir] of [[1.12, 1], [L.cols - 1.12, -1]]) thing(dir > 0 ? x - 0.55 : x, y - gw / 2, dir > 0 ? x : x + 0.55, y + gw / 2, 1.1, () => put(spr.get(`rm|goal|${gw}|${dir}`, lv, [-2.4, -1.9, 2.4, 1.6], q => goal(K.frame(q, null, 'L'), 0, 0, gw, dir), true), x, y, 0)); }
    const scr = r.screenPos = []; let me = null, made = 0;
    for (const m0 of people) {
      const m = m0.kind === 'play' && m0.act === 'cheer' ? Object.assign({}, m0, { kind: 'audience' }) : m0; // (the fans at a match sit in the seats)
      const age = LES.P.age(w, m.p), kid = age >= 3 && age < 13, baby = age < 3, s = RM.spot(L, m), fig = LES.IsoPeople.figure(w, m.p, age, m.outfit || null, 'stand', 'front', false, null), a = RM.person(m, s, kid, baby, null), kit = m.kind === 'play' && m.uniform && !m.outfit ? m.uniform : null;
      const k = `rp|${fig.key}|${kit ? kit.shirt : ''}|${a.key}`, box = a.box || [-1.5, -2.4, 1.5, 1];
      const draw = () => {
        const get = () => spr.get(k, lv, box, (q, e) => { const c = fig.o(); if (kit) { c.top = kit.shirt; c.bottom = kit.pants; if (c.topKind !== 'kurung') { c.bottomKind = 'shorts'; c.wear = undefined; c.trim = undefined; c.topKind = undefined; } } DR.cast = c; try { a.draw(K.frame(q, e, 'L')); } finally { DR.cast = null; } }, true);
        let s2 = spr.has(k, lv) || made < 6 || spr.near(k, lv) === null ? (spr.has(k, lv) || made++, get()) : spr.near(k, lv);
        const hide = s.hide && s.own; if (hide) { g.save(); for (const q of s.hide) { g.beginPath(); g.rect(0, 0, cw, ch); hull(s.own.x0, s.own.y0, zOf(s.own), s.own.k, q).forEach((p, i) => { const X = ox + p[0] * u, Y = oy + p[1] * u; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.closePath(); g.clip('evenodd'); } }
        if (m.kind !== 'bed' && s.how !== 'lie' && s.how !== 'cot' && s.how !== FAR && s.how !== NEAR && s.how !== 'back' && !s.z) { g.fillStyle = 'rgba(74,47,107,.24)'; g.beginPath(); g.ellipse(ox + (s.x - s.y + 0.06) * u, oy + (s.x + s.y) / 2 * u, 0.3 * u, 0.13 * u, 0, 0, TAU); g.fill(); }
        put(s2, s.x, s.y, s.z, 1); if (hide) g.restore();
      };
      const e = { s, draw }; if (s.own) { if (!groups.has(s.own)) groups.set(s.own, []); groups.get(s.own).push(e); } else thing(s.x - 0.2, s.y - 0.18, s.x + 0.2, s.y + 0.18, 1.5, draw);
      const X = (ox + (s.x - s.y) * u) / r.dpr, up = s.how === 'lie' || s.how === 'cot' ? 0.1 : baby ? 0.3 : kid ? 0.6 : 0.85, lieX = s.how === 'lie' ? (s.across ? 0.6 : -0.8) : 0, Y = (oy + ((s.x + s.y) / 2 - s.z - up + (s.how === 'lie' ? 0.5 : 0)) * u) / r.dpr;
      scr.push({ id: m.p.id, x: X + lieX * u / r.dpr, y: Y }); if (m.p.id === r.selectedId) me = { s, X: X * r.dpr, kid, baby, lie: s.how === 'lie' || s.how === 'cot' };
      if (m.act === 'baby') { const c = scene.find(q => q.act === 'held'); if (c) scr.push({ id: c.p.id, x: X, y: Y + 0.25 * u / r.dpr }); }
    }
    for (const a of sorted(list)) a.draw();
    if (L.stage) for (const s of [0, 1]) void s;
    // Evening and night: a cooler, darker room with the lamps and screens glowing.
    if (night) {
      g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgb(${Math.round(255 - 190 * dark)},${Math.round(255 - 170 * dark)},${Math.round(255 - 90 * dark)})`; g.fillRect(0, 0, cw, ch); g.globalCompositeOperation = 'lighter';
      g.globalAlpha = Math.min(1, dark * 1.6); g.drawImage(li.canvas, 0, 0, cw, ch); g.globalAlpha = 1;
      g.save(); g.beginPath(); [[0, 0, WALL], [L.cols, 0, WALL], [L.cols, 0, 0], [L.cols, D, 0], [0, D, 0], [0, D, WALL]].forEach(p => g.lineTo(ox + (p[0] - p[1]) * u, oy + ((p[0] + p[1]) / 2 - p[2]) * u)); g.closePath(); g.clip(); // (the light stays in the room)
      if (lampOn) { const glow = (x, y, z, R, k) => { const X = ox + (x - y) * u, Y = oy + ((x + y) / 2 - z) * u, q = g.createRadialGradient(X, Y, 1, X, Y, R * u); q.addColorStop(0, `rgba(255,196,110,${k * dark})`); q.addColorStop(1, 'rgba(255,196,110,0)'); g.fillStyle = q; g.fillRect(X - R * u, Y - R * u, R * 2 * u, R * 2 * u); }; for (const p of L.pieces) if (p.it.lamp) glow((p.x0 + p.x1) / 2, (p.y0 + p.yy) / 2, 1, 2.2, 0.8); if (!plan.group) glow(L.cols * 0.45, D * 0.72, 0.6, 5, 0.42); else glow(L.cols / 2, D / 2, 0.6, 8, 0.36); }
      g.restore();
      g.globalCompositeOperation = 'source-over';
    }
    if (me) { const s = me.s, z = me.lie ? s.z + 0.5 : s.z, top = oy + ((s.x + s.y) / 2 - z - (me.baby ? 0.8 : me.lie ? 0.5 : me.kid ? 1.25 : 1.75) + (me.lie ? 0.35 : 0)) * u, X = me.X + (me.lie ? 0.05 : 0) * u, k = Math.max(5 * r.dpr, 0.13 * u); if (!s.own) for (const [c, lw] of [[INK, 0.085], ['#FFD34D', 0.05]]) { g.strokeStyle = c; g.lineWidth = lw * u; g.beginPath(); g.ellipse(X, oy + ((s.x + s.y) / 2 - s.z) * u, 0.42 * u, 0.2 * u, 0, 0.25, Math.PI - 0.25); g.stroke(); } g.beginPath(); g.moveTo(X - k, top - k); g.lineTo(X + k, top - k); g.lineTo(X, top + k * 0.7); g.closePath(); g.fillStyle = '#FFD34D'; g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(1.5, 0.03 * u); g.lineJoin = 'round'; g.stroke(); }
    if (more > 0 && LES.IsoAir) { g.setTransform(r.dpr, 0, 0, r.dpr, 0, 0); LES.IsoAir.chip(g, (ox + (L.cols - 0.6) * u) / r.dpr, (oy + (L.cols / 2 - WALL - 0.7) * u) / r.dpr, `+${more}`, '#FFF6E3', INK, 13); g.setTransform(1, 0, 0, 1, 0, 0); }
    r.badges = []; r._roomRect = { ox: 0, oy: 0, k: 1 };
    r._roomLabels = S.labels.map(l => { const xs = l.pts.map(p => ox + p[0] * u), ys = l.pts.map(p => oy + p[1] * u), x = Math.min(...xs), y = Math.min(...ys); return { label: l.label, x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }; });
    for (const p of L.solid) for (const s of p.subs) if (s.it.label) r._roomLabels.push({ label: s.it.label, x: ox + (s.x0 - s.yy) * u, y: oy + ((s.x0 + s.y0) / 2 - s.z - s.h) * u, w: (s.x1 - s.x0 + s.yy - s.y0) * u, h: (s.h + 0.3) * u });
    r._roomIso = { ox, oy, u, L };
    return { scene, people };
  };
  // Over your own match: the ball, the score and the big word (room.js pixels: 16 to a tile).
  const BALL = { 'pub.basketball': 'basketball', 'pub.tennisball': 'tennisball', 'pub.pingpongball': 'pingpongball', 'pub.shuttlecock': 'shuttlecock' };
  RM.overlay = function (r, g, plan, ball, score, caption) {
    const { ox, oy, u } = r._roomIso, d = r.dpr; g.setTransform(1, 0, 0, 1, 0, 0);
    if (ball) {
      const z = ball.air || 0, x = ball.x / 16, y = (ball.y - 32 + z) / 16, X = ox + (x - y) * u, Y = oy + ((x + y) / 2 - z / 16) * u, n = BALL[ball.id], R = (n === 'tennisball' || n === 'pingpongball' ? 0.09 : n === 'shuttlecock' ? 0.12 : 0.16) * u;
      g.fillStyle = 'rgba(40,30,60,.25)'; g.beginPath(); g.ellipse(X, oy + (x + y) / 2 * u, R, R * 0.45, 0, 0, TAU); g.fill(); g.save(); g.setTransform(u, 0, 0, u, X, Y - R); const q = R / u;
      form(g, oval(0, 0, q, q, 16), n === 'basketball' ? C.mango : n === 'tennisball' ? '#D6E85A' : n === 'pingpongball' ? WHITE : WHITE, { w: 0.03, off: [-q * 0.2, -q * 0.2] }); if (n === 'basketball') { line(g, [[-q, 0], [q, 0]], 0.02); line(g, [[0, -q], [0, q]], 0.02); } else if (!n) for (const [a, c] of [[0, 0], [0.6, 0.35], [-0.6, 0.35], [0, -0.7]]) poly(g, oval(a * q, c * q, q * 0.24, q * 0.24), CHAR, 0); g.restore();
    }
    g.setTransform(d, 0, 0, d, 0, 0); const pb = r.pad ? r.pad.b : 0; if (score) LES.IsoAir.chip(g, r.midX, 22 + (r.pad ? r.pad.t : 0), score, '#FFF6E3', INK, 15); if (caption) LES.IsoAir.chip(g, r.midX, r.vh - 46 - pb, caption, '#FFD34D', INK, 18); g.setTransform(1, 0, 0, 1, 0, 0);
  };
  RM.clear = () => { kept.clear(); };
  void [DARK, OAK, wok, tones, trace, side];
})(globalThis.LES = globalThis.LES || {});
