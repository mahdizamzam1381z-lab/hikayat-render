# HANDOFF — read this first (for any AI or person picking up this repo)

Owner: YouTube channel **دهاء التاريخ** (@dahaatarikh, channel id `UCssmXN2qe_43keL7C9e6J0Q`). Owner talks in Persian; videos are Arabic (simple Saudi, light Najdi).
This repo makes the channel's animated videos end to end: script → voice → code-drawn 2D animation → mix → subtitles → MP4, with the heavy work on GitHub Actions.

## Channel rules (never break)
- Shorts: formula «لو… صار عندك…» / «كيف …؟», 85–90 s vertical 1080x1920. Long videos: NabeehTV-style «لو كنت/لو عشت…» second-person survival story, **16:9 1920x1080**, ~6–8 min, split into ~6 chapters that each work as a standalone Short.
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
5. Thumbnail (NabeehTV style): clean frame of the video + 2 short lines, white then yellow, Tajawal ExtraBold, thick black outline, 1280x720.

## Tools
`tools.yml` (install-tools) installs the 27 motion/directing skill repos in `scripts/tools.txt` + Python/Node packages, cached; `render-short` with `tools=true` loads them.

## Status (keep this updated)
- falcon-short: stills QA passed in CI (run 46369709424).
- pearl-long «لو كنت غيص لؤلؤ في الخليج… 4 شهور تحت البحر!»: DONE 2026-11-30, 1920x1080, 6:53, run 46381139825. Chapters in `films/pearl-long/CHAPTERS.json`. Known weak spots: sparse interiors, cross-legged sitting reads as standing. Not yet: 6 vertical chapter Shorts, Manus review.
- Open decisions for owner: unlist the two jinn long videos on this channel (`i_4k2z_svvI`, `gaT7w_TSyKE`) and move them to the jinn channel; repo private (2,000 Actions min/month) vs public.
- caravan-long «لو كنت في قافلة حج قبل مية سنة» (16:9, 6:45, 6 chapters, 99 shots): script, SOURCES.md, voice, animation (world_caravan.js + parts/), mix DONE; voice run 46566032496 + stills QA 46566774540 OK; QA fixes pushed (2af4005); render run 46567425599 started 2026-11-30 ~19:55 PST. Publish kit: films/caravan-long/publish/youtube.md (title, chapters 0:00/1:11/2:01/3:05/4:12/5:27), cover via scripts/thumbnail.py. Not yet: cover image, gofile link, 6 chapter Shorts.
- Logs: decisions `docs/LOG.md`, every Actions run `docs/RUNS.md` (auto), channel context `docs/CHANNELS.md`.
