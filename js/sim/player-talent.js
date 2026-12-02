// Play a Life, talent careers step 4 (Dec 2026): your talent (js/sim/talent.js, talent-scene.js).
// Once you have acted, the town no longer starts, stops, teaches, signs or scams the played character by itself.
// - TAKE_UP_TALENT { field }: music, art, acting or e-sports (6-75). Picking up an old field keeps its skill.
// - PRACTISE { load }: light / normal / hard (it stays until you change it). Hard: faster, more stress.
// - FIND_TEACHER { pid } / LEAVE_TEACHER: a better townsperson decides whether to teach you (places, fee, your level).
// - JOIN_GROUP / LEAVE_GROUP: a band, a theatre group, an art circle or an e-sports team with townspeople of your
//   field: practice a little faster, a little happier.
// - ENTER_CONTEST: an open contest now against a simulated field: a place, a small prize (adults) and fame.
// - SHOWCASE: exhibit, release, put on a showreel or stream: maybe a hit (fame, money for adults), maybe a flop.
// - SIGN_AGENT (16+): a real agency signs the good (semi-professional or professional); a fake agent may ask for a
//   fee: you spot them or you lose it.
// - GO_PRO (18+): ask for a professional contract (the very best only); BECOME_TEACHER (22+, best skill 55+).
// - QUIT_TALENT: give it up (a talent job ends: back to the ordinary job market).
// - COPY_WORK (18+, music or art): pass off a better rival's work as yours; maybe caught: fame lost and a feud.
// - LIMIT_GAMING { pid }: as a parent, limit a child's gaming for six months.
// Monthly: a child who games hard does worse at school and is stressed; parents notice and may set a limit.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, Pl = LES.Player, TA = LES.Talent;
  const TS = () => LES.TalentScene;
  const st = w => w.player;
  const on = w => !!TA && TA.on(w);
  const here = q => !!q && q.alive && !q.away && !q.inst;
  const active = p => !!p.talent && TA.active(p);
  const name = q => P.name(q);
  const fieldP = p => ({ field: { key: `ta.lc.${p.talent ? p.talent.id : ''}` } });
  const bond = (w, id) => { const b = st(w).bonds || {}; return b[id] === undefined ? 30 : b[id]; };
  const setBond = (w, id, v) => { (st(w).bonds = st(w).bonds || {})[id] = U.clamp(Math.round(v), 0, 100); };
  const minor = (w, p) => !P.isAdult(w, p);
  const fame = (p, n) => { const t = p.talent; t.fame = U.clamp(Math.round(((t.fame || 0) + n) * 10) / 10, 0, 100); if (!t.fame) delete t.fame; };
  const income = (w, p, amt) => { w.ledger.pay('EMPLOYER', p, 'cash', amt); p.earned.gigs += amt; p.monthIncome += amt; };
  const limited = (w, p) => !!p.talent && p.talent.id === 'esports' && minor(w, p) && (st(w).gameLimit || 0) > w.day;
  Pl.TALENT_LOADS = { light: 1, normal: 1, hard: 1 };
  const GROUP = { music: 'band', art: 'circle', acting: 'theatre', esports: 'team' };
  // The people you would play with: here, practising your field, within 12 years of your age (nearest first).
  Pl.talentMates = (w, p) => (!active(p) ? [] : w.living.filter(q => here(q) && q !== p && active(q) && q.talent.id === p.talent.id && Math.abs(P.age(w, q) - P.age(w, p)) <= 12)
    .sort((a, b) => Math.abs(P.age(w, a) - P.age(w, p)) - Math.abs(P.age(w, b) - P.age(w, p)) || a.id - b.id));
  // A better rival in your field (whose work you could copy).
  const rivalOf = (w, p) => { const r = TA.rating(p); return w.living.filter(q => here(q) && q !== p && active(q) && q.talent.id === p.talent.id && TA.rating(q) > r && (q.talent.semi || TA.isPro(q))).sort((a, b) => TA.rating(b) - TA.rating(a) || a.id - b.id)[0] || null; };

  Object.assign(Pl.HANDLERS, {
    TAKE_UP_TALENT: {
      hours: 1, cooldown: 30, minAge: 6, maxAge: 75, key: a => `talent:${a.field}`,
      check(w, p, a) { return !on(w) ? 'off' : !TA.BY_ID[a.field] ? 'bad_args' : active(p) && p.talent.id === a.field ? 'already' : null; },
      params(w, p, a) { return { field: { key: `ta.lc.${a.field}` } }; },
      run(w, p, a) {
        const old = p.talent, same = old && old.id === a.field;
        if (active(p)) TA.stop(w, p);
        TA.start(w, p, TA.BY_ID[a.field], same ? old.skill : 0);
        if (same) for (const k of ['best', 'taught', 'fame', 'awards', 'gigs', 'teaching']) if (old[k] !== undefined) p.talent[k] = old[k];
        st(w).played = true;
        return { code: 'ok', params: { field: { key: `ta.lc.${a.field}` } } };
      },
    },
    PRACTISE: {
      hours: 0, cooldown: 7, minAge: 6, key: () => 'practise',
      check(w, p, a) { return !on(w) ? 'off' : !active(p) ? 'no_talent' : !Pl.TALENT_LOADS[a.load] ? 'bad_args' : a.load === 'hard' && limited(w, p) ? 'limit' : null; },
      params(w, p, a) { return Object.assign(fieldP(p), { load: { key: `ta.load.${a.load}` } }); },
      run(w, p, a) { p.talent.load = a.load === 'normal' ? undefined : a.load; st(w).played = true; return { code: a.load, params: fieldP(p) }; },
    },
    FIND_TEACHER: {
      hours: 2, cooldown: 14, minAge: 6, key: a => `teacher:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        if (!active(p)) return 'no_talent';
        const c = w.people[a.pid];
        if (!here(c) || c === p || !c.talent || c.talent.id !== p.talent.id || c.talent.best < TA.TEACH_MIN || c.talent.teacher === p.id || !P.isAdult(w, c)) return 'not_found';
        if (p.talent.teacher === c.id) return 'already';
        if (c.talent.best < p.talent.skill + 10) return 'not_better';
        if (TA.studentsOf(w, c).length >= TA.STUDENTS_MAX) return 'full';
        const pay = TA.payer(w, p), fee = TA.fee(w, TA.teachQ(w, c));
        return !pay ? 'no_payer' : pay !== c && pay.cash - 2 * pay.mcost < 3 * fee ? 'cant_afford' : null;
      },
      params(w, p, a) { const c = w.people[a.pid]; return { other: c ? name(c) : '', fee: c ? U.fmtMoney(TA.fee(w, TA.teachQ(w, c))) : '' }; },
      run(w, p, a) {
        const c = w.people[a.pid], R = Pl.rng(w), q = TA.teachQ(w, c), params = { other: name(c), fee: U.fmtMoney(TA.fee(w, q)) };
        st(w).played = true;
        const yes = U.clamp(0.5 + (TA.rating(p) - 50 * q) / 120 + (bond(w, c.id) - 30) / 200 + (Pl.traitOdds ? Pl.traitOdds(w, p, 'FIND_TEACHER') : 0), 0.1, 0.9);
        if (R.next() >= yes) return { code: 'refused', params };
        p.talent.teacher = c.id; c.talent.taught = (c.talent.taught || 0) + 1; TA.state(w).taught++; setBond(w, c.id, bond(w, c.id) + 3);
        return { code: 'ok', params };
      },
    },
    LEAVE_TEACHER: {
      hours: 0, cooldown: 0, key: () => 'leaveteacher',
      check(w, p) { return p.talent && p.talent.teacher >= 0 ? null : 'no_teacher'; },
      params(w, p) { const c = p.talent && w.people[p.talent.teacher]; return { other: c ? name(c) : '' }; },
      run(w, p) { const c = w.people[p.talent.teacher]; p.talent.teacher = -1; st(w).played = true; return { code: 'ok', params: { other: c ? name(c) : '' } }; },
    },
    JOIN_GROUP: {
      hours: 3, cooldown: 30, minAge: 8, key: () => 'group',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_talent' : p.talent.group ? 'already' : Pl.talentMates(w, p).length < 2 ? 'no_one' : null; },
      params(w, p) { return { group: { key: `ta.group.${p.talent ? GROUP[p.talent.id] : 'band'}` } }; },
      run(w, p) {
        const mates = Pl.talentMates(w, p).slice(0, 4), params = { group: { key: `ta.group.${GROUP[p.talent.id]}` }, names: mates.slice(0, 3).map(q => q.first.split(' ')[0]).join(', ') };
        p.talent.group = w.day; st(w).talentGroup = mates.map(q => q.id); st(w).played = true;
        for (const q of mates) setBond(w, q.id, bond(w, q.id) + 2);
        p.happy = Math.min(100, p.happy + 3);
        return { code: 'ok', params };
      },
    },
    LEAVE_GROUP: {
      hours: 0, cooldown: 0, key: () => 'leavegroup',
      check(w, p) { return p.talent && p.talent.group ? null : 'no_group'; },
      params(w, p) { return { group: { key: `ta.group.${p.talent ? GROUP[p.talent.id] : 'band'}` } }; },
      run(w, p) { const params = { group: { key: `ta.group.${GROUP[p.talent.id]}` } }; p.talent.group = undefined; st(w).talentGroup = null; st(w).played = true; return { code: 'ok', params }; },
    },
    ENTER_CONTEST: {
      hours: 6, cooldown: 30, minAge: 8, key: () => 'contest',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_talent' : null; },
      params: (w, p) => fieldP(p),
      run(w, p) {
        const R = Pl.rng(w), a = P.age(w, p), lvl = a < 18 ? 28 + (a - 6) * 2.5 : 52;
        const all = Array.from({ length: 7 }, () => ({ v: R.normal(lvl, 8), me: false })).concat([{ v: TS().perf(w, p, R), me: true }]).sort((x, y) => y.v - x.v);
        const place = all.findIndex(x => x.me), params = Object.assign(fieldP(p), { place: place + 1, n: all.length });
        st(w).played = true;
        p.stress = Math.max(0, p.stress - 1);
        if (place < 3) {
          fame(p, [1.5, 1, 0.5][place]);
          if (!minor(w, p)) { const amt = w.px([1000, 500, 250][place]); income(w, p, amt); params.prize = U.fmtMoney(amt); }
          if (place === 0) P.log(w, p, `Won an open ${TA.name(p.talent.id)} contest`, 'arts', 0);
        } else p.happy = Math.max(0, p.happy - 2);
        return { code: `place${Math.min(place, 3)}${place < 3 && !minor(w, p) ? 'p' : ''}`, params };
      },
    },
    SHOWCASE: {
      hours: 6, cooldown: 60, minAge: 12, key: () => 'showcase',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_talent' : TA.rating(p) < 25 ? 'not_ready' : null; },
      params: (w, p) => fieldP(p),
      run(w, p) {
        const R = Pl.rng(w), r = TA.rating(p), x = r + R.normal(0, 10) + (p.talent.fame || 0) / 5 + (p.talent.agent ? 4 : 0), id = p.talent.id;
        st(w).played = true;
        const params = fieldP(p);
        if (x >= 70) { fame(p, 3); if (!minor(w, p)) { const amt = Math.round(w.px(40 * (r - 30) * (0.7 + 0.6 * R.next())) / 10) * 10; income(w, p, amt); params.amt = U.fmtMoney(amt); } p.happy = Math.min(100, p.happy + 5); P.log(w, p, `Had a hit with ${id === 'music' ? 'a song' : id === 'art' ? 'an exhibition' : id === 'acting' ? 'a showreel' : 'a stream'}`, 'arts', 1); return { code: `hit.${id}${params.amt ? '.amt' : ''}`, params }; }
        if (x >= 45) { fame(p, 1); if (!minor(w, p)) { const amt = Math.round(w.px(8 * Math.max(0, r - 30) * (0.5 + R.next())) / 10) * 10; if (amt > 0) { income(w, p, amt); params.amt = U.fmtMoney(amt); } } return { code: `some.${id}${params.amt ? '.amt' : ''}`, params }; }
        p.happy = Math.max(0, p.happy - 3); p.stress = Math.min(100, p.stress + 2);
        return { code: `flop.${id}`, params };
      },
    },
    SIGN_AGENT: {
      hours: 2, cooldown: 90, minAge: 16, key: () => 'agent',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_talent' : p.talent.agent ? 'already' : null; },
      params: (w, p) => fieldP(p),
      run(w, p) {
        const R = Pl.rng(w), t = p.talent, r = TA.rating(p), params = fieldP(p), S = TA.state(w);
        st(w).played = true;
        if ((t.semi || TA.isPro(p)) && r >= 64 && R.next() < 0.5 + (t.fame || 0) / 100) { t.agent = w.day; S.signed = (S.signed || 0) + 1; P.log(w, p, 'Signed with a talent agency', 'arts', 1); return { code: 'ok', params }; }
        if (R.next() < 0.45) { // a fake agent: a fee for "a contract"
          const pay = TA.payer(w, p), fee = Math.round(w.px(800 + 2200 * R.next()) / 100) * 100;
          params.fee = U.fmtMoney(fee);
          const spot = U.clamp(0.25 + p.att[C.INT] / 25 + (p.pers.resp - 50) / 200 + (t.semi || TA.isPro(p) ? 0.15 : 0), 0.1, 0.9);
          if (R.next() < spot || !pay || pay.cash - pay.mcost < fee || !w.ledger.spend(pay, 'cash', 'MERCHANT', fee)) return { code: 'spotted', params };
          P.log(w, p, `Paid ${U.fmtMoney(fee)} to a fake talent agent, who disappeared`, 'arts', 1);
          if (pay !== p) P.log(w, pay, `Paid ${U.fmtMoney(fee)} to a fake talent agent for ${name(p)}`, 'money', 0);
          p.stress = Math.min(100, p.stress + 10); p.happy = Math.max(0, p.happy - 6);
          S.scams = (S.scams || 0) + 1; S.scamLoss = (S.scamLoss || 0) + fee;
          return { code: 'scam', params };
        }
        return { code: 'refused', params };
      },
    },
    GO_PRO: {
      hours: 2, cooldown: 90, adult: true, key: () => 'gopro',
      check(w, p) {
        if (!on(w)) return 'off';
        if (!active(p)) return 'no_talent';
        if (TA.isPro(p)) return 'already';
        if (p.manages >= 0) return 'manager';
        if (p.enrol) return 'studying';
        if (p.job && p.job.sport) return 'athlete';
        if (P.age(w, p) > TA.fieldOf(p).peak[1] + 10) return 'past_peak';
        return TA.rating(p) < TA.PRO - 2 - (p.talent.agent ? 2 : 0) ? 'not_good_enough' : null;
      },
      params: (w, p) => fieldP(p),
      run(w, p) {
        const R = Pl.rng(w), f = TA.fieldOf(p), r = TA.rating(p) + R.normal(0, 3), params = fieldP(p);
        st(w).played = true;
        if (r < TA.PRO - (p.talent.agent ? 2 : 0) || R.next() >= (p.talent.agent ? 0.75 : 0.5)) return { code: 'no_offer', params };
        const pay = TA.wage(w, f.job, TA.rating(p));
        LES.Labour.hire(w, p, { job: C.TALENT_JOBS[f.job], salary: pay, place: TA.place(w, f.job) }, 1);
        Object.assign(p.job, { talent: true, contractEnd: w.day + 365 }); p.talent.semi = undefined; TA.state(w).pros++;
        return { code: 'ok', params: Object.assign(params, { pay: U.fmtMoney(p.job.salary) }) };
      },
    },
    BECOME_TEACHER: {
      hours: 2, cooldown: 30, adult: true, key: () => 'becometeacher',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_talent' : P.age(w, p) < 22 ? 'too_young' : p.talent.best < TA.TEACH_MIN ? 'not_good_enough' : p.talent.teaching ? 'already' : null; },
      params: (w, p) => Object.assign(fieldP(p), { fee: U.fmtMoney(TA.fee(w, TA.teachQ(w, p))) }),
      run(w, p) { p.talent.teaching = w.day; if (p.talent.teacher >= 0) p.talent.teacher = -1; st(w).played = true; return { code: 'ok', params: Object.assign(fieldP(p), { fee: U.fmtMoney(TA.fee(w, TA.teachQ(w, p))) }) }; },
    },
    QUIT_TALENT: {
      hours: 0, cooldown: 30, key: () => 'quittalent',
      check(w, p) { return active(p) ? null : 'no_talent'; },
      params: (w, p) => fieldP(p),
      run(w, p) {
        const params = fieldP(p), pro = TA.isPro(p);
        if (pro) LES.Labour.endJob(w, p, 'gave up their talent career');
        for (const q of TA.studentsOf(w, p)) q.talent.teacher = -1;
        p.talent.teaching = undefined; p.talent.group = undefined; p.talent.load = undefined; st(w).talentGroup = null;
        TA.stop(w, p); st(w).played = true;
        P.log(w, p, `Gave up ${TA.name(p.talent.id)}`, 'arts', 0);
        return { code: pro ? 'ok_pro' : 'ok', params };
      },
    },
    COPY_WORK: {
      hours: 2, cooldown: 180, adult: true, key: () => 'copy',
      check(w, p) { return !on(w) ? 'off' : !active(p) ? 'no_talent' : p.talent.id !== 'music' && p.talent.id !== 'art' ? 'wrong_field' : !rivalOf(w, p) ? 'no_one' : null; },
      params(w, p) { const v = active(p) ? rivalOf(w, p) : null; return Object.assign(fieldP(p), { other: v ? name(v) : '' }); },
      run(w, p) {
        const R = Pl.rng(w), v = rivalOf(w, p), t = p.talent, S = TA.state(w), params = Object.assign(fieldP(p), { other: name(v) });
        st(w).played = true; S.copied = (S.copied || 0) + 1;
        if (R.next() < 0.5) {
          S.caught = (S.caught || 0) + 1;
          fame(p, -10); p.stress = Math.min(100, p.stress + 8);
          P.log(w, p, `Was caught copying ${name(v)}'s work`, 'arts', 1);
          P.log(w, v, `Found that ${name(p)} had copied their work`, 'arts', 1);
          w.pushFeed({ day: w.day, pid: p.id, text: `${name(p)} was caught copying ${name(v)}'s work`, cat: 'arts', imp: 0 });
          if (LES.Ties && LES.Ties.on(w)) LES.Ties.feud(w, v, p, 'copying', 55, { noSides: true });
          st(w).rep = U.clamp((st(w).rep === undefined ? 50 : st(w).rep) - 4, 0, 100);
          return { code: 'caught', params };
        }
        fame(p, 2);
        const amt = Math.round(w.px(30 * Math.max(10, TA.rating(v) - 40)) / 10) * 10; income(w, p, amt); params.amt = U.fmtMoney(amt);
        return { code: 'ok', params };
      },
    },
    LIMIT_GAMING: {
      hours: 1, cooldown: 30, adult: true, key: a => `limit:${a.pid}`,
      check(w, p, a) {
        if (!on(w)) return 'off';
        const q = w.people[a.pid];
        if (!q || !p.children.includes(q.id) || !here(q) || !minor(w, q) || !active(q) || q.talent.id !== 'esports') return 'not_found';
        return (q.talent.limit || 0) > w.day ? 'already' : null;
      },
      params(w, p, a) { const q = w.people[a.pid]; return { other: q ? q.first.split(' ')[0] : '' }; },
      run(w, p, a) {
        const q = w.people[a.pid], params = { other: q.first.split(' ')[0] };
        q.talent.limit = w.day + 180; q.talent.load = 'light';
        q.happy = Math.max(0, q.happy - 4); q.stress = Math.max(0, q.stress - 3); setBond(w, q.id, bond(w, q.id) - 3);
        st(w).played = true;
        return { code: 'ok', params };
      },
    },
  });
  for (const [k, load] of [['PRACTISE_HARD', 'hard'], ['PRACTISE_LIGHT', 'light']]) Pl.HANDLERS[k] = Object.assign({}, Pl.HANDLERS.PRACTISE, { key: () => 'practise', check: (w, p) => Pl.HANDLERS.PRACTISE.check(w, p, { load }), params: (w, p) => Pl.HANDLERS.PRACTISE.params(w, p, { load }), run: (w, p) => Pl.HANDLERS.PRACTISE.run(w, p, { load }) });

  // Monthly: hard practice is stressful; a group cheers you up (and breaks up when it thins out); a child who games
  // hard slips at school, and their parents may notice and set a limit.
  const parentOf = (w, p) => p.parents.map(id => w.people[id]).filter(q => here(q) && P.isAdult(w, q)).sort((a, b) => b.pers.resp - a.pers.resp || a.id - b.id)[0] || null;
  Pl.MONTHLY.push(function (w, p) {
    if (!p || !p.alive || !on(w)) return;
    const s = st(w), t = p.talent;
    if (s.gameLimit && s.gameLimit <= w.day) { s.gameLimit = 0; Pl.journal(w, { kind: 'life', key: 'ta.limitEnd', params: {}, imp: 0 }); }
    for (const id of P.isAdult(w, p) ? p.children : []) { const q = w.people[id]; if (q && q.talent && q.talent.limit && q.talent.limit <= w.day) { q.talent.limit = undefined; if (q.talent.load === 'light') q.talent.load = undefined; } } // (a limit you set ends)
    if (!active(p)) return;
    if (t.load === 'hard') p.stress = Math.min(100, p.stress + 1);
    if (t.group) {
      const g = (s.talentGroup || []).map(id => w.people[id]).filter(q => here(q) && active(q) && q.talent.id === t.id);
      if (!g.length) { t.group = undefined; s.talentGroup = null; Pl.journal(w, { kind: 'life', key: 'ta.groupEnd', params: { group: { key: `ta.group.${GROUP[t.id]}` } }, imp: 1 }); }
      else { p.happy = Math.min(100, p.happy + 1); p.stress = Math.max(0, p.stress - 1); }
    }
    if (t.id === 'esports' && minor(w, p) && P.age(w, p) >= 8) {
      const hard = t.load === 'hard';
      if (hard) { const lost = s.gameCost || 0; if (lost < 0.3) { p.pot[C.INT] = U.clamp(p.pot[C.INT] - 0.004, 0, 10); s.gameCost = lost + 0.004; } p.stress = Math.min(100, p.stress + 1); }
      const g = parentOf(w, p);
      if (g && !limited(w, p) && w.day - (s.gameWorry || -999) >= 120 && Pl.rng(w).next() < (hard ? 0.3 : P.age(w, p) < 13 ? 0.05 : 0.02)) {
        s.gameWorry = w.day;
        Pl.journal(w, { kind: 'life', key: 'ta.worry', params: { parent: g.first.split(' ')[0] }, imp: 1 });
        if (Pl.rng(w).next() < U.clamp(0.25 + g.pers.resp / 200 + (hard ? 0.2 : 0), 0.1, 0.85)) {
          s.gameLimit = w.day + 90; t.load = 'light';
          Pl.journal(w, { kind: 'life', key: 'ta.limit', params: { parent: g.first.split(' ')[0] }, imp: 1 });
        }
      }
    }
  });

  // ---- The Talent card ----
  const DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  const nextDay = (w, m, dom) => { let day = (w.date.year - 1) * 365 + DAYS[m] + dom - 1; if (day < w.day) day += 365; return day; };
  const EV_OF = { art: ['exhibition', 2, 10], music: ['concert', 4, 18], acting: ['theatre', 6, 26], esports: ['tournament', 7, 5] };
  // The next event you would take part in (the town's calendar, js/sim/talent-scene.js).
  Pl.talentNext = function (w, p) {
    if (!active(p)) return null;
    const a = P.age(w, p), t = p.talent, [k, m, dom] = EV_OF[t.id], list = [];
    if (TA.rating(p) >= 30 && (t.id === 'esports' ? a >= 12 && a <= 40 : a >= 14)) list.push({ ev: TS().EVENTS[k], day: nextDay(w, m, dom) });
    if (!P.isAdult(w, p) && a >= 8) list.push({ ev: TS().EVENTS.play, day: nextDay(w, 9, 25) });
    if (a >= 16 && TA.rating(p) >= 68) list.push({ ev: TS().NATIONAL[t.id], day: nextDay(w, 11, 5) });
    return list.sort((x, y) => x.day - y.day)[0] || null;
  };
  Pl.talentCard = function (w, p) {
    if (!on(w) || !p || P.age(w, p) < 6) return null;
    const t = p.talent, out = { on: active(p), field: t ? t.id : null, kids: [] };
    if (P.isAdult(w, p)) out.kids = p.children.map(id => w.people[id]).filter(q => here(q) && minor(w, q) && active(q) && q.talent.id === 'esports').map(q => ({ id: q.id, name: q.first.split(' ')[0], limited: (q.talent.limit || 0) > w.day, hard: q.talent.load === 'hard' }));
    if (!t) return out;
    const tc = t.teacher >= 0 ? w.people[t.teacher] : null, counts = new Map();
    for (const q of w.living) if (q.talent && q.talent.teacher >= 0) counts.set(q.talent.teacher, (counts.get(q.talent.teacher) || 0) + 1);
    const opts = active(p) && !tc ? TA.teachers(w, t.id).filter(c => c !== p && c.talent.teacher !== p.id && c.talent.best >= t.skill + 10 && (counts.get(c.id) || 0) < TA.STUDENTS_MAX)
      .map(c => ({ id: c.id, name: name(c), q: Math.round(TA.teachQ(w, c) * 100), fee: U.fmtMoney(TA.fee(w, TA.teachQ(w, c))) })).sort((x, y) => y.q - x.q || x.id - y.id).slice(0, 3) : [];
    return Object.assign(out, { rating: Math.round(TA.rating(p)), skill: Math.round(t.skill), best: Math.round(t.best), load: t.load || 'normal', level: TA.level(w, p),
      teacher: tc ? { id: tc.id, name: name(tc), q: Math.round(TA.teachQ(w, tc) * 100), fee: U.fmtMoney(TA.fee(w, TA.teachQ(w, tc))) } : null, teachers: opts,
      group: t.group ? GROUP[t.id] : null, groupKind: GROUP[t.id], mates: Pl.talentMates(w, p).length, agent: t.agent || null, fame: Math.round(t.fame || 0), awards: t.awards ? t.awards.n : 0,
      next: Pl.talentNext(w, p), teaching: !!t.teaching, students: t.teaching ? TA.studentsOf(w, p).map(q => ({ id: q.id, name: name(q) })) : [],
      pro: TA.isPro(p), pay: TA.isPro(p) ? U.fmtMoney(p.job.salary) : null, limit: limited(w, p) ? st(w).gameLimit : null, gigs: t.gigs || 0 });
  };

  // ---- Talent moments (TA-xxx, step 5): the situations and the people they name ----
  // talentKid (6-11) / talentTeen (12-17): you practise ({parent}; a {friend} of your field for teens, or a classmate);
  // talentGaming: a child in e-sports whose parent is here (worry, limits); talentEvent: your field's town event or
  // the nationals in the next 14 days; talentSemi: paid now and then; talentPro: a professional; talentStruggling:
  // 22-45, practising, good (45+) but not a pro, short of money or without a job; talentTeacher: you teach a child
  // whose parent is here ({student}, {parent}); talentParent: your child practises ({child}); talentRival: a better
  // rival in music or art ({rival}) for the copying stories.
  const ageOf = (w, q) => P.age(w, q);
  const teacherOf = (w, p) => { const c = active(p) && p.talent.teacher >= 0 ? w.people[p.talent.teacher] : null; return here(c) ? c : null; };
  const friendOf = (w, p) => {
    const f = (st(w).friends || []).map(x => w.people[x.id]).filter(here);
    return f.find(q => active(q) && active(p) && q.talent.id === p.talent.id) || Pl.talentMates(w, p)[0] || f[0] || null;
  };
  const eventSoon = (w, p) => { const n = Pl.talentNext(w, p); return !!n && n.day - w.day <= 14; };
  const struggling = (w, p) => { const a = ageOf(w, p); return active(p) && a >= 22 && a <= 45 && !TA.isPro(p) && TA.rating(p) >= 45 && (!p.job || p.cash < 3 * p.mcost); };
  const studentOf = (w, p) => (active(p) && p.talent.teaching ? TA.studentsOf(w, p).filter(q => minor(w, q) && !!parentOf(w, q)).sort((a, b) => a.id - b.id)[0] || null : null);
  const kidOf = (w, p) => p.children.map(id => w.people[id]).filter(q => here(q) && minor(w, q) && ageOf(w, q) >= 6 && active(q)).sort((a, b) => a.id - b.id)[0] || null;
  const partnerName = (w, p) => { const q = p.partnerId !== null ? w.people[p.partnerId] : null; return here(q) ? name(q) : ''; };
  Object.assign(Pl.CONDITIONS, {
    talentKid: (w, p) => on(w) && active(p) && ageOf(w, p) >= 6 && ageOf(w, p) < 12 && !!parentOf(w, p),
    talentTeen: (w, p) => on(w) && active(p) && ageOf(w, p) >= 12 && ageOf(w, p) < 18 && !!parentOf(w, p) && !!friendOf(w, p),
    talentGaming: (w, p) => on(w) && active(p) && p.talent.id === 'esports' && minor(w, p) && ageOf(w, p) >= 8 && !!parentOf(w, p),
    talentEvent: (w, p) => on(w) && active(p) && eventSoon(w, p),
    talentSemi: (w, p) => on(w) && active(p) && !!p.talent.semi && !TA.isPro(p) && P.isAdult(w, p),
    talentPro: (w, p) => on(w) && active(p) && TA.isPro(p),
    talentStruggling: (w, p) => on(w) && struggling(w, p),
    talentTeacher: (w, p) => on(w) && P.isAdult(w, p) && !!studentOf(w, p),
    talentParent: (w, p) => on(w) && P.isAdult(w, p) && !!kidOf(w, p),
    talentRival: (w, p) => on(w) && active(p) && P.isAdult(w, p) && (p.talent.id === 'music' || p.talent.id === 'art') && !!rivalOf(w, p),
  });
  const who = (k, q) => ({ [k]: q ? name(q) : '' });
  const fieldName = q => ({ field: { key: `ta.lc.${q && q.talent ? q.talent.id : ''}` } });
  const pidOf = q => ({ pid: q ? q.id : -1 });
  Object.assign(Pl.PARAMS, {
    talentKid: (w, p) => Object.assign(fieldName(p), who('parent', parentOf(w, p)), who('teacher', teacherOf(w, p))),
    talentTeen: (w, p) => { const f = friendOf(w, p); return Object.assign(fieldName(p), who('parent', parentOf(w, p)), who('friend', f), pidOf(f)); },
    talentGaming: (w, p) => Object.assign(fieldName(p), who('parent', parentOf(w, p))),
    talentEvent: (w, p) => { const n = Pl.talentNext(w, p); return Object.assign(fieldName(p), { event: n ? n.ev : '' }, who('teacher', teacherOf(w, p))); },
    talentSemi: (w, p) => Object.assign(fieldName(p), { partner: partnerName(w, p) }),
    talentPro: (w, p) => Object.assign(fieldName(p), { partner: partnerName(w, p) }),
    talentStruggling: (w, p) => Object.assign(fieldName(p), { partner: partnerName(w, p) }, who('parent', parentOf(w, p))),
    talentTeacher: (w, p) => { const q = studentOf(w, p); return Object.assign(fieldName(p), who('student', q), who('parent', q && parentOf(w, q)), pidOf(q)); },
    talentParent: (w, p) => { const k = kidOf(w, p); return Object.assign(fieldName(k), who('child', k), pidOf(k)); },
    talentRival: (w, p) => { const v = rivalOf(w, p); return Object.assign(fieldName(p), who('rival', v), pidOf(v)); },
  });
  Object.assign(Pl.TARGETS, {
    talentNone: () => ({}),
    talentFindTeacher: (w, p) => {
      if (!active(p)) return null;
      const c = TA.teachers(w, p.talent.id).filter(q => q !== p && q.id !== p.talent.teacher && q.talent.teacher !== p.id && q.talent.best >= p.talent.skill + 10 && TA.studentsOf(w, q).length < TA.STUDENTS_MAX).sort((a, b) => TA.teachQ(w, b) - TA.teachQ(w, a) || a.id - b.id)[0];
      return c ? { pid: c.id } : null;
    },
    talentPerson: (w, p, item) => (item && item.params && item.params.pid >= 0 ? { pid: item.params.pid } : null),
  });
})(globalThis.LES = globalThis.LES || {});
