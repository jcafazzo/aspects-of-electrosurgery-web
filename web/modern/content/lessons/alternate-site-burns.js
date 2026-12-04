// "Alternate ground site burns": lesson module for #/lesson/alternate-site-burns
// (catalog id or.safe.burns), module "The electrosurgical environment".
// Lesson-module contract: AUTHORING.md.
//
// Source: 1998 Director movies CLIN49-CLIN52 (CLIN49 sets gburns 0 -> 1,
// CLIN52 sets it to 2 and continues to CLIN53 "Interference with Other
// Devices"). What the 1998 screens did:
//
//   CLIN49  title "Alternate ground site burns"; whiteboard text #57 with
//           "vo11-1a", #58 added with "vo11-1b"; the board closes on the OR
//           scene: an ECG electrode on the chest, the ESU glowing, while
//           "clin11-1c" lists the accessories; then board #59 with "11-1b"
//           ("current" linked to TERMS C7).
//   CLIN50  board #40 with "clin11-2" ("alternate ground site burns" -> A2,
//           "current density" -> C8).
//   CLIN51  no text: an animation of the patient (dispersive pad on the upper
//           arm, the hand resting against the thigh); current flows from the
//           active electrode to the pad and through the skin-to-skin contact,
//           with "11-3".
//   CLIN52  board #40 with "11-4" ("electrosurgery" -> E1, "current" -> C7).
//
// Steps follow that order (CLIN49 is three steps: board, OR scene, board).
// There are no questions or other interactions in these movies besides the
// glossary links, which are kept. The 1998 picture of the patient is replaced
// by a schematic plan view (SVG): table, patient outline, ESU, cables, and the
// current paths the narration describes, lit on the narrated word. No image
// of an injury is drawn: the contact point is marked by a ring and a glow.
// Every diagram label restates the narration or the on-screen text.
//
// Narration = the ORIGINAL WAV clips. Captions: whisper.cpp (small.en)
// drafts, re-timed from word timestamps and silence detection, proofread
// against the on-screen text. On-screen text verbatim from the richtext
// members; edits: CLIN50 "likehood" -> "likelihood".

import { diagram, htmlScene, layers } from '../../lib/scenes.js';

/* ------------------------------------------------------------------ clips */
const clips = {
  a1: { snd: '300a7ab7e8e91ff2.wav', dur: 11.424, movie: 'CLIN49', label: 'vo11-1a',
    cues: [
      [0.2, 2.1, 'For grounded units in particular,'],
      [2.2, 6.4, 'staff must be careful to ensure that the patient is not inadvertently grounded'],
      [6.4, 11.0, 'at any time during the procedure other than at the dispersive pad location.'],
    ],
    beats: [[0.3, 'grounded'], [4.8, 'inadv'], [9.7, 'pad']] },
  a2: { snd: '85f2329e81464c1c.wav', dur: 6.037, movie: 'CLIN49', label: 'vo11-1b',
    cues: [
      [0.0, 2.6, 'In the operating room, various accessories'],
      [2.6, 6.0, 'may provide alternate paths for the electrosurgical current.'],
    ],
    beats: [[0, 'l2'], [3.2, 'alt']] },
  a3: { snd: '3b09f11e9684d68a.wav', dur: 10.875, movie: 'CLIN49', label: 'clin11-1c',
    cues: [
      [0.5, 4.7, 'These may include operating tables, ECG electrodes,'],
      [5.2, 10.0, 'instrument tables, IV poles and any medical personnel.'],
    ],
    beats: [[1.5, 'table'], [3.3, 'ecg'], [5.2, 'inst'], [6.9, 'iv'], [7.9, 'staff']] },
  a4: { snd: 'a9f5493ff6a6b849.wav', dur: 9.381, movie: 'CLIN49', label: '11-1b',
    cues: [
      [0.1, 4.2, 'The patient is not the only one who can be subjected to alternate pathway burns.'],
      [4.9, 9.2, 'A well grounded physician can also offer a path of low resistance for a current.'],
    ],
    beats: [[5.0, 'phys'], [7.3, 'low']] },
  b1: { snd: '09a76257a19e9a7c.wav', dur: 23.499, movie: 'CLIN50', label: 'clin11-2',
    cues: [
      [1.1, 4.55, 'As is often the case in alternate ground site burns,'],
      [4.9, 7.0, 'the contact area tends to be small.'],
      [8.0, 10.45, 'This again, produces a high current density,'],
      [10.95, 13.3, 'greatly increasing the likelihood of a burn.'],
      [14.5, 17.4, 'If the burn region is not easily visible,'],
      [17.45, 20.1, 'the burn may go unnoticed during the procedure,'],
      [20.5, 22.4, 'preventing staff from intervening.'],
    ],
    beats: [[1.6, 'site'], [4.9, 'small'], [8.6, 'dense'], [14.5, 'l2'], [15.4, 'unseen']] },
  c1: { snd: '4082314922e6a1f3.wav', dur: 14.048, movie: 'CLIN51', label: '11-3',
    cues: [
      [0.0, 3.7, 'Isolated electrosurgical units offer significantly greater protection'],
      [3.7, 5.75, 'against this electrosurgical hazard.'],
      [6.4, 10.4, 'However, alternate path high density currents still occur'],
      [10.4, 14.0, 'between the active and dispersive electrodes as shown here.'],
    ],
    beats: [[0.1, 'iso'], [7.7, 'alt'], [10.9, 'ends'], [13.2, 'shown']] },
  d1: { snd: '33e8436b4919f3b0.wav', dur: 10.867, movie: 'CLIN52', label: '11-4',
    cues: [
      [0.2, 3.7, 'Laparoscopic electrosurgery introduces a number of potential'],
      [3.7, 7.3, 'alternate high density current paths that can be avoided.'],
      [8.0, 10.4, 'More on this later in the laparoscopic section.'],
    ],
    beats: [[3.7, 'alt'], [8.0, 'more']] },
};

/* ------------------------------------------------------------------ glossary */
// Verbatim from the 1998 TERMS movie (frame label = code). "active or and" (A2)
// kept as published; C7 capitalised as in the other modules.
const glossary = {
  current: { code: 'C7' },
  altburn: { code: 'A2' },
  density: { code: 'C8' },
  electrosurgery: { code: 'E1' },
};

/* ------------------------------------------------------------------ drawing
   Plan view of the operating table, 960 x 540 viewBox. Head on the left, feet
   on the right; the step heading owns the top-left corner. */
const AMBER = '#f5b83a';
const lab = (x, y, text, o = {}) => `<text class="asb-label${o.tone ? ` asb-label--${o.tone}` : ''}${o.minor ? ' asb-minor' : ''}" x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}"${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}>${text}</text>`;
const flow = (d, o = {}) => `<path class="sc-flow${o.cls ? ` ${o.cls}` : ''}" d="${d}" style="--sc-flow-dur:${o.speed || 1.2}s;${o.color ? `--sc-flow:${o.color};` : ''}"${o.at ? ` data-at="${o.at}"` : ''}/>`;
const ring = (cx, cy, r, o = {}) => `<circle class="asb-ring" cx="${cx}" cy="${cy}" r="${r}"${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}/>`;
const glow = (cx, cy, r, at) => `<circle class="asb-glow" cx="${cx}" cy="${cy}" r="${r}" fill="url(#asb-hot)"${at ? ` data-at="${at}"` : ''}/>`;
const ground = (x, y, o = {}) => `<g class="asb-ground" transform="translate(${x} ${y})"${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}><path d="M0 -26 V0 M-22 0 H22 M-14 9 H14 M-6 18 H6"/></g>`;
const DEFS = `<radialGradient id="asb-hot"><stop offset="0" stop-color="${AMBER}" stop-opacity=".85"/><stop offset=".45" stop-color="${AMBER}" stop-opacity=".35"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></radialGradient>`;

const BODY = [
  '<ellipse cx="222" cy="305" rx="30" ry="33"/>',            // head
  '<rect x="244" y="292" width="20" height="26" rx="6"/>',     // neck
  '<rect x="255" y="256" width="215" height="98" rx="40"/>',   // torso
  '<rect x="450" y="262" width="80" height="86" rx="32"/>',    // pelvis
  '<rect x="266" y="226" width="196" height="26" rx="13"/>',   // arm (far side)
  '<rect x="266" y="358" width="236" height="26" rx="13"/>',   // arm (near side), hand at the hip
  '<rect x="515" y="266" width="250" height="36" rx="18"/>',   // leg
  '<rect x="515" y="310" width="250" height="36" rx="18"/>',   // leg
  '<ellipse cx="772" cy="284" rx="12" ry="16"/><ellipse cx="772" cy="328" rx="12" ry="16"/>', // feet
].join('');
// Outline of the union: stroked copy underneath, filled copy on top.
const table = (o = {}) => `<rect class="asb-table" x="170" y="205" width="620" height="200" rx="22"${o.hl ? ` data-hl="${o.hl}"` : ''}/>`;
const patient = () => `<g class="asb-body"><g class="asb-body__edge">${BODY}</g><g class="asb-body__fill">${BODY}</g></g>`;
const esu = (o = {}) => `<g class="asb-esu"${o.hl ? ` data-hl="${o.hl}"` : ''}>
  <rect class="asb-esu__case" x="772" y="44" width="156" height="88" rx="12"/>
  <rect class="asb-esu__panel" x="784" y="58" width="132" height="44" rx="6"/>
  <circle cx="808" cy="80" r="8" fill="${AMBER}"/><circle cx="836" cy="80" r="8" fill="#5b95ff"/>
  <rect x="860" y="70" width="44" height="20" rx="3" fill="#3b1110" stroke="#ff6f61" stroke-width="1.5"/>
</g>`;
const pencil = () => `<g class="asb-pencil"><path class="asb-cable" d="M772 112 C 640 112 470 118 404 166"/><path class="asb-pencil__body" d="M404 166 L346 270"/><path class="asb-pencil__tip" d="M346 270 L337 287"/></g>`;
const pad = (x, y, w, h, o = {}) => `<rect class="asb-pad" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"${o.hl ? ` data-hl="${o.hl}"` : ''}/>`;
const cable = (d) => `<path class="asb-cable" d="${d}"/>`;

// Current from the ESU through the pencil, the patient and the pad on the
// thigh, back to the ESU.
const LOOP = 'M772 112 C 640 112 470 118 404 166 L337 287 C 420 300 540 300 638 284 C 660 200 934 214 914 132';
const RETURN_THIGH = 'M638 268 C 660 200 934 214 914 132';

/* ------------------------------------------------------------------ scenes */
function sceneGrounded() {
  return diagram({
    defs: DEFS,
    draw: () => [
      table(), patient(),
      cable(RETURN_THIGH), pad(600, 258, 78, 52, { hl: 'pad' }), esu({ hl: 'grounded' }), pencil(),
      `<path class="asb-wire" d="M826 132 V158"/>`, ground(826, 160, { hl: 'grounded' }),
      flow(LOOP, { speed: 1.3 }),
      lab(758, 94, 'grounded unit', { anchor: 'end', at: 'grounded' }),
      lab(640, 244, 'dispersive pad', { at: 'pad' }),
      // An unintended ground contact at the hand (the "alternate path").
      ring(500, 371, 22, { hl: 'inadv' }),
      `<path class="asb-wire" d="M500 384 V420" data-at="inadv"/>`, ground(500, 446, { at: 'inadv' }),
      flow('M337 287 C 390 330 450 360 498 371 L500 420', { color: AMBER, speed: 0.9, at: 'alt' }),
      glow(500, 371, 46, 'alt'),
      lab(530, 448, 'alternate path', { anchor: 'start', tone: 'amber', at: 'alt' }),
    ].join(''),
  });
}

// CLIN49 OR scene: the accessories named in the narration, each lit on its word.
function sceneAccessories() {
  return diagram({
    defs: DEFS,
    draw: () => [
      table({ hl: 'table' }), patient(), esu(), pencil(),
      flow('M772 112 C 640 112 470 118 404 166 L337 287', { speed: 1.3 }),
      // operating table
      lab(470, 446, 'operating tables', { at: 'table' }),
      // ECG electrodes + monitor
      `<g data-at="ecg"><path class="asb-lead" d="M298 272 C 260 220 220 170 176 156"/><path class="asb-lead" d="M298 338 C 230 300 210 190 176 170"/>
        <rect class="asb-dev" x="66" y="126" width="110" height="64" rx="8"/><path class="asb-trace" d="M78 162 h18 l6 -16 l7 30 l6 -14 h20 l6 -16 l7 30 l6 -14 h14"/>
        <circle class="asb-ecg" cx="298" cy="272" r="11"/><circle class="asb-ecg" cx="298" cy="338" r="11"/></g>`,
      flow('M298 272 C 260 220 220 170 176 156', { color: AMBER, speed: 0.9, at: 'ecg' }),
      lab(62, 112, 'ECG electrodes', { anchor: 'start', at: 'ecg', tone: 'amber' }),
      // instrument table
      `<g data-at="inst"><rect class="asb-dev" x="826" y="226" width="114" height="150" rx="10"/><path class="asb-tools" d="M848 256 h70 M848 284 h56 M848 312 h70 M848 340 h44"/></g>`,
      flow('M784 322 L826 322', { color: AMBER, speed: 0.7, at: 'inst' }),
      lab(950, 446, 'instrument tables', { anchor: 'end', at: 'inst', tone: 'amber' }),
      // IV pole (seen from above: base legs, pole, bag) and its line to the arm
      `<g data-at="iv"><path class="asb-tools" d="M112 196 V330 M86 330 H138 M96 196 H128"/><ellipse class="asb-bag" cx="112" cy="222" rx="14" ry="20"/><path class="asb-lead" d="M112 242 C 130 300 200 250 282 238"/></g>`,
      flow('M282 238 C 200 250 130 300 112 244', { color: AMBER, speed: 0.9, at: 'iv' }),
      lab(112, 372, 'IV poles', { at: 'iv', tone: 'amber' }),
      // medical personnel (plan view: shoulders and head), hand on the patient
      `<g data-at="staff"><path class="asb-arm" d="M588 150 C 560 190 548 222 540 262"/><ellipse class="asb-person" cx="616" cy="134" rx="56" ry="24"/><circle class="asb-person__head" cx="616" cy="134" r="18"/></g>`,
      flow('M540 266 C 548 222 560 190 600 140', { color: AMBER, speed: 0.9, at: 'staff' }),
      lab(616, 74, 'medical personnel', { at: 'staff', tone: 'amber' }),
    ].join(''),
  });
}

function scenePhysician() {
  return diagram({
    defs: DEFS,
    draw: () => [
      table(), patient(), cable(RETURN_THIGH), pad(600, 258, 78, 52), esu(), pencil(),
      flow(LOOP, { speed: 1.3 }),
      `<path class="asb-arm" d="M600 152 C 560 190 520 230 506 262"/><ellipse class="asb-person" cx="620" cy="132" rx="56" ry="24"/><circle class="asb-person__head" cx="620" cy="132" r="18"/>`,
      `<path class="asb-wire" d="M676 132 H712 V150" data-at="phys"/>`, ground(712, 176, { at: 'phys' }),
      ring(506, 262, 20, { hl: 'phys' }),
      flow('M337 287 C 400 280 470 270 506 262 C 520 230 560 190 610 140 L676 132 H712 V150', { color: AMBER, speed: 0.9, at: 'phys' }),
      lab(560, 82, 'well grounded physician', { at: 'phys', tone: 'amber' }),
      lab(470, 448, 'path of low resistance', { at: 'low', tone: 'amber' }),
    ].join(''),
  });
}

// CLIN50: current crowding into a small contact area.
function sceneDensity() {
  const fan = [];
  for (let i = 0; i < 9; i++) {
    const x0 = 150 + i * 82.5;                 // spread at the bottom of the tissue
    const x1 = 470 + i * 2.5;                  // squeezed into the small contact
    fan.push(`M${x0.toFixed(1)} 470 C ${x0.toFixed(1)} 380 ${x1.toFixed(1)} 360 ${x1.toFixed(1)} 300 L${x1.toFixed(1)} 150`);
  }
  return diagram({
    defs: DEFS + '<linearGradient id="asb-tissue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3b33"/><stop offset="1" stop-color="#2a1c19"/></linearGradient>',
    draw: () => [
      '<rect class="asb-tissue" x="110" y="300" width="740" height="200" rx="18" fill="url(#asb-tissue)"/>',
      lab(140, 340, 'patient', { anchor: 'start', tone: 'muted', minor: true }),
      // the alternate ground site: a grounded conductor touching the skin at a small spot
      '<rect class="asb-metal" x="462" y="132" width="36" height="168" rx="6"/>',
      `<path class="asb-wire" d="M480 132 V96"/>`, ground(480, 96 + 26),
      lab(446, 200, 'alternate ground site', { anchor: 'end', at: 'site' }),
      ring(480, 302, 26, { hl: 'small' }),
      lab(520, 258, 'small contact area', { anchor: 'start', at: 'small' }),
      fan.map((d) => flow(d, { color: AMBER, speed: 1.0, at: 'dense', cls: 'asb-fan' })).join(''),
      glow(480, 304, 70, 'dense'),
      lab(520, 212, 'high current density', { anchor: 'start', at: 'dense', tone: 'amber' }),
      // "not easily visible": a drape slides over the contact point
      '<g class="asb-drape" data-at="unseen"><path d="M330 282 C 400 270 560 270 630 282 L668 430 C 540 446 420 446 292 430 Z"/></g>',
      lab(480, 392, 'may go unnoticed', { at: 'unseen' }),
    ].join(''),
  });
}

// CLIN51: isolated unit; pad on the upper arm, hand resting against the hip.
function sceneIsolated() {
  return diagram({
    defs: DEFS,
    draw: () => [
      table(), patient(),
      cable('M318 392 C 250 440 140 420 140 300 C 140 150 560 96 772 118'),
      pad(292, 352, 56, 38, { hl: 'ends' }), esu({ hl: 'iso' }), pencil(),
      flow('M772 118 C 560 96 470 118 404 166 L337 287 L322 366', { speed: 1.2 }),
      flow('M318 392 C 250 440 140 420 140 300 C 140 150 560 96 772 118', { speed: 1.6 }),
      lab(758, 94, 'isolated unit', { anchor: 'end', at: 'iso' }),
      // alternate path: through the body to the hip, across the skin-to-skin
      // contact, back along the forearm to the pad
      ring(337, 287, 18, { hl: 'ends' }),
      flow('M337 287 C 400 300 460 330 496 356 C 450 372 390 372 350 372', { color: AMBER, speed: 0.9, at: 'alt' }),
      ring(498, 360, 22, { hl: 'shown' }),
      glow(498, 360, 54, 'shown'),
      lab(530, 432, 'alternate path', { anchor: 'start', at: 'alt', tone: 'amber' }),
      lab(530, 468, 'high density current', { anchor: 'start', at: 'alt', tone: 'amber' }),
    ].join(''),
  });
}

// CLIN52: a laparoscopic instrument through a port, and where to read more.
function sceneLaparoscopy() {
  const lap = diagram({
    defs: DEFS,
    draw: () => [
      '<path class="asb-wall" d="M40 214 C 200 192 400 188 560 210 L560 258 C 400 236 200 240 40 262 Z"/>',
      lab(60, 182, 'abdominal wall', { anchor: 'start', tone: 'muted', minor: true }),
      '<rect class="asb-metal" x="448" y="150" width="44" height="160" rx="6"/>',
      '<rect class="asb-shaft" x="460" y="80" width="20" height="340" rx="6"/>',
      '<path class="asb-jaw" d="M464 420 L452 458 M476 420 L488 458"/>',
      '<path class="asb-cable" d="M470 80 C 470 50 520 36 560 40"/>',
      ...[[470, 330, 380, 372], [470, 380, 400, 440], [470, 300, 560, 330], [470, 404, 560, 446]].map(([x1, y1, x2, y2]) =>
        flow(`M${x1} ${y1} L${x2} ${y2}`, { color: AMBER, speed: 0.8, at: 'alt', cls: 'asb-dash' })),
      lab(48, 318, 'potential alternate', { anchor: 'start', at: 'alt', tone: 'amber' }),
      lab(48, 356, 'high density', { anchor: 'start', at: 'alt', tone: 'amber' }),
      lab(48, 394, 'current paths', { anchor: 'start', at: 'alt', tone: 'amber' }),
    ].join(''),
  });
  const more = htmlScene(`<nav class="asb-more" data-at="more" aria-label="The laparoscopic section">
    <p class="asb-more__k">More in the laparoscopic section</p>
    <a class="asb-more__a" href="#/lesson/insulation-failure">Insulation failure</a>
    <a class="asb-more__a" href="#/lesson/direct-coupling">Direct coupling</a>
    <a class="asb-more__a" href="#/lesson/capacitive-coupling">Capacitive coupling</a>
  </nav>`);
  return layers(lap, more);
}

/* ------------------------------------------------------------------ steps */
const L57 = 'For grounded units in particular, staff must be careful to ensure that the patient is not inadvertently grounded at any time during the procedure other than at the dispersive pad location.';
const L58 = 'In the operating room, various accessories may provide alternate paths for the electrosurgical current.';

const steps = [
  {
    id: 'grounded', movie: 'CLIN49', title: 'Grounded units and alternate paths', heading: 'Alternate ground site burns',
    clips: ['a1', 'a2'],
    scene: sceneGrounded(),
    slide: [{ text: L57 }, { text: L58, at: 'l2' }],
    alt: 'Plan view of a patient on the operating table. A grounded electrosurgical unit sends current through the active electrode at the chest, through the patient to the dispersive pad on the thigh and back to the unit. The patient\'s hand touches a grounded point, and part of the current takes that alternate path to ground.',
  },
  {
    id: 'accessories', movie: 'CLIN49', title: 'Accessories that offer a path', heading: 'Alternate ground site burns',
    clips: ['a3'],
    scene: sceneAccessories(),
    slide: [],
    alt: 'The patient on the operating table with the accessories named in the narration lit one by one: the operating table, ECG electrodes on the chest leading to a monitor, an instrument table at the feet, an IV pole connected to the arm, and a member of the staff touching the patient, each with current flowing to it.',
  },
  {
    id: 'physician', movie: 'CLIN49', title: 'The grounded physician', heading: 'Alternate ground site burns',
    clips: ['a4'],
    scene: scenePhysician(),
    slide: [{ text: 'The patient is not the only one who can be subjected to alternate pathway burns. A well grounded physician can also offer a path of low resistance for a [[current|current]].' }],
    alt: 'A physician, connected to ground, touches the patient during electrosurgery; part of the current flows from the active electrode through the patient into the physician\'s hand and on to ground.',
  },
  {
    id: 'density', movie: 'CLIN50', title: 'Small contact, high current density', heading: 'Alternate ground site burns',
    clips: ['b1'],
    scene: sceneDensity(),
    slide: [
      { text: 'As is often the case in [[alternate ground site burns|altburn]], the contact area tends to be small. This again, produces a high [[current density|density]], greatly increasing the likelihood of a burn.' },
      { text: 'If the burn region is not easily visible, the burn may go unnoticed during the procedure, preventing staff from intervening.', at: 'l2' },
    ],
    alt: 'Cross-section of the patient\'s tissue touched by a grounded conductor at one small spot. Current lines spread through the tissue converge into the small contact area, where the current density is high and the spot glows. A drape then covers the spot: it may go unnoticed.',
  },
  {
    id: 'isolated', movie: 'CLIN51', title: 'Isolated units', heading: 'Alternate ground site burns',
    clips: ['c1'],
    scene: sceneIsolated(),
    slide: [],
    alt: 'An isolated electrosurgical unit with the dispersive pad on the patient\'s upper arm. Most current flows from the active electrode at the chest to the pad, but an alternate path runs through the body to the hip, across the point where the hand rests against it, and back along the forearm to the pad; that contact point glows.',
  },
  {
    id: 'laparoscopy', movie: 'CLIN52', title: 'Laparoscopic electrosurgery', heading: 'Alternate ground site burns',
    clips: ['d1'],
    scene: sceneLaparoscopy(),
    slide: [{ text: 'Laparoscopic [[electrosurgery|electrosurgery]] introduces a number of potential alternate high density [[current|current]] paths that can be avoided. More on this in the Laparoscopic section.' }],
    alt: 'A laparoscopic instrument passing through a port in the abdominal wall, with possible stray current paths around it, and links to the topics of the laparoscopic section: insulation failure, direct coupling and capacitive coupling.',
  },
];

export default {
  id: 'alternate-site-burns',
  progressId: 'or.safe.burns',
  css: new URL('./alternate-site-burns.css', import.meta.url).href,
  sourceNote: 'Narration and on-screen text from the 1998 disc (CLIN49–CLIN52). Diagrams redrawn from the narration; captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
