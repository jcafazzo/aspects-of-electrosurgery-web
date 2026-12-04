// "Other safety monitors" (lab.dispersive.other), #/lesson/safety-monitors.
// 1998 run: BIO36 BIO38 BIO39 BIO40 (unused: BIO37). Lesson-module contract: AUTHORING.md.
//
// Same pattern as pad-design (see pad-design.kit.js): each visible 1998 screen
// is an original narrated QuickTime clip beside a notebook page, so each step is
// a VIDEO step with a companion SVG panel cued to the clip's narration. The
// notebook text is the `slide`, verbatim; glossary links = the 1998 hotspots
// (shape sprites 26-32 over the text, `texthighlight`, codes from the Lingo).
//
// BIO36's notebook text is a bitmap (members 34/35), transcribed by eye from
// the render; its screen uses the large-book layout.
// BIO40 is never shown in 1998: BIO39's NEXT goes to BIO40@"next", whose frame
// script sets gother = 2 and jumps on to BIO41. Its unshown text ("In isolated
// electrosurgical generators, a ground fault should, in theory, not constitute
// a hazard. However, alternate site burn hazards can still occur and be
// detected.") and its draft narration "rfm2" are superseded by the BIO39 clip,
// which speaks those sentences first. So: no step for BIO40 (checker warning
// expected). BIO37 (audio-only orientation-monitor draft) is `unused`.
//
// Captions: whisper drafts (cached + an unprompted re-run), hand-timed to the
// clip's silences and proofread against the notebook text. BIO38 opens
// mid-thought ("This will produce...") continuing BIO36, as in 1998.
// Panel labels restate the narration and the labels burnt into the 1998
// animations ("corner closest", "higher/lower current density", "more/less
// current entering this pad", "these two currents are compared", "current
// entering/exiting the patient"). Bars are qualitative, no values.

import { panel, vid, gloss } from './pad-design.kit.js';

const glossary = gloss('dispersive', 'circuit', 'density', 'current', 'resistance', 'electrode');
const BG = 'img/contact-monitors_bench.jpg';

/* ---------------------------------------------------------------- orientation (BIO36) */
const SITE = [104, 140], CORNER = [200, 203];
const s1 = panel({
  id: 'orient', kicker: 'Orientation of the pad',
  draw: (h) => {
    const near = [[CORNER[0], CORNER[1]], [CORNER[0] + 22, CORNER[1] - 4], [CORNER[0] - 2, CORNER[1] + 22]]
      .map(([x, y]) => `M${SITE[0]} ${SITE[1] + 4} Q${(SITE[0] + x) / 2 + 10} ${(SITE[1] + y) / 2 - 12} ${x} ${y}`);
    const far = [[330, 226], [300, 320], [370, 300]].map(([x, y]) => `M${SITE[0]} ${SITE[1] + 4} Q${(SITE[0] + x) / 2} ${(SITE[1] + y) / 2 - 30} ${x} ${y}`);
    return [
      h.chip(220, 30, 'monitoring in the return electrode circuit', { at: 'monitor' }),
      h.chip(220, 30, 'alarm if current density is irregular', { at: 'irregular', tone: 'accent' }),
      h.chip(220, 30, 'improper orientation', { at: 'orient', tone: 'warm' }),
      h.tissue(14, 70, 412, 300, { r: 26, cls: 'pd-tissue--top' }),
      h.padTop(300, 262, 190, 150, { tab: false, rotate: -8 }),
      h.pencil(SITE[0], SITE[1], { rotate: -20 }),
      h.heat(SITE[0], SITE[1] + 2, 16, 12, { cls: 'pd-heat--tip' }),
      h.text(SITE[0], SITE[1] + 40, 'surgical site', { size: 13, tone: 'muted' }),
      far.map((d) => h.wire(d, { cls: 'pd-fan', at: 'path' })).join(''),
      near.map((d) => h.flow(d, { at: 'path', speed: 1.2 })).join(''),
      h.heat(CORNER[0] + 8, CORNER[1] + 8, 46, 40, { at: 'exit', cls: 'pd-heat--corner' }),
      h.leader(CORNER[0] + 4, CORNER[1] - 2, 262, 112, { at: 'corner' }),
      h.text(266, 106, 'corner closest', { anchor: 'start', at: 'corner', size: 14, tone: 'warm' }),
      h.text(220, 352, 'current takes the path of least resistance', { at: 'path', size: 14 }),
      h.text(220, 392, 'higher current density where it exits', { at: 'exit', size: 14, tone: 'warm' }),
    ].join('');
  },
});

/* ---------------------------------------------------------------- comparing halves (BIO38) */
const s2 = panel({
  id: 'halves', kicker: 'Dispersive electrode orientation monitor',
  draw: (h) => [
    h.tissue(14, 56, 412, 214, { r: 24, cls: 'pd-tissue--top' }),
    h.pencil(52, 92, { rotate: -20 }),
    h.heat(52, 94, 14, 10, { cls: 'pd-heat--tip' }),
    h.padTop(240, 168, 250, 150, { tab: false }),
    h.heat(140, 112, 54, 42, { at: 'high', cls: 'pd-heat--corner' }),
    h.text(150, 286, 'high current density: risk of a burn', { at: 'high', size: 13, tone: 'warm', cls: 'pd-only-early' }),
    h.text(176, 222, 'more current', { at: 'halves', size: 13, tone: 'warm' }),
    h.text(304, 222, 'less current', { at: 'halves', size: 13 }),
    h.text(20, 314, 'current entering this half', { anchor: 'start', at: 'monitor', size: 13, tone: 'muted' }),
    h.bar(20, 324, 260, { at: 'monitor', cls: 'pd-bar--a' }),
    h.bar(20, 352, 260, { at: 'monitor', cls: 'pd-bar--b' }),
    h.text(292, 337, 'left half', { anchor: 'start', at: 'monitor', size: 13 }),
    h.text(292, 365, 'right half', { anchor: 'start', at: 'monitor', size: 13 }),
    h.text(150, 394, 'these two currents are compared', { at: 'halves', size: 13, tone: 'accent' }),
    h.chip(220, 30, 'one half exceeds the other above a tolerance', { at: 'exceed', tone: 'warm' }),
    h.alarm(220, 30, 'output disabled · alarm', { at: 'alarm' }),
  ].join(''),
});

/* ---------------------------------------------------------------- return fault (BIO39) */
const TIP3 = [236, 196];
const s3 = panel({
  id: 'fault', kicker: 'Return fault monitor',
  draw: (h) => {
    const active = 'M118 118 C170 120 190 96 206 120';
    const ret = 'M300 296 C250 330 70 320 44 158';
    const leak = `M${TIP3[0]} ${TIP3[1] + 4} Q320 214 382 200`;
    return [
      h.chip(220, 30, 'isolated electrosurgical generator', { at: 'isolated' }),
      h.chip(220, 30, 'alternate site burns can still occur', { at: 'altchip', tone: 'warm' }),
      h.tissue(150, 196, 276, 92),
      h.text(414, 280, 'patient', { anchor: 'end', size: 13, tone: 'muted' }),
      `<rect class="pd-pad__foam" x="270" y="288" width="120" height="9" rx="4"/>`,
      h.wire(active, { cls: 'pd-cable pd-cable--active' }),
      h.wire(ret, { cls: 'pd-cable pd-cable--return' }),
      h.esu(14, 96),
      h.pencil(TIP3[0], TIP3[1]),
      h.heat(TIP3[0], TIP3[1] + 4, 14, 10, { cls: 'pd-heat--tip' }),
      h.flow(active, { speed: 1.5 }),
      h.flow(`M${TIP3[0]} ${TIP3[1] + 4} Q300 250 330 290`, { speed: 1.5 }),
      h.flow(ret, { speed: 2 }),
      // alternate site: a small contact on the skin with a path to ground
      `<g data-at="alternate"><rect x="372" y="184" width="22" height="14" rx="3" fill="#d6dde0"/><path class="pd-lead" d="M383 184 L383 160"/>${h.component('ground', 383, 150, { size: 0.6 })}</g>`,
      h.flow(leak, { at: 'elsewhere', speed: 1.1, color: '#ffb14d' }),
      h.heat(383, 198, 26, 18, { at: 'elsewhere', cls: 'pd-heat--corner' }),
      h.text(394, 146, 'other location', { anchor: 'end', at: 'elsewhere', size: 13, tone: 'warm' }),
      h.text(14, 322, 'current entering the patient', { anchor: 'start', at: 'monitor', size: 13, tone: 'muted' }),
      h.bar(14, 330, 230, { at: 'monitor', cls: 'pd-bar--in' }),
      h.text(14, 368, 'current exiting the patient', { anchor: 'start', at: 'compare', size: 13, tone: 'muted' }),
      h.bar(14, 376, 230, { at: 'compare', cls: 'pd-bar--out' }),
      h.lines(258, 348, ['these two currents', 'are compared'], { anchor: 'start', at: 'compare', size: 13, tone: 'accent' }),
      h.chip(220, 30, 'return fault monitor', { at: 'monchip', tone: 'accent' }),
      h.chip(220, 30, 'difference above a tolerance', { at: 'diffchip', tone: 'warm' }),
      h.alarm(220, 30, 'output deactivated · alarm', { at: 'alarm' }),
    ].join('');
  },
});

const cap36 = [
  [1.35, 4.0, 'Some modern units have implemented electronic monitoring devices'],
  [4.0, 6.1, 'within the return electrode,'],
  [6.58, 10.25, 'which trigger alarms if current density across the pad is irregular.'],
  [11.54, 14.73, 'This prevents burns associated with improper orientation,'],
  [15.14, 18.6, 'where one smaller edge or corner of the dispersive electrode'],
  [18.6, 21.58, 'is closer to the surgical site than the rest of the pad.'],
  [22.85, 25.7, 'Since the current tends to take the path of least resistance,'],
  [26.18, 29.0, 'it will tend to exit the body through the portion'],
  [29.0, 32.31, 'of the dispersive electrode that is closest to the surgical site.'],
];
const cap38 = [
  [1.21, 4.6, 'This will produce a high current density in this region of the pad'],
  [4.6, 7.23, 'and therefore increase the risk of a burn.'],
  [8.14, 12.4, 'The unit attempts to minimize this risk by monitoring the amount'],
  [12.4, 14.9, 'of electrosurgical current entering each of the two halves'],
  [14.9, 16.51, 'of the dispersive electrode.'],
  [17.78, 21.9, 'If the amount of current in one half exceeds that of the other'],
  [21.9, 23.9, 'above a certain tolerance,'],
  [23.9, 25.97, 'the unit’s output is disabled and the alarm will sound.'],
];
const cap39 = [
  [1.68, 5.6, 'In isolated electrosurgical generators, a ground fault should,'],
  [5.6, 8.9, 'in theory, not constitute a hazard.'],
  [8.9, 13.26, 'However, alternate site burn hazards can still occur and be detected.'],
  [13.78, 17.4, 'This safety feature monitors the current delivered through the active lead'],
  [17.4, 20.85, 'and compares it to the current exiting the dispersive electrode.'],
  [21.92, 25.0, 'If the difference between the two currents is above a certain tolerance,'],
  [25.0, 28.0, 'then it is an indication that the current is exiting'],
  [28.0, 31.6, 'at a location other than that of the dispersive electrode'],
  [31.6, 34.14, 'and could constitute a burn hazard.'],
  [35.33, 39.59, 'In this case, the unit will deactivate its output and sound its alarm.'],
];

const steps = [
  {
    id: 'orientation', movie: 'BIO36', title: 'Improper orientation',
    heading: 'Dispersive Electrode Orientation Monitor',
    video: vid('BIO36', 33.1, cap36, [[1.35, 'monitor', 6.58], [6.58, 'irregular', 11.54], [11.54, 'orient'], [15.14, 'corner'], [22.85, 'path'], [26.18, 'exit'], [11.54, 'l2']], BG),
    scene: s1,
    slide: [
      { text: 'Some modern units have implemented electronic monitoring devices within the [[return electrode|dispersive]] [[circuit|circuit]] which trigger alarms if [[current density|density]] across the pad is irregular.' },
      { text: 'This prevents burns associated with improper orientation, where one smaller edge or corner of the [[dispersive electrode|dispersive]] is closer to the surgical site than the rest of the pad. Since [[current|current]] tends to take the path of least [[resistance|resistance]], it will tend to exit the body through the portion of the [[dispersive electrode|dispersive]] that is closest to the surgical site.', at: 'l2' },
    ],
    alt: '1998 animation: a pad on the thigh with its short edge, then its corner, closest to the pencil; that part of the pad shows higher current density. Beside it a top-view diagram: current from the surgical site takes the path of least resistance and exits through the corner of the pad closest to the site, where current density is higher.',
  },
  {
    id: 'halves', movie: 'BIO38', title: 'Comparing the two halves',
    heading: 'Dispersive Electrode Orientation Monitor',
    video: vid('BIO38', 26.7, cap38, [[1.21, 'high', 8.14], [8.14, 'monitor'], [12.4, 'halves'], [17.78, 'exceed', 23.9], [23.9, 'alarm']], BG),
    scene: s2,
    slide: [
      { text: 'The unit attempts to minimize the risk of irregular [[current density|density]] by monitoring the amount of electrosurgical [[current|current]] entering each of the two halves of the [[dispersive electrode|dispersive]]. If the amount of [[current|current]] in one half exceeds that of the other above a certain tolerance, the unit’s output is disabled and the alarm will sound.' },
    ],
    alt: '1998 animation: a split pad on the thigh; more current enters the half nearer the pencil and less the other half, and the two currents are compared. Beside it a diagram: the current entering each half shown as two bars; when one half exceeds the other above a tolerance, the unit’s output is disabled and the alarm sounds.',
  },
  {
    id: 'return-fault', movie: 'BIO39', title: 'The return fault monitor',
    heading: 'Return Fault Monitor',
    video: vid('BIO39', 40.3, cap39, [[1.68, 'isolated', 8.9], [8.9, 'alternate'], [8.9, 'altchip', 13.78], [13.78, 'monitor'], [13.78, 'monchip', 21.92], [17.4, 'compare'], [21.92, 'diff'], [21.92, 'diffchip', 35.33], [25.0, 'elsewhere'], [35.33, 'alarm']], BG),
    scene: s3,
    slide: [
      { text: 'This safety feature monitors the [[current|current]] delivered through the active lead and compares it to the [[current|current]] exiting the [[dispersive|dispersive]] [[electrode|electrode]]. If the difference between the two [[currents|current]] is above a certain tolerance then it is an indication that the [[current|current]] is exiting at a location other than that of the [[dispersive electrode|dispersive]] and could constitute a burn hazard. In this case, the unit will deactivate its output and sound its alarm.' },
    ],
    alt: '1998 animation: a pencil on the thigh and a pad; labels mark the current entering the patient and the current exiting the patient. Beside it a diagram: the unit compares the current delivered through the active lead with the current returning from the dispersive electrode; when some current leaves through another location to ground the difference exceeds the tolerance and the unit deactivates its output and sounds its alarm.',
  },
];

export default {
  id: 'safety-monitors',
  progressId: 'lab.dispersive.other',
  cover: BG,
  css: new URL('./safety-monitors.css', import.meta.url).href,
  sourceNote: 'Original 1998 videos (BIO36, BIO38, BIO39) with their narration, and the notebook text of each screen. Captions transcribed from the original audio. BIO40 is a pass-through never shown in 1998.',
  glossary,
  clips: {},
  steps,
};
