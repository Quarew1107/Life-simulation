// Tester 3 run 5: tiny towns (20 founders, Malaysia, default settings), 6 years, count new person ids per year (births) and deaths. Observe only.
(async () => {
  const out = [];
  LES.Countries.use('my');
  for (const seed of ['t3x1', 't3tb2', 't3tb3']) {
    try {
      const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed, founders: 20, country: 'my' }));
      const seen = new Set(w.living.map(p => p.id));
      let line = `${seed} fert=${LES.DEFAULTS.fertility}: `;
      for (let y = 1; y <= 6; y++) {
        let newIds = 0;
        for (let d = 0; d < 365; d++) {
          w.step();
          for (const p of w.living) if (!seen.has(p.id)) { seen.add(p.id); newIds++; }
        }
        const alive = w.living.filter(p => p.alive).length;
        line += `y${y} new ${newIds} alive ${alive}; `;
      }
      out.push(line);
    } catch (e) {
      out.push(`${seed}: EXCEPTION ${e && e.message} ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' / ') : ''}`);
    }
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
