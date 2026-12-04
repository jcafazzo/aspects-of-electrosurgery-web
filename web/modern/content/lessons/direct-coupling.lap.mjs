// Laparoscopic cross-section drawing kit shared by the lessons "direct-coupling"
// (CLIN81-CLIN86) and "capacitive-coupling" (CLIN87-CLIN99). Pure string
// builders (no DOM at import time). Styles: ./direct-coupling.css (classes .lap-*).
//
// Visual language (kept compatible with the other laparoscopy lessons):
//   - abdominal wall in cross-section: skin / fat / muscle / peritoneum bands over
//     the insufflated cavity; organs are soft stylised loops (never injuries);
//   - trocar = cannula (cut away, so the instrument inside is visible) + anchor
//     (threaded sleeve gripping the wall). Metal = brushed steel (opaque),
//     plastic = milky translucent with a bright edge; hybrids mix the two;
//   - insulated active electrode = matte black shaft with a bare steel tip;
//     laparoscope = steel tube with a teal lens and a dashed field-of-view cone;
//   - current = the toolkit `flow` dots: teal = intended / safely dispersed
//     current, amber = stray (coupled) current, red ring = concentrated current
//     at a small contact area (hazard marker, no tissue damage is drawn).
// Geometry: viewBox 960x540. The wall's skin line is TOP(x); s = distance along
// an instrument axis from the skin (s > 0 inside the abdomen), o = lateral offset.

import { svg as h } from '../../lib/scenes.js';

const f1 = (n) => Math.round(n * 10) / 10;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const cue = (o = {}) => `${o.at ? ` data-at="${esc(o.at)}"` : ''}${o.hl ? ` data-hl="${esc(o.hl)}"` : ''}`;

/* ------------------------------------------------------------------ palette (tokens) */
export const C = {
  teal: '#63d8c6',      // --teal-300: intended / safely dispersed current
  amber: '#ffd36b',     // --amber-300: stray, coupled current
  red: '#ff6f61',       // --red-400: concentrated current (hazard)
  blue: '#8db8ff',      // --blue-300: return line (bipolar)
};

/* ------------------------------------------------------------------ geometry */
export const WALL = 50;                                   // wall thickness (viewBox units)
export const TOP = (x) => { const u = (x - 480) / 520; return 292 - 88 * (1 - u * u); };
export const wallLine = (xa, xb, dep = 0, step = 16) => {
  const pts = []; const n = Math.max(2, Math.ceil(Math.abs(xb - xa) / step));
  for (let i = 0; i <= n; i++) { const x = xa + (xb - xa) * i / n; pts.push(`${f1(x)} ${f1(TOP(x) + dep)}`); }
  return `M${pts.join(' L')}`;
};

/** An instrument axis entering the skin at x = px, pointing `theta` degrees (screen angle) into the cavity. */
export function axis(px, theta) {
  const E = [px, TOP(px)], r = theta * Math.PI / 180, d = [Math.cos(r), Math.sin(r)];
  const P = (s, o = 0) => [f1(E[0] + d[0] * s - d[1] * o), f1(E[1] + d[1] * s + d[0] * o)];
  const g = (inner, o = {}) => `<g transform="translate(${f1(E[0])} ${f1(E[1])}) rotate(${theta})"${o.cls ? ` class="${o.cls}"` : ''}${cue(o)}>${inner}</g>`;
  return { E, theta, d, P, g, pt: (s, o) => P(s, o).join(' ') };
}

/* ------------------------------------------------------------------ defs */
export const defs = () => `
  <linearGradient id="lap-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#56636a"/><stop offset=".3" stop-color="#e4ecef"/><stop offset=".55" stop-color="#9aa8ae"/><stop offset="1" stop-color="#414d53"/></linearGradient>
  <linearGradient id="lap-steel-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#56636a"/><stop offset=".35" stop-color="#e4ecef"/><stop offset=".6" stop-color="#9aa8ae"/><stop offset="1" stop-color="#414d53"/></linearGradient>
  <linearGradient id="lap-insul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a565c"/><stop offset=".35" stop-color="#1a2124"/><stop offset="1" stop-color="#040607"/></linearGradient>
  <linearGradient id="lap-plastic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef6f8" stop-opacity=".55"/><stop offset=".5" stop-color="#cfe2ea" stop-opacity=".22"/><stop offset="1" stop-color="#eef6f8" stop-opacity=".45"/></linearGradient>
  <radialGradient id="lap-cavity" cx=".5" cy=".05" r=".95"><stop offset="0" stop-color="#2c1519"/><stop offset=".6" stop-color="#170b0e"/><stop offset="1" stop-color="#0a0607"/></radialGradient>
  <linearGradient id="lap-muscle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d3034"/><stop offset="1" stop-color="#5a2025"/></linearGradient>
  <pattern id="lap-fat" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#c99446"/><circle cx="4" cy="4" r="2.6" fill="#e3b866"/><circle cx="11" cy="8" r="2" fill="#b07d33"/></pattern>
  <radialGradient id="lap-bowel" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#d9818c"/><stop offset=".6" stop-color="#a44a5a"/><stop offset="1" stop-color="#6a2636"/></radialGradient>
  <radialGradient id="lap-lobe" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#a5ad55"/><stop offset=".65" stop-color="#6f7a2f"/><stop offset="1" stop-color="#434b1b"/></radialGradient>
  <radialGradient id="lap-glow-teal"><stop offset="0" stop-color="${C.teal}" stop-opacity=".75"/><stop offset=".55" stop-color="${C.teal}" stop-opacity=".26"/><stop offset="1" stop-color="${C.teal}" stop-opacity="0"/></radialGradient>
  <radialGradient id="lap-glow-amber"><stop offset="0" stop-color="${C.amber}" stop-opacity=".8"/><stop offset=".5" stop-color="${C.amber}" stop-opacity=".22"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient>
  <radialGradient id="lap-glow-red"><stop offset="0" stop-color="${C.red}" stop-opacity=".75"/><stop offset=".5" stop-color="${C.red}" stop-opacity=".22"/><stop offset="1" stop-color="${C.red}" stop-opacity="0"/></radialGradient>
  <radialGradient id="lap-cone" cx="0" cy=".5" r="1"><stop offset="0" stop-color="${C.teal}" stop-opacity=".30"/><stop offset="1" stop-color="${C.teal}" stop-opacity=".03"/></radialGradient>`;

/* ------------------------------------------------------------------ body */
/** Cavity + abdominal wall (skin, fat, muscle, peritoneum) across the stage. */
export function wall(o = {}) {
  const band = (a, b) => `${wallLine(-10, 970, a)} L${wallLine(970, -10, b).slice(1)} Z`;
  return `<g class="lap-body"${cue(o)}>
    <path class="lap-cavity" d="${wallLine(-10, 970, WALL - 2)} L970 560 L-10 560 Z" fill="url(#lap-cavity)"/>
    <path d="${band(0, 7)}" fill="#e2b9a4"/>
    <path d="${band(7, 23)}" fill="url(#lap-fat)"/>
    <path d="${band(23, 46)}" fill="url(#lap-muscle)"/>
    <path class="lap-fibres" d="${wallLine(-10, 970, 30)} ${wallLine(-10, 970, 37)} ${wallLine(-10, 970, 42)}"/>
    <path d="${band(46, WALL)}" fill="#e6d1cc"/>
    <path class="lap-skinline" d="${wallLine(-10, 970, 0)}"/>
  </g>`;
}

/** Bowel: soft tubular loops along centre-line paths (stroked), back to front. o.cls / o.at / o.hl on the group. */
export function bowel(paths, o = {}) {
  const w = o.w || 46;
  return `<g class="lap-bowel ${o.cls || ''}"${cue(o)}>${paths.map((d) =>
    `<g class="lap-gut"><path d="${d}" stroke="#4b1622" stroke-width="${w + 5}"/><path class="lap-gut__body" d="${d}" stroke="#a9485a" stroke-width="${w}"/><path d="${d}" stroke="#c96b7a" stroke-width="${f1(w * 0.55)}" transform="translate(-2 -5)"/><path d="${d}" stroke="#f0b5bd" stroke-width="${f1(w * 0.14)}" opacity=".45" transform="translate(-4 -12)"/></g>`).join('')}</g>`;
}

/** The target tissue lobe (lower left) the active electrode works on. */
export const lobe = (cx, cy, o = {}) => `<g class="lap-lobe"${cue(o)}><path d="M${cx - 120} ${cy + 70} C${cx - 140} ${cy + 10} ${cx - 60} ${cy - 46} ${cx + 8} ${cy - 40} C${cx + 60} ${cy - 36} ${cx + 70} ${cy + 6} ${cx + 40} ${cy + 40} C${cx + 18} ${cy + 64} ${cx - 40} ${cy + 96} ${cx - 120} ${cy + 70} Z" fill="url(#lap-lobe)" stroke="#2d3310" stroke-width="2.5"/><ellipse cx="${cx - 30}" cy="${cy - 20}" rx="38" ry="9" fill="#fff" opacity=".12" transform="rotate(-12 ${cx - 30} ${cy - 20})"/></g>`;

/** Dispersive electrode lying on the skin between xa and xb, cable to the right edge. */
export function pad(xa = 786, xb = 876, o = {}) {
  const ya = TOP(xa), yb = TOP(xb), ang = Math.atan2(yb - ya, xb - xa) * 180 / Math.PI, len = Math.hypot(xb - xa, yb - ya);
  const end = [xb + 4, yb - 8];
  return `<g class="lap-pad"${cue(o)}>
    <path class="lap-cable lap-cable--ret" d="M${f1(end[0])} ${f1(end[1])} C${f1(end[0] + 30)} ${f1(end[1] - 20)} ${f1(end[0] + 20)} ${f1(end[1] - 70)} 975 ${f1(end[1] - 96)}"/>
    <g transform="translate(${f1(xa)} ${f1(ya)}) rotate(${f1(ang)})">
      <rect x="0" y="-12" width="${f1(len)}" height="12" rx="4" fill="#3c4a54" stroke="#7d8d96" stroke-width="1.5"/>
      <rect x="6" y="-4" width="${f1(len - 12)}" height="4" rx="2" fill="url(#lap-steel)"/>
    </g></g>`;
}

/* ------------------------------------------------------------------ instruments (local axis coords) */
const mat = (m) => (m === 'plastic' ? 'lap-mat lap-mat--plastic' : 'lap-mat lap-mat--metal');
const fill = (m) => (m === 'plastic' ? 'url(#lap-plastic)' : 'url(#lap-steel)');

/** Cut-away cannula from s0 to s1 (head above s0), optional anchor sleeve. Local coords. */
export function cannulaLocal({ material = 'metal', anchor = null, s0 = -100, s1 = 150, r = 15, t = 4.5, a0 = -16, a1 = 60 } = {}) {
  const ri = r - t;
  const head = `<g class="${mat(material)}"><rect x="${s0 - 42}" y="-25" width="42" height="50" rx="6" fill="${fill(material)}"/><rect x="${s0 - 30}" y="-36" width="16" height="12" rx="3" fill="${fill(material)}"/><rect x="${s0 - 46}" y="-17" width="6" height="34" rx="2" fill="${fill(material)}"/></g>`;
  const tube = `<rect class="lap-bore" x="${s0}" y="${-ri}" width="${s1 - s0}" height="${ri * 2}"/>
    <g class="${mat(material)} lap-cannula-wall"><rect x="${s0}" y="${-r}" width="${s1 - s0}" height="${t}" fill="${fill(material)}"/><rect x="${s0}" y="${ri}" width="${s1 - s0}" height="${t}" fill="${fill(material)}"/></g>`;
  let sleeve = '';
  if (anchor) {
    const R = r + 7, ribs = [];
    for (let s = a0 + 12; s < a1 - 3; s += 9) ribs.push(`<rect x="${s}" y="${-R - 3}" width="4" height="3" rx="1"/><rect x="${s}" y="${R}" width="4" height="3" rx="1"/>`);
    sleeve = `<g class="${mat(anchor)} lap-anchor"><rect x="${a0}" y="${-R}" width="${a1 - a0}" height="${R - r}" fill="${fill(anchor)}"/><rect x="${a0}" y="${r}" width="${a1 - a0}" height="${R - r}" fill="${fill(anchor)}"/><rect x="${a0}" y="${-R - 9}" width="9" height="${(R + 9) * 2}" rx="3" fill="${fill(anchor)}"/><g class="lap-ribs" fill="${fill(anchor)}">${ribs.join('')}</g></g>`;
  }
  return `${head}${tube}${sleeve}`;
}

/** Insulated active electrode from s0 (handle end, usually off-stage) to tip st; lateral offset o. */
export function electrodeLocal({ s0 = -330, st = 250, o = 0, r = 7, handle = -232, hook = true } = {}) {
  const tipL = 17;
  const tip = hook
    ? `<path class="lap-tip" d="M${st - tipL} ${o - 5} L${st - 4} ${o - 3.5} C${st + 2} ${o - 3} ${st + 4} ${o + 2} ${st + 1} ${o + 7} L${st - 3} ${o + 7} C${st - 1} ${o + 3} ${st - 3} ${o + 3.2} ${st - 6} ${o + 3.2} L${st - tipL} ${o + 5} Z" fill="url(#lap-steel)"/>`
    : `<path class="lap-tip" d="M${st - tipL} ${o - 5} L${st} ${o} L${st - tipL} ${o + 5} Z" fill="url(#lap-steel)"/>`;
  const grip = handle != null ? `<g class="lap-handle"><rect x="${s0}" y="${o - 13}" width="${handle - s0}" height="26" rx="8" fill="#2a3339" stroke="#5c6a71" stroke-width="1.5"/><circle cx="${handle - 34}" cy="${o + 30}" r="15" fill="none" stroke="#5c6a71" stroke-width="6"/><path d="M${handle - 40} ${o + 12} L${handle - 36} ${o + 16}" stroke="#5c6a71" stroke-width="6"/></g>` : '';
  return `<g class="lap-electrode">${grip}<rect class="lap-insul" x="${handle ?? s0}" y="${o - r}" width="${st - tipL - (handle ?? s0)}" height="${r * 2}" rx="3" fill="url(#lap-insul)"/>${tip}</g>`;
}

/** Bare (uninsulated) metal instrument, e.g. a grasper: shaft to st with small jaws. */
export function metalLocal({ s0 = -320, st = 340, r = 6 } = {}) {
  return `<g class="lap-metal-inst"><rect x="${s0}" y="${-r}" width="${st - 22 - s0}" height="${r * 2}" rx="3" fill="url(#lap-steel)"/>
    <path d="M${st - 24} ${-r} L${st - 2} ${-r - 9} L${st + 2} ${-r - 6} L${st - 18} ${-1} Z M${st - 24} ${r} L${st - 2} ${r + 9} L${st + 2} ${r + 6} L${st - 18} ${1} Z" fill="url(#lap-steel)" stroke="#3a454b" stroke-width="1"/></g>`;
}

/** Laparoscope tube with a teal lens at st. */
export const scopeLocal = ({ s0 = -320, st = 92, r = 9 } = {}) =>
  `<g class="lap-scope"><rect x="${s0}" y="${-r}" width="${st - s0}" height="${r * 2}" rx="3" fill="url(#lap-steel)"/><rect x="${st - 6}" y="${-r + 2}" width="6" height="${r * 2 - 4}" rx="2" fill="#7fe8d6"/></g>`;

/** Field-of-view cone in global coords from apex, direction dir (deg), half-angle, length. */
export function cone(apex, dir, half = 26, len = 200, o = {}) {
  const pt = (a) => [f1(apex[0] + len * Math.cos(a * Math.PI / 180)), f1(apex[1] + len * Math.sin(a * Math.PI / 180))];
  const [a, b] = [pt(dir - half), pt(dir + half)];
  const id = `lap-cone-${Math.round(apex[0])}-${Math.round(apex[1])}`;
  return `<g class="lap-cone"${cue(o)}><defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${apex[0]}" cy="${apex[1]}" r="${len}"><stop offset="0" stop-color="${C.teal}" stop-opacity=".42"/><stop offset=".7" stop-color="${C.teal}" stop-opacity=".12"/><stop offset="1" stop-color="${C.teal}" stop-opacity=".04"/></radialGradient></defs><path d="M${apex.join(' ')} L${a.join(' ')} A${len} ${len} 0 0 1 ${b.join(' ')} Z" fill="url(#${id})"/><path class="lap-cone__edge" d="M${a.join(' ')} L${apex.join(' ')} L${b.join(' ')}"/></g>`;
}

/* ------------------------------------------------------------------ current & markers */
export const flow = (d, color, o = {}) => h.flow(d, { color, speed: o.speed || 1.1, at: o.at, hl: o.hl, cls: `lap-flow ${o.cls || ''}` });
export const glow = (x, y, rx, ry, tone = 'teal', o = {}) => `<ellipse class="lap-glow lap-glow--${tone} ${o.cls || ''}" cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="url(#lap-glow-${tone})"${o.rot ? ` transform="rotate(${o.rot} ${f1(x)} ${f1(y)})"` : ''}${cue(o)}/>`;
/** Small spark (contact arc) at x, y. */
export const spark = (x, y, o = {}) => `<g class="lap-spark" transform="translate(${f1(x)} ${f1(y)})"${cue(o)}><circle r="16" fill="url(#lap-glow-amber)"/><path d="M0 -11 L2.5 -2.5 L11 0 L2.5 2.5 L0 11 L-2.5 2.5 L-11 0 L-2.5 -2.5 Z" fill="#fff6d8"/></g>`;
/** Pulsing ring that marks concentrated current at a small contact area. */
export const hazard = (x, y, o = {}) => `<g class="lap-hazard" transform="translate(${f1(x)} ${f1(y)})"${cue(o)}><circle r="30" fill="url(#lap-glow-red)"/><circle class="lap-hazard__ring" r="13"/><circle class="lap-hazard__ring lap-hazard__ring--b" r="13"/></g>`;
/** Short induced-current dashes across the air gap between electrode (re) and cannula (rc), local coords. */
export function induce(sa, sb, { re = 7, rc = 10.5, gap = 16, o = 0 } = {}, opt = {}) {
  const out = []; let i = 0;
  for (let s = sa; s <= sb; s += gap, i++) out.push(`<path style="--i:${i % 6}" d="M${s} ${o - re - 1} L${s} ${-rc}"/><path style="--i:${(i + 3) % 6}" d="M${s + gap / 2} ${o + re + 1} L${s + gap / 2} ${rc}"/>`);
  return `<g class="lap-induce ${opt.cls || ''}"${cue(opt)}>${out.join('')}</g>`;
}

/** Label with a leader: dot at (x, y), text at (tx, ty). o.anchor, o.at, o.hl, o.minor (hidden on phones), o.tone. */
export function tag(x, y, tx, ty, text, o = {}) {
  const anchor = o.anchor || (tx < x ? 'end' : 'start');
  const lx = tx + (anchor === 'end' ? 6 : anchor === 'start' ? -6 : 0);
  return `<g class="lap-tag${o.minor ? ' lap-tag--minor' : ''}${o.tone ? ` lap-tag--${o.tone}` : ''}"${cue(o)}><path d="M${f1(x)} ${f1(y)} L${f1(lx)} ${f1(ty - 7)}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="4.5"/><text x="${f1(tx)}" y="${f1(ty)}" text-anchor="${anchor}">${esc(text)}</text></g>`;
}

/* ------------------------------------------------------------------ the standard single-port scene */
// Port scenes are shown zoomed (viewBox ZOOM, 1.41x) around the trocar; wrap their
// markup in zoomed() so labels keep the same on-screen size (CSS .lap-zoom).
export const ZOOM = '240 96 680 382.5';
export const zoomed = (inner) => `<g class="lap-zoom">${inner}</g>`;
// One trocar at x = 640 angled down-left (as in the 1998 drawings), the active
// electrode inside, bowel loops to the right, target lobe lower left, the
// dispersive electrode on the skin at the right.
export const PORT = axis(640, 128);
export const BOWEL = [
  'M560 512 C600 478 660 478 690 504 S780 540 820 508 S900 476 990 500',
  'M600 436 C630 400 690 400 716 430 S792 474 832 436 S912 398 990 428',
];
export const TOUCH_LOOP = 'M500 392 C528 352 598 350 628 380 S690 426 742 404';   // the loop that touches the cannula's distal end
export const CONTACT = PORT.P(150, -17);               // cannula lower lip / bowel contact point

/**
 * Build the single-port scene.
 *   cannula: 'metal' | 'plastic'; anchor: 'metal' | 'plastic' | null
 *   tip: s of the electrode tip (250 = at the target; ~140 = withdrawn inside the cannula)
 *   o: electrode lateral offset (-3.5 = touching the lower cannula wall)
 *   touch: bowel loop that rises to the cannula on beat `touch` (string beat name) or true (always)
 *   back / front / inner: extra SVG behind the port, in front of everything, inside the rotated port group
 */
export function portScene({ cannula = 'metal', anchor = 'metal', tip = 250, o = 0, touch = false, touchHl, energ, pad: withPad = true, back = '', front = '', inner = '', elec = '', lobeAt = true, bipolar = false } = {}) {
  const P = PORT;
  // touch: true = the loop always touches the cannula; 'touch' = it rises to it on the beat "touch" (CSS).
  const touchLoop = touch ? `<g class="lap-touch${touch === true ? ' is-touching' : ''}">${bowel([TOUCH_LOOP], { hl: touchHl })}</g>` : '';
  const electrode = bipolar ? bipolarLocal({ st: tip }) : electrodeLocal({ st: tip, o });
  const can = cannulaLocal({ material: cannula, anchor });
  return `${wall()}
    ${bowel(BOWEL)}${touchLoop}
    ${lobeAt ? lobe(400, 452) : ''}
    ${withPad ? pad() : ''}
    ${back}
    ${P.g(`${energ ? `<g class="lap-energ" data-hl="${esc(energ)}">${can}</g>` : can}<g class="lap-elec-move">${electrode}${elec}</g>${inner}`, { cls: `lap-port lap-port--${cannula} lap-anchor--${anchor || 'none'}` })}
    ${front}`;
}

// Wall dispersal (metal anchor): a broad soft glow in the wall around the anchor and
// current flowing through the wall towards the dispersive electrode.
export const wallDispersal = (at) => {
  const [ax, ay] = PORT.P(22);
  const rot = Math.atan2(TOP(ax + 10) - TOP(ax - 10), 20) * 180 / Math.PI;
  return `${glow(ax, ay + 4, 150, 40, 'teal', { at, rot })}
    ${flow(wallLine(ax + 6, 820, 14), C.teal, { at, cls: 'lap-flow--thin', speed: 1.6 })}
    ${flow(wallLine(ax + 6, 830, 30), C.teal, { at, cls: 'lap-flow--thin', speed: 1.9 })}
    ${flow(wallLine(ax - 8, 470, 22), C.teal, { at, cls: 'lap-flow--thin', speed: 2.2 })}
    ${glow(868, TOP(868) - 4, 70, 22, 'teal', { at, rot: 14 })}`;
};

/** Bipolar laparoscopic forceps: two conductors (active / return) in one insulated shaft. Local coords. */
export function bipolarLocal({ s0 = -330, st = 250, handle = -232 } = {}) {
  return `<g class="lap-electrode lap-bipolar"><g class="lap-handle"><rect x="${s0}" y="-13" width="${handle - s0}" height="26" rx="8" fill="#2a3339" stroke="#5c6a71" stroke-width="1.5"/></g>
    <rect class="lap-insul" x="${handle}" y="-8" width="${st - 22 - handle}" height="16" rx="3" fill="url(#lap-insul)"/>
    <path d="M${st - 24} -6 L${st - 2} -12 L${st + 1} -8 L${st - 18} -2 Z M${st - 24} 6 L${st - 2} 12 L${st + 1} 8 L${st - 18} 2 Z" fill="url(#lap-steel)" stroke="#3a454b" stroke-width="1"/></g>`;
}
