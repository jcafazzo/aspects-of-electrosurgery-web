import { original } from './_original.js';

// Operating Room video case "plume" (#/case/plume): "Electrosurgical plume"
// (catalog id or.plume.hazards). Case-module contract: AUTHORING.md section 6.
//
// The 1998 run (NEXT order), entered from the menu or from URO13:
//
//   PLUME   title "Electrosurgical Plume"; 1998 photograph of smoke rising from an
//           incision, frame-animated, with six drifting red labels (cast #26-31);
//           narration "pl1"                                    -> chapter 'plume'
//   PLUME2  whiteboard text (cast #40, #41), narration "pl2"     -> chapter 'precautions'
//   PLUME3  VCR monitor, OR25.mov (27.2 s)                       -> chapter 'or25'
//   PLUME4  whiteboard text (cast #48, #49), narration "pl4"     -> chapter 'practice'
//   PLUME5  VCR monitor, OR26.mov (28.7 s); sets gPlume = 2      -> chapter 'or26'
//   (PLUME5 NEXT -> QUIZ3, the Clinical Aspects exam.)
//
// Three narrated screens and two clips: video carries just over half of the
// running time, so it stays a case. The PLUME screen is restored as a framed
// original figure (_original.js): the 1998 photograph sequence of smoke rising
// from the incision (smoke1a ... smoke3c, cast #9-#18, one image every 2 s at
// 4 fps over smoke1-bgr) with its six red labels (cast #26-#31) as live text
// drifting along their 1998 score paths (sampled every 2 frames, interpolated).
// The labels were on screen from the start in 1998; here they appear one by
// one from "smoke is emitted" (3.9 s), so the reveal follows the narration.
// No generated imagery: the photographs are the 1998 cast members.

// The smoke-hazard guidance is the 1998 text and narration, unchanged; it is
// not updated to current practice.
//
// No interactions: PLUME carries a leftover texthighlight script (copied from
// URO2) but no hotspot sprites in its score, and PLUME2's glossary shapes sit
// only on the unreachable "terms" frames, so no glossary words are linked.
// Oddities: PLUME also holds two unused text members copied from URO2 that say
// "400W" where URO2 says "300W"; PLUME3's startMovie (a copy of CLIN2's) marks
// the Cutting topic as started (gcutting 0 -> 1).
//
// edits (spelling only): PLUME4 "protect againts plume" -> "protect against plume".
// Captions: whisper.cpp drafts (tools/modern_transcribe.sh) re-timed with
// word-level timestamps and silence detection, proofread against the
// whiteboard text. OR26 "ULPA" (whisper heard "ALPA"; "ultra-low penetration
// air" is spelled out in the narration).

// PLUME score, frames 5-85 (4 fps; t = (frame - 4) / 4 s): photographs in
// channel 3 (+ #19 in channel 4 at frames 37-44) over smoke1-bgr (#11,
// 544x408), positions relative to the background (loc - reg point).
const P = (h, x, y, w, hh, ink) => ({ img: `${h}.png`, x, y, w, h: hh, ink });
const SMOKE = [
  [P('b137f8e85e55a037', 213, 0, 331, 343)],
  [P('31de5c2f97b0bcce', 208, 0, 336, 338)],
  [P('a3f604d38a16372b', 0, 0, 544, 408)],
  [P('6b49a197388e5647', 214, 0, 330, 341)],
  [P('59595499a8925b0e', 235, 0, 309, 340, 8), P('7a7cbc4b378f4aa8', 148, 0, 87, 143)],
  [P('94d89aa4cd667de8', 253, 0, 291, 345)],
  [P('e31a5d452c631cb1', 174, 0, 370, 341)],
  [P('48d0bcdf3d562162', 176, 0, 368, 341)],
  [P('9a204c2fbf64bf42', 0, 0, 544, 408)],
  [P('462d1f58c6c1b9ac', 0, 0, 544, 408)],
];
// The six labels (cast #26-#31, channels 7-12): track = [t (s), left, top] in % of the photo.
const LABELS = [
  { text: "Mutagenic matter", track: [[0.25, 22.1, 21.6], [0.75, 18.6, 18.9], [1.25, 15.1, 16.2], [1.75, 11.6, 13.5], [2.25, 9.4, 13.7], [2.75, 8.5, 17.2], [3.25, 7.5, 20.3], [3.75, 6.6, 23.8], [4.25, 8.5, 26.2], [4.75, 13.1, 27.7], [5.25, 17.5, 28.9], [5.75, 22.1, 30.4], [6.25, 26.8, 29.2], [6.75, 31.8, 25.0], [7.25, 36.8, 20.8], [7.75, 41.7, 16.7], [8.25, 46.7, 15.9], [8.75, 52.0, 18.6], [9.25, 57.2, 21.1], [9.75, 62.5, 23.8], [10.25, 62.1, 23.3], [10.75, 56.4, 19.6], [11.25, 50.6, 16.2], [11.75, 44.9, 12.5], [12.25, 39.5, 13.0], [12.75, 34.9, 17.2], [13.25, 30.1, 21.6], [13.75, 25.6, 25.7], [14.25, 23.2, 23.0], [14.75, 18.2, 17.4], [15.25, 13.2, 11.8], [15.75, 8.3, 6.1], [16.25, 5.7, 5.6], [16.75, 5.7, 10.8], [17.25, 5.7, 15.7], [17.75, 5.7, 20.8], [18.25, 8.6, 21.8], [18.75, 14.3, 18.9], [19.25, 20.2, 15.7], [19.75, 25.9, 12.7], [20.25, 28.9, 11.3]] },
  { text: "Virions", track: [[0.25, 16.9, 40.4], [0.75, 23.0, 33.6], [1.25, 29.0, 26.7], [1.75, 35.1, 19.9], [2.25, 41.0, 15.0], [2.75, 47.1, 12.3], [3.25, 53.1, 9.6], [3.75, 59.2, 6.9], [4.25, 65.3, 8.1], [4.75, 71.5, 13.7], [5.25, 77.8, 19.1], [5.75, 84.0, 24.8], [6.25, 86.4, 31.1], [6.75, 84.7, 38.7], [7.25, 83.3, 46.3], [7.75, 81.6, 53.9], [8.25, 77.2, 60.8], [8.75, 69.7, 66.9], [9.25, 62.1, 73.3], [9.75, 54.6, 79.4], [10.25, 46.3, 83.3], [10.75, 37.5, 84.6], [11.25, 28.5, 85.8], [11.75, 19.7, 87.0], [12.25, 14.3, 80.9], [12.75, 12.7, 67.2], [13.25, 10.8, 53.7], [13.75, 9.2, 40.0], [14.25, 12.3, 30.6], [14.75, 20.2, 25.5], [15.25, 28.1, 20.3], [15.75, 36.0, 15.2], [16.25, 43.2, 14.2], [16.75, 49.3, 17.6], [17.25, 55.3, 21.1], [17.75, 61.4, 24.5], [18.25, 67.5, 24.5], [18.75, 73.5, 21.1], [19.25, 79.6, 17.4], [19.75, 85.7, 14.0], [20.25, 88.6, 12.3]] },
  { text: "Benzene", track: [[0.25, 87.5, 25.7], [0.75, 86.6, 34.3], [1.25, 85.5, 42.6], [1.75, 84.6, 51.2], [2.25, 81.6, 58.6], [2.75, 76.7, 65.2], [3.25, 71.9, 71.6], [3.75, 66.9, 78.2], [4.25, 60.1, 82.1], [4.75, 51.3, 83.8], [5.25, 42.5, 85.3], [5.75, 33.6, 87.0], [6.25, 28.5, 81.6], [6.75, 27.2, 69.1], [7.25, 25.7, 56.6], [7.75, 24.4, 44.1], [8.25, 21.9, 34.8], [8.75, 18.4, 28.4], [9.25, 14.7, 22.3], [9.75, 11.2, 15.9], [10.25, 8.3, 16.9], [10.75, 5.9, 25.2], [11.25, 3.5, 33.3], [11.75, 1.1, 41.7], [12.25, 8.3, 42.6], [12.75, 24.6, 36.0], [13.25, 41.0, 29.4], [13.75, 57.4, 22.8], [14.25, 67.6, 24.0], [14.75, 71.9, 33.1], [15.25, 76.1, 42.2], [15.75, 80.3, 51.2], [16.25, 82.4, 50.2], [16.75, 82.2, 39.5], [17.25, 82.0, 28.9], [17.75, 81.8, 18.1], [18.25, 78.1, 11.3], [18.75, 71.0, 8.6], [19.25, 64.0, 5.6], [19.75, 56.8, 2.9], [20.25, 53.3, 1.5]] },
  { text: "Acetone", track: [[0.25, 62.3, 78.7], [0.75, 50.4, 63.7], [1.25, 38.4, 48.5], [1.75, 26.5, 33.6], [2.25, 22.2, 40.0], [2.75, 18.2, 46.3], [3.25, 14.0, 52.5], [3.75, 9.7, 58.8], [4.25, 12.7, 64.5], [4.75, 22.4, 69.4], [5.25, 32.2, 74.0], [5.75, 41.9, 78.9], [6.25, 47.2, 76.0], [6.75, 48.3, 65.0], [7.25, 49.6, 54.2], [7.75, 50.7, 43.1], [8.25, 41.4, 44.9], [8.75, 32.2, 46.8], [9.25, 22.8, 48.5], [9.75, 13.4, 50.2], [10.25, 21.0, 59.6], [10.75, 28.3, 68.6], [11.25, 35.8, 77.9], [11.75, 43.2, 87.0], [12.25, 51.5, 83.8], [12.75, 59.7, 80.6], [13.25, 68.0, 77.5], [13.75, 76.3, 74.3], [14.25, 75.0, 70.3], [14.75, 64.2, 65.7], [15.25, 53.5, 60.8], [15.75, 42.6, 56.1], [16.25, 34.2, 58.6], [16.75, 27.8, 68.4], [17.25, 21.3, 77.9], [17.75, 14.9, 87.7], [18.25, 27.2, 86.8], [18.75, 39.5, 86.0], [19.25, 51.8, 85.0], [19.75, 64.2, 84.3], [20.25, 70.4, 83.8]] },
  { text: "Isopropanol", track: [[0.25, 6.6, 53.7], [0.75, 12.1, 63.5], [1.25, 17.6, 73.0], [1.75, 23.2, 82.8], [2.25, 30.9, 79.7], [2.75, 40.6, 63.7], [3.25, 50.4, 47.5], [3.75, 60.1, 31.6], [4.25, 65.4, 38.7], [4.75, 70.8, 45.8], [5.25, 75.9, 52.9], [5.75, 81.2, 60.0], [6.25, 72.1, 65.9], [6.75, 62.9, 72.1], [7.25, 53.5, 77.9], [7.75, 44.3, 83.8], [8.25, 36.6, 85.0], [8.75, 28.9, 86.3], [9.25, 21.1, 87.3], [9.75, 13.4, 88.5], [10.25, 5.7, 89.7], [10.75, 21.1, 82.8], [11.25, 36.8, 76.0], [11.75, 52.2, 69.1], [12.25, 67.8, 62.3], [12.75, 83.3, 55.4], [13.25, 77.0, 62.0], [13.75, 70.8, 68.9], [14.25, 64.3, 75.5], [14.75, 58.1, 82.1], [15.25, 52.2, 86.0], [15.75, 46.9, 87.3], [16.25, 41.5, 88.2], [16.75, 36.0, 89.5], [17.25, 30.7, 90.4], [17.75, 26.3, 82.8], [18.25, 21.7, 75.0], [18.75, 17.3, 67.4], [19.25, 12.9, 59.8], [19.75, 8.3, 52.2], [20.25, 6.1, 48.3]] },
  { text: "Toluene", track: [[0.25, 30.1, 86.0], [0.75, 25.0, 83.3], [1.25, 19.9, 80.9], [1.75, 14.9, 78.2], [2.25, 9.7, 75.7], [2.75, 4.6, 73.0], [3.25, 7.7, 73.8], [3.75, 19.3, 77.7], [4.25, 31.1, 81.6], [4.75, 42.5, 85.5], [5.25, 54.0, 89.5], [5.75, 62.1, 88.2], [6.25, 66.5, 81.9], [6.75, 70.8, 75.2], [7.25, 75.2, 68.9], [7.75, 74.6, 62.7], [8.25, 68.9, 56.6], [8.75, 63.4, 50.7], [9.25, 57.9, 44.9], [9.75, 52.2, 38.7], [10.25, 47.1, 40.2], [10.75, 42.3, 49.3], [11.25, 37.5, 58.1], [11.75, 32.9, 66.9], [12.25, 28.1, 76.0], [12.75, 23.3, 84.8], [13.25, 18.8, 77.2], [13.75, 14.2, 69.6], [14.25, 9.7, 62.0], [14.75, 5.1, 54.4], [15.25, 0.6, 46.8], [15.75, 1.8, 57.8], [16.25, 3.1, 68.6], [16.75, 4.4, 79.7], [17.25, 11.8, 84.6], [17.75, 25.2, 83.8], [18.25, 38.6, 83.1], [18.75, 52.0, 82.4], [19.25, 51.5, 76.7], [19.75, 37.1, 66.7], [20.25, 30.0, 61.5]] },
];
const LABEL_TEXT = LABELS.map((l) => l.text).join(', ');

export default {
  id: 'plume',
  topicId: 'or.plume.hazards',
  movies: ['PLUME', 'PLUME2', 'PLUME3', 'PLUME4', 'PLUME5'],
  standfirst: 'The smoke produced by electrosurgery, what it carries and how the surgical team limits exposure to it: the original narration and two clips of 1998 operating-room footage.',
  cardImage: 'img/plume_card.jpg',

  chapters: [
    {
      id: 'plume',
      kind: 'narration',
      movie: 'PLUME',
      title: 'What the plume contains',
      source: 'pl1',
      snd: 'fff9c068a6aa3dfa.wav',
      dur: 19.598,
      captions: [
        [0.2, 3.7, 'Since electrosurgery causes vaporization and charring of tissue,'],
        [3.9, 6.2, 'smoke is emitted from the surgical site.'],
        [7.0, 9.9, 'This is referred to as a plume.'],
        [10.0, 12.8, 'Over the course of either a cut or coagulation,'],
        [13.2, 16.0, 'the high temperatures carbonize cell fragments'],
        [16.0, 19.3, 'and cause gaseous hydrocarbons and water vapor to form.'],
      ],
      // No board text: the screen was the photograph with its six labels.
      scene: original({
        w: 544, h: 408,
        base: [P('a3f604d38a16372b', 0, 0, 544, 408)],
        frames: SMOKE, fps: 0.5, loop: false, start: 0.25,
        labels: LABELS.map((l, k) => ({ ...l, x: l.track[0][1], y: l.track[0][2], at: `l${k}` })),
        caption: 'Original 1998 photographs · PLUME',
        alt: `Smoke rising from an incision; labels: ${LABEL_TEXT}`,
      }),
      beats: LABELS.map((l, k) => [3.9 + k * 0.6, `l${k}`]),
      alt: `The 1998 photograph sequence: smoke rises from an incision as the electrode works. Six red labels drift through the smoke: ${LABEL_TEXT}.`,
    },
    {
      id: 'precautions',
      kind: 'narration',
      movie: 'PLUME2',
      title: 'Why exposure matters',
      source: 'pl2',
      snd: 'a8e979a114d9decf.wav',
      dur: 17.554,
      captions: [
        [0.0, 3.9, 'As a result, certain precautions should be taken to minimize exposure'],
        [3.9, 6.8, 'to this plume by the surgical team.'],
        [7.0, 11.9, 'The reason for this, aside from the unpleasant odor and its interference with vision,'],
        [12.0, 17.0, 'is to reduce the possibility of introducing the team to biological hazards.'],
      ],
      text: [
        { at: 0, body: 'As a result, certain precautions should be taken to minimize exposure to this plume by the surgical team.' },
        { at: 7.0, body: 'The reason for this, aside from the unpleasant odor and its interference with vision, is to reduce the possibility of introducing the team to biological hazards.' },
      ],
    },
    {
      id: 'or25',
      kind: 'video',
      movie: 'PLUME3',
      title: 'Mutagenic particles',
      source: 'OR25.mov',
      src: 'OR25.mp4',
      w: 320, h: 240,
      dur: 27.2,
      captions: [
        [0.8, 4.4, 'Studies have shown that these hazards are in the form of mutagenic toxins'],
        [4.5, 7.4, 'which cause damage to the lungs of experimental animals,'],
        [7.7, 9.5, 'similar to that of cigarette smoke.'],
        [10.5, 13.6, 'Particles have been shown to be smaller than one micrometer,'],
        [13.6, 18.4, 'a size too small to be stopped by a conventional surgical mask.'],
        [18.5, 23.4, 'Moreover, there are suggestions that viruses could latch onto particles of this size,'],
        [23.5, 26.2, 'though studies are not completely conclusive.'],
      ],
    },
    {
      id: 'practice',
      kind: 'narration',
      movie: 'PLUME4',
      title: 'Good surgical practice',
      source: 'pl4',
      snd: '0c7082520c69961e.wav',
      dur: 12.19,
      captions: [
        [0.4, 3.5, 'Regardless of the hazards, it is good surgical practice'],
        [3.5, 5.9, 'to reduce exposure to electrosurgical plume.'],
        [6.0, 9.0, 'Many of the techniques followed to protect against plume'],
        [9.0, 12.0, 'are also employed in laser surgery.'],
      ],
      text: [
        { at: 0, body: 'Regardless of the hazards, it is good surgical practice to reduce exposure to electrosurgical plume.' },
        { at: 6.0, body: 'Many of the techniques followed to protect against plume are also employed in laser surgery.' },
      ],
    },
    {
      id: 'or26',
      kind: 'video',
      movie: 'PLUME5',
      title: 'Smoke evacuation and filtering',
      source: 'OR26.mov',
      src: 'OR26.mp4',
      w: 320, h: 240,
      dur: 28.667,
      captions: [
        [0.3, 3.4, 'Smoke evacuators remove the plume from the surgical site.'],
        [3.8, 7.6, 'The plume should be collected as close as possible to its site of production.'],
        [8.6, 12.4, 'The best method for reducing the toxicity of the plume is by filtering.'],
        [13.0, 16.3, 'However, since the plume particles are so small,'],
        [16.9, 18.7, 'conventional filtering is not suitable.'],
        [19.7, 22.9, 'Ultra-low penetration air, or ULPA, filters'],
        [23.4, 27.7, 'appear to be the most effective tools against small mutagenic particles.'],
      ],
    },
  ],

  // Key points: the on-screen text of the topic, verbatim (PLUME, PLUME2, PLUME4).
  keyPoints: [
    { chapter: 'plume', at: 3.9, text: 'Mutagenic matter · Virions · Benzene · Acetone · Isopropanol · Toluene' },
    { chapter: 'precautions', at: 0, text: 'As a result, certain precautions should be taken to minimize exposure to this plume by the surgical team.' },
    { chapter: 'precautions', at: 7.0, text: 'The reason for this, aside from the unpleasant odor and its interference with vision, is to reduce the possibility of introducing the team to biological hazards.' },
    { chapter: 'practice', at: 0, text: 'Regardless of the hazards, it is good surgical practice to reduce exposure to electrosurgical plume.' },
    { chapter: 'practice', at: 6.0, text: 'Many of the techniques followed to protect against plume are also employed in laser surgery.' },
  ],

  // The plume movies link no glossary words (see header).
  glossary: [],
};
