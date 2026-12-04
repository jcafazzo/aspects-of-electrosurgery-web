// "The electric circuit" (catalog hall.circuit.intro, module intro of "The
// Electric Circuit in Electrosurgery"): lesson module for #/lesson/electric-circuit.
// Contract: ../../AUTHORING.md. Drawings: ./electric-circuit.parts.js, styles
// ./electric-circuit.css (shared by the four lessons of this module, same visual
// language as ./circuit.js).
//
// Source: 1998 movies LEC1 LEC2 LEC3 (NEXT order).
//   LEC1  narrated build-up of the three components (9-1, 9-2, 9-3, 9-4, 10-1),
//         auto-advances to LEC2.
//   LEC2  no narration: "Click the switch to close the circuit and to continue".
//         Clicking the switch (sprite 18, script 42 -> frame 9) closes it: the
//         current animates (Flow1-5) to the CIRC_SUS.WAV hum and text #74 appears;
//         clicking it again (script 73) plays CIRC_OFF.WAV and reopens it.
//         Reproduced as a self-paced step with an on-stage switch <button>
//         (toggle, both original sounds). NEXT was always available in 1998.
//   LEC3  "All three of these elements are required for a complete electrical
//         circuit." (11-1), NEXT -> LEC4 (sets gelecir = 2).
// Narration = the original WAV clips; captions transcribed locally (whisper
// small.en, word timestamps) and proofread against the on-screen text.
// On-screen text verbatim from the richtext members. Glossary links: LEC2
// (V1 voltage, C7 current, C4 circuits) and LEC3 (C4 circuit), as in 1998.

import { diagram, custom } from '../../lib/scenes.js';
import { defs, circuit, knifeSwitch, LOOP, lifecycle } from './electric-circuit.parts.js';

const CSS = new URL('./electric-circuit.css', import.meta.url).href;
const SND_HUM = '84d0ef5e0fa07d46.wav';   // CIRC_SUS.WAV (LEC2 #40), looped while the circuit is closed
const SND_OFF = 'c6552e983c4bfe25.wav';   // CIRC_OFF.WAV (LEC2 #38), played when the switch is opened

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  c9_1: c('2cfdde562df48199.wav', 4.133, 'LEC1', '9-1', [
    [0.06, 3.95, 'All electrical circuits fundamentally have three components.'],
  ], [[0.06, 'all']]),
  c9_2: c('9463fa68add28e0a.wav', 1.289, 'LEC1', '9-2', [
    [0.04, 1.25, 'A voltage source,'],
  ], [[0.08, 'src'], [0.08, 'hsrc', 1.28]]),
  c9_3: c('21a138092c298924.wav', 1.115, 'LEC1', '9-3', [
    [0.03, 1.08, 'a resistive element,'],
  ], [[0.05, 'res'], [0.05, 'hres', 1.11]]),
  c9_4: c('bc03d4a71a485e80.wav', 1.8, 'LEC1', '9-4', [
    [0.04, 1.76, 'and a path for the current to flow.'],
  ], [[0.26, 'path'], [0.26, 'hpath', 1.8]]),
  c10_1: c('f80a3d0f2d78134b.wav', 4.783, 'LEC1', '10-1', [
    [0.03, 2.55, 'A complete circuit is always enclosed.'],
    [2.74, 4.75, 'A complete return path is necessary.'],
  ], [[0.77, 'loop', 2.7], [3.31, 'ret']]),
  c11_1: c('5c65863ba48c0830.wav', 5.41, 'LEC3', '11-1', [
    [0.03, 3.95, 'Remove any of these elements, and the circuit is broken.'],
    [4.08, 5.4, 'The current will stop flowing.'],
  ], [[0, 'flow', 3.52], [0.52, 'any', 2.7], [2.77, 'broken'], [4.33, 'stop']]),
};

// Glossary entries verbatim from the 1998 TERMS movie (codes = TERMS frame labels).
const glossary = {
  circuit: { code: 'C4' },
  voltage: { code: 'V1' },
  current: { code: 'C7' },
};

/* ------------------------------------------------------------------ drawings */
const GAP = [440, 520];   // the switch sits in the top conductor (as in the 1998 drawing)
// Labels and the etymology note (verbatim from the LEC1-3 background art).
const labels = (o = {}) => `
  <text class="ec-lab" x="152" y="252" text-anchor="end"${o.src ? ` data-at="${o.src}"` : ''} data-hl="hsrc any">voltage</text>
  <text class="ec-lab" x="152" y="282" text-anchor="end"${o.src ? ` data-at="${o.src}"` : ''} data-hl="hsrc any">source</text>
  <text class="ec-lab" x="806" y="252"${o.res ? ` data-at="${o.res}"` : ''} data-hl="hres any">resistive</text>
  <text class="ec-lab" x="806" y="282"${o.res ? ` data-at="${o.res}"` : ''} data-hl="hres any">element</text>
  <text class="ec-lab" x="480" y="452" text-anchor="middle"${o.path ? ` data-at="${o.path}"` : ''} data-hl="hpath any ret">current path</text>
  <text class="ec-lab ec-lab--note" x="935" y="44" text-anchor="end"><tspan class="ec-k">circuit:</tspan> from Latin <tspan class="ec-em">circuitus</tspan>, going around</text>`;

// LEC1: the three components appear as they are named; the closed loop and the
// return conductor light on "enclosed" / "return path". The switch is open.
const componentsScene = () => diagram({
  defs: defs('ec1'),
  draw: () => `
    ${circuit('ec1', { gap: GAP, flow: false, srcAt: 'src', resAt: 'res', pathAt: 'path', pathHl: 'loop hpath', srcHl: 'hsrc', resHl: 'hres' })}
    <path class="ec-wire ec-wire--core ec-retglow" d="${LOOP.bottom}" data-hl="ret"/>
    <g data-at="path">${knifeSwitch(GAP[0], GAP[1], 112)}</g>
    ${labels({ src: 'src', res: 'res', path: 'path' })}`,
});

// LEC2: the switch interaction (custom scene: an accessible toggle button on the stage).
function switchScene() {
  const life = lifecycle();
  return custom({
    assets: [SND_HUM, SND_OFF],
    mount(host, api) {
      const me = life.add(host);
      let hum = null, closed = false;
      const stopHum = () => { if (hum) { hum.pause(); hum = null; } };
      me.cleanup.push(stopHum);
      host.classList.add('ec-html');
      host.innerHTML = `
        <svg class="ec-svg" viewBox="0 0 960 540" aria-hidden="true" focusable="false"><defs>${defs('ec2')}</defs>
          ${circuit('ec2', { gap: GAP, flowCls: 'ec-flow-closed' })}
          ${knifeSwitch(GAP[0], GAP[1], 112)}
          <path class="ec-arrow" style="--nx:8px;--ny:0" d="M392 100 l22 12 l-22 12 z"/>
          <path class="ec-arrow" style="--nx:-8px;--ny:0" d="M568 100 l-22 12 l22 12 z"/>
          <path class="ec-arrow" style="--nx:0;--ny:8px" d="M468 40 l12 22 l12 -22 z"/>
          ${labels()}
        </svg>
        <p class="ec-prompt" aria-hidden="true">Click the switch to close<br>the circuit and to continue</p>
        <button type="button" class="ec-swbtn" aria-pressed="false" aria-label="Switch: open. Click to close the circuit."></button>`;
      const btn = host.querySelector('.ec-swbtn');
      const line = () => document.querySelector('[data-k="slide"] [data-at="closed"]');
      btn.addEventListener('click', () => {
        closed = !closed;
        host.classList.toggle('ec-closed', closed);
        btn.setAttribute('aria-pressed', String(closed));
        btn.setAttribute('aria-label', closed ? 'Switch: closed. Click to open the circuit.' : 'Switch: open. Click to close the circuit.');
        line()?.classList.toggle('is-shown', closed);
        stopHum();
        if (closed) { hum = new Audio(api.asset(SND_HUM)); hum.loop = true; hum.volume = 0.45; hum.play().catch(() => {}); }
        else { const off = new Audio(api.asset(SND_OFF)); off.volume = 0.45; off.play().catch(() => {}); }
      });
    },
    destroy() { life.destroy(); },
  });
}

// LEC3: the closed circuit runs; "remove any of these elements" lights all three,
// the resistive element is lifted out ("the circuit is broken"), the dots stop.
const completeScene = () => diagram({
  defs: defs('ec3'),
  draw: () => `
    ${circuit('ec3', { flowCls: 'ec-dots--l3', srcHl: 'any', resHl: 'any', resCls: 'ec-lift', pathHl: 'any' })}
    ${knifeSwitch(GAP[0], GAP[1], 112, { cls: 'ec-switch--closed' })}
    ${labels()}`,
});

const steps = [
  {
    id: 'components', movie: 'LEC1', title: 'Three components',
    heading: 'The Electric Circuit in Electrosurgery',
    clips: ['c9_1', 'c9_2', 'c9_3', 'c9_4', 'c10_1'],
    scene: componentsScene(),
    slide: [
      { text: 'All electrical circuits fundamentally have three components.' },
      { text: 'voltage source,', at: 'src' },
      { text: 'resistive element,', at: 'res' },
      { text: 'and a current path.', at: 'path' },
    ],
    alt: 'A simple electric circuit is built up piece by piece: a glass voltage source with a sine wave on the left, a banded resistive element on the right, and the conductors of the current path joining them, with an open switch in the top conductor. The whole closed loop and then the return conductor are highlighted.',
  },
  {
    id: 'switch', movie: 'LEC2', title: 'Close the circuit',
    heading: 'The Electric Circuit in Electrosurgery',
    // Silent, self-paced (LEC2 has no narration): the switch is a button on the stage.
    scene: switchScene(),
    slide: [
      { text: 'All electrical [[circuits|circuit]] fundamentally have three components.' },
      { text: '[[voltage|voltage]] source, resistive element, and a [[current|current]] path.' },
      { text: 'The voltage source is now driving electrons through the circuit. The flow of electrons over time is known as current. The resistor is limiting the amount of current that flows.', at: 'closed' },
    ],
    alt: 'The circuit with its switch open and arrows pointing at the switch. Selecting the switch closes it: current dots flow around the loop from the voltage source through the resistive element, with the original hum. Selecting it again opens the circuit.',
  },
  {
    id: 'complete', movie: 'LEC3', title: 'A complete circuit',
    heading: 'The Electric Circuit in Electrosurgery',
    clips: ['c11_1'],
    scene: completeScene(),
    slide: [
      { text: 'All three of these elements are required for a complete electrical [[circuit|circuit]].' },
    ],
    alt: 'The closed circuit carries current. All three elements are highlighted, then the resistive element is lifted out of the loop, the circuit is broken and the current stops flowing.',
  },
];

export default {
  id: 'electric-circuit',
  progressId: 'hall.circuit.intro',
  css: CSS,
  sourceNote: 'Narration and on-screen text from the 1998 disc (LEC1–LEC3). Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
