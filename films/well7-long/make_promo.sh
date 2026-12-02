#!/bin/sh
# Promo Short (owner rule 2026-12-01): 9:16 slice of the long video, no new TTS. usage: sh make_promo.sh LONG.mp4 OUT.mp4 [END_S]
# Slice 0..END_S (default 73.78 = 0.14 s (before the pillar wipe into ch3 at 73.88) after «هذي آخرتها», end of ch2; snapped to the word end in words_cut.json, claude-shorts snap_boundaries idea)
# + 3.5 s freeze with the end card. Layout: blurred cover fill + full-width 16:9 frame (subtitles kept) + top hook text.
set -e; H=$(cd "$(dirname "$0")" && pwd); IN=$1; OUT=$2; END=${3:-73.78}; HOLD=3.5
python3 - "$H" <<'P'
import sys; from PIL import Image, ImageDraw, ImageFont
H=sys.argv[1]; F=H+'/fonts/Tajawal-ExtraBold.ttf'
def txt(d, y, t, size, col, W=1080):
    f=ImageFont.truetype(F,size,layout_engine=ImageFont.Layout.RAQM); b=d.textbbox((0,0),t,font=f,direction='rtl',language='ar',stroke_width=12)
    d.text(((W-(b[2]-b[0]))//2-b[0], y-b[1]), t, font=f, fill=col, stroke_width=12, stroke_fill=(0,0,0,255), direction='rtl', language='ar'); return y+(b[3]-b[1])+18
top=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(top); y=210; y=txt(d,y,'لو البئر انفجر قدامك…',92,(255,255,255,255)); txt(d,y,'تقرب تشوف؟',104,(255,212,58,255)); top.save('/tmp/promo_top.png')
card=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(card); d.rounded_rectangle([60,1340,1020,1760],radius=60,fill=(0,0,0,190),outline=(255,212,58,255),width=8)
y=txt(d,1400,'القصة كاملة',110,(255,255,255,255)); txt(d,y,'في الفيديو الطويل',96,(255,212,58,255))
ax=540; d.polygon([(ax-70,1790),(ax+70,1790),(ax,1880)],fill=(230,33,23,255),outline=(255,255,255,255)); d.rectangle([ax-28,1760,ax+28,1792],fill=(230,33,23,255)); card.save('/tmp/promo_card.png')
P
T=$(python3 -c "print($END+$HOLD)")
ffmpeg -y -v error -i "$IN" -loop 1 -i /tmp/promo_top.png -loop 1 -i /tmp/promo_card.png -filter_complex "\
[0:v]trim=0:$END,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop=$(python3 -c "print(int($HOLD*30))"),split[a][b];\
[a]scale=-2:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-0.18[bg];[b]scale=1080:-2[fg];\
[bg][fg]overlay=0:(H-h)/2+40[v1];[v1][1:v]overlay=0:0[v2];[v2][2:v]overlay=0:0:enable='gte(t,$END-0.2)'[v]; \
[0:a]atrim=0:$END,asetpts=PTS-STARTPTS,afade=t=out:st=$(python3 -c "print($END-0.3)"):d=0.3,apad=pad_dur=$HOLD[au]" \
 -map '[v]' -map '[au]' -t $T -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
echo promo-ok $T
