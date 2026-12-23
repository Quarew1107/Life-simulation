// The character page (docs/NEW_UI_BUILD_PLAN.md step 5; styles: css/character.css; the rooms: js/render/character-room.js):
// a mirror between two shelves of choices. Heritage house: a barber's shop. Evening: a dressing room at night.
// The form itself is the one js/ui/cast-ui.js always made (same fields, same saving), only set out differently: its hidden
// fields hold every choice, so a person made before opens and saves unchanged.
(function (LES) {
  'use strict';
  if (typeof document === 'undefined') return;
  const UI = LES.UI, form = UI && UI.openCastCreator; if (!form || !LES.InkPortrait || !LES.CharacterRoom) return;
  const $ = id => document.getElementById(id), G = s => LES.I18n.g(s), T = (k, v) => LES.I18n.t(k, v), esc = LES.U.esc;
  const SKIN = ['#FBE0C8', '#F6CFA8', '#E8B282', '#D2955F', '#B07445', '#8D5630', '#6B3F24', '#4A2C1B'], HAIR = ['#2A2126', '#4A3226', '#6E4527', '#9A5F2E', '#C98B3C', '#E8C46A', '#A9A29A', '#F0E9DC'], CLOTH = ['#E8503A', '#FF9440', '#FFC94D', '#6CC24A', '#2EC4B6', '#5B9BD5', '#33466B', '#8E6BB8', '#F2868F', '#FFFBF0', '#8A8F99', '#3E3648'];
  const MOODS = ['neutral', 'happy', 'excited', 'sad', 'worried', 'tired', 'unwell', 'calm'], PAGES = [['who', 'skills'], ['hair', 'face'], ['extras', 'clothes']];
  const small = () => window.matchMedia('(max-width: 900px), (max-height: 520px)').matches;

  UI.openCastCreator = function (...a) {
    form.apply(this, a);
    const modal = $('modal'), card = $('modal-card'), [who, skills, looks, family] = card.querySelectorAll('.cast-grid > .card'), title = card.querySelector('h1'), lead = card.querySelector('.lead'), acts = card.querySelector('.modal-actions'), msgs = $('c-msgs'), add = $('c-add'), save = $('c-save'), dice = $('c-random');
    let page = 0, side = 0, mood = 'happy';
    const val = id => $(id).value, age = () => Number(val('c-age')) || 25;
    const now = x => ({ id: 7, custom: true, sex: val('c-sex'), adult: age() >= 18, eth: val('c-eth'), happy: 60, look: Object.assign({ skin: val('c-skin'), hair: val('c-hair'), shirt: val('c-shirt'), pants: val('c-pants'), scarf: val('c-scarf'), style: +val('c-style'), glasses: +val('c-glasses'), beard: +val('c-beard'), hat: +val('c-hat'), hatColour: val('c-hatc'), face: +val('c-face'), ear: +val('c-ear'), neck: +val('c-neck'), mark: +val('c-mark') }, x) });
    const opt = x => { const p = now(x), y = age(), o = LES.IsoPeople.base({ day: 0 }, p, y, undefined), l = p.look; return Object.assign({}, o, { man: p.sex === 'M', teen: y >= 13 && y < 18, print: 0, custom: true }, l.glasses ? { glasses: l.glasses } : null, l.beard === 1 && p.sex === 'M' ? { beard: 'stubble' } : null); };
    const sheet = (c, w, h) => { const d = Math.max(2, window.devicePixelRatio || 1); c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.width = `${w}px`; c.style.height = `${h}px`; const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, d]; };
    const face = (c, x, w, m) => { const [g] = sheet(c, w, Math.round(w * 1.16)); LES.InkPortrait.draw(g, opt(x), w, { mood: m || 'neutral' }); };

    // ---- The page: the room, the mirror, the head with its three pages, two shelves, the counter ----
    card.classList.add('cr'); modal.classList.add('cr-open'); card.scrollTop = 0;
    const stage = document.createElement('div'); stage.className = 'cr-stage'; stage.innerHTML = '<canvas class="cr-room"></canvas><canvas class="cr-glass"></canvas><canvas class="cr-body" role="img"></canvas><div class="cr-photo"><canvas></canvas></div>';
    const head = document.createElement('header'); head.className = 'cr-head'; const nav = document.createElement('div'); nav.className = 'cr-tabs'; nav.setAttribute('role', 'tablist'); title.title = lead.textContent; head.append(title, nav);
    const shelf = k => { const s = document.createElement('section'); s.className = `cr-shelf ${k}`; s.innerHTML = '<div class="cr-sc"></div>'; return s; }, left = shelf('l'), right = shelf('r'), SC = [left.firstChild, right.firstChild];
    const desk = document.createElement('div'); desk.className = 'cr-desk'; const moods = document.createElement('div'); moods.className = 'cr-moods'; moods.setAttribute('role', 'group'); moods.setAttribute('aria-label', T('ca.mood')); moods.innerHTML = MOODS.map((m, i) => `<button type="button" data-mood="${m}" aria-label="${esc(T('ca.mood'))} ${i + 1}"><canvas></canvas></button>`).join('');
    const store = document.createElement('div'); store.className = 'cr-store'; store.hidden = true; store.append(looks); // (the fields behind the pictures)
    const grid = card.querySelector('.cast-grid'); const pic1 = document.createElement('div'), pic2 = document.createElement('div'); pic1.className = pic2.className = 'cr-looks';
    who.append(lead); SC[0].append(who, family, pic1); SC[1].append(skills, pic2); desk.append(msgs, moods, acts);
    const spacer = acts.querySelector('.spacer'); if (spacer) spacer.remove(); (add || save).classList.add('primary'); (add || save).classList.remove('ghost'); dice.textContent = T('ca.random');
    card.append(stage, head, left, right, desk, store); grid.remove(); acts.classList.toggle('four', !!add);

    const name = k => T(k === 'who' ? 'ca.who' : k === 'skills' ? 'ca.abilities' : `ca.tab.${k}`);
    const row = (t, id, list) => `<div class="look-row"><b>${esc(t)}</b><div class="look-sw" role="radiogroup" aria-label="${esc(t)}">${list.map(c => `<button type="button" role="radio" aria-checked="${val(id).toUpperCase() === c.toUpperCase()}" data-id="${id}" data-v="${c}" style="--c:${c}" aria-label="${esc(t)} ${c}"></button>`).join('')}<label class="look-any${list.some(c => c.toUpperCase() === val(id).toUpperCase()) ? '' : ' on'}" style="--c:${esc(val(id))}" title="${esc(T('ca.any'))}">+<input type="color" aria-label="${esc(t)}: ${esc(T('ca.any'))}" data-any="${id}" value="${esc(val(id))}"></label></div></div>`;
    const pics = (t, id, key) => `<div class="look-row"><b>${esc(t)}</b><div class="look-pics" role="radiogroup" aria-label="${esc(t)}">${[...$(id).options].map(q => `<button type="button" role="radio" aria-checked="${q.selected}" data-id="${id}" data-v="${q.value}"><canvas data-k="${key}" data-n="${q.value}"></canvas><span>${esc(q.textContent)}</span></button>`).join('')}</div></div>`;
    const LOOK = {
      hair: () => row(T('ca.hair'), 'c-hair', HAIR) + pics(T('ca.style'), 'c-style', 'style') + (+val('c-style') === 3 ? row(T('ca.scarf'), 'c-scarf', CLOTH) : ''),
      face: () => row(T('ca.skin'), 'c-skin', SKIN) + pics(T('ca.face'), 'c-face', 'face') + pics(T('ca.mark'), 'c-mark', 'mark') + (val('c-sex') === 'M' ? pics(T('ca.beard'), 'c-beard', 'beard') : ''),
      extras: () => { const scarf = +val('c-style') === 3, neck = +val('c-neck'); return (scarf ? '' : pics(T('ca.hat'), 'c-hat', 'hat') + (+val('c-hat') > 2 || neck > 3 ? row(T('ca.hatc'), 'c-hatc', CLOTH) : '')) + pics(T('ca.glasses'), 'c-glasses', 'glasses'); },
      clothes: () => { const scarf = +val('c-style') === 3; return row(T('ca.shirt'), 'c-shirt', CLOTH) + row(T('ca.pants'), 'c-pants', CLOTH) + (scarf ? '' : pics(T('ca.ear'), 'c-ear', 'ear') + pics(T('ca.neck'), 'c-neck', 'neck') + (+val('c-neck') === 3 ? row(T('ca.scarf'), 'c-scarf', CLOTH) : '')); },
    };

    let at = null;
    function room() { // the window's size decides where the mirror hangs; the counter and the page's buttons use the same numbers
      if (!card.contains(stage)) return;
      const kind = UI.design() === 'evening' ? 'evening' : 'barber', dark = UI.design() === 'contrast', W = card.clientWidth, H = card.clientHeight, z = small();
      at = LES.CharacterRoom.place(W, H, 346); if (z) { const h = Math.max(120, Math.round(H * 0.30)); at = { cx: W / 2, w: Math.round(h * 0.62), y: 74, h, top: 74 + h + 8, px: W / 2 }; at.x = at.cx - at.w / 2; }
      card.style.setProperty('--cr-top', `${Math.round(at.top)}px`); card.dataset.room = kind;
      LES.CharacterRoom.draw(stage.children[0], W, H, kind, at, { country: (LES.Countries.pack && LES.Countries.pack.id) || 'my', dark });
      LES.CharacterRoom.glass(stage.children[1], Math.round(at.w), Math.round(at.h), kind, dark);
      for (const c of [stage.children[1], stage.children[2]]) { c.style.left = `${at.x}px`; c.style.top = `${at.y}px`; }
      const ph = stage.children[3]; ph.style.display = z || W < 1180 ? 'none' : ''; ph.style.left = `${Math.round(at.cx - (at.w / 2 + at.px) / 2 - 58)}px`; ph.style.top = `${Math.round(at.y + (kind === 'evening' ? -8 : 118))}px`;
      me();
    }
    function me() {
      if (!at) return; const c = stage.children[2], [g, d] = sheet(c, at.w, at.h), U = at.h / 2.35; g.setTransform(U * d, 0, 0, U * d, at.w / 2 * d, at.h * 0.9 * d); LES.IsoPeople.draw(g, LES.IsoPeople.pose(opt(), 2, 'stand', 'front', false, null));
      c.setAttribute('aria-label', [val('c-first'), val('c-last')].join(' ').trim()); face(stage.querySelector('.cr-photo canvas'), null, 84, mood);
      for (const b of moods.children) { b.setAttribute('aria-pressed', b.dataset.mood === mood); face(b.firstChild, null, 32, b.dataset.mood); }
    }
    function shelves() {
      const keep = SC.map(s => s.scrollTop), f = document.activeElement, was = f && card.contains(f) && (f.dataset.id ? `[data-id="${f.dataset.id}"][data-v="${f.dataset.v}"]` : f.dataset.any ? `[data-any="${f.dataset.any}"]` : f.dataset.page ? `[data-page="${f.dataset.page}"]${f.dataset.side ? `[data-side="${f.dataset.side}"]` : ''}` : null);
      const z = small(), [l, r] = PAGES[page]; who.hidden = family.hidden = page !== 0; skills.hidden = page !== 0;
      pic1.innerHTML = page ? `<h3>${esc(name(l))}</h3>${LOOK[l]()}` : ''; pic2.innerHTML = page ? `<h3>${esc(name(r))}</h3>${LOOK[r]()}` : '';
      nav.innerHTML = z ? PAGES.map((q, i) => q.map((k, s) => `<button type="button" role="tab" data-page="${i}" data-side="${s}" aria-selected="${i === page && s === side}">${esc(name(k))}</button>`).join('')).join('') : PAGES.map((q, i) => `<button type="button" role="tab" data-page="${i}" aria-selected="${i === page}">${esc(q.map(name).join(' · '))}</button>`).join('');
      left.classList.toggle('off', z && side === 1); right.classList.toggle('off', z && side === 0);
      const scarf = +val('c-style') === 3;
      for (const c of card.querySelectorAll('.look-pics canvas')) { const k = c.dataset.k, n = +c.dataset.n; face(c, Object.assign({ [k]: n }, k === 'style' && n !== 3 ? { hat: 0 } : null, k === 'hat' ? { style: scarf ? 0 : +val('c-style') } : null, k === 'ear' || k === 'face' ? { hat: 0 } : null), 56); }
      SC.forEach((s, i) => { s.scrollTop = keep[i]; }); if (was) { const b = card.querySelector(was); if (b) b.focus({ preventScroll: true }); }
    }
    const all = () => { shelves(); me(); };
    const set = (id, v) => { $(id).value = v; $(id).dispatchEvent(new Event('change', { bubbles: true })); all(); };
    card.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.page) { page = +b.dataset.page; side = +(b.dataset.side || 0); shelves(); for (const s of SC) s.scrollTop = 0; } else if (b.dataset.mood) { mood = b.dataset.mood; me(); } else if (b.dataset.id) set(b.dataset.id, b.dataset.v);
    };
    // Arrow keys move along a row of choices and along the pages, as in the setup.
    card.onkeydown = e => {
      const b = e.target.closest('[role=radio], [role=tab], [data-mood]'), d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!b || !d) return;
      e.preventDefault(); const l = [...b.parentNode.children].filter(q => q.tagName === 'BUTTON'), n = l[(l.indexOf(b) + d + l.length) % l.length]; n.focus(); if (n.getAttribute('role') === 'tab') n.click();
    };
    stage.parentNode.addEventListener('change', e => { if (!card.contains(stage)) return; if (e.target.dataset.any) { e.stopPropagation(); set(e.target.dataset.any, e.target.value); } else if (['c-sex', 'c-age', 'c-eth'].includes(e.target.id)) all(); });
    const few = (p, l) => (Math.random() < p ? any(l) : 0), any = l => l[Math.floor(Math.random() * l.length)];
    dice.addEventListener('click', () => { // the dice choose the looks too
      const put = (id, v) => { $(id).value = v; }, man = val('c-sex') === 'M', tud = !man && val('c-eth') === 'malay' && Math.random() < 0.5;
      put('c-hair', any(HAIR.slice(0, 5))); put('c-style', tud ? 3 : any(man ? [0, 0, 5, 9, 9, 4, 12, 15, 17] : [1, 1, 2, 6, 7, 8, 10, 11, 18])); put('c-face', any([1, 2, 3, 4, 5])); put('c-hat', few(0.15, [3, 5, 7, 8, 10])); put('c-glasses', few(0.3, [1, 2, 3, 6])); put('c-beard', man ? few(0.4, [1, 2, 3, 4]) : 0); put('c-ear', man ? 0 : few(0.4, [1, 2, 3])); put('c-neck', few(0.2, [1, 3, 5])); put('c-mark', few(0.2, [1, 2, 4]));
      for (const id of ['c-shirt', 'c-pants', 'c-scarf', 'c-hatc']) put(id, any(CLOTH)); $('c-style').dispatchEvent(new Event('change', { bubbles: true })); all();
    });

    // Gone when the dialog shows something else or closes.
    const redo = () => { if (card.contains(stage)) { shelves(); room(); } };
    const over = () => { if (card.contains(stage) && !modal.classList.contains('hidden')) return; watch.disconnect(); window.removeEventListener('resize', redo); window.removeEventListener('les-look', redo); card.onclick = card.onclick === mine ? null : card.onclick; card.classList.remove('cr'); delete card.dataset.room; modal.classList.remove('cr-open'); if (modal.classList.contains('hidden') && card.contains(stage)) { card.innerHTML = ''; card.onkeydown = null; } };
    const mine = card.onclick, watch = new MutationObserver(over); watch.observe(card, { childList: true }); watch.observe(modal, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', redo); window.addEventListener('les-look', redo); shelves(); room();
  };
})(globalThis.LES = globalThis.LES || {});
