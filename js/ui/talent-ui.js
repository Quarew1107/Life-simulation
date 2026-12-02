// Talent careers, step 3 (rules revision 18): the person panel's card, the Society tab's card (with the famous-people
// list shared with sport), and the report's section. Read-only views of LES.Talent and LES.TalentScene.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, UI = LES.UI = LES.UI || {};
  const esc = U.esc, T = (k, p) => LES.I18n.t(k, p), G = s => LES.I18n.g(s), t = (k, p) => esc(T(k, p));
  const TA = () => LES.Talent, TS = () => LES.TalentScene;
  const on = w => !!TA() && TA().on(w);
  const link = (w, id) => (UI.plink ? UI.plink(w, id) : esc(P.name(w.people[id]))); // (the tests page has no panels)
  UI.TALENT_ICON = { music: '🎵', art: '🎨', acting: '🎭', esports: '🎮' };
  UI.TALENT_COLOUR = { music: '#f4a261', art: '#9b5de5', acting: '#e76f51', esports: '#00b4d8' };
  const bar = (v, c) => `<span style="display:inline-block;width:46px;height:6px;background:#2a323c;border-radius:3px;vertical-align:middle"><span style="display:block;width:${Math.round(U.clamp(v, 0, 100) * 0.46)}px;height:6px;background:${c};border-radius:3px"></span></span>`;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const field = id => `${UI.TALENT_ICON[id] || ''} ${t(`ta.f.${id}`)}`;
  const level = (w, p) => t(`ta.lv.${TA().level(w, p)}`);
  const award = a => t('ta.award', { place: T(`ta.place.${a.pl}`), event: G(a.e), year: T('ta.year', { year: a.y }) });

  // The person panel: field and level, skill and rating, teacher or students, fame, agency, recent prizes.
  UI.talentCard = function (w, p) {
    if (!on(w) || !p || !p.talent) return '';
    const x = p.talent, Ta = TA(), c = UI.TALENT_COLOUR[x.id], rows = [];
    rows.push(`<li><span>${field(x.id)}</span><span class="muted">${level(w, p)}</span></li>`);
    rows.push(`<li><span>${t('ta.skill', { n: Math.round(x.skill) })}</span><span class="muted">${t('ta.rating', { n: Math.round(Ta.rating(p)) })} ${bar(Ta.rating(p), c)}</span></li>`);
    if (x.teacher >= 0 && w.people[x.teacher]) rows.push(`<li><span>${t('ta.teacher')}</span><span>${link(w, x.teacher)}</span></li>`);
    const st = Ta.studentsOf(w, p);
    if (st.length) rows.push(`<li><span>${t('ta.students', { count: st.length })}</span><span class="muted">${st.slice(0, 4).map(q => link(w, q.id)).join(', ')}</span></li>`);
    if (x.fame) rows.push(`<li><span>${t('ta.fame')}</span><span class="muted">${Math.round(x.fame)}/100 ${bar(x.fame, '#f2c14e')}</span></li>`);
    if (x.agent) rows.push(`<li><span>${t('ta.agent')}</span><span class="muted">${U.fmtMonthYear(x.agent)}</span></li>`);
    const aw = x.awards && x.awards.list.length ? `<div class="muted" style="margin-top:4px">${t('ta.awards')} (${x.awards.n})</div><ul class="list-plain">${x.awards.list.slice(-3).reverse().map(a => `<li><span>🏆 ${award(a)}</span></li>`).join('')}</ul>` : '';
    return `<div class="card"><h3>${t('ta.card')}</h3><ul class="list-plain">${rows.join('')}</ul>${aw}<div class="note">${t('ta.cardNote')}</div></div>`;
  };

  // The famous-people list, shared with sport: the best known in town for their talent or their sport.
  UI.famous = function (w, n) {
    const out = [];
    for (const p of w.living) {
      if (!p.alive || p.away) continue;
      const tf = p.talent && p.talent.fame || 0, sf = p.sport && p.sport.fame || 0;
      if (Math.max(tf, sf) < 20) continue;
      out.push(tf >= sf ? { p, fame: tf, what: field(p.talent.id), lvl: on(w) ? level(w, p) : '' } : { p, fame: sf, what: `🏅 ${t(`sport.${p.sport.id}`)}`, lvl: '' });
    }
    return out.sort((a, b) => b.fame - a.fame || a.p.id - b.p.id).slice(0, n || 8);
  };
  const famousHtml = w => {
    const f = UI.famous(w, 8);
    return `<div class="muted" style="margin-top:6px">⭐ ${t('ta.famous')}</div>` + (f.length
      ? `<ul class="list-plain">${f.map(x => `<li><span>${link(w, x.p.id)} <span class="muted">${x.what}${x.lvl ? ` · ${x.lvl}` : ''}</span></span><span class="muted">${Math.round(x.fame)} ${bar(x.fame, '#f2c14e')}</span></li>`).join('')}</ul>`
      : `<p class="note">${t('ta.none')}</p>`) + `<div class="note">${t('ta.famousNote')}</div>`;
  };

  // The Society tab: who practises, the levels, the arts centre, this year's events, scams and copying, the famous.
  UI.talentTownHtml = function (w) {
    if (!on(w)) return '';
    const s = TA().summary(w), sc = TS() ? TS().summary(w) : null, pct = x => `${Math.round(x * 100)}%`, st = TA().state(w);
    const by = TA().FIELDS.map(f => `${field(f.id)} ${s.by[f.id] || 0}`).join(' · ');
    const ev = sc ? Object.entries(sc.events).filter(([, e]) => e.y >= w.date.year - 1).sort((a, b) => b[1].y - a[1].y).map(([k, e]) => `<li><span>🏆 ${t('ta.event', { event: cap(G(TS().EVENTS[k])), name: P.name(w.people[e.win]), count: e.n })}</span><span class="muted">${t('ta.year', { year: e.y })}</span></li>`).join('') : '';
    return `<div class="card"><h3>${t('ta.town')}</h3>
      <div class="stat-grid">
        <div class="stat"><div class="v">${s.active}</div><div class="l">${t('ta.nActive')}</div></div>
        <div class="stat"><div class="v">${pct(s.kidShare)}</div><div class="l">${t('ta.kids')}</div></div>
        <div class="stat"><div class="v">${pct(s.adultShare)}</div><div class="l">${t('ta.adults')}</div></div>
        <div class="stat"><div class="v">${s.levels.semi}</div><div class="l">${t('ta.nSemi')}</div></div>
        <div class="stat"><div class="v">${s.pros}</div><div class="l">${t('ta.nPros')}</div></div>
        <div class="stat"><div class="v">${s.teachers}</div><div class="l">${t('ta.nTeachers')}</div></div>
      </div>
      <p><span class="muted">${t('ta.byField')}:</span> ${by}</p>
      <p>${sc && sc.centre ? `🏛️ ${t('ta.centre', { date: U.fmtMonthYear(st.centreDay || 0) })}` : `<span class="muted">${t('ta.noCentre')}</span>`}</p>
      ${ev ? `<div class="muted">${t('ta.events')}</div><ul class="list-plain">${ev}</ul>` : ''}
      ${sc ? `<p><span class="muted">${t('ta.scams')}:</span> ${t('ta.scamsV', { count: sc.scams, amt: U.fmtMoney(sc.scamLoss) })} · <span class="muted">${t('ta.copied')}:</span> ${t('ta.copiedV', { count: sc.copied, caught: sc.caught })}</p>` : ''}
      ${famousHtml(w)}
      <div class="note">${t('ta.note')}</div></div>`;
  };

  // The report: the town's numbers, the famous (names only: the report is a page of its own).
  UI.talentReport = function (w) {
    if (!on(w)) return '';
    const s = TA().summary(w), sc = TS() ? TS().summary(w) : { centre: false, awards: 0, prizes: 0, scams: 0, scamLoss: 0, copied: 0, caught: 0, signed: 0 }, pct = x => `${Math.round(x * 100)}%`;
    return `<section><h2>${t('ta.town')}</h2><div class="grid"><div class="card"><table>
<tr><td>${t('ta.nActive')}</td><td>${s.active} (${t('ta.kids')} ${pct(s.kidShare)}, ${t('ta.adults')} ${pct(s.adultShare)})</td></tr>
<tr><td>${t('ta.byField')}</td><td>${TA().FIELDS.map(f => `${esc(T(`ta.f.${f.id}`))} ${s.by[f.id] || 0}`).join(', ')}</td></tr>
<tr><td>${t('ta.nSemi')} / ${t('ta.nPros')}</td><td>${s.levels.semi} / ${s.pros}</td></tr>
<tr><td>${t('ta.rGigs')}</td><td>${s.stats.gigs} (${U.fmtMoney(s.stats.gigPay)})</td></tr>
<tr><td>${t('ta.rPrizes')}</td><td>${U.fmtMoney(sc.prizes)} (${sc.awards})</td></tr>
<tr><td>${t('ta.scams')} / ${t('ta.copied')}</td><td>${sc.scams} (${U.fmtMoney(sc.scamLoss)}) / ${sc.copied}</td></tr></table></div>
<div class="card"><b>⭐ ${t('ta.famous')}</b><table>${UI.famous(w, 8).map(x => `<tr><td>${esc(P.name(x.p))}</td><td>${x.what}</td><td>${Math.round(x.fame)}</td></tr>`).join('') || '<tr><td>—</td></tr>'}</table></div></div></section>`;
  };
})(globalThis.LES = globalThis.LES || {});
