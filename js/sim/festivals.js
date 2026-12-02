// Festivals and seasons, step 2 (rules revision 16, Dec 2026): festivals become social occasions.
// On the first day of a festival a household celebrates (Society.celebrates; the society setting must be on):
// - Reunions: a grown child in another home in town gathers with the parents' household; both households are
//   happier and calmer. Single relatives of 27-40 sometimes get asked when they will marry (a little stress).
// - Going home: grown children who moved away come home to their parents for the festival (their fare comes out of
//   the wealth they live on elsewhere; the parents are happier); a resident whose parent moved away travels to
//   them (the fare, pack seasons.fare, and some joy).
// - Open houses (pack seasons.openHouse, Malaysia: Raya, Deepavali, Chinese New Year, Christmas, Gawai): some
//   households host for two weeks (food costs, pack seasons.ohCost), and neighbours and friends of every religion
//   drop by (OPEN_HOUSE, a choice like an outing): calmer, happier, and they meet people there (the social pool, as
//   at any venue). The town counts visits across religions.
// - Festival money (pack seasons.gifts: duit raya, ang pow, red packets, presents): part of what a household spends
//   on the festival (js/sim/society.js) goes to the young relatives in town (their own cash) instead of the shops.
// - Festival markets: stalls, shops and restaurants sell 15% more in a month with the festival rush (Finance).
// - Festival sport: a fun run on the national day (pack seasons.funRun) and, in China, a dragon boat race.
// Older rules revisions never call any of this, so their histories and the stored fingerprints are unchanged.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, S = LES.Seasons;
  const F = LES.Festivals = {};
  const SEA = () => (LES.Countries.pack || {}).seasons || {};
  const here = p => p.alive && !p.away && !p.inst;
  const rng = w => w.rng.fest || (w.rng.fest = new LES.RNG(`${w.cfg.seed}|fest`));
  F.on = w => S.on(w) && !!w.society && !!LES.Society && !!LES.Society.celebrates;
  const st = w => S.state(w);
  const cel = (p, f) => LES.Society.celebrates(p, f.id);

  // ---- Reunions and going home (the festival's first day) ----
  function reunions(w, f, R) {
    const s = st(w), done = new Set(), homes = new Set();
    const joy = q => { if (done.has(q.id)) return; done.add(q.id); q.happy = Math.min(100, q.happy + 3); q.stress = Math.max(0, q.stress - 3); };
    const household = id => w.living.filter(q => here(q) && q.homeId === id);
    for (const p of w.living) {
      if (!p.adult || !here(p) || !cel(p, f) || p.homeId < 0) continue;
      const par = p.parents.map(id => w.people[id]).find(q => q && here(q) && q.homeId >= 0 && q.homeId !== p.homeId);
      if (!par || homes.has(`${par.homeId}|${p.homeId}`)) continue;
      homes.add(`${par.homeId}|${p.homeId}`);
      const all = household(par.homeId).concat(household(p.homeId));
      for (const q of all) joy(q);
      for (const q of all) if (q.adult && q.partnerId === null && P.age(w, q) >= 27 && P.age(w, q) <= 40 && R.next() < 0.4) q.stress = Math.min(100, q.stress + 2); // "when are you getting married?"
      s.reunions = (s.reunions || 0) + 1;
    }
    if (s.reunions && homes.size) w.pushFeed({ day: w.day, pid: -1, text: `${homes.size} ${homes.size === 1 ? 'family gathered' : 'families gathered'} for ${f.name} reunions`, cat: 'social', imp: 0 });
  }
  function homecomings(w, f) {
    const s = st(w), fare = w.px(SEA().fare || 0);
    for (const p of w.living) {
      if (!p.adult || !here(p) || !cel(p, f)) continue;
      // Grown children who moved away come home to this parent.
      for (const id of p.children) {
        const k = w.people[id];
        if (!k || !k.alive || !k.away || !k.adult || k.away.town !== undefined) continue; // (a child in a sister town lives on there, with its own books)
        k.away.wealth = Math.max(0, k.away.wealth - fare);
        p.happy = Math.min(100, p.happy + 4); p.stress = Math.max(0, p.stress - 2);
        s.homecomings = (s.homecomings || 0) + 1;
        P.log(w, p, `${P.name(k)} came home for ${f.name}`, 'family', 0);
      }
      // A parent who moved away: this resident goes to them.
      const par = p.parents.map(id => w.people[id]).find(q => q && q.alive && q.away && q.away.town === undefined);
      if (par && !(LES.World.heldFree && LES.World.heldFree(w, p)) && p.cash - p.mcost >= fare && w.ledger.spend(p, 'cash', 'MERCHANT', fare)) {
        p.happy = Math.min(100, p.happy + 3); s.wentHome = (s.wentHome || 0) + 1;
        P.log(w, p, `Went home to ${P.name(par)} for ${f.name}`, 'family', 0);
      }
    }
  }

  // ---- Open houses ----
  const OH_DAYS = 14;
  F.openHouse = w => { const o = w.openHouse; return o && w.day >= o.from && w.day < o.until ? o : null; };
  function startOpenHouses(w, f, R) {
    const cost = w.px(SEA().ohCost || 0), hosts = [], me = LES.Player && LES.Player.playedId ? LES.Player.playedId(w) : -1, plan = w.player && w.player.hostFor;
    if (plan && plan.id === f.id && me >= 0) { const p = w.people[me]; if (p && here(p) && p.homeId >= 0) hosts.push({ pid: p.id, home: p.homeId, rel: p.rel, guests: 0, spent: plan.spent || 0 }); } // (Play a Life: you planned it, HOST_OPEN_HOUSE)
    const heads = w.living.filter(p => p.adult && p.isHead && here(p) && p.homeId >= 0 && cel(p, f) && !(LES.World.heldFree && LES.World.heldFree(w, p)));
    const cap = Math.max(1, Math.round(heads.length / 8));
    for (const p of heads) {
      if (hosts.length >= cap) break;
      if (p.id === me) continue; // (once you have acted, you decide whether to host)
      const want = 0.12 + 0.04 * (p.att[C.CHA] - 5) + (p.tiers && p.tiers.housing >= 2 ? 0.08 : 0);
      if (R.next() >= want) continue;
      const amt = Math.round(cost * (0.6 + 0.3 * (p.tiers ? p.tiers.housing : 1)));
      if (p.cash - 2 * p.mcost < amt || !w.ledger.spend(p, 'cash', 'MERCHANT', amt)) continue;
      p.stress = Math.min(100, p.stress + 2);
      hosts.push({ pid: p.id, home: p.homeId, rel: p.rel, guests: 0, spent: amt });
    }
    w.openHouse = hosts.length ? { id: f.id, name: f.name, from: w.day, until: w.day + OH_DAYS, hosts, visits: 0, mixed: 0 } : null;
  }
  function endOpenHouses(w) {
    const o = w.openHouse, s = st(w);
    for (const h of o.hosts) {
      const p = w.people[h.pid];
      if (!p || !p.alive) continue;
      p.happy = Math.min(100, p.happy + Math.min(5, h.guests / 3));
      P.log(w, p, `Held an open house for ${o.name} (${h.guests} ${h.guests === 1 ? 'guest' : 'guests'})`, 'social', 0);
    }
    s.openHouses = (s.openHouses || 0) + o.hosts.length; s.ohVisits = (s.ohVisits || 0) + o.visits; s.ohMixed = (s.ohMixed || 0) + o.mixed;
    w.pushFeed({ day: w.day, pid: -1, text: `${o.hosts.length} ${o.hosts.length === 1 ? 'household' : 'households'} held open houses for ${o.name}; ${o.visits} ${o.visits === 1 ? 'visit' : 'visits'}, ${o.mixed} across religions`, cat: 'social', imp: 1 });
    w.openHouse = null;
  }
  const dist = (w, a, b) => { const A = w.town.buildings[a], B = w.town.buildings[b]; return A && B ? Math.abs(A.x - B.x) + Math.abs(A.y - B.y) : 999; };
  function candidates(w, p, ctx, slot, add) {
    const o = F.openHouse(w);
    if (!o || !p.adult || p.energy < 25 || (p.ohVisit || 0) >= o.from || p.homeId < 0) return;
    let best = null, bd = 1e9;
    for (const h of o.hosts) { if (h.pid === p.id || h.home === p.homeId) continue; const d = dist(w, h.home, p.homeId); if (d < bd) { bd = d; best = h; } }
    if (!best) return;
    const u = 0.35 + 0.06 * (p.att[C.CHA] - 5) + (ctx.age > 50 ? 0.25 : 0) - 0.5 * (ctx.urg || 0) - Math.min(0.6, bd / 60);
    add(0, 'OPEN_HOUSE', u, best.home, best.pid);
  }
  function resolve(w, p, c, ctx, slot) {
    if (c.id !== 'OPEN_HOUSE') return false;
    const o = w.openHouse, h = o && o.hosts.find(x => x.pid === c.data);
    p.energy -= 6; p.stress -= 5; p.happy = Math.min(100, p.happy + 1.5); p.ohVisit = w.day;
    if (h) { h.guests++; o.visits++; if (h.rel !== p.rel) o.mixed++; if (LES.Ties) LES.Ties.met(w, p, w.people[h.pid], 'openhouse'); } // (rev 17: peace at the open house)
    const key = c.loc * 2 + slot, pool = w.socialPools.get(key); // guests meet each other (friends, partners), as at any venue
    if (pool) pool.push(p.id); else w.socialPools.set(key, [p.id]);
    return true;
  }
  LES.Actions.ICONS.OPEN_HOUSE = '🎉';

  // ---- Festival money: the share of festival spending that goes to young relatives (called from society.js) ----
  F.giftShare = (w, f) => (F.on(w) && (SEA().gifts || []).includes(f.id) ? 0.3 : 0);
  F.youngKin = function (w, p) { // children, grandchildren, nieces and nephews under 18 in town
    const ids = new Set();
    const kids = q => q.children.map(id => w.people[id]).filter(Boolean);
    for (const c of kids(p)) { ids.add(c.id); for (const g of kids(c)) ids.add(g.id); }
    for (const sid of p.siblings || []) { const sb = w.people[sid]; if (sb) for (const c of kids(sb)) ids.add(c.id); }
    return [...ids].map(id => w.people[id]).filter(q => q && here(q) && !q.adult).sort((a, b) => a.id - b.id);
  };
  F.give = function (w, p, f, amt) { // returns what was given
    if (!(amt > 0)) return 0;
    const kin = F.youngKin(w, p);
    if (!kin.length) return 0;
    const each = Math.floor(amt / kin.length);
    if (each <= 0) return 0;
    let given = 0;
    for (const k of kin) if (w.ledger.move(p, 'cash', k, 'cash', each)) { given += each; k.happy = Math.min(100, k.happy + 2); }
    st(w).gifts = (st(w).gifts || 0) + given;
    return given;
  };

  // ---- Festival markets: a month with the festival rush sells more (called from Finance.bizMonth) ----
  const MARKET = new Set(['stall', 'retail', 'restaurant']);
  F.bizMult = (w, b) => (F.on(w) && MARKET.has(b.type) ? 1 + 0.15 * Math.min(1, (st(w).rushMonth || 0) / 14) : 1);

  // ---- Festival sport ----
  function funRun(w, f, R) {
    const run = w.living.filter(p => here(p) && P.age(w, p) >= 10 && P.age(w, p) <= 70 && p.health >= 50
      && R.next() < (p.sport && LES.Sport && LES.Sport.active(p) ? 0.5 : 0.08 + 0.02 * (p.att[C.END] - 5)));
    for (const p of run) { p.happy = Math.min(100, p.happy + 2); p.energy = Math.max(0, p.energy - 10); p.stress = Math.max(0, p.stress - 2); }
    st(w).funRunners = (st(w).funRunners || 0) + run.length;
    if (run.length) w.pushFeed({ day: w.day, pid: -1, text: `${run.length} ${run.length === 1 ? 'person' : 'people'} ran the ${f.name} fun run`, cat: 'sport', imp: 0 });
  }
  function boatRace(w, f, R) {
    const crew = w.living.filter(p => here(p) && p.adult && P.age(w, p) <= 50 && p.health >= 60).sort((a, b) => (b.att[C.STR] + b.att[C.END]) - (a.att[C.STR] + a.att[C.END]) || a.id - b.id).slice(0, 12);
    if (crew.length < 12) return;
    const us = crew.reduce((a, p) => a + p.att[C.STR] + p.att[C.END], 0) / 12 + R.normal(0, 1.5);
    let place = 1; for (let i = 0; i < 7; i++) if (R.normal(12, 1.6) > us) place++;
    for (const p of crew) { p.happy = U.clamp(p.happy + (place === 1 ? 5 : place <= 3 ? 2 : 0), 0, 100); p.energy = Math.max(0, p.energy - 15); }
    const ord = place === 1 ? '1st' : place === 2 ? '2nd' : place === 3 ? '3rd' : `${place}th`;
    st(w).boatRaces = (st(w).boatRaces || 0) + 1;
    w.pushFeed({ day: w.day, pid: -1, text: place === 1 ? `The town's dragon boat crew won the ${f.name} race!` : `The town's dragon boat crew finished ${ord} in the ${f.name} race`, cat: 'sport', imp: place === 1 ? 1 : 0 });
  }

  // ---- How a home looks now (Phase 10 art; presentation only): decorations for the household's festival (from a week
  // before it starts to a week after), the open-house food while it hosts, flood water or mud after a flood. ----
  const DECOR = { raya: 'raya', cny: 'cny', deepavali: 'deepavali', christmas: 'christmas', midautumn: 'midautumn' };
  F.homeLook = function (w, b) {
    if (!S.on(w)) return null;
    const all = w.living.filter(p => here(p) && p.homeId === b.id);
    if (!all.length) return null;
    const head = all.filter(p => p.adult).sort((a, c) => P.age(w, c) - P.age(w, a))[0] || all[0];
    let fest = null;
    if (F.on(w)) for (let d = -7; d <= 10 && !fest; d++) { const f = LES.Calendar.festivalStarts(w.day + d); if (f && cel(head, f)) fest = DECOR[f.id] || 'lights'; }
    const o = F.openHouse(w), oh = !!o && o.hosts.some(h => h.home === b.id);
    const flood = all.some(p => p.evacUntil > w.day) ? 'water' : all.some(p => p.floodRepair > 0) ? 'mud' : null;
    return fest || oh || flood ? { fest, oh, flood } : null;
  };
  F.test = { reunions, homecomings, startOpenHouses, endOpenHouses, funRun, boatRace, candidates, resolve, rng }; // (for the tests)
  LES.Systems.register({
    id: 'festivals', order: 156, enabled: cfg => !!cfg && cfg.rulesRev >= S.REV && cfg.seasons !== 'off' && cfg.society !== 'off',
    day(w) {
      if (!F.on(w)) return;
      if (w.openHouse && w.day >= w.openHouse.until) endOpenHouses(w);
      const f = LES.Calendar.festivalStarts(w.day);
      if (!f) return;
      const R = rng(w), sea = SEA();
      reunions(w, f, R);
      homecomings(w, f);
      if ((sea.openHouse || []).includes(f.id) && !w.openHouse) startOpenHouses(w, f, R);
      if (sea.funRun === f.id) funRun(w, f, R);
      if (sea.boatRace === f.id) boatRace(w, f, R);
    },
    candidates, resolve,
    label: (id, data) => (id === 'OPEN_HOUSE' ? 'Open house' : undefined),
  });
})(globalThis.LES = globalThis.LES || {});
