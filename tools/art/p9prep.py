"""Phase 9 (Nov 30 2026): clean the pose sheets (loose yellow motion marks, the podium under the waving athlete) and write the
manifest for tools/art-import.py, with the boxes found by p9find.py.
Usage: python -P tools/art/p9find.py <sheets> <scratch>/p9boxes.json; python -P tools/art/p9prep.py <scratch> tools/art/manifest-p9.json
(<scratch> holds p9zip/ with the sheets; the cleaned sheets go to <scratch>/p9clean/ for tools/art-import.py)."""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
S, OUT = sys.argv[1], sys.argv[2]  # scratchpad, manifest path
B = json.load(open(os.path.join(S, 'p9boxes.json')))
src, dst = os.path.join(S, 'p9zip'), os.path.join(S, 'p9clean')
os.makedirs(dst, exist_ok=True)
def bgm(a):
    r, g, b = (a[..., i].astype(int) for i in range(3))
    return (r - g > 70) & (b - g > 70) & (np.abs(r - b) < 80)
# kids row 1: the football of frame 4 came out as its own piece
k = B['p9-poses-kids.png'][0]
ball = [b for b in k if b[2] < 60][0]; k.remove(ball)
f4 = min(k, key=lambda b: abs(b[0] - ball[0]))
x0, y0, x1, y1 = min(f4[0], ball[0]), min(f4[1], ball[1]), max(f4[0] + f4[2], ball[0] + ball[2]), max(f4[1] + f4[3], ball[1] + ball[3])
f4[:] = [x0, y0, x1 - x0, y1 - y0]
cuts = {}
for name in ['p9-poses-ball.png', 'p9-poses-race.png', 'p9-poses-kids.png']:
    a = np.array(Image.open(os.path.join(src, name)).convert('RGB')); bg = bgm(a); removed = 0
    for row in B[name]:
        for (x, y, w, h) in row:
            sub = ~bg[y:y + h, x:x + w]
            lab, n = ndimage.label(sub)
            if n < 2: continue
            sizes = ndimage.sum(sub, lab, range(1, n + 1)); main = int(np.argmax(sizes)) + 1
            for i in range(1, n + 1):
                if i == main: continue
                m = lab == i; px = a[y:y + h, x:x + w][m].astype(int)
                yellow = ((px[:, 0] > 170) & (px[:, 1] > 150) & (px[:, 2] < 140)).mean() if len(px) else 0
                if yellow > 0.4: a[y:y + h, x:x + w][m] = (255, 0, 255); removed += 1
    # the podium under the waving athlete (race row 3, frames 5-8): cut at the top of the podium
    if name == 'p9-poses-race.png':
        for fr in B[name][2][4:]:
            x, y, w, h = fr; sub = ~bg[y:y + h, x:x + w]; widths = sub.sum(1)
            body = np.median(widths[: h // 2]); top = next(i for i in range(h // 2, h) if widths[i] > 1.8 * body)
            cuts[tuple(fr)] = top; fr[3] = top - 1
    Image.fromarray(a).save(os.path.join(dst, name))
    print(name, 'removed marks:', removed)
for name in B:
    if not os.path.exists(os.path.join(dst, name)): Image.open(os.path.join(src, name)).save(os.path.join(dst, name))
def trim(b, f=0.07):  # floor tiles: leave the drawn outline out, so tiles join without a grid
    x, y, w, h = b; dx, dy = round(w * f), round(h * f); return [x + dx, y + dy, w - 2 * dx, h - 2 * dy]
def art(i, w, h, stretch=False): return dict(id=i, w=w, h=h, type='art', **({'fit': 'stretch'} if stretch else {}))
def floor(i): return art(i, 16, 16, True)
SHEETS = {
 'p9-buildings.png': [[art('town.arena', 128, 96, True), art('town.aquatic', 128, 80, True), art('town.tennis', 96, 80, True), art('town.bballcourt', 64, 64, True)]],
 'p9-arena.png': [[floor(f'pub.floor.{k}') for k in ['courtwood', 'woodline', 'woodline_o', 'badminton', 'badmintonline', 'arenaside']],
                  [art('pub.hoop_l', 16, 32), art('pub.hoop_r', 16, 32), art('pub.bkey', 48, 48, True), art('pub.arena_circle', 48, 48, True)],
                  [art('pub.badminton_net', 16, 48), art('pub.pingpong_table', 32, 16), art('pub.arena_scoreboard', 48, 32), art('pub.arena_seats', 48, 16)],
                  [art('pub.arena_bench', 32, 16), art('pub.bball_rack', 16, 16), art('pub.racket_table', 16, 16), art('pub.pingpong_basket', 16, 16), art('pub.arena_cooler', 16, 16)]],
 'p9-pool.png': [[floor(f'pub.floor.{k}') for k in ['water', 'waterrope', 'waterlane', 'pooledge', 'poolcorner', 'deck']],
                 [art('pub.start_block', 16, 16), art('pub.lifeguard_chair', 16, 32), art('pub.pool_ladder', 16, 16), art('pub.pool_seats', 48, 16), art('pub.lap_clock', 16, 16)],
                 [art('pub.kickboards', 16, 16), art('pub.towel_bench', 32, 16), art('pub.flag_line', 48, 16)]],
 'p9-tennis.png': [[floor(f'pub.floor.{k}') for k in ['hardcourt', 'hardcourtline', 'hardgreen', 'hardgreenline']],
                   [art('pub.tennis_net', 16, 64), art('pub.umpire_chair', 16, 32), art('pub.ball_machine', 16, 16), art('pub.tennis_bench', 32, 16)]],
 'p9-props.png': [[art('pub.winners_podium', 48, 16), art('pub.medal_gold', 16, 16), art('pub.medal_silver', 16, 16), art('pub.medal_bronze', 16, 16), art('pub.trophy_cabinet', 32, 32)],
                  [art('pub.finish_arch', 48, 32), floor('pub.floor.startline'), art('pub.hurdle', 16, 16), art('pub.water_station', 32, 16)],
                  [art('pub.physio_table', 32, 16), art('pub.first_aid', 16, 16), art('pub.tactics_board', 16, 16), art('pub.basketball', 6, 6)],
                  [art('pub.shuttlecock', 6, 6), art('pub.tennisball', 6, 6), art('pub.pingpongball', 5, 5)]],
}
POSES = {
 'p9-poses-ball.png': (24, [['dribble', 'bball'], ['shoot', 'smash'], ['tserve', 'pingpong']], 'adult'),
 'p9-poses-race.png': (24, [['sprint', 'jog'], ['warmup', 'coach'], ['referee', 'podium'], ['injured', 'swim']], 'adult'),
 'p9-poses-kids.png': (20, [['dribble', 'bball'], ['smash', 'sprint'], ['swim']], 'child'),
}
man = {'batch': 'P9', 'fit': 'box', 'colours': 'own', 'sheets': [], 'keep': ["#F08418", "#C8641E", "#FCA028", "#A04A1E", "#CCB49C", "#E4CCB4", "#CCCCCC", "#8C7058", "#5C4430", "#FC840C", "#FC6C0C", "#E46C24", "#CC540C", "#FC9C0C", "#CC8454", "#B46C54", "#9C846C", "#6C543C"]}  # keep: ball, racket and bench colours on people (never repainted)
for f, rows in SHEETS.items():
    boxes = B[f]
    assert [len(r) for r in rows] == [len(r) for r in boxes], (f, [len(r) for r in rows], [len(r) for r in boxes])
    flat = []
    for rspec, rbox in zip(rows, boxes):
        for s, b in zip(rspec, rbox): flat.append(trim(b) if s['id'].startswith('pub.floor.') else b)
    man['sheets'].append({'file': f, 'rows': rows, 'boxes': flat})
for f, (H, rows, g) in POSES.items():
    spec, flat = [], []
    for poses, rbox in zip(rows, B[f]):
        rspec = []
        for pi, pose in enumerate(poses):
            frames = rbox[pi * 4:(pi + 1) * 4]
            if pose == 'swim':
                tw = 32 if g == 'adult' else 24; sc = max(b[2] for b in frames) / tw
            else: sc = max(b[3] for b in frames) / H
            for fi, b in enumerate(frames):
                rspec.append({'id': f'person.{g}.{pose}.{fi}', 'w': max(4, round(b[2] / sc)), 'h': max(4, round(b[3] / sc)), 'type': 'mask', 'fit': 'stretch'}); flat.append(b)
        spec.append(rspec)
    man['sheets'].append({'file': f, 'rows': spec, 'boxes': flat})
json.dump(man, open(OUT, 'w', encoding='utf-8'), indent=1)
print('manifest:', sum(len(r) for s in man['sheets'] for r in s['rows']), 'pieces; podium cuts', list(cuts.values()))
