// Scene toolkit for lesson steps (screens/lesson.js). Styles: styles/scenes.css
// (classes .sc-*), injected by the lesson player.
//
// A scene is a plain object { mount(el, api), update?(t, api), destroy?() }.
// The player mounts it into a 16:9 layer of the stage when its step starts and
// calls update() on every animation frame while narration/video plays.
//   api = { t, beats:Set<string>, step, lesson, ctx, stage, frame, layer,
//           reduced:boolean, asset(hash), video(name), icon(name, opts) }
//
// CUES. Narration time drives beats (lesson clips' `beats: [[t, name, off?]]`).
// While a beat is active the player sets `is-<name>` on the stage and, for any
// element inside the stage or the slide panel:
//   [data-at="name"]  gets .is-shown  (hidden until then: reveal on cue)
//   [data-hl="name"]  gets .is-on     (highlight on cue)
// Names may be space-separated lists (data-at="a b" = shown during a OR b).
// Every builder below accepts `at` / `hl` options that set these attributes.
// LIFECYCLE. The player may mount a scene object again (the learner returns to
// a step) while the previous mount is still cross-fading out. It flushes the
// pending destroy first and passes the mount element: destroy(el). Builders
// here keep their state per element (destroy(el) cleans that mount only;
// destroy() with no argument cleans every mount, as older callers expect).
// Custom scenes: keep per-mount state keyed by `el` the same way.
// Scene objects also expose `kind` and, for tools/modern_check.mjs, `assets`
// (../assets hashes), `images` (img/ paths) and `parts` (nested scenes).
// Coordinates: photo/callout positions are percentages of the stage (0-100);
// SVG builders use their own viewBox (default 960 x 540, i.e. 16:9).

import { esc } from './util.js';

const attrs = ({ at, hl, cls } = {}) => `${at ? ` data-at="${esc(at)}"` : ''}${hl ? ` data-hl="${esc(hl)}"` : ''}${cls ? ` class="${esc(cls)}"` : ''}`;
const cueAttrs = (o = {}) => `${o.at ? ` data-at="${esc(o.at)}"` : ''}${o.hl ? ` data-hl="${esc(o.hl)}"` : ''}`;
const html = (el, s) => { el.innerHTML = s; return el; };

/* ------------------------------------------------------------------ waveforms */

/**
 * SVG path data for a waveform inside the box (x, y, w, h); the midline is y + h/2.
 *   type: 'sine' | 'burst' (interrupted sine, `duty` 0..1 of each period on, default .25)
 *         | 'damped' (exponentially decaying ringing bursts, `decay` per cycle;
 *           `duty` 0..1 of each period ringing, default 1)
 *         | 'square' | 'dc'
 *   cycles: number of carrier cycles across w (sine/square), or of bursts (burst/damped)
 *   carrier: carrier cycles per burst (burst: within the on-time; damped: per period), default 6
 *   amp: 0..1 of h/2 (default .9)
 */
export function wavePath(type = 'sine', { x = 0, y = 0, w = 400, h = 120, cycles = 4, duty, decay = 0.6, carrier = 6, amp = 0.9, phase = 0, samples } = {}) {
  const mid = y + h / 2, A = (h / 2) * amp;
  // duty: burst default .25; damped default 1 (ringing fills the period); a
  // damped duty < 1 rings for that fraction of each period, then is silent.
  duty ??= type === 'damped' ? 1 : 0.25;
  const N = samples || Math.max(200, Math.round(w * 1.5));
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;                 // 0..1 across the box
    let v = 0;
    if (type === 'sine') v = Math.sin(2 * Math.PI * (u * cycles + phase));
    else if (type === 'square') v = Math.sin(2 * Math.PI * (u * cycles + phase)) >= 0 ? 1 : -1;
    else if (type === 'dc') v = 1;
    else {
      const p = (u * cycles + phase) % 1;   // position inside one burst period
      if (type === 'burst') v = p < duty ? Math.sin(2 * Math.PI * (p / duty) * carrier) : 0;
      else if (type === 'damped') v = p < duty ? Math.sin(2 * Math.PI * (p / duty) * carrier) * Math.pow(decay, (p / duty) * carrier) : 0;
    }
    pts.push(`${(x + u * w).toFixed(1)},${(mid - v * A).toFixed(1)}`);
  }
  return `M${pts.join(' L')}`;
}

/* ------------------------------------------------------------------ SVG helpers */

/** Drawing helpers passed to diagram()/interactive() draw functions. All
 *  return SVG strings; `o` options include { at, hl, cls } cue attributes. */
export const svg = {
  /** Plain conductor / line. */
  wire: (d, o = {}) => `<path class="sc-wire ${o.cls || ''}" d="${d}"${cueAttrs(o)}/>`,
  /** Animated current along a path (dots move in path direction). o.speed (s per cycle), o.color. */
  flow: (d, o = {}) => `<path class="sc-flow ${o.cls || ''}" d="${d}" style="${o.speed ? `--sc-flow-dur:${o.speed}s;` : ''}${o.color ? `--sc-flow:${o.color};` : ''}"${cueAttrs(o)}/>`,
  /** Text label. o.anchor ('start'|'middle'|'end'), o.size (px in viewBox units), o.tone ('muted'|'accent'|'cut'|'coag'). */
  label: (x, y, text, o = {}) => `<text class="sc-label ${o.tone ? `sc-label--${o.tone}` : ''} ${o.cls || ''}" x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" style="${o.size ? `font-size:${o.size}px` : ''}"${o.html ? ' data-html' : ''}${cueAttrs(o)}>${esc(text)}</text>`,
  /** Arrow from (x1,y1) to (x2,y2). */
  arrow: (x1, y1, x2, y2, o = {}) => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = o.head || 12;
    const p1 = [x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45)], p2 = [x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45)];
    return `<g class="sc-arrow ${o.cls || ''}"${cueAttrs(o)}><path d="M${x1} ${y1} L${x2} ${y2}"/><path class="sc-arrow__head" d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${x2} ${y2} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}"/></g>`;
  },
  /** Rounded box, optional centred label. */
  box: (x, y, w, h, o = {}) => `<g class="sc-box ${o.cls || ''}"${cueAttrs(o)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 14}"/>${o.label ? `<text class="sc-label" x="${x + w / 2}" y="${y + h / 2 + 7}" text-anchor="middle">${esc(o.label)}</text>` : ''}</g>`,
  /** Glow ring around a region; give it `hl` (or `at`) so it lights on cue. */
  highlight: (x, y, w, h, o = {}) => `<rect class="sc-hlring ${o.cls || ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 12}"${cueAttrs({ hl: o.hl ?? o.at, at: o.hl ? o.at : undefined })}/>`,
  /** Waveform trace (see wavePath). o.tone: 'cut'|'coag'|'blend'|'accent'. */
  wave: (type, o = {}) => `<path class="sc-wave ${o.tone ? `sc-wave--${o.tone}` : ''} ${o.cls || ''}" d="${wavePath(type, o)}"${cueAttrs(o)}/>`,
  /** Graph axes with optional labels and ticks: { x, y, w, h, xLabel, yLabel, xTicks:[[pos0..1,label]], yTicks, mid:true (x axis through the middle) }.
   *  html: true renders tick and axis labels as HTML text over the SVG (see diagram():
   *  they keep a legible minimum size on phones instead of shrinking with the drawing). */
  axes: (o = {}) => {
    const { x = 80, y = 60, w = 800, h = 400, xLabel = '', yLabel = '', xTicks = [], yTicks = [], mid = false } = o;
    const ax = mid ? y + h / 2 : y + h;
    const t = (list, fn) => list.map(fn).join('');
    const H = o.html ? ' data-html' : '';
    return `<g class="sc-axes ${o.cls || ''}"${cueAttrs(o)}>
      <path d="M${x} ${y} L${x} ${y + h} M${x} ${ax} L${x + w} ${ax}"/>
      ${t(xTicks, ([p, l]) => `<path d="M${x + p * w} ${ax - 5} L${x + p * w} ${ax + 5}"/><text class="sc-tick" x="${x + p * w}" y="${ax + 24}" text-anchor="middle"${H}>${esc(l)}</text>`)}
      ${t(yTicks, ([p, l]) => `<path d="M${x - 5} ${y + h - p * h} L${x + 5} ${y + h - p * h}"/><text class="sc-tick" x="${x - 12}" y="${y + h - p * h + 5}" text-anchor="end"${H}>${esc(l)}</text>`)}
      ${xLabel ? `<text class="sc-axlabel" x="${x + w}" y="${ax + (mid ? -12 : 48)}" text-anchor="end"${H}>${esc(xLabel)}</text>` : ''}
      ${yLabel ? `<text class="sc-axlabel" x="${x + 10}" y="${y - 14}" text-anchor="start"${H}>${esc(yLabel)}</text>` : ''}
    </g>`;
  },
  /** Circuit components at (x, y) = centre. kind: 'source' (AC), 'resistor', 'capacitor', 'switch', 'ground', 'lamp'.
   *  o.rotate (deg), o.size (scale, default 1), o.label. */
  component: (kind, x, y, o = {}) => {
    const s = o.size || 1;
    const body = {
      source: `<circle r="34"/><path class="sc-comp__sine" d="M-22 0 C-14 -20 -6 -20 0 0 S14 20 22 0"/>`,
      resistor: `<path d="M-48 0 H-30 L-24 -14 L-12 14 L0 -14 L12 14 L24 -14 L30 0 H48"/>`,
      capacitor: `<path d="M-48 0 H-8 M8 0 H48 M-8 -26 V26 M8 -26 V26"/>`,
      switch: `<path d="M-48 0 H-20 M20 0 H48"/><circle cx="-20" r="4"/><circle cx="20" r="4"/><path class="sc-comp__lever" d="M-20 0 L16 -22"/>`,
      ground: `<path d="M0 -24 V0 M-22 0 H22 M-14 9 H14 M-6 18 H6"/>`,
      lamp: `<circle r="22"/><path d="M-15 -15 L15 15 M15 -15 L-15 15"/>`,
    }[kind] || '';
    return `<g class="sc-comp sc-comp--${kind} ${o.cls || ''}" transform="translate(${x} ${y}) rotate(${o.rotate || 0}) scale(${s})"${cueAttrs(o)}>${body}${o.label ? `<text class="sc-label" y="${kind === 'source' ? 62 : 44}" text-anchor="middle" transform="rotate(${-(o.rotate || 0)})">${esc(o.label)}</text>` : ''}</g>`;
  },
  /** Group with cue attributes. */
  g: (inner, o = {}) => `<g${attrs(o)}>${inner}</g>`,
};

/* ------------------------------------------------------------------ builders */

/**
 * Photo scene: a generated image (img/<slug>_*.jpg) with a slow pan/zoom,
 * callout labels and highlight boxes positioned in % of the stage.
 *   photo({ src, alt, motion: 'push'|'pull'|'pan-left'|'pan-right'|'none', focus: [x, y],
 *           labels: [{ x, y, text, side: 'left'|'right', at }],
 *           boxes: [{ x, y, w, h, at|hl }], dim: 0..1 })
 */
export function photo({ src, alt = '', motion = 'push', focus = [50, 50], labels = [], boxes = [], dim = 0, fit = 'cover' } = {}) {
  return {
    kind: 'photo', images: [src],
    mount(el) {
      el.classList.add('sc-photo');
      html(el, `
        <div class="sc-photo__img sc-motion--${motion}" style="--fx:${focus[0]}%;--fy:${focus[1]}%"><img src="${esc(src)}" alt="${esc(alt)}" decoding="async" style="object-fit:${fit}"></div>
        ${dim ? `<div class="sc-photo__dim" style="opacity:${dim}"></div>` : ''}
        ${boxes.map((b) => `<span class="sc-box-pct" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%"${cueAttrs(b)}></span>`).join('')}
        ${labels.map((l) => callout(l)).join('')}`);
    },
  };
}

/** One callout label (dot + leader + chip) at x/y % of the stage. */
export const callout = ({ x, y, text, side = 'right', at, hl }) =>
  `<span class="sc-callout sc-callout--${side}" style="left:${x}%;top:${y}%"${cueAttrs({ at, hl })}><span class="sc-callout__dot"></span><span class="sc-callout__line"></span><span class="sc-callout__chip">${esc(text)}</span></span>`;

/**
 * SVG diagram scene. draw(h) returns SVG markup; h = the `svg` helpers above.
 *   diagram({ viewBox: '0 0 960 540', draw: (h) => h.wire(...) + h.flow(...), title })
 * For time-driven drawing also pass update(t, api, svgEl).
 */
export function diagram({ viewBox = '0 0 960 540', draw = () => '', update, defs = '', labelScale = 1 } = {}) {
  const mounts = new Map();   // el -> { svgEl, off }
  const [, , vbw = 960, vbh = 540] = String(viewBox).split(/[\s,]+/).map(Number);
  // labelScale: multiplies the default sizes of .sc-label/.sc-tick/.sc-axlabel
  // (sizes are viewBox units). 'auto' keeps on-screen label size constant for a
  // zoomed viewBox (e.g. '0 0 480 270' -> labels drawn at 0.5).
  const ls = labelScale === 'auto' ? vbw / 960 : Number(labelScale) || 1;
  const last = () => [...mounts.values()].pop()?.svgEl || null;
  return {
    kind: 'diagram',
    mount(el) {
      el.classList.add('sc-diagram');
      html(el, `<svg class="sc-svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"${ls !== 1 ? ` style="--sc-ls:${ls}"` : ''}><defs>${defs}</defs>${draw(svg)}</svg>`);
      const svgEl = el.firstElementChild;
      mounts.set(el, { svgEl, off: htmlLabels(el, svgEl, vbw, vbh) });
    },
    update: update ? (t, api) => update(t, api, last()) : undefined,
    destroy(el) { for (const [k, m] of [...mounts]) if (!el || k === el) { m.off?.(); mounts.delete(k); } },
  };
}

/** SVG <text data-html> -> HTML labels positioned over the drawing (same
 *  viewBox coordinates, letterboxed like preserveAspectRatio meet). Their font
 *  size follows the drawing but never drops below a legible minimum
 *  (--sc-html-min, 12 px). Cue attributes and classes are carried over. */
function htmlLabels(el, svgEl, vbw, vbh) {
  const texts = [...svgEl.querySelectorAll('text[data-html]')];
  if (!texts.length) return null;
  const box = document.createElement('div');
  box.className = 'sc-hlabels';
  box.setAttribute('aria-hidden', 'true');
  const items = texts.map((t) => {
    const s = document.createElement('span');
    const anchor = t.getAttribute('text-anchor') || 'start';
    s.className = `sc-hlabel sc-hlabel--${anchor} ${t.getAttribute('class') || ''}`;
    for (const a of ['data-at', 'data-hl']) if (t.hasAttribute(a)) s.setAttribute(a, t.getAttribute(a));
    s.textContent = t.textContent;
    s.style.left = `${(+t.getAttribute('x') / vbw) * 100}%`;
    s.style.top = `${(+t.getAttribute('y') / vbh) * 100}%`;
    const fs = parseFloat(t.style.fontSize) || parseFloat(getComputedStyle(t).fontSize) || 16;
    s.dataset.fs = fs;
    t.setAttribute('visibility', 'hidden');
    t.removeAttribute('data-at'); t.removeAttribute('data-hl');
    box.append(s);
    return s;
  });
  el.append(box);
  const fit = () => {
    const W = el.clientWidth, H = el.clientHeight;
    if (!W || !H) return;
    const k = Math.min(W / vbw, H / vbh);
    const w = vbw * k, h = vbh * k;
    Object.assign(box.style, { left: `${(W - w) / 2}px`, top: `${(H - h) / 2}px`, width: `${w}px`, height: `${h}px` });
    items.forEach((s) => s.style.setProperty('--fs', `${(+s.dataset.fs * k).toFixed(2)}px`));
  };
  const ro = new ResizeObserver(fit); ro.observe(el); fit();
  return () => ro.disconnect();
}

/**
 * Formula / equation cards revealed on cue.
 *   equations({ items: [{ k: 'Power', f: 'P = V × I', n: 'voltage × current', at, hl }], place: 'right'|'center'|'left', over: scene })
 * `f` is trusted HTML (use <sup>, <sub>, <i>). `over` draws the cards over another scene.
 */
export function equations({ items = [], place = 'right', over } = {}) {
  return overlay(over, (el) => {
    el.insertAdjacentHTML('beforeend', `<div class="sc-cards sc-cards--${place}">${items.map((c) => `
      <div class="sc-card"${cueAttrs(c)}>${c.k ? `<span class="sc-card__k">${esc(c.k)}</span>` : ''}<span class="sc-card__f">${c.f}</span>${c.n ? `<span class="sc-card__n">${esc(c.n)}</span>` : ''}</div>`).join('')}</div>`);
  });
}

/**
 * Key points revealed on cue (a dark glass panel).
 *   bullets({ title, items: [{ text, at }], place: 'left'|'right'|'center', over: scene })
 */
export function bullets({ title = '', items = [], place = 'left', over } = {}) {
  return overlay(over, (el) => {
    el.insertAdjacentHTML('beforeend', `<div class="sc-points sc-points--${place}">${title ? `<p class="sc-points__title">${esc(title)}</p>` : ''}<ul role="list">${items.map((b) => `<li${cueAttrs(b)}>${esc(b.text)}</li>`).join('')}</ul></div>`);
  });
}

/**
 * Side-by-side comparison. Each side: { title, scene } or { title, img, alt } or { title, html }.
 *   compare({ left, right, at })  (side objects may carry their own `at`/`hl`)
 */
export function compare({ left = {}, right = {} } = {}) {
  const sides = [left, right];
  const mounts = new Map();   // el -> [[scene, hostEl]]
  return {
    kind: 'compare', images: sides.map((s) => s.img).filter(Boolean), parts: sides.map((s) => s.scene).filter(Boolean),
    mount(el, api) {
      el.classList.add('sc-compare');
      html(el, sides.map((s, i) => `<figure class="sc-compare__side"${cueAttrs(s)}><div class="sc-compare__body" data-side="${i}">${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.alt || '')}" decoding="async">` : s.html || ''}${s.scene ? '<div class="sc-compare__scene"></div>' : ''}</div>${s.title ? `<figcaption class="sc-compare__title">${esc(s.title)}</figcaption>` : ''}</figure>`).join(''));
      // Sub-scenes mount into their own absolutely positioned host, so a scene
      // that positions its element (figure, diagram...) cannot collapse the panel.
      const subs = [];
      sides.forEach((s, i) => { if (s.scene) { const b = el.querySelector(`[data-side="${i}"] .sc-compare__scene`); s.scene.mount(b, api); subs.push([s.scene, b]); } });
      mounts.set(el, subs);
    },
    update(t, api) { sides.forEach((s) => s.scene?.update?.(t, api)); },
    destroy(el) { for (const [k, subs] of [...mounts]) if (!el || k === el) { subs.forEach(([s, b]) => s.destroy?.(b)); mounts.delete(k); } },
  };
}

/**
 * An ORIGINAL 1998 figure/photo (a bitmap member, ../assets/<hash>), framed and
 * labelled as such, upscaled tastefully (never past `max`, default 3x; smooth
 * resampling for photos, `pixelated: true` for 1-bit line art).
 *   figure({ img: 'abcd.png', w: 240, h: 161, alt, caption, max, pixelated, at })
 */
// `img` is a 1998 bitmap hash (../assets) or a path inside web/modern (img/...).
const isPath = (p) => /[/]/.test(String(p || ''));
const figSrc = (api, p) => (isPath(p) ? p : api.asset(p));

function fitFigure(el, fr, w, h, max) {
  const fit = () => {
    const s = Math.max(0.2, Math.min(max, (el.clientWidth * 0.86) / w, Math.min(el.clientHeight * 0.78, el.clientHeight - 70) / h));
    fr.style.setProperty('--w', `${Math.round(w * s)}px`); fr.style.setProperty('--h', `${Math.round(h * s)}px`);
  };
  const ro = new ResizeObserver(fit); ro.observe(el); fit();
  return ro;
}

export function figure({ img, w, h, alt = '', caption = 'Original 1998 figure', max = 3, pixelated = false, at, hl } = {}) {
  const mounts = new Map();   // el -> ResizeObserver
  return {
    kind: 'figure', assets: isPath(img) ? [] : [img], images: isPath(img) ? [img] : [],
    mount(el, api) {
      el.classList.add('sc-figure');
      html(el, `<figure class="sc-figure__frame${pixelated ? ' is-pixelated' : ''}"${cueAttrs({ at, hl })}><img src="${esc(figSrc(api, img))}" width="${w}" height="${h}" alt="${esc(alt)}" decoding="async"><figcaption class="sc-figure__cap">${esc(caption)}</figcaption></figure>`);
      mounts.set(el, fitFigure(el, el.firstElementChild, w, h, max));
    },
    destroy(el) { for (const [k, ro] of [...mounts]) if (!el || k === el) { ro.disconnect(); mounts.delete(k); } },
  };
}

/**
 * Sprite-sequence player for ORIGINAL frame animations (bitmap members played
 * frame by frame in the 1998 score). Plays while narration plays; holds the
 * frame when paused; shows the last frame under reduced motion.
 *   sprites({ frames: ['h1.png', 'h2.png', ...], w, h, fps: 8, loop: true, alt, caption, at, max })
 */
export function sprites({ frames = [], w, h, fps = 8, loop = true, alt = '', caption = 'Original 1998 animation', max = 3, pixelated = false, at } = {}) {
  const mounts = new Map();   // el -> { img, ro, i }
  return {
    kind: 'sprites', assets: frames,
    mount(el, api) {
      el.classList.add('sc-figure');
      html(el, `<figure class="sc-figure__frame${pixelated ? ' is-pixelated' : ''}"${cueAttrs({ at })}><img width="${w}" height="${h}" alt="${esc(alt)}" decoding="async"><figcaption class="sc-figure__cap">${esc(caption)}</figcaption></figure>`);
      const img = el.querySelector('img');
      frames.forEach((f) => { const p = new Image(); p.src = api.asset(f); }); // preload
      img.src = api.asset(frames[api.reduced ? frames.length - 1 : 0]);
      mounts.set(el, { img, i: -1, ro: fitFigure(el, el.firstElementChild, w, h, max) });
    },
    update(t, api) {
      if (api.reduced || !frames.length) return;
      let k = Math.floor(t * fps);
      k = loop ? k % frames.length : Math.min(k, frames.length - 1);
      for (const m of mounts.values()) if (k !== m.i) { m.i = k; m.img.src = api.asset(frames[k]); }
    },
    destroy(el) { for (const [k, m] of [...mounts]) if (!el || k === el) { m.ro.disconnect(); mounts.delete(k); } },
  };
}

/**
 * Interactive diagram with sliders (the 1998 lessons' voltage/resistance,
 * frequency, power/time/area sliders). draw(values, h) returns SVG; readout
 * (values) returns a short text shown beside the controls.
 *   interactive({ viewBox, controls: [{ id, label, min, max, step, value, unit }], draw, readout })
 */
export function interactive({ viewBox = '0 0 960 540', controls = [], draw = () => '', readout } = {}) {
  const values = Object.fromEntries(controls.map((c) => [c.id, c.value ?? c.min]));
  return {
    kind: 'interactive',
    mount(el) {
      el.classList.add('sc-interactive');
      html(el, `<svg class="sc-svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"></svg>
        <div class="sc-controls" role="group" aria-label="Controls">
          ${controls.map((c) => `<label class="sc-control"><span class="sc-control__label">${esc(c.label)}</span><input type="range" min="${c.min}" max="${c.max}" step="${c.step ?? 1}" value="${values[c.id]}" data-ctl="${esc(c.id)}"><output class="sc-control__out mono" data-out="${esc(c.id)}"></output></label>`).join('')}
          ${readout ? '<p class="sc-control__readout" aria-live="polite" data-readout></p>' : ''}
        </div>`);
      const s = el.querySelector('svg');
      const paint = () => {
        s.innerHTML = draw(values, svg);
        controls.forEach((c) => { el.querySelector(`[data-out="${c.id}"]`).textContent = `${values[c.id]}${c.unit ? ` ${c.unit}` : ''}`; });
        if (readout) el.querySelector('[data-readout]').textContent = readout(values);
      };
      el.addEventListener('input', (e) => { const id = e.target.dataset.ctl; if (id) { values[id] = Number(e.target.value); paint(); } });
      paint();
    },
    values,
  };
}

/** Raw HTML scene (trusted markup from the content module). */
export const htmlScene = (markup) => ({ kind: 'html', mount(el) { el.classList.add('sc-html'); html(el, markup); } });

/** Stack several scenes in one step (first = bottom). */
export function layers(...scenes) {
  const mounts = new Map();
  return {
    kind: 'layers', parts: scenes,
    mount(el, api) {
      el.classList.add('sc-layers');
      const subs = [];
      for (const s of scenes) { const d = document.createElement('div'); d.className = 'sc-layer'; el.append(d); s.mount(d, api); subs.push([s, d]); }
      mounts.set(el, subs);
    },
    update(t, api) { scenes.forEach((s) => s.update?.(t, api)); },
    destroy(el) { for (const [k, subs] of [...mounts]) if (!el || k === el) { subs.forEach(([s, d]) => s.destroy?.(d)); mounts.delete(k); } },
  };
}

/** Escape hatch: a fully custom scene. */
export const custom = ({ mount, update, destroy, assets, images }) => ({ kind: 'custom', mount, update, destroy, assets, images });

// internal: draw extra markup over an optional base scene
function overlay(base, add) {
  return {
    kind: 'overlay', parts: base ? [base] : [],
    mount(el, api) {
      if (base) { base.mount(el, api); } else el.classList.add('sc-plain');
      add(el, api);
    },
    update(t, api) { base?.update?.(t, api); },
    destroy(el) { base?.destroy?.(el); },
  };
}

/** Everything as one namespace: `import * as sc from '../../lib/scenes.js'` also works. */
export default { photo, callout, diagram, equations, bullets, compare, figure, sprites, interactive, htmlScene, layers, custom, svg, wavePath };
