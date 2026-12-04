// Play a Life: time inside prison or rehab (playtest round 2, Dec 2026, approved by the owner as recommended).
// Before, the played person had nothing to do for the whole sentence (every plan "held", no life moments). Now:
// - Moments while inside (IN-xxx in prison, RH-xxx in rehab; about one every month or two): keep your head down,
//   work in the workshop (a small wage), take a trade course, family visits, a fight, a gang,
//   craving and temptation in rehab, preparing for release.
// - Good-behaviour credit (0-100, starts at 50 and rises 2 a month by itself): released at two thirds of the
//   sentence while the credit is 50 or more (Malaysian-style remission), rehab the same.
// - One appeal per sentence (a lawyer's fee and a 25% chance to cut the rest of the sentence by half, or free legal aid
//   with a 10% chance) and a parole
//   hearing near the half-way point.
// - Skip to release (Player.insideSkip): the character decides every moment inside at once.
// - On release: a big "free again" moment with the summary (months, visits, a trade certificate, how early).
// The town is unchanged unless the player takes part: early release, wages and the certificate need at least one
// moment inside answered (by the player or the character at fast speed) or the skip. Player's own dice only.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, Pl = LES.Player;
  const st = w => w.player;
  const KINDS = new Set(['prison', 'rehab']);
  Pl.INSIDE = { start: 50, monthly: 2, need: 50, share: 2 / 3, appealFee: 1.5, appealWin: 0.25, wage: 0.15 };

  // The sentence being served now (state follows the person; a new sentence starts afresh).
  const ins = (w, p) => { const s = st(w), x = s && s.inside; return x && p && x.pid === p.id && p.inst && p.inst.kind === x.kind ? x : null; };
  Pl.insideOf = ins;
  const served = (w, x) => w.day - x.start, total = x => Math.max(1, x.until0 - x.start);
  const here = q => !!q && q.alive && !q.away && !q.inst;
  function visitor(w, p) {
    const ids = [p.partnerId].concat(p.parents, p.children, p.siblings || []).filter(id => id !== null && id !== undefined);
    return ids.map(id => w.people[id]).find(here) || null;
  }
  const kindIs = k => (w, p) => { const x = ins(w, p); return !!x && x.kind === k; };
  Object.assign(Pl.CONDITIONS, {
    inPrison: kindIs('prison'),
    inRehab: kindIs('rehab'),
    inFirst: (w, p) => { const x = ins(w, p); return !!x && x.kind === 'prison' && served(w, x) < 60; },
    reFirst: (w, p) => { const x = ins(w, p); return !!x && x.kind === 'rehab' && served(w, x) < 60; },
    inCourse: (w, p) => { const x = ins(w, p); return !!x && x.course < 2; },
    inVisitor: (w, p) => !!ins(w, p) && !!visitor(w, p),
    inAppeal: (w, p) => { const x = ins(w, p); return !!x && x.kind === 'prison' && !x.appealed && p.inst.until - w.day >= 180 && served(w, x) < total(x) / 2; },
    inHearing: (w, p) => { const x = ins(w, p); return !!x && x.kind === 'prison' && !x.hearing && total(x) >= 180 && served(w, x) >= total(x) * 0.45; },
    inSoon: (w, p) => { const x = ins(w, p); return !!x && Math.min(p.inst.until, x.start + Math.ceil(total(x) * Pl.INSIDE.share)) - w.day <= 75; },
  });
  Pl.PARAMS.insideVisitor = (w, p) => { const q = visitor(w, p); return q ? { other: P.name(q), pid: q.id } : { other: '', pid: -1 }; };

  // The moments: [id, condition, chance, cooldown (days), important, params, effects of choices a, b, c].
  const MOMENTS = [
    ['IN-001', 'inFirst', 1, 400, true, null, [{ credit: 8, stress: 3, trait: ['careful'] }, { credit: -6, stress: -2, trait: ['brave'] }, { stress: -5, happy: 1, trait: ['kind'] }]],
    ['IN-002', 'inPrison', 0.35, 120, false, null, [{ wage: 1, time: 4, credit: 3 }, { wage: 1, credit: 2, trait: ['sociable'] }, { energy: 5, happy: 1 }]],
    ['IN-003', 'inCourse', 0.3, 150, false, null, [{ course: 1, credit: 3, time: 6, trait: ['studious'] }, { happy: 2, stress: -2, trait: ['studious'] }, { energy: 3 }]],
    ['IN-004', 'inVisitor', 0.4, 90, false, 'insideVisitor', [{ bond: [['other', 6]], happy: 4, visit: 1 }, { bond: [['other', -4]], stress: 3 }, { bond: [['other', 3]], happy: 1 }]],
    ['IN-005', 'inPrison', 0.2, 180, false, null, [{ credit: 4, stress: 2, trait: ['careful'] }, { credit: -15, stress: -3, energy: -10, trait: ['brave'] }, { credit: 6, stress: 4 }]],
    ['IN-006', 'inPrison', 0.15, 365, false, null, [{ credit: 2, stress: 5, trait: ['brave'] }, { credit: -12, stress: -4 }, { credit: 1, stress: 2 }]],
    ['IN-007', 'inAppeal', 0.6, 99999, true, null, [{ appeal: 1, stress: 3 }, { credit: 5, stress: -2 }, { appeal: 2, stress: 2 }]],
    ['IN-008', 'inHearing', 1, 99999, true, null, [{ credit: 10, hearing: 1, happy: 1 }, { hearing: 1 }, { credit: -10, hearing: 1, stress: -2 }]],
    ['IN-009', 'inSoon', 0.5, 400, false, null, [{ happy: 2, stress: -2, trait: ['ambitious'] }, { happy: 2, stress: -1 }, { stress: 4 }]],
    ['RH-001', 'reFirst', 1, 400, true, null, [{ credit: 8, stress: -4, trait: ['kind'] }, { credit: 4, stress: 5, trait: ['brave'] }, { credit: -15, stress: -5 }]],
    ['RH-002', 'inRehab', 0.4, 90, false, null, [{ credit: 4, stress: -5, trait: ['sociable'] }, { credit: 2, stress: -2 }, { credit: -4, energy: 3 }]],
    ['RH-003', 'inRehab', 0.2, 150, false, null, [{ credit: 6, stress: 3, trait: ['brave'] }, { credit: -20, stress: -6, happy: 2 }, { credit: 8, stress: 2 }]],
    ['RH-004', 'inRehab', 0.3, 120, false, null, [{ course: 1, credit: 3, trait: ['studious'] }, { happy: 2, stress: -3 }, { energy: 4 }]],
  ];
  Pl.MOMENT_FX = Pl.MOMENT_FX || {};
  for (const [id, when, chance, cooldown, imp, params, fx] of MOMENTS) {
    if (Pl.eventById(id)) continue;
    Pl.EVENTS.push({ id, stages: ['adult', 'senior'], minAge: 18, maxAge: 120, when, chance, cooldown, expires: imp ? 20 : 15, imp: imp ? 2 : 1, params, inside: true,
      choices: fx.map((f, i) => ({ id: 'abc'[i], story: true })) });
    if (imp) Pl.IMPORTANT.add(id);
    Pl.MOMENT_FX[id] = fx;
  }

  // The effects only moments inside have (on top of the usual mood, traits and bonds).
  const baseApply = Pl.applyEffects;
  Pl.applyEffects = function (w, p, e, params) {
    const out = baseApply(w, p, e, params), x = e && ins(w, p);
    if (!x) return out;
    x.engaged = true;
    if (e.credit) { const was = x.credit; x.credit = U.clamp(x.credit + e.credit, 0, 100); if (x.credit !== was) out.push(['credit', x.credit - was]); }
    if (e.visit) x.visits++;
    if (e.hearing) x.hearing = true;
    if (e.course && x.course < 2) { x.course++; out.push(['course', x.course]); }
    if (e.wage) {
      const amt = Math.round(Pl.INSIDE.wage * Pl.typicalPay(w)); // (paid by the prison industries' buyers, like any employer)
      if (amt > 0 && w.ledger.pay('EMPLOYER', p, 'cash', amt)) { x.wage += amt; out.push(['wage', U.fmtMoney(amt)]); }
    }
    if (e.appeal && !x.appealed) {
      x.appealed = true;
      const aid = e.appeal === 2, fee = aid ? 0 : Math.round(Pl.INSIDE.appealFee * Pl.typicalPay(w)); // (2: legal aid, free but a smaller chance)
      if (!aid && (p.cash < fee || !w.ledger.spend(p, 'cash', 'MERCHANT', fee))) out.push(['appeal', 'poor', U.fmtMoney(fee)]);
      else if (Pl.rng(w).next() < Pl.INSIDE.appealWin * (aid ? 0.4 : 1)) {
        const cut = Math.floor((p.inst.until - w.day) / 2);
        p.inst.until -= cut; x.appealCut = cut;
        out.push(['appeal', 'won', Math.max(1, Math.round(cut / 30.4))]);
      } else out.push(['appeal', aid ? 'lostAid' : 'lost', U.fmtMoney(fee)]);
    }
    return out;
  };
  const baseText = Pl.fxText;
  const MINE = new Set(['credit', 'course', 'wage', 'appeal']);
  const sign = v => (v > 0 ? `+${v}` : `${v}`);
  Pl.fxText = function (list) {
    const mine = list.filter(i => MINE.has(i[0])), r = baseText(list.filter(i => !MINE.has(i[0])));
    if (!mine.length) return r;
    const items = Object.values(r.params || {}).concat(mine.map(([c, v, x]) => (c === 'credit' ? { key: 'fx.credit', params: { n: sign(v) } }
      : c === 'course' ? { key: v >= 2 ? 'fx.courseDone' : 'fx.course' } : c === 'wage' ? { key: 'fx.wage', params: { amt: v } }
        : { key: `fx.appeal.${v}`, params: { amt: x, months: x } }))).slice(0, 8);
    const params = {}; items.forEach((it, i) => { params['abcdefgh'[i]] = it; });
    return { key: `fx.list${items.length}`, params };
  };

  // Skip to release: the character answers every moment inside at once (the UI also speeds the clock up).
  Pl.insideSkip = function (w, on) { const p = Pl.person(w), x = ins(w, p); if (!x) return false; x.skip = on !== false;
    if (x.skip) { x.engaged = true; for (const it of (st(w).inbox || []).slice()) if ((Pl.eventById(it.ev) || {}).inside) Pl.autoDecide(w, it.uid); }
    return true;
  };

  Pl.MOMENTS.released = { big: true };
  Pl.DAILY.push(function (w, p) {
    const s = st(w);
    if (!s) return;
    const x = s.inside;
    if (x && (!p || x.pid !== p.id || !p.alive)) { delete s.inside; return; } // a successor, or died inside
    if (!p || !p.alive) return;
    if (x && !(p.inst && p.inst.kind === x.kind)) { release(w, p, x); return; }
    if (!p.inst || !KINDS.has(p.inst.kind)) return;
    if (!x) { s.inbox = (s.inbox || []).filter(it => (Pl.eventById(it.ev) || {}).inside); s.inside = { pid: p.id, kind: p.inst.kind, start: w.day, until0: p.inst.until, credit: Pl.INSIDE.start, visits: 0, course: 0, wage: 0, appealed: false, hearing: false, engaged: false, skip: false }; return; }
    if (x.skip) for (const it of (s.inbox || []).slice()) if ((Pl.eventById(it.ev) || {}).inside) Pl.autoDecide(w, it.uid);
    // Early release: two thirds served with good behaviour (only once the player has taken part).
    if (x.engaged && !x.early && x.credit >= Pl.INSIDE.need && served(w, x) >= Math.ceil(total(x) * Pl.INSIDE.share) && p.inst.until > w.day + 1) {
      x.early = p.inst.until - w.day; p.inst.until = w.day + 1;
    }
  });
  Pl.MONTHLY.push(function (w, p) { const x = ins(w, p); if (x) x.credit = U.clamp(x.credit + Pl.INSIDE.monthly, 0, 100); });

  function release(w, p, x) {
    const s = st(w), months = Math.max(1, Math.round(served(w, x) / 30.4));
    let cert = false;
    if (x.engaged && x.course >= 2 && LES.C.QUALS.VOC && !p.quals.includes('VOC')) { p.quals.push('VOC'); cert = true; }
    const sum = { months, seen: { key: x.visits ? 'in.sum.visits' : 'in.sum.none', params: { count: x.visits } }, cert: { key: cert ? 'in.sum.cert' : 'in.sum.none' },
      early: { key: x.early ? 'in.sum.early' : 'in.sum.onTime', params: { months: Math.max(1, Math.round((x.early || 0) / 30.4)) } },
      wage: { key: x.wage ? 'in.sum.wage' : 'in.sum.none', params: { amt: U.fmtMoney(x.wage) } } };
    delete s.inside;
    s.insideLast = Object.assign({ kind: x.kind, day: w.day }, sum);
    Pl.moment(w, 'released', Object.assign({ place: { key: `in.place.${x.kind}` } }, sum));
  }
})(globalThis.LES = globalThis.LES || {});
