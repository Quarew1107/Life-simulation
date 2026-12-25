// Challenge cards (Dec 2026, evening retest "Add 7", plan docs/REST_PLAN.md B3): ready-made towns with a goal and a
// win check, started from Menu -> Challenges, and shareable as a short code (the challenge and its seed). The challenge
// is kept in the town's settings (cfg.challenge), so a save carries it; the race box shows its progress and a message
// says when it is won or lost, and whether the run was a clean one. The checks only read the town: a challenge town runs exactly as the same settings would.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, UI = LES.UI = LES.UI || {};
  const T = (k, p) => LES.I18n.t(k, p), esc = U.esc, $ = id => document.getElementById(id);
  const CH = LES.Challenges = {};
  const year = w => U.dayToDate(Math.max(0, w.day)).year;
  const last = w => w.history[w.history.length - 1] || {};
  // Results are read from the town's monthly history, never from the day the player happens to look, so a result stays what it
  // was (playtest report, Dec 24 2026, bug 5): the same save always gives the same answer.
  const at = (w, yr) => w.history.find(r => r.day >= yr * 365) || null; // the first month-end after that many years
  // A fortune counts when somebody holds it for twelve month-ends in a row: a paper profit that is gone next month does not.
  const HOLD = 12, memo = new WeakMap();
  const held = function (w, idx) { // { day: when it was held long enough (or null), months: the longest run going on now }
    const t = (w.milestoneList || [])[idx], n = w.history.length, m = memo.get(w);
    if (m && m.n === n && m.idx === idx && m.t === t) return m;
    const price = new Map(w.history.map(r => [r.day, r.price])), out = { n, idx, t, day: null, months: 0 };
    if (t) for (const p of w.people) {
      if (!(p.peakNw >= t / 4)) continue;
      let run = 0;
      for (const [d, v] of p.nwHist) { run = (w.cfg.goalMode === 'real' ? v / (price.get(d) || w.price) : v) >= t ? run + 1 : 0; if (run >= HOLD) { if (out.day === null || d < out.day) { out.day = d; out.pid = p.id; } break; } }
      if (p.alive && !p.away) out.months = Math.max(out.months, Math.min(run, HOLD));
    }
    memo.set(w, out); return out;
  };
  const fortune = (idx, yr) => w => { const h = held(w, idx); return h.day !== null && h.day <= yr * 365 ? { s: 'won', day: h.day, pid: h.pid } : w.day > yr * 365 ? { s: 'lost', day: yr * 365 } : null; };
  const lead = (w, idx) => { const t = (w.milestoneList || [])[idx]; if (!t) return 0; const g = Math.max(0, ...w.living.filter(p => p.alive && !p.away).map(p => P.goalWorth(w, p))); return Math.min(100, Math.floor(100 * g / t)); };
  const money = (idx, yr) => w => { const m = held(w, idx).months, y = Math.min(year(w), yr); return m ? T('ch.p.held', { n: m, of: HOLD, year: y, last: yr }) : T('ch.p.lead', { pct: lead(w, idx), year: y, of: yr }); };
  const after = (yr, good) => w => { const r = at(w, yr); return r ? { s: good(r) ? 'won' : 'lost', day: r.day } : null; };
  const jailed = r => (r.cr && r.adults ? r.cr.prisoners / r.adults : 0);
  // Targets set from measured towns of the size new games have (docs/PLAYTEST_DEC24_PLAN.md): each can be won and can be lost.
  CH.LIST = [
    { id: 'million5', icon: '⏱️', cfg: {}, check: fortune(1, 5), progress: money(1, 5) },
    { id: 'million15', old: true, icon: '💰', cfg: {}, check: fortune(1, 15), progress: money(1, 15) },
    { id: 'tenmillion30', icon: '🏦', cfg: {}, check: fortune(2, 30), progress: money(2, 30) },
    { id: 'small', icon: '🏡', cfg: { founders: 40 }, check: fortune(1, 20), progress: money(1, 20) },
    { id: 'nogov', icon: '🏛️', cfg: { government: 'off' }, check: w => { const gone = w.history.find(r => r.day > 365 && r.day < 50 * 365 && r.pop < 20); return gone ? { s: 'lost', day: gone.day } : after(50, r => r.happy >= 70 && r.pop >= 20)(w); }, progress: w => T('ch.p.happy', { n: Math.round(last(w).happy || 0), year: year(w), of: 50 }) },
    { id: 'equal', icon: '⚖️', cfg: { scenario: 'equal' }, check: after(20, r => r.gini < 0.47), progress: w => T('ch.p.gini', { g: (last(w).gini || 0).toFixed(2), year: year(w), of: 20 }) },
    { id: 'lawless', icon: '🚨', cfg: { crime: 'lawless' }, check: after(20, r => jailed(r) < 0.2), progress: w => T('ch.p.prison', { pct: (100 * jailed(last(w))).toFixed(1), year: year(w), of: 20 }) },
  ];
  // old: too easy in a town of 500 (often won in its first year), so no longer offered; saves and codes with it go on.
  CH.BY_ID = Object.fromEntries(CH.LIST.map(c => [c.id, c]));
  CH.of = w => (w && w.cfg && CH.BY_ID[w.cfg.challenge]) || null;
  // The town settings of a challenge (with a scenario's own settings when it has one), in any of the countries.
  CH.config = function (id, seed, country, rev) {
    const c = CH.BY_ID[id], sc = c.cfg.scenario && LES.Scenarios ? LES.Scenarios.BY_ID[c.cfg.scenario] : null, land = country && LES.Countries.get(country);
    return Object.assign({}, LES.DEFAULTS, land ? Object.assign({ country }, land.defaults || {}) : {}, sc && sc.cfg ? sc.cfg : {}, c.cfg, { seed: seed || `challenge-${id}`, challenge: id }, rev ? { rulesRev: rev } : {});
  };
  // Is a town still the challenge it says it is? Its name, seed, country and rules version may differ; nothing else.
  const FREE = new Set(['seed', 'townName', 'country', 'preset']), given = (cfg, k) => String(cfg[k] === undefined ? LES.DEFAULTS[k] : cfg[k]);
  CH.fits = function (cfg) {
    if (!CH.BY_ID[cfg.challenge]) return false;
    const c = CH.config(cfg.challenge, cfg.seed, LES.Countries.of(cfg));
    return LES.SETTINGS_META.every(m => FREE.has(m.key) || given(cfg, m.key) === given(c, m.key)) && !(cfg.cast || []).length && (!cfg.play || cfg.play === 'off');
  };
  // The shareable code: LES2-<challenge>-<country>-<rules version>-<seed>. The seed keeps every letter (written as in a web address).
  // Codes of before (LES-<challenge>-<seed>) still open: a town in Malaysia, under today's rules.
  CH.code = w => (CH.of(w) ? `LES2-${w.cfg.challenge}-${LES.Countries.of(w.cfg)}-${w.cfg.rulesRev || 1}-${encodeURIComponent(w.cfg.seed)}` : '');
  CH.parse = function (code) {
    const s = String(code || '').trim(), m = /^LES2-([a-z0-9]+)-([a-z]{2})-(\d{1,3})-(\S{1,4000})$/.exec(s), old = !m && /^LES-([a-z0-9]+)-([A-Za-z0-9-]{1,40})$/.exec(s);
    if (old) return CH.BY_ID[old[1]] ? { id: old[1], seed: old[2] } : null;
    if (!m || !CH.BY_ID[m[1]] || !LES.Countries.get(m[2]) || Number(m[3]) < 1) return null;
    let seed; try { seed = decodeURIComponent(m[4]); } catch (e) { return null; }
    return { id: m[1], seed, country: m[2], rev: Number(m[3]), newer: Number(m[3]) > LES.DEFAULTS.rulesRev };
  };
  CH.result = w => { const c = CH.of(w); return c ? c.check(w) : null; }; // { s: 'won' | 'lost', day, pid? } or null while it goes on
  CH.state = w => { const r = CH.result(w); return r ? r.s : null; };
  // What makes this town's result not a normal one: 'changed' (other settings, a cast or a life played), 'sandbox' (God Mode)
  // or 'directed' (the yearly choice), when it happened before the result. '' = a clean run.
  CH.mark = function (w) {
    if (!CH.of(w)) return '';
    const st = w.intervention, r = w.history ? CH.result(w) : null, came = (w.cfg.castArrivals || []).filter(a => a && (!r || a.day <= r.day));
    if (LES.God.richStart(Object.assign({}, w.cfg, { castArrivals: came }))) return 'sandbox'; // (the same word as on the postcard and in the race box)
    if (!CH.fits(w.cfg) || came.length) return 'changed'; // (other settings, or somebody you made moved in)
    if (!st || !st.modified) return '';
    const ev = st.events.filter(e => e.status === 'applied'), all = st.firstKept || ev.length >= (st.applied || 0), was = all ? ev.filter(e => !r || e.day <= r.day) : [{ kind: '' }];
    return !was.length ? '' : was.every(e => e.kind === 'DIRECT') ? 'directed' : 'sandbox';
  };

  // Menu -> Challenges.
  CH.open = function (app) {
    const card = $('modal-card'), w = app.world, cur = CH.of(w);
    card.classList.add('wide'); card.onclick = null;
    card.innerHTML = `<h1>🎯 ${esc(T('ch.title'))}</h1><p class="lead">${esc(T('ch.lead'))}</p>
      <p><label>${esc(T('ch.where'))} <select id="ch-country">${LES.Countries.order.map(k => `<option value="${k}"${k === LES.Countries.of(w ? w.cfg : LES.DEFAULTS) ? ' selected' : ''}>${esc(LES.I18n.g(LES.Countries.get(k).name))}</option>`).join('')}</select></label></p>
      <div class="ch-grid">${CH.LIST.filter(c => !c.old).map(c => `<div class="card ch-card"><b>${c.icon} ${esc(T(`ch.${c.id}.t`))}</b><p>${esc(T(`ch.${c.id}.g`))}</p><button class="primary" data-ch="${c.id}">${esc(T('ch.start'))}</button></div>`).join('')}</div>
      <div class="card"><label>${esc(T('ch.codeIn'))} <input id="ch-code" type="text" maxlength="4000" placeholder="LES2-million5-..." autocomplete="off"></label> <button class="ghost" id="ch-go">${esc(T('ch.play'))}</button> <span class="note" id="ch-err"></span>
      ${cur ? `<p class="note">${esc(T('ch.yours'))} <code id="ch-mine">${esc(CH.code(w))}</code> <button class="ghost" id="ch-copy">${esc(T('ch.copy'))}</button>${CH.mark(w) ? `<br>${esc(T(`ch.mark.${CH.mark(w)}`))}` : ''}</p>` : ''}</div>
      <div class="modal-actions"><span class="spacer"></span><button class="ghost" data-close>${esc(T('yr.close'))}</button></div>`;
    $('modal').classList.remove('hidden');
    const start = (id, seed, country, rev) => { $('modal').classList.add('hidden'); app.startWorld(CH.config(id, seed, country, rev), () => { if (UI.toast) UI.toast(`🎯 ${esc(T('ch.started', { what: T(`ch.${id}.t`) }))}`, '', -1, true); }); };
    for (const b of card.querySelectorAll('[data-ch]')) b.onclick = () => start(b.dataset.ch, '', $('ch-country').value);
    $('ch-go').onclick = () => { const c = CH.parse($('ch-code').value); if (c && !c.newer) start(c.id, c.seed, c.country, c.rev); else $('ch-err').textContent = T(c ? 'ch.newer' : 'ch.badCode'); };
    if ($('ch-copy')) $('ch-copy').onclick = () => copy(CH.code(w), $('ch-copy'));
    card.querySelector('[data-close]').onclick = () => $('modal').classList.add('hidden');
  };
  const copy = (text, b) => LES.Rescue.copy(text, true).then(ok => { const was = b.textContent; b.textContent = T(ok ? 'ch.copied' : 'ch.copyNo'); setTimeout(() => { b.textContent = was; }, 2500); });
  // The race box line, and the card with the result (called with the screen updates). A result reached long ago, as in a loaded
  // save, is not announced again; one that comes while another window is open waits for it.
  const told = new WeakMap(); // town -> the result already shown
  const words = (w, r) => T(`ch.${r.s}`) + (CH.mark(w) ? ` (${T(`ch.tag.${CH.mark(w)}`)})` : '');
  CH.words = w => { const c = CH.of(w), r = CH.result(w); return c && r ? `${T(`ch.${c.id}.t`)}: ${words(w, r)}` : ''; }; // for the postcard
  CH.line = w => { const c = CH.of(w); if (!c) return ''; const r = CH.result(w), m = CH.mark(w); return `${c.icon} ${T(`ch.${c.id}.t`)}: ${r ? words(w, r) : c.progress(w) + (m ? ` · ${T(`ch.tag.${m}`)}` : '')}`; };
  const open = new WeakSet();
  CH.check = function (app) {
    const w = app && app.world, c = CH.of(w);
    if (!c) return;
    const r = CH.result(w);
    if (!r) open.add(w); // (still going on while somebody watched: its end is always told)
    if (!r || told.get(w) === r.s) return;
    if (w.day - r.day > 60 && !open.has(w)) { told.set(w, r.s); return; }
    if (!$('modal').classList.contains('hidden') || LES.Rescue.asking()) return;
    told.set(w, r.s); app.paused = true; if (UI.update) UI.update(true);
    const what = T(`ch.${c.id}.t`), who = r.pid !== undefined ? P.name(w.people[r.pid]) : '', m = CH.mark(w);
    if (r.s === 'won' && LES.Audio && LES.Audio.play) LES.Audio.play('fanfare');
    LES.Rescue.ask({ title: `${r.s === 'won' ? '🏆' : '⌛'} ${T(`ch.msg.${r.s}`, { what })}`,
      body: [T(`ch.${c.id}.g`), who && T('ch.by', { name: who, date: U.fmtDate(r.day) }), m && T(`ch.mark.${m}`), T('ch.yours') + ' ' + CH.code(w)].filter(Boolean).join(' '),
      buttons: [['', T('ch.goOn'), 'primary'], ['copy', T('ch.copy')]] }).then(a => { if (a === 'copy') LES.Rescue.copy(CH.code(w), true).then(ok => { if (UI.toast) UI.toast(esc(T(ok ? 'ch.copied' : 'ch.copyNo'))); }); });
  };
})(globalThis.LES = globalThis.LES || {});
