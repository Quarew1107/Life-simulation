// Tester 3 run 3: extreme settings. Observe only.
(async () => {
  const out = [], P = LES.P, bad = v => typeof v !== 'number' || !isFinite(v);
  const cases = [
    { name: 'tiny-calm', founders: 20, seed: 't3x1', country: 'my' },
    { name: 'harsh-unequal', founders: 150, seed: 't3x2', country: 'us', economy: 'volatile', safetyNet: 'off', education: 'expensive', wealthDist: 'unequal' },
    { name: 'high-fert-grid', founders: 120, seed: 't3x3', country: 'cn', fertility: 'high', layout: 'grid' },
    { name: 'low-fert-noSoc-noTal', founders: 120, seed: 't3x4', country: 'uk', fertility: 'low', society: 'off', talent: 'off' },
  ];
  for (const c of cases) {
    try {
      LES.Countries.use(c.country);
      const { name, ...cfg } = c;
      const w = new LES.World(Object.assign({}, LES.DEFAULTS, cfg));
      const series = [];
      for (let y = 1; y <= 6; y++) {
        for (let d = 0; d < 365; d++) w.step();
        const alive = w.living.filter(p => p.alive);
        const adults = alive.filter(p => p.adult && !p.away);
        const lab = adults.filter(p => !p.retired && !p.enrol && P.age(w, p) < 65);
        const unemp = lab.length ? lab.filter(p => !p.job).length / lab.length : 0;
        const nonfin = alive.filter(p => bad(p.nw) || bad(p.happy) || bad(p.stress)).length;
        const ages = alive.map(p => P.age(w, p));
        series.push(`y${y}: pop ${alive.length}, unemp ${(unemp * 100).toFixed(0)}%, nonfinite ${nonfin}, maxAge ${Math.max(...ages)}, minAge ${Math.min(...ages)}, inv ${w.checkInvariants().length}`);
        if (alive.length === 0) { series.push('  everyone dead'); break; }
      }
      out.push(`${name} (${c.founders} founders, seed ${c.seed}):\n   ` + series.join('\n   '));
    } catch (e) {
      out.push(`${c.name}: EXCEPTION ${e && e.message} ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' / ') : ''}`);
    }
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
