// "The Electrosurgical Circuit": lesson module for #/lesson/circuit
// (catalog id hall.circuit.esu). Lesson-module contract: AUTHORING.md.
// This lesson predates the scene toolkit: it draws ONE persistent custom stage
// (`stage` below: an SVG whose groups move between the 'circuit', 'esu' and
// 'split' layouts via CSS in ./circuit.css) instead of per-step scenes.
//
// Source: 1998 Director movies LEC19-LEC24 (LEC19 sets the completion global
// geleccircuit = 1, LEC24 sets it to 2 and continues to LEC25 "Heat Transfer").
// Narration = the ORIGINAL WAV clips (asset hashes from ../data/LEC*.json).
// Captions were transcribed locally with whisper (small.en), proofread against
// the on-screen text, and timed from word timestamps. Times are clip-local
// seconds. On-screen text (`slide`) is verbatim from the richtext members.
//
// Each clip may carry `beats`: [t, name] pairs that switch on a stage state
// (`is-<name>` class) at clip-local time t; a beat stays on for the rest of the
// step unless an `off` time is given ([t, name, off]).

/* ------------------------------------------------------------------ stage geometry
   One SVG (viewBox 960x540) holds every scene; CSS moves groups between scenes.
   E = the photoreal ESU front (img/lesson_esu.jpg, 16:9), F = the surgical field
   (img/lesson_field.jpg, mirrored so both cables leave on the left, 4:3).
   Fractions were measured on the generated images. */
const E = { x: 8, y: 150, w: 500, h: 281.25 };
const F = { x: 548, y: 96, w: 412, h: 309 };
const ep = (fx, fy) => [+(E.x + fx * E.w).toFixed(1), +(E.y + fy * E.h).toFixed(1)];
const er = (x0, y0, x1, y1) => { const [ax, ay] = ep(x0, y0); const [bx, by] = ep(x1, y1); return { x: ax, y: ay, w: +(bx - ax).toFixed(1), h: +(by - ay).toFixed(1) }; };
const fp = (fx, fy) => [+(F.x + fx * F.w).toFixed(1), +(F.y + fy * F.h).toFixed(1)];

const ZONES = {
  cut: er(0.142, 0.319, 0.320, 0.582),
  blend: er(0.333, 0.319, 0.502, 0.582),
  coag: er(0.517, 0.319, 0.685, 0.582),
  power: er(0.713, 0.322, 0.860, 0.576),
  display: er(0.721, 0.335, 0.852, 0.444),
  up: er(0.721, 0.473, 0.776, 0.565),
  onoff: er(0.155, 0.644, 0.228, 0.783),
  ret: er(0.560, 0.667, 0.677, 0.765),
  act: er(0.738, 0.667, 0.851, 0.765),
  esu: er(0.08, 0.17, 0.92, 0.84),
};
// The LEC20 question's clickable controls (zones above, in viewBox units).
const HOTSPOTS = [
  { key: 'cut', zone: 'cut', label: 'Cut mode button', wrong: 'That is the cut mode button.' },
  { key: 'blend', zone: 'blend', label: 'Blend mode button', wrong: 'That is the blend mode button.' },
  { key: 'coag', zone: 'coag', label: 'Coag mode button', wrong: 'That is the coag mode button.' },
  { key: 'power', zone: 'power', label: 'Power display and up/down buttons' },
  { key: 'onoff', zone: 'onoff', label: 'On/off switch', wrong: 'That is the on/off switch.' },
  { key: 'ret', zone: 'ret', label: 'Return electrode connector', wrong: 'That is the return electrode connector.' },
  { key: 'act', zone: 'act', label: 'Active electrode connector', wrong: 'That is the active electrode connector.' },
];

function circuitGroup() {
  // Simple electric circuit: AC voltage source, current path, resistive element.
  const loop = 'M250 196 C250 96 710 86 710 200 L710 340 C710 452 250 444 250 344 Z';
  const sine = 'M196 270 C214 222 232 222 250 270 S286 318 304 270';
  return `
  <g class="ls-g ls-g-circ">
    <path class="ls-wire ls-wire--shadow" d="M250 196 C250 96 710 86 710 200 M710 340 C710 452 250 444 250 344"/>
    <path class="ls-wire ls-wire--core" d="M250 196 C250 96 710 86 710 200 M710 340 C710 452 250 444 250 344"/>
    <path class="ls-dots ls-dots--circ" d="${loop}"/>
    <g class="ls-source">
      <circle class="ls-hl ls-hl-s" cx="250" cy="270" r="96"/>
      <rect x="236" y="178" width="28" height="22" rx="5" class="ls-term-cap"/>
      <rect x="236" y="340" width="28" height="22" rx="5" class="ls-term-cap"/>
      <circle cx="250" cy="270" r="76" fill="#06201d"/><circle cx="250" cy="270" r="76" fill="url(#ls-glass)" stroke="url(#ls-rim)" stroke-width="2.5"/>
      <ellipse cx="226" cy="232" rx="34" ry="16" fill="#fff" opacity=".10" transform="rotate(-28 226 232)"/>
      <path d="${sine}" fill="none" stroke="var(--ls-sine)" stroke-width="6" stroke-linecap="round"/>
    </g>
    <g class="ls-resistor">
      <rect class="ls-hl ls-hl-r" x="660" y="178" width="100" height="184" rx="30"/>
      <rect x="704" y="176" width="12" height="30" rx="3" class="ls-term-cap"/>
      <rect x="704" y="334" width="12" height="30" rx="3" class="ls-term-cap"/>
      <rect x="680" y="200" width="60" height="140" rx="18" fill="url(#ls-metal)" stroke="rgba(255,255,255,.14)"/>
      <rect x="680" y="222" width="60" height="9" fill="#c99a4a" opacity=".85"/>
      <rect x="680" y="246" width="60" height="9" fill="#2fc0ab" opacity=".8"/>
      <rect x="680" y="270" width="60" height="9" fill="#8a6bd8" opacity=".75"/>
      <rect x="680" y="306" width="60" height="9" fill="#d65b5b" opacity=".75"/>
      <rect x="684" y="202" width="10" height="136" rx="5" fill="#fff" opacity=".07"/>
    </g>
    <g class="ls-lab ls-lab--circ">
      <text x="150" y="262" text-anchor="end">voltage</text><text x="150" y="292" text-anchor="end">source</text>
      <text x="780" y="262">resistive</text><text x="780" y="292">element</text>
      <text x="480" y="78" text-anchor="middle">current path</text>
    </g>
  </g>`;
}

function esuGroup() {
  const [ax, ay] = [ZONES.act.x + ZONES.act.w / 2, ZONES.act.y + ZONES.act.h / 2];
  const [rx, ry] = [ZONES.ret.x + ZONES.ret.w / 2, ZONES.ret.y + ZONES.ret.h / 2];
  const blueExit = fp(0, 0.505), greyExit = fp(0, 0.958);
  const tip = fp(0.459, 0.347);
  const handle = fp(0.228, 0.41);
  const padC = fp(0.266, 0.829);
  const activeCable = `M${ax} ${ay + 8} C${ax + 4} ${ay + 62} ${ax + 70} ${ay + 66} ${ax + 92} ${ay + 6} S${blueExit[0] - 26} ${blueExit[1] + 2} ${blueExit[0] + 4} ${blueExit[1]}`;
  const returnTail = `C${greyExit[0] - 60} ${greyExit[1] + 70} ${rx + 30} ${ry + 110} ${rx} ${ry + 8}`;
  const returnCable = `M${greyExit[0] + 4} ${greyExit[1]} ${returnTail}`;
  // Conventional current path for the particles: ESU active -> pencil -> tissue -> pad -> return -> ESU.
  const inField = (pts) => pts.map(([x, y]) => fp(x, y).join(' ')).join(' L');
  const activeIn = `L${inField([[0.09, 0.543], [0.138, 0.529], [0.18, 0.46], [0.205, 0.418]])} L${handle.join(' ')} L${tip.join(' ')}`;
  const returnIn = `M${padC.join(' ')} L${inField([[0.228, 0.842], [0.172, 0.861], [0.103, 0.912], [0.041, 0.949]])} L${greyExit[0] + 4} ${greyExit[1]}`;
  const fan = [[0.30, 0.80], [0.36, 0.80], [0.42, 0.80]].map(([x, y]) => `M${tip.join(' ')} Q${fp(0.43, 0.60).join(' ')} ${fp(x, y).join(' ')}`).join(' ');
  const bars = Array.from({ length: 8 }, (_, i) => {
    const d = ZONES.display, bw = (d.w - 16) / 8;
    return `<rect class="ls-bar" style="--i:${i}" x="${(d.x + 8 + i * bw + 1).toFixed(1)}" y="${(d.y + 7).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${(d.h - 14).toFixed(1)}" rx="1.5"/>`;
  }).join('');
  const z = ZONES;
  const lab = (k, text, dy = 0) => `<text x="${(z[k].x + z[k].w / 2).toFixed(1)}" y="${(z[k].y + 12 + dy).toFixed(1)}" text-anchor="middle">${text}</text>`;
  return `
  <g class="ls-g ls-g-esu">
    <g class="ls-field">
      <rect class="ls-hl ls-hl-r" x="${F.x - 6}" y="${F.y - 6}" width="${F.w + 12}" height="${F.h + 12}" rx="22"/>
      <image href="img/lesson_field.jpg" x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" mask="url(#ls-fieldmask)" preserveAspectRatio="xMidYMid slice"/>
      <path class="ls-tissue" d="${fan}"/>
      <path class="ls-dots ls-dots--tissue" d="${fan}"/>
    </g>
    <path class="ls-cable ls-cable--shadow" d="${activeCable}"/>
    <path class="ls-cable ls-cable--active" d="${activeCable}"/>
    <path class="ls-cable ls-cable--shadow" d="${returnCable}"/>
    <path class="ls-cable ls-cable--return" d="${returnCable}"/>
    <rect class="ls-hl ls-hl-s" x="${z.esu.x - 6}" y="${z.esu.y - 6}" width="${z.esu.w + 12}" height="${z.esu.h + 12}" rx="22"/>
    <image class="ls-esu-img" href="img/lesson_esu.jpg" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" mask="url(#ls-esumask)"/>
    <rect class="ls-plug" x="${ax - 13}" y="${ay - 7}" width="26" height="18" rx="4"/>
    <rect class="ls-plug ls-plug--ret" x="${rx - 13}" y="${ry - 7}" width="26" height="18" rx="4"/>
    <g class="ls-panel-hl">
      <rect class="ls-ring ls-ring--panel" x="${(E.x + 0.1 * E.w).toFixed(1)}" y="${(E.y + 0.29 * E.h).toFixed(1)}" width="${(0.8 * E.w).toFixed(1)}" height="${(0.32 * E.h).toFixed(1)}" rx="12"/>
      <rect class="ls-ring ls-ring--power" x="${z.power.x - 4}" y="${z.power.y - 4}" width="${z.power.w + 8}" height="${z.power.h + 8}" rx="11"/>
      <rect class="ls-ring ls-ring--up" x="${z.up.x - 3}" y="${z.up.y - 3}" width="${z.up.w + 6}" height="${z.up.h + 6}" rx="7"/>
    </g>
    <g class="ls-level">${bars}</g>
    <g class="ls-panel-lab">
      ${lab('cut', 'CUT')}${lab('blend', 'BLEND')}${lab('coag', 'COAG')}
      <text x="${(z.power.x + z.power.w / 2).toFixed(1)}" y="${(z.power.y - 1).toFixed(1)}" text-anchor="middle">POWER</text>
      <text x="${(z.ret.x + z.ret.w / 2).toFixed(1)}" y="${(z.ret.y - 4).toFixed(1)}" text-anchor="middle">RETURN</text>
      <text x="${(z.act.x + z.act.w / 2).toFixed(1)}" y="${(z.act.y - 4).toFixed(1)}" text-anchor="middle">ACTIVE</text>
    </g>
    <path class="ls-dots ls-dots--active" d="${activeCable} ${activeIn}"/>
    <path class="ls-dots ls-dots--return" d="${returnIn} ${returnTail}"/>
    <g class="ls-volt" transform="translate(${ax + 64} ${ay + 40})">
      <rect x="0" y="-17" width="112" height="34" rx="17"/>
      <text x="56" y="6" text-anchor="middle">VOLTAGE ↑</text>
    </g>
    <g class="ls-callout">
      <path d="M${tip[0] + 4} ${tip[1] - 6} L${tip[0] + 40} ${tip[1] - 52} L${tip[0] + 120} ${tip[1] - 52}"/>
      <text x="${tip[0] + 44}" y="${tip[1] - 60}">active electrode</text>
      <path d="M${padC[0] + 50} ${padC[1] + 6} L${padC[0] + 90} ${padC[1] + 52} L${padC[0] + 172} ${padC[1] + 52}"/>
      <text x="${padC[0] + 94}" y="${padC[1] + 44}">dispersive electrode</text>
    </g>
    <g class="ls-lab ls-lab--split">
      <text x="${E.x + E.w / 2}" y="${E.y + E.h + 72}" text-anchor="middle">electrosurgery unit</text>
      <text x="${F.x + F.w / 2}" y="${F.y - 26}" text-anchor="middle">patient</text>
      <text x="${F.x + 70}" y="${E.y + E.h + 72}" text-anchor="middle">cables</text>
    </g>
  </g>`;
}

function equationGroup() {
  // ↑P → ↑V = ↑I R   (LEC24 on-screen text, Symbol-font arrows restored)
  return `
  <g class="ls-g ls-g-eq" text-anchor="middle">
    <text class="ls-eq" x="480" y="455">
      <tspan class="ls-eq__t ls-eq__p"><tspan class="ls-up">↑</tspan>P</tspan>
      <tspan class="ls-eq__t ls-eq__arrow" dx="18">→</tspan>
      <tspan class="ls-eq__t ls-eq__v" dx="18"><tspan class="ls-up">↑</tspan>V</tspan>
      <tspan class="ls-eq__t ls-eq__eq" dx="18">=</tspan>
      <tspan class="ls-eq__t ls-eq__i" dx="18"><tspan class="ls-up">↑</tspan>I</tspan>
      <tspan class="ls-eq__t ls-eq__r" dx="14">R</tspan>
    </text>
    <text class="ls-eq-note ls-eq-note--r" x="740" y="500">resistance constant</text>
    <text class="ls-eq-note ls-eq-note--d" x="480" y="508">more power delivered to the system</text>
  </g>`;
}

function stageSvg() {
  return `<svg class="ls-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="ls-glass" cx="40%" cy="35%" r="75%">
        <stop offset="0" stop-color="#3fd0bd" stop-opacity=".55"/>
        <stop offset=".55" stop-color="#0f6f66" stop-opacity=".55"/>
        <stop offset="1" stop-color="#062b27" stop-opacity=".9"/>
      </radialGradient>
      <linearGradient id="ls-rim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#a5ebdf"/><stop offset="1" stop-color="#0b6157"/>
      </linearGradient>
      <linearGradient id="ls-metal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#2a343b"/><stop offset=".35" stop-color="#5d6b73"/><stop offset=".7" stop-color="#3a464e"/><stop offset="1" stop-color="#1e262c"/>
      </linearGradient>
      <linearGradient id="ls-fade-h" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".06" stop-color="#fff" stop-opacity="1"/><stop offset=".94" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="ls-fade-v" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity="1"/><stop offset=".9" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="ls-soft" cx="50%" cy="50%" r="50%">
        <stop offset=".62" stop-color="#fff"/><stop offset=".86" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ls-soft-esu" cx="50%" cy="46%" r="50%">
        <stop offset=".7" stop-color="#fff"/><stop offset=".9" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <mask id="ls-fieldmask" maskUnits="userSpaceOnUse" x="${F.x - 10}" y="${F.y - 10}" width="${F.w + 20}" height="${F.h + 20}">
        <rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" fill="url(#ls-soft)"/>
      </mask>
      <mask id="ls-esumask" maskUnits="userSpaceOnUse" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}">
        <rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" fill="url(#ls-soft-esu)"/>
      </mask>
    </defs>
    ${circuitGroup()}
    ${esuGroup()}
    ${equationGroup()}
  </svg>`;
}


// Hotspots in % of the stage (the player positions them over the zoom layer).
const HOTSPOTS_PCT = HOTSPOTS.map((h) => { const z = ZONES[h.zone]; return { key: h.key, label: h.label, wrong: h.wrong, x: +(z.x / 9.6).toFixed(2), y: +(z.y / 5.4).toFixed(2), w: +(z.w / 9.6).toFixed(2), h: +(z.h / 5.4).toFixed(2) }; });

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });

// Clip library (hash, exact duration from ffprobe / data JSON).
const clips = {
  c17_1: c('10882f7033df7a74.wav', 7.755, 'LEC19', '17-1', [
    [0.04, 4.6, 'Just as these electrical principles can be extended to the cardiovascular system,'],
    [4.87, 7.75, 'they can also be extended to the electrosurgical circuit.'],
  ], [[0.2, 'flow']]),
  c17_2: c('1f9b8d0996656fe6.wav', 8.139, 'LEC20', '17-2', [
    [0.09, 3.95, 'Although a conventional electrosurgical unit doesn’t have a voltage setting,'],
    [4.0, 8.1, 'it normally has a setting that will directly affect the voltage delivered.'],
  ], [[0.1, 'flow'], [3.0, 'panel'], [7.0, 'voltage']]),
  thisPower: c('9cea124456015688.wav', 1.573, 'LEC20', 'thisthepower', [
    [0.03, 1.55, 'This is the power setting.'],
  ], [[0, 'power']]),
  c17_2b: c('98bb2cf328233f8d.wav', 22.599, 'LEC21', '17-2b', [
    [0.0, 3.9, 'The units for power are watts, or joules per second.'],
    [4.0, 7.95, 'This control can be thought of as an energy setting,'],
    [8.1, 11.1, 'if you also consider the amount of time the unit is activated,'],
    [11.18, 14.7, 'where energy equals power times time.'],
    [15.0, 18.9, 'Power is also defined as the product of voltage and current.'],
    [19.0, 22.5, 'Power equals volts times current.'],
  ], [[0, 'power'], [0.7, 'f-watts'], [4.0, 'l2'], [11.18, 'f-energy'], [15.0, 'l3'], [15.0, 'f-pvi'], [19.0, 'f-pvi-em']]),
  c17_2a: c('6221c0c8deac9c16.wav', 9.845, 'LEC22', '17-2a', [
    [0.26, 3.55, 'Since power is defined as the product of voltage and current,'],
    [3.64, 6.75, 'increasing the power setting on an electrosurgical unit'],
    [6.8, 9.8, 'will increase the voltage output of that unit.'],
  ], [[0, 'power'], [0, 'f-pvi'], [0.2, 'flow'], [3.64, 'up'], [4.4, 'level'], [6.8, 'voltage']]),
  c17_3: c('7202479945d6dd46.wav', 17.136, 'LEC23', '17-3', [
    [0.14, 2.85, 'If we consider the tissue at the surgical site,'],
    [2.92, 5.3, 'and the patient as a resistive element,'],
    [5.44, 8.3, 'and the electrodes and cables as the path for current,'],
    [8.36, 12.2, 'we can consider the electrosurgical unit as the voltage source,'],
    [12.28, 17.0, 'with the power setting directly affecting the voltage output of the device.'],
  ], [[0, 'flow'], [0.14, 'map-r', 5.44], [5.44, 'map-p', 8.36], [8.36, 'map-s', 17.2], [12.5, 'power']]),
  c17_4a: c('e7d5e7233d397d77.wav', 6.316, 'LEC24', '17-4a', [
    [0.07, 3.8, 'As the power setting is increased on an electrosurgical unit,'],
    [3.89, 6.3, 'the voltage applied to the circuit increases.'],
  ], [[0, 'flow'], [0.3, 'eq-p'], [0.3, 'power'], [0.9, 'level'], [3.89, 'eq-v'], [3.89, 'voltage']]),
  c17_4b: c('28751b7590aee712.wav', 4.725, 'LEC24', '17-4b', [
    [0.06, 1.9, 'If the resistance is constant,'],
    [1.95, 4.7, 'the amount of current flowing will also increase.'],
  ], [[0.06, 'eq-r'], [1.95, 'eq-i'], [1.95, 'fast']]),
  c17_4c: c('9f28ca9f60c0047e.wav', 6.467, 'LEC24', '17-4c', [
    [0.02, 3.55, 'The initial increase in voltage produces an increase in current'],
    [3.6, 6.4, 'and therefore an increase in power delivered to the system.'],
  ], [[3.6, 'delivered']]),
  c17_5: c('474b2c3f59cdb788.wav', 5.573, 'LEC24', '17-5', [
    [0.08, 2.8, 'Again, all these elements must be present'],
    [2.84, 5.5, 'for the circuit to be complete and current to flow.'],
  ], [[0, 'all'], [0, 'l2']]),
};

// Glossary entries, verbatim from the 1998 TERMS movie (frame labels in
// brackets). The original slides linked these words to the glossary.
const glossary = {
  voltage: { code: 'V1' },
  current: { code: 'C7' },
  circuit: { code: 'C4' },
  esu: { code: 'E3' },
  power: { code: 'P2' },
};

// Steps = the 1998 slide sequence. `slide` lines are the on-screen text;
// [[term|key]] marks a word the original linked to the glossary. `at` is the
// beat name that reveals a line (omit = visible from the start).
const steps = [
  {
    id: 'electric', movie: 'LEC19', heading: 'The Electric Circuit',
    title: 'From the electric circuit', scene: 'circuit',
    clips: ['c17_1'],
    slide: [],
    alt: 'Diagram of a simple electric circuit: an alternating voltage source connected by a current path to a resistive element, with current flowing around the loop.',
  },
  {
    id: 'esu', movie: 'LEC20', heading: 'The Electrosurgical Circuit',
    title: 'The electrosurgical circuit', scene: 'esu',
    clips: ['c17_2'],
    slide: [],
    question: {
      type: 'hotspot',
      prompt: 'Where is the [[voltage|voltage]] control on an [[electrosurgical unit|esu]]?',
      hint: 'Select the control on the unit.',
      groupLabel: 'Electrosurgical unit controls',
      hotspots: HOTSPOTS_PCT,
      answer: 'power',
      confirm: 'thisPower',
      correctText: 'This is the power setting.',
      confirmBeats: ['power', 'flow'],
    },
    alt: 'An electrosurgical unit connected to a patient: the active cable runs to the electrosurgical pencil at the surgical site, and the return cable runs from the dispersive electrode on the thigh back to the unit.',
  },
  {
    id: 'power', movie: 'LEC21', heading: 'The Power Setting',
    title: 'The power setting', scene: 'esu', zoom: 'panel',
    clips: ['c17_2b'],
    // In 1998, skipping the question with the arrow played "This is the power
    // setting." at the start of LEC21 (sound channel 2 at full volume only when
    // gThisIsThePowerSetting = 2). Reproduced: prepended when not answered.
    preIfUnanswered: 'thisPower',
    slide: [
      { text: 'The units for [[power|power]] are watts, or joules per second.' },
      { text: 'This control can also be thought of as an energy setting.', at: 'l2' },
      { text: '[[Power|power]] is also defined as the product of [[voltage|voltage]] and [[current|current]].', at: 'l3' },
      { text: 'P = V × I', formula: true, at: 'l3' },
    ],
    alt: 'Close-up of the electrosurgical unit front panel with the power control highlighted.',
  },
  {
    id: 'voltage', movie: 'LEC22', heading: 'The Power Setting',
    title: 'Power setting and voltage output', scene: 'esu',
    clips: ['c17_2a'],
    slide: [
      { text: 'The units for [[power|power]] are watts, or joules per second.' },
      { text: 'This control can also be thought of as an energy setting.' },
      { text: '[[Power|power]] is also defined as the product of [[voltage|voltage]] and [[current|current]].' },
      { text: 'P = V × I', formula: true },
    ],
    alt: 'The power setting on the electrosurgical unit is raised and the voltage output of the unit increases.',
  },
  {
    id: 'mapping', movie: 'LEC23', heading: 'The Power Setting',
    title: 'The ESU as the voltage source', scene: 'split',
    clips: ['c17_3'],
    map: [
      { key: 'r', a: 'resistive element', b: 'patient' },
      { key: 'p', a: '[[current|current]] path', b: 'cables' },
      { key: 's', a: '[[voltage|voltage]] source', b: '[[electrosurgery unit|esu]]' },
    ],
    alt: 'Side by side: the simple electric circuit and the electrosurgical circuit. The resistive element corresponds to the patient, the current path to the cables, and the voltage source to the electrosurgical unit.',
  },
  {
    id: 'increase', movie: 'LEC24', heading: 'The Power Setting',
    title: 'Turning up the power', scene: 'split',
    clips: ['c17_4a', 'c17_4b', 'c17_4c', 'c17_5'],
    slide: [
      { text: 'Increasing the [[Power|power]] setting on an ESU will increase the [[Voltage|voltage]] output of the unit.' },
      { text: 'All elements must be present for a complete [[circuit|circuit]].', at: 'l2' },
    ],
    stageClass: 'has-eq',
    alt: 'Raising the power setting raises the voltage; with constant resistance the current rises, and so does the power delivered. All elements must be present for a complete circuit.',
  },
];

export default {
  id: 'circuit',
  progressId: 'hall.circuit.esu',
  cover: 'img/lesson_cover.jpg',
  css: new URL('./circuit.css', import.meta.url).href,
  sourceNote: 'Narration and on-screen text from the 1998 disc (LEC19–LEC24). Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
  // Persistent custom stage: mounted once, kept across steps.
  stage: {
    mount(api) {
      api.layer.insertAdjacentHTML('afterbegin', stageSvg());
      api.frame.insertAdjacentHTML('beforeend', `
        <div class="ls-cards" aria-hidden="true">
          <div class="ls-fcard ls-fcard--watts"><span class="ls-fcard__k">Power</span><span class="ls-fcard__f">1&nbsp;W = 1&nbsp;J/s</span><span class="ls-fcard__n">watts = joules per second</span></div>
          <div class="ls-fcard ls-fcard--energy"><span class="ls-fcard__k">Energy</span><span class="ls-fcard__f">E = P &times; t</span><span class="ls-fcard__n">power &times; time activated</span></div>
          <div class="ls-fcard ls-fcard--pvi"><span class="ls-fcard__k">Power</span><span class="ls-fcard__f">P = V &times; I</span><span class="ls-fcard__n">voltage &times; current</span></div>
        </div>`);
    },
  },
};
