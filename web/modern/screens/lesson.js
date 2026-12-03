// LESSON: step-based narrated lesson player (#/lesson/circuit).
//
// Re-presents the 1998 movies LEC19-LEC24 ("The Electrosurgical Circuit"):
// same slide sequence, original narration WAVs, original on-screen text and the
// LEC20 question ("Where is the voltage control...?"), with a vector/photoreal
// stage driven by narration time, timed captions, transcript, step list,
// keyboard support and auto-advance. Content lives in content/lesson-circuit.js.

import { createTransport } from '../lib/transport.js';
import { clips, steps, glossary, meta, PROGRESS_ID } from '../content/lesson-circuit.js';

export const title = meta.title;

const CSS_HREF = new URL('../styles/lesson.css', import.meta.url).href;
const K_AUTO = 'aes2026.lesson.autoadvance';
const K_CC = 'aes2026.lesson.captions';
const K_POS = 'aes2026.lesson.circuit';

const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const fmt = (s) => { s = Math.max(0, Math.round(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};

/* ------------------------------------------------------------------ stage geometry
   One SVG (viewBox 960x540) holds every scene; CSS moves groups between scenes.
   E = the photoreal ESU front (img/lesson_esu.jpg, 16:9), F = the surgical field
   (img/lesson_field.jpg, mirrored so both cables leave on the left, 4:3).
   Fractions were measured on the generated images. */
const E = { x: 8, y: 150, w: 500, h: 281.25 };
const F = { x: 548, y: 96, w: 412, h: 309 };
const ep = (fx, fy) => [+(E.x + fx * E.w).toFixed(1), +(E.y + fy * E.h).toFixed(1)];
const er = (x0, y0, x1, y1) => { const [ax, ay] = ep(x0, y0); const [bx, by] = ep(x1, y1); return { x: ax, y: ay, w: +(bx - ax).toFixed(1), h: +(by - ay).toFixed(1) }; };
const fp = (fx, fy) => [+(F.x + fx * F.w).toFixed(1), +(F.y + fy * F.h).toFixed(1)];

const ZONES = {
  cut: er(0.142, 0.319, 0.320, 0.582),
  blend: er(0.333, 0.319, 0.502, 0.582),
  coag: er(0.517, 0.319, 0.685, 0.582),
  power: er(0.713, 0.322, 0.860, 0.576),
  display: er(0.721, 0.335, 0.852, 0.444),
  up: er(0.721, 0.473, 0.776, 0.565),
  onoff: er(0.155, 0.644, 0.228, 0.783),
  ret: er(0.560, 0.667, 0.677, 0.765),
  act: er(0.738, 0.667, 0.851, 0.765),
  esu: er(0.08, 0.17, 0.92, 0.84),
};
const HOTSPOTS = [
  { key: 'cut', zone: 'cut', label: 'Cut mode button', wrong: 'That is the cut mode button.' },
  { key: 'blend', zone: 'blend', label: 'Blend mode button', wrong: 'That is the blend mode button.' },
  { key: 'coag', zone: 'coag', label: 'Coag mode button', wrong: 'That is the coag mode button.' },
  { key: 'power', zone: 'power', label: 'Power display and up/down buttons' },
  { key: 'onoff', zone: 'onoff', label: 'On/off switch', wrong: 'That is the on/off switch.' },
  { key: 'ret', zone: 'ret', label: 'Return electrode connector', wrong: 'That is the return electrode connector.' },
  { key: 'act', zone: 'act', label: 'Active electrode connector', wrong: 'That is the active electrode connector.' },
];

function circuitGroup() {
  // Simple electric circuit: AC voltage source, current path, resistive element.
  const loop = 'M250 196 C250 96 710 86 710 200 L710 340 C710 452 250 444 250 344 Z';
  const sine = 'M196 270 C214 222 232 222 250 270 S286 318 304 270';
  return `
  <g class="ls-g ls-g-circ">
    <path class="ls-wire ls-wire--shadow" d="M250 196 C250 96 710 86 710 200 M710 340 C710 452 250 444 250 344"/>
    <path class="ls-wire ls-wire--core" d="M250 196 C250 96 710 86 710 200 M710 340 C710 452 250 444 250 344"/>
    <path class="ls-dots ls-dots--circ" d="${loop}"/>
    <g class="ls-source">
      <circle class="ls-hl ls-hl-s" cx="250" cy="270" r="96"/>
      <rect x="236" y="178" width="28" height="22" rx="5" class="ls-term-cap"/>
      <rect x="236" y="340" width="28" height="22" rx="5" class="ls-term-cap"/>
      <circle cx="250" cy="270" r="76" fill="#06201d"/><circle cx="250" cy="270" r="76" fill="url(#ls-glass)" stroke="url(#ls-rim)" stroke-width="2.5"/>
      <ellipse cx="226" cy="232" rx="34" ry="16" fill="#fff" opacity=".10" transform="rotate(-28 226 232)"/>
      <path d="${sine}" fill="none" stroke="var(--ls-sine)" stroke-width="6" stroke-linecap="round"/>
    </g>
    <g class="ls-resistor">
      <rect class="ls-hl ls-hl-r" x="660" y="178" width="100" height="184" rx="30"/>
      <rect x="704" y="176" width="12" height="30" rx="3" class="ls-term-cap"/>
      <rect x="704" y="334" width="12" height="30" rx="3" class="ls-term-cap"/>
      <rect x="680" y="200" width="60" height="140" rx="18" fill="url(#ls-metal)" stroke="rgba(255,255,255,.14)"/>
      <rect x="680" y="222" width="60" height="9" fill="#c99a4a" opacity=".85"/>
      <rect x="680" y="246" width="60" height="9" fill="#2fc0ab" opacity=".8"/>
      <rect x="680" y="270" width="60" height="9" fill="#8a6bd8" opacity=".75"/>
      <rect x="680" y="306" width="60" height="9" fill="#d65b5b" opacity=".75"/>
      <rect x="684" y="202" width="10" height="136" rx="5" fill="#fff" opacity=".07"/>
    </g>
    <g class="ls-lab ls-lab--circ">
      <text x="150" y="262" text-anchor="end">voltage</text><text x="150" y="292" text-anchor="end">source</text>
      <text x="780" y="262">resistive</text><text x="780" y="292">element</text>
      <text x="480" y="78" text-anchor="middle">current path</text>
    </g>
  </g>`;
}

function esuGroup() {
  const [ax, ay] = [ZONES.act.x + ZONES.act.w / 2, ZONES.act.y + ZONES.act.h / 2];
  const [rx, ry] = [ZONES.ret.x + ZONES.ret.w / 2, ZONES.ret.y + ZONES.ret.h / 2];
  const blueExit = fp(0, 0.505), greyExit = fp(0, 0.958);
  const tip = fp(0.459, 0.347);
  const handle = fp(0.228, 0.41);
  const padC = fp(0.266, 0.829);
  const activeCable = `M${ax} ${ay + 8} C${ax + 4} ${ay + 62} ${ax + 70} ${ay + 66} ${ax + 92} ${ay + 6} S${blueExit[0] - 26} ${blueExit[1] + 2} ${blueExit[0] + 4} ${blueExit[1]}`;
  const returnTail = `C${greyExit[0] - 60} ${greyExit[1] + 70} ${rx + 30} ${ry + 110} ${rx} ${ry + 8}`;
  const returnCable = `M${greyExit[0] + 4} ${greyExit[1]} ${returnTail}`;
  // Conventional current path for the particles: ESU active -> pencil -> tissue -> pad -> return -> ESU.
  const inField = (pts) => pts.map(([x, y]) => fp(x, y).join(' ')).join(' L');
  const activeIn = `L${inField([[0.09, 0.543], [0.138, 0.529], [0.18, 0.46], [0.205, 0.418]])} L${handle.join(' ')} L${tip.join(' ')}`;
  const returnIn = `M${padC.join(' ')} L${inField([[0.228, 0.842], [0.172, 0.861], [0.103, 0.912], [0.041, 0.949]])} L${greyExit[0] + 4} ${greyExit[1]}`;
  const fan = [[0.30, 0.80], [0.36, 0.80], [0.42, 0.80]].map(([x, y]) => `M${tip.join(' ')} Q${fp(0.43, 0.60).join(' ')} ${fp(x, y).join(' ')}`).join(' ');
  const bars = Array.from({ length: 8 }, (_, i) => {
    const d = ZONES.display, bw = (d.w - 16) / 8;
    return `<rect class="ls-bar" style="--i:${i}" x="${(d.x + 8 + i * bw + 1).toFixed(1)}" y="${(d.y + 7).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${(d.h - 14).toFixed(1)}" rx="1.5"/>`;
  }).join('');
  const z = ZONES;
  const lab = (k, text, dy = 0) => `<text x="${(z[k].x + z[k].w / 2).toFixed(1)}" y="${(z[k].y + 12 + dy).toFixed(1)}" text-anchor="middle">${text}</text>`;
  return `
  <g class="ls-g ls-g-esu">
    <g class="ls-field">
      <rect class="ls-hl ls-hl-r" x="${F.x - 6}" y="${F.y - 6}" width="${F.w + 12}" height="${F.h + 12}" rx="22"/>
      <image href="img/lesson_field.jpg" x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" mask="url(#ls-fieldmask)" preserveAspectRatio="xMidYMid slice"/>
      <path class="ls-tissue" d="${fan}"/>
      <path class="ls-dots ls-dots--tissue" d="${fan}"/>
    </g>
    <path class="ls-cable ls-cable--shadow" d="${activeCable}"/>
    <path class="ls-cable ls-cable--active" d="${activeCable}"/>
    <path class="ls-cable ls-cable--shadow" d="${returnCable}"/>
    <path class="ls-cable ls-cable--return" d="${returnCable}"/>
    <rect class="ls-hl ls-hl-s" x="${z.esu.x - 6}" y="${z.esu.y - 6}" width="${z.esu.w + 12}" height="${z.esu.h + 12}" rx="22"/>
    <image class="ls-esu-img" href="img/lesson_esu.jpg" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" mask="url(#ls-esumask)"/>
    <rect class="ls-plug" x="${ax - 13}" y="${ay - 7}" width="26" height="18" rx="4"/>
    <rect class="ls-plug ls-plug--ret" x="${rx - 13}" y="${ry - 7}" width="26" height="18" rx="4"/>
    <g class="ls-panel-hl">
      <rect class="ls-ring ls-ring--panel" x="${(E.x + 0.1 * E.w).toFixed(1)}" y="${(E.y + 0.29 * E.h).toFixed(1)}" width="${(0.8 * E.w).toFixed(1)}" height="${(0.32 * E.h).toFixed(1)}" rx="12"/>
      <rect class="ls-ring ls-ring--power" x="${z.power.x - 4}" y="${z.power.y - 4}" width="${z.power.w + 8}" height="${z.power.h + 8}" rx="11"/>
      <rect class="ls-ring ls-ring--up" x="${z.up.x - 3}" y="${z.up.y - 3}" width="${z.up.w + 6}" height="${z.up.h + 6}" rx="7"/>
    </g>
    <g class="ls-level">${bars}</g>
    <g class="ls-panel-lab">
      ${lab('cut', 'CUT')}${lab('blend', 'BLEND')}${lab('coag', 'COAG')}
      <text x="${(z.power.x + z.power.w / 2).toFixed(1)}" y="${(z.power.y - 1).toFixed(1)}" text-anchor="middle">POWER</text>
      <text x="${(z.ret.x + z.ret.w / 2).toFixed(1)}" y="${(z.ret.y - 4).toFixed(1)}" text-anchor="middle">RETURN</text>
      <text x="${(z.act.x + z.act.w / 2).toFixed(1)}" y="${(z.act.y - 4).toFixed(1)}" text-anchor="middle">ACTIVE</text>
    </g>
    <path class="ls-dots ls-dots--active" d="${activeCable} ${activeIn}"/>
    <path class="ls-dots ls-dots--return" d="${returnIn} ${returnTail}"/>
    <g class="ls-volt" transform="translate(${ax + 64} ${ay + 40})">
      <rect x="0" y="-17" width="112" height="34" rx="17"/>
      <text x="56" y="6" text-anchor="middle">VOLTAGE ↑</text>
    </g>
    <g class="ls-callout">
      <path d="M${tip[0] + 4} ${tip[1] - 6} L${tip[0] + 40} ${tip[1] - 52} L${tip[0] + 120} ${tip[1] - 52}"/>
      <text x="${tip[0] + 44}" y="${tip[1] - 60}">active electrode</text>
      <path d="M${padC[0] + 50} ${padC[1] + 6} L${padC[0] + 90} ${padC[1] + 52} L${padC[0] + 172} ${padC[1] + 52}"/>
      <text x="${padC[0] + 94}" y="${padC[1] + 44}">dispersive electrode</text>
    </g>
    <g class="ls-lab ls-lab--split">
      <text x="${E.x + E.w / 2}" y="${E.y + E.h + 72}" text-anchor="middle">electrosurgery unit</text>
      <text x="${F.x + F.w / 2}" y="${F.y - 26}" text-anchor="middle">patient</text>
      <text x="${F.x + 70}" y="${E.y + E.h + 72}" text-anchor="middle">cables</text>
    </g>
  </g>`;
}

function equationGroup() {
  // ↑P → ↑V = ↑I R   (LEC24 on-screen text, Symbol-font arrows restored)
  return `
  <g class="ls-g ls-g-eq" text-anchor="middle">
    <text class="ls-eq" x="480" y="455">
      <tspan class="ls-eq__t ls-eq__p"><tspan class="ls-up">↑</tspan>P</tspan>
      <tspan class="ls-eq__t ls-eq__arrow" dx="18">→</tspan>
      <tspan class="ls-eq__t ls-eq__v" dx="18"><tspan class="ls-up">↑</tspan>V</tspan>
      <tspan class="ls-eq__t ls-eq__eq" dx="18">=</tspan>
      <tspan class="ls-eq__t ls-eq__i" dx="18"><tspan class="ls-up">↑</tspan>I</tspan>
      <tspan class="ls-eq__t ls-eq__r" dx="14">R</tspan>
    </text>
    <text class="ls-eq-note ls-eq-note--r" x="740" y="500">resistance constant</text>
    <text class="ls-eq-note ls-eq-note--d" x="480" y="508">more power delivered to the system</text>
  </g>`;
}

function stageSvg() {
  return `<svg class="ls-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="ls-glass" cx="40%" cy="35%" r="75%">
        <stop offset="0" stop-color="#3fd0bd" stop-opacity=".55"/>
        <stop offset=".55" stop-color="#0f6f66" stop-opacity=".55"/>
        <stop offset="1" stop-color="#062b27" stop-opacity=".9"/>
      </radialGradient>
      <linearGradient id="ls-rim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#a5ebdf"/><stop offset="1" stop-color="#0b6157"/>
      </linearGradient>
      <linearGradient id="ls-metal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#2a343b"/><stop offset=".35" stop-color="#5d6b73"/><stop offset=".7" stop-color="#3a464e"/><stop offset="1" stop-color="#1e262c"/>
      </linearGradient>
      <linearGradient id="ls-fade-h" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".06" stop-color="#fff" stop-opacity="1"/><stop offset=".94" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="ls-fade-v" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity="1"/><stop offset=".9" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="ls-soft" cx="50%" cy="50%" r="50%">
        <stop offset=".62" stop-color="#fff"/><stop offset=".86" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ls-soft-esu" cx="50%" cy="46%" r="50%">
        <stop offset=".7" stop-color="#fff"/><stop offset=".9" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <mask id="ls-fieldmask" maskUnits="userSpaceOnUse" x="${F.x - 10}" y="${F.y - 10}" width="${F.w + 20}" height="${F.h + 20}">
        <rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" fill="url(#ls-soft)"/>
      </mask>
      <mask id="ls-esumask" maskUnits="userSpaceOnUse" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}">
        <rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" fill="url(#ls-soft-esu)"/>
      </mask>
    </defs>
    ${circuitGroup()}
    ${esuGroup()}
    ${equationGroup()}
  </svg>`;
}

/* ------------------------------------------------------------------ text helpers */
const termRe = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
const rich = (s) => esc(s).replace(termRe, (_, word, key) =>
  glossary[key] ? `<button type="button" class="ls-term" data-term="${key}" aria-haspopup="dialog">${word}</button>` : word);
const plain = (s) => s.replace(termRe, '$1');

/* ------------------------------------------------------------------ mount */
export function mount(root, ctx) {
  const id = ctx.params[0] || 'circuit';
  if (id !== 'circuit') throw new Error(`Lesson "${id}" is not in the preview`);
  const { icon, audio, progress } = ctx;

  // Stylesheet (screen-owned; injected once).
  let link = document.querySelector('link[data-lesson-css]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = CSS_HREF; link.dataset.lessonCss = '';
    document.head.append(link);
  }
  const cssReady = link.sheet ? Promise.resolve() : new Promise((r) => { link.addEventListener('load', r, { once: true }); link.addEventListener('error', r, { once: true }); setTimeout(r, 1500); });
  root.classList.add('ls');
  root.style.visibility = 'hidden';

  const S = {
    i: 0,
    answered: false,
    qmode: false,
    confirming: false,
    started: false,
    done: new Set(store.get(K_POS, {}).done || []),
    auto: store.get(K_AUTO, true),
    cc: store.get(K_CC, true),
    track: null,       // { clips:[], offsets:[], cues:[], beats:[], dur }
    beats: new Set(),
    cue: -1,
    raf: 0,
    advanceTimer: 0,
    completed: progress.isDone(PROGRESS_ID),
  };
  const resume = store.get(K_POS, {}).step;
  if (Number.isInteger(resume) && resume > 0 && resume < steps.length && !S.completed) S.i = resume;

  const totalDur = steps.reduce((s, st) => s + st.clips.reduce((a, k) => a + clips[k].dur, 0), 0);
  const stepDur = (st) => st.clips.reduce((a, k) => a + clips[k].dur, 0);

  root.innerHTML = `
  <header class="ls-head">
    <div class="ls-head__art" aria-hidden="true"><img src="img/lesson_cover.jpg" alt="" width="1600" height="900" decoding="async" fetchpriority="high"></div>
    <div class="wrap ls-head__inner">
      <div class="ls-head__text">
        <nav class="ls-crumbs meta" aria-label="Breadcrumb">
          <a href="#/">Course</a><span aria-hidden="true">/</span><span>${esc(meta.area)}</span><span aria-hidden="true">/</span><span>${esc(meta.module)}</span><span aria-hidden="true">/</span><span class="ls-crumbs__here">Topic ${meta.topicIndex}</span>
        </nav>
        <h1 class="ls-title serif">${esc(meta.title)}</h1>
      </div>
      <p class="ls-head__meta meta">
        <span class="ls-done-chip chip chip--accent" ${S.completed ? '' : 'hidden'}>${icon('check', { size: 14 })}Completed</span>
        <span class="num">${steps.length} steps</span><span aria-hidden="true">&middot;</span>
        <span class="num">${fmt(totalDur)}</span><span aria-hidden="true">&middot;</span>
        <span>Original 1998 narration</span>
      </p>
    </div>
  </header>

  <div class="wrap ls-body">
    <div class="ls-main">
      <section class="ls-card" aria-labelledby="ls-heading">
        <div class="ls-stage" data-scene="circuit">
        <div class="ls-frame">
          <div class="ls-zoom">
            ${stageSvg()}
            <div class="ls-hotspots" role="group" aria-label="Electrosurgical unit controls">
              ${HOTSPOTS.map((h) => { const z = ZONES[h.zone]; return `<button type="button" class="ls-hot" data-hot="${h.key}" aria-label="${esc(h.label)}" tabindex="-1" disabled style="left:${(z.x / 9.6).toFixed(2)}%;top:${(z.y / 5.4).toFixed(2)}%;width:${(z.w / 9.6).toFixed(2)}%;height:${(z.h / 5.4).toFixed(2)}%"></button>`; }).join('')}
            </div>
          </div>
          <div class="ls-frame__head">
            <p class="ls-step-kicker"><span class="num" data-k="stepno"></span><span aria-hidden="true">&middot;</span><span class="mono" data-k="movie"></span></p>
            <h2 class="ls-heading serif" id="ls-heading" data-k="heading"></h2>
          </div>
          <div class="ls-cards" aria-hidden="true">
            <div class="ls-fcard ls-fcard--watts"><span class="ls-fcard__k">Power</span><span class="ls-fcard__f">1&nbsp;W = 1&nbsp;J/s</span><span class="ls-fcard__n">watts = joules per second</span></div>
            <div class="ls-fcard ls-fcard--energy"><span class="ls-fcard__k">Energy</span><span class="ls-fcard__f">E = P &times; t</span><span class="ls-fcard__n">power &times; time activated</span></div>
            <div class="ls-fcard ls-fcard--pvi"><span class="ls-fcard__k">Power</span><span class="ls-fcard__f">P = V &times; I</span><span class="ls-fcard__n">voltage &times; current</span></div>
          </div>
          <p class="visually-hidden" data-k="alt"></p>
          <button type="button" class="ls-start" data-act="start" hidden>
            <span class="ls-start__icon">${icon('play', { size: 30 })}</span>
            <span class="ls-start__label">Play lesson</span>
            <span class="ls-start__meta num">${fmt(totalDur)} &middot; original narration</span>
          </button>
          <div class="ls-complete" data-k="complete" hidden>
            <span class="ls-complete__icon">${icon('check', { size: 26 })}</span>
            <p class="ls-complete__title">Topic complete</p>
            <p class="ls-complete__body">${esc(meta.next.note)}</p>
            <div class="ls-complete__actions">
              <a class="btn btn--primary btn--sm" href="#/">${icon('arrowLeft', { size: 16 })}<span>Back to the course</span></a>
              <button type="button" class="btn btn--ghost btn--sm" data-act="replay">${icon('back10', { size: 16 })}<span>Replay lesson</span></button>
            </div>
          </div>
        </div>
        <div class="ls-cc" data-k="cc" aria-hidden="true"><span class="ls-cc__text"></span></div>
        </div>
        <div class="ls-slide" data-k="slide" aria-live="polite"></div>
        <div class="ls-player" data-k="player">
          <button type="button" class="btn btn--icon btn--ghost ls-nav" data-act="prev" aria-label="Previous step" aria-keyshortcuts="ArrowLeft">${icon('arrowLeft', { size: 18 })}</button>
          <button type="button" class="btn btn--icon ls-nav ls-nav--next" data-act="next" aria-label="Next step" aria-keyshortcuts="ArrowRight">${icon('arrowRight', { size: 18 })}</button>
        </div>
      </section>

      <div class="ls-toolrow">
        <div class="ls-pips" data-k="pips" aria-hidden="true">${steps.map((_, i) => `<span class="ls-pip" data-i="${i}"><span></span></span>`).join('')}</div>
        <div class="ls-toggles">
          <label class="ls-switch"><input type="checkbox" role="switch" data-act="auto" ${S.auto ? 'checked' : ''}><span class="ls-switch__ui" aria-hidden="true"></span><span>Auto-advance</span></label>
          <label class="ls-switch"><input type="checkbox" role="switch" data-act="cc" ${S.cc ? 'checked' : ''}><span class="ls-switch__ui" aria-hidden="true"></span><span>Captions</span></label>
          <a class="ls-orig btn btn--ghost btn--sm" data-k="orig" href="../" title="Open this slide in the faithful 1998 rebuild">${icon('disc', { size: 16 })}<span>1998 slide</span></a>
        </div>
      </div>
      <p class="ls-keys meta"><kbd>Space</kbd> play / pause &middot; <kbd>&larr;</kbd> <kbd>&rarr;</kbd> previous / next step &middot; <kbd>C</kbd> captions</p>
    </div>

    <aside class="ls-side" aria-label="Lesson outline and transcript">
      <section class="ls-panel">
        <h2 class="ls-panel__title kicker">Steps</h2>
        <ol class="ls-steps" role="list">
          ${steps.map((st, i) => `<li><button type="button" class="ls-stepbtn" data-step="${i}">
            <span class="ls-stepbtn__n mono">${String(i + 1).padStart(2, '0')}</span>
            <span class="ls-stepbtn__body"><span class="ls-stepbtn__title">${esc(st.title)}</span><span class="ls-stepbtn__meta meta"><span class="num">${fmt(stepDur(st))}</span> &middot; <span class="mono">${st.movie}</span>${st.question ? ' &middot; question' : ''}</span></span>
            <span class="check">${icon('check', { size: 12 })}</span>
            <span class="ls-stepbtn__bar" aria-hidden="true"></span>
          </button></li>`).join('')}
        </ol>
      </section>
      <section class="ls-panel">
        <div class="ls-panel__row"><h2 class="ls-panel__title kicker">Transcript</h2><span class="meta">Select a line to replay it</span></div>
        <ol class="ls-transcript" role="list" data-k="transcript"></ol>
        <p class="ls-source meta">Narration and on-screen text from the 1998 disc (LEC19&ndash;LEC24). Captions transcribed from the original audio.</p>
      </section>
    </aside>
  </div>
  <div class="ls-popovers"></div>`;

  const $ = (sel) => root.querySelector(sel);
  const K = (k) => root.querySelector(`[data-k="${k}"]`);
  const frame = $('.ls-stage');
  const slide = K('slide');
  const ccText = $('.ls-cc__text');
  const startBtn = $('[data-act=start]');
  const transcript = K('transcript');
  const stepBtns = [...root.querySelectorAll('.ls-stepbtn')];
  const pips = [...root.querySelectorAll('.ls-pip')];
  const hotBtns = [...root.querySelectorAll('.ls-hot')];

  // Transport (shared component), docked.
  const bar = createTransport(audio, { title: meta.title });
  bar.el.classList.add('ls-transport');
  K('player').insertBefore(bar.el, K('player').querySelector('.ls-nav--next'));
  const barTitle = bar.el.querySelector('.transport__title');

  /* ---------- glossary popovers ---------- */
  const pop = document.createElement('div');
  pop.className = 'ls-pop';
  pop.setAttribute('popover', 'auto');
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Glossary');
  root.querySelector('.ls-popovers').append(pop);
  let popFor = null;
  function openTerm(btn) {
    const g = glossary[btn.dataset.term];
    if (!g) return;
    pop.innerHTML = `<p class="ls-pop__k kicker">Glossary &middot; <span class="mono">${g.code}</span></p><p class="ls-pop__t">${esc(g.term)}</p><p class="ls-pop__d">${esc(g.def)}</p>`;
    popFor = btn;
    try { pop.showPopover(); } catch { /* unsupported */ }
    const r = btn.getBoundingClientRect();
    const pw = Math.min(360, innerWidth - 24);
    pop.style.width = `${pw}px`;
    const left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2));
    const ph = pop.offsetHeight;
    const top = r.top - ph - 10 > 8 ? r.top - ph - 10 : r.bottom + 10;
    pop.style.left = `${left}px`; pop.style.top = `${top}px`;
  }
  pop.addEventListener('toggle', (e) => { if (e.newState === 'closed' && popFor) { popFor.setAttribute('aria-expanded', 'false'); popFor = null; } });

  /* ---------- track building ---------- */
  function buildTrack(keys) {
    const offsets = []; let t = 0;
    const list = keys.map((k) => { offsets.push(t); t += clips[k].dur; return clips[k]; });
    const cues = [], beats = [];
    list.forEach((cl, ci) => {
      cl.cues.forEach(([a, b, text]) => cues.push({ t0: offsets[ci] + a, t1: offsets[ci] + b, text }));
      cl.beats.forEach(([a, name, off]) => beats.push({ t: offsets[ci] + a, name, off: off != null ? offsets[ci] + off : Infinity }));
    });
    return { keys, clips: list, offsets, cues, beats, dur: t };
  }

  function playTrack(track, { autoplay = true } = {}) {
    S.track = track; S.cue = -1;
    audio.play(track.clips.map((cl) => ({ src: cl.snd, dur: cl.dur })));
    if (!autoplay) audio.pause();
    renderTranscript();
    update(0);
  }

  /* ---------- step rendering ---------- */
  function setScene(st) {
    frame.dataset.scene = st.scene;
    frame.dataset.step = st.id;
    frame.dataset.zoom = st.zoom || '';
    frame.classList.toggle('has-eq', !!st.equation);
  }

  function renderSlide(st) {
    if (S.qmode && st.question) {
      const q = st.question;
      slide.innerHTML = `<div class="ls-q">
        <p class="ls-q__k kicker">${icon('info', { size: 16 })}Question</p>
        <p class="ls-q__prompt">${rich(q.prompt)}</p>
        <p class="ls-q__hint meta" data-k="qhint">${esc(q.hint)}</p>
        <div class="ls-q__actions"><button type="button" class="btn btn--ghost btn--sm" data-act="reveal">Show me</button></div>
      </div>`;
      return;
    }
    if (S.confirmed && st.question) {
      slide.innerHTML = `<div class="ls-q is-right"><p class="ls-q__k kicker">${icon('check', { size: 16 })}Correct</p><p class="ls-q__prompt">This is the power setting.</p>
        <div class="ls-q__actions" data-k="cont" hidden><button type="button" class="btn btn--primary btn--sm" data-act="next">Continue${icon('arrowRight', { size: 16 })}</button></div></div>`;
      return;
    }
    if (st.map) {
      slide.innerHTML = `<ul class="ls-map" role="list">${st.map.map((m) => `<li class="ls-map__row" data-map="${m.key}"><span class="ls-map__a">${rich(m.a)}</span><span class="ls-map__tilde" aria-label="corresponds to">~</span><span class="ls-map__b">${rich(m.b)}</span></li>`).join('')}</ul>`;
      return;
    }
    if (st.slide?.length) {
      slide.innerHTML = `<ul class="ls-lines" role="list">${st.slide.map((l) => `<li class="ls-line${l.formula ? ' ls-line--formula' : ''}"${l.at ? ` data-at="${l.at}"` : ''}>${rich(l.text)}</li>`).join('')}</ul>`;
      return;
    }
    slide.innerHTML = st.question ? `<p class="ls-slide__empty meta">Listen, then answer the question that follows.</p>` : '';
  }

  function renderTranscript() {
    const tr = S.track;
    transcript.innerHTML = tr.cues.map((c, i) => `<li><button type="button" class="ls-cue" data-cue="${i}"><span class="ls-cue__t mono">${fmt(c.t0)}</span><span class="ls-cue__x">${esc(c.text)}</span></button></li>`).join('');
  }

  function renderChrome() {
    const st = steps[S.i];
    K('stepno').textContent = `Step ${S.i + 1} of ${steps.length}`;
    K('movie').textContent = st.movie;
    K('heading').textContent = st.heading;
    K('alt').textContent = st.alt;
    K('orig').href = `../?m=${st.movie}`;
    $('[data-act=next]').setAttribute('aria-label', S.i === steps.length - 1 ? 'Finish lesson' : 'Next step');
    $('[data-act=prev]').disabled = S.i === 0;
    barTitle.textContent = `${S.i + 1}. ${st.title}`;
    stepBtns.forEach((b, i) => {
      b.classList.toggle('is-current', i === S.i);
      b.classList.toggle('is-done', S.done.has(i));
      b.querySelector('.check').classList.toggle('is-done', S.done.has(i));
      if (i === S.i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.style.setProperty('--p', S.done.has(i) ? 1 : 0);
    });
    pips.forEach((p, i) => { p.classList.toggle('is-current', i === S.i); p.classList.toggle('is-done', S.done.has(i)); p.style.setProperty('--p', S.done.has(i) ? 1 : 0); });
    frame.classList.toggle('cc-off', !S.cc);
  }

  function goTo(i, { autoplay = true } = {}) {
    clearTimeout(S.advanceTimer); S.advanceTimer = 0;
    root.classList.remove('is-upnext');
    S.i = Math.max(0, Math.min(steps.length - 1, i));
    S.qmode = false; S.confirming = false; S.confirmed = false;
    frame.classList.remove('is-question', 'is-complete', 'is-right');
    K('complete').hidden = true;
    setHotspots(false);
    const st = steps[S.i];
    const keys = [...st.clips];
    if (st.preIfUnanswered && !S.answered) keys.unshift(st.preIfUnanswered);
    setScene(st);
    renderChrome();
    renderSlide(st);
    playTrack(buildTrack(keys), { autoplay });
    store.set(K_POS, { step: S.i, done: [...S.done] });
  }

  /* ---------- time-driven update ---------- */
  function update(t) {
    const tr = S.track; if (!tr) return;
    // beats -> stage classes
    const want = new Set(tr.beats.filter((b) => t >= b.t - 0.02 && t < b.off).map((b) => b.name));
    if (S.confirmed) want.add('power');
    if (S.confirmed) want.add('flow');
    for (const n of S.beats) if (!want.has(n)) frame.classList.remove(`is-${n}`);
    for (const n of want) if (!S.beats.has(n)) frame.classList.add(`is-${n}`);
    S.beats = want;
    slide.querySelectorAll('[data-at]').forEach((el) => el.classList.toggle('is-shown', want.has(el.dataset.at)));
    slide.querySelectorAll('[data-map]').forEach((el) => el.classList.toggle('is-on', want.has(`map-${el.dataset.map}`)));
    // caption
    let ci = -1;
    for (let k = 0; k < tr.cues.length; k++) if (t >= tr.cues[k].t0 - 0.05) ci = k;
    if (ci !== S.cue) {
      S.cue = ci;
      ccText.textContent = ci >= 0 ? tr.cues[ci].text : '';
      frame.classList.toggle('has-cc', ci >= 0);
      transcript.querySelectorAll('.ls-cue').forEach((b, k) => { b.classList.toggle('is-active', k === ci); b.classList.toggle('is-past', k < ci); });
    }
    // step progress
    const p = tr.dur ? Math.min(1, t / tr.dur) : 0;
    const cur = stepBtns[S.i];
    if (!S.done.has(S.i)) { cur.style.setProperty('--p', p.toFixed(3)); pips[S.i].style.setProperty('--p', p.toFixed(3)); }
  }

  function loop() {
    S.raf = 0;
    const s = audio.snapshot();
    update(s.time);
    if (s.state === 'playing' || s.state === 'loading') S.raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!S.raf) S.raf = requestAnimationFrame(loop); };

  /* ---------- question (LEC20) ---------- */
  function setHotspots(on) {
    frame.classList.toggle('is-question', on);
    hotBtns.forEach((b) => { b.tabIndex = on ? 0 : -1; b.disabled = !on; b.classList.remove('is-wrong'); });
  }
  function enterQuestion() {
    S.qmode = true;
    setHotspots(true);
    renderSlide(steps[S.i]);
    update(S.track.dur);
  }
  function answer(key) {
    const st = steps[S.i];
    if (!st.question || !S.qmode) return;
    const h = HOTSPOTS.find((x) => x.key === key);
    if (key !== st.question.answer) {
      const hint = K('qhint');
      if (hint) { hint.textContent = `${h.wrong} Try again.`; hint.classList.remove('is-wrong'); void hint.offsetWidth; hint.classList.add('is-wrong'); }
      const b = hotBtns.find((x) => x.dataset.hot === key);
      b.classList.remove('is-wrong'); void b.offsetWidth; b.classList.add('is-wrong');
      return;
    }
    confirmAnswer();
  }
  function confirmAnswer() {
    const st = steps[S.i];
    S.answered = true; S.qmode = false; S.confirmed = true; S.confirming = true;
    setHotspots(false);
    frame.classList.add('is-right');
    renderSlide(st);
    playTrack(buildTrack([st.question.confirm]));
    kick();
  }

  /* ---------- end of narration ---------- */
  function onEnded() {
    const st = steps[S.i];
    if (st.question && !S.answered && !S.confirmed) { markDone(S.i); enterQuestion(); return; }
    markDone(S.i);
    if (S.confirming) {
      S.confirming = false;
      const cont = K('cont'); if (cont) cont.hidden = false;
      if (S.auto) scheduleNext(900);
      return;
    }
    if (S.i === steps.length - 1) { complete(); return; }
    if (S.auto) scheduleNext(1400);
  }
  function scheduleNext(ms) {
    clearTimeout(S.advanceTimer);
    root.classList.add('is-upnext');
    S.advanceTimer = setTimeout(() => { root.classList.remove('is-upnext'); goTo(S.i + 1); }, ms);
  }
  function markDone(i) {
    S.done.add(i);
    store.set(K_POS, { step: S.i, done: [...S.done] });
    renderChrome();
  }
  function complete() {
    S.completed = true;
    progress.set(PROGRESS_ID, true);
    store.set(K_POS, { step: 0, done: [...S.done] });
    frame.classList.add('is-complete');
    K('complete').hidden = false;
    root.querySelector('.ls-done-chip').hidden = false;
  }

  /* ---------- events ---------- */
  const offs = [];
  offs.push(audio.on('state', (s) => {
    root.dataset.audio = s;
    frame.classList.toggle('is-paused', s !== 'playing' && s !== 'loading');
    if (s === 'playing' || s === 'loading') {
      if (s === 'playing') { S.started = true; startBtn.hidden = true; }
      kick();
      if (S.qmode) { S.qmode = false; setHotspots(false); renderSlide(steps[S.i]); }
      if (S.advanceTimer) { clearTimeout(S.advanceTimer); S.advanceTimer = 0; root.classList.remove('is-upnext'); }
    }
    if (s === 'paused' && !S.started) startBtn.hidden = false;
  }));
  offs.push(audio.on('time', (snap) => { if (snap.state !== 'playing') update(snap.time); }));
  offs.push(audio.on('ended', onEnded));

  root.addEventListener('click', (e) => {
    const t = e.target;
    const term = t.closest('.ls-term');
    if (term) { term.setAttribute('aria-expanded', 'true'); openTerm(term); return; }
    const hot = t.closest('.ls-hot');
    if (hot) { answer(hot.dataset.hot); return; }
    const cue = t.closest('.ls-cue');
    if (cue) {
      const c = S.track.cues[+cue.dataset.cue];
      if (S.qmode || S.confirmed) { goTo(S.i); }
      audio.seek(c.t0, true); kick(); return;
    }
    const sb = t.closest('.ls-stepbtn');
    if (sb) { goTo(+sb.dataset.step); return; }
    const act = t.closest('[data-act]')?.dataset.act;
    if (act === 'start') { audio.resume(); }
    else if (act === 'prev') goTo(S.i - 1);
    else if (act === 'next') next();
    else if (act === 'reveal') confirmAnswer();
    else if (act === 'replay') { S.answered = false; goTo(0); }
  });
  root.addEventListener('change', (e) => {
    const act = e.target.dataset.act;
    if (act === 'auto') { S.auto = e.target.checked; store.set(K_AUTO, S.auto); if (!S.auto) { clearTimeout(S.advanceTimer); S.advanceTimer = 0; root.classList.remove('is-upnext'); } }
    if (act === 'cc') { S.cc = e.target.checked; store.set(K_CC, S.cc); renderChrome(); }
  });
  function next() {
    if (S.i === steps.length - 1) { markDone(S.i); audio.pause(); complete(); return; }
    goTo(S.i + 1);
  }

  const onKey = (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const tg = e.target;
    if (tg.closest?.('input, textarea, select, [contenteditable], .transport, .ls-pop')) return;
    const onControl = tg.closest?.('button, a, [role=button]');
    if (e.key === ' ' && !onControl) { e.preventDefault(); if (!S.started) audio.resume(); else audio.toggle(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(S.i - 1); }
    else if (e.key === 'c' || e.key === 'C') { S.cc = !S.cc; store.set(K_CC, S.cc); root.querySelector('[data-act=cc]').checked = S.cc; renderChrome(); }
  };
  document.addEventListener('keydown', onKey);

  // Reveal after the stylesheet is in, then start.
  let alive = true;
  cssReady.then(() => {
    if (!alive) return;
    root.style.visibility = '';
    goTo(S.i);
    // If the browser blocked autoplay, offer an explicit start.
    setTimeout(() => { if (alive && !S.started && audio.state !== 'playing') startBtn.hidden = false; }, 700);
  });

  return () => {
    alive = false;
    clearTimeout(S.advanceTimer);
    cancelAnimationFrame(S.raf);
    offs.forEach((f) => f());
    document.removeEventListener('keydown', onKey);
    try { pop.hidePopover(); } catch {}
    bar.destroy();
  };
}
