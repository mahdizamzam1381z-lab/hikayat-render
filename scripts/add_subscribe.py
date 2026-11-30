#!/usr/bin/env python3
"""Overlay a silent animated YouTube-style subscribe button on the last ~2.2 s
of a finished short. Does NOT touch audio, timing, script, or subtitles
(audio is stream-copied; video length unchanged).
Usage: add_subscribe.py IN.mp4 OUT.mp4
"""
import sys, subprocess, json, os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.environ.get('FONT', os.path.join(HERE, '..', 'fonts', 'Tajawal-ExtraBold.ttf'))
inp, out = sys.argv[1], sys.argv[2]
tmp = os.path.join(os.path.dirname(os.path.abspath(out)), '_sub_btn.png')

# --- draw button (code-drawn, no images) ---
W, H = 560, 170
img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(img)
d.rounded_rectangle([6, 10, W - 6, H - 6], radius=80, fill=(0, 0, 0, 110))          # shadow
d.rounded_rectangle([0, 0, W - 12, H - 16], radius=78, fill=(230, 33, 23, 255),
                    outline=(255, 255, 255, 255), width=6)
# play-triangle icon in white rounded box (right side, RTL)
bx0, by0 = W - 12 - 150, 32
d.rounded_rectangle([bx0, by0, bx0 + 110, by0 + 90], radius=22, fill=(255, 255, 255, 255))
d.polygon([(bx0 + 40, by0 + 22), (bx0 + 40, by0 + 68), (bx0 + 80, by0 + 45)], fill=(230, 33, 23, 255))
f = ImageFont.truetype(FONT, 86, layout_engine=ImageFont.Layout.RAQM)
txt = 'اشترك'
tb = d.textbbox((0, 0), txt, font=f, direction='rtl', language='ar')
tw, th = tb[2] - tb[0], tb[3] - tb[1]
tx = (bx0 - 20 - tw) // 2 + 20 - tb[0]
ty = (H - 16 - th) // 2 - tb[1]
d.text((tx, ty), txt, font=f, fill=(255, 255, 255, 255), direction='rtl', language='ar')
img.save(tmp)

dur = float(json.loads(subprocess.check_output(
    ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', inp]))['format']['duration'])
t0 = max(0.0, dur - 2.2)
# position: centred, above burned subtitles (subs ~y1150-1300), user asked higher 2026-11-19
x = (1080 - W) // 2
y = 520
# pop-in: scale 0.6->1.08->1.0 over 0.35 s, then a small "press" at +1.0 s
scale = (f"if(lt(t-{t0},0.2),0.6+2.4*(t-{t0}),if(lt(t-{t0},0.35),1.08-0.53*(t-{t0}-0.2),"
         f"if(between(t-{t0},1.0,1.15),0.92,1)))")
fc = (f"[1:v]format=rgba,loop=-1:1:0,setpts=N/30/TB,"
      f"scale=w='iw*({scale})':h='ih*({scale})':eval=frame[b];"
      f"[0:v][b]overlay=x='{x}+({W}-w)/2':y='{y}+({H}-h)/2':enable='gte(t,{t0})':eof_action=pass:shortest=1[v]")
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', inp, '-i', tmp, '-filter_complex', fc,
                       '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium',
                       '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'copy', '-movflags', '+faststart', out])
os.remove(tmp)
print('ok', out, 'button from', round(t0, 2), 's of', round(dur, 2))
