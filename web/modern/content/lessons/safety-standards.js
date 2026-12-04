// "Equipment safety standards": lesson module for #/lesson/safety-standards
// (catalog id lab.safety.standards). Contract: AUTHORING.md.
//
// Source: 1998 Director movies BIO41-BIO47 (BIO41 sets gsafety = 1, the BIO47
// frame script sets it to 2, then NEXT -> BIOMED). One step per movie, NEXT order.
// Narration = the ORIGINAL WAV clips. The standards content is 1998-era and is
// kept verbatim: nothing is updated or added. Every scene carries a small
// "as published in 1998" note (.ssd-note).
// Captions: tools/modern_transcribe.sh drafts, re-timed from word-level whisper
// timestamps and silence detection, proofread against the on-screen text.
// On-screen text (`slide`) is verbatim from the richtext members.
//   edits: "universial" -> "universal" (BIO47 shows both spellings; the later
//          member m51 has "universal"), "coagualtion" -> "coagulation" (BIO47),
//          "Moreover ," -> "Moreover," (BIO42); doubled spaces collapsed.
// Interactions of the original: glossary words only (texthighlight handlers),
// reproduced as [[word|key]] links with the same TERMS codes. The IEC symbols
// B, BF and CF (1998 bitmaps 8eb63b977f5ec94c, 2bcf6a67e0fe2976,
// 45927d0abba9946f) are redrawn as SVG from those bitmaps, shape for shape.

import { custom, svg, photo, layers, bullets } from '../../lib/scenes.js';

/* ------------------------------------------------------------------ helpers */
const P = (x, y) => `left:${(x / 9.6).toFixed(2)}%;top:${(y / 5.4).toFixed(2)}%`;
const cue = (o = {}) => `${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}`;
const NOTE = '<span class="ssd-note"><span class="ssd-note__w">Standards </span>as published in 1998</span>';

/** Custom scene: one 960x540 SVG + HTML overlay (labels in % of the stage). */
function stageScene({ cls = '', draw = () => '', html = '', images = [] }) {
  return custom({
    images,
    mount(el) {
      el.innerHTML = `<div class="ssd ${cls}"><svg class="ssd-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${draw(svg)}</svg>${html}${NOTE}</div>`;
    },
  });
}
const tag = (x, y, inner, { cls = '', at, hl, anchor = 'l' } = {}) =>
  `<span class="ssd-tag ssd-tag--${anchor} ${cls}" style="${P(x, y)}"${cue({ at, hl })}>${inner}</span>`;

/* ------------------------------------------------------------------ the IEC symbols (redrawn from the 1998 bitmaps) */
// Figures in a 120 x 120 box. Person: round head, arms angled down, legs apart.
const person = (cx, top, s = 1) => {
  const p = (x, y) => `${(cx + x * s).toFixed(1)} ${(top + y * s).toFixed(1)}`;
  return `<circle cx="${cx}" cy="${(top + 9 * s).toFixed(1)}" r="${(8.5 * s).toFixed(1)}"/>
    <path d="M${p(-11, 21)} L${p(11, 21)} L${p(23, 33)} L${p(19, 37)} L${p(10, 29)} L${p(10, 47)} L${p(15, 74)} L${p(8, 74)} L${p(1, 51)} L${p(-1, 51)} L${p(-8, 74)} L${p(-15, 74)} L${p(-10, 47)} L${p(-10, 29)} L${p(-19, 37)} L${p(-23, 33)} Z"/>`;
};
const heart = (cx, cy, s = 1) => `<path d="M${cx} ${cy + 32 * s} L${cx - 33 * s} ${cy - 1 * s} C${cx - 47 * s} ${cy - 15 * s} ${cx - 37 * s} ${cy - 37 * s} ${cx - 19 * s} ${cy - 37 * s} C${cx - 9 * s} ${cy - 37 * s} ${cx - 2 * s} ${cy - 31 * s} ${cx} ${cy - 24 * s} C${cx + 2 * s} ${cy - 31 * s} ${cx + 9 * s} ${cy - 37 * s} ${cx + 19 * s} ${cy - 37 * s} C${cx + 37 * s} ${cy - 37 * s} ${cx + 47 * s} ${cy - 15 * s} ${cx + 33 * s} ${cy - 1 * s} Z"/>`;
/** Symbol markup at (x, y) = top-left, size w. kind B | BF | CF. */
function symbol(kind, x, y, w, o = {}) {
  const s = w / 120;
  const g = (inner) => `<g class="ssd-sym ${o.cls || ''}" transform="translate(${x} ${y}) scale(${s.toFixed(4)})"${cue(o)}>${inner}</g>`;
  if (kind === 'B') return g(`<g class="ssd-sym__fig">${person(60, 14, 1.3)}</g>`);
  const box = '<rect class="ssd-sym__box" x="16" y="8" width="88" height="96" rx="2"/>';
  const handles = `<g class="ssd-sym__handles"${o.handles ? ` data-hl="${o.handles}"` : ''}><path d="M16 56 H5 M5 46 V66 M104 56 H115 M115 46 V66"/></g>`;
  const fig = kind === 'BF' ? person(60, 20, 1.02) : heart(60, 58, 1.08);
  return g(`${box}${handles}<g class="ssd-sym__fig">${fig}</g>`);
}

/* ------------------------------------------------------------------ BIO41: IEC documents */
function iecScene() {
  const doc = (x, y, rot, label, at) => `
    <div class="ssd-doc" style="${P(x, y)};--r:${rot}deg"${cue({ at })}>
      <span class="ssd-doc__bar" aria-hidden="true"></span><span class="ssd-doc__lines" aria-hidden="true"></span><span class="ssd-doc__k">${label}</span>
    </div>`;
  const pict = (cx, top, label, at, staff = false) => `
    <g class="ssd-who${staff ? ' ssd-who--staff' : ''}"${cue({ at })}>${person(cx, top, 1.25)}</g>`;
  return stageScene({
    cls: 'ssd--iec',
    draw: () => `
      <g class="ssd-shield" data-at="safe">
        <path d="M250 196 C226 206 204 210 184 210 L184 268 C184 306 216 334 250 348 C284 334 316 306 316 268 L316 210 C296 210 274 206 250 196 Z"/>
        <path class="ssd-shield__tick" d="M222 272 L242 292 L280 250"/>
      </g>
      ${pict(150, 360, 'patient', 'pt')}
      ${pict(350, 360, 'surgical staff', 'staff', true)}`,
    html: `
      ${tag(690, 128, 'International Electrotechnical Commission (IEC)', { cls: 'ssd-chip ssd-chip--iec', anchor: 'c', at: 'iec' })}
      ${doc(556, 304, -6, 'guidelines', 'g')}
      ${doc(705, 292, 0, 'standards', 's')}
      ${doc(862, 304, 6, 'regulations', 'r')}
      ${tag(705, 446, 'guidelines, standards and regulations', { cls: 'ssd-cap ssd-mobonly', anchor: 'c', at: 'r' })}
      ${tag(250, 150, 'improved safety', { cls: 'ssd-cap', anchor: 'c', at: 'safe' })}
      ${tag(150, 470, 'patient', { cls: 'ssd-cap', anchor: 'c', at: 'pt' })}
      ${tag(350, 470, 'surgical staff', { cls: 'ssd-cap', anchor: 'c', at: 'staff' })}`,
  });
}

/* ------------------------------------------------------------------ BIO42: what the standards ensure */
function ensureScene() {
  // three panels, one per paragraph of the 1998 slide (shown one after the other)
  const panel = (x, at, hl, title, body) => `<g class="ssd-panel" data-at="${at}" data-hl="${hl}" transform="translate(${x} 128)">
      <rect class="ssd-panel__bg" x="0" y="0" width="280" height="300" rx="18"/>${body}</g>`;
  const esuBox = (x, y, w = 96, h = 56) => `<g class="ssd-box"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><circle cx="${x + 18}" cy="${y + h - 14}" r="5" class="ssd-box__led"/><rect x="${x + 14}" y="${y + 12}" width="${w - 28}" height="14" rx="3" class="ssd-box__panel"/></g>`;
  // panel 1: a circuit under normal conditions and with a fault
  const p1 = `
    <path class="ssd-wire" d="M40 70 H240 V130 H40 Z"/>
    <path class="sc-flow" d="M40 70 H240 V130 H40 Z" style="--sc-flow-dur:1.4s"/>
    <path class="ssd-wire" d="M40 190 H240 V250 H40 Z"/>
    <g class="ssd-fault" data-at="fault"><path class="ssd-spark" d="M140 176 L130 190 L146 192 L134 208"/><circle cx="140" cy="190" r="16" class="ssd-fault__ring"/></g>`;
  // panel 2: no dangerous current through the patient; limited stray current from the unit
  const p2 = `
    <g class="ssd-fig2">${person(196, 60, 1.6)}</g>
    <g class="ssd-noflow" data-at="pt"><path class="ssd-arrow-x" d="M150 150 H244"/><path class="ssd-cross" d="M182 132 L212 168 M212 132 L182 168"/></g>
    ${esuBox(28, 196, 104, 62)}
    <g class="ssd-stray" data-at="stray"><path d="M136 214 C160 204 176 206 196 198"/><path d="M136 236 C164 238 180 246 204 250"/><path d="M118 192 C122 172 132 166 148 160"/></g>`;
  // panel 3: the ESU used with a defibrillator and an ECG monitor
  const p3 = `
    ${esuBox(92, 40, 96, 56)}
    <g class="ssd-dev" data-at="defib"><rect x="22" y="160" width="110" height="70" rx="10"/><path class="ssd-bolt" d="M82 172 L66 198 H80 L70 222 L98 190 H84 L94 172 Z"/></g>
    <g class="ssd-dev" data-at="ecg"><rect x="148" y="160" width="110" height="70" rx="10"/><path class="ssd-ecg" d="M160 200 H182 L188 186 L196 214 L204 176 L212 206 L218 200 H246"/></g>
    <path class="ssd-link" d="M118 98 L82 158 M162 98 L202 158" data-at="defib"/>`;
  return stageScene({
    cls: 'ssd--ensure',
    draw: () => `${panel(40, 'p1 p2 p3', 'p1', 'conditions', p1)}${panel(340, 'p2 p3', 'p2', 'patient', p2)}${panel(640, 'p3', 'p3', 'devices', p3)}`,
    html: `
      ${tag(180, 452, 'normal and abnormal conditions', { cls: 'ssd-cap', anchor: 'c', at: 'p1 p2 p3' })}
      ${tag(180, 172, 'normal', { cls: 'ssd-mini', anchor: 'c', at: 'p1 p2 p3' })}
      ${tag(180, 292, 'abnormal', { cls: 'ssd-mini', anchor: 'c', at: 'p1 p2 p3' })}
      ${tag(278, 318, 'fault', { cls: 'ssd-chip ssd-chip--warn', anchor: 'c', at: 'fault' })}
      ${tag(480, 452, 'the patient · stray currents', { cls: 'ssd-cap', anchor: 'c', at: 'p2 p3' })}
      ${tag(780, 452, 'other electromedical devices', { cls: 'ssd-cap', anchor: 'c', at: 'p3' })}
      ${tag(717, 380, 'defibrillator', { cls: 'ssd-mini', anchor: 'c', at: 'defib' })}
      ${tag(843, 380, 'ECG monitor', { cls: 'ssd-mini', anchor: 'c', at: 'ecg' })}
      ${tag(780, 150, 'ESU', { cls: 'ssd-mini', anchor: 'c', at: 'p3' })}`,
  });
}

/* ------------------------------------------------------------------ BIO43: the symbols */
function symbolsScene() {
  return layers(
    photo({ src: 'img/lesson_esu.jpg', alt: '', motion: 'push', focus: [45, 55], dim: 0.55 }),
    stageScene({
      cls: 'ssd--symbols',
      draw: () => `
        <g class="ssd-tiles" data-at="sym">
          <rect class="ssd-tile" x="186" y="196" width="168" height="196" rx="16"/>${symbol('B', 210, 212, 120)}
          <rect class="ssd-tile" x="396" y="196" width="168" height="196" rx="16"/>${symbol('BF', 420, 212, 120)}
          <rect class="ssd-tile" x="606" y="196" width="168" height="196" rx="16"/>${symbol('CF', 630, 212, 120)}
        </g>`,
      html: `
        ${tag(270, 362, 'B', { cls: 'ssd-letter', anchor: 'c', at: 'sym' })}
        ${tag(480, 362, 'BF', { cls: 'ssd-letter', anchor: 'c', at: 'sym' })}
        ${tag(690, 362, 'CF', { cls: 'ssd-letter', anchor: 'c', at: 'sym' })}
        ${tag(480, 440, 'placed on the outside of electromedical devices', { cls: 'ssd-cap', anchor: 'c', at: 'placed' })}`,
    }),
  );
}

/* ------------------------------------------------------------------ BIO44-46: one symbol + key points */
function categoryScene(kind, title, items) {
  return bullets({
    place: 'right', title, items,
    over: stageScene({
      cls: `ssd--cat ssd--cat-${kind}`,
      draw: () => `
        <rect class="ssd-plate" x="94" y="118" width="310" height="310" rx="28"/>
        ${symbol(kind, 139, 130, 220, { handles: 'handles' })}
        ${kind !== 'B' ? '<g class="ssd-hring" data-hl="handles"><circle cx="148" cy="233" r="26"/><circle cx="350" cy="233" r="26"/></g>' : ''}`,
      html: tag(249, 394, kind, { cls: 'ssd-letter ssd-letter--big', anchor: 'c' }),
    }),
  });
}

/* ------------------------------------------------------------------ BIO47: universal colours */
// Fractions of img/lesson_esu.jpg measured for content/lessons/circuit.js
// (cut / coag button frames, on/off switch), placed at E.
const E = { x: 20, y: 138, w: 520, h: 292.5 };
const er = (x0, y0, x1, y1) => ({ x: +(E.x + x0 * E.w).toFixed(1), y: +(E.y + y0 * E.h).toFixed(1), w: +((x1 - x0) * E.w).toFixed(1), h: +((y1 - y0) * E.h).toFixed(1) });
const Z = { cut: er(0.142, 0.319, 0.320, 0.582), coag: er(0.517, 0.319, 0.685, 0.582), onoff: er(0.155, 0.644, 0.228, 0.783) };
function coloursScene() {
  const ring = (z, cls, hl) => `<rect class="ssd-ring ssd-ring--${cls}" x="${z.x - 5}" y="${z.y - 5}" width="${z.w + 10}" height="${z.h + 10}" rx="12" data-hl="${hl}"/>`;
  return stageScene({
    cls: 'ssd--colours',
    images: ['img/lesson_esu.jpg'],
    draw: () => `
      <defs><radialGradient id="ssd-soft" cx="50%" cy="46%" r="50%"><stop offset=".7" stop-color="#fff"/><stop offset=".92" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="ssd-esumask" maskUnits="userSpaceOnUse" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}"><rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" fill="url(#ssd-soft)"/></mask></defs>
      <image href="img/lesson_esu.jpg" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" mask="url(#ssd-esumask)"/>
      ${ring(Z.onoff, 'green', 'green')}${ring(Z.cut, 'cut', 'yellow')}${ring(Z.coag, 'coag', 'blue')}
      <g class="ssd-pedal" data-at="pedal">
        <rect class="ssd-pedal__base" x="606" y="250" width="316" height="176" rx="26"/>
        <g class="ssd-pedal__key ssd-pedal__key--cut" data-hl="cutl"><rect x="630" y="272" width="126" height="132" rx="16"/></g>
        <g class="ssd-pedal__key ssd-pedal__key--coag" data-hl="coagr"><rect x="772" y="272" width="126" height="132" rx="16"/></g>
        <path class="ssd-pedal__cable" d="M764 250 C764 214 724 200 660 196"/>
      </g>`,
    html: `
      ${tag(Z.onoff.x - 5, Z.onoff.y + Z.onoff.h + 30, '<span class="ssd-dt">green: </span>power on', { cls: 'ssd-cchip ssd-cchip--green', at: 'green' })}
      ${tag(Z.cut.x - 5, Z.cut.y - 26, '<span class="ssd-dt">yellow: </span>cutting', { cls: 'ssd-cchip ssd-cchip--cut', at: 'yellow' })}
      ${tag(Z.coag.x + Z.coag.w + 5, Z.coag.y - 26, '<span class="ssd-dt">blue: </span>coagulation', { cls: 'ssd-cchip ssd-cchip--coag ssd-cchip--up', anchor: 'r', at: 'blue' })}
      ${tag(693, 450, 'cut<span class="ssd-dt"> · left</span>', { cls: 'ssd-cchip ssd-cchip--cut', anchor: 'c', at: 'cutl' })}
      ${tag(835, 450, 'coag<span class="ssd-dt"> · right</span>', { cls: 'ssd-cchip ssd-cchip--coag', anchor: 'c', at: 'coagr' })}
      ${tag(872, 226, 'foot pedal', { cls: 'ssd-cap', anchor: 'c', at: 'pedal' })}`,
  });
}

/* ------------------------------------------------------------------ clips */
const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  bio41: c('6a1f51d3971ab9b0.wav', 17.751, 'BIO41', 'bio41', [
    [0.29, 4.86, 'Documents have been developed by the International Electrotechnical Commission, IEC,'],
    [5.3, 9.67, 'to provide guidelines, standards and regulations for electromedical equipment.'],
    [10.69, 13.3, 'Improved safety is the primary intention of these documents'],
    [13.3, 17.7, 'so that risk is minimized for both the patient and the surgical staff.'],
  ], [[2.0, 'iec'], [5.9, 'g'], [6.8, 's'], [7.5, 'r'], [10.69, 'safe'], [16.1, 'pt'], [17.1, 'staff']]),
  bio42: c('037891b25c67b8e7.wav', 37.253, 'BIO42', 'bio42', [
    [0.9, 3.3, 'The standards are derived in such a way'],
    [3.3, 6.84, 'as to ensure optimum safety under normal and abnormal conditions.'],
    [7.63, 12.24, 'An abnormal condition is defined as a situation where a fault has developed in the circuit.'],
    [13.8, 16.9, 'The regulations ensure that dangerous electrical currents'],
    [16.9, 18.48, 'do not travel through the body of the patient.'],
    [19.68, 23.6, 'Specific acceptable limits are also defined for stray currents'],
    [23.6, 25.59, 'which may leak out of the electrosurgical unit.'],
    [26.54, 30.9, 'Moreover, these regulations ensure that it is safe to use an ESU'],
    [31.25, 33.81, 'in conjunction with other electromedical devices,'],
    [34.19, 36.94, 'such as a defibrillator or an ECG monitor.'],
  ], [[0, 'p1', 13.8], [11.0, 'fault'], [13.8, 'p2', 26.5], [16.9, 'pt'], [21.7, 'stray'], [26.5, 'p3'], [34.6, 'defib'], [35.7, 'ecg']]),
  bio43: c('0ad67eb96939bb73.wav', 17.252, 'BIO43', 'bio43', [
    [0.29, 4.3, 'One aspect of these standards is the development of various symbols'],
    [4.3, 7.9, 'which are prominently placed on the outside of electromedical devices,'],
    [7.9, 9.43, 'including electrosurgical units.'],
    [10.7, 14.09, 'These symbols indicate the level and safety of the particular unit.'],
    [14.91, 17.2, 'Let’s look at these symbols and what they mean.'],
  ], [[3.4, 'sym'], [4.9, 'placed']]),
  bio44: c('64de19ecac9e8eab.wav', 19.002, 'BIO44', 'bio44', [
    [0.55, 4.38, 'Category B is the minimum category for electromedical equipment.'],
    [5.07, 9.87, 'It is constructed to be of a higher standard of safety than industrial or domestic equipment.'],
    [10.84, 14.02, 'It especially defines a minimally acceptable leakage current'],
    [14.5, 16.45, 'and the reliability of the ground connection'],
    [16.83, 18.95, 'in order to protect against electric shock.'],
  ], [[1.6, 'b1'], [5.6, 'b2'], [12.6, 'b3'], [15.3, 'b4'], [17.6, 'b5']]),
  bio45: c('3a52fcfc781912f5.wav', 30.158, 'BIO45', 'bio45', [
    [0.33, 4.23, 'A device with the BF symbol is considered to be electrically isolated.'],
    [4.86, 7.87, 'That is, the voltage is not referenced to ground.'],
    [9.1, 12.92, 'This greatly reduces current flow from the patient or active electrode'],
    [13.18, 15.34, 'to electrically grounded people or equipment.'],
    [16.5, 20.62, 'The maximum acceptable level of leakage current is also specified.'],
    [21.72, 24.48, 'Note that there are handles at the edge of the image.'],
    [25.41, 30.1, 'These indicate that the equipment will withstand the discharge energy of a defibrillator.'],
  ], [[2.9, 'b1'], [6.0, 'b2'], [9.4, 'b3'], [18.2, 'b4'], [23.2, 'handles', 27.0], [27.4, 'b5']]),
  bio46: c('b1f76a6d8c871b46.wav', 26.337, 'BIO46', 'bio46', [
    [0.2, 4.6, 'Category CF equipment has a more stringent maximum acceptable level'],
    [4.6, 7.41, 'of leakage current into patient-applied parts.'],
    [8.0, 11.62, 'The isolation between internal parts and live connections'],
    [11.88, 14.39, 'is also greater than BF level devices.'],
    [15.62, 19.74, 'This category is applicable to equipment which is in direct contact with the heart.'],
    [20.72, 23.4, 'Note again that the handles indicate'],
    [23.4, 26.2, 'that the equipment will withstand the discharge energy of a defibrillator.'],
  ], [[2.6, 'b1'], [8.3, 'b2'], [17.0, 'b3'], [21.3, 'handles', 24.0], [24.0, 'b4']]),
  bio47: c('edc54d8e7b5ac80b.wav', 37.704, 'BIO47', 'bio47', [
    [0.09, 3.69, 'There are also universal colours which are used as safety standards.'],
    [4.63, 9.14, 'In relation to the ESU, green indicates that the power is on.'],
    [10.55, 15.65, 'To distinguish between different electrosurgical modes, yellow indicates cutting,'],
    [15.98, 18.1, 'and blue indicates coagulation.'],
    [19.45, 21.5, 'For units activated by a foot pedal,'],
    [21.97, 25.28, 'the standard requires that the cut foot switch be on the left'],
    [25.7, 28.01, 'and the coagulation foot switch on the right.'],
    [29.19, 35.26, 'Standardizing these aspects of an ESU allows ease in familiarization from unit to unit'],
    [35.67, 37.34, 'and therefore improves safety.'],
  ], [[6.9, 'green'], [14.1, 'yellow'], [16.3, 'blue'], [20.4, 'pedal'], [23.3, 'cutl'], [26.1, 'coagr']]),
};

/* ------------------------------------------------------------------ glossary (1998 TERMS, verbatim; codes in brackets) */
const glossary = {
  esu: { code: 'E3' },
  leakage: { code: 'L2' },
  ground: { code: 'G2' },
  voltage: { code: 'V1' },
  current: { code: 'C7' },
  activeElectrode: { code: 'A1' },
  power: { code: 'P2' },
  cutting: { code: 'C9' },
  coagulation: { code: 'C5' },
};
// glossary edits (as in constant-voltage.js): "Also know as" -> "Also known as" (A1),
// "heamostatis" -> "haemostasis" and final period (C9).

/* ------------------------------------------------------------------ steps (one per 1998 movie, NEXT order) */
const steps = [
  {
    id: 'iec', movie: 'BIO41', title: 'IEC safety documents', heading: 'Equipment Safety Standards',
    clips: ['bio41'],
    scene: iecScene(),
    slide: [{ text: 'Documents have been developed by the International Electrotechnical Commission (IEC) to provide guidelines, standards and regulations for electromedical equipment. Improved safety is the primary intention of these documents so that risk is minimized for both the patient and the surgical staff.' }],
    alt: 'The International Electrotechnical Commission (IEC) and three documents: guidelines, standards and regulations. A safety shield and two figures, the patient and the surgical staff.',
  },
  {
    id: 'ensure', movie: 'BIO42', title: 'What the standards ensure', heading: 'Equipment Safety Standards',
    clips: ['bio42'],
    scene: ensureScene(),
    // 1998: the three paragraphs replaced each other (14 s and 13 s delays); here they accumulate.
    slide: [
      { text: 'The standards are derived in such a way as to ensure optimum safety under normal and abnormal conditions. An abnormal condition is defined as a situation where a fault has developed in the circuit.' },
      { text: 'The regulations ensure that dangerous electrical currents do not travel through the body of the patient. Specific acceptable limits are also defined for stray currents which may leak out of the electrosurgical unit.', at: 'p2 p3' },
      { text: 'Moreover, these regulations ensure that it is safe to use an [[ESU|esu]] in conjunction with other electromedical devices such as a defibrillator or ECG monitor.', at: 'p3' },
    ],
    alt: 'Three panels: a circuit under normal conditions and one with a fault; a patient through whom no dangerous current passes, beside a unit with limited stray currents; an ESU used together with a defibrillator and an ECG monitor.',
  },
  {
    id: 'symbols', movie: 'BIO43', title: 'Safety symbols', heading: 'Equipment Safety Standards',
    clips: ['bio43'],
    scene: symbolsScene(),
    slide: [
      { text: 'One aspect of these standards is the development of various symbols which are prominently placed on the outside of electromedical devices, including [[electrosurgical units|esu]].' },
      { text: 'These symbols indicate the level and safety of the particular unit. Let’s look at these symbols and what they mean.' },
    ],
    alt: 'An electrosurgical unit in the background and three safety symbols: B, a standing figure; BF, the figure in a box with handles at its sides; CF, a heart in a box with handles.',
  },
  {
    id: 'cat-b', movie: 'BIO44', title: 'Category B', heading: 'Category B',
    clips: ['bio44'],
    scene: categoryScene('B', 'Category B', [
      { text: 'the minimum category for electromedical equipment', at: 'b1' },
      { text: 'a higher standard of safety than industrial or domestic equipment', at: 'b2' },
      { text: 'a minimally acceptable leakage current', at: 'b3' },
      { text: 'reliability of the ground connection', at: 'b4' },
      { text: 'protects against electric shock', at: 'b5' },
    ]),
    slide: [{ text: 'Category B is the minimum category for electromedical equipment. It is constructed to be of a higher standard of safety than industrial or domestic equipment. It especially defines a minimally acceptable [[leakage current|leakage]] and the reliability of the [[ground|ground]] connection, in order to protect against electric shock.' }],
    alt: 'The category B symbol, a standing figure, with the key points: minimum category for electromedical equipment; higher standard of safety than industrial or domestic equipment; minimally acceptable leakage current; reliable ground connection; protection against electric shock.',
  },
  {
    id: 'cat-bf', movie: 'BIO45', title: 'Body floating (BF)', heading: 'Body Floating',
    clips: ['bio45'],
    scene: categoryScene('BF', 'Body Floating', [
      { text: 'electrically isolated', at: 'b1' },
      { text: 'the voltage is not referenced to ground', at: 'b2' },
      { text: 'reduces current flow to electrically grounded people or equipment', at: 'b3' },
      { text: 'maximum acceptable level of leakage current specified', at: 'b4' },
      { text: 'handles: withstands the discharge energy of a defibrillator', at: 'b5' },
    ]),
    slide: [
      { text: 'A device with the BF symbol is considered to be electrically isolated. That is, the [[voltage|voltage]] is not referenced to [[ground|ground]]; this greatly reduces [[current|current]] flow from the patient or [[active electrode|activeElectrode]] to electrically grounded people or equipment.' },
      { text: 'The maximum acceptable level of [[leakage current|leakage]] is also specified. Note that there are handles at the edge of the image; these indicate that the equipment will withstand the discharge energy of a defibrillator.' },
    ],
    alt: 'The BF symbol, a figure inside a box with a handle on each side; the handles light up as the narration describes them. Key points: electrically isolated; voltage not referenced to ground; reduced current flow to grounded people or equipment; maximum leakage current specified; withstands defibrillator discharge.',
  },
  {
    id: 'cat-cf', movie: 'BIO46', title: 'Cardiac floating (CF)', heading: 'Cardiac Floating',
    clips: ['bio46'],
    scene: categoryScene('CF', 'Cardiac Floating', [
      { text: 'a more stringent maximum acceptable level of leakage current into patient-applied parts', at: 'b1' },
      { text: 'greater isolation between internal parts and live connections than BF', at: 'b2' },
      { text: 'for equipment in direct contact with the heart', at: 'b3' },
      { text: 'handles: withstands the discharge energy of a defibrillator', at: 'b4' },
    ]),
    // 1998 rollovers here pointed at L2 and C7 but sat off the words; "leakage current" -> L2.
    slide: [
      { text: 'Category CF equipment has a more stringent maximum acceptable level of [[leakage current|leakage]] into patient-applied parts. The isolation between internal parts and live connections is also greater than BF level devices.' },
      { text: 'This category is applicable to equipment which is in direct contact with the heart. Note again that the handles indicate that the equipment will withstand the discharge energy of a defibrillator.' },
    ],
    alt: 'The CF symbol, a heart inside a box with a handle on each side. Key points: more stringent leakage current limit into patient-applied parts; greater isolation than BF; for equipment in direct contact with the heart; withstands defibrillator discharge.',
  },
  {
    id: 'colours', movie: 'BIO47', title: 'Universal colours and foot switches', heading: 'Universal Colours',
    clips: ['bio47'],
    scene: coloursScene(),
    slide: [
      { text: 'There are also universal colours which are used as safety standards. In relation to the [[ESU|esu]], green indicates that [[power|power]] is on. To distinguish between different electrosurgical modes, yellow indicates [[cutting|cutting]], and blue indicates [[coagulation|coagulation]].' },
      { text: 'For units activated by a foot pedal, the standard requires that the cut foot switch be on the left and the coagulation foot switch on the right. Standardizing these aspects of an [[ESU|esu]] allows ease in familiarization from unit to unit, and therefore improves safety.' },
    ],
    alt: 'An electrosurgical unit: the green power switch, the yellow cut control and the blue coag control are marked in turn. A two-pedal foot switch: cut on the left, coag on the right.',
  },
];

export default {
  id: 'safety-standards',
  progressId: 'lab.safety.standards',
  cover: 'img/area_biomed.jpg',
  css: new URL('./safety-standards.css', import.meta.url).href,
  sourceNote: 'Narration and on-screen text from the 1998 disc (BIO41–BIO47), kept as published in 1998: the standards content has not been updated. Symbols redrawn from the 1998 figures. Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
