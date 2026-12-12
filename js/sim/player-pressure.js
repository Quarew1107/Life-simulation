// Play a Life: choices that matter (Dec 2026, approved by the owner as recommended).
// Playtests found that careful, reckless and hands-off lives ended alike: the town's happiness rule (goals.js
// G.daily) barely notices money trouble, and stress fades in days. Now, for the played person only and only once
// the player has taken part (w.player.played), so the rest of the town and the stored fingerprints are unchanged:
// 1. Worries and comforts (monthly): short of money, unpaid debts, bankruptcy, months without work, prison,
//    loneliness weigh on happiness (they shift the target G.daily moves towards, p.lifeMod) and add a little stress
//    every day (p.lifeStress); a savings cushion and your own home help. The hub shows them as labels.
// 2. Bold choices are real gambles: a moment's brave or ambitious choice usually pays off a little more (65%) but
//    can backfire (35%: unhappy, stressed, some money lost). About even on average, much wider apart.
// 3. Lasting marks: bankruptcy, a failed business, a break-up, losing a partner, prison, a promotion, a new
//    qualification or a windfall leave a mark on happiness that fades over two to four years.
// 4. How it went: when the life ends, a line with the average happiness, the wealth rank in town, the bold choices
//    that paid off or backfired, and the best and hardest marks.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, Pl = LES.Player;
  const st = w => w.player;

  // ---- 1. Worries and comforts ----
  // [happiness target shift, stress a day]
  // Money weighs hardest (the owner asked for this, Dec 5 2026): short of money, broke on top of that, and where you
  // stand against the rest of town (the poorest fifth of adults, or the best-off fifth).
  Pl.WORRY = { money: [-14, 0.2], broke: [-8, 0.2], debt: [-8, 0.12], bankrupt: [-10, 0.12], poorer: [-5, 0.04], jobless: [-6, 0.08], prison: [-6, 0.05], lonely: [-6, 0.03], cushion: [4, 0], home: [3, 0], wellOff: [4, 0] };
  Pl.worries = function (w, p) {
    const s = st(w), out = [];
    if (!s || !p || !p.alive || p.away) return out;
    const adult = P.isAdult(w, p), age = P.age(w, p);
    if (p.inst) out.push('prison');
    if (adult && !p.inst && p.cash + P.invValue(w, p) < p.mcost) out.push('money'); // (savings in investments count)
    if (adult && !p.inst && (p.nw < 0 || p.cash + P.invValue(w, p) < 0.25 * p.mcost)) out.push('broke');
    if (adult && ((p.arrears || 0) > 0 || (p.medArrears || 0) > 0)) out.push('debt');
    if (p.bankruptUntil > w.day) out.push('bankrupt');
    if (adult && age < 60 && (s.pzJobless || 0) >= 6) out.push('jobless');
    if (adult && age >= 25 && p.partnerId === null && !(s.friends || []).length) out.push('lonely');
    if (adult && p.cash + P.invValue(w, p) >= 6 * p.mcost) out.push('cushion');
    if (adult && p.own) out.push('home');
    if (adult && s.pzRank !== undefined) { if (s.pzRank < 20) out.push('poorer'); else if (s.pzRank >= 80) out.push('wellOff'); }
    return out;
  };

  // ---- 3. Lasting marks: [happiness, years to fade] ----
  Pl.MARK = { bankrupt: [-15, 4], bizFail: [-8, 3], breakup: [-8, 2], loss: [-10, 3], prison: [-8, 3], promoted: [5, 2], qual: [5, 3], windfall: [8, 2], lostSavings: [-14, 3] };
  const markNow = (w, m) => { const [v, yrs] = Pl.MARK[m.kind], left = 1 - (w.day - m.day) / (yrs * 365); return left > 0 ? v * left : 0; };
  function addMark(w, p, kind) {
    const s = st(w), m = { kind, day: w.day };
    (s.marks = s.marks || []).push(m);
    (s.marksAll = s.marksAll || []).push(kind);
    Pl.journal(w, { kind: 'life', key: `mark.${kind}`, params: {}, imp: Pl.MARK[kind][0] < 0 ? 2 : 1 });
  }
  // What changed since last month (the engine's own events, seen from outside).
  function spotMarks(w, p) {
    const s = st(w), was = s.pz, now = { bank: p.bankruptUntil > w.day, biz: p.manages, partner: p.partnerId, prison: !!p.inst && p.inst.kind === 'prison', pay: p.job ? p.job.salary : 0, quals: p.quals.length, cash: p.cash, mcost: p.mcost };
    s.pz = now;
    if (!was) return;
    if (now.bank && !was.bank) addMark(w, p, 'bankrupt');
    if (was.biz >= 0 && now.biz < 0 && w.biz[was.biz] && !w.biz[was.biz].open && !now.bank) addMark(w, p, 'bizFail');
    if (was.partner !== null && now.partner === null) { const q = w.people[was.partner]; addMark(w, p, q && !q.alive ? 'loss' : 'breakup'); }
    if (now.prison && !was.prison) addMark(w, p, 'prison');
    if (was.pay > 0 && now.pay >= was.pay * 1.2) addMark(w, p, 'promoted');
    if (now.quals > was.quals && P.isAdult(w, p)) addMark(w, p, 'qual');
    if (P.isAdult(w, p) && now.cash - was.cash > 24 * Math.max(1, was.mcost)) addMark(w, p, 'windfall');
    // Lost most of what you had within a year (a crash, a failed gamble, a business sunk): at most once in two years.
    const nws = s.pzNw = (s.pzNw || []).concat([p.nw]).slice(-12), top = Math.max(...nws);
    if (P.isAdult(w, p) && p.nw < 0.5 * top && top - p.nw > 12 * Math.max(1, p.mcost) && !(s.marks || []).some(m => m.kind === 'lostSavings' && w.day - m.day < 730)) addMark(w, p, 'lostSavings');
  }

  Pl.MONTHLY.push(function (w, p) {
    const s = st(w);
    if (!s || !p || !p.alive || p.away) return;
    s.hapSum = (s.hapSum || 0) + p.happy; s.hapN = (s.hapN || 0) + 1;
    const jobless = P.isAdult(w, p) && !p.job && p.manages < 0 && !p.retired && !p.enrol && !p.inst;
    s.pzJobless = jobless ? (s.pzJobless || 0) + 1 : 0;
    spotMarks(w, p);
    if (P.isAdult(w, p)) { // wealth rank among the town's adults (percent poorer than you)
      const adults = w.living.filter(q => q !== p && q.alive && !q.away && P.isAdult(w, q));
      s.pzRank = adults.length ? Math.round(100 * adults.filter(q => q.nw < p.nw).length / adults.length) : 50;
    } else delete s.pzRank;
    s.marks = (s.marks || []).filter(m => markNow(w, m) !== 0);
    if (!s.played) { delete p.lifeMod; delete p.lifeStress; return; } // (nothing until the player takes part)
    let mod = 0, stress = 0;
    for (const k of Pl.worries(w, p)) { mod += Pl.WORRY[k][0]; stress += Pl.WORRY[k][1]; }
    for (const m of s.marks) mod += markNow(w, m);
    p.lifeMod = Math.round(U.clamp(mod, -35, 14) * 10) / 10; p.lifeStress = Math.round(stress * 100) / 100;
    if (!p.lifeMod) delete p.lifeMod;
    if (!p.lifeStress) delete p.lifeStress;
    s.lifeModId = p.id;
  });
  Pl.DAILY.push(function (w, p) { // a successor: the last life's pressure goes with them
    const s = st(w);
    if (s && s.lifeModId !== undefined && (!p || s.lifeModId !== p.id)) { const q = w.people[s.lifeModId]; if (q) { delete q.lifeMod; delete q.lifeStress; } delete s.lifeModId; }
  });

  // ---- 2. Bold choices ----
  Pl.BOLD = { win: 0.65, winHappy: 3, winStress: -1.5, winPay: 0.1, loseHappy: -6, loseStress: 3, losePay: 0.2 };
  const baseApply = Pl.applyEffects;
  Pl.applyEffects = function (w, p, e, params) {
    const out = baseApply(w, p, e, params);
    const bold = e && (e.trait || []).some(t => t === 'brave' || t === 'ambitious') && !e.move && !e.trial && !e.appeal && !e.credit;
    if (!bold || !p || !p.alive) return out;
    const s = st(w), B = Pl.BOLD, win = Pl.rng(w).next() < B.win, adult = P.isAdult(w, p);
    p.happy = U.clamp(p.happy + (win ? B.winHappy : B.loseHappy), 0, 100);
    p.stress = U.clamp(p.stress + (win ? B.winStress : B.loseStress), 0, 100);
    if (adult) {
      const amt = Math.round((win ? B.winPay : B.losePay) * Pl.typicalPay(w));
      if (amt > 0) { if (win) w.ledger.pay('EMPLOYER', p, 'cash', amt); else if (p.cash - amt > p.mcost) w.ledger.spend(p, 'cash', 'MERCHANT', amt); }
    }
    if (win) s.boldWon = (s.boldWon || 0) + 1; else s.boldLost = (s.boldLost || 0) + 1;
    out.push(['bold', win ? 'win' : 'lose']);
    return out;
  };
  const baseText = Pl.fxText;
  Pl.fxText = function (list) {
    const mine = list.filter(i => i[0] === 'bold'), r = baseText(list.filter(i => i[0] !== 'bold'));
    if (!mine.length) return r;
    const items = [{ key: `fx.bold.${mine[0][1]}` }].concat(Object.values(r.params || {})).slice(0, 8);
    const params = {}; items.forEach((it, i) => { params['abcdefgh'[i]] = it; });
    return { key: `fx.list${items.length}`, params };
  };

  // ---- 4. How it went ----
  const baseEnd = Pl.endLife;
  Pl.endLife = function (w, p) {
    baseEnd(w, p);
    const s = st(w), e = s.ended, all = s.marksAll || [];
    const adults = w.living.filter(q => q !== p && q.alive && !q.away && P.isAdult(w, q));
    const pct = adults.length ? Math.round(100 * adults.filter(q => q.nw < e.nw).length / adults.length) : 50;
    const by = sign => all.filter(k => Math.sign(Pl.MARK[k][0]) === sign).sort((a, b) => Math.abs(Pl.MARK[b][0]) - Math.abs(Pl.MARK[a][0]))[0] || null;
    e.how = { hap: s.hapN ? Math.round(s.hapSum / s.hapN) : Math.round(p.happy), pct, won: s.boldWon || 0, lost: s.boldLost || 0, best: by(1), worst: by(-1) };
    delete p.lifeMod; delete p.lifeStress; delete s.lifeModId;
  };
  // A new life starts with no marks; coming back carries on the old ones.
  const baseSucceed = Pl.succeed;
  Pl.succeed = function (w, pid, how) {
    const err = baseSucceed(w, pid, how), s = st(w);
    if (!err && how !== 'back') for (const k of ['marks', 'marksAll', 'boldWon', 'boldLost', 'hapSum', 'hapN', 'pz', 'pzJobless', 'pzNw', 'pzRank']) delete s[k];
    return err;
  };
  // The hub: worries, comforts and fresh marks (newest first).
  Pl.pressureView = function (w, p) {
    const s = st(w);
    if (!s || !s.played || !p) return null;
    return { worries: Pl.worries(w, p).filter(k => Pl.WORRY[k][0] < 0), comforts: Pl.worries(w, p).filter(k => Pl.WORRY[k][0] > 0), marks: (s.marks || []).filter(m => Math.abs(markNow(w, m)) >= 1).map(m => m.kind).reverse().slice(0, 3) };
  };
})(globalThis.LES = globalThis.LES || {});
