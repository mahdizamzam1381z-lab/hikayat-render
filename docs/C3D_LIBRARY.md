# Cartoon-3D reusable library (fixed designs; owner rule 2026-12-03)

Never change or remove an entry. Add new ones at the bottom with the date and the story that introduced them.

## Characters (`reddit/c3d/src/c3d/people.ts`)
| Character | Introduced | Notes |
|---|---|---|
| Nora | approved 30 s test (2026-12-03) | heroine archetype |
| Derek | approved 30 s test | husband archetype |
| Tessa | approved 30 s test | best-friend archetype |
| Sam | story 1 "The Cake" | |
| Priya | story 1 | |
| Mrs Kapoor | story 1 | older woman |
| Walter | story 1 | older man |
| baby | approved 30 s test | |
| 4 party guests | approved 30 s test | background extras (g2, moustache man, was cast as Brooke's dad Ray in story 3) |
| Linda (`linda`, LINDA) | story 3 "The Lock Screen" (2026-12-04) | older woman b: pink cardigan, silver bob, glasses, fair skin; voice Gacrux |
| Vanessa (`vanessa`, VANESSA) | ep02 "My husband's secret second family" (2026-12-04, owner-approved) | OTHER WOMAN archetype (Vanessa / Marisol / Sabrina): dark-brown curly hair, wine blazer over cream top, charcoal trousers, warm medium skin; voice Despina |

Voices: one fixed Gemini voice per character, `docs/reddit_cast.md`.

## Locations (`SET_INDEX`)
| Set | Introduced |
|---|---|
| party living room | 30 s test |
| old-house kitchen | 30 s test |
| night dining room | 30 s test |
| car interior | 30 s test |
| friend's apartment (Priya) | story 1 |
| bakery | story 1 |
| driveway: farmhouse exterior at night (gravel drive, car with two silhouettes under a yard light) + garage pocket at local x 24 (MARK boxes) | story 2 "The Driveway" (2026-12-03) |

| bedroom (SET 7): bed + headboard, nightstands + lamps, window, dresser; dress `sleeper` (partner asleep under the duvet), `hospital` (hospital bed, IV pole, monitor, mint wall, curtain) | story 3 (2026-12-04) |
| lake cabin (SET 8): log cabin porch (bench, rail, steps, crate, string lights), lawn, lake + dock, pines; dress `night` (night sky, lit windows, porch lamp) | story 3 (2026-12-04) |

## Re-dress keys for existing sets (story 3, 2026-12-04; default = original look)
| Set | Key | Effect |
|---|---|---|
| party | `party: "wedding"` (+ `banner` text) | birthday decor hidden; ivory banner, white 3-tier cake, white/gold balloons, string lights |
| party | `party: "plain"` | birthday decor + dessert table hidden; armchair, side lamp, family photos (a parent's living room) |
| night | `clock: [h, m]` | wall clock time (default 11:20) |
| night | `slide: [[f, n], ...]` | projector screen on the back wall showing "n of 47" message slides |
| bakery | `cafe: true` | NORA'S logo boxes become plain COFFEE boxes |
| driveway | (engine) | car silhouettes strengthened 2026-12-04: heads touching, necks, bob vs crop, brighter far window |
| party | `xmas: true` (ep02, 2026-12-04) | decorated Christmas tree with lights + presents in the left corner, light garland on the back wall (use with `party: "plain"`) |
| driveway | `car: false` (ep02, 2026-12-04) | hides the parked car and its two silhouettes (front-door / porch shots) |

Phone screen apps added for ep02 (2026-12-04, screens.ts): `profile` (social profile: title = name, sub = line; rows `photo` = the dinner-photo post with caption t, `stat` grey line, `toast` "Screenshot saved" pill, latest wins), `duo` (two profiles side by side: rows t = "Name|avatar|line", avatar sunset/dog/him/her; sub = highlighted line once both are up), `recipe` (cooking video, redrawn every 2 f: title = channel, sub = followers; rows `cap` caption over the video, `zoom` pushes in on the man's fork, `cmt` comments). `call` takes an optional `accent` = caller hair colour (short-crop avatar); without it the old blonde avatar.

Phone screen app `lock` added (screens.ts): lock screen with clock (title), date (sub), notification cards (`t` = "Sender|text", `s` = in / miss).

## Light presets added
| Light | Introduced | Use |
|---|---|---|
| yard | story 2 | exterior night |
| bedNight | story 2 | 3 am regrade of any interior (darker, cold) |
| garage | story 2 | dim tube-lit garage |
| morning | story 3 | soft morning interior |
| hospital | story 3 | cool hospital white |

## Reuse
Stories reuse these first. A new character = new entry in people.ts + a row here + a fixed voice. A new set = one buildX() + SET_X slot + a row here.
