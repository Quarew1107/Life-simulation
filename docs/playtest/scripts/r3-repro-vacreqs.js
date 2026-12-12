// R3 repro: cross-country state leak. Run in a FRESH page twice: window.R3_FIRST='my' (a Malaysia world takes one step first) or 'cn' / none.
// Then a China world (150 founders, seed 'leak') runs 400 days; print its stableHash. Same seed + same settings must give the same hash.
(async () => {
  const first = window.R3_FIRST, out = [];
  const mkcfg = c => { LES.Countries.ensure(Object.assign({}, LES.DEFAULTS, { country: c })); return Object.assign({}, LES.DEFAULTS, LES.Countries.get(c).defaults || {}, { country: c, seed: 'leak', founders: 150, layout: 'varied' }); };
  if (first) { const c = mkcfg(first); LES.Countries.ensure(c); const w0 = new LES.World(c); w0.step(); w0.step(); }
  const arr = {}; for (const c of ['my', 'cn', 'uk']) { LES.Countries.use(c); arr[c] = LES.C.JOBS.find(j => Array.isArray(j.req)).req; }
  out.push('array-valued job.req is the same object in my/cn: ' + (arr.my === arr.cn) + ', my/uk: ' + (arr.my === arr.uk));
  const cfg = mkcfg('cn'); LES.Countries.ensure(cfg);
  const w = new LES.World(cfg);
  for (let d = 0; d < 400; d++) w.step();
  out.push(`first=${first || 'none'}: China world day ${w.day} stableHash ${w.stableHash()} living ${w.counts.living} employed ${w.living.filter(p => p.job).length} hires ${w.stats.hires}`);
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
