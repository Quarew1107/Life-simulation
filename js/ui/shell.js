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
      b.id = 'tour'; b.className = 'tour hidden'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-live', 'polite'); b.tabIndex = -1;
      document.body.appendChild(b);
      b.addEventListener('click', e => {
        const a = e.target.closest('[data-tour]'); if (!a) return;
        if (a.dataset.tour === 'next') UI.tourStep(tourAt + 1); else UI.tourEnd();
      });
    }
    return b;
  }
  const life = k => { const m = k.endsWith('.t') ? `${k.slice(0, -2)}.life.t` : `${k}.life`; return window.LES_APP && LES_APP.world && playing() && LES.I18n.has(m) ? m : k; }; // (a life being played has its own words)
  UI.tourStep = function (i) {
    document.querySelectorAll('.tour-target').forEach(el => el.classList.remove('tour-target'));
    if (i >= STEPS.length) { UI.tourEnd(); return; }
    tourAt = i;
    const [id, key] = STEPS[i], el = $(id), box = tourBox();
    if (!el) { UI.tourStep(i + 1); return; }
    if (id === 'tabs' && UI.fan) UI.fan(true); // (Heritage house: the section buttons may be folded away)
    const using = box.contains(document.activeElement) && document.activeElement !== box; // the keyboard was on Next
    (id === 'tabs' && $('me') ? $('me') : el).classList.add('tour-target');
    const last = i === STEPS.length - 1;
    box.innerHTML = `<div class="tour-n">${i + 1} / ${STEPS.length}</div><b>${LES.U.esc(T(life(`${key}.t`)))}</b><p>${LES.U.esc(T(life(key)))}</p>
      <div class="tour-acts">${last ? '' : `<button type="button" class="ghost" data-tour="skip">${LES.U.esc(T('tour.skip'))}</button>`}<button type="button" class="primary" data-tour="next">${LES.U.esc(T(last ? 'tour.done' : 'tour.next'))}</button></div>`;
    box.classList.remove('hidden');
    placeTour();
    // The keyboard goes to the card, not to its button: Space still pauses the town, Tab reaches Skip and Next (playtest report, Dec 23 2026).
    const go = box.querySelector('[data-tour="next"]'); (using && go ? go : box).focus({ preventScroll: true });
  };
  // Beside the part it explains, inside the free part of the window (left of the open panel, right of the cards).
  function placeTour() {
    const box = $('tour'); if (tourAt < 0 || !box || box.classList.contains('hidden')) return;
    const z = document.documentElement.dataset.size === 'large' ? 1.14 : 1, id = STEPS[tourAt][0], el = $(id); if (!el) return;
    const spots = id === 'tabs' ? [$('me'), ...el.querySelectorAll('button')].filter(x => x && x.offsetWidth) : [el];
    const rs = spots.map(x => x.getBoundingClientRect()), r = { left: Math.min(...rs.map(q => q.left)), top: Math.min(...rs.map(q => q.top)), right: Math.max(...rs.map(q => q.right)), bottom: Math.max(...rs.map(q => q.bottom)) };
    const W = window.innerWidth, H = window.innerHeight, bw = Math.min(320 * z, W - 24); box.style.width = `${bw / z}px`; // (its height depends on it)
    const bh = box.getBoundingClientRect().height || 160, side = $('side-main'), sr = side && side.offsetWidth ? side.getBoundingClientRect() : null, card = $('goal'), cr = card && card.offsetWidth ? card.getBoundingClientRect() : null;
    const right = sr && sr.left > W / 2 ? sr.left - 14 : W - 12, left = id !== 'tabs' && cr && right - cr.right > bw + 28 ? cr.right + 14 : 12;
    let x, y;
    if (id === 'map-wrap') { x = (left + right - bw) / 2; y = Math.max(110, (H - bh) / 2); } // (the middle of the free map)
    else { x = r.left; y = r.bottom + bh + 12 < H ? r.bottom + 10 : r.top - bh - 18; } // (above the bars at the bottom of the window)
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(Math.max(lo, hi), v));
    box.style.left = `${clamp(x, left, right - bw) / z}px`; box.style.top = `${clamp(y, 12, H - bh - 12) / z}px`;
  }
  window.addEventListener('resize', () => placeTour());
  UI.tourEnd = function () {
    tourAt = -1;
    document.querySelectorAll('.tour-target').forEach(el => el.classList.remove('tour-target'));
    const b = $('tour'), had = b && b.contains(document.activeElement); if (b) b.classList.add('hidden');
    if (had) $('map').focus({ preventScroll: true });
    LES.Store.set('les-tour', '1');
    if (UI.sheet) UI.sheet.unfold();
  };
  UI.tourStart = () => { closeAll(); if (UI.sheet) UI.sheet.fold(); UI.tourStep(0); }; // (a phone's panel folds away first: it covered the card)
  UI.touring = () => { const b = $('tour'); return tourAt >= 0 && !!b && b.getClientRects().length > 0; }; // (on the screen: the town never waits for a card nobody can see)
  // The first time a town is watched: not four bubbles but one question about somebody (playtest report, Dec 24 2026). It waits for
  // the first election (the first days), or takes the richest person where there is none. The tour stays under Menu.
  let teach = null;
  UI.teach = function (app) {
    const w = app && app.world; if (!w || teach !== w || LES.Rescue.asking() || !modalClosed()) return;
    const id = w.gov && w.gov.president >= 0 ? w.gov.president : -1, won = id >= 0; if (!won && w.day < 5) return;
    teach = null; LES.Store.set('les-tour', '1');
    const P = LES.P, p = won ? w.people[id] : w.living.filter(q => q.alive && q.adult && !q.away).sort((a, b) => (b.nw - a.nw) || (a.id - b.id))[0]; if (!p) return;
    LES.Rescue.ask({ title: T(won ? 'teach.won' : 'teach.rich', { name: P.name(p) }), body: T('teach.body', { name: p.first, age: Math.floor(P.age(w, p)), n: w.counts.living }), buttons: [['yes', T('teach.follow'), 'primary'], ['', T('teach.watch')]] })
      .then(a => { if (a === 'yes') { if (UI.guideDone) UI.guideDone('follow'); app.select(p.id, true); if (app.renderer) app.renderer.follow = true; } if (UI.toast) UI.toast(LES.U.esc(T(matchMedia('(pointer: coarse)').matches ? 'teach.speed.touch' : 'teach.speed'))); });
  };
  const modalClosed = () => $('modal').classList.contains('hidden');
  const playing = () => { const x = LES_APP.region ? LES_APP.region.base : LES_APP.world.cfg; return !!(LES.Player && LES.Player.on(x)); };
  const tourDone = () => { try { return localStorage.getItem('les-tour') === '1'; } catch (e) { return true; } };

  // ---- Appearance (Dec 2026, docs/THEMES_PLAN.md): colour theme, text size, colour-blind colours ----
  // Kept in this browser only; the page's head applies it before the first paint. Colours only: nothing else changes.
  // The design (docs/NEW_UI_BUILD_PLAN.md): Heritage house (the usual one), Evening or High contrast (which is also a colour theme).
  // (html[data-theme]: 'storybook' = the base colours of Heritage house, 'contrast', or nothing for Evening.)
  const DESIGNS = [['heritage', '#B9B7A8', '#FAF7EE', '#1F5145', '#C0A062'], ['evening', '#2E4556', '#15242A', '#EFBA62', '#D9976A'], ['contrast', '#000000', '#262626', '#ffe600', '#00e5ff']];
  let mem = null; const saved = () => { if (mem) return Object.assign({}, mem); try { return JSON.parse(localStorage.getItem('les-look') || '{}') || {}; } catch (e) { return {}; } }, look = () => { const s = saved(), evening = s.design === 'evening'; return Object.assign({ size: 'normal', cb: false }, s, { design: evening ? 'evening' : 'heritage', theme: s.theme === 'contrast' ? 'contrast' : evening ? 'dusk' : 'storybook' }); };
  UI.DESIGNS = DESIGNS.map(d => d[0]);
  UI.design = () => { const L = look(); return L.theme === 'contrast' ? 'contrast' : L.design; };
  UI.setDesign = id => UI.setLook(id === 'contrast' ? { theme: 'contrast' } : Object.assign({ design: id === 'evening' ? 'evening' : 'heritage' }, look().theme === 'contrast' ? { theme: undefined } : {}));
  UI.setLook = function (change) {
    if (!LES.Store.set('les-look', JSON.stringify(Object.assign(saved(), change)))) mem = Object.assign(saved(), change); // (not kept: this visit only)
    const L = look(), h = document.documentElement;
    if (UI.design() === 'evening') h.dataset.design = 'evening'; else delete h.dataset.design;
    if (L.theme && L.theme !== 'dusk') h.dataset.theme = L.theme; else delete h.dataset.theme;
    if (L.size === 'large') h.dataset.size = 'large'; else delete h.dataset.size;
    if (L.cb) h.dataset.cb = 'on'; else delete h.dataset.cb;
    try { window.dispatchEvent(new Event('les-look')); } catch (e) { /* old browser */ }
    if (UI.update) UI.update(true); // the charts redraw in the new colours
    if ($('look-page') && !$('modal').classList.contains('hidden')) { // drawn again: the keyboard stays on the button that was pressed
      const a = document.activeElement, key = a && a.closest && a.closest('#look-page') && Object.keys(a.dataset).find(k => /^look/.test(k)), val = key && a.dataset[key];
      UI.openLook(); if (key) { const b = [...document.querySelectorAll('#look-page button')].find(q => q.dataset[key] === val); if (b) b.focus({ preventScroll: true }); }
    }
  };
  UI.openLook = function () {
    const L = look(), esc = LES.U.esc, card = $('modal-card');
    card.classList.remove('setup', 'su', 'wide', 'cast-card'); $('modal').classList.remove('su-open'); card.onclick = null; card.oninput = null; card.onchange = null;
    const seg = (key, opts) => `<div class="seg" role="group">${opts.map(([v, label]) => `<button type="button" data-look-${key}="${v}" class="${String(L[key]) === String(v) ? 'on' : ''}" aria-pressed="${String(L[key]) === String(v)}">${esc(T(label))}</button>`).join('')}</div>`;
    const cards = (key, title, note, list, now) => `<h3 class="set-q" style="font-size:16px;margin:8px 0 2px">${esc(T(title))}</h3><p class="muted" style="margin:0 0 4px">${esc(T(note))}</p>
      <div class="look-grid" role="radiogroup" aria-label="${esc(T(title))}">${list.map(([id, a, b, c, d]) => `<button type="button" class="look-card${now === id ? ' on' : ''}" role="radio" aria-checked="${now === id}" data-look-${key}="${id}"><span class="look-swatch" aria-hidden="true"><i style="background:${a}"></i><i style="background:${b}"></i><i style="background:${c}"></i><i style="background:${d}"></i></span><b>${esc(T(`look.t.${id}`))}</b><small>${esc(T(`look.d.${id}`))}</small></button>`).join('')}</div>`;
    card.innerHTML = `<div id="look-page"><h1>${esc(T('look.title'))}</h1><p class="lead">${esc(T('look.lead'))}</p>
      ${cards('design', 'look.design', 'look.designNote', DESIGNS, UI.design())}
      <div class="look-row"><b>${esc(T('look.size'))}</b>${seg('size', [['normal', 'look.normal'], ['large', 'look.large']])}</div>
      <div class="look-row"><span><b>${esc(T('look.cb'))}</b><br><small class="muted">${esc(T('look.cbNote'))}</small></span>${seg('cb', [[false, 'look.off'], [true, 'look.on']])}</div>
      <div class="modal-actions"><span class="spacer"></span><button class="primary" type="button" id="look-done">${esc(T('look.done'))}</button></div></div>`;
    $('modal').classList.remove('hidden');
    const grid = card.querySelector('.look-grid'); // the arrow keys go through the looks
    grid.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], l = [...grid.children], i = l.indexOf(document.activeElement); if (!d || i < 0) return; e.preventDefault(); e.stopPropagation(); const b = l[(i + d + l.length) % l.length]; b.focus(); b.click(); };
    card.onclick = e => {
      const g = e.target.closest('[data-look-design]'), s = e.target.closest('[data-look-size]'), c = e.target.closest('[data-look-cb]');
      if (g) UI.setDesign(g.dataset.lookDesign); else if (s) UI.setLook({ size: s.dataset.lookSize }); else if (c) UI.setLook({ cb: c.dataset.lookCb === 'true' });
      else if (e.target.closest('#look-done')) { $('modal').classList.add('hidden'); card.onclick = null; }
    };
  };

  function init() {
    if (!$('btn-menu')) return;
    $('btn-look').addEventListener('click', () => { setPop('btn-menu', false); UI.openLook(); });
    for (const [b] of POPS) $(b).addEventListener('click', e => { e.stopPropagation(); const open = $(b).getAttribute('aria-expanded') !== 'true'; closeAll(b); setPop(b, open); });
    document.addEventListener('pointerdown', e => {
      if (e.target.closest('.menu-wrap, .view-wrap')) return;
      if (e.target.closest('#speed')) { closeAll('speed'); return; }
      closeAll();
    });
    // Esc closes an open menu and puts focus back on its button; tabbing out of a menu closes it (overnight report B8).
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && tourAt >= 0 && $('tour').contains(document.activeElement)) { UI.tourEnd(); e.stopImmediatePropagation(); return; }
      if (e.key !== 'Escape' || !document.querySelector('.pop:not(.hidden)')) return;
      const open = POPS.find(([b]) => $(b).getAttribute('aria-expanded') === 'true');
      closeAll(); e.stopImmediatePropagation();
      const back = open ? $(open[0]) : document.querySelector('#speed .spd-now'); if (back) back.focus();
    }, true);
    document.addEventListener('focusin', e => {
      for (const [b, p] of POPS) if ($(b).getAttribute('aria-expanded') === 'true' && !$(b).parentElement.contains(e.target) && !$(p).contains(e.target)) setPop(b, false);
    });
    // Dialogs (overnight report B4, B8): while #modal is open the page behind is inert (no Tab, no clicks), Esc closes it
    // with its own close button, and focus goes back to whatever opened it.
    const modal = $('modal'), appRoot = $('app');
    let opener = null;
    const CLOSERS = '#bursa-close, #look-done, #album-close, #c-cancel, #cmp-close, #np-close, [data-close], .modal-close';
    const isOpen = () => !modal.classList.contains('hidden');
    const syncModal = () => {
      const open = isOpen();
      if (open && !appRoot.inert) {
        opener = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
        appRoot.inert = true;
        if (!modal.contains(document.activeElement)) { const f = modal.querySelector('[data-first]') || modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'); if (f) f.focus({ preventScroll: true }); } // (data-first: a window that opens by itself puts the keyboard on its title, so Space chooses nothing)
      } else if (!open && appRoot.inert) {
        appRoot.inert = false;
        $('modal-card').classList.remove('cast-card');
        if (opener && opener.isConnected && !opener.getClientRects().length) { const pp = POPS.find(([, p]) => $(p).contains(opener)); opener = pp ? $(pp[0]) : null; } // (opened from a menu that has closed: its button)
        if (opener && opener.isConnected && !opener.closest('[inert]')) opener.focus({ preventScroll: true });
        else if (!document.activeElement || document.activeElement === document.body || modal.contains(document.activeElement)) $('map').focus({ preventScroll: true });
        if (!tourDone() && window.LES_APP && LES_APP.world) { if (playing()) UI.tourStart(); else teach = LES_APP.world; } // the first time a town is shown: with the town, not after it
        opener = null;
      }
    };
    new MutationObserver(syncModal).observe(modal, { attributes: true, attributeFilter: ['class'] });
    syncModal(); // the setup is already open at page load, so no change would ever fire for it (evening retest 3.1)
    // Tab and Shift+Tab go round the dialog's own controls (the page itself was a stop on every loop: evening retest 3.14).
    window.addEventListener('keydown', e => {
      if (e.key !== 'Tab' || !isOpen()) return;
      const f = [...modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled && el.getClientRects().length && !el.closest('[inert], .hidden'));
      if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      if (i < 0 || (e.shiftKey && i === 0) || (!e.shiftKey && i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    }, true);
    window.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !isOpen()) return;
      e.preventDefault(); e.stopImmediatePropagation();
      const close = modal.querySelector(CLOSERS);
      if (close) close.click();
      else if (LES.Setup && LES.Setup.isOpen()) { if (LES_APP.world && !LES.Setup.boot) LES.Setup.close(); } // (Setup.boot: the setup shown at page load stays open: evening retest 3.1)
      else modal.classList.add('hidden');
    }, true);
    // A menu item that opens something closes the menu first.
    for (const id of ['btn-new', 'btn-save', 'btn-about', 'btn-cast', 'btn-tour', 'btn-lab', 'btn-challenges']) $(id).addEventListener('click', () => setPop('btn-menu', false));
    // The Lab (Dec 2026): Compare moved here from Town -> Overview, out of the players' way. Not for a group of towns.
    $('btn-challenges').addEventListener('click', () => { if (LES.Challenges && LES_APP.world) LES.Challenges.open(LES_APP); }); // Menu -> Challenges (Dec 2026)
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-guideclose]')) { const g = UI.guide(); g.closed = 1; LES.Store.set('les-guide', JSON.stringify(g)); UI.last = {}; UI.update(true); } }); // close the first-steps card
    $('btn-lab').addEventListener('click', () => { if (LES_APP.world && !LES_APP.region && LES.Compare) LES.Compare.open(LES_APP); else if (UI.toast) UI.toast(LES.U.esc(T('menu.lab.region'))); });
    $('btn-report2').addEventListener('click', () => { setPop('btn-menu', false); $('btn-report').click(); }); // (a phone has no Report button on its bar)
    $('btn-tour').addEventListener('click', () => UI.tourStart());
    $('btn-load').addEventListener('click', () => { setPop('btn-menu', false); $('menu-load-file').click(); });
    $('menu-load-file').addEventListener('change', e => { const f = e.target.files[0]; if (f) LES_APP.loadWorld(f); e.target.value = ''; });
    fillLangs();
    $('menu-lang').addEventListener('change', e => LES.I18n.set(e.target.value));
    window.addEventListener('les-lang', () => { fillLangs(); if (tourAt >= 0) UI.tourStep(tourAt); if ($('look-page') && !$('modal').classList.contains('hidden')) UI.openLook(); });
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
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else setTimeout(init, 0);
})(globalThis.LES = globalThis.LES || {});
