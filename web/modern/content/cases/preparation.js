import { original } from './_original.js';

// Operating Room video case "preparation" (#/case/preparation): the first topic
// of the module "The electrosurgical environment", "Preparation and setup"
// (catalog id or.safe.preset). Case-module contract: see AUTHORING.md.
//
// The 1998 disc ran this topic as a chain of Director movies (MAIN button,
// back/next arrows, whiteboard text over the OR backdrop):
//
//   MENU -> CLIN26  whiteboard, narration "7-1a" + "7-1b"       gpreset 0 -> 1
//        -> CLIN27  VCR monitor, OR11.mov (7.6 s)                gpreset 1 -> 2
//        -> CLIN28  whiteboard + holster animation, "7-2"        gpreset 2 -> 3
//        -> CLIN29  whiteboard + dirty-tip / scope animation,
//                   "7-3a" + "clin7-3b"
//        -> CLIN30  VCR monitor, OR12.mov (29.8 s)
//        -> CLIN31  whiteboard, narration "7-5"                  gpreset 3 -> 4 (complete)
//        -> CLIN32  first movie of "The dispersive electrode"
//
// CLIN26 and CLIN29 each played two narration members back to back over one
// screen: one chapter each (case `snds`), 6 chapters for 6 movies, same order.

// Text: verbatim from the richtext members (CLIN26 #42, CLIN28 #38/#41/#42,
// CLIN29 #59-#62, CLIN31 #41); CLIN26 #41 is a truncated copy ("functio") and
// is not used. Glossary links = the 1998 hotspots (texthighlight / sprite
// scripts): CLIN26 "electrosurgical unit" E3; CLIN28 "active electrode" A1,
// "holster" H2, "electrode" E2; CLIN29 "voltage" V1, "electrode" E2; CLIN31
// "electrosurgical unit" E3, "leakage" L2, "current" C7, "power" P2 (the 1998
// panel boxed "leakage" and "current" separately). Definitions verbatim from
// TERMS (encoding fixes only).
//
// Captions: whisper.cpp (tools/modern_transcribe.sh + a second, prompt-free
// word-timed pass), proofread against the on-screen text; they follow the audio
// where the speaker departs from the panel ("Resting it on top of the patient").
// Chapter titles are editorial (the 1998 movies had none).
//
// Original visuals (re-assembled from the cast at their score positions,
// _original.js): CLIN28 the holster animation (holster1a-i, 12 fps, then held);
// CLIN29 the dirty-tip board (#20) during "7-3a", then the board with patient,
// unit, pencil and scope whose trace alternates (#24/#23, every 4 frames at
// 6 fps) when "as the voltage ..." appears.

const L = (h, x, y, w, h2, ink) => ({ img: `${h}.png`, x, y, w, h: h2, ink });
const BOARD = L('c6829bac4698f995', 0, 0, 438, 298);   // board7

// CLIN28: holster1a-i (#20-#28), score frames 14-22, channel 3; box = the
// right half of the board (stage x 205-430, y 35-290).
function holster() {
  const X = 205, Y = 35;
  const f = [
    ['bf1e9663b98549f4', 216, 107, 206, 177], ['492608bdc944760a', 220, 95, 199, 190], ['80133f089f3af5cc', 228, 83, 189, 200],
    ['74d36c07b645360a', 231, 62, 188, 221], ['185c3b464b37cf86', 229, 41, 189, 242], ['c21946b16faaf814', 234, 45, 184, 238],
    ['608be945752b39a7', 240, 53, 178, 230], ['57f5f6ba90bfb9a3', 245, 63, 173, 221], ['cc5f00c736b57172', 252, 45, 165, 238],
  ].map(([h, x, y, w, hh]) => [L(h, x - X, y - Y, w, hh)]);
  return original({
    w: 225, h: 255, base: [L('c6829bac4698f995', -X, -Y, 438, 298)], frames: f, fps: 12, loop: false, start: 0.4, hold: 'none',
    caption: 'Original 1998 animation · CLIN28', alt: 'The active electrode is lowered into its holster',
  });
}

// CLIN29: #20 (dirty tip, at 12,5) during the first clip; from "as the voltage"
// the composite of frames 25-41: pencil small3 (ink 36), scope trace #24/#23,
// unit #22 (matte), scope housing small4 (ink 36), patient #21 (ink 36).
const T_SCOPE = 9.427 + 5.45;
function tipAndScope() {
  const parts = (trace) => [
    L('afea8bff8ffe49bf', 225, 124, 192, 65, 36), L(trace, 45, 105, 139, 86), L('d2a879ccc7154c9f', 27, 205, 179, 77, 8),
    L('5b565d8d18769e79', 39, 92, 186, 114, 36), L('33780df2bfac27cf', 46, 142, 371, 140, 36),
  ];
  return original({
    w: 438, h: 298, base: [BOARD],
    frames: [[L('068b717ebba4e957', 12, 5, 420, 292)], parts('764b9a29942ae487'), parts('9a476ceab7a942e7')],
    timeline: (t) => (t < T_SCOPE ? 0 : 1 + (Math.floor((t - T_SCOPE) / 0.667) % 2)),
    caption: 'Original 1998 figures · CLIN29',
    alt: 'An electrode tip covered with debris; then a patient, the unit and a scope whose trace changes height',
  });
}

export default {
  id: 'preparation',
  topicId: 'or.safe.preset',
  movies: ['CLIN26', 'CLIN27', 'CLIN28', 'CLIN29', 'CLIN30', 'CLIN31'],
  standfirst: 'Inspecting the unit and its cords, holstering the active electrode, keeping the tip clean, activating only near the site and testing the unit: safe setup in the electrosurgical environment, with two clips of 1998 operating-room footage and the original narration.',
  cardImage: 'img/preparation_card.jpg',

  chapters: [
    {
      id: 'clin26',
      kind: 'narration',
      movie: 'CLIN26',
      title: 'Inspecting the unit, cords and alarms',
      snds: [
        { snd: 'cc9e685ad910ad87.wav', dur: 14.512, source: '7-1a',
          captions: [
            [0.1, 2.3, 'Before using the electrosurgical unit,'],
            [2.4, 4.95, 'after determining the settings and output modes,'],
            [5.1, 9.6, 'it is important to inspect the unit to ensure its safe use.'],
            [9.8, 14.3, 'Visually inspect all cords for damaged insulation before each procedure.'],
          ] },
        { snd: '6e95579c69f852a6.wav', dur: 11.099, source: '7-1b',
          captions: [
            [0.1, 3.7, 'Cords should not be looped around IV poles, the patient,'],
            [3.75, 6.9, 'or other OR accessories such as towel clips.'],
            [7.0, 10.9, 'Alarms should also be tested to check for proper function.'],
          ] },
      ],
      // #42, one panel, revealed as it is spoken.
      text: [
        { at: 0, body: 'Before using the [electrosurgical unit], after determining the settings and output modes, it is important to inspect the unit to ensure its safe use.' },
        { at: 9.8, body: 'Visually inspect all cords for damaged insulation before each procedure.' },
        { at: 14.6, body: 'Cords should not be looped around IV poles, the patient or other OR accessories such as towel clips.' },
        { at: 21.5, body: 'Alarms should also be tested to check for proper function.' },
      ],
    },
    {
      id: 'or11',
      kind: 'video',
      movie: 'CLIN27',
      title: 'Smoke and plume',
      source: 'OR11.mov',
      src: 'OR11.mp4',
      w: 320, h: 240,
      dur: 7.6,
      captions: [
        [0.2, 3.6, 'Furthermore, electrosurgery generates smoke, or a plume,'],
        [3.65, 7.4, 'which must be properly filtered and ventilated.'],
      ],
    },
    {
      id: 'clin28',
      kind: 'narration',
      movie: 'CLIN28',
      title: 'The insulating holster',
      source: '7-2',
      snd: '9f30ca37f913559e.wav',
      dur: 18.297,
      captions: [
        [0.15, 2.75, 'Proper surgical practice is an essential aspect'],
        [2.8, 5.3, 'of safety in the electrosurgical environment.'],
        [5.9, 7.75, 'When the active electrode is not in use,'],
        [7.8, 10.7, 'it should be placed in an insulating holster.'],
        [11.7, 15.2, 'Resting it on top of the patient can result in serious burns'],
        [15.25, 18.1, 'caused by unintentional electrode activation.'],
      ],
      text: [
        { at: 0, body: 'Proper surgical practice is an essential aspect of safety in the electrosurgical environment.' },
        { at: 5.9, body: 'When the [active electrode] is not in use, it should be placed in an insulating [holster].' },
        { at: 11.7, body: 'Resting it on the top of the patient can result in serious burns, caused by unintentional [electrode] activation.' },
      ],
      scene: holster(),
      alt: 'Original 1998 animation: the pencil-shaped active electrode, on its cord, is lowered into an upright insulating holster.',
    },
    {
      id: 'clin29',
      kind: 'narration',
      movie: 'CLIN29',
      title: 'A clean tip; activate only near the site',
      snds: [
        { snd: '1ed2dbc826a87cc4.wav', dur: 9.427, source: '7-3a',
          captions: [
            [0.1, 2.9, 'The tip can also become covered with debris.'],
            [3.05, 4.85, 'This should be cleaned regularly'],
            [4.85, 7.3, 'or else the tip heating increases much faster'],
            [7.35, 9.3, 'and the surgical effect is reduced.'],
          ] },
        { snd: 'db5f692d3a23c081.wav', dur: 13.886, source: 'clin7-3b',
          captions: [
            [0.0, 2.85, 'Also, avoid activating the electrode'],
            [2.85, 5.4, 'until in close proximity with the surgical site,'],
            [5.45, 8.7, 'as the voltage produced by some ESUs is higher'],
            [8.75, 13.85, 'when the electrode is activated and not yet in contact with the tissue.'],
          ] },
      ],
      // Board 1: #59, #60, then #61 joins as the second clip starts; board 2
      // (with the scope figure): #62.
      text: [
        { at: 0, page: 1, body: 'The tip can also become covered with debris.' },
        { at: 3.05, page: 1, body: 'This should be cleaned regularly or else the tip heating increases much faster and the surgical effect is reduced.' },
        { at: 9.427, page: 1, body: 'Also avoid activating the electrode until in close proximity with the surgical site.' },
        { at: T_SCOPE, page: 2, body: 'as the [voltage] produced by some ESUs is higher when the [electrode] is activated and not yet in contact with the tissue.' },
      ],
      scene: tipAndScope(),
      alt: 'Original 1998 figures: an electrode tip coated with debris; then a patient on the table, the unit, the active electrode above the skin and a scope showing the output waveform, whose height alternates.',
    },
    {
      id: 'or12',
      kind: 'video',
      movie: 'CLIN30',
      title: 'Buzzing the hemostat',
      source: 'OR12.mov',
      src: 'OR12.mp4',
      w: 320, h: 240,
      dur: 29.8,
      captions: [
        [0.1, 4.3, 'Many surgeons follow a practice referred to as buzzing the hemostat.'],
        [4.45, 8.0, 'The active electrode is energized and brought in contact with the hemostat,'],
        [8.0, 10.9, 'which grasps a small bleeding vessel.'],
        [10.95, 13.6, 'This is not recommended,'],
        [13.65, 16.75, 'as the high voltages involved cause stray currents,'],
        [16.8, 18.8, 'even through the surgeon’s gloves,'],
        [18.85, 20.9, 'and the surgeon may receive a burn.'],
        [21.3, 23.85, 'At the high frequencies used in electrosurgery,'],
        [23.9, 27.4, 'the surgeon’s glove presents a significant capacitance'],
        [27.4, 29.5, 'and permits the flow of current.'],
      ],
    },
    {
      id: 'clin31',
      kind: 'narration',
      movie: 'CLIN31',
      title: 'Testing the unit',
      source: '7-5',
      snd: '5fc365adf6a3844e.wav',
      dur: 13.839,
      captions: [
        [0.05, 4.1, 'Refer to the electrosurgical unit manuals provided by the manufacturer'],
        [4.1, 7.35, 'for a description of all testing to be performed on the unit,'],
        [7.4, 10.2, 'covering details such as leakage current levels'],
        [10.25, 13.8, 'and proper compliance with electrical power levels for each mode.'],
      ],
      text: [
        { at: 0, body: 'Refer to the [electrosurgical unit] manuals provided by the manufacturer for a description of all testing to be performed on the unit, covering details such as [leakage] [current] levels and proper compliance with electrical [power] levels for each mode.' },
      ],
    },
  ],

  // Key points: the whiteboard text of the topic, verbatim.
  keyPoints: [
    { chapter: 'clin26', at: 0, text: 'Before using the electrosurgical unit, after determining the settings and output modes, it is important to inspect the unit to ensure its safe use.' },
    { chapter: 'clin26', at: 9.8, text: 'Visually inspect all cords for damaged insulation before each procedure. Cords should not be looped around IV poles, the patient or other OR accessories such as towel clips.' },
    { chapter: 'clin26', at: 21.5, text: 'Alarms should also be tested to check for proper function.' },
    { chapter: 'clin28', at: 5.9, text: 'When the active electrode is not in use, it should be placed in an insulating holster.' },
    { chapter: 'clin28', at: 11.7, text: 'Resting it on the top of the patient can result in serious burns, caused by unintentional electrode activation.' },
    { chapter: 'clin29', at: 0, text: 'The tip can also become covered with debris. This should be cleaned regularly or else the tip heating increases much faster and the surgical effect is reduced.' },
    { chapter: 'clin29', at: 9.427, text: 'Also avoid activating the electrode until in close proximity with the surgical site, as the voltage produced by some ESUs is higher when the electrode is activated and not yet in contact with the tissue.' },
    { chapter: 'clin31', at: 0, text: 'Refer to the electrosurgical unit manuals provided by the manufacturer for a description of all testing to be performed on the unit, covering details such as leakage current levels and proper compliance with electrical power levels for each mode.' },
  ],

  // The 1998 hotspots of these panels (TERMS frame labels); definitions come
  // from content/glossary.js (TERMS, verbatim).
  glossary: [
    { code: 'E3', term: 'electrosurgical unit' },
    { code: 'A1', term: 'active electrode' },
    { code: 'H2', term: 'holster' },
    { code: 'E2', term: 'electrode' },
    { code: 'V1', term: 'voltage' },
    { code: 'L2', term: 'leakage' },
    { code: 'C7', term: 'current' },
    { code: 'P2', term: 'power' },
  ],
};
