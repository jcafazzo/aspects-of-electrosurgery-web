// "Ohm's law" (catalog hall.circuit.ohms): lesson module for #/lesson/ohms.
// Contract: ../../AUTHORING.md. Drawings: ./electric-circuit.parts.js, styles
// ./electric-circuit.css (shared by the four lessons of the module).
//
// Source: 1998 movies LEC4 LEC5 LECB LEC7 (NEXT order; LEC6 is an unreachable
// older draft and is not authored, see content/SOURCES.md).
//   LEC4  "Ohm's Law": I = V / R and the I/V/R legend appear after 12-1; 12-2;
//         the line "- the amount of current increases as voltage increases."
//         appears with 12-3. Pass-through: auto "go next" to LEC5.
//   LEC5  voltage slider + ammeter (12-3b). Answer logic from LEC5 Lingo
//         (`on convert` / `on meter`): the knob's vertical position (vPos,
//         grid 136-212 px) is mapped to the ammeter reading by a fixed table
//         (0.0 below the bottom 11 px, then 1.5 ... 9.9 A); the CIRCUIT film
//         loop (moving current) is shown only above 0, and its tempo and the
//         CIRC_SUS.WAV hum volume rise with the reading (both tables below).
//   LECB  entered at frame 28 ("resistance"): 12-4, then both sliders (frames
//         32-34). Answer logic from LECB Lingo (member 3 `on idle`):
//         voltage = (208 - knobV)/72 * 10000, resistance = (248 - knobR)/72 *
//         5000 + 100, current = voltage / resistance, capped at 9.9 and shown
//         with one decimal (start: 1.7, the original field value); flow hidden
//         below 0.1; tempo (16-6)*(current/10)+4; hum volume current/10.
//         Rolling over a slider lit V (or R) in the equation (sprites 38/39).
//   LEC7  "Can you think of another physical system similar to this one?" (13-1),
//         NEXT -> LEC8 (sets gohms = 2: topic complete).
// The 1998 slider screens simply waited for NEXT: those steps are `hold: true`
// (no auto-advance after the narration); the original on-screen instruction
// heads their slide text.
// Narration = original WAVs; captions transcribed locally (whisper small.en,
// word timestamps) and proofread against the on-screen text. Glossary links as
// in 1998: LEC5 linked "current" (C7).

import { diagram, custom } from '../../lib/scenes.js';
import { defs, circuit, ammeter, lifecycle } from './electric-circuit.parts.js';

const CSS = new URL('./electric-circuit.css', import.meta.url).href;
const SND_HUM = '84d0ef5e0fa07d46.wav';   // CIRC_SUS.WAV (LEC5 #46 / LECB #37)

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  c12_1: c('6ef6c947a48d3b8b.wav', 3.506, 'LEC4', '12-1', [
    [0.04, 3.4, 'The law that governs the flow of current is a simple one.'],
  ], [[2.55, 'law']]),
  c12_2: c('cfc91c0a50d0e824.wav', 2.415, 'LEC4', '12-2', [
    [0.0, 2.38, 'What does this equation tell us about current?'],
  ], [[0, 'law'], [0.73, 'eq', 1.9], [1.95, 'hi', 2.4]]),
  c12_3: c('aa69547eead43f08.wav', 3.576, 'LEC4', '12-3', [
    [0.03, 3.5, 'The amount of current increases as voltage increases.'],
  ], [[0, 'law'], [0, 'more'], [0.85, 'ui'], [0.85, 'hi', 2.2], [1.39, 'run'], [2.25, 'uv'], [2.25, 'hv']]),
  c12_3b: c('0237feddc47e3e42.wav', 5.433, 'LEC5', '12-3b', [
    [0.22, 2.55, 'Adjust the voltage and observe its effect'],
    [2.61, 5.3, 'on the amount of current, displayed by the ammeter.'],
  ], [[0.71, 'hv', 1.45], [4.53, 'ham']]),
  c12_4: c('dc6da3f76a94e5cd.wav', 4.017, 'LECB', '12-4', [
    [0.02, 3.95, 'The amount of current decreases as resistance increases.'],
  ], [[0.84, 'hi', 1.38], [2.25, 'hr']]),
  c13_1: c('982c7b7fffb8b24d.wav', 6.269, 'LEC7', '13-1', [
    [0.07, 2.3, 'If you have trouble visualizing this,'],
    [2.32, 6.2, 'there is a familiar analogy to better understand this electrical principle.'],
  ], [[2.97, 'analogy']]),
};

// Glossary entry verbatim from the 1998 TERMS movie (C7).
const glossary = {
  current: { code: 'C7' },
};

/* ------------------------------------------------------------------ drawing */
const METER = { x: 480, y: 112 };
// Equation I = V / R (1998: "I =" and "V / R" text members) and the legend.
const formula = (o = {}) => `
  <g class="ec-formula"${o.at ? ` data-at="${o.at}"` : ''}>
    <rect class="ec-ring" x="404" y="196" width="196" height="160" rx="24" data-hl="eq"/>
    <text x="436" y="296" text-anchor="middle"><tspan class="ec-f" data-hl="hi" data-f="i">I</tspan></text>
    <text x="478" y="296" text-anchor="middle">=</text>
    <text x="548" y="256" text-anchor="middle"><tspan class="ec-f" data-hl="hv" data-f="v">V</tspan></text>
    <path class="ec-bar" d="M512 276 H584"/>
    <text x="548" y="340" text-anchor="middle"><tspan class="ec-f" data-hl="hr" data-f="r">R</tspan></text>
  </g>
  <text class="ec-up" x="414" y="296" text-anchor="end" data-at="ui">↑</text>
  <text class="ec-up" x="588" y="244" data-at="uv">↑</text>`;
const legend = (at) => `<g${at ? ` data-at="${at}"` : ''}>
  <text class="ec-legend" x="930" y="44" text-anchor="end">I - current</text>
  <text class="ec-legend" x="930" y="72" text-anchor="end">V - voltage</text>
  <text class="ec-legend" x="930" y="100" text-anchor="end">R - resistance</text></g>`;
const labels = `
  <text class="ec-lab ec-lab--sm" x="140" y="252" text-anchor="end">voltage</text>
  <text class="ec-lab ec-lab--sm" x="140" y="282" text-anchor="end">source</text>
  <text class="ec-lab ec-lab--sm" x="820" y="252">resistive</text>
  <text class="ec-lab ec-lab--sm" x="820" y="282">element</text>
  <text class="ec-lab ec-lab--sm" x="480" y="452" text-anchor="middle">current path</text>`;
const needle = (svgEl, amps) => { const n = svgEl?.querySelector('.ec-needle'); if (n) n.style.transform = `rotate(${-60 + Math.max(0, Math.min(10, amps)) * 12}deg)`; };

// LEC4: the equation appears; on "current increases as voltage increases" the
// current starts to flow and the ammeter needle rises (no value is given).
const lawScene = () => diagram({
  defs: defs('oh1'),
  draw: () => `
    ${circuit('oh1', { flowCls: 'ec-oh-run' })}
    ${ammeter('oh1', METER.x, METER.y, { cls: 'ec-oh-meter' })}
    ${formula({ at: 'law' })}${legend('law')}${labels}`,
});

/* ------------------------------------------------------------------ slider steps */
// LEC5 `on convert`: knob vPos -> ammeter reading (strictly-less-than thresholds,
// evaluated in order; 200 < vPos <= 201 keeps the previous reading).
const LEC5_TABLE = [[200, 1.5], [195, 2.5], [190, 3.0], [185, 3.5], [180, 4.5], [175, 5.0], [170, 6.0], [160, 7.5], [155, 8.0], [150, 9.0], [140, 9.9]];
// LEC5 `on meter`: reading -> film-loop tempo (fps) and hum volume (0-255).
const LEC5_METER = { 0: [7, 0], 1.5: [10, 140], 2.5: [13, 180], 3: [13, 215], 3.5: [14, 220], 4.5: [15, 225], 5: [15, 230], 6: [18, 235], 7.5: [20, 240], 8: [23, 240], 9: [25, 240], 9.9: [30, 255] };
function lec5Reading(vPos, prev) {
  if (vPos > 201) return 0;
  if (vPos >= 200) return prev;   // the 1998 gap: neither branch fires
  let v = prev;
  for (const [lim, val] of LEC5_TABLE) if (vPos < lim) v = val;
  return v;
}

/**
 * The 1998 slider screens. mode 'v' = LEC5 (voltage only, table-driven);
 * mode 'vr' = LECB (voltage and resistance, I = V / R).
 */
function sliderScene(mode) {
  const p = mode === 'v' ? 'oh2' : 'oh3';
  const life = lifecycle();
  const slider = (id, label, x, val, max, f) => `
    <label class="ec-slider" style="left:${x}%;top:53%" data-f="${f}">
      <span>${label}</span>
      <input type="range" min="0" max="${max}" step="1" value="${val}" data-s="${id}" aria-valuetext="">
      <span class="ec-slider__inc" aria-hidden="true">↑ increasing</span>
    </label>`;
  return custom({
    assets: [SND_HUM],
    mount(host, api) {
      const me = life.add(host);
      let hum = null, reading = 0;
      // knob travel in px, as in 1998: LEC5 grid 136..212 (h = 212 - vPos);
      // LECB constraint lines 72 px (u = 208 - knobV, w = 248 - knobR).
      const st = mode === 'v' ? { h: 4 } : { u: 3, w: 2 };
      me.cleanup.push(() => { if (hum) { hum.pause(); hum = null; } });
      const root = host;
      let svgEl = null;
      const compute = () => {
        if (mode === 'v') {
          reading = lec5Reading(212 - st.h, reading);
          const [fps, vol] = LEC5_METER[reading];
          return { amps: reading, text: reading.toFixed(1), flow: reading > 0, fps, vol: vol / 255 };
        }
        const voltage = (st.u / 72) * 10000;
        const resistance = (st.w / 72) * 5000 + 100;
        let current = Math.min(9.9, voltage / resistance);
        current = Math.round(current * 10) / 10;           // floatPrecision = 1
        return { amps: current, text: current.toFixed(1), flow: current >= 0.1, fps: 10 * (current / 10) + 4, vol: current >= 0.1 ? (current / 10 * 255 + 1) / 255 : 0 };
      };
      const paint = () => {
        const r = compute();
        needle(svgEl, r.amps);
        root.querySelector('[data-read]').textContent = `${r.text} A`;
        const d = root.querySelector('.ec-oh-live');
        d.style.opacity = r.flow ? '1' : '0';
        d.style.setProperty('--ec-dur', `${(11 / r.fps).toFixed(2)}s`);
        if (hum) hum.volume = Math.min(1, r.vol) * 0.45;
        return r;
      };
      host.classList.add('ec-html');
      host.innerHTML = `
        <svg class="ec-svg" viewBox="0 0 960 540" aria-hidden="true" focusable="false"><defs>${defs(p)}</defs>
          ${circuit(p, { flowCls: 'ec-oh-live' })}
          ${ammeter(p, METER.x, METER.y, { ring: 'ham' })}
          ${formula()}${legend()}${labels}
        </svg>
        <span class="ec-read" data-read style="left:66%;top:16%" aria-live="polite"></span>
        ${slider('u', 'Voltage', 38, mode === 'v' ? st.h : st.u, mode === 'v' ? 76 : 71, 'v')}
        ${mode === 'vr' ? slider('w', 'Resistance', 65.5, st.w, 71, 'r') : ''}`;
      svgEl = host.querySelector('svg');
      paint();
      host.querySelectorAll('input[type=range]').forEach((inp) => {
        const f = inp.closest('[data-f]').dataset.f;
        const lit = (on) => svgEl.querySelector(`.ec-f[data-f="${f}"]`)?.classList.toggle('is-hover', on);
        ['pointerenter', 'focus'].forEach((e) => inp.addEventListener(e, () => lit(true)));
        ['pointerleave', 'blur'].forEach((e) => inp.addEventListener(e, () => lit(false)));
        inp.addEventListener('input', () => {
          const k = inp.dataset.s;
          if (mode === 'v') st.h = +inp.value; else st[k] = +inp.value;
          if (!hum && !api.reduced) { hum = new Audio(api.asset(SND_HUM)); hum.loop = true; hum.volume = 0; hum.play().catch(() => {}); }
          const r = paint();
          inp.setAttribute('aria-valuetext', `${inp.closest('label').querySelector('span').textContent} ${inp.value} of ${inp.max}; current ${r.text} amps`);
        });
      });
    },
    destroy() { life.destroy(); },
  });
}

// LEC7: the circuit with ammeter and legend; on "familiar analogy" the
// conductors take on the red of the vessels in the next topic.
const similarScene = () => diagram({
  defs: defs('oh4'),
  draw: () => `
    ${circuit('oh4', { flowCls: 'ec-oh-slow' })}
    ${ammeter('oh4', METER.x, METER.y, { cls: 'ec-oh-meter4' })}
    ${legend()}${labels}`,
});


const steps = [
  {
    id: 'law', movie: 'LEC4', title: "Ohm's law", heading: "Ohm's Law",
    clips: ['c12_1', 'c12_2', 'c12_3'],
    scene: lawScene(),
    slide: [{ text: '- the amount of current increases as voltage increases.', at: 'more' }],
    alt: "The circuit with an ammeter in the current path. Ohm's law appears in the middle, I equals V over R, with the legend I current, V voltage, R resistance. As the narration says current increases with voltage, arrows mark I and V rising, the current starts to flow and the ammeter needle rises.",
  },
  {
    id: 'voltage', movie: 'LEC5', title: 'Adjust the voltage', heading: "Ohm's Law",
    clips: ['c12_3b'],
    scene: sliderScene('v'),
    slide: [
      { text: 'Adjust the voltage and observe its effect on the amount of current, displayed by the ammeter.' },
      { text: '- the amount of [[current|current]] increases as voltage increases.' },
    ],
    hold: true,   // the 1998 slider screen waited for NEXT
    alt: 'Interactive circuit: a voltage slider beside the voltage source. Raising the voltage raises the ammeter reading, from 0.0 up to 9.9 amps, and the current flows faster around the loop; at the bottom of the slider no current flows.',
  },
  {
    id: 'resistance', movie: 'LECB', title: 'Adjust the resistance', heading: "Ohm's Law",
    clips: ['c12_4'],
    scene: sliderScene('vr'),
    slide: [
      { text: 'Now try adjusting the resistance ...' },
      { text: '- the amount of current increases as voltage increases.' },
      { text: '- the amount of current decreases as resistance increases.' },
    ],
    hold: true,   // the 1998 slider screen waited for NEXT
    alt: 'Interactive circuit with two sliders, voltage beside the source and resistance beside the resistive element. The ammeter shows current equals voltage divided by resistance: it rises with voltage and falls as resistance increases, starting at 1.7 amps.',
  },
  {
    id: 'similar', movie: 'LEC7', title: 'A similar system?', heading: "Ohm's Law",
    clips: ['c13_1'],
    scene: similarScene(),
    slide: [{ text: 'Can you think of another physical system similar to this one?' }],
    alt: 'The circuit with its ammeter and the I, V, R legend, current flowing. As the narration mentions a familiar analogy, the conductors glow red, like blood vessels.',
  },
];

export default {
  id: 'ohms',
  progressId: 'hall.circuit.ohms',
  css: CSS,
  sourceNote: 'Narration, on-screen text and slider logic from the 1998 disc (LEC4, LEC5, LECB, LEC7). Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
