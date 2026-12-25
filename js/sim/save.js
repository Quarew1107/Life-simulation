// Save / load a whole world as JSON. The world is an object graph (people, businesses,
// the town, caches) with shared references, Maps, Sets, typed arrays, a few class
// instances and references into the read-only content tables (jobs, businesses...).
// It is written as a flat table of objects so every shared reference, and every
// cache that affects results, comes back exactly: a loaded world continues with the
// same history as the original (checked by the tests).
(function (LES) {
  'use strict';
  const S = LES.Save = {};
  S.VERSION = 1;
  // When the file format changes: raise VERSION by one and add the step that turns a file of the version before into the new one
  // (MIGRATE[1] makes a version-2 file out of a version-1 file, and so on). Old saves then open by themselves. Never remove a step:
  // js/tests/saves-v1.js holds real version-1 saves that every later version must open (saveVersionTests).
  // Only raise it for a change old files cannot be read with; new fields with a default need no new version.
  S.MIGRATE = {};
  // Content that was renamed or moved in the game's tables: 'C.JOBS.3': 'C.JOBS.4'. A save points at its jobs and businesses by these paths.
  S.MOVED = {};

  // Classes that can appear inside a world, restored with their prototype.
  const classes = () => ({ World: LES.World, RNG: LES.RNG, Ledger: LES.Ledger, WhySlot: LES.Actions.WhySlot, Region: LES.Region });

  // Content-table objects are saved as a path ("JOBS.3") rather than copied.
  let contentIdx = null;
  function contentIndex() {
    if (contentIdx) return contentIdx;
    const byObj = new Map(), byPath = new Map();
    const walk = (o, path, depth) => {
      if (!o || typeof o !== 'object' || byObj.has(o) || depth > 6) return;
      byObj.set(o, path); byPath.set(path, o);
      for (const k of Object.keys(o)) walk(o[k], `${path}.${k}`, depth + 1);
    };
    walk(LES.C, 'C', 0);
    contentIdx = { byObj, byPath };
    return contentIdx;
  }

  // Values that JSON cannot hold.
  function prim(v) {
    if (v === undefined) return { $u: 1 };
    if (typeof v === 'number' && !Number.isFinite(v)) return { $n: String(v) };
    return v;
  }

  S.encode = function (world) {
    const ci = contentIndex(), ids = new Map(), table = [];
    const ref = v => {
      if (v === null || typeof v !== 'object') {
        if (typeof v === 'function') {
          if (v.$restore) return { $fn: v.$restore };
          throw new Error('Save: cannot store a function');
        }
        return prim(v);
      }
      const cp = ci.byObj.get(v);
      if (cp) return { $c: cp };
      let id = ids.get(v);
      if (id === undefined) { id = table.length; ids.set(v, id); table.push(null); table[id] = pack(v); }
      return { $r: id };
    };
    function pack(o) {
      if (Array.isArray(o)) return { t: 'a', v: o.map(ref) };
      if (o instanceof Map) return { t: 'm', v: [...o].map(([k, x]) => [ref(k), ref(x)]) };
      if (o instanceof Set) return { t: 's', v: [...o].map(ref) };
      if (o instanceof Float64Array) return { t: 'f64', v: Array.from(o, prim) };
      const name = o.constructor && o.constructor !== Object ? o.constructor.name : '';
      if (name && !classes()[name]) throw new Error(`Save: unknown class ${name}`);
      const v = {};
      for (const k of Object.keys(o)) v[k] = ref(o[k]);
      return name ? { t: 'c', c: name, v } : { t: 'o', v };
    }
    const root = ref(world);
    return { app: 'LES', version: S.VERSION, saved: new Date().toISOString(), day: world.day, seed: (world.cfg || world.base).seed, country: LES.Countries.of(world.cfg || world.base), root, table };
  };

  // Errors a player can act on carry friendly = true; anything else means a damaged file (the game shows one plain
  // message and keeps the details in the console).
  // key: the text the player sees, in their language; the message is for the console.
  const bad = (msg, key, p) => Object.assign(new Error(msg), { friendly: true, key, p });
  // A file of an earlier version, step by step up to this one.
  S.migrate = function (data) {
    const from = Number(data.version);
    if (!Number.isInteger(from) || from < 1) throw bad(`No file version (${data.version}).`, 'err.notSave');
    if (from > S.VERSION) throw bad(`File version ${from}, this game reads up to ${S.VERSION}.`, 'err.saveNewer');
    for (let v = from; v < S.VERSION; v++) {
      if (!S.MIGRATE[v]) throw bad(`No step from file version ${v} to ${v + 1}.`, 'err.saveOlder');
      data = S.MIGRATE[v](data) || data; data.version = v + 1;
    }
    return data;
  };
  S.decode = function (data) {
    if (!data || data.app !== 'LES' || !Array.isArray(data.table)) throw bad('Not a Life Evolution Simulator save file.', 'err.notSave');
    data = S.migrate(data);
    if (!LES.Countries.get(data.country || LES.Countries.DEFAULT)) throw bad(`This save is from a country this version does not have (${data.country}).`, 'err.saveCountry', { country: String(data.country).slice(0, 40) });
    const was = LES.Countries.active;
    LES.Countries.use(data.country || LES.Countries.DEFAULT); // content tables of the save's country
    try { return S.rebuild(data); } catch (e) { if (was && LES.Countries.active !== was) LES.Countries.use(was); throw e; } // (a file that cannot be read changes nothing)
  };
  S.rebuild = function (data) {
    const ci = contentIndex(), K = classes(), T = data.table, out = new Array(T.length);
    const fns = [];
    // Pass 1: create empty shells, so references can point at them in any order.
    T.forEach((e, i) => {
      if (e.t === 'a') out[i] = new Array(e.v.length);
      else if (e.t === 'm') out[i] = new Map();
      else if (e.t === 's') out[i] = new Set();
      else if (e.t === 'f64') out[i] = new Float64Array(e.v.length);
      else if (e.t === 'c') { if (!K[e.c]) throw new Error(`Save: unknown class ${e.c}`); out[i] = Object.create(K[e.c].prototype); }
      else out[i] = {};
    });
    const val = (x, owner, key) => {
      if (x === null || typeof x !== 'object') return x;
      if ('$r' in x) return out[x.$r];
      if ('$c' in x) { const o = ci.byPath.get(x.$c) || ci.byPath.get(S.MOVED[x.$c]) || ci.byPath.get(String(x.$c).replace(/\.malaysia\b/g, '.national')); if (!o) throw bad(`Save: missing content ${x.$c}`, 'err.saveContent'); return o; }
      if ('$u' in x) return undefined;
      if ('$n' in x) return Number(x.$n);
      if ('$fn' in x) { fns.push({ owner, key, name: x.$fn }); return null; }
      throw new Error('Save: bad value');
    };
    // Pass 2: fill them in.
    T.forEach((e, i) => {
      const o = out[i];
      if (e.t === 'a') e.v.forEach((x, j) => { o[j] = val(x, o, j); });
      else if (e.t === 'm') for (const [k, x] of e.v) o.set(val(k), val(x));
      else if (e.t === 's') for (const x of e.v) o.add(val(x));
      else if (e.t === 'f64') e.v.forEach((x, j) => { o[j] = val(x); });
      else for (const k of Object.keys(e.v)) o[k] = val(e.v[k], o, k);
    });
    for (const f of fns) {
      if (f.name === 'townAdd') f.owner[f.key] = LES.townAdder(f.owner);
      else throw new Error(`Save: unknown function ${f.name}`);
    }
    const w = val(data.root);
    if (LES.Region && w instanceof LES.Region) { // a region of towns: reconnect each town to it
      LES.upgradeConfig(w.base);
      w.towns.forEach(t => S.checkShape(t, data.country || LES.Countries.DEFAULT));
      w.towns.forEach((t, i) => { t.afterLoad(); LES.Region.attach(t, w, i, t.townName); LES.Market.prune(t); });
      return w;
    }
    if (!(w instanceof LES.World)) throw new Error('Save: file does not contain a world.');
    S.checkShape(w, data.country || LES.Countries.DEFAULT);
    w.afterLoad();
    LES.Market.prune(w);
    return w;
  };
  // A save edited by hand (or damaged) can miss parts the consistency checks never look at; it would load and then
  // crash on the first day, after the running town was already replaced (playtest Dec 2026). Check the parts every
  // day needs before anything else touches the world.
  const RNG_KEYS = ['init', 'decide', 'outcome', 'jobs', 'market', 'biz', 'family', 'luck', 'mortality', 'migration', 'goals', 'society', 'crime', 'gov'];
  S.checkShape = function (w, country) {
    const fail = what => { throw new Error(`Save: damaged world (${what})`); };
    if (!Number.isInteger(w.day) || w.day < 0 || w.day > 365 * 400) fail(`day ${w.day}`);
    if (!w.cfg || typeof w.cfg !== 'object') fail('settings');
    if (LES.Countries.of(w.cfg) !== country) fail(`country ${LES.Countries.of(w.cfg)} in a ${country} file`);
    if (!w.rng || RNG_KEYS.some(k => !w.rng[k] || typeof w.rng[k].next !== 'function')) fail('random streams');
    if (!w.counts || ['adults', 'children', 'living'].some(k => !Number.isFinite(w.counts[k]))) fail('counts');
    if (!Array.isArray(w.people) || !w.people.length || !w.town || !Array.isArray(w.town.buildings)) fail('people or town');
    if (w.people.some(p => !p || !Number.isFinite(p.birthDay) || p.birthDay > w.day)) fail('a birthday');
  };

  // LES-Life-my-500-world-12-Y3-Jan2: the way of playing, country, founders (and towns), seed and date, so two towns never share a name.
  S.fileName = function (x, date) {
    const base = x.cfg || x.base, n = x.towns ? x.towns.length : 1, d = LES.U.dayToDate(Math.max(0, x.day - 1)); // (the date on the screen)
    const kind = base.play && base.play !== 'off' ? 'Life' : base.challenge ? `Challenge-${base.challenge}` : n > 1 ? 'Region' : 'Town';
    const name = `LES-${kind}-${LES.Countries.of(base)}-${base.founders}${n > 1 ? `x${n}` : ''}-${String(base.seed).slice(0, 60)}-Y${d.year}-${LES.U.MONTH_NAMES[d.month]}${d.dom}`;
    return name.replace(/[\u0000-\u001f\\/:*?"<>|]+/g, '_').replace(/\s+/g, ' ').slice(0, 150); // (letters of every language stay)
  };

  S.toJSON = world => JSON.stringify(S.encode(world));
  S.fromJSON = text => S.decode(JSON.parse(text));
})(globalThis.LES = globalThis.LES || {});
