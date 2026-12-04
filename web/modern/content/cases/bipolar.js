import { original } from './_original.js';

// Operating Room video case "bipolar" (#/case/bipolar): "Bipolar
// electrosurgery" (catalog id or.general.bipolar), the last topic of the 1998
// module "General electrosurgery". Case-module contract: see AUTHORING.md.
//
// The 1998 run (one Director movie per screen, MAIN + back/next arrows):
//
//   CLIN16 (monopolar) "Another common electrosurgical mode is the bipolar mode."
//   -> CLIN17  whiteboard, narration "6-2a"                 sets gbiopolar = 1
//   -> CLIN18  VCR monitor, OR7.mov
//   -> CLIN19  "The Bipolar Technique": 5 fps animation of laparoscopic bipolar
//              forceps grasping tissue (bitmaps bipolar1-11 over bipolar-bgr)
//              with the line "- In bipolar surgery, the current travels through
//              the tissue, rather than into it, as in monopolar surgery" under
//              narration "6-3"; when the narration ends, five bullet points
//   -> CLIN20  VCR monitor, OR8.mov
//   -> CLIN21  SILENT: a scrollable MONOPOLAR / BIPOLAR comparison table (one
//              385x680 bitmap, "contentSprite", with a Lingo scroll bar)
//   -> CLIN22  VCR monitor, OR9.mov
//   -> CLIN23  VCR monitor, OR10.mov                        sets gbiopolar = 2
//   -> CLIN24  green board, narration "clin2-1b"
//   -> CLIN25  green board, narration "2-3", then the line "Use the lowest
//              acceptable power setting to achieve the desired results.";
//              its NEXT shows the title card "The Electrosurgical Environment"
//              (bitmap clinas1a0003, 3 s) and goes to CLIN26.   gbiopolar 3 -> 4
//
// 2026: CLIN21 is its own SILENT chapter (self-paced, Continue), the table
// re-set verbatim as a real, accessible HTML table (row headings, MONOPOLAR /
// BIPOLAR columns). CLIN19 shows the original animation re-assembled from its
// bitmaps at their score positions (_original.js): the glow travels along the
// laparoscopic forceps at 5 fps, looping while "6-3" plays (score: frames 4-15,
// "if soundbusy go to frame 4"); when the narration ends the line is replaced by
// the five bullets, all at once, and the animation runs once more and holds
// (frames 16-30). Those post-narration seconds are a short silent tail on the
// chapter (snds: { silence }), as is the moment CLIN25's closing line appears.

// Narration and footage are the original files. Board text, key points and
// glossary definitions are verbatim from the cast (CLIN17 #40, CLIN19
// #63/#64/#66, CLIN21 bitmap #23, CLIN24 #38, CLIN25 #40/#41, TERMS).
// Glossary links ([word]) = the words the 1998 movies made clickable: CLIN17
// Bipolar electrosurgery B1, dispersive electrode D3, active A1, electrodes E2
// (its "return" also opened D3; not linked twice here); CLIN19 Current C7,
// dispersive electrode D3, power P2 (the A3 handler for "alternate current
// path" has no sprite on the stage, so it was never clickable); CLIN25 power
// P2, cutting C9 (x3), electrosurgical unit E3. CLIN24 has the CLIN25 handlers
// (copy-paste) but no hotspot sprites: no links.
//
// Captions: whisper.cpp per speech segment (segments from silence detection,
// so cue times sit on real pauses), proofread against the board text. Slips
// fixed: "graft"/"grasp" -> "grasped", "Monopoly surgery" -> "Monopolar
// surgery". Uncertain by ear: OR8 0:03 transcribed twice as
// "fulgurational cutting"; captioned "fulguration or cutting" (the CLIN21 table
// lists bipolar as inappropriate for both).

// CLIN21 table (bitmap #23), verbatim: row heading, MONOPOLAR, BIPOLAR.
const TABLE = [
  ['CUTTING DEPTH', 'Can achieve deep tissue cutting effects.', 'Generally inappropriate for cutting because there is no air gap between the tissue and the electrode for spark production. Cutting is possible to a limited extent and requires far less power than monopolar techniques.'],
  ['CURRENT PATH', 'Current flows from active electrode, into the body to the dispersive electrode.', 'Current flows from one tine of the forceps, through the small volume of tissue, to the second tine.'],
  ['DISPERSIVE ELECTRODE PLACEMENT', 'Must have proper placement and monitoring of dispersive electrode to avoid burns.', 'No dispersive electrode to place. No monitoring of placement required. Much safer for patient and staff.'],
  ['RISK OF ALTERNATE BURN SITES', 'Since current travels through the body, alternate current paths may cause burns.', 'Alternate current paths are of less concern, because the current path is local to the point of application.'],
  ['POWER LEVEL', 'Much higher power level. Typically 30 - 100 W.', 'Much lower power level. Typically 5 - 25 W.'],
  ['OUTPUT IMPEDANCE', 'Typically 300 – 500 Ω. Current must travel through body to dispersive electrode.', 'Typically ~ 100 Ω. Current only travels from tine to tine.'],
  ['COAGULATION EFFECTS', 'Can achieve all coagulation modes. Suggested that there is more tissue damage than with an isolated bipolar system.', 'Because the forceps literally grasp the tissue, there is no air gap for sparks, and thus the bipolar electrode is inappropriate for fulguration. Usually takes longer to coagulate than with monopolar techniques'],
  ['TISSUE SUITABILITY', 'Applicable with almost all tissue and organs.', 'Only appropriate for tissue which can be grasped with the bipolar electrode.'],
];
const cap = (h) => h.charAt(0) + h.slice(1).toLowerCase();

// CLIN19 animation: "bipolar-bgr" (#15, 558x423) with the frames bipolar1 ...
// bipolar11 (#16-#28, score frames 4-15, channel 3) at their score positions
// (loc - reg point, relative to the background). Narration 0-27.714 s: loop;
// afterwards one more pass, then hold (score frames 18-30).
const L = (h, x, y, w, h2) => ({ img: `${h}.png`, x, y, w, h: h2 });
const NARR = 27.714;
function bipolarAnimation() {
  const frames = [
    [L('60022f6ea9a8080a', 410, 0, 102, 103)],
    [L('5cb400fe0e89bda5', 325, 84, 104, 104)],
    [L('f79d06aa197f6e90', 229, 170, 112, 106)],
    [L('6c43de3b56dc536b', 152, 260, 101, 106)],
    [L('9f639c837804155f', 140, 330, 47, 48)],
    [L('981ca278cffb17be', 137, 334, 44, 49)],
    [L('5c25aff97475ed6d', 119, 344, 51, 54)],
    [L('b09b73552d757238', 120, 345, 50, 56)],
    [L('1e0041757d93291d', 139, 262, 121, 123)],
    [L('d72ebe8731626bc7', 235, 178, 108, 108)],
    [L('5df3e53ab54b4ef2', 328, 91, 100, 102)],
    [L('e15203bf66327260', 418, 0, 106, 105)],
  ];
  return original({
    w: 558, h: 423,
    base: [L('5fa1bb70026f87ca', 0, 0, 558, 423)],
    frames,
    timeline: (t) => (t < NARR ? Math.floor(t * 5) % frames.length : Math.min(frames.length - 1, Math.floor((t - NARR) * 5))),
    caption: 'Original 1998 animation · CLIN19',
    alt: 'Laparoscopic bipolar forceps grasping tissue',
  });
}

export default {
  id: 'bipolar',
  topicId: 'or.general.bipolar',
  movies: ['CLIN17', 'CLIN18', 'CLIN19', 'CLIN20', 'CLIN21', 'CLIN22', 'CLIN23', 'CLIN24', 'CLIN25'],
  standfirst: 'Bipolar electrosurgery places the active and return electrodes at the point of application: its safety, its limits, bipolar cutting and why tissue type matters, in four clips of 1998 operating-room footage with the original narration and the 1998 monopolar/bipolar comparison table.',
  cardImage: 'img/bipolar_card.jpg',

  chapters: [
    {
      id: 'clin17',
      kind: 'narration',
      movie: 'CLIN17',
      title: 'Both electrodes at the site',
      source: '6-2a',
      snd: 'dfba973963d1123c.wav',
      dur: 11.501,
      captions: [
        [0.0, 5.43, 'Bipolar electrosurgery does not use a dispersive electrode at a location beyond the surgical site;'],
        [6.27, 10.85, 'rather, both active and return electrodes are situated at the point of application.'],
      ],
      text: [
        { at: 0, body: '[Bipolar electrosurgery] does not use a [dispersive electrode] at a location beyond the surgical site; rather, both the [active] and return [electrodes] are situated at the point of application.' },
      ],
    },
    {
      id: 'or7',
      kind: 'video',
      movie: 'CLIN18',
      title: 'Grasp, then coagulate',
      source: 'OR7.mov',
      src: 'OR7.mp4',
      w: 320, h: 240,
      dur: 27.567,
      captions: [
        [0.48, 3.13, 'Forceps jaws grasp the region to be coagulated'],
        [3.62, 5.9, 'and pass the current from one jaw to the other.'],
        [6.3, 10.58, 'Compared to monopolar electrosurgery, the power level required is less,'],
        [11.09, 13.72, 'since the current travels through a smaller tissue path.'],
        [15.33, 18.29, 'Achieving coagulation, however, takes slightly longer.'],
        [19.43, 23.58, 'Bipolar electrosurgery is ideal for small vessel coagulation,'],
        [24.15, 27.5, 'and is especially common in ophthalmic and neurosurgical procedures.'],
      ],
    },
    {
      id: 'clin19',
      kind: 'narration',
      movie: 'CLIN19',
      title: 'The Bipolar Technique',          // the 1998 board heading
      snds: [
        { snd: 'a2cb768bf060ab13.wav', dur: 27.714, source: '6-3',
          captions: [
            [0.0, 3.57, 'The most obvious advantage of this technique over monopolar surgery'],
            [3.88, 5.67, 'is its greater level of safety.'],
            [6.32, 8.86, 'The current does not have to travel through the body of the patient,'],
            [9.3, 11.16, 'but only through the grasped tissue.'],
            [12.43, 15.44, 'Concerns about proper return electrode design are eliminated,'],
            [15.89, 18.67, 'and the risk of alternate current paths is greatly reduced.'],
            [19.45, 22.61, 'Furthermore, safety is significantly enhanced'],
            [22.8, 24.47, 'by the lower power levels used,'],
            [24.68, 27.58, 'since the current flows through a much smaller tissue path.'],
          ] },
        { silence: 6 },   // 1998: the bullets stay up after the narration (frames 16-30)
      ],
      // #63 heading, #66 line during the narration; #64 bullets replace it after.
      text: [
        { at: 0, body: 'The Bipolar Technique', heading: true },
        { at: 0, page: 1, body: '- In bipolar surgery, the current travels through the tissue, rather than into it, as in monopolar surgery' },
        { at: 27.714, page: 2, body: '- Greater level of safety' },
        { at: 27.714, page: 2, body: '- [Current] travels only through grasped tissue' },
        { at: 27.714, page: 2, body: '- No [dispersive electrode]' },
        { at: 27.714, page: 2, body: '- Less risk of alternate current path' },
        { at: 27.714, page: 2, body: '- Less [power] required' },
      ],
      scene: bipolarAnimation(),
      alt: 'Original 1998 drawing: laparoscopic bipolar forceps reach through the abdominal wall to grasp tissue; a glow travels down the instrument shaft to the jaws and back.',
    },
    {
      id: 'or8',
      kind: 'video',
      movie: 'CLIN20',
      title: 'The limits of bipolar',
      source: 'OR8.mov',
      src: 'OR8.mp4',
      w: 320, h: 240,
      dur: 27.5,
      captions: [
        [0.0, 2.31, 'However, the use of bipolar electrosurgery'],
        [2.53, 6.09, 'is limited by the fact that it is rarely suitable for fulguration or cutting.'],
        [6.72, 10.68, 'Both parts of the bipolar instrument must be in contact with the tissue at all times,'],
        [11.15, 12.59, 'limiting the freedom of movement.'],
        [21.54, 25.25, 'Monopolar surgery is therefore still an essential element of electrosurgery,'],
        [25.68, 27.45, 'and is the most widely used modality.'],
      ],
    },
    {
      // CLIN21: no sound in 1998; a scrollable table on the whiteboard
      // (bitmap "contentSprite" #23 under the column heads MONOPOLAR / BIPOLAR).
      id: 'clin21',
      kind: 'silent',
      movie: 'CLIN21',
      title: 'Monopolar and bipolar compared',
      source: 'table (cast #23)',
      dwell: 75,
      table: {
        caption: 'Monopolar and bipolar electrosurgery compared (1998 table, CLIN21)',
        head: ['', 'MONOPOLAR', 'BIPOLAR'],
        rows: TABLE,
      },
      alt: 'The 1998 comparison table of monopolar and bipolar electrosurgery, eight rows.',
    },
    {
      id: 'or9',
      kind: 'video',
      movie: 'CLIN22',
      title: 'Bipolar cutting',
      source: 'OR9.mov',
      src: 'OR9.mp4',
      w: 320, h: 240,
      dur: 31.6,
      captions: [
        [4.18, 8.87, 'Recently, in order to take advantage of this short current path and low power setting,'],
        [9.43, 11.07, 'bipolar cutting has been achieved.'],
        [12.26, 15.58, 'Current is delivered using a device similar to a monopolar pen.'],
        [16.55, 19.9, 'The active and return electrodes are situated side by side,'],
        [20.33, 23.05, 'and current flows between them when applied to the tissue.'],
        [23.94, 25.31, 'Its use is currently limited,'],
        [25.71, 29.83, 'though its potential advantages suggest that it could become a widely used modality'],
        [30.04, 30.9, 'in the near future.'],
      ],
    },
    {
      id: 'or10',
      kind: 'video',
      movie: 'CLIN23',
      title: 'Tissue type and the cut',
      source: 'OR10.mov',
      src: 'OR10.mp4',
      w: 320, h: 240,
      dur: 36.633,
      captions: [
        [0.5, 5.27, 'All electrosurgical effects on tissue, including the cutting example shown here,'],
        [5.86, 9.7, 'are functions of the type of tissue being subjected to the electrosurgical current.'],
        [11.15, 15.49, 'Hydrophobic adipose tissue, for example, has a low water content,'],
        [15.97, 18.4, 'rendering it a poor conductor of electrical current.'],
        [19.42, 23.47, 'Conversely, less fatty tissue has a greater ability to conduct,'],
        [24.04, 25.7, 'since its water content is higher.'],
        [27.57, 31.71, 'Therefore, the amount of voltage necessary to have the same cutting effect'],
        [32.19, 34.87, 'increases proportionately with tissue fat content.'],
      ],
    },
    {
      id: 'clin24',
      kind: 'narration',
      movie: 'CLIN24',
      title: 'Not only fat content',
      source: 'clin2-1b',
      snd: '7ba904b2ccd73307.wav',
      dur: 11.053,
      captions: [
        [0.74, 4.52, 'It should be noted that tissue type is not only a function of fat content,'],
        [4.97, 6.67, 'but also varies with density,'],
        [7.16, 10.1, 'chemical composition, and electrolyte content.'],
      ],
      text: [
        { at: 0, body: 'It should be noted that tissue type is not only a function of fat content, but also varies with density, chemical composition, and electrolyte content.' },
      ],
    },
    {
      id: 'clin25',
      kind: 'narration',
      movie: 'CLIN25',
      title: 'The lowest acceptable setting',
      snds: [
        { snd: '068d53ca671b6f24.wav', dur: 21.989, source: '2-3',
          captions: [
            [0.0, 4.47, 'Therefore, tissue type is an important element in the electrosurgical environment.'],
            [5.46, 8.76, 'A power setting appropriate for cutting through skin, for instance,'],
            [9.1, 12.03, 'may be excessive for cutting low-resistance muscle tissue.'],
            [13.2, 17.44, 'A central principle in cutting, and indeed for all electrosurgical modalities,'],
            [18.01, 21.59, 'is to use the lowest acceptable electrosurgical unit settings.'],
          ] },
        { silence: 5 },   // #40 appears when the narration has ended
      ],
      // #41 (three lines) with the narration; #40 appears when it ends.
      text: [
        { at: 0, body: 'Therefore, tissue type, is an important element in the electrosurgical environment.' },
        { at: 5.46, body: 'A [power] setting appropriate for [cutting] through skin, for instance, may be excessive for [cutting] low-resistance muscle tissue.' },
        { at: 13.2, body: 'A central principle in [cutting], and indeed for all electrosurgical modalities is to use the lowest acceptable [electrosurgical unit] settings.' },
        { at: 21.989, body: 'Use the lowest acceptable power setting to achieve the desired results.' },
      ],
    },
  ],

  // Key points: the board text of the run, verbatim, and the CLIN21 table one
  // row per point (row heading, then the MONOPOLAR and BIPOLAR cells), linked
  // to the CLIN21 chapter.
  keyPoints: [
    { chapter: 'clin17', at: 0, text: 'Bipolar electrosurgery does not use a dispersive electrode at a location beyond the surgical site; rather, both the active and return electrodes are situated at the point of application.' },
    { chapter: 'clin19', at: 0, text: 'In bipolar surgery, the current travels through the tissue, rather than into it, as in monopolar surgery' },
    { chapter: 'clin19', at: 27.714, text: 'Greater level of safety' },
    { chapter: 'clin19', at: 27.714, text: 'Current travels only through grasped tissue' },
    { chapter: 'clin19', at: 27.714, text: 'No dispersive electrode' },
    { chapter: 'clin19', at: 27.714, text: 'Less risk of alternate current path' },
    { chapter: 'clin19', at: 27.714, text: 'Less power required' },
    ...TABLE.map(([h, m, b]) => ({ chapter: 'clin21', at: 0, text: `${cap(h)}. Monopolar: ${m} Bipolar: ${b}` })),
    { chapter: 'clin24', at: 0.7, text: 'It should be noted that tissue type is not only a function of fat content, but also varies with density, chemical composition, and electrolyte content.' },
    { chapter: 'clin25', at: 0, text: 'Therefore, tissue type, is an important element in the electrosurgical environment. A power setting appropriate for cutting through skin, for instance, may be excessive for cutting low-resistance muscle tissue.' },
    { chapter: 'clin25', at: 13.2, text: 'A central principle in cutting, and indeed for all electrosurgical modalities is to use the lowest acceptable electrosurgical unit settings.' },
    { chapter: 'clin25', at: 21.989, text: 'Use the lowest acceptable power setting to achieve the desired results.' },
  ],

  // Glossary links = the 1998 hotspots (see header); definitions come from
  // content/glossary.js (TERMS, verbatim).
  glossary: [
    { code: 'B1', term: 'bipolar electrosurgery' },
    { code: 'D3', term: 'dispersive electrode' },
    { code: 'A1', term: 'active' },
    { code: 'E2', term: 'electrodes' },
    { code: 'C7', term: 'current' },
    { code: 'P2', term: 'power' },
    { code: 'C9', term: 'cutting' },
    { code: 'E3', term: 'electrosurgical unit' },
  ],
};
