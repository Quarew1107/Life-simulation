// Tester 3 run 4: Play a Life with auto-decided choices, 2 countries, 4 years. Observe only.
(async () => {
  const out = [], Pl = LES.Player, P = LES.P, bad = v => typeof v !== 'number' || !isFinite(v);
  for (const country of ['my', 'uk']) {
    try {
      LES.Countries.use(country);
      const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `t3pl-${country}`, founders: 120, country, play: 'random', playStage: 'adult' }));
      const info = Pl.begin(w);
      const p0 = Pl.person(w);
      if (!p0) { out.push(`${country}: no player person after begin, note ${info && info.note}`); continue; }
      const uid = p0.id;
      let lostDay = -1, decided = 0, errs = [], nonfin = 0, invBad = 0, lastAge = -1;
      w.player.autoMinor = true;
      for (let d = 0; d < 4 * 365; d++) {
        try {
          const t = Pl.town(w);
          if (t && t.player) for (const it of (t.player.inbox || []).slice()) { try { Pl.autoDecide(w, it.uid); decided++; } catch (e) { errs.push(`autoDecide d${d}: ${e.message}`); } }
          w.step();
        } catch (e) { errs.push(`step d${d}: ${e.message} ${e.stack.split('\n')[1] || ''}`); break; }
        const p = Pl.person(w);
        if (!p || !p.alive) { if (lostDay < 0) lostDay = d; break; }
        if (bad(p.nw) || bad(p.happy) || bad(p.stress)) nonfin++;
        lastAge = P.age(w, p);
        if (d % 365 === 364) { const inv = w.checkInvariants(); if (inv.length) invBad += inv.length; }
      }
      const p = Pl.person(w);
      out.push(`${country}: player ${uid}, final age ${lastAge.toFixed(1)}, alive ${!!(p && p.alive)}, lostDay ${lostDay}, decisions ${decided}, nonfinite days ${nonfin}, invariant msgs ${invBad}, errors ${errs.length} ${errs.slice(0, 3).join(' | ')}, summary stage ${JSON.stringify(Pl.summary(w).stage)}`);
    } catch (e) {
      out.push(`${country}: EXCEPTION ${e && e.message} ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' / ') : ''}`);
    }
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
