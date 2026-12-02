#!/bin/sh
H=$(cd "$(dirname "$0")" && pwd); ROOT=$(cd "$H/../.." && pwd); ENGINE=${ENGINE:-$ROOT/engine}; PY=${PY:-$ROOT/.venv/bin/python}
cd $H && $PY assemble.py times.json index.html
cd "$ENGINE"; rm -rf $H/stills; mkdir -p $H/stills
node core/render/still.mjs $H --size $(cat "$H/size.txt" 2>/dev/null || echo 1080x1920) --out $H/stills $(cat $H/mids.txt) > $H/stills_node.log 2>&1; tail -3 $H/stills_node.log
cd $H/stills && python3 - <<'P'
import glob,re,subprocess
fs=sorted(glob.glob('t_*.jpg')+glob.glob('t_*.png'),key=lambda f:float(re.findall(r't_([\d.]+)\.',f)[0]))
for i in range(0,len(fs),12):
    ch=fs[i:i+12]
    subprocess.run(['ffmpeg','-y','-v','error']+sum([['-i',f] for f in ch],[])+['-filter_complex',''.join(f'[{j}]scale=270:480,drawtext=text=\'{re.findall(r"t_([\d.]+)",f)[0]}\':fontsize=24:fontcolor=red:x=4:y=4[v{j}];' for j,f in enumerate(ch))+''.join(f'[v{j}]' for j in range(len(ch)))+f'xstack=inputs={len(ch)}:layout='+'|'.join(f'{(j%6)*270}_{(j//6)*480}' for j in range(len(ch)))+':fill=black','../sheet%d.jpg'%(i//12)])
P
