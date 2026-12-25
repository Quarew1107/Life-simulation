// Sandbox interventions (C09b): one state-changing God Mode action, Fate, which ends one person's life through the
// normal World.die (guardians, the estate, business succession, the family tree all follow as for any death).
// A request becomes an immutable command { id, kind, target, requestedDay, status } in w.intervention.pending and
// is carried out at the start of the next simulation step (never mid-step), exactly once, also across save/load.
// The world is then marked as intervened: its report and statistics say so, and Fate deaths are kept out of
// natural mortality. Spectator tools (js/ui/spectator.js) never come here.
(function (LES) {
  'use strict';
  const G = LES.God = {};
  const state = w => (w.intervention = w.intervention || { modified: false, nextId: 1, pending: [], events: [] });
  G.intervened = w => !!(w && w.intervention && w.intervention.modified);
  // A "sandbox start" (owner's decision, evening retest Dec 2026): a cast member began with a tenth of the goal or more,
  // so a win in this town is not a normal one. Reading the settings only; nothing in the simulation changes.
  G.RICH_SHARE = 0.1;
  G.richStart = cfg => !!cfg && LES.Cast && LES.Cast.list(cfg.cast).concat(...(Array.isArray(cfg.castArrivals) ? cfg.castArrivals : []).map(a => LES.Cast.list(a && a.specs))).some(s => s.cash >= G.RICH_SHARE * (cfg.goalRM || Infinity)); // (also somebody who arrives later)
  G.sandbox = w => G.intervened(w) || G.richStart(w && w.cfg); // (a directed town is intervened too)

  // Who would be affected (for the confirmation window): children in their care, partner, businesses they run.
  G.impact = function (w, p) {
    const kids = p.careOf.map(id => w.people[id]).filter(c => c && c.alive && !c.adult);
    return {
      kids: kids.length, heirs: p.children.filter(id => w.people[id] && w.people[id].alive).length, soleCarer: kids.filter(c => c.caregivers.length <= 1).length, partner: p.partnerId !== null ? w.people[p.partnerId] : null,
      runs: p.manages >= 0 && w.biz[p.manages] ? w.biz[p.manages].name : null, stakes: Object.keys(p.shares).length, job: p.job ? p.job.title : null,
    };
  };
  // Where a request must go: a person living in a sister town is acted on there; abroad cannot be reached.
  G.resolve = function (w, id) {
    const p = w.people[id];
    if (!p) return { error: 'No such person.' };
    if (!p.alive) return { error: `${LES.P.name(p)} has already died.` };
    if (p.away) {
      const where = LES.Region && LES.Region.where ? LES.Region.where(w, p) : null;
      if (!where) return { error: `${LES.P.name(p)} lives outside the region: out of reach.` };
      const q = where.w.people[where.id];
      return q && q.alive ? { w: where.w, p: q } : { error: 'That person is no longer alive.' };
    }
    return { w, p };
  };
  // Queue Fate for a person (after the user confirmed). Returns { command } or { error }.
  G.requestFate = function (w, id) {
    const r = G.resolve(w, id);
    if (r.error) return r;
    const st = state(r.w);
    if (st.pending.some(c => c.kind === 'FATE' && c.target === r.p.id)) return { error: 'Fate is already on its way for this person.' };
    const command = { id: `${r.w.townIdx || 0}-${st.nextId++}`, kind: 'FATE', target: r.p.id, requestedDay: r.w.day, status: 'pending' };
    st.pending.push(command);
    return { command, townIdx: r.w.townIdx || 0 }; // (not the whole world: saving the answer dumped megabytes, evening retest 3.14)
  };
  // More sandbox actions (Dec 2026, evening retest "Add 8"), queued and carried out like Fate, and marking the town the
  // same way: a windfall (RM100k in Year-1 money from outside town), a ruin (half the person's cash goes out of town),
  // a cure (full health, little stress), an illness (40 health lost) and a spark of talent (a talent they did not have).
  G.KINDS = ['WINDFALL', 'RUIN', 'CURE', 'AFFLICT', 'SPARK'];
  G.request = function (w, id, kind) {
    if (kind === 'FATE') return G.requestFate(w, id);
    if (!G.KINDS.includes(kind)) return { error: 'Unknown action.' };
    const r = G.resolve(w, id);
    if (r.error) return r;
    if (kind === 'SPARK' && (!LES.Talent || r.p.talent && LES.Talent.active && LES.Talent.active(r.p))) return { error: 'This person already has a talent.' };
    const st = state(r.w);
    if (st.pending.some(c => c.target === r.p.id)) return { error: 'Something is already on its way for this person.' };
    const command = { id: `${r.w.townIdx || 0}-${st.nextId++}`, kind, target: r.p.id, requestedDay: r.w.day, status: 'pending' };
    st.pending.push(command);
    return { command, townIdx: r.w.townIdx || 0 };
  };
  const ACT = {
    WINDFALL(w, p) { const amt = Math.round(LES.U.RM(1e5) * w.price); w.ledger.pay('ABROAD', p, 'cash', amt); return `received a windfall of ${LES.U.fmtMoney(amt)}`; },
    RUIN(w, p) { const amt = Math.max(0, Math.floor(p.cash / 2)); if (amt) w.ledger.move(p, 'cash', w.ledger.sec.ABROAD, 'bal', amt); return `lost ${LES.U.fmtMoney(amt)}`; },
    CURE(w, p) { p.health = 100; p.stress = Math.min(p.stress, 20); return 'was cured'; },
    AFFLICT(w, p) { p.health = Math.max(5, p.health - 40); return 'fell seriously ill'; },
    SPARK(w, p) { const TA = LES.Talent, f = TA.FIELDS[p.id % TA.FIELDS.length]; TA.start(w, p, f, 20); return `discovered a talent for ${f.name || f.id}`; },
  };
  // The director's yearly choice (Dec 2026, evening retest "Add 11"; off unless the player turns it on): once a year one
  // small, priced choice paid from the town treasury. It changes the town's history, so the town is marked "directed"
  // (G.directed) and counts as a sandbox like Fate. Queued and carried out at the start of the next day.
  G.DIRECT = ['festival', 'clinic', 'scholarship', 'taxbreak'];
  G.directed = w => !!(w && w.intervention && w.intervention.directed);
  const directCost = (w, k) => Math.round(LES.U.RM({ festival: 2e4, clinic: 3e4, scholarship: 2e4, taxbreak: 4e4 }[k]) * w.price * Math.max(0.1, w.counts.living / 500)); // (by the town's size: a small town's clinic day is a small one)
  // The first choice of a town costs its treasury nothing: the state pays (in its first year a town has nothing saved).
  G.directFree = w => !G.directed(w) && !(w.intervention && w.intervention.pending.some(c => c.kind === 'DIRECT'));
  G.directOptions = w => (w.gov && w.gov.treasury && w.cfg.government !== 'off' ? G.DIRECT.filter((k, i) => i !== (LES.U.dayToDate(Math.max(0, w.day)).year % 4)).map(k => ({ key: k, cost: directCost(w, k), free: G.directFree(w), ok: G.directFree(w) || w.gov.treasury.cash >= directCost(w, k) })) : []);
  G.requestDirect = function (w, key) {
    if (!G.DIRECT.includes(key)) return { error: 'Unknown choice.' };
    const st = state(w);
    if (st.pending.some(c => c.kind === 'DIRECT')) return { error: 'A choice is already on its way.' };
    const command = { id: `${w.townIdx || 0}-${st.nextId++}`, kind: 'DIRECT', target: -1, choice: key, free: G.directFree(w), requestedDay: w.day, status: 'pending' };
    st.pending.push(command);
    return { command, townIdx: w.townIdx || 0 };
  };
  function applyDirect(w, c) {
    const T = w.gov && w.gov.treasury, cost = directCost(w, c.choice), L = w.ledger, here = w.living.filter(p => p.alive && !p.away);
    if (!T || !c.free && T.cash < cost) return 'skipped';
    const give = (to, key, amt) => (c.free ? L.pay('ABROAD', to, key, amt) : L.move(T, 'cash', to, key, amt)), spend = () => { if (!c.free) L.move(T, 'cash', L.sec.ABROAD, 'bal', cost); };
    if (c.choice === 'festival') { spend(); for (const p of here) { p.happy = Math.min(100, p.happy + 3); p.stress = Math.max(0, p.stress - 2); } }
    else if (c.choice === 'clinic') { spend(); for (const p of here) p.health = Math.min(100, p.health + 5); }
    else if (c.choice === 'scholarship') { const kid = here.filter(p => !p.adult && LES.P.age(w, p) >= 15).sort((a, b) => (a.nw - b.nw) || (a.id - b.id))[0]; if (!kid) return 'skipped'; give(kid, 'trust', cost); }
    else if (c.choice === 'taxbreak') { const ad = here.filter(p => p.adult); if (!ad.length) return 'skipped'; const each = Math.floor(cost / ad.length); for (const p of ad) give(p, 'cash', each); }
    w.pushFeed({ day: w.day, pid: -1, text: `The director's choice this year: ${c.choice} (a directed town)`, cat: 'politics', imp: 2 });
    return 'applied';
  }
  // The log keeps the last 200, and always the first choice and the first other intervention that were carried out: whether a
  // challenge was won before them can still be told years later.
  function keep(st, c) {
    st.events.push(c); if (st.events.length <= 200) return;
    const done = st.events.filter(e => e.status === 'applied'), hold = [done.find(e => e.kind === 'DIRECT'), done.find(e => e.kind !== 'DIRECT')];
    st.events.splice(st.events.findIndex(e => !hold.includes(e)), 1); st.firstKept = true;
  }
  // Called at the start of World.step: carry out queued commands once, re-checking each target.
  G.apply = function (w) {
    const st = w.intervention, todo = st.pending.splice(0);
    for (const c of todo) {
      if (c.kind === 'DIRECT') { c.status = applyDirect(w, c); if (c.status === 'applied') { st.modified = true; st.directed = true; st.applied = (st.applied || 0) + 1; } c.day = w.day; keep(st, c); continue; }
      const p = w.people[c.target];
      if (!p || !p.alive || p.away) { c.status = 'skipped'; c.reason = !p ? 'no such person' : !p.alive ? 'already dead' : 'moved away'; }
      else if (c.kind !== 'FATE' && ACT[c.kind]) {
        const what = ACT[c.kind](w, p);
        w.pushFeed({ day: w.day, pid: p.id, text: `${LES.P.name(p)} ${what} (a sandbox intervention)`, cat: 'life', imp: 2 });
        c.status = 'applied'; st.modified = true; st.applied = (st.applied || 0) + 1;
      } else {
        p.fate = c.id; // kept out of natural mortality (Calibration)
        w.pushFeed({ day: w.day, pid: p.id, text: `${LES.P.name(p)} was taken by Fate (a sandbox intervention)`, cat: 'life', imp: 2 });
        w.die(p, 'Fate (sandbox intervention)');
        c.status = 'applied';
        st.modified = true;
        st.applied = (st.applied || 0) + 1; // the log below keeps the last 200; this count keeps them all
      }
      c.day = w.day; c.rulesRev = w.cfg.rulesRev;
      keep(st, c);
    }
  };
})(globalThis.LES = globalThis.LES || {});
