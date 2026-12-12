// Play a Life: the road to a sport career (Dec 2026; the arts have had this since the talent path, player-talent-path.js).
// The sport card showed a rating but not the target, so a try-out was a guess. Player.sportPath gives the next step's
// target (an academy place as a teen, a place at the town club as an adult), an honest time estimate at the present
// pace, the ceiling natural ability allows, and a tip or two. It only reads the person: nothing in town changes.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, Pl = LES.Player, SP = LES.Sport;
  const SC = () => LES.SportCareer;
  const on = w => !!SP && SP.on(w) && !!SC();
  const active = p => !!p && !!p.sport && SP.active(p);

  // The abilities part of the rating as an adult (a child's are still growing: from their potential).
  const grown = (w, p) => (P.isAdult(w, p) ? 1 : 0.72 + 0.3 * (p.upbringing === undefined ? 0.5 : p.upbringing));
  const fitA = (w, p, s) => (P.isAdult(w, p) ? SP.fit(p, s) : SP.talent(p, s) * grown(w, p));
  const senseA = (w, p) => (P.isAdult(w, p) ? (p.att[C.INT] + p.att[C.PER]) / 2 : ((p.pot[C.INT] + p.pot[C.PER]) / 2) * grown(w, p));
  // The abilities part of the rating (everything but skill): today's, and the adult one (a child grows towards it by 18).
  const baseNow = p => SP.rating(p) - 0.45 * p.sport.skill;
  const baseAdult = (w, p, s) => (P.isAdult(w, p) ? baseNow(p) : Math.max(baseNow(p), 4.5 * fitA(w, p, s) + senseA(w, p) + SP.persBonus(p, s)));
  function baseAt(w, p, s, a) {
    const a0 = P.age(w, p), b0 = baseNow(p);
    return a0 >= 18 ? b0 : b0 + (baseAdult(w, p, s) - b0) * Math.min(1, (a - a0) / (18 - a0));
  }
  // The coaching quality now: a coach in town, the academy, a coach in the city, or none (-1).
  function coachQ(w, p) {
    const sp = p.sport, c = sp.coach >= 0 ? w.people[sp.coach] : null;
    return c ? SP.coachQ(w, c) : sp.academy ? 0.7 : sp.outside && Pl.SPORT_CITY ? Pl.SPORT_CITY.q : -1;
  }
  // Months until the rating reaches the target (null: not within 30 years at this pace). The same monthly gain as the
  // sport engine (SP.gain), with the age moving on; an academy target rises with age (SC.expect).
  function eta(w, p, s, q, load, goal) {
    const talent = 0.5 + SP.talent(p, s) / 10, dis = 0.7 + 0.6 * p.pers.dis / 100, L = SP.LOADS[load] || SP.LOADS.normal;
    let skill = p.sport.skill, a = P.age(w, p);
    for (let m = 0; m <= 360; m++) {
      const need = goal === 'academy' ? SC().expect(Math.max(13, a)) + 4 : SC().SIGN;
      if (goal === 'academy' && a >= 20) return null; // too old for the academy by then
      if ((goal !== 'academy' || a >= 13) && U.clamp(baseAt(w, p, s, a) + 0.45 * skill, 0, 100) >= need) return m;
      skill = Math.min(100, skill + 0.8 * SP.ageGain(a) * talent * dis * L.gain * (q >= 0 ? SP.coachF(q) : 1) * Math.max(0, 1 - skill / 105));
      a += 1 / 12;
    }
    return null;
  }

  Pl.sportPath = function (w, p) {
    if (!on(w) || !active(p) || SC().isPro(p) || P.age(w, p) < 6) return null;
    const s = SP.sportOf(p), a = P.age(w, p), cl = w.sport && w.sport.club;
    const goal = a < 20 && !p.sport.academy ? 'academy' : 'club';
    // An adult (or an academy player) needs the town club to play their sport.
    if (goal === 'club' && (!cl || cl.sport !== s.id)) return { goal, noClub: true, clubSport: cl ? cl.sport : null, rating: Math.round(SP.rating(p)) };
    const need = Math.round(goal === 'academy' ? SC().expect(Math.max(13, a)) + 4 : SC().SIGN), rating = Math.round(SP.rating(p));
    const ceiling = Math.round(U.clamp(baseAdult(w, p, s) + 45, 0, 100));
    const q = coachQ(w, p), months = ceiling < need ? null : eta(w, p, s, q, p.sport.load, goal);
    const withCoach = q < 0 && ceiling >= need ? eta(w, p, s, Pl.SPORT_CITY ? Pl.SPORT_CITY.q : 0.7, p.sport.load, goal) : null;
    const reached = rating >= need && (goal !== 'academy' || a >= 13);
    const tips = [];
    if (ceiling < need) tips.push({ key: 'sp.tip.ceiling', params: { n: ceiling } });
    else if (!reached) {
      if (q < 0 && withCoach !== null && (months === null || withCoach < months * 0.8)) tips.push({ key: 'sp.tip.coach', params: { time: Pl.talentTime(withCoach) } });
      if (p.sport.load !== 'hard') tips.push({ key: 'sp.tip.hard' });
      if (goal === 'academy') tips.push({ key: 'sp.tip.scouts' });
    }
    return { goal, rating, need, ceiling, months, reached, tips: tips.slice(0, 2) };
  };
  // (Pl.talentTime, from player-talent-path.js, words the time: "a month", "8 months", "2.5 years", "never".)
  if (!Pl.talentTime) Pl.talentTime = m => (m === null ? { key: 'ta.time.never' } : m <= 1 ? { key: 'ta.time.month' } : m < 18 ? { key: 'ta.time.months', params: { n: m } } : { key: 'ta.time.years', params: { n: Math.round(m / 6) / 2 } });
})(globalThis.LES = globalThis.LES || {});
