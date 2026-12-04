# Project log: حكايات الظل
Newest entries are at the bottom. Times are PST.

## Channel and episodes
- Channel «حكايات الظل»: Arabic 2D animated true jinn stories in the StickBait style (sticker puppets with faces and full bodies).
- ep01 «مدرسة الجن» (8:53, 6 parts): delivered 2026-11-28 with real SFX. Branding (avatar, banner, three A/B thumbnails, three titles) delivered.
- ep03 «حريق الساعة الخامسة» (Kuwait 2004): package received 2026-11-29 (111 shots, 11 locations, voice 532.6 s).

## ep01: problems found and fixes
- About 40% of the synthesized SFX annoyed the owner, so synthesis was banned. Replaced with real recordings (43 samples, ep01/sfx_lib).
- Hiss in the narration came from the TTS voice files themselves (clipped, fricative bursts). Fix chain: adeclick, deesser, a firequalizer HF shelf, then a limiter (manual §6.1).
- Lemo-Opuscar was only cloned and its rules applied; no skill was "installed". The assistant had wrongly implied otherwise.

## ep03: v1 (2026-11-29)
- Voice cleaned: HF spikes 1375 → 349 and sample jumps 22712 → 0. Pauses trimmed (42 cuts, -6.36 s) with the package's intentional silences protected.
- 33 AI images (18 environments, 13 props, 2 redos); characters, cards and text are drawn in code.
- Rendered on GitHub Actions (run 46268844169), 541.2 s, -14.1 LUFS, peak -1.2 dBFS.
- **The owner's review found it full of bugs:**
  1. A man spoke while a woman's mouth moved. Root cause: shot, caption and mouth timing came from the package's script timecodes, which were off from the real voice for 104 of 122 lines (up to 10.5 s).
  2. Hiss still audible (e.g. 0:22-0:23). Root cause: the clock-tick recording had a harsh >5 kHz click every second, plus the narrator's sharp sibilants (س/ص).
  3. It wasn't engaging: too static, weak acting and camera.
- Lesson: never trust package timecodes. Always align the script to the actual voice (Whisper) before animating.

## ep03: v2 fixes (2026-11-29)
- Cloudflare Whisper (whisper-large-v3-turbo) word timestamps, aligned with tools/align.py (ratio 0.98), now drive captions word by word, who talks (mouths move only during that character's words), and shot starts.
- The tick is low-passed at 2.2 kHz (sfx/tick_soft.wav). The voice sibilance limiter (voice/sibilance.py) cut harsh-s frames from 126 to 11, giving voice/ep03_voice_v2.wav.
- Acting and camera:
  - Listeners turn toward the speaker, and speakers gesture.
  - The camera pushes 8-14% with lateral drift.
  - Snap zooms on hot words.
  - Dip-to-black between sequences.
- v2 render: run 46362469799.

## Infrastructure decisions
- GitHub: the private repo mahdizamzam13/hikayat-render is the source of truth and render farm. The free plan runs about 5 jobs in parallel; a full run takes about 45 min, with the final encode about 20 min.
- Images: Cloudflare Workers AI free tier (account mahdizamzam1381@gmail.com, flux-2-klein-4b at 1280x720), to save the assistant's quota. Gemini image models have no free quota on the owner's key.
- Voices: Gemini TTS with the owner's key (cast in docs/voice_cast.md). Fresh TTS was tested and wasn't cleaner than the cleaned original.
- 2026-11-29 22:30: ep03 v2 delivered (541.2 s, -14.1 LUFS, peak -1.3 dBFS). The lip-sync check on frames passed (the correct speaker's mouth). Waiting for owner feedback.
- 2026-11-29 22:31: per the owner, the assistant no longer views preview frames; owner review plus automatic checks replace it.

## 2026-12-03 ~14:10 PST — c3d story 2 "The Driveway" authored (render-ready, NOT pushed)
- tools/story2.py → story/story2.json: 44 shots, 4424 f (147.45 s), legacyEnd 0, voice reddit/episodes/ep01/voice/story2/voice_paced.wav (existing timeline.json reused, no Whisper).
- Cast (library only): Claire=nora, Mark=derek, Lisa=tessa, Jen=priya, Daniel=sam, lawyer=walter. Sets: kitchen, night (dinner + 3 am via bedNight regrade), party (memory flashbacks/wedding), apt, bakery (café), car, NEW driveway(+garage pocket).
- Story selection: input prop {"story":"story2"} (default story1 — story 1 unchanged). Workflow reddit-c3d.yml: stills/render honour the story input.
- QA: framing flags 2 (deliberate exits). Local sandbox stills (GitHub unavailable): sheet reddit/episodes/ep01/out/c3d/story2_stills_sheet.jpg; one fix round (s0 framing, s1b car shot, s20b phone insert instead of the N+D wedding photo, car-seat occlusion in s28).
- BLOCKED: GitHub account mahdizamzam13 suspended (push + Actions 403). Commits are local only.
