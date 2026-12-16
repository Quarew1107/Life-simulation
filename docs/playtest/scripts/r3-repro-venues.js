// R3 repro 2: pin the cross-country leak on js/sim/goals.js VLIST (venue costs cached from the first country used in the page).
// window.R3_MODE = 'cn' (control: CN first), 'my' (Malaysia world steps first), 'myCN' (as 'my', but Malaysia's venue
// COSTS are first overwritten with China's, so the cached list has China's costs).  Then a China world runs 400 days.
(async () => {
  const mode = window.R3_MODE, mkcfg = c => { LES.Countries.ensure(Object.assign({}, LES.DEFAULTS, { country: c })); return Object.assign({}, LES.DEFAULTS, LES.Countries.get(c).defaults || {}, { country: c, seed: 'leak', founders: 150, layout: 'varied' }); };
  if (mode === 'myCN') {
    LES.Countries.use('cn'); const cn = JSON.parse(JSON.stringify(LES.C.VENUES));
    const pk = LES.Countries.get('my'); const saved = JSON.parse(JSON.stringify(pk.content.venues));
    for (const k of Object.keys(cn)) Object.assign(pk.content.venues[k], { cost: cn[k].cost, joy: cn[k].joy });
    window.__restore = () => { for (const k of Object.keys(saved)) Object.assign(pk.content.venues[k], saved[k]); };
  }
  if (mode === 'my' || mode === 'myCN') { const c = mkcfg('my'); LES.Countries.ensure(c); const w0 = new LES.World(c); w0.step(); w0.step(); if (window.__restore) { window.__restore(); LES.Countries.use('cn'); } }
  const cfg = mkcfg('cn'); LES.Countries.ensure(cfg);
  const w = new LES.World(cfg);
  for (let d = 0; d < 400; d++) w.step();
  LES.Countries.ensure(LES.DEFAULTS);
  return `mode=${mode}: China world day ${w.day} stableHash ${w.stableHash()} living ${w.counts.living}`;
})()
