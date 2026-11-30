# Placeholder voice (no Gemini key available): free Microsoft Edge neural TTS ar-SA-HamedNeural via edge-tts.
# Per-line rate/pitch shifts give danger / discovery / result colour (R18). Swap raw.wav for Sadaltager later; pipeline unchanged.
import asyncio, subprocess, json, os, numpy as np, soundfile as sf, edge_tts
VOICE = 'ar-SA-HamedNeural'
lines = [l.strip() for l in open('N.txt', encoding='utf-8') if l.strip()]
# mood per line: d=danger (faster, higher), c=calm/discovery, r=result
MOOD = os.environ.get('MOOD', 'ddcrdrdrcrrccdrrrrccr')
P = {'d': ('+17%', '+2Hz'), 'c': ('+10%', '-3Hz'), 'r': ('+13%', '-1Hz')}
os.makedirs('out/tts', exist_ok=True)
async def one(i, l):
    rate, pitch = P[MOOD[i]]; mp3 = f'out/tts/{i:02d}.mp3'
    await edge_tts.Communicate(l, VOICE, rate=rate, pitch=pitch).save(mp3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ar', '48000', '-ac', '1', f'out/tts/{i:02d}.wav'], check=True)
async def main():
    for i, l in enumerate(lines): await one(i, l)
asyncio.run(main())
SR = 48000; out = []; t = 0.0
for i, l in enumerate(lines):
    x, _ = sf.read(f'out/tts/{i:02d}.wav'); a = np.abs(x); nz = np.where(a > .01 * a.max())[0]
    x = x[max(0, nz[0] - 480): nz[-1] + 2400]
    gap = 0.32 if l.endswith('؟') or l.endswith('…') else 0.18
    out += [x, np.zeros(int(gap * SR))]
y = np.concatenate(out); sf.write('voice.wav', y, SR); print('voice.wav', round(len(y) / SR, 2), 's')
