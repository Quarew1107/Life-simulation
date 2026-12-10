"""Readability check for the colour themes (css/themes.css, Dec 2026; developer tool).

  python tools/contrast-check.py

For every theme, every text colour against every surface it is shown on must reach the WCAG AA ratio for normal text
(4.5:1). Prints each pair below it, then OK or the count. Colour-blind mode is checked on top of Dusk and Daylight.
"""
import pathlib, re, sys

CSS = (pathlib.Path(__file__).resolve().parent.parent / 'css' / 'themes.css').read_text(encoding='utf-8')
PAIRS = [  # (text token, surface token)
    *[(t, s) for t in ('text', 'muted', 'soft') for s in ('bg', 'panel', 'panel-2', 'raised', 'raised-2', 'bar', 'rail-btn')],
    ('gold-tx', 'gold-bg'), ('gold-tx', 'gold-bg2'), ('on-accent', 'gold'), ('bad-tx', 'bad-bg'), ('good-tx', 'good-bg'), ('paper-tx', 'paper'),
    ('gold-text', 'panel-2'), ('gold-text', 'panel'), ('text', 'well'), ('chart-text', 'panel-2'),
]


def block(selector):
    m = re.search(re.escape(selector) + r'\s*\{([^}]*)\}', CSS)
    return dict(re.findall(r'--([a-z0-9-]+):\s*(#[0-9a-fA-F]{3,6})', m.group(1))) if m else {}


def lum(hexc):
    h = hexc.lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


base = block(':root')
themes = {'dusk': base}
for t in ('daylight', 'kampung', 'pasar', 'contrast'):
    themes[t] = {**base, **block(f'html[data-theme="{t}"]')}
cb = block('html[data-cb="on"]')
themes['dusk + colour-blind'] = {**base, **cb}
themes['daylight + colour-blind'] = {**themes['daylight'], **cb, **block('html[data-cb="on"][data-theme="daylight"]')}
bad = 0
for name, tok in themes.items():
    low = [(t, s, ratio(tok[t], tok[s])) for t, s in PAIRS if t in tok and s in tok and ratio(tok[t], tok[s]) < 4.5]
    print(f"{name:26} {'OK' if not low else f'{len(low)} below 4.5:1'}")
    for t, s, r in low:
        print(f"    --{t} on --{s}: {r:.2f}")
    bad += len(low)
sys.exit(1 if bad else 0)
