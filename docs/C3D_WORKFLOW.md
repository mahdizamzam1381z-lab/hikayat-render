# Cartoon-3D story workflow (cheap per-story steps)
Owner rules 2026-12-03 13:22 / 13:27 / 13:32 PST (see INSTRUCTIONS.md).

## Casting and locations
- Cast from the fixed library (`C3D_LIBRARY.md`) by archetype: heroine/narrator = Nora's design, husband = Derek, best friend = Tessa,
  helper/sister/friend = Priya, good guy = Sam, older woman = Mrs Kapoor, older man / lawyer / official = Walter, extras = guests.
- **At most ONE new character per story**, and only if no library character fits. Goal: after the next 3 videos the cast is complete and frozen.
- Locations: reuse every library set that fits; build ONLY the missing ones (need 4, have 3 → build 1).
  Prefer re-dressing or regrading an existing set (light preset + grade, dress toggles, a different corner/angle) over building.
- Never change or delete an existing character or set; story outputs must stay reproducible. Every new character/set gets a row in `C3D_LIBRARY.md`.

## Steps per story (keep quota low)
1. **Map** script locations and roles to library sets/cast; list the (≤1) new character and the missing sets.
2. **Voice**: reuse the paced voice wav + `timeline.json` / `whisper.json` in `reddit/episodes/<ep>/voice/<story>/` (no new Whisper call unless the words don't match the wav).
3. **Author** `reddit/c3d/tools/<story>.py` (copy story2.py: presets from `tools/author.py`, `legacyEnd: 0`) → `python3 tools/<story>.py`
   writes `story/<story>.json`, `story/<story>_framing.txt` (head-bbox QA, fix `!` flags other than deliberate exits) and `story/qa_frames_<story>.json`.
   Register the JSON in `src/c3d/story.ts` (`STORIES`); the story is chosen by the input prop `{"story":"<story>"}` (default story1).
   Directing: a visual change every 2.5–4 s, varied sizes (WIDE/MW/MED/MCU/CU/ECU, off-centre dx), phones in hands, night genuinely darker
   (`yard`, `bedNight`, `kitchenNight` lights + `night` grade), dips only at time/place jumps. Voice only + karaoke captions; no music/SFX.
4. **Numeric spot check** (sandbox Chrome, `reddit/tests30/tvhead_work/env.sh`): bundle, ~6 stills at scale 0.25 with
   `STORY=<story> node tools/stills.mjs out/spot <frames> 0.25` (uses CHROME_PATH when set; ≤4 frames per call, ~20 s each);
   check mean/std/clip numerically only (non-black, not blown out). Don't view them one by one.
5. **Stills sheet** on Actions: `gh workflow run reddit-c3d.yml -f mode=stills -f story=<story> -f voice=<wav>` → artifact `qa-sheet`; view the sheet once, fix once.
6. **Full render** on Actions: same with `-f mode=render` (6 chunk jobs + mux + 16-frame sheet). Started by the main agent only (private repo, limited minutes).
7. **Log**: PROJECT_LOG.md entry (shots, sets/cast, run ids, duration, weaknesses).
