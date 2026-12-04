// "Direct coupling": lesson module for #/lesson/direct-coupling (catalog id
// or.lap.direct). Lesson-module contract: web/modern/AUTHORING.md.
//
// Source: 1998 Director movies CLIN81, CLIN83, CLIN84, CLIN85, CLIN86 (NEXT order;
// CLIN81's NEXT jumps straight to CLIN83). CLIN82 ("buzzing the hemostat") is an
// unreachable draft in 1998 and is listed as `unused` in the catalog: not authored.
// Completion: gdirect 0->1 CLIN81, ->2 CLIN83, ->3 CLIN86 exitFrame (here: the last step).
//
// Narration = the ORIGINAL WAV clips. Captions: whisper (tools/modern_transcribe.sh)
// cross-checked against a second word-timed whisper pass and the on-screen text,
// then re-timed to the word timestamps; times are clip-local seconds.
// On-screen text (`slide`, `heading`, diagram labels) is verbatim from the richtext
// members. edits: CLIN81 "extention" -> "extension".
//
// Interactions in 1998: none besides the glossary hot-words (`texthighlight` in
// CLIN81/83/86; the copies of that handler in CLIN84/85 have no hot-word sprites in
// the score). They are reproduced as [[glossary]] links on the same words. CLIN81
// linked the line-broken second "active / electrode" as two sprites, the second
// half to E2 "Electrode" (a 1998 slip): here the whole phrase links to A1 like the
// other two. The heading word "Direct Coupling" (D2) is linked in the CLIN83 line.
//
// Scenes: crisp SVG cross-sections drawn with ./direct-coupling.lap.mjs (shared
// with the capacitive-coupling lesson), redrawing the 1998 DC-mt/DC-pl animations
// (metal cannula with metal or plastic anchor, current flowing from the electrode
// tip into the cannula) with the toolkit flow helper; beats are timed to the words.

import { diagram, svg } from '../../lib/scenes.js';
import * as L from './direct-coupling.lap.mjs';

const { PORT: P, C: K } = L;

/* ------------------------------------------------------------------ clips */
const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  lap13: c('3dfe04122b19e16b.wav', 31.347, 'CLIN81', 'lap13', [
    [0.2, 4.6, 'The second aspect of electrosurgical risk in laparoscopy is direct coupling.'],
    [5.5, 9.9, 'This occurs when electrical current is transferred from the active electrode'],
    [10.0, 14.6, 'to another conductor within the surgical field, such as a metallic instrument.'],
    [15.5, 19.8, 'This instrument now becomes an extension of the active electrode itself,'],
    [20.0, 24.4, 'conducting current to any tissue close to or in contact with the instrument.'],
    [25.0, 28.1, 'Current can flow out anywhere along its length,'],
    [28.2, 31.3, 'most notably out of the surgeon’s field of view.'],
  ], [[6.0, 'act'], [10.0, 'contact'], [12.9, 'metal'], [15.6, 'ext'], [20.0, 'stray'], [25.0, 'along'], [28.3, 'fov']]),
  lap13b: c('51d96954a3416991.wav', 8.393, 'CLIN81', 'lap13b', [
    [0.0, 2.7, 'It is of utmost importance, therefore,'],
    [2.8, 5.3, 'to only activate the unit when the distal end'],
    [5.3, 8.2, 'of the active electrode is in clear view.'],
  ], [[0, 'p3'], [4.7, 'tipview']]),
  lap15: c('6b60b19ff826ec8c.wav', 9.288, 'CLIN83', 'lap15', [
    [0.2, 4.4, 'Another direct coupling situation can occur with the cannula.'],
    [4.9, 9.2, 'This results when the electrode is activated while in contact with the cannula wall.'],
  ], [[3.2, 'cannula'], [5.9, 'elec'], [6.5, 'act'], [7.4, 'touch']]),
  lap15a: c('b6f84a4d1fe56246.wav', 11.751, 'CLIN84', 'lap15a', [
    [0.1, 2.3, 'With a metal cannula and anchor,'],
    [2.4, 5.6, 'the current from an unintended activation should disperse'],
    [5.7, 7.9, 'from the active electrode into the cannula,'],
    [8.0, 11.7, 'and then disperse harmlessly over the large area of the anchor.'],
  ], [[0.4, 'mc'], [1.5, 'ma'], [3.3, 'act'], [6.0, 'contact'], [7.3, 'into'], [9.1, 'disperse']]),
  lap15b: c('f55a6cf713ed95e8.wav', 25.708, 'CLIN85', 'lap15b', [
    [0.0, 3.9, 'For a non-conducting anchor such as plastic, however,'],
    [4.0, 7.2, 'the current is insulated from the abdominal wall'],
    [7.3, 10.6, 'until the activated instrument comes in contact with,'],
    [10.7, 14.5, 'or is in close proximity to, conductive tissue.'],
    [15.1, 18.7, 'The tissue then provides a path of least resistance,'],
    [18.8, 21.0, 'often with a small contact area.'],
    [21.2, 24.6, 'The result can be inadvertent damage to the contacted tissue.'],
  ], [[1.0, 'pa'], [4.0, 'act'], [5.0, 'insulated'], [9.1, 'touch'], [13.2, 'tissue'], [16.5, 'path'], [19.7, 'small'], [21.4, 'damage']]),
  lap16: c('5a49bd019bcf6342.wav', 29.443, 'CLIN86', 'lap16', [
    [0.0, 3.9, 'There are some precautions that can be taken to prevent these situations from occurring.'],
    [5.4, 8.9, 'Remove all electrodes from the site when not in use.'],
    [9.1, 12.9, 'Visually confirm the location of the electrode when activating.'],
    [13.1, 16.0, 'Avoid activating the electrode until it is situated'],
    [16.1, 19.2, 'at the location where the current is to be applied.'],
    [19.9, 23.2, 'Place the electrode in a safe location after use'],
    [23.3, 27.1, 'to ensure that the patient or staff are not inadvertently burned'],
    [27.2, 29.3, 'if activation of the electrode occurs.'],
  ], [[5.4, 'p1'], [5.6, 'out', 9.1], [9.1, 'p2'], [9.1, 'view', 19.9], [13.1, 'p3'], [18.2, 'applied', 19.9], [19.9, 'p4'], [20.0, 'out']]),
};

/* ------------------------------------------------------------------ glossary (1998 TERMS, verbatim) */
const glossary = {
  direct: { code: 'D2' },
  current: { code: 'C7' },
  active: { code: 'A1' },
  electrode: { code: 'E2' },
};

/* ------------------------------------------------------------------ scenes */
const D = (draw, o = {}) => diagram({ defs: L.defs(), draw: () => draw(svg), ...o });
const Z = (draw) => diagram({ defs: L.defs(), viewBox: L.ZOOM, draw: () => L.zoomed(draw(svg)) });

// CLIN81: active electrode touching a bare metal instrument inside the abdomen; the
// instrument conducts current along its length, here to a bowel loop that lies
// outside the laparoscope's field of view.
function sceneTwoInstruments() {
  const A = L.axis(700, 140), M = L.axis(290, 42), S = L.axis(560, 100);
  const apex = S.P(92);
  const contact = A.P(268);
  const stray = M.P(121, 9);
  return D(() => `${L.wall()}
    ${L.bowel(['M240 372 C262 318 340 300 392 318 S452 372 424 404 S330 420 300 470', 'M560 512 C600 476 670 478 700 500 S790 532 830 498 S910 466 990 492', 'M700 440 C730 404 800 404 826 432 S900 470 990 430'])}
    ${L.cone(apex, 113, 27, 205, { at: 'fov' })}
    ${S.g(`${L.cannulaLocal({ s0: -112, s1: 40 })}${L.scopeLocal({ s0: -175, st: 92 })}`)}
    ${M.g(`${L.cannulaLocal({ s0: -96, s1: 110 })}<g class="lap-energ" data-hl="ext">${L.metalLocal({ s0: -150, st: 336 })}<rect x="-176" y="-11" width="30" height="22" rx="6" fill="#2a3339" stroke="#5c6a71" stroke-width="1.5"/></g>
      ${L.flow('M268 0 L124 0', K.amber, { at: 'ext' })}${L.flow('M272 0 L326 0', K.amber, { at: 'ext' })}`)}
    ${A.g(`${L.cannulaLocal({ s0: -112, s1: 130 })}<g class="lap-energ lap-energ--teal" data-hl="act">${L.electrodeLocal({ st: 270 })}</g>
      ${L.flow('M-330 0 L262 0', K.teal, { at: 'act' })}`)}
    ${L.spark(contact[0], contact[1] + 2, { at: 'contact' })}
    ${L.flow(`M${stray[0]} ${stray[1] - 6} L${stray[0] - 4} ${stray[1] + 18}`, K.amber, { at: 'stray', cls: 'lap-flow--thin' })}
    ${L.hazard(stray[0], stray[1] + 4, { at: 'along' })}
    <circle class="lap-ring" cx="${contact[0]}" cy="${contact[1]}" r="24" data-hl="tipview"/>
    ${L.tag(...A.P(150), 690, 352, 'active electrode', { at: 'act' })}
    ${L.tag(...M.P(-40), 300, 120, 'metallic instrument', { at: 'metal' })}
    ${L.tag(548, 392, 620, 404, 'field of view', { at: 'fov' })}
    ${L.tag(contact[0] - 18, contact[1] + 14, 410, 482, 'distal end', { at: 'tipview', anchor: 'end', minor: true })}`);
}

// CLIN83: the bare tip, pulled back inside the cannula, touches the cannula wall.
const TIP_IN = 140, O_IN = -3.5;                       // electrode withdrawn, resting on the lower wall
const contactIn = P.P(TIP_IN - 8, -11);
const cannulaFlows = (at, from = TIP_IN - 8) => `${L.flow(`M${from} 12.7 L-104 12.7`, K.amber, { at, cls: 'lap-flow--thin' })}${L.flow(`M${from} -12.7 L-104 -12.7`, K.amber, { at, cls: 'lap-flow--thin' })}${L.flow(`M${from} 12.7 L148 12.7`, K.amber, { at, cls: 'lap-flow--thin' })}`;
const elecFlow = (at, st = TIP_IN, o = O_IN) => L.flow(`M-330 ${o} L${st - 10} ${o}`, K.teal, { at });

function sceneCannula() {
  return Z(() => L.portScene({
    cannula: 'metal', anchor: null, tip: TIP_IN, o: O_IN, pad: false, energ: 'touch',
    inner: `${elecFlow('act')}${cannulaFlows('touch')}<rect class="lap-ring" x="-110" y="-22" width="262" height="44" rx="14" data-hl="cannula"/>`,
    front: `${L.spark(...contactIn, { at: 'touch' })}
      ${L.tag(...P.P(-60, 16), 812, 180, 'cannula', { at: 'cannula' })}
      ${L.tag(...P.P(60, -8), 470, 250, 'electrode', { at: 'elec', anchor: 'end' })}
      ${L.tag(contactIn[0] - 4, contactIn[1] + 6, 470, 380, 'cannula wall', { at: 'touch', anchor: 'end', tone: 'amber' })}`,
  }));
}

// CLIN84: metal cannula + metal anchor: the stray current spreads over the anchor's area.
function sceneMetalAnchor() {
  return Z(() => L.portScene({
    cannula: 'metal', anchor: 'metal', tip: TIP_IN, o: O_IN,
    back: L.wallDispersal('disperse'),
    energ: 'into',
    inner: `${elecFlow('act')}${cannulaFlows('into')}`,
    front: `${L.spark(...contactIn, { at: 'contact' })}
      ${L.tag(...P.P(-60, 16), 585, 175, 'metal cannula', { hl: 'mc', anchor: 'end' })}
      ${L.tag(...P.P(-14, -30), 915, 160, 'metal anchor', { hl: 'ma', anchor: 'end' })}`,
  }));
}

// CLIN85: metal cannula + plastic anchor: no path through the wall; the current leaves
// where the energised cannula meets conductive tissue, through a small contact area.
function scenePlasticAnchor() {
  const cp = L.CONTACT;
  return Z(() => L.portScene({
    cannula: 'metal', anchor: 'plastic', tip: TIP_IN, o: O_IN, touch: 'touch', touchHl: 'tissue', energ: 'act',
    inner: `${elecFlow('act')}${cannulaFlows('act')}<rect class="lap-ring lap-ring--amber" x="-20" y="-34" width="84" height="68" rx="10" data-hl="insulated"/>`,
    front: `${L.spark(...contactIn, { at: 'act' })}
      ${L.flow(`M${P.pt(120, -13)} L${cp[0]} ${cp[1]} L${cp[0] + 4} ${cp[1] + 26}`, K.amber, { at: 'path' })}
      ${L.glow(cp[0] + 2, cp[1] + 6, 34, 22, 'amber', { at: 'small' })}
      ${L.hazard(cp[0] + 2, cp[1] + 6, { at: 'damage' })}
      ${L.tag(...P.P(-60, 16), 585, 175, 'metal cannula', { anchor: 'end' })}
      ${L.tag(...P.P(-14, -30), 915, 160, 'plastic anchor', { hl: 'pa', anchor: 'end' })}
      ${L.tag(cp[0] + 30, cp[1] + 12, 690, 330, 'conductive tissue', { at: 'tissue', minor: true })}`,
  }));
}

// CLIN86: the precautions acted out: electrode out of the site when not in use, tip in
// the laparoscope's view, current only at the location where it is to be applied.
function scenePrecautions() {
  const S = L.axis(470, 95);
  const tip = P.P(244);
  return Z(() => `<g class="dc-precaution">${L.portScene({
    cannula: 'metal', anchor: null,
    back: `${L.cone(S.P(96), 102, 30, 210, { at: 'view' })}${S.g(`${L.cannulaLocal({ s0: -112, s1: 40 })}${L.scopeLocal({ st: 96 })}`)}`,
    elec: L.flow('M-330 0 L240 0', K.teal, { at: 'applied' }),
    front: `<circle class="lap-ring" cx="${tip[0]}" cy="${tip[1]}" r="24" data-hl="view"/>
      ${L.glow(tip[0] - 4, tip[1] + 6, 30, 20, 'teal', { at: 'applied' })}
      ${L.tag(tip[0] + 18, tip[1] - 10, 600, 380, 'electrode', { at: 'view' })}`,
  })}</g>`);
}

/* ------------------------------------------------------------------ steps */
const steps = [
  {
    id: 'direct', movie: 'CLIN81', title: 'Direct coupling', heading: '2. Direct Coupling',
    clips: ['lap13', 'lap13b'],
    scene: sceneTwoInstruments(),
    slide: [
      { text: 'This occurs when electrical [[current|current]] is transferred from the [[active electrode|active]] to another conductor within the surgical field such as a metallic instrument.' },
      { text: 'This instrument now becomes an extension of the [[active electrode|active]] itself, conducting current to any tissue close to, or in contact with it, intentionally or unintentionally.', at: 'ext' },
      { text: 'It is of utmost importance therefore, to only activate the unit when the distal end of the [[active electrode|active]] is in clear view.', at: 'p3' },
    ],
    alt: 'Cross-section of the abdomen during laparoscopy. The insulated active electrode touches a bare metal instrument; current passes into the metal instrument and along its length to a loop of bowel it rests on, outside the laparoscope’s field of view. Finally the electrode tip is ringed inside the field of view.',
  },
  {
    id: 'cannula', movie: 'CLIN83', title: 'Coupling with the cannula', heading: 'The cannula',
    clips: ['lap15'],
    scene: sceneCannula(),
    slide: [{ text: 'Another [[direct coupling|direct]] situation can occur with the cannula. This results when the [[electrode|electrode]] is activated while in contact with the cannula wall.' }],
    alt: 'Cross-section of a trocar in the abdominal wall. The electrode has been drawn back inside the cannula and its bare tip rests on the cannula wall; when it is activated a spark appears at the contact and current spreads along the cannula.',
  },
  {
    id: 'metal-anchor', movie: 'CLIN84', title: 'Metal cannula and anchor', heading: 'Metal cannula, metal anchor',
    clips: ['lap15a'],
    scene: sceneMetalAnchor(),
    alt: 'A metal cannula held in the abdominal wall by a metal anchor. Current from the electrode tip touching the cannula flows into the cannula and spreads out widely through the anchor into the abdominal wall, towards the dispersive electrode on the skin.',
  },
  {
    id: 'plastic-anchor', movie: 'CLIN85', title: 'Metal cannula, plastic anchor', heading: 'Metal cannula, plastic anchor',
    clips: ['lap15b'],
    scene: scenePlasticAnchor(),
    alt: 'A metal cannula held by a plastic anchor, which insulates it from the abdominal wall. The energised cannula meets a loop of bowel; the current flows into the bowel through the small contact point, which is marked with a pulsing red ring.',
  },
  {
    id: 'precautions', movie: 'CLIN86', title: 'Precautions', heading: 'Precautions to be taken:',
    clips: ['lap16'],
    scene: scenePrecautions(),
    slide: [
      { text: '- remove all [[electrodes|electrode]] from the site when not in use.', at: 'p1' },
      { text: '- visually confirm the location of the [[electrode|electrode]] when activating.', at: 'p2' },
      { text: '- Avoid activating the electrode until it is situated at the location where the current is to be applied.', at: 'p3' },
      { text: '- place the [[electrode|electrode]] in a safe location after use.', at: 'p4' },
    ],
    alt: 'The precautions acted out: the electrode is withdrawn from the site, then reinserted with its tip ringed inside the laparoscope’s field of view; current flows only when the tip is at the target tissue, and the electrode is withdrawn again after use.',
  },
];

export default {
  id: 'direct-coupling',
  cover: 'img/direct-coupling_cover.jpg',          // generated (modern/gen/direct-coupling_cover.png): instruments on a tray, no patient
  progressId: 'or.lap.direct',
  css: new URL('./direct-coupling.css', import.meta.url).href,
  sourceNote: 'Narration and on-screen text from the 1998 disc (CLIN81, CLIN83–CLIN86). Diagrams redrawn from the original animations. Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
