// The map of several towns (🗺 Region in the date card, or scroll out past the whole town): the towns themselves in the 2.5D
// drawings (LES.Iso.picture), set in one tilted countryside and joined by the railway and the highway. Live on top: commuters on
// the highway, arrows for households that moved in the last year, gang turf in each gang's colour (so you can watch a gang
// spread), flood water, monsoon rain, infections in the Pandemic scenario, and a label beside each town. Click a town to open it.
// Places are worked out on the flat map of LES.RegionMap (x to the right, y down) and tilted only for the screen.
(function (LES) {
  'use strict';
  const RM = LES.RegionMap, INK = '#3B2A1D', TAU = Math.PI * 2, T = (k, p) => LES.I18n.t(k, p);
  const tilt = (x, y) => [x - y, (x + y) / 2], flat = (X, Y) => ({ x: Y + X / 2, y: Y - X / 2 });
  // The countryside through the year: grass, fields, leaves.
  const LAND = {
    green: ['#A9D67C', ['#BFE08F', '#98CB6B', '#D9DE8C', '#8FC46A', '#CFE7A0'], ['#4F9A4C', '#6CB85A']], spring: ['#A9D67C', ['#BFE08F', '#98CB6B', '#D9DE8C', '#8FC46A', '#CFE7A0'], ['#5FAE58', '#F2B8CF']],
    autumn: ['#C3C873', ['#D3CC82', '#B4B862', '#E0C27A', '#BFA65C', '#CFC98E'], ['#C9803A', '#E0A045']], winter: ['#B6C290', ['#C2CB9E', '#A6B480', '#CFC9A0', '#AEB68A', '#BEC59C'], ['#8C8468', '#A39A78']], snow: ['#EAF0F3', ['#F5F8FA', '#DDE6EB', '#EDEFE6', '#D5E0E6', '#F8FAFB'], ['#7E8F86', '#DCE6EA']],
  };

  class RegionView {
    constructor(renderer) {
      this.r = renderer;
      this.pics = new WeakMap(); // town -> { key, img, head }
      this.L = null; this.bg = null; this.bgKey = '';
      this.cam = { z: 1, ox: 0, oy: 0 };
      this.hover = -1;
    }
    free() {
      if (window.innerWidth <= 760 || (window.innerWidth <= 1100 && window.innerHeight > window.innerWidth)) { // a phone: between the date card and the sheet (or the time bar)
        const now = performance.now(); if (this.ph && now - this.phAt < 250) return this.ph;
        const box = q => { const e = document.querySelector(q), b = e && e.getBoundingClientRect(); return b && b.height ? b : null; }, d = box('.tb-left'), bar = box('#topbar .tb-mid') || box('#speed'), side = box('#sec-head'), H = this.r.vh, tops = [side, bar, box('#me')].filter(b => b && b.top > H * 0.35).map(b => b.top - 14), t = d ? d.bottom + 8 : 60;
        this.phAt = now; return this.ph = { x: 8, y: t, w: this.r.vw - 16, h: Math.max(120, Math.min(H - 20, ...tops) - t) };
      }
      const r = this.r, P = r.pad || { l: 0, r: 0, t: 0, b: 0 }, l = P.cards ? P.cards + 24 : 12, R = P.r + (P.cards ? 62 : 12); return { x: l, y: P.t + 14, w: Math.max(120, r.vw - l - R), h: Math.max(120, r.vh - P.t - P.b - 28) };
    }

    // Which arrangement is drawn biggest in the free part of the window, and the camera for it.
    layout(region) {
      const key = `${region.base.seed}|${region.towns.map(w => `${w.town.W}x${w.town.H}`).join(',')}`;
      if (this.Lfor !== region || this.key !== key) { this.opts = RM.options(region, true).map(L => Object.assign(L, { box: RegionView.bounds(L) })); this.Lfor = region; this.key = key; }
      const f = this.free(), z = L => Math.min(f.w / (L.box.x1 - L.box.x0), f.h / (L.box.y1 - L.box.y0));
      const L = this.opts.reduce((a, b) => (z(b) > z(a) * 1.02 ? b : a)); this.L = L;
      const k = z(L); this.cam = { z: k, ox: f.x + (f.w - (L.box.x1 + L.box.x0) * k) / 2, oy: f.y + (f.h - (L.box.y1 + L.box.y0) * k) / 2 };
      return L;
    }
    static bounds(L) { // of the tilted towns, with the highway and room for the tallest buildings
      const q = []; for (const b of L.towns) q.push(tilt(b.x, b.y), tilt(b.x + b.w, b.y), tilt(b.x, b.y + b.h), tilt(b.x + b.w, b.y + b.h)); for (const [a, b, c, d] of L.roads) q.push(tilt(a, b), tilt(c, d));
      return { x0: Math.min(...q.map(p => p[0])) - 14, x1: Math.max(...q.map(p => p[0])) + 14, y0: Math.min(...q.map(p => p[1])) - 24, y1: Math.max(...q.map(p => p[1])) + 14 };
    }
    fit() { /* (the camera is worked out with the layout) */ }
    toWorld(sx, sy) { const c = this.cam; return flat((sx - c.ox) / c.z, (sy - c.oy) / c.z); }
    toScreen(x, y) { const c = this.cam, q = tilt(x, y); return [c.ox + q[0] * c.z, c.oy + q[1] * c.z]; }
    pick(region, sx, sy) { const L = this.layout(region), p = this.toWorld(sx, sy); return RM.hit(L, p.x, p.y); }

    season() { const A = LES.Ambience, day = Math.max(0, this.day || 0); return A.snowCover(day) > 0 ? 'snow' : LAND[A.season(day)] ? A.season(day) : 'green'; }
    // The picture of one town; made one town at a time, so the first look does not wait for all of them.
    picture(w, width) {
      const px = Math.max(64, Math.round(width / 40) * 40), key = `${w.townVersion}|${w.town.buildings.length}|${px}|${this.season()}`, hit = this.pics.get(w.town);
      if (hit && hit.key === key) return hit;
      if (this.made || !LES.Iso || !LES.Iso.picture) return hit || null;
      this.made = true; const p = LES.Iso.picture(w, px); p.key = key; this.pics.set(w.town, p); return p;
    }
    path(g, pts) { g.beginPath(); pts.forEach((p, i) => { const q = this.toScreen(p[0], p[1]); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); }
    plate(g, x, y, w, h) { this.path(g, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); g.closePath(); }

    // Fields, trees, the railway and the highway: painted once for a window size and a season.
    background(region, L, dpr) {
      const r = this.r, c = this.cam, se = this.season(), key = [region.base.seed, L.mode, r.vw, r.vh, dpr, c.z.toFixed(4), c.ox | 0, c.oy | 0, se].join('|');
      if (this.bg && this.bgKey === key) return this.bg;
      const cv = this.bg = document.createElement('canvas'), g = cv.getContext('2d'), [grass, crops, leaf] = LAND[se], R = new LES.RNG(`${region.base.seed}|regionfields`); this.bgKey = key;
      cv.width = Math.round(r.vw * dpr); cv.height = Math.round(r.vh * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.lineJoin = 'round'; g.lineCap = 'round';
      g.fillStyle = grass; g.fillRect(0, 0, r.vw, r.vh);
      const corners = [[0, 0], [r.vw, 0], [0, r.vh], [r.vw, r.vh]].map(p => this.toWorld(p[0], p[1])), C = 96, x0 = Math.floor(Math.min(...corners.map(p => p.x)) / C) - 1, x1 = Math.max(...corners.map(p => p.x)) / C, y0 = Math.floor(Math.min(...corners.map(p => p.y)) / C) - 1, y1 = Math.max(...corners.map(p => p.y)) / C;
      const lines = [...L.roads, ...L.rail], free = (x, y, m) => !L.towns.some(b => x > b.x - m && x < b.x + b.w + m && y > b.y - m && y < b.y + b.h + m) && !lines.some(([a, b, d, e]) => x > Math.min(a, d) - m && x < Math.max(a, d) + m && y > Math.min(b, e) - m && y < Math.max(b, e) + m);
      const trees = [];
      for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) {
        const u = R.next(), k = R.int(0, 4), x = i * C + 5, y = j * C + 5, w = C - 10, h = C - 10, n = R.int(2, 5), at = Array.from({ length: n }, () => [R.next(), R.next(), R.next()]);
        if (u < 0.62) { // a field, some with rows
          this.plate(g, x, y, w, h); g.fillStyle = crops[k]; g.fill(); g.strokeStyle = 'rgba(59,42,29,.22)'; g.lineWidth = 1; g.stroke();
          if (k !== 1) { g.strokeStyle = 'rgba(59,42,29,.10)'; g.lineWidth = Math.max(1, 3 * c.z); for (let q = 12; q < w; q += 12) { this.path(g, k % 2 ? [[x + q, y + 5], [x + q, y + h - 5]] : [[x + 5, y + q], [x + w - 5, y + q]]); g.stroke(); } }
        }
        if (u > 0.5) for (const a of at) trees.push([i * C + a[0] * C, j * C + a[1] * C, 0.8 + a[2] * 0.5, a[2] > 0.6 ? 1 : 0]);
        else trees.push([x, y, 0.8, 0]);
      }
      const way = (segs, w, col) => { g.strokeStyle = col; g.lineWidth = Math.max(1, w * c.z); g.beginPath(); for (const [a, b, d, e] of segs) { const p = this.toScreen(a, b), q = this.toScreen(d, e); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); } g.stroke(); };
      way(L.rail, 9, INK); way(L.rail, 7, '#C9B493'); g.setLineDash([Math.max(1, 2 * c.z), Math.max(3, 6 * c.z)]); g.lineCap = 'butt'; way(L.rail, 6, '#7A5A40'); g.setLineDash([]); way(L.rail, 1.6, '#5B616B');
      g.lineCap = 'round'; way(L.roads, 17, INK); way(L.roads, 14.5, '#FFF3DC'); way(L.roads, 11.5, '#666C75'); g.lineCap = 'butt'; g.setLineDash([Math.max(3, 7 * c.z), Math.max(3, 8 * c.z)]); way(L.roads, 1.4, '#FFF3DC'); g.setLineDash([]);
      const some = Math.min(1, c.z / 0.5); // (small towns on a phone: fewer trees)
      for (const [x, y, s, alt] of trees.filter((t, i) => (i * 7919 % 100) / 100 < some && free(t[0], t[1], 16)).sort((a, b) => a[0] + a[1] - b[0] - b[1])) {
        const [X, Y] = this.toScreen(x, y), q = Math.max(2.4, 8.5 * s * c.z);
        g.fillStyle = 'rgba(74,47,107,.2)'; g.beginPath(); g.ellipse(X + q * 0.5, Y, q, q * 0.45, 0, 0, TAU); g.fill();
        g.strokeStyle = INK; g.lineWidth = Math.max(0.8, q * 0.14); g.fillStyle = '#A9714B'; g.fillRect(X - q * 0.14, Y - q * 0.7, q * 0.28, q * 0.7);
        g.fillStyle = leaf[alt]; g.beginPath(); g.arc(X, Y - q * 1.35, q * 0.9, 0, TAU); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.arc(X - q * 0.3, Y - q * 1.65, q * 0.32, 0, TAU); g.fill();
      }
      return cv;
    }

    draw(app, now) {
      const region = app.region, r = this.r, g = r.ctx, dpr = r.dpr, S = RM.S, day = this.day = Math.max(0, region.lead.lastDay), L = this.layout(region), c = this.cam, t = LES.U.reducedMotion && LES.U.reducedMotion() ? 0 : now / 1000;
      this.made = false; this.look();
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.imageSmoothingEnabled = true;
      g.drawImage(this.background(region, L, dpr), 0, 0);
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.lineJoin = 'round';
      for (const b of L.towns.slice().sort((p, q) => p.x + p.y - q.x - q.y)) {
        const w = region.towns[b.i], town = w.town, wide = (b.w + b.h) * c.z, pic = this.picture(w, wide * dpr), [lx] = this.toScreen(b.x, b.y + b.h), [, ty] = this.toScreen(b.x, b.y);
        const shown = w === app.world, hov = this.hover === b.i;
        this.plate(g, b.x - 4, b.y - 4, b.w + 8, b.h + 8); g.strokeStyle = INK; g.lineWidth = shown || hov ? 7 : 3; g.stroke(); g.fillStyle = '#8FCF5F'; g.fill();
        if (shown || hov) { g.strokeStyle = shown ? '#FFC94D' : '#FFFFFF'; g.lineWidth = 4; g.stroke(); }
        if (pic) { const k = wide / pic.img.width; g.drawImage(pic.img, lx, ty - pic.head * k, wide, pic.img.height * k); }
        else for (const q of town.blocks) { const p = RM.plot(q); this.plate(g, b.x + p.x * S, b.y + p.y * S, p.w * S, p.h * S); g.fillStyle = RM.colour(q); g.globalAlpha = 0.45; g.fill(); g.globalAlpha = 1; } // (its picture comes within a moment)
        const cell = (i, m = 0) => { const bl = town.blocks[i]; if (!bl) return false; const p = RM.plot(bl); this.plate(g, b.x + p.x * S + m, b.y + p.y * S + m, p.w * S - 2 * m, p.h * S - 2 * m); return true; };
        if (w.gov && w.gov.flood && w.day < w.gov.flood.until) { g.fillStyle = 'rgba(78,160,214,.62)'; for (const i of w.gov.flood.blocks) if (cell(i)) g.fill(); }
        if (w.crime) for (const gang of w.crime.gangs) { // gang turf in the gang's colour (chapters share it)
          if (!gang.alive) continue;
          for (const i of gang.turf) if (cell(i, 1)) { g.globalAlpha = 0.45; g.fillStyle = gang.colour; g.fill(); g.globalAlpha = 1; g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; g.stroke(); g.strokeStyle = gang.colour; g.lineWidth = 1.6; g.stroke(); }
        }
      }
      // Commuters on the highway (each dot about one commuter, up to 30 per route).
      region.towns.forEach((w, a) => {
        const by = new Map();
        for (const p of w.living) if (p.alive && p.job && p.job.commuteTo !== undefined) by.set(p.job.commuteTo, (by.get(p.job.commuteTo) || 0) + 1);
        for (const [bb, n] of by) {
          if (!L.towns[bb]) continue;
          const route = RM.route(L, a, bb), back = route.slice().reverse(), k = Math.min(30, n), q = Math.max(2.2, 3.4 * c.z);
          for (let i = 0; i < k; i++) {
            const pt = RM.along(i % 2 ? back : route, (t / 9 + i / k) % 1), p = this.toScreen(pt.x, pt.y);
            g.beginPath(); g.arc(p[0], p[1], q, 0, TAU); g.fillStyle = i % 2 ? '#FFC94D' : '#FFFFFF'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1; g.stroke();
          }
        }
      });
      // Households that moved between towns in the last year: a curved arrow per direction.
      const pairs = new Map();
      for (const m of region.moves) if (day - m.day < 365) { const k = `${m.from}>${m.to}`; pairs.set(k, (pairs.get(k) || 0) + m.n); }
      g.textAlign = 'center'; g.lineCap = 'round';
      for (const [k, n] of pairs) {
        const [a, bb] = k.split('>').map(Number), A = L.towns[a], B = L.towns[bb];
        if (!A || !B) continue;
        const [ax, ay] = this.toScreen(A.x + A.w / 2, A.y + A.h / 2), [bx, by] = this.toScreen(B.x + B.w / 2, B.y + B.h / 2), dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1;
        const off = (a < bb ? 1 : -1) * 0.18 * len, mx = (ax + bx) / 2 - dy / len * off, my = (ay + by) / 2 + dx / len * off;
        const q = f => ({ x: (1 - f) * (1 - f) * ax + 2 * f * (1 - f) * mx + f * f * bx, y: (1 - f) * (1 - f) * ay + 2 * f * (1 - f) * my + f * f * by });
        const w0 = Math.min(7, 2 + 1.2 * Math.log2(1 + n)), tip = q(0.78), pre = q(0.72), ang = Math.atan2(tip.y - pre.y, tip.x - pre.x), hs = 8 + w0, col = a < bb ? '#FFFFFF' : '#FFE08A';
        const bow = () => { g.beginPath(); for (let f = 0.25; f <= 0.751; f += 0.02) { const p = q(f); g.lineTo(p.x, p.y); } }, head = () => { g.beginPath(); g.moveTo(tip.x + Math.cos(ang) * hs * 0.6, tip.y + Math.sin(ang) * hs * 0.6); for (const s of [2.5, -2.5]) g.lineTo(tip.x + Math.cos(ang + s) * hs, tip.y + Math.sin(ang + s) * hs); g.closePath(); };
        g.strokeStyle = INK; g.lineWidth = w0 + 2.6; bow(); g.stroke(); g.lineWidth = 2.6; head(); g.stroke(); g.strokeStyle = col; g.lineWidth = w0; bow(); g.stroke(); g.fillStyle = col; head(); g.fill();
        const lp = q(0.5); g.font = `700 13px ${this.C.font}`; g.lineWidth = 3.4; g.strokeStyle = INK; g.strokeText(`${n}`, lp.x, lp.y - 8); g.fillStyle = '#FFFFFF'; g.fillText(`${n}`, lp.x, lp.y - 8);
      }
      const wx = LES.Ambience.weather(day);
      if (wx.id === 'rain') {
        g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 1.2; g.beginPath();
        for (let i = 0; i < 160; i++) { const x = ((i * 97 + t * 220) % (r.vw + 60)) - 30, y = ((i * 57 + t * 480) % (r.vh + 40)) - 20; g.moveTo(x, y); g.lineTo(x - 4, y + 11); }
        g.stroke();
      }
      g.textAlign = 'left'; g.lineCap = 'butt';
      this.drawLegend(g); this.drawLabels(g, app, L);
    }

    // The labels wear the colours of the chosen design.
    look() {
      const k = [document.documentElement.dataset.design, document.documentElement.dataset.theme, document.documentElement.dataset.size, LES.I18n.lang()].join('|'); if (this.C && this.C.k === k) return;
      const s = getComputedStyle(document.documentElement), v = (n, d) => (s.getPropertyValue(n) || '').trim() || d, big = document.documentElement.dataset.size === 'large' ? 1.15 : 1;
      this.C = { k, pn: v('--pn', '#FAF7EE'), tx: v('--tx', '#26241D'), mu: v('--mu', '#5F5949'), edge: v('--edge', '#54503F'), at: v('--at', '#1F5145'), font: v('--bf', 'system-ui, sans-serif'), head: v('--hd', 'Georgia, serif'), big };
    }
    card(g, x, y, w, h) { const C = this.C; g.fillStyle = 'rgba(20,18,12,.22)'; g.fillRect(x + 1, y + 3, w, h); g.fillStyle = C.pn; g.fillRect(x, y, w, h); g.strokeStyle = C.edge; g.lineWidth = 1.2; g.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); }

    // One label per town, beside it where there is room (right, above, left, below), otherwise at its top corner.
    drawLabels(g, app, L) {
      const region = app.region, r = this.r, C = this.C, f = this.free(), placed = this.key0 ? [this.key0] : [], hits = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
      const over = (q, b) => { // does a card cover a (tilted) town?
        for (let i = 0; i <= 6; i++) for (let j = 0; j <= 3; j++) { const p = this.toWorld(q.x + q.w * i / 6, q.y + q.h * j / 3); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) return true; }
        return false;
      };
      const F1 = `600 ${15 * C.big}px ${C.head}`, F2 = `400 ${12.5 * C.big}px ${C.font}`, lead = 17 * C.big;
      for (const b of L.towns) {
        const w = region.towns[b.i], h = w.history[w.history.length - 1] || {}, lines = [LES.townName(w), T('rv.people', { n: LES.U.num ? LES.U.num(w.counts.living) : w.counts.living })];
        if (h.unemployed !== undefined) lines[1] += ` · ${T('rv.jobless', { p: (h.unemployed / Math.max(1, h.unemployed + h.employed + h.owners) * 100).toFixed(1) })}`;
        if (w.crime) { const gc = LES.Crime.gangCount(w); lines.push(T('rv.crime', { n: LES.Crime.rates(w).index > 10000 ? T('cr.over', { n: '10,000' }) : Math.round(LES.Crime.rates(w).index) }) + (gc.live ? ` · ${T('rv.gangs', { n: gc.live })}` : '') + (gc.chapters ? ` · ${T('rv.chapters', { n: gc.chapters })}` : '')); }
        if (w.scn && !w.scn.over && w.scn.infected) lines.push(`🦠 ${T('rv.ill', { n: w.scn.infected })}`);
        if (f.h < 280) lines.length = 1; // (a phone with the sheet half open: the names only)
        const lw = Math.max(...lines.map((s, i) => { g.font = i ? F2 : F1; return g.measureText(s).width; })) + 22, lh = 14 + lines.length * lead;
        const top = this.toScreen(b.x, b.y), right = this.toScreen(b.x + b.w, b.y), low = this.toScreen(b.x + b.w, b.y + b.h), left = this.toScreen(b.x, b.y + b.h), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ne = mid(top, right), se = mid(right, low), sw = mid(left, low), nw = mid(top, left);
        const cands = [[ne[0] + 14, ne[1] - lh - 6], [nw[0] - lw - 14, nw[1] - lh - 6], [se[0] + 14, se[1] + 8], [sw[0] - lw - 14, sw[1] + 8], [right[0] - lw, right[1] + 12], [left[0], left[1] + 12], [right[0] - lw, right[1] - lh - 18], [left[0], left[1] - lh - 18], [right[0] + 14, right[1] - lh / 2], [left[0] - lw - 14, left[1] - lh / 2], [top[0] - lw / 2, top[1] - lh - 12], [low[0] - lw / 2, low[1] + 12]].map(p => ({ x: p[0], y: p[1], w: lw, h: lh }));
        const inn = q => q.x >= f.x && q.y >= f.y + (this.r.vw > 760 ? 62 : 0) && /* (below the news line) */ q.x + q.w <= f.x + f.w && q.y + q.h <= f.y + f.h && !placed.some(o => hits(q, o));
        const at = cands.find(q => inn(q) && !L.towns.some(o => over(q, o))) || cands.find(q => inn(q) && !L.towns.some(o => o !== b && over(q, o))) || cands.find(inn) || { x: Math.max(f.x, Math.min(f.x + f.w - lw, top[0] - lw / 2)), y: Math.max(f.y, top[1] - lh - 4), w: lw, h: lh };
        if (f.h < 280 && placed.some(o => hits(at, o))) continue; // (no room for its name: the date card has a button for every town)
        placed.push(at); this.card(g, at.x, at.y, lw, lh); if (w === app.world) { g.fillStyle = C.at; g.fillRect(at.x, at.y, 4, lh); }
        lines.forEach((s, i) => { g.font = i ? F2 : F1; g.fillStyle = i ? C.mu : C.tx; g.fillText(s, at.x + 12, at.y + 20 * C.big + i * lead); });
      }
      this.placed = placed;
    }

    // What the moving things mean: one small card above the time bar.
    drawLegend(g) {
      this.key0 = null; if (this.free().h < 280) return;
      const r = this.r, C = this.C, f = this.free(), rows = [['#FFFFFF', 'Households moving', 'arrow'], ['#FFC94D', 'Commuters', 'dot'], ['#E8503A', 'Gang turf', 'box']].map(([c, l, k]) => [c, LES.I18n.g(l), k]);
      g.font = `400 ${12.5 * C.big}px ${C.font}`; const ws = rows.map(x => g.measureText(x[1]).width + 34), row = ws.reduce((a, b) => a + b, 0) + 10, one = row <= f.w, w = one ? row : Math.max(...ws) + 8, h = one ? 28 * C.big : rows.length * 19 * C.big + 10, x0 = f.x + f.w - w, y0 = f.y + f.h - h;
      this.key0 = { x: x0, y: y0, w, h }; this.card(g, x0, y0, w, h); let x = x0 + 10, y = y0 + (one ? h / 2 : 14 * C.big);
      rows.forEach(([col, label, kind], i) => {
        g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 1.2; g.beginPath();
        if (kind === 'dot') g.arc(x + 7, y, 4.5, 0, TAU); else if (kind === 'arrow') { g.moveTo(x, y - 1.6); g.lineTo(x + 7, y - 1.6); g.lineTo(x + 7, y - 5); g.lineTo(x + 14, y); g.lineTo(x + 7, y + 5); g.lineTo(x + 7, y + 1.6); g.lineTo(x, y + 1.6); g.closePath(); } else g.rect(x + 2, y - 5, 10, 10);
        g.fill(); g.stroke(); g.fillStyle = C.tx; g.fillText(label, x + 20, y + 4.5); if (one) x += ws[i]; else y += 19 * C.big;
      });
    }
  }
  LES.RegionView = RegionView;
})(globalThis.LES = globalThis.LES || {});
