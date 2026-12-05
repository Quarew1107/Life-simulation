// Do choices change a life? Three play styles over the same towns (Dec 2026): careful, gambler, hands-off.
// Adult start, 35 years. Reports how far apart the lives end: wealth, happiness, health, crises.
(async () => {
  const Pl = LES.Player, P = LES.P, U = LES.U;
  const RISKY = new Set(['BUY_TICKET', 'TRAVEL', 'START_BIZ', 'INVEST', 'BUY_STOCK', 'INJECT', 'ASK_RAISE', 'MOVE_HOME', 'BUY_HOME', 'QUIT_JOB', 'AFFAIR', 'COPY_WORK', 'USE_SUPPLEMENT', 'TAKE_BRIBE']);
  const SAFE = new Set(['SELL', 'SELL_STOCK', 'STOP_SPENDING', 'PAY_EXTRA', 'REST', 'SEE_DOCTOR', 'SET_EXERCISE', 'COUNSELLING', 'ENROLL', 'SET_EFFORT', 'APPLY_JOB']);
  const rank = (s, ch) => { const c = ch.cmd || ''; if (ch.story) return 1; return s === 'careful' ? (SAFE.has(c) ? 0 : RISKY.has(c) ? 3 : 1) : (RISKY.has(c) ? 0 : SAFE.has(c) ? 3 : 1); };
  const res = {};
  const SEEDS = (window.RS_SEEDS || 6), YEARS = window.RS_YEARS || 35;
  for (const style of ['careful', 'gambler', 'hands']) {
    res[style] = [];
    for (let i = 0; i < SEEDS; i++) {
      const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `risk-${i}`, founders: 120, play: 'random', playStage: 'adult' }));
      Pl.begin(w); const p = Pl.person(w); w.player.played = true;
      const age0 = P.age(w, p); let peak = 0, worst = 0, hap = 0, hapN = 0, lowHap = 100, bust = 0, crisisDays = 0, inst = 0, biz = 0;
      for (let d = 0; d < YEARS * 365 && p.alive && !p.away; d++) {
        const s = w.player;
        for (const it of (s.inbox || []).slice()) {
          if (style === 'hands') { Pl.autoDecide(w, it.uid); continue; }
          const ev = Pl.eventById(it.ev), chs = ev.choices.slice().sort((a, b) => rank(style, a) - rank(style, b));
          let ok = false; for (const ch of chs) { const r = Pl.choose(w, it.uid, ch.id); if (!(r && r.error)) { ok = true; break; } }
          if (!ok) Pl.autoDecide(w, it.uid);
        }
        if (style !== 'hands' && d % 30 === 11 && P.isAdult(w, p)) {
          if (style === 'gambler') {
            Pl.plan(w, 'BUY_TICKET', {});
            if (d % 365 === 11) { Pl.plan(w, 'INVEST', { share: 0.8 }); const t = (Pl.bizTypes(w, p) || []).find(x => x.ok); if (t) Pl.plan(w, 'START_BIZ', { type: t.id, quit: true }); }
          } else if (d % 365 === 11) { Pl.plan(w, 'SET_EXERCISE', { level: 'regular' }); Pl.plan(w, 'INVEST', { share: 0.15 }); }
        }
        w.step();
        if (d % 30 === 0) {
          const nw = p.nw / w.px(1); peak = Math.max(peak, nw); worst = Math.min(worst, nw);
          hap += p.happy; hapN++; lowHap = Math.min(lowHap, p.happy);
          if (p.cash < p.mcost && P.isAdult(w, p)) crisisDays++;
          if (p.inst) inst++;
          if (p.manages >= 0) biz++;
          if (p.bankruptUntil > w.day) bust = 1;
        }
      }
      res[style].push({ alive: p.alive ? 1 : 0, ageEnd: Math.round(P.age(w, p)), age0: Math.round(age0), nw: Math.round(p.nw / w.px(1)), peak: Math.round(peak), happyAvg: Math.round(hap / Math.max(1, hapN)), lowHap: Math.round(lowHap), health: Math.round(p.health), stress: Math.round(p.stress), brokeMonths: crisisDays, prisonMonths: inst, bizMonths: biz, bankrupt: bust });
      await new Promise(r => setTimeout(r, 0));
    }
  }
  const med = a => { const s = a.slice().sort((x, y) => x - y); return s[s.length >> 1]; };
  const sum = {};
  for (const [k, list] of Object.entries(res)) sum[k] = Object.fromEntries(Object.keys(list[0]).map(f => [f, `${med(list.map(x => x[f]))} [${Math.min(...list.map(x => x[f]))}..${Math.max(...list.map(x => x[f]))}]`]));
  return JSON.stringify({ sum, res });
})()
