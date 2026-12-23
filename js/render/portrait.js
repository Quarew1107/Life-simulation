// Portraits: which face a person shows, from their real condition (health, energy, stress, mood, a recent big moment), and the portrait
// in a canvas of the page. The drawing is js/render/ink-portrait.js. It reads the world and never changes it.
(function (LES) {
  'use strict';
  const PT = LES.Portrait = {};
  const HAPPY = new Set(['married', 'child', 'grandchild', 'graduated', 'firstJob', 'promoted', 'together', 'business', 'elected', 'jackpot', 'home', 'retired']);

  // The face to show, from the person's real state. Big moments only count for the person being played.
  PT.expression = function (w, p) {
    if (!p.alive) return 'neutral';
    if (p.health < 35) return 'unwell';
    const s = w.player;
    if (s && s.id === p.id && s.moments && s.moments.length) {
      const m = s.moments[s.moments.length - 1];
      if (m.kind === 'lost' && w.day - m.day <= 30) return 'sad';
      if (HAPPY.has(m.kind) && w.day - m.day <= 3) return 'excited';
    }
    if (p.energy < 25) return 'tired';
    if (p.stress > 70) return 'worried';
    if (p.happy < 30) return 'sad';
    if (p.happy > 70 && p.stress < 40) return 'happy';
    return 'neutral';
  };

  // Draw person p's portrait into canvas c (it is made sharp for the screen; its size on the page comes from the style sheet).
  // false = nothing to draw. opts: { expr, blink }.
  PT.draw = function (c, w, p, opts) {
    if (!c || !p) return false;
    const q = LES.InkPortrait.of(w, p), mood = (opts && opts.expr) || q.mood, d = Math.max(2, window.devicePixelRatio || 1), W = 96, H = Math.round(W * 1.16);
    c.width = W * d; c.height = H * d; c.classList.add('ink-portrait');
    const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); LES.InkPortrait.draw(g, q.o, W, { mood, blink: opts && opts.blink }); c._por = { pid: p.id, expr: mood }; return true;
  };

  // A small still face for a list, as an <img>. Kept until the person looks different (mood, five more years, death).
  const small = new WeakMap(); let pad = null;
  PT.img = function (w, p) {
    if (typeof document === 'undefined' || !LES.InkPortrait) return '';
    let m = small.get(w); if (!m) small.set(w, m = new Map());
    const mood = PT.expression(w, p), key = `${mood}|${Math.floor(LES.P.age(w, p) / 5)}|${p.alive}|${p.custom ? JSON.stringify(p.look) : ''}`; let q = m.get(p.id);
    if (!q || q.key !== key) {
      pad = pad || document.createElement('canvas'); pad.width = 64; pad.height = 74; const g = pad.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0);
      LES.InkPortrait.draw(g, LES.InkPortrait.of(w, p).o, 64, { mood }); m.set(p.id, q = { key, url: pad.toDataURL() }); if (m.size > 400) m.delete(m.keys().next().value);
    }
    return `<img class="face" src="${q.url}" alt="" width="32" height="37">`;
  };

  // Now and then every portrait on screen blinks (only the face changes; nothing else is redrawn).
  let blinkTimer = 0;
  PT.startBlinking = function (getWorld) {
    if (blinkTimer || typeof document === 'undefined') return;
    blinkTimer = setInterval(() => {
      const w = getWorld();
      if (!w || document.hidden || LES.U.reducedMotion()) return; // (no blinking when the player asked for less motion)
      for (const c of document.querySelectorAll('canvas')) {
        if (!c._por || !c.isConnected || Math.random() < 0.4) continue; // drawing only: Math.random, never the world's dice
        const p = w.people[c._por.pid], expr = c._por.expr;
        if (!p || !p.alive) continue;
        PT.draw(c, w, p, { expr, blink: true });
        setTimeout(() => { if (c.isConnected) PT.draw(c, w, p, { expr }); }, 160);
      }
    }, 3800);
  };
})(globalThis.LES = globalThis.LES || {});
