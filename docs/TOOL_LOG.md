# Tool log: which tool or skill was used and whether it helped
| Date (PST) | Step | Tool / skill | Result |
|---|---|---|---|
| 2026-11-30 22:14 | Vector character | openmontage svg-character-animation (rules: fixed pivots, transform-only motion) + cairosvg | Helped. Seamless joints with two-pass strokes. |
| 2026-11-30 22:30 | Story sourcing, ep01 of the Reddit channel | reddit-search (Arctic Shift playbook), custom reddit-cheating-stories | Helped. 87 posts over 800 words from r/BestofRedditorUpdates 2022-2025; 3 picked. The `permalink` field isn't valid in Arctic Shift, so build the URL from the id. |

## 2026-11-30 23:15 PST — Step 1 (redo): stories in one tight category
- Tool: reddit-search api-playbook (Arctic Shift /posts/search with title= + after/before per half-year; /posts/ids for text). Helped: yes — 70 matches in BoRU.
- Lesson: urllib default UA → 403; use curl UA. Big subs (relationship_advice, AITAH) time out (422) on title search; BoRU works. Save progress per year.
- Output: reddit/stories/batch02.md.

## 2026-11-30 23:35 PST — Step 2: directing research + script story 1
- web research: ReelPantry teardowns (brewstew, NotYourType, hisytstory), YouTube Intro metric, sitcom directing articles → docs/DIRECTING.md. Helped: yes (concrete numbers: shot every 2.6–3.2 s, ~200–228 wpm, cold open).
- OpenMontage skills read: character-animation/script-director, scene-director, edit-director, meta/voice-performance-director, character-animation-qa. Helped: yes — per-line delivery cues, reaction holds, anticipation→action→hold→settle, sample-first TTS gate, QA layers.
- hikayat-skill-router: loaded; mostly for the Arabic channel; QA checklist reused.
- Output: reddit_stories/story1_cake.txt (tagged script).

## 2026-11-30 23:55 PST — Step 3: scripts 2+3, recurring cast
- Scripts story2_driveway / story3_lockscreen written with DIRECTING.md rules (cold open, reaction holds, best moment ~2/3). Tool: own writing + OpenMontage script-director format. Helped: yes.
- cast.py: parameterised vector rig (one code base, 7 archetypes + 3 variants) from husband_svg.py. cairosvg. Helped: yes — no AI images, ~0 Cloudflare neurons.
- Known gap: arms_crossed pose hides arms behind torso; fix when a scene needs it.

## 2026-12-04 01:44-02:10 PST — stories 2+3 kit, Daytona render launch
- Skill c3d-reddit-workflow (loaded): cast/location map, one new character, missing sets only, numeric spot checks + one contact sheet per story. Helped: yes.
- Story 2 fix pass (story2.py + engine): wedding re-dress, plain living room for the other memories, cafe boxes, 3 am clock 3:05 / dinner 8:40, stronger car silhouettes. Kids in the road-trip ending NOT added (car set has only the front row).
- Story 3 (tools/story3.py -> story/story3.json): 40 shots, 4418 frames, framing QA 1 flag (entrance at frame edge, intended). New: character linda; sets bedroom (+hospital re-dress) and lake cabin (+night); screens app `lock`.
- Found public/voice.wav had been overwritten with the story 2 voice; restored to story 1 (md5 e0f883ff...) and added voice_story1/2/3.wav.
- Local stills: arm64 sandbox, so the x86 chs in kaggle/kit does not run locally; stills.mjs without CHROME_PATH uses node_modules/.remotion arm64 headless shell (~15-24 s per still at 0.25 scale).
- `npx remotion bundle` ~110 s (close to the 120 s shell limit). Bundle copied to kaggle/kit/bundle and uploaded as dkit3.tgz (35 MB, ~2 s per box).
- Daytona: queue.sh launched 02:05 PST on both boxes (B1 halves a, B2 halves b). First frames rendered on both within 80 s.

- 2026-12-04 02:19 PST: check Daytona box progress with POST https://proxy.app.daytona.io/toolbox/<sandboxId>/process/execute {"command":"bash -c ...","timeout":30} (old app.daytona.io/api/toolbox path is 404). Pass scripts base64-encoded.

## 2026-12-04 ~06:05 PST — real SFX for Reddit c3d story 2 "The Driveway" + story 3 "Lockscreen"
- Sourcing: Openverse API (`https://api.openverse.org/v1/audio/?q=...&license=cc0,by`) works from the sandbox without a key; returns Freesound HQ preview mp3 URLs (cdn.freesound.org/previews/...-hq.mp3) that download without login. Rate limit: ~20 queries then HTTP 429 — sleep between queries. Freesound sound pages are fetchable (web_fetch) to confirm licence/description (checked: wedding crowd, cafe, dinner, family ambience).
- 27 recordings fetched to reddit/sfx/raw/ (48 kHz stereo wav; 25 CC0, 2 CC BY 4.0); plus ep03/sfx Oculus door_open/door_close/cloth1/paper/tick_soft (CC BY 4.0). Credits: reddit/sfx/credits.csv, reddit/sfx/CREDITS_description.txt (paste into video description).
- Builder: reddit/sfx/build_sfx.py design_storyN.json -> sfx_storyN.wav (+ cues CSV). Only places/trims/filters/levels real samples (no synthesis); beds level by RMS (-43..-49 dBFS), cues by peak (-20..-28 dBFS vs voice peaks ~0 dBFS); ducking from voice envelope (beds -4 dB, cues -2 dB while speaking). Design files: reddit/sfx/design_story2.json, design_story3.json (edit frames/levels there and rebuild).
- Mix/mux: reddit/sfx/mix_story.sh <voice> <sfx> <video_in> <video_out> — video copy; voice+sfx unity sum; gain to -14 LUFS + alimiter -3 dBFS at 192 kHz (2 iterations); AAC 192k 48 kHz; cut to video length; prints loudness and voice-vs-sfx.
- Story 2 result: reddit/episodes/ep01/out/c3d/story2_c3d_sfx.mp4, 147.433 s, -14.1 LUFS, LRA 4.0, true peak -1.9 dBTP; voice -17.4 LUFS vs sfx -44.9 LUFS pre-master (SFX 27.5 LU under voice). 17 cues + 22 bed segments.
- Story 3: sfx_story3.wav ready (147.258 s, 13 cues + 15 bed segments). When the Daytona render lands: `reddit/sfx/mix_story.sh ep03/reddit/c3d/public/voice_story3.wav reddit/sfx/sfx_story3.wav <story3_c3d.mp4> <story3_c3d_sfx.mp4>`.
- Note: story2_c3d.mp4 has 4423 video frames (json says 4424); the remux copies it as-is.

## 2026-12-04 ~07:35-08:10 PST — EP02 voices + story data (3 stories), no render
- Skill c3d-reddit-workflow (loaded): library cast/sets first, one new character (vanessa, owner-approved), numeric spot checks, one sheet per story. Helped: yes.
- Voices: ep03/tools/tts_multi.py (Gemini free tier, model gemini-3.8-flash-tts, <=2 voices/chunk, [tone] tag per line, gaps <=0.25 s, TEMPO=auto). 12 requests (2 + 3 + 7 chunks), all on the bound `gemini` service; no rate/daily limit hit, no key rotation needed. New voice table row OTHERWOMAN = Despina. Helped: yes.
- tts_multi.py/align_story.py read the cast from the script header; the approved scripts name "OTHER WOMAN=" and "INVESTIGATOR=Mr. Hollis", which the parser cannot map, so each voice folder holds script_tts.txt = approved script + one extra header line (HEROINE=... · OTHERWOMAN=... · DAD=Hollis ·). Spoken text unchanged.
- Background jobs: `(setsid nohup bash job.sh &)` survives the shell call in this sandbox; the background shell has no numpy until `pip install numpy` (python3 is /usr/local/bin).
- Whisper: Cloudflare @cf/openai/whisper-large-v3-turbo, 16 kHz mp3 of voice_paced.wav, base64 JSON body via --data-binary @file (reddit/episodes/ep02/voice/whisper.sh). Word match vs script 97.9 / 98.7 / 99.1 % (misses are digits like "26" for "twenty-six"). Helped: yes.
- align: reddit/episodes/ep02/voice/align.sh strips inline "(pause X)" before align_story.py (ep01 timelines kept "(pause" / "0.6)" tokens, which leak "0.6)" into captions; ep01 left untouched for reproducibility).
- Authoring: tools/ep02_lib.py (shared shot/actor helpers) + tools/ep02_story1..3.py -> story/ep02_story1..3.json; engine: vanessa in people.ts/generic.ts, dress `xmas` (party), `car: false` (driveway), screens `profile`, `duo`, `recipe`, call `accent`. ep01 story1-3 JSON regenerate byte-identical (md5 checked).
- Local stills: 0.25 scale, 15-42 s each (two stories in parallel ~30 s each); tools/spotcheck.py = numeric black/blown check.
- Kit: kaggle/kit/bundle replaced with the 6-story bundle; kaggle/kit/dkit_ep02.tgz (bundle_ep02 without .map files, docs, queue_ep02.sh). Not uploaded, no Daytona box started (owner instruction).

- 2026-12-04 08:16 PST: ep02 render launched on B1(a)/B2(b). First launch failed: dkit_ep02.tgz lacked bundle_ep02/*.map (Remotion needs bundle.js.map); uploaded maps.tgz, relaunched OK. Watch task 337467e0 (every 2h from 15:30) fetches+muxes. FIX KIT: include .map files.
- 2026-12-04 10:25 PST: ep02 render had DIED at frame 4 (08:13): nohup child killed when process/execute returned 408. Relaunched with setsid nohup ... </dev/null &; verified alive at frame 8. Lost ~2h. AGENTS.md launch lines fixed.
