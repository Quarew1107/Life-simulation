// My life over the map (docs/NEW_UI_BUILD_PLAN.md step 4; styles: css/life.css). On a computer, choosing My life leaves the map free:
//   the character card   top left: who you are, how you are, tomorrow's hours, and the three views (Hub, Planner, Story)
//   the areas of life    the buttons round the portrait (Heritage house) or in the dock (Evening), plus one back to the town
//   a decision           a bubble above your character (Heritage house) or a story panel with a portrait (Evening)
// An area, or Hub, opens the info panel. Phones keep everything in the sheet, where there is no room beside the map.
// Every button is one of My life's own (UI._life.onLifeClick): nothing here changes the game.
(function (LES) {
  'use strict';
  if (typeof document === 'undefined') return;
  const $ = id => document.getElementById(id), T = (k, p) => LES.I18n.t(k, p), UI = LES.UI, U = LES.U, P = LES.P, Pl = LES.Player, esc = U.esc, side = $('side'), wrap = $('map-wrap');
  if (!UI || !UI._life || !UI.panel || !side || !wrap) return;
  const L = UI._life, body = document.body, evening = () => UI.design() === 'evening';
  const phone = () => window.matchMedia('(max-width: 760px), (max-width: 1100px) and (orientation: portrait)').matches;
  const line = (d, w = 1.9) => `<path d="${d}" fill="none" stroke-width="${w}"/>`;
  Object.assign(LES.INK_ICONS, {
    'a-work': line('M3.5 8h17v11.5h-17ZM8.5 8V5h7v3M3.5 13h17M12 12v2.4'), 'a-money': line('M4 7h16v11H4ZM12 9.800a2.700 2.700 0 1 0 0 5.400 2.700 2.700 0 0 0 0-5.400M7 10v5M17 10v5'), 'a-love': line('M12 20C6 15.500 3.500 12.500 3.500 9a4.300 4.300 0 0 1 8.500-1.500A4.300 4.300 0 0 1 20.500 9c0 3.500-2.500 6.500-8.500 11Z'),
    'a-health': line('M9 4h6v5h5v6h-5v5H9v-5H4V9h5Z'), 'a-passion': line('M7.500 4h9v5.500a4.500 4.500 0 0 1-9 0ZM7.500 5.500H4c0 3.500 1.200 5 3.800 5M16.500 5.500H20c0 3.500-1.200 5-3.800 5M12 14v4M8 20.500h8'), 'a-learn': line('M2.500 9 12 5l9.500 4-9.500 4ZM6.500 11v5c3.500 2.500 7.500 2.500 11 0v-5M21.500 9v5.500'),
    'a-community': line('M4 20V10l8-6 8 6v10ZM9 20v-6h6v6'), 'a-friends': line('M8.500 11a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400M2.500 19.500c0-4 2.500-6 6-6s6 2 6 6M16 10.800a2.700 2.700 0 1 0-1-5.200M17 13.600c2.800.300 4.500 2.300 4.500 5.400'), 'a-care': line('M12 7.500a2.800 2.800 0 1 0 0-.1M5 20c0-5.500 2.500-8.500 7-8.500s7 3 7 8.500M12 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4'),
  });

  for (const k of Object.keys(L.ICON)) L.ICON[k] = `<span class="lic">${LES.lineIcon(k === 'school' ? 'a-learn' : `a-${k}`, 20, 1.7)}</span>`; // (the same icons on every My life page)

  // ---- When it shows ----
  const life = () => { const app = UI.app, w = app && app.world && L.where(); return w && app.view !== 'region' && !w.player.waiting && !w.player.ended && Pl.person(w) && Pl.person(w).alive ? w : null; };
  const storyOn = () => UI.lifeView === 'C' && !UI.storyHidden, planOn = () => UI.lifeView === 'B' && UI.planOpen;
  const playing = () => !phone() && UI.tab === 'life' && !!life();
  UI.lifeOverMap = () => playing() && !storyOn() && !planOn(); // (the decision is shown over the map: the panel leaves it out)
  let sayAt = 0;

  // ---- The character card ----
  const card = document.createElement('section'); card.id = 'life-card'; card.className = 'life-float hidden'; wrap.appendChild(card);
  const meter = (k, v, c) => `<span>${esc(T(`life.${k}`))}<b>${Math.round(v)}</b><i style="--v:${U.clamp(Math.round(v), 0, 100)};--c:var(--${c})"></i></span>`;
  function cardHtml(w, p) {
    const sm = Pl.summary(w), hrs = (w.player.pending || []).reduce((t, c) => t + ((Pl.HANDLERS[c.kind] || {}).hours || 0), 0);
    return `<h2><button type="button" data-find="1" title="${esc(T('tw.find'))}">${esc(sm.name)}</button></h2><div class="lc-line">${esc(T('life.ageStage', { age: sm.age, stage: T(`life.${sm.stage}`) }))} · ${esc(L.status(w, p))}</div>
      <div class="lc-mood">“${esc(LES.I18n.render(Pl.mood(w, p)))}”</div>
      ${p.adult || p.nw > 0 ? `<div class="lc-line">${esc(T('life.cash'))} <b>${U.fmtMoney(p.cash)}</b> · ${esc(T('life.worth'))} <b>${U.fmtMoney(p.nw)}</b></div>` : ''}
      <div class="lc-meters">${meter('health', p.health, 'green')}${meter('happy', p.happy, 'gold')}${meter('stress', p.stress, 'red')}</div>
      <button type="button" class="lc-day" data-open="hub" title="${esc(T('tomorrow.title'))}"><span>${esc(T('tomorrow.title'))}</span><span class="life-day" aria-hidden="true">${daySegs(w)}</span><span>${esc(T('tomorrow.used', { hours: hrs, max: Pl.DAY_HOURS }))}</span></button>
      <div class="life-views" role="group" aria-label="${esc(T('view.label'))}">${[['A', 'hub'], ['B', 'planner'], ['C', 'story']].map(([k, key]) => { const on = k === 'A' && !UI.panelHidden() && !UI.lifePage; return `<button type="button" data-view="${k}" class="${on ? 'on' : ''}" aria-pressed="${on}">${esc(T(`view.${key}`))}</button>`; }).join('')}</div>`;
  }
  const daySegs = w => { const seg = []; for (const c of w.player.pending || []) for (let i = 0; i < ((Pl.HANDLERS[c.kind] || {}).hours || 0); i++) seg.push(L.groupOf(c.kind)); while (seg.length < Pl.DAY_HOURS) seg.push(''); return seg.map(g => `<i class="${g ? `g-${g}` : ''}"></i>`).join(''); };
  card.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.find) { UI.app.focusPlayer(); return; }
    if (b.dataset.open || b.dataset.view === 'A') { if (!UI.panelHidden() && !UI.lifePage) UI.panel(false); else { UI.lifePage = null; openPanel(); } later(); return; }
    L.onLifeClick(e, card);
  });
  function openPanel() { UI._lifeHtml = null; UI.panel(true); UI.update(true); const m = $('side-main').querySelector('.tab.active'); if (m) m.scrollTop = 0; }

  // ---- The areas of life, where the section buttons are in the other sections ----
  const nav = document.createElement('nav'); nav.id = 'life-areas'; nav.className = 'hidden'; side.insertBefore(nav, $('tabs')); let navKey = '';
  // Two arcs round the portrait: three near it, the rest further out.
  const tight = () => innerHeight < (document.documentElement.dataset.size === 'large' ? 880 : 740); // (a low window: closer arcs, a shorter card)
  const spot = (n, i) => { const near = Math.min(3, n), inner = i < near, k = inner ? i : i - near, m = inner ? near : n - near, R = inner ? (tight() ? 122 : 140) : tight() ? 212 : 250, from = inner ? 88 : 91, to = inner ? 4 : -3, a = (m < 2 ? 45 : from - (from - to) * k / (m - 1)) * Math.PI / 180; return `--x:${Math.round(70 + Math.cos(a) * R - 27)}px;--y:${Math.round(68 + Math.sin(a) * R - 27)}px`; };
  function areas(w, p) {
    const cats = L.catsFor(Pl.summary(w).stage), list = cats.map(k => [k, `a-${k}`, T(`cat.${k}`), L.tileInfo(w, p, k)]).concat([['', 'building', T('sec.town'), null]]), key = JSON.stringify([list, UI.lifePage, UI.panelHidden(), LES.I18n.lang(), tight()]);
    if (key === navKey) return; navKey = key; const had = nav.contains(document.activeElement) ? document.activeElement.dataset.area : null, half = Math.ceil(list.length / 2);
    nav.setAttribute('aria-label', T('tw.areas'));
    nav.innerHTML = list.map(([k, ic, name, t], i) => `<button type="button" data-area="${k}" style="${spot(list.length, i)};order:${i < half ? 1 : 5}" class="${k && UI.lifePage === k && !UI.panelHidden() ? 'active' : ''}${k ? '' : ' to-town'}" title="${esc(t ? `${name}: ${LES.I18n.g(t.text)}` : name)}">${LES.lineIcon(ic, 24, 1.6)}<span>${esc(name)}</span>${t && t.idea ? '<i class="life-dot"></i>' : ''}</button>`).join('');
    if (had !== null) { const b = nav.querySelector(`[data-area="${had}"]`); if (b) b.focus({ preventScroll: true }); }
  }
  nav.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.area; if (!k) { UI.setTab('stats'); return; } if (UI.lifePage === k && !UI.panelHidden()) { UI.panel(false); later(); return; } UI.lifePage = k; openPanel(); later(); });

  // ---- A decision ----
  const say = document.createElement('section'); say.id = 'life-say'; say.className = 'life-float hidden'; say.setAttribute('aria-live', 'polite'); wrap.appendChild(say); let sayKey = '';
  function decision(w, p) {
    const list = L.inboxOf(w); if (!list.length) { say.classList.add('hidden'); sayKey = ''; sayAt = 0; return; }
    sayAt = Math.min(sayAt, list.length - 1); const sm = Pl.summary(w);
    const more = list.length > 1 ? `<div class="ls-more"><button type="button" data-turn="-1" aria-label="${esc(T('tw.prev'))}">${LES.lineIcon('chev-left', 18, 2)}</button><span>${sayAt + 1} / ${list.length}</span><button type="button" data-turn="1" aria-label="${esc(T('tw.next'))}">${LES.lineIcon('chev-right', 18, 2)}</button></div>` : '';
    const html = `<div class="ls-who"><canvas width="64" height="88"></canvas><b>${esc(sm.name)}</b><small>${esc(T('life.ageStage', { age: sm.age, stage: T(`life.${sm.stage}`) }))}</small></div><div class="ls-main">${more}${L.eventHtml(w, p, list[sayAt])}</div><svg class="ls-tail" width="30" height="21" viewBox="0 0 30 21" aria-hidden="true"><path d="M0 0H30L15 20Z"/><path class="e" d="M1 1 15 19.500 29 1"/></svg>`;
    say.classList.remove('hidden'); if (html === sayKey) return; const focus = say.contains(document.activeElement); sayKey = html; say.innerHTML = html; LES.Portrait.draw(say.querySelector('canvas'), w, p);
    if (focus) { const b = say.querySelector('.life-choices button'); if (b) b.focus({ preventScroll: true }); }
  }
  say.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.turn) { const n = L.inboxOf(life()).length; sayAt = (sayAt + Number(b.dataset.turn) + n) % n; tick(); return; } L.onLifeClick(e, say); tick(); });
  const inTown = (r, p) => { if (!r.town || !r.posOf) return null; const q = r.posOf(p, UI.app.dayFrac, UI.app.fast); return r.toScreen(q.x, q.y, 0); }; // (indoors: the building they are in)
  // The bubble stands above the character, inside the free part of the map; without its point when they are not on screen.
  function place() {
    if (say.classList.contains('hidden')) return; const app = UI.app, r = app.renderer, w = life(); if (!w || !r) return;
    const put = (dir, tail) => { if (say.dataset.dir !== dir) say.dataset.dir = dir; say.style.setProperty('--tail', `${Math.round(tail || 0)}px`); };
    if (evening()) { say.style.transform = ''; put('none'); return; }
    if (r.vh <= 480) { put('none'); const k = document.documentElement.dataset.size === 'large' ? 1.14 : 1; say.style.transform = `translate(${Math.round(Math.max(12, Math.min(290, r.vw - say.offsetWidth * k - 82)) / k)}px, ${Math.round(14 / k)}px)`; return; } // (a phone on its side: at the top, whole; the life card makes room, css/town.css)
    const p = Pl.person(w), W = r.vw - (r.pad ? r.pad.r : 0), z = document.documentElement.dataset.size === 'large' ? 1.14 : 1, w0 = say.offsetWidth * z, h0 = say.offsetHeight * z, here = w === app.world && !p.away && ((r.screenPos || []).find(q => q.id === p.id) || (r.roomState ? null : inTown(r, p))), box = card.classList.contains('hidden') ? null : card.getBoundingClientRect();
    const min = box ? box.right + 16 : 330, max = Math.max(min, W - w0 - (W === r.vw ? 82 : 66)), seen = here && here.x > min - 10 && here.x < W - 20 && here.y > 90 && here.y < r.vh - 90;
    let x = Math.min(max, Math.max(min, (W - w0) / 2)), y = r.vh - h0 - 116, dir = 'none'; const low = r.vh - 96;
    if (seen) { // above the character if there is room below the news, else below them, else beside them
      x = Math.min(max, Math.max(min, here.x - w0 / 2)); y = here.y - h0 - 62; dir = 'above';
      if (y < 74) { y = here.y + 40; dir = 'below'; }
      if (y + h0 > low) { const right = here.x + 46 + w0 <= max + w0; dir = right ? 'right' : 'left'; x = right ? here.x + 46 : here.x - 46 - w0; y = Math.max(74, Math.min(low - h0, here.y - 30 - h0 / 2)); if (x < min) { x = min; dir = 'none'; } }
    }
    const up = dir === 'above' || dir === 'below', tail = up ? here.x - x : seen ? here.y - 24 - y : 0; if (dir !== 'none' && (tail < 26 || tail > (up ? w0 : h0) - 26)) dir = 'none';
    put(dir, tail / z); say.style.transform = `translate(${Math.round(x / z)}px, ${Math.round(y / z)}px)`;
  }

  // ---- Everything together ----
  let state = '';
  function tick() {
    const on = playing(), w = on && life(), p = w && Pl.person(w), over = on && UI.lifeOverMap(), now = `${on}|${over}|${storyOn()}|${planOn()}`;
    body.classList.toggle('life-over', !!over); body.classList.toggle('life-tight', tight()); nav.classList.toggle('hidden', !over); card.classList.toggle('hidden', !over || (!UI.panelHidden() && !UI.lifePage)); // (the Hub's page starts with the same card)
    if (over) areas(w, p); else navKey = '';
    if (over) { const h = cardHtml(w, p); if (card._h !== h) { const f = card.contains(document.activeElement) && document.activeElement.dataset; card.innerHTML = card._h = h; if (f) { const b = card.querySelector(f.view ? `[data-view="${f.view}"]` : '.lc-day'); if (b) b.focus({ preventScroll: true }); } } decision(w, p); } else { say.classList.add('hidden'); sayKey = ''; }
    if (now !== state) { state = now; UI._lifeHtml = null; UI.layout(); } place();
  }
  const later = () => requestAnimationFrame(tick);
  const upd = UI.update; UI.update = function (force) { upd(force); if (UI.app && UI.app.world && (force || !(performance.now() - (UI.last.play || 0) < 250))) { UI.last.play = performance.now(); tick(); } };
  (function loop() { if (!say.classList.contains('hidden')) place(); requestAnimationFrame(loop); })();

  // Your character comes into the free part of the map when they are not in it.
  function bring(p) { const app = UI.app, r = app.renderer, q = r.posOf(p, app.dayFrac, app.fast), s = r.toScreen(q.x, q.y, 0); if (s && (s.x < 340 || s.x > r.vw - 90 || s.y < 120 || s.y > r.vh - 130)) r.centerOn(q.x, q.y, 1); }
  // Hub, Planner or Story chosen in any of the three: the panel goes with the Hub.
  UI.onLifeView = v => { if (phone() || UI.tab !== 'life' || !life()) return; if (v === 'A') { UI.lifePage = null; openPanel(); } else UI.panel(false); tick(); };
  // My life pressed again: its panel opens or closes.
  let again = false; const press = () => { again = playing() && UI.lifeOverMap(); }, act = () => { if (!again) return; again = false; if (evening()) openPanel(); later(); };
  $('me').addEventListener('click', press, true); $('me').addEventListener('click', act);
  // Choosing My life leaves the map free; when a life has ended (or not begun), the panel tells what comes next.
  const set = UI.setTab; UI.setTab = function (tab) {
    set(tab); if (phone()) return;
    if (tab === 'life' && life() && !UI.lifePage) { UI.panel(false); const app = UI.app, p = Pl.person(life()); if (UI.lifeOverMap() && life() === app.world && !p.away && app.renderer && app.renderer.town && !app.renderer.follow) bring(p); }
    tick();
  };
  // The decision that holds the clock flashes where it is shown.
  UI.flashDecision = () => { if (say.classList.contains('hidden')) return false; sayAt = 0; tick(); const c = say.querySelector('.life-event'); if (c) { c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); } return true; };
  window.addEventListener('resize', later); window.addEventListener('les-look', () => { sayKey = navKey = ''; card._h = ''; later(); }); window.addEventListener('les-lang', () => { sayKey = navKey = ''; card._h = ''; later(); });
})(globalThis.LES = globalThis.LES || {});
