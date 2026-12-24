// Play a Life, sports careers step 4 (Nov 2026): your sport (js/sim/sport.js, sport-career.js, sport-comp.js).
// The town no longer starts, stops or coaches the played character's sport by itself: you decide.
// - TAKE_UP_SPORT { sport }: start a sport (7-60; a child's school team is free). A child in the football, athletics or
//   swimming club takes up that sport by itself.
// - TRAIN { load }: light / normal / hard for a month (TRAIN_HARD and TRAIN_LIGHT, for the moments, do the same).
// - FIND_COACH { pid } / LEAVE_COACH: a coach decides whether to take you (their places, your level, the fee).
// - TRY_OUT: a teen (13-19) tries for the academy, an adult for the town club; the coach or scouts decide.
// - ENTER_EVENT: an open tournament or race now, against a simulated field: a result, a small prize for the top
//   three (adults), form and fame; you can watch it in the stadium.
// - SIGN_CONTRACT: ask for a professional contract (or, as a pro, a better one); the club or federation decides.
// - RETIRE_SPORT: stop competing (a sport job ends).
// - BECOME_COACH (25+, best skill 55+), TAKE_STUDENT { pid } (their family decides), COACH_CHILD { pid } (free).
// - USE_SUPPLEMENT (18+): skill and form now; each month while it lasts a test may catch it: a two-year ban.
// - TAKE_BRIBE (18+): money to lose on purpose; maybe caught: a three-year ban, a fine and a criminal record.
// - REPORT_BRIBE (18+): you report an approach; the town respects it.
// - REST (existing): an injury heals faster.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, Pl = LES.Player, SP = LES.Sport;
  const SC = () => LES.SportCareer, SPC = () => LES.SportComp;
  const st = w => w.player;
  const on = w => !!SP && SP.on(w);
  const here = q => !!q && q.alive && !q.away && !q.inst;
  const active = p => !!p.sport && SP.active(p);
  const banned = (w, p) => !!p.sport && p.sport.ban > w.day;
  const name = q => P.name(q);
  const sportP = (w, p) => ({ sport: { key: `sport.${p.sport ? p.sport.id : ''}` } });
  const bond = (w, id) => { const b = st(w).bonds || {}; return b[id] === undefined ? 30 : b[id]; };
  const setBond = (w, id, v) => { (st(w).bonds = st(w).bonds || {})[id] = U.clamp(Math.round(v), 0, 100); };
  const rep = (w, d) => { const s = st(w); s.rep = U.clamp((s.rep === undefined ? 50 : s.rep) + d, 0, 100); };
  // The last event you took part in, for "watch your match" (kind team / duel / race).
  function remember(w, ev) { st(w).sportLast = Object.assign({ day: w.day }, ev); }
  Pl.sportLast = w => st(w).sportLast || null;
  // A team match's timeline: goals or baskets at moments through the game.
  Pl.teamTimeline = (R, a, b) => { const ev = []; for (let i = 0; i < a; i++) ev.push({ f: R.next(), side: 0 }); for (let i = 0; i < b; i++) ev.push({ f: R.next(), side: 1 }); return ev.sort((x, y) => x.f - y.f).map(e => ({ f: Math.round((0.05 + 0.9 * e.f) * 1000) / 1000, side: e.side })); };
  // The tournament (ENTER_EVENT): rounds against simulated rivals; a race against five.
  function tournament(w, p, R) {
    const s = SP.sportOf(p), age = P.age(w, p), lvl = age < 18 ? 30 + (age - 7) * 3 : 58, prizes = [1500, 800, 400];
    const me = () => SPC().perf(w, p, R, true);
    if (s.kind === 'timed') {
      const rivals = [0, 1, 2, 3, 4].map(() => R.normal(lvl, 8));
      const mine = me(), all = rivals.map(v => ({ v, me: false })).concat([{ v: mine, me: true }]).sort((x, y) => y.v - x.v), place = all.findIndex(x => x.me);
      const field = all.map(x => ({ me: x.me, t: SPC().time(s.id, x.v) }));
      if (field[place]) SPC().timedResult && SPC().timedResult(w, p, s.id, field[place].t);
      remember(w, { kind: 'race', sport: s.id, field, place });
      return { place, time: SPC().fmtTime(s.id, field[place].t), prize: age >= 18 && place < 3 ? prizes[place] : 0 };
    }
    let round = 0, last = null;
    const rounds = 3; // quarter-final, semi-final, final
    for (; round < rounds; round++) {
      const o = R.normal(lvl + round * 2, 6), mine = me(), win = R.next() < 1 / (1 + Math.exp(-(mine - o) / 6));
      if (s.kind === 'team') { const a = Math.max(0, Math.round((win ? 2 : 0.6) + R.normal(0, 1))), b = Math.max(0, Math.round((win ? 0.6 : 2) + R.normal(0, 1))); last = { a: win ? Math.max(a, b + 1) : Math.min(a, Math.max(0, b - 1)), b: win ? Math.min(b, a) : Math.max(b, a + 1) }; }
      else { const lose = Math.round(U.clamp(21 - 6 + R.normal(0, 4) - Math.abs(mine - o) / 3, 5, 19)); last = win ? { a: 21, b: lose } : { a: lose, b: 21 }; }
      if (!win) break;
    }
    const place = round >= rounds ? 0 : round === rounds - 1 ? 1 : round === rounds - 2 ? 2 : 3;
    remember(w, { kind: s.kind === 'team' ? 'team' : 'duel', sport: s.id, a: last.a, b: last.b, events: s.kind === 'team' ? Pl.teamTimeline(R, last.a, last.b) : null, place, round });
    return { place, score: `${last.a}-${last.b}`, prize: age >= 18 && place < 3 ? prizes[place] : 0 };
  }
  Object.assign(Pl.HANDLERS, {
    TAKE_UP_SPORT: {
      hours: 1, cooldown: 30, minAge: 7, maxAge: 60, key: a => `sport:${a.sport}`,
      check(w, p, a) { return !on(w) ? 'off' : !SP.BY_ID[a.sport] ? 'bad_args' : active(p) && p.sport.id === a.sport ? 'already' : null; },
      params(w, p, a) { return SP.BY_ID[a.sport] ? { sport: { key: `sport.${a.sport}` } } : {}; }, // (no 'sport.undefined' when the sport is missing: evening retest)
      run(w, p, a) {
        const old = p.sport, same = old && old.id === a.sport;
        if (active(p)) SP.stop(w, p);
        SP.start(w, p, SP.BY_ID[a.sport], same ? old.skill : 0);
        if (same) Object.assign(p.sport, { best: old.best, inj: old.inj, medals: old.medals, pb: old.pb, fame: old.fame, taught: old.taught });
        st(w).played = true;
        return { code: 'ok', params: { sport: { key: `sport.${a.sport}` } } };
      },
    },
    TRAIN: {
      hours: 0, cooldown: 7, minAge: 7, key: () => 'train',
      check(w, p, a) { return !on(w) ? 'off' : !active(p) ? 'no_sport' : !SP.LOADS[a.load] ? 'bad_args' : null; },
      params(w, p, a) { return Object.assign(sportP(w, p), { load: { key: `sport.load.${a.load}` } }); },
      run(w, p, a) { p.sport.load = a.load; p.sport.loadUntil = a.load === 'normal' ? undefined : w.day + 30; if (a.load === 'hard') p.stress = Math.min(100, p.stress + 2); st(w).played = true; return { code: a.load, params: sportP(w, p) }; },
    },
    FIND_COACH: {
      hours: 2, cooldown: 14, minAge: 7, key: a => `coach:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        if (!active(p)) return 'no_sport';
        const c = w.people[a.pid];
        if (!here(c) || !c.sport || c.sport.id !== p.sport.id || c === p || c.sport.best < SP.COACH_MIN) return 'not_found';
        if (p.sport.coach === c.id) return 'already';
        if (SP.studentsOf(w, c).length >= SP.STUDENTS_MAX) return 'full';
        const pay = SP.payer(w, p), fee = SP.fee(w, SP.coachQ(w, c));
        return !pay ? 'no_payer' : pay !== c && pay.cash - 2 * pay.mcost < 3 * fee ? 'cant_afford' : null;
      },
      params(w, p, a) { const c = w.people[a.pid]; return { other: c ? name(c) : '', fee: c ? U.fmtMoney(SP.fee(w, SP.coachQ(w, c))) : '' }; },
      run(w, p, a) {
        const c = w.people[a.pid], R = Pl.rng(w), q = SP.coachQ(w, c), params = { other: name(c), fee: U.fmtMoney(SP.fee(w, q)) };
        st(w).played = true;
        const yes = U.clamp(0.45 + (SP.rating(p) - 60 * q) / 120 + (bond(w, c.id) - 30) / 200 + Pl.traitOdds(w, p, 'FIND_COACH'), 0.1, 0.9);
        if (R.next() >= yes) return { code: 'refused', params };
        p.sport.coach = c.id; c.sport.taught = (c.sport.taught || 0) + 1; setBond(w, c.id, bond(w, c.id) + 3);
        return { code: 'ok', params };
      },
    },
    LEAVE_COACH: {
      hours: 0, cooldown: 0, key: () => 'leavecoach',
      check(w, p) { return p.sport && p.sport.coach >= 0 ? null : 'no_coach'; },
      params(w, p) { const c = p.sport && w.people[p.sport.coach]; return { other: c ? name(c) : '' }; },
      run(w, p) { const c = w.people[p.sport.coach]; p.sport.coach = -1; return { code: 'ok', params: { other: c ? name(c) : '' } }; },
    },
    TRY_OUT: {
      hours: 4, cooldown: 90, minAge: 13, key: () => 'tryout',
      check(w, p) {
        if (!on(w)) return 'off';
        if (!active(p)) return 'no_sport';
        if (banned(w, p)) return 'banned';
        if (SP.injured(w, p)) return 'injured';
        const a = P.age(w, p);
        if (a < 20) return p.sport.academy ? 'already' : null;
        if (SC().isPro(p)) return 'already';
        const cl = w.sport.club;
        return !cl ? 'no_club' : cl.sport !== p.sport.id ? 'other_sport' : SC().squad(w).length >= SC().squadSize(w) ? 'full' : null;
      },
      params: sportP,
      run(w, p) {
        const R = Pl.rng(w), a = P.age(w, p), r = SP.rating(p) + 0.5 * SP.form(w, p) + R.normal(0, 4), params = sportP(w, p);
        st(w).played = true;
        if (a < 20) { if (r < SC().expect(a) + 4) return { code: 'refused_academy', params }; p.sport.academy = w.day; if (p.sport.coach >= 0) p.sport.coach = -1; return { code: 'academy', params }; }
        if (r < SC().SIGN) return { code: 'refused', params };
        SC().signPlayer(w, p, 'athlete', SP.rating(p), { club: true });
        return { code: 'club', params: Object.assign(params, { pay: U.fmtMoney(p.job.salary) }) };
      },
    },
    ENTER_EVENT: {
      hours: 6, cooldown: 30, minAge: 8, key: () => 'event',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_sport' : banned(w, p) ? 'banned' : SP.injured(w, p) ? 'injured' : null; },
      params: sportP,
      run(w, p) {
        const R = Pl.rng(w), res = tournament(w, p, R), params = Object.assign(sportP(w, p), { score: res.score || '', time: res.time || '', place: res.place + 1 });
        st(w).played = true;
        p.sport.form = U.clamp(p.sport.form + (res.place === 0 ? 3 : res.place >= 3 ? -2 : 1), -10, 10);
        if (res.prize) { const amt = w.px(res.prize); w.ledger.pay('EMPLOYER', p, 'cash', amt); p.earned.gigs += amt; p.monthIncome += amt; params.prize = U.fmtMoney(amt); }
        if (res.place === 0) { p.sport.fame = U.clamp((p.sport.fame || 0) + 2, 0, 100); P.log(w, p, `Won an open ${SP.name(p.sport.id)} tournament`, 'sport', 0); }
        const kind = SP.sportOf(p).kind === 'timed' ? 'race' : 'match';
        return { code: `${kind}${Math.min(res.place, 3)}`, params };
      },
    },
    SIGN_CONTRACT: {
      hours: 2, cooldown: 90, adult: true, key: () => 'contract',
      check(w, p) {
        if (!on(w)) return 'off';
        if (!active(p)) return 'no_sport';
        if (banned(w, p)) return 'banned';
        if (SC().isPro(p)) return null; // a better contract
        const s = SP.sportOf(p);
        if (s.kind === 'team') return w.sport.club && w.sport.club.sport === s.id ? (SC().squad(w).length >= SC().squadSize(w) ? 'full' : null) : 'no_club';
        return null;
      },
      params: sportP,
      run(w, p) {
        const R = Pl.rng(w), s = SP.sportOf(p), r = SP.rating(p) + R.normal(0, 3), params = sportP(w, p);
        st(w).played = true;
        if (SC().isPro(p)) {
          if (r < (p.job.club ? SC().SIGN : SC().PRO) + 3 || R.next() < 0.4 || (Pl.payTop && p.job.salary * 1.1 > Pl.payTop(w, p))) return { code: 'no_raise', params };
          p.job.salary = Math.round(p.job.salary * 1.1 / 1000) * 1000; p.job.contractEnd = Math.max(p.job.contractEnd, w.day + 365);
          return { code: 'raise', params: Object.assign(params, { pay: U.fmtMoney(p.job.salary) }) };
        }
        const bar = s.kind === 'team' ? SC().SIGN : SC().PRO - 3;
        if (r < bar) return { code: 'refused', params };
        SC().signPlayer(w, p, 'athlete', SP.rating(p), s.kind === 'team' ? { club: true } : {});
        return { code: 'ok', params: Object.assign(params, { pay: U.fmtMoney(p.job.salary) }) };
      },
    },
    RETIRE_SPORT: {
      hours: 0, cooldown: 30, key: () => 'retiresport',
      check(w, p) { return active(p) ? null : 'no_sport'; },
      params: sportP,
      run(w, p) { const params = sportP(w, p); if (p.job && p.job.sport && p.job.jobId === 'athlete') LES.Labour.endJob(w, p, 'retired from sport'); SP.stop(w, p); st(w).played = true; P.log(w, p, `Retired from ${SP.name(p.sport.id)}`, 'sport', 0); return { code: 'ok', params }; },
    },
    BECOME_COACH: {
      hours: 2, cooldown: 30, adult: true, key: () => 'becomecoach',
      check(w, p) { return !on(w) ? 'off' : !p.sport ? 'no_sport' : P.age(w, p) < 25 ? 'too_young' : p.sport.best < SP.COACH_MIN ? 'not_good_enough' : p.sport.coaching ? 'already' : null; },
      params: sportP,
      run(w, p) { p.sport.coaching = w.day; st(w).played = true; return { code: 'ok', params: Object.assign(sportP(w, p), { fee: U.fmtMoney(SP.fee(w, SP.coachQ(w, p))) }) }; },
    },
    TAKE_STUDENT: {
      hours: 2, cooldown: 7, adult: true, key: a => `student:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        if (!p.sport || !p.sport.coaching) return 'not_coach';
        const q = w.people[a.pid];
        if (!here(q) || !active(q) || q.sport.id !== p.sport.id || q === p) return 'not_found';
        if (q.sport.coach === p.id) return 'already';
        return SP.studentsOf(w, p).length >= SP.STUDENTS_MAX ? 'full' : null;
      },
      params(w, p, a) { const q = w.people[a.pid]; return { other: q ? name(q) : '' }; },
      run(w, p, a) {
        const q = w.people[a.pid], R = Pl.rng(w), pay = SP.payer(w, q), fee = SP.fee(w, SP.coachQ(w, p)), params = { other: name(q), fee: U.fmtMoney(fee) };
        st(w).played = true;
        const cur = q.sport.coach >= 0 ? SP.coachQ(w, w.people[q.sport.coach]) : 0;
        const yes = !pay || pay.cash - 2 * pay.mcost < 3 * fee ? 0 : U.clamp(0.3 + (SP.coachQ(w, p) - cur) + (bond(w, q.id) - 30) / 150, 0.05, 0.9);
        if (R.next() >= yes) return { code: 'refused', params };
        q.sport.coach = p.id; q.sport.academy = undefined; p.sport.taught = (p.sport.taught || 0) + 1; setBond(w, q.id, bond(w, q.id) + 4);
        return { code: 'ok', params };
      },
    },
    COACH_CHILD: {
      hours: 2, cooldown: 30, adult: true, key: a => `coachkid:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        const q = w.people[a.pid];
        if (!q || !p.children.includes(q.id) || !here(q) || P.isAdult(w, q) || P.age(w, q) < 7) return 'not_found';
        if (!p.sport || p.sport.best < 30) return 'not_good_enough';
        return active(q) && q.sport.coach === p.id ? 'already' : null;
      },
      params(w, p, a) { const q = w.people[a.pid]; return Object.assign(sportP(w, p), { other: q ? name(q) : '' }); },
      run(w, p, a) {
        const q = w.people[a.pid], params = Object.assign(sportP(w, p), { other: name(q) });
        if (!active(q) || q.sport.id !== p.sport.id) SP.start(w, q, SP.BY_ID[p.sport.id], q.sport && q.sport.id === p.sport.id ? q.sport.skill : 0);
        q.sport.coach = p.id; q.sport.academy = undefined; setBond(w, q.id, bond(w, q.id) + 5); q.happy = Math.min(100, q.happy + 3);
        st(w).played = true;
        return { code: 'ok', params };
      },
    },
    USE_SUPPLEMENT: {
      hours: 0, cooldown: 180, adult: true, key: () => 'supplement',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_sport' : banned(w, p) ? 'banned' : null; },
      params: sportP,
      run(w, p) { const sp = p.sport; sp.doped = w.day + 180; sp.form = U.clamp(sp.form + 6, -10, 10); sp.skill = Math.min(100, sp.skill + 2); sp.best = Math.max(sp.best, sp.skill); st(w).played = true; return { code: 'ok', params: sportP(w, p) }; },
    },
    TAKE_BRIBE: {
      hours: 0, cooldown: 365, adult: true, key: () => 'bribe',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_sport' : banned(w, p) ? 'banned' : null; },
      params: sportP,
      run(w, p) {
        const R = Pl.rng(w), amt = w.px(Math.round(1000 + 40 * SP.rating(p))), params = Object.assign(sportP(w, p), { amt: U.fmtMoney(amt) });
        w.ledger.pay('EMPLOYER', p, 'cash', amt); p.earned.gigs += amt; p.monthIncome += amt; p.sport.form = U.clamp(p.sport.form - 3, -10, 10);
        st(w).played = true;
        if (R.next() >= 0.35) { p.sport.fixed = (p.sport.fixed || 0) + 1; return { code: 'ok', params }; }
        Pl.sportBan(w, p, 3 * 365, 'match-fixing');
        const fine = Math.min(p.cash, amt * 2); if (fine > 0) { w.ledger.spend(p, 'cash', 'TAX', fine); if (w.gov && LES.Fiscal) LES.Fiscal.tag(w, 'fines & other', fine); }
        if (p.cr) p.cr.rec++;
        rep(w, -5);
        return { code: 'caught', params: Object.assign(params, { fine: U.fmtMoney(fine) }) };
      },
    },
    REPORT_BRIBE: {
      hours: 1, cooldown: 365, adult: true, key: () => 'reportbribe',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_sport' : null; },
      params: sportP,
      run(w, p) { rep(w, 2); p.sport.fame = U.clamp((p.sport.fame || 0) + 1, 0, 100); st(w).played = true; P.log(w, p, 'Reported an attempt to fix a match', 'sport', 1); return { code: 'ok', params: sportP(w, p) }; },
    },
  });
  for (const [k, load] of [['TRAIN_HARD', 'hard'], ['TRAIN_LIGHT', 'light']]) Pl.HANDLERS[k] = Object.assign({}, Pl.HANDLERS.TRAIN, { key: () => 'train', check: (w, p) => Pl.HANDLERS.TRAIN.check(w, p, { load }), params: (w, p) => Pl.HANDLERS.TRAIN.params(w, p, { load }), run: (w, p) => Pl.HANDLERS.TRAIN.run(w, p, { load }) });
  // A ban (doping, match-fixing): no competing; a sport job ends; fame falls.
  Pl.sportBan = function (w, p, days, why) {
    const sp = p.sport;
    sp.ban = w.day + days; sp.doped = undefined; sp.fame = Math.max(0, (sp.fame || 0) - 20); sp.academy = undefined;
    if (p.job && p.job.sport && p.job.jobId === 'athlete') LES.Labour.endJob(w, p, 'banned');
    P.log(w, p, `Banned from ${SP.name(sp.id)} for ${why}`, 'sport', 2);
  };
  // REST also helps an injury heal.
  const rest = Pl.HANDLERS.REST && Pl.HANDLERS.REST.run;
  if (rest) Pl.HANDLERS.REST.run = function (w, p, a) { const r = rest(w, p, a); if (on(w) && p.sport && SP.injured(w, p)) { p.injuredUntil = w.day + Math.ceil((p.injuredUntil - w.day) * 0.6); p.sport.form = U.clamp(p.sport.form - 1, -10, 10); } return r; };
  // Monthly: a training load lasts a month; a child in a sport club takes up that sport; a supplement may be caught.
  const CLUB_SPORT = { football: 'football', athletics: 'sprint', swimming: 'swimming' };
  Pl.MONTHLY.push(function (w, p) {
    if (!p || !p.alive || !on(w)) return;
    const sp = p.sport, s = st(w);
    if (sp && sp.loadUntil !== undefined && sp.loadUntil <= w.day) { sp.load = 'normal'; sp.loadUntil = undefined; }
    if (!active(p) && s.club && CLUB_SPORT[s.club.id] && P.age(w, p) >= 7 && !(sp && sp.stopped !== undefined && sp.id === CLUB_SPORT[s.club.id] && w.day - sp.stopped < 365)) SP.start(w, p, SP.BY_ID[CLUB_SPORT[s.club.id]], sp && sp.id === CLUB_SPORT[s.club.id] ? sp.skill : 0);
    if (sp && sp.doped > w.day && Pl.rng(w).next() < 0.06) Pl.sportBan(w, p, 2 * 365, 'doping');
  });
  // ---- The Sport card ----
  // The next event you could take part in (by the calendar of js/sim/sport-comp.js).
  Pl.sportNext = function (w, p) {
    if (!active(p)) return null;
    const a = P.age(w, p), d = w.date, list = [];
    if (SC().isPro(p) && p.job.club && w.sport.club && d.month >= 1 && d.month <= 10) list.push({ ev: 'league', day: w.day + ((5 - w.day % 7) + 7) % 7 });
    const yearDay = (m, dom) => { const start = U.dayToDate(w.day); let y = start.year; let day = (y - 1) * 365 + [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][m] + dom - 1; if (day < w.day) day += 365; return day; };
    if (a >= 7 && a < 12) list.push({ ev: 'school sports day', day: yearDay(6, 12) });
    if (a >= 12 && a < 18) list.push({ ev: 'school games', day: yearDay(8, 20) });
    if (a >= 16 && p.sport.id === 'marathon') list.push({ ev: 'town marathon', day: yearDay(10, 16) });
    if (a >= 16 && SP.sportOf(p).kind !== 'team' && SP.rating(p) >= 65) list.push({ ev: 'national championships', day: yearDay(11, 10) });
    return list.sort((x, y) => x.day - y.day)[0] || null;
  };
  Pl.sportCard = function (w, p) {
    if (!on(w) || !p || P.age(w, p) < 7) return null;
    const sp = p.sport, out = { on: active(p), sport: sp ? sp.id : null };
    if (!sp) return out;
    const coach = sp.coach >= 0 ? w.people[sp.coach] : null;
    return Object.assign(out, { rating: Math.round(SP.rating(p)), skill: Math.round(sp.skill), best: Math.round(sp.best), form: Math.round(SP.form(w, p)), load: sp.load, level: SC().level(w, p),
      coach: coach ? { id: coach.id, name: name(coach), fee: U.fmtMoney(SP.fee(w, SP.coachQ(w, coach))), q: Math.round(SP.coachQ(w, coach) * 100) } : null,
      coaches: active(p) && !coach ? SP.coaches(w, sp.id).filter(c => c !== p).map(c => ({ id: c.id, name: name(c), q: Math.round(SP.coachQ(w, c) * 100), fee: U.fmtMoney(SP.fee(w, SP.coachQ(w, c))) })).sort((x, y) => y.q - x.q || x.id - y.id).slice(0, 3) : [],
      injured: SP.injured(w, p) ? p.injuredUntil : null, banned: banned(w, p) ? sp.ban : null, medals: sp.medals ? { gold: sp.medals.gold, silver: sp.medals.silver, bronze: sp.medals.bronze } : null,
      pb: sp.pb && SPC() ? SPC().fmtTime(sp.id, sp.pb) : null, fame: Math.round(sp.fame || 0), next: Pl.sportNext(w, p), last: Pl.sportLast(w), coaching: !!sp.coaching,
      students: sp.coaching ? SP.studentsOf(w, p).map(q => ({ id: q.id, name: name(q) })) : [] });
  };
  // ---- Sport moments (SP-xxx from ChatGPT, Nov 2026): the situations and the people they name ----
  // Every situation needs the names it offers to be real people here (except {partner}); {sport} is the sport's name.
  // sportKid (7-11) / sportTeen (12-17): you play ({coach}, {parent}, a {teammate} for teens); sportScouted (13-19): in an
  // academy or well above a good rating for your age; sportBigEvent: sports day, the school games, the town marathon, the
  // nationals or the international games in the next 14 days; sportPro: a sport contract; sportInjured; sportFading:
  // 28-44, past your sport's peak, still competing; sportCoach: you coach a student whose parent is here ({student},
  // {parent}); sportCoachNew: you coach with a free place and a young player of your sport could join; sportFun: an
  // adult who plays for fun ({friend}); sportParent: your child plays ({child}, their {coach}).
  const ageOf = (w, q) => P.age(w, q);
  const same = (p, q) => here(q) && q !== p && active(q) && q.sport.id === p.sport.id;
  const coachFor = (w, p) => { // your own coach, else the club's, else the town's best coach of the sport, else its best older player
    if (!active(p)) return null;
    const own = p.sport.coach >= 0 ? w.people[p.sport.coach] : null;
    if (here(own) && own !== p) return own;
    const club = w.living.find(q => here(q) && q !== p && q.job && q.job.jobId === 'sportscoach' && q.sport && q.sport.id === p.sport.id);
    if (club) return club;
    const cs = SP.coaches(w, p.sport.id).filter(c => c !== p).sort((a, b) => SP.coachQ(w, b) - SP.coachQ(w, a) || a.id - b.id);
    if (cs.length) return cs[0];
    return w.living.filter(q => same(p, q) && ageOf(w, q) >= 22 && ageOf(w, q) <= 70 && q.sport.best >= 35).sort((a, b) => b.sport.best - a.sport.best || a.id - b.id)[0] || null;
  };
  const parentOf = (w, p) => p.parents.map(id => w.people[id]).filter(q => here(q) && P.isAdult(w, q)).sort((a, b) => a.id - b.id)[0] || null;
  const teammateOf = (w, p) => { // a clubmate first, else the nearest in age who plays the same sport (within 15 years)
    const a = ageOf(w, p), L = w.living.filter(q => same(p, q) && Math.abs(ageOf(w, q) - a) <= 15);
    const mates = p.job && p.job.club ? L.filter(q => q.job && q.job.club) : [];
    return (mates.length ? mates : L).sort((x, y) => Math.abs(ageOf(w, x) - a) - Math.abs(ageOf(w, y) - a) || x.id - y.id)[0] || null;
  };
  const friendOf = (w, p) => {
    const f = (st(w).friends || []).map(x => w.people[x.id]).filter(q => here(q) && P.isAdult(w, q));
    return f.find(q => active(q) && q.sport.id === p.sport.id) || f.find(q => active(q)) || f[0]
      || w.living.filter(q => same(p, q) && P.isAdult(w, q)).sort((a, b) => Math.abs(ageOf(w, a) - ageOf(w, p)) - Math.abs(ageOf(w, b) - ageOf(w, p)) || a.id - b.id)[0] || null;
  };
  const withParent = (w, q) => !!parentOf(w, q);
  const studentOf = (w, p) => (p.sport && p.sport.coaching ? SP.studentsOf(w, p).filter(q => !P.isAdult(w, q) && withParent(w, q)).sort((a, b) => a.id - b.id)[0] || null : null);
  const prospectOf = (w, p) => { // a young player of your sport who is not yours yet (one without a coach first)
    if (!on(w) || !p.sport || !p.sport.coaching || SP.studentsOf(w, p).length >= SP.STUDENTS_MAX) return null;
    return w.living.filter(q => here(q) && q !== p && active(q) && q.sport.id === p.sport.id && ageOf(w, q) >= 7 && !P.isAdult(w, q) && q.sport.coach !== p.id && withParent(w, q))
      .sort((a, b) => (a.sport.coach >= 0) - (b.sport.coach >= 0) || SP.rating(b) - SP.rating(a) || a.id - b.id)[0] || null;
  };
  const kidOf = (w, p) => p.children.map(id => w.people[id]).filter(q => here(q) && !P.isAdult(w, q) && ageOf(w, q) >= 7 && active(q) && !!coachFor(w, q)).sort((a, b) => a.id - b.id)[0] || null;
  const bigSoon = (w, p) => { // a big event of yours within 14 days (the league's weekly match is not one)
    if (!active(p) || SP.injured(w, p)) return false;
    const a = ageOf(w, p), s = SP.sportOf(p), y = w.date.year, soon = (m, dom) => { const t = (y - 1) * 365 + [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][m] + dom - 1; return t >= w.day && t - w.day <= 14; };
    return (a >= 7 && a < 12 && soon(6, 12)) || (a >= 12 && a < 18 && soon(8, 20))
      || (a >= 16 && (p.sport.id === 'marathon' || p.sport.id === 'sprint' || a >= 40) && soon(10, 16))
      || (a >= 16 && a <= 45 && s.kind !== 'team' && SP.rating(p) >= 65 && soon(11, 10))
      || (P.isAdult(w, p) && s.kind !== 'team' && y % 4 === 0 && (SP.rating(p) >= 84 || p.sport.champ >= y - 1) && soon(7, 20));
  };
  const scouted = (w, p) => active(p) && ageOf(w, p) >= 13 && ageOf(w, p) < 20 && (!!p.sport.academy || SP.rating(p) >= SC().expect(ageOf(w, p)) + 8);
  const fading = (w, p) => { const a = ageOf(w, p), s = SP.sportOf(p); return active(p) && a >= 28 && a < 45 && a > s.peak[1] && (SC().isPro(p) || SP.rating(p) >= 50); };
  const partnerName = (w, p) => { const q = p.partnerId !== null ? w.people[p.partnerId] : null; return here(q) ? name(q) : ''; };
  Object.assign(Pl.CONDITIONS, {
    sportKid: (w, p) => on(w) && active(p) && ageOf(w, p) >= 7 && ageOf(w, p) < 12 && !!coachFor(w, p) && !!parentOf(w, p),
    sportTeen: (w, p) => on(w) && active(p) && ageOf(w, p) >= 12 && ageOf(w, p) < 18 && !!coachFor(w, p) && !!parentOf(w, p) && !!teammateOf(w, p),
    sportScouted: (w, p) => on(w) && scouted(w, p) && !!coachFor(w, p) && !!parentOf(w, p),
    sportBigEvent: (w, p) => on(w) && bigSoon(w, p) && !!coachFor(w, p) && !!teammateOf(w, p),
    sportPro: (w, p) => on(w) && active(p) && SC().isPro(p) && !!coachFor(w, p) && !!teammateOf(w, p),
    sportInjured: (w, p) => on(w) && active(p) && SP.injured(w, p) && !!coachFor(w, p),
    sportFading: (w, p) => on(w) && fading(w, p) && !!coachFor(w, p),
    sportCoach: (w, p) => on(w) && P.isAdult(w, p) && !!studentOf(w, p),
    sportCoachNew: (w, p) => on(w) && P.isAdult(w, p) && !!prospectOf(w, p),
    sportFun: (w, p) => on(w) && active(p) && P.isAdult(w, p) && !SC().isPro(p) && !!friendOf(w, p),
    sportParent: (w, p) => on(w) && P.isAdult(w, p) && !!kidOf(w, p),
  });
  const who = (k, q) => ({ [k]: q ? name(q) : '' });
  const sportName = q => ({ sport: { key: `sport.lc.${q && q.sport ? q.sport.id : ''}` } });
  const pidOf = q => ({ pid: q ? q.id : -1 }); // the person a request in the moment acts on (a coach to visit, a student...)
  const coachP = (w, p) => { const c = coachFor(w, p); return Object.assign(sportName(p), who('coach', c), pidOf(c)); };
  const studentP = (w, p, q) => Object.assign(sportName(p), who('student', q), who('parent', q && parentOf(w, q)), pidOf(q));
  Object.assign(Pl.PARAMS, {
    sportKid: (w, p) => Object.assign(coachP(w, p), who('parent', parentOf(w, p))),
    sportTeen: (w, p) => Object.assign(coachP(w, p), who('parent', parentOf(w, p)), who('teammate', teammateOf(w, p))),
    sportScouted: (w, p) => Object.assign(coachP(w, p), who('parent', parentOf(w, p))),
    sportBigEvent: (w, p) => Object.assign(coachP(w, p), who('teammate', teammateOf(w, p))),
    sportPro: (w, p) => Object.assign(coachP(w, p), who('teammate', teammateOf(w, p)), { partner: partnerName(w, p) }),
    sportInjured: (w, p) => Object.assign(coachP(w, p), { partner: partnerName(w, p) }),
    sportFading: (w, p) => Object.assign(coachP(w, p), { partner: partnerName(w, p) }),
    sportCoach: (w, p) => studentP(w, p, studentOf(w, p)),
    sportCoachNew: (w, p) => studentP(w, p, prospectOf(w, p)),
    sportFun: (w, p) => { const f = friendOf(w, p); return Object.assign(sportName(p), who('friend', f), pidOf(f)); },
    sportParent: (w, p) => { const k = kidOf(w, p), c = k && coachFor(w, k); return Object.assign(sportName(k), who('child', k), who('coach', c), pidOf(k)); },
  });
  // The requests a sport moment makes: most need nothing; a better coach with a free place; the student it names.
  Object.assign(Pl.TARGETS, {
    sportNone: () => ({}),
    sportFindCoach: (w, p) => {
      if (!active(p)) return null;
      const c = SP.coaches(w, p.sport.id).filter(q => q !== p && q.id !== p.sport.coach && SP.studentsOf(w, q).length < SP.STUDENTS_MAX).sort((a, b) => SP.coachQ(w, b) - SP.coachQ(w, a) || a.id - b.id)[0];
      return c ? { pid: c.id } : null;
    },
    sportStudent: (w, p, item) => (item && item.params && item.params.pid >= 0 ? { pid: item.params.pid } : null),
  });
})(globalThis.LES = globalThis.LES || {});
