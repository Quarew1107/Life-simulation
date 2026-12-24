// Year in review (owner-approved plan docs/YEAR_REVIEW_PLAN.md, Dec 2026): at the end of each year, a short summary of
// it goes into w.yearbook, for the card the screen shows on New Year (js/ui/yearbook-ui.js) and the Years archive.
// Reading only, like the town records: no dice, no news lines, nothing in the world hash, so every town history and
// stored fingerprint stays the same.
(function (LES) {
  'use strict';
  const P = LES.P;
  const Y = LES.Yearbook = {};
  const here = p => p.alive && !p.away;

  // A person's net worth at or before a day (their monthly record), or null when they were not here yet.
  function worthAt(p, day) {
    const h = p.nwHist;
    for (let i = h.length - 1; i >= 0; i--) if (h[i][0] <= day) return h[i][1];
    return null;
  }
  // The history row at or before a day (monthly town statistics).
  function rowAt(w, day) {
    for (let i = w.history.length - 1; i >= 0; i--) if (w.history[i].day <= day) return w.history[i];
    return w.history[0] || null;
  }
  // How big a news line is as the year's headline (0: not a headline).
  function score(e, w) {
    const t = String(e.text || ''), who = e.pid >= 0 && w.people[e.pid];
    if (/REACHED THE GOAL|^First in /.test(t)) return 100;
    if (e.cat === 'politics' && /won the election|elected/i.test(t)) return 80;
    if (e.cat === 'politics' && /died in office/.test(t)) return 75;
    if ((e.imp || 0) >= 3) return who ? 70 : 60;
    if (/^Died aged/.test(t) && (e.imp || 0) >= 2) return 55;
    if ((e.imp || 0) >= 2) return who ? 50 : e.cat === 'economy' ? 24 : 20; // somebody's story before the town's weather and budget
    if ((e.imp || 0) >= 1 && who && who.adult) return 22;
    return 0;
  }
  // A story without its names and numbers, to tell a repeat.
  const plot = t => String(t).replace(/\p{Lu}[\p{L}'’-]*/gu, '').replace(/[\d.,]+/g, '').replace(/\s+/g, ' ').trim();

  // Called at the end of December (World.monthClose). The year is the calendar year that ends today.
  Y.yearEnd = function (w) {
    const yb = w.yearbook = w.yearbook || [];
    const year = w.date.year, end = w.day, start = end - 364;
    if (yb.length && yb[yb.length - 1].year === year) return;
    const now = w.history[w.history.length - 1], before = rowAt(w, start - 1);
    // The year's biggest story from the news (the town's records won this year come first).
    let head = null, best = 0;
    const old = new Set(yb.slice(-4).filter(x => x.head && x.head.text).map(x => plot(x.head.text))); // the last four years' stories
    for (const e of w.feed) {
      if (e.day < start || e.day > end) continue;
      let s = score(e, w); if (s && s < 80 && old.has(plot(String(e.text)))) s = Math.ceil(s / 4); // (told lately)
      if (s > best || (s === best && s > 0 && head && e.day > head.day)) { best = s; head = { text: e.text, pid: e.pid === undefined ? -1 : e.pid, day: e.day }; }
    }
    const rec = [];
    for (const r of (LES.Records ? LES.Records.LIST : [])) { const h = LES.Records.get(w, r); if (h && h.day >= start && h.day <= end) rec.push({ key: r.key, pid: h.pid, day: h.day }); }
    if (rec.length && best < 100) head = { rec: rec[rec.length - 1].key, pid: rec[rec.length - 1].pid, day: rec[rec.length - 1].day };
    // Who rose and who fell most this year (net worth, people here all year).
    let rose = null, fell = null;
    for (const p of w.living) {
      if (!here(p) || !p.adult) continue;
      const a = worthAt(p, start - 1);
      if (a === null) continue;
      const d = p.nw - a;
      if (!rose || d > rose.d || (d === rose.d && p.id < rose.pid)) rose = { pid: p.id, d };
      if (!fell || d < fell.d || (d === fell.d && p.id < fell.pid)) fell = { pid: p.id, d };
    }
    if (!head && rose && rose.d > 0) head = { rose: rose.d, pid: rose.pid, day: end }; // a quiet year: who did best (small towns abroad had an empty card)
    let born = 0, died = 0;
    for (const p of w.people) {
      if (p.birthDay >= start && p.birthDay <= end && p.came === undefined) born++;
      if (!p.alive && p.deathDay !== null && p.deathDay >= start && p.deathDay <= end) died++;
    }
    const e = {
      year, day: end, pop: now ? now.pop : 0, popPrev: before ? before.pop : 0, median: now ? now.median : 0, medianPrev: before ? before.median : 0,
      happy: now ? now.happy : 0, happyPrev: before ? before.happy : 0, top: now ? now.top : 0,
      head, rose: rose && rose.d > 0 ? rose : null, fell: fell && fell.d < 0 ? fell : null,
      born, died, biz: w.biz.filter(b => b.foundedDay >= start && b.foundedDay <= end).length, records: rec.length,
    };
    // Play a Life: your character's big moments this year.
    const s = w.player, me = s && LES.Player && LES.Player.person && LES.Player.person(w);
    if (me && s.moments) e.mine = { pid: me.id, age: Math.floor(P.age(w, me)), moments: s.moments.filter(m => m.day >= start && m.day <= end && m.big).slice(-3).map(m => ({ kind: m.kind, params: m.params })) };
    if (LES.Health) e.health = Object.fromEntries(LES.Health.measure(w).map(m => [m.key, m.band])); // the town-health words that year (screen module; absent in Node)
    yb.push(e);
  };
  // The biggest stories of the last n years (for "The story so far").
  Y.bigStories = (w, n) => (w.yearbook || []).slice(-n).filter(e => e.head).slice(-3);
})(globalThis.LES = globalThis.LES || {});
