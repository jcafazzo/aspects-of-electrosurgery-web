// "The human nervous system" (module intro, catalog id hall.nerve.intro):
// lesson module for #/lesson/nervous-system. Contract: AUTHORING.md.
//
// Source: 1998 Director movies LEC35 and LEC36.
//   LEC35  title slide "Electrosurgery and the human nervous system" + narration
//          24-1a / 24-1b and the slide text on what the nervous system controls.
//   LEC36  the narration is the soundtrack of HALL5.mov (an audio-only QuickTime:
//          its 40x32 video track sits off-screen as a 1x1 sprite), followed by the
//          hover graph "Point to graph to view current effects at different
//          levels." (60 Hz, 1-3 s; ref. Webster). Rolling over one of the six
//          range bars of the graph lit the bar, played a body animation (film
//          loops Threshold / Let Go / Lungs / Heart / Almost Dead / Burns) and
//          replaced the caption with the level's explanation (Lingo `intersects2`
//          + `animation11..66`, bitmaps m45-m50). Reproduced as an "explore"
//          question whose hotspots sit on the redrawn bars; the scene follows the
//          hovered / selected bar.
//
// This file also exports the shared figure helpers used by the other Lecture
// Hall heat / nerve lessons of this author (heat-generation, magnitude-
// frequency, demonstrations): `bodyFigure()` (the 1998 standing figure,
// redrawn as SVG: nerves, lungs, heart, arm muscles, stimulation sites) and
// `esuPatient()` (unit + cables + patient with active and dispersive
// electrodes, the LEC28/LEC37/LEC38/LEC41 picture).
//
// Captions: whisper (small.en) word timings, proofread against the on-screen
// text. Times are clip-local / video-local seconds.

import { custom } from '../../lib/scenes.js';

/* =================================================================== figure helpers */

// Right half of the figure outline (x right of the centre line, y down), in units
// of the figure height; mirrored for the left half. Neck -> arm -> hand -> armpit
// -> flank -> leg -> foot -> crotch.
const HALF = [
  [0.030, 0.118], [0.034, 0.150],
  [0.078, 0.163], [0.120, 0.176], [0.143, 0.203],
  [0.150, 0.258], [0.155, 0.330], [0.163, 0.398],
  [0.176, 0.458], [0.190, 0.518], [0.198, 0.548],
  [0.212, 0.574], [0.209, 0.608], [0.193, 0.623], [0.178, 0.607], [0.174, 0.576],
  [0.166, 0.545], [0.150, 0.482], [0.134, 0.412], [0.121, 0.342], [0.112, 0.268],
  [0.101, 0.262],
  [0.099, 0.320], [0.089, 0.398], [0.098, 0.458], [0.108, 0.520],
  [0.105, 0.600], [0.092, 0.700], [0.081, 0.762], [0.079, 0.830], [0.064, 0.918], [0.054, 0.952],
  [0.074, 0.982], [0.062, 0.997], [0.022, 0.996], [0.022, 0.955],
  [0.026, 0.918], [0.030, 0.830], [0.029, 0.762], [0.025, 0.680], [0.013, 0.565], [0.0, 0.540],
];
const ARM = HALF.slice(3, 22);   // shoulder cap -> hand -> armpit (closed: the burn overlay)

const f1 = (n) => +n.toFixed(1);
/** Closed (or open) Catmull-Rom spline through points -> cubic Bezier path data. */
export function smoothPath(pts, closed = true) {
  const n = pts.length; const P = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (closed ? ' Z' : '');
}

/** Map unit figure coordinates to the viewBox. */
export const figPt = ({ cx, top, h }, x, y) => [f1(cx + x * h), f1(top + y * h)];

// Shared stylesheet of the figure (classes nb-*), embedded once per SVG.
// State classes go on the figure root <g class="nb">: s-perception, s-letgo,
// s-respiratory, s-fibrillation, s-contraction, s-burns, s-stim (LEC40),
// s-nerves (LEC35), s-heart, s-lungs.
export const BODY_CSS = `
.nb-skin { fill: url(#nb-skin); stroke: rgb(220 232 235 / .55); stroke-width: 1.6; }
.nb-skin-rim { fill: none; stroke: rgb(99 216 198 / .18); stroke-width: 6; filter: blur(4px); }
.nb-nerve { fill: none; stroke: #63d8c6; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; opacity: .18; transition: opacity 600ms ease, stroke-width 600ms ease; }
.nb-brain { fill: rgb(99 216 198 / .10); stroke: #63d8c6; stroke-width: 1.6; opacity: .35; transition: opacity 600ms ease, fill 600ms ease; }
.nb-gyri { fill: none; stroke: #63d8c6; stroke-width: 1.2; opacity: .3; }
.nb-imp { fill: none; stroke: #e9fffb; stroke-width: 3.2; stroke-linecap: round; stroke-dasharray: 2 26; opacity: 0; filter: drop-shadow(0 0 4px #63d8c6); animation: nb-imp 1.6s linear infinite; transition: opacity 500ms ease; }
@keyframes nb-imp { to { stroke-dashoffset: -28; } }
.nb.s-nerves .nb-nerve { opacity: .85; stroke-width: 2.8; }
.nb.s-nerves .nb-imp { opacity: .95; }
.nb.s-nerves .nb-brain { opacity: 1; fill: rgb(99 216 198 / .22); }
.nb-lungs, .nb-heart { opacity: 0; transition: opacity 600ms ease; transform-box: fill-box; transform-origin: 50% 50%; }
.nb-lungs path { fill: url(#nb-lung); stroke: rgb(255 214 222 / .75); stroke-width: 1.4; }
.nb-lungs .nb-bronch { fill: none; stroke: rgb(255 230 235 / .7); stroke-width: 1.6; }
.nb-heart path { fill: url(#nb-heart); stroke: rgb(255 190 190 / .7); stroke-width: 1.4; }
.nb.s-lungs .nb-lungs, .nb.s-heart .nb-heart,
.nb.s-respiratory .nb-lungs, .nb.s-fibrillation .nb-lungs, .nb.s-fibrillation .nb-heart,
.nb.s-contraction .nb-lungs, .nb.s-contraction .nb-heart, .nb.s-burns .nb-lungs, .nb.s-burns .nb-heart { opacity: 1; }
.nb.s-respiratory .nb-lungs { animation: nb-gasp 900ms ease-in-out infinite; }
@keyframes nb-gasp { 0%, 100% { transform: scale(1); } 30% { transform: scale(1.07, 1.03); } 55% { transform: scale(.97); } }
.nb.s-heart .nb-heart { animation: nb-beat 1s ease-in-out infinite; }
@keyframes nb-beat { 0%, 60%, 100% { transform: scale(1); } 15% { transform: scale(1.12); } 30% { transform: scale(.98); } }
.nb.s-fibrillation .nb-heart { animation: nb-fib 260ms steps(3, end) infinite; }
@keyframes nb-fib { 0% { transform: translate(0, 0) rotate(0); } 33% { transform: translate(1.5px, -1px) rotate(4deg) scale(1.04); } 66% { transform: translate(-1.5px, 1px) rotate(-3deg) scale(.97); } }
.nb.s-contraction .nb-heart { transform: scale(.8); filter: saturate(.6) brightness(.8); }
.nb.s-burns .nb-heart, .nb.s-burns .nb-lungs { opacity: .55; }
.nb-muscle { fill: url(#nb-muscle); stroke: rgb(255 170 160 / .6); stroke-width: 1.2; opacity: 0; transition: opacity 500ms ease; transform-box: fill-box; transform-origin: 50% 50%; }
.nb.s-letgo .nb-muscle, .nb.s-respiratory .nb-muscle { opacity: 1; animation: nb-clench 700ms ease-in-out infinite; }
@keyframes nb-clench { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.22, .9); } }
.nb-site { fill: url(#nb-glow); opacity: 0; transform-box: fill-box; transform-origin: 50% 50%; }
.nb.s-perception .nb-site--hand { animation: nb-tingle 1.1s ease-in-out infinite; }
@keyframes nb-tingle { 0%, 100% { opacity: .35; transform: scale(.85); } 50% { opacity: 1; transform: scale(1.1); } }
.nb.s-letgo .nb-site--hand, .nb.s-respiratory .nb-site--hand { opacity: .9; }
.nb.s-letgo .nb-site--shoulder, .nb.s-letgo .nb-site--neck { animation: nb-tingle 1.4s ease-in-out infinite; }
.nb.s-letgo .nb-nerve--arm, .nb.s-respiratory .nb-nerve--arm, .nb.s-stim .nb-nerve--arm { opacity: .7; stroke: #ffb36b; }
.nb.s-stim .nb-site { animation: nb-stim 2.4s ease-in-out infinite; }
.nb.s-stim .nb-site--forearm { animation-delay: .35s; }
.nb.s-stim .nb-site--shoulder { animation-delay: .7s; }
.nb.s-stim .nb-site--neck { animation-delay: 1.05s; }
.nb.s-stim .nb-site--brain { animation-delay: 1.4s; }
@keyframes nb-stim { 0% { opacity: 0; transform: scale(.7); } 12% { opacity: 1; transform: scale(1.1); } 55% { opacity: .85; transform: scale(1); } 80%, 100% { opacity: 0; transform: scale(.9); } }
.nb-burn { fill: url(#nb-burn); opacity: 0; transition: opacity 900ms ease; mix-blend-mode: multiply; }
.nb.s-burns .nb-burn { opacity: 1; }
.nb.s-burns .nb-site--hand { opacity: 1; }
.nb.s-burns .nb-site--brain { opacity: .9; animation: nb-tingle 1.6s ease-in-out infinite; }
.nb.s-burns .nb-brain { opacity: .9; }
.nb-electrode { fill: url(#nb-metal); stroke: #0b0f12; stroke-width: 1.2; }
.nb-lead { fill: none; stroke: #1e3a8a; stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; }
.nb-lead-core { fill: none; stroke: #4f7be0; stroke-width: 1.6; stroke-linejoin: round; }
.nb-src circle { fill: #06201d; stroke: #a5ebdf; stroke-width: 2.4; }
.nb-src path { fill: none; stroke: #f5b83a; stroke-width: 3.4; stroke-linecap: round; }
.nb-srclab { font-family: var(--font-sans); font-size: 17px; font-weight: 600; fill: #c9d4d8; letter-spacing: .02em; }
.nb-flowdots { fill: none; stroke: #ffd36b; stroke-width: 4; stroke-linecap: round; stroke-dasharray: .1 15; opacity: 0; filter: drop-shadow(0 0 3px #f5b83a); animation: nb-imp 1s linear infinite; }
.nb.s-perception .nb-flowdots, .nb.s-letgo .nb-flowdots, .nb.s-respiratory .nb-flowdots, .nb.s-fibrillation .nb-flowdots,
.nb.s-contraction .nb-flowdots, .nb.s-burns .nb-flowdots, .nb.s-stim .nb-flowdots, .nb.s-live .nb-flowdots { opacity: .9; }
.ls-stage.is-paused .nb *, .ls-stage.is-paused .ep * { animation-play-state: paused !important; }
@media (prefers-reduced-motion: reduce) {
  .nb *, .ep * { animation: none !important; }
  .nb.s-perception .nb-site--hand, .nb.s-stim .nb-site, .nb.s-letgo .nb-site--shoulder, .nb.s-letgo .nb-site--neck { opacity: .9; }
}
/* ---- ESU + patient composite (classes ep-*) ---- */
.ep-cable { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ep-cable--shadow { stroke: #040607; stroke-width: 8; opacity: .8; }
.ep-cable--active { stroke: #2e63d6; stroke-width: 4; }
.ep-cable--return { stroke: #a6adb1; stroke-width: 4; }
.ep-dots { fill: none; stroke: #63d8c6; stroke-width: 5; stroke-linecap: round; stroke-dasharray: .1 17; filter: drop-shadow(0 0 3px #63d8c6); animation: ep-flow 1.1s linear infinite; opacity: 0; transition: opacity 600ms ease; }
@keyframes ep-flow { to { stroke-dashoffset: -17.1; } }
.ep.s-flow .ep-dots { opacity: 1; }
.ep-fan { fill: none; stroke: #ffd36b; stroke-linecap: round; stroke-dasharray: .1 11; filter: drop-shadow(0 0 3px #f5b83a); animation: ep-fan 1s linear infinite; opacity: 0; transition: opacity 600ms ease; }
@keyframes ep-fan { to { stroke-dashoffset: -11.1; } }
.ep.s-flow .ep-fan { opacity: .95; }
.ep-cone { opacity: 0; transition: opacity 700ms ease; }
.ep.s-flow .ep-cone { opacity: 1; }
.ep-tipglow { fill: url(#ep-tipglow); opacity: 0; transition: opacity 600ms ease; transform-box: fill-box; transform-origin: 50% 50%; }
.ep.s-flow .ep-tipglow { opacity: 1; animation: ep-pulse 1.4s ease-in-out infinite; }
@keyframes ep-pulse { 50% { transform: scale(1.25); opacity: .7; } }
.ep-pad { fill: url(#ep-pad); stroke: #e6ecee; stroke-width: 1.4; }
.ep-pencil-body { fill: url(#ep-handle); stroke: rgb(255 255 255 / .5); stroke-width: 1; }
.ep-pencil-tip { fill: #c9d1d4; stroke: #6c777c; stroke-width: 1; }
.ep-lab { font-family: var(--font-sans); font-size: 21px; font-weight: 500; fill: #c9d4d8; paint-order: stroke; stroke: rgb(7 10 12 / .8); stroke-width: 5px; stroke-linejoin: round; }
.ep-lead { fill: none; stroke: rgb(234 240 241 / .45); stroke-width: 1.2; }
`;

/** Gradient definitions used by the figure (once per SVG). */
export const BODY_DEFS = `
  <linearGradient id="nb-skin" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#6f8187"/><stop offset=".28" stop-color="#b6c4c8"/><stop offset=".5" stop-color="#cfd9dc"/><stop offset=".72" stop-color="#b6c4c8"/><stop offset="1" stop-color="#6f8187"/>
  </linearGradient>
  <radialGradient id="nb-glow"><stop offset="0" stop-color="#fff7d6"/><stop offset=".25" stop-color="#ffd36b"/><stop offset=".6" stop-color="#ff7a3d" stop-opacity=".75"/><stop offset="1" stop-color="#ff4b3a" stop-opacity="0"/></radialGradient>
  <linearGradient id="nb-lung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c2cc"/><stop offset="1" stop-color="#d9849a"/></linearGradient>
  <radialGradient id="nb-heart" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff7a6b"/><stop offset=".7" stop-color="#c0303a"/><stop offset="1" stop-color="#7d1520"/></radialGradient>
  <linearGradient id="nb-muscle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b1f2b"/><stop offset=".5" stop-color="#e0505a"/><stop offset="1" stop-color="#9b1f2b"/></linearGradient>
  <linearGradient id="nb-burn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a3a1c" stop-opacity=".25"/><stop offset=".6" stop-color="#7a2a14" stop-opacity=".75"/><stop offset="1" stop-color="#4a1208" stop-opacity=".95"/></linearGradient>
  <radialGradient id="nb-metal" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#aab4b8"/><stop offset="1" stop-color="#4b5559"/></radialGradient>
  <radialGradient id="ep-tipglow"><stop offset="0" stop-color="#fffbe8"/><stop offset=".3" stop-color="#ffd36b"/><stop offset="1" stop-color="#ff5a2a" stop-opacity="0"/></radialGradient>
  <linearGradient id="ep-pad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b8ad6"/><stop offset="1" stop-color="#1f4f9a"/></linearGradient>
  <linearGradient id="ep-handle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset="1" stop-color="#a9b3b7"/></linearGradient>
`;

const heartPath = (x, y, s) => `M${f1(x)} ${f1(y + s * 0.9)} C${f1(x - s * 1.25)} ${f1(y + s * 0.15)} ${f1(x - s * 1.05)} ${f1(y - s * 0.95)} ${f1(x - s * 0.2)} ${f1(y - s * 0.6)} C${f1(x + s * 0.1)} ${f1(y - s * 1.05)} ${f1(x + s * 1.15)} ${f1(y - s * 0.75)} ${f1(x + s * 0.95)} ${f1(y + s * 0.05)} C${f1(x + s * 0.8)} ${f1(y + s * 0.55)} ${f1(x + s * 0.35)} ${f1(y + s * 0.75)} ${f1(x)} ${f1(y + s * 0.9)} Z`;

/**
 * The standing figure (front view) as an SVG group.
 *   bodyFigure({ cx, top, h, leads: true|false, state: 's-letgo …', extra })
 * leads: draw the two hand electrodes wired to an AC source (the LEC36/LEC40
 * figure); label: text under the source (e.g. '60 Hz / 1-3 s').
 */
export function bodyFigure({ cx = 480, top = 30, h = 480, leads = false, label = '', state = '', cls = '' } = {}) {
  const G = { cx, top, h };
  const P = (x, y) => figPt(G, x, y);
  const pts = (list) => list.map(([x, y]) => P(x, y));
  const R = pts(HALF), L = pts(HALF.slice(0, -1).reverse().map(([x, y]) => [-x, y]));
  const outline = smoothPath([...R, ...L]);
  const [hx, hy] = P(0, 0.062);
  const side = (fn) => fn(1) + fn(-1);
  const nervePts = (s) => [[0.004 * s, 0.14], [0.06 * s, 0.165], [0.122 * s, 0.19], [0.146 * s, 0.29], [0.158 * s, 0.39], [0.178 * s, 0.47], [0.194 * s, 0.56], [0.196 * s, 0.592]];
  const legPts = (s) => [[0.004 * s, 0.53], [0.05 * s, 0.60], [0.058 * s, 0.70], [0.054 * s, 0.80], [0.044 * s, 0.93]];
  const armNerve = (s) => smoothPath(pts(nervePts(s)), false);
  const legNerve = (s) => smoothPath(pts(legPts(s)), false);
  const ribs = [0.22, 0.26, 0.30, 0.34].map((y) => side((s) => { const a = P(0.004 * s, y), b = P(0.07 * s, y + 0.012), c = P(0.088 * s, y + 0.03); return `M${a} Q${b} ${c}`; })).join(' ');
  const spine = `M${P(0, 0.115)} L${P(0, 0.54)}`;
  const nerves = `<path class="nb-nerve" d="${spine} ${ribs} ${legNerve(1)} ${legNerve(-1)}"/><path class="nb-nerve nb-nerve--arm" d="${armNerve(1)} ${armNerve(-1)}"/>`;
  const imp = `<path class="nb-imp" d="${armNerve(1)}"/><path class="nb-imp" d="${armNerve(-1)}" style="animation-delay:-.5s"/><path class="nb-imp" d="M${P(0, 0.54)} L${P(0, 0.115)}" style="animation-delay:-.9s"/><path class="nb-imp" d="${legNerve(1)}" style="animation-delay:-.3s"/><path class="nb-imp" d="${legNerve(-1)}" style="animation-delay:-1.1s"/>`;
  const [bx, by] = P(0.002, 0.044);
  const brain = `<ellipse class="nb-brain" cx="${bx}" cy="${by}" rx="${f1(0.037 * h)}" ry="${f1(0.03 * h)}"/>
    <path class="nb-gyri" d="M${P(-0.026, 0.04)} q${f1(0.01 * h)} ${f1(-0.012 * h)} ${f1(0.02 * h)} 0 t${f1(0.02 * h)} 0 t${f1(0.02 * h)} 0 M${P(-0.02, 0.058)} q${f1(0.012 * h)} ${f1(-0.01 * h)} ${f1(0.022 * h)} 0 t${f1(0.02 * h)} 0"/>`;
  const lung = (s) => { const q = (x, y) => P(x * s, y).join(' '); return `<path d="M${q(0.017, 0.205)} C${q(0.06, 0.188)} ${q(0.092, 0.262)} ${q(0.084, 0.322)} C${q(0.072, 0.338)} ${q(0.036, 0.336)} ${q(0.016, 0.318)} C${q(0.02, 0.29)} ${q(0.014, 0.24)} ${q(0.017, 0.205)} Z"/>`; };
  const lungs = `<g class="nb-lungs">${lung(1)}${lung(-1)}<path class="nb-bronch" d="M${P(0, 0.165)} L${P(0, 0.205)} M${P(0, 0.205)} L${P(0.03, 0.235)} M${P(0, 0.205)} L${P(-0.03, 0.235)}"/></g>`;
  const [hcx, hcy] = P(0.016, 0.288);
  const heart = `<g class="nb-heart"><path d="${heartPath(hcx, hcy, 0.03 * h)}"/></g>`;
  const muscle = (s) => { const [ux, uy] = P(0.143 * s, 0.302), [fx, fy] = P(0.172 * s, 0.462); return `<ellipse class="nb-muscle" cx="${ux}" cy="${uy}" rx="${f1(0.016 * h)}" ry="${f1(0.056 * h)}" transform="rotate(${-5 * s} ${ux} ${uy})"/><ellipse class="nb-muscle" cx="${fx}" cy="${fy}" rx="${f1(0.014 * h)}" ry="${f1(0.05 * h)}" transform="rotate(${-15 * s} ${fx} ${fy})" style="animation-delay:.2s"/>`; };
  const site = (kind, x, y, r) => side((s) => { const [a, b] = P(x * s, y); return `<circle class="nb-site nb-site--${kind}" cx="${a}" cy="${b}" r="${f1(r * h)}"/>`; });
  const one = (kind, x, y, r) => { const [a, b] = P(x, y); return `<circle class="nb-site nb-site--${kind}" cx="${a}" cy="${b}" r="${f1(r * h)}"/>`; };
  const sites = site('hand', 0.196, 0.592, 0.034) + site('forearm', 0.176, 0.47, 0.042) + site('shoulder', 0.105, 0.185, 0.038) + one('neck', 0, 0.138, 0.032) + one('brain', 0.002, 0.045, 0.04);
  const burns = side((s) => `<path class="nb-burn" d="${smoothPath(ARM.map(([x, y]) => P(x * s, y)))}"/>`);
  let leadSvg = '';
  if (leads) {
    const [sx, sy] = P(0, 0.80), r = 0.05 * h;
    const wire = (s) => { const [ex, ey] = P(0.197 * s, 0.596); const [wx, wy] = P(0.197 * s, 0.80); return `M${ex} ${ey + 0.016 * h} L${wx} ${wy} L${f1(sx + s * r)} ${wy}`; };
    const flow = (s) => { const [ex, ey] = P(0.197 * s, 0.596); const [wx, wy] = P(0.197 * s, 0.80); return s > 0 ? `M${f1(sx + r)} ${wy} L${wx} ${wy} L${ex} ${ey}` : `M${ex} ${ey} L${wx} ${wy} L${f1(sx - r)} ${wy}`; };
    leadSvg = `<path class="nb-lead" d="${wire(1)} ${wire(-1)}"/><path class="nb-lead-core" d="${wire(1)} ${wire(-1)}"/>
      <path class="nb-flowdots" d="${flow(1)}"/><path class="nb-flowdots" d="${flow(-1)}"/>
      ${side((s) => { const [ex, ey] = P(0.197 * s, 0.594); return `<circle class="nb-electrode" cx="${ex}" cy="${ey}" r="${f1(0.016 * h)}"/>`; })}
      <g class="nb-src"><circle cx="${sx}" cy="${sy}" r="${f1(r)}"/><path d="M${f1(sx - r * 0.62)} ${sy} C${f1(sx - r * 0.4)} ${f1(sy - r * 0.62)} ${f1(sx - r * 0.18)} ${f1(sy - r * 0.62)} ${sx} ${sy} S${f1(sx + r * 0.4)} ${f1(sy + r * 0.62)} ${f1(sx + r * 0.62)} ${sy}"/></g>
      ${label ? `<text class="nb-srclab" x="${f1(sx - r - 14)}" y="${f1(sy + r + 8)}" text-anchor="end">${label}</text>` : ''}`;
  }
  return `<g class="nb ${state} ${cls}">
    <path class="nb-skin-rim" d="${outline}"/>
    <path class="nb-skin" d="${outline}"/>
    <ellipse class="nb-skin" cx="${hx}" cy="${hy}" rx="${f1(0.05 * h)}" ry="${f1(0.064 * h)}"/>
    ${burns}${nerves}${imp}${brain}${lungs}${heart}${side(muscle)}${sites}${leadSvg}
  </g>`;
}

/* ---- ESU + cables + patient (LEC28 / LEC37 / LEC38 / LEC41 picture) ---- */
// The unit is the photoreal img/lesson_esu.jpg (as in circuit.js); connector
// centres were measured on that image (fractions of its width / height).
export const EP = {
  E: { x: 14, y: 196, w: 452, h: 254.25 },
  fig: { cx: 712, top: 32, h: 488 },
};
const ePt = (fx, fy) => [f1(EP.E.x + fx * EP.E.w), f1(EP.E.y + fy * EP.E.h)];
export const EP_PTS = (() => {
  const F = EP.fig;
  const T = figPt(F, 0.046, 0.392);           // active electrode tip on the abdomen
  const Pd = figPt(F, -0.062, 0.655);          // dispersive pad centre on the thigh
  return { T, Pd, act: ePt(0.7945, 0.716), ret: ePt(0.6185, 0.716) };
})();

/**
 * The electrosurgical circuit with the standing patient. Returns SVG markup
 * (no <svg> wrapper) in the 960x540 space. `state`: 'ep s-flow' etc. on the
 * root group; `labels`: draw the callouts (active / dispersive electrode).
 */
export function esuPatient({ state = '', labels = true, extra = '' } = {}) {
  const { T, Pd, act, ret } = EP_PTS;
  const F = EP.fig;
  // pencil: from the tip up and to the right
  const ang = -52 * Math.PI / 180, len = 150;
  const back = [f1(T[0] + Math.cos(ang) * len), f1(T[1] + Math.sin(ang) * len)];
  const pencil = `<g class="ep-pencil" transform="translate(${T[0]} ${T[1]}) rotate(${-52})">
      <path class="ep-pencil-tip" d="M0 0 L22 -3 L22 3 Z"/>
      <rect class="ep-pencil-body" x="22" y="-8" width="${len - 22}" height="16" rx="8"/>
      <rect x="48" y="-5" width="16" height="7" rx="3.5" fill="#f5b83a"/><rect x="70" y="-5" width="16" height="7" rx="3.5" fill="#3b78e7"/>
    </g>`;
  // active cable: down from the connector, under the patient's feet, up the
  // right-hand side and into the back of the pencil (clear of the figure)
  const activeCable = `M${act[0]} ${act[1] + 8} C${act[0] + 4} ${act[1] + 118} ${act[0] + 250} ${f1(F.top + F.h + 12)} ${f1(F.cx + 70)} ${f1(F.top + F.h + 8)} C${f1(F.cx + 190)} ${f1(F.top + F.h + 4)} ${f1(F.cx + 206)} ${f1(F.top + F.h * 0.62)} ${f1(F.cx + 196)} ${f1(F.top + F.h * 0.4)} C${f1(F.cx + 186)} ${f1(F.top + F.h * 0.2)} ${f1(back[0] + 60)} ${f1(back[1] - 52)} ${back[0]} ${back[1]}`;
  const padW = 0.05 * F.h, padH = 0.085 * F.h;
  const returnCable = `M${f1(Pd[0] - padW * 0.3)} ${f1(Pd[1] + padH / 2)} C${f1(Pd[0] - 40)} ${f1(Pd[1] + 150)} ${ret[0] + 120} ${ret[1] + 150} ${ret[0]} ${ret[1] + 8}`;
  // current fan: tip -> across the pad
  const fanEnds = [-0.4, -0.13, 0.13, 0.4].map((k) => [f1(Pd[0] + k * padW * 1.6), f1(Pd[1] + k * padH * 0.4)]);
  const fan = fanEnds.map(([x, y], i) => `M${T[0]} ${T[1]} C${f1(T[0] + 6 + i * 4)} ${f1(T[1] + 50)} ${f1(x + 14 - i * 6)} ${f1(y - 70)} ${x} ${y}`).join(' ');
  const cone = `<path class="ep-cone" d="M${T[0]} ${T[1]} L${f1(Pd[0] - padW * 0.9)} ${f1(Pd[1] - padH * 0.2)} Q${Pd[0]} ${f1(Pd[1] + padH * 0.6)} ${f1(Pd[0] + padW * 0.9)} ${f1(Pd[1] + padH * 0.15)} Z" fill="url(#ep-cone-u)"/>`;
  return `<g class="ep ${state}">
    <image href="img/lesson_esu.jpg" x="${EP.E.x}" y="${EP.E.y}" width="${EP.E.w}" height="${EP.E.h}" preserveAspectRatio="none" mask="url(#ep-esumask)"/>
    <path class="ep-cable ep-cable--shadow" d="${activeCable}"/><path class="ep-cable ep-cable--active" d="${activeCable}"/>
    <path class="ep-cable ep-cable--shadow" d="${returnCable}"/><path class="ep-cable ep-cable--return" d="${returnCable}"/>
    ${bodyFigure({ ...F, cls: 'ep-body' })}
    ${cone}
    <rect class="ep-pad" x="${f1(Pd[0] - padW / 2)}" y="${f1(Pd[1] - padH / 2)}" width="${f1(padW)}" height="${f1(padH)}" rx="6" transform="rotate(-8 ${Pd[0]} ${Pd[1]})"/>
    <path class="ep-fan" d="${fan}" stroke-width="3.4"/>
    <path class="ep-dots" d="${activeCable}"/>
    <path class="ep-dots" d="${returnCable}" style="animation-direction:reverse"/>
    ${pencil}
    <circle class="ep-tipglow" cx="${T[0]}" cy="${T[1]}" r="20"/>
    ${labels ? `<g class="ep-labels">
      <path class="ep-lead" d="M${f1(T[0] - 6)} ${f1(T[1] - 6)} L${f1(T[0] - 70)} ${f1(T[1] - 70)} L${f1(T[0] - 132)} ${f1(T[1] - 70)}"/>
      <text class="ep-lab" x="${f1(T[0] - 138)}" y="${f1(T[1] - 62)}" text-anchor="end">active electrode</text>
      <path class="ep-lead" d="M${f1(Pd[0] + padW / 2 + 4)} ${f1(Pd[1] + 10)} L${f1(Pd[0] + 64)} ${f1(Pd[1] + 64)} L${f1(Pd[0] + 96)} ${f1(Pd[1] + 64)}"/>
      <text class="ep-lab" x="${f1(Pd[0] + 102)}" y="${f1(Pd[1] + 70)}">dispersive<tspan x="${f1(Pd[0] + 102)}" dy="1.15em">electrode</tspan></text>
    </g>` : ''}
    ${extra}
  </g>`;
}

/** <defs> for esuPatient (cone gradient centred on the tip). */
export function esuPatientDefs() {
  const { T, Pd } = EP_PTS;
  const r = Math.hypot(Pd[0] - T[0], Pd[1] - T[1]) * 1.05;
  const E = EP.E;
  return `${BODY_DEFS}<radialGradient id="ep-soft" cx="50%" cy="46%" r="50%"><stop offset=".7" stop-color="#fff"/><stop offset=".9" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="ep-esumask" maskUnits="userSpaceOnUse" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}"><rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" fill="url(#ep-soft)"/></mask>
    <radialGradient id="ep-cone-u" cx="${T[0]}" cy="${T[1]}" r="${f1(r)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd36b" stop-opacity=".9"/><stop offset=".25" stop-color="#ff7a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff4b3a" stop-opacity="0.04"/></radialGradient>`;
}

/** Whole <svg> for a figure scene. */
export const figureSvg = (inner, { defs = BODY_DEFS, viewBox = '0 0 960 540', cls = '' } = {}) =>
  `<svg class="sc-svg ${cls}" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><defs>${defs}</defs><style>${BODY_CSS}</style>${inner}</svg>`;

/* =================================================================== lesson content */

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });

const clips = {
  c24_1a: c('fbfa19902eecc6f4.wav', 5.65, 'LEC35', '24-1a', [
    [0.0, 5.58, 'By its nature, the human nervous system uses electricity to perform its many functions.'],
  ], [[1.6, 'nerves']]),
  c24_1b: c('85f996d34867617c.wav', 10.31, 'LEC35', '24-1b', [
    [0.03, 4.7, 'controlling and regulating cardiac systems, respiratory systems,'],
    [4.33, 10.26, 'endocrine systems, mediating reflexes and metabolism, among other critical functions.'],
  ], [[0, 'nerves'], [0, 'text'], [1.65, 'heart'], [2.77, 'lungs'], [4.33, 'endocrine'], [6.44, 'reflexes'], [7.21, 'metabolism']]),
};

// Graph of 60 Hz, 1-3 s current effects (LEC36, redrawn from the original
// bitmap "Off" #65). Each bar: the range read off the original's log axis, in
// decades from 1 mA (0 = 1 mA, 1 = 10 mA, ... 5 = 100 A); `open` = the bar's
// line runs on past the right edge in 1998. Labels are the original's.
const LEVELS = [
  { key: 'perception', label: 'Threshold of perception', from: -0.31, to: 0.72, row: 0, color: '#2f9e4f',
    cap: 'The threshold of perception is the minimum current that an individual can detect.' },
  { key: 'letgo', label: 'Let-go current', from: 0.81, to: 1.86, row: 1, color: '#e89a1a',
    cap: 'The "let-go" level of current produces involuntary contraction of muscles, preventing the subject from a voluntary withdrawal from the current source.' },
  { key: 'respiratory', label: 'Respiratory paralysis, fatigue, pain', from: 1.11, to: 5.3, row: 2, color: '#2f5fd6', open: true,
    cap: 'This level of current can cause involuntary contraction of the respiratory muscles, causing respiratory arrest if the current is not interrupted.' },
  { key: 'fibrillation', label: 'Ventricular fibrillation', from: 1.77, to: 2.79, row: 3, color: '#d62c2c',
    cap: 'This level of current can disrupt the normal propagation of electrical signals through heart muscle. The resultant fibrillation produces an uncoordinated beating of the heart which is insufficient to supply blood to the body.' },
  { key: 'contraction', label: 'Sustained myocardial contraction', from: 3.02, to: 5.3, row: 4, color: '#c2410c', open: true,
    cap: 'This level of current contracts the entire heart muscle. Pumping is arrested.' },
  { key: 'burns', label: 'Burns, Injury', from: 3.78, to: 5.3, row: 5, color: '#6d28d9', open: true,
    cap: 'Resistive heating occurs at these high levels of current. Severe burns at contact points. Entire nervous system loses functional excitability.' },
];
// Graph geometry in the 960x540 viewBox.
const GR = { x0: 404, x1: 936, base: 470, dec: 89, d0: -0.55, rowH: 45, barH: 31 };
const gx = (d) => f1(GR.x0 + (d - GR.d0) * GR.dec);
// The labelled box of each bar: as wide as its label, centred on its range when
// the range is closed, starting at the range for open ranges, kept on the stage.
// Phones grow the bar labels to 11.5 px (screens/lesson.js): the boxes are sized for that.
const CHAR_W = typeof matchMedia === 'function' && matchMedia('(max-width: 760px)').matches ? 15.5 : 8.6;
const labelBox = (l) => {
  const xs = gx(l.from), xe = Math.min(gx(l.to), GR.x1);
  const w = Math.max(xe - xs, l.label.length * CHAR_W + 26);
  let x = l.open ? xs : (xs + xe) / 2 - w / 2;
  x = Math.max(GR.x0 - 30, Math.min(x, 954 - w));
  const y = GR.base - 30 - (l.row + 1) * GR.rowH + 6;
  return { x: f1(x), y, w: f1(w), h: GR.barH, xs, xe };
};
const pct = (b) => ({ x: +(b.x / 9.6).toFixed(2), y: +(b.y / 5.4).toFixed(2), w: +(b.w / 9.6).toFixed(2), h: +(b.h / 5.4).toFixed(2) });

function graphSvg() {
  const ticks = [];
  for (let d = -1; d <= 5; d++) for (let k = 1; k < 10; k++) {
    const v = d + Math.log10(k); if (v < GR.d0 || gx(v) > GR.x1) continue;
    ticks.push(`<path d="M${gx(v)} ${GR.base} v${k === 1 ? -14 : -7}"/>`);
  }
  const labs = ['1 mA', '10 mA', '100 mA', '1 A', '10 A', '100 A'].map((t, i) => `<text x="${gx(i)}" y="${GR.base + 30}" text-anchor="middle">${t}</text>`).join('');
  // all range lines first (behind every label box), then the boxes
  const legs = LEVELS.map((l) => {
    const b = labelBox(l);
    return `<path class="ns-leg" data-key="${l.key}" d="M${b.xs} ${b.y + b.h} V${GR.base}${l.open ? ` M${f1(b.x + b.w)} ${b.y + b.h / 2} H${GR.x1 + 8}` : ` M${b.xe} ${b.y + b.h} V${GR.base}`}"/>`;
  }).join('');
  const bars = LEVELS.map((l) => {
    const b = labelBox(l);
    return `<g class="ns-bar" data-key="${l.key}" style="--c:${l.color}">
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="9"/>
      <text x="${f1(b.x + b.w / 2)}" y="${b.y + b.h / 2 + 6}" text-anchor="middle">${l.label}</text></g>`;
  }).join('');
  return `<g class="ns-graph">
    <g class="ns-axis"><path d="M${GR.x0 - 10} ${GR.base} H${GR.x1 + 6}"/>${ticks.join('')}</g>
    <g class="ns-ticklabs">${labs}</g>
    ${legs}${bars}
    <text class="ns-ref" x="${GR.x1 + 4}" y="${GR.base + 58}" text-anchor="end">Ref: Medical Instrumentation, J.G. Webster, pgs 752-755, Houghton-Mifflin, 1992.</text>
  </g>`;
}

const FIG36 = { cx: 200, top: 96, h: 400 };

// LEC36 scene: figure + graph; the figure follows the hovered/selected graph
// bar (the question's hotspots) or, during the narration, the beats.
function effectsScene() {
  let root = null, hovered = null, picked = null; const mounts = [];
  const setState = (key) => {
    const g = root?.querySelector('.nb');
    if (!g) return;
    g.setAttribute('class', `nb ${key ? `s-${key}` : ''}`);
    root.querySelectorAll('.ns-bar, .ns-leg').forEach((b) => b.classList.toggle('is-on', b.dataset.key === key));
    const cap = root.querySelector('.ns-cap');
    const lv = LEVELS.find((l) => l.key === key);
    cap.textContent = lv ? lv.cap : '';
    cap.classList.toggle('is-shown', !!lv);
  };
  return custom({
    mount(el, api) {
      el.classList.add('ns-effects');
      el.innerHTML = `${figureSvg(`${bodyFigure({ ...FIG36, leads: true, label: '60 Hz / 1-3 s' })}${graphSvg()}`, { cls: 'ns-svg' })}
        <p class="ns-cap" aria-hidden="true"></p>`;
      root = el;
      // Follow the explore hotspots (rollover in 1998; hover, focus or select here).
      const hk = (e) => e.target.closest?.('.ls-hot')?.dataset.hot;
      // A step's scene object can be re-mounted before the previous mount is
      // destroyed (the player cross-fades): keep listeners per mount.
      const off = []; mounts.push(off);
      const on = (type, fn) => { api.stage.addEventListener(type, fn, true); off.push(() => api.stage.removeEventListener(type, fn, true)); };
      on('pointerover', (e) => { const k = hk(e); if (k) { hovered = k; setState(k); } });
      on('pointerout', (e) => { if (hk(e)) { hovered = null; setState(picked); } });
      on('focusin', (e) => { const k = hk(e); if (k) { hovered = k; setState(k); } });
      on('click', (e) => { const k = hk(e); if (k) { picked = k; setState(k); } });
    },
    update(t, api) {
      if (hovered || picked) return;
      const order = ['burns', 'contraction', 'fibrillation', 'respiratory', 'letgo', 'perception'];
      setState(order.find((k) => api.beats.has(k)) || null);
    },
    destroy() { (mounts.shift() || []).forEach((f) => f()); },
  });
}

// LEC35 scene: the figure, its nervous system lit as the narration names it;
// the functions listed on the 1998 slide are revealed as they are spoken.
const SYSTEMS = [['heart', 'cardiac system'], ['lungs', 'respiratory system'], ['endocrine', 'endocrine system'], ['reflexes', 'reflexes'], ['metabolism', 'metabolism']];
function introScene() {
  let g = null;
  return custom({
    mount(el) {
      el.classList.add('ns-intro');
      el.innerHTML = `${figureSvg(`${bodyFigure({ cx: 700, top: 36, h: 470 })}
        <g class="ns-tags">
          <g data-at="heart" class="ns-tag"><path d="M722 168 L782 128 H824"/><text x="830" y="135">cardiac</text></g>
          <g data-at="lungs" class="ns-tag"><path d="M670 152 L622 112 H578"/><text x="572" y="119" text-anchor="end">respiratory</text></g>
        </g>`, { cls: 'ns-svg' })}
        <ul class="ns-sys" role="list">${SYSTEMS.map(([k, t]) => `<li data-at="${k}">${t}</li>`).join('')}</ul>`;
      g = el.querySelector('.nb');
    },
    update(t, api) {
      const s = ['nerves', 'heart', 'lungs'].filter((b) => api.beats.has(b)).map((b) => `s-${b}`).join(' ');
      g.setAttribute('class', `nb ${s}`);
    },
  });
}

const glossary = {};

const steps = [
  {
    id: 'intro', movie: 'LEC35', title: 'Electricity and the nervous system', heading: 'Electrosurgery and the human nervous system',
    clips: ['c24_1a', 'c24_1b'],
    scene: introScene(),
    slide: [
      { text: 'The human nervous system controls and regulates the cardiac system, respiratory system, endocrine system, mediates reflexes and metabolism among other critical functions.', at: 'text' },
    ],
    alt: 'A standing human figure whose nervous system (brain, spinal cord and nerves to the arms and legs) lights up with travelling impulses; the heart and lungs appear as the narration names the cardiac and respiratory systems.',
  },
  {
    id: 'effects', movie: 'LEC36', title: 'Current effects at different levels', heading: 'Electrosurgery and the human nervous system',
    // HALL5.mov is the narration of this screen (audio-only QuickTime): an
    // audioOnly video step (no archival frame; the scene shows the graph). Its
    // video track runs 60.8 s but the sound ends at 30.43 s: the step ends at
    // video.dur. Captions/beats in video seconds.
    video: { src: 'HALL5.mp4', w: 40, h: 32, dur: 30.433, audioOnly: true, source: 'HALL5.mov (narration track)',
      captions: [
        [0.05, 5.84, 'The introduction of an externally applied electric current can have devastating effects on the human nervous system,'],
        [6.52, 8.4, 'even in small amounts.'],
        [9.18, 13.9, 'Most individuals can perceive as little as 1 milliamp of current passing through their fingertips.'],
        [14.12, 19.2, '20 milliamps will cause strong involuntary contractions of the muscles,'],
        [19.13, 22.1, 'pain and possible respiratory arrest.'],
        [22.28, 26.9, 'As little as 75 milliamps can cause the heart to fibrillate.'],
        [27.1, 30.3, 'Point to the graph to view current effects at different levels.'],
      ],
      beats: [[11.0, 'perception', 14.1], [14.12, 'letgo', 19.6], [19.65, 'respiratory', 22.28], [22.28, 'fibrillation', 27.1]] },
    scene: effectsScene(),
    slide: [{ text: 'Point to graph to view current effects at different levels.' }],
    question: {
      type: 'explore',
      prompt: 'Point to graph to view current effects at different levels.',
      hint: 'Select each bar of the graph (60 Hz current, 1-3 s).',
      groupLabel: 'Current effects graph',
      // hotspots a little taller than the label boxes (easier to hit on a phone)
      hotspots: LEVELS.map((l) => { const b = labelBox(l); return { key: l.key, label: l.label, info: l.cap, ...pct({ ...b, y: b.y - 6, h: b.h + 12 }) }; }),
    },
    alt: 'A figure holding an electrode in each hand, wired to a 60 hertz source (1 to 3 seconds), beside a graph of current effects on a logarithmic scale from 1 milliamp to 100 amps: threshold of perception (around 1 milliamp), let-go current (about 10 to 100 milliamps), respiratory paralysis, fatigue and pain (from about 10 milliamps up), ventricular fibrillation (about 100 milliamps to 1 amp), sustained myocardial contraction (from about 1 amp up) and burns and injury (from several amps up). The figure shows each effect: tingling hands, contracting arm muscles, labouring lungs, a fibrillating heart, an arrested heart, burned arms.',
  },
];

export default {
  id: 'nervous-system',
  progressId: 'hall.nerve.intro',
  css: new URL('./nervous-system.css', import.meta.url).href,
  sourceNote: 'Narration (including the HALL5 soundtrack) and on-screen text from the 1998 disc (LEC35, LEC36). Captions transcribed from the original audio; figure and graph redrawn from the original screens.',
  glossary,
  clips,
  steps,
};
