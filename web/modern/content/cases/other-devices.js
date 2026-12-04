import { original } from './_original.js';

// Operating Room video case "other-devices" (#/case/other-devices):
// "Interference with other devices" (catalog id or.safe.devices), module "The
// electrosurgical environment". Case-module contract: see AUTHORING.md.
//
// The 1998 run (NEXT order), gdevices 0 -> 6 along the way:
//
//   CLIN53  title "Interference with Other Devices", board text, "12-1", "12-2"
//   CLIN54  VCR monitor, OR23.mov (14.6 s)
//   CLIN55  OR scene, ECG monitor: noisy trace ("ECG-inter") while "12-4-1"
//           plays, clean trace ("ECG-wav") with "12-4-2"; no on-screen text
//   CLIN56  board text + pacemaker/heart figure, "12-5"
//   CLIN57  board text + the same figure, "12-6"
//   CLIN58  VCR monitor, OR20.mov (14.6 s)
//   CLIN59  title "Pacemaker Orientation", board text, "12-8"
//   CLIN60  VCR monitor, OR24.mov (16.3 s)
//   CLIN61  title "Spacing" over the OR scene, "12-10"; then board text, "12-11"
//   CLIN62  VCR monitor, OR21.mov (18.4 s)
//   CLIN63  "Safety Recommendations for Electrosurgery with Pacemakers":
//           items 1-4 build on one board page (t1-t4), the page clears and
//           items 5-7 build (t5-t7)
//   -> CLIN64 (Electrosurgical applications in laparoscopy)
//
// The catalog keeps CLIN63 here (the 1998 module header jumped into it by
// mistake; see SOURCES.md). INTER (dead prototype) is left out.
//
// One chapter per 1998 screen (11 chapters for 11 movies): movies with several
// narration clips play them back to back as one chapter (case `snds`):
// CLIN53 ("12-1", "12-2"), CLIN55 ("12-4-1", "12-4-2"), CLIN61 ("12-10",
// "12-11") and CLIN63 (t1-t7, the board building item by item: items 1-4 on
// one page, then the page clears for items 5-7, under the heading).
// Original figures (_original.js, framed): CLIN55 the ECG monitor, its trace
// noisy (ECG-inter #24) while "12-4-1" plays and clean (ECG-wav #25) with
// "12-4-2", as in the score; CLIN56/CLIN57 the heart-and-pacemaker drawing
// (#20 "SMALL") beside the board text. These are 1998 bitmaps kept as figures
// (the noisy trace is a hand-made raster texture that an SVG redraw would only
// approximate). CLIN55 and the first part of CLIN61 had no board text; the
// card shows the figure (CLIN55) or the 1998 title "Spacing" (CLIN61) and the
// narration is in the captions.
// The device-interference guidance is the 1998 text and narration, kept
// verbatim; it has not been updated.
//
// On-screen text verbatim from the richtext members. Edits: CLIN61 "burts"
// -> "bursts" (the build-in copy, #41, reads "bursts"); CLIN57
// "problems,resulting" -> "problems, resulting" (missing space).
// Captions: whisper.cpp (small.en) drafts, re-timed from word timestamps and
// silence detection, proofread against the on-screen text. The narration
// sometimes differs from the board (e.g. it omits "(1 second)"): captions
// follow the audio.

const SAFETY = [
  '1. Do not perform electrosurgery within six inches (15cm.) of the pacing pulse generator or lead system.',
  '2. Use short energy bursts (less than 1 second) spaced more than five seconds apart.',
  '3. If the patient can tolerate asynchronous pacing, the pacemaker mode should be changed either to VOO or AOO mode.',
  '4. If possible, use bipolar electrosurgery to avoid long current paths and interference.',
  '5. If monopolar electrosurgery is necessary, make sure the path from the active electrode to the dispersive electrode does not intersect the pacing system leads.',
  '6. Emergency pacing equipment and appropriate cardiac drugs should be readily available.',
  '7. Verify pacing system function after electrosurgical procedure.',
];
// CLIN63 clips t1-t7 (durations from the cast) and their chapter offsets.
const T = [5.526, 4.0, 8.275, 5.619, 9.799, 4.83, 4.243];
const OFF = T.map((_, k) => T.slice(0, k).reduce((a, b) => a + b, 0));

const P53 = [
  'Electrosurgical interference occurs when the high [frequency] electrosurgical [current] affects the signals of other medical monitoring equipment.',
  'In itself, this may not be a dangerous situation; however, it can be problematic when surgical staff are unable to identify the interference, potentially resulting in misinformed medical judgements.',
];
const P56 = [
  'Cardiac pacemakers also can be affected by some forms of electrosurgical interference.',
  'The high [frequency] of operation produces electromagnetic interference or EMI. Recent pacemaker design has included more protection against EMI, which controls the effect of most indirect EMI sources.',
  'The location, spacing and orientation of the electrosurgical [electrodes] can be adjusted to reduce the effects of electrosurgical [[currents|C7]] on pacemakers.',
];
const P57 = 'Interference may cause pacemakers to revert to a reduced fixed pacing rate. Older pacemakers can experience more problems, resulting in possible asystole if they are suppressed.';
const P59 = [
  'If the electrosurgical [current] flows perpendicular to the pacemaker lead, the possibility of interference is reduced.',
  'The orientation of the pacing lead [electrodes] should be determined as accurately as possible.',
];
const P61 = [
  'Continuous [current] sources are less harmful to pacing systems than pulses of [current]. When electrosurgical instruments are switched on and off, pulses are often generated and pacemaker inhibition may occur.',
  'If there is evidence of inhibition, it is recommended that short bursts (1 second) of [current] be used, so that the heart can be paced normally between activations (5 seconds or more).',
];
const plain = (s) => s.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1').replace(/\[([^\]]+)\]/g, '$1');

// Original figures. ECG monitor (#24 noisy / #25 clean, 153x149, CLIN55
// channel 8); heart and pacemaker (#20 "SMALL", 101x103, CLIN56/57).
const ecg = () => original({
  w: 153, h: 149,
  frames: [[{ img: 'bd77947e74b306aa.png', x: 0, y: 0, w: 153, h: 149 }], [{ img: '83a8ffdeef7420fa.png', x: 0, y: 0, w: 153, h: 149 }]],
  timeline: (t) => (t < 7.501 ? 0 : 1),
  max: 2.4,
  caption: 'Original 1998 figure · CLIN55',
  alt: 'ECG monitor',
});
const heart = (movie) => original({
  w: 101, h: 103,
  base: [{ img: '9fd530a6336eeae5.png', x: 0, y: 0, w: 101, h: 103 }],
  max: 2.6,
  caption: `Original 1998 figure · ${movie}`,
  alt: 'Heart with a pacemaker and its lead',
});

export default {
  id: 'other-devices',
  topicId: 'or.safe.devices',
  movies: ['CLIN53', 'CLIN54', 'CLIN55', 'CLIN56', 'CLIN57', 'CLIN58', 'CLIN59', 'CLIN60', 'CLIN61', 'CLIN62', 'CLIN63'],
  standfirst: 'How electrosurgical current interferes with monitoring equipment and cardiac pacemakers, and the 1998 safety recommendations for patients with pacemakers, in four clips of operating-room footage with the original narration.',
  cardImage: 'img/other-devices_monitor.jpg',

  chapters: [
    {
      id: 'clin53', kind: 'narration', movie: 'CLIN53', title: 'Interference with other devices',
      snds: [
        { snd: '6e7094f9d93a2a06.wav', dur: 8.638, source: '12-1',
          captions: [
            [0.4, 5.0, 'Electrosurgical interference occurs when the high frequency electrosurgical current'],
            [5.1, 8.4, 'affects the signals of other medical monitoring equipment.'],
          ] },
        { snd: '92b0dee7012e5c06.wav', dur: 13.653, source: '12-2',
          captions: [
            [0.0, 4.1, 'In itself, this may not be a dangerous situation. However,'],
            [4.5, 8.0, 'it can be problematic when surgical and anaesthesiology staff'],
            [8.0, 10.5, 'are unable to identify the interference,'],
            [10.5, 13.4, 'potentially resulting in misinformed medical judgements.'],
          ] },
      ],
      text: [{ at: 0, body: P53[0] }, { at: 8.638, body: P53[1] }],
    },
    {
      id: 'or23', kind: 'video', movie: 'CLIN54', title: 'Masked ECG signals',
      source: 'OR23.mov', src: 'OR23.mp4', w: 320, h: 240, dur: 14.567,
      captions: [
        [0.4, 5.9, 'ECG and other electrophysiological signals can be masked by electrosurgical interference.'],
        [6.9, 9.9, 'There are techniques which can filter out many of these effects,'],
        [10.0, 14.3, 'but the best approach to this problem is simply awareness of its existence.'],
      ],
    },
    {
      id: 'clin55', kind: 'narration', movie: 'CLIN55', title: 'Expect it; the signal returns',
      snds: [
        { snd: '5cd48e08e984700d.wav', dur: 7.501, source: '12-4-1',
          captions: [
            [0.1, 2.9, 'In this way, during short activation times,'],
            [3.0, 7.4, 'surgeons and anaesthesiologists can expect the presence of interference.'],
          ] },
        { snd: '64a0a6115470a4e6.wav', dur: 11.004, source: '12-4-2',
          captions: [
            [0.1, 3.6, 'The signal should return to normal as soon as the electrode is deactivated.'],
            [4.3, 7.25, 'Short-term monitoring of heart rate and blood pressure'],
            [7.3, 10.7, 'can be continued using other techniques such as pulse oximetry.'],
          ] },
      ],
      // No on-screen text in CLIN55: the figure carries the screen.
      scene: ecg(),
      alt: 'Original 1998 figure: an ECG monitor. While the first clip plays its trace is buried in dense interference spikes; from the second clip the trace is a clean, regular ECG waveform.',
    },
    {
      id: 'clin56', kind: 'narration', movie: 'CLIN56', title: 'Cardiac pacemakers and EMI',
      source: '12-5', snd: 'e16900ef1d463605.wav', dur: 31.347,
      captions: [
        [0.2, 5.5, 'Cardiac pacemakers also can be affected by some forms of electrosurgical interference.'],
        [5.8, 10.5, 'The high frequency of operation produces electromagnetic interference, or EMI.'],
        [11.3, 15.7, 'Recent pacemaker design has included more protection against EMI,'],
        [16.7, 20.0, 'which controls the effect of most indirect EMI sources.'],
        [21.2, 26.3, 'The location, spacing and orientation of the electrosurgical electrodes'],
        [26.3, 30.9, 'can be adjusted to reduce the effects of electrosurgical currents on pacemakers.'],
      ],
      text: [{ at: 0, body: P56[0] }, { at: 5.8, body: P56[1] }, { at: 21.2, body: P56[2] }],
      scene: heart('CLIN56'),
      alt: 'Original 1998 figure: a heart with a pacemaker beside it; the pacing lead runs from the pacemaker into the heart.',
    },
    {
      id: 'clin57', kind: 'narration', movie: 'CLIN57', title: 'Reduced pacing rate and asystole',
      source: '12-6', snd: '342c0b9473cfe159.wav', dur: 11.517,
      captions: [
        [0.3, 4.3, 'Interference may cause pacemakers to revert to a reduced fixed pacing rate.'],
        [5.3, 7.95, 'Older pacemakers can experience more problems,'],
        [8.3, 11.2, 'resulting in possible asystole if they are suppressed.'],
      ],
      text: [{ at: 0, body: P57 }],
      scene: heart('CLIN57'),
      alt: 'Original 1998 figure: a heart with a pacemaker beside it; the pacing lead runs from the pacemaker into the heart.',
    },
    {
      id: 'or20', kind: 'video', movie: 'CLIN58', title: 'Current path and the pacing system',
      source: 'OR20.mov', src: 'OR20.mp4', w: 320, h: 240, dur: 14.6,
      captions: [
        [2.2, 6.4, 'Ensure the electrosurgical current path is not directly through the pacing system.'],
        [7.0, 10.7, 'In monopolar electrosurgery, the return electrode should be placed'],
        [10.7, 14.5, 'so that current does not flow from the active electrode through the heart.'],
      ],
    },
    {
      id: 'clin59', kind: 'narration', movie: 'CLIN59', title: 'Pacemaker orientation',
      source: '12-8', snd: 'd53aead882922e89.wav', dur: 12.4,
      captions: [
        [0.1, 3.95, 'If the electrosurgical current flows perpendicular to the pacemaker lead,'],
        [4.3, 6.7, 'the possibility of interference is reduced.'],
        [7.4, 12.2, 'The orientation of the pacing lead electrodes should be determined as accurately as possible.'],
      ],
      text: [{ at: 0, body: P59[0] }, { at: 7.0, body: P59[1] }],
    },
    {
      id: 'or24', kind: 'video', movie: 'CLIN60', title: 'Modern pacemakers, bipolar technique',
      source: 'OR24.mov', src: 'OR24.mp4', w: 320, h: 240, dur: 16.267,
      captions: [
        [0.3, 5.2, 'Electrosurgery should not be hazardous for any patient who has a modern implanted pacemaker,'],
        [5.9, 9.5, 'as the input leads are designed with shielding from electrosurgical currents.'],
        [10.0, 14.7, 'If the application allows the use of bipolar technique, it should be used for preference.'],
      ],
    },
    {
      id: 'clin61', kind: 'narration', movie: 'CLIN61', title: 'Spacing',
      snds: [
        { snd: '98308ef347865710.wav', dur: 14.629, source: '12-10',
          captions: [
            [0.25, 3.8, 'It is important to try to maximize the distance between the pacing system'],
            [4.2, 9.0, 'and the active electrosurgery electrode due to the high current densities generated.'],
            [10.1, 14.0, 'Care should be taken to avoid touching the pacemaker with the active electrode.'],
          ] },
        { snd: 'b5a1a63aad5e475d.wav', dur: 21.618, source: '12-11',
          captions: [
            [0.1, 4.4, 'Continuous current sources are less harmful to pacing systems than pulses of current.'],
            [4.95, 7.9, 'When electrosurgical instruments are switched on and off,'],
            [8.5, 11.7, 'pulses are often generated and pacemaker inhibition may occur.'],
            [13.0, 17.4, 'If there is evidence of inhibition, it is recommended that short bursts of current be used,'],
            [17.4, 21.1, 'so that the heart can be paced normally between activations.'],
          ] },
      ],
      // 1998: the title "Spacing" over the OR scene (first clip), then the board.
      text: [
        { at: 0, page: 1, heading: true, body: 'Spacing' },
        { at: 14.629, page: 2, body: P61[0] },
        { at: 14.629 + 13.0, page: 2, body: P61[1] },
      ],
    },
    {
      id: 'or21', kind: 'video', movie: 'CLIN62', title: 'Six inches; implanted defibrillators',
      source: 'OR21.mov', src: 'OR21.mp4', w: 320, h: 240, dur: 18.367,
      captions: [
        [2.2, 3.3, 'As a general rule,'],
        [3.6, 5.95, 'it is a good idea not to perform electrosurgery'],
        [5.95, 8.9, 'within six inches of any part of the pacemaker system.'],
        [10.3, 13.3, 'Also, if the patient has an implanted defibrillator,'],
        [13.5, 17.7, 'the device should be deactivated in order to avoid any shocks to the patient.'],
      ],
    },
    {
      id: 'clin63', kind: 'narration', movie: 'CLIN63', title: 'Safety recommendations with pacemakers',
      snds: [
        { snd: '0f267f9db3a13177.wav', dur: T[0], source: 't1', captions: [[0.1, 5.3, 'Do not perform electrosurgery within six inches of the pacing pulse generator or lead system.']] },
        { snd: 'f978e6a61b6a2625.wav', dur: T[1], source: 't2', captions: [[0.05, 3.7, 'Use short energy bursts spaced more than five seconds apart.']] },
        { snd: 'ddbcb5a1b2cf0bd4.wav', dur: T[2], source: 't3', captions: [[0.05, 2.75, 'If the patient can tolerate asynchronous pacing,'], [2.9, 8.2, 'the pacemaker mode should be changed either to VOO or AOO mode.']] },
        { snd: '2222cc44205e975f.wav', dur: T[3], source: 't4', captions: [[0.05, 5.4, 'If possible, use bipolar electrosurgery to avoid long current paths and interference.']] },
        { snd: '82bcafe2c2137008.wav', dur: T[4], source: 't5', captions: [[0.1, 5.2, 'If monopolar electrosurgery is necessary, make sure the path from the active electrode'], [5.2, 9.6, 'to the dispersive electrode does not intersect the pacing system leads.']] },
        { snd: '379cd24ca50361c1.wav', dur: T[5], source: 't6', captions: [[0.1, 4.55, 'Emergency pacing equipment and appropriate cardiac drugs should be readily available.']] },
        { snd: '64b04b91c304a89d.wav', dur: T[6], source: 't7', captions: [[0.05, 4.1, 'Verify pacing system function after electrosurgical procedure.']] },
      ],
      source: 't1-t7',
      // #37 heading; #31-#34 build on page 1, the board clears, #35/#38/#36 build on page 2.
      text: [
        { at: 0, heading: true, body: 'Safety Recommendations for Electrosurgery with Pacemakers' },
        ...SAFETY.map((body, k) => ({ at: OFF[k], page: k < 4 ? 1 : 2, body })),
      ],
    },
  ],

  // Key points: the board text of the topic, verbatim (CLIN53, CLIN56,
  // CLIN57, CLIN59, CLIN61, CLIN63).
  keyPoints: [
    { chapter: 'clin53', at: 0, text: plain(P53[0]) },
    { chapter: 'clin53', at: 8.638, text: P53[1] },
    { chapter: 'clin56', at: 0, text: P56[0] },
    { chapter: 'clin56', at: 5.8, text: plain(P56[1]) },
    { chapter: 'clin56', at: 21.2, text: plain(P56[2]) },
    { chapter: 'clin57', at: 0, text: P57 },
    { chapter: 'clin59', at: 0, text: plain(P59[0]) },
    { chapter: 'clin59', at: 7.0, text: plain(P59[1]) },
    { chapter: 'clin61', at: 14.629, text: plain(P61[0]) },
    { chapter: 'clin61', at: 14.629 + 13.0, text: plain(P61[1]) },
    ...SAFETY.map((text, k) => ({ chapter: 'clin63', at: OFF[k], text })),
  ],

  // The 1998 glossary links (texthighlight: CLIN53/CLIN56 F1 "frequency",
  // C7 "current(s)"; CLIN56/CLIN59 E2 "electrodes"; CLIN59/CLIN61 C7; CLIN56
  // "currents" via [[currents|C7]]). Definitions from content/glossary.js.
  glossary: [
    { code: 'F1', term: 'frequency' },
    { code: 'C7', term: 'current' },
    { code: 'E2', term: 'electrodes' },
  ],
};
