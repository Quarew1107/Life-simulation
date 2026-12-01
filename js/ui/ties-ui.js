// Feuds and alliances (rules revision 17): the person panel's card, the Society tab's card and the report's section.
// Read-only views of LES.Ties; nothing here changes the world.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, UI = LES.UI = LES.UI || {};
  const esc = U.esc, T = (k, p) => LES.I18n.t(k, p), G = s => LES.I18n.g(s), t = (k, p) => esc(T(k, p));
  const TI = () => LES.Ties;
  const on = w => !!TI() && TI().on(w);
  const why = x => esc(G((x.k === 'feud' ? TI().WHY : TI().ALLY_WHY)[x.why] || x.why));
  const bar = (v, c) => `<span style="display:inline-block;width:46px;height:6px;background:#2a323c;border-radius:3px;vertical-align:middle"><span style="display:block;width:${Math.round(U.clamp(v, 0, 100) * 0.46)}px;height:6px;background:${c};border-radius:3px"></span></span>`;
  UI.TIE_COLOUR = { feud: '#e76f51', ally: '#5cc98a' };

  // The person panel: their feuds (most bitter first), then their allies.
  UI.tiesCard = function (w, p) {
    if (!on(w) || !p) return '';
    const list = TI().of(w, p).slice().sort((a, b) => (a.k === b.k ? b.heat - a.heat : a.k === 'feud' ? -1 : 1));
    if (!list.length) return p.adult ? `<div class="card"><h3>${t('ti.card')}</h3><p class="note">${t('ti.none')}</p></div>` : '';
    const row = x => {
      const q = w.people[TI().other(x, p)];
      const fam = x.fam ? ` <span class="muted">(${esc(T('ti.famFeud', { a: x.fam[0], b: x.fam[1] }))})</span>` : '';
      return `<li><span>${x.k === 'feud' ? '⚡' : '🤝'} ${UI.plink(w, q.id)}${fam}</span><span class="muted">${why(x)} · ${t('ti.since', { date: U.fmtMonthYear(Math.max(0, x.since)) })} ${bar(x.heat, UI.TIE_COLOUR[x.k])}</span></li>`;
    };
    const f = list.filter(x => x.k === 'feud'), a = list.filter(x => x.k === 'ally');
    return `<div class="card"><h3>${t('ti.card')}</h3>
      ${f.length ? `<div class="muted">${t('ti.feuds')}</div><ul class="list-plain">${f.map(row).join('')}</ul>` : ''}
      ${a.length ? `<div class="muted">${t('ti.allies')}</div><ul class="list-plain">${a.map(row).join('')}</ul>` : ''}
      <div class="note">${t('ti.cardNote')}</div></div>`;
  };

  // The Society tab: the town's numbers, how feuds start and end, the bitterest feuds now.
  const counts = (o, names) => Object.keys(o).sort((x, y) => o[y] - o[x]).map(k => `${esc(G(names[k] || k))} ${o[k]}`).join(' · ') || '—';
  UI.tiesTownHtml = function (w) {
    if (!on(w)) return '';
    const s = TI().summary(w), pct = x => `${Math.round(x * 100)}%`;
    const ended = s.endHow || {}, END = { faded: T('ti.end.faded'), peace: T('ti.end.peace'), elder: T('ti.end.elder'), court: T('ti.end.court'), gone: T('ti.end.gone'), talk: T('ti.end.talk'), council: T('ti.end.council') };
    const endF = {}; for (const k in ended) if (k.startsWith('feud.')) endF[k.slice(5)] = ended[k];
    return `<div class="card"><h3>${t('ti.town')}</h3>
      <div class="stat-grid">
        <div class="stat"><div class="v">${s.feuds}</div><div class="l">${t('ti.nFeuds')}</div></div>
        <div class="stat"><div class="v">${s.allies}</div><div class="l">${t('ti.nAllies')}</div></div>
        <div class="stat"><div class="v">${pct(s.inFeud)}</div><div class="l">${t('ti.inFeud')}</div></div>
        <div class="stat"><div class="v">${s.peace}</div><div class="l">${t('ti.peace')}</div></div>
        <div class="stat"><div class="v">${s.court}</div><div class="l">${t('ti.court')}</div></div>
        <div class="stat"><div class="v">${s.helped}</div><div class="l">${t('ti.helped', { amt: U.fmtMoney(s.helpSum) })}</div></div>
      </div>
      <p><span class="muted">${t('ti.causes')}:</span> ${counts(s.byWhy, TI().WHY)}</p>
      <p><span class="muted">${t('ti.allyCauses')}:</span> ${counts(s.allyWhy, TI().ALLY_WHY)}</p>
      <p><span class="muted">${t('ti.ends')}:</span> ${counts(endF, END)}</p>
      ${s.top.length ? `<div class="muted" style="margin-top:6px">${t('ti.top')}</div><ul class="list-plain">${s.top.map(x => `<li><span>⚡ ${UI.plink(w, x.a)} — ${UI.plink(w, x.b)}</span><span class="muted">${why(x)} · ${t('ti.since', { date: U.fmtMonthYear(Math.max(0, x.since)) })} ${bar(x.heat, UI.TIE_COLOUR.feud)}</span></li>`).join('')}</ul>` : ''}
      <div class="note">${t('ti.note')}</div></div>`;
  };
  // The report: a section with the town's numbers and the bitterest feuds (names only: the report is a page of its own).
  UI.tiesReport = function (w) {
    if (!on(w)) return '';
    const s = TI().summary(w), name = id => esc(P.name(w.people[id]));
    return `<section><h2>${t('ti.town')}</h2><div class="grid"><div class="card"><table>
<tr><td>${t('ti.nFeuds')} / ${t('ti.nAllies')}</td><td>${s.feuds} / ${s.allies}</td></tr>
<tr><td>${t('ti.rStarted')}</td><td>${s.started} / ${s.allied}</td></tr>
<tr><td>${t('ti.peace')} / ${t('ti.court')}</td><td>${s.peace} / ${s.court}</td></tr>
<tr><td>${t('ti.helped', { amt: U.fmtMoney(s.helpSum) })}</td><td>${s.helped}</td></tr>
<tr><td>${t('ti.passed')}</td><td>${s.passed}</td></tr></table>
<p class="note">${t('ti.causes')}: ${counts(s.byWhy, TI().WHY)}</p></div>
<div class="card"><b>${t('ti.top')}</b><table>${s.top.slice(0, 6).map(x => `<tr><td>${name(x.a)} — ${name(x.b)}</td><td>${why(x)}, ${t('ti.since', { date: U.fmtMonthYear(Math.max(0, x.since)) })}</td></tr>`).join('') || '<tr><td>—</td></tr>'}</table></div></div></section>`;
  };
})(globalThis.LES = globalThis.LES || {});
