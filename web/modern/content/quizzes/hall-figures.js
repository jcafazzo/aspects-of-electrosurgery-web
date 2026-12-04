// Figure registry of the Lecture Hall exam (content/quizzes/hall.js): SVG
// redraws of the 1998 QUIZ bitmaps. Owned by the hall exam; the generic exam
// screen (screens/quiz.js) calls
//   figures[fig.kind](fig, h)  -> SVG/HTML string   (h = { uid, esc, asset })
//   matchIcons[name](id)       -> inner SVG for a 96x64 viewBox
// The built-in kind 'bitmap' (an original 1998 photo) is handled by the screen.

let uidN = 0;
const uid = (p) => `${p}${++uidN}`;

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
export const matchIcons = {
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


export const figures = {
  circuit: (fig) => figCircuit(fig),
  paths: (fig) => figPaths(fig),
  cannula: (fig) => figCannula(fig),
  esu: (fig) => figEsu(fig),
  capacitor: (fig) => figCapacitor(fig),
  body: (fig) => figBody(fig),
};
