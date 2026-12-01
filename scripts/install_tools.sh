#!/bin/bash
# Installs the «حكايات الظل» skills + tools into tools/ (git clones), .venv-tools (Python) and tools/webkit (npm).
# Idempotent: existing clones are fast-forwarded. Kept apart from .venv so the render pins stay untouched.
set -uo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd); T=$ROOT/tools; mkdir -p "$T/directing"; FAIL=0
grep -v '^#' "$ROOT/scripts/tools.txt" | while read -r dir repo; do
  [ -z "$dir" ] && continue
  if [ -d "$T/$dir/.git" ]; then git -C "$T/$dir" pull -q --ff-only && echo "updated $dir" || echo "::warning::update failed $dir"
  else git clone -q --depth 1 "https://github.com/$repo.git" "$T/$dir" && echo "cloned $dir" || echo "::warning::clone failed $repo"; fi
done
# Python packages (CPU torch first so whisperx does not pull CUDA wheels)
[ -x "$ROOT/.venv-tools/bin/python" ] || python3 -m venv "$ROOT/.venv-tools"
P="$ROOT/.venv-tools/bin/pip --no-cache-dir"; $P install -q -U pip
$P install -q torch torchaudio --index-url https://download.pytorch.org/whl/cpu || { echo "::warning::cpu torch failed"; FAIL=1; }
$P install -q "$T/earshot" || { echo "::warning::earshot pip install failed"; FAIL=1; }
$P install -q librosa whisperx numpy scipy pillow || { echo "::warning::librosa/whisperx install failed"; FAIL=1; }
$P install -q yt-dlp scenedetect[opencv-headless] silero-vad auto-editor || { echo "::warning::yt-dlp/scenedetect/silero/auto-editor install failed"; FAIL=1; }
# Node packages
mkdir -p "$T/webkit" && cd "$T/webkit" && { [ -f package.json ] || npm init -y >/dev/null; }
npm i --no-audit --no-fund remotion @remotion/cli @remotion/renderer gsap lottie-web three @react-three/fiber @react-three/postprocessing @react-three/rapier postprocessing three.quarks tweakpane react react-dom || { echo "::warning::npm install failed"; FAIL=1; }
# report
echo "== tools"; ls "$T" "$T/directing"
"$ROOT/.venv-tools/bin/python" -c "import librosa, whisperx, numpy, scipy, PIL; print('python tools ok')" || FAIL=1
node -e "for (const m of ['remotion','gsap','three','react']) require.resolve(m,{paths:['$T/webkit']}); console.log('node tools ok')" || FAIL=1
exit $FAIL
