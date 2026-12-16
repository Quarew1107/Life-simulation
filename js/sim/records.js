// Town records: the milestone race (owner-approved plan docs/MILESTONE_RACE_PLAN.md, Dec 2026). RM100M stays the legend;
// the everyday race is a set of "first in town" records. The money ones are the town's existing firsts (w.firsts:
// RM1M and RM10M, written when they happen; the RM100k first is left out: some founder always has it on day one). The others are checked once a month here and written to
// w.records { key: { pid, day, age, n? } }. Reading only: no dice, no news lines, nothing in the world hash, so every
// town history and stored fingerprint stays the same. The screen celebrates a new record (js/ui/records-ui.js).
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P;
  const R = LES.Records = {};
  const here = p => p.alive && !p.away;
  // The records in board order. money: an index into w.milestoneList (0 = 100k, 1 = 1M, 2 = 10M; read from w.firsts).
  R.LIST = [
    { key: 'million', money: 1, icon: 'coins' },
    { key: 'tenMillion', money: 2, icon: 'bank' },
    { key: 'family', icon: 'home' },
    { key: 'athlete', icon: 'ball' },
    { key: 'artist', icon: 'palette' },
    { key: 'graduate', icon: 'school' },
    { key: 'hundred', icon: 'cake' },
  ];
  // The money threshold of a money record (null when the goal is below it: the milestone list stops at the goal).
  R.threshold = (w, r) => { const l = w.milestoneList || []; const t = l[r.money]; return t !== undefined && t < w.goal ? t : null; };
  // Who holds a record: { pid, day, age } or null.
  R.get = function (w, r) {
    if (r.money !== undefined) { const t = R.threshold(w, r); return t === null ? null : (w.firsts || {})[t] || null; }
    const x = (w.records || {})[r.key]; return x && x.pid !== undefined ? x : null;
  };
  // Records the town can hold at all (a money record above the goal, sport or talent switched off: left out).
  R.active = w => R.LIST.filter(r => (r.money === undefined ? (r.key !== 'athlete' || !!LES.SportCareer && w.cfg.sport !== 'off') && (r.key !== 'artist' || !!LES.Talent && w.cfg.talent !== 'off') : R.threshold(w, r) !== null));

  // A household's worth together: the people living in one home (goal money, as the race).
  function families(w) {
    const by = new Map();
    for (const p of w.living) if (here(p) && p.homeId >= 0) { const g = by.get(p.homeId); if (g) g.push(p); else by.set(p.homeId, [p]); }
    return by;
  }
  const lead = g => g.reduce((a, b) => (b.nw > a.nw || (b.nw === a.nw && b.id < a.id) ? b : a)); // the family's richest member names it
  // Who qualifies now, for each record: a list of { p, n? } (lowest id first).
  const QUAL = {
    family(w) {
      const th = (w.milestoneList || [])[1], out = [];
      if (th === undefined || th >= w.goal) return out;
      for (const [home, g] of families(w)) { if (g.length < 2) continue; const sum = g.reduce((s, p) => s + P.goalWorth(w, p), 0); if (sum >= th) out.push({ p: lead(g), n: g.length, home }); }
      return out.sort((a, b) => a.p.id - b.p.id);
    },
    athlete: w => { const SC = LES.SportCareer; return SC && SC.isPro ? w.living.filter(q => here(q) && SC.isPro(q)).map(p => ({ p })) : []; },
    artist: w => { const TA = LES.Talent; return TA && TA.isPro ? w.living.filter(q => here(q) && TA.isPro(q)).map(p => ({ p })) : []; },
    graduate: w => w.living.filter(q => here(q) && q.came === undefined && q.birthDay > 0 && q.quals.some(P.isBachelor)).map(p => ({ p })),
    hundred: w => w.living.filter(q => here(q) && P.age(w, q) >= 100).map(p => ({ p })),
  };
  const idOf = (key, f) => (key === 'family' ? `h${f.home}` : f.p.id);
  // Once a month, after the month's accounts (World.monthClose). The first time (the town's first month, or an older save)
  // only notes who already qualifies (founders who were already pros, rich families from the start): a record goes to
  // the first one who gets there while you watch.
  R.monthly = function (w) {
    const first = !w.records, rec = w.records = w.records || { base: {} };
    for (const r of R.LIST) {
      if (r.money !== undefined || rec[r.key] || !QUAL[r.key]) continue;
      const list = QUAL[r.key](w);
      if (first) { rec.base[r.key] = list.map(f => idOf(r.key, f)); continue; }
      const base = new Set(rec.base[r.key] || []), f = list.find(x => !base.has(idOf(r.key, x)));
      if (f) rec[r.key] = Object.assign({ pid: f.p.id, day: w.day, age: Math.floor(P.age(w, f.p)) }, f.n ? { n: f.n } : {});
    }
  };
  // The race now: the next money milestone nobody has passed yet (or the goal), and the three closest to it.
  R.race = function (w) {
    const l = (w.milestoneList || []).filter((t, i) => i >= 1), f = w.firsts || {};
    const th = l.find(t => !f[t]) || w.goal;
    const top = w.living.filter(here).map(p => [p, P.goalWorth(w, p)]).sort((a, b) => (b[1] - a[1]) || (a[0].id - b[0].id)).slice(0, 3);
    return { th, legend: th === w.goal, top: top.map(([p, g]) => ({ p, gw: g, frac: U.clamp(g / th, 0, 1) })) };
  };
  // How many records are taken, of how many.
  R.count = w => { const a = R.active(w); return { taken: a.filter(r => R.get(w, r)).length, of: a.length }; };
})(globalThis.LES = globalThis.LES || {});
