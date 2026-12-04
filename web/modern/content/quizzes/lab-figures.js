// Figure registry of the Biomed Lab exam (content/quizzes/lab.js): SVG
// redraws of the 1998 QUIZ2 bitmaps. Owned by the lab exam; the generic exam
// screen (screens/quiz.js) calls
//   figures[fig.kind](fig, h)  -> SVG/HTML string   (h = { uid, esc, asset })
//   matchIcons[name](id)       -> inner SVG for a 96x64 viewBox
//
// QUIZ2 has a single picture question, the IEC symbol match (frame "Q13",
// 78-82). Its three movable pieces are 114x84 1-bit bitmaps, redrawn here as
// the match icons:
//   member 11 (2e17f619f0eac0f3)  a standing figure, no frame
//   member 12 (010105309cc3dcb8)  the figure inside a square, with a short
//                                 bar-and-lead mark on each side
//   member 13 (3cc0ca106c023823)  a heart inside the same framed square
// Proportions (square, side marks, figure, heart) measured from the bitmaps.
// The fixed column of the original was three text panels ("Type B",
// "Type CF", "Type BF"); their tiles carry only the type letters.

const INK = '#e6ecee';

// Standing figure centred on x = 48, from y0 to y0 + 52 * s.
function person(s = 1, y0 = 6) {
  const t = (x, y) => `${(48 + (x - 48) * s).toFixed(1)} ${(y0 + y * s).toFixed(1)}`;
  return `<g fill="${INK}">
    <circle cx="48" cy="${(y0 + 6.2 * s).toFixed(1)}" r="${(6.2 * s).toFixed(1)}"/>
    <path d="M${t(41.6, 14.4)} L${t(54.4, 14.4)} L${t(63.2, 24.4)} L${t(60.4, 27.2)} L${t(54.4, 21.6)} L${t(54.4, 31.6)}
      L${t(57.4, 52)} L${t(52.6, 52)} L${t(48, 34.4)} L${t(43.4, 52)} L${t(38.6, 52)} L${t(41.6, 31.6)}
      L${t(41.6, 21.6)} L${t(35.6, 27.2)} L${t(32.8, 24.4)} Z"/>
  </g>`;
}

// The framed square with the side marks (members 12 and 13).
function framed(inner) {
  return `<g fill="none" stroke="${INK}" stroke-width="2.6">
      <rect x="15" y="2.5" width="66" height="59" rx="1"/>
      <path d="M1 32 H8 M8 24 V40 M95 32 H88 M88 24 V40" stroke-linecap="square"/>
    </g>${inner}`;
}

function heart() {
  return `<path fill="${INK}" d="M48 55 L28.5 34.5 C 22 27.5, 23.5 16, 33 14 C 40 12.6, 45.5 16.5, 48 22 C 50.5 16.5, 56 12.6, 63 14 C 72.5 16, 74 27.5, 67.5 34.5 Z"/>`;
}

// Type letters for the fixed column (the 1998 text panels).
function letters(text) {
  return `<rect x="14" y="6" width="68" height="52" rx="10" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="1.5"/>
    <text x="48" y="41.5" text-anchor="middle" fill="${INK}" font-family="var(--font-display, system-ui)" font-weight="650" font-size="25" letter-spacing=".5">${text}</text>`;
}

export const matchIcons = {
  iecFigure: () => person(1.08, 4),
  iecFigureFramed: () => framed(person(0.98, 7)),
  iecHeartFramed: () => framed(heart()),
  typeB: () => letters('B'),
  typeCF: () => letters('CF'),
  typeBF: () => letters('BF'),
};

// No figure questions besides the match; kept for the exam contract.
export const figures = {};
