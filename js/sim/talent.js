// Talent careers, step 1 (rules revision 18, Dec 2026; plan approved Dec 2 2026): the talent engine.
// - Four fields (FIELDS): music, art, acting, e-sports. Each needs its own abilities and suits a personality, has
//   peak ages, and is more or less popular in each country (e-sports mostly with the young).
// - A person who practises has p.talent = { id, skill (0-100), best, teacher, since, last, fame?, gigs?, stopped? }.
//   Skill is their own (like sport's), so childhood practice is kept. The hidden gift is the field's abilities in the
//   person's potential; it speeds practice.
// - Rating (0-100): 50% the field's abilities now, 45% skill, up to +-5 from the personality that suits the field.
// - Practice (monthly): faster for children, the gifted and the disciplined, and with a teacher; harder near the top.
//   E-sports reflexes fade after 28; any skill fades slowly after three months without practice.
// - Teachers are real townspeople who got good (best skill 55+): up to 6 students for a monthly fee, paid by the
//   student or a parent through the town's books (counted as gigs).
// - Realistic earnings: most stay amateurs. Adults rated 60+ may play paid gigs, sell work or stream: side money in
//   some months, not others (semi-professional, keeping the day job). The very best (rated 72+) may turn professional:
//   a talent job outside the job market (musician, artist, actor, pro gamer), on a one-year contract that is renewed
//   only while they stay good and known; the base pay is modest and uneven royalties come with fame.
// - Fame (0-100) grows with paid work and fades without; the shared famous-people list (with athletes) is in the UI.
// - Balance (step 7): a town supports about 2.5% of its workers as professionals (at least one), and a professional does
//   not browse the job board (actions.js); fame grows more slowly, so only the very best near 100.
// Older rules revisions never call any of this, so their histories and the stored fingerprints are unchanged.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P;
  const TA = LES.Talent = {};
  TA.REV = 18;
  TA.enabled = cfg => !!cfg && cfg.rulesRev >= TA.REV && cfg.talent !== 'off';
  TA.on = w => !!w && TA.enabled(w.cfg);
  const W6 = (int, str, per, cha, agi, end) => [int, str, per, cha, agi, end]; // C.INT, STR, PER, CHA, AGI, END
  TA.FIELDS = [
    { id: 'music', name: 'music', w: W6(0.15, 0, 0.4, 0.35, 0.1, 0), pers: { dis: 1 }, peak: [20, 45], job: 'musician' },
    { id: 'art', name: 'art', w: W6(0.35, 0, 0.5, 0, 0.15, 0), pers: { pat: 1 }, peak: [25, 65], job: 'artist' },
    { id: 'acting', name: 'acting', w: W6(0.15, 0, 0.25, 0.6, 0, 0), pers: { risk: 0.5, res: 0.5 }, peak: [22, 55], job: 'actor' },
    { id: 'esports', name: 'e-sports', w: W6(0.3, 0, 0.3, 0, 0.4, 0), pers: { res: 0.5, dis: 0.5 }, peak: [16, 27], job: 'gamer' },
  ];
  TA.BY_ID = Object.fromEntries(TA.FIELDS.map(f => [f.id, f]));
  TA.POP = {
    my: { music: 3, art: 2, acting: 1, esports: 2.5 },
    uk: { music: 3, art: 2, acting: 1.5, esports: 1.5 },
    us: { music: 3, art: 2, acting: 2, esports: 2 },
    cn: { music: 3, art: 2.5, acting: 1, esports: 3 },
  };
  // Talent jobs, outside the town's job market; pay follows each country's police wage.
  C.TALENT_JOBS = {
    musician: { id: 'musician', title: 'Musician', req: null, w: W6(0.15, 0, 0.4, 0.35, 0.1, 0), diff: 6, cat: 'office', place: 'hall', talentJob: true, freq: 0 },
    artist: { id: 'artist', title: 'Artist', req: null, w: W6(0.35, 0, 0.5, 0, 0.15, 0), diff: 6, cat: 'office', place: 'hall', talentJob: true, freq: 0 },
    actor: { id: 'actor', title: 'Actor', req: null, w: W6(0.15, 0, 0.25, 0.6, 0, 0), diff: 6, cat: 'office', place: 'hall', talentJob: true, freq: 0 },
    gamer: { id: 'gamer', title: 'Pro Gamer', req: null, w: W6(0.3, 0, 0.3, 0, 0.4, 0), diff: 6, cat: 'office', place: 'mall', talentJob: true, freq: 0 },
  };
  const PAY = { musician: 0.8, artist: 0.7, actor: 0.9, gamer: 0.9 };
  LES.Countries.on('talent jobs', () => { const base = C.JOB_BY_ID.police ? C.JOB_BY_ID.police.salary : 3000; for (const [k, j] of Object.entries(C.TALENT_JOBS)) { j.salary = Math.round(base * PAY[k] / 100) * 100; C.JOB_BY_ID[k] = j; } });
  TA.STUDENTS_MAX = 6;
  TA.TEACH_MIN = 55; // the best skill a teacher needs
  TA.SEMI = 60; TA.PRO = 72; TA.KEEP = 66;
  TA.PRO_SHARE = 0.025; // (step 7, balance: a town supports about 2.5% of its workers as talent professionals, at least one)
  const st = w => w.talent || (w.talent = { started: 0, stopped: 0, taught: 0, fees: 0, gigs: 0, gigPay: 0, pros: 0, ended: 0, royalties: 0, seeded: false });
  TA.state = st;
  const rng = w => w.rng.talent || (w.rng.talent = new LES.RNG(`${w.cfg.seed}|talent`));
  const here = p => p.alive && !p.away && !p.inst;
  const country = w => LES.Countries.of(w.cfg) || 'my';
  const dot = (a, wts) => a.reduce((s, x, i) => s + x * wts[i], 0); // weights sum to 1: a 0-10 score
  TA.fieldOf = p => (p.talent ? TA.BY_ID[p.talent.id] : null);
  TA.name = id => (TA.BY_ID[id] ? TA.BY_ID[id].name : id);
  TA.active = p => !!p.talent && p.talent.stopped === undefined;
  TA.fit = (p, f) => dot(p.att, f.w);
  TA.gift = (p, f) => dot(p.pot, f.w);
  TA.persBonus = (p, f) => Object.entries(f.pers).reduce((a, [k, v]) => a + v * (p.pers[k] - 50) / 50 * 5, 0);
  TA.rating = function (p) {
    const f = TA.fieldOf(p);
    return f ? U.clamp(5 * TA.fit(p, f) + 0.45 * p.talent.skill + TA.persBonus(p, f), 0, 100) : 0;
  };
  TA.isPro = p => !!p.job && !!p.job.talent;
  // The level a person works at (for the cards and the report).
  TA.level = (w, p) => (!TA.active(p) ? 'none' : TA.isPro(p) ? 'pro' : p.talent.semi ? 'semi' : P.age(w, p) < 18 ? 'school' : 'hobby');
  TA.ageGain = a => (a < 12 ? 1.3 : a < 18 ? 1.15 : a < 26 ? 1 : a < 40 ? 0.85 : 0.7);
  // A teacher's quality (0-1): their own best skill, charisma, intelligence, patience and experience.
  TA.teachQ = (w, c) => (!c || !c.talent ? 0 : U.clamp(0.5 * c.talent.best / 100 + 0.15 * c.att[C.CHA] / 10 + 0.15 * c.att[C.INT] / 10 + 0.15 * c.pers.pat / 100 + Math.min(0.05, (c.talent.taught || 0) / 400), 0, 1));
  TA.teachF = q => 1.3 + 0.6 * q;
  TA.fee = (w, q) => Math.round(w.px(100 + 250 * q) / 100) * 100;
  // Skill gained in a month of practice.
  TA.gain = (w, p, teachQ) => TA.gainAt(p, TA.fieldOf(p), P.age(w, p), p.talent.skill, teachQ, p.talent.load, p.talent.group);
  // (the same, for any age, skill, teacher, load and group: Play a Life's time estimate uses it)
  TA.gainAt = (p, f, a, skill, teachQ, load, group) => 0.8 * TA.ageGain(a) * (0.5 + TA.gift(p, f) / 10) * (0.7 + 0.6 * p.pers.dis / 100) * (teachQ >= 0 ? TA.teachF(teachQ) : 1) * Math.max(0, 1 - skill / 105)
    * (load === 'hard' ? 1.4 : load === 'light' ? 0.6 : 1) * (group ? 1.15 : 1); // (Play a Life: how hard you practise, and your band or group)
  // How likely a field is for this person at this age (the country's taste, their gift; e-sports for the young).
  const ageTaste = (f, a) => (f.id !== 'esports' ? 1 : a < 10 ? 0.2 : a < 30 ? 1.3 : a < 40 ? 0.4 : 0.05);
  TA.pick = function (w, p, R) {
    const pop = TA.POP[country(w)] || TA.POP.my, a = P.age(w, p);
    const ws = TA.FIELDS.map(f => (pop[f.id] || 1) * ageTaste(f, a) * Math.exp((TA.gift(p, f) - 5) / 1.5));
    let x = R.next() * ws.reduce((s, v) => s + v, 0);
    for (let i = 0; i < ws.length; i++) { x -= ws[i]; if (x <= 0) return TA.FIELDS[i]; }
    return TA.FIELDS[TA.FIELDS.length - 1];
  };
  TA.start = function (w, p, f, skill) {
    if (p.talent && p.talent.id !== f.id) for (const q of w.living) if (q.talent && q.talent.teacher === p.id) q.talent.teacher = -1; // a teacher who changes field lets their students go
    p.talent = { id: f.id, skill: skill || 0, best: skill || 0, teacher: -1, since: w.day, last: w.day };
    st(w).started++;
  };
  TA.stop = function (w, p) {
    if (!p.talent) return;
    p.talent.teacher = -1; p.talent.semi = undefined; p.talent.stopped = w.day; st(w).stopped++;
  };
  const startP = (w, p, a) => (a < 6 ? 0 : a < 18 ? 0.01 : a < 41 ? 0.0018 : a <= 70 ? 0.0008 : 0) * (0.6 + (p.att[C.PER] + p.att[C.CHA]) / 25);
  const stopP = (w, p, a) => (a < 18 ? 0.007 : a < 30 ? 0.008 : a < 50 ? 0.01 : 0.015) * (p.job && a >= 18 && !TA.isPro(p) ? 1.2 : 1) * (1.3 - 0.6 * p.pers.dis / 100) * (p.talent.semi ? 0.5 : 1) * (TA.rating(p) >= 65 ? 0.4 : 1); // (the good rarely give it up)
  // A starting town: people of every age already practise, with the skill of their years.
  function seed(w) {
    const R = rng(w);
    for (const p of w.living) {
      if (!here(p) || p.talent) continue;
      const a = P.age(w, p);
      if (a < 6 || a > 75) continue;
      if (R.next() >= (a < 18 ? 0.3 : a < 30 ? 0.18 : a < 45 ? 0.12 : 0.08)) continue;
      const f = TA.pick(w, p, R), years = Math.min(a - 6, 15) * R.next();
      TA.start(w, p, f, 0);
      for (let m = 0; m < years * 12; m += 3) p.talent.skill = Math.min(100, p.talent.skill + 3 * 0.8 * TA.ageGain(6 + m / 12) * (0.5 + TA.gift(p, f) / 10) * (0.7 + 0.6 * p.pers.dis / 100) * Math.max(0, 1 - p.talent.skill / 105));
      p.talent.skill = Math.round(p.talent.skill * 10) / 10; p.talent.best = p.talent.skill;
    }
    const s = st(w); s.seeded = true; s.started = 0;
  }
  TA.payer = function (w, p) {
    if (P.isAdult(w, p)) return p;
    return p.parents.map(id => w.people[id]).filter(q => q && here(q) && P.isAdult(w, q)).sort((a, b) => b.cash - a.cash || a.id - b.id)[0] || null;
  };
  const playedId = w => (w.player && w.player.played && w.player.id >= 0 ? w.player.id : -1); // Play a Life: once you have acted, the played character makes their own talent choices
  TA.teachers = (w, fid) => w.living.filter(c => here(c) && c.talent && c.talent.id === fid && c.talent.best >= TA.TEACH_MIN && (c.id !== playedId(w) || !!c.talent.teaching) && P.isAdult(w, c) && P.age(w, c) >= 22 && P.age(w, c) <= 75);
  TA.studentsOf = (w, c) => w.living.filter(q => q.talent && q.talent.teacher === c.id && here(q));
  TA.findTeacher = function (w, p, counts) {
    const pay = TA.payer(w, p);
    if (!pay) return null;
    return TA.teachers(w, p.talent.id).filter(c => c !== p && c !== pay && c.talent.teacher !== p.id && c.talent.best >= p.talent.skill + 10 && (counts.get(c.id) || 0) < TA.STUDENTS_MAX) // (a teacher is clearly better, and never one of your own students)
      .map(c => ({ c, q: TA.teachQ(w, c) })).filter(x => pay.cash - 2 * pay.mcost >= 3 * TA.fee(w, x.q)).sort((a, b) => b.q - a.q || a.c.id - b.c.id)[0] || null;
  };
  TA.wage = (w, job, r) => Math.round(w.px(C.TALENT_JOBS[job].salary * w.macro().wageMult * U.clamp(0.5 + (r - 70) / 30, 0.5, 2)) / 1000) * 1000;
  const WORK = { musician: 'artscentre', artist: 'artscentre', actor: 'artscentre', gamer: 'gamingcafe' }; // once the town has its arts centre (js/sim/talent-scene.js)
  const place = (w, job) => { const B = w.town.byKind, k = C.TALENT_JOBS[job].place, a = WORK[job]; return B[a] !== undefined ? B[a] : B[k] !== undefined ? B[k] : B.hall !== undefined ? B.hall : 0; };
  TA.place = place;
  const free = (w, p) => here(p) && P.isAdult(w, p) && !p.retired && p.manages < 0 && !(p.job && (p.job.sport || p.job.talent)) && p.id !== playedId(w) && !p.enrol;
  const income = (w, p, amt) => { w.ledger.pay('EMPLOYER', p, 'cash', amt); p.earned.gigs += amt; p.monthIncome += amt; };

  // Earnings: paid gigs for the good (some months), professional contracts for the best, royalties with fame.
  function earn(w, R) {
    const s = st(w);
    let room = Math.max(1, Math.round(w.living.filter(p => here(p) && p.job).length * TA.PRO_SHARE)) - w.living.filter(p => here(p) && TA.isPro(p)).length; // places for new professionals
    for (const p of w.living) {
      const t = p.talent;
      if (!t) continue;
      if (TA.isPro(p) && p.job.contractEnd <= w.day) { // the yearly review: renewed while still good and known
        const r = TA.rating(p);
        if (TA.active(p) && here(p) && r >= TA.KEEP && ((t.fame || 0) >= 10 || R.next() < 0.6)) { p.job.contractEnd = w.day + 365; p.job.salary = Math.max(p.job.salary, TA.wage(w, p.job.jobId, r)); }
        else { LES.Labour.endJob(w, p, 'contract ended'); s.ended++; }
      }
      if (!TA.active(p) || !here(p)) continue;
      const a = P.age(w, p), r = TA.rating(p), f = TA.fieldOf(p);
      if (!P.isAdult(w, p) || p.retired && a > 75) continue;
      // Semi-professional: rated 60+, paid in some months (uneven), while keeping a day job.
      if (!TA.isPro(p)) {
        if (!t.semi && r >= TA.SEMI && R.next() < 0.04) { t.semi = w.day; P.log(w, p, `Was paid for ${f.id === 'music' ? 'a gig' : f.id === 'art' ? 'a painting' : f.id === 'acting' ? 'a part in a play' : 'streaming games'} for the first time`, 'career', 0); }
        else if (t.semi && r < TA.SEMI - 5) t.semi = undefined;
        // (an agency finds more work and takes 15% of the pay)
        if (t.semi && R.next() < (t.agent ? 0.65 : 0.45)) { const amt = Math.round(w.px((80 + 14 * (r - TA.SEMI)) * (0.5 + R.next()) * (t.agent ? 0.85 : 1)) / 10) * 10; if (amt > 0) { income(w, p, amt); t.gigs = (t.gigs || 0) + 1; s.gigs++; s.gigPay += amt; } }
      }
      // Turning professional: the very best, in their working years, a few each year.
      if (room > 0 && free(w, p) && r >= TA.PRO - (t.agent ? 2 : 0) && a <= f.peak[1] + 10 && R.next() < (t.agent ? 0.25 : 0.12)) {
        const pay = TA.wage(w, f.job, r);
        if (!p.job || p.job.salary < pay * 1.3 || p.pers.risk > 65) { // the daring give up a better-paid job for it
          LES.Labour.hire(w, p, { job: C.TALENT_JOBS[f.job], salary: pay, place: place(w, f.job) }, 1);
          Object.assign(p.job, { talent: true, contractEnd: w.day + 365 }); t.semi = undefined; s.pros++; room--;
        }
      }
      // Fame: grows with paid work, fades without; the famous earn uneven royalties (records, prints, roles, sponsors).
      const gain = (TA.isPro(p) ? Math.max(0, (r - 62) / 20) : t.semi ? Math.max(0, (r - 60) / 60) : 0) * (t.agent ? 1.3 : 1);
      t.fame = U.clamp(Math.round(((t.fame || 0) * 0.985 + gain) * 10) / 10, 0, 100);
      if (!t.fame) delete t.fame;
      if (t.fame >= 30) { const amt = Math.round(w.px(60 * (t.fame - 30) * (0.6 + p.att[C.CHA] / 25) * (0.3 + 1.4 * R.next())) / 100) * 100; if (amt > 0) { income(w, p, amt); s.royalties += amt; } }
    }
    for (const p of w.living) if (p.talent && p.talent.fame && !TA.active(p)) { p.talent.fame = Math.round(p.talent.fame * 0.97 * 10) / 10; if (p.talent.fame < 0.5) delete p.talent.fame; } // (a retired star is slowly forgotten)
  }

  TA.month = function (w) {
    if (!TA.on(w)) return;
    const s = st(w);
    if (!s.seeded) seed(w);
    const R = rng(w), counts = new Map(), me = playedId(w);
    for (const p of w.living) if (p.talent && p.talent.teacher >= 0) counts.set(p.talent.teacher, (counts.get(p.talent.teacher) || 0) + 1);
    for (const p of w.living) {
      if (!here(p)) continue;
      const a = P.age(w, p);
      if (!TA.active(p)) {
        if (p.id === me) continue;
        if (a <= 70 && R.next() < startP(w, p, a)) { const old = p.talent, f = old && R.next() < 0.7 ? TA.BY_ID[old.id] : TA.pick(w, p, R); TA.start(w, p, f, old && old.id === f.id ? old.skill : 0); if (old && old.id === f.id) { p.talent.best = old.best; p.talent.taught = old.taught; if (old.fame) p.talent.fame = old.fame; } }
        else if (p.talent && w.day - p.talent.stopped > 90) p.talent.skill = Math.max(0, Math.round((p.talent.skill - 0.3) * 10) / 10); // (an old skill fades)
        continue;
      }
      const t = p.talent;
      if (p.id !== me && !TA.isPro(p) && (a > 80 || R.next() < stopP(w, p, a))) { if (t.teacher >= 0) counts.set(t.teacher, counts.get(t.teacher) - 1); TA.stop(w, p); continue; }
      // The teacher: kept while here and paid; else maybe look for one (children far more than adults).
      let tc = t.teacher >= 0 ? w.people[t.teacher] : null;
      if (tc && (!here(tc) || !tc.talent || tc.talent.id !== t.id)) { counts.set(tc.id, counts.get(tc.id) - 1); tc = null; t.teacher = -1; }
      if (tc) {
        const fee = TA.fee(w, TA.teachQ(w, tc)), pay = TA.payer(w, p);
        if (pay && pay !== tc && pay.cash - pay.mcost >= fee && w.ledger.move(pay, 'cash', tc, 'cash', fee)) { tc.earned.gigs += fee; tc.monthIncome += fee; s.fees += fee; }
        else { counts.set(tc.id, counts.get(tc.id) - 1); tc = null; t.teacher = -1; }
        if (tc && a >= 18 && R.next() < 0.02) { counts.set(tc.id, counts.get(tc.id) - 1); tc = null; t.teacher = -1; } // (adults stop lessons after a while)
      } else if (p.id !== me && !TA.isPro(p) && a >= 6 && R.next() < 0.03 * (0.5 + p.pers.dis / 100 + (a < 18 ? 0.6 : 0))) {
        const f = TA.findTeacher(w, p, counts);
        if (f) { t.teacher = f.c.id; tc = f.c; counts.set(f.c.id, (counts.get(f.c.id) || 0) + 1); f.c.talent.taught = (f.c.talent.taught || 0) + 1; s.taught++; }
      }
      // A month of practice.
      const oq = !tc && t.outside && p.id === me && TA.outsideLesson ? TA.outsideLesson(w, p) : -1; // (Play a Life: paid lessons in the city)
      t.skill = Math.round(Math.min(100, t.skill + TA.gain(w, p, tc ? TA.teachQ(w, tc) : oq >= 0 ? oq : TA.isPro(p) ? 0.5 : -1)) * 10) / 10;
      if (t.id === 'esports' && a > 28) t.skill = Math.max(0, Math.round((t.skill - 0.3) * 10) / 10); // reflexes fade
      t.best = Math.max(t.best, t.skill); t.last = w.day;
      if (!TA.isPro(p)) p.stress = Math.max(0, p.stress - 1); // a hobby eases stress a little
    }
    earn(w, R);
  };

  // Checks for World.checkInvariants.
  TA.check = function (w) {
    const errs = [], counts = new Map();
    for (const p of w.living) {
      const t = p.talent;
      if (p.job && p.job.talent && (!C.TALENT_JOBS[p.job.jobId] || !t)) errs.push(`talent: ${p.id} has a talent job ${p.job.jobId} with no talent`);
      if (!t) continue;
      if (!TA.BY_ID[t.id]) errs.push(`talent: ${p.id} has an unknown field ${t.id}`);
      if (!(t.skill >= 0 && t.skill <= 100) || t.best + 1e-9 < t.skill) errs.push(`talent: ${p.id} skill ${t.skill} best ${t.best}`);
      if (t.fame !== undefined && !(t.fame >= 0 && t.fame <= 100)) errs.push(`talent: ${p.id} fame ${t.fame}`);
      if (t.teacher >= 0) {
        const c = w.people[t.teacher];
        if (!c || !c.talent || c.talent.id !== t.id || c === p) errs.push(`talent: ${p.id} has a teacher ${t.teacher} who does not teach ${t.id}`);
        else if (c.talent.teacher === p.id) errs.push(`talent: ${p.id} and ${c.id} teach each other`);
        if (!TA.active(p)) errs.push(`talent: ${p.id} stopped but keeps a teacher`);
        counts.set(t.teacher, (counts.get(t.teacher) || 0) + 1);
      }
    }
    for (const [id, n] of counts) if (n > TA.STUDENTS_MAX) errs.push(`talent: teacher ${id} has ${n} students`);
    return errs;
  };
  // For the report, the cards and the balance checks.
  TA.summary = function (w) {
    const L = w.living.filter(here), act = L.filter(TA.active), by = {}, lv = { school: 0, hobby: 0, semi: 0, pro: 0 };
    for (const p of act) { by[p.talent.id] = (by[p.talent.id] || 0) + 1; lv[TA.level(w, p)]++; }
    const kids = L.filter(p => P.age(w, p) >= 6 && P.age(w, p) < 18), adults = L.filter(p => P.isAdult(w, p)), workers = L.filter(p => p.job).length;
    const teachers = new Set(act.filter(p => p.talent.teacher >= 0).map(p => p.talent.teacher));
    const pros = L.filter(TA.isPro);
    return { active: act.length, by, levels: lv, kidShare: kids.length ? kids.filter(TA.active).length / kids.length : 0, adultShare: adults.length ? adults.filter(TA.active).length / adults.length : 0,
      teachers: teachers.size, students: act.filter(p => p.talent.teacher >= 0).length, pros: pros.length, proShare: workers ? pros.length / workers : 0,
      proPay: pros.length ? Math.round(pros.reduce((s, p) => s + p.job.salary, 0) / pros.length) : 0, famous: L.filter(p => p.talent && p.talent.fame >= 30).length,
      top: act.map(p => ({ id: p.id, field: p.talent.id, rating: Math.round(TA.rating(p)), fame: Math.round(p.talent.fame || 0) })).sort((a, b) => b.rating - a.rating).slice(0, 5), stats: Object.assign({}, st(w)) };
  };

  LES.Systems.register({
    id: 'talent', order: 152, enabled: TA.enabled,
    month: TA.month,
    invariants(w, errs) { errs.push(...TA.check(w)); },
    hash(w, parts) { const s = st(w); let sk = 0, n = 0; for (const p of w.living) if (TA.active(p)) { n++; sk += p.talent.skill; } parts.push(n, Math.round(sk), s.started, s.pros, s.gigs); },
    snapshot(w, row) { let n = 0, pros = 0; for (const p of w.living) { if (TA.active(p) && here(p)) n++; if (TA.isPro(p)) pros++; } row.talent = n; row.talentPros = pros; },
  });
})(globalThis.LES = globalThis.LES || {});
