// Play a Life: the "My life" tab (PL-04). Who you are, decisions waiting, what you can do, and your journal.
// Everything you do here becomes a request (LES.Player.request / choose / pass) carried out when the next day
// starts; nothing here changes the world directly. All text goes through LES.I18n.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, UI = LES.UI, Pl = LES.Player, esc = U.esc;
  const T = (k, p) => LES.I18n.t(k, p), G = s => LES.I18n.g(s); // G: data names in the reader's language (PL-17)
  const $ = id => document.getElementById(id);
  const pref = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  const setPref = (k, v) => { LES.Store.set(k, v); };
  UI.lifeCat = 'work';
  UI._lifeOpen = new Set();   // folded sections the player has opened (kept open across redraws)
  UI._lifeInputs = {};        // what the player typed in number boxes (kept across redraws)
  const keep = k => `data-keep="${k}" ${UI._lifeOpen.has(k) ? 'open' : ''}`;
  const typed = (id, d) => (UI._lifeInputs[id] !== undefined ? UI._lifeInputs[id] : d);

  const where = () => { const app = UI.app; return Pl.town(app.region || app.world); };

  function status(w, p) {
    if (!p.alive) return T('life.status.dead');
    if (p.inst) { const x = Pl.insideOf && Pl.insideOf(w, p); return x ? T('in.status', { place: { key: `in.place.${x.kind}` }, date: U.fmtDate(p.inst.until) }) : T('life.status.held'); }
    if (p.job) return T('life.status.job', { job: p.job.title, pay: U.fmtMoney(p.job.salary) });
    if (p.manages >= 0 && w.biz[p.manages]) return T('life.status.owner', { biz: w.biz[p.manages].name });
    if (p.enrol) return T('life.status.study');
    if (p.retired) return T('life.status.retired');
    if (!p.adult) return Math.floor(P.age(w, p)) < 5 ? T('life.status.home') : T('life.status.school');
    return T('life.status.seeking');
  }
  const bar = (label, v, cls) => `<div class="life-stat"><span>${esc(label)}</span><div class="life-bar ${cls || ''}"><i style="width:${U.clamp(Math.round(v), 0, 100)}%"></i></div><b>${Math.round(v)}</b></div>`;

  // Categories by life stage: only Work does something so far; the others say so honestly.
  const CATS = ['work', 'learn', 'money', 'love', 'health', 'passion', 'community']; // passion: sports and arts (Dec 2026)
  const catsFor = stage => (stage === 'baby' ? ['care'] : stage === 'child' || stage === 'teen' ? ['care', 'learn', 'passion', 'friends'] : CATS.concat('friends')); // adults have friends too (plan part 4)
  // Children and teens: study pace, a club, pocket money (carers decide and pay).
  function learnHtml(w, p) {
    const s = w.player, eff = s.effort || 'steady', g = Pl.carerOf(w, p), waiting = k => s.pending.some(c => c.kind === k);
    const effBtns = ['relaxed', 'steady', 'hard'].map(k => `<button class="${eff === k ? 'on' : ''}" data-effort="${k}" aria-pressed="${eff === k}" ${P.age(w, p) < 6 ? 'disabled' : ''}>${esc(T(`effort.${k}`))}</button>`).join('');
    const club = s.club ? `<p>${esc(T('learn.inClub', { club: T(`club.${s.club.id}`) }))} <button class="link" data-quitclub="1">${esc(T('learn.quit'))}</button></p>`
      : `<p class="muted">${esc(T('learn.noClub', { fee: U.fmtMoney(Pl.clubFee(w)) }))}</p><div class="life-cats">${Object.keys(Pl.CLUBS).map(k => `<button data-club="${k}" ${waiting('ASK_CLUB') ? 'disabled' : ''}>${esc(T(`club.${k}`))}</button>`).join('')}</div>`;
    const al = s.allowance, payer = al && w.people[al.payer];
    const allow = al ? `<p>${esc(T('learn.allowYes', { amt: U.fmtMoney(al.amt), carer: payer ? P.name(payer) : '' }))}</p>`
      : `<p class="muted">${esc(T('learn.allowNo'))}</p>${g && P.age(w, p) >= 6 ? `<button class="ghost small" data-allow="0" ${waiting('ASK_ALLOWANCE') ? 'disabled' : ''}>${esc(T('learn.askAllow'))}</button> <button class="ghost small" data-allow="1" ${waiting('ASK_ALLOWANCE') ? 'disabled' : ''}>${esc(T('learn.askChores'))}</button>` : ''}`;
    // School (from 7): what you attend now, and the four kinds you can ask for (the carers decide).
    let school = '';
    if (P.age(w, p) >= 7 && Pl.schoolOffers) {
      const cur = Pl.currentTier(w, p), asked = waiting('ASK_SCHOOL');
      school = `<h4>${esc(T('learn.school'))}</h4><p>${esc(T('learn.schoolNow', { school: T(`school.${cur}`) }))}${asked ? ` <small class="muted">· ${esc(T('school.asked'))}</small>` : ''}</p><button class="ghost small" data-schoolpage="-1">🎒 ${esc(T('love.compare'))}</button>`;
    }
    const plan = P.age(w, p) >= 14 ? `<h4>${esc(T('learn.plan'))}</h4><p class="muted">${s.plan ? esc(T('learn.planNow', { plan: T(`plan.${s.plan}`) })) : esc(T('learn.planNone'))}</p><div class="life-cats">${['degree', 'vocational', 'work'].map(k => `<button class="${s.plan === k ? 'on' : ''}" data-plan="${k}">${esc(T(`plan.${k}`))}</button>`).join('')}</div>` : '';
    return `${school}<h4>${esc(T('learn.effort'))}</h4><div class="life-cats" role="group">${effBtns}</div><h4>${esc(T('learn.club'))}</h4>${club}<h4>${esc(T('learn.allowance'))}</h4>${allow}${plan}<p class="note">${esc(T('learn.note'))}</p>${festHtml(w, p)}`;
  }
  // Adults: courses (real admission and places), current studies.
  function adultLearnHtml(w, p) {
    const s = w.player;
    if (p.enrol) { const c = LES.C.COURSE_BY_ID[p.enrol.course]; return `<p>${esc(T('learn.studying', { course: c ? c.name : p.enrol.course }))}</p><button class="ghost small" data-dropout="1">${esc(T('learn.drop'))}</button><p class="note">${esc(T('learn.adultNote'))}</p>`; }
    const list = Pl.courses ? Pl.courses(w, p).slice(0, 8) : [];
    return `<h4>${esc(T('learn.courses'))}</h4>${list.length ? `<ul class="list-plain life-jobs">${list.map(c => `<li><span><b>${esc(G(c.name))}</b><br><small class="muted">${esc(T('learn.months', { months: c.months }))} · ${esc(T('learn.schoolFee', { fee: U.fmtMoney(c.fee) }))} · ${esc(T('learn.chance', { pct: Math.round(c.chance * 100) }))}</small></span><button class="ghost small" data-enroll="${c.id}" ${s.pending.some(x => x.kind === 'ENROLL') ? 'disabled' : ''}>${esc(T('learn.apply'))}</button></li>`).join('')}</ul>` : `<p class="muted">—</p>`}<p class="note">${esc(T('learn.adultNote'))}</p>`;
  }
  // Shares: pick a company (or the index fund) and how many shares; bought or sold at tomorrow's price.
  function sharesHtml(w, p) {
    if (!Pl.market) return '';
    const s = w.player, busy = (k, tk) => s.pending.some(c => c.kind === k && c.args.tk === tk), pct = r => `${r >= 0 ? '+' : ''}${(r * 100).toFixed(1)}%`;
    const name = n => (typeof n === 'object' ? T(n.key) : n), own = x => (x >= 100 ? Math.round(x).toLocaleString() : (Math.round(x * 100) / 100).toString());
    return `<details class="life-more" ${keep('shares')}><summary>${esc(T('money.shares'))}</summary><ul class="list-plain life-stocks">${Pl.market(w, p).map(m => `<li>
        <div class="life-stock-head"><b>${esc(name(m.name))}</b> <small class="muted">${m.tk === 'idx' ? '' : esc(m.tk)}${m.sector ? ` · ${esc(G(m.sector))}` : ''}</small><span>${U.fmtPrice(m.price)} <small class="${m.ret >= 0 ? 'up' : 'down'}">${pct(m.ret)}</small></span></div>
        <div class="life-stock-row"><small class="muted">${m.held > 0 ? esc(T('money.own', { shares: own(m.held), value: U.fmtMoney(m.held * m.price) })) : esc(T('money.ownNone'))}</small>
          <span><input type="number" min="1" step="1" id="stk-${m.tk}" value="${esc(String(typed(`stk-${m.tk}`, m.tk === 'idx' ? 100 : 10)))}" aria-label="${esc(T('money.qty'))}"><button class="ghost small" data-buystock="${m.tk}" ${busy('BUY_STOCK', m.tk) ? 'disabled' : ''}>${esc(T('money.buy'))}</button><button class="ghost small" data-sellstock="${m.tk}" ${m.held > 0 && !busy('SELL_STOCK', m.tk) ? '' : 'disabled'}>${esc(T('money.sell'))}</button>${m.held > 0 ? `<button class="link" data-sellall="${m.tk}" ${busy('SELL_STOCK', m.tk) ? 'disabled' : ''}>${esc(T('money.sellAll'))}</button>` : ''}</span></div></li>`).join('')}</ul>
      <p class="note">${esc(T('money.sharesNote'))}</p></details>`;
  }
  // Adults: cash, the index fund, and the home.
  // Home buying (step 4): what you own or rent, what the bank would lend, the homes you let.
  function homeHtml(w, p) {
    const hc = Pl.homeCard && Pl.homeCard(w, p);
    if (!hc) return '';
    const s = w.player, C = LES.C, busy = k => s.pending.some(c => c.kind === k), nm = t => G(LES.Housing.name(w, t)), pct = x => `${x >= 0 ? '+' : ''}${Math.round(x * 100)}%`;
    let h = `<h4>${esc(T('home.title'))}</h4>`;
    if (hc.own) {
      const o = hc.own;
      h += `<p>${esc(T('home.own', { home: nm(o.tier), value: U.fmtMoney(o.value), paid: U.fmtMoney(o.paid) }))}</p>`;
      h += `<p class="muted">${esc(o.loan > 0 ? T('home.loan', { loan: U.fmtMoney(o.loan), rate: (o.rate * 100).toFixed(1), monthly: U.fmtMoney(o.monthly), years: Math.ceil(o.years) }) : T('home.noLoan'))}</p>`;
      if (o.missed) h += `<p class="kin-warn">${esc(T('home.behind', { n: o.missed }))}</p>`;
      h += `<div class="life-cats">${o.loan > 0 ? [0.25, 0.5, 1].map(x => `<button data-payextra="${x}" ${busy('PAY_EXTRA') ? 'disabled' : ''}>${esc(T('home.extra', { pct: x * 100 }))}</button>`).join('') : ''}<button class="ghost" data-sellhome="1" ${busy('SELL_HOME') ? 'disabled' : ''}>${esc(T('home.sell'))}</button></div>`;
      if (hc.letQuote) h += `<p class="muted">${esc(T('home.letQuote', { home: nm(Math.min(2, Math.max(1, o.tier - 1))), price: U.fmtMoney(hc.letQuote.price), deposit: U.fmtMoney(hc.letQuote.deposit), rent: U.fmtMoney(hc.letQuote.rent) }))}</p><button class="ghost small" data-buylet="${Math.min(2, Math.max(1, o.tier - 1))}" ${busy('BUY_LET') ? 'disabled' : ''}>${esc(T('home.buyLet'))}</button>`;
    } else if (hc.quote) {
      const q = hc.quote;
      h += `<p>${esc(T('home.rent', { home: G(C.TIERS.housing[p.tiers.housing].name), rent: U.fmtMoney(Pl.rentOf(w, p.tiers.housing)) }))}${hc.tenantOf ? ` ${esc(T('home.tenantOf', { name: hc.tenantOf }))}` : ''}</p>`;
      h += `<p class="muted">${esc(T('home.quote', { home: nm(p.tiers.housing), price: U.fmtMoney(q.price), deposit: U.fmtMoney(q.deposit), tax: U.fmtMoney(q.tax || 0), monthly: U.fmtMoney(q.monthly), years: Math.round(q.years) }))}</p>`;
      h += `<div class="life-cats"><button data-buyhome="${p.tiers.housing}" ${busy('BUY_HOME') ? 'disabled' : ''}>${esc(T('home.buy'))}</button>${hc.smaller ? `<button class="ghost" data-buysmall="1" ${busy('BUY_SMALLER') ? 'disabled' : ''}>${esc(T('home.buySmaller', { home: nm(p.tiers.housing - 1), price: U.fmtMoney(hc.smaller.price) }))}</button>` : ''}${hc.parents ? `<button class="ghost" data-askdep="1" ${busy('ASK_DEPOSIT') ? 'disabled' : ''}>${esc(T('home.askParents'))}</button>` : ''}</div>`;
    }
    if (hc.lets.length) h += `<h4>${esc(T('home.lets'))}</h4><ul class="list-plain life-jobs">${hc.lets.map((l, i) => `<li><span>${esc(nm(l.tier))} <small class="muted">${esc(T('home.let', { value: U.fmtMoney(l.value), loan: U.fmtMoney(l.loan) }))} · ${esc(l.tenant ? T('home.letRent', { name: l.tenant, rent: U.fmtMoney(l.rent) }) : T('home.letEmpty'))}</small></span><button class="ghost small" data-selllet="${i}" ${busy('SELL_LET') ? 'disabled' : ''}>${esc(T('home.sell'))}</button></li>`).join('')}</ul>`;
    if (hc.trend !== null && hc.trend !== undefined) h += `<p class="note">${esc(T('home.trend', { pct: pct(hc.trend) }))}${hc.own ? ` ${esc(T('home.moveNote'))}` : ''}</p>`;
    return h;
  }
  function moneyHtml(w, p) {
    const s = w.player, C = LES.C, busy = k => s.pending.some(c => c.kind === k), cur = p.tiers.housing;
    const homes = [0, 1, 2, 3, 4].filter(t => t !== cur && w.town.homesByTier[t] && w.town.homesByTier[t].length);
    return `<p>${esc(T('money.cash', { cash: U.fmtMoney(p.cash), inv: U.fmtMoney(P.invValue(w, p)), mc: U.fmtMoney(p.mcost) }))}</p>
      <div class="life-cats">${[0.1, 0.25, 0.5].map(x => `<button data-invest="${x}" ${busy('INVEST') ? 'disabled' : ''}>${esc(T('money.invest'))} ${x * 100}%</button>`).join('')}${[0.25, 0.5, 1].map(x => `<button data-sell="${x}" ${busy('SELL') ? 'disabled' : ''}>${esc(T('money.sell'))} ${x * 100}%</button>`).join('')}</div>
      <p class="note">${esc(T('money.note'))}</p>${homeHtml(w, p)}${sharesHtml(w, p)}${Pl.ticket && !s.noLottery ? `<h4>${esc(T('lotto.title'))}</h4><p class="muted">${esc(T('lotto.odds', { price: U.fmtMoney(Pl.ticket(w)), small: U.fmtMoney(Pl.ticket(w) * 2), medium: U.fmtMoney(Pl.ticket(w) * 10), jackpot: U.fmtMoney(Pl.ticket(w) * 10000) }))}</p>${s.lotto ? `<p class="muted">${esc(T('lotto.record', { tickets: s.lotto.tickets, spent: U.fmtMoney(s.lotto.spent), won: U.fmtMoney(s.lotto.won) }))}</p>` : ''}<button class="ghost small" data-ticket="1" ${busy('BUY_TICKET') ? 'disabled' : ''}>${esc(T('lotto.buy'))}</button>` : ''}<h4>${esc(T('money.home'))}</h4><p>${esc(T('money.homeNow', { home: C.TIERS.housing[cur].name, rent: U.fmtMoney(Pl.rentOf(w, cur)) }))}</p>
      ${p.isHead ? `<ul class="list-plain life-jobs">${homes.map(t => `<li><span>${esc(G(C.TIERS.housing[t].name))} <small class="muted">${U.fmtMoney(Pl.rentOf(w, t))}</small></span><button class="ghost small" data-home="${t}" ${busy('MOVE_HOME') ? 'disabled' : ''}>${esc(T('money.move'))}</button></li>`).join('')}</ul>` : `<p class="muted">${esc(T('money.notHead'))}</p>`}`;
  }
  // PL-14: a relative as a card: face, relation, age, how happy they are, and one or two quick actions.
  const REL = { partner: ['kin.wife', 'kin.husband'], spouse: ['kin.wife', 'kin.husband'], child: ['kin.daughter', 'kin.son'], parent: ['kin.mother', 'kin.father'] };
  const relOf = (q, kind, married) => (kind === 'partner' && !married ? T('kin.partner') : T(REL[kind][q.sex === 'F' ? 0 : 1]));
  function kinCard(w, q, rel, note, btns) {
    const unwell = q.health < 60;
    return `<div class="kin-card"><canvas class="kin-pic" data-pid="${q.id}" width="40" height="52" aria-hidden="true"></canvas><div class="kin-info"><div>${UI.plink(w, q.id)} <small class="muted">· ${esc(rel)} · ${Math.floor(P.age(w, q))}${note ? ` · ${esc(note)}` : ''}</small></div>
      <div class="life-bar kin-bar"><i style="width:${U.clamp(Math.round(q.happy), 0, 100)}%"></i></div><small class="${unwell ? 'kin-warn' : 'muted'}">${esc(T('kin.happy', { v: Math.round(q.happy) }))}${unwell ? ` · ${esc(T('kin.unwell', { v: Math.round(q.health) }))}` : ''}</small></div><div class="kin-acts">${btns}</div></div>`;
  }
  const whatDo = (w, q) => (q.job ? G(q.job.title) : q.retired ? T('kin.retired') : !P.isAdult(w, q) && P.age(w, q) >= 7 ? T(`schoolk.${Pl.kidTier ? Pl.kidTier(w, q) : 'public'}`) : '');
  // PL-14: the four kinds of school side by side, with this town's real fees, for your child or for yourself.
  function schoolHtml(w, p) {
    const s = w.player, self = !(UI._schoolPid >= 0), c = self ? p : w.people[UI._schoolPid];
    if (!c || !c.alive || P.isAdult(w, c) || P.age(w, c) < 7) return `<p class="muted">${esc(T('school.gone'))}</p>`;
    const offers = Pl.schoolOffers(w, c), cur = self ? Pl.currentTier(w, c) : Pl.kidTier(w, c);
    const asked = self ? s.pending.some(x => x.kind === 'ASK_SCHOOL') : s.pending.some(x => x.kind === 'CHOOSE_SCHOOL' && x.args.pid === c.id);
    const cell = (o, html) => `<td class="${o.tier === cur ? 'cur' : ''}">${html}</td>`;
    const row = (k, f) => `<tr><td class="k">${esc(T(`school.row.${k}`))}</td>${offers.map(o => cell(o, f(o))).join('')}</tr>`;
    const qual = o => { const v = Math.round(U.clamp((o.Q || 1) / 1.4, 0, 1) * 100); return `<div class="life-bar"><i style="width:${v}%"></i></div><small class="muted">${v}</small>`; };
    const act = o => (o.tier === cur ? `<small class="muted">${esc(T('school.now'))}</small>` : o.why === 'none' ? ''
      : self ? `<button class="ghost small" data-school="${o.tier}" ${asked || p.guardian === 'WELFARE' ? 'disabled' : ''}>${esc(T('learn.askSchool'))}</button>`
        : `<button class="${o.ok ? 'primary' : 'ghost'} small" data-choosesch="${o.tier}" data-pid="${c.id}" ${asked || !o.ok ? 'disabled' : ''}>${esc(T('school.choose'))}</button>`);
    return `<div class="school-wrap"><table class="school-cmp"><thead><tr><th></th>${offers.map(o => `<th class="${o.tier === cur ? 'cur' : ''}">${esc(T(`schoolk.${o.tier}`))}${o.tier === cur ? ' ✓' : ''}</th>`).join('')}</tr></thead><tbody>
      ${row('fee', o => (o.why === 'none' ? '—' : o.fee ? esc(T('learn.schoolFee', { fee: U.fmtMoney(o.fee) })) : esc(T('learn.free'))))}
      ${row('teach', o => (o.why === 'none' ? '—' : qual(o)))}
      ${row('what', o => esc(T(`school.desc.${o.tier}`)))}
      ${row('town', o => (o.why === 'none' ? `<span class="kin-warn">${esc(T('learn.none'))}</span>` : esc(o.name || T('school.yes'))))}
      ${row('money', o => (o.tier === cur || o.why === 'none' ? '—' : o.ok ? `<span class="ok">${esc(T('school.afford'))}</span>` : `<span class="kin-warn">${esc(T('learn.cost'))}</span>`))}
      <tr><td class="k"></td>${offers.map(o => cell(o, act(o))).join('')}</tr></tbody></table></div>
      ${asked ? `<p class="muted small">${esc(T('school.asked'))}</p>` : ''}<p class="note">${esc(T(self ? 'learn.schoolNote' : 'school.parentNote'))}</p>`;
  }
  const schoolTitle = (w, p) => { const c = UI._schoolPid >= 0 ? w.people[UI._schoolPid] : null; return c ? T('school.for', { name: c.first, age: Math.floor(P.age(w, c)) }) : T('school.forMe'); };
  // Adults: partner or dating, marriage, children, parents (every other person decides for themself).
  function loveHtml(w, p) {
    const s = w.player, busy = (k, pid) => s.pending.some(c => c.kind === k && (pid === undefined || c.args.pid === pid)), q = p.partnerId !== null ? w.people[p.partnerId] : null, M = Pl.typicalPay(w);
    const btn = (attr, label, dis) => `<button class="ghost small" ${attr} ${dis ? 'disabled' : ''}>${esc(label)}</button>`;
    let h = '';
    if (q && q.alive) {
      const married = s.married && s.married.pid === q.id;
      h += `<h4>${esc(T('love.partnerH'))}</h4>${kinCard(w, q, relOf(q, 'partner', married), whatDo(w, q), btn('data-counsel="1"', T('love.counsel'), busy('COUNSEL')))}<div class="life-cats">${married ? '' : btn('data-propose="wedding"', T('love.wedding', { cost: U.fmtMoney(Math.round(1.5 * M)) }), busy('PROPOSE')) + btn('data-propose="civil"', T('love.civil', { cost: U.fmtMoney(Math.round(0.5 * M)) }), busy('PROPOSE'))}${btn('data-separate="1"', T('love.separate'), busy('SEPARATE'))}</div>`;
      if (Pl.partnerBond) { const c = Pl.partnerBond(w, q); h += `<p class="love-close"><span>${esc(T('love.closeness', { n: c }))}</span><span class="fr-bar"><i style="width:${c}%;background:${c < 30 ? 'var(--red)' : 'var(--teal)'}"></i></span>${btn('data-datenight="1"', T('love.dateNight', { cost: U.fmtMoney(Math.round(0.05 * M)) }), busy('DATE_NIGHT'))}${s.affair && s.mature ? btn('data-confess="1"', T('love.confess'), busy('CONFESS')) : ''}</p><p class="note">${esc(T('love.closeNote'))}</p>`; }
      h += `<h4>${esc(T('love.babyTitle'))}</h4><div class="life-cats" role="group">${['auto', 'yes', 'later', 'no'].map(k => `<button class="${(s.babyWish || 'auto') === k ? 'on' : ''}" data-baby="${k}" aria-pressed="${(s.babyWish || 'auto') === k}">${esc(T(`baby.${k}`))}</button>`).join('')}</div>`;
      if (s.affair) { const a = w.people[s.affair.pid]; h += `<p class="muted">${esc(T('love.affair', { other: a ? P.name(a) : '' }))}</p>${btn('data-endaffair="1"', T('love.endAffair'), busy('END_AFFAIR'))}`; }
    } else {
      const d = s.dating && w.people[s.dating.pid];
      h += `<p>${esc(T('love.single'))}</p>`;
      if (d) h += `<p>${esc(T('love.dating', { other: P.name(d), count: s.dating.dates }))}</p>${btn(`data-partner="${d.id}"`, T('love.moveIn'), busy('ASK_PARTNER') || s.dating.dates < 3)}`;
      const list = Pl.singles(w, p, 5);
      h += `<h4>${esc(T('love.meet'))}</h4>${list.length ? `<ul class="list-plain">${list.map(x => `<li><span>${UI.plink(w, x.id)} <small class="muted">${Math.floor(P.age(w, x))}</small></span>${btn(`data-date="${x.id}"`, T('love.ask', { cost: U.fmtMoney(Math.round(0.05 * M)) }), busy('ASK_DATE', x.id))}</li>`).join('')}</ul>` : `<p class="muted">—</p>`}`;
    }
    const kids = p.careOf.map(id => w.people[id]).filter(c => c && c.alive && !P.isAdult(w, c));
    if (kids.length) h += `<h4>${esc(T('love.kids'))}</h4>${kids.map(c => kinCard(w, c, relOf(c, 'child'), whatDo(w, c), btn(`data-carekid="${c.id}"`, T('love.time'), busy('CARE_CHILD', c.id)) + (P.age(w, c) >= 7 ? `<button class="ghost small teal" data-schoolpage="${c.id}">${esc(T('love.compare'))}</button>` : ''))).join('')}`;
    const fam = p.parents.concat(p.children).map(id => w.people[id]).filter(x => x && x.alive && !x.away && P.isAdult(w, x));
    if (fam.length) h += `<h4>${esc(T('love.family'))}</h4>${fam.map(x => kinCard(w, x, relOf(x, p.parents.includes(x.id) ? 'parent' : 'child'), whatDo(w, x), btn(`data-visit="${x.id}"`, T('love.visit'), busy('VISIT', x.id)) + btn(`data-gift="${x.id}"`, T('love.gift'), busy('GIFT', x.id)))).join('')}`;
    return `${h}<p class="note">${esc(T('love.note'))}</p>`;
  }
  // Adults and seniors: health, rest, exercise and trips.
  // Your sport (sports careers step 4): rating, training, coach, events, medals, and the last result to watch.
  function sportHtml(w, p) {
    const c = Pl.sportCard && Pl.sportCard(w, p);
    if (!c) return '';
    const s = w.player, busy = k => s.pending.some(x => x.kind === k), adult = P.isAdult(w, p), age = P.age(w, p);
    let h = `<h4>${esc(T('sport.title'))}</h4>`;
    if (!c.on) {
      h += `<p class="muted">${esc(T(c.sport ? 'sport.stopped' : 'sport.none'))}</p><div class="life-cats">${LES.Sport.SPORTS.map(x => `<button class="ghost small" data-takeup="${x.id}" ${busy('TAKE_UP_SPORT') ? 'disabled' : ''}>${esc(T(`sport.${x.id}`))}</button>`).join('')}</div>`;
      return h + (c.medals ? `<p class="muted">${esc(T('sport.medals', c.medals))}</p>` : '');
    }
    h += `<p><b>${esc(T(`sport.${c.sport}`))}</b> · ${esc(T(`sport.level.${c.level}`))}</p><p class="muted">${esc(T('sport.stats', { rating: c.rating, skill: c.skill, best: c.best, form: c.form > 0 ? `+${c.form}` : c.form }))}</p>`;
    if (c.injured) h += `<p>🩹 ${esc(T('sport.injured', { date: U.fmtDate(c.injured) }))}</p>`;
    if (c.banned) h += `<p>⛔ ${esc(T('sport.banned', { date: U.fmtDate(c.banned) }))}</p>`;
    const path = Pl.sportPath ? Pl.sportPath(w, p) : null; // the road to a sport career: the next try-out's target, time, ceiling, tips
    if (path && path.noClub) h += `<p class="muted small">🎯 ${esc(path.clubSport ? T('sp.path.otherClub', { club: T(`sport.${path.clubSport}`) }) : T('sp.path.noClub'))}</p>`;
    else if (path) {
      const head = T(path.reached ? `sp.path.ready.${path.goal}` : `sp.path.${path.goal}`, { rating: path.rating, need: path.need });
      h += `<div class="ta-path"><p>🎯 ${esc(head)}</p><div class="progress"><i style="width:${Math.min(100, Math.round(path.rating / path.need * 100))}%"></i></div>`;
      if (!path.reached && path.ceiling >= path.need) h += `<p class="muted small">${esc(path.months === null ? T('ta.etaNever') : T('ta.eta', { time: Pl.talentTime(path.months) }))}</p>`;
      h += path.tips.map(x => `<p class="muted small">💡 ${esc(T(x.key, x.params || {}))}</p>`).join('') + '</div>';
    }
    h += `<div class="life-cats" role="group"><span class="muted small">${esc(T('sport.load'))}</span>${['light', 'normal', 'hard'].map(k => `<button class="${c.load === k ? 'on' : ''}" data-train="${k}" aria-pressed="${c.load === k}">${esc(T(`sport.load.${k}`))}</button>`).join('')}</div>`;
    h += `<div class="life-cats"><button data-enter="1" ${busy('ENTER_EVENT') ? 'disabled' : ''}>${esc(T('sport.enter'))}</button>${age >= 13 ? `<button data-tryout="1" ${busy('TRY_OUT') ? 'disabled' : ''}>${esc(T('sport.tryout'))}</button>` : ''}${adult ? `<button data-signc="1" ${busy('SIGN_CONTRACT') ? 'disabled' : ''}>${esc(T('sport.sign'))}</button>` : ''}</div>`;
    if (c.coach) h += `<p>${esc(T('sport.coachNow', { name: c.coach.name, q: c.coach.q, fee: c.coach.fee }))} <button class="link" data-leavecoach="1">${esc(T('sport.leave'))}</button></p>`;
    else if (c.city) h += `<p>${esc(T('sport.cityNow', { fee: c.city.fee }))} <button class="link" data-leavecoach="1">${esc(T('sport.leave'))}</button></p>`;
    else if (c.level !== 'academy') {
      h += c.coaches.length ? `<div class="life-cats">${c.coaches.map(x => `<button class="ghost small" data-findcoach="${x.id}" ${busy('FIND_COACH') ? 'disabled' : ''}>${esc(T('sport.ask', { name: x.name, q: x.q, fee: x.fee }))}</button>`).join('')}</div>` : `<p class="muted">${esc(c.noCoach ? T(c.noCoach.key, c.noCoach.params) : T('sport.noCoach'))}</p>`;
      if (c.cityOpen) h += `<button class="ghost small" data-sportcity="1" ${busy('TRAIN_IN_CITY') ? 'disabled' : ''}>🏙️ ${esc(T('sport.city', { fee: U.fmtMoney(Pl.sportCityFee(w)) }))}</button>`;
    }
    const bits = [];
    if (c.medals) bits.push(T('sport.medals', c.medals));
    if (c.pb) bits.push(T('sport.pb', { pb: c.pb }));
    if (c.fame) bits.push(T('sport.fame', { fame: c.fame }));
    if (bits.length) h += `<p class="muted">${esc(bits.join(' · '))}</p>`;
    if (c.next) h += `<p class="muted">${esc(T('sport.next', { ev: c.next.ev === 'league' ? T('sport.ev.league') : G(c.next.ev), date: U.fmtDate(c.next.day) }))}</p>`;
    if (c.last) {
      const L = c.last, txt = L.kind === 'race' ? T('sport.lastRace', { place: L.place + 1, n: L.field.length }) : L.opp ? T('sport.lastTeam', { a: L.a, b: L.b, opp: L.opp }) : T(`sport.out.${Math.min(3, L.place)}`, { score: `${L.a}-${L.b}` });
      h += `<p>${esc(T('sport.last', { text: txt, date: U.fmtDate(L.day) }))} <button class="ghost small" data-watch="1">▶ ${esc(T('sport.watch'))}</button></p>`;
    }
    if (adult) {
      if (c.coaching) h += `<p class="muted">${esc(c.students.length ? T('sport.coaching', { names: c.students.map(x => x.name).join(', ') }) : T('sport.noStudents'))}</p>`;
      else if (c.best >= LES.Sport.COACH_MIN && age >= 25) h += `<button class="ghost small" data-becomecoach="1" ${busy('BECOME_COACH') ? 'disabled' : ''}>${esc(T('sport.becomeCoach'))}</button> `;
      const kids = p.children.map(id => w.people[id]).filter(q => q && q.alive && !q.away && !P.isAdult(w, q) && P.age(w, q) >= 7 && !(q.sport && q.sport.coach === p.id));
      if (kids.length && c.best >= 30) h += `<div class="life-cats">${kids.slice(0, 3).map(q => `<button class="ghost small" data-coachkid="${q.id}">${esc(T('sport.coachKid', { name: name1(q) }))}</button>`).join('')}</div>`;
    }
    return h + `<p><button class="link" data-retiresport="1">${esc(T('sport.retire'))}</button></p><p class="note">${esc(T('sport.note'))}</p>`;
  }
  // Your talent (talent careers step 4): field, level, practice, teacher, group, contests, agent, going pro.
  function talentHtml(w, p) {
    const c = Pl.talentCard && Pl.talentCard(w, p);
    if (!c) return '';
    const s = w.player, busy = k => s.pending.some(x => x.kind === k), adult = P.isAdult(w, p), age = P.age(w, p), TI = (LES.UI.TALENT_ICON || {});
    let h = `<h4>${esc(T('ta.title'))}</h4>`;
    const kids = c.kids.length ? `<div class="life-cats">${c.kids.map(k => k.limited ? `<span class="muted small">${esc(T('ta.kidLimited', { name: k.name }))}</span>` : `<button class="ghost small" data-limitgame="${k.id}" ${busy('LIMIT_GAMING') ? 'disabled' : ''}>${esc(T('ta.limitKid', { name: k.name }))}</button>`).join('')}</div>` : '';
    if (!c.on) {
      h += `<p class="muted">${esc(T(c.field ? 'ta.stoppedP' : 'ta.noneP'))}</p><div class="life-cats">${LES.Talent.FIELDS.map(f => `<button class="ghost small" data-takeuptalent="${f.id}" ${busy('TAKE_UP_TALENT') ? 'disabled' : ''}>${TI[f.id] || ''} ${esc(T(`ta.f.${f.id}`))}</button>`).join('')}</div>`;
      return h + kids;
    }
    h += `<p><b>${TI[c.field] || ''} ${esc(T(`ta.f.${c.field}`))}</b> · ${esc(T(`ta.lv.${c.level}`))}${c.pro ? ` · ${esc(T('ta.payP', { pay: c.pay }))}` : ''}</p><p class="muted">${esc(T('ta.statsP', { rating: c.rating, skill: c.skill, best: c.best }))}</p>`;
    const path = Pl.talentPath ? Pl.talentPath(w, p) : null; // the road to going professional: target, time, ceiling, tips
    if (path) {
      const head = path.reached ? T(path.adult ? 'ta.path.ready' : 'ta.path.readyKid', { rating: path.rating, need: path.need }) : T('ta.path', { rating: path.rating, need: path.need });
      h += `<div class="ta-path"><p>🎯 ${esc(head)}</p><div class="progress"><i style="width:${Math.min(100, Math.round(path.rating / path.need * 100))}%"></i></div>`;
      if (!path.reached && path.ceiling >= path.need) h += `<p class="muted small">${esc(path.months === null ? T('ta.etaNever') : T('ta.eta', { time: Pl.talentTime(path.months) }))}</p>`;
      h += path.tips.map(x => `<p class="muted small">💡 ${esc(T(x.key, x.params || {}))}</p>`).join('') + '</div>';
    }
    if (c.limit) h += `<p>⏳ ${esc(T('ta.limitP', { date: U.fmtDate(c.limit) }))}</p>`;
    h += `<div class="life-cats" role="group"><span class="muted small">${esc(T('ta.loadP'))}</span>${['light', 'normal', 'hard'].map(k => `<button class="${c.load === k ? 'on' : ''}" data-practise="${k}" aria-pressed="${c.load === k}">${esc(T(`ta.load.${k}`))}</button>`).join('')}</div>`;
    h += `<div class="life-cats"><button data-contest="1" ${busy('ENTER_CONTEST') ? 'disabled' : ''}>${esc(T('ta.contest'))}</button>${age >= 12 ? `<button data-showcase="1" ${busy('SHOWCASE') ? 'disabled' : ''}>${esc(T(`ta.show.${c.field}`))}</button>` : ''}${age >= 16 && !c.agent ? `<button data-signagent="1" ${busy('SIGN_AGENT') ? 'disabled' : ''}>${esc(T('ta.findAgent'))}</button>` : ''}${adult && !c.pro ? `<button data-gopro="1" ${busy('GO_PRO') ? 'disabled' : ''}>${esc(T('ta.goPro'))}</button>` : ''}</div>`;
    if (c.teacher) h += `<p>${esc(T('ta.teacherNow', { name: c.teacher.name, q: c.teacher.q, fee: c.teacher.fee }))} <button class="link" data-leaveteacher="1">${esc(T('ta.leave'))}</button></p>`;
    else if (p.talent.outside && !c.pro) h += `<p>${esc(T('ta.cityNow', { fee: U.fmtMoney(Pl.cityFee(w)) }))} <button class="link" data-leaveteacher="1">${esc(T('ta.leave'))}</button></p>`;
    else if (!c.pro && !c.teachers.length && Pl.cityLessonsOpen && Pl.cityLessonsOpen(w, p)) h += `<p class="muted">${esc(T('ta.noTeacher'))}</p><button class="ghost small" data-citylessons="1" ${busy('TAKE_CITY_LESSONS') ? 'disabled' : ''}>🏙️ ${esc(T('ta.city', { fee: U.fmtMoney(Pl.cityFee(w)) }))}</button>`;
    else if (!c.pro) h += c.teachers.length ? `<div class="life-cats">${c.teachers.map(x => `<button class="ghost small" data-findteacher="${x.id}" ${busy('FIND_TEACHER') ? 'disabled' : ''}>${esc(T('ta.ask', { name: x.name, q: x.q, fee: x.fee }))}</button>`).join('')}</div>` : `<p class="muted">${esc(T('ta.noTeacher'))}</p>`;
    if (c.group) h += `<p>${esc(T('ta.inGroup', { group: T(`ta.group.${c.group}`) }))} <button class="link" data-leavegroup="1">${esc(T('ta.leave'))}</button></p>`;
    else if (age >= 8 && c.mates >= 2) h += `<button class="ghost small" data-joingroup="1" ${busy('JOIN_GROUP') ? 'disabled' : ''}>${esc(T('ta.join', { group: T(`ta.group.${c.groupKind}`) }))}</button> `;
    const bits = [];
    if (c.agent) bits.push(T('ta.agent'));
    if (c.fame) bits.push(`${T('ta.fame')} ${c.fame}`);
    if (c.awards) bits.push(`🏆 ${c.awards}`);
    if (c.gigs) bits.push(T('ta.gigsP', { count: c.gigs }));
    if (bits.length) h += `<p class="muted">${esc(bits.join(' · '))}</p>`;
    if (c.next) h += `<p class="muted">${esc(T('ta.nextP', { ev: G(c.next.ev), date: U.fmtDate(c.next.day) }))}</p>`;
    if (adult) {
      if (c.teaching) h += `<p class="muted">${esc(c.students.length ? T('ta.teaching', { names: c.students.map(x => x.name).join(', ') }) : T('ta.noStudents'))}</p>`;
      else if (c.best >= LES.Talent.TEACH_MIN && age >= 22) h += `<button class="ghost small" data-becometeacher="1" ${busy('BECOME_TEACHER') ? 'disabled' : ''}>${esc(T('ta.becomeTeacher'))}</button> `;
    }
    return h + kids + `<p><button class="link" data-quittalent="1">${esc(T('ta.quit'))}</button></p><p class="note">${esc(T('ta.noteP'))}</p>`;
  }
  function healthHtml(w, p) {
    const s = w.player, busy = k => s.pending.some(c => c.kind === k), ex = s.exercise || 'none', away = s.trip && s.trip.until > w.day;
    return `${away ? `<p><b>${esc(T('trip.on', { trip: T(`trip.${s.trip.kind}`), date: U.fmtDate(s.trip.until) }))}</b></p>` : ''}<div class="life-cats"><button data-doctor="1" ${busy('SEE_DOCTOR') ? 'disabled' : ''}>${esc(T('health.doctor'))}</button><button data-counselling="1" ${busy('COUNSELLING') ? 'disabled' : ''}>${esc(T('health.counselling', { cost: U.fmtMoney(Math.round(0.05 * Pl.typicalPay(w))) }))}</button><button data-rest="1" ${busy('REST') ? 'disabled' : ''}>${esc(T('health.rest'))}</button></div>
      <h4>${esc(T('health.exercise'))}</h4><div class="life-cats" role="group">${['none', 'light', 'regular'].map(k => `<button class="${ex === k ? 'on' : ''}" data-exercise="${k}" aria-pressed="${ex === k}">${esc(T(`exercise.${k}`))}</button>`).join('')}</div>
      <h4>${esc(T('health.trips'))}</h4><div class="life-cats">${Object.keys(Pl.TRIPS).map(k => `<button data-travel="${k}" ${busy('TRAVEL') || away ? 'disabled' : ''}>${esc(T(`trip.${k}`))} · ${U.fmtMoney(Pl.tripCost(w, k))} · ${esc(T('health.days', { count: Pl.TRIPS[k].days }))}</button>`).join('')}</div>
      <p class="note">${esc(T('health.note'))}</p>`;
  }
  // Sports and arts (Dec 2026): their own page, for children from 6 as well as adults.
  function passionHtml(w, p) {
    const h = sportHtml(w, p) + talentHtml(w, p);
    return h || `<p class="muted">${esc(T('passion.young'))}</p>`;
  }
  // The life has ended: who comes next (a child or grandchild, someone random, someone you pick) or just watch.
  // "A life remembered": the life that just ended, in a few lines (from the engine's own records).
  function rememberHtml(w) {
    const s = w.player, e = s.ended, p = w.people[e.id];
    const kids = p.children.length, grand = p.children.reduce((t, id) => t + w.people[id].children.length, 0);
    const qual = p.quals.length ? (LES.C.COURSE_BY_ID[p.quals[p.quals.length - 1]] || { name: p.quals[p.quals.length - 1] }).name : '';
    const big = (s.moments || []).filter(m => m.big && m.day >= (e.since || 0) && m.day <= e.day).slice(-6);
    const partner = LES.Keepsake.partner(w), left = partner && partner.alive && !partner.away && e.why === 'died';
    return `<div class="card life-remember"><canvas id="life-remember-pic" width="72" height="96" aria-hidden="true"></canvas><div><h3>${esc(T('remember.title'))}</h3><div class="life-name">${esc(P.name(p))}</div>
      <div class="muted">${esc(p.birthDay < 0 && e.why === 'died' ? `${U.fmtDate(e.day)} · ${T('succ.diedAt', { age: e.age })}` : T('remember.years', { from: U.fmtDate(p.birthDay), to: U.fmtDate(e.day), age: e.age }))}${e.why === 'died' && p.causeOfDeath ? ` · ${esc(G(p.causeOfDeath))}` : ''}</div>
      <ul class="list-plain small">${partner ? `<li>❤️ ${esc(T('remember.partner', { other: P.name(partner) }))}${left ? ` · ${esc(T('remember.leaves', { other: partner.first, age: Math.floor(P.age(w, partner)) }))}` : ''}</li>` : ''}<li>👪 ${esc(T('remember.family', { kids: { key: 'remember.kids', params: { count: kids } }, grand: { key: 'remember.grand', params: { count: grand } } }))}</li>${qual ? `<li>🎓 ${esc(G(qual))}</li>` : ''}<li>💰 ${esc(e.nw > 0 ? T('remember.worth', { worth: U.fmtMoney(e.nw) }) : T('remember.peak', { worth: U.fmtMoney(p.peakNw || 0) }))}</li></ul>
      ${big.length ? `<div class="life-chips">${big.map(m => `<span class="life-chip">${esc(T(`moment.${m.kind}`, m.params))}</span>`).join('')}</div>` : ''}${legacyHtml(e)}<p><button type="button" class="ghost" data-keepsake="1">🖼️ ${esc(T('ks.save'))}</button></p></div></div>`;
  }
  // The legacy line on the remembrance card (Dec 2026): stars, the life goal and how far it got, goals reached.
  function legacyHtml(e) {
    const L = e && e.legacy;
    if (!L) return '';
    return `<div class="life-legacy"><b>${esc(T('legacy.title'))}</b> <span class="stars" aria-label="${esc(T('legacy.stars', { n: L.stars }))}">${'★'.repeat(L.stars)}${'☆'.repeat(5 - L.stars)}</span>
      <div class="small">${L.goal ? esc(T('legacy.goal', { goal: G(L.goalText), pct: L.prog })) : esc(T('legacy.noGoal'))} · ${esc(T('legacy.done', { n: L.done }))} · ${esc(T('legacy.happy', { n: L.happy }))}</div></div>`;
  }
  function successionHtml(w) {
    const s = w.player, e = s.ended, who = w.people[e.id], heirs = Pl.heirs(w);
    const res = Pl.search(w, UI._lifeSearch || '', 10), back = Pl.backHome ? Pl.backHome(w) : null, fam = Pl.family ? Pl.family(w) : [], same = Pl.sameAge ? Pl.sameAge(w) : null;
    const backHtml = back ? `<div class="card"><p>🏠 ${esc(T('succ.back', { name: P.name(back) }))}</p><button data-succ="${back.id}" data-how="back">${esc(T('succ.continue', { name: back.first }))}</button></div>` : '';
    // Continue as your child (Dec 2026): the family story is the obvious next step, the full list stays below.
    const best = !back && !s.spectator && Pl.bestHeir ? Pl.bestHeir(w) : null;
    const bestHtml = best ? `<div class="card life-next"><p>👪 ${esc(T('succ.best', { name: P.name(best.q), rel: T(`succ.rel.${best.rel}`), age: Math.floor(P.age(w, best.q)) }))}</p><button class="primary" data-succ="${best.q.id}" data-how="heir">${esc(T('succ.continue', { name: best.q.first }))}</button></div>` : '';
    const famHtml = fam.length ? `<h4>${esc(T('succ.family'))}</h4><ul class="list-plain">${fam.slice(0, 8).map(({ q, rel }) => `<li><span>${UI.plink(w, q.id)} <small class="muted">${esc(T(`succ.rel.${rel}`))} · ${Math.floor(P.age(w, q))}</small></span><button class="ghost small" data-succ="${q.id}" data-how="family">${esc(T('succ.take'))}</button></li>`).join('')}</ul>` : '';
    const whyHtml = (e.why === 'away' && e.reason ? `<p class="muted">${esc(T('succ.leftWhy', { why: T(`mv.why.${e.reason}`) }))}</p>` : '')
      + (e.how ? `<p class="muted">📜 ${esc(T('how.line', { hap: e.how.hap, pct: e.how.pct, won: e.how.won, lost: e.how.lost }))}${e.how.best ? ` ${esc(T('how.best', { what: T(`pz.m.${e.how.best}`) }))}` : ''}${e.how.worst ? ` ${esc(T('how.worst', { what: T(`pz.m.${e.how.worst}`) }))}` : ''}</p>` : '');
    return `${rememberHtml(w)}${backHtml}${bestHtml}<div class="card"><h3>${esc(T(e.why === 'died' ? 'succ.died' : 'succ.left', { name: P.name(who), age: e.age }))}</h3>${whyHtml}${s.spectator ? `<p class="muted">${esc(T('succ.watching'))}</p>` : `<p>${esc(T('succ.intro'))}</p>`}
      <h4>${esc(T('succ.heirs'))}</h4>${heirs.length ? `<ul class="list-plain">${heirs.map(q => `<li><span>${UI.plink(w, q.id)} <small class="muted">${Math.floor(P.age(w, q))}</small></span><button class="ghost small" data-succ="${q.id}" data-how="heir">${esc(T('succ.take'))}</button></li>`).join('')}</ul>` : `<p class="muted">${esc(T('succ.noHeirs'))}</p>`}${famHtml}
      <h4>${esc(T('succ.other'))}</h4>${same ? `<button class="ghost" data-succage="1">🎂 ${esc(T('succ.age'))}</button> ` : ''}<button class="ghost" data-succrandom="1">🎲 ${esc(T('succ.random'))}</button>
      <label class="life-search">${esc(T('succ.search'))} <input id="life-search" type="search" value="${esc(UI._lifeSearch || '')}" placeholder="${esc(T('succ.searchPh'))}" autocomplete="off"></label>
      <ul class="list-plain" id="life-search-res">${res.map(q => `<li><span>${UI.plink(w, q.id)} <small class="muted">${Math.floor(P.age(w, q))}</small></span><button class="ghost small" data-succ="${q.id}" data-how="chosen">${esc(T('succ.take'))}</button></li>`).join('')}</ul>
      ${s.spectator ? '' : `<button class="link" data-spectate="1">${esc(T('succ.spectate'))}</button>`}</div>
      <div class="card"><h3>${esc(T('succ.lives'))}</h3><ol class="life-lives">${s.chain.map((c, i) => { const q = w.people[c.id], end = s.chain[i + 1] ? s.chain[i + 1].day : e.day; return `<li>${UI.plink(w, c.id)} <small class="muted">${esc(T(`succ.how.${c.how}`))} · ${U.fmtDate(c.day)} – ${U.fmtDate(end)}${q && !q.alive ? ` · ${esc(T('succ.diedAt', { age: Math.floor(P.age(w, q)) }))}` : ''}</small></li>`; }).join('')}</ol></div>`;
  }
  // The People page (plan part 4): your friends, how close you are and what you can do together; people you
  // could get to know where you are; meeting someone online. Every request is answered by the other person.
  function friendsHtml(w, p) {
    const s = w.player, adult = P.isAdult(w, p), list = Pl.friendList ? Pl.friendList(w) : [], near = Pl.nearby ? Pl.nearby(w, p) : { work: [], school: [], home: [] };
    const busy2 = (kind, pid) => s.pending.some(c => c.kind === kind && c.args.pid === pid);
    const b = (attr, v, label, kind) => `<button class="ghost small" data-${attr}="${v}" ${busy2(kind, v) ? 'disabled' : ''}>${esc(label)}</button>`;
    const bar = c => `<span class="fr-bar" title="${esc(T('fr.closeness', { n: c }))}"><i style="width:${c}%"></i></span>`;
    const card = ({ f, q, c }) => `<li class="fr-card"><div><b>${UI.plink(w, q.id)}</b> <small class="muted">${Math.floor(P.age(w, q))} · ${esc(T(`fr.how.${f.how || 'met'}`))}${c >= 70 ? ` · ${esc(T('fr.close'))}` : ''}</small>${bar(c)}<small class="muted">${esc(T('fr.seen', { date: U.fmtDate(f.seen || f.since) }))}</small></div>
      <div class="fr-acts">${b('hang', q.id, T('fr.hang'), 'HANG_OUT')}${b('helpfr', q.id, T('fr.help'), 'HELP_FRIEND')}${adult ? b('askjob', q.id, T('fr.askJob'), 'ASK_HELP') + b('askmoney', q.id, T('fr.askMoney'), 'ASK_HELP') + (p.partnerId === null ? b('intro', q.id, T('fr.intro'), 'INTRODUCE') : '') + b('gift', q.id, T('love.gift'), 'GIFT') : ''}</div></li>`;
    const meet = (k, people) => people.length ? `<h5>${esc(T(`fr.where.${k}`))}</h5><ul class="list-plain">${people.map(q => `<li><span>${UI.plink(w, q.id)} <small class="muted">${Math.floor(P.age(w, q))}</small></span><button class="ghost small" data-friend="${q.id}" ${busy2('MAKE_FRIEND', q.id) ? 'disabled' : ''}>${esc(T('friends.ask'))}</button></li>`).join('')}</ul>` : '';
    const loans = (s.loans || []).map(l => { const q = w.people[l.pid]; return q ? `<li>${esc(T('fr.owe', { other: P.name(q), amt: U.fmtMoney(l.left) }))}</li>` : ''; }).join('');
    return `${list.length ? `<ul class="list-plain fr-list">${list.map(card).join('')}</ul>` : `<p class="muted">${esc(T('friends.none'))}</p>`}
      ${loans ? `<ul class="list-plain note">${loans}</ul>` : ''}
      <h4>${esc(T('fr.meet'))}</h4>${meet('work', near.work)}${meet('school', near.school)}${meet('home', near.home)}
      ${P.age(w, p) >= 13 ? `<p><button class="ghost small teal" data-online="1" ${s.pending.some(c => c.kind === 'MEET_ONLINE') ? 'disabled' : ''}>🌐 ${esc(T('fr.online'))}</button></p>` : ''}
      <p class="note">${esc(T('fr.note'))}</p>`;
  }
  // Babies and children: who looks after them, and reaching for them (the carer decides).
  function careHtml(w, p) {
    if (p.guardian === 'WELFARE') return `<p>${esc(T('care.welfare'))}</p><p class="note">${esc(T('care.note'))}</p>`;
    const carers = (p.caregivers || []).map(id => w.people[id]).filter(q => q && q.alive), g = Pl.carerOf(w, p);
    const asked = w.player.pending.some(c => c.kind === 'ASK_CARE');
    return `<p>${esc(T('care.by', { names: carers.map(q => P.name(q)).join(', ') || '—' }))}</p>
      ${g ? `<button class="ghost" data-care="1" ${asked ? 'disabled' : ''}>${esc(T('care.reach', { carer: P.name(g) }))}</button>` : ''}
      <p class="note">${esc(T('care.note'))}</p>`;
  }
  // Your own business: run it (put money in, sell, close) or start one the engine would allow.
  // Your staff (businesses that hire people, step 2): who works for you, the posts to fill, offers to people you know.
  function staffHtml(w, p) {
    const sc = Pl.staffCard && Pl.staffCard(w, p);
    if (!sc) return '';
    const s = w.player, busy = (k, pid) => s.pending.some(c => c.kind === k && (pid === undefined || c.args.pid === pid));
    let h = `<h4>${esc(T('staff.title'))}</h4>`;
    h += sc.staff.length ? `<ul class="list-plain life-jobs">${sc.staff.map(m => `<li><span>${UI.plink(w, m.id)}${m.family ? ` <small class="muted">· ${esc(T('staff.family'))}</small>` : ''}<br><small class="muted">${esc(T('staff.row', { job: G(m.job), pay: U.fmtMoney(m.pay), fit: Math.round(m.fit * 100) }))}</small></span><span><button class="ghost small" data-raisestaff="${m.id}" ${busy('RAISE_STAFF', m.id) ? 'disabled' : ''}>${esc(T('staff.raise'))}</button> <button class="ghost small" data-letgo="${m.id}" ${busy('LET_GO', m.id) ? 'disabled' : ''}>${esc(T('staff.letgo'))}</button></span></li>`).join('')}</ul>` : `<p class="muted">${esc(T('staff.none'))}</p>`;
    for (const post of sc.posts.filter(x => x.have < x.n)) {
      const j = LES.C.JOB_BY_ID[post.job], cands = Pl.staffCandidates(w, p, post.job);
      h += `<p class="muted">${esc(T('staff.open', { job: G(j.title), have: post.have, n: post.n }))}</p>${cands.length ? `<div class="life-cats">${cands.map(q => `<button class="ghost small" data-offerjob="${q.id}|${post.job}" ${busy('OFFER_JOB', q.id) ? 'disabled' : ''}>${esc(T('staff.offer', { name: name1(q) }))}</button>`).join('')}</div>` : ''}`;
    }
    return h + `<p class="note">${esc(T('staff.auto'))}</p>`;
  }
  function bizHtml(w, p) {
    if (!Pl.bizTypes) return '';
    const s = w.player, busy = k => s.pending.some(c => c.kind === k), b = p.manages >= 0 && w.biz[p.manages] && w.biz[p.manages].open ? w.biz[p.manages] : null;
    if (b) return `<h4>${esc(T('biz.yours'))}</h4><p>${esc(T('biz.now', { biz: b.name, cash: U.fmtMoney(b.cash), value: U.fmtMoney(b.equity), debt: U.fmtMoney(b.debt) }))}${b.profitHist.length < 12 ? ` ${esc(T('biz.young', { amt: U.fmtMoney(Math.max(0, Math.round(Pl.salePrice(b) * 0.7))) }))}` : ''}</p><div class="life-cats"><button data-inject="0.25" ${busy('INJECT') ? 'disabled' : ''}>${esc(T('biz.inject'))}</button><button data-sellbiz="1" ${busy('SELL_BIZ') ? 'disabled' : ''}>${esc(T('biz.sell'))}</button><button data-closebiz="1" ${busy('CLOSE_BIZ') ? 'disabled' : ''}>${esc(T('biz.close'))}</button></div>`;
    const ts = Pl.bizTypes(w, p).slice(0, 8);
    return `<details class="life-more" ${keep('startbiz')}><summary>${esc(T('biz.start'))}</summary><ul class="list-plain life-jobs">${ts.map(t => `<li><span><b>${esc(G(t.name))}</b><br><small class="muted">${esc(T('biz.capital', { capital: U.fmtMoney(t.capital) }))}${t.ok ? '' : ` · ${esc(T('learn.cost'))}`}</small></span><button class="ghost small" data-startbiz="${t.id}" ${!t.ok || busy('START_BIZ') ? 'disabled' : ''}>${esc(T('biz.go'))}</button></li>`).join('')}</ul><p class="note">${esc(T('biz.note'))}</p></details>`;
  }
  // Giving, volunteering, newcomers, elections.
  // A played president: the council (meet an official before a vote) and every law, with what each official would
  // probably say to each option (plan part 6).
  function lawHtml(w, p) {
    const g = w.gov, s = w.player, CO = LES.Council, GVx = LES.Gov, mark = { yes: '✔', maybe: '?', no: '✖', vacant: '–' };
    const busy = (k, key) => s.pending.some(c => c.kind === k && (key === undefined || c.args.key === key || c.args.role === key));
    const council = CO.ORDER.map(role => { const o = g.officials && g.officials[role], met = s.persuaded && s.persuaded[role] !== undefined && w.day - s.persuaded[role] <= 60;
      return `<li><span><b>${esc(G(CO.ROLES[role].en))}</b> <small class="muted">${o ? esc(CO.name(w, o)) : esc(T('gov.vacant'))}${met ? ` · ${esc(T('gov.met'))}` : ''}</small></span>${o ? `<button class="ghost small" data-meetoff="${role}" ${busy('MEET_OFFICIAL', role) ? 'disabled' : ''}>${esc(T('gov.meet'))}</button>` : ''}</li>`; }).join('');
    const laws = GVx.lawsFor(w).map(law => { const cur = g.laws[law.key];
      const opts = law.options.filter(o => String(o[0]) !== String(cur)).map(o => { const lean = Pl.lawLean(w, law.key, o[0]);
        return `<li><span>→ ${esc(G(o[1]))} <small class="law-lean" title="${esc(lean.map(x => `${G(CO.ROLES[x.role].en)}: ${T(`gov.lean.${x.lean}`)}`).join(' · '))}">${lean.map(x => mark[x.lean]).join(' ')}</small></span><button class="ghost small teal" data-law="${esc(`${law.key}|${o[0]}`)}" ${busy('PROPOSE_LAW', law.key) ? 'disabled' : ''}>${esc(T('gov.propose'))}</button></li>`; }).join('');
      return `<details class="life-more" ${keep(`law-${law.key}`)}><summary>${esc(G(law.name))} <small class="muted">${esc(T('gov.now', { item: GVx.optName(law.key, cur) }))}</small></summary><ul class="list-plain">${opts}</ul></details>`; }).join('');
    return `<h4>${esc(T('gov.council'))}</h4><ul class="list-plain">${council}</ul><h4>${esc(T('gov.changeLaw'))}</h4>${laws}<p class="note">${esc(T('gov.lawNote'))}</p>`;
  }

  // Festivals and seasons (step 4): the next festival, school holidays, going home, open houses, festival money,
  // the festival rush, holiday programmes, leave, and floods (getting ready, the relief centre, the clean-up).
  function festHtml(w, p) {
    const c = Pl.festCard && Pl.festCard(w, p);
    if (!c) return '';
    const s = w.player, busy = k => s.pending.some(x => x.kind === k), btn = (data, k, label) => `<button class="ghost small" data-${data} ${busy(k) ? 'disabled' : ''}>${esc(label)}</button>`;
    let h = `<h4>${esc(T('fest.title'))}</h4>`;
    const lines = [];
    if (c.fest) lines.push(c.fest.now ? T('fest.now', { festival: c.fest.name }) : T('fest.next', { festival: c.fest.name, date: U.fmtDate(c.fest.day), count: c.fest.day - w.day }));
    if (c.holiday) lines.push(T('fest.holidayNow')); else if (c.nextHoliday !== null && c.nextHoliday !== undefined) lines.push(T('fest.holidayNext', { date: U.fmtDate(c.nextHoliday) }));
    if (c.rush) lines.push(T('fest.rush', { festival: c.rush }));
    if (lines.length) h += `<p class="muted">${esc(lines.join(' · '))}</p>`;
    if (!P.isAdult(w, p)) return h;
    const b = [];
    if (c.away && c.fest) b.push(btn('gohome="1"', 'GO_HOME', T('fest.goHome', { name: c.away.name })));
    if (c.host && !c.hosting) b.push(btn('hostoh="1"', 'HOST_OPEN_HOUSE', T('fest.host')));
    if (c.visit) b.push(btn(`visitoh="${c.visit.pid}"`, 'VISIT_OPEN_HOUSE', T('fest.visit', { name: c.visit.name })));
    if (c.gift) b.push(btn('angpow="1"', 'GIVE_ANGPOW', T('fest.angpow')));
    if (c.rush) { b.push(btn('stall="1"', 'FESTIVAL_STALL', T('fest.stall'))); if (!c.job) b.push(btn('seasonal="1"', 'SEASONAL_JOB', T('fest.seasonal'))); }
    for (const k of c.kids || []) if (!k.prog) b.push(btn(`holprog="${k.id}"`, 'HOLIDAY_PROGRAMME', T('fest.programme', { name: k.name })));
    if (c.job && (c.fest || c.holiday)) b.push(btn('leave="1"', 'TAKE_LEAVE', T('fest.leave')));
    if (c.hosting) h += `<p>🎉 ${esc(T('fest.hosting'))}</p>`;
    if (c.flood) {
      h += `<p class="muted">🌊 ${esc(T(c.flood.warn ? 'fest.floodWarn' : 'fest.floodRisk'))}${c.flood.prepared ? ` · ${esc(T('fest.prepared'))}` : ''}</p>`;
      if (c.flood.season && !c.flood.prepared) b.push(btn('floodprep="1"', 'PREPARE_FLOOD', T('fest.prepare')));
      if (c.flood.warn && !c.evac) b.push(btn('evacuate="1"', 'EVACUATE', T('fest.evacuate')));
    }
    if (c.evac) h += `<p>⛺ ${esc(T('fest.evacuated', { date: U.fmtDate(c.evac) }))}</p>`;
    if (c.repair) h += `<p class="muted">🔧 ${esc(T('fest.repair', { amt: c.repair }))}</p>`;
    if (c.cleanup) b.push(btn('cleanup="1"', 'JOIN_CLEANUP', T('fest.cleanup')));
    if (b.length) h += `<div class="life-cats">${b.join('')}</div>`;
    return h + `<p class="note">${esc(T('fest.note'))}</p>`;
  }
  // Feuds and alliances (rules revision 17): your feuds (make peace, complain to the council), your allies, your
  // friends' quarrels (take sides) and people you could team up with.
  function tiesHtml(w, p) {
    const c = Pl.tiesCard && Pl.tiesCard(w, p);
    if (!c) return '';
    const s = w.player, busy = k => s.pending.some(x => x.kind === k), btn = (data, k, label) => `<button class="ghost small" data-${data} ${busy(k) ? 'disabled' : ''}>${esc(label)}</button>`;
    const why = x => G((x.k === 'ally' ? LES.Ties.ALLY_WHY : LES.Ties.WHY)[x.why] || x.why);
    let h = `<h4>${esc(T('tie.title'))}</h4>`;
    if (c.feuds.length) h += `<ul class="list-plain">${c.feuds.map(x => `<li><span>⚡ ${UI.plink(w, x.id)} <small class="muted">${esc(why(x))} · ${esc(T('tie.heat', { n: x.heat }))}</small></span><span>${btn(`peace="${x.id}"`, 'MAKE_PEACE', T('tie.peace'))}${x.council ? btn(`complain="${x.id}"`, 'COMPLAIN', T('tie.complain')) : ''}</span></li>`).join('')}</ul>`;
    if (c.allies.length) h += `<ul class="list-plain">${c.allies.map(x => `<li><span>🤝 ${UI.plink(w, x.id)} <small class="muted">${esc(why(x))}</small></span></li>`).join('')}</ul>`;
    if (!c.feuds.length && !c.allies.length) h += `<p class="muted">${esc(T('tie.none'))}</p>`;
    if (c.quarrels.length) h += `<p class="muted">${esc(T('tie.quarrels'))}</p><ul class="list-plain">${c.quarrels.map(x => `<li><span>${esc(T('tie.quarrel', { friend: x.name, foe: x.foeName }))}</span>${btn(`sides="${x.id}|${x.foe}"`, 'TAKE_SIDES', T('tie.sides'))}</li>`).join('')}</ul>`;
    if (c.suggest.length) h += `<p class="muted">${esc(T('tie.teamUp'))}</p><ul class="list-plain">${c.suggest.map(x => `<li><span>${UI.plink(w, x.id)} <small class="muted">${esc(G(LES.Ties.ALLY_WHY[x.how] || x.how))}</small></span>${btn(`allyask="${x.id}"`, 'FORM_ALLIANCE', T('tie.ally'))}</li>`).join('')}</ul>`;
    return h + `<p class="note">${esc(T('tie.note'))}</p>`;
  }
  function communityHtml(w, p) {
    const s = w.player, busy = k => s.pending.some(c => c.kind === k), g = w.gov, elect = g && LES.Gov && !LES.Gov.appointed();
    const newcomers = w.living.filter(q => q.alive && !q.away && q.migrant && P.isAdult(w, q) && q.arrivedDay !== null && q.arrivedDay > w.day - 90).slice(0, 4);
    const amt = Math.max(w.px(20), Math.round(0.02 * Pl.typicalPay(w)));
    return `<div class="life-cats"><button data-volunteer="1" ${busy('VOLUNTEER') ? 'disabled' : ''}>${esc(T('com.volunteer'))}</button><button data-donate="${amt}" ${busy('DONATE') ? 'disabled' : ''}>${esc(T('com.donate', { amt: U.fmtMoney(amt) }))}</button></div>
      ${elect ? `<h4>${esc(T('com.election'))}</h4><p>${esc(T('com.next', { date: U.fmtDate(g.electionDay), title: LES.Gov.title(w) }))}</p>${s.stand ? `<p class="muted">${esc(T('com.standing'))}</p>` : `<button class="ghost small" data-stand="1" ${busy('STAND') || P.age(w, p) < 21 ? 'disabled' : ''}>${esc(T('com.stand'))}</button>`}` : ''}
      ${Pl.isPresident && Pl.isPresident(w, p) ? lawHtml(w, p) : ''}
      ${newcomers.length ? `<h4>${esc(T('com.newcomers'))}</h4><ul class="list-plain">${newcomers.map(q => `<li><span>${UI.plink(w, q.id)}</span><button class="ghost small" data-welcome="${q.id}">${esc(T('com.welcome'))}</button></li>`).join('')}</ul>` : ''}
      <p class="note">${esc(T('com.note'))}</p>${festHtml(w, p)}${tiesHtml(w, p)}`;
  }
  function workHtml(w, p) {
    if (!p.adult) return `<p class="muted">${esc(T('cat.youngWork'))}</p>`;
    const s = w.player, apps = s.apps || [], waiting = s.pending.filter(c => c.kind === 'APPLY_JOB').map(c => c.args.vac);
    const list = Pl.openings(w, p, true).slice(0, 8), busy = k => s.pending.some(c => c.kind === k);
    const old = P.age(w, p) >= 55 && !p.retired && Pl.HANDLERS.RETIRE ? `<div class="life-cats"><button data-retire="1" ${busy('RETIRE') ? 'disabled' : ''}>${esc(T('work.retire'))}</button>${p.job && !s.keepWorking && P.age(w, p) >= 58 ? `<button data-keep="1" ${busy('KEEP_WORKING') ? 'disabled' : ''}>${esc(T('work.keep'))}</button>` : ''}</div>` : '';
    const now = p.job ? `<p>${esc(T('work.now', { job: p.job.title, pay: U.fmtMoney(p.job.salary), date: U.fmtDate(p.job.startDay) }))}</p>${Pl.HANDLERS.ASK_RAISE && !p.job.fixedTitle ? `<button class="ghost small" data-raise="1" ${busy('ASK_RAISE') ? 'disabled' : ''}>${esc(T('work.raise'))}</button> <button class="ghost small" data-quit="1" ${busy('QUIT_JOB') ? 'disabled' : ''}>${esc(T('work.quit'))}</button>` : ''}` : '';
    const when = v => { const d = v.closeDay - w.day; return d > 0 ? T('time.inDays', { count: d }) : T('time.today'); };
    const bb = Pl.bossOf && Pl.bossOf(w, p), boss = bb ? `<p class="muted">${esc(T('work.boss', { boss: LES.P.name(bb.boss), biz: bb.biz.name }))}</p>` : '';
    return `${now}${boss}${old}${bizHtml(w, p)}${staffHtml(w, p)}${apps.length ? `<h4>${esc(T('jobs.yourApps'))}</h4><ul class="list-plain">${apps.map(a => `<li><span>📄 ${esc(G(a.title))} · ${U.fmtMoney(a.salary)}</span><span class="muted">${esc(T('jobs.decides', { when: a.closeDay > w.day ? T('time.inDays', { count: a.closeDay - w.day }) : T('time.today') }))}</span></li>`).join('')}</ul>` : ''}
      <h4>${esc(T('jobs.openings'))}</h4>
      ${list.length ? `<ul class="list-plain life-jobs">${list.map(v => {
        const applied = v.appSet.has(p.id), queued = waiting.includes(v.id);
        return `<li><span><b>${esc(G(v.job.title))}</b> · ${U.fmtMoney(v.salary)}<br><small class="muted">${esc(T('jobs.closes', { when: when(v) }))}</small></span>
          ${applied ? `<span class="muted">✓ ${esc(T('jobs.applied'))}</span>` : queued ? `<span class="muted">⏳ ${esc(T('jobs.waiting'))}</span>` : `<button class="ghost small" data-apply="${v.id}">${esc(T('jobs.apply'))}</button>`}</li>`;
      }).join('')}</ul>` : `<p class="muted">${esc(T('jobs.none'))}</p>`}
      <p class="note">${esc(T('jobs.note'))}</p>`;
  }

  // ======================= View A: the life hub (default) =======================
  // Who you are (mood, goal), decisions (important ones first), tomorrow's plan, six tiles that open their own
  // page, the latest lines of your story, settings. Views B (planner) and C (story) come next.
  const ICON = { work: '💼', money: '💰', love: '❤️', health: '🩺', passion: '🏅', learn: '🎓', community: '🤝', care: '🧸', friends: '👫', school: '🎒' };
  const GROUP = { // the colour of a planned request in the day bar
    work: ['APPLY_JOB', 'ASK_RAISE', 'QUIT_JOB', 'START_BIZ', 'INJECT', 'SELL_BIZ', 'CLOSE_BIZ', 'RETIRE', 'KEEP_WORKING', 'OFFER_JOB', 'RAISE_STAFF', 'LET_GO'],
    money: ['INVEST', 'SELL', 'BUY_STOCK', 'SELL_STOCK', 'MOVE_HOME', 'BUY_TICKET', 'BUY_HOME', 'BUY_SMALLER', 'SELL_HOME', 'PAY_EXTRA', 'ASK_DEPOSIT', 'BUY_LET', 'SELL_LET'],
    love: ['DATE_NIGHT', 'ASK_DATE', 'ASK_PARTNER', 'PROPOSE', 'SEPARATE', 'COUNSEL', 'BABY_WISH', 'CARE_CHILD', 'CHOOSE_SCHOOL', 'VISIT', 'GIFT', 'AFFAIR', 'END_AFFAIR', 'CONFESS', 'ASK_CARE'],
    friends: ['MAKE_FRIEND', 'MEET_ONLINE', 'HANG_OUT', 'HELP_FRIEND', 'ASK_HELP', 'INTRODUCE'],
    health: ['SEE_DOCTOR', 'COUNSELLING', 'REST', 'SET_EXERCISE', 'TRAVEL'],
    passion: ['TAKE_UP_SPORT', 'TRAIN_IN_CITY', 'TRAIN', 'TRAIN_HARD', 'TRAIN_LIGHT', 'FIND_COACH', 'LEAVE_COACH', 'TRY_OUT', 'ENTER_EVENT', 'SIGN_CONTRACT', 'RETIRE_SPORT', 'BECOME_COACH', 'TAKE_STUDENT', 'COACH_CHILD', 'USE_SUPPLEMENT', 'TAKE_BRIBE', 'REPORT_BRIBE', 'TAKE_UP_TALENT', 'PRACTISE', 'PRACTISE_HARD', 'PRACTISE_LIGHT', 'FIND_TEACHER', 'TAKE_CITY_LESSONS', 'LEAVE_TEACHER', 'JOIN_GROUP', 'LEAVE_GROUP', 'ENTER_CONTEST', 'SHOWCASE', 'SIGN_AGENT', 'GO_PRO', 'BECOME_TEACHER', 'QUIT_TALENT', 'COPY_WORK', 'LIMIT_GAMING'],
    learn: ['ENROLL', 'DROP_OUT', 'SET_EFFORT', 'ASK_CLUB', 'QUIT_CLUB', 'ASK_SCHOOL', 'SET_PLAN', 'ASK_ALLOWANCE', 'STOP_SPENDING', 'SET_GOAL'],
    community: ['DONATE', 'VOLUNTEER', 'STAND', 'WELCOME', 'PROPOSE_LAW', 'MEET_OFFICIAL', 'GO_HOME', 'HOST_OPEN_HOUSE', 'VISIT_OPEN_HOUSE', 'GIVE_ANGPOW', 'PREPARE_FLOOD', 'EVACUATE', 'JOIN_CLEANUP', 'MAKE_PEACE', 'TAKE_SIDES', 'FORM_ALLIANCE', 'COMPLAIN', 'HOLIDAY_PROGRAMME', 'FESTIVAL_STALL', 'SEASONAL_JOB', 'TAKE_LEAVE'],
  };
  const groupOf = k => Object.keys(GROUP).find(g => GROUP[g].includes(k)) || 'work';
  const name1 = p => (p ? p.first.split(' ')[0] : '');

  // Every button that asks for something: its request kind and arguments (clicks, and greying out what cannot happen).
  const num = v => Number(v);
  // The number typed next to a share button (the box in the same row; the story view can show the same list).
  const qty = (tk, b) => { const box = (b && b.closest('li') && b.closest('li').querySelector('input[type=number]')) || $(`stk-${tk}`); return Math.floor(num(box ? box.value : 0)); };
  const ACTIONS = {
    apply: ['APPLY_JOB', v => ({ vac: num(v) })], care: ['ASK_CARE', () => ({})], effort: ['SET_EFFORT', v => ({ level: v })], club: ['ASK_CLUB', v => ({ club: v })],
    quitclub: ['QUIT_CLUB', () => ({})], allow: ['ASK_ALLOWANCE', v => ({ chores: v === '1' })], friend: ['MAKE_FRIEND', v => ({ pid: num(v) })], school: ['ASK_SCHOOL', v => ({ tier: v })],
    plan: ['SET_PLAN', v => ({ plan: v })], raise: ['ASK_RAISE', () => ({})], quit: ['QUIT_JOB', () => ({})], enroll: ['ENROLL', v => ({ course: v })], dropout: ['DROP_OUT', () => ({})],
    invest: ['INVEST', v => ({ share: num(v) })], sell: ['SELL', v => ({ share: num(v) })], home: ['MOVE_HOME', v => ({ tier: num(v) })],
    buystock: ['BUY_STOCK', (v, w, b) => ({ tk: v, shares: qty(v, b) || 1 })], sellstock: ['SELL_STOCK', (v, w, b) => ({ tk: v, shares: qty(v, b) || 1 })],
    sellall: ['SELL_STOCK', (v, w) => ({ tk: v, shares: Pl.held(Pl.person(w), v) || 1 })], retire: ['RETIRE', () => ({}), 'work.retireSure'], keep: ['KEEP_WORKING', () => ({})],
    doctor: ['SEE_DOCTOR', () => ({})], counselling: ['COUNSELLING', () => ({})], rest: ['REST', () => ({})], exercise: ['SET_EXERCISE', v => ({ level: v })], travel: ['TRAVEL', v => ({ kind: v })],
    startbiz: ['START_BIZ', v => ({ type: v })], inject: ['INJECT', v => ({ share: num(v) })], sellbiz: ['SELL_BIZ', () => ({}), 'biz.sure'], closebiz: ['CLOSE_BIZ', () => ({}), 'biz.sure'],
    ticket: ['BUY_TICKET', () => ({})], donate: ['DONATE', v => ({ amt: num(v) })], volunteer: ['VOLUNTEER', () => ({})], stand: ['STAND', () => ({})], welcome: ['WELCOME', v => ({ pid: num(v) })],
    date: ['ASK_DATE', v => ({ pid: num(v) })], partner: ['ASK_PARTNER', v => ({ pid: num(v) })], propose: ['PROPOSE', v => ({ kind: v })], counsel: ['COUNSEL', () => ({})],
    separate: ['SEPARATE', () => ({}), 'love.sure'], baby: ['BABY_WISH', v => ({ wish: v })], endaffair: ['END_AFFAIR', () => ({})], carekid: ['CARE_CHILD', v => ({ pid: num(v) })],
    visit: ['VISIT', v => ({ pid: num(v) })], gift: ['GIFT', v => ({ pid: num(v), share: 0.1 })], goal: ['SET_GOAL', v => ({ goal: v })],
    datenight: ['DATE_NIGHT', () => ({})], meetoff: ['MEET_OFFICIAL', v => ({ role: v })], law: ['PROPOSE_LAW', v => { const i = v.indexOf('|'); return { key: v.slice(0, i), v: v.slice(i + 1) }; }], online: ['MEET_ONLINE', () => ({})], hang: ['HANG_OUT', v => ({ pid: num(v) })], helpfr: ['HELP_FRIEND', v => ({ pid: num(v) })], askjob: ['ASK_HELP', v => ({ pid: num(v), kind: 'job' })],
    askmoney: ['ASK_HELP', v => ({ pid: num(v), kind: 'money' })],
    buyhome: ['BUY_HOME', v => ({ tier: num(v) })], buysmall: ['BUY_SMALLER', () => ({})], sellhome: ['SELL_HOME', () => ({}), 'home.sure'], payextra: ['PAY_EXTRA', v => ({ share: num(v) })],
    takeup: ['TAKE_UP_SPORT', v => ({ sport: v })], train: ['TRAIN', v => ({ load: v })], findcoach: ['FIND_COACH', v => ({ pid: num(v) })], leavecoach: ['LEAVE_COACH', () => ({})], sportcity: ['TRAIN_IN_CITY', () => ({})],
    tryout: ['TRY_OUT', () => ({})], enter: ['ENTER_EVENT', () => ({})], signc: ['SIGN_CONTRACT', () => ({})], retiresport: ['RETIRE_SPORT', () => ({}), 'sport.retireSure'],
    becomecoach: ['BECOME_COACH', () => ({})], coachkid: ['COACH_CHILD', v => ({ pid: num(v) })],
    takeuptalent: ['TAKE_UP_TALENT', v => ({ field: v })], practise: ['PRACTISE', v => ({ load: v })], findteacher: ['FIND_TEACHER', v => ({ pid: num(v) })], citylessons: ['TAKE_CITY_LESSONS', () => ({})], leaveteacher: ['LEAVE_TEACHER', () => ({})],
    joingroup: ['JOIN_GROUP', () => ({})], leavegroup: ['LEAVE_GROUP', () => ({})], contest: ['ENTER_CONTEST', () => ({})], showcase: ['SHOWCASE', () => ({})], signagent: ['SIGN_AGENT', () => ({})],
    gopro: ['GO_PRO', () => ({})], becometeacher: ['BECOME_TEACHER', () => ({})], quittalent: ['QUIT_TALENT', () => ({}), 'ta.quitSure'], limitgame: ['LIMIT_GAMING', v => ({ pid: num(v) })],
    gohome: ['GO_HOME', () => ({})], hostoh: ['HOST_OPEN_HOUSE', () => ({})], visitoh: ['VISIT_OPEN_HOUSE', v => ({ pid: num(v) })], angpow: ['GIVE_ANGPOW', () => ({})],
    stall: ['FESTIVAL_STALL', () => ({})], seasonal: ['SEASONAL_JOB', () => ({})], holprog: ['HOLIDAY_PROGRAMME', v => ({ pid: num(v) })], leave: ['TAKE_LEAVE', () => ({})],
    floodprep: ['PREPARE_FLOOD', () => ({})], evacuate: ['EVACUATE', () => ({})], cleanup: ['JOIN_CLEANUP', () => ({})],
    peace: ['MAKE_PEACE', v => ({ pid: num(v) })], complain: ['COMPLAIN', v => ({ pid: num(v) })], allyask: ['FORM_ALLIANCE', v => ({ pid: num(v) })],
    sides: ['TAKE_SIDES', v => { const [pid, foe] = v.split('|'); return { pid: num(pid), foe: num(foe) }; }],
    askdep: ['ASK_DEPOSIT', () => ({})], offerjob: ['OFFER_JOB', v => { const [pid, job] = v.split('|'); return { pid: num(pid), job }; }], raisestaff: ['RAISE_STAFF', v => ({ pid: num(v) })], letgo: ['LET_GO', v => ({ pid: num(v) }), 'staff.sure'], buylet: ['BUY_LET', v => ({ tier: num(v) })], selllet: ['SELL_LET', v => ({ i: num(v) }), 'home.sure'], intro: ['INTRODUCE', v => ({ pid: num(v) })], confess: ['CONFESS', () => ({}), 'love.sure'],
  };
  const actionOf = b => { for (const k of Object.keys(ACTIONS)) if (b.dataset[k] !== undefined && b.dataset[k] !== '') return [k, ACTIONS[k]]; return null; };
  const whyText = (w, kind, args, r) => LES.I18n.render(Pl.whyNot(w, kind, args, r));
  // After a redraw: grey out what cannot happen tomorrow (it can still be clicked, to say why).
  function markAvailability(el, w) {
    for (const b of el.querySelectorAll('button')) {
      if (b.disabled || b.dataset.choice) continue;
      const a = actionOf(b);
      if (!a) continue;
      const [, [kind, argsOf]] = a, args = argsOf(b.dataset[a[0]], w, b), r = Pl.check(w, kind, args);
      if (!r.ok) { b.classList.add('off'); b.setAttribute('aria-disabled', 'true'); b.title = whyText(w, kind, args, r); }
    }
  }

  const portrait = (c, w, p) => { LES.Portrait.draw(c, w, p); };
  const ring = (v, label, colour) => `<div class="life-ring" style="--v:${U.clamp(Math.round(v), 0, 100)};--c:${colour}"><b>${Math.round(v)}</b><small>${esc(label)}</small></div>`;

  // Character (the redesigned moments): traits with their level, standing in town, the closest people.
  function charHtml(w, p) {
    const c = Pl.character(w, p), dots = n => '●'.repeat(n) + '○'.repeat(3 - n);
    const tr = c.traits.length ? c.traits.map(x => `<span class="life-trait" title="${esc(T('life.traitPts', { count: x.pts }))}: ${esc(T(`traitfx.${x.t}`))}">${esc(T(`trait.${x.t}`))} <i>${dots(x.level)}</i></span>`).join('') : `<span class="muted">${esc(T('life.noTraits'))}</span>`;
    const close = c.bonds.length ? ` · ${esc(T('life.closest', { names: c.bonds.map(([q, v]) => `${q.first} ${Math.round(v)}`).join(', ') }))}` : '';
    const susp = c.susp !== null ? ` · <span class="life-susp">${esc(T('life.susp', { n: c.susp }))}</span>` : '';
    return `<div class="life-char"><div class="life-traits">${tr}</div><small class="muted">${esc(T('life.rep', { n: Math.round(c.rep) }))}${close}${susp}</small></div>`;
  }

  // Time inside (player-inside.js): the good-behaviour credit and the skip to release.
  // Worries, comforts and lasting marks (player-pressure.js): why the character feels the way they do.
  function pressureHtml(w, p) {
    const v = Pl.pressureView && Pl.pressureView(w, p);
    if (!v || !(v.worries.length + v.comforts.length + v.marks.length)) return '';
    const chip = (k, cls) => `<span class="chip ${cls}" title="${esc(T(`pz.tip.${k}`))}">${esc(T(`pz.${k}`))}</span>`;
    return `<div class="life-pressure">${v.worries.map(k => chip(k, 'bad')).join('')}${v.marks.map(k => chip(`m.${k}`, Pl.MARK[k][0] < 0 ? 'bad' : 'good')).join('')}${v.comforts.map(k => chip(k, 'good')).join('')}</div>`;
  }
  function insideHtml(w, p) {
    const x = Pl.insideOf && Pl.insideOf(w, p);
    if (!x) return '';
    const note = x.early ? 'in.early' : x.credit >= Pl.INSIDE.need ? 'in.earlyOn' : 'in.earlyOff';
    return `<div class="life-inside"><small class="muted">${esc(T('in.credit', { n: Math.round(x.credit) }))} · ${esc(T(note))}</small> ${x.skip ? `<small>${esc(T('in.skipping'))}</small>` : `<button class="ghost small" data-skipin="1" title="${esc(T('in.skipTip'))}">⏩ ${esc(T('in.skip'))}</button>`}</div>`;
  }
  function headHtml(w, p, sm) {
    const goal = p.goal && LES.Goals ? LES.Goals.DEFS[p.goal.id] : null, prog = goal && goal.progress ? U.clamp(goal.progress(w, p, p.goal), 0, 1) : 0;
    const goals = P.age(w, p) >= 16 && Pl.goals ? Pl.goals(w, p) : [];
    return `<div class="card life-head">
        <div class="life-pic"><canvas class="portrait" id="life-portrait" width="64" height="88" aria-hidden="true"></canvas>${LES.Album && LES.Album.available() ? `<button class="ghost life-album" data-album="1" title="${esc(T('album.tip'))}">📷 ${esc(T('ui.album'))}</button>` : ''}</div>
        <div class="life-who"><div class="life-name">${esc(sm.name)}</div>
          <div class="muted">${esc(T('life.ageStage', { age: sm.age, stage: T(`life.${sm.stage}`) }))}${UI.app.region ? ` · ${esc(LES.townName(w))}` : ''}</div>
          <div>${esc(status(w, p))}</div>${insideHtml(w, p)}${pressureHtml(w, p)}
          ${p.alive ? `<div class="life-mood">“${esc(LES.I18n.render(Pl.mood(w, p)))}”</div>` : ''}
          ${((rv) => (rv && rv.q && !(w.player.rival && w.player.rival.gone) ? `<div class="life-rival small">🏁 ${esc(T('rival.line', { name: P.name(rv.q), mine: rv.mine, theirs: rv.theirs }))}</div>` : ''))(Pl.rivalScore ? Pl.rivalScore(w) : null)}
          ${p.adult || p.nw > 0 ? `<div class="life-money">${esc(T('life.cash'))} <b>${U.fmtMoney(p.cash)}</b> · ${esc(T('life.worth'))} <b>${U.fmtMoney(p.nw)}</b></div>` : ''}</div>
        ${p.alive ? `<div class="life-rings">${ring(p.health, T('life.health'), 'var(--green)')}${ring(p.happy, T('life.happy'), 'var(--teal)')}${ring(p.stress, T('life.stress'), 'var(--red)')}</div>` : ''}
        ${p.alive && Pl.character ? charHtml(w, p) : ''}
      </div>
      ${goals.length && p.alive ? `<details class="card life-goal${goal ? '' : ' nudge'}" ${goal ? keep('goal') : 'open data-keep="goal"'}>${goal ? '' : `<p class="life-goal-ask">🎯 ${esc(T('legacy.ask'))}</p>`}<summary>${goal ? `${goal.icon} <b>${esc(G(LES.Goals.text(p.goal)))}</b><span class="life-goalbar"><i style="width:${Math.round(prog * 100)}%"></i></span>` : esc(T('goal.none'))} <small class="muted">${esc(T('goal.change'))}</small></summary>
        <div class="life-cats">${goals.map(id => { const d = LES.Goals.DEFS[id]; return `<button data-goal="${id}" class="${goal && p.goal.id === id ? 'on' : ''}">${d.icon} ${esc(G(d.name))}</button>`; }).join('')}</div><p class="note">${esc(T('goal.note'))}</p></details>` : ''}`;
  }

  const inboxOf = w => (w.player.inbox || []).slice().sort((a, b) => (Pl.isImportant(b) ? 1 : 0) - (Pl.isImportant(a) ? 1 : 0)); // (important ones first)
  function decisionsHtml(w, p) {
    const inbox = inboxOf(w);
    return inbox.length ? `<div class="card life-decisions"><h3>${esc(T('life.decisions'))} <small class="life-count">${inbox.length}</small></h3>${inbox.map(item => eventHtml(w, p, item)).join('')}</div>` : '';
  }
  function eventHtml(w, p, item) {
      const urgent = Pl.urgent(w);
      const e = Pl.eventById(item.ev), imp = Pl.isImportant(item), left = item.expires - w.day, ps = Object.assign({ name: P.name(p) }, item.params || {});
      const keyed = urgent && urgent.uid === item.uid;
      const choices = e.choices.map((c, i) => {
        let why = '';
        if (!c.story) { const args = c.target ? Pl.TARGETS[c.target](w, p, item) : {}; if (!args) why = T('cmd.error.no_target'); else { const r = Pl.check(w, c.cmd, args); if (!r.ok) why = whyText(w, c.cmd, args, r); } }
        return `<button class="ghost ${why ? 'off' : ''}" data-uid="${esc(item.uid)}" data-choice="${esc(c.id)}" ${keyed && i < 4 ? `aria-keyshortcuts="${i + 1}"` : ''} ${why ? `aria-disabled="true" title="${esc(why)}"` : ''}>${keyed && i < 4 ? `<span class="key" aria-hidden="true">${i + 1}</span>` : ''}${esc(T(`ev.${e.id}.${c.id}`, ps))}${why ? `<small>${esc(why)}</small>` : ''}</button>`;
      }).join('');
      return `<div class="life-event ${imp ? 'imp' : ''}" role="group" aria-label="${esc(T(`ev.${e.id}.title`, ps))}">
        <div class="life-event-head"><b>${imp ? '★ ' : ''}${esc(T(`ev.${e.id}.title`, ps))}</b><small class="muted">${imp ? esc(T('life.important')) : esc(T('life.daysLeft', { count: left }))}</small></div>
        <p>${esc(T(`ev.${e.id}.body`, ps))}</p>
        <div class="life-choices">${choices}<button class="link" data-auto="${esc(item.uid)}">${esc(T('life.letDecide', { name: name1(p) }))}</button></div>
        ${keyed ? `<small class="muted life-keys">${esc(T('keys.hint', { count: Math.min(4, e.choices.length) }))}</small>` : ''}
      </div>`;
  }

  // Tomorrow: an 8-hour bar (one block per planned request), the requests with a cancel cross, and their cost.
  function tomorrowHtml(w, p) {
    const s = w.player, list = s.pending || [];
    const hrs = list.reduce((t, c) => t + ((Pl.HANDLERS[c.kind] || {}).hours || 0), 0), cost = list.reduce((t, c) => t + Pl.costOf(w, p, c.kind, c.args), 0);
    const seg = [];
    for (const c of list) for (let i = 0; i < ((Pl.HANDLERS[c.kind] || {}).hours || 0); i++) seg.push(groupOf(c.kind));
    while (seg.length < Pl.DAY_HOURS) seg.push('');
    return `<div class="card life-queue"><div class="life-qhead"><h3>${esc(T('tomorrow.title'))}</h3><small class="muted">${esc(T('tomorrow.used', { hours: hrs, max: Pl.DAY_HOURS }))}${cost ? ` · ${esc(T('tomorrow.cost', { cost: U.fmtMoney(cost) }))}` : ''}</small></div>
      <div class="life-day" aria-hidden="true">${seg.slice(0, Math.max(Pl.DAY_HOURS, seg.length)).map(g => `<i class="${g ? `g-${g}` : ''}"></i>`).join('')}</div>
      ${list.length ? `<div class="life-chips">${list.map(c => `<span class="life-chip g-${groupOf(c.kind)}">${ICON[groupOf(c.kind)] || ''} ${esc(LES.I18n.render(Pl.describe(w, c)))} <small>${esc(T('queue.hours', { count: (Pl.HANDLERS[c.kind] || {}).hours || 0 }))}</small><button class="x" data-cancel="${esc(c.id)}" aria-label="${esc(T('queue.cancel'))}" title="${esc(T('queue.cancel'))}">✕</button></span>`).join('')}</div>`
        : `<p class="muted small">${esc(T('tomorrow.empty', { name: name1(p) }))}</p>`}</div>`;
  }

  // The six areas of life (three for children), each a tile with how things stand, opening its own page.
  function tileInfo(w, p, k) {
    const s = w.player, q = p.partnerId !== null ? w.people[p.partnerId] : null;
    switch (k) {
      case 'work': return { text: status(w, p), idea: p.job ? Pl.check(w, 'ASK_RAISE', {}).ok : !p.retired && P.isAdult(w, p) && Pl.openings(w, p).length > 0 };
      case 'money': return { text: T('tile.money', { cash: U.fmtMoney(p.cash), inv: U.fmtMoney(P.invValue(w, p)) }), idea: p.cash > 6 * p.mcost && P.invValue(w, p) < p.cash * 0.2 };
      case 'love': {
        const kids = p.careOf.filter(id => w.people[id].alive && !P.isAdult(w, w.people[id])).length;
        const base = q && q.alive ? T(s.married && s.married.pid === q.id ? 'tile.married' : 'tile.partner', { other: name1(q) }) : s.dating && w.people[s.dating.pid] ? T('tile.dating', { other: name1(w.people[s.dating.pid]) }) : T('tile.single');
        return { text: kids ? `${base} · ${T('tile.kids', { count: kids })}` : base, idea: !!(s.dating && s.dating.dates >= 3) };
      }
      case 'health': return { text: s.trip && s.trip.until > w.day ? T('trip.on', { trip: T(`trip.${s.trip.kind}`), date: U.fmtDate(s.trip.until) }) : T('tile.health', { health: Math.round(p.health), ex: T(`exercise.${s.exercise || 'none'}`) }), idea: p.stress > 70 || p.health < 60 };
      case 'passion': {
        const sc = Pl.sportCard ? Pl.sportCard(w, p) : null, tc = Pl.talentCard ? Pl.talentCard(w, p) : null, bits = [];
        if (sc && sc.on) bits.push(`${T(`sport.${sc.sport}`)} ${sc.rating}`);
        if (tc && tc.on) bits.push(`${T(`ta.f.${tc.field}`)} ${tc.rating}`);
        const idea = !!(sc && sc.on && !sc.coach && !sc.city && sc.level !== 'academy' && (sc.coaches.length || sc.cityOpen)) || !!(tc && tc.on && !tc.pro && !tc.teacher && !p.talent.outside && tc.teachers.length);
        return { text: bits.length ? bits.join(' · ') : T(sc || tc ? 'tile.passion.none' : 'passion.young'), idea };
      }
      case 'learn': return P.isAdult(w, p) ? { text: p.enrol ? T('life.status.study') : T('tile.courses', { count: Pl.courses ? Pl.courses(w, p).length : 0 }), idea: !p.enrol && !!Pl.courses && Pl.courses(w, p).some(c => c.chance > 0.6) }
        : { text: `${T(`school.${Pl.currentTier ? Pl.currentTier(w, p) : 'public'}`)}${s.club ? ` · ${T(`club.${s.club.id}`)}` : ''}`, idea: !s.club && P.age(w, p) >= 4 };
      case 'community': { const g = w.gov, el = g && LES.Gov && !LES.Gov.appointed(); return { text: el ? T('tile.election', { date: U.fmtDate(g.electionDay) }) : T('tile.volunteered', { count: s.volunteered || 0 }), idea: el && !s.stand && g.electionDay - w.day < 200 && P.age(w, p) >= 21 && g.president !== p.id }; }
      case 'care': { const g = Pl.carerOf(w, p); return { text: g ? T('tile.carer', { carer: name1(g) }) : p.guardian === 'WELFARE' ? T('care.welfare') : '—', idea: false }; }
      case 'friends': { const n = Pl.friendList ? Pl.friendList(w).length : (s.friends || []).length, close = Pl.friendList ? Pl.friendList(w).filter(x => x.c >= 70).length : 0; return { text: close ? T('tile.friendsClose', { count: n, close }) : T('tile.friends', { count: n }), idea: !n }; }
      default: return { text: '', idea: false };
    }
  }
  const pageHtml = (w, p, k) => (k === 'school' ? schoolHtml(w, p) : k === 'work' ? workHtml(w, p) : k === 'care' ? careHtml(w, p) : k === 'learn' && !P.isAdult(w, p) ? learnHtml(w, p) : k === 'learn' ? adultLearnHtml(w, p)
    : k === 'money' ? moneyHtml(w, p) : k === 'love' ? loveHtml(w, p) : k === 'community' ? communityHtml(w, p) : k === 'health' ? healthHtml(w, p) : k === 'passion' ? passionHtml(w, p) : k === 'friends' ? friendsHtml(w, p) : '');
  function areasHtml(w, p, cats) {
    if (UI.lifePage && (cats.includes(UI.lifePage) || UI.lifePage === 'school')) {
      const k = UI.lifePage;
      return `<div class="card life-page"><div class="life-pagehead"><button class="ghost small" data-back="1">← ${esc(T('life.back'))}</button><b>${ICON[k]} ${esc(k === 'school' ? schoolTitle(w, p) : T(`cat.${k}`))}</b></div><div class="life-cat-body">${pageHtml(w, p, k)}</div></div>`;
    }
    UI.lifePage = null;
    return `<div class="life-tiles">${cats.map(k => { const t = tileInfo(w, p, k); return `<button class="life-tile" data-page="${k}">${t.idea ? '<span class="life-dot" title=""></span>' : ''}<span class="ic">${ICON[k]}</span><b>${esc(T(`cat.${k}`))}</b><small>${esc(G(t.text))}</small></button>`; }).join('')}</div>`;
  }

  function latestHtml(w) {
    const j = w.player.journal.slice(-3).reverse();
    return `<div class="card"><h3>${esc(T('life.latest'))}</h3>${j.length ? `<ul class="list-plain life-journal">${j.map(e => `<li class="${e.imp >= 2 ? 'big' : ''}"><small class="muted">${U.fmtDate(e.day)}</small> ${esc(LES.I18n.render(e))}</li>`).join('')}</ul>` : `<p class="muted">${esc(T('journal.empty'))}</p>`}
      <details class="life-more" ${keep('journal')}><summary>${esc(T('life.story'))}</summary>${journalHtml(w)}</details></div>`;
  }
  // PL-14: the life story grouped by stage (newest stage first): highlights, then the everyday lines folded away.
  const isHighlight = e => e.imp >= 2 || e.kind === 'moment' || e.kind === 'life';
  const jLine = e => `<li class="${isHighlight(e) ? 'big' : ''}"><small class="muted">${U.fmtDate(e.day)}</small> ${e.kind === 'moment' ? `${MOMENT_ICON[e.moment] || '✨'} ` : ''}${esc(LES.I18n.render(e))}</li>`;
  function journalHtml(w) {
    const s = w.player, p = Pl.person(w), start = s.since || 0;
    const mine = s.journal.filter(e => e.day >= start);
    if (!mine.length || !p) return `<p class="muted">${esc(T('journal.empty'))}</p>`;
    const by = {};
    for (const e of mine) (by[Pl.stageOf(Math.max(0, Math.floor((e.day - p.birthDay) / 365)))] = by[Pl.stageOf(Math.max(0, Math.floor((e.day - p.birthDay) / 365)))] || []).push(e);
    const out = ['senior', 'adult', 'teen', 'child', 'baby'].filter(k => by[k]).map(k => {
      const big = by[k].filter(isHighlight), rest = by[k].filter(e => !isHighlight(e));
      return `<div class="life-era"><h5>${esc(T(`era.${k}`))}</h5>${big.length ? `<ul class="list-plain life-journal">${big.slice().reverse().map(jLine).join('')}</ul>` : ''}
        ${rest.length ? `<details class="life-more" ${keep(`era-${k}`)}><summary>${esc(T('era.more', { count: rest.length }))}</summary><ul class="list-plain life-journal">${rest.slice(-40).reverse().map(jLine).join('')}</ul></details>` : ''}</div>`;
    }).join('');
    return out + (s.chain.length > 1 ? `<p class="muted small">${esc(T('story.earlier', { count: s.chain.length - 1 }))}</p>` : '');
  }
  UI.lifeView = pref('les-life-view', 'A');
  const VIEWS = [['A', '▦', 'view.hub'], ['B', '▤', 'view.planner'], ['C', '📖', 'view.story']];
  const viewsHtml = () => `<div class="life-views" role="group" aria-label="${esc(T('view.label'))}">${VIEWS.map(([k, ic, key]) => `<button data-view="${k}" class="${UI.lifeView === k ? 'on' : ''}" aria-pressed="${UI.lifeView === k}">${esc(T(key))}</button>`).join('')}</div>`;
  function settingsHtml(w) {
    const s = w.player;
    return `<details class="card life-settings" ${keep('settings')}><summary>${esc(T('life.settings'))}</summary>
        <label>${esc(T('freq.label'))} <select id="life-freq">${['important', 'balanced', 'detailed'].map(k => `<option value="${k}" ${(s.freq || 'balanced') === k ? 'selected' : ''}>${esc(T(`freq.${k}`))}</option>`).join('')}</select></label>
        <label>${esc(T('set.auto'))} <select id="life-auto"><option value="1" ${pref('les-life-auto', '1') === '1' ? 'selected' : ''}>${esc(T('set.autoYes', { name: name1(Pl.person(w)) }))}</option><option value="0" ${pref('les-life-auto', '1') === '0' ? 'selected' : ''}>${esc(T('set.autoNo'))}</option></select></label>
        <label><input type="checkbox" id="life-lotto" ${s.noLottery ? '' : 'checked'}> ${esc(T('life.lotto'))}</label>
        <label><input type="checkbox" id="life-sensitive" ${s.noSensitive ? '' : 'checked'}> ${esc(T('life.sensitive'))}</label>
        <label><input type="checkbox" id="life-mature" ${s.mature ? 'checked' : ''}> ${esc(T('life.mature'))}</label>
        <p class="note">${esc(T('set.note'))}</p></details>`;
  }

  // A control the player is using right now (a list that is open, a box being typed in): redrawing would throw it away.
  const busyWith = el => { const a = document.activeElement; return !!a && el.contains(a) && (a.tagName === 'SELECT' || a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && /^(text|search|number)$/.test(a.type))); };
  UI.renderLife = function () {
    const el = $('tab-life');
    if (!el) return;
    if (busyWith(el)) return; // try again at the next redraw
    for (const d of el.querySelectorAll('details[data-keep]')) { if (d.open) UI._lifeOpen.add(d.dataset.keep); else UI._lifeOpen.delete(d.dataset.keep); } // as the player left them
    const w = where();
    if (!w) { el.innerHTML = `<div class="card"><p>${esc(T('life.none'))}</p></div>`; UI._lifeHtml = null; return; }
    if (w.player.waiting) { el.innerHTML = `<div class="card life-head"><div><div class="life-name">👶 ${esc(T('play.waiting'))}</div><p>${esc(T('life.waiting'))}</p></div></div>`; UI._lifeHtml = null; return; }
    const p = Pl.person(w), sm = Pl.summary(w), s = w.player, cats = catsFor(sm.stage);
    const first = !s.ended && p.alive && UI.sheet && UI.sheet.phone() && (Pl.urgent(w) || (UI.app.paused && UI.app.pauseReason === 'life' && inboxOf(w)[0])); // (on a phone a decision that holds the clock comes first, an everyday one too: below the rest nobody saw why the game stood still)
    const over = !!(UI.lifeOverMap && UI.lifeOverMap()), html = over && UI.lifePage && !s.ended && p.alive ? areasHtml(w, p, cats) : `${viewsHtml()}${first ? decisionsHtml(w, p) : ''}${headHtml(w, p, sm)}
      ${s.ended ? successionHtml(w) : !p.alive ? `<div class="card"><p>${esc(T('life.dead', { name: sm.name }))}</p></div>` : `${first || (UI.lifeOverMap && UI.lifeOverMap()) ? '' : decisionsHtml(w, p)}${UI.lifeView === 'B' && UI.planOpen ? '' : tomorrowHtml(w, p)}${areasHtml(w, p, cats)}`}
      ${latestHtml(w)}${settingsHtml(w)}`;
    if (html === UI._lifeHtml && el.firstElementChild) return; // nothing changed: leave the page alone
    el.innerHTML = html; UI._lifeHtml = html;
    const now = first ? first.uid : ''; if (now && now !== UI._lifeFirst) { const c = el.querySelector('.life-decisions'); if (c) c.scrollIntoView({ block: 'start' }); } UI._lifeFirst = now;
    portrait($('life-portrait'), w, p);
    for (const c of el.querySelectorAll('canvas.kin-pic')) portrait(c, w, w.people[Number(c.dataset.pid)]);
    if (s.ended) portrait($('life-remember-pic'), w, w.people[s.ended.id]);
    if (p && p.alive && !s.ended) markAvailability(el, w);
  };

  // Clicks in the tab (one listener; the tab is redrawn often).
  const say = r => { if (r && r.error) UI.toast(esc(r.why ? LES.I18n.render(r.why) : T(`cmd.error.${r.error}`))); else if (r && r.shown) UI.toast(esc(LES.I18n.render(r.shown))); else if (r && r.command) UI.toast(esc(T('jobs.queued'))); UI._lifeHtml = null; UI._storyHtml = null; UI._planHtml = null; UI.update(true); };
  // One handler for every My life button, in the side panel and in the story view.
  function onLifeClick(e, el) {
      const b = e.target.closest('button');
      const w = where();
      if (!b || !w) return;
      const redraw = () => { UI._lifeHtml = null; UI._storyHtml = null; UI._planHtml = null; UI.update(true); };
      if (b.dataset.album) { LES.Album.open(UI.app); return; }
      if (b.dataset.view) { UI.lifeView = b.dataset.view; UI.storyHidden = false; UI.planOpen = true; setPref('les-life-view', UI.lifeView); redraw(); if (UI.renderStory) UI.renderStory(); if (UI.renderPlanner) UI.renderPlanner(); if (UI.onLifeView) UI.onLifeView(UI.lifeView); return; }
      if (b.dataset.page) { UI.lifePage = b.dataset.page; redraw(); el.scrollTop = 0; return; }
      if (b.dataset.back) { UI.lifePage = UI.lifePage === 'school' ? UI._schoolFrom || null : null; redraw(); return; }
      if (b.dataset.schoolpage) { UI._schoolPid = Number(b.dataset.schoolpage); if (UI.lifeView === 'C' && !UI.storyHidden && el.closest && el.closest('.life-story')) UI.storySheet = 'school'; else { UI._schoolFrom = UI.lifePage; UI.lifePage = 'school'; } redraw(); el.scrollTop = 0; return; }
      if (b.dataset.choosesch) { say(Pl.plan(w, 'CHOOSE_SCHOOL', { pid: Number(b.dataset.pid), tier: b.dataset.choosesch })); return; }
      if (b.dataset.cancel) { Pl.cancel(w, b.dataset.cancel); redraw(); return; }
      if (b.dataset.skipin) { Pl.insideSkip(w, true); redraw(); UI.app.setSpeed(6); return; } // (to release at 100 days a second; the release moment slows it to 1x)
      if (b.dataset.choice) { say(Pl.choose(w, b.dataset.uid, b.dataset.choice)); return; }
      if (b.dataset.auto) { Pl.autoDecide(w, b.dataset.auto); redraw(); return; }
      if (b.dataset.succ) { const err = Pl.succeed(w, Number(b.dataset.succ), b.dataset.how); if (err) UI.toast(esc(T(`succ.err.${err}`))); else { UI._lifeSearch = ''; UI.app.focusPlayer(); } redraw(); return; }
      if (b.dataset.succage) { const q = Pl.sameAge(w); if (q && !Pl.succeed(w, q.id, 'age')) UI.app.focusPlayer(); redraw(); return; }
      if (b.dataset.succrandom) { const q = Pl.randomHeir(w); if (q && !Pl.succeed(w, q.id, 'random')) UI.app.focusPlayer(); redraw(); return; }
      if (b.dataset.keepsake) { LES.Keepsake.save(w); return; }
      if (b.dataset.spectate) { Pl.spectate(w); redraw(); return; }
      if (b.dataset.watch) { if (!(LES.Room && LES.Room.watch && LES.Room.watch(UI.app.renderer, w))) UI.toast(esc(T('sport.noWatch'))); return; } // watch your last match in the stadium
      const a = actionOf(b);
      if (!a) return;
      const [k, [kind, argsOf, sure]] = a;
      if ((k === 'buystock' || k === 'sellstock') && !(qty(b.dataset[k], b) >= 1)) { UI.toast(esc(T('money.qtyBad'))); return; }
      const args = argsOf(b.dataset[k], w, b), r = Pl.check(w, kind, args);
      if (!r.ok) { UI.toast(esc(whyText(w, kind, args, r))); return; }
      if (sure && !confirm(T(sure))) return;
      say(Pl.plan(w, kind, args));
  }
  UI.initLife = function () {
    const el = $('tab-life');
    if (!el) return;
    el.addEventListener('click', e => onLifeClick(e, el));
    el.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.keep) { if (d.open) UI._lifeOpen.add(d.dataset.keep); else UI._lifeOpen.delete(d.dataset.keep); } }, true); // (toggle does not bubble)
    el.addEventListener('input', e => { // the search box: redraw only the results (keeps typing smooth)
      if (e.target.id && e.target.id.startsWith('stk-')) UI._lifeInputs[e.target.id] = e.target.value;
      const w = where();
      if (e.target.id !== 'life-search' || !w) return;
      UI._lifeSearch = e.target.value;
      const box = $('life-search-res');
      if (box) box.innerHTML = Pl.search(w, UI._lifeSearch, 10).map(q => `<li><span>${UI.plink(w, q.id)} <small class="muted">${Math.floor(P.age(w, q))}</small></span><button class="ghost small" data-succ="${q.id}" data-how="chosen">${esc(T('succ.take'))}</button></li>`).join('');
    });
    el.addEventListener('change', e => {
      const w = where();
      if (e.target.tagName === 'SELECT') e.target.blur(); // chosen: the page may redraw again
      if (e.target.id === 'life-freq' && w) w.player.freq = e.target.value;
      if (e.target.id === 'life-auto') setPref('les-life-auto', e.target.value);
      if (e.target.id === 'life-lotto' && w) { w.player.noLottery = !e.target.checked; UI.update(true); }
      if (e.target.id === 'life-sensitive' && w) w.player.noSensitive = !e.target.checked;
      if (e.target.id === 'life-mature' && w) w.player.mature = e.target.checked;
      if (e.target.dataset && e.target.dataset.kidschool && e.target.value && w) say(Pl.plan(w, 'CHOOSE_SCHOOL', { pid: Number(e.target.dataset.kidschool), tier: e.target.value }));
    });
  };

  // For the story and planner views (js/ui/life-story.js, life-planner.js): the same pieces and the same buttons.
  UI._life = { where, T, decisionsHtml, eventHtml, inboxOf, viewsHtml, tomorrowHtml, pageHtml, successionHtml, portrait, ring, status, catsFor, ICON, groupOf, name1, tileInfo, markAvailability, onLifeClick, keep, busyWith: el => busyWith(el) };

  // ---- The clock: important decisions hold it; everyday ones are left to the character at fast speeds ----
  // An important decision is waiting: the clock stays stopped, and the decision is shown.
  UI.lifeBlocked = function () {
    const w = where(), item = w && !w.player.ended ? Pl.urgent(w) : null;
    if (!item) return false;
    UI.toast(`★ ${esc(T('life.decideFirst', { title: T(`ev.${item.ev}.title`, item.params || {}) }))}`, '', -1, true);
    UI.lifePage = null; UI.setTab('life'); UI._lifeHtml = null; UI.update(true);
    if (UI.flashDecision && UI.flashDecision()) return true; // (shown over the map: js/ui/life-play.js)
    const card = document.querySelector('#tab-life .life-event.imp');
    if (card) { card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash'); card.scrollIntoView({ block: 'nearest' }); }
    return true;
  };

  // ---- Big moments: slow to 1x, a card, then back to the previous speed after 10 s unless you act ----
  const MOMENT_ICON = { born: '👶', school: '🎒', schoolDone: '🎓', graduated: '🎓', firstJob: '💼', together: '🏠', married: '💍', child: '👶', grandchild: '👶', business: '🏪', elected: '🏛️', retired: '🌅', lost: '🕯️', jackpot: '🎉' };
  let card = null, cardTimer = null, momentQ = [];
  function closeMoment(resume) {
    const app = UI.app;
    if (cardTimer) { clearInterval(cardTimer); cardTimer = null; }
    const m = card && card.m;
    if (card) { card.el.remove(); card = null; }
    if (resume && m && m.resumeIdx !== null && !UI.lifeBlocked()) app.setSpeed(m.resumeIdx);
    if (momentQ.length) showMoment(momentQ.shift());
  }
  function showMoment(m) {
    const app = UI.app, w = where(), p = w && Pl.person(w);
    if (!w || !p) return;
    if (card) { momentQ.push(m); return; }
    const el = document.createElement('div');
    el.id = 'life-moment'; el.className = `life-moment ${m.kind === 'lost' ? 'sad' : ''}`;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', T(`moment.${m.kind}`, m.params));
    el.innerHTML = `<canvas width="72" height="96" aria-hidden="true"></canvas><div class="life-moment-body"><div class="life-moment-ic">${MOMENT_ICON[m.kind] || '✨'}</div>
      <div class="life-moment-title">${esc(T(`moment.${m.kind}`, m.params))}</div><div class="muted">${esc(P.name(p))} · ${esc(T('life.ageStage', { age: Math.floor((m.day - p.birthDay) / 365), stage: T(`life.${Pl.stageOf(Math.floor((m.day - p.birthDay) / 365))}`) }))} · ${esc(U.fmtDate(m.day))}</div>
      <div class="life-moment-foot"><button class="primary" data-go="1">${esc(T('moment.continue'))}</button><span class="life-moment-count"></span></div></div>`;
    document.body.appendChild(el);
    portrait(el.querySelector('canvas'), w, p);
    card = { el, m };
    if (m.sound && LES.Audio && LES.Audio.play) LES.Audio.play(m.sound);
    let left = 10;
    const count = el.querySelector('.life-moment-count');
    const tick = () => { count.textContent = m.resumeIdx !== null ? T('moment.resume', { count: left }) : ''; };
    tick();
    if (m.resumeIdx !== null) cardTimer = setInterval(() => { left--; if (left <= 0) closeMoment(true); else tick(); }, 1000);
    el.querySelector('[data-go]').onclick = () => closeMoment(true);
    el.addEventListener('pointerdown', ev => { if (!ev.target.closest('[data-go]') && cardTimer) { clearInterval(cardTimer); cardTimer = null; count.textContent = T('moment.held'); } });
  }
  // PL-14 keys (before the game's own keys, which use 1-8 for speed): while an important decision waits (the
  // speed is locked then), 1-4 answer it. Enter or Esc continues a big-moment card. Esc goes back one page in
  // My life, or closes the Story view's sheet, or the Story view itself.
  window.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || (LES.Setup && LES.Setup.isOpen && LES.Setup.isOpen())) return;
    const a = document.activeElement;
    if (a && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) return;
    const w = where();
    if (!w || !w.player) return;
    const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (card && (e.key === 'Enter' || e.key === 'Escape')) { stop(); closeMoment(true); return; }
    if (/^[1-4]$/.test(e.key)) {
      const it = Pl.urgent(w), ev = it && Pl.eventById(it.ev), c = ev && ev.choices[Number(e.key) - 1];
      if (!c) return;
      stop(); say(Pl.choose(w, it.uid, c.id)); return;
    }
    if (e.key !== 'Escape') return;
    const storyOn = UI.lifeView === 'C' && !UI.storyHidden && document.querySelector('.life-story:not(.hidden)');
    if (storyOn && UI.storySheet) { stop(); UI.storySheet = null; UI._storyHtml = null; UI.renderStory(); return; }
    if (storyOn) { stop(); UI.storyHidden = true; UI._storyHtml = null; UI.renderStory(); return; }
    if (UI.tab === 'life' && UI.lifePage) { stop(); UI.lifePage = UI.lifePage === 'school' ? UI._schoolFrom || null : null; UI._lifeHtml = null; UI.update(true); }
  }, true);
  // Any other action by the player stops the countdown (they are busy; Continue restores the speed).
  document.addEventListener('keydown', () => { if (card && cardTimer) { clearInterval(cardTimer); cardTimer = null; const c = card.el.querySelector('.life-moment-count'); if (c) c.textContent = T('moment.held'); } }, true);

  // Every few hundred ms: what the clock should do for this life, new decisions, new moments, the end of a life.
  const seen = new Set();
  // PL-14: no storm of pop-ups. At most 3 life pop-ups in 8 seconds; the rest are counted in one
  // "+N more in your life story" note (everything is still in the journal). Important ones always show.
  const recent = [];
  let extra = 0;
  function lifeToast(html, when, pid, big, always) {
    const now = Date.now();
    while (recent.length && now - recent[0] > 8000) recent.shift();
    if (!recent.length) extra = 0;
    if (!always && recent.length >= 3) {
      extra++;
      const t = UI.toast(`📖 ${esc(T('toast.more', { count: extra }))}`, '', -1, false, 'life-more');
      if (t) { t.querySelector('.m').innerHTML = `📖 ${esc(T('toast.more', { count: extra }))}`; t.onclick = () => UI.setTab('life'); }
      return null;
    }
    recent.push(now);
    return UI.toast(html, when, pid, big);
  }
  UI._lifeToast = lifeToast;
  UI.watchLife = function () {
    const app = UI.app, w = where(), tab = document.querySelector('#tabs button[data-tab="life"]');
    if (tab) tab.classList.toggle('hidden', !w);
    if (UI.renderStory) UI.renderStory(); // view C (life story), when chosen
    if (UI.renderPlanner) UI.renderPlanner(); // view B (day planner), when chosen
    if (!w) return;
    const s = w.player;
    s.autoMinor = pref('les-life-auto', '1') === '1' && app.speedDps && app.speedDps() >= 1;
    s.stopOn = { important: true, minor: true, moments: true };
    if (w.pauseRequested && app.region && w !== app.world) { app.pauseReason = w.pauseRequested; w.pauseRequested = null; if (!app.paused) app.togglePause(); } // (another town of the region)
    if (UI._lifeWaiting && !s.waiting) { // Start at Birth: you have just been born
      UI._lifeWaiting = false; // first: focusPlayer redraws the panels, which comes back here
      if (!app.paused) app.togglePause();
      app.focusPlayer();
    }
    UI._lifeWaiting = !!s.waiting;
    const end = s.ended;
    if (end && UI._lifeEnded !== `${end.id}-${end.day}`) { // the life just ended: say so, and pause to choose
      UI._lifeEnded = `${end.id}-${end.day}`;
      if (w.day - end.day <= 1) { const t = UI.toast(`🕯️ ${esc(T(end.why === 'died' ? 'succ.died' : 'succ.left', { name: P.name(w.people[end.id]), age: end.age }))}`, U.fmtDate(w.day), -1, true); if (t) t.onclick = () => UI.setTab('life'); if (!app.paused) app.togglePause(); UI.setTab('life'); }
    }
    const back = end && Pl.backHome ? Pl.backHome(w) : null;
    if (back && UI._lifeBack !== `${end.id}-${end.day}`) { // the person you played has come back to town
      UI._lifeBack = `${end.id}-${end.day}`;
      const t = UI.toast(`🏠 ${esc(T('succ.back', { name: P.name(back) }))}`, U.fmtDate(w.day), -1, true); if (t) t.onclick = () => UI.setTab('life'); if (!app.paused) app.togglePause(); UI.setTab('life');
    }
    const inbox = s.inbox || [];
    if (tab) tab.dataset.count = inbox.length || '';
    for (const item of inbox) {
      if (seen.has(item.uid)) continue;
      seen.add(item.uid);
      if (w.day - item.day > 1) continue; // already there (a loaded save)
      const imp = Pl.isImportant(item), t = lifeToast(`${imp ? '★' : '📩'} ${esc(T('life.newDecision', { title: T(`ev.${item.ev}.title`, item.params || {}) }))}`, U.fmtDate(w.day), -1, true, imp);
      if (t) t.onclick = () => UI.setTab('life');
      if (imp || !s.autoMinor) { UI.lifePage = null; UI.setTab('life'); if (UI.sheet) UI.sheet.atLeast('half'); }
    }
    // Moments: small ones as a toast; big ones slow the clock to 1x with a card (unless a decision holds it).
    momentQ = momentQ.filter(m => w.day - m.day <= 30); if (card && w.day - card.m.day > 30) closeMoment(false); // (a card nobody closed stood there for years at the fast speeds; own playtest, Dec 25)
    const ms = s.moments || [];
    if (UI._momentSeq === undefined) UI._momentSeq = ms.length ? ms[ms.length - 1].seq : 0; // (a loaded game: old moments are not replayed)
    for (const m of ms) {
      if (m.seq <= UI._momentSeq) continue;
      UI._momentSeq = m.seq;
      if (w.day - m.day > 2) continue;
      if (!m.big) { lifeToast(`✨ ${esc(T(`moment.${m.kind}`, m.params))}`, U.fmtDate(m.day), s.id, false, false); continue; }
      const was = app.pauseReason === 'moment' || !app.paused ? (app.awaiting ? app.firstSpeed() : app.speedIdx) : null; // (after the fast wait for a birth: the story's pace)
      app.pauseReason = null;
      const blocked = !!Pl.urgent(w);
      const m2 = Object.assign({}, m, { resumeIdx: blocked || was === null || was === 0 ? null : was });
      if (!blocked && was !== null) app.setSpeed(0); // 1x: the town keeps moving while you take it in
      showMoment(m2);
    }
  };
})(globalThis.LES = globalThis.LES || {});
