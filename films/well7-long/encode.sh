#!/bin/sh
# caravan-long is 16:9 1920x1080: subscribe button on the right third (x 1200, top y 380: over the dhow hull, clear of the host's face and the subtitles), last 2.2 s
# hadama-long final encode (copied from caravan-long) (≈45 s per pass on 2 CPUs once frames are in page cache; a cold first read can exceed 120 s -> just re-run)
# 1) /tmp/gseq-well7/%05d.jpg symlinks in time order  2) subs.ass via subs.py (text only)  3) -sub.mp4 and -final.mp4 (button = scripts/add_subscribe.py look, done in the same pass)
H=$(cd "$(dirname "$0")" && pwd); cd "$H"; ROOT=$(cd "$H/../.." && pwd); PY=${PY:-$ROOT/.venv/bin/python}; NAME=well7-long
rm -rf /tmp/gseq-well7; mkdir -p /tmp/gseq-well7
python3 -c "
import glob,re,os
fs=sorted(glob.glob('out/frames/f_*.jpg'),key=lambda f:float(re.findall(r'f_([\d.]+)\.jpg',f)[0]))
for i,f in enumerate(fs):
    d='/tmp/gseq-well7/%05d.jpg'%i
    os.path.lexists(d) and os.remove(d); os.symlink(os.path.abspath(f),d)"
$PY -c "
import subprocess,sys; subprocess.run=lambda *a,**k: None; sys.argv=['subs.py','$NAME']; exec(compile(open('subs.py').read(),'subs.py','exec'),{'__file__':'$H/subs.py','__name__':'__main__'})"
STEP=${1:-all}
if [ $STEP = sub ] || [ $STEP = all ]; then
ffmpeg -y -v error -framerate 30 -i /tmp/gseq-well7/%05d.jpg -i out/mix.wav -vf "ass=subs.ass:fontsdir=$H/fonts" -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 17 \
  -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart /tmp/$NAME-sub.mp4 && cp /tmp/$NAME-sub.mp4 ./$NAME-sub.mp4 && echo sub-ok
fi
if [ $STEP = final ] || [ $STEP = all ]; then
# long video rule (owner 2026-12-01): no CTA of any kind -> final = subtitled video, no subscribe button
cp /tmp/$NAME-sub.mp4 ./$NAME-final.mp4 && echo final-ok
fi
