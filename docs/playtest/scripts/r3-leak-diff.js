// R3: dump a digest of every data object under LES (depth <= 3) after a China world has run N days, so two fresh pages
// (window.R3_FIRST = 'my' vs none) can be diffed to find lazily-initialised cross-country state.
(async () => {
  const first = window.R3_FIRST;
  const mkcfg = c => { LES.Countries.ensure(Object.assign({}, LES.DEFAULTS, { country: c })); return Object.assign({}, LES.DEFAULTS, LES.Countries.get(c).defaults || {}, { country: c, seed: 'leak', founders: 150, layout: 'varied' }); };
  if (first) { const c = mkcfg(first); LES.Countries.ensure(c); const w0 = new LES.World(c); w0.step(); w0.step(); }
  const cfg = mkcfg('cn'); LES.Countries.ensure(cfg);
  const w = new LES.World(cfg);
  for (let d = 0; d < (window.R3_N || 3); d++) w.step();
  LES.Countries.ensure(cfg);
  const h = s => { let x = 5381; for (let i = 0; i < s.length; i++) x = (x * 33 + s.charCodeAt(i)) >>> 0; return x.toString(36); };
  const out = [], seen = new Set();
  const ser = (o, d = 0) => { try { return JSON.stringify(o, (k, v) => typeof v === 'function' ? 'fn' : v instanceof Map ? ['Map', [...v.entries()]] : v instanceof Set ? ['Set', [...v]] : v).slice(0, 400000); } catch (e) { return 'ERR'; } };
  (function walk(o, path, d) {
    if (!o || typeof o !== 'object' || seen.has(o)) return;
    seen.add(o);
    if (d >= 3 || Array.isArray(o)) { out.push(path + ' ' + h(ser(o))); return; }
    for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'function') continue; if (v && typeof v === 'object') walk(v, path + '.' + k, d + 1); else out.push(path + '.' + k + ' ' + h(String(v))); }
  })(LES, 'LES', 0);
  return out.join('\n');
})()
