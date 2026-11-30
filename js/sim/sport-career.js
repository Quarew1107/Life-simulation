// Sports careers, step 2 (rules revision 15, Nov 2026): careers and money (js/sim/sport.js holds the sports engine).
// - Sport jobs (C.SPORT_JOBS), outside the town's job market: professional athlete, sports coach, physiotherapist.
//   Pay follows each country's police wage (athlete 1.15x, coach 1.05x, physio 1.25x), more for better athletes.
// - Scouts (every year at the school games, in September): the best teens for their age (13-19) win an academy place:
//   free coaching of quality 0.7 until 20 or a contract. The Sports funding law gives more or fewer places.
// - The town club: a town of 450+ people has a club in the country's favourite team sport (football, or basketball in
//   the USA and China), with a squad of one player per 100 people (at most 16) from townspeople rated 55+, a coach (the
//   best ex-player who can coach) and a physio (injuries heal a third faster). Season contracts (one or two years) are
//   renewed while the player is good enough; else they end.
// - Individual pros: a racket, swimming or running athlete rated 77+ (ages 16-36) can turn professional, paid by the
//   federation and sponsors. A team player rated 80+ may sign for a big-city club (a commuter job, paid much more).
// - Fame (0-100) grows with a pro's rating and fades without; famous athletes earn sponsor money (with charisma).
// - The Sports funding law (none / basic / strong): the treasury pays part of children's coaching fees (25% / 50%)
//   and funds more academy places; it costs the treasury and goes to a council vote like any other law.
// - Pros are a tiny share of workers; sport jobs are not laid off by the business cycle or promoted by level.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, SP = LES.Sport;
  const SC = LES.SportCareer = {};
  const w6 = (int, str, per, cha, agi, end) => [int, str, per, cha, agi, end];
  C.SPORT_JOBS = {
    athlete: { id: 'athlete', title: 'Professional Athlete', req: null, w: w6(0, 0.3, 0.2, 0, 0.3, 0.2), diff: 6, cat: 'manual', place: 'gym', risk: 'physical', sportJob: true, freq: 0 },
    sportscoach: { id: 'sportscoach', title: 'Sports Coach', req: null, w: w6(0.3, 0, 0.2, 0.4, 0, 0.1), diff: 5, cat: 'office', place: 'gym', sportJob: true, freq: 0 },
    physio: { id: 'physio', title: 'Physiotherapist', req: ['VOC', 'BACH'], w: w6(0.3, 0.1, 0.4, 0.2, 0, 0), diff: 5.5, cat: 'medical', place: 'gym', sportJob: true, freq: 0 },
  };
  const PAY = { athlete: 1.15, sportscoach: 1.05, physio: 1.25 };
  LES.Countries.on('sport jobs', () => { const base = C.JOB_BY_ID.police ? C.JOB_BY_ID.police.salary : 3000; for (const [k, j] of Object.entries(C.SPORT_JOBS)) { j.salary = Math.round(base * PAY[k] / 100) * 100; C.JOB_BY_ID[k] = j; } });
  SC.CLUB_MIN = 450; SC.PER_PLAYER = 100; SC.SQUAD_MAX = 16; SC.SIGN = 55; SC.PRO = 77; SC.CITY = 80;
  SC.FUNDING = { none: { fee: 0, places: 0.5 }, basic: { fee: 0.25, places: 1 }, strong: { fee: 0.5, places: 1.5 } };
  const st = w => w.sport;
  const rng = w => w.rng.sportc || (w.rng.sportc = new LES.RNG(`${w.cfg.seed}|sportc`));
  const here = p => p.alive && !p.away && !p.inst;
  const country = w => LES.Countries.of(w.cfg) || 'my';
  SC.teamSport = w => { const pop = SP.POP[country(w)] || SP.POP.my; return pop.basketball > pop.football ? 'basketball' : 'football'; };
  SC.funding = w => (w.gov && w.gov.laws.sportFunding !== undefined ? w.gov.laws.sportFunding : ((LES.Gov && LES.Gov.LAW_BY_KEY && LES.Gov.LAW_BY_KEY.sportFunding) || {}).def || 'basic');
  SC.isPro = p => !!p.job && (p.job.jobId === 'athlete' || p.job.sportCity === true);
  SC.squadSize = w => (w.living.length >= SC.CLUB_MIN ? Math.min(SC.SQUAD_MAX, Math.floor(w.living.length / SC.PER_PLAYER)) : 0);
  SC.squad = w => w.living.filter(p => p.job && p.job.jobId === 'athlete' && p.job.club);
  SC.wage = (w, job, rating) => Math.round(w.px(C.SPORT_JOBS[job].salary * w.macro().wageMult * U.clamp(0.6 + (rating - 55) / 40, 0.6, 1.6)) / 1000) * 1000;
  // The level a person plays at (for the cards and the report).
  SC.level = (w, p) => (!p.sport || !SP.active(p) ? 'none' : SC.isPro(p) ? (p.job.sportCity ? 'city' : p.job.club ? 'club' : 'pro') : p.sport.academy ? 'academy' : P.age(w, p) < 18 ? 'school' : 'fun');
  // Where a sport is played: the sports complex's arena, pool or courts once the town has one, else the Stadium & Gym.
  SC.VENUE = { basketball: 'arena', badminton: 'arena', pingpong: 'arena', swimming: 'aquatic', tennis: 'tennis' };
  const place = (w, sid) => { const B = w.town.byKind, v = sid && SC.VENUE[sid]; return v && B[v] !== undefined ? B[v] : B.gym !== undefined ? B.gym : B.park !== undefined ? B.park : 0; };
  // The sports complex (block 'p', js/data/town.js): built on an empty lot once the town has a club, keeping one lot free.
  function complex(w) {
    const t = w.town;
    if (!st(w).club || (t.kinds.arena && t.kinds.arena.length) || t.lots.filter(id => !t.buildings[id].built).length < 2) return;
    if (LES.growTown(t, 'p')) { w.townVersion++; st(w).complexDay = w.day; for (const p of w.living) if (p.job && p.job.sport && p.sport) p.job.place = place(w, p.job.jobId === 'athlete' ? p.sport.id : st(w).club.sport); }
  }
  function sign(w, p, job, rating, extra) {
    LES.Labour.hire(w, p, { job: C.SPORT_JOBS[job], salary: SC.wage(w, job, rating), place: place(w, job === 'athlete' && p.sport ? p.sport.id : st(w).club ? st(w).club.sport : null) }, 1);
    Object.assign(p.job, { sport: true, contractEnd: w.day + 365 * (rating >= 70 ? 2 : 1) }, extra || {});
    if (p.sport) p.sport.academy = undefined;
    st(w).signed = (st(w).signed || 0) + 1;
  }
  SC.signPlayer = (w, p, job, rating, extra) => sign(w, p, job, rating, extra); // (Play a Life: a try-out or a contract you asked for)
  const free = (w, p) => here(p) && P.isAdult(w, p) && !p.retired && p.manages < 0 && !(p.job && p.job.sport) && !(p.sport && p.sport.ban > w.day) && !(w.player && w.player.played && w.player.id === p.id) && !p.enrol;
  // A contract: renewed while the player stays good enough (and young enough), else it ends.
  function contracts(w) {
    for (const p of w.living) {
      const j = p.job;
      if (!j || !j.sport || j.contractEnd > w.day) continue;
      if (j.jobId === 'athlete') {
        const s = SP.sportOf(p), r = SP.rating(p), a = P.age(w, p), bar = j.club ? SC.SIGN : SC.PRO - 4;
        if (SP.active(p) && r >= bar - 3 && a <= (s ? s.peak[1] + 6 : 36)) { j.contractEnd = w.day + 365; j.salary = Math.max(j.salary, SC.wage(w, 'athlete', r)); continue; }
        LES.Labour.endJob(w, p, 'contract ended'); st(w).ended = (st(w).ended || 0) + 1;
      } else j.contractEnd = w.day + 365; // coaches and physios stay while the club does
    }
  }
  // The town club: a squad from the town's best players of its sport, a coach and a physio.
  function club(w) {
    const n = SC.squadSize(w), sid = SC.teamSport(w);
    const s = st(w);
    if (!n) { if (s.club) { for (const p of w.living) if (p.job && p.job.sport && p.job.club) LES.Labour.endJob(w, p, 'club closed'); s.club = null; } return; }
    if (!s.club) s.club = { sport: sid, since: w.day };
    const squad = SC.squad(w);
    if (squad.length < n) {
      const cand = w.living.filter(p => free(w, p) && p.sport && p.sport.id === sid && SP.active(p) && !SP.injured(w, p) && SP.rating(p) >= SC.SIGN && P.age(w, p) <= 36).sort((a, b) => SP.rating(b) - SP.rating(a) || a.id - b.id);
      for (const p of cand.slice(0, n - squad.length)) {
        const pay = SC.wage(w, 'athlete', SP.rating(p));
        if (p.job && p.job.salary > pay * 1.3) continue; // a well-paid job is not given up for the club
        sign(w, p, 'athlete', SP.rating(p), { club: true });
      }
    }
    for (const job of ['sportscoach', 'physio']) {
      if (w.living.some(p => p.job && p.job.jobId === job && p.job.club)) continue;
      const pool = job === 'sportscoach'
        ? w.living.filter(p => free(w, p) && p.sport && p.sport.id === sid && p.sport.best >= 65 && P.age(w, p) >= 25 && P.age(w, p) <= 65 && !SC.isPro(p)).sort((a, b) => SP.coachQ(w, b) - SP.coachQ(w, a) || a.id - b.id)
        : w.living.filter(p => free(w, p) && P.hasCred(p, C.SPORT_JOBS.physio.req) && P.age(w, p) <= 60).sort((a, b) => (b.att[C.PER] + b.att[C.INT]) - (a.att[C.PER] + a.att[C.INT]) || a.id - b.id);
      const p = pool.find(q => !q.job || q.job.salary < SC.wage(w, job, 60));
      if (p) sign(w, p, job, 60, { club: true });
    }
  }
  // Individual pros and big-city clubs: the very best turn professional.
  function pros(w, R) {
    const team = SC.teamSport(w);
    for (const p of w.living) {
      if (!free(w, p) || !p.sport || !SP.active(p) || SP.injured(w, p)) continue;
      const s = SP.sportOf(p), a = P.age(w, p), r = SP.rating(p);
      if (a < 16 || a > 36) continue;
      if (s.kind === 'team') {
        if (r >= SC.CITY && R.next() < 0.2) {
          const pay = Math.round(SC.wage(w, 'athlete', r) * 2.5 / 1000) * 1000;
          if (!p.job || p.job.salary < pay) {
            LES.Labour.hire(w, p, { job: C.SPORT_JOBS.athlete, salary: pay, place: (w.town.byKind.station !== undefined ? w.town.byKind.station : place(w)) }, 1);
            Object.assign(p.job, { sport: true, sportCity: true, contractEnd: w.day + 730 }); p.sport.academy = undefined; st(w).city = (st(w).city || 0) + 1;
          }
        }
      } else if (s.id !== team && r >= SC.PRO && R.next() < 0.25) {
        const pay = SC.wage(w, 'athlete', r);
        if (!p.job || p.job.salary < pay * 1.2) sign(w, p, 'athlete', r);
      }
    }
  }
  // Scouts at the school games: the best teens for their age win an academy place (free coaching).
  SC.expect = a => 30 + (a - 13) * 4; // a typical good rating at that age
  function scouts(w, R) {
    const places = Math.max(1, Math.round(w.living.length / 100 * SC.FUNDING[SC.funding(w)].places));
    for (const p of w.living) if (p.sport && p.sport.academy && (P.age(w, p) >= 20 || !SP.active(p))) p.sport.academy = undefined;
    const now = w.living.filter(p => p.sport && p.sport.academy).length;
    const cand = w.living.filter(p => here(p) && p.sport && SP.active(p) && !p.sport.academy && !SC.isPro(p) && P.age(w, p) >= 13 && P.age(w, p) < 20 && SP.rating(p) >= SC.expect(P.age(w, p)) + 8)
      .sort((a, b) => (SP.rating(b) - SC.expect(P.age(w, b))) - (SP.rating(a) - SC.expect(P.age(w, a))) || a.id - b.id);
    for (const p of cand.slice(0, Math.max(0, places - now))) { p.sport.academy = w.day; if (p.sport.coach >= 0) p.sport.coach = -1; st(w).scouted = (st(w).scouted || 0) + 1; }
  }
  // Fame and sponsors.
  function fame(w) {
    for (const p of w.living) {
      if (!p.sport) continue;
      const sp = p.sport, f0 = sp.fame || 0;
      const gain = SC.isPro(p) ? Math.max(0, (SP.rating(p) - 60) / 15) * (p.job.sportCity ? 1.5 : 1) : 0;
      sp.fame = U.clamp(Math.round((f0 * 0.985 + gain) * 10) / 10, 0, 100);
      if (!sp.fame) delete sp.fame;
      if (sp.fame >= 30 && here(p)) {
        const amt = Math.round(w.px(80 * (sp.fame - 30) * (0.6 + p.att[C.CHA] / 25)) / 100) * 100;
        if (amt > 0) { w.ledger.pay('EMPLOYER', p, 'cash', amt); p.earned.gigs += amt; p.monthIncome += amt; st(w).sponsors = (st(w).sponsors || 0) + amt; }
      }
    }
  }
  // The treasury's share of children's coaching fees (the Sports funding law), before the payer pays the rest.
  SC.feeShare = (w, p) => (w.gov && !P.isAdult(w, p) ? SC.FUNDING[SC.funding(w)].fee : 0);
  // The physio: injuries of club players heal a third faster.
  SC.healF = (w, p) => (p.job && p.job.club && w.living.some(q => q.job && q.job.jobId === 'physio' && q.job.club) ? 0.67 : 1);

  SC.month = function (w) {
    const R = rng(w);
    contracts(w);
    club(w);
    complex(w);
    pros(w, R);
    if (w.date.month === 8 && st(w).scoutYear !== w.date.year) { st(w).scoutYear = w.date.year; scouts(w, R); }
    fame(w);
  };
  // Laws: what Sports funding would mean for one person (a Year-1 RM a month), and its cost to the treasury.
  SC.lawValue = (w, p, val) => { let kids = 0; for (const id of p.careOf) { const c = w.people[id]; if (c.alive && !c.adult && c.sport && SP.active(c)) kids++; } return SC.FUNDING[val].fee * 300 * kids + (p.job && p.job.sport ? 30 * SC.FUNDING[val].places : 0); };
  SC.lawCost = (w, val) => { const kids = w.living.filter(p => p.sport && SP.active(p) && p.sport.coach >= 0 && !P.isAdult(w, p)).length; return SC.FUNDING[val].fee * 300 * kids + SC.FUNDING[val].places * 400 * Math.max(1, w.living.length / 100); };
  SC.check = function (w) {
    const errs = [];
    for (const p of w.living) {
      const j = p.job;
      if (j && j.sport && !C.SPORT_JOBS[j.jobId]) errs.push(`sport: ${p.id} has a sport job ${j.jobId}`);
      if (j && j.jobId === 'athlete' && !p.sport) errs.push(`sport: ${p.id} is a pro with no sport`);
      if (p.sport && p.sport.academy && SC.isPro(p)) errs.push(`sport: ${p.id} is a pro and in the academy`);
    }
    const sq = SC.squad(w).length;
    if (sq > SC.SQUAD_MAX) errs.push(`sport: a squad of ${sq}`);
    return errs;
  };
  SC.summary = function (w) {
    const workers = w.living.filter(p => p.job).length, pros = w.living.filter(SC.isPro);
    return { club: st(w) && st(w).club ? st(w).club.sport : null, squad: SC.squad(w).length, pros: pros.length, city: pros.filter(p => p.job.sportCity).length, share: workers ? pros.length / workers : 0,
      coaches: w.living.filter(p => p.job && p.job.jobId === 'sportscoach').length, physios: w.living.filter(p => p.job && p.job.jobId === 'physio').length,
      academy: w.living.filter(p => p.sport && p.sport.academy).length, famous: w.living.filter(p => p.sport && p.sport.fame >= 30).length,
      payAvg: pros.length ? Math.round(pros.reduce((a, p) => a + p.job.salary, 0) / pros.length) : 0, funding: SC.funding(w) };
  };
})(globalThis.LES = globalThis.LES || {});
