// When something goes wrong, and before something is lost (docs/PLAYTEST_DEC24_PLAN.md, Batch 1):
// - LES.Rescue.notice(text): one line at the bottom that says what did not work. It stays until it is closed.
// - LES.Rescue.halt(app, ...): the town has stopped because of a fault. Nothing can start it again (Play, a speed, a key,
//   "+1 day") until another town is opened; the box says so and offers ways out.
// - LES.Rescue.ask(...): "are you sure?", inside the page and in the player's language.
// - LES.Rescue.replace(app, go, no): asks only when the town on screen has days in it that were not saved.
(function (LES) {
  'use strict';
  const RS = LES.Rescue = {}, $ = id => document.getElementById(id), T = (k, p) => LES.I18n.t(k, p), esc = s => LES.U.esc(s);
  RS.ASK_DAYS = 30; // a town this many days past its start, load or last save is worth a question

  // The boxes are in the page from the start (empty), so a screen reader hears what is put into them.
  const box = (id, role) => {
    let el = $(id);
    if (!el) { el = document.createElement('div'); el.id = id; document.body.appendChild(el); }
    if (!el.getAttribute('role')) { el.setAttribute('role', role); el.classList.add('hidden'); }
    return el;
  };
  RS.init = () => { box('error-banner', 'alert'); box('halt-banner', 'alert'); };

  RS.notice = function (msg) {
    if (typeof document === 'undefined' || !document.body) return;
    const b = box('error-banner', 'alert');
    b.innerHTML = `<span>${esc(msg)}</span> <button type="button" class="x" aria-label="${esc(T('rs.close'))}">✕</button>`;
    b.classList.remove('hidden');
    b.querySelector('.x').onclick = () => { b.classList.add('hidden'); b.textContent = ''; };
  };

  // ---- The town has stopped ----
  // kind: 'crash' (a day could not be finished) or 'check' (the books do not add up at the end of a quarter).
  RS.halt = function (app, kind, err) {
    if (app.halt) return;
    const w = app.world, base = app.region ? app.region.base : w.cfg;
    app.halt = {
      kind, day: w.day, date: LES.U.fmtDate(Math.max(0, w.day)),
      details: [`Life Evolution Simulator, version ${LES.BUILD}, rules ${base.rulesRev}`, `${kind === 'crash' ? 'Stopped by an error' : 'Consistency check failed'}: day ${w.day}, ${LES.U.fmtDate(Math.max(0, w.day))}`,
        `Town: seed ${base.seed}, country ${LES.Countries.of(base)}, founders ${base.founders}, towns ${base.towns || 1}, scenario ${base.scenario || 'none'}, played life ${base.play || 'off'}`,
        String((err && err.stack) || err), `Browser: ${navigator.userAgent}`, `Language: ${LES.I18n.lang()}, screen ${innerWidth}x${innerHeight}`].join('\n'),
    };
    app.paused = true;
    if (app.renderSpeed) app.renderSpeed();
    RS.showHalt(app);
  };
  RS.showHalt = function (app) {
    const h = app.halt, b = box('halt-banner', 'alert');
    if (!h) { b.classList.add('hidden'); b.textContent = ''; return; }
    if (!b.classList.contains('hidden') && b._h === h) return;
    b._h = h;
    const act = (k, id, main) => `<button type="button" data-h="${id}"${main ? ' class="primary"' : ''}>${esc(T(k))}</button>`;
    b.innerHTML = `<b>${esc(T(h.kind === 'crash' ? 'rs.crash.t' : 'rs.check.t'))}</b><p>${esc(T(h.kind === 'crash' ? 'rs.crash.b' : 'rs.check.b', { date: h.date }))}</p>
      <div class="acts">${act('rs.saveCopy', 'save', true)}${act('rs.copy', 'copy')}${h.kind === 'check' ? act('rs.goOn', 'on') : ''}${LES.Keep && LES.Keep.last ? act('rs.back', 'back') : ''}${act('rs.reload', 'reload')}${act('rs.close', 'x')}</div><p class="said" aria-live="polite"></p>`;
    b.classList.remove('hidden');
    const said = k => { b.querySelector('.said').textContent = T(k); };
    b.onclick = e => {
      const d = e.target.closest && e.target.closest('[data-h]'); if (!d) return;
      const k = d.dataset.h;
      if (k === 'x') b.classList.add('hidden'); // (the town stays stopped; pressing Play shows this again)
      else if (k === 'save') app.saveWorld().then(ok => said(ok ? 'rs.savedCopy' : 'rs.saveFailed'));
      else if (k === 'copy') RS.copy(h.details).then(how => said(how === 'file' ? 'rs.asFile' : 'rs.copied'));
      else if (k === 'on') { app.halt = null; app.checkOff = true; b.classList.add('hidden'); if (app.renderSpeed) app.renderSpeed(); }
      else if (k === 'back') LES.Keep.resume(app, 'auto');
      else if (k === 'reload') location.reload();
    };
  };
  // Text to the clipboard; where the browser does not allow it, as a small file.
  RS.copy = async function (text, clipOnly) { // (clipOnly: a short text that is on the screen anyway needs no file)
    try { await navigator.clipboard.writeText(text); return 'clip'; } catch (e) { /* not allowed (an old browser, or a page opened from a file) */ }
    const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove(); if (ok) return 'clip'; if (clipOnly) return '';
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = 'life-simulation-problem.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    return 'file';
  };

  // ---- Menu -> About this game: version, credits, what is stored here and how to delete it ----
  RS.about = function (app) {
    const card = $('modal-card'), v = LES.BUILD === 'dev' ? T('ab.dev') : LES.BUILD; card.classList.remove('wide'); card.onclick = null;
    card.innerHTML = `<h1>${esc(T('ab.title'))}</h1><p class="lead">${esc(T('app.title'))} · ${esc(T('ab.version', { v }))}</p>
      <h3>${esc(T('ab.privacy.t'))}</h3><p>${esc(T('ab.privacy'))}</p><h3>${esc(T('ab.credits.t'))}</h3><p>${esc(T('ab.credits'))}</p>
      <div class="modal-actions"><button class="ghost" id="ab-del">${esc(T('ab.del'))}</button><span class="spacer"></span><button class="primary" data-close>${esc(T('yr.close'))}</button></div>`;
    $('modal').classList.remove('hidden');
    card.querySelector('[data-close]').onclick = () => $('modal').classList.add('hidden');
    $('ab-del').onclick = async () => { if (await RS.ask({ title: T('ab.del.t'), body: T('ab.del.b'), buttons: [['', T('ui.cancel'), 'primary'], ['yes', T('ab.del')]] }) === 'yes') RS.wipe().then(() => location.reload()); };
  };
  // Everything this game keeps in the browser: its settings, cast and bookmarks (all named les-...) and the two autosaves.
  RS.wipe = async function () {
    if (LES.Keep) { LES.Keep.stop = true; for (const id of ['auto', 'before']) { try { await LES.Keep.remove(id); } catch (e) { /* nothing kept */ } } }
    for (const k of Object.keys(localStorage)) if (/^les-/.test(k)) localStorage.removeItem(k);
  };

  // ---- Are you sure? ----
  // q: { title, body, buttons: [[id, text, 'primary'?], ...] }; the promise gives the id, or '' for Esc. The first button has the focus.
  let open = null, coming = 0; // (coming: asked for, on screen in a moment)
  RS.asking = () => !!open || coming > 0;
  RS.ask = async function (q) {
    if (open) open('');
    coming++; await new Promise(r => setTimeout(r, 0)); coming--; // (a dialog that has just closed first gives the focus back)
    if (open) open(''); // (another one opened meanwhile: it gets its answer, this one takes the place)
    return new Promise(resolve => {
      const el = box('ask', 'alertdialog'), back = document.activeElement, behind = [$('app'), $('modal')].filter(Boolean), was = behind.map(x => x.inert);
      el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'ask-t'); el.setAttribute('aria-describedby', 'ask-b'); el.className = 'modal';
      el.innerHTML = `<div class="modal-card ask-card"><h1 id="ask-t">${esc(q.title)}</h1><p id="ask-b">${esc(q.body)}</p><div class="modal-actions">${q.buttons.map(([id, text, cls]) => `<button type="button" data-a="${id}" class="${cls || 'ghost'}">${esc(text)}</button>`).join('')}</div></div>`;
      behind.forEach(x => { x.inert = true; });
      const end = v => { if (!open) return; open = null; el.className = 'modal hidden'; el.textContent = ''; behind.forEach((x, i) => { x.inert = was[i]; }); if (back && back.isConnected) back.focus({ preventScroll: true }); resolve(v); };
      open = end;
      el.onclick = e => { const b = e.target.closest && e.target.closest('[data-a]'); if (b) end(b.dataset.a); };
      el.tabIndex = -1; el.focus({ preventScroll: true }); // (the window, not an answer: Space, pressed to pause the town, must not choose. Enter takes the first answer)
    });
  };
  // While a question is open the keyboard belongs to it (this file is loaded before the others that listen to keys).
  if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('keydown', e => {
    if (!open) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') { e.preventDefault(); open(''); return; }
    const f = [...document.querySelectorAll('#ask [data-a]')], i = f.indexOf(document.activeElement);
    if (i < 0 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (e.key === 'Enter' && f[0]) f[0].click(); return; }
    if (e.key === 'Tab') { e.preventDefault(); f[i < 0 ? (e.shiftKey ? f.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } else if (e.key !== 'Enter' && e.key !== ' ') e.preventDefault();
  }, true);

  // Before another town takes the place of this one. go() runs at once for a fresh or saved town.
  RS.replace = async function (app, go, no) {
    const w = app.world, days = w ? w.day - (app.keptDay || 0) : 0;
    if (!w || days < RS.ASK_DAYS) { go(); return true; }
    const was = app.paused;
    app.paused = true; if (app.renderSpeed) app.renderSpeed();
    const a = await RS.ask({ title: T('rs.replace.t', { town: LES.townName(w) }), body: T('rs.replace.b', { date: LES.U.fmtDate(Math.max(0, w.day - 1)), town: LES.townName(w) }),
      buttons: [['', T('rs.replace.keep'), 'primary'], ['save', T('rs.replace.save')], ['go', T('rs.replace.go')]] });
    if (a === 'go' && LES.Keep) await LES.Keep.save('leaving'); // (it stays as the town before: the landing page offers it once more)
    if (a === 'go' || (a === 'save' && await app.saveWorld())) { go(); return true; }
    app.paused = was; if (app.renderSpeed) app.renderSpeed();
    if (no) no();
    return false;
  };
})(globalThis.LES = globalThis.LES || {});
