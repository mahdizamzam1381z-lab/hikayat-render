# Cartoon-3D Reddit engine (reddit/c3d)

One engine, one JSON per story. Frames < `legacyEnd` replay the approved 30 s test code (world.ts act* + plan.ts CAMS);
everything after is played from `story/<story>.json` by `src/c3d/generic.ts`.

## Make a new story (stories 2, 3, ...)
1. Voice + `timeline.json` (Whisper word times, hand-fixed) in `reddit/episodes/<ep>/voice/<story>/`.
2. Copy `tools/story1.py` to `tools/<story>.py`; write shots with the presets (set `legacyEnd: 0`).
3. `python3 tools/<story>.py` -> `story/<story>.json` + `story/<story>_framing.txt` (head-bbox QA, no render).
4. Add the JSON to `STORIES` in `src/c3d/story.ts`; pick it with the input prop `{"story":"<key>"}` (default story1), commit, push.
5. Actions `reddit-c3d` mode=stills -> `qa-sheet` artifact; fix; then mode=render with story/voice inputs.

## Reusable parts
- Sets (`SET_INDEX`): party living room, old-house kitchen, night dining room, car interior, friend's apartment, bakery, driveway (+garage).
  New location = one `buildX()` method + a SET_X slot.
- Cast library (`people.ts`, fixed designs): Nora, Derek, Tessa, Sam, Priya, Mrs Kapoor, Walter, baby, 4 guests.
- Faces (`toon.ts` FACE): 30 expressions incl. soft, suspicious, hurt, crushed, cold, tired, polite, thoughtful, confident, panic, warm.
- Hair: ponytail, bob, short, curly, bun, bald (+ beard, glasses, moustache). Holds: knife, phone, ladle, bowl, towel,
  glass, fork, mug, spoon, piping, cupcake, box, check, book, suitcase.
- Arm presets (`ARMS` in generic.ts): rest hip fold phoneLook phoneEar wave cheer shrug point offer carry carry2 open hug
  thumbs raise chin type pipe hold show stir reach heart flex tray.
- Lights: party memory night car apt bakery bakeryNight kitchenNight insert. Grades: day golden memory night.
- Props: phone + laptop with data-driven screens (chat bubbles, incoming call, block button, mail with list items/highlight),
  Nora's hand card; dress toggles: order slips count, door sign flip, oven bow, party boxes.
- Camera presets (`tools/author.py`): frame(heads, ECU/CU/MCU/MED/MW/WIDE, yaw, dx) + moves push/pull/creep/truck/arc/rise/snap.

## Acting rules built into the engine (from the owner's skills)
- claude-animation-base "faces act, they never snap": every expression change gets a blink (squint) 2 f before and a
  squash -> overshoot take on the card (sy), bigger for shock/panic.
- claude-animation-base "show the thought / eyes lead": look switches 3 f before the key that turns the head.
- claude-animation-base "avoid twinning" + "nothing is ever still": per-actor breathing, head drift and hand drift with
  the actor's own seed phase; holds always have a creeping camera.
- lemo-opuscar pose-to-pose + settle: arms blend between presets over 7 f with a backOut overshoot; held props swap mid-move.
- line-art-animation walk timing: stroll phase advances with distance travelled (no skating), eased start/stop, ~1.2 m/s.
- claude-motion: screen rows enter with easeOut (~0.27 s) and hold while read; reactions keyed 2 f before the word.
- huashu-art-motion camera rules: camera is punctuation — alternate push / pull / truck / arc / static creep, one fast
  push (the Tessa reveal), cuts on action, dips only at time/place jumps.
