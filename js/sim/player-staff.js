// Play a Life, businesses that hire people step 2 (Nov 2026): the played character's staff, and a real boss.
// - OFFER_JOB { pid, job }: as an owner, offer one of your business's posts to someone you know (a friend or a
//   relative who qualifies). They decide: out of work they mostly say yes; in work they weigh your pay against theirs
//   (and how close you are). A yes hires them at your business (paid from its cash, like any staff).
// - RAISE_STAFF { pid }: 8% more pay for one of your staff; they grow closer to you, less stressed, readier to stay.
// - LET_GO { pid }: let one of your staff go; they take it badly (closeness -15, their stress up); letting a relative
//   go costs you standing in town too.
// - As an employee of a resident business your boss is a real person: ASK_RAISE is decided by them (their sense of
//   fairness, how the business is doing, how close you are) instead of by the general odds.
// The town still hires for your business by its rules when you do nothing (js/sim/bizstaff.js).
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, Pl = LES.Player;
  const BS = () => LES.BizStaff, st = w => w.player;
  const on = w => !!BS() && BS().on(w);
  const here = q => !!q && q.alive && !q.away && !q.inst;
  const myBiz = (w, p) => (p.manages >= 0 && w.biz[p.manages] && w.biz[p.manages].open && BS().STAFF[w.biz[p.manages].type] ? w.biz[p.manages] : null);
  const bond = (w, id) => { const b = st(w).bonds || {}; return b[id] === undefined ? 30 : b[id]; };
  const setBond = (w, id, v) => { (st(w).bonds = st(w).bonds || {})[id] = U.clamp(Math.round(v), 0, 100); };
  const known = (w, p) => { // relatives and friends
    const ids = new Set(p.parents.concat(p.children, p.partnerId !== null ? [p.partnerId] : []));
    for (const pid of p.parents) for (const c of w.people[pid].children) ids.add(c);
    for (const f of st(w).friends || []) ids.add(f.id);
    ids.delete(p.id);
    return [...ids].map(id => w.people[id]).filter(q => here(q) && P.isAdult(w, q));
  };
  // The most a job pays however often one asks (playtest Dec 24 2026, bug 7: every raise used to build on the one before without
  // end, 50 times the pay in 14 years): twice the market's pay for the job and its level; an athlete, half as much again as clubs
  // offer for the rating. Only the played life's own requests look at it.
  Pl.payTop = function (w, q) {
    const j = q.job, d = j && C.JOB_BY_ID[j.jobId]; if (!d) return Infinity;
    if (j.sport && j.jobId === 'athlete' && LES.SportCareer) return LES.SportCareer.wage(w, 'athlete', LES.Sport.rating(q)) * 1.5;
    return wageFor(w, d) * 2 * (1 + 0.3 * ((j.level || 1) - 1));
  };
  const wageFor = (w, j) => Math.round(w.px(j.salary * w.macro().wageMult) / 1000) * 1000;
  // The posts of your business with how many are filled: [{ job, n, have }].
  Pl.staffPosts = function (w, p) {
    const b = on(w) && myBiz(w, p);
    if (!b) return [];
    const staff = BS().staffOf(w, b);
    return Object.entries(BS().posts(w, b)).map(([jid, n]) => ({ job: jid, n, have: staff.filter(q => q.job.jobId === jid).length }));
  };
  // Who you could offer a job to: people you know who qualify and do not already work for you.
  Pl.staffCandidates = (w, p, jid) => { const b = myBiz(w, p), j = C.JOB_BY_ID[jid]; return !b || !j ? [] : known(w, p).filter(q => P.hasCred(q, j.req) && !(q.job && q.job.biz === b.id) && !q.retired && q.manages < 0).sort((a, c) => LES.Actions.attrScore(c, j.w) - LES.Actions.attrScore(a, j.w) || a.id - c.id).slice(0, 4); };
  Pl.staffCard = function (w, p) {
    const b = on(w) && myBiz(w, p);
    if (!b) return null;
    const fam = new Set(known(w, p).filter(q => !(st(w).friends || []).some(f => f.id === q.id)).map(q => q.id));
    return { biz: b.name, staff: BS().staffOf(w, b).map(q => ({ id: q.id, name: P.name(q), job: q.job.title, pay: q.job.salary, fit: U.clamp(LES.Actions.attrScore(q, C.JOB_BY_ID[q.job.jobId].w) / 10, 0, 1), family: fam.has(q.id), close: bond(w, q.id) })), posts: Pl.staffPosts(w, p), payroll: b.payrollLast || 0 };
  };
  const staffMember = (w, p, a) => { const b = myBiz(w, p), q = w.people[a.pid]; return b && here(q) && q.job && q.job.biz === b.id ? q : null; };
  Object.assign(Pl.HANDLERS, {
    OFFER_JOB: {
      hours: 2, cooldown: 7, adult: true, key: a => `offerjob:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        const b = myBiz(w, p); if (!b) return 'no_biz';
        const j = C.JOB_BY_ID[a.job], q = w.people[a.pid], post = Pl.staffPosts(w, p).find(x => x.job === a.job);
        if (!j || !post) return 'bad_args';
        if (post.have >= post.n) return 'full';
        if (!here(q) || !P.isAdult(w, q) || q === p) return 'not_found';
        if (q.job && q.job.biz === b.id) return 'already';
        return P.hasCred(q, j.req) ? null : 'not_qualified';
      },
      params(w, p, a) { const q = w.people[a.pid], j = C.JOB_BY_ID[a.job]; return { other: q ? P.name(q) : '', job: j ? j.title : '', pay: j ? U.fmtMoney(wageFor(w, j)) : '' }; },
      run(w, p, a) {
        const b = myBiz(w, p), q = w.people[a.pid], j = C.JOB_BY_ID[a.job], pay = wageFor(w, j), R = Pl.rng(w), params = { other: P.name(q), job: j.title, pay: U.fmtMoney(pay) };
        st(w).played = true;
        const yes = q.job ? U.clamp(0.1 + (pay / Math.max(1, q.job.salary) - 1) * 2 + bond(w, q.id) / 250, 0.03, 0.85) : U.clamp(0.6 + bond(w, q.id) / 300, 0.3, 0.95);
        if (R.next() >= yes) return { code: 'refused', params };
        LES.Labour.hire(w, q, { job: j, salary: pay, place: b.place, biz: b.id }, 1);
        setBond(w, q.id, bond(w, q.id) + 3);
        return { code: 'ok', params };
      },
    },
    RAISE_STAFF: {
      hours: 1, cooldown: 30, adult: true, key: a => `raisestaff:${a.pid}`,
      check(w, p, a) { return !on(w) ? 'off' : !myBiz(w, p) ? 'no_biz' : !staffMember(w, p, a) ? 'not_staff' : staffMember(w, p, a).job.salary * 1.08 > Pl.payTop(w, staffMember(w, p, a)) ? 'paid_top' : null; },
      params(w, p, a) { const q = w.people[a.pid]; return { other: q ? P.name(q) : '' }; },
      run(w, p, a) {
        const q = staffMember(w, p, a);
        q.job.salary = Math.round(q.job.salary * 1.08 / 1000) * 1000;
        setBond(w, q.id, bond(w, q.id) + 6); q.stress = Math.max(0, q.stress - 5); q.happy = Math.min(100, q.happy + 3);
        st(w).played = true;
        P.log(w, q, `Got a raise from ${P.name(p)} (${U.fmtMoney(q.job.salary)}/mo)`, 'career', 0);
        return { code: 'ok', params: { other: P.name(q), pay: U.fmtMoney(q.job.salary) } };
      },
    },
    LET_GO: {
      hours: 1, cooldown: 7, adult: true, key: a => `letgo:${a.pid}`,
      check(w, p, a) { return !on(w) ? 'off' : !myBiz(w, p) ? 'no_biz' : !staffMember(w, p, a) ? 'not_staff' : null; },
      params(w, p, a) { const q = w.people[a.pid]; return { other: q ? P.name(q) : '' }; },
      run(w, p, a) {
        const q = staffMember(w, p, a), relative = p.parents.includes(q.id) || p.children.includes(q.id) || q.id === p.partnerId || q.parents.some(id => p.parents.includes(id)), s = st(w);
        LES.Labour.endJob(w, q, 'laid off');
        setBond(w, q.id, bond(w, q.id) - 15); q.happy = Math.max(0, q.happy - 6);
        if (relative) s.rep = U.clamp((s.rep === undefined ? 50 : s.rep) - 2, 0, 100);
        s.played = true;
        return { code: relative ? 'ok_family' : 'ok', params: { other: P.name(q) } };
      },
    },
  });
  // A real boss: an employee of a resident business asks the owner, who decides.
  Pl.bossOf = (w, p) => { const b = p.job && p.job.biz >= 0 ? w.biz[p.job.biz] : null; const o = b && b.open && BS() && BS().STAFF[b.type] && b.managerId >= 0 ? w.people[b.managerId] : null; return here(o) ? { boss: o, biz: b } : null; };
  const was = Pl.HANDLERS.ASK_RAISE && Pl.HANDLERS.ASK_RAISE.run;
  if (was) { const may = Pl.HANDLERS.ASK_RAISE.check; Pl.HANDLERS.ASK_RAISE.check = (w, p, a) => may(w, p, a) || (p.job.salary * 1.08 > Pl.payTop(w, p) ? 'paid_top' : null); }
  if (was) Pl.HANDLERS.ASK_RAISE.run = function (w, p, a) {
    const bb = on(w) ? Pl.bossOf(w, p) : null;
    if (!bb) return was(w, p, a);
    const { boss, biz } = bb, R = Pl.rng(w), job = p.job, s = st(w);
    s.played = true;
    const fit = U.clamp(LES.Actions.attrScore(p, C.JOB_BY_ID[job.jobId].w) / 10, 0, 1);
    const yes = U.clamp(0.1 + 0.3 * boss.pers.resp / 100 + (biz.lastProfit > 0 ? 0.15 : -0.1) + (bond(w, boss.id) - 30) / 200 + 0.2 * (fit - 0.5) + Pl.traitOdds(w, p, 'ASK_RAISE'), 0.03, 0.8);
    const params = { job: job.title, boss: P.name(boss), biz: biz.name };
    if (R.next() >= yes) { setBond(w, boss.id, bond(w, boss.id) - 2); p.stress = Math.min(100, p.stress + 3); return { code: 'boss_no', params }; }
    job.salary = Math.round(job.salary * 1.08 / 1000) * 1000;
    setBond(w, boss.id, bond(w, boss.id) + 2);
    P.log(w, p, `${P.name(boss)} gave a raise after asking (${U.fmtMoney(job.salary)}/mo)`, 'career', 0);
    return { code: 'boss_yes', params: Object.assign(params, { pay: U.fmtMoney(job.salary) }) };
  };
  // ---- Business moments (BZ-xxx from ChatGPT, Nov 2026): the situations and the people they name ----
  // bizHiring: you own a business with an open post and a relative out of work qualifies ({relative}, {partner});
  // bizStaff: someone works for you ({worker}: the longest-serving); bizLosing: your business lost money last month
  // and has staff ({worker}: the newest, the one a layoff would hit); bizBoss / bizFamilyBoss: you work for a
  // resident's business, a stranger's or a relative's ({boss}).
  const related = (p, q) => p.parents.includes(q.id) || p.children.includes(q.id) || q.id === p.partnerId || q.parents.some(id => p.parents.includes(id));
  const partnerName = (w, p) => { const q = p.partnerId !== null ? w.people[p.partnerId] : null; return q && q.alive ? P.name(q) : ''; };
  const relJobless = (w, p) => {
    const ops = Pl.staffPosts(w, p).filter(x => x.have < x.n);
    if (!ops.length) return null;
    for (const q of known(w, p).filter(q => related(p, q) && !q.job && !q.enrol && !q.retired && q.manages < 0).sort((a, c) => a.id - c.id)) {
      const o = ops.find(x => P.hasCred(q, C.JOB_BY_ID[x.job].req));
      if (o) return { q, job: o.job };
    }
    return null;
  };
  const staffNow = (w, p) => { const b = on(w) && myBiz(w, p); return b ? BS().staffOf(w, b).filter(here) : []; };
  const byStart = (list, dir) => list.slice().sort((a, c) => dir * (a.job.startDay - c.job.startDay) || a.id - c.id)[0];
  const bossNow = (w, p) => (on(w) && P.isAdult(w, p) ? Pl.bossOf(w, p) : null);
  Object.assign(Pl.CONDITIONS, {
    bizHiring: (w, p) => on(w) && !!myBiz(w, p) && !!relJobless(w, p),
    bizStaff: (w, p) => staffNow(w, p).length > 0,
    bizLosing: (w, p) => staffNow(w, p).length > 0 && myBiz(w, p).lastProfit < 0,
    bizBoss: (w, p) => { const bb = bossNow(w, p); return !!bb && !related(p, bb.boss); },
    bizFamilyBoss: (w, p) => { const bb = bossNow(w, p); return !!bb && related(p, bb.boss); },
  });
  const person = (k, q) => ({ [k]: q ? P.name(q) : '', pid: q ? q.id : -1 });
  Object.assign(Pl.PARAMS, {
    bizHiring: (w, p) => { const r = relJobless(w, p); return Object.assign(person('relative', r && r.q), { job: r ? r.job : '', partner: partnerName(w, p) }); },
    bizStaff: (w, p) => person('worker', byStart(staffNow(w, p), 1)),
    bizLosing: (w, p) => Object.assign(person('worker', byStart(staffNow(w, p), -1)), { partner: partnerName(w, p) }),
    bizBoss: (w, p) => { const bb = bossNow(w, p); return person('boss', bb && bb.boss); },
    bizFamilyBoss: (w, p) => { const bb = bossNow(w, p); return person('boss', bb && bb.boss); },
  });
  // The requests a business moment makes: the job offer to the relative it names, a raise for / letting go of the worker.
  Object.assign(Pl.TARGETS, {
    bizOfferRel: (w, p, item) => (item && item.params && item.params.pid >= 0 && item.params.job ? { pid: item.params.pid, job: item.params.job } : null),
    bizWorker: (w, p, item) => (item && item.params && item.params.pid >= 0 ? { pid: item.params.pid } : null),
  });
})(globalThis.LES = globalThis.LES || {});
