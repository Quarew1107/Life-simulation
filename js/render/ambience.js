// What the day looks like (presentation only, never changes the simulation): work uniforms, wedding and festival clothes, sunrise and
// sunset, the season, festivals, the weather, lightning, and the bubble over someone who is busy. Rain, snow, lights and decorations are
// drawn by js/render/iso-air.js.
(function (LES) {
  'use strict';
  const U = LES.U;
  const A = LES.Ambience = {};
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
  const rnd = (n) => hash(n) / 4294967296;

  // ---- Uniforms ----
  const JOB_OUTFIT = { chef: 'chef', doctor: 'medic', nurse: 'medic', construction: 'hardhat', electrician: 'hardhat', rider: 'rider', accountant: 'office', banker: 'business', manager: 'business', sales: 'office', softdev: 'office', engineer: 'office', teacher: 'office',
    // Expansion 1 jobs and uniforms
    mechanic: 'overalls', plumber: 'overalls', equiptech: 'overalls', carpenter: 'hardhat', security: 'security', firefighter: 'firefighter',
    labtech: 'labcoat', scientist: 'labcoat', envofficer: 'labcoat', waiter: 'apron', barista: 'apron', careasst: 'medic', pharmacist: 'medic', paramedic: 'medic',
    architect: 'business', lawyer: 'business', researchcoord: 'business', itsupport: 'office', analyst: 'office', journalist: 'office', socialworker: 'office' };
  // Event clothes (Expansion 1), only for a real event in the person's life: a graduation gown for two days after
  // a degree, wedding clothes the day partners get together (community dress where the country has it).
  A.eventOutfit = function (p, day) {
    const log = p.log;
    for (let i = log.length - 1; i >= 0 && log[i].day >= day - 2; i--) {
      const e = log[i];
      if (e.cat === 'edu' && e.text.startsWith('Graduated') && p.quals.length && p.quals[p.quals.length - 1] !== 'VOC') return 'gown';
      if (e.cat === 'family' && e.text.startsWith('Became partners') && e.day >= day - 1) {
        if (p.eth === 'malay') return p.sex === 'M' ? 'bajuMelayu' : 'kurung';
        if (p.eth === 'indian') return p.sex === 'M' ? 'kurta' : 'saree';
        if (p.eth === 'chinese' || (LES.Countries.pack.art || {}).style === 'cn') return 'cny';
        return 'wedding';
      }
    }
    return null;
  };
  A.outfitFor = function (p, slotAct) {
    if (!slotAct) return null;
    if (slotAct.act === 'WORK' && p.job) return JOB_OUTFIT[p.job.jobId] || null;
    if (slotAct.act === 'SCHOOL') return 'school';
    if (slotAct.act === 'PRISON') return slotAct.sub === 'prison' ? 'prisoner' : null;
    if (slotAct.act === 'WORSHIP') return p.rel === 'islam' ? (p.sex === 'M' ? 'bajuMelayu' : 'kurung') : p.rel === 'hinduism' ? (p.sex === 'F' ? 'saree' : 'kurta') : p.rel === 'christianity' ? 'office' : null;
    if (slotAct.act === 'TRAIN' && /Gym|Sports|Running/.test(slotAct.label)) return 'sport';
    if (slotAct.act === 'GIG') return /labour/i.test(slotAct.label) ? 'hivis' : /delivery/i.test(slotAct.label) ? 'rider' : null;
    return null;
  };

  const fcache = { day: -1, f: null };
  // The country's look (pack.art); Malaysia uses the defaults below.
  const ART = () => LES.Countries.pack.art || {};
  const OUTFITS = [['raya', { eth: 'malay' }, 'bajuMelayu', 'kurung'], ['deepavali', { eth: 'indian' }, 'kurta', 'saree'], ['cny', { eth: 'chinese' }, 'cny', 'cny'],
    ['gawai', { eth: 'bumi' }, 'gawai', 'gawai'], ['christmas', { rel: 'christianity' }, 'office', 'office']];
  // Sunrise and sunset (hours): Malaysia near the equator barely changes; packs with a latitude get
  // the real day length, and summer time (an hour later) between the given days of the year.
  A.sun = function (day) {
    const a = ART();
    if (!a.latitude) return { rise: 6.5, set: 19.75 };
    const doy = ((day % 365) + 365) % 365, rad = Math.PI / 180;
    const decl = 23.44 * Math.sin(2 * Math.PI * (doy - 80) / 365) * rad, cosH = U.clamp(-Math.tan(a.latitude * rad) * Math.tan(decl), -1, 1);
    const half = Math.acos(cosH) / rad / 15, noon = 12 + (a.summerTime && doy >= a.summerTime[0] && doy < a.summerTime[1] ? 1 : 0);
    return { rise: noon - half, set: noon + half };
  };
  // The season trees show (null in the tropics).
  A.season = function (day) {
    if (!ART().seasons) return null;
    const m = U.dayToDate(day).month;
    return m <= 1 || m === 11 ? 'winter' : m <= 3 ? 'spring' : m <= 8 ? 'summer' : 'autumn';
  };
  // Festival clothes on the big days (only for the communities that celebrate them).
  A.festivalOutfit = function (p, day) {
    if (!p.adult) return null;
    if (fcache.day !== day) { fcache.day = day; fcache.f = A.festival(day); } // once per day, not per person
    const f = fcache.f;
    if (!f) return null;
    for (const o of ART().outfits || OUTFITS) { // [festival, { eth | rel }, outfit for men, for women]
      if (o[0] !== f.id || (o[1].eth && p.eth !== o[1].eth) || (o[1].rel && p.rel !== o[1].rel)) continue;
      return p.sex === 'M' ? o[2] : o[3];
    }
    return null;
  };

  // ---- Calendar: festivals (lunar ones drift ~11 days earlier each year) ----
  A.festival = day => LES.Calendar.festival(day); // shared calendar (core/util.js)
  // ---- Weather: north-east monsoon (Nov-Feb) is rainy; mid-year can bring haze ----
  A.weather = function (day) { // the simulation's weather (js/sim/seasons.js), with the town's haze, smog or heatwave
    const gw = globalThis.LES_APP && LES_APP.world;
    const wx = LES.Seasons.weather(gw, day);
    return wx.id === 'rain' && rnd(day * 53 + 19) < (wx.heavy ? 0.55 : 0.25) * (LES.Countries.active === 'uk' ? 0.35 : 1) ? Object.assign({}, wx, { name: 'Thunderstorm', heavy: true, storm: true }) : wx; // (a look and a name only: the town's rules see the same rain as before)
  };
  // ---- Lightning in a thunderstorm: at most one soft flash every 3 seconds, then a drawn bolt that fades. Nothing flashes with reduced motion. ----
  // aim(k) gives the screen point strike k hits (canvas pixels), or null for a random one.
  A.lightning = function (g, cw, ch, d, sec, aim) {
    if (LES.U.reducedMotion()) return;
    const k = Math.floor(sec / 3.4), t = sec - k * 3.4 - 0.4 - rnd(k * 7 + 2) * 1.6; if (t < 0 || t > 1.1 || rnd(k * 11 + 3) < 0.22) return;
    const glow = t < 0.09 ? t / 0.09 : Math.max(0, 1 - (t - 0.09) / 0.9), sheet = rnd(k * 5 + 1) < 0.3; // (sheet: far away, only a glow in the clouds)
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(226,232,255,${(sheet ? 0.13 : 0.18) * glow})`; g.fillRect(0, 0, cw, ch);
    if (!sheet && t < 0.7) {
      const p = (aim && aim(k)) || { x: cw * (0.15 + rnd(k * 3) * 0.7), y: ch * (0.35 + rnd(k * 13) * 0.4) }, x0 = p.x + (rnd(k * 17) - 0.5) * ch * 0.35, n = 9, pts = [], a = Math.min(1, (0.7 - t) / 0.4);
      for (let i = 0; i <= n; i++) { const f = i / n, w = i && i < n ? (rnd(k * 101 + i) - 0.5) * 2 * (26 * d + p.y * 0.05) : 0; pts.push([x0 + (p.x - x0) * f + w, -12 * d + (p.y + 12 * d) * f]); }
      const q = pts[5], s = rnd(k * 29) < 0.5 ? -1 : 1, twig = [q, [q[0] + s * 22 * d, q[1] + p.y * 0.07], [q[0] + s * 16 * d, q[1] + p.y * 0.13], [q[0] + s * 44 * d, q[1] + p.y * 0.21]];
      g.globalAlpha = a; g.lineJoin = 'miter'; g.lineCap = 'round'; const R = 60 * d, h = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, R); h.addColorStop(0, 'rgba(255,246,190,.75)'); h.addColorStop(1, 'rgba(255,246,190,0)'); g.fillStyle = h; g.fillRect(p.x - R, p.y - R, 2 * R, 2 * R);
      for (const [c, w] of [['rgba(190,200,255,.4)', 17], ['#4A3B6B', 8], ['#FFF3A8', 4.6], ['#FFFFFF', 1.8]]) for (const [l, m] of [[twig, 0.6], [pts, 1]]) { g.strokeStyle = c; g.lineWidth = w * m * d; g.beginPath(); l.forEach(v => g.lineTo(v[0], v[1])); g.stroke(); }
    }
    g.restore();
  };
  // ---- Snow spells (review task 5): worked out in js/sim/seasons.js (rules revision 16 closes schools on them) ----
  A.snowSpells = winter => LES.Seasons.snowSpells(winter);
  A.snowAt = day => LES.Seasons.snowAt(day);
  A.snowCover = day => A.snowAt(day).lying;

  // Activity bubble above a person (only when zoomed in).
  A.bubble = function (g, x, y, icon) {
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.fillRect(x - 5, y - 9, 10, 8);
    g.fillRect(x - 1, y - 1, 2, 2);
    g.font = '7px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(icon, x, y - 5);
    g.textAlign = 'left';
  };
})(globalThis.LES = globalThis.LES || {});
