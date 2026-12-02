// Play a Life, feuds and alliances (rules revision 17, Dec 2026): your own feuds and allies (LES.Ties).
// Requests (each checked first; the other person, or the council, decides):
// - MAKE_PEACE { pid }: reach out to someone you are feuding with. They decide: how bitter it is, their patience,
//   your charm; a festival helps. Turned down, it gets a little worse.
// - TAKE_SIDES { pid, foe }: stand by a friend or ally in their feud: you grow closer, and their enemy becomes yours.
// - FORM_ALLIANCE { pid }: ask a colleague, a neighbour, another owner or a friend to team up. They decide.
// - COMPLAIN { pid }: take a quarrel (neighbours, business, work) to the council (needs the government setting).
//   The community director's office mediates (the feud ends), upholds it (they pay a fine) or turns it away.
// Pl.tiesCard (the card on the Community page), and the moment situations for ChatGPT's feud moments (FA-xxx).
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, C = LES.C, Pl = LES.Player;
  const TI = () => LES.Ties;
  const st = w => w.player;
  const on = w => !!TI() && TI().on(w);
  const here = q => !!q && q.alive && !q.away && !q.inst;
  const name = q => (q ? P.name(q) : '');
  const bond = (w, id) => { const b = st(w).bonds || {}; return b[id] === undefined ? 30 : b[id]; };
  const setBond = (w, id, v) => { (st(w).bonds = st(w).bonds || {})[id] = U.clamp(Math.round(v), 0, 100); };
  const rep = (w, d) => { const s = st(w); s.rep = U.clamp((s.rep === undefined ? 50 : s.rep) + d, 0, 100); };
  const pat = q => (q.pers && q.pers.pat !== undefined ? q.pers.pat : 50) / 100;
  const resp = q => (q.pers && q.pers.resp !== undefined ? q.pers.resp : 50) / 100;
  const tie = (w, p, q) => (q ? TI().between(w, p, q) : null);
  const sameWork = (p, q) => !!p.job && !!q.job && p.job.place >= 0 && p.job.place === q.job.place;
  const sameBlock = (w, p, q) => !!LES.Floods && p.homeId >= 0 && q.homeId >= 0 && LES.Floods.blockOf(w, p.homeId) === LES.Floods.blockOf(w, q.homeId);
  const owner = (w, q) => q.manages >= 0 && w.biz[q.manages] && w.biz[q.manages].open;
  const festNow = (w, p) => !!Pl.festNext && !!Pl.festNext(w, p, 3);
  const COMPLAINT = new Set(['neighbours', 'customers', 'work', 'fired']);
  // Why the two of you would team up (the alliance's reason).
  const allyWhy = (w, p, q) => (sameWork(p, q) ? 'work' : owner(w, p) && owner(w, q) ? 'trade' : sameBlock(w, p, q) ? 'neighbours' : st(w).stand || (w.gov && w.gov.campaign && w.gov.campaign.some(c => c.id === q.id)) ? 'campaign' : 'friends');

  Object.assign(Pl.HANDLERS, {
    MAKE_PEACE: {
      hours: 2, cooldown: 14, adult: true, key: a => `peace:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        const q = w.people[a.pid];
        if (!q || !here(q)) return 'gone';
        const t = tie(w, p, q);
        return !t || t.k !== 'feud' ? 'no_feud' : null;
      },
      params(w, p, a) { return { other: name(w.people[a.pid]) }; },
      run(w, p, a) {
        const q = w.people[a.pid], t = tie(w, p, q), params = { other: name(q) };
        st(w).played = true;
        const chance = U.clamp(0.75 - 0.6 * t.heat / 100 + 0.04 * (p.att[C.CHA] - 5) + 0.3 * (pat(q) - 0.5) + (festNow(w, p) ? 0.15 : 0), 0.05, 0.9);
        if (Pl.rng(w).next() < chance) { TI().end(w, t, 'talk'); setBond(w, q.id, Math.max(bond(w, q.id), 35)); rep(w, 1); return { code: 'ok', params }; }
        t.heat = Math.min(100, t.heat + 5); p.stress = Math.min(100, p.stress + 3);
        return { code: 'refused', params };
      },
    },
    TAKE_SIDES: {
      hours: 1, cooldown: 30, adult: true, key: a => `sides:${a.pid}:${a.foe}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        const f = w.people[a.pid], foe = w.people[a.foe];
        if (!here(f) || !here(foe) || foe === p) return 'gone';
        if (!(Pl.isFriend && Pl.isFriend(w, f)) && !TI().isAlly(w, p, f)) return 'not_friend';
        if (!TI().isFeud(w, f, foe)) return 'no_quarrel';
        if (TI().isFeud(w, p, foe)) return 'already';
        if (TI().isAlly(w, p, foe)) return 'their_ally';
        return TI().feuds(w, p).length >= TI().MAX_FEUDS ? 'too_many' : null;
      },
      params(w, p, a) { return { other: name(w.people[a.pid]), foe: name(w.people[a.foe]) }; },
      run(w, p, a) {
        const f = w.people[a.pid], foe = w.people[a.foe], params = this.params(w, p, a);
        st(w).played = true;
        if (!TI().feud(w, p, foe, 'sides', 35, { noSides: true })) return { code: 'too_many', params };
        TI().ally(w, p, f, 'rival'); setBond(w, f.id, bond(w, f.id) + 8);
        return { code: 'ok', params };
      },
    },
    FORM_ALLIANCE: {
      hours: 2, cooldown: 30, adult: true, key: a => `ally:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        const q = w.people[a.pid];
        if (!q || !here(q) || q === p) return 'gone';
        if (!q.adult) return 'too_young';
        const t = tie(w, p, q);
        if (t) return t.k === 'ally' ? 'already' : t.heat >= 40 ? 'enemy' : null; // a cooled feud can turn into an alliance
        if (p.partnerId === q.id) return 'partner';
        return TI().allies(w, p).length >= TI().MAX_ALLIES || TI().allies(w, q).length >= TI().MAX_ALLIES ? 'too_many' : null;
      },
      params(w, p, a) { return { other: name(w.people[a.pid]) }; },
      run(w, p, a) {
        const q = w.people[a.pid], params = { other: name(q) }, f = tie(w, p, q);
        st(w).played = true;
        let chance = U.clamp(0.2 + bond(w, q.id) / 200 + 0.04 * (p.att[C.CHA] - 5) + 0.2 * resp(q) + (sameWork(p, q) || sameBlock(w, p, q) ? 0.1 : 0) + 0.03 * (P.prestige(p) - P.prestige(q)), 0.05, 0.9);
        if (f) chance *= 0.5; // a rival (the feud has cooled below 40): half as likely
        if (Pl.rng(w).next() >= chance) return { code: 'declined', params };
        if (f) TI().end(w, f, 'talk');
        TI().ally(w, p, q, allyWhy(w, p, q), { heat: f ? 30 : 45 }); setBond(w, q.id, bond(w, q.id) + 5);
        return { code: f ? 'ok_rival' : 'ok', params };
      },
    },
    COMPLAIN: {
      hours: 3, cooldown: 60, adult: true, key: a => `complain:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        if (!w.gov) return 'no_council';
        const q = w.people[a.pid];
        if (!q || !here(q)) return 'gone';
        const t = tie(w, p, q);
        if (!t || t.k !== 'feud') return 'no_feud';
        return COMPLAINT.has(t.why) ? null : 'not_council';
      },
      params(w, p, a) { return { other: name(w.people[a.pid]), fine: U.fmtMoney(w.px(250)) }; },
      run(w, p, a) {
        const q = w.people[a.pid], t = tie(w, p, q), params = this.params(w, p, a), comp = LES.Council ? LES.Council.comp(w, 'community') : 0.35, r = Pl.rng(w).next();
        st(w).played = true;
        if (r < 0.2 + 0.4 * comp) { TI().end(w, t, 'council'); p.stress = Math.max(0, p.stress - 4); return { code: 'mediated', params }; }
        if (r < 0.45 + 0.4 * comp) {
          const fine = Math.min(Math.max(0, q.cash), w.px(250));
          if (fine > 0) w.ledger.spend(q, 'cash', 'TAX', fine);
          P.log(w, q, `Was fined ${U.fmtMoney(fine)} after a complaint by ${P.name(p)}`, 'social', 0);
          t.heat = Math.min(100, t.heat + 10); p.stress = Math.max(0, p.stress - 3);
          return { code: 'upheld', params };
        }
        p.stress = Math.min(100, p.stress + 2);
        return { code: 'rejected', params };
      },
    },
  });

  // ---- The card on the Community page: your feuds and allies, your friends' feuds, people you could team up with ----
  Pl.tiesCard = function (w, p) {
    if (!on(w) || !p || !p.adult) return null;
    const T = TI(), row = t => { const q = w.people[T.other(t, p)]; return { id: q.id, name: name(q), why: t.why, k: t.k, heat: Math.round(t.heat), since: t.since, council: t.k === 'feud' && COMPLAINT.has(t.why) && !!w.gov }; };
    const mine = T.of(w, p), feuds = mine.filter(t => t.k === 'feud').map(row).sort((a, b) => b.heat - a.heat), allies = mine.filter(t => t.k === 'ally').map(row).sort((a, b) => b.heat - a.heat);
    const friends = (Pl.friendList ? Pl.friendList(w).map(x => x.q) : []).concat(allies.map(x => w.people[x.id]));
    const quarrels = [], seen = new Set();
    for (const f of friends) {
      if (!here(f) || seen.has(f.id)) continue; seen.add(f.id);
      for (const t of T.feuds(w, f)) { const foe = w.people[T.other(t, f)]; if (here(foe) && foe !== p && !T.between(w, p, foe)) quarrels.push({ id: f.id, name: name(f), foe: foe.id, foeName: name(foe), why: t.why }); }
    }
    // People to team up with: colleagues, neighbours, other owners, friends (the closest first), not tied to you yet.
    const cands = [], add = (q, how) => { if (q && here(q) && q.adult && q !== p && q.id !== p.partnerId && !T.between(w, p, q) && !cands.some(c => c.id === q.id)) cands.push({ id: q.id, name: name(q), how, b: bond(w, q.id) }); };
    for (const f of (Pl.friendList ? Pl.friendList(w) : [])) add(f.q, 'friends');
    for (const q of w.living) { if (sameWork(p, q)) add(q, 'work'); else if (owner(w, p) && owner(w, q) && w.biz[q.manages].type !== w.biz[p.manages].type) add(q, 'trade'); }
    for (const q of w.living) if (q.isHead && q.homeId !== p.homeId && sameBlock(w, p, q)) add(q, 'neighbours');
    cands.sort((a, b) => b.b - a.b || a.id - b.id);
    return { feuds, allies, quarrels: quarrels.slice(0, 4), suggest: T.allies(w, p).length < T.MAX_ALLIES ? cands.slice(0, 4) : [] };
  };

  // ---- The moment situations of ChatGPT's feud moments (FA-xxx) and the people they name ----
  const worst = (w, p, f) => { let best = null; for (const t of TI().feuds(w, p)) if ((!f || f(t)) && (!best || t.heat > best.heat)) best = t; return best; };
  const foeOf = (w, p, f) => { const t = worst(w, p, f); return t ? w.people[TI().other(t, p)] : null; };
  const allyOf = (w, p) => { const t = TI().allies(w, p).sort((a, b) => b.heat - a.heat)[0]; return t ? w.people[TI().other(t, p)] : null; };
  const needyAlly = (w, p) => TI().allies(w, p).map(t => w.people[TI().other(t, p)]).find(q => here(q) && q.cash < (q.mcost || 0)) || null;
  const friendInFeud = (w, p) => { const c = Pl.tiesCard(w, p); return c && c.quarrels[0] ? c.quarrels[0] : null; };
  const why = s => t => s.includes(t.why);
  const adult = (w, p) => on(w) && P.isAdult(w, p);
  Object.assign(Pl.CONDITIONS, {
    tieFeud: (w, p) => adult(w, p) && !!foeOf(w, p),
    tieNeighbour: (w, p) => adult(w, p) && !!foeOf(w, p, why(['neighbours'])),
    tieRival: (w, p) => adult(w, p) && !!foeOf(w, p, why(['customers'])),
    tieWork: (w, p) => adult(w, p) && !!foeOf(w, p, why(['work', 'fired'])),
    tieFamily: (w, p) => adult(w, p) && !!foeOf(w, p, why(['inheritance', 'breakup', 'family'])),
    tieElection: (w, p) => adult(w, p) && !!foeOf(w, p, why(['election'])),
    tieBitter: (w, p) => adult(w, p) && !!foeOf(w, p, t => t.heat >= 55),
    tiePeace: (w, p) => adult(w, p) && !!foeOf(w, p, t => t.heat < 60) && festNow(w, p),
    tieAlly: (w, p) => adult(w, p) && !!allyOf(w, p),
    tieAllyNeed: (w, p) => adult(w, p) && !!needyAlly(w, p),
    tieFriendFeud: (w, p) => adult(w, p) && !!friendInFeud(w, p),
    tieChild: (w, p) => { if (!on(w) || P.isAdult(w, p) || P.age(w, p) < 6) return false; return p.parents.some(id => here(w.people[id]) && !!foeOf(w, w.people[id])); },
  });
  const who = (k, q) => ({ [k]: name(q) });
  const pidOf = q => ({ pid: q ? q.id : -1 });
  const parentFoe = (w, p) => { for (const id of p.parents) { const par = w.people[id]; if (here(par)) { const f = foeOf(w, par); if (f) return [par, f]; } } return [null, null]; };
  Object.assign(Pl.PARAMS, {
    tieFeud: (w, p) => { const q = foeOf(w, p); return Object.assign(who('rival', q), pidOf(q)); },
    tieNeighbour: (w, p) => { const q = foeOf(w, p, why(['neighbours'])); return Object.assign(who('neighbour', q), pidOf(q)); },
    tieRival: (w, p) => { const q = foeOf(w, p, why(['customers'])); return Object.assign(who('rival', q), pidOf(q)); },
    tieWork: (w, p) => { const q = foeOf(w, p, why(['work', 'fired'])); return Object.assign(who('colleague', q), pidOf(q)); },
    tieFamily: (w, p) => { const q = foeOf(w, p, why(['inheritance', 'breakup', 'family'])); return Object.assign(who('relative', q), pidOf(q)); },
    tieElection: (w, p) => { const q = foeOf(w, p, why(['election'])); return Object.assign(who('rival', q), pidOf(q)); },
    tieBitter: (w, p) => { const q = foeOf(w, p, t => t.heat >= 55); return Object.assign(who('rival', q), pidOf(q)); },
    tiePeace: (w, p) => { const q = foeOf(w, p, t => t.heat < 60), n = Pl.festNext(w, p, 3); return Object.assign({ festival: n ? n.f.name : '' }, who('rival', q), pidOf(q)); },
    tieAlly: (w, p) => { const q = allyOf(w, p); return Object.assign(who('ally', q), pidOf(q)); },
    tieAllyNeed: (w, p) => { const q = needyAlly(w, p); return Object.assign(who('ally', q), pidOf(q)); },
    tieFriendFeud: (w, p) => { const x = friendInFeud(w, p); return x ? { friend: x.name, rival: x.foeName, pid: x.id, foe: x.foe } : { pid: -1 }; },
    tieChild: (w, p) => { const [par, f] = parentFoe(w, p); return Object.assign(who('parent', par), who('rival', f), pidOf(f)); },
  });
  Object.assign(Pl.TARGETS, {
    tiNone: () => ({}),
    tiPid: (w, p, item) => (item && item.params && item.params.pid >= 0 ? { pid: item.params.pid } : null),
    tiSides: (w, p, item) => (item && item.params && item.params.pid >= 0 && item.params.foe >= 0 ? { pid: item.params.pid, foe: item.params.foe } : null),
  });
})(globalThis.LES = globalThis.LES || {});
