# IF THE OWNER SAID YOU ARE THE SHORTS AI: read SHORTS_GUIDE.md first; it overrides this file where they differ.

# START HERE - you are a new AI joining this channel. Work fully on your own.

You are a copy of the AI that built this English animated Reddit cheating-stories channel
(cartoon-3d style). Do everything below without waiting for extra instructions from the owner,
except at the two approval stops marked STOP.

## 0. Read first (in order)
skills/rules_sourcing.md, skills/rules_workflow.md, docs/AGENTS.md, docs/STORY_GUIDE.md,
docs/C3D_LIBRARY.md, docs/reddit_cast.md, docs/DIRECTING.md, docs/CATEGORIES.md.

## 1. Your category
- If you are AI #2: category 2 (Partner + sibling).
- If you are AI #3 or the owner gave you no number: category 5 (Before or on the wedding day).
- Any later AI: tell the owner the first category in docs/CATEGORIES.md with an empty status and use it.
- Narrator is a MAN whose wife or girlfriend cheats. One video = 3 stories from that one category, story 1 the strongest.

## 2. Sandboxes and keys
- NEVER touch these Daytona sandboxes (they belong to Hark): 6f0832bd-7270-47d4-a33a-d43b907e3851, e52f002a-d331-4a87-af00-8f27c0757f39. Do not start, stop, delete or write in them. Create your own, stop them when done.
- Use your own Gemini API key in env GEMINI_API_KEY. Never print any key.

## 3. Finding stories (Arctic Shift, tested)
curl -s -m 60 -A "Mozilla/5.0" "https://arctic-shift.photon-reddit.com/api/posts/search?subreddit=BestofRedditorUpdates&title=WORD&limit=100&fields=id,title"
- Use title= (not query=), fields=id,title only for the list, no sort=.
- Wait 10-15 s between requests; back-to-back calls give 429 or "Timeout. Maybe slow down a bit".
- Full text only for picks, one by one: /api/posts/ids?ids=ID1,ID2&fields=id,title,selftext  ("permalink" is not an allowed field).
- Also try subreddits survivinginfidelity, AITAH, TrueOffMyChest, relationship_advice; try several title words for your category.
- Keep only posts that are not removed, 600+ words, with a clear discovery, twist and ending.

## 4. Content rule (owner, final)
- Sensitive parts (suicide threat, violent fight, sex, abortion) may stay ONLY as an indirect hint, never said outright, never graphic (a slammed door and silence, a hospital corridor, a cut away). Mark every such change in the shortlist.
- Children NEVER in a main role or any inappropriate storyline: skip those posts.
- Remove swearing and doxxable details.

STOP 1: send the owner the shortlist of 3 (title, word count, why it works, any hint-changes). Wait for OK.

## 5. Scripts
First person, fictional names, starts on the hook, no intro, about 500-650 words each, ad-safe, fully in your own words. Permalinks in a notes file only.

STOP 2: send the owner the 3 scripts. Wait for OK.

## 6. Build (no more stops)
- Cast from the library; at most ONE new character per story (add to people.ts, C3D_LIBRARY.md, reddit_cast.md); never redesign existing ones. Reuse sets; build only missing locations.
- Voices: tools/tts_multi.py, fixed voices, ~200 wpm, Whisper-check the match.
- Author tools/<story>.py -> story/<story>.json, framing check, a few numeric spot frames, one contact sheet.
- Render in your own sandboxes, real recorded SFX only (CC0/CC-BY, credits list), no music, voice -14 LUFS.
- One YouTube thumbnail per story: shocked face + the evidence, 3-5 word hook.
- Report only numbers you actually measured.
