// R3 repro: a tiny town (kampung map, <=60 founders) of type 'capital' or 'resort' (no lowest-tier homes) throws in World.step.
// window.R3_CASES = [{founders, layout, type, seed}]. Prints day + stack of the first exception.
(async () => {
  const out = [];
  for (const c of window.R3_CASES) {
    const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: c.seed || 'kc', founders: c.founders, layout: c.layout, town1Type: c.type }));
    let err = null, d = 0;
    try { for (; d < 365 * 5; d++) w.step(); } catch (e) { err = e; }
    out.push(`${JSON.stringify(c)} size ${w.town.size}: ${err ? `THREW on step ${d} (day ${w.day}): ${err.message}\n    ${(err.stack || '').split('\n').slice(1, 5).map(s => s.trim().replace(/file:.*\//, '')).join('\n    ')}` : 'ok 5 years, living ' + w.counts.living}; homeless ${w.living.filter(p => p.homeId < 0).length}; inv ${w.checkInvariants().length}`);
  }
  return out.join('\n');
})()
