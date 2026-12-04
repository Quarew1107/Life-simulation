// Round 2: language check of journal, town feed and event keys. Returns short text.
(async () => {
  const Pl = LES.Player, I = LES.I18n, out = [];
  const base = Object.assign({}, LES.DEFAULTS);
  const rngS = (s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)(4242);
  const journal = [], feed = new Set(), flood = new Set();
  const LIVES = [{ c: 'my', stage: 'adult', y: 7, seed: 'r2-i1', mature: true }, { c: 'us', stage: 'teen', y: 8, seed: 'r2-i2' }, { c: 'uk', stage: 'adult', y: 6, seed: 'r2-i3' }, { c: 'cn', stage: 'senior', y: 5, seed: 'r2-i4' }];
  for (const L of LIVES) {
    LES.Countries.ensure(Object.assign({}, base, { country: L.c })); LES.Countries.use(L.c);
    const pk = LES.Countries.get(L.c);
    const cfg = Object.assign({}, base, (pk && pk.defaults) || {}, { seed: L.seed, founders: 100, country: L.c, play: 'random', playStage: L.stage });
    LES.Countries.ensure(cfg); const w = new LES.World(cfg); Pl.begin(w); if (L.mature) w.player.mature = true;
    const kinds = Object.keys(Pl.HANDLERS);
    for (let d = 0; d < L.y * 365; d++) {
      for (const it of (w.player.inbox || []).slice()) { const ev = Pl.eventById(it.ev); let ok = false; if (ev && rngS() < 0.7) { const chs = ev.choices.slice().sort(() => rngS() - 0.5); for (const ch of chs) { const r = Pl.choose(w, it.uid, ch.id); if (!(r && r.error)) { ok = true; break; } } } if (!ok) Pl.autoDecide(w, it.uid); }
      if (d % 9 === 2 && !w.player.ended) Pl.plan(w, kinds[Math.floor(rngS() * kinds.length)], { vac: (w.vacancies[0] || {}).id, pid: w.living[Math.floor(rngS() * w.living.length)].id, load: 'hard', kind: 'civil', field: 'art' });
      w.step();
      if (d % 30 === 0) for (const e of w.feed) { feed.add(e.text); if (/flood|monsoon/i.test(e.text)) flood.add(e.text); }
    }
    for (const e of w.feed) { feed.add(e.text); if (/flood|monsoon/i.test(e.text)) flood.add(e.text); }
    for (const e of w.player.journal) journal.push(e);
  }
  const recs = []; const seen = new Set();
  const norm = s => s.replace(/\d[\d,.]*/g, 'N');
  for (const e of journal) { const k = JSON.stringify([e.key, Object.keys(e.params || {})]); if (!seen.has(k)) { seen.add(k); recs.push({ src: 'journal', rec: e }); } }
  const fs = new Set(); for (const t of feed) { const k = norm(t).replace(/[A-Z][a-z]+( [A-Z][a-z]+)*/g, 'X'); if (!fs.has(k)) { fs.add(k); recs.push({ src: 'feed', rec: t }); } }
  for (const t of flood) recs.push({ src: 'flood', rec: t });
  for (const t of ['Monsoon floods', 'Home was flooded (RM1,000 of damage, RM500 government aid)']) recs.push({ src: 'floodsample', rec: t });
  out.push(`lives ${LIVES.length}; journal ${journal.length} entries -> ${recs.filter(r => r.src === 'journal').length} unique keys/shapes; feed ${feed.size} -> ${recs.filter(r => r.src === 'feed').length} shapes; flood lines ${flood.size}`);
  const setLang = code => new Promise(res => I.set(code, res));
  await setLang('en');
  const enText = recs.map(r => I.render(r.rec));
  const evs = Pl.EVENTS; const evKeys = []; for (const e of evs) { evKeys.push(`ev.${e.id}.title`, `ev.${e.id}.body`); for (const ch of e.choices) evKeys.push(`ev.${e.id}.${ch.id}`, `ev.${e.id}.${ch.id}.res`); }
  const enMissingEv = evKeys.filter(k => !I.has(k, 'en')).length;
  const lc = /[a-z]{3,}( [a-z]{2,}){2,}/;
  for (const code of ['zh-Hans', 'ja', 'ko', 'es']) {
    await setLang(code);
    const f = { ph: [], raw: [], same: [], partial: [] };
    recs.forEach((r, i) => {
      let t; try { t = I.render(r.rec); } catch (e) { f.raw.push(`${r.src} EXC ${e.message}`); return; }
      if (typeof t !== 'string') { f.raw.push(`${r.src} non-string`); return; }
      if (/\{\w+\}/.test(t)) f.ph.push(`${r.src}: ${t.slice(0, 110)}`);
      if (/\b(ev|cmd|life|love|res|ta|time|moment|pl|j)\.[A-Za-z0-9_-]+\.[A-Za-z0-9_.-]+/.test(t)) f.raw.push(`${r.src}: ${t.slice(0, 110)}`);
      else if (t === enText[i] && lc.test(t)) f.same.push(`${r.src}: ${t.slice(0, 110)}`);
      else if (code !== 'es' && lc.test(t.replace(/\b(RM|AI)\b/g, ''))) f.partial.push(`${r.src}: ${t.slice(0, 120)}`);
    });
    const missEv = evKeys.filter(k => !I.has(k, code)).length;
    const fl = recs.map((r, i) => r.src.startsWith('flood') ? `${I.render(r.rec).slice(0, 80)}` : null).filter(Boolean);
    out.push(`### ${code}: ph ${f.ph.length}, rawKey ${f.raw.length}, identicalToEnglish ${f.same.length}, partialEnglish ${f.partial.length}; eventKeysMissing ${missEv}/${evKeys.length} (en missing ${enMissingEv})`);
    for (const k of ['ph', 'raw', 'same', 'partial']) if (f[k].length) out.push(`  ${k}: ` + [...new Set(f[k])].slice(0, 5).join('\n       '));
    out.push(`  flood renders: ${[...new Set(fl)].slice(0, 5).join(' || ')}`);
  }
  await setLang('en'); LES.Countries.ensure(LES.DEFAULTS);
  return out.join('\n');
})()
