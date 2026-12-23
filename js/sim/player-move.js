// Play a Life: moving away (Dec 2026, approved by the owner as recommended).
// Before, when the town decided that the played person's household moves away, it happened at once and control ended.
// Now, while the game is being played on screen (the UI asks to stop for important decisions):
// - an adult (the head or the partner) is asked first (MV-001): move with the family / stay / wait a year;
// - a teen (13-17) is asked (MV-002 when a grandparent, aunt or uncle in town could take them in: go / stay with
//   them / go but say goodbye properly; MV-003 otherwise: three ways to go);
// - a child under 13: the family stays in town (owner's decision, evening retest Dec 2026; before, they simply went).
// Unanswered, the question lapses and the family moves (what the town would have done). "Let them decide" moves too.
// Without a player on screen (tests, the headless runs) nothing is held, so the town is exactly as before.
// Also here: coming back (the person you played returns to town: carry on their life) and two more ways to pick the
// next life when there are no children (family in town; someone about your age).
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, Pl = LES.Player;
  const st = w => w.player;
  const here = q => !!q && q.alive && !q.away;
  Pl.MOVE = { stay: 730, wait: 365, teen: 13 };
  const WHY = { 'the high cost of living': 'cost', 'better job prospects elsewhere': 'jobs', 'a fresh start in a bigger city': 'fresh' };
  Pl.moveWhy = reason => WHY[reason] || 'other';

  // Who leaves with this household head (the same rule as Migration.leave).
  function household(w, head) {
    const adults = [head];
    if (head.partnerId !== null) { const q = w.people[head.partnerId]; if (q.alive && !q.away) adults.push(q); }
    const ids = new Set(adults.map(a => a.id)), kids = [];
    for (const a of adults) for (const cid of a.careOf) {
      const c = w.people[cid];
      if (c.alive && !c.away && !kids.includes(c) && c.caregivers.every(g => ids.has(g) || !w.people[g].alive)) kids.push(c);
    }
    return adults.concat(kids);
  }
  // A grandparent, aunt or uncle in town who could take a teen in (has a home, not in prison).
  function relative(w, p) {
    const out = [];
    for (const pid of p.parents) {
      const par = w.people[pid];
      if (!par) continue;
      for (const gp of par.parents) out.push(w.people[gp]);
      for (const gp of par.parents) for (const sib of w.people[gp].children) if (sib !== pid) out.push(w.people[sib]);
    }
    const leaving = new Set(p.caregivers);
    return out.find(q => here(q) && !q.inst && P.isAdult(w, q) && q.homeId >= 0 && !leaving.has(q.id) && !(q.partnerId !== null && leaving.has(q.partnerId))) || null;
  }

  // Migration.monthly asks this before a household leaves. true: the household stays (for now).
  Pl.holdMove = function (w, head, reason) {
    const s = st(w), p = s && Pl.person(w);
    if (!s || s.ended || s.waiting || !p || !p.alive || p.away || p.inst) return false;
    if (!household(w, head).includes(p)) return false;
    // A child's family stays in town while you play the child (owner's decision, evening retest Dec 2026: a 5-year-old's
    // life ended because the family moved away). From 13 the teen is asked, as before.
    if (P.age(w, p) < Pl.MOVE.teen) return true;
    // A teenager with the "stop for important decisions" switch off cannot be asked: the family stays, as for a child (playtest Dec 2026).
    if (!s.stopOn || !s.stopOn.important) return P.age(w, p) < 18 && !!s.stopOn;
    if (s.move || (s.moveStay && s.moveStay > w.day) || s.moveWait) return true; // asking now, decided to stay, or waiting a year
    ask(w, p, head.id, reason);
    return true;
  };
  function ask(w, p, headId, reason) {
    const s = st(w), adult = P.isAdult(w, p), rel = adult ? null : relative(w, p);
    const id = adult ? 'MV-001' : rel ? 'MV-002' : 'MV-003';
    const params = { why: { key: `mv.why.${Pl.moveWhy(reason)}` }, other: rel ? rel.first : '', pid: rel ? rel.id : -1 };
    s.move = { head: headId, reason, day: w.day };
    s.inbox = (s.inbox || []).filter(x => !String(x.ev).startsWith('MV-'));
    const item = { uid: `${w.day}-${id}`, ev: id, day: w.day, expires: w.day + 20, params };
    s.inbox.push(item);
    Pl.journal(w, { kind: 'event', ev: id, key: 'evt.offered', params: { title: { key: `ev.${id}.title`, params } }, imp: 2 });
  }

  // The three questions: [id, effects of a, b, c]. move: what happens next (carried out the next morning).
  const QUESTIONS = [
    ['MV-001', [{ move: 'go', happy: 2, stress: 3, trait: ['brave'] }, { move: 'stay', stress: -2, happy: 1, trait: ['careful'] }, { move: 'wait', stress: 2 }]],
    ['MV-002', [{ move: 'go', stress: 3 }, { move: 'relative', happy: -2, stress: 2, bond: [['other', 6]], trait: ['brave'] }, { move: 'go', happy: 2, stress: -1, trait: ['sociable'] }]],
    ['MV-003', [{ move: 'go', stress: 3 }, { move: 'go', happy: 2, stress: -1, trait: ['sociable'] }, { move: 'go', happy: 1, trait: ['ambitious'] }]],
  ];
  for (const [id, fx] of QUESTIONS) {
    if (Pl.eventById(id)) continue;
    // (never offered by the monthly dice: the condition is always false; ask() raises them)
    Pl.EVENTS.push({ id, stages: id === 'MV-001' ? ['adult', 'senior'] : ['teen'], minAge: id === 'MV-001' ? 18 : 13, maxAge: 120, when: 'moveAsked', chance: 0, cooldown: 0, expires: 20, imp: 2, params: null, move: true,
      choices: fx.map((f, i) => ({ id: 'abc'[i], story: true })) });
    Pl.IMPORTANT.add(id);
    Pl.ALWAYS_STOP.add(id);
    Pl.MOMENT_FX[id] = fx;
  }
  Pl.CONDITIONS.moveAsked = () => false;

  // The character's own choice ("Let them decide"): go, as the town would have it.
  const baseAuto = Pl.autoChoice;
  Pl.autoChoice = function (w, item) {
    const e = item && Pl.eventById(item.ev);
    return e && e.move ? { ch: e.choices[0], s: 1, why: 'steady' } : baseAuto(w, item);
  };
  const baseApply = Pl.applyEffects;
  Pl.applyEffects = function (w, p, e, params) {
    const out = baseApply(w, p, e, params), s = st(w);
    if (e && e.move && s.move) { s.move.answer = e.move; s.move.pid = params && params.pid; }
    return out;
  };

  // Carry out the answer the next morning (before the town's own day runs).
  Pl.DAILY.push(function (w, p) {
    const s = st(w);
    if (!s) return;
    if (s.moveStay && s.moveStay <= w.day) delete s.moveStay;
    if (s.moveWait && s.moveWait.day <= w.day) { // a year later: ask again, if the family still wants to go
      const x = s.moveWait, head = w.people[x.head];
      delete s.moveWait;
      if (p && p.alive && !p.away && !p.inst && here(head) && !head.inst && head.isHead && household(w, head).includes(p)) ask(w, p, head.id, x.reason);
    }
    const m = s.move;
    if (!m) return;
    const open = (s.inbox || []).some(x => String(x.ev).startsWith('MV-'));
    if (open && !m.answer) return;
    delete s.move;
    const head = w.people[m.head], answer = m.answer || 'go'; // unanswered: the family goes
    if (!p || !p.alive || p.away || !here(head) || head.inst) return; // things changed meanwhile
    if (answer === 'stay') { s.moveStay = w.day + Pl.MOVE.stay; Pl.moment(w, 'moveStay', {}); return; }
    if (answer === 'wait') { s.moveWait = { day: w.day + Pl.MOVE.wait, head: head.id, reason: m.reason }; Pl.moment(w, 'moveWait', {}); return; }
    if (answer === 'relative') {
      const rel = w.people[m.pid];
      if (here(rel) && !rel.inst && rel.homeId >= 0 && !P.isAdult(w, p)) {
        for (const gid of p.caregivers) { const g = w.people[gid]; g.careOf = g.careOf.filter(id => id !== p.id); g.mcost = LES.Finance.monthlyCost(w, g); }
        p.caregivers = [];
        LES.Family.addCare(w, rel, p);
        LES.Finance.setHome(w, p, rel.homeId);
        P.log(w, rel, `Took in ${P.name(p)} when the family moved away`, 'family', 1);
        Pl.moment(w, 'moveRelative', { other: P.name(rel) });
      }
    }
    if (household(w, head).length) LES.Migration.leave(w, head, m.reason);
  });
  Object.assign(Pl.MOMENTS, { moveStay: { big: false }, moveWait: { big: false }, moveRelative: { big: true } });

  // The end of a life that moved away keeps why; coming back resumes it.
  const baseEnd = Pl.endLife;
  Pl.endLife = function (w, p) {
    baseEnd(w, p);
    if (p.alive && p.away) st(w).ended.reason = Pl.moveWhy(p.away.reason);
  };
  // The person you played is back in town (and you have not taken over anyone else since).
  Pl.backHome = function (w) {
    const s = st(w), e = s && s.ended, q = e && e.why === 'away' ? w.people[e.id] : null;
    return here(q) && !q.inst ? q : null;
  };

  // More ways to pick the next life.
  // Family still in town (not children or grandchildren): parents, brothers and sisters, grandparents, aunts and
  // uncles, cousins. [{ q, rel }], closest first.
  Pl.family = function (w) {
    const s = st(w), p = s && w.people[s.ended ? s.ended.id : s.id];
    if (!p) return [];
    const out = [], seen = new Set([p.id].concat(Pl.heirs(w).map(q => q.id)));
    const add = (ids, rel) => { for (const id of ids) { const q = w.people[id]; if (q && !seen.has(id)) { seen.add(id); if (here(q)) out.push({ q, rel }); } } };
    const par = p.parents.map(id => w.people[id]).filter(Boolean), gps = par.flatMap(q => q.parents);
    const auncles = gps.flatMap(id => w.people[id].children).filter(id => !p.parents.includes(id));
    add(p.parents, 'parent');
    add(par.flatMap(q => q.children), 'sibling');
    add(gps, 'grandparent');
    add(auncles, 'auncle');
    add(auncles.flatMap(id => w.people[id].children), 'cousin');
    return out;
  };
  // Someone about the age you were (within 3 years; 6 if nobody), on the player's own dice.
  Pl.sameAge = function (w) {
    const s = st(w), e = s && s.ended;
    if (!e) return null;
    const pool = d => w.living.filter(q => here(q) && !q.inst && q.id !== e.id && Math.abs(P.age(w, q) - e.age - 0.5) <= d);
    const list = pool(3).length ? pool(3) : pool(6);
    if (!list.length) return null;
    const R = new LES.RNG(`${w.cfg.seed}|play|succ|age|${s.chain.length}`);
    return list[Math.floor(R.next() * list.length)];
  };
  const baseSucceed = Pl.succeed;
  Pl.succeed = function (w, pid, how) {
    const s = st(w), q = w.people[pid];
    if (how === 'back') {
      if (!s || !s.ended) return 'not_ended';
      if (q !== Pl.backHome(w)) return 'not_available';
      s.ended = null; s.spectator = false; s.pending = []; s.inbox = []; s.apps = []; // the same life goes on (the old plans were cancelled when they left)
      s.chain.push({ id: q.id, day: w.day, how });
      Pl.journal(w, { kind: 'life', key: 'life.next.back', params: { name: P.name(q), age: Math.floor(P.age(w, q)) }, imp: 2 });
      return null;
    }
    if (how === 'family' && !Pl.family(w).some(x => x.q === q)) return here(q) ? 'not_family' : 'not_available';
    if (how === 'age' && q !== Pl.sameAge(w)) return 'not_available';
    const err = baseSucceed(w, pid, how === 'family' || how === 'age' ? 'chosen' : how);
    if (!err && (how === 'family' || how === 'age')) { const c = s.chain[s.chain.length - 1]; c.how = how; }
    return err;
  };
})(globalThis.LES = globalThis.LES || {});
