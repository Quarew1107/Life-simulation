// Challenge cards (Dec 2026, evening retest "Add 7", plan docs/REST_PLAN.md B3): ready-made towns with a goal and a
// win check, started from Menu -> Challenges, and shareable as a short code (the challenge and its seed). The challenge
// is kept in the town's settings (cfg.challenge), so a save carries it; the race box shows its progress and a message
// says when it is won or lost. The checks only read the town: a challenge town runs exactly as the same settings would.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, UI = LES.UI = LES.UI || {};
  const T = (k, p) => LES.I18n.t(k, p), esc = U.esc, $ = id => document.getElementById(id);
  const CH = LES.Challenges = {};
  const year = w => U.dayToDate(Math.max(0, w.day)).year;
  const firstBy = (w, idx, yr) => { const t = (w.milestoneList || [])[idx], f = t !== undefined && (w.firsts || {})[t]; return f ? (U.dayToDate(f.day).year <= yr ? 'won' : 'lost') : year(w) > yr ? 'lost' : null; };
  const lead = (w, idx) => { const t = (w.milestoneList || [])[idx]; if (!t) return 0; const g = Math.max(0, ...w.living.filter(p => p.alive && !p.away).map(p => P.goalWorth(w, p))); return Math.min(99, Math.floor(100 * g / t)); };
  const last = w => w.history[w.history.length - 1] || {};
  CH.LIST = [
    { id: 'million15', icon: '💰', cfg: {}, check: w => firstBy(w, 1, 15), progress: w => T('ch.p.lead', { pct: lead(w, 1), year: year(w), of: 15 }) },
    { id: 'tenmillion30', icon: '🏦', cfg: {}, check: w => firstBy(w, 2, 30), progress: w => T('ch.p.lead', { pct: lead(w, 2), year: year(w), of: 30 }) },
    { id: 'small', icon: '🏡', cfg: { founders: 40 }, check: w => firstBy(w, 1, 25), progress: w => T('ch.p.lead', { pct: lead(w, 1), year: year(w), of: 25 }) },
    { id: 'nogov', icon: '🏛️', cfg: { government: 'off' }, check: w => (year(w) > 50 ? (last(w).happy >= 60 ? 'won' : 'lost') : (last(w).pop || 0) < 20 && w.day > 365 ? 'lost' : null), progress: w => T('ch.p.happy', { n: Math.round(last(w).happy || 0), year: year(w), of: 50 }) },
    { id: 'equal', icon: '⚖️', cfg: { scenario: 'equal' }, check: w => (year(w) > 20 ? ((last(w).gini || 0) < 0.55 ? 'won' : 'lost') : null), progress: w => T('ch.p.gini', { g: (last(w).gini || 0).toFixed(2), year: year(w), of: 20 }) },
    { id: 'lawless', icon: '🚨', cfg: { crime: 'lawless' }, check: w => { if (year(w) <= 20) return null; const a = w.living.filter(p => p.alive && !p.away && p.adult), pr = a.filter(p => p.inst && p.inst.kind === 'prison').length; return a.length && pr / a.length < 0.05 ? 'won' : 'lost'; }, progress: w => { const a = w.living.filter(p => p.alive && !p.away && p.adult), pr = a.filter(p => p.inst && p.inst.kind === 'prison').length; return T('ch.p.prison', { pct: a.length ? (100 * pr / a.length).toFixed(1) : 0, year: year(w), of: 20 }); } },
  ];
  CH.BY_ID = Object.fromEntries(CH.LIST.map(c => [c.id, c]));
  CH.of = w => (w && w.cfg && CH.BY_ID[w.cfg.challenge]) || null;
  // The town settings of a challenge (with a scenario's own settings when it has one).
  CH.config = function (id, seed) {
    const c = CH.BY_ID[id], sc = c.cfg.scenario && LES.Scenarios ? LES.Scenarios.BY_ID[c.cfg.scenario] : null;
    return Object.assign({}, LES.DEFAULTS, sc && sc.cfg ? sc.cfg : {}, c.cfg, { seed: seed || `challenge-${id}`, challenge: id });
  };
  // The shareable code: LES-<challenge>-<seed> (letters, digits and hyphens only).
  CH.code = w => (CH.of(w) ? `LES-${w.cfg.challenge}-${String(w.cfg.seed).replace(/[^A-Za-z0-9-]/g, '')}` : '');
  CH.parse = code => { const m = /^LES-([a-z0-9]+)-([A-Za-z0-9-]{1,40})$/.exec(String(code || '').trim()); return m && CH.BY_ID[m[1]] ? { id: m[1], seed: m[2] } : null; };
  CH.state = w => { const c = CH.of(w); return c ? c.check(w) : null; };

  // Menu -> Challenges.
  CH.open = function (app) {
    const card = $('modal-card'), w = app.world, cur = CH.of(w);
    card.classList.add('wide'); card.onclick = null;
    card.innerHTML = `<h1>🎯 ${esc(T('ch.title'))}</h1><p class="lead">${esc(T('ch.lead'))}</p>
      <div class="ch-grid">${CH.LIST.map(c => `<div class="card ch-card"><b>${c.icon} ${esc(T(`ch.${c.id}.t`))}</b><p>${esc(T(`ch.${c.id}.g`))}</p><button class="primary" data-ch="${c.id}">${esc(T('ch.start'))}</button></div>`).join('')}</div>
      <div class="card"><label>${esc(T('ch.codeIn'))} <input id="ch-code" type="text" maxlength="60" placeholder="LES-million15-..." autocomplete="off"></label> <button class="ghost" id="ch-go">${esc(T('ch.play'))}</button> <span class="note" id="ch-err"></span>
      ${cur ? `<p class="note">${esc(T('ch.yours'))} <code>${esc(CH.code(w))}</code></p>` : ''}</div>
      <div class="modal-actions"><span class="spacer"></span><button class="ghost" data-close>${esc(T('yr.close'))}</button></div>`;
    $('modal').classList.remove('hidden');
    const start = (id, seed) => { $('modal').classList.add('hidden'); app.startWorld(CH.config(id, seed), () => { CH._seen = new WeakMap(); if (UI.toast) UI.toast(`🎯 ${esc(T('ch.started', { what: T(`ch.${id}.t`) }))}`, '', -1, true); }); };
    for (const b of card.querySelectorAll('[data-ch]')) b.onclick = () => start(b.dataset.ch);
    $('ch-go').onclick = () => { const c = CH.parse($('ch-code').value); if (c) start(c.id, c.seed); else $('ch-err').textContent = T('ch.badCode'); };
    card.querySelector('[data-close]').onclick = () => $('modal').classList.add('hidden');
  };
  // The race box line and the won/lost message (called with the screen updates).
  CH._seen = new WeakMap();
  CH.line = w => { const c = CH.of(w); if (!c) return ''; const s = c.check(w); return `${c.icon} ${T(`ch.${c.id}.t`)}: ${s ? T(`ch.${s}`) : c.progress(w)}`; };
  CH.check = function (app) {
    const w = app && app.world, c = CH.of(w);
    if (!c) return;
    const s = c.check(w);
    if (!s || CH._seen.get(w) === s) return;
    CH._seen.set(w, s);
    if (UI.toast) UI.toast(`${s === 'won' ? '🏆' : '⌛'} ${esc(T(`ch.msg.${s}`, { what: T(`ch.${c.id}.t`) }))}`, '', -1, true);
    if (s === 'won' && LES.Audio && LES.Audio.play) LES.Audio.play('fanfare');
  };
})(globalThis.LES = globalThis.LES || {});
