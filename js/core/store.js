// What the browser keeps for the player (small settings, My cast, bookmarks). One door for every write, so a full or blocked
// storage is always said and never looks like it worked (playtest Dec 24 2026: writes failed in silence).
// Rounded rectangles for browsers without them (Safari before 16, Firefox before 112): without this the map stayed empty.
if (typeof CanvasRenderingContext2D !== 'undefined') for (const C of [CanvasRenderingContext2D, typeof Path2D !== 'undefined' ? Path2D : null]) if (C && !C.prototype.roundRect) C.prototype.roundRect = function (x, y, w, h, r) {
  const q = Math.max(0, Math.min(Math.abs(w) / 2, Math.abs(h) / 2, Number(Array.isArray(r) ? r[0] : r) || 0));
  this.moveTo(x + q, y); this.arcTo(x + w, y, x + w, y + h, q); this.arcTo(x + w, y + h, x, y + h, q); this.arcTo(x, y + h, x, y, q); this.arcTo(x, y, x + w, y, q); this.closePath();
};
(function (LES) {
  'use strict';
  LES.BUILD = 'dev'; // tools/build-site.py writes the version of the website copy here
  const ST = LES.Store = { failed: 0 };
  let told = false;
  const text = (k, p) => (LES.I18n ? LES.I18n.t(k, p) : k);
  ST.get = function (key, dflt) {
    try { const v = localStorage.getItem(key); return v === null ? (dflt === undefined ? null : dflt) : v; } catch (e) { return dflt === undefined ? null : dflt; }
  };
  // Returns true when it is really kept. what: 'data' for things the player made (told every time); anything else is a
  // setting (told once per visit: it still works until the page is closed).
  ST.set = function (key, value, what) {
    try { localStorage.setItem(key, value); return true; } catch (e) {
      ST.failed++;
      if (what === 'data' || !told) { if (what !== 'data') told = true; ST.warn(text(what === 'data' ? 'store.fullData' : 'store.full')); }
      return false;
    }
  };
  ST.remove = function (key) { try { localStorage.removeItem(key); } catch (e) { /* nothing was kept */ } };
  // js/ui/rescue.js shows it on the screen; before that (or in Node) it is only counted.
  ST.warn = msg => { if (LES.Rescue) LES.Rescue.notice(msg); };
})(globalThis.LES = globalThis.LES || {});
