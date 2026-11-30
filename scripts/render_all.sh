#!/bin/sh
# render every frame of a film as JPEG stills in NCH chunks, JOBS at a time. usage: sh scripts/render_all.sh films/<name> [NCH=16] [JOBS=2]
F=$(cd "$1" && pwd); NCH=${2:-16}; JOBS=${3:-2}; k=0
cd "$F" && ../../.venv/bin/python assemble.py times.json index.html && mkdir -p out/frames
while [ $k -lt $NCH ]; do j=0; while [ $j -lt $JOBS ] && [ $k -lt $NCH ]; do sh render_frames.sh $k $NCH & k=$((k+1)); j=$((j+1)); done; wait; echo "chunks done: $k/$NCH"; done
echo "frames: $(ls out/frames | wc -l) (expect round(dur*30) = $(python3 -c "import json;print(int(round(json.load(open('times.json'))['dur']*30)))"))"
