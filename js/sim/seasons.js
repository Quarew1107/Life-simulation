// Festivals and seasons, step 1 (rules revision 16, Dec 2026; plan approved Dec 1 2026): seasons and the school year.
// - Weather is worked out here, once, for the simulation and the screen alike (js/render/ambience.js shows it):
//   rain by month and heavy rain from the country pack (art.weather), snow spells in winter (UK, USA, China),
//   the Malaysian monsoon by default. Seasons.sky(day) is a pure function of the day and the country.
// - School year (pack seasons.school: day-of-year ranges): children are at home on school holidays, festival days
//   and snow days. Weekly in the long holidays, a child of 6-11 whose carers all work is looked after by a carer at
//   home, else a grandparent in town who does not work, else a paid holiday programme (pack seasons.programme a
//   week, from the carer with the most cash); a family that cannot pay juggles (more stress).
// - Weather and outings (venueBias): rain, heavy rain, haze or smog, heatwaves and snow keep people from the park,
//   the futsal court and the golf course, and send a few to the mall, the cinema and the bowling alley.
// - Winter heating (pack seasons.heating): households pay more for energy in the cold months (UK, USA, China).
// - The festival rush (pack seasons.rush): in the three weeks before a big festival, delivery, market, promoter
//   and odd-labour gigs pay 30% more (Actions: the gig's value and pay).
// Older rules revisions never call any of this, so their histories and the stored fingerprints are unchanged.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P;
  const S = LES.Seasons = {};
  S.REV = 16;
  S.on = w => !!w && !!w.cfg && w.cfg.rulesRev >= S.REV && w.cfg.seasons !== 'off';
  const pack = () => (LES.Countries && LES.Countries.pack) || {};
  const SEA = () => pack().seasons || {};
  const ART = () => pack().art || {};
  const here = p => p.alive && !p.away && !p.inst;
  const st = w => (w.seasons = w.seasons || { holidayDays: 0, snowDays: 0, home: 0, grand: 0, programmes: 0, programmeSpend: 0, juggle: 0, heat: 0 });
  S.state = st;
  const today = new WeakMap(); // per world: { day, wx, off, rush } (worked out once a day, not once a person)
  let lastW = null, lastC = null; // (a one-slot cache in front of the map: the hot paths ask many times a day)
  const cached = (w, k, f) => { let c = w === lastW && lastC.day === w.day ? lastC : null; if (!c) { c = today.get(w); if (!c || c.day !== w.day) today.set(w, c = { day: w.day }); lastW = w; lastC = c; } return k in c ? c[k] : (c[k] = f()); };

  // ---- Weather (the same numbers the screen always used; presentation and simulation now share them) ----
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
  const rnd = n => hash(n) / 4294967296;
  S.rnd = rnd;
  // Snow spells: each winter (Dec-Feb) has a few, seeded by the winter alone (pack art.weather.snow: spells [min, max]
  // per winter, days [min, max] of falling snow, lying = days it stays after).
  const spellCache = new Map();
  S.snowSpells = function (winter) {
    const cfg = (ART().weather || {}).snow;
    if (!cfg || !cfg.spells) return [];
    const key = `${LES.Countries.active}|${winter}`;
    let out = spellCache.get(key);
    if (out) return out;
    const start = winter * 365 + 334, n = cfg.spells[0] + Math.floor(rnd(winter * 97 + 13) * (cfg.spells[1] - cfg.spells[0] + 1));
    out = [];
    for (let k = 0; k < n; k++) {
      const len = cfg.days[0] + Math.floor(rnd(winter * 131 + k * 17 + 5) * (cfg.days[1] - cfg.days[0] + 1));
      const s = start + Math.floor(rnd(winter * 61 + k * 29 + 3) * (88 - len - (cfg.lying || 0)));
      if (out.some(o => s <= o.melt + 2 && s + len + (cfg.lying || 0) >= o.from - 2)) continue; // keep spells apart
      out.push({ from: s, to: s + len, melt: s + len + (cfg.lying || 0) });
    }
    if (spellCache.size > 64) spellCache.clear();
    spellCache.set(key, out);
    return out;
  };
  S.snowAt = function (day) {
    if (day < 0) return { falling: false, lying: false };
    const y = Math.floor(day / 365), winter = day - y * 365 >= 334 ? y : y - 1;
    for (const s of S.snowSpells(winter)) if (day >= s.from && day < s.melt) return { falling: day < s.to, lying: true };
    return { falling: false, lying: false };
  };
  // The sky on a day, without the town's haze event (Ambience.weather adds that from w.gov.haze).
  S.sky = function (day) {
    const aw = ART().weather, m = U.dayToDate(day).month, r = rnd(day * 31 + 7);
    if (aw) { // a country's own weather: rain chance by month, snow in winter
      if (aw.snow && (aw.snow.spells ? S.snowAt(day).falling : aw.snow.months.includes(m) && r < aw.snow.chance)) return { id: 'snow', name: 'Snow' };
      if (r < aw.rain[m]) return { id: 'rain', name: r < aw.heavy ? 'Heavy rain' : 'Rain', heavy: r < aw.heavy };
      return { id: 'clear', name: m >= 5 && m <= 7 && r > 0.85 ? 'Sunny' : 'Clear' };
    }
    const monsoon = m >= 10 || m <= 1;
    if (r < (monsoon ? 0.45 : 0.12)) return { id: 'rain', name: monsoon ? 'Monsoon rain' : 'Rain', heavy: monsoon && r < 0.2 };
    if (m >= 5 && m <= 8 && r > 0.9) return { id: 'haze', name: 'Haze' };
    return { id: 'clear', name: 'Clear' };
  };
  // The weather people live with today: the town's haze, smog or heatwave first, else the sky.
  S.weather = function (w, day) {
    const HZ = (pack().events || {}).haze;
    if (w && w.gov && w.gov.haze && HZ && day < w.gov.haze.until && day >= w.gov.haze.until - HZ.days) return ART().hazeSky || { id: 'haze', name: 'Haze (unhealthy air)' };
    return S.sky(day);
  };

  // ---- The school year ----
  const doyOf = day => ((day % 365) + 365) % 365;
  S.holiday = day => (SEA().school || []).some(([a, b]) => doyOf(day) >= a && doyOf(day) <= b);
  // Why schools are closed today: 'holiday', 'festival', 'snow' or null.
  S.schoolOff = function (w, day) {
    if (!S.on(w)) return null;
    if (day === undefined || day === w.day) return cached(w, 'off', () => offOn(w.day) || (LES.Floods && LES.Floods.schoolShut(w, w.day) ? 'flood' : null));
    return offOn(day) || (LES.Floods && LES.Floods.schoolShut(w, day) ? 'flood' : null);
  };
  const offOn = function (day) {
    if (S.holiday(day)) return 'holiday';
    if (LES.Calendar.festival(day)) return 'festival';
    if (S.snowAt(day).falling && ((ART().weather || {}).snow || {}).spells) return 'snow';
    return null;
  };
  S.nextHoliday = function (w) { // the first day of the next long school holiday (for the cards)
    for (let d = 1; d <= 366; d++) if (S.holiday(w.day + d) && !S.holiday(w.day + d - 1)) return w.day + d;
    return null;
  };

  // Holiday care, once a week in the long holidays (see the top).
  const worksAway = q => !!q.job || q.manages >= 0 || !!q.enrol;
  function holidayCare(w) {
    const s = st(w), carers = new Map();
    for (const p of w.living) if (p.adult && here(p) && p.careOf && p.careOf.length) for (const cid of p.careOf) { const l = carers.get(cid); if (l) l.push(p); else carers.set(cid, [p]); }
    const fee = w.px(SEA().programme || 0);
    for (const c of w.living) {
      if (c.adult || !here(c)) continue;
      const a = P.age(w, c);
      if (a < 6 || a >= 12) continue;
      const cs = (carers.get(c.id) || []).filter(here);
      if (!cs.length) continue;
      const home = w.living.find(q => q.adult && here(q) && q.homeId === c.homeId && !worksAway(q) && P.age(w, q) < 85) || cs.find(q => !worksAway(q));
      if (home) { s.home++; continue; }
      const gp = c.parents.map(id => w.people[id]).filter(Boolean).flatMap(q => q.parents).map(id => w.people[id])
        .filter(q => q && here(q) && q.adult && !q.job && q.manages < 0 && P.age(w, q) < 80 && q.health > 40).sort((x, y) => x.id - y.id)[0];
      if (c.holidayProg > w.day) { s.programmes++; continue; } // (already booked, Play a Life: HOLIDAY_PROGRAMME)
      if (gp) { s.grand++; gp.energy = Math.max(0, gp.energy - 6); gp.happy = Math.min(100, gp.happy + 1.5); continue; }
      const pay = cs.slice().sort((x, y) => y.cash - x.cash || x.id - y.id)[0];
      const me = LES.Player && LES.Player.playedId ? LES.Player.playedId(w) : -1; // (once you have acted, you book the programme yourself)
      if (fee > 0 && pay.id !== me && pay.cash - pay.mcost >= fee && w.ledger.spend(pay, 'cash', 'MERCHANT', fee)) { s.programmes++; s.programmeSpend += fee; c.holidayProg = w.day + 7; continue; }
      s.juggle++; // nobody home and no money for a programme: the parents juggle work and the child
      for (const q of cs) q.stress = Math.min(100, q.stress + 3);
      c.happy = Math.max(0, c.happy - 1);
    }
  }

  // Winter heating: the household head pays more in the cold months (by the home's comfort tier).
  function heating(w) {
    const H = SEA().heating;
    if (!H || !H.months.includes(w.date.month)) return;
    const s = st(w);
    for (const p of w.living) {
      if (!p.adult || !p.isHead || !here(p) || p.homeId < 0 || (LES.World.heldFree && LES.World.heldFree(w, p))) continue;
      const amt = Math.min(Math.max(0, p.cash - p.mcost), Math.round(w.px(H.amt) * (0.7 + 0.15 * (p.tiers ? p.tiers.housing : 1))));
      if (amt > 0 && w.ledger.spend(p, 'cash', 'MERCHANT', amt)) s.heat += amt;
    }
  }

  // ---- The festival rush: better-paid gigs in the three weeks before a big festival ----
  const RUSH_GIGS = new Set(['delivery', 'pasar', 'promoter', 'labour']);
  S.rushFestival = function (w, day) {
    const ids = SEA().rush || [];
    if (!ids.length) return null;
    for (let d = 1; d <= 21; d++) { const f = LES.Calendar.festivalStarts((day === undefined ? w.day : day) + d); if (f && ids.includes(f.id)) return f; }
    return null;
  };
  S.gigMult = (w, g) => (RUSH_GIGS.has(g.id) && S.on(w) && cached(w, 'rush', () => S.rushFestival(w)) ? 1.3 : 1);

  // ---- Weather and outings ----
  const OUT = new Set(['park', 'futsal', 'golf']), IN = new Set(['mall', 'cinema', 'bowling']);
  function venueBias(w, p, k) {
    const v = cached(w, 'vb', () => { const wx = S.weather(w, w.day); return wx.id === 'clear' ? null : { out: wx.id === 'rain' ? (wx.heavy ? -4 : -2) : wx.id === 'snow' ? -3 : -4, in: 1 }; }); // haze, smog, heat: -4 (a nudge: a ban is -20)
    return v === null ? 0 : OUT.has(k) ? v.out : IN.has(k) ? v.in : 0;
  }

  LES.Systems.register({
    id: 'seasons', order: 155, enabled: cfg => !!cfg && cfg.rulesRev >= S.REV && cfg.seasons !== 'off',
    day(w) {
      const off = S.schoolOff(w), s = st(w);
      if (off === 'holiday') { s.holidayDays++; if (w.day % 7 === 0) holidayCare(w); }
      else if (off === 'snow') s.snowDays++;
      if (cached(w, 'rush', () => S.rushFestival(w))) { s.rushDays = (s.rushDays || 0) + 1; s.rushMonth = (s.rushMonth || 0) + 1; } // (rushMonth: festival markets, read by the businesses at the month's close)
    },
    month(w) { heating(w); st(w).rushMonth = 0; },
    venueBias,
  });
  S.summary = w => Object.assign({}, st(w));
  S.holidayCare = holidayCare; S.heating = heating; S.venueBias = venueBias; // (for the tests)
})(globalThis.LES = globalThis.LES || {});
