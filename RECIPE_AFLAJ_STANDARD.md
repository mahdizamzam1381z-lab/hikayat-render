# RECIPE — «الأفلاج في عُمان» reference build (official standard for every دهاء التاريخ short)

> دستور عمل کامل ساخت شورت «الأفلاج في عُمان» — جزء به جزء (موضوع، متن، صدا، کاراکترها، انیمیشن، صدا‌گذاری، زیرنویس، کنترل کیفیت، آپلود) تا هر ایجنتی دقیقاً با همین کیفیت بسازد؛ تنها تغییر مجاز: محیط «خیلی خیلی کم» شارپ‌تر و رنگ‌ها کمی پررنگ‌تر (بخش ۹).

Distribution: give the kit only to agents the channel owner authorises (it carries the owner's film source; the vendored engine code is MIT, the font is OFL 1.1, the Aflaj film code/docs are the owner's).
Reference video: YouTube `Iqu33Glv4-8` («كيف تلقى ماي بالصحراء؟ من بير ناشف لين فلج يمشي تحت الأرض»), channel دهاء التاريخ (@dahaatarikh). Built 23 Nov 2026, Manus VERDICT PASS, owner said (24 Nov 2026) the quality is very good and must stay exactly like this.
Written 24 Nov 2026 (Tehran time, UTC+3:30; = 23 Nov 2026 evening UTC). Agent-agnostic **Linux reference pipeline**: any agent with a Linux shell, internet access, package installation (apt via sudo or root) and its own Gemini key can run it — not tied to Hark or any vendor tooling. Everything below refers to the kit `RECIPE_AFLAJ_KIT.zip` (unzip → folder `aflaj-kit/`, called **ROOT**). All paths are relative to ROOT. The Aflaj film's complete source is in `films/aflaj-short/`; its frames re-render identically on the reference setup (selftest.sh = a three-frame reference check, diff 0.0; the full film was not re-encoded for the check).

Secrets: only via environment variables — `GEMINI_API_KEY` (your Gemini key, Google AI Studio free tier), optional `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_API_TOKEN` (free Workers AI, only for hard props), and your Manus key for the reviewer. Never write a key into a file, a log or a message. No paid services, ever.

Rule priority: `MANUS_RULES.md` (owner ↔ Manus rules R1–R24) > this recipe > `ANIMATION_QUALITY.md` > `HOST_RIG.md`. This recipe is consistent with MANUS_RULES; where older docs in the kit mention `$B/…` read it as ROOT.

---
## 0. Kit contents (ROOT)
```
setup.sh                 from-scratch install (apt, Node 22, `npm ci` from engine/package-lock.json = playwright-core 1.63.0 + its chromium-headless-shell, Python venv with pinned versions, Whisper model, font)
selftest.sh              three-frame reference check: renders 3 Aflaj frames, compares with ref_stills/ (expect diff 0.0)
engine/                  vendored render engine (lemo-opuscar core CODE only, MIT per its LICENSE rule 4, commit 3a7132b; no lemo-opuscar docs, films or media are included): core/lib.js, core/render/{still,page,serve,browser}.mjs, core/audio/sfx.py, package.json + package-lock.json
fonts/Tajawal-ExtraBold.ttf (+OFL.txt)
scripts/                 gemini_tts.py · add_subscribe.py · cf_prop.py · cut_props.py · sheet2.py · mids.py · render_all.sh · new_film.sh
tweak_2026-11-24/        OWNER TWEAK (section 9): envlook.js + apply_owner_tweak.py + before/after picture
films/aflaj-short/       the complete reference film (every source file, script, timings, subtitles, Manus review rounds stage*_r*.txt)
ref_stills/              reference frames + a contact sheet
MANUS_RULES.md HOST_RIG.md ANIMATION_QUALITY.md MANUS_LESSONS.md   the rule docs
```
Not included (size): voice WAVs and MP4 outputs. Re-create the voice with step 11.3 (a new TTS take is never bit-identical, so re-run 11.4–11.6 after it).

Film folder files (`films/aflaj-short/`): `N.txt` script · `tts.py` (= scripts/gemini_tts.py) · `cut.py` silence trim · `whisp.py` Whisper words → `words_cut.json` · `shots.js` (shot list + cameras) · `shots_list.txt` (`name|anchor`) · `align.py` → `times.json` · `retime.py` (2.0 s floor) · `helpers.js` (camera, drawing helpers, palette, HOST RIG) · `world.js` (= `world_base.js` + `_sun.js` + `world_aflaj.js`, concatenated; edit world.js) · `scenes.js` (one function per shot) · `head.html` + `render.js` (page head, renderer, transitions, tag) · `assemble.py` → `index.html` · `stills.sh` + `mids.txt` + `sheet2.py` (QA) · `render_frames.sh` / `render_range.sh` (frames) · `mix.py` (SFX + ambience + voice mix) · `subs.py` (.ass/.srt) · `encode.sh` (-sub.mp4 and -final.mp4 with the subscribe button).

---
## 1. Topic, research, fact-check, Manus review stages
**Topic**: Arab/Islamic history first (owner 21 Nov 2026), Gulf-life angle welcome; niche «حلول ذكية غيّرت التاريخ» = one real problem → how people solved it → what came next. Banned: anything Iran/Persia-related (also on maps), political/sectarian/OPEC topics, depicting prophets/companions/caliphs/Ahl al-Bayt, Qur'an or adhan audio, repeats of earlier topics (keep a `topics-used.md` list: `date | slot | topic | folder | video id`), the Thai cave 2018. Aflaj = owner-chosen Gulf topic 1 of 23 Nov.
**Research**: facts only from university / museum / institutional / scholarly / primary sources (UNESCO, Britannica, Smithsonian, journals). Wikipedia = discovery only. Aflaj sources: whc.unesco.org/en/list/1207 · UNESCO nomination dossier whc.unesco.org/document/168885 · Nash, PSAS 37 (2007) archaeoastronomy.it/PSAS37-2007-Nash.pdf (star timing) · University of Nizwa «Ishraqa» article_176924 · Brill 2022 doi 10.1163/26666286-12340028.
**Fact rules**: no unsourced numbers; hedge what is not universal («تقول اليونسكو», «تقول المصادر», «بعض الروايات», «مثل بعض الأفلاج», «وببعض القرى»). Keep a written list of dramatized items. Aflaj dramatized list: host as one farmer who builds the whole falaj; his kids; three trial holes; helper hauling spoil; flood test on the open channel; neighbours' quarrel; raiders at dusk; tower guard scene; visitors today; ✗/✓ pills.
**On-screen label «مشاهد تمثيلية»**: drawn by the renderer on EVERY frame: Tajawal 700 34 px, white @ .78 on a dark pill rgba(0,0,0,.28), top-centre, pill y 70–122 px (radius 26, padding 18). Never over subtitles (y 1085–1205) or the subscribe button (y 520–690). Code in render.js (section 5.9).
**Manus review pipeline** (Manus = reviewer only, one existing Manus chat; never create Manus tasks/projects):
1. STAGE 1 text rounds: send topic + sources + full script + timed shot list (start–end s, framing, host movement M, ≥3 timed events per shot, light plan, sound plan, measured TTS length + the trimmed voice WAV). Manus answers `VERDICT: APPROVE` or `VERDICT: CHANGES` + numbered fixes. Aflaj: R1 CHANGES (6 items: wording of lines 6, 7, 11, 13, 17 for accuracy + new shot list with ≥2.0 s shots) → R2 CHANGES (dramatization tag on every frame) → R3 APPROVE. Files: stage1_r1/r2/r3.txt.
2. STAGE 1.5 rough MP4 (full length, final voice, draft SFX, subs, tag, no button). Manus must WATCH at normal speed and judge acting (anticipation → contact → follow-through), foot slide, limb pops, hand–object contact, identity drift, frozen moments, staging/clarity without narration, the 3 wide shots, cutaways, transitions, light/depth, anything that sounds like music or a repeating pattern, the hook and the loop. Aflaj v1 → CHANGES (5 items: foot slide; pick/slab/shovel/gate contact; flood breaking the channel + siphon flow along the path; sundial shadow tip travelling; light flicker) → all fixed, full re-render. File: stage15_r1.txt.
3. STAGE 2 final MP4 (the exact upload file, with button) → `VERDICT: PASS`. File: stage2_r1.txt.
4. Owner approval → upload PRIVATE → publish/schedule only when the owner says so (reversible steps only).
Every message to Manus starts with a header like `[From <agent> — production agent for @dahaatarikh. STAGE … REVIEWER ONLY — do not build, edit, render, upload or publish]` and asks for the first line `VERDICT: …`.

---
## 2. Script (N.txt)
Structure that passed (Aflaj, 22 lines, 198 words, one sentence per line, 2nd person «أنت» throughout):
- Line 1 = visible danger to YOU in second 1 (the hook image): «تنزّل الدلو في بيرك… ويطلع لك رمل.»
- Line 2 = stakes + the question (the title question): «…كيف تلقى ماي بالصحراء؟»
- Then a chain «your solution → the world answers back (بس…) → better solution (فـ…)», 6 real causal turns (R8: 4–6; no forced 8–12 quota; not every line starts with بس; some steps are discoveries).
- 2 sourced "today" lines with hedged numbers (UNESCO ~3000 aflaj working; 2006: 5 on the World Heritage list).
- Last line closes the loop back to the hook image (the dry well, the bucket) so frame N cuts into frame 0.
- Dialect: SIMPLE SAUDI with a light Najdi colour (like the competitor channel عجايب/@ajayebtoons), not Fusha, not heavy dialect; read aloud and fix stilted lines. 170–210 words (Aflaj 198), measure the real TTS: target 85–90 s, ceiling ~95 s (Aflaj 85.45 s). Cut repetition before speeding up.
- Banned in narration: «مبروك», spoken CTA / «اشترك», comment question, outro, end card, «لو…» opener is NOT required (it lives in the title when used), unsourced numbers, Iran/Persia anything.
Title formula: «كيف …؟ …» (owner-approved A/B form, used for Aflaj) or «لو … صار عندك …». Never #shorts.

Worked example — the full Aflaj N.txt (exact):
```
تنزّل الدلو في بيرك… ويطلع لك رمل.
نخلك يذبل، وعيالك عطشانين… كيف تلقى ماي بالصحراء؟
تطالع الجبل وتقول: أكيد الماي تحته.
فتحفر بير عند رجل الجبل… وتطلع ناشفة.
تحفر ثانية… وثالثة… لين يطلع الطين مبلول.
هذي بير الأم، وتخليها كم يوم تتأكد إن مايها ثابت وما ينقطع.
بس الماي بعيد عن مزرعتك، وما تقدر تنقله بالقِرَب كل يوم.
فتحفر نفق تحت الأرض، ينزل شوي شوي، والماي يمشي فيه بروحه.
بس جوّا النفق الهوا يخنقك، والتراب ما تدري وين توديه.
فتفتح فتحات من فوق: تطلّع منها التراب، ويدخل منها الهوا.
وإذا الصخر لين، تسند السقف بجذوع النخل وصفايح حجر عشان ما ينهار.
بس قدامك وادي… وإذا جا السيل يكسر قناتك.
فتسوي مثل بعض الأفلاج: مجرى مسكّر تحت الوادي، مدخله أعلى من مخرجه، فيطلع الماي من الجهة الثانية.
وأخيرًا… الماي يطلع في مزرعتك.
بس جيرانك يبون نصيبهم، وتبدأ الهوشة.
فتقسمون الماي بالوقت: بالنهار تراقبون ظل العمود على الأرض.
وببعض القرى، بالليل تضبطون دور الماي بطلوع نجوم تعرفونها.
بس الماي صار كنز، والكل يطمع فيه.
فتبنون أبراج مراقبة تحرس الفلج.
تقول اليونسكو إن عُمان فيها حوالي ثلاث آلاف فلج للحين شغالة.
وفي ألفين وستة، دخلت خمسة منها قائمة التراث العالمي.
والبير اللي نشف؟ الحين الماي يمشي تحته… وأنت ما نزّلت الدلو.
```

---
## 3. Voice
- Gemini API, model `gemini-3.8-flash-tts` (fallback `gemini-2.5-flash-preview-tts`), prebuilt voice **Sadaltager**, mono 16-bit PCM 24 kHz → WAV. Script: `scripts/gemini_tts.py N.txt voice.wav` (same file as films/*/tts.py), key from env `GEMINI_API_KEY` sent as header `x-goog-api-key`.
- EXACT style prompt (prepended to the script text, then two newlines):
```
Read in SIMPLE SAUDI Arabic with a light Najdi accent (سعودي نجدي بسيط، مثل قناة عجايب), not white Gulf, not Fusha: male storyteller talking directly to the listener (you), brisk pace with no long pauses; tense and urgent on the danger lines, calm and curious on the discovery lines, warm and confident on the result lines:
```
- Request: `POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`, body
  `{"contents":[{"parts":[{"text": STYLE + N.txt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Sadaltager"}}}}}`; audio = base64 `candidates[0].content.parts[0].inlineData.data`.
  If 403/429 or quota: try the fallback model; if both fail, stop and report (never pay, never enable billing).
- Aflaj take: 99.4 s raw → `cut.py voice.wav voice_cut.wav 0.35` → 85.3 s. cut.py: 20 ms abs envelope, silence threshold = max(2 % of peak, 1e-3), every pause longer than 0.35 s is shortened to 0.35 s (keeps half on each side).
- Whisper alignment: `whisp.py ar N.txt` = faster-whisper `small`, CPU int8, language ar, word_timestamps, NO initial prompt, input resampled to 16 kHz → `words_cut.json` [[start,end,word]…]. Whisper hears Najdi g/j for qaf («جدامك») — fine, text always comes from N.txt. `align.py` normalises Arabic (strips tashkeel/punctuation, إأآ→ا, ة→ه, ى→ي), difflib-matches N.txt words to Whisper words (Aflaj 143/198 exact, rest interpolated) and puts each shot start 0.08 s before its anchor word; `dur = last word end + 0.2 + 0.35` (85.45). Narration offset in the film: VO = 0.2 s.

---
## 4. Characters
### 4.1 Host (brand character; code: `person()` in helpers.js with `head:'arab'`, wrapper `host()` + `HOST()` in world.js)
- Gulf man, white thobe `#F4F1E8` (shade `robeD` = robe mixed 12 % toward black), white ghutra `#FFFFFF`, red agal band `#C8433A`, black beard + moustache `#1A1616`, skin `#D9A16B`, legs = skin colour (sandals `#6b4423` ellipses .13×.06 u), outline `OL = rgba(34,26,26,.62)`.
- Proportions (units of u = h/1.8; host h = HH = 3.4 world units, so u = 1.889): feet at y 0, hips .55, thobe trapezoid from shoulders (±.2, 1.45) to hem (+.34/−.32, .28), shoulders 1.38, upper arm .36, forearm .34, hand circle r .075, limb width .15 (legs .14) with an outline stroke .07 wider, neck 1.47, head centre 1.76, head r .29; beard = half-disc r .27 under the head centre −.1; moustache quad; ghutra = half-disc r .30 centred +.15 above head, agal band rect .62×.075 at +.16, ghutra tail triangle down the back swaying `sin(lt*2.2)*.015 u`.
- Line widths: `shape()` stroke = clamp(lw·cam.s, 1.5·K, 7·K) (default lw .05); limbs w·cam.s; face lines `max(1.4·K, w·cam.s)`.
- Face palette (SOLID, never OL — this is what fixed the old "blank white eyes" bug): `FACE = { ink:'#1A1414', iris:'#4A2E1A', pupil:'#0E0A08', line:'#2A1E1A', mouth:'#8C2A24', tongue:'#C9574A', teeth:'#FFFFFF', lip:'#E58B77' }`.
- Eyes: white sclera ellipses rx .072·u·sc (back eye ×.9), ry .088·u·sc; iris r .047·u·ps, pupil .56 of iris, highlight .26 of iris offset (−.014, +.016)u. Upper lid = skin ellipse sliding down by `lid`, lower "smile" lid by `low`; lids slant with the brows `(ho−hi)·3`.
- Gaze: base `look:[x,y]` (−1..1, x>0 = facing side) + **saccades**: new random target every 0.85 s, 0.08 s eased jump, amplitude .35 (x) / .30 (y); `sacc:0` freezes (use for deliberate darting `look:[sin(lt*6)>0?1:-.6, .25]`).
- **Blinks**: period 2.6 + (|seed| mod 1.4) s, 0.14 s sine close; `blinkAt:t` forces one; `blink:false` off.
- **Brows**: thick tapered 6-point polygons in FACE.ink, inner/outer lift per emotion, `as` lifts the back brow (think/sly), `browUp` extra lift.
- **Mouth**: closed lip curve (`cv` + smile / − frown) or open mouth with teeth bar + tongue; `ang` = clenched teeth; `talk:0..1` flaps `(.2+.5|sin(lt·11.3)·sin(lt·4.7+1)|)`.
- **Emotions** (numbers, blendable): 
```js
const EMO0 = { hi: 0, ho: 0, as: 0, lid: .12, low: 0, op: 0, cv: .35, mw: .9, sc: 1, ps: 1, tl: 0, ang: 0 };
happy:{hi:.05,ho:.03,lid:0,low:.3,op:.6,cv:1,mw:1.2,tl:-.06}   joy:{hi:.08,ho:.06,lid:0,low:.5,op:.9,cv:1,mw:1.3,tl:-.1}
proud:{hi:.02,ho:.05,lid:.3,low:.2,op:0,cv:.9,mw:1.1,tl:-.12}   wide:{hi:.1,ho:.08,lid:0,op:.75,cv:0,mw:.55,sc:1.15,ps:.72,tl:.04}
worried:{hi:.09,ho:-.03,lid:.22,op:.18,cv:-.7,mw:.8,ps:.9,tl:.07}   sad:{hi:.08,ho:-.05,lid:.4,op:0,cv:-.9,mw:.8,tl:.12}
angry:{hi:-.07,ho:.04,lid:.35,low:.1,op:.3,cv:-.4,mw:1,ps:.9,tl:-.03,ang:1}   think:{hi:.02,ho:.05,as:.07,lid:.3,op:0,cv:-.15,mw:.6,tl:.08}
sly:{hi:-.02,ho:.05,as:.05,lid:.42,low:.15,op:0,cv:.8,mw:1,tl:-.05}   calm:{lid:.2,cv:.5}   sleep:{lid:1}   (+ extras sweat:true, tears:true)
```
- Keyframe helpers (shot-local time `lt`): `EXP(lt,[[0,'worried'],[1.2,'happy']])` = 0.22 s smoothstep blends; `GEST(lt,[[0,'stand'],[.8,'point'],[1.6,'pump']])` = 0.3 s blend with +10 % sine overshoot; `KEY(lt,[[t,v],…])` eased numbers (positions, crouch, hop).
- POSE library (`[[shoulder,elbow] front, back]`, radians from straight down, + = forward): stand hips carry up point push pull shield think shrug present low count cheeks clutch cross shake open vee + animated scratch wave pump talkL talk2 clap shrugB; film-local: runA (run), climbA, pullA (rope hauling), SHADE (hand shading eyes `[[2.85,2.05],[-.1,.2]]`).
- **Alive** idle (host default): breathing bob `sin(lt·2.3)·.012u`, lean sway `sin(lt·1.25)·.018`, arm sway ±.045/.04 rad, head sway `sin(lt·1.6)·.025`, `nod` = `sin(lt·9)·.06`, emotion head tilt `tl`.
- A raised front arm is drawn BEHIND the head automatically (face never covered); `armFront:true` overrides.
- **Walk without foot slide**: phase from distance travelled `walkPh = WP(dx) = |dx| / (.14·h/1.8)`; stride = triangle wave `(2/π)·asin(sin ph)·.22`, lifted foot `max(0, s·cos ph)·.16`; host() adds stride bob `.05·|cos ph|` and forward lean `.03 + .02·sin(2ph)`. Contact shadow under every character: radial ellipse (scaleY .28), host rx .95u alpha .4, others .25.
- **Contact with tools**: tools are drawn from the hand position returned by `host()` (`r.hf` front hand, `r.hb` back hand) plus `grip(p)` skin circles over the handle: rope from both hands to the pulley, pick whose tip is locked to a fixed soil point at contact (TG = [1.25,.08]), shovel handles through both hands, slab carried with hands on its edges, pull pole from hand to the sluice gate, torch/lantern/bucket at `r.hf`.
- Acting rules: «بس…» (problem) lines → worried/wide/sad/angry, gestures cheeks/shrugB/clutch/shield/scratch, darting gaze, sweat when tense. «فـ…» (solution) lines → calm → happy/joy/proud, gestures point→vee/pump/present/clap/wave, nod or hop on the reveal. Every shot ≥1 expression change AND ≥1 gesture change AND a moving event. No two consecutive shots with the same pose; `point` max 2 times per film. Host changes position in 27 of 32 Aflaj shots.
- Frame placement: `FH(hxp, s, fy, wx, wy)` puts the host's head centre at screen (hxp, fy) at scale s; keep `fy + 0.76·s < 1070` (beard above the subtitle band). Close s 285–315 fy 790–800; medium s 150–190 fy 820–850; first shot `FH(330,205,800,-1.4,0)`.

### 4.2 Secondary characters (same rig: eyes, brows, mouth, blinks, saccades, alive)
| who | function | design |
|---|---|---|
| kids (shots palms, arrive, today2) | `kid()` h 2.2 (second kid 1.9), `head:'cn'` round head + black hair cap `#1E1616`, robes `#E8E2D2` / `#D9C8A8`, skin legs | empty cups (`cup()`), sad→worried, later joy + hop `|sin(lt·6)|·.25` + pump + splashes |
| neighbours (quarrel, lantern) | `villager()` = `npc()` h 3.2, `head:'cn'`, beard `#3A2E28`, robes from `ROBES = ['#B0503E','#3E6FB0','#C9973E','#5D8A4A','#8A6AA8','#4A7A8A','#A86A4A','#6A5A8A']` (used 0, 3, 5) | angry pushing with shovels through both hands, then worried/sad; lantern neighbour normal→happy + wave + nod |
| raiders (raiders, tower) | `raider()` h 3.2, `head:'thief'` = dark hood `#2b2b33` with a skin eye-slit, robe `#3A3348`, pants `#2A2636` | crouch .3, lean .15, sly; one lifts a shovel; run away with runA, wide eyes |
| guard on the tower | the host himself climbs the tower (`climbA`), torch in front hand, angry shout (`talk:1`, sound arcs) | |
| helper hauling spoil (basket) | off-screen above the shaft: only his rope + basket move (rope from y 9 down to the basket) | |
| visitors today (y2006) | `visitor()` h 3.1, `head:'cr'` hair quiff, robes `#5E8A9A` (straw hat) and `#8A6AA8`, pants `#2E3446` | walk in, happy→wide, one raises a phone with a white flash pulse at 1.45 s |
All secondary characters get their own `EXP`/`GEST`, seeds so blinks/saccades differ, shadows, and walk phases from distance.

---
## 5. Animation, world, camera, look
5.1 **Canvas / engine**: 1080×1920, 30 fps, HTML canvas 2D in headless Chromium (playwright-core 1.63.0, chromium-headless-shell). `window.render(t)` draws frame t; `engine/core/render/still.mjs` screenshots JPEG q 92. World units: `X(x)=W/2+(x−cam.x)·cam.s`, `Y(y)=H/2−(y−cam.y)·cam.s`, ground y = 0, K = W/1080. No AI images in the Aflaj film (IMG list empty); optional props via `scripts/cf_prop.py` (Cloudflare FLUX-1 schnell, free) + `cut_props.py` (white → alpha), reject outputs with letters.
5.2 **Layer system**: draw order per shot = sky → screen-space mountains (2 parallax ridges p .06/.16) → `layer(p, fn)` mid layers (village p .55–.8, grove p .7–.75; `layer` scales cam.s by (.55+.45p)) → ground → props/sets → characters (contact shadow first) → foreground (`FG`) → light/darkness overlays → (render.js) texture → vignette → UI pills → tag → wipe. Parallax only moves because the camera moves with the action (R14).
5.3 **Sets/backgrounds** (world_aflaj.js, palette `AF = { sand:'#E6BE80', sandD:'#CFA265', sandL:'#F2D49C', rock:'#A9774C', rockD:'#875A36', rockL:'#C08A58', earth:'#9A6B42', earthD:'#7A5030', earthDD:'#5A3A22', aq:'#3C88B0', water:'#4FB3D9', waterD:'#2F8DB8', mud:'#B08A5C', mudD:'#8E6A42', stone:'#C9A57A', stoneD:'#A07E58', green:'#4E9A4A', greenD:'#357A38' }`):
- `sky(lt, mode)`: day gradient `#5AACE2 → #B8E0F2 → #F8E8C6` + sun glow (in-scene light source) + drifting clouds; night `#070C22 → #16234A → #2E3C66` + 140 twinkling stars + moon; dusk `#2E3060 → #B8665A → #F0A866` + low sun; storm `#3E4656 → #727888 → #C9B08E` + 6 dark moving clouds.
- `mountains()`: Hajar-style jagged range in SCREEN space, sum of 5 sines, two ridges (`#B08360`, `#C79868`; night `#262A48`/`#30355A`), 3 strata lines + shaded gullies, always filled down to the screen bottom (no gaps, no pyramids).
- home well at noon (`homeBg`: heat shimmer, wilted palms `palmW(...,wilt .85)` brown drooping fronds, village, stone well head with pulley frame + spinning wheel), mountain foot (`footBg`), dry plain, cross-section cutaway `section()` (earth strata, blue aquifer band with bubbles, mother well, trial shafts, sloping tunnel growing toward the farm, water front with white flow streaks, access shafts with spoil rings and rising air puffs), tunnel interior `tunnelIn()` (rock, pick marks, water gutter, palm-trunk props + stone slab caps, shaft opening with daylight beam + dust motes), storm wadi `wadiBed()` with brown flood wave that breaks the open channel's stones, siphon set `siphonSet()` (covered conduit under the wadi; inlet visibly higher than outlet with a dashed level line; flow chevrons travel along the path with `pathPt()`), farm/oasis `farm()` (green beds, palms un-wilting via `wilt` 0..1, open stone channel `channel()` with flow front + splash, sluice gates), sundial pole + 5 marker stones whose shadow tip travels and lights the reached stone, round mud watchtower `towerB()`, night village with lit windows.
- Night/indoor light with in-scene sources and flicker: `oilLamp()` glow r 2.4·k·(1+.06 sin(13t)+.04 sin(29t)), `torch()` glow r 3.2·(1+.07 sin(12t)+.05 sin(27t)) alpha .5+.06 sin(19t), `lantern()`, and `darkness(lx,ly,r,a=.9)` = screen-space radial darkness around the source with radius flicker `1+.045 sin(11.3T)+.03 sin(23.7T+1)` (draw AFTER the lit things). Light plan: noon shots 1–12, 14, 18–23, 28–31; night→day at the well (9); tunnel oil lamp + shaft daylight beam (13, 15–17); night lantern (24–25); dusk (26); torch (27).
5.4 **Shots**: 32 shots, 2.1–3.8 s (floor 2.0 enforced by retime.py), ASL 2.67 s, film 85.45 s. Shot list (name · anchor · set · camera c0→c1 · punch time · transition-in):
```
hook 0.00 well FH(330,205,800,-1.4,0)→FH(310,235,790) punch .95 cut | palms 2.50 well cut | question 4.66 well punch 1.6 cut
mountain 6.76 WIDE#1 CM(-2.5,6.2,52)→(-1.2,6.6,58) whip | dig1 9.38 foot punch .2 + keyed cut-in to the hole at 1.95–2.15 | dig23 12.30 match
mud 14.50 ECU CM(.7,1.5,330) punch 1.4 | mother 16.60 cutaway match | wait 18.70 night→day | far 21.12 punch 2.6 | tunnel 24.82 cutaway match
slope 27.00 cutaway keyed pan | choke 29.50 tunnel punch 1.2 | shafts 32.70 cutaway match | basket 34.80 tunnel | roof 37.38 punch .9 | props 39.50 match
wadi 42.14 WIDE#2 CM(1.8,1.4,70) punch 1.9 wipe | siphon 45.44 cutaway | siphon2 49.21 punch 2.2 match | arrive 52.30 punch 1.1 whip | quarrel 55.08 punch 1.6
sundial 57.60 punch 2.3 | stars 61.38 wipe | lantern 63.50 punch .9 | raiders 65.76 punch 2.0 | tower 68.78 punch 1.0 | today 71.44 WIDE#3 CM(0,4.4,50) wipe
today2 74.20 match | y2006 76.40 punch 2.5 | wellA 80.20 | loop 83.27 → ends exactly on HOOK0 (last frame == frame 0)
```
Exactly 3 wide shots (R24). Every shot has ≥3 timed events (see stage1_r2.txt for each shot's events in local seconds), one close-up/cutaway per mechanism, ✗/✓ marks only 4 times (mother ✗, wait ✓, wadi ✗, siphon2 ✓).
5.5 **Camera** (render.js): per-shot move c0→c1 with smoothstep, scale interpolated in log space; optional keyed camera `CAMK` (dig1 cut-in, slope pan). Punch zoom at `pz`: +8.5 % scale, 70 ms attack, decay `exp(−3.2·q)`, shake amplitude `exp(−9q)·7 px` at 85/71 Hz.
5.6 **Transitions by meaning**: hard cut (impact), match cut (same place/object), whip pan (place change: ±0.12 s, outgoing/incoming offset 0.9·W, 6 ghost copies alpha .22 ±45..135 px, faint white streaks), stone-pillar wipe (time/place jump: sandstone column with red/gold bands sweeps R→L over 0.4 s). No white flash, no fades to black.
5.7 **Marks/labels**: `markPill(ok, sx, sy, k)` circle r 78 px, green `#2DB45A` ✓ / red `#E2463A` ✗, white 17 px stroke, back-ease pop; placed in screen fractions (≈ .75–.78, .28–.30) so it never covers the face or the subs. Number pills exist (`numPill`, Tajawal 800 64 px, white pill + orange `#F2A33A` base) but Aflaj used none.
5.8 **Look** (applied to the whole frame in render.js):
```js
OL = 'rgba(34,26,26,.62)';                         // soft dark outlines (world.js)
function texture() { g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .16; g.drawImage(TEX, 0, 0); g.restore(); g.globalAlpha = .07; g.drawImage(TEX, 0, 0); g.globalAlpha = 1; }
function vignette(a = .55) { const gr = g.createRadialGradient(W / 2, H * .5, H * .25, W / 2, H * .5, H * .78); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
// render(): ... scene(...); texture(); vignette(.3);  TEX = mottled paper: 2600 soft blobs r 6–66 px (white .03–.08 / black .03–.09) + 26000 2-px grain dots (mulberry seed 5)
```
There is no blur filter anywhere; the "soft" look = OL alpha .62 + texture + vignette .3.
5.9 **Tag** (render.js, every frame): `g.font = 700 34px Taj; pill rgba(0,0,0,.28) roundRect(W/2−tw/2−18, 70, tw+36, 52, 26); text rgba(255,255,255,.78) at y 97`.
5.10 **Render pipeline**: `assemble.py times.json index.html` concatenates head.html (with DUR/TIMES injected) + helpers.js + world.js + shots.js + scenes.js + render.js. Frames: `render_frames.sh K NCH` renders chunk K of NCH as `out/frames/f_<t>.jpg` (2564 frames for 85.45 s); Aflaj used 16 chunks, 2 at a time on 2 CPUs (~110 s per pair; ~0.1 s per frame). `render_range.sh A B` re-renders one shot after a fix. `scripts/render_all.sh films/<name> 16 2` does all chunks.

---
## 6. Sound (mix.py) — NO music
- Voice: voice_cut.wav at +0.2 s, cut 0.15 s after the last word (30 ms fade).
- Ambience, irregular only (nothing periodic → nothing that reads as music), per set: day (hook, palms, question, mountain, dig1, dig23, mud, far, wellA, loop) = gusty wind `windI` (random-walk envelope, band 250–1300 Hz) + scattered birds (gaps 1.8–4.0 s); cutaways = soft wind; tunnel (choke, basket, roof, props) = low brown rumble + random drips (0.7–2.6 s); farm/today = wind + low water gush + birds (1.2–3.2 s); night (stars, lantern, tower) = wind + single random-pitch cricket chirps (0.35–1.9 s); wait = crickets in its first second; raiders = wind + crickets; wadi = rain + strong wind. `scatter()` uses its own RandomState(7) with random gain .6–1.0 and pan ±.6.
- SFX keyed to shot-local times (they match scenes.js): rope creaks + sand pour + thud (hook), frond crack + footsteps (palms), 3 pick thuds + chisel ticks (dig1), squelch + drip (mud), gush + pop (mother), bird/creak/splash/ding (wait), leaking drips + pole thud (far), 7 chisel ticks (tunnel), gush (slope), coughs (choke), 3 shaft thuds (shafts), basket creaks + air whoosh (basket), grit + rock thud + crack (roof), trunk thud + stone slab (props), distant boom + flood rush + crack + running steps (wadi), gush/rush (siphon), gush + ding (siphon2), gush + steps + squelch (arrive), shovel clangs (quarrel), ding + steps + creak + gush (sundial), shimmer (stars), thud/creak/gush (lantern), creeping steps + whoosh (raiders), torch flare + shout + running steps (tower), footsteps + splashes (today/today2), camera click (y2006), clink (wellA). Footsteps are timed to walk phases (`steps(name, a, b, v, pan, dt≈.26–.37)`). Whoosh only on whip/wipe transitions.
- Mixing (sidechain): voice activity = 50 ms RMS > −32 dB re. peak, held 0.35 s; ambience gain −18 dB while he speaks (40 ms attack / 300 ms release), SFX −4 dB (30/250 ms). Levels: `sfx *= .7·peak/max(sfx)`, `amb *= .23·peak/max(amb)`. Result measured: **ambience −33.3 dB vs voice, SFX −12.5 dB vs voice**.
- Loudness: 5 passes of ffmpeg `ebur128=peak=true` → gain to −14 LUFS → limiter ceiling .64 → **−14.0 LUFS, true peak −2.1/−2.3 dBTP** (must be ≤ −1.5).
```python
ga  = np.interp(np.arange(N), td, smooth(10 ** (-18 / 20 * gd), .04, .3, SR / dec))   # ambience −18 dB under voice
gsx = np.interp(np.arange(N), td, smooth(10 ** (-4 / 20 * gd), .03, .25, SR / dec))   # SFX −4 dB under voice
sfx *= .7 * pk / (np.abs(sfx).max() + 1e-9); amb *= .23 * pk / (np.abs(amb).max() + 1e-9)
for it in range(5): I, P = lufs(mix); mix = mix * 10 ** ((-14 - I) / 20); mix = limit(mix, .64)
```
- Encode (encode.sh): frames → libx264 `-preset veryfast -crf 17 -pix_fmt yuv420p -r 30`, AAC 192 kb/s 48 kHz, `+faststart`; subtitles burned with the `ass` filter (fontsdir = film fonts/).

---
## 7. Subtitles + subscribe button
- Text ALWAYS from N.txt, timing from Whisper (subs.py: same normalisation/matching as align.py). Chunks 2–4 words, break after punctuation, a single leftover word is glued to the previous chunk; trailing «، . … :» removed (keep «؟»). Each event starts at its first word (+VO .2) and ends at the next chunk start (last one +0.3 s). 68 events for Aflaj. Also writes `<name>.srt`.
- Style (exact):
```
PlayResX: 1080 / PlayResY: 1920 / WrapStyle: 2
Style: S,Tajawal ExtraBold,92,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,7,2,2,60,60,720,178
```
= Tajawal ExtraBold 92, white, black outline 7, shadow 2 (back colour alpha 0x64), bottom-centre, margins L/R 60, **MarginV 720** (text band ≈ y 1085–1205), encoding 178 (Arabic). Host face must stay above y 1070.
- Subscribe button (silent, code-drawn; `scripts/add_subscribe.py IN-sub.mp4 OUT-final.mp4`, identical drawing inline in encode.sh): 560×170 PNG; red pill (230,33,23) radius 78 with 6 px white outline + soft shadow; white rounded play-box with red triangle on the right; «اشترك» Tajawal ExtraBold 86 white (Pillow RAQM, rtl). Appears for the last **2.2 s**, x = 260 (centred), top y = **520**; pop-in scale 0.6 → 1.08 over 0.2 s → 1.0 at 0.35 s, a "press" to 0.92 at +1.0–1.15 s. Audio untouched.

---
## 8. QA + upload
- Contact sheets: `stills.sh` renders the 96 sample times in mids.txt (3 per shot; `scripts/mids.py` makes them) into stills/ and sheet0–7.jpg (12 per sheet); `sheet2.py stills` makes qa2_*.jpg with the subtitle band y 1085–1205 drawn in magenta. LOOK at them: pupils visible, expressions vary, no face in the band, no arm over a face, nothing slide-like, props inside the frame.
- Motion QA: watch the full MP4 at normal speed (foot slide, limb pops, hand–object contact, identity drift, black frames, loop cut). Use render_range.sh to fix single shots.
- ffprobe gate: video h264 1080×1920 30/1, audio aac 48 kHz, duration 85.47 s for Aflaj (75–95 s allowed, target 85–90), -final same length as -sub; loudness −14 LUFS ±0.5, TP ≤ −1.5 dBTP.
- Upload (YouTube Studio, the channel's own Google account only): file `-final.mp4`; title «كيف …؟ …» or «لو … صار عندك …» (Aflaj: «كيف تلقى ماي بالصحراء؟ من بير ناشف لين فلج يمشي تحت الأرض»), no #shorts anywhere; description = 1–2 short simple-Saudi lines + one comment question, then 4 Arabic hashtags on their OWN last line; audience "No, it's not made for kids"; upload PRIVATE; after owner approval schedule in the next free slot of **09:30 / 13:30 / 18:30 / 22:30 Tehran** (Asia/Tehran). Log `date | slot | topic | folder | video id` in topics-used.md. Report to the owner in Persian: title, video ID, time, length, sources, dramatized items.

---
## 9. ★ OWNER TWEAK — 24 Nov 2026 Tehran time (= 23 Nov evening UTC; mandatory for every new short from now on)
Owner (verbatim): «کیفیت خیلی خوب شده میخوام همینجوری بمونه، فقط به نظرم یه کوچولو، خیلی خیلی کم، شارپ محیط بیشتر بشه، رنگ‌ها.»
RULE: keep EVERYTHING identical to Aflaj (script style, voice, host, characters, acting, camera, timing, texture .16/.07, vignette .3, subtitles, sound). ONLY the environment (sky, mountains, ground, sets, props, water, light overlays) becomes very slightly sharper and richer. Characters (host and every `person()` figure) keep the exact Aflaj colours and outlines.
Concrete values (relative to Aflaj):
| parameter | Aflaj | from 24 Nov 2026 (environment only) |
|---|---|---|
| environment outline OL alpha | .62 | **.70** (characters stay .62 = `OL_HOST`) |
| environment saturation | ×1.00 | **×1.06** |
| environment contrast (around mid-grey 128) | ×1.00 | **×1.04** |
| texture / vignette / subtitles / host | — | unchanged |
Implementation (already in the kit; `sh scripts/new_film.sh <name>` applies it automatically; or `python tweak_2026-11-24/apply_owner_tweak.py films/<name>`): a cached colour transform on `fillStyle`, `strokeStyle` and gradient colour stops that is ON while the scene draws and OFF inside `person()`:
```js
const OL_HOST = 'rgba(34,26,26,.62)', OL_ENV = 'rgba(34,26,26,.70)', ENV_SAT = 1.06, ENV_CON = 1.04;
// richC(c): L = .2126r+.7152g+.0722b;  v' = ((L + (v−L)·ENV_SAT) − 128)·ENV_CON + 128  (clamped, alpha kept)
// render.js:  ENV_ON = true; OL = OL_ENV; scene(...); ENV_ON = false;     helpers.js person(): ENV_ON = false; OL = OL_HOST; … restore before return
```
Measured on Aflaj frames: mean HSV saturation +7–8 %, luma std +0.4–1.4 %, characters unchanged; render speed unchanged (~0.1 s/frame). A canvas `filter` was tested and REJECTED (25–180× slower). Do not go further than these values; do not apply grading in ffmpeg (that would change the host too). Before/after: `tweak_2026-11-24/before_top_after_bottom.jpg`. The Aflaj reference folder itself stays untouched (it is the published film).

---
## 10. Environment from scratch
1. Linux (Debian 12/13 or Ubuntu 22.04+, x86_64 or arm64), 2+ CPUs, 4 GB RAM, ~3 GB disk, internet.
2. `unzip RECIPE_AFLAJ_KIT.zip && cd aflaj-kit && sh setup.sh` → installs apt packages (ffmpeg with libass/libx264, python3-venv, libraqm, libsndfile, fontconfig), Node 22, `engine/` npm deps (playwright-core 1.63.0) + `chromium-headless-shell` with its system libs, `.venv` (pinned: numpy==2.5.5, scipy==1.18.1, soundfile==0.14.0, soxr==1.1.0, pillow==13.0.0 (with raqm), faster-whisper==1.2.1, av<19; ONLY if a pin has no wheel for your platform does setup.sh fall back to unpinned versions — it prints that, and then output may differ slightly from the reference), the Tajawal font (from github.com/google/fonts ofl/tajawal, OFL) and the Whisper `small` model. Ends with `SETUP OK`.
3. `sh selftest.sh` → three lines `mean abs diff 0.0` (≤ 1.0 acceptable). If Chromium cannot start: `node engine/node_modules/playwright-core/cli.js install-deps chromium-headless-shell`; a custom browser can be used with `PLAYWRIGHT_CHROME=/path/to/chrome-headless-shell`.
4. `export GEMINI_API_KEY=…` (your Gemini key). Optional `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`.

## 11. Run order (empty machine + new topic → final MP4). PY=.venv/bin/python (from ROOT; inside a film folder use ../../.venv/bin/python)
1. Topic + sources (section 1) → send STAGE 1 to Manus. Check: topic not in topics-used.md, no Iran, sources institutional.
2. `sh scripts/new_film.sh <name>` → `films/<name>-short/` (Aflaj code + owner tweak). Write `N.txt` (section 2). Check: 170–210 words, one sentence per line.
3. `$PY scripts/gemini_tts.py films/<name>-short/N.txt films/<name>-short/voice.wav` → prints `ok gemini-3.8-flash-tts <seconds> s`.
4. `cd films/<name>-short && ../../.venv/bin/python cut.py voice.wav voice_cut.wav 0.35` → prints `raw -> trimmed` (target trimmed 85–90 s; >95 s → shorten the script and redo 3).
5. `../../.venv/bin/python whisp.py ar N.txt` → word count + timeline; writes words_cut.json.
6. Write `shots.js` (SHOTS `[name,'anchor words',set]` + CAMS) and `shots_list.txt` (`name|anchor`, same order); `../../.venv/bin/python align.py` → one line per shot `name index time M|i` and writes times.json; then edit OVR in `retime.py` and run it → asserts every shot ≥ 2.0 s.
7. Send the script + timed shot list (+ voice) to Manus until `VERDICT: APPROVE`.
8. Write `world.js` sets/props (keep world_base part + the tweak block), `scenes.js` (one SC function per shot, EXP/GEST/KEY acting, ≥3 events), then `../../.venv/bin/python ../../scripts/mids.py && sh stills.sh` → sheet*.jpg; `../../.venv/bin/python ../../scripts/sheet2.py stills` → qa2_*.jpg. Look, fix, repeat.
9. `cd ../.. && sh scripts/render_all.sh films/<name>-short 16 2` → `frames: N (expect N)` with N = round(dur·30).
10. Write the film's SFX events in `mix.py` (set lists `day/sect/tun/farmD/night`, TRN transitions, `ev()` lines); `cd films/<name>-short && HERE=$PWD ../../.venv/bin/python mix.py` → `LUFS -14.0 TP ≤ -1.5`, `amb under voice vs voice dB: ≈ -33`.
11. `sh encode.sh` → `sub-ok`, `final-ok` (writes subs.ass, <name>.srt, <name>-sub.mp4, <name>-final.mp4). Alternative: `encode.sh sub` then `$PY ../../scripts/add_subscribe.py <name>-sub.mp4 <name>-final.mp4`.
12. `ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate -show_entries format=duration -of compact <name>-final.mp4` → h264 1080×1920 30/1, aac 48000, duration as planned.
13. STAGE 1.5 (rough MP4 without button) and STAGE 2 (final) to Manus until `VERDICT: PASS`; fix shots with `sh render_range.sh A B` then step 11 again.
14. Upload Private, owner approval, schedule (section 8).

## 12. Adapting to a new topic (what changes, what never changes)
Never changes: helpers.js rig, world_base part of world.js (shadow, glow, texture, vignette, pills, palm, flame, smoke, lantern…), the tweak block, render.js (camera, punch, whip, wipe, tag), head.html, subs/encode/mix engine code, voice settings, sound levels, subtitle style, button, QA gates.
Changes per film:
- `N.txt` + title + sources + dramatized list.
- `world.js` topic part (the Aflaj part = everything after `// ===== AFLAJ OF OMAN — world`): new palette object, sky modes needed, set builders (place, era, props), screen-space background ranges, in-scene light sources. Reuse patterns: cutaway section() for any hidden mechanism, tunnelIn()+darkness() for dark interiors, pathPt() for flows along curves, KEY-driven growth (0..1) for building things in steps.
- `shots.js`: SHOTS, CAMS (c0, c1, punch, transition), CAMK for keyed cameras, HOOK0 = first and last camera (loop). Exactly 3 wide shots, 2.0–3.8 s, close-up/cutaway per mechanism, host big in shot 1, `fy+0.76·s<1070`.
- `scenes.js`: one function per shot with host blocking (KEY positions + WP walk phase), EXP/GEST per line meaning, secondary characters, tool contact via r.hf/r.hb + grip, ≥3 timed events, ✗/✓ ≤ ~6, loop shot uses `L = lt − d` so its last frame equals frame 0.
- `mix.py`: shot-name sets for ambience, TRN dict (whip/wipe whooshes), SFX `ev()` lines at the same local times as scenes.js; keep the mixing block untouched.
- If the topic needs objects code draws badly: `$PY scripts/cf_prop.py "prompt" films/<name>-short/img/x.jpg 6` → `cd img && python cut_props.py x` → add `'x'` to the IMG list in head.html.
