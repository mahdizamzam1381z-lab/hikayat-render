# aflaj-short — Aflaj irrigation of Oman «كيف تلقى ماي بالصحراء؟» (built 23 Nov 2026, Manus-reviewed, rules: $B/MANUS_RULES.md)
Title (owner-approved «كيف…» A/B form): كيف تلقى ماي بالصحراء؟ من بير ناشف لين فلج يمشي تحت الأرض
Sources: whc.unesco.org/en/list/1207 ; UNESCO nomination dossier whc.unesco.org/document/168885 ; Nash PSAS 37 (2007) archaeoastronomy.it/PSAS37-2007-Nash.pdf ; Univ. Nizwa Ishraqa article_176924 ; Brill 2022 doi 10.1163/26666286-12340028.
Voice: tts.py (gemini-3.8-flash-tts via API, Sadaltager, style = SIMPLE SAUDI light Najdi, second person) 99.4 s → cut 0.35 → 85.3 s; 198 words; 32 shots (2.0–3.8 s, ASL 2.67), exactly 3 wide (mountain, wadi, today).
Retiming: retime.py moves 8 shot starts so no shot is < 2.0 s.
Manus: script R1 CHANGES → R2 CHANGES (tag) → R3 APPROVE; rough animation v1 CHANGES (5 items: foot slide, hand–tool contact, flood/siphon flow, sundial shadow, light flicker) → all applied, full re-render → final review (see below).
Dramatized: host as one farmer who builds the whole falaj; his kids; three trial holes; helper hauling spoil; flood test on the open channel; neighbours' quarrel; raiders at dusk; tower guard scene; visitors today; ✗/✓ pills.
New techniques (reuse): screen-space jagged mountain range (mountains() in world_aflaj.js, no pyramids, no gaps); section() cutaway (mother well, aquifer, sloping tunnel, shafts); tunnelIn() + darkness() lamp lighting with flicker; siphonSet() with pathPt() flow chevrons; host() adds stride-phase bob/lean; render_range.sh re-renders one shot.
Sound: mix.py — irregular scatter() ambience (birds/crickets/drips at random gaps), windI() random gusts, ambience −33 dB under the voice, no music; −14.0 LUFS, peak −2.3 dBFS.
Uploaded Private 23 Nov 2026 ~23:00 Tehran: video Iqu33Glv4-8. Final review: Manus VERDICT PASS (stage 2 round 1).
