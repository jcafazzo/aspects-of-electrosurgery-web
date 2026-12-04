// "Capacitance": lesson module for #/lesson/capacitance (catalog id
// hall.nerve.capacitance). Lesson-module contract: AUTHORING.md.
//
// Source: 1998 Director movies LEC43-LEC56 in NEXT order (LEC43 sets gcapat 1,
// LEC56 sets 2; LEC56 NEXT goes on to the Fundamentals exam). One step per movie,
// except LEC56, which is two steps (its narration, then its HALL4 video).
// Narration = the ORIGINAL WAV clips; video = the original HALL3 / HALL4 clips.
// Captions: whisper small.en with word timings, proofread against the on-screen
// text; times are clip-local (video steps: video time).
//
// Interactions reproduced:
//  - LEC50-LEC52 "The effect of frequency on Impedance": the 1998 V and f sliders,
//    ammeter and alternating capacitor polarity (custom scene acScene below). The
//    current read-out uses the 1998 Lingo verbatim (LEC50.ls, idle handler):
//      voltage = (208 - locV(V knob)) / 72 * 10000      (knob travel 130..202)
//      resist  = 1000 / ((248 - locV(f knob)) / 72)
//      current = voltage / resist, capped at 9.9; shown as 0.0 (and the polarity
//      animation holds) when resist > 1500 or voltage < 850, i.e. with either knob
//      at the bottom of its travel. Polarity animation rate = puppetTempo
//      (248 - locV(f knob)) - 46 frames/s over the 184-frame polarity loop.
//    The 1998 sliders were live while the narration played and afterwards; same here.
//    The ammeter needle is continuous (1998: five needle bitmaps by current band).
//  - Glossary words: the words the 1998 screens linked (shape hotspots on the text:
//    LEC43 circuit/voltage/current/resistance/circuits/capacitance; LEC46
//    capacitance; LEC48 current/voltage; LEC50 frequency/currents; LEC51
//    impedance/resistance/frequency/current; LEC52 frequency/current/circuit;
//    LEC53 frequency x3/current; LEC54 currents; LEC55 capacitance x2/current;
//    LEC56 current x2/frequency). Definitions verbatim from TERMS (C1 C4 C7 F1 I1 R1 V1).
//  - The questions in LEC50 ("What effect does frequency have on capacitive
//    currents?") and LEC56 ("Can the glove protect you from capacitive currents?")
//    had no answer buttons in 1998: they are prompts answered by the next narration
//    / video, and are shown as on-screen text, not as quiz questions.
//
// Text edits (encoding / typos only):
//  - Symbol-font glyphs restored: "C ~ a/d", "C ~ area / distance", "ESU frequency ≈".
//  - edits: "has been build up" -> "has been built up"; "capcitance" -> "capacitance";
//    "capacitve" -> "capacitive"; "scenerios" -> "scenarios".
//  - LEC56 stage text is the member shown on screen (#67), not the unused draft #68.
// Unused: sound 30-1-2 (370e7524c943b7b4, an earlier single-clip version of the
// LEC56 lead-in, not in the score); LEC53 text #65 (leftover, not in the score).

import { diagram, layers, custom, svg } from '../../lib/scenes.js';

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });

const clips = {
  c27_1: c('d99463ec152103a8.wav', 15.395, 'LEC43', '27-1', [
    [0.04, 2.9, 'We’ve discussed the electric circuit in terms of voltage,'],
    [2.96, 5.44, 'current and resistance up until now.'],
    [6.5, 9.69, 'There are many electrical concepts other than those mentioned.'],
    [10.5, 14.9, 'One of particular importance in electrosurgical circuits is capacitance.'],
  ], [[1.9, 'v'], [2.96, 'i'], [3.68, 'r'], [6.5, 'more'], [14.1, 'cap']]),
  c27_2: c('0b6a0ffac76df005.wav', 25.147, 'LEC44', '27-2', [
    [0.14, 3.7, 'Capacitance describes the charging of two electrical conductors'],
    [3.74, 5.55, 'which are separated by an insulator.'],
    [6.1, 10.1, 'In its simplest form, you could view a capacitor as two metal plates,'],
    [10.56, 13.7, 'parallel to each other, separated by an insulator.'],
    [14.5, 17.95, 'An insulator is defined as any poor conductor of electricity.'],
    [18.5, 21.3, 'Glass, wood, plastic, rubber,'],
    [21.55, 25.0, 'and even the air are all good insulators.'],
  ], [[0.14, 'def'], [9.84, 'plates'], [12.46, 'gap'], [14.5, 'ins']]),
  lec45: c('13b49ac47d279180.wav', 10.402, 'LEC45', 'lec45', [
    [0.02, 4.95, 'The size of the capacitor, or its capacitance, is given by the equation:'],
    [5.2, 9.7, 'capacitance is proportional to the area divided by the distance.'],
  ], [[5.2, 'eq'], [7.63, 'area', 8.7], [9.0, 'dist']]),
  c27_6: c('e33f75a151e986a1.wav', 4.412, 'LEC46', '27-6', [
    [0.08, 4.3, 'The smaller the gap between the plates, the greater the capacitance of the device.'],
  ], [[0, 'anim']]),
  c27_3: c('6777b7512f773a21.wav', 13.607, 'LEC47', '27-3', [
    [0.13, 3.1, 'To consider the electrical behavior of a capacitor,'],
    [3.14, 6.6, 'let’s use a battery as a source of voltage'],
    [6.65, 9.84, 'producing a non-alternating direct current, DC.'],
    [9.94, 13.55, 'It has a constant voltage output, which also does not alternate.'],
  ], [[3.67, 'bat'], [8.11, 'dc'], [10.38, 'const']]),
  c28_1: c('56ad71f733cbaff8.wav', 7.071, 'LEC48', '28-1', [
    [0.1, 3.75, 'No current flows in this DC circuit since the circuit path'],
    [3.79, 7.0, 'is made incomplete by the gap between the two metal plates.'],
  ], [[0, 'attach'], [0.5, 'charged'], [0.5, 'note'], [5.2, 'gap']]),
  c27_4: c('fd1e923ebfa040ce.wav', 6.2, 'LEC49', '27-4', [
    [0.11, 3.1, 'When the metal plates of the capacitor are charged with the battery,'],
    [3.2, 6.1, 'they maintain that charge when the battery is removed.'],
  ], [[4.84, 'removed']]),  // 'removed' reveals the slide line on "removed"
  cap1: c('b575af2fd831a5a4.wav', 51.739, 'LEC50', 'cap1', [
    [0.19, 3.1, 'The more interesting aspect of capacitors is their behavior'],
    [3.12, 5.0, 'when an alternating current is applied.'],
    [6.4, 9.3, 'One might expect that since the gap exists,'],
    [9.38, 11.83, 'no current will be registered by the ammeter,'],
    [11.84, 14.3, 'just as in the previous direct current scenario.'],
    [15.6, 18.4, 'However, rather than maintaining a charge,'],
    [18.48, 22.1, 'the capacitor is alternately discharged and recharged'],
    [22.16, 24.3, 'as the polarity of the voltage source changes.'],
    [26.08, 29.44, 'This produces a net current flow as read by the ammeter.'],
    [30.56, 33.1, 'As the frequency of the voltage source increases,'],
    [33.18, 37.55, 'the amount of current generated increases proportionately.'],
    [37.82, 40.6, 'Adjust the voltage and frequency'],
    [40.67, 44.25, 'and observe the effect on the amount of current displayed by the meter.'],
    [44.48, 47.9, 'Note the effect on the rate of change of the capacitor polarity'],
    [48.56, 51.15, 'as you adjust the frequency of the voltage source.'],
  ], [[9.38, 'meter', 14.3], [26.08, 'meter', 29.5], [37.82, 'adjust'], [44.48, 'note']]),
  lec51: c('3a69667cf5e32cb8.wav', 19.664, 'LEC51', 'lec51', [
    [0.0, 3.5, 'It is said that the capacitor’s impedance decreases'],
    [3.58, 7.4, 'as the frequency of its applied voltage increases.'],
    [7.91, 10.24, 'Impedance is comparable to resistance.'],
    [10.49, 13.6, 'Current increases as impedance decreases.'],
    [14.12, 16.55, 'The main difference here is that the resistance'],
    [16.59, 19.6, 'was not affected by the frequency of the voltage source.'],
  ], [[1.96, 'z'], [7.91, 'zr']]),
  lec52: c('9c2a1d076fcb9f0d.wav', 18.377, 'LEC52', 'lec52', [
    [0.13, 2.8, 'In the case of the capacitor’s impedance, however,'],
    [3.05, 5.2, 'the impedance is given by the equation:'],
    [5.28, 10.3, 'impedance is proportional to 1 over capacitance times frequency.'],
    [10.67, 12.6, 'Therefore, the larger the capacitor,'],
    [12.65, 14.93, 'or the greater the frequency of the current,'],
    [15.08, 18.0, 'the smaller the impedance to the flow of current.'],
  ], [[5.28, 'zcf']]),
  lec53: c('d8121b1e406e063c.wav', 38.191, 'LEC53', 'lec53', [
    [0.01, 3.0, 'The implications of these phenomena are important,'],
    [3.21, 5.3, 'especially when we consider electrosurgery.'],
    [6.0, 9.9, 'Electrosurgery operates at an extremely high frequency'],
    [10.0, 12.6, 'to avoid effects such as electrolysis'],
    [12.65, 15.0, 'and iontophoresis caused by direct current,'],
    [15.0, 18.2, 'and stimulation of nerves and muscles'],
    [18.21, 21.6, 'caused by low frequency alternating current.'],
    [22.0, 25.1, 'This high operating frequency, however, improves the conditions'],
    [25.23, 29.99, 'for capacitive currents flowing inadvertently in other conductors.'],
    [30.0, 33.1, 'Recall that a capacitor’s impedance to current'],
    [33.21, 35.0, 'decreases with increased frequency,'],
    [35.0, 38.0, 'allowing the passage of more current.'],
  ], [[8.12, 'esu'], [15.42, 'stim'], [25.23, 'capi'], [30.0, 'z']]),
  c29_8: c('c0f9fda12b5498d5.wav', 12.888, 'LEC55', '29-8-9', [
    [0.05, 3.3, 'Cylindrical capacitance is determined by the length of the cylinder'],
    [3.84, 5.9, 'and the gap between the two conductors.'],
    [6.16, 9.55, 'The longer the cylinder, the greater the capacitance.'],
    [9.86, 12.5, 'The smaller the gap, the greater the capacitance.'],
  ], [[2.19, 'len', 3.84], [4.12, 'gap', 6.16], [6.38, 'len', 9.6], [10.04, 'gap']]),
  lec56a: c('99958b0c3a96bad3.wav', 3.808, 'LEC56', 'lec56-1', [
    [0.17, 3.6, 'Can your surgical glove protect you from electrosurgical current?'],
  ], [[0.2, 'q']]),
  lec56b: c('6245bf0cb3416eaa.wav', 1.071, 'LEC56', 'lec56-2', [
    [0.09, 0.9, 'Let’s take a look.'],
  ]),
};

// Glossary: verbatim from the 1998 TERMS movie (Symbol-font ohm sign restored in R1).
const glossary = {
  circuit: { code: 'C4' },
  voltage: { code: 'V1' },
  current: { code: 'C7' },
  resistance: { code: 'R1' },
  capacitance: { code: 'C1' },
  frequency: { code: 'F1' },
  impedance: { code: 'I1' },
};

/* ================================================================== drawing helpers
   All in the 960x540 viewBox. Top-left ~340x100 is kept free for the step heading;
   the bottom ~12% is where captions sit. */

const DX = 40, DY = 22, TH = 16;   // plate perspective offset and thickness

/** One metal plate (slab) whose front face top-left is (x0, y). */
function slab(x0, y, w, cls = '') {
  return `<g class="cap-slab ${cls}">
    <path class="cap-slab__top" d="M${x0} ${y} L${x0 + w} ${y} L${x0 + w + DX} ${y - DY} L${x0 + DX} ${y - DY} Z"/>
    <path class="cap-slab__side" d="M${x0 + w} ${y} L${x0 + w + DX} ${y - DY} L${x0 + w + DX} ${y - DY + TH} L${x0 + w} ${y + TH} Z"/>
    <rect class="cap-slab__front" x="${x0}" y="${y}" width="${w}" height="${TH}"/>
  </g>`;
}

/** Parallel-plate capacitor centred on (cx, cy). Returns { svg, top, bot, geo }. */
function plates(cx, cy, { w = 280, gap = 64, post = 46, ids = false } = {}) {
  const x0 = cx - (w + DX) / 2;
  const yT = cy - gap / 2 - TH;          // top plate front face top
  const yB = cy + gap / 2 + DY;          // bottom plate front face top
  const pcx = x0 + (w + DX) / 2;         // post x (centre of the top face)
  const topPost = `<rect class="cap-post" x="${pcx - 7}" y="${yT - DY / 2 - post}" width="14" height="${post}" rx="4"/>`;
  const botPost = `<rect class="cap-post" x="${pcx - 7}" y="${yB + TH}" width="14" height="${post}" rx="4"/>`;
  const s = `<g class="cap-plates">
    <g class="cap-plate cap-plate--top"${ids ? ' data-p="top"' : ''}>${topPost}${slab(x0, yT, w, 'cap-slab--top')}</g>
    <g class="cap-plate cap-plate--bot"${ids ? ' data-p="bot"' : ''}>${slab(x0, yB, w, 'cap-slab--bot')}${botPost}</g>
  </g>`;
  return { svg: s, top: [pcx, yT - DY / 2 - post], bot: [pcx, yB + TH + post], geo: { x0, yT, yB, w, pcx } };
}

/** Charge signs on the plates' faces: n signs, top plate sign `topSign` ('+' or '−'). */
function charges(geo, n, topSign = '+', o = {}) {
  const bottomSign = topSign === '+' ? '−' : '+';
  const cls = (s) => (s === '+' ? 'cap-q cap-q--pos' : 'cap-q cap-q--neg');
  let out = '';
  for (let k = 0; k < n; k++) {
    const u = (k + 0.5) / n;
    out += `<text class="${cls(topSign)}" x="${(geo.x0 + 18 + u * (geo.w - 36) + DX * 0.5).toFixed(1)}" y="${(geo.yT - DY * 0.5 + 9).toFixed(1)}" text-anchor="middle">${topSign}</text>`;
    out += `<text class="${cls(bottomSign)}" x="${(geo.x0 + 18 + u * (geo.w - 36)).toFixed(1)}" y="${(geo.yB + TH - 1).toFixed(1)}" text-anchor="middle">${bottomSign}</text>`;
  }
  return `<g class="cap-charges"${o.at ? ` data-at="${o.at}"` : ''}>${out}</g>`;
}

/** Analogue ammeter (0-10, "AMPS", as in 1998) with a digital read-out under it. */
function meter(cx, cy, { value = 0, id = '' } = {}) {
  const r = 52, ang = (v) => Math.PI * (1 - Math.min(10, Math.max(0, v)) / 10);
  let ticks = '';
  for (let k = 0; k <= 20; k++) {
    const a = Math.PI * (1 - k / 20), r1 = k % 10 === 0 ? r - 14 : k % 2 === 0 ? r - 10 : r - 6;
    ticks += `<path d="M${(cx + r * Math.cos(a)).toFixed(1)} ${(cy - r * Math.sin(a)).toFixed(1)} L${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy - r1 * Math.sin(a)).toFixed(1)}"/>`;
  }
  const a = ang(value);
  return `<g class="cap-meter"${id ? ` data-meter="${id}"` : ''}>
    <rect class="cap-meter__body" x="${cx - 78}" y="${cy - 74}" width="156" height="128" rx="14"/>
    <path class="cap-meter__arc" d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}"/>
    <g class="cap-meter__ticks">${ticks}</g>
    <text class="cap-meter__n" x="${cx - r - 8}" y="${cy + 4}" text-anchor="end">0</text>
    <text class="cap-meter__n" x="${cx}" y="${cy - r - 6}" text-anchor="middle">5</text>
    <text class="cap-meter__n" x="${cx + r + 8}" y="${cy + 4}">10</text>
    <text class="cap-meter__unit" x="${cx}" y="${cy - 12}" text-anchor="middle">AMPS</text>
    <line class="cap-meter__needle" x1="${cx}" y1="${cy}" x2="${(cx + (r - 8) * Math.cos(a)).toFixed(1)}" y2="${(cy - (r - 8) * Math.sin(a)).toFixed(1)}" data-cx="${cx}" data-cy="${cy}" data-r="${r - 8}"/>
    <circle class="cap-meter__hub" cx="${cx}" cy="${cy}" r="5"/>
    <rect class="cap-meter__lcd" x="${cx - 40}" y="${cy + 12}" width="80" height="32" rx="6"/>
    <text class="cap-meter__val" x="${cx}" y="${cy + 37}" text-anchor="middle">${value.toFixed(1)}</text>
  </g>`;
}

/** Battery (DC source): a cylinder with + and − terminals; (cx, cy) = centre. */
function battery(cx, cy, { h = 170, w = 96 } = {}) {
  const x = cx - w / 2, y = cy - h / 2;
  return `<g class="cap-batt">
    <rect class="cap-batt__nub" x="${cx - 14}" y="${y - 16}" width="28" height="20" rx="4"/>
    <rect class="cap-batt__body" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>
    <rect class="cap-batt__band" x="${x}" y="${y}" width="${w}" height="${h * 0.22}" rx="12"/>
    <rect class="cap-batt__shine" x="${x + 12}" y="${y + 10}" width="12" height="${h - 20}" rx="6"/>
    <text class="cap-batt__sign" x="${cx}" y="${y + h * 0.17}" text-anchor="middle">+</text>
    <text class="cap-batt__sign" x="${cx}" y="${y + h - 14}" text-anchor="middle">−</text>
  </g>`;
}

const label = (x, y, text, o = {}) => svg.label(x, y, text, { size: o.size || 30, anchor: o.anchor || 'start', tone: o.tone, at: o.at, hl: o.hl, cls: `cap-lab ${o.cls || ''}` });
const leader = (pts, o = {}) => `<path class="cap-leader ${o.cls || ''}" d="M${pts.map((p) => p.join(' ')).join(' L')}"${o.at ? ` data-at="${o.at}"` : ''}/>`;
const card = (x, y, w, lines, o = {}) => `<g class="cap-card ${o.cls || ''}"${o.at ? ` data-at="${o.at}"` : ''}>
  <rect x="${x}" y="${y}" width="${w}" height="${30 + lines.length * 38}" rx="16"/>
  ${lines.map((l, i) => `<text x="${x + 24}" y="${y + 50 + i * 38}" class="${i === 0 && o.kicker ? 'cap-card__k' : 'cap-card__t'}">${l}</text>`).join('')}
</g>`;

/** "C ~ area / distance" as a stacked fraction at (x, y) (baseline of the C). */
function capFormula(x, y, o = {}) {
  return `<g class="cap-formula"${o.at ? ` data-at="${o.at}"` : ''}>
    <text class="cap-formula__c" x="${x}" y="${y}" data-k="C">C</text>
    <text class="cap-formula__op" x="${x + 64}" y="${y - 2}">~</text>
    <text class="cap-formula__num" x="${x + 200}" y="${y - 30}" text-anchor="middle" data-hl="area">area</text>
    <path class="cap-formula__bar" d="M${x + 120} ${y - 16} H${x + 280}"/>
    <text class="cap-formula__den" x="${x + 200}" y="${y + 28}" text-anchor="middle" data-hl="dist" data-k="d">distance</text>
  </g>`;
}

/* ================================================================== scenes */

// LEC43: the three elements of the electric circuit, then capacitance.
function elementsScene() {
  return diagram({
    draw: (h) => [
      h.g(h.component('source', 250, 170, { size: 1.05 }) + label(330, 182, 'voltage', { size: 36 }), { at: 'v' }),
      h.g(`<path class="cap-cable" d="M190 290 C230 262 270 318 312 290"/>` + label(330, 302, 'current path', { size: 36 }), { at: 'i' }),
      h.g(h.component('resistor', 250, 410, { rotate: 0, size: 1.1 }) + label(330, 422, 'resistance', { size: 36 }), { at: 'r' }),
      h.g(`<rect class="cap-glowbox" x="610" y="196" width="260" height="210" rx="24"/>`
        + h.component('capacitor', 740, 286, { size: 1.5 })
        + label(740, 386, 'capacitance', { size: 36, anchor: 'middle', tone: 'accent' }), { at: 'cap' }),
    ].join(''),
  });
}

// LEC44 / LEC45 / LEC46: the parallel-plate capacitor.
function plateScene({ step }) {
  const P = plates(620, 300, { w: 300, gap: step === 'gap' ? 80 : 70, ids: true });
  const g = P.geo;
  const parts = [P.svg];
  if (step === 'def') {
    parts.push(
      label(930, 130, 'metal plates', { anchor: 'end', at: 'plates' }),
      leader([[880, 142], [g.x0 + g.w + DX - 14, g.yT - DY + 8]], { at: 'plates' }),
      leader([[900, 142], [g.x0 + g.w + DX - 6, g.yB - DY + 8]], { at: 'plates' }),
      leader([[g.x0 - 6, 300], [g.x0 - 44, 340]], { at: 'gap' }),
      label(g.x0 - 50, 352, 'insulation:', { anchor: 'end', at: 'gap' }),
      label(g.x0 - 50, 384, '(in this case, an air gap)', { anchor: 'end', size: 24, tone: 'muted', at: 'gap', cls: 'cap-lab--minor' }),
      `<rect class="cap-gapglow" x="${g.x0 + 4}" y="${g.yT + TH + 4}" width="${g.w + DX - 8}" height="${g.yB - DY - g.yT - TH - 8}" rx="6" data-hl="gap"/>`,
      label(620, 470, 'a simple parallel-plate capacitor', { anchor: 'middle', size: 26, tone: 'muted', cls: 'cap-lab--minor' }),
      card(40, 104, 380, ['capacitor:', 'two current-carrying', 'conductors separated by', 'an insulator'], { kicker: true, at: 'def', cls: 'cap-card--def' }),
    );
  } else if (step === 'eq') {
    parts.push(
      label(620, 470, 'a simple parallel-plate capacitor', { anchor: 'middle', size: 26, tone: 'muted', cls: 'cap-lab--minor' }),
      `<path class="cap-areaglow" d="M${g.x0} ${g.yT} L${g.x0 + g.w} ${g.yT} L${g.x0 + g.w + DX} ${g.yT - DY} L${g.x0 + DX} ${g.yT - DY} Z" data-hl="area"/>`,
      `<g data-hl="dist" class="cap-dim"><path d="M${g.x0 + g.w + DX + 26} ${g.yT + TH} V${g.yB - DY}"/><path d="M${g.x0 + g.w + DX + 16} ${g.yT + TH} H${g.x0 + g.w + DX + 36} M${g.x0 + g.w + DX + 16} ${g.yB - DY} H${g.x0 + g.w + DX + 36}"/></g>`,
      `<rect class="cap-fbox" x="50" y="212" width="330" height="150" rx="18" data-at="eq"/>`,
      capFormula(80, 305, { at: 'eq' }),
    );
  } else {
    parts.push(
      `<g class="cap-dim cap-dim--live"><path data-k="dimline" d="M${g.x0 + g.w + DX + 26} ${g.yT + TH} V${g.yB - DY}"/></g>`,
      label(g.x0 + g.w + DX + 40, 310, 'gap', { size: 26, tone: 'muted', cls: 'cap-lab--minor' }),
      `<rect class="cap-fbox" x="50" y="212" width="330" height="150" rx="18"/>`,
      capFormula(80, 305),
    );
  }
  if (step !== 'gap') return diagram({ draw: () => parts.join('') });
  // LEC46: the gap closes and opens while C grows and shrinks (1998: the plates and
  // the size of "C" / "distance" in the formula were animated together).
  const g0 = g.yB - DY - (g.yT + TH);
  return diagram({
    draw: () => parts.join(''),
    update(t, api, el) {
      if (!el) return;
      const k = api.reduced ? 1 : 0.5 + 0.5 * Math.cos((2 * Math.PI * t) / 2.2);   // 1 = narrow
      const gap = g0 * (1 - 0.62 * k);
      const d = (g0 - gap) / 2;
      el.querySelector('[data-p="top"]').setAttribute('transform', `translate(0 ${d.toFixed(1)})`);
      el.querySelector('[data-p="bot"]').setAttribute('transform', `translate(0 ${(-d).toFixed(1)})`);
      el.querySelector('[data-k="dimline"]').setAttribute('d', `M${g.x0 + g.w + DX + 26} ${(g.yT + TH + d).toFixed(1)} V${(g.yB - DY - d).toFixed(1)}`);
      const cK = el.querySelector('[data-k="C"]'), dK = el.querySelector('[data-k="d"]');
      cK.style.transformOrigin = '100px 290px'; cK.style.transformBox = 'view-box';
      cK.setAttribute('transform', `translate(${80 + 22} ${305 - 22}) scale(${(0.8 + 0.7 * k).toFixed(3)}) translate(${-(80 + 22)} ${-(305 - 22)})`);
      dK.setAttribute('transform', `translate(280 325) scale(${(1.15 - 0.45 * k).toFixed(3)}) translate(-280 -325)`);
    },
  });
}

// LEC47-LEC49: battery (DC source), then charging, then battery removed.
const NOTE = ['built-up of charge across', 'capacitor, voltage equal to', 'that of the battery,', 'no current flow'];
function dcScene({ step }) {
  if (step === 'battery') {
    const P = plates(700, 270, { w: 260, gap: 64 });
    const B = { cx: 250, cy: 270 };
    return diagram({ draw: () => [
      `<g data-at="bat" data-hl="dc" class="cap-battwrap">${battery(B.cx, B.cy)}${label(B.cx - 70, B.cy - 10, 'battery', { anchor: 'end', size: 32 })}</g>`,
      P.svg,
      // Wall outlet / ESU vary over time; a battery is constant (the 1998 caption).
      `<g data-at="const" class="cap-traces">
        <rect class="cap-trace-box" x="80" y="398" width="370" height="66" rx="12"/>
        ${svg.wave('sine', { x: 100, y: 406, w: 170, h: 50, cycles: 3, tone: 'cut' })}
        <text class="cap-trace-lab" x="286" y="438">wall outlet / ESU</text>
        <rect class="cap-trace-box" x="510" y="398" width="370" height="66" rx="12"/>
        ${svg.wave('dc', { x: 530, y: 436, w: 170, h: 30, amp: 0.8, tone: 'accent' })}
        <text class="cap-trace-lab" x="716" y="438">battery</text>
      </g>`,
    ].join('') });
  }
  // battery + -> top plate; bottom plate -> ammeter -> battery −
  const P = plates(540, 250, { w: 240, gap: 64 });
  const g = P.geo;
  const B = { cx: 190, cy: 270 };
  const bTop = [B.cx, B.cy - 85 - 16], bBot = [B.cx, B.cy + 85];
  const M = [372, 410];
  const wireTop = `M${bTop[0]} ${bTop[1]} C${bTop[0]} 70 ${P.top[0]} 60 ${P.top[0]} ${P.top[1]}`;
  const wireBot = `M${P.bot[0]} ${P.bot[1]} C${P.bot[0]} ${M[1] + 10} ${M[0] + 130} ${M[1]} ${M[0] + 78} ${M[1]}`;
  const wireBot2 = `M${M[0] - 78} ${M[1]} C${bBot[0] + 20} ${M[1]} ${bBot[0]} ${M[1] - 10} ${bBot[0]} ${bBot[1]}`;
  const gapGlow = `<rect class="cap-gapglow" x="${g.x0 + 4}" y="${g.yT + TH + 4}" width="${g.w + DX - 8}" height="${g.yB - DY - g.yT - TH - 8}" rx="6" data-hl="gap"/>`;
  const note = (at) => `<g class="cap-note"${at ? ` data-at="${at}"` : ''}>${card(680, 170, 268, NOTE)}${leader([[680, 250], [g.x0 + g.w + DX + 6, 250]])}</g>`;
  if (step === 'charge') {
    return diagram({ draw: () => [
      battery(B.cx, B.cy), label(B.cx - 58, B.cy + 10, 'battery', { anchor: 'end', size: 30 }),
      `<path class="sc-wire cap-attach" d="${wireTop}"/><path class="sc-wire cap-attach" d="${wireBot}"/><path class="sc-wire cap-attach" d="${wireBot2}"/>`,
      P.svg, gapGlow, charges(g, 8, '+', { at: 'charged' }),
      meter(M[0], M[1] - 4, { value: 0 }),
      note('charged'),
    ].join('') });
  }
  // LEC49: the battery is taken away; the charge stays on the plates.
  return diagram({ draw: () => [
    `<g class="cap-gone">${battery(B.cx, B.cy)}</g>`,
    label(B.cx - 58, B.cy - 6, 'battery', { anchor: 'end', size: 30, cls: 'cap-lab--was' }),
    label(B.cx - 58, B.cy + 28, 'removed', { anchor: 'end', size: 30, tone: 'accent' }),
    `<path class="sc-wire cap-cut cap-cut--end" d="${wireTop}" pathLength="100"/><path class="sc-wire" d="${wireBot}"/><path class="sc-wire cap-cut cap-cut--start" d="${wireBot2}" pathLength="100"/>`,
    P.svg, charges(g, 8, '+'),
    meter(M[0], M[1] - 4, { value: 0 }),
    note(),
  ].join('') });
}

/* LEC50-LEC52: the AC circuit with V and f sliders (see the header comment). */
function acScene({ extra = 'none' } = {}) {
  const G = { cx: 310, cy: 300 };
  const P = plates(745, 300, { w: 200, gap: 62, ids: true });
  const g = P.geo;
  const M = [545, 140];
  const gTop = [G.cx, G.cy - 58], gBot = [G.cx, G.cy + 58];
  const topPath = `M${gTop[0]} ${gTop[1]} C${gTop[0]} 150 ${M[0] - 170} 140 ${M[0] - 78} ${M[1]} M${M[0] + 78} ${M[1]} C${P.top[0] - 60} ${M[1]} ${P.top[0]} 130 ${P.top[0]} ${P.top[1]}`;
  const dotTop = `M${gTop[0]} ${gTop[1]} C${gTop[0]} 150 ${M[0] - 170} 140 ${M[0] - 78} ${M[1]} L${M[0] + 78} ${M[1]} C${P.top[0] - 60} ${M[1]} ${P.top[0]} 130 ${P.top[0]} ${P.top[1]}`;
  const botPath = `M${P.bot[0]} ${P.bot[1]} C${P.bot[0]} 500 ${gBot[0]} 500 ${gBot[0]} ${gBot[1]}`;
  const NDOT = 13;
  const state = { v: 37, f: 6, phase: Math.PI / 2, raf: 0, last: 0 };   // 1998 knob start: V locV 165, f locV 196
  const model = () => {
    const voltage = ((6 + state.v) / 72) * 10000;          // (208 - locV) / 72 * 10000
    const resist = 1000 / ((46 + state.f) / 72);            // 1000 / ((248 - locV) / 72)
    const current = Math.min(9.9, voltage / resist);
    const zero = resist > 1500 || voltage < 850;            // the 1998 "0.0" overlay
    return { current: zero ? 0 : current, zero, tempo: state.f };   // puppetTempo = (248 - locV) - 46
  };
  let root = null, svgEl = null, dotsTop = [], dotsBot = [], pathTop = null, pathBot = null, lenTop = 0, lenBot = 0;

  const extraSvg = extra === 'zr'
    ? `<text class="cap-z" x="936" y="52" text-anchor="end" data-at="zr">Z ~ R</text>
       <g data-at="z" class="cap-zline"><text class="cap-zsent" text-anchor="end"><tspan x="936" y="90"><tspan class="cap-z-hi">Z</tspan> represents the</tspan><tspan x="936" y="114">capacitor’s <tspan class="cap-z-hi">impedance</tspan></tspan><tspan x="936" y="138">to the flow of current.</tspan></text></g>`
    : extra === 'zcf'
      ? `<g data-at="zcf" class="cap-zcf"><rect x="676" y="24" width="262" height="112" rx="16"/>
          <text class="cap-z" x="700" y="96">Z ~</text>
          <text class="cap-z" x="848" y="72" text-anchor="middle">1</text>
          <path class="cap-zbar" d="M806 84 H890"/>
          <text class="cap-z" x="848" y="122" text-anchor="middle">Cf</text></g>`
      : '';

  const paint = () => {
    if (!svgEl) return;
    const m = model();
    const q = Math.sin(state.phase);              // charge on the top plate (-1..1)
    const amp = (state.v / 72);                   // charge amplitude follows V
    const n = Math.round(Math.abs(q) * 8 * amp);
    const sign = q >= 0 ? '+' : '−';
    svgEl.querySelector('[data-k="charges"]').innerHTML = n ? charges(g, n, sign) : '';
    // source polarity (the 1998 large + / − beside the plates)
    svgEl.querySelector('[data-k="polT"]').textContent = q >= 0 ? '+' : '−';
    svgEl.querySelector('[data-k="polB"]').textContent = q >= 0 ? '−' : '+';
    svgEl.querySelector('[data-k="polT"]').setAttribute('class', `cap-pol ${q >= 0 ? 'cap-pol--pos' : 'cap-pol--neg'}`);
    svgEl.querySelector('[data-k="polB"]').setAttribute('class', `cap-pol ${q >= 0 ? 'cap-pol--neg' : 'cap-pol--pos'}`);
    // meter
    const needle = svgEl.querySelector('.cap-meter__needle');
    const a = Math.PI * (1 - m.current / 10), cx = +needle.dataset.cx, cy = +needle.dataset.cy, r = +needle.dataset.r;
    needle.setAttribute('x2', (cx + r * Math.cos(a)).toFixed(1)); needle.setAttribute('y2', (cy - r * Math.sin(a)).toFixed(1));
    svgEl.querySelector('.cap-meter__val').textContent = m.current.toFixed(1);
    // charge carriers oscillate along the wires: displacement follows the charge
    if (pathTop && lenTop) {
      const off = q * (10 + 34 * amp);
      dotsTop.forEach((d, k) => { const s = ((k + 0.5) / NDOT) * lenTop + off; const p = pathTop.getPointAtLength(Math.max(0, Math.min(lenTop, s))); d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', p.y.toFixed(1)); d.style.opacity = s < 0 || s > lenTop ? 0 : 1; });
      dotsBot.forEach((d, k) => { const s = ((k + 0.5) / 8) * lenBot + off; const p = pathBot.getPointAtLength(Math.max(0, Math.min(lenBot, s))); d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', p.y.toFixed(1)); d.style.opacity = s < 0 || s > lenBot ? 0 : 1; });
    }
    root.querySelector('[data-k="status"]').textContent = m.zero ? 'Current 0.0 (no reading)' : `Current ${m.current.toFixed(1)}`;
  };

  return custom({
    mount(el, api) {
      root = el;
      el.classList.add('cap-ac');
      el.innerHTML = `
        <svg class="sc-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <path class="sc-wire" d="${topPath}"/><path class="sc-wire" d="${botPath}"/>
          <path class="cap-dotpath" d="${dotTop}" data-k="pt"/><path class="cap-dotpath" d="${botPath}" data-k="pb"/>
          <g data-k="dots">${Array.from({ length: NDOT + 8 }, () => '<circle class="cap-dot" r="5"/>').join('')}</g>
          ${svg.component('source', G.cx, G.cy, { size: 1.7 })}
          ${P.svg}
          <g data-k="charges"></g>
          <text data-k="polT" class="cap-pol" x="${g.x0 + g.w + DX + 34}" y="${g.yT + 4}">+</text>
          <text data-k="polB" class="cap-pol" x="${g.x0 + g.w + DX + 34}" y="${g.yB + TH + 20}">−</text>
          ${meter(M[0], M[1] + 10, { value: 0 })}
          ${extraSvg}
        </svg>
        <div class="sc-controls cap-sliders" role="group" aria-label="Voltage source controls">
          <label class="cap-slider"><span class="cap-slider__k" aria-hidden="true">V</span><input type="range" min="0" max="72" step="1" value="${state.v}" data-ctl="v" aria-label="Voltage (V)"></label>
          <label class="cap-slider"><span class="cap-slider__k" aria-hidden="true">f</span><input type="range" min="0" max="72" step="1" value="${state.f}" data-ctl="f" aria-label="Frequency (f)"></label>
        </div>
        <p class="visually-hidden" aria-live="polite" data-k="status"></p>`;
      svgEl = el.querySelector('svg');
      pathTop = svgEl.querySelector('[data-k="pt"]'); pathBot = svgEl.querySelector('[data-k="pb"]');
      lenTop = pathTop.getTotalLength(); lenBot = pathBot.getTotalLength();
      const ds = [...svgEl.querySelectorAll('.cap-dot')];
      dotsTop = ds.slice(0, NDOT); dotsBot = ds.slice(NDOT);
      el.addEventListener('input', (e) => {
        const id = e.target.dataset.ctl; if (!id) return;
        state[id] = Number(e.target.value);
        e.target.setAttribute('aria-valuetext', `${id === 'v' ? 'Voltage' : 'Frequency'} ${state[id]} of 72`);
        paint();
      });
      // The 1998 animation and sliders ran during the narration and after it: own clock.
      const tick = (now) => {
        const dt = state.last ? Math.min(0.1, (now - state.last) / 1000) : 0; state.last = now;
        const m = model();
        if (!api.reduced && !m.zero) state.phase += 2 * Math.PI * (m.tempo / 184) * dt;
        paint();
        state.raf = requestAnimationFrame(tick);
      };
      paint();
      state.raf = requestAnimationFrame(tick);
    },
    destroy() { cancelAnimationFrame(state.raf); state.last = 0; root = null; svgEl = null; },
  });
}

// LEC53: ESU operating frequency vs neuromuscular stimulation (the 1998 on-screen
// figures), on a frequency axis; Z ~ 1/Cf recalled.
function esuScene() {
  const X = (hz) => 110 + ((Math.log10(hz) - 3) / 3.4) * 760;   // log axis, 1 kHz .. ~2.5 MHz
  const y = 330;
  return diagram({
    draw: (h) => [
      `<path class="cap-axis" d="M90 ${y} H900"/><path class="cap-axis" d="M888 ${y - 8} L904 ${y} L888 ${y + 8}"/>`,
      label(900, y - 16, 'frequency', { anchor: 'end', size: 24, tone: 'muted', cls: 'cap-lab--minor' }),
      // stimulation band (< 10 000 Hz)
      `<g data-at="stim"><rect class="cap-band cap-band--stim" x="92" y="${y - 110}" width="${X(1e4) - 92}" height="104" rx="10"/>
        ${label(108, y - 66, 'neuromuscular', { size: 28 })}${label(108, y - 30, 'stimulation', { size: 28 })}
        <path class="cap-tick" d="M${X(1e4)} ${y - 6} V${y + 12}"/>${label(X(1e4), y + 44, '10 000 Hz', { anchor: 'middle', size: 26 })}</g>`,
      // ESU band
      `<g data-at="esu"><rect class="cap-band cap-band--esu" x="${X(3e5)}" y="${y - 110}" width="${X(1e6) - X(3e5)}" height="104" rx="10"/>
        ${label((X(3e5) + X(1e6)) / 2, y - 124, 'ESU frequency', { anchor: 'middle', size: 30, tone: 'accent' })}
        <path class="cap-tick" d="M${X(3e5)} ${y - 6} V${y + 12} M${X(1e6)} ${y - 6} V${y + 12}"/>
        ${label(X(3e5) - 6, y + 44, '300 000', { anchor: 'end', size: 26 })}${label(X(1e6) + 6, y + 44, '1 000 000 Hz', { anchor: 'start', size: 26, cls: 'cap-lab--edge' })}</g>`,
      // capacitive current improves with frequency (narration 22-30 s)
      `<g data-at="capi"><path class="cap-rise" d="M${X(3e4)} ${y + 92} H${X(2e6)}"/><path class="cap-rise" d="M${X(2e6) - 16} ${y + 82} L${X(2e6)} ${y + 92} L${X(2e6) - 16} ${y + 102}"/>
        ${label(X(3e4), y + 130, 'higher frequency: more capacitive current', { size: 26, tone: 'cut' })}</g>`,
      `<g data-at="z" class="cap-zcf"><rect x="640" y="70" width="270" height="96" rx="16"/>
        <text class="cap-z" x="674" y="132">Z ~</text><text class="cap-z" x="820" y="112" text-anchor="middle">1</text>
        <path class="cap-zbar" d="M778 122 H862"/><text class="cap-z" x="820" y="156" text-anchor="middle">Cf</text></g>`,
    ].join(''),
  });
}

// LEC55: the cylindrical capacitor (laparoscopic active electrode inside a metal
// cannula). The 1998 photograph is kept as an original figure (crop of member
// lec550007, d355a1ddf53b3c82.png, 490x271; photo region x 7-172, y 5-140).
function cylinderScene() {
  const PH = { img: 'd355a1ddf53b3c82.png', W: 490, H: 271, x: 7, y: 5, w: 165, h: 135 };
  const photo = custom({
    assets: [PH.img],
    mount(el, api) {
      el.classList.add('cap-photo-layer');
      el.innerHTML = `<figure class="cap-photo"><div class="cap-photo__img" role="img" aria-label="1998 photograph: hands holding a laparoscopic active electrode inserted through a metal cannula."
        style="background-image:url('${api.asset(PH.img)}');background-size:${(PH.W / PH.w * 100).toFixed(2)}% auto;background-position:${(PH.x / (PH.W - PH.w) * 100).toFixed(2)}% ${(PH.y / (PH.H - PH.h) * 100).toFixed(2)}%"></div>
        <figcaption class="sc-figure__cap">Original 1998 photograph</figcaption></figure>`;
    },
  });
  const C = [660, 215];
  const tubeY = 420, tx0 = 340, tx1 = 900;
  const dia = diagram({
    defs: `<radialGradient id="cap-rod" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#f3f6f7"/><stop offset=".6" stop-color="#9aa6ab"/><stop offset="1" stop-color="#4a555a"/></radialGradient>
      <linearGradient id="cap-tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd8db"/><stop offset=".35" stop-color="#f5f8f9"/><stop offset=".7" stop-color="#8b979c"/><stop offset="1" stop-color="#3c4549"/></linearGradient>`,
    draw: () => [
      // cross-section
      `<circle class="cap-cannula" cx="${C[0]}" cy="${C[1]}" r="98"/><circle class="cap-airgap" cx="${C[0]}" cy="${C[1]}" r="84"/>`,
      `<circle class="cap-gaphl" cx="${C[0]}" cy="${C[1]}" r="72" data-hl="gap"/>`,
      `<circle class="cap-insul" cx="${C[0]}" cy="${C[1]}" r="60"/><circle cx="${C[0]}" cy="${C[1]}" r="47" fill="url(#cap-rod)"/>`,
      leader([[C[0] + 42, C[1] - 44], [C[0] + 96, C[1] - 120], [C[0] + 120, C[1] - 120]]), label(C[0] + 128, C[1] - 112, 'insulation'),
      leader([[C[0] + 62, C[1] + 48], [C[0] + 104, C[1] + 92]]), label(C[0] + 110, C[1] + 112, 'air gap'), label(C[0] + 110, C[1] + 138, 'between cylinders', { size: 22, tone: 'muted', cls: 'cap-lab--minor' }),
      leader([[C[0] - 92, C[1] + 34], [C[0] - 150, C[1] + 80]]), label(C[0] - 156, C[1] + 106, 'metal cannula', { anchor: 'end' }),
      leader([[C[0] - 24, C[1] + 8], [C[0] - 150, C[1] - 30]]), label(C[0] - 158, C[1] - 24, 'active electrode', { anchor: 'end' }),
      // side view and length
      `<rect x="${tx0}" y="${tubeY - 22}" width="${tx1 - tx0}" height="44" rx="22" fill="url(#cap-tube)" class="cap-tubeside"/>`,
      `<ellipse cx="${tx0 + 4}" cy="${tubeY}" rx="12" ry="22" class="cap-tubeend"/><ellipse cx="${tx0 + 4}" cy="${tubeY}" rx="6" ry="10" fill="url(#cap-rod)"/>`,
      `<g class="cap-dim" data-hl="len"><path d="M${tx0} ${tubeY - 48} H${tx1} M${tx0} ${tubeY - 58} V${tubeY - 38} M${tx1} ${tubeY - 58} V${tubeY - 38}"/></g>`,
      label((tx0 + tx1) / 2, tubeY - 60, 'length of cylinder', { anchor: 'middle', hl: 'len' }),
    ].join(''),
  });
  return layers(dia, photo);
}

// LEC56: the glove between the electrode and the hand (on-screen text only).
function gloveScene() {
  return diagram({
    draw: () => [
      `<rect class="cap-layer cap-layer--metal" x="420" y="150" width="440" height="56" rx="12"/>`,
      label(440, 190, 'cutting surface', { size: 28 }),
      `<rect class="cap-layer cap-layer--glove" x="420" y="222" width="440" height="40" rx="10" data-hl="q"/>`,
      label(440, 251, 'surgical glove: a good insulator', { size: 26 }),
      `<rect class="cap-layer cap-layer--hand" x="420" y="278" width="440" height="70" rx="14"/>`,
      label(440, 322, 'hand', { size: 28 }),
      `<text class="cap-qmark" x="320" y="300" text-anchor="middle" data-at="q">?</text>`,
    ].join(''),
  });
}

/* ================================================================== steps */

const steps = [
  {
    id: 'elements', movie: 'LEC43', title: 'Beyond voltage, current and resistance', heading: 'Electric circuit elements',
    clips: ['c27_1'], scene: elementsScene(),
    slide: [
      { text: 'electric [[circuit|circuit]] elements ....' },
      { text: '[[voltage|voltage]].  [[current|current]] path.  and [[resistance|resistance]].', at: 'v' },
      { text: 'There are many electrical concepts other than those mentioned. One of particular importance in electrosurgical [[circuits|circuit]] is [[capacitance|capacitance]].', at: 'more' },
    ],
    alt: 'The three electric circuit elements, voltage source, current path and resistance, are shown in turn; then a capacitor appears, labelled capacitance.',
  },
  {
    id: 'capacitor', movie: 'LEC44', title: 'The parallel-plate capacitor', heading: 'Capacitance',
    clips: ['c27_2'], scene: plateScene({ step: 'def' }),
    slide: [{ text: 'An insulator is defined as any poor conductor of electricity: glass, wood, plastic, rubber, and even the air are all good insulators.', at: 'ins' }],
    alt: 'A simple parallel-plate capacitor: two metal plates separated by insulation, in this case an air gap. A card defines a capacitor as two current-carrying conductors separated by an insulator.',
  },
  {
    id: 'formula', movie: 'LEC45', title: 'Capacitance ~ area / distance', heading: 'Capacitance',
    clips: ['lec45'], scene: plateScene({ step: 'eq' }),
    alt: 'The parallel-plate capacitor with the equation C ~ area / distance; the plate area, then the distance between the plates, are highlighted.',
  },
  {
    id: 'gap', movie: 'LEC46', title: 'A smaller gap, a greater capacitance', heading: 'Capacitance',
    clips: ['c27_6'], scene: plateScene({ step: 'gap' }),
    slide: [{ text: '1. The smaller the gap between the plates, the greater the [[capacitance|capacitance]] of the device.' }],
    alt: 'The plates move closer together and apart again; as the gap narrows, the C in C ~ area / distance grows and the distance term shrinks.',
  },
  {
    id: 'battery', movie: 'LEC47', title: 'A battery as a DC source', heading: 'a direct-current (DC) voltage source',
    clips: ['c27_3'], scene: dcScene({ step: 'battery' }),
    slide: [{ text: 'Unlike your wall outlet or an ESU which vary their output voltage over time, a battery has a constant voltage output.', at: 'const' }],
    alt: 'A battery beside an unconnected parallel-plate capacitor. Below, a varying trace for a wall outlet or ESU and a flat, constant trace for the battery.',
  },
  {
    id: 'charging', movie: 'LEC48', title: 'Charging the capacitor', heading: 'the charging of a capacitor',
    clips: ['c28_1'], scene: dcScene({ step: 'charge' }),
    slide: [
      { text: 'Let’s now attach the battery to the capacitor ...' },
      { text: 'Note how the battery has charged the capacitor positively and negatively on either side. No [[current|current]] is flowing however, only a constant [[voltage|voltage]] has been built up across the capacitor.', at: 'note' },
    ],
    alt: 'The battery is wired to the capacitor through an ammeter. Plus charges build up on the top plate and minus charges on the bottom plate; the ammeter reads zero: no current flows across the gap.',
  },
  {
    id: 'removed', movie: 'LEC49', title: 'The charge stays', heading: 'battery removed',
    clips: ['c27_4'], scene: dcScene({ step: 'removed' }),
    slide: [{ text: 'Despite the removal of the voltage source, the capacitor maintains the charge and voltage across its plates.', at: 'removed' }],
    alt: 'The battery is removed and disconnected; the plus and minus charges remain on the capacitor plates.',
  },
  {
    id: 'ac', movie: 'LEC50', title: 'Alternating voltage: try the sliders', heading: 'The effect of frequency on Impedance',
    clips: ['cap1'], scene: acScene(),
    hold: true,   // learner-driven controls: the 1998 screen waited for NEXT
    slide: [
      { text: 'What effect does [[frequency|frequency]] have on capacitive [[currents|current]]?' },
      { text: 'Adjust the voltage and frequency and observe the effect on the amount of current, displayed by the ammeter.', at: 'adjust' },
      { text: 'Note the effect on the rate of change of the capacitor polarity as you adjust the frequency of the voltage source.', at: 'note' },
    ],
    alt: 'An alternating voltage source connected through an ammeter to a parallel-plate capacitor. V and f sliders set the voltage and frequency; the plates are charged and recharged with alternating polarity, and the ammeter shows the resulting current, which rises with voltage and with frequency.',
  },
  {
    id: 'impedance', movie: 'LEC51', title: 'Impedance decreases with frequency', heading: 'The effect of frequency on Impedance',
    clips: ['lec51'], scene: acScene({ extra: 'zr' }),
    slide: [{ text: '[[Impedance|impedance]] is very much like [[resistance|resistance]], except that [[impedance|impedance]] is dependent on the [[frequency|frequency]] of the applied voltage. The [[impedance|impedance]] to [[current|current]] actually decreases with increased [[frequency|frequency]].' }],
    alt: 'The same AC capacitor circuit with V and f sliders. Labels: Z ~ R, and Z represents the capacitor’s impedance to the flow of current.',
  },
  {
    id: 'zcf', movie: 'LEC52', title: 'Z ~ 1 / Cf', heading: 'The effect of frequency on Impedance',
    clips: ['lec52'], scene: acScene({ extra: 'zcf' }),
    slide: [{ text: '[[Frequency|frequency]] (f) has a significant effect on the impedance (Z) to [[current|current]] flow in a capacitive [[circuit|circuit]]. The size of the capacitor (C) has an equal effect.' }],
    alt: 'The AC capacitor circuit with V and f sliders and the equation Z ~ 1 / Cf.',
  },
  {
    id: 'esu', movie: 'LEC53', title: 'The electrosurgical dilemma', heading: 'The Electrosurgical Circuit',
    clips: ['lec53'], scene: esuScene(),
    slide: [
      { text: 'Recall ESU [[frequency|frequency]] ≈ 300 000 - 1 000 000 Hz    neuromuscular stimulation < 10 000 Hz' },
      { text: 'This causes a bit of a dilemma, we require the operating [[frequency|frequency]] to be high enough so that it does not produce stimulation, yet a low operating [[frequency|frequency]] will reduce the effect of capacitive [[current|current]].' },
      { text: 'Z ~ 1/Cf', formula: true, at: 'z' },
    ],
    alt: 'A frequency axis: neuromuscular stimulation occurs below 10 000 Hz; the ESU operates between 300 000 and 1 000 000 Hz. An arrow shows that higher frequency means more capacitive current, and the equation Z ~ 1/Cf is recalled.',
  },
  {
    id: 'hall3', movie: 'LEC54', title: 'Capacitance in electrosurgery (video)', heading: 'Capacitance in Electrosurgery',
    video: { src: 'HALL3.mp4', w: 240, h: 180, dur: 49.933, source: 'HALL3.mov',
      captions: [
        [1.08, 4.4, 'Therefore, the surgeon can no longer assume'],
        [4.4, 7.89, 'that insulation will protect the patient or themselves from electrosurgical current.'],
        [9.76, 14.75, 'Recall that a capacitor can be made up by any two conductors separated by an insulator.'],
        [15.68, 17.96, 'These conductors can take on many forms.'],
        [18.83, 21.7, 'One common capacitance situation is that of'],
        [21.7, 26.65, 'two concentric conductive cylinders separated by a non-conductive material.'],
        [31.08, 33.63, 'The best example of capacitance in electrosurgery'],
        [34.07, 37.46, 'is the laparoscopic active electrode and the metal cannula.'],
        [38.68, 41.9, 'The electrode and the metal cannula are two excellent conductors'],
        [42.0, 46.17, 'separated by the electrode’s insulation and the air gap within the cannula,'],
        [46.17, 48.38, 'a cylindrical capacitor.'],
      ] },
    slide: [
      { text: 'Since capacitive currents are present in high-frequency scenarios, one must be aware of these unintended current paths in electrosurgery.' },
      { text: 'The danger of capacitive [[currents|current]], is that they are unintended. Unintended and therefore uncontrolled, unpredictable, and unwanted!' },
    ],
    alt: 'Original 1998 video: capacitance in electrosurgery, two concentric conductive cylinders, and the laparoscopic active electrode inside a metal cannula.',
  },
  {
    id: 'cylinder', movie: 'LEC55', title: 'The cylindrical capacitor', heading: 'The cylindrical capacitor',
    clips: ['c29_8'], scene: cylinderScene(),
    slide: [
      { text: 'Recall that [[capacitance|capacitance]] is based on area and distance, C ~ a/d. Therefore if we want to minimize the size of the capacitor, we need to minimize the length of the cylindrical conductors and maximize the gap between them.' },
      { text: 'We’ll cover more practical ways of dealing with [[capacitance|capacitance]] in the clinical section. For now, let’s take a look at how effective rubber gloves are at blocking capacitive [[current|current]].' },
    ],
    alt: 'Cross-section of a cylindrical capacitor: the active electrode, its insulation, the air gap and the metal cannula; below, the length of the cylinder; beside it, the original 1998 photograph of a laparoscopic electrode in a cannula.',
  },
  {
    id: 'glove', movie: 'LEC56', title: 'Your glove as an insulator', heading: 'Your glove as an insulator',
    clips: ['lec56a', 'lec56b'], scene: gloveScene(),
    slide: [{ text: 'Can the glove protect you from capacitive currents?' }],
    alt: 'Layers: the cutting surface, the surgical glove (a good insulator) and the hand, with a question mark: can the glove protect you?',
  },
  {
    id: 'hall4', movie: 'LEC56', title: 'The glove demonstration (video)', heading: 'Your glove as an insulator',
    video: { src: 'HALL4.mp4', w: 240, h: 180, dur: 37.3, source: 'HALL4.mov',
      captions: [
        [2.0, 9.0, 'Here, we will repeat the previous demonstration with a glove applied.'],
        [10.3, 14.1, 'Despite the rubber insulation between the cutting surface and the hand,'],
        [14.38, 17.62, 'electric current seemingly passes through the insulation.'],
        [17.99, 19.8, 'This is a result of capacitance.'],
        [24.08, 25.74, 'Here a second glove is applied.'],
        [28.9, 33.6, 'Despite the increase in the insulation between the cutting surface and the hand,'],
        [33.6, 37.28, 'current continues to flow as before.'],
      ] },
    slide: [{ text: 'Recall that a circuit must be complete in order for [[current|current]] to flow. A surgical glove is a good insulator and normally could block the flow of [[current|current]]. However, at the high [[frequency|frequency]] of operation of the ESU, the [[current|current]] seemingly passes through the glove uninhibited.' }],
    alt: 'Original 1998 video: the earlier demonstration repeated with a glove, then two gloves; current continues to pass through the insulation.',
  },
];

export default {
  id: 'capacitance',
  progressId: 'hall.nerve.capacitance',
  cover: 'img/area_lecture.jpg',
  css: new URL('./capacitance.css', import.meta.url).href,
  sourceNote: 'Narration, video and on-screen text from the 1998 disc (LEC43–LEC56). The V / f slider read-out follows the 1998 program. Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
