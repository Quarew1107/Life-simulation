"""Measure a style-test scene picture (PNG or JPEG): is it isometric, evenly scaled, lit from the left, on clean magenta?

Usage:  python -I tools/art-check.py <picture, with or without its ending> [items per row, default 2,5]

The style test's order is assumed: kampung house, shophouse / rain tree, lamp, adult, girl, road. Edge colours are cleaned
by art-import.py first, and edges are measured on a slightly blurred copy, so JPEG smudging does not move the answer.
These are measurements, not a verdict: slabs, faces, charm and "one set" are judged by eye.
"""
import importlib.util, os, sys
import numpy as np
from scipy import ndimage

spec = importlib.util.spec_from_file_location('art_import', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'art-import.py'))
art = importlib.util.module_from_spec(spec); spec.loader.exec_module(art)
NAMES = ['kampung house', 'shophouse', 'rain tree', 'lamp', 'adult', 'girl', 'road']
WANT = [3, 4, 3.5, 2.2, 1, 0.7, None]  # heights in adults


def slopes(grey, solid):
    """The two main sloping edge directions, in degrees from level: (rising to the right, falling to the right)."""
    g = ndimage.gaussian_filter(grey, 2)
    gx, gy = ndimage.sobel(g, 1), ndimage.sobel(g, 0)
    m = np.hypot(gx, gy) * ndimage.binary_dilation(solid, iterations=3)
    m[m < m.max() * 0.08] = 0
    ang = (np.degrees(np.arctan2(gy, gx)) + 90 + 90) % 180 - 90  # direction of the edge itself
    out = []
    for lo, hi in ((-45, -12), (12, 45)):
        h, e = np.histogram(ang, bins=(hi - lo) * 4, range=(lo, hi), weights=m)
        h = ndimage.gaussian_filter1d(h, 2); k = int(h.argmax())
        a, b = max(0, k - 6), k + 7
        out.append(abs(float((h[a:b] * ((e[:-1] + e[1:]) / 2)[a:b]).sum() / max(h[a:b].sum(), 1e-9))))
    return out


def measure(path, rows=(2, 5)):
    im, bg, lossy = art.load_sheet(path)
    a = im.astype(float); grey = a @ [0.30, 0.59, 0.11]
    res = {'size': im.shape[1::-1], 'jpeg': lossy, 'background_spread': float(a[ndimage.binary_erosion(bg, iterations=8)].std(0).max()) if bg.any() else None}
    found = art.cut_bands(bg, [[0] * n for n in rows])
    if found is None: res['error'] = 'the items could not be separated as ' + ' + '.join(map(str, rows)); return res
    boxes = [b for r in found for b in r]
    res['items'] = []
    for i, (x0, y0, x1, y1) in enumerate(boxes):
        s = ~bg[y0:y1, x0:x1]; g = grey[y0:y1, x0:x1]
        it = {'name': NAMES[i] if len(boxes) == 7 else f'item {i + 1}', 'w': x1 - x0, 'h': y1 - y0}
        if len(boxes) == 7 and i in (0, 1, 6): it['slopes'] = slopes(grey[y0:y1, x0:x1], s)
        if len(boxes) == 7 and i in (0, 1):  # walls: the lower half, left of the near corner against right of it
            low = np.arange(s.shape[0]) >= s.shape[0] * 0.5
            foot = [np.where(c)[0].max() if c.any() else -1 for c in s.T]; k = int(np.median(np.where(np.array(foot) >= max(foot) - 3)[0]))
            L, R = s[low][:, :k], s[low][:, k:]
            if L.any() and R.any(): it['left'], it['right'] = float(g[low][:, :k][L].mean()), float(g[low][:, k:][R].mean())
        res['items'].append(it)
    if len(boxes) == 7:
        for it, w in zip(res['items'], WANT): it['adults'], it['want'] = it['h'] / res['items'][4]['h'], w
        res['road_ratio'] = res['items'][6]['w'] / res['items'][6]['h']
    return res


def main():
    folder, name = os.path.split(os.path.abspath(sys.argv[1]))
    rows = [int(n) for n in sys.argv[2].split(',')] if len(sys.argv) > 2 else (2, 5)
    r = measure(art.find_file(folder, name), rows)
    spread = r['background_spread']
    print(f"{name}: {r['size'][0]}x{r['size'][1]}, {'JPEG' if r['jpeg'] else 'not JPEG'}, background " + ('none found' if spread is None else f"{'flat' if spread < 6 else 'UNEVEN'} (spread {spread:.1f})"))
    if 'error' in r: print('  !!', r['error']); return
    for it in r['items']:
        line = f"  {it['name']:<14} {it['w']}x{it['h']}"
        if it.get('want'): line += f"  {it['adults']:.2f} adults tall (wanted about {it['want']})"
        if 'slopes' in it: line += '  slopes %.1f / %.1f degrees (wanted 26.6)' % tuple(it['slopes'])
        if 'left' in it: line += f"  walls left {it['left']:.0f}, right {it['right']:.0f} ({'lit from the left' if it['left'] > it['right'] + 5 else 'CHECK THE LIGHT'})"
        print(line)
    if 'road_ratio' in r: print(f"  road is {r['road_ratio']:.2f} times as wide as tall (wanted 2.00)")


if __name__ == '__main__': main()
