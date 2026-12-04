// "Contact integrity monitors" (lab.dispersive.cqm), #/lesson/contact-monitors.
// 1998 run: BIO33 BIO34 BIO35. Lesson-module contract: AUTHORING.md.
//
// Same pattern as pad-design (see pad-design.kit.js): each visible 1998 screen
// is an original narrated QuickTime clip beside a notebook page, so each step is
// a VIDEO step with a companion SVG panel cued to the clip's narration. The
// notebook text is the `slide`, verbatim; glossary links = the 1998 hotspots
// (shape sprites 26-31 over the text, `texthighlight`, codes from the Lingo).
//
// BIO33 is an invisible 2-frame stub (sets gbiocontact = 1, jumps to BIO34):
// no step (checker warning "no step uses BIO33" is expected). In 1998 the menu
// entered BIO34 directly, so gbiocontact never reached 2 and the topic could
// not complete from the menu (SOURCES.md); here completion is the player's.
//
// Captions: whisper drafts (cached + an unprompted re-run), hand-timed to the
// clip's silences and proofread against the notebook text.
// Panel labels restate the narration and the labels burnt into the 1998
// animation ("interrogation current", "low/high resistance to current flow",
// "dislodged electrode"). No values: the meter is qualitative.

import { panel, vid, gloss } from './pad-design.kit.js';

const glossary = gloss('circuit', 'dispersive', 'resistance', 'cqm', 'current');

/* ---------------------------------------------------------------- cross-section
   Tissue above, split pad below it (two conductive halves), a lead from each
   half to a resistance meter. The interrogation current runs from one half up
   through the tissue and down into the other half. */
const A = { x: 80, w: 120 }, B = { x: 240, w: 120 }, GY = 230;
const LOOP = 'M158 322 L140 322 L140 234 C140 150 300 150 300 234 L300 322 L282 322';

function crossSection(h, { peel = false } = {}) {
  const half = (P, cls) => `<rect class="pd-pad__gel ${cls}" x="${P.x}" y="${GY}" width="${P.w}" height="12" rx="3" fill="url(#${h.p}-gel)"/>`;
  return [
    h.tissue(30, 60, 380, GY - 60, { r: 20 }),
    h.text(398, 82, 'contact tissue', { anchor: 'end', size: 13, tone: 'muted' }),
    h.wire('M140 252 L140 322 L158 322', { cls: 'pd-lead' }),
    h.wire('M300 252 L300 322 L282 322', { cls: 'pd-lead' }),
    half(A, ''),
    `<rect class="pd-pad__foam" x="${A.x - 10}" y="${GY + 12}" width="${A.w + 30}" height="10" rx="4"/>`,
    `<g class="${peel ? 'pd-peel' : ''}">${half(B, '')}<rect class="pd-pad__foam" x="${B.x - 20}" y="${GY + 12}" width="${B.w + 30}" height="10" rx="4"/></g>`,
    h.meter(220, 330, { label: 'resistance', threshold: 0.75, thrAt: 'threshold' }),
  ].join('');
}

const s1 = panel({
  id: 'cqm', kicker: 'The contact integrity monitor',
  draw: (h) => crossSection(h)
    + h.chip(220, 30, 'introduced in the early 1980s', { at: 'intro' })
    + h.chip(220, 30, 'purpose: reduce burns at the pad site', { at: 'purpose', tone: 'accent' })
    + h.highlight(64, GY - 8, 312, 40, { hl: 'site' })
    + h.text(220, 274, 'two conductive halves', { at: 'halves', size: 14 })
    + h.flow(LOOP, { at: 'interrog', speed: 1.4 })
    + h.chip(220, 122, 'interrogation current', { at: 'interrog', tone: 'accent' })
    + `<path class="pd-bracket" data-at="area" d="M${A.x} ${GY - 14} L${A.x} ${GY - 6} M${A.x} ${GY - 10} L${B.x + B.w} ${GY - 10} M${B.x + B.w} ${GY - 14} L${B.x + B.w} ${GY - 6}"/>`
    + h.text(220, GY - 18, 'contact area', { at: 'area', size: 13, tone: 'muted' })
    + h.chip(220, 30, 'resistance inversely related to contact area', { at: 'inverse', tone: 'accent' })
    + h.chip(220, 30, 'a measure of contact integrity', { at: 'integrity', tone: 'accent' }),
});

const s2 = panel({
  id: 'cqm2', kicker: 'The contact integrity monitor',
  draw: (h) => crossSection(h, { peel: true })
    + h.flow(LOOP, { speed: 1.4 })
    + `<path class="pd-bracket pd-bracket--full" data-at="good" d="M${A.x} ${GY - 14} L${A.x} ${GY - 6} M${A.x} ${GY - 10} L${B.x + B.w} ${GY - 10} M${B.x + B.w} ${GY - 14} L${B.x + B.w} ${GY - 6}"/>`
    + `<path class="pd-bracket pd-bracket--part" data-at="dislodge" d="M${A.x} ${GY - 14} L${A.x} ${GY - 6} M${A.x} ${GY - 10} L${B.x + 8} ${GY - 10} M${B.x + 8} ${GY - 14} L${B.x + 8} ${GY - 6}"/>`
    + h.text(220, GY - 18, 'contact area maximized', { at: 'good', size: 13, tone: 'muted' })
    + h.text(220, GY - 18, 'contact area reduced', { at: 'dislodge', size: 13, tone: 'warm' })
    + h.chip(220, 30, 'good contact integrity', { at: 'good', tone: 'accent' })
    + h.chip(220, 30, 'dislodged electrode', { at: 'dislodge', tone: 'warm' })
    + h.lines(296, 318, ['low resistance', 'to current flow'], { anchor: 'start', at: 'min', size: 13 })
    + h.lines(296, 318, ['high resistance', 'to current flow'], { anchor: 'start', at: 'increase', size: 13, tone: 'warm' })
    + h.text(296, 360, 'above threshold', { anchor: 'start', at: 'threshold', size: 13, tone: 'alarm' })
    + h.alarm(220, 30, 'output disabled · alarm', { at: 'alarm' })
    + h.text(220, 394, 'reducing the risk of a burn', { at: 'risk', size: 14, tone: 'accent' }),
});

const cap34 = [
  [0.18, 4.7, 'Introduced in the early 1980s, the purpose of these monitoring circuits'],
  [4.7, 8.91, 'is to reduce the incidence of burns at the dispersive electrode site.'],
  [10.6, 13.1, 'One common design is to measure the resistance'],
  [13.1, 16.47, 'between the two conductive halves of the dispersive electrode.'],
  [17.31, 20.03, 'A small current, known as the interrogation current,'],
  [20.53, 23.88, 'is delivered from one half, through contact tissue,'],
  [24.35, 26.82, 'and then to the other half of the dispersive electrode.'],
  [27.92, 31.6, 'Since the resistance between the two pads is inversely related'],
  [31.6, 33.93, 'to the area through which the current passes,'],
  [34.59, 36.98, 'it can be used to measure the contact integrity.'],
];
const cap35 = [
  [2.03, 6.51, 'If the contact integrity is good and the contact area is maximized,'],
  [6.99, 9.47, 'then the resistance to current flow will be a minimum.'],
  [10.74, 13.54, 'If the dispersive electrode becomes dislodged, however,'],
  [14.01, 18.2, 'and the contact area is reduced, the resistance will increase.'],
  [19.52, 22.6, 'If the resistance rises above a certain threshold,'],
  [22.6, 26.04, 'the unit’s output will be automatically disabled and will alarm,'],
  [26.47, 28.0, 'reducing the risk of a burn.'],
];

const steps = [
  {
    id: 'principle', movie: 'BIO34', title: 'Measuring contact: the interrogation current',
    heading: 'Safety Monitors',
    video: vid('BIO34', 38.8, cap34, [[0.18, 'intro', 4.7], [4.7, 'purpose', 10.6], [4.7, 'site', 10.6], [10.6, 'halves'], [10.6, 'measure'], [17.31, 'interrog'], [27.92, 'area'], [27.92, 'inverse', 34.59], [34.59, 'integrity']], 'img/contact-monitors_bench.jpg'),
    scene: s1,
    slide: [
      { text: 'The Contact Integrity Monitor' },
      { text: 'Introduced in the early 1980s, the purpose of these monitoring [[circuits|circuit]] is to reduce the incidence of burns at the [[dispersive electrode|dispersive]] site.' },
    ],
    alt: '1998 animation: title "Contact Integrity Monitor", a split pad, then a cross-section in which a small interrogation current passes from one half of the pad through the tissue to the other half and a meter reads it. Beside it a diagram of the same: the two conductive halves under the tissue, the interrogation current looping between them, and a resistance meter; resistance is inversely related to the contact area, so it measures contact integrity.',
  },
  {
    id: 'dislodged', movie: 'BIO35', title: 'A dislodged electrode raises the alarm',
    heading: 'Contact Integrity Monitor',
    video: vid('BIO35', 28.033, cap35, [[2.03, 'good', 10.74], [6.99, 'min', 14.01], [10.74, 'dislodge'], [14.01, 'increase'], [19.52, 'threshold'], [22.6, 'alarm'], [26.47, 'risk'], [10.74, 'l2']], 'img/contact-monitors_bench.jpg'),
    scene: s2,
    slide: [
      { text: 'If the [[contact integrity|cqm]] is good and this contact area is maximized, then the [[resistance|resistance]] to [[current|current]] flow will be a minimum.' },
      { text: 'If the [[dispersive electrode|dispersive]] becomes dislodged however, and the contact area is reduced, the [[resistance|resistance]] will increase. If the [[resistance|resistance]] rises above a certain threshold, the unit’s output will be automatically disabled and will alarm, reducing the risk of a burn.', at: 'l2' },
    ],
    alt: '1998 animation: the cross-section with the interrogation current; with full contact the meter shows low resistance to current flow, then the electrode is dislodged and the meter shows high resistance. Beside it a diagram: one half of the pad peels away, the contact area shrinks, the resistance needle rises past the threshold, and the unit’s output is disabled with an alarm.',
  },
];

export default {
  id: 'contact-monitors',
  progressId: 'lab.dispersive.cqm',
  cover: 'img/contact-monitors_bench.jpg',
  css: new URL('./contact-monitors.css', import.meta.url).href,
  sourceNote: 'Original 1998 videos (BIO34, BIO35) with their narration, and the notebook text of each screen. Captions transcribed from the original audio. BIO33 is an invisible stub.',
  glossary,
  clips: {},
  steps,
};
