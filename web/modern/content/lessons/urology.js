// content/lessons/urology.js — "Electrosurgical applications in urology"
// (catalog id or.specialty.urology), 1998 movies URO1..URO13.
//
// Built as a LESSON, not a case: 8 of the 13 movies are narrated whiteboards
// and diagram animations (URO6 current pathways and URO10 pad placement have
// no text at all; URO7 has the heat equation, URO8 a resectoscope figure,
// URO11 an anatomical photograph), which the case player cannot show. The
// catalog route must change from #/case/urology to #/lesson/urology.
//
// 1998 run (NEXT order) -> steps:
//   URO1  title + VCR, URO1.mov (TURP, underwater environment)   -> 'turp'      video
//   URO2  whiteboard, narration uro3 (highest voltage, 300 W)     -> 'underwater' narration
//   URO3  VCR, URO2.mov (arcing in a liquid milieu)               -> 'arcing'    video
//   URO4  VCR, URO3.mov (thin loop electrodes)                    -> 'loops'     video
//   URO5  VCR, URO4.mov (loop deformation)                        -> 'deform'    video
//   URO6  animation path1/path2, narration uro7 + uro8            -> 'pathways'  narration (SVG redraw)
//   URO7  whiteboard + heat equation, narration uro9              -> 'density'   narration
//   URO8  whiteboard + resectoscope figure, narration uro10       -> 'insulate'  narration
//   URO9  VCR, URO5.mov (prosthesis)                              -> 'prosthesis' video
//   URO10 animation bottleneck2/bottleneck1, URO12-1 + URO12-2    -> 'placement' narration (SVG redraw)
//   URO11 muscle photograph (flickering), narration uro13         -> 'obturator' narration (original photo)
//   URO12 whiteboard, narration uro14 (direct coupling)           -> 'coupling'  narration
//   URO13 whiteboard + bottleneck2 animation, narration uro15     -> 'response'  narration
//   (URO13 NEXT -> PLUME, the next topic.)
//
// No in-lesson questions existed: the only interactions in the run are the
// underlined glossary words (texthighlight sprites 26.. in URO2, URO7, URO8,
// URO12; sprite scripts on channels 41-44 in URO11), reproduced as [[links]]
// with the TERMS codes their Lingo put into gGlossaryframe.
//
// edits (spelling only): "it's normal value" -> "its normal value" (URO7 m69/m74),
//   "obturator musle" / "musle contraction" -> "muscle" (URO11 m65), Mac Roman
//   quotes/apostrophes in TERMS (ìShortî, patientís) -> typographic.
// Captions: whisper.cpp drafts (tools/modern_transcribe.sh), re-timed with
// word-level timestamps and silence detection, proofread against the
// on-screen text. Uncertain words: URO5.mov "orthoprosthesis" (heard three
// times so; possibly "orthopaedic prosthesis"), URO2.mov "pulse on activation".

import { diagram, equations, bullets, figure, sprites, layers } from '../../lib/scenes.js';

/* ------------------------------------------------------------------ glossary (TERMS, verbatim) */
const glossary = {
  electrosurgery: { code: 'E1' },
  voltage: { code: 'V1' },
  esu: { code: 'E3' },
  power: { code: 'P2' },
  density: { code: 'C8' },
  current: { code: 'C7' },
  active: { code: 'A1' },
  lap: { code: 'L1' },
  frequency: { code: 'F1' },
  direct: { code: 'D2' },
  dispersive: { code: 'D3' },
  short: { code: 'S1' },
};

/* ------------------------------------------------------------------ narration clips */
const clips = {
  u3: { snd: 'c4ebd6b5b36579f8.wav', dur: 17.322, movie: 'URO2', label: 'uro3',
    cues: [
      [0.4, 4.4, 'Therefore, compared to other procedures, underwater electrosurgery'],
      [4.4, 10.2, 'employs the highest voltage levels, with the most numerous and longest lasting activations.'],
      [10.4, 17.2, 'ESUs designed for these applications have maximum power outputs in the range of 300 watts.'],
    ],
    beats: [[5.1, 'volt'], [7.0, 'many'], [8.4, 'long'], [13.5, 'watts']] },
  u7: { snd: '0be238148917bd2e.wav', dur: 22.709, movie: 'URO6', label: 'uro7',
    cues: [
      [0.7, 4.3, 'It is important that the surgeon understand the pathways of current flow'],
      [4.8, 7.3, 'between the active and dispersive electrodes.'],
      [8.7, 11.6, 'This return pathway has two primary components:'],
      [12.5, 16.6, 'part from the tip of the loop electrode towards the dispersive electrode,'],
      [16.6, 22.1, 'and a small part from the shaft of the resectoscope sheath to the dispersive electrode.'],
    ],
    beats: [[5.0, 'act'], [6.0, 'pad'], [13.4, 'tip'], [18.4, 'shaft']] },
  u8: { snd: 'e4573243c4492e50.wav', dur: 9.938, movie: 'URO6', label: 'uro8',
    cues: [
      [0.1, 3.9, 'In the case where the loop electrode accidentally touches the metal sheath,'],
      [4.0, 6.6, 'most of the current will return to the dispersive plate'],
      [6.6, 9.9, 'from the middle of the metal sheath of the resectoscope.'],
    ],
    beats: [[2.3, 'touch'], [7.1, 'mid']] },
  u9: { snd: '022c2d3265c5f5d5.wav', dur: 17.183, movie: 'URO7', label: 'uro9',
    cues: [
      [0.1, 3.4, 'The resultant current density in the mid-section of the urethra'],
      [3.4, 5.9, 'could rise to 20 times its normal value.'],
      [6.0, 9.4, 'Recall from the heat equation that heat is directly'],
      [9.4, 11.9, 'proportional to the square of the current.'],
      [12.0, 17.1, 'Thus the heat production in this region could rise to 400 times the normal level.'],
    ],
    beats: [[1.6, 'mid'], [4.1, 'x20'], [7.1, 'eq'], [10.6, 'sq'], [14.9, 'x400']] },
  u10: { snd: 'e0173a121e232e0b.wav', dur: 13.886, movie: 'URO8', label: 'uro10',
    cues: [
      [0.1, 2.5, 'The obvious solution to this complication'],
      [2.5, 5.9, 'is to insulate the metal sheath from the active electrode.'],
      [6.3, 10.5, 'However, as with laparoscopy, the insulation between the two conductors'],
      [10.5, 13.8, 'introduces the issue of capacitive currents.'],
    ],
    beats: [[2.6, 'ins'], [12.7, 'cap']] },
  p1: { snd: '01d1b53b8d6b9038.wav', dur: 10.868, movie: 'URO10', label: 'URO12-1',
    cues: [
      [0.1, 2.4, 'It has been suggested that the best location'],
      [2.4, 5.0, 'for the dispersive electrode is on the anterior thigh,'],
      [5.7, 10.8, 'because the knee is narrower than the upper leg and contains high-impedance ligaments.'],
    ],
    beats: [[2.5, 'thigh', 10.86], [6.4, 'knee'], [9.1, 'lig']] },
  p2: { snd: 'ffd440288a6e3690.wav', dur: 7.336, movie: 'URO10', label: 'URO12-2',
    cues: [
      [0.1, 3.6, 'Placing the electrode below the knee will introduce heating issues'],
      [3.7, 7.3, 'due to the combined funneling effect and increased impedance of the knee.'],
    ],
    beats: [[1.2, 'below'], [4.5, 'funnel']] },
  u13: { snd: '5806166e27fe3afb.wav', dur: 22.692, movie: 'URO11', label: 'uro13',
    // The narration differs from the URO11 whiteboard ("low frequency components
    // produced in arcing" vs "high frequency current ... if the level of power is
    // sufficiently high"); captions follow the audio, the slide keeps the text.
    cues: [
      [0.8, 4.6, 'Involuntary limb movement, due to stimulation of the obturator muscle,'],
      [5.0, 7.3, 'has been observed during TURP procedures.'],
      [8.2, 12.5, 'As mentioned before, ESU current can cause muscle contraction'],
      [12.8, 15.8, 'due to the low frequency components produced in arcing.'],
      [16.8, 21.9, 'Thus, the high power levels used in TURP may contribute to muscle contraction.'],
    ] },
  u14: { snd: '577ca4d01c23b92e.wav', dur: 14.489, movie: 'URO12', label: 'uro14',
    cues: [
      [0.0, 3.4, 'As with laparoscopy, direct coupling could be the cause'],
      [3.4, 5.9, 'of low frequency current flow to the dispersive electrode.'],
      [6.0, 9.1, 'Loose cable connections to the resectoscope,'],
      [9.1, 11.9, 'or electrical shorts between the active electrode'],
      [11.9, 14.4, 'and the resectoscope could lead to such coupling.'],
    ],
    beats: [[1.9, 'dc'], [5.0, 'pad'], [6.4, 'loose'], [10.0, 'short']] },
  u15: { snd: 'f1b4505d7fb54ec3.wav', dur: 26.192, movie: 'URO13', label: 'uro15',
    cues: [
      [0.2, 2.9, 'Stimulation of the obturator nerve is not life-threatening,'],
      [3.3, 8.0, 'but the related movement may cause movement of the resectoscope and possible perforation.'],
      [8.8, 12.0, 'Thus, if the limb movement is observed during TURP,'],
      [12.0, 15.0, 'the placement of the dispersive electrode should be checked,'],
      [15.0, 18.9, 'the ESU power level should be reduced to the minimum possible value,'],
      [19.0, 22.6, 'and the equipment should be inspected for possible electrical short sites,'],
      [22.6, 26.1, 'such as loose connections or breaks in insulation.'],
    ],
    beats: [[12.2, 'check'], [15.3, 'reduce'], [19.4, 'inspect']] },
};

/* ------------------------------------------------------------------ shared drawing bits */
const T = (x, y, text, o = {}) =>
  `<text class="uro-t ${o.tone ? `uro-t--${o.tone}` : ''} ${o.cls || ''}" x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}"${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}>${text}</text>`;
const lead = (x1, y1, x2, y2, at) => `<path class="uro-lead" d="M${x1} ${y1} L${x2} ${y2}"${at ? ` data-at="${at}"` : ''}/>`;
const heatGrad = `<radialGradient id="uro-heat-grad"><stop offset="0" stop-color="#ffd36b" stop-opacity=".95"/><stop offset=".45" stop-color="#f5b83a" stop-opacity=".55"/><stop offset="1" stop-color="#f5b83a" stop-opacity="0"/></radialGradient>`;
const spark = (x, y, s = 1, at) => `<path class="uro-spark" transform="translate(${x} ${y}) scale(${s})" d="M0 -18 L5 -5 L18 -6 L7 3 L12 16 L0 8 L-12 16 L-7 3 L-18 -6 L-5 -5 Z"${at ? ` data-at="${at}"` : ''}/>`;

// URO6: sagittal schematic of the TURP set-up (redrawn from the 1998
// path1/path2 animation: body outline, bladder, prostate, resectoscope through
// the urethra, dispersive pad on the skin). Not to scale; organs unlabelled
// except where the narration names them.
const SKIN_TOP = 'M20 130 C 250 92, 470 128, 640 175 C 760 208, 860 214, 940 212';
const SKIN_BOT = 'M940 345 C 760 356, 560 385, 20 400';
const BODY = `${SKIN_TOP} L940 345 C 760 356, 560 385, 20 400 Z`;
const TIP = [354, 287], SCOPE_END = [905, 40];
const pathwaysScene = () => diagram({
  defs: heatGrad,
  draw: (h) => [
    `<path class="uro-body uro-body--fill" d="${BODY}"/>`,
    `<path class="uro-skin" d="${SKIN_TOP}"/><path class="uro-skin" d="${SKIN_BOT}"/>`,
    `<ellipse class="uro-organ" cx="200" cy="262" rx="110" ry="82"/>`,
    `<ellipse class="uro-organ uro-organ--prostate" cx="350" cy="292" rx="48" ry="38"/>`,
    // dispersive pad on the skin, cable leaving the frame
    `<path class="uro-cable" d="M800 370 C 840 392, 890 410, 940 418"/>`,
    `<path class="uro-pad" d="M650 372 L830 355 L833 371 L653 388 Z" data-hl="pad"/>`,
    // normal return pathways: loop tip -> pad, and a small part shaft -> pad
    `<g class="uro-normal uro-dim">`,
    h.flow('M350 300 C 430 350, 570 368, 690 378', { speed: 1.4, at: 'tip' }),
    h.flow('M358 296 C 470 320, 640 345, 770 362', { speed: 1.5, at: 'tip' }),
    h.flow('M342 306 C 390 350, 520 372, 660 384', { speed: 1.6, at: 'tip' }),
    h.flow('M470 234 C 570 290, 720 330, 810 358', { speed: 2.2, at: 'shaft', color: '#a5ebdf' }),
    `</g>`,
    // loop touching the sheath: most current leaves from the middle of the sheath
    h.flow('M470 234 C 540 310, 640 360, 720 372', { speed: 1.1, at: 'mid' }),
    h.flow('M505 219 C 610 290, 750 330, 815 357', { speed: 1.2, at: 'mid' }),
    h.flow('M440 248 C 480 330, 580 370, 670 382', { speed: 1.3, at: 'mid' }),
    // resectoscope: sheath, working element, loop
    `<path class="uro-steel uro-steel--outer" d="M${TIP[0]} ${TIP[1]} L${SCOPE_END[0]} ${SCOPE_END[1]}" />`,
    `<path class="uro-steel uro-steel--inner" d="M${TIP[0]} ${TIP[1]} L${SCOPE_END[0]} ${SCOPE_END[1]}" />`,
    `<rect class="uro-handle" x="870" y="12" width="70" height="40" rx="8" transform="rotate(-24 905 32)"/>`,
    `<path class="uro-loop uro-loop--free" d="M352 288 C 330 288, 322 312, 338 316 C 354 320, 360 302, 354 292"/>`,
    `<path class="uro-loop uro-loop--touch" d="M352 288 C 342 272, 352 262, 372 270"/>`,
    spark(372, 270, 0.9, 'touch'),
    h.highlight(296, 248, 108, 88, { hl: 'tip' }),
    h.highlight(418, 194, 126, 72, { hl: 'shaft mid' }),
    // labels (narration words)
    T(196, 380, 'loop electrode', { tone: 'accent', at: 'tip touch' }), lead(250, 362, 330, 314, 'tip touch'),
    T(600, 104, 'resectoscope sheath', { at: 'shaft mid' }), lead(600, 116, 548, 192, 'shaft mid'),
    T(934, 300, 'dispersive electrode', { anchor: 'end', at: 'pad' }), lead(860, 310, 790, 358, 'pad'),
  ].join(''),
});

// URO10 / URO13: a leg in side view (redrawn from the 1998 bottleneck
// animation): active electrode at the pelvis, pad on the anterior thigh (A) or
// below the knee (B); current funnels through the narrow knee.
const LEG = 'M40 150 C 120 120, 220 120, 300 150 C 420 172, 520 190, 590 212 C 620 220, 650 222, 690 214 C 780 200, 860 206, 935 220 L935 300 C 860 306, 780 304, 700 300 C 660 298, 630 300, 600 304 C 520 330, 420 372, 300 400 C 220 420, 120 430, 40 420 Z';
const legScene = ({ mode = 'placement', right = false } = {}) => diagram({
  defs: heatGrad,
  draw: (h) => [
    right ? '<g transform="translate(390 70) scale(0.6)">' : '',
    `<path class="uro-body" d="${LEG}"/>`,
    // knee region (narrow, high-impedance ligaments)
    `<ellipse class="uro-heat" cx="640" cy="258" rx="80" ry="64" data-at="funnel"/>`,
    h.highlight(590, 205, 104, 104, { hl: 'knee' }),
    // active electrode at the pelvis (current source)
    `<circle cx="170" cy="250" r="16" fill="#fff6d8" opacity=".9" style="filter:drop-shadow(0 0 10px #63d8c6)"/>`,
    right ? '' : T(150, 350, 'active electrode', { tone: 'muted', cls: 'uro-sec' }),
    // A: pad on the anterior thigh
    `<g class="uro-padA uro-dim">`,
    `<path class="uro-pad" d="M372 166 L512 188 L508 204 L368 182 Z" data-hl="thigh check"/>`,
    h.flow('M180 246 C 260 220, 330 196, 400 184', { speed: 1.2, at: mode === 'placement' ? 'thigh' : 'check' }),
    h.flow('M182 258 C 280 260, 380 230, 460 194', { speed: 1.4, at: mode === 'placement' ? 'thigh' : 'check' }),
    h.flow('M176 266 C 300 320, 420 260, 500 200', { speed: 1.6, at: mode === 'placement' ? 'thigh' : 'check' }),
    T(442, 136, 'anterior thigh', { tone: 'accent', at: mode === 'placement' ? 'thigh' : 'check' }),
    `</g>`,
    mode === 'placement' ? [
      // B: pad below the knee; all current squeezes through the knee
      `<path class="uro-pad" d="M712 296 L862 300 L862 316 L712 312 Z" data-at="below"/>`,
      h.flow('M184 252 C 380 250, 560 250, 640 258 C 700 266, 740 290, 760 300', { speed: 1.0, at: 'below' }),
      h.flow('M180 262 C 380 300, 560 270, 640 262 C 720 262, 800 284, 820 300', { speed: 1.1, at: 'below' }),
      h.flow('M176 240 C 380 210, 560 236, 640 252 C 700 262, 780 276, 850 298', { speed: 1.2, at: 'below' }),
      T(930, 352, 'below the knee', { anchor: 'end', tone: 'accent', at: 'below' }),
      T(640, 176, 'knee', { at: 'knee' }),
      T(560, 392, 'high-impedance ligaments', { tone: 'muted', at: 'lig', cls: 'uro-sec' }),
      T(935, 136, 'funneling effect', { anchor: 'end', tone: 'heat', at: 'funnel' }),
    ].join('') : '',
    right ? '</g>' : '',
  ].join(''),
});

/* ------------------------------------------------------------------ step scenes */

// URO2: underwater vs other procedures (qualitative, as narrated), max power.
const underwaterScene = () => diagram({
  draw: () => {
    const rows = [
      ['voltage level', 'volt', 150],
      ['number of activations', 'many', 245],
      ['length of activations', 'long', 340],
    ];
    const x0 = 420;
    return [
      T(x0, 100, 'other procedures', { anchor: 'start', tone: 'muted', cls: 'uro-sec' }),
      T(x0 + 240, 100, 'underwater', { anchor: 'start', tone: 'accent', cls: 'uro-sec' }),
      ...rows.map(([label, beat, y]) => [
        T(x0, y, label, { anchor: 'start' }),
        `<rect class="uro-bar uro-bar--base" x="${x0}" y="${y + 14}" width="190" height="18" rx="6"/>`,
        `<rect class="uro-bar uro-bar--hi" x="${x0}" y="${y + 38}" width="470" height="18" rx="6" data-at="${beat}"/>`,
      ].join('')),
      // power gauge: "maximum power outputs in the range of 300 W"
      `<path class="uro-gauge-track" d="M75 340 A 115 115 0 0 1 305 340" pathLength="1" data-at="watts"/>`,
      `<path class="uro-gauge-fill" d="M75 340 A 115 115 0 0 1 296 307" pathLength="1" data-at="watts"/>`,
      T(190, 326, '300 W', { tone: 'heat', at: 'watts', cls: 'uro-t--big' }),
      T(190, 384, 'maximum power output', { tone: 'muted', at: 'watts', cls: 'uro-sec' }),
    ].join('');
  },
});

// URO7: current density x20 -> heat x400 in the mid-section of the urethra.
const densityScene = () => equations({
  place: 'right',
  items: [
    { k: 'Heat equation', f: '<i>T</i> = <span class="uro-frac"><span><i>I</i><sup>2</sup><i>t</i></span><span>σρ<i>c</i><i>a</i><sup>2</sup></span></span>', n: 'heat ∝ (current)²', at: 'eq', hl: 'sq' },
  ],
  over: diagram({
    defs: heatGrad,
    draw: (h) => [
      // urethra (tube) with the resectoscope sheath inside
      `<path d="M40 300 L560 300" stroke="#6d3f37" stroke-width="96" stroke-linecap="round" fill="none"/>`,
      `<path d="M40 300 L560 300" stroke="#2a1b1c" stroke-width="76" stroke-linecap="round" fill="none"/>`,
      `<path class="uro-steel uro-steel--outer" d="M70 300 L560 300"/>`,
      `<path class="uro-steel uro-steel--inner" d="M70 300 L560 300"/>`,
      `<ellipse class="uro-heat" cx="300" cy="300" rx="120" ry="80" data-at="x400"/>`,
      // current concentrated in the mid-section
      h.flow('M300 300 C 300 360, 260 420, 210 480', { speed: 0.9, at: 'mid' }),
      h.flow('M300 300 C 300 370, 300 430, 300 490', { speed: 0.8, at: 'mid' }),
      h.flow('M300 300 C 300 360, 340 420, 390 480', { speed: 0.9, at: 'mid' }),
      h.highlight(230, 246, 140, 108, { hl: 'mid' }),
      T(300, 200, 'mid-section of the urethra', { at: 'mid', cls: 'uro-sec' }),
      T(130, 160, '×20', { tone: 'accent', at: 'x20', cls: 'uro-t--big' }),
      T(130, 116, 'current density', { tone: 'muted', at: 'x20', cls: 'uro-sec' }),
      T(470, 160, '×400', { tone: 'heat', at: 'x400', cls: 'uro-t--big' }),
      T(470, 116, 'heat production', { tone: 'muted', at: 'x400', cls: 'uro-sec' }),
    ].join(''),
  }),
});

// URO8: original resectoscope figure + the insulated sheath and its capacitance.
const insulateScene = () => layers(
  boxed(figure({ img: 'cbfb28080be2368c.png', w: 352, h: 95, alt: 'Line drawing of a resectoscope: long sheath, working element and handle.', caption: 'Original 1998 figure: resectoscope', max: 2 }), 'uro-box uro-box--fig'),
  boxed(diagram({
    viewBox: '0 0 560 300',
    draw: (h) => [
      // longitudinal section: sheath walls, insulation, active electrode
      `<rect class="uro-sheath-x" x="20" y="40" width="290" height="22" rx="4"/>`,
      `<rect class="uro-sheath-x" x="20" y="198" width="290" height="22" rx="4"/>`,
      `<rect class="uro-ins" x="20" y="62" width="290" height="34" data-at="ins"/>`,
      `<rect class="uro-ins" x="20" y="164" width="290" height="34" data-at="ins"/>`,
      `<rect class="uro-elec-x" x="20" y="120" width="290" height="20" rx="4"/>`,
      ...[70, 165, 260].map((x) => `<g data-at="cap"><path class="uro-cap" d="M${x} 116 L${x} 70"/><path class="uro-cap" d="M${x - 8} 80 L${x} 68 L${x + 8} 80"/><path class="uro-cap" d="M${x} 144 L${x} 190"/><path class="uro-cap" d="M${x - 8} 180 L${x} 192 L${x + 8} 180"/></g>`),
      h.highlight(14, 34, 302, 192, { hl: 'cap' }),
      T(326, 50, 'metal sheath', { anchor: 'start' }),
      T(326, 94, 'insulation', { anchor: 'start', tone: 'heat', at: 'ins' }),
      T(326, 142, 'active electrode', { anchor: 'start' }),
      T(165, 272, 'capacitive currents', { tone: 'accent', at: 'cap' }),
    ].join(''),
  }), 'uro-box uro-box--sec'),
);

// URO12: direct coupling in the resectoscope circuit.
const couplingScene = () => diagram({
  draw: (h) => [
    // ESU
    `<rect x="60" y="230" width="170" height="110" rx="14" fill="#16353a" stroke="#2fc0ab" stroke-width="2"/>`,
    `<circle cx="110" cy="275" r="9" fill="#f5b83a"/><circle cx="145" cy="275" r="9" fill="#5b95ff"/>`,
    T(145, 324, 'ESU', { tone: 'muted' }),
    // active cable to the resectoscope handle; return cable from the pad
    `<path class="uro-cable" d="M200 230 C 260 150, 420 120, 524 120"/>`,
    `<path class="uro-cable" d="M630 400 C 520 430, 300 430, 200 340"/>`,
    // patient tissue and the pad
    `<path class="uro-body" d="M610 250 C 700 222, 860 222, 940 250 L940 390 L610 390 Z"/>`,
    `<path class="uro-pad" d="M630 392 L920 392 L920 408 L630 408 Z" data-hl="pad"/>`,
    // resectoscope (sheath + active electrode inside)
    `<rect class="uro-handle" x="520" y="98" width="54" height="44" rx="8"/>`,
    `<path class="uro-steel uro-steel--outer" d="M570 120 L790 300"/>`,
    `<path class="uro-steel uro-steel--inner" d="M570 120 L790 300"/>`,
    // low-frequency current: sheath -> tissue -> pad -> back to the ESU
    h.flow('M720 244 C 740 300, 760 350, 780 394', { speed: 1.3, at: 'pad', color: '#f5b83a' }),
    h.flow('M690 220 C 690 300, 690 350, 690 394', { speed: 1.4, at: 'pad', color: '#f5b83a' }),
    h.flow('M630 400 C 520 430, 300 430, 200 340', { speed: 1.6, at: 'pad', color: '#f5b83a' }),
    spark(546, 120, 1.1, 'loose'),
    spark(690, 218, 1.0, 'short'),
    h.highlight(486, 80, 120, 80, { hl: 'loose' }),
    h.highlight(640, 176, 104, 86, { hl: 'short' }),
    T(380, 84, 'loose cable connection', { tone: 'heat', at: 'loose' }),
    T(860, 196, 'short', { tone: 'heat', at: 'short' }), lead(830, 200, 712, 216, 'short'),
    T(775, 440, 'dispersive electrode', { at: 'pad' }),
    T(400, 400, 'low frequency current', { tone: 'cut', at: 'pad', cls: 'uro-sec' }),
  ].join(''),
});

// Place a scene in a positioned box of the stage (used to keep original
// figures clear of the step heading and the caption band).
const boxed = (scene, cls) => ({
  kind: 'custom', assets: scene.assets, images: scene.images, parts: [scene],
  mount(el, api) { el.classList.add('uro-boxed'); const b = document.createElement('div'); b.className = cls; el.append(b); scene.mount(b, api); },
  update(t, api) { scene.update?.(t, api); },
  destroy() { scene.destroy?.(); },
});

// URO11: the 1998 anatomical photograph; the movie flickered between muscle1
// and a stretched crop (muscle2) to suggest contraction (10 fps; shown here
// at 2 frames per second to stay below flash thresholds).
const obturatorScene = () => boxed(sprites({
  frames: ['5f0c399fbe6e482a.png', 'b3c097fe756130ae.png'], w: 326, h: 410, fps: 2,
  alt: 'Anatomical photograph of the thigh muscles; the obturator region appears to twitch.',
  caption: 'Original 1998 photograph', max: 1.4,
}), 'uro-box uro-box--photo');

/* ------------------------------------------------------------------ steps */
const steps = [
  {
    id: 'turp', movie: 'URO1', title: 'TURP: underwater electrosurgery', heading: 'Electrosurgical Applications In Urology',
    video: { src: 'URO1.mp4', w: 320, h: 240, dur: 32.267, source: 'URO1.mov',
      captions: [
        [5.2, 8.0, 'Transurethral resection of the prostate, TURP,'],
        [8.1, 13.1, 'has become a common surgical treatment of benign prostatic hyperplasia, BPH,'],
        [13.6, 17.0, 'a benign enlargement of the prostate gland.'],
        [17.1, 20.9, 'TURP differs in many ways from other electrosurgical procedures,'],
        [20.9, 24.5, 'primarily because it is performed in an underwater environment.'],
        [25.0, 29.9, 'The liquid medium carries heat and disperses current away from the application point'],
        [29.9, 32.2, 'more than a gaseous medium would.'],
      ] },
    alt: '1998 footage introducing transurethral resection of the prostate (TURP), performed in an underwater environment.',
  },
  {
    id: 'underwater', movie: 'URO2', title: 'Highest voltage, most activations', heading: 'Underwater electrosurgery',
    clips: ['u3'],
    scene: underwaterScene(),
    slide: [
      { text: 'Therefore, compared to other procedures, underwater [[electrosurgery|electrosurgery]] employs the highest [[voltage|voltage]] levels, with the most numerous and longest lasting activations.' },
      { text: '[[ESUs|esu]] designed for these applications have maximum [[power|power]] outputs in the range of 300W.', at: 'watts' },
    ],
    alt: 'Bars compare other procedures with underwater electrosurgery: higher voltage level, more activations and longer activations; a gauge marks maximum power outputs in the range of 300 W.',
  },
  {
    id: 'arcing', movie: 'URO3', title: 'Arcing in a liquid', heading: 'Initiating the arc',
    video: { src: 'URO2.mp4', w: 320, h: 240, dur: 27.2, source: 'URO2.mov',
      captions: [
        [5.2, 8.9, 'Lower power levels, suitable for conventional electrosurgery,'],
        [8.9, 12.2, 'are insufficient to initiate arcing in a liquid milieu.'],
        [13.0, 17.9, 'Once arcing begins, however, the power required to maintain the cutting effect is lower.'],
        [18.4, 23.9, 'Some ESUs provide an appropriate high power pulse on activation to begin arcing,'],
        [24.0, 27.2, 'followed by a drop in power during continued cutting.'],
      ] },
    alt: '1998 footage on the power needed to start and maintain arcing in a liquid.',
  },
  {
    id: 'loops', movie: 'URO4', title: 'Thin loop electrodes', heading: 'Loop electrodes',
    video: { src: 'URO3.mp4', w: 320, h: 240, dur: 16.933, source: 'URO3.mov',
      captions: [
        [0.2, 4.0, 'Thin loop electrodes are generally chosen for these applications'],
        [4.0, 8.5, 'because they provide very high current densities and therefore sharp cuts.'],
        [9.0, 12.9, 'The smaller the area of the loop, the greater the current density'],
        [12.9, 16.9, 'and therefore the greater the ability to cut rather than to coagulate.'],
      ] },
    alt: '1998 footage of thin loop electrodes used for resection.',
  },
  {
    id: 'deform', movie: 'URO5', title: 'Suboptimal power and force', heading: 'Loop electrodes',
    video: { src: 'URO4.mp4', w: 320, h: 240, dur: 11.033, source: 'URO4.mov',
      captions: [
        [0.4, 4.6, 'If a suboptimal power level is employed and too much mechanical force is used,'],
        [5.1, 7.4, 'a loop electrode could deform or break'],
        [7.4, 11.0, 'due to stress placed on the loop from the pulling of uncut tissue.'],
      ] },
    alt: '1998 footage: a loop electrode under mechanical stress from uncut tissue.',
  },
  {
    id: 'pathways', movie: 'URO6', title: 'Return pathways of current', heading: 'Pathways of current flow',
    clips: ['u7', 'u8'],
    scene: pathwaysScene(),
    alt: 'Side-view schematic of TURP: the resectoscope passes through the urethra to the prostate; current returns from the loop electrode tip and, in a small part, from the sheath shaft to the dispersive electrode on the skin. When the loop touches the sheath, most current returns from the middle of the sheath.',
  },
  {
    id: 'density', movie: 'URO7', title: 'Heating of the urethra', heading: 'Current density and heat',
    clips: ['u9'],
    scene: densityScene(),
    slide: [
      { text: 'The resultant [[current density|density]] in the mid-section of the urethra could rise to 20 times its normal value.' },
      { text: 'Recall from the heat equation, that heat is directly proportional to the square of the [[current|current]]; thus the heat production in this region could rise 400 times the normal level.', at: 'eq' },
    ],
    alt: 'The urethra with the resectoscope sheath inside; current concentrates in its mid-section: current density times 20, heat production times 400. Card: the heat equation T = I squared t over sigma rho c a squared.',
  },
  {
    id: 'insulate', movie: 'URO8', title: 'Insulating the sheath', heading: 'Insulating the sheath',
    clips: ['u10'],
    scene: insulateScene(),
    slide: [
      { text: 'The obvious solution to this complication is to insulate the metal sheath from the [[active electrode|active]].' },
      { text: 'However, as with [[laparoscopy|lap]], the insulation between the two conductors introduces the issue of capacitive [[currents|current]].', at: 'cap' },
    ],
    alt: 'Left: the original 1998 drawing of a resectoscope. Right: a section of the sheath with insulation between the metal sheath and the active electrode, and capacitive currents crossing the insulation.',
  },
  {
    id: 'prosthesis', movie: 'URO9', title: 'Urethral heating and prostheses', heading: 'Prostheses',
    video: { src: 'URO5.mp4', w: 320, h: 240, dur: 23.867, source: 'URO5.mov',
      captions: [
        [0.0, 2.6, 'A related issue is urethral heating'],
        [2.6, 5.1, 'that occurs when an orthoprosthesis is present.'],
        [6.0, 8.2, 'TURP should be avoided in such a situation.'],
        [8.9, 12.9, 'If the procedure must be performed, be sure that the dispersive electrode'],
        [12.9, 14.7, 'is placed far from the prosthesis'],
        [14.7, 18.1, 'and in such a way as to minimize current flow through the prosthesis.'],
        [19.2, 23.8, 'Also, the activation time and power employed should be reduced to a minimum.'],
      ] },
    alt: '1998 footage on urethral heating when a prosthesis is present and where to place the dispersive electrode.',
  },
  {
    id: 'placement', movie: 'URO10', title: 'Where to place the pad', heading: 'Dispersive electrode placement',
    clips: ['p1', 'p2'],
    scene: legScene({ mode: 'placement' }),
    alt: 'Side view of a leg: current from the active electrode at the pelvis reaches a pad on the anterior thigh directly; with the pad below the knee, all current funnels through the narrow, high-impedance knee, which heats.',
  },
  {
    id: 'obturator', movie: 'URO11', title: 'Obturator muscle stimulation', heading: 'Involuntary limb movement',
    clips: ['u13'],
    scene: obturatorScene(),
    slide: [
      { text: 'Involuntary limb movement, due to stimulation of the obturator muscle, has been observed during TURP procedures.' },
      { text: 'As mentioned before, high [[frequency|frequency]] [[current|current]] can cause muscle contraction if the level of [[power|power]] is sufficiently high. Thus, the high [[power|power]] levels used in TURP may contribute to muscle contraction.' },
    ],
    alt: 'Original 1998 anatomical photograph of the thigh muscles, alternating with a stretched close-up to suggest contraction.',
  },
  {
    id: 'coupling', movie: 'URO12', title: 'Direct coupling', heading: 'Direct coupling',
    clips: ['u14'],
    scene: couplingScene(),
    slide: [
      { text: 'As with [[laparoscopy|lap]], [[direct coupling|direct]] could be the cause of low [[frequency|frequency]] [[current|current]] flow to the [[dispersive electrode|dispersive]].' },
      { text: 'Loose cable connections to the resectoscope, or electrical [[shorts|short]] between the [[active electrode|active]] and the resectoscope, could lead to such coupling.', at: 'loose' },
    ],
    alt: 'Circuit: the ESU, the active cable to the resectoscope and the dispersive electrode under the patient. A loose cable connection and a short between the active electrode and the sheath send low frequency current through the tissue to the dispersive electrode.',
  },
  {
    id: 'response', movie: 'URO13', title: 'If the limb moves', heading: 'Obturator nerve stimulation',
    clips: ['u15'],
    scene: bullets({
      place: 'left',
      title: 'If limb movement is observed',
      items: [
        { text: 'check the placement of the dispersive electrode', at: 'check' },
        { text: 'reduce the ESU power level to the minimum possible value', at: 'reduce' },
        { text: 'inspect the equipment for short sites: loose connections, breaks in insulation', at: 'inspect' },
      ],
      over: legScene({ mode: 'check', right: true }),
    }),
    slide: [
      { text: 'Stimulation of the obturator nerve is not life-threatening, but the related movement may cause movement of the resectoscope and possible perforation.' },
    ],
    alt: 'The leg with the dispersive electrode on the anterior thigh, and three actions from the narration: check the pad placement, reduce the ESU power to the minimum, inspect for short sites.',
  },
];

export default {
  id: 'urology',
  progressId: 'or.specialty.urology',
  cover: 'img/urology_cover.jpg',
  css: new URL('./urology.css', import.meta.url).href,
  glossary,
  clips,
  steps,
};
