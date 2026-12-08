// Sports careers, step 1 (rules revision 15, Nov 2026; plan approved Nov 30 2026): the sports engine.
// - Eight sports (SPORTS): football, basketball, badminton, tennis, ping pong, swimming, sprinting, marathon. Each has
//   the attributes it needs, the personality that helps, peak ages, and how popular it is in each country.
// - A person who trains has p.sport = { id, skill (0-100), best, load, form, coach, since, last, inj }: skill is their
//   own, separate from the six attributes (children's attributes are rebuilt from their potential every year, so a
//   separate skill is what keeps childhood training).
// - Rating (0-100): 45% body fit (the sport's attributes), 45% skill, 10% game sense (intelligence, perception),
//   plus up to +-5 from the personality that suits the sport. Form on the day: rest, stress, health, injuries.
// - Training (monthly): faster for children, for the talented (potential), the disciplined, with a coach and with a
//   harder load; harder near the top. Skill fades slowly after three months without training, and after 40.
// - Injuries: more with a hard load, risk-takers and age, fewer with a coach; one to six weeks out (no training).
// - Coaches are real townspeople who were good at the sport (best skill 55+). Their quality comes from that skill,
//   charisma, intelligence and patience; they take up to 8 students for a monthly fee (paid by the student, or by a
//   parent for a child) through the town's books. A coach makes training 1.3 to 2 times faster.
// - Who plays: children pick a sport by the country's favourites and their body; some keep it as adults, a few start
//   later, and people stop with age, work and injuries.
// Older rules revisions never call any of this, so their histories and the stored fingerprints are unchanged.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P;
  const SP = LES.Sport = {};
  SP.REV = 15;
  SP.on = w => !!w && !!w.cfg && w.cfg.rulesRev >= SP.REV && w.cfg.sport !== 'off';
  const W6 = (int, str, per, cha, agi, end) => [int, str, per, cha, agi, end]; // C.INT, STR, PER, CHA, AGI, END
  SP.SPORTS = [
    { id: 'football', name: 'football', kind: 'team', w: W6(0, 0.2, 0.2, 0, 0.3, 0.3), pers: { resp: 0.5, res: 0.5 }, peak: [20, 31], venue: 'gym' },
    { id: 'basketball', name: 'basketball', kind: 'team', w: W6(0, 0.3, 0.3, 0, 0.4, 0), pers: { resp: 0.5, risk: 0.5 }, peak: [21, 31], venue: 'gym' },
    { id: 'badminton', name: 'badminton', kind: 'racket', w: W6(0, 0, 0.35, 0, 0.4, 0.25), pers: { dis: 0.5, res: 0.5 }, peak: [20, 29], venue: 'gym' },
    { id: 'tennis', name: 'tennis', kind: 'racket', w: W6(0, 0.25, 0, 0, 0.4, 0.35), pers: { res: 0.5, pat: 0.5 }, peak: [20, 30], venue: 'gym' },
    { id: 'pingpong', name: 'ping pong', kind: 'racket', w: W6(0.2, 0, 0.45, 0, 0.35, 0), pers: { pat: 0.5, dis: 0.5 }, peak: [18, 35], venue: 'gym' },
    { id: 'swimming', name: 'swimming', kind: 'timed', w: W6(0, 0.3, 0, 0, 0.2, 0.5), pers: { dis: 1 }, peak: [17, 26], venue: 'gym' },
    { id: 'sprint', name: 'sprinting', kind: 'timed', w: W6(0, 0.4, 0, 0, 0.6, 0), pers: { risk: 0.5, res: 0.5 }, peak: [20, 28], venue: 'gym' },
    { id: 'marathon', name: 'marathon', kind: 'timed', w: W6(0, 0, 0.25, 0, 0, 0.75), pers: { pat: 0.5, dis: 0.5 }, peak: [26, 38], venue: 'park' },
  ];
  SP.BY_ID = Object.fromEntries(SP.SPORTS.map(s => [s.id, s]));
  // How popular each sport is in each country (relative weights for who picks it).
  SP.POP = {
    my: { football: 3, badminton: 3, basketball: 1, tennis: 0.6, pingpong: 1, swimming: 1, sprint: 1, marathon: 1 },
    uk: { football: 4, badminton: 0.6, basketball: 0.8, tennis: 1.5, pingpong: 0.6, swimming: 1.2, sprint: 1, marathon: 1.3 },
    us: { football: 1.5, badminton: 0.4, basketball: 3.5, tennis: 1.2, pingpong: 0.5, swimming: 1.5, sprint: 1.3, marathon: 1.2 },
    cn: { football: 1.5, badminton: 2, basketball: 2.5, tennis: 0.8, pingpong: 3.5, swimming: 1.2, sprint: 0.8, marathon: 1 },
  };
  SP.LOADS = { light: { gain: 0.6, inj: 0.5 }, normal: { gain: 1, inj: 1 }, hard: { gain: 1.4, inj: 2 } };
  SP.STUDENTS_MAX = 8;
  SP.COACH_MIN = 55; // the best skill a coach needs
  const st = w => w.sport || (w.sport = { started: 0, stopped: 0, injuries: 0, coached: 0, fees: 0, seeded: false });
  const rng = w => w.rng.sport || (w.rng.sport = new LES.RNG(`${w.cfg.seed}|sport`));
  const here = p => p.alive && !p.away && !p.inst;
  const country = w => LES.Countries.of(w.cfg) || 'my';
  const dot = (a, wts) => a.reduce((s, x, i) => s + x * wts[i], 0); // weights sum to 1: a 0-10 score
  SP.sportOf = p => (p.sport ? SP.BY_ID[p.sport.id] : null);
  SP.name = id => (SP.BY_ID[id] ? SP.BY_ID[id].name : id);
  // Body fit for a sport now (0-10, from attributes) and talent (from potential).
  SP.fit = (p, s) => dot(p.att, s.w);
  SP.talent = (p, s) => dot(p.pot, s.w);
  SP.persBonus = (p, s) => Object.entries(s.pers).reduce((a, [k, v]) => a + v * (p.pers[k] - 50) / 50 * 5, 0);
  SP.rating = function (p) {
    const s = SP.sportOf(p);
    if (!s) return 0;
    const sense = (p.att[C.INT] + p.att[C.PER]) / 2;
    return U.clamp(4.5 * SP.fit(p, s) + 0.45 * p.sport.skill + 1 * sense + SP.persBonus(p, s), 0, 100);
  };
  // Form on the day (-30..+15): recent form, rest, stress, health; an injury takes most of it away.
  SP.form = (w, p) => (!p.sport ? 0 : U.clamp(p.sport.form + (p.energy - 60) / 8 - (p.stress - 40) / 10 + (p.health - 80) / 10 - (p.injuredUntil > w.day ? 25 : 0), -30, 15));
  SP.injured = (w, p) => p.injuredUntil > w.day;
  SP.ageGain = a => (a < 12 ? 1.3 : a < 18 ? 1.15 : a < 26 ? 1 : a < 36 ? 0.8 : 0.6);
  // A coach's quality (0-1): their own best skill, charisma, intelligence and patience, and experience.
  SP.coachQ = (w, c) => (!c || !c.sport ? 0 : U.clamp(0.5 * c.sport.best / 100 + 0.15 * c.att[C.CHA] / 10 + 0.15 * c.att[C.INT] / 10 + 0.15 * c.pers.pat / 100 + Math.min(0.05, (c.sport.taught || 0) / 400), 0, 1));
  SP.coachF = q => 1.3 + 0.7 * q; // training speed with a coach of quality q
  SP.fee = (w, q) => Math.round(w.px(150 + 350 * q) / 100) * 100;
  // Skill gained in a month of training (before the room near the top).
  SP.gain = function (w, p, coachQ) {
    const s = SP.sportOf(p), a = P.age(w, p), L = SP.LOADS[p.sport.load] || SP.LOADS.normal;
    const talent = 0.5 + SP.talent(p, s) / 10, dis = 0.7 + 0.6 * p.pers.dis / 100;
    return 0.8 * SP.ageGain(a) * talent * dis * L.gain * (coachQ >= 0 ? SP.coachF(coachQ) : 1) * Math.max(0, 1 - p.sport.skill / 105);
  };
  SP.injuryChance = function (w, p, hasCoach) {
    const a = P.age(w, p), L = SP.LOADS[p.sport.load] || SP.LOADS.normal;
    return 0.008 * L.inj * (0.6 + 0.8 * p.pers.risk / 100) * (a > 30 ? 1 + (a - 30) / 20 : 1) * (hasCoach ? 0.8 : 1);
  };
  // Start a sport: by the country's favourites and the body it suits.
  SP.pick = function (w, p, R) {
    const pop = SP.POP[country(w)] || SP.POP.my;
    const ws = SP.SPORTS.map(s => (pop[s.id] || 1) * Math.exp((SP.talent(p, s) - 5) / 1.5));
    let x = R.next() * ws.reduce((a, b) => a + b, 0);
    for (let i = 0; i < ws.length; i++) { x -= ws[i]; if (x <= 0) return SP.SPORTS[i]; }
    return SP.SPORTS[SP.SPORTS.length - 1];
  };
  SP.start = function (w, p, s, skill) {
    if (p.sport && p.sport.id !== s.id) for (const q of w.living) if (q.sport && q.sport.coach === p.id) q.sport.coach = -1; // a coach who changes sport lets their students go
    p.sport = { id: s.id, skill: skill || 0, best: skill || 0, load: 'normal', form: 0, coach: -1, since: w.day, last: w.day, inj: 0 };
    st(w).started++;
  };
  SP.stop = function (w, p) {
    if (!p.sport) return;
    p.sport.coach = -1; p.sport.stopped = w.day; st(w).stopped++;
  };
  SP.active = p => !!p.sport && p.sport.stopped === undefined;
  // The usual load for a townsperson: harder for the disciplined young, lighter with age.
  const loadFor = (w, p) => { const a = P.age(w, p); return a > 40 ? 'light' : p.pers.dis > 75 && a >= 12 && a < 30 ? 'hard' : 'normal'; };
  // Monthly chances to start and to stop.
  const startP = (w, p, a) => (a < 7 ? 0 : a < 18 ? 0.012 : a < 41 ? 0.002 : a <= 60 ? 0.0008 : 0) * (0.5 + (p.att[C.AGI] + p.att[C.END] + p.att[C.STR]) / 30);
  const stopP = (w, p, a) => (a < 18 ? 0.007 : a < 30 ? 0.009 : a < 45 ? 0.014 : 0.03) * (p.job && a >= 18 ? 1.2 : 1) * (p.sport.inj >= 3 ? 1.5 : 1) * (1.3 - 0.6 * p.pers.dis / 100);
  // A starting town: people of every age already play, with the skill of their years in the sport.
  function seed(w) {
    const R = rng(w);
    for (const p of w.living) {
      if (!here(p) || p.sport) continue;
      const a = P.age(w, p);
      if (a < 7 || a > 60) continue;
      const share = a < 18 ? 0.35 : a < 30 ? 0.22 : a < 45 ? 0.14 : 0.08;
      if (R.next() >= share) continue;
      const s = SP.pick(w, p, R), years = Math.min(a - 7, 12) * R.next();
      SP.start(w, p, s, 0);
      for (let m = 0; m < years * 12; m += 3) p.sport.skill = Math.min(100, p.sport.skill + 3 * 0.8 * SP.ageGain(7 + m / 12) * (0.5 + SP.talent(p, s) / 10) * (0.7 + 0.6 * p.pers.dis / 100) * Math.max(0, 1 - p.sport.skill / 105));
      p.sport.skill = Math.round(p.sport.skill * 10) / 10; p.sport.best = p.sport.skill; p.sport.load = loadFor(w, p);
    }
    st(w).seeded = true; st(w).started = 0;
  }
  // Who can pay a coach for this person: themselves as an adult, else the parent with the most cash.
  SP.payer = function (w, p) {
    if (P.isAdult(w, p)) return p;
    return p.parents.map(id => w.people[id]).filter(q => q && here(q) && P.isAdult(w, q)).sort((a, b) => b.cash - a.cash || a.id - b.id)[0] || null;
  };
  const playedId = w => (w.player && w.player.played && w.player.id >= 0 ? w.player.id : -1); // Play a Life: once you have acted, the played character makes their own sport choices (player-sport.js); before that the town is exactly as without play
  SP.coaches = (w, sid) => w.living.filter(c => here(c) && c.sport && c.sport.id === sid && c.sport.best >= SP.COACH_MIN && (c.id !== playedId(w) || !!c.sport.coaching) && P.isAdult(w, c) && P.age(w, c) >= 22 && P.age(w, c) <= 70);
  SP.studentsOf = (w, c) => w.living.filter(q => q.sport && q.sport.coach === c.id && here(q));
  // Find a coach with a free place (the best quality the payer can afford three months of).
  SP.findCoach = function (w, p, counts) {
    const pay = SP.payer(w, p);
    if (!pay) return null;
    const cs = SP.coaches(w, p.sport.id).filter(c => c !== p && (counts.get(c.id) || 0) < SP.STUDENTS_MAX);
    return cs.map(c => ({ c, q: SP.coachQ(w, c) })).filter(x => pay.cash - 2 * pay.mcost >= 3 * SP.fee(w, x.q)).sort((a, b) => b.q - a.q || a.c.id - b.c.id)[0] || null;
  };

  SP.month = function (w) {
    if (!SP.on(w)) return;
    const s = st(w);
    if (!s.seeded) seed(w);
    const R = rng(w), counts = new Map(), me = playedId(w);
    for (const p of w.living) if (p.sport && p.sport.coach >= 0) counts.set(p.sport.coach, (counts.get(p.sport.coach) || 0) + 1);
    for (const p of w.living) {
      if (!here(p)) continue;
      const a = P.age(w, p);
      if (!p.sport || !SP.active(p)) {
        if (p.id === me) continue;
        if (a <= 60 && R.next() < startP(w, p, a)) { const sp0 = p.sport && p.sport.id && R.next() < 0.7 ? SP.BY_ID[p.sport.id] : SP.pick(w, p, R), old = p.sport; SP.start(w, p, sp0, old && old.id === sp0.id ? old.skill : 0); if (old && old.id === sp0.id) { p.sport.best = old.best; p.sport.inj = old.inj; p.sport.taught = old.taught; } p.sport.load = loadFor(w, p); }
        else if (p.sport && w.day - p.sport.stopped > 90) p.sport.skill = Math.max(0, Math.round((p.sport.skill - 0.3) * 10) / 10); // (an old skill fades)
        continue;
      }
      const sp = p.sport;
      if (p.id !== me && (a > 60 || R.next() < stopP(w, p, a))) { if (sp.coach >= 0) counts.set(sp.coach, counts.get(sp.coach) - 1); SP.stop(w, p); continue; }
      // The coach: keep them while they are here and paid; else maybe look for one.
      let coach = sp.coach >= 0 ? w.people[sp.coach] : null;
      if (coach && (!here(coach) || !coach.sport || coach.sport.id !== sp.id)) { counts.set(coach.id, counts.get(coach.id) - 1); coach = null; sp.coach = -1; }
      if (coach) {
        const full = SP.fee(w, SP.coachQ(w, coach)), pay = SP.payer(w, p), gs = LES.SportCareer ? LES.SportCareer.feeShare(w, p) : 0, fee = Math.round(full * (1 - gs) / 100) * 100, aid = full - fee;
        if (pay && pay !== coach && pay.cash - pay.mcost >= fee && w.ledger.move(pay, 'cash', coach, 'cash', fee)) { const g = aid > 0 ? LES.Gov.payOut(w, coach, 'cash', aid, 'youth sport') : 0; coach.earned.gigs += fee + g; coach.monthIncome += fee + g; s.fees += fee + g; }
        else { counts.set(coach.id, counts.get(coach.id) - 1); coach = null; sp.coach = -1; }
      } else if (p.id !== me && !sp.academy && a >= 8 && R.next() < 0.03 * (0.5 + p.pers.dis / 100 + (a < 18 ? 0.5 : 0))) {
        const f = SP.findCoach(w, p, counts);
        if (f && f.c !== SP.payer(w, p)) { sp.coach = f.c.id; coach = f.c; counts.set(f.c.id, (counts.get(f.c.id) || 0) + 1); f.c.sport.taught = (f.c.sport.taught || 0) + 1; s.coached++; }
      }
      // A month of training, unless injured.
      if (SP.injured(w, p)) continue;
      const oq = !coach && !sp.academy && sp.outside && p.id === me && SP.outsideLesson ? SP.outsideLesson(w, p) : -1; // Play a Life only: a coach in the city (player-sport-city.js)
      sp.skill = Math.round(Math.min(100, sp.skill + SP.gain(w, p, coach ? SP.coachQ(w, coach) : sp.academy ? 0.7 : oq)) * 10) / 10;
      if (a > 40) sp.skill = Math.max(0, Math.round((sp.skill - 0.2) * 10) / 10);
      sp.best = Math.max(sp.best, sp.skill); sp.last = w.day; sp.form = Math.round(sp.form * 0.5);
      if (sp.load !== 'hard') p.stress = Math.max(0, p.stress - 1); // playing eases stress a little (competitions: js/sim/sport-comp.js)
      if (R.next() < SP.injuryChance(w, p, !!coach || oq >= 0)) {
        p.injuredUntil = Math.max(p.injuredUntil, w.day + Math.round(R.int(7, 42) * (LES.SportCareer ? LES.SportCareer.healF(w, p) : 1))); p.health = Math.max(0, p.health - 2); sp.inj++; s.injuries++;
      }
    }
  };

  // (then careers: js/sim/sport-career.js)
  const month0 = SP.month;
  SP.month = function (w) { month0(w); if (SP.on(w) && LES.SportCareer) LES.SportCareer.month(w); };
  // Checks for World.checkInvariants: valid sports and skills; coaches are real, present and not over-full.
  SP.check = function (w) {
    const errs = [], counts = new Map();
    for (const p of w.living) {
      const sp = p.sport;
      if (!sp) continue;
      if (!SP.BY_ID[sp.id]) errs.push(`sport: ${p.id} plays an unknown sport ${sp.id}`);
      if (!(sp.skill >= 0 && sp.skill <= 100) || sp.best + 1e-9 < sp.skill) errs.push(`sport: ${p.id} skill ${sp.skill} best ${sp.best}`);
      if (sp.coach >= 0) {
        const c = w.people[sp.coach];
        if (!c || !c.sport || c.sport.id !== sp.id || c === p) errs.push(`sport: ${p.id} has a coach ${sp.coach} who does not coach ${sp.id}`);
        counts.set(sp.coach, (counts.get(sp.coach) || 0) + 1);
        if (!SP.active(p)) errs.push(`sport: ${p.id} stopped but keeps a coach`);
      }
    }
    for (const [id, n] of counts) if (n > SP.STUDENTS_MAX) errs.push(`sport: coach ${id} has ${n} students`);
    if (LES.SportCareer) errs.push(...LES.SportCareer.check(w));
    return errs;
  };
  // For the report and the balance checks.
  SP.summary = function (w) {
    const L = w.living.filter(p => here(p)), act = L.filter(SP.active), by = {};
    for (const p of act) by[p.sport.id] = (by[p.sport.id] || 0) + 1;
    const kids = L.filter(p => P.age(w, p) >= 7 && P.age(w, p) < 18), adults = L.filter(p => P.isAdult(w, p) && P.age(w, p) <= 60);
    const coachIds = new Set(act.filter(p => p.sport.coach >= 0).map(p => p.sport.coach));
    return { active: act.length, by, kidShare: kids.length ? kids.filter(SP.active).length / kids.length : 0, adultShare: adults.length ? adults.filter(SP.active).length / adults.length : 0,
      coaches: coachIds.size, students: act.filter(p => p.sport.coach >= 0).length, top: act.map(p => ({ id: p.id, sport: p.sport.id, rating: Math.round(SP.rating(p)) })).sort((a, b) => b.rating - a.rating).slice(0, 5), stats: Object.assign({}, st(w)) };
  };
})(globalThis.LES = globalThis.LES || {});
