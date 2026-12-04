// "Analogy of the electric circuit" (catalog hall.circuit.analogy): lesson module
// for #/lesson/analogy. Contract: ../../AUTHORING.md. Drawings:
// ./electric-circuit.parts.js, styles ./electric-circuit.css (shared by the
// four lessons of the module "The electric circuit in electrosurgery").
//
// Source: 1998 movies LEC8 LEC9 LEC10 LEC11 LEC12 (NEXT order).
//   LEC8   "The Cardiovascular Circulation" (13-2, then the heart sound). Rollover
//          interaction (movie script `on circulation`): pointing at the heart
//          (sprite 13) swaps the centre card to "Blood Pressure ...", at the
//          upper/lower major vessels (sprites 14/15) to "Blood Flow ...", at the
//          capillary bed (sprite 16) to "Vessel Size ..."; the matching label
//          lights. Card texts verbatim from bitmaps 987-990. Reproduced as an
//          `explore` question whose hotspots also drive the centre card.
//   LEC9   two screens: 13-3 with "In this analogy ...", then (NEXT -> frame 21)
//          13-4 with "current ~ blood flow" (glossary C7).
//   LEC10  13-5X, 13-6: "conductance ~ vessel size", "(conductance is the inverse
//          of resistance)" (bitmap #39), "Resistance would be analogous ..." (R1).
//   LEC11  14-1X, 14-2: "voltage ~ blood pressure", "Voltage in this analogy ..." (V1).
//   LEC12  one narration (member "1", 11.8 s) and the summary paragraph. Rollover
//          interaction (charthighlight2-4): pointing at an element of either
//          drawing lit it together with its counterpart; clicking the underlined
//          words opened the glossary (V1, C7, R1). Reproduced as an `explore`
//          question over both drawings (info = the matching sentence of the
//          on-screen paragraph); NEXT -> LEC13 (sets gana = 2: topic complete).
// Narration = original WAVs; captions transcribed locally (whisper small.en,
// word timestamps) and proofread against the on-screen text.

import { diagram, custom } from '../../lib/scenes.js';
import { defs, circuit, circulation, lifecycle } from './electric-circuit.parts.js';

const CSS = new URL('./electric-circuit.css', import.meta.url).href;

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  c13_2: c('59f8799899cafb06.wav', 1.927, 'LEC8', '13-2', [
    [0.0, 1.88, 'It’s a cardiovascular circulation.'],
  ], [[0.27, 'cv']]),
  heart: c('146c1404564bf8bc.wav', 1.006, 'LEC8', 'heart', [
    [0.0, 1.0, '(heartbeat)'],
  ], [[0, 'cv'], [0, 'beat']]),
  c13_3: c('a1750955755e591d.wav', 7.059, 'LEC9', '13-3', [
    [0.08, 3.5, 'In this analogy, the flow rate of blood in a vessel'],
    [3.6, 6.95, 'is analogous to the flow rate of electricity in a wire.'],
  ], [[1.8, 'h-ves', 3.6], [4.66, 'h-wire']]),
  c13_4: c('183e1d04111473d1.wav', 6.641, 'LEC9', '13-4', [
    [0.04, 3.35, 'In electrical terms, the flow rate of electricity is current,'],
    [3.45, 6.6, 'measured in coulombs per second or amperes.'],
  ], [[0, 'h-both'], [3.13, 'cur']]),
  c13_5x: c('533abad316f48392.wav', 4.378, 'LEC10', '13-5X', [
    [0.06, 3.95, 'Now resistance would be analogous to the size of the opening in the vessel.'],
  ], [[0.18, 'h-res', 2.0], [2.03, 'open']]),
  c13_6: c('94672cd8f612a2cb.wav', 3.553, 'LEC10', '13-6', [
    [0.04, 3.5, 'The greater the opening, the lesser the resistance to the flow of blood.'],
  ], [[0, 'open'], [0.19, 'wide'], [2.08, 'less']]),
  c14_1x: c('122183287182c972.wav', 6.699, 'LEC11', '14-1X', [
    [0.03, 3.3, 'Voltage in this analogy would be blood pressure,'],
    [3.45, 6.6, 'or the driving force of the blood through the circulation.'],
  ], [[0.03, 'h-src', 2.6], [2.61, 'h-heart']]),
  c14_2: c('a52d125161119d13.wav', 5.944, 'LEC11', '14-2', [
    [0.01, 2.3, 'The difference between the mean arterial pressure'],
    [2.4, 5.9, 'and the central venous pressure determines this driving force.'],
  ], [[0, 'h-heart'], [1.36, 'map'], [2.86, 'cvp'], [4.17, 'drive']]),
  c1: c('7ea8289db17f6802.wav', 11.773, 'LEC12', '1', [
    [0.11, 3.5, 'Therefore, you could view the voltage source as the heart,'],
    [3.63, 6.2, 'the current path as the major vessels of the body,'],
    [6.31, 11.7, 'and the resistive element as the systemic resistance of the small vessels and capillaries.'],
  ], [[1.49, 'p1', 3.6], [3.79, 'p2', 6.3], [6.72, 'p3', 11.77]]),
};

// Glossary entries verbatim from the 1998 TERMS movie. R1 ends in a Symbol-font
// Omega that was lost in extraction ("Ohms ( )"): restored as "Ω".
const glossary = {
  circuit: { code: 'C4' },
  current: { code: 'C7' },
  voltage: { code: 'V1' },
  resistance: { code: 'R1' },
};

/* ------------------------------------------------------------------ the two drawings side by side */
// Left panel: the circuit; right panel: the circulation; both at 0.6 scale.
const S = 0.6;
const L = { tx: 246 - 480 * S, ty: 298 - 262 * S };     // circuit centre (480, 262) -> (246, 298)
const R = { tx: 714 - 545 * S, ty: 298 - 262 * S };     // circulation centre (545, 262) -> (714, 298)
const g = (t, inner) => `<g transform="translate(${t.tx.toFixed(1)} ${t.ty.toFixed(1)}) scale(${S})">${inner}</g>`;

/**
 * Both drawings. o.hl = { src, path, res, heart, ves, bed } beat names that light
 * each element; o.extra = extra SVG on top; o.labels = false hides the labels.
 */
function pair(p, o = {}) {
  const h = o.hl || {};
  const lab = (x, y, t, hl, a = 'start', cls = '') => `<text class="ec-lab ec-lab--sm ${cls}" x="${x}" y="${y}" text-anchor="${a}"${hl ? ` data-hl="${hl}"` : ''}>${t}</text>`;
  return `
    <rect class="ec-panel" x="22" y="120" width="448" height="372" rx="22"/>
    <rect class="ec-panel" x="490" y="120" width="448" height="372" rx="22"/>
    <text class="ec-lab ec-lab--title ec-lab--sm" x="246" y="158" text-anchor="middle">The Electric Circuit in Electrosurgery</text>
    <text class="ec-lab ec-lab--title ec-lab--sm" x="714" y="158" text-anchor="middle">The Cardiovascular Circulation</text>
    <text class="ec-lab ec-lab--note" x="246" y="184" text-anchor="middle"><tspan class="ec-k">circuit:</tspan> from latin <tspan class="ec-em">circuitus</tspan>, going around</text>
    ${g(L, circuit(p, { srcHl: h.src, resHl: h.res, pathHl: h.path, resCls: 'ec-an-res', flowCls: 'ec-an-flow' }))}
    ${g(R, circulation(p, { heartHl: h.heart, vesselHl: h.ves, bedHl: h.bed, flowCls: 'ec-an-blood' }))}
    ${o.labels === false ? '' : `
      ${lab(172, 262, 'voltage', h.src)}${lab(172, 288, 'source', h.src)}
      ${lab(330, 328, 'resistive', h.res, 'end')}${lab(330, 354, 'element', h.res, 'end')}
      ${lab(246, 412, 'current path', h.path, 'middle')}
      ${lab(567, 420, 'heart', h.heart, 'middle', 'ec-lab--blood')}
      ${lab(714, 192, 'major vessels', h.ves, 'middle', `ec-lab--blood ${o.hideVes ? 'ec-an-mv' : ''}`)}
      ${lab(861, 420, 'minor vessels', h.bed, 'middle', 'ec-lab--blood')}${lab(861, 444, 'and capillaries', h.bed, 'middle', 'ec-lab--blood')}`}
    ${o.extra || ''}`;
}
const pairScene = (p, o) => diagram({ defs: defs(p), draw: () => pair(p, o) });

// Equivalence chip (the 1998 "x ~ y" headline), centred on the seam between the panels.
const chip = (left, right, at, y = 452, cx = 480) => {
  const w = (left.length + right.length) * 15 + 110;
  return `<g class="ec-chip" data-at="${at}"><rect x="${cx - w / 2}" y="${y - 30}" width="${w}" height="50" rx="25"/>
    <text x="${cx}" y="${y + 5}" text-anchor="middle">${left} <tspan class="ec-tilde">~</tspan> ${right}</text></g>`;
};

/* ------------------------------------------------------------------ LEC8: the circulation, explorable */
const CARDS = {
  '': { k: '', t: 'The Cardiovascular Circulation', d: '' },
  heart: { k: 'heart', t: 'Blood Pressure', d: 'The heart provides the driving force to circulate blood through the vasculature' },
  ves: { k: 'major vessels', t: 'Blood Flow', d: 'The major vessels provide a conduit for blood flow' },
  bed: { k: 'minor vessels and capillaries', t: 'Vessel Size', d: 'The small vessels of the body play a major part in determining resistance to blood flow' },
};
const HOT_TO_PART = { heart: 'heart', vtop: 'ves', vbottom: 'ves', bed: 'bed' };

function circulationScene() {
  const life = lifecycle();
  return custom({
    mount(host, api) {
      const me = life.add(host);
      host.classList.add('ec-html');
      host.innerHTML = `
        <svg class="ec-svg" viewBox="0 0 960 540" aria-hidden="true" focusable="false"><defs>${defs('an1')}</defs>
          ${circulation('an1', { heartHl: 'x-heart', vesselHl: 'x-ves', bedHl: 'x-bed', flowCls: 'ec-an-blood' })}
          <text class="ec-lab ec-lab--blood" x="180" y="268" text-anchor="end" data-part="heart">heart</text>
          <text class="ec-lab ec-lab--blood" x="545" y="80" text-anchor="middle" data-part="ves">major vessels</text>
          <text class="ec-lab ec-lab--blood" x="790" y="440" text-anchor="middle" data-part="bed">minor vessels</text>
          <text class="ec-lab ec-lab--blood" x="790" y="468" text-anchor="middle" data-part="bed">and capillaries</text>
        </svg>
        <div class="ec-cvcard" aria-hidden="true"><span class="ec-cvcard__t"></span><span class="ec-cvcard__d"></span></div>`;
      const svgEl = host.querySelector('svg');
      const card = host.querySelector('.ec-cvcard');
      const show = (part) => {
        const cd = CARDS[part || ''];
        card.querySelector('.ec-cvcard__t').textContent = cd.t;
        card.querySelector('.ec-cvcard__d').textContent = cd.d;
        card.classList.toggle('is-title', !part);
        svgEl.querySelectorAll('[data-part]').forEach((e) => e.classList.toggle('is-hover', e.dataset.part === part));
        svgEl.querySelectorAll('.ec-ring').forEach((e) => e.classList.remove('is-hover'));
        if (part === 'heart') svgEl.querySelector('.ec-heart .ec-ring')?.classList.add('is-hover');
        if (part === 'bed') svgEl.querySelector('.ec-bed .ec-ring')?.classList.add('is-hover');
        svgEl.querySelector('.ec-cv__vessels').classList.toggle('is-hover', part === 'ves');
      };
      show('');
      // The player creates the hotspot buttons after mount: delegate from the stage.
      const on = (e) => { const b = e.target.closest?.('.ls-hot'); if (b && HOT_TO_PART[b.dataset.hot]) show(HOT_TO_PART[b.dataset.hot]); };
      const out = (e) => { const b = e.target.closest?.('.ls-hot'); if (b && !b.contains(e.relatedTarget)) show(''); };
      const st = api.stage;
      st.addEventListener('pointerover', on); st.addEventListener('focusin', on); st.addEventListener('click', on);
      st.addEventListener('pointerout', out); st.addEventListener('focusout', out);
      me.cleanup.push(() => { ['pointerover', 'focusin', 'click'].forEach((t) => st.removeEventListener(t, on)); ['pointerout', 'focusout'].forEach((t) => st.removeEventListener(t, out)); });
    },
    destroy() { life.destroy(); },
  });
}

/* ------------------------------------------------------------------ LEC12: the mapping, explorable in pairs */
const PAIRS = { src: 'p1', heart: 'p1', path: 'p2', vessels: 'p2', res: 'p3', bed: 'p3' };
function mappingScene() {
  const life = lifecycle();
  return custom({
    mount(host, api) {
      const me = life.add(host);
      host.classList.add('ec-html');
      host.innerHTML = `<svg class="ec-svg" viewBox="0 0 960 540" aria-hidden="true" focusable="false"><defs>${defs('an6')}</defs>
        ${pair('an6', { hl: { src: 'p1', heart: 'p1', path: 'p2', ves: 'p2', res: 'p3', bed: 'p3' } })}</svg>`;
      const svgEl = host.querySelector('svg');
      const lit = (name) => svgEl.querySelectorAll('[data-hl]').forEach((e) => e.classList.toggle('is-hover', !!name && e.dataset.hl.split(' ').includes(name)));
      const on = (e) => { const b = e.target.closest?.('.ls-hot'); if (b && PAIRS[b.dataset.hot]) lit(PAIRS[b.dataset.hot]); };
      const out = (e) => { const b = e.target.closest?.('.ls-hot'); if (b && !b.contains(e.relatedTarget)) lit(null); };
      const st = api.stage;
      st.addEventListener('pointerover', on); st.addEventListener('focusin', on); st.addEventListener('click', on);
      st.addEventListener('pointerout', out); st.addEventListener('focusout', out);
      me.cleanup.push(() => { ['pointerover', 'focusin', 'click'].forEach((t) => st.removeEventListener(t, on)); ['pointerout', 'focusout'].forEach((t) => st.removeEventListener(t, out)); });
    },
    destroy() { life.destroy(); },
  });
}

/* ------------------------------------------------------------------ LEC10 / LEC11 overlays */
// LEC10: a cross-section of the vessel opening (right panel) widens on "the
// greater the opening"; the resistive element on the left shrinks ("the lesser
// the resistance") and the blood flows faster.
const lumen = `
  <g class="ec-lumen" data-at="open">
    <circle cx="716" cy="292" r="54" class="ec-lumen__wall"/>
    <circle cx="716" cy="292" r="16" class="ec-lumen__hole"/>
  </g>`;
// LEC11: pressure labels on the outgoing (arterial) and returning (venous)
// vessels, and the difference between them as the driving force.
const pressure = `
  <text class="ec-lab ec-lab--sm ec-lab--blood" x="714" y="192" text-anchor="middle" data-at="map">mean arterial pressure</text>
  <text class="ec-lab ec-lab--sm ec-lab--blood ec-lab--s20" x="714" y="370" text-anchor="middle" data-at="cvp">central venous pressure</text>
  <g class="ec-drive" data-at="drive">
    <path d="M770 228 V 342"/><path d="M761 240 L770 225 L779 240 M761 330 L770 345 L779 330"/>
    <text class="ec-lab ec-lab--sm ec-lab--blood ec-lab--s20" x="756" y="292" text-anchor="end">driving force</text>
  </g>`;

const H = (key, label, x, y, w, h, info) => ({ key, label, x, y, w, h, info });

const steps = [
  {
    id: 'circulation', movie: 'LEC8', title: 'The cardiovascular circulation', heading: 'The Cardiovascular Circulation',
    clips: ['c13_2', 'heart'],
    scene: circulationScene(),
    slide: [{ text: 'Here, we will establish the similar physical relationship between the electric [[circuit|circuit]] and the cardiovascular circulation.' }],
    question: {
      type: 'explore',
      prompt: 'Point to the heart, the major vessels and the minor vessels and capillaries.',
      hint: 'Select each part of the circulation to read what it does, then continue.',
      groupLabel: 'Parts of the cardiovascular circulation',
      hotspots: [
        H('heart', 'Heart', 20.8, 27.8, 20.8, 42.6, 'Blood Pressure — The heart provides the driving force to circulate blood through the vasculature'),
        H('vtop', 'Major vessels (upper)', 39.6, 16.3, 34.4, 8.9, 'Blood Flow — The major vessels provide a conduit for blood flow'),
        H('vbottom', 'Major vessels (lower)', 39.6, 71.1, 34.4, 8.9, 'Blood Flow — The major vessels provide a conduit for blood flow'),
        H('bed', 'Minor vessels and capillaries', 73.75, 24.8, 17.1, 47.4, 'Vessel Size — The small vessels of the body play a major part in determining resistance to blood flow'),
      ],
    },
    alt: 'The cardiovascular circulation: a beating heart on the left, a capillary bed of minor vessels on the right, joined by the major vessels above and below, with blood flowing round the loop. Pointing at a part shows its role: blood pressure, blood flow or vessel size.',
  },
  {
    id: 'flow', movie: 'LEC9', title: 'Flow rate', heading: 'Analogy of the Electric Circuit',
    clips: ['c13_3'],
    scene: pairScene('an2', { hl: { ves: 'h-ves', path: 'h-wire' } }),
    slide: [{ text: 'In this analogy, the flow rate of blood in a vessel is analogous to the flow rate of electricity in a wire.' }],
    alt: 'Side by side: the electric circuit and the cardiovascular circulation, both flowing. The blood vessels light up, then the wires of the circuit.',
  },
  {
    id: 'current', movie: 'LEC9', title: 'Current ~ blood flow', heading: 'Analogy of the Electric Circuit',
    clips: ['c13_4'],
    scene: pairScene('an3', { hl: { ves: 'h-both', path: 'h-both' }, extra: chip('current', 'blood flow', 'cur', 84, 640) }),
    slide: [
      { text: '[[current|current]] ~ blood flow', formula: true, at: 'cur' },
      { text: 'In this analogy, the flow rate of blood in a vessel is analogous to the flow rate of electricity in a wire.' },
    ],
    alt: 'The two drawings with both flows highlighted; the label "current ~ blood flow" appears between them.',
  },
  {
    id: 'resistance', movie: 'LEC10', title: 'Resistance ~ vessel size', heading: 'Analogy of the Electric Circuit',
    clips: ['c13_5x', 'c13_6'],
    scene: pairScene('an4', { hl: { res: 'h-res less', bed: 'h-res' }, extra: lumen }),
    slide: [
      { text: 'conductance ~ vessel size', formula: true },
      { text: '(conductance is the inverse of resistance)' },
      { text: '[[Resistance|resistance]] would be analogous to the size of the opening in the vessel, the greater the opening the lesser the [[resistance|resistance]] to the flow of blood.' },
    ],
    alt: 'The resistive element and the small vessels are highlighted. A cross-section of a vessel shows its opening; as the opening widens the resistive element shrinks and the blood flows faster.',
  },
  {
    id: 'pressure', movie: 'LEC11', title: 'Voltage ~ blood pressure', heading: 'Analogy of the Electric Circuit',
    clips: ['c14_1x', 'c14_2'],
    scene: pairScene('an5', { hl: { src: 'h-src h-heart', heart: 'h-heart' }, hideVes: true, extra: pressure }),
    slide: [
      { text: '[[voltage|voltage]] ~ blood pressure', formula: true },
      { text: '[[Voltage|voltage]] in this analogy would be blood pressure, or the driving force of the blood through the circulation.' },
    ],
    alt: 'The voltage source and the heart are highlighted. Labels mark the mean arterial pressure in the vessel leaving the heart and the central venous pressure in the vessel returning to it; the difference between them is the driving force.',
  },
  {
    id: 'mapping', movie: 'LEC12', title: 'The whole analogy', heading: 'Analogy of the Electric Circuit',
    clips: ['c1'],
    scene: mappingScene(),
    slide: [{ text: 'Therefore, you could view the [[voltage|voltage]] source as the heart providing the driving force for blood pressure. You could view the [[current|current]] path as the major vessels of the body allowing for flow. And you can view the resistive element as the systemic [[resistance|resistance]] of the small vessels and capillaries.' }],
    question: {
      type: 'explore',
      prompt: 'Point to an element of either drawing to see its counterpart.',
      hint: 'Select the parts of the circuit or the circulation, then continue.',
      groupLabel: 'Electric circuit and cardiovascular circulation',
      hotspots: [
        H('src', 'Voltage source', 5.8, 45.6, 10.8, 19.3, 'Therefore, you could view the voltage source as the heart providing the driving force for blood pressure.'),
        H('path', 'Current path', 15.6, 35.2, 19.8, 6.7, 'You could view the current path as the major vessels of the body allowing for flow.'),
        H('res', 'Resistive element', 37.1, 45.9, 5.8, 18.5, 'And you can view the resistive element as the systemic resistance of the small vessels and capillaries.'),
        H('heart', 'Heart', 52.8, 43.5, 12.5, 24.1, 'Therefore, you could view the voltage source as the heart providing the driving force for blood pressure.'),
        H('vessels', 'Major vessels', 62.5, 35.2, 22.9, 6.7, 'You could view the current path as the major vessels of the body allowing for flow.'),
        H('bed', 'Small vessels and capillaries', 84.6, 40.9, 10.2, 28.5, 'And you can view the resistive element as the systemic resistance of the small vessels and capillaries.'),
      ],
    },
    alt: 'The two drawings side by side. In turn the voltage source and the heart, the current path and the major vessels, and the resistive element and the capillary bed light up together.',
  },
];

export default {
  id: 'analogy',
  progressId: 'hall.circuit.analogy',
  css: CSS,
  sourceNote: 'Narration, on-screen text and rollover texts from the 1998 disc (LEC8–LEC12). Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};

