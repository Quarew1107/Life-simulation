// How many sports coaches and talent teachers does a town have? (Dec 2026: "I can't find a basketball coach")
// 4 seeds, a 150-founder Malaysian town, counted at years 0, 5, 15 and 30.
(async () => {
  const SP = LES.Sport, TA = LES.Talent, P = LES.P, out = [];
  for (let i = 0; i < 4; i++) {
    const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `coach-${i}`, founders: 150 }));
    for (const yr of [0, 5, 15, 30]) {
      while (w.day < yr * 365) w.step();
      const row = { seed: i, yr, pop: w.living.filter(p => p.alive && !p.away).length };
      for (const s of SP.SPORTS) { const pl = w.living.filter(p => p.alive && p.sport && p.sport.id === s.id); row[s.id] = `${SP.coaches(w, s.id).length}c/${pl.length}p/${pl.filter(p => p.sport.best >= SP.COACH_MIN).length}b55`; }
      if (TA) for (const f of TA.FIELDS) row['ta_' + f.id] = TA.teachers(w, f.id).length;
      out.push(row);
      await new Promise(r => setTimeout(r, 0));
    }
  }
  return JSON.stringify(out);
})()
