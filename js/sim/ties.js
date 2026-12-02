// Feuds and alliances between townspeople (rules revision 17, Dec 2026; setting `ties`, on by default).
// Ordinary friendship stays a simple count (Family.matchSocial); this keeps only the ties that matter, at most
// three feuds and five alliances a person: w.ties.list = [{ a, b, k: 'feud' | 'ally', why, since, heat, ... }]
// (heat = how bitter a feud is, or how strong an alliance is, 0-100).
//
// How feuds start (from what already happens in town):
// - neighbours (the same block; impatient people more often; flats and kampung houses close together),
// - business rivals (two shops of the same kind; the owner of one that closes blames the other),
// - work (colleagues; the boss who fired you), the family (siblings over an inheritance; a bitter break-up),
// - elections (the losers and the winner), sport (two townspeople who keep meeting on the podium),
// - taking sides (a close ally joins a friend's feud), and a feud passed down to the next generation.
// How alliances form: colleagues, the congregation, good neighbours, owners who trade, the clean-up after a flood,
// the open house, in-laws (a marriage joins two families), the leader and the council, "the enemy of my enemy".
// What they change:
// - a feud is stress every month (more when it is bitter); an ally helps in hard times (a small gift of cash),
// - elections: allies vote for their candidate, enemies against; a candidate with a bitter public feud loses a
//   few votes; a leader may appoint allies to the council (Council, the way some favour relatives),
// - business: allied owners trade with each other (a little more custom), feuding rival owners undercut each
//   other (both sell less while it lasts); an owner favours an ally's family when hiring and never an enemy,
// - crime (only with the Crime setting): a bitter feud raises the temptation to settle it by force (assault),
// - feuds cool down with time (faster for patient people) and flare up when the two keep meeting; they end when
//   they fade, when people make peace at festival time (the open house, the reunion) or an elder helps, in the
//   small-claims court, or when one side dies or leaves town.
// Everything uses its own dice (w.rng.ties), so with the setting off (or older rules) every run is unchanged.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P;
  const T = LES.Ties = {};
  T.REV = 17;
  T.MAX_FEUDS = 3; T.MAX_ALLIES = 5;
  T.enabled = cfg => !!cfg && cfg.rulesRev >= T.REV && cfg.ties !== 'off';
  T.on = w => !!w && T.enabled(w.cfg);
  const rng = w => w.rng.ties || (w.rng.ties = new LES.RNG(`${w.cfg.seed}|ties`));
  const here = p => !!p && p.alive && !p.away && !p.inst;
  const adultHere = p => here(p) && p.adult;
  const st = w => w.ties || (w.ties = { list: [], v: 0, started: 0, allied: 0, ended: 0, peace: 0, court: 0, helped: 0, helpSum: 0, assaults: 0, passed: 0, byWhy: {}, allyWhy: {}, endHow: {} });
  T.state = st;
  const pat = p => (p.pers && p.pers.pat !== undefined ? p.pers.pat : 50) / 100;
  const resp = p => (p.pers && p.pers.resp !== undefined ? p.pers.resp : 50) / 100;

  // What a feud or an alliance is about (the log says "Fell out with X over <why>").
  T.WHY = {
    neighbours: 'a neighbours\' dispute', customers: 'a business rivalry', work: 'trouble at work', fired: 'being fired', inheritance: 'the inheritance',
    breakup: 'the break-up', election: 'the election', sport: 'a sports rivalry', sides: 'a friend\'s quarrel', family: 'an old family feud', copying: 'copied work',
  };
  T.ALLY_WHY = {
    neighbours: 'good neighbours', work: 'colleagues', congregation: 'the congregation', trade: 'business', cleanup: 'the flood clean-up',
    openhouse: 'the open house', friends: 'old friends', inlaws: 'a marriage in the family', council: 'the council', rival: 'a common rival', campaign: 'the campaign',
  };

  // ---- The index: each person's ties (rebuilt when the list changes) ----
  const cache = new WeakMap();
  const index = w => {
    const s = st(w); let c = cache.get(w);
    if (!c || c.v !== s.v || c.list !== s.list) {
      c = { v: s.v, list: s.list, m: new Map() };
      for (const t of s.list) for (const id of [t.a, t.b]) { const l = c.m.get(id); if (l) l.push(t); else c.m.set(id, [t]); }
      cache.set(w, c);
    }
    return c.m;
  };
  const changed = w => { st(w).v++; };
  const NONE = [];
  T.of = (w, p) => (w.ties && p ? index(w).get(p.id) || NONE : NONE);
  T.feuds = (w, p) => T.of(w, p).filter(t => t.k === 'feud');
  T.allies = (w, p) => T.of(w, p).filter(t => t.k === 'ally');
  T.other = (t, p) => (t.a === p.id ? t.b : t.a);
  T.between = (w, a, b) => (a && b ? T.of(w, a).find(t => t.a === b.id || t.b === b.id) || null : null);
  T.isFeud = (w, a, b) => { const t = T.between(w, a, b); return !!t && t.k === 'feud'; };
  T.isAlly = (w, a, b) => { const t = T.between(w, a, b); return !!t && t.k === 'ally'; };
  // The hottest enemy (heat >= 55) a person can reach, or null (crime: a feud settled by force).
  T.hotEnemy = (w, p) => { let best = null, bh = 55; for (const t of T.of(w, p)) if (t.k === 'feud' && t.heat >= bh) { const q = w.people[T.other(t, p)]; if (adultHere(q)) { best = q; bh = t.heat; } } return best; };

  const related = (w, a, b) => LES.Family.related(w, a, b);
  const canTie = (w, a, b) => adultHere(a) && adultHere(b) && a !== b && a.partnerId !== b.id;

  // ---- Starting and ending ----
  T.feud = function (w, a, b, why, heat, o) {
    if (!T.on(w) || !canTie(w, a, b)) return null;
    let t = T.between(w, a, b);
    if (t && t.k === 'feud') { t.heat = Math.min(100, t.heat + Math.round(heat / 3)); return t; }
    if (t && t.k === 'ally') { if (heat < 45) return null; end(w, t, 'fellout'); } // a bad enough falling-out ends an alliance
    if (T.feuds(w, a).length >= T.MAX_FEUDS || T.feuds(w, b).length >= T.MAX_FEUDS) return null;
    t = { a: a.id, b: b.id, k: 'feud', why, since: w.day, heat: Math.round(U.clamp(heat, 10, 100)) };
    if (o && o.fam) t.fam = o.fam; // an inherited family feud: the families' names
    const s = st(w); s.list.push(t); changed(w); s.started++; s.byWhy[why] = (s.byWhy[why] || 0) + 1;
    a.stress = Math.min(100, a.stress + 4); b.stress = Math.min(100, b.stress + 4);
    const over = T.WHY[why] || why, loud = t.heat >= 60 && !(o && o.quiet);
    P.log(w, a, `Fell out with ${P.name(b)} over ${over}`, 'social', loud ? 1 : 0);
    P.log(w, b, `Fell out with ${P.name(a)} over ${over}`, 'social', 0);
    if (t.heat >= 50 && !(o && o.noSides)) sides(w, t, a, b);
    return t;
  };
  T.ally = function (w, a, b, why, o) {
    if (!T.on(w) || !canTie(w, a, b)) return null;
    let t = T.between(w, a, b);
    if (t) { if (t.k === 'ally') t.heat = Math.min(100, t.heat + 10); return t.k === 'ally' ? t : null; }
    if (T.allies(w, a).length >= T.MAX_ALLIES || T.allies(w, b).length >= T.MAX_ALLIES) return null;
    t = { a: a.id, b: b.id, k: 'ally', why, since: w.day, heat: Math.round((o && o.heat) || 40) };
    const s = st(w); s.list.push(t); changed(w); s.allied++; s.allyWhy[why] = (s.allyWhy[why] || 0) + 1;
    const by = T.ALLY_WHY[why] || why;
    P.log(w, a, `Became allies with ${P.name(b)} (${by})`, 'social', 0);
    P.log(w, b, `Became allies with ${P.name(a)} (${by})`, 'social', 0);
    return t;
  };
  // how: 'faded', 'peace' (festival), 'elder', 'court', 'gone' (died or left), 'fellout' (an alliance broken), 'drift'
  function end(w, t, how, where) {
    const s = st(w), i = s.list.indexOf(t);
    if (i < 0) return;
    s.list.splice(i, 1); changed(w);
    s.endHow[`${t.k}.${how}`] = (s.endHow[`${t.k}.${how}`] || 0) + 1;
    if (t.k !== 'feud') return;
    s.ended++;
    const a = w.people[t.a], b = w.people[t.b];
    if (how === 'gone' || !here(a) || !here(b)) return;
    const long = w.day - t.since >= 730;
    if (['peace', 'elder', 'talk', 'council'].includes(how)) { // talk: they talked it through; council: mediation
      s.peace++;
      for (const x of [a, b]) { x.stress = Math.max(0, x.stress - 6); x.happy = Math.min(100, x.happy + 4); }
      const at = how === 'elder' ? ' with an elder\'s help' : how === 'council' ? ' through the council' : how === 'talk' ? '' : ` at ${where || 'the festival'}`;
      P.log(w, a, `Made peace with ${P.name(b)}${at}`, 'social', long ? 1 : 0);
      P.log(w, b, `Made peace with ${P.name(a)}${at}`, 'social', 0);
    } else if (how === 'faded') {
      P.log(w, a, `Let the quarrel with ${P.name(b)} go`, 'social', 0);
      P.log(w, b, `Let the quarrel with ${P.name(a)} go`, 'social', 0);
    }
  }
  T.end = end;
  // Two people with a tie met (an open house, a clean-up): a feud may end, an alliance grows.
  T.met = function (w, a, b, where) {
    if (!T.on(w) || !a || !b) return;
    const t = T.between(w, a, b), R = rng(w);
    if (t && t.k === 'feud') { if (t.heat < 75 && R.next() < 0.35) end(w, t, 'peace', where === 'openhouse' ? 'the open house' : 'the festival'); }
    else if (t) t.heat = Math.min(100, t.heat + 5);
    else if (where === 'cleanup' && R.next() < 0.02) T.ally(w, a, b, 'cleanup');
    else if (where === 'openhouse' && R.next() < 0.005) T.ally(w, a, b, 'openhouse');
  };

  // A close ally takes your side (they fall out with your enemy); your enemy's enemies become your allies.
  function sides(w, t, a, b) {
    const R = rng(w);
    for (const [me, foe] of [[a, b], [b, a]]) {
      for (const al of T.allies(w, me)) {
        const q = w.people[T.other(al, me)];
        if (al.heat >= 60 && q !== foe && R.next() < 0.15) T.feud(w, q, foe, 'sides', t.heat * 0.5, { noSides: true, quiet: true });
      }
      for (const f of T.feuds(w, foe)) {
        const q = w.people[T.other(f, foe)];
        if (q !== me && f !== t && R.next() < 0.2) T.ally(w, me, q, 'rival');
      }
    }
  }

  // ---- Hooks called from other systems ----
  // Labour: someone was fired; the boss (the business's manager) is to blame.
  T.onFired = function (w, p, job) {
    if (!T.on(w) || !job) return;
    const b = job.biz >= 0 ? w.biz[job.biz] : null; let boss = b && b.managerId >= 0 ? w.people[b.managerId] : null;
    if (!b) for (const q of w.living) if (adultHere(q) && q !== p && q.job && q.job.place === job.place && q.job.level > job.level && (!boss || q.job.level > boss.job.level)) boss = q; // the most senior colleague
    if (boss && boss !== p && rng(w).next() < 0.35 + 0.3 * (1 - pat(p))) T.feud(w, p, boss, 'fired', 40 + 25 * (1 - pat(p)));
  };
  // Family: a bitter break-up (more with children to argue over).
  T.onBreakup = function (w, a, b) {
    if (!T.on(w)) return;
    const kids = (a.children || []).some(id => (b.children || []).includes(id) && here(w.people[id]) && !w.people[id].adult);
    if (rng(w).next() < (kids ? 0.4 : 0.25) * (1.4 - 0.4 * (pat(a) + pat(b)))) T.feud(w, a, b, 'breakup', 45 + (kids ? 10 : 0), { quiet: true });
  };
  // Sport: two townspeople on the same podium; after the second time they are rivals.
  T.podium = function (w, p, place, ev, sid) {
    if (!T.on(w) || !p.adult) return;
    const s = st(w), key = `${w.day}|${ev}|${sid}`;
    if (!s.pod || s.pod.key !== key) s.pod = { key, ids: [] };
    for (const id of s.pod.ids) {
      const q = w.people[id], k = id < p.id ? `${id}|${p.id}` : `${p.id}|${id}`;
      s.riv = s.riv || {}; s.riv[k] = (s.riv[k] || 0) + 1;
      if (s.riv[k] >= 2 && rng(w).next() < 0.3) T.feud(w, p, q, 'sport', 30, { quiet: true });
    }
    s.pod.ids.push(p.id);
  };
  // Elections: what this voter makes of a candidate they are tied to (government.js decide).
  T.vote = function (w, p, cand) {
    if (!T.on(w)) return 0;
    const t = T.between(w, p, cand);
    let u = t ? (t.k === 'ally' ? 0.4 + 0.6 * t.heat / 100 : -(0.6 + 0.8 * t.heat / 100)) : 0;
    for (const f of T.of(w, cand)) if (f.k === 'feud' && f.heat >= 60) { u -= 0.08; break; } // a bitter public feud
    return u;
  };
  // Council: the leader's allies count as loyal (cronyism, like relatives).
  T.loyal = (w, p, pres) => (T.on(w) && T.isAlly(w, p, pres) ? 0.7 : 0);
  // Hiring: the owner favours an ally (or an ally's son or daughter), never an enemy or an enemy's child.
  T.hireMul = function (w, p, v) {
    if (!T.on(w) || !v || !(v.biz >= 0)) return 1;
    const b = w.biz[v.biz], m = b && b.managerId >= 0 ? w.people[b.managerId] : null;
    if (!m || m === p) return 1;
    const who = [p].concat((p.parents || []).map(id => w.people[id]).filter(here));
    if (who.some(x => T.isFeud(w, x, m))) return 0.3;
    if (who.some(x => T.isAlly(w, x, m))) return 1.25;
    return 1;
  };
  // Business: feuding rival owners undercut each other; allied owners trade (finance.js, monthly sales).
  const bizCache = new WeakMap();
  T.bizF = function (w, b) {
    if (!T.on(w) || !w.ties || !w.ties.list.length) return 1;
    let c = bizCache.get(w);
    if (!c || c.day !== w.day || c.v !== st(w).v) {
      c = { day: w.day, v: st(w).v, m: new Map() };
      const byMgr = new Map(); for (const x of w.biz) if (x.open && x.managerId >= 0) byMgr.set(x.managerId, x);
      for (const t of st(w).list) {
        const x = byMgr.get(t.a), y = byMgr.get(t.b);
        if (!x || !y) continue;
        if (t.k === 'feud' && t.heat >= 40 && x.type === y.type) { c.m.set(x.id, (c.m.get(x.id) || 1) * 0.93); c.m.set(y.id, (c.m.get(y.id) || 1) * 0.93); }
        if (t.k === 'ally' && x.type !== y.type) { c.m.set(x.id, (c.m.get(x.id) || 1) * 1.02); c.m.set(y.id, (c.m.get(y.id) || 1) * 1.02); }
      }
      bizCache.set(w, c);
    }
    return c.m.get(b.id) || 1;
  };
  // Crime: how much a bitter feud adds to the monthly temptation (crime.js), and the assault itself.
  T.temptation = (w, p) => (T.on(w) && T.hotEnemy(w, p) ? 0.35 : 0);
  T.onAssault = function (w, p, v) {
    if (!T.on(w)) return;
    const t = T.between(w, p, v);
    if (t && t.k === 'feud') { t.heat = Math.min(100, t.heat + 15); st(w).assaults++; }
  };

  // ---- Every month: what starts, what cools, what ends ----
  const K = { neighbours: 0.035, colleagues: 0.03, rivals: 0.012, allyNeighbours: 0.05, allyWork: 0.05, allyCongregation: 0.05, allyTrade: 0.02 };
  T.K = K;
  function month(w) {
    if (!T.on(w)) return;
    const R = rng(w), s = st(w);
    // 1. Ties to people who died or left end; the rest cool down or flare up.
    const blocks = new Map(), work = new Map(), heads = [], workers = [], devout = [];
    const FL = LES.Floods;
    for (const p of w.living) {
      if (!adultHere(p)) continue;
      if (p.isHead && p.homeId >= 0 && FL) { const k = FL.blockOf(w, p.homeId); if (k >= 0) { heads.push(p); const l = blocks.get(k); if (l) l.push(p); else blocks.set(k, [p]); } }
      if (p.job && p.job.place >= 0 && p.job.commuteTo === undefined) { workers.push(p); const l = work.get(p.job.place); if (l) l.push(p); else work.set(p.job.place, [p]); }
      if ((p.relig || 0) >= 60) devout.push(p);
    }
    const sameBlock = (a, b) => FL && a.homeId >= 0 && b.homeId >= 0 && FL.blockOf(w, a.homeId) === FL.blockOf(w, b.homeId);
    const sameWork = (a, b) => a.job && b.job && a.job.place >= 0 && a.job.place === b.job.place;
    for (const t of s.list.slice()) {
      const a = w.people[t.a], b = w.people[t.b];
      if (!a || !b || !a.alive || !b.alive || a.away || b.away) { end(w, t, 'gone'); continue; }
      if (a.inst || b.inst) continue; // in prison or rehab: nothing changes
      const meet = sameBlock(a, b) || sameWork(a, b);
      if (t.k === 'feud') {
        t.heat -= 0.8 + 1.6 * (pat(a) + pat(b)) / 2;
        if (meet && R.next() < 0.25) t.heat += 3; // they keep running into each other
        t.heat = Math.min(100, t.heat);
        for (const x of [a, b]) { x.stress = Math.min(100, x.stress + t.heat / 25); x.happy = Math.max(0, x.happy - t.heat / 50); }
        if (t.heat < 8) { end(w, t, 'faded'); continue; }
        // An elder helps them make peace (a parent or grandparent of either, 65 or over, a responsible person).
        if (t.heat < 60 && R.next() < 0.03) {
          const elder = [a, b].flatMap(x => x.parents || []).map(id => w.people[id]).find(e => here(e) && P.age(w, e) >= 65 && resp(e) >= 0.6);
          if (elder) { end(w, t, 'elder'); continue; }
        }
        // The small-claims court: a bitter feud, and one side would rather go to the law.
        if (t.heat >= 45 && MONEY.has(t.why) && R.next() < 0.04 * Math.max(resp(a), resp(b))) { court(w, t, a, b, R); continue; } // a money dispute: one side would rather go to the law
        // A long feud passes to the next generation: a grown child takes it up against the other family.
        if (w.day - t.since >= 5 * 365 && t.heat >= 40 && R.next() < 0.02) inherit(w, t, a, b, R);
      } else {
        t.heat += meet ? 1 : -1.5;
        if (t.heat < 10) { end(w, t, 'drift'); continue; }
        t.heat = Math.min(100, t.heat);
        // An ally helps in hard times: a gift of up to a month's living costs, at most once in six months.
        for (const [x, y] of [[a, b], [b, a]]) {
          if (x.cash < (x.mcost || 0) && (t.help || -1e9) < w.day - 180 && y.cash > 6 * (y.mcost || 0) && resp(y) >= 0.4 && R.next() < 0.5) {
            const amt = Math.round(Math.min(Math.max(x.mcost || 0, w.px(300)), y.cash * 0.05));
            if (amt > 0) {
              w.ledger.move(y, 'cash', x, 'cash', amt); t.help = w.day; s.helped++; s.helpSum += amt;
              P.log(w, x, `${P.name(y)} helped out with ${U.fmtMoney(amt)}`, 'money', 0);
              P.log(w, y, `Helped ${P.name(x)} out with ${U.fmtMoney(amt)}`, 'money', 0);
            }
          }
        }
      }
    }
    // 2. New feuds and alliances: a few people sampled each month (the cost stays small in a big town).
    const n = Math.max(1, Math.round(heads.length / 25));
    for (let i = 0; i < n && heads.length > 1; i++) { // neighbours
      const a = heads[Math.floor(R.next() * heads.length)], l = blocks.get(FL.blockOf(w, a.homeId)) || [];
      const b = l[Math.floor(R.next() * l.length)];
      if (!b || b === a || b.homeId === a.homeId || related(w, a, b)) continue;
      const close = ['flat', 'kampung', 'terrace'].includes((w.town.buildings[a.homeId] || {}).kind) ? 1.4 : 1, imp = 1.6 - (pat(a) + pat(b)) * 0.8;
      const x = R.next();
      if (x < K.neighbours * close * imp) T.feud(w, a, b, 'neighbours', 25 + 30 * (1 - (pat(a) + pat(b)) / 2));
      else if (x > 1 - K.allyNeighbours * (resp(a) + resp(b))) T.ally(w, a, b, 'neighbours');
    }
    const nw = Math.max(1, Math.round(workers.length / 25));
    for (let i = 0; i < nw && workers.length > 1; i++) { // colleagues
      const a = workers[Math.floor(R.next() * workers.length)], l = work.get(a.job.place) || [];
      const b = l[Math.floor(R.next() * l.length)];
      if (!b || b === a || related(w, a, b)) continue;
      const x = R.next();
      if (x < K.colleagues * (1.6 - (pat(a) + pat(b)) * 0.8)) T.feud(w, a, b, 'work', 25 + 25 * (1 - (pat(a) + pat(b)) / 2));
      else if (x > 1 - K.allyWork * (0.5 + (a.att[C.CHA] + b.att[C.CHA]) / 20)) T.ally(w, a, b, 'work');
    }
    const nd = Math.max(1, Math.round(devout.length / 40));
    for (let i = 0; i < nd && devout.length > 1; i++) { // the congregation
      const a = devout[Math.floor(R.next() * devout.length)], b = devout[Math.floor(R.next() * devout.length)];
      if (a !== b && a.rel === b.rel && !related(w, a, b) && R.next() < K.allyCongregation * 2) T.ally(w, a, b, 'congregation');
    }
    // Business: owners of the same kind of shop are rivals; one whose shop closed this month blames the other.
    const open = w.biz.filter(b => b.open && b.managerId >= 0), byType = new Map();
    for (const b of open) { const l = byType.get(b.type); if (l) l.push(b); else byType.set(b.type, [b]); }
    for (const b of w.biz) {
      if (b.open || b.closedDay === null || w.day - b.closedDay > 31 || b.tiesSeen) continue;
      b.tiesSeen = true;
      const rival = (byType.get(b.type) || [])[0], o = w.people[b.managerId >= 0 ? b.managerId : b.founderId];
      if (rival && o && R.next() < 0.3) T.feud(w, o, w.people[rival.managerId], 'customers', 55);
    }
    for (const l of byType.values()) {
      if (l.length < 2 || R.next() > 0.5) continue;
      const x = l[Math.floor(R.next() * l.length)], y = l[Math.floor(R.next() * l.length)];
      if (x === y) continue;
      const a = w.people[x.managerId], b = w.people[y.managerId];
      if (a && b && !related(w, a, b) && R.next() < K.rivals * 2 * (1.6 - (pat(a) + pat(b)) * 0.8)) T.feud(w, a, b, 'customers', 35);
    }
    if (open.length > 1 && R.next() < 0.5) { // owners who trade with each other
      const x = open[Math.floor(R.next() * open.length)], y = open[Math.floor(R.next() * open.length)];
      const a = w.people[x.managerId], b = w.people[y.managerId];
      if (x.type !== y.type && a && b && R.next() < K.allyTrade * 10 * (resp(a) + resp(b))) T.ally(w, a, b, 'trade');
    }
    // Elections: after a count, the losers and the winner; the leader and the officials.
    const g = w.gov, el = g && g.elections && g.elections[g.elections.length - 1];
    if (el && el.day > (s.elDay || -1) && w.day - el.day <= 40) {
      s.elDay = el.day;
      const win = el.cands.slice().sort((x, y) => y.votes - x.votes)[0], wp = win && w.people[win.id];
      for (const c of el.cands) { const q = w.people[c.id]; if (wp && q && q !== wp && R.next() < 0.25 + 0.35 * (1 - pat(q))) T.feud(w, q, wp, 'election', 35 + 25 * (1 - pat(q))); }
      if (wp && g.officials) for (const k in g.officials) { const o = g.officials[k], q = o && o.id >= 0 ? w.people[o.id] : null; if (q && q !== wp && R.next() < 0.5) T.ally(w, q, wp, 'council'); }
    }
  }
  const MONEY = new Set(['neighbours', 'customers', 'inheritance', 'breakup', 'fired']);
  function court(w, t, a, b, R) {
    const s = st(w), L = w.ledger, fee = w.px(1500);
    for (const x of [a, b]) { const pay = Math.min(Math.max(0, x.cash), fee); if (pay > 0) L.spend(x, 'cash', 'MARKET', pay); x.stress = Math.min(100, x.stress + 6); }
    const sa = a.att[C.INT] + a.att[C.CHA] + R.normal(0, 3), sb = b.att[C.INT] + b.att[C.CHA] + R.normal(0, 3), [win, lose] = sa >= sb ? [a, b] : [b, a];
    const award = Math.min(Math.max(0, lose.cash), Math.round(w.px(R.range(1000, 8000))));
    if (award > 0) L.move(lose, 'cash', win, 'cash', award);
    s.court++;
    w.pushFeed({ day: w.day, pid: win.id, text: `${P.name(win)} won a small-claims case against ${P.name(lose)} (${U.fmtMoney(award)})`, cat: 'social', imp: 1 });
    P.log(w, win, `Won a small-claims case against ${P.name(lose)} (${U.fmtMoney(award)})`, 'social', 0);
    P.log(w, lose, `Lost a small-claims case to ${P.name(win)} (${U.fmtMoney(award)})`, 'social', 0);
    if (R.next() < 0.5) end(w, t, 'court'); else t.heat = Math.max(20, t.heat - 35);
  }
  function inherit(w, t, a, b, R) {
    const kidsOf = x => (x.children || []).map(id => w.people[id]).filter(c => adultHere(c) && P.age(w, c) >= 20);
    const ka = kidsOf(a), kb = kidsOf(b);
    if (!ka.length || !kb.length) return;
    const x = ka[Math.floor(R.next() * ka.length)], y = kb[Math.floor(R.next() * kb.length)];
    if (related(w, x, y) || x.partnerId === y.id) return;
    const fam = t.fam || [a.last, b.last];
    if (T.feud(w, x, y, 'family', t.heat * 0.7, { fam, quiet: true })) {
      st(w).passed++;
      w.pushFeed({ day: w.day, pid: x.id, text: `The ${fam[0]}–${fam[1]} feud passed to a new generation`, cat: 'social', imp: 1 });
    }
  }
  // On a festival's first day, people who celebrate it may make peace (relatives more often: the reunion).
  function day(w) {
    if (!T.on(w) || !w.ties || !w.ties.list.length || !LES.Calendar || !LES.Calendar.festivalStarts) return;
    const f = LES.Calendar.festivalStarts(w.day);
    if (!f || !LES.Society || !LES.Society.celebrates) return;
    const R = rng(w);
    for (const t of st(w).list.slice()) {
      if (t.k !== 'feud' || t.heat >= 70) continue;
      const a = w.people[t.a], b = w.people[t.b];
      if (!here(a) || !here(b) || !LES.Society.celebrates(a, f.id) || !LES.Society.celebrates(b, f.id)) continue;
      if (R.next() < (related(w, a, b) ? 0.3 : 0.15)) end(w, t, 'peace', f.name);
    }
  }
  // A death: the heirs may fall out over a large inheritance; a feud of the deceased may pass to a grown child.
  function death(w, p) {
    if (!T.on(w)) return;
    const R = rng(w), kids = (p.children || []).map(id => w.people[id]).filter(c => adultHere(c));
    if (kids.length >= 2 && p.nw > w.px(150000) && R.next() < 0.3) {
      const x = kids[Math.floor(R.next() * kids.length)], y = kids.find(c => c !== x);
      if (y && R.next() < 1.2 - (resp(x) + resp(y)) / 2) T.feud(w, x, y, 'inheritance', 45, { quiet: true });
    }
    for (const t of T.feuds(w, p)) {
      const foe = w.people[T.other(t, p)];
      if (!adultHere(foe) || t.heat < 40 || !kids.length || R.next() > 0.25) continue;
      const heir = kids[Math.floor(R.next() * kids.length)];
      if (!related(w, heir, foe) && T.feud(w, heir, foe, 'family', t.heat * 0.6, { fam: t.fam || [p.last, foe.last], quiet: true })) st(w).passed++;
    }
  }
  // A marriage: the two families' heads become allies (in-laws).
  function coupled(w, a, b) {
    if (!T.on(w)) return;
    const pa = (a.parents || []).map(id => w.people[id]).find(adultHere), pb = (b.parents || []).map(id => w.people[id]).find(adultHere);
    if (pa && pb && rng(w).next() < 0.5) T.ally(w, pa, pb, 'inlaws');
  }

  // ---- Summary (report, Society tab) ----
  T.summary = function (w) {
    const s = st(w), L = s.list;
    const feuds = L.filter(t => t.k === 'feud'), allies = L.filter(t => t.k === 'ally');
    const adults = w.living.filter(adultHere).length || 1;
    const top = feuds.slice().sort((x, y) => (y.heat - x.heat) || (x.since - y.since)).slice(0, 8);
    return {
      feuds: feuds.length, allies: allies.length, started: s.started, allied: s.allied, ended: s.ended, peace: s.peace, court: s.court,
      helped: s.helped, helpSum: s.helpSum, assaults: s.assaults, passed: s.passed, byWhy: Object.assign({}, s.byWhy), allyWhy: Object.assign({}, s.allyWhy),
      endHow: Object.assign({}, s.endHow), inFeud: new Set(feuds.flatMap(t => [t.a, t.b])).size / adults, top,
      longest: feuds.reduce((m, t) => Math.max(m, w.day - t.since), 0),
    };
  };
  T.test = { month, day, death, coupled, court, inherit, rng, index };

  LES.Systems.register({
    id: 'ties', order: 158, enabled: T.enabled,
    month, day,
    death(w, p) { death(w, p); },
    coupled,
    hireWeight: (w, p, v) => T.hireMul(w, p, v),
    hash(w, parts) { const s = st(w); parts.push(s.list.length, s.started, s.ended, Math.round(s.list.reduce((a, t) => a + t.heat, 0))); },
    snapshot(w, row) { const s = st(w); row.feuds = s.list.filter(t => t.k === 'feud').length; row.allies = s.list.length - row.feuds; },
  });
})(globalThis.LES = globalThis.LES || {});
