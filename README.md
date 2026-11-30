# hikayat-render — دهاء التاريخ shorts render pipeline

Heavy work for each short runs on GitHub Actions instead of in Hark.

Actions → **render-short** → Run workflow:
- `film`: folder under `films/` (e.g. `falcon-short`)
- `mode`:
  - `voice`  — Gemini TTS (Sadaltager) → silence cut → Whisper word timing → `times.json`; committed back to the repo
  - `stills` — QA contact sheets (3 samples per shot)
  - `render` — every frame (headless Chromium) → SFX/voice mix → Arabic subtitles → `-final.mp4`
  - `all`    — all of the above

Outputs: the run's artifact, and the branch `out/<film>` (force-pushed each run).

Needs the repo secret `GEMINI_API_KEY` (Settings → Secrets and variables → Actions) for `voice`/`all`.

New film: `sh scripts/new_film.sh <name>`, write `N.txt`, `shots.js`, `shots_list.txt`, `world.js`, `scenes.js`, `mix.py` (see RECIPE_AFLAJ_STANDARD.md), push, run the workflow.

## Skills / tools (حكايات الظل)
`scripts/tools.txt` lists the 27 skill/tool repos (motion + directing). `scripts/install_tools.sh` clones them into `tools/`, installs `earshot librosa whisperx numpy scipy pillow` (CPU torch) into `.venv-tools`, and the Node packages (remotion, gsap, lottie-web, three + r3f, postprocessing, three.quarks, tweakpane, react) into `tools/webkit`.
- Actions → **install-tools**: installs, checks and caches them; inventory goes to branch `out/tools`.
- render-short with `tools = true` loads them from cache in the same run.
