// Play a Life: more life moments (Dec 2026, from the overnight playtest report, section 5; docs/OVERNIGHT_FIX_PLAN.md).
// The playtest found a cliff at ages 3-4 (9 to 11 possible moments, against 57 at 2 and 107 at 8) and a thin senior
// life (48 different moments in 13 years, the same cards 7-8 times). These are added in the data format of
// player-moments-data.js (Pl.NEW_MOMENTS: each choice's real effects, see player-moments.js), with their own
// situations below; loaded before player-moments.js, which turns them into moments. The player's own dice only.
// Extra fields this file uses (read by player-moments.js): chance, cooldown (days; moments otherwise happen once in a
// life), imp (2 = important), health (a few points, capped 1-100).
// Also: Pl.VARIANTS, how many extra wordings a often-repeated moment has (the festival, the check-up, the promotion
// and the market moments): each time it comes back it reads differently (ev.<id>.title.v1, .body.v1, ...).
(function (LES) {
  'use strict';
  const P = LES.P, Pl = LES.Player;
  const st = w => w.player;
  const near = q => !!q && q.alive && !q.away && !q.inst;

  // ---- Situations ----
  const deadFriend = (w, p) => { // someone you were close to, about your age, who died in the last three months
    const s = st(w), bonds = s.bonds || {}, friends = new Set((s.friends || []).map(x => x.id));
    let best = null;
    for (const id of new Set([...friends, ...Object.keys(bonds).map(Number)])) {
      const q = w.people[id];
      if (!q || q.alive || q === p || q.id === p.partnerId || !(q.deathDay > w.day - 90)) continue;
      if (!friends.has(q.id) && (bonds[q.id] || 0) < 45) continue;
      if (!best || q.deathDay > best.deathDay) best = q;
    }
    return best;
  };
  const adultChild = (w, p) => { const l = p.children.map(id => w.people[id]).filter(q => near(q) && P.isAdult(w, q)); return l.length ? l[(w.day / 30 | 0) % l.length] : null; };
  // Someone to talk to about care later: an adult child here, or the partner, or the closest friend (few founders have
  // their children in town).
  const carePerson = (w, p) => {
    const c = adultChild(w, p); if (c) return c;
    const q = p.partnerId !== null ? w.people[p.partnerId] : null; if (near(q)) return q;
    const s = st(w), f = (s.friends || []).map(x => w.people[x.id]).filter(near); return f.length ? f[0] : null;
  };
  // A grandchild at a milestone: starting school (6), finishing primary (12) or secondary school (17); a window of about
  // two months each (evening retest: 'a grandchild's day' fired 14 times in one life when any grandchild aged 5-23 would do).
  const MILESTONES = [6, 12, 17];
  const grandchild = (w, p) => { const l = p.children.flatMap(id => w.people[id].children).map(id => w.people[id]).filter(q => near(q) && MILESTONES.some(a => P.age(w, q) >= a && P.age(w, q) < a + 0.17)); return l.length ? l[(w.day / 30 | 0) % l.length] : null; };
  // Who tells the old story (CH-303): a grandparent in town, else an elderly neighbour (60+) from the same building or the
  // next homes along. Founders' children have no grandparents in town, so Grandma's story never came (evening retest 3.10).
  const storyteller = (w, p) => {
    const g = p.parents.flatMap(id => w.people[id].parents).map(id => w.people[id]).filter(q => q && q.alive && !q.away);
    if (g.length) return { q: g[(w.day / 30 | 0) % g.length], kin: true };
    if (p.homeId < 0) return null;
    let best = null, bd = 3;
    for (const q of w.living) {
      if (!near(q) || q.homeId < 0 || P.age(w, q) < 60 || p.parents.includes(q.id)) continue;
      const d = Math.abs(q.homeId - p.homeId);
      if (d < bd || (d === bd && best && q.id < best.id)) { best = q; bd = d; }
    }
    return best ? { q: best, kin: false } : null;
  };
  Object.assign(Pl.CONDITIONS, {
    storyteller: (w, p) => !!storyteller(w, p),
    seniorCheck: (w, p) => P.age(w, p) >= 62 && !p.inst, // (health in this engine stays high until illness, so the clinic visit comes with age)
    friendDied: (w, p) => !!deadFriend(w, p),
    careTalk: (w, p) => P.age(w, p) >= 68 && !!carePerson(w, p),
    grandchildNear: (w, p) => !!grandchild(w, p),
    bigHouseAlone: (w, p) => !!p.own && p.isHead && p.partnerId === null && p.tiers.housing > 0,
  });
  Object.assign(Pl.PARAMS, {
    storyteller: (w, p) => { const t = storyteller(w, p); return t ? { other: P.name(t.q), vr: t.kin ? 0 : 1 } : { other: '' }; }, // (vr 1: the neighbour's wording of the title)
    deadFriend: (w, p) => { const q = deadFriend(w, p); return { other: q ? P.name(q) : '' }; },
    carePerson: (w, p) => { const q = carePerson(w, p); return { other: q ? P.name(q) : '' }; },
    grandchild: (w, p) => { const q = grandchild(w, p); return { other: q ? P.name(q) : '' }; },
  });

  const M = (id, stage, minAge, maxAge, when, params, fx, o) => Object.assign({ id, stage, minAge, maxAge, mature: false, needs: null, when, params, fx, targets: fx.map(f => f.target || null) }, o || {});
  Pl.NEW_MOMENTS = (Pl.NEW_MOMENTS || []).concat([
    // ---- Ages 3-5: the years between babyhood and school ----
    M('CH-301', 'child', 3, 4.99, 'wellCared', 'carer', [ // the first day at kindergarten (tadika / nursery / pre-K)
      { bond: [['carer', 4]], stress: -2, mem: 'tadika_cling' },
      { grow: 'CHA', happy: 2, trait: ['brave'] },
      { happy: 1, stress: 1, trait: ['sociable'] }], { imp: 2, chance: 0.5 }),
    M('CH-302', 'child', 3, 5.99, 'wellCared', 'carer', [ // the night market lights
      { req: 'ASK_CARE', target: 'care', happy: 2 },
      { happy: 1, trait: ['kind'] },
      { stress: -2, trait: ['careful'] }], { chance: 0.25, cooldown: 300 }),
    M('CH-303', 'child', 3, 5.99, 'storyteller', 'storyteller', [ // Grandma's story, again
      { grow: 'INT', stress: 1, mem: 'grandma_story' },
      { grow: 'CHA', happy: 2 },
      { energy: 4, bond: [['other', 3]] }], { chance: 0.3, cooldown: 240 }),
    M('CH-304', 'child', 3, 5.99, 'rainy', 'carer', [ // rain boots and a puddle
      { happy: 3, energy: -2, trait: ['brave'] },
      { grow: 'PER', happy: 1 },
      { stress: -1, trait: ['careful'] }], { chance: 0.3, cooldown: 300 }),
    M('CH-305', 'child', 3, 5.99, 'festival', 'festival', [ // the first festival money (duit raya, angpow, a birthday card)
      { trait: ['careful'], mem: 'first_savings' },
      { happy: 3, mem: 'spent_first_money' },
      { happy: 1, rep: 1, trait: ['kind'] }], { chance: 0.4, cooldown: 330 }),
    // ---- Seniors: light as well as decline ----
    M('SE-301', 'senior', 62, 120, 'seniorCheck', null, [ // the clinic queue and a new diagnosis
      { cost: 0.05, health: 6, energy: -1 },
      { happy: 2, stress: -1, mem: 'traditional_remedy' },
      { happy: 1, health: -3, mem: 'ignored_doctor' }], { imp: 2, chance: 0.2, cooldown: 1825 }), // (about once in five years, then less: evening retest saw it 12 times in a life)
    M('SE-302', 'senior', 60, 120, 'friendDied', 'deadFriend', [ // an old friend has died
      { energy: -3, happy: -3, rep: 1, mem: 'lost_friend' },
      { happy: -2, stress: 1, mem: 'sent_condolences' },
      { happy: -4, stress: 2, mem: 'missed_funeral' }], { chance: 0.8, cooldown: 365 }),
    M('SE-303', 'senior', 68, 120, 'careTalk', 'carePerson', [ // who will look after me?
      { bond: [['other', 4]], stress: -3, mem: 'care_plan' },
      { cost: 0.4, happy: 2 },
      { stress: 2, trait: ['brave'] }], { imp: 2, chance: 0.3 }),
    M('SE-304', 'senior', 60, 120, 'grandchildNear', 'grandchild', [ // a grandchild's big day
      { cost: 0.1, bond: [['other', 6]], happy: 4 },
      { bond: [['other', 2]], happy: 2 },
      { happy: -2, mem: 'missed_grandchild_day' }], { chance: 0.25, cooldown: 540 }),
    M('SE-305', 'senior', 60, 120, 'bigHouseAlone', null, [ // the house is too big now
      { req: 'MOVE_HOME', target: 'homeDown', happy: -1 },
      { stress: -1, happy: 1, mem: 'stayed_in_family_home' },
      { cost: 0.2, happy: 2 }], { chance: 0.25, cooldown: 720 }),
  ]);

  // Callbacks for these moments' memories (Dec 2026: the last "do soon" ideas, docs/LAST_THREE_PLAN.md): years later the
  // memory comes back in the situation of another moment (player-moments.js adds them in a second pass, after the new moments).
  Pl.CALLBACKS = (Pl.CALLBACKS || []).concat([{"id": "TE-301", "from": "TE-042", "mem": "grandma_story", "minAge": 14, "maxAge": 17.99, "fx": [{"happy": 2, "trait": ["kind"]}, {"grow": "CHA", "happy": 1}, {"stress": -1, "trait": ["careful"]}]}, {"id": "AD-301", "from": "AD-002", "mem": "first_savings", "minAge": 18, "maxAge": 30.99, "fx": [{"trait": ["careful"], "happy": 1}, {"happy": 3, "stress": -1}, {"rep": 1, "happy": 1, "trait": ["kind"]}]}, {"id": "AD-302", "from": "AD-041", "mem": "tadika_cling", "minAge": 25, "maxAge": 45.99, "fx": [{"happy": 2, "stress": -1}, {"stress": 1, "trait": ["careful"]}, {"happy": 1, "trait": ["brave"]}]}, {"id": "SE-401", "from": "SE-304", "mem": "lost_friend", "minAge": 61, "maxAge": 120, "fx": [{"bond": [["other", 3]], "happy": 1}, {"happy": -1, "stress": -1}, {"happy": 2, "energy": -2}]}, {"id": "SE-402", "from": "SE-303", "mem": "care_plan", "minAge": 75, "maxAge": 120, "fx": [{"bond": [["other", 3]], "stress": -2}, {"happy": 1, "stress": -1}, {"happy": -1, "trait": ["brave"]}]}, {"id": "SE-403", "from": "SE-301", "mem": "ignored_doctor", "minAge": 64, "maxAge": 120, "fx": [{"cost": 0.05, "health": 4, "mem": "listened_this_time"}, {"happy": 1, "stress": 1}, {"health": -2, "happy": 1}]}]);
  // Often-repeated moments read differently each time they come back (the playtest saw them 10-14 times a life).
  Pl.VARIANTS = { 'AD-077': 3, 'AD-051': 3, 'AD-003': 2, 'AD-026': 3 };
})(globalThis.LES = globalThis.LES || {});
