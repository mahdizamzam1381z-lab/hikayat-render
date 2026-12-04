#!/usr/bin/env python3
"""Free-tier friendly TTS: one Gemini multi-speaker call per chunk of consecutive lines with <=2 distinct voices.
usage: tts_multi.py SCRIPT.txt OUTDIR --from "## SEC" [--to "## SEC"]
Reuses tts_reddit parsing rules: fixed voice per archetype (docs/reddit_cast.md), NARRATOR = HEROINE,
tone cue as a leading [audio tag] per line. Writes OUTDIR/chunk_NN.wav, raw_voice.wav, chunks.json."""
import os, re, sys, json, base64, subprocess, wave, time
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT, OUT = sys.argv[1], sys.argv[2]; args = sys.argv[3:]
A = lambda k: args[args.index(k) + 1] if k in args else None
KEY = os.environ.get('GEMINI_API_KEY'); MODEL = os.environ.get('TTS_MODEL', 'gemini-3.8-flash-tts')
voice, tone = {}, {}
for ln in open(os.path.join(ROOT, 'docs/reddit_cast.md'), encoding='utf-8'):
    c = [x.strip() for x in ln.split('|')]
    if len(c) > 5 and '**' in c[3]:
        arch = c[1].split()[0]; voice[arch] = c[3].split('**')[1]; tone[arch] = c[4]
txt = open(SCRIPT, encoding='utf-8').read()
spk2arch = {'NARRATOR': 'HEROINE'}; arch2name = {}
for arch, name in re.findall(r'([A-Z]+)(?:-variant)?=([A-Za-z. ]+?)(?:\s*\(|\s*·|$)', txt.split('\n## ')[0]):
    spk2arch[name.strip().upper()] = arch; arch2name.setdefault(arch, name.strip().split()[-1].replace('.', ''))
lines, on = [], A('--from') is None
for ln in txt.splitlines():
    if ln.startswith('## '):
        if A('--from') and ln.strip() == A('--from'): on = True
        elif A('--to') and ln.strip() == A('--to'): on = False
        continue
    m = re.match(r'^([A-Z][A-Z .]+?):\s*(\((.*?)\))?\s*(.+)$', ln.strip())
    if on and m and m.group(1) in spk2arch: lines.append((spk2arch[m.group(1)], m.group(3) or '', m.group(4)))
def tag(arch, cue):
    c = re.sub(r'pause (before|after)( \d*\.?\d+s?)?|voice from frame 1|emphasis "[^"]*"|hold [\d.]+s', '', cue)
    c = ', '.join(p.strip() for p in re.split(r'[;,]', c) if p.strip())
    return ', '.join(x for x in (tone[arch].split(',')[0].strip(), c) if x)
chunks, cur = [], []
for l in lines:
    if cur and len({x[0] for x in cur} | {l[0]}) > 2: chunks.append(cur); cur = []
    cur.append(l)
if cur: chunks.append(cur)
def call(chunk):
    archs = list(dict.fromkeys(x[0] for x in chunk))
    text = '\n'.join(f"{arch2name[a]}: [{tag(a, cue)}] {t.replace('(beat)', '...')}" for a, cue, t in chunk)
    if len(archs) == 1: sc = {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice[archs[0]]}}}; text = '\n'.join(f"[{tag(a, c)}] {t.replace('(beat)', '...')}" for a, c, t in chunk)
    else: sc = {"multiSpeakerVoiceConfig": {"speakerVoiceConfigs": [{"speaker": arch2name[a], "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice[a]}}} for a in archs]}}
    parts = [{"text": text}] if len(archs) == 1 else [{"text": f"[{tag(a, c)}] {t.replace('(beat)', '...')}", "speechMetadata": {"speaker": arch2name[a]}} for a, c, t in chunk]
    body = {"contents": [{"parts": parts}], "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": sc}}
    cmd = ['curl', '-sS', '--max-time', '180', '-H', 'Content-Type: application/json'] + (['-H', f'x-goog-api-key: {KEY}'] if KEY else []) + \
          ['-d', json.dumps(body), f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent']
    for attempt in range(4):   # free tier: 3 requests/min and 10/day per model; wait out the per-minute limit only
        d = json.loads(subprocess.run(cmd, capture_output=True, text=True).stdout or '{}')
        if 'candidates' in d or 'per day' in json.dumps(d): break
        print('wait 65s:', json.dumps(d)[:160], flush=True); time.sleep(65)
    if 'candidates' not in d: raise SystemExit('TTS failed: ' + json.dumps(d)[:400])
    raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
    if raw[:4] == b'RIFF': raw = raw[44:]
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768, text, archs
def tighten(x, mx=float(os.environ.get('MAX_GAP', '0.25'))):
    # cap internal silences at mx seconds (pace target 190-210 wpm, DIRECTING.md); no tempo change
    e = np.convolve(np.abs(x), np.ones(240) / 240, 'same') > 10 ** (-40 / 20); keep = np.ones(len(x), bool); i = 0; n = int(mx * SR)
    while i < len(x):
        if not e[i]:
            j = i
            while j < len(x) and not e[j]: j += 1
            if j - i > n: keep[i + n // 2:j - n // 2] = False
            i = j
        else: i += 1
    return x[keep]
SR = 24000; os.makedirs(OUT, exist_ok=True); out, meta = [], []
def wr(p, y):
    w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
for i, ch in enumerate(chunks):
    cp = os.path.join(OUT, f'chunk_{i:02d}.wav')
    if os.path.exists(cp):   # resume: reuse a chunk already generated (saves quota)
        w = wave.open(cp); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close()
        archs = list(dict.fromkeys(a for a, _, _ in ch)); text = '(reused)'
    else: x, text, archs = call(ch); x = tighten(x); wr(cp, x)
    meta.append({'chunk': i, 'voices': [voice[a] for a in archs], 'model': MODEL, 'sec': round(len(x) / SR, 2), 'prompt': text})
    out += [x, np.zeros(int(0.5 * SR), np.float32)]; print(i, [voice[a] for a in archs], round(len(x) / SR, 1), 's', flush=True)
wr(os.path.join(OUT, 'raw_voice.wav'), np.concatenate(out)); json.dump(meta, open(os.path.join(OUT, 'chunks.json'), 'w'), indent=1)
# 2026-12-01: owner approved the paced sample (gaps<=0.25s + atempo -> ~192 wpm). TEMPO=auto aims WPM_TARGET (200), clamped 1.0-1.2.
nw = sum(len(re.findall(r"[A-Za-z']+", t.replace('(beat)', ''))) for _, _, t in lines); raw = sum(len(x) for x in out) / SR
T = os.environ.get('TEMPO', 'auto'); T = f"{min(1.2, max(1.0, float(os.environ.get('WPM_TARGET', 200)) / (nw / raw * 60))):.3f}" if T == 'auto' else T
print('words', nw, 'raw wpm', round(nw / raw * 60), 'tempo', T)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', os.path.join(OUT, 'raw_voice.wav'), '-af', f'atempo={T}', os.path.join(OUT, 'voice_paced.wav')], check=True)
print('requests', len(chunks), 'total', round(sum(len(x) for x in out) / SR, 1), 's')
