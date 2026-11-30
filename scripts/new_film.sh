#!/bin/sh
# start a new film from the Aflaj reference: copies code/scripts (not Aflaj outputs), renames NAME in encode.sh, applies the 24 Nov 2026 owner tweak.
# usage: sh scripts/new_film.sh <name>     → films/<name>-short
set -e; ROOT=$(cd "$(dirname "$0")/.." && pwd); N=$1-short; S=$ROOT/films/aflaj-short; D=$ROOT/films/$N
[ -e "$D" ] && { echo "$D exists"; exit 1; }; mkdir -p "$D/img" "$D/fonts"
for f in helpers.js world.js _sun.js shots.js scenes.js head.html render.js render_frames.sh render_range.sh encode.sh mix.py cut.py whisp.py align.py assemble.py retime.py subs.py tts.py stills.sh sheet2.py; do cp "$S/$f" "$D/"; done
cp "$S/fonts/"* "$D/fonts/"; cp "$S/img/cut_props.py" "$D/img/"
sed -i "s/NAME=aflaj-short/NAME=$N/; s/gseq-aflaj/gseq-$1/g; s/_btn-aflaj/_btn-$1/g" "$D/encode.sh"
python3 "$ROOT/tweak_2026-11-24/apply_owner_tweak.py" "$D"
echo "created $D — now write N.txt, then follow RECIPE section 11 (run order). world.js/shots.js/scenes.js/mix.py still hold the Aflaj content: rewrite them for the new topic (RECIPE section 12)."
