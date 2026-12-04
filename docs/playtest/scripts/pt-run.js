// Playtest run: simulated players. Set window.PT_ONLY = ['A','B'] (case names) before eval; window.PT_MS = ms budget per case.
(async () => {
  const Pl = LES.Player, P = LES.P, out = [], bad = v => typeof v !== 'number' || !isFinite(v);
  const only = window.PT_ONLY, budget = window.PT_MS || 100000;
  const RISKY = new Set(['BUY_TICKET', 'TRAVEL', 'START_BIZ', 'INVEST', 'BUY_STOCK', 'INJECT', 'ASK_RAISE', 'MOVE_HOME', 'BUY_HOME', 'QUIT_JOB', 'AFFAIR']);
  const SOCIAL = new Set(['ASK_DATE', 'ASK_PARTNER', 'MAKE_FRIEND', 'WELCOME', 'VISIT', 'PROPOSE', 'CARE_CHILD', 'ASK_CARE', 'GIFT', 'BABY_WISH', 'COUNSEL', 'HELP_FRIEND', 'DATE_NIGHT', 'HANG_OUT']);
  const SAFE = new Set(['SELL', 'SELL_STOCK', 'ASK_ALLOWANCE', 'STOP_SPENDING', 'PAY_EXTRA', 'ASK_DEPOSIT', 'REST', 'SEE_DOCTOR', 'SET_EXERCISE', 'COUNSELLING', 'ENROLL', 'ASK_CLUB', 'SET_EFFORT', 'ASK_SCHOOL', 'SET_PLAN', 'APPLY_JOB', 'ASK_CLINIC']);
  const base = Object.assign({}, LES.DEFAULTS);
  const CASES = [
    { n: 'A', persona: 'saver', country: 'my', stage: 'baby', founders: 80, years: 100 },
    { n: 'B', persona: 'gambler', country: 'us', stage: 'adult', founders: 120, years: 40, cfg: { economy: 'volatile', safetyNet: 'off', education: 'expensive', wealthDist: 'unequal' } },
    { n: 'C', persona: 'family', country: 'my', stage: 'teen', founders: 100, years: 50, cfg: LES.PRESETS.classic.values },
    { n: 'D', persona: 'chaos', country: 'cn', stage: 'adult', founders: 100, years: 25, cfg: { talent: 'off', society: 'off' }, junk: true },
    { n: 'E', persona: 'hands', country: 'uk', stage: 'senior', founders: 100, years: 40, mature: true },
    { n: 'F', persona: 'gambler', country: 'uk', stage: 'adult', founders: 20, years: 15 },
    { n: 'G', persona: 'family', country: 'my', stage: 'adult', founders: 600, years: 3 },
    { n: 'H', persona: 'saver', country: 'us', stage: 'adult', founders: 100, years: 10, cash: 0 },
    { n: 'I', persona: 'gambler', country: 'my', stage: 'adult', founders: 100, years: 10, cash: 5e8 },
    { n: 'J', persona: 'chaos', country: 'uk', stage: 'teen', founders: 100, years: 12, saveload: true, mature: true },
    { n: 'K', persona: 'hands', country: 'my', stage: 'baby', founders: 80, years: 100 },
    { n: 'L', persona: 'family', country: 'cn', stage: 'baby', founders: 80, years: 100 },
  ];
  const rngS = (s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)(12345);
  const pickN = a => a[Math.floor(rngS() * a.length)];
  const rank = (persona, ch) => {
    const c = ch.cmd || '';
    if (persona === 'chaos') return rngS();
    if (ch.story) return persona === 'saver' ? 0.4 : 0.5;
    if (persona === 'saver') return SAFE.has(c) ? 0 : RISKY.has(c) ? 3 : 1;
    if (persona === 'gambler') return RISKY.has(c) ? 0 : SAFE.has(c) ? 3 : 1;
    if (persona === 'family') return SOCIAL.has(c) ? 0 : RISKY.has(c) ? 2 : 1;
    return 1;
  };
  const kinds = Object.keys(Pl.HANDLERS);
  for (const c of CASES) {
    if (only && !only.includes(c.n)) continue;
    const t0 = performance.now(), r = { errs: [], flags: [], plans: 0, refused: {}, asked: 0, auto: 0, choiceErr: 0, noEff: 0, years: [], moments: {} };
    let w, p, uid;
    try {
      LES.Countries.ensure(Object.assign({}, base, { country: c.country }));
      LES.Countries.use(c.country);
      const pk = LES.Countries.get(c.country);
      const cfg = Object.assign({}, base, (pk && pk.defaults) || {}, c.cfg || {}, { seed: `pt-${c.n}`, founders: c.founders, country: c.country, play: 'random', playStage: c.stage });
      LES.Countries.ensure(cfg);
      w = new LES.World(cfg);
      const info = Pl.begin(w);
      p = Pl.person(w);
      if (!p) { out.push(`${c.n}: no player (${info && (info.note || info.error)})`); continue; }
      uid = p.id;
      if (c.mature) w.player.mature = true;
      if (c.cash !== undefined) p.cash = c.cash;
      const age0 = P.age(w, p);
      let prev = null, lastSig = null, same = 0, seenSeq = 0, dying = false, yDec = 0, yRef = 0, gap = 0, maxGap = 0, firstSeen = {}, dayAsk = 0;
      const maxDays = c.years * 365;
      for (let d = 0; d < maxDays; d++) {
        const inbox = ((Pl.town(w) || w).player.inbox || []).slice();
        if (c.persona === 'hands') { for (const it of inbox) { try { Pl.autoDecide(w, it.uid); r.auto++; yDec++; } catch (e) { r.errs.push(`auto d${d}: ${e.message}`); } } }
        else for (const it of inbox) {
          firstSeen[it.uid] = firstSeen[it.uid] === undefined ? d : firstSeen[it.uid];
          const ev = Pl.eventById(it.ev); if (!ev) { r.flags.push(`unknown event ${it.ev}`); continue; }
          const chs = ev.choices.slice().sort((a, b) => rank(c.persona, a) - rank(c.persona, b));
          let done = false;
          for (const ch of chs) {
            let res; try { res = Pl.choose(w, it.uid, ch.id); } catch (e) { r.errs.push(`choose ${it.ev}/${ch.id} d${d}: ${e.message}`); continue; }
            if (res && res.error) { r.choiceErr++; continue; }
            done = true; r.asked++; yDec++;
            if (!(Pl.effectsOf && Pl.effectsOf(ev.id, ch.id)) && !ch.cmd && !ch.fx) r.noEff++;
            break;
          }
          if (!done) { try { Pl.autoDecide(w, it.uid); r.auto++; yDec++; } catch (e) { r.errs.push(`autoDecide ${it.ev} d${d}: ${e.message}`); } }
        }
        // own plans
        if (c.persona !== 'hands' && d % 20 === 7) {
          const n = c.junk && d === 407 ? 1000 : 1;
          for (let k = 0; k < n; k++) {
            const kind = c.persona === 'chaos' ? pickN(kinds.concat(['NOPE', 'x'])) : pickN(kinds);
            const args = c.persona === 'chaos' ? pickN([{}, { vac: Math.floor(rngS() * 99999) }, { target: -5, id: 1e9, amount: -1 }, { vac: (w.vacancies[0] || {}).id }, null, { id: NaN }]) : { vac: (w.vacancies[Math.floor(rngS() * Math.max(1, w.vacancies.length))] || {}).id };
            r.plans++;
            try { const res = Pl.plan(w, kind, args); if (res && res.error) r.refused[res.error] = (r.refused[res.error] || 0) + 1; }
            catch (e) { r.errs.push(`plan ${kind} ${JSON.stringify(args)}: ${e.message} @ ${(e.stack || '').split('\n')[1] || ''}`.slice(0, 230)); }
          }
        }
        try { w.step(); } catch (e) { r.errs.push(`step d${d}: ${e.message} ${(e.stack || '').split('\n')[1] || ''}`); break; }
        const tw = Pl.town(w) || w;
        const q = Pl.person(tw.player ? tw : w) || Pl.person(w);
        if (!q) { r.flags.push(`player person missing d${d}`); break; }
        if (!q.alive) { dying = true; r.dieRing = r.ring.slice(-5).join(' ; '); r.died = { age: P.age(w, q).toFixed(1), cause: q.causeOfDeath, day: d }; break; }
        if (!inbox.length && !(w.player.inbox || []).length) gap++; else gap = 0; if (gap > maxGap) maxGap = gap;
        const cur = { h: q.health, ha: q.happy, s: q.stress, e: q.energy };
        for (const k of ['health', 'happy', 'stress', 'energy', 'cash', 'nw']) if (bad(q[k])) { r.flags.push(`nonfinite ${k}=${q[k]} d${d}`); }
        if (prev) for (const k of Object.keys(cur)) { if (Math.abs(cur[k] - prev[k]) > 40) r.flags.push(`jump ${k} ${prev[k].toFixed(0)}->${cur[k].toFixed(0)} d${d} age ${P.age(w, q).toFixed(1)}`); }
        for (const k of Object.keys(cur)) if (cur[k] < -0.01 || cur[k] > 100.01) r.flags.push(`range ${k}=${cur[k]} d${d}`);
        prev = cur; if (window.PT_PARTNER) { if (q.partnerId !== r.lp) { (r.pl = r.pl || []).push(`age${P.age(w, q).toFixed(1)}:${q.partnerId}`); r.lp = q.partnerId; } } (r.ring = r.ring || []).push(`d${d} hp${q.health.toFixed(0)} st${q.stress.toFixed(0)} en${q.energy.toFixed(0)} away:${!!q.away} ended:${!!w.player.ended}`); if (r.ring.length > 8) r.ring.shift(); if ((q.away || w.player.ended) && !r.awayDay) r.awayDay = `d${d} age ${P.age(w, q).toFixed(1)} away:${JSON.stringify(q.away).slice(0, 80)} ended:${JSON.stringify(w.player.ended)}`;
        const s = w.player;
        if ((s.momentSeq || 0) > seenSeq) { for (const m of (s.moments || []).filter(m => m.seq > seenSeq)) r.moments[m.kind] = (r.moments[m.kind] || 0) + 1; seenSeq = s.momentSeq; }
        if (d % 365 === 364) {
          const yr = Math.floor(d / 365) + 1, inv = w.checkInvariants();
          if (inv.length) r.flags.push(`invariants y${yr}: ${inv.slice(0, 2).join(' ')}`);
          const sig = [q.health, q.happy, q.stress, q.energy].map(v => Math.round(v * 100)).join(',');
          if (sig === lastSig) { same++; if (same === 5) r.flags.push(`stats stuck 5y at y${yr}: ${sig}`); } else same = 0; lastSig = sig;
          const nk = (q.children || []).length;
          r.years.push({ y: yr, age: Math.floor(P.age(w, q)), hp: Math.round(q.health), ha: Math.round(q.happy), st: Math.round(q.stress), en: Math.round(q.energy), cash: Math.round(q.cash), nw: Math.round(q.nw), job: q.job ? q.job.jobId || q.job.title || 'job' : '-', edu: q.enrol ? 'enrol' : '', partner: q.partnerId !== null && q.partnerId !== undefined, kids: nk, dec: yDec });
          yDec = 0;
          const stale = (w.player.inbox || []).filter(i => firstSeen[i.uid] !== undefined && d - firstSeen[i.uid] > 60);
          if (stale.length) r.flags.push(`inbox stale >60d y${yr}: ${stale.map(i => i.ev).slice(0, 3)}`);
          if (c.saveload && yr === 5) {
            const w2 = LES.Save.fromJSON(LES.Save.toJSON(w));
            r.sl = `load hash ${w.hash() === w2.hash() ? 'same' : 'DIFF'}/stable ${w.stableHash() === w2.stableHash() ? 'same' : 'DIFF'}`;
            for (let k = 0; k < 365; k++) { w.step(); w2.step(); }
            r.sl += `; +1y hash ${w.hash() === w2.hash() ? 'same' : 'DIFF'}/stable ${w.stableHash() === w2.stableHash() ? 'same' : 'DIFF'}; player ${!!Pl.person(w2)}`;
            d += 365;
          }
        }
        if (performance.now() - t0 > budget) { r.cut = `time cut at year ${Math.floor(d / 365)}`; break; }
      }
      r.maxGap = maxGap;
      r.end = { pop: w.living.length, age: P.age(w, Pl.person(w) || q || p).toFixed(1) };
      const Y = r.years, yrs = Math.max(1, Y.length);
      const fmt = y => y ? `age${y.age} hp${y.hp} ha${y.ha} st${y.st} en${y.en} cash${y.cash} nw${y.nw} job:${y.job} p${+y.partner} k${y.kids}` : '-';
      const lowHa = Y.reduce((a, y) => y.ha < a.ha ? y : a, Y[0] || { ha: 1e9 }), hiHa = Y.reduce((a, y) => y.ha > a.ha ? y : a, Y[0] || { ha: -1 });
      const noMo = Object.entries(r.moments).filter(([k, v]) => v > 3 && !['birthday', 'home', 'newJob', 'promoted', 'child', 'grandchild', 'business'].includes(k)).map(([k, v]) => `${k}x${v}`);
      out.push(`## ${c.n} ${c.persona} ${c.country} ${c.stage} founders ${c.founders} start age ${age0.toFixed(0)}${r.cut ? ' [' + r.cut + ']' : ''} (${((performance.now() - t0) / 1000).toFixed(0)}s)
 years ${Y.length}; died ${r.died ? JSON.stringify(r.died) : 'no'}; asked ${r.asked}, auto ${r.auto}, choiceRefused ${r.choiceErr}, noVisibleEffect ${r.noEff}; decisions/yr ${((r.asked + r.auto) / yrs).toFixed(1)}; longest empty gap ${r.maxGap}d; plans ${r.plans} refused ${JSON.stringify(r.refused)}
 first ${fmt(Y[0])}\n mid ${fmt(Y[Math.floor(Y.length / 2)])}\n last ${fmt(Y[Y.length - 1])}\n lowHappy y${lowHa.y} ${lowHa.ha}, highHappy y${hiHa.y} ${hiHa.ha}; repeatedMoments ${noMo.join(',') || 'none'}; moments ${JSON.stringify(r.moments)}
 partners ${(r.pl||[]).join(' ')}
 awayDay ${r.awayDay || 'none'}; ring ${r.dieRing || ''}
 ${r.sl ? 'saveload ' + r.sl + '\n ' : ''}errors ${r.errs.length}: ${[...new Set(r.errs)].slice(0, 4).join(' || ')}\n flags ${r.flags.length}: ${[...new Set(r.flags.map(f => f.replace(/ d\d+.*/, '')))].slice(0, 5).join(' | ')} ${r.flags.slice(0, 3).join(' | ')}`);
    } catch (e) {
      out.push(`## ${c.n} EXCEPTION ${e && e.message} ${(e && e.stack || '').split('\n').slice(0, 3).join(' / ')}`);
    }
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
