// "The bioheat equation" (catalog id hall.heat.bioheat): lesson module for
// #/lesson/bioheat. Contract: AUTHORING.md.
//
// Source: 1998 Director movies LEC33 and LEC34.
//   LEC33  "The Bioheat equation:  change in temperature = I²t / σρca²"
//          (verified on the original glyph bitmaps: I #13, t #17 and the
//          superscript 2 #44 over the bar; σ #30, ρ #15, c #19, a #28 and a
//          second #44 below it). Narration 22-1 and "11". Rolling over a glyph
//          (Lingo `parameters`) lit it and showed its name in the green box
//          (bitmaps #22-#27): I "current", ρ "tissue density", t "duration of
//          applied current", c "specific heat", a "area of current conduction",
//          σ "tissue conductivity"; three of them also lit a phrase of the text
//          (#32-#37). Reproduced as an "explore" question on the six symbols.
//          1998 oddity: the phrase "activation time" was wired to I/"current"
//          (sprites 6/21) while t carried "duration of applied current"; here
//          "activation time" is paired with t (the sensible reading).
//   LEC34  "The Bioheat Equation / clinical variables": thermometer, three
//          vertical sliders power / time / area (moveable sprites 10 / 11 / 9,
//          constrained to 220-pixel tracks), narration 23-1, 23-2, 23-3. The
//          frame script computed heat = (current² × time) / (area²) from the
//          sliders' vertical positions (screen pixels, larger = lower) and showed
//          one of five temperature captions (thresholds 243 / 223 / 187 / 133)
//          plus a mercury column of height 300 - heat (heat clamped at 88).
//          Rolling over a slider showed its explanation panel (#18-#20) and lit
//          its term of the equation. Reproduced exactly with the same arithmetic
//          (see thermo()).
// Captions: whisper (small.en) word timings, proofread. Clip-local seconds.
// Text edits: LEC33 "it's temperature" -> "its temperature"; "longer activation
// times of higher power settings" -> "... or higher power settings"; LEC34
// "Celsuis" -> "Celsius" (twice), "Irrversible" -> "Irreversible",
// "metbolism" -> "metabolism".

import { custom } from '../../lib/scenes.js';
import { esc } from '../../lib/util.js';

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  c22_1: c('05d1b77d35d7a502.wav', 8.94, 'LEC33', '22-1', [
    [0.08, 4.75, 'There are several other factors that also affect the amount of heat produced in this process.'],
    [5.0, 8.9, 'The bioheat equation summarizes these factors.'],
  ], [[5.42, 'eq']]),
  c11: c('202c8aada54d377a.wav', 9.288, 'LEC33', '11', [
    [0.2, 2.95, 'The activation time of the electrosurgical unit,'],
    [3.06, 6.3, 'and both the density and electrical resistivity of the tissue,'],
    [6.48, 9.0, 'influence the amount of heat produced.'],
  ], [[0, 'eq'], [0.21, 'b-t', 2.9], [3.39, 'b-rho', 4.28], [4.32, 'b-sigma', 6.4]]),
  c23_1: c('d0933da9bf0f4432.wav', 5.937, 'LEC34', '23-1', [
    [0.49, 2.33, 'According to the bioheat equation,'],
    [2.33, 5.9, 'the surgeon has a number of these parameters under their control.'],
  ], [[3.52, 'params']]),
  c23_2: c('461cb2b00b2df54e.wav', 8.081, 'LEC34', '23-2', [
    [0.11, 2.75, 'An electrosurgical unit does not have a current setting,'],
    [2.8, 8.0, 'but current can be directly controlled through the unit’s power setting, just as voltage can be.'],
  ], [[1.94, 'cur'], [5.23, 'power']]),
  c23_3: c('55f59f9dc52017fd.wav', 5.857, 'LEC34', '23-3', [
    [0.07, 5.6, 'Try adjusting these parameters with the sliders and see their effect on temperature generation in tissue.'],
  ], [[0, 'try']]),
};

const glossary = {
  esu: { code: 'E3' },
  current: { code: 'C7' },
  power: { code: 'P2' },
};

/* ------------------------------------------------------------ the equation (SVG) */
// Glyph positions in a 960x540 viewBox; `box` = hotspot rectangle.
const SYM = [
  { key: 'I', g: 'I', x: 582, y: 196, name: 'current', box: [552, 108, 62, 104] },
  { key: 't', g: 't', x: 662, y: 196, name: 'duration of applied current', phrase: 'activation time', beat: 'b-t', box: [634, 108, 58, 104] },
  { key: 'sigma', g: 'σ', x: 514, y: 318, name: 'tissue conductivity', phrase: 'electrical resistivity', beat: 'b-sigma', box: [486, 248, 56, 90] },
  { key: 'rho', g: 'ρ', x: 570, y: 318, name: 'tissue density', phrase: 'Tissue density', beat: 'b-rho', box: [544, 248, 54, 96] },
  { key: 'c', g: 'c', x: 624, y: 318, name: 'specific heat', box: [600, 248, 50, 90] },
  { key: 'a', g: 'a', x: 678, y: 318, name: 'area of current conduction', box: [652, 248, 74, 90] },
];
const pctBox = ([x, y, w, h]) => ({ x: +(x / 9.6).toFixed(2), y: +(y / 5.4).toFixed(2), w: +(w / 9.6).toFixed(2), h: +(h / 5.4).toFixed(2) });

function equationSvg() {
  const sym = SYM.map((s) => `<g class="bh-sym" data-p="${s.key}"${s.beat ? ` data-hl="${s.beat}"` : ''}><rect x="${s.box[0]}" y="${s.box[1]}" width="${s.box[2]}" height="${s.box[3]}" rx="12"/><text x="${s.x}" y="${s.y}">${s.g}</text></g>`).join('');
  return `<svg class="sc-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <g class="bh-lhs"><text x="300" y="214">change in</text><text x="300" y="256">temperature</text></g>
    <text class="bh-eqs" x="420" y="254">=</text>
    ${sym}
    <text class="bh-sup" x="612" y="140">2</text><text class="bh-sup" x="712" y="276">2</text>
    <path class="bh-bar" d="M476 230 H740"/>
  </svg>`;
}

function bioheatScene() {
  let root = null, picked = null; const mounts = [];
  const show = (key) => {
    root.querySelectorAll('[data-p]').forEach((g) => g.classList.toggle('is-sel', g.dataset.p === key));
    root.querySelectorAll('[data-chip]').forEach((g) => g.classList.toggle('is-sel', g.dataset.chip === key));
    const s = SYM.find((x) => x.key === key);
    const box = root.querySelector('.bh-name');
    box.textContent = s ? s.name : '';
    box.classList.toggle('is-shown', !!s);
  };
  return custom({
    mount(el, api) {
      el.classList.add('bh-eq');
      el.innerHTML = `${equationSvg()}<p class="bh-name" aria-hidden="true"></p>
        <ul class="bh-chips" role="list">${SYM.filter((s) => s.phrase).map((s) => `<li data-chip="${s.key}" data-hl="${s.beat}"><span>${esc(s.phrase)}</span><b>${esc(s.g)}</b></li>`).join('')}</ul>`;
      root = el;
      const off = []; mounts.push(off);   // listeners per mount (cross-fade re-mounts)
      const hk = (e) => e.target.closest?.('.ls-hot')?.dataset.hot;
      const on = (type, fn) => { api.stage.addEventListener(type, fn, true); off.push(() => api.stage.removeEventListener(type, fn, true)); };
      on('pointerover', (e) => { const k = hk(e); if (k) show(k); });
      on('pointerout', (e) => { if (hk(e)) show(picked); });
      on('focusin', (e) => { const k = hk(e); if (k) show(k); });
      on('click', (e) => { const k = hk(e); if (k) { picked = k; show(k); } });
    },
    destroy() { (mounts.shift() || []).forEach((f) => f()); },
  });
}

/* ------------------------------------------------------------ LEC34 sliders */
// Original logic (LEC34 frame script, member #68): slider tops move in
// locV 62..282 (screen pixels, down = larger). heat = (current² × time) /
// (area²), integer arithmetic, from the three locV values.
const TRACK = { top: 62, bottom: 282 };
const TIERS = [
  { min: 243, key: 't0', label: '< 40 °C', text: 'less than 40 degrees Celsius: No significant cell damage' },
  { min: 223, key: 't1', label: '40 °C', text: 'above 40 degrees Celsius: Reversible cell damage, edema, vasodilation, inflammation, disruption of cell metabolism.' },
  { min: 187, key: 't2', label: '49 °C', text: 'above 49 degrees Celsius: Irreversible cell damage, collagen denaturation, blanching, sloughing.' },
  { min: 133, key: 't3', label: '70 °C', text: 'above 70 degrees Celsius: Coagulation, collagens converted to glucose, shrinkage' },
  { min: -Infinity, key: 't4', label: '100 °C', text: 'Above 100 degrees Celsius: Vaporization, desiccation, ulceration > 200 degrees Celsius: Carbonization, combustion of tissue hydrocarbons' },
];
export function thermo({ power, time, area }) {
  const locV = (v) => TRACK.bottom - v;                 // slider value 0..220 -> screen y
  const cur = locV(power), t = locV(time), a = locV(area);
  const heat = Math.floor((cur * cur * t) / (a * a));
  const tier = TIERS.find((x) => heat > x.min);
  const level = Math.max(0, Math.min(1, (300 - Math.max(88, heat)) / (300 - 88)));
  return { heat, tier, level };
}
const lvl = (h) => (300 - h) / (300 - 88);             // mercury fraction at a threshold
const PANELS = {
  power: { k: 'Power', term: 'I', text: 'The power setting on an electrosurgical unit can control the amount of current delivered to the tissue. It clearly has the largest effect on temperature change, as the current term is squared in the bioheat equation.' },
  time: { k: 'Time', term: 't', text: 'Temperature is directly proportional to the activation time of the electrosurgical unit.' },
  area: { k: 'Area', term: 'a', text: 'Temperature is inversely proportional to the contact area between electrode and tissue. This applies to both the active and return electrodes.' },
};
// 1998 start positions: locV 275 (power), 276 (time), 277 (area).
const START = { power: 7, time: 6, area: 5 };

function slidersScene() {
  const vals = { ...START };
  let el0 = null;
  const TH = { x: 118, top: 124, bottom: 430 };             // thermometer tube in the SVG
  const ty = (f) => +(TH.bottom - f * (TH.bottom - TH.top)).toFixed(1);
  const paint = () => {
    const r = thermo(vals);
    el0.querySelector('.bh-merc').setAttribute('y', ty(r.level));
    el0.querySelector('.bh-merc').setAttribute('height', +(TH.bottom - ty(r.level) + 26).toFixed(1));
    el0.querySelectorAll('[data-tier]').forEach((n) => n.classList.toggle('is-on', n.dataset.tier === r.tier.key));
    el0.querySelector('.bh-readout').textContent = r.tier.text;
    el0.dataset.tier = r.tier.key;
  };
  let focusKey = null;
  const setFocus = (k) => {
    focusKey = k;
    el0.querySelectorAll('[data-term]').forEach((n) => n.classList.toggle('is-on', n.dataset.term === k));
    el0.querySelectorAll('.bh-sl').forEach((n) => n.classList.toggle('is-on', n.dataset.k === k));
    const p = PANELS[k], box = el0.querySelector('.bh-panel');
    box.innerHTML = p ? `<p class="bh-panel__k">${esc(p.k)}</p><p>${esc(p.text)}</p>` : '';
    box.classList.toggle('is-shown', !!p);
    el0.classList.toggle('has-panel', !!p);
  };
  return custom({
    mount(el) {
      el0 = el;
      el.classList.add('bh-lab');
      // each tier starts where the previous one ends (heat <= previous threshold)
      const marks = TIERS.slice(1).map((t, i) => { const y = ty(lvl(TIERS[i].min)); return `<g class="bh-mark" data-tier="${t.key}"><path d="M${TH.x + 22} ${y} h22"/><text x="${TH.x + 50}" y="${y + 7}">${t.label}</text></g>`; }).join('');
      el.innerHTML = `<svg class="sc-svg bh-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <defs><linearGradient id="bh-merc" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4b3a"/><stop offset=".6" stop-color="#ff7a3d"/><stop offset="1" stop-color="#ffd36b"/></linearGradient>
            <linearGradient id="bh-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".35" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient></defs>
          <rect class="bh-tube" x="${TH.x - 16}" y="${TH.top - 26}" width="32" height="${TH.bottom - TH.top + 40}" rx="16"/>
          <rect class="bh-merc" x="${TH.x - 7}" y="${TH.bottom}" width="14" height="26" rx="7" fill="url(#bh-merc)"/>
          <circle class="bh-bulb" cx="${TH.x}" cy="${TH.bottom + 30}" r="26"/>
          <rect x="${TH.x - 16}" y="${TH.top - 26}" width="32" height="${TH.bottom - TH.top + 40}" rx="16" fill="url(#bh-glass)"/>
          ${marks}
          <g class="bh-incr"><path d="M292 420 V140"/><path d="M280 156 L292 136 L304 156"/><text x="276" y="300" transform="rotate(-90 276 300)" text-anchor="middle">increase</text></g>
          <text class="bh-title__s" x="760" y="112" text-anchor="middle">clinical variables</text>
          <g class="bh-eq2">
            <text class="bh-eq2__l" x="650" y="196" text-anchor="middle">temperature</text><text class="bh-eq2__l" x="650" y="228" text-anchor="middle">change</text>
            <text class="bh-eq2__s" x="746" y="224" text-anchor="middle">=</text>
            <g data-term="power" class="bh-term"><rect x="784" y="130" width="56" height="62" rx="10"/><text x="806" y="180" text-anchor="middle">I</text><text class="bh-eq2__sup" x="826" y="152" text-anchor="middle">2</text></g>
            <g data-term="time" class="bh-term"><rect x="846" y="130" width="42" height="62" rx="10"/><text x="866" y="180" text-anchor="middle">t</text></g>
            <path class="bh-eq2__bar" d="M774 206 H904"/>
            <text x="808" y="256" text-anchor="middle">σρc</text>
            <g data-term="area" class="bh-term"><rect x="852" y="216" width="56" height="56" rx="10"/><text x="872" y="256" text-anchor="middle">a</text><text class="bh-eq2__sup" x="896" y="232" text-anchor="middle">2</text></g>
          </g>
        </svg>
        <div class="bh-sliders" role="group" aria-label="Clinical variables">
          ${['power', 'time', 'area'].map((k) => `<label class="bh-sl" data-k="${k}"><input type="range" min="0" max="220" step="1" value="${vals[k]}" data-k="${k}" aria-label="${PANELS[k].k}" aria-valuetext="${PANELS[k].k}: position ${vals[k]} of 220"><span>${k}</span></label>`).join('')}
        </div>
        <div class="bh-panel" aria-hidden="true"></div>
        <p class="bh-readout" aria-live="polite"></p>`;
      el.addEventListener('input', (e) => { const k = e.target.dataset?.k; if (!k) return; vals[k] = Number(e.target.value); e.target.setAttribute('aria-valuetext', `${PANELS[k].k}: position ${vals[k]} of 220`); setFocus(k); paint(); });
      el.querySelectorAll('.bh-sl').forEach((n) => {
        n.addEventListener('pointerenter', () => setFocus(n.dataset.k));
        n.addEventListener('pointerleave', () => { if (!n.contains(document.activeElement)) setFocus(null); });
        n.addEventListener('focusin', () => setFocus(n.dataset.k));
        n.addEventListener('focusout', () => setFocus(null));
      });
      paint();
    },
    update(t, api) {
      // narration: "... through the unit's power setting" lights power / I²
      if (!focusKey) el0.querySelectorAll('[data-term="power"], .bh-sl[data-k="power"]').forEach((n) => n.classList.toggle('is-on', api.beats.has('power')));
    },
  });
}

export default {
  id: 'bioheat',
  progressId: 'hall.heat.bioheat',
  css: new URL('./bioheat.css', import.meta.url).href,
  sourceNote: 'Narration and on-screen text from the 1998 disc (LEC33, LEC34). Captions transcribed from the original audio; the slider logic is the original’s.',
  glossary,
  clips,
  steps: [
    {
      id: 'equation', movie: 'LEC33', title: 'The bioheat equation', heading: 'The Bioheat equation',
      clips: ['c22_1', 'c11'],
      scene: bioheatScene(),
      slide: [
        { text: 'change in temperature = I²t / σρca²', formula: true },
        { text: 'The amount of activation time of the [[electrosurgical unit|esu]] is also a factor. The longer the [[current|current]] is applied the greater the temperature increase.' },
        { text: 'Tissue density is also a factor. The more dense the tissue, the more heat necessary to raise its temperature. As a result, denser tissue may require longer activation times or higher [[power|power]] settings for a desired effect.' },
        { text: 'Other factors include the electrical resistivity of the tissue. Since heat is generated by the opposition to current flow, a greater tissue resistivity will produce more heat.' },
      ],
      question: {
        type: 'explore',
        prompt: 'The Bioheat equation: point to a term to see what it stands for.',
        hint: 'Select I, t, σ, ρ, c or a.',
        groupLabel: 'Terms of the bioheat equation',
        hotspots: SYM.map((s) => ({ key: s.key, label: `${s.g}: ${s.name}`, info: s.phrase ? `(“${s.phrase}” in the text)` : '', ...pctBox(s.box) })),
      },
      alt: 'The bioheat equation: change in temperature equals I squared t over sigma rho c a squared. Its terms are current (I), duration of applied current (t), tissue conductivity (sigma), tissue density (rho), specific heat (c) and area of current conduction (a). The phrases activation time, tissue density and electrical resistivity light up with their terms.',
    },
    {
      id: 'variables', movie: 'LEC34', title: 'Clinical variables: try the sliders', heading: 'The Bioheat Equation',
      clips: ['c23_1', 'c23_2', 'c23_3'],
      scene: slidersScene(),
      hold: true,   // learner-driven controls: the 1998 screen waited for NEXT
      alt: 'A thermometer beside three vertical sliders labelled power, time and area, with an arrow marked increase, and the bioheat equation (temperature change equals I squared t over sigma rho c a squared). Raising power or time raises the temperature; raising area lowers it. The temperature reached is described: below 40 degrees Celsius no significant cell damage; above 40 reversible cell damage; above 49 irreversible damage; above 70 coagulation; above 100 vaporization, and above 200 carbonization.',
    },
  ],
};
