import json, re, difflib, sys, subprocess, os
# Burned Arabic subtitles: text from N.txt, timing from words_cut.json (Whisper)
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
NAME = sys.argv[1] if len(sys.argv) > 1 else os.path.basename(HERE)
VO = .2
def norm(w):
    w = re.sub(r'[\u064B-\u0652\u0640ـ،,.؟?!:«»…]', '', w)
    w = re.sub('[إأآ]', 'ا', w).replace('ة', 'ه').replace('ى', 'ي')
    return w
lines = [l.split() for l in open('N.txt').read().strip().split('\n') if l.strip()]
src = [w for l in lines for w in l]
S = [norm(x) for x in src]
W = json.load(open('words_cut.json')); Wn = [norm(x[2]) for x in W]
m = {}
for a, b, n in difflib.SequenceMatcher(None, S, Wn, autojunk=False).get_matching_blocks():
    for k in range(n): m[a + k] = b + k
def ts(i, end=False):
    if i in m: return W[m[i]][1 if end else 0]
    lo = max([k for k in m if k < i], default=None); hi = min([k for k in m if k > i], default=None)
    if lo is None: return W[m[hi]][0]
    if hi is None: return W[m[lo]][1]
    t0 = W[m[lo]][1]; t1 = W[m[hi]][0]; return t0 + (t1 - t0) * (i - lo + (1 if end else 0)) / (hi - lo + 1)
# chunk each line into 2-4 words, breaking after punctuation
chunks = []; idx = 0
for l in lines:
    cur = []
    for j, w in enumerate(l):
        cur.append(idx); idx += 1
        rem = len(l) - j - 1
        nxp = j + 1 < len(l) and re.search(r'[،,.…؟?!]$', l[j + 1]) and len(cur) == 3
        if (len(cur) >= 3 and rem != 1 and not nxp) or (re.search(r'[،,.…؟?!]$', w) and len(cur) >= 2 and rem != 1) or len(cur) == 4:
            chunks.append(cur); cur = []
    if cur:
        if len(cur) == 1 and chunks and len(chunks[-1]) < 4: chunks[-1] += cur
        else: chunks.append(cur)
# keep a unit with its number (moresnet: «ثلاث كيلو ونص مربع» on one line)
GLUE = {'متر'}
for k in range(1, len(chunks)):
    if chunks[k] and src[chunks[k][0]].strip('،,.…') in GLUE and len(chunks[k - 1]) < 4 and len(chunks[k]) > 2: chunks[k - 1].append(chunks[k].pop(0))
def fmt(t, ass=False):
    t = max(0, t); h = int(t // 3600); mi = int(t % 3600 // 60); s = t % 60
    return f'{h}:{mi:02d}:{s:05.2f}' if ass else f'{h:02d}:{mi:02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}'
ev = []
for k, c in enumerate(chunks):
    a = ts(c[0]) + VO; b = (ts(chunks[k + 1][0]) + VO) if k + 1 < len(chunks) else ts(c[-1], True) + VO + .3
    txt = ' '.join(re.sub(r'[،,.…:!]+$', '', src[i]) for i in c)
    ev.append((a, max(b, a + .3), txt))
with open(f'{NAME}.srt', 'w') as f:
    for k, (a, b, t) in enumerate(ev): f.write(f'{k + 1}\n{fmt(a)} --> {fmt(b)}\n{t}\n\n')
hdr = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: S,Tajawal ExtraBold,66,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,5,2,2,120,120,70,178

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
with open('subs.ass', 'w') as f:
    f.write(hdr)
    for a, b, t in ev: f.write(f'Dialogue: 0,{fmt(a, 1)},{fmt(b, 1)},S,,0,0,0,,{t}\n')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{NAME}.mp4', '-vf', f'ass=subs.ass:fontsdir={HERE}/fonts', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', f'/tmp/{NAME}-sub.mp4'], check=True)
subprocess.run(['cp', f'/tmp/{NAME}-sub.mp4', f'{NAME}-sub.mp4'], check=True)
print(len(ev), 'subs')
