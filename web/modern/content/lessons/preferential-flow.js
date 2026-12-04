// "Preferential flow of current" (catalog hall.circuit.flow): lesson module for
// #/lesson/preferential-flow. Contract: ../../AUTHORING.md. Drawings use
// ./electric-circuit.parts.js; styles ./electric-circuit.css (shared by the four
// lessons of the module "The electric circuit in electrosurgery").
//
// Source: 1998 movies LEC13 LEC14 LEC15 LEC16 LEC17 LEC18 (NEXT order).
//   LEC13  two screens: "Vascular branching" (lec13a, lec13b, text #49/#50),
//          then (NEXT -> frame 40) "Electrical branching" beside it (4, 5,
//          text #51: glossary C4 circuit, C7 current).
//   LEC14  16-1, 16-2: "Both current and blood flow have a preference for lower
//          resistances." (C7, R1); the callout "This branch has the least
//          resistance ..." appears with 16-2 (frame 14).
//   LEC15  16-3: adds the callout "This vessel branch has the largest diameter ...".
//   LEC16  16-4: electrical callout only.   LEC17 16-5 and LEC18 16-6: no callouts.
//          LEC18 NEXT -> LEC19 (sets gpreflow = 2: topic complete).
// The 1998 art was one static pair of drawings (top vessel widest, middle
// resistor smallest) under every screen, even while LEC13 narrated three EQUAL
// branches; here LEC13 draws equal branches and LEC14 morphs them into the
// unequal ones as "preference for lower resistances" is introduced. The
// flashing outline arrows (LEFT1-6 / RIGHT1-7 bitmaps) become moving particles
// whose density shows how much flows in each branch. The vascular equation is
// drawn as "Q_T(IN) = Q1 + Q2 + Q3" (the original art also had a stray "OUT"
// with no symbol, omitted). Callout texts are shown in the slide panel and
// the branch they name is ringed on the stage. No interactions in this run.
// Narration = original WAVs; captions transcribed locally (whisper small.en,
// word timestamps) and proofread against the on-screen text.

import { diagram } from '../../lib/scenes.js';
import { defs, resistorH, wire } from './electric-circuit.parts.js';

const CSS = new URL('./electric-circuit.css', import.meta.url).href;

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  l13a: c('3df1ad5ce366e408.wav', 4.0, 'LEC13', 'lec13a', [
    [0.16, 3.4, 'We can extend this analogy to a system that branches.'],
  ], [[0.3, 'vin']]),
  l13b: c('2209f84aaed6bb9c.wav', 27.071, 'LEC13', 'lec13b', [
    [0.0, 3.95, 'As a volume of blood passes into a branch of arteries,'],
    [4.29, 6.5, 'the volume is divided into three parts.'],
    [7.0, 9.95, 'As the volumes flow, and converge,'],
    [10.02, 14.95, 'they recombine to produce the same total volume that entered the branches.'],
    [15.0, 17.98, 'The volumes of blood in all three of the branches'],
    [18.02, 20.95, 'have the same driving force or pressure propelling them.'],
    [21.0, 23.68, 'The flow of blood in each of the branches'],
    [23.71, 27.0, 'will be equal if they are of the same dimensions.'],
  ], [[0, 'vin'], [0, 'l1'], [5.13, 'split'], [7.0, 'l2'], [8.95, 'merge'], [12.16, 'qt'], [15.0, 'l3'], [18.65, 'press'], [21.0, 'l4'], [24.2, 'equal']]),
  e4: c('0266227df0203b07.wav', 3.344, 'LEC13', '4', [
    [0.15, 3.3, 'The same reasoning can be extended to the electrical circuit.'],
  ], [[2.18, 'elec']]),
  e5: c('7e73a7ad3283c9dd.wav', 5.55, 'LEC13', '5', [
    [0.05, 2.95, 'Given three branches of equal resistance,'],
    [3.22, 5.5, 'equal current will flow among each branch.'],
  ], [[0, 'elec'], [1.81, 'eqr', 3.2], [3.22, 'eqi']]),
  f16_1: c('72a717a12cd35b6e.wav', 4.563, 'LEC14', '16-1', [
    [0.04, 4.5, 'Now both current and blood flow have a preference for lower resistances.'],
  ], [[0.3, 'pref']]),
  f16_2: c('31ca6264cac7e0c3.wav', 7.848, 'LEC14', '16-2', [
    [0.05, 3.3, 'Therefore, if a branch has less resistance than the others,'],
    [3.94, 7.75, 'current will flow preferentially in larger amounts in that branch.'],
  ], [[0, 'pref'], [0, 'least'], [1.49, 'r2']]),
  f16_3: c('fa906caeb3efecaf.wav', 6.269, 'LEC15', '16-3', [
    [0.05, 4.6, 'Blood will flow in greater quantities in a vessel branch of larger diameter,'],
    [4.66, 6.2, 'which is therefore less resistant.'],
  ], [[0, 'pref'], [0, 'r2'], [2.32, 'v1']]),
  f16_4: c('5e16d94144b7692a.wav', 9.056, 'LEC16', '16-4', [
    [0.14, 3.0, 'So, just as blood tends to flow in larger quantities'],
    [3.27, 4.95, 'in vessels that are less resistant,'],
    [5.24, 9.0, 'electrical current prefers to take the path of least resistance.'],
  ], [[0, 'pref'], [0.8, 'v1', 5.0], [5.24, 'r2'], [7.46, 'path2']]),
  f16_5: c('8cdcafc63b553e69.wav', 3.994, 'LEC17', '16-5', [
    [0.02, 3.9, 'The branches with larger resistances will force less current to flow through them.'],
  ], [[0, 'pref'], [0.96, 'r13']]),
  f16_6: c('c5719e1a29647499.wav', 7.256, 'LEC18', '16-6', [
    [0.04, 3.9, 'The understanding of the preferential flow of current'],
    [3.97, 7.2, 'is fundamental to the understanding of safe electrosurgical practice.'],
  ], [[0, 'pref'], [1.06, 'path2']]),
};

// Glossary entries verbatim from the 1998 TERMS movie (R1: the Symbol-font
// Omega lost in extraction, "Ohms ( )", restored as "Ω").
const glossary = {
  circuit: { code: 'C4' },
  current: { code: 'C7' },
  resistance: { code: 'R1' },
};

/* ------------------------------------------------------------------ branching drawings */
// Natural geometry (900 x 360): inlet, three branches (y 60 / 180 / 300), outlet.
const BR = [60, 180, 300];
const branch = (y) => (y === 180 ? 'M190 180 L710 180' : `M190 180 C232 180 228 ${y} 272 ${y} L628 ${y} C672 ${y} 668 180 710 180`);
const IN = 'M0 180 L190 180', OUT = 'M710 180 L900 180';

/** Vascular branching (natural coordinates). */
function vascular(p) {
  const tube = (d, cls, at) => `<g class="pf-tube ${cls}"${at ? ` data-at="${at}"` : ''}><path class="pf-edge" d="${d}"/><path class="pf-core" d="${d}"/><path class="pf-sheen" d="${d}"/></g>`;
  return `<g class="pf-vasc">
    ${tube(IN, 'pf-v0')}
    ${BR.map((y, i) => tube(branch(y), `pf-v${i + 1}`)).join('')}
    ${tube(OUT, 'pf-v0')}
    <path class="ec-dots ec-dots--blood pf-d pf-d0" d="${IN}"/>
    ${BR.map((y, i) => `<path class="ec-dots ec-dots--blood pf-d pf-dv${i + 1}" d="${branch(y)}"/>`).join('')}
    <path class="ec-dots ec-dots--blood pf-d pf-dout" d="${OUT}"/>
    <rect class="ec-ring pf-ring" x="262" y="18" width="376" height="84" rx="40" data-hl="v1"/>
    ${BR.map((y) => `<g class="pf-press" data-at="press"><path d="M330 ${y} H400 M388 ${y - 10} L402 ${y} L388 ${y + 10}"/></g>`).join('')}
    <g class="pf-dim" data-at="equal">${BR.map((y) => `<path d="M640 ${y - 16} V${y + 16}"/>`).join('')}</g>
  </g>`;
}

/** Electrical branching (natural coordinates). */
function electrical(p) {
  return `<g class="pf-elec">
    ${wire(IN)}${BR.map((y, i) => wire(branch(y), { cls: `pf-w${i + 1}`, hl: i === 1 ? 'path2' : '' })).join('')}${wire(OUT)}
    <path class="ec-dots pf-d pf-d0" d="${IN}"/>
    ${BR.map((y, i) => `<path class="ec-dots pf-d pf-de${i + 1}" d="${branch(y)}"/>`).join('')}
    <path class="ec-dots pf-d pf-dout" d="${OUT}"/>
    ${BR.map((y, i) => `<g class="pf-r pf-r${i + 1}">${resistorH(p, 450, y, { l: 150, t: 40 })}</g>`).join('')}
    <rect class="ec-ring" x="380" y="150" width="140" height="60" rx="26" data-hl="r2"/>
    <rect class="ec-ring" x="356" y="28" width="188" height="64" rx="28" data-hl="eqr r13"/><rect class="ec-ring" x="356" y="268" width="188" height="64" rx="28" data-hl="eqr r13"/>
    <rect class="ec-ring" x="380" y="150" width="140" height="60" rx="26" data-hl="eqr"/>
  </g>`;
}

// Panel placement: natural (x, y) -> stage.
const place = (px, py, s) => ({ px, py, s, X: (x) => +(px + x * s).toFixed(1), Y: (y) => +(py + y * s).toFixed(1) });
const SINGLE = place(78, 150, 0.89);
const LEFT = place(34, 196, 0.47);
const RIGHT = place(502, 196, 0.47);

// "Q" / "I" symbols with a subscript and the outline arrow of the 1998 art.
const sym = (P, x, y, base, sub, o = {}) => `<g class="pf-sym ${o.cls || ''}"${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}>
  <text x="${P.X(x)}" y="${P.Y(y)}" text-anchor="end">${base}<tspan class="pf-sub" dy="6">${sub}</tspan></text>
  <path class="pf-arrow" d="M${P.X(x) + 6} ${P.Y(y) - 13} h14 v-6 l12 10 l-12 10 v-6 h-14 z"/></g>`;
const syms = (P, base, o = {}) => `
  ${sym(P, 120, 140, base, 'T', { at: o.inAt })}
  ${sym(P, 470, 28, base, '1', { at: o.brAt, hl: o.hl1 })}${sym(P, 470, 148, base, '2', { at: o.brAt, hl: o.hl2 })}${sym(P, 470, 268, base, '3', { at: o.brAt, hl: o.hl1 })}
  ${sym(P, 860, 140, base, 'T', { at: o.outAt })}`;
const eqVasc = (x, y, at, anchor = 'middle') => `<text class="pf-eq ec-lab--sm" x="${x}" y="${y}" text-anchor="${anchor}"${at ? ` data-at="${at}"` : ''}>Q<tspan class="pf-sub" dy="5">T</tspan><tspan dy="-5"> = Q</tspan><tspan class="pf-sub" dy="5">1</tspan><tspan dy="-5"> + Q</tspan><tspan class="pf-sub" dy="5">2</tspan><tspan dy="-5"> + Q</tspan><tspan class="pf-sub" dy="5">3</tspan></text>`;
const eqElec = (x, y, at) => `<text class="pf-eq ec-lab--sm" x="${x}" y="${y}" text-anchor="middle"${at ? ` data-at="${at}"` : ''}>I<tspan class="pf-sub" dy="5">T</tspan><tspan dy="-5"> = I</tspan><tspan class="pf-sub" dy="5">1</tspan><tspan dy="-5"> + I</tspan><tspan class="pf-sub" dy="5">2</tspan><tspan dy="-5"> + I</tspan><tspan class="pf-sub" dy="5">3</tspan><tspan dy="-5"> = I</tspan><tspan class="pf-sub" dy="5">T</tspan></text>`;
const inOut = (P, xIn, xOut, y, at) => `<g class="pf-io ec-lab--sm"${at ? ` data-at="${at}"` : ''}><text x="${xIn}" y="${y}" text-anchor="middle">IN</text>${xOut ? `<text x="${xOut}" y="${y}" text-anchor="middle">OUT</text>` : ''}</g>`;
const grp = (P, inner) => `<g transform="translate(${P.px} ${P.py}) scale(${P.s})">${inner}</g>`;

// LEC13 first screen: the vascular branching alone, large.
const vascularScene = () => diagram({
  defs: defs('pf1'),
  draw: () => `
    <g class="pf-stage pf-single">
      ${grp(SINGLE, vascular('pf1'))}
      ${syms(SINGLE, 'Q', { inAt: 'vin', brAt: 'split', outAt: 'merge' })}
      ${eqVasc(930, 74, 'qt', 'end')}${inOut(SINGLE, 760, 0, 96, 'qt')}
    </g>`,
});

// Both panels. o.stage = extra class on the wrapper (e.g. 'pf-equal').
const pairScene = (p, o = {}) => diagram({
  defs: defs(p),
  draw: () => `
    <g class="pf-stage ${o.cls || ''}">
      <rect class="ec-panel" x="22" y="120" width="448" height="350" rx="22"/>
      <rect class="ec-panel" x="490" y="120" width="448" height="350" rx="22"${o.elecHl ? ` data-hl="${o.elecHl}"` : ''}/>
      <text class="ec-lab ec-lab--title ec-lab--sm" x="246" y="158" text-anchor="middle">Vascular branching</text>
      <text class="ec-lab ec-lab--title ec-lab--sm" x="714" y="158" text-anchor="middle">Electrical branching</text>
      ${grp(LEFT, vascular(p))}
      ${grp(RIGHT, electrical(p))}
      ${syms(LEFT, 'Q', {})}
      ${syms(RIGHT, 'I', { hl1: o.i13, hl2: o.i2 })}
      ${eqVasc(246, 432)}${inOut(LEFT, 158, 0, 452)}
      ${eqElec(714, 432)}${inOut(RIGHT, 620, 844, 452)}
    </g>`,
});

const PREF_LINE = { text: 'Both [[current|current]] and blood flow have a preference for lower [[resistances|resistance]].' };
const ELEC_CALLOUT = 'This branch has the least [[resistance|resistance]] and therefore will carry the most [[current|current]].';
const VESSEL_CALLOUT = 'This vessel branch has the largest diameter and the least [[resistance|resistance]] and therefore will carry the most blood flow';

const steps = [
  {
    id: 'vascular', movie: 'LEC13', title: 'Vascular branching', heading: 'Vascular branching',
    clips: ['l13a', 'l13b'],
    scene: vascularScene(),
    slide: [
      { text: 'We can extend this analogy to a system that branches . . .' },
      { text: 'As a volume of blood passes into a branch of arteries, the volume is divided into three parts.', at: 'l1' },
      { text: 'As the volumes flow, and converge, they recombine to produce the same total volume that entered the branches.', at: 'l2' },
      { text: 'The volumes of blood in all three of the branches have the same driving force or pressure propelling them.', at: 'l3' },
      { text: 'The flow of blood in each of the branches will be equal if they are of the same dimensions.', at: 'l4' },
    ],
    alt: 'A blood vessel divides into three equal branches that converge again. Blood flows in, divides into three equal parts, and recombines into the same total flow: Q total equals Q1 plus Q2 plus Q3. Arrows show the same driving pressure in each branch; marks show the branches have the same size.',
  },
  {
    id: 'electrical', movie: 'LEC13', title: 'Electrical branching', heading: 'Electrical branching',
    clips: ['e4', 'e5'],
    scene: pairScene('pf2', { elecHl: 'elec', i13: 'eqi', i2: 'eqi' }),
    slide: [
      { text: 'The same reasoning can be extended to the electrical [[circuit|circuit]].' },
      { text: 'The [[current|current]] will divide equally into three parts (if the resistances are all equal) and recombine as they exit the branches.' },
      { text: 'The [[current|current]] that exits the branches will always total the [[current|current]] that entered the branches.' },
    ],
    alt: 'Vascular branching beside electrical branching: a wire divides into three branches, each with an equal resistor, and joins again. Equal current flows in each branch, and the current leaving equals the current entering: I total equals I1 plus I2 plus I3.',
  },
  {
    id: 'least', movie: 'LEC14', title: 'The least resistance', heading: 'Preferential Flow of Current',
    clips: ['f16_1', 'f16_2'],
    scene: pairScene('pf3', { i2: 'r2' }),
    slide: [PREF_LINE, { text: ELEC_CALLOUT, at: 'least' }],
    alt: 'The branches become unequal: in the vessels the upper branch widens and the middle one narrows; in the circuit the middle resistor becomes the smallest. More current, shown by denser and faster particles, flows through the middle branch, which is ringed.',
  },
  {
    id: 'vessel', movie: 'LEC15', title: 'The largest vessel', heading: 'Preferential Flow of Current',
    clips: ['f16_3'],
    scene: pairScene('pf4', { i2: 'r2' }),
    slide: [PREF_LINE, { text: ELEC_CALLOUT }, { text: VESSEL_CALLOUT, at: 'v1' }],
    alt: 'The widest vessel branch, the upper one, is ringed: it carries the most blood. In the circuit the branch with the smallest resistor carries the most current.',
  },
  {
    id: 'path', movie: 'LEC16', title: 'The path of least resistance', heading: 'Preferential Flow of Current',
    clips: ['f16_4'],
    scene: pairScene('pf5', { i2: 'r2' }),
    slide: [PREF_LINE, { text: ELEC_CALLOUT }],
    alt: 'First the widest vessel branch is ringed, then the middle electrical branch, the path of least resistance, glows as most of the current takes it.',
  },
  {
    id: 'larger', movie: 'LEC17', title: 'Larger resistances', heading: 'Preferential Flow of Current',
    clips: ['f16_5'],
    scene: pairScene('pf6', { i13: 'r13' }),
    slide: [PREF_LINE],
    alt: 'The two branches with the larger resistors are ringed: sparse, slow particles show the smaller current flowing through them.',
  },
  {
    id: 'safe', movie: 'LEC18', title: 'Why it matters', heading: 'Preferential Flow of Current',
    clips: ['f16_6'],
    scene: pairScene('pf7', {}),
    slide: [PREF_LINE],
    alt: 'Both branching systems keep flowing, most of the current through the path of least resistance.',
  },
];

export default {
  id: 'preferential-flow',
  progressId: 'hall.circuit.flow',
  css: CSS,
  sourceNote: 'Narration and on-screen text from the 1998 disc (LEC13–LEC18). Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
