// Town health strip (owner-approved plan docs/TOWN_HEALTH_PLAN.md, Dec 2026): five chips at the top of Town -> Overview
// (safety, prison, jobs, town finances, mood), each a word, a colour and a number, so the town's quiet systems can be
// read at a glance. A chip that turns worse gives a small screen message (the hiring freeze and austerity already
// happen in the treasury; now they are seen). Screen only: it reads numbers the game keeps and changes nothing.
(function (LES) {
  'use strict';
  const U = LES.U, UI = LES.UI = LES.UI || {};
  const T = (k, p) => LES.I18n.t(k, p), esc = U.esc;
  const H = LES.Health = {};
  // Bands: 0 good (green), 1 middling (amber), 2 bad (red). Each chip: the word for each band.
  H.WORDS = { safety: ['calm', 'lively', 'dangerous'], prison: ['normal', 'high', 'veryHigh'], jobs: ['plenty', 'tight', 'scarce'], money: ['healthy', 'borrowing', 'strained', 'austerity'], mood: ['happy', 'mixed', 'unhappy'] };
  H.ICON = { safety: '🛡️', prison: '⛓️', jobs: '💼', money: '🏛️', mood: '🙂' };
  H.TAB = { safety: 'crime', prison: 'crime', jobs: 'stats', money: 'gov', mood: 'stats' };
  // The band of a value against two limits (lower is better).
  const band = (v, a, b) => (v < a ? 0 : v < b ? 1 : 2);
  H.band = band;

  // The five measures of a town (a chip is left out when its system is switched off).
  H.measure = function (w) {
    const out = [], here = w.living.filter(p => p.alive && !p.away), adults = here.filter(p => p.adult);
    const CR = LES.Crime;
    if (CR && w.crime && w.cfg.crime && w.cfg.crime !== 'off') {
      const k = CR.INTENSITY[w.cfg.crime] || 1, ref = (CR.REF.index || 1) * k, idx = CR.rates(w).index, x = idx / ref;
      out.push({ key: 'safety', band: band(x, 0.8, 1.5), num: T('hl.n.safety', { x: x.toFixed(1) }), x });
      const pris = here.filter(p => p.inst && p.inst.kind === 'prison').length, share = adults.length ? 100 * pris / adults.length : 0;
      out.push({ key: 'prison', band: band(share, 0.5, 2), num: T('hl.n.prison', { pct: share.toFixed(1) }), x: share });
    }
    const last = w.history[w.history.length - 1];
    if (last && last.adults) {
      const force = (last.employed || 0) + (last.unemployed || 0), share = force ? 100 * last.unemployed / force : 0;
      out.push({ key: 'jobs', band: band(share, 5, 12), num: T('hl.n.jobs', { pct: Math.round(share) }), x: share });
    }
    const g = w.gov, FS = LES.Fiscal;
    if (g && FS && w.cfg.government !== 'off' && g.revHist) {
      const debt = Math.max(0, g.debt || 0), year = Math.max(w.px ? w.px(2e4) : 2e4, FS.avgRevenue(w) * 12), ratio = debt / year;
      const b = debt <= 0 ? 0 : ratio < 0.5 ? 1 : ratio < 1 ? 2 : 3;
      out.push({ key: 'money', band: b, num: debt > 0 ? T('hl.n.debt', { amt: U.fmtMoney(debt / Math.max(1, here.length)) }) : T('hl.n.noDebt'), x: ratio });
    }
    if (adults.length) {
      const hs = adults.map(p => p.happy).sort((a, b) => a - b), q = f => hs[Math.min(hs.length - 1, Math.floor(f * hs.length))], med = q(0.5);
      out.push({ key: 'mood', band: med >= 65 ? 0 : med >= 50 ? 1 : 2, num: T('hl.n.mood', { lo: Math.round(q(0.1)), hi: Math.round(q(0.9)) }), x: med });
    }
    return out;
  };
  // A chip's colour: the finances' "austerity" (band 3) is red too.
  const colour = m => (m.band === 0 ? 'good' : m.band === 1 ? 'mid' : 'bad');
  H.word = m => T(`hl.w.${H.WORDS[m.key][m.band]}`);

  // The strip (Town -> Overview, under the Town records).
  UI.healthHtml = function (w) {
    const ms = H.measure(w);
    if (!ms.length) return '';
    return `<div class="card health"><h3>${esc(T('hl.title'))}</h3><div class="hl-strip">${ms.map(m => `<button type="button" class="hl-chip ${colour(m)}" data-tab="${H.TAB[m.key]}" title="${esc(T(`hl.tip.${m.key}`))}"><span class="hl-k">${H.ICON[m.key]} ${esc(T(`hl.k.${m.key}`))}</span><b>${esc(H.word(m))}</b><span class="hl-n">${esc(m.num)}</span></button>`).join('')}</div></div>`;
  };
  // The five words in one line (the year-in-review card).
  H.line = w => H.measure(w).map(m => `${T(`hl.k.${m.key}`)}: ${H.word(m)}`).join(' · ');

  // A chip that turns worse: a small screen message (checked with the screen updates, once a month at most).
  const last = new WeakMap();
  H._worst = new WeakMap(); // the worst level of each chip lately
  H.check = function (app) {
    const w = app && app.world;
    if (!w || !UI.toast) return;
    const prev = last.get(w), now = {};
    for (const m of H.measure(w)) now[m.key] = m.band;
    last.set(w, now);
    if (!prev) { H._worst.set(w, { band: Object.assign({}, now), day: Object.fromEntries(Object.keys(now).map(k => [k, w.day])) }); return; }
    // A message only when a chip reaches a worse level than the town has had lately (after two better years, the
    // level counts as new again): a value near a boundary would otherwise flicker in and out.
    const worst = H._worst.get(w) || { band: {}, day: {} }; H._worst.set(w, worst);
    for (const k of Object.keys(now)) {
      const b = now[k], wb = worst.band[k] === undefined ? b : worst.band[k];
      if (b >= wb) worst.day[k] = w.day;
      else if (w.day - (worst.day[k] || 0) > 730) { worst.band[k] = b; worst.day[k] = w.day; continue; }
      if (b > wb) { worst.band[k] = b; UI.toast(`⚠️ ${esc(T(`hl.worse.${k}.${H.WORDS[k][b]}`))}`, U.fmtDate ? U.fmtDate(w.day) : '', -1, b >= 2); } else if (worst.band[k] === undefined) worst.band[k] = b;
    }
  };
  // Clicks on a chip open the tab with the details.
  if (typeof document !== 'undefined') document.addEventListener('click', e => { const c = e.target.closest && e.target.closest('.hl-chip'); if (c && UI.setTab) UI.setTab(c.dataset.tab); });
})(globalThis.LES = globalThis.LES || {});
