// Play a Life: a childhood rival (Dec 2026, evening retest "Add 15", plan docs/REST_PLAN.md A4). Once your character is
// 6, one person of about the same age (not family) becomes their rival. Each month the milestones of both are compared
// (a degree, a first job, a home of their own, a partner, a first child, a million) and the journal says who got there
// first: "Aisha, your old rival, just bought a home." Reading only: no dice, nothing in the world changes.
(function (LES) {
  'use strict';
  const P = LES.P, Pl = LES.Player;
  const st = w => w.player;
  const here = q => !!q && q.alive && !q.away;
  // The milestones, in the order they usually come.
  Pl.RIVAL_MILESTONES = {
    job: (w, q) => !!q.job && P.isAdult(w, q),
    degree: (w, q) => q.quals.some(P.isBachelor),
    partner: (w, q) => q.partnerId !== null && P.isAdult(w, q),
    home: (w, q) => !!q.own,
    child: (w, q) => q.children.length > 0,
    million: (w, q) => { const t = (w.milestoneList || [])[1]; return t !== undefined && P.goalWorth(w, q) >= t; },
  };
  const family = (w, p, q) => q.id === p.id || p.parents.includes(q.id) || q.parents.includes(p.id) || p.parents.some(id => q.parents.includes(id)) || q.id === p.partnerId;
  // The rival: the person nearest your age (within 18 months), not family; the lowest id when two are as near.
  Pl.pickRival = function (w, p) {
    const a = P.age(w, p);
    let best = null, bd = 1.5;
    for (const q of w.living) {
      if (!here(q) || q.inst || family(w, p, q)) continue;
      const d = Math.abs(P.age(w, q) - a);
      if (d < bd || (d === bd && best && q.id < best.id)) { best = q; bd = d; }
    }
    return best;
  };
  Pl.rival = w => { const s = st(w); return s && s.rival ? w.people[s.rival.pid] : null; };
  // Once a month (Pl.MONTHLY): pick the rival at 6, then compare milestones.
  function month(w, p) {
    const s = st(w);
    if (!s || s.ended || !p || !p.alive || p.away) return;
    if (!s.rival) {
      if (P.age(w, p) < 6) return;
      const q = Pl.pickRival(w, p);
      if (!q) return;
      s.rival = { pid: q.id, since: w.day, them: {}, me: {} };
      for (const [k, f] of Object.entries(Pl.RIVAL_MILESTONES)) { if (f(w, q)) s.rival.them[k] = w.day; if (f(w, p)) s.rival.me[k] = w.day; } // (what they already have counts as before the rivalry)
      Pl.journal(w, { kind: 'rival', key: P.age(w, p) < 20 ? 'rival.picked' : 'rival.pickedAdult', params: { name: P.name(q) }, imp: 1 });
      return;
    }
    const r = s.rival, q = w.people[r.pid];
    if (!q) return;
    if (r.gone) return;
    if (p.partnerId === q.id) { r.gone = w.day; Pl.journal(w, { kind: 'rival', key: 'rival.together', params: { name: P.name(q) }, imp: 2 }); return; } // (no longer a rival)
    if (!here(q)) { if (!r.gone) { r.gone = w.day; Pl.journal(w, { kind: 'rival', key: q.alive ? 'rival.left' : 'rival.died', params: { name: P.name(q) }, imp: 1 }); } return; }
    for (const [k, f] of Object.entries(Pl.RIVAL_MILESTONES)) {
      if (!r.them[k] && f(w, q)) { r.them[k] = w.day; if (!r.me[k]) Pl.journal(w, { kind: 'rival', key: `rival.ahead.${k}`, params: { name: P.name(q) }, imp: 1 }); }
      if (!r.me[k] && f(w, p)) { r.me[k] = w.day; if (!r.them[k]) Pl.journal(w, { kind: 'rival', key: `rival.first.${k}`, params: { name: P.name(q) }, imp: 1 }); }
    }
  }
  (Pl.MONTHLY = Pl.MONTHLY || []).push(month);
  // The score so far: milestones you reached first, and the ones they did.
  Pl.rivalScore = function (w) {
    const s = st(w), r = s && s.rival;
    if (!r) return null;
    let mine = 0, theirs = 0;
    for (const k of Object.keys(Pl.RIVAL_MILESTONES)) {
      const a = r.me[k], b = r.them[k];
      if (a !== undefined && (b === undefined || a < b)) mine++; else if (b !== undefined && (a === undefined || b < a)) theirs++;
    }
    return { q: w.people[r.pid], mine, theirs };
  };
})(globalThis.LES = globalThis.LES || {});
