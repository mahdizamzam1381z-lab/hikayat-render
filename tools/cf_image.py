#!/usr/bin/env python3
"""Free image generation via Cloudflare Workers AI (10k neurons/day free, resets 00:00 UTC).
usage: cf_image.py OUT.jpg "prompt" [--model klein|schnell] [--w 1280 --h 720] [--ref ref.png ...]
Run with shell credentials=[]; the token is injected for api.cloudflare.com (service cloudflare-ai)."""
import sys, os, json, base64, subprocess, argparse
ACC = os.environ.get('CF_ACCOUNT_ID', '8f53375a1fd953a6f7054787f0224a1a')
TOK = os.environ.get('CF_API_TOKEN')  # set in GitHub Actions; in the Hark sandbox the proxy injects it
ap = argparse.ArgumentParser(); ap.add_argument('out'); ap.add_argument('prompt')
ap.add_argument('--model', default='klein'); ap.add_argument('--w', type=int, default=1280); ap.add_argument('--h', type=int, default=720)
ap.add_argument('--ref', nargs='*', default=[]); ap.add_argument('--steps', type=int, default=6)
a = ap.parse_args()
base = f'https://api.cloudflare.com/client/v4/accounts/{ACC}/ai/run/@cf/black-forest-labs/'
if a.model == 'schnell':   # 1024x1024 only, cheapest (~60 neurons)
    cmd = ['curl', '-sS', '--max-time', '110', '-X', 'POST'] + (['-H', f'Authorization: Bearer {TOK}'] if TOK else []) + [base + 'flux-1-schnell', '-H', 'Content-Type: application/json',
           '-d', json.dumps({'prompt': a.prompt, 'steps': a.steps})]
else:                      # flux-2-klein-4b, multipart, any size, optional reference images
    cmd = ['curl', '-sS', '--max-time', '110', '-X', 'POST'] + (['-H', f'Authorization: Bearer {TOK}'] if TOK else []) + [base + 'flux-2-klein-4b', '-F', f'prompt={a.prompt}', '-F', f'width={a.w}', '-F', f'height={a.h}']
    for i, r in enumerate(a.ref): cmd += ['-F', f'input_image_{i}=@{r}']
r = subprocess.run(cmd, capture_output=True, text=True); d = json.loads(r.stdout or '{}')
if not d.get('success'): print('ERR', str(d)[:400]); sys.exit(1)
open(a.out, 'wb').write(base64.b64decode(d['result']['image'])); print('ok', a.out)
