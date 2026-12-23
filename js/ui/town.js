// The town screen in the new designs (docs/NEW_UI_BUILD_PLAN.md step 3; styles: css/town.css). The buttons and pages are the ones
// index.html and js/ui/panels.js always had; this file adds what the new layout needs around them:
//   the round portrait        Heritage house: opens and closes the fan of section buttons. Evening: the middle of the dock.
//   an info panel that closes UI.panel(true / false); choosing a section or a person opens it again
//   the map's free part       renderer.pad and a few CSS lengths, measured here, so nothing important sits under a panel
//   thin line icons           instead of the coloured ones
(function (LES) {
  'use strict';
  if (typeof document === 'undefined') return;
  const $ = id => document.getElementById(id), T = (k, p) => LES.I18n.t(k, p), UI = LES.UI, side = $('side'), main = $('side-main');
  if (!UI || !side || !main || !$('btn-menu')) return; // (the test page has no town screen)
  const body = document.body, root = document.documentElement;
  const phone = () => window.matchMedia('(max-width: 760px), (max-width: 1100px) and (orientation: portrait)').matches;
  const evening = () => UI.design() === 'evening';

  // ---- Icons ----
  LES.iconOnly = (el, name, size = 22) => { if (el) el.innerHTML = LES.lineIcon(name, size, 1.7); };
  const lines = () => { for (const el of document.querySelectorAll('#app [data-icon]')) { const old = el.querySelector('.px-icon'); if (old) old.remove(); if (!el.querySelector('.ln-icon')) el.insertAdjacentHTML('afterbegin', LES.lineIcon(el.dataset.icon, 24, 1.6)); } };

  // ---- The info panel ----
  UI.panelHidden = () => !phone() && body.classList.contains('panel-off');
  UI.panel = function (on) {
    if (phone()) { if (UI.sheet) { const was = UI.sheet.get(); if (on) UI.sheet.atLeast('half'); else UI.sheet.set('min'); if (on && was === 'min') { UI.layout(); reveal(); } } return; }
    if (on !== body.classList.contains('panel-off')) return;
    body.classList.toggle('panel-off', !on);
    UI.layout(); if (on) { UI.update(true); reveal(); }
  };
  const close = document.createElement('button');
  close.id = 'sec-close'; close.type = 'button'; close.innerHTML = LES.lineIcon('close', 22, 1.7);
  $('sec-head').appendChild(close);
  close.addEventListener('click', () => { UI.panel(false); const b = document.querySelector('#tabs button.active'); if (b && b.offsetWidth) b.focus({ preventScroll: true }); });
  const setTab = UI.setTab;
  UI.setTab = function (tab) {
    // On a phone the Story and the open day planner fill the screen: another section folds them away (their own button brings them back).
    if (phone() && tab !== 'life' && document.querySelector('.life-story:not(.hidden), .life-planner:not(.hidden):not(.folded)')) { UI.storyHidden = true; UI.planOpen = false; UI._storyHtml = UI._planHtml = null; UI.renderStory(); UI.renderPlanner(); }
    UI.panel(true); setTab(tab); if (phone() && !evening()) fan(false);
  };
  // Who or what was just picked may lie under the panel that opened for it: the map moves over.
  function reveal() {
    const app = UI.app, r = app && app.renderer; if (!r || !r.town || !r.pad || app.view === 'region' || !(app.selected >= 0)) return;
    const p = app.world.people[app.selected]; if (!p || !p.alive || p.away) return;
    const q = r.posOf(p, app.dayFrac, app.fast), s = r.toScreen(q.x, q.y, 0); if (s && (s.x > r.vw - r.pad.r || (phone() && (s.y > r.vh - r.pad.b || s.y < r.pad.t)))) r.centerOn(q.x, q.y, 1);
  }

  // ---- The portrait ----
  const me = document.createElement('button');
  me.id = 'me'; me.type = 'button'; me.innerHTML = `<span><canvas width="64" height="88"></canvas>${LES.lineIcon('home', 44, 1.2)}</span>`;
  side.insertBefore(me, $('tabs'));
  const cv = me.querySelector('canvas'); let shown = '';
  const fanOn = () => !body.classList.contains('fan-off');
  function fan(on) { body.classList.toggle('fan-off', !on); label(); if (!phone()) try { localStorage.setItem('les-fan', on ? '1' : '0'); } catch (e) { /* private window */ } }
  UI.fan = fan;
  try { if (phone() || localStorage.getItem('les-fan') === '0') body.classList.add('fan-off'); } catch (e) { /* private window */ }
  const who = () => { const app = UI.app, w = app && app.world; if (!w) return null; const t = LES.Player.town(app.region || w), s = t && LES.Player.summary(t); return (s && !s.waiting && t.people[t.player.id]) || w.people[app.selected] || null; };
  function label() {
    const p = who(), name = p ? LES.P.name(p) : '', txt = evening() ? (name || T('sec.sel')) : T(fanOn() ? 'tw.fanHide' : 'tw.fanShow');
    me.setAttribute('aria-label', txt); me.title = p ? `${txt}${evening() ? '' : ` · ${name}`} · ${T('pn.health')} ${Math.round(p.health)}` : txt;
    if (evening()) me.removeAttribute('aria-expanded'); else me.setAttribute('aria-expanded', String(fanOn()));
    close.title = T('tw.close'); close.setAttribute('aria-label', T('tw.close'));
  }
  me.addEventListener('click', () => { if (evening()) { const life = document.querySelector('#tabs [data-sec=life]'); UI.setTab(life && !life.classList.contains('hidden') ? 'life' : 'person'); } else fan(!fanOn()); });
  function portrait() {
    const app = UI.app, p = who(), w = app.world; let key = 'none';
    if (p) { const q = LES.Portrait.expression(w, p); key = `${p.id}|${Math.floor(LES.P.age(w, p))}|${p.alive}|${q}|${Math.round(p.health / 4)}|${root.dataset.theme}|${root.dataset.design}`; }
    if (key === shown) return; shown = key;
    me.classList.toggle('nobody', !p); me.style.setProperty('--a', p && p.alive ? Math.round(p.health) : 0);
    if (p) LES.Portrait.draw(cv, w, p); label();
  }
  const top = UI.renderTop; UI.renderTop = function () { top(); portrait(); };

  // ---- What the panels cover ----
  // On a phone the free part of the map is what is left between the date and the sheet (a sheet at full height counts as half).
  function sheetPad(r) {
    const none = { l: 0, r: 0, t: 0, b: 0, cards: 0 }, tb = document.querySelector('.tb-left'), st = UI.sheet && UI.sheet.get(); if (!st || st === 'min' || !tb || !main.offsetHeight) return none;
    const m = r.cv.getBoundingClientRect(), top = Math.max(0, tb.getBoundingClientRect().bottom - m.top), cover = m.bottom - main.getBoundingClientRect().top;
    return Object.assign(none, { t: Math.round(top), b: Math.round(Math.min(Math.max(0, cover), Math.max(0, m.height - top - 190))) });
  }
  if (!phone() && innerWidth <= 900) body.classList.add('panel-off'); // (a small window: the panel would cover more than half of the town)
  UI.layout = function () {
    const W = innerWidth, H = innerHeight, set = (k, v) => root.style.setProperty(k, `${Math.round(v)}px`), box = el => el.getBoundingClientRect(), small = phone();
    const z = root.dataset.size === 'large' ? 1.14 : 1, open = !small && !body.classList.contains('panel-off'), date = box(document.querySelector('.tb-left')), bar = box($('topbar'));
    const right = open ? W - box(main).left + 14 : 18, high = date.top < H / 3;
    set('--pr', right); set('--bar-w', bar.width); set('--gt', (high ? date.bottom + 10 : 18) / z); set('--mb', high ? 100 : H - date.top + 12); set('--tl-w', high ? date.right + 14 : 0);
    { const g = $('goal'), q = g && g.offsetWidth ? box(g) : null; set('--tt', ((q ? q.bottom : date.bottom) + 8) / (Number(getComputedStyle($('toasts')).zoom) || 1)); }
    const r = UI.app && UI.app.renderer; if (r) r.pad = small ? sheetPad(r) : { l: 0, r: open ? right : 0, t: 0, b: 60, cards: 320 }; // (cards: the map of several towns also keeps clear of the cards on the left)
  };
  UI.placeHint = () => { const h = $('map-hint'), g = $('goal'), m = $('map-wrap'); if (h && g && m && g.offsetWidth) h.style.top = `${Math.round((g.getBoundingClientRect().bottom - m.getBoundingClientRect().top + 8) / (Number(getComputedStyle(h).zoom) || 1))}px`; };
  // A low window: the round buttons go up as far as the cards on the left. Then the hint goes first, and the race box keeps only what fits.
  const fitLeft = () => {
    body.classList.remove('no-hint', 'goal-short'); UI.placeHint(); if (phone() || evening()) return; const goal = $('goal'), hint = $('map-hint'), btn = [...document.querySelectorAll('#tabs button')].filter(b => b.offsetWidth && getComputedStyle(b).visibility !== 'hidden').map(b => b.getBoundingClientRect()); if (!btn.length) return;
    const hit = el => { if (!el || !el.offsetWidth) return false; const a = el.getBoundingClientRect(); return btn.some(b => b.top < a.bottom + 4 && b.bottom > a.top && b.left < a.right + 4 && b.right > a.left); };
    if (hit(hint)) body.classList.add('no-hint'); if (hit(goal)) { body.classList.add('goal-short'); UI.placeHint(); }
  };
  let raf = 0; const later = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; UI.layout(); fitLeft(); }); };
  if (typeof ResizeObserver !== 'undefined') { const o = new ResizeObserver(later); for (const el of [document.querySelector('.tb-left'), $('topbar'), main, $('map-hint'), $('goal')]) if (el) o.observe(el); }
  // From a wide window to a narrow one (or a tablet that is turned): the fan folds away; back again, it is as the player left it.
  let narrow = phone();
  const width = () => { if (phone() === narrow) return; narrow = phone(); let off = narrow; try { off = narrow || localStorage.getItem('les-fan') === '0'; } catch (e) { /* private window */ } body.classList.toggle('fan-off', off); label(); };
  window.addEventListener('resize', () => { UI.layout(); width(); later(); if (phone()) body.classList.remove('panel-off'); });
  window.addEventListener('les-look', () => { if (phone()) body.classList.add('fan-off'); lines(); shown = ''; if (UI.app && UI.app.world) portrait(); if (UI.app && UI.app.renderSpeed) UI.app.renderSpeed(); label(); later(); });
  window.addEventListener('les-lang', () => { label(); later(); });
  lines(); label(); UI.layout(); setTimeout(() => { lines(); UI.layout(); }, 0);
})(globalThis.LES = globalThis.LES || {});
