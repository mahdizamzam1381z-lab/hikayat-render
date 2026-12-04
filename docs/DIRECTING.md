# Directing guide — Reddit animated stories (English channel)
Written 2026-11-30. Sources: measured teardowns of animated storytime channels (ReelPantry: brewstew, NotYourType, hisytstory), YouTube "Intro" metric guidance, sitcom/animation directing writing (Ken Levine, KEYFRAME, Storybirdie, BlockReel), OpenMontage skills: character-animation/script-director, scene-director, edit-director, meta/voice-performance-director, character-animation-qa.

## 1. Measured benchmarks (what top animated storytime channels do)
| Channel | Length | Shot every | Words/min | First shot | Hook |
|---|---|---|---|---|---|
| brewstew (long) | ~6 min | 3.2 s | 228 | 0.7 s | cold-open story |
| NotYourType (long) | ~10 min | 2.6 s | 197 | 1.9 s | cold-open story (100% of winners) |
| hisytstory (shorts) | 112 s | 2.7 s | 236 | 1.55 s | cold open "X was doing Y when suddenly Z" |
Targets for us: **a visual change every 2.5–4 s**, narration **~190–210 wpm** (Gemini Orus, a bit slower for drama), **voice starts in the first second**, first shot ≤2 s.

## 2. Story structure (per story)
1. **Cold open (0–15 s):** start on the most charged moment (the reveal or the confrontation), voice in the first second, no greeting/logo. Then "Let me back up."
2. **Setup (≤20%):** who, the normal world, the stakes. Fast.
3. **Discovery / twist:** the betrayal lands, held reaction shot.
4. **Escalation:** 2–3 beats, each a new promise ("but that wasn't the worst part").
5. **Best moment at ~2/3**, not at the very end.
6. **Payoff + button:** a satisfying, dignified ending line; then hard cut to next story (no recap).
- Promise chain: an open question every 20–30 s.

## 3. Shot grammar (limited-animation sitcom)
- Shot sizes: WIDE (establish location, ≤1 per scene), MED (two-shot dialogue), CU (emotion, punchline face), ECU (eyes / object insert: receipt, phone, cake).
- **Reactions are coverage:** the laugh/pain lives on the listener's face. After every bombshell line, cut to the listener and HOLD 0.8–1.5 s.
- Comedy/drama beat = setup → beat (hold or neutral cut) → reveal → reaction. Never animate everything; holds are acting.
- Reveal by reframing: tight CU on a serious face, then cut WIDE to reveal context (e.g. CU of her smile → WIDE shows she's at *their* party).
- Clear geography: speaker left/right stays consistent in a scene (180° rule).
- Cutaway gags: short (1.5–3 s), only when they add info or a twist, not a literal replay of the line.
- Cut on sentence boundaries or on a whip/zoom; soft pans and punch-ins (5–10%) as pattern interrupts between cuts.
- Insert objects (receipt, phone screen, email, invoice, cake) as ECU props — cheap and readable.

## 4. Acting (OpenMontage edit-director)
- Every action: anticipation → action → hold/reaction → settle.
- One emotion per beat; change of emotion = change of shot or pose.
- Lip-sync only on a character's own lines; narrator lines play over reactions/inserts.
- Eyes lead: gaze shift 3–4 frames before the head turns.

## 5. Voice performance (voice-performance-director)
- Each script line carries a delivery cue: pace, energy, emphasis words, pause before/after.
- Pause before reversals (0.4–0.7 s), after bombshells (0.6–1.0 s). No other dead air.
- Generate a **sample of the most emotional section first** and approve it before batch TTS.
- Style lives in the system instruction, never in the spoken text.

## 6. Captions & sound
- Big word-by-word captions (English), current word highlighted.
- Real SFX only (door, phone buzz, party crowd, oven ding), credited. Music only in quiet/alone moments.

## 7. QA before delivery (character-animation-qa)
Schema check of the shot list → assets exist → sampled frames: no detached limbs, nobody off-frame, readable expressions → ffprobe duration/resolution/audio.
