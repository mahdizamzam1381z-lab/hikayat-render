# Tools and skills (what we use and why)

Installed by workflow **install-tools** (`scripts/tools.txt` → `tools/`, Python → `.venv-tools`, Node → `tools/webkit`). Runs automatically when tools.txt or install_tools.sh changes; render-short uses them with `tools=true`.

## From the owner's list (2026-11-30) — taken
| Tool | Why for us |
|---|---|
| kajisho5/ffmpeg-skill | 42 ffmpeg tools + output checks for encode, loudness, crops |
| AgriciDaniel/claude-shorts | scoring/cutting long videos into Shorts, cuts on natural pauses → our 6 Shorts per long video |
| moritzkremb/claude-eyes | indexes frames, on-screen text, cuts, audio so an agent can "watch" a render → QA (rule R17 full-speed watch) |
| iart-ai/motion-skills, Barty-Bart/motion-graphics, howseen-ai/claude-motion-design | motion-design rules for code animation (HTML/Playwright like our engine) |
| nateherkai/herk-edit-kit | storytelling plan + HyperFrames motion graphics for Shorts |
| zhuyansen/awesome-claude-video-skills | reference list |
| yt-dlp (pip) | download competitor videos/subs for style study |
| PySceneDetect (pip) | detect cuts/static shots in our renders (QA "too many static shots") |
| silero-vad, auto-editor (pip) | find/trim silences in voice before retime |
| already had | hyperframes, remotion skills, gsap-skills, LottieFiles motion-design-skill, whisperX, FFmpeg, GSAP, lottie-web |

## Not taken (why)
- openai/whisper: whisperX already covers it, faster with word timestamps.
- MotionClone, talsiach/take-one: AI-generated imagery / paid services; channel rule = code-drawn only.
- ghost-editor, browser-use/video-use, yap-studio: built for talking-head raw footage; we have none.
- uncut, yap-studio, davinci-resolve-mcp: desktop/macOS apps, can't run in CI.
- remotion (framework), editly, OpenTimelineIO, threejs-skills, motion (React): different engine (we render canvas via Playwright); 3D not used.
