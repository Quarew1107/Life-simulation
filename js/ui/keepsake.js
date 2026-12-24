// Keepsake (playtest report, Dec 24 2026, decision 7): the life that has just ended as a picture, 1080 x 1350, to keep or to share.
// Made on this computer from the life's own records; nothing is sent anywhere. Reading and drawing only.
(function (LES) {
  'use strict';
  const U = LES.U, P = LES.P, T = (k, p) => LES.I18n.t(k, p), G = s => LES.I18n.g(s);
  const KS = LES.Keepsake = { W: 1080, H: 1350 };

  // The facts on it, in the order they are drawn: { name, years, stars, lines, moments, foot }.
  KS.facts = function (w) {
    const s = w.player, e = s && s.ended, p = e && w.people[e.id]; if (!p) return null;
    const L = e.legacy, other = KS.partner(w), kids = p.children.length, grand = p.children.reduce((t, id) => t + w.people[id].children.length, 0);
    const lines = [];
    if (other) lines.push(T('remember.partner', { other: P.name(other) }));
    if (kids || grand) lines.push(T('remember.family', { kids: { key: 'remember.kids', params: { count: kids } }, grand: { key: 'remember.grand', params: { count: grand } } }));
    lines.push(T('remember.peak', { worth: U.fmtMoney(Math.max(p.peakNw || 0, e.nw || 0)) }));
    if (L && L.goal && L.prog > 0) lines.push(T('legacy.goal', { goal: G(L.goalText), pct: L.prog }));
    const big = (s.moments || []).filter(m => m.big && m.day >= (e.since || 0) && m.day <= e.day), pick = big.length <= 5 ? big : [0, 1, 2, 3, 4].map(i => big[Math.round(i * (big.length - 1) / 4)]); // (from the whole life, not only its end)
    return { p, name: P.name(p), years: p.birthDay < 0 && e.why === 'died' ? `${U.fmtDate(e.day)} · ${T('succ.diedAt', { age: e.age })}` : T('remember.years', { from: U.fmtDate(p.birthDay), to: U.fmtDate(e.day), age: e.age }), // (somebody older than the town has no birth year in its calendar)
      stars: L ? L.stars : 0, lines,
      moments: pick.map(m => `${T('pn.race.year', { year: U.dayToDate(Math.max(0, m.day)).year })} · ${T(`moment.${m.kind}`, m.params)}`), foot: `${LES.townName(w)} · ${T('app.title')}` };
  };
  // The partner of the last day: a death ends the partnership in the engine, but not in memory.
  KS.partner = function (w) {
    const s = w.player, e = s.ended, p = w.people[e.id], id = s.married ? s.married.pid : e.partner !== undefined && e.partner !== null ? e.partner : p.partnerId;
    return id !== null && id !== undefined ? w.people[id] || null : null;
  };

  KS.make = function (w) {
    const f = KS.facts(w); if (!f) return null;
    const c = document.createElement('canvas'); c.width = KS.W; c.height = KS.H; const g = c.getContext('2d'), mid = KS.W / 2, serif = '"Noto Serif", Georgia, "Songti SC", "Yu Mincho", "Batang", serif', sans = 'Inter, "Segoe UI", "Microsoft YaHei", "Yu Gothic", "Malgun Gothic", sans-serif';
    g.fillStyle = '#1F5145'; g.fillRect(0, 0, KS.W, KS.H); g.fillStyle = '#FAF7EE'; g.fillRect(36, 36, KS.W - 72, KS.H - 72); g.strokeStyle = '#C0A062'; g.lineWidth = 4; g.strokeRect(54, 54, KS.W - 108, KS.H - 108);
    const pic = document.createElement('canvas'); pic.width = 288; pic.height = 384; LES.Portrait.draw(pic, w, f.p);
    g.fillStyle = '#E4EDE6'; g.fillRect(mid - 150, 92, 300, 396); g.drawImage(pic, mid - 144, 98, 288, 384); g.strokeRect(mid - 150, 92, 300, 396);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    let y = 560, gap = 0, dry = true;
    // Text in the middle, wrapped by words (or by letters where a language has no spaces), at most n lines; the size goes down first.
    const text = (str, size, font, color, n, bold) => {
      const max = KS.W - 200, wrap = () => { const parts = /\s/.test(str) ? str.split(/\s+/) : [...str], join = /\s/.test(str) ? ' ' : '', out = ['']; for (const q of parts) { const t = out[out.length - 1] ? out[out.length - 1] + join + q : q; if (g.measureText(t).width <= max || !out[out.length - 1]) out[out.length - 1] = t; else out.push(q); } return out; };
      let rows; for (;; size -= 2) { g.font = `${bold ? '700 ' : ''}${size}px ${font}`; rows = wrap(); if (rows.length <= n || size <= 22) break; }
      g.fillStyle = color; for (const r of rows.slice(0, n)) { if (!dry) g.fillText(r, mid, y, max); y += Math.round(size * 1.32); }
      y += gap;
    };
    const body = () => {
      y = 560; text(f.name, 60, serif, '#1A1A14', 2, true); y += 2; text(f.years, 28, sans, '#5A5646', 2);
      if (f.stars) { y += 16; g.font = `44px ${sans}`; g.fillStyle = '#A8762A'; if (!dry) g.fillText('★'.repeat(f.stars) + '☆'.repeat(5 - f.stars), mid, y); y += 48 + gap; }
      for (const l of f.lines) text(l, 32, sans, '#1A1A14', 2);
      if (f.moments.length) { y += 12; g.fillStyle = '#C0A062'; if (!dry) g.fillRect(mid - 60, y - 22, 120, 3); y += 22; for (const m of f.moments) if (y < KS.H - 140) text(m, 28, sans, '#3A4F48', 1); }
    };
    body(); gap = Math.max(0, Math.min(40, Math.floor((KS.H - 170 - y) / (2 + (f.stars ? 1 : 0) + f.lines.length + f.moments.length)))); dry = false; body(); // (measured first, then spread over the card)
    gap = 0;
    y = KS.H - 82; text(f.foot, 24, sans, '#5A5646', 1);
    return c;
  };
  KS.save = async function (w) {
    const c = KS.make(w); if (!c) return false;
    const b = await new Promise(r => c.toBlob(r, 'image/png')), name = `${KS.facts(w).name.replace(/[\u0000-\u001f\\/:*?"<>|]+/g, '_')}.png`;
    const f = new File([b], name, { type: 'image/png' });
    // On a phone the share sheet (which also saves); elsewhere a file.
    if (LES.I18n.touch && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e.name === 'AbortError') return false; } }
    const a = document.createElement('a'); a.download = name; a.href = URL.createObjectURL(b); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    if (LES.UI.toast) LES.UI.toast(`🖼️ ${U.esc(T('pc.saved', { file: name }))}`);
    return true;
  };
})(globalThis.LES = globalThis.LES || {});
