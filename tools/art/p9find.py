import sys, glob, os, json
import numpy as np
from PIL import Image
from scipy import ndimage
D = sys.argv[1]
def bg(a):
    r, g, b = (a[..., i].astype(int) for i in range(3))
    return (r - g > 70) & (b - g > 70) & (np.abs(r - b) < 80)
out = {}
for f in sorted(glob.glob(D + '/*.png')):
    a = np.array(Image.open(f).convert('RGB'))
    solid = ~bg(a)
    grow = 14 if 'poses' in f else 6
    lab, n = ndimage.label(ndimage.binary_dilation(solid, iterations=grow))
    boxes = []
    for sl in ndimage.find_objects(lab):
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        sub = solid[y0:y1, x0:x1]
        if sub.sum() < 300: continue
        ys, xs = np.nonzero(sub)
        boxes.append([int(x0 + xs.min()), int(y0 + ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)])
    # rows: cluster by vertical centre
    boxes.sort(key=lambda b: b[1] + b[3] / 2)
    rows = []
    for b in boxes:
        c = b[1] + b[3] / 2
        if rows and abs(c - rows[-1][0]) < 0.45 * max(b[3], rows[-1][1]): rows[-1][2].append(b); rows[-1][0] = (rows[-1][0] + c) / 2
        else: rows.append([c, b[3], [b]])
    out[os.path.basename(f)] = [sorted(r[2], key=lambda b: b[0]) for r in rows]
    print(os.path.basename(f), [len(r[2]) for r in rows])
json.dump(out, open(sys.argv[2], 'w'), indent=0)
