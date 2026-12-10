// Steps for tools/shot.py (Dec 2026 redesign): the main screens, in a language set by window.SHOT_LANG.
[
  { name: 'setup', js: `localStorage.setItem('les-tour','1'); await new Promise(r => LES.I18n.set(window.SHOT_LANG || 'en', () => { LES.Setup.open(LES_APP, true); r(); }));` },
  { name: 'town', js: `const A = LES_APP; LES.Setup.close(); A.newWorld(Object.assign({}, LES.DEFAULTS, { seed: 'shot', founders: 150 })); LES.Setup.close(); if (!A.paused) A.togglePause(); for (let d = 0; d < 400; d++) A.world.step(); document.querySelector('#map-tools [data-z=in]').click(); LES.UI.setTab('stats'); LES.UI.update(true);` },
  { name: 'speed', js: `document.querySelector('#speed [data-s=menu]').click();` },
  { name: 'menu', js: `LES.UI.closePops(); document.getElementById('btn-menu').click();` },
  { name: 'person', js: `LES.UI.closePops(); const w = LES_APP.world; const p = w.living.filter(q => q.alive && q.adult).sort((a, b) => b.nw - a.nw)[0]; LES_APP.select(p.id, false); LES.UI.setTab('person'); LES.UI.update(true);` },
  { name: 'news', js: `LES.UI.setTab('feed'); LES.UI.update(true);` },
  { name: 'life', js: `const A = LES_APP; A.newWorld(Object.assign({}, LES.DEFAULTS, { seed: 'shot-life', founders: 150, play: 'random', playStage: 'adult' })); LES.Setup.close(); if (!A.paused) A.togglePause(); for (let d = 0; d < 40; d++) A.world.step(); LES.UI.lifePage = null; LES.UI.setTab('life'); A.focusPlayer(); LES.UI.update(true);` },
  { name: 'tour', js: `localStorage.removeItem('les-tour'); LES.UI.tourStart();` },
]
