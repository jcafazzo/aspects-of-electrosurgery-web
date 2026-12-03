# Aspects of Electrosurgery: 2026 edition (preview)

A no-build, dependency-free static app (vanilla ES modules + modern CSS) that
re-presents the 1998 CD-ROM. It lives at `web/modern/` and is served with the
rest of `web/` (e.g. http://localhost:8767/modern/). The faithful rebuild is at
`../index.html`; original data at `../data/<MOVIE>.json`, bitmaps/WAVs at
`../assets/<hash>`, videos at `../video/<NAME>.mp4`.

No network requests beyond this origin, no web fonts, no CDN.

## Files

```
index.html            shell: app bar, <main id="view">, footer, mobile nav popover
app.js                hash router + ctx + theme toggle
content/catalog.js    course IA recovered from the 1998 MENU movie (areas > modules > topics)
lib/progress.js       localStorage completion store
lib/narration.js      shared narration player (one at a time)
lib/transport.js      audio transport bar component bound to the narration player
lib/icons.js          inline SVG icons: icon(name, {size,label}) and mark()
styles/tokens.css     design tokens (dark default, [data-theme=light] overrides)
styles/base.css       reset, shell, shared components
styles/home.css       HOME screen only
screens/home.js       HOME screen
img/                  web-optimised art (JPEG). Raw PNGs: ../../modern/gen/
```

## Routes

| hash              | module                | state                         |
|-------------------|-----------------------|-------------------------------|
| `#/`              | `screens/home.js`     | built                         |
| `#/lesson/:id`    | `screens/lesson.js`   | to build (sample: `circuit`)  |
| `#/esu`           | `screens/esu.js`      | to build                      |
| `#/quiz[/:id]`    | `screens/quiz.js`     | to build                      |
| `#/case/:id`      | `screens/case.js`     | to build (sample: `or1`)      |
| `#/glossary`, `#/credits`, `#/about` | static placeholders in `app.js` (`pages`) | |

Screens are loaded with dynamic `import()`. If the file is missing (or
`mount` throws) the router shows the "Coming in the full build" placeholder
using the route's `fallback` copy in `app.js`. **To add a screen, just create the
file**; no router change needed. Add a stylesheet `styles/<screen>.css` and
link it in `index.html` (keep selectors prefixed by the screen's root class).

## Screen contract

```js
export const title = 'Narrated lesson';          // optional, sets document.title
export function mount(root, ctx) {
  // root: empty <div class="screen"> (fades in). Render into it.
  // ctx.params: regex captures, e.g. ['circuit'] for #/lesson/circuit
  return () => { /* cleanup: timers, listeners, observers, video.pause() */ };
}
```

The router always calls `ctx.audio.stop()` and your cleanup before the next
screen mounts, then focuses the new screen's first `<h1>` (so give every screen
one) and scrolls to top.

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

## Catalog notes

`content/catalog.js` is the source of truth for the syllabus. Each topic keeps
`movie` (the 1998 Director movie the menu jumped to) and `legacy` (the 1998
completion global from MENU `Userstats`). Gynaecology and Dermatology appear in
the 1998 menu/progress fields but have no content movie on the disc; they are
flagged `absent` and excluded from counts. Module titles for the OR's second
group ("Safe Setup and the Patient Circuit") are editorial: the original label
only exists as a bitmap.
