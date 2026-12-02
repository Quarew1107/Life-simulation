// Talent careers, step 1: one town over the years (run in tests.html through tools/edge.py):
//   python tools/edge.py tests.html "await (await fetch('tools/talent-probe.js')).text().then(eval)" 900
(async () => {
  const out = [], P = LES.P, TA = LES.Talent, country = window.PROBE_COUNTRY || 'my', years = window.PROBE_YEARS || 15;
  LES.Countries.use(country);
  const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: window.PROBE_SEED || 'talent-1', founders: 300, country }));
  const t0 = performance.now();
  for (let y = 1; y <= years; y++) {
    for (let d = 0; d < 365; d++) w.step();
    if (y % 3 && y !== 1) continue;
    const s = TA.summary(w);
    out.push(`year ${y}: pop ${w.living.length}, active ${s.active} (kids ${(s.kidShare * 100).toFixed(0)}%, adults ${(s.adultShare * 100).toFixed(0)}%) ${JSON.stringify(s.by)} levels ${JSON.stringify(s.levels)}, teachers ${s.teachers}/${s.students} students, pros ${s.pros} (${(s.proShare * 100).toFixed(1)}% of workers, pay ${s.proPay}), famous ${s.famous}`);
    out.push(`   stats ${JSON.stringify(s.stats)} top ${JSON.stringify(s.top)}`);
    if (LES.TalentScene) out.push(`   scene ${JSON.stringify(LES.TalentScene.summary(w))}`);
  }
  const pros = w.living.filter(TA.isPro).map(p => `${P.name(p)} ${p.job.title} age ${Math.floor(P.age(w, p))} r ${Math.round(TA.rating(p))} fame ${Math.round(p.talent.fame || 0)} pay ${p.job.salary}`);
  out.push('pros: ' + pros.join(' | '));
  const semi = w.living.filter(p => p.talent && p.talent.semi && LES.Talent.active(p));
  out.push(`semi ${semi.length}: gigs per person ${(semi.reduce((a, p) => a + (p.talent.gigs || 0), 0) / (semi.length || 1)).toFixed(1)}`);
  out.push('arts feed: ' + w.feed.filter(e => e.cat === 'arts' || /talent agent/.test(e.text)).slice(-8).map(e => e.text).join(' | '));
  out.push('logs: ' + [...new Set(w.people.flatMap(p => p.log.filter(e => e.cat === 'arts').map(e => e.text.replace(/[A-Z][a-z]+ [A-Z][a-z]+/g, 'X').replace(/RM[\d,.]+/g, 'RM'))))].slice(0, 20).join(' | '));
  out.push(`invariants ${w.checkInvariants().length} ${w.checkInvariants().slice(0, 3).join(' ')}; ${((performance.now() - t0) / 1000).toFixed(0)} s`);
  return out.join('\n');
})()
