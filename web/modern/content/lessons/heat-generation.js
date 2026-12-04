// "Heat generation in tissue" (catalog id hall.heat.generation): lesson module
// for #/lesson/heat-generation. Contract: AUTHORING.md.
//
// Source: 1998 Director movies LEC28-LEC32. Every screen showed the same
// standing figure with the active electrode at the abdomen and the dispersive
// electrode on the thigh, a red cone of current between them (frame
// animations PANFLOW2-8 in LEC28; Lrgflt1/2 flicker in LEC30-32), with a black
// box marking the region discussed (tip in LEC30, the tissue beyond it in
// LEC31, the pad in LEC32).
//   LEC28  "Resistive heating in Electrosurgery": unit, cables and figure;
//          narration 20-1. Glossary links circuit (C4), cutting (C9),
//          coagulation (C5).
//   LEC29  HALL1.mov (arc cutting footage) with its text; links current (C7),
//          active electrode (A1).
//   LEC30  current density = I / a; narration 21-1; links current density (C8),
//          current (C7).
//   LEC31  current spreading beyond the surgical site; narration 21-2; links
//          current (C7), active electrode (A1 on "active", E2 on "electrode":
//          one phrase here, linked to A1), current density (C8).
//   LEC32  the exit point and the dispersive electrode; narration 21-3a, 21-3b;
//          original photograph Ndm4 (dispersive electrode pads); links
//          Dispersive electrodes (D3), electrodes (E2).
// Implemented as ONE persistent stage (like circuit.js): the unit-and-patient
// drawing (nervous-system.js esuPatient) zooms to the tip, the spreading current
// and the pad; overlays (formula card, cross-sections, photo) appear on cue.
// Captions: whisper (small.en) word timings, proofread. Clip-local seconds.

import { esuPatient, esuPatientDefs, BODY_CSS, EP_PTS } from './nervous-system.js';

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  c20_1: c('67e2261a729773c2.wav', 9.808, 'LEC28', '20-1', [
    [0.02, 2.95, 'The electrosurgical circuit, however,'],
    [3.0, 6.2, 'uses this transformation of electrical energy to heat'],
    [6.26, 9.0, 'to produce its cutting and coagulation effects.'],
  ], [[0, 'flow'], [3.36, 'energy'], [5.4, 'heat'], [7.02, 'cut'], [7.73, 'coag']]),
  c21_1: c('a1fb09d8deb0e6ff.wav', 7.338, 'LEC30', '21-1', [
    [0.08, 3.6, 'The concentration of current flow at the tip of the electrosurgical scalpel'],
    [4.22, 7.1, 'can be described as an increase in current density.'],
  ], [[0, 'flow'], [0.18, 'conc'], [6.05, 'density']]),
  c21_2: c('878c1acfb2a95a34.wav', 7.802, 'LEC31', '21-2', [
    [0.1, 3.2, 'As the current moves immediately beyond the surgical site,'],
    [3.22, 7.6, 'the current density drops to a level that produces too little heat to destroy tissue.'],
  ], [[0, 'flow'], [0.4, 'xs'], [3.36, 'drops']]),
  c21_3a: c('96fc4f764297c7cb.wav', 8.336, 'LEC32', '21-3a', [
    [0.09, 1.88, 'As the current exits the body,'],
    [1.91, 3.2, 'it is of critical importance'],
    [3.26, 8.2, 'that the current density is low enough that it will not produce heat and burn tissue.'],
  ], [[0, 'flow'], [1.03, 'exit']]),
  c21_3b: c('7042296103302ffd.wav', 13.769, 'LEC32', '21-3b', [
    [0.09, 2.62, 'To prevent burns at this exit point,'],
    [2.67, 5.4, 'the electrode placed here has a large surface area'],
    [5.44, 8.58, 'and is commonly referred to as the “dispersive electrode”,'],
    [8.61, 13.6, 'aptly named because it disperses the current over a large area, lowering the current density.'],
  ], [[0, 'exit'], [3.93, 'pad'], [7.0, 'pads'], [9.7, 'disperse']]),
};

// Glossary entries, verbatim from the 1998 TERMS movie (code in `code`; only
// the Mac Roman apostrophe of D3 restored).
const glossary = {
  circuit: { code: 'C4' },
  cutting: { code: 'C9' },
  coagulation: { code: 'C5' },
  current: { code: 'C7' },
  activeElectrode: { code: 'A1' },
  currentDensity: { code: 'C8' },
  dispersive: { code: 'D3' },
  electrode: { code: 'E2' },
};

/* ---------------------------------------------------------------- stage */
const { T, Pd } = EP_PTS;
const f1 = (n) => +n.toFixed(1);
// Zoom targets (viewBox units): put point p at stage point q with scale s.
const zoom = (p, q, s) => `translate(${f1(q[0] - s * p[0])}px, ${f1(q[1] - s * p[1])}px) scale(${s})`;
const mid = [f1((T[0] + Pd[0]) / 2), f1((T[1] + Pd[1]) / 2)];
const ZOOMS = {
  tip: zoom(T, [610, 300], 2.6),
  spread: zoom(mid, [600, 288], 1.75),
  exit: zoom(Pd, [660, 290], 2.5),
};
// Cross-sections of the current path at increasing distance from the tip
// (LEC31: "the current spreads ... lowering the current density").
const dir = [Pd[0] - T[0], Pd[1] - T[1]];
const perpAng = Math.atan2(dir[0], -dir[1]) * 180 / Math.PI;
const xsec = [0.12, 0.42, 0.8].map((u, i) => {
  const cx = f1(T[0] + u * dir[0]), cy = f1(T[1] + u * dir[1]), rx = f1(5 + u * 34);
  return `<ellipse class="hg-xs" style="--i:${i}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${f1(rx * 0.32)}" transform="rotate(${f1(perpAng)} ${cx} ${cy})"/>`;
}).join('');
// Concentrated current at the tip (LEC30): short converging lines into a small area.
const conc = [-14, -7, 0, 7, 14].map((d, i) => `<path class="hg-conc" style="--i:${i}" d="M${f1(T[0] + d * 1.6 - 24)} ${f1(T[1] - 30)} L${T[0]} ${T[1]}"/>`).join('');

function stageSvg() {
  return `<svg class="hg-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>${esuPatientDefs()}</defs><style>${BODY_CSS}</style>
    <g class="hg-world">
      ${esuPatient({ state: 's-flow', labels: true, extra: `<g class="hg-conc-g">${conc}<circle class="hg-area" cx="${T[0]}" cy="${T[1]}" r="6"/></g><g class="hg-xs-g">${xsec}</g><rect class="hg-padring" x="${f1(Pd[0] - 22)}" y="${f1(Pd[1] - 30)}" width="44" height="60" rx="9" transform="rotate(-8 ${Pd[0]} ${Pd[1]})"/>` })}
    </g>
  </svg>`;
}

const STAGE_CSS_VARS = Object.entries(ZOOMS).map(([k, v]) => `.ls-stage[data-scene="${k}"] .hg-world { transform: ${v}; }`).join('\n');

export default {
  id: 'heat-generation',
  progressId: 'hall.heat.generation',
  css: new URL('./heat-generation.css', import.meta.url).href,
  sourceNote: 'Narration, video, photograph and on-screen text from the 1998 disc (LEC28–LEC32). Captions transcribed from the original audio; figure redrawn from the original screens.',
  glossary,
  clips,
  steps: [
    {
      id: 'resistive', movie: 'LEC28', title: 'Resistive heating in electrosurgery', heading: 'Resistive heating in Electrosurgery',
      scene: 'overview', clips: ['c20_1'],
      slide: [{ text: 'The electrosurgical [[circuit|circuit]] however, uses this transformation of electrical energy to heat to produce its [[cutting|cutting]] and [[coagulation|coagulation]] effects.' }],
      alt: 'The electrosurgical unit is connected by its active cable to a pencil electrode touching the abdomen of a standing patient, and by its return cable to a dispersive electrode on the thigh. Current flows from the unit to the pencil tip, spreads through the body to the pad and returns to the unit; the tip glows as electrical energy is turned into heat.',
    },
    {
      id: 'arc', movie: 'LEC29', title: 'Current arcs to the tissue (video)', heading: 'Resistive heating in Electrosurgery',
      scene: 'tip',
      video: { src: 'HALL1.mp4', w: 312, h: 232, dur: 36.867, source: 'HALL1.mov',
        captions: [
          [6.19, 10.58, 'Electric current arcs from the scalpel tip through air to tissue.'],
          [11.32, 13.86, 'This concentrates the current to a narrow path.'],
          [23.13, 28.49, 'The fluid quickly boils and expands to form steam, which increases the cell pressure,'],
          [28.96, 33.0, 'rupturing the membrane. The overall result is a clean separation of the tissue.'],
        ] },
      slide: [{ text: 'Electric [[current|current]] arcs from the [[active electrode|activeElectrode]] tip, through air to the tissue. This concentrates the [[current|current]] to a narrow path.' }],
      alt: 'Original 1998 footage of an electrosurgical electrode cutting tissue: current arcs from the tip through air to the tissue.',
    },
    {
      id: 'density', movie: 'LEC30', title: 'Current density', heading: 'Current density',
      scene: 'tip', clips: ['c21_1'],
      slide: [
        { text: 'The concentration of [[current|current]] flow at the tip of the electrosurgical scalpel can be described as an increase in [[current density|currentDensity]].' },
        { text: 'current density = I / a', formula: true, at: 'density' },
        { text: '[[Current density|currentDensity]] is the amount of [[current|current]] flow through a cross-sectional area.', at: 'density' },
      ],
      alt: 'Close-up of the pencil tip on the abdomen: the current converges into a very small area at the tip and glows. A card shows current density equals I over a.',
    },
    {
      id: 'spread', movie: 'LEC31', title: 'Beyond the surgical site', heading: 'Beyond the surgical site',
      scene: 'spread', clips: ['c21_2'],
      slide: [
        { text: 'As the current moves immediately beyond the surgical site the current density drops to a level that produces too little heat to destroy tissue.' },
        { text: 'Note how the [[current|current]] spreads as it leaves the [[active electrode|activeElectrode]], lowering the [[current density|currentDensity]] and therefore the amount of heat generation.', at: 'drops' },
      ],
      alt: 'The path of the current through the body: from the small tip the current fans out on its way to the dispersive electrode. Cross-sections drawn along the path grow larger with distance from the tip while the glow fades: the current density drops.',
    },
    {
      id: 'exit', movie: 'LEC32', title: 'The dispersive electrode', heading: 'The dispersive electrode',
      scene: 'exit', clips: ['c21_3a', 'c21_3b'],
      slide: [
        { text: 'To prevent burns at this exit point, the electrode placed here has a large surface area and is commonly referred to as the dispersive electrode.', at: 'pad pads disperse' },
        { text: '[[Dispersive electrodes|dispersive]] are available in a variety of makes and models. Only [[electrodes|electrode]] designed for use with your ESU should be used.', at: 'pads disperse' },
      ],
      alt: 'Close-up of the thigh, where the current leaves the body through the large dispersive electrode pad and spreads over its surface. An original 1998 photograph shows a variety of dispersive electrode pads.',
    },
  ],
  stage: {
    mount(api) {
      api.layer.insertAdjacentHTML('afterbegin', stageSvg());
      const style = document.createElement('style');
      style.textContent = STAGE_CSS_VARS;
      api.layer.prepend(style);
      api.frame.insertAdjacentHTML('beforeend', `
        <div class="hg-over" aria-hidden="true">
          <div class="hg-card hg-card--density"><span class="hg-card__k">Current density</span><span class="hg-card__f">current density = <i>I</i> / <i>a</i></span><span class="hg-card__n">current flow through a cross-sectional area</span></div>
          <figure class="hg-photo"><img src="${api.asset('25f0b64411a4c7e6.png')}" width="240" height="161" alt="" decoding="async"><figcaption>Original 1998 photograph · dispersive electrodes</figcaption></figure>
        </div>`);
    },
  },
};
