// How reachable is a talent professional (rating 72; GO_PRO may be asked from 70)? For every adult in a 25-year-old town:
// the rating they would have with dedicated practice (from age 8, a good teacher, practising hard, in a group), in their best field.
(async () => {
  const TA = LES.Talent, P = LES.P, U = LES.U;
  const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: 'talent-reach', founders: 150 }));
  for (let d = 0; d < 365 * 25; d++) { w.step(); if (d % 365 === 0) await new Promise(r => setTimeout(r, 0)); }
  const out = { ages: {}, real: TA.summary(w) };
  const ad = w.living.filter(p => P.isAdult(w, p) && !p.away);
  const sim = (p, f, until, q, load, group, from) => {
    const fake = Object.assign({}, p, { talent: { id: f.id, skill: 0, load, group } });
    for (let m = (from || 8) * 12; m < until * 12; m++) {
      const gift = TA.gift(p, f), a = m / 12;
      fake.talent.skill = Math.min(100, fake.talent.skill + 0.8 * TA.ageGain(a) * (0.5 + gift / 10) * (0.7 + 0.6 * p.pers.dis / 100) * (q >= 0 ? TA.teachF(q) : 1) * Math.max(0, 1 - fake.talent.skill / 105) * (load === 'hard' ? 1.4 : 1) * (group ? 1.15 : 1));
    }
    return { r: TA.rating(fake), skill: fake.talent.skill };
  };
  for (const [label, q, load, group] of [['best', 0.6, 'hard', true], ['normal', -1, 'normal', false]]) for (const until of [18, 22, 26, 30]) {
    const rs = ad.map(p => Math.max(...TA.FIELDS.map(f => sim(p, f, until, q, load, group).r)));
    const sk = sim(ad[0], TA.FIELDS[0], until, q, load, group).skill;
    out.ages[`${label}@${until}`] = { skill: Math.round(sk), median: Math.round(U.median ? U.median(rs) : rs.sort((a, b) => a - b)[rs.length >> 1]), p90: Math.round(rs.sort((a, b) => a - b)[Math.floor(rs.length * 0.9)]), ge70: +(rs.filter(r => r >= 70).length / rs.length).toFixed(3), ge72: +(rs.filter(r => r >= 72).length / rs.length).toFixed(3), max: Math.round(Math.max(...rs)) };
  }
  for (const from of [13, 18, 25]) for (const [label, q, load, group] of [['best', 0.6, 'hard', true], ['self', -1, 'hard', false]]) for (const yrs of [3, 6, 10]) {
    const rs = ad.map(p => Math.max(...TA.FIELDS.map(f => sim(p, f, from + yrs, q, load, group, from).r))).sort((a, b) => a - b);
    out.ages[`from${from}-${label}+${yrs}y`] = { median: Math.round(rs[rs.length >> 1]), ge70: +(rs.filter(r => r >= 70).length / rs.length).toFixed(2), ge72: +(rs.filter(r => r >= 72).length / rs.length).toFixed(2) };
  }
  const fits = ad.map(p => Math.max(...TA.FIELDS.map(f => TA.fit(p, f)))).sort((a, b) => a - b);
  out.fit = { median: fits[fits.length >> 1].toFixed(2), p90: fits[Math.floor(fits.length * 0.9)].toFixed(2), max: fits[fits.length - 1].toFixed(2), n: fits.length };
  return JSON.stringify(out);
})()
