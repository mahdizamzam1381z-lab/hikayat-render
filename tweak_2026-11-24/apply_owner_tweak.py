#!/usr/bin/env python3
"""OWNER TWEAK (24 Nov 2026) — apply to a film folder copied from films/aflaj-short:
environment a touch sharper (outline alpha .62→.70) and richer (sat ×1.06, contrast ×1.04); characters untouched.
usage: python tweak_2026-11-24/apply_owner_tweak.py films/<name>   (idempotent; then re-run assemble.py / stills.sh)"""
import sys, os
D = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__))
def sub(f, a, b):
    p = os.path.join(D, f); s = open(p, encoding='utf-8').read()
    if b in s: print('already', f); return
    assert s.count(a) == 1, (f, a, s.count(a)); open(p, 'w', encoding='utf-8').write(s.replace(a, b)); print('patched', f)
sub('world.js', "OL = 'rgba(34,26,26,.62)';\n", "OL = 'rgba(34,26,26,.62)';\n" + open(os.path.join(HERE, 'envlook.js'), encoding='utf-8').read())
sub('helpers.js', "function person(x, y, o = {}) {\n", "function person(x, y, o = {}) {\n  const _pe = ENV_ON, _pol = OL; ENV_ON = false; OL = OL_HOST;   // OWNER TWEAK 24 Nov: characters keep the exact Aflaj look\n")
sub('helpers.js', "  const hf = armBehind ? hf0 : drawArm(0);\n  return { hf, hb, hc };", "  const hf = armBehind ? hf0 : drawArm(0);\n  ENV_ON = _pe; OL = _pol;\n  return { hf, hb, hc };")
sub('render.js', "FG = null; scene(s, s.lt, t); if (FG) { FG(); FG = null; }", "ENV_ON = true; OL = OL_ENV; FG = null; scene(s, s.lt, t); if (FG) { FG(); FG = null; } ENV_ON = false;")
