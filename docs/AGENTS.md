Before choosing a story or writing a script, read STORY_GUIDE.md.

# AGENTS.md — rendering the cartoon-3D Reddit stories on the Daytona boxes
(Same file is saved as CLAUDE.md and GEMINI.md. Written 2026-12-04. Newer dated entries in docs/INSTRUCTIONS.md win.)

## Purpose
English animated Reddit-story channel ("cartoon-3d-short" style, 1920x1080, 30 fps, English karaoke captions, voice only:
no synthesized SFX or music). A Remotion + three.js engine plays one JSON per story. These boxes only RENDER video parts
from a prebuilt Remotion bundle; authoring happens in the repo (ep03/reddit/c3d: src/c3d/*.ts engine, tools/storyN.py ->
story/storyN.json).

## Folder layout on each box: /home/daytona/w
| Path | What |
|---|---|
| bundle/ | Remotion bundle (all stories in one; select with `--props '{"story":"storyN"}'`). public/ holds voice.wav (= story 1), voice_story1.wav, voice_story2.wav, voice_story3.wav |
| nm/node_modules | node deps (@remotion/cli etc.). Run the CLI as `node nm/node_modules/@remotion/cli/remotion-cli.js` |
| chs/chrome-headless-shell-linux64/chrome-headless-shell | headless Chrome. ALWAYS pass `--browser-executable=$PWD/chs/...`: remotion.media download is blocked on these boxes |
| r3.sh | older one-part script (story 1): `bash r3.sh START END` -> part.mp4, timing.json, DONE. It re-extracts dkit.tgz (old bundle) and then dkit3.tgz (current 3-story bundle + docs); keep dkit3.tgz on the box |
| dkit3.tgz | current kit: bundle/ (stories 1-3), docs, queue_a.sh / queue_b.sh |
| queue.sh | sequential queue for this box (story 2 then story 3 halves), see below |
| AGENTS.md / CLAUDE.md / GEMINI.md / STORY_GUIDE.md | these docs |

Composition id: `Cake3D` (one composition; duration comes from the chosen story).
Props: `{"story":"story1"|"story2"|"story3"}` (default story1), `"noaudio":true` to render silent parts (mux the voice later),
`"nocap":true` hides captions (normally keep captions).
Frame counts: story1 5922, story2 4424, story3 4418 (frames 0..N-1).

## Library rules (owner, hard)
- Characters are a FIXED library (src/c3d/people.ts, docs/C3D_LIBRARY.md): never redesign or delete one. Cast every role
  from the library by archetype first (heroine nora, husband derek, best friend tessa, good guy sam, friend priya, older
  woman kapoor, older man walter, linda (older woman b), baby/kid, 4 party guests). Names change per story, designs and
  Gemini voices (docs/reddit_cast.md) never change.
- At most ONE new character per story, only if no library character fits; add it to people.ts + C3D_LIBRARY.md + a fixed
  voice in reddit_cast.md. It then stays forever.
- Locations: reuse library sets (SET_INDEX in src/c3d/generic.ts); build only the missing ones; prefer re-dressing
  (story `dress` keys) or a night/light regrade over a new build.
- Never lower quality (no lower crf/resolution/fps, no disabled post effects) to save time. No graphic or minors-related
  content changes to scripts.

## Render a frame range (one part)
```
cd /home/daytona/w
CH=$PWD/chs/chrome-headless-shell-linux64/chrome-headless-shell
node nm/node_modules/@remotion/cli/remotion-cli.js render bundle Cake3D OUT.mp4 --frames=A-B --muted --concurrency=4 \
  --crf=16 --pixel-format=yuv420p --gl=swangle --timeout=240000 --browser-executable=$CH \
  --props='{"noaudio":true,"story":"storyN"}' --log=info > OUT.log 2>&1
```
`--frames=A-B` is inclusive. Run long jobs with `nohup ... &` (the toolbox call limit is ~120 s per shell call), then poll
files (DONE_*, logs), not the process.

## Split across 2 boxes
Split each story at its midpoint: box 1 renders 0..M-1, box 2 renders M..N-1 (story2 M=2212, story3 M=2209). Both
boxes run their queue at once. queue.sh (per box) renders its half of story 2, then its half of story 3, writing
s2_a.mp4 / s3_a.mp4 on box 1 and s2_b.mp4 / s3_b.mp4 on box 2, a timing json per part (t_s2_a.json ...), and
touches DONE_s2 / DONE_s3 when that story's part is finished.

## Concat + mux (on any machine with ffmpeg)
```
printf "file 's2_a.mp4'\nfile 's2_b.mp4'\n" > l2.txt
ffmpeg -f concat -safe 0 -i l2.txt -c copy s2_video.mp4
ffmpeg -i s2_video.mp4 -i bundle/public/voice_story2.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest story2.mp4
```
Check: frame count = story frames, duration matches the voice (story2 147.45 s, story3 147.26 s), no black frames at the
seam (the split is a plain frame cut, both halves share the same bundle).

## Limits (Daytona free tier)
- 4 vCPU per box, 10 GiB RAM for the whole org -> 2 boxes of 4 vCPU / 5 GB. `nproc` shows the host (48), ignore it;
  keep `--concurrency=4`.
- 10 GB disk per box. Boxes auto-stop when idle; files in /home/daytona/w persist across stop/start.
- remotion.media (browser download) is blocked: always `--browser-executable`.

## Costs and speed
- vCPU $0.0504/h, RAM $0.0162/GiB/h -> one 4c/5GB box ~ $0.283/h, two boxes ~ $0.57/h.
- Measured (story 1 test, 450 frames per box): 1827-1888 s per box = ~4.2 s/frame per box, 2.11 s/frame wall on 2 boxes.
  A ~4420-frame story = ~2.6 h wall on 2 boxes (estimate), ~ $1.5.

## Secrets
Never print, echo, log or commit API keys (DAYTONA_API_KEY, GEMINI_API_KEY, CF tokens). Do not push to GitHub (the
account is suspended).

## Story categories (owner rule 2026-12-04)
Read docs/CATEGORIES.md: 12 cheating categories, take the NEXT one in order on each new request; from the episode after ep02 the narrator is a MAN whose wife/girlfriend cheats.

## EP02 render (added 2026-12-04; voices + story data ready, NOT rendered yet)
Stories (prop `story`): `ep02_story1` "The Dinner Photo" 5123 frames (170.76 s), `ep02_story2` "The Knock" 4786 frames
(159.55 s), `ep02_story3` "The Recipe Video" 5039 frames (167.95 s). Voices in bundle public/: voice_ep02_story1/2/3.wav.
Kit: `kaggle/kit/dkit_ep02.tgz` (repo workspace) = `bundle_ep02/` (one bundle: ep01 story1-3 + ep02 story1-3, identical
ep01 JSONs), these docs, `queue_ep02.sh`. It does not touch `bundle/`, `r3.sh` or `dkit3.tgz` on the box.
Split (2 boxes, plain frame cut at M = N/2): story1 a 0-2560 / b 2561-5122; story2 a 0-2392 / b 2393-4785;
story3 a 0-2518 / b 2519-5038. Box 1 renders all "a" halves, box 2 all "b" halves, in story order.
Boxes (existing, 4c/5GB): B1 `6f0832bd-7270-47d4-a33a-d43b907e3851`, B2 `e52f002a-d331-4a87-af00-8f27c0757f39`.

Launch (from the Hark sandbox; the Daytona key is injected by the proxy, never print it):
```
API=https://app.daytona.io/api; TB=https://proxy.app.daytona.io/toolbox
B1=6f0832bd-7270-47d4-a33a-d43b907e3851; B2=e52f002a-d331-4a87-af00-8f27c0757f39
for B in $B1 $B2; do curl -s -X POST $API/sandbox/$B/start; done            # wait until state=started
for B in $B1 $B2; do curl -s -X POST "$TB/$B/files/upload?path=/home/daytona/w/dkit_ep02.tgz" -F file=@kaggle/kit/dkit_ep02.tgz; done
ex(){ curl -s -X POST "$TB/$1/process/execute" -H 'Content-Type: application/json' -d "{\"command\":\"bash -c '$2'\",\"timeout\":60}"; }
for B in $B1 $B2; do ex $B "cd /home/daytona/w && rm -rf bundle_ep02 && tar xzf dkit_ep02.tgz && ls bundle_ep02/public"; done
ex $B1 "cd /home/daytona/w && setsid nohup bash queue_ep02.sh a > q_ep02_a.log 2>&1 < /dev/null &"  # setsid REQUIRED: plain nohup dies when execute returns
ex $B2 "cd /home/daytona/w && setsid nohup bash queue_ep02.sh b > q_ep02_b.log 2>&1 < /dev/null &"
```
Single part by hand (same flags as above): `node nm/node_modules/@remotion/cli/remotion-cli.js render bundle_ep02 Cake3D e1_a.mp4
--frames=0-2560 --muted --concurrency=4 --crf=16 --pixel-format=yuv420p --gl=swangle --timeout=240000
--browser-executable=$CH --props='{"noaudio":true,"story":"ep02_story1"}' --log=info`.
Progress: poll files, not processes: `ls DONE_e*` (DONE_e1_a ... DONE_ep02_a when the box's queue ends), tail `e1_a.log`;
`t_e1_a.json` holds rc + seconds. Estimate (from story 1 test, 2.11 s/frame wall on 2 boxes): ~14,950 frames = ~8.8 h wall, ~$5.
Fetch: `curl -o e1_a.mp4 "$TB/$B1/files/download?path=/home/daytona/w/e1_a.mp4"` (same for b on B2), then concat + mux:
```
printf "file 'e1_a.mp4'\nfile 'e1_b.mp4'\n" > l1.txt && ffmpeg -f concat -safe 0 -i l1.txt -c copy e1_video.mp4
ffmpeg -i e1_video.mp4 -i bundle_ep02/public/voice_ep02_story1.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest ep02_story1.mp4
```
Check: frames = 5123 / 4786 / 5039, duration = voice, no black frames at the seam. Stop both boxes when done.
