import json,sys
import os; D=os.path.dirname(os.path.abspath(__file__))+'/'
T=json.load(open(sys.argv[1])); h=open(D+'head.html').read()
h=h.replace("const VO = 0.2, DUR = 74.81; window.DUR = DUR;",f"const VO = 0.2, DUR = {T['dur']}; window.DUR = DUR;\nconst TIMES = {json.dumps(T['times'])};\nconst TIMES_END = {T['end']};")
assert 'TIMES' in h
body=''.join(open(D+f).read() for f in ['helpers.js','world.js','shots.js','scenes.js','render.js'])
open(sys.argv[2],'w').write(h+body)
