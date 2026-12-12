// Tester 3 run 6: save/load round trip with Play a Life active (UK, year 2), then step both 1 year. Observe only.
(async () => {
  const out = [], Pl = LES.Player;
  try {
    LES.Countries.use('uk');
    const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: 't3plsave', founders: 100, country: 'uk', play: 'random', playStage: 'adult' }));
    Pl.begin(w); w.player.autoMinor = true;
    for (let d = 0; d < 2 * 365; d++) w.step();
    const w2 = LES.Save.fromJSON(LES.Save.toJSON(w));
    out.push(`at load: hash ${w.hash() === w2.hash() ? 'same' : 'DIFF'}, stable ${w.stableHash() === w2.stableHash() ? 'same' : 'DIFF'}, player at load ${!!Pl.person(w)} / ${!!Pl.person(w2)}`);
    for (let d = 0; d < 365; d++) { w.step(); w2.step(); }
    out.push(`+1y: hash ${w.hash() === w2.hash() ? 'same' : 'DIFF'}, stable ${w.stableHash() === w2.stableHash() ? 'same' : 'DIFF'}, pop ${w.living.length} vs ${w2.living.length}, inv ${w.checkInvariants().length}/${w2.checkInvariants().length}`);
  } catch (e) {
    out.push(`EXCEPTION ${e && e.message} ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' / ') : ''}`);
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
