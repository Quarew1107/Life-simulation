// R3: tiny-town sweep: country x town type x layout x founders, 4 years each. Groups exceptions / invariant errors / odd states.
(async () => {
  const groups = {}, note = (k, d) => { const g = groups[k] || (groups[k] = { n: 0, ex: d }); g.n++; };
  let n = 0;
  const countries = window.R3_COUNTRIES || ['my', 'uk', 'us', 'cn'], types = ['mixed', 'capital', 'industrial', 'university', 'resort', 'farming'], sizes = window.R3_SIZES || [20, 45];
  for (const country of countries) {
    LES.Countries.ensure(Object.assign({}, LES.DEFAULTS, { country }));
    for (const type of types) for (const layout of ['real', 'varied', 'grid']) for (const founders of sizes) {
      const tag = `${country}/${type}/${layout}/f${founders}`;
      const cfg = Object.assign({}, LES.DEFAULTS, LES.Countries.get(country).defaults || {}, { country, seed: 'sw-' + tag, founders, layout, town1Type: type });
      LES.Countries.ensure(cfg); n++;
      let w, d = 0;
      try { w = new LES.World(cfg); } catch (e) { note('BUILD ' + e.message.slice(0, 80), tag); continue; }
      try {
        for (; d < 4 * 365; d++) { w.step(); if (d % 365 === 364) { const inv = w.checkInvariants(); for (const e of inv.slice(0, 2)) note('INV ' + e.replace(/\d+/g, 'N').slice(0, 80), tag + ' ' + e); } }
      } catch (e) { note('THROW ' + e.message.slice(0, 70) + ' @ ' + (e.stack || '').split('\n')[1].trim().replace(/file:.*\//, ''), `${tag} day ${d}`); }
      const bad = w.people.filter(p => p.alive && !p.away && p.homeId !== -1 && !(Number.isInteger(p.homeId) && w.town.buildings[p.homeId])).length;
      if (bad) note('STATE homeId not a building', `${tag} (${bad} people)`);
      if (w.counts.living === 0) note('STATE extinct in 4y', tag);
    }
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return `ran ${n} worlds\n` + Object.entries(groups).map(([k, g]) => `x${g.n} ${k}  e.g. ${g.ex}`).join('\n');
})()
