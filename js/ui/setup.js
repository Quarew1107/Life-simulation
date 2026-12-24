// "New world": three pages in front of one picture, the coming town as a model on a table (Heritage house design, Dec 2026,
// docs/NEW_UI_BUILD_PLAN.md; looks in css/heritage.css, frames in js/ui/plaque.js, the room in js/render/setup-room.js):
//   1. How to play: watch a town, or live one life (a face for every age).
//   2. The world: the country, then today's rules or one of the what-if scenarios.
//   3. Your town: a question on the left, its answers below; my people and the advanced settings open as a tall panel.
// The same page in the Evening design is css/evening.css: other colours and another layout, so switching loses nothing.
// Pictures to click stand in for lists (js/render/setup-art.js); the lists (select elements) stay in the form, so reading the
// form did not change. A mistake is named beside its field and next to the Start button. Every new game gets a new seed.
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
  // Page 1: the two ways to play, and for Play a Life who you are (the switch itself stays in the form, hidden).
  function howCard(base) {
    const on = LES.Player.on(base), cast = base.play === 'cast', roster = LES.UI.castRoster ? LES.UI.castRoster() : [], art = LES.SetupArt;
    const stages = ['any', 'newborn', 'baby', 'child', 'teen', 'adult', 'senior'], who = (v, t, sel) => `<label><input type="radio" name="set-play-who" value="${v}" ${sel ? 'checked' : ''}> <b>${esc(T(t))}</b></label>`;
    return `<div class="su-how" role="radiogroup" aria-label="${esc(T('setup.step1'))}">
        <button type="button" class="su-pic" role="radio" aria-checked="${!on}" data-how="watch"><canvas data-art="watch" aria-hidden="true"></canvas><b>${esc(T('setup.watch.t'))}</b></button>
        <button type="button" class="su-pic" role="radio" aria-checked="${on}" data-how="play"><span class="su-faces" aria-hidden="true">${[8, 27, 70].map(a => `<canvas data-art="face" data-age="${a}"></canvas>`).join('')}</span><b>${esc(T('play.title'))}</b></button></div>
      <div class="su-how-more"><input type="checkbox" id="set-play" ${on ? 'checked' : ''} hidden>
        <p id="su-how-text"></p>
        <div id="play-opts" ${on ? '' : 'hidden'}>
          <div class="su-who">${who('random', 'play.random', !cast)}${who('cast', 'play.cast', cast)}</div>
          <div id="play-random" ${cast ? 'hidden' : ''}>
            <select id="set-play-stage" aria-label="${esc(T('play.stage'))}"${art ? ' hidden' : ''}>${stages.map(k => `<option value="${k}" ${(base.playStage || 'any') === k ? 'selected' : ''}>${esc(T(`play.stage.${k}`))}</option>`).join('')}</select>
            ${art ? `<div class="su-picks p-stage" role="radiogroup" aria-label="${esc(T('play.stage'))}" data-for="set-play-stage">${stages.map(k => split(k, T(`play.stage.${k}`))).map(([k, name, sub]) => `<button type="button" class="su-pic" role="radio" data-v="${k}" title="${esc(T(`play.stage.${k}`))}">${k === 'any' ? `<span class="su-sign">${art.sign('dice')}</span>` : `<canvas data-art="stage" data-v="${k}" aria-hidden="true"></canvas>`}<b>${esc(name)}</b>${sub && k !== 'newborn' ? `<small>${esc(sub)}</small>` : ''}</button>`).join('')}</div>` : ''}</div>
          <div id="play-cast" ${cast ? '' : 'hidden'}>
            ${roster.length ? `<select id="set-play-cast" aria-label="${esc(T('play.cast'))}">${roster.map(o => `<option value="${esc(o.id)}" ${base.playCast === o.id ? 'selected' : ''}>${esc(`${o.first} ${o.last}`)} · ${o.age}</option>`).join('')}</select>` : `<span class="su-mut">${esc(T('play.noCast'))}</span>`}
            <button type="button" class="su-link" id="set-play-create">${esc(LES.Setup.plain(T('play.create')))}</button></div>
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
        <button type="button" class="su-x cast-del" data-del="${esc(s.id)}" title="${esc(T('su.c.del.tip', { name: `${s.first} ${s.last}` }))}" aria-label="${esc(T('su.c.del.tip', { name: `${s.first} ${s.last}` }))}">✕</button></label>`;
    }).join('');
    return `<div id="set-cast">${rows || `<p>${esc(T('su.c.empty'))}</p>`}</div>
      <button type="button" class="su-key" id="set-cast-new">${esc(T('ca.create'))}</button>
      ${again ? `<label class="cast-pick"><input type="checkbox" id="set-cast-again" checked> ${esc(T('su.c.again', { count: again }))}</label>` : ''}
      ${rows ? `<p class="su-mut">${esc(T('su.people.note'))}</p>` : ''}`;
  }

  // Pictures to click for a list: the list itself stays in the form, hidden. kind = what each picture shows.
  const PICS = { country: 'home', wealthDist: 'sign', economy: 'sign', crime: 'sign' };
  const LAWLESS = ['off', 'realistic', 'lively', 'lawless']; // the crime pictures go from calm to wild
  const split = (v, t) => { const c = /^(.*?)\s*[(（](.*)[)）]\s*$/.exec(t); return c ? [v, c[1], c[2]] : [v, t]; }; // words in brackets go on a second, smaller line
  function picks(id, options, kind, label, cls) {
    if (id === 'set-crime') options = options.slice().sort((a, b) => LAWLESS.indexOf(a[0]) - LAWLESS.indexOf(b[0]));
    return `<div class="su-picks ${cls || ''}" role="radiogroup" aria-label="${esc(label)}" data-for="${id}">${options.map(([v, l, sub]) => `<button type="button" class="su-pic" role="radio" aria-checked="false" data-v="${esc(v)}">${kind === 'sign' ? `<span class="su-sign">${LES.SetupArt ? LES.SetupArt.sign(id.replace(/^set-/, ''), v) : ''}</span>` : kind === 'year' ? `<span class="su-yr">${esc(v)}</span>` : `<canvas data-art="${kind}" data-v="${esc(v)}" aria-hidden="true"></canvas>`}<b>${esc(l)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`).join('')}</div>`;
  }
  const SIZE_FOUNDERS = { kampung: 40, pekan: 150, bandar: 500, bandaraya: 1200, metropolis: 3000 }; // what a click on a size picture fills in
  const YEARS = [30, 50, 80, 120, 200];

  // The help line under a setting: a short one of the setup's own (sh.<key>), or the setting's.
  function help(m) {
    if (!LES.I18n.has(`sh.${m.key}`, 'en')) return m.help ? G(m.help) : '';
    const k = LES.Countries.pack, top = m.key === 'goalRM' ? Math.round((k.typicalTop || 0) / 1e6) : 0;
    if (m.key === 'goalRM' && !top) return '';
    return T(`sh.${m.key}`, { sym: k.money && k.money.symbol, n: ['ja', 'ko', 'zh-Hans'].includes(LES.I18n.lang()) ? (top * 100).toLocaleString('en-US') : top }); // (these languages count in ten thousands)
  }
  const note = key => `<div class="su-msg" data-msg="${key}" hidden></div>`; // where a mistake or a heads-up about this setting appears
  function control(m, v, hide) {
    if (m.type === 'select') return `<select id="set-${m.key}"${hide ? ' hidden' : ''}>${m.options.map(([k, l]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${esc(G(l))}</option>`).join('')}</select>`;
    if (m.type === 'int' || m.type === 'num') return `<input id="set-${m.key}" type="number" inputmode="decimal" step="${m.step || 1}" min="${m.min}" max="${m.max}" value="${v}" aria-label="${esc(G(m.label))}">`;
    if (m.key === 'seed') return `<span class="su-seed"><input id="set-seed" type="text" maxlength="40" value="${esc(v)}"><button class="su-key" id="set-random" type="button" title="${esc(G('Pick a random seed'))}" aria-label="${esc(G('Pick a random seed'))}">${LES.SetupArt ? LES.SetupArt.sign('dice') : '🎲'}</button></span>`;
    return `<input id="set-${m.key}" type="text" maxlength="40" value="${esc(v)}"${m.key === 'townName' ? ` placeholder="${esc(G(C.TOWN_NAME))}"` : ''}>`;
  }
  function field(m, v) {
    if (m.hidden) return `<input type="hidden" id="set-${m.key}" value="${esc(v)}">`;
    const h = help(m);
    return `<div class="field" data-key="${m.key}"${m.showIf ? ' data-showif="1"' : ''}><label for="set-${m.key}">${esc(G(m.label))}</label>${control(m, v)}${note(m.key)}${h ? `<div class="help">${esc(h)}</div>` : ''}</div>`;
  }
  // The answers to one question as pictures, with the list behind them.
  const answers = (m, v) => `${control(m, v, true)}${picks(`set-${m.key}`, m.options.map(([k, l]) => (m.key === 'country' ? [k, G(l)] : split(k, G(l)))), PICS[m.key], G(m.label), `p-${m.key}`)}`;

  // Page 3: the questions, in order, and where a setting that needs attention is found.
  const ASK = ['size', 'years', 'wealthDist', 'economy', 'crime', 'people', 'more'], ASK_ICON = { size: 'home', years: 'calendar', wealthDist: 'money', economy: 'chart', crime: 'shield', people: 'users', more: 'sliders' };
  const askOf = key => ({ founders: 'size', mapSize: 'size', horizonYears: 'years', wealthDist: 'wealthDist', economy: 'economy', crime: 'crime', cast: 'people' }[key] || 'more');

  let focusTo = ''; // what the keyboard was on when the page had to be built again
  let kept = null; // the town Continue would open (only on the page shown at the start)
  let step = 1, ask = 'size'; // the page shown (1 how to play, 2 the world, 3 your town) and the question of page 3
  const WIDE = '(min-width: 961px) and (min-height: 600px)'; // the pages around the model; smaller windows get one column (css/heritage.css)
  LES.Setup = {
    kept: [],
    // Ask the browser which towns it keeps; the page is up already, so the button comes in a moment later.
    findKept(app, first) { if (!first) { this.kept = []; return Promise.resolve(); } return LES.Keep.list().then(k => { this.kept = k; if (this.boot && this.isOpen() && this.showKept) this.showKept(); }); },
    // The settings of the last town that was started, for the next visit (not its seed, name or people).
    KEY: 'les-setup',
    remember(cfg) { const o = {}; for (const m of LES.SETTINGS_META) if (cfg[m.key] !== undefined && !['seed', 'townName'].includes(m.key)) o[m.key] = cfg[m.key]; for (const k of ['play', 'playStage']) if (cfg[k] && cfg.play !== 'cast') o[k] = cfg[k]; LES.Store.set(this.KEY, JSON.stringify(o)); },
    last() { // null when nothing (or nothing usable) is kept
      try {
        const v = JSON.parse(LES.Store.get(this.KEY) || 'null'); if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
        const o = {}; for (const m of LES.SETTINGS_META) if (m.key in v && typeof v[m.key] === typeof LES.DEFAULTS[m.key]) o[m.key] = v[m.key];
        if (v.play === 'random') { o.play = 'random'; if (typeof v.playStage === 'string') o.playStage = v.playStage; }
        return LES.validateConfig(Object.assign({}, LES.DEFAULTS, o)).blockers.length ? null : o;
      } catch (e) { return null; }
    },
    newSeed: () => `world-${1 + Math.floor(Math.random() * 999999)}`,
    plain: t => t.replace(/^[^\p{L}¿¡]+/u, ''), // a button's words without the little picture before them
    // over: settings to show instead of the last world's (used when the country changes).
    open(app, first, over) {
      this.boot = !!first; // the setup shown at page load: Esc does not close it (evening retest 3.1)
      const base = Object.assign({}, LES.DEFAULTS, app.lastCfg || {}, over || {}, { layout: LES.DEFAULTS.layout }); // (the hand-designed streets, also after an older town)
      if (!over) base.seed = this.newSeed(); // every new game is another town, unless you type a seed
      if (over && !over.play) for (const k of ['play', 'playStage', 'playCast']) delete base[k]; // "Watch a town" was chosen: the last game's Play a Life does not come back
      kept = first && LES.Setup.kept.length ? LES.Setup.kept[0] : null;
      LES.Countries.ensure(base); // labels, prices and names of the chosen country
      const card = $('modal-card'), META = LES.SETTINGS_META, CARDS = cards();
      card.onclick = null;
      card.classList.remove('wide', 'cast-card');
      card.classList.add('setup', 'su'); $('modal').classList.add('su-open');
      LES.UI.bursaOpen = false;
      const F = LES.Countries.fill;
      let chosen = base.scenario && base.scenario !== 'none' ? base.scenario : (LES.presetOf(base) === 'classic' ? 'classic' : 'national');
      const adv = META.filter(m => (!m.essential || m.key === 'seed') && !m.gone && m.group !== 'Scenario');
      // Every field stays in the form on every page; a language or country change keeps the page and the question.
      if (!over) { step = 1; ask = 'size'; }
      const meta = key => META.find(m => m.key === key), lab = key => G(meta(key).label), icon = LES.lineIcon;
      const askName = k => ({ size: T('su.size'), years: lab('horizonYears'), people: T('su.tab.people'), more: T('setup.advanced') }[k] || lab(k));
      const tray = (k, head, body) => `<section class="su-tray su-ask" data-ask="${k}" data-pl aria-label="${esc(askName(k))}"><div class="su-head"><h2>${esc(askName(k))}</h2>${head}</div>${body}</section>`;
      const tall = (k, body) => `<section class="su-tall su-ask" data-ask="${k}" data-pl aria-label="${esc(askName(k))}"><div class="su-head"><h2>${esc(askName(k))}</h2></div><div class="su-scroll">${body}</div></section>`;
      card.innerHTML = `
        <div class="su-scene" id="su-scene" aria-hidden="true"><canvas id="su-room"></canvas><canvas id="su-model"></canvas></div>
        <nav class="su-steps" data-pl aria-label="${esc(first ? T('app.title') : T('setup.newWorld'))}">${['setup.step1', 'setup.step2', 'setup.step3'].map((k, i) => `<button type="button" data-p="${i + 1}">${i + 1}. ${esc(T(k))}</button>`).join('')}</nav>
        <div class="su-tools" data-pl><label title="${esc(T('setup.langNote'))}">${icon('globe', 21)}<select id="set-lang" aria-label="${esc(T('common.language'))}">${LES.I18n.LANGS.map(([k, l]) => `<option value="${k}"${k === LES.I18n.lang() ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
          <label class="su-look" title="${esc(T('look.design'))}"><svg class="ln-icon" width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" stroke-width="0"/></svg><select id="set-design" aria-label="${esc(T('look.design'))}">${LES.UI.DESIGNS.map(k => `<option value="${k}"${k === LES.UI.design() ? ' selected' : ''}>${esc(T(`look.t.${k}`))}</option>`).join('')}</select></label>
          <button id="btn-sound-setup" type="button"></button>${first ? '' : `<button id="set-cancel" type="button" title="${esc(T('setup.cancel'))}" aria-label="${esc(T('setup.cancel'))}"><svg class="ln-icon" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>`}</div>
        <div class="su-title" id="su-title"><p id="su-sum"></p></div>
        <div class="su-page" data-p="1">
          <section class="su-left su-hello" data-pl><h1>${esc(first ? T('app.title') : T('setup.newWorld'))}</h1><p>${esc(T('su.intro', { goal: LES.Countries.fill('{goal}'), n: Number(base.founders).toLocaleString('en-US') }))}</p>${first ? '' : `<p class="su-mut">${esc(T('su.replace'))}</p>`}<p id="su-before" class="hidden"><button type="button" class="su-link"></button></p></section>
          <section class="su-tray" data-pl><div class="su-head"><h2>${esc(T('setup.s1'))}</h2></div><div class="su-row">${howCard(base)}</div></section>
        </div>
        <div class="su-page" data-p="2">
          <section class="su-left" data-pl aria-label="${esc(lab('country'))}">${answers(meta('country'), base.country)}${note('country')}</section>
          <section class="su-tray" data-pl><div class="su-head"><h2>${esc(T('su.rules'))}</h2></div><div class="su-rules" role="radiogroup" aria-label="${esc(T('su.rules'))}">${CARDS.map(c => `<button type="button" role="radio" data-card="${c.key}" title="${esc(G(c.short))}">${icon(c.icon, 26)}<b>${esc(G(c.name))}</b></button>`).join('')}</div></section>
          <section class="su-detail" data-pl id="su-detail"><div class="su-scroll" id="scn-detail" aria-live="polite"></div></section>
          ${META.filter(m => m.hidden).map(m => field(m, base[m.key])).join('')}
        </div>
        <div class="su-page" data-p="3">
          <nav class="su-left su-list" data-pl aria-label="${esc(T('setup.yourTown'))}">${ASK.map(k => `<button type="button" data-q="${k}">${icon(ASK_ICON[k], 28, 1.35)}<span><small></small><b></b></span></button>`).join('')}</nav>
          ${tray('size', `<span class="su-notes">${note('mapSize')}${note('founders')}</span><span class="su-num"><button type="button" data-add="-50" aria-label="${esc(T('su.fewer'))}">−</button>${control(meta('founders'), base.founders)}<button type="button" data-add="50" aria-label="${esc(T('su.more1'))}">+</button></span>`,
            `${LES.SetupArt ? picks('set-size', LES.MAP_ORDER.map(k => [k, G(LES.MAP_SIZES[k].name), T('su.size.n', { n: SIZE_FOUNDERS[k].toLocaleString('en-US'), count: SIZE_FOUNDERS[k] })]), 'size', T('su.size'), 'p-size') : ''}<p class="su-mut">${esc(T('sh.founders'))}</p>`)}
          ${tray('years', `<span class="su-notes">${note('horizonYears')}</span><span class="su-num">${control(meta('horizonYears'), base.horizonYears)}</span>`, `${picks('set-horizonYears', YEARS.map(n => [String(n), T('su.years', { n, count: n })]), 'year', lab('horizonYears'), 'p-years')}<p class="su-mut">${esc(help(meta('horizonYears')))}</p>`)}
          ${['wealthDist', 'economy', 'crime'].map(k => tray(k, `<span class="su-notes">${note(k)}</span>`, `${answers(meta(k), base[k])}${help(meta(k)) ? `<p class="su-mut">${esc(help(meta(k)))}</p>` : ''}`)).join('')}
          ${tall('people', `${note('cast')}${castPicker(base)}`)}
          ${tall('more', `${field(meta('seed'), base.seed)}${LES.SETTINGS_GROUPS.map(g => { const ms = adv.filter(m => m.group === g && m.key !== 'seed'); return ms.length ? `<details class="su-fold"><summary>${esc(G(g))} <span class="su-mut">${ms.length}</span></summary><div class="su-grid">${ms.map(m => field(m, base[m.key])).join('')}</div></details>` : ''; }).join('')}<p class="su-mut">${esc(G("The engine's deeper constants (decision randomness, success curves, hiring weights) stay at the values from the design documents."))}</p>`)}
        </div>
        <div class="su-acts" id="su-acts">
          <label class="su-name" id="su-name" data-pl><small>${esc(lab('townName'))}</small>${control(meta('townName'), base.townName)}${note('townName')}</label>
          <div id="set-msgs" aria-live="polite"></div>
          <button class="su-go su-two hidden" id="set-continue" type="button" data-pl></button>
          <button class="${kept ? 'su-key' : 'su-go'}" id="set-quick" type="button" data-pl></button>
          <button class="su-key" id="set-load" type="button" data-pl title="${esc(LES.Setup.plain(G('Open a world saved with 💾 Save')))}">${esc(LES.Setup.plain(T('setup.load')))}</button>
          <input type="file" id="set-load-file" accept=".json,.gz,application/json,application/gzip" hidden>
          <button class="su-key" id="set-back" type="button" data-pl>${esc(T('setup.back'))}</button>
          <button class="su-go" id="set-next" type="button" data-pl>${esc(T('setup.next'))}</button>
          <button class="su-go" id="set-start" type="button" data-pl>${esc(T('setup.start'))}</button>
        </div>`;
      $('modal').classList.remove('hidden');
      LES.Audio.setScene('setup');

      // Scenario options live in the detail box (kept in the form so readForm sees them).
      const optsHtml = key => META.filter(m => m.scenario === key).map(m => field(m, base[m.key])).join('');
      // What a scenario does not say by itself (playtest Dec 24 2026, bug 10): what stays unequal, and how long until it begins.
      const BEGINS = { reset: 'resetYear', eduban: 'banYear', pandemic: 'pandemicYear', robots: 'robotYear' };
      const know = k => {
        const y = BEGINS[k] && Number(($(`set-${BEGINS[k]}`) || {}).value || base[BEGINS[k]] || LES.DEFAULTS[BEGINS[k]]), t = LES.I18n.has(`su.know.${k}`) ? T(`su.know.${k}`) : '';
        return y || t ? `<p class="su-mut" id="su-know"><b>${esc(T('su.know'))}.</b> ${esc([t, y ? T('su.when', { y, min: Math.round(y * 6.1), count: 2 }) : ''].filter(Boolean).join(' '))}</p>` : '';
      };
      const renderDetail = () => {
        const c = CARDS.find(x => x.key === chosen);
        for (const el of card.querySelectorAll('[data-card]')) el.setAttribute('aria-checked', el.dataset.card === chosen);
        const keep = {};
        for (const el of $('scn-detail').querySelectorAll('select')) keep[el.id] = el.value;
        const opts = optsHtml(chosen);
        const sets = c.cfg ? Object.entries(c.cfg).map(([k, v]) => { const m = meta(k); return m ? `<li>${esc(G(m.label))}: ${esc(G(m.options ? (m.options.find(o => o[0] === v) || [, v])[1] : v))}</li>` : ''; }).join('') : '';
        $('scn-detail').innerHTML = `<h2>${esc(G(c.name))}</h2><p>${esc(localTerms(G(c.desc)))}</p>
          ${opts ? `<div class="su-grid">${opts}</div>` : ''}${know(c.key)}<h3>${esc(T('su.watch'))}</h3><ul>${c.watch.map(x => `<li>${esc(G(x))}</li>`).join('')}</ul>
          ${sets ? `<details class="su-fold"><summary>${esc(T('su.changes'))}</summary><ul>${sets}</ul></details>` : ''}`;
        $('scn-detail').scrollTop = 0;
        for (const id in keep) if ($(id)) $(id).value = keep[id];
        if ($('su-know')) $('su-know').outerHTML = know(c.key);
      };
      // A new country: its own defaults (life expectancy, leader title, term), then the form again in its words.
      // Interface language: words only; the form keeps what was typed (the world is not touched).
      $('set-lang').onchange = e => LES.I18n.set(e.target.value, () => { focusTo = '#set-lang'; LES.Setup.open(app, first, readForm(base)); });
      const reopen = (code, extra) => {
        const cfg = Object.assign(readForm(base), LES.Countries.get(code).defaults || {}, { country: code });
        LES.Countries.use(code);
        if (LES.presetOf(cfg) !== 'custom' || extra) Object.assign(cfg, LES.PRESETS[(extra && extra.preset) || 'national'].values, extra || {});
        const c = !extra && CARDS.find(x => x.key === chosen);
        if (c && c.cfg) Object.assign(cfg, c.cfg); // keep the chosen scenario's settings
        cfg.preset = LES.presetOf(cfg); focusTo = extra ? '[data-card][aria-checked=true]' : '.p-country [aria-checked=true]';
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
        const v = LES.validateConfig(cfgNow), bad = v.problems, seen = new Set();
        for (const el of card.querySelectorAll('.su-msg')) { el.hidden = true; el.innerHTML = ''; }
        for (const [list, cls] of [[bad, 'bad'], [v.heads, 'head']]) for (const x of list) {
          const box = card.querySelector(`.su-msg[data-msg="${x.key}"]`); if (!box || seen.has(x.key)) continue; seen.add(x.key);
          const fix = { limit: ['removeLimits', 'yes', 'sv.limitOff'], small: ['mapSize', 'auto', 'sv.auto'] }[x.id];
          box.hidden = false; box.className = `su-msg ${cls}`; box.innerHTML = `${LES.lineIcon(x.id === 'slow' ? 'clock' : 'flag', 17, 1.7)}<span>${esc(T(`sv.${x.id}`, x.p))}</span>${fix ? `<button type="button" class="su-link" data-fix="${fix[0]}" data-to="${fix[1]}">${esc(T(fix[2]))}</button>` : ''}`;
        }
        // Beside the Start button: which setting stops the start, and a click goes there.
        const stop = v.blockers[0], where = bad[0] && stop === bad[0].text ? bad[0] : null, m = where && meta(where.key);
        $('set-msgs').innerHTML = !stop ? '' : m ? `<button type="button" class="su-stop" data-goto="${where.key}">${esc(T('su.goto', { what: G(m.label) }))}</button>` : `<div class="su-stop">${esc(LES.I18n.render(stop))}</div>`;
        for (const id of ['set-start', 'set-quick']) $(id).disabled = v.blockers.length > 0;
        show(cfgNow);
        return v;
      };
      // The pictures follow the form: which one is chosen, the answers in the list, and the model on the table.
      const sizeOf = cfg => (cfg.mapSize && cfg.mapSize !== 'auto' && LES.MAP_SIZES[cfg.mapSize] ? cfg.mapSize : LES.suggestMapSize(Number(cfg.founders) || 100));
      let drawn = '', now = base;
      const show = cfg => {
        now = cfg; const size = sizeOf(cfg), num = n => (Number(n) || 0).toLocaleString('en-US');
        for (const box of card.querySelectorAll('.su-picks')) {
          const el = $(box.dataset.for), v = box.dataset.for === 'set-size' ? size : el && el.value;
          for (const b of box.children) b.setAttribute('aria-checked', b.dataset.v === v);
        }
        const cast = (cfg.cast || []).length, opt = k => { const o = meta(k).options.find(x => x[0] === cfg[k]); return o ? split('', G(o[1]))[1] : ''; };
        const val = { size: `${G(LES.MAP_SIZES[size].name)} · ${num(cfg.founders)}`, years: T('su.years', { n: num(cfg.horizonYears), count: Number(cfg.horizonYears) || 0 }), people: cast ? T('su.c.chosen', { n: cast }) : T('su.c.none'), more: '' };
        for (const b of card.querySelectorAll('[data-q]')) { const k = b.dataset.q, v = k in val ? val[k] : opt(k); b.querySelector('small').textContent = v ? askName(k) : ''; b.querySelector('b').textContent = v || askName(k); }
        $('su-sum').textContent = `${G(LES.Countries.pack.name)} · ${T('su.size.n', { n: num(cfg.founders), count: Number(cfg.founders) || 0 })} · ${val.years}`;
        $('su-how-text').textContent = cfg.play ? T('play.tagline') : T('setup.watch.d', { goal: LES.Countries.fill('{goal}') });
        for (const b of card.querySelectorAll('[data-how]')) b.setAttribute('aria-checked', (b.dataset.how === 'play') === !!cfg.play);
        stage();
      };
      // Evening: the strip and the answers take the bottom edge; the model stands above them.
      const stageEvening = (W, H, size, country) => {
        const A = LES.SetupArt, R = LES.SetupRoom, seen = s => [...card.querySelectorAll(`.su-page.on ${s}`)].find(e => e.offsetHeight), low = seen('.su-tray, .su-tall'), strip = step > 1 ? seen('.su-left') : null;
        const tray = low ? low.offsetHeight : 176, line = strip ? strip.offsetHeight : 0; card.style.setProperty('--tray', `${tray}px`); if (strip) card.style.setProperty('--strip', `${line}px`);
        const band = tray + line + 48, cx = Math.round(step === 2 ? (396 + W) / 2 : W * 0.57), w = Math.min(900, step === 2 ? W - 430 : W * 0.68), h = H - band - 66, by = H - band - 26; if (h < 150) return; // (a tall panel: the last picture stays behind it)
        const G0 = R.fit(size, w, h), key = [W, H, cx, by | 0, w | 0, h | 0, size, country, 'evening'].join(); if (drawn === key) return; drawn = key;
        R.draw($('su-room'), W, H, { country, cx, by, hw: G0.hw, evening: true });
        A.town($('su-model'), w, h, { country, size, high: R.HIGH[size], evening: true });
        $('su-model').style.left = `${cx - w / 2}px`; $('su-model').style.top = `${by + G0.U * 0.5 - h}px`;
      };
      // The model on its table: as large as the space between the plaques allows.
      const stage = () => {
        const A = LES.SetupArt, box = $('su-scene'); if (!A || !LES.SetupRoom || !box || !card.classList.contains('su')) return;
        const W = box.offsetWidth, H = box.offsetHeight; if (!W || !H) return;
        const wide = matchMedia(WIDE).matches, R = LES.SetupRoom, size = sizeOf(now), country = $('set-country').value, dark = LES.UI.design() === 'contrast', eve = LES.UI.design() === 'evening';
        const home = $(eve && wide ? 'su-title' : 'su-acts'); if ($('su-name').parentNode !== home) { home.prepend($('su-name')); LES.Plaque.dress(home); } // Evening has the town's name at the top
        if (eve && wide) return stageEvening(W, H, size, country);
        const low = wide ? [...card.querySelectorAll('.su-page.on .su-tray')].find(e => e.offsetHeight) : null, tray = low ? low.offsetHeight + 24 : wide ? 230 : 0;
        const x0 = wide ? 294 : 0, x1 = wide && step === 2 ? W - 356 : W, cx = Math.round((x0 + x1) / 2), foot = H - tray - (wide ? 8 : 2), top = wide ? 74 : 4, w = Math.min(x1 - x0 - (wide ? 96 : 40), 800), h = Math.max(70, foot - top - (wide ? 118 : 46));
        const G0 = R.fit(size, w, h), k = Math.min(1, G0.hw / 240), by = foot - 118 * k, key = [W, H, cx, by | 0, w | 0, h | 0, size, country, dark, eve].join();
        if (drawn === key) return; drawn = key;
        R.draw($('su-room'), W, H, { country, cx, by, hw: G0.hw, dark, evening: eve });
        A.town($('su-model'), w, h, { country, size, high: R.HIGH[size], evening: eve });
        $('su-model').style.left = `${cx - w / 2}px`; $('su-model').style.top = `${by + G0.U * 0.5 - h}px`;
      };
      // The small pictures of a page are drawn when the page is opened.
      const paint = () => {
        const A = LES.SetupArt; if (!A) return; const cc = $('set-country').value, ground = LES.UI.design() === 'evening' ? ['#4A626A', '#2C4048'] : null;
        for (const c of card.querySelectorAll('.su-page.on canvas[data-art]')) {
          if (c.dataset.done || !c.offsetParent) continue; c.dataset.done = 1; const k = c.dataset.art;
          if (k === 'home') A.town(c, 78, 58, { country: c.dataset.v, size: 'home' });
          else if (k === 'size') A.town(c, 112, 72, { country: cc, size: c.dataset.v, high: LES.SetupRoom.HIGH[c.dataset.v] });
          else if (k === 'watch') A.town(c, 130, 84, { country: cc, size: 'pekan' });
          else if (k === 'face') A.face(c, 52, { ground, country: cc, age: Number(c.dataset.age), sex: Number(c.dataset.age) === 27 ? 'M' : 'F', style: { 8: 11, 27: 5, 70: 8 }[c.dataset.age], shirt: { 8: '#D9B25E', 27: '#3F8F80', 70: '#7E6A9C' }[c.dataset.age] });
          else if (k === 'stage') A.face(c, 42, { ground, country: cc, age: STAGE_AGE[c.dataset.v], style: STAGE_AGE[c.dataset.v] < 3 ? 0 : 1 });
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
          const many = (Number(($('set-towns') || {}).value) || 1) > 1;
          for (const el of card.querySelectorAll('.cast-town')) el.hidden = !many;
        }
      };
      castSync();
      card.oninput = e => { syncPreset(e); refresh(); };
      card.onchange = e => {
        if (e.target.id === 'set-country') return reopen(e.target.value, chosen === 'classic' ? { scenario: 'none' } : null);
        if (e.target.id === 'set-play' || e.target.name === 'set-play-who') playSync();
        castSync(e); syncPreset(e); refresh();
        if ($('su-know') && Object.values(BEGINS).includes(String(e.target.id).slice(4))) $('su-know').outerHTML = know(chosen);
      };
      const playSync = () => {
        const on = $('set-play').checked, cast = !!document.querySelector('input[name=set-play-who][value=cast]:checked');
        $('play-opts').hidden = !on;
        $('play-random').hidden = cast; $('play-cast').hidden = !cast;
      };
      const leave = () => { card.oninput = card.onchange = card.onclick = card.onkeydown = null; card.classList.remove('su'); $('modal').classList.remove('su-open'); LES.Setup.again = null; };
      // Create your character from the Play a Life card: the creator borrows this dialog, then you play them.
      $('set-play-create').onclick = () => {
        const cfg = readForm(base);
        cfg.preset = LES.presetOf(cfg);
        leave();
        LES.UI.openCastCreator(-1, s => {
          if (s) Object.assign(cfg, { play: 'cast', playCast: s.id, cast: (cfg.cast || []).concat([Object.assign(JSON.parse(JSON.stringify(s)), { town: 0 })]) });
          LES.Setup.open(app, first, cfg);
        });
      };
      for (const el of card.querySelectorAll('[data-card]')) el.onclick = () => choose(el.dataset.card);
      // Create a person from here: the creator borrows this dialog, then the setup comes back
      // with every choice kept and the new person ticked.
      $('set-cast-new').onclick = () => {
        const cfg = readForm(base);
        cfg.preset = LES.presetOf(cfg);
        leave(); // the setup's handlers must not see the creator's fields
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
      // One page at a time; on page 3 one question at a time.
      const go = (n, q) => {
        step = Math.max(1, Math.min(3, n)); if (q) ask = q; card.dataset.step = step;
        for (const el of card.querySelectorAll('.su-page')) el.classList.toggle('on', Number(el.dataset.p) === step);
        for (const el of card.querySelectorAll('.su-steps button')) { const on = Number(el.dataset.p) === step; if (on) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current'); }
        for (const el of card.querySelectorAll('.su-ask')) el.classList.toggle('on', el.dataset.ask === ask);
        for (const el of card.querySelectorAll('[data-q]')) el.setAttribute('aria-pressed', el.dataset.q === ask);
        $('set-next').textContent = T(step === 1 ? 'su.customise' : 'setup.next'); $('set-next').classList.toggle('su-go', step > 1); $('set-next').classList.toggle('su-key', step === 1);
        for (const [id, on] of [['set-continue', step === 1 && !!kept], ['set-load', step === 1], ['set-quick', step === 1], ['set-back', step > 1], ['set-next', step < 3], ['set-start', step === 3], ['su-name', step === 3]]) $(id).classList.toggle('hidden', !on);
        const was = document.activeElement; if (was && card.contains(was) && !was.getClientRects().length) $(step === 1 ? 'set-quick' : step < 3 ? 'set-next' : 'set-start').focus({ preventScroll: true }); // the button just used is gone from this page
        paint(); LES.Plaque.dress(card); stage();
        if (!q) card.scrollTop = 0;
      };
      $('set-next').onclick = () => go(step + 1);
      $('set-back').onclick = () => go(step - 1);
      $('set-quick').onclick = () => $('set-start').click();
      card.onclick = e => {
        const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
        if (d.p) go(Number(d.p));
        else if (d.q) go(3, d.q);
        else if (d.add) { const el = $('set-founders'); el.value = Math.max(20, Math.min(6000, (Math.round(Number(el.value) / 10) * 10 || 0) + Number(d.add))); el.dispatchEvent(new Event('input', { bubbles: true })); }
        else if (d.fix) { const el = $(`set-${d.fix}`); el.value = d.to; el.dispatchEvent(new Event('change', { bubbles: true })); }
        else if (d.goto) { const el = $(`set-${d.goto}`); if (d.goto === 'country') go(2); else if (d.goto === 'townName') go(3); else go(3, askOf(d.goto)); const f = el && el.closest('details'); if (f) f.open = true; if (el) { el.focus(); el.scrollIntoView({ block: 'nearest' }); } }
      };
      for (const box of card.querySelectorAll('.su-picks')) for (const b of box.children) b.onclick = () => { // a click on a picture = the same change in the form
        const size = box.dataset.for === 'set-size', el = $(size ? 'set-founders' : box.dataset.for); if (!el) return;
        if (size && $('set-mapSize')) $('set-mapSize').value = 'auto';
        el.value = size ? SIZE_FOUNDERS[b.dataset.v] : b.dataset.v;
        el.dispatchEvent(new Event(size ? 'input' : 'change', { bubbles: true }));
      };
      card.onkeydown = e => { // arrow keys move through a row of pictures
        const b = e.target.closest && e.target.closest('[role=radio]'), way = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!b || !way) return;
        const all = [...b.closest('[role=radiogroup]').querySelectorAll('button[role=radio]')], n = all[(all.indexOf(b) + way + all.length) % all.length]; e.preventDefault(); n.focus();
      };
      for (const el of card.querySelectorAll('[data-how]')) el.onclick = () => { $('set-play').checked = el.dataset.how === 'play'; playSync(); hero(); refresh(); paint(); };
      $('set-design').onchange = e => { e.stopPropagation(); LES.UI.setDesign(e.target.value); };
      let shown = LES.UI.design();
      this.again = () => { // another window size or another design: the same form, laid out and drawn again
        if (!$('su-scene')) return; const now = LES.UI.design(); if (now !== shown) { shown = now; $('set-design').value = now; for (const c of card.querySelectorAll('canvas[data-art=face], canvas[data-art=stage]')) delete c.dataset.done; paint(); }
        LES.Plaque.dress(card); stage();
      };
      // Start (with what is chosen here; "the usual settings" for someone who changed nothing), and Continue when this browser keeps a town.
      const hero = () => { $('set-quick').textContent = T($('set-play') && $('set-play').checked ? 'su.heroLife' : 'su.hero', { town: LES.cleanTownName($('set-townName').value) || LES.C.TOWN_NAME }); };
      const showKept = () => {
        const b = $('set-continue'), k = LES.Setup.kept; kept = first && k.length ? k[0] : null;
        if (!b) return;
        const q = $('set-quick'), at = document.activeElement; b.classList.toggle('hidden', !kept || step !== 1); q.classList.toggle('su-go', !kept); q.classList.toggle('su-key', !!kept);
        if (kept) { const l = LES.Keep.label(kept.meta); b.innerHTML = `<b>${esc(T('keep.continue'))}</b><small>${esc(l.town)}, ${esc(l.date)}</small>`; }
        const old = first && k[1], p = $('su-before'); if (p) { p.classList.toggle('hidden', !old); if (old) { const l = LES.Keep.label(old.meta); p.querySelector('button').textContent = T('keep.before', l); } }
        if (kept && (at === q || at === document.body)) b.focus({ preventScroll: true });
        LES.Plaque.dress(card);
      };
      this.showKept = showKept;
      const resume = id => LES.Keep.resume(app, id).then(ok => { if (!ok) LES.Setup.findKept(app, first); });
      $('set-continue').onclick = () => { if (kept) resume(kept.id); };
      { const p = $('su-before'); if (p) p.querySelector('button').onclick = () => { if (LES.Setup.kept[1]) resume(LES.Setup.kept[1].id); }; }
      showKept(); hero(); card.addEventListener('change', () => setTimeout(() => { if ($('set-quick') && $('set-play')) hero(); }, 0));
      go(step);
      $('set-load').onclick = () => $('set-load-file').click();
      $('set-load-file').onchange = e => { const f = e.target.files[0]; if (f) app.loadWorld(f); e.target.value = ''; };
      renderDetail();
      refresh();
      const sound = on => { const b = $('btn-sound-setup'), t = G(on ? 'Sound on' : 'Sound off'); b.innerHTML = LES.lineIcon(on ? 'volume' : 'volume-x', 23); b.title = t; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', !!on); };
      sound(LES.Audio.on); $('btn-sound-setup').onclick = () => sound(app.toggleSound());
      $('set-random').onclick = () => { $('set-seed').value = LES.Setup.newSeed(); refresh(); };
      if (!first) $('set-cancel').onclick = () => LES.Setup.close();
      $('set-start').onclick = () => {
        if (refresh().blockers.length) return;
        const cfg = readForm(base);
        cfg.seed = cfg.seed.trim();
        const gone = cfg.challenge && LES.Challenges && !LES.Challenges.fits(cfg); if (gone) delete cfg.challenge; // other settings: no longer that challenge
        LES.Setup.remember(cfg);
        app.startWorld(cfg, () => { LES.Setup.close(); if (gone) LES.UI.toast(esc(T('ch.gone'))); });
      };
      card.scrollTop = 0;
      const on = focusTo || (step === 3 ? '#set-start' : step === 1 ? (kept ? '#set-continue' : '#set-quick') : '#set-next'); focusTo = '';
      setTimeout(() => { const f = card.querySelector(on); if (f) f.focus({ preventScroll: true }); }, 0);
    },
    close() {
      $('modal').classList.add('hidden');
      const card = $('modal-card'); card.classList.remove('setup', 'su'); $('modal').classList.remove('su-open'); this.showKept = null; card.onclick = card.onkeydown = card.oninput = card.onchange = null; this.again = null;
      const w = LES_APP.world;
      if (w) LES.Countries.ensure(w.cfg); // back to the running world's country
      LES.Audio.setScene(w && w.ended ? 'report' : null);
    },
    isOpen() { return !$('modal').classList.contains('hidden'); },
  };
  for (const ev of ['resize', 'les-look']) window.addEventListener(ev, () => { if (LES.Setup.again) LES.Setup.again(); });
})(globalThis.LES = globalThis.LES || {});
