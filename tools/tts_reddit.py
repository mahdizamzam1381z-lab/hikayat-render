#!/usr/bin/env python3
"""Reddit channel TTS: tagged story script -> one Gemini TTS call per line, FIXED voice per archetype (docs/reddit_cast.md).
usage: tts_reddit.py SCRIPT.txt OUTDIR [--from "## SECTION"] [--to "## SECTION"]
Speaker -> archetype from the script's '# Cast' header (HEROINE=Nora ...); NARRATOR = HEROINE.
Tone: archetype tone + the line's (cue) go in a leading [audio tag] (3.8 TTS has no systemInstruction).
Writes OUTDIR/raw_voice.wav (24 kHz mono) + OUTDIR/lines.json (start/end per line). Key: env GEMINI_API_KEY or Hark proxy."""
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
spk2arch = {'NARRATOR': 'HEROINE'}
for arch, name in re.findall(r'([A-Z]+)(?:-variant)?=([A-Za-z. ]+?)(?:\s*\(|\s*·|$)', txt.split('\n## ')[0]):
    spk2arch[name.strip().upper()] = arch
sec, lines, on = None, [], A('--from') is None
for ln in txt.splitlines():
    if ln.startswith('## '):
        if A('--from') and ln.strip() == A('--from'): on = True
        elif A('--to') and ln.strip() == A('--to'): on = False
        continue
    m = re.match(r'^([A-Z][A-Z .]+?):\s*(\((.*?)\))?\s*(.+)$', ln.strip())
    if on and m and m.group(1) in spk2arch: lines.append((m.group(1), m.group(3) or '', m.group(4)))
def tts(text, arch, cue):
    c = re.sub(r'pause (before|after)( \d*\.?\d+s?)?|voice from frame 1|emphasis "[^"]*"|hold [\d.]+s', '', cue or '')
    c = ', '.join(p.strip() for p in re.split(r'[;,]', c) if p.strip())
    tag = ', '.join(x for x in (tone[arch].split(',')[0].strip(), c) if x)
    # Gemini 3.8 TTS rejects systemInstruction and reads "Say ...:" prompts aloud; a leading [audio tag] steers tone silently.
    body = {"contents": [{"parts": [{"text": f"[{tag}] {text}"}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice[arch]}}}}}
    cmd = ['curl', '-sS', '--max-time', '120', '-H', 'Content-Type: application/json'] + (['-H', f'x-goog-api-key: {KEY}'] if KEY else []) + \
          ['-d', json.dumps(body), f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent']
    for attempt in range(5):
        d = json.loads(subprocess.run(cmd, capture_output=True, text=True).stdout or '{}')
        if 'candidates' in d:
            raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
            if raw[:4] == b'RIFF': raw = raw[44:]
            return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
        print('retry', attempt, str(d)[:300]); time.sleep(15 * (attempt + 1))
    raise SystemExit('TTS failed: ' + text[:40])
def pause(cue, key):
    m = re.search(key + r' (\d*\.?\d+)', cue or ''); return float(m.group(1)) if m else 0.0
SR = 24000; out, meta, t, prev = [], [], 0.0, None
for spk, cue, text in lines:
    arch = spk2arch[spk]
    gap = (0.3 if spk == prev else 0.45) + pause(cue, 'pause before') + (meta[-1]['pause_after'] if meta else 0)
    if out: out.append(np.zeros(int(gap * SR), np.float32)); t += gap
    x = tts(text, arch, cue); nz = np.where(np.abs(x) > 0.01)[0]
    x = x[max(0, nz[0] - 240):nz[-1] + 480] if len(nz) else x
    d = len(x) / SR; pa = 0.6 if 'pause after' in (cue or '') and not pause(cue, 'pause after') else pause(cue, 'pause after')
    meta.append({'spk': spk, 'arch': arch, 'voice': voice[arch], 'cue': cue, 'text': text, 'start': round(t, 3), 'end': round(t + d, 3), 'pause_after': pa})
    out.append(x); t += d; prev = spk; print(f'{t:6.1f}s {spk}({voice[arch]}): {text[:50]}')
os.makedirs(OUT, exist_ok=True); y = np.concatenate(out)
w = wave.open(os.path.join(OUT, 'raw_voice.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
json.dump(meta, open(os.path.join(OUT, 'lines.json'), 'w'), ensure_ascii=False, indent=1)
print('voice', round(len(y) / SR, 1), 's, lines', len(meta))
