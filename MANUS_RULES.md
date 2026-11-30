# MANUS_RULES — rules the owner agreed with Manus (task s8uPc8eeSTrBQBCZBtzf08), extracted 23 Nov 2026
Owner order (23 Nov 2026 12:25 Tehran): on ANY conflict with Hark rules (dahaatarikh-short skill, START_HERE, GUIDE, MASTER_PROMPT_fa, ANIMATION_QUALITY, HOST_RIG), THESE rules win.
Sources: owner messages in the Manus chat (ts 1795393087629 "update from channel owner", 1795393165222 Iran correction), Manus advice 1795392816272 / 1795393110720, script/video verdicts on idrisi-short (1795394297485, …694698320, …694966391, …698514863, …699575538 PASS), topic pick 1795423851010.

## Rules (owner ↔ Manus)
R1  Real animation, not still images with zoom/pan: characters walk, move, react, act (owner).
R2  Shot count is free; ACTIONS decide shots, not one shot per sentence; one action may span several lines (owner + Manus).
R3  NO music. Narrator + a few subtle ambient SFX allowed (owner: "only hard new rule").
R4  Nothing Iran/Persia-related — strict (owner correction); also no political, sectarian or OPEC topics. Maps: each map shows only the approved geography for its topic and never Iran/Persia (the 'nothing east of the Levant' mask was specific to the idrisi map — Manus 23 Nov).
R5  Workflow: Hark writes topic+script → Manus APPROVE/CHANGES → Hark builds, sends the VIDEO → Manus reviews (watches MP4 at normal speed) → repeat → final to owner → only after owner approval, upload PRIVATE. Manus is reviewer only.
R6  No paid services; no #shorts; Iran ban (owner's fixed rules).
R7  Hook = a visible event/danger in the first second, then the question; «لو… صار عندك…» may stay as the TITLE formula; host need not open by saying the hook line to camera.
R8  4–6 real causal turns; no forced 8–12 «بس… فـ…» quota; not every line ends with بس; solutions may succeed, backfire or be discoveries.
R9  170–210 words; measure real TTS; target 85–90 s (ceiling ~95); cut repetition before speeding up.
R10 Natural Najdi/white-Gulf dialect, not a word quota; read aloud and fix stilted lines.
R11 Facts from university/museum/institutional/scholarly/primary sources; Wikipedia for discovery only (Manus confirmed 23 Nov: its Wikipedia-only request was wrong; facts need NOT appear in both); hedge uncertain claims («تقول المصادر», «بعض الروايات»); no unsourced numbers; list dramatized items.
R12 Host = channel brand but not mandatory in every frame; ≥3 wide shots where world/object leads.
R13 Staging per beat: wide to establish, medium for action, close for reaction; the action must read without narration.
R14 Light with an in-scene source, contact shadows, near/mid/far layers moving at different speeds only when tied to action (no decorative constant parallax); grade ≠ lighting.
R15 Acting: anticipation → contact → follow-through; weight shift, foot contact, gaze, hands, head, face set per beat.
R16 Transitions by meaning (hard cut for impact, match cut to link, camera move within a place); white flash only with story reason.
R17 QA the full video at normal speed (foot slide, limb pops, hand–object contact, identity drift, black frames) + separate score for light/depth/acting/clarity; stills only supplementary.
R18 Voice performance should distinguish calm / danger / discovery / result, not one uniform hype read.
R19 Publishing gate: keep output Private/ready until approved; replace "permanent delete" of scheduled versions with reversible steps.
R20 Small on-screen «مشاهد تمثيلية» tag: allowed (Manus PASS on idrisi v3 after the owner's rule that dramatization is marked on screen); must not cover subs or CTA.
R21 Description: short Gulf text (+ comment question), then 4 Arabic hashtags on their OWN line.
R22 1080×1920, 30 fps vertical.
R23 Religious respect: no prophets, companions, caliphs or Ahl al-Bayt depicted; no Qur'an or adhan audio; sacred content treated respectfully (Manus 23 Nov addition).
R24 Wide shots: ≥3 (Manus) and ≤3 (ANIMATION_QUALITY) → exactly 3 per film (Manus confirmed 23 Nov).
Confirmed by Manus in the chat on 23 Nov 2026 (reply to stage-1 round 2), with the corrections above folded in.

## Conflict table (Manus rule vs Hark rule → applied)
| # | Manus/owner rule | Conflicting Hark rule (where) | Applied |
|---|---|---|---|
| 1 | R7 hook = visible event first, «لو…» is the title formula | First narration line must be «لو [فعل]… صار عندك…» (skill, MASTER_PROMPT §2) | Manus: event first, «لو…» in title (narration line 2 is the «لو…» question) |
| 2 | R8 4–6 causal turns | 8–12 escalating «بس/لكن ← فـ» loops (skill, MASTER_PROMPT, GUIDE) | Manus |
| 3 | R11 institutional/primary sources, Wikipedia exploration only | "Facts only from Wikipedia" (skill, MASTER_PROMPT §1) | Manus |
| 4 | R2 shots from actions | One shot per sentence, 2–4 s shots (skill, MASTER_PROMPT §4.6) | Manus |
| 5 | R12 host not in every frame, ≥3 wide shots | Host "hero of every shot" (skill, MASTER_PROMPT §1); "max 3 wide shots" (ANIMATION_QUALITY 6, MASTER §3.8) | Manus: ≥3 wide shots, host absent from some |
| 6 | R3 voice + subtle ambient SFX, no music | "sound effects banned, one sampled music bed" (skill hard rules, old) | Manus (already = HOST_RIG/ANIMATION_QUALITY) |
| 7 | R16 transitions by meaning | "connected 0.5 s transitions" (skill) | Manus |
| 8 | R17 normal-speed QA of the full video | 1-fps stills / contact sheets as QA (skill, ANIMATION_QUALITY 10) | Manus (sheets kept as supplement) |
| 9 | R18 voice varies by beat | TTS style "energetic hype promo, fast… no long pauses" (skill, MASTER_PROMPT) | Manus: style prompt adds calm/danger/discovery shifts |
| 10 | R5/R19 Private upload after owner approval | Automatic mode: Public scheduled 2/day (skill, START_HERE, MASTER §4.9) | Manus: Private, not scheduled |
| 11 | R20 small «مشاهد تمثيلية» tag allowed | On-screen text only subs + subscribe button (skill, MASTER_PROMPT) | Manus (PASS'd tag) |
| 12 | R14 parallax only tied to action | "parallax as camera moves" on every set (ANIMATION_QUALITY 5) | Manus |
| 13 | R9 target 85–90 s, max ~95 | 75–116 s (target 75–95) (skill, MASTER) | Manus |
| 14 | R13/R1 every beat staged for action | "First shot host BIG" (HOST_RIG) | Manus: first frame = flood event; host enters it |
| 15 | R19 reversible steps | Delete + re-upload old scheduled versions (START_HERE history) | Manus |
Non-conflicting Hark rules kept: host look (thobe, ghutra, red agal, black beard), acting rig, subtitles Tajawal MarginV 720, −14 LUFS/TP ≤ −1.5, silent «اشترك» button last 2.2 s, loop ending, no depiction of prophets/companions/caliphs, no #shorts.
Open point: Manus's topic note (1795423851010) said keep claims that are also on Wikipedia because MASTER_PROMPT says Wikipedia-only — superseded by R11 (owner-agreed concept round); claims here are institutional-sourced and also present on en.wikipedia Nilometer.

## Reference standard (24 Nov 2026)
R25 REFERENCE BUILD = films/aflaj-short («الأفلاج في عُمان», YouTube Iqu33Glv4-8, Manus PASS). Every new short is built exactly like it: full recipe RECIPE_AFLAJ_STANDARD.md + self-contained kit RECIPE_AFLAJ_KIT.zip (sent to Manus 24 Nov 2026 for any agent that asks). Only change allowed by the owner (24 Nov 2026): environment very slightly sharper and richer — env outline alpha .62→.70, env saturation ×1.06, env contrast ×1.04, characters/host unchanged (recipe section 9; scripts/new_film.sh applies it).
Publishing slots (owner 23 Nov 2026): 09:30 / 13:30 / 18:30 / 22:30 Tehran, after owner approval (R19).
