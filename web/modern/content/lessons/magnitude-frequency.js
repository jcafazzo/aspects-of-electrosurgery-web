// "Current in terms of magnitude and frequency" (catalog id
// hall.nerve.frequency): lesson module for #/lesson/magnitude-frequency.
// Contract: AUTHORING.md.
//
// Source: 1998 Director movies LEC37-LEC40.
//   LEC37  unit + cables + figure (the PANFLOW current animation), narration
//          24-3a; "current" linked (C7).
//   LEC38  same picture; narration 24-3b asks "What is different about the
//          current in electrosurgery?" and 24-3c answers "It's all in the
//          waves ...". A rhetorical question: no answer buttons or answer logic
//          in the score/Lingo, so it is not a quiz here either. Links current
//          (C7), electrosurgery (E1).
//   LEC39  oscilloscope with a sine wave and five buttons (Lingo `buttons`):
//          magnitude up/down = wave bitmap height ±20 px (10..240), frequency
//          up/down = bitmap width -/+60 px (280..2500; narrower = more cycles),
//          reset = 140 x 800. Reproduced with the same steps and limits.
//          Narration 25-1, 25-2a, 25-2b (#44) and the second "25-2b" (#83).
//          Links sine wave (S2), waveform (W1).
//   LEC40  the figure holding two electrodes wired to the voltage source, and a
//          vertical frequency slider (knob sprite 12 constrained to a 65-pixel
//          track): frequency = (347 - knob locV) × 20000 / 73, shown in Hz;
//          below 10 000 Hz the movie looped frames 13-18, lighting the nerve
//          path hand -> forearm -> shoulder -> neck -> brain (Threshold2-4,
//          Stncontr). Reproduced with the same formula and threshold.
//          Narration 25-3, 25-4, 25-4b. Links frequency (F1), voltage (V1).
// Captions: whisper (small.en) word timings, proofread ("d'Arsonval" restored).
// Clip-local seconds. Text edit: "adverse effects.." -> "adverse effects."

import { custom } from '../../lib/scenes.js';
import { esuPatient, esuPatientDefs, bodyFigure, figureSvg } from './nervous-system.js';

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  c24_3a: c('ce8d8bfcfaef0141.wav', 7.157, 'LEC37', '24-3a', [
    [0.0, 3.4, 'In electrosurgery, however, several hundred milliamps of current'],
    [3.44, 7.1, 'passes through the body without any of these adverse effects.'],
  ], [[0, 'flow'], [2.25, 'ma']]),
  c24_3b: c('dd678a51fe72427d.wav', 2.866, 'LEC38', '24-3b', [
    [0.0, 2.85, 'What is different about the current in electrosurgery?'],
  ], [[0, 'flow']]),
  c24_3c: c('95ec3c3af1d17b0e.wav', 1.463, 'LEC38', '24-3c', [
    [0.01, 1.4, 'It’s all in the waves.'],
  ], [[0, 'flow'], [0.01, 'waves']]),
  c25_1: c('424286e51b0dc44b.wav', 6.734, 'LEC39', '25-1', [
    [0.04, 4.6, 'Electric current can be defined not only in terms of its magnitude in milliamps or amps,'],
    [5.2, 6.6, 'but also by its frequency.'],
  ], [[2.72, 'mag', 5.2], [5.93, 'freq']]),
  c25_2a: c('b274f77f52b66e21.wav', 10.17, 'LEC39', '25-2a', [
    [0.06, 3.9, 'Alternating current varies its magnitude over time.'],
    [4.28, 7.2, 'The current from a wall outlet oscillates'],
    [6.84, 9.9, '50 or 60 times a second in a sine wave pattern.'],
  ], [[1.42, 'vary'], [8.82, 'sine']]),
  c25_2b: c('ad1ee781c1b5ec63.wav', 11.169, 'LEC39', '25-2b', [
    [0.0, 4.9, 'Alternating current is then always defined in terms of a magnitude and a frequency,'],
    [5.0, 10.56, 'such as 10 amps at 60 hertz, hertz being the unit for oscillations per second.'],
  ], [[0, 'defined'], [2.68, 'mag', 3.78], [3.84, 'freq', 5.0]]),
  c25_2c: c('4b3948e29a8f3573.wav', 10.31, 'LEC39', '25-2b (#83)', [
    [0.25, 3.3, 'The waveform pictured above is known as a sine wave.'],
    [4.0, 10.1, 'Try adjusting the parameters of magnitude and frequency and observe the effect on this waveform.'],
  ], [[0, 'defined'], [0.25, 'sinetext'], [4.0, 'try']]),
  c25_3: c('9ff57aaf784d795c.wav', 6.365, 'LEC40', '25-3', [
    [0.0, 3.0, 'The interest in alternating current lies in the fact'],
    [3.09, 6.3, 'that the human nervous system is frequency sensitive to current.'],
  ], [[4.57, 'sens']]),
  c25_4: c('90b57de7c0fdb9a6.wav', 17.136, 'LEC40', '25-4', [
    [0.08, 4.79, 'd’Arsonval’s 1891 experiment showed that if electric current’s frequency'],
    [4.79, 10.6, 'was high enough, human subjects had no sensation of electric current passing through them.'],
    [10.72, 16.9, 'He concluded that above approximately 10,000 Hz, the nervous system receives no stimulation.'],
  ], [[0, 'exp'], [13.35, 'k10']]),
  c25_4b: c('1824e020c57fede2.wav', 4.551, 'LEC40', '25-4b', [
    [0.3, 4.0, 'Adjust the frequency of the generator and observe the effect on the subject.'],
  ], [[0, 'exp'], [0.3, 'try']]),
};

const glossary = {
  current: { code: 'C7' },
  electrosurgery: { code: 'E1' },
  sine: { code: 'S2' },
  waveform: { code: 'W1' },
  frequency: { code: 'F1' },
  voltage: { code: 'V1' },
};

/* ------------------------------------------------------------ LEC37/38: unit + patient */
function patientScene({ waves = false } = {}) {
  return custom({
    mount(el) {
      el.classList.add('mf-ep');
      const wave = waves ? `<g class="mf-wave" data-at="waves"><rect x="96" y="112" width="300" height="70" rx="14"/><path d="M116 147 ${Array.from({ length: 6 }, (_, i) => `q 11 -26 22 0 t 22 0`).join(' ')}"/></g>` : '';
      el.innerHTML = figureSvg(`${esuPatient({ state: 'ep s-flow' })}${wave}
        <g class="mf-ma" data-at="ma"><rect x="40" y="134" width="250" height="44" rx="22"/><text x="165" y="163" text-anchor="middle">several hundred mA</text></g>`, { defs: esuPatientDefs(), cls: 'mf-svg' });
    },
  });
}

/* ------------------------------------------------------------ LEC39: scope */
const W = { x: 150, y: 128, w: 540, h: 270 };              // scope screen (viewBox units)
function scopeScene() {
  // 1998 state: bitmap height (magnitude) and width (stretch of the time axis).
  const st = { h: 140, w: 800 };
  let el0 = null, raf = 0, phase = 0, last = 0, reduced = false;
  const path = () => {
    const cycles = 6.5 * 800 / st.w;                       // ~6.5 cycles visible at 800 px (as in 1998)
    const A = (st.h / 190) * W.h / 2;                       // peak = half the bitmap height on a 190 px screen
    const mid = W.y + W.h / 2, N = 360;
    let d = '';
    for (let i = 0; i <= N; i++) { const u = i / N; d += `${i ? 'L' : 'M'}${(W.x + u * W.w).toFixed(1)} ${(mid - A * Math.sin(2 * Math.PI * (u * cycles + phase))).toFixed(1)}`; }
    return d;
  };
  const paint = () => { el0.querySelector('.mf-trace').setAttribute('d', path()); el0.querySelector('.mf-trace-glow').setAttribute('d', path()); };
  const act = { magUp: () => { st.h = Math.min(240, st.h + 20); }, magDown: () => { st.h = Math.max(10, st.h - 20); },
    freqUp: () => { st.w = Math.max(280, st.w - 60); }, freqDown: () => { st.w = Math.min(2500, st.w + 60); }, reset: () => { st.h = 140; st.w = 800; } };
  return custom({
    mount(el, api) {
      el0 = el; reduced = api.reduced;
      el.classList.add('mf-scope');
      const grid = [];
      for (let i = 1; i < 10; i++) grid.push(`M${W.x + i * W.w / 10} ${W.y} V${W.y + W.h}`);
      for (let i = 1; i < 6; i++) grid.push(`M${W.x} ${W.y + i * W.h / 6} H${W.x + W.w}`);
      el.innerHTML = `<svg class="sc-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <defs><clipPath id="mf-clip"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="10"/></clipPath></defs>
          <rect class="mf-bezel" x="${W.x - 18}" y="${W.y - 18}" width="${W.w + 36}" height="${W.h + 36}" rx="22"/>
          <rect class="mf-screen" x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="10"/>
          <path class="mf-grid" d="${grid.join(' ')}"/><path class="mf-mid" d="M${W.x} ${W.y + W.h / 2} H${W.x + W.w}"/>
          <g clip-path="url(#mf-clip)"><path class="mf-trace-glow"/><path class="mf-trace"/></g>
          <g class="mf-ax mf-ax--t" data-hl="freq"><text x="${W.x + W.w}" y="${W.y - 30}" text-anchor="end">time →</text></g>
          <g class="mf-ax mf-ax--m" data-hl="mag"><text x="${W.x - 34}" y="${W.y + W.h / 2}" text-anchor="middle" transform="rotate(-90 ${W.x - 34} ${W.y + W.h / 2})">magnitude →</text></g>
        </svg>
        <div class="mf-btns" role="group" aria-label="Waveform controls">
          <div class="mf-grp" data-hl="mag"><span>Magnitude</span><button type="button" data-a="magUp" aria-label="Magnitude up">▲</button><button type="button" data-a="magDown" aria-label="Magnitude down">▼</button></div>
          <button type="button" class="mf-reset" data-a="reset">reset</button>
          <div class="mf-grp" data-hl="freq"><span>Frequency</span><button type="button" data-a="freqUp" aria-label="Frequency up">▲</button><button type="button" data-a="freqDown" aria-label="Frequency down">▼</button></div>
        </div>`;
      el.querySelector('.mf-btns').addEventListener('click', (e) => { const a = e.target.closest('button')?.dataset.a; if (a) { act[a](); paint(); } });
      paint();
      if (!reduced) {
        // the trace drifts like a live scope (always, also after the narration)
        const tick = (now) => { const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; phase -= dt * 0.35; paint(); raf = requestAnimationFrame(tick); };
        raf = requestAnimationFrame(tick);
      }
    },
    destroy() { cancelAnimationFrame(raf); raf = 0; last = 0; },
  });
}

/* ------------------------------------------------------------ LEC40: frequency slider */
// knob locV 278..343 (top..bottom of the 65-px track); value v = 343 - locV.
const freqOf = (v) => Math.floor((347 - (343 - v)) * 20000 / 73);
const V10K = 343 - (347 - 10000 * 73 / 20000);              // knob position of 10 000 Hz (32.5)
function stimScene() {
  let el0 = null, v = 2;                                    // 1998 start: locV 341 -> 1643 Hz
  const paint = () => {
    const f = freqOf(v);
    el0.querySelector('.mf-hz').textContent = `${f.toLocaleString('en-US')} Hz`;
    const g = el0.querySelector('.nb');
    g.setAttribute('class', `nb s-live ${f < 10000 ? 's-stim' : ''}`);
    el0.dataset.stim = f < 10000 ? 'on' : 'off';
    el0.querySelector('input').setAttribute('aria-valuetext', `${f} hertz`);
  };
  return custom({
    mount(el) {
      el0 = el;
      el.classList.add('mf-stim');
      el.innerHTML = `${figureSvg(bodyFigure({ cx: 300, top: 70, h: 430, leads: true }), { cls: 'mf-svg' })}
        <div class="mf-freq">
          <p class="mf-freq__k">voltage source frequency</p>
          <output class="mf-hz" aria-live="polite"></output>
          <div class="mf-freq__row">
            <div class="mf-freq__track"><input type="range" min="0" max="65" step="1" value="${v}" aria-label="Voltage source frequency"><span class="mf-k10" style="--p:${(V10K / 65).toFixed(3)}" data-hl="k10">10,000 Hz</span></div>
          </div>
        </div>`;
      el.querySelector('input').addEventListener('input', (e) => { v = Number(e.target.value); paint(); });
      paint();
    },
  });
}

export default {
  id: 'magnitude-frequency',
  progressId: 'hall.nerve.frequency',
  css: new URL('./magnitude-frequency.css', import.meta.url).href,
  sourceNote: 'Narration and on-screen text from the 1998 disc (LEC37–LEC40). Captions transcribed from the original audio; the scope buttons and the frequency slider use the original’s logic.',
  glossary,
  clips,
  steps: [
    {
      id: 'hundreds', movie: 'LEC37', title: 'Several hundred mA without harm', heading: 'Electrosurgery and the human nervous system',
      clips: ['c24_3a'], scene: patientScene(),
      slide: [{ text: 'In electrosurgery, however, several hundred mA of [[current|current]] passes through the body without any of these adverse effects.' }],
      alt: 'The electrosurgical unit, its cables and the patient with the active and dispersive electrodes; current flows through the body. A label reads several hundred mA.',
    },
    {
      id: 'different', movie: 'LEC38', title: 'What is different?', heading: 'Electrosurgery and the human nervous system',
      clips: ['c24_3b', 'c24_3c'], scene: patientScene({ waves: true }),
      slide: [
        { text: 'What is different about the [[current|current]] in [[electrosurgery|electrosurgery]]?' },
        { text: 'It’s all in the waves ...', at: 'waves' },
      ],
      alt: 'The same electrosurgical circuit and patient; a wave appears as the narration says it is all in the waves.',
    },
    {
      id: 'scope', movie: 'LEC39', title: 'Magnitude and frequency', heading: 'Current in terms of magnitude and frequency',
      clips: ['c25_1', 'c25_2a', 'c25_2b', 'c25_2c'], scene: scopeScene(),
      hold: true,   // learner-driven controls: the 1998 screen waited for NEXT
      slide: [
        { text: 'Alternating Current (AC) varies its magnitude over time.' },
        { text: 'Alternating Current is then always defined in terms of a magnitude and a frequency, such as 10 amps at 60 Hz. Hertz being the unit for oscillations per second.', at: 'defined' },
        { text: 'The [[waveform|waveform]] pictured above is known as a [[sine wave|sine]].', at: 'sinetext' },
        { text: 'Try adjusting the parameters of magnitude and frequency, and observe the effect on this [[waveform|waveform]].', at: 'try' },
      ],
      alt: 'An oscilloscope screen showing a moving sine wave, magnitude on the vertical axis and time on the horizontal axis. Buttons raise or lower the magnitude (taller or shorter wave) and the frequency (more or fewer cycles); reset restores the starting wave.',
    },
    {
      id: 'darsonval', movie: 'LEC40', title: 'd’Arsonval’s experiment: try the frequency', heading: 'Frequency sensitive to current',
      clips: ['c25_3', 'c25_4', 'c25_4b'], scene: stimScene(),
      hold: true,   // learner-driven controls: the 1998 screen waited for NEXT
      slide: [
        { text: 'The human nervous system is frequency sensitive to current.' },
        { text: 'd’Arsonval’s 1891 experiment showed that if the electric current’s frequency was high enough, human subjects had no sensation of electric current passing through them.', at: 'exp' },
        { text: 'He concluded that above approximately 10,000 Hz, the nervous system receives no stimulation*.', at: 'exp' },
        { text: '* This is only partially true. It was later found that stimulation could be achieved at frequencies higher than 10,000Hz if the magnitude of the current was high enough.', at: 'exp' },
        { text: 'Try adjusting the [[voltage|voltage]] source [[frequency|frequency]] and observe the effect on the nervous system.', at: 'try' },
      ],
      alt: 'A figure holds an electrode in each hand, wired to a voltage source. A vertical slider sets the source frequency, read out in hertz, with the 10,000 hertz mark shown. Below 10,000 hertz the nerve path lights up in turn from the hands through the forearms, shoulders and neck to the brain; above it, current still flows but nothing lights up.',
    },
  ],
};

