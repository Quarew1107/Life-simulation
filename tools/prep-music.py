"""Prepare the Gemini music tracks for the game (audio upgrade, step 3).

Reads the owner's downloads in "Sound effects new/" and writes the finished tracks into "Sound effects/" under the
names js/ui/audio.js expects. Needs ffmpeg.
- Loop tracks: the fade-out at the end is cut off, and the last few seconds are crossfaded into the opening, so
  the loop has no gap or jump. Levelled to LOOP_DB (average loudness).
- Festival cues (played once): silence at the end cut, a short fade-out, levelled to CUE_DB.
Run:  python tools/prep-music.py
"""
import os, re, subprocess, sys, statistics

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, DST = os.path.join(ROOT, 'Sound effects new'), os.path.join(ROOT, 'Sound effects')
LOOP_DB, CUE_DB, XFADE = -20.0, -17.0, 3.0
LOOPS = ['setup-screen theme', 'calm daytime', 'Night city', 'upbeat “boom” track', 'melancholy “recession” track', 'end-of-run report theme']
CUES = ['Hari Raya festival cue', 'Chinese New Year festival cue', 'Deepavali festival cue', 'christmas festival cue']


def ff(*args):
    return subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', *args], capture_output=True, text=True, encoding='utf-8', errors='replace').stderr


def find(name):  # the download may differ in capital letters (Christmas / christmas)
    for f in os.listdir(SRC):
        if f.lower() == name.lower() + '.mp3': return os.path.join(SRC, f)
    sys.exit(f'missing: {name}.mp3 in {SRC}')


def rms_steps(path, step=0.1):  # loudness every 0.1 s
    out = ff('-i', path, '-af', f'asetnsamples={int(44100 * step)},astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level', '-f', 'null', '-')
    return [float(v) if v not in ('-inf', 'inf') else -120.0 for v in re.findall(r'RMS_level=([-0-9.inf]+)', out)], step


def mean_db(path):
    return float(re.search(r'mean_volume: ([-0-9.]+) dB', ff('-i', path, '-af', 'volumedetect', '-f', 'null', '-')).group(1))


def end_cut(path, drop):
    """Where the ending fade-out (or silence) starts: the last moment still within `drop` dB of the track's usual level."""
    lv, step = rms_steps(path)
    body = statistics.median(lv)
    i = len(lv) - 1
    while i > 0 and lv[i] < body - drop: i -= 1
    return (i + 1) * step, len(lv) * step


def render(path, filt, out, target):
    tmp = out + '.tmp.wav'
    ff('-y', '-i', path, '-filter_complex', filt, '-ar', '44100', tmp)
    gain = target - mean_db(tmp)
    ff('-y', '-i', tmp, '-af', f'volume={gain:.2f}dB,alimiter=limit=0.97:level=false', '-c:a', 'libmp3lame', '-q:a', '2', out)
    os.remove(tmp)
    return gain


for name in LOOPS:
    src = find(name)
    cut, total = end_cut(src, 8)
    filt = (f'[0:a]atrim=start={XFADE}:end={cut:.2f},asetpts=PTS-STARTPTS[a];'
            f'[0:a]atrim=start=0:end={XFADE},asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d={XFADE}:c1=tri:c2=tri')
    g = render(src, filt, os.path.join(DST, name + '.mp3'), LOOP_DB)
    print(f'loop  {name}: {total:.1f}s -> {cut - XFADE:.1f}s (fade-out cut at {cut:.1f}s), gain {g:+.1f} dB')

for name in CUES:
    src = find(name)
    cut, total = end_cut(src, 30)
    filt = f'[0:a]atrim=start=0:end={cut:.2f},afade=t=in:d=0.05,afade=t=out:st={max(0, cut - 1.5):.2f}:d=1.5'
    g = render(src, filt, os.path.join(DST, name + '.mp3'), CUE_DB)
    print(f'cue   {name}: {total:.1f}s -> {cut:.1f}s, gain {g:+.1f} dB')
