// "Resistance and heat" (catalog id hall.heat.resistive): lesson module for
// #/lesson/resistance-heat. Contract: AUTHORING.md.
//
// Source: 1998 Director movies LEC26 and LEC27.
//   LEC26  "The heat equation for a resistive element:  Heat energy in Joules
//          ~ I²Rt / a" (the equation is four glyph bitmaps I, R, t, a plus a
//          superscript 2). After narration 19-1 the screen said "Choose a
//          parameter for a definition ..."; rolling over a glyph (Lingo
//          `parameters`: sprites 6-9) lit it and swapped the panel below for its
//          definition (bitmaps Current / Resitance / Time / Area = text members
//          #70 #71 #72 #69). Reproduced as an "explore" question: hotspots on
//          the four symbols; the scene lights the symbol and shows the same
//          definition panel on hover, focus or selection.
//   LEC27  heat sinks and wires: three original photographs (WIRES.BMP,
//          HEATSI~1.BMP, HEATSI~2.BMP) and five text blocks; narration "9";
//          "current" linked to the glossary (C7).
// Captions: whisper (small.en) word timings, proofread. Clip-local seconds.
// Text edits: "proportionaly" -> "proportionally" (LEC26 Time definition).

import { custom } from '../../lib/scenes.js';
import { esc } from '../../lib/util.js';

const clips = {
  c19_1: { snd: 'f61939d9f5ae10e2.wav', dur: 5.352, movie: 'LEC26', label: '19-1',
    cues: [[0.04, 2.72, 'The amount of heat produced can be represented'], [2.72, 5.3, 'by the heat equation for a resistive element.']],
    beats: [[0.0, 'heat'], [2.76, 'eq']] },
  c9: { snd: '08bf16738c8da9df.wav', dur: 4.116, movie: 'LEC27', label: '9',
    cues: [[0.1, 4.05, 'It is generally undesirable for electrical circuits to produce heat.']],
    beats: [[0, 'l1'], [0.6, 'sinks'], [1.4, 'fins'], [2.2, 'wires'], [3.0, 'l5']] },
};

const glossary = {
  current: { code: 'C7' },
};

/* ---------------------------------------------------------------- LEC26 equation */
// Parameter definitions: the 1998 text members, verbatim.
const PARAMS = [
  { key: 'I', name: 'Current', lines: ['amount of current delivered to resistive element.', 'a small change in current has a large change in the amount of heat generated.'], box: [522, 112, 70, 132] },
  { key: 'R', name: 'Resistance', lines: ['amount of resistance in ohms.', 'the greater the resistance to the flow of current the greater the amount of heat energy produced.'], box: [612, 112, 84, 132] },
  { key: 't', name: 'Time', lines: ['amount of time current is applied to the resistive element.', 'heat is produced proportionally to amount of time the current is activated.'], box: [700, 112, 62, 132] },
  { key: 'a', name: 'Area', lines: ['cross sectional Area of resistive element.', 'More heat is generated if the physical dimensions of the resistive element are smaller.'], box: [604, 272, 84, 112] },
];
const pctBox = ([x, y, w, h]) => ({ x: +(x / 9.6).toFixed(2), y: +(y / 5.4).toFixed(2), w: +(w / 9.6).toFixed(2), h: +(h / 5.4).toFixed(2) });

function equationScene() {
  let root = null, picked = null; const mounts = [];
  const show = (key) => {
    root.querySelectorAll('[data-p]').forEach((g) => g.classList.toggle('is-on', g.dataset.p === key));
    const p = PARAMS.find((x) => x.key === key);
    const card = root.querySelector('.rh-def');
    card.innerHTML = p ? `<p class="rh-def__k">${esc(p.name)}</p><ul>${p.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : '<p class="rh-def__hint">Choose a parameter for a definition ...</p>';
    card.classList.toggle('has-def', !!p);
  };
  return custom({
    mount(el, api) {
      el.classList.add('rh-eq');
      el.innerHTML = `<svg class="sc-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <g class="rh-lhs"><text x="300" y="176">Heat energy</text><text x="300" y="220">in</text><text x="300" y="264">Joules</text></g>
        <text class="rh-sim" x="446" y="244">~</text>
        <g class="rh-frac">
          <g data-p="I" class="rh-sym"><rect x="522" y="112" width="70" height="132" rx="12"/><text x="556" y="226">I</text><text class="rh-sup" x="590" y="158">2</text></g>
          <g data-p="R" class="rh-sym"><rect x="612" y="112" width="84" height="132" rx="12"/><text x="654" y="226">R</text></g>
          <g data-p="t" class="rh-sym"><rect x="700" y="112" width="62" height="132" rx="12"/><text x="731" y="226">t</text></g>
          <path class="rh-bar" d="M512 260 H772"/>
          <g data-p="a" class="rh-sym"><rect x="604" y="272" width="84" height="112" rx="12"/><text x="646" y="356">a</text></g>
        </g>
      </svg>
      <div class="rh-def"></div>`;
      root = el;
      show(null);
      const hk = (e) => e.target.closest?.('.ls-hot')?.dataset.hot;
      // A step's scene object can be re-mounted before the previous mount is
      // destroyed (the player cross-fades): keep listeners per mount.
      const off = []; mounts.push(off);
      const on = (type, fn) => { api.stage.addEventListener(type, fn, true); off.push(() => api.stage.removeEventListener(type, fn, true)); };
      on('pointerover', (e) => { const k = hk(e); if (k) show(k); });
      on('pointerout', (e) => { if (hk(e)) show(picked); });
      on('focusin', (e) => { const k = hk(e); if (k) show(k); });
      on('click', (e) => { const k = hk(e); if (k) { picked = k; show(k); } });
    },
    destroy() { (mounts.shift() || []).forEach((f) => f()); },
  });
}

/* ---------------------------------------------------------------- LEC27 photos */
const PHOTOS = {
  back: { img: '07f005e97aadd2ba.png', w: 240, h: 155, alt: 'The back of an electronic instrument with a large finned metal heat sink.' },
  sink: { img: '301933790cdd7824.png', w: 202, h: 128, alt: 'A black finned aluminium heat sink.' },
  wires: { img: '69e886291c9ee041.png', w: 243, h: 113, alt: 'Spools of electric wire of different thicknesses.' },
};
function heatSinkScene() {
  const wave = (x, i) => `<path class="rh-air" style="--i:${i}" d="M${x} 150 c-10 -16 10 -30 0 -46 s10 -30 0 -46"/>`;
  return custom({
    assets: Object.values(PHOTOS).map((p) => p.img),
    mount(el, api) {
      el.classList.add('rh-sinks');
      const fig = (k, cls, at) => { const p = PHOTOS[k]; return `<figure class="rh-photo ${cls}" data-at="${at}"><img src="${esc(api.asset(p.img))}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" decoding="async"><figcaption>Original 1998 photograph</figcaption></figure>`; };
      el.innerHTML = `${fig('back', 'rh-photo--back', 'sinks fins wires l5')}${fig('sink', 'rh-photo--sink', 'fins wires l5')}${fig('wires', 'rh-photo--wires', 'wires l5')}
        <svg class="rh-airsvg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <g class="rh-airs" data-at="sinks fins wires l5">${[600, 650, 700, 750, 800].map(wave).join('')}<text x="700" y="44" text-anchor="middle">cooler ambient air</text></g>
          <g class="rh-chip" data-at="fins wires l5"><path d="M792 318 L824 366"/><text x="828" y="386">metal fins</text></g>
        </svg>`;
    },
  });
}

export default {
  id: 'resistance-heat',
  progressId: 'hall.heat.resistive',
  css: new URL('./resistance-heat.css', import.meta.url).href,
  sourceNote: 'Narration, on-screen text and photographs from the 1998 disc (LEC26, LEC27). Captions transcribed from the original audio.',
  glossary,
  clips,
  steps: [
    {
      id: 'equation', movie: 'LEC26', title: 'The heat equation', heading: 'The heat equation for a resistive element',
      clips: ['c19_1'],
      scene: equationScene(),
      slide: [
        { text: 'The heat equation for a resistive element:' },
        { text: 'Heat energy in Joules ~ I² R t / a', formula: true, at: 'eq' },
      ],
      question: {
        type: 'explore',
        prompt: 'Choose a parameter for a definition ...',
        hint: 'Select I, R, t or a in the equation.',
        groupLabel: 'Parameters of the heat equation',
        hotspots: PARAMS.map((p) => ({ key: p.key, label: p.name, info: p.lines.map((l) => `– ${l}`).join(' '), ...pctBox(p.box) })),
      },
      alt: 'The heat equation for a resistive element: heat energy in joules is proportional to I squared times R times t, divided by a. Each symbol can be selected for its definition: current, resistance, time and area.',
    },
    {
      id: 'sinks', movie: 'LEC27', title: 'Heat sinks and wires', heading: 'Avoiding heat in electric circuits',
      clips: ['c9'],
      scene: heatSinkScene(),
      slide: [
        { text: 'It is generally undesirable for electric circuits to produce heat.' },
        { text: 'Heat sinks attempt to conduct heat away from internal circuits to the cooler ambient air.', at: 'sinks fins wires l5' },
        { text: 'Heat sinks use the surface area of their heat conductive metal fins to dissipate heat.', at: 'fins wires l5' },
        { text: 'Electric wire is made in a number of varying thicknesses to avoid heat generation', at: 'wires l5' },
        { text: 'They are designed to dissipate heat more effectively by using as little [[current|current]] as possible and as large a practical cross-sectional and surface area as possible.', at: 'l5' },
      ],
      alt: 'Three original 1998 photographs: the back of an instrument with a large finned heat sink, a separate finned heat sink, and spools of electric wire of different thicknesses. Animated heat rises from the fins toward the cooler ambient air.',
    },
  ],
};
