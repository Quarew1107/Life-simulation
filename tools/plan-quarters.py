"""From an idea to rows of neighbourhoods: writes the plans of the five other town types (tools/map-plans-types.py), which
tools/draw-maps.py then measures and draws. The idea of a town is written below as quarters: which neighbourhoods belong
where, as (across, down) from 0 to 1, with how wide the quarter spreads. No dice: every neighbourhood gets a spot in its
quarter, takes the nearest free room in the rows on either bank, and trades places while that brings both nearer.
      python tools/plan-quarters.py [type or type-size]        then: python tools/draw-maps.py <type>
"""
import functools, importlib.util, math, sys
sp = importlib.util.spec_from_file_location('dm', 'tools/draw-maps.py'); D = importlib.util.module_from_spec(sp); sp.loader.exec_module(D)

ROWS = dict(kampung=5, pekan=7, bandar=9, bandaraya=13, metropolis=20)
TRUNK = dict(kampung=1, pekan=3, bandar=3, bandaraya=5, metropolis=9)
WHO = dict(kampung='up to 60 founders', pekan='60 to 250 founders', bandar='250 to 700 founders', bandaraya='700 to 2,000 founders', metropolis='more than 2,000 founders')
WIDE = dict(kampung=140, pekan=170, bandar=236, bandaraya=340, metropolis=440)
FLIP = {'bandar', 'metropolis'}  # these sizes lie the other way round (north and south changed), so a bigger town is not a smaller one enlarged

# quarters: letters | where: (across, down, spread across, spread down), several places = the kind is shared out between them
ALL = (.5, .5, .95, .95)
T = {
 'capital': dict(
    river=(.40, 1.0, [(0, .02), (.2, -.03), (.42, .02), (.62, .05), (.82, .0), (1, -.04)]),
    idea="""The idea: a seat of government laid out on the east bank. The station road crosses the river to the square with the town hall;
offices, banks and malls stand round it, and a chain of lakes and parks makes a green axis through the middle. Condos and the
bungalow hills lie behind the towers, the old shophouse town and the flats across the water in the west, and the few factories
stay in one corner.""",
    zones=[('g', [(.50, .50, .02, .02)]), ('G', [(.05, .52, .02, .02)]), ('OMH', [(.58, .50, .26, .30)]), ('Y', [(.70, .40, .2, .3)]), ('j', [(.52, .62, .08, .2)]),
           ('k', [(.56, .26, .16, .4), (.56, .80, .16, .3)]), ('P', [(.60, .25, .2, .4), (.62, .78, .2, .3), (.25, .5, .3, .9)]), ('B', [(.88, .18, .2, .35)]), ('Z', [(.92, .40, .1, .4)]), ('m', [(.95, .06, .1, .2), (.05, .05, .1, .15)]),
           ('C', [(.80, .52, .3, .8)]), ('U', [(.80, .80, .2, .15)]), ('E', [(.76, .70, .3, .4)]), ('S', [(.30, .50, .14, .5), (.68, .6, .3, .7)]), ('F', [(.20, .70, .34, .55), (.80, .86, .3, .25)]), ('T', [(.20, .34, .36, .6), (.80, .66, .36, .6)]),
           ('KA', [(.12, .10, .24, .22)]), ('f', [(.05, .12, .08, .3), (.95, .96, .1, .1)]), ('IW', [(.10, .95, .26, .14)]), ('V', [(.62, .60, .3, .5)]), ('R', [(.15, .8, .2, .2)])]),
 'industrial': dict(
    river=(.60, 1.0, [(0, -.05), (.25, .0), (.5, .04), (.75, .0), (1, .06)]),
    idea="""The idea: a town that works. The railway and the main road serve one long belt of factories and works in the south, on both
banks. A green belt of woods, lakes and playing fields keeps it away from the homes: rows of terraces and workers' flats in the
north-west, each with its food courts and shops, the old centre by the bridge, and a small hill of bungalows upwind in the
north-east.""",
    zones=[('IW', [(.30, .88, .60, .26), (.80, .86, .36, .30)]), ('f', [(.30, .67, .6, .06), (.8, .64, .3, .06)]), ('k', [(.25, .68, .5, .08), (.75, .66, .3, .08)]), ('P', [(.35, .64, .6, .08), (.40, .3, .7, .5)]),
           ('g', [(.42, .46, .02, .02)]), ('G', [(.05, .50, .02, .02)]), ('OMH', [(.52, .42, .24, .22)]), ('Y', [(.62, .30, .1, .2)]), ('S', [(.45, .46, .34, .3), (.18, .2, .3, .3)]), ('D', [(.30, .55, .6, .16), (.4, .25, .7, .4)]), ('V', [(.56, .52, .3, .2)]),
           ('F', [(.20, .48, .4, .3), (.80, .50, .3, .2)]), ('T', [(.24, .24, .46, .44), (.72, .36, .3, .4)]), ('C', [(.74, .28, .24, .4)]), ('B', [(.90, .10, .2, .2)]), ('Z', [(.93, .22, .1, .2)]), ('m', [(.96, .04, .1, .1), (.72, .03, .3, .04)]),
           ('KA', [(.10, .06, .3, .12)]), ('j', [(.92, .56, .1, .1)]), ('U', [(.84, .40, .1, .2)]), ('E', [(.70, .44, .3, .2)]), ('R', [(.12, .58, .1, .06)])]),
 'university': dict(
    river=(.34, 1.0, [(0, .06), (.22, .03), (.45, -.02), (.68, -.05), (.85, .0), (1, .05)]),
    idea="""The idea: a town round its campus. The lecture halls, colleges and libraries stand together on the east bank between lakes and
parks, with a road of tech offices leading away from them. Students' flats, food courts, cheap shops and night life make a ring
round the campus; the old town with the station keeps the west bank. Quiet terraces, condos and bungalows lie further out, farms
and the few works at the far edges.""",
    zones=[('U', [(.55, .42, .16, .22)]), ('E', [(.56, .46, .30, .40)]), ('k', [(.60, .34, .2, .16), (.52, .60, .2, .16)]), ('H', [(.74, .46, .30, .10)]), ('P', [(.56, .56, .34, .5), (.2, .5, .3, .9)]),
           ('g', [(.28, .50, .02, .02)]), ('G', [(.05, .54, .02, .02)]), ('O', [(.27, .44, .12, .26)]), ('M', [(.40, .56, .4, .4)]), ('S', [(.24, .54, .16, .3), (.60, .5, .5, .6)]), ('D', [(.55, .47, .56, .70)]), ('V', [(.46, .64, .4, .3)]), ('Y', [(.30, .34, .2, .2)]),
           ('F', [(.55, .28, .5, .3), (.58, .70, .5, .3)]), ('C', [(.86, .60, .24, .5)]), ('T', [(.14, .30, .24, .5), (.82, .26, .3, .5), (.2, .76, .3, .3)]), ('B', [(.90, .14, .2, .24)]), ('Z', [(.94, .34, .06, .2)]), ('m', [(.95, .05, .1, .1), (.6, .03, .3, .04)]),
           ('KA', [(.10, .08, .2, .2)]), ('f', [(.75, .96, .4, .06), (.05, .2, .06, .2)]), ('IW', [(.10, .94, .24, .12)]), ('j', [(.92, .86, .1, .1)]), ('R', [(.14, .7, .1, .1)])]),
 'resort': dict(
    river=(.60, 2.2, [(0, .10), (.2, .02), (.4, -.05), (.6, -.04), (.8, .04), (1, .10)]),
    idea="""The idea: a holiday town on a broad water. The promenade follows both banks: restaurants, lounges and spas, cinemas and bowling,
food courts and parks look onto the river from north to south, with the malls by the middle bridge. Behind them stand the condos
and the villas on the eastern hills with the golf club; the people who work here live in terraces, flats and kampungs in the west,
near the station.""",
    zones=[('YV', [(.52, .50, .10, .90), (.68, .48, .10, .80)]), ('P', [(.48, .5, .12, .96), (.72, .5, .12, .96)]), ('D', [(.46, .5, .16, .8), (.74, .5, .14, .7)]), ('M', [(.52, .46, .2, .3)]), ('S', [(.42, .48, .2, .7), (.76, .52, .1, .5)]),
           ('g', [(.38, .46, .02, .02)]), ('G', [(.05, .48, .02, .02)]), ('OH', [(.36, .42, .16, .26)]), ('C', [(.82, .54, .16, .7), (.44, .82, .1, .2)]), ('B', [(.90, .22, .16, .4)]), ('Z', [(.93, .42, .1, .5)]), ('m', [(.96, .10, .06, .2), (.90, .92, .16, .1), (.04, .05, .06, .1)]),
           ('k', [(.76, .1, .1, .1), (.5, .06, .16, .06), (.74, .92, .1, .1), (.46, .95, .1, .06)]), ('f', [(.85, .04, .16, .06), (.05, .9, .06, .2)]), ('T', [(.20, .36, .3, .6)]), ('F', [(.22, .66, .3, .4)]), ('KA', [(.10, .10, .2, .2)]),
           ('IW', [(.10, .95, .2, .08)]), ('U', [(.24, .84, .1, .2)]), ('E', [(.28, .74, .2, .2)]), ('j', [(.10, .78, .08, .1)]), ('R', [(.16, .6, .1, .1)])]),
 'farming': dict(
    river=(.50, .7, [(0, -.12), (.18, -.04), (.36, .03), (.55, -.01), (.75, -.07), (1, .06)]),
    idea="""The idea: a market town among its fields. Padi and kampung houses lie all around, up and down the small river, with woods
and hills at the edges and lakes for the water. The town itself is close together where the station road meets the bridge: the
padang, two or three streets of shophouses, the food courts and the school, with a few terraces and flats behind. The rice mills
and works stand beside the railway in the west.""",
    zones=[('A', [(.14, .14, .26, .26), (.86, .14, .26, .26), (.14, .88, .26, .22), (.86, .86, .26, .26), (.5, .04, .4, .06), (.5, .97, .4, .05)]), ('K', [(.20, .20, .3, .3), (.80, .20, .3, .3), (.20, .80, .3, .3), (.80, .80, .3, .3), (.95, .5, .08, .5)]),
           ('g', [(.45, .50, .02, .02)]), ('G', [(.05, .54, .02, .02)]), ('OMHY', [(.50, .46, .22, .2)]), ('S', [(.46, .52, .28, .3)]), ('D', [(.48, .54, .4, .4)]), ('V', [(.58, .56, .2, .3)]), ('T', [(.32, .48, .3, .4), (.70, .46, .3, .4)]), ('F', [(.36, .60, .3, .3), (.64, .60, .3, .3)]),
           ('C', [(.70, .56, .24, .24)]), ('B', [(.80, .36, .16, .2)]), ('Z', [(.92, .34, .08, .2)]), ('m', [(.97, .06, .05, .2), (.03, .05, .05, .1)]), ('f', [(.03, .3, .05, .5), (.97, .75, .05, .4)]), ('k', [(.36, .24, .2, .2), (.62, .78, .2, .2)]), ('IW', [(.12, .60, .16, .16)]),
           ('P', [(.45, .4, .5, .6)]), ('U', [(.76, .62, .1, .1)]), ('E', [(.62, .42, .2, .2)]), ('j', [(.24, .68, .1, .1)]), ('R', [(.3, .7, .1, .1)])]),
}


def spots(n, z):  # n points spread evenly over a quarter (a sunflower)
    u, v, a, b = z; return [(u + a / 2 * math.sqrt((i + .5) / n) * math.cos(i * 2.399963), v + b / 2 * math.sqrt((i + .5) / n) * math.sin(i * 2.399963)) for i in range(n)]


def rows_of(n, trunk):  # heights 14 and 13 in turn, so that every second street meets across the river
    return [14 if i % 2 == 0 else 13 for i in range(n)], [13 if i % 2 == 0 else 14 for i in range(n)]


@functools.lru_cache(None)
def size_of(c, h): return min([b[0] for b in D.BOOK[c] if b[1] <= h - 2] or [999]) + 1 + 1.6


def compose(typ, size, W, slack=5):
    Z = T[typ]; n = ROWS[size]; trunk = TRUNK[size]; wH, eH = rows_of(n, trunk); H = sum(wH) + 2 * n + 7
    flip = size in FLIP; vv = lambda v: 1 - v if flip else v
    frac, wide, bends = Z['river']; rw = max(4, round({'kampung': 4, 'pekan': 5, 'bandar': 6, 'bandaraya': 8, 'metropolis': 10}[size] * wide)); pts = [(round(vv(a) * H), round(W * (frac + b * (.6 if size in ('kampung', 'pekan') else 1)))) for a, b in bends]; pts.sort()
    aves = dict(west=[], east=[])
    if size in ('bandaraya', 'metropolis'):
        r0, r1 = min(p[1] for p in pts), max(p[1] for p in pts) + rw; k = lambda room: 0 if room < 150 else 1 if room < 240 or size == 'bandaraya' else 2
        for side, a, z in (('west', 3, r0 - 8), ('east', r1 + 8, W - 5)): m = k(z - a); aves[side] = [(round(a + (z - a) * (i + 1) / (m + 1)), 3, 1, n - 1) for i in range(m)]
    need = D.need(typ, size); need.pop('N', None); need = {k: v for k, v in need.items() if v > 0}
    # the rooms: one per row, bank and piece between avenues
    river = D.spline(pts, H); cells = []; y = 2
    for i in range(n):
        for side, h in (('west', wH[i]), ('east', eH[i])):
            lo, hi = min(river[max(0, y - 4):y + h + 5]), max(river[max(0, y - 4):y + h + 5]) + rw; a, z = (16 if i == trunk else 3, lo - 8) if side == 'west' else (hi + 8, W - 5)
            cut = [x for x, w, p, q in aves[side] if p <= i <= q]; ends = [a] + cut + [z]
            for q in range(len(ends) - 1): cells.append(dict(side=side, i=i, q=q, a=ends[q], z=ends[q + 1], h=h, y=(y + h / 2) / H, items=[]))
        y += wH[i] + (4 if i == trunk else 2)
    # every neighbourhood and its spot
    items = []; zones = [(ls, [(u, vv(v), a, b) for u, v, a, b in q]) for ls, q in Z['zones']]; known = ''.join(ls for ls, q in zones)
    for ls, zs in zones + [(c, [ALL]) for c in need if c not in known]:
        todo = [c for c in ls for _ in range(need.get(c, 0))]; todo = [c for i in range(max([need.get(c, 0) for c in ls] or [0])) for c in ls if i < need.get(c, 0)]; area = sum((a + .02) * (b + .02) for u, v, a, b in zs); at = []; left = len(todo)
        shares = [len(todo) * (a + .02) * (b + .02) / area for u, v, a, b in zs]; take = [int(s) for s in shares]
        for k in sorted(range(len(zs)), key=lambda k: take[k] - shares[k])[:left - sum(take)]: take[k] += 1
        lists = [spots(t, z) for t, z in zip(take, zs)]
        while any(lists):
            for l in lists:
                if l: at.append(l.pop(0))
        items += [dict(c=c, u=min(.99, max(.01, u)), v=min(.99, max(.01, v)), pin=c in 'gG') for c, (u, v) in zip(todo, at)]
    for c in cells: c['left'] = c['z'] - c['a'] - slack
    room = lambda c: c['left']; asp = W / H
    def add(c, t): c['items'].append(t); c['left'] -= size_of(t['c'], c['h']); t['cell'] = c
    def drop(c, t): c['items'].remove(t); c['left'] += size_of(t['c'], c['h'])
    def cost(t, c):
        x = min(max(t['u'] * W, c['a'] + 8), max(c['a'] + 8, c['z'] - 8)); return ((x - t['u'] * W) / W * asp * 1.0) ** 2 + ((c['y'] - t['v']) * 1.0) ** 2
    for t in sorted(items, key=lambda t: (not t['pin'], t['c'] not in 'OMUHYjZIW', -D.BOOK[t['c']][0][0])):
        fit = [c for c in cells if room(c) >= size_of(t['c'], c['h'])]
        if not fit: return None
        add(min(fit, key=lambda c: cost(t, c)), t)
    for _ in range(12): # trade places while both together come nearer to their spots
        moved = 0
        for t in items:
            a = t['cell']; ca = cost(t, a)
            for c in cells:
                if c is a: continue
                cc = cost(t, c)
                if cc >= ca - 1e-9: continue # (only a nearer room is worth a trade)
                w = size_of(t['c'], c['h'])
                if room(c) >= w: drop(a, t); add(c, t); a = c; ca = cc; moved += 1; continue
                for o in c['items']:
                    if o['c'] == t['c'] or room(a) + size_of(t['c'], a['h']) < size_of(o['c'], a['h']) or room(c) + size_of(o['c'], c['h']) < w: continue
                    if cc + cost(o, a) < ca + cost(o, c) - 1e-6:
                        drop(a, t); drop(c, o); add(a, o); add(c, t); a = c; ca = cc; moved += 1; break
        if not moved: break
    # empty rooms take a neighbour's; then blocks of two or three neighbourhoods
    for c in cells:
        if not c['items'] and c['z'] - c['a'] > 20:
            near = sorted((k for k in cells if len(k['items']) > 2), key=lambda k: abs(k['i'] - c['i']) + abs(k['a'] - c['a']) / 60)
            for k in near:
                t = next((t for t in k['items'] if t['c'] in 'LKTFfkP' and size_of(t['c'], c['h']) <= room(c)), None)
                if t: drop(k, t); add(c, t); break
    out = dict(west=[], east=[])
    for side in out:
        for i in range(n):
            parts = []
            for c in sorted((c for c in cells if c['side'] == side and c['i'] == i), key=lambda c: c['q']):
                l = ''.join(t['c'] for t in sorted(c['items'], key=lambda t: t['u'])); l = apart(l)
                if not l: return None
                blocks = []; k = (i * 2 + c['q'] + (side == 'east')) % 3
                while l: w = 2 + (k % 2 if len(l) != 4 else 0); w = len(l) if len(l) - w == 1 and len(l) <= 3 else w; blocks.append(l[:w]); l = l[w:]; k += 1
                parts.append('/'.join(blocks))
            out[side].append('|'.join(parts))
    by = {t['c']: t for t in items}; g = by.get('g'); cx, cy = round((g['u'] if g else .5) * W), round((g['v'] if g else .5) * H)
    gap = 3 if size != 'metropolis' else 4; bridges = [i for i in range(n - 1) if i % 2 == trunk % 2 and i != trunk and (abs(i - trunk) % 4 == 0 or n < 10 or abs(i - trunk) == 2)]
    P = dict(who=WHO[size], W=W, river=(rw, pts), trunk=trunk, centre=(cx, cy), bridges=bridges, idea=Z['idea'], westH=wH, eastH=eH, west=out['west'], east=out['east'])
    for s in aves:
        if aves[s]: P[s + 'Ave'] = aves[s]
    return P


def apart(l):  # the same kind three times in a row looks like a pattern: move one along
    l = list(l)
    for i in range(2, len(l)):
        if l[i] == l[i - 1] == l[i - 2]:
            j = next((j for j in range(i + 1, len(l)) if l[j] != l[i]), None)
            if j is not None: l[i], l[j] = l[j], l[i]
    return ''.join(l)


if __name__ == '__main__':
    import contextlib, io, os, re
    f = 'tools/map-plans-types.py'; old = {}; part = os.environ.get('PART') # (PART=file: write only these towns there, to run types side by side)
    if os.path.exists(f): ns = {'PLANS': old}; exec(open(f, encoding='utf-8').read(), ns)
    for typ in T:
        for size in ROWS:
            name = f'{typ}-{size}'
            if len(sys.argv) > 1 and not (typ in sys.argv[1:] or name in sys.argv[1:]): continue
            why = ''
            for W, slack in ((W, s) for W in range(WIDE[size], WIDE[size] + 200, 4) for s in (5, 8, 11, 15, 20)): # (slack: how much room each row keeps for its side streets)
                P = compose(typ, size, W, slack)
                if not P: why = 'no room'; continue
                try:
                    with contextlib.redirect_stdout(io.StringIO()): D.draw(name, P, write=False)
                    break
                except (SystemExit, AssertionError, StopIteration, IndexError) as e: why = f'{type(e).__name__} {str(e)[:120]}'; P = None
            print(name, f'W {W}' if P else f'FAILED: {why}', '' if not P else sum(len(re.sub('[^A-Za-z]', '', l)) for l in P['west'] + P['east']), flush=True)
            if P: old[name] = P
    def show(P):
        s = 'dict(' + ', '.join(f'{k}={P[k]!r}' for k in ('who', 'W', 'river', 'trunk', 'centre', 'bridges', 'westAve', 'eastAve') if k in P) + ',\n    idea="""' + P['idea'] + '""",\n'
        return s + f"    westH={P['westH']}, eastH={P['eastH']},\n    west={P['west']},\n    east={P['east']})"
    head = '# The plans of the capital, industrial, university, resort and farming towns, first laid out by tools/plan-quarters.py from the idea of\n# each town (its quarters). The letters can be changed by hand here, like tools/map-plans.py; then run tools/draw-maps.py.\n'
    if part: f = part; old = {k: v for k, v in old.items() if k.split('-')[0] in sys.argv[1:] or k in sys.argv[1:]}
    order = [f'{t}-{s}' for t in T for s in ROWS]
    open(f, 'w', encoding='utf-8', newline='\n').write(head + ''.join(f"PLANS['{k}'] = {show(old[k])}\n\n" for k in order if k in old))
