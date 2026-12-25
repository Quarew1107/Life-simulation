// Simulation report: a self-contained HTML page (opens in a new tab, can be saved)
// with results, a rule-based "why it turned out this way" analysis, Hall of Fame,
// biographies and charts. Every sentence is computed from this run's own data.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P;
  const R = LES.Report = {};
  const esc = U.esc;
  // PL-17: all wording through keys (rp.*); the English must stay byte-for-byte the same (report fingerprints).
  const T = (k, p) => LES.I18n.t(k, p), G = s => LES.I18n.g(s);
  const real = (w, sen, day) => sen / priceAt(w, day);
  function priceAt(w, day) {
    const h = w.history;
    let lo = 0, hi = h.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (h[mid].day <= day) lo = mid; else hi = mid - 1; }
    return (h[lo] && h[lo].price) || 1;
  }

  // Spearman rank correlation with ties: tied values share the average of their ranks, then the Pearson
  // correlation of the ranks. Pairs with a missing value are dropped; null when fewer than `minN` pairs remain
  // or either side is constant (no correlation can be measured). Row order never changes the result.
  R.rankWithTies = function (a) {
    const idx = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0] || x[1] - y[1]), r = new Array(a.length);
    for (let i = 0; i < idx.length;) {
      let j = i;
      while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++;
      const avg = (i + j) / 2 + 1; // 1-based positions i+1..j+1
      for (let k = i; k <= j; k++) r[idx[k][1]] = avg;
      i = j + 1;
    }
    return r;
  };
  R.spearman = function (xs, ys, minN = 8) {
    const x = [], y = [];
    for (let i = 0; i < xs.length; i++) if (Number.isFinite(xs[i]) && Number.isFinite(ys[i])) { x.push(xs[i]); y.push(ys[i]); }
    const n = x.length;
    if (n < minN) return null;
    const rx = R.rankWithTies(x), ry = R.rankWithTies(y), m = (n + 1) / 2;
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < n; i++) { const a = rx[i] - m, b = ry[i] - m; sxy += a * b; sxx += a * a; syy += b * b; }
    return sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : null;
  };
  const spearman = R.spearman;
  const rTxt = r => (r === null ? T('rp.na') : r.toFixed(2));
  const median = a => (a.length ? U.median(a) : 0);
  const pct = x => `${Math.round(x * 100)}%`;
  const corrWord = r => (r === null ? T('rp.cw.none') : T(`rp.cw.${Math.abs(r) < 0.1 ? 'almost' : Math.abs(r) < 0.25 ? 'weak' : Math.abs(r) < 0.45 ? 'moderate' : 'strong'}.${r >= 0 ? 'pos' : 'neg'}`));

  // Collect per-person outcome rows (adults who reached 30).
  R.collect = function (w) {
    const rows = [];
    for (const p of w.people) {
      if (!p.adult && p.alive) continue;
      const age = P.age(w, p);
      if (age < 30) continue;
      const peakReal = Math.max(0, ...p.nwHist.map(([d, v]) => real(w, v, d)), real(w, p.peakNw, p.deathDay || w.day));
      const e = p.earned;
      const earnedTotal = Math.max(1, e.wages + e.gigs + e.business + e.invest + e.interest + e.inherit + e.gifts + e.luck + e.welfare);
      rows.push({
        p, age, peakReal, logW: Math.log10(Math.max(1000, peakReal)),
        inheritShare: (e.inherit + e.gifts) / earnedTotal, // recorded cash inheritance and gifts / tracked lifetime receipts (inherited business stakes are not counted)
        strategy: p.stratHist.length ? p.stratHist[0].strategy : p.strategy,
        finalStrategy: p.strategy,
        qual: R.qualOf(p),
        founded: w.biz.filter(b => b.founderId === p.id).length,
        failures: p.bizFailures,
        luckEvents: p.log.filter(x => x.cat === 'luck').length,
        bad: p.log.filter(x => x.cat === 'luck' && /ill|injured|scam|accident/i.test(x.text)).length,
      });
    }
    return rows;
  };

  R.qualOf = p => (p.quals.includes('MED') ? 'Medicine' : p.quals.includes('MASTER') ? "Master's" : p.quals.some(P.isBachelor) ? 'Bachelor' : p.quals.includes('VOC') ? 'Vocational' : 'None');

  // "What shaped their wealth" for one person (C10): recorded facts only (start, traits, money received, study,
  // businesses, luck), read from the person's own records; no random numbers, no change to the world.
  R.wealthStory = function (w, p) {
    const e = p.earned, out = [];
    if (p.parents.length) {
      const pk = Math.max(0, ...p.parents.map(id => { const q = w.people[id]; return q ? Math.max(0, ...q.nwHist.map(([d, v]) => real(w, v, d))) : 0; }));
      out.push(T('rp.ws.born', { amt: U.fmtMoney(pk) }));
    } else out.push(T(p.migrant ? 'rp.ws.moved' : 'rp.ws.founder', { amt: U.fmtMoney(p.nwHist.length ? real(w, p.nwHist[0][1], p.nwHist[0][0]) : 0) }));
    const adults = w.living.filter(q => q.alive && q.adult && q !== p);
    if (adults.length >= 10) {
      let best = 0;
      p.pot.forEach((v, i) => { if (v > p.pot[best]) best = i; });
      const share = adults.filter(q => q.pot[best] > p.pot[best]).length / adults.length;
      out.push(T(share < 0.5 ? 'rp.ws.potTop' : 'rp.ws.potBottom', { attr: G(C.ATTR_NAMES[best]), pct: share < 0.5 ? Math.max(1, Math.round(share * 100)) : Math.max(1, Math.round((1 - share) * 100)) }));
    }
    const src = [[T('rp.src.salary'), e.wages + e.gigs], [T('rp.src.biz'), e.business], [T('rp.src.inv'), Math.max(0, e.invest + e.interest)], [T('rp.src.inherit'), e.inherit + e.gifts], [T('rp.src.luck'), e.luck], [T('rp.src.welfare'), e.welfare]];
    const tot = U.sum(src.map(x => Math.max(0, x[1])));
    if (tot > 0) out.push(T(p.shares && Object.keys(p.shares).length ? 'rp.ws.receivedStakes' : 'rp.ws.received', { list: src.filter(x => x[1] / tot >= 0.05).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => `${x[0]} ${Math.round(x[1] / tot * 100)}%`).join(', ') }));
    const biz = w.biz.filter(b => b.founderId === p.id).length;
    out.push(T('rp.ws.edu', { edu: R.qualOf(p) === 'None' ? T('rp.ws.noDegree') : G(R.qualOf(p)), biz: biz ? T('rp.ws.founded', { count: biz, failed: p.bizFailures }) : '' }));
    const luck = p.log.filter(x => x.cat === 'luck'), bad = luck.filter(x => /ill|injured|scam|accident/i.test(x.text)).length;
    if (luck.length) out.push(T('rp.ws.luck', { good: luck.length - bad, count: bad }));
    return {
      lines: out.map(esc),
      note: T('rp.ws.note'),
    };
  };

  // show: the report a player reads (in the game or as a file). Without it the text stays exactly as the stored check values know it.
  R.analyse = function (w, show) {
    const rows = R.collect(w), st = w.stats, h = w.history, last = h[h.length - 1];
    const years = Math.max(1, Math.round(w.day / 365));
    const out = { rows, years, paras: [], awards: [], bios: [] };
    const sorted = rows.slice().sort((a, b) => b.peakReal - a.peakReal);
    const top10 = sorted.slice(0, 10);
    const winner = w.winner ? w.people[w.winner.pid] : null;
    const richest = sorted[0];

    // 1. Headline
    if (winner) {
      const wr = rows.find(r => r.p === winner);
      const biz = w.biz.filter(b => b.founderId === winner.id);
      const booms = biz.reduce((s, b) => s + b.booms, 0);
      out.paras.push(T('rp.h.winner', { name: `<b>${esc(P.name(winner))}</b>`, goal: U.fmtMoney(w.goal), year: U.dayToDate(w.winner.day).year, age: w.winner.age,
        strat: G(C.STRATEGY_NAMES[wr ? wr.strategy : winner.strategy]), later: winner.stratHist.length > 1 ? T('rp.h.later', { strat: G(C.STRATEGY_NAMES[winner.strategy]) }) : '',
        biz: biz.length ? T('rp.h.biz', { count: biz.length, names: biz.map(b => esc(G(b.name))).slice(0, 3).join(', '), booms: T('rp.h.booms', { count: booms }) }) : T('rp.h.noBiz'),
        inherit: wr ? T('rp.h.inherit', { pct: pct(wr.inheritShare) }) : T('rp.h.noRecord') }));
    } else {
      out.paras.push(T('rp.h.nobody', { goal: U.fmtMoney(w.goal), years, count: show ? years : 2, name: `<b>${richest ? esc(P.name(richest.p)) : '—'}</b>`, peak: richest ? U.fmtMoney(richest.peakReal) : '—', pct: richest ? (richest.peakReal / w.goal * 100).toFixed(1) : 0 }));
    }
    if (LES.Finance.wealthRev(w)) { // rules revision 9: the town's milestone race on the way to the goal
      const ms = (w.milestoneList || []).filter((x, i) => i >= 1 && x < w.goal), f = w.firsts || {};
      if (ms.length) out.paras.push(`<b>${T('rp.ms.title')}</b> ${ms.map(th => { const r = f[th]; return r ? T('rp.ms.first', { amt: U.fmtMoney(th), name: `<b>${esc(P.name(w.people[r.pid]))}</b>`, year: U.dayToDate(r.day).year, age: r.age }) : T('rp.ms.nobody', { amt: U.fmtMoney(th) }); }).join('; ')}.${w.cfg.goalMode === 'real' ? T('rp.ms.y1') : ''}`);
      if (LES.RecordsUI) out.paras.push(LES.RecordsUI.reportLine(w)); // the town records (milestone race, Dec 2026)
    }

    // How to read this section (C10): one simulated town, associations not causes, and its sample size.
    out.paras.push(`${T('rp.read', { n: rows.length, count: years })}${rows.length < 30 ? T('rp.read.few') : ''}${LES.God && LES.God.intervened(w) ? T('rp.read.sandbox') : ''}`);

    // 2. Strategies
    const byStrat = {};
    for (const r of rows) (byStrat[r.strategy] = byStrat[r.strategy] || []).push(r);
    const stratStats = C.STRATEGIES.filter(s => byStrat[s] && byStrat[s].length >= 3).map(s => {
      const g = byStrat[s];
      return { s, n: g.length, med: median(g.map(r => r.peakReal)), inTop: top10.filter(r => r.strategy === s).length, fail: U.sum(g.map(r => r.failures)) };
    });
    if (stratStats.length) {
      const bestMed = stratStats.slice().sort((a, b) => b.med - a.med)[0];
      const bestTop = stratStats.slice().sort((a, b) => b.inTop - a.inTop)[0];
      const ent = stratStats.find(x => x.s === 'ENT');
      out.strat = stratStats;
      out.paras.push(`${T('rp.strat', { best: `<b>${G(C.STRATEGY_NAMES[bestMed.s])}</b>`, med: U.fmtMoney(bestMed.med), n: bestMed.n, top: `<b>${G(C.STRATEGY_NAMES[bestTop.s])}</b>`, inTop: bestTop.inTop })}${ent ? T(bestMed.s !== 'ENT' ? 'rp.strat.entLow' : 'rp.strat.ent', { fail: ent.fail, n: ent.n }) : ''}${T('rp.strat.note')}`);
    }

    // 3. Attributes & personality
    const ys = rows.map(r => r.logW);
    const factors = [];
    C.ATTR_NAMES.forEach((name, i) => factors.push({ name: G(name), r: spearman(rows.map(r => r.p.pot[i]), ys) }));
    C.PERS.forEach(k => factors.push({ name: G(C.PERS_NAMES[k]), r: spearman(rows.map(r => r.p.pers[k]), ys) }));
    factors.sort((a, b) => (b.r === null ? -1 : Math.abs(b.r)) - (a.r === null ? -1 : Math.abs(a.r)));
    out.factors = factors;
    out.factorsN = rows.length;
    const f = factors.filter(x => x.r !== null).slice(0, 3);
    if (f.length === 3) {
      out.paras.push(T('rp.assoc', { n: rows.length, c0: corrWord(f[0].r), f0: `<b>${f[0].name}</b>`, r0: rTxt(f[0].r), c1: corrWord(f[1].r), f1: f[1].name, r1: rTxt(f[1].r), c2: corrWord(f[2].r), f2: f[2].name, r2: rTxt(f[2].r), weak: Math.abs(f[0].r) < 0.25 ? T('rp.assoc.weak') : '' }));
    }

    // 4. Education
    const byQ = {};
    for (const r of rows) (byQ[r.qual] = byQ[r.qual] || []).push(r.peakReal);
    out.edu = Object.keys(byQ).map(q => ({ q, n: byQ[q].length, med: median(byQ[q]) })).sort((a, b) => b.med - a.med);
    if (out.edu.length > 1) out.paras.push(T('rp.edu', { list: out.edu.map(e => `${G(e.q)} ${U.fmtMoney(e.med)} (n=${e.n})`).join(', '), small: out.edu.some(e => e.n < 5) ? T('rp.edu.small') : '' }));

    // 5. Inheritance and luck
    if (top10.length) {
      const inh = median(top10.map(r => r.inheritShare));
      const luckyTop = top10.filter(r => r.p.log.some(x => /windfall|breakthrough/i.test(x.text))).length;
      out.paras.push(T('rp.luck', { pct: pct(inh), lucky: luckyTop, booms: st.booms, windfalls: st.windfalls, verdict: T(luckyTop >= 6 ? 'rp.luck.most' : 'rp.luck.few') }));
    }

    // 6. Social mobility
    const kids = rows.filter(r => r.p.parents.length === 2);
    if (kids.length >= 10) {
      const pw = r => Math.max(...r.p.parents.map(id => { const q = w.people[id]; return Math.max(0, ...q.nwHist.map(([d, v]) => real(w, v, d))); }));
      const parentW = kids.map(pw), childW = kids.map(r => r.peakReal);
      const q = (arr, v) => { const s = arr.slice().sort((a, b) => a - b); return Math.min(4, Math.floor(s.findIndex(x => x >= v) / s.length * 5)); };
      let poorToRich = 0, poor = 0;
      kids.forEach((r, i) => { if (q(parentW, parentW[i]) === 0) { poor++; if (q(childW, childW[i]) >= 3) poorToRich++; } });
      const mob = spearman(parentW, childW);
      out.mobility = { n: kids.length, corr: mob, poor, poorToRich };
      out.paras.push(T('rp.mob', { n: kids.length, cw: corrWord(mob), r: rTxt(mob), climb: poor ? T('rp.mob.climb', { up: poorToRich, poor }) : '' }));
    }

    // 6b. Sustained mobility (C07): income averaged over years, ranked within birth cohorts.
    const sm = LES.Society.sustainedMobility(w);
    out.sustained = sm;
    if (sm.enough) out.paras.push(`${T('rp.sm', { n: sm.n, cw: corrWord(sm.corr), r: rTxt(sm.corr) })}${sm.bottomN ? T('rp.sm.bottom', { n: sm.bottomN, pct: pct(sm.upFromBottom) }) : ''}${sm.topN ? T('rp.sm.top', { n: sm.topN, pct: pct(sm.stayTop) }) : ''}${T('rp.sm.end')}`);
    else if (sm.n || sm.status.incomplete || sm.status.missingOrigin || sm.status.smallCohort) out.paras.push(`${T('rp.sm.not', { n: sm.n })}${sm.status.incomplete ? T('rp.sm.incomplete', { n: sm.status.incomplete }) : ''}${sm.status.missingOrigin ? T('rp.sm.origin', { n: sm.status.missingOrigin }) : ''}.`);

    // 7. Economy & migration
    const rec = w.regimeHist.filter(x => x.regime === 'recession').length;
    const infl = w.inflHist.length ? U.sum(w.inflHist.map(x => x.rate)) / w.inflHist.length : 0;
    out.paras.push(`${T('rp.econ', { count: rec, booms: w.regimeHist.filter(x => x.regime === 'growth').length, infl: (infl * 100).toFixed(1), x: w.price.toFixed(2), name: LES.Countries.pack.names.exchangeShort, idx: w.mkt.idx.toFixed(0), panic: st.panicSells, started: st.bizStarted, failed: st.bizFailed })}${st.immigrants + st.emigrants ? T('rp.econ.mig', { inn: st.immigrants, out: st.emigrants, back: st.returns }) : ''}${((here) => (here.length ? T('rp.econ.roots', { n: here.length, f: here.filter(p => p.came === undefined && p.birthDay <= 0).length, b: here.filter(p => p.came === undefined && p.birthDay > 0).length, m: here.filter(p => p.came !== undefined).length }) : ''))(w.living.filter(p => p.alive && !p.away))}`); // (born here vs moved here: owner's decision, evening retest)
    const mig = rows.filter(r => r.p.migrant), loc = rows.filter(r => !r.p.migrant);
    if (mig.length >= 5) out.paras.push(T('rp.mig', { m: U.fmtMoney(median(mig.map(r => r.peakReal))), mn: mig.length, l: U.fmtMoney(median(loc.map(r => r.peakReal))), ln: loc.length }));

    // 8. Life goals and happiness: success is not only money.
    const GS = LES.Goals, adults = w.people.filter(p => p.adult);
    const achieved = GS.IDS.filter(id => LES.C.expOn(w, GS.DEFS[id])).map(id => ({ id, n: st.goalsAchieved[id] || 0 })).sort((a, b) => b.n - a.n); // (Expansion 1 goals only where they exist)
    const totalGoals = U.sum(achieved.map(x => x.n));
    const living = rows.filter(r => r.p.alive && !r.p.away);
    const moneyHappy = spearman(living.map(r => r.p.nw), living.map(r => r.p.happy));
    out.goals = achieved;
    out.moneyHappy = moneyHappy;
    if (totalGoals) {
      const top = achieved.filter(x => x.n).slice(0, 3).map(x => `${GS.DEFS[x.id].icon} ${LES.I18n.lang() === 'en' ? GS.DEFS[x.id].name.toLowerCase() : G(GS.DEFS[x.id].name)} (${x.n})`).join(', ');
      const neverRich = adults.filter(p => p.goalsDone.length && p.peakNw / w.price < U.RM(1e6)).length;
      out.paras.push(T('rp.goals', { total: totalGoals, top, never: neverRich, cw: corrWord(moneyHappy), r: rTxt(moneyHappy), verdict: T(moneyHappy === null || moneyHappy < 0.25 ? 'rp.goals.notHappier' : 'rp.goals.happier') }));
    }

    // Hall of Fame
    const award = (title, r, why) => { if (r) out.awards.push({ title, pid: r.p.id, name: P.name(r.p), why }); };
    const rowOf = p => rows.find(r => r.p === p) || { p };
    const happiest = adults.filter(p => p.alive).sort((a, b) => b.happyAvg - a.happyAvg)[0];
    if (happiest) award(T('rp.aw.happiest'), rowOf(happiest), T('rp.aw.happiest.why', { v: Math.round(happiest.happyAvg) }));
    const achiever = adults.slice().sort((a, b) => b.goalsDone.length - a.goalsDone.length)[0];
    if (achiever && achiever.goalsDone.length >= 2) award(T('rp.aw.goals'), rowOf(achiever), T('rp.aw.goals.why', { n: achiever.goalsDone.length }));
    const fittest = adults.filter(p => p.alive).sort((a, b) => (b.att[C.STR] + b.att[C.END] + b.att[C.AGI]) - (a.att[C.STR] + a.att[C.END] + a.att[C.AGI]))[0];
    if (fittest) award(T('rp.aw.fittest'), rowOf(fittest), T('rp.aw.fittest.why', { v: ((fittest.att[C.STR] + fittest.att[C.END] + fittest.att[C.AGI]) / 3).toFixed(1) }));
    award(T('rp.aw.richest'), richest, richest && T('pn.peak', { amt: U.fmtMoney(richest.peakReal) }));
    const selfMade = sorted.find(r => r.inheritShare < 0.05);
    award(T('rp.aw.self'), selfMade, selfMade && T('rp.aw.self.why', { amt: U.fmtMoney(selfMade.peakReal) }));
    const comeback = rows.filter(r => r.failures > 0 || r.p.log.some(x => /bankrupt/i.test(x.text))).sort((a, b) => b.peakReal - a.peakReal)[0];
    award(T('rp.aw.comeback'), comeback, comeback && T('rp.aw.comeback.why', { count: comeback.failures, amt: U.fmtMoney(comeback.peakReal) }));
    const serial = rows.slice().sort((a, b) => b.founded - a.founded)[0];
    if (serial && serial.founded >= 2) award(T('rp.aw.serial'), serial, T('rp.aw.serial.why', { n: serial.founded }));
    const unlucky = rows.slice().sort((a, b) => b.bad - a.bad)[0];
    if (unlucky && unlucky.bad >= 2) award(T('rp.aw.unlucky'), unlucky, T('rp.aw.unlucky.why', { n: unlucky.bad }));
    const desc = p => { let n = 0; const stack = [...p.children]; const seen = new Set(); while (stack.length) { const id = stack.pop(); if (seen.has(id)) continue; seen.add(id); n++; stack.push(...w.people[id].children); } return n; };
    const famRow = rows.filter(r => r.p.gen === 0).map(r => ({ r, n: desc(r.p) })).sort((a, b) => b.n - a.n)[0];
    if (famRow && famRow.n) award(T('rp.aw.family'), famRow.r, T('rp.aw.family.why', { n: famRow.n }));
    const oldest = rows.slice().sort((a, b) => b.age - a.age)[0];
    award(T('rp.aw.oldest'), oldest, oldest && T('rp.aw.oldest.why', { n: Math.floor(oldest.age) }));

    // Biographies of notable lives
    const notable = [];
    for (const a of out.awards) if (!notable.includes(a.pid)) notable.push(a.pid);
    out.bios = notable.slice(0, 6).map(id => {
      const p = w.people[id];
      return { p, events: p.log.filter(x => x.imp >= 1).slice(0, 18) };
    });
    out.top = sorted.slice(0, 20);
    return out;
  };

  // ---- Inline SVG line chart for the static report ----
  function svgChart(series, opts) {
    const W = 620, H = 200, pl = 56, pr = 10, pt = 20, pb = 22;
    const all = series.flatMap(s => s.data);
    if (!all.length) return '';
    const tf = opts.log ? v => Math.log10(Math.max(1, v)) : v => v;
    let x0 = Math.min(...all.map(d => d[0])), x1 = Math.max(...all.map(d => d[0]));
    let y0 = opts.log ? Math.floor(Math.min(...all.map(d => tf(d[1])))) : 0, y1 = Math.max(...all.map(d => tf(d[1])));
    if (opts.log) y1 = Math.ceil(y1); else y1 *= 1.08;
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
    const X = x => pl + (x - x0) / (x1 - x0) * (W - pl - pr), Y = v => pt + (1 - (tf(v) - y0) / (y1 - y0)) * (H - pt - pb);
    let svg = `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${esc(opts.title || G('chart'))}">`;
    for (let i = 0; i <= 4; i++) {
      const t = y0 + (y1 - y0) * i / 4, y = pt + (1 - i / 4) * (H - pt - pb);
      const v = opts.log ? Math.pow(10, t) : t;
      svg += `<line x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="currentColor" stroke-opacity=".12"/><text x="${pl - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="currentColor" opacity=".6">${esc(opts.fmt ? opts.fmt(v) : v.toFixed(0))}</text>`;
    }
    for (let i = 0; i <= 4; i++) { const x = x0 + (x1 - x0) * i / 4; svg += `<text x="${X(x)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">${esc(T('rp.yr', { n: Math.floor(x) + 1 }))}</text>`; }
    let lx = pl;
    for (const s of series) {
      svg += `<polyline fill="none" stroke="${s.color}" stroke-width="2" points="${s.data.map(d => `${X(d[0]).toFixed(1)},${Y(d[1]).toFixed(1)}`).join(' ')}"/>`;
      svg += `<rect x="${lx}" y="5" width="10" height="3" fill="${s.color}"/><text x="${lx + 14}" y="10" font-size="10" fill="currentColor">${esc(G(s.label))}</text>`;
      lx += 14 + s.label.length * 6 + 16;
    }
    return svg + '</svg>';
  }

  // Class mobility and religion (only when the society system is on).
  function societySection(w) {
    const S = LES.Society, SO = LES.Countries.pack.society;
    if (!w.society || !S) return '';
    const mob = S.mobility(w), st = w.society, pc = x => `${Math.round(x * 100)}%`;
    const rows = S.CLASSES.map(a => { const r = mob.m[a], n = S.CLASSES.reduce((t, b) => t + r[b], 0); return `<tr><td>${S.shortT(a)}</td>${S.CLASSES.map(b => `<td>${n ? pc(r[b] / n) : '–'}</td>`).join('')}<td>${n}</td></tr>`; }).join('');
    const rel = S.groupStats(w, 'rel');
    return `<section><h2>${T('rp.so.title')}</h2><div class="grid">
<div class="card"><b>${T('so.mob')}</b> <span class="note">${T('so.mobSub')}</span><table><tr><th>${T('so.grewUp')}</th>${S.CLASSES.map(c => `<th>${S.shortT(c)}</th>`).join('')}<th>n</th></tr>${rows}</table>
<p class="note">${T('rp.so.lines', { b: S.shortT('B40'), cut40: U.fmtMoney(st.cut40), t: S.shortT('T20'), cut80: U.fmtMoney(st.cut80), office: SO.statsOffice, year: SO.cutsYear, b40: U.cur(S.DOSM_B40_MAX), t20: U.cur(S.DOSM_T20_MIN), share: pc(st.t20share) })}</p></div>
<div class="card"><b>${T('so.rel')}</b><table><tr><th></th><th>${T('so.adults')}</th><th>${T('nw.median')}</th><th>${S.shortT('B40')}</th></tr>${S.REL_KEYS.filter(k => rel[k]).map(k => `<tr><td>${esc(G(S.RELIGIONS[k].name))}</td><td>${rel[k].n}</td><td>${U.fmtMoney(rel[k].medNw)}</td><td>${pc(rel[k].b40 / rel[k].n)}</td></tr>`).join('')}</table>
<p class="note">${((r) => (st.zakatTotal > 0 ? r : ((x) => x.charAt(0).toUpperCase() + x.slice(1))(r.slice(r.indexOf(' · ') + 3))))(T('rp.so.rel', { zakat: U.fmtMoney(st.zakatTotal), aid: U.fmtMoney(st.aidTotal), fest: U.fmtMoney(st.festivalSpend), conv: st.conversions }))}</p></div>
</div></section>`;
  }

  // Your cast: how each life went, their main income, family, goals and happiness, with
  // their five most important moments, against the town's medians.
  function castSection(w) {
    const cast = w.people.filter(p => p.custom);
    if (!cast.length) return '';
    const peak = p => Math.max(0, ...p.nwHist.map(([d, v]) => real(w, v, d)), real(w, p.peakNw, p.deathDay || w.day));
    const SRC = { wages: 1, gigs: 1, business: 1, invest: 1, inherit: 1, gifts: 1, interest: 1, welfare: 1, luck: 1 };
    const main = p => { const e = p.earned, k = Object.keys(SRC).sort((a, b) => e[b] - e[a])[0]; return e[k] > 0 ? T(`rp.cs.src.${k}`) : '—'; };
    const career = p => (p.job ? G(LES.Labour.title(p.job)) : p.manages >= 0 && w.biz[p.manages] ? T('ca.s.runs', { biz: w.biz[p.manages].name }) : w.biz.some(b => b.founderId === p.id) ? T('rp.cs.founder') : p.retired ? T('ca.s.retired') : !p.adult ? T('pl.child') : '—');
    const adults = w.people.filter(p => p.adult || P.age(w, p) >= 30), med = arr => (arr.length ? U.median(arr) : 0);
    const townPeak = med(adults.map(peak)), townHappy = med(w.living.filter(p => p.adult).map(p => p.happyAvg));
    const fate = p => (!p.alive ? T('ca.s.died', { age: Math.floor(P.age(w, p)) }) : p.away ? T('rp.cs.moved') : T('rp.cs.alive', { age: Math.floor(P.age(w, p)) }));
    const rows = cast.map(p => `<tr><td>★ ${esc(P.name(p))}</td><td>${p.migrant ? T('rp.cs.arrived', { date: U.fmtMonthYear(p.arrivedDay || 0) }) : T('rp.cs.founderLc')}</td><td>${fate(p)}</td><td>${U.fmtMoney(peak(p))}</td><td>${main(p)}</td><td>${esc(career(p))}</td><td>${p.children.length}</td><td>${p.goalsDone.length}</td><td>${Math.round(p.happyAvg)}</td></tr>`).join('');
    const stories = cast.map(p => {
      const major = x => x.imp >= 1 || (['career', 'edu', 'family', 'death', 'goal', 'biz', 'crime', 'migration'].includes(x.cat) && !/^New life goal|^Application|rejected$|^Is expecting/.test(x.text));
      const top = p.log.filter(major).sort((a, b) => b.imp - a.imp || a.day - b.day).slice(0, 5).sort((a, b) => a.day - b.day);
      return `<div class="card"><b>★ ${esc(P.name(p))}</b><ul>${top.map(x => `<li><span class="muted">${U.fmtMonthYear(x.day)}</span> ${esc(LES.I18n.render(x.text))}</li>`).join('') || `<li class="muted">${T('rp.cs.quiet')}</li>`}</ul></div>`;
    }).join('');
    return `<section><h2>${T('rp.cs.title')}</h2><table><tr>${['person', 'joined', 'life', 'peak', 'income', 'career', 'children', 'goals', 'happy'].map(k => `<th>${T(`rp.cs.h.${k}`)}</th>`).join('')}</tr>${rows}</table>
<p class="note">${T('rp.cs.note', { peak: U.fmtMoney(townPeak), happy: Math.round(townHappy) })}</p>
<div class="grid">${stories}</div></section>`;
  }

  function regionSection(w) {
    const R = w.region;
    if (!R) return '';
    const com = R.commuters();
    const rows = R.towns.map((t, i) => {
      const h = t.history[t.history.length - 1] || {}, inn = R.moves.filter(m => m.to === i).reduce((s, m) => s + m.n, 0), out = R.moves.filter(m => m.from === i).reduce((s, m) => s + m.n, 0);
      const type = LES.TOWN_TYPES[t.cfg.townType || t.cfg.town1Type || 'mixed'];
      return `<tr><td>${esc(LES.townName(t))}${t === w ? T('rp.rg.this') : ''}</td><td>${esc(type ? G(type.name) : '')}</td><td>${t.counts.living}</td><td>${U.fmtMoney(h.median || 0)}</td><td>${h.unemployed !== undefined ? (h.unemployed / Math.max(1, h.unemployed + h.employed + h.owners) * 100).toFixed(1) + '%' : ''}</td><td>${t.crime ? (n => T('rp.rg.gangs', { n: t.crime.gangs.length, count: n }))(t.crime.gangs.filter(g => g.parent || g.formerParent).length) : '–'}</td><td>${com[i]}</td><td>${inn} / ${out}</td></tr>`;
    }).join('');
    return `<section><h2>${T('rp.rg.title')}</h2><table><tr>${['town', 'type', 'people', 'median', 'unemp', 'gangs', 'comm', 'moved'].map(k => `<th>${T(`rp.rg.h.${k}`)}</th>`).join('')}</tr>${rows}</table>
<p class="note">${T('rp.rg.note', { moves: R.moves.length, posts: R.commutePosts || 0, town: esc(w.townName) })}</p></section>`;
  }

  function scenarioSection(w, svgChart) {
    const s = LES.Scenarios.current(w);
    if (!s) return '';
    const h = w.history, chart = svgChart(s.series(h).map(x => ({ label: x.label, color: x.color, data: x.data.map(([d, v]) => [d, v]) })), { log: !!s.logY });
    return `<section><h2>${esc(T('pn.st.scenario', { name: G(s.name) }))}</h2><p>${esc(LES.localTerms ? LES.localTerms(G(s.desc)) : G(s.desc))}</p><div class="grid"><div class="card"><b>${T('rp.sc.what')}</b><p>${s.status(w)}</p>${s.report ? s.report(w) : ''}</div><div class="card"><b>${T('rp.sc.time')}</b>${chart}</div></div>
<p class="note">${T('rp.sc.note', { name: esc(G(LES.PRESETS.national.name)) })}</p></section>`;
  }

  function govSection(w) {
    const GV = LES.Gov, g = w.gov;
    if (!g || !GV) return '';
    const rows = g.elections.map(e => { const win = e.cands.find(c => c.id === e.winner); return e.appointed ? `<tr><td>${T('rp.yr', { n: U.dayToDate(e.day).year })}</td><td>${esc(win ? win.name : '?')}</td><td colspan="2">${T('rp.gv.appointed', { why: esc(G(e.appointed)) })}</td></tr>` : `<tr><td>${T('rp.yr', { n: U.dayToDate(e.day).year })}</td><td>${esc(win ? win.name : '?')}${win && win.incumbent ? ` (${T('gv.reelected')})` : ''}</td><td>${T('rp.gv.of', { won: win ? win.votes : 0, voted: e.voted })}</td><td>${e.eligible ? Math.round(e.voted / e.eligible * 100) : 0}%</td></tr>`; }).join('');
    return `<section><h2>${T('rp.gv.title')}</h2><div class="grid">
<div class="card"><b>${T('rp.gv.elections')}</b><table><tr><th>${T('rp.gv.year')}</th><th>${T('rp.gv.winner')}</th><th>${T('rp.gv.votes')}</th><th>${T('rp.gv.turnout')}</th></tr>${rows}</table></div>
<div class="card"><b>${T('rp.gv.laws')}</b><table>${GV.lawsFor(w).map(l => `<tr><td>${esc(G(l.name))}</td><td>${esc(G(GV.optName(l.key, g.laws[l.key])))}</td></tr>`).join('')}</table>
<p class="note">${T('rp.gv.note', { laws: g.lawLog.length, scandals: g.scandals, treasury: U.fmtMoney(g.treasury.cash), debt: U.fmtMoney(g.debt), floods: g.floods, hazes: g.hazes })}</p></div>
${g.last ? `<div class="card"><b>${T('rp.gv.money')}</b><table><tr><th>${T('rp.gv.in')}</th><th></th><th>${T('rp.gv.out')}</th><th></th></tr>${(() => { const a = Object.entries(g.last.rev).sort((x, y) => y[1] - x[1]), b = Object.entries(g.last.spend).sort((x, y) => y[1] - x[1]); let t = ''; for (let i = 0; i < Math.max(a.length, b.length); i++) t += `<tr><td>${a[i] ? esc(G(a[i][0])) : ''}</td><td>${a[i] ? U.fmtMoney(a[i][1]) : ''}</td><td>${b[i] ? esc(G(b[i][0])) : ''}</td><td>${b[i] ? U.fmtMoney(b[i][1]) : ''}</td></tr>`; return t; })()}</table>
<p class="note">${T('rp.gv.fund', { fund: LES.Countries.pack.names.fund, value: U.fmtMoney(LES.Fiscal.fundValue(w)), rate: G(LES.Countries.pack.names.policyRate), opr: (g.opr * 100).toFixed(2), projects: g.projects || 0, trained: g.trained || 0, school: Math.round((g.eduQ || 1) * 100), health: Math.round((g.healthQ || 1) * 100) })}</p></div>` : ''}
${g.officials ? `<div class="card"><b>${T('rp.gv.council')}</b><table>${LES.Council.ORDER.map(r => { const o = g.officials[r]; return `<tr><td>${esc(G(LES.Council.ROLES[r].title))}</td><td>${o ? esc(LES.Council.name(w, o)) + T('rp.gv.comp', { v: Math.round(o.comp * 100) }) : T('cr.vacant')}</td></tr>`; }).join('')}</table></div>` : ''}
</div></section>`;
  }

  function crimeSection(w) {
    const CR = LES.Crime, st = w.crime;
    if (!st || !CR) return '';
    const r = CR.rates(w), k = CR.INTENSITY[w.cfg.crime], tot = Object.values(st.total).reduce((a, b) => a + b, 0);
    return `<section><h2>${T('rp.cr.title')}</h2><div class="grid">
<div class="card"><b>${T('rp.cr.crimes')}</b> <span class="note">${T('rp.cr.intensity', { v: esc(G(w.cfg.crime)), adj: LES.I18n.land(LES.Countries.pack), k })}</span><table>${Object.keys(CR.TYPES).map(t => `<tr><td>${CR.TYPES[t].icon} ${esc(G(CR.TYPES[t].name))}</td><td>${st.total[t] || 0}</td></tr>`).join('')}<tr><td><b>${T('rp.cr.total')}</b></td><td><b>${tot}</b></td></tr></table>
<p class="note">${T('rp.cr.index', { v: r.index.toFixed(0), country: G(LES.Countries.pack.name), ref: CR.REF.index })}${k !== 1 ? ' ×' + k : ''}).</p></div>
<div class="card"><b>${T('rp.cr.justice')}</b><table>
<tr><td>${T('rp.cr.r1')}</td><td>${st.arrests} / ${st.convictions} / ${st.acquitted}</td></tr>
<tr><td>${T('rp.cr.r2')}</td><td>${st.admissions} / ${st.released} / ${st.reoffended}</td></tr>
<tr><td>${T('rp.cr.r3')}</td><td>${st.startedUsing} / ${st.rehabAdmissions} / ${st.overdoses}</td></tr>
<tr><td>${T('rp.cr.r4')}</td><td>${st.gangs.length} / ${st.crackdowns} / ${st.gangFights}</td></tr>
<tr><td>${T('rp.cr.r5')}</td><td>${U.fmtMoney(st.protection)}</td></tr></table>
<p class="note">${T('rp.cr.note', { policy: esc(G(w.policy && LES.Gov ? LES.Gov.optName('drugPolicy', w.policy.drugPolicy) : (LES.SETTINGS_META.find(m => m.key === 'drugPolicy').options.find(o => o[0] === w.cfg.drugPolicy) || [, w.cfg.drugPolicy])[1])), police: w.gov ? T('rp.cr.officers', { n: w.gov.officers }) : esc(w.cfg.police), solved: st.crimesTotal ? Math.round(st.solvedTotal / st.crimesTotal * 100) : 0 })}</p></div>
</div></section>`;
  }

  // Phase 6 sections: the town against official figures, work and business, the country's own rules, the paper.
  function officialSection(w) {
    const Cal = LES.Calibration, m = Cal.measure(w), rows = Object.keys(Cal.TARGETS).filter(k => Number.isFinite(m[k]));
    if (!rows.length) return '';
    if (w.day < 3650) return `<section><h2>${T('rp.of.title', { country: esc(G(LES.Countries.pack.name)) })}</h2><p class="note">${T('rp.of.wait')}</p></section>`;
    return `<section><h2>${T('rp.of.title', { country: esc(G(LES.Countries.pack.name)) })}</h2><table><tr><th>${T('rp.of.measure')}</th><th>${T('cr.thisTown')}</th><th>${T('rp.of.official')}</th><th></th><th>${T('rp.of.source')}</th></tr>${rows.map(k => { const t = Cal.TARGETS[k], st = Cal.status(k, m[k]); return `<tr><td>${esc(G(t.label))}</td><td>${t.fmt(m[k])}${k === 'tertiary' ? ` <span class="note">(${T('rp.of.of', { a: m.tertiaryHits, b: m.tertiaryN })})</span>` : ''}</td><td>${t.fmt(t.target)}</td><td>${T(st === 'ok' ? 'rp.of.close' : st === 'warn' ? 'rp.of.off' : 'rp.of.far')}</td><td class="note">${esc(G(t.src || ''))}${t.comparable ? '' : ` <b>${T('rp.of.notSame')}</b> ${esc(G(t.note))}`}</td></tr>`; }).join('')}</table>
<p class="note">${T('rp.of.note1')}${Number.isFinite(m.completedFert) ? T('rp.of.fert', { v: m.completedFert.toFixed(2) }) : ''}${m.revenueApprox ? T('rp.of.approx') : ''}${T('rp.of.note2')}</p></section>`;
  }
  function workSection(w) {
    const h = w.history, last = h[h.length - 1] || {}, lab = (last.employed || 0) + (last.unemployed || 0) + (last.owners || 0), st = w.stats, cal = w.cfg.econModel === 'calibrated';
    const open = w.biz.filter(b => b.open), byType = {}, types = LES.C.BIZ.concat(LES.C.BIZ_SERVICES || []);
    for (const b of open) { const t = byType[b.type] = byType[b.type] || { n: 0, rev: 0, share: 0 }; t.n++; t.rev += b.lastRevenue || 0; t.share += b.marketShare === undefined ? 1 : b.marketShare; }
    const big = open.slice().sort((a, b) => (b.lastRevenue || 0) - (a.lastRevenue || 0)).slice(0, 5);
    const rows = Object.entries(byType).sort((a, b) => b[1].rev - a[1].rev);
    return `<section><h2>${T('rp.wk.title')}</h2><div class="grid"><div class="card"><b>${T('rp.wk.jobs')}</b><table>
<tr><td>${T('rp.wk.unemp')}</td><td>${lab ? pct((last.unemployed || 0) / lab) : '–'}</td></tr><tr><td>${T('rp.wk.hires')}</td><td>${st.hires}</td></tr>
${cal ? `<tr><td>${T('rp.wk.outside')}</td><td>${st.vacOutside || 0}</td></tr>` : ''}<tr><td>${T('rp.wk.unfilled')}</td><td>${st.vacUnfilled || 0}</td></tr>
<tr><td>${T('pn.ch.owners')}</td><td>${T('rp.wk.ownersOf', { n: last.owners || 0, adults: last.adults || 0 })}</td></tr></table>
<p class="note">${T(cal ? 'rp.wk.cal' : 'rp.wk.orig')}</p></div>
<div class="card"><b>${T('rp.wk.byKind')}</b><table><tr><th>${T('rp.wk.kind')}</th><th>${T('rp.wk.open')}</th><th>${T('rp.wk.sales')}</th>${cal ? `<th>${T('rp.wk.met')}</th>` : ''}</tr>${rows.map(([k, t]) => `<tr><td>${esc(G((types.find(x => x.id === k) || { name: k }).name))}</td><td>${t.n}</td><td>${U.fmtMoney(t.rev)}</td>${cal ? `<td>${pct(t.share / t.n)}</td>` : ''}</tr>`).join('')}</table></div>
<div class="card"><b>${T('rp.wk.biggest')}</b><table>${big.map(b => `<tr><td>${esc(G(b.name))}</td><td>${T('pn.perMonth', { amt: U.fmtMoney(b.lastRevenue || 0) })}</td></tr>`).join('') || `<tr><td>${T('rp.wk.none')}</td></tr>`}</table></div></div></section>`;
  }
  // Home buying (rules revision 13): who owns, who lets, what homes cost, and the price over the last ten years.
  function housingSection(w) {
    const HS = LES.Housing;
    if (!HS || !w.hous) return '';
    const sm = HS.summary(w), st = sm.stats, ad = w.living.filter(p => p.alive && !p.away && p.adult && p.isHead).map(p => Math.max(0, p.incomeEMA) + (p.partnerId !== null && w.people[p.partnerId].alive ? Math.max(0, w.people[p.partnerId].incomeEMA) : 0)).filter(x => x > 0).sort((a, b) => a - b); // a household's income (head and partner)
    const pay = ad.length ? ad[Math.floor(ad.length / 2)] * 12 : 0, lv = [0, 1, 2, 3, 4].filter(t => w.town.homesByTier[t] && w.town.homesByTier[t].length);
    const hist = w.hous.hist || [], n = hist.length, chart = n > 2 ? svgChart([{ label: T('rp.hs.terrace', { home: G(HS.name(w, 2)) }), color: '#e76f51', data: hist.map((v, i) => [(w.day - (n - 1 - i) * 30) / 365, v]) }], {}) : '';
    return `<section><h2>${T('rp.hs.title')}</h2><div class="grid"><div class="card"><b>${T('rp.hs.who')}</b><table>
<tr><td>${T('rp.hs.owners')}</td><td>${T('rp.hs.ownersOf', { pct: pct(sm.rate), n: sm.owners, hh: sm.households })}</td></tr><tr><td>${T('rp.hs.loans')}</td><td>${sm.withLoan}</td></tr>
<tr><td>${T('rp.hs.landlords')}</td><td>${T('rp.hs.lets', { n: sm.landlords, lets: sm.lets, tenants: sm.tenants })}</td></tr>
<tr><td>${T('rp.hs.bought')}</td><td>${st.bought} / ${st.sold}</td></tr><tr><td>${T('rp.hs.helped')}</td><td>${st.helped || 0}</td></tr><tr><td>${T('rp.hs.repo')}</td><td>${st.repo}</td></tr></table></div>
<div class="card"><b>${T('rp.hs.prices')}</b><table><tr><th>${T('rp.hs.level')}</th><th>${T('rp.hs.price')}</th><th>${T('rp.hs.years')}</th></tr>${lv.map(t => `<tr><td>${esc(G(HS.name(w, t)))}</td><td>${U.fmtMoney(sm.prices[t])}</td><td>${pay > 0 ? (sm.prices[t] / pay).toFixed(1) : '–'}</td></tr>`).join('')}</table>
<p class="note">${T('rp.hs.note', { rate: (HS.rateNow(w) * 100).toFixed(1) })}</p></div>${chart ? `<div class="card"><b>${T('rp.hs.chart')}</b>${chart}</div>` : ''}</div></section>`;
  }
  function staffSection(w) {
    const BS = LES.BizStaff;
    if (!BS || !w.bizStaff) return '';
    const sm = BS.summary(w), st = sm.stats;
    const top = sm.top.length ? `<table>${sm.top.map(t => `<tr><td>${esc(G(t.name))}</td><td>${T('rp.bs.staffN', { n: t.n })}</td></tr>`).join('')}</table>` : `<p>${T('rp.bs.none')}</p>`;
    return `<section><h2>${T('rp.bs.title')}</h2><div class="grid"><div class="card"><table>
<tr><td>${T('rp.bs.share')}</td><td>${T('rp.bs.shareOf', { pct: pct(sm.share), n: sm.staff, all: sm.workers })}</td></tr>
<tr><td>${T('rp.bs.hired')}</td><td>${st.hired || 0}</td></tr><tr><td>${T('rp.bs.family')}</td><td>${st.family || 0}</td></tr><tr><td>${T('rp.bs.laidOff')}</td><td>${st.laidOff || 0}</td></tr></table>
<p class="note">${T('rp.bs.note')}</p></div><div class="card"><b>${T('rp.bs.top')}</b>${top}</div></div></section>`;
  }
  function countrySection(w) {
    const L = w.living.filter(p => p.alive && p.adult), K = LES.Countries.pack, rows = [];
    if (L.some(p => p.hukou) && LES.China) {
      for (const k of ['urban', 'rural', 'outside']) { const n = L.filter(p => p.hukou === k).length; if (n) rows.push([T('rp.ct.hukou', { name: LES.I18n.lang() === 'en' ? LES.China.name(k).toLowerCase() : G(LES.China.name(k)) }), n]); }
      const jobs = L.filter(p => p.job);
      rows.push([T('rp.ct.si'), jobs.length ? pct(jobs.filter(p => p.job.si).length / jobs.length) : '–']);
      rows.push([T('rp.ct.pension'), `${L.filter(p => p.cnPension && p.cnEmp).length} / ${L.filter(p => p.cnPension && !p.cnEmp).length}`]);
    }
    if (K.health && K.health.fpl) {
      const cv = {}; for (const p of L) cv[p.cover || 'none'] = (cv[p.cover || 'none'] || 0) + 1;
      for (const [k, v] of Object.entries(cv)) rows.push([T('rp.ct.cover', { k: G(k) }), v]);
      rows.push([T('rp.ct.medDebt'), L.filter(p => p.debt && p.debt.medical > 0).length]);
    }
    if ((K.welfare || {}).model === 'meansTested') rows.push([T('rp.ct.uc'), L.filter(p => p.ucLast > 0).length]);
    if (!rows.length) return '';
    return `<section><h2>${T('rp.ct.title', { country: esc(G(K.name)) })}</h2><table>${rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(String(v))}</td></tr>`).join('')}</table></section>`;
  }
  function paperSection(w, show) {
    const is = (w.news && w.news.issues) || [];
    if (!is.length || !LES.NewsUI) return '';
    const picks = [];
    for (let y = 10; y <= Math.ceil(w.day / 365) + 9; y += 10) { const i = LES.News.issueAt(w, Math.min(w.day, y * 365 - 1)); if (i !== null && !picks.includes(i)) picks.push(i); }
    return `<section><h2>${T('rp.paper', { name: esc(LES.News.name(w)) })}</h2><div class="grid">${picks.map(i => `<div>${LES.NewsUI.frontPage(w, i, true, !show)}</div>`).join('')}</div></section>`;
  }

  // The report in three parts: head (title and subtitle), tools (the file's own Download and Print
  // buttons) and body (everything else), plus the page title and style of the stand-alone file.
  // R.html joins them into the file; R.open shows head and body inside the app.
  // The style of the report a player reads: the colours and letters of the chosen look (Heritage house, Evening or High contrast), only
  // fonts that every computer has. It is written into the file, so a downloaded report looks the same and needs no connection.
  function pageCss() {
    const K = { heritage: ['#F3EEDF', '#26241D', '#5F5949', '#FAF7EE', '#C9BD9C', '#C0A062', '#1F5145', 'light'], evening: ['#0F1A1F', '#F3EDE0', '#B7C1BC', '#15242A', '#3E5058', '#EFBA62', '#F4C678', 'dark'], contrast: ['#000', '#FFF', '#E4E4E4', '#0B0B0B', '#FFF', '#FFE600', '#FFE600', 'dark'] };
    const d = typeof document === 'undefined' ? {} : document.documentElement.dataset, id = d.theme === 'contrast' ? 'contrast' : d.design === 'evening' ? 'evening' : 'heritage', k = K[id], lang = LES.I18n.lang();
    const body = { ja: "'Yu Gothic UI','Hiragino Sans','Segoe UI'", 'zh-Hans': "'Microsoft YaHei UI','PingFang SC'", ko: "'Malgun Gothic','Apple SD Gothic Neo'" }[lang] || "'Segoe UI',system-ui", head = lang === 'ja' ? "'Yu Mincho','Hiragino Mincho ProN',serif" : lang === 'en' || lang === 'es' ? (id === 'heritage' ? "'Sitka Heading',Constantia,Georgia,serif" : "'Segoe UI Variable Display','Segoe UI',system-ui,sans-serif") : `${body},sans-serif`;
    const big = d.size === 'large' ? 17 : 15;
    return `:root{--bg:${k[0]};--fg:${k[1]};--muted:${k[2]};--card:${k[3]};--line:${k[4]};--acc:${k[5]};--link:${k[6]};color-scheme:${k[7]}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:${big}px/1.6 ${body},sans-serif;overflow-wrap:break-word}
main{max-width:1000px;margin:0 auto;padding:34px 20px 70px}
h1,h2{font-family:${head};font-weight:600;text-wrap:balance}h1{font-size:30px;line-height:1.2;margin:0 0 6px}h2{font-size:21px;line-height:1.3;margin:38px 0 12px;padding-bottom:7px;border-bottom:1px solid var(--line);position:relative}h2::after{content:"";position:absolute;left:0;bottom:-2px;width:54px;height:3px;background:var(--acc)}
.sub,.note{color:var(--muted)}.note{font-size:.9em}section{margin-top:8px}p{margin:8px 0;max-width:78ch}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px;margin:22px 0}
.kpi,.card{background:var(--card);border:1px solid var(--line);padding:13px 15px;border-radius:3px}.card{overflow-x:auto}.kpi{border-top:3px solid var(--acc)}.kpi b{display:block;font:600 21px/1.25 ${head};font-variant-numeric:tabular-nums}.kpi span{color:var(--muted);font-size:13px;line-height:1.4;display:block;margin-top:3px}
.why p{max-width:none;background:var(--card);border:1px solid var(--line);border-left:3px solid var(--link);border-radius:3px;padding:11px 15px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px}
svg.chart{width:100%;height:auto;color:var(--fg)}${k[7] === 'dark' ? 'svg.chart [stroke="#555"]{stroke:#C9D2D6}svg.chart [fill="#555"]{fill:#C9D2D6}svg.chart [stroke="#3a86ff"]{stroke:#7DB2FF}svg.chart [fill="#3a86ff"]{fill:#7DB2FF}' : 'svg.chart [fill="#f4a261"]{fill:#A85A12}svg.chart [fill="#c9971c"]{fill:#86630A}svg.chart [fill="#2a9d8f"]{fill:#1C7268}svg.chart [fill="#e76f51"]{fill:#B4432A}'}
section{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:14px;font-variant-numeric:tabular-nums}td,th{padding:7px 9px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{color:var(--muted);font-weight:600}
ul{padding-left:20px}li{margin:3px 0}.bio ul{max-height:260px;overflow:auto}
.disc{border:1px dashed var(--line);color:var(--muted);padding:11px 15px;border-radius:3px;margin-top:26px}
.paper{background:#f4efe2;color:#1f1d1a;border-radius:3px;padding:12px 16px;font-family:Georgia,serif}.paper .note,.paper .muted{color:#5b554a}.paper-mast{display:flex;justify-content:space-between;gap:8px;border-bottom:3px double #1f1d1a;font-size:12px;margin-bottom:6px}.paper-mast b{font-size:18px;flex:1;text-align:center}.paper small{text-transform:uppercase;letter-spacing:.6px;font:700 11px system-ui;color:#8a2c1f}.paper-h{font:700 17px/1.3 Georgia,serif;margin:2px 0 6px}.paper-cols{display:grid;gap:6px 14px;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));font-size:13px}
button{font:600 14px/1.2 ${body},sans-serif;min-height:44px;padding:8px 16px;border-radius:3px;border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer}button:hover{border-color:var(--link)}button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
@media print{:root{--bg:#fff;--fg:#111;--muted:#444;--card:#fff;--line:#bbb;color-scheme:light}button{display:none}main{max-width:none;padding:0}.card,.kpi,.paper{break-inside:avoid}.bio ul{max-height:none}}
`;
  }
  R.parts = function (w, prev, show) {
    const a = R.analyse(w, show), h = w.history, cfg = w.cfg;
    const yr = r => r.day / 365;
    const money = v => U.fmtMoney(v).replace(U.sym(), '');
    const charts = [
      [T('rp.ch.wealth'), svgChart([{ label: T('pn.ch.richest'), color: '#c9971c', data: h.map(r => [yr(r), Math.max(1, r.top)]) }, { label: T('pn.ch.top10'), color: '#2a9d8f', data: h.map(r => [yr(r), Math.max(1, r.p90)]) }, { label: T('pn.ch.median'), color: '#3a86ff', data: h.map(r => [yr(r), Math.max(1, r.median)]) }], { log: true, fmt: money })],
      [T('pn.st.pop'), svgChart([{ label: T('rp.ch.people'), color: '#555', data: h.map(r => [yr(r), r.pop]) }, { label: T('pn.ch.children'), color: '#e76f51', data: h.map(r => [yr(r), r.children]) }], {})],
      [T('rp.ch.index', { name: LES.Countries.pack.names.exchangeShort }), svgChart([{ label: T('pn.ch.index', { name: LES.Countries.pack.names.exchangeShort }), color: '#2a9d8f', data: h.map(r => [yr(r), r.idx]) }, { label: T('rp.ch.price'), color: '#f4a261', data: h.map(r => [yr(r), (r.price || 1) * 100]) }], { log: true })],
      [T('pn.st.work'), svgChart([{ label: T('pn.ch.employed'), color: '#2a9d8f', data: h.map(r => [yr(r), r.employed]) }, { label: T('pn.ch.unemployed'), color: '#e63946', data: h.map(r => [yr(r), r.unemployed]) }, { label: T('pn.ch.owners'), color: '#f4a261', data: h.map(r => [yr(r), r.owners]) }], {})],
    ];
    const settings = LES.SETTINGS_META.filter(m => (!m.scenario || m.scenario === cfg.scenario) && !(m.sinceRev > (cfg.rulesRev || 1)) && !(m.showIf && !m.showIf(cfg))) /* a setting newer than the run's rules does nothing there */.map(m => `<tr><td>${esc(G(m.label))}</td><td>${esc(G(m.options ? (m.options.find(o => o[0] === cfg[m.key]) || [, cfg[m.key]])[1] : cfg[m.key]))}</td></tr>`).join('');
    const compare = prev ? `<section><h2>${T('rp.pv.title')}</h2><table><tr><th></th><th>${T('rp.pv.prev', { seed: esc(prev.seed) })}</th><th>${T('rp.pv.this', { seed: esc(cfg.seed) })}</th></tr>
      ${[[T('rp.pv.winner'), prev.winner, a.awards[0] && w.winner ? esc(P.name(w.people[w.winner.pid])) : T('rp.pv.none')], [T('rp.pv.richest'), prev.richest, a.top[0] ? U.fmtMoney(a.top[0].peakReal) : '—'], [T('rp.pv.median'), prev.median, U.fmtMoney(h[h.length - 1].median)], [T('rp.pv.pop'), prev.pop, h[h.length - 1].pop], [T('rp.pv.failed'), prev.failed, w.stats.bizFailed]].map(([k, x, y]) => `<tr><td>${k}</td><td>${esc(x)}</td><td>${y}</td></tr>`).join('')}</table>
      <p class="note">${T('rp.pv.changed', { list: Object.keys(cfg).filter(k => JSON.stringify(cfg[k]) !== JSON.stringify(prev.cfg[k])).map(esc).join(', ') || T('rp.pv.onlyRandom') })}</p></section>` : '';
    const ap = LES.UI && LES.UI.app, cm = ap && ap.compare && ap.compare.seed === cfg.seed && ap.compare.day === w.day && LES.Compare ? ap.compare : null;
    const compareNormal = cm ? `<section><h2>${T('rp.pv.with', { label: esc(G(cm.label)) })}</h2>${LES.Compare.table(LES.Compare.summary(w), cm.base, cm.label)}</section>` : '';
    const title = T('rp.title', { town: esc(LES.townName(w)) });
    const css = show ? pageCss() : `:root{--bg:#f6f3ec;--fg:#1d232b;--muted:#5d6875;--card:#fff;--line:#e3ddd0;--acc:#b8862b;--pixel:Silkscreen,'Press Start 2P',monospace;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#0f141a;--fg:#e8edf2;--muted:#8c9aab;--card:#161d25;--line:#2a3542;--acc:#f2c14e;color-scheme:dark}}
html.app{--bg:#0f141a;--fg:#e8edf2;--muted:#8c9aab;--card:#161d25;--line:#2a3542;--acc:#f2c14e;color-scheme:dark}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.6 Inter,system-ui,Segoe UI,sans-serif}
main{max-width:980px;margin:0 auto;padding:28px 16px 60px}
h1{font:700 22px/1.3 var(--pixel);margin:0;letter-spacing:.5px}h2{font:700 15px/1.4 var(--pixel);letter-spacing:.5px;margin:30px 0 10px;border-bottom:2px solid var(--acc);display:inline-block}
.sub{color:var(--muted)}section{margin-top:8px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:18px 0}
.kpi{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}.kpi b{display:block;font-size:20px}.kpi span{color:var(--muted);font-size:12px}
p{margin:8px 0}.why p{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--acc);border-radius:10px;padding:10px 14px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px}.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px}
svg.chart{width:100%;height:auto;color:var(--fg)}table{border-collapse:collapse;width:100%;font-size:13px}td,th{padding:5px 8px;border-bottom:1px solid var(--line);text-align:left}
.paper{background:#f4efe2;color:#1f1d1a;border-radius:6px;padding:10px 14px;font-family:Georgia,serif}.paper-mast{display:flex;justify-content:space-between;gap:8px;border-bottom:3px double #1f1d1a;font-size:11px;margin-bottom:6px}.paper-mast b{font-size:17px;flex:1;text-align:center}.paper small{text-transform:uppercase;letter-spacing:1px;font:700 10px system-ui;color:#8a2c1f}.paper-h{font:700 16px Georgia,serif;margin:2px 0 6px}.paper-cols{display:grid;gap:4px 12px;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));border-top:1px solid #b9b09b;padding-top:4px}.paper-story p{margin:2px 0;font-size:12px;line-height:1.3}.award b{color:var(--acc)}.bio li{margin:2px 0}.note{color:var(--muted);font-size:13px}.disc{margin-top:30px;padding:12px;border:1px dashed var(--line);border-radius:10px;color:var(--muted)}
button{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer}
@media print{button{display:none}}
`;
    const head = `<h1>${show && w.day < 365 ? T('rp.h1.days', { town: esc(LES.townName(w)), n: w.day, count: w.day }) : T('rp.h1', { town: esc(LES.townName(w)), years: a.years })}</h1>
<div class="sub">${T('rp.sub', { seed: esc(cfg.seed), founders: cfg.founders, map: esc(G(LES.MAP_SIZES[w.mapSize].name)), date: esc(U.fmtDate(Math.max(0, w.lastDay))) })} ${T(w.ended ? 'rp.finished' : 'rp.inProgress')}</div>
`;
    const U0 = show ? 'window.URL' : 'URL'; // (in an onclick, plain URL is the page's address, so the button of a downloaded report failed; behind `show` for the stored check values)
    const tools = `<p><button onclick="(function(){const a=document.createElement('a');a.href=${U0}.createObjectURL(new Blob([document.documentElement.outerHTML],{type:'text/html'}));a.download='les-report-${esc(cfg.seed).replace(/[^a-z0-9-]/gi, '_')}.html';a.click();setTimeout(function(){${U0}.revokeObjectURL(a.href);},1000);})()">${T('rp.download')}</button> <button onclick="print()">${T('rp.print')}</button></p>`;
    const body = `${LES.God && LES.God.intervened(w) ? `<p class="disc" style="border-style:solid;color:inherit">${T('rp.sandbox', { n: w.intervention.applied || w.intervention.events.filter(e => e.status === 'applied').length })}</p>` : ''}${LES.God && LES.God.richStart(w.cfg) ? `<p class="disc" style="border-style:solid;color:inherit">${T('rp.sandboxRich', { amt: U.fmtMoney(LES.God.RICH_SHARE * w.goal) })}</p>` : ''}
<div class="kpis">
<div class="kpi"><b>${w.winner ? '🏆 ' + esc(P.name(w.people[w.winner.pid])) : T('rp.k.noWinner')}</b><span>${w.winner ? T('rp.k.reached', { amt: U.fmtMoney(w.goal), year: U.dayToDate(w.winner.day).year }) : T('rp.k.goal', { amt: U.fmtMoney(w.goal) })}</span></div>
<div class="kpi"><b>${a.top[0] ? U.fmtMoney(a.top[0].peakReal) : '—'}</b><span>${T('rp.k.richest')}</span></div>
<div class="kpi"><b>${U.fmtMoney(h[h.length - 1].median)}</b><span>${T('rp.k.median')}</span></div>
<div class="kpi"><b>${h[h.length - 1].pop}</b><span>${show ? T('rp.k.pop2', { born: w.stats.births, died: w.stats.deaths, came: w.stats.immigrants || 0, left: w.stats.emigrants || 0 }) : T('rp.k.pop', { born: w.stats.births, died: w.stats.deaths })}</span></div>
<div class="kpi"><b>${w.stats.bizStarted} / ${w.stats.bizFailed}</b><span>${T('pn.st.biz')}</span></div>
<div class="kpi"><b>×${w.price.toFixed(2)}</b><span>${T('rp.k.price')}</span></div>
</div>
<section class="why"><h2>${T('rp.why')}</h2>${a.paras.map(x => `<p>${x}</p>`).join('')}</section>
${compare}
${compareNormal}
${officialSection(w)}
${workSection(w)}${housingSection(w)}${staffSection(w)}
${countrySection(w)}
<section><h2>${T('rp.charts')}</h2><div class="grid">${charts.map(([t, s]) => `<div class="card"><b>${t}</b>${s}</div>`).join('')}</div></section>
${paperSection(w, show)}
<section><h2>${T('rp.fame')}</h2><div class="grid">${a.awards.map(x => `<div class="card award"><b>${esc(G(x.title))}</b><div>${esc(G(x.name))}</div><div class="note">${esc(x.why || '')}</div></div>`).join('')}</div></section>
<section><h2>${T('rp.bios')}</h2><div class="grid">${a.bios.map(b => `<div class="card bio"><b>${esc(P.name(b.p))}</b> <span class="note">${b.p.alive ? T('rp.yearsOld', { n: Math.floor(P.age(w, b.p)) }) : T('ca.s.died', { age: Math.floor(P.age(w, b.p)) })} · ${G(C.STRATEGY_NAMES[b.p.strategy])}${b.p.migrant ? T('rp.migrant') : ''}</span><ul>${b.events.map(e => `<li><span class="note">${T('rp.yr', { n: U.dayToDate(e.day).year })}</span> ${esc(LES.I18n.render(e.text))}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section><h2>${T('rp.goalsT')}</h2><table><tr><th>${T('rp.goal')}</th><th>${T('rp.times')}</th></tr>${(a.goals || []).map(g => `<tr><td>${LES.Goals.DEFS[g.id].icon} ${esc(G(LES.Goals.DEFS[g.id].name))}</td><td>${g.n}</td></tr>`).join('')}</table>
<p class="note">${T('rp.goalsNote', { r: rTxt(a.moneyHappy === undefined ? null : a.moneyHappy) })}</p></section>
<section><h2>${T('rp.factors')}</h2><table><tr><th>${T('rp.factor')}</th><th>${T('rp.factorR')}</th></tr>${(a.factors || []).map(f => `<tr><td>${esc(G(f.name))}</td><td>${rTxt(f.r)} (${corrWord(f.r)})</td></tr>`).join('')}</table>
<p class="note">${T('rp.factorsNote', { n: a.factorsN || 0 })}</p></section>
${a.strat ? `<section><h2>${T('rp.strats')}</h2><table><tr><th>${T('rp.st.h1')}</th><th>${T('so.people')}</th><th>${T('rp.st.h3')}</th><th>${T('rp.st.h4')}</th><th>${T('rp.st.h5')}</th></tr>${a.strat.map(s => `<tr><td>${G(C.STRATEGY_NAMES[s.s])}</td><td>${s.n}</td><td>${U.fmtMoney(s.med)}</td><td>${s.inTop}</td><td>${s.fail}</td></tr>`).join('')}</table></section>` : ''}
${castSection(w)}
${regionSection(w)}
${scenarioSection(w, svgChart)}
${societySection(w)}
${crimeSection(w)}${LES.UI && LES.UI.tiesReport ? LES.UI.tiesReport(w) : ''}${LES.UI && LES.UI.talentReport ? LES.UI.talentReport(w) : ''}
${govSection(w)}
<section><h2>${T('rp.top20')}</h2><table><tr><th>#</th><th>${T('rp.t.name')}</th><th>${T('rp.t.peak')}</th><th>${T('rp.t.strat')}</th><th>${T('rp.t.edu')}</th><th>${T('rp.t.inherit')}</th><th>${T('rp.t.status')}</th></tr>${a.top.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(P.name(r.p))}</td><td>${U.fmtMoney(r.peakReal)}</td><td>${G(C.STRATEGY_NAMES[r.strategy])}</td><td>${G(r.qual)}</td><td>${pct(r.inheritShare)}</td><td>${r.p.alive ? (r.p.away ? T('rp.cs.moved') : T('rp.t.alive')) : T('rp.t.died', { n: Math.floor(r.age) })}</td></tr>`).join('')}</table></section>
<section><h2>${T('rp.next')}</h2><ul>
<li>${T('rp.next1')}</li>
<li>${T('rp.next2')}</li>
<li>${T('rp.next3')}</li>
<li>${T('rp.next4')}</li></ul></section>
<section><h2>${T('rp.settings')}</h2><table>${settings}</table></section>
<div class="disc">${T('rp.disc')}</div>`;
    return { title, css, head, tools, body };
  };

  // inApp: the copy shown inside the app (dark like the app, no Download/Print buttons of its own:
  // the overlay's bar has them).
  R.html = function (w, prev, inApp, show) {
    const r = R.parts(w, prev, show);
    return `<!doctype html><html lang="${LES.I18n.lang()}"${inApp ? ' class="app"' : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${r.title}</title>
${show ? '' : `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet">
`}<style>
${r.css}</style></head><body><main>
${r.head}${inApp ? '' : r.tools}${r.body}
</main></body></html>`;
  };

  R.summary = function (w) {
    const a = R.analyse(w), h = w.history[w.history.length - 1];
    return { seed: w.cfg.seed, cfg: Object.assign({}, w.cfg), winner: w.winner ? P.name(w.people[w.winner.pid]) : 'none', richest: a.top[0] ? U.fmtMoney(a.top[0].peakReal) : '—', median: U.fmtMoney(h.median), pop: h.pop, failed: w.stats.bizFailed };
  };

  // Save the stand-alone report file (light or dark with the system); the link is freed once used.
  R.download = function (w, prev) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([R.html(w, prev, false, true)], { type: 'text/html' }));
    a.download = `les-report-${String(w.cfg.seed).replace(/[^a-z0-9-]/gi, '_')}.html`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  // The report inside the app: a full-screen overlay with the report in a frame (its own styles stay
  // apart from the app's), Download, Print and Close. Esc closes it; other shortcuts wait meanwhile.
  R.isOpen = () => { const o = document.getElementById('report-overlay'); return !!o && !o.classList.contains('hidden'); };
  R.close = function () {
    const o = document.getElementById('report-overlay');
    if (!o || o.classList.contains('hidden')) return;
    o.classList.add('hidden'); for (const [x, was] of R.behind || []) x.inert = was; R.behind = null;
    const f = o.querySelector('iframe'); if (f) f.srcdoc = '';
    const ap = LES.UI && LES.UI.app;
    if (LES.Audio && LES.Audio.scene === 'report' && !(ap && ap.world && ap.world.ended)) LES.Audio.setScene(null);
    if (R.lastFocus && R.lastFocus.focus) R.lastFocus.focus();
  };
  R.open = function (w, prev) {
    if (LES.Audio) LES.Audio.setScene('report'); // the report music while reading; back to the town's when closed
    let o = document.getElementById('report-overlay');
    if (!o) {
      o = document.createElement('div');
      o.tabIndex = -1; o.id = 'report-overlay'; o.className = 'report-overlay hidden';
      o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Simulation report');
      o.innerHTML = '<div class="report-bar"><b class="report-title">Report</b><span class="spacer"></span><button type="button" id="report-dl" title="Save the report as a file">⬇ Download</button><button type="button" id="report-print" title="Print or save as PDF">🖨 Print</button><button type="button" class="primary" id="report-close" title="Close (Esc)">✕ Close</button></div><iframe title="Simulation report"></iframe>';
      document.body.appendChild(o);
      const esc = e => { if (e.key === 'Escape' && R.isOpen()) { e.preventDefault(); e.stopImmediatePropagation(); R.close(); } };
      window.addEventListener('keydown', e => { if (!R.isOpen()) return; if (e.key === 'Escape') esc(e); else { e.stopImmediatePropagation(); if (e.key === ' ' && e.target === o) e.preventDefault(); } }, true); // (nothing of the town behind hears a key; the bar's own buttons still work)
      o.querySelector('iframe').addEventListener('load', function () { try { this.contentWindow.addEventListener('keydown', esc); } catch (e) { /* not reachable: Close still works */ } });
      o.querySelector('#report-close').onclick = () => R.close();
      o.querySelector('#report-print').onclick = () => { const f = o.querySelector('iframe'); try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { R.download(R.cur.w, R.cur.prev); } };
      o.querySelector('#report-dl').onclick = () => R.download(R.cur.w, R.cur.prev);
    }
    R.cur = { w, prev };
    R.lastFocus = document.activeElement;
    o.querySelector('.report-title').textContent = `${G('Report')} · ${LES.townName(w)}`;
    // The bar in the reader's language (PL-17; the overlay is built once, so set its texts on every open)
    const bar = [['#report-dl', '⬇ ', 'Download', 'Save the report as a file'], ['#report-print', '🖨 ', 'Print', 'Print or save as PDF'], ['#report-close', '✕ ', 'Close', 'Close (Esc)']];
    for (const [id, ic, txt, tip] of bar) { const b = o.querySelector(id); b.textContent = ic + G(txt); b.title = G(tip); }
    o.setAttribute('aria-label', G('Simulation report')); o.querySelector('iframe').title = G('Simulation report');
    o.querySelector('iframe').srcdoc = R.html(w, prev, true, true);
    o.classList.remove('hidden');
    if (!R.behind) { R.behind = ['app', 'modal'].map(id => document.getElementById(id)).filter(Boolean).map(x => [x, x.inert]); for (const [x] of R.behind) x.inert = true; }
    o.focus({ preventScroll: true }); // (the window, not Close: Space does not shut it)
  };

  // CSV export of every person (for Excel / research).
  R.csv = function (w) {
    const cols = ['id', 'name', 'sex', 'alive', 'away', 'migrant', 'generation', 'age', 'strategy_start', 'strategy_now', 'quals', ...C.ATTR, ...C.ATTR.map(a => `${a}_potential`), ...C.PERS, 'net_worth_now', 'peak_net_worth_nominal', 'wages', 'business', 'inherited', 'children', 'businesses_founded', 'business_failures'];
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [cols.join(',')];
    for (const p of w.people) {
      lines.push([p.id, q(P.name(p)), p.sex, p.alive, !!p.away, p.migrant, p.gen, Math.floor(P.age(w, p)), p.stratHist.length ? p.stratHist[0].strategy : p.strategy, p.strategy, q(p.quals.join(' ')),
        ...p.att.map(x => x.toFixed(2)), ...p.pot.map(x => x.toFixed(2)), ...C.PERS.map(k => p.pers[k]), (p.nw / 100).toFixed(0), (p.peakNw / 100).toFixed(0),
        (p.earned.wages / 100).toFixed(0), (p.earned.business / 100).toFixed(0), ((p.earned.inherit + p.earned.gifts) / 100).toFixed(0), p.children.length,
        w.biz.filter(b => b.founderId === p.id).length, p.bizFailures].join(','));
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }));
    a.download = `les-people-${w.cfg.seed}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
})(globalThis.LES = globalThis.LES || {});
