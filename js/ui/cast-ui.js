// My Cast: a creator for custom people, a roster kept in this browser (with JSON export and
// import), and the "★ My cast" list in the Leaders tab to add them and follow their lives.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, P = LES.P, UI = LES.UI, esc = U.esc;
  const $ = id => document.getElementById(id);
  const KEY = 'les-cast-roster';
  // Every saved person has an id (for partner and parent links); older lists get one here.
  const uid = () => `c${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
  const load = () => {
    let x = [];
    try { x = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
    if (!Array.isArray(x)) return [];
    x = x.map(LES.Cast.clean).filter(Boolean); // every field made safe before it is shown (a stored list may come from an import)
    for (const s of x) if (!s.id) s.id = uid();
    return x;
  };
  const save = list => LES.Store.set(KEY, JSON.stringify(list), 'data'); // false: the browser did not keep it (and the player has been told)
  UI.castRoster = load;
  // Add the people of a "My cast" file to the saved list. Someone who is already there (the same person: name, age and all
  // abilities) is left out and counted; a file or a list that is too big is refused before anything changes.
  UI.CAST_MAX = 200;
  const sameKey = s => JSON.stringify([s.first, s.last, s.sex, s.age, s.eth, s.att, s.pers]);
  UI.castImport = async function (file) {
    const no = (k, p) => Object.assign(new Error(T(k, p)), { friendly: true });
    if (file.size > 2e6) throw no('ca.tooBig', { max: UI.CAST_MAX });
    const x = JSON.parse(await new Response(file).text()), list = load();
    if (!Array.isArray(x)) throw new Error('not a list');
    if (x.length > UI.CAST_MAX) throw no('ca.tooBig', { max: UI.CAST_MAX });
    const ids = new Set(list.map(s => s.id)), have = new Set(list.map(sameKey)), all = x.filter(s => s && s.att && s.pers).map(LES.Cast.clean).filter(Boolean), add = [];
    if (!all.length) throw new Error('nobody in the file');
    for (const s of all) { const k = sameKey(s); if (have.has(k)) continue; have.add(k); if (!s.id || ids.has(s.id)) s.id = uid(); ids.add(s.id); add.push(s); }
    if (list.length + add.length > UI.CAST_MAX) throw no('ca.listFull', { max: UI.CAST_MAX });
    if (add.length && !save(list.concat(add))) return { added: 0, same: all.length - add.length, msg: '' }; // (not kept: the player has been told)
    return { added: add.length, same: all.length - add.length, msg: T(add.length < all.length ? 'ca.importedSome' : 'ca.imported', { n: add.length, count: add.length, same: all.length - add.length }) };
  };
  // Delete a saved person for good; anyone linked to them (partner, children) stays, without the link.
  UI.castDelete = function (id) {
    const list = load(), i = list.findIndex(s => s.id === id);
    if (i < 0) return false;
    list.splice(i, 1);
    for (const s of list) { if (s.partner === id) s.partner = ''; s.parents = s.parents.filter(x => x !== id); }
    return save(list);
  };

  const RELS = [['', 'As usual for their community'], ['islam', 'Islam'], ['buddhism', 'Buddhism'], ['christianity', 'Christianity'], ['hinduism', 'Hinduism'], ['none', 'No religion']];
  const STYLES = [[0, 'Short hair'], [1, 'Long hair'], [2, 'Bun'], [3, 'Tudung (headscarf)'], [4, 'Curly hair'], [5, 'Buzz cut'], [6, 'Ponytail'], [7, 'Braids'], [8, 'Wavy hair'], [9, 'Side parting'],
    [10, 'Bob'], [11, 'Pixie cut'], [12, 'Undercut'], [17, 'Quiff'], [15, 'Messy hair'], [13, 'Afro'], [19, 'Locs'], [18, 'Half-up bun'], [14, 'Two bunches'], [20, 'Mohawk'], [16, 'Bald']];
  const GLASSES = [[0, 'None'], [1, 'Dark frames'], [2, 'Gold frames'], [3, 'Round spectacles'], [6, 'Half frames'], [5, 'Cat-eye glasses'], [4, 'Sunglasses']];
  const BEARDS = [[0, 'None'], [1, 'Stubble'], [2, 'Moustache'], [3, 'Full beard'], [4, 'Goatee'], [5, 'Long beard']];
  const HATS = [[0, 'None'], [1, 'Songkok'], [2, 'Kopiah (white cap)'], [3, 'Cap'], [4, 'Turban'], [5, 'Beanie'], [6, 'Straw hat'], [10, 'Bucket hat'], [7, 'Beret'], [8, 'Headband'], [9, 'Flower in the hair']];
  // Choices of the drawn (2.5D) people only: js/render/iso-looks.js. The old pixel people do not offer them.
  const FACES = [[0, 'By chance'], [1, 'Oval face'], [2, 'Round face'], [3, 'Square face'], [4, 'Heart-shaped face'], [5, 'Long face']], EARS = [[0, 'None'], [1, 'Ear studs'], [2, 'Hoop earrings'], [3, 'Drop earrings']];
  const NECKS = [[0, 'None'], [1, 'Gold chain'], [2, 'Pearl necklace'], [3, 'Neck scarf'], [4, 'Bow tie'], [5, 'Headphones']], MARKS = [[0, 'None'], [1, 'Freckles'], [2, 'Beauty spot'], [3, 'Plaster'], [4, 'Rosy cheeks']];
  const T = (k, p) => LES.I18n.t(k, p), G = s => LES.I18n.g(s), t = (k, p) => esc(T(k, p)); // PL-17: option and slider labels go through the glossary
  const slider = (id, label, v, max) => `<label class="cast-sl"><span>${esc(G(label))}</span><input type="range" id="${id}" min="0" max="${max}" step="${max > 10 ? 1 : 0.1}" value="${v}"><b id="${id}-v">${v}</b></label>`;
  const sel = (id, opts, v) => `<select id="${id}">${opts.map(([k, l]) => `<option value="${esc(String(k))}" ${String(k) === String(v) ? 'selected' : ''}>${esc(G(l))}</option>`).join('')}</select>`;
  const colour = (id, v) => `<input type="color" id="${id}" value="${v}">`;

  // back(spec | null): called instead of closing (the setup screen reopens itself).
  UI.openCastCreator = function (idx, back) {
    const roster = load(), spec = idx >= 0 && roster[idx] ? JSON.parse(JSON.stringify(roster[idx])) : Object.assign(LES.Cast.blank(), { id: uid() });
    const others = roster.filter(o => o.id !== spec.id);
    const card = $('modal-card');
    card.classList.add('wide', 'cast-card'); card.scrollTop = 0; // (cast-card: the title and buttons stay in view, overnight report)
    const f = (k, html) => `<div class="field"><label>${t(`ca.${k}`)}</label>${html}</div>`, lk = (k, html) => `<label>${t(`ca.${k}`)} ${html}</label>`;
    card.innerHTML = `<h1>${t(idx >= 0 ? 'ca.edit' : 'ca.create')}</h1><p class="lead">${t('ca.lead')}</p>
      <div class="cast-grid">
        <div class="card"><h3>${t('ca.who')}</h3><div class="form-grid">
          ${f('first', `<input id="c-first" type="text" maxlength="30" value="${esc(spec.first)}">`)}
          ${f('last', `<input id="c-last" type="text" maxlength="30" value="${esc(spec.last)}">`)}
          ${f('sex', sel('c-sex', [['F', 'Female'], ['M', 'Male']], spec.sex))}
          ${f('age', `<input id="c-age" type="number" min="0" max="90" value="${esc(String(spec.age))}">`)}
          ${f('eth', sel('c-eth', C.ETHNICITIES.map(e => [e, C.ETHNIC_NAMES[e]]), spec.eth))}
          ${f('rel', sel('c-rel', RELS, spec.rel))}
          ${f('qual', sel('c-qual', LES.Cast.QUALS, spec.qual))}
          ${f('strat', sel('c-strat', C.STRATEGIES.map(s => [s, C.STRATEGY_NAMES[s]]), spec.strategy))}
          ${f('cash', `<input id="c-cash" type="number" min="0" max="1000000000" value="${spec.cash}">`)}
        </div></div>
        <div class="card"><h3>${t('ca.abilities')} <small class="muted">0-10</small></h3>${C.ATTR_NAMES.map((n, i) => slider(`c-a${i}`, n, spec.att[i], 10)).join('')}
          <h3 style="margin-top:8px">${t('pn.personality')} <small class="muted">0-100</small></h3>${C.PERS.map(k => slider(`c-p-${k}`, C.PERS_NAMES[k], spec.pers[k], 100)).join('')}${slider('c-fam', 'Wish for a family', spec.famDesire, 100)}${slider('c-relig', 'Devotion', spec.relig, 100)}</div>
        <div class="card"><h3>${t('ca.looks')}</h3><div class="cast-looks">
          ${lk('skin', colour('c-skin', spec.look.skin))}${lk('hair', colour('c-hair', spec.look.hair))}
          ${lk('shirt', colour('c-shirt', spec.look.shirt))}${lk('pants', colour('c-pants', spec.look.pants))}
          ${lk('scarf', colour('c-scarf', spec.look.scarf))}${lk('style', sel('c-style', STYLES, spec.look.style))}
          ${lk('glasses', sel('c-glasses', GLASSES, spec.look.glasses || 0))}${lk('beard', sel('c-beard', BEARDS, spec.look.beard || 0))}
          ${lk('hat', sel('c-hat', HATS, spec.look.hat || 0))}${lk('hatc', colour('c-hatc', spec.look.hatColour || '#1d3557'))}
          <span>${lk('face', sel('c-face', FACES, spec.look.face || 0))}${lk('ear', sel('c-ear', EARS, spec.look.ear || 0))}${lk('neck', sel('c-neck', NECKS, spec.look.neck || 0))}${lk('mark', sel('c-mark', MARKS, spec.look.mark || 0))}</span></div></div>
        <div class="card"><h3>${t('pn.family')} <small class="muted">${t('ca.withinCast')}</small></h3><div class="form-grid">
          <div class="field"><label>${t('ca.partner')}</label>${sel('c-partner', [['', 'None'], ...others.map(o => [o.id, `${o.first} ${o.last} (${T(o.sex === 'M' ? 'ca.man' : 'ca.woman', { age: o.age })})`])], spec.partner)}<div class="help">${t('ca.partnerHelp')}</div></div>
          <div class="field"><label>${t('ca.parent')}</label>${sel('c-par1', [['', 'None'], ...others.map(o => [o.id, `${o.first} ${o.last} (${o.age})`])], spec.parents[0] || '')}</div>
          <div class="field"><label>${t('ca.parent2')}</label>${sel('c-par2', [['', 'None'], ...others.map(o => [o.id, `${o.first} ${o.last} (${o.age})`])], spec.parents[1] || '')}<div class="help">${t('ca.parentHelp')}</div></div>
        </div><div class="msgs" id="c-msgs"></div></div>
      </div>
      <div class="modal-actions"><button class="ghost" id="c-random">🎲 ${t('ca.random')}</button><span class="spacer"></span><button class="ghost" id="c-cancel">${t('ui.cancel')}</button><button class="ghost" id="c-save">${t('ca.save')}</button>${back ? '' : `<button class="primary" id="c-add">${t('ca.add')}</button>`}</div>`;
    $('modal').classList.remove('hidden');
    const read = () => ({
      first: $('c-first').value.trim() || 'Nameless', last: $('c-last').value.trim(), sex: $('c-sex').value, age: Number($('c-age').value) || 25, eth: $('c-eth').value, rel: $('c-rel').value,
      relig: Number($('c-relig').value), qual: $('c-qual').value, strategy: $('c-strat').value, cash: Math.max(0, Number($('c-cash').value) || 0),
      att: C.ATTR.map((_, i) => Number($(`c-a${i}`).value)), pers: Object.fromEntries(C.PERS.map(k => [k, Number($(`c-p-${k}`).value)])), famDesire: Number($('c-fam').value),
      look: Object.assign({}, spec.look, { skin: $('c-skin').value, hair: $('c-hair').value, shirt: $('c-shirt').value, pants: $('c-pants').value, scarf: $('c-scarf').value, style: Number($('c-style').value),
        glasses: Number($('c-glasses').value), beard: Number($('c-beard').value), hat: Number($('c-hat').value), hatColour: $('c-hatc').value }, Object.fromEntries(['face', 'ear', 'neck', 'mark'].map(k => [k, Number($(`c-${k}`).value) || undefined]))),
      id: spec.id, partner: $('c-partner').value, parents: [...new Set([$('c-par1').value, $('c-par2').value].filter(Boolean))],
    });
    // Friendly checks on the family links (the engine also ignores impossible ones).
    const problems = s => {
      const out = [], o = id => others.find(x => x.id === id), pt = o(s.partner);
      if (pt && pt.sex === s.sex) out.push(T('ca.p.partner'));
      if (s.age < 18 && !s.parents.some(id => o(id) && o(id).age >= Math.max(18, s.age + 12))) out.push(T('ca.p.minor'));
      return out;
    };
    const preview = () => {
      if (!$('c-first')) { card.oninput = card.onchange = null; return; } // (another window stands on the shared card now: a tick in the album came here and failed)
      const s = read(); // (the person in the mirror: js/ui/character-room.js)
      for (const el of card.querySelectorAll('.cast-sl input')) $(`${el.id}-v`).textContent = el.value;
      $('c-msgs').innerHTML = problems(s).map(t => `<div class="msg warn">⚠️ ${esc(t)}</div>`).join('');
    };
    card.oninput = preview; card.onchange = preview; preview();
    // Saving keeps partner links two-way (and drops a partner's old link).
    const store = () => {
      const list = load(), s = read();
      for (const o of list) { if (o.id !== s.id && o.partner === s.id && o.id !== s.partner) o.partner = ''; if (o.id === s.partner) o.partner = s.id; }
      const i = list.findIndex(o => o.id === s.id);
      if (i >= 0) list[i] = s; else list.push(s);
      save(list); return s;
    };
    if (back) {
      $('c-cancel').onclick = () => back(null);
      $('c-save').onclick = () => back(store());
    } else {
      $('c-cancel').onclick = () => $('modal').classList.add('hidden');
      $('c-save').onclick = () => { store(); $('modal').classList.add('hidden'); UI.renderLeaders(true); };
      $('c-add').onclick = () => { const s = store(); $('modal').classList.add('hidden'); UI.addCast(s); };
    }
    $('c-random').onclick = () => {
      const r = () => Math.random();
      for (let i = 0; i < 6; i++) $(`c-a${i}`).value = (2 + r() * 8).toFixed(1);
      for (const k of C.PERS) $(`c-p-${k}`).value = Math.round(r() * 100);
      $('c-fam').value = Math.round(r() * 100); $('c-age').value = 18 + Math.floor(r() * 40);
      const eth = C.ETHNICITIES[Math.floor(r() * C.ETHNICITIES.length)], sex = r() < 0.5 ? 'M' : 'F', N = C.NAMES_ALL[eth];
      $('c-eth').value = eth; $('c-sex').value = sex; $('c-first').value = N[sex][Math.floor(r() * N[sex].length)]; $('c-last').value = N.last[Math.floor(r() * N.last.length)];
      $('c-skin').value = C.SKIN[eth][Math.floor(r() * C.SKIN[eth].length)];
      preview();
    };
  };

  // Add someone with their household (partner, children, parents from your cast); the
  // arrival is recorded so a replay brings them on the same day.
  UI.addCast = function (spec) {
    const app = UI.app, w = app.world;
    if (!w || w.ended) return;
    const group = LES.Cast.householdOf(load(), load().find(o => o.id === spec.id) || spec);
    try {
      const people = LES.Cast.arrive(w, group), p = people[group.findIndex(o => o.id === spec.id)] || people[0];
      app.select(p.id, true);
      UI.toast(`★ ${esc(T(people.length > 1 ? 'ca.arrivedWith' : 'ca.arrived', { name: P.name(p), town: LES.townName(w), n: people.length - 1, count: people.length - 1 }))}`);
    } catch (e) { console.error(e); UI.toast(t('ca.couldNot', { name: U.esc(spec.first), msg: U.esc(e.message) })); }
    UI.renderLeaders(true);
  };

  // ---- Alerts: life events of your cast as toasts (and sounds, if sound is on) ----
  // Major events by default: anything the town feed would show, and every career, education,
  // goal, move and death; "Everything" adds the small ones; "Off" mutes them.
  const ALERT_KEY = 'les-cast-alerts', MAJOR = new Set(['career', 'edu', 'goal', 'death', 'migration', 'family', 'biz', 'crime']);
  UI.castAlertLevel = () => { try { return localStorage.getItem(ALERT_KEY) || 'major'; } catch (e) { return 'major'; } };
  const seen = new WeakMap(), castOf = new WeakMap(); // person -> last entry announced; world -> its cast
  UI.castAlerts = function (app) {
    const w = app.world, level = UI.castAlertLevel();
    let c = castOf.get(w);
    if (!c || c.n !== w.people.length) castOf.set(w, c = { n: w.people.length, list: w.people.filter(p => p.custom) });
    const SP = LES.Spectator; if (SP) SP.sync(w); // (people you bookmarked are followed like your cast; of a bookmarked family, the person)
    const cast = SP && SP.marks.length ? c.list.concat(SP.marks.map(m => w.people[m.id]).filter(p => p && !p.custom)) : c.list;
    let shown = 0;
    for (const p of cast) {
      const log = p.log, last = log[log.length - 1], prev = seen.get(p);
      seen.set(p, last);
      if (prev === undefined || prev === last || level === 'off') continue; // first look: nothing is news
      let i = log.length - 1;
      while (i > 0 && log[i - 1] !== prev && log.length - i < 6) i--;
      for (; i < log.length; i++) {
        const e = log[i];
        if (level === 'major' && !(e.imp >= 1 || (MAJOR.has(e.cat) && !/^New life goal|^Application|rejected$/.test(e.text)))) continue;
        if (shown++ < 3) UI.toast(`★ <b>${esc(P.name(p))}</b> — ${esc(LES.I18n.render(e.text))}`, U.fmtDate(e.day), p.id, e.cat === 'death');
        if (p.id !== app.selected) LES.Audio.onEvent(Object.assign({ pid: p.id }, e), app, true, true);
      }
    }
  };

  // The "★ My cast" list: the saved roster (add, edit, remove, export, import) and the cast
  // members living in this town, with what they are doing now.
  UI.renderCast = function (force) {
    const app = UI.app, w = app.world, roster = load(), el = $('lb-list');
    if (!force && el.contains(document.activeElement)) return;
    const live = w.people.filter(p => p.custom);
    const status = p => (!p.alive ? T('ca.s.died', { age: Math.floor(P.age(w, p)) }) : p.away ? T('ca.s.away') : p.inst ? T('ca.s.inst') : p.job ? G(LES.Labour.title(p.job)) : p.manages >= 0 ? T('ca.s.runs', { biz: w.biz[p.manages].name }) : p.retired ? T('ca.s.retired') : p.enrol ? T('ca.s.studying') : T('ca.s.looking'));
    // Your cast's story so far (Dec 2026, evening retest "Add 9"): their families, their wealth together and their latest
    // big moments, one card above the list.
    const desc = new Set(); for (const p of live) for (const c of p.children) { desc.add(c); const k = w.people[c]; if (k) for (const g of k.children) desc.add(g); }
    const descAlive = [...desc].filter(id => w.people[id] && w.people[id].alive && !w.people[id].custom).length, worth = live.filter(p => p.alive).reduce((s, p) => s + p.nw, 0);
    const big = live.flatMap(p => p.log.filter(e => e.imp >= 1).map(e => ({ p, e }))).sort((a, b) => b.e.day - a.e.day).slice(0, 5);
    const story = live.length ? `<div class="card cast-story"><h3>📖 ${t('ca.story')}</h3><p class="note">${t('ca.storyLine', { n: live.length, desc: descAlive, worth: U.fmtMoney(worth) })}</p>${big.length ? `<ul class="list-plain">${big.map(({ p, e }) => `<li data-pid="${p.id}" class="clickable"><span><b>${esc(P.name(p))}</b> ${esc(LES.I18n.render(e.text))}</span><span class="muted">${esc(U.fmtDate(e.day))}</span></li>`).join('')}</ul>` : ''}</div>` : '';
    el.innerHTML = `${story}<div class="card"><h3>${t('ca.inTown', { town: LES.townName(w) })}</h3>
      <div class="cast-alerts">${t('ca.alerts')} ${sel('cast-alert', [['major', 'Major events'], ['all', 'Everything'], ['off', 'Off']], UI.castAlertLevel())}</div>
      ${live.length ? live.map(p => `<div class="lb-row ${p.id === app.selected ? 'sel' : ''}" data-pid="${p.id}" role="button" tabindex="0"><span class="rank">★</span><span class="dot" style="background:${C.STRATEGY_COLORS[p.strategy]}"></span>
        <span><div class="nm">${esc(P.name(p))}${p.alive ? '' : ' <span class="muted">†</span>'}</div><div class="sub">${t('pl.yrs', { age: Math.floor(P.age(w, p)) })} · ${esc(status(p))} · 😊 ${Math.round(p.happy)} · ❤️ ${Math.round(p.health)}</div></span><span class="val">${U.fmtMoney(p.nw)}</span></div>`).join('') : `<p class="note">${t('ca.nobody')}</p>`}
      </div>
      <div class="card"><h3>${t('ca.saved')} <small class="muted">${t('ca.kept')}</small></h3>
        ${roster.length ? `<ul class="list-plain">${roster.map((s, i) => `<li><span><b>${esc(s.first)} ${esc(s.last)}</b> <span class="muted">${esc(String(s.age))} · ${esc(G(C.ETHNIC_NAMES[s.eth] || s.eth))} · ${esc(G(C.STRATEGY_NAMES[s.strategy] || ''))}</span></span><span><button class="ghost" data-cast="add" data-i="${i}">${t('ca.addTown')}</button> <button class="ghost" data-cast="edit" data-i="${i}">${t('ca.editBtn')}</button> <button class="ghost" data-cast="del" data-i="${i}" title="${t('ca.remove')}">✕</button></span></li>`).join('')}</ul>` : `<p class="note">${t('ca.noSaved')}</p>`}
        <div class="modal-actions"><button class="primary" data-cast="new">＋ ${t('ca.create')}</button><span class="spacer"></span><button class="ghost" data-cast="export">${t('ca.export')}</button><button class="ghost" data-cast="import">${t('ca.import')}</button><input type="file" id="cast-file" accept=".json,application/json" hidden></div>
        <div class="note">${t('ca.note')}</div></div>`;
    el.onchange = e => { if (e.target.id === 'cast-alert') { LES.Store.set(ALERT_KEY, e.target.value); } };
    el.onclick = e => {
      const b = e.target.closest('[data-cast]');
      if (!b) return;
      e.stopPropagation();
      const i = Number(b.dataset.i), list = load();
      if (b.dataset.cast === 'new') UI.openCastCreator(-1);
      else if (b.dataset.cast === 'edit') UI.openCastCreator(i);
      else if (b.dataset.cast === 'add' && list[i]) UI.addCast(list[i]);
      else if (b.dataset.cast === 'del' && list[i]) { const s = list[i]; LES.Rescue.ask({ title: T('ca.remove'), body: T('su.c.del.ask', { name: `${s.first} ${s.last}` }), buttons: [['', T('ui.cancel'), 'primary'], ['yes', T('ca.remove')]] }).then(a => { if (a === 'yes') { UI.castDelete(s.id); UI.renderCast(true); } }); }
      else if (b.dataset.cast === 'export') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(list, null, 1)], { type: 'application/json' })); a.download = 'my-cast.json'; a.click(); }
      else if (b.dataset.cast === 'import') { const f = $('cast-file'); f.onchange = async () => { try { const r = await UI.castImport(f.files[0]); if (r.msg) UI.toast(esc(r.msg)); if (r.added) UI.renderCast(true); } catch (err) { LES.Rescue.notice(err.friendly ? err.message : T('ca.badFile')); } }; f.click(); }
    };
  };
})(globalThis.LES = globalThis.LES || {});
