// "Electrosurgical applications in laparoscopy": lesson module for
// #/lesson/laparoscopy (catalog id or.lap.intro). Contract: AUTHORING.md.
//
// Source: 1998 Director movies CLIN64 -> CLIN65 -> CLIN66 (then CLIN67
// "Uniqueness"). CLIN64 sets gelectro = 1 and plays OR16.mov in the VCR
// monitor; CLIN65 ("Electrosurgical Instruments", narration Lap2a) shows a
// photograph of laparoscopic instruments and sets gelectro = 2 (complete);
// CLIN66 (narration lap2b) animates an insulated laparoscopic electrode with a
// cut-away showing current inside the shaft and a spark at the tip, beside two
// paragraphs of on-screen text whose words "laparoscopy" and "electrosurgery"
// link to the glossary (TERMS L1, E1). No questions or other interactions.
//
// CLIN65's photograph is kept as an original 1998 figure (it cannot be
// faithfully redrawn). CLIN66's animation is redrawn with the shared
// laparoscopic-instrument art of ./insulation-failure.js (lapArt), in the
// same visual language as the rest of this module. Captions: whisper.cpp
// drafts, proofread against a word-timed second pass and the on-screen text.

import { diagram, figure } from '../../lib/scenes.js';
import { lapArt } from './insulation-failure.js';

const { lapDefs, instrument, wallH, place, spark } = lapArt;
const r1 = (n) => Math.round(n * 10) / 10;

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });

const clips = {
  lap2a: c('d5c4714153ec9e70.wav', 6.595, 'CLIN65', 'Lap2a', [
    [0.05, 3.5, 'Electrosurgical instruments have been adapted for use in laparoscopy'],
    [3.54, 6.5, 'in order to cut and coagulate tissue within the cavity.'],
  ]),
  lap2b: c('8b9fcb84b44d9486.wav', 18.437, 'CLIN66', 'lap2b', [
    [0.3, 4.45, 'However, the unique nature of laparoscopy requires a special understanding'],
    [4.45, 10.4, 'of the fundamental issues associated with performing safe laparoscopic electrosurgical procedures.'],
    [10.7, 14.4, 'Many complications resulting from laparoscopic electrosurgery'],
    [14.4, 18.3, 'can be avoided with a better understanding of the key hazards of this procedure.'],
  ], [[0.3, 'flow'], [10.7, 'many'], [16.7, 'hazards']]),
};

const glossary = {
  laparoscopy: { code: 'L1' },
  electrosurgery: { code: 'E1' },
};

// CLIN66: the insulated electrode slides in through the cannula in the
// abdominal wall; a magnifier shows current inside the insulated shaft; the
// tip sparks (the 1998 animation's "instr-spark" frames).
const instrumentScene = () => diagram({
  defs: lapDefs(),
  draw: () => {
    const P = place(330, 430, -33, 0.8);
    const inst = instrument({ cannula: 'metal', flow: 'flow' });
    const [tx, ty] = P.at(2, 12);
    const mx = 720, my = 392, R = 84;
    const [sx, sy] = P.at(120, 0);
    // magnified cut-away of the shaft: insulation around the conductor carrying current
    const mag = `<clipPath id="lap-mag-clip"><circle cx="${mx}" cy="${my}" r="${R}"/></clipPath>`
      + `<path class="lap-loupe__beam" d="M${sx} ${sy} L${r1(mx - R * 0.94)} ${r1(my - R * 0.34)} M${sx} ${sy} L${r1(mx - R * 0.5)} ${r1(my + R * 0.87)}"/>`
      + `<circle class="lap-loupe__bg" cx="${mx}" cy="${my}" r="${R}"/>`
      + `<g clip-path="url(#lap-mag-clip)"><g transform="translate(${mx} ${my}) rotate(-33) scale(5)">`
      + '<rect class="lap-shaft" x="-40" y="-9" width="80" height="18"/>'
      + '<rect class="lap-cut-bg" x="-40" y="-4.6" width="80" height="9.2"/><rect class="lap-corerod" x="-40" y="-3" width="80" height="6"/>'
      + '</g>'
      + `<g transform="translate(${mx} ${my}) rotate(-33)">`
      + `<path class="sc-flow lap-current lap-current--mag" d="M260 0 H-260" style="--sc-flow:var(--cut);--sc-flow-dur:1.4s"/></g></g>`
      + `<circle class="lap-loupe__rim" cx="${mx}" cy="${my}" r="${R}"/>`;
    return '<g class="lap-scene">'
      + '<path class="lap-cavity" d="M-20 330 Q480 270 980 330 V560 H-20 Z"/>'
      + wallH(272, 30)
      + `<g transform="${P.tf}"><g class="lap-slidein">${inst}</g></g>`
      + `<circle class="lap-tipglow" cx="${tx}" cy="${ty}" r="34" data-at="flow"/>`
      + spark(tx - 4, ty + 4, tx - 22, ty + 30, { at: 'hazards', r: 26, j: 5 })
      + `<g data-at="flow">${mag}</g>`
      + '</g>';
  },
});

const steps = [
  {
    id: 'or16', movie: 'CLIN64', title: 'Laparoscopic surgery (video)',
    heading: 'Laparoscopy',
    video: {
      src: 'OR16.mp4', w: 320, h: 240, dur: 44.1, source: 'OR16.mov',
      captions: [
        [0.2, 6.6, 'Laparoscopic surgery is a minimally invasive technique'],
        [6.6, 13.9, 'which allows the insertion of visual aids and instruments through a cannula to the peritoneal region.'],
        [14.8, 20.6, 'Laparoscopy in some cases presents a lower overall risk compared with conventional invasive surgery,'],
        [20.7, 24.1, 'but introduces new risks at the same time.'],
        [24.7, 29.9, 'As a result of the decreased costs it incurs and the development of video chip technology,'],
        [30.0, 36.6, 'laparoscopy has become an increasingly prevalent surgical modality in the OR today.'],
        [37.3, 43.4, 'With this increased usage, the special risks of laparoscopy are better understood and can be reduced.'],
      ],
    },
    alt: 'Original 1998 video clip, framed: an introduction to laparoscopic surgery.',
  },
  {
    id: 'instruments', movie: 'CLIN65', title: 'Electrosurgical instruments',
    heading: 'Electrosurgical Instruments',
    clips: ['lap2a'],
    stageClass: 'lap-fig',
    scene: figure({ img: '4a414fe241fc1d5e.png', w: 538, h: 361, max: 1.6, caption: 'Original 1998 photograph', alt: 'Laparoscopic electrosurgical instruments: long insulated electrodes and forceps, trocars and cannulae, with their cables.' }),
    alt: 'Original 1998 photograph of laparoscopic electrosurgical instruments: long insulated electrodes and forceps, trocars and cannulae, with their cables.',
  },
  {
    id: 'hazards', movie: 'CLIN66', title: 'Why laparoscopy is different',
    heading: 'Laparoscopic electrosurgery',
    clips: ['lap2b'],
    scene: instrumentScene(),
    slide: [
      { text: 'However, the unique nature of [[laparoscopy|laparoscopy]] requires a special understanding of the fundamental issues associated with performing safe laparoscopic electrosurgical procedures.' },
      { text: 'Many complications resulting from laparoscopic [[electrosurgery|electrosurgery]] can be avoided with a better understanding of the key hazards of this procedure.', at: 'many' },
    ],
    alt: 'An insulated laparoscopic electrode slides through a cannula in the abdominal wall into the cavity. A magnifier shows current flowing inside the insulated shaft; the tip sparks.',
  },
];

export default {
  id: 'laparoscopy',
  progressId: 'or.lap.intro',
  cover: 'img/laparoscopy_tray.jpg',
  css: new URL('./insulation-failure.css', import.meta.url).href,
  sourceNote: 'Narration, video, photograph and on-screen text from the 1998 disc (CLIN64–CLIN66). Animation redrawn from the original screen. Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
