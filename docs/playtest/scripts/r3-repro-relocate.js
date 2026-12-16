// R3 repro 3 (no long run needed): a child whose parent stayed behind in another town loses that cross-town link when the
// household moves a SECOND time (js/sim/region.js relocate, lines ~256-264). Uses Region.relocate directly.
(async () => {
  const cfg = Object.assign({}, LES.DEFAULTS, { seed: 'reloc', founders: 120, towns: '3', layout: 'varied' });
  LES.Countries.ensure(cfg);
  const X = LES.makeRegion(cfg), out = [];
  for (let d = 0; d < 3; d++) X.step();
  const A = X.towns[0], B = X.towns[1];
  const kid = A.living.find(c => c.alive && c.parents.length === 2 && !c.away && c.parents.every(id => A.people[id].alive && !A.people[id].away) && A.people[c.parents[0]].homeId === c.homeId);
  const par = A.people[kid.parents[0]], other = A.people[kid.parents[1]];
  const leave = (w, ids) => { for (const id of ids) w.people[id].away = { since: w.day, wealth: 0, reason: 'test' }; };
  leave(A, [kid.id, par.id]);
  X.relocate({ from: 0, to: 1, ids: [kid.id, par.id], reason: 'test', gangs: [-1, -1] });
  const k1 = B.people[kid.away.id], p1 = B.people[par.away.id];
  out.push(`move 1 (town0 -> town1): child parents ${JSON.stringify(k1.parents)} xlinks ${JSON.stringify(k1.xlinks)}; other parent P${other.id} stays in town0; town1 invariants: ${B.checkInvariants().length}`);
  leave(B, [k1.id, p1.id]);
  X.relocate({ from: 1, to: 0, ids: [k1.id, p1.id], reason: 'test', gangs: [-1, -1] });
  const k2 = A.people[k1.away.id];
  out.push(`move 2 (town1 -> town0): child parents ${JSON.stringify(k2.parents)} xlinks ${JSON.stringify(k2.xlinks)} (link to P${other.id} is gone); town0 invariants: ${JSON.stringify(A.checkInvariants().filter(e => /parents/.test(e)))}`);
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
