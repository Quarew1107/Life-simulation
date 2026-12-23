// Storybook Ink, batch B: the residents in the 2.5D view (docs/ART_ASSET_LIST.md). Drawing only: it reads a person's own
// look, age, job and what they are doing, and turns it into a figure of js/render/iso-kit.js.
//   LES.IsoPeople.figure(w, p, age, outfit, pose, today) -> the kit's options, with a key for the picture cache
(function (LES) {
  'use strict';
  const K = globalThis.IsoKit; if (!K) return;
  const { C, INK, mix, line, cyl, frame } = K;
  const hash = n => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
  const DARK = '#3E3648', KHAKI = '#E8B04A';

  // ---------------- Things in a hand (side -1 = the hand on the viewer's left) ----------------
  const F4 = (k, p, c, w = 1.6) => k.F(p.map(q => [q[0], q[1], 1]), c, { w });
  const HOLD = {
    bag: { side: -1, draw(k, h) { k.Ln([[h[0], h[1]], [h[0] - 1, h[1] - 6]], 1.4); F4(k, [[h[0] - 6, h[1] - 5], [h[0] + 4, h[1] - 5], [h[0] + 5, h[1] - 17], [h[0] - 7, h[1] - 17]], C.mango); } },
    basket: { side: 1, draw(k, h) { const x = h[0], y = h[1]; k.dot(x - 4, y - 7, 4, 4, C.leaf); k.dot(x + 3, y - 6, 4, 4, C.tomato); F4(k, [[x - 9, y - 8], [x + 9, y - 8], [x + 7, y - 18], [x - 7, y - 18]], C.timber); k.Ln([[x - 8, y - 8], [x - 4, y + 1], [x + 4, y + 1], [x + 8, y - 8]], 1.7); } },
    stick: { side: -1, draw(k, h) { k.Li([[h[0] + 3, h[1] + 3], [h[0] - 1, h[1] + 4], [h[0] - 2, h[1]], [h[0] - 3, 1]], 2.6, C.timber); } },
    suitcase: { side: 1, draw(k, h) { const x = h[0] + 2, y = h[1]; k.Ln([[x - 3, y - 4], [x - 3, y], [x + 3, y], [x + 3, y - 4]], 2); F4(k, [[x - 9, y - 4], [x + 9, y - 4], [x + 9, y - 20], [x - 9, y - 20]], C.terra); for (const q of [-5, 5]) k.Ln([[x + q, y - 4], [x + q, y - 20]], 1.3); } },
    box: { side: 1, draw(k, h) { F4(k, [[h[0] - 21, h[1] + 13], [h[0] + 1, h[1] + 12], [h[0] + 1, h[1] - 5], [h[0] - 21, h[1] - 4]], C.timber, 1.8); k.Ln([[h[0] - 10, h[1] + 12], [h[0] - 10, h[1] - 4]], 2.6, C.ivory); } },
    broom: { side: 1, draw(k, h) { k.Li([[h[0] + 5, h[1] + 16], [h[0] - 9, h[1] - 24]], 2.4, C.timber); F4(k, [[h[0] - 7, h[1] - 22], [h[0] - 12, h[1] - 21], [h[0] - 19, h[1] - 31], [h[0] - 8, h[1] - 33]], C.yellow); } },
    cup: { side: -1, draw(k, h) { F4(k, [[h[0] - 4, h[1] + 8], [h[0] + 4, h[1] + 8], [h[0] + 3, h[1] - 3], [h[0] - 3, h[1] - 3]], C.mango); } },
    case: { side: -1, draw(k, h) { k.Ln([[h[0] - 3, h[1] - 3], [h[0], h[1]], [h[0] + 3, h[1] - 3]], 1.8); F4(k, [[h[0] - 9, h[1] - 3], [h[0] + 8, h[1] - 3], [h[0] + 8, h[1] - 14], [h[0] - 9, h[1] - 14]], '#8A4B2E'); } },
  };
  // ---------------- Poses: arms (elbow and hand from the shoulder, for an adult), and what is held ----------------
  const POSE = {
    stand: {}, walk: {},
    run: { arms: [[-7, -8, -13, -2], [6, -9, -1, -13]], lean: -3, armSwing: true },
    sit: { sit: true, arms: [[-4, -10, -9, -15], [3, -11, -5, -17]] },
    eat: { sit: true, arms: [[-6, -9, -13, -5], [2, -11, -6, -16]], hold: 'cup' },
    talk1: { arms: [[-7, -8, -15, -3], [3, -11, 2, -20]], mouth: 'open', tilt: -0.05 },
    talk2: { arms: [[-3, -11, -2, -20], [8, -7, 13, 0]], tilt: 0.06 },
    wave: { arms: [[-4, -10, -4, -20], [9, 3, 14, 17]], mouth: 'open' },
    cheer: { arms: [[-7, 6, -11, 20], [7, 6, 11, 20]], mouth: 'open', eyes: 'happy' },
    shop: { arms: [[-6, -10, -10, -13], [3, -11, 3, -19]], hold: 'bag' },
    basket: { arms: [[-3, -11, -4, -19], [4, -11, 4, -15]], hold: 'basket' },
    leave: { arms: [[-3, -11, -3, -20], [4, -11, 5, -18]], hold: 'suitcase' },
    carry: { arms: [[-4, -9, -6, -15], [4, -9, -4, -15]], hold: 'box' },
    sweep: { arms: [[-3, -9, 2, -12], [4, -10, -4, -17]], hold: 'broom', lean: -2 },
    office: { arms: [[-4, -11, -6, -19], [3, -11, 2, -20]], hold: 'case' },
    stick: { arms: [[-6, -8, -12, -14], [5, -9, 5, -20]], hold: 'stick', lean: -2 },
    ride: { sit: true, arms: [[-7, -9, -15, -8], [2, -10, -9, -12]] },
    bump: { arms: [[-6, -8, 0, -18], [6, -9, -5, -13]] },
  };

  // ---------------- Clothes for the 24 outfits: (their look, man?) -> what changes ----------------
  const scarf = L => L.scarf || C.teal, tud = L => (L.style === 3 ? { head: scarf(L) } : {}); // a headscarf stays, whatever the outfit
  const DRESS = {
    chef: () => ({ top: C.ivory, wear: 'apron', hat: 'chef' }),
    medic: () => ({ top: C.ivory, bottom: C.sky, wear: 'coat' }),
    hardhat: () => ({ top: C.mango, wear: 'vest', hat: 'hardhat', head: C.yellow }),
    hivis: () => ({ top: '#CFE04A', wear: 'vest', hat: 'hardhat', head: C.mango }),
    rider: () => ({ top: C.teal, wear: 'number', hat: 'helmet', head: C.tomato, sleeve: 1 }),
    office: (L, m) => (m ? { top: L.shirt, bottom: DARK, wear: 'tie', sleeve: 1 } : { top: L.shirt, bottom: DARK, wear: 'collar', sleeve: 1 }),
    school: (L, m) => ({ top: C.ivory, bottom: C.navy, wear: 'pack', bottomKind: m ? 'shorts' : 'skirt', shoes: '#4A4048' }),
    sport: () => ({ top: C.tomato, bottom: '#4A4048', bottomKind: 'shorts', wear: 'number', shoes: C.ivory, sleeve: 0.35 }),
    police: () => ({ top: C.navy, bottom: C.navy, wear: 'belt', hat: 'peaked', head: C.navy, sleeve: 1 }),
    prisoner: () => ({ top: C.mango, bottom: C.mango, wear: 'number', sleeve: 1, plain: true }),
    bajuMelayu: L => ({ top: scarf(L), bottom: scarf(L), topKind: 'melayu', bottomKind: 'samping', hat: 'songkok', head: '#3A3350', sleeve: 1 }),
    kurung: L => ({ top: scarf(L), bottom: mix(scarf(L), C.ivory, 0.18), topKind: 'kurung', bottomKind: 'skirt', sleeve: 1 }),
    saree: L => ({ top: scarf(L), bottom: scarf(L), topKind: 'kurung', bottomKind: 'skirt', wear: 'sash' }),
    kurta: () => ({ top: '#F3E3BE', bottom: C.ivory, topKind: 'kurta', wear: 'placket', sleeve: 1 }),
    cny: (L, m) => (m ? { top: C.tomato, bottom: DARK, wear: 'knots', sleeve: 1 } : { top: C.tomato, bottom: C.tomato, topKind: 'kurung', bottomKind: 'skirt', wear: 'knots' }),
    gawai: (L, m) => ({ top: DARK, bottom: C.tomato, bottomKind: m ? undefined : 'skirt', wear: 'beads', head: C.tomato }),
    overalls: () => ({ top: C.sky, bottom: '#4C6E9E', wear: 'bib' }),
    security: () => ({ top: '#5A7390', bottom: C.navy, wear: 'belt', hat: 'cap', head: C.navy }),
    firefighter: () => ({ top: KHAKI, bottom: DARK, wear: 'stripe', hat: 'hardhat', head: C.tomato, sleeve: 1 }),
    labcoat: () => ({ top: '#F4F6F2', bottom: C.teal, wear: 'coat', sleeve: 1, glasses: true }),
    apron: () => ({ top: '#FAE5CC', bottom: DARK, wear: 'apron' }),
    business: () => ({ top: C.navy, bottom: C.navy, wear: 'tie', sleeve: 1 }),
    gown: () => ({ top: DARK, bottom: DARK, topKind: 'kurung', wear: 'hood', hat: 'mortar', head: DARK, sleeve: 1 }),
    wedding: (L, m) => (m ? { top: C.ivory, bottom: '#766478', wear: 'tie', sleeve: 1 } : { top: C.ivory, bottom: C.ivory, topKind: 'kurung', bottomKind: 'skirt', wear: 'posy' }),
  };
  const HAIR = { 0: 'short', 1: 'long', 2: 'bun', 4: 'curly', 5: 'buzz', 6: 'ponytail', 7: 'braids', 8: 'wavy', 9: 'side' }, FACES = ['oval', 'round', 'square', 'heart', 'long'];
  const TEEN = { hip: 22, sh: 43, hy: 61, r: 19, bw: 11, hw: 9.5, leg: 9, arm: 6.8 };
  const BUILD = [{ bw: 10.8, hw: 9.8, leg: 8.8, arm: 6.7 }, {}, { bw: 15, hw: 12.8, leg: 11.3, arm: 8.7 }, { bw: 14, hw: 13.6, belly: 4, leg: 11.3, arm: 8.5 }];
  const soft = c => (/^#[0-9a-f]{6}$/i.test(c || '') ? mix(c, '#5A3D33', 0.3) : '#5A3D33'); // (very black hair would swallow the ink)

  // Everything about a person that does not change from step to step.
  function base(w, p, age, outfit) {
    const L = LES.Sprites.lookOf(p, age), h = hash(p.id * 97 + 5), h2 = hash(p.id * 53 + 17), man = p.sex === 'M', kid = !p.adult && age < 13, teen = !p.adult && !kid, old = age >= 65;
    const o = { skin: L.skin || C.skin, hair: old ? '#E6DFD3' : soft(L.hair), top: L.shirt || C.teal, bottom: L.pants || C.navy, shoes: ['#B9764A', '#4A4048', C.ivory][h2 % 3], sleeve: h2 % 4 === 1 ? 1 : 0.5 };
    if (age < 3) return Object.assign(o, { age: 'baby', bottom: o.top });
    o.age = kid ? 'child' : old ? 'elder' : 'adult';
    o.face = FACES[(h2 >>> 3) % 5]; o.nose = ['small', 'round', 'long'][(h2 >>> 6) % 3]; o.eyeSize = [1, 1.12, 0.95][(h2 >>> 9) % 3]; o.eyeGap = [0, 0.03, -0.02][(h2 >>> 12) % 3];
    if (man && (h2 >>> 15) % 4 === 0) o.browBold = true; if (!man) o.lashes = true; if ((kid || teen) && (h2 >>> 18) % 5 === 0) o.freckles = true;
    if (teen) o.body = TEEN; else if (!kid) { const b = h % 3; o.body = Object.assign({}, BUILD[b === 2 && (h2 >>> 20) % 3 === 0 ? 3 : b], old ? { belly: 1.5 } : null); }
    if (age < 7) o.body = { hip: 13, sh: 28, hy: 44, r: 17.5, bw: 9, hw: 8.5, leg: 7.5, arm: 5.8 };
    // Hair, headwear, glasses, beard: the ones the game already gave this person.
    const st = L.style || 0;
    if (kid) o.hairKind = man || st === 0 ? ['messy', 'short', 'buzz', 'curly'][h2 % 4] : ['bunches', 'ponytail', 'bob', 'braids'][h2 % 4];
    else if (old && man) o.hairKind = h2 % 3 ? 'elder' : 'short'; else o.hairKind = old && st === 1 ? 'bob' : HAIR[st] || 'short';
    if (!man && st === 1 && !kid && h2 % 4 === 2) o.hairKind = 'bob';
    if (man && st === 8) o.hairKind = 'messy'; if (man && (st === 1 || st === 2)) o.hairKind = 'side';
    if (st === 3) Object.assign(o, { hairKind: 'short', hat: 'tudung', head: scarf(L), topKind: 'kurung', bottomKind: 'skirt', bottom: o.top, sleeve: 1 });
    else if (L.hat) Object.assign(o, { hat: { 1: 'songkok', 2: 'kopiah', 3: 'cap', 4: 'turban', 5: 'beanie' }[L.hat], head: L.hat === 1 ? '#3A3350' : L.hat === 2 ? C.ivory : L.hatColour || C.tomato });
    if (kid && st !== 3 && h2 % 2) o.bottomKind = 'shorts';
    if (p.custom && st !== 3) o.hairKind = HAIR[st] || 'short'; // your own person wears exactly what you chose
    else if (!kid && !old && !L.hat && h2 % 8 === 5) { if (man && st === 0) o.hairKind = (h2 >>> 4) % 2 ? 'quiff' : 'undercut'; else if (!man && st === 1) o.hairKind = 'halfup'; else if (!man && st === 0) o.hairKind = 'pixie'; } // (a little variety in town)
    if (LES.IsoLooks) LES.IsoLooks.apply(o, L, kid);
    if (L.glasses) o.glasses = L.glasses;
    if (L.beard && !kid && man) { if (L.beard === 2) o.moustache = true; else if (L.beard === 3) o.beard = 'full'; else if (L.beard === 4) o.beard = 'goatee'; }
    if (old) { o.wrinkles = age >= 72; o.brow = '#E6DFD3'; }
    // A pattern on some plain shirts, so a crowd is not all flat colours.
    const D = DRESS[outfit];
    if (D) {
      const x = D(L, man); if (st === 3 && x.hat && x.hat !== 'helmet' && x.hat !== 'mortar') { delete x.hat; delete x.head; } if (st === 3 && x.head && !x.hat) delete x.head;
      if (st === 3 && x.bottomKind === 'shorts') delete x.bottomKind; Object.assign(o, { topKind: undefined, bottomKind: undefined }, x);
      if (x.bottomKind === 'samping') { o.bottomKind = undefined; o.samping = true; }
      if (st === 3 && !x.hat) o.hat = 'tudung', o.head = tud(L).head; if (x.topKind === 'kurta') o.topKind = 'melayu';
    } else if (st !== 3) o.print = h2 % 7;
    if (man && old && !D && p.eth === 'malay' && h2 % 2) o.bottomKind = 'sarong';
    if (p.pregnancy && w.day > p.pregnancy.due - 150) { o.bump = true; if (!D) { o.topKind = 'kurung'; o.bottomKind = 'skirt'; o.bottom = o.top; } }
    return o;
  }
  const PRINT = {
    1: k => { const y = (k.B.sh + k.B.hip) / 2, x = k.B.bw - 1.6; k.g.lineCap = 'butt'; k.Ln([[-x, y + 1.4], [0, y], [x, y + 1.4]], 3.2, C.ivory); },
    2: k => { for (const [x, y] of [[-0.6, 0.8], [-0.45, 0.35], [0.35, 0.65], [0.55, 0.2], [0.1, 0.35]]) k.dot(x * k.B.bw, k.B.hip + (k.B.sh - k.B.hip) * y, 1.7, 1.7, C.ivory); },
    3: k => { if (!k.back) { k.Ln([[-1.5, k.B.sh - 4], [-1.5, k.B.hip + 1]], 1.2); for (const f of [0.7, 0.45, 0.2]) k.dot(0.2, k.B.hip + (k.B.sh - k.B.hip) * f, 0.9, 0.9, C.ivory); } },
    4: k => { if (!k.back) k.dot(-1.5, (k.B.sh * 1.1 + k.B.hip * 0.9) / 2, 3.2, 3.2, C.yellow); },
  };
  const samping = k => { const h = k.B.hw, y = k.B.hip; k.F([[-h - 0.8, y + 5], [h + 0.8, y + 5], [h + 1.6, y - 8, 1], [0, y - 9.5], [-h - 1.6, y - 8, 1]], C.yellow, { w: 1.5 }); for (const x of [-0.5, 0.1, 0.6]) k.Ln([[x * h, y + 3], [x * h * 1.05, y - 8]], 1.1, C.terra); };

  // The mood shows on the face: sad below 30, calm to 50, a smile above, a wide one from 80.
  const mood = p => (p.happy === undefined ? 1 : p.happy < 30 ? 0 : p.happy < 50 ? 1 : p.happy < 80 ? 2 : 3);
  const cache = new Map(); let cw = null, serial = 0;
  function figure(w, p, age, outfit, pose, view, flip, step) {
    if (cw !== w) { cache.clear(); cw = w; serial++; } // another town
    const m = mood(p), band = age < 3 ? 0 : age < 7 ? 1 : age < 13 ? 2 : !p.adult ? 3 : age < 65 ? 4 + Math.floor(age / 5) : 20 + Math.floor(age / 8), who = `${p.id}|${band}|${outfit || ''}|${m}|${p.pregnancy ? 1 : 0}`;
    let b = cache.get(p.id); if (!b || b.who !== who || b.look !== p.look) { b = { who, look: p.look, o: base(w, p, age, outfit) }; cache.set(p.id, b); }
    const key = `man|${serial}|${who}|${pose}|${view}${flip ? 1 : 0}${step === null ? '' : step}`;
    return { key, o: () => pose_(b.o, m, pose, view, flip, step) };
  }
  function pose_(b, m, pose, view, flip, step) {
    const o = Object.assign({}, b, { view: view === 'back' ? 'back' : undefined, flip: !!flip }), P0 = POSE[b.bump && (pose === 'stand' || pose === 'shop') ? 'bump' : pose] || {};
    if (m === 0) o.mood = 'sad'; else if (m === 1) o.mood = 'calm'; else if (m === 3) o.mouth = 'open';
    if (o.age === 'baby') return o;
    const s = o.age === 'child' ? (o.body ? 0.6 : 0.7) : o.age === 'elder' ? 0.95 : 1, sc = a => a.map(q => q.map(v => v * s));
    if (P0.arms) o.arms = sc(P0.arms); if (P0.hold) o.hold = HOLD[P0.hold]; for (const k of ['lean', 'tilt', 'eyes', 'mouth', 'sit']) if (P0[k] !== undefined) o[k] = P0[k];
    if (P0.mouth) delete o.mood;
    if (step !== null && !P0.sit) { o.walk = step / 4 + 0.001; if (P0.armSwing && step % 4 > 1) o.arms = sc([[-2, -10, 3, -13], [8, -8, 13, -2]]); }
    const tr = [o.samping && samping, PRINT[o.print] && !o.bump && PRINT[o.print]].filter(Boolean); if (tr.length) o.trim = k => tr.forEach(f => f(k));
    return o;
  }
  // The stool, chair or bench under someone who sits (before the person).
  const SEAT = {
    stool: g => cyl(g, 0.12, -0.08, 0, 0.36, 0.17, C.tomato, { taper: 1.15 }),
    bench: g => { const G = frame(g, null, 'L'), wood = mix(C.timber, INK, 0.08); for (const x of [-0.5, 0.4]) G.box(x, -0.2, 0, x + 0.1, 0.12, 0.3, C.steel, K.FINE); G.box(-0.65, -0.28, 0.3, 0.65, 0.14, 0.38, wood); G.box(-0.65, -0.34, 0.5, 0.65, -0.27, 0.78, wood); },
  };
  // What someone in the street is doing: [pose, seat, walking step or null]. talk = which of two friends speaks now.
  function doing(it, act, outfit, age, now, slow) {
    const id = it.p.id, h = hash(id * 31 + 11), t = (now || 0) / 1000;
    if (it.sit) return it.bench ? ['sit', 'bench', null] : ['eat', 'stool', null];
    if (it.moving) {
      const step = Math.floor(t * 5.5 + id) % 4, st = slow ? step & 2 : step;
      if (outfit === 'sport') return ['run', null, st]; if (it.leaving) return ['leave', null, st]; if (age >= 75) return ['stick', null, st];
      if (age < 13 || outfit === 'prisoner') return ['walk', null, st]; if (outfit === 'office' || outfit === 'business') return ['office', null, st];
      return [['walk', 'walk', 'shop', 'walk', 'basket', 'walk', 'walk'][h % 7], null, st];
    }
    if (it.leaving) return ['leave', null, null]; if (age >= 75) return ['stick', null, null];
    if (outfit === 'hardhat') return [h % 3 ? 'carry' : 'stand', null, null]; if (outfit === 'hivis' || outfit === 'overalls') return [['sweep', 'carry', 'stand'][h % 3], null, null];
    if (outfit === 'gown' || outfit === 'wedding' || outfit === 'cny' || outfit === 'gawai') return ['cheer', null, null];
    if (act && act.act === 'SOCIAL') return [Math.floor(t / 1.6 + id) % 2 ? 'talk1' : 'talk2', null, null];
    if (it.waiting && h % 3 === 0) return ['shop', null, null]; if (it.queue) return ['stand', null, null];
    if (act && age >= 3 && h % 6 === 0) return ['wave', null, null];
    return ['stand', null, null];
  }
  const shadow = (g, r) => { g.beginPath(); g.ellipse(0.12, 0.01, 0.34 * r, 0.14 * r, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(74,47,107,.26)'; g.fill(); };
  LES.IsoPeople = {
    DRESS, POSE, HOLD, base, figure, doing, SEAT, pose: pose_, box: [-1.1, -2.35, 1.1, 0.45],
    draw(g, o, seat) { if (seat) SEAT[seat](g); K.person(g, o); }, shadow,
  };
})(globalThis.LES = globalThis.LES || {});
