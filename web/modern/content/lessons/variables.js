// "Variables affecting output": lesson module for #/lesson/variables
// (catalog id lab.esu.variables). Lesson-module contract: web/modern/AUTHORING.md.
//
// Source: 1998 Director movies BIO10-BIO14C. BIO10 (narration "Bio-4") lists the
// five variables on the notebook; BIO11 ("bio-5") and BIO12 ("bio-6") open a large
// notebook with a picture of the ESU cabled to a patient and add the impedance
// labels Zs, Za, Zt, Zc and their ranges as they are spoken (score DELAY frames);
// BIO13, BIO14, BIO14B and BIO14C each play one QuickTime clip in the bench
// oscilloscope beside a notebook page. BIO10 sets gvaraffect = 1, BIO14/14B/14C
// set it to 2. No in-lesson questions; the interactions are the VCR buttons
// (= the player's transport) and the glossary words (reproduced as [[word|key]]).
//
// Presentation: BIO10 = the five variables as cards revealed on the spoken word;
// BIO11/BIO12 = the electrosurgical circuit redrawn with the course's ESU and
// surgical-field art (as in #/lesson/circuit) with the four impedances placed
// where the original placed them (generator, arc at the active tip, tissue,
// dispersive-pad contact); video steps = archival footage + a glass panel that
// restates the notebook page (tissue impedance table as range bars; air vs fluid;
// ball vs needle electrode; technique), sharing the scope/panel kit and the CSS
// of ./waveforms.js. Every number shown is on the 1998 notebook or in its narration.
//
// Captions: whisper small.en word timings, proofread against the notebook text.
// edits: "Impedence" -> "Impedance" (BIO13 table heading; the narration says
//        "impedance"); "However, If the active electrode" -> "However, if ..." (BIO14C).
// Not reproduced: BIO11 cast members 37-40 ("Effect of Impedance on Arc
// Production", "200 V peak ...") are not placed in the BIO11 score (never shown).
// BIO13's glossary hotspots (sprites 26-28 -> I1) exist only in its TERMS frames,
// not on the main frame, so the 1998 page had no working glossary word: none linked.

import { custom } from '../../lib/scenes.js';
import { panel, clip, GLOSSARY } from './waveforms.js';

const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cue = (o = {}) => `${o.at ? ` data-at="${e(o.at)}"` : ''}${o.hl ? ` data-hl="${e(o.hl)}"` : ''}`;

/* ================================================================== glossary (1998 TERMS, verbatim) */

const glossary = {
  ...GLOSSARY,
  impedance: { code: 'I1' },
  active: { code: 'A1' },
  generator: { code: 'G1' },
  ohm: { code: 'R1' },
  electrosurgery: { code: 'E1' },
  current: { code: 'C7' },
  electrode: { code: 'E2' },
  density: { code: 'C8' },
};
// (R1: the TERMS card draws the ohm symbol as a separate bitmap, shown here as "Ω".)

/* ================================================================== BIO10: the five variables */

const FACTORS = [
  { at: 'f1', text: '1. electrical [[impedances|impedance]]', plain: 'electrical impedances',
    icon: '<path d="M8 32 H20 L25 20 L33 44 L41 20 L49 44 L54 32 H72"/>' },
  { at: 'f2', text: '2. tissue density and vascularization', plain: 'tissue density and vascularization',
    icon: '<circle cx="24" cy="24" r="9"/><circle cx="46" cy="22" r="8"/><circle cx="34" cy="42" r="9"/><circle cx="56" cy="42" r="7"/><path d="M8 54 C24 46 40 58 72 48" class="vf-red"/>' },
  { at: 'f3', text: '3. presence of a fluid medium', plain: 'presence of a fluid medium',
    icon: '<path d="M40 8 V34"/><path d="M36 34 H44 V40 H36 Z"/><path d="M8 40 C16 36 24 44 32 40 S48 36 56 40 S68 44 72 40" class="vf-blue"/><path d="M8 52 C16 48 24 56 32 52 S48 48 56 52 S68 56 72 52" class="vf-blue"/>' },
  { at: 'f4', text: '4. [[active electrode|active]] size', plain: 'active electrode size',
    icon: '<path d="M24 8 V44"/><path d="M24 44 L24 54"/><path d="M52 8 V38"/><circle cx="52" cy="46" r="8"/>' },
  { at: 'f5', text: '5. surgical technique (duration, speed and depth of application)', plain: 'surgical technique (duration, speed and depth of application)',
    icon: '<circle cx="24" cy="24" r="14"/><path d="M24 15 V24 L31 28"/><path d="M46 48 H72 M64 40 L72 48 L64 56"/><path d="M14 56 H40"/>' },
];

function factorsScene() {
  return custom({
    images: ['img/area_biomed.jpg'],
    mount(el) {
      el.classList.add('wf-scene', 'vf');
      el.innerHTML = `
        <div class="wf-backdrop" aria-hidden="true"><img src="img/area_biomed.jpg" alt="" decoding="async"></div>
        <ol class="vf-cards" aria-hidden="true">${FACTORS.map((f, i) => `
          <li class="vf-card" data-at="${f.at} ${FACTORS.slice(i + 1).map((g) => g.at).join(' ')}" data-hl="${f.at}">
            <span class="vf-card__n">${i + 1}</span>
            <svg class="vf-card__icon" viewBox="0 0 80 64" focusable="false">${f.icon}</svg>
            <span class="vf-card__t">${e(f.plain)}</span>
          </li>`).join('')}</ol>`;
    },
  });
}

/* ================================================================== BIO11/BIO12: the circuit with impedances */

// Geometry shared with #/lesson/circuit (same generated art, same 960x540 stage):
// E = img/lesson_esu.jpg (16:9), F = img/lesson_field.jpg (4:3, cables leave left).
const E = { x: 8, y: 150, w: 500, h: 281.25 };
const F = { x: 548, y: 96, w: 412, h: 309 };
const ep = (fx, fy) => [+(E.x + fx * E.w).toFixed(1), +(E.y + fy * E.h).toFixed(1)];
const fp = (fx, fy) => [+(F.x + fx * F.w).toFixed(1), +(F.y + fy * F.h).toFixed(1)];
const pct = ([x, y]) => [+(x / 9.6).toFixed(2), +(y / 5.4).toFixed(2)];

function circuitSvg() {
  const [ax, ay] = ep(0.7945, 0.716), [rx, ry] = ep(0.6185, 0.716);
  const blueExit = fp(0, 0.505), greyExit = fp(0, 0.958);
  const tip = fp(0.459, 0.347), handle = fp(0.228, 0.41), padC = fp(0.266, 0.829);
  const inField = (pts) => pts.map(([x, y]) => fp(x, y).join(' ')).join(' L');
  const activeCable = `M${ax} ${ay + 8} C${ax + 4} ${ay + 62} ${ax + 70} ${ay + 66} ${ax + 92} ${ay + 6} S${blueExit[0] - 26} ${blueExit[1] + 2} ${blueExit[0] + 4} ${blueExit[1]}`;
  const returnTail = `C${greyExit[0] - 60} ${greyExit[1] + 70} ${rx + 30} ${ry + 110} ${rx} ${ry + 8}`;
  const returnCable = `M${greyExit[0] + 4} ${greyExit[1]} ${returnTail}`;
  const activePath = `${activeCable} L${inField([[0.09, 0.543], [0.138, 0.529], [0.18, 0.46], [0.205, 0.418]])} L${handle.join(' ')} L${tip.join(' ')}`;
  const tissuePath = `M${tip.join(' ')} Q${fp(0.43, 0.6).join(' ')} ${padC.join(' ')}`;
  const returnPath = `M${padC.join(' ')} L${inField([[0.228, 0.842], [0.172, 0.861], [0.103, 0.912], [0.041, 0.949]])} L${greyExit[0] + 4} ${greyExit[1]} ${returnTail}`;
  const ring = (p, r, at) => `<circle class="vi-ring" cx="${p[0]}" cy="${p[1]}" r="${r}"${cue({ at })}/>`;
  return `<svg class="sc-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="vi-soft" cx="50%" cy="50%" r="50%"><stop offset=".62" stop-color="#fff"/><stop offset=".86" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <radialGradient id="vi-soft-esu" cx="50%" cy="46%" r="50%"><stop offset=".7" stop-color="#fff"/><stop offset=".9" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="vi-fieldmask" maskUnits="userSpaceOnUse" x="${F.x - 10}" y="${F.y - 10}" width="${F.w + 20}" height="${F.h + 20}"><rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" fill="url(#vi-soft)"/></mask>
      <mask id="vi-esumask" maskUnits="userSpaceOnUse" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}"><rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" fill="url(#vi-soft-esu)"/></mask>
    </defs>
    <image href="img/lesson_field.jpg" x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" mask="url(#vi-fieldmask)" preserveAspectRatio="xMidYMid slice"/>
    <path class="vi-tissue" d="${tissuePath}"${cue({ at: 'zt' })}/>
    <path class="vi-cable vi-cable--shadow" d="${activeCable}"/><path class="vi-cable vi-cable--active" d="${activeCable}"/>
    <path class="vi-cable vi-cable--shadow" d="${returnCable}"/><path class="vi-cable vi-cable--return" d="${returnCable}"/>
    <image href="img/lesson_esu.jpg" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" mask="url(#vi-esumask)"/>
    <rect class="vi-plug" x="${ax - 13}" y="${ay - 7}" width="26" height="18" rx="4"/><rect class="vi-plug vi-plug--ret" x="${rx - 13}" y="${ry - 7}" width="26" height="18" rx="4"/>
    <g${cue({ at: 'path' })}><path class="sc-flow vi-flow" d="${activePath}"/><path class="sc-flow vi-flow" d="${tissuePath}"/><path class="sc-flow vi-flow" d="${returnPath}"/></g>
    <rect class="vi-ring vi-ring--esu" x="${E.x + 0.1 * E.w}" y="${E.y + 0.12 * E.h}" width="${0.8 * E.w}" height="${0.76 * E.h}" rx="22"${cue({ at: 'zs' })}/>
    ${ring(tip, 16, 'za')}${ring(fp(0.43, 0.6), 18, 'zt')}${ring(padC, 26, 'zc')}
  </svg>`;
}

// Impedance chip: dot at the point, leader, chip with Z + subscript and value lines.
const zchip = ({ p, z, sub, lines = [], at, side = 'right' }) => {
  const [x, y] = pct(p);
  return `<span class="sc-callout sc-callout--${side} vi-z" style="left:${x}%;top:${y}%"${cue({ at })}><span class="sc-callout__dot"></span><span class="sc-callout__line"></span><span class="sc-callout__chip vi-z__chip"><b class="vi-z__z">Z<sub>${e(sub)}</sub></b>${lines.map((l) => `<span class="vi-z__v"${cue({ at: l.at })}>${e(l.text)}</span>`).join('')}</span></span>`;
};

function impedanceScene({ values = false } = {}) {
  const za = values ? [{ text: '~ 600-1500 ohms when cutting', at: 'zacut zacoag zt zc' }, { text: '~ 50-300 ohms when coagulating', at: 'zacoag zt zc' }] : [];
  const chips = [
    zchip({ p: ep(0.5, 0.93), sub: 's', at: 'zs', side: 'right', lines: [{ text: '~ 200 - 500 ohms', at: 'zsv' }] }),
    zchip({ p: fp(0.459, 0.347), sub: 'a', at: 'za', side: 'left', lines: za }),
    zchip({ p: fp(0.43, 0.6), sub: 't', at: 'zt', side: 'left', lines: values ? [{ text: '~ 20-60 ohms', at: 'ztv zc' }] : [] }),
    zchip({ p: fp(0.266, 0.829), sub: 'c', at: 'zc', side: 'left', lines: values ? [{ text: '~ 10-100 ohms', at: 'zcv' }] : [] }),
  ];
  return custom({
    images: ['img/lesson_esu.jpg', 'img/lesson_field.jpg', 'img/area_biomed.jpg'],
    mount(el) {
      el.classList.add('wf-scene', 'vi');
      el.innerHTML = `<div class="wf-backdrop" aria-hidden="true"><img src="img/area_biomed.jpg" alt="" decoding="async"></div>
        ${circuitSvg()}
        <span class="sc-callout sc-callout--right vi-src" style="left:${pct(ep(0.12, 0.62))[0]}%;top:${pct(ep(0.12, 0.62))[1]}%" data-at="src"><span class="sc-callout__dot"></span><span class="sc-callout__line"></span><span class="sc-callout__chip">AC voltage source</span></span>
        ${chips.join('')}`;
    },
  });
}

/* ================================================================== video-step panels */

// BIO13: the 1998 table "Application of current in cut mode / Impedance range in
// ohms" as range bars (values verbatim; rows paired exactly as the table pairs them).
const TABLE = [
  ['prostate tissue', 'oral cavity', 400, 1700],
  ['liver tissue', 'muscle tissue', 1000, 2000],
  ['gall bladder', '', 1500, 2400],
  ['skin tissue', '', 1700, 2500],
  ['bowel tissue', '', 2500, 3000],
  ['mesentery', 'adipose tissue', 3000, 4200],
  ['scar tissue', 'adhesions', 3500, 4500],
];
function tableScene() {
  const max = 4500;
  const rows = TABLE.map(([a, b, lo, hi], i) => `<li class="vt-row" data-at="table" style="--i:${i}">
      <span class="vt-row__k">${e(a)}${b ? `<small>${e(b)}</small>` : ''}</span>
      <span class="vt-row__bar"><i style="left:${(lo / max * 100).toFixed(1)}%;width:${((hi - lo) / max * 100).toFixed(1)}%"></i></span>
      <span class="vt-row__v mono">${lo} - ${hi}</span></li>`).join('');
  return panel({
    title: 'Impedance range in ohms · cut mode',
    cls: 'vt',
    body: `<div class="vt-head"><span>Application of current in cut mode</span><span>Impedance range in ohms</span></div><ol class="vt-rows">${rows}</ol>`,
    foot: '* Biomedical Engineering Handbook, J.D. Bronzino editor, CRC Press, Inc, 1995',
  });
}

// Shared schematic parts (viewBox units): tissue block, electrodes, current lines.
const tissue = (x, y, w, h) => `<rect class="vx-tissue" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`;
const needle = (x, y0, y1) => `<path class="vx-shaft" d="M${x} ${y0} V${y1 - 14}"/><path class="vx-tip" d="M${x - 4} ${y1 - 14} L${x} ${y1} L${x + 4} ${y1 - 14} Z"/>`;
const ball = (x, y0, y1, r = 15) => `<path class="vx-shaft" d="M${x} ${y0} V${y1 - 2 * r}"/><circle class="vx-ball" cx="${x}" cy="${y1 - r}" r="${r}"/>`;
const fan = (x, y, n, spread, depth, o = {}) => `<g class="vx-current"${cue(o)}>${Array.from({ length: n }, (_, i) => { const dx = (i / (n - 1) - 0.5) * 2 * spread; return `<path d="M${x + (o.base ? (i / (n - 1) - 0.5) * o.base : 0)} ${y} Q${x + dx * 0.4} ${y + depth * 0.5} ${x + dx} ${y + depth}"/>`; }).join('')}</g>`;
const heat = (cx, cy, rx, ry, o = {}) => `<ellipse class="vx-heat${o.hot ? ' vx-heat--hot' : ''}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${cue(o)}/>`;
const wiggle = (x, y, dx, dy, o = {}) => `<path class="vx-hw" d="M${x} ${y} q${dx * 0.25 + 4} ${dy * 0.25} ${dx * 0.5} ${dy * 0.5} t${dx * 0.5} ${dy * 0.5}"${cue(o)}/>`;
const plab = (x, y, text, o = {}) => ({ x, y, text, ...o });

// BIO14: electrode in air vs immersed in a fluid medium.
function fluidScene() {
  const svg = [
    `<rect class="vx-fluid" x="312" y="40" width="276" height="300" rx="10"/>`,
    tissue(12, 200, 276, 140), tissue(312, 200, 276, 140),
    `<rect class="vx-air" x="12" y="40" width="276" height="160" rx="10"/>`,
    ball(150, 50, 202, 0.1).replace(/<circle[^>]*\/>/, ''), `<path class="vx-loop" d="M136 186 Q150 214 164 186"/>`,
    `<path class="vx-shaft" d="M450 50 V186"/><path class="vx-loop" d="M436 186 Q450 214 464 186"/>`,
    fan(150, 204, 5, 34, 70, { at: 'spread' }),
    fan(450, 204, 7, 92, 86, { at: 'spread' }),
    `<g${cue({ at: 'spread' })}>${[-1, 1].map((s) => `<path class="vx-current vx-current--fluid" d="M${450 + s * 14} 196 Q${450 + s * 70} 170 ${450 + s * 120} 150"/>`).join('')}</g>`,
    `<g${cue({ at: 'heat' })}>${wiggle(150, 196, 0, -60)}${wiggle(172, 196, 10, -50)}${[-1, 1].map((s) => wiggle(450 + s * 20, 194, s * 90, -20) + wiggle(450 + s * 24, 202, s * 110, 10)).join('')}</g>`,
  ].join('');
  return panel({
    title: '3. Effect of electrosurgery in a fluid medium',
    viewBox: '0 0 600 400', svg,
    labels: [
      plab(150, 6, 'air', { anchor: 'middle', tone: 'muted' }),
      plab(450, 6, 'fluid medium', { anchor: 'middle', tone: 'accent' }),
      plab(300, 352, 'fluid removes heat more efficiently', { anchor: 'middle', at: 'heat', tone: 'cut' }),
      plab(300, 378, 'current spreads out more', { anchor: 'middle', at: 'spread' }),
    ],
  });
}

// BIO14B: ball electrode (greater contact area) vs needle (smallest contact area).
function sizeScene() {
  const svg = [
    tissue(12, 190, 276, 150), tissue(312, 190, 276, 150),
    heat(150, 222, 76, 52, { at: 'low deep needle high' }),
    heat(450, 196, 14, 12, { hot: true, at: 'high' }),
    fan(150, 206, 7, 110, 120, { base: 26, at: 'low deep needle high' }),
    fan(450, 194, 7, 40, 128, { at: 'high' }),
    ball(150, 40, 206, 17), needle(450, 40, 194),
  ].join('');
  return panel({
    title: '4. Active electrode size',
    viewBox: '0 0 600 430', svg,
    labels: [
      plab(150, 6, 'ball electrode', { anchor: 'middle', at: 'ball low deep needle high', tone: 'accent' }),
      plab(450, 6, 'needle electrode', { anchor: 'middle', at: 'needle high', tone: 'accent' }),
      plab(150, 350, 'greater contact area', { anchor: 'middle', at: 'ball low deep needle high', cls: 'wf-lab--sm' }),
      plab(150, 374, 'lower current density', { anchor: 'middle', at: 'low deep needle high', cls: 'wf-lab--sm' }),
      plab(150, 398, 'deep coagulation', { anchor: 'middle', at: 'deep needle high', tone: 'coag', cls: 'wf-lab--sm' }),
      plab(450, 350, 'smallest contact area', { anchor: 'middle', at: 'needle high', cls: 'wf-lab--sm' }),
      plab(450, 374, 'highest current density', { anchor: 'middle', at: 'high', cls: 'wf-lab--sm' }),
      plab(450, 398, 'most rapid heating', { anchor: 'middle', at: 'high', tone: 'cut', cls: 'wf-lab--sm' }),
    ],
  });
}

// BIO14C: activation time, speed of movement, pressure.
function techniqueScene() {
  const row = (y, inner) => `<g transform="translate(0 ${y})">${tissue(12, 64, 576, 64)}${inner}</g>`;
  const svg = [
    row(0, `${heat(470, 68, 46, 30, { at: 'long move spread press' })}${heat(470, 68, 22, 14, { hot: true, at: 'long move spread press' })}${needle(470, 8, 66)}`),
    row(150, `<path class="vx-track" d="M300 68 H560"${cue({ at: 'spread press' })}/>${heat(430, 70, 130, 10, { at: 'spread press' })}${needle(560, 8, 66)}<path class="vx-move" d="M440 30 H530 M520 22 L530 30 L520 38"${cue({ at: 'move spread press' })}/>`),
    row(300, `${heat(470, 92, 22, 40, { hot: true, at: 'press' })}${needle(470, 4, 80)}<path class="vx-move" d="M500 4 V44 M492 34 L500 44 L508 34"${cue({ at: 'press' })}/>`),
  ].join('');
  return panel({
    title: '5. Surgical technique',
    viewBox: '0 0 600 450', svg,
    labels: [
      plab(12, 4, 'longer activation', { at: 'long move spread press', tone: 'accent' }),
      plab(12, 30, 'more energy, higher temperature', { at: 'long move spread press', cls: 'wf-lab--sm' }),
      plab(12, 154, 'moved across', { at: 'move spread press', tone: 'accent' }),
      plab(12, 180, 'greater area, less heat', { at: 'spread press', cls: 'wf-lab--sm' }),
      plab(12, 304, 'pressure', { at: 'press', tone: 'accent' }),
      plab(12, 330, 'energy driven down', { at: 'press', cls: 'wf-lab--sm' }),
    ],
  });
}

/* ================================================================== clips & steps */

const clips = {
  // BIO10 member 26 "Bio-4" (26.297 s)
  vars: { snd: '659a1f4c951552d0.wav', dur: 26.297, movie: 'BIO10', label: 'Bio-4',
    cues: [[0.0, 5.3, 'There are a number of factors that affect the electrosurgical unit power output'],
      [5.33, 7.9, 'and ultimately the surgical effect.'],
      [8.0, 11.6, 'These are varying electrical impedances,'],
      [11.71, 14.7, 'tissue density and vascularization,'],
      [14.84, 16.9, 'the presence of a fluid medium,'],
      [16.96, 20.5, 'electrode size and surgical technique,'],
      [20.65, 26.2, 'notably the duration, speed and depth of application.']],
    beats: [[9.68, 'f1'], [11.71, 'f2'], [15.28, 'f3'], [16.96, 'f4'], [18.64, 'f5']] },
  // BIO11 member 21 "bio-5" (34.296 s)
  imp: { snd: '43f77241f78ff7c3.wav', dur: 34.296, movie: 'BIO11', label: 'bio-5',
    cues: [[0.0, 3.7, 'One, electrical impedances.'],
      [3.84, 7.8, 'The electrosurgical generator can be viewed as an AC voltage source'],
      [7.84, 11.4, 'with an output impedance, Zs.'],
      [11.52, 16.2, 'Typical values for Zs are between 200 and 500 ohms.'],
      [16.36, 20.5, 'The surgical arc impedance Za, tissue impedance Zt'],
      [20.54, 24.7, 'and dispersive electrode contact impedance Zc'],
      [24.73, 27.3, 'also form parts of the circuit path.'],
      [27.45, 33.9, 'Varying impedances affect the power delivered by the electrosurgical generator.']],
    beats: [[6.2, 'src', 10.8], [10.82, 'zs'], [13.33, 'zsv'], [17.68, 'za'], [20.16, 'zt'], [23.27, 'zc'], [25.8, 'path'], [27.45, 'vary']] },
  // BIO12 member 23 "bio-6" (36.734 s)
  zval: { snd: 'b61d7b6a48d41f8c.wav', dur: 36.734, movie: 'BIO12', label: 'bio-6',
    cues: [[0.0, 5.9, 'For cutting, Za ranges from 600 to 1500 ohms.'],
      [6.88, 12.1, 'In soft coagulation, the impedance is much lower, as an arc is not established,'],
      [12.12, 17.5, 'making the range of Za between 50 and 300 ohms.'],
      [17.72, 22.5, 'The tissue impedance is generally quite low, between 20 and 60 ohms,'],
      [22.64, 27.0, 'due to the distribution of multiple current pathways.'],
      [27.2, 31.0, 'Dispersive electrode contact impedance ranges from 10 to 100 ohms,'],
      [31.16, 35.6, 'depending on the design of the electrode and the skin characteristics of the patient.']],
    beats: [[0, 'zs'], [0, 'zsv'], [0.3, 'za'], [2.68, 'zacut'], [14.6, 'zacoag'], [17.94, 'zt'], [21.07, 'ztv'], [27.45, 'zc'], [29.74, 'zcv']] },
};

const steps = [
  {
    id: 'list', movie: 'BIO10', title: 'Five variables', heading: 'Variables Affecting Output and Surgical Effect',
    clips: ['vars'],
    scene: factorsScene(),
    slide: FACTORS.map((f) => ({ text: f.text, at: FACTORS.slice(FACTORS.indexOf(f)).map((g) => g.at).join(' ') })),
    alt: 'Five numbered cards appear as they are named: electrical impedances; tissue density and vascularization; presence of a fluid medium; active electrode size; surgical technique (duration, speed and depth of application).',
  },
  {
    id: 'impedances', movie: 'BIO11', title: 'Electrical impedances', heading: '1. Electrical Impedances',
    clips: ['imp'],
    scene: impedanceScene(),
    slide: [
      { text: 'Z<sub>s</sub> ~ 200 - 500 ohms', at: 'zsv za zt zc path vary' },
      { text: 'Varying [[impedances|impedance]] affect the [[power|power]] delivered by the electrosurgical [[generator|generator]].', at: 'vary' },
    ],
    alt: 'The electrosurgical unit cabled to a patient: the active electrode at the surgical site and the dispersive pad on the thigh. Impedance labels appear in turn: Zs in the generator (about 200 to 500 ohms), Za at the arc at the active electrode tip, Zt in the tissue and Zc at the dispersive electrode contact; current then flows around the whole circuit path.',
  },
  {
    id: 'ranges', movie: 'BIO12', title: 'Impedance ranges', heading: '1. Electrical Impedances',
    clips: ['zval'],
    scene: impedanceScene({ values: true }),
    slide: [
      { text: 'Z<sub>a</sub> ~ 600-1500 [[ohms|ohm]] when [[cutting|cutting]]', at: 'zacut zacoag zt ztv zc zcv' },
      { text: 'Z<sub>a</sub> ~ 50-300 [[ohms|ohm]] when [[coagulating|coagulation]]', at: 'zacoag zt ztv zc zcv' },
      { text: 'Z<sub>t</sub> ~ 20-60 ohms', at: 'ztv zc zcv' },
      { text: 'Z<sub>c</sub> ~ 10-100 ohms', at: 'zcv' },
    ],
    alt: 'The same circuit with the ranges added: Za about 600 to 1500 ohms when cutting and 50 to 300 ohms when coagulating, Zt about 20 to 60 ohms, Zc about 10 to 100 ohms.',
  },
  {
    id: 'tissue', movie: 'BIO13', title: 'Tissue density and vascularization', heading: '2. Tissue Density and Vascularization Effects',
    video: clip('BIO13', 25.0, [
      [0.0, 4.6, 'We have already seen that the electrosurgical mode being used'],
      [4.7, 6.8, 'determines the peak voltage levels.'],
      [7.0, 11.4, 'Other important factors play a role in determining the peak voltage levels,'],
      [12.21, 16.3, 'such as tissue density, vascularization and resistivity,'],
      [16.39, 18.9, 'which determines the tissue impedance.'],
      [19.0, 24.9, 'The table shown lists various tissue types in order of electrical impedance.'],
    ], [[19.0, 'table']]),
    scene: tableScene(),
    slide: [
      { text: 'Application of current in cut mode · Impedance range in ohms' },
      ...TABLE.map(([a, b, lo, hi]) => ({ text: `${a}${b ? `, ${b}` : ''}: ${lo} - ${hi}`, at: 'table' })),
      { text: '* Biomedical Engineering Handbook, J.D. Bronzino editor, CRC Press, Inc, 1995' },
    ],
    alt: 'Original 1998 clip: waveforms, then surgery on different tissues. Beside it, the 1998 table of impedance ranges in cut mode as range bars, from prostate tissue and oral cavity (400 to 1700 ohms) up to scar tissue and adhesions (3500 to 4500 ohms).',
  },
  {
    id: 'fluid', movie: 'BIO14', title: 'Fluid medium', heading: '3. Effect of Electrosurgery in a Fluid Medium',
    video: clip('BIO14', 43.567, [
      [0.03, 4.8, '3. Effect of electrosurgery in a fluid medium.'],
      [4.92, 8.2, 'Surgery where the active electrode is completely immersed in fluid,'],
      [8.29, 12.7, 'such as transcervical endometrial resection (TCRE)'],
      [12.79, 16.1, 'and transurethral resection of the prostate (TURP),'],
      [16.22, 20.0, 'are the most demanding types of procedures.'],
      [20.09, 23.2, 'They require much higher power levels than other types of surgery'],
      [23.28, 26.9, 'because the fluid removes heat more efficiently than air.'],
      [27.01, 31.4, 'The current also spreads out more than in a gaseous environment.'],
      [31.52, 35.5, 'Irrigation is accomplished with a non-conductive sterile solution,'],
      [35.58, 37.3, 'such as dextrose or glycerin.'],
      [37.36, 42.9, 'Powers of 250 watts and even higher are often used for cutting in TURP procedures.'],
    ], [[20.4, 'power'], [24.2, 'heat'], [28.09, 'spread']]),
    scene: fluidScene(),
    slide: [{ text: 'TCRE and TURP require much higher [[power|power]] levels than most other types of [[electrosurgery|electrosurgery]] because the fluid medium removes heat more efficiently than air. The [[current|current]] also spreads out more than in a gaseous environment.' }],
    alt: 'Original 1998 endoscopic footage of resection in fluid. Beside it, a schematic compares an electrode in air with one immersed in a fluid medium: in fluid, heat is carried away and the current spreads out more.',
  },
  {
    id: 'size', movie: 'BIO14B', title: 'Active electrode size', heading: '4. Active Electrode Size',
    video: clip('BIO14B', 38.667, [
      [0.0, 6.0, '4. Active electrode size.'],
      [6.38, 11.3, 'The contact area of the active electrode is inversely related to the current density'],
      [11.35, 15.9, 'and therefore the temperature increase and surgical effect.'],
      [16.6, 19.9, 'Electrodes with greater contact area, such as the ball electrode,'],
      [19.92, 22.9, 'therefore tend to have a lower current density'],
      [23.0, 26.2, 'and produce lower temperature increases.'],
      [26.36, 30.7, 'The result is good for deep coagulation effects.'],
      [30.8, 35.7, 'Needle electrodes have the smallest contact areas, producing the highest current densities'],
      [35.82, 38.6, 'and thus the most rapid heating effects.'],
    ], [[17.15, 'ball'], [21.03, 'low'], [28.42, 'deep'], [30.8, 'needle'], [34.35, 'high']]),
    scene: sizeScene(),
    slide: [
      { text: '[[Electrodes|electrode]] with greater contact area tend to have a lower [[current density|density]], and produce lower temperature increases. The result is good for deep [[coagulation|coagulation]] effects.' },
      { text: 'Needle [[electrodes|electrode]] have the smallest contact areas, producing the highest [[current densities|density]] and thus the most rapid heating effects.', at: 'needle high' },
    ],
    alt: 'Original 1998 footage of ball and needle electrodes in use. Beside it, a schematic: the ball electrode spreads current over a large contact area (lower current density, deep coagulation); the needle concentrates it at a point (highest current density, most rapid heating).',
  },
  {
    id: 'technique', movie: 'BIO14C', title: 'Surgical technique', heading: '5. Surgical Technique',
    video: clip('BIO14C', 48.8, [
      [0.0, 5.3, '5. Surgical technique.'],
      [5.34, 10.6, "The surgeon's technique also determines the resultant surgical effect."],
      [10.7, 13.6, 'Longer activation times deposit more energy to the tissue'],
      [13.62, 16.8, 'and therefore increase the temperature of the tissue.'],
      [16.94, 22.4, 'However, if the active electrode is moved across the tissue, assuming no thermal conduction,'],
      [22.54, 25.4, 'this energy is deposited over a greater area'],
      [25.47, 31.8, 'and therefore heat production is reduced as the speed of application and area are increased.'],
      [31.94, 36.5, 'Finally, the surgeon may also elect to apply pressure to the electrode'],
      [36.54, 40.0, 'to drive the application of energy down into the tissue.'],
      [40.14, 43.9, 'This will speed the application of energy to underlying tissue'],
      [43.98, 46.8, 'as the superficial tissue is cut or coagulated.'],
    ], [[10.7, 'long'], [17.54, 'move'], [23.95, 'spread'], [34.62, 'press']]),
    scene: techniqueScene(),
    slide: [
      { text: 'Longer activation times deposit more energy to the tissue and therefore increase the temperature of the tissue.' },
      { text: 'However, if the [[active electrode|active]] is moved across the tissue assuming no thermal conduction, this energy is deposited over a greater area and therefore heat production is reduced as the speed of the application and area are increased.', at: 'move spread press' },
    ],
    alt: 'Original 1998 surgical footage. Beside it, three schematics: a stationary electrode heats a growing spot; an electrode moved across the tissue spreads the energy over a longer, cooler track; pressure drives the energy down into the tissue.',
  },
];

export default {
  id: 'variables',
  progressId: 'lab.esu.variables',
  cover: 'img/area_biomed.jpg',
  css: new URL('./variables.css', import.meta.url).href,
  glossary,
  clips,
  steps,
};
