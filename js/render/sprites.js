// How each resident looks: the glasses, beard, headwear and hairstyle of people who were not designed in My Cast (LES.Sprites.lookOf),
// and the colours of work uniforms and festival clothes (LES.OUTFITS). The people themselves are drawn by js/render/iso-people.js.
(function (LES) {
  'use strict';

  // Work uniforms and festival clothes: shirt/pants overrides and a hat over the top rows.
  // A function receives the person's look (so festival clothes can use their own colours).
  const OUTFITS = {
    chef: { shirt: '#f4f4f4', hat: '#ffffff' },
    medic: { shirt: '#f4f4f4', pants: '#7fb3cf' },
    hardhat: { shirt: '#ff8c42', hat: '#f4c430' },
    hivis: { shirt: '#c9e23b', hat: '#f4c430', band: '#eef3f3' }, // day labourers: hi-vis vest with a reflective stripe
    rider: { shirt: '#2a9d8f', hat: '#e63946' },
    office: { pants: '#22223b' },
    school: { shirt: '#f8f8f8', pants: '#1d3557' },
    sport: { shirt: '#e63946', pants: '#1b1b1b' },
    police: { shirt: '#1d3557', pants: '#1d3557', hat: '#14213d' },
    prisoner: { shirt: '#f77f00', pants: '#f77f00' },
    bajuMelayu: look => ({ shirt: look.scarf, pants: look.scarf, hat: '#151515' }), // with songkok
    kurung: look => ({ shirt: look.scarf, pants: look.scarf }),
    saree: look => ({ shirt: look.scarf, pants: look.scarf, sash: '#f2c14e' }),
    kurta: () => ({ shirt: '#f3ead7', pants: '#f3ead7' }),
    cny: () => ({ shirt: '#c1121f' }),
    gawai: () => ({ shirt: '#1b1b1b', pants: '#9b2226', sash: '#e9c46a' }), // Iban / Kadazan dress: black with red and gold
    // Expansion 1 (Idea/Expansion 1): tie = a centre stripe, badge = one chest pixel, band = a reflective stripe, apron = a front panel
    overalls: { shirt: '#294e70', pants: '#294e70', badge: '#f5c15e' },
    security: { shirt: '#233c56', pants: '#223447', hat: '#233c56', badge: '#d7b56d' },
    firefighter: { shirt: '#be7932', pants: '#322e31', hat: '#d5a037', band: '#f9d75e' },
    labcoat: { shirt: '#ebf1e9', pants: '#547a8c', badge: '#2bbda9' },
    apron: { shirt: '#fae5cc', pants: '#4a4555', apron: '#a35b47' },
    business: { shirt: '#37445e', pants: '#283243', tie: '#80b7c9' },
    gown: { shirt: '#262b40', pants: '#262b40', hat: '#262b40', tie: '#e4b85a' },
    wedding: { shirt: '#f4ebdb', pants: '#766478', tie: '#d2a8b0' },
  };
  LES.OUTFITS = OUTFITS;

  // Residents who were not designed in My Cast get glasses, beards and headwear by a fixed
  // rule from who they are (age, sex, community), never from the simulation's dice: it is
  // presentation only and changes no results. Glasses become likelier with age.
  const derived = new WeakMap(), CAP_COLOURS = ['#1d3557', '#e63946', '#2a9d8f', '#f4a261', '#264653'], TURBANS = ['#f2c14e', '#e76f51', '#1d3557', '#f4f1e8'];
  const h01 = (n, salt) => { let x = Math.imul((n + 1) ^ Math.imul(salt, 0x27d4eb2f), 0x9e3779b1); x ^= x >>> 15; x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  function lookOf(p, age) {
    const L = p.look;
    if (!L || L.glasses !== undefined || L.beard !== undefined || L.hat !== undefined) return L; // your cast: as designed
    const band = Math.floor(age / 5), hit = derived.get(p);
    if (hit && hit.band === band && hit.base === L) return hit.look;
    const id = p.id, man = p.sex === 'M', x = {};
    if (age >= 16 && h01(id, 1) < 0.06 + 0.008 * Math.max(0, age - 35)) x.glasses = h01(id, 2) < 0.25 ? 2 : 1;
    if (x.glasses && h01(id, 11) < 0.25) x.glasses = 3; // round spectacles
    if (man && age >= 20 && h01(id, 3) < ({ malay: 0.3, indian: 0.35, chinese: 0.12 }[p.eth] || 0.25)) { const r = h01(id, 4); x.beard = r < 0.4 ? 1 : r < 0.6 ? 2 : r < 0.85 ? 3 : 4; }
    if (man && age >= 18) {
      const r = h01(id, 5);
      if (p.eth === 'malay' && r < 0.1) x.hat = 1; // songkok
      else if (p.eth === 'malay' && r < 0.18) x.hat = 2; // kopiah
      else if (p.eth === 'indian' && r < 0.05) { x.hat = 4; x.hatColour = TURBANS[Math.floor(h01(id, 6) * TURBANS.length)]; } // turban
      else if (age < 50 && r > 0.92) { x.hat = 3; x.hatColour = CAP_COLOURS[Math.floor(h01(id, 7) * CAP_COLOURS.length)]; } // cap
    }
    if (!x.hat && age >= 14 && age < 40 && L.style !== 3 && h01(id, 12) < 0.04) { x.hat = 5; x.hatColour = CAP_COLOURS[Math.floor(h01(id, 13) * CAP_COLOURS.length)]; } // beanie
    // Expansion 1 hairstyles for residents, by the same fixed rule (short hair or long hair only).
    const hs = h01(id, 14);
    if (L.style === 0) { const st = hs < 0.15 ? 5 : hs < 0.27 ? 9 : hs < 0.37 ? 4 : hs < 0.45 ? 8 : 0; if (st) x.style = st; }
    else if (L.style === 1) { const st = hs < 0.2 ? 6 : hs < 0.32 ? 7 : hs < 0.45 ? 8 : hs < 0.52 ? 4 : 0; if (st) x.style = st; }
    const look = Object.keys(x).length ? Object.assign({}, L, x) : L;
    derived.set(p, { band, base: L, look });
    return look;
  }

  LES.Sprites = { lookOf };
})(globalThis.LES = globalThis.LES || {});
