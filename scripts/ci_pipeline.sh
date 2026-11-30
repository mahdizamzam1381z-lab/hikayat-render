#!/bin/bash
# CI pipeline for one دهاء التاريخ short.  usage: bash scripts/ci_pipeline.sh <film-folder> <mode> [retime=0|1]
#   voice  : Gemini TTS -> silence cut -> Whisper words -> align (-> retime)  => voice.wav voice_cut.wav words_cut.json times.json
#   stills : QA contact sheets (3 samples per shot)                            => sheet*.jpg qa2_*.jpg
#   render : every frame -> SFX/voice mix -> subtitles -> -sub.mp4 + -final.mp4 + ffprobe/loudness report
#   all    : voice + stills + render
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd); FILM=$1; MODE=${2:-all}; RETIME=${3:-0}
F=$ROOT/films/$FILM; PY=$ROOT/.venv/bin/python; SIZE=$(cat "$F/size.txt" 2>/dev/null || echo 1080x1920); export SIZE; NP=$(nproc); OUT=$ROOT/_out; mkdir -p "$OUT"
[ -d "$F" ] || { echo "no film folder films/$FILM"; exit 1; }
log(){ echo "::group::$1"; }; end(){ echo "::endgroup::"; }

voice(){
  log voice; cd "$F"
  if [ -f voice.wav ] && [ "${FORCE_TTS:-0}" != 1 ]; then echo "voice.wav already in repo (made in Hark): skipping TTS"
  else [ -n "${GEMINI_API_KEY:-}" ] || { echo "::error::GEMINI_API_KEY secret is not set in the repo"; exit 1; }; $PY tts.py N.txt voice.wav; fi
  $PY cut.py voice.wav voice_cut.wav 0.35
  $PY whisp.py ar N.txt
  if [ -f shots.js ]; then $PY align.py; else echo "no shots.js yet: words only"; fi
  if [ "$RETIME" = 1 ] && [ -f retime.py ]; then $PY retime.py; fi
  cp words_cut.json "$OUT/"; [ -f times.json ] && cp times.json "$OUT/" || true; end
}

stills(){
  log stills; cd "$F"
  $PY assemble.py times.json index.html
  $PY "$ROOT/scripts/mids.py"
  rm -rf stills; mkdir -p stills
  (cd "$ROOT/engine" && node core/render/still.mjs "$F" --size $(cat "$F/size.txt" 2>/dev/null || echo 1080x1920) --out "$F/stills" --pages "$NP" $(cat "$F/mids.txt"))
  cd stills && python3 - <<'P'
import glob,re,subprocess,os
w,h=map(int,os.environ.get('SIZE','1080x1920').split('x')); tw,th=w//4,h//4; nc=6 if h>w else 4   # tiles: 270x480 (vertical, 6 across) or 480x270 (16:9, 4 across)
fs=sorted(glob.glob('t_*.jpg'),key=lambda f:float(re.findall(r't_([\d.]+)\.',f)[0]))
for i in range(0,len(fs),12):
    ch=fs[i:i+12]
    subprocess.run(['ffmpeg','-y','-v','error']+sum([['-i',f] for f in ch],[])+['-filter_complex',''.join(f'[{j}]scale={tw}:{th},drawtext=text=\'{re.findall(r"t_([\d.]+)",f)[0]}\':fontsize=24:fontcolor=red:x=4:y=4[v{j}];' for j,f in enumerate(ch))+''.join(f'[v{j}]' for j in range(len(ch)))+f'xstack=inputs={len(ch)}:layout='+'|'.join(f'{(j%nc)*tw}_{(j//nc)*th}' for j in range(len(ch)))+':fill=black','../sheet%d.jpg'%(i//12)],check=True)
P
  cd "$F"; [ -f sheet2.py ] && $PY sheet2.py stills || true
  cp sheet*.jpg "$OUT/" 2>/dev/null || true; cp qa2_*.jpg "$OUT/" 2>/dev/null || true; end
}

render(){
  cd "$F"; [ -f voice_cut.wav ] || { echo "::error::voice_cut.wav missing: run mode voice first"; exit 1; }
  log frames
  $PY assemble.py times.json index.html
  rm -rf out/frames; mkdir -p out/frames
  NF=$(python3 -c "import json;print(int(round(json.load(open('times.json'))['dur']*30)))")
  python3 -c "print(' '.join('%.4f'%(i/30) for i in range($NF)))" > /tmp/ts.txt
  (cd "$ROOT/engine" && node core/render/still.mjs "$F" --size $(cat "$F/size.txt" 2>/dev/null || echo 1080x1920) --out "$F/out/frames" --prefix f_ --pages "$NP" $(cat /tmp/ts.txt))
  echo "frames: $(ls out/frames | wc -l) / $NF"; end
  log mix; HERE=$F $PY mix.py; end
  log encode; sh encode.sh; end
  log report
  for f in ./*-final.mp4 ./*-sub.mp4; do ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate -show_entries format=duration -of compact "$f"; done | tee "$OUT/ffprobe.txt"
  cp ./*-final.mp4 ./*.srt "$OUT/" 2>/dev/null || true; [ -f CHAPTERS.json ] && cp CHAPTERS.json "$OUT/" || true
  # GitHub refuses files > 100 MB on a branch: publish big MP4s as 90 MB parts (the artifact keeps the whole file too)
  for f in "$OUT"/*.mp4; do [ -f "$f" ] || continue; if [ "$(stat -c%s "$f")" -gt 95000000 ]; then b=$(basename "$f"); (cd "$OUT" && split -b 90M -d -a 2 "$b" "$b.part"); grep -qx '*.mp4' "$OUT/.gitignore" 2>/dev/null || echo '*.mp4' >> "$OUT/.gitignore"; echo "cat $b.part* > $b" >> "$OUT/JOIN.txt"; fi; done; end
}

case $MODE in
  voice) voice ;;
  stills) stills ;;
  render) render ;;
  all) voice; stills; render ;;
  *) echo "unknown mode $MODE"; exit 1 ;;
esac
ls -la "$OUT"
