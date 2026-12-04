// Round 2 playtest. window.R2_ONLY=['S1',...] picks cases. Returns text.
(async () => {
  const Pl = LES.Player, P = LES.P, TA = LES.Talent, out = [], bad = v => typeof v !== 'number' || !isFinite(v);
  const only = window.R2_ONLY, budget = window.R2_MS || 120000;
  const RISKY = new Set(['BUY_TICKET', 'TRAVEL', 'START_BIZ', 'INVEST', 'BUY_STOCK', 'INJECT', 'ASK_RAISE', 'MOVE_HOME', 'BUY_HOME', 'QUIT_JOB', 'AFFAIR']);
  const SOCIAL = new Set(['ASK_DATE', 'ASK_PARTNER', 'MAKE_FRIEND', 'WELCOME', 'VISIT', 'PROPOSE', 'CARE_CHILD', 'ASK_CARE', 'GIFT', 'BABY_WISH', 'COUNSEL', 'HELP_FRIEND', 'DATE_NIGHT', 'HANG_OUT']);
  const SAFE = new Set(['SELL', 'SELL_STOCK', 'ASK_ALLOWANCE', 'STOP_SPENDING', 'PAY_EXTRA', 'ASK_DEPOSIT', 'REST', 'SEE_DOCTOR', 'SET_EXERCISE', 'COUNSELLING', 'ENROLL', 'ASK_CLUB', 'SET_EFFORT', 'ASK_SCHOOL', 'SET_PLAN', 'APPLY_JOB', 'ASK_CLINIC']);
  const base = Object.assign({}, LES.DEFAULTS);
  const CASES = [
    { n: 'S1', persona: 'saver', country: 'uk', stage: 'senior', founders: 100, years: 45, succ: 3, goals: ['retire'] },
    { n: 'S2', persona: 'chaos', country: 'us', stage: 'adult', founders: 100, years: 60, succ: 2, cfg: { economy: 'volatile', safetyNet: 'on' } },
    { n: 'R1', persona: 'family', country: 'my', stage: 'adult', founders: 90, years: 25, region: true, succ: 1, goals: ['divorce'] },
    { n: 'T1', persona: 'saver', country: 'cn', stage: 'teen', founders: 120, years: 25, goals: ['talent', 'enroll'], cfg: { education: 'free', wealthDist: 'equal', layout: 'grid', mapSize: 'bandar' } },
    { n: 'T2', persona: 'gambler', country: 'my', stage: 'adult', founders: 300, years: 30, succ: 1, goals: ['biz', 'stand'], cfg: { mapSize: 'bandar' } },
    { n: 'M1', persona: 'family', country: 'us', stage: 'adult', founders: 100, years: 12, goals: ['talent', 'stand', 'divorce'], cfg: { mapSize: 'metropolis', layout: 'grid' }, nolotto: true },
    { n: 'G1', persona: 'gambler', country: 'my', stage: 'baby', founders: 80, years: 100, succ: 1, goals: ['biz', 'stand'], cfg: { economy: 'volatile', safetyNet: 'on' } },
    { n: 'C1', persona: 'chaos', country: 'uk', stage: 'baby', founders: 80, years: 100, succ: 1, mature: true, nolotto: true },
    { n: 'F1', persona: 'family', country: 'cn', stage: 'adult', founders: 100, years: 40, succ: 1, goals: ['divorce', 'enroll'], mature: true },
  ];
  const rngS = (s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)(777);
  const pickN = a => a[Math.floor(rngS() * a.length)];
  const rank = (persona, ch) => { const c = ch.cmd || ''; if (persona === 'chaos') return rngS(); if (ch.story) return persona === 'saver' ? 0.4 : 0.5;
    if (persona === 'saver') return SAFE.has(c) ? 0 : RISKY.has(c) ? 3 : 1; if (persona === 'gambler') return RISKY.has(c) ? 0 : SAFE.has(c) ? 3 : 1;
    if (persona === 'family') return SOCIAL.has(c) ? 0 : RISKY.has(c) ? 2 : 1; return 1; };
  const kinds = Object.keys(Pl.HANDLERS);
  for (const c of CASES) {
    if (only && !only.includes(c.n)) continue;
    const t0 = performance.now(), r = { errs: [], flags: [], plans: 0, issued: {}, refused: {}, asked: 0, auto: 0, choiceErr: 0, noEff: 0, moments: {}, ends: [], inst: {}, ys: [] };
    try {
      const seed = `r2-${c.n}`;
      LES.Countries.ensure(Object.assign({}, base, { country: c.country })); LES.Countries.use(c.country);
      const pk = LES.Countries.get(c.country);
      const cfg = Object.assign({}, base, (pk && pk.defaults) || {}, c.cfg || {}, { seed, founders: c.founders, country: c.country, play: 'random', playStage: c.stage });
      LES.Countries.ensure(cfg);
      let X, step;
      if (c.region) {
        X = new LES.Region(Object.assign({}, cfg, { migration: 'normal', towns: '3' }), [{ founders: c.founders }, { founders: 60, seed: seed + 'b' }, { founders: 50, seed: seed + 'c' }]);
        Pl.begin(X); step = () => X.step();
      } else { X = new LES.World(cfg); Pl.begin(X); step = () => X.step(); }
      const T = () => Pl.town(X) || (c.region ? X.towns[0] : X);
      let w = T(); const s0 = w.player;
      if (!s0) { out.push(`${c.n}: no player`); continue; }
      if (c.mature) s0.mature = true; if (c.nolotto) s0.noLottery = true;
      const p0 = Pl.person(w); const age0 = P.age(w, p0);
      let prev = null, lastSig = null, same = 0, seenSeq = {}, yDec = 0, gap = 0, maxGap = 0, firstSeen = {}, succN = 0, dayStart = 0, tog = {}, ex = null;
      const tryPlan = (kind, args) => { const ww = T(), res = Pl.check(ww, kind, args); r.plans++; if (!res.ok) { const k = kind + ':' + res.code; r.refused[k] = (r.refused[k] || 0) + 1; return; } const q = Pl.plan(ww, kind, args); if (q && q.error) { r.refused[kind + ':' + q.error] = (r.refused[kind + ':' + q.error] || 0) + 1; } else r.issued[kind] = (r.issued[kind] || 0) + 1; };
      const goals = c.goals || [];
      for (let d = 0, maxDays = c.years * 365; d < maxDays; d++) {
        w = T(); const s = w.player;
        if (s.ended) {
          const e = s.ended; r.ends.push(`d${d} age${e.age} ${e.why} cause=${(w.people[e.id] || {}).causeOfDeath || '-'} heirs=${Pl.heirs(w).length}`);
          if (succN < (c.succ || 0)) {
            const how = ['heir', 'random', 'chosen'][succN % 3]; let tgt = null;
            if (how === 'heir') tgt = Pl.heirs(w)[0]; if (!tgt || how === 'random') tgt = Pl.randomHeir(w) || tgt;
            if (how === 'chosen') { const nm = (w.living[5] ? P.name(w.living[5]).slice(0, 3) : 'Ahm'); tgt = Pl.search(w, nm, 3)[0] || tgt; }
            if (!tgt) { r.flags.push(`no succession target d${d}`); break; }
            let err = Pl.succeed(w, tgt.id, how === 'heir' && !Pl.heirs(w).includes(tgt) ? 'random' : how);
            if (err) { r.flags.push(`succeed ${how} -> ${err} d${d}`); err = Pl.succeed(w, tgt.id, 'random'); }
            if (err) { r.flags.push(`succeed random -> ${err}`); break; }
            succN++; prev = null; r.ends.push(`  -> continued as ${how}: age ${Math.floor(P.age(w, tgt))} stage ${Pl.stageOf(Math.floor(P.age(w, tgt)))}; inbox ${s.inbox.length}, chain ${s.chain.length}`);
          } else { if (c.succ && !r.spec) { Pl.spectate(w); r.spec = 1; } break; }
        }
        const inbox = (w.player.inbox || []).slice();
        for (const it of inbox) {
          firstSeen[it.uid] = firstSeen[it.uid] === undefined ? d : firstSeen[it.uid];
          const ev = Pl.eventById(it.ev); if (!ev) { r.flags.push(`unknown event ${it.ev}`); continue; }
          const chs = ev.choices.slice().sort((a, b) => rank(c.persona, a) - rank(c.persona, b)); let done = false;
          for (const ch of chs) { let res; try { res = Pl.choose(w, it.uid, ch.id); } catch (e) { r.errs.push(`choose ${it.ev}/${ch.id}: ${e.message}`); continue; }
            if (res && res.error) { r.choiceErr++; continue; } done = true; r.asked++; yDec++; if (!(Pl.effectsOf && Pl.effectsOf(ev.id, ch.id)) && !ch.cmd && !ch.fx) r.noEff++; break; }
          if (!done) { try { Pl.autoDecide(w, it.uid); r.auto++; yDec++; } catch (e) { r.errs.push(`auto ${it.ev}: ${e.message}`); } }
        }
        const p = Pl.person(w);
        if (p && p.alive && !s.ended && d % 15 === 3) {
          const age = P.age(w, p);
          if (goals.includes('talent')) {
            if (!p.talent || !p.talent.id) tryPlan('TAKE_UP_TALENT', { field: TA.FIELDS[Math.floor(d / 365) % 4].id });
            else { tryPlan('PRACTISE', { load: 'hard' }); tryPlan('FIND_TEACHER', {}); tryPlan('ENTER_CONTEST', {}); tryPlan('SHOWCASE', {}); tryPlan('SIGN_AGENT', {}); tryPlan('GO_PRO', {}); }
          }
          if (goals.includes('biz')) { const t = Pl.bizTypes(w, p).filter(x => x.ok).sort((a, b) => b.skill - a.skill)[0]; if (t) tryPlan('START_BIZ', { type: t.id }); }
          if (goals.includes('stand')) tryPlan('STAND', {});
          if (goals.includes('enroll') && !p.enrol && age > 17) { const cc = Pl.courses(w, p); r.zero = (r.zero || 0) + cc.filter(x => x.chance < 0.005).length; const b = cc.filter(x => x.chance > 0.3)[0]; if (b) tryPlan('ENROLL', { course: b.id }); }
          if (goals.includes('divorce') && p.partnerId !== null && p.partnerId !== undefined && age > 30 && !r.sepd && d > 365 * 6) { tryPlan('SEPARATE', {}); r.sepd = 1; }
          if (goals.includes('divorce') && r.sepd && p.partnerId === null && d % 60 < 15) tryPlan('PROPOSE', { kind: 'civil' });
          if (goals.includes('retire') && age >= 62) tryPlan('RETIRE', {});
          if (c.persona === 'chaos' || d % 45 === 3) { const kind = c.persona === 'chaos' ? pickN(kinds.concat(['NOPE'])) : pickN(kinds); const args = pickN([{}, { vac: (w.vacancies[Math.floor(rngS() * Math.max(1, w.vacancies.length))] || {}).id }, { pid: pickN(w.living).id }, { load: 'hard' }, { kind: 'civil' }, { field: 'music' }, null]); tryPlan(kind, args); }
        }
        try { step(); } catch (e) { r.errs.push(`step d${d}: ${e.message} ${(e.stack || '').split('\n')[1] || ''}`.slice(0, 220)); break; }
        w = T(); const s2 = w.player; if (!s2) { r.flags.push(`player state missing d${d}`); break; }
        if (s2.ended) { if (!yDec && !inbox.length) gap++; continue; }
        const q = Pl.person(w); if (!q) { r.flags.push(`player person missing d${d}`); break; }
        if (!q.alive && !s2.ended) { r.flags.push(`dead but not ended d${d}`); }
        if (!inbox.length && !(s2.inbox || []).length) gap++; else gap = 0; if (gap > maxGap) maxGap = gap;
        const cur = { health: q.health, happy: q.happy, stress: q.stress, energy: q.energy };
        for (const k of ['health', 'happy', 'stress', 'energy', 'cash', 'nw']) if (bad(q[k])) r.flags.push(`nonfinite ${k}=${q[k]} d${d}`);
        if (prev) for (const k of Object.keys(cur)) if (Math.abs(cur[k] - prev[k]) > 40) r.flags.push(`jump ${k} ${prev[k].toFixed(0)}->${cur[k].toFixed(0)} d${d} age ${P.age(w, q).toFixed(1)}`);
        for (const k of Object.keys(cur)) if (cur[k] < -0.01 || cur[k] > 100.01) r.flags.push(`range ${k}=${cur[k]} d${d}`);
        prev = cur; if (q.inst) { r.inst[q.inst.kind] = (r.inst[q.inst.kind] || 0) + 1; }
        const sq = seenSeq[w.cfg.seed] || 0;
        if ((s2.momentSeq || 0) > sq) { for (const m of (s2.moments || []).filter(m => m.seq > sq)) { r.moments[m.kind] = (r.moments[m.kind] || 0) + 1; if (m.kind === 'together' || m.kind === 'backTogether') { const k = m.kind + ':' + JSON.stringify(m.params || {}).slice(0, 40); tog[k] = (tog[k] || 0) + 1; if (!ex) ex = JSON.stringify(m).slice(0, 160); } } seenSeq[w.cfg.seed] = s2.momentSeq; }
        if (d % 365 === 364) {
          const yr = Math.floor(d / 365) + 1, inv = (c.region ? X.towns : [w]).flatMap(t => t.checkInvariants());
          if (inv.length) r.flags.push(`invariants y${yr}: ${inv.slice(0, 2).join(' ')}`);
          const sig = [q.health, q.happy, q.stress, q.energy].map(v => Math.round(v * 100)).join(','); if (sig === lastSig) { same++; if (same === 5) r.flags.push(`stats stuck 5y y${yr}`); } else same = 0; lastSig = sig;
          const stale = (s2.inbox || []).filter(i => firstSeen[i.uid] !== undefined && d - firstSeen[i.uid] > 60); if (stale.length) r.flags.push(`inbox stale >60d y${yr}: ${stale.map(i => i.ev).slice(0, 3)}`);
          r.ys.push({ y: yr, age: Math.floor(P.age(w, q)), hp: Math.round(q.health), ha: Math.round(q.happy), st: Math.round(q.stress), en: Math.round(q.energy), cash: Math.round(q.cash), nw: Math.round(q.nw), job: q.job ? (q.job.jobId || q.job.title || 'job') : '-', talent: q.talent && q.talent.id ? q.talent.id + ':' + Math.round(TA.rating(q)) + (TA.isPro(q) ? 'PRO' : '') : '', kids: (q.children || []).length, p: +(q.partnerId !== null && q.partnerId !== undefined), dec: yDec, town: w.cfg.seed.slice(-1) }); yDec = 0;
        }
        if (performance.now() - t0 > budget) { r.cut = `time cut y${Math.floor(d / 365)}`; break; }
      }
      const Y = r.ys, fm = y => y ? `age${y.age} hp${y.hp} ha${y.ha} st${y.st} en${y.en} cash${y.cash} nw${y.nw} job:${y.job} tal:${y.talent || '-'} p${y.p} k${y.kids}` : '-';
      const rep = Object.entries(r.moments).filter(([k, v]) => v > 3 && !['birthday', 'home', 'newJob', 'promoted', 'child', 'grandchild', 'business'].includes(k)).map(([k, v]) => `${k}x${v}`);
      const totalDec = r.asked + r.auto, yrs = Math.max(1, Y.length), refTot = Object.values(r.refused).reduce((a, b) => a + b, 0);
      out.push(`## ${c.n} ${c.persona} ${c.country} ${c.stage} f${c.founders} startAge ${age0.toFixed(0)}${c.region ? ' REGION3' : ''}${r.cut ? ' [' + r.cut + ']' : ''} (${((performance.now() - t0) / 1000).toFixed(0)}s)
 yrs ${Y.length}; ends: ${r.ends.join(' | ') || 'none'}; asked ${r.asked} auto ${r.auto} refusedChoice ${r.choiceErr} noEffect ${r.noEff}; dec/yr ${(totalDec / yrs).toFixed(1)}; maxGap ${maxGap}d
 plans ${r.plans} issued ${JSON.stringify(r.issued)} refused ${refTot} top ${JSON.stringify(Object.entries(r.refused).sort((a, b) => b[1] - a[1]).slice(0, 6))} zeroChanceCourses ${r.zero || 0}
 first ${fm(Y[0])}\n mid ${fm(Y[Math.floor(Y.length / 2)])}\n last ${fm(Y[Y.length - 1])}
 inst ${JSON.stringify(r.inst)}; repeatedMoments ${rep.join(',') || 'none'}; together ${JSON.stringify(tog)} ex ${ex || ''}; moments ${JSON.stringify(r.moments)}
 errors ${r.errs.length}: ${[...new Set(r.errs)].slice(0, 3).join(' || ')}\n flags ${r.flags.length}: ${[...new Set(r.flags.map(f => f.replace(/ d\d+.*/, '').replace(/ y\d+.*/, '')))].slice(0, 6).join(' | ')} ${r.flags.slice(0, 2).join(' | ')}`);
    } catch (e) { out.push(`## ${c.n} EXCEPTION ${e && e.message} ${(e && e.stack || '').split('\n').slice(0, 3).join(' / ')}`); }
  }
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
