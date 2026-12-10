// The app's frame (Dec 2026 redesign, docs/UI_REDESIGN_PLAN.md): the Menu and View pop-ups, the language picker,
// the "All news" link beside the newest pop-up, the map hint, and a short first-run tour.
// Interface only: nothing here touches the simulation.
(function (LES) {
  'use strict';
  const $ = id => document.getElementById(id);
  const T = (k, p) => LES.I18n.t(k, p);
  const UI = LES.UI = LES.UI || {};

  // ---- Pop-ups: one open at a time; a click elsewhere or Esc closes them ----
  const POPS = [['btn-menu', 'menu-pop'], ['btn-view', 'view-pop']];
  function setPop(btnId, open) {
    const b = $(btnId), pop = $(POPS.find(x => x[0] === btnId)[1]);
    if (!b || !pop) return;
    pop.classList.toggle('hidden', !open);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.classList.toggle('on', open);
  }
  function closeAll(except) {
    for (const [b] of POPS) if (b !== except) setPop(b, false);
    const sp = $('speed');
    if (sp && sp.dataset.open === '1' && except !== 'speed') { sp.dataset.open = ''; if (LES_APP.renderSpeed) LES_APP.renderSpeed(); }
  }
  UI.closePops = () => closeAll();

  function fillLangs() {
    const sel = $('menu-lang');
    if (!sel) return;
    sel.innerHTML = LES.I18n.LANGS.map(([k, l]) => `<option value="${k}"${k === LES.I18n.lang() ? ' selected' : ''}>${LES.U.esc(l)}</option>`).join('');
  }

  // ---- First-run tour: four bubbles, each pointing at one part of the screen ----
  const STEPS = [['map-wrap', 'tour.1'], ['speed', 'tour.2'], ['tabs', 'tour.3'], ['menu-wrap', 'tour.4']];
  let tourAt = -1;
  function tourBox() {
    let b = $('tour');
    if (!b) {
      b = document.createElement('div');
      b.id = 'tour'; b.className = 'tour hidden'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-live', 'polite');
      document.body.appendChild(b);
      b.addEventListener('click', e => {
        const a = e.target.closest('[data-tour]'); if (!a) return;
        if (a.dataset.tour === 'next') UI.tourStep(tourAt + 1); else UI.tourEnd();
      });
    }
    return b;
  }
  UI.tourStep = function (i) {
    document.querySelectorAll('.tour-target').forEach(el => el.classList.remove('tour-target'));
    if (i >= STEPS.length) { UI.tourEnd(); return; }
    tourAt = i;
    const [id, key] = STEPS[i], el = $(id), box = tourBox();
    if (!el) { UI.tourStep(i + 1); return; }
    el.classList.add('tour-target');
    const last = i === STEPS.length - 1;
    box.innerHTML = `<div class="tour-n">${i + 1} / ${STEPS.length}</div><b>${LES.U.esc(T(`${key}.t`))}</b><p>${LES.U.esc(T(key))}</p>
      <div class="tour-acts">${last ? '' : `<button type="button" class="ghost" data-tour="skip">${LES.U.esc(T('tour.skip'))}</button>`}<button type="button" class="primary" data-tour="next">${LES.U.esc(T(last ? 'tour.done' : 'tour.next'))}</button></div>`;
    box.classList.remove('hidden');
    // Beside the part it explains, inside the window.
    const r = el.getBoundingClientRect(), bw = Math.min(320, window.innerWidth - 24), bh = box.offsetHeight || 160;
    let x, y;
    if (id === 'map-wrap') { x = r.left + 24; y = r.top + 70; }
    else if (r.bottom + bh + 12 < window.innerHeight && id !== 'tabs' && id !== 'menu-wrap') { x = r.left; y = r.bottom + 10; }
    else { x = r.left - bw - 12; y = r.top; }
    box.style.width = `${bw}px`;
    box.style.left = `${Math.max(12, Math.min(window.innerWidth - bw - 12, x))}px`;
    box.style.top = `${Math.max(12, Math.min(window.innerHeight - bh - 12, y))}px`;
    const go = box.querySelector('[data-tour="next"]'); if (go) go.focus({ preventScroll: true });
  };
  UI.tourEnd = function () {
    tourAt = -1;
    document.querySelectorAll('.tour-target').forEach(el => el.classList.remove('tour-target'));
    const b = $('tour'); if (b) b.classList.add('hidden');
    try { localStorage.setItem('les-tour', '1'); } catch (e) { /* private window */ }
  };
  UI.tourStart = () => { closeAll(); UI.tourStep(0); };
  const tourDone = () => { try { return localStorage.getItem('les-tour') === '1'; } catch (e) { return true; } };

  function init() {
    if (!$('btn-menu')) return;
    for (const [b] of POPS) $(b).addEventListener('click', e => { e.stopPropagation(); const open = $(b).getAttribute('aria-expanded') !== 'true'; closeAll(b); setPop(b, open); });
    document.addEventListener('pointerdown', e => {
      if (e.target.closest('.menu-wrap, .view-wrap')) return;
      if (e.target.closest('#speed')) { closeAll('speed'); return; }
      closeAll();
    });
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && document.querySelector('.pop:not(.hidden)')) { closeAll(); } }, true);
    // A menu item that opens something closes the menu first.
    for (const id of ['btn-new', 'btn-save', 'btn-cast', 'btn-tour']) $(id).addEventListener('click', () => setPop('btn-menu', false));
    $('btn-tour').addEventListener('click', () => UI.tourStart());
    $('btn-load').addEventListener('click', () => { setPop('btn-menu', false); $('menu-load-file').click(); });
    $('menu-load-file').addEventListener('change', e => { const f = e.target.files[0]; if (f) LES_APP.loadWorld(f); e.target.value = ''; });
    fillLangs();
    $('menu-lang').addEventListener('change', e => LES.I18n.set(e.target.value));
    window.addEventListener('les-lang', () => { fillLangs(); if (tourAt >= 0) UI.tourStep(tourAt); });
    // "All news" beside the newest pop-up.
    const more = document.createElement('button');
    more.id = 'news-more'; more.type = 'button'; more.className = 'news-more';
    more.addEventListener('click', () => UI.setTab('feed'));
    $('map-wrap').appendChild(more);
    const toasts = $('toasts');
    const sync = () => { more.classList.toggle('hidden', !toasts.querySelector('.toast:not(.out)')); if (more.offsetWidth) $('map-wrap').style.setProperty('--more-w', `${more.offsetWidth + 8}px`); };
    const label = () => { more.textContent = `${T('news.all')} ›`; sync(); };
    label(); window.addEventListener('les-lang', label);
    new MutationObserver(sync).observe(toasts, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    // The map hint goes once the player has used the map.
    $('map').addEventListener('pointerdown', () => { const h = $('map-hint'); if (h) h.classList.add('gone'); }, { once: true });
    if (UI.sectionHead) UI.sectionHead();
    // The tour starts by itself once, the first time a town is running (setup closed).
    const wait = setInterval(() => {
      if (tourDone()) { clearInterval(wait); return; }
      if (window.LES_APP && LES_APP.world && LES.Setup && !LES.Setup.isOpen()) { clearInterval(wait); setTimeout(() => { if (!tourDone()) UI.tourStart(); }, 800); }
    }, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else setTimeout(init, 0);
})(globalThis.LES = globalThis.LES || {});
