"""PL-16 (Dec 2026): build the website copy of the game in dist/ (no Vite, no Node; the game's own files are not changed).

Usage:  python tools/build-site.py [--no-music]      (from the project folder)
        --no-music   copy the music as it is instead of making web-sized copies (needs ffmpeg otherwise)

What goes into dist/ (only what a player needs, all of it tracked in git):
- index.html and every script and stylesheet it lists, the other languages (js/i18n/, loaded when a player switches),
  the fonts (assets/fonts/), the sounds (Sound effects/) and LICENSE.
- The art packs (assets/art/art-*.js) keep their frames, but their picture moves out into a real .png file next to
  them (the text copy inside the script is a third bigger and is not cached separately).
- The music (.mp3) is re-encoded at 128 kbit/s (ffmpeg); the short .wav sounds are copied as they are.
- Every script and stylesheet gets a version tag (?v=<git commit>), also the language files the game loads later,
  so returning players get the new files instead of old cached copies.

Safety: the build stops if anything private or not meant for players would be copied (Idea/, "Prompt for later.txt",
docs, tests, tools, git files), if a copied file is not tracked in git, or if a file looks like it holds a secret.
It ends with a size report: what a first visit downloads (compressed, as a web server sends it) and the largest files.
dist/ is not committed (see .gitignore); docs/WEBSITE.md explains how to publish it.
"""
import base64, gzip, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
MUSIC = '--no-music' not in sys.argv
FORBIDDEN = re.compile(r'^(Idea/|docs/|tools/|translations/|\.git|\.claude/|dist/)|Prompt for later|tests?\.(html|js)$|(^|/)tests/', re.I)
SECRET = re.compile(r'(api[_-]?key|secret[_-]?key|access[_-]?token|BEGIN [A-Z ]*PRIVATE KEY|password\s*[:=]\s*["\'][^"\']{6,})', re.I)


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout


def stop(msg):
    print('BUILD STOPPED:', msg)
    sys.exit(1)


tracked = set(git('ls-files', '-z').split('\0'))
version = git('rev-parse', '--short', 'HEAD').strip() + ('-dirty' if git('status', '--porcelain', '--untracked-files=no').strip() else '')

# 1. The list of files: what index.html loads, plus what the game loads later.
index = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
files = ['index.html'] + re.findall(r'<script src="([^"]+)"', index) + re.findall(r'<link rel="stylesheet" href="([^"]+)"', index)
if any(re.match(r'https?:', f) for f in files): stop('index.html loads something from another site: ' + ', '.join(f for f in files if re.match(r'https?:', f)))
files += sorted(f for f in tracked if f.startswith('js/i18n/') and f.endswith('.js'))
files += sorted(f for f in tracked if f.startswith('assets/fonts/'))
files += sorted(f for f in tracked if f.startswith('Sound effects/'))
files += ['LICENSE']
files = list(dict.fromkeys(files))  # (in order, once each)
for f in files:
    if FORBIDDEN.search(f): stop(f'{f} is not meant for players')
    if f not in tracked: stop(f'{f} is not tracked in git (commit it first, or it may be a private file)')

# 2. Copy, with the changes for the web.
if os.path.isdir(DIST): shutil.rmtree(DIST)
ffmpeg = shutil.which('ffmpeg') if MUSIC else None
if MUSIC and not ffmpeg: stop('ffmpeg was not found (install it, or build with --no-music)')
out = []
for f in files:
    src, dst = os.path.join(ROOT, f), os.path.join(DIST, f)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if f.startswith('assets/art/art-') and f.endswith('.js'):
        s = open(src, encoding='utf-8').read()
        m = re.search(r"src: 'data:image/png;base64,([A-Za-z0-9+/=]+)'", s)
        if not m: stop(f'{f}: no picture found')
        png = f[:-3] + '.png'
        open(os.path.join(DIST, png), 'wb').write(base64.b64decode(m.group(1)))
        s = s[:m.start()] + f"src: '{png}?v={version}'" + s[m.end():]
        open(dst, 'w', encoding='utf-8', newline='').write(s)
        out += [f, png]
        continue
    if MUSIC and f.endswith('.mp3'):
        r = subprocess.run([ffmpeg, '-v', 'error', '-y', '-i', src, '-codec:a', 'libmp3lame', '-b:a', '128k', '-map_metadata', '-1', dst], capture_output=True, text=True)
        if r.returncode or not os.path.exists(dst): stop(f'ffmpeg failed on {f}: {r.stderr[:300]}')
        if os.path.getsize(dst) >= os.path.getsize(src): shutil.copyfile(src, dst)  # (already small: keep the original)
        out.append(f)
        continue
    shutil.copyfile(src, dst)
    out.append(f)


def rewrite(f, pairs):
    p = os.path.join(DIST, f)
    s = open(p, encoding='utf-8', newline='').read()
    for a, b in pairs:
        if s.count(a) != 1: stop(f'{f}: expected "{a[:60]}" once, found {s.count(a)}')
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8', newline='').write(s)


# 3. Version tags: the page's scripts and stylesheets, the fonts' stylesheet, and the languages loaded later.
s = open(os.path.join(DIST, 'index.html'), encoding='utf-8', newline='').read()
s = re.sub(r'(<script src="|<link rel="stylesheet" href=")([^"]+)"', lambda m: f'{m.group(1)}{m.group(2)}?v={version}"', s)
open(os.path.join(DIST, 'index.html'), 'w', encoding='utf-8', newline='').write(s)
rewrite('js/core/i18n.js', [("s.src = `js/i18n/${code}.js`;", f"s.src = `js/i18n/${{code}}.js?v={version}`;"),
                            ("more(`js/i18n/${code}-sentences.js`, () => more(`js/i18n/${code}-moments.js`, finish));",
                             f"more(`js/i18n/${{code}}-sentences.js?v={version}`, () => more(`js/i18n/${{code}}-moments.js?v={version}`, finish));")])
fc = open(os.path.join(DIST, 'assets/fonts/fonts.css'), encoding='utf-8').read()
open(os.path.join(DIST, 'assets/fonts/fonts.css'), 'w', encoding='utf-8').write(re.sub(r"url\(([^)]+\.woff2)\)", lambda m: f'url({m.group(1)}?v={version})', fc))

# 4. Checks on what was written: nothing extra, no secrets.
written = sorted(os.path.relpath(os.path.join(d, n), DIST).replace(os.sep, '/') for d, _, ns in os.walk(DIST) for n in ns)
extra = set(written) - set(out)
if extra: stop('unexpected files in dist: ' + ', '.join(sorted(extra)))
for f in written:
    if f.endswith(('.js', '.html', '.css', '.txt')) or f == 'LICENSE':
        hit = SECRET.search(open(os.path.join(DIST, f), encoding='utf-8', errors='replace').read())
        if hit: stop(f'{f} may hold a secret: "{hit.group(0)[:40]}"')

# 5. Size report.
size = lambda f: os.path.getsize(os.path.join(DIST, f))
gz = lambda f: len(gzip.compress(open(os.path.join(DIST, f), 'rb').read(), 9)) if f.endswith(('.js', '.html', '.css', '.txt')) else size(f)
first = ['index.html'] + [f for f in out if f in re.findall(r'(?:src|href)="([^"?]+)', s)] + [f for f in out if f.startswith('assets/art/') and f.endswith('.png')] + [f for f in out if f.startswith('assets/fonts/') and f.endswith('.woff2') and 'latin-ext' not in f]  # (browsers fetch latin-ext only for letters that need it)
first = list(dict.fromkeys(first))
mb = lambda n: f'{n / 1e6:.1f} MB'
src_sound = sum(os.path.getsize(os.path.join(ROOT, f)) for f in files if f.startswith('Sound effects/'))
print(f'dist/ built (version {version}): {len(written)} files, {mb(sum(map(size, written)))} in all')
print(f'  first visit: {len(first)} files, {mb(sum(map(size, first)))} ({mb(sum(map(gz, first)))} as a web server sends it, compressed)')
print(f'  later, only when needed: other languages {mb(sum(size(f) for f in written if f.startswith("js/i18n/") and f not in first))}, '
      f'sounds {mb(sum(size(f) for f in written if f.startswith("Sound effects/")))} (was {mb(src_sound)})')
print('  largest files: ' + ', '.join(f'{f} {mb(size(f))}' for f in sorted(written, key=size, reverse=True)[:4]))
