"""New game audio (Dec 2026): make the game's short sound effects from pure tones, with no recordings or samples,
so the project owns them outright (see docs/AUDIO_PROMPTS.md).

Usage:  python tools/make-sfx.py [name ...]      (from the project folder; no names = all of them)
Writes 44.1 kHz 16-bit mono .wav files into "Sound effects new/" (nothing in "Sound effects/" is replaced).
Only the Python standard library is used. The same run always gives the same files (fixed random seed).
"""
import math, os, random, struct, sys, wave

RATE = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'Sound effects new')
TAU = 2 * math.pi


def silence(seconds):
    return [0.0] * int(seconds * RATE)


def mix(buf, part, at=0.0, gain=1.0):
    """Add part into buf starting at `at` seconds (buf grows if needed)."""
    i0 = int(at * RATE)
    if len(buf) < i0 + len(part): buf.extend([0.0] * (i0 + len(part) - len(buf)))
    for i, v in enumerate(part): buf[i0 + i] += v * gain
    return buf


def tone(freq, seconds, partials=((1, 1, 1),), attack=0.004):
    """A struck tone: partials are (frequency ratio, loudness, decay time in seconds)."""
    n, out = int(seconds * RATE), []
    for i in range(n):
        t = i / RATE
        v = sum(a * math.exp(-t / d) * math.sin(TAU * freq * r * t) for r, a, d in partials)
        out.append(v * min(1.0, t / attack))
    return out


def noise(seconds, decay, smooth=0.0, bright=False, seed=1):
    """Noise that dies away; smooth (0-0.99) makes it duller, bright keeps only the hiss."""
    rnd, out, lp, prev = random.Random(seed), [], 0.0, 0.0
    for i in range(int(seconds * RATE)):
        x = rnd.uniform(-1, 1)
        lp = lp * smooth + x * (1 - smooth)
        v = lp - prev if bright else lp
        prev = lp
        out.append(v * math.exp(-i / RATE / decay))
    return out


def room(buf, wet=0.18, size=1.0):
    """A small, soft echo (four blended comb filters), so the sounds don't feel dry."""
    tail = int(0.35 * size * RATE)
    dry = buf + [0.0] * tail
    out = dry[:]
    for ms, fb in ((29.7, 0.72), (37.1, 0.70), (41.1, 0.68), (43.7, 0.66)):
        d, line = int(ms * size * RATE / 1000), [0.0] * len(dry)
        for i in range(len(dry)):
            line[i] = dry[i] + (fb * line[i - d] if i >= d else 0.0)
        for i in range(len(dry)): out[i] += line[i] * wet / 4
    return out


def finish(buf, peak=0.85, fade=0.03):
    """Scale to a set loudness and fade the last moment out, so nothing clicks."""
    top = max(abs(v) for v in buf) or 1.0
    n, f = len(buf), int(fade * RATE)
    return [v / top * peak * (min(1.0, (n - i) / f) if f else 1.0) for i, v in enumerate(buf)]


def note(name):
    """'C5' -> its frequency in Hz (A4 = 440)."""
    pos = {'C': -9, 'D': -7, 'E': -5, 'F': -4, 'G': -2, 'A': 0, 'B': 2}[name[0]]
    sharp = 1 if '#' in name else 0
    return 440.0 * 2 ** ((pos + sharp + (int(name[-1]) - 4) * 12) / 12)


# A glockenspiel-like bell (its overtones are not whole multiples, which is what makes it ring like metal).
BELL = ((1, 1.0, 0.55), (2.76, 0.35, 0.22), (5.40, 0.15, 0.10), (8.93, 0.06, 0.05))
# A soft marimba-like wooden note.
MALLET = ((1, 1.0, 0.30), (3.93, 0.25, 0.06), (9.0, 0.05, 0.02))


def click():
    """A soft, short button tap (about 0.08 s)."""
    buf = mix(tone(1700, 0.08, ((1, 1.0, 0.006), (2.4, 0.3, 0.003)), attack=0.0005), tone(850, 0.08, ((1, 0.6, 0.012),), attack=0.001))
    return finish(mix(buf, noise(0.02, 0.003, smooth=0.3, bright=True, seed=3), gain=0.25), peak=0.6, fade=0.01)


def chime():
    """A milestone: two bright bell notes, rising (about 1.6 s)."""
    buf = silence(0.1)
    mix(buf, tone(note('E6'), 1.3, BELL), 0.0)
    mix(buf, tone(note('B6'), 1.4, BELL), 0.14, 0.9)
    return finish(room(buf, wet=0.22), peak=0.55)


def jingle():
    """Hired or promoted: a quick rising mallet run ending on a little chord (about 1.3 s)."""
    buf = silence(0.1)
    for k, n in enumerate(['C5', 'E5', 'G5']):
        mix(buf, tone(note(n), 0.45, MALLET), k * 0.095, 0.8)
    for n in ['C6', 'E5', 'G5']:
        mix(buf, tone(note(n), 0.9, ((1, 1.0, 0.45), (3.93, 0.2, 0.08), (9.0, 0.04, 0.02))), 0.30, 0.7)
    mix(buf, tone(note('C7'), 0.9, BELL), 0.30, 0.25)  # (a little sparkle on top)
    return finish(room(buf, wet=0.2), peak=0.5)


def cha_ching():
    """Money: a short mechanical clunk, then a bright till bell (about 1.2 s)."""
    buf = silence(0.05)
    mix(buf, noise(0.08, 0.018, smooth=0.85, seed=7), 0.0, 1.0)  # (the drawer: a dull thump)
    mix(buf, tone(95, 0.08, ((1, 1.0, 0.025),)), 0.0, 0.8)
    mix(buf, noise(0.05, 0.010, smooth=0.2, bright=True, seed=9), 0.035, 0.35)  # (a small rattle)
    ting = ((1, 1.0, 0.45), (1.51, 0.5, 0.30), (2.17, 0.3, 0.18), (2.93, 0.18, 0.10))
    mix(buf, tone(2350, 1.0, ting, attack=0.001), 0.09, 0.55)
    mix(buf, tone(3130, 0.9, ting, attack=0.001), 0.115, 0.35)
    return finish(room(buf, wet=0.15, size=0.8), peak=0.5)


SOUNDS = {
    'UI click': click,
    'milestone chime': chime,
    'hired or promoted jingle': jingle,
    'cha-ching': cha_ching,
}


def write(name, buf):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name + '.wav')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1.0, min(1.0, v)) * 32767)) for v in buf))
    return path


if __name__ == '__main__':
    pick = sys.argv[1:] or list(SOUNDS)
    for name in pick:
        if name not in SOUNDS: sys.exit(f'Unknown sound "{name}". Known: {", ".join(SOUNDS)}')
        buf = SOUNDS[name]()
        path = write(name, buf)
        print(f'{os.path.relpath(path, ROOT)}  {len(buf) / RATE:.2f} s  {os.path.getsize(path) // 1024} KB')
