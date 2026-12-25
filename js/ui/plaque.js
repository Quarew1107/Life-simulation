// Pieces of the Heritage house design (docs/NEW_UI_BUILD_PLAN.md), shared by its screens. Styles: css/heritage.css.
//   LES.Plaque.dress(root)            frames every [data-pl] in root: notched corners, an outer line and a brass line inside
//   LES.lineIcon(name, size, weight)  an icon as thin lines in the colour of the text (the drawings of js/ui/storybook.js)
(function (LES) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const notch = (w, h, r, k) => `M${k + r} ${k}H${w - k - r}A${r} ${r} 0 0 0 ${w - k} ${k + r}V${h - k - r}A${r} ${r} 0 0 0 ${w - k - r} ${h - k}H${k + r}A${r} ${r} 0 0 0 ${k} ${h - k - r}V${k + r}A${r} ${r} 0 0 0 ${k + r} ${k}Z`;
  function frame(el) {
    const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return;
    let s = el.querySelector(':scope>svg.plq');
    if (!s) { s = document.createElementNS(NS, 'svg'); s.setAttribute('class', 'plq'); s.setAttribute('aria-hidden', 'true'); el.prepend(s); }
    const r = h < 60 ? 6 : 9, d = notch(w, h, r, 0.7);
    s.setAttribute('width', w); s.setAttribute('height', h);
    s.innerHTML = `<path class="f" d="${d}"/><path class="o" d="${d}"/><path class="i" d="${notch(w, h, r, 4.2)}"/>`;
  }
  const watch = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(list => { for (const e of list) if (e.target.isConnected) frame(e.target); else watch.unobserve(e.target); });
  // (new words in a button of the same size threw its frame away: put back at once)
  const words = new MutationObserver(list => { for (const e of list) if (e.target.isConnected && !e.target.querySelector(':scope>svg.plq')) frame(e.target); });
  LES.Plaque = { dress(root) { for (const el of root.querySelectorAll('[data-pl]')) { frame(el); if (watch) watch.observe(el); words.observe(el, { childList: true }); } } };
  LES.lineIcon = (name, size = 24, weight = 1.4) => `<svg class="ln-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(LES.INK_ICONS || {})[name] || ''}</svg>`;
})(globalThis.LES = globalThis.LES || {});
