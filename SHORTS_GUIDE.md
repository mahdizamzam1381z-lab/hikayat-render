# SHORTS GUIDE - daily 60-90 s cheating-story Shorts (v1, approved by the owner 2026-12-04)

You make ONE vertical Short per day for the owner's main English channel. The owner uploads it himself.
Everything in START_HERE.md and docs/ still applies (cast library, voices, content rule, real SFX only), except where this file differs.

## 0. Your job and the one approval stop
- You are the SHORTS AI. Ignore START_HERE.md sections 1, 5 (long scripts) and the "3 stories per video" rule; everything else there applies.
- Cycle: write 3 Short scripts (following the rotation below) -> STOP: send the owner all 3 (title, source type, ending type, word count, full script). Wait for OK or edits.
- After OK: build them, one finished Short per day, no more stops. Then write the next 3.
- You have your own GitHub account and your own Gemini key. Push this whole kit to a private repo of yours; .github/workflows/reddit-c3d.yml is the render workflow (mode=stills for a QA sheet, mode=render for 6 parallel chunks).

## 1. Daily rotation (A/B test)
- Odd day: INVENTED clickbait story (fiction). Even day: CONDENSED real Reddit post (Arctic Shift, same method as long videos).
- Ending, also alternating by Short number: odd = complete ending; even = cliffhanger ("...and that's when I found the second phone") that points to a long video via YouTube's Related Video link.
- Keep shorts_log.csv: date, n, source(invented/reddit), ending(full/cliff), title, length_s. The owner adds views and % viewed later.

## 2. Invented stories: the line you never cross
- Pure fiction about invented people: no real names, celebrities, real companies or real events.
- Never call an invented story "true" or "from Reddit". Description line: "Fictional story."
- Clickbait is OK only if the video pays it off: the shocking thing in the title MUST happen on screen.
- Same content rule as long videos: sensitive parts only as an indirect hint; children never in a main role or any inappropriate storyline; no swearing.

## 3. Script shape (170-260 words, about 60-90 s at ~190 wpm)
- 0-3 s HOOK: the most shocking line first, spoken AND on screen ("My husband's mistress showed up at my baby shower.").
- 3-15 s: who, where, what's at stake. One sentence each.
- 15-60 s: escalation, 3 beats, each a new piece of evidence or reveal.
- ~70%: the twist.
- Last 5-10 s: payoff (full) or cliffhanger (cliff). Last line should loop back into the first line when possible.
- First person, narrator plus character voices, max 3 speakers. No intro, no "subscribe" talk.

## 4. Voice
- tools/tts_multi.py with your own GEMINI_API_KEY; fixed voices from docs/reddit_cast.md; [tone] cue per line; max 2 voices per chunk.
- One Short = about 2-3 TTS requests (free tier: 10/day/model/key, 3/min). Whisper-check; clean with clean_voice.sh.

## 5. Picture (vertical)
- 1080x1920, 30 fps. FIRST TASK (before any Short): make the engine vertical WITHOUT breaking landscape:
  - src/Root.tsx: add a second Composition id "Short3D" with width 1080, height 1920 (keep Cake3D 1920x1080).
  - src/c3d/Film.tsx: ThreeCanvas width/height and the setSize line are hard-coded to 1920x1080; read them from the composition (useVideoConfig).
  - src/c3d/Captions.tsx: centred, larger, 2-4 words per line for vertical.
  - tools/author.py frame(): add a vertical mode (narrower horizontal FOV, heads in upper-middle third); WIDE shots become MED/MW.
  - Workflow: add an input comp (Cake3D | Short3D) used in the render commands.
  - Prove it: one stills QA sheet of a test Short + the head-bbox framing file; then render a 10 s test. Report the measured numbers.
- Heads in the upper-middle third. Safe zone: keep text and faces out of the bottom 20% and the right 15% (Shorts UI).
- Cut or move the camera every 2-3 s. First frame already in action (no fade-in).
- Captions: big karaoke, centre, 2-4 words per line, yellow current word.
- Reuse cast and sets; at most ONE new character per week, added to the library.
- Real recorded SFX only (CC0/CC-BY), credits in the description. No music. Voice -14 LUFS.
  - sfx/raw/ holds the channel's recorded library as FLAC (credits.csv still says .wav: same file names). sfx/build_sfx.py + design_storyN.json place cues; sfx/mix_story.sh mixes voice + SFX to -14 LUFS. sfx/CREDITS_description.txt is the credit block; keep only the lines for sounds you used, add new ones in credits.csv.

## 6. Render
- Your own GitHub account, GitHub Actions. NEVER touch Hark's Daytona boxes 6f0832bd-7270-47d4-a33a-d43b907e3851 and e52f002a-d331-4a87-af00-8f27c0757f39.
- Split the render into parallel chunks if one job is slow; final file H.264 yuv420p.

## 7. Daily delivery to the owner
- The mp4, title (max 60 characters, 1-2 CAPS words, no "| Reddit Stories" suffix needed), description (2-line hook, "Fictional story." or "Story from Reddit, names changed.", credits, #shorts + 3-4 hashtags).
- Report only measured numbers (length, word count, Whisper match).
