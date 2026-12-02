// Talent careers, step 2 (rules revision 18, Dec 2026): the arts scene (js/sim/talent.js holds the engine).
// - The arts centre (block 'a', js/data/town.js): an arts centre (stage, studio, gallery), a gaming café and a
//   sculpture garden, built on an empty lot (keeping one free) once the town has 250 people. Talent jobs then work
//   there (musicians, artists and actors at the arts centre; pro gamers at the gaming café).
// - The yearly calendar: the art exhibition (March), the town concert (May), the theatre show (July), the e-sports
//   tournament (August), the
//   school play (October; children and teens), the national contests (December; rated 68+, against a simulated
//   national field, prize money). Prizes, fame and awards; the results reach the town feed.
// - Agencies: a real agency signs a good semi-professional (rated 66+, likelier when known): more paid months, a
//   better chance to turn professional and more fame; it takes 15% of gig pay. It drops them if they fall away.
// - Fake agents: young hopefuls (16-35, daring and not careful) may pay a "fee" to a fake agent who disappears (a
//   parent pays for a teen). The money leaves town; stress and disappointment follow.
// - Copying: a musician or artist (not careful) may copy a better rival's work. Caught half the time: fame lost,
//   and the rival may start a feud (rules revision 17's ties, reason 'copying'); not caught: a little fame.
// Its own dice (w.rng.talents), so the engine's dice are unchanged by these events.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, TA = LES.Talent;
  const TS = LES.TalentScene = {};
  const rng = w => w.rng.talents || (w.rng.talents = new LES.RNG(`${w.cfg.seed}|talents`));
  const st = w => TA.state(w);
  const here = p => p.alive && !p.away && !p.inst;
  const active = p => TA.active(p) && here(p);
  TS.CENTRE_MIN = 250;
  TS.EVENTS = { exhibition: 'art exhibition', concert: 'town concert', theatre: 'theatre show', tournament: 'e-sports tournament', play: 'school play', nationals: 'national contests' };
  TS.NATIONAL = { music: 'national music contest', art: 'national art prize', acting: 'national drama awards', esports: 'national e-sports finals' };
  const PLACE = ['first', 'second', 'third'];

  // The arts centre: once, on a free lot (one is always kept free).
  TS.hasCentre = w => !!(w.town.kinds.artscentre && w.town.kinds.artscentre.length);
  function centre(w) {
    const t = w.town;
    if (TS.hasCentre(w) || w.living.length < TS.CENTRE_MIN || t.lots.filter(id => !t.buildings[id].built).length < 2) return;
    if (LES.growTown(t, 'a')) {
      w.townVersion++; st(w).centreDay = w.day;
      for (const p of w.living) if (p.job && p.job.talent) p.job.place = TA.place(w, p.job.jobId);
      w.pushFeed({ day: w.day, pid: -1, text: 'The new Arts Centre opened, with a gaming café next door', cat: 'arts', imp: 1 });
    }
  }
  // A performance on the night: rating, luck (more for the daring) and nerve.
  TS.perf = (w, p, R) => TA.rating(p) + R.normal(0, 5 * (0.7 + 0.6 * p.pers.risk / 100)) + (p.pers.res - 50) / 12 - (p.stress - 40) / 15;
  const fame = (p, n) => { p.talent.fame = U.clamp(Math.round(((p.talent.fame || 0) + n) * 10) / 10, 0, 100); };
  const prize = (w, p, amt) => { if (amt > 0) { w.ledger.pay('EMPLOYER', p, 'cash', amt); p.earned.gigs += amt; p.monthIncome += amt; st(w).prizes = (st(w).prizes || 0) + amt; } };
  function award(w, p, place, ev, imp) {
    const t = p.talent;
    t.awards = t.awards || { n: 0, list: [] };
    t.awards.n++; t.awards.list.push({ e: ev, pl: place, y: w.date.year });
    if (t.awards.list.length > 12) t.awards.list.shift();
    P.log(w, p, `Won ${PLACE[place]} prize at the ${ev}`, 'arts', place === 0 ? imp : Math.max(0, imp - 1));
  }
  // A town event: the entrants perform, the best three win prizes and fame; the audience enjoys it.
  function event(w, R, key, fid, minAge, maxAge, prizes, fames) {
    const ent = w.living.filter(p => active(p) && p.talent.id === fid && P.age(w, p) >= minAge && P.age(w, p) <= maxAge && TA.rating(p) >= 30)
      .map(p => ({ p, v: TS.perf(w, p, R) })).sort((a, b) => b.v - a.v || a.p.id - b.p.id).slice(0, 16);
    if (ent.length < 2) return null;
    const ev = TS.EVENTS[key];
    ent.slice(0, 3).forEach((x, i) => { award(w, x.p, i, ev, 1); prize(w, x.p, w.px(prizes[i])); fame(x.p, fames[i]); });
    for (const x of ent) x.p.stress = Math.max(0, x.p.stress - 2);
    for (const q of w.living) if (here(q) && P.isAdult(w, q) && R.next() < 0.15) q.happy = Math.min(100, q.happy + 1); // a night out for part of the town
    const s = st(w); s.events = s.events || {}; s.events[key] = { y: w.date.year, n: ent.length, win: ent[0].p.id };
    w.pushFeed({ day: w.day, pid: ent[0].p.id, text: `${ent.length} took part in the ${ev}; ${P.name(ent[0].p)} won`, cat: 'arts', imp: 1 });
    return ent;
  }
  // The school play: children and teens; the lead is the best young actor (or any child who acts, music or art).
  function schoolPlay(w, R) {
    const kids = w.living.filter(p => active(p) && !P.isAdult(w, p) && P.age(w, p) >= 8 && (p.talent.id === 'acting' || R.next() < 0.3));
    if (kids.length < 3) return;
    const lead = kids.map(p => ({ p, v: TS.perf(w, p, R) + (p.talent.id === 'acting' ? 10 : 0) })).sort((a, b) => b.v - a.v || a.p.id - b.p.id)[0].p;
    P.log(w, lead, 'Played the lead in the school play', 'arts', 1); fame(lead, 1);
    for (const p of kids) { p.happy = Math.min(100, p.happy + 3); for (const id of p.parents) { const q = w.people[id]; if (q && here(q)) q.happy = Math.min(100, q.happy + 2); } }
    const s = st(w); s.events = s.events || {}; s.events.play = { y: w.date.year, n: kids.length, win: lead.id };
    w.pushFeed({ day: w.day, pid: lead.id, text: `${kids.length} children were in the school play; ${P.name(lead)} played the lead`, cat: 'arts', imp: 0 });
  }
  // The national contests: the town's best against a simulated national field (only the strongest place).
  const NPRIZE = [20000, 8000, 4000];
  function nationals(w, R) {
    for (const f of TA.FIELDS) {
      const ent = w.living.filter(p => active(p) && p.talent.id === f.id && P.age(w, p) >= 16 && TA.rating(p) >= 68);
      if (!ent.length) continue;
      const field = Array.from({ length: 30 }, () => ({ p: null, v: R.normal(76, 6) }));
      const res = ent.map(p => ({ p, v: TS.perf(w, p, R) })).concat(field).sort((a, b) => b.v - a.v);
      res.slice(0, 3).forEach((x, i) => { if (x.p) { award(w, x.p, i, TS.NATIONAL[f.id], 2); prize(w, x.p, w.px(NPRIZE[i])); fame(x.p, [8, 5, 3][i]); } });
      for (const p of ent) if (!res.slice(0, 3).some(x => x.p === p)) fame(p, 1); // (being there gets you noticed a little)
      st(w).nationals = (st(w).nationals || 0) + ent.length;
    }
  }

  // Agencies, fake agents and copying (monthly).
  TS.agentChance = (w, p) => (TA.rating(p) >= 66 ? 0.04 * (1 + (p.talent.fame || 0) / 20) : 0);
  TS.scamChance = (w, p) => { const a = P.age(w, p); return a >= 16 && a <= 35 && TA.rating(p) >= 35 && !p.talent.agent && !TA.isPro(p) ? 0.003 * (0.5 + p.pers.risk / 100) * (1.5 - p.pers.resp / 100) : 0; };
  TS.copyChance = (w, p) => 0.006 * (1.5 - p.pers.resp / 100) * (1.3 - p.pers.dis / 100);
  const me = w => (w.player && w.player.played && w.player.id >= 0 ? w.player.id : -1);
  function monthly(w, R) {
    const s = st(w);
    for (const p of w.living) {
      if (!active(p)) { if (p.talent && p.talent.agent && !TA.active(p)) p.talent.agent = undefined; continue; }
      const t = p.talent;
      // A real agency: signs the good, drops those who fall away.
      if (t.agent && !t.semi && !TA.isPro(p)) { t.agent = undefined; P.log(w, p, 'Was dropped by their talent agency', 'arts', 0); }
      else if (!t.agent && t.semi && p.id !== me(w) && R.next() < TS.agentChance(w, p)) { t.agent = w.day; s.signed = (s.signed || 0) + 1; P.log(w, p, 'Signed with a talent agency', 'arts', 1); }
      // A fake agent.
      if (p.id !== me(w) && R.next() < TS.scamChance(w, p)) {
        const payer = TA.payer(w, p), fee = Math.round(w.px(800 + 2200 * R.next()) / 100) * 100;
        if (payer && payer.cash - payer.mcost >= fee && w.ledger.spend(payer, 'cash', 'MERCHANT', fee)) {
          P.log(w, p, `Paid ${U.fmtMoney(fee)} to a fake talent agent, who disappeared`, 'arts', 1);
          if (payer !== p) P.log(w, payer, `Paid ${U.fmtMoney(fee)} to a fake talent agent for ${P.name(p)}`, 'money', 0);
          p.stress = Math.min(100, p.stress + 10); p.happy = Math.max(0, p.happy - 6); if (payer !== p) payer.stress = Math.min(100, payer.stress + 5);
          s.scams = (s.scams || 0) + 1; s.scamLoss = (s.scamLoss || 0) + fee;
          if (s.scams % 3 === 0) w.pushFeed({ day: w.day, pid: p.id, text: 'Police warned of a fake talent agent who took fees from young hopefuls and vanished', cat: 'crime', imp: 0 });
        }
      }
      // Copying a better rival's work (music and art, the semi-professional and the professional).
      if ((t.id === 'music' || t.id === 'art') && (t.semi || TA.isPro(p)) && p.id !== me(w) && R.next() < TS.copyChance(w, p)) {
        const r = TA.rating(p), v = w.living.filter(q => q !== p && active(q) && q.talent.id === t.id && TA.rating(q) > r && (q.talent.semi || TA.isPro(q))).sort((a, b) => TA.rating(b) - TA.rating(a) || a.id - b.id)[0];
        if (!v) continue;
        s.copied = (s.copied || 0) + 1;
        if (R.next() < 0.5) {
          s.caught = (s.caught || 0) + 1;
          t.fame = Math.max(0, Math.round(((t.fame || 0) - 10) * 10) / 10); if (!t.fame) delete t.fame;
          p.stress = Math.min(100, p.stress + 8);
          P.log(w, p, `Was caught copying ${P.name(v)}'s work`, 'arts', 1);
          P.log(w, v, `Found that ${P.name(p)} had copied their work`, 'arts', 1);
          w.pushFeed({ day: w.day, pid: p.id, text: `${P.name(p)} was caught copying ${P.name(v)}'s work`, cat: 'arts', imp: 0 });
          if (LES.Ties && LES.Ties.on(w) && R.next() < 0.6) LES.Ties.feud(w, v, p, 'copying', 55, { noSides: true });
        } else fame(p, 1);
      }
    }
  }

  TS.day = function (w) {
    if (!TA.on(w) || !w.talent) return;
    const R = rng(w), d = w.date;
    if (d.dom === 1) { centre(w); monthly(w, R); }
    if (d.month === 2 && d.dom === 10) event(w, R, 'exhibition', 'art', 14, 99, [3000, 1500, 800], [3, 2, 1]);
    if (d.month === 4 && d.dom === 18) event(w, R, 'concert', 'music', 14, 99, [3000, 1500, 800], [3, 2, 1]);
    if (d.month === 6 && d.dom === 26) event(w, R, 'theatre', 'acting', 14, 99, [3000, 1500, 800], [3, 2, 1]);
    if (d.month === 7 && d.dom === 5) event(w, R, 'tournament', 'esports', 12, 40, [5000, 2000, 1000], [3, 2, 1]);
    if (d.month === 9 && d.dom === 25) schoolPlay(w, R);
    if (d.month === 11 && d.dom === 5) nationals(w, R);
  };
  TS.test = { monthly: w => monthly(w, rng(w)), event: (w, key, fid) => event(w, rng(w), key, fid, 14, 99, [3000, 1500, 800], [3, 2, 1]), nationals: w => nationals(w, rng(w)), schoolPlay: w => schoolPlay(w, rng(w)), centre };
  TS.summary = function (w) {
    const s = st(w) || {}, L = w.living.filter(p => p.talent && p.talent.awards);
    return { centre: TS.hasCentre(w), events: s.events || {}, awards: L.reduce((a, p) => a + p.talent.awards.n, 0), signed: w.living.filter(p => p.talent && p.talent.agent).length, scams: s.scams || 0, scamLoss: s.scamLoss || 0, copied: s.copied || 0, caught: s.caught || 0, prizes: s.prizes || 0 };
  };
  LES.Systems.register({ id: 'talentscene', order: 153, enabled: TA.enabled, day: TS.day });
})(globalThis.LES = globalThis.LES || {});
