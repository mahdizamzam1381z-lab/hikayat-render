# Thumbnails (covers) — checklist and why our old ones failed

Written 2026-11-30 after the owner said our covers are not attractive.

## Skills read (rules taken, image-generation parts ignored: channel = no AI imagery)
- pottertech/claude-skills `youtube/thumbnail-design/SKILL.md` — billboard not poster, emotion beats aesthetics, 3 elements max, face 40–60% of frame on a third, text 3–5 words in the upper part, never repeat the title, 1-second test at ~168 px.
- hassancs91/claude-youtube-editor `.claude/skills/thumbnail/SKILL.md` — always-on baseline: high contrast (deep darks or clean brights, never flat), one saturated accent, 3-step hierarchy (headline → hero object → face), thumbnails deliberately LOUDER than the video, minimal text (single hook) by default, honesty guardrail.
- inference-sh/skills `guides/design/youtube-thumbnail-design/SKILL.md` — 120 px mobile test, keep the bottom-right (duration stamp) clear, complementary pairs (blue+orange, yellow+black), max 3 colours, never same-temperature colours touching.

## References studied (downloaded and viewed)
- NabeehTV `h2rXtt_G9M4` «انفجار نووي!» and `aT_iL8xr8C4` «كهرباء / ظلام»: the host fills the right ~45% of the frame, shoulders-up, eyes huge, mouth open in fear, hands raised; ONE spectacle behind him (mushroom cloud / lightning on a night city); a dark sky + one hot colour (orange fire, electric blue); 1–2 words, 2 lines max, white + yellow, giant. Text = the topic word, not the title sentence.
- Mr Wimpy (Arabic «حياتك…» animated, 100–480K views): one giant cartoon face with an extreme expression on one side, story scene on the other, a white hand-drawn arrow to the detail, 3 words top.
- الدحيح / What if ماذا لو: one big face, a dramatic lit background (fire, night market), 2–3 words.

## What was wrong with our hadama covers (thumbnail.jpg / _b / _c)
1. Frame grabs: the host is small (face ≈ 5–10% of the frame), often mid-body, with a calm or even smiling face while the roof falls.
2. Flat, low-contrast palette: beige/brown mud interior on beige — no dark/light separation, no complementary accent; at 160 px it reads as a brown smudge.
3. The danger (roof, wall, flood) is tiny or hidden; no single hero object.
4. Too many words: 2 lines of 2–4 words each (5–7 words), partly repeating the title («الساعة 3 الفجر» = title start).
5. No glow/rim light, no arrow/circle, nothing to pull the eye.

## Our checklist (every cover, before upload)
1. **One host face, BIG**: head+shoulders, face ≥ 40% of frame height, on the left or right third; exaggerated emotion that matches the danger (fear/shock: huge eyes, tiny pupils, raised brows, open mouth, hands up).
2. **One story object** on the other side, drawn large and mid-action (collapsing wall/roof, flood, cracking ceiling). 3 elements max: face + object + text.
3. **Night + fire palette**: dark blue/navy background vs warm orange/yellow light (lamp, window, rim light on the host). Saturate; never beige on beige.
4. **Rim light / glow** behind the host so his silhouette separates from the background.
5. **Text ≤ 3–4 words**, 1–2 lines, Tajawal ExtraBold, white + yellow (or yellow + red box), thick black outline, upper area; must NOT repeat the title — it adds the emotion or the stake.
6. Optional **red arrow or circle** on the danger.
7. Keep the bottom-right corner clear (duration stamp); no «مشاهد تمثيلية» tag needed on the cover.
8. **Test** at 320x180 and 160x90: face expression, object and words must all still read. Compare side by side with NabeehTV.
9. Channel rules: code-drawn only (no AI imagery, no photos), nothing Iran-related, respectful (no gore), numbers only if in the film's SOURCES.md.
10. Brand consistency: same host design, same font/colours, host side alternates only for a reason.

Tool: `scripts/cover_scene.py` (Pillow, code-drawn host + scene objects + text). See its docstring.
