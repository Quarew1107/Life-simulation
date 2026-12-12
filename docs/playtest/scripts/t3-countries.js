// Tester 3 run 1: 4 countries x 2 seeds, 8 years, 120 founders. Observe only.
(async () => {
  const out = [], P = LES.P, bad = v => typeof v !== 'number' || !isFinite(v);
  for (const country of ['my', 'uk', 'us', 'cn']) for (const seed of ['t3a', 't3b']) {
    try {
      LES.Countries.use(country);
      const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `${seed}-${country}`, founders: 120, country }));
      for (let d = 0; d < 8 * 365; d++) w.step();
      const alive = w.living.filter(p => p.alive);
      const nanFields = [];
      for (const p of alive) for (const f of ['nw', 'happy', 'stress']) if (bad(p[f])) nanFields.push(`${f}=${p[f]}`);
      const badAge = alive.filter(p => { const a = P.age(w, p); return bad(a) || a < 0 || a > 120; }).length;
      const adults = alive.filter(p => p.adult), unemp = adults.filter(p => !p.job && !p.retired && !p.enrol && !p.away && P.age(w, p) < 65).length;
      const inv = w.checkInvariants();
      out.push(`${country} ${seed}: pop ${alive.length}, adults ${adults.length}, unemp-ish ${unemp}, nonfinite ${nanFields.length} ${nanFields.slice(0, 3).join(' ')}, badAge ${badAge}, invariants ${inv.length} ${inv.slice(0, 3).join(' | ')}`);
    } catch (e) {
      out.push(`${country} ${seed}: EXCEPTION ${e && e.message} ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' / ') : ''}`);
    }
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
