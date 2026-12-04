# Authoring brief: 2026 edition topics

You are re-presenting one or more topics of the 1998 CD-ROM *Aspects of
Electrosurgery* in the 2026 web app (`web/modern/`). The player, the scene
toolkit, the catalog and the tools are built; you write **content modules**.
Read this whole file once, then open the living examples:

| example | what it shows |
|---|---|
| `content/lessons/circuit.js` (+ `.css`) | a complete lesson: clips, captions, beats, original slide text, glossary links, a hotspot question with a confirm clip. Uses a *custom persistent stage* (it predates the toolkit). |
| `content/lessons/_toolkit.js` → http://localhost:8767/modern/#/lesson/_toolkit | every toolkit scene builder, a video step, a silent step and all question types, with real assets. Copy patterns from here. |
| `content/cases/or1.js` (+ `or1-*.vtt`) | a complete video case. |
| `content/quizzes/hall.js` (+ `hall-figures.js`) | a complete exam with its own figure registry. |

App: http://localhost:8767/modern/ (the faithful 1998 rebuild: http://localhost:8767/?m=MOVIE&mute).

---

## 1. Workflow (per topic)

1. Find your topic in `content/catalog.js`: its `id` (progress key), `title`, `route`
   (`#/lesson/<slug>` or `#/case/<slug>`) and `movies` (the exact 1998 run, NEXT
   order). `content/SOURCES.md` explains every run and flags oddities (`unused` movies,
   invisible stubs, questions/interactions noticed in the original).
2. Study the original: `python3 tools/modern_digest.py --topic <slug-or-id>` (labels,
   sounds with hash + duration, videos, all text, bitmaps, score summary, scripts,
   Lingo dump path), play it in the 1998 rebuild, render key frames
   (`python3 tools/render.py web MOVIE FRAME out.png`) and read
   `modern/lingo/<MOVIE>.ls` for interactions.
3. Caption every narration clip / video: `tools/modern_transcribe.sh <hash|VIDEO> …`
   (cached; proofread every line by ear).
4. Write `content/lessons/<slug>.js` (or `content/cases/<slug>.js`), at most ~2
   generated images `img/<slug>_*.jpg`, optional `content/lessons/<slug>.css`.
5. `node tools/modern_check.mjs <slug>` until it reports 0 errors (warnings explained
   in a code comment).
6. Screenshot every step, desktop and mobile (section 10), look at them, fix.
7. Report (section 11).

## 2. File ownership (parallel work: 14 authors)

You **create only**:

- `web/modern/content/lessons/<slug>.js` and optional `<slug>.css`
- `web/modern/content/cases/<slug>.js` and `<slug>-*.vtt`
- `web/modern/img/<slug>_*.jpg` (raw PNGs in `modern/gen/<slug>_*.png`)
- exam authors: `web/modern/content/quizzes/<key>.js` (+ `<key>-figures.js`), key = `lab` | `or`

You **never edit** shared files: `catalog.js`, `SOURCES.md`, anything in `screens/`,
`lib/`, `styles/`, `app.js`, `index.html`, tools, other authors' files, `web/` outside
`web/modern/`. If you need a shared change (a toolkit feature, a player bug, a catalog
correction such as a wrong title, run or lesson-vs-case choice), **do not patch it**:
work around it inside your module (a `custom()` scene can do anything) and list the need
in your report with the exact proposed change. `modern/captions-cache/` is written by
the transcribe tool only.

Slug = the last part of your catalog route. Your module's `id` must equal the slug.

## 3. Fidelity rules (non-negotiable)

- **Same sequence**: steps/chapters follow the movie run in NEXT order. Every movie of
  the run is represented (invisible stubs excepted, see SOURCES.md); `unused` movies are
  left out unless SOURCES.md says otherwise.
- **Original media only**: narration = the original WAV clips (`snd` hashes), video =
  the original clips in `web/video/`. Never re-record, synthesise or replace them.
- **Original on-screen text verbatim** (slides, whiteboard, captions of figures). Allowed:
  obvious encoding fixes (Mac Roman `í` → `’`, Symbol-font arrows/Greek restored),
  spelling typos only when listed in a comment (`// edits: "resistantance" -> "resistance"`).
  Captions are transcriptions of the audio, not edits of it.
- **Every original interaction in modern form**: in-lesson questions, clickable hotspots,
  drag items, sliders, rollovers. Find them in the score/Lingo (`puppetSprite`,
  `rollOver`, `mouseDown`, `go to marker`, `moveable`). Keep the original answer logic and
  feedback text.
- **No new teaching claims, no invented numbers**. Diagram labels and callouts restate
  what the original narration/text says. If a picture needs a value the original does not
  give, leave it out.
- Step titles (`title`, shown in the step list) may be editorial; `heading` should be the
  original screen title where one exists.
- Glossary definitions come from the 1998 TERMS movie, verbatim (the TERMS code, e.g.
  `C7`, goes in `code`). Link the words the original linked (`[[word|key]]`).

## 4. Lesson modules

Route `#/lesson/<slug>` → `screens/lesson.js` dynamically imports
`content/lessons/<slug>.js`. The default export:

```js
export default {
  id: 'ohms',                         // = file slug (required)
  progressId: 'hall.circuit.ohms',    // = catalog id (required; checked)
  title: undefined,                   // optional override; default = catalog title
  cover: 'img/ohms_cover.jpg',        // optional header art (default: the area image)
  css: new URL('./ohms.css', import.meta.url).href,   // optional own stylesheet
  sourceNote: '…',                    // optional; default names the 1998 movies
  glossary: { current: { code: 'C7' } },   // TERMS code only: term + definition come from content/glossary.js
  clips: {                            // narration library: key -> clip
    c12_1: { snd: '6ef6c947a48d3b8b.wav', dur: 3.506, movie: 'LEC4', label: '12-1',
      cues: [[0.0, 3.5, 'Caption text.']],          // [start, end, text], clip-local s
      beats: [[0.2, 'law'], [1.9, 'vr', 3.4]] },    // [t, name, off?], clip-local s
  },
  steps: [ /* see below */ ],
  stage: undefined,                   // optional persistent custom stage (see 4.4)
};
```

Rules: the module must not touch `document`/`window` at import time (the checker imports
it in Node); build scenes with the toolkit. `dur` is the member's `dur` from the data
JSON (the digest prints it). Clips play back to back as one track per step.

### 4.1 Steps

```js
{
  id: 'law', movie: 'LEC4',              // id unique; movie = one of the topic's movies
  title: "Ohm's law",                    // step list label (editorial ok)
  heading: "Ohm's Law",                  // big heading on the stage (original screen title)
  clips: ['c12_1', 'c12_2'],             // NARRATION step: played in order
  // or VIDEO step (original QuickTime clip, framed "1998 archival footage"):
  // video: { src: 'BIO1.mp4', w: 216, h: 168, dur: 15.233, source: 'BIO1.mov',
  //          captions: [[0, 4.2, '…']], beats: [[3, 'x']] },
  //   video.layout: 'split'  original clip left + this step's scene as a cued panel right
  //                          (phones: clip on top, panel below; see 4.6)
  //   video.audioOnly: true  the clip's SOUND narrates the step (HALL5.mov); no archival
  //                          frame, the scene stays on the stage
  //   The step ends at video.dur even if the media is longer (HALL5: 60.8 s picture, 30.43 s sound).
  // or neither = SILENT, self-paced step (learner presses Next; beats at t=0 apply;
  //   a question on a silent step opens at once).
  scene: diagram({ … }),                 // toolkit scene (object) — see section 5
  slide: [                               // original on-screen text under the stage
    { text: 'The [[current|current]] increases as voltage increases.' },
    { text: 'I = V / R', formula: true, at: 'law' },   // revealed on beat 'law'
  ],
  // map: [{ key: 'r', a: 'resistive element', b: 'patient' }],  // rows lit on beat 'map-<key>'
  question: { … },                       // optional, see 4.3
  preIfUnanswered: 'clipKey',            // optional: prepended if the previous question was skipped
  stageClass: 'has-eq',                  // optional extra class(es) on .ls-stage for this step
  hold: true,                            // optional: no auto-advance after the narration (sliders,
                                         // explorable drawings: the 1998 screen waited for NEXT)
  alt: 'Text alternative describing what the stage shows (required).',
}
```

`video.dur` = original duration (digest: VIDEOS; `web/video/durations.json` ticks / 60).
Video steps take their time from the video; captions/beats are in video seconds.

### 4.2 Cues and beats

Narration time drives everything. A clip's `beats: [[t, name, off?]]` switch a named
state on at clip-local time `t` (until `off`, else to the end of the step). While a beat
is active the player:

- adds `is-<name>` to `.ls-stage` (style your own CSS on it),
- gives `.is-shown` to every `[data-at~="name"]` element in the stage and slide panel
  (hidden until then: *reveal on cue*),
- gives `.is-on` to every `[data-hl~="name"]` element (*highlight on cue*).

Every toolkit builder takes `at` (reveal) and `hl` (highlight) options. Slide, question and
caption-free text may use `<sub>`/`<sup>` (Z<sub>tissue</sub>); all other markup is escaped. Multiple names:
`at: 'a b'` = shown while a OR b. Time a beat to the word in the narration that names the
thing (use the caption word timings). After a correct answer, `question.confirmBeats` stay
on.

Captions are shown in a strip under the stage at every width (never over the drawing),
so a scene may use the whole 16:9 stage below the heading. On phones the player grows SVG
`<text>` that would render under ~11.5 px (by at most 1.6×, kept inside the stage); still
design labels for a 390 px stage (fewer, larger labels).

### 4.3 Questions (reproduce the original's)

The question opens when the step's narration ends (the 1998 movies waited for a click).
Wrong answers shake and show the original "wrong" text + "Try again"; "Show me" reveals
the answer. On a correct answer the optional `confirm` clip plays, then Continue
(auto-advance after it if enabled).

```js
question: {
  type: 'hotspot',                 // click the right place on the stage
  prompt: 'Where is the [[voltage|voltage]] control on an [[electrosurgical unit|esu]]?',
  hint: 'Select the control on the unit.',
  hotspots: [{ key: 'power', label: 'Power display and buttons', x: 72.6, y: 47.1, w: 15.8, h: 14.6 },
             { key: 'cut', label: 'Cut mode button', wrong: 'That is the cut mode button.', x: 15, y: 47, w: 18, h: 14 }],
  answer: 'power',                 // hotspot key
  confirm: 'thisPower',            // clip played on success (optional)
  correctText: 'This is the power setting.', explanation: '…', confirmBeats: ['power'],
}
// type 'choice':    options: [{ key: 'a', text: '…', wrong: 'feedback' }], answer: 'a'
// type 'truefalse': answer: true | false
// type 'match':     items: [{ id, label }], targets: [{ id, label }], answer: { targetId: itemId }   (the 1998 drag items)
// type 'explore':   hotspots with `info` text, learner opens each, then Continue (clickable terms, rollovers)
```

Hotspot coordinates are **percent of the 16:9 stage** (x, y = top-left). Measure them on
a desktop screenshot of your step (stage = the dark 16:9 box): `x% = (px - left) / width * 100`.
Sliders and other free interactions: `interactive()` or `custom()` scenes (section 5).

### 4.3b Glossary (one place)

`content/glossary.js` holds all 50 TERMS entries; `entryFor(code)` returns `{ code, term, def }`.
A lesson's `glossary` maps a link key to a code only (`current: { code: 'C7' }`); the player
takes term and definition from `content/glossary.js` and the popover links to
`#/glossary/<code>`. Never retype a definition. The agreed edits to the 1998 text
(encoding, the restored Ω, unambiguous spelling typos: "molecues", "heamostatis",
"tolerence", "dessication", "Also know as", "an large", "in insufflated") live in its
`FIXES` list; capitalisation and punctuation stay as published. The checker rejects
unknown codes and warns about module-level `term`/`def`.

### 4.4 Custom persistent stage (escape hatch)

`stage: { mount(api) { … return { update(t, api) {}, destroy() {} }; } }` is mounted once
for the whole lesson into `api.layer` (the 16:9 zoom layer) / `api.frame` (overlay
layer); string `scene` values then set `data-scene` on `.ls-stage` and `zoom` sets
`data-zoom`. Only for lessons whose steps morph one drawing (see `circuit.js`). Prefer
per-step toolkit scenes.

### 4.5 Minimal complete lesson

```js
// content/lessons/ohms.js — "Ohm's law" (hall.circuit.ohms), 1998 LEC4 LEC5 LECB LEC7.
import { diagram, equations, interactive } from '../../lib/scenes.js';

const clips = {
  c12_1: { snd: '6ef6c947a48d3b8b.wav', dur: 3.506, movie: 'LEC4', label: '12-1',
    cues: [[0.0, 3.5, '…proofread caption…']], beats: [[0.4, 'law']] },
};
const glossary = {
  current: { code: 'C7', term: 'Current / Ampere', def: 'Current is defined as the flow of electrons through a point in a circuit. The unit for current is Amperes (Amps or A).' },
};
const loop = 'M220 170 H740 V370 H220 Z';

export default {
  id: 'ohms',
  progressId: 'hall.circuit.ohms',
  glossary,
  clips,
  steps: [
    {
      id: 'law', movie: 'LEC4', title: "Ohm's law", heading: "Ohm's Law",
      clips: ['c12_1'],
      scene: equations({
        place: 'center',                 // inside the loop, clear of the components
        items: [{ k: "Ohm's law", f: '<i>I</i> = <i>V</i> / <i>R</i>', at: 'law' }],
        over: diagram({ draw: (h) => h.wire(loop) + h.flow(loop, { at: 'law' })
          + h.component('source', 220, 270, { label: 'voltage source' })
          + h.component('resistor', 740, 270, { rotate: 90, label: 'resistive element' }) }),
      }),
      slide: [{ text: '- the amount of [[current|current]] increases as voltage increases.' }],
      alt: 'A circuit with a voltage source and a resistor; current flows around the loop.',
    },
    {
      id: 'sliders', movie: 'LEC5', title: 'Try it', heading: "Ohm's Law",
      // silent, self-paced: the 1998 slider screen
      scene: interactive({
        controls: [{ id: 'v', label: 'Voltage', min: 0, max: 10, value: 5 }, { id: 'r', label: 'Resistance', min: 1, max: 10, value: 5 }],
        draw: ({ v, r }, h) => h.wire(loop) + h.flow(loop, { speed: Math.max(0.15, 2.2 - (v / r) * 0.9) }),
      }),
      alt: 'Voltage and resistance sliders change the current in the circuit.',
    },
  ],
};
```

### 4.6 Split video steps (`video.layout: 'split'`)

The player's shared layout for "original clip + redrawn companion panel" (Biomed Lab
dispersive-electrode module, waveforms, variables). Desktop: the archival clip fills the
left 56% of the stage below the heading, the step's `scene` is mounted into the right
panel (`.ls-zoom` is that panel: draw your panel with `position: absolute; inset: 0`, or
use the ready glass card class `.sc-panel`). Phones: the clip on top (16:10 box) and the
panel below it (aspect `--ls-panel-ar`, default 1 / 1; set it on `.ls-stage` in your CSS
if your panel needs another shape); both stay visible, labels ≥ 12 px. Do not add your
own split CSS; do not hide the panel on phones.

### 4.7 What a scene can see

`api.audio` (`'idle' | 'loading' | 'playing' | 'paused' | 'ended'`), `api.ended`, `api.hot`
(hotspot key under pointer/focus), `api.picked` (last selected hotspot). The stage mirrors
them: `data-audio`, `.is-paused` (only while the learner paused: looping animations keep
running after the narration ends), `.is-ended`, `.is-hot-<key>`, `.is-picked-<key>`, and an
`ls:hot` event (`detail: { hot, picked }`). Style explore/hotspot feedback on those
instead of adding listeners to `.ls-hot`.

Scene lifecycle: the player may mount the same scene object again while the previous
mount is still fading out; it flushes the pending `destroy()` first and passes the mount
element (`destroy(el)`). Keep per-mount state keyed by `el` in custom scenes.

## 5. Scene toolkit (`lib/scenes.js`, styles `styles/scenes.css`)

`import { photo, diagram, … } from '../../lib/scenes.js';` Each builder returns a scene
object; give every step its **own** scene object (call the builder per step). Coordinates:
photo labels/boxes and hotspots in **% of the stage**; SVG builders use a **960×540**
viewBox (16:9). Keep the top-left ~35% × 18% of the stage free: the step heading sits there.

| builder | one-line usage |
|---|---|
| `photo({ src, alt, motion, focus, labels, boxes, dim })` | generated still with slow `push`/`pull`/`pan-left`/`pan-right`/`none`, callout `labels: [{ x, y, text, side, at }]`, glowing `boxes: [{ x, y, w, h, hl }]` (all %). Pauses with narration. |
| `callout({ x, y, text, side, at, hl })` | one label chip with dot + leader (HTML string, for custom/HTML scenes). |
| `diagram({ viewBox, draw: (h) => svg, update, defs, labelScale })` | SVG diagram; `h` = the `svg` helpers below. `update(t, api, svgEl)` for time-driven drawing. `labelScale: 'auto'` keeps toolkit label sizes constant on a zoomed viewBox (or a number). |
| `svg.wire(d, o)` / `svg.flow(d, o)` | conductor path / animated current dots along a path (`speed` s per cycle, `color`). |
| `svg.component(kind, x, y, o)` | `source` (AC), `resistor`, `capacitor`, `switch`, `ground`, `lamp`; `rotate`, `size`, `label`. |
| `svg.label(x, y, text, o)` | text; `anchor`, `size`, `tone` (`muted` `accent` `cut` `coag`). |
| `svg.wave(type, o)` / `wavePath(type, o)` | waveform trace `sine` `burst` (interrupted, `duty` default .25, `carrier`) `damped` (`decay`; `duty` = ringing fraction of each period, default 1) `square` `dc` in box `x y w h`, `cycles`, `tone` `cut`/`coag`/`blend`. |
| `svg.axes(o)` | graph axes, `xLabel` `yLabel`, `xTicks`/`yTicks: [[0..1, label]]`, `mid` (x axis through the middle); `html: true` renders tick/axis labels as HTML (≥ 12 px on phones). `svg.label(…, { html: true })` likewise. |
| `svg.arrow`, `svg.box`, `svg.highlight`, `svg.g` | arrow, rounded box (+label), glow ring (lit on `hl`), group with cue attributes. |
| `equations({ items: [{ k, f, n, at, hl }], place, over })` | formula cards revealed on cue (`f` is trusted HTML: `<i>`, `<sup>`, `<sub>`); `over` = scene underneath. |
| `bullets({ title, items: [{ text, at }], place, over })` | key-point panel revealed point by point. |
| `compare({ left, right })` | side-by-side panels; each side `{ title, img }`, `{ title, scene }` or `{ title, html }`, optional `at`. |
| `figure({ img, w, h, alt, caption, max, pixelated })` | an ORIGINAL 1998 bitmap (`img` = hash from the digest, or an `img/…` path), framed and labelled, upscaled ≤ `max` (3×); `pixelated` for 1-bit line art. Use for photos/figures that must not be redrawn. Works inside `compare()`. |
| `sprites({ frames, w, h, fps, loop, alt, caption })` | plays an ORIGINAL frame animation (bitmap hashes in score order) while narration plays. |
| `interactive({ controls, draw: (values, h) => svg, readout })` | slider interaction (the 1998 voltage/resistance/frequency sliders). |
| `layers(a, b, …)` | stack scenes in one step. |
| `htmlScene(markup)` | trusted static HTML. |
| `custom({ mount(el, api), update(t, api), destroy(), assets, images })` | anything else. List `assets`/`images` so the checker verifies them. |

`api` (mount/update): `{ t, beats, step, lesson, ctx, stage, frame, layer, reduced, asset(hash), video(name), icon }`.
Respect `api.reduced` (no motion). The player pauses CSS animations with `.ls-stage.is-paused`.

Choose: original photos/figures/animations → `figure`/`sprites` (never redraw a photo);
schematic content the original drew → `diagram` redrawn cleanly; generic setting → `photo`.

## 6. Case modules (video-led topics)

Route `#/case/<slug>` → `screens/case.js` imports `content/cases/<slug>.js`. A case is ONE
timeline of chapters, one chapter per 1998 screen: narration chapters (the original board
text revealed as it is spoken, optionally beside an original figure/animation or a toolkit
scene), video chapters (original OR clips, framed at an honest size) and silent chapters
(original screens without sound, self-paced). Breadcrumb, previous/next topic and the 1998
link come from the catalog. Files starting with `_` in `content/cases/` are shared helpers,
not cases (`_original.js`, below).

```js
// content/cases/desfulg.js — "Desiccation and fulguration" (or.general.desfulg), CLIN7-CLIN13.
import { original } from './_original.js';          // optional: framed 1998 figures
const vtt = (name) => new URL(`./${name}`, import.meta.url).href;
export default {
  id: 'desfulg',                         // = slug
  topicId: 'or.general.desfulg',         // = catalog id
  movies: ['CLIN7', 'CLIN8', /* … */ 'CLIN13'],
  standfirst: 'One sentence that only restates the original narration.',
  chapters: [
    { id: 'or4', kind: 'video', movie: 'CLIN7', title: '…', source: 'OR4.mov', src: 'OR4.mp4', w: 320, h: 240, dur: 21.2,
      captions: [[0, 4.1, '…']] },       // or vtt: vtt('desfulg-or4.vtt')
    { id: 'clin8', kind: 'narration', movie: 'CLIN8', title: '…', source: 'Asp4', snd: '<hash>.wav', dur: 12.3,
      captions: [[0, 5.2, '…']],
      text: [{ at: 0, body: 'Original whiteboard text with a [desiccation] glossary link.' }] },
    { id: 'clin11', kind: 'narration', movie: 'CLIN11', title: '…',     // several clips, ONE chapter
      snds: [{ snd: '<hash>.wav', dur: 8.632, source: 'clin2-4b', captions: [[0.3, 2.4, '…']] },
             { snd: '<hash>.wav', dur: 7.198, source: 'Asp9', captions: [[0.7, 3.5, '…']] },
             { silence: 4 }],                                         // optional silent tail
      text: [{ at: 0, body: '…' }, { at: 9.3, body: '…' }] },         // chapter-local seconds
  ],
  keyPoints: [{ chapter: 'clin8', at: 0, text: 'Verbatim on-screen text.' }],
  glossary: [{ code: 'D1', term: 'desiccation' }],
  teaser: { movie: 'CLIN13', text: 'Bridge line narrated at the end of the run', snd: '<hash>.wav', dur: 6.1 },  // optional
  alsoCovers: ['CLIN9'],                 // optional: text-only movies merged into another chapter (say why)
  backdrop: 'img/desfulg_theatre.jpg',   // optional ambient still (default img/case_theatre.jpg)
  cardImage: 'img/desfulg_card.jpg',     // optional narration-card art (default img/case_electrode.jpg)
};
```

**Chapter kinds**

| kind | required | optional |
|---|---|---|
| `video` | `src`, `source`, `w`, `h`, `dur` (= `durations.json`) | `captions` or `vtt` |
| `narration` | `snd` + `dur` (= the member's dur) **or** `snds: [{ snd, dur, source, captions?, beats? } \| { silence: s }]` (played back to back as one chapter; `dur` = their sum, may be omitted) | `source`, `captions`/`vtt` (chapter time), `text`, `scene` + `alt`, `beats`, `gate` |
| `silent` | `text` and/or `table` (no sound) | `dwell` (s on the timeline; default ≈ reading time, 8-120 s), `source`, `scene` |

- **One chapter per 1998 screen.** A movie that played several narration members over one
  board is one chapter with `snds` (never split it into chapters). Use a `{ silence: s }`
  piece when the original kept a screen up after the narration and showed something then
  (bullets that appear when the narration ends).
- **Times are chapter-local.** `text[].at`, chapter `captions`, `beats`, `gate.at` and
  `keyPoints[].at` count from the start of the chapter; `snds[k].captions`/`beats` count from
  the start of their clip and are shifted by the player.
- **Text**: `{ at, body }` revealed as spoken (upcoming lines dimmed). `heading: true` = a
  screen title line. `page: n` = 1998 board pages: only the current page is on the card
  (the page of the latest line said); lines without `page` stay on every page. Long text
  never clips: the card shrinks its type (to ~64 %) and then scrolls (keyboard-focusable).
- **Scene** (optional on narration/silent chapters): any toolkit scene object (section 5:
  `figure`, `sprites`, `diagram`, `photo`, `compare`, `bullets`, `custom` …) or
  `original()` from `content/cases/_original.js`. It is shown beside the text card on
  desktop (16:9 layer, `fill` scenes take the whole column) and above it on phones; with no
  `text`, the scene takes the whole card. Give `alt`. `beats: [[t, name, off?]]` drive it
  exactly as in lessons (`is-<name>` on the card, `[data-at]` → `.is-shown`,
  `[data-hl]` → `.is-on`; `update(t)` gets chapter time and pauses with playback).
- **`original({ w, h, base, frames, fps|timeline, start, loop, overlays, labels, caption, alt })`**
  rebuilds an original 1998 screen region from its bitmap members at their score positions
  (layer `{ img: '<hash>.png' | 'img/<slug>_x.png', x, y, w, h, ink }`, x/y = score loc −
  member reg point − crop origin; ink 36/8 are keyed with `multiply`): animations
  (`frames` at `fps`, or `timeline(t) → index`), overlays shown/blinking on a beat, and the
  original on-screen words as live text `labels` (optionally moving along a `track`). Use it
  (or `figure`/`sprites`) for 1998 photos, figures and frame animations; never redraw a photo.
- **Gate** (the 1998 "Click on X to continue"): `gate: { at, prompt, label?, target?: { x, y,
  w, h, in? }, beats? }`. Playback stops at `at` (exactly, when `at` is a clip boundary of
  `snds`), the original prompt is shown and the learner clicks the target (percent of the
  scene's `.co-box`, or of the element matched by `in`) — or a Continue button when there is
  no target. Play/Space only nudge the prompt; seeking past `at` passes it. Keyboard: the
  hotspot is a focused `<button>`.
- **Table** (silent chapters: the original tables): `table: { caption, head: ['', 'COL', …],
  rows: [['ROW HEADING', 'cell', …], …] }` → a real `<table>` (row/column headers), text
  verbatim, scrollable. Silent chapters show Continue; with Auto-advance on they move on after
  `dwell`. A silent chapter counts as watched after 80 % of its dwell or on Continue.
- **Glossary**: list TERMS codes; definitions and labels come from `content/glossary.js`
  (`entryFor(code)`, verbatim; first letter capitalised for display). Entry =
  `'C7'` or `{ code: 'C7', term: 'current', aliases: ['currents'], label? }`. In text,
  `[word]` links the entry whose `term`/`alias` is `word` (case-insensitive);
  `[[shown words|CODE]]` links any TERMS code directly (plurals, alternate wordings) and adds
  it to the list. Do not retype definitions (`def` is only a fallback for unknown codes).
- **Key points**: `{ chapter, at, text, movie? }` — `movie` overrides the 1998 movie named in
  the source line (default: the chapter's).
- Chapter `dur` must match the original (video: `durations.json`; narration: the member(s)).
  "Watched" = 80 % of a chapter actually played; all chapters watched = topic done.
- Lesson vs case: lessons are step-based with questions; cases are one continuous timeline.
  A case hosts gates and glossary words; an original question with answer logic still needs
  the lesson player (report it).

## 7. Exams (exam authors only)

`content/quizzes/<key>.js` default export: `{ id: 'exam.lab', area: 'lab', movie: 'QUIZ2',
title, subtitle, lead, introBoard: [lines], draw, passMark, failMessage, passTitle?, art?,
pool: [questions], figures: { kind: (fig, h) => svg }, matchIcons: { name: (id) => svgInner } }`.
Question types `choice` (options with optional `figure`, `layout: 'figures' | 'figure-top'`),
`truefalse`, `match`; a question `figure: { kind, … }` is drawn by your `figures[kind]`
(helpers `h = { uid, esc, asset }`), except `{ kind: 'bitmap', img, w, h, alt }` (original
photo). Keep `evidence` (frame, box scripts, explanation member) on every question, as in
`hall.js`, and the original draw/pass rules from the Lingo.

## 8. Captions

```sh
tools/modern_transcribe.sh 6ef6c947a48d3b8b cfc91c0a50d0e824   # narration hashes (".wav" optional)
tools/modern_transcribe.sh OR4 BIO1.mp4                         # videos
```

Prints `{"src","dur","cues":[[start,end,text],…]}`; paste `cues` into a clip's `cues`, a
video step's `video.captions` or a case chapter's `captions`. Results are cached in
`modern/captions-cache/` (shared; never transcribed twice). The vocabulary
`tools/modern_vocab.txt` is the whisper prompt; `tools/modern_vocab_fixes.tsv` fixes
known mishearings. **Proofread every line by ear** against the audio and the on-screen
text; merge/split cues so each is one readable clause (≤ ~2 lines, ≥ ~1 s); keep times
inside the clip. Ask for vocabulary additions in your report.

## 9. Art direction and images

- Reuse existing `img/*` where apt (`esu_unit.jpg`, `esu_pencil.jpg`, `lesson_field.jpg`,
  `case_theatre.jpg`, `case_electrode.jpg`, area images…). Cap: **about 2 new generated
  images per topic**, named `img/<slug>_<what>.jpg`.
- Style and Codex recipe: `README.md` → *Art direction* (append the style snippet to every
  prompt; teal device with amber cut / blue coag controls, unlabelled). No baked-in text,
  letters, numbers or logos; no identifiable faces; no surgery that could pass for the
  real footage. Compose negative space where labels/cards will sit.
- Raw PNG in `modern/gen/<slug>_*.png`; web copy JPEG ≤ ~250 KB, e.g.
  `sips -s format jpeg -s formatOptions 72 --resampleWidth 1600 IN.png --out web/modern/img/<slug>_x.jpg`
  (lower quality/width until ≤ 250 KB). Inspect every result; regenerate once if it has
  lettering/artefacts.
- Codex generations are slow (1–2 min) and get rate-limited when many authors run them at
  once: **retry once**, then fall back to an SVG `diagram`, an original `figure`, or an
  existing image. Never block on image generation.
- Generated *video* is governed by `modern/VIDEO.md` (owner rules; ambient only).

## 10. Accessibility, responsive, verification

Accessibility: every step has `alt` (what the stage shows, in words); captions for all
narration/video; questions operable by keyboard (the player handles buttons/focus — do not
build click-only `div`s in custom scenes; use `<button>`s with labels); colour is never the
only signal (label cut/coag); respect `prefers-reduced-motion` (`api.reduced`); text in
scenes ≥ 14 px at 390 px width; contrast ≥ 4.5:1 on the dark stage.

Responsive: the stage is 16:9 at every width (≈ 390×219 px on a phone). Labels must stay
legible there: fewer, larger labels; `@media (max-width: 760px)` in your CSS to hide
secondary ones. Test at 1440×900 and 390×844.

Checklist before you report:

- [ ] `node tools/modern_check.mjs <slug>` → 0 errors; every warning justified in a comment
      (helper modules shared by your lessons: name them `<slug>.<part>.js` or `.mjs`; they
      are not lessons; named exports beside a lesson's default export also work)
- [ ] `node tools/modern_walk.mjs <slug>` passes (media, captions, keyboard questions,
      auto-advance to completion, prev/next); `--shots DIR` screenshots every step
- [ ] every step screenshotted desktop and mobile, e.g.
      `for i in 1 2 3; do node tools/modern_shot.mjs '#/lesson/ohms' --step $i --play 4 shots/ohms-$i.png; node tools/modern_shot.mjs '#/lesson/ohms' --step $i --play 4 --mobile shots/ohms-$i-m.png; done`
      (`--question` opens the step's question; `--js '…'` scripts the page; output lists console errors), and **looked at**
- [ ] played through once with sound: captions in sync, beats on the right words, auto-advance, completion marks the topic done on HOME
- [ ] every question answered wrong then right; keyboard only (Tab/Enter/Space/←/→)
- [ ] on-screen text compared with the original frames; interactions of the original present
- [ ] no console errors; images ≤ ~250 KB; no edits outside your files

## 11. Report

Per topic: route, steps/chapters ↔ movies, interactions reproduced (and how), captions
proofread (yes/no), images made, checker result, screenshots taken, deviations from the
original with reasons, and **shared-file requests** (exact change + why).
