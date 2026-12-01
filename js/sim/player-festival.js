// Play a Life, festivals and seasons step 4 (rules revision 16, Dec 2026): your festivals, holidays and floods.
// Requests (each checked first; the outcome is the game's):
// - GO_HOME: travel to a parent or grown child who lives in another town for a festival you celebrate (the fare).
// - HOST_OPEN_HOUSE: hold an open house (Malaysia: Raya, Deepavali, Chinese New Year, Christmas, Gawai); planned up to
//   a week before, you host when the season starts (the food is paid now). Once you have acted, the town no longer
//   picks you as a host by itself.
// - VISIT_OPEN_HOUSE { pid }: drop in at a host's open house (closer to them; you may make a friend).
// - GIVE_ANGPOW: festival money to the young relatives in town (duit raya, ang pow, red packets, presents).
// - FESTIVAL_STALL: run a stall at the festival market for a week in the rush (stock now; takings depend on you).
// - SEASONAL_JOB (16+): a week of festival-rush work; the employer decides.
// - HOLIDAY_PROGRAMME { pid }: a week of holiday programme for a child of 6-11 you look after. Once you have acted,
//   the town no longer pays for one by itself when you are the one who would.
// - TAKE_LEAVE: a week off work (unpaid); the boss decides.
// - PREPARE_FLOOD: move things up and lay sandbags (a home in a low-lying block, in the flood season). Once you
//   have acted, the town no longer does it for you at the warning.
// - EVACUATE: go to the relief centre early with your household (less stress and harm if the flood comes).
// - JOIN_CLEANUP: help the nearest flooded household clean up (their repair bill goes down; closer; standing).
// Pl.festCard (the festival card), the moment situations of ChatGPT's festival moments (FE-xxx) and their targets.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, C = LES.C, Pl = LES.Player, S = LES.Seasons;
  const Fe = () => LES.Festivals, FL = () => LES.Floods;
  const st = w => w.player;
  const on = w => !!S && S.on(w);
  const here = q => !!q && q.alive && !q.away && !q.inst;
  const name = q => (q ? P.name(q) : '');
  const SEA = () => (LES.Countries.pack || {}).seasons || {};
  const bond = (w, id) => { const b = st(w).bonds || {}; return b[id] === undefined ? 30 : b[id]; };
  const setBond = (w, id, v) => { (st(w).bonds = st(w).bonds || {})[id] = U.clamp(Math.round(v), 0, 100); };
  const rep = (w, d) => { const s = st(w); s.rep = U.clamp((s.rep === undefined ? 50 : s.rep) + d, 0, 100); };
  const cel = (p, id) => !!LES.Society && !!LES.Society.celebrates && LES.Society.celebrates(p, id);
  const dist = (w, a, b) => { const A = w.town.buildings[a], B = w.town.buildings[b]; return A && B ? Math.abs(A.x - B.x) + Math.abs(A.y - B.y) : 999; };
  Pl.playedId = w => (w.player && w.player.played && w.player.id >= 0 ? w.player.id : -1);

  // The festival this person celebrates: today (during it) or starting within n days. { f, day, now }
  Pl.festNext = function (w, p, n) {
    const t = LES.Calendar.festival(w.day);
    if (t && cel(p, t.id)) { let d0 = w.day; while (LES.Calendar.festival(d0 - 1) && LES.Calendar.festival(d0 - 1).id === t.id) d0--; return { f: t, day: d0, now: true }; }
    for (let d = 1; d <= (n === undefined ? 21 : n); d++) { const f = LES.Calendar.festivalStarts(w.day + d); if (f && cel(p, f.id)) return { f, day: w.day + d, now: false }; }
    return null;
  };
  const awayKin = (w, p) => p.parents.map(id => w.people[id]).filter(q => q && q.alive && q.away)[0] || p.children.map(id => w.people[id]).filter(q => q && q.alive && q.away && q.adult)[0] || null;
  const fare = w => w.px(SEA().fare || 0);
  const ohCost = (w, p) => Math.round(w.px(SEA().ohCost || 0) * (0.6 + 0.3 * (p.tiers ? p.tiers.housing : 1)));
  const ohFest = (w, p) => { const n = Pl.festNext(w, p, 7); return n && (SEA().openHouse || []).includes(n.f.id) ? n : null; };
  const giftFest = (w, p) => { const n = Pl.festNext(w, p, 7); return n && (SEA().gifts || []).includes(n.f.id) ? n : null; };
  const nearestHost = (w, p) => { const o = Fe() && Fe().openHouse(w); if (!o) return null; let best = null, bd = 1e9; for (const h of o.hosts) { if (h.pid === p.id || h.home === p.homeId) continue; const d = dist(w, h.home, p.homeId); if (d < bd) { bd = d; best = h; } } return best; };
  const each = w => Math.max(w.px(10), Math.round(0.01 * Pl.typicalPay(w)));
  const lowHome = (w, p) => !!FL() && p.homeId >= 0 && FL().lowBlocks(w).includes(FL().blockOf(w, p.homeId));
  const floodWindow = (w, back) => { const F = (LES.Countries.pack.events || {}).flood; if (!F) return false; const d = ((F.doy - w.date.doy) % 365 + 365) % 365; return d <= back; };
  const head = (w, p) => (p.isHead ? p : w.living.find(q => q.adult && q.isHead && here(q) && q.homeId === p.homeId) || p);
  const cleanWeek = w => { const f = FL() && FL().on(w) && S.state(w).flood; return f && w.day > f.day && w.day < f.until ? f : null; };
  const floodedNear = (w, p) => { let best = null, bd = 1e9; for (const q of w.living) { if (!(q.floodRepair > 0) || !q.isHead || q.homeId === p.homeId || !here(q)) continue; const d = dist(w, q.homeId, p.homeId); if (d < bd) { bd = d; best = q; } } return best; };
  const myKids = (w, p) => w.living.filter(c => !c.adult && here(c) && (p.careOf || []).includes(c.id) && P.age(w, c) >= 6 && P.age(w, c) < 12);
  const nextHol = w => { if (S.holiday(w.day)) return w.day; for (let d = 1; d <= 14; d++) if (S.holiday(w.day + d)) return w.day + d; return null; };

  Object.assign(Pl.HANDLERS, {
    GO_HOME: {
      hours: 6, cooldown: 20, adult: true, key: () => 'gohome',
      check(w, p) {
        if (!on(w)) return 'off';
        const n = Pl.festNext(w, p, 14);
        if (!n) return 'no_festival';
        const k = awayKin(w, p);
        if (!k) return p.parents.some(id => here(w.people[id])) ? 'family_here' : 'no_family';
        if (st(w).wentHome === n.day) return 'already';
        return p.cash - p.mcost < fare(w) ? 'cant_afford' : null;
      },
      params(w, p) { const n = Pl.festNext(w, p, 14), k = awayKin(w, p); return { other: name(k), festival: n ? n.f.name : '', fare: U.fmtMoney(fare(w)) }; },
      run(w, p) {
        const n = Pl.festNext(w, p, 14), k = awayKin(w, p), params = { other: name(k), festival: n.f.name, fare: U.fmtMoney(fare(w)) };
        if (!w.ledger.spend(p, 'cash', 'MERCHANT', fare(w))) return { code: 'cant_afford', params };
        p.happy = Math.min(100, p.happy + 6); p.stress = Math.max(0, p.stress - 5);
        setBond(w, k.id, bond(w, k.id) + 6); st(w).wentHome = n.day; st(w).played = true;
        P.log(w, p, `Went home to ${P.name(k)} for ${n.f.name}`, 'family', 0);
        return { code: 'ok', params };
      },
    },
    HOST_OPEN_HOUSE: {
      hours: 4, cooldown: 30, adult: true, key: () => 'host',
      check(w, p) {
        if (!on(w)) return 'off';
        const o = Fe() && Fe().openHouse(w), now = o && cel(p, o.id);
        if (!now && !ohFest(w, p)) return 'no_season';
        if (p.homeId < 0) return 'no_home';
        if ((now && o.hosts.some(h => h.pid === p.id || h.home === p.homeId)) || (st(w).hostFor && st(w).hostFor.day >= w.day)) return 'already';
        return p.cash - p.mcost < ohCost(w, p) ? 'cant_afford' : null;
      },
      params(w, p) { const o = Fe() && Fe().openHouse(w), n = ohFest(w, p); return { festival: o ? o.name : n ? n.f.name : '', cost: U.fmtMoney(ohCost(w, p)) }; },
      run(w, p) {
        const o = Fe().openHouse(w), amt = ohCost(w, p), params = this.params(w, p);
        if (!w.ledger.spend(p, 'cash', 'MERCHANT', amt)) return { code: 'cant_afford', params };
        st(w).played = true; p.stress = Math.min(100, p.stress + 2); p.happy = Math.min(100, p.happy + 2); rep(w, 1);
        if (o && cel(p, o.id)) { o.hosts.push({ pid: p.id, home: p.homeId, rel: p.rel, guests: 0, spent: amt }); return { code: 'ok', params }; }
        const n = ohFest(w, p); st(w).hostFor = { id: n.f.id, day: n.day, spent: amt };
        return { code: 'planned', params };
      },
    },
    VISIT_OPEN_HOUSE: {
      hours: 3, cooldown: 1, key: a => `ohv:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        const o = Fe() && Fe().openHouse(w);
        if (!o) return 'no_season';
        const h = a.pid >= 0 ? o.hosts.find(x => x.pid === a.pid) : nearestHost(w, p);
        if (!h || h.pid === p.id) return 'no_host';
        return (st(w).ohVisited || []).includes(`${o.from}:${h.pid}`) ? 'already' : null;
      },
      params(w, p, a) { const o = Fe() && Fe().openHouse(w), h = o && (a.pid >= 0 ? o.hosts.find(x => x.pid === a.pid) : nearestHost(w, p)); return { other: h ? name(w.people[h.pid]) : '', festival: o ? o.name : '' }; },
      run(w, p, a) {
        const o = Fe().openHouse(w), h = a.pid >= 0 ? o.hosts.find(x => x.pid === a.pid) : nearestHost(w, p), q = w.people[h.pid], params = { other: name(q), festival: o.name };
        h.guests++; o.visits++; if (h.rel !== p.rel) o.mixed++;
        (st(w).ohVisited = st(w).ohVisited || []).push(`${o.from}:${h.pid}`);
        p.happy = Math.min(100, p.happy + 3); p.stress = Math.max(0, p.stress - 4); p.energy = Math.max(0, p.energy - 5);
        setBond(w, q.id, bond(w, q.id) + 5); st(w).played = true;
        const isFriend = (st(w).friends || []).some(f => f.id === q.id);
        if (!isFriend && Pl.addFriend && Pl.rng(w).next() < 0.35) { Pl.addFriend(w, q, 'met', 40); return { code: 'friend', params }; }
        return { code: 'ok', params };
      },
    },
    GIVE_ANGPOW: {
      hours: 2, cooldown: 20, adult: true, key: () => 'angpow',
      check(w, p) {
        if (!on(w)) return 'off';
        const n = giftFest(w, p);
        if (!n) return 'no_festival';
        const kin = Fe() ? Fe().youngKin(w, p) : [];
        if (!kin.length) return 'no_children';
        if (st(w).angpow === n.day) return 'already';
        return p.cash - p.mcost < each(w) * kin.length ? 'cant_afford' : null;
      },
      params(w, p) { const n = giftFest(w, p), kin = Fe() ? Fe().youngKin(w, p) : []; return { festival: n ? n.f.name : '', count: kin.length, amt: U.fmtMoney(each(w) * kin.length) }; },
      run(w, p) {
        const n = giftFest(w, p), kin = Fe().youngKin(w, p), params = this.params(w, p);
        Fe().give(w, p, n.f, each(w) * kin.length);
        for (const k of kin) setBond(w, k.id, bond(w, k.id) + 3);
        st(w).angpow = n.day; st(w).played = true; p.happy = Math.min(100, p.happy + 2);
        return { code: 'ok', params };
      },
    },
    FESTIVAL_STALL: {
      hours: 6, cooldown: 7, adult: true, key: () => 'stall',
      check(w, p) { const cost = Math.round(0.08 * Pl.typicalPay(w)); return !on(w) ? 'off' : !S.rushFestival(w) ? 'no_rush' : p.cash - p.mcost < cost ? 'cant_afford' : null; },
      params(w, p) { const f = S.rushFestival(w); return { festival: f ? f.name : '', cost: U.fmtMoney(Math.round(0.08 * Pl.typicalPay(w))) }; },
      run(w, p) {
        const R = Pl.rng(w), cost = Math.round(0.08 * Pl.typicalPay(w)), skill = (p.att[C.CHA] + p.att[C.INT]) / 2, params = this.params(w, p);
        if (!w.ledger.spend(p, 'cash', 'MERCHANT', cost)) return { code: 'cant_afford', params };
        const take = Math.round(cost * U.clamp(1.2 + 0.12 * (skill - 5) + R.normal(0, 0.35), 0.2, 2.6));
        w.ledger.pay('MERCHANT', p, 'cash', take);
        const profit = take - cost; if (profit > 0) { p.earned.gigs += profit; p.monthIncome += profit; }
        p.energy = Math.max(0, p.energy - 20); st(w).played = true;
        params.amt = U.fmtMoney(Math.abs(profit));
        return { code: profit >= 0 ? 'profit' : 'loss', params };
      },
    },
    SEASONAL_JOB: {
      hours: 6, cooldown: 7, minAge: 16, key: () => 'seasonal',
      check(w, p) { return !on(w) ? 'off' : !S.rushFestival(w) ? 'no_rush' : p.job && !p.job.sport ? 'has_job' : null; },
      params(w, p) { const f = S.rushFestival(w); return { festival: f ? f.name : '' }; },
      run(w, p) {
        const R = Pl.rng(w), params = this.params(w, p), yes = U.clamp(0.5 + 0.05 * (p.att[C.CHA] - 5) + (Pl.traitOdds ? Pl.traitOdds(w, p, 'APPLY_JOB') : 0), 0.1, 0.9);
        st(w).played = true;
        if (R.next() >= yes) { p.stress = Math.min(100, p.stress + 1); return { code: 'refused', params }; }
        const pay = w.px(5 * 85 * 1.3);
        w.ledger.pay('EMPLOYER', p, 'cash', pay); p.earned.gigs += pay; p.monthIncome += pay; p.energy = Math.max(0, p.energy - 20);
        params.pay = U.fmtMoney(pay);
        return { code: 'ok', params };
      },
    },
    HOLIDAY_PROGRAMME: {
      hours: 1, cooldown: 6, adult: true, key: a => `prog:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        const c = w.people[a.pid];
        if (!c || !myKids(w, p).includes(c)) return 'not_found';
        const h = nextHol(w);
        if (h === null) return 'no_holiday';
        if (c.holidayProg > Math.max(w.day, h)) return 'already';
        return p.cash - p.mcost < w.px(SEA().programme || 0) ? 'cant_afford' : null;
      },
      params(w, p, a) { const c = w.people[a.pid]; return { other: c ? c.first : '', fee: U.fmtMoney(w.px(SEA().programme || 0)) }; },
      run(w, p, a) {
        const c = w.people[a.pid], fee = w.px(SEA().programme || 0), params = this.params(w, p, a);
        if (!w.ledger.spend(p, 'cash', 'MERCHANT', fee)) return { code: 'cant_afford', params };
        c.holidayProg = Math.max(w.day, nextHol(w)) + 7; c.happy = Math.min(100, c.happy + 1); st(w).played = true;
        return { code: 'ok', params };
      },
    },
    TAKE_LEAVE: {
      hours: 0, cooldown: 30, adult: true, key: () => 'leave',
      check(w, p) { return !on(w) ? 'off' : !p.job ? 'no_job' : null; },
      params(w, p) { return { pay: U.fmtMoney(p.job ? Math.round(p.job.salary / 4) : 0) }; },
      run(w, p) {
        const R = Pl.rng(w), params = this.params(w, p), yes = U.clamp(0.6 + 0.05 * ((p.job.level || 1) - 1) + (Pl.traitOdds ? Pl.traitOdds(w, p, 'ASK_RAISE') : 0), 0.2, 0.9);
        st(w).played = true;
        if (R.next() >= yes) { p.stress = Math.min(100, p.stress + 2); return { code: 'refused', params }; }
        const lost = Math.min(Math.max(0, p.cash), Math.round(p.job.salary / 4));
        if (lost > 0) w.ledger.spend(p, 'cash', 'EMPLOYER', lost);
        p.happy = Math.min(100, p.happy + 4); p.stress = Math.max(0, p.stress - 8); p.energy = Math.min(100, p.energy + 20);
        return { code: 'ok', params };
      },
    },
    PREPARE_FLOOD: {
      hours: 4, cooldown: 20, adult: true, key: () => 'floodprep',
      check(w, p) { const hd = head(w, p); return !FL() || !FL().on(w) ? 'off' : !lowHome(w, p) ? 'not_at_risk' : !floodWindow(w, 10) ? 'no_warning' : hd.floodPrep !== undefined && w.day - hd.floodPrep <= 10 ? 'already' : null; },
      params: () => ({}),
      run(w, p) { const hd = head(w, p); hd.floodPrep = w.day; p.floodPrep = w.day; p.energy = Math.max(0, p.energy - 8); st(w).played = true; return { code: 'ok', params: {} }; },
    },
    EVACUATE: {
      hours: 4, cooldown: 20, adult: true, key: () => 'evac',
      check(w, p) { return !FL() || !FL().on(w) ? 'off' : !lowHome(w, p) ? 'not_at_risk' : !floodWindow(w, 3) ? 'no_warning' : p.evacUntil > w.day ? 'already' : null; },
      params: () => ({}),
      run(w, p) {
        for (const q of w.living) if (here(q) && q.homeId === p.homeId) { q.evacFrom = w.day; q.evacUntil = w.day + 4; q.evacEarly = w.day; q.stress = Math.min(100, q.stress + 2); }
        st(w).played = true;
        return { code: 'ok', params: {} };
      },
    },
    JOIN_CLEANUP: {
      hours: 4, cooldown: 3, adult: true, key: () => 'cleanup',
      check(w, p) { return !FL() || !FL().on(w) ? 'off' : !cleanWeek(w) ? 'no_flood' : p.evacUntil > w.day ? 'evacuated' : !floodedNear(w, p) ? 'none' : null; },
      params(w, p) { return { other: name(floodedNear(w, p)) }; },
      run(w, p) {
        const q = floodedNear(w, p), params = { other: name(q) }, f = cleanWeek(w);
        q.floodRepair = Math.max(0, q.floodRepair - w.px(150)); if (f) f.helpers++;
        setBond(w, q.id, bond(w, q.id) + 5); rep(w, 1);
        p.energy = Math.max(0, p.energy - 15); p.happy = Math.min(100, p.happy + 2); st(w).played = true;
        P.log(w, p, 'Helped neighbours clean up after the flood', 'social', 0);
        return { code: 'ok', params };
      },
    },
  });

  // ---- The festival card ----
  Pl.festCard = function (w, p) {
    if (!on(w) || !p) return null;
    const n = Pl.festNext(w, p, 60), o = Fe() && Fe().openHouse(w), adult = P.isAdult(w, p), F = (LES.Countries.pack.events || {}).flood;
    const out = { fest: n ? { name: n.f.name, day: n.day, now: n.now } : null, holiday: S.schoolOff(w) === 'holiday', nextHoliday: S.nextHoliday(w), rush: S.rushFestival(w) ? S.rushFestival(w).name : null };
    if (adult) {
      const k = awayKin(w, p);
      Object.assign(out, { away: k ? { id: k.id, name: name(k) } : null, host: !!ohFest(w, p) || !!(o && cel(p, o.id)), hosting: !!(o && o.hosts.some(h => h.pid === p.id)) || !!(st(w).hostFor && st(w).hostFor.day >= w.day),
        visit: o && nearestHost(w, p) ? { pid: nearestHost(w, p).pid, name: name(w.people[nearestHost(w, p).pid]), festival: o.name } : null, gift: !!giftFest(w, p) && !!Fe() && Fe().youngKin(w, p).length > 0,
        kids: nextHol(w) !== null ? myKids(w, p).map(c => ({ id: c.id, name: c.first, prog: c.holidayProg > w.day })) : [], job: !!p.job,
        flood: lowHome(w, p) ? { season: floodWindow(w, 10), warn: floodWindow(w, 3), day: F ? F.doy : null, prepared: head(w, p).floodPrep !== undefined && w.day - head(w, p).floodPrep <= 10 } : null,
        cleanup: !!cleanWeek(w) && !!floodedNear(w, p), repair: p.floodRepair > 0 ? U.fmtMoney(p.floodRepair) : null, evac: p.evacUntil > w.day ? p.evacUntil : null });
    }
    return out;
  };

  // ---- The moment situations of ChatGPT's festival moments (FE-xxx) and the people they name ----
  const parentAny = (w, p) => p.parents.map(id => w.people[id]).filter(q => q && q.alive).sort((a, b) => !!a.away - !!b.away || a.id - b.id)[0] || null;
  const carerOrParent = (w, p) => (Pl.carerOf && Pl.carerOf(w, p)) || p.parents.map(id => w.people[id]).find(here) || null;
  const relativeOf = (w, p) => {
    const sib = (p.siblings || []).map(id => w.people[id]).find(here);
    if (sib) return sib;
    for (const pid of p.parents) { const par = w.people[pid]; if (!par) continue; for (const sid of par.siblings || []) { const au = w.people[sid]; if (here(au)) return au; for (const cid of (au && au.children) || []) { const cz = w.people[cid]; if (here(cz) && cz !== p) return cz; } } }
    return null;
  };
  const elderOf = (w, p) => { for (const pid of p.parents) { const par = w.people[pid]; if (!par) continue; const g = par.parents.map(id => w.people[id]).find(q => q && q.alive); if (g) return g; } return relativeOf(w, p); };
  const neighbourOf = (w, p) => { let best = null, bd = 1e9; for (const q of w.living) { if (!q.adult || !here(q) || q.homeId < 0 || q.homeId === p.homeId || p.homeId < 0) continue; const d = dist(w, q.homeId, p.homeId); if (d < bd || (d === bd && best && q.id < best.id)) { bd = d; best = q; } } return best; };
  const friendOf = (w, p) => { const f = (st(w).friends || []).map(x => w.people[x.id]).find(here); if (f) return f; const a = P.age(w, p); return w.living.filter(q => here(q) && q !== p && q.homeId !== p.homeId && Math.abs(P.age(w, q) - a) <= 3).sort((x, y) => x.id - y.id)[0] || null; };
  const bossOf = w => w.biz.filter(b => b.open && ['stall', 'retail', 'restaurant'].includes(b.type) && b.managerId >= 0).map(b => w.people[b.managerId]).find(here) || null;
  const kidOf = (w, p) => myKids(w, p)[0] || null;
  const volunteerOf = (w, p) => w.living.filter(q => q.adult && here(q) && !(q.evacUntil > w.day) && q.homeId !== p.homeId).sort((a, b) => (b.pers.resp || 50) - (a.pers.resp || 50) || a.id - b.id)[0] || null;
  const evacMate = (w, p) => w.living.find(q => q.adult && here(q) && q.evacUntil > w.day && q.homeId !== p.homeId) || neighbourOf(w, p);
  const fl = w => FL() && FL().on(w);
  const recentFlood = w => { const f = fl(w) && S.state(w).flood; return f && w.day - f.day <= 30 ? f : null; };
  const myFlood = (w, p) => { const f = recentFlood(w); return !!f && (p.evacFrom === f.day || head(w, p).floodRepair > 0); };
  const wx = w => S.weather(w, w.day).id;
  const fname = n => (n ? n.f.name : '');
  Pl.festIdNow = (w, p) => { const o = Fe() && Fe().openHouse(w); if (o) return o.id; const n = Pl.festNext(w, p, 21); return n ? n.f.id : (S.rushFestival(w) || {}).id || null; };
  Object.assign(Pl.CONDITIONS, {
    festPrep: (w, p) => { if (!on(w)) return false; const n = Pl.festNext(w, p, 21); return !!n && !n.now && n.day - w.day >= 7 && !!(P.isAdult(w, p) ? parentAny(w, p) : carerOrParent(w, p)); },
    festHome: (w, p) => on(w) && P.isAdult(w, p) && !!Pl.festNext(w, p, 14) && !!awayKin(w, p) && !!parentAny(w, p),
    festReunion: (w, p) => { if (!on(w)) return false; const n = Pl.festNext(w, p, 0); return !!n && n.now && w.day - n.day <= 2 && !!relativeOf(w, p); },
    festOpenHouse: (w, p) => { const o = on(w) && Fe() && Fe().openHouse(w); return !!o && !!neighbourOf(w, p) && !!friendOf(w, p); },
    festHosting: (w, p) => { const o = on(w) && Fe() && Fe().openHouse(w); return !!o && o.hosts.some(h => h.pid === p.id) && !!neighbourOf(w, p); },
    festGiving: (w, p) => on(w) && P.age(w, p) >= 30 && !!giftFest(w, p) && !!Fe() && Fe().youngKin(w, p).length > 0,
    festChild: (w, p) => { if (!on(w) || P.isAdult(w, p) || P.age(w, p) < 3) return false; const n = Pl.festNext(w, p, 7); return !!n && !!elderOf(w, p); },
    schoolHoliday: (w, p) => on(w) && !P.isAdult(w, p) && P.age(w, p) >= 6 && S.schoolOff(w) === 'holiday' && !!carerOrParent(w, p) && !!friendOf(w, p),
    holidayParent: (w, p) => on(w) && P.isAdult(w, p) && (!!p.job || p.manages >= 0) && nextHol(w) !== null && !!kidOf(w, p),
    seasonalWork: (w, p) => on(w) && P.age(w, p) >= 16 && P.age(w, p) <= 30 && !(p.job && !p.job.sport) && !!S.rushFestival(w) && !!bossOf(w),
    floodWarning: (w, p) => fl(w) && lowHome(w, p) && floodWindow(w, 3) && !!neighbourOf(w, p),
    floodShelter: (w, p) => fl(w) && p.evacUntil > w.day && !!evacMate(w, p) && !!volunteerOf(w, p),
    floodCleanup: (w, p) => fl(w) && myFlood(w, p) && !(p.evacUntil > w.day) && !!neighbourOf(w, p) && !!friendOf(w, p),
    floodHelper: (w, p) => fl(w) && P.isAdult(w, p) && !!recentFlood(w) && !myFlood(w, p) && !!floodedNear(w, p),
    badAir: (w, p) => on(w) && ['haze', 'heat'].includes(wx(w)) && !!friendOf(w, p),
    snowDay: (w, p) => on(w) && (S.schoolOff(w) === 'snow' || wx(w) === 'snow') && !!friendOf(w, p),
    rainySeason: (w, p) => on(w) && Pl.rainySeason(w) && !!friendOf(w, p),
  });
  const who = (k, q) => ({ [k]: name(q) });
  const pidOf = q => ({ pid: q ? q.id : -1 });
  Object.assign(Pl.PARAMS, {
    festPrep: (w, p) => { const q = P.isAdult(w, p) ? parentAny(w, p) : carerOrParent(w, p); return Object.assign({ festival: fname(Pl.festNext(w, p, 21)) }, who('parent', q), pidOf(q)); },
    festHome: (w, p) => { const q = parentAny(w, p); return Object.assign({ festival: fname(Pl.festNext(w, p, 14)) }, who('parent', q), pidOf(q)); },
    festReunion: (w, p) => { const q = relativeOf(w, p); return Object.assign({ festival: fname(Pl.festNext(w, p, 0)) }, who('relative', q), pidOf(q)); },
    festOpenHouse: (w, p) => { const o = Fe().openHouse(w), q = neighbourOf(w, p); return Object.assign({ festival: o ? o.name : '' }, who('neighbour', q), who('friend', friendOf(w, p)), pidOf(q)); },
    festHosting: (w, p) => { const o = Fe().openHouse(w), q = neighbourOf(w, p); return Object.assign({ festival: o ? o.name : '' }, who('guest', q), pidOf(q)); },
    festGiving: (w, p) => { const k = Fe().youngKin(w, p)[0]; return Object.assign({ festival: fname(giftFest(w, p)) }, who('child', k), pidOf(k)); },
    festChild: (w, p) => { const q = elderOf(w, p); return Object.assign({ festival: fname(Pl.festNext(w, p, 7)) }, who('elder', q), pidOf(q)); },
    schoolHoliday: (w, p) => { const q = friendOf(w, p); return Object.assign(who('parent', carerOrParent(w, p)), who('friend', q), pidOf(q)); },
    holidayParent: (w, p) => { const k = kidOf(w, p); return Object.assign({ child: k ? k.first : '' }, pidOf(k)); },
    seasonalWork: (w, p) => { const q = bossOf(w), f = S.rushFestival(w); return Object.assign({ festival: f ? f.name : '' }, who('boss', q), pidOf(q)); },
    floodWarning: (w, p) => { const q = neighbourOf(w, p); return Object.assign(who('neighbour', q), pidOf(q)); },
    floodShelter: (w, p) => { const v = volunteerOf(w, p); return Object.assign(who('neighbour', evacMate(w, p)), who('volunteer', v), pidOf(v)); },
    floodCleanup: (w, p) => { const q = neighbourOf(w, p); return Object.assign(who('neighbour', q), who('friend', friendOf(w, p)), pidOf(q)); },
    floodHelper: (w, p) => { const q = floodedNear(w, p); return Object.assign(who('neighbour', q), pidOf(q)); },
    badAir: (w, p) => { const q = friendOf(w, p); return Object.assign(who('friend', q), pidOf(q)); },
    snowDay: (w, p) => { const q = friendOf(w, p); return Object.assign(who('friend', q), pidOf(q)); },
    rainySeason: (w, p) => { const q = friendOf(w, p); return Object.assign(who('friend', q), pidOf(q)); },
  });
  Object.assign(Pl.TARGETS, {
    fsNone: () => ({}),
    fsOpenHouse: (w, p) => { const h = nearestHost(w, p); return h ? { pid: h.pid } : null; },
    fsKid: (w, p, item) => (item && item.params && item.params.pid >= 0 ? { pid: item.params.pid } : null),
  });
})(globalThis.LES = globalThis.LES || {});
