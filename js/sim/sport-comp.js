// Sports careers, step 3 (rules revision 15, Nov 2026): competitions (js/sim/sport.js: the engine; sport-career.js:
// careers). A world system with a daily hook (js/sim/systems.js), on only for towns with sport.
// - Performance on the day: rating + half the form + luck (more for risk-takers) + nerve in finals (resilience).
// - The town club's league (February to November, a match every week, home and away): a score from both sides'
//   strength (football goals, basketball points), the scorers from the squad, a final table against nine simulated
//   clubs. Fans: townspeople who follow the club (more if they play its sport or a child does); a home win cheers
//   them a little, a home loss dampens them.
// - The calendar: school sports day (July; children 7-11), the school games (September; teens 12-17, each sport, with
//   a simulated district field), the town marathon (November; runners and many residents for fun), the national
//   championships (December; rated 65+, a simulated national field, prize money), the international games (every
//   fourth year, August; the best, rated 84+). Team players rated 82+ are called up to the national team.
// - Timed sports give times (100 m sprint and swim, the marathon), personal bests and town records.
// - Medals (gold, silver, bronze by event) and fame; the big results go into the town feed and the newspaper.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, SP = LES.Sport;
  const SPC = LES.SportComp = {};
  const rng = w => w.rng.sportcomp || (w.rng.sportcomp = new LES.RNG(`${w.cfg.seed}|sportcomp`));
  const st = w => w.sport;
  const here = p => p.alive && !p.away && !p.inst;
  const SC = () => LES.SportCareer;
  SPC.TIMED = { sprint: { base: 10.8, spread: 200 }, swimming: { base: 50.5, spread: 150 }, marathon: { base: 8400, spread: 110 } };
  SPC.time = (sid, perf) => { const t = SPC.TIMED[sid], f = perf > 82 ? -0.03 * (1 - Math.exp(-(perf - 82) / (0.09 * t.spread))) : (82 - perf) / t.spread; return Math.round(t.base * (1 + Math.max(-0.03, f)) * 100) / 100; }; // (above national level the time nears the floor but never reaches it: step 7)
  SPC.fmtTime = (sid, t) => { if (sid !== 'marathon') return `${t.toFixed(2)} s`; const s = Math.round(t), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return `${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  // How well someone plays today (0-110).
  SPC.perf = (w, p, R, big) => SP.rating(p) + 0.5 * SP.form(w, p) + R.normal(0, 4 * (0.7 + 0.6 * p.pers.risk / 100)) + (big ? (p.pers.res - 50) / 10 : 0);
  // A body's rating for a sport they do not train (a fun runner): fit, game sense and personality only.
  SPC.rawRating = (p, s) => U.clamp(4.5 * SP.fit(p, s) + (p.att[C.INT] + p.att[C.PER]) / 2 + SP.persBonus(p, s), 0, 100);
  const MEDAL = ['gold', 'silver', 'bronze'];
  function medal(w, p, place, ev, sid, imp) {
    const sp = p.sport, m = MEDAL[place];
    sp.medals = sp.medals || { gold: 0, silver: 0, bronze: 0, list: [] };
    sp.medals[m]++; sp.medals.list.push({ e: ev, m, y: w.date.year, s: sid });
    if (LES.Ties) LES.Ties.podium(w, p, place, ev, sid); // rev 17: rivals who keep meeting on the podium
    if (sp.medals.list.length > 12) sp.medals.list.shift();
    P.log(w, p, `Won ${m} in ${SP.name(sid)} at the ${ev}`, 'sport', place === 0 ? imp : Math.max(0, imp - 1));
  }
  const fame = (p, n) => { if (p.sport) p.sport.fame = U.clamp((p.sport.fame || 0) + n, 0, 100); };
  const prize = (w, p, amt) => { if (amt > 0) { w.ledger.pay('EMPLOYER', p, 'cash', amt); p.earned.gigs += amt; p.monthIncome += amt; st(w).prizes = (st(w).prizes || 0) + amt; } };
  // A timed result: a personal best, and maybe a town record.
  function timed(w, p, sid, t) {
    const sp = p.sport;
    if (sp && sp.id === sid && (!sp.pb || t < sp.pb)) sp.pb = t;
    const rec = (st(w).records = st(w).records || {});
    if (!rec[sid] || t < rec[sid].t) {
      const had = !!rec[sid];
      rec[sid] = { t, pid: p.id, y: w.date.year };
      if (had) P.log(w, p, `Set a town record in ${SP.name(sid)}: ${SPC.fmtTime(sid, t)}`, 'sport', 1);
    }
  }
  // A field of simulated rivals (ratings), ranked with the town's entrants by performance on the day.
  function rank(w, R, entrants, field, mean, sd, big) {
    const all = entrants.map(p => ({ p, v: SPC.perf(w, p, R, big) }));
    for (let i = 0; i < field; i++) all.push({ p: null, v: R.normal(mean, sd) + R.normal(0, 4) });
    return all.sort((a, b) => b.v - a.v || (a.p ? a.p.id : 1e9) - (b.p ? b.p.id : 1e9));
  }
  const active = (w, p) => here(p) && p.sport && SP.active(p) && !SP.injured(w, p) && !(p.sport.ban > w.day); // (a banned athlete does not compete)

  // ---- The town club's league ----
  SPC.clubName = w => `${LES.townName(w)} ${st(w).club.sport === 'football' ? 'FC' : 'Basketball Club'}`;
  const oppName = (w, R) => { const t = (LES.TOWN_NAMES || []).filter(n => n !== LES.townName(w)); return `${t.length ? t[Math.floor(R.next() * t.length)] : 'Riverside'} ${st(w).club.sport === 'football' ? 'United' : 'Stars'}`; };
  SPC.strength = (w, R) => {
    const club = st(w).club, n = club.sport === 'football' ? 11 : 5, squad = SC().squad(w).filter(p => !SP.injured(w, p)).map(p => SPC.perf(w, p, R, false)).sort((a, b) => b - a).slice(0, n);
    while (squad.length < n) squad.push(56 + R.normal(0, 4)); // players from outside town fill the team
    return squad.reduce((a, b) => a + b, 0) / n;
  };
  const poisson = (R, lam) => { let k = 0, t = Math.exp(-lam), s = t; const u = R.next(); while (u > s && k < 12) { k++; t *= lam / k; s += t; } return k; };
  function match(w, R) {
    const club = st(w).club, lg = club.lg, home = lg.played % 2 === 0, s0 = SPC.strength(w, R), s = s0 + (home ? 2 : 0), lvl = club.lvl === undefined ? 57 : club.lvl, o = R.normal(lvl, 5) + (home ? 0 : 2), opp = oppName(w, R);
    club.lvl = Math.max(57, lvl + (s0 - lvl) * 0.01); // (the league's level follows the club's strength over the seasons: a strong club goes up to tougher leagues, step 7)
    let a, b;
    if (club.sport === 'football') { a = poisson(R, 1.35 * Math.exp((s - o) / 18)); b = poisson(R, 1.35 * Math.exp((o - s) / 18)); }
    else { a = Math.round(78 + (s - o) * 0.7 + R.normal(0, 9)); b = Math.round(78 + (o - s) * 0.7 + R.normal(0, 9)); if (a === b) a += R.next() < 0.5 ? 2 : -2; }
    lg.played++; lg.for += a; lg.against += b;
    const res = a > b ? 'W' : a < b ? 'L' : 'D';
    lg.pts += club.sport === 'football' ? (res === 'W' ? 3 : res === 'D' ? 1 : 0) : (res === 'W' ? 2 : 0);
    lg[res]++;
    // The scorers (football): each goal by a squad player, weighted by rating, or by one of the outside players.
    const squad = SC().squad(w).filter(p => !SP.injured(w, p));
    if (club.sport === 'football') for (let g = 0; g < a && squad.length; g++) { if (R.next() < 0.6) { const q = squad[Math.floor(R.next() * squad.length)]; q.sport.goals = (q.sport.goals || 0) + 1; } }
    for (const q of squad) { q.sport.caps = (q.sport.caps || 0) + 1; q.sport.form = U.clamp(q.sport.form + (res === 'W' ? 2 : res === 'L' ? -2 : 0), -10, 10); }
    const name = SPC.clubName(w);
    w.pushFeed({ day: w.day, pid: -1, text: res === 'W' ? `${name} beat ${opp} ${a}-${b}${home ? ' at home' : ''}` : res === 'L' ? `${name} lost to ${opp} ${a}-${b}${home ? ' at home' : ''}` : `${name} drew ${a}-${b} with ${opp}${home ? ' at home' : ''}`, cat: 'sport', imp: 0 });
    club.last = { day: w.day, opp, a, b, home };
    const me = w.player && LES.Player ? LES.Player.person(w) : null;
    if (me && w.player.played && squad.includes(me)) w.player.sportLast = { day: w.day, kind: 'team', sport: club.sport, a, b, opp, home, events: LES.Player.teamTimeline(LES.Player.rng(w), a, b), club: name }; // (Play a Life: watch your match)
    if (home) for (const f of w.living) if (f.fan && here(f)) { if (res === 'W') f.happy = Math.min(100, f.happy + 1); else if (res === 'L') f.happy = Math.max(0, f.happy - 0.5); }
    st(w).matches = (st(w).matches || 0) + 1;
  }
  function seasonEnd(w, R) {
    const club = st(w).club, lg = club.lg, per = club.sport === 'football' ? 1.35 : 1;
    let pos = 1;
    for (let i = 0; i < 9; i++) if (R.normal(lg.played * per, lg.played * 0.25) > lg.pts) pos++;
    const name = SPC.clubName(w), ord = pos === 1 ? '1st' : pos === 2 ? '2nd' : pos === 3 ? '3rd' : `${pos}th`;
    w.pushFeed({ day: w.day, pid: -1, text: pos === 1 ? `${name} won the league!` : `${name} finished ${ord} in the league`, cat: 'sport', imp: pos === 1 ? 2 : 1 });
    if (pos === 1) for (const q of SC().squad(w)) { fame(q, 5); P.log(w, q, `Won the league with ${name}`, 'sport', 0); }
    (club.seasons = club.seasons || []).push({ y: w.date.year, pos, pts: lg.pts, W: lg.W, D: lg.D, L: lg.L });
    if (club.seasons.length > 30) club.seasons.shift();
    club.lg = null;
  }
  // Fans: those who follow the club (more if they play its sport, or their child does).
  function fans(w, R) {
    const sid = st(w).club ? st(w).club.sport : null;
    for (const p of w.living) {
      if (!here(p) || !P.isAdult(w, p)) continue;
      if (!sid) { if (p.fan) delete p.fan; continue; }
      if (p.fan) { if (R.next() < 0.004) delete p.fan; continue; }
      const plays = p.sport && p.sport.id === sid, kid = p.children.some(id => { const c = w.people[id]; return c && c.alive && c.sport && c.sport.id === sid && SP.active(c); });
      if (R.next() < 0.002 * (1 + (plays ? 3 : 0) + (kid ? 2 : 0) + p.att[C.CHA] / 10)) p.fan = 1;
    }
  }

  // ---- The calendar ----
  function sportsDay(w, R) {
    for (const [lo, hi] of [[7, 9], [10, 11]]) {
      const kids = w.living.filter(p => here(p) && !SP.injured(w, p) && P.age(w, p) >= lo && P.age(w, p) < hi + 1); // (every child of the age runs: step 7)
      const top = kids.map(p => ({ p, v: SPC.rawRating(p, SP.BY_ID.sprint) + (active(w, p) ? 0.3 * p.sport.skill : 0) + R.normal(0, 6) })).sort((a, b) => b.v - a.v || a.p.id - b.p.id).slice(0, 3);
      top.forEach((x, i) => { if (active(w, x.p)) medal(w, x.p, i, 'school sports day', 'sprint', 0); });
    }
  }
  function schoolGames(w, R) {
    for (const s of SP.SPORTS) {
      const teens = w.living.filter(p => active(w, p) && p.sport.id === s.id && P.age(w, p) >= 12 && P.age(w, p) < 18);
      if (!teens.length) continue;
      const res = rank(w, R, teens, 15, 46, 10, true); // (a district field: step 7)
      res.slice(0, 3).forEach((x, i) => { if (x.p) { medal(w, x.p, i, 'school games', s.id, 1); fame(x.p, 1); } });
      if (SPC.TIMED[s.id] && s.id !== 'marathon') for (const x of res) if (x.p) timed(w, x.p, s.id, SPC.time(s.id, x.v));
    }
  }
  function marathon(w, R) {
    const s = SP.BY_ID.marathon, runners = w.living.filter(p => here(p) && !SP.injured(w, p) && P.age(w, p) >= 16 && P.age(w, p) <= 70 && p.health >= 55
      && ((p.sport && SP.active(p) && (p.sport.id === 'marathon' || p.sport.id === 'sprint')) || R.next() < 0.06 * (0.5 + p.att[C.END] / 10)));
    if (!runners.length) return;
    const res = runners.map(p => ({ p, v: (p.sport && p.sport.id === 'marathon' && SP.active(p) ? SPC.perf(w, p, R, false) : 0.8 * SPC.rawRating(p, s) + R.normal(0, 6)) })).sort((a, b) => b.v - a.v || a.p.id - b.p.id);
    for (const x of res) {
      const t = SPC.time('marathon', x.v);
      if (x.p.sport && x.p.sport.id === 'marathon') timed(w, x.p, 'marathon', t);
      else { const rec = (st(w).records = st(w).records || {}); if (!rec.marathon || t < rec.marathon.t) rec.marathon = { t, pid: x.p.id, y: w.date.year }; }
      x.p.runs = (x.p.runs || 0) + 1;
    }
    const win = res[0].p;
    if (win.sport) res.slice(0, 3).forEach((x, i) => { if (x.p.sport) medal(w, x.p, i, 'town marathon', 'marathon', 1); });
    w.pushFeed({ day: w.day, pid: win.id, text: `${res.length} ${res.length === 1 ? 'person' : 'people'} ran the town marathon; ${P.name(win)} won in ${SPC.fmtTime('marathon', SPC.time('marathon', res[0].v))}`, cat: 'sport', imp: 1 });
    st(w).marathon = { y: w.date.year, n: res.length, win: win.id };
  }
  const PRIZE = [15000, 7000, 4000];
  function nationals(w, R) {
    for (const s of SP.SPORTS) {
      if (s.kind === 'team') {
        for (const p of w.living) if (active(w, p) && p.sport.id === s.id && P.isAdult(w, p) && SP.rating(p) >= 82 && p.sport.national !== w.date.year) {
          if (!p.sport.national) P.log(w, p, `Called up to the national ${SP.name(s.id)} team`, 'sport', 2);
          p.sport.national = w.date.year; fame(p, 5);
        }
        continue;
      }
      const ent = w.living.filter(p => active(w, p) && p.sport.id === s.id && P.age(w, p) >= 16 && P.age(w, p) <= 45 && SP.rating(p) >= 65);
      if (!ent.length) continue;
      const res = rank(w, R, ent, 31, 74, 6, true);
      res.forEach((x, i) => { if (!x.p) return; if (i < 3) { medal(w, x.p, i, 'national championships', s.id, 2); prize(w, x.p, w.px(PRIZE[i])); fame(x.p, [10, 6, 3][i]); if (i === 0) x.p.sport.champ = w.date.year; } if (SPC.TIMED[s.id] && s.id !== 'marathon') timed(w, x.p, s.id, SPC.time(s.id, x.v)); });
    }
  }
  function games(w, R) {
    for (const s of SP.SPORTS) {
      if (s.kind === 'team') continue;
      const ent = w.living.filter(p => active(w, p) && p.sport.id === s.id && P.isAdult(w, p) && (SP.rating(p) >= 84 || p.sport.champ >= w.date.year - 1));
      if (!ent.length) continue;
      for (const p of ent) P.log(w, p, `Picked for the international games in ${SP.name(s.id)}`, 'sport', 1);
      const res = rank(w, R, ent, 31, 84, 5, true);
      res.slice(0, 3).forEach((x, i) => { if (x.p) { medal(w, x.p, i, 'international games', s.id, 3); prize(w, x.p, w.px(PRIZE[i] * 3)); fame(x.p, [20, 12, 8][i]); } });
    }
  }

  SPC.day = function (w) {
    if (!SP.on(w) || !st(w)) return;
    const R = rng(w), d = w.date, s = st(w);
    // The league: a match every Saturday-like day (every 7th day) from February to November.
    if (s.club) {
      const club = s.club;
      if (d.month >= 1 && d.month <= 10) { if (!club.lg) club.lg = { y: d.year, played: 0, pts: 0, for: 0, against: 0, W: 0, D: 0, L: 0 }; if (w.day % 7 === 5) match(w, R); }
      else if (club.lg && club.lg.played) seasonEnd(w, R);
    }
    if (d.dom === 1) fans(w, R);
    if (d.month === 6 && d.dom === 12) sportsDay(w, R);
    if (d.month === 8 && d.dom === 20) schoolGames(w, R);
    if (d.month === 10 && d.dom === 16) marathon(w, R);
    if (d.month === 11 && d.dom === 10) nationals(w, R);
    if (d.month === 7 && d.dom === 20 && d.year % 4 === 0) games(w, R);
  };
  SPC.timedResult = (w, p, sid, t) => timed(w, p, sid, t);
  SPC.summary = function (w) {
    const s = st(w) || {}, L = w.living.filter(p => p.sport && p.sport.medals), med = { gold: 0, silver: 0, bronze: 0 };
    for (const p of L) for (const k of MEDAL) med[k] += p.sport.medals[k];
    return { matches: s.matches || 0, seasons: s.club && s.club.seasons ? s.club.seasons.slice(-5) : [], records: Object.fromEntries(Object.entries(s.records || {}).map(([k, v]) => [k, SPC.fmtTime(k, v.t)])),
      medals: med, fans: w.living.filter(p => p.fan).length, marathon: s.marathon || null, prizes: s.prizes || 0, national: w.living.filter(p => p.sport && p.sport.national >= w.date.year - 1).length };
  };
  LES.Systems.register({ id: 'sport', order: 150, enabled: cfg => !!cfg && cfg.rulesRev >= SP.REV && cfg.sport !== 'off', day: SPC.day });
})(globalThis.LES = globalThis.LES || {});
