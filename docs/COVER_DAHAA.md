# COVER_DAHAA — why our covers don't get clicked, and the rules for new ones

Written 2026-12-03. Owner report: low click-through on long-video covers. Extends docs/THUMBNAILS.md (keep its checklist); this file adds the competitor findings and the new rules.
Art is now made by the owner on **Infinall** (no generate_image here); we write the image prompt + the 2–3 Arabic words, text is added after (Tajawal ExtraBold, scripts/cover_scene.py text_block, or in Infinall).

## 1. Competitor covers (maxresdefault viewed 2026-12-03)
| Video (views) | What the cover is |
|---|---|
| راس مدوّر — الفتنة الكبرى (854K) | **No text.** Small white stick-figure in the middle of a road, two black armies with green vs red flags on each side, sunset sky. The *dilemma* is the picture. |
| راس مدوّر — مكة زمن النبي ﷺ (339K) | No text. Hero in the middle pointing; left = dark idols + angry crowd, right = Kaaba + bright crowd. Before/after split. |
| السيناريو البديل — تكبر بالعكس (1.2M) | The impossible idea in one glance: old bearded baby in a crib → adult → child; two red tag labels «العمر 0» «العمر 70»; neon purple/orange. |
| السيناريو البديل — أخطر سر (217K) | Big dark hooded face (left, ~45 %) with a glowing eye, red line to a smiling girl, red tag «جريمة قتل». |
| Mr Wimpy — ساموراي (576K) | Huge cold face, blood-spattered, night village, text in a dark box «ستعيش مثل الكلب», small white arrow. |
| Mr Wimpy — تاجر (479K) | Huge grinning face (left 45 %), bag of gold, soldiers behind, text box «ستعيش حياة ملحمية» + small hand-written note with arrow. |
| عجايب — فلوس ما تخلص (101K) | Big happy face + gold card, Riyadh skyline, Lambo, worried wife; 3 words «فلوس ما تخلص!». |
| عجايب — الصحراء (88K) | **Before → after split**: man digging in sand with a red circle on the water (left) → mud-brick city at night (right), big orange arrow, «من الصفر!». |
| NabeehTV — نووي (41K) | Mushroom cloud + host reacting (right), «انفجار نووي!» 2 words white/yellow. |

What wins: **an idea you understand in one second** — a dilemma (two sides), a transformation (before → after), or an impossible situation — plus one big, *specific* emotion. Text is 0–3 words, often a tag/label, never the title again.

## 2. What is wrong with ours (live thumbnails checked 2026-12-03)
1. **Same face, same pose on every cover** (hadama v3 a/b, well7 a: big host on the right, both hands up, mouth open). In the feed the videos look identical and the emotion is generic "scared".
2. **No idea in the picture.** It's "a man is scared + some background"; there is no dilemma, no before/after, no impossible thing. The story object is small (rig in well7 A) or wrong (pump-jacks in well7 C are a later technology; oil splash at the blowout, which was mud and gas).
3. **Text gives orders or answers**: «لا تقرب!»، «اطلع بسرعة!»، «نفط! أخيراً» (spoils the ending), «6 آبار فاضية» (unclear without the story). None opens a question.
4. **Cover ≠ title.** well7 live: title «الساعة 11 الليل… والبئر انفجر!» but live cover is cover_c «6 آبار فاضية!» (empty desert). hadama live cover «وين ننام؟» (sad, passive) under a title about 500 houses.
5. **Text repeats the title** (well7 A «البئر انفجر» = title).
6. **No real-history cue**: nothing says "this really happened in Najd / Kuwait in 1934" — it reads as one more fantasy what-if.
7. Older caravan/pearl covers: tiny figures, flat beige/teal, 6–7 words, and the shadda on «سَنة» renders wrong.
8. **Titles are long** with parentheses «(بئر الدمام رقم 7، 1937)» → cut on mobile; the question is at the end.

## 3. Rules (every long cover)
C1. **One idea in one second**: a dilemma (two sides), a transformation (before → after with an arrow), or the impossible moment. Write the idea in one sentence before making the art.
C2. **One huge subject 40–60 % of the frame** with a *specific* emotion that belongs to this story (protecting someone, hiding a cough, staring at a choice) — not the generic hands-up scream. Change the pose/side every video.
C3. **A real-history cue** in the scene: mud-brick Najdi houses, palm trunks, lantern, era clothes, a door, a dhow — so it says "this happened here".
C4. **High contrast**: deep night blue/black vs one hot colour (lamp orange, fever red). One red accent (circle/arrow) on the detail that matters.
C5. **Text 0–3 words**, a question or a stake the title doesn't say. Allowed: a label tag (red box) like Scenario. Never repeat the title, never give away the ending, no full year.
C6. **Cover, title and first 5 seconds of the video show the same moment.**
C7. **Titles ≤ 50 characters**, tension first, place/keyword early, no parentheses. One of the 3 titles is a «لو عشت…» question.
C8. Upload 3 covers to YouTube **Test & Compare** every time; NabeehTV is clearly testing titles too.
C9. Keep the bottom-right clear (duration), test at 160 px (THUMBNAILS.md §8), honest (no gore, no faces of real royals/scholars).

## 4. Example: rahma-long (Infinall prompts, 16:9, no text in image)
Style line to append to every prompt: *"2D flat cartoon illustration, bold clean outlines, YouTube thumbnail composition, 16:9, ultra high contrast, saturated, no text, no letters, no watermark."*

**A — «يده نار…»** (the hook moment, protective emotion)
Prompt: "Extreme close-up of a young Najdi Saudi man (about 18, short black beard, white ghutra with black agal, white thobe) filling the right 55% of the frame, holding his little 8-year-old brother tightly against his chest; the boy is feverish with red cheeks, eyes half closed, sweat on his forehead. The young man's face shows fear and fierce protectiveness, eyebrows raised, eyes wide, looking straight at the viewer. Lit only by a warm orange oil lantern from below; everything else deep night blue. Left background: a narrow mud-brick alley of old Riyadh at night, two tiny dark silhouettes carrying a wooden house door with a wrapped shape on it, far away and not graphic. Strong orange rim light on the man, deep blue shadows." + style line.
Words: «يده نار…» (white) — optional red tag «سنة الرحمة».

**B — «أقعد ولا أهرب؟»** (the dilemma, Rassmdawar split)
Prompt: "Split composition. In the center, the head and shoulders of a young Najdi Saudi man (white ghutra, black agal) filling 45% of the frame, torn and anxious, eyes looking sideways to the left. Left half: a warm orange-lit mud-brick room with a small feverish boy lying on a floor mattress under a blanket, an oil lamp beside him. Right half: a cold blue night scene of the open town gate of old Riyadh with an empty desert road and a camel waiting. A sharp vertical light split between warm orange and cold blue behind the man." + style line.
Words: «أقعد ولا أهرب؟» (yellow, upper right) — or tag «الصخونة وصلت».

**C — «جاني الدور»** (mid-video twist, fever vision)
Prompt: "A young Najdi Saudi man lying on a floor mattress, his sweating face huge in the left 50% of the frame, eyes wide in terror, lit by a dim orange lantern. Behind him, rising from the dark doorway, a glowing pale-blue ghostly horseman with a long spear lunging toward his chest, like a fever dream, semi-transparent, not gory. Deep black-blue room, mud walls, palm-trunk ceiling beams. Strong contrast between the warm face and the cold ghost light." + style line.
Words: «جاني الدور!» (white) — or «فارس برمح؟!».

Recommended order for Test & Compare: A (matches the first 5 s and title 1), B, C.
