// "Capacitive coupling": lesson module for #/lesson/capacitive-coupling (catalog id
// or.lap.capacitive). Lesson-module contract: web/modern/AUTHORING.md.
//
// Source: 1998 Director movies in their NEXT order (not numeric, verified in the
// Lingo): CLIN87, CLIN88, CLIN89, CLIN90, CLIN90B (video), CLIN92, CLIN91B (video),
// CLIN91, CLIN92B (video), CLIN93, CLIN96, CLIN97, CLIN98, CLIN99, CLIN100.
// CLIN100 is an invisible 7-frame bridge to URO1 (no content): it has no step.
// CLIN94/CLIN95 (hybrid-cannula drafts) are unreachable in 1998: not authored.
// Completion: gcapacitive 0->1 CLIN87 ... ->6 CLIN99 (here: the last step).
//
// Narration and video = the ORIGINAL media. Captions: whisper (tools/modern_transcribe.sh)
// cross-checked against a second word-timed whisper pass and the on-screen text,
// re-timed to the word timestamps (clip-local / video seconds). Fixed mishearings:
// "Monopoly technology" -> "Monopolar technology", "full duration" -> "fulguration",
// and the truncated lap19 / CLIN91B drafts (completed from the word-timed pass).
// On-screen text (`slide`, diagram labels) is verbatim from the richtext members.
//
// Interactions in 1998: the glossary hot-words (`texthighlight`) of CLIN87, CLIN89,
// CLIN90, CLIN93, CLIN96, CLIN97 and the sprite scripts of CLIN98/CLIN99 -> [[links]]
// on the same words (labels that were hot-words are repeated as a legend line in the
// slide panel so they stay clickable); the VCR controls of the three video movies ->
// the player's own video controls. CLIN91/CLIN92 carry copies of texthighlight that
// are never called from their score: no links there, as in 1998.
//
// Scenes: SVG drawn with ./direct-coupling.lap.mjs (the shared laparoscopic kit) and
// bespoke diagrams below (parallel-plate and cylindrical capacitor, waveforms,
// monopolar vs bipolar). The animated 1998 CC-* sequences (current induced into the
// cannula, escaping through a metal anchor or into tissue past a plastic anchor) are
// redrawn with the toolkit flow helper on narration beats.

import { diagram, compare, svg } from '../../lib/scenes.js';
import * as L from './direct-coupling.lap.mjs';

const { PORT: P, C: K } = L;

/* ------------------------------------------------------------------ clips */
const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  lap17: c('aa78d38a93e546a8.wav', 15.836, 'CLIN87', 'lap17', [
    [0.1, 5.4, 'The third and final hazard in electrosurgical laparoscopy is capacitive coupling.'],
    [6.0, 9.8, 'This is the most misunderstood aspect of laparoscopic electrosurgery.'],
    [10.0, 13.1, 'Because of this, precautions are often not taken'],
    [13.2, 15.8, 'to avoid injury due to capacitive coupling.'],
  ], [[0.8, 'act'], [4.0, 'cc'], [6.0, 'l1'], [10.0, 'l2']]),
  lap18: c('7e71edfa3a0dc8ef.wav', 13.607, 'CLIN88', 'lap18', [
    [0.0, 3.0, 'Recall that we discussed the concept of a capacitor,'],
    [3.1, 7.5, 'which consisted of two parallel conductors separated by an insulator.'],
    [7.7, 10.8, 'A capacitor’s impedance to the flow of current decreases'],
    [10.9, 13.6, 'as the gap between the conductors decreases.'],
  ], [[4.2, 'plates', 7.6], [6.6, 'gapx', 7.6], [7.7, 'flowx'], [10.9, 'gap']]),
  lap19: c('cbd85b3963ae4f5e.wav', 21.066, 'CLIN89', 'lap19', [
    [0.0, 4.4, 'A laparoscopic instrument can function very well as a cylindrical capacitor,'],
    [4.5, 7.4, 'since it has two concentric metal conductors'],
    [7.5, 10.4, 'separated by a thin layer of insulation.'],
    [11.5, 13.6, 'Here we see the two conductive materials'],
    [13.6, 16.3, 'as the active electrode and the metal cannula.'],
    [16.5, 20.6, 'Each is separated by the electrode insulation and air.'],
  ], [[3.0, 'cyl'], [5.3, 'conc', 8.7], [8.7, 'ins', 11.4], [11.5, 'side'], [13.9, 'ae'], [15.5, 'mc'], [18.1, 'ei'], [20.0, 'air']]),
  c19b: c('7f79e49d02eb7ea6.wav', 16.733, 'CLIN90', '19b', [
    [0.1, 5.2, 'Recall that the applied voltage oscillates at approximately 300 000 Hz.'],
    [6.4, 10.9, 'The capacitance, or the ability to induce a current between these conductive plates,'],
    [11.2, 14.0, 'is increased by the very high frequencies of the applied voltage'],
    [14.1, 16.6, 'and the large area of the cannula.'],
  ], [[1.5, 'waves'], [6.6, 'z'], [12.3, 'f'], [15.1, 'c']]),
  lap19d: c('d49c34a090956bb3.wav', 14.652, 'CLIN92', 'lap19d', [
    [0.1, 3.2, 'In the most dangerous scenario of a plastic anchor,'],
    [3.2, 5.8, 'the capacitive currents do not flow'],
    [5.9, 8.7, 'until the cannula comes into contact with tissue.'],
    [8.8, 12.5, 'In this case, the current travels through a much smaller area'],
    [12.6, 14.4, 'and can cause unintended burns.'],
  ], [[0, 'act'], [2.1, 'pa'], [3.4, 'cap'], [4.3, 'noflow'], [6.0, 'touch'], [7.2, 'tissue'], [9.8, 'path'], [11.9, 'small'], [13.2, 'burn']]),
  lap19c1: c('1f9ad6a9e766b054.wav', 16.501, 'CLIN91', 'lap19c1', [
    [0.1, 2.7, 'All metal cannuli should be used for preference'],
    [2.8, 5.4, 'to reduce injury from capacitive currents.'],
    [5.8, 10.9, 'The all metal cannula can safely disperse these currents over its large area.'],
    [11.0, 14.3, 'The capacitive currents then return to the dispersive electrode'],
    [14.4, 16.0, 'via the abdominal wall.'],
  ], [[0, 'act'], [0.2, 'mc'], [3.8, 'cap'], [7.4, 'disperse'], [12.3, 'pad']]),
  lap20a: c('72d2650f5adc3139.wav', 5.062, 'CLIN93', 'Lap20a', [
    [0.1, 4.9, 'To varying extents, capacitance always exists in laparoscopic electrosurgery.'],
  ], [[0, 'act'], [1.6, 'cap']]),
  lap21: c('89c42cea7d439bcc.wav', 48.866, 'CLIN96', 'lap21', [
    [0.1, 4.9, 'However, there are precautions which can be taken to minimize capacitive currents.'],
    [5.5, 10.4, 'A good understanding of capacitance is the first step in minimizing these currents.'],
    [10.8, 14.4, 'Electrosurgical modes such as coagulation, fulguration'],
    [14.4, 19.8, 'and blended currents with a low duty cycle employ high peak voltages.'],
    [20.3, 24.5, 'These high peak voltages increase the peak magnitude of capacitive currents'],
    [24.6, 28.4, 'in the same way that increasing the voltage on a resistive element'],
    [28.5, 31.2, 'increases the resulting current.'],
    [31.6, 35.0, 'Therefore, it is best to minimize the use of coagulation'],
    [35.1, 39.6, 'and/or fulguration modes when cutting is desired.'],
    [40.2, 44.6, 'Also, when coagulation modes are used, use short bursts of current,'],
    [44.7, 48.8, 'minimizing the activation time and reducing the heat generated.'],
  ], [[5.5, 'p1'], [5.5, 'u'], [10.8, 'modes'], [18.1, 'peak'], [20.3, 'capc'], [31.6, 'p2'], [33.1, 'minimize', 40.2], [40.2, 'p3'], [43.2, 'bursts']]),
  lap24a: c('b344199278b6b589.wav', 6.548, 'CLIN97', 'Lap24a', [
    [0.2, 3.3, 'Though most laparoscopic electrosurgery is monopolar,'],
    [3.4, 6.4, 'there are many opportunities to employ bipolar electrosurgery.'],
  ], [[2.1, 'mono'], [4.9, 'bi']]),
  lap98: c('7ee3061c82ae03e4.wav', 31.187, 'CLIN98', 'lap98', [
    [0.0, 3.9, 'This is preferable as it minimizes stray capacitive currents.'],
    [4.0, 6.9, 'Capacitive currents generated in the active line'],
    [7.0, 9.9, 'are cancelled by those in the return line.'],
    [10.0, 12.9, 'Therefore, using bipolar surgery'],
    [13.0, 16.6, 'is one of the best ways to avoid this problem in electrosurgery.'],
    [17.0, 20.8, 'Monopolar technology is not entirely avoidable, however,'],
    [21.1, 22.9, 'as bipolar can only traverse tissue'],
    [23.0, 25.4, 'between two electrodes in close proximity.'],
    [26.5, 29.9, 'Therefore, the correct precautions must be taken.'],
  ], [[0, 'act'], [2.3, 'stray', 9.7], [6.3, 'aline'], [9.1, 'rline'], [9.7, 'cancel'], [21.7, 'jaws']]),
  lap25: c('71d3006f0e484a8a.wav', 13.214, 'CLIN99', 'lap25', [
    [0.0, 3.5, 'Monopolar technology is not entirely avoidable, however,'],
    [3.6, 6.3, 'as bipolar surgery cannot cut down into tissue,'],
    [6.4, 10.0, 'but can only traverse tissue between two active electrodes.'],
    [10.2, 13.1, 'Therefore, appropriate precautions must be taken.'],
  ], [[0, 'act'], [0.4, 'mono'], [3.8, 'bip'], [7.1, 'between']]),
};

/* ------------------------------------------------------------------ glossary (1998 TERMS, verbatim; Mac Roman quotes restored) */
const glossary = {
  cc: { code: 'C2' },
  es: { code: 'E1' },
  active: { code: 'A1' },
  voltage: { code: 'V1' },
  spray: { code: 'S4' },
  capacitance: { code: 'C1' },
  lap: { code: 'L1' },
  coag: { code: 'C5' },
  fulg: { code: 'F2' },
  cutting: { code: 'C9' },
  current: { code: 'C7' },
  mono: { code: 'M1' },
  bi: { code: 'B1' },
};

/* ------------------------------------------------------------------ scene helpers */
const D = (draw, o = {}) => diagram({ defs: L.defs(), draw: () => draw(svg), ...o });
const Z = (draw) => diagram({ defs: L.defs(), viewBox: L.ZOOM, draw: () => L.zoomed(draw(svg)) });
const TIP = 250;
const tipPt = P.P(TIP);
const activeFlow = (at = 'act') => L.flow(`M-330 0 L${TIP - 10} 0`, K.teal, { at });
const tipGlow = (at = 'act') => L.glow(tipPt[0] - 4, tipPt[1] + 4, 26, 18, 'teal', { at });
const induced = (at) => L.induce(-92, 140, {}, { at });
const cannulaStray = (at) => `${L.flow('M140 12.7 L-96 12.7', K.amber, { at, cls: 'lap-flow--thin', speed: 1.5 })}${L.flow('M140 -12.7 L-96 -12.7', K.amber, { at, cls: 'lap-flow--thin', speed: 1.5 })}`;

/** Cross-section of the instrument in its cannula: core (active electrode), insulation, air, metal cannula. */
function crossSection(cx, cy, k = 1, o = {}) {
  const R = (v) => +(v * k).toFixed(1);
  const rays = [];
  if (o.induce) for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, c0 = Math.cos(a), s0 = Math.sin(a); rays.push(`<path style="--i:${i % 6}" d="M${(cx + c0 * R(47)).toFixed(1)} ${(cy + s0 * R(47)).toFixed(1)} L${(cx + c0 * R(63)).toFixed(1)} ${(cy + s0 * R(63)).toFixed(1)}"/>`); }
  return `<g class="cc-xs">
    <circle class="cc-xs__air" cx="${cx}" cy="${cy}" r="${R(66)}" data-hl="${o.airHl || 'airx'}"/>
    <circle class="cc-xs__can" cx="${cx}" cy="${cy}" r="${R(73)}" stroke-width="${R(14)}" data-hl="${o.canHl || 'conc'}"/>
    <circle class="cc-xs__ins" cx="${cx}" cy="${cy}" r="${R(37)}" stroke-width="${R(14)}" data-hl="${o.insHl || 'ins'}"/>
    <circle class="cc-xs__core" cx="${cx}" cy="${cy}" r="${R(30)}" data-hl="${o.coreHl || 'conc'}"/>
    <ellipse cx="${(cx - R(10)).toFixed(1)}" cy="${(cy - R(12)).toFixed(1)}" rx="${R(12)}" ry="${R(7)}" fill="#fff" opacity=".35"/>
    ${rays.length ? `<g class="lap-induce"${L.cue({ at: o.induce })}>${rays.join('')}</g>` : ''}
  </g>`;
}

/* ------------------------------------------------------------------ scenes */
// CLIN87: the active instrument in a metal cannula; current is induced across the
// insulation into the cannula (amber dashes) - the subject of the lesson.
function sceneIntro() {
  return Z(() => L.portScene({
    cannula: 'metal', anchor: null, tip: TIP, energ: 'cc',
    inner: `${activeFlow()}${induced('cc')}${cannulaStray('cc')}`,
    front: `${tipGlow()}${L.tag(...P.P(70, 14), 470, 330, 'capacitive coupling', { at: 'cc', tone: 'amber', anchor: 'end' })}`,
  }));
}

// CLIN88: the parallel-plate capacitor; the gap narrows and widens, C ~ area / distance.
function scenePlates() {
  const Y = 300;
  const top = `<g class="cc-plate" data-hl="plates"><path d="M570 -30 L810 -30 L850 -14 L610 -14 Z" fill="url(#lap-steel-h)"/><path d="M610 -14 L850 -14 L850 0 L610 0 Z" fill="url(#lap-steel)"/><rect x="716" y="-84" width="16" height="62" rx="4" fill="url(#lap-steel-h)"/></g>`;
  const bot = `<g class="cc-plate" data-hl="plates"><path d="M570 -16 L810 -16 L850 0 L610 0 Z" fill="url(#lap-steel-h)"/><path d="M610 0 L850 0 L850 14 L610 14 Z" fill="url(#lap-steel)"/><rect x="716" y="14" width="16" height="62" rx="4" fill="url(#lap-steel-h)"/></g>`;
  const xs = [630, 660, 690, 720, 750, 780, 810];
  return D(() => `
    <rect class="cc-gap" x="600" y="${Y - 30}" width="250" height="60" rx="4" data-hl="gapx"/>
    <g class="cc-top" transform="translate(0 ${Y - 24})">${top}</g>
    <g class="cc-bot" transform="translate(0 ${Y + 24})">${bot}</g>
    <g class="cc-gapflow" data-at="flowx">${xs.map((x) => `<path d="M${x} ${Y - 20} L${x} ${Y + 6}"/>`).join('')}</g>
    <g class="cc-formula">
      <text class="cc-C" x="200" y="${Y + 24}" text-anchor="middle">C</text>
      <text class="cc-sym" x="276" y="${Y + 14}" text-anchor="middle">~</text>
      <text class="cc-num" x="390" y="${Y - 14}" text-anchor="middle">area</text>
      <path class="cc-bar" d="M318 ${Y} L462 ${Y}"/>
      <text class="cc-den" x="390" y="${Y + 36}" text-anchor="middle">distance</text>
    </g>
    ${L.tag(842, Y - 34, 900, 196, 'metal plates', { anchor: 'end', hl: 'plates' })}
    ${L.tag(700, Y, 640, 438, 'insulation (air gap)', { anchor: 'start', hl: 'gapx' })}`, {
    update: (t, api, el) => {
      if (!el) return;
      const g = api.beats.has('gap') && !api.reduced ? 48 + 20 * Math.sin((t - 10.9) * 2.4) : 48;
      el.querySelector('.cc-top').setAttribute('transform', `translate(0 ${Y - g / 2})`);
      el.querySelector('.cc-bot').setAttribute('transform', `translate(0 ${Y + g / 2})`);
      const gapEl = el.querySelector('.cc-gap'); gapEl.setAttribute('y', Y - g / 2); gapEl.setAttribute('height', g);
      el.querySelectorAll('.cc-gapflow path').forEach((p) => p.setAttribute('d', `M${p.getAttribute('d').split(' ')[0].slice(1)} ${Y - g / 2 + 3} L${p.getAttribute('d').split(' ')[0].slice(1)} ${Y + g / 2 - 17}`));
      el.querySelector('.cc-gapflow').style.setProperty('--cc-k', Math.min(1, 30 / g).toFixed(2));
      el.querySelector('.cc-C').style.fontSize = `${(84 * 48 / g).toFixed(1)}px`;
      el.querySelector('.cc-den').style.fontSize = `${(30 * g / 48).toFixed(1)}px`;
    },
  });
}

// CLIN89: the cylindrical capacitor, in cross-section (top) and along the instrument (bottom).
function sceneCylinder() {
  const side = `<g transform="translate(905 392) rotate(180) scale(1.5)">
      ${L.cannulaLocal({ s0: 60, s1: 300 })}
      <g data-hl="ae">${L.electrodeLocal({ s0: -60, handle: null, st: 500 })}</g>
      <rect class="lap-ring" x="64" y="-13" width="232" height="26" rx="6" data-hl="air"/>
    </g>`;
  return D(() => `
    <g data-at="cyl">${crossSection(480, 215, 1)}
      ${L.tag(454, 179, 330, 140, 'insulation', { anchor: 'end', hl: 'ins' })}
      ${L.tag(519, 166, 640, 135, 'air gap', {})}
      ${L.tag(550, 228, 652, 262, 'metal cannula', { hl: 'conc' })}
      ${L.tag(474, 216, 330, 270, 'active electrode', { anchor: 'end', hl: 'conc' })}</g>
    <g data-at="side">${side}
      ${L.tag(172, 392, 150, 462, 'active electrode', { anchor: 'middle', hl: 'ae', at: 'ae' })}
      ${L.tag(340, 382, 390, 462, 'insulation', { anchor: 'middle', at: 'ei' })}
      ${L.tag(560, 377, 540, 462, 'air', { anchor: 'middle', at: 'air' })}
      ${L.tag(725, 372, 730, 462, 'metal cannula', { anchor: 'middle', at: 'mc' })}</g>`);
}

// CLIN90: the ESU waveforms (cut, forced coag, spray coag) and Z ~ 1 / cf.
function sceneFrequency() {
  const scope = (x, y, w, hh, label, wave, tone) => `<g class="cc-scope"><text class="cc-scope__k" x="${x + w / 2}" y="${y - 12}" text-anchor="middle">${label}</text><rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14"/><path class="cc-scope__grid" d="M${x + 14} ${y + hh / 2} H${x + w - 14} M${x + w / 2} ${y + 12} V${y + hh - 12}"/>${wave}</g>`;
  return D((h) => `
    <g data-at="waves">
      ${scope(330, 122, 300, 140, 'cut', h.wave('sine', { x: 346, y: 134, w: 268, h: 116, cycles: 12, tone: 'cut' }))}
      ${scope(40, 300, 300, 140, 'forced coag', h.wave('burst', { x: 56, y: 312, w: 268, h: 116, cycles: 3, duty: 0.32, carrier: 7, tone: 'coag', phase: 0.05 }))}
      ${scope(620, 300, 300, 140, 'spray coag', h.wave('damped', { x: 636, y: 312, w: 268, h: 116, cycles: 5, carrier: 2.5, decay: 0.3, tone: 'coag', phase: 0.02 }))}
    </g>
    <g class="cc-z" data-at="z">
      <text x="440" y="392" text-anchor="middle" class="cc-z__big">Z ~</text>
      <text x="520" y="362" text-anchor="middle" class="cc-z__n">1</text>
      <path d="M488 376 H552" class="cc-bar"/>
      <text x="520" y="412" text-anchor="middle" class="cc-z__n"><tspan data-hl="c">c</tspan><tspan data-hl="f">f</tspan></text>
    </g>`);
}

// CLIN92: plastic anchor, metallic cannula: no path through the wall until the cannula
// touches tissue; then the current concentrates at a small contact area.
function scenePlastic() {
  const cp = L.CONTACT;
  return Z(() => L.portScene({
    cannula: 'metal', anchor: 'plastic', tip: TIP, touch: 'touch', touchHl: 'tissue', energ: 'cap',
    inner: `${activeFlow()}${induced('cap')}${cannulaStray('cap')}<rect class="lap-ring lap-ring--amber" x="-20" y="-34" width="84" height="68" rx="10" data-hl="noflow"/>`,
    front: `${tipGlow()}
      ${L.flow(`M${P.pt(120, -13)} L${cp[0]} ${cp[1]} L${cp[0] + 4} ${cp[1] + 26}`, K.amber, { at: 'path' })}
      ${L.glow(cp[0] + 2, cp[1] + 6, 34, 22, 'amber', { at: 'small' })}
      ${L.hazard(cp[0] + 2, cp[1] + 6, { at: 'burn' })}
      ${L.tag(...P.P(-60, 16), 585, 175, 'metallic cannula', { anchor: 'end' })}
      ${L.tag(...P.P(-14, -30), 915, 160, 'plastic anchor', { hl: 'pa', anchor: 'end' })}`,
  }));
}

// CLIN91: metal cannula, metallic anchor: the induced current spreads over the large
// area and returns to the dispersive electrode through the abdominal wall.
function sceneMetal() {
  return Z(() => L.portScene({
    cannula: 'metal', anchor: 'metal', tip: TIP, energ: 'cap',
    back: L.wallDispersal('disperse'),
    inner: `${activeFlow()}${induced('cap')}${cannulaStray('cap')}`,
    front: `${tipGlow()}
      ${L.tag(...P.P(-60, 16), 585, 175, 'metal cannula', { anchor: 'end', hl: 'mc' })}
      ${L.tag(...P.P(-14, -30), 915, 160, 'metallic anchor', { anchor: 'end' })}
      ${L.tag(840, L.TOP(840) - 10, 900, 330, 'dispersive electrode', { anchor: 'end', at: 'pad', minor: true })}`,
  }));
}

// CLIN93: capacitance always exists: the cross-section with current induced across it.
function sceneAlways() {
  return D(() => `<g class="cc-glowcore">${L.glow(480, 300, 190, 190, 'teal', { at: 'act' })}</g>${crossSection(480, 300, 2.2, { induce: 'cap', canHl: 'cap' })}`);
}

// CLIN96: the precautions, acted out: capacitance -> high peak voltages of coagulation
// modes -> larger peak capacitive currents -> prefer cutting, short bursts.
function scenePrecautions() {
  const panel = (x, y, w, hh, o = {}) => `<rect class="cc-panel" x="${x}" y="${y}" width="${w}" height="${hh}" rx="16"${L.cue(o)}/>`;
  return D((h) => `
    <g class="cc-pre-main"><g data-at="u">${panel(40, 130, 210, 300)}${crossSection(145, 250, 0.95, { induce: 'u' })}<text class="cc-cap" x="145" y="400" text-anchor="middle">capacitance</text></g>
    <g data-at="modes">
      ${panel(270, 130, 420, 300)}
      <rect class="lap-ring" x="274" y="134" width="412" height="138" rx="14" data-hl="minimize"/>
      <text class="cc-cap" x="290" y="162">cutting</text>
      ${h.wave('sine', { x: 290, y: 170, w: 380, h: 90, cycles: 10, amp: 0.38, tone: 'cut' })}
      <text class="cc-cap" x="290" y="300">coagulation</text>
      ${h.wave('burst', { x: 290, y: 308, w: 380, h: 110, cycles: 3, duty: 0.25, carrier: 5, amp: 0.95, tone: 'coag', phase: 0.04 })}
      <g data-at="peak"><path class="cc-peak" d="M290 311 H670 M290 415 H670"/><text class="cc-peakk" x="672" y="296" text-anchor="end">high peak voltages</text></g>
    </g>
    <g data-at="capc">
      ${panel(710, 130, 210, 300)}
      <text class="cc-cap" x="815" y="162" text-anchor="middle">capacitive currents</text>
      <text class="cc-cap cc-cap--sm" x="730" y="196">cutting</text>
      ${h.wave('sine', { x: 730, y: 200, w: 170, h: 60, cycles: 5, amp: 0.35, tone: 'cut' })}
      <text class="cc-cap cc-cap--sm" x="730" y="290">coagulation</text>
      ${h.wave('burst', { x: 730, y: 296, w: 170, h: 110, cycles: 2, duty: 0.3, carrier: 4, amp: 0.95, tone: 'coag', phase: 0.06 })}
    </g></g>
    <g data-at="bursts" class="cc-bursts">
      <rect class="cc-panel cc-panel--solid" x="40" y="130" width="880" height="300" rx="16"/>
      <text class="cc-cap" x="80" y="190">short bursts of current</text>
      <path class="cc-axis" d="M80 360 H880"/>
      ${[0, 1, 2, 3, 4].map((i) => `<rect class="cc-burst" style="--i:${i}" x="${110 + i * 160}" y="250" width="56" height="110" rx="6"/>`).join('')}
      <text class="cc-cap cc-cap--sm" x="880" y="392" text-anchor="end">activation time</text>
    </g>`);
}

// CLIN97: monopolar (current through the patient to the dispersive electrode) and bipolar
// (current only between the two jaws).
const miniMono = () => D(() => `
  <rect class="cc-body" x="40" y="150" width="400" height="110" rx="40"/>
  <rect x="300" y="262" width="110" height="12" rx="4" fill="#3c4a54" stroke="#7d8d96"/>
  <g transform="translate(150 -90) rotate(90) scale(1.6)">${L.electrodeLocal({ s0: 0, handle: null, st: 150, o: 0 })}</g>
  ${L.flow('M150 154 C170 200 280 240 340 262', K.teal, { at: 'mono', cls: 'lap-flow--thin' })}
  ${L.flow('M150 154 C190 230 320 230 380 262', K.teal, { at: 'mono', cls: 'lap-flow--thin', speed: 1.4 })}
  ${L.flow('M150 154 C140 220 260 262 310 262', K.teal, { at: 'mono', cls: 'lap-flow--thin', speed: 1.7 })}
  ${L.tag(355, 276, 355, 298, 'dispersive electrode', { anchor: 'middle', minor: true })}`, { viewBox: '0 0 480 300' });
const miniBi = () => D(() => `
  <rect class="cc-body" x="40" y="150" width="400" height="110" rx="40"/>
  <g transform="translate(240 -90) rotate(90) scale(1.6)">${L.bipolarLocal({ s0: -10, handle: 0, st: 150 })}</g>
  <ellipse cx="240" cy="150" rx="34" ry="14" fill="url(#lap-glow-teal)" data-at="bi"/>
  ${L.flow('M222 151 C226 174 254 174 258 151', K.teal, { at: 'bi', cls: 'lap-flow--thin', speed: 0.8 })}`, { viewBox: '0 0 480 300' });

// CLIN98: bipolar forceps in the cannula: the active and return lines carry opposite
// currents, so the currents they induce in the cannula cancel.
function sceneBipolar() {
  return Z(() => L.portScene({
    cannula: 'metal', anchor: 'metal', tip: TIP, bipolar: true,
    inner: `${L.flow(`M-330 -3.5 L${TIP - 14} -3.5`, K.teal, { at: 'act', cls: 'lap-flow--thin' })}${L.flow(`M${TIP - 14} 3.5 L-330 3.5`, K.blue, { at: 'act', cls: 'lap-flow--thin' })}
      <g class="cc-cancel">${L.induce(-92, 140, { re: 8, rc: 10.5 }, { at: 'stray' })}</g>`,
    front: `${L.glow(tipPt[0] - 6, tipPt[1] + 4, 30, 20, 'teal', { at: 'jaws' })}
      ${L.tag(...P.P(-60, 16), 585, 175, 'active line', { at: 'aline' })}
      ${L.tag(...P.P(-60, -16), 915, 160, 'return line', { at: 'rline', tone: 'blue', anchor: 'end' })}
      <circle class="lap-ring" cx="${tipPt[0] - 2}" cy="${tipPt[1]}" r="26" data-hl="jaws"/>`,
  }));
}

// CLIN99: monopolar current spreads from the tip through the patient to the dispersive
// electrode; inset: bipolar current only traverses the tissue between the two jaws.
function sceneMonopolar() {
  const [tx, ty] = tipPt;
  const body = `M${tx} ${ty} C${tx + 120} ${ty + 70} 760 520 880 430 S${900} ${L.TOP(880) + 40} 860 ${L.TOP(860) + 6}`;
  return D(() => `${L.portScene({
    cannula: 'metal', anchor: 'metal', tip: TIP,
    inner: activeFlow('mono'),
    front: `${tipGlow('mono')}
      ${L.flow(body, K.teal, { at: 'mono', cls: 'lap-flow--thin', speed: 2.2 })}
      ${L.glow(860, L.TOP(860) - 4, 70, 22, 'teal', { at: 'mono', rot: 14 })}
      <g class="cc-inset" data-at="bip">
        <circle cx="500" cy="118" r="92" class="cc-inset__frame"/>
        <rect x="420" y="128" width="160" height="40" rx="16" class="cc-body"/>
        <g transform="translate(500 38) rotate(90)">${L.bipolarLocal({ s0: -20, handle: -10, st: 90 })}</g>
        ${L.flow('M490 130 C494 142 506 142 510 130', K.teal, { at: 'between', cls: 'lap-flow--thin', speed: 0.8 })}
        ${L.glow(500, 132, 26, 12, 'teal', { at: 'between' })}
        <text class="cc-cap" x="500" y="196" text-anchor="middle">bipolar</text>
      </g>`,
  })}`);
}

/* ------------------------------------------------------------------ steps */
const vid = (src, dur, source, captions) => ({ src, w: 320, h: 240, dur, source, captions });

const steps = [
  {
    id: 'intro', movie: 'CLIN87', title: 'Capacitive coupling', heading: '3. Capacitive Coupling',
    clips: ['lap17'],
    scene: sceneIntro(),
    slide: [
      { text: 'This is the most misunderstood aspect of laparoscopic [[electrosurgery|es]].', at: 'l1' },
      { text: 'Because of this, precautions are often not taken to avoid injury due to [[capacitive coupling|cc]].', at: 'l2' },
    ],
    alt: 'An active electrode in a metal cannula inside the abdomen. While the electrode is active, amber dashes show current being induced across the insulation into the cannula: capacitive coupling.',
  },
  {
    id: 'capacitor', movie: 'CLIN88', title: 'The capacitor', heading: 'The capacitor',
    clips: ['lap18'],
    scene: scenePlates(),
    slide: [{ text: 'Recall that we discussed the concept of a capacitor, which consisted of two parallel conductors separated by an insulator.' }],
    alt: 'Two parallel metal plates separated by an air gap, beside the relation C ~ area / distance. As the gap narrows the C grows and more current is shown crossing the gap; as it widens the C shrinks.',
  },
  {
    id: 'cylinder', movie: 'CLIN89', title: 'A cylindrical capacitor', heading: 'A cylindrical capacitor',
    clips: ['lap19'],
    scene: sceneCylinder(),
    slide: [
      { text: 'The laparoscope can function very well as a cylindrical capacitor.' },
      { text: '[[active electrode|active]] · insulation · air gap · metal cannula', at: 'side' },
    ],
    alt: 'Top: a cross-section of the instrument in its cannula, rings from the centre outwards: active electrode, insulation, air gap, metal cannula. Bottom: the same instrument seen from the side, labelled active electrode, insulation, air and metal cannula.',
  },
  {
    id: 'frequency', movie: 'CLIN90', title: 'Frequency and capacitance', heading: 'High frequency',
    clips: ['c19b'],
    scene: sceneFrequency(),
    slide: [
      { text: 'Recall that the applied [[voltage|voltage]] oscillates at approximately 300 000 Hz.' },
      { text: 'cut · forced coag · [[spray coag|spray]]', at: 'waves' },
      { text: 'Z ~ 1 / cf', formula: true, at: 'z' },
    ],
    alt: 'Three oscilloscope traces of the electrosurgical voltage: cut (a continuous sine wave), forced coag (interrupted bursts) and spray coag (isolated spikes), and the relation Z ~ 1 / cf, with c and f highlighted as the narration mentions frequency and the cannula’s area.',
  },
  {
    id: 'demo-bulb', movie: 'CLIN90B', title: 'Demonstration: the field', heading: 'Demonstration',
    video: vid('CLIN90B.mp4', 15.233, 'clin90b.mov', [
      [0.0, 4.1, 'As can be seen in this demonstration,'],
      [4.2, 9.9, 'an activated laparoscopic electrode can produce a significant electromagnetic field'],
      [10.2, 13.7, 'and capacitance to cause this fluorescent bulb to illuminate.'],
    ]),
    alt: 'Original 1998 video: a laparoscopic electrode is activated near a fluorescent tube held in a gloved hand; the tube lights up.',
  },
  {
    id: 'plastic-anchor', movie: 'CLIN92', title: 'Plastic anchor, metallic cannula', heading: 'Plastic anchor, metallic cannula',
    clips: ['lap19d'],
    scene: scenePlastic(),
    alt: 'A metallic cannula held by a plastic anchor. Current induced in the cannula cannot pass through the plastic anchor into the abdominal wall; when a loop of bowel touches the cannula, the current flows into it through the small contact point, marked with a pulsing red ring.',
  },
  {
    id: 'demo-plastic', movie: 'CLIN91B', title: 'Demonstration: plastic anchor', heading: 'Demonstration: plastic anchor',
    video: vid('CLIN91B.mp4', 15.7, 'clin91b.mov', [
      [0.0, 3.3, 'With the plastic anchor essentially isolating'],
      [3.3, 5.9, 'the laparoscopic instrument from the abdominal wall,'],
      [6.0, 10.8, 'the capacitive current has no safe path to the dispersive electrode.'],
      [11.0, 14.9, 'This may result in arcing from the cannula, as shown.'],
    ]),
    alt: 'Original 1998 video: an activated laparoscopic instrument passes through a cannula held in a block of meat on a bench; arcing appears from the cannula.',
  },
  {
    id: 'metal-anchor', movie: 'CLIN91', title: 'Metal cannula, metallic anchor', heading: 'Metal cannula, metallic anchor',
    clips: ['lap19c1'],
    scene: sceneMetal(),
    alt: 'An all-metal trocar: metal cannula and metallic anchor. Current induced in the cannula spreads over the anchor’s large area into the abdominal wall and flows through the wall to the dispersive electrode on the skin.',
  },
  {
    id: 'demo-metal', movie: 'CLIN92B', title: 'Demonstration: metal anchor', heading: 'Demonstration: metal anchor',
    video: vid('CLIN92B.mp4', 11.233, 'clin92b.mov', [
      [0.0, 4.7, 'Shown here is the activation of the electrode with capacitive current'],
      [4.8, 6.9, 'safely escaping through the metal anchor.'],
      [7.0, 9.9, 'No unwanted arcing is observed in this case.'],
    ]),
    alt: 'Original 1998 video: the electrode is activated through a cannula with a metal anchor held in a block of meat on a dispersive pad; no arcing appears.',
  },
  {
    id: 'always', movie: 'CLIN93', title: 'Capacitance always exists', heading: 'Capacitance always exists',
    clips: ['lap20a'],
    scene: sceneAlways(),
    slide: [{ text: 'To varying extents a [[capacitance|capacitance]] always exists in [[laparoscopic|lap]] [[electrosurgery|es]].' }],
    alt: 'A large cross-section of the active electrode inside its cannula, with current induced across the insulation and air gap all around it.',
  },
  {
    id: 'precautions', movie: 'CLIN96', title: 'Precautions', heading: 'Precautions to be taken :',
    clips: ['lap21'],
    scene: scenePrecautions(),
    slide: [
      { text: '- good understanding of [[capacitance|capacitance]]', at: 'p1' },
      { text: '- minimize use of [[coagulation|coag]] and/or [[fulguration|fulg]] modes when [[cutting|cutting]] is desired', at: 'p2' },
      { text: '- use short bursts of [[current|current]], minimizing the activation time', at: 'p3' },
    ],
    alt: 'The precautions as diagrams: the cylindrical capacitor; a low cutting waveform beside a coagulation waveform with high peak voltages; the capacitive currents they produce, larger for coagulation; the cutting trace highlighted; finally current applied in short bursts along a time line.',
  },
  {
    id: 'mono-bi', movie: 'CLIN97', title: 'Monopolar and bipolar', heading: 'Monopolar and bipolar',
    clips: ['lap24a'],
    scene: compare({ left: { title: 'Monopolar', scene: miniMono() }, right: { title: 'Bipolar', scene: miniBi(), at: 'bi' } }),
    stageClass: 'cc-low',
    slide: [{ text: 'Though most [[laparoscopic|lap]] [[electrosurgery|es]] is [[monopolar|mono]], there are many opportunities to employ [[bipolar electrosurgery|bi]].' }],
    alt: 'Two panels. Monopolar: current flows from a single electrode tip through the patient to the dispersive electrode. Bipolar: current flows only between the two jaws of the forceps.',
  },
  {
    id: 'bipolar', movie: 'CLIN98', title: 'Bipolar in laparoscopy', heading: 'Bipolar in laparoscopy',
    clips: ['lap98'],
    scene: sceneBipolar(),
    slide: [{ text: 'Capacitive [[currents|current]] generated in the active line are cancelled by those in the return line.' }],
    alt: 'Bipolar forceps in a metal cannula: current flows down the active line and back up the return line. The currents they induce in the cannula appear, then cancel and fade. The jaws are ringed where they grasp the tissue.',
  },
  {
    id: 'monopolar', movie: 'CLIN99', title: 'Monopolar remains', heading: 'Monopolar remains',
    clips: ['lap25'],
    scene: sceneMonopolar(),
    slide: [{ text: '- [[bipolar|bi]] surgery cannot [[cut|cutting]] down into tissue, but can only traverse tissues between two [[active electrodes|active]]' }],
    alt: 'Monopolar current flows from the electrode tip through the patient to the dispersive electrode on the skin. An inset shows bipolar forceps, whose current only passes through the tissue between the two jaws.',
  },
  // CLIN100: invisible bridge movie (frame 1 jumps to URO1); no step.
];

export default {
  id: 'capacitive-coupling',
  cover: 'img/capacitive-coupling_cover.jpg',          // generated (modern/gen/capacitive-coupling_cover.png): metal and plastic trocar cannulas, no patient
  progressId: 'or.lap.capacitive',
  css: new URL('./capacitive-coupling.css', import.meta.url).href,
  sourceNote: 'Narration, video and on-screen text from the 1998 disc (CLIN87–CLIN99, in the original NEXT order). Diagrams redrawn from the original animations. Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
