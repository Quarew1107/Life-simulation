// Talent careers, step 7: the same towns with the setting on and off (run in tests.html through tools/edge.py):
//   python tools/edge.py tests.html "await (await fetch('tools/talent-balance.js')).text().then(eval)" 2700
// window.BAL_YEARS (15), window.BAL_FOUNDERS (300), window.BAL_COUNTRIES (all four) and window.BAL_SEEDS change the run.
(async () => {
  const out = [], P = LES.P, TA = LES.Talent, years = window.BAL_YEARS || 15, founders = window.BAL_FOUNDERS || 300;
  const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const sum = { on: { t: 0, u: 0, h: 0, n: 0 }, off: { t: 0, u: 0, h: 0, n: 0 } };
  for (const country of window.BAL_COUNTRIES || ['my', 'uk', 'us', 'cn']) for (const seed of window.BAL_SEEDS || ['bal-1', 'bal-2']) for (const talent of ['on', 'off']) {
    LES.Countries.use(country);
    const t0 = performance.now(), w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `${seed}-${country}`, founders, talent, country }));
    for (let d = 0; d < years * 365; d++) w.step();
    const secs = (performance.now() - t0) / 1000, ad = w.living.filter(p => p.alive && p.adult && !p.away), lab = ad.filter(p => !p.retired && !p.enrol && P.age(w, p) < 65);
    const unemp = lab.length ? lab.filter(p => !p.job && p.manages < 0).length / lab.length : 0, happy = ad.reduce((a, p) => a + p.happy, 0) / (ad.length || 1), stress = ad.reduce((a, p) => a + p.stress, 0) / (ad.length || 1);
    const inv = w.checkInvariants();
    const k = sum[talent]; k.t += secs; k.u += unemp; k.h += happy; k.n++;
    let line = `${country} ${seed} talent ${talent}: ${secs.toFixed(0)} s, pop ${w.living.length}, unemp ${(unemp * 100).toFixed(1)}%, happy ${happy.toFixed(1)}, stress ${stress.toFixed(1)}, median nw ${Math.round(med(ad.map(p => p.nw)) / 1000)}k, invariants ${inv.length}${inv.length ? ' ' + inv.slice(0, 2).join(' ') : ''}`;
    if (TA.on(w)) {
      const s = TA.summary(w), sc = LES.TalentScene.summary(w), st = s.stats;
      const pros = w.living.filter(TA.isPro), semi = w.living.filter(p => TA.active(p) && p.talent.semi);
      const famous = w.living.filter(p => p.talent && (p.talent.fame || 0) >= 30).length;
      line += `\n   practise kids ${(s.kidShare * 100).toFixed(0)}% adults ${(s.adultShare * 100).toFixed(0)}% ${JSON.stringify(s.by)} | teachers ${s.teachers} (${s.students} students) | semi ${semi.length} | pros ${pros.length} (${(s.proShare * 100).toFixed(1)}% of workers: ${pros.map(p => `${p.job.jobId} r${Math.round(TA.rating(p))} f${Math.round(p.talent.fame || 0)}`).join(', ')}) | famous ${famous}`;
      line += `\n   money: fees ${st.fees}, gigs ${st.gigs} (pay ${Math.round(st.gigPay / 1000)}k), royalties ${Math.round((st.royalties || 0) / 1000)}k, pros ever ${st.pros}, ended ${st.ended}, started ${st.started}, stopped ${st.stopped}`;
      line += `\n   scene: centre ${sc.centre ? `day ${w.talent.centreDay}` : 'no'}, events ${JSON.stringify(sc.events)}, awards ${sc.awards}, prizes ${sc.prizes}, signed ${sc.signed}, scams ${sc.scams} (loss ${Math.round(sc.scamLoss / 1000)}k), copied ${sc.copied} caught ${sc.caught}`;
    }
    out.push(line);
  }
  for (const k of ['on', 'off']) out.push(`ALL talent ${k}: time ${sum[k].t.toFixed(0)} s, unemp ${(sum[k].u / sum[k].n * 100).toFixed(1)}%, happy ${(sum[k].h / sum[k].n).toFixed(1)}`);
  return out.join('\n');
})()
