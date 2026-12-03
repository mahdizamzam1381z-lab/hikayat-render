# HANDOFF — read this first (for any AI or person picking up this repo)

Owner: YouTube channel **دهاء التاريخ** (@dahaatarikh, channel id `UCssmXN2qe_43keL7C9e6J0Q`). Owner talks in Persian; videos are Arabic (simple Saudi, light Najdi).
This repo makes the channel's animated videos end to end: script → voice → code-drawn 2D animation → mix → subtitles → MP4, with the heavy work on GitHub Actions.

## Channel rules (never break)
- Shorts: formula «لو… صار عندك…» / «كيف …؟», 85–90 s vertical 1080x1920. Long videos: NabeehTV-style «لو كنت/لو عشت…» second-person survival story, **16:9 1920x1080**, ~6–8 min, ~8 time-labelled chapters (NabeehTV style, see docs/NABEEH_STYLE.md §0) cut into 6 un-numbered Shorts.
- Second person «أنت»; the brand host character (helpers.js `person({head:'arab'})`, world.js `host()/HOST()`) plays "you". Narrator voice only (Gemini TTS, voice **Sadaltager**); no character voices.
- Animation drawn in code only. **No AI imagery. No music** (ambient SFX only). On-screen tag «مشاهد تمثيلية».
- Real facts only, from institutional sources, logged in `films/<film>/SOURCES.md`; hedge single-source claims.
- Nothing Iran/Persia-related. No spoken CTA/«اشترك», no comment question, no outro in the narration.
- Full craft rules: `RECIPE_AFLAJ_STANDARD.md`, `MANUS_RULES.md` (owner's reviewer rules win on conflict), `ANIMATION_QUALITY.md`, `HOST_RIG.md`, `MANUS_LESSONS.md`.

## How to make a video
1. `sh scripts/new_film.sh <name>` (or copy `films/pearl-long` for a long video), write `N.txt` (narration, one sentence per line; long videos also `N_chapters.txt` with `## n | title`), `SOURCES.md`.
2. Voice: either commit `voice.wav` (made anywhere with Gemini TTS, see `tts.py`; pipeline then skips TTS) or set repo secret `GEMINI_API_KEY` and let CI make it.
3. Write `shots.js`, `shots_list.txt`, `world.js`, `scenes.js`, `mix.py` (long video: edit `plan.txt`, `parts/`, `world_pearl.js`, then `python3 build.py`). Frame size from `films/<film>/size.txt` (default 1080x1920).
4. Actions → **render-short** (`render.yml`): `mode=voice` (cut + Whisper timing + align → `times.json`, committed back; `retime=true` for 2 s floor) → `mode=stills` (QA contact sheets) → `mode=render` (final MP4 + .srt). Outputs on branch `out/<film>` (MP4 >95 MB is split into `.part*`, join with `cat`) and as the run artifact (14 days).
5. Cover (thumbnail): follow docs/THUMBNAILS.md. Compose it in code with `scripts/cover_scene.py` (big host face ≥40% height with exaggerated emotion + one story object + ≤4 words, night-blue vs warm-orange, rim glow; add a scene function per film, then a preset). Old `scripts/thumbnail.py` (frame grab + 2 lines) is deprecated — it produced the weak covers.

## Tools
`tools.yml` (install-tools) installs the 27 motion/directing skill repos in `scripts/tools.txt` + Python/Node packages, cached; `render-short` with `tools=true` loads them.

## Status (keep this updated)
- falcon-short: stills QA passed in CI (run 46369709424).
- pearl-long «لو كنت غيص لؤلؤ في الخليج… 4 شهور تحت البحر!»: DONE 2026-11-30, 1920x1080, 6:53, run 46381139825. Chapters in `films/pearl-long/CHAPTERS.json`. Known weak spots: sparse interiors, cross-legged sitting reads as standing. Not yet: 6 vertical chapter Shorts, Manus review.
- Open decisions for owner: unlist the two jinn long videos on this channel (`i_4k2z_svvI`, `gaT7w_TSyKE`) and move them to the jinn channel; repo private (2,000 Actions min/month) vs public.
- caravan-long «لو كنت في قافلة حج قبل مية سنة»: DONE 2026-11-30, 1920x1080, 6:45, render run 46567425599 (MP4 on branch out/caravan-long). Publish kit: films/caravan-long/publish/ (thumbnail.jpg, youtube.md with title/chapters/gofile link). Known weak spots: wide shots have small figures, camels simple, some scenes static. Not yet: 6 chapter Shorts, owner review.
- hadama-long «الساعة 3 الفجر… والمطر بدأ يهدّ البيوت! (سنة الهدامة 1934)»: DONE 2026-11-30, 1920x1080, 6:21, voice run 46582587927, stills 46583330394, render 46583730233 (MP4 on branch out/hadama-long, files named caravan-long-final.mp4.part* — join with cat and rename; encode.sh NAME fixed since). First film written to docs/NABEEH_STYLE.md: 8 clock-time chapters (CHAPTERS.json), REVIEW.md. Publish kit films/hadama-long/publish/ (thumbnail.jpg, youtube.md with chapters, sources, 6-Shorts plan, gofile https://gofile.io/d/BAsWF0cz). Local stills QA works in Hark: playwright headless-shell + 5 debian libs in /tmp/chlib (LD_LIBRARY_PATH). Known weak spots: collapse shots small/behind walls, roof cutaway is a 3-line lecture, ch7 short, rain noise makes the MP4 large (215 MB). Not yet: 6 Shorts, owner review.
- hadama-long covers v2 (2026-11-30): publish/cover_v2_a/b/c.jpg made with scripts/cover_scene.py after the owner said the covers were weak; pairing in publish/youtube.md. Not yet: owner review / YouTube Test & Compare of the 3.
- well7-long «الساعة 11 الليل… والبئر انفجر! (بئر الدمام رقم 7، 1937)»: DONE 2026-12-01, 1920x1080, 5:21, voice run 46800009139, render 46800620026 (MP4 on branch out/well7-long as .part*, join with cat), gofile https://gofile.io/d/PFApX39Q. 8 clock chapters (CHAPTERS.json), SOURCES.md. Covers publish/cover_a/b/c.jpg (AI art + text_block), publish/youtube.md (3 titles, chapters, promo title). Promo Short via make_promo.sh (ch1+ch2, 77 s, end card), gofile https://gofile.io/d/2KA8mbqN. Not yet: owner review, 6 chapter Shorts. Known weak spots: many rig-floor shots look alike; ch8 voice from gemini-2.5 fallback (slightly different tone).
- 2026-12-03 retention/cover diagnosis: docs/RETENTION_DAHAA.md (rules R1–R14, check before TTS), docs/COVER_DAHAA.md (rules C1–C9; cover art now made by the owner on Infinall from our English prompts, no generate_image), docs/DIAGNOSIS_FA.md (owner summary). Every new long script and cover must pass both files.
- rahma-long «سنة الرحمة 1337هـ / 1918–19 في الرياض»: SCRIPT ONLY (films/rahma-long/script.txt, 865 words ≈ 6:10, SOURCES.md, publish/youtube.md with 3 titles + 3 Infinall cover concepts). Not yet: owner review, N.txt/N_chapters.txt split, voice, animation.
- Logs: decisions `docs/LOG.md`, every Actions run `docs/RUNS.md` (auto), channel context `docs/CHANNELS.md`.
