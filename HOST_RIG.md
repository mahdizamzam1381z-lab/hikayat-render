# HOST RIG v2 — acting host for every دهاء التاريخ film (from 20 Nov 2026, moresnet-short v2)

Owner feedback (20 Nov 2026): new-style films had blank white eyes, no brows, a host that just stands. He wants the OLD acting
(real pupils that move, brows that frown/relax, gestures, movement) mixed with a SMALLER dose of the football-test look.

## Root cause of the "blank eyes" (never repeat)
`person()` drew pupils and brows with the outline colour `OL`. The football-test look set `OL` to 35 % alpha, and moresnet set it to
fully transparent → pupils/brows vanished. The v2 rig draws all face features in SOLID colours (`FACE` palette), independent of `OL`.

## Files
- `$B/scripts/rig/helpers_rig.js` — canonical helpers.js (camera, drawing helpers, palette, rig, POSE). **Copy it as `helpers.js` into every new film.**
  (Palette `C.beard` is black `#1A1616` = brand host.)
- Reference film: `$B/films/moresnet-short` (v2): `scenes.js` shows every technique in use; `shots.js` has the `FH()` camera; `mix.py` has the ducked SFX mix.

## What the rig gives `person(x, y, o)` (host = `head:'arab'`, white thobe, white ghutra, red agal band, black beard + moustache)
- Eyes: white sclera + brown iris + pupil + highlight; **saccades** (new small gaze target every ~0.85 s), base gaze `look:[x,y]` (−1..1, x>0 = the way he faces), `sacc:0` freezes the gaze (use for left-right darting `look:[sin>0?1:-1, .2]`).
- **Blinks** every ~3 s (+ `blinkAt: t` to force one, `blink:false` off). Upper lids + lower "smile" lids per emotion; lids slant with the brows.
- **Brows**: thick, tapered, inner/outer lift per emotion, `as` = one brow up (think/sly), `browUp` extra lift.
- **Mouth**: closed curve (smile/frown) or open with teeth/tongue; clenched teeth for angry; `talk:0..1` flaps it.
- **Emotions** (`EMO`): normal, calm, happy, joy, proud, wide (surprise), worried, sad, angry, think, sly, sleep (+ sweat/cry extras: `sweat:true`, `tears:true`).
- **Blends**: `expr: EXP(lt, [[0,'worried'], [1.2,'happy']])` → 0.22 s eased change. Plain string still works.
- **Body**: `alive` (default on for the host): breathing, idle sway of arms/lean, ghutra tail sway; head tilt per emotion + `tilt`, `nod:0..1`, `hop` (jump height).
- **Gestures**: `arms: GEST(lt, [[0,'stand'], [.8,'point'], [1.6,'pump']])` eased with small overshoot; poses may be names, arrays or functions of time.
  POSE: stand hips carry up point push pull shield think shrug present low count cheeks clutch cross shake open vee + animated scratch wave pump talkL talk2 clap shrugB.
- A raised front arm is drawn BEHIND the head automatically (face never covered). `armFront:true` overrides.
- `KEY(lt, [[t,v],...])` eased number keys (walk-in x, cart x, …).
- Other characters (`head:'cn'|'enemy'|'cr'`) get the same eyes/brows/mouth; hats: cap, hard, helmet, stahl, pickel (WWI), beanie, straw…; `glasses`, `beard` (grey etc.).

## Acting rules per line (apply in scenes.js)
- «بس …» (problem) lines: worried / wide → worried / sad / angry; gestures cheeks, shrugB, clutch, shield, scratch; gaze darting; sweat when tense.
- «فـ …» (solution) lines: calm → happy / joy / proud; gestures point → vee / pump / present / clap / wave; nod or hop on the reveal.
- Every shot: at least one expression change AND one gesture change, plus one moving event (someone walks in, things pop/fall/fly, a prop reacts).
- Things code draws badly → Cloudflare FLUX props: `python3 $B/scripts/cf_prop.py "prompt" img/x.jpg 6` (free; token injected by the vault — never print it),
  then `img/cut_props.py x` (white → alpha; add the name to the "open holes" list for spoked/latticed objects), add the name to the IMG list in head.html.
  Reject outputs with letters/fake text (regenerate with "completely blank, no writing").

## Look (mix: old ≥ new)
- `OL = 'rgba(34,26,26,.62)'` (soft dark character outlines); sets pass `lw 0`.
- texture overlay .16 / normal .07 (was .3 / .16), vignette .3 (was .5). Keep ✗/✓ marks, number pills, push-in/pull-back per shot, punch zoom + tiny shake.
- First shot: host BIG (moresnet: `FH(380, 240, 770)`), last frame == first frame (loop shot ends on the hook pose/expression/camera; use `L = lt − d` for the loop shot).

## Camera + subtitles
- Subtitles: Tajawal ExtraBold 92, **MarginV 720** (bottom-aligned; text sits ≈ y 1085–1205 of 1920, ≈ 57–63 %). (Was 620 = too low.)
- `FH(hxp, s, fy, wx=HX, wy=HY)` puts the host's head centre at screen (hxp, fy) at scale s. Keep **fy + 0.76·s < 1070** so the beard clears the subtitle band.
  Typical: close-up s 290–330 fy 790–800; medium s 150–190 fy 820–850; wide s 100–130 fy 860–880. Map shots: host at s 200 bottom-left (`planHost`).
- Pills: place in screen px with `SP(sx, sy)` so they never fall off frame.
- QA: `sheet2.py` (contact sheet with the band 1085–1205 marked) — LOOK at it: pupils visible, varied expressions, no face in the band, no arm over a face.

## Sound (owner 20 Nov 2026: clean fitting SFX, NO music, ambience quiet and ducked)
- `mix.py` (moresnet v2): SFX events at shot-local times matching scenes.js; ambience (breeze, birds, crowd murmur) side-chained **−18 dB while the voice speaks**
  (voice activity from 50 ms RMS > −32 dB, held 0.35 s, 40 ms attack / 300 ms release); SFX −4 dB under the voice. Moresnet result: ambience −29 dB vs voice.
- Loudness loop to −14 LUFS, limiter ceiling .78 → true peak ≈ −1.8 dBTP (must be ≤ −1.5).

## Applying to a new film (checklist)
1. Copy the newest film folder; `cp $B/scripts/rig/helpers_rig.js helpers.js`; in world.js keep `OL` as above, texture/vignette as above.
2. shots.js: use `FH()`; first shot big; respect fy + 0.76·s < 1070.
3. scenes.js: per shot `ex = EXP(...)`, `ar = GEST(...)`, `look`, and `ho` extras (`sweat`, `nod`, `hop`, `tilt`, `talk`), passed as `host(hx, hy, lt, { arms: ar, expr: ex, look, ...ho })`.
4. subs.py MarginV 720. mix.py: copy moresnet v2 mixing block (ducking) and write the film's own events.
5. stills → sheet2.py → look → fix → render_frames.sh K 8 (two detached chunks at a time, ~110 s per pair on 2 CPUs) → encode.sh sub / final.
