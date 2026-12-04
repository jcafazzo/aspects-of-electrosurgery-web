// Shared drawing kit for the Biomed Lab module "The dispersive electrode":
// #/lesson/pad-design, #/lesson/contact-monitors, #/lesson/safety-monitors.
// (Owned by the pad-design author; imported only by those three modules.)
//
// Every step of the module is an original 1998 video (narrated 3D animation),
// so each step pairs the framed archival video (left) with a companion SVG
// panel (right) that redraws, on the video's own narration cues, what the
// 1998 text panel and the animation teach. Labels only restate the original
// narration / on-screen text / labels burnt into the 1998 animation.
//
// Layout: the player's built-in split layout (video.layout: 'split', set by
// vid() below): clip left, this panel right on desktop; stacked on phones.

import { custom, svg } from '../../lib/scenes.js';

export const VB = { w: 440, h: 400 };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cue = (o = {}) => `${o.at ? ` data-at="${esc(o.at)}"` : ''}${o.hl ? ` data-hl="${esc(o.hl)}"` : ''}`;

/** Common gradients/filters, ids prefixed with p (unique per step). */
const commonDefs = (p) => `
  <linearGradient id="${p}-skin" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#c9805e"/><stop offset=".12" stop-color="#a65f45"/><stop offset="1" stop-color="#4a2a22"/>
  </linearGradient>
  <linearGradient id="${p}-gel" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e9eef0"/><stop offset="1" stop-color="#b9c4c8"/>
  </linearGradient>
  <linearGradient id="${p}-foil" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#8c979d"/><stop offset=".45" stop-color="#e3e8ea"/><stop offset="1" stop-color="#8c979d"/>
  </linearGradient>
  <linearGradient id="${p}-esu" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1fa593"/><stop offset="1" stop-color="#0b6157"/>
  </linearGradient>
  <radialGradient id="${p}-heat">
    <stop offset="0" stop-color="#fff4c2" stop-opacity="1"/><stop offset=".35" stop-color="#ffd36b" stop-opacity=".9"/>
    <stop offset=".7" stop-color="#ff8a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff6f61" stop-opacity="0"/>
  </radialGradient>
  <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="${p}-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>`;

/** Drawing helpers: the toolkit svg helpers plus module-specific parts. */
export const kit = (p) => ({
  ...svg,
  p,
  url: (name) => `url(#${p}-${name})`,
  /** Text label (viewBox units), tones: '' | 'muted' | 'accent' | 'warm' | 'alarm'. */
  text: (x, y, s, o = {}) => `<text class="pd-t ${o.tone ? `pd-t--${o.tone}` : ''} ${o.cls || ''}" x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}"${o.size ? ` style="font-size:${o.size}px"` : ''}${cue(o)}>${esc(s)}</text>`,
  /** Multi-line label. */
  lines: (x, y, arr, o = {}) => `<text class="pd-t ${o.tone ? `pd-t--${o.tone}` : ''} ${o.cls || ''}" x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}"${o.size ? ` style="font-size:${o.size}px"` : ''}${cue(o)}>${arr.map((s, i) => `<tspan x="${x}" dy="${i ? (o.lh || 1.2) : 0}em">${esc(s)}</tspan>`).join('')}</text>`,
  /** Label chip (pill with text). Width estimated from the text length. */
  chip: (x, y, s, o = {}) => {
    const fs = o.size || 14, w = Math.round(s.length * fs * 0.56 + 24), h = fs + 14;
    const x0 = o.anchor === 'start' ? x : o.anchor === 'end' ? x - w : x - w / 2;
    return `<g class="pd-chip ${o.tone ? `pd-chip--${o.tone}` : ''} ${o.cls || ''}"${cue(o)}><rect x="${x0}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}"/><text x="${x0 + w / 2}" y="${y + fs * 0.36}" text-anchor="middle" style="font-size:${fs}px">${esc(s)}</text></g>`;
  },
  /** Leader line from a point to a label anchor. */
  leader: (x1, y1, x2, y2, o = {}) => `<path class="pd-leader ${o.cls || ''}" d="M${x1} ${y1} L${x2} ${y2}"${cue(o)}/><circle class="pd-leader__dot" cx="${x1}" cy="${y1}" r="3"${cue(o)}/>`,
  /** Tissue block (side view). */
  tissue: (x, y, w, h, o = {}) => `<rect class="pd-tissue ${o.cls || ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 18}" fill="url(#${p}-skin)"${cue(o)}/>`,
  /** Heat glow (radial) centred at (cx, cy). */
  heat: (cx, cy, rx, ry = rx, o = {}) => `<ellipse class="pd-heat ${o.cls || ''}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${p}-heat)"${cue(o)}/>`,
  /** The ESU (generator) as a small teal box with amber/blue buttons. */
  esu: (x, y, w = 112, h = 64, o = {}) => `<g class="pd-esu ${o.cls || ''}"${cue(o)}>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#${p}-esu)" stroke="rgba(255,255,255,.18)"/>
      <rect x="${x + 10}" y="${y + 10}" width="${w * 0.42}" height="${h * 0.34}" rx="4" fill="#06201d"/>
      <circle cx="${x + w * 0.66}" cy="${y + h * 0.32}" r="6" fill="#f5b83a"/><circle cx="${x + w * 0.84}" cy="${y + h * 0.32}" r="6" fill="#5b95ff"/>
      <rect x="${x + 12}" y="${y + h * 0.68}" width="16" height="10" rx="3" fill="#06201d"/><rect x="${x + w - 28}" y="${y + h * 0.68}" width="16" height="10" rx="3" fill="#06201d"/>
    </g>`,
  /** Active electrode (pencil) pointing down to (x, y). */
  pencil: (x, y, o = {}) => `<g class="pd-pencil ${o.cls || ''}"${cue(o)} transform="translate(${x} ${y}) rotate(${o.rotate ?? -28})">
      <path d="M0 0 L-3 -14 L3 -14 Z" fill="#d8dee0"/><rect x="-7" y="-92" width="14" height="80" rx="6" fill="#f2f4f5"/>
      <rect x="-4" y="-74" width="8" height="10" rx="2" fill="#f5b83a"/><rect x="-4" y="-60" width="8" height="10" rx="2" fill="#5b95ff"/>
    </g>`,
  /** Split (dual-foil) pad, top view, centred at (cx, cy). */
  padTop: (cx, cy, w, h, o = {}) => {
    const x = cx - w / 2, y = cy - h / 2, gap = o.gap ?? 10, hw = (w - 24 - gap) / 2;
    return `<g class="pd-pad ${o.cls || ''}"${cue(o)}${o.rotate ? ` transform="rotate(${o.rotate} ${cx} ${cy})"` : ''}>
      <rect class="pd-pad__foam" x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) * 0.14}"/>
      <rect class="pd-pad__gel pd-pad__a" x="${x + 12}" y="${y + 12}" width="${hw}" height="${h - 24}" rx="${Math.min(hw, h) * 0.12}" fill="url(#${p}-gel)"/>
      <rect class="pd-pad__gel pd-pad__b" x="${x + 12 + hw + gap}" y="${y + 12}" width="${hw}" height="${h - 24}" rx="${Math.min(hw, h) * 0.12}" fill="url(#${p}-gel)"/>
      ${o.tab === false ? '' : `<rect class="pd-pad__foam" x="${cx - 16}" y="${y + h - 2}" width="32" height="26" rx="4"/>`}
    </g>`;
  },
  /** Analog meter (resistance / current) with a needle; needle angle via CSS var or class. */
  meter: (x, y, o = {}) => `<g class="pd-meter ${o.cls || ''}"${cue(o)} transform="translate(${x} ${y})">
      <rect x="-62" y="-46" width="124" height="74" rx="10" class="pd-meter__body"/>
      <path d="M-44 10 A48 48 0 0 1 44 10" class="pd-meter__arc"/>
      ${o.threshold != null ? `<path class="pd-meter__thr"${o.thrAt ? ` data-at="${esc(o.thrAt)}"` : ''} d="M${(Math.cos(Math.PI * (1 - o.threshold)) * 40).toFixed(1)} ${(10 - Math.sin(Math.PI * (1 - o.threshold)) * 40).toFixed(1)} L${(Math.cos(Math.PI * (1 - o.threshold)) * 54).toFixed(1)} ${(10 - Math.sin(Math.PI * (1 - o.threshold)) * 54).toFixed(1)}"/>` : ''}
      <g class="pd-needle ${o.needle || ''}"><path d="M0 10 L0 -36"/><circle cx="0" cy="10" r="5"/></g>
      ${o.label ? `<text class="pd-t pd-t--muted" x="0" y="44" text-anchor="middle" style="font-size:13px">${esc(o.label)}</text>` : ''}
    </g>`,
  /** Horizontal level bar (qualitative), fill width driven by CSS (class / beat). */
  bar: (x, y, w, o = {}) => `<g class="pd-bar ${o.cls || ''}"${cue(o)}><rect class="pd-bar__track" x="${x}" y="${y}" width="${w}" height="16" rx="8"/><rect class="pd-bar__fill" x="${x}" y="${y}" width="${w}" height="16" rx="8"/></g>`,
  /** Alarm badge: "output disabled" + pulsing ring. */
  alarm: (x, y, s, o = {}) => {
    const fs = 14, w = Math.round(s.length * fs * 0.56 + 44), h = 32;
    return `<g class="pd-alarm ${o.cls || ''}"${cue(o)}><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}"/><circle class="pd-alarm__dot" cx="${x - w / 2 + 17}" cy="${y}" r="6"/><text x="${x + 10}" y="${y + 5}" text-anchor="middle" style="font-size:${fs}px">${esc(s)}</text></g>`;
  },
});

/**
 * The companion panel scene. draw(h) returns SVG markup for the 440x400
 * viewBox; update(t, api, svgEl) optional. kicker = small heading over the panel.
 */
export function panel({ id, kicker = '', draw, update, defs = '' }) {
  const p = `pd-${id}`;
  let svgEl = null;
  return custom({
    mount(el) {
      el.classList.add('pd-scene');
      const h = kit(p);
      el.innerHTML = `<div class="pd-panel" aria-hidden="true">
        ${kicker ? `<p class="pd-panel__k">${esc(kicker)}</p>` : ''}
        <svg class="pd-svg" viewBox="0 0 ${VB.w} ${VB.h}" preserveAspectRatio="xMidYMid meet" focusable="false">
          <defs>${commonDefs(p)}${typeof defs === 'function' ? defs(h) : defs}</defs>
          ${draw(h)}
        </svg></div>`;
      svgEl = el.querySelector('svg');
    },
    update(t, api) { if (update && svgEl) update(t, api, svgEl); },
    destroy() { svgEl = null; },
  });
}

/** Video step helper: original clip, 216x168, framed; backdrop = module still. */
export const vid = (name, dur, captions, beats = [], backdrop = 'img/pad-design_bench.jpg') =>
  ({ src: `${name}.mp4`, w: 216, h: 168, dur, source: `${name}.mov`, captions, beats, backdrop, layout: 'split' });

/** Glossary links of the module: TERMS codes; term and definition come from
 *  content/glossary.js (the player resolves them). */
export const GLOSSARY = {
  dispersive: { code: 'D3' },
  frequency: { code: 'F1' },
  current: { code: 'C7' },
  active: { code: 'A1' },
  generator: { code: 'G1' },
  density: { code: 'C8' },
  electrode: { code: 'E2' },
  impedance: { code: 'I1' },
  power: { code: 'P2' },
  circuit: { code: 'C4' },
  monopolar: { code: 'M1' },
  resistance: { code: 'R1' },
  cqm: { code: 'C6' },
};

/** Pick glossary entries by key. */
export const gloss = (...keys) => Object.fromEntries(keys.map((k) => [k, GLOSSARY[k]]));
