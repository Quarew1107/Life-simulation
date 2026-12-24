// The town newspaper (Phase 6): every month an issue is filed from the month's biggest stories in the
// feed and the town's numbers, so the archive outlives the feed (which keeps only the latest 800 items).
// Presentation only: no dice, nothing the simulation reads, not in the fingerprint. The paper's name comes
// from the country pack (names.newspaper). UI: js/ui/news-ui.js; the report prints a front page a decade.
(function (LES) {
  'use strict';
  const N = LES.News = {};
  N.MAX_ISSUES = 1500; // 125 years of monthly issues
  N.STORIES = 6;
  N.name = w => (LES.Countries.pack.names && LES.Countries.pack.names.newspaper) || `The ${LES.townName(w)} Times`;

  // The month's stories: most important first, then the latest; at most two about the same person.
  // A story about one person names them: 'Was assaulted' -> 'Aminah Yusof was assaulted'.
  N.headline = function (w, e) {
    const p = e.pid >= 0 ? w.people[e.pid] : null;
    if (!p || e.text.includes(p.first) || e.text.includes(p.last)) return e.text;
    return `${LES.P.name(p)} ${/^[A-Z][a-z]/.test(e.text) ? e.text[0].toLowerCase() + e.text.slice(1) : e.text}`;
  };
  // (a look-behind stops the whole file in browsers older than Safari 16.4: there every capital counts as a name)
  const NAMES = (() => { try { return new RegExp("(?<=\\S\\s)\\p{Lu}[\\p{L}'’.-]*", 'gu'); } catch (e) { return /[A-Z][A-Za-z'’.-]*/g; } })();
  // The kind of event a sentence tells, without its names, numbers and brackets ("Kilat gang opened a chapter in ...").
  N.family = e => { const gang = e.cat === 'crime' && /\b(gang|chapter|syndicate|turf)\b/i.test(e.text); return gang ? 'gang' : `${e.cat}|${e.text.replace(/\([^)]*\)/g, '').replace(/[\d.,%]+/g, '#').replace(NAMES, '@').replace(/(@\s*)+/g, '@ ').trim()}`; };
  // Display only: one appointment is told twice by the town ("Appointed X by ..." and "... is the new X"), and an office
  // filled twice in a day has a first holder of a few hours. Going from the newest event back, the later ones are repeats.
  N.repeats = function () {
    const seen = new Set();
    return e => { const m = e.cat === 'politics' && (/^Appointed (.+?) by /.exec(e.text) || / is the new (.+?) \(/.exec(e.text)); if (!m) return false; const k = `${e.day}|${m[1]}`; if (seen.has(k)) return true; seen.add(k); return false; };
  };
  // varied: one story of each kind and two about gangs. The plain list is kept beside it (the report's stored check values read it).
  N.pick = function (w, items, varied) {
    const sorted = items.slice().sort((a, b) => (b.imp || 0) - (a.imp || 0) || b.day - a.day), out = [], per = {}, kinds = {};
    for (const e of sorted) {
      if ((e.imp || 0) < 1) continue;
      if (e.pid >= 0 && (per[e.pid] = (per[e.pid] || 0) + 1) > 2) continue;
      const k = varied ? N.family(e) : ''; if (varied && (kinds[k] = (kinds[k] || 0) + 1) > (k === 'gang' ? 2 : 1)) continue; // one story of each kind, two about gangs
      out.push({ day: e.day, text: N.headline(w, e), cat: e.cat || 'life', imp: e.imp || 0, pid: e.pid === undefined ? -1 : e.pid });
      if (out.length >= N.STORIES) break;
    }
    // The lead of the varied issue names somebody whenever anybody did something (playtest report, Dec 24 2026: three leads in four were
    // about nobody), unless the town's own news is really big; and it is not last month's lead again.
    if (varied && out.length) {
      const is = (w.news && w.news.issues) || [], last = is.length && (is[is.length - 1].varied || [])[0], was = last ? N.family(last) : '', e0 = sorted[0];
      if (!((e0.imp || 0) >= 3) && (out[0].pid < 0 || N.family(out[0]) === was)) {
        const e = sorted.find(x => (x.imp || 0) >= 1 && x.pid >= 0 && w.people[x.pid] && N.family({ cat: x.cat || 'life', text: N.headline(w, x) }) !== was);
        if (e) { const text = N.headline(w, e), i = out.findIndex(x => x.text === text && x.pid === e.pid), it = i >= 0 ? out.splice(i, 1)[0] : { day: e.day, text, cat: e.cat || 'life', imp: e.imp || 0, pid: e.pid }; out.unshift(it); out.length = Math.min(out.length, N.STORIES); }
      }
    }
    return out;
  };

  N.file = function (w) {
    const news = w.news = w.news || { issues: [], lastDay: -1, last: null };
    const items = [];
    for (let i = w.feed.length - 1; i >= 0 && w.feed[i].day > news.lastDay; i--) items.push(w.feed[i]);
    const s = w.stats, prev = news.last || { births: 0, deaths: 0, bizStarted: 0, bizFailed: 0, immigrants: 0, emigrants: 0 };
    const now = { births: s.births, deaths: s.deaths, bizStarted: s.bizStarted, bizFailed: s.bizFailed, immigrants: s.immigrants || 0, emigrants: s.emigrants || 0 };
    const d = k => now[k] - (prev[k] || 0);
    news.issues.push({ no: news.issues.length ? news.issues[news.issues.length - 1].no + 1 : 1, day: w.day, stories: N.pick(w, items), varied: N.pick(w, items, true),
      births: d('births'), deaths: d('deaths'), opened: d('bizStarted'), closed: d('bizFailed'), arrived: d('immigrants'), left: d('emigrants') });
    if (news.issues.length > N.MAX_ISSUES) news.issues.shift();
    news.lastDay = w.day; news.last = now;
  };

  // The issue for a day (the last one filed on or before it).
  N.issueAt = function (w, day) {
    const is = (w.news && w.news.issues) || [];
    let lo = 0, hi = is.length - 1, best = null;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (is[m].day <= day) { best = m; lo = m + 1; } else hi = m - 1; }
    return best;
  };

  LES.Systems.register({ id: 'news', order: 200, month(w) { N.file(w); } });
})(globalThis.LES = globalThis.LES || {});
