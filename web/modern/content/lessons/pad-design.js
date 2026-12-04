// "Basic design and features" (lab.dispersive.design), #/lesson/pad-design.
// 1998 run: BIO27 BIO28 BIO29 BIO30 BIO31 BIO32. Lesson-module contract: AUTHORING.md.
//
// Every visible 1998 screen of this topic is an original QuickTime clip (a
// narrated 3D animation, 216x168, played in the "TV" of the lab set) beside a
// notebook page of text. So every step is a VIDEO step: the clip is framed as
// 1998 footage on the left and a companion SVG panel (pad-design.kit.js) redraws
// what the clip and the notebook teach, cued to the clip's own narration.
// The notebook text is the step's `slide`, verbatim, with the words the 1998
// screen linked to the glossary (shape sprites 26-35 over the text, handler
// `texthighlight`, codes from the Lingo) linked here with [[word|key]].
// The 1998 VCR buttons (step back/forward, play, pause, rewind) = the player transport.
//
// BIO32 is an invisible 2-frame stub (sets gbasic = 2, jumps to BIO33@next):
// no step, by design (SOURCES.md). Hence the checker warning "no step uses BIO32".
//
// Captions: whisper (small.en) drafts, re-run per segment without the vocabulary
// prompt where the cached draft dropped or garbled sentences (BIO27 opening,
// BIO31 opening/close), then hand-timed to the clip's silences (ffmpeg
// silencedetect) and proofread against the notebook text. Captions follow the
// audio where it differs from the text (BIO29 "is not dried out"; BIO30's second
// paragraph is narrated differently from the notebook).
// BIO30: frames 2-7 show the intro title "Characteristics of the Resistive
// Dispersive Electrode" before the clip; it is used as the panel kicker.

import { panel, vid, gloss } from './pad-design.kit.js';

const glossary = gloss('dispersive', 'frequency', 'current', 'active', 'generator', 'density', 'electrode', 'impedance', 'power', 'circuit', 'monopolar');

/* ---------------------------------------------------------------- side view
   ESU top left, pencil touching the tissue, split pad under the tissue,
   return cable back to the ESU. Shared by BIO27 and BIO28. */
const TIP = [300, 214], PAD = { x: 70, y: 324, w: 180 };
const ACTIVE = 'M108 104 C150 150 205 108 256 133';
const RETURN = 'M72 336 C14 352 4 214 40 106';
const fan = Array.from({ length: 7 }, (_, i) => {
  const x = PAD.x + 12 + i * ((PAD.w - 24) / 6);
  return `M${TIP[0]} ${TIP[1] + 2} Q${(TIP[0] + x) / 2 + 26} ${(TIP[1] + PAD.y) / 2 - 6} ${x.toFixed(1)} ${PAD.y}`;
});

function sideView(h, { flowAt = '', fanAt = '' } = {}) {
  return [
    h.tissue(20, 214, 400, 110),
    h.text(400, 312, 'patient', { anchor: 'end', tone: 'muted', size: 13 }),
    // pad: gel (two halves) + foam backing, under the tissue
    `<rect x="${PAD.x}" y="${PAD.y}" width="${PAD.w / 2 - 4}" height="10" rx="3" fill="url(#${h.p}-gel)"/>`,
    `<rect x="${PAD.x + PAD.w / 2 + 4}" y="${PAD.y}" width="${PAD.w / 2 - 4}" height="10" rx="3" fill="url(#${h.p}-gel)"/>`,
    `<rect class="pd-pad__foam" x="${PAD.x - 8}" y="${PAD.y + 10}" width="${PAD.w + 16}" height="9" rx="4"/>`,
    h.wire(ACTIVE, { cls: 'pd-cable pd-cable--active' }),
    h.wire(RETURN, { cls: 'pd-cable pd-cable--return' }),
    h.esu(24, 40),
    h.pencil(TIP[0], TIP[1]),
    h.heat(TIP[0], TIP[1] + 4, 16, 12, { cls: 'pd-heat--tip' }),
    fan.map((d) => h.wire(d, { cls: 'pd-fan', at: fanAt })).join(''),
    h.flow(ACTIVE, { at: flowAt, speed: 1.6 }),
    fan.filter((_, i) => i % 2 === 0).map((d) => h.flow(d, { at: fanAt || flowAt, speed: 1.8, cls: 'pd-flow--fan' })).join(''),
    h.flow('M72 336 C14 352 4 214 40 106', { at: flowAt, speed: 2.2 }),
  ].join('');
}

const s1 = panel({
  id: 'purpose', kicker: 'The return path',
  draw: (h) => sideView(h, { flowAt: 'path', fanAt: 'spread' })
    + h.lines(146, 58, ['electrosurgical', 'generator'], { anchor: 'start', at: 'gen', size: 15 })
    + h.highlight(18, 34, 124, 76, { hl: 'genhl' })
    + h.chip(318, 96, 'high frequency current', { at: 'hf', tone: 'accent' })
    + h.lines(330, 168, ['active', 'electrode'], { anchor: 'start', at: 'active', size: 15 })
    + h.chip(112, 196, 'safe return path', { at: 'path' })
    + h.text(160, 372, 'dispersive (return) electrode', { at: 'return', size: 15 })
    + h.highlight(PAD.x - 14, PAD.y - 8, PAD.w + 28, 34, { hl: 'rethl' })
    + h.chip(214, 292, 'current density is low', { at: 'low', tone: 'accent' }),
});

const s2 = panel({
  id: 'contact', kicker: 'Contact and heating',
  draw: (h) => sideView(h, { flowAt: 'contact', fanAt: 'contact' })
    + h.highlight(PAD.x - 14, PAD.y - 10, PAD.w + 28, 36, { hl: 'conthl' })
    + h.text(340, 352, 'low contact impedance', { at: 'imp', size: 15, tone: 'accent' })
    + h.heat(TIP[0], TIP[1] + 6, 70, 52, { at: 'power', cls: 'pd-heat--big' })
    + h.lines(332, 150, ['most of the power', 'is dissipated here'], { anchor: 'start', at: 'power', size: 14 })
    + h.text(332, 196, '(desirable)', { anchor: 'start', at: 'desirable', size: 13, tone: 'muted' })
    + h.heat(PAD.x + PAD.w / 2, PAD.y - 2, 92, 14, { at: 'minimal', cls: 'pd-heat--faint' })
    + h.lines(160, 366, ['minimal rise in skin', 'temperature (optimal)'], { at: 'minimal', size: 14, tone: 'warm' }),
});

/* ---------------------------------------------------------------- layers (BIO29) */
const LAYERS = [
  { k: 'foam', y: 60, hgt: 26, fill: 'pd-l-foam', label: ['adhesive, flexible', 'foam backing'], at: 'foam' },
  { k: 'insul', y: 112, hgt: 16, fill: 'pd-l-insul', label: ['insulating layer'], at: 'foil' },
  { k: 'foil', y: 150, hgt: 10, fill: 'foil', label: ['metallic foil'], at: 'foil' },
  { k: 'gel', y: 184, hgt: 26, fill: 'gel', label: ['conductive', 'gel-like material'], at: 'gel' },
];
const s3 = panel({
  id: 'layers', kicker: 'Inside a resistive pad',
  draw: (h) => [
    h.chip(110, 28, 'resistive type', { at: 'type', tone: 'accent' }),
    h.chip(240, 28, 'disposable', { at: 'disp' }),
    ...LAYERS.map((L) => {
      const fill = L.fill === 'foil' ? h.url('foil') : L.fill === 'gel' ? h.url('gel') : '';
      return `<g class="pd-layer pd-layer--${L.k}" data-at="${L.at}">
        <path class="pd-slab ${L.fill.startsWith('pd') ? L.fill : ''}" ${fill ? `fill="${fill}"` : ''} d="M40 ${L.y + 14} L70 ${L.y} L262 ${L.y} L232 ${L.y + 14} Z"/>
        <rect class="pd-slab ${L.fill.startsWith('pd') ? L.fill : ''}" ${fill ? `fill="${fill}"` : ''} x="40" y="${L.y + 14}" width="192" height="${L.hgt}" style="filter:brightness(.72)"/>
        <path class="pd-slab ${L.fill.startsWith('pd') ? L.fill : ''}" ${fill ? `fill="${fill}"` : ''} d="M232 ${L.y + 14} L262 ${L.y} L262 ${L.y + L.hgt} L232 ${L.y + 14 + L.hgt} Z" style="filter:brightness(.55)"/>
        <path class="pd-leader" d="M262 ${L.y + 8 + L.hgt / 2} L282 ${L.y + 8 + L.hgt / 2}"/>
      </g>${h.lines(288, L.y + 12 + L.hgt / 2 - (L.label.length - 1) * 8, L.label, { anchor: 'start', at: L.at, size: 14 })}`;
    }),
    // dried-out gel: dull overlay + cracks
    `<g class="pd-dried" data-at="dried">
      <path d="M40 198 L70 184 L262 184 L232 198 Z" fill="#7d7564"/><rect x="40" y="198" width="192" height="26" fill="#5c5547"/>
      <path class="pd-crack" d="M80 190 L104 194 L118 188 L150 193 M170 187 L190 192 L214 189 L236 192 M60 206 L84 214 L96 208 L130 218 M150 204 L176 214 L200 206 L226 216"/>
    </g>`,
    h.highlight(30, 176, 244, 58, { hl: 'check' }),
    h.chip(136, 252, 'check before use', { at: 'check', tone: 'accent' }),
    h.chip(136, 252, 'dried out: risk of serious burns', { at: 'dried', tone: 'alarm' }),
    h.tissue(24, 278, 254, 80, { at: 'gel' }),
    h.text(288, 318, 'patient’s skin', { anchor: 'start', at: 'gel', size: 14 }),
    h.highlight(16, 270, 270, 96, { hl: 'prep' }),
    h.chip(150, 384, 'skin preparation checked', { at: 'prep', tone: 'accent' }),
  ].join(''),
});

/* ---------------------------------------------------------------- edge effect (BIO30) */
const EP = { cx: 220, cy: 226, w: 300, h: 180 };
const s4 = panel({
  id: 'edge', kicker: 'Characteristics of the resistive dispersive electrode',
  draw: (h) => {
    const x = EP.cx - EP.w / 2, y = EP.cy - EP.h / 2, hw = (EP.w - 24 - 10) / 2;
    const halves = [x + 12, x + 12 + hw + 10];
    const edgeHeat = halves.map((hx) => `<rect x="${hx}" y="${y + 12}" width="${hw}" height="${EP.h - 24}" rx="14" fill="none" stroke="#ff7a2e" stroke-width="18" filter="url(#${h.p}-blur-s)" opacity=".95"/>`).join('');
    const corners = halves.flatMap((hx) => [[hx + 6, y + 18], [hx + hw - 6, y + 18], [hx + 6, y + EP.h - 18], [hx + hw - 6, y + EP.h - 18]]);
    const arrows = [[EP.cx - 90, y - 46, EP.cx - 90, y - 4], [EP.cx + 90, y - 46, EP.cx + 90, y - 4], [x - 40, EP.cy, x - 4, EP.cy], [x + EP.w + 40, EP.cy, x + EP.w + 4, EP.cy], [EP.cx - 90, y + EP.h + 42, EP.cx - 90, y + EP.h + 4]];
    return [
      h.chip(118, 34, 'the edge effect', { at: 'two', hl: 'edgefx', tone: 'accent' }),
      h.chip(318, 34, 'the proximity effect', { at: 'two', cls: 'pd-dimmed-on-edge' }),
      h.tissue(14, 84, 412, 280, { r: 26, cls: 'pd-tissue--top' }),
      h.padTop(EP.cx, EP.cy, EP.w, EP.h, { at: 'pad', tab: false }),
      `<g class="pd-edgeheat" data-at="hot">${edgeHeat}${corners.map(([cx, cy]) => h.heat(cx, cy, 20)).join('')}</g>`,
      h.leader(corners[0][0], corners[0][1], 52, 112, { at: 'spots' }),
      h.leader(corners[7][0], corners[7][1], 392, 344, { at: 'spots' }),
      h.chip(64, 104, 'hot spots', { at: 'spots', tone: 'warm' }),
      h.chip(370, 352, 'hot spots', { at: 'spots', tone: 'warm' }),
      arrows.map(([a, b, c, d]) => h.arrow(a, b, c, d, { at: 'flow', cls: 'pd-arrow--in' })).join(''),
      h.text(EP.cx, 380, 'current flows in from surrounding tissue', { at: 'flow', size: 14 }),
      h.text(EP.cx, 380, 'independent of manufacturer or ESU type', { at: 'indep', size: 14, tone: 'accent', cls: 'pd-replace' }),
    ].join('');
  },
});

/* ---------------------------------------------------------------- proximity effect (BIO31) */
const s5 = panel({
  id: 'prox', kicker: 'Characteristics of the resistive dispersive electrode',
  defs: (h) => `<linearGradient id="${h.p}-lead" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffcc4d" stop-opacity=".95"/><stop offset=".45" stop-color="#ff8a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff6f61" stop-opacity="0"/></linearGradient>`,
  draw: (h) => [
    h.chip(220, 34, 'the proximity (leading edge) effect', { at: 'prox', tone: 'accent' }),
    h.tissue(14, 84, 412, 280, { r: 26, cls: 'pd-tissue--top' }),
    `<g class="pd-prox-src">${h.pencil(70, 214, { rotate: -20 })}${h.heat(70, 216, 16, 12, { cls: 'pd-heat--tip' })}${h.text(70, 254, 'source', { size: 13, tone: 'muted' })}</g>`,
    h.padTop(296, 224, 196, 168, { tab: false }),
    `<rect class="pd-leadheat" x="210" y="152" width="176" height="144" rx="16" fill="url(#${h.p}-lead)" data-at="side"/>`,
    h.lines(200, 116, ['higher', 'current density'], { at: 'side', size: 14, tone: 'warm', anchor: 'middle' }),
    h.lines(360, 330, ['lower', 'current density'], { at: 'side', size: 14, anchor: 'middle' }),
    h.chip(200, 334, 'temperature higher', { at: 'temp', tone: 'warm' }),
    h.text(220, 386, 'most pronounced when the electrodes are close together', { at: 'close', size: 13, tone: 'accent' }),
  ].join(''),
});

/* ---------------------------------------------------------------- captions (video seconds) */
const cap27 = [
  [3.0, 7.3, 'The purpose of the dispersive electrode is to provide a safe return path'],
  [7.3, 9.9, 'for the high-frequency current of the active electrode'],
  [9.9, 11.88, 'back to the electrosurgical generator.'],
  [13.38, 16.43, 'It is therefore commonly referred to as the return electrode.'],
  [18.06, 21.3, 'Electrical current must be distributed over a sufficiently large area'],
  [21.3, 25.96, 'to ensure that current density through any given volume of tissue is low.'],
];
const cap28 = [
  [3.18, 7.4, 'The electrode must also contact the patient’s skin sufficiently well'],
  [7.4, 9.5, 'with low contact impedance'],
  [9.5, 11.72, 'so that burns do not result from the increased temperature.'],
  [12.95, 15.9, 'Most of the power in the surgical circuit'],
  [15.9, 18.57, 'is dissipated at the active electrode, which is desirable.'],
  [19.34, 23.37, 'A minimal rise in the skin temperature at the dispersive electrode is optimal.'],
];
const cap29 = [
  [0.2, 3.95, 'The most commonly used return electrode is the resistive type.'],
  [4.0, 6.55, 'Most resistive return electrodes are disposable,'],
  [6.96, 10.4, 'with a metallic foil and insulating layer on the outside'],
  [10.4, 14.91, 'connected to a conductive gel-like material which adheres to the patient’s skin.'],
  [15.63, 20.64, 'The dispersive electrode is laminated by an adhesive, flexible foam backing.'],
  [21.5, 24.8, 'The condition of the gelled surface should be checked before use'],
  [24.8, 29.57, 'to make sure that it is not dried out, because this could result in serious burns.'],
  [30.47, 32.6, 'Skin preparation should also be checked.'],
];
const cap30 = [
  [0.44, 5.16, 'All resistive contact electrodes have at least two common characteristics:'],
  [5.83, 8.09, 'the edge effect and the proximity effect.'],
  [11.12, 14.6, 'The current distribution in a monopolar electrosurgery setup'],
  [14.6, 18.64, 'is such that the density is highest at the corner and edges of the electrode,'],
  [19.39, 20.13, 'hot spots.'],
  [21.08, 24.6, 'This is because current flows into the electrode from surrounding tissue,'],
  [24.6, 28.34, 'creating a concentrating effect at the edges of the electrode.'],
  [29.26, 30.91, 'This is called the edge effect.'],
  [32.1, 34.16, 'The edge effect is a biophysical principle'],
  [34.57, 37.85, 'that is independent of manufacturer or ESU type.'],
];
const cap31 = [
  [2.48, 6.51, 'Current density is higher on the side of the electrode closest to the source,'],
  [6.91, 11.25, 'and therefore the temperature there may also be significantly higher than on the other side.'],
  [11.92, 14.59, 'This is called the proximity, or leading edge effect,'],
  [14.99, 18.9, 'and is most pronounced when the active and return electrodes are close together.'],
];

const steps = [
  {
    id: 'purpose', movie: 'BIO27', title: 'Purpose: a safe return path',
    heading: 'The Dispersive Electrode (or Return Electrode)',
    video: vid('BIO27', 29.333, cap27, [[5.6, 'path'], [7.4, 'hf'], [8.8, 'active'], [10.4, 'gen'], [10.4, 'genhl', 13.3], [14.6, 'return'], [14.6, 'rethl', 18], [18.06, 'spread'], [22.7, 'low'], [13.38, 'l2']]),
    scene: s1,
    slide: [
      { text: 'The purpose of the [[dispersive electrode|dispersive]] is to provide a safe return path for the high [[frequency|frequency]] [[current|current]] of the [[active electrode|active]] back to the electrosurgical [[generator|generator]].' },
      { text: 'It is therefore commonly referred to as the [[return electrode|dispersive]]. Electrical [[current|current]] must be distributed over a sufficiently large area to ensure that [[current density|density]] through any given volume of tissue is low.', at: 'l2' },
    ],
    alt: '1998 animation: an electrosurgical pencil touches the skin of a patient’s thigh; current spreads through the tissue to a large pad on the skin. Beside it a diagram: current runs from the electrosurgical generator through the active electrode into the patient, spreads out to the large dispersive (return) electrode, where current density is low, and returns to the generator.',
  },
  {
    id: 'contact', movie: 'BIO28', title: 'Skin contact and heating',
    heading: 'Dispersive Electrode',
    video: vid('BIO28', 24.333, cap28, [[3.18, 'contact'], [3.18, 'conthl', 9.5], [7.4, 'imp'], [12.95, 'power'], [12.95, 'l2'], [17.3, 'desirable'], [19.34, 'minimal'], [19.34, 'l3']]),
    scene: s2,
    slide: [
      { text: 'The [[electrode|electrode]] must also contact the patient’s skin sufficiently well with low contact [[impedance|impedance]] so that burns do not result from the increased temperature.' },
      { text: 'Most of the [[power|power]] in the surgical [[circuit|circuit]] is dissipated at the [[active electrode|active]], which is desirable.', at: 'l2' },
      { text: 'A minimal rise in the skin temperature at the [[dispersive electrode|dispersive]] is optimal.', at: 'l3' },
    ],
    alt: '1998 footage: a return electrode pad is pressed onto a patient’s thigh, then an animation of current flowing from the pencil tip to the pad. Beside it a diagram: the pad in full contact with the skin (low contact impedance); a large heat glow at the active electrode, where most of the power is dissipated, and only a faint warmth at the dispersive electrode.',
  },
  {
    id: 'layers', movie: 'BIO29', title: 'The resistive pad and its gel',
    heading: 'The Resistive Dispersive Electrode',
    video: vid('BIO29', 32.667, cap29, [[0.2, 'type'], [4.0, 'disp'], [6.96, 'foil'], [10.4, 'gel'], [15.63, 'foam'], [21.5, 'check', 24.8], [24.8, 'dried'], [30.47, 'prep']]),
    scene: s3,
    slide: [
      { text: 'The condition of the gelled surface should be checked before use to make sure that it has not dried out, because this could result in serious burns.' },
      { text: 'Skin preparation should also be checked', at: 'prep' },
    ],
    alt: '1998 footage: a disposable split return electrode is peeled from its backing, showing its gelled surface, then a dried-out electrode with a cracked gel surface. Beside it an exploded diagram of the pad: adhesive flexible foam backing, insulating layer, metallic foil and conductive gel-like material on the patient’s skin; the gel is checked before use, a dried-out gel risks serious burns, and skin preparation is checked.',
  },
  {
    id: 'edge', movie: 'BIO30', title: 'The edge effect',
    heading: 'The Edge Effect',
    video: vid('BIO30', 38.5, cap30, [[0.44, 'two'], [11.12, 'pad'], [11.12, 'edge'], [14.6, 'hot'], [19.39, 'spots'], [21.08, 'flow', 32.1], [29.26, 'edgefx'], [32.1, 'indep']]),
    scene: s4,
    slide: [
      { text: 'The [[current|current]] distribution in a [[monopolar electrosurgery|monopolar]] setup is such that the density is highest at the corner and edges of the [[electrode|electrode]] (hot spots).' },
      { text: 'This is because the tissue area through which the [[current|current]] passes from the [[active electrode|active]] to these sections of the [[return electrode|dispersive]] is much greater (sometimes as much as three times) than the [[return|dispersive]] [[electrode|electrode]] tissue.' },
    ],
    alt: '1998 animation: title cards, then a split pad whose edges and corners glow hottest. Beside it a diagram: the two effects common to all resistive pads (the edge effect, the proximity effect); on a split pad current density is highest at the edges and corners (hot spots) because current flows in from the surrounding tissue; the edge effect is independent of manufacturer or ESU type.',
  },
  {
    id: 'proximity', movie: 'BIO31', title: 'The proximity effect',
    heading: 'The Proximity Effect',
    video: vid('BIO31', 18.867, cap31, [[2.48, 'side'], [6.91, 'temp'], [11.92, 'prox'], [14.99, 'close']]),
    scene: s5,
    slide: [
      { text: '[[Current density|density]] is higher on the side of the [[electrode|electrode]] closest to the source, and therefore the temperature there may also be significantly higher than on the other side.' },
      { text: 'This is called the proximity or leading edge effect, and is most pronounced when the [[active|active]] and [[return electrodes|dispersive]] are close together.', at: 'prox' },
    ],
    alt: '1998 animation: a pencil on the thigh near a return pad; the side of the pad nearer the pencil is labelled higher current density, the far side lower current density. Beside it a top-view diagram: the pad’s leading edge, closest to the source, glows hotter; the effect is most pronounced when the electrodes are close together.',
  },
];

export default {
  id: 'pad-design',
  progressId: 'lab.dispersive.design',
  cover: 'img/pad-design_bench.jpg',
  css: new URL('./pad-design.css', import.meta.url).href,
  sourceNote: 'Original 1998 videos (BIO27–BIO31) with their narration, and the notebook text of each screen. Captions transcribed from the original audio. BIO32 is an invisible stub.',
  glossary,
  clips: {},
  steps,
};
