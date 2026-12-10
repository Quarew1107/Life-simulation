// Language fit check for the Dec 2026 interface (run with tools/shot.py at a given window size):
// in every language, opens each section, sub-tab, pop-up menu and setup page, and reports any control or label whose
// words are cut off (wider than its box) or that sticks out of the side panel. Names that may shorten on purpose
// (the town's name, the weather line, the character badge, news lines) are listed apart as "by design".
[
  { name: 'fit-start', js: `
    localStorage.setItem('les-tour', '1');
    const A = LES_APP; LES.Setup.close();
    A.newWorld(Object.assign({}, LES.DEFAULTS, { seed: 'fit', founders: 150, play: 'random', playStage: 'adult' })); LES.Setup.close();
    if (!A.paused) A.togglePause(); for (let d = 0; d < 200; d++) A.world.step();
    const SEL = '#topbar button, #topbar .badge, #tabs button, .subtabs button, .menu-item, .menu-row, #map-tools .map-btn, .life-tile b, .life-views button, .life-cats button, .kpi .l, .seg button, #sec-title, .set-steps li, .how-card b, .scn-card b, .set-nav button, .tour button, #news-more';
    const BYDESIGN = el => el.closest('#town-sub, #mood, #regime, #play-badge, .toast, #time-text');
    const out = window.__out = { cut: [], bydesign: [], outside: [], flat: [] };
    const seen = new Set();
    const check = where => {
      const lang = LES.I18n.lang();
      for (const el of document.querySelectorAll(SEL)) {
        if (!el.offsetParent || el.closest('.hidden')) continue;
        const txt = (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 60);
        if (!txt) continue;
        const cut = el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 2 && getComputedStyle(el).overflow !== 'visible';
        const k = lang + '|' + txt;
        if (cut && !seen.has(k)) { seen.add(k); (BYDESIGN(el) ? out.bydesign : out.cut).push(lang + ' · ' + where + ' · ' + txt + ' (' + el.scrollWidth + '>' + el.clientWidth + ')'); }
      }
      // Every button is a raised key (Dec 2026): report one with no raised edge (links, pills in the rail and menu rows are flat on purpose).
      for (const b of document.querySelectorAll('#side button, .modal-card button, #map-wrap .life-story button, #map-wrap .life-planner button')) {
        if (!b.offsetParent || b.closest('#tabs, .pop, .menu-item, .story-family') || /link|plink|\bx\b|news-more|spd-|play-badge|sheet-grip/.test(b.className)) continue;
        if (!/inset/.test(getComputedStyle(b).boxShadow)) { const k = 'flat|' + where + '|' + b.className; if (!seen.has(k)) { seen.add(k); out.flat.push(where + ' · ' + (b.className || '(no class)') + ' in ' + (b.parentElement.className || b.parentElement.tagName) + ' · ' + (b.innerText || '').trim().slice(0, 30)); } }
      }
      const side = document.getElementById('side-main');
      if (side && side.scrollWidth > side.clientWidth + 1) out.outside.push(lang + ' · ' + where + ' · side panel ' + side.scrollWidth + '>' + side.clientWidth);
      if (document.documentElement.scrollWidth > window.innerWidth + 1) out.outside.push(lang + ' · ' + where + ' · page ' + document.documentElement.scrollWidth);
    };
    window.__fit = async () => {
      for (const [lang] of LES.I18n.LANGS) {
        await new Promise(r => LES.I18n.set(lang, r));
        for (const tab of ['life', 'person', 'place', 'leaders', 'stats', 'society', 'crime', 'gov', 'feed']) {
          if (tab === 'person') A.select(A.world.living.find(p => p.alive && p.adult).id, false);
          LES.UI.setTab(tab); LES.UI.update(true); await new Promise(r => setTimeout(r, 60)); check(tab);
        }
        const U = LES.UI;
        for (const g of ['overview', 'money', 'story', 'family', 'details']) { U.personGrp = g; U.setTab('person'); U.update(true); await new Promise(r => setTimeout(r, 40)); check('person:' + g); }
        U.personGrp = 'overview'; U.setTab('life'); U.lifeView = 'A';
        for (const pg of ['work', 'learn', 'money', 'love', 'health', 'passion', 'community', 'friends']) { U.lifePage = pg; U._lifeHtml = null; U.renderLife(); await new Promise(r => setTimeout(r, 40)); check('life:' + pg); }
        U.lifePage = null; U.lifeView = 'B'; U.planOpen = true; U._lifeHtml = null; U.update(true); if (U.renderPlanner) U.renderPlanner(); await new Promise(r => setTimeout(r, 60)); check('planner');
        U.lifeView = 'C'; U._lifeHtml = null; U.update(true); if (U.renderStory) U.renderStory(); if (U.renderPlanner) U.renderPlanner(); await new Promise(r => setTimeout(r, 60)); check('story');
        U.lifeView = 'A'; U._lifeHtml = null; U.update(true); if (U.renderStory) U.renderStory(); if (U.renderPlanner) U.renderPlanner();
        const modal = document.getElementById('modal'), dlg = async (name, fn) => { try { fn(); await new Promise(r => setTimeout(r, 80)); check(name); } catch (e) { /* not available */ } modal.classList.add('hidden'); };
        await dlg('newspaper', () => LES.NewsUI.open(A)); await dlg('market', () => { U.openBursa(); if (U.renderBursa) U.renderBursa(); }); U.bursaOpen = false;
        await dlg('fate', () => A.askFate(A.world.living.find(p => p.alive && p.adult).id)); await dlg('cast', () => U.openCastCreator(-1));
        for (const id of ['btn-menu', 'btn-view']) { document.getElementById(id).click(); await new Promise(r => setTimeout(r, 30)); check(id); LES.UI.closePops(); }
        document.querySelector('#speed [data-s=menu]').click(); await new Promise(r => setTimeout(r, 30)); check('speed'); LES.UI.closePops();
        LES.Setup.open(A, false); await new Promise(r => setTimeout(r, 60)); check('setup1');
        document.querySelector('[data-how=play]').click(); check('setup1-play');
        document.getElementById('set-next').click(); check('setup2'); document.getElementById('set-next').click(); check('setup3'); LES.Setup.close();
        LES.UI.tourStep(0); check('tour'); LES.UI.tourEnd();
      }
      await new Promise(r => LES.I18n.set('en', r));
    };` },
  { name: 'fit-run', js: `await window.__fit();` },
]
