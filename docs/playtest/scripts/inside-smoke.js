(async () => {
  const Pl = LES.Player, out = [];
  for (const [kind, months, mode] of [['prison', 36, 'auto'], ['prison', 36, 'none'], ['rehab', 9, 'auto'], ['prison', 24, 'skip']]) {
    const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `inside-${kind}-${mode}`, founders: 120, play: 'random' }));
    Pl.begin(w); while (w.player.waiting) w.step();
    let p = Pl.person(w); for (let d = 0; d < 30 && !p.adult; d++) w.step();
    if (!p.adult) { out.push('not adult'); continue; }
    LES.Crime.admit(w, p, kind, months, 'test');
    const t0 = w.day, offered = {};
    if (mode === 'skip') { w.step(); Pl.insideSkip(w, true); }
    for (let d = 0; d < months * 31 + 40 && (p.inst || w.player.inside); d++) {
      w.step();
      for (const it of (w.player.inbox || []).slice()) { offered[it.ev] = (offered[it.ev] || 0) + 1; if (mode === 'auto') Pl.autoDecide(w, it.uid); }
    }
    const m = (w.player.moments || []).filter(x => x.kind === 'released').pop();
    out.push(`${kind} ${months}mo ${mode}: out after ${w.day - t0} days (sentence ${Math.round(months * 30.4)}), inst ${!!p.inst}, offered ${JSON.stringify(offered)}, released ${m ? LES.I18n.t('moment.released', m.params) : 'none'} | last ${JSON.stringify(w.player.insideLast || null).slice(0, 200)} | inv ${w.checkInvariants().length}`);
  }
  return out.join('\n');
})()
