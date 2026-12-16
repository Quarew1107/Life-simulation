// R3: which world disturbs which? Runs sets of worlds interleaved for N days and prints each world's hash/stableHash.
// window.R3_DAYS (default 900), window.R3_SETS = [['W4','W1'], ...] (names are keys of SP).
(async () => {
  const DAYS = window.R3_DAYS || 900;
  const SP = {
    W1: { country: 'my', layout: 'real', founders: 200 },
    W2: { country: 'uk', layout: 'varied', founders: 200, cfg: { scenario: 'pandemic', pandemicYear: '5', migration: 'high' } },
    W3: { country: 'us', layout: 'grid', founders: 100, preset: 'classic', cfg: { econModel: 'original', government: 'off' } },
    W4: { country: 'cn', layout: 'real', founders: 300, region: true, cfg: { towns: '3', migration: 'normal' } },
    W5: { country: 'my', layout: 'varied', founders: 30, cfg: { crime: 'lawless', scenario: 'clans', wealthDist: 'unequal' } },
    W4b: { country: 'cn', layout: 'varied', founders: 200 },
    U1: { country: 'uk', layout: 'varied', founders: 200 },
    M1: { country: 'my', layout: 'varied', founders: 200 },
  };
  const mk = n => {
    const s = SP[n], c0 = Object.assign({}, LES.DEFAULTS);
    LES.Countries.ensure(Object.assign({}, c0, { country: s.country }));
    const cfg = Object.assign({}, c0, LES.Countries.get(s.country).defaults || {}, s.preset ? LES.PRESETS[s.preset].values : {}, s.cfg || {}, { country: s.country, seed: 'det-' + n, founders: s.founders, layout: s.layout });
    LES.Countries.ensure(cfg);
    return { n, cfg, X: s.region ? LES.makeRegion(cfg) : new LES.World(cfg) };
  };
  const hh = a => { LES.Countries.ensure(a.cfg); return (a.X.towns || [a.X]).map(t => t.stableHash().slice(0, 8) + '/' + t.counts.living).join(','); };
  const out = [];
  for (const set of window.R3_SETS) {
    const as = set.map(mk);
    for (let d = 0; d < DAYS; d++) for (const a of as) { LES.Countries.ensure(a.cfg); if (window.R3_SAVE_AT === d) { LES.Save.fromJSON(LES.Save.toJSON(a.X)); LES.Countries.ensure(a.cfg); } a.X.step(); }
    out.push((window.R3_SAVE_AT !== undefined ? 'save@' + window.R3_SAVE_AT + ' ' : '') + set.join('+') + ' => ' + as.map(a => a.n + ':' + hh(a)).join('  '));
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
