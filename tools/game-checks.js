// Checks on the real game page (index.html), run by `python tools/test.py game`. The test page (tests.html) does not load
// js/main.js, so what only the game itself does (starting, stopping, loading, asking) is checked here. Each check gets a fresh
// page with empty storage. ok(name, condition, detail) records one result.
(function () {
  const A = LES_APP, UI = LES.UI, T = (k, p) => LES.I18n.t(k, p), $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const wait = ms => new Promise(r => setTimeout(r, ms)), until = async (f, ms = 40000) => { const t0 = performance.now(); while (performance.now() - t0 < ms) { if (f()) return true; await wait(30); } return !!f(); };
  const shown = s => { const e = $(s); return !!e && !e.classList.contains('hidden') && e.getClientRects().length > 0; };
  const start = (c, sure = true) => new Promise(r => A.startWorld(Object.assign({}, LES.DEFAULTS, { founders: 60, seed: 'gc' }, c), () => { LES.Setup.close(); r(A.world); }, sure));
  const days = n => { for (let i = 0; i < n; i++) (A.region || A.world).step(); UI.update(true); };
  const key = (k, code) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k, code: code || k, bubbles: true, cancelable: true }));
  const quiet = () => { A.paused = true; A.renderSpeed(); };
  const file = (text, name = 't.json') => new File([text], name);
  const gz = async text => new Uint8Array(await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  const G = window.LES_GAME = { checks: {} }, C = G.checks;
  G.run = async name => { const out = []; try { await C[name]((n, c, d) => out.push([n, !!c, d === undefined ? '' : String(d)])); } catch (e) { out.push([`${name} ran to the end`, false, String(e.stack || e)]); } return out; };

  // ---- Batch 1.2: a town that stopped stays stopped ----
  C.crashLatch = async ok => {
    const w = await start(); quiet(); days(3);
    let calls = 0; w.step = () => { calls++; throw new Error('forced fault'); };
    A.paused = false; await until(() => !!A.halt);
    if (!A.halt) $('#btn-step').click();
    ok('A fault in a day stops the town and shows the box', A.halt && A.halt.kind === 'crash' && shown('#halt-banner') && A.paused);
    ok('The box is announced (role alert) and offers a copy, the details and a restart', $('#halt-banner').getAttribute('role') === 'alert' && ['save', 'copy', 'reload', 'x'].every(k => $(`#halt-banner [data-h=${k}]`)));
    ok('The details name the seed, the day and the fault', /seed gc/.test(A.halt.details) && /forced fault/.test(A.halt.details) && /day \d+/.test(A.halt.details));
    const n = calls;
    for (let i = 0; i < 8; i++) key(String(i + 1), `Digit${i + 1}`);
    key(' ', 'Space'); key('s', 'KeyS'); $('#btn-step').click(); for (const b of ['pause', 'up', 'down']) { const e = $(`#speed [data-s=${b}]`); if (e) e.click(); }
    A.setSpeed(7); A.togglePause(); await wait(500);
    ok('Play, every speed key, the arrows, Space and +1 day do not run it again', calls === n && A.paused, `${calls} calls, was ${n}`);
    window.dispatchEvent(new ErrorEvent('error', { message: 'another problem' }));
    ok('A later message does not cover or replace the box', shown('#halt-banner') && /another problem/.test($('#error-banner').textContent));
    $('#halt-banner [data-h=x]').click();
    ok('It can be closed; the town stays stopped', !shown('#halt-banner') && !!A.halt && A.paused);
    $('#speed [data-s=pause]').click();
    ok('Pressing Play then shows it again', shown('#halt-banner') && calls === n);
    delete w.step; // (a save cannot hold the forced fault)
    let name = ''; const cl = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { name = this.download; };
    $('#halt-banner [data-h=save]').click(); await until(() => $('#halt-banner .said').textContent); HTMLAnchorElement.prototype.click = cl;
    ok('Save a copy works and marks the file', /stopped/.test(name) && $('#halt-banner .said').textContent === T('rs.savedCopy'), name);
    await start({ seed: 'gc2' }); const d0 = A.world.day; A.paused = false; A.setSpeed(5); await wait(900); quiet();
    ok('Another town runs normally', !A.halt && !shown('#halt-banner') && A.world.day > d0, `day ${d0} to ${A.world.day}`);
  };
  C.checkLatch = async ok => {
    const w = await start(); quiet(); const real = w.checkInvariants; w.checkInvariants = () => ['forced mistake'];
    A.setSpeed(6); await until(() => !!A.halt, 20000);
    const at = w.day; await wait(400);
    ok('A failed consistency check stops the town like a fault', A.halt && A.halt.kind === 'check' && shown('#halt-banner') && w.day === at, `day ${at}`);
    ok('Its details hold the mistake', A.halt && /forced mistake/.test(A.halt.details));
    $('#halt-banner [data-h=on]').click(); A.setSpeed(6); await wait(900); quiet();
    ok('"Keep playing" is a choice the player can make', !A.halt && w.day > at, `day ${at} to ${w.day}`);
    w.checkInvariants = real;
  };

  // ---- Batch 1.3: a question before an unsaved town is replaced ----
  C.replaceAsks = async ok => {
    const w = await start({ seed: 'fresh' }); quiet(); days(5);
    let went = false; A.startWorld(Object.assign({}, LES.DEFAULTS, { founders: 40, seed: 'n1' }), () => { went = true; });
    await until(() => went); ok('A fresh town is replaced without a question', went && !LES.Rescue.asking() && A.world !== w); LES.Setup.close();
    const old = await start({ seed: 'aged' }); quiet(); days(45); const h = old.hash();
    const paths = {
      'a new world from the setup': async () => { LES.Setup.open(A, false); await wait(150); $('#set-start').click(); },
      'a challenge': async () => { LES.Challenges.open(A); await wait(60); $('[data-ch]').click(); },
      'a loaded file': async () => { A.loadWorld(file(LES.Save.toJSON(old))); },
    };
    for (const k in paths) {
      await paths[k](); await until(() => shown('#ask'), 3000);
      ok(`Before ${k}: the player is asked`, shown('#ask') && $('#ask').getAttribute('role') === 'alertdialog' && $('#ask').contains(document.activeElement));
      key('Escape'); await wait(150);
      ok(`Before ${k}: Esc keeps the town as it was`, !shown('#ask') && A.world === old && old.hash() === h && old.day === 45); LES.Setup.close(); $('#modal').classList.add('hidden');
    }
    let done = false; A.startWorld(Object.assign({}, LES.DEFAULTS, { founders: 40, seed: 'n2' }), () => { done = true; });
    await until(() => shown('#ask')); $('#ask [data-a=go]').click(); await until(() => done);
    ok('"Go on without saving" starts the new town', done && A.world !== old && A.world.cfg.seed === 'n2'); quiet(); days(40);
    const cl = HTMLAnchorElement.prototype.click; let name = ''; HTMLAnchorElement.prototype.click = function () { name = this.download; };
    done = false; A.startWorld(Object.assign({}, LES.DEFAULTS, { founders: 40, seed: 'n3' }), () => { done = true; });
    await until(() => shown('#ask')); $('#ask [data-a=save]').click(); await until(() => done); HTMLAnchorElement.prototype.click = cl;
    ok('"Save it, then go on" saves first', done && /n2/.test(name), name);
  };

  // ---- Batch 1.4: files that are too big, wrong, or double ----
  C.imports = async ok => {
    const w = await start({ seed: 'keep' }); quiet(); days(20); const h = w.hash(), j = LES.Save.toJSON(w);
    const same = () => A.world === w && w.hash() === h && LES.Save.toJSON(w).replace(/"saved":"[^"]*",/, '') === j.replace(/"saved":"[^"]*",/, ''), said = () => $('#error-banner span').textContent;
    const bomb = await gz('a'.repeat(120e6)), t0 = performance.now();
    ok('A small file that unpacks into 120 MB of rubbish is refused early', await A.loadWorld(new File([bomb], 'bomb.json.gz'), true) === false && said().includes(T('err.notSave')) && same(), `${bomb.length} bytes, ${Math.round(performance.now() - t0)} ms`);
    ok('A file over the size limit is refused unread', await A.loadWorld({ name: 'huge.json', size: 5e9, slice() { throw new Error('read'); } }, true) === false && said().includes(T('err.tooBig')) && same());
    ok('A damaged file is refused in plain words', await A.loadWorld(file(j.slice(0, j.length / 2)), true) === false && said().includes(T('err.loadDamaged')) && same());
    const big = `${j.slice(0, -1)},"pad":"${'x'.repeat(12e6)}"}`;
    ok('A large real save (over 12 MB) still loads', await A.loadWorld(new File([await gz(big)], 'big.json.gz'), true) === true && A.world.hash() === h); quiet();
    const p = (n, i) => Object.assign(LES.Cast.blank(), { id: `x${i}`, first: n, last: 'Test', age: 30 }), list = [p('Aina', 1), p('Ben', 2)], f = x => new File([JSON.stringify(x)], 'cast.json');
    const a = await UI.castImport(f(list)), b = await UI.castImport(f(list.concat(p('Chen', 3))));
    ok('My cast: people already in the list are left out, and it says so', a.added === 2 && b.added === 1 && b.same === 2 && UI.castRoster().length === 3 && b.msg === T('ca.importedSome', { n: 1, count: 1, same: 2 }), b.msg);
    let msg = ''; try { await UI.castImport(f(Array.from({ length: 3000 }, (_, i) => p(`N${i}`, i)))); } catch (e) { msg = e.friendly ? e.message : `? ${e.message}`; }
    ok('My cast: a list of 3,000 people is refused and nothing is added', msg === T('ca.tooBig', { max: UI.CAST_MAX }) && UI.castRoster().length === 3, msg);
  };
  C.storageFull = async ok => {
    const w = await start(); quiet(); days(2); const set = Storage.prototype.setItem;
    Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); };
    try {
      LES.Spectator.toggleBookmark(w, w.living[0].id, false);
      ok('A bookmark that could not be kept is said', shown('#error-banner') && $('#error-banner').textContent.includes(T('store.fullData')));
      $('#error-banner .x').click(); ok('The message can be closed', !shown('#error-banner'));
      const r = await UI.castImport(new File([JSON.stringify([Object.assign(LES.Cast.blank(), { first: 'Q', last: 'Q' })])], 'c.json'));
      ok('An import that could not be kept does not claim it worked', r.added === 0 && !r.msg && UI.castRoster().length === 0 && shown('#error-banner'));
      $('#error-banner .x').click(); A.setTurbo(true); const once = shown('#error-banner'); if (once) $('#error-banner .x').click(); A.setTurbo(false);
      ok('A setting that could not be kept is said once', once && !shown('#error-banner'));
    } finally { Storage.prototype.setItem = set; }
  };

  // ---- Batch 1.5: a map that does not arrive ----
  C.lazyMaps = async ok => {
    const w = await start(); quiet(); days(3); const h = w.hash(), add = document.head.appendChild; LES.TownMaps.WAIT = 400;
    const block = how => { document.head.appendChild = function (el) { if (/maps\//.test(el.src || '')) { if (how === 'fail') setTimeout(() => el.onerror(new Event('error')), 5); return el; } return add.call(this, el); }; };
    const open = () => new Promise(r => { A.startWorld(Object.assign({}, LES.DEFAULTS, { founders: 40, seed: 'm', town1Type: 'resort' }), () => r('started'), true); setTimeout(() => r('no'), 1500); });
    for (const how of ['fail', 'hang']) {
      block(how); const r = await open();
      ok(`A map file that ${how === 'fail' ? 'cannot be read' : 'never answers'}: a plain message, and the old town is still there`, r === 'no' && $('#error-banner').textContent.includes(T('ui.mapFail')) && A.world === w && w.hash() === h && !A._starting);
      $('#error-banner .x').click();
    }
    let msg = ''; const cfg = w.cfg.townType; w.cfg.townType = 'resort'; try { await LES.Compare.run(w, null, 'classic'); } catch (e) { msg = e.message; } w.cfg.townType = cfg;
    ok('Compare says the same instead of failing with a technical text', msg === T('ui.mapFail'), msg);
    document.head.appendChild = add; LES.TownMaps.WAIT = 20000;
    ok('Trying again works', await open() === 'started' && A.world.town.map.startsWith('resort'));
  };

  // ---- Batch 1.6: settings that cannot be ----
  C.unknownCountry = async ok => {
    const w = await start(); quiet(); days(3); const h = w.hash(), bad = Object.assign({}, LES.DEFAULTS, { country: 'atlantis' });
    let v = null; try { v = LES.validateConfig(bad); } catch (e) { v = { blockers: [], err: e.message }; }
    ok('Checking settings with an unknown country gives a message, not a fault', v.blockers.length > 0 && !v.err, v.err || v.blockers[0]);
    let threw = ''; try { A.startWorld(bad, null, true); A.startWorld(Object.assign({}, bad, { towns: '3' }), null, true); } catch (e) { threw = e.message; }
    ok('Starting such a town: a message, and the town on screen is untouched', !threw && shown('#error-banner') && A.world === w && w.hash() === h && LES.Countries.active === 'my', threw);
  };

  // ---- Batch 1.7: the button inside a downloaded report ----
  C.reportButton = async ok => {
    const w = await start(); quiet(); days(40);
    const fr = document.createElement('iframe'); document.body.appendChild(fr);
    await new Promise(r => { fr.onload = r; fr.srcdoc = LES.Report.html(w, null, false, true); });
    let err = '', name = ''; fr.contentWindow.onerror = m => { err = m; return true; }; fr.contentWindow.HTMLAnchorElement.prototype.click = function () { name = this.download; };
    fr.contentDocument.querySelector('button[onclick*="createObjectURL"]').click();
    ok('A downloaded report can be downloaded again from its own button', !err && /^les-report-/.test(name), err || name); fr.remove();
  };

  // ---- Batch 2.1: autosave and Continue ----
  const twin = (w, n) => { const t = LES.Save.fromJSON(LES.Save.toJSON(A.region || w)); for (let d = 0; d < n; d++) t.step(); return (t.towns || [t]).map(x => x.hash()).join('/'); }, hashOf = () => (A.region ? A.region.towns : [A.world]).map(x => x.hash()).join('/');
  const keepCheck = (cfg, look) => async ok => {
    let w = await start(cfg); quiet(); days(70); const h0 = hashOf(), b0 = look(w);
    ok('An autosave is made and changes nothing in the town', await LES.Keep.save('test') === true && hashOf() === h0);
    ok('A second one on the same day is not needed', await LES.Keep.save('test') === false);
    const later = twin(w, 30);
    await start({ seed: 'other', founders: 40 }); quiet(); // the page is as good as new: another town, then the first page
    const k = await LES.Keep.list(); ok('The browser lists the town', k[0].id === 'auto' && k[0].meta.day === 70 && k[0].meta.town === 'Bandar Rezeki', JSON.stringify(k.map(x => x.meta.seed)));
    LES.Setup.open(A, true); await LES.Setup.findKept(A, true); await wait(60);
    ok('The first page offers Continue, with the keyboard on it', shown('#set-continue') && $('#set-continue').textContent.includes(LES.U.fmtDate(69)) && document.activeElement === $('#set-continue'), $('#set-continue').textContent);
    $('#set-continue').click(); await until(() => $('#modal').classList.contains('hidden'));
    ok('Continue brings back the same town: day, people, buildings', A.world.day === 70 && hashOf() === h0 && look(A.world) === b0 && (!A.region) === (cfg.towns === undefined));
    ok('...and its next 30 days are the same as without leaving', twin(A.world, 30) === later);
    days(5); await LES.Keep.save('test'); const k2 = await LES.Keep.list();
    ok('Continuing goes on in the same place (no second copy of the same town)', k2.length === 1 && k2[0].meta.day === 75, JSON.stringify(k2.map(x => [x.id, x.meta.seed, x.meta.day])));
    await start({ seed: 'new-one', founders: 40 }); quiet(); days(3); await LES.Keep.save('test'); const k3 = await LES.Keep.list();
    ok('A new town does not throw the old one away', k3.length === 2 && k3[0].meta.seed === 'new-one' && k3[1].meta.seed === cfg.seed);
    LES.Setup.open(A, true); await LES.Setup.findKept(A, true); ok('The first page offers both', shown('#su-before') && $('#su-before').textContent.includes(LES.U.fmtDate(74)), $('#su-before').textContent);
  };
  C.autosaveTown = keepCheck({ seed: 'kt' }, w => w.town.buildings.length);
  C.autosaveRegion = keepCheck({ seed: 'kr', towns: '3', founders: 40 }, () => A.region.towns.map(t => t.town.buildings.length).join());
  C.autosaveLife = keepCheck({ seed: 'kl', play: 'random', playStage: 'adult' }, w => LES.P.name(w.people[w.player.id]));
  C.autosaveFaults = async ok => {
    let w = await start({ seed: 'good' }); quiet(); days(20); await LES.Keep.save('test');
    w.step = () => { throw new Error('forced fault'); }; w.day += 0; A.paused = false; await until(() => !!A.halt); delete w.step; w.day++;
    ok('A stopped town is never written over the good autosave', await LES.Keep.save('test') === false && (await LES.Keep.list())[0].meta.day === 20); w.day--;
    ok('The box offers the way back', shown('#halt-banner [data-h=back]')); $('#halt-banner [data-h=back]').click(); await until(() => !A.halt);
    ok('Back to the last autosave', !A.halt && A.world !== w && A.world.day === 20 && A.world.cfg.seed === 'good');
    days(2); const put = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = () => { throw new DOMException('full', 'QuotaExceededError'); };
    const r = await LES.Keep.save('test'); IDBObjectStore.prototype.put = put;
    ok('No room for the autosave: said on the screen and under Menu, Save', r === false && $('#error-banner').textContent.includes(T('keep.fail')) && (() => { $('#btn-menu').click(); return $('#keep-note').textContent === T('keep.off'); })());
    ok('...and the last good one is still there', (await LES.Keep.list())[0].meta.day === 20);
    ok('It works again when there is room', await LES.Keep.save('test') === true);
  };
  C.autosaveBig = async ok => { // as large as a 500-founder town after ten years (10 million characters)
    const w = await start({ seed: 'big', founders: 100 }); quiet(); days(5); w.pad = Array.from({ length: 1.1e6 }, (_, i) => `x${i}`); const h = w.hash(), n = LES.Save.toJSON(w).length;
    ok('A town of over 10 million characters is kept', n > 1e7 && await LES.Keep.save('test') === true, `${(n / 1e6).toFixed(1)}M`);
    ok('...and comes back', await LES.Keep.resume(A, 'auto') === true && A.world !== w && A.world.hash() === h && A.world.pad.length === 1.1e6);
  };

  // ---- Batch 2.2 to 2.4 ----
  C.saveVersions = async ok => {
    const w = await start({ seed: 'v' }); quiet(); days(3); const j = LES.Save.toJSON(w), said = () => $('#error-banner span').textContent, load = x => A.loadWorld(file(x), true);
    ok('A save of a later version: said in plain words, not "damaged"', await load(j.replace('"version":1', '"version":9')) === false && said().includes(T('err.saveNewer')) && A.world === w, said());
    ok('A save that points at something this version does not have: said so', await load(j.replace(/"\$c":"C\.JOBS\.\d+"/, '"$c":"C.JOBS.99999"')) === false && said().includes(T('err.saveContent')), said());
    ok('A damaged save: said so', await load(j.slice(0, 5000)) === false && said().includes(T('err.loadDamaged')), said());
    ok('A file of something else: said so', await load('{"hello":1}') === false && said().includes(T('err.notSave')), said());
    await new Promise(r => LES.I18n.set('es', r)); await load(j.replace('"version":1', '"version":9')); ok('In the player\'s language', /versión más nueva/.test(said()), said());
    const names = [w, { cfg: Object.assign({}, w.cfg, { country: 'uk' }), day: 3 }, { cfg: Object.assign({}, w.cfg, { play: 'random' }), day: 3 }, { base: w.cfg, towns: [1, 2, 3], day: 3 }, { cfg: Object.assign({}, w.cfg, { challenge: 'small' }), day: 3 }].map(x => LES.Save.fileName(x));
    ok('Files of the same seed and day have different names', new Set(names).size === 5, names.join(' '));
    ok('Letters of every language stay in a file name; signs that files cannot have do not', LES.Save.fileName({ cfg: Object.assign({}, w.cfg, { seed: '北京/ñ:1' }), day: 3 }).includes('北京_ñ_1'));
  };
  C.remembers = async ok => {
    ok('The first time: a day a second to watch', A.firstSpeed() === 3);
    A.setSpeed(1); ok('A slow-down by the game is not taken for a choice', A.firstSpeed() === 3); A.pickSpeed(6); A.skipNights = true; $('#speed [data-s=night]').click(); LES.Setup.remember(Object.assign({}, LES.DEFAULTS, { founders: 220, crime: 'realistic', seed: 'not-this' }));
    await start(); quiet(); ok('A new town starts at the last pace, but never faster than Story', A.speedIdx === 4, A.speedIdx);
    ok('Skipping nights is remembered', LES.Store.get('les-nights') === '0');
    const l = LES.Setup.last(); ok('The last settings come back, without the seed', l && l.founders === 220 && l.crime === 'realistic' && !('seed' in l));
    const odd = ['{', '[]', '"x"', 'null', '{"founders":"many","crime":7}', '{"founders":-5}', '{"scenario":"nope"}'], got = odd.map(v => { LES.Store.set('les-setup', v); LES.Store.set('les-speed', v); try { const c = LES.Setup.last(); return (!c || LES.validateConfig(Object.assign({}, LES.DEFAULTS, c)).blockers.length === 0) && Number.isInteger(A.firstSpeed()); } catch (e) { return false; } });
    ok('Broken stored values are ignored', got.every(Boolean), got.join());
    await UI.castImport(new File([JSON.stringify([Object.assign(LES.Cast.blank(), { first: 'Del', last: 'Me' })])], 'c.json')); UI.lbMode = 'cast'; UI.setTab('leaders'); UI.renderCast(true); await wait(60);
    const del = $('[data-cast=del]'); if (del) del.click(); await until(() => shown('#ask'), 2000); const asked = shown('#ask'); key('Escape'); await wait(50); const kept = UI.castRoster().length === 1;
    if (del && del.isConnected) del.click(); else if ($('[data-cast=del]')) $('[data-cast=del]').click(); await until(() => shown('#ask'), 2000); const y = $('#ask [data-a=yes]'); if (y) y.click(); await wait(60);
    ok('Deleting someone from My cast asks first', asked && kept && UI.castRoster().length === 0, `asked ${asked}, kept ${kept}`);
  };

  // ---- Batch 3: challenges, the yearly choice, what a scenario does not say ----
  C.challengeCard = async ok => {
    let w = await start(LES.Challenges.config('small', 'cc')); quiet(); days(3);
    const LC = LES.Challenges, page = () => { UI.update(true); return document.body.textContent; };
    ok('The race box says how the challenge is going', page().includes(T('ch.small.t')));
    LES.God.request(w, w.living.find(p => p.adult).id, 'WINDFALL'); days(1);
    ok('Help from God Mode is marked in the race box and in the dialog', LC.mark(w) === 'sandbox' && LC.line(w).includes(T('ch.tag.sandbox')) && LES.God.sandbox(w) && (() => { LC.open(A); const t = $('#modal-card').textContent; $('#modal').classList.add('hidden'); return t.includes(T('ch.mark.sandbox')) && t.includes(LC.code(w)); })());
    const c = LC.BY_ID.small, was = c.check; c.check = x => ({ s: 'won', day: x.day, pid: x.living[0].id }); A.paused = false; LC.check(A); await until(() => shown('#ask')); const card = $('#ask').textContent;
    ok('A result is a card that stays until it is closed, with the code and the mark', card.includes(T('ch.msg.won', { what: T('ch.small.t') })) && card.includes(LC.code(w)) && card.includes(T('ch.mark.sandbox')) && A.paused, card.slice(0, 200));
    ok('The postcard says it too', LC.words(w).includes(T('ch.won')) && LC.words(w).includes(T('ch.tag.sandbox')), LC.words(w)); c.check = was; key('Escape'); await wait(40);
    A.lastCfg = Object.assign({}, w.cfg); LES.Setup.open(A, false); $('#set-founders').value = 500; $('#set-founders').dispatchEvent(new Event('input', { bubbles: true })); $('#set-start').click();
    await until(() => A.world !== w || shown('#ask')); if (shown('#ask')) { $('#ask [data-a=go]').click(); await until(() => A.world !== w); } await wait(60);
    ok('Other settings: an ordinary town, and it says so', !A.world.cfg.challenge && A.world.cfg.founders === 500 && document.body.textContent.includes(T('ch.gone')), A.world.cfg.challenge);
  };
  C.yearlyChoice = async ok => {
    let w = await start({ seed: 'yc', founders: 120 }); quiet(); A.speedIdx = 3;
    const other = $('#modal'); $('#modal-card').textContent = 'x'; other.classList.remove('hidden'); days(151); UI.update(true); ok('With another window open the choice waits', !$('#modal [data-dir]')); other.classList.add('hidden'); A.paused = false; UI.update(true);
    const b = $$('#modal [data-dir]'); ok('The first yearly choice comes in the first summer, is free, and stops the clock', b.length === 3 && b.every(x => !x.disabled) && $('#modal-card').textContent.includes(T('dir.free')) && A.paused, b.length);
    if (b[0]) b[0].click(); ok('After the answer the clock goes on', !A.paused && !shown('#modal')); days(1); ok('The choice is carried out', LES.God.directed(A.world) && A.world.checkInvariants().length === 0);
    w = await start(LES.Challenges.config('small', 'yc2')); quiet(); days(151); UI.update(true); ok('A challenge is left alone', !shown('#modal'));
    w = await start({ seed: 'yc3', founders: 120, play: 'random', playStage: 'adult' }); quiet(); days(151); UI.update(true); ok('So is a life being played', !shown('#modal [data-dir]'));
    LES.Store.set('les-direct', '0'); w = await start({ seed: 'yc4', founders: 120 }); quiet(); days(151); UI.update(true); ok('Switched off, it never comes', !shown('#modal'));
  };
  C.scenarioNotes = async ok => {
    LES.Setup.open(A, false); const see = k => { $(`[data-card="${k}"]`).click(); return $('#su-know') ? $('#su-know').textContent : ''; };
    ok('Born Equal says that only the start is equal', see('equal').includes(T('su.know.equal')));
    const r = see('reset'), y = $('#set-resetYear'); y.value = '50'; y.dispatchEvent(new Event('change', { bubbles: true }));
    ok('The Great Reset says how long until it begins, and follows the year chosen', /\d/.test(r) && $('#su-know').textContent !== r && $('#su-know').textContent.includes('305'), r + ' / ' + $('#su-know').textContent); LES.Setup.close();
  };

  // ---- Batch 4: the first minutes ----
  C.firstTown = async ok => {
    LES.Store.remove('les-tour'); LES.Setup.open(A, true); await wait(60);
    ok('The first page starts a town with one press, named on the button', $('#set-quick').textContent.includes('Bandar Rezeki') && $('#set-quick').classList.contains('su-go') && $('#set-next').textContent === T('su.customise'));
    $('[data-how=play]').click(); ok('Play a Life is one press away too', $('#set-quick').textContent === T('su.heroLife', { town: 'Bandar Rezeki' })); $('[data-how=watch]').click();
    const was = A.world; $('#set-quick').click(); await until(() => A.world !== was && $('#modal').classList.contains('hidden')); const w = A.world;
    ok('Watching starts at a day a second', A.speedIdx === 3 && w.cfg.founders === 500); quiet();
    UI.update(true); const side = document.body.textContent; ok('Three people to follow, and what the race is about', $$('#meet li').length === 3 && side.includes(T('meet.y1')), $$('#meet li').length);
    days(3); UI.update(true); await until(() => shown('#ask')); const p = w.people[w.gov.president];
    ok('One question instead of the tour: somebody just won the election', p && $('#ask').textContent.includes(LES.P.name(p)) && !shown('#tour'), $('#ask').textContent.slice(0, 80));
    A.paused = false; const d0 = w.day, f0 = A.dayFrac; await wait(600); ok('The town waits while it is being read', w.day === d0 && A.dayFrac === f0 && A.reading());
    $('#ask [data-a=yes]').click(); await wait(80); ok('Follow: the person is chosen and the map goes with them', A.selected === p.id && A.renderer.follow === true && LES.Store.get('les-tour') === '1'); quiet();
    const row = $$('#feed-list .feed-row').length; UI.setTab('feed'); UI.update(true); ok('The money people brought with them is not first-day news', !w.feed.filter(e => e.day <= 0 && e.cat === 'wealth' && e.imp < 3).some(e => $('#feed-list').textContent.includes(LES.I18n.render(e.text))), row);
    $('#btn-report').click(); await until(() => shown('#ask')); ok('The report says that it needs a year', $('#ask').textContent.includes(T('rp.early.t'))); key('Escape'); await wait(40); ok('...and stays closed', !LES.Report.isOpen());
  };
  C.newborn = async ok => {
    LES.Store.set('les-tour', '1'); const w = await start({ seed: 'nb', founders: 300, play: 'random', playStage: 'newborn' });
    ok('Waiting for a birth runs fast', w.player.waiting && A.speedIdx === 6, A.speedIdx); const d0 = w.day, t0 = performance.now(); A.paused = false; await wait(3000); ok('...the days pass, with no question on the way', w.day > d0 + 3 && !shown('#modal'), `${w.day - d0} days in ${Math.round(performance.now() - t0)} ms`); quiet(); let n = 0; while (w.player.waiting && n++ < 500) w.step(); A.paused = false; await until(() => !A.awaiting);
    ok('With the birth the pace goes back to the story, on the baby', !w.player.waiting && (A.speedIdx === 4 || (A.speedIdx === 0 && $('.life-moment-count'))) && A.selected === w.player.id, `${n} days, waiting ${w.player.waiting}, awaiting ${A.awaiting}, speed ${A.speedIdx}, ${A.selected} ${w.player.id}`); quiet();
  };
  C.spaceAndYear = async ok => {
    LES.Store.set('les-tour', '1');
    LES.Store.set('les-direct', '0'); const w = await start({ seed: 'sp', founders: 80 }); quiet(); UI.update(true); days(366); UI.update(true); const c = $('#year-card'); ok('The New Year card is there', !!c);
    const b = c && c.querySelector('button'); if (b) b.focus(); A.paused = false; key(' ', 'Space'); ok('Space pauses with the New Year card open', A.paused === true, document.activeElement.id);
    A.paused = false; LES.Challenges.open(A); const d = w.day, f = A.dayFrac; await wait(400); ok('The town waits behind an open window', w.day === d && A.dayFrac === f); $('#modal [data-close]').click(); ok('...and goes on when it closes', await until(() => A.dayFrac !== f || w.day !== d)); quiet();
  };

  // ---- Batches 5 and 6 ----
  C.bookmarkAlerts = async ok => {
    const w = await start({ seed: 'bm', founders: 80 }); quiet(); LES.Store.set('les-tour', '1'); days(3); const p = w.living.find(q => q.adult && !q.custom); LES.Spectator.toggleBookmark(w, p.id, false);
    const said = []; const was = UI.toast; UI.toast = (h, ...a) => { said.push(h); return was(h, ...a); }; UI.castAlerts(A); LES.P.log(w, p, 'Opened a small shop', 'biz', 1); UI.castAlerts(A); UI.toast = was;
    ok('A bookmarked person\'s big news is announced, as for your cast', said.some(h => h.includes(LES.P.name(p))), said.join(' | '));
  };
  C.about = async ok => {
    await start({ seed: 'ab', founders: 40 }); quiet(); LES.Store.set('les-tour', '1'); days(2); await LES.Keep.save('test'); $('#btn-about').click(); const t = $('#modal-card').textContent;
    ok('Menu, About: version, privacy, credits', shown('#ab-del') && t.includes(T('ab.privacy')) && t.includes('Pixelarticons') && /version/.test(t));
    LES.Store.set('les-look', '{"size":"large"}'); localStorage.setItem('someone-else', '1'); await LES.Rescue.wipe();
    ok('Deleting removes the kept towns and settings, and nothing of other pages', (await LES.Keep.list()).length === 0 && !Object.keys(localStorage).some(k => /^les-/.test(k)) && localStorage.getItem('someone-else') === '1'); localStorage.removeItem('someone-else');
    ok('...and nothing is written again before the page starts afresh', await LES.Keep.save('test') === false); LES.Keep.stop = false; $('#modal').classList.add('hidden');
  };

  C.keepsake = async ok => {
    const w = await start({ seed: 'ks', founders: 120, play: 'random', playStage: 'adult' }); quiet(); LES.Store.set('les-tour', '1'); const s = w.player, p = w.people[s.id];
    const q = w.living.find(x => x.adult && x.alive && !x.away && x !== p && x.partnerId === null && x.sex !== p.sex && !p.parents.includes(x.id) && !p.children.includes(x.id)); if (p.partnerId === null) { p.partnerId = q.id; q.partnerId = p.id; } const other = w.people[p.partnerId];
    for (let i = 0; i < 3; i++) { for (const x of (s.inbox || []).slice()) LES.Player.autoDecide(w, x.uid); w.step(); } LES.Player.moment(w, 'firstJob', { job: 'Cook' }); w.die(p, 'illness'); w.step(); UI.setTab('life'); UI.update(true); await wait(80);
    const t = document.body.textContent; ok('The page of a life remembered names the partner of the last day, also when they were not married', s.ended && t.includes(T('remember.partner', { other: LES.P.name(other) })), s.ended && s.ended.partner);
    const f = LES.Keepsake.facts(w), c = LES.Keepsake.make(w), px = c.getContext('2d').getImageData(540, 300, 1, 1).data; ok('The keepsake has the name, the partner, the moments and a face', f.name === LES.P.name(p) && f.lines[0].includes(LES.P.name(other)) && f.moments.length > 0 && c.width === 1080 && px[3] === 255);
    let file = ''; const was = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { file = this.download; }; const b = $('[data-keepsake]'); if (b) b.click(); await until(() => file); HTMLAnchorElement.prototype.click = was; ok('The button saves a picture with the name', file === `${LES.P.name(p)}.png`, file);
  };

  // Two questions in the same moment: the later one is on screen, the earlier one is answered with '' (it used to stay without an answer).
  C.twoQuestions = async ok => {
    await start({ seed: 'tq', founders: 40 }); quiet(); LES.Store.set('les-tour', '1'); const R = LES.Rescue, q = t => ({ title: t, body: 'b', buttons: [['', 'No', 'primary'], ['yes', 'Yes']] }); let a = null, b = null;
    R.ask(q('first')).then(v => { a = v; }); const busy = R.asking(); R.ask(q('second')).then(v => { b = v; });
    await until(() => shown('#ask')); await wait(60); ok('A question about to open already counts as open', busy);
    ok('The earlier question gets its answer, the later one is shown', a === '' && $('#ask-t').textContent === 'second', `${a} ${$('#ask-t').textContent}`);
    $('#ask [data-a=yes]').click(); await wait(30); ok('The later one is answered and the page can be used again', b === 'yes' && !R.asking() && !$('#app').inert, String(b));
    days(40); let went = false; LES.Rescue.replace(A, () => { went = true; }); LES.Store.set('les-tour', '0'); UI.update(true); await until(() => shown('#ask')); await wait(900); const go = $('#ask [data-a=go]'); if (go) go.click(); await until(() => went, 3000);
    ok('"Replace this town?" is not pushed aside by the first question', went); LES.Store.set('les-tour', '1');
  };

  // ---- Evening report of Dec 24 2026 (docs/PLAYTEST_DEC24B_PLAN.md) ----
  const onButton = () => { const e = document.activeElement; return !!(e && e.closest && e.closest('button, a[href]')); };
  C.spaceChooses = async ok => { // Space presses the button that has the focus, so a window that opens by itself must not put it on one
    const w = await start({ seed: 'sp', founders: 60 }); quiet(); LES.Store.set('les-tour', '1'); days(3);
    let got = null; LES.Rescue.ask({ title: 'q', body: 'b', buttons: [['yes', 'Follow', 'primary'], ['', 'No']] }).then(v => { got = v; }); await until(() => shown('#ask'));
    ok('A question opens with the keyboard on the window, not on an answer', !onButton() && $('#ask').contains(document.activeElement), document.activeElement.tagName);
    key(' ', 'Space'); await wait(30); ok('Space does not answer it', got === null && LES.Rescue.asking()); key('Enter', 'Enter'); await wait(30); ok('Enter takes the first answer', got === 'yes', String(got));
    w.day = 160; LES.YearbookUI.offerDirect(A); await wait(60); ok('The yearly choice opens with the keyboard on its title', shown('[data-dir]') && !onButton() && $('#modal-card').contains(document.activeElement), document.activeElement.outerHTML.slice(0, 60));
    $('#modal-card [data-close]').click();
  };
  C.reportWaits = async ok => {
    await start({ seed: 'rw', founders: 60 }); quiet(); LES.Store.set('les-tour', '1'); days(5); const b = $('#btn-report'); b.focus(); LES.Report.open(A.world); await wait(80);
    ok('The town waits while the report is read', A.reading() === true); ok('The keyboard is not on Close, and the town behind cannot be reached', !onButton() && $('#app').inert === true, document.activeElement.tagName);
    const was = A.speedIdx; $('#report-close').focus(); $('#report-close').dispatchEvent(new KeyboardEvent('keydown', { key: '7', code: 'Digit7', bubbles: true, cancelable: true })); ok('A speed key does not work behind it', A.speedIdx === was, `${was} ${A.speedIdx}`);
    LES.Report.close(); ok('Closing it gives the town and the keyboard back', !A.reading() && !$('#app').inert && document.activeElement === b);
  };
  C.autosaveLatest = async ok => { // a save asked for while another one is being written must not be lost, nor written over by the older one
    const w = await start({ seed: 'al', founders: 60 }); quiet(); days(10); const pack = LES.Keep.pack; let slow = true; LES.Keep.pack = async t => { if (slow) { slow = false; await wait(500); } return pack(t); };
    const first = LES.Keep.save('minute'); days(3); const second = LES.Keep.save('pause'); await Promise.all([first, second]); await wait(700); LES.Keep.pack = pack;
    ok('The latest day is the one that is kept', (await LES.Keep.list())[0].meta.day === w.day, `${(await LES.Keep.list())[0].meta.day} of ${w.day}`);
    days(1); LES.Keep.pack = () => new Promise(() => {}); window.dispatchEvent(new Event('pagehide')); await wait(400); LES.Keep.pack = pack; ok('Leaving the page writes at once, without packing first', (await LES.Keep.list())[0].meta.day === w.day, `${(await LES.Keep.list())[0].meta.day} of ${w.day}`);
    ok('...and that save opens again', await LES.Keep.resume(A, 'auto') === true && A.world.day === w.day && A.world.hash() === w.hash());
  };
  C.codesAndMarks = async ok => {
    const CH = LES.Challenges, back = s => { const w = { cfg: Object.assign(CH.config('million5', s, 'my'), {}) }, c = CH.parse(CH.code(w)); return !!c && c.seed === s; };
    ok('A code with any seed opens again', ['é'.repeat(34), '🎉'.repeat(30), '新'.repeat(60), 'a'.repeat(120), 'x y/z'].every(back), ['é'.repeat(34), '🎉'.repeat(30), '新'.repeat(60), 'a'.repeat(120), 'x y/z'].map(back).join());
    CH.open(A); ok('The box takes a whole code', Number($('#ch-code').maxLength) >= CH.code({ cfg: CH.config('tenmillion30', '🎉'.repeat(60), 'my') }).length); $('#modal-card [data-close]').click();
    const w = await start(CH.config('million5', 'cm', 'my')); quiet(); days(3); w.cfg.castArrivals = [{ day: 2, town: 0, specs: [Object.assign(LES.Cast.blank(), { first: 'Rich', last: 'One', cash: LES.DEFAULTS.goalRM })] }]; ok('A very rich person who moves in: a sandbox town, as everywhere else', CH.mark(w) === 'sandbox', CH.mark(w)); w.cfg.castArrivals = [];
    const iv = w.intervention = { modified: false, nextId: 1, pending: [], events: [] }; w.day = 100; for (let i = 0; i < 230; i++) { iv.pending.push({ kind: 'FATE', target: 999999 - i, requestedDay: 100 }); } iv.pending.unshift({ kind: 'DIRECT', choice: 'festival', free: true }); LES.God.apply(w); iv.pending.push({ kind: 'FATE', target: w.living[0].id, requestedDay: 100 }); LES.God.apply(w);
    ok('After more than 200 interventions the log still knows the first ones', iv.events.length <= 200 && iv.events.some(e => e.kind === 'DIRECT' && e.status === 'applied') && CH.mark(w) === 'sandbox', `${iv.events.length} ${CH.mark(w)}`);
  };
  C.yearlyAfford = async ok => {
    const w = await start({ seed: 'ya', founders: 60 }); quiet(); LES.Store.set('les-tour', '1'); days(2); w.intervention = { modified: true, directed: true, nextId: 2, applied: 1, pending: [], events: [{ kind: 'DIRECT', status: 'applied', day: 1 }] };
    const cash = w.gov.treasury.cash; w.gov.treasury.cash = 0; w.day = 365; LES.YearbookUI.offerDirect(A); await wait(40); ok('A town that can pay for nothing is not asked', !shown('[data-dir]')); if (shown('#modal')) $('#modal-card [data-close]').click();
    w.gov.treasury.cash = 1e12; w.day = 400; LES.YearbookUI.check(A); await wait(40); ok('...it is asked as soon as there is money, the same year', shown('[data-dir]')); if (shown('#modal')) $('#modal-card [data-close]').click(); w.gov.treasury.cash = cash;
    const b = await start({ seed: 'yb', founders: 60, play: 'random', playStage: 'newborn' }); quiet(); LES.Store.set('les-direct', '1'); if (b.player) b.player.waiting = 'birth'; b.day = 160; LES.YearbookUI.check(A); await wait(40); ok('Nobody is asked while waiting to be born', !shown('[data-dir]')); if (shown('#modal')) $('#modal-card [data-close]').click(); LES.Store.set('les-direct', '');
  };
  C.phoneTour = async ok => { // (the test window is wide: the rule of the phone layout is read from the page's own state)
    await start({ seed: 'pt', founders: 60 }); quiet(); LES.UI.tourStart(); await wait(60); ok('The clock waits for the tour while it can be seen', A.reading());
    $('#tour').style.setProperty('display', 'none', 'important'); ok('...and does not wait for a tour that cannot be seen', !A.reading()); $('#tour').style.display = ''; LES.UI.tourEnd();
  };
  C.decisionSeen = async ok => { // (own playtest of Dec 25: on phones the clock stood still and nothing on the screen said why)
    const w = await start({ seed: 'l1', founders: 150, play: 'random', playStage: 'teen' }), Pl = LES.Player; quiet(); LES.Store.set('les-tour', '1'); const was = UI.sheet.phone, to = () => { let n = 0; while (!Pl.urgent(w) && n++ < 1500) w.step(); return !!Pl.urgent(w); };
    ok('A decision that holds the clock comes up', to()); UI.sheet.phone = () => true; const over = UI.lifeOverMap; UI.lifeOverMap = () => false; UI.setTab('life'); UI._lifeHtml = null; UI.renderLife();
    const el = $('#tab-life'), d = el.querySelector('.life-decisions'), h = el.querySelector('.life-head'); ok('On a phone it stands before everything else', !!d && !!h && !!(d.compareDocumentPosition(h) & 4) && el.querySelectorAll('.life-decisions').length === 1);
    const n = el.querySelector('.life-count'), cs = getComputedStyle(n); ok('The number of decisions can be read', cs.color !== 'rgb(95, 89, 73)' && cs.color !== cs.backgroundColor, cs.color + ' on ' + cs.backgroundColor);
    const it = Pl.urgent(w); it.quiet = true; A.paused = true; A.pauseReason = 'life'; UI._lifeHtml = null; UI.renderLife(); const d2 = el.querySelector('.life-decisions'); ok('An everyday question that holds the clock too', !!d2 && !!(d2.compareDocumentPosition(el.querySelector('.life-head')) & 4)); it.quiet = false;
    UI.sheet.phone = was; UI.lifeOverMap = over; UI._lifeHtml = null; UI.update(true); await wait(200); const c = $('#caption'); c.classList.remove('hidden'); ok('A caption does not lie over the answers', getComputedStyle(c).visibility === 'hidden', getComputedStyle(c).visibility); c.classList.add('hidden');
    const yc = document.createElement('div'); yc.className = 'year-card'; $('#map-wrap').appendChild(yc); UI.update(true); await wait(100); ok('The New Year card waits behind a decision', $('#life-say').classList.contains('hidden') || getComputedStyle(yc).visibility === 'hidden'); yc.remove();
    const o = await start({ seed: 'mo', founders: 80, play: 'random', playStage: 'adult' }); quiet(); days(5); UI.update(true); o.player.moments = (o.player.moments || []).concat([{ kind: 'lost', params: { name: 'Zed' }, day: o.day, seq: 1e6, big: true }]); UI.update(true); await wait(50); const mc = !!$('#life-moment'); for (let i = 0; i < 40; i++) o.step(); for (const x of (o.player.inbox || []).slice()) Pl.autoDecide(o, x.uid); UI.update(true); await wait(50); ok('A big moment nobody closed goes after a month', mc && !($('#life-moment') && $('#life-moment').textContent.includes('Zed')), `${mc}`); quiet();
    ok('One year is "1 year"', T('pn.dir.earlier', { count: 1, text: 'x' }) === '1 year earlier: x.');
  };
  C.shotReturns = async ok => { // (own playtest of Dec 25)
    const w = await start({ seed: 'sr', founders: 80, play: 'random', playStage: 'adult' }); quiet(); LES.Store.set('les-tour', '1'); days(3); A.focusPlayer(); UI.setTab('life'); UI.update(true); A.paused = true; await wait(60); A.paused = false;
    const d = UI.director, me = w.player.id, o = w.living.find(p => p.adult && p.id !== me && !p.away), shot = (day, now) => { d.until = 0; d.nextShot = 0; d.back = null; d.story = [{ pid: o.id, day, imp: 3, seq: 1, text: 'Opened a small shop' }]; UI.directorTick(now); };
    shot(w.day, 1e9); ok('A story moment shows the person', A.selected === o.id); UI.directorTick(1e9 + 9500); ok('...and then your own character again', A.selected === me && UI.tab === 'life', `${A.selected} ${me} ${UI.tab}`);
    shot(w.day, 2e9); $('#side-main').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); UI.directorTick(2e9 + 9500); ok('...unless you took over', A.selected === o.id);
    A.focusPlayer(); w.day += 800; shot(w.day - 800, 3e9); w.day -= 800; ok('A moment of two years ago is not shown any more', A.selected === me && !d.story.length); UI.setTab('town'); UI.panel(true); shot(w.day, 4e9); ok('Nobody is pulled away from a page they read', A.selected === me && UI.tab === 'town'); d.story = []; d.until = 0; A.paused = true; $('#caption').classList.add('hidden');
  };
  C.castThenAlbum = async ok => { // (own playtest of Dec 25: 3,500 random presses)
    await start({ seed: 'ca', founders: 60, play: 'random', playStage: 'adult' }); quiet(); LES.Store.set('les-tour', '1'); $('#btn-cast').click(); await wait(200); ok('"Add a person" opens', !!$('#c-first') || !!$('#modal-card').textContent); const had = !!$('#modal-card').oninput; if (!$('#c-first')) { const b = [...$('#modal-card').querySelectorAll('button')].find(x => /create|new|add/i.test(x.textContent)); if (b) b.click(); await wait(200); }
    ok('...with the form', !!$('#c-first'), `${had}`); LES.Album.open(A); await wait(200); const i = $('#modal-card input, #modal-card select'); let failed = ''; const on = e => { failed = e.message; }; window.addEventListener('error', on); (i || $('#modal-card')).dispatchEvent(new Event('change', { bubbles: true })); window.removeEventListener('error', on); ok('A tick in the album afterwards does no harm', !failed, failed); quiet();
  };
  C.choiceBehindReport = async ok => { // (own playtest of Dec 25)
    const w = await start({ seed: 'cr', founders: 60 }); quiet(); LES.Store.set('les-tour', '1'); days(3); LES.Report.open(w); await wait(100); LES.YearbookUI.offerDirect(A); ok('The yearly choice waits while the report is read', $('#modal').classList.contains('hidden')); $('#report-close').click(); await wait(100); UI.update(true); await until(() => !$('#modal').classList.contains('hidden'), 5000); ok('...and is asked when it is closed', !$('#modal').classList.contains('hidden')); quiet();
    const o = await start({ seed: 'o4', founders: 80, play: 'random', playStage: 'senior' }); quiet(); days(2); const me = LES.Player.person(o); o.die(me, 'illness'); days(1); UI.setTab('life'); UI._lifeHtml = null; UI.renderLife(); const t = $('.life-remember'); ok('Somebody born before the town began has no birthday "in Year -64"', !!t && !/Y-\d/.test(t.textContent), t && t.textContent.slice(0, 90));
  };
  C.storyDecision = async ok => { // (own playtest of Dec 25)
    const w = await start({ seed: 'l1', founders: 150, play: 'random', playStage: 'teen' }), Pl = LES.Player; quiet(); LES.Store.set('les-tour', '1'); let n = 0; while (!Pl.urgent(w) && n++ < 1500) w.step(); const was = UI.sheet.phone, view = v => { const b = document.createElement('button'); b.dataset.view = v; UI.lifeView = v; UI.planOpen = true; UI._storyHtml = UI._planHtml = UI._lifeHtml = null; UI.update(true); };
    UI.setTab('life'); view('B'); await wait(150); const h = $('.plan-head h3'); ok('The plan is for the day after the one on the clock', !!h && h.textContent.includes(LES.U.fmtDate(w.lastDay + 1)), h && h.textContent);
    const q = $('.life-planner input'); if (q) { const it = w.player.inbox; w.player.inbox = []; UI._planHtml = null; UI.renderPlanner(); $('.life-planner input').focus(); w.player.inbox = it; UI.renderPlanner(); } ok('A decision comes up while the search box has the cursor, and can be seen', !!$('.life-planner [data-choice]') && $('.life-planner [data-choice]').getClientRects().length > 0);
    UI.sheet.phone = () => true; view('C'); await wait(150); const f = $('.life-story .story-first'); ok('On a phone the Story view begins with the decision', !!f && f === $('.story-body').firstElementChild && !!f.querySelector('[data-choice]')); UI.sheet.phone = was; view('A'); quiet();
  };
  C.challengeEndTold = async ok => { // (own playtest of Dec 25: at the top speed 100 days and more pass between two looks)
    const w = await start({ seed: 'ce', founders: 60, challenge: 'million5' }); quiet(); LES.Store.set('les-tour', '1'); const was = LES.Challenges.result; LES.Challenges.result = () => null; LES.Challenges.check(A); days(3); w.day += 300; LES.Challenges.result = () => ({ s: 'lost', day: w.day - 290 }); LES.Challenges.check(A); await wait(50);
    ok('The end of a challenge is told at every speed', LES.Rescue.asking() && !!$('#ask')); const b = $('#ask [data-a]'); if (b) b.click(); LES.Challenges.result = was; w.day -= 300; quiet();
  };
  C.plaqueStays = async ok => {
    LES.Setup.open(A, true); await wait(300); const miss = []; for (const l of ['zh-Hans', 'ja', 'es', 'en']) { await new Promise(r => LES.I18n.set(l, r)); await wait(250); for (const v of ['play', 'watch', 'play']) { $(`#modal-card [data-how=${v}]`).click(); await wait(120); const q = $('#set-quick'); if (!q.querySelector('svg.plq')) miss.push(`${l} ${v}`); } }
    ok('The Start button keeps its green frame in every language', miss.length === 0, miss.join()); await new Promise(r => LES.I18n.set('en', r)); LES.Setup.close();
  };

  // ---- Batches 5 and 6 ----
  C.bookmarkAlerts = async ok => {
    const w = await start({ seed: 'bm', founders: 80 }); quiet(); LES.Store.set('les-tour', '1'); days(3); const p = w.living.find(q => q.adult && !q.custom); LES.Spectator.toggleBookmark(w, p.id, false);
    const said = []; const was = UI.toast; UI.toast = (h, ...a) => { said.push(h); return was(h, ...a); }; UI.castAlerts(A); LES.P.log(w, p, 'Opened a small shop', 'biz', 1); UI.castAlerts(A); UI.toast = was;
    ok('A bookmarked person\'s big news is announced, as for your cast', said.some(h => h.includes(LES.P.name(p))), said.join(' | '));
  };
  C.about = async ok => {
    await start({ seed: 'ab', founders: 40 }); quiet(); LES.Store.set('les-tour', '1'); days(2); await LES.Keep.save('test'); $('#btn-about').click(); const t = $('#modal-card').textContent;
    ok('Menu, About: version, privacy, credits', shown('#ab-del') && t.includes(T('ab.privacy')) && t.includes('Pixelarticons') && /version/.test(t));
    LES.Store.set('les-look', '{"size":"large"}'); localStorage.setItem('someone-else', '1'); await LES.Rescue.wipe();
    ok('Deleting removes the kept towns and settings, and nothing of other pages', (await LES.Keep.list()).length === 0 && !Object.keys(localStorage).some(k => /^les-/.test(k)) && localStorage.getItem('someone-else') === '1'); localStorage.removeItem('someone-else');
    ok('...and nothing is written again before the page starts afresh', await LES.Keep.save('test') === false); LES.Keep.stop = false; $('#modal').classList.add('hidden');
  };
})();
