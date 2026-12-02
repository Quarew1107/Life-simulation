// Feuds and alliances: a quick look at one town (run in tests.html through tools/edge.py):
//   python tools/edge.py tests.html "await (await fetch('tools/ties-probe.js')).text().then(eval)" 900
(async () => {
  const out = [], t0 = performance.now();
  for (const country of (window.PROBE_COUNTRIES || ['my'])) {
    LES.Countries.use(country);
    const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `ties-${country}`, founders: 300 }));
    const years = window.PROBE_YEARS || 15;
    for (let y = 1; y <= years; y++) {
      for (let d = 0; d < 365; d++) w.step();
      if (y % 5 === 0) {
        const s = LES.Ties.summary(w);
        out.push(`${country} y${y}: pop ${w.living.length} feuds ${s.feuds} allies ${s.allies} | started ${s.started} allied ${s.allied} ended ${s.ended} peace ${s.peace} court ${s.court} helped ${s.helped} assaults ${s.assaults} passed ${s.passed} inFeud ${(s.inFeud * 100).toFixed(1)}% longest ${Math.round(s.longest / 365 * 10) / 10}y`);
      }
    }
    const s = LES.Ties.summary(w);
    out.push(`  why ${JSON.stringify(s.byWhy)}`, `  allyWhy ${JSON.stringify(s.allyWhy)}`, `  endHow ${JSON.stringify(s.endHow)}`);
    out.push('  top: ' + s.top.slice(0, 4).map(t => `${LES.P.name(w.people[t.a])} vs ${LES.P.name(w.people[t.b])} (${t.why}, ${t.heat | 0})`).join('; '));
  }
  out.push(`time ${Math.round((performance.now() - t0) / 1000)} s`);
  return out.join('\n');
})()
