# Work log (newest last). One line per decision/result.
- 2026-11-29: Repo created; render-short + install-tools workflows; falcon-short stills OK.
- 2026-11-29: Competitor study: NabeehTV long "what if" videos cut into numbered Shorts. Owner approved a long pearl-diver video with our host.
- 2026-11-29: Gemini key can't be put into GitHub secrets by Hark; voice made in Hark and committed (pipeline skips TTS when voice.wav exists).
- 2026-11-29: Owner: long videos are 16:9; narrator voice only.
- 2026-11-30: pearl-long rendered (run 46381139825), thumbnail/title/description made; download shared via gofile.
- 2026-11-30: Owner asked that all work be recorded in the repo/workflows so another AI can continue: added HANDOFF.md, AGENTS.md, docs/CHANNELS.md, docs/RUNS.md; render-short and install-tools now append every run to docs/RUNS.md automatically.
- 2026-11-30: Next long video chosen: caravan-long «لو كنت في قافلة حج قبل مية سنة». Owner wants it started only after Hark's daily quota resets (scheduled 2026-11-30 18:50 PST). Not started yet.
- 2026-11-30: caravan-long started (Hark, after reset): script 6 ch / 99 lines (N_chapters.txt, N.txt), SOURCES.md (Aramco World, UNESCO, BM, EHNE/Sorbonne, QDL, LoC, Darah via Sabq, GASTAT), voice made in Hark (Gemini Sadaltager, 6 chapters, ~8:00 raw before silence cut) committed. Next: animation (world_caravan.js + parts/), then render-short voice→stills→render.
- 2026-11-30: caravan-long animation v1 written: world_caravan.js (desert, camel, camelLine, horseRider, fort+birka, tents/fence/germs, rails/loco/wagon, oldCar, plane, skyline, houseDoor, mapCard/tPill/clockDial), world_kit.js = pearl-long world_pearl.js unchanged (helpers), plan.txt 99 shots (one per sentence), parts/cam1.js + sc0-6.js, mix.py (wind/night/murmur ambience by set + SFX). Mock-canvas run: no JS errors in 99 shots. Next: CI voice → stills QA.
