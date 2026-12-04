# STORY_GUIDE — how to pick a topic and write a script (English Reddit animated channel)
Owner rule 2026-12-04: any AI or person working on this channel reads this BEFORE choosing a story or writing a scenario. Newer dated entries in docs/INSTRUCTIONS.md win over this file.

## 1. Channel format (fixed)
- English, animated cartoon-3D (style `cartoon-3d-short`, approved 2026-12-03), 1920x1080, 30 fps, English karaoke captions.
- Niche: Reddit cheating / infidelity stories.
- Episode = ONE tight category (e.g. "partner + my best friend") with THREE stories, ~12 min total. No intro, no greeting, no logo at start.
- Story 1 is the strongest of the three. Stories 2 and 3 must be solid, never filler.
- Narrator = first-person protagonist; other characters speak their own lines (film-like), each with a fixed Gemini voice.

## 2. What a story MUST have
- A real Reddit post (not [removed]/[deleted]), 600+ words, with: a clear discovery moment, a twist, and a satisfying ending (an UPDATE post is a plus).
- Fits the episode's single category.
- Can be told mostly with the fixed character library and existing locations (see §5).

## 3. Hard NO (skip the story, do not "soften" it)
- Anything involving minors in a sexual or abusive context; any minor as a central victim.
- Explicit sex or graphic description.
- Suicide / self-harm, abortion.
- Graphic violence.
- Doxxable details (real names, workplaces, towns, usernames).
- Stories that only work by reading the post verbatim.

## 4. Rewrite rules
- Fully rewritten in our own words; never read the post verbatim.
- Fictional names (change every story; character DESIGNS stay fixed).
- Non-graphic, advertiser-friendly language.
- Source permalink goes in the story notes file (reddit/stories/batchNN.md), never on screen.
- Structure (from docs/DIRECTING.md): cold open on the most charged moment in the first 15 s, voice in the first second, then "Let me back up"; setup ≤20%; discovery with a held reaction shot; 2–3 escalation beats; best moment at ~2/3; clean payoff ending.
- Pace 190–210 wpm. A visual change every 2.5–4 s. Every spoken line carries a leading tone tag like `[hurt, quiet]` that is never spoken.

## 5. Cast and locations (fixed library — docs/C3D_LIBRARY.md)
- Cast every role from the library first by archetype: heroine = Nora model, husband = Derek, best friend = Tessa, plus Sam, Priya, Mrs Kapoor, Walter, baby, 4 guests.
- Max ONE new character per story, only if no library character fits; add it to people.ts + C3D_LIBRARY.md + a fixed voice in docs/reddit_cast.md. The cast freezes after the next 3 videos.
- Never redesign or delete a character or a set.
- Locations: reuse library sets (party living room, old-house kitchen, night dining room, car interior, friend's apartment, bakery, driveway). Build only the missing ones; prefer re-dressing / a night grade.
- Prefer stories whose key scenes happen in existing sets.

## 6. Picking process (step by step)
1. Pick the episode category.
2. Source candidates with skill `reddit-cheating-stories` (Arctic Shift API; PullPush and reddit .json are blocked). Good subs: BestofRedditorUpdates, survivinginfidelity, AITAH, TrueOffMyChest, relationship_advice.
3. Shortlist 5–6; for each note: category fit, discovery, twist, ending, word count, hard-NO check, cast/location fit (library vs new).
4. Present the shortlist to the owner and wait for approval. Do not write scripts before approval.
5. Write the script to reddit/episodes/epNN/script/storyN_<slug>.txt (tagged lines, speakers, tone tags).
6. Owner approves the script before any voice or animation work.

## 7. Production pipeline after approval (skills to load)
| Step | Skill / tool |
|---|---|
| Sourcing | `reddit-cheating-stories` (reddit-search, reddit-thread in /workspace/skills_src) |
| Directing / structure | docs/DIRECTING.md; `openmontage` (script-director, scene-director, edit-director, voice-performance-director, character-animation-qa) |
| Voice | Gemini TTS multi-speaker, ep03/tools/tts_multi.py; fixed voices docs/reddit_cast.md; free tier 10 req/day/model, 3/min |
| Timing | Whisper large-v3-turbo on Cloudflare Workers AI (word timings) — always align before animating |
| Animation | `c3d-reddit-workflow` + cartoon-3d-short skill (owlinthebarnai video-studio-kit); engine ep03/reddit/c3d (Remotion 4.0.530), tools/author.py, tools/storyN.py → story/storyN.json |
| Motion / QA | `claude-motion`, `claude-animation-base`, `huashu-art-motion` (framing checks) |
| Captions / render | `remotion-video`; render on Daytona per AGENTS.md |
| Images | Cloudflare Workers AI klein via tools/cf_image.py; environments and objects only, cap 35 |
| Sound | real samples only (`earshot`); no synthesized SFX or music |
| Thumbnails / branding | reddit/channel/v2 scripts |
| Skill routing | `hikayat-skill-router` |

## 8. Before you deliver
- Report measured numbers only; label estimates.
- Ask the owner before any new video build beyond what was requested.
- Log owner corrections in docs/INSTRUCTIONS.md with the date.

## Story categories (owner rule 2026-12-04)
Read docs/CATEGORIES.md: 12 cheating categories, take the NEXT one in order on each new request; from the episode after ep02 the narrator is a MAN whose wife/girlfriend cheats.
