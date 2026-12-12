// Translation check of the engine's own records (Dec 2026). Runs a town in each country (with a played life),
// collects every English sentence the engine writes (the event feed and every life story), then shows each one
// in each language and lists what is still English, grouped by its shape (numbers -> #, names -> N).
// For Chinese, Japanese and Korean: any Latin word that is not a name or an allowed abbreviation.
// For Spanish: the sentence came back unchanged, or still has English words in it.
// Settings: window.REC = { years, founders, countries, langs }.
(async () => {
  const R = Object.assign({ years: 15, founders: 150, countries: ['my', 'uk', 'us', 'cn'], langs: ['zh-Hans', 'ja', 'ko', 'es'] }, window.REC || {});
  const I = LES.I18n, P = LES.P, Pl = LES.Player;
  const texts = new Map(), names = new Set();
  const put = s => String(s || '').split(/[\s\-'’.,()]+/).forEach(x => x && names.add(x));
  const keep = (t, c) => { if (typeof t === 'string' && t && texts.size < 40000 && !texts.has(t)) texts.set(t, c); };
  const logBase = P.log;
  P.log = function (w, p, text, cat, imp) { keep(text, w.cfg.country || 'my'); return logBase.apply(this, arguments); };
  for (const c of R.countries) {
    const w = new LES.World(Object.assign({}, LES.DEFAULTS, { seed: `rec-${c}`, founders: R.founders, country: c, play: 'random', playStage: 'adult' }));
    const pf = w.pushFeed.bind(w);
    w.pushFeed = e => { keep(e && e.text, c); return pf(e); };
    if (Pl && w.player) { Pl.begin(w); while (w.player.waiting) w.step(); w.player.played = true; }
    for (let d = 0; d < R.years * 365; d++) {
      w.step();
      if (w.player && w.player.inbox && w.player.inbox.length) for (const it of w.player.inbox.slice()) Pl.autoDecide(w, it.uid);
      if (d % 120 === 0) await new Promise(r => setTimeout(r, 0));
    }
    for (const p of w.people) { put(P.name(p)); for (const e of p.log || []) keep(e.text, c); }
    for (const b of w.biz || []) put(b.name);
    for (const b of w.town.buildings) put(b.label);
    for (const e of w.feed) keep(e.text, c);
    try { put(LES.townName(w)); } catch (e) { /* none */ }
    const deep = (o, d) => { if (!o || d > 3 || typeof o !== 'object') return; for (const k in o) { const v = o[k]; if (k === 'name' && typeof v === 'string') put(v); else if (v && typeof v === 'object' && !/^(people|living)$/.test(k)) deep(v, d + 1); } };
    deep(w.crime, 0); deep(w.gov, 0); deep(w.market, 0);
    await new Promise(r => setTimeout(r, 0));
  }
  P.log = logBase;
  const ALLOW = new Set('RM EPF B40 M40 T20 SPM STPM PT3 UPSR GCSE GCSEs BTEC SAT GPA NHS CPF GDP CEO CPI MAX Bursa PhD IQ OK AI MBA GP HR IT UK US USA PR KLSE OPR SST GST LHDN MACC EIS STR BR1M PTPTN KWSP DOSM SOCSO PERKESO ICU TV CCTV DJ ID STEM VIP SME SMEs FTSE NYSE NASDAQ HSBC A-level A-levels ADHD HIV COVID mRNA SARS Wi-Fi Y1 Y2 Y3'.split(' '));
  const EN = /\b(the|and|of|with|from|was|were|his|her|their|they|them|this|that|into|after|before|for|a month|per|got|became|left|joined|started|opened|closed|died|born|married|moved|lost|won|took|gave|bought|sold|paid|year|years|town|people|home|job|work)\b/i;
  const shape = s => s.replace(/(?:RM|£|\$|¥)?\d[\d,.]*[kM%]?/g, '#').split(/(\s+)/).map(x => (names.has(x.replace(/[^A-Za-z\-'’]/g, '')) && /^[A-Z]/.test(x) ? 'N' : x)).join('');
  const out = {};
  const all = [...texts.entries()];
  for (const code of R.langs) {
    await new Promise(r => I.set(code, r));
    const cjk = /^(zh|ja|ko)/.test(code), groups = new Map();
    let bad = 0;
    for (const [t, c] of all) {
      const s = I.sentence(t);
      let leftover;
      if (cjk) leftover = (s.match(/[A-Za-z][A-Za-z'’\-]*/g) || []).filter(x => !names.has(x) && !ALLOW.has(x) && x.length > 1);
      else { const words = s.split(/[^A-Za-z']+/).filter(x => x && !names.has(x)).join(' '); leftover = (s === t && /[a-z]{3,}\s+[a-z]{2,}/.test(words)) || EN.test(words) ? [words.match(EN) ? words.match(EN)[0] : 'unchanged'] : []; }
      if (!leftover.length) continue;
      bad++;
      const k = shape(t), g = groups.get(k) || { n: 0, c: new Set(), en: t, shown: s, words: leftover.slice(0, 5).join(' ') };
      g.n++; g.c.add(c); groups.set(k, g);
    }
    out[code] = { checked: all.length, bad, shapes: [...groups.entries()].sort((a, b) => b[1].n - a[1].n).map(([k, g]) => ({ n: g.n, countries: [...g.c].join(','), shape: k.slice(0, 160), en: g.en.slice(0, 200), shown: g.shown.slice(0, 200), words: g.words })) };
  }
  await new Promise(r => I.set('en', r));
  return JSON.stringify(out);
})()
