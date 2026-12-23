// The base of the town view: the camera, where everyone is at each minute of the day (homes, streets, buses, work, queues, seats) and
// the crowds. js/render/iso.js builds the 2.5D view on it and draws everything (LES.Renderer is that view). Rendering only reads world
// state, it never changes it.
(function (LES) {
  'use strict';
  const C = LES.C, P = LES.P, U = LES.U;

  // Visual day timeline is real clock time: t = 0 is 06:00, t = 1 is 06:00 next day.
  // Fixed schedule (minutes after 06:00): slot A 08:00-15:12, slot B 15:12-22:24.
  LES.SLOT_A = 120; LES.SLOT_B = 552; LES.SLOT_END = 984;
  LES.clockAt = function (t) {
    const mins = Math.floor(((t * 1440) + 360) % 1440);
    return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
  };
  // Night = after 23:00 or before 06:00 (used for fast-forward and darkness).
  LES.isNight = t => t * 1440 >= 1020;
  // Travel speed in map pixels per simulated minute, by transport tier.
  LES.TRAVEL_SPEED = [64, 220, 290, 300];

  // How a person looks while doing an activity: 'city' = drives around town (value =
  // vehicle mode), 'area' = moves around the site, 'outside' = stands/sits outdoors,
  // 'inside' = inside the building (not drawn; the building shows a headcount).
  const CITY_JOBS = { rider: 1, delivery: 1, ehailing: 2, police: 4 };
  const AREA_JOBS = new Set(['construction', 'electrician', 'labour', 'running', 'sports', 'gym', 'pasar', 'promoter', 'park', 'futsal', 'golf', 'prison']);
  LES.motionOf = function (e, b) {
    if (!e) return 'inside';
    if (e.sub && CITY_JOBS[e.sub]) return 'city';
    if (e.sub && AREA_JOBS.has(e.sub)) return 'area';
    if (e.act === 'SOCIAL') return e.sub === 'mamak' || e.sub === 'hawker' ? 'outside' : 'inside';
    if (e.act === 'WORSHIP') return 'outside'; // the congregation gathers in the courtyard
    if (e.act === 'HOME' && /Playing/.test(e.label || '')) return 'outside';
    return 'inside';
  };

  const QUEUE_SUBS = new Set(['mall', 'cinema', 'bowling']);
  const SITE_JOBS = new Set(['construction', 'electrician', 'labour']); // work spread over the whole plot
  const TRAFFIC = ['#e63946', '#f1faee', '#457b9d', '#2b2d42', '#f4a261', '#8d99ae', '#ffd166'];
  LES.CROWD_CAP = 15; // most people drawn at one place; the rest show as a '+N' badge (review task 4)
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };

  class Renderer {
    constructor(canvas) {
      this.cv = canvas;
      this.ctx = canvas.getContext('2d');
      this.z = 1; this.cx = 0; this.cy = 0; this.vw = 1; this.vh = 1; this.dpr = 1;
      this.anim = new Map();
      this.screenPos = [];
      this.hoverId = -1; this.selectedId = -1; this.follow = false;
      this.richIds = [];
    }

    setWorld(w) {
      this.w = w; this.town = w.town;
      this.anim.clear();
      this.selectedBuilding = -1;
      this.buildStatic();
      this.resize();
      this.fit();
    }

    resize() {
      const r = this.cv.getBoundingClientRect();
      this.dpr = window.devicePixelRatio || 1;
      this.vw = Math.max(1, r.width); this.vh = Math.max(1, r.height);
      this.cv.width = Math.round(this.vw * this.dpr);
      this.cv.height = Math.round(this.vh * this.dpr);
      this.clampCam();
    }

    // The parts of the interface that lie over the map (js/ui/town.js sets this): what is centred goes to the middle of the rest.
    get midX() { const p = this.pad; return p ? (this.vw + p.l - p.r) / 2 : this.vw / 2; }
    get midY() { const p = this.pad; return p ? (this.vh + p.t - p.b) / 2 : this.vh / 2; }
    fitZoom() { const { W, H } = this.worldSize(); return Math.min(this.vw / W, this.vh / H); }
    zoomAt(sx, sy, factor) {
      const wx = this.cx + sx / this.z, wy = this.cy + sy / this.z;
      this.z = U.clamp(this.z * factor, this.fitZoom() * 0.9, 6);
      this.cx = wx - sx / this.z; this.cy = wy - sy / this.z;
      this.clampCam();
    }
    pan(dx, dy) { this.cx -= dx / this.z; this.cy -= dy / this.z; this.clampCam(); }
    centerOn(x, y, k) {
      const tx = x - this.midX / this.z, ty = y - this.midY / this.z;
      this.cx += (tx - this.cx) * (k || 1); this.cy += (ty - this.cy) * (k || 1);
      this.clampCam();
    }

    // Stable spot in front of a building for a given person.
    spot(bId, pid) {
      const b = this.town.buildings[bId] || this.town.buildings[this.town.byKind.welfare];
      const T = this.town.T, h = hash(pid * 7919 + bId);
      if (b.side === 'e') return { x: (b.x + b.w) * T + 3 + ((h >>> 9) % 5) * 2, y: b.y * T + 4 + (h % Math.max(6, b.h * T - 8)) }; // a door on the east wall (hand-designed maps)
      const span = Math.max(6, b.w * T - 8);
      const x = b.x * T + 4 + (h % span);
      const dy = 3 + ((h >>> 9) % 5) * 2;
      const y = b.doorBelow ? (b.y + b.h) * T + dy : b.y * T - dy + 6;
      return { x, y };
    }

    along(r, f) {
      if (!r.total) { const e = r.pts[r.pts.length - 1]; return { x: e.x, y: e.y, dx: 1, dy: 0 }; }
      let d = U.clamp(f, 0, 1) * r.total;
      for (let i = 0; i < r.lens.length; i++) {
        if (d <= r.lens[i]) {
          const a = r.pts[i], b = r.pts[i + 1], k = r.lens[i] ? d / r.lens[i] : 1;
          return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, dx: Math.sign(b.x - a.x), dy: Math.sign(b.y - a.y) };
        }
        d -= r.lens[i];
      }
      const e = r.pts[r.pts.length - 1];
      return { x: e.x, y: e.y, dx: 1, dy: 0 };
    }

    // Minute (since 06:00) when the next bus of a line reaches position pos at or after m.
    nextBus(line, pos, m) {
      const S = LES.BUS.speed, P = line.len / S;
      let best = Infinity, bus = 0;
      for (let k = 0; k < line.buses; k++) {
        let o = ((pos - k * line.len / line.buses) / S) % P;
        if (o < 0) o += P;
        const tt = o + Math.ceil((m - o) / P) * P;
        if (tt < best) { best = tt; bus = k; }
      }
      return { at: best, bus };
    }

    // Plan one trip (leaves at `depart`, or arrives by `arriveBy`). Returns timed segments.
    planTrip(p, fromB, toB, depart, arriveBy) {
      const a = this.spot(fromB, p.id), b = this.spot(toB, p.id);
      if (fromB === toB) return { segs: [], start: depart !== null ? depart : arriveBy, end: depart !== null ? depart : arriveBy };
      const tier = p.adult ? p.tiers.transport : 0;
      const segs = [];
      if (tier > 0 || !p.adult) {
        const r = this.route(p, a, b, fromB, toB, tier > 0 ? 7 : -19);
        const d = U.clamp(r.total / LES.TRAVEL_SPEED[tier], 2, 120);
        const t0 = depart !== null ? depart : arriveBy - d;
        segs.push({ kind: tier > 0 ? 'drive' : 'walk', r, t0, t1: t0 + d, mode: tier });
        return { segs, start: t0, end: t0 + d };
      }
      // Bus or walk: pick the best bus line, compare with walking all the way.
      const walkR = this.route(p, a, b, fromB, toB, -19);
      const walkT = walkR.total / LES.BUS.walkSpeed;
      let best = null;
      for (const line of this.town.busLines) {
        const near = pt => line.stops.reduce((bst, s) => { const d = Math.abs(s.pt.x - pt.x) + Math.abs(s.pt.y - pt.y); return d < bst.d ? { s, d } : bst; }, { s: null, d: Infinity });
        const s1 = near(a), s2 = near(b);
        if (!s1.s || !s2.s || s1.s === s2.s) continue;
        const ride = ((s2.s.pos - s1.s.pos) % line.len + line.len) % line.len;
        const est = (s1.d + s2.d) / LES.BUS.walkSpeed + ride / LES.BUS.speed + LES.BUS.headway / 2;
        if (!best || est < best.est) best = { line, s1: s1.s, s2: s2.s, ride, est, w1: s1.d, w2: s2.d };
      }
      if (!best || best.est > walkT - 3 || walkR.total < 300) {
        const d = U.clamp(walkT, 2, 120);
        const t0 = depart !== null ? depart : arriveBy - d;
        segs.push({ kind: 'walk', r: walkR, t0, t1: t0 + d, mode: 0 });
        return { segs, start: t0, end: t0 + d };
      }
      const { L1, L2, wait } = this.busLegs(a, b, best.s1, best.s2, fromB, toB);
      const w1 = U.clamp(L1.total / LES.BUS.walkSpeed, 1, 60), w2 = U.clamp(L2.total / LES.BUS.walkSpeed, 1, 60);
      const rideT = best.ride / LES.BUS.speed;
      let t0 = depart !== null ? depart : arriveBy - (w1 + rideT + w2 + LES.BUS.headway);
      const atStop = t0 + w1;
      const nb = this.nextBus(best.line, best.s1.pos, atStop);
      segs.push({ kind: 'walk', r: L1, t0, t1: atStop, mode: 0 });
      segs.push({ kind: 'wait', t0: atStop, t1: nb.at, pt: { x: wait.x + (p.id % 5) * 3, y: wait.y } });
      segs.push({ kind: 'ride', t0: nb.at, t1: nb.at + rideT, line: best.line, bus: nb.bus });
      segs.push({ kind: 'walk', r: L2, t0: nb.at + rideT, t1: nb.at + rideT + w2, mode: 0 });
      return { segs, start: t0, end: nb.at + rideT + w2 };
    }

    // Position of a person at visual time t (0..1 of the simulated day, 06:00 start).
    posOf(p, t, fast) {
      const home = p.homeId >= 0 ? p.homeId : this.town.byKind.welfare;
      const plan = p.plan;
      const tm = t * 1440;
      if (!plan || !plan.length) return { ...this.spot(home, p.id), hidden: true, inside: home, moving: false };
      const A = plan[0].loc >= 0 ? plan[0].loc : home;
      const B = plan[1] && plan[1].loc >= 0 ? plan[1].loc : A;
      if (fast) {
        if (tm < LES.SLOT_A - 30 || tm >= LES.SLOT_END) return { ...this.spot(home, p.id), hidden: true, inside: home };
        const slot = tm < LES.SLOT_B ? 0 : 1;
        return this.atPlace(p, slot ? B : A, plan[slot] || plan[0], tm, slot, true);
      }
      let an = this.anim.get(p.id);
      if (!an || an.day !== this.w.lastDay || an.A !== A || an.B !== B || an.H !== home) {
        const station = this.town.byKind.station;
        const from = p.arrivedDay === this.w.lastDay && station !== undefined ? station : home; // newcomers step off the train
        const t1 = this.planTrip(p, from, A, null, LES.SLOT_A);
        const t2 = this.planTrip(p, A, B, LES.SLOT_B, null);
        const t3 = this.planTrip(p, B, home, LES.SLOT_END, null);
        an = { day: this.w.lastDay, A, B, H: home, segs: [...t1.segs, ...t2.segs, ...t3.segs], t1, t2, t3 };
        this.anim.set(p.id, an);
      }
      for (const s of an.segs) {
        if (tm < s.t0 || tm >= s.t1) continue;
        if (s.kind === 'wait') return { x: s.pt.x, y: s.pt.y, moving: false, waiting: true };
        if (s.kind === 'ride') { const b = LES.busPointAt(s.line, tm * LES.BUS.speed + s.bus * s.line.len / s.line.buses); return { hidden: true, riding: s, x: b.x, y: b.y }; } // (on the bus: where the bus is)
        const q = this.along(s.r, (tm - s.t0) / Math.max(0.001, s.t1 - s.t0));
        return { x: q.x, y: q.y, dx: q.dx, dy: q.dy, moving: true, mode: s.kind === 'drive' ? s.mode : 0 };
      }
      if (tm < an.t1.start) return { ...this.spot(home, p.id), hidden: true, inside: home, moving: false };
      if (tm < LES.SLOT_B) return this.atPlace(p, A, plan[0], tm, 0);
      if (tm < LES.SLOT_END) return this.atPlace(p, B, plan[1] || plan[0], tm, 1);
      return { ...this.spot(home, p.id), hidden: true, inside: home, moving: false };
    }

    // Where someone is while doing their activity at building `loc`.
    atPlace(p, loc, e, tm, slot, fast) {
      const b = this.town.buildings[loc];
      const m = LES.motionOf(e, b);
      if (m === 'city') return this.cityLoop(p, loc, e, tm, slot);
      if (m === 'area') return this.wander(p, b, tm, e);
      if (m === 'outside') { const q = this.spot(loc, p.id); return { x: q.x, y: q.y, moving: false, at: loc, sit: e.act === 'SOCIAL', seat: e.act === 'SOCIAL' && !!b }; }
      // Some customers and job seekers queue at the door (clinics, malls, cinemas, bowling; by a fixed rule per person and day).
      if (b && (e.act === 'HEALTH' || e.act === 'APPLY' || QUEUE_SUBS.has(e.sub)) && hash(p.id * 13 + this.w.lastDay) % 5 === 0) {
        const T = this.town.T; // the line itself is laid out in arrange(): up to 8 places, the rest wait inside
        if (b.side === 'e') return { x: (b.x + b.w) * T + 9, y: b.y * T + b.h * T / 2 + 8, moving: false, at: loc, queue: true, face: 'front' };
        return { x: b.x * T + b.w * T / 2 + 8, y: b.doorBelow ? (b.y + b.h) * T + 9 : b.y * T - 1, moving: false, at: loc, queue: true, face: b.doorBelow ? 'back' : 'front' };
      }
      // Lunch (noon to 13:45) and the evening (18:15 to 21:30): some of the people inside step out in front of the door for a while,
      // so the streets fill when a town's streets do. The same people, at the place where they are; drawing only.
      if (b && !fast && this.outNow(p, loc, tm)) return this.stroll(p, b, tm);
      return { ...this.spot(loc, p.id), hidden: true, inside: loc, moving: false };
    }
    // Who is out for a breath of air now: by a fixed rule per person and day, in turns of 35 minutes; nobody in the rain or the haze.
    outNow(p, loc, tm) {
      const lunch = tm >= 360 && tm < 465, eve = tm >= 735 && tm < 930; if (!lunch && !eve) return false;
      const s = this.follow && this.roomOn && this.selectedId >= 0 ? this.w.people[this.selectedId] : null; // (nobody leaves the room you are looking into)
      if (p.id === this.selectedId || (this.w.player && this.w.player.id === p.id) || (s && (s.homeId === loc || (s.plan && s.plan.some(q => q && q.loc === loc)))) || LES.P.age(this.w, p) < 6) return false;
      const day = Math.max(0, this.w.lastDay), wx = LES.Ambience.weather(day).id; if (wx === 'rain' || wx === 'haze' || (p.inst && p.inst.kind)) return false;
      return hash(p.id * 41 + day * 13 + Math.floor((tm + p.id % 35) / 35) * 7) % 100 < (this.town.buildings[loc].home ? 20 : 40);
    }
    // A short walk: out of the door, along the pavement of the nearest street for up to nine tiles, and back within the turn.
    stroll(p, b, tm) {
      const T = this.town.T, h = hash(p.id * 97 + Math.floor((tm + p.id % 35) / 35)), S = this.town.real && this.town.real.designed && LES.TownMaps ? LES.TownMaps.out(this.town, b) : null, s = S && S.seg >= 0 ? this.town.real.segs[S.seg] : null;
      if (!s) return Object.assign(this.wander(p, Object.assign(Object.create(b), { kind: 'front' }), tm, null), { stroll: true }); // (the streets of older towns: up and down before the door)
      const u = ((tm + p.id % 35) / 35) % 1, end = S.pts[S.pts.length - 1], a0 = (s.h ? s.x : s.y) * T + 6, a1 = a0 + s.len * T - 12, from = s.h ? end.x : end.y, dir = h % 2 ? 1 : -1, room = dir > 0 ? a1 - from : from - a0, way = room > 3 * T ? dir : -dir;
      const far = Math.min((4 + (h >>> 3) % 6) * T, Math.max(0, way > 0 ? a1 - from : from - a0)), at = from + way * far * Math.sin(Math.PI * u), mid = (s.h ? s.y : s.x) * T + s.rw * T / 2, door = s.h ? b.door.y : b.door.x, side = door < mid ? -1 : 1, c = mid + side * (s.rw * T / 2 + (0.5 + (h >>> 9) % 3 * 0.18) * T), go = (u < 0.5 ? 1 : -1) * way;
      return { x: s.h ? at : c, y: s.h ? c : at, dx: s.h ? go : 0, dy: s.h ? 0 : go, moving: true, mode: 0, area: true, at: b.id, stroll: true };
    }

    // Moving around the site: laps of a track/park, criss-crossing a work site, or
    // pacing the frontage of a shop or market.
    wander(p, b, tm, e) {
      if (!b) return { x: 0, y: 0, hidden: true };
      const T = this.town.T, h = hash(p.id * 31 + b.id);
      const ph = (h % 1000) / 1000 * Math.PI * 2, sp = 0.035 + (h % 40) / 1000;
      const X = b.x * T, Y = b.y * T, W = b.w * T, H = b.h * T;
      let x, y, dx;
      if (b.kind === 'park' && e && e.act === 'SOCIAL' && (h >>> 11) % 3 === 0) { // a third of park visitors sit on a bench
        const n = Math.max(1, Math.floor((W - 24) / 14));
        return { x: X + 14 + ((h >>> 3) % n) * 14, y: Y + H - 24, moving: false, at: b.id, sit: true, bench: true }; // above the park's name sign
      }
      if (b.kind === 'construction' || b.kind === 'padi' || (e && SITE_JOBS.has(e.sub))) { // each worker has a patch of the plot
        const cols = Math.max(1, Math.floor((W - 12) / 12)), rows = Math.max(1, Math.floor((H - 16) / 10)), k = (h >>> 4) % (cols * rows);
        const a = tm * sp * 2 + ph;
        x = X + 12 + (k % cols) * 12 + 3 * Math.sin(a);
        y = Y + 15 + Math.floor(k / cols) * 10;
        return { x, y, dx: Math.sign(Math.cos(a)) || 1, dy: 0, moving: true, mode: 0, area: true, at: b.id };
      }
      if (b.kind === 'park' || b.kind === 'gym' || b.kind === 'futsal' || b.kind === 'golf') {
        const a = ph + tm * sp;
        x = X + W / 2 + (W / 2 - 7) * Math.cos(a);
        y = Y + H / 2 + (H / 2 - 9) * Math.sin(a) + 6;
        dx = -Math.sign(Math.sin(a)) || 1;
      } else if (b.kind === 'prison') { // pacing the exercise yard
        x = X + 84 + 40 * (0.5 + 0.48 * Math.sin(tm * sp * 0.5 + ph));
        y = Y + 22 + 40 * (0.5 + 0.45 * Math.sin(tm * sp * 0.37 + ph * 2));
        dx = Math.sign(Math.cos(tm * sp * 0.5 + ph)) || 1;
      } else {
        const front = this.spot(b.id, p.id);
        x = X + 4 + (W - 8) * (0.5 + 0.48 * Math.sin(tm * sp * 0.7 + ph));
        y = front.y;
        dx = Math.sign(Math.cos(tm * sp * 0.7 + ph)) || 1;
        if (b.side === 'e') return { x: front.x, y: Y + 4 + (H - 8) * (0.5 + 0.48 * Math.sin(tm * sp * 0.7 + ph)), dx: 0, dy: dx, moving: true, mode: 0, area: true, at: b.id };
      }
      return { x, y, dx, dy: 0, moving: true, mode: 0, area: true, at: b.id };
    }

    // Delivery riders and e-hailing drivers loop around town on the road network.
    cityLoop(p, loc, e, tm, slot) {
      const day = this.w.lastDay, key = p.id * 2 + slot;
      this.cityRoutes = this.cityRoutes || new Map();
      let c = this.cityRoutes.get(key);
      if (!c || c.day !== day || c.loc !== loc) {
        const bs = this.town.buildings, stops = [loc];
        for (let k = 0; k < 4; k++) stops.push(hash(p.id * 131 + day * 7 + k * 977 + slot) % bs.length);
        stops.push(loc);
        c = { day, loc, r: LES.polyline(this.drivePoints(stops, this.spot(loc, p.id))) };
        this.cityRoutes.set(key, c);
        if (this.cityRoutes.size > 4000) this.cityRoutes.clear();
      }
      const mode = e.sub === 'ehailing' ? Math.max(2, p.tiers.transport) : e.sub === 'police' ? 4 : 1;
      const start = slot ? LES.SLOT_B : LES.SLOT_A;
      const dist = Math.max(0, tm - start) * LES.TRAVEL_SPEED[Math.min(3, mode)] * 0.6;
      const q = this.along(c.r, c.r.total ? (dist % c.r.total) / c.r.total : 0);
      return { x: q.x, y: q.y, dx: q.dx, dy: q.dy, moving: true, mode };
    }

    // Everyone and everything that moves, with positions on the map at time t: people outdoors, buses, people leaving,
    // police patrols; and how many are inside each building.
    collect(t, fast, dots) {
      const w = this.w, tm = t * 1440, list = [], busLoad = new Map(), inside = new Map();
      for (const p of w.living) {
        if (!p.alive) continue;
        const pos = this.posOf(p, t, fast);
        if (pos.riding) { const k = `${pos.riding.line.id}|${pos.riding.bus}`; busLoad.set(k, (busLoad.get(k) || 0) + 1); }
        if (pos.inside !== undefined) inside.set(pos.inside, (inside.get(pos.inside) || 0) + 1);
        if (pos.hidden && (p.id !== this.selectedId || pos.riding)) continue;
        if (dots && pos.queue && p.id !== this.selectedId) continue; // queues are a close-up detail
        // One fixed shape for every person on the list (many shapes slow down the drawing loop).
        list.push({ p, x: pos.x, y: pos.y, dx: pos.dx, dy: pos.dy, moving: !!pos.moving, mode: pos.mode || 0, waiting: !!pos.waiting, leaving: false, at: pos.at, area: !!pos.area, sit: !!pos.sit, bench: !!pos.bench, seat: !!pos.seat, queue: !!pos.queue, face: pos.face, skip: false, gone: false });
      }
      if (!fast && tm > 20 && tm < 1050) {
        for (const line of this.town.busLines) for (let k = 0; k < line.buses; k++) {
          const at = tm * LES.BUS.speed + k * line.len / line.buses, pos = LES.busPointAt(line, at);
          list.push({ bus: true, line, k, x: pos.x, y: pos.y, load: busLoad.get(`${line.id}|${k}`) || 0, horiz: pos.dir !== 0, pos: at });
        }
      }
      if (!fast && this.town.byKind.station !== undefined) {
        const st = this.town.buildings[this.town.byKind.station];
        for (const d of w.departures || []) {
          if (d.day !== w.lastDay || d.home < 0) continue;
          const f = (tm - 480 - (d.id % 30)) / 90;
          if (f <= 0 || f >= 1) continue;
          const hb = this.town.buildings[d.home];
          const r = LES.polyline(this.leavePoints(hb, st));
          const q = this.along(r, f);
          list.push({ p: w.people[d.id], x: q.x, y: q.y, dx: q.dx, dy: q.dy, moving: true, mode: 0, leaving: true });
        }
      }
      if (!fast && w.crime && !w.gov && tm > 30 && tm < 1080) { // police patrols (with a government, real officers drive them)
        const st = this.town.byKind.police !== undefined ? this.town.byKind.police : this.town.byKind.depot;
        const n = Math.max(1, Math.round(w.counts.living / 150 * (LES.Crime.POLICE[w.cfg.police] || 1)));
        for (let k = 0; k < n && st !== undefined; k++) {
          const q = this.cityLoop({ id: 900000 + k, tiers: { transport: 2 } }, st, { sub: 'ehailing' }, tm, k % 2);
          list.push({ police: true, x: q.x, y: q.y, dx: q.dx, dy: q.dy });
        }
      }
      return { list, inside };
    }

    // What someone is doing at their place right now: standing there, or moving around a site while
    // doing it (workers on a building site keep their uniform). null when travelling or at home.
    activityAt(it, tm) {
      const p = it.p;
      if ((it.moving && !it.area) || it.waiting || !p.plan || tm < LES.SLOT_A || tm >= LES.SLOT_END) return null;
      return p.plan[tm < LES.SLOT_B ? 0 : 1] || null;
    }
    outfitOf(it, slotAct, festDay) {
      const p = it.p;
      if (p.inst && p.inst.kind === 'prison' && !it.leaving) return 'prisoner';
      return (slotAct && LES.Ambience.outfitFor(p, slotAct)) || LES.Ambience.eventOutfit(p, festDay) || LES.Ambience.festivalOutfit(p, festDay);
    }

    // Crowds and families (drawing only, review task 4). People at one place beyond LES.CROWD_CAP are
    // left out (the same ones every frame: lowest hash first; the selected person always stays) and
    // counted in a '+N' badge over the place. Children at the same place as a parent stand next to them.
    arrange(list, x0, y0, x1, y1) {
      const at = new Map(), parents = new Map();
      let kids = false;
      for (const it of list) {
        if (it.at === undefined || !it.p || it.x < x0 || it.x > x1 || it.y < y0 || it.y > y1) continue;
        let a = at.get(it.at);
        if (!a) at.set(it.at, a = []);
        a.push(it);
        if (it.p.adult) parents.set(it.p.id, it); else kids = true;
      }
      if (kids) for (const it of list) { // children beside a parent at the same place (parks, playing, the temple courtyard)
        if (!it.p || it.p.adult || it.at === undefined) continue;
        for (const pid of it.p.parents || []) {
          const q = parents.get(pid);
          if (!q || q.at !== it.at) continue;
          it.x = q.x + (it.p.id % 2 ? 7 : -7); it.y = q.y + 1;
          it.moving = q.moving && !q.sit; it.dx = q.dx; it.dy = q.dy; it.sit = false; it.bench = false; it.queue = false; it.seat = false; it.face = q.face;
          break;
        }
      }
      const badges = [], T = this.town.T, cap = LES.CROWD_CAP;
      for (const [bid, a0] of at) {
        // A queue at the door: one line of up to 8 (by a fixed order); the others are inside.
        const qs = a0.filter(it => it.queue);
        if (qs.length) {
          const b = this.town.buildings[bid], room = Math.max(1, Math.min(8, Math.floor(((b.side === 'e' ? b.h : b.w) * T / 2 - 12) / 7)));
          qs.sort((u, v) => hash(u.p.id * 13 + bid) - hash(v.p.id * 13 + bid));
          qs.forEach((it, i) => { if (i < room) { if (b.side === 'e') it.y += i * 7; else it.x += i * 7; } else if (it.p.id !== this.selectedId) it.gone = true; });
        }
        // Diners take the stall's seats (beside its tables); those without one are inside.
        const ds = a0.filter(it => it.seat);
        if (ds.length) {
          const seats = this.seatsOf(this.town.buildings[bid]);
          ds.sort((u, v) => hash(u.p.id * 17 + bid) - hash(v.p.id * 17 + bid));
          ds.forEach((it, i) => { if (i < seats.length) { it.x = seats[i].x; it.y = seats[i].y; } else if (it.p.id !== this.selectedId) it.gone = true; });
        }
        const a = qs.length || ds.length ? a0.filter(it => !it.gone) : a0;
        if (a.length <= cap) continue;
        a.sort((u, v) => hash(u.p.id * 31 + bid) - hash(v.p.id * 31 + bid));
        let shown = 0, n = 0;
        for (const it of a) {
          if (shown < cap || it.p.id === this.selectedId) shown++;
          else { it.skip = true; n++; }
        }
        const b = this.town.buildings[bid];
        if (b && n) badges.push({ bid, n, x: (b.x + b.w / 2) * T, y: b.y * T + 4 });
      }
      return badges;
    }
    // The '+N' badge under a screen point (its building id), or -1.
    pickBadge(sx, sy) {
      for (const h of this.badgeHits || []) if (sx >= h.x0 - 3 && sx <= h.x1 + 3 && sy >= h.y0 - 3 && sy <= h.y1 + 3) return h.bid;
      return -1;
    }
    // Zoomed out: light cosmetic traffic on the roads, more when more people are out. Cars follow
    // road pieces that exist, placed from the time of day and a fixed hash (never the simulation's dice).
    drawTraffic(g, list, tm) {
      if (tm < 20 || tm > 1080) return;
      let out = 0;
      for (let i = 0; i < list.length; i++) if (list[i].moving) out++;
      const town = this.town, T = town.T, n = Math.min(140, Math.round(out / 8));
      if (!this.cars || this.cars.town !== town) { // the possible cars, worked out once per town
        const cars = [], realPieces = town.real ? LES.roadPieces(town).pieces : null;
        for (let k = 0; k < 140; k++) {
          if (realPieces) { // Real town: cars on the road pieces, in their lane
            const h = hash(k * 7919 + 17), p = realPieces[(h >>> 8) % realPieces.length], dir = h & 2 ? 1 : -1, mid = (p.rw || 2) * T / 2;
            const horiz = p.h ? 1 : 0, x0 = p.h ? p.x : p.x + mid + (dir > 0 ? -7 : 6), y0 = p.h ? p.y + mid + (dir > 0 ? 6 : -7) : p.y, len = p.h ? p.w : p.h2;
            if (len > 8) cars.push({ horiz, dir, x0, y0, len, speed: (120 + (h >>> 4) % 120) * 0.2, off: h >>> 3, col: TRAFFIC[(h >>> 12) % TRAFFIC.length] });
            continue;
          }
          const h = hash(k * 7919 + 17), horiz = h & 1, dir = h & 2 ? 1 : -1;
          let x0, y0, len;
          if (horiz) {
            const jr = (h >>> 8) % town.rows, c = (h >>> 16) % town.cols;
            if (!LES.hasH(town, jr, c)) continue;
            x0 = c === 0 ? 0 : (town.roadsX[c - 1] + 1) * T; len = (town.roadsX[c] + 1) * T - x0; y0 = (town.roadsY[jr] + 1) * T + (dir > 0 ? 6 : -7);
          } else {
            const c = (h >>> 8) % town.cols, r = (h >>> 16) % town.rows;
            if (!LES.hasV(town, c, r)) continue;
            y0 = r === 0 ? 0 : (town.roadsY[r - 1] + 1) * T; len = (town.roadsY[r] + 1) * T - y0; x0 = (town.roadsX[c] + 1) * T + (dir > 0 ? -7 : 6);
          }
          if (len > 8) cars.push({ horiz, dir, x0, y0, len, speed: (120 + (h >>> 4) % 120) * 0.2, off: h >>> 3, col: TRAFFIC[(h >>> 12) % TRAFFIC.length] });
        }
        this.cars = { town, list: cars };
      }
      const cars = this.cars.list;
      for (let k = 0; k < n && k < cars.length; k++) {
        const c = cars[k], f = ((tm * c.speed + c.off) % c.len) / c.len, d = (c.dir > 0 ? f : 1 - f) * c.len;
        g.fillStyle = c.col;
        if (c.horiz) g.fillRect(c.x0 + d - 3, c.y0 - 1, 6, 3); else g.fillRect(c.x0 - 1, c.y0 + d - 3, 3, 6);
      }
    }

    // Day/night: a warm tint at dawn and dusk, then a blue multiply so lit windows and
    // street lamps (added on top by js/render/iso-air.js) glow against the dark.
    drawNight(g, t, fast) {
      if (fast) { // hours fly by: no day-night flicker, but a festival day keeps a steady evening glow (overnight report, Dec 2026)
        const fest = LES.Ambience.festival(this.w.lastDay < 0 ? 0 : this.w.lastDay);
        this.nightLevel = fest ? 0.55 : 0;
        if (!fest) return;
        const k = 0.62 * this.nightLevel, mix = (a, b) => Math.round(a + (b - a) * k);
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply';
        g.fillStyle = `rgb(${mix(255, 40)},${mix(255, 52)},${mix(255, 110)})`; g.fillRect(0, 0, this.cv.width, this.cv.height);
        g.globalCompositeOperation = 'source-over';
        return;
      }
      const hr = (t * 24 + 6) % 24, sun = LES.Ambience.sun(this.w.lastDay < 0 ? 0 : this.w.lastDay), rise = sun.rise, set = sun.set; // Malaysia: dusk 19:00-20:30, dawn 06:00-07:00
      let night = hr >= set + 0.75 || hr < rise - 0.5 ? 1 : hr >= set - 0.75 ? (hr - (set - 0.75)) / 1.5 : hr < rise + 0.5 ? 1 - (hr - (rise - 0.5)) : 0;
      this.nightLevel = night;
      const golden = hr >= set - 2.25 && hr < set + 0.25 ? Math.min(1, (hr - (set - 2.25)) / 1, (set + 0.25 - hr) / 0.8) : hr >= rise - 0.5 && hr < rise + 1 ? Math.min(1, (rise + 1 - hr) / 1.2) * 0.7 : 0;
      g.setTransform(1, 0, 0, 1, 0, 0);
      if (golden > 0) {
        g.globalCompositeOperation = 'soft-light';
        g.fillStyle = `rgba(255,150,60,${0.45 * golden})`;
        g.fillRect(0, 0, this.cv.width, this.cv.height);
        g.globalCompositeOperation = 'source-over';
      }
      if (night <= 0) return;
      if (['rain', 'snow'].includes(LES.Ambience.weather(this.w.lastDay < 0 ? 0 : this.w.lastDay).id)) night = Math.min(1, night + 0.1);
      const k = 0.62 * night, mix = (a, b) => Math.round(a + (b - a) * k);
      g.globalCompositeOperation = 'multiply';
      g.fillStyle = `rgb(${mix(255, 40)},${mix(255, 52)},${mix(255, 110)})`;
      g.fillRect(0, 0, this.cv.width, this.cv.height);
      g.globalCompositeOperation = 'source-over';
    }

    // Gang turf: graffiti tags on the blocks a gang controls (and a tint with the gang overlay).
    drawTurf(g, w) {
      const T = this.town.T;
      for (const gang of w.crime.gangs) {
        if (!gang.alive) continue;
        for (const i of gang.turf) {
          const bl = this.town.blocks[i];
          if (!bl) continue;
          const X = (bl.px !== undefined ? bl.px : bl.x) * T, Y = (bl.py !== undefined ? bl.py : bl.y) * T, W = (bl.pw || 14) * T, H = (bl.ph || 11) * T;
          if (this.overlay === 'gangs') { g.fillStyle = gang.colour + '33'; g.fillRect(X, Y, W, H); g.strokeStyle = gang.colour; g.lineWidth = 2; g.strokeRect(X + 1, Y + 1, W - 2, H - 2); }
          for (let k = 0; k < 4; k++) {
            const hx = X + 6 + (hash(i * 31 + k) % Math.max(1, W - 24)), hy = Y + 4 + (hash(i * 17 + k * 7) % Math.max(1, H - 12));
            g.fillStyle = gang.colour; g.fillRect(hx, hy, 8, 2); g.fillRect(hx + 2, hy + 2, 2, 3); g.fillRect(hx + 6, hy + 2, 3, 2);
            g.fillStyle = '#1b1b1b'; g.fillRect(hx + 9, hy, 2, 2);
          }
        }
      }
    }

    pick(sx, sy) {
      let best = -1, bd = 14 * 14;
      for (const q of this.screenPos) {
        const d = (q.x - sx) ** 2 + (q.y - sy) ** 2;
        if (d < bd) { bd = d; best = q.id; }
      }
      return best;
    }
  }

  LES.polyline = function (pts) {
    let total = 0;
    const lens = [];
    for (let i = 1; i < pts.length; i++) { const l = Math.abs(pts[i].x - pts[i - 1].x) + Math.abs(pts[i].y - pts[i - 1].y); lens.push(l); total += l; }
    return { pts, lens, total };
  };

  LES.Renderer = Renderer;
})(globalThis.LES = globalThis.LES || {});
