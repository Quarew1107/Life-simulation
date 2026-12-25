// Autosave and Continue (docs/PLAYTEST_DEC24_PLAN.md, Batch 2). The town on screen is kept in this browser's IndexedDB, packed
// like a saved file, so closing the tab loses at most about a minute. It only reads the town: no random number is used and
// nothing in it changes.
//
// Records: { id, meta, data }. Ids now: 'auto' (the latest town) and 'before' (the town played before it, so a new town does not
// throw the old one away). Named slots can be added later as further ids; nothing here assumes there are two.
//
// A town that stopped because of a fault is never written, so the last good autosave stays.
(function (LES) {
  'use strict';
  const KP = LES.Keep = { EVERY: 60000, ok: null, last: null }, T = (k, p) => LES.I18n.t(k, p);
  const DB = 'les-saves', STORE = 'saves';
  let db = null, app = null, run = '', keptAt = 0, keptDay = -1, gap = KP.EVERY, warned = false;

  const open = () => (db ? Promise.resolve(db) : new Promise((res, rej) => {
    let q; try { q = indexedDB.open(DB, 1); } catch (e) { rej(e); return; }
    q.onupgradeneeded = () => q.result.createObjectStore(STORE, { keyPath: 'id' });
    q.onsuccess = () => { db = q.result; db.onversionchange = () => { db.close(); db = null; }; db.onclose = () => { db = null; }; res(db); };
    q.onerror = () => rej(q.error); q.onblocked = () => rej(new Error('blocked'));
  }));
  // One transaction; f(store) starts the requests. It is kept only when the whole transaction is done.
  const tx = async (mode, f) => { const d = await open(); return new Promise((res, rej) => { let r; const t = d.transaction(STORE, mode); t.oncomplete = () => res(r && r.result); t.onerror = t.onabort = () => rej(t.error || new Error('stopped')); r = f(t.objectStore(STORE)); }); };
  KP.get = id => tx('readonly', s => s.get(id));
  KP.put = rec => tx('readwrite', s => s.put(rec));
  KP.remove = id => tx('readwrite', s => s.delete(id));

  KP.pack = async function (text) {
    if (typeof CompressionStream !== 'function') return new Blob([text]);
    return new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
  };
  // What Continue shows without unpacking the town.
  KP.meta = function (a) {
    const w = a.world, base = a.region ? a.region.base : w.cfg, t = LES.Player && LES.Player.town ? LES.Player.town(a.region || w) : null, me = t && t.player && !t.player.waiting && t.people[t.player.id];
    return { run, town: LES.townName(a.region ? a.region.lead : w), day: w.day, seed: base.seed, country: LES.Countries.of(base), people: (a.region ? a.region.towns : [w]).reduce((n, x) => n + x.counts.living, 0),
      towns: a.region ? a.region.towns.length : 1, life: me ? LES.P.name(me) : '', shown: a.region ? w.townIdx : 0, selected: a.selected, speed: a.speedIdx, at: Date.now(), version: LES.Save.VERSION, build: LES.BUILD };
  };

  // A new or loaded town begins a new run (id: the run of an autosave that is being continued).
  KP.begin = function (a, id) { app = a; run = id || `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e9).toString(36)}`; keptAt = performance.now(); keptDay = a.world ? a.world.day : -1; gap = KP.EVERY; };

  // Saves may overlap (the minute's one is still being packed when the player pauses or leaves): each has a number, and one that
  // is older than what is already written is dropped, so the latest day always wins (evening report, Dec 24 2026).
  let seq = 0, written = 0, flight = null;
  KP.save = function (why) {
    const w = app && app.world;
    if (KP.stop || !w || !run || app.halt || app.checkOff || w.day < 1 || w.day === keptDay || (LES.Setup && LES.Setup.boot && LES.Setup.isOpen())) return Promise.resolve(false);
    const leaving = why === 'leaving';
    if (flight && flight.w === w && flight.day === w.day && !leaving) return flight.p;
    if (flight && why === 'minute') return Promise.resolve(false); // (the next one comes soon)
    const f = { w, day: w.day }; f.p = write(why, w, leaving).finally(() => { if (flight === f) flight = null; }); flight = f;
    return f.p;
  };
  async function write(why, w, leaving) {
    try {
      const n = ++seq, t0 = performance.now(), text = LES.Save.toJSON(app.region || w), meta = KP.meta(app), cost = performance.now() - t0;
      const data = leaving ? new Blob([text]) : await KP.pack(text); // (the page is closing: written at once, unpacked)
      // One transaction: the town of another run moves to 'before', this one takes its place.
      await tx('readwrite', s => {
        const q = s.get('auto');
        q.onsuccess = () => { const was = q.result; if (n < written || KP.stop) return; written = n; try { if (was && was.meta && was.meta.run !== meta.run) s.put(Object.assign({}, was, { id: 'before' })); s.put({ id: 'auto', meta, data }); } catch (e) { s.transaction.abort(); } }; // (no room: said once in plain words, below)
        return q;
      });
      if (n < written) return true;
      if (run === meta.run) { keptDay = meta.day; keptAt = performance.now(); }
      gap = Math.max(KP.EVERY, cost * 300); // (a very big town is written less often, so saving never takes more than a third of a percent of the time)
      KP.ok = true; KP.last = meta;
      return true;
    } catch (e) {
      console.warn('Autosave', why, e); KP.ok = false; keptAt = performance.now();
      if (!warned) { warned = true; LES.Rescue.notice(T('keep.fail')); } // (a private window, or no room: said once per visit, and the menu keeps saying it)
      return false;
    }
  }
  // Called with the screen updates.
  KP.tick = () => { if (app && run && performance.now() - keptAt > gap) KP.save('minute'); };

  // The towns that can be continued: [{ id, meta }], the latest first.
  KP.list = async function () {
    const out = [];
    try { for (const id of ['auto', 'before']) { const r = await KP.get(id); if (r && r.meta && r.data) out.push({ id, meta: r.meta }); } KP.ok = KP.ok !== false; } catch (e) { KP.ok = false; }
    return out;
  };
  KP.resume = async function (a, id) {
    let r = null; try { r = await KP.get(id); } catch (e) { /* said below */ }
    if (!r) { LES.Rescue.notice(T('keep.gone')); return false; }
    const m = r.meta;
    if (!await a.loadWorld(new File([r.data], T('keep.name', { town: m.town })), true, m)) return false;
    if (id === 'before') KP.begin(a, m.run); // (its next autosave makes it the latest one again)
    return true;
  };
  KP.label = m => ({ town: m.life ? T('keep.life', { name: m.life, town: m.town }) : m.towns > 1 ? T('keep.region', { town: m.town, n: m.towns - 1, count: m.towns - 1 }) : m.town, date: LES.U.fmtDate(Math.max(0, m.day - 1)) }); // (the date that was on the screen)

  KP.init = function (a) {
    app = a;
    const menu = document.getElementById('btn-menu'), note = document.getElementById('keep-note'); // under Menu -> Save: what the browser keeps by itself
    if (menu && note) menu.addEventListener('click', () => { note.textContent = KP.ok === false ? T('keep.off') : KP.last ? T('keep.on', { date: LES.U.fmtDate(Math.max(0, KP.last.day - 1)) }) : ''; }, true);
    document.addEventListener('visibilitychange', () => { if (document.hidden) KP.save('hidden'); });
    window.addEventListener('pagehide', () => { KP.save('leaving'); });
  };
})(globalThis.LES = globalThis.LES || {});
