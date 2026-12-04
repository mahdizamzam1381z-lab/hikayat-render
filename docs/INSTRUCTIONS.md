# Production instructions & corrections log (حكايات الظل)
The governing manual is docs/MANUAL_v2_fa.md. Every new correction or instruction from the channel owner is appended here **with its date**, then applied in code and committed. Newer entries win over older ones and over the manual where they conflict.

## 2026-11-29
- Pauses: trim useless pauses on the voice before animating, keeping silences the package marks as intentional, and report the before/after (manual §13.1).
- End: the last 15 s invite the viewer to the next story, with an end card holding space for YouTube End Screen elements (manual §13.2).
- Hiss: there must be no hiss. Measure the final mix and report the numbers.
- Images: generate with Cloudflare Workers AI (tools/cf_image.py, gen-images workflow) instead of Hark's image tool, to save quota.
- Rendering: on GitHub Actions (render-ep03 workflow).
- Voices (Gemini TTS): see docs/voice_cast.md. The narrator is Charon.

## 2026-11-29 (owner review of the ep03 render)
- The video was full of bugs. Lip-sync was wrong (a man spoke while a woman's mouth moved), it wasn't engaging, and there was still hiss (for example at 0:22-0:23).
  - Root cause of the lip-sync: the package's script timecodes were off from the real voice for 104 of 122 lines (up to 10.5 s). Fix: tools/align.py aligns the script to Whisper word timing (voice/whisper_words.json) and produces voice/aligned_lines.json, which drives captions, who talks, and shot timing.
  - Hiss: the clock-tick recording had a harsh >5 kHz click every second, so it is now low-passed at 2.2 kHz (sfx/tick_soft.wav). Narrator sibilants are reduced by voice/sibilance.py into voice/ep03_voice_v2.wav (harsh frames 126 → 11).
  - Still to do: livelier direction (more motion and acting, camera language), using the installed skills (claude-motion, claude-animation-base QA, OpenMontage character QA).
- Applied (v2 render):
  - Whisper-aligned lines drive captions word by word, mouths (they move only while that character's words are spoken), and shot timing.
  - Listeners turn toward the speaker, and speakers gesture (point/shrug).
  - The camera moves more (8-14% push plus a lateral drift).
  - Snap zoom-ins on hot words (numbers, النار, حريق, الخامسة, الجن...).
  - Dip-to-black between sequences.
- 2026-11-29 (owner): **Don't skip the preview frames.** The assistant must still look at the preview contact sheet before every render, because v1 shipped with many bugs. Automatic checks (speaker in frame, head bbox, caption overlap) are added on top, never instead.
- 2026-11-29 22:31 (owner, overrides the entry above): **the assistant doesn't need to look at the preview frames** (to save quota). Rely on the automatic checks, and the owner reviews the render. ep03 v2 was delivered at the same time (run 46362469799).

## 2026-11-29 23:39 (owner)
- **From now on the assistant writes the scenarios (scripts) and makes the voices too**, and all of it runs in GitHub workflows.
  - The script goes in episodes/epNN/script/script-ar.txt, in the same format as the ep03 package: `[m:ss] SPEAKER: text`, scene headers `[m:ss] SNN — title`. Shots go in shots-master.csv.
  - The voice comes from the make-voice workflow (tools/tts.py, Gemini TTS, one call per line, so who speaks and when is exact). It's cleaned with tools/clean_voice.sh and writes voice/aligned_lines.json.
  - Repo secrets needed: GEMINI_API_KEY (and CF_API_TOKEN / CF_ACCOUNT_ID for images).

## 2026-11-30 (English Reddit channel, 10 s test)
- The character on screen must be exactly the approved design (chars/B1.jpg). Cut the approved art into layers; redraw only the eyes, brows and mouth, in the same places and with the same line weight. Never redraw the character from scratch.
- Editing: no hard cuts with shake in the middle of a sentence. Use soft camera moves (pan or push-in) and cut only on sentence boundaries.

## 2026-11-30 (character rig)
- Build every character from separate parts: head, torso, upper arm, forearm and leg. Joints must overlap: rounded shoulder caps, a neck hidden under the head, and a rounded elbow end, so movement leaves no seam.
- Eyes, brows and mouth are redrawn separately over the art, in the same places.
- Source art: a T-pose generated with the approved design as the reference.

## 2026-11-30 22:05 PST (owner): character parts must be GENERATED, not cut out
- Each body part is generated as a separate, complete image like the owner's paper-doll reference sheet. Use the approved design as the reference (Cloudflare klein, `--ref`), with rounded capsule-shaped joint ends.
- Cutting the parts out of one drawing is retired, because it caused cut-offs under the chin and at the joints.
- Generating the whole sheet in one image fails (characters get mixed), so generate one piece at a time and retry any piece that comes out wrong.
- Reference implementation: reddit/chars/husband/puppet3.py (assembly, palette normalization, repainted eyes, brows and mouth).

## 2026-11-30 22:05 PST (owner): tool list
- Installed: auto-editor, PySceneDetect and yt-dlp, plus these cloned into skills_src: whisperX, silero-vad, LottieFiles motion-design-skill, ffmpeg-skill, claude-shorts, hyperframes, claude-eyes, Barty-Bart motion-graphics, claude-motion-design, awesome-claude-video-skills.
- Selection notes are in docs/TOOLS.md.

## 2026-11-30 22:10 PST (owner): keep improving with the tools I give you
- When the owner hands over tools or skills, use them in the work. Read each SKILL.md before using it, and prefer them over hand-rolled code. Keep docs/TOOLS.md up to date.
- Character style test: a flat-vector adult-sitcom style (in the spirit of Family Guy or American Dad, original characters), drawn as SVG in code: reddit/chars/vector/husband_svg.py. Limbs are drawn in two passes (all outlines, then all fills), so joints have no seams.

## 2026-11-30 22:24 PST (owner): actually use the provided tools and log them
- For each step, use the owner's tools and skills. Record which one was used and whether it helped in docs/TOOL_LOG.md.
- Work step by step. Step 1: three cheating stories from one close category.

## 2026-11-30 22:58 PST — Reddit episode story picks
- Each episode: one tight category (e.g. best friend + my spouse), all stories the same type.
- Story 1 must be the strongest; the others must be solid (complete, clear ending) but needn't be top tier.

## 2026-11-30 23:22 PST (Reddit channel)
- Stories 1 script approved; write stories 2 and 3 the same way.
- Characters: build a FIXED, distinctive recurring cast usable in every future story (names change per story, designs and voices don't).
## 2026-11-30 23:23 PST
- Voices must be the SAME in every video: one fixed Gemini voice per cast member, names recorded in docs/reddit_cast.md. Every line must carry a tone/delivery cue.
- When scripts are done, tell the owner so he provides the Gemini key for TTS.

## 2026-12-01 03:00 PST — Reddit EP01 v1 review (owner)
- Backgrounds missing in v1 (cause: *.jpg gitignored → engine fell back to flat colour). Fix: bgs force-tracked; engine now aborts if a background is missing.
- Characters must MOVE like a short film: entrances, walking across rooms, approaching, exits, gestures, reactions — and actually use the animation skills provided (ClaudeAnimationBase: anticipation, slow-in/out, overshoot, overlap, no twinning; line-art-animation gait; OpenMontage character-animation-qa motion check).

## 2026-12-03 (owner): industrial-engineer rule
- "Act like an industrial engineer: spend as little Hark quota as possible, but never lower quality; outsource heavy work."
- Applied: heavy compute (stills QA, final render) runs on GitHub Actions (reddit-c3d.yml); speech-to-text on Cloudflare Whisper; effort goes into a reusable data-driven engine (reddit/c3d: sets + cast + presets, one story JSON per story).

## 2026-12-03 08:30 PST (owner): use the skills
- "Definitely use the skills to raise quality."
- For the cartoon-3d Reddit stories apply: cartoon-3d-short; claude-animation-base (emotions/acting, contact-sheet/strip/crop QA, common failures); claude-motion (timing/easing/stagger, review loop); lemo-opuscar (pose-to-pose, settle, secondary motion); line-art-animation (walk-cycle timing); huashu-art-motion (director shot rules, six-failures checklist); tvhead-video §3 "Check the pictures" + Pitfalls.

## 2026-12-03 13:22 PST (owner): keep the cast and locations as a fixed library
- "Keep the characters fixed, and the locations too, since you may want to use them later."
- Applied: the cartoon-3d cast (`reddit/c3d/src/c3d/people.ts`) and sets (`SET_INDEX` in the c3d engine) are a permanent library, listed in `docs/C3D_LIBRARY.md`.
  - Never redesign or delete an existing character or set. A design change only with the owner's say-so.
  - New stories reuse library characters (recast by role, same design and same Gemini voice from `docs/reddit_cast.md`) and library sets first; build a new character or set only when no existing one fits, then add it to the library.

## 2026-12-03 13:27 PST (owner): new locations / characters are allowed
- "If a story needs other locations or different characters, build them; that's fine."
- Still: never change an existing design; every new one is added to `docs/C3D_LIBRARY.md`. (Narrowed at 13:32, below.)

## 2026-12-03 13:32 PST (owner): quota-saving casting and location rule (supersedes 13:27 where they differ)
- "To save quota, cast from the fixed library first; AT MOST ONE new character per story (only if no library character fits); after the next 3 videos the cast should be complete and frozen. Locations: reuse every library set that fits and build ONLY the missing ones (e.g. need 4, have 3 → build 1); prefer re-dressing/regrading an existing set when possible."
- Applied to story 2 "The Driveway": no new characters; one new set (driveway exterior + garage pocket); the bedroom became the night dining room regraded (`bedNight`), the lawyer's office the farmhouse kitchen by day. Workflow in `docs/C3D_WORKFLOW.md`.

## 2026-12-04 01:44 PST (owner): story 2 fix pass, story 3, per-story voices, Daytona render
- Story selection by input prop `story` (story1/2/3), each story JSON names its voice (public/voice.wav = story 1 kept for reproducibility; voice_story1/2/3.wav). One bundle holds all stories.
- AGENTS.md (= CLAUDE.md = GEMINI.md) describes the Daytona render boxes; first line points to STORY_GUIDE.md (read before choosing a story or writing a script).
- Render on Daytona (2 boxes 4c/5GB, free tier), never print keys, no GitHub push (account suspended).

- 2026-12-04 07:24 PST: categories rotation in docs/CATEGORIES.md; next episodes male POV (wife cheats); ep02 batch stays wife POV.

## 2026-12-04 (SHORTS AI): vertical engine Short3D (SHORTS_GUIDE.md section 5)
- src/Root.tsx: second composition `Short3D` 1080x1920 (Cake3D 1920x1080 unchanged). Film.tsx reads the canvas size from useVideoConfig(); bloom mip chain sized on the short side (identity for both).
- Captions.tsx: vertical = centred 92 px uppercase block in the 60-74 % band, out of the right 15 %, current word yellow.
- tools/author.py: `vertical()` switches frame() to 9:16 (VSIZE/VFOV, heads ~36 % from the top, WIDE -> MW, subject 5 % left of centre) and qa_framing() to 1080x1920 with flags BOTTOM20 / RIGHT15 / CAPTION / NOT_UPPER_MID. Landscape output is unchanged when vertical() is not called.
- tools/short_lib.py: per-Short helper (voice in reddit/episodes/shorts/<key>/voice/, JSON voice = voice.wav as copied by the workflow). First test: tools/s00_test.py (10 s).
- Workflow `.github/workflows/shorts-c3d.yml` (copy of reddit-c3d.yml): inputs `comp` (Cake3D | Short3D) and `ks` (chunk list, e.g. [0,1] for 2 parts). Repo: hikayat-render, branch shorts-c3d (owner 2026-12-04: reuse the existing repo, do not touch the other channel's files).
