#!/bin/sh
# From-scratch environment for the دهاء التاريخ short kit. Target: Debian 12/13 or Ubuntu 22.04+ (x86_64 or arm64), 2+ CPUs, 4 GB RAM, ~3 GB disk.
# Reference machine (Aflaj build, 23 Nov 2026): Debian 13 aarch64 · Node v22.23.5 · playwright-core 1.63.0 (chromium-headless-shell 1243)
#   · Python 3.12.16 · numpy 2.5.5 · scipy 1.18.1 · soundfile 0.14.0 · soxr 1.1.0 · Pillow 13.0.0 (raqm on) · faster-whisper 1.2.1 (av<19) · ffmpeg 7.1.5 (libass, libx264).
# usage: sh setup.sh            (run from the kit root; uses sudo for apt)
set -e
ROOT=$(cd "$(dirname "$0")" && pwd)
SUDO=$( [ "$(id -u)" = 0 ] && echo "" || echo sudo )
$SUDO apt-get update
$SUDO apt-get install -y curl git ca-certificates unzip ffmpeg python3 python3-venv python3-dev libsndfile1 libraqm0 libfribidi0 libharfbuzz0b fontconfig
# Node.js 22 (>=20 works)
if ! node -v 2>/dev/null | grep -Eq '^v(2[0-9])'; then curl -fsSL https://deb.nodesource.com/setup_22.x | $SUDO -E bash - && $SUDO apt-get install -y nodejs; fi
# render engine (vendored lemo-opuscar core, MIT): playwright-core 1.63.0 + its matching headless Chromium (+ system libs)
cd "$ROOT/engine" && npm ci --no-audit --no-fund   # exact versions from package-lock.json
node node_modules/playwright-core/cli.js install --with-deps chromium-headless-shell || { $SUDO node node_modules/playwright-core/cli.js install-deps chromium-headless-shell; node node_modules/playwright-core/cli.js install chromium-headless-shell; }
# Python venv (pinned to the reference versions; if a pin has no wheel for your platform, drop the ==x.y.z and retry)
cd "$ROOT" && python3 -m venv .venv && .venv/bin/pip install -q -U pip
.venv/bin/pip install "numpy==2.5.5" "scipy==1.18.1" "soundfile==0.14.0" "soxr==1.1.0" "pillow==13.0.0" "faster-whisper==1.2.1" "av<19" \
  || { echo "!! a pinned version has no wheel here: FALLING BACK TO UNPINNED versions (output may differ slightly from the reference)"; .venv/bin/pip install numpy scipy soundfile soxr pillow faster-whisper "av<19"; }
# Font: Tajawal ExtraBold (SIL OFL 1.1) — already in fonts/; source: https://github.com/google/fonts/raw/main/ofl/tajawal/Tajawal-ExtraBold.ttf (md5 6ae16db8693a0f90c80cb31136304bb0)
[ -f fonts/Tajawal-ExtraBold.ttf ] || curl -fsSL -o fonts/Tajawal-ExtraBold.ttf https://github.com/google/fonts/raw/main/ofl/tajawal/Tajawal-ExtraBold.ttf
mkdir -p "$HOME/.fonts" && cp fonts/Tajawal-ExtraBold.ttf "$HOME/.fonts/" && fc-cache -f >/dev/null 2>&1 || true
# Whisper 'small' model (multilingual, ~480 MB, downloaded once from Hugging Face)
.venv/bin/python -c "from faster_whisper import WhisperModel; WhisperModel('small', device='cpu', compute_type='int8'); print('whisper small ok')"
.venv/bin/python -c "from PIL import features; assert features.check('raqm'), 'Pillow without raqm: Arabic button text would be shaped wrong'; print('pillow raqm ok')"
ffmpeg -hide_banner -filters 2>/dev/null | grep -q ' ass ' && echo "ffmpeg ass filter ok"
echo "SETUP OK. Next: sh selftest.sh"
