// "Waveforms": lesson module for #/lesson/waveforms (catalog id lab.esu.waveforms).
// Lesson-module contract: web/modern/AUTHORING.md.
//
// Source: 1998 Director movies BIO1-BIO9 (each plays one QuickTime clip, BIOn.mov,
// inside the oscilloscope of the Biomed Lab bench, beside a spiral notebook page)
// and BIO9B (narration "Bio-3" over the bitmap "crest"). BIO1 sets the completion
// global gwaves = 1, BIO9/BIO9B set it to 2. No in-lesson questions exist in this
// run; the original interactions are the VCR buttons (= the player's transport)
// and the glossary words of each notebook page (texthighlight handlers -> TERMS
// frames, reproduced as [[word|key]] links with the verbatim TERMS definitions).
//
// Presentation. Video steps keep the original clip, framed as 1998 archival
// footage, on the left of the stage; on the right a phosphor oscilloscope in the
// style of the interactive ESU (#/esu, screens/esu.js) redraws the waveform the
// clip is talking about, cued to the narration. Waveforms follow the originals:
// pure cut = continuous sine; blend = interrupted sine bursts; coag = short,
// damped, high-peak bursts with long off-times. Every number on the scope (duty
// cycles 100 % / 70 % / 50 % / 10 % / 6 %, 50 W, 500 V, 2500 V, "5 times",
// "70 % higher") is stated by the original clip or its narration. On phones
// (<= 760 px) the scope panel is hidden on video steps: the footage takes the whole
// stage and the notebook text stays below it.
//
// Captions: transcribed locally with whisper (small.en, word timestamps, see
// report), proofread against the notebook text; times are video/clip seconds.
// On-screen text (`slide`) is the notebook page, verbatim.
// edits: none needed in the text of this lesson (straight quotes only).
//
// This file also exports the scope/panel scene builders reused by
// ./variables.js (same module, "Electrosurgical unit"), so both lessons of the
// Lab area look alike.

import { custom, wavePath } from '../../lib/scenes.js';

/* ================================================================== shared kit */

const W = 600, H = 400;                    // scope screen viewBox (3:2)
const BACKDROP = 'img/area_biomed.jpg';    // the Biomed Lab bench (existing area art)
const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cue = (o = {}) => `${o.at ? ` data-at="${e(o.at)}"` : ''}${o.hl ? ` data-hl="${e(o.hl)}"` : ''}`;

/** Lane i of n stacked horizontal lanes on the screen (with a small inset). */
export const lane = (i, n, pad = 14) => {
  const h = (H - pad * 2) / n;
  return { x: 20, y: pad + i * h, w: W - 40, h };
};

/** Coag waveform (and the scope's "on/off" pulses): per period, a short damped
 *  ring of `ring` cycles during `duty` of the period, then flat. Mirrors the
 *  1998 COAG traces (one tall spike pair that rings down, then a long flat line). */
export function coagPath({ x = 0, y = 0, w = W, h = H, periods = 2, duty = 0.06, amp = 0.9, phase = 0.75, ring = 2, decay = 1.5 } = {}) {
  const mid = y + h / 2, A = (h / 2) * amp, N = Math.round(w * 4);
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, p = (((u * periods + phase) % 1) + 1) % 1;
    let v = 0;
    if (p < duty) { const s = p / duty; v = Math.max(-1, Math.min(1, 1.15 * Math.sin(2 * Math.PI * ring * s) * Math.exp(-decay * s))); }
    pts.push(`${(x + u * w).toFixed(1)},${(mid - v * A).toFixed(1)}`);
  }
  return `M${pts.join(' L')}`;
}

/** Continuous sine (pure cut) and interrupted bursts (blend), via the toolkit's wavePath. */
export const sinePath = (box, { cycles = 24, amp = 0.9 } = {}) => wavePath('sine', { ...box, cycles, amp, phase: 0 });
export const burstPath = (box, { periods = 3, duty = 0.5, perPeriod = 8, amp = 0.9, phase = 0 } = {}) =>
  wavePath('burst', { ...box, cycles: periods, duty, carrier: Math.max(1, Math.round(perPeriod * duty)), amp, phase });

/** A phosphor trace: glow + body + bright core, plus the moving beam highlight.
 *  `draw: true` draws the trace on when its cue starts. */
export const trace = (d, o = {}) => `<g class="wf-tr${o.draw === false ? '' : ' wf-tr--draw'}${o.dim ? ' wf-tr--dim' : ''}${o.cls ? ` ${o.cls}` : ''}"${cue(o)}>
  <path class="wf-tr__glow" d="${d}" pathLength="1"/><path class="wf-tr__body" d="${d}" pathLength="1"/><path class="wf-tr__core" d="${d}" pathLength="1"/>
  ${o.beam === false ? '' : `<path class="wf-tr__beam" d="${d}" pathLength="1" style="--wf-sweep:${o.sweep || 2.2}s"/>`}</g>`;

/** Horizontal marker line (peak / average level) across [x1, x2]. */
export const hline = (y, x1 = 20, x2 = W - 20, o = {}) => `<path class="wf-mark${o.tone ? ` wf-mark--${o.tone}` : ''}" d="M${x1} ${y} H${x2}"${cue(o)}/>`;
/** Bracket over [x1, x2] at height y (ticks pointing down when dir = 1). */
export const bracket = (x1, x2, y, o = {}) => { const d = o.dir ?? 1, t = 9 * d; return `<path class="wf-brk${o.tone ? ` wf-brk--${o.tone}` : ''}" d="M${x1} ${y + t} V${y} H${x2} V${y + t}"${cue(o)}/>`; };
/** Vertical double arrow (magnitude). */
export const vArrow = (x, y1, y2, o = {}) => `<g class="wf-varrow"${cue(o)}><path d="M${x} ${y1} V${y2}"/><path d="M${x - 7} ${y1 + 10} L${x} ${y1} L${x + 7} ${y1 + 10} M${x - 7} ${y2 - 10} L${x} ${y2} L${x + 7} ${y2 - 10}"/></g>`;

/** Scope grid: 10 x 8 divisions with a ticked centre cross (as screens/esu.js). */
function gridSvg(lanes = 1) {
  let g = '';
  for (let i = 1; i < 10; i++) g += `M${(i * W) / 10} 0 V${H} `;
  for (let j = 1; j < 8; j++) g += `M0 ${(j * H) / 8} H${W} `;
  let c = `M${W / 2} 0 V${H} `;
  const mids = lanes > 1 ? Array.from({ length: lanes }, (_, i) => { const L = lane(i, lanes); return L.y + 28 + (L.h - 32) / 2; }) : [H / 2];
  mids.forEach((m) => { c += `M0 ${m} H${W} `; for (let i = 0; i <= 50; i++) c += `M${(i * W) / 50} ${m - 3.5} V${m + 3.5} `; });
  for (let j = 0; j <= 40; j++) c += `M${W / 2 - 3.5} ${(j * H) / 40} H${W / 2 + 3.5} `;
  return `<path class="wf-grid" d="${g}"/><path class="wf-axis" d="${c}"/>`;
}

/** Label on the scope screen, positioned in viewBox units, rendered as HTML so it
 *  stays legible at every size. o: { at, hl, tone: 'cut'|'blend'|'coag'|'muted'|'note', anchor: 'start'|'middle'|'end', cls } */
export const lab = (x, y, text, o = {}) => ({ x, y, text, ...o });
const labHtml = (l) => `<span class="wf-lab wf-lab--${l.anchor || 'start'}${l.tone ? ` wf-lab--${l.tone}` : ''}${l.cls ? ` ${l.cls}` : ''}" style="left:${((l.x / W) * 100).toFixed(2)}%;top:${((l.y / H) * 100).toFixed(2)}%"${cue(l)}>${l.html || e(l.text)}</span>`;

/** Readout cell values: [{ k: 'Mode', v: 'Pure cut', at, tone }] (several values of one key cross-fade). */
function readHtml(read = []) {
  const keys = [...new Set(read.map((r) => r.k))];
  return keys.length ? `<dl class="wf-read" style="--n:${keys.length}">${keys.map((k) => `<div class="wf-read__cell"><dt>${e(k)}</dt><dd>${read.filter((r) => r.k === k).map((r) => `<span class="wf-read__v${r.tone ? ` wf-read__v--${r.tone}` : ''}"${cue(r)}>${e(r.v)}</span>`).join('')}</dd></div>`).join('')}</dl>` : '';
}

/**
 * Oscilloscope scene (the Lab's phosphor scope, as on #/esu).
 *   scope({ place: 'side' | 'main', lanes: 1, draw: () => svg, labels: [lab()...], read: [...],
 *           osd: [lab()...] (top-row status text), update(t, api, svgEl), title })
 * place 'side' = the panel of a split video step (video.layout 'split', see clip());
 * place 'main' = large scope for a narration step.
 */
export function scope({ place = 'side', lanes = 1, draw = () => '', labels = [], read = [], update, title = 'Oscilloscope', extra = '' } = {}) {
  let svgEl = null;
  return custom({
    images: [BACKDROP],
    mount(el) {
      el.classList.add('wf-scene', `wf-scene--${place}`);
      el.innerHTML = `
        <div class="wf-backdrop" aria-hidden="true"><img src="${BACKDROP}" alt="" decoding="async"></div>
        <div class="wf-scope wf-scope--${place}" aria-hidden="true">
          <div class="wf-scope__top"><span class="wf-scope__name">${e(title)}</span><span class="wf-scope__led"></span></div>
          <div class="wf-scope__screen">
            <svg class="wf-scope__svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" focusable="false">${gridSvg(lanes)}${draw()}</svg>
            <div class="wf-scope__labs">${labels.map(labHtml).join('')}</div>
            <div class="wf-scope__glass"></div>
          </div>
          ${readHtml(read)}
        </div>${extra}`;
      svgEl = el.querySelector('.wf-scope__svg');
    },
    update: update ? (t, api) => update(t, api, svgEl) : undefined,
  });
}

/**
 * Generic glass panel beside a video step (variables.js uses it for the tissue
 * table and the electrode/technique schematics).
 *   panel({ title, body: html, viewBox, svg: svgString, labels, foot })
 */
export function panel({ title = '', svg = '', viewBox = '0 0 600 400', labels = [], body = '', foot = '', cls = '' } = {}) {
  const [, , vw, vh] = viewBox.split(' ').map(Number);
  const pl = (l) => `<span class="wf-lab wf-lab--${l.anchor || 'start'}${l.tone ? ` wf-lab--${l.tone}` : ''}${l.cls ? ` ${l.cls}` : ''}" style="left:${((l.x / vw) * 100).toFixed(2)}%;top:${((l.y / vh) * 100).toFixed(2)}%"${cue(l)}>${l.html || e(l.text)}</span>`;
  return custom({
    images: [BACKDROP],
    mount(el) {
      el.classList.add('wf-scene', 'wf-scene--side');
      el.innerHTML = `
        <div class="wf-backdrop" aria-hidden="true"><img src="${BACKDROP}" alt="" decoding="async"></div>
        <div class="wf-panel ${cls}" aria-hidden="true">
          ${title ? `<p class="wf-panel__title">${e(title)}</p>` : ''}
          ${svg ? `<div class="wf-panel__fig" style="aspect-ratio:${vw} / ${vh}"><svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" focusable="false">${svg}</svg><div class="wf-panel__labs">${labels.map(pl).join('')}</div></div>` : ''}
          ${body}
          ${foot ? `<p class="wf-panel__foot">${foot}</p>` : ''}
        </div>`;
    },
  });
}

/** Video step helper: original clip in the player's split layout (clip left, scope/panel right; stacked on phones). */
export const clip = (src, dur, captions, beats = [], h = 168) => ({ src: `${src}.mp4`, w: 216, h, dur, source: `${src}.mov`, captions, beats, backdrop: BACKDROP, layout: 'split' });

/* ================================================================== glossary (1998 TERMS, verbatim) */

export const GLOSSARY = {
  esu: { code: 'E3' },
  waveform: { code: 'W1' },
  ac: { code: 'A3' },
  frequency: { code: 'F1' },
  conventional: { code: 'C11' },
  sine: { code: 'S2' },
  cutting: { code: 'C9' },
  duty: { code: 'D4' },
  coagulation: { code: 'C5' },
  voltage: { code: 'V1' },
  power: { code: 'P2' },
};

/* ================================================================== scenes */

const L3 = [lane(0, 3), lane(1, 3), lane(2, 3)];
const mid = (b) => b.y + b.h / 2;
/** Trace box inside a lane, leaving a label band at the top of the lane. */
const inner = (L, top = 28, bot = 4) => ({ ...L, y: L.y + top, h: L.h - top - bot });

// BIO1: the three ESU waveforms the clip previews, then the sine with its
// magnitude and period (frequency), as the narration recalls.
function sceneIntro() {
  const S = { x: 20, y: 40, w: W - 40, h: 320 };
  const period = (S.w / 6);
  return scope({
    lanes: 1,
    draw: () => [
      `<g${cue({ at: 'trio' })}>`,
      trace(sinePath(inner(L3[0]), { cycles: 24, amp: 0.8 }), { draw: false, sweep: 2.6 }),
      trace(burstPath(inner(L3[1]), { periods: 3, duty: 0.6, perPeriod: 8, amp: 0.85 }), { draw: false, sweep: 2.6 }),
      trace(coagPath({ ...inner(L3[2]), periods: 3, duty: 0.07, amp: 0.95, phase: 0.8 }), { draw: false, sweep: 2.6 }),
      '</g>',
      trace(sinePath(S, { cycles: 6, amp: 0.8 }), { at: 'sine', sweep: 2.4 }),
      vArrow(20 + period * 0.25, mid(S) - 128, mid(S), { at: 'mag' }),
      bracket(20 + period * 2.25, 20 + period * 3.25, 50, { at: 'freq' }),
    ].join(''),
    labels: [
      lab(26, L3[0].y + 2, 'CUT waveform', { at: 'trio', tone: 'cut' }),
      lab(26, L3[1].y + 2, 'BLEND waveform', { at: 'trio', tone: 'blend' }),
      lab(26, L3[2].y + 2, 'COAG waveform', { at: 'trio', tone: 'coag' }),
      lab(20 + period * 0.25 + 12, mid(S) - 70, 'magnitude', { at: 'mag', tone: 'note' }),
      lab(20 + period * 2.75, 16, 'one cycle (frequency)', { at: 'freq', anchor: 'middle', tone: 'note' }),
    ],
    read: [{ k: 'Signal', v: 'ESU output', at: 'trio' }, { k: 'Signal', v: 'Sine wave', at: 'sine' }],
  });
}

function sceneSine() {
  const S = { x: 20, y: 40, w: W - 40, h: 320 };
  return scope({
    draw: () => trace(sinePath(S, { cycles: 8, amp: 0.8 }), { at: 'sine' }),
    labels: [lab(30, 22, 'SINE waveform', { at: 'sine' })],
    read: [{ k: 'Basic waveform', v: 'Sine wave', at: 'sine' }],
  });
}

function sceneCut() {
  const S = { x: 20, y: 100, w: W - 40, h: 290 };
  return scope({
    draw: () => trace(sinePath(S, { cycles: 24, amp: 0.8 }), { at: 'cut' }) + bracket(24, W - 24, 84, { at: 'duty' }),
    labels: [
      lab(30, 18, 'CUT waveform', { at: 'cut', tone: 'cut' }),
      lab(W / 2, 52, 'on 100% of the time', { at: 'on', anchor: 'middle', tone: 'note' }),
    ],
    read: [{ k: 'Mode', v: 'Pure cut', at: 'cut', tone: 'cut' }, { k: 'Duty cycle', v: '100%', at: 'duty' }],
  });
}

function sceneReduce() {
  const S = { x: 20, y: 70, w: W - 40, h: 300 };
  const per = 2, duty = 0.12, ph = 0.75, pw = S.w / per;
  const on0 = S.x + (1 - ph) * pw, on1 = on0 + duty * pw, off1 = on0 + pw;
  return scope({
    draw: () => trace(sinePath(S, { cycles: 24, amp: 0.55 }), { at: 'sine', dim: true, draw: false })
      + trace(coagPath({ ...S, periods: per, duty, amp: 0.85, phase: ph }), { at: 'off' })
      + bracket(on0 - 4, on1 + 4, 330, { at: 'duty', dir: -1 }) + bracket(on1 + 8, off1 - 8, 330, { at: 'duty', dir: -1 }),
    labels: [
      lab(30, 22, 'reducing the duty cycle', { at: 'off', tone: 'coag' }),
      lab((on0 + on1) / 2, 352, 'on', { at: 'duty', anchor: 'middle', tone: 'note' }),
      lab((on1 + off1) / 2, 352, 'off', { at: 'duty', anchor: 'middle', tone: 'note' }),
    ],
    read: [{ k: 'Output', v: 'Continuous', at: 'sine' }, { k: 'Output', v: 'Turned off for brief periods', at: 'off' }],
  });
}

function sceneCoag() {
  const S = { x: 20, y: 60, w: W - 40, h: 300 };
  const per = 2, duty = 0.06, ph = 0.75, pw = S.w / per;
  const on0 = S.x + (1 - ph) * pw, on1 = on0 + duty * pw, off1 = on0 + pw;
  return scope({
    draw: () => trace(coagPath({ ...S, periods: per, duty, amp: 0.9, phase: ph }), { at: 'coag' })
      + bracket(on0 - 3, on1 + 3, 336, { at: 'on', dir: -1 }) + bracket(on1 + 8, off1 - 8, 336, { at: 'off', dir: -1 }),
    labels: [
      lab(30, 22, 'COAGULATION', { at: 'coag', tone: 'coag' }),
      lab((on0 + on1) / 2, 358, 'on 6%', { at: 'on', anchor: 'middle', tone: 'note' }),
      lab((on1 + off1) / 2, 358, 'off 94%', { at: 'off', anchor: 'middle', tone: 'note' }),
    ],
    read: [{ k: 'Mode', v: 'Coag', at: 'coag', tone: 'coag' }, { k: 'Duty cycle', v: 'as low as 6%', at: 'six' }],
  });
}

function sceneBlend() {
  const box = (L) => inner(L);
  return scope({
    lanes: 3,
    draw: () => trace(sinePath(box(L3[0]), { cycles: 24, amp: 0.8 }), { at: 'ends' })
      + trace(burstPath(box(L3[1]), { periods: 3, duty: 0.7, perPeriod: 8, amp: 0.85 }), { at: 'blend' })
      + trace(coagPath({ ...box(L3[2]), periods: 3, duty: 0.1, amp: 0.9, phase: 0.8 }), { at: 'ends' }),
    labels: [
      lab(26, L3[0].y + 2, 'CUT · 100% duty', { at: 'ends', tone: 'cut' }),
      lab(26, L3[1].y + 2, 'BLEND · 70% duty', { at: 'blend', tone: 'blend' }),
      lab(26, L3[2].y + 2, 'COAG · 10% duty', { at: 'ends', tone: 'coag' }),
    ],
    read: [{ k: 'Blend duty cycle', v: 'between 6 and 100%', at: 'range' }],
  });
}

// BIO7: same power (50 W), cut peak about 500 V vs coag peak as high as 2500 V.
// Common vertical scale: 2500 V = 0.9 of the lane half-height, so 500 V = 0.18.
function scenePeak() {
  const a = inner(lane(0, 2), 30, 4), b = inner(lane(1, 2), 30, 4);
  const yA = mid(a) - (a.h / 2) * 0.18, yB = mid(b) - (b.h / 2) * 0.9;
  return scope({
    lanes: 2,
    draw: () => trace(sinePath(a, { cycles: 24, amp: 0.18 }), { at: 'cut' }) + hline(yA, 20, W - 20, { at: 'p500', tone: 'peak' })
      + trace(coagPath({ ...b, periods: 2, duty: 0.06, amp: 0.9 }), { at: 'coag' }) + hline(yB, 20, W - 20, { at: 'p2500', tone: 'peak' }),
    labels: [
      lab(26, a.y - 26, '50 W CUT', { at: 'cut', tone: 'cut' }),
      lab(W - 26, a.y - 26, 'peak ≈ 500 V', { at: 'p500', anchor: 'end', tone: 'note' }),
      lab(26, b.y - 26, '50 W COAG', { at: 'coag', tone: 'coag' }),
      lab(W - 26, b.y - 26, 'peak 2500 V', { at: 'p2500', anchor: 'end', tone: 'note' }),
    ],
    read: [{ k: 'Power setting', v: '50 W', at: 'cut coag' }, { k: 'Peak voltage', v: 'cut ≈ 500 V', at: 'r500' }, { k: 'Peak voltage', v: 'coag up to 2500 V', at: 'p2500' }],
  });
}

// BIO8: equal average power (50 W): cut on 100 %, coag on 6 % (peaks up to 5x),
// blend 50 % duty (peak 70 % higher than cut). Scale: coag peak = 0.9 lane half-height.
function scenePower() {
  const c = 0.9 / 5;                         // cut amplitude (5 x lower than coag)
  const box = (L) => inner(L, 24, 2);
  return scope({
    lanes: 3,
    draw: () => trace(sinePath(box(L3[0]), { cycles: 24, amp: c }), { at: 'cut' })
      + trace(coagPath({ ...box(L3[1]), periods: 2, duty: 0.06, amp: 0.9 }), { at: 'coag' })
      + hline(mid(box(L3[1])) - (box(L3[1]).h / 2) * 0.9, 20, W - 20, { at: 'x5', tone: 'peak' })
      + trace(burstPath(box(L3[2]), { periods: 4, duty: 0.5, perPeriod: 6, amp: c * 1.7 }), { at: 'blend' }),
    labels: [
      lab(26, L3[0].y + 2, 'CUT · on 100%', { at: 'cut', tone: 'cut' }),
      lab(26, L3[1].y + 2, 'COAG · on 6%', { at: 'coag', tone: 'coag' }),
      lab(W - 26, L3[1].y + 2, 'peak up to 5×', { at: 'x5', anchor: 'end', tone: 'note' }),
      lab(26, L3[2].y + 2, 'BLEND · 50%', { at: 'blend', tone: 'blend' }),
      lab(W - 26, L3[2].y + 2, 'peak 70% higher', { at: 'x17', anchor: 'end', tone: 'note' }),
    ],
    read: [{ k: 'Average power', v: '50 W', at: 'cut' }, { k: 'Peak voltage', v: 'coag up to 5 × cut', at: 'x5' }],
  });
}

// BIO9: at the same power setting the waveform moves from cut towards coag and its
// peak rises (1x at 100 % duty, 1.7x at 50 %, 5x at 6 %: the ratios of BIO8).
function sceneMorph() {
  const S = { x: 20, y: 40, w: W - 40, h: 320 };
  const stops = [[1, 1], [0.5, 1.7], [0.06, 5]];          // [duty, peak relative to cut]
  const at = (u) => {                                        // u 0..1 along the progression
    const k = Math.min(1.999, Math.max(0, u * 2)), i = Math.floor(k), f = k - i;
    const [d0, p0] = stops[i], [d1, p1] = stops[i + 1];
    return { duty: Math.exp(Math.log(d0) + (Math.log(d1) - Math.log(d0)) * f), peak: Math.exp(Math.log(p0) + (Math.log(p1) - Math.log(p0)) * f) };
  };
  const pathFor = (u) => {
    const { duty, peak } = at(u), amp = 0.18 * peak;
    if (duty > 0.97) return sinePath(S, { cycles: 24, amp });
    if (duty > 0.2) return burstPath(S, { periods: 3, duty, perPeriod: 8, amp });
    return coagPath({ ...S, periods: 2, duty, amp });
  };
  let last = -1;
  return scope({
    draw: () => trace(pathFor(0), { draw: false, cls: 'wf-morph' }) + `<path class="wf-mark wf-mark--peak" data-k="peakline" d="M20 ${mid(S) - 160 * 0.18} H${W - 20}"/>`,
    labels: [
      lab(26, 14, 'same power setting', { tone: 'note' }),
      lab(W - 26, 366, 'peak voltage increases', { at: 'peak', anchor: 'end', tone: 'coag' }),
    ],
    read: [{ k: 'Coagulation', v: 'increases', at: 'coag' }, { k: 'Peak voltage', v: 'increases', at: 'peak' }],
    update(t, api, svgEl) {
      if (!svgEl) return;
      let u = Math.min(1, Math.max(0, (t - 1.2) / 6.2));
      if (api.reduced) u = u < 0.33 ? 0 : u < 0.8 ? 0.5 : 1;
      const q = Math.round(u * 60) / 60;
      if (q === last) return;
      last = q;
      const d = pathFor(q);
      svgEl.querySelectorAll('.wf-tr path').forEach((p) => p.setAttribute('d', d));
      const y = mid(S) - 160 * 0.18 * at(q).peak;
      svgEl.querySelector('[data-k=peakline]').setAttribute('d', `M20 ${y.toFixed(1)} H${W - 20}`);
    },
  });
}

// BIO9B: crest factor = peak voltage / average voltage. The average line is the
// true mean (rectified) of the drawn coag trace, so the picture is honest.
function sceneCrest() {
  const S = { x: 20, y: 40, w: W - 40, h: 320 };
  const opts = { ...S, periods: 2, duty: 0.06, amp: 0.85, phase: 0.85, ring: 2, decay: 1.5 };
  // mean |v| of the drawn waveform (same formula as coagPath), in viewBox units
  let sum = 0; const N = 4000;
  for (let i = 0; i < N; i++) { const p = (((i / N) * opts.periods + opts.phase) % 1); if (p < opts.duty) { const s = p / opts.duty; sum += Math.abs(Math.max(-1, Math.min(1, 1.15 * Math.sin(2 * Math.PI * opts.ring * s) * Math.exp(-opts.decay * s)))); } }
  const A = (S.h / 2) * opts.amp, yPeak = mid(S) - A, yAvg = mid(S) - A * (sum / N);
  return scope({
    place: 'main',
    draw: () => trace(coagPath(opts), { at: 'crest' }) + hline(yPeak, 20, W - 20, { at: 'peak', tone: 'peak' }) + hline(yAvg, 20, W - 20, { at: 'avg', tone: 'avg' }),
    labels: [
      lab(30, 22, 'COAG waveform', { at: 'crest', tone: 'coag' }),
      lab(W - 26, yPeak - 16, 'peak voltage', { at: 'peak', anchor: 'end', tone: 'note' }),
      lab(W - 26, yAvg - 18, 'average voltage', { at: 'avg', anchor: 'end', tone: 'note' }),
    ],
    extra: `<div class="wf-eq" data-at="formula"><p class="wf-eq__k">Crest Factor</p><p class="wf-eq__f"><span>Crest<br>Factor</span><span class="wf-eq__eq">=</span><span class="wf-eq__frac"><span>Peak Voltage</span><span>Average Voltage</span></span></p><p class="wf-eq__n" data-at="clin">Clinically, the higher the crest factor the greater the coagulation of the waveform.</p></div>`,
  });
}

/* ================================================================== clips & steps */

const clips = {
  // BIO9B member 70 "Bio-3" (14.941 s). Captions proofread against the notebook page.
  crest: { snd: '325f5c6554494f48.wav', dur: 14.941, movie: 'BIO9B', label: 'Bio-3',
    cues: [[0.42, 5.4, 'Another term used to describe these coagulation waveforms is crest factor.'],
      [5.5, 9.4, 'It is defined as the ratio of the peak voltage to the average voltage.'],
      [9.5, 14.9, 'Clinically, the higher the crest factor, the greater the coagulation effect.']],
    beats: [[0.4, 'crest'], [6.4, 'formula'], [7.43, 'peak'], [8.6, 'avg'], [9.5, 'clin']] },
};

const steps = [
  {
    id: 'esu', movie: 'BIO1', title: 'ESU waveforms', heading: 'The Electrosurgical Unit (ESU)',
    video: clip('BIO1', 15.233, [
      [0.0, 5.9, 'An electrosurgical unit modifies its effect on tissue'],
      [5.99, 9.7, 'by changing the characteristics of its waveform.'],
      [10.0, 15.2, 'We previously discussed alternating current in terms of magnitude and frequency.'],
    ], [[0, 'trio', 9.9], [10.0, 'sine'], [13.18, 'mag'], [14.56, 'freq']]),
    scene: sceneIntro(),
    slide: [
      { text: '[[ESU|esu]] [[WAVEFORMS|waveform]] in [[conventional electrosurgery|conventional]]' },
      { text: 'An [[electrosurgical unit|esu]] modifies its effect on tissue by changing the characteristics of its [[waveform|waveform]].' },
      { text: 'We previously discussed [[alternating current|ac]] in terms of magnitude and [[frequency|frequency]].' },
    ],
    alt: 'Original 1998 clip of the ESU waveforms on an oscilloscope. Beside it, a redrawn scope shows the cut, blend and coag waveforms, then a sine wave with its magnitude and one cycle marked.',
  },
  {
    id: 'sine', movie: 'BIO2', title: 'The sine waveform', heading: 'The Sine Waveform',
    video: clip('BIO2', 12.567, [
      [0.0, 6.2, 'The basic waveform in electrosurgery is the sine wave pattern.'],
      [6.5, 10.2, 'However, by modifying the shape and behavior of this pattern,'],
      [10.22, 12.5, 'we can change the resulting effect on tissue.'],
    ], [[0.4, 'sine']]),
    scene: sceneSine(),
    slide: [{ text: 'The [[SINE|sine]] [[waveform|waveform]]' }],
    alt: 'Original 1998 clip of a sine wave on the oscilloscope, with a redrawn sine wave oscillating symmetrically about zero.',
  },
  {
    id: 'cut', movie: 'BIO3', title: 'Pure cutting: 100% duty cycle', heading: 'Pure Cutting',
    video: clip('BIO3', 30.933, [
      [0.0, 5.2, 'A common electrosurgical tissue effect is called pure cutting.'],
      [6.0, 11.1, 'Its corresponding waveform is the continuous sinusoidal pattern we are familiar with.'],
      [11.24, 14.5, 'The physiological effect of this pure cutting waveform'],
      [14.56, 18.2, 'is a clean cut with virtually no hemostatic effect.'],
      [18.38, 22.7, 'When this sine wave pattern is uninterrupted, as in this pure cutting mode,'],
      [22.79, 26.9, 'the waveform is said to have a 100% duty cycle.'],
      [27.12, 30.6, 'This is because the waveform is on 100% of the time.'],
    ], [[0.5, 'cut'], [25.44, 'duty'], [28.88, 'on']]),
    scene: sceneCut(),
    slide: [
      { text: 'PURE CUTTING using a continuous sinusoidal waveform' },
      { text: 'When this [[sine wave|sine]] pattern is uninterrupted as in pure [[cutting|cutting]], the [[waveform|waveform]] is said to have a 100% [[duty cycle|duty]].', at: 'duty on' },
      { text: 'This is because the [[waveform|waveform]] is on 100% of the time.', at: 'on' },
    ],
    alt: 'Original 1998 clip: a pure cut through tissue and the continuous sine wave. The redrawn scope shows the uninterrupted sine wave, on 100% of the time: a 100% duty cycle.',
  },
  {
    id: 'reduce', movie: 'BIO4', title: 'Reducing the duty cycle', heading: 'Reducing the Duty Cycle',
    video: clip('BIO4', 25.567, [
      [0.0, 3.3, 'For effects other than that of pure cutting,'],
      [3.36, 7.0, 'most conventional electrosurgery units generate a waveform'],
      [7.06, 9.8, 'that is turned off for brief periods of time.'],
      [9.84, 12.7, 'That is, the duty cycle of the waveform is reduced.'],
      [12.7, 16.9, 'It is important to note that some constant-voltage electrosurgical units'],
      [16.96, 21.1, 'do not require this pulsing of the waveform to produce a coagulation effect.'],
      [21.2, 25.5, 'Constant-voltage units will be covered later in this section.'],
    ], [[0, 'sine', 7.6], [7.6, 'off'], [10.54, 'duty'], [12.7, 'note']]),
    scene: sceneReduce(),
    slide: [
      { text: 'reducing the [[duty cycle|duty]]: adding a [[COAGULATION|coagulation]] effect' },
      { text: 'It is important to note that some constant-[[voltage|voltage]] [[electrosurgical units|esu]] do not require this pulsing of the [[waveform|waveform]] to produce a [[coagulation|coagulation]] effect.', at: 'note' },
    ],
    alt: 'Original 1998 clip: the waveform is switched on and off. The redrawn scope shows the continuous sine giving way to short bursts, with the on and off periods marked.',
  },
  {
    id: 'coag', movie: 'BIO5', title: 'Coagulation: 6% duty cycle', heading: 'Coagulation Effect',
    video: clip('BIO5', 31.867, [
      [0.0, 4.2, 'Coagulation is an electrosurgical technique'],
      [4.28, 7.4, 'where a hemostatic effect is produced on a vessel or tissue mass.'],
      [7.4, 9.9, 'In general terms, a coagulation effect'],
      [10.0, 13.8, 'is caused by decreasing the duty cycle of the waveform.'],
      [14.0, 18.2, 'When an electrosurgical unit is set for coagulation mode,'],
      [18.27, 20.9, 'the duty cycle may be as low as 6%.'],
      [21.0, 24.6, 'Short bursts of current are delivered 6% of the time'],
      [24.64, 28.6, 'and are off for 94% of the time.'],
      [28.67, 31.8, 'The effect is deep coagulation with little ability to cut.'],
    ], [[0.5, 'coag'], [20.3, 'six'], [23.6, 'on'], [25.62, 'off'], [28.67, 'effect']]),
    scene: sceneCoag(),
    slide: [
      { text: '[[COAGULATION|coagulation]] effect' },
      { text: 'For 6% [[duty cycle|duty]]:', at: 'six' },
      { text: '- good haemostatic effect', at: 'effect' },
      { text: '- poor [[cutting|cutting]] ability', at: 'effect' },
    ],
    alt: 'Original 1998 clip: a ball electrode coagulating tissue and the coag waveform. The redrawn scope shows short damped bursts on 6% of the time and off 94% of the time.',
  },
  {
    id: 'blend', movie: 'BIO6', title: 'Blend', heading: 'Blend Effect',
    video: clip('BIO6', 21.2, [
      [0.0, 4.9, 'However, most electrosurgical units, like the one shown,'],
      [5.0, 9.7, 'have the ability to blend the cutting and coagulation effects together.'],
      [9.84, 13.5, 'This waveform mode reduces bleeding while cutting.'],
      [13.66, 17.9, 'In this case, the duty cycle lies between 6 and 100%,'],
      [18.02, 21.1, 'depending on the level of cutting or coagulation desired.'],
    ], [[0.3, 'ends'], [6.29, 'blend'], [15.0, 'range']]),
    scene: sceneBlend(),
    slide: [
      { text: 'BLEND EFFECT' },
      { text: 'The blending of [[cutting|cutting]] and [[coagulation|coagulation]] effects.' },
      { text: '[[Coagulation|coagulation]] effect increases and [[cutting|cutting]] effect decreases as [[duty cycle|duty]] is decreased.', at: 'range' },
    ],
    alt: 'Original 1998 clip comparing the cut, coag and blend waveforms. The redrawn scope stacks the continuous cut sine (100% duty), the interrupted blend bursts (70% duty) and the coag bursts (10% duty).',
  },
  {
    id: 'peak', movie: 'BIO7', title: 'Peak voltage', heading: 'Peak Voltage',
    video: clip('BIO7', 25.0, [
      [0.0, 4.95, 'The implications of this are significant in terms of patient safety and current delivery.'],
      [5.0, 9.9, 'Consider the case where a pure cutting waveform is used at 50 watts of average power.'],
      [10.0, 13.9, 'The peak voltage would be in the range of 500 volts.'],
      [14.0, 17.9, 'If, in turn, the coagulation mode were chosen'],
      [18.0, 21.95, 'and the power kept at 50 watts, the peak voltage would have to be much higher,'],
      [22.02, 25.0, 'as high as 2500 volts.'],
    ], [[5.0, 'cut'], [12.78, 'p500'], [12.78, 'r500', 22.84], [15.49, 'coag'], [22.84, 'p2500']]),
    scene: scenePeak(),
    slide: [
      { text: 'PEAK [[VOLTAGE|voltage]] differs between [[CUT|cutting]] and [[COAG|coagulation]] for the same [[power|power]] setting.' },
      { text: 'The [[coagulation|coagulation]] effect increases as the peak [[voltage|voltage]] increases.', at: 'p2500' },
    ],
    alt: 'Original 1998 clip of a 50 W cut waveform and a 50 W coag waveform. The redrawn scope draws both on one voltage scale: the cut sine peaks at about 500 V, the coag bursts as high as 2500 V.',
  },
  {
    id: 'power', movie: 'BIO8', title: 'Power and peak voltage', heading: 'Power and Peak Voltage',
    video: clip('BIO8', 48.533, [
      [0.0, 4.6, 'Why is this?'],
      [5.92, 9.6, 'In order to maintain the same average power level of 50 watts,'],
      [9.68, 13.2, 'the coagulation peak voltages must increase.'],
      [13.3, 16.3, 'Since the current is off 94% of the time,'],
      [16.35, 21.7, 'a much higher voltage is needed over the other 6% of time.'],
      [21.77, 26.6, 'Peak voltages can be as much as 5 times higher in coagulation than in pure cutting.'],
      [26.72, 31.9, 'For the blended waveform, the peak voltage does not change as dramatically,'],
      [32.02, 35.0, 'but still increases compared to cutting.'],
      [35.11, 39.3, 'A 50% duty cycle in the blended mode could have a peak voltage'],
      [39.33, 42.9, 'that is 70% higher than that of the pure cutting voltage.'],
    ], [[0.3, 'cut'], [9.82, 'coag'], [23.19, 'x5'], [27.51, 'blend'], [39.47, 'x17']]),
    scene: scenePower(),
    slide: [{ text: '[[POWER|power]] and PEAK [[VOLTAGE|voltage]]' }],
    alt: 'Original 1998 clip of cut, coag and blend waveforms at 50 W. The redrawn scope stacks them at the same average power: cut on 100% of the time, coag on 6% with peaks up to five times higher, blend at 50% duty with a peak about 70% higher than cut.',
  },
  {
    id: 'therefore', movie: 'BIO9', title: 'Coagulation and peak voltage', heading: 'Coagulation and Peak Voltage',
    video: { ...clip('BIO9', 10.567, [
      [0.77, 4.2, 'Therefore, as the coagulation effect increases,'],
      [4.25, 7.9, 'the peak voltage of the waveform increases for the same power setting.'],
    ], [[1.38, 'coag'], [4.28, 'peak']], 160) },
    scene: sceneMorph(),
    slide: [
      { text: '[[coagulation|coagulation]] increases' },
      { text: 'therefore', at: 'peak' },
      { text: 'peak [[voltage|voltage]] increases', at: 'peak' },
    ],
    alt: 'Original 1998 clip: at the same power setting the waveform changes from cut to coag. The redrawn trace morphs from a continuous sine to short bursts while its peak rises.',
  },
  {
    id: 'crest', movie: 'BIO9B', title: 'Crest factor', heading: 'Crest Factor',
    clips: ['crest'],
    scene: sceneCrest(),
    slide: [
      { text: 'Another term used to describe these [[coagulation|coagulation]] [[waveforms|waveform]] is the Crest Factor. It is defined as the ratio of the peak [[voltage|voltage]] to the average [[voltage|voltage]].' },
      { text: 'Clinically, the higher the crest factor the greater the [[coagulation|coagulation]] of the [[waveform|waveform]].', at: 'clin' },
      { text: 'Crest Factor = Peak Voltage / Average Voltage', formula: true, at: 'formula' },
    ],
    alt: 'A coagulation waveform on the oscilloscope with its peak voltage and its average voltage marked, and the formula: crest factor equals peak voltage divided by average voltage.',
  },
];

export default {
  id: 'waveforms',
  progressId: 'lab.esu.waveforms',
  cover: 'img/area_biomed.jpg',
  css: new URL('./waveforms.css', import.meta.url).href,
  glossary: GLOSSARY,
  clips,
  steps,
};
