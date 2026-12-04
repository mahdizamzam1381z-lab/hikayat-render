# Video tools (owner's list, 2026-11-30)
Used in the pipeline:
- whisperX: word-level timestamps for captions and lip-sync. Cloudflare Whisper remains the default because it runs without a GPU.
- auto-editor and silero-vad: trim the dead pauses between TTS lines (manual §13).
- PySceneDetect and yt-dlp: study the cut rhythm of reference channels.
- claude-eyes: index a render (frames, OCR, cuts) for automated QA, so frames don't have to be viewed by eye.
- LottieFiles motion-design-skill, claude-motion-design, Barty-Bart motion-graphics: timing, easing and choreography rules for the shot templates.
- hyperframes (HTML to MP4) as an alternative template renderer to Remotion.
- claude-shorts: cut vertical Shorts from finished episodes, for promotion.
- ffmpeg-skill: 42 checked ffmpeg recipes.
Skipped:
- ghost-editor, video-use, yap-studio, uncut, herk-edit-kit: built for live talking-head footage or for Mac.
- MotionClone: needs a GPU.
- take-one: paid APIs.
- threejs-skills: 3D.
- davinci-resolve-mcp: needs a desktop install.
- editly, OTIO, GSAP, motion, lottie-web: libraries that the tools above already wrap.
