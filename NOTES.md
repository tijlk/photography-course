# Teaching notes

## User preferences
- **No recalled figures.** The user doesn't trust figures recalled from memory. Take precise values (specs, prices, settings) from authoritative sources and cite them, or leave them blank.
- **Public repo.** Keep personal and family details out of every file (no names, ages, locations beyond the trip region, dates beyond the stated window).
- **No communities.** Don't propose forums, groups or classes.
- **Short sessions**, 1–2 per week. One tangible win per lesson.
- Scope weighting: mostly camera tech and editing; style trends lightly; exactly one lesson on phone vs camera roles; one short lesson on sending JPEGs to the phone. No video.

## Publishing
- Lessons must work on GitHub Pages: `index.html` at the root links every lesson and reference doc; use relative links only. `.nojekyll` is present so Pages serves files as-is.

## Working notes
- Shared components live in `assets/`: `course.css` (stylesheet) and `quiz.js` (multiple-choice quiz driven by a JSON block in the lesson). Reuse them.
- Quiz answers: equal word counts, similar lengths, correct position varied.
- Network: in cloud sessions WebFetch can't reach most sources; downloading with `curl` through the session proxy works for Wikipedia, global.canon and nikonusa.com. cambridgeincolour.com, canon-europe.com and usa.canon.com refuse automated downloads (HTTP 403), so their content is unverified here.
- Lesson 0001's result line (score + missed topics) decides how much basics review goes into lesson 0002.
- Lesson files only render properly when served with `assets/` beside them (GitHub Pages, or the private artifact at https://claude.ai/artifact/V9s5Jg57B3F5AhWaHUMmNH). Opening a single lesson file on its own, e.g. in the Claude app's file viewer, shows unstyled text and no quiz. To update the artifact, rebuild its entry page from the `<body>` of `index.html` (no doctype/head; add `<title>` and the stylesheet link), then republish it with `assets/`, `lessons/` and `reference/` as supporting files.
- **Spaced review queue** (from LR-0002): handheld speed × crop factor, metering bright scenes (+ compensation), white balance kelvin direction, sunny 16. Lesson 0002 covered all four (snow and cabin simulators, plus review questions on handheld speed, sunny 16 and white balance). Revisit them again in lesson 0003 or 0004.
- `GLOSSARY.md` at the root is the canonical vocabulary (it doubles as the repo's domain glossary). Use its terms in lessons.
- Phase 2 is split: 0002 = EVF/exposure simulation + IBIS; 0003 = subject-detection AF + high ISO. Then phase 3 (buying).
- `assets/evf-sim.js` is a reusable viewfinder simulator (`data-scene="snow"` exposure task, `"cabin"` white balance task). New scenes can be added in `makeScene`.
- **Review queue after LR-0003**: (1) metering bright scenes, needs a quiz retrieval, so far only practised in the simulator; (2) exposure simulation on/off behaviour (missed in 0002); (3) handheld speed × crop, sunny 16 and white balance direction, now recovered: one light check later (spacing), not every lesson.
- Phase 4 setup checklist must include: exposure simulation ON.
- Lesson 0003 (AF + high ISO) included review questions on metering and exposure simulation. Phase 2 is done after 0003; next is phase 3, choosing a camera (needs current models, prices and EF-S adapter compatibility from manufacturer sources, cited).
- **Review queue after LR-0004**: empty. Do one light spaced check of metering, exposure simulation and handheld speed × crop during phase 4 camera setup.
- Before phase 3, ask the user: budget, brand openness, how much keeping the EF-S 17-55 matters, and weight/size limits.
- The user asked for a big-picture "what changed since 2013" overview (lesson 0004) after the focused lessons. Lesson: give an overview *before* deep dives when the learner is re-entering a field. Lesson 0004's checklist is the basis for phase 3 shortlisting.
- `.change` cards in `course.css` (what changed / for you / check) are reusable for comparison-style lessons.
- After LR-0005: phase 2 done. Phase 3 is blocked on the four user answers (budget, brand openness, 17-55 importance, size/weight). Mention "no AF calibration needed" once during phase 4, when testing the adapted 17-55.
- Phase 3 constraints are in the conversation, not here: the budget is personal and stays out of this public repo (the kit builder has a learner-entered budget box). Recorded here: leans Canon but calls it irrational; keeps the 17-55 only if it makes financial sense; at most two lenses on a hike, never ~3 kg of lenses.
- Lesson 0005 frames the choice as APS-C + 17-55 (path A) vs full frame with new lenses (path B); brand is only open on path B. `assets/kit-builder.js` takes learner-typed prices and budget (no invented figures). Waiting for the user's two kits.
- Euro prices: use Tweakers Pricewatch (tweakers.net). Product pages carry `"lowPrice"` in JSON-LD, and category listings (`/systeemcameras/vergelijken/?page=N`, `/cameralenzen/vergelijken/?page=N`) list product URLs. Tweakers search returns 418, so crawl the listings instead. geizhals.* and idealo.de sit behind a Cloudflare bot check: don't use them. Always date prices.
- User preference (2026-11-25): dual card slots are *not* a priority ("never had them before"). The several-unwiped-cards plan covers the risk. Don't weight dual slots in camera choices; mention them only as a nice-to-have.
- **Camera decided (LR-0007)**: Canon EOS R6 Mark II (used, dealer warranty) + RF 24-105 f/4L + RF 100-400. Manual: https://cam.start.canon/en/C012/manual/html/ (contents list at `js/contents.json`). Phase 4 starts once the user confirms it has arrived; before that, a short "first day with the R6 Mark II" checklist lesson is fine.
- Canon manual codes found on cam.start.canon: C004 R6, C012 R6 Mark II, C013 R8, C017 R5 Mark II, C018 R1, C021 R50 V, C022 R6 Mark III, C023 R6 V, C026 R8 Mark II.
- Kit arrived (2026-11-30): R6 Mark II **new**, RF 24-105 f/4L **new**, RF 100-400 **used** (the only second-hand item). Lesson 0006 = first-day checklist (`assets/checklist.js`, a reusable tickable list). It asks for the quiz result plus the learner's measured handheld limit at 400 mm.
- R6 Mark II specifics (manual C012): "Display simulation" (not "Exposure simulation"); animal detection covers dogs, cats, birds and horses; the lens IS switch combines lens + body IS.
- Learner decision (2026-11-30): **C-RAW + JPEG by default; standard RAW for night sky** (heavy shadow lifting/stacking). Suggest a custom mode (C1–C3) for night settings in the night-sky lesson. Firmware checked: 1.7.0 (current per Wikipedia, released 13 May 2026).
