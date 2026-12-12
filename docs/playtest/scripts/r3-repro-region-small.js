// R3 repro: a default 3-town region with a small founding population (sister towns become 'kampung' maps of type industrial / resort).
(async () => {
  const out = [];
  for (const f of window.R3_FOUNDERS) {
    const cfg = Object.assign({}, LES.DEFAULTS, { seed: 'rs' + f, founders: f, layout: 'varied', towns: '3', migration: 'normal' });
    const v = LES.validateConfig(cfg);
    const X = LES.makeRegion(cfg); let err = null, d = 0;
    try { for (; d < 365 * 4; d++) X.step(); } catch (e) { err = e; }
    out.push(`founders ${f}: blockers ${v.blockers.length} warnings ${v.warnings.length}; towns ${X.towns.map(t => t.town.size + '/' + t.cfg.town1Type + '/' + t.counts.living).join(' ')}; ${err ? `THREW step ${d}: ${err.message} at ${(err.stack || '').split('\n')[1].trim().replace(/file:.*\//, '')}` : 'ok 4 years'}; bad homeId ${X.towns.reduce((n, t) => n + t.people.filter(p => p.alive && !Number.isInteger(p.homeId)).length, 0)}`);
  }
  return out.join('\n');
})()
