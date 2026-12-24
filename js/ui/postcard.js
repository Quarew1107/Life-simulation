// Postcard (Dec 2026, evening retest "Add 12"): View -> "Save a postcard" saves what the map shows now, with a band
// underneath: the town's name and year, its people, the richest person and the town records taken. A PNG file the
// player can keep or share. Drawing only.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, T = (k, p) => LES.I18n.t(k, p);
  const PC = LES.Postcard = {};
  PC.make = function (app) {
    const w = app.world, src = app.renderer.cv, band = Math.round(86 * (app.renderer.dpr || 1));
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height + band;
    const g = c.getContext('2d');
    g.drawImage(src, 0, 0);
    g.fillStyle = '#121822'; g.fillRect(0, src.height, c.width, band);
    g.fillStyle = '#f2c14e'; g.fillRect(0, src.height, c.width, Math.max(2, band / 30));
    const s = band / 86, rich = w.living.filter(p => p.alive && !p.away).sort((a, b) => b.nw - a.nw)[0], rec = LES.Records ? LES.Records.count(w) : null;
    g.fillStyle = '#f3ecdc'; g.font = `bold ${Math.round(26 * s)}px "Silkscreen", monospace`; g.textBaseline = 'top';
    g.fillText(`${LES.townName(w)} · ${T('pn.race.year', { year: U.dayToDate(Math.max(0, w.day)).year })}`, 18 * s, src.height + 14 * s);
    g.font = `${Math.round(16 * s)}px Inter, sans-serif`; g.fillStyle = '#b9c0cc';
    g.fillText(T('pc.line', { n: w.counts.living, name: rich ? P.name(rich) : '-', amt: rich ? U.fmtMoney(rich.nw) : '-', taken: rec ? rec.taken : 0, of: rec ? rec.of : 0 }) + (LES.Challenges && LES.Challenges.words(w) ? ` · ${LES.Challenges.words(w)}` : '') + (LES.God && LES.God.sandbox(w) ? ` · ${T('pc.sandbox')}` : ''), 18 * s, src.height + 52 * s);
    return c;
  };
  PC.save = function (app) {
    if (!app || !app.world) return;
    const c = PC.make(app), a = document.createElement('a');
    a.download = `${String(LES.townName(app.world)).replace(/[^A-Za-z0-9-]+/g, '-')}-year-${U.dayToDate(Math.max(0, app.world.day)).year}.png`;
    c.toBlob(b => { if (!b) return; a.href = URL.createObjectURL(b); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); const UI = LES.UI; if (UI && UI.toast) UI.toast(`🖼️ ${U.esc(T('pc.saved', { file: a.download }))}`); });
  };
})(globalThis.LES = globalThis.LES || {});
