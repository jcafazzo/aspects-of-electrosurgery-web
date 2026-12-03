// "The Electrosurgical Circuit": content for #/lesson/circuit.
//
// Source: 1998 Director movies LEC19-LEC24 (LEC19 sets the completion global
// geleccircuit = 1, LEC24 sets it to 2 and continues to LEC25 "Heat Transfer").
// Narration = the ORIGINAL WAV clips (asset hashes from ../data/LEC*.json).
// Captions were transcribed locally with whisper (small.en), proofread against
// the on-screen text, and timed from word timestamps. Times are clip-local
// seconds. On-screen text (`slide`) is verbatim from the richtext members.
//
// Each clip may carry `beats`: [t, name] pairs that switch on a stage state
// (`is-<name>` class) at clip-local time t; a beat stays on for the rest of the
// step unless an `off` time is given ([t, name, off]).

export const PROGRESS_ID = 'hall.circuit.esu';

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });

// Clip library (hash, exact duration from ffprobe / data JSON).
export const clips = {
  c17_1: c('10882f7033df7a74.wav', 7.755, 'LEC19', '17-1', [
    [0.04, 4.6, 'Just as these electrical principles can be extended to the cardiovascular system,'],
    [4.87, 7.75, 'they can also be extended to the electrosurgical circuit.'],
  ], [[0.2, 'flow']]),
  c17_2: c('1f9b8d0996656fe6.wav', 8.139, 'LEC20', '17-2', [
    [0.09, 3.95, 'Although a conventional electrosurgical unit doesn’t have a voltage setting,'],
    [4.0, 8.1, 'it normally has a setting that will directly affect the voltage delivered.'],
  ], [[0.1, 'flow'], [3.0, 'panel'], [7.0, 'voltage']]),
  thisPower: c('9cea124456015688.wav', 1.573, 'LEC20', 'thisthepower', [
    [0.03, 1.55, 'This is the power setting.'],
  ], [[0, 'power']]),
  c17_2b: c('98bb2cf328233f8d.wav', 22.599, 'LEC21', '17-2b', [
    [0.0, 3.9, 'The units for power are watts, or joules per second.'],
    [4.0, 7.95, 'This control can be thought of as an energy setting,'],
    [8.1, 11.1, 'if you also consider the amount of time the unit is activated,'],
    [11.18, 14.7, 'where energy equals power times time.'],
    [15.0, 18.9, 'Power is also defined as the product of voltage and current.'],
    [19.0, 22.5, 'Power equals volts times current.'],
  ], [[0, 'power'], [0.7, 'f-watts'], [4.0, 'l2'], [11.18, 'f-energy'], [15.0, 'l3'], [15.0, 'f-pvi'], [19.0, 'f-pvi-em']]),
  c17_2a: c('6221c0c8deac9c16.wav', 9.845, 'LEC22', '17-2a', [
    [0.26, 3.55, 'Since power is defined as the product of voltage and current,'],
    [3.64, 6.75, 'increasing the power setting on an electrosurgical unit'],
    [6.8, 9.8, 'will increase the voltage output of that unit.'],
  ], [[0, 'power'], [0, 'f-pvi'], [0.2, 'flow'], [3.64, 'up'], [4.4, 'level'], [6.8, 'voltage']]),
  c17_3: c('7202479945d6dd46.wav', 17.136, 'LEC23', '17-3', [
    [0.14, 2.85, 'If we consider the tissue at the surgical site,'],
    [2.92, 5.3, 'and the patient as a resistive element,'],
    [5.44, 8.3, 'and the electrodes and cables as the path for current,'],
    [8.36, 12.2, 'we can consider the electrosurgical unit as the voltage source,'],
    [12.28, 17.0, 'with the power setting directly affecting the voltage output of the device.'],
  ], [[0, 'flow'], [0.14, 'map-r', 5.44], [5.44, 'map-p', 8.36], [8.36, 'map-s', 17.2], [12.5, 'power']]),
  c17_4a: c('e7d5e7233d397d77.wav', 6.316, 'LEC24', '17-4a', [
    [0.07, 3.8, 'As the power setting is increased on an electrosurgical unit,'],
    [3.89, 6.3, 'the voltage applied to the circuit increases.'],
  ], [[0, 'flow'], [0.3, 'eq-p'], [0.3, 'power'], [0.9, 'level'], [3.89, 'eq-v'], [3.89, 'voltage']]),
  c17_4b: c('28751b7590aee712.wav', 4.725, 'LEC24', '17-4b', [
    [0.06, 1.9, 'If the resistance is constant,'],
    [1.95, 4.7, 'the amount of current flowing will also increase.'],
  ], [[0.06, 'eq-r'], [1.95, 'eq-i'], [1.95, 'fast']]),
  c17_4c: c('9f28ca9f60c0047e.wav', 6.467, 'LEC24', '17-4c', [
    [0.02, 3.55, 'The initial increase in voltage produces an increase in current'],
    [3.6, 6.4, 'and therefore an increase in power delivered to the system.'],
  ], [[3.6, 'delivered']]),
  c17_5: c('474b2c3f59cdb788.wav', 5.573, 'LEC24', '17-5', [
    [0.08, 2.8, 'Again, all these elements must be present'],
    [2.84, 5.5, 'for the circuit to be complete and current to flow.'],
  ], [[0, 'all'], [0, 'l2']]),
};

// Glossary entries, verbatim from the 1998 TERMS movie (frame labels in
// brackets). The original slides linked these words to the glossary.
export const glossary = {
  voltage: { code: 'V1', term: 'Voltage / Peak Voltage / Volt', def: 'A difference in electric potential, between two points, that results in current flow. This difference is described as the amount of work necessary to move a test charge from one point to the other; the unit of measure, therefore, is joules per Coulomb or Volts (V). Peak voltage refers to the maximum absolute amplitude of a time varying voltage signal (as opposed to the peak-to-peak value).' },
  current: { code: 'C7', term: 'Current / Ampere', def: 'Current is defined as the flow of electrons through a point in a circuit. The unit for current is Amperes (Amps or A).' },
  circuit: { code: 'C4', term: 'Circuit', def: 'A complete electrical path that consists of a voltage source and a resistive element.' },
  esu: { code: 'E3', term: 'Electrosurgical Unit (ESU)', def: 'The power source of the electrosurgical circuit. The output settings allow for a variety of cutting and coagulation effects. Some units allow both monopolar and bipolar electrosurgery.' },
  power: { code: 'P2', term: 'Power / Watt', def: 'Power expresses the amount of energy being used/produced per second; thus the unit for power is joules per second, or Watt (W). Power can also be expressed as the product of voltage and current. Therefore, the power setting on an ESU has direct impact on the voltage output of the unit.' },
};

// Steps = the 1998 slide sequence. `slide` lines are the on-screen text;
// [[term|key]] marks a word the original linked to the glossary. `at` is the
// beat name that reveals a line (omit = visible from the start).
export const steps = [
  {
    id: 'electric', movie: 'LEC19', heading: 'The Electric Circuit',
    title: 'From the electric circuit', scene: 'circuit',
    clips: ['c17_1'],
    slide: [],
    alt: 'Diagram of a simple electric circuit: an alternating voltage source connected by a current path to a resistive element, with current flowing around the loop.',
  },
  {
    id: 'esu', movie: 'LEC20', heading: 'The Electrosurgical Circuit',
    title: 'The electrosurgical circuit', scene: 'esu',
    clips: ['c17_2'],
    slide: [],
    question: {
      prompt: 'Where is the [[voltage|voltage]] control on an [[electrosurgical unit|esu]]?',
      hint: 'Select the control on the unit.',
      answer: 'power',
      confirm: 'thisPower',
    },
    alt: 'An electrosurgical unit connected to a patient: the active cable runs to the electrosurgical pencil at the surgical site, and the return cable runs from the dispersive electrode on the thigh back to the unit.',
  },
  {
    id: 'power', movie: 'LEC21', heading: 'The Power Setting',
    title: 'The power setting', scene: 'esu', zoom: 'panel',
    clips: ['c17_2b'],
    // In 1998, skipping the question with the arrow played "This is the power
    // setting." at the start of LEC21 (sound channel 2 at full volume only when
    // gThisIsThePowerSetting = 2). Reproduced: prepended when not answered.
    preIfUnanswered: 'thisPower',
    slide: [
      { text: 'The units for [[power|power]] are watts, or joules per second.' },
      { text: 'This control can also be thought of as an energy setting.', at: 'l2' },
      { text: '[[Power|power]] is also defined as the product of [[voltage|voltage]] and [[current|current]].', at: 'l3' },
      { text: 'P = V × I', formula: true, at: 'l3' },
    ],
    alt: 'Close-up of the electrosurgical unit front panel with the power control highlighted.',
  },
  {
    id: 'voltage', movie: 'LEC22', heading: 'The Power Setting',
    title: 'Power setting and voltage output', scene: 'esu',
    clips: ['c17_2a'],
    slide: [
      { text: 'The units for [[power|power]] are watts, or joules per second.' },
      { text: 'This control can also be thought of as an energy setting.' },
      { text: '[[Power|power]] is also defined as the product of [[voltage|voltage]] and [[current|current]].' },
      { text: 'P = V × I', formula: true },
    ],
    alt: 'The power setting on the electrosurgical unit is raised and the voltage output of the unit increases.',
  },
  {
    id: 'mapping', movie: 'LEC23', heading: 'The Power Setting',
    title: 'The ESU as the voltage source', scene: 'split',
    clips: ['c17_3'],
    map: [
      { key: 'r', a: 'resistive element', b: 'patient' },
      { key: 'p', a: '[[current|current]] path', b: 'cables' },
      { key: 's', a: '[[voltage|voltage]] source', b: '[[electrosurgery unit|esu]]' },
    ],
    alt: 'Side by side: the simple electric circuit and the electrosurgical circuit. The resistive element corresponds to the patient, the current path to the cables, and the voltage source to the electrosurgical unit.',
  },
  {
    id: 'increase', movie: 'LEC24', heading: 'The Power Setting',
    title: 'Turning up the power', scene: 'split',
    clips: ['c17_4a', 'c17_4b', 'c17_4c', 'c17_5'],
    slide: [
      { text: 'Increasing the [[Power|power]] setting on an ESU will increase the [[Voltage|voltage]] output of the unit.' },
      { text: 'All elements must be present for a complete [[circuit|circuit]].', at: 'l2' },
    ],
    equation: true,
    alt: 'Raising the power setting raises the voltage; with constant resistance the current rises, and so does the power delivered. All elements must be present for a complete circuit.',
  },
];

export const meta = {
  title: 'The Electrosurgical Circuit',
  area: 'Lecture Hall',
  module: 'The Electrical Circuit',
  topicIndex: 4,
  next: { title: 'Heat Transfer', note: 'Resistive heating (LEC25) is next in the 1998 sequence.' },
};
