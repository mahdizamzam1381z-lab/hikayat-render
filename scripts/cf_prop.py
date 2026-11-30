#!/usr/bin/env python3
"""Generate a scene prop via Cloudflare Workers AI (FLUX-1 schnell, free daily allowance).
Usage: python3 cf_prop.py "prompt" out.jpg [steps]
Needs env CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (Workers AI permission; free daily allowance). Never hard-code or print the token."""
import sys, os, json, base64, urllib.request
ACC = os.environ["CLOUDFLARE_ACCOUNT_ID"]
prompt, out = sys.argv[1], sys.argv[2]
steps = int(sys.argv[3]) if len(sys.argv) > 3 else 6
style = ", flat 2D cartoon vector illustration, single object, isolated on pure white background, no text, no people"
req = urllib.request.Request(
    f"https://api.cloudflare.com/client/v4/accounts/{ACC}/ai/run/@cf/black-forest-labs/flux-1-schnell",
    data=json.dumps({"prompt": prompt + style, "steps": steps}).encode(),
    headers={"Content-Type": "application/json", "Authorization": "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"]})
d = json.load(urllib.request.urlopen(req, timeout=120))
if not d.get("success"):
    sys.exit(f"error: {d.get('errors')}")
open(out, "wb").write(base64.b64decode(d["result"]["image"]))
print("saved", out)
