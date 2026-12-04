// "Demonstrations" (catalog id hall.nerve.demos): lesson module for
// #/lesson/demonstrations. Contract: AUTHORING.md.
//
// Source: 1998 Director movies LEC41 and LEC42.
//   LEC41  "Operating Frequency of Electrosurgery": the unit/cables/figure
//          picture with the PANFLOW current animation, narration 26-1, and the
//          text "ESU frequency = 300 000 - 1 000 000 Hz / neuromuscular
//          stimulation < 10 000 Hz", "The IEC 601 standard states the minimum
//          frequency must be 300 000 Hz" and two dash lines; "frequency" linked
//          (F1). Redrawn as a frequency scale marking those values (only the
//          original's numbers are labelled).
//   LEC42  frame 5: the still "peter" (a 1998 photograph from the
//          demonstration) while narration "Demo" plays (WAIT for sound 1); then
//          HALL2.mov, the demonstration itself. Text "Electrosurgery and the
//          human nervous system" and "A large area of electrical contact is used
//          to lower the current density, avoiding a burn." ("current density"
//          linked, C8). Two steps here: the narrated photograph, then the video.
// Captions: whisper (small.en) word timings, proofread ("disbursive" ->
// "dispersive"). Clip-local / video seconds.

import { custom } from '../../lib/scenes.js';
import { esc } from '../../lib/util.js';
import { figureSvg } from './nervous-system.js';

const clips = {
  c26_1: { snd: '4a2186021bc40886.wav', dur: 22.895, movie: 'LEC41', label: '26-1',
    cues: [
      [0.46, 3.55, 'Electrosurgery uses currents at frequencies'],
      [3.6, 5.95, 'that are typically between 300,000 and 1,000,000 hertz,'],
      [6.13, 9.4, 'well above the threshold of 10,000 hertz.'],
      [10.0, 13.2, 'Patients feel no sensation and have no side effects'],
      [13.28, 15.95, 'from this amount of electric current passing through them.'],
      [17.0, 17.9, 'They are anesthetized, of course,'],
      [17.93, 21.7, 'because of the thermal effects of this amount of current at high density.'],
    ],
    beats: [[0.46, 'scale'], [3.6, 'esu'], [6.94, 'stim'], [10.0, 'nosens'], [17.93, 'thermal']] },
  demo: { snd: 'a5ae4b0f0536a64f.wav', dur: 22.756, movie: 'LEC42', label: 'Demo',
    cues: [
      [0.12, 5.9, 'Shown here is a demonstration of electrosurgical current passing uneventfully through a conscious individual.'],
      [6.88, 12.5, 'Our subject is careful to maintain a large area of electrical contact with their skin to avoid a burn.'],
      [12.66, 16.8, 'He also has a low power setting on the unit to avoid any surprises.'],
      [18.16, 22.2, 'These two precautions keep the current density low at all points in the circuit.'],
    ],
    beats: [[8.68, 'area'], [13.48, 'low'], [19.23, 'both']] },
};

const glossary = {
  frequency: { code: 'F1' },
  currentDensity: { code: 'C8' },
};

/* ------------------------------------------------------------ LEC41 frequency scale */
// Log scale (Hz): x = X0 + (log10(f) - L0) * DEC; drawn from 10^2.3 to 10^6.6.
const X0 = 90, X1 = 900, L0 = 2.3, L1 = 6.6, DEC = (X1 - X0) / (L1 - L0);
const fx = (f) => +(X0 + (Math.log10(f) - L0) * DEC).toFixed(1);
function scaleScene() {
  return custom({
    mount(el) {
      el.classList.add('dm-scale');
      const ticks = [];
      for (let d = 2; d <= 6; d++) for (let k = 1; k < 10; k++) { const f = k * 10 ** d; const x = fx(f); if (x < X0 || x > X1) continue; ticks.push(`<path d="M${x} 330 v${k === 1 ? 14 : 7}"/>`); }
      el.innerHTML = `${figureSvg(`
        <g class="dm-axis" data-at="scale esu stim nosens thermal"><path class="dm-axis__line" d="M${X0} 330 H${X1 + 10}"/>${ticks.join('')}<text x="${X1 + 14}" y="336">Hz</text></g>
        <g class="dm-band dm-band--stim" data-at="stim nosens thermal">
          <rect x="${X0}" y="250" width="${fx(1e4) - X0}" height="64" rx="10"/>
          <text x="${(X0 + fx(1e4)) / 2}" y="289" text-anchor="middle">neuromuscular stimulation</text>
        </g>
        <g class="dm-mark" data-at="stim nosens thermal"><path d="M${fx(1e4)} 236 V350"/><text x="${fx(1e4)}" y="374" text-anchor="middle">10 000</text></g>
        <g class="dm-band dm-band--esu" data-at="esu stim nosens thermal">
          <rect x="${fx(3e5)}" y="160" width="${fx(1e6) - fx(3e5)}" height="154" rx="10"/>
          <text x="${(fx(3e5) + fx(1e6)) / 2}" y="196" text-anchor="middle">ESU</text>
        </g>
        <g class="dm-mark dm-mark--esu" data-at="esu stim nosens thermal"><path d="M${fx(3e5)} 150 V350 M${fx(1e6)} 150 V350"/><text x="${fx(3e5)}" y="374" text-anchor="middle">300 000</text><text x="${fx(1e6)}" y="396" text-anchor="middle">1 000 000</text></g>
        <g class="dm-iec" data-at="esu stim nosens thermal"><path d="M${fx(3e5)} 150 L${fx(3e5) - 40} 122 H${fx(3e5) - 70}"/><text x="${fx(3e5) - 76}" y="128" text-anchor="end">IEC 601 minimum</text></g>
`, { cls: 'dm-svg' })}
        <ul class="dm-notes" role="list"><li data-at="nosens thermal">no sensation or side effects due to electrical current</li><li data-at="thermal">thermal effects of electric current produce cutting and coagulation</li></ul>`;
    },
  });
}

/* ------------------------------------------------------------ LEC42 photo */
const PETER = { img: 'e1db369af5954686.png', w: 241, h: 181 };
function demoScene() {
  return custom({
    assets: [PETER.img],
    mount(el, api) {
      el.classList.add('dm-demo');
      el.innerHTML = `<figure class="dm-photo"><img src="${esc(api.asset(PETER.img))}" width="${PETER.w}" height="${PETER.h}" alt="A man in surgical scrubs demonstrating, arms outstretched, in front of a curtain (1998 photograph)." decoding="async"><figcaption>Original 1998 photograph</figcaption></figure>
        <ul class="dm-points" role="list"><li data-at="area both">large area of electrical contact</li><li data-at="low both">low power setting</li><li class="dm-points__sum" data-at="both">current density low at all points in the circuit</li></ul>`;
    },
  });
}

export default {
  id: 'demonstrations',
  progressId: 'hall.nerve.demos',
  css: new URL('./demonstrations.css', import.meta.url).href,
  sourceNote: 'Narration, photograph, video and on-screen text from the 1998 disc (LEC41, LEC42). Captions transcribed from the original audio.',
  glossary,
  clips,
  steps: [
    {
      id: 'frequency', movie: 'LEC41', title: 'Operating frequency of electrosurgery', heading: 'Operating Frequency of Electrosurgery',
      clips: ['c26_1'], scene: scaleScene(),
      slide: [
        { text: 'ESU [[frequency|frequency]] = 300 000 - 1 000 000 Hz', formula: true },
        { text: 'neuromuscular stimulation < 10 000 Hz', formula: true },
        { text: 'The IEC 601 standard states the minimum frequency must be 300 000 Hz' },
        { text: '- no sensation or side effects due to electrical current.', at: 'nosens thermal' },
        { text: '- thermal effects of electric current produce cutting and coagulation.', at: 'thermal' },
      ],
      alt: 'A logarithmic frequency scale in hertz. The neuromuscular stimulation band runs up to 10,000 hertz; the electrosurgical unit band runs from 300,000 to 1,000,000 hertz, with 300,000 hertz marked as the IEC 601 minimum. Notes: no sensation or side effects due to electrical current; thermal effects of electric current produce cutting and coagulation.',
    },
    {
      id: 'demo', movie: 'LEC42', title: 'The demonstration', heading: 'Electrosurgery and the human nervous system',
      clips: ['demo'], scene: demoScene(),
      slide: [{ text: 'A large area of electrical contact is used to lower the [[current density|currentDensity]], avoiding a burn.' }],
      alt: 'Original 1998 photograph of the demonstrator, a man in scrubs in front of a curtain. The two precautions named in the narration appear beside it: a large area of electrical contact and a low power setting, keeping the current density low at all points in the circuit.',
    },
    {
      id: 'video', movie: 'LEC42', title: 'Current through a conscious subject (video)', heading: 'Electrosurgery and the human nervous system',
      video: { src: 'HALL2.mp4', w: 240, h: 180, dur: 48.5, source: 'HALL2.mov',
        captions: [
          [2.4, 7.3, 'In this demonstration, electrosurgical current will be passed through a conscious individual'],
          [7.5, 9.96, 'to note the effect on the human nervous system.'],
          [10.26, 15.3, 'First, a dispersive electrode is placed firmly and evenly on one hand.'],
          [15.98, 19.3, 'Then, a cutting surface is placed on the other.'],
          [19.54, 22.0, 'This will act as the tissue to be cut.'],
          [22.18, 25.6, 'The subject is now prepared to act as a path for electrosurgical current,'],
          [25.73, 29.4, 'from the scalpel through to the dispersive electrode.'],
          [29.58, 31.4, 'The unit is then activated.'],
          [31.9, 35.7, 'High frequency current is now passing from the scalpel through the subject'],
          [35.82, 39.3, 'and returning to the unit from the dispersive electrode.'],
          [39.4, 42.9, 'The current density is only high enough to burn at the scalpel tip.'],
          [43.08, 48.2, 'As can be seen, the individual feels no neuromuscular sensation from the effects of the high frequency current.'],
        ] },
      slide: [{ text: 'A large area of electrical contact is used to lower the [[current density|currentDensity]], avoiding a burn.' }],
      alt: 'Original 1998 video: a dispersive electrode is placed on one hand of a conscious volunteer and a cutting surface on the other; the unit is activated and the scalpel cuts at the surface while the volunteer feels no neuromuscular sensation.',
    },
  ],
};
