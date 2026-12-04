// Operating Room video case "desfulg" (#/case/desfulg): "Desiccation and
// fulguration" (catalog id or.general.desfulg), the second topic of the 1998
// module "General electrosurgery". Case-module contract: see AUTHORING.md.
//
// The 1998 run (one Director movie per screen, MAIN + back/next arrows):
//
//   or1 ... CLIN6  "There are two basic coagulation effects: spray coagulation or
//                  fulguration and desiccation." (belongs to "Cutting"; the or1
//                  case plays it as the teaser of this topic)
//   -> CLIN7   VCR monitor, OR4.mov (desiccation)               sets gdesandfulg = 1
//   -> CLIN8   whiteboard, narration "clin4-3" (wrong mode = poor cut)
//   -> CLIN9   VCR monitor, OR5.mov (fulguration)
//   -> CLIN10  whiteboard, narration "Asp8" (peak voltages, sparking)
//   -> CLIN11  whiteboard, TWO narrations: "clin2-4b" (spray) then "Asp9"
//              (superficial blood loss), one paragraph each
//   -> CLIN12  VCR monitor, OR6.mov (forced coagulation / blend, duty cycle)
//   -> CLIN13  whiteboard "Summary", narration "clin13"     sets gdesandfulg = 2
//   -> CLIN14  first movie of "Monopolar electrode types"
//
// So the 2026 timeline opens straight on the desiccation footage, picking up
// the CLIN6 line heard at the end of "Cutting". CLIN11 is one chapter that
// plays its two narration clips back to back over the same whiteboard, as the
// 1998 movie did (case `snds`). There is no bridge line at
// the end of this run (CLIN13 is a summary), so no teaser.
//
// Narration and footage are the original files. Whiteboard text, key points and
// glossary definitions are verbatim from the cast (CLIN8 #40/#42, CLIN10
// #40/#41, CLIN11 #41/#43, CLIN13 #40, TERMS); the "- " bullet markers of the
// CLIN13 summary are dropped (layout, not text).
// edits: "appropiate" -> "appropriate" (CLIN10 #41).
// Glossary links ([word]) = the words the 1998 movies made clickable
// (texthighlight handlers + shape sprites over the words): CLIN8 electrosurgical
// unit E3, coagulation C5, cutting C9, power P2; CLIN10 fulguration F2, voltages
// V1, power P2, cutting C9, desiccation D1; CLIN11 current C7, coagulation C5;
// CLIN13 coagulation C5, waveform W1, duty cycle D4, sinusoidal waveform S2.
//
// Captions: transcribed locally with whisper.cpp per speech segment (segments
// found by silence detection, so cue times sit on the actual pauses), then
// proofread against the on-screen text. Whisper slips fixed: "full duration" ->
// "fulguration", "hawks" -> "arcs", "ashar" -> "eschar".
//
// Oddity in the original: CLIN11 and CLIN13 carry copy-pasted glossary return
// fields (gReturnMovie "clin10"), so in 1998 the glossary's Return button from
// those screens landed on CLIN10.

export default {
  id: 'desfulg',
  topicId: 'or.general.desfulg',
  movies: ['CLIN7', 'CLIN8', 'CLIN9', 'CLIN10', 'CLIN11', 'CLIN12', 'CLIN13'],
  standfirst: 'The two basic coagulation effects, desiccation by direct contact and fulguration by a spray of arcs, then the blended waveforms between cut and coagulation: three clips of 1998 operating-room footage with the original narration.',
  cardImage: 'img/desfulg_card.jpg',

  chapters: [
    {
      id: 'or4',
      kind: 'video',
      movie: 'CLIN7',
      title: 'Desiccation: contact coagulation',
      source: 'OR4.mov',
      src: 'OR4.mp4',
      w: 320, h: 240,
      dur: 31.633,
      captions: [
        [2.56, 6.52, 'In the case of desiccation, the electrode directly contacts the tissue,'],
        [7.03, 8.73, 'resulting in a coagulation effect'],
        [9.06, 12.3, 'which spreads deeper and faster than the fulguration technique.'],
        [12.4, 16.97, "The speed and depth of coagulation is a function of the unit's power setting,"],
        [17.67, 19.76, 'the length of time the unit is activated,'],
        [20.34, 23.71, 'and the contact area between the active electrode and the tissue.'],
        [25.21, 28.32, 'The amount of pressure applied to the tissue with the active electrode'],
        [28.63, 31.15, 'can also affect the depth of coagulation.'],
      ],
    },
    {
      id: 'clin8',
      kind: 'narration',
      movie: 'CLIN8',
      title: 'Matching the mode to the effect',
      source: 'clin4-3',
      snd: '8161c9ad79dd74c6.wav',
      dur: 32.366,
      captions: [
        [1.17, 6.3, 'A surgeon attempting to cut tissue when the electrosurgical unit is in coagulation mode'],
        [6.5, 10.65, 'would require a much higher power setting in order to achieve any cutting effect.'],
        [12.13, 14.67, 'Also, any cutting that would be achieved'],
        [15.02, 18.05, 'would result in deep coagulation of the underlying tissue;'],
        [18.92, 22.4, 'the cut would not be clean, and could take much longer to heal.'],
        [23.72, 27.8, 'This illustrates the importance of ensuring that the unit settings'],
        [27.8, 31.27, 'correctly correspond to the type of effect desired during the procedure.'],
      ],
      // 1998: #40 appears with the narration, #42 after the 12 s score delay.
      text: [
        { at: 0, body: 'A surgeon attempting to cut tissue when the [electrosurgical unit] is in [coagulation] mode, would require a much higher [power] setting in order to achieve any [cutting] effect.' },
        { at: 12.1, body: 'Also, any [cutting] that would be achieved would result in deep [coagulation] of the underlying tissue; the cut would not be clean, and could take much longer to heal. This illustrates the importance of ensuring that the unit settings correctly correspond to the type of effect desired during the procedure.' },
      ],
    },
    {
      id: 'or5',
      kind: 'video',
      movie: 'CLIN9',
      title: 'Fulguration: arcs at a distance',
      source: 'OR5.mov',
      src: 'OR5.mp4',
      w: 320, h: 240,
      dur: 36.4,
      captions: [
        [2.86, 6.75, 'Like cutting, fulguration is activated at a distance from the tissue'],
        [7.1, 8.63, 'to allow for arc formation.'],
        [9.59, 12.49, 'It is also possible to have direct contact with the tissue.'],
        [13.6, 16.8, 'Rather than cutting, however, the fulguration waveform'],
        [17.11, 21.32, 'produces numerous arcs that are randomly emitted onto the surface of the tissue.'],
        [22.69, 26.67, 'Surface hemostasis occurs and slowly spreads deeper over time'],
        [27.41, 29.58, 'until the surgeon deactivates the electrode.'],
        [31.29, 35.87, 'A hard black surface eschar is achieved wherever the spark strikes.'],
      ],
    },
    {
      id: 'clin10',
      kind: 'narration',
      movie: 'CLIN10',
      title: 'Higher peak voltages',
      source: 'Asp8',
      snd: '2d27f99dd83b5fa0.wav',
      dur: 22.585,
      captions: [
        [0.84, 4.58, 'Comparing fulguration with desiccation and cutting at the same power level,'],
        [5.18, 9.24, 'fulguration would employ higher peak voltages for a given power setting,'],
        [10.04, 12.7, 'which produces more sparking over a larger area.'],
        [13.75, 16.74, 'Though these high peak voltages are most often completely safe,'],
        [17.39, 21.2, 'it is appropriate only for controlling blood loss over large areas of tissue.'],
      ],
      // 1998: #40 with the narration, #41 after the 13 s score delay.
      text: [
        { at: 0, body: 'Comparing [fulguration] with [desiccation] and [cutting] at the same [power] level, [fulguration] would employ higher peak [voltages] for a given [power] setting, which produces more sparking over a larger area.' },
        { at: 13.75, body: 'Though these high peak [voltages] are most often completely safe, it is appropriate only for controlling blood loss over large areas of tissue.' },
      ],
    },
    {
      // CLIN11 played its two narration members back to back over one
      // whiteboard: one chapter, two clips; #41 is on the board from the
      // start, #43 joins it with the second clip.
      id: 'clin11',
      kind: 'narration',
      movie: 'CLIN11',
      title: 'Spray coagulation',
      snds: [
        { snd: 'c0fc7ccd3f44e89a.wav', dur: 8.632, source: 'clin2-4b',
          captions: [
            [0.34, 2.43, 'A "spray" of current strikes the tissue,'],
            [2.85, 5.64, 'producing low-level heating over a larger area'],
            [5.96, 8.1, 'and creating a surface coagulation effect.'],
          ] },
        { snd: 'c576348e9ffa41c8.wav', dur: 7.198, source: 'Asp9',
          captions: [
            [0.69, 3.51, 'This technique is used to stem superficial blood loss,'],
            [4.14, 6.26, 'not to close larger bleeding vessels.'],
          ] },
      ],
      text: [
        { at: 0, body: 'A "spray" of [current] strikes the tissue, producing low-level heating over a larger area and creating a surface [coagulation] effect.' },
        { at: 9.3, body: 'This technique is used to stem superficial blood loss, not to close larger bleeding vessels.' },
      ],
    },
    {
      id: 'or6',
      kind: 'video',
      movie: 'CLIN12',
      title: 'Blended waveforms and duty cycle',
      source: 'OR6.mov',
      src: 'OR6.mp4',
      w: 320, h: 240,
      dur: 35.133,
      captions: [
        [3.74, 6.4, 'A forced coagulation or blended waveform'],
        [6.57, 9.82, 'achieves a combination of both cut and coagulation effects.'],
        [11.05, 14.77, 'As the duty cycle of the pure sinusoidal waveform is decreased,'],
        [15.25, 20.23, 'the coagulation effect increases until only a coagulation effect is delivered.'],
        [25.75, 29.75, 'Therefore, to achieve a greater degree of hemostasis during cutting,'],
        [30.37, 35.1, 'choose a waveform corresponding to the degree of coagulation desired for the procedure.'],
      ],
    },
    {
      id: 'clin13',
      kind: 'narration',
      movie: 'CLIN13',
      title: 'Summary',
      source: 'clin13',
      snd: '0e0e4fe23674a7b8.wav',
      dur: 19.876,
      captions: [
        [0.0, 4.46, 'Summary: a forced coagulation or blended waveform'],
        [4.81, 8.23, 'achieves a combination of both cut and coagulation effects.'],
        [9.75, 13.24, 'As the duty cycle of the sinusoidal waveform is decreased,'],
        [13.73, 18.86, 'the coagulation effect increases until only a coagulation effect is delivered.'],
      ],
      text: [
        { at: 0, body: 'Summary' },
        { at: 0.9, body: 'A forced [coagulation] or blended [waveform] achieves a combination of both cut and [coagulation] effects.' },
        { at: 9.75, body: 'As the [duty cycle] of the [sinusoidal waveform] is decreased, the [coagulation] effect increases, until only a [coagulation] effect is delivered.' },
      ],
    },
  ],

  // Key points: the whiteboard text of the run, verbatim (CLIN8, CLIN10, CLIN11, CLIN13).
  keyPoints: [
    { chapter: 'clin8', at: 1.2, text: 'A surgeon attempting to cut tissue when the electrosurgical unit is in coagulation mode, would require a much higher power setting in order to achieve any cutting effect.' },
    { chapter: 'clin8', at: 12.1, text: 'Also, any cutting that would be achieved would result in deep coagulation of the underlying tissue; the cut would not be clean, and could take much longer to heal. This illustrates the importance of ensuring that the unit settings correctly correspond to the type of effect desired during the procedure.' },
    { chapter: 'clin10', at: 0.8, text: 'Comparing fulguration with desiccation and cutting at the same power level, fulguration would employ higher peak voltages for a given power setting, which produces more sparking over a larger area.' },
    { chapter: 'clin10', at: 13.75, text: 'Though these high peak voltages are most often completely safe, it is appropriate only for controlling blood loss over large areas of tissue.' },
    { chapter: 'clin11', at: 0.3, text: 'A "spray" of current strikes the tissue, producing low-level heating over a larger area and creating a surface coagulation effect.' },
    { chapter: 'clin11', at: 9.3, text: 'This technique is used to stem superficial blood loss, not to close larger bleeding vessels.' },
    { chapter: 'clin13', at: 0.9, text: 'A forced coagulation or blended waveform achieves a combination of both cut and coagulation effects.' },
    { chapter: 'clin13', at: 9.75, text: 'As the duty cycle of the sinusoidal waveform is decreased, the coagulation effect increases, until only a coagulation effect is delivered.' },
  ],

  // Glossary links = the 1998 hotspots (see header); definitions come from
  // content/glossary.js (TERMS, verbatim).
  glossary: [
    { code: 'E3', term: 'electrosurgical unit' },
    { code: 'C5', term: 'coagulation' },
    { code: 'C9', term: 'cutting' },
    { code: 'P2', term: 'power' },
    { code: 'F2', term: 'fulguration' },
    { code: 'D1', term: 'desiccation' },
    { code: 'V1', term: 'voltages' },
    { code: 'C7', term: 'current' },
    { code: 'W1', term: 'waveform' },
    { code: 'D4', term: 'duty cycle' },
    { code: 'S2', term: 'sinusoidal waveform' },
  ],
};
