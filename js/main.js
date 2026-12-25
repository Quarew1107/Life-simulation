// App shell: main loop (simulation speed decoupled from rendering), input, speed
// controls, selection, error handling.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, C = LES.C, UI = LES.UI;
  const $ = id => document.getElementById(id);

  // dps = simulated days per real second. 1x = 1 simulated minute per second.
  const SPEEDS = [
    { label: '1×', dps: 1 / 1440, tip: '1 minute per second' }, { label: '10×', dps: 10 / 1440, tip: '10 minutes per second' },
    { label: '60×', dps: 60 / 1440, tip: '1 hour per second' }, { label: '1d/s', dps: 1, tip: '1 day per second' },
    { label: 'Story', dps: 5, tip: 'Story pace for Play a Life: 5 days per second, an 80-year life in about 2 hours' }, { label: '10d/s', dps: 10, tip: '10 days per second' }, { label: '100d/s', dps: 100, tip: '100 days per second' },
    { label: 'MAX', dps: Infinity, tip: 'As fast as your laptop can go' },
  ];
  const NIGHT_FF = 30; // nights run this much faster at slow speeds

  const app = {
    world: null, renderer: null, paused: true, speedIdx: 3, skipNights: LES.Store.get('les-nights') !== '0', pinned: -1, dayFrac: 0, selected: -1, fast: false, lastCfg: null,
    _rich: { t: 0, ids: [] },
    turbo: (() => { try { return localStorage.getItem('les-turbo') === '1'; } catch (e) { return false; } })(),
  };
  window.LES_APP = app;

  app.speedLabel = () => (SPEEDS[app.speedIdx].label === 'Story' ? T('speed.story') : SPEEDS[app.speedIdx].label); // (the one label that is a word)

  app.richIds = function () {
    const now = performance.now();
    if (now - app._rich.t > 500) {
      app._rich.t = now;
      app._rich.ids = app.world.living.filter(p => p.alive && p.adult).sort((a, b) => b.nw - a.nw).slice(0, 3).map(p => p.id);
    }
    return app._rich.ids;
  };
  app.richest = () => { const ids = app.richIds(); return ids.length ? app.world.people[ids[0]] : null; };

  const RS = LES.Rescue, showError = msg => RS.notice(msg);
  // A town that stopped because of a fault stays stopped (app.halt): whatever asks it to run gets the box that explains why.
  app.halt = null; app.checkOff = false; app.keptDay = 0; // keptDay: the day this town was started, loaded or last saved
  { let paused = true; Object.defineProperty(app, 'paused', { enumerable: true, get: () => paused || !!app.halt, set(v) { if (!v && app.halt) { RS.showHalt(app); return; } paused = !!v; } }); }

  // Start a town: at once, or (a type of town whose map is not here yet) as soon as its map has arrived. then() runs once it has started.
  // A town with unsaved days in it is only replaced after a question (sure = true: already asked).
  app.startWorld = function (cfg, then, sure) {
    if (app._starting) return;
    const v = LES.validateConfig(cfg);
    if (v.blockers.length) { showError(LES.I18n.render(v.blockers[0])); return; } // (settings from a file or a code: say it before anything changes)
    const go = () => {
      app._starting = true; // (one start at a time)
      const slow = setTimeout(() => UI.toast(U.esc(T('ui.mapWait'))), 700);
      LES.TownMaps.ready(cfg, ok => { app._starting = false; clearTimeout(slow); if (!ok) { showError(T('ui.mapFail')); return; } if (app.newWorld(cfg) && then) then(); });
    };
    if (sure) go(); else RS.replace(app, go);
  };
  app.newWorld = function (cfg) {
    if (app.world && app.world.lastDay > 365) { try { app.prevSummary = LES.Report.summary(app.world); } catch (e) { console.error(e); } }
    let w;
    const was = LES.Countries.active;
    if (cfg.layout === 'real') cfg.roads = 2; // new Real towns have streets that line up (town-real.js)
    try {
      if (cfg.towns && cfg.towns !== '1') { app.region = LES.makeRegion(cfg); w = app.region.towns[0]; } // several towns
      else { app.region = null; w = new LES.World(cfg); }
    } catch (e) { if (LES.Countries.active !== was) LES.Countries.use(was); showError(T('err.create', { msg: e.message })); console.error(e); return false; }
    app.useWorld(w);
    app.speedIdx = app.firstSpeed(); app.awaiting = cfg.play === 'random' && cfg.playStage === 'newborn'; if (app.awaiting) app.speedIdx = 6; renderSpeed(); // (100 days a second: the first birth is 300 days away at the least, in a small town often years, and nothing is asked until then)
    if (LES.Player.on(cfg)) { // Play a Life: choose who you play, then follow them
      const r = LES.Player.begin(app.region || w);
      if (r && (r.note || r.error)) UI.toast(U.esc(r.note || r.error));
      app.focusPlayer();
    }
    return true;
  };
  // Show and follow the person you are playing (in whichever town they live).
  app.focusPlayer = function () {
    const t = LES.Player.town(app.region || app.world);
    if (t && t.player.waiting) { UI.setTab('life'); return; } // Start at Birth: nobody to follow yet
    if (!t || !t.people[t.player.id].alive) return;
    if (app.region && t !== app.world) app.selectTown(app.region.towns.indexOf(t));
    app.select(t.player.id, true);
    app.renderer.follow = true;
    UI.setTab('life');
  };
  // Switch which town the map and panels show (a region keeps running all of them).
  app.selectTown = function (i) {
    const R = app.region;
    if (!R || !R.towns[i]) return;
    const wasRegion = app.view === 'region';
    app.view = 'town'; $('tooltip').classList.add('hidden');
    $('map-hint').textContent = MAP_HINT();
    if (R.towns[i] === app.world) { if (wasRegion) { app.renderer.fit(); UI.update(true); } return; }
    app.world = R.towns[i];
    app.selected = -1; app._rich.t = 0; UI.feedSeqShown = 0; UI.clearToasts();
    app.renderer.setWorld(app.world); app.renderer.selectedId = -1; app.renderer.follow = false;
    UI.update(true);
  };

  const T = (k, p) => LES.I18n.t(k, p);
  const MAP_HINT = () => T('ui.mapHint');
  // Region view: every town on one map (only when there are several towns).
  app.showRegion = function () {
    if (!app.region) return;
    app.view = 'region';
    app.renderer.follow = false; app.renderer.hoverId = -1;
    $('tooltip').classList.add('hidden');
    $('map-hint').textContent = T('ui.regionHint');
    UI.update(true);
  };

  // Show a world (new or loaded): reset selection, camera, feed and audio.
  app.useWorld = function (w) {
    app.view = 'town';
    app.halt = null; app.checkOff = false; RS.showHalt(app); // (another town: a fault of the one before is gone with it)
    app.world = w; app.keptDay = w.day; LES.Keep.begin(app);
    if (app.fillOverlays) app.fillOverlays();
    app.lastCfg = app.region ? app.region.base : w.cfg; // a region's shared settings hold its cast arrivals
    app.selected = -1;
    app.dayFrac = 0;
    app._rich.t = 0;
    UI.feedSeqShown = 0;
    UI.clearToasts(); // pop-ups from the previous world point at its people
    app.renderer.setWorld(w);
    app.showTurn();
    app.renderer.selectedId = -1;
    app.renderer.follow = false;
    app.paused = false;
    app.endShown = false;
    UI.director.queue = [];
    LES.Audio.newWorld();
    renderSpeed();
    UI.update(true);
  };

  // ---- Save / load (gzip-compressed JSON where the browser supports it) ----
  app.saveWorld = async function () {
    const w = app.world;
    let ok = false;
    if (!w) return false;
    const wasPaused = app.paused;
    app.paused = true; renderSpeed();
    try {
      const text = LES.Save.toJSON(app.region || w); // a region saves all its towns
      let blob = new Blob([text], { type: 'application/json' }), ext = 'json';
      if (typeof CompressionStream === 'function') {
        blob = await new Response(blob.stream().pipeThrough(new CompressionStream('gzip'))).blob();
        ext = 'json.gz';
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${LES.Save.fileName(app.region || w)}${app.halt ? '-stopped' : ''}.${ext}`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      UI.toast(`💾 ${U.esc(T('save.done', { file: a.download }))}`);
      app.keptDay = w.day; ok = true;
    } catch (e) { console.error(e); showError(T('err.save', { msg: e.message })); }
    if (!app.halt) app.paused = wasPaused;
    renderSpeed();
    return ok;
  };
  // Reads a chosen file in pieces, so a small file that unpacks into an enormous one is refused early and not read to the end.
  // The limits are far above any town the game can make (500 founders after ten years: about 10 million characters).
  const MAX_FILE = 100e6, MAX_TEXT = 350e6, friendly = key => Object.assign(new Error(T(key)), { friendly: true });
  async function readSave(file) {
    if (file.size > MAX_FILE) throw friendly('err.tooBig');
    const read = b => (b.arrayBuffer ? b.arrayBuffer() : new Response(b).arrayBuffer()); // (older Safari)
    const head = new Uint8Array(await read(file.slice(0, 2)));
    let stream = file.stream ? file.stream() : new Response(file).body;
    if (head[0] === 0x1f && head[1] === 0x8b) {
      if (typeof DecompressionStream !== 'function') throw friendly('err.noDecompress');
      stream = stream.pipeThrough(new DecompressionStream('gzip'));
    }
    const rd = stream.getReader(), dec = new TextDecoder(), parts = [];
    let n = 0;
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      const t = dec.decode(value, { stream: true }); n += t.length; parts.push(t);
      const bad = n > MAX_TEXT ? 'err.tooBig' : n > 5e6 && !/^\s*\{\s*"app"\s*:\s*"LES"/.test(parts.slice(0, 3).join('').slice(0, 200)) ? 'err.notSave' : '';
      if (bad) { rd.cancel().catch(() => {}); throw friendly(bad); }
    }
    parts.push(dec.decode());
    return parts.join('');
  }
  // The whole file is read and tried out before the running town is touched; a town with unsaved days is asked about first.
  // from: what an autosave remembers about the screen (js/ui/keep.js).
  app.loadWorld = async function (file, sure, from) {
    if (!sure && !await RS.replace(app, () => {})) return false;
    const prevCountry = LES.Countries.active; // decoding switches to the save's country: switch back if it fails
    try {
      const text = await readSave(file), loaded = LES.Save.fromJSON(text);
      const errs = loaded.checkInvariants();
      if (errs.length) throw new Error(`the saved world failed its consistency checks (${errs[0]})`);
      { const trial = LES.Save.fromJSON(text); for (let d = 0; d < 2; d++) trial.step(); } // a copy must run before the running town is replaced
      app.prevSummary = null;
      app.region = loaded instanceof LES.Region ? loaded : null;
      const w = app.region ? app.region.towns[0] : loaded;
      app.useWorld(w);
      app.focusPlayer(); // a played world opens on its player
      if (from) {
        LES.Keep.begin(app, from.run);
        if (app.region && from.shown > 0) app.selectTown(from.shown);
        if (from.selected >= 0 && app.world.people[from.selected] && app.selected < 0) app.select(from.selected);
        if (from.speed >= 0 && from.speed < SPEEDS.length) app.speedIdx = from.speed;
      }
      app.paused = true; renderSpeed();
      LES.Setup.close();
      if (!from) UI.toast(`📂 ${U.esc(T('save.loaded', { file: file.name, date: U.fmtDate(Math.max(0, w.day - 1)) }))}`);
      return true;
    } catch (e) {
      console.error(e);
      try { if (prevCountry && LES.Countries.active !== prevCountry) LES.Countries.use(prevCountry); } catch (e2) { console.error(e2); }
      showError(T('err.load', { file: file.name, msg: e.friendly ? (e.key ? T(e.key, e.p) : e.message) : T('err.loadDamaged') }));
      return false;
    }
  };

  // More sandbox actions (Dec 2026): one short confirmation, then the command is queued like Fate.
  app.askGod = function (id, kind) {
    const w = app.world, p = w.people[id], card = $('modal-card'), esc = U.esc;
    if (!p || !p.alive) return;
    card.onclick = null; card.classList.remove('wide');
    card.innerHTML = `<h1>${esc(T(`god.${kind}`))}: ${esc(P.name(p))}</h1><p class="lead">${esc(T(`god.${kind}.tip`))}</p><p class="note">${LES.God.intervened(w) ? esc(T('fate.already')) : T('fate.markHtml')}</p>
      <div class="modal-actions"><span class="spacer"></span><button class="ghost" id="god-cancel">${esc(T('ui.cancel'))}</button><button class="primary" id="god-go">${esc(T('god.go'))}</button></div>`;
    $('modal').classList.remove('hidden');
    $('god-cancel').onclick = () => $('modal').classList.add('hidden');
    $('god-go').onclick = () => { const out = LES.God.request(w, id, kind); $('modal').classList.add('hidden'); if (out.error) showError(out.error); else UI.toast(esc(T('god.queued', { name: P.name(p) }))); };
  };
  // Sandbox Fate (C09b): explain who is affected, offer to save a copy first, then queue the command.
  app.askFate = function (id) {
    const w = app.world, p = w.people[id], card = $('modal-card');
    if (!p || !p.alive) return;
    const r = LES.God.resolve(w, id), im = r.p ? LES.God.impact(r.w, r.p) : null, esc = U.esc;
    card.onclick = null; card.classList.remove('wide');
    const kids = !im || !im.kids ? T('fate.kids.none') : im.soleCarer ? T('fate.kids.sole', { count: im.kids, sole: im.soleCarer }) : T('fate.kids.other', { count: im.kids });
    const estate = !im || !im.heirs ? T('fate.estate.none') : im.heirs === 1 ? T('fate.estate.child') : T('fate.estate.kids', { count: im.heirs });
    card.innerHTML = `<h1>${esc(T('fate.title', { name: P.name(p) }))}</h1>
      ${r.error ? `<p class="lead">${esc(r.error)}</p>` : `<p class="note">${esc(T('fate.who', { name: P.name(r.p), age: Math.floor(P.age(r.w, r.p)), town: LES.townName(r.w) }))}${im.partner ? esc(T('fate.partner', { other: P.name(im.partner) })) : ''}${im.stakes ? esc(T('fate.stakes', { count: im.stakes })) : ''}${esc(T('fate.stop'))}</p>
      <p class="lead">${esc(T('fate.lead', { name: P.name(p), kids, estate }))}${im.runs ? esc(T('fate.runs', { biz: im.runs })) : ''}${im.job ? esc(T('fate.job', { job: im.job })) : ''}${esc(T('fate.stop'))}</p>
      <p class="note">${LES.God.intervened(w) ? esc(T('fate.already')) : T('fate.markHtml')}</p>`}
      <div class="modal-actions">${r.error ? '' : `<button class="ghost" id="fate-save">${esc(T('fate.saveFirst'))}</button>`}<span class="spacer"></span><button class="ghost" id="fate-cancel">${esc(T('ui.cancel'))}</button>${r.error ? '' : `<button class="primary" id="fate-go">${esc(T('fate.confirm'))}</button>`}</div>`;
    $('modal').classList.remove('hidden');
    $('fate-cancel').onclick = () => $('modal').classList.add('hidden');
    if (r.error) return;
    $('fate-save').onclick = () => app.saveWorld();
    $('fate-go').onclick = () => {
      const out = LES.God.requestFate(w, id);
      $('modal').classList.add('hidden');
      if (out.error) showError(out.error); else UI.toast(esc(T(app.paused ? 'fate.toastPaused' : 'fate.toast', { name: P.name(p) })));
    };
  };

  app.renameTown = function () {
    const w = app.world, card = $('modal-card');
    if (!w) return;
    card.onclick = null; card.classList.remove('wide');
    card.innerHTML = `<h1>${U.esc(T('rename.title'))}</h1><p class="lead">${U.esc(T('rename.lead'))}</p>
      <div class="field"><label for="tn-input">${U.esc(T('rename.label'))}</label><input id="tn-input" type="text" maxlength="60"><div class="help" id="tn-msg">${U.esc(T('rename.help', { name: LES.C.TOWN_NAME }))}</div></div>
      <div class="modal-actions"><button class="ghost" id="tn-reset">${U.esc(T('rename.reset'))}</button><span class="spacer"></span><button class="ghost" id="tn-cancel">${U.esc(T('ui.cancel'))}</button><button class="primary" id="tn-save">${U.esc(T('ui.save'))}</button></div>`;
    $('tn-input').value = w.displayName || '';
    $('modal').classList.remove('hidden');
    const done = () => { $('modal').classList.add('hidden'); UI.update(true); };
    $('tn-cancel').onclick = () => $('modal').classList.add('hidden');
    $('tn-reset').onclick = () => { LES.setTownName(w, ''); done(); };
    $('tn-save').onclick = () => { const v = $('tn-input').value; if (v.trim() === '') { LES.setTownName(w, ''); done(); } else if (LES.setTownName(w, v)) done(); else $('tn-msg').textContent = T('rename.bad'); };
  };

  app.showEnd = function () {
    const w = app.world, card = $('modal-card');
    card.onclick = null; card.classList.remove('wide');
    card.innerHTML = `<h1>${U.esc(T('end.title'))}</h1>
      <p class="lead">${U.esc(w.endReason === 'extinct' ? T('end.extinct') : T('end.years', { count: w.cfg.horizonYears }))} ${U.esc(w.winner ? T('end.winner', { name: P.name(w.people[w.winner.pid]) }) : T('end.nobody'))}</p>
      <p>${U.esc(T('end.open'))}</p>
      <div class="modal-actions"><button class="ghost" id="end-csv">${U.esc(T('end.csv'))}</button><span class="spacer"></span><button class="ghost" id="end-close">${U.esc(T('end.keep'))}</button>${app.region ? '' : `<button class="ghost" id="end-cmp">${U.esc(T('end.compare', { label: LES.Compare.label(w.cfg) }))}</button>`}<button class="ghost" id="end-new">${U.esc(T('end.replay'))}</button><button class="primary" id="end-report">${U.esc(T('end.report'))}</button></div>`;
    $('modal').classList.remove('hidden');
    LES.Audio.setScene('report');
    $('end-close').onclick = () => $('modal').classList.add('hidden');
    $('end-report').onclick = () => LES.Report.open(w, app.prevSummary);
    $('end-csv').onclick = () => LES.Report.csv(w);
    if ($('end-cmp')) $('end-cmp').onclick = () => LES.Compare.open(app);
    $('end-new').onclick = () => LES.Setup.open(app, false);
  };

  app.select = function (id, center) {
    const w = app.world;
    if (!w || !w.people[id]) return;
    if (app.view === 'region') { app.view = 'town'; $('map-hint').textContent = MAP_HINT(); } // a person is shown on their town's map
    app.selected = id;
    if (UI.sheet) UI.sheet.atLeast('half'); // (phone and tablet: show who you picked)
    app.renderer.selectedId = id;
    if (center && w.people[id].alive) {
      const r = app.renderer;
      if (r.z < r.fitZoom() * 1.8) r.z = r.fitZoom() * 2.2;
      const pos = r.posOf(w.people[id], app.dayFrac, app.fast);
      r.centerOn(pos.x, pos.y, 1);
    }
    if (UI.tab !== 'person') UI.setTab('person'); else if (UI.panel) UI.panel(true);
    UI.update(true);
  };

  app.action = function (name, data) { // (data: the button's data-* values, e.g. data-kind for the sandbox actions)
    if (name === 'follow') app.renderer.follow = !app.renderer.follow;
    if (name === 'deselect') { app.selected = -1; app.renderer.selectedId = -1; app.renderer.follow = false; }
    if (name === 'bursa') UI.openBursa();
    if (name === 'pin') app.pinned = app.selected;
    if (name === 'unpin') app.pinned = -1;
    if (name === 'csv') LES.Report.csv(app.world);
    if (name === 'report') LES.Report.open(app.world, app.prevSummary);
    if (name === 'compare') LES.Compare.open(app);
    const sel = app.selected; // spectator tools: no simulation state is touched
    if (name === 'spotlight' && sel >= 0) LES.Spectator.toggleSpotlight(sel);
    if (name === 'bookmark' && sel >= 0) LES.Spectator.toggleBookmark(app.world, sel, false);
    if (name === 'bookmarkFamily' && sel >= 0) LES.Spectator.toggleBookmark(app.world, sel, true);
    if (name === 'celebrate' && sel >= 0) LES.Spectator.celebrate(sel);
    if (name === 'fate' && sel >= 0) { app.askFate(sel); return; }
    if (name === 'god' && sel >= 0 && data && data.kind) { app.askGod(sel, data.kind); return; } // more sandbox actions (Dec 2026)
    UI.update(true);
  };

  function safeStep() {
    const w = app.world;
    if (app.halt) return;
    try {
      if (app.region) app.region.step(); else w.step();
      if (w.date.lastOfMonth && w.date.month % 3 === 2 && !app.checkOff) {
        const errs = app.region ? app.region.checkInvariants() : w.checkInvariants();
        if (errs.length) { console.error('Invariant violations', errs); RS.halt(app, 'check', errs.slice(0, 12).join('\n')); }
      }
    } catch (e) {
      console.error(e);
      RS.halt(app, 'crash', e);
    }
  }

  // ---------------- Speed controls ----------------
  // Play/pause, then the speed in words with an arrow either side (Dec 2026 redesign): a click on the speed opens
  // the list of all eight, each with what it means, and the night skip and turbo switches. Keys 1-8 still work.
  // Four named paces and MAX (Dec 2026, evening retest "Remove 8"): the arrows step through these; the other speeds stay
  // in the list (below) and on the keys 1-8.
  const PACES = [2, 3, 4, 6, 7], PACE_KEY = { 2: 'slow', 3: 'normal', 4: 'story', 6: 'fast', 7: 'max' };
  const paceName = k => { const n = T(`speed.name.${k}`), p = PACE_KEY[k] ? T(`pace.${PACE_KEY[k]}`) : ''; return p && p.toLowerCase() !== n.toLowerCase() ? `${p} · ${n}` : n; };
  // (the bar shows the pace, then what it means in a span that phones leave out; the list has both)
  const paceBar = k => { const n = T(`speed.name.${k}`), full = paceName(k); return full === n ? U.esc(n) : `${U.esc(T(`pace.${PACE_KEY[k]}`))}<span> · ${U.esc(n)}</span>`; };
  app.PACES = PACES;
  function renderSpeed() {
    const el = $('speed'), i = app.speedIdx, open = el.dataset.open === '1', had = el.contains(document.activeElement) && document.activeElement.matches(':focus-visible') ? document.activeElement.dataset.s : null;
    const q = x => U.esc(x), ic = (n, z) => (LES.lineIcon ? LES.lineIcon(n, z + 4, 1.7) : '');
    el.innerHTML = `<button class="pause ${app.paused ? 'on' : ''}" data-s="pause" title="${q(T('speed.pause'))}" aria-label="${q(T('speed.pause'))}" aria-pressed="${!!app.paused}">${ic(app.paused ? 'play' : 'pause', 18)}</button>`
      + `<div class="spd-step"><button data-s="down" title="${q(T('speed.slower'))}" aria-label="${q(T('speed.slower'))}"${i <= 0 ? ' disabled' : ''}>${ic('chev-left', 16)}</button>`
      + `<button class="spd-now" data-s="menu" aria-haspopup="true" aria-expanded="${open}" title="${q(T('speed.choose'))}"><small>${q(T('speed.title'))}</small><b>${paceBar(i)}</b></button>`
      + `<button data-s="up" title="${q(T('speed.faster'))}" aria-label="${q(T('speed.faster'))}"${i >= SPEEDS.length - 1 ? ' disabled' : ''}>${ic('chev-right', 16)}</button></div>`
      + `<div class="pop speed-pop${open ? '' : ' hidden'}" role="menu">${PACES.concat(SPEEDS.map((x, k) => k).filter(k => !PACES.includes(k))).map(k => `<button data-s="${k}" role="menuitemradio" aria-checked="${k === i}" class="menu-item${k === i ? ' on' : ''}${PACES.includes(k) ? '' : ' minor'}"><b>${q(paceName(k))}</b><small>${q(T('speed.keyTip', { tip: T(`speed.tip.${k}`), n: k + 1 }))}</small></button>`).join('')}`
      + `<button data-s="night" class="menu-item toggle${app.skipNights ? ' on' : ''}" title="${q(T('speed.night'))}">🌙 ${q(T('speed.nightOn'))}</button>`
      + `<button data-s="turbo" class="menu-item toggle${app.turbo ? ' on' : ''}" title="${q(T('speed.turbo'))}">⚡ ${q(T('speed.turboOn'))}</button></div>`;
    if (had) { const b = [...el.querySelectorAll('button')].find(x => x.dataset.s === had && !x.disabled && x.getClientRects().length) || el.querySelector('.spd-now'); b.focus({ preventScroll: true }); } // (drawn again: the keyboard stays where it was)
  }
  app.renderSpeed = renderSpeed;
  app.setTurbo = function (on) {
    app.turbo = !!on; renderSpeed();
    LES.Store.set('les-turbo', app.turbo ? '1' : '0');
  };
  // byDirector = true when Director mode slows down for a shot; a speed the user picks
  // themselves always wins and cancels the Director's planned resume.
  app.speedDps = () => SPEEDS[app.speedIdx].dps;
  // Play a Life: an important decision waiting keeps the clock stopped (UI.lifeBlocked says why and shows it).
  const lifeBlocked = () => !!(UI.lifeBlocked && UI.lifeBlocked());
  app.setSpeed = function (i, byDirector) {
    if (lifeBlocked()) return;
    if (!byDirector) UI.director.resumeSpeed = null;
    app.speedIdx = i; app.paused = false; renderSpeed();
  };
  // The player's own choice (a button or a key), remembered for the next town; the game's own slowing down is not.
  app.pickSpeed = function (i) { if (lifeBlocked()) return; app.setSpeed(i); const k = PREFS(); k[lifeOn() ? 'life' : 'watch'] = i; LES.Store.set('les-speed', JSON.stringify(k)); };
  // A new town starts at the pace chosen last time (a day a second to watch, Story for a life, the first time); never faster than Story.
  const PREFS = () => { try { const v = JSON.parse(LES.Store.get('les-speed') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
  const lifeOn = () => !!(app.world && LES.Player.on(app.region ? app.region.base : app.world.cfg));
  app.firstSpeed = () => { const v = PREFS()[lifeOn() ? 'life' : 'watch']; return Number.isInteger(v) && v >= 0 && v < SPEEDS.length ? Math.min(v, 4) : lifeOn() ? 4 : 3; };
  // The town waits while a window (the first tour, a list of challenges, a question) is being read; nothing is missed behind it.
  const reading = () => !$('modal').classList.contains('hidden') || LES.Rescue.asking() || LES.Report.isOpen() || !!(UI.touring && UI.touring());
  app.reading = reading;
  app.togglePause = function () { if (app.world && app.world.ended) return; if (app.paused && lifeBlocked()) return; app.paused = !app.paused; renderSpeed(); if (app.paused) LES.Keep.save('pause'); };
  function stepDay() {
    if (!app.world || app.world.ended || lifeBlocked()) return;
    app.paused = true;
    safeStep();
    app.dayFrac = 0.25;
    renderSpeed();
    UI.update(true);
  }

  // ---------------- Simulation pump (10 days/s and faster) ----------------
  // Fast speeds simulate in short slices between animation frames (MessageChannel
  // tasks) instead of inside them, so the simulation is not tied to the frame rate:
  // a big town that is slow to draw no longer leaves the processor waiting. After a
  // while without a frame (45 ms, or about two simulated days in a huge town where
  // one day takes longer than that) the pump waits for the map to be drawn.
  // Turbo view: while the pump runs, the map and panels are redrawn only every TURBO_MS,
  // so the time a big town spends drawing goes to simulating instead (the days simulated
  // are exactly the same; only how often they are shown changes).
  const PUMP_MS = 14, TURBO_MS = 250;
  let lastDrawAt = 0;
  const pump = new MessageChannel();
  let pumpOn = false, pumpLast = 0, lastFrameAt = 0, pumpAfterFrame = false, stepMs = 2;
  // If the browser holds frames back (it throttles them to about one a second in a window
  // it thinks is covered, even though the page still counts as visible), the pump
  // carries on after FRAME_WAIT_MS instead of waiting for that frame.
  const FRAME_WAIT_MS = 50;
  const pumpNext = () => {
    if (performance.now() - lastFrameAt > U.clamp(1.6 * stepMs, 45, 150)) {
      pumpAfterFrame = true;
      clearTimeout(pumpNext.t);
      pumpNext.t = setTimeout(() => { if (pumpAfterFrame) { pumpAfterFrame = false; lastFrameAt = performance.now(); pump.port2.postMessage(0); } }, FRAME_WAIT_MS);
    } else pump.port2.postMessage(0);
  };
  const timedStep = () => {
    const t = performance.now();
    safeStep();
    stepMs = stepMs * 0.8 + (performance.now() - t) * 0.2;
  };
  // A town asked to stop (a goal reached; Play a Life: a decision or a big moment), in any town of a region.
  const pauseReq = () => { const w = app.world; if (!w) return null; if (w.pauseRequested) return w.pauseRequested; if (app.region) for (const t of app.region.towns) if (t.pauseRequested) return t.pauseRequested; return null; };
  const pumpWanted = () => {
    const w = app.world;
    return !!w && !app.paused && !w.ended && !pauseReq() && !reading() && SPEEDS[app.speedIdx].dps >= 10 && !document.hidden;
  };
  function kickPump() {
    if (pumpOn || !pumpWanted()) return;
    pumpOn = true; pumpLast = performance.now();
    pump.port2.postMessage(0);
  }
  pump.port1.onmessage = function () {
    if (!pumpWanted()) { pumpOn = false; return; }
    const w = app.world, sp = SPEEDS[app.speedIdx], t0 = performance.now();
    if (w.lastDay < 0) safeStep();
    if (sp.dps === Infinity) {
      while (performance.now() - t0 < PUMP_MS && !app.paused && !w.ended && !pauseReq()) timedStep();
      app.dayFrac = 0.3;
      pumpNext();
    } else {
      app.dayFrac += Math.min(0.25, (t0 - pumpLast) / 1000) * sp.dps;
      while (app.dayFrac >= 1 && !app.paused && !w.ended && !pauseReq() && performance.now() - t0 < PUMP_MS) { timedStep(); app.dayFrac -= 1; }
      if (app.dayFrac >= 1) {
        app.dayFrac = Math.min(app.dayFrac, 2); // can't keep up: run flat out, keep only a small backlog
        pumpNext();
      } else {
        // Nothing due yet: wait for the next day instead of spinning.
        setTimeout(() => pump.port2.postMessage(0), Math.max(1, (1 - app.dayFrac) / sp.dps * 1000));
      }
    }
    pumpLast = t0;
  };

  // ---------------- Main loop ----------------
  let last = performance.now(), clock = 1000, wakeUntil = 0, lastKey = '';
  for (const e of ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'keydown', 'keyup', 'touchmove', 'resize', 'les-lang']) window.addEventListener(e, () => { wakeUntil = performance.now() + 700; }, { capture: true, passive: true });
  app.wake = () => { wakeUntil = performance.now() + 700; };
  const stillKey = () => { const r = app.renderer, w = app.world, h = document.documentElement.dataset; return [app.view, r.cx, r.cy, r.z, r.vw, r.vh, r.dpr, r.rot, r.hoverId, r.selectedId, r.follow, r.overlay, r.roomOn, r.roomState, app.dayFrac, app.speedIdx, w && w.day, w && w.townVersion, h.design, h.theme, h.size].join('|'); };
  // The next picture is asked for whatever happens in this one: a fault in one frame is shown (window 'error'), it does not stop the clock for good.
  function frame(now) { try { drawFrame(now); } finally { requestAnimationFrame(frame); } }
  function drawFrame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    lastFrameAt = performance.now();
    const w = app.world;
    if (w && !app.paused && !w.ended && !reading()) {
      const sp = SPEEDS[app.speedIdx];
      app.fast = sp.dps >= 1;
      if (sp.dps >= 10) {
        kickPump(); // fast speeds step in the pump
      } else {
        if (w.lastDay < 0) safeStep();
        const festNight = LES.Ambience && app.world && LES.Ambience.festival(Math.max(0, app.world.lastDay)); // (festival nights are not skipped: lanterns and fireworks, overnight report)
        const ff = app.skipNights && sp.dps < 1 && LES.isNight(app.dayFrac) && !festNight ? NIGHT_FF : 1;
        app.dayFrac += dt * sp.dps * ff;
        let n = 0;
        while (app.dayFrac >= 1 && n < 40 && !app.paused && !w.ended) { safeStep(); app.dayFrac -= 1; n++; }
        if (app.dayFrac >= 1) app.dayFrac = 0;
      }
      if (pauseReq()) {
        app.pauseReason = pauseReq();
        for (const t of app.region ? app.region.towns : [w]) t.pauseRequested = null;
        app.paused = true;
        renderSpeed();
      }
      if (w.ended && !app.endShown) { app.endShown = true; app.paused = true; renderSpeed(); app.showEnd(); }
    }
    // The top speed always uses the turbo view (it used to be slower than 100 days a second, because drawing took the time).
    const turboSkip = (app.turbo || SPEEDS[app.speedIdx].dps === Infinity) && pumpOn && !!w && !app.paused && now - lastDrawAt < TURBO_MS;
    // Paused, with nothing touched, nothing moved and nothing left to paint: the picture on screen is still right (one look every half second).
    const still = !!w && app.paused && now > wakeUntil && now - lastDrawAt < 500 && !(app.renderer.tiles && app.renderer.tiles.pending) && stillKey() === lastKey;
    if (!app.paused) clock += dt * 1000; // (what moves by itself, like smoke and rain, stands still with the town)
    if (w && !turboSkip && !still) {
      lastDrawAt = now; { const k = stillKey(); if (k !== lastKey) { lastKey = k; wakeUntil = Math.max(wakeUntil, now + 700); } }
      app.renderer.richIds = app.richIds();
      if (app.view === 'region' && app.region) app.regionView.draw(app, clock);
      else app.renderer.frame(app.dayFrac, app.fast && !app.paused, clock);
      const note = app.view !== 'region' && app.renderer.roomState === 'paused';
      if (note !== app._roomNote) { app._roomNote = note; $('room-note').classList.toggle('hidden', !note); }
      if (LES.Album) LES.Album.tick(app, now);
      LES.Keep.tick();
      if (app.awaiting && app.world) { const s = (app.region ? app.region.towns[0] : app.world).player; if (!s || !s.waiting) { if (app.speedIdx === 6) app.speedIdx = app.firstSpeed(); app.awaiting = false; renderSpeed(); app.focusPlayer(); UI.toast(U.esc(T('teach.born', { name: s && app.world.people[s.id] ? P.name(app.world.people[s.id]) : '' }))); } }
      UI.update(false);
    }
    if (w) UI.directorTick(now);
    LES.Audio.tick(app);
    if (pumpAfterFrame) { pumpAfterFrame = false; lastFrameAt = performance.now(); pump.port2.postMessage(0); }
  }

  // ---------------- Input ----------------
  // Sound button state and the music / effects volume sliders next to it.
  function showSound(on) {
    const b = $('btn-sound');
    LES.iconOnly(b, on ? 'volume' : 'volume-x');
    b.classList.toggle('on', on);
    if (!on) $('vol-pop').classList.add('hidden'); // the sliders only appear while hovering (see initVolumeHover)
    $('vol-music').value = Math.round(LES.Audio.music * 100);
    $('vol-sfx').value = Math.round(LES.Audio.sfx * 100);
  }

  // Turn the view a quarter (1 = to the left, -1 = to the right, 0 = back to north at the top right). Remembered.
  app.turnView = function (d) {
    const r = app.renderer; if (!app.world || app.view === 'region') return;
    LES.IsoTurn.save(d ? r.turnView(d) : r.turnView(0, 0)); app.showTurn();
  };
  app.showTurn = function () { const r = app.renderer, i = document.getElementById('compass-arm'); if (i) i.style.transform = `rotate(${[63, -63, -117, 117][r.rot || 0]}deg)`; };
  app.toggleSound = () => { const on = LES.Audio.toggle(); showSound(on); return on; };

  function initInput() {
    const cv = $('map'), r = app.renderer, tip = $('tooltip');
    let drag = null;
    const inRegion = () => app.view === 'region' && app.region;
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, moved: false }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      const rect = cv.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      if (inRegion()) { // region view: hover a town
        if (drag) return;
        const i = app.regionView.pick(app.region, sx, sy);
        app.regionView.hover = i;
        cv.style.cursor = i >= 0 ? 'pointer' : '';
        if (i >= 0) {
          tip.innerHTML = `<b>${U.esc(LES.townName(app.region.towns[i]))}</b>${U.esc(T('rv.open'))}`;
          tip.style.left = `${Math.min(sx + 14, rect.width - 240)}px`; tip.style.top = `${sy + 14}px`;
          tip.classList.remove('hidden');
        } else tip.classList.add('hidden');
        return;
      }
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (drag.moved || Math.abs(dx) + Math.abs(dy) > 4) {
          drag.moved = true;
          cv.classList.add('dragging');
          r.pan(dx, dy);
          drag.x = e.clientX; drag.y = e.clientY;
        }
        return;
      }
      const id = r.pick(sx, sy);
      r.hoverId = id;
      if (id >= 0 && app.world) {
        const w = app.world, p = w.people[id];
        const s = p.plan && p.plan.length ? p.plan[app.dayFrac * 1440 < LES.SLOT_B ? 0 : 1] || p.plan[0] : null;
        tip.innerHTML = `<b>${U.esc(P.name(p))}</b>${Math.floor(P.age(w, p))} yrs · ${C.STRATEGY_NAMES[p.strategy]}<br>${s ? `${LES.Actions.ICONS[s.act] || ''} ${U.esc(s.label)}<br>` : ''}<span class="gold">${U.fmtMoney(p.nw)}</span>`;
        tip.style.left = `${Math.min(sx + 14, rect.width - 240)}px`;
        tip.style.top = `${sy + 14}px`;
        tip.classList.remove('hidden');
        cv.style.cursor = 'pointer';
      } else {
        const label = LES.Room && LES.Room.pickItem(r, sx, sy); // a keepsake in the inside view: whose it is
        const bid = !label && !r.roomState && app.world ? r.pickBuilding(sx, sy) : -1, b = bid >= 0 ? app.world.town.buildings[bid] : null; // (a building: its name and who lives there, Dec 2026)
        if (label) { tip.textContent = label; tip.style.left = `${Math.min(sx + 14, rect.width - 240)}px`; tip.style.top = `${sy + 14}px`; tip.classList.remove('hidden'); }
        else { // a building: the name sign above the building (js/render/iso-signs.js), no box at the mouse
          tip.classList.add('hidden'); if (b && r.hoverB !== bid) { const n = b.home ? app.world.living.filter(q => q.alive && !q.away && q.homeId === bid).length : 0; r.hoverNote = n ? T('tip.lives', { n, count: n }) : ''; }
        }
        r.hoverB = b ? bid : -1; cv.style.cursor = b ? 'pointer' : '';
      }
      if (id >= 0) r.hoverB = -1; // (a person in front of it: the person's own box)
    });
    cv.addEventListener('pointerup', e => {
      cv.classList.remove('dragging');
      if (inRegion()) {
        const rect = cv.getBoundingClientRect(), i = app.regionView.pick(app.region, e.clientX - rect.left, e.clientY - rect.top);
        if (drag && !drag.moved && i >= 0) app.selectTown(i);
        drag = null;
        return;
      }
      if (drag && !drag.moved) {
        const rect = cv.getBoundingClientRect();
        const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
        const badge = r.pickBadge(sx, sy); // '+N' over a crowded place: show the place and who is there
        const id = badge >= 0 ? -1 : r.pick(sx, sy);
        if (badge >= 0) UI.showBuilding(badge);
        else if (id >= 0) app.select(id, false);
        else {
          const bid = r.pickBuilding(sx, sy);
          if (bid >= 0) {
            r.selectedBuilding = bid;
            if (app.world.town.buildings[bid].kind === 'bursa') UI.openBursa();
            UI.setTab('place');
          }
        }
      }
      drag = null;
    });
    cv.addEventListener('pointerleave', () => { tip.classList.add('hidden'); r.hoverId = r.hoverB = -1; });
    // Scrolling out past the whole town (after a short pause at the limit) opens the region
    // view; scrolling in over a town there opens that town.
    let atMinSince = 0;
    const atMin = () => r.z <= r.fitZoom() * 0.9 + 1e-9;
    cv.addEventListener('wheel', e => {
      e.preventDefault();
      const rect = cv.getBoundingClientRect(), sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      if (inRegion()) { const i = app.regionView.pick(app.region, sx, sy); if (e.deltaY < 0 && i >= 0) app.selectTown(i); return; }
      if (e.deltaY > 0 && app.region && atMin() && performance.now() - atMinSince > 350) { app.showRegion(); return; }
      const was = atMin();
      r.zoomAt(sx, sy, e.deltaY < 0 ? 1.15 : 1 / 1.15);
      if (atMin() && !was) atMinSince = performance.now();
    }, { passive: false });
    // Volume sliders: shown while the mouse is over the sound button (sound on), kept for
    // a second after it leaves, and kept as long as the mouse is over the sliders themselves.
    {
      const pop = $('vol-pop'), btn = $('btn-sound');
      let timer = 0, dragging = false;
      const show = () => { clearTimeout(timer); if (LES.Audio.on) pop.classList.remove('hidden'); };
      const hideSoon = () => { clearTimeout(timer); timer = setTimeout(() => { if (!dragging && !pop.matches(':hover') && !btn.matches(':hover')) pop.classList.add('hidden'); }, 1000); };
      btn.addEventListener('mouseenter', show); btn.addEventListener('mouseleave', hideSoon);
      pop.addEventListener('mouseenter', show); pop.addEventListener('mouseleave', hideSoon);
      pop.addEventListener('pointerdown', () => { dragging = true; });
      window.addEventListener('pointerup', () => { if (dragging) { dragging = false; hideSoon(); } }); // finished adjusting (even if released outside)
      btn.addEventListener('click', () => { if (LES.Audio.on) { show(); hideSoon(); } });
    }
    $('vol-music').addEventListener('input', e => LES.Audio.setMusicVolume(Number(e.target.value) / 100));
    $('vol-sfx').addEventListener('input', e => LES.Audio.setSfxVolume(Number(e.target.value) / 100));
    $('vol-sfx').addEventListener('change', () => LES.Audio.play('chime', true)); // preview
    $('map-tools').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !b.dataset.z) return; // (the View button opens its menu: js/ui/shell.js)
      if (b.dataset.z === 'sound') { app.toggleSound(); return; }
      if (b.dataset.z === 'signs') { LES.IsoSigns.set(!LES.IsoSigns.on()); b.classList.toggle('on', LES.IsoSigns.on()); return; } // name signs over the buildings
      if (b.dataset.z === 'room') { // inside view on/off (remembered); turning it on follows the selected person
        r.roomOn = !r.roomOn;
        b.classList.toggle('on', r.roomOn);
        LES.Store.set('les-room', r.roomOn ? '1' : '0');
        if (r.roomOn && r.selectedId >= 0) r.follow = true;
        return;
      }
      if (b.dataset.z === 'director') {
        const d = UI.director;
        d.on = !d.on;
        b.classList.toggle('on', d.on);
        if (!d.on) {
          r.follow = false;
          $('caption').classList.add('hidden');
          if (d.resumeSpeed !== null) app.setSpeed(d.resumeSpeed, true); // leave slow motion
          d.resumeSpeed = null; d.until = 0;
        }
        return;
      }
      if (inRegion()) { if (b.dataset.z === 'in' || b.dataset.z === 'fit') app.selectTown(app.world.townIdx); return; }
      if (b.dataset.z === 'out' && app.region && atMin()) { app.showRegion(); return; }
      if (b.dataset.z === 'turnL' || b.dataset.z === 'turnR' || b.dataset.z === 'north') { app.turnView(b.dataset.z === 'turnL' ? 1 : b.dataset.z === 'turnR' ? -1 : 0); return; }
      if (b.dataset.z === 'fit') { r.fit(true); r.follow = false; }
      else r.zoomAt(r.midX, r.midY, b.dataset.z === 'in' ? 1.3 : 1 / 1.3);
    });
    const ov = $('overlay');
    app.fillOverlays = () => { // the class overlay names the country's classes (B40/M40/T20, Bottom 40%...)
      const S = LES.Society, cls = S ? ` (${S.CLASSES.map(S.shortT).join('/')})` : '', keep = ov.value;
      ov.innerHTML = LES.Extras.OVERLAYS.map(([k, l]) => `<option value="${k}">${U.esc(LES.I18n.g(l))}${k === 'class' ? cls : ''}</option>`).join('');
      if (keep) ov.value = keep;
    };
    app.fillOverlays();
    // The key to the map colours (Dec 2026): under the View button while a colour mode is on.
    app.overlayKey = () => {
      let k = $('ov-key');
      if (!k) { k = document.createElement('div'); k.id = 'ov-key'; k.className = 'ov-key hidden'; $('map-wrap').appendChild(k); }
      const rows = r.overlay && r.overlay !== 'none' && app.world && !inRegion() ? LES.Extras.legend(app.world, r.overlay) : [];
      k.classList.toggle('hidden', !rows.length);
      if (rows.length) k.innerHTML = `<b>${U.esc(ov.options[ov.selectedIndex] ? ov.options[ov.selectedIndex].textContent : '')}</b>${rows.map(([c, l]) => `<span><i style="background:${c}"></i>${U.esc(l)}</span>`).join('')}`;
    };
    ov.addEventListener('change', () => { r.overlay = ov.value; ov.blur(); app.overlayKey(); });
    window.addEventListener('les-lang', () => app.overlayKey());
    $('speed').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const s = b.dataset.s, el = $('speed');
      if (s === 'pause') app.togglePause();
      else if (s === 'menu') { el.dataset.open = el.dataset.open === '1' ? '' : '1'; renderSpeed(); return; }
      else if (s === 'down') { const d = PACES.filter(k => k < app.speedIdx); app.pickSpeed(d.length ? d[d.length - 1] : Math.max(0, app.speedIdx - 1)); } // (the arrows go pace to pace)
      else if (s === 'up') { const u = PACES.find(k => k > app.speedIdx); app.pickSpeed(u !== undefined ? u : Math.min(SPEEDS.length - 1, app.speedIdx + 1)); }
      else if (s === 'night') { app.skipNights = !app.skipNights; LES.Store.set('les-nights', app.skipNights ? '1' : '0'); renderSpeed(); return; }
      else if (s === 'turbo') { app.setTurbo(!app.turbo); return; }
      else { el.dataset.open = ''; app.pickSpeed(Number(s)); renderSpeed(); }
      document.activeElement.blur(); // so Space toggles pause instead of re-clicking
    });
    $('btn-step').addEventListener('click', () => { stepDay(); $('btn-step').blur(); });
    $('btn-sound').addEventListener('click', () => app.toggleSound()); // (in the menu now: js/ui/shell.js)
    $('play-badge').addEventListener('click', () => app.focusPlayer());
    // Create a person mid-game (the same creator as Leaders → ★ My cast; "Save and add to town").
    app.createPerson = () => { if (!app.world || app.world.ended || !$('modal').classList.contains('hidden')) return; app.paused = true; renderSpeed(); UI.openCastCreator(-1); };
    $('btn-cast').addEventListener('click', () => { app.createPerson(); $('btn-cast').blur(); });
    $('btn-save').addEventListener('click', () => app.saveWorld());
    $('btn-about').addEventListener('click', () => LES.Rescue.about(app));
    $('btn-new').addEventListener('click', () => { app.paused = true; renderSpeed(); LES.Setup.open(app, false); });
    $('btn-report').addEventListener('click', async () => { if (app.world && app.world.day < 365 && !app.halt && await LES.Rescue.ask({ title: T('rp.early.t'), body: T('rp.early'), buttons: [['', T('rp.early.no'), 'primary'], ['yes', T('rp.early.yes')]] }) !== 'yes') return; if (UI.guideDone) UI.guideDone('report'); try { LES.Report.open(app.world, app.prevSummary); } catch (e) { console.error(e); showError(T('err.report', { msg: e.message })); } });
    // Rename the town shown (C08): a display label only; past log lines and paper issues keep their names.
    const sub = $('town-sub');
    if (sub) { sub.title = T('ui.rename.tip'); sub.style.cursor = 'pointer'; sub.addEventListener('click', () => app.renameTown()); }
    window.addEventListener('keydown', e => {
      if (LES.Setup.isOpen() || !$('modal').classList.contains('hidden') || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
      // Space pauses, unless the keyboard is on a button or link: then Space presses it, as everywhere else (overnight
      // report B3). After a mouse click the button is not keyboard-focused (:focus-visible), so Space still pauses.
      const ae = document.activeElement, keyFocus = ae && ae !== document.body && ae.matches(':focus-visible') && !ae.closest('#year-card') && ae.closest('button, a[href], summary, [role=button], [role=tab], [role=menuitem], [role=checkbox], [role=switch], [role=radio]'); // (the New Year card comes by itself: Space still pauses)
      if (e.code === 'Space') { if (keyFocus) return; e.preventDefault(); app.togglePause(); }
      else if (e.key >= '1' && e.key <= '8') app.pickSpeed(Number(e.key) - 1);
      else if (e.key === 's' || e.key === 'S') stepDay();
      else if (e.key === 'f' || e.key === 'F') app.action('follow');
      else if ((e.key === 'q' || e.key === 'Q' || e.key === 'e' || e.key === 'E') && !e.ctrlKey && !e.metaKey && !e.altKey) app.turnView(e.key.toLowerCase() === 'q' ? 1 : -1);
      else if (e.key === 't' || e.key === 'T') app.setTurbo(!app.turbo);
      else if (e.key === 'p' || e.key === 'P') app.createPerson();
      else if (e.key === 'Escape') { if (inRegion()) app.selectTown(app.world.townIdx); else app.action('deselect'); }
    });
    window.addEventListener('resize', () => r.resize());
    // The map with the keyboard (evening retest 3.14): when the map has focus, the arrow keys move it, + and - zoom
    // (around the middle) and 0 fits the town. In a group of towns the arrow keys do nothing.
    $('map').addEventListener('keydown', e => {
      if (inRegion()) return;
      const step = 60 * (e.shiftKey ? 4 : 1), cx = r.midX, cy = r.midY;
      const move = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
      if (move) { e.preventDefault(); r.follow = false; r.pan(move[0], move[1]); return; }
      if (e.key === '+' || e.key === '=') { e.preventDefault(); r.zoomAt(cx, cy, 1.25); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); r.zoomAt(cx, cy, 0.8); }
      else if (e.key === '0') { e.preventDefault(); const b = document.querySelector('#map-tools [data-z=fit]'); if (b) b.click(); }
    });
  }

  window.addEventListener('error', e => showError(T('err.unexpected', { msg: e.message })));
  // PL-17: a language switch redraws what code drew (the speed bar, the map hint, the panels).
  window.addEventListener('les-lang', () => { try { renderSpeed(); if (app.fillOverlays) app.fillOverlays(); const h = $('map-hint'); if (h) h.textContent = app.view === 'region' ? T('ui.regionHint') : MAP_HINT(); const sub = $('town-sub'); if (sub) sub.title = T('ui.rename.tip'); UI.update(true); } catch (e) { /* before the app is ready */ } });

  function boot() {
    app.renderer = new LES.Renderer($('map')); app.renderer._rot = LES.IsoTurn.saved(); $('btn-signs').classList.toggle('on', LES.IsoSigns.on());
    try { app.renderer.roomOn = localStorage.getItem('les-room') !== '0'; } catch (e) { app.renderer.roomOn = true; }
    $('btn-room').classList.toggle('on', app.renderer.roomOn);
    LES.Portrait.startBlinking(() => app.world);
    app.regionView = new LES.RegionView(app.renderer);
    UI.init(app);
    initInput();
    RS.init(); LES.Keep.init(app);
    app.newWorld(Object.assign({}, LES.DEFAULTS));
    app.paused = true;
    renderSpeed();
    if (LES.Audio.wasOn()) { LES.Audio.setOn(true); showSound(true); } // starts at the first click (browser rule)
    { const c = LES.Setup.last(); if (c) app.lastCfg = Object.assign({}, app.lastCfg, c); } // the settings of the last visit
    LES.Setup.open(app, true); LES.Setup.findKept(app, true);
    LES.I18n.apply(document); // names for the buttons that show only a picture (English too)
    if (LES.I18n.saved() !== LES.I18n.lang()) LES.I18n.set(LES.I18n.saved(), () => { delete document.documentElement.dataset.wait; if (!$('modal').classList.contains('hidden')) LES.Setup.open(app, true); }); // the reader's language from last time
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (app.renderer.tiles) app.renderer.tiles.reset(); UI.update(true); });
    requestAnimationFrame(frame);
  }
  boot();
})(globalThis.LES = globalThis.LES || {});
