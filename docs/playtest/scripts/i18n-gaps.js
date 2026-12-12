// Translation gaps (Dec 2026): for each language, English keys it lacks, values identical to English
// (likely left untranslated), sentence patterns and glossary size compared with Chinese.
(async () => {
  const I = LES.I18n, out = {};
  const en = I.sources().texts;
  for (const [code] of I.LANGS) {
    if (code === 'en') continue;
    await new Promise(r => I.set(code, r));
    const missing = [], same = [];
    for (const k of Object.keys(en)) {
      const v = I.textOf(code, k);
      if (v === undefined) { missing.push(k); continue; }
      const a = JSON.stringify(en[k]), b = JSON.stringify(v);
      if (a === b && /[a-z]{3,}/.test(a) && !/^g:/.test(k)) same.push(k);
    }
    const ns = {}; for (const k of missing) { const n = k.split('.').slice(0, k.startsWith('ev.') ? 2 : 1).join('.').replace(/-\d+$/, ''); ns[n] = (ns[n] || 0) + 1; }
    out[code] = { missing: missing.length, same: same.length, sentences: I.sentencesOf(code).length, missingNs: Object.entries(ns).sort((a, b) => b[1] - a[1]).slice(0, 25), missingSample: missing.slice(0, 40), sameSample: same.slice(0, 60) };
  }
  await new Promise(r => I.set('en', r));
  return JSON.stringify(out);
})()
