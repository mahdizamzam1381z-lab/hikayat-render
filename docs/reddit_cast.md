# Reddit channel — fixed recurring cast (designs + voices). NEVER change between videos.
Code: reddit/chars/vector/cast.py (archetype keys). Story names change per story; design + voice do not.
Gemini TTS model: gemini-2.5-flash-preview-tts (confirm on first sample). Style goes in the system instruction.

| Archetype | Look | Gemini voice | Voice tone (system instruction) | EP01 names |
|---|---|---|---|---|
| HEROINE (also NARRATOR, first person) | auburn long hair, mustard blouse, jeans; variant `pregnant` | **Sulafat** (F, warm) | warm, intimate, dry wit; first-person storyteller, ~190 wpm | Nora / Claire / Megan |
| HUSBAND | brown short hair, light-blue tee, jeans | **Algieba** (M, smooth) | smooth, charming, a little smug; goes quiet when caught | Derek / Mark / Ryan |
| BESTIE | platinum ponytail, red sleeveless top, black skirt, gold earrings | **Leda** (F, youthful) | sweet on the surface, defensive, fast when guilty | Tessa / Lisa / Brooke |
| GOODGUY | curly black hair, beard, green flannel, khakis | **Achird** (M, friendly) | easygoing, kind, playful | Sam / Daniel / Luke |
| FRIEND | black bun, purple tee, jeans, silver earrings | **Aoede** (F, breezy) | loyal, brisk, protective | Priya / Jen |
| MOM (older woman); variant `b` pink cardigan | grey curls, glasses, teal cardigan, skirt | **Gacrux** (F, mature) | blunt, motherly, comic sharpness | Mrs. Kapoor / Carol / Linda(b) |
| DAD (older man); variant `b` navy sweater | bald with grey sides, glasses, mustache, brown cardigan | **Algenib** (M, gravelly) | warm grandpa, firm when serious | Walter / Frank / Ray(b) |
| OTHERWOMAN (other woman; c3d `vanessa`, added ep02 2026-12-04) | dark-brown curly hair, wine blazer over cream top, charcoal trousers, warm medium skin | **Despina** (F, smooth) | poised, smooth woman in her thirties/forties; brittle and quiet when shocked, steady and firm as an ally, honey-sweet and smug when gloating | Vanessa / Marisol / Sabrina (ep02) |
Every script line carries a (cue): pace / energy / pauses / emphasis.


## c3d engine mapping (2026-12-04)
- MOM variant b = c3d character `linda` (added for story 3 "The Lock Screen"), voice **Gacrux** (same as MOM). DAD variant b (Ray) was cast as party guest g2 in c3d, voice **Algenib**.
