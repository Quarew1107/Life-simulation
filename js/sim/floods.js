// Festivals and seasons, step 3 (rules revision 16, Dec 2026): floods with a warning, a relief centre and recovery.
// The flood itself stays where it was (js/sim/government.js, eventsDay: the same day, chance and blocks); with
// seasons on (and the government setting, which runs it), around it:
// - Warning: three days before the flood season's day, the town hears heavy rain is coming. Households in low-lying
//   blocks (kampung, flats, near the river) get ready by their care: things moved up, sandbags (p.floodPrep).
// - The flood: a household that got ready loses half as much; owners with a home loan have home insurance, which
//   pays half the damage; 40% is paid at once and the rest is a repair bill paid weekly over about a month
//   (p.floodRepair). Everyone in a flooded home stays at the relief centre in the community hall for 3-10 days
//   (children are shown there; adults are more stressed). Schools close for three days; businesses in flooded
//   blocks sell a fifth less that month.
// - Clean-up (gotong-royong): for a week, other adults may help (CLEAN_UP, a choice like an outing at the nearest
//   flooded home); each helper takes some of the repair bill off that household, and they meet there.
// - A week later a few people from flooded homes fall ill (dengue). Homes in blocks that flood again and again
//   are worth a little less (up to 12%, Housing.value).
// - Climate trend (setting `climate`, under rules revision 16, off by default): floods and heatwaves (haze, smog)
//   become up to twice as likely over 50 years.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, S = LES.Seasons;
  const FL = LES.Floods = {};
  FL.on = w => S.on(w) && !!w.gov;
  const st = w => S.state(w);
  const here = p => p.alive && !p.away && !p.inst;
  const rng = w => w.rng.flood || (w.rng.flood = new LES.RNG(`${w.cfg.seed}|flood`));
  const blockCache = new WeakMap(); // town -> Map(building id -> block index) (home values ask for it often)
  const blockOf = (w, homeId) => {
    const t = w.town; let m = blockCache.get(t);
    if (!m || m.n !== t.blocks.length) { m = new Map(); m.n = t.blocks.length; blockCache.set(t, m); }
    let v = m.get(homeId);
    if (v === undefined) { const b = t.buildings[homeId]; v = b ? t.blocks.indexOf(LES.townBlockAt(t, b.x, b.y)) : -1; m.set(homeId, v); }
    return v;
  };
  FL.blockOf = blockOf;

  // The climate trend: how much likelier floods and heatwaves are by now (1 = as today).
  FL.climate = (cfg, day) => (cfg && cfg.rulesRev >= S.REV && cfg.seasons !== 'off' && cfg.climate === 'on' ? Math.min(2, 1 + 0.02 * Math.max(0, day) / 365) : 1);

  // Low-lying blocks (the ones a flood can reach without bad luck): kampung, flats, next to the river.
  FL.lowBlocks = function (w) {
    const t = w.town;
    return t.blocks.map((b, i) => ({ b, i })).filter(({ b }) => b.code === 'K' || b.code === 'A' || ('KAFTR'.includes(b.code) && ((t.layout && t.layout.river >= 0 && Math.abs(b.c - t.layout.river) <= 1) || b.low))).map(x => x.i);
  };

  // ---- The warning ----
  function warn(w, F) {
    const R = rng(w), low = new Set(FL.lowBlocks(w));
    let ready = 0, homes = 0;
    const me = LES.Player && LES.Player.playedId ? LES.Player.playedId(w) : -1, myHome = me >= 0 && w.people[me] ? w.people[me].homeId : -2;
    for (const p of w.living) {
      if (!p.adult || !p.isHead || !here(p) || p.homeId < 0 || !low.has(blockOf(w, p.homeId))) continue;
      homes++;
      if (p.homeId === myHome) { if (p.floodPrep !== undefined && w.day - p.floodPrep <= 10) ready++; continue; } // (once you have acted, your household gets ready only if you ask: PREPARE_FLOOD)
      const careful = (p.pers.resp || 50) / 100, chance = 0.25 + 0.55 * careful;
      if (R.next() < chance) { p.floodPrep = w.day; ready++; p.energy = Math.max(0, p.energy - 8); }
    }
    st(w).warnings = (st(w).warnings || 0) + 1;
    w.pushFeed({ day: w.day, pid: -1, text: `Flood warning: heavy rain is coming; ${ready} of ${homes} ${homes === 1 ? 'household' : 'households'} in low-lying areas moved their things up and laid sandbags`, cat: 'economy', imp: 1 });
  }

  // ---- A flooded household (called from government.js for each one): what is paid now, what later ----
  FL.hit = function (w, p, loss) {
    const s = st(w), prepared = p.floodPrep !== undefined && w.day - p.floodPrep <= 12;
    let total = prepared ? Math.round(loss * 0.5) : loss;
    let insured = 0;
    if (p.own && p.debt.mortgage > 0) { insured = Math.round(total * 0.5); if (insured > 0) { w.ledger.pay('BANK', p, 'cash', insured); s.insured = (s.insured || 0) + insured; } }
    const now = Math.min(p.cash, Math.round(total * 0.4));
    p.floodRepair = (p.floodRepair || 0) + Math.max(0, total - now);
    p.floodRepairWeek = Math.max(1, Math.round(p.floodRepair / 4));
    if (prepared) s.prepared = (s.prepared || 0) + 1;
    // Everyone at home goes to the relief centre.
    const R = rng(w), days = R.int(3, 10), early = p.evacEarly !== undefined && w.day - p.evacEarly <= 4;
    for (const q of w.living) if (here(q) && q.homeId === p.homeId) { q.evacFrom = early ? q.evacFrom : w.day; q.evacUntil = Math.max(q.evacUntil || 0, w.day + days); q.stress = Math.min(100, q.stress + 4); }
    s.evacuated = (s.evacuated || 0) + 1;
    return { now, total, insured, prepared, early: p.evacEarly !== undefined && w.day - p.evacEarly <= 4 };
  };
  // After the flood: schools closed, businesses hit, the clean-up week, the blocks' history.
  FL.after = function (w, hit) {
    const s = st(w), t = w.town;
    s.flood = { day: w.day, blocks: hit.slice(), school: w.day + 3, until: w.day + 8, helpers: 0, ill: false };
    const fb = s.floodBlocks = s.floodBlocks || {};
    for (const i of hit) fb[i] = (fb[i] || 0) + 1;
    s.floodBiz = { key: w.date.year * 12 + w.date.month, ids: w.biz.filter(b => b.open && hit.includes(blockOf(w, b.place))).map(b => b.id) };
  };
  FL.bizF = (w, b) => { const f = FL.on(w) && st(w).floodBiz; return f && f.key === w.date.year * 12 + w.date.month && f.ids.includes(b.id) ? 0.8 : 1; };
  FL.priceF = (w, homeId) => { if (!FL.on(w)) return 1; const fb = st(w).floodBlocks; if (!fb) return 1; const n = fb[blockOf(w, homeId)] || 0; return 1 - 0.03 * Math.min(4, n); };
  FL.schoolShut = (w, day) => { const f = FL.on(w) && st(w).flood; return !!f && day >= f.day && day <= f.school; };
  FL.evacuated = (w, p) => p.evacUntil > w.day;
  FL.reliefOpen = w => FL.on(w) && w.living.some(p => p.evacUntil > w.day); // (the relief centre in the community hall: Phase 10 art)

  // ---- The clean-up (gotong-royong) ----
  const dist = (w, a, b) => { const A = w.town.buildings[a], B = w.town.buildings[b]; return A && B ? Math.abs(A.x - B.x) + Math.abs(A.y - B.y) : 999; };
  function candidates(w, p, ctx, slot, add) {
    const f = FL.on(w) && st(w).flood;
    if (!f || w.day <= f.day || w.day >= f.until || !p.adult || p.energy < 30 || (p.cleanUp || 0) >= f.day || p.homeId < 0 || FL.evacuated(w, p)) return;
    let best = null, bd = 1e9;
    for (const q of w.living) { if (!(q.floodRepair > 0) || !q.isHead || q === p || q.homeId === p.homeId || !here(q)) continue; const d = dist(w, q.homeId, p.homeId); if (d < bd) { bd = d; best = q; } }
    if (!best) return;
    const u = 0.1 + 0.7 * ((p.pers.resp || 50) / 100) + (ctx.age > 60 ? -0.3 : 0) - 0.5 * (ctx.urg || 0) - Math.min(0.6, bd / 60);
    add(0, 'CLEAN_UP', u, best.homeId, best.id);
  }
  function resolve(w, p, c, ctx, slot) {
    if (c.id !== 'CLEAN_UP') return false;
    const q = w.people[c.data], f = st(w).flood;
    p.energy -= 15; p.stress -= 1; p.happy = Math.min(100, p.happy + 1); p.cleanUp = w.day;
    if (q && q.floodRepair > 0) q.floodRepair = Math.max(0, q.floodRepair - w.px(80));
    if (q && LES.Ties) LES.Ties.met(w, p, q, 'cleanup'); // (rev 17: allies made at the clean-up)
    if (f) f.helpers++;
    st(w).helpers = (st(w).helpers || 0) + 1;
    P.log(w, p, 'Helped neighbours clean up after the flood', 'social', 0);
    const key = c.loc * 2 + slot, pool = w.socialPools.get(key);
    if (pool) pool.push(p.id); else w.socialPools.set(key, [p.id]);
    return true;
  }
  LES.Actions.ICONS.CLEAN_UP = '🧹';

  // ---- Each day: the warning, repairs, the end of the stay at the relief centre, illness, the clean-up's end ----
  function day(w) {
    if (!FL.on(w)) return;
    const F = (LES.Countries.pack.events || {}).flood, s = st(w), doy = w.date.doy;
    if (F && doy === ((F.doy - 3) % 365 + 365) % 365) warn(w, F);
    for (const p of w.living) {
      if (p.evacUntil === w.day && p.adult) P.log(w, p, `Stayed at the relief centre for ${w.day - p.evacFrom} days`, 'luck', 0);
      if (w.day % 7 === 0 && p.floodRepair > 0 && p.alive) {
        const pay = Math.min(p.floodRepair, p.floodRepairWeek || p.floodRepair, Math.max(0, p.cash - p.mcost));
        if (pay > 0 && w.ledger.spend(p, 'cash', 'MERCHANT', pay)) p.floodRepair -= pay;
        if (!p.isHead || !here(p)) p.floodRepair = 0; // (moved or no longer the head: the household's new home is not the flooded one)
      }
    }
    const f = s.flood;
    if (f && !f.ill && w.day === f.day + 7) {
      f.ill = true;
      const R = rng(w);
      for (const p of w.living) if (here(p) && p.evacFrom === f.day && R.next() < 0.03) { p.health = Math.max(1, p.health - 12); s.ill = (s.ill || 0) + 1; P.log(w, p, 'Fell ill with dengue after the flood', 'luck', 1); }
    }
    if (f && w.day === f.until) w.pushFeed({ day: w.day, pid: -1, text: `${f.helpers} ${f.helpers === 1 ? 'neighbour' : 'neighbours'} joined the clean-up after the floods`, cat: 'social', imp: 0 });
  }
  FL.test = { warn, candidates, resolve, day }; // (for the tests)

  LES.Systems.register({
    id: 'floods', order: 157, enabled: cfg => !!cfg && cfg.rulesRev >= S.REV && cfg.seasons !== 'off' && cfg.government !== 'off',
    day, candidates, resolve,
    label: (id, data) => (id === 'CLEAN_UP' ? 'Flood clean-up' : undefined),
  });
})(globalThis.LES = globalThis.LES || {});
