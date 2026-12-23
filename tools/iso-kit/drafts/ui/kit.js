// Shared pieces for the three interface ideas (Dec 2026 demo pages; the game does not load anything from this folder).
// A page asks for: D.start(draw). It gets a real town (the game's own code), a real resident to play, real texts in five
// languages, the colour themes, and hand-inked frames for any element with data-ink="shape".
// Address: ?s=1..4 (screen) &lang=en|es|ja|ko|zh-Hans &theme=storybook|dusk|... &country=my|uk|us|cn &still=1 (no animation)
const D = globalThis.D = { q: new URLSearchParams(location.search) };
D.s = +(D.q.get('s') || 2); D.country = D.q.get('country') || 'my'; D.still = D.q.get('still') === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;
{ const t = D.q.get('theme') || 'storybook'; if (t !== 'dusk') document.documentElement.dataset.theme = t; }
D.FILES = `core/rng core/util core/i18n i18n/en i18n/en-moments i18n/place-names data/countries/countries data/countries/my data/countries/uk data/countries/us data/countries/cn data/content data/params data/town data/town-real data/town-maps data/maps/mixed-kampung data/maps/mixed-pekan data/maps/mixed-bandar data/region-map sim/ledger sim/systems sim/person sim/market sim/actions sim/labour sim/finance sim/housing sim/bizstaff sim/sport sim/sport-career sim/sport-comp sim/seasons sim/festivals sim/floods sim/ties sim/talent sim/talent-scene sim/family sim/migration sim/goals sim/society sim/crime sim/government sim/china sim/news sim/god sim/records sim/yearbook sim/services sim/fiscal sim/council sim/scenarios sim/region sim/cast sim/player sim/player-child sim/player-teen sim/player-adult sim/player-family sim/player-society sim/player-wellbeing sim/player-senior sim/player-flow sim/player-catalog sim/player-moments-data sim/player-moments-more sim/player-moments sim/player-friends sim/player-couple sim/player-home sim/player-staff sim/player-sport sim/player-talent sim/player-festival sim/player-ties sim/player-politics sim/player-inside sim/player-move sim/player-talent-path sim/player-pressure sim/player-sport-city sim/player-sport-path sim/player-rival sim/world render/art render/sprites render/ambience render/tiles render/renderer render/iso-kit render/iso-looks render/iso-homes render/iso-ground render/iso-people render/iso-street render/iso-town render/iso-draw render/iso-sky render/iso-places render/iso-rooms-home render/iso-rooms-public render/iso-rooms-sport render/iso-acts render/iso-more render/iso-land render/iso-abroad render/iso-rooms-abroad render/iso-uk render/iso-us render/iso-cn render/iso-work render/iso-film render/iso-air render/iso-size render/iso-ends render/iso-signs render/iso-room render/iso-turn render/iso render/portrait render/ink-portrait ui/icons ui/storybook render/setup-art`.split(' ');
for (const f of D.FILES) document.write(`<script src="js/${f}.js"><\/script>`);

// ---- Words. Almost all texts are the game's own; these few are new and only for the demos ----
D.NEW = {
  en: { story: 'In {country}, {n} arrive at an empty plot of land and call it {town}. We will follow them for {years}.', next: 'Next', order: 'Your order', total: 'Total', one: '1 new town', slow: 'Over 1,500 people: the game will run slowly.', tomorrow: 'Tomorrow', pick: 'Point at a building to see its name', drawing: 'Drawing the town...' },
  es: { story: 'En {country}, {n} llegan a un terreno vacío y lo llaman {town}. Los seguiremos durante {years}.', next: 'Siguiente', order: 'Tu pedido', total: 'Total', one: '1 pueblo nuevo', slow: 'Más de 1.500 personas: el juego irá lento.', pick: 'Señala un edificio para ver su nombre', drawing: 'Dibujando el pueblo...' },
  ja: { story: '{country}の空き地に{n}がやって来て、{town}と名づけます。これから{years}、見守りましょう。', next: '次へ', order: 'ご注文', total: '合計', one: '新しい町 1つ', slow: '1,500人を超えると、ゲームが重くなります。', pick: '建物を指すと名前が出ます', drawing: '町を描いています…' },
  ko: { story: '{country}의 빈터에 {n}이 찾아와 {town}이라고 이름 짓습니다. {years} 동안 지켜봅시다.', next: '다음', order: '주문서', total: '합계', one: '새 마을 1곳', slow: '1,500명을 넘으면 게임이 느려집니다.', pick: '건물을 가리키면 이름이 보입니다', drawing: '마을을 그리는 중…' },
  'zh-Hans': { story: '在{country}，{n}来到一片空地，给它取名{town}。我们将陪伴他们{years}。', next: '下一步', order: '您的点单', total: '合计', one: '1座新城镇', slow: '超过1,500人，游戏会变慢。', pick: '指向建筑即可看到名称', drawing: '正在绘制城镇…' },
};
D.x = k => (D.NEW[LES.I18n.lang()] || D.NEW.en)[k] || D.NEW.en[k];
D.T = (k, p) => LES.I18n.t(k, p); D.G = s => LES.I18n.g(s); D.esc = s => LES.U.esc(String(s));
D.$ = (s, r) => (r || document).querySelector(s); D.$$ = (s, r) => [...(r || document).querySelectorAll(s)];

// ---- Icons: the Storybook ones, with their own ink line in every theme ----
const MORE = { // a few icons the game does not have yet, in the same style
  bag: '<path d="M8.5 7.500V5h7v2.500"/><rect x="3.500" y="7.500" width="17" height="12" rx="2" fill="#D9A462"/><path d="M3.500 12.500c5 2.500 12 2.500 17 0M12 12.800v2.600"/>', health: '<path d="M12 20.500C3 14.500 3.200 9 5 6.900c2-2.300 5.400-1.800 7 1 1.600-2.800 5-3.300 7-1 1.800 2.100 2 7.600-7 13.600Z" fill="#6CC24A"/><path d="M12 10v6M9 13h6" stroke="#FFFBF0" stroke-width="2.600"/>',
  ball: '<circle cx="12" cy="12" r="8.500" fill="#FFFBF0"/><path d="m12 8.300 3.600 2.600-1.400 4.200H9.800l-1.400-4.200Z" fill="#3B2A1D"/><path d="M12 8.300V3.800M15.600 10.900l4.400-1.300M14.200 15.100l2.600 3.800M9.800 15.100l-2.600 3.800M8.400 10.900 4 9.600"/>', friends: '<path d="M3 11.500 7 7l5 2 5-2 4 4.500-3.500 3.500-5.500 4.500-5.500-4.500Z" fill="#F0BE92"/><path d="m9 13 3-4 4.500 4.500M9.500 15.500l2 2M12 14l2.500 2.500"/>', hall: '<path d="M4 20V10.500h16V20Z" fill="#FFFBF0"/><path d="M2.800 10.500 12 4l9.200 6.500Z" fill="#E8503A"/><path d="M8 13v4.500M12 13v4.500M16 13v4.500M3 20h18"/>',
  book: '<path d="M12 6.500C9 4.300 6 4.200 3.500 5v13.500c2.500-.8 5.500-.7 8.500 1.500 3-2.200 6-2.300 8.500-1.500V5C18 4.200 15 4.300 12 6.500Z" fill="#FFFBF0"/><path d="M12 6.500V20M6 9c1.500-.3 2.600-.2 3.800.3M6 12.300c1.500-.3 2.600-.2 3.800.3M14.200 9.300c1.200-.5 2.300-.6 3.800-.3M14.200 12.600c1.200-.5 2.300-.6 3.800-.3"/>' };
D.icon = (n, z = 28) => `<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="#3B2A1D" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MORE[n] || LES.INK_ICONS[n] || LES.INK_ICONS.search}</svg>`;

// ---- Hand-inked frames ----
const rnd = s => { let x = s * 7919 + 13; return () => ((x = (x * 16807) % 2147483647) / 2147483647) - 0.5; };
const smooth = p => { let d = ''; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += i ? `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; } const a = p[0], b = p[1]; return `${d}Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}Z`; };
const sharp = p => `M${p.map(q => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z`;
function edge(a, b, R, wob, step = 34) { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)), out = []; for (let i = 0; i < n; i++) { const t = i / n; out.push([a[0] + (b[0] - a[0]) * t + (i ? R() * wob : 0), a[1] + (b[1] - a[1]) * t + (i ? R() * wob : 0)]); } return out; }
D.path = function (shape, w, h, seed, el) {
  const R = rnd(seed + 3), m = 2, W = w - m, H = h - m, wob = shape === 'ticket' || shape === 'receipt' ? 0.8 : 1.8, r = Math.min({ page: 10, board: 6, button: 12, round: 999, bubble: 18, tag: 9, sticker: 20, plate: 5 }[shape] ?? 12, (W - m) / 2, (H - m) / 2);
  if (shape === 'receipt') { const n = Math.max(6, Math.round(w / 14)), z = []; for (let i = n; i >= 0; i--) z.push([m + (W - m) * i / n, H - (i % 2 ? 7 : 0)]); return sharp([...edge([m, m], [W, m], R, wob), [W, m], ...z]); }
  if (shape === 'ribbon') return sharp([...edge([m, 0], [W, 0], R, 0), ...edge([W, 0], [W, H], R, 1), [W, H], [w / 2, H - 13], [m, H], ...edge([m, H], [m, 0], R, 1).slice(1)]);
  if (shape === 'ticket') { const k = 7, y = h / 2, arc = (x, s) => Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 6; return [x - s * Math.cos(a) * k, y + s * Math.sin(a) * k]; }); return sharp([[m, m], [W, m], ...arc(W, 1), [W, H], [m, H], ...arc(m, -1)]); }
  if (shape === 'flag') return sharp([[m, m], [W, m], [W - 12, h / 2], [W, H], [m, H]]);
  const c = (x, y, a0) => Array.from({ length: 4 }, (_, i) => { const a = a0 + i / 3 * Math.PI / 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });
  const bot = shape === 'bubble' ? (() => { const x = +(el && el.dataset.tail || w * 0.3), y = H; return [...edge([W - r, y], [x + 16, y], R, wob), [x + 14, y], [x + 4, y + 9], [x - 2, y + 20], [x - 5, y + 8], [x - 10, y], ...edge([x - 12, y], [m + r, y], R, wob)]; })() : edge([W - r, H], [m + r, H], R, wob);
  return smooth([...edge([m + r, m], [W - r, m], R, wob), ...c(W - r, m + r, -Math.PI / 2), ...edge([W, m + r], [W, H - r], R, wob), ...c(W - r, H - r, 0), ...bot, ...c(m + r, H - r, Math.PI / 2), ...edge([m, H - r], [m, m + r], R, wob), ...c(m + r, m + r, Math.PI)]);
};
let inkN = 0; const inkSeen = new WeakMap();
function inkOne(el) {
  const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return; const seed = inkSeen.get(el) || (inkSeen.set(el, ++inkN), inkN), d = D.path(el.dataset.ink, w, h, seed, el), lw = el.dataset.lw || 2.4, sh = el.dataset.shadow === undefined ? 0 : +el.dataset.shadow || 4;
  let s = el.querySelector(':scope > svg.ink-bg'); if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'ink-bg'); s.setAttribute('aria-hidden', 'true'); el.prepend(s); }
  s.setAttribute('width', w); s.setAttribute('height', h);
  s.innerHTML = `${sh ? `<path d="${d}" transform="translate(0 ${sh})" fill="#3B2A1D" opacity=".28"/>` : ''}${el.dataset.halo !== undefined ? `<path d="${d}" fill="none" stroke="#FFFBF0" stroke-width="9" stroke-linejoin="round"/>` : ''}<path class="f" d="${d}"/><path d="${d}" fill="none" stroke="var(--story,#0b0f16)" stroke-width="${lw}" stroke-linejoin="round"/>`;
}
const RO = new ResizeObserver(l => { for (const e of l) inkOne(e.target); });
D.ink = root => { for (const el of D.$$('[data-ink]', root || document)) { RO.observe(el); inkOne(el); } };

// ---- The town, live, on any canvas ----
D.town = function (cv, opt) {
  const r = new LES.Renderer(cv); r.richIds = []; LES_APP.renderer = r; r.setWorld(D.w); LES.Iso.turn(r, true); r.resize(); r.fit(); if (opt.z) r.z = opt.z;
  const p = D.w.people[opt.at === undefined ? D.p.id : opt.at], b = D.w.town.buildings.find(q => q.id === opt.b) || D.home(p); if (opt.xy) { r.centerOn(opt.xy[0] * 16, opt.xy[1] * 16, 1); r.cx += (opt.dx || 0) / r.z; r.cy += (opt.dy || 0) / r.z; r.clampCam(); } else if (b) { r.centerOn((b.x + b.w / 2) * 16, (b.y + b.h / 2) * 16, 1); if (opt.dx || opt.dy) { r.cx += (opt.dx || 0) / r.z; r.cy += (opt.dy || 0) / r.z; r.clampCam(); } }
  r.selectedId = opt.select ? p.id : -1; if (opt.hoverB !== undefined) r.hoverB = opt.hoverB; let t = opt.t || 0.4, n = 0, last = 0;
  const step = now => { if (now - last > 40 || D.still) { last = now; if (!D.still) t = (t + 0.00006) % 1; LES_APP.dayFrac = t; r.frame(t, false, now); if (opt.each) opt.each(r); n++; } if (!D.still || n < 40) requestAnimationFrame(step); else document.body.dataset.ready = '1'; };
  for (let i = 0; i < 30; i++) r.frame(t, false, 5000 + i * 16); requestAnimationFrame(step);
  addEventListener('resize', () => { r.resize(); r.frame(t, false, performance.now()); }); return r;
};
D.home = p => D.w.town.buildings.find(b => b.id === (p ? p.homeId : -1)) || D.w.town.buildings.find(b => b.kind === 'terrace') || D.w.town.buildings[0];

// ---- Faces, figures, small pictures ----
const sheet = (c, w, h) => { const d = Math.max(2, devicePixelRatio || 1); c.width = w * d; c.height = h * d; c.style.width = `${w}px`; c.style.height = `${h}px`; const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return g; };
D.portrait = (c, p, w, mood) => { const q = LES.InkPortrait.of(D.w, p), g = sheet(c, w, Math.round(w * 1.16)); LES.InkPortrait.draw(g, q.o, w, { mood: mood || q.mood }); };
D.look = { sex: 'F', age: 27, skin: '#D2955F', hair: '#4A3226', shirt: '#2EC4B6', pants: '#33466B', scarf: '#5B9BD5', hatColour: '#E8503A', style: 18, glasses: 0, beard: 0, hat: 0, face: 1, ear: 1, neck: 0, mark: 0 };
D.fig = x => { const L = Object.assign({}, D.look, x), man = L.sex === 'M', p = { id: 7, custom: true, sex: L.sex, adult: true, eth: 'malay', happy: 60, look: L }, o = LES.IsoPeople.base({ day: 0 }, p, L.age, undefined); return Object.assign({}, o, { man, teen: false, print: 0, custom: true }, L.glasses ? { glasses: L.glasses } : null, L.beard === 1 && man ? { beard: 'stubble' } : null); };
D.face = (c, w, x, mood) => { const g = sheet(c, w, Math.round(w * 1.16)); LES.InkPortrait.draw(g, D.fig(x), w, { mood: mood || 'neutral' }); };
D.body = (c, w, h, way) => { const g = sheet(c, w, h), d = Math.max(2, devicePixelRatio || 1), U = h / 2.35; g.setTransform(U * d, 0, 0, U * d, w / 2 * d, h * 0.9 * d); LES.IsoPeople.draw(g, LES.IsoPeople.pose(D.fig(), 2, 'stand', way || 'front', false, null)); };
D.LOOKS = {
  hair: [['row', 'ca.hair', 'hair', ['#2A2126', '#4A3226', '#6E4527', '#9A5F2E', '#C98B3C', '#E8C46A', '#A9A29A', '#F0E9DC']], ['pics', 'ca.style', 'style', [[0, 'Short hair'], [1, 'Long hair'], [2, 'Bun'], [3, 'Tudung (headscarf)'], [4, 'Curly hair'], [5, 'Buzz cut'], [6, 'Ponytail'], [7, 'Braids'], [8, 'Wavy hair'], [9, 'Side parting'], [10, 'Bob'], [11, 'Pixie cut'], [12, 'Undercut'], [17, 'Quiff'], [15, 'Messy hair'], [13, 'Afro'], [19, 'Locs'], [18, 'Half-up bun'], [14, 'Two bunches'], [20, 'Mohawk'], [16, 'Bald']]]],
  face: [['row', 'ca.skin', 'skin', ['#FBE0C8', '#F6CFA8', '#E8B282', '#D2955F', '#B07445', '#8D5630', '#6B3F24', '#4A2C1B']], ['pics', 'ca.face', 'face', [[1, 'Oval face'], [2, 'Round face'], [3, 'Square face'], [4, 'Heart-shaped face'], [5, 'Long face']]], ['pics', 'ca.mark', 'mark', [[0, 'None'], [1, 'Freckles'], [2, 'Beauty spot'], [3, 'Plaster'], [4, 'Rosy cheeks']]]],
  extras: [['pics', 'ca.hat', 'hat', [[0, 'None'], [1, 'Songkok'], [3, 'Cap'], [4, 'Turban'], [5, 'Beanie'], [6, 'Straw hat'], [10, 'Bucket hat'], [7, 'Beret'], [8, 'Headband'], [9, 'Flower in the hair']]], ['pics', 'ca.glasses', 'glasses', [[0, 'None'], [1, 'Dark frames'], [2, 'Gold frames'], [3, 'Round spectacles'], [6, 'Half frames'], [5, 'Cat-eye glasses'], [4, 'Sunglasses']]], ['pics', 'ca.neck', 'neck', [[0, 'None'], [1, 'Gold chain'], [2, 'Pearl necklace'], [3, 'Neck scarf'], [4, 'Bow tie'], [5, 'Headphones']]]],
  clothes: [['row', 'ca.shirt', 'shirt', ['#E8503A', '#FF9440', '#FFC94D', '#6CC24A', '#2EC4B6', '#5B9BD5', '#33466B', '#8E6BB8', '#F2868F', '#FFFBF0', '#8A8F99', '#3E3648']], ['row', 'ca.pants', 'pants', ['#E8503A', '#FF9440', '#FFC94D', '#6CC24A', '#2EC4B6', '#5B9BD5', '#33466B', '#8E6BB8', '#F2868F', '#FFFBF0', '#8A8F99', '#3E3648']]],
};
D.optHtml = ([kind, title, key, list]) => `<section class="opt opt-${kind}"><h4>${D.esc(D.T(title))}</h4><div class="opts" role="radiogroup" aria-label="${D.esc(D.T(title))}">${list.map(v => (kind === 'row' ? `<button type="button" role="radio" class="sw" aria-checked="${D.look[key] === v}" data-look="${key}" data-v="${v}" style="--c:${v}" aria-label="${D.esc(D.T(title))} ${v}"></button>` : `<button type="button" role="radio" class="lk" aria-checked="${D.look[key] === v[0]}" data-look="${key}" data-v="${v[0]}"><canvas></canvas><span>${D.esc(D.G(v[1]))}</span></button>`)).join('')}</div></section>`;
D.paintOpts = (root, w = 58) => { for (const b of D.$$('.lk', root)) { const k = b.dataset.look, x = { [k]: +b.dataset.v }; if (k === 'style' && b.dataset.v !== '3') x.hat = 0; if (k === 'face') x.hat = 0; D.face(b.firstChild, w, x); } };
D.onLook = redraw => document.addEventListener('click', e => { const b = e.target.closest('[data-look]'); if (!b) return; const k = b.dataset.look, v = b.dataset.v; D.look[k] = /^#/.test(v) ? v : +v; for (const q of D.$$(`[data-look="${k}"]`)) q.setAttribute('aria-checked', q.dataset.v === v); redraw(); D.paintOpts(document, D.optW || 58); });

// ---- What the screens show: the setup's choices, the town's numbers, your person ----
D.set = { size: 'bandar', founders: 500, years: 120, wealthDist: 'moderate', economy: 'normal', crime: 'lively' }; D.SIZES = { kampung: 40, pekan: 150, bandar: 500, bandaraya: 1200, metropolis: 3000 };
D.meta = k => LES.SETTINGS_META.find(m => m.key === k); D.label = k => D.G(D.meta(k).label); const two = t => { const c = /^(.*?)\s*[(（](.*)[)）]\s*$/.exec(t); return c ? [c[1], c[2]] : [t, '']; };
D.opts = k => D.meta(k).options.map(([v, l]) => [v, ...two(D.G(l))]).sort((a, b) => (k === 'crime' ? ['off', 'realistic', 'lively', 'lawless'].indexOf(a[0]) - ['off', 'realistic', 'lively', 'lawless'].indexOf(b[0]) : 0)); D.val = k => D.opts(k).find(o => o[0] === D.set[k])[1];
D.sizeName = k => D.G(LES.MAP_SIZES[k].name); D.num = n => Number(n).toLocaleString('en-US'); D.people = n => D.T('su.size.n', { n: D.num(n), count: n }); D.years = n => D.T('su.years', { n, count: n }); D.townName = () => D.G(LES.C.TOWN_NAME); D.countryName = () => D.G(LES.Countries.pack.name);
D.pic = (c, w, h, o) => LES.SetupArt.town(c, w, h, Object.assign({ country: D.country }, o)); D.sign = (k, v) => LES.SetupArt.sign(k, v);
D.kpis = () => { const w = D.w, U = LES.U, ad = w.living.filter(p => p.adult && p.alive), h = w.history[w.history.length - 1] || {}; return [['users', D.T('pn.kpi.people'), D.num(w.counts.living)], ['bag', D.T('pn.kpi.employed'), U.fmtPct(ad.filter(p => p.job || p.manages >= 0).length / ad.length)], ['building', D.T('pn.kpi.firms'), w.biz.filter(b => b.open).length], ['trophy', D.T('pn.kpi.millionaires'), h.millionaires || 0], ['chart', D.T('pn.kpi.gini'), h.gini ? h.gini.toFixed(2) : '–'], ['money', D.T('pn.kpi.inflation'), `${(w.infl * 100).toFixed(1)}%`]]; };
D.news = n => D.w.feed.slice().reverse().filter(e => e.imp >= 1).slice(0, n).map(e => ({ date: LES.U.fmtDate(e.day), text: `${e.pid >= 0 ? `${LES.P.name(D.w.people[e.pid])}: ` : ''}${LES.I18n.render(e.text)}` }));
D.rich = n => D.w.living.filter(p => p.alive && p.adult).sort((a, b) => b.nw - a.nw).slice(0, n);
D.date = () => LES.U.fmtDate(D.w.day); D.AREAS = [['work', 'bag'], ['learn', 'teach'], ['money', 'money'], ['love', 'heart'], ['health', 'health'], ['passion', 'ball'], ['community', 'hall'], ['friends', 'friends']];
D.job = p => (p.job ? D.T('life.status.job', { job: D.G(p.job.title), pay: LES.U.fmtMoney(p.job.salary) }) : D.T(p.retired ? 'life.status.retired' : 'life.status.seeking'));
D.decision = () => { const it = D.item, e = LES.Player.eventById(it.ev), ps = Object.assign({ name: LES.P.name(D.p) }, it.params || {}); return { title: D.T(`ev.${e.id}.title`, ps), body: D.T(`ev.${e.id}.body`, ps), choices: e.choices.slice(0, 4).map(c => D.T(`ev.${e.id}.${c.id}`, ps)), auto: D.T('life.letDecide', { name: D.p.first }) }; };
D.SECS = [['life', 'human', 'life.tab'], ['people', 'users', 'sec.people'], ['town', 'building', 'sec.town'], ['news', 'news', 'sec.news'], ['sel', 'search', 'sec.sel']]; D.SUBS = ['sub.stats', 'sub.society', 'sub.crime', 'sub.gov'];
D.go = s => { const q = new URLSearchParams(location.search); q.set('s', s); location.href = `${location.pathname}?${q}`; };

// ---- Start: the world first, then the page ----
D.start = draw => addEventListener('load', async () => {
  const note = document.createElement('div'); note.className = 'wait'; note.textContent = D.x('drawing'); document.body.append(note); await new Promise(r => setTimeout(r, 30));
  const had = (() => { try { return localStorage.getItem('les-lang'); } catch (e) { return null; } })(); await new Promise(r => LES.I18n.set(D.q.get('lang') || 'en', r));
  try { if (had === null) localStorage.removeItem('les-lang'); else localStorage.setItem('les-lang', had); } catch (e) { /* private window */ } // (the demo never changes the game's own language)
  const pk = LES.Countries.get(D.country), cfg = Object.assign({}, LES.DEFAULTS, pk.defaults || {}, { country: D.country, seed: 'ui-6', founders: 260, layout: 'designed', mapSize: 'bandar', play: 'random', playStage: 'adult' });
  if (D.s === 1 || D.s === 4) { LES.Countries.ensure({ country: D.country }); await draw(); D.ink(); note.remove(); document.body.dataset.ready = '1'; return; } // (these two need no running town)
  globalThis.LES_APP = { dayFrac: 0.4, paused: false, speedDps: () => 0 }; const w = D.w = LES_APP.world = new LES.World(cfg); LES.Player.begin(w);
  for (let i = 0; i < 400; i++) { w.step(); const it = ((w.player && w.player.inbox) || []).find(q => { const e = LES.Player.eventById(q.ev); return e && e.choices.length >= 2; }); if (i > 40 && it && !/rain|storm|haze|smog|snow/.test(LES.Ambience.weather(w.lastDay).id)) { D.item = it; break; } }
  D.p = LES.Player.person(w); await draw(); D.ink(); note.remove();
});
