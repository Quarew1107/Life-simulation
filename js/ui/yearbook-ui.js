// Year in review on screen (owner-approved plan docs/YEAR_REVIEW_PLAN.md, Dec 2026; engine side js/sim/yearbook.js):
// - on New Year a card at the top of the map tells the story of the year just ended; every 5 years it is "The story
//   so far" (trend lines and the big stories). It never pauses the game and closes by itself after about 15 seconds
//   (it stays while the pointer is over it). At MAX speed there is no card, only the archive.
// - News -> Years: every year again (the archive is saved with the town).
// - View menu -> "Year in review": the card on or off (remembered).
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, UI = LES.UI = LES.UI || {};
  const T = (k, p) => LES.I18n.t(k, p), esc = U.esc, $ = id => document.getElementById(id);
  const YU = LES.YearbookUI = {};
  const LIFE_MS = 15000;
  YU.on = () => { try { return localStorage.getItem('les-yearcard') !== '0'; } catch (e) { return true; } };

  const name = (w, pid) => { const p = w.people[pid]; return p ? `<a class="plink" data-pid="${pid}">${esc(P.name(p))}</a>` : '?'; };
  const signed = (v, f) => `${v > 0 ? '+' : v < 0 ? '−' : '±'}${f(Math.abs(v))}`;
  const cls = v => (v > 0 ? 'up' : v < 0 ? 'down' : '');
  // The headline: the news line itself (already in the reader's language), or a town record.
  function headline(w, h) {
    if (!h) return esc(T('yr.quiet'));
    if (h.rec) return esc(T('yr.record', { what: LES.RecordsUI ? LES.RecordsUI.label(w, LES.Records.LIST.find(r => r.key === h.rec)) : h.rec })) + ` ${name(w, h.pid)}`;
    if (h.rose) return T('yr.roseHead', { name: name(w, h.pid), amt: esc(U.fmtMoney(h.rose)) });
    const txt = esc(LES.I18n.render ? LES.I18n.render(h.text) : String(h.text)), p = h.pid >= 0 ? w.people[h.pid] : null;
    return p && !String(h.text).includes(p.first) ? `${name(w, h.pid)}: ${txt}` : txt; // (a person's news line does not say their name: the news list shows it beside)
  }
  // A small line chart (SVG) of one history series.
  function spark(vals, col) {
    if (vals.length < 2) return '';
    const lo = Math.min(...vals), hi = Math.max(...vals), sp = hi - lo || 1;
    const pts = vals.map((v, i) => `${(i / (vals.length - 1) * 120).toFixed(1)},${(22 - (v - lo) / sp * 20).toFixed(1)}`).join(' ');
    return `<svg class="yr-spark" viewBox="0 -1 120 25" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2"/></svg>`;
  }
  // One year's card (the pop-up and the archive use the same).
  YU.html = function (w, e, i) {
    const pct = e.medianPrev > 0 ? Math.round(100 * (e.median - e.medianPrev) / e.medianPrev) : 0, dh = Math.round(e.happy - e.happyPrev), dp = e.pop - e.popPrev;
    let h = `<div class="yr-head">${headline(w, e.head)}</div>
      <div class="yr-kpis"><div><span>${esc(T('yr.people'))}</span><b>${e.pop}</b><i class="${cls(dp)}">${signed(dp, x => x)}</i></div>
      <div><span>${esc(T('yr.median'))}</span><b>${U.fmtMoney(e.median)}</b><i class="${cls(pct)}">${signed(pct, x => `${x}%`)}</i></div>
      <div><span>${esc(T('yr.happy'))}</span><b>${Math.round(e.happy)}</b><i class="${cls(dh)}">${signed(dh, x => x)}</i></div></div>`;
    if (e.rose || e.fell) h += `<div class="yr-who">${e.rose ? `<div>▲ ${esc(T('yr.rose'))} ${name(w, e.rose.pid)} <span class="up">+${U.fmtMoney(e.rose.d)}</span></div>` : ''}${e.fell ? `<div>▼ ${esc(T('yr.fell'))} ${name(w, e.fell.pid)} <span class="down">−${U.fmtMoney(-e.fell.d)}</span></div>` : ''}</div>`;
    if (e.mine && e.mine.moments.length && w.people[e.mine.pid]) h += `<div class="yr-mine">${esc(T('yr.mine', { name: w.people[e.mine.pid].first, age: e.mine.age }))} ${esc(e.mine.moments.map(m => T(`moment.${m.kind}`, m.params)).join(' · '))}</div>`;
    h += `<div class="yr-brief">${esc(T('yr.brief', { born: e.born, died: e.died, biz: e.biz, rec: e.records }))}</div>`;
    if (e.health && LES.Health) h += `<div class="yr-brief">${esc(Object.entries(e.health).map(([k, b]) => `${T(`hl.k.${k}`)}: ${T(`hl.w.${LES.Health.WORDS[k][b]}`)}`).join(' · '))}</div>`; // (the town-health words that year)
    // Every 5 years: the story so far.
    if (e.year % 5 === 0) {
      const rows = w.history.filter(r => r.day <= e.day), step = Math.max(1, Math.floor(rows.length / 24)), pick = rows.filter((r, k) => k % step === 0 || k === rows.length - 1);
      const first = rows[0] || {}, last = rows[rows.length - 1] || {};
      const big = (w.yearbook || []).slice(0, i === undefined ? undefined : i + 1).slice(-5).filter(x => x.head);
      h += `<div class="yr-story"><b>${esc(T('yr.story', { from: Math.max(1, e.year - 4), to: e.year }))}</b>
        <div class="yr-line">${spark(pick.map(r => r.pop), '#5aa9e6')}<span>${esc(T('yr.people'))} ${first.pop || 0} → ${last.pop || 0}</span></div>
        <div class="yr-line">${spark(pick.map(r => r.median), '#2ec4b6')}<span>${esc(T('yr.median'))} ${U.fmtMoney(first.median || 0)} → ${U.fmtMoney(last.median || 0)}</span></div>
        <div class="yr-line">${spark(pick.map(r => r.top), '#f2c14e')}<span>${esc(T('yr.richest'))} ${U.fmtMoney(first.top || 0)} → ${U.fmtMoney(last.top || 0)}</span></div>
        ${big.length ? `<ul class="list-plain">${big.slice(-3).map(x => `<li><span class="muted">${esc(T('pn.race.year', { year: x.year }))}</span> ${headline(w, x.head)}</li>`).join('')}</ul>` : ''}</div>`;
    }
    return h;
  };

  // ---- The pop-up card ----
  const seen = new WeakMap();
  let timer = 0;
  function close() { const c = $('year-card'); if (c) c.remove(); clearTimeout(timer); }
  YU.show = function (app, e) {
    const w = app.world;
    close();
    const c = document.createElement('div');
    c.id = 'year-card'; c.className = 'year-card'; c.setAttribute('role', 'status');
    c.innerHTML = `<div class="yr-top"><b>📅 ${esc(T('yr.title', { year: e.year, town: LES.townName(w) }))}</b><button class="x" type="button" aria-label="${esc(T('yr.close'))}" title="${esc(T('yr.close'))}">×</button></div>${YU.html(w, e, w.yearbook.length - 1)}`;
    c.querySelector('.x').onclick = close;
    c.addEventListener('click', ev => { const l = ev.target.closest('[data-pid]'); if (l) app.select(Number(l.dataset.pid), true); });
    const arm = () => { clearTimeout(timer); timer = setTimeout(() => (app.reading && app.reading() || app.paused && LES.Player.urgent(app.world) ? arm() : close()), LIFE_MS); }; // (its time does not run out behind another window)
    c.addEventListener('mouseenter', () => clearTimeout(timer));
    c.addEventListener('mouseleave', arm);
    $('map-wrap').appendChild(c);
    arm();
  };
  // Called with every screen update: a new year in the yearbook shows its card (not at MAX, not when switched off,
  // not for years the screen never saw, as in a loaded save).
  YU.check = function (app) {
    const w = app && app.world;
    if (!w) return;
    firstDirect(app, w); if (YU.want === w && (!broke.has(w) || w.day >= broke.get(w))) YU.offerDirect(app);
    const n = (w.yearbook || []).length, s = seen.get(w);
    seen.set(w, n);
    if (s === undefined || n <= s) return;
    const e = w.yearbook[n - 1];
    if (w.day - e.day > 30) return;
    if (directHere(app, w)) YU.offerDirect(app); // (the director's yearly choice)
    if (!YU.on() || app.turbo || app.speedDps && app.speedDps() === Infinity) return;
    YU.show(app, e);
  };
  YU.reset = close; // (a new world or a loaded save)

  // The director's yearly choice (Dec 2026, "Add 11"): off unless View -> "Director's yearly choice" is on. On New Year
  // the game pauses and offers three small choices paid by the town treasury, or no change. Choosing marks the town as
  // "directed" (a sandbox, like Fate).
  // On unless switched off (Dec 24 2026; before, off unless switched on). A challenge or a life being played is left alone unless the
  // player switched the choice on themselves, and above the Story speed the years go by too fast to be stopped each time.
  // The first one comes in the first summer and is free, so a new player has a say in the first minutes.
  YU.directOn = () => LES.Store.get('les-direct') !== '0';
  const directHere = (app, w) => YU.directOn() && !(w.player && w.player.waiting) && LES.God && LES.God.directOptions && LES.God.directOptions(w).length > 0 && (LES.Store.get('les-direct') === '1' || (!w.cfg.challenge && !(w.player && w.player.id >= 0) && app.speedIdx <= 4));
  const summer = new WeakSet();
  const firstDirect = (app, w) => { if (w.day < 150 || w.day > 200 || summer.has(w)) return; summer.add(w); if (LES.God.directFree(w) && directHere(app, w)) YU.offerDirect(app); };
  // A town that can pay for none of the choices is not asked: the offer waits until its treasury can (looked at once a week), for
  // up to 300 days; then the next New Year asks (evening report, Dec 24 2026).
  const broke = new WeakMap(), since = new WeakMap();
  YU.offerDirect = function (app) {
    const w = app.world, opts = LES.God.directOptions(w), card = $('modal-card');
    if (!$('modal').classList.contains('hidden') || LES.Rescue.asking() || LES.Report.isOpen()) { YU.want = w; return; } // (another window is open: asked when it closes)
    YU.want = null; if (!opts.length || w.player && w.player.waiting) return;
    if (!opts.some(o => o.ok)) { if (!since.has(w)) since.set(w, w.day); if (w.day - since.get(w) < 300) { YU.want = w; broke.set(w, w.day + 7); } else since.delete(w); return; }
    since.delete(w); broke.delete(w);
    const ran = !app.paused; app.paused = true; // (the clock goes on by itself after the answer)
    const done = () => { $('modal').classList.add('hidden'); if (ran) app.paused = false; };
    card.classList.remove('wide'); card.onclick = null;
    card.innerHTML = `<h1 tabindex="-1" data-first>🎬 ${esc(T('dir.title', { year: U.dayToDate(Math.max(0, w.day)).year }))}</h1><p class="lead">${esc(T('dir.lead'))}</p>
      <div class="ch-grid">${opts.map(o => `<div class="card ch-card"><b>${esc(T(`dir.${o.key}`))}</b><p>${esc(T(`dir.${o.key}.tip`))}</p><p class="note">${esc(o.free ? T('dir.free') : T('dir.cost', { amt: U.fmtMoney(o.cost) }))}</p><button class="primary" data-dir="${o.key}" ${o.ok ? '' : 'disabled'}>${esc(o.ok ? T('dir.choose') : T('dir.noMoney'))}</button></div>`).join('')}</div>
      <p class="note">${LES.God.directed(w) ? esc(T('dir.already')) : esc(T('dir.mark'))}</p>
      <div class="modal-actions"><span class="spacer"></span><button class="ghost" data-close>${esc(T('dir.none'))}</button></div>`;
    $('modal').classList.remove('hidden');
    for (const b of card.querySelectorAll('[data-dir]')) b.onclick = () => { const out = LES.God.requestDirect(w, b.dataset.dir); done(); if (out.error && UI.toast) UI.toast(esc(out.error)); else if (UI.toast) UI.toast(`🎬 ${esc(T('dir.done', { what: T(`dir.${b.dataset.dir}`) }))}`); };
    card.querySelector('[data-close]').onclick = done;
  };

  // ---- News -> Years: the archive ----
  YU.open = function (app, idx) {
    const w = app.world, yb = w.yearbook || [], card = $('modal-card');
    if (idx === undefined || idx < 0 || idx >= yb.length) idx = yb.length - 1;
    card.classList.add('wide'); card.onclick = null;
    const e = yb[idx];
    card.innerHTML = `<h1>📅 ${esc(T('yr.archive'))}</h1>${e ? `<h3>${esc(T('yr.title', { year: e.year, town: LES.townName(w) }))}</h3><div class="year-card in-modal">${YU.html(w, e, idx)}</div>` : `<p class="note">${esc(T('yr.none'))}</p>`}
      <div class="modal-actions"><button class="ghost" id="yr-prev" ${idx <= 0 ? 'disabled' : ''}>‹ ${esc(T('nw.prev'))}</button><span class="spacer note">${yb.length ? esc(T('yr.nOf', { n: idx + 1, total: yb.length })) : ''}</span><button class="ghost" id="yr-next" ${idx >= yb.length - 1 ? 'disabled' : ''}>${esc(T('nw.next'))} ›</button><button class="primary" data-close>${esc(T('yr.close'))}</button></div>`;
    $('modal').classList.remove('hidden');
    $('yr-prev').onclick = () => YU.open(app, idx - 1);
    $('yr-next').onclick = () => YU.open(app, idx + 1);
    card.querySelector('[data-close]').onclick = () => $('modal').classList.add('hidden');
    for (const el of card.querySelectorAll('[data-pid]')) el.onclick = () => { $('modal').classList.add('hidden'); app.select(Number(el.dataset.pid), true); };
  };
  // Buttons: News -> Years, View -> Year in review.
  YU.wire = function (app) {
    const d = $('btn-direct');
    if (d) { d.classList.toggle('on', YU.directOn()); d.addEventListener('click', () => { const on = !YU.directOn(); LES.Store.set('les-direct', on ? '1' : '0'); d.classList.toggle('on', on); }); }
    const y = $('btn-years'), v = $('btn-yearcard');
    if (y) y.addEventListener('click', () => YU.open(app));
    if (v) {
      v.classList.toggle('on', YU.on());
      v.addEventListener('click', () => { const on = !YU.on(); LES.Store.set('les-yearcard', on ? '1' : '0'); v.classList.toggle('on', on); if (!on) close(); });
    }
  };
})(globalThis.LES = globalThis.LES || {});
