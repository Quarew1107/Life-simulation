// Life album and moment cards (art upgrade Phase 3.2 and 3.5). Every big moment the game already records for the
// played character (Player.moment: birth, school, graduation, first job, wedding, a baby, retirement, a loss...)
// becomes a photo: a painted place in a frame, with the character at their age that day and the people involved
// (js/render/album-art.js).
// Nothing is stored: photos are drawn from the journal and the chain of played characters when they are shown.
(function (LES) {
  'use strict';
  const AL = LES.Album = {};
  const P = LES.P, U = LES.U;
  const T = (k, p) => LES.I18n.t(k, p);
  const esc = s => U.esc(s);
  const $ = id => document.getElementById(id);

  // Place, frame and effect for each kind of moment.
  AL.KINDS = {
    born: ['hospital', 'white', 'hearts'], school: ['school', 'wood', 'sparkle'], schoolDone: ['stage', 'wood', 'sparkle'],
    graduated: ['stage', 'gold', 'confetti'], firstJob: ['office', 'wood', 'confetti'], newJob: ['office', 'wood', 'sparkle'],
    promoted: ['office', 'white', 'sparkle'], together: ['park', 'white', 'hearts'], married: ['wedding', 'gold', 'hearts'],
    child: ['hospital', 'white', 'hearts'], grandchild: ['hospital', 'white', 'hearts'], business: ['shop', 'wood', 'confetti'],
    elected: ['townhall', 'gold', 'confetti'], retired: ['retire', 'wood', 'sparkle'], lost: ['remember', 'black', 'candle'],
    home: ['newhome', 'wood', 'sparkle'], jackpot: ['party', 'gold', 'confetti'], birthday: ['birthday', 'white', 'confetti'],
  };
  const ROUND = new Set([1, 18, 21, 30, 40, 50, 60, 70, 80, 90, 100]); // birthdays worth a photo

  AL.available = () => !!LES.AlbumArt;

  // The photos of the played lives, oldest first: [{ e (journal entry), kind, day, owner (person) }].
  AL.photos = function (w) {
    const s = w && w.player;
    if (!s || !s.journal) return [];
    const chain = s.chain && s.chain.length ? s.chain : [{ id: s.id, day: 0 }];
    const ownerAt = day => { let c = chain[0]; for (const x of chain) if (x.day <= day) c = x; return w.people[c.id]; };
    return s.journal.filter(e => e.kind === 'moment' && AL.KINDS[e.moment] && (e.moment !== 'birthday' || ROUND.has(Number(e.params && e.params.age))))
      .map(e => ({ e, kind: e.moment, day: e.day, owner: ownerAt(e.day) })).filter(ph => ph.owner);
  };

  const ageOn = (p, day) => (day - p.birthDay) / 365;
  const byName = (w, name, pool) => (name ? (pool || w.people).find(q => q && P.name(q) === name) : null) || null;

  // Who stands in the photo: [{ p, holds (the newborn in their arms) or baby (a newborn we do not know) }].
  const cast = AL.cast = function (w, ph) {
    const o = ph.owner, d = ph.day, a = ageOn(o, d);
    const partner = () => { const q = byName(w, ph.e.params && ph.e.params.other) || (o.partnerId !== null ? w.people[o.partnerId] : null); return q && q !== o && ageOn(q, d) >= 0 ? { p: q } : null; };
    if (ph.kind === 'born') { // a newborn in a parent's arms
      const ps = (o.parents || []).map(id => w.people[id]).filter(q => q && ageOn(q, d) >= 13).sort((x, y) => (x.sex === 'F' ? 0 : 1) - (y.sex === 'F' ? 0 : 1));
      return ps[0] ? [{ p: ps[0], holds: o }].concat(ps[1] ? [{ p: ps[1] }] : []) : [{ p: o }];
    }
    const child = ph.kind === 'child' || ph.kind === 'grandchild', small = ph.kind === 'child' ? (o.children || []).map(id => w.people[id]).find(q => q && q.first === (ph.e.params && ph.e.params.child) && Math.abs(q.birthDay - d) < 400) : null;
    const out = [child && a >= 13 ? (small && small !== o ? { p: o, holds: small } : { p: o, baby: true }) : { p: o }];
    if (ph.kind === 'child' || ph.kind === 'together' || ph.kind === 'married') { const q = partner(); if (q) out.push(q); }
    return out;
  };

  AL.draw = (c, w, ph, fx) => LES.AlbumArt.draw(c, w, ph, fx);

  const caption = ph => `${U.fmtDate(ph.day)} · ${ph.kind === 'birthday' ? T('album.birthday', { age: ph.e.params.age }) : LES.I18n.t(ph.e.key, ph.e.params || {})}`;
  AL.caption = caption;

  // The album: one section per played life, photos in order.
  AL.open = function (app) {
    const w = app.world, card = $('modal-card');
    if (!w || !card) return;
    const photos = AL.available() ? AL.photos(w) : [], s = w.player, me = s ? w.people[s.id] : null;
    const lives = [];
    for (const ph of photos) { let l = lives.find(x => x.owner === ph.owner); if (!l) lives.push(l = { owner: ph.owner, list: [] }); l.list.push(ph); }
    const on = AL.cardsOn();
    card.classList.add('wide'); card.onclick = null;
    card.innerHTML = `<h1>${esc(T('album.title', { name: me ? P.name(me) : '' }))}</h1>
      ${lives.length ? lives.map((l, li) => `<h3 class="album-life">${esc(T('album.life', { name: P.name(l.owner) }))}</h3><div class="album-grid">${l.list.map((ph, i) => `<figure class="album-photo"><canvas width="496" height="368" data-ph="${li}:${i}" aria-hidden="true"></canvas><figcaption>${esc(caption(ph))}</figcaption></figure>`).join('')}</div>`).join('')
        : `<p class="lead">${esc(T('album.empty'))}</p>`}
      <div class="modal-actions"><label class="album-opt"><input type="checkbox" id="album-cards" ${on ? 'checked' : ''}> ${esc(T('album.cards'))}</label><span class="spacer"></span><button class="primary" id="album-close">${esc(T('pn.tb.close'))}</button></div>`;
    for (const c of card.querySelectorAll('canvas[data-ph]')) { const [li, i] = c.dataset.ph.split(':').map(Number); AL.draw(c, w, lives[li].list[i]); }
    $('modal').classList.remove('hidden');
    $('album-close').onclick = () => $('modal').classList.add('hidden');
    $('album-cards').onchange = e => { try { localStorage.setItem('les-moment-cards', e.target.checked ? '1' : '0'); } catch (err) { /* private window */ } };
  };

  AL.cardsOn = () => { try { return localStorage.getItem('les-moment-cards') !== '0'; } catch (e) { return true; } };

  // Moment cards: a big new moment shows its photo in the corner of the map for 4 seconds, with an effect.
  // It never pauses the game. Called every frame (cheap: compares one number).
  const card = { world: null, seq: 0, until: 0, raf: 0 };
  AL.tick = function (app, now) {
    const w = app.world, s = w && w.player;
    if (!s || !s.moments) return;
    const last = s.moments[s.moments.length - 1];
    if (card.world !== w) { card.world = w; card.seq = last ? last.seq : 0; return; } // a new or loaded world: no old cards
    if (!last || last.seq <= card.seq) return;
    card.seq = last.seq;
    if (!last.big || !AL.KINDS[last.kind] || !AL.cardsOn() || !AL.available() || app.view === 'region') return;
    const e = s.journal.slice().reverse().find(x => x.kind === 'moment' && x.moment === last.kind && x.day === last.day);
    const owner = w.people[s.id];
    if (!e || !owner) return;
    AL.show(w, { e, kind: last.kind, day: last.day, owner }, now);
  };
  AL.show = function (w, ph, now) {
    let el = $('moment-card');
    if (!el && !$('map-wrap')) return false; // no map on this page (tests)
    if (!el) {
      el = document.createElement('div'); el.id = 'moment-card';
      el.innerHTML = '<canvas width="496" height="368" aria-hidden="true"></canvas><div class="mc-text"></div>';
      el.onclick = () => { el.classList.add('hidden'); card.until = 0; };
      $('map-wrap').appendChild(el);
    }
    el.classList.remove('hidden');
    el.querySelector('.mc-text').textContent = caption(ph);
    const c = el.querySelector('canvas'), fxKind = AL.KINDS[ph.kind][2], start = now || performance.now();
    card.until = start + 4000;
    const still = U.reducedMotion && U.reducedMotion();
    cancelAnimationFrame(card.raf);
    const step = t => {
      if (!card.until || t > card.until) { el.classList.add('hidden'); return; }
      AL.draw(c, w, ph, { kind: fxKind, t: still ? 0.6 : (t - start) / 1000 });
      card.raf = requestAnimationFrame(step);
    };
    card.raf = requestAnimationFrame(step);
  };
})(globalThis.LES = globalThis.LES || {});
