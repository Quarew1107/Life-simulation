// Round 3 bug hunt (Dec 12 2026): several worlds run interleaved, day by day, in ONE page.
// Usage: python tools/edge.py tests.html "(window.R3_BATCH='A', await (await fetch('docs/playtest/scripts/r3-run.js')).text().then(eval))" 1500
// Optional: window.R3_SCALE (multiplies every run length, e.g. 0.1 for a smoke test), window.R3_MS (time cap, ms),
//           window.R3_ONLY (array of world names), window.R3_NODET=1 (skip the solo determinism re-runs).
// Returns a compact text. Needs no game edits. Every check is read-only except the played person's own decisions.
(async () => {
  const U = LES.U, P = LES.P, Pl = LES.Player, Sv = LES.Save;
  const BATCH = window.R3_BATCH || 'A', SCALE = window.R3_SCALE || 1, CAP = window.R3_MS || 1300000;
  const hs = str => LES.hashString(str)[0];
  const SPECS = {
    A: [
      { n: 'W1-my-real-500', country: 'my', layout: 'real', founders: 500, years: 30, det: true, save: 5 },
      { n: 'W2-uk-pandemic-mighigh', country: 'uk', layout: 'varied', founders: 400, years: 20, cfg: { scenario: 'pandemic', pandemicYear: '5', migration: 'high' }, save: 3 },
      { n: 'W3-us-classic-grid', country: 'us', layout: 'grid', founders: 150, years: 25, preset: 'classic', cfg: { econModel: 'original', government: 'off' }, save: 4 },
      { n: 'W4-cn-region3-real', country: 'cn', layout: 'real', founders: 300, years: 20, region: true, cfg: { towns: '3', migration: 'normal' }, det: true, save: 4 },
      { n: 'W5-my-lawless-clans-tiny', country: 'my', layout: 'varied', founders: 30, years: 20, cfg: { crime: 'lawless', scenario: 'clans', wealthDist: 'unequal' }, save: 2 },
      { n: 'W6-my-play-real', country: 'my', layout: 'real', founders: 300, years: 25, play: { stage: 'adult', succ: 3 }, save: 5 },
    ],
    B: [
      { n: 'X1-uk-eternal-real', country: 'uk', layout: 'real', founders: 150, years: 20, cfg: { scenario: 'eternal' }, save: 3 },
      { n: 'X2-us-robots-real', country: 'us', layout: 'real', founders: 250, years: 25, cfg: { scenario: 'robots', robotYear: '5', robotSpeed: 'fast' }, save: 5 },
      { n: 'X3-cn-eduban-varied', country: 'cn', layout: 'varied', founders: 200, years: 20, cfg: { scenario: 'eduban', banYear: '0', education: 'expensive' }, save: 3 },
      { n: 'X4-my-island-grid', country: 'my', layout: 'grid', founders: 60, years: 20, cfg: { scenario: 'island', migration: 'off' }, save: 3 },
      { n: 'X5-uk-aristo-real', country: 'uk', layout: 'real', founders: 500, years: 15, cfg: { scenario: 'aristo' }, save: 3 },
      { n: 'X6-my-equal-900', country: 'my', layout: 'varied', founders: 900, years: 10, cfg: { scenario: 'equal' }, save: 2 },
      { n: 'X7-my-reset-real', country: 'my', layout: 'real', founders: 150, years: 25, cfg: { scenario: 'reset', resetYear: '10', resetRepeat: 'yes' }, save: 5 },
      { n: 'X8-us-notalent-nosport', country: 'us', layout: 'real', founders: 200, years: 15, cfg: { talent: 'off', sport: 'off', seasons: 'off', ties: 'off' }, save: 3 },
      { n: 'X9-uk-region2-play', country: 'uk', layout: 'real', founders: 250, years: 15, region: true, cfg: { towns: '2', migration: 'high' }, play: { stage: 'teen', succ: 2 }, save: 3 },
    ],
    C: [
      { n: 'Y1-cn-play-grid', country: 'cn', layout: 'grid', founders: 120, years: 25, play: { stage: 'baby', succ: 2 }, cfg: { economy: 'volatile', safetyNet: 'off' }, save: 5 },
      { n: 'Y2-us-play-varied-senior', country: 'us', layout: 'varied', founders: 200, years: 20, play: { stage: 'senior', succ: 2 }, save: 4 },
      { n: 'Y3-my-real-20', country: 'my', layout: 'real', founders: 20, years: 25, save: 5 },
      { n: 'Y4-my-real-900', country: 'my', layout: 'real', founders: 900, years: 8, save: 2 },
      { n: 'Y5-cn-region3-play-real', country: 'cn', layout: 'real', founders: 200, years: 12, region: true, cfg: { towns: '3' }, play: { stage: 'any', succ: 1 }, save: 3 },
      { n: 'Y7-uk-eternal-real-faithful', country: 'uk', layout: 'real', founders: 150, years: 25, cfg: { scenario: 'eternal', mortMult: 0 }, save: 5 }, // the setup screen also sets mortMult 0 for this scenario (scenarios.js:151)
      { n: 'Y8-my-equal-real-faithful', country: 'my', layout: 'real', founders: 250, years: 20, cfg: { scenario: 'equal', wealthDist: 'equal' }, save: 4 },
      { n: 'Y6-uk-real-lawless-eternal-rich', country: 'uk', layout: 'real', founders: 100, years: 15, cfg: { crime: 'lawless', wealthDist: 'unequal', economy: 'volatile', education: 'expensive' }, save: 3 },
    ],
  };
  const specs = (SPECS[BATCH] || []).filter(s => !window.R3_ONLY || window.R3_ONLY.includes(s.n)).map(s => Object.assign({}, s, (window.R3_OVER || {})[s.n])); // R3_OVER: { name: {patch} } to bisect

  // ---------- helpers ----------
  const BADTXT = /undefined|NaN|\[object Object\]|\bnull\b|Infinity|\{[A-Za-z_][A-Za-z0-9_.]*\}|\$\{/;
  const towns = X => X.towns || [X];
  const hashes = X => towns(X).map(t => t.hash()).join(',');
  const stables = X => towns(X).map(t => t.stableHash()).join(',');
  const ctry = X => X.base || X.cfg;

  function cfgFor(s) {
    const c0 = Object.assign({}, LES.DEFAULTS);
    LES.Countries.ensure(Object.assign({}, c0, { country: s.country }));
    const pk = LES.Countries.get(s.country);
    const cfg = Object.assign({}, c0, (pk && pk.defaults) || {}, s.preset ? LES.PRESETS[s.preset].values : {}, s.cfg || {},
      { country: s.country, seed: 'r3-' + s.n, founders: s.founders, layout: s.layout });
    if (s.preset) cfg.preset = s.preset;
    if (s.play) { cfg.play = 'random'; cfg.playStage = s.play.stage; }
    return cfg;
  }

  function scanNum(root, label, out, skip, max) {
    const seen = new Set(); let nodes = 0;
    (function rec(o, path, depth) {
      if (nodes++ > max) return;
      if (typeof o === 'number') { if (!Number.isFinite(o)) out.push(path + '=' + o); return; }
      if (!o || typeof o !== 'object' || seen.has(o) || depth > 6) return;
      seen.add(o);
      if (Array.isArray(o)) { const n = o.length; for (let i = 0; i < n; i++) { if (i === 20 && n > 40) i = n - 20; rec(o[i], path + '[]', depth + 1); } return; }
      if (o instanceof Map || o instanceof Set) return;
      for (const k of Object.keys(o)) if (!skip.has(k)) rec(o[k], path + '.' + k, depth + 1);
    })(root, label, 0);
    return nodes;
  }
  const SKIP_P = new Set(['log', 'look']);
  const SKIP_W = new Set(['people', 'living', 'town', 'feed', 'cfg', 'rng', 'sys', 'region', 'player', 'biz', 'base', 'towns']);

  // Real-town / any-town geometry checks (the "new code": town-real.js).
  function geom(w, a) {
    const t = w.town, T = t.T, out = [];
    const occ = new Int32Array(t.W * t.H).fill(-1);
    for (const b of t.buildings) {
      if (b.decor || b.kind === 'rail') continue;
      let bad = false;
      for (let y = b.y; y < b.y + b.h && !bad; y++) for (let x = b.x; x < b.x + b.w; x++) {
        if (x < 0 || y < 0 || x >= t.W || y >= t.H) { out.push(['outOfMap', `${b.kind}#${b.id}`]); bad = true; break; }
        if (occ[y * t.W + x] >= 0) { out.push(['overlap', `${b.kind}#${b.id} with #${occ[y * t.W + x]} (${t.buildings[occ[y * t.W + x]].kind})`]); bad = true; break; }
        occ[y * t.W + x] = b.id;
      }
      if (!b.door || !Number.isFinite(b.door.x) || !Number.isFinite(b.door.y) || b.door.x < 0 || b.door.y < 0 || b.door.x > t.W * T || b.door.y > t.H * T) out.push(['badDoor', `${b.kind}#${b.id}`]);
      if (!Number.isFinite(b.roadY)) out.push(['badRoadY', `${b.kind}#${b.id}`]);
    }
    const st = t.buildings[t.byKind.station];
    if (!st) out.push(['noStation', '']);
    else {
      let n = 0;
      for (const b of t.buildings) {
        if (b.id === st.id) continue;
        let path; try { path = LES.townPath(t, st, b); } catch (e) { out.push(['pathThrew', `${b.kind}#${b.id}: ${e.message}`]); continue; }
        if (!path || path.length <= 2) { out.push(['unreachable', `${b.kind}#${b.id}${b.decor ? ' (decor)' : ''}${b.scenery ? ' (scenery)' : ''}${b.built ? ' (built lot)' : ''}`]); n++; continue; }
        if (t.real) for (let i = 1; i < path.length; i++) if (path[i].x !== path[i - 1].x && path[i].y !== path[i - 1].y) { out.push(['diagonal', `${b.kind}#${b.id}`]); break; }
        for (const q of path) if (!Number.isFinite(q.x) || !Number.isFinite(q.y)) { out.push(['pathNaN', `${b.kind}#${b.id}`]); break; }
      }
    }
    if (!t.busLines || !t.busLines.length) out.push(['noBusLines', '']);
    else for (const l of t.busLines) if (!(l.len > 0) || !l.stops || l.stops.length < 2) out.push(['badBusLine', JSON.stringify([l.len, (l.stops || []).length])]);
    for (const k of Object.keys(t.kinds)) for (const id of t.kinds[k]) if (!t.buildings[id] || t.buildings[id].kind !== k && !(t.buildings[id].kind === 'builtlot') && !(k === 'park' && t.buildings[id].scenery)) out.push(['kindIndex', `${k}:${id}`]);
    return out;
  }

  // ---------- one world / region / played world ----------
  function make(s) {
    const cfg = cfgFor(s), v = LES.validateConfig(cfg);
    LES.Countries.ensure(cfg);
    const t0 = performance.now();
    const X = s.region ? LES.makeRegion(cfg) : new LES.World(cfg);
    const a = { s, cfg, X, v, flags: {}, errs: [], rows: [], ms: 0, buildMs: performance.now() - t0, dead: false, succN: 0, ends: [], geomN: {}, logDay: {}, feedSeq: {}, plans: 0, refused: 0, asked: 0, auto: 0, twin: null, twinRes: [], births0: {}, noBirthYears: {} };
    if (s.play) {
      Pl.begin(X);
      const w = Pl.town(X);
      if (!w || !w.player) { a.errs.push('no player'); } else { w.player.mature = true; w.player.noLottery = true; }
    }
    return a;
  }
  function flag(a, key, detail, day) {
    const f = a.flags[key] || (a.flags[key] = { n: 0, first: detail, day });
    f.n++;
  }

  // The played person's deterministic "persona": a mix of safe/risky choices chosen by a hash (no shared RNG, so a
  // loaded copy and a solo re-run make identical decisions).
  const KINDS = () => Object.keys(Pl.HANDLERS);
  function playHook(a, X) {
    const w = Pl.town(X); if (!w || !w.player) return;
    const s = w.player, d = w.day, sp = a.s.play;
    if (s.ended) {
      if (a.ended !== undefined && a.ended === s.ended) { /* already handled */ }
      const how = ['heir', 'random', 'chosen'][a.succN % 3];
      if (!s.spectator && a.succN < sp.succ) {
        a.ends.push(`d${d} age${s.ended.age} ${s.ended.why} cause=${(w.people[s.ended.id] || {}).causeOfDeath || '-'} heirs=${Pl.heirs(w).length}`);
        let tgt = null;
        if (how === 'heir') tgt = Pl.heirs(w)[0];
        if (!tgt || how === 'random') tgt = Pl.randomHeir(w) || tgt;
        if (how === 'chosen') { const nm = w.living[5] ? P.name(w.living[5]).slice(0, 3) : 'Ahm'; tgt = Pl.search(w, nm, 3)[0] || tgt; }
        if (!tgt) { flag(a, 'player: no succession target', `d${d}`, d); s.spectator = true; return; }
        let err = Pl.succeed(w, tgt.id, how === 'heir' && !Pl.heirs(w).includes(tgt) ? 'random' : how);
        if (err) { flag(a, 'player: succeed ' + how + ' -> ' + err, `d${d}`, d); err = Pl.succeed(w, tgt.id, 'random'); }
        if (err) { flag(a, 'player: succeed random -> ' + err, `d${d}`, d); s.spectator = true; return; }
        a.succN++; a.ends.push(`  -> continued (${how}) as age ${Math.floor(P.age(w, tgt))}`);
      } else if (!s.spectator) { a.ends.push(`d${d} final end age${s.ended.age} ${s.ended.why}`); Pl.spectate(w); }
      return;
    }
    for (const it of (s.inbox || []).slice()) {
      const ev = Pl.eventById(it.ev);
      if (!ev) { flag(a, 'player: unknown event ' + it.ev, '', d); continue; }
      const chs = ev.choices, n = chs.length; let done = false;
      const start = n ? hs(it.uid + '|' + it.ev) % n : 0;
      for (let k = 0; k < n && !done; k++) {
        const ch = chs[(start + k) % n]; let res;
        try { res = Pl.choose(w, it.uid, ch.id); } catch (e) { flag(a, 'player: choose threw ' + it.ev, e.message + ' ' + (e.stack || '').split('\n')[1], d); continue; }
        if (res && res.error) continue; done = true; a.asked++;
      }
      if (!done) { try { Pl.autoDecide(w, it.uid); a.auto++; } catch (e) { flag(a, 'player: autoDecide threw ' + it.ev, e.message + ' ' + (e.stack || '').split('\n')[1], d); } }
    }
    const p = Pl.person(w);
    if (p && p.alive && !s.ended && d % 11 === 3) {
      const ks = KINDS(), h = hs('plan|' + d), kind = ks[h % ks.length];
      const cand = [{}, { vac: (w.vacancies[hs('v' + d) % Math.max(1, w.vacancies.length)] || {}).id }, { pid: w.living.length ? w.living[hs('q' + d) % w.living.length].id : 0 }, { load: 'hard' }, { kind: 'civil' }, { field: 'music' }, null];
      const args = cand[hs('a' + d) % cand.length];
      a.plans++;
      try { const res = Pl.check(w, kind, args); if (!res.ok) a.refused++; else { const q = Pl.plan(w, kind, args); if (q && q.error) a.refused++; } }
      catch (e) { flag(a, 'player: plan threw ' + kind, e.message + ' ' + (e.stack || '').split('\n')[1], d); }
    }
  }

  function stepOne(a, X) {
    LES.Countries.ensure(ctry(X));
    if (a.s.play) playHook(a, X);
    X.step();
  }

  // ---------- yearly scan ----------
  function scanYear(a) {
    const X = a.X, ts = towns(X); LES.Countries.ensure(ctry(X));
    (a.trace = a.trace || []).push(ts[0].stableHash().slice(0, 4));
    ts.forEach((w, ti) => {
      const tag = ts.length > 1 ? `town${ti}` : '';
      const day = w.day, F = (k, d) => flag(a, (tag ? tag + ': ' : '') + k, d, day);
      const inv = w.checkInvariants(); for (const e of inv.slice(0, 3)) F('INVARIANT ' + e.replace(/\d+/g, 'N'), e);
      // non-finite
      const bad = []; let nodes = 0;
      for (const p of w.people) nodes += scanNum(p, 'P', bad, SKIP_P, 3000);
      for (const b of w.biz) nodes += scanNum(b, 'Biz', bad, new Set(), 3000);
      nodes += scanNum(w, 'W', bad, SKIP_W, 200000);
      if (w.gov) nodes += scanNum(w.gov, 'Gov', bad, new Set(), 100000);
      for (const e of bad.slice(0, 6)) F('NONFINITE ' + e.replace(/=.*/, ''), e);
      // people sanity
      const nb = w.town.buildings.length, living = w.living.filter(p => p.alive);
      const adultAge = w.cfg.adultAge || 18;
      let homeless = 0, orphans = 0;
      const resid = {};
      for (const p of w.people) {
        const age = P.age(w, p);
        if (age < 0) F('person: negative age', `P${p.id} age ${age.toFixed(2)}`);
        if (age > 125 && p.alive) F('person: alive older than 125', `P${p.id} ${age.toFixed(1)}`);
        if (p.alive === (p.deathDay !== null)) F('person: alive/deathDay mismatch', `P${p.id} alive=${p.alive} deathDay=${p.deathDay}`);
        if (p.partnerId === p.id) F('person: partner is self', `P${p.id}`);
        if (p.partnerId !== null && p.partnerId !== undefined && p.partnerId !== p.id) {
          const q = w.people[p.partnerId];
          if (q && p.alive && (age < 16 || P.age(w, q) < 16)) F('person: partnered minor (<16)', `P${p.id}(${age.toFixed(1)}) + P${q.id}(${P.age(w, q).toFixed(1)})`);
          if (q && (p.parents.includes(q.id) || p.children.includes(q.id) || (p.parents.length && p.parents.some(x => q.parents.includes(x))))) F('person: partner is a relative', `P${p.id}+P${q.id}`);
        }
        if (p.parents.includes(p.id) || p.children.includes(p.id)) F('person: own parent/child', `P${p.id}`);
        if (!p.alive || p.away) continue;
        if (p.homeId >= 0) { if (!w.town.buildings[p.homeId]) F('person: home id does not exist', `P${p.id} home ${p.homeId}/${nb}`); else if (w.town.buildings[p.homeId].tier === undefined) { if (!['prison', 'welfare', 'rehab', 'hospital', 'jail'].includes(w.town.buildings[p.homeId].kind)) F('person: home is not a home building', `P${p.id} ${w.town.buildings[p.homeId].kind}`); } else resid[p.homeId] = (resid[p.homeId] || 0) + 1; }
        else homeless++;
        const j = p.job;
        if (j) {
          if (j.biz !== undefined && j.biz >= 0) { const b = w.biz[j.biz]; if (!b) F('job: biz does not exist', `P${p.id} biz ${j.biz}`); else if (!b.open) F('job: employed by a closed business', `P${p.id} biz ${j.biz} ${b.name}`); }
          if (j.place !== undefined && j.commuteTo === undefined && typeof j.place === 'number' && !w.town.buildings[j.place]) F('job: workplace building does not exist', `P${p.id} place ${j.place}`);
          if (p.retired) F('person: retired AND has a job', `P${p.id}`);
          if (age < 14) F('job: child under 14 has a job', `P${p.id} ${age.toFixed(1)}`);
          if (!Number.isFinite(j.salary) || j.salary < 0) F('job: bad salary', `P${p.id} ${j.salary}`);
        }
        if (p.manages >= 0) { const b = w.biz[p.manages]; if (!b || !b.open) F('person: manages a closed/unknown business', `P${p.id} biz ${p.manages}`); else if (b.managerId !== undefined && b.managerId !== p.id) F('person: manages business with another manager', `P${p.id} biz ${p.manages} mgr ${b.managerId}`); }
        if (age < adultAge && !p.caregivers.length && !p.guardian && !p.inst) orphans++;
        if (p.inst && p.inst.kind && !['prison', 'rehab', 'hospital', 'jail'].includes(p.inst.kind) && false) F('person: odd inst', p.inst.kind);
      }
      if (orphans) F('info: minors with no caregiver and no guardian', `${orphans} (this year)`);
      if (w.shoplotOwner) for (const k of Object.keys(w.shoplotOwner)) { const b = w.biz[w.shoplotOwner[k]]; if (!b || !b.open) F('shoplotOwner points to a closed/unknown business', `lot ${k} biz ${w.shoplotOwner[k]}`); }
      for (const k of Object.keys(w.occupancy || {})) if (w.town.buildings[k] && w.town.buildings[k].tier !== undefined && (w.occupancy[k] || 0) !== (resid[k] || 0)) F('housing: occupancy counter != residents', `home ${k}: counter ${w.occupancy[k]} vs ${resid[k] || 0}`);
      // texts
      const lastSeq = a.feedSeq[ti] || 0; let maxSeq = lastSeq;
      for (const e of w.feed) { if (e.seq > lastSeq) { if (e.seq > maxSeq) maxSeq = e.seq; if (typeof e.text !== 'string' || BADTXT.test(e.text)) F('TEXT feed: ' + String(e.text).replace(/\d+/g, 'N').slice(0, 70), `d${e.day} ${String(e.text).slice(0, 140)}`); } }
      a.feedSeq[ti] = maxSeq;
      const ld = a.logDay[ti] || -1;
      for (const p of w.people) for (let i = p.log.length - 1; i >= 0; i--) { const e = p.log[i]; if (e.day <= ld) break; if (typeof e.text !== 'string' || BADTXT.test(e.text)) F('TEXT log: ' + String(e.text).replace(/\d+/g, 'N').slice(0, 70), `P${p.id} d${e.day} ${String(e.text).slice(0, 140)}`); }
      a.logDay[ti] = day - 1;
      // population
      const pop = living.length, fnd = Math.max(20, a.s.founders * (ts.length > 1 ? [1, 0.6, 0.4][ti] : 1));
      const yr = Math.round(day / 365);
      if (pop > 5 * fnd) F('pop: living > 5x founders', `${pop} vs ${fnd}`);
      if (yr >= 3 && pop < 0.25 * fnd && !['pandemic', 'island'].includes(a.s.cfg && a.s.cfg.scenario)) F('pop: collapsed below 25% of founders', `${pop} vs ${fnd}`);
      if (pop === 0) F('pop: EXTINCT', `day ${day}`);
      const births = w.stats.births || 0;
      if (a.births0[ti] === births) a.noBirthYears[ti] = (a.noBirthYears[ti] || 0) + 1; else a.noBirthYears[ti] = 0;
      a.births0[ti] = births;
      if (a.noBirthYears[ti] >= 5 && pop > 100) F('pop: no births for >=5 years in a town of >100', `y${yr} pop ${pop}`);
      a.rows.push({ ti, y: yr, old: Math.round(Math.max(0, ...living.map(p => P.age(w, p)))), pop, b: births, dth: w.stats.deaths, biz: w.biz.filter(b => b.open).length, nb, homeless, price: +w.price.toFixed(2), regime: w.regime });
      // geometry: at the start, and whenever the town grew
      if (a.geomN[ti] !== nb) {
        a.geomN[ti] = nb;
        for (const [k, d] of geom(w, a)) F('GEOM ' + k + (w.town.real ? ' [real]' : ' [' + (w.town.layout ? 'varied' : 'grid') + ']'), d);
      }
    });
  }

  // ---------- report ----------
  function reportCheck(a) {
    const w = towns(a.X)[0]; LES.Countries.ensure(ctry(a.X));
    try {
      const html = LES.Report.html(w, null);
      const body = html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<link[^>]*>/g, '');
      const m = body.match(/.{0,50}(NaN|undefined|Infinity|\[object Object\]).{0,40}/g) || [];
      if (m.length) flag(a, 'REPORT bad token', m.slice(0, 2).join(' || '), w.day);
      return html.length;
    } catch (e) { flag(a, 'REPORT threw', e.message + ' ' + (e.stack || '').split('\n').slice(0, 3).join(' / '), w.day); return -1; }
  }

  // ---------- main loop ----------
  const actors = specs.map(s => { try { return make(s); } catch (e) { return { s, dead: true, errs: ['BUILD ' + e.message + ' ' + (e.stack || '').split('\n').slice(0, 3).join(' / ')], flags: {}, rows: [], twinRes: [], ends: [], v: { blockers: [], warnings: [] } }; } });
  for (const a of actors) if (!a.dead) { try { scanYear(a); a.initDone = true; } catch (e) { a.errs.push('scan0 ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }
  const maxDays = Math.max(...actors.map(a => a.s.years * 365 * SCALE));
  const T0 = performance.now(); let cut = null, dayIdx = 0;
  const stepA = (a, X, isTwin) => {
    const t = performance.now();
    try { stepOne(a, X); } catch (e) {
      const m = `${isTwin ? 'TWIN ' : ''}step d${X.day}: ${e.message} | ${(e.stack || '').split('\n').slice(1, 4).map(x => x.trim().replace(/^at /, '').replace(/file:.*\//, '')).join(' < ')}`;
      a.errs.push(m); if (a.errs.length >= 3) { if (isTwin) a.twin = null; else a.dead = true; }
    }
    a.ms += performance.now() - t;
  };
  for (let d = 0; d < maxDays; d++) {
    dayIdx = d;
    for (const a of actors) {
      if (a.dead || d >= a.s.years * 365 * SCALE) continue;
      // mid-run save -> load; the copy then runs 200 days beside the original
      if (a.s.save !== undefined && d === Math.round(a.s.save * 365 * SCALE) && !a.twin && !a.twinDone) {
        try {
          LES.Countries.ensure(ctry(a.X));
          const t = performance.now(), text = Sv.toJSON(a.X); const X2 = Sv.fromJSON(text); a.saveMs = performance.now() - t; a.saveKB = Math.round(text.length / 1024);
          LES.Countries.ensure(ctry(a.X));
          const h1 = hashes(a.X), h2 = hashes(X2);
          a.twin = { X: X2, left: Math.min(200, a.s.years * 365 * SCALE - d), h0ok: h1 === h2, s0ok: stables(a.X) === stables(X2), p0: a.s.play ? !!Pl.town(X2) : true };
        } catch (e) { a.twinDone = true; a.twinRes.push(`save/load threw: ${e.message} ${(e.stack || '').split('\n').slice(0, 3).join(' / ')}`); }
      }
      stepA(a, a.X, false);
      if (a.twin) {
        stepA(a, a.twin.X, true);
        if (a.twin && --a.twin.left <= 0) {
          LES.Countries.ensure(ctry(a.X));
          const h1 = hashes(a.X), h2 = hashes(a.twin.X);
          a.twinRes.push(`day ${a.X.day}: at-load hash ${a.twin.h0ok ? 'same' : 'DIFF'}, stable ${a.twin.s0ok ? 'same' : 'DIFF'}; after ${Math.min(200, a.X.day)} days hash ${h1 === h2 ? 'same' : 'DIFF'}, stable ${stables(a.X) === stables(a.twin.X) ? 'same' : 'DIFF'}; twin inv ${towns(a.twin.X).reduce((n, t) => n + t.checkInvariants().length, 0)}; saveKB ${a.saveKB} (${a.saveMs.toFixed(0)} ms)${a.s.play ? '; player ' + (a.twin.p0 ? 'kept' : 'LOST') : ''}`);
          if (h1 !== h2) flag(a, 'SAVELOAD: loaded copy diverged from the original', `day ${a.X.day}`, a.X.day);
          if (!a.twin.h0ok) flag(a, 'SAVELOAD: hash differs right after load', `day ${a.X.day}`, a.X.day);
          a.twin = null; a.twinDone = true;
        }
      }
      if (window.R3_TRACE && a.s.n === window.R3_TRACE && d % (window.R3_TRACE_EVERY || 5) === 0) { LES.Countries.ensure(ctry(a.X)); (a.dtrace = a.dtrace || []).push(d + ':' + towns(a.X).map(t => t.stableHash().slice(0, 4)).join('/')); }
      if (d % 365 === 364) { try { scanYear(a); } catch (e) { a.errs.push('scanYear d' + d + ': ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }
    }
    if (performance.now() - T0 > CAP) { cut = `time cap at day ${d}`; break; }
  }
  const totalMs = performance.now() - T0;

  // ---------- final checks ----------
  const out = [];
  for (const a of actors) {
    if (a.initDone && !a.dead) { reportCheck(a); }
  }
  const reportLen = {}; for (const a of actors) if (a.initDone) { try { scanYear(a); } catch (e) { a.errs.push('final scan ' + e.message); } }

  // determinism: rebuild, run alone, same number of days, compare with the interleaved end state
  const det = [];
  if (!window.R3_NODET) for (const a of actors) {
    if (!a.s.det || a.dead || cut) continue;
    try {
      const days = Math.round(a.s.years * 365 * SCALE), b = make(a.s), t = performance.now();
      for (let d = 0; d < days; d++) stepOne(b, b.X);
      LES.Countries.ensure(ctry(a.X));
      const ha = hashes(a.X), hb = hashes(b.X), sa = stables(a.X), sb = stables(b.X);
      det.push(`${a.s.n}: solo run (${((performance.now() - t) / 1000).toFixed(0)}s) vs interleaved: hash ${ha === hb ? 'SAME' : 'DIFF'}, stableHash ${sa === sb ? 'SAME' : 'DIFF'} (day ${a.X.day}/${b.X.day})`);
      if (ha !== hb) flag(a, 'DETERMINISM: interleaved run differs from solo run', `${a.s.n}`, a.X.day);
    } catch (e) { det.push(`${a.s.n}: determinism run threw ${e.message}`); }
  }

  // ---------- compact text ----------
  out.push(`# R3 batch ${BATCH}: ${actors.length} worlds interleaved, ${(totalMs / 1000).toFixed(0)}s total, ${maxDays} days max${cut ? ' [' + cut + ']' : ''}; scale ${SCALE}`);
  for (const a of actors) {
    const s = a.s;
    out.push(`\n## ${s.n} ${s.country} ${s.layout} f${s.founders}${s.region ? ' region' + (a.cfg ? a.cfg.towns : '') : ''}${s.play ? ' PLAY(' + s.play.stage + ')' : ''} ${s.cfg ? JSON.stringify(s.cfg) : ''}${s.preset ? ' preset=' + s.preset : ''}`);
    out.push(` validate: blockers ${a.v.blockers.length}${a.v.blockers.length ? ' ' + a.v.blockers.join('|') : ''}; warnings ${a.v.warnings.length}${a.v.warnings.length ? ': ' + a.v.warnings.map(x => x.slice(0, 80)).join(' | ') : ''}`);
    if (a.dead && !a.X) { out.push(' ' + a.errs.join('\n ')); continue; }
    const last = {}; for (const r of a.rows) last[r.ti] = r;
    out.push(` ran day ${a.X.day}${a.dead ? ' [STOPPED by errors]' : ''}; step time ${(a.ms / 1000).toFixed(1)}s (${(a.ms / Math.max(1, a.X.day)).toFixed(1)} ms/day); build ${a.buildMs.toFixed(0)} ms`);
    for (const ti of Object.keys(last)) { const rs = a.rows.filter(r => r.ti === +ti), pick = [0, Math.floor(rs.length / 4), Math.floor(rs.length / 2), Math.floor(rs.length * 3 / 4), rs.length - 1].filter((v, i, ar) => ar.indexOf(v) === i);
      out.push(` town${ti} pop by year: ` + pick.map(i => `y${rs[i].y}:${rs[i].pop}(old${rs[i].old} b${rs[i].b} d${rs[i].dth} biz${rs[i].biz} bld${rs[i].nb} $${rs[i].price})`).join(' ')); }
    if (s.play) out.push(` player: asked ${a.asked} auto ${a.auto} plans ${a.plans} refused ${a.refused}; ends: ${a.ends.join(' | ') || 'none'}`);
    if (a.dtrace) out.push(' DTRACE ' + a.dtrace.join(' '));
    out.push(` yearly stable trace (town0): ${(a.trace || []).join(' ')}`);
    LES.Countries.ensure(ctry(a.X)); out.push(` final stable ${stables(a.X).slice(0, 60)}`);
    out.push(` save/load: ${a.twinRes.join(' ; ') || 'not run'}`);
    out.push(` errors ${a.errs.length}: ${[...new Set(a.errs)].slice(0, 3).join(' || ')}`);
    const fl = Object.entries(a.flags);
    out.push(` flags ${fl.length}:`);
    for (const [k, f] of fl.slice(0, 40)) out.push(`   - ${k} x${f.n} (d${f.day}) e.g. ${String(f.first).slice(0, 170)}`);
    if (fl.length > 40) out.push(`   ... ${fl.length - 40} more flag types`);
  }
  if (det.length) out.push('\n## Determinism\n ' + det.join('\n '));
  LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
