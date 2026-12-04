// "Insulation failure": lesson module for #/lesson/insulation-failure
// (catalog id or.lap.insulation). Lesson-module contract: AUTHORING.md.
//
// Source: 1998 Director movies CLIN68-CLIN80 (linear chain, NEXT order; CLIN68
// sets gfailure = 1 ... CLIN73 = 6, CLIN80 exitFrame = 7 = complete, then
// CLIN81 "Direct coupling"). Narration = the ORIGINAL WAV clips; CLIN74 and
// CLIN80 = the original OR18 / OR19 QuickTime clips. On-screen text (`slide`,
// headings) is verbatim from the richtext members; glossary links are the
// words the 1998 `texthighlight` handlers sent to TERMS (codes in the Lingo:
// I4, D2, C2, M1, B1, C7, E2, F1). Captions: whisper.cpp (small.en) drafts,
// proofread against a second word-timed pass and the on-screen text; times
// are clip-local seconds and beats sit on the word that names the thing.
//
// The 1998 screens were 256-colour paintings of a laparoscopic instrument
// (four glowing "zones", zooms, a magnifying glass, an abdominal cross-section
// with bowel, an arcing close-up with a twitching muscle). They are redrawn
// here as one family of animated SVG scenes (the `lapArt` helpers below,
// also used by ./laparoscopy.js): insulated active electrode, cannula + wall
// anchor, abdominal wall in cross-section, and current drawn with the toolkit
// `flow` helper in the CUT-amber token (stray paths amber, highlights teal).
// No injury is depicted: the stray current ends in a glow, never a burn.
//
// edits: CLIN78 "the power setting is to high" -> "too high" (typo; the
//        narration says "too high").
//        CLIN68 "Almost all of these failures modes" kept as published.

import { diagram, htmlScene, layers, svg as H } from '../../lib/scenes.js';

/* ======================================================================
   lapArt: shared laparoscopic-instrument drawing (960 x 540 viewBox).
   The instrument is drawn in LOCAL units: the electrode tip at (0, 0), the
   shaft running along +x. Local landmarks (used for zones and defects):
     tip 0-34 · shaft 30-L · cannula 210-540 (distal taper at 210)
     wall anchor 300-380 · valve housing 450-530 · handle 600-740
   Zones (local x): 1 [-30,40] · 2 [40,210] · 3 [210,540] · 4 [540,820]
   ====================================================================== */

const r1 = (n) => Math.round(n * 10) / 10;

/** <defs> for every lap scene (gradients, glow filter). */
export function lapDefs() {
  return `
    <linearGradient id="lapg-ins" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a555c"/><stop offset=".28" stop-color="#1c2328"/><stop offset=".7" stop-color="#0b0f12"/><stop offset="1" stop-color="#2a3338"/>
    </linearGradient>
    <linearGradient id="lapg-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eef3f5"/><stop offset=".22" stop-color="#9aa8ae"/><stop offset=".55" stop-color="#5d6a70"/><stop offset=".8" stop-color="#b5c1c6"/><stop offset="1" stop-color="#47535a"/>
    </linearGradient>
    <linearGradient id="lapg-plastic" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f4f7f8" stop-opacity=".55"/><stop offset=".35" stop-color="#cfd9dc" stop-opacity=".22"/><stop offset=".75" stop-color="#cfd9dc" stop-opacity=".16"/><stop offset="1" stop-color="#f4f7f8" stop-opacity=".45"/>
    </linearGradient>
    <linearGradient id="lapg-core" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe9b0"/><stop offset=".5" stop-color="#c99a4a"/><stop offset="1" stop-color="#7a5a22"/>
    </linearGradient>
    <radialGradient id="lapg-zone" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#63d8c6" stop-opacity=".30"/><stop offset=".65" stop-color="#2fc0ab" stop-opacity=".12"/><stop offset="1" stop-color="#2fc0ab" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lapg-tipglow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff4cf" stop-opacity=".95"/><stop offset=".35" stop-color="#f5b83a" stop-opacity=".55"/><stop offset="1" stop-color="#f5b83a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lapg-hot" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff8e0"/><stop offset=".3" stop-color="#ffd36b" stop-opacity=".85"/><stop offset="1" stop-color="#f5b83a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lapg-cavity" cx="45%" cy="70%" r="75%">
      <stop offset="0" stop-color="#1a1416"/><stop offset="1" stop-color="#090b0d"/>
    </radialGradient>
    <linearGradient id="lapg-vfade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".18" stop-color="#fff"/><stop offset=".82" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <mask id="lapm-vfade" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#lapg-vfade)"/></mask>
    <linearGradient id="lapg-muscle" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d98a8a"/><stop offset=".5" stop-color="#b05a5e"/><stop offset="1" stop-color="#6e3036"/>
    </linearGradient>`;
}

/** The instrument in local units. Options:
 *  cannula: 'metal' | 'plastic' | 'none'   · L: shaft length (default 740)
 *  defect: local x of an insulation defect (null = none)
 *  cut: [x0, x1] cutaway window showing the conductor (null = none)
 *  flow: cue name(s) for current along the electrode ('' = always, null = no flow)
 *  cable: draw the active cable (default true) · handle (default true)
 *  peel: local x where the insulation pulls away (CLIN73 cause 3) */
export function instrument(o = {}) {
  const { cannula = 'metal', L = 740, defect = null, cut = null, flow = '', cable = true, handle = true, peel = null } = o;
  const p = [];
  // active cable (behind the handle)
  const cab = 'M736 0 C784 0 806 -40 846 -74 S 920 -132 990 -150';
  if (cable) p.push(`<path class="lap-cable" d="${cab}"/>`);
  // tip (the only bare metal meant to touch tissue)
  p.push('<path class="lap-tip" d="M36 -3 H14 C5 -3 1 3 3 9 L8 15"/>');
  // insulated shaft
  p.push(`<rect class="lap-shaft" x="30" y="-9" width="${L - 30}" height="18" rx="9"/>`);
  p.push(`<rect class="lap-shaft-hi" x="40" y="-6.5" width="${L - 60}" height="3.2" rx="1.6"/>`);
  if (cut) {
    const [a, b] = cut;
    p.push(`<g class="lap-cutaway"><rect class="lap-cut-bg" x="${a}" y="-9" width="${b - a}" height="18"/>`
      + `<rect class="lap-corerod" x="${a - 4}" y="-4" width="${b - a + 8}" height="8" rx="2"/>`
      + `<rect class="lap-shaft" x="${a}" y="-9" width="${b - a}" height="4.2"/><rect class="lap-shaft" x="${a}" y="4.8" width="${b - a}" height="4.2"/>`
      + `<ellipse class="lap-cut-end" cx="${a}" cy="0" rx="3" ry="9"/><ellipse class="lap-cut-end" cx="${b}" cy="0" rx="3" ry="9"/></g>`);
  }
  if (peel != null) {
    p.push(`<g class="lap-peel"><rect class="lap-corerod" x="${peel - 6}" y="-4" width="40" height="8" rx="2"/>`
      + `<path class="lap-shaft" d="M${peel} -9 L${peel + 34} -9 L${peel + 30} -24 L${peel - 8} -20 Z"/></g>`);
  }
  if (defect != null) {
    p.push(`<g class="lap-defect"><path class="lap-defect__gap" d="M${defect - 5} -9 L${defect - 1} -3 L${defect + 3} -9 Z"/>`
      + `<rect class="lap-corerod" x="${defect - 3.5}" y="-6" width="7" height="3" rx="1"/></g>`);
  }
  // cannula with wall anchor and valve housing
  if (cannula !== 'none') {
    const kind = cannula === 'plastic' ? 'plastic' : 'metal';
    p.push(`<g class="lap-cannula lap-cannula--${kind}">`
      + '<path class="lap-cannula__body" d="M210 -11 L238 -17 H540 V17 H238 L210 11 Z"/>'
      + '<path class="lap-cannula__lip" d="M240 -14 H536"/>'
      + `<rect class="lap-anchor" x="300" y="-26" width="80" height="52" rx="7"/>`
      + `<path class="lap-anchor__threads" d="${Array.from({ length: 9 }, (_, i) => `M${306 + i * 8.5} -24 L${302 + i * 8.5} 24`).join(' ')}"/>`
      + '<rect class="lap-housing" x="450" y="-31" width="84" height="62" rx="11"/>'
      + '<rect class="lap-housing" x="480" y="-53" width="18" height="24" rx="4"/>'
      + '<path class="lap-stopcock" d="M489 -53 L514 -66"/>'
      + '<rect class="lap-seal" x="532" y="-21" width="11" height="42" rx="3"/>'
      + '</g>');
  }
  // handle (zone 4)
  if (handle) {
    p.push('<g class="lap-handle">'
      + '<rect class="lap-knob" x="606" y="-19" width="24" height="38" rx="7"/>'
      + '<path class="lap-grip" d="M640 -14 H722 Q738 -14 738 0 Q738 14 722 14 H640 Z"/>'
      + '<path class="lap-ring" d="M688 14 L698 56"/><circle class="lap-ring" cx="700" cy="74" r="17"/>'
      + '<path class="lap-ring" d="M716 12 L752 46"/><circle class="lap-ring" cx="766" cy="60" r="17"/>'
      + '</g>');
  }
  // current: ESU (off to the right) -> cable -> conductor -> tip
  if (flow != null) {
    const d = `${cable ? 'M990 -150 S 886 -108 846 -74 C 806 -40 784 0 736 0' : `M${L} 0`} H22 L6 12`;
    p.push(H.flow(d, { color: 'var(--cut)', speed: 1.4, cls: 'lap-current', at: flow || undefined }));
  }
  return p.join('');
}

/** A glowing ellipse + label for one zone (global coords). */
const zoneMark = (n, cx, cy, rx, ry, ly, o = {}) =>
  `<g class="lap-zone lap-zone--${n}"${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}>`
  + `<ellipse class="lap-zone__glow" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`
  + `<ellipse class="lap-zone__ring" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`
  + `<text class="lap-zone__label" x="${cx}" y="${ly}" text-anchor="middle">Zone ${n}</text></g>`;

/** Abdominal wall as a vertical cross-section band (outside = right). */
function wallV(x, y0, y1, o = {}) {
  const w = o.w || 74;
  return `<g class="lap-wall lap-wall--v"${o.at ? ` data-at="${o.at}"` : ''}><g mask="url(#lapm-vfade)">`
    + `<rect class="lap-wall__peri" x="${x}" y="${y0}" width="4" height="${y1 - y0}"/>`
    + `<rect class="lap-wall__muscle" x="${x + 4}" y="${y0}" width="${w * 0.46}" height="${y1 - y0}"/>`
    + `<rect class="lap-wall__fat" x="${r1(x + 4 + w * 0.46)}" y="${y0}" width="${r1(w * 0.4)}" height="${y1 - y0}"/>`
    + `<rect class="lap-wall__skin" x="${r1(x + 4 + w * 0.86)}" y="${y0}" width="${r1(w * 0.14)}" height="${y1 - y0}"/>`
    + '</g>'
    + (o.label ? `<text class="lap-small lap-wall__label" x="${x + w / 2}" y="${y1 + 18}" text-anchor="middle">${o.label}</text>` : '')
    + '</g>';
}

/** Abdominal wall as a curved horizontal band (insufflated dome); outside = up.
 *  y = edge height at the stage sides; the dome rises `rise` in the middle. */
function wallH(y = 262, rise = 30) {
  const band = (off, w, cls) => `<path class="${cls}" d="M-20 ${y + off} Q480 ${y + off - rise * 2} 980 ${y + off}" style="stroke-width:${w}"/>`;
  return '<g class="lap-wall lap-wall--h">'
    + band(3, 7, 'lap-wall__skinS') + band(17, 22, 'lap-wall__fatS') + band(42, 28, 'lap-wall__muscleS') + band(57, 3, 'lap-wall__periS')
    + '</g>';
}

/** Bowel (schematic, muted): a looping tube along the floor of the cavity.
 *  Returns { svg, hot: [x, y] } where hot = the top of the loop nearest the instrument. */
function bowel() {
  const d = 'M292 478 C318 404 392 382 438 418 S514 486 566 444 S648 380 700 420 S788 484 842 434 S922 392 990 420';
  return {
    svg: `<g class="lap-bowel"><path class="lap-bowel__wall" d="${d}"/><path class="lap-bowel__lumen" d="${d}"/><path class="lap-bowel__hi" d="${d}"/></g>`,
    hot: [368, 384],
  };
}

/** Global position of local point (lx, ly) under translate(tx,ty) rotate(a) scale(s). */
function place(tx, ty, a, s) {
  const c = Math.cos((a * Math.PI) / 180), si = Math.sin((a * Math.PI) / 180);
  return { tf: `translate(${tx} ${ty}) rotate(${a}) scale(${s})`, at: (lx, ly = 0) => [r1(tx + s * (lx * c - ly * si)), r1(ty + s * (lx * si + ly * c))] };
}

/** Spark: a jagged amber arc between two points (global). */
function spark(x1, y1, x2, y2, o = {}) {
  const n = 5, pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, j = i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * (o.j || 6);
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    pts.push(`${r1(x1 + dx * t - (dy / L) * j)},${r1(y1 + dy * t + (dx / L) * j)}`);
  }
  return `<g class="lap-spark"${o.at ? ` data-at="${o.at}"` : ''}><circle class="lap-spark__glow" cx="${r1((x1 + x2) / 2)}" cy="${r1((y1 + y2) / 2)}" r="${o.r || 22}"/><polyline points="${pts.join(' ')}"/></g>`;
}

/** Numbered marker badge (global). */
const badge = (x, y, n, o = {}) => `<g class="lap-badge"${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}><circle class="lap-badge__ring" cx="${x}" cy="${y}" r="${o.ring || 34}"/><circle class="lap-badge__dot" cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;

/** Horizontal four-zone instrument (CLIN69-CLIN79 base drawing).
 *  zones: { at, hl } per zone (keys 1-4) · show: extra global markup. */
function zonesScene(o = {}) {
  const P = place(90, 300, 0, 1);
  const z = o.zones || {};
  const inst = instrument({ cannula: o.cannula || 'metal', defect: o.defect ?? null, cut: o.cut || null, flow: o.flow ?? '' });
  const marks = zoneMark(1, 92, 300, 50, 50, 232, z[1] || {})
    + zoneMark(2, 216, 300, 92, 74, 210, z[2] || {})
    + zoneMark(3, 466, 300, 176, 112, 172, z[3] || {})
    + zoneMark(4, 772, 300, 150, 92, 192, z[4] || {});
  return diagram({
    defs: lapDefs(),
    draw: () => `<g class="lap-scene">${wallV(392, 176, 430, { label: o.wallLabel === false ? '' : 'abdominal wall' })}${marks}`
      + `<circle class="lap-tipglow" cx="92" cy="303" r="40"/>`
      + `<g transform="${P.tf}">${inst}</g>${(o.extra || (() => ''))(P)}</g>`,
  });
}

/** Diagonal instrument through the abdominal wall into the cavity (cross-section). */
function sectionScene(o = {}) {
  const P = place(270, 410, -33, 0.8);
  const bw = bowel();
  const inst = instrument({ cannula: o.cannula || 'metal', defect: o.defect ?? null, peel: o.peel ?? null, flow: o.flow ?? '' });
  return diagram({
    defs: lapDefs(),
    draw: () => `<g class="lap-scene">`
      + '<path class="lap-cavity" d="M-20 320 Q480 260 980 320 V560 H-20 Z"/>'
      + '<path class="lap-target" d="M120 520 C120 470 170 432 224 436 C262 440 280 470 270 500 C262 530 200 548 150 548 Z"/>'
      + `${o.bowel === false ? '' : bw.svg}`
      + wallH(262, 30)
      + `<text class="lap-small lap-wall__label" x="905" y="222" text-anchor="end">abdominal wall</text>`
      + `<g transform="${P.tf}">${inst}</g>`
      + `${(o.extra || (() => ''))(P, bw.hot)}</g>`,
  });
}

/** Horizontal close-up of zone 3 (cannula through the wall), scale 1.7. */
function zone3Scene(o = {}) {
  const P = place(-98, 300, 0, 1.7);
  const inst = instrument({ cannula: o.cannula || 'metal', defect: o.defect ?? 250, flow: o.flow ?? '', cable: false, handle: false });
  return diagram({
    defs: lapDefs(),
    draw: () => `<g class="lap-scene">${wallV(410, 118, 470, { w: 140, label: '' })}`
      + `<text class="lap-small lap-wall__label" x="480" y="108" text-anchor="middle">abdominal wall</text>`
      + `<g transform="${P.tf}">${inst}</g>${(o.extra || (() => ''))(P)}</g>`,
  });
}

export const lapArt = { lapDefs, instrument, zoneMark, wallV, wallH, bowel, place, spark, badge, zonesScene, sectionScene, zone3Scene };

/* ======================================================================
   Three failure-mode cards (CLIN68): small glyph + original title.
   ====================================================================== */
function modesScene() {
  const glyph = {
    // 1. insulation failure: a break in the insulation, current escapes to tissue
    ins: `<svg viewBox="0 0 240 130" aria-hidden="true"><defs>${lapDefs()}</defs>
      <path class="lap-tissue-mini" d="M20 128 C40 98 110 92 150 104 C190 116 214 124 228 130 Z"/>
      <g transform="translate(12 52) rotate(-8)"><rect class="lap-shaft" x="0" y="-9" width="230" height="18" rx="9"/>
      <path class="lap-defect__gap" d="M112 9 L118 2 L124 9 Z"/></g>
      ${H.flow('M240 22 L132 36 L120 60', { color: 'var(--cut)', speed: 1.2 })}
      ${H.flow('M126 64 L134 98', { color: 'var(--cut)', speed: 0.6, cls: 'lap-stray' })}
      <circle class="lap-hot" cx="136" cy="102" r="12"/></svg>`,
    // 2. direct coupling: the active electrode touches another conductor
    dir: `<svg viewBox="0 0 240 130" aria-hidden="true"><defs>${lapDefs()}</defs>
      <g transform="translate(232 20) rotate(150)"><rect class="lap-shaft" x="0" y="-9" width="170" height="18" rx="9"/><path class="lap-tip" d="M172 -3 H186"/></g>
      <g transform="translate(6 116) rotate(-28)"><rect class="lap-scope" x="0" y="-11" width="190" height="22" rx="11"/></g>
      ${H.flow('M232 20 L84 106', { color: 'var(--cut)', speed: 1.2 })}
      ${H.flow('M92 90 L24 118', { color: 'var(--cut)', speed: 0.8, cls: 'lap-stray' })}
      <circle class="lap-hot" cx="88" cy="94" r="10"/></svg>`,
    // 3. capacitive coupling: current induced through an insulator into another conductor
    cap: `<svg viewBox="0 0 240 130" aria-hidden="true"><defs>${lapDefs()}</defs>
      <rect class="lap-cannula-mini" x="10" y="44" width="220" height="42" rx="8"/>
      <rect class="lap-shaft" x="0" y="56" width="240" height="18" rx="9"/>
      ${H.flow('M240 65 H0', { color: 'var(--cut)', speed: 1.2 })}
      ${[40, 80, 120, 160, 200].map((x) => `<path class="lap-field" d="M${x} 54 V30 M${x} 76 V100"/>`).join('')}
      </svg>`,
  };
  const card = (n, key, title, at) => `<figure class="lap-mode" data-at="${at}"><div class="lap-mode__art">${glyph[key]}</div><figcaption><span class="lap-mode__n">${n}</span>${title}</figcaption></figure>`;
  return htmlScene(`<div class="lap-modes">${card(1, 'ins', 'Insulation Failure', 'm1 mono')}${card(2, 'dir', 'Direct Coupling', 'm2 mono')}${card(3, 'cap', 'Capacitive Coupling', 'm3 mono')}</div>`);
}

/* ======================================================================
   Clips (hash, 1998 member duration). Captions proofread; beats on words.
   ====================================================================== */
const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });

const clips = {
  lap4: c('0cc0eb2ab58d4184.wav', 24.788, 'CLIN68', 'lap4', [
    [0.1, 3.2, 'The hazards associated with laparoscopic electrosurgery'],
    [3.2, 6.3, 'can be categorized in three failure modes:'],
    [6.3, 11.2, 'insulation failure, direct coupling, and capacitive coupling.'],
    [11.3, 16.1, 'Almost all of these failure modes occur during monopolar procedures.'],
    [16.2, 19.5, 'Bipolar procedures, though not risk-free,'],
    [19.5, 24.7, 'greatly lessen the occurrence of patient injury and are recommended whenever possible.'],
  ], [[6.4, 'm1'], [8.2, 'm2'], [9.7, 'm3'], [11.4, 'mono']]),
  lap5: c('60743a3e89f0333d.wav', 10.031, 'CLIN69', 'lap5', [
    [0.05, 4.4, 'We can picture the laparoscopic instrument as divided into four zones,'],
    [4.45, 7.0, 'numbered from the distal to the proximal end'],
    [7.0, 9.95, 'of the inserted active electrode, as shown.'],
  ], [[3.3, 'z1'], [4.5, 'z2'], [5.3, 'z3'], [6.1, 'z4'], [9.2, 'all']]),
  lap6: c('3e3b66f3f5a1ed00.wav', 15.555, 'CLIN70', 'Lap6', [
    [0.15, 3.0, 'Insulation failure is one hazard which can exist'],
    [3.0, 7.9, 'in any of zones two, three, or four of the laparoscopic instrument.'],
    [8.9, 14.9, 'Insulation is the protective, non-conductive coating surrounding live wires and electrodes.'],
  ], [[3.95, 'z2', 4.8], [4.8, 'z3', 5.45], [5.45, 'z4', 6.6], [6.6, 'z234', 8.8], [9.0, 'ins'], [14.0, 'elec']]),
  lap6b: c('3c844dd0dfcbfeee.wav', 6.316, 'CLIN71', 'Lap6b', [
    [0.4, 5.9, 'These insulation defects can be so small that they are unseen on routine examination.'],
  ], [[1.3, 'defect'], [3.9, 'tiny']]),
  lap6c: c('f410d77a5ec26b30.wav', 14.525, 'CLIN72', 'lap6c', [
    [0.3, 4.9, 'Current can therefore unintentionally pass from the exposed conductor through to tissue.'],
    [5.0, 9.0, 'Since the size of the defects are small, the resulting current that escapes'],
    [9.0, 14.2, 'will be of high density and therefore the possibility of injury can be significant.'],
  ], [[0.3, 'flow'], [2.1, 'leak'], [9.6, 'dense']]),
  lap7: c('8bb9769c74add381.wav', 23.708, 'CLIN73', 'lap7', [
    [0.2, 4.9, 'The reasons for insulation failure are many and are dependent on the zone where the failure occurs.'],
    [5.5, 11.4, 'The most preventable of these failures are those due to improper insertion of the electrode into the cannula.'],
    [11.5, 16.4, 'Care must be taken not to use electrodes in cannulae which can scrape or dent.'],
    [16.5, 20.0, 'Other insulation failures may occur due to poor construction,'],
    [20.0, 23.6, 'which may cause the insulation to pull away from the underlying electrode.'],
  ], [[8.4, 'c1'], [13.1, 'c2'], [18.9, 'c3']]),
  lap10: c('808170a8d4ba4069.wav', 23.046, 'CLIN75', 'lap10', [
    [0.25, 4.9, 'Breaks in Zone 3 are less serious and rarely result in significant injury.'],
    [5.0, 9.9, 'A plastic cannula insulates tissue from current caused by a Zone 3 failure,'],
    [10.0, 14.9, 'creating the possibility that a burn will occur elsewhere along the instrument.'],
    [15.0, 19.9, 'A metal cannula safely disperses current over its large contact area,'],
    [20.0, 23.0, 'greatly reducing the risk of a burn.'],
  ], [[0.25, 'leak'], [5.2, 'plastic', 15.0], [12.9, 'else', 15.0], [15.2, 'metal'], [17.5, 'disperse']]),
  lap10b: c('4a938488062797c3.wav', 7.941, 'CLIN76', 'lap10b', [
    [0.2, 3.5, 'Using a metal cannula, however, can result in some sparking'],
    [3.6, 7.8, 'between the active electrode and the cannula if there is an insulation defect.'],
  ], [[0.4, 'metal'], [3.0, 'spark']]),
  lap10c: c('2311703f61d58ad0.wav', 10.008, 'CLIN77', 'Lap10c', [
    [0.35, 4.6, 'Often, this spark generation results in some low frequency current.'],
    [5.2, 9.9, 'Recall that low frequency current causes neuromuscular stimulation, as shown.'],
  ], [[0.8, 'spark'], [7.3, 'stim']]),
  lap10b2: c('b75285500184e4c2.wav', 14.481, 'CLIN78', 'lap10b', [
    [0.3, 4.3, 'Therefore, if any muscle stimulation is observed during a laparoscopic procedure'],
    [4.3, 10.9, 'employing a metal cannula, this may indicate insulation failure in Zone 3.'],
    [10.95, 14.3, 'It may also indicate that the power setting is too high.'],
  ], [[5.75, 'metal'], [8.7, 'z3'], [12.3, 'power']]),
  lap11: c('1e1215118df23587.wav', 10.205, 'CLIN79', 'lap11', [
    [0.0, 4.95, 'Insulation failure in Zone 4 is not common and poses very little risk to the patient.'],
    [5.0, 10.1, 'Most defects at this location can also be observed by the surgical staff.'],
  ], [[1.5, 'z4'], [5.0, 'seen']]),
};

/* Glossary: verbatim 1998 TERMS definitions (codes = TERMS frame labels).
   Encoding fixes: Mac Roman "ë...í" -> ‘...’. */
const glossary = {
  laparoscopy: { code: 'L1' },
  insulation: { code: 'I4' },
  direct: { code: 'D2' },
  capacitive: { code: 'C2' },
  monopolar: { code: 'M1' },
  bipolar: { code: 'B1' },
  current: { code: 'C7' },
  electrode: { code: 'E2' },
  frequency: { code: 'F1' },
};

/* ======================================================================
   Scenes per step
   ====================================================================== */

// CLIN69: the four zones appear distal -> proximal.
const zonesIntro = () => zonesScene({
  zones: { 1: { at: 'z1', hl: 'z1' }, 2: { at: 'z2', hl: 'z2' }, 3: { at: 'z3', hl: 'z3' }, 4: { at: 'z4', hl: 'z4' } },
});

// CLIN70: zones 2, 3, 4 light in turn; then a cutaway: insulation around the electrode.
const zonesInsulation = () => zonesScene({
  cut: [128, 196],
  zones: { 1: {}, 2: { hl: 'z2 z234' }, 3: { hl: 'z3 z234' }, 4: { hl: 'z4 z234' } },
  extra: (P) => {
    const [ix, iy] = P.at(160, -9), [ex, ey] = P.at(162, 0);
    const [sx, sy] = P.at(470, 9);
    return `<g class="lap-callout" data-at="ins"><path d="M${sx} ${sy + 4} V${sy + 92} H${sx + 40}"/><circle cx="${sx}" cy="${sy + 2}" r="5"/><text x="${sx + 48}" y="${sy + 100}">insulation</text></g>`
      + `<g class="lap-callout" data-at="ins"><path d="M${ix} ${iy - 2} V${iy - 40}"/><circle cx="${ix}" cy="${iy}" r="5"/></g>`
      + `<g class="lap-callout" data-at="elec"><path d="M${ex} ${ey + 2} V${ey + 96} H${ex - 30}"/><circle cx="${ex}" cy="${ey}" r="5"/><text x="${ex - 38}" y="${ey + 104}" text-anchor="end">electrode</text></g>`;
  },
});

// CLIN71: a magnifying glass over a tiny defect near zone 3/4.
const zonesDefect = () => zonesScene({
  defect: 560,
  zones: { 1: {}, 2: {}, 3: {}, 4: {} },
  extra: (P) => {
    const [dx, dy] = P.at(560, -9);
    const mx = 612, my = 122, R = 76;
    return `<g class="lap-loupe" data-at="defect">`
      + `<path class="lap-loupe__beam" d="M${dx - 4} ${dy} L${mx - R * 0.5} ${my + R * 0.87} M${dx + 4} ${dy} L${mx + R * 0.5} ${my + R * 0.87}"/>`
      + `<clipPath id="lap-loupe-clip"><circle cx="${mx}" cy="${my}" r="${R}"/></clipPath>`
      + `<circle class="lap-loupe__bg" cx="${mx}" cy="${my}" r="${R}"/>`
      + `<g clip-path="url(#lap-loupe-clip)"><g transform="translate(${mx} ${my}) scale(5.2) translate(-560 0)">`
      + `<rect class="lap-shaft" x="520" y="-9" width="80" height="18"/><rect class="lap-shaft-hi" x="520" y="-6.5" width="80" height="3.2"/>`
      + '<path class="lap-defect__gap" d="M555 -9 L559 -3 L563 -9 Z"/><rect class="lap-corerod" x="556.5" y="-6" width="7" height="3" rx="1"/></g></g>'
      + `<path class="lap-loupe__handle" d="M${mx + R * 0.72} ${my - R * 0.72} L${mx + R * 1.2} ${my - R * 1.15}"/><circle class="lap-loupe__rim" cx="${mx}" cy="${my}" r="${R}"/>`
      + `<text class="lap-label" x="${mx + R + 18}" y="${my + 22}">insulation defect</text>`
      + '</g>';
  },
});

// CLIN72: cross-section; current leaks through a zone 2 defect to bowel.
const sectionLeak = () => sectionScene({
  defect: 150, flow: 'flow',
  extra: (P, hot) => {
    const [dx, dy] = P.at(150, 9);
    const [hx, hy] = hot;
    return `<g data-at="leak">${H.flow(`M${dx} ${dy} Q${dx + 4} ${(dy + hy) / 2} ${hx} ${hy}`, { color: 'var(--cut)', speed: 0.5, cls: 'lap-stray' })}`
      + `<circle class="lap-hot" cx="${hx}" cy="${hy}" r="16"/></g>`
      + `<g class="lap-dense" data-at="dense"><circle class="lap-hot lap-hot--big" cx="${hx}" cy="${hy}" r="34"/>`
      + `<path class="lap-converge" d="M${hx - 46} ${hy - 30} L${hx - 14} ${hy - 8} M${hx + 46} ${hy - 30} L${hx + 14} ${hy - 8} M${hx} ${hy - 58} V${hy - 20}"/></g>`
      + `<g class="lap-callout" data-at="leak"><path d="M${dx - 6} ${dy - 14} L${dx - 60} ${dy - 60} H24"/><circle cx="${dx - 3}" cy="${dy - 10}" r="5"/><text x="24" y="${dy - 68}">exposed conductor</text></g>`;
  },
});

// CLIN73: causes — 1 insertion into the cannula, 2 scraped/dented cannula, 3 insulation pulling away.
const sectionCauses = () => sectionScene({
  peel: 96, bowel: true, flow: null,
  extra: (P) => {
    const [ax, ay] = P.at(560, 0), [bx, by] = P.at(300, -17), [cx, cy] = P.at(112, -14);
    return badge(ax, ay, 1, { hl: 'c1', at: 'c1 c2 c3' }) + badge(bx, by, 2, { hl: 'c2', at: 'c2 c3' }) + badge(cx, cy, 3, { hl: 'c3', at: 'c3' })
      + `<g data-at="c2"><path class="lap-dent" d="${(() => { const [x0, y0] = P.at(268, -17), [x1, y1] = P.at(284, -12), [x2, y2] = P.at(298, -17); return `M${x0} ${y0} L${x1} ${y1} L${x2} ${y2}`; })()}"/></g>`;
  },
});

// CLIN75: zone 3 close-up: plastic cannula (current cannot leave; may burn elsewhere) vs metal (disperses).
const zone3Compare = () => {
  const plastic = zone3Scene({
    cannula: 'plastic',
    extra: (P) => {
      const [dx, dy] = P.at(250, -9), [wx, wy] = P.at(250, -17);
      const [ex, ey] = P.at(214, 0), [fx, fy] = P.at(120, 0);
      return `<g data-at="leak">${H.flow(`M${dx} ${dy} L${wx} ${wy + 2}`, { color: 'var(--cut)', speed: 0.4, cls: 'lap-stray' })}<circle class="lap-block" cx="${wx}" cy="${wy - 2}" r="10"/></g>`
        + `<g data-at="else"><path class="lap-else" d="M${ex} ${ey + 22} Q${(ex + fx) / 2} ${ey + 54} ${fx} ${fy + 26}"/><circle class="lap-hot" cx="${fx}" cy="${fy + 18}" r="22"/></g>`
        + `<text class="lap-label lap-label--em" x="${P.at(380, 0)[0]}" y="${P.at(380, 0)[1] + 82}" text-anchor="middle" data-at="plastic">plastic cannula</text>`;
    },
  });
  const metal = zone3Scene({
    cannula: 'metal',
    extra: (P) => {
      const [dx, dy] = P.at(250, -9), [wx, wy] = P.at(250, -17);
      const rays = [292, 310, 328, 346, 364, 382].flatMap((x) => {
        const [px, py] = P.at(x, -26), [qx, qy] = P.at(x, 26), sp = (x - 337) * 1.1;
        return [`M${px} ${py} L${r1(px + sp)} ${py - 96}`, `M${qx} ${qy} L${r1(qx + sp)} ${qy + 96}`];
      });
      return `<g data-at="metal">${H.flow(`M${dx} ${dy} L${wx} ${wy + 2}`, { color: 'var(--cut)', speed: 0.4, cls: 'lap-stray' })}</g>`
        + `<g class="lap-disperse" data-at="disperse">${rays.map((d) => H.flow(d, { color: 'var(--cut)', speed: 1.5, cls: 'lap-disp' })).join('')}</g>`
        + `<text class="lap-label lap-label--em" x="${P.at(380, 0)[0]}" y="${P.at(380, 0)[1] + 82}" text-anchor="middle">metal cannula</text>`;
    },
  });
  // Plastic until "A metal cannula..." (beat 'metal'), then metal.
  return layers(
    { kind: 'swap', parts: [plastic], mount(el, api) { el.classList.add('lap-swap', 'lap-swap--plastic'); plastic.mount(el, api); } },
    { kind: 'swap', parts: [metal], mount(el, api) { el.classList.add('lap-swap', 'lap-swap--metal'); metal.mount(el, api); } },
  );
};

// CLIN76: metal cannula, sparking at the defect.
const zone3Spark = () => zone3Scene({
  cannula: 'metal',
  extra: (P) => {
    const [x1, y1] = P.at(249, -4), [x2, y2] = P.at(253, -17);
    return spark(x1, y1, x2 - 2, y2 + 1, { at: 'spark', r: 40, j: 5 })
      + `<text class="lap-label lap-label--em" x="${P.at(380, 0)[0]}" y="${P.at(380, 0)[1] + 82}" text-anchor="middle" data-at="metal">metal cannula</text>`;
  },
});

// CLIN77: arcing close-up and a striated muscle that twitches.
const arcMuscle = () => diagram({
  defs: lapDefs(),
  draw: () => {
    const P = place(-30, 262, -8, 2.2);
    const fibres = Array.from({ length: 9 }, (_, i) => `M-226 ${-34 + i * 8.5} Q0 ${-50 + i * 12.5} 226 ${-34 + i * 8.5}`).join(' ');
    const [ax, ay] = P.at(200, -5), [bx, by] = P.at(201, -16);
    return '<g class="lap-scene">'
      + `<g transform="${P.tf}"><path class="lap-cannula__body lap-cannula--metal-fill" d="M-20 -31 H480 V-15 H-20 Z"/>`
      + '<rect class="lap-shaft" x="-20" y="-9" width="500" height="18" rx="9"/><rect class="lap-shaft-hi" x="-20" y="-6.5" width="500" height="3.2"/>'
      + '<path class="lap-defect__gap" d="M195 -9 L200 -2 L205 -9 Z"/><rect class="lap-corerod" x="196" y="-6" width="8" height="3" rx="1"/></g>'
      + spark(ax, ay, bx, by, { at: 'spark', r: 40, j: 6 })
      + '<g transform="translate(350 392) rotate(-6)"><g class="lap-muscle">'
      + '<clipPath id="lap-muscle-clip"><path d="M-230 0 C-140 -66 140 -66 230 0 C140 66 -140 66 -230 0 Z"/></clipPath>'
      + '<path class="lap-muscle__body" d="M-230 0 C-140 -66 140 -66 230 0 C140 66 -140 66 -230 0 Z"/>'
      + `<path class="lap-muscle__fibres" clip-path="url(#lap-muscle-clip)" d="${fibres}"/>`
      + '<path class="lap-muscle__tendon" d="M-230 0 L-256 3 M230 0 L256 -3"/></g></g>'
      + '<text class="lap-label lap-label--em" x="940" y="380" text-anchor="end" data-at="stim"><tspan x="940">Causes neuromuscular</tspan><tspan x="940" dy="36">stimulation</tspan></text>'
      + '</g>';
  },
});

// CLIN78 / CLIN79: zone diagrams with one zone emphasised and a defect.
const zone3Recap = () => zonesScene({
  defect: 270,
  zones: { 1: {}, 2: {}, 3: { hl: 'z3' }, 4: {} },
  extra: (P) => { const [x1, y1] = P.at(270, -6), [x2, y2] = P.at(272, -16); return spark(x1, y1, x2, y2, { at: 'z3', r: 20, j: 3 }); },
});
const zone4Recap = () => zonesScene({
  defect: 640,
  zones: { 1: {}, 2: {}, 3: {}, 4: { hl: 'z4' } },
  extra: (P) => {
    const [x, y] = P.at(640, -9);
    return `<g class="lap-seen" data-at="seen"><circle class="lap-badge__ring" cx="${x}" cy="${y}" r="26"/>`
      + `<path class="lap-eye" d="M${x - 26} ${y - 66} Q${x} ${y - 88} ${x + 26} ${y - 66} Q${x} ${y - 44} ${x - 26} ${y - 66} Z"/><circle class="lap-eye__iris" cx="${x}" cy="${y - 66}" r="7"/>`
      + `<path class="lap-seen__ray" d="M${x} ${y - 52} V${y - 30}"/></g>`;
  },
});

/* ======================================================================
   Steps (1998 NEXT order CLIN68 -> CLIN80)
   ====================================================================== */
const steps = [
  {
    id: 'modes', movie: 'CLIN68', title: 'Three failure modes',
    heading: 'The three failure modes of laparoscopic electrosurgery',
    clips: ['lap4'],
    scene: modesScene(),
    slide: [
      { text: '1. [[Insulation Failure|insulation]]', at: 'm1' },
      { text: '2. [[Direct Coupling|direct]]', at: 'm2' },
      { text: '3. [[Capacitive Coupling|capacitive]]', at: 'm3' },
      { text: 'Almost all of these failures modes occur during [[monopolar|monopolar]] procedures; [[bipolar|bipolar]] procedures, though not risk-free, greatly lessen the occurrence of patient injury and are recommended whenever possible.', at: 'mono' },
    ],
    alt: 'Three illustrated cards appear in turn: 1, insulation failure, current escaping through a break in the electrode insulation; 2, direct coupling, the active electrode touching another metal instrument; 3, capacitive coupling, current induced through an insulating cannula.',
  },
  {
    id: 'zones', movie: 'CLIN69', title: 'Four zones of the instrument',
    heading: 'Four Zones of the Laparoscopic Instrument',
    clips: ['lap5'],
    scene: zonesIntro(),
    slide: [
      { text: 'These four zones of the laparoscopic instrument are potential areas for injury to the patient and surgeon.', at: 'all' },
      { text: 'Zone 1: The only area of intended [[current|current]] delivery', at: 'z1' },
      { text: 'Zone 2: area of [[electrode|electrode]] insulation', at: 'z2' },
      { text: 'Zone 3: area of the cannula and wall anchor', at: 'z3' },
      { text: 'Zone 4: area external to the abdominal wall', at: 'z4' },
    ],
    alt: 'A laparoscopic instrument drawn horizontally: the active electrode tip at the left, the insulated shaft, the cannula with its wall anchor passing through the abdominal wall, and the handle and cable outside. Four glowing zones appear from the tip (zone 1) to the handle (zone 4).',
  },
  {
    id: 'mode1', movie: 'CLIN70', title: 'Failure mode 1: insulation failure',
    heading: 'Failure Mode 1: Insulation Failure',
    clips: ['lap6'],
    scene: zonesInsulation(),
    slide: [
      { text: 'Failure Mode 1: [[Insulation Failure|insulation]]' },
    ],
    alt: 'The four-zone instrument. Zones 2, 3 and 4 light up in turn. A cutaway of the shaft shows the insulation, labelled, surrounding the metal electrode, labelled.',
  },
  {
    id: 'defects', movie: 'CLIN71', title: 'Unseen insulation defects',
    heading: 'Failure Mode 1: Insulation Failure',
    clips: ['lap6b'],
    scene: zonesDefect(),
    slide: [{ text: 'Failure Mode 1: [[Insulation Failure|insulation]]' }],
    alt: 'A magnifying glass over the instrument shaft reveals a tiny insulation defect, labelled, through which the metal conductor shows.',
  },
  {
    id: 'escape', movie: 'CLIN72', title: 'Current escapes to tissue',
    heading: 'Insulation Failure',
    clips: ['lap6c'],
    scene: sectionLeak(),
    slide: [{ text: '[[Insulation Failure|insulation]]' }],
    alt: 'Cross-section of the abdomen: the instrument passes through a cannula in the abdominal wall into the cavity. Current flows down the electrode; at a small break in the insulation it jumps to an adjacent loop of bowel, where it is concentrated into a small bright spot of high current density.',
  },
  {
    id: 'causes', movie: 'CLIN73', title: 'Causes of insulation failure',
    heading: 'Causes of insulation failure:',
    clips: ['lap7'],
    scene: sectionCauses(),
    slide: [
      { text: 'Causes of [[insulation failure|insulation]]:' },
      { text: '- improper insertion of the [[electrode|electrode]] into the cannula', at: 'c1' },
      { text: '- cannulae which scrape or dent', at: 'c2' },
      { text: '- poor [[electrode|electrode]] construction', at: 'c3' },
    ],
    alt: 'The instrument in the abdominal cross-section with three numbered markers: 1 where the electrode enters the cannula, 2 a dent in the cannula, 3 a place where the insulation pulls away from the electrode.',
  },
  {
    id: 'or18', movie: 'CLIN74', title: 'Insulation failure in Zone 2 (video)',
    heading: 'Insulation failure in Zone 2',
    video: {
      src: 'OR18.mp4', w: 240, h: 180, dur: 39.3, source: 'OR18.mov',
      captions: [
        [0.6, 4.95, 'Consider the situation where an insulation failure exists in Zone 2.'],
        [5.0, 9.4, 'The desired current path through the electrode to its tip will exist'],
        [9.4, 15.9, 'until the insulation failure comes into contact with highly conductive tissue, such as the bowel.'],
        [16.0, 20.8, 'This tissue provides a path of least resistance at high current density.'],
        [21.0, 26.8, 'The current will therefore take this preferred path rather than flow to the distal end of the active electrode,'],
        [27.6, 30.6, 'resulting in inadvertent cutting or coagulation.'],
        [31.0, 38.2, 'This is one of the most common examples of injury resulting from this failure mode in laparoscopic electrosurgery.'],
      ],
    },
    alt: 'Original 1998 video clip, framed: an insulation failure in zone 2 of a laparoscopic electrode.',
  },
  {
    id: 'zone3', movie: 'CLIN75', title: 'Zone 3: plastic or metal cannula',
    heading: 'Insulation Failure in Zone 3',
    clips: ['lap10'],
    scene: zone3Compare(),
    stageClass: 'lap-z3',
    slide: [{ text: '[[Insulation Failure|insulation]] in Zone 3' }],
    alt: 'Close-up of zone 3: the electrode inside the cannula where it crosses the abdominal wall, with an insulation defect. With a plastic cannula, labelled, the escaping current is held inside and may travel on to burn elsewhere along the instrument. With a metal cannula, labelled, the current spreads over the cannula and out into the wall over a large area.',
  },
  {
    id: 'sparking', movie: 'CLIN76', title: 'Sparking in a metal cannula',
    heading: 'Insulation Failure in Zone 3',
    clips: ['lap10b'],
    scene: zone3Spark(),
    slide: [{ text: '[[Insulation Failure|insulation]] in Zone 3' }],
    alt: 'Close-up of zone 3 with a metal cannula, labelled: a spark jumps across the insulation defect between the active electrode and the cannula wall.',
  },
  {
    id: 'arcing', movie: 'CLIN77', title: 'Arcing and muscle stimulation',
    heading: 'Metal-to-metal arcing produces low frequency current',
    clips: ['lap10c'],
    scene: arcMuscle(),
    slide: [
      { text: 'Metal-to-metal arcing produces some low [[frequency|frequency]] [[current|current]] due to the arc effects which causes neuromuscular stimulation.' },
    ],
    alt: 'Close-up: a spark arcs from the electrode through the insulation defect to the metal cannula. Below, a striated muscle twitches: causes neuromuscular stimulation.',
  },
  {
    id: 'indicate', movie: 'CLIN78', title: 'Muscle stimulation as a sign',
    heading: 'Insulation Failure in Zone 3',
    clips: ['lap10b2'],
    scene: zone3Recap(),
    slide: [
      { text: 'Therefore, if any muscle stimulation is observed during a laparoscopic procedure employing a metal cannula, this may indicate [[insulation failure|insulation]] in Zone 3. It may also indicate that the power setting is too high.' },
    ],
    alt: 'The four-zone instrument with zone 3 highlighted and a spark at an insulation defect inside the cannula.',
  },
  {
    id: 'zone4', movie: 'CLIN79', title: 'Insulation failure in Zone 4',
    heading: 'Insulation Failure in Zone 4',
    clips: ['lap11'],
    scene: zone4Recap(),
    slide: [
      { text: '[[Insulation Failure|insulation]] in Zone 4' },
      { text: 'Most defects at this location can be observed by the surgical staff.', at: 'seen' },
    ],
    alt: 'The four-zone instrument with zone 4, outside the abdominal wall, highlighted; an insulation defect there is marked as visible to the surgical staff.',
  },
  {
    id: 'or19', movie: 'CLIN80', title: 'Surgeon and patient at risk (video)',
    heading: 'Insulation failure: surgeon and patient',
    video: {
      src: 'OR19.mp4', w: 320, h: 240, dur: 16.167, source: 'OR19.mov',
      captions: [
        [0.1, 2.7, 'One notable scenario, which may result in injury,'],
        [2.75, 6.9, 'would be if the surgeon were touching the patient while in contact with the insulation defect.'],
        [7.0, 10.9, 'The current in this case could travel through the surgeon and into the patient.'],
        [11.0, 15.9, 'Both the patient and the surgeon may experience injury in this case.'],
      ],
    },
    alt: 'Original 1998 video clip, framed: current through an insulation defect passing through the surgeon into the patient.',
  },
];

export default {
  id: 'insulation-failure',
  progressId: 'or.lap.insulation',
  cover: 'img/laparoscopy_tray.jpg',
  css: new URL('./insulation-failure.css', import.meta.url).href,
  sourceNote: 'Narration, video and on-screen text from the 1998 disc (CLIN68–CLIN80). Diagrams redrawn from the original screens. Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
