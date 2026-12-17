// Town records on screen (milestone race, Dec 2026; engine side js/sim/records.js): the Town records card, the
// report table and the celebration when a record falls (a gold toast, a firework over the winner's home, a chime).
// Drawing and display only. The game keeps its speed.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, UI = LES.UI = LES.UI || {}, Rec = () => LES.Records;
  const T = (k, p) => LES.I18n.t(k, p), esc = U.esc;
  const RU = LES.RecordsUI = { bursts: [] };
  const ICON = { coin: '🪙', coins: '💰', bank: '🏦', home: '🏠', ball: '⚽', palette: '🎨', school: '🎓', cake: '🎂' };

  // One row per record: { r, holder, lead } (lead: the closest so far for an open money record or the family record).
  RU.rows = function (w) {
    const R = Rec();
    return R.active(w).map(r => {
      const h = R.get(w, r);
      let lead = null;
      if (!h && r.money !== undefined) { const th = R.threshold(w, r), top = R.race(w).top[0]; if (top) lead = { p: top.p, pct: Math.min(99, Math.floor(100 * top.gw / th)) }; }
      return { r, holder: h, lead };
    });
  };
  const when = h => T('pn.yearAge', { year: U.dayToDate(h.day).year, age: h.age });
  // A record's name (the money ones say their amount, in the town's money).
  const label = (w, r) => T(`rec.${r.key}`, r.money !== undefined ? { amt: U.fmtMoney(Rec().threshold(w, r)) } : {});
  RU.label = label;
  const link = (w, id) => (UI.plink ? UI.plink(w, id) : esc(P.name(w.people[id]))); // (the test page has no panels.js)
  // The Town records card (Town -> Overview, at the top).
  UI.recordsHtml = function (w) {
    if (!Rec() || !w.milestoneList) return '';
    const rows = RU.rows(w), c = Rec().count(w);
    return `<div class="card records"><h3>${esc(T('rec.title'))} <small class="muted">${esc(T('rec.count', { taken: c.taken, of: c.of }))}</small></h3><ul class="list-plain milestones">${rows.map(({ r, holder, lead }) => `<li><span>${ICON[r.icon] || '★'} ${esc(label(w, r))}</span><span>${holder ? `${link(w, holder.pid)} <span class="muted">${esc(when(holder))}</span>` : lead ? `<span class="muted">${esc(T('rec.leads', { name: P.name(lead.p), pct: lead.pct }))}</span>` : `<span class="muted">${esc(T('rec.open'))}</span>`}</span></li>`).join('')}<li><span>🏆 ${esc(T('rec.legend', { amt: U.fmtMoney(w.goal) }))}</span><span>${w.winner ? `${link(w, w.winner.pid)} <span class="muted">${esc(when(w.winner))}</span>` : `<span class="muted">${esc(T('rec.open'))}</span>`}</span></li></ul></div>`;
  };
  // The report's line: the records taken (the money ones are in the line above it), plain names.
  RU.reportLine = function (w) {
    if (!Rec() || !w.milestoneList) return '';
    const got = RU.rows(w).filter(x => x.holder && x.r.money === undefined && w.people[x.holder.pid]);
    return `<b>${esc(T('rec.title'))}.</b> ${got.length ? got.map(({ r, holder }) => esc(T('rec.rp', { what: label(w, r), name: P.name(w.people[holder.pid]), year: U.dayToDate(holder.day).year, age: holder.age }))).join('; ') : esc(T('rec.rpNone'))}`;
  };
  // A new record since the screen last looked: celebrate it (records won more than 60 days ago, e.g. in a loaded
  // save, are only noted, not celebrated).
  const seen = new WeakMap();
  RU.check = function (app) {
    const w = app && app.world, R = Rec();
    if (!w || !R || !w.milestoneList) return;
    let s = seen.get(w);
    const keys = R.LIST.filter(r => R.get(w, r)).map(r => r.key);
    if (!s) { seen.set(w, new Set(keys)); return; }
    for (const r of R.LIST) {
      const h = R.get(w, r);
      if (!h || s.has(r.key)) continue;
      s.add(r.key);
      if (w.day - h.day > 60) continue;
      const p = w.people[h.pid];
      if (!p) continue;
      const name = `<a class="plink" data-pid="${p.id}">${esc(P.name(p))}</a>`;
      if (UI.toast) UI.toast(`🏆 ${T('rec.toast', { name, what: esc(label(w, r)), town: esc(LES.townName(w)) })}`, U.fmtDate ? U.fmtDate(h.day) : '', p.id, true);
      if (LES.Audio && LES.Audio.play) LES.Audio.play('chime');
      if (UI.director && UI.director.story) UI.director.story.push({ pid: p.id, day: h.day, imp: 3, seq: 1e9 + h.day, text: { key: 'rec.capt', params: { what: label(w, r) } } }); // a story shot of the moment
      const b = p.homeId >= 0 && w.town.buildings[p.homeId], Tl = w.town.T;
      if (b) RU.bursts.push({ x: (b.x + b.w / 2) * Tl, y: (b.y + b.h / 2) * Tl, t0: performance.now(), w });
    }
  };
  // The firework over the winner's home (called from Ambience.drawScreen): the festival burst frames, 3.6 seconds.
  RU.draw = function (g, r, now) {
    if (!RU.bursts.length) return;
    RU.bursts = RU.bursts.filter(b => now - b.t0 < 3600 && b.w === r.w);
    const still = U.reducedMotion && U.reducedMotion();
    for (const b of RU.bursts) {
      const ph = still ? 0.5 : (now - b.t0) / 3600, sx = (b.x - r.cx) * r.z * r.dpr, sy = (b.y - r.cy) * r.z * r.dpr - 40 * r.dpr * ph;
      for (let k = 0; k < 3; k++) {
        const q = (ph * 3 + k / 3) % 1, fw = `fest.firework.${Math.min(2, Math.floor(q * 3))}`, ox = [-26, 0, 26][k] * r.dpr, oy = [0, -22, -4][k] * r.dpr;
        g.globalAlpha = Math.max(0, 1 - q * 0.8);
        if (LES.Art && LES.Art.artHas && LES.Art.artHas(fw)) { // the festival burst picture in the middle
          const f = LES.ArtPack.frames.get(fw), s = 5 * r.dpr; g.imageSmoothingEnabled = false;
          g.drawImage(f.img, f.x, f.y, f.w, f.h, Math.round(sx + ox - f.w * s / 2), Math.round(sy + oy - f.h * s / 2), f.w * s, f.h * s);
        }
        g.fillStyle = ['#ff006e', '#ffbe0b', '#3a86ff'][k]; // and a ring of bright sparks around it
        for (let a = 0; a < 16; a++) { const ang = a / 16 * Math.PI * 2, rr = (8 + q * 34) * r.dpr; g.fillRect(Math.round(sx + ox + Math.cos(ang) * rr), Math.round(sy + oy + Math.sin(ang) * rr), 3 * r.dpr, 3 * r.dpr); }
      }
      g.globalAlpha = 1;
    }
  };
})(globalThis.LES = globalThis.LES || {});
