(async () => {
  const Pl = LES.Player, out = [];
  for (const play of ['random', 'off']) {
    const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: 'inside-prison-none', founders: 120, play }));
    if (play !== 'off') { Pl.begin(w); while (w.player.waiting) w.step(); }
    const p = play !== 'off' ? Pl.person(w) : w.living.find(q => q.adult && !q.inst);
    LES.Crime.admit(w, p, 'prison', 36, 'test');
    let first = null;
    for (let d = 0; d < 1140; d++) { w.step(); const inv = w.checkInvariants(); if (inv.length && !first) first = `day ${d}: ${inv.join(' | ').slice(0, 300)}`; }
    out.push(`${play}: ${first || 'no invariant errors'}`);
  }
  return out.join('\n');
})()
