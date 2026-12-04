// Tester 3 run 2: save/load at year 3, then step both 1 year and compare hashes.
(async () => {
  const out = [];
  for (const country of ['my', 'uk']) {
    try {
      LES.Countries.use(country);
      const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `t3save-${country}`, founders: 100, country }));
      for (let d = 0; d < 3 * 365; d++) w.step();
      const text = LES.Save.toJSON(w);
      const w2 = LES.Save.fromJSON(text);
      const h0 = [w.hash(), w2.hash()];
      out.push(`${country} at load: hash ${h0[0] === h0[1] ? 'same' : 'DIFF'}, stable ${w.stableHash() === w2.stableHash() ? 'same' : 'DIFF'}`);
      for (let d = 0; d < 365; d++) { w.step(); w2.step(); }
      out.push(`${country} +1y: hash ${w.hash() === w2.hash() ? 'same' : 'DIFF'}, stable ${w.stableHash() === w2.stableHash() ? 'same' : 'DIFF'}, pop ${w.living.length} vs ${w2.living.length}, inv ${w.checkInvariants().length}/${w2.checkInvariants().length}`);
    } catch (e) {
      out.push(`${country}: EXCEPTION ${e && e.message} ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' / ') : ''}`);
    }
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
