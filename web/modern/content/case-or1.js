// Operating Room video case "or1": the first topic of the 1998 "Operating
// Room: The Clinical Practice" area, Electrosurgical cutting.
//
// The 1998 disc ran this topic as a chain of Director movies, each with a
// MAIN button and back/next arrows:
//
//   MENU -> CLIN1  title card + whiteboard text, narration "Asp1"
//        -> CLIN2  VCR monitor, OR1.mov (12.4 s)          sets gcutting = 1
//        -> CLIN3  VCR monitor, OR2.mov (24.4 s)          sets gcutting = 2
//        -> CLIN4  whiteboard text, narration "Asp3c"     sets gcutting = 3
//        -> CLIN5  VCR monitor, OR3.mov (27.9 s)
//        -> CLIN6  bridge to coagulation, narration "2-2"
//        -> CLIN7  OR4.mov, first movie of "Desiccation and fulguration"
//
// The 2026 case keeps that order as five chapters on one timeline. Narration
// and footage are the original files; nothing is re-recorded. On-screen text,
// key points and glossary definitions are verbatim from the 1998 cast members
// (CLIN1 #41-42, CLIN4 #41-43, CLIN6 #40, TERMS). Chapter titles are editorial
// (the 1998 movies had none). Captions: content/case-or1-*.vtt, generated
// locally with whisper.cpp from the original soundtrack and proofread.
//
// In 1998 each movie stopped at its end and waited for the next arrow; the
// 2026 player auto-advances by default (switchable) and shows the same
// "next" step when it reaches the end.

export const caseOr1 = {
  id: 'or1',
  topicId: 'or.general.cutting',            // content/catalog.js
  area: { id: 'or', n: 3, name: 'Operating Room', subtitle: 'The Clinical Practice' },
  module: { id: 'or.general', title: 'General Electrosurgery', index: 1, topicIndex: 1, topicCount: 4 },
  title: 'Electrosurgical cutting',
  standfirst: 'How the electrosurgical unit produces a clean cut: the waveform, the arc and the current density at the tip, in three clips of 1998 operating-room footage with the original narration.',
  original: { href: '../index.html?m=CLIN1', label: 'Open this sequence in the 1998 original' },

  chapters: [
    {
      id: 'clin1',
      kind: 'narration',
      movie: 'CLIN1',
      title: 'Configuring the ESU',
      source: 'Asp1',
      snd: 'd22e14d0b57e0349.wav',
      dur: 18.251,
      vtt: 'content/case-or1-clin1.vtt',
      // Whiteboard text, revealed with the narration (cast #41, #42).
      text: [
        { at: 0, body: 'The [electrosurgical unit] is designed to produce a variety of [cutting] and [coagulation] effects.' },
        { at: 6.1, body: 'Safety and effectiveness are improved with a good understanding of how to configure the electrosurgical unit to deliver the appropriate power level and [voltage] [waveform] for the desired effect.' },
      ],
    },
    {
      id: 'or1',
      kind: 'video',
      movie: 'CLIN2',
      title: 'Vaporizing the cell',
      source: 'OR1.mov',
      src: 'OR1.mp4',
      w: 320, h: 240,
      dur: 12.4,
      vtt: 'content/case-or1-or1.vtt',
    },
    {
      id: 'or2',
      kind: 'video',
      movie: 'CLIN3',
      title: 'The cutting arc',
      source: 'OR2.mov',
      src: 'OR2.mp4',
      w: 320, h: 240,
      dur: 24.4,
      vtt: 'content/case-or1-or2.vtt',
    },
    {
      id: 'clin4',
      kind: 'narration',
      movie: 'CLIN4',
      title: 'Why contact spoils a cut',
      source: 'Asp3c',
      snd: '47f48fb7158fc7f3.wav',
      dur: 19.934,
      vtt: 'content/case-or1-clin4.vtt',
      text: [
        { at: 0, body: 'A poor quality cut will be produced if there is contact with the tissue while using a cutting waveform.' },
        { at: 6.3, body: 'This is a result of the increased contact area which will lower the current density and therefore the temperature of the tissue.' },
        { at: 13.5, body: 'Contact of the active electrode with the tissue is generally used to produced only desiccation effects.' },
      ],
    },
    {
      id: 'or3',
      kind: 'video',
      movie: 'CLIN5',
      title: 'Coagulation waveforms',
      source: 'OR3.mov',
      src: 'OR3.mp4',
      w: 320, h: 240,
      dur: 27.867,
      vtt: 'content/case-or1-or3.vtt',
    },
  ],

  // Key points: the on-screen text of the topic, verbatim (CLIN1, CLIN4).
  // `chapter` + `at` let the learner jump to where it is narrated.
  keyPoints: [
    { chapter: 'clin1', at: 0, text: 'The electrosurgical unit is designed to produce a variety of cutting and coagulation effects.' },
    { chapter: 'clin1', at: 6.1, text: 'Safety and effectiveness are improved with a good understanding of how to configure the electrosurgical unit to deliver the appropriate power level and voltage waveform for the desired effect.' },
    { chapter: 'clin4', at: 0, text: 'A poor quality cut will be produced if there is contact with the tissue while using a cutting waveform.' },
    { chapter: 'clin4', at: 6.3, text: 'This is a result of the increased contact area which will lower the current density and therefore the temperature of the tissue.' },
    { chapter: 'clin4', at: 13.5, text: 'Contact of the active electrode with the tissue is generally used to produced only desiccation effects.' },
  ],

  // The five CLIN1 hotspots and their 1998 glossary entries
  // (TERMS frames E3, C9, C5, V1, W1; definitions from TERMS cast #106, #99,
  // #95, #82, #83, typos "heamostatis"/"intercellular" kept as published).
  glossary: [
    { term: 'electrosurgical unit', label: 'Electrosurgical Unit (ESU)', code: 'E3', def: 'The power source of the electrosurgical circuit. The output settings allow for a variety of cutting and coagulation effects. Some units allow both monopolar and bipolar electrosurgery.' },
    { term: 'cutting', label: 'Cutting', code: 'C9', def: 'The rapid heating of tissue cells until the intercellular fluid boils, causing membranes to rupture. Produces a clean cutting effect with little heamostatis.' },
    { term: 'coagulation', label: 'Coagulation', code: 'C5', def: 'The denaturation of tissue proteins by thermal damage. Used in surgery to maintain haemostasis, and destroying regions of tissue.' },
    { term: 'voltage', label: 'Voltage / Peak voltage / Volt', code: 'V1', def: 'A difference in electric potential, between two points, that results in current flow. This difference is described as the amount of work necessary to move a test charge from one point to the other; the unit of measure, therefore, is joules per Coulomb or Volts (V). Peak voltage refers to the maximum absolute amplitude of a time varying voltage signal (as opposed to the peak-to-peak value).' },
    { term: 'waveform', label: 'Waveform', code: 'W1', def: 'A graphical representation of a voltage or current (or other electrical property) magnitude over time. Voltage and current are often referred to as having time-varying waveforms.' },
  ],

  // Original sequence neighbours. CLIN1's back arrow returned to the MENU;
  // CLIN5's next arrow led through CLIN6 into "Desiccation and fulguration".
  prev: { title: 'Operating Room', sub: 'Back to the course', href: '#/', note: 'In 1998 the back arrow on the first screen returned to the main menu.' },
  next: {
    title: 'Desiccation and fulguration',
    sub: 'Next topic',
    topicId: 'or.general.desfulg',
    href: '#/case/desfulg',
    movie: 'CLIN6',
    teaser: 'There are two basic coagulation effects: spray coagulation or fulguration and desiccation.',
    snd: 'ab567ad2c10dbf7b.wav',
    dur: 8.001,
    vtt: 'content/case-or1-clin6.vtt',
  },
};
