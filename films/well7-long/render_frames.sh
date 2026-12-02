#!/bin/sh
# parallel still rendering (video.mjs is too slow for the 120 s shell limit on 2 CPUs): chunk K of NCH
ROOT=$(cd "$(dirname "$0")/../.." && pwd); ENGINE=${ENGINE:-$ROOT/engine}   # kit layout: <root>/engine, <root>/films/<name>
H=$(cd "$(dirname "$0")" && pwd); K=$1; NCH=$2
NF=$(python3 -c "import json;print(int(round(json.load(open('$H/times.json'))['dur']*30)))")
TS=$(python3 -c "
nf=$NF;k=$K;n=$NCH;a=nf*k//n;b=nf*(k+1)//n
print(' '.join('%.4f'%(i/30) for i in range(a,b)))")
cd "$ENGINE" && node core/render/still.mjs "$H" --size $(cat "$H/size.txt" 2>/dev/null || echo 1080x1920) --out "$H/out/frames" --prefix f_ $TS > "$H/out/chunk$K.log" 2>&1; echo "done $?" >> "$H/out/chunk$K.log"
