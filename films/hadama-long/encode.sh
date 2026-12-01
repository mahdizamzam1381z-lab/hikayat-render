#!/bin/sh
# caravan-long is 16:9 1920x1080: subscribe button on the right third (x 1200, top y 380: over the dhow hull, clear of the host's face and the subtitles), last 2.2 s
# hadama-long final encode (copied from caravan-long) (≈45 s per pass on 2 CPUs once frames are in page cache; a cold first read can exceed 120 s -> just re-run)
# 1) /tmp/gseq-hadama/%05d.jpg symlinks in time order  2) subs.ass via subs.py (text only)  3) -sub.mp4 and -final.mp4 (button = scripts/add_subscribe.py look, done in the same pass)
H=$(cd "$(dirname "$0")" && pwd); cd "$H"; ROOT=$(cd "$H/../.." && pwd); PY=${PY:-$ROOT/.venv/bin/python}; NAME=hadama-long
rm -rf /tmp/gseq-hadama; mkdir -p /tmp/gseq-hadama
python3 -c "
import glob,re,os
fs=sorted(glob.glob('out/frames/f_*.jpg'),key=lambda f:float(re.findall(r'f_([\d.]+)\.jpg',f)[0]))
for i,f in enumerate(fs):
    d='/tmp/gseq-hadama/%05d.jpg'%i
    os.path.lexists(d) and os.remove(d); os.symlink(os.path.abspath(f),d)"
$PY -c "
import subprocess,sys; subprocess.run=lambda *a,**k: None; sys.argv=['subs.py','$NAME']; exec(compile(open('subs.py').read(),'subs.py','exec'),{'__file__':'$H/subs.py','__name__':'__main__'})"
STEP=${1:-all}
if [ $STEP = sub ] || [ $STEP = all ]; then
ffmpeg -y -v error -framerate 30 -i /tmp/gseq-hadama/%05d.jpg -i out/mix.wav -vf "ass=subs.ass:fontsdir=$H/fonts" -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 17 \
  -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart /tmp/$NAME-sub.mp4 && cp /tmp/$NAME-sub.mp4 ./$NAME-sub.mp4 && echo sub-ok
fi
if [ $STEP = final ] || [ $STEP = all ]; then
# button png drawn exactly like scripts/add_subscribe.py (run it on a 3 s dummy only to get _sub_btn.png is overkill -> draw inline)
$PY - <<'P'
from PIL import Image, ImageDraw, ImageFont
W,H=560,170; img=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(img)
d.rounded_rectangle([6,10,W-6,H-6],radius=80,fill=(0,0,0,110)); d.rounded_rectangle([0,0,W-12,H-16],radius=78,fill=(230,33,23,255),outline=(255,255,255,255),width=6)
bx0,by0=W-12-150,32; d.rounded_rectangle([bx0,by0,bx0+110,by0+90],radius=22,fill=(255,255,255,255)); d.polygon([(bx0+40,by0+22),(bx0+40,by0+68),(bx0+80,by0+45)],fill=(230,33,23,255))
f=ImageFont.truetype('fonts/Tajawal-ExtraBold.ttf',86,layout_engine=ImageFont.Layout.RAQM); t='اشترك'; tb=d.textbbox((0,0),t,font=f,direction='rtl',language='ar')
d.text(((bx0-20-(tb[2]-tb[0]))//2+20-tb[0],(H-16-(tb[3]-tb[1]))//2-tb[1]),t,font=f,fill=(255,255,255,255),direction='rtl',language='ar'); img.save('/tmp/_btn-hadama.png')
P
NF=$(ls /tmp/gseq-hadama | wc -l); t0=$(python3 -c "print(round($NF/30-2.2,3))")
S="if(lt(t-$t0,0.2),0.6+2.4*(t-$t0),if(lt(t-$t0,0.35),1.08-0.53*(t-$t0-0.2),if(between(t-$t0,1.0,1.15),0.92,1)))"
ffmpeg -y -v error -framerate 30 -i /tmp/gseq-hadama/%05d.jpg -i /tmp/_btn-hadama.png -i out/mix.wav -filter_complex \
 "[0:v]ass=subs.ass:fontsdir=$H/fonts[m];[1:v]format=rgba,loop=-1:1:0,setpts=N/30/TB,scale=w='iw*($S)':h='ih*($S)':eval=frame[bt];[m][bt]overlay=x='1200+(560-w)/2':y='380+(170-h)/2':enable='gte(t,$t0)':eof_action=pass:shortest=1[v]" \
 -map '[v]' -map 2:a -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart /tmp/$NAME-final.mp4 && cp /tmp/$NAME-final.mp4 ./$NAME-final.mp4 && echo final-ok
fi
