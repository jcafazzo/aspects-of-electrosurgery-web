// Scene-toolkit showcase: #/lesson/_toolkit (developer demo, not in the course).
// Every builder of lib/scenes.js and every step kind of the lesson player, with
// real 1998 assets. Copy patterns from here; do NOT ship this content: the
// pairing of narration and pictures below is arbitrary.

import { photo, diagram, equations, bullets, compare, figure, sprites, interactive, layers, custom, svg } from '../../lib/scenes.js';

const clips = {
  // LEC4 "12-1" (3.506 s): Ohm's law narration, captions from tools/modern_transcribe.sh.
  ohm1: { snd: '6ef6c947a48d3b8b.wav', dur: 3.506, movie: 'LEC4', label: '12-1',
    cues: [[0, 3.5, '(demo) LEC4 narration clip 12-1']],
    beats: [[0.2, 'a'], [1.2, 'b'], [2.2, 'c']] },
  ohm2: { snd: 'cfc91c0a50d0e824.wav', dur: 2.415, movie: 'LEC4', label: '12-2',
    cues: [[0, 2.4, '(demo) LEC4 narration clip 12-2']], beats: [[0.3, 'hl']] },
  ohm3: { snd: 'aa69547eead43f08.wav', dur: 3.576, movie: 'LEC4', label: '12-3',
    cues: [[0, 3.5, '(demo) LEC4 narration clip 12-3']], beats: [[0, 'one'], [1.5, 'two']] },
};

const glossary = {
  current: { code: 'C7' },
};

// A 960x540 circuit drawn with the svg helpers: source, wire, flowing current,
// resistor, labels; the loop highlights on beat "hl".
const loop = 'M220 170 H740 V370 H220 Z';
const circuitDiagram = diagram({
  draw: (h) => h.wire(loop, { hl: 'hl' }) + h.flow(loop, { at: 'hl' })
    + h.component('source', 220, 270, { label: 'voltage source' })
    + h.component('resistor', 740, 270, { rotate: 90, label: 'resistive element' })
    + h.label(480, 150, 'current path', { tone: 'accent' }),
});

// Waveforms (sine / interrupted burst / damped) plotted on axes, revealed on beats a/b/c.
const waves = diagram({
  draw: (h) => [
    h.axes({ x: 80, y: 40, w: 520, h: 140, mid: true, xLabel: 'time', yLabel: 'voltage' }),
    h.wave('sine', { x: 80, y: 40, w: 520, h: 140, cycles: 8, tone: 'cut', at: 'a b c' }),
    h.wave('burst', { x: 80, y: 200, w: 520, h: 140, cycles: 3, duty: 0.3, carrier: 5, tone: 'blend', at: 'b c' }),
    h.wave('damped', { x: 80, y: 360, w: 520, h: 140, cycles: 3, carrier: 8, decay: 0.7, tone: 'coag', at: 'c' }),
    h.label(620, 115, 'sine (cut)', { anchor: 'start', tone: 'cut', at: 'a b c' }),
    h.label(620, 275, 'interrupted (blend)', { anchor: 'start', at: 'b c' }),
    h.label(620, 435, 'damped (coag)', { anchor: 'start', tone: 'coag', at: 'c' }),
  ].join(''),
});

const steps = [
  {
    id: 'video', movie: 'BIO1', title: 'Video step', heading: 'Original 1998 footage',
    // Video step: the clip plays in the framed archival treatment; captions/beats are video-time.
    video: { src: 'BIO1.mp4', w: 216, h: 168, dur: 15.233, source: 'BIO1.mov',
      captions: [[0, 7, '(demo) BIO1.mov, 1998 footage'], [7, 15.2, '(demo) captions and beats use video time']] },
    alt: 'Original 1998 video clip, framed.',
  },
  {
    id: 'split', movie: 'BIO1', title: 'Split video step', heading: "video.layout: 'split'",
    // Built-in split layout: the clip left, the step's scene as a cued panel right
    // (stacked on phones). Draw the panel to fill its box.
    video: { src: 'BIO1.mp4', w: 216, h: 168, dur: 15.233, source: 'BIO1.mov', layout: 'split',
      captions: [[0, 7, '(demo) the clip on the left'], [7, 15.2, '(demo) a cued panel on the right']], beats: [[7, 'panel']] },
    scene: diagram({ viewBox: '0 0 480 480', labelScale: 'auto', draw: (h) => `<rect x="6" y="6" width="468" height="468" rx="22" fill="rgb(14 18 21 / .9)" stroke="rgb(255 255 255 / .1)"/>`
      + h.axes({ x: 70, y: 70, w: 360, h: 300, mid: true, xLabel: 'time', yLabel: 'voltage', html: true })
      + h.wave('sine', { x: 70, y: 70, w: 360, h: 300, cycles: 4, tone: 'cut', at: 'panel' }) }),
    alt: 'Original 1998 clip beside a panel with a sine wave that appears on cue.',
  },
  {
    id: 'diagram', movie: 'LEC4', title: 'Diagram + equation cards', heading: 'diagram() + equations()',
    clips: ['ohm2'],
    scene: equations({ over: circuitDiagram, place: 'right', items: [
      { k: "Ohm's law", f: '<i>I</i> = <i>V</i> / <i>R</i>', n: 'current = voltage / resistance', at: 'hl' },
    ] }),
    slide: [{ text: 'Slide line with a [[glossary link|current]], always visible.' }, { text: 'Revealed on beat "hl".', at: 'hl' }],
    alt: 'A circuit: voltage source, current path and resistive element.',
  },
  {
    id: 'waves', movie: 'LEC4', title: 'Waveform plotter', heading: 'svg.wave() on svg.axes()',
    clips: ['ohm1'], scene: waves,
    alt: 'Three waveforms: continuous sine, interrupted bursts and damped ringing bursts.',
  },
  {
    id: 'photo', movie: 'LEC4', title: 'Photo + callouts + key points', heading: 'photo() + bullets()',
    clips: ['ohm3'],
    scene: bullets({ place: 'left', title: 'Key points', items: [{ text: 'First point (beat one)', at: 'one' }, { text: 'Second point (beat two)', at: 'two' }],
      over: photo({ src: 'img/esu_unit.jpg', motion: 'push', focus: [60, 50], dim: 0.15,
        labels: [{ x: 64, y: 40, text: 'callout at 64% / 40%', side: 'right', at: 'one two' }],
        boxes: [{ x: 56, y: 30, w: 14, h: 20, hl: 'two' }] }) }),
    alt: 'Photograph of an electrosurgical unit with a callout.',
  },
  {
    id: 'figure', movie: 'QUIZ', title: 'Original 1998 figure', heading: 'figure()',
    scene: figure({ img: '25f0b64411a4c7e6.png', w: 240, h: 161, alt: 'Assorted dispersive electrode pads (1998 photo).', caption: 'Original 1998 photograph' }),
    alt: 'Original 1998 photograph of dispersive electrode pads.',
  },
  {
    id: 'sprites', movie: 'LEC20', title: 'Sprite sequence', heading: 'sprites()',
    clips: ['ohm1'],
    scene: sprites({ frames: ['580635c2e7ccb442.png', '40c4bfa43e2f8c6f.png', '461c7e57b06397f0.png', '1c7b3cfe3a379762.png', '9405a3287cc1456c.png', 'e55868b404b9d26a.png', '8bc1002ce07f910e.png'], w: 183, h: 120, fps: 4, alt: 'Original frame animation.' }),
    alt: 'Original 1998 frame animation.',
  },
  {
    id: 'sliders', movie: 'LEC5', title: 'Interactive sliders (self-paced)', heading: 'interactive()',
    // Silent, self-paced step: no clips, no video. The learner presses Next.
    scene: interactive({
      controls: [{ id: 'v', label: 'Voltage', min: 0, max: 10, value: 5, unit: 'V' }, { id: 'r', label: 'Resistance', min: 1, max: 10, value: 5, unit: 'Ω' }],
      readout: ({ v, r }) => `Current ${(v / r).toFixed(2)} A`,
      draw: ({ v, r }, h) => h.wire('M220 120 H740 V340 H220 Z') + h.flow('M220 120 H740 V340 H220 Z', { speed: Math.max(0.15, 2.2 - (v / r) * 0.9) })
        + h.component('source', 220, 230, { label: `${v} V` }) + h.component('resistor', 740, 230, { rotate: 90, label: `${r} Ω` }),
    }),
    alt: 'Interactive circuit: voltage and resistance sliders change the current.',
  },
  {
    id: 'compare', movie: 'LEC4', title: 'Side-by-side + choice question', heading: 'compare() + question',
    clips: ['ohm2'],
    scene: compare({ left: { title: 'Lecture hall (image)', img: 'img/area_lecture.jpg' }, right: { title: 'A diagram (scene)', scene: circuitDiagram } }),
    question: { type: 'choice', prompt: 'Which is the voltage source? (demo)', options: [{ key: 'a', text: 'The resistor', wrong: 'That limits current.' }, { key: 'b', text: 'The generator' }], answer: 'b', correctText: 'Yes: the generator.', explanation: 'Explanation text from the original, if any.' },
    alt: 'Two panels side by side.',
  },
  {
    id: 'match', movie: 'LEC4', title: 'Match question', heading: 'question type "match"',
    scene: custom({ mount(el) { el.innerHTML = '<p style="position:absolute;inset:40% 10%;text-align:center;color:#aab7bc">custom({ mount, update, destroy }) escape hatch</p>'; } }),
    question: { type: 'match', prompt: 'Match the parts (demo).', items: [{ id: 'heart', label: 'Heart' }, { id: 'veins', label: 'Veins' }], targets: [{ id: 'src', label: 'Voltage source' }, { id: 'wire', label: 'Wires' }], answer: { src: 'heart', wire: 'veins' } },
    alt: 'Custom scene.',
  },
  {
    id: 'explore', movie: 'LEC4', title: 'Explore hotspots', heading: 'question type "explore"',
    scene: layers(photo({ src: 'img/esu_unit.jpg', motion: 'none' }), circuitDiagram),
    question: { type: 'explore', prompt: 'Select each highlighted area (demo).', hotspots: [
      { key: 'l', label: 'Left area', info: 'Info revealed for the left area.', x: 10, y: 30, w: 25, h: 40 },
      { key: 'r', label: 'Right area', info: 'Info revealed for the right area.', x: 65, y: 30, w: 25, h: 40 },
    ] },
    alt: 'Photo with two explorable areas.',
  },
];

export default {
  id: '_toolkit',
  title: 'Scene toolkit (demo)',
  cover: 'img/lesson_cover.jpg',
  movies: ['BIO1', 'LEC4', 'LEC5', 'LEC20', 'QUIZ'],
  sourceNote: 'Developer demo of lib/scenes.js. Not course content.',
  glossary,
  clips,
  steps,
};

void svg; // (svg helpers are also importable directly for custom scenes)
