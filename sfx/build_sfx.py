#!/usr/bin/env python3
"""Deterministic SFX bed builder for the cartoon-3d Reddit stories.

Places REAL recorded samples (no synthesis) on shot frames from a design JSON,
levels them relative to the voice track, ducks under dialogue, writes a
stereo 48 kHz SFX wav exactly as long as the voice, plus a cue CSV.

usage: build_sfx.py design_storyN.json
Levels (dBFS, relative to the raw voice file whose peaks sit ~0 dBFS, speech RMS ~-17):
  cue "peak": target sample peak in dBFS  (-18..-24 => 18-24 dB under voice peaks)
  bed "rms":  target RMS in dBFS for the bed segment (ambience ~-46, room tones ~-50)
"""
import json, sys, csv, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

SR = 48000
ROOT = os.path.dirname(os.path.abspath(__file__))
P = os.path.abspath(os.path.join(ROOT, '..', '..'))
LIBS = {'raw': os.path.join(ROOT, 'raw'), 'ep03': os.path.join(P, 'ep03', 'sfx')}

_cache = {}
def load(name):
    if name in _cache: return _cache[name]
    lib, fn = name.split(':')
    fp = os.path.join(LIBS[lib], fn + '.wav')
    if not os.path.exists(fp): fp = fp[:-4] + '.flac'  # the library is stored as FLAC
    x, sr = sf.read(fp, always_2d=True)
    if sr != SR:
        raise SystemExit(f'{name}: expected {SR} Hz, got {sr}')
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    x = x[:, :2].astype(np.float64)
    _cache[name] = x
    return x

def filt(x, lp=None, hp=None):
    if lp: x = sosfilt(butter(2, lp, 'low', fs=SR, output='sos'), x, axis=0)
    if hp: x = sosfilt(butter(2, hp, 'high', fs=SR, output='sos'), x, axis=0)
    return x

def fades(x, fi, fo):
    n = len(x); a = int(fi * SR); b = int(fo * SR)
    if a: x[:min(a, n)] *= np.linspace(0, 1, min(a, n))[:, None]
    if b: x[-min(b, n):] *= np.linspace(1, 0, min(b, n))[:, None]
    return x

def soft_limit(x, ceiling):
    """Look-ahead gain riding (no synthesis): pulls isolated transients in a bed down to ceiling."""
    from scipy.ndimage import maximum_filter1d, minimum_filter1d, uniform_filter1d
    env = maximum_filter1d(np.abs(x).max(1), int(0.02 * SR))
    g = np.minimum(1.0, ceiling / np.maximum(env, 1e-9))
    g = minimum_filter1d(g, int(0.06 * SR))
    g = uniform_filter1d(g, int(0.04 * SR))
    return x * g[:, None]

def seg(name, start, dur, loop=True):
    x = load(name); n = int(dur * SR); s = int(start * SR) % len(x)
    if not loop:
        return x[s:s + n].copy()
    out = np.zeros((n, 2)); pos = 0; xf = int(0.5 * SR)
    while pos < n:
        chunk = x[s:].copy(); s = 0
        if pos > 0:  # crossfade loop seam
            k = min(xf, len(chunk), n - pos)
            out[pos - k:pos] *= np.linspace(1, 0, k)[:, None]
            chunk[:k] *= np.linspace(0, 1, k)[:, None]
            pos -= k
        m = min(len(chunk), n - pos)
        out[pos:pos + m] += chunk[:m]; pos += m
    return out

def main(design_path):
    D = json.load(open(design_path))
    fps = D['fps']
    v, vsr = sf.read(D['voice'], always_2d=True)
    v = v.mean(1)
    N = int(round(len(v) / vsr * SR))
    # voice activity envelope at 48k for ducking
    w = int(vsr * 0.03); n = len(v) // w
    e = np.sqrt((v[:n * w].reshape(n, w) ** 2).mean(1))
    act = (20 * np.log10(e + 1e-9) > -38).astype(float)
    act = np.convolve(act, np.ones(9) / 9, 'same')          # ~0.27 s smoothing (attack/release)
    act = np.clip(act * 1.5, 0, 1)
    t_env = np.arange(n) * w / vsr
    act48 = np.interp(np.arange(N) / SR, t_env, act)

    beds = np.zeros((N, 2)); cues = np.zeros((N, 2)); rows = []
    for b in D['beds']:
        a = b['a'] / fps; z = b['b'] / fps
        fi = b.get('fi', 0.35); fo = b.get('fo', 0.35)
        a0 = max(0, a - fi / 2); z0 = min(N / SR, z + fo / 2)
        x = seg(b['s'], b.get('src', 0), z0 - a0)
        x = filt(x, b.get('lp'), b.get('hp'))
        r = np.sqrt((x ** 2).mean()) + 1e-12
        x *= 10 ** (b['rms'] / 20) / r
        x = soft_limit(x, 10 ** ((b['rms'] + 12) / 20))
        x = fades(x, fi, fo)
        i = int(a0 * SR); beds[i:i + len(x)] += x[:N - i]
        rows.append(['bed', b['a'], b['b'], f"{a:.2f}", f"{z:.2f}", b['s'], b.get('src', 0), f"rms {b['rms']}", b.get('note', '')])
    for c in D['cues']:
        x = seg(c['s'], c.get('src', 0), c.get('dur', 2.0), loop=c.get('loop', False))
        x = filt(x, c.get('lp'), c.get('hp'))
        x = fades(x, c.get('fi', 0.005), c.get('fo', 0.08))
        pk = np.abs(x).max() + 1e-12
        x *= 10 ** (c['peak'] / 20) / pk
        t = c['f'] / fps - c.get('lead', 0.0)   # lead = time from segment start to the hit
        i = max(0, int(t * SR)); m = min(len(x), N - i)
        cues[i:i + m] += x[:m]
        rows.append(['cue', c['f'], '', f"{c['f']/fps:.2f}", '', c['s'], c.get('src', 0), f"peak {c['peak']}", c.get('note', '')])
    duck_bed = 10 ** (-D.get('duck_bed_db', 4) * act48 / 20)
    duck_cue = 10 ** (-D.get('duck_cue_db', 2) * act48 / 20)
    out = beds * duck_bed[:, None] + cues * duck_cue[:, None]
    out = fades(out, 0.05, 0.6)
    pk = np.abs(out).max()
    if pk > 0.5: out *= 0.5 / pk
    sf.write(D['out_wav'], out.astype(np.float32), SR, subtype='PCM_24')
    with open(D['out_csv'], 'w', newline='') as f:
        wr = csv.writer(f)
        wr.writerow(['kind', 'frame_a', 'frame_b', 'sec_a', 'sec_b', 'sample', 'src_offset_s', 'level_dbfs', 'note'])
        wr.writerows(rows)
    nb = sum(1 for r in rows if r[0] == 'bed'); nc = sum(1 for r in rows if r[0] == 'cue')
    print(f"{D['out_wav']}: {N/SR:.3f}s beds={nb} cues={nc} peak={20*np.log10(np.abs(out).max()+1e-12):.1f} dBFS "
          f"rms={20*np.log10(np.sqrt((out**2).mean())+1e-12):.1f} dBFS")

if __name__ == '__main__':
    main(sys.argv[1])
