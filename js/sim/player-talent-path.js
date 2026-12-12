// Play a Life: the road to a talent career (Dec 2026, approved by the owner as recommended).
// Playtests found that turning professional felt like a wall: the card showed a rating but not the target, a refusal
// gave no numbers, and good players often had no teacher left in town. The town's own balance is unchanged.
// 1. The path (Player.talentPath): the rating needed to ask for a contract, an honest time estimate at the present
//    pace (and with a teacher), the ceiling your natural ability allows, and a tip or two.
// 2. Lessons in the city (TAKE_CITY_LESSONS): when no one in town is good enough to teach you, paid lessons outside
//    town (a fee each month to MERCHANT, the money leaves town; a good teacher, quality 70).
// 3. A big break (BB-001): a semi-professional rated 66+ may be offered a one-year trial contract by a scout.
// Everything here happens only when the player takes part; the player's own dice only.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, Pl = LES.Player, TA = LES.Talent;
  const st = w => w.player;
  const on = w => !!TA && TA.on(w);
  const active = p => !!p && !!p.talent && TA.active(p);
  const fieldP = p => ({ field: { key: `ta.lc.${p.talent ? p.talent.id : ''}` } });
  Pl.CITY = { q: 0.7, feeX: 1.5 };

  // ---- 1. The path ----
  Pl.talentNeed = p => TA.PRO - 2 - (p.talent && p.talent.agent ? 2 : 0); // the rating from which you may ask
  // The abilities part of the rating as an adult (a child's abilities are still growing: from their potential).
  const fitAdult = (w, p, f) => (P.isAdult(w, p) ? TA.fit(p, f) : TA.gift(p, f) * (0.72 + 0.3 * (p.upbringing === undefined ? 0.5 : p.upbringing)));
  // Months until the rating reaches `need` (null: not within 30 years at this pace).
  function eta(w, p, need, q, load, group) {
    const f = TA.fieldOf(p), base = 5 * fitAdult(w, p, f) + TA.persBonus(p, f);
    let skill = p.talent.skill, a = P.age(w, p);
    for (let m = 0; m <= 360; m++) {
      if (U.clamp(base + 0.45 * skill, 0, 100) >= need) return m;
      skill = Math.min(100, skill + TA.gainAt(p, f, a, skill, q, load, group));
      if (f.id === 'esports' && a > 28) skill = Math.max(0, skill - 0.3);
      a += 1 / 12;
    }
    return null;
  }
  const cityFee = w => Math.round(TA.fee(w, Pl.CITY.q) * Pl.CITY.feeX / 100) * 100;
  Pl.talentPath = function (w, p) {
    if (!on(w) || !active(p) || TA.isPro(p) || P.age(w, p) < 6) return null;
    const t = p.talent, f = TA.fieldOf(p), need = Pl.talentNeed(p), rating = Math.round(TA.rating(p));
    const ceiling = Math.round(U.clamp(5 * fitAdult(w, p, f) + 45 + TA.persBonus(p, f), 0, 100));
    const tc = t.teacher >= 0 ? w.people[t.teacher] : null, q = tc ? TA.teachQ(w, tc) : t.outside ? Pl.CITY.q : -1;
    const now = ceiling < need ? null : eta(w, p, need, q, t.load, t.group);
    const withTeacher = q < 0 && ceiling >= need ? eta(w, p, need, Pl.CITY.q, t.load, t.group) : null;
    const tips = [];
    if (ceiling < need) tips.push({ key: 'ta.tip.ceiling', params: { n: ceiling } });
    else {
      if (rating >= need) { /* already there: only the agency tip below */ } else if (q < 0 && withTeacher !== null && (now === null || withTeacher < now * 0.8)) tips.push({ key: 'ta.tip.teacher', params: { time: Pl.talentTime(withTeacher) } });
      if (t.load !== 'hard' && rating < need) tips.push({ key: 'ta.tip.hard' });
      if (rating < need && !t.group && P.age(w, p) >= 8 && Pl.talentMates(w, p).length >= 2) tips.push({ key: 'ta.tip.group' });
      if (P.isAdult(w, p) && !t.agent && rating >= 60) tips.push({ key: 'ta.tip.agent' });
    }
    return { rating, need, ceiling, months: now, reached: rating >= need, adult: P.isAdult(w, p), tips: tips.slice(0, 2) };
  };
  Pl.talentTime = m => (m === null ? { key: 'ta.time.never' } : m <= 1 ? { key: 'ta.time.month' } : m < 18 ? { key: 'ta.time.months', params: { n: m } } : { key: 'ta.time.years', params: { n: Math.round(m / 6) / 2 } });

  // GO_PRO refusals say the numbers.
  const GP = Pl.HANDLERS.GO_PRO, gpParams = GP.params;
  GP.params = (w, p) => Object.assign(gpParams(w, p), p.talent ? { rating: Math.round(TA.rating(p)), need: Pl.talentNeed(p) } : {});

  // ---- 2. Lessons in the city ----
  // Charged each month by the talent engine for the played person (TA.outsideLesson): returns the quality, or -1
  // when it could not be paid (the lessons stop).
  TA.outsideLesson = function (w, p) {
    const t = p.talent, pay = TA.payer(w, p), fee = cityFee(w);
    if (pay && pay.cash - pay.mcost >= fee && w.ledger.spend(pay, 'cash', 'MERCHANT', fee)) return Pl.CITY.q;
    t.outside = undefined;
    Pl.journal(w, { kind: 'life', key: 'ta.cityEnd', params: {}, imp: 1 });
    return -1;
  };
  // Is anyone in town good enough (and free) to teach you?
  const townTeachers = (w, p) => { const t = p.talent; return TA.teachers(w, t.id).filter(c => c !== p && c.talent.teacher !== p.id && c.talent.best >= t.skill + 10 && TA.studentsOf(w, c).length < TA.STUDENTS_MAX); };
  Pl.HANDLERS.TAKE_CITY_LESSONS = {
    hours: 1, cooldown: 14, minAge: 6, key: () => 'citylessons',
    check(w, p) {
      if (!on(w)) return 'off';
      if (!active(p)) return 'no_talent';
      if (p.talent.outside) return 'already';
      if (p.talent.teacher >= 0) return 'has_teacher';
      if (TA.isPro(p)) return 'pro';
      if (townTeachers(w, p).length) return 'town_has';
      const pay = TA.payer(w, p), fee = cityFee(w);
      return !pay ? 'no_payer' : pay.cash - 2 * pay.mcost < 3 * fee ? 'cant_afford' : null;
    },
    params: w => ({ fee: U.fmtMoney(cityFee(w)) }),
    run(w, p) { p.talent.outside = w.day; st(w).played = true; return { code: 'ok', params: { fee: U.fmtMoney(cityFee(w)) } }; },
  };
  Pl.cityFee = cityFee;
  Pl.cityLessonsOpen = (w, p) => active(p) && !p.talent.outside && p.talent.teacher < 0 && !TA.isPro(p) && !townTeachers(w, p).length;
  // Leaving your teacher also ends city lessons; a teacher in town replaces them.
  const LT = Pl.HANDLERS.LEAVE_TEACHER, ltCheck = LT.check, ltRun = LT.run, ltParams = LT.params;
  LT.check = (w, p) => (p.talent && p.talent.outside ? null : ltCheck(w, p));
  LT.params = (w, p) => (p.talent && p.talent.outside && p.talent.teacher < 0 ? { other: { key: 'ta.cityTeacher' } } : ltParams(w, p));
  LT.run = (w, p) => { if (p.talent.outside && p.talent.teacher < 0) { p.talent.outside = undefined; st(w).played = true; return { code: 'ok', params: { other: { key: 'ta.cityTeacher' } } }; } return ltRun(w, p); };
  const FT = Pl.HANDLERS.FIND_TEACHER, ftRun = FT.run;
  FT.run = (w, p, a) => { const r = ftRun(w, p, a); if (r.code === 'ok') p.talent.outside = undefined; return r; };

  // ---- 3. A big break ----
  Pl.CONDITIONS.talentBreak = (w, p) => on(w) && active(p) && P.isAdult(w, p) && !!p.talent.semi && !TA.isPro(p) && p.manages < 0 && !p.enrol && !(p.job && p.job.sport)
    && TA.rating(p) >= 66 && P.age(w, p) <= TA.fieldOf(p).peak[1] + 10;
  Pl.PARAMS.talentBreak = (w, p) => fieldP(p);
  if (!Pl.eventById('BB-001')) {
    Pl.EVENTS.push({ id: 'BB-001', stages: ['adult'], minAge: 18, maxAge: 75, when: 'talentBreak', chance: 0.12, cooldown: 365, expires: 30, imp: 2, params: 'talentBreak', path: true,
      choices: ['a', 'b', 'c'].map(id => ({ id, story: true })) });
    Pl.IMPORTANT.add('BB-001');
    Pl.MOMENT_FX['BB-001'] = [{ trial: 1, happy: 4, stress: 3, trait: ['brave'] }, { happy: 2, stress: -1, trait: ['careful'] }, { stress: -2 }];
  }
  const baseApply = Pl.applyEffects;
  Pl.applyEffects = function (w, p, e, params) {
    const out = baseApply(w, p, e, params);
    if (e && e.trial && p && active(p) && !TA.isPro(p)) {
      if (p.manages >= 0 || p.enrol || (p.job && p.job.sport)) out.push(['trial', 'no']);
      else {
        const f = TA.fieldOf(p), pay = TA.wage(w, f.job, Math.max(TA.rating(p), TA.PRO));
        LES.Labour.hire(w, p, { job: C.TALENT_JOBS[f.job], salary: pay, place: TA.place(w, f.job) }, 1);
        Object.assign(p.job, { talent: true, contractEnd: w.day + 365, trial: true }); p.talent.semi = undefined; TA.state(w).pros++;
        P.log(w, p, `Signed a one-year trial contract as a ${C.TALENT_JOBS[f.job].title.toLowerCase()}`, 'career', 1);
        out.push(['trial', 'ok', U.fmtMoney(p.job.salary)]);
      }
    }
    return out;
  };
  const baseText = Pl.fxText;
  Pl.fxText = function (list) {
    const mine = list.filter(i => i[0] === 'trial'), r = baseText(list.filter(i => i[0] !== 'trial'));
    if (!mine.length) return r;
    const items = Object.values(r.params || {}).concat(mine.map(([, v, x]) => ({ key: `fx.trial.${v}`, params: { pay: x } }))).slice(0, 8);
    const params = {}; items.forEach((it, i) => { params['abcdefgh'[i]] = it; });
    return { key: `fx.list${items.length}`, params };
  };
})(globalThis.LES = globalThis.LES || {});
