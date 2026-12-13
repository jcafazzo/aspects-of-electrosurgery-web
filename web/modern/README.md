# Aspects of Electrosurgery: 2026 edition (preview)

A no-build, dependency-free static app (vanilla ES modules + modern CSS) that
re-presents the 1998 CD-ROM. It lives at `web/modern/` and is served with the
rest of `web/` (e.g. http://localhost:8767/modern/). The faithful rebuild is at
`../index.html`; original data at `../data/<MOVIE>.json`, bitmaps/WAVs at
`../assets/<hash>`, videos at `../video/<NAME>.mp4`.

No network requests beyond this origin, no web fonts, no CDN.

**Content authors: read [`AUTHORING.md`](AUTHORING.md)** (contracts, scene toolkit,
fidelity rules, tools, checklist). Movie-by-movie sources: [`content/SOURCES.md`](content/SOURCES.md).

## Files

```
index.html            shell: app bar, <main id="view">, footer, mobile nav popover, favicon
app.js                hash router + ctx + theme toggle
content/catalog.js    SINGLE SOURCE OF TRUTH: areas > modules > items, routes, 1998 movie runs
content/SOURCES.md    all 268 movies -> catalog item / exam / reference / shell, title evidence
content/lessons/      lesson modules (<slug>.js [+ .css]); _toolkit.js = live toolkit demo
content/cases/        case modules (<slug>.js + VTTs)
content/quizzes/      exam modules (hall.js, lab.js, or.js + their *-figures.js)
lib/palette.js        quick jump: Ctrl/Cmd+K or "/" (styles/palette.css), catalog + glossary + actions
lib/progress.js       localStorage completion store
lib/narration.js      shared narration player (one at a time)
lib/transport.js      audio transport bar component bound to a narration-like source
lib/scenes.js         scene toolkit for lesson steps (styles/scenes.css)
lib/archival.js       "1998 archival footage" frame for original video (styles/archival.css)
lib/util.js           esc, fmt, store, ensureCss, parseVTT, asset/video URLs
lib/icons.js          inline SVG icons: icon(name, {size,label}) and mark()
styles/tokens.css     design tokens (dark default, [data-theme=light] overrides)
styles/base.css       reset, shell, shared components
styles/home.css       HOME screen only (other screens inject their own stylesheet)
screens/home.js       HOME: every item linked, with progress
screens/lesson.js     generic lesson player (#/lesson/<slug>)
screens/case.js       generic case player (#/case/<slug>)
screens/quiz.js       generic exam (#/quiz[/<key>])
screens/esu.js        interactive ESU model
img/                  web-optimised art (JPEG). Raw PNGs: ../../modern/gen/
../../modern/lingo/   decompiled Lingo of every 1998 movie (<MOVIE>.ls)
../../modern/captions-cache/  whisper captions cache (tools/modern_transcribe.sh)
```

Tools (repo `tools/`):

```
python3 tools/modern_digest.py MOVIE… | --topic <slug|id>   author digest of 1998 movies
tools/modern_transcribe.sh <hash|VIDEO|file>…                cached local captions (whisper.cpp)
node tools/modern_check.mjs [slug|id|exam…]                  validate content modules + catalog
node tools/modern_shot.mjs '#/route' [--mobile] [--step n] [--play s] [--question] out.png
node tools/modern_walk.mjs [slug…] [--shots DIR] [--rate n]  headless behaviour walk of all lesson/case routes (pass/fail table)
node tools/modern_smoke.mjs                                  shell smoke test: quick jump, route normalisation, announcements, phone app bar
```

## Routes

| hash                 | module                                   | content                              |
|----------------------|------------------------------------------|--------------------------------------|
| `#/`                 | `screens/home.js`                        | catalog                              |
| `#/lesson/<slug>`    | `screens/lesson.js`                      | `content/lessons/<slug>.js`          |
| `#/case/<slug>`      | `screens/case.js`                        | `content/cases/<slug>.js`            |
| `#/quiz[/<key>]`     | `screens/quiz.js` (`#/quiz` = hall)      | `content/quizzes/<key>.js`           |
| `#/esu`              | `screens/esu.js`                         | built in                             |
| `#/glossary[/<code>]`| `screens/glossary.js`                    | TERMS (`content/glossary.js`)        |
| `#/bibliography`, `#/credits` | `screens/reference.js` (`ctx.params[0]` = page) | BIB1, CREDITS |
| `#/about`            | static placeholder in `app.js` (`pages`) |                                      |

Screens and content are loaded with dynamic `import()`. If the screen or its
content module is missing (or `mount` throws/rejects) the router shows the
"Coming in the full build" placeholder; for lesson/case routes the copy names the
catalog topic and its 1998 movies. **To add a topic, create its content file**;
no router or catalog change needed (the route already exists in the catalog).
Screens inject their own stylesheet (`ensureCss`); keep selectors prefixed by the
screen's root class.

Shell behaviour (`app.js`): hashes are normalised (`#//`, `#/esu/` work);
route swaps run inside a View Transition when supported (skipped under reduced
motion; the app bar keeps still); a thin loading bar appears only if a route
takes more than ~140 ms; every page change is announced in a polite live region
(`[data-announcer]`); hovering or focusing an in-app link preloads the screen and
its content module (`modulepreload`). `ctx.palette` opens the quick jump
(`open(query)`, `close()`, `results()`); screens that use "/" themselves call
`preventDefault()` and keep it (the palette listens on `window`, after them).

Navigation: HOME links every item; the lesson and case players show previous /
next items computed from `catalog.sequence()` (course intro, then per area: module
intros and topics, the interactive model, the exam). Area CTAs go to the area's
first item.

## Screen contract

```js
export const title = 'Narrated lesson';          // optional, sets document.title
export async function mount(root, ctx) {         // may be sync or async
  // root: empty <div class="screen"> (fades in, opacity only). Render into it.
  // ctx.params: regex captures, e.g. ['circuit'] for #/lesson/circuit
  return () => { /* cleanup: timers, listeners, observers, video.pause() */ };
}
```

The router always calls `ctx.audio.stop()` and your cleanup before the next
screen mounts. It **awaits** a promise returned by `mount` (render your `<h1>`
before resolving), then focuses the new screen's first `<h1>` and scrolls to top.
If the route changed meanwhile, the resolved cleanup is called at once. A
rejection shows the placeholder. `.screen` animates opacity only, so
`position: fixed` descendants are not trapped. `<main>` has no `aria-live`.

### ctx

| member | description |
|---|---|
| `navigate(hash)` | go to `'#/quiz'` (or `'/quiz'`) |
| `assets(hash)` | `'../assets/' + hash` (bitmaps `img`, sounds `snd` in the data JSON) |
| `video(name)` | `'../video/' + name`, e.g. `ctx.video('OR1.mp4')` |
| `data(movie)` | `Promise` of `../data/<MOVIE>.json` (cached; case-insensitive) |
| `progress` | `get(id)`, `isDone(id)`, `set(id, done = true, extra = {})` (e.g. `{ score: .8 }`), `count(ids)`, `ratio(ids)`, `onChange(fn) -> off`, `reset()`, `all()`. Key `aes2026.progress.v1`. Ids come from `content/catalog.js` (`hall.circuit.ohms`, `lab.model`, `exam.lab`, ...). HOME re-renders on change. |
| `audio` | shared narration player, below |
| `icon(name, opts)` | SVG string, see `lib/icons.js` |
| `params`, `route` | current route captures / name |
| `prevRoute` | hash of the previous screen (`'#/lesson/ohms'`), `null` on first load; reference screens use it for "Back" |
| `reducedMotion()` | `true` if the user prefers reduced motion |

Also exposed as `window.__aes` for debugging.

### Narration (`ctx.audio`)

Lessons reuse the ORIGINAL narration: many short WAV clips per movie (`snd`
members with `dur`). `play()` joins a list of clips into one continuous track;
time, duration and seek span all clips.

```js
const clips = Object.values((await ctx.data('LEC1')).members).filter((m) => m?.snd && m.dur > 0.5);
ctx.audio.play(clips.map((m) => m.snd), { durations: clips.map((m) => m.dur) });
ctx.audio.pause(); ctx.audio.resume(); ctx.audio.toggle();
ctx.audio.seek(12.5); ctx.audio.skip(-10); ctx.audio.setRate(1.25);   // rate persists
const off = ctx.audio.on('time', ({ time, duration, index, count, state, rate }) => {});
// events: 'time', 'state' (idle|loading|playing|paused|ended), 'clip' ({index,count}), 'ended'
```

Transport UI:

```js
import { createTransport } from '../lib/transport.js';
const bar = createTransport(ctx.audio, { title: 'The electrical circuit', subtitle: 'Lecture Hall' });
bar.el.classList.add('transport--dock');   // fixed, bottom-centre, safe-area aware
root.append(bar.el);
// cleanup: bar.destroy();
```

## Design tokens (`styles/tokens.css`)

Use role tokens in components, not raw ramps.

- Surfaces: `--bg`, `--bg-deep`, `--surface-1..3`, `--surface-raised`, `--line`, `--line-strong`
- Text: `--text-1` (primary), `--text-2` (secondary, ~9:1), `--text-3` (meta, >= 5:1; smallest allowed)
- Accent (surgical teal): `--accent`, `--accent-strong`, `--accent-soft`, `--accent-ink` (text on accent fills), `--focus`
- Electrosurgery convention: `--cut` / `--cut-soft` (yellow-amber), `--coag` / `--coag-soft` (blue), `--blend`, `--danger`, `--success`
- Area identity (nod to the 1998 numbered blocks): `--area-1` green, `--area-2` red, `--area-3` yellow. Use only for small pips/numbers.
- Type: `--font-sans`, `--font-display`, `--font-serif` (italic serif for the title, echoing 1998), `--font-mono`; fluid scale `--step--1 .. --step-5`
- Space `--space-1..10` (4px base), `--gutter`, `--wrap`; radii `--radius-xs..xl`, `--radius-pill`
- Motion `--ease-out`, `--dur-1..4` (zeroed under prefers-reduced-motion); shadows `--shadow-1..3`, `--glow-accent`
- Safe areas `--safe-t/r/b/l`; `--appbar-h`

Theme: `<html data-theme="dark|light">`, saved as `aes2026.theme`. Dark is the hero;
the HOME hero stays dark in light theme because its art is a night scene.

## Shared component classes (`styles/base.css`)

- Layout: `.wrap` (max width + gutters + safe area), `.screen`, `.visually-hidden`
- Type: `.kicker`, `.display`, `.serif`, `.lead`, `.muted`, `.meta`, `.mono`, `.num`
- Buttons: `.btn` + `--primary | --secondary | --ghost | --cut | --coag`, sizes `--sm`, `--icon`; `.link-arrow`
- Chips: `.chip`, `.chip--accent | --cut | --coag`, `.dot`
- Cards: `.card`, `.card--interactive`, `.card__media`, `.card__body`, `.card__link` (stretched link; whole card clickable, focus ring on card)
- Progress: `.progress` (`style="--p:.4"`, optional `--c`), `.ring` (SVG, see home.js), `.check` / `.check.is-done`
- Audio: `.transport`, `.transport--dock`, `__btn`, `__play`, `__scrub`, `__time`, `__rate`
- Placeholder: `.placeholder*`

## Art direction

All imagery is generated, photoreal, one style. Raw PNGs live in
`modern/gen/`; web copies here in `img/` (JPEG, <= ~1600px wide, q~78, < 400 KB):
`hero.jpg` (corridor, 16:9, copy-safe left), `area_lecture.jpg`, `area_biomed.jpg`,
`area_or.jpg` (4:3), `tile_esu.jpg`, `tile_case.jpg`, `tile_exam.jpg` (3:2),
`original-menu.jpg` (the 1998 menu render, debug overlay masked).

Style snippet to append to every prompt:

> Art direction: photoreal high-end 3D-render editorial look, cinematic, dark
> graphite and deep ink environment, cool surgical-teal accent light (#2BB3A3-ish)
> balanced by a few warm amber practical lights, soft volumetric haze, subtle film
> grain, physically plausible materials, shallow depth of field, calm and premium,
> low-key exposure. Absolutely no text, letters, numbers, signage, logos or
> watermarks anywhere in the image. No identifiable human faces.

Prompt pattern: aspect ratio, subject, lens/angle, lighting, then **composition
with negative space where UI text will sit** (e.g. "left 45% dark and calm",
"lower third darker for caption text"), then the style snippet. Electrosurgical
devices should be teal with an amber (cut) and a blue (coag) control, unlabelled.

### Codex recipe (about 1-2 min per image; stdin must be closed)

```sh
cd "<repo>/modern/gen" && codex exec --skip-git-repo-check -s workspace-write \
  -i ../ref/menu.png -- "Use your built-in image generation tool (not code, not SVG) \
  to create ONE image and save it in the current directory as NAME.png. <prompt + style snippet>. \
  After saving, reply with just the file path." < /dev/null 2>&1 | tail -5
```

`-i` (reference image) is optional. Run several in parallel in the background.
Inspect every result; regenerate if it has lettering or artefacts. Then:

```sh
sips -s format jpeg -s formatOptions 78 --resampleWidth 1200 NAME.png --out ../../web/modern/img/NAME.jpg
```

## Generated video

Rules and the Grok recipe: `modern/VIDEO.md` in the repository. Shipped clips are decorative
ambient loops only (H.264, no audio, faststart, 6 s, first frame = last frame =
the existing still, which stays the poster and the layout):

| file (`img/`) | plays on | poster | size |
|---|---|---|---|
| `home_hero_loop.mp4` (1280x720) | HOME hero, while in view | `hero.jpg` | 714 KB |
| `home_area_lecture.mp4` (960x720) | Lecture Hall card, hover/focus | `area_lecture.jpg` | 310 KB |
| `home_area_biomed.mp4` (960x720) | Biomed Lab card, hover/focus | `area_biomed.jpg` | 273 KB |
| `home_area_or.mp4` (960x720) | Operating Room card, hover/focus | `area_or.jpg` | 370 KB |

Raw Grok output and rejected takes: `../../modern/gen/video/`. The exam intros
keep their stills (the one exam take invented a projector beam; rejected).

Component: `lib/ambient.js` + `styles/ambient.css`.

```js
import { ambient, motionToggle } from '../lib/ambient.js';
const a = ambient(mediaBox, { src: 'img/x.mp4', poster: 'img/x.jpg' });        // in view
const b = ambient(mediaBox, { src, poster, trigger: cardEl, threshold: .35 }); // hover/focus
host.append(motionToggle());   // visible "Pause motion" control (WCAG 2.2.2)
a.destroy();                   // in the screen's cleanup / before re-render
```

`mediaBox` is the positioned box holding the poster `<img>`; the `<video
class="ambient" muted loop playsinline aria-hidden>` is appended over it and
fades in only once playing (match `object-position` / masks in the screen CSS).
No request until it should first play; never loaded under
`prefers-reduced-motion`, Save-Data or 2G; paused off-screen (IntersectionObserver)
and in hidden tabs. With no hover (touch), `trigger` clips play when >= 60% in
view, and only one ambient clip plays at a time (the most visible). The pause
preference is site-wide: `localStorage['aes2026.motion'] = '"off"'`.
`window.__aesAmbient()` lists each clip's state for scripted checks.

## Catalog notes

`content/catalog.js` is the source of truth for the syllabus. Every item has a
stable `id` (progress key), its original title (read from the 1998 menu
bitmaps, sentence-cased), a `route`, `movie` (the movie the 1998 menu jumped to),
`movies` (the exact ordered run, NEXT order), optional `unused` (orphan/draft
movies of the item) and `legacy` (the 1998 completion global). Module intros
(`kind: 'intro'`, Lecture Hall only) are tracked but not counted in area
completion. Gynaecology and Dermatology appear in the 1998 progress fields but
have no content movie on the disc; they are flagged `absent` and excluded from
counts and the sequence. Helpers: `sequence()`, `findItem(id)`,
`findByRoute(type, slug)`, `neighbours(id)`, `positionInModule(id)`,
`areaStart(area)`, `moduleItems(module)`. Evidence and decisions:
`content/SOURCES.md`; `tools/modern_check.mjs` verifies that all 268 movies are
assigned exactly once.
