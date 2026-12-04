(async () => {
  const out = [];
  for (const founders of [20, 200]) {
    let births = 0, py = 0;
    const seeds = founders === 20 ? 12 : 3;
    for (let k = 0; k < seeds; k++) {
      const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `bt-${founders}-${k}`, founders }));
      const seen = new Set(w.living.map(p => p.id));
      for (let y = 0; y < 4; y++) { for (let d = 0; d < 365; d++) { w.step(); } for (const p of w.living) if (!seen.has(p.id)) { seen.add(p.id); if (LES.P.age(w, p) < 1.2) births++; } py += w.living.length; }
    }
    out.push(`founders ${founders}: ${births} births in ${seeds * 4} town-years, ${(births / py * 1000).toFixed(1)} per 1000 people a year`);
  }
  return out.join('\n');
})()
