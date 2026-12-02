// Feuds and alliances, step 7: the same towns with the setting on and off (run in tests.html through tools/edge.py):
//   python tools/edge.py tests.html "await (await fetch('tools/ties-balance.js')).text().then(eval)" 2400
(async () => {
  const out = [], P = LES.P, years = window.BAL_YEARS || 15;
  const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const sum = { on: { t: 0, u: 0, h: 0, n: 0 }, off: { t: 0, u: 0, h: 0, n: 0 } };
  for (const country of ['my', 'uk', 'us', 'cn']) for (const seed of ['bal-1', 'bal-2']) for (const ties of ['on', 'off']) {
    LES.Countries.use(country);
    const t0 = performance.now(), w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `${seed}-${country}`, founders: 300, ties, country }));
    for (let d = 0; d < years * 365; d++) w.step();
    const secs = (performance.now() - t0) / 1000, ad = w.living.filter(p => p.alive && p.adult && !p.away), lab = ad.filter(p => !p.retired && !p.enrol && P.age(w, p) < 65);
    const unemp = lab.length ? lab.filter(p => !p.job && p.manages < 0).length / lab.length : 0, happy = ad.reduce((a, p) => a + p.happy, 0) / (ad.length || 1), stress = ad.reduce((a, p) => a + p.stress, 0) / (ad.length || 1);
    const inv = w.checkInvariants().length, s = LES.Ties.on(w) ? LES.Ties.summary(w) : null;
    const k = sum[ties]; k.t += secs; k.u += unemp; k.h += happy; k.n++;
    out.push(`${country} ${seed} ties ${ties}: ${secs.toFixed(0)} s, pop ${w.living.length}, unemp ${(unemp * 100).toFixed(1)}%, happy ${happy.toFixed(1)}, stress ${stress.toFixed(1)}, median nw ${Math.round(med(ad.map(p => p.nw)) / 1000)}k, invariants ${inv}` +
      (s ? ` | feuds ${s.feuds} allies ${s.allies} inFeud ${(s.inFeud * 100).toFixed(0)}% started ${s.started} peace ${s.peace} court ${s.court} helped ${s.helped} assaults ${s.assaults} passed ${s.passed}` : ''));
  }
  for (const k of ['on', 'off']) out.push(`ALL ties ${k}: time ${sum[k].t.toFixed(0)} s, unemp ${(sum[k].u / sum[k].n * 100).toFixed(1)}%, happy ${(sum[k].h / sum[k].n).toFixed(1)}`);
  return out.join('\n');
})()
