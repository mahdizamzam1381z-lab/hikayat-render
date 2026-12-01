#!/bin/sh
# re-render frames for [A,B) seconds (shot fix) into out/frames
ROOT=$(cd "$(dirname "$0")/../.." && pwd); ENGINE=${ENGINE:-$ROOT/engine}   # kit layout: <root>/engine, <root>/films/<name>
H=$(cd "$(dirname "$0")" && pwd); A=$1; B=$2
TS=$(python3 -c "
import math;a=math.ceil($A*30-1e-6);b=math.ceil($B*30-1e-6)
print(' '.join('%.4f'%(i/30) for i in range(a,b)))")
cd "$ENGINE" && node core/render/still.mjs "$H" --size $(cat "$H/size.txt" 2>/dev/null || echo 1080x1920) --out "$H/out/frames" --prefix f_ $TS > "$H/out/range.log" 2>&1; echo "done $?"
