"""The drawing board for the hand-designed maps (js/data/maps/*.js; how a map file reads: js/data/town-maps.js).

A town is drawn here by hand as rows of letters: one letter = one neighbourhood from the book below, "/" = a side street
between two blocks, "|" = the avenue, "v" and "^" = a block that goes on in the next row (the street between them stops).
The river has a west and an east bank with rows of their own. This script only does the measuring: it puts the blocks side
by side, keeps crossings at least ten tiles apart, plants the trees and writes the map file. No dice: the same plan always
gives the same map.      python tools/draw-maps.py            writes the maps and says what is missing or too much
                 python tools/draw-maps.py capital    only the maps of one town type (or one map: capital-bandar)
"""
import sys

# ---------------- The book of neighbourhoods ----------------
# letter: designs, each (width, height, "kind x y door; ..."); the same buildings as a district of the computer-made towns.
BOOK = {
 'K': [(14, 10, 'kampung 0 1 s;kampung 5 0 s;kampung 11 1 s;kampung 1 7 s;kampung 6 6 s;kampung 11 7 s'),
       (17, 9, 'kampung 0 0 e;kampung 0 5 s;kampung 6 1 s;kampung 7 6 s;kampung 13 0 s;kampung 13 5 e'),
       (13, 11, 'kampung 0 0 s;kampung 5 0 s;kampung 10 1 s;kampung 0 7 e;kampung 5 8 s;kampung 10 7 s'),
       (19, 7, 'kampung 0 0 s;kampung 5 1 s;kampung 10 0 s;kampung 15 1 s;kampung 2 4 s;kampung 12 4 s')],
 'A': [(14, 11, 'padi 0 0 s 14x6;kampung 0 8 s;kampung 5 7 s;kampung 11 8 s'),
       (15, 11, 'padi 0 5 s 15x6;kampung 0 0 s;kampung 6 1 s;kampung 12 0 s'),
       (18, 10, 'padi 5 0 s 13x6;kampung 0 0 s;kampung 0 5 s;kampung 9 7 s')],
 'F': [(9, 11, 'flat 0 0 s*;flat 0 6 s*'), (12, 10, 'flat 0 1 s;flat 7 0 s'), (15, 9, 'flat 0 0 e*;flat 6 3 s*'), (20, 6, 'flat 0 0 s*;flat 11 1 s*')],
 'T': [(13, 10, 'terrace 0 0 s;terrace 1 4 s;terrace 0 8 s'), (12, 11, 'terrace 0 0 s;terrace 0 5 s;terrace 0 9 s'),
       (17, 12, 'terrace 0 0 e;terrace 5 1 s;terrace 5 7 s'), (16, 10, 'terrace 0 0 s;terrace 4 4 s;terrace 1 8 s'), (25, 6, 'terrace 0 0 s;terrace 13 0 s;terrace 6 4 s')],
 'C': [(13, 10, 'condo 0 0 s;condo 5 1 s;condo 10 0 s'), (9, 11, 'condo 0 0 s*;condo 0 4 s*;condo 0 8 s*'), (14, 10, 'condo 0 0 e*;condo 5 1 e*;condo 10 0 e*'), (14, 9, 'condo 0 0 s;condo 5 0 s*;condo 5 5 s*')],
 'B': [(13, 10, 'bungalow 0 0 s;bungalow 7 1 s;bungalow 1 6 s;bungalow 8 6 s'), (12, 11, 'bungalow 0 0 e;bungalow 6 0 s;bungalow 0 7 s;bungalow 7 6 e'), (19, 9, 'bungalow 0 0 s;bungalow 7 0 s;bungalow 14 1 s;bungalow 4 5 s')],
 'S': [(12, 10, 'shoplot 0 0 s;shoplot 4 0 s;shoplot 8 0 s;shoplot 0 7 s;shoplot 4 7 s;shoplot 8 7 s'), (16, 10, 'shoplot 0 7 s;shoplot 4 7 s;shoplot 8 7 s;shoplot 12 7 s;shoplot 2 1 s;shoplot 9 1 s'),
       (15, 11, 'shoplot 12 0 e;shoplot 12 4 e;shoplot 0 8 s;shoplot 4 8 s;shoplot 8 8 s;shoplot 4 1 s'), (20, 8, 'shoplot 0 5 s;shoplot 4 5 s;shoplot 8 5 s;shoplot 12 5 s;shoplot 16 5 s;shoplot 8 0 s')],
 'O': [(13, 11, 'office 0 0 s;bank 6 0 s;bursa 6 6 s'), (16, 11, 'office 0 0 s;office 6 1 s;bank 12 5 s'), (15, 10, 'office 0 0 s*;office 0 6 s*;bank 11 3 s')],
 'H': [(13, 10, 'techhub 0 0 s;shoplot 5 0 s;shoplot 9 0 s;shoplot 5 7 s;shoplot 9 7 s'), (14, 10, 'techhub 10 0 s;shoplot 0 1 s;shoplot 5 1 s;shoplot 0 7 s;shoplot 4 7 s')],
 'M': [(11, 9, 'mall 0 0 s;shoplot 7 0 s;shoplot 7 6 s'), (9, 10, 'mall 0 0 s*;shoplot 0 7 s;shoplot 4 7 s')],
 'D': [(13, 10, 'mamak 0 0 s;hawker 6 0 s;mamak 2 6 s'), (14, 9, 'hawker 0 4 s;mamak 8 0 s;mamak 9 5 s'), (12, 11, 'hawker 0 0 s;mamak 0 7 s;mamak 8 1 e')],
 'V': [(13, 11, 'cinema 0 0 s;karaoke 7 0 s;bowling 0 7 s;futsal 7 6 s'), (13, 11, 'futsal 0 0 s;bowling 7 1 s;cinema 7 6 s;karaoke 0 7 s'), (20, 10, 'cinema 0 5 s;karaoke 7 6 s;bowling 14 5 s;futsal 8 0 s')],
 'U': [(13, 9, 'university 0 0 s'), (15, 10, 'university 1 1 s')],
 'E': [(13, 10, 'kolej 0 0 s;library 7 0 s;hall 3 6 s'), (13, 10, 'hall 0 0 s;library 0 5 s;kolej 7 3 s')],
 'Q': [(13, 8, 'hospital 0 0 s;school 8 0 s'), (16, 9, 'school 0 1 s*;hospital 9 0 s'), (13, 9, 'school 0 1 s;hospital 6 0 s')],
 'P': [(14, 11, 'park 0 0 s;gym 9 2 s'), (14, 11, 'gym 0 4 s;park 6 0 s')],
 'I': [(12, 8, 'factory 0 0 s'), (14, 10, 'factory 1 1 s')],
 'W': [(14, 9, 'construction 0 5 s;workshop 0 0 s;warehouse 8 0 s'), (14, 9, 'construction 0 0 s;workshop 8 5 s;warehouse 0 5 s')],
 'R': [(13, 9, 'welfare 0 1 s;flat 8 0 s'), (10, 9, 'flat 0 4 s*;welfare 2 0 s')],
 'G': [(13, 8, 'depot 0 2 s;memorial 7 0 s')],
 'J': [(19, 10, 'masjid 0 0 s;tokong 8 0 s;kuil 8 6 s;gereja 14 3 s'), (19, 9, 'tokong 0 0 s;gereja 0 6 s;masjid 6 0 s;kuil 14 3 s'), (25, 9, 'tokong 0 5 s;masjid 6 0 s;kuil 14 5 s;gereja 20 6 s')],
 'j': [(15, 11, 'police 0 0 s;jail 5 0 s;court 9 0 s;prison 0 5 s;rehab 11 5 s'), (15, 11, 'prison 6 0 s;rehab 0 0 s;police 0 7 s;jail 5 7 s;court 9 7 s')],
 'g': [(20, 9, 'townhall 0 0 s;padang 9 0 s 11x9')],
 'Y': [(12, 10, 'finedine 0 0 s;spa 0 6 s;lounge 8 0 s'), (11, 10, 'lounge 0 0 s;finedine 5 0 s;spa 5 6 s')],
 'Z': [(14, 11, 'golf 0 0 s')], 'L': [(14, 11, 'grow 0 0')], 'k': [(14, 11, 'lake 0 0 s')], 'm': [(14, 11, 'hill 0 0 s')], 'f': [(14, 11, 'forest 0 0 s')],
}
SIZE = dict(kampung=(3, 3), flat=(5, 9), terrace=(12, 2), condo=(3, 9), bungalow=(5, 4), shoplot=(4, 3), office=(4, 10), techhub=(4, 10), bank=(4, 4), bursa=(7, 4), mall=(6, 9), mamak=(5, 4), hawker=(7, 5),
            university=(13, 9), kolej=(6, 5), library=(6, 5), hall=(6, 4), hospital=(7, 8), school=(5, 8), park=(8, 11), gym=(5, 6), factory=(12, 8), workshop=(6, 4), warehouse=(6, 4), construction=(14, 4),
            welfare=(6, 3), depot=(6, 4), memorial=(6, 8), cinema=(6, 5), karaoke=(6, 4), bowling=(6, 4), futsal=(6, 5), finedine=(6, 4), lounge=(4, 10), spa=(6, 4), golf=(14, 11), masjid=(7, 9), tokong=(5, 4),
            kuil=(5, 4), gereja=(5, 3), police=(4, 4), jail=(3, 4), court=(6, 4), prison=(9, 6), rehab=(4, 6), townhall=(8, 8), padang=(11, 4), padi=(12, 5), station=(9, 5), rail=(14, 2), lake=(14, 11), hill=(14, 11), forest=(14, 11), grow=(14, 11))
NAME = dict(K='Kampung', A='Padi Fields', F='Flats', T='Taman', C='Condos', B='Bungalow Hill', S='Shophouses', O='Offices', H='Tech Corner', M='Mall', D='Food Court', V='Night Out', U='Campus', E='College and Library', Q='School and Clinic',
            P='Park', I='Factory', W='Works', R='Welfare Home', G='Gateway Square', J='Worship Row', j='Justice Quarter', g='Padang', Y='Dining Corner', Z='Golf Club', L='', k='Lake', m='Hill', f='Wood', N='Station Road')
# What a town of each size needs (districts of the computer-made Mixed towns).
NEED = {
 'kampung': dict(Q=2, m=2, L=1, f=1, P=2, Z=1, S=2, T=1, J=1, E=1, Y=1, g=1, B=1, N=1, V=1, U=1, O=1, H=1, C=1, j=1, G=1, F=1, M=1, D=1, R=1, I=1, W=1, k=2, K=1, A=1),
 'bandar': dict(I=4, m=3, F=10, W=4, K=5, L=9, J=4, Q=6, V=4, S=7, A=1, T=14, P=5, E=2, D=5, N=1, Y=2, O=3, M=2, H=2, G=1, g=1, U=1, C=8, B=4, j=1, f=2, R=1, k=4, Z=1),
 'bandaraya': dict(Q=12, E=4, k=12, j=2, R=2, P=11, m=11, f=8, J=9, B=9, Z=1, Y=3, D=10, S=14, L=18, C=18, U=2, K=12, V=7, T=26, W=8, F=22, I=8, H=3, O=5, N=1, M=4, G=1, g=1, A=3),
 'metropolis': dict(I=17, f=11, W=17, k=18, D=21, S=29, m=16, J=19, F=49, P=23, Q=26, V=16, A=6, L=43, U=4, j=3, R=4, T=61, E=7, K=27, H=6, g=1, M=7, O=10, N=1, G=1, C=41, Y=6, B=20, Z=3),
}
# The other town types: the same rule as LES.districtQuota (js/data/town.js), plus the lakes, hills and woods.
import math
R=lambda x: math.floor(x+0.5); F=math.floor
SZ=dict(kampung=(6,5,1,0),pekan=(9,6,1,0),bandar=(12,9,1,0),bandaraya=(18,12,1,1),metropolis=(26,18,1,1))
TT=dict(mixed={},capital=dict(q=dict(O=2,H=1.5,M=1.5,Y=1.5)),industrial=dict(q=dict(I=2.5,W=2,Y=.5,Z=.5)),university=dict(q=dict(U=2,E=2,H=1.5,D=1.3)),resort=dict(q=dict(V=2,Y=2,D=1.5,P=1.5,I=.5)),farming=dict(q=dict(O=.5,I=.7,Y=.5),homes=dict(K=.25,A=.15,F=.2,T=.25,C=.1,B=.05)))
def quota(size,typ):
    c,r,ec,er=SZ[size]; n=c*r; sc=(c+ec)*(r+er)-n
    q=dict(N=1,G=1,O=1+F(n/50),H=1+F(n/80),M=1+F(n/70),U=1+F(n/150),E=1+F(n/70),Q=max(1,R(n/18)),P=max(1,R(n/20)),D=max(1,R(n/22)),V=max(1,R(n/30)),Y=1+F(n/90),Z=1+F(n/220),S=max(1,R(n/16)),I=max(1,R(n/28)),W=max(1,R(n/28)),R=1+F(n/120))
    t=TT[typ]
    for k,m in t.get('q',{}).items(): q[k]=max(1 if k in 'ON' else 0,R(q[k]*m))
    q['L']=R(n*.14); q['J']=max(1,R(n/25)); q['j']=1+F(n/200); q['g']=1; q['L']=max(1,q['L']-q['J']-q['j']-q['g'])
    homes=max(5,n-sum(q.values())); sh=t.get('homes') or dict(K=.13,A=.05 if n<80 else .03,F=.24,T=.28,C=.2,B=.1); g=0
    for k in 'FTCKBA': q[k]=max(1,R(homes*sh[k])); g+=q[k]
    q['T']+=homes-g
    if q['T']<1: q['L']+=q['T']-1; q['T']=1
    if sc>0: q['k']=R(sc*.4); q['m']=R(sc*.35); q['f']=sc-q['k']-q['m']
    return q
PLANS = {}; DROP = {} # DROP: a tiny town has no room for every kind; the computer-made ones leave the same ones out
for part in ('map-plans.py', 'map-plans-types.py'):
    try: exec(open(__file__.replace('draw-maps.py', part), encoding='utf-8').read())
    except FileNotFoundError: pass


def need(typ, size):
    return NEED[size] if typ == 'mixed' and size in NEED else dict(quota(size, typ), **DROP.get(f'{typ}-{size}', {}))


def spline(at, H):  # the same curve as TM.read
    out = []
    for y in range(H + 1):
        i = 0
        while i + 2 < len(at) and at[i + 1][0] <= y: i += 1
        p0, p1, p2, p3 = at[max(0, i - 1)], at[i], at[i + 1], at[min(len(at) - 1, i + 2)]
        t = min(1, (y - p1[0]) / (p2[0] - p1[0])); m1, m2 = (p2[1] - p0[1]) / 2, (p3[1] - p1[1]) / 2
        out.append((2 * t ** 3 - 3 * t * t + 1) * p1[1] + (t ** 3 - 2 * t * t + t) * m1 + (3 * t * t - 2 * t ** 3) * p2[1] + (t ** 3 - t * t) * m2)
    return out


def draw(name, P, write=True):
    typ, size = name.split('-') if '-' in name else ('mixed', name)
    W, rw_river = P['W'], P['river'][0]; trunk = P['trunk']; notes = []
    # Heights: a list per bank; the trunk road (after row `trunk`) and the bridges are at the same height on both.
    def rows(side):
        y, out, hs = 2, [], []
        for i, h in enumerate(P[side + 'H']):
            out.append((y, h)); y += h; rw = 4 if i == trunk else 2; hs.append((y, rw)); y += rw
        return out, hs, y
    (wr, wh, wy), (er, eh, ey) = rows('west'), rows('east'); H = max(wy, ey) + 3
    assert wh[trunk] == eh[trunk], f'the trunk road does not meet: {wh[trunk]} {eh[trunk]}'
    river = spline(P['river'][1], H); lo = lambda a, b: min(river[max(0, a):min(H, b) + 1]); hi = lambda a, b: max(river[max(0, a):min(H, b) + 1]) + rw_river
    used, segs, places, grow, last = {}, [], [], [], {}
    count = {}
    for side in ('west', 'east'):
        R, HS = (wr, wh) if side == 'west' else (er, eh); plan = [[b for b in line.replace('|', '/|').split('/')] for line in P[side]]; n = len(plan); assert n == len(R), (side, n, len(R))
        # the bank road follows the river in steps of thirteen tiles or more (a crossing never sits next to another)
        want = [int(lo(y - 4, y + h + 5)) - 6 if side == 'west' else int(hi(y - 4, y + h + 5)) + 3 for y, h in R]; sg = 1 if side == 'west' else -1; bank = []
        while len(bank) < n: # as many rows as one straight piece can serve, then a step
            i = len(bank); j = i + 1
            while j < n and max(want[i:j + 1]) - min(want[i:j + 1]) < 13: j += 1
            b = min(want[i:j]) if sg > 0 else max(want[i:j])
            if bank and abs(b - bank[-1]) < 13: b = bank[-1] if (bank[-1] - b) * sg <= 0 else bank[-1] - 13 * sg
            bank += [b] * (j - i)
        ends = [(16 if i == trunk else 3, bank[i]) if side == 'west' else (bank[i], W - 5) for i in range(n)]
        slim = lambda c, h: min(q[0] for q in BOOK[c] if q[1] <= h - 2)
        over = [f'row {i} by {need - room}' for i, (line, (y, h)) in enumerate(zip(P[side], R)) for room in [ends[i][1] - ends[i][0]] for need in [sum(slim(c, h) + 1 for c in line if c.isalpha() and c != 'v') + 3 * (line.count('/') + line.count('|') + 1)] if need > room]
        if over: raise SystemExit(f'{size} {side}: too wide: ' + ', '.join(over))
        ave = {(k, i): (x, w) for k, (x, w, a, z) in enumerate(P.get(side + 'Ave', [])) for i in range(a, z + 1)}
        fixed = [[ends[i][0], ends[i][1]] + [x for (k, q), (x, w) in ave.items() if q == i] for i in range(n)]
        # neighbourhood designs: a different one than the neighbour's and the one above
        def width(b):
            return sum(BOOK[c][0][0] for c in b) + len(b) - 1
        seps, blocks, above = [], [], []
        for i, line in enumerate(plan):
            y, h = R[i]; row = []
            for b in line:
                bar = b.startswith('|'); up = '^' in b; down = b.endswith('v'); cs = b.replace('|', '').replace('^', '').rstrip('v'); row.append(dict(bar=bar, up=up, down=down, cs=cs))
            # designs
            for b in row:
                b['d'] = []
                for c in b['cs']:
                    lst = [k for k, q in enumerate(BOOK[c]) if q[1] <= h - 2]; assert lst, (side, i, c, h)
                    k0 = used.get(c, 0); used[c] = k0 + 1; prevs = {last.get((side, 'left', c)), last.get((side, 'up', c, i - 1))}
                    if c == 'O' and k0 == 0: k = 0
                    else:
                        if c == 'O': lst = [k for k in lst if k > 0]
                        k = next((q for q in lst[k0 % len(lst):] + lst if q not in prevs), lst[k0 % len(lst)])
                    if b['d'] and b['d'][-1][0] == c and b['d'][-1][1] == k and len(lst) > 1: k = next(q for q in lst if q != k)
                    last[(side, 'left', c)] = k; b['d'].append((c, k)); count[c] = count.get(c, 0) + 1
                b['w'] = sum(BOOK[c][k][0] for c, k in b['d']) + len(b['d']) - 1
            blocks.append(row)
        for i, row in enumerate(blocks): # a block that goes on below is as wide as the wider half
            ds = [b for b in row if b['down']]; us = [b for b in blocks[i + 1] if b['up']] if i + 1 < n else []
            assert len(ds) == len(us), (side, i, 'v and ^ do not match')
            for a, b in zip(ds, us): a['w'] = b['w'] = max(a['w'], b['w']); a['mate'] = b
        prev = []
        for i, row in enumerate(blocks):
            wide = {x: w for (k, q), (x, w) in ave.items() if q == i}
            if side == 'west': wide[ends[i][1]] = 3
            near = prev + (fixed[i + 1] if i + 1 < n else [])
            ok = lambda x: all(x == q or abs(x - q) >= 13 for q in near)
            rwid = lambda x: wide.get(x, 2)
            def place(): # where the side streets of this row go; None = this many do not fit between the crossings above and below
                pos = [None] * (len(row) + 1); pos[0], pos[-1] = ends[i]; av = sorted(x for (k, q), (x, w) in ave.items() if q == i)
                for j, b in enumerate(row):
                    if b['bar']: pos[j] = av.pop(0)
                for j, b in enumerate(row):
                    if b['up']: pos[j], pos[j + 1] = b['at']
                j = 0
                while j < len(row):
                    e = j + 1
                    while pos[e] is None: e += 1
                    bs = row[j:e]; a, z = pos[j], pos[e]; free = z - a - sum(b['w'] + 4 for b in bs) - (rwid(a) - 2); say = '/'.join(b['cs'] for b in bs)
                    while free < 0: # too wide: narrower designs of the same neighbourhoods, the biggest saving first
                        lst = [(BOOK[c][k][0] - BOOK[c][k2][0], b, q, k2) for b in bs if not (b['up'] or b['down']) for q, (c, k) in enumerate(b['d']) for k2 in range(len(BOOK[c])) if c != 'O' and BOOK[c][k2][1] <= R[i][1] - 2 and BOOK[c][k2][0] < BOOK[c][k][0]]
                        if not lst: break
                        save, b, q, k2 = max(lst, key=lambda t: t[0]); b['d'][q] = (b['d'][q][0], k2); b['w'] -= save; free += save
                    if free < 0: raise SystemExit(f'{size} {side} row {i}: "{say}" is {-free} tiles too wide')
                    # every block gets its width, and what is left over is shared out evenly
                    mean = free / len(bs); best = {a: (0, [a])}
                    for q, b in enumerate(bs):
                        nxt = {}
                        for x, (cost, way) in best.items():
                            lo_ = x + rwid(x) + 2 + b['w']
                            for x2 in ([z] if q == len(bs) - 1 else range(lo_, z)):
                                if x2 < lo_ or (x2 != z and not ok(x2)): continue
                                c2 = cost + (x2 - lo_ - mean) ** 2 + (25 if x2 in prev and x2 != z else 0)
                                if x2 not in nxt or c2 < nxt[x2][0]: nxt[x2] = (c2, way + [x2])
                        best = nxt
                    if z not in best: return j, e, say
                    if free > 6 * len(bs) + 6: notes.append(f'{side} row {i}: "{say}" leaves {free} tiles empty')
                    pos[j:e + 1] = best[z][1]; j = e
                return pos
            while True:
                pos = place()
                if isinstance(pos, list): break
                j, e, say = pos; pairs = [k for k in range(j, e - 1) if not (row[k]['up'] or row[k]['down'] or row[k + 1]['up'] or row[k + 1]['down'])]
                if not pairs: raise SystemExit(f'{size} {side} row {i}: no room for the side streets of "{say}" (near {sorted(near)})')
                k = min(pairs, key=lambda k: row[k]['w'] + row[k + 1]['w']); u, v = row[k], row.pop(k + 1); u['cs'] += v['cs']; u['d'] += v['d']; u['w'] += v['w'] + 1; notes.append(f'{side} row {i}: "{say}" with one side street less')
            for j, b in enumerate(row):
                b['at'] = (pos[j], pos[j + 1])
                if b.get('mate'): b['mate']['at'] = b['at']
            seps.append([(x, rwid(x)) for x in pos]); prev = list(pos)
            # the neighbourhoods inside their blocks
            y, h = R[i]
            for j, b in enumerate(row):
                x0 = pos[j] + rwid(pos[j]) + 1; x1 = pos[j + 1] - 1; inner = sum(BOOK[c][k][0] for c, k in b['d']) + len(b['d']) - 1; spare = max(0, x1 - x0 - inner); m = len(b['d']); x = x0
                for q, (c, k) in enumerate(b['d']):
                    x += spare // (m + 1) + (1 if q < spare % (m + 1) else 0); w_, h_, text = BOOK[c][k]; yy = y + 1 + (h - 2 - h_) * (1 if (q + j) % 2 == 0 or h - 2 - h_ > 2 else 0)
                    if c == 'L': grow.append((x, yy))
                    else: places.append((c, x, yy, w_, h_, text))
                    x += w_ + 1
        # streets along the rows
        for i, (y, rw) in enumerate(HS):
            if i == trunk: continue
            a = seps[i]; b = seps[i + 1] if i + 1 < n else a
            first = i == 0
            x0 = min((a[0][0] if not first else b[0][0]), b[0][0]); xe = max(a[-1][0] + a[-1][1], b[-1][0] + b[-1][1])
            if first: xe = b[-1][0] + b[-1][1]; x0 = b[0][0]; xe = max(xe, a[-1][0] - 2) if side == 'west' else xe
            cuts = sorted(q['at'] for q in blocks[i] if q['down']); runs = []; x = x0
            for (l, r) in cuts: runs.append((x, l + dict(seps[i])[l])); x = r
            runs.append((x, xe)); segs.append(dict(side=side, y=y, rw=rw, runs=runs, i=i))
        # side streets and avenues: one piece as long as they stay in line
        live = {}
        for i in range(n + 1):
            now = {} if i == n else {x: w for x, w in seps[i]}
            if i == 0: now = {x: w for x, w in now.items() if any(q == 0 and v[0] == x for (k, q), v in ave.items())}
            for x in list(live):
                if x not in now:
                    y0, w = live.pop(x); ye = HS[i - 1][0] + HS[i - 1][1]; top = any(v[0] == x and i == n for (k, q), v in ave.items()); segs.append(dict(v=1, x=x, y=y0, len=(H if top else ye) - y0, rw=w, kind='main' if w == 3 else 'street'))
            for x, w in now.items():
                if x not in live: live[x] = (0 if i == 0 else HS[i - 1][0], w)
    count['N'] = 1
    # rows that meet across the river become one street with a bridge
    lines = [f"trunk h 0 {wh[trunk][0]} {W} 4"]; west = [s for s in segs if s.get('side') == 'west']; east = [s for s in segs if s.get('side') == 'east']; bridges = 0
    for s in west:
        t = next((q for q in east if q['y'] == s['y'] and q['rw'] == s['rw']), None)
        if t and s['i'] in P['bridges']: l, r = s['runs'].pop(), t['runs'].pop(0); s['runs'].append((l[0], r[1])); bridges += 1
    for s in west + east: lines += [f"street h {a} {s['y']} {b - a} {s['rw']}" for a, b in s['runs']]
    vs = [s for s in segs if s.get('v')]; lines += [f"{s['kind']} v {s['x']} {s['y']} {s['len']} {s['rw']}" for s in vs]
    # who stands where
    grid = [[0] * W for _ in range(H)]
    def fill(x, y, w, h, v=1):
        for b in range(max(0, y), min(H, y + h)):
            for a in range(max(0, x), min(W, x + w)): grid[b][a] = v
    for y in range(H): fill(int(river[y]) - 1, y, rw_river + 3, 1, 2)
    for l in lines: k, d, x, y, ln, rw = l.split(); x, y, ln, rw = map(int, (x, y, ln, rw)); fill(*((x - 1, y - 1, ln + 2, rw + 2) if d == 'h' else (x - 1, y - 1, rw + 2, ln + 2)), 3)
    ty = wh[trunk][0]; places.insert(0, ('N', 0, ty - 8, 14, 8, 'rail 0 0 s 14x2;station 3 2 s')); body = []; seen = {}
    for c, x, y, w, h, text in places:
        seen[c] = seen.get(c, 0) + 1; body.append(f"place {NAME[c]}{' ' + str(seen[c]) if seen[c] > 1 else ''} | {c} | {x} {y} {w} {h}")
        for it in text.split(';'):
            f = it.split(); k, a, b, s = f[0], int(f[1]), int(f[2]), f[3]; bw, bh = SIZE[k]
            if s.endswith('*') != (s[0] == 'e'): bw, bh = bh, bw
            if len(f) > 4: bw, bh = map(int, f[4].split('x'))
            assert a + bw <= w and b + bh <= h, (c, it, w, h)
            for yy in range(y + b, y + b + bh):
                for xx in range(x + a, x + a + bw):
                    assert 0 <= yy < H and 0 <= xx < W and not grid[yy][xx], f'{size}: {k} at {x + a},{y + b} stands on something ({grid[yy][xx]}) at {xx},{yy}'
            fill(x + a, y + b, bw, bh)
            dx, dy = (x + a + bw, y + b + bh // 2) if s[0] == 'e' else (x + a + bw // 2, y + b + bh)
            if k not in ('padang', 'padi', 'rail'): fill(*((dx, dy - 1, 1, 2) if s[0] == 'e' else (dx - 1, dy, 2, 1)), 4) # (nothing in front of a door)
            body.append(f"{k} {x + a} {y + b} {s}{' ' + f[4] if len(f) > 4 else ''}")
    cx, cy = P['centre']; grow.sort(key=lambda q: abs(q[0] + 7 - cx) + abs(q[1] + 5 - cy)); wild = ['palm', 'scrub', 'forest']
    for x, y in grow: fill(x, y, 14, 11)
    # trees: palms and bushes along the water, shade trees and palms on the free grass
    trees = []; put = lambda k, x, y: (trees.append(f'{k} {x} {y}'), fill(int(x) - 1, int(y) - 1, 3, 3))
    for y in range(3, H - 3):
        for x, k in ((int(river[y]) - 3, 'palm' if y % 9 == 2 else 'bush' if y % 9 == 6 else 0), (int(river[y]) + rw_river + 3, 'palm' if y % 9 == 5 else 'bush' if y % 9 == 0 else 0)):
            if k and all(grid[y + b][x + a] == 0 for a in (-1, 0, 1) for b in (0,)): put(k, x + 0.4, y + 0.4)
    for y in range(1, H - 1, 3):
        for x in range(1 + (y // 3 % 2) * 2, W - 1, 4):
            q = (x * 7 + y * 13 + x * y) % 10
            for a, b in ((0, 0), (1, 0), (0, 1), (1, 1)):
                if x + a < W - 1 and y + b < H - 1 and all(grid[y + b + d][x + a + c] in (0, 3) for c in (-1, 0, 1) for d in (-1, 0, 1)) and grid[y + b][x + a] == 0:
                    if q < P.get('green', 6): put('rain' if q % 3 else 'palm', round(x + a + 0.2 + q / 15, 1), round(y + b + 0.3 + q / 20, 1))
                    break
    miss = {k: v - count.get(k, 0) for k, v in need(typ, size).items() if v != count.get(k, 0)}
    text = f"size {W} {H}\nriver {rw_river}  " + ' '.join(f'{a}:{b}' for a, b in P['river'][1]) + f"\ncentre {cx} {cy}\n\n# streets: kind, h (east-west) or v (north-south), x, y, length, width\n" + '\n'.join(lines) + '\n\n# neighbourhoods: name | district letter | x y w h, then what stands in it\n' + '\n'.join(body) + '\n\n# plots the town grows on, in the order they are built\n' + '\n'.join(f'grow {x} {y} {wild[i % 3]}' for i, (x, y) in enumerate(grow)) + '\n\n# trees\n' + '\n'.join(trees) + '\n'
    head = f"// Hand-designed map: {typ.capitalize()} town, {size} size ({P['who']}). Drawn as rows of neighbourhoods in tools/map-plans.py and\n// measured by tools/draw-maps.py: change the plan there and run it again, not this file. How to read it: js/data/town-maps.js.\n//\n" + ''.join(f'// {l}\n' for l in P['idea'].strip().split('\n'))
    if not write: return P, text
    open(f'js/data/maps/{typ}-{size}.js', 'w', encoding='utf-8', newline='\n').write(head + f"LES.TownMaps.add('{typ}', '{size}', `\n{text}`);\n")
    print(f"{name}: {W} x {H}, {sum(count.values())} neighbourhoods, {len(lines)} streets, {bridges + 1} bridges, {len(trees)} trees, {len(grow)} plots; still needed: {miss or 'nothing'}"); [print('   ', q) for q in dict.fromkeys(notes)]


if __name__ == '__main__':
    for s, P in PLANS.items():
        if len(sys.argv) < 2 or s in sys.argv[1:] or s.split('-')[0] in sys.argv[1:]: draw(s, P)
