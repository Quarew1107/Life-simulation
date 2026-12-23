// "New world" dialog, in three steps, with a picture of the coming town beside them (Dec 2026, like the appearance page:
// pictures to click instead of lists; the drawings are in js/render/setup-art.js):
//   1. How to play: watch a town, or live one life (a face for every age).
//   2. The world: the country, then today's rules or one of the what-if scenarios.
//   3. Your town, on four small tabs: the town (size, name, years, seed), money and crime, my people, advanced.
// The lists behind the pictures (select elements) stay in the form, so reading the form did not change.
// Live validation shows blockers and warnings. Picking a card fills the settings it needs;
// editing a base rule afterwards switches the rules to Custom.
(function (LES) {
  'use strict';
  const U = LES.U, C = LES.C, esc = U.esc;
  const T = (k, p) => LES.I18n.t(k, p), G = s => LES.I18n.g(s); // PL-17: data names through the glossary
  const localTerms = txt => LES.localTerms(txt); // (js/sim/scenarios.js)
  const FTL = (key, en) => (LES.I18n.lang() === 'en' ? LES.Countries.fill(en) : T(key, { goal: LES.Countries.fill('{goal}') }));
  const $ = id => document.getElementById(id);

  // The cards: two base worlds, then the scenarios (built on Malaysia today).
  function cards() {
    const SC = LES.Scenarios, F = LES.Countries.fill, K = LES.Countries;
    // English: filled as before. Another language: its own text, with the country's name in that language (PL-17).
    const FT = (key, en) => (LES.I18n.lang() === 'en' ? F(en) : T(key, { country: G(K.pack.name), adj: G(K.pack.adj), goal: F('{goal}') }));
    return [
      { key: 'national', scenario: 'none', preset: 'national', name: LES.PRESETS.national.name, icon: 'flag', short: FT('su.nat.short', 'A town of strangers in today\'s {country}, calibrated to official data.'),
        desc: LES.Gov && LES.Gov.appointed() ? FT('su.nat.descA', '{adj} prices, wages, taxes, family life, religion, crime and an appointed city government. Start here if this is your first world.') : FT('su.nat.descE', '{adj} prices, wages, taxes, family life, religion, crime and an elected town government. Start here if this is your first world.'), watch: [FT('su.nat.w1', 'Who reaches {goal}, and why'), 'How class, education and luck shape lives across generations', LES.Gov && LES.Gov.appointed() ? 'Appointed leaders, laws and what they change' : 'Elections, laws and what they change'] },
      ...SC.LIST.map(s => ({ key: s.id, scenario: s.id, preset: 'national', name: s.name, icon: s.icon, short: s.short, desc: s.desc, watch: s.watch, cfg: s.cfg })),
      { key: 'classic', scenario: 'none', preset: 'classic', name: 'Classic rules', icon: 'book-open', short: 'The original engine: harsh rules, no society, crime or government.',
        desc: 'No welfare, a higher birth rate and longer lives, a grid town, three ethnic groups, and none of the newer systems. For comparing with the original design.', watch: ['Survival without a safety net', FT('su.cl.w2', 'The original {goal} race')] },
    ];
  }

  function readForm(base) {
    const cfg = Object.assign({}, base);
    for (const m of LES.SETTINGS_META) {
      const el = $(`set-${m.key}`);
      if (!el) continue;
      if (m.type === 'int' || m.type === 'num') cfg[m.key] = el.value.trim() === '' ? NaN : Number(el.value);
      else cfg[m.key] = el.value;
    }
    // My cast as founders (ticked people, each with a town in a region).
    if ($('set-cast')) {
      const towns = Math.max(1, Number(cfg.towns) || 1), roster = LES.UI.castRoster();
      cfg.cast = [...document.querySelectorAll('#set-cast input[type=checkbox]:checked')].map(el => {
        const s = roster.find(o => o.id === el.dataset.id), t = $(`set-cast-town-${el.dataset.id}`);
        return s && Object.assign(JSON.parse(JSON.stringify(s)), { town: Math.min(towns - 1, t ? Number(t.value) : 0) });
      }).filter(Boolean);
    }
    if ($('set-cast-again') && !$('set-cast-again').checked) cfg.castArrivals = [];
    // Play a Life (off unless ticked): who you play. Playing your own character makes them a founder.
    if ($('set-play')) {
      delete cfg.play; delete cfg.playStage; delete cfg.playCast;
      if ($('set-play').checked) {
        const who = (document.querySelector('input[name=set-play-who]:checked') || {}).value || 'random', id = ($('set-play-cast') || {}).value;
        cfg.play = who === 'cast' && id ? 'cast' : 'random';
        if (cfg.play === 'random') cfg.playStage = $('set-play-stage').value;
        else {
          cfg.playCast = id;
          const roster = LES.UI.castRoster ? LES.UI.castRoster() : [], spec = roster.find(o => o.id === id), have = new Set((cfg.cast || []).map(o => o.id));
          if (spec && !have.has(id)) cfg.cast = (cfg.cast || []).concat(LES.Cast.householdOf(roster, spec).filter(o => !have.has(o.id)).map(o => Object.assign(JSON.parse(JSON.stringify(o)), { town: 0 })));
        }
      }
    }
    return cfg;
  }

  const STAGE_AGE = { newborn: 0, baby: 2, child: 8, teen: 15, adult: 30, senior: 70 }; // the face on each age picture
  // Play a Life: the switch (off by default) and who to play.
  function playCard(base) {
    const on = LES.Player.on(base), cast = base.play === 'cast', roster = LES.UI.castRoster ? LES.UI.castRoster() : [];
    const stages = ['any', 'newborn', 'baby', 'child', 'teen', 'adult', 'senior'];
    return `<div class="play-card${on ? ' on' : ''}" id="play-card">
      <label class="play-toggle"><input type="checkbox" id="set-play" ${on ? 'checked' : ''}>
        <span class="play-switch" aria-hidden="true"></span>
        <span class="play-title">🎮 ${esc(T('play.title'))}</span><span class="play-new">${esc(T('play.new'))}</span></label>
      <p class="play-tag">${esc(T('play.tagline'))}</p>
      <div class="play-opts" id="play-opts" ${on ? '' : 'hidden'}>
        <label class="play-who"><input type="radio" name="set-play-who" value="random" ${cast ? '' : 'checked'}> <b>${esc(T('play.random'))}</b> <span class="muted">${esc(T('play.randomHelp'))}</span></label>
        <div class="play-sub" id="play-random" ${cast ? 'hidden' : ''}><label for="set-play-stage">${esc(T('play.stage'))}</label>
          <select id="set-play-stage"${LES.SetupArt ? ' hidden' : ''}>${stages.map(k => `<option value="${k}" ${(base.playStage || 'any') === k ? 'selected' : ''}>${esc(T(`play.stage.${k}`))}</option>`).join('')}</select>
          ${LES.SetupArt ? `<div class="set-picks p-stage" role="radiogroup" aria-label="${esc(T('play.stage'))}" data-for="set-play-stage">${stages.map(k => split(k, T(`play.stage.${k}`))).map(([k, name, sub]) => `<button type="button" class="set-pick" role="radio" data-v="${k}">${k === 'any' ? `<span class="set-sign">${LES.SetupArt.sign('dice')}</span>` : `<canvas data-art="stage" data-v="${k}" aria-hidden="true"></canvas>`}<b>${esc(name)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`).join('')}</div>` : ''}</div>
        <label class="play-who"><input type="radio" name="set-play-who" value="cast" ${cast ? 'checked' : ''}> <b>${esc(T('play.cast'))}</b> <span class="muted">${esc(T('play.castHelp'))}</span></label>
        <div class="play-sub" id="play-cast" ${cast ? '' : 'hidden'}>
          ${roster.length ? `<select id="set-play-cast" aria-label="${esc(T('play.cast'))}">${roster.map(o => `<option value="${esc(o.id)}" ${base.playCast === o.id ? 'selected' : ''}>${esc(`${o.first} ${o.last}`)} · ${o.age}</option>`).join('')}</select>` : `<span class="muted">${esc(T('play.noCast'))}</span>`}
          <button type="button" class="ghost" id="set-play-create">${esc(T('play.create'))}</button></div>
        <p class="note">${esc(T('play.preview'))}</p>
      </div>
    </div>`;
  }

  // "★ My cast as founders" (only when you have saved people): tick people to start the
  // town with them; ticking someone ticks their whole household.
  function castPicker(base) {
    const roster = LES.UI.castRoster ? LES.UI.castRoster() : [], again = (base.castArrivals || []).reduce((n, a) => n + a.specs.length, 0);
    const on = new Set((base.cast || []).map(s => s.id)), town = id => ((base.cast || []).find(s => s.id === id) || {}).town || 0;
    const rows = roster.map(s => {
      const fam = LES.Cast.householdOf(roster, s).filter(o => o !== s).map(o => o.first);
      return `<label class="cast-pick"><input type="checkbox" data-id="${esc(s.id)}" ${on.has(s.id) ? 'checked' : ''}> <b>${esc(s.first)} ${esc(s.last)}</b> <span class="muted">${Number(s.age) || 0} · ${esc(G(C.ETHNIC_NAMES[s.eth] || s.eth))}${fam.length ? ` · ${esc(T('su.c.with', { names: fam.join(', ') }))}` : ''}</span>
        <select id="set-cast-town-${esc(s.id)}" class="cast-town" title="${esc(T('su.c.town.tip'))}">${[0, 1, 2].map(i => `<option value="${i}" ${town(s.id) === i ? 'selected' : ''}>${esc(T('su.c.town', { n: i + 1 }))}</option>`).join('')}</select>
        <button type="button" class="ghost small cast-del" data-del="${esc(s.id)}" title="${esc(T('su.c.del.tip', { name: `${s.first} ${s.last}` }))}" aria-label="${esc(T('su.c.del.tip', { name: `${s.first} ${s.last}` }))}">✕</button></label>`;
    }).join('');
    return `<details class="set-cast" ${on.size || !roster.length ? 'open' : ''}><summary>★ ${esc(T('su.c.title'))} <b id="set-cast-sum">${esc(on.size ? T('su.c.chosen', { n: on.size }) : T('su.c.none'))}</b></summary>
      <div id="set-cast">${rows || `<p class="note">${esc(T('su.c.empty'))}</p>`}</div>
      <div class="modal-actions" style="justify-content:flex-start"><button type="button" class="ghost" id="set-cast-new">＋ ${esc(T('ca.create'))}</button></div>
      ${again ? `<label class="cast-pick"><input type="checkbox" id="set-cast-again" checked> ${esc(T('su.c.again', { count: again }))}</label>` : ''}
      <p class="note">${esc(T('su.c.note'))}</p></details>`;
  }

  // Pictures to click for a list: the list itself stays in the form, hidden. draw = what each picture shows.
  const PICS = { country: 'home', wealthDist: 'sign', economy: 'sign', crime: 'sign' };
  const LAWLESS = ['off', 'realistic', 'lively', 'lawless']; // the crime pictures go from calm to wild
  const split = (v, t) => { const c = /^(.*?)\s*[(（](.*)[)）]\s*$/.exec(t); return c ? [v, c[1], c[2]] : [v, t]; }; // words in brackets go on a second, smaller line
  function picks(id, options, kind, label, cls) {
    if (id === 'set-crime') options = options.slice().sort((a, b) => LAWLESS.indexOf(a[0]) - LAWLESS.indexOf(b[0]));
    return `<div class="set-picks ${cls || ''}" role="radiogroup" aria-label="${esc(label)}" data-for="${id}">${options.map(([v, l, sub]) => `<button type="button" class="set-pick" role="radio" aria-checked="false" data-v="${esc(v)}">${kind === 'sign' ? `<span class="set-sign">${LES.SetupArt ? LES.SetupArt.sign(id.replace(/^set-/, ''), v) : ''}</span>` : `<canvas data-art="${kind}" data-v="${esc(v)}" aria-hidden="true"></canvas>`}<b>${esc(l)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`).join('')}</div>`;
  }
  const SIZE_FOUNDERS = { kampung: 40, pekan: 150, bandar: 500, bandaraya: 1200, metropolis: 3000 }; // what a click on a size picture fills in

  function field(m, v) {
    let input;
    if (m.hidden) return `<input type="hidden" id="set-${m.key}" value="${esc(v)}">`;
    if (m.type === 'select') input = `<select id="set-${m.key}">${m.options.map(([k, l]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${esc(G(l))}</option>`).join('')}</select>`;
    else if (m.type === 'int' || m.type === 'num') input = `<input id="set-${m.key}" type="number" step="${m.step || 1}" min="${m.min}" max="${m.max}" value="${v}">`;
    else if (m.key === 'seed') input = `<div class="seed-row"><input id="set-${m.key}" type="text" maxlength="40" value="${esc(v)}"><button class="ghost" id="set-random" type="button" title="${esc(G('Pick a random seed'))}">🎲</button></div>`;
    else input = `<input id="set-${m.key}" type="text" maxlength="40" value="${esc(v)}"${m.key === 'townName' ? ` placeholder="${esc(C.TOWN_NAME)}"` : ''}>`;
    if (PICS[m.key] && LES.SetupArt) return `<div class="field set-pic-field" data-key="${m.key}"><b class="set-label">${esc(G(m.label))}</b>${input.replace('<select ', '<select hidden ')}${picks(`set-${m.key}`, m.options.map(([k, l]) => (m.key === 'country' ? [k, G(l)] : split(k, G(l)))), PICS[m.key], G(m.label), `p-${m.key}`)}${m.help ? `<div class="help">${esc(G(m.help))}</div>` : ''}</div>`;
    return `<div class="field" data-key="${m.key}"${m.showIf ? ' data-showif="1"' : ''}><label for="set-${m.key}">${esc(G(m.label))}</label>${input}${m.help ? `<div class="help">${esc(G(m.help))}</div>` : ''}</div>`;
  }

  let step = 1, tab = 'town'; // the setup page shown (1 how to play, 2 the world, 3 your town) and the tab of page 3
  LES.Setup = {
    // over: settings to show instead of the last world's (used when the country changes).
    open(app, first, over) {
      this.boot = !!first; // the setup shown at page load: Esc does not close it (evening retest 3.1)
      const base = Object.assign({}, LES.DEFAULTS, app.lastCfg || {}, over || {});
      if (over && !over.play) for (const k of ['play', 'playStage', 'playCast']) delete base[k]; // "Watch a town" was chosen: the last game's Play a Life does not come back
      LES.Countries.ensure(base); // labels, prices and names of the chosen country
      const card = $('modal-card'), META = LES.SETTINGS_META, CARDS = cards();
      card.onclick = null;
      card.classList.remove('wide');
      card.classList.add('setup');
      LES.UI.bursaOpen = false;
      const F = LES.Countries.fill;
      let chosen = base.scenario && base.scenario !== 'none' ? base.scenario : (LES.presetOf(base) === 'classic' ? 'classic' : 'national');
      const adv = META.filter(m => !m.essential && m.group !== 'Scenario');
      // Three short steps, one page each (Dec 2026 redesign): how to play, the world, your town. Every field stays in
      // the form on every page, so reading the form is unchanged; a language or country change keeps the step.
      if (!over) { step = 1; tab = 'town'; }
      const M = key => field(META.find(m => m.key === key), base[key]), TABS = ['town', 'life', 'people', 'more'];
      const playOn = LES.Player.on(base);
      card.innerHTML = `
        <div class="set-head"><h1>${esc(first ? T('app.title') : T('setup.newWorld'))}</h1>
          <label class="set-lang" title="${esc(T('setup.langNote'))}">🌐 <select id="set-lang" aria-label="${esc(T('common.language'))}">${LES.I18n.LANGS.map(([k, l]) => `<option value="${k}"${k === LES.I18n.lang() ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label></div>
        <ol class="set-steps">${['setup.step1', 'setup.step2', 'setup.step3'].map((k, i) => `<li data-p="${i + 1}"><i>${i + 1}</i> ${esc(T(k))}</li>`).join('')}</ol>
        <div class="set-body">
        <div class="set-left"><aside class="set-side" id="set-side"><canvas id="set-town-pic" aria-hidden="true"></canvas><div class="set-sum" id="set-sum" aria-live="polite"></div></aside>
        <div class="msgs" id="set-msgs"></div></div>
        <div class="set-main">
        <section class="set-page" data-p="1">
          <p class="lead">${first
            ? esc(FTL('su.lead', 'A town of strangers, each born different, each chasing {goal}. Pick a world, set up your town, then watch who makes it, and why.'))
            : esc(T('setup.replace'))}</p>
          <h2 class="set-q">${esc(T('setup.s1'))}</h2>
          <div class="how-grid" role="radiogroup" aria-label="${esc(T('setup.step1'))}">
            <button type="button" class="how-card watch${playOn ? '' : ' on'}" role="radio" aria-checked="${!playOn}" data-how="watch"><canvas data-art="watch" aria-hidden="true"></canvas><b>${esc(T('setup.watch.t'))}</b><span class="d">${esc(T('setup.watch.d', { goal: LES.Countries.fill('{goal}') }))}</span></button>
            <button type="button" class="how-card play${playOn ? ' on' : ''}" role="radio" aria-checked="${playOn}" data-how="play"><span class="how-faces" aria-hidden="true">${[8, 27, 70].map(a => `<canvas data-art="face" data-age="${a}"></canvas>`).join('')}</span><b>${esc(T('play.title'))} <span class="play-new">${esc(T('play.new'))}</span></b><span class="d">${esc(T('play.tagline'))}</span></button>
          </div>
          ${playCard(base)}
        </section>
        <section class="set-page" data-p="2">
          <h2 class="set-q">${esc(T('setup.chooseWorld'))}</h2>
          ${M('country')}
          <b class="set-label">${esc(T('su.rules'))}</b>
          <div class="scn-grid" role="radiogroup" aria-label="${esc(G('World'))}">${CARDS.map(c => `<button type="button" class="scn-card${c.key === 'classic' ? ' mini' : ''}" role="radio" data-card="${c.key}" title="${esc(G(c.short))}">${LES.icon(c.icon, 26)}<b>${esc(G(c.name))}</b></button>`).join('')}</div>
          <div class="scn-detail" id="scn-detail"></div>
          ${META.filter(m => m.hidden).map(m => field(m, base[m.key])).join('')}
        </section>
        <section class="set-page" data-p="3">
          <h2 class="set-q">${esc(T('setup.yourTown'))}</h2>
          <div class="set-tabs" role="tablist">${TABS.map(k => `<button type="button" role="tab" id="set-tab-${k}" data-tab="${k}" aria-controls="set-pane-${k}">${esc(k === 'more' ? T('setup.advanced') : T(`su.tab.${k}`))}</button>`).join('')}</div>
          <div class="set-pane" id="set-pane-town" role="tabpanel" data-tab="town">
            <b class="set-label">${esc(T('su.size'))}</b>
            ${LES.SetupArt ? picks('set-size', LES.MAP_ORDER.map(k => [k, G(LES.MAP_SIZES[k].name), T('su.size.n', { n: SIZE_FOUNDERS[k].toLocaleString('en-US'), count: SIZE_FOUNDERS[k] })]), 'size', T('su.size'), 'p-size') : ''}
            <div class="form-grid">${['founders', 'horizonYears', 'townName', 'seed'].map(M).join('')}</div>
          </div>
          <div class="set-pane" id="set-pane-life" role="tabpanel" data-tab="life">${META.filter(m => m.essential && !['country', 'founders', 'horizonYears', 'townName', 'seed'].includes(m.key)).map(m => field(m, base[m.key])).join('')}</div>
          <div class="set-pane" id="set-pane-people" role="tabpanel" data-tab="people">${castPicker(base)}</div>
          <div class="set-pane set-adv" id="set-pane-more" role="tabpanel" data-tab="more"><p class="note">${esc(T('setup.advancedMore', { count: adv.length }))}</p>
            ${LES.SETTINGS_GROUPS.map(g => { const ms = adv.filter(m => m.group === g); return ms.length ? `<details class="set-fold"><summary>${esc(G(g))} <span class="muted">${ms.length}</span></summary><div class="form-grid">${ms.map(m => field(m, base[m.key])).join('')}</div></details>` : ''; }).join('')}
            <p class="note">${esc(G("The engine's deeper constants (decision randomness, success curves, hiring weights) stay at the values from the design documents."))}</p>
          </div>
        </section>
        </div></div>
        <div class="set-nav">
          <div class="r" style="justify-content:flex-start">
            <button class="ghost" id="set-back" type="button">${esc(T('setup.back'))}</button>
            <button class="ghost" id="set-load" type="button" title="${esc(G('Open a world saved with 💾 Save'))}">${esc(T('setup.load'))}</button>
            <input type="file" id="set-load-file" accept=".json,.gz,application/json,application/gzip" hidden>
            <button class="ghost" id="btn-sound-setup" type="button" title="${esc(G('Music & sound effects'))}">${LES.Audio.on ? `🔊 ${esc(G('Sound on'))}` : `🔇 ${esc(G('Sound off'))}`}</button>
          </div>
          <div class="r">
            ${first ? '' : `<button class="ghost" id="set-cancel" type="button">${esc(T('setup.cancel'))}</button>`}
            <span class="muted set-or" id="set-or">${esc(T('setup.or'))}</span><button class="ghost" id="set-quick" type="button">${esc(T('setup.quick'))}</button>
            <button class="primary" id="set-next" type="button">${esc(T('setup.next'))}</button>
            <button class="primary" id="set-start" type="button">${esc(T('setup.start'))}</button>
          </div>
        </div>`;
      $('modal').classList.remove('hidden');
      LES.Audio.setScene('setup');

      // Scenario options live in the detail box (kept in the form so readForm sees them).
      const optsHtml = key => META.filter(m => m.scenario === key).map(m => field(m, base[m.key])).join('');
      const renderDetail = () => {
        const c = CARDS.find(x => x.key === chosen);
        for (const el of card.querySelectorAll('.scn-card')) { const on = el.dataset.card === chosen; el.classList.toggle('on', on); el.setAttribute('aria-checked', on); }
        const keep = {};
        for (const el of $('scn-detail').querySelectorAll('select')) keep[el.id] = el.value;
        const opts = optsHtml(chosen);
        $('scn-detail').innerHTML = `<div class="scn-head">${LES.icon(c.icon, 28)}<div><b>${esc(G(c.name))}</b><p>${esc(localTerms(G(c.desc)))}</p></div></div>
          <div class="scn-cols"><div><h4>${esc(T('su.watch'))}</h4><ul>${c.watch.map(x => `<li>${esc(G(x))}</li>`).join('')}</ul></div>
          ${opts ? `<div><h4>${esc(T('su.options'))}</h4><div class="scn-opts">${opts}</div></div>` : ''}</div>
          ${c.cfg ? `<p class="note">${esc(T('su.sets', { list: Object.entries(c.cfg).map(([k, v]) => { const m = META.find(x => x.key === k); return m ? `${G(m.label)} → ${G(m.options ? (m.options.find(o => o[0] === v) || [, v])[1] : v)}` : ''; }).filter(Boolean).join(' · ') }))}</p>` : ''}`;
        for (const id in keep) if ($(id)) $(id).value = keep[id];
      };
      // A new country: its own defaults (life expectancy, leader title, term), then the form again in its words.
      // Interface language: words only; the form keeps what was typed (the world is not touched).
      $('set-lang').onchange = e => LES.I18n.set(e.target.value, () => LES.Setup.open(app, first, readForm(base)));
      const reopen = (code, extra) => {
        const cfg = Object.assign(readForm(base), LES.Countries.get(code).defaults || {}, { country: code });
        LES.Countries.use(code);
        if (LES.presetOf(cfg) !== 'custom' || extra) Object.assign(cfg, LES.PRESETS[(extra && extra.preset) || 'national'].values, extra || {});
        const c = !extra && CARDS.find(x => x.key === chosen);
        if (c && c.cfg) Object.assign(cfg, c.cfg); // keep the chosen scenario's settings
        cfg.preset = LES.presetOf(cfg);
        LES.Setup.open(app, first, cfg);
      };
      const choose = key => {
        if (key === 'classic' && $('set-country').value !== 'my') return reopen('my', Object.assign({ scenario: 'none', preset: 'classic' }, LES.PRESETS.classic.values)); // Classic rules are Malaysia only
        chosen = key;
        const c = CARDS.find(x => x.key === key);
        $('set-scenario').value = c.scenario;
        const touched = {}; // settings another scenario may have changed go back to their defaults first
        for (const x of CARDS) for (const k of Object.keys(x.cfg || {})) touched[k] = LES.DEFAULTS[k];
        const fill = Object.assign(touched, LES.PRESETS[c.preset].values, c.cfg || {});
        for (const [k, v] of Object.entries(fill)) { const el = $(`set-${k}`); if (el) el.value = v; }
        $('set-preset').value = LES.presetOf(readForm(base));
        renderDetail();
        refresh();
      };

      const refresh = () => {
        const cfgNow = readForm(base);
        for (const m of META) if (m.showIf) { const row = card.querySelector(`.field[data-key="${m.key}"]`); if (row) row.style.display = m.showIf(cfgNow) ? '' : 'none'; } // e.g. children per woman only for "A number"
        const v = LES.validateConfig(cfgNow);
        $('set-msgs').innerHTML = v.blockers.map(b => `<div class="msg block">⛔ ${esc(LES.I18n.render(b))}</div>`).join('') // (translated by sentence patterns, PL-17)
          + v.warnings.map(x => `<div class="msg warn">⚠️ ${esc(LES.I18n.render(x))}</div>`).join('');
        $('set-start').disabled = v.blockers.length > 0;
        $('set-start').style.opacity = v.blockers.length ? 0.5 : 1;
        show(cfgNow);
        return v;
      };
      // The pictures follow the form: which one is chosen, and the town beside the pages with its few facts.
      const sizeOf = cfg => (cfg.mapSize && cfg.mapSize !== 'auto' && LES.MAP_SIZES[cfg.mapSize] ? cfg.mapSize : LES.suggestMapSize(Number(cfg.founders) || 100));
      const show = cfg => {
        const size = sizeOf(cfg), cast = cfg.play === 'cast' && (LES.UI.castRoster ? LES.UI.castRoster() : []).find(o => o.id === cfg.playCast);
        for (const box of card.querySelectorAll('.set-picks')) {
          const el = $(box.dataset.for), v = box.dataset.for === 'set-size' ? size : el && el.value;
          for (const b of box.children) { const on = b.dataset.v === v; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }
        }
        const c = CARDS.find(x => x.key === chosen), num = n => (Number(n) || 0).toLocaleString('en-US');
        $('set-sum').innerHTML = `<b>${esc(cfg.townName && cfg.townName.trim() ? cfg.townName.trim() : G(C.TOWN_NAME))}</b><span>${esc(G(LES.Countries.pack.name))} · ${esc(G(LES.MAP_SIZES[size].name))}</span>
          <span>${esc(T('su.size.n', { n: num(cfg.founders), count: Number(cfg.founders) || 0 }))} · ${esc(T('su.years', { n: num(cfg.horizonYears), count: Number(cfg.horizonYears) || 0 }))}</span>
          <span class="set-chip">${LES.icon(c.icon, 16)} ${esc(G(c.name))}</span>
          <span class="set-chip">${LES.icon(cfg.play ? 'human' : 'globe', 16)} ${esc(cfg.play ? (cast ? `${cast.first} ${cast.last}` : T('play.title')) : T('setup.watch.t'))}</span>`;
        if (LES.SetupArt) LES.SetupArt.town($('set-town-pic'), 216, 176, { country: cfg.country, size, sky: true });
      };
      // The small pictures of a page are drawn when the page is opened.
      const paint = () => {
        const A = LES.SetupArt; if (!A) return; const cc = $('set-country').value;
        for (const c of card.querySelectorAll('.set-page.on canvas[data-art]')) {
          if (c.dataset.done || !c.offsetParent) continue; c.dataset.done = 1; const k = c.dataset.art;
          if (k === 'home') A.town(c, 128, 92, { country: c.dataset.v, size: 'home' });
          else if (k === 'size') A.town(c, 112, 88, { country: cc, size: c.dataset.v });
          else if (k === 'watch') A.town(c, 210, 120, { country: cc, size: 'bandar' });
          else if (k === 'face') A.face(c, 74, { country: cc, age: Number(c.dataset.age), sex: Number(c.dataset.age) === 27 ? 'M' : 'F', style: { 8: 11, 27: 5, 70: 8 }[c.dataset.age], shirt: { 8: '#FFC94D', 27: '#2EC4B6', 70: '#8E6BB8' }[c.dataset.age] });
          else if (k === 'stage') A.face(c, 50, { country: cc, age: STAGE_AGE[c.dataset.v], style: STAGE_AGE[c.dataset.v] < 3 ? 0 : 1 });
        }
      };
      // Picking base rules fills their settings; editing one of them switches the rules to Custom.
      const syncPreset = e => {
        const sel = $('set-preset');
        if (e && e.target === sel) {
          const pr = LES.PRESETS[sel.value];
          if (pr) for (const [k, v] of Object.entries(pr.values)) { const el = $(`set-${k}`); if (el) el.value = v; }
        } else if (sel) sel.value = LES.presetOf(readForm(base));
      };
      // Ticking a cast member ticks their household; town choices show only with several towns.
      const castSync = e => {
        const box = e && e.target && e.target.closest && e.target.closest('#set-cast input[type=checkbox]');
        if (box) {
          const roster = LES.UI.castRoster(), s = roster.find(o => o.id === box.dataset.id);
          for (const m of LES.Cast.householdOf(roster, s)) { const el = card.querySelector(`#set-cast input[data-id="${m.id}"]`); if (el) el.checked = box.checked; }
        }
        if ($('set-cast')) {
          const n = card.querySelectorAll('#set-cast input[type=checkbox]:checked').length, many = (Number(($('set-towns') || {}).value) || 1) > 1;
          $('set-cast-sum').textContent = n ? T('su.c.chosen', { n }) : T('su.c.none');
          for (const el of card.querySelectorAll('.cast-town')) el.hidden = !many;
        }
      };
      castSync();
      card.oninput = e => { syncPreset(e); refresh(); };
      card.onchange = e => {
        if (e.target.id === 'set-country') return reopen(e.target.value, chosen === 'classic' ? { scenario: 'none' } : null);
        if (e.target.id === 'set-play' || e.target.name === 'set-play-who') playSync();
        castSync(e); syncPreset(e); refresh();
      };
      const playSync = () => {
        const on = $('set-play').checked, cast = !!document.querySelector('input[name=set-play-who][value=cast]:checked');
        $('play-card').classList.toggle('on', on); $('play-opts').hidden = !on;
        $('play-random').hidden = cast; $('play-cast').hidden = !cast;
      };
      // Create your character from the Play a Life card: the creator borrows this dialog, then you play them.
      $('set-play-create').onclick = () => {
        const cfg = readForm(base);
        cfg.preset = LES.presetOf(cfg);
        card.oninput = card.onchange = null;
        LES.UI.openCastCreator(-1, s => {
          if (s) Object.assign(cfg, { play: 'cast', playCast: s.id, cast: (cfg.cast || []).concat([Object.assign(JSON.parse(JSON.stringify(s)), { town: 0 })]) });
          LES.Setup.open(app, first, cfg);
        });
      };
      for (const el of card.querySelectorAll('.scn-card')) el.onclick = () => choose(el.dataset.card);
      // Create a person from here: the creator borrows this dialog, then the setup comes back
      // with every choice kept and the new person ticked.
      $('set-cast-new').onclick = () => {
        const cfg = readForm(base);
        cfg.preset = LES.presetOf(cfg);
        card.oninput = card.onchange = null; // the setup's handlers must not see the creator's fields
        LES.UI.openCastCreator(-1, s => {
          if (s) cfg.cast = (cfg.cast || []).concat([Object.assign(JSON.parse(JSON.stringify(s)), { town: 0 })]);
          LES.Setup.open(app, first, cfg);
        });
      };
      // Delete a saved person (asks first): the setup comes back with every other choice kept.
      for (const b of card.querySelectorAll('#set-cast [data-del]')) b.onclick = e => {
        e.preventDefault(); e.stopPropagation();
        const id = b.dataset.del, s = LES.UI.castRoster().find(o => o.id === id);
        if (!s || !confirm(T('su.c.del.ask', { name: `${s.first} ${s.last}` }))) return;
        const cfg = readForm(base);
        LES.UI.castDelete(id);
        cfg.cast = (cfg.cast || []).filter(o => o.id !== id);
        if (cfg.playCast === id) { delete cfg.playCast; cfg.play = 'random'; }
        cfg.preset = LES.presetOf(cfg);
        card.oninput = card.onchange = null;
        LES.Setup.open(app, first, cfg);
      };
      // The steps: one page at a time; Next and Back, Start on the last page (or straight away from the first).
      const go = n => {
        step = Math.max(1, Math.min(3, n));
        for (const el of card.querySelectorAll('.set-page')) el.classList.toggle('on', Number(el.dataset.p) === step);
        for (const el of card.querySelectorAll('.set-steps li')) { const p = Number(el.dataset.p); el.classList.toggle('on', p === step); el.classList.toggle('done', p < step); }
        for (const el of card.querySelectorAll('.set-pane')) el.classList.toggle('on', el.dataset.tab === tab);
        for (const el of card.querySelectorAll('.set-tabs button')) { const on = el.dataset.tab === tab; el.classList.toggle('on', on); el.setAttribute('aria-selected', on); }
        paint();
        $('set-back').classList.toggle('hidden', step === 1);
        $('set-load').classList.toggle('hidden', step !== 1);
        $('set-next').classList.toggle('hidden', step === 3);
        $('set-start').classList.toggle('hidden', step !== 3);
        $('set-quick').classList.toggle('hidden', step !== 1); $('set-or').classList.toggle('hidden', step !== 1);
        card.scrollTop = 0;
      };
      $('set-next').onclick = () => go(step + 1);
      for (const el of card.querySelectorAll('.set-tabs button')) el.onclick = () => { tab = el.dataset.tab; go(3); };
      for (const box of card.querySelectorAll('.set-picks')) for (const b of box.children) b.onclick = () => { // a click on a picture = the same change in the form
        const size = box.dataset.for === 'set-size', el = $(size ? 'set-founders' : box.dataset.for); if (!el) return;
        if (size && $('set-mapSize')) $('set-mapSize').value = 'auto';
        el.value = size ? SIZE_FOUNDERS[b.dataset.v] : b.dataset.v;
        el.dispatchEvent(new Event(size ? 'input' : 'change', { bubbles: true }));
      };
      $('set-back').onclick = () => go(step - 1);
      $('set-quick').onclick = () => $('set-start').click();
      for (const el of card.querySelectorAll('.set-steps li')) el.onclick = () => go(Number(el.dataset.p));
      for (const el of card.querySelectorAll('[data-how]')) el.onclick = () => {
        const play = el.dataset.how === 'play';
        $('set-play').checked = play;
        for (const x of card.querySelectorAll('[data-how]')) { const on = x === el; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }
        playSync(); refresh(); paint();
      };
      go(step);
      $('set-load').onclick = () => $('set-load-file').click();
      $('set-load-file').onchange = e => { const f = e.target.files[0]; if (f) app.loadWorld(f); e.target.value = ''; };
      renderDetail();
      refresh();
      $('btn-sound-setup').onclick = () => { $('btn-sound-setup').textContent = app.toggleSound() ? `🔊 ${G('Sound on')}` : `🔇 ${G('Sound off')}`; };
      $('set-random').onclick = () => { $('set-seed').value = `world-${Math.floor(Math.random() * 1e6)}`; refresh(); };
      if (!first) $('set-cancel').onclick = () => LES.Setup.close();
      $('set-start').onclick = () => {
        if (refresh().blockers.length) return;
        const cfg = readForm(base);
        cfg.seed = cfg.seed.trim();
        if (app.newWorld(cfg)) LES.Setup.close();
      };
      card.scrollTop = 0;
      setTimeout(() => $(step === 3 ? 'set-start' : 'set-next').focus({ preventScroll: true }), 0);
    },
    close() {
      $('modal').classList.add('hidden');
      $('modal-card').classList.remove('setup');
      const w = LES_APP.world;
      if (w) LES.Countries.ensure(w.cfg); // back to the running world's country
      LES.Audio.setScene(w && w.ended ? 'report' : null);
    },
    isOpen() { return !$('modal').classList.contains('hidden'); },
  };
})(globalThis.LES = globalThis.LES || {});
