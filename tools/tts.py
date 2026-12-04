#!/usr/bin/env python3
"""Script -> voice with Gemini TTS, one call per line, so line timing (and who speaks) is exact.
usage: tts.py EPDIR   (reads EPDIR/script/script-ar.txt lines "[m:ss] SPEAKER: text" and docs/voice_cast.md)
writes EPDIR/voice/raw_voice.wav (24 kHz) and EPDIR/voice/aligned_lines.json (line start/end; words spread by length).
Key: env GEMINI_API_KEY (GitHub secret) or the Hark sandbox proxy."""
import os, re, sys, json, base64, subprocess, wave, time
import numpy as np
EP = sys.argv[1]; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEY = os.environ.get('GEMINI_API_KEY'); MODEL = os.environ.get('TTS_MODEL', 'gemini-3.8-flash-tts')
cast = {}
for ln in open(os.path.join(ROOT, 'docs/voice_cast.md'), encoding='utf-8'):
    c = [x.strip() for x in ln.split('|')]
    if len(c) > 4 and c[3] and c[1] not in ('Character', 'شخصیت', '---'): cast[c[1]] = c[3]
lines = []
for ln in open(os.path.join(EP, 'script/script-ar.txt'), encoding='utf-8'):
    m = re.match(r'^\[(\d+):(\d+)\]\s*([^:\[\]]{2,30}):\s*(.+)$', ln.strip())
    if m: lines.append((m.group(3).strip(), m.group(4).strip()))
    elif re.match(r'^\[\d+:\d+\]\s*S\d+', ln.strip()): lines.append(('#SCENE', ''))
def tts(text, voice):
    body = {"contents": [{"parts": [{"text": text}]}], "generationConfig": {"responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    cmd = ['curl', '-sS', '--max-time', '120', '-H', 'Content-Type: application/json'] + (['-H', f'x-goog-api-key: {KEY}'] if KEY else []) + \
          ['-d', json.dumps(body), f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent']
    for attempt in range(5):
        d = json.loads(subprocess.run(cmd, capture_output=True, text=True).stdout or '{}')
        if 'candidates' in d:
            raw = base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
            if raw[:4] == b'RIFF': raw = raw[44:]
            return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
        print('retry', attempt, str(d)[:200]); time.sleep(20 * (attempt + 1))
    raise SystemExit('TTS failed: ' + text[:40])
SR = 24000; out = []; al = []; t = 0.0; prev = None
for spk, text in lines:
    if spk == '#SCENE':
        if out: out.append(np.zeros(int(0.9 * SR), np.float32)); t += 0.9
        continue
    if out:
        gap = 0.35 if spk == prev else 0.5; out.append(np.zeros(int(gap * SR), np.float32)); t += gap
    x = tts(text, cast.get(spk, cast.get('الراوي', 'Charon')))
    nz = np.where(np.abs(x) > 0.01)[0]; x = x[max(0, nz[0] - 240):nz[-1] + 480] if len(nz) else x   # trim leading/trailing silence
    words = text.split(); L = np.array([max(1, len(w)) for w in words], float); c = np.concatenate([[0], np.cumsum(L) / L.sum()])
    d = len(x) / SR
    al.append({'spk': spk, 'text': text, 'start': t, 'end': t + d, 'words': [[w, t + d * c[i], t + d * c[i + 1]] for i, w in enumerate(words)]})
    out.append(x); t += d; prev = spk; print(f'{t:7.1f}s {spk}: {text[:40]}')
y = np.concatenate(out); os.makedirs(os.path.join(EP, 'voice'), exist_ok=True)
w = wave.open(os.path.join(EP, 'voice/raw_voice.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
json.dump(al, open(os.path.join(EP, 'voice/aligned_lines.json'), 'w'), ensure_ascii=False)
print('voice', round(len(y) / SR, 1), 's, lines', len(al))
