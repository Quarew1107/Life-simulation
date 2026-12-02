// Businesses that hire people (rules revision 14, Nov 2026; plan approved Nov 29 2026, step 1).
// - Every resident business has staff posts by its kind and size (STAFF: posts at the starting size; more as it
//   grows, by the square root of its size, at most 12): a stall a helper, a restaurant a cook and waiters, a shop
//   assistants, a workshop mechanics, a trading firm sales staff and an accountant, a tech firm developers and an
//   analyst, a property firm sales staff and a manager. (Private clinics, schools and hospitals have their own
//   staffing, js/sim/services.js.)
// - Openings go to the town's job market (vacancies with `biz`), filled like any other by the best applicant; the
//   owner may first offer the job to an unemployed relative who qualifies (likelier for owners who care less about
//   merit: lower responsibility), and a relative who applies gets a small edge (Labour.award).
// - The business pays its staff from its own cash (Labour.payJob). Its running costs no longer include an unseen
//   wage bill: they drop by the real payroll (never below half), so a business's total costs stay about the same.
// - Staff matter: a team suited to its jobs sells a little more (up to +3%), a weak one a little less; a business
//   with fewer staff than posts sells less (down to -10% with none).
// - After three losing months the owner lets the newest worker go (one a month); a closing business lays everyone
//   off; a business sold to an outside buyer keeps its staff (now paid as an outside employer).
// - Only what it can pay: a business hires while its profit before wages covers every wage, the new one too; after
//   letting someone go it does not hire for six months.
// - The town keeps about the same number of jobs: each hire into a resident business stands in for one of the
//   market's own openings (Labour.dailyMarket draws them and skips them).
// Older rules revisions never call any of this, so their histories and the stored fingerprints are unchanged.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P;
  const BS = LES.BizStaff = {};
  BS.REV = 14;
  BS.on = w => !!w && !!w.cfg && w.cfg.rulesRev >= BS.REV;
  BS.STAFF = {
    stall: { waiter: 1 }, restaurant: { chef: 1, waiter: 2 }, retail: { retail: 2 }, workshop: { mechanic: 1 },
    trading: { sales: 2, accountant: 1 }, tech: { softdev: 2, analyst: 1 }, property: { sales: 2, manager: 1 },
  };
  BS.MAX = 12;
  const st = w => w.bizStaff || (w.bizStaff = { credit: 0, hired: 0, family: 0, laidOff: 0 });
  const rng = w => w.rng.staff || (w.rng.staff = new LES.RNG(`${w.cfg.seed}|staff`));
  BS.staffOf = (w, b) => w.living.filter(p => p.alive && !p.away && p.job && p.job.biz === b.id);
  // Posts for each job at this business's size: { jobId: n }.
  BS.posts = function (w, b) {
    const t = BS.STAFF[b.type], out = {};
    if (!t || !b.open) return out;
    const size = b.scale / U.RM(b.typeDef.scale0); // a business below its starting size has fewer posts (a small stall none)
    for (const [j, n] of Object.entries(t)) if (C.JOB_BY_ID[j] && C.expOn(w, C.JOB_BY_ID[j])) out[j] = Math.min(BS.MAX, Math.floor(n * size + 0.001));
    return out;
  };
  const losing = b => b.profitHist.length >= 3 && b.profitHist.slice(-3).every(x => x < 0);
  const owner = (w, b) => (b.managerId >= 0 ? w.people[b.managerId] : null);
  const relatives = (w, o) => {
    const ids = new Set(o.parents.concat(o.children));
    for (const pid of o.parents) for (const c of w.people[pid].children) ids.add(c);
    if (o.partnerId !== null) ids.add(o.partnerId);
    ids.delete(o.id);
    return [...ids].map(id => w.people[id]).filter(q => q && q.alive && !q.away && !q.inst && P.isAdult(w, q));
  };
  BS.isFamily = (w, b, p) => { const o = owner(w, b); return !!o && relatives(w, o).includes(p); };
  // A relative's small edge when applying (Labour.award): more with owners who care less about merit.
  BS.onHire = (w, v) => { const b = w.biz[v.biz]; if (b && BS.STAFF[b.type]) { const s = st(w); s.hired++; s.credit += 1; } }; // (Labour.hire)
  BS.familyBonus = (w, p, v) => { const b = w.biz[v.biz], o = b && owner(w, b); return o && relatives(w, o).includes(p) ? 0.04 + 0.12 * (1 - o.pers.resp / 100) : 0; };
  const offer = (w, b, j) => { const R = rng(w), base = j.salary * w.macro().wageMult; return Math.round(w.px(base * U.clamp(Math.exp(R.normal(0, 0.15)), 0.8, 1.3)) / 1000) * 1000; };
  const post = (w, b, j) => {
    const days = rng(w).int(w.cfg.vacancyDaysMin, w.cfg.vacancyDaysMax);
    w.vacancies.push({ id: w.nextVacId++, job: j, salary: offer(w, b, j), openDay: w.day, closeDay: w.day + days, applicants: [], appSet: new Set(), place: b.place, biz: b.id });
    w.stats.vacOpened++;
  };
  // A relative out of work who qualifies may simply be given the job (a family business).
  function hireFamily(w, b, j) {
    const o = owner(w, b), R = rng(w);
    if (!o || R.next() >= 0.15 + 0.5 * (1 - o.pers.resp / 100)) return false;
    const cand = relatives(w, o).filter(q => !q.job && !q.enrol && !q.retired && q.manages < 0 && P.hasCred(q, j.req)).sort((a, c) => LES.Actions.attrScore(c, j.w) - LES.Actions.attrScore(a, j.w) || a.id - c.id)[0];
    if (!cand) return false;
    LES.Labour.hire(w, cand, { job: j, salary: offer(w, b, j), place: b.place, biz: b.id }, 1);
    st(w).family++;
    P.log(w, o, `Gave a job at ${b.name} to ${P.name(cand)} (family)`, 'biz', 0);
    return true;
  }
  // Each month (after the businesses' own months): post openings up to the posts, or let someone go when losing.
  BS.month = function (w) {
    for (const b of w.biz) {
      if (!b.open || !BS.STAFF[b.type]) continue;
      const staff = BS.staffOf(w, b);
      if (losing(b) && staff.length) { // the newest goes first, and no new hiring for six months
        const p = staff.sort((a, c) => c.job.startDay - a.job.startDay || c.id - a.id)[0];
        LES.Labour.endJob(w, p, 'laid off'); st(w).laidOff++; b.hireFreeze = w.day + 180;
        P.log(w, owner(w, b) || p, `${b.name} let ${P.name(p)} go (three losing months)`, 'biz', 0);
        continue;
      }
      if (losing(b) || b.hireFreeze > w.day) continue;
      // Hire only what the business earns enough to pay: its profit before wages must cover all wages, the new one too.
      let room = (b.lastProfit || 0) + (b.payrollLast || 0) - staff.reduce((a, p) => a + p.job.salary, 0) - w.vacancies.filter(v => v.biz === b.id).reduce((a, v) => a + v.salary, 0);
      for (const [jid, n] of Object.entries(BS.posts(w, b))) {
        const j = C.JOB_BY_ID[jid], wage = w.px(j.salary * w.macro().wageMult) * 1.15;
        let have = staff.filter(p => p.job.jobId === jid).length + w.vacancies.filter(v => v.biz === b.id && v.job.id === jid).length;
        for (; have < n && room >= wage; have++, room -= wage) if (!hireFamily(w, b, j)) post(w, b, j);
      }
    }
  };
  // How the staff make the business sell (Finance.bizMonth): suited staff up to +3%; missing staff down to -10%.
  BS.revenueF = function (w, b) {
    const posts = Object.values(BS.posts(w, b)).reduce((a, x) => a + x, 0);
    if (!posts) return 1;
    const staff = BS.staffOf(w, b);
    const fit = staff.length ? staff.reduce((a, p) => a + U.clamp(LES.Actions.attrScore(p, C.JOB_BY_ID[p.job.jobId].w) / 10, 0, 1), 0) / staff.length : 0.5;
    return (0.9 + 0.1 * Math.min(1, staff.length / posts)) * (0.97 + 0.06 * fit);
  };
  // A business closing or sold (Finance.releaseBiz): a sale keeps the staff on (an outside employer now pays
  // them); a closing lays them off. Its openings go.
  BS.onRelease = function (w, b, sold) {
    for (const p of BS.staffOf(w, b)) {
      if (sold) { delete p.job.biz; continue; }
      LES.Labour.endJob(w, p, 'laid off'); st(w).laidOff++;
    }
    w.vacancies = w.vacancies.filter(v => v.biz !== b.id);
  };
  // Invariants: staff work for an open business.
  BS.check = function (w) {
    const errs = [];
    for (const p of w.people) if (p.job && p.job.biz >= 0) { const b = w.biz[p.job.biz]; if (!b || !b.open) errs.push(`P${p.id} works for closed business ${p.job.biz}`); if (!p.alive) errs.push(`dead P${p.id} on a payroll`); }
    return errs;
  };
  BS.summary = function (w) {
    const staff = w.living.filter(p => p.alive && !p.away && p.job && p.job.biz >= 0 && BS.STAFF[w.biz[p.job.biz].type]), workers = w.living.filter(p => p.alive && !p.away && p.job).length;
    const by = {}; for (const p of staff) by[p.job.biz] = (by[p.job.biz] || 0) + 1;
    const top = Object.entries(by).sort((a, c) => c[1] - a[1]).slice(0, 5).map(([id, n]) => ({ name: w.biz[id].name, n }));
    return { staff: staff.length, workers, share: workers ? staff.length / workers : 0, top, stats: Object.assign({}, st(w)) };
  };
})(globalThis.LES = globalThis.LES || {});
