// Play a Life: a coach in the city (Dec 2026, approved by the owner as recommended).
// A town of 150 often has no one good enough to coach a less popular sport (measured with
// docs/playtest/scripts/coach-count.js: half the time no basketball coach at all). The arts already had lessons in the
// city (player-talent-path.js); sports now get the same:
// - TRAIN_IN_CITY: when no coach in town has a free place, train with a coach in the city (quality 70, 1.5x a town
//   coach's fee each month, spent to MERCHANT: the money leaves town). Charged by the sport engine through
//   Sport.outsideLesson, only for the played person; it stops when it cannot be paid.
// - Pl.sportNoCoach says why there is no coach (how many play the sport in town), and the card no longer offers
//   coaches who are already full.
// Everything here happens only when the player takes part; the town is unchanged.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, Pl = LES.Player, SP = LES.Sport;
  if (!SP || !Pl) return;
  const st = w => w.player;
  const on = w => SP.on(w);
  const here = q => !!q && q.alive && !q.away && !q.inst;
  const active = p => !!p && !!p.sport && SP.active(p);
  const sportP = p => ({ sport: { key: `sport.${p.sport ? p.sport.id : ''}` } });
  Pl.SPORT_CITY = { q: 0.7, feeX: 1.5 };
  const cityFee = w => Math.round(SP.fee(w, Pl.SPORT_CITY.q) * Pl.SPORT_CITY.feeX / 100) * 100;
  Pl.sportCityFee = cityFee;

  // Coaches in town with a free place (not you, not your own student).
  const freeCoaches = (w, p) => SP.coaches(w, p.sport.id).filter(c => c !== p && SP.studentsOf(w, c).length < SP.STUDENTS_MAX);

  // Charged each month by the sport engine: the quality, or -1 when it could not be paid (the training stops).
  SP.outsideLesson = function (w, p) {
    const pay = SP.payer(w, p), fee = cityFee(w);
    if (pay && pay.cash - pay.mcost >= fee && w.ledger.spend(pay, 'cash', 'MERCHANT', fee)) return Pl.SPORT_CITY.q;
    p.sport.outside = undefined;
    Pl.journal(w, { kind: 'life', key: 'sport.cityEnd', params: sportP(p), imp: 1 });
    return -1;
  };

  Pl.HANDLERS.TRAIN_IN_CITY = {
    hours: 1, cooldown: 14, minAge: 7, key: () => 'sportcity',
    check(w, p) {
      if (!on(w)) return 'off';
      if (!active(p)) return 'no_sport';
      if (p.sport.outside) return 'already';
      if (p.sport.coach >= 0) return 'has_coach';
      if (p.sport.academy) return 'academy';
      if (freeCoaches(w, p).length) return 'town_has';
      const pay = SP.payer(w, p), fee = cityFee(w);
      return !pay ? 'no_payer' : pay.cash - 2 * pay.mcost < 3 * fee ? 'cant_afford' : null;
    },
    params: (w, p) => Object.assign(sportP(p), { fee: U.fmtMoney(cityFee(w)) }),
    run(w, p) { p.sport.outside = w.day; st(w).played = true; return { code: 'ok', params: Object.assign(sportP(p), { fee: U.fmtMoney(cityFee(w)) }) }; },
  };
  Pl.sportCityOpen = (w, p) => on(w) && active(p) && !p.sport.outside && p.sport.coach < 0 && !p.sport.academy && !freeCoaches(w, p).length;
  // Why there is no coach: how many people in town play your sport (and none is good enough, or all are full).
  Pl.sportNoCoach = (w, p) => {
    const n = w.living.filter(q => here(q) && q !== p && active(q) && q.sport.id === p.sport.id).length;
    return { key: SP.coaches(w, p.sport.id).some(c => c !== p) ? 'sport.noCoachFull' : 'sport.noCoachWhy', params: Object.assign(sportP(p), { count: n }) };
  };

  // Leaving ends city training too; a coach in town replaces it.
  const LC = Pl.HANDLERS.LEAVE_COACH, lcCheck = LC.check, lcRun = LC.run, lcParams = LC.params;
  const inCity = p => !!p.sport && !!p.sport.outside && p.sport.coach < 0;
  LC.check = (w, p) => (inCity(p) ? null : lcCheck(w, p));
  LC.params = (w, p) => (inCity(p) ? { other: { key: 'sport.cityCoach' } } : lcParams(w, p));
  LC.run = (w, p) => { if (inCity(p)) { p.sport.outside = undefined; st(w).played = true; return { code: 'ok', params: { other: { key: 'sport.cityCoach' } } }; } return lcRun(w, p); };
  const FC = Pl.HANDLERS.FIND_COACH, fcRun = FC.run;
  FC.run = (w, p, a) => { const r = fcRun(w, p, a); if (r.code === 'ok') p.sport.outside = undefined; return r; };

  // The card: only coaches with a free place, and the city training.
  const baseCard = Pl.sportCard;
  Pl.sportCard = function (w, p) {
    const c = baseCard(w, p);
    if (!c || !c.sport || !active(p)) return c;
    if (!c.coach) c.coaches = freeCoaches(w, p).map(q => ({ id: q.id, name: P.name(q), q: Math.round(SP.coachQ(w, q) * 100), fee: U.fmtMoney(SP.fee(w, SP.coachQ(w, q))) })).sort((x, y) => y.q - x.q || x.id - y.id).slice(0, 3);
    c.city = !c.coach && p.sport.outside ? { fee: U.fmtMoney(cityFee(w)) } : null;
    c.cityOpen = !c.coach && Pl.sportCityOpen(w, p);
    c.noCoach = !c.coach && !c.coaches.length ? Pl.sportNoCoach(w, p) : null;
    return c;
  };
})(globalThis.LES = globalThis.LES || {});
