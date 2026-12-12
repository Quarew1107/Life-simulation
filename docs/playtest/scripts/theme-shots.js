// Screenshots of every colour theme (Dec 2026): the Town page, the Play a Life hub and the Appearance page.
[
  { name: '_start', js: `localStorage.setItem('les-tour','1'); const A = LES_APP; LES.Setup.close(); A.newWorld(Object.assign({}, LES.DEFAULTS, { seed: 'shot-life', founders: 150, play: 'random', playStage: 'adult' })); LES.Setup.close(); if (!A.paused) A.togglePause(); for (let d = 0; d < 300; d++) A.world.step(); LES.UI.setTab('stats'); LES.UI.update(true);` },
  ...['dusk', 'daylight', 'kampung', 'pasar', 'contrast'].flatMap(t => [
    { name: `${t}-town`, js: `document.getElementById('modal').classList.add('hidden'); LES.UI.setLook({ theme: '${t}', size: 'normal', cb: false }); LES.UI.setTab('stats'); LES.UI.update(true);` },
    { name: `${t}-life`, js: `LES.UI.lifePage = null; LES.UI.setTab('life'); LES.UI.update(true);` },
    { name: `${t}-look`, js: `LES.UI.openLook();` },
  ]),
  { name: 'cb-life', js: `document.getElementById('modal').classList.add('hidden'); LES.UI.setLook({ theme: 'dusk', cb: true }); LES.UI.setTab('life'); LES.UI.update(true);` },
  { name: 'large-town', js: `LES.UI.setLook({ cb: false, size: 'large' }); LES.UI.setTab('stats'); LES.UI.update(true);` },
]
