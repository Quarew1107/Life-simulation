"""New game audio (Dec 2026): make the game's short sound effects from pure tones, with no recordings or samples,
so the project owns them outright (see docs/AUDIO_PROMPTS.md).

Usage:  python tools/make-sfx.py [name ...] [--install]   (from the project folder; no names = all 13 of them)
Writes 44.1 kHz 16-bit mono .wav files into "Sound effects new/", levelled to the old sounds' loudness. With --install
they also replace the game's files in "Sound effects/" (same names, so js/ui/audio.js needs no change; needs ffmpeg).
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


# ---------------- Step 3 (Dec 11 2026): the other nine effects, also made from tones and noise ----------------

def lowpass(buf, k):
    """A soft one-pole filter: k near 1 = darker."""
    out, y = [], 0.0
    for v in buf:
        y = y * k + v * (1 - k)
        out.append(y)
    return out


def voice(freq, seconds, harm=8, tilt=1.0, attack=0.03, release=0.08, vib=0.0, vib_rate=5.5, glide=0.0, odd=False):
    """A held, sung or blown note (brass, horn, reed): whole-number overtones, softer the higher they go
    (tilt), with a slow start and end, optional vibrato and a pitch glide (glide = semitones over the note)."""
    n, out, ph = int(seconds * RATE), [], 0.0
    amps = [(k, (1 / k ** tilt) * (0 if odd and k % 2 == 0 else 1)) for k in range(1, harm + 1)]
    for i in range(n):
        t = i / RATE
        f = freq * 2 ** ((glide * t / seconds) / 12) * (1 + vib * math.sin(TAU * vib_rate * t) * min(1.0, t / 0.25))
        ph += TAU * f / RATE
        v = sum(a * math.sin(k * ph) for k, a in amps)
        env = min(1.0, t / attack) * min(1.0, (seconds - t) / release)
        out.append(v * env)
    return out


# A church bell's partials: hum (an octave below), prime, minor third, fifth, nominal, with long decays.
CHURCH = ((0.5, 0.55, 2.6), (1, 1.0, 1.6), (1.19, 0.45, 1.1), (1.5, 0.30, 0.9), (2.0, 0.40, 0.7), (2.52, 0.18, 0.45), (3.0, 0.10, 0.3))
# A music box / celesta: clean, with a quick metallic tick at the start.
CELESTA = ((1, 1.0, 0.9), (2, 0.18, 0.35), (4.1, 0.08, 0.12), (6.8, 0.04, 0.05))


def fanfare():
    """Reaching the goal: a short brass fanfare (three pick-up notes, then a big major chord) with a cymbal swell
    and a bell sparkle on top (about 2.4 s)."""
    buf = silence(0.05)
    brass = lambda n, d, g=1.0: (lambda v: [x * g for x in v])(lowpass(voice(note(n), d, harm=10, tilt=1.15, attack=0.025, release=0.06, vib=0.004), 0.25))
    for k, n in enumerate(['G4', 'G4', 'G4']): mix(buf, brass(n, 0.12), 0.02 + k * 0.13, 0.8)
    for n, g in (('C4', 0.55), ('E4', 0.5), ('G4', 0.55), ('C5', 0.8)): mix(buf, brass(n, 1.55, g), 0.42)
    mix(buf, brass('E5', 1.25, 0.6), 0.72)
    mix(buf, brass('G5', 0.95, 0.55), 0.98)
    mix(buf, noise(1.6, 0.6, smooth=0.1, bright=True, seed=21), 0.40, 0.10)  # (a soft cymbal)
    mix(buf, tone(140, 0.4, ((1, 1.0, 0.12), (1.6, 0.3, 0.05))), 0.42, 0.6)  # (a timpani hit under the chord)
    mix(buf, tone(note('C7'), 1.0, BELL), 0.98, 0.18)
    mix(buf, tone(note('G7'), 0.9, BELL), 1.10, 0.12)
    return finish(room(buf, wet=0.22, size=1.2), peak=0.8)


def baby():
    """A baby is born: a little music-box lullaby phrase, soft and high (about 2.2 s)."""
    buf = silence(0.05)
    for k, (n, g) in enumerate((('E6', 0.9), ('G6', 0.8), ('C7', 1.0), ('B6', 0.7), ('G6', 0.8))):
        mix(buf, tone(note(n), 1.4, CELESTA, attack=0.002), k * 0.22, g)
    mix(buf, tone(note('C5'), 1.6, ((1, 1.0, 0.8), (2, 0.2, 0.3))), 0.0, 0.25)  # (a soft low note under it)
    mix(buf, tone(note('G5'), 1.4, ((1, 1.0, 0.7),)), 0.44, 0.15)
    return finish(room(buf, wet=0.25, size=1.1), peak=0.5)


def wedding():
    """Partners or a wedding: three church bells pealing down the scale, twice (about 2.6 s)."""
    buf = silence(0.05)
    for rnd in range(2):
        for k, n in enumerate(['C5', 'A4', 'F4']):
            mix(buf, tone(note(n), 1.8, CHURCH, attack=0.002), rnd * 0.66 + k * 0.22, 0.75 if rnd else 0.9)
    return finish(room(lowpass(buf, 0.15), wet=0.3, size=1.4), peak=0.75, fade=0.25)


def funeral():
    """A death: one low church bell tolling twice, dark and slow (about 4 s)."""
    buf = silence(0.05)
    dark = tuple((r, a * (0.6 if r > 1.6 else 1), d * 1.4) for r, a, d in CHURCH)
    mix(buf, tone(note('A3'), 2.4, dark, attack=0.003), 0.0, 1.0)
    mix(buf, tone(note('A3'), 2.4, dark, attack=0.003), 1.75, 0.85)
    return finish(room(lowpass(buf, 0.45), wet=0.35, size=1.6), peak=0.85, fade=0.4)


def graduation():
    """Graduating: a proud rising arpeggio on mallets and soft brass, ending on a held chord (about 2.4 s)."""
    buf = silence(0.05)
    for k, n in enumerate(['C5', 'E5', 'G5', 'C6']):
        mix(buf, tone(note(n), 0.6, MALLET), k * 0.12, 0.7)
    horn = lambda n, d, g: [x * g for x in lowpass(voice(note(n), d, harm=8, tilt=1.4, attack=0.06, release=0.3, vib=0.003), 0.35)]
    for n, g in (('F4', 0.45), ('A4', 0.4), ('C5', 0.45)): mix(buf, horn(n, 0.55, g), 0.50)
    for n, g in (('C4', 0.4), ('E4', 0.4), ('G4', 0.45), ('C5', 0.55)): mix(buf, horn(n, 1.35, g), 0.95)
    mix(buf, tone(note('E6'), 1.2, BELL), 0.95, 0.3)
    mix(buf, tone(note('C7'), 1.1, BELL), 1.07, 0.2)
    return finish(room(buf, wet=0.22, size=1.2), peak=0.75, fade=0.2)


def sad():
    """Bankruptcy, a crash or a scandal: a soft falling minor phrase on a muted horn over a low chord (about 2.4 s).
    Gentle, not comic."""
    buf = silence(0.05)
    horn = lambda n, d, g, gl=0.0: [x * g for x in lowpass(voice(note(n), d, harm=7, tilt=1.6, attack=0.05, release=0.18, vib=0.006, vib_rate=4.5, glide=gl), 0.55)]
    mix(buf, horn('B4', 0.45, 0.8), 0.0)
    mix(buf, horn('A4', 0.45, 0.8), 0.42)
    mix(buf, horn('F4', 1.5, 0.9, -0.4), 0.84)  # (sags a little as it fades)
    for n, g in (('D3', 0.35), ('A3', 0.25), ('F3', 0.25)): mix(buf, horn(n, 2.2, g), 0.05)
    return finish(room(buf, wet=0.25, size=1.3), peak=0.8, fade=0.3)


def train_horn():
    """A diesel train's horn as it comes into the station: a five-note chord (like the big horns on Malaysian and
    British trains), two blasts, then the rumble of the wheels fading (about 6 s; the game fades it at 4.5 s)."""
    chord = [note(n) for n in ('D#4', 'F#4', 'G#4', 'B4', 'D#5')]
    def blast(d):
        b = []
        for k, f in enumerate(chord):
            mix(b, voice(f * (1 + 0.002 * k), d, harm=9, tilt=0.9, attack=0.12, release=0.25, vib=0.0015, vib_rate=3 + k), 0.0, 0.22)
        return lowpass(b, 0.5)
    buf = silence(0.05)
    mix(buf, blast(0.9), 0.05, 1.0)
    mix(buf, blast(2.0), 1.2, 1.0)
    rumble = noise(5.5, 9.0, smooth=0.985, seed=31)  # (wheels on rails: a low rumble with a clack every ~0.45 s)
    for i in range(len(rumble)): rumble[i] *= min(1.0, i / RATE / 1.0) * max(0.0, 1 - i / RATE / 5.5)
    mix(buf, rumble, 0.3, 6.0)
    for k in range(11):
        t = 0.6 + k * 0.45
        mix(buf, noise(0.05, 0.012, smooth=0.6, seed=40 + k), t, 0.18 * max(0.1, 1 - k / 11))
        mix(buf, noise(0.05, 0.012, smooth=0.6, seed=60 + k), t + 0.09, 0.14 * max(0.1, 1 - k / 11))
    return finish(room(buf, wet=0.3, size=2.0), peak=0.85, fade=0.6)


def honk():
    """A car horn: two quick beeps on a two-tone horn (about 0.7 s)."""
    def beep(d):
        b = mix(voice(415, d, harm=12, tilt=0.8, attack=0.008, release=0.03), voice(500, d, harm=12, tilt=0.8, attack=0.008, release=0.03), 0.0, 0.9)
        return lowpass([math.tanh(2.2 * v / 4) for v in b], 0.3)  # (a little growl, then less buzz)
    buf = silence(0.02)
    mix(buf, beep(0.14), 0.0)
    mix(buf, beep(0.30), 0.22)
    return finish(room(buf, wet=0.12, size=0.7), peak=0.75, fade=0.04)


def fireworks():
    """Fireworks at a festival: three rockets whistle up, burst with a boom and crackle as they fall (about 6 s)."""
    buf = silence(0.05)
    rnd = random.Random(77)
    for k, t0 in enumerate((0.0, 1.6, 2.5)):
        up = 0.9 + 0.15 * k
        n, wh, ph = int(up * RATE), [], 0.0  # (the whistle: a thin rising tone with breath)
        hiss = noise(up, 10, smooth=0.0, bright=True, seed=90 + k)
        for i in range(n):
            t = i / RATE
            ph += TAU * (900 + 1400 * (t / up) ** 0.7) / RATE
            wh.append((0.35 * math.sin(ph) + 0.25 * hiss[i]) * min(1.0, t / 0.2) * (0.4 + 0.6 * t / up))
        mix(buf, wh, t0, 0.35)
        tb = t0 + up
        mix(buf, noise(1.6, 0.35, smooth=0.97, seed=100 + k), tb, 9.0)  # (the boom: a deep thud)
        mix(buf, tone(55 + 10 * k, 0.8, ((1, 1.0, 0.25),)), tb, 0.8)
        mix(buf, noise(0.25, 0.05, smooth=0.5, seed=110 + k), tb, 0.9)  # (the crack)
        for j in range(60):  # (crackle: tiny bright pops spreading out and fading)
            tc = tb + 0.15 + rnd.random() ** 1.6 * 1.8
            mix(buf, noise(0.012, 0.003, smooth=0.1, bright=True, seed=rnd.randint(0, 10 ** 6)), tc, 0.5 * (1 - (tc - tb) / 2.2))
    return finish(room(buf, wet=0.35, size=2.2), peak=0.9, fade=0.5)


SOUNDS = {
    'UI click': click,
    'milestone chime': chime,
    'hired or promoted jingle': jingle,
    'cha-ching': cha_ching,
    'goal fanfare': fanfare,
    'Baby bell': baby,
    'Wedding bell': wedding,
    'Funeral bell': funeral,
    'graduation': graduation,
    'sad tone for bankruptcies or crashes': sad,
    'train horn': train_horn,
    'car honk': honk,
    'fireworks': fireworks,
}


# Loudness: each new effect is levelled to about the old one's average loudness (measured with ffmpeg's volumedetect,
# in dB), so the volumes in js/ui/audio.js still suit them. A soft limiter keeps the loudest moments from clipping.
LEVEL = {'UI click': -28, 'milestone chime': -23, 'hired or promoted jingle': -26, 'cha-ching': -27, 'goal fanfare': -20,
         'Baby bell': -31, 'Wedding bell': -24, 'Funeral bell': -21, 'graduation': -25, 'sad tone for bankruptcies or crashes': -21,
         'train horn': -25, 'car honk': -22, 'fireworks': -23}
# The file each one replaces in "Sound effects/" (the names js/ui/audio.js plays).
GAME_FILE = {'UI click': 'UI click.wav', 'milestone chime': 'milestone chime.wav', 'hired or promoted jingle': 'hired or promoted jingle.wav',
             'cha-ching': 'cha-ching.mp3', 'goal fanfare': 'goal fanfare.wav', 'Baby bell': 'Baby bell.wav', 'Wedding bell': 'Wedding bell.wav',
             'Funeral bell': 'Funeral bell.mp3', 'graduation': 'graduation.mp3', 'sad tone for bankruptcies or crashes': 'sad tone for bankruptcies or crashes.mp3',
             'train horn': 'train horn.mp3', 'car honk': 'car honk.mp3', 'fireworks': 'fireworks.mp3'}


def level(buf, db):
    """Scale to an average loudness of `db` (RMS, dB of full scale); soften peaks above -1 dB."""
    def rms_db(b): return 10 * math.log10(sum(v * v for v in b) / len(b) + 1e-12)
    ceil, knee = 0.89, 0.6
    def limit(v):
        a = abs(v)
        return v if a <= knee else math.copysign(knee + (ceil - knee) * math.tanh((a - knee) / (ceil - knee)), v)
    for _ in range(4):  # (limiting lowers the average a little, so repeat)
        g = 10 ** ((db - rms_db(buf)) / 20)
        buf = [limit(v * g) for v in buf]
    return buf


def install(names):
    """Copy the levelled sounds into "Sound effects/" under the game's names (.mp3 through ffmpeg). The first time,
    the old files are kept in "Sound effects old/" (not on GitHub) for the sound board (tools/sound-board.html)."""
    import shutil, subprocess
    game, old = os.path.join(ROOT, 'Sound effects'), os.path.join(ROOT, 'Sound effects old')
    os.makedirs(old, exist_ok=True)
    for name in names:
        src, dst = os.path.join(OUT, name + '.wav'), os.path.join(game, GAME_FILE[name])
        if os.path.exists(dst) and not os.path.exists(os.path.join(old, GAME_FILE[name])): shutil.copy2(dst, os.path.join(old, GAME_FILE[name]))
        if dst.endswith('.mp3'): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-codec:a', 'libmp3lame', '-q:a', '2', dst], check=True)
        else: shutil.copy2(src, dst)
        print(f'installed {GAME_FILE[name]}  {os.path.getsize(dst) // 1024} KB')


def write(name, buf):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name + '.wav')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1.0, min(1.0, v)) * 32767)) for v in buf))
    return path


if __name__ == '__main__':
    args = sys.argv[1:]
    inst = '--install' in args
    pick = [a for a in args if a != '--install'] or list(SOUNDS)
    for name in pick:
        if name not in SOUNDS: sys.exit(f'Unknown sound "{name}". Known: {", ".join(SOUNDS)}')
        buf = level(SOUNDS[name](), LEVEL[name])
        path = write(name, buf)
        print(f'{os.path.relpath(path, ROOT)}  {len(buf) / RATE:.2f} s  {os.path.getsize(path) // 1024} KB')
    if inst: install(pick)
