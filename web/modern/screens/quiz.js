// EXAM: the 2026 re-presentation of the 1998 QUIZ movie (the Lecture Hall
// exam). Same pool, answers, explanations and rules as the original (see
// content/quiz-hall.js for the evidence); new presentation: an intro card,
// one question per view, radio-style answer cards with keyboard shortcuts,
// immediate feedback with the original explanation, tap-to-pair matching,
// redrawn SVG diagrams and a results view with per-question review.
//
// Routes: #/quiz (Lecture Hall), #/quiz/hall. Other area ids show a short
// "not in the preview" card until their content files exist.

import { areas } from '../content/catalog.js';
import { exams } from '../content/quiz-hall.js';

export const title = 'Exam';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
let uidN = 0;
const uid = (p) => `${p}${++uidN}`;

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function ensureStyles() {
  let link = document.querySelector('link[data-quiz-css]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'styles/quiz.css';
    link.dataset.quizCss = '';
    document.head.append(link);
  }
  if (link.sheet) return Promise.resolve();
  return new Promise((res) => { link.addEventListener('load', res, { once: true }); link.addEventListener('error', res, { once: true }); setTimeout(res, 1500); });
}

/* ------------------------------------------------------------------ */
/* Figures: SVG redraws of the 1998 bitmaps.                           */
/* ------------------------------------------------------------------ */

const BAND = ['#d8b448', '#d24fbf', '#3fbf62', '#e0463f'];

function slider(x, level, label) {
  const top = 78, bot = 126;
  const ticks = [0, 1, 2, 3, 4].map((i) => `<line x1="${x - 6}" x2="${x + 6}" y1="${top + i * 12}" y2="${top + i * 12}"/>`).join('');
  const ky = level === 'high' ? top : bot;
  return `<g class="qz-slider">
    <line class="qz-slider__track" x1="${x}" x2="${x}" y1="${top - 4}" y2="${bot + 4}"/>
    <g class="qz-slider__ticks">${ticks}</g>
    <rect class="qz-slider__knob" x="${x - 8}" y="${ky - 4.5}" width="16" height="9" rx="2.5"/>
    <path class="qz-slider__arrow" d="M${x + 15} ${bot + 4} V${top - 6} M${x + 11} ${top - 1} L${x + 15} ${top - 7} L${x + 19} ${top - 1}"/>
    <text class="qz-slider__label" x="${x + 2}" y="${bot + 22}" text-anchor="middle">${label}</text>
  </g>`;
}

function generator(cx, cy, r, id) {
  return `<g class="qz-gen">
    <rect x="${cx - r * 0.5}" y="${cy - r - 12}" width="${r}" height="${16}" rx="3" fill="url(#${id}cap)"/>
    <rect x="${cx - r * 0.5}" y="${cy + r - 4}" width="${r}" height="${16}" rx="3" fill="url(#${id}cap)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}g)" stroke="rgb(0 0 0 / .35)" stroke-width="1"/>
    <ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.45}" rx="${r * 0.3}" ry="${r * 0.16}" fill="#fff" opacity=".35" transform="rotate(-30 ${cx - r * 0.35} ${cy - r * 0.45})"/>
    <path d="M${cx - r * 0.72} ${cy} C ${cx - r * 0.5} ${cy - r * 1.05}, ${cx - r * 0.2} ${cy - r * 1.05}, ${cx} ${cy} S ${cx + r * 0.5} ${cy + r * 1.05}, ${cx + r * 0.72} ${cy}" fill="none" stroke="#d9332d" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function metalDefs(id) {
  return `<radialGradient id="${id}g" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#d9eef5"/><stop offset=".5" stop-color="#83b0c3"/><stop offset="1" stop-color="#3b6273"/></radialGradient>
    <linearGradient id="${id}cap" x1="0" x2="1"><stop offset="0" stop-color="#4f7d8f"/><stop offset=".5" stop-color="#9cc6d6"/><stop offset="1" stop-color="#456f80"/></linearGradient>
    <linearGradient id="${id}res" x1="0" x2="1"><stop offset="0" stop-color="#6f7c84"/><stop offset=".42" stop-color="#e3eaee"/><stop offset="1" stop-color="#5e6b73"/></linearGradient>`;
}

function resistorV(x, y, h, id) {
  const w = 30;
  const bands = BAND.map((c, i) => `<rect x="${x - w / 2}" y="${y + 9 + i * ((h - 18) / 4)}" width="${w}" height="${(h - 18) / 4 - 4}" fill="${c}" opacity=".92"/>`).join('');
  return `<g class="qz-res">
    <rect x="${x - 3.5}" y="${y - 16}" width="7" height="${h + 32}" rx="3" fill="#24307a"/>
    <rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#${id}res)"/>
    ${bands}
    <rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#${id}res)" opacity=".28"/>
  </g>`;
}

function figCircuit({ v, r }) {
  const id = uid('qc');
  return `<svg class="qz-svg qz-svg--circuit" viewBox="20 2 262 198" aria-hidden="true" focusable="false">
    <defs>${metalDefs(id)}</defs>
    <path class="qz-wire" d="M58 52 C 58 6, 132 8, 160 34 S 236 66, 250 52"/>
    <path class="qz-wire" d="M58 150 C 58 196, 132 194, 160 168 S 236 136, 250 150"/>
    ${generator(58, 101, 31, id)}
    ${slider(108, v, 'V')}
    ${resistorV(250, 70, 62, id)}
    ${slider(206, r, 'R')}
  </svg>`;
}

function zig(x0, x1, y, amp, peaks) {
  const n = peaks * 2;
  const step = (x1 - x0) / (n + 1);
  const pts = [`${x0},${y}`];
  for (let i = 1; i <= n; i++) pts.push(`${(x0 + step * (i - 0.5) + step / 2).toFixed(1)},${y + (i % 2 ? -amp : amp)}`);
  pts.push(`${x1},${y}`);
  return pts.join(' L');
}

function figPaths() {
  const d = [
    'M18 125 H150', 'M410 125 H542', 'M150 40 V210', 'M410 40 V210',
    `M150 40 H208 L${zig(208, 352, 40, 24, 3)} H410`,
    `M150 125 H240 L${zig(240, 320, 125, 12, 3)} H410`,
    `M150 210 H208 L${zig(208, 352, 210, 24, 3)} H410`,
  ].join(' ');
  const tag = (x, y, l) => `<g class="qz-tag"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 5.5}" text-anchor="middle">${l}</text></g>`;
  return `<svg class="qz-svg qz-svg--paths" viewBox="0 0 560 250" aria-hidden="true" focusable="false">
    <path class="qz-tube" d="${d}"/>
    <path class="qz-tube-hi" d="${d}"/>
    ${tag(381, 18, 'a')}${tag(381, 103, 'b')}${tag(381, 236, 'c')}
  </svg>`;
}

function figCannula({ r, sleeve }) {
  const id = uid('qn');
  return `<svg class="qz-svg qz-svg--cannula" viewBox="0 0 160 160" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="${id}e" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#b9c4ca"/><stop offset="1" stop-color="#55626a"/></radialGradient>
    </defs>
    <circle class="qz-can__bore" cx="80" cy="80" r="66"/>
    <circle class="qz-can__wall" cx="80" cy="80" r="67"/>
    ${sleeve ? '<circle class="qz-can__wall qz-can__wall--inner" cx="80" cy="80" r="59"/>' : ''}
    <circle cx="80" cy="80" r="${r}" fill="url(#${id}e)" stroke="#2f383d" stroke-width="2"/>
  </svg>`;
}

function figEsu() {
  const id = uid('qe');
  const mode = (x, label, color) => `<g>
    <rect x="${x}" y="52" width="64" height="76" rx="10" fill="none" stroke="${color}" stroke-width="1.5" opacity=".9"/>
    <text x="${x + 32}" y="66" text-anchor="middle" class="qz-esu__lbl" fill="${color}">${label}</text>
    <circle cx="${x + 32}" cy="82" r="3.2" fill="#e5463c"/>
    <rect x="${x + 22}" y="94" width="20" height="20" rx="3" fill="#1f4fc4" stroke="#0d2a73"/>
    <rect x="${x + 25}" y="97" width="14" height="6" rx="2" fill="#6f98ff" opacity=".7"/>
  </g>`;
  return `<svg class="qz-svg qz-svg--esu" viewBox="0 0 340 200" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6cdd0"/><stop offset=".55" stop-color="#7f9da3"/><stop offset="1" stop-color="#4c6a71"/></linearGradient>
      <linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f0f1"/><stop offset="1" stop-color="#bfcdd0"/></linearGradient>
    </defs>
    <ellipse cx="170" cy="188" rx="150" ry="8" fill="rgb(0 0 0 / .35)"/>
    <rect x="12" y="24" width="316" height="160" rx="16" fill="url(#${id}b)"/>
    <rect x="12" y="24" width="316" height="10" rx="5" fill="#fff" opacity=".25"/>
    <rect x="24" y="42" width="292" height="94" rx="10" fill="url(#${id}p)"/>
    ${mode(32, 'cut', '#d39a12')}${mode(104, 'blend', '#2f9f52')}${mode(176, 'coag', '#2f6fe0')}
    <text x="278" y="66" text-anchor="middle" class="qz-esu__lbl" fill="#d8392f">power</text>
    <rect x="252" y="72" width="52" height="24" rx="3" fill="#160606"/>
    <text x="278" y="91" text-anchor="middle" class="qz-esu__seg">00</text>
    <rect x="256" y="104" width="18" height="18" rx="3" fill="#f2b636"/><path d="M265 108 V118 M261 112 L265 107 L269 112" stroke="#5b3a00" stroke-width="1.8" fill="none"/>
    <rect x="282" y="104" width="18" height="18" rx="3" fill="#f2b636"/><path d="M291 108 V118 M287 114 L291 119 L295 114" stroke="#5b3a00" stroke-width="1.8" fill="none"/>
    <rect x="30" y="148" width="22" height="22" rx="4" fill="#20a548" stroke="#0e5a25"/><rect x="34" y="152" width="14" height="6" rx="2" fill="#7df0a0" opacity=".7"/>
    <text x="196" y="152" text-anchor="middle" class="qz-esu__lbl qz-esu__lbl--sm">return</text>
    <rect x="176" y="157" width="40" height="11" rx="3" fill="#20323a"/>
    <text x="282" y="152" text-anchor="middle" class="qz-esu__lbl qz-esu__lbl--sm">active</text>
    <rect x="256" y="157" width="52" height="11" rx="3" fill="#20323a"/>
  </svg>`;
}

function figCapacitor({ animate }) {
  const id = uid('qp');
  return `<svg class="qz-svg qz-svg--cap${animate ? ' is-animated' : ''}" viewBox="0 0 260 180" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cfd7db"/><stop offset="1" stop-color="#7d8a91"/></linearGradient>
      <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#8a979e"/><stop offset=".45" stop-color="#f4f7f8"/><stop offset="1" stop-color="#7a878e"/></linearGradient>
    </defs>
    <g class="qz-cap__top">
      <rect x="121" y="12" width="18" height="38" rx="4" fill="url(#${id}s)"/>
      <rect x="26" y="50" width="208" height="20" rx="4" fill="url(#${id}t)" stroke="rgb(0 0 0 / .25)"/>
    </g>
    <g class="qz-cap__bot">
      <rect x="26" y="104" width="208" height="20" rx="4" fill="url(#${id}t)" stroke="rgb(0 0 0 / .25)" opacity=".85"/>
      <rect x="121" y="124" width="18" height="40" rx="4" fill="url(#${id}s)"/>
    </g>
  </svg>`;
}

function figurePath(s = 1) {
  // Simplified anatomical mannequin, front view (origin top-centre).
  return `<g class="qz-body" transform="scale(${s})">
    <path class="qz-body__limb" d="M-36 84 C -50 112, -58 140, -66 172 L -78 206"/>
    <path class="qz-body__limb" d="M36 84 C 50 112, 58 140, 66 172 L 78 206"/>
    <path class="qz-body__leg" d="M-17 190 L -21 300"/>
    <path class="qz-body__leg" d="M17 190 L 21 300"/>
    <path class="qz-body__skin" d="M-12 56 h24 v12 C 30 70, 42 74, 44 88 C 46 110, 40 130, 36 150 C 34 168, 36 182, 32 198 L -32 198 C -36 182, -34 168, -36 150 C -40 130, -46 110, -44 88 C -42 74, -30 70, -12 68 Z"/>
    <ellipse class="qz-body__skin" cx="0" cy="32" rx="17" ry="22"/>
    <path class="qz-body__line" d="M-20 92 C -10 100, 10 100, 20 92 M0 104 V150 M-16 176 C -6 186, 6 186, 16 176"/>
  </g>`;
}

function figBody({ animate }) {
  const id = uid('qb');
  return `<svg class="qz-svg qz-svg--body${animate ? ' is-animated' : ''}" viewBox="0 0 260 290" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${id}beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b7bff" stop-opacity=".2"/><stop offset=".45" stop-color="#e04a8a" stop-opacity=".55"/><stop offset="1" stop-color="#ff3b4f" stop-opacity=".85"/></linearGradient>
      <linearGradient id="${id}fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".78" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="${id}m"><rect width="260" height="290" fill="url(#${id}fade)"/></mask>
    </defs>
    <g mask="url(#${id}m)">
      <g transform="translate(130 8)">${figurePath(1)}</g>
      <path class="qz-beam" d="M142 104 L 98 236 L 128 244 Z" fill="url(#${id}beam)"/>
      <path class="qz-flow" d="M142 106 L 113 240"/>
      <path class="qz-flow qz-flow--b" d="M142 106 L 104 236"/>
      <path class="qz-flow qz-flow--c" d="M142 106 L 122 242"/>
      <g transform="rotate(-18 112 246)">
        <rect x="94" y="234" width="38" height="26" rx="6" fill="#2b7fd4" stroke="#0f4a87"/>
        <rect x="99" y="239" width="28" height="16" rx="4" fill="#5aa4ee" opacity=".6"/>
      </g>
      <path d="M100 262 C 92 274, 86 282, 80 296" stroke="#d98b4a" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>
    <path d="M58 30 L 140 102" stroke="#2f86d6" stroke-width="9" stroke-linecap="round"/>
    <path d="M58 30 L 140 102" stroke="#9fd0ff" stroke-width="2.5" stroke-linecap="round" opacity=".7" transform="translate(-2 -1)"/>
    <path d="M136 96 L 143 106" stroke="#d6dde1" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

// Small icons for the matching questions (96 x 64).
const MATCH_ICON = {
  resistor(id) {
    const bands = BAND.map((c, i) => `<rect x="${35 + i * 7}" y="20" width="4.5" height="24" fill="${c}"/>`).join('');
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5ecef"/><stop offset=".5" stop-color="#9aa8b0"/><stop offset="1" stop-color="#5d6a72"/></linearGradient></defs>
      <path d="M8 32 H88" stroke="#2c3a8a" stroke-width="5" stroke-linecap="round"/>
      <rect x="28" y="18" width="40" height="28" rx="7" fill="url(#${id})"/>${bands}`;
  },
  wires() {
    return `<path d="M8 22 C 22 6, 36 34, 52 20 S 78 8, 88 20" class="qz-ico-wire"/><path d="M8 48 C 22 34, 40 60, 56 46 S 80 36, 88 46" class="qz-ico-wire"/>`;
  },
  source(id) {
    return `<defs>${metalDefs(id)}</defs>${generator(48, 32, 19, id).replace('stroke-width="3"', 'stroke-width="2.4"')}`;
  },
  heart() {
    return `<path d="M42 14 C 40 6, 46 2, 52 6 M56 12 C 58 4, 66 4, 66 10" stroke="#c9505c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M48 60 C 22 48, 14 32, 22 20 C 30 10, 44 13, 48 22 C 53 12, 68 10, 75 20 C 84 32, 74 48, 48 60 Z" fill="#ea8f99" stroke="#b9434f" stroke-width="1.5"/>
      <path d="M36 22 C 42 32, 44 44, 50 54" stroke="#b9434f" stroke-width="1.2" fill="none" opacity=".7"/>`;
  },
  capillaries(id) {
    let holes = '';
    for (let y = 12; y <= 54; y += 7) for (let x = 30; x <= 66; x += 8) holes += `<ellipse cx="${x + ((y / 7) % 2 ? 4 : 0)}" cy="${y}" rx="2.6" ry="2" fill="#fff"/>`;
    return `<defs><clipPath id="${id}"><ellipse cx="48" cy="32" rx="18" ry="24"/></clipPath></defs>
      <path d="M48 2 V8 M48 56 V62" stroke="#d6414d" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="48" cy="32" rx="18" ry="24" fill="#d6414d"/><g clip-path="url(#${id})">${holes}</g>`;
  },
  vessel() {
    return `<path d="M12 12 V18 H84 V12 M12 52 V46 H84 V52" stroke="#d6414d" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  patient() {
    return `<g transform="translate(48 2) scale(.2)">${figurePath(1)}</g>`;
  },
  cords() {
    return `<path d="M10 48 C 30 58, 54 52, 66 38 S 80 12, 88 8" stroke="#2f7fd0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M14 52 C 36 62, 62 60, 82 48" stroke="#e39a5c" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="4" y="42" width="12" height="8" rx="2" fill="#24323a"/><rect x="80" y="42" width="10" height="9" rx="2" fill="#1d8f9f"/><rect x="34" y="40" width="10" height="7" rx="2" fill="#2f7fd0"/>`;
  },
  esu() {
    return `<rect x="8" y="12" width="80" height="42" rx="6" fill="#86a3a9"/><rect x="12" y="16" width="72" height="24" rx="4" fill="#e3ebec"/>
      <rect x="17" y="27" width="8" height="8" rx="1.5" fill="#1f4fc4"/><rect x="31" y="27" width="8" height="8" rx="1.5" fill="#1f4fc4"/><rect x="45" y="27" width="8" height="8" rx="1.5" fill="#1f4fc4"/>
      <circle cx="21" cy="21" r="1.6" fill="#e5463c"/><circle cx="35" cy="21" r="1.6" fill="#e5463c"/><circle cx="49" cy="21" r="1.6" fill="#e5463c"/>
      <rect x="61" y="20" width="18" height="9" rx="1.5" fill="#160606"/><rect x="64" y="23" width="12" height="3" fill="#ff3b30"/>
      <rect x="14" y="44" width="7" height="7" rx="1.5" fill="#20a548"/><rect x="56" y="46" width="22" height="4" rx="1" fill="#20323a"/>`;
  },
};

function matchIcon(name) {
  const id = uid('qm');
  return `<svg class="qz-mico" viewBox="0 0 96 64" aria-hidden="true" focusable="false">${MATCH_ICON[name](id)}</svg>`;
}

function figure(fig, ctx) {
  switch (fig.kind) {
    case 'circuit': return figCircuit(fig);
    case 'paths': return figPaths(fig);
    case 'cannula': return figCannula(fig);
    case 'esu': return figEsu(fig);
    case 'capacitor': return figCapacitor(fig);
    case 'body': return figBody(fig);
    case 'bitmap': return `<img class="qz-orig__img" src="${ctx.assets(fig.img)}" width="${fig.w}" height="${fig.h}" alt="${esc(fig.alt)}" decoding="async">`;
    default: return '';
  }
}

/* ------------------------------------------------------------------ */
/* Screen                                                              */
/* ------------------------------------------------------------------ */

export function mount(root, ctx) {
  const { icon, progress } = ctx;
  const key = (ctx.params[0] || 'hall').toLowerCase();
  const area = areas.find((a) => a.id === key);
  const exam = exams[key];
  root.classList.add('qz');
  root.style.visibility = 'hidden';
  const cleanups = [];
  let alive = true;

  const st = {
    phase: 'intro', // intro | question | results
    questions: [],
    i: 0,
    answers: [], // { choice, correct }
    sel: null, // selected option key / true|false
    pairs: {}, // match: targetId -> itemId
    pick: null, // match: selected item id
    checked: false,
  };

  const hasArt = { v: null };
  const art = 'img/quiz_hall.jpg';
  const probe = new Image();
  probe.onload = () => {
    hasArt.v = true;
    const slot = alive && root.querySelector('.qz-intro__art');
    if (slot && !slot.classList.contains('has-art')) { slot.classList.add('has-art'); slot.innerHTML = `<img src="${art}" alt="" width="1600" height="900" decoding="async">`; }
  };
  probe.onerror = () => { hasArt.v = false; };
  probe.src = art;

  const live = () => root.querySelector('[data-live]');
  const say = (t) => { const n = live(); if (n) { n.textContent = ''; requestAnimationFrame(() => { n.textContent = t; }); } };

  /* ---------------- intro ---------------- */

  function introView() {
    const rec = progress.get(exam.id);
    const prev = rec ? `<p class="qz-intro__prev">${rec.done ? `${icon('check', { size: 16 })}<span>Passed${rec.score != null ? ` with ${Math.round(rec.score * 100)}%` : ''}. Retake any time.</span>` : `${icon('clock', { size: 16 })}<span>Last attempt ${rec.last != null ? `${Math.round(rec.last * 100)}%` : ''}. You need 70% to complete the Lecture Hall.</span>`}</p>` : '';
    const others = areas.filter((a) => a.id !== key).map((a) => `<li><span class="qz-pip" style="--area:var(--area-${a.n})"></span>${esc(a.exam.title)}<span class="meta">in the full build</span></li>`).join('');
    return `
      <section class="qz-intro wrap" aria-labelledby="qz-title">
        <div class="qz-intro__art${hasArt.v ? ' has-art' : ''}" aria-hidden="true">${hasArt.v ? `<img src="${art}" alt="" width="1600" height="900" decoding="async">` : ''}</div>
        <div class="qz-intro__card">
          <p class="kicker"><span class="qz-pip" style="--area:var(--area-${area.n})"></span>${esc(area.name)} &middot; Exam</p>
          <h1 class="qz-intro__title" id="qz-title"><span class="serif">The Fundamentals</span> exam</h1>
          <p class="lead">Ten questions on circuits, resistive heating, the nervous system and capacitance, drawn from the original 1998 Lecture Hall exam.</p>
          <ul class="qz-rules" role="list">
            <li><span class="qz-rules__n num">10</span><span><strong>questions</strong> drawn at random from a pool of 21</span></li>
            <li><span class="qz-rules__n num">70%</span><span><strong>to pass</strong>: 7 correct completes the Lecture Hall</span></li>
            <li><span class="qz-rules__n">${icon('lock', { size: 20 })}</span><span><strong>answers are final</strong>, each one is explained straight away</span></li>
          </ul>
          ${prev}
          <div class="qz-intro__actions">
            <button class="btn btn--primary qz-start" type="button" data-start>${icon('arrowRight', { size: 18 })}<span>${rec ? 'Start a new attempt' : 'Begin the exam'}</span></button>
            <a class="btn btn--ghost" href="#/lesson/circuit">${icon('lecture', { size: 18 })}<span>Review the Lecture Hall</span></a>
          </div>
          <p class="qz-keys meta"><kbd>1</kbd>&ndash;<kbd>4</kbd> or <kbd>A</kbd>&ndash;<kbd>D</kbd> to choose, <kbd>Enter</kbd> to check and continue.</p>
        </div>
        <aside class="qz-intro__aside" aria-label="About this exam">
          <figure class="qz-board">
            <blockquote class="qz-board__text"><p>The Exam</p><p>There will be 10 multiple choice Questions asked.</p><p>Good Luck!</p></blockquote>
            <figcaption class="meta">The 1998 exam board</figcaption>
          </figure>
          <div class="qz-others">
            <p class="meta">Other exams</p>
            <ul role="list">${others}</ul>
          </div>
        </aside>
      </section>`;
  }

  /* ---------------- question ---------------- */

  const q = () => st.questions[st.i];

  function stepper() {
    const segs = st.questions.map((_, i) => {
      const a = st.answers[i];
      const cls = a ? (a.correct ? 'is-right' : 'is-wrong') : i === st.i ? 'is-current' : '';
      return `<li class="qz-step ${cls}"><span class="visually-hidden">Question ${i + 1}${a ? (a.correct ? ', correct' : ', incorrect') : i === st.i ? ', current' : ''}</span></li>`;
    }).join('');
    const right = st.answers.filter((a) => a?.correct).length;
    return `<div class="qz-bar">
      <div class="qz-bar__row">
        <p class="qz-bar__count"><span class="kicker">Question</span> <span class="num qz-bar__n">${pad(st.i + 1)}</span><span class="qz-bar__of num"> / ${st.questions.length}</span></p>
        <p class="qz-bar__score meta num" aria-label="${right} correct so far">${icon('check', { size: 14 })}${right}</p>
        <a class="btn btn--ghost btn--sm qz-exit" href="#/">${icon('close', { size: 16 })}<span>Exit</span></a>
      </div>
      <ol class="qz-steps" role="list" aria-label="Exam progress" style="--n:${st.questions.length}">${segs}</ol>
    </div>`;
  }

  function optionCard(o, i, qq) {
    const fig = o.figure ? `<span class="qz-opt__fig">${figure(o.figure, ctx)}</span>` : '';
    const desc = o.desc ? `<span class="visually-hidden">: ${esc(o.desc)}</span>` : '';
    return `<button type="button" class="qz-opt${o.figure ? ' qz-opt--fig' : ''}" role="radio" aria-checked="false" tabindex="${i === 0 ? 0 : -1}" data-opt="${esc(String(o.key))}" style="--i:${i}">
      <span class="qz-opt__key" aria-hidden="true">${esc(o.badge || o.key)}</span>
      ${fig}
      <span class="qz-opt__text">${esc(o.text)}${desc}</span>
      <span class="qz-opt__state" aria-hidden="true"></span>
    </button>`;
  }

  function figureBlock(qq) {
    if (!qq.figure) return '';
    if (qq.figure.kind === 'bitmap') {
      return `<figure class="qz-figure qz-orig">
        <div class="qz-orig__frame">${figure(qq.figure, ctx)}</div>
        <figcaption class="meta">${icon('disc', { size: 14 })}<span>Original 1998 photograph</span></figcaption>
      </figure>`;
    }
    return `<figure class="qz-figure qz-figure--${qq.figure.kind}" role="img" aria-label="${esc(qq.figureDesc || '')}">${figure(qq.figure, ctx)}</figure>`;
  }

  function choiceBody(qq) {
    const opts = qq.type === 'truefalse'
      ? [{ key: true, text: 'True', badge: 'T' }, { key: false, text: 'False', badge: 'F' }]
      : qq.options;
    const layout = qq.type === 'truefalse' ? 'tf' : qq.layout || 'list';
    const note = qq.figureNote ? `<p class="qz-note meta">${esc(qq.figureNote)}</p>` : '';
    return `
      <div class="qz-q__body qz-q__body--${layout}${qq.figure ? ' has-figure' : ''}">
        ${figureBlock(qq)}
        <div class="qz-opts qz-opts--${layout}" role="radiogroup" aria-labelledby="qz-prompt" data-opts>
          ${opts.map((o, i) => optionCard(o, i, qq)).join('')}
        </div>
        ${note}
      </div>`;
  }

  function matchBody(qq) {
    const rows = qq.targets.map((t, i) => `
      <li class="qz-row" style="--tone:var(--${t.tone});--i:${i}">
        <div class="qz-target">${matchIcon(t.icon)}<span class="qz-target__label">${esc(t.label)}</span></div>
        <span class="qz-row__link" aria-hidden="true"></span>
        <button type="button" class="qz-slot" data-slot="${t.id}" aria-label="${esc(t.label)}: empty"><span class="qz-slot__empty">${icon('arrowLeft', { size: 16 })}<span>Place a match</span></span></button>
      </li>`).join('');
    const tray = qq.items.map((it, i) => `<button type="button" class="qz-chip" data-item="${it.id}" aria-pressed="false" style="--i:${i}">${matchIcon(it.icon)}<span>${esc(it.label)}</span></button>`).join('');
    return `
      <div class="qz-q__body qz-q__body--match">
        <p class="qz-note meta" id="qz-match-help">Choose an item, then the circuit element it corresponds to. Choose a placed item to move it again.</p>
        <ol class="qz-rows" role="list" aria-describedby="qz-match-help">${rows}</ol>
        <div class="qz-tray" role="group" aria-label="Items to match" data-tray>${tray}</div>
      </div>`;
  }

  function questionView() {
    const qq = q();
    const isMatch = qq.type === 'match';
    const hint = isMatch ? 'Pair all three, then check'
      : qq.type === 'truefalse' ? '<kbd>T</kbd> / <kbd>F</kbd> to choose, <kbd>Enter</kbd> to check'
        : `<kbd>1</kbd>&ndash;<kbd>${qq.options.length}</kbd> to choose, <kbd>Enter</kbd> to check`;
    return `
      <section class="qz-run wrap" aria-labelledby="qz-prompt">
        <h1 class="visually-hidden">${esc(exam.title)}</h1>
        ${stepper()}
        <article class="qz-q qz-q--${qq.type}${qq.layout ? ` qz-q--${qq.layout}` : ''}" data-q>
          <header class="qz-q__head">
            <p class="qz-q__type meta">${qq.type === 'match' ? 'Matching' : qq.type === 'truefalse' ? 'True or false' : 'Multiple choice'}<span aria-hidden="true"> &middot; </span><span class="mono">1998 Q${qq.n}</span></p>
            <h2 class="qz-q__prompt" id="qz-prompt" tabindex="-1">${esc(qq.prompt)}</h2>
          </header>
          ${isMatch ? matchBody(qq) : choiceBody(qq)}
          <div class="qz-feedback" data-feedback hidden></div>
        </article>
        <div class="qz-actions">
          <div class="qz-actions__inner">
            <p class="qz-actions__hint meta" data-hint>${hint}</p>
            <button type="button" class="btn btn--primary qz-go" data-go disabled>${icon('check', { size: 18 })}<span>Check answer</span></button>
          </div>
        </div>
        <p class="visually-hidden" aria-live="polite" data-live></p>
      </section>`;
  }

  /* ---------------- results ---------------- */

  function answerText(qq, a) {
    if (qq.type === 'truefalse') return a === true ? 'True' : a === false ? 'False' : '';
    if (qq.type === 'match') return qq.targets.map((t) => `${t.label}: ${qq.items.find((x) => x.id === a?.[t.id])?.label || '-'}`).join('; ');
    const o = qq.options.find((x) => x.key === a);
    if (!o) return '';
    return o.figure || qq.layout === 'figure-top' ? o.text : `${o.key}. ${o.text}`;
  }

  function resultsView() {
    const total = st.questions.length;
    const right = st.answers.filter((a) => a.correct).length;
    const pct = right / total;
    const passed = pct >= exam.passMark;
    const review = st.questions.map((qq, i) => {
      const a = st.answers[i];
      return `<li class="qz-rev ${a.correct ? 'is-right' : 'is-wrong'}" style="--i:${i}">
        <details>
          <summary>
            <span class="qz-rev__mark" aria-hidden="true">${icon(a.correct ? 'check' : 'close', { size: 14 })}</span>
            <span class="qz-rev__n num mono">${pad(i + 1)}</span>
            <span class="qz-rev__q">${esc(qq.prompt)}</span>
            <span class="visually-hidden">${a.correct ? 'Correct' : 'Incorrect'}</span>
            <span class="qz-rev__chev" aria-hidden="true">${icon('chevronDown', { size: 16 })}</span>
          </summary>
          <div class="qz-rev__body">
            <dl>
              <div><dt>Your answer</dt><dd>${esc(answerText(qq, a.choice))}</dd></div>
              ${a.correct ? '' : `<div><dt>Correct answer</dt><dd>${esc(answerText(qq, qq.answer))}</dd></div>`}
            </dl>
            ${qq.explanation ? `<p class="qz-rev__exp">${qq.explanation}</p>` : ''}
          </div>
        </details>
      </li>`;
    }).join('');
    const R = 54, C = 2 * Math.PI * R;
    return `
      <section class="qz-results wrap" aria-labelledby="qz-res-title">
        <div class="qz-results__hero ${passed ? 'is-pass' : 'is-fail'}">
          ${hasArt.v ? `<div class="qz-results__art" aria-hidden="true"><img src="${art}" alt="" width="1600" height="900" decoding="async"></div>` : ''}
          <div class="qz-score" role="img" aria-label="Score ${right} out of ${total}">
            <svg viewBox="0 0 128 128" aria-hidden="true">
              <circle class="qz-score__track" cx="64" cy="64" r="${R}"/>
              <circle class="qz-score__value" cx="64" cy="64" r="${R}" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}" data-ring="${(C * (1 - pct)).toFixed(2)}"/>
              <circle class="qz-score__mark" cx="64" cy="64" r="${R}" stroke-dasharray="1.5 ${(C - 1.5).toFixed(2)}" stroke-dashoffset="${(-C * exam.passMark + 0.75).toFixed(2)}"/>
            </svg>
            <span class="qz-score__num"><span class="num">${right}</span><span class="qz-score__of num">/${total}</span></span>
          </div>
          <div class="qz-results__copy">
            <p class="kicker"><span class="qz-pip" style="--area:var(--area-${area.n})"></span>${esc(area.name)} &middot; Results</p>
            <h1 class="qz-results__title" id="qz-res-title">${passed ? 'Passed. <span class="serif">The Fundamentals</span> are complete.' : 'Not yet. <span class="serif">Review, then try again.</span>'}</h1>
            <p class="qz-results__line">
              <span class="chip ${passed ? 'chip--accent' : 'qz-chip-fail'}"><span class="dot"></span>${Math.round(pct * 100)}%</span>
              <span class="muted">${passed ? `You scored ${right} out of ${total}. The Lecture Hall exam is marked complete on your course map.` : exam.failMessage}</span>
            </p>
            <div class="qz-results__actions">
              ${passed
                ? `<a class="btn btn--primary" href="#/">${icon('arrowRight', { size: 18 })}<span>Back to the course</span></a>
                   <button class="btn btn--secondary" type="button" data-retry>${icon('exam', { size: 18 })}<span>Retake with new questions</span></button>`
                : `<button class="btn btn--primary" type="button" data-retry>${icon('exam', { size: 18 })}<span>Try the exam again</span></button>
                   <a class="btn btn--secondary" href="#/lesson/circuit">${icon('lecture', { size: 18 })}<span>Review the Lecture Hall</span></a>`}
            </div>
          </div>
        </div>
        <div class="qz-review">
          <header class="qz-review__head">
            <h2 class="qz-review__title">Question review</h2>
            <p class="meta num">${right} correct &middot; ${total - right} incorrect &middot; pass mark ${Math.round(exam.passMark * total)} of ${total}</p>
          </header>
          <ol class="qz-revs" role="list">${review}</ol>
        </div>
        <p class="visually-hidden" aria-live="polite" data-live></p>
      </section>`;
  }

  /* ---------------- not-built exams ---------------- */

  function missingView() {
    const name = area ? area.exam.title : 'That exam';
    return `<section class="placeholder wrap">
      <p class="kicker">Exam</p>
      <h1 class="placeholder__title">${esc(name)}</h1>
      <p class="placeholder__body">${area ? `The ${esc(area.name)} exam (1998 movie ${esc(area.exam.movie)}) is coming in the full build. The Lecture Hall exam is ready now.` : 'There is no exam with that name.'}</p>
      <div class="placeholder__actions">
        <a class="btn btn--primary" href="#/quiz">${icon('exam', { size: 18 })}<span>Take the Lecture Hall exam</span></a>
        <a class="btn btn--ghost" href="#/">${icon('arrowLeft', { size: 18 })}<span>Back to the course</span></a>
      </div>
    </section>`;
  }

  /* ---------------- paint & behaviour ---------------- */

  function paint(focus) {
    if (!exam) { root.innerHTML = missingView(); return; }
    if (st.phase === 'intro') root.innerHTML = introView();
    else if (st.phase === 'question') { root.innerHTML = questionView(); syncQuestion(); }
    else { root.innerHTML = resultsView(); requestAnimationFrame(() => requestAnimationFrame(() => { const r = root.querySelector('[data-ring]'); if (r) r.style.strokeDashoffset = r.dataset.ring; })); }
    if (focus) {
      const t = st.phase === 'question' ? root.querySelector('#qz-prompt') : root.querySelector('h1');
      if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function start() {
    st.questions = shuffle(exam.pool).slice(0, exam.draw);
    st.i = 0; st.answers = []; resetQ();
    st.phase = 'question';
    paint(true);
  }

  function resetQ() { st.sel = null; st.pairs = {}; st.pick = null; st.checked = false; }

  function canCheck() {
    const qq = q();
    if (qq.type === 'match') return qq.targets.every((t) => st.pairs[t.id]);
    return st.sel !== null;
  }

  function syncQuestion() {
    const qq = q();
    const go = root.querySelector('[data-go]');
    if (qq.type === 'match') {
      root.querySelectorAll('[data-slot]').forEach((b) => {
        const tid = b.dataset.slot;
        const it = qq.items.find((x) => x.id === st.pairs[tid]);
        const tgt = qq.targets.find((x) => x.id === tid);
        b.classList.toggle('is-filled', !!it);
        b.classList.toggle('is-ready', !!st.pick && !st.checked);
        if (!st.checked) {
          b.innerHTML = it
            ? `<span class="qz-slot__item">${matchIcon(it.icon)}<span>${esc(it.label)}</span></span>`
            : `<span class="qz-slot__empty">${icon('arrowLeft', { size: 16 })}<span>${st.pick ? 'Place here' : 'Place a match'}</span></span>`;
          b.setAttribute('aria-label', `${tgt.label}: ${it ? it.label + (st.pick ? '. Activate to swap' : '. Activate to pick up') : st.pick ? 'empty. Activate to place ' + qq.items.find((x) => x.id === st.pick).label : 'empty'}`);
        }
      });
      const placed = new Set(Object.values(st.pairs));
      root.querySelectorAll('[data-item]').forEach((b) => {
        const id = b.dataset.item;
        b.hidden = placed.has(id) && st.pick !== id;
        b.setAttribute('aria-pressed', String(st.pick === id));
      });
      const tray = root.querySelector('[data-tray]');
      tray.classList.toggle('is-empty', [...tray.children].every((c) => c.hidden));
    } else {
      const btns = [...root.querySelectorAll('[data-opt]')];
      btns.forEach((b, i) => {
        const on = String(st.sel) === b.dataset.opt;
        b.setAttribute('aria-checked', String(on));
        if (st.sel !== null) b.tabIndex = on ? 0 : -1; else b.tabIndex = i === 0 ? 0 : -1;
      });
    }
    if (!st.checked) go.disabled = !canCheck();
  }

  function selectOpt(k) {
    if (st.checked) return;
    st.sel = k;
    syncQuestion();
  }

  function check() {
    if (st.checked || !canCheck()) return;
    const qq = q();
    let correct;
    if (qq.type === 'match') correct = qq.targets.every((t) => st.pairs[t.id] === qq.answer[t.id]);
    else correct = st.sel === qq.answer;
    st.checked = true;
    st.answers[st.i] = { choice: qq.type === 'match' ? { ...st.pairs } : st.sel, correct };

    const art = root.querySelector('[data-q]');
    art.classList.add('is-checked', correct ? 'is-right' : 'is-wrong');

    if (qq.type === 'match') {
      root.querySelectorAll('[data-slot]').forEach((b) => {
        const tid = b.dataset.slot;
        const ok = st.pairs[tid] === qq.answer[tid];
        const want = qq.items.find((x) => x.id === qq.answer[tid]);
        const got = qq.items.find((x) => x.id === st.pairs[tid]);
        b.classList.add(ok ? 'is-right' : 'is-wrong');
        b.setAttribute('aria-disabled', 'true');
        b.innerHTML = `<span class="qz-slot__item">${matchIcon(want.icon)}<span>${esc(want.label)}</span></span>
          <span class="qz-slot__verdict">${ok ? icon('check', { size: 14 }) : `${icon('close', { size: 14 })}<s>${esc(got.label)}</s>`}</span>`;
        const tgt = qq.targets.find((x) => x.id === tid);
        b.setAttribute('aria-label', `${tgt.label}: ${want.label}. ${ok ? 'Correct' : `You chose ${got.label}`}`);
      });
      root.querySelectorAll('[data-item]').forEach((b) => { b.hidden = true; });
      root.querySelector('[data-tray]')?.classList.add('is-empty');
    } else {
      root.querySelectorAll('[data-opt]').forEach((b) => {
        const k = b.dataset.opt;
        const isAns = k === String(qq.answer);
        const isSel = k === String(st.sel);
        b.setAttribute('aria-disabled', 'true');
        if (isAns) b.classList.add('is-answer');
        if (isSel && !isAns) b.classList.add('is-miss');
        const stateEl = b.querySelector('.qz-opt__state');
        if (isAns) stateEl.innerHTML = icon('check', { size: 16 });
        else if (isSel) stateEl.innerHTML = icon('close', { size: 16 });
        if (isAns || isSel) b.querySelector('.qz-opt__text').insertAdjacentHTML('beforeend', `<span class="visually-hidden"> (${isAns ? 'correct answer' : 'your answer, incorrect'})</span>`);
      });
    }

    const last = st.i === st.questions.length - 1;
    const fb = root.querySelector('[data-feedback]');
    const exp = qq.explanation || (qq.type === 'match' ? 'The correct pairs are shown above.' : '');
    fb.innerHTML = `
      <div class="qz-feedback__head">
        <span class="qz-feedback__icon">${icon(correct ? 'check' : 'close', { size: 20 })}</span>
        <p class="qz-feedback__verdict">${correct ? 'Correct' : 'Incorrect'}</p>
        ${correct || qq.type === 'match' ? '' : `<p class="qz-feedback__ans meta">Answer: <strong>${esc(answerText(qq, qq.answer))}</strong></p>`}
      </div>
      ${exp ? `<p class="qz-feedback__exp">${exp}</p>` : ''}`;
    fb.hidden = false;

    const go = root.querySelector('[data-go]');
    go.disabled = false;
    go.classList.add('is-next');
    go.innerHTML = `<span>${last ? 'See results' : 'Next question'}</span>${icon('arrowRight', { size: 18 })}`;
    root.querySelector('[data-hint]').innerHTML = `<span class="qz-hint-score num">${st.answers.filter((a) => a?.correct).length} of ${st.i + 1} correct</span><span class="qz-hint-k"> &middot; <kbd>Enter</kbd> to continue</span>`;
    // Mark the stepper segment.
    const seg = root.querySelectorAll('.qz-step')[st.i];
    seg.classList.remove('is-current'); seg.classList.add(correct ? 'is-right' : 'is-wrong');
    const sc = root.querySelector('.qz-bar__score');
    const right = st.answers.filter((a) => a?.correct).length;
    sc.innerHTML = `${icon('check', { size: 14 })}${right}`; sc.setAttribute('aria-label', `${right} correct so far`);

    say(`${correct ? 'Correct.' : `Incorrect. The answer is ${answerText(qq, qq.answer)}.`} ${fb.querySelector('.qz-feedback__exp')?.textContent || ''}`);
    go.focus({ preventScroll: true });
    // Bring the explanation into view on small screens.
    const r = fb.getBoundingClientRect();
    const barH = root.querySelector('.qz-actions')?.offsetHeight || 0;
    const over = r.bottom + barH + 12 - innerHeight;
    if (over > 0) window.scrollBy({ top: Math.min(over, Math.max(0, r.top - 80)), behavior: ctx.reducedMotion() ? 'instant' : 'smooth' });
  }

  function next() {
    if (st.i < st.questions.length - 1) {
      st.i++; resetQ(); paint(true);
    } else {
      finish();
    }
  }

  function finish() {
    st.phase = 'results';
    const right = st.answers.filter((a) => a.correct).length;
    const score = right / st.questions.length;
    const passed = score >= exam.passMark;
    const rec = progress.get(exam.id);
    if (passed) progress.set(exam.id, true, { score: Math.max(score, rec?.done ? rec.score || 0 : 0), last: score });
    else if (rec?.done) progress.set(exam.id, true, { last: score }); // a pass is never revoked (1998: ghallexam only ever set to 1)
    else progress.set(exam.id, false, { last: score });
    paint(true);
  }

  // Match: tap-to-pair.
  function tapItem(id) {
    if (st.checked) return;
    st.pick = st.pick === id ? null : id;
    syncQuestion();
    if (st.pick) say(`${q().items.find((x) => x.id === id).label} selected. Choose a circuit element.`);
  }
  function tapSlot(tid) {
    if (st.checked) return;
    const qq = q();
    const cur = st.pairs[tid];
    if (st.pick) {
      // Remove the picked item from any slot it occupies, then place (swap back the current one).
      for (const k of Object.keys(st.pairs)) if (st.pairs[k] === st.pick) delete st.pairs[k];
      st.pairs[tid] = st.pick;
      const label = qq.items.find((x) => x.id === st.pick).label;
      st.pick = null;
      syncQuestion();
      say(`${label} placed with ${qq.targets.find((x) => x.id === tid).label}.${cur ? ` ${qq.items.find((x) => x.id === cur).label} returned to the list.` : ''}`);
      // Move focus to the next useful control.
      const free = root.querySelector('[data-item]:not([hidden])');
      (free || root.querySelector('[data-go]')).focus({ preventScroll: true });
    } else if (cur) {
      delete st.pairs[tid];
      st.pick = cur;
      syncQuestion();
      say(`${qq.items.find((x) => x.id === cur).label} picked up. Choose a circuit element.`);
    }
  }

  function onClick(e) {
    const t = e.target.closest('button, a');
    if (!t || !root.contains(t)) return;
    if (t.matches('[data-start], [data-retry]')) { start(); return; }
    if (st.phase !== 'question') return;
    if (t.matches('[data-opt]')) { selectOpt(q().type === 'truefalse' ? t.dataset.opt === 'true' : t.dataset.opt); return; }
    if (t.matches('[data-item]')) { tapItem(t.dataset.item); return; }
    if (t.matches('[data-slot]')) { tapSlot(t.dataset.slot); return; }
    if (t.matches('[data-go]')) { if (st.checked) next(); else check(); }
  }

  function onKey(e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (st.phase !== 'question') return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const qq = q();
    const k = e.key.toLowerCase();
    if (k === 'enter') {
      // Let Enter on links / tray / slot buttons do their own thing.
      if (e.target.closest?.('a, [data-item], [data-slot], [data-start], [data-retry]')) return;
      e.preventDefault();
      if (st.checked) next();
      else if (e.target.matches?.('[data-opt]') && st.sel === null) {
        selectOpt(qq.type === 'truefalse' ? e.target.dataset.opt === 'true' : e.target.dataset.opt);
        check();
      } else check();
      return;
    }
    if (qq.type === 'match' || st.checked) return;
    const opts = [...root.querySelectorAll('[data-opt]')];
    let idx = -1;
    if (qq.type === 'truefalse') {
      if (k === 't' || k === '1' || k === 'a') idx = 0;
      else if (k === 'f' || k === '2' || k === 'b') idx = 1;
    } else if (/^[1-9]$/.test(k)) idx = +k - 1;
    else if (/^[a-d]$/.test(k)) idx = k.charCodeAt(0) - 97;
    if (['arrowdown', 'arrowright', 'arrowup', 'arrowleft'].includes(k) && e.target.matches?.('[data-opt]')) {
      const cur = opts.indexOf(e.target);
      idx = (cur + (k === 'arrowdown' || k === 'arrowright' ? 1 : -1) + opts.length) % opts.length;
      e.preventDefault();
    }
    if (idx >= 0 && idx < opts.length) {
      e.preventDefault();
      const b = opts[idx];
      selectOpt(qq.type === 'truefalse' ? b.dataset.opt === 'true' : b.dataset.opt);
      b.focus({ preventScroll: false });
    }
  }

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  cleanups.push(() => root.removeEventListener('click', onClick), () => document.removeEventListener('keydown', onKey));

  // Debug / test hook (mirrors window.__aes): drive the exam deterministically.
  window.__aesQuiz = {
    state: st,
    start(ns) {
      start();
      if (Array.isArray(ns)) { st.questions = ns.map((n) => exam.pool.find((x) => x.n === n)); st.i = 0; st.answers = []; resetQ(); paint(true); }
    },
    goto(i) { st.i = i; resetQ(); paint(true); },
    select: (k) => selectOpt(k),
    pair: (pairs) => { st.pairs = { ...pairs }; syncQuestion(); },
    pick: (id) => tapItem(id),
    check, next,
    finish(correctList) {
      st.answers = st.questions.map((qq, i) => {
        const ok = correctList ? !!correctList[i] : true;
        const wrong = qq.type === 'truefalse' ? !qq.answer : qq.type === 'match' ? Object.fromEntries(qq.targets.map((t, j) => [t.id, qq.answer[qq.targets[(j + 1) % 3].id]])) : qq.options.find((o) => o.key !== qq.answer).key;
        return { choice: ok ? qq.answer : wrong, correct: ok };
      });
      finish();
    },
  };
  cleanups.push(() => { if (window.__aesQuiz?.state === st) delete window.__aesQuiz; });

  ensureStyles().then(() => {
    if (!alive) return;
    paint(false);
    root.style.visibility = '';
    // The router focuses the first <h1> before this async paint; redo it.
    const view = document.getElementById('view');
    if (document.activeElement === view || document.activeElement === document.body) {
      const h = root.querySelector('h1');
      if (h && view?.getAttribute('tabindex') === '-1' && document.activeElement === view) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
  });

  return () => { alive = false; cleanups.forEach((f) => f()); };
}
