#!/usr/bin/env python3
"""Generate every image listed in a JSON plan: [{"file": "art/E01.png", "prompt": "...", "w":1280, "h":720, "ref": ["art/x.png"]}, ...]
Skips files that already exist (delete one to regenerate). Usage: gen_images.py plan.json"""
import json, os, sys, subprocess
plan = json.load(open(sys.argv[1])); ok = fail = 0
for it in plan:
    out = it['file']
    if os.path.exists(out): continue
    os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
    cmd = [sys.executable, os.path.join(os.path.dirname(__file__), 'cf_image.py'), out, it['prompt'], '--w', str(it.get('w', 1280)), '--h', str(it.get('h', 720)), '--model', it.get('model', 'klein')]
    if it.get('ref'): cmd += ['--ref'] + it['ref']
    r = subprocess.run(cmd, capture_output=True, text=True); print(r.stdout.strip() or r.stderr.strip()[:300])
    ok += r.returncode == 0; fail += r.returncode != 0
print('done ok', ok, 'fail', fail)
