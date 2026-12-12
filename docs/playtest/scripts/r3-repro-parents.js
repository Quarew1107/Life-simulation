// window.R3_FIRST='my' reproduces the interleaved run's history (cross-country leak, see r3-repro-venues.js).
// R3 repro: W4 (cn, 3-town real region, 300 founders, migration normal) -> "has 1 parents" invariant error. Find first day + the person.
(async () => {
  const out = [];
  const c0 = Object.assign({}, LES.DEFAULTS); LES.Countries.ensure(Object.assign({}, c0, { country: 'cn' }));
  const cfg = Object.assign({}, c0, LES.Countries.get('cn').defaults, { towns: '3', migration: 'normal', country: 'cn', seed: 'r3-W4-cn-region3-real', founders: 300, layout: 'real' });
  LES.Countries.ensure(cfg);
  if (window.R3_FIRST) { const c1 = Object.assign({}, LES.DEFAULTS, { country: window.R3_FIRST, seed: 'pre', founders: 50 }); LES.Countries.ensure(c1); const w0 = new LES.World(c1); w0.step(); } // a Malaysia world steps first: see r3-repro-venues.js
  LES.Countries.ensure(cfg);
  const X = LES.makeRegion(cfg);
  let found = false;
  for (let d = 0; d < 20 * 365 && !found; d++) {
    X.step();
    if (d % 5 !== 4) continue;
    X.towns.forEach((w, ti) => {
      if (found) return;
      for (const p of w.people) {
        if (p.parents.length === 1 && !((p.xlinks && p.xlinks.some(x => x.rel === 'parent')) || p.custom)) {
          found = true;
          const q = w.people[p.parents[0]];
          out.push(`first at day ${w.day} (<= ${d + 1}) town${ti}: P${p.id} ${P_name(p)} age ${((w.day - p.birthDay) / 365).toFixed(1)} birthDay ${p.birthDay} parents ${JSON.stringify(p.parents)} xlinks ${JSON.stringify(p.xlinks)} migrant ${p.migrant} arrivedDay ${p.arrivedDay} away ${JSON.stringify(p.away)} alive ${p.alive} gen ${p.gen} custom ${p.custom} guardian ${p.guardian} caregivers ${JSON.stringify(p.caregivers)}`);
          out.push(` parent P${q.id} alive ${q.alive} away ${JSON.stringify(q.away)} xlinks ${JSON.stringify(q.xlinks)} children ${JSON.stringify(q.children)} partner ${q.partnerId} exPartners ${JSON.stringify(q.exPartners)}`);
          { const sl = p.xlinks.find(x => x.rel === 'self'), A = X.towns[sl.town], src = A.people[sl.id]; out.push(`source in town${sl.town}: P${src.id} migrant ${src.migrant} arrivedDay ${src.arrivedDay} timesMoved ${src.timesMoved} parents ${JSON.stringify(src.parents)} xlinks ${JSON.stringify(src.xlinks)} away ${JSON.stringify(src.away)}`); const pr = A.people[src.parents[0]]; if (pr) out.push(`source's parent in town${sl.town}: P${pr.id} migrant ${pr.migrant} xlinks ${JSON.stringify(pr.xlinks)} partner ${pr.partnerId} children ${JSON.stringify(pr.children)}`); }
          out.push(' log: ' + p.log.slice(0, 6).map(e => `d${e.day} ${e.text}`).join(' | '));
          out.push(' parent log: ' + q.log.filter(e => Math.abs(e.day - p.birthDay) < 40).map(e => `d${e.day} ${e.text}`).join(' | '));
          break;
        }
      }
    });
    if (found) { out.push('region moves count ' + X.moves.length); const mv = X.moves.filter(m => m.day >= 0).slice(-3); out.push(JSON.stringify(mv).slice(0, 300)); }
  }
  function P_name(p) { return LES.P.name(p); }
  if (!found) out.push('not found in 20 years');
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
