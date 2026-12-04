# Content engineer brief — Aspects of Electrosurgery, 2026 edition (full build)

You are one of ~15 engineers working IN PARALLEL on branch `modernize-full`. Each owns a set of topics.
Repo root: the repository root
(spaces in path: always absolute, quoted paths).

1. Read `web/modern/AUTHORING.md` completely and follow it exactly (contracts, toolkit, file ownership,
   fidelity rules, art direction, verification checklist). Then `web/modern/VIDEO.md` (generated video rules).
   Study the finished examples: `content/lessons/circuit.js` (+ `.css`), `content/cases/or1.js`,
   `content/quizzes/hall.js`, and the live toolkit demo `#/lesson/_toolkit`
   (http://localhost:8767/modern/). Look at screenshots of the finished samples to calibrate the quality bar.
2. For each assigned item: `python3 tools/modern_digest.py --topic <slug>`; read the Lingo in `modern/lingo/`;
   render original frames with `python3 tools/render.py web MOVIE frame out.png` and LOOK at them (Read tool)
   so you know exactly what the 1998 screen showed and did; then author the module.
3. Fidelity is non-negotiable: same sequence; ORIGINAL narration WAVs and original videos only; original
   on-screen text verbatim (encoding fixes only); every original interaction (questions, hotspots, drags,
   rollovers, sliders, glossary words) reproduced in modern form with the answer logic taken from the
   Lingo/score, never guessed; no new teaching claims, no invented numbers. If the 1998 behaviour is
   ambiguous or looks like a bug, do the sensible thing and say so in your report.
4. Modern presentation is the point: replace the 256-colour diagrams with crisp animated SVG scenes driven
   by narration cues (toolkit first; bespoke scene code in your own module when a topic deserves it), and
   photoreal supporting imagery via Codex (cap in AUTHORING.md). Keep original photographs/figures that
   cannot be faithfully redrawn in the framed "original 1998 figure" treatment. Do not ship a topic that is
   just text over a stock picture — every step needs a purposeful visual that teaches what the original
   slide taught.
5. Generated video (Grok): at most ONE clip in your whole assignment, only if it genuinely adds something
   (e.g. a module intro backdrop), following VIDEO.md strictly, including the usage check. Optional.
6. Captions: `tools/modern_transcribe.sh`; proofread every cue against the on-screen text and the vocabulary.
7. Files you may create/edit: ONLY your own `web/modern/content/lessons/<slug>.*`,
   `web/modern/content/cases/<slug>.*`, `web/modern/content/quizzes/<key>*` (exam authors),
   `web/modern/img/<slug>_*`, raw art in `modern/gen/<slug>_*`, scratch files under
   `/private/tmp/claude-501/s/036917586771/scratchpad/<your-slug>/`. NEVER edit shared files (screens, lib,
   styles, catalog, index.html, app.js, tools, docs) — others are editing in parallel. If the shared player
   or toolkit lacks something or has a bug, work around it inside your module and describe the needed
   shared change precisely in your report. Do not use git (no commit, stash, checkout, add). No network
   downloads. Do not use the `mcp__Claude_Browser__*` tools (shared); use `node tools/modern_shot.mjs`.
8. Verify each item: `node tools/modern_check.mjs <slug>` passes; screenshots of EVERY step/chapter at
   desktop and `--mobile`, looked at critically (and questions in answered/unanswered states); iterate until
   it meets the bar of the finished samples.
9. Final report (concise): per item — files, step/chapter ↔ original movie mapping, interactions and where
   the answer logic came from, images/clips generated, text fixes; what you verified and did not; shared-file
   changes you recommend; anything odd in the original.
