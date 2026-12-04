// "The dispersive electrode": lesson module for #/lesson/dispersive-electrode
// (catalog id or.safe.dispersive). Lesson-module contract: AUTHORING.md.
//
// Source: 1998 Director movies CLIN32-CLIN45, one step per movie in NEXT order
// (CLIN32 sets gdispersive 0 -> 1, CLIN33 -> 2, CLIN34 -> 3, CLIN35 -> 4,
// CLIN45 -> 5 = complete; CLIN45 NEXT -> CLIN46 "Contact quality monitors").
// Narration = the ORIGINAL WAV members (hashes from web/data/CLIN*.json); the
// three VCR movies CLIN41/43/44 play OR22/OR13/OR14 in the archival frame.
//
// Interactions. The only learner interactions in these 14 movies are the
// navigation arrows and the underlined glossary words (texthighlight /
// rollOver handlers). There is NO question, hotspot task, drag or placement
// choice in the Lingo or the score of CLIN32-CLIN45 (checked: modern/lingo/
// CLIN32.ls ... CLIN45.ls); the pad-placement screens (CLIN37, CLIN40) are
// narrated animations. So the glossary links are reproduced exactly:
//   CLIN33 "dispersive electrode(s)" D3, "bipolar" B1
//   CLIN35 "dispersive" D3 + "electrode" E2 (boxed separately in 1998)
//   CLIN36 "dispersive electrode" D3 (x2), "current density" C8
//   CLIN38 "Dispersive Electrode" D3        CLIN39 "electrode" E2, "current" C7
//   CLIN45 "dispersive" D3, "electrode" E2 (x2)
// CLIN42's script lists B1/D3/A1/D3/E2 handlers but its score has no hotspot
// sprites (copied code, never reachable), so its text carries no links.
//
// On-screen text (`slide`) is verbatim from the richtext members; CLIN32,
// CLIN34, CLIN37 and CLIN40 had no text panel (title / animation only), so
// their slides are empty and the stage carries the teaching. Scene labels only
// restate the narration. Captions: whisper.cpp (tools/modern_transcribe.sh and
// a prompt-free word-timed pass), proofread against the panels; they follow
// the audio ("resistance" where the panel says "resistances", "can be much
// higher" where it says "could be").
//
// Scenes are drawn here (SVG, viewBox 960x540) and styled by
// ./dispersive-electrode.css (classes de-*); beats switch states via the
// player's is-<beat> stage classes and data-at / data-hl attributes.
// Original 1998 renders kept as framed figures: CLIN37 placement stills
// (Electr-plcnt1a/1b). Generated image: img/dispersive-electrode_pad.jpg.

import { photo, diagram, layers, custom } from '../../lib/scenes.js';

/* ------------------------------------------------------------------ helpers */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cue = (o = {}) => `${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}`;
/** Scene label: text with a dark halo. o.cls 'de-lab--2' = secondary (hidden on phones). */
const lab = (x, y, text, o = {}) => `<text class="de-lab ${o.cls || ''}" x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}"${cue(o)}>${esc(text)}</text>`;
/** Label with a leader line from (x1,y1) to the label anchor (x2,y2). */
const lead = (x1, y1, x2, y2, text, o = {}) => `<g class="de-lead ${o.cls || ''}"${cue(o)}><path d="M${x1} ${y1} L${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="4"/>${lab(x2 + (o.anchor === 'end' ? -8 : o.anchor === 'middle' ? 0 : 8), y2 + 8, text, { anchor: o.anchor || 'start' })}</g>`;
const flow = (d, o = {}) => `<path class="sc-flow ${o.cls || ''}" d="${d}" style="${o.speed ? `--sc-flow-dur:${o.speed}s;` : ''}${o.color ? `--sc-flow:${o.color};` : ''}"${cue(o)}/>`;

const DEFS = `
  <radialGradient id="de-heat" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".45" stop-color="#f08a3c" stop-opacity=".55"/><stop offset="1" stop-color="#c0392b" stop-opacity="0"/></radialGradient>
  <radialGradient id="de-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#7ff0dc" stop-opacity=".7"/><stop offset="1" stop-color="#2bb3a3" stop-opacity="0"/></radialGradient>
  <linearGradient id="de-tissue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a48"/><stop offset=".5" stop-color="#5a3335"/><stop offset="1" stop-color="#3a2125"/></linearGradient>
  <linearGradient id="de-muscle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e3236"/><stop offset="1" stop-color="#3d1b20"/></linearGradient>
  <linearGradient id="de-foil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d9aa1"/><stop offset=".5" stop-color="#d9e2e6"/><stop offset="1" stop-color="#7f8c93"/></linearGradient>
  <linearGradient id="de-esu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f6d66"/><stop offset="1" stop-color="#0d3c39"/></linearGradient>
  <linearGradient id="de-bodyfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4d55"/><stop offset=".5" stop-color="#2b3a41"/><stop offset="1" stop-color="#1f2b31"/></linearGradient>
  <pattern id="de-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="10" height="10" fill="#c9b27c"/><path d="M0 0 V10" stroke="#a88f57" stroke-width="4"/></pattern>`;

/* ------------------------------------------------------------------ the patient circuit (top view)
   A patient lying on the table seen from above (head left), the ESU top right,
   the active cable to the pencil at the surgical site, the dispersive pad on
   the thigh and the return cable back to the unit. Variants: 'intro'
   (CLIN32), 'site' (CLIN39), 'ecg' (CLIN40, referred-to-ground ECG monitor). */
const BODY = [
  '<ellipse cx="118" cy="330" rx="40" ry="34"/>',
  '<rect x="148" y="314" width="34" height="32" rx="10"/>',
  '<path d="M172 268 C178 250 200 246 226 246 L330 250 C384 254 418 268 440 278 C470 272 500 270 524 276 L524 384 C500 390 470 388 440 382 C418 392 384 406 330 410 L226 414 C200 414 178 410 172 392 Z"/>',
  '<rect x="214" y="214" width="262" height="28" rx="14"/><ellipse cx="488" cy="228" rx="17" ry="12"/>',
  '<rect x="214" y="418" width="262" height="28" rx="14"/><ellipse cx="488" cy="432" rx="17" ry="12"/>',
  '<path d="M512 276 L700 284 C770 289 830 296 882 300 L884 324 C830 327 770 329 700 331 L512 331 Z"/>',
  '<path d="M512 329 L700 329 C770 331 830 334 882 336 L884 360 C830 364 770 370 700 376 L512 386 Z"/>',
  '<ellipse cx="898" cy="312" rx="14" ry="15"/><ellipse cx="898" cy="348" rx="14" ry="15"/>',
].join('');
const PAD = { x: 598, y: 280, w: 90, h: 50 };
const ESU = { x: 728, y: 66, w: 196, h: 112 };

function esuBox() {
  const { x, y, w, h } = ESU;
  return `<g class="de-esu">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="url(#de-esu)" stroke="#5fd3c1" stroke-opacity=".45" stroke-width="2"/>
    <rect x="${x + 16}" y="${y + 18}" width="${w - 32}" height="34" rx="6" fill="#06201d" stroke="#2c8a80" stroke-opacity=".6"/>
    <rect class="de-esu__disp" x="${x + w - 64}" y="${y + 24}" width="40" height="22" rx="3"/>
    <circle cx="${x + 36}" cy="${y + 35}" r="8" fill="#f5b83a"/><circle cx="${x + 64}" cy="${y + 35}" r="8" fill="#4f8dff"/>
    <rect x="${x + 108}" y="${y + h - 30}" width="26" height="14" rx="3" fill="#0a2826" stroke="#9fb2b8" stroke-opacity=".5"/>
    <rect x="${x + 146}" y="${y + h - 30}" width="26" height="14" rx="3" fill="#0a2826" stroke="#9fb2b8" stroke-opacity=".5"/>
  </g>`;
}

function patientScene(variant = 'intro') {
  const ecg = variant === 'ecg';
  const site = ecg ? [348, 296] : [412, 318];
  const pencilTop = ecg ? [470, 168] : [520, 170];
  const act = [ESU.x + 159, ESU.y + ESU.h - 16];          // active connector
  const ret = [ESU.x + 121, ESU.y + ESU.h - 16];          // return connector
  const activeCable = ecg
    ? `M${act[0]} ${act[1]} C${act[0] + 20} ${act[1] - 150} ${pencilTop[0] + 60} ${pencilTop[1] - 150} ${pencilTop[0] + 6} ${pencilTop[1] - 6}`
    : `M${act[0]} ${act[1]} C${act[0] + 6} ${act[1] + 90} ${pencilTop[0] + 160} ${pencilTop[1] - 120} ${pencilTop[0] + 6} ${pencilTop[1] - 6}`;
  const pencil = `M${pencilTop[0]} ${pencilTop[1]} L${site[0] + 4} ${site[1] - 10}`;
  const padL = PAD.x + 4, padC = [PAD.x + PAD.w / 2, PAD.y + PAD.h / 2];
  const fanEnds = [[padL, PAD.y + 8], [padL, PAD.y + 20], [padL, PAD.y + 32], [padL, PAD.y + 44]];
  const fan = fanEnds.map(([x, y], i) => `M${site[0]} ${site[1]} C${site[0] + 60} ${site[1] + (i - 1.5) * 24} ${x - 90} ${y + (i - 1.5) * 10} ${x} ${y}`);
  const returnCable = `M${PAD.x + PAD.w - 6} ${padC[1] - 6} C${PAD.x + PAD.w + 50} ${padC[1] - 40} ${ret[0] - 30} ${ret[1] + 90} ${ret[0]} ${ret[1]}`;
  // ECG monitor (referred to ground), its chest electrodes and leads.
  const MON = { x: 34, y: 92, w: 138, h: 84 };
  const ecgPads = [[268, 282], [268, 378], [214, 330]];
  const leads = ecgPads.map(([x, y], i) => `M${x} ${y} C${x - 10} ${y - 60 - i * 10} ${MON.x + 40 + i * 30} ${MON.y + MON.h + 60} ${MON.x + 40 + i * 30} ${MON.y + MON.h}`);
  const gnd = [MON.x + MON.w + 30, MON.y + 66];   // ground symbol right of the monitor
  const altPath = `M${site[0]} ${site[1]} C${site[0] - 30} ${site[1] - 6} ${ecgPads[0][0] + 30} ${ecgPads[0][1] + 6} ${ecgPads[0][0]} ${ecgPads[0][1]} ${leads[0].replace(/^M[\d.]+ [\d.]+/, '')} L${MON.x + MON.w} ${MON.y + 26} L${gnd[0]} ${MON.y + 26} L${gnd[0]} ${gnd[1] - 26}`;

  return diagram({
    defs: DEFS,
    draw: () => `
      <g class="de-pc de-pc--${variant}">
        <rect class="de-table" x="58" y="196" width="874" height="272" rx="30"/>
        <g class="de-body">${BODY}</g>
        <g class="de-fanglow"><ellipse cx="${(site[0] + PAD.x) / 2}" cy="${(site[1] + padC[1]) / 2}" rx="${(PAD.x - site[0]) / 2 + 20}" ry="40" fill="url(#de-glow)"/></g>
        ${fan.map((d) => `<path class="de-fan" d="${d}"/>`).join('')}
        ${fan.map((d) => flow(d, { cls: 'de-flow de-flow--body', speed: 1.4 })).join('')}
        <g class="de-pad" data-hl="pad"><rect x="${PAD.x}" y="${PAD.y}" width="${PAD.w}" height="${PAD.h}" rx="9"/><rect class="de-pad__foil" x="${PAD.x + 8}" y="${PAD.y + 7}" width="${PAD.w - 16}" height="${PAD.h - 14}" rx="5"/></g>
        <path class="de-cable de-cable--ret" d="${returnCable}"/>
        ${flow(returnCable, { cls: 'de-flow de-flow--ret', speed: 1.4 })}
        <g class="de-fault"><path d="M${PAD.x + PAD.w + 40} ${padC[1] - 54} l22 22 m0 -22 l-22 22"/></g>
        <path class="de-cable de-cable--act" d="${activeCable}"/>
        ${flow(activeCable, { cls: 'de-flow de-flow--act', speed: 1.4 })}
        <path class="de-pencil" d="${pencil}"/>
        <path class="de-pencil__tip" d="M${site[0] + 14} ${site[1] - 30} L${site[0] + 2} ${site[1] - 6}"/>
        <circle class="de-site" cx="${site[0]}" cy="${site[1]}" r="7"/>
        <circle class="de-sitering" cx="${site[0]}" cy="${site[1]}" r="26" data-hl="site"/>
        ${esuBox()}
        ${ecg ? `
        <g class="de-ecg">
          ${leads.map((d) => `<path class="de-lead-wire" d="${d}"/>`).join('')}
          ${ecgPads.map(([x, y]) => `<circle class="de-ecgpad" cx="${x}" cy="${y}" r="11"/><circle cx="${x}" cy="${y}" r="4" fill="#9fb2b8"/>`).join('')}
          <rect x="${MON.x}" y="${MON.y}" width="${MON.w}" height="${MON.h}" rx="12" fill="#10181c" stroke="#9fb2b8" stroke-opacity=".5" stroke-width="2"/>
          <rect x="${MON.x + 12}" y="${MON.y + 12}" width="${MON.w - 24}" height="${MON.h - 30}" rx="5" fill="#04110f"/>
          <path class="de-ecgtrace" d="M${MON.x + 16} ${MON.y + 40} h18 l6 -16 l7 30 l6 -14 h18 l6 -16 l7 30 l6 -14 h16"/>
          <g class="de-gnd" data-at="rtg"><path d="M${MON.x + MON.w} ${MON.y + 26} H${gnd[0]} V${gnd[1] - 26}"/><path d="M${gnd[0] - 18} ${gnd[1] - 26} h36 M${gnd[0] - 11} ${gnd[1] - 18} h22 M${gnd[0] - 4} ${gnd[1] - 10} h8"/></g>
          <g class="de-iso" data-at="iso"><path d="M${gnd[0] - 14} ${MON.y + 48} l28 -18"/></g>
          <path class="de-altpath" d="${altPath}"/>
          ${flow(altPath, { cls: 'de-flow de-flow--alt', speed: 1.1, color: '#ff9a52' })}
          <circle class="de-burn" cx="${ecgPads[0][0]}" cy="${ecgPads[0][1]}" r="34" fill="url(#de-heat)"/>
        </g>` : ''}
        ${variant === 'intro' ? `
          ${lab(pencilTop[0] - 30, pencilTop[1] - 14, 'active electrode', { anchor: 'end', at: 'act' })}
          ${lead(PAD.x + PAD.w / 2, PAD.y + PAD.h + 4, PAD.x + PAD.w / 2 + 30, 432, 'dispersive electrode', { at: 'pad', anchor: 'middle', cls: 'de-lead--down' })}
          ${lab(796, 240, 'return path', { at: 'ret', anchor: 'end', cls: 'de-lab--accent' })}
          ${lab(796, 240, 'fault in the return path', { at: 'fault', anchor: 'end', cls: 'de-lab--warn de-fault-lab' })}` : ''}
        ${variant === 'site' ? `
          ${lead(site[0] - 20, site[1] - 16, 260, 196, 'location of the applied current', { at: 'applied', anchor: 'middle', cls: 'de-lead--up' })}
          ${lead(PAD.x + PAD.w / 2, PAD.y - 4, PAD.x + 110, 230, 'electrode placement', { at: 'pad', anchor: 'start', cls: 'de-lead--up' })}` : ''}
        ${ecg ? `
          ${lab(gnd[0] + 34, MON.y + 34, 'referred-to-ground ECG monitor', { at: 'rtg', anchor: 'start', cls: 'de-rtg-lab' })}
          ${lab(gnd[0] + 34, MON.y + 34, 'electrically isolated', { at: 'iso', anchor: 'start', cls: 'de-lab--accent' })}
          ${lab(gnd[0] + 34, MON.y + 74, 'alternate current path', { at: 'alt', anchor: 'start', cls: 'de-lab--warn de-alt-lab' })}
          ${lead(ecgPads[0][0] + 6, ecgPads[0][1] - 12, gnd[0] + 26, MON.y + 66, 'burn at the ECG electrode', { at: 'burn', anchor: 'start', cls: 'de-lead--up de-burn-lab' })}` : ''}
      </g>`,
  });
}

/* ------------------------------------------------------------------ CLIN34: current density, tissue cross-section */
function densityScene() {
  const tip = [300, 172];
  const xs = Array.from({ length: 9 }, (_, i) => 452 + i * 40);
  const lines = xs.map((x) => `M${tip[0]} ${tip[1]} C${tip[0] + (x - tip[0]) * 0.12} 270 ${x - 40} 330 ${x} 396`);
  return diagram({
    defs: DEFS,
    draw: () => `
      <g class="de-xs">
        <rect x="110" y="172" width="740" height="226" rx="18" fill="url(#de-tissue)"/>
        <rect x="110" y="172" width="740" height="226" rx="18" fill="none" stroke="#ffffff" stroke-opacity=".08"/>
        ${lines.map((d) => `<path class="de-cline" d="${d}"/>`).join('')}
        ${lines.map((d) => flow(d, { cls: 'de-flow de-flow--body', speed: 1.6, at: 'circuit' })).join('')}
        <circle cx="${tip[0]}" cy="${tip[1] + 6}" r="34" fill="url(#de-heat)" class="de-tipheat" data-at="circuit"/>
        <path class="de-pencil" d="M392 46 L${tip[0] + 6} ${tip[1] - 22}"/>
        <path class="de-pencil__tip" d="M${tip[0] + 10} ${tip[1] - 26} L${tip[0]} ${tip[1]}"/>
        <rect class="de-gel" x="430" y="396" width="384" height="6" rx="2"/>
        <rect x="430" y="402" width="384" height="14" rx="3" fill="url(#de-foil)"/>
        <path class="de-cable de-cable--ret" d="M814 409 C860 409 880 430 930 452"/>
        <g class="de-padheat">
          <rect class="de-padheat__hot" x="430" y="384" width="384" height="20" rx="6"/>
          <rect class="de-padheat__cool" x="430" y="388" width="384" height="14" rx="5"/>
          <g class="de-padheat__patch"><ellipse cx="478" cy="396" rx="34" ry="9"/><ellipse cx="640" cy="396" rx="22" ry="7"/><ellipse cx="760" cy="396" rx="28" ry="8"/></g>
        </g>
        ${lead(470, 392, 400, 440, 'contact point', { at: 'heat', anchor: 'end', cls: 'de-lead--down' })}
        <g class="de-dim" data-at="area"><path d="M430 428 V442 M814 428 V442 M430 435 H814"/></g>
        ${lab(622, 468, 'larger contact area', { at: 'area' })}
        ${lab(830, 236, 'lower current density', { at: 'density', anchor: 'end', cls: 'de-lab--accent' })}
        ${lab(838, 380, 'less heat', { at: 'cool', anchor: 'start', cls: 'de-lab--2' })}
        ${lab(640, 146, 'not constant over the entire plate', { at: 'uneven', cls: 'de-lab--warn' })}
      </g>`,
  });
}

/* ------------------------------------------------------------------ CLIN36: pad over a bony region (cross-section) */
function bonyScene() {
  const flatTop = 'M110 214 L850 214';
  const bumpTop = 'M110 214 L380 214 C440 214 456 158 510 158 C564 158 580 214 640 214 L850 214';
  const block = (top) => `${top} L850 430 L110 430 Z`;
  const fromL = [250, 290, 330, 370, 410];
  const flatLines = fromL.map((y, i) => `M110 ${y} C260 ${y} ${360 + i * 50} 260 ${396 + i * 54} 212`);
  const bonyLines = fromL.map((y, i) => `M110 ${y} C260 ${y} ${430 + i * 14} 230 ${482 + i * 14} 162`);
  return diagram({
    defs: DEFS,
    draw: () => `
      <g class="de-xs de-bony">
        <g class="de-flat" data-at="flat">
          <path d="${block(flatTop)}" fill="url(#de-tissue)"/>
          ${flatLines.map((d) => `<path class="de-cline" d="${d}"/>`).join('')}
          ${flatLines.map((d) => flow(d, { cls: 'de-flow de-flow--body', speed: 1.6 })).join('')}
          <rect class="de-gel" x="380" y="208" width="260" height="6" rx="2"/>
          <rect x="380" y="196" width="260" height="12" rx="3" fill="url(#de-foil)"/>
          <rect class="de-padheat__cool" x="380" y="208" width="260" height="10" rx="4" style="opacity:.55"/>
          <g class="de-dim" data-at="size"><path d="M380 160 V178 M640 160 V178 M380 169 H640"/></g>
          ${lab(510, 150, 'sizing', { at: 'size' })}
          <g class="de-posmark" data-at="pos"><path d="M720 196 h-60 m12 -10 l-12 10 l12 10"/><path d="M300 196 h60 m-12 -10 l12 10 l-12 10"/></g>
          ${lab(736, 204, 'positioning', { at: 'pos', anchor: 'start' })}
        </g>
        <g class="de-bonyset" data-at="bony">
          <path d="${block(bumpTop)}" fill="url(#de-tissue)"/>
          <ellipse cx="510" cy="268" rx="104" ry="62" fill="url(#de-hatch)" stroke="#e8d7a8" stroke-opacity=".6" stroke-width="2"/>
          ${bonyLines.map((d) => `<path class="de-cline" d="${d}"/>`).join('')}
          ${bonyLines.map((d) => flow(d, { cls: 'de-flow de-flow--body', speed: 1.1 })).join('')}
          <rect x="380" y="140" width="260" height="12" rx="3" fill="url(#de-foil)"/>
          <rect class="de-gel" x="380" y="152" width="260" height="5" rx="2"/>
          <circle cx="510" cy="160" r="46" fill="url(#de-heat)" class="de-hot" data-at="hot"/>
          ${lead(560, 286, 690, 330, 'bony region', { at: 'bonylab', anchor: 'start' })}
          <g class="de-press" data-at="press"><path d="M510 70 V126 M496 112 L510 128 L524 112"/></g>
          ${lab(530, 86, 'higher contact pressure', { at: 'press', anchor: 'start', cls: 'de-lab--accent' })}
          ${lead(476, 166, 300, 120, 'contact area reduced', { at: 'area', anchor: 'end', cls: 'de-lead--up' })}
          ${lab(510, 480, 'localized high current density', { at: 'hot', cls: 'de-lab--warn' })}
        </g>
      </g>`,
  });
}

/* ------------------------------------------------------------------ CLIN38: what placement depends on */
function factorsScene() {
  // Desktop labels: two lines; phones: three shorter lines at a larger size.
  const card = (x, key, lines, phone, icon) => `<g class="de-card" data-at="${key}">
      <rect x="${x}" y="132" width="268" height="318" rx="20"/>
      <g transform="translate(${x + 134} 232)">${icon}</g>
      ${lines.map((t, i) => lab(x + 134, 372 + i * 32, t, { cls: 'de-lab--dt' })).join('')}
      ${phone.map((t, i) => lab(x + 134, 354 + i * 36, t, { cls: 'de-lab--mb' })).join('')}
    </g>`;
  const iconProc = `<path d="M-90 46 C-40 40 40 40 90 46" class="de-ico-skin"/><path d="M-20 44 L10 44" class="de-ico-cut"/>
    <path class="de-pencil" d="M70 -72 L4 30"/><path class="de-pencil__tip" d="M12 18 L0 40"/>`;
  const iconRtg = `<rect x="-66" y="-70" width="132" height="84" rx="10" fill="#10181c" stroke="#9fb2b8" stroke-opacity=".6" stroke-width="2"/>
    <path class="de-ecgtrace" d="M-52 -28 h22 l6 -16 l7 30 l6 -14 h22 l6 -16 l7 30 l6 -14 h10"/>
    <path class="de-gndsym" d="M0 14 V44 M-24 44 h48 M-15 54 h30 M-6 64 h12"/>`;
  const iconSkin = `<rect x="-90" y="-60" width="180" height="22" rx="4" fill="#c9a27e"/><rect x="-90" y="-38" width="180" height="40" fill="#a0605a"/>
    <rect x="-90" y="2" width="180" height="56" rx="4" fill="#6e3236"/>
    <path d="M-70 -18 c20 -10 40 10 60 0 s40 10 60 0" stroke="#d65b5b" stroke-width="5" fill="none"/>`;
  return diagram({
    defs: DEFS,
    draw: () => `<g class="de-factors">
      ${card(46, 'proc', ['type of surgical', 'procedure'], ['type of', 'surgical', 'procedure'], iconProc)}
      ${card(346, 'rtg', ['referred-to-ground', 'equipment'], ['referred-to-', 'ground', 'equipment'], iconRtg)}
      ${card(646, 'skin', ['skin quality'], ['skin', 'quality'], iconSkin)}
    </g>`,
  });
}

/* ------------------------------------------------------------------ CLIN42: skin and conduction (cross-section) */
function skinScene() {
  const xs = [300, 360, 420, 480, 540, 600, 660];
  const lines = xs.map((x, i) => `M${x - 40 + i * 6} 430 C${x - 20} 360 ${x} 260 ${x} 182`);
  return diagram({
    defs: DEFS,
    draw: () => `
      <g class="de-xs de-skin">
        <rect x="110" y="196" width="740" height="234" rx="14" fill="url(#de-muscle)"/>
        <rect class="de-dermis" x="110" y="196" width="740" height="104" fill="#8a5552"/>
        <g class="de-vessels">${[170, 260, 350, 440, 530, 620, 710, 790].map((x, i) => `<ellipse cx="${x}" cy="${248 + (i % 2) * 22}" rx="16" ry="8"/>`).join('')}</g>
        <rect class="de-epi" x="110" y="178" width="740" height="18" rx="4"/>
        <rect class="de-kera" x="110" y="160" width="740" height="36" rx="4" fill="url(#de-hatch)"/>
        <rect class="de-gel" x="270" y="170" width="420" height="8" rx="2"/>
        <rect class="de-padfoil" x="270" y="156" width="420" height="14" rx="3" fill="url(#de-foil)"/>
        ${lines.map((d) => `<path class="de-cline" d="${d}"/>`).join('')}
        ${lines.map((d) => flow(d, { cls: 'de-flow de-flow--body de-flow--skin', speed: 1.4 })).join('')}
        <g class="de-sun" data-at="sun"><circle cx="820" cy="80" r="26"/>${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<path d="M${(820 + Math.cos(a) * 36).toFixed(1)} ${(80 + Math.sin(a) * 36).toFixed(1)} L${(820 + Math.cos(a) * 50).toFixed(1)} ${(80 + Math.sin(a) * 50).toFixed(1)}"/>`; }).join('')}</g>
        ${lead(170, 248, 140, 126, 'poor circulation', { at: 'circ', anchor: 'start', cls: 'de-eld' })}
        ${lead(760, 186, 760, 126, 'frail skin', { at: 'frail', anchor: 'middle', cls: 'de-eld' })}
        ${lead(200, 172, 150, 126, 'high levels of keratin', { at: 'keratin', anchor: 'start' })}
        ${lab(480, 404, 'reduced conductive effect', { at: 'reduce', cls: 'de-lab--warn' })}
      </g>`,
  });
}

/* ------------------------------------------------------------------ CLIN45: monitoring contact quality */
function monitorScene() {
  return diagram({
    defs: DEFS,
    draw: (h) => `
      <g class="de-xs de-mon">
        <rect x="110" y="250" width="620" height="180" rx="14" fill="url(#de-tissue)"/>
        <rect class="de-epi" x="110" y="244" width="620" height="12" rx="4"/>
        <rect class="de-contact" x="200" y="236" width="400" height="12" rx="4" data-hl="contact"/>
        <rect class="de-gel" x="200" y="230" width="400" height="8" rx="2"/>
        <rect x="200" y="214" width="400" height="16" rx="3" fill="url(#de-foil)" class="de-padfoil" data-hl="qual"/>
        <path class="de-cable de-cable--ret" d="M600 222 C680 222 700 150 ${ESU.x + 121} ${ESU.y + ESU.h - 16}"/>
        ${esuBox()}
        <circle class="de-monlamp" cx="${ESU.x + ESU.w - 44}" cy="${ESU.y + 35}" r="9" data-hl="mon"/>
        <g class="de-ohm" data-at="res">${h.component('resistor', 330, 240, { rotate: 90, size: 0.9 })}</g>
        ${lead(330, 208, 330, 140, 'resistance at the contact point', { at: 'res', anchor: 'middle', cls: 'de-lead--up' })}
        ${lab(ESU.x + ESU.w, ESU.y + ESU.h + 40, 'contact quality monitoring', { at: 'mon', anchor: 'end', cls: 'de-lab--accent de-lab--2' })}
      </g>`,
  });
}

/* ------------------------------------------------------------------ CLIN37: the two original placement renders
   Electr-plcnt1a (374x328) and Electr-plcnt1b (390x252) are full-screen
   composites with bits of the 1998 navigation chrome baked in (a white panel
   corner, the MAIN bar and arrows); they are shown framed as original figures,
   cropped to the picture (crop boxes in source pixels). In 1998, 1a filled the
   screen first and 1b replaced it later in the narration; here 1b joins 1a on
   "The best location". (lib/scenes.js compare() + figure() collapses the panel
   body, hence this small custom scene.) */
function placementFigures() {
  const figs = [
    { img: 'fc57cbf35f3cce82.png', W: 374, H: 328, crop: [26, 0, 348, 294], cap: '1998 figure · upper arm',
      alt: '1998 render: a dispersive pad on the upper arm of a patient lying on the table, the arm, chest and thigh muscles tinted red.' },
    { img: 'e7362fa8a60a523b.png', W: 390, H: 252, crop: [0, 0, 390, 226], cap: '1998 figure · thigh', at: 'best',
      alt: '1998 render: a dispersive pad on the thigh, the thigh muscle tinted red.' },
  ];
  let ro = null;
  return custom({
    assets: figs.map((f) => f.img),
    mount(el, api) {
      el.classList.add('de-figs');
      el.innerHTML = figs.map((f) => `<figure class="sc-figure__frame de-fig"${f.at ? ` data-at="${f.at}"` : ''}><div class="de-crop" role="img" aria-label="${esc(f.alt)}" style="background-image:url('${api.asset(f.img)}')"></div><figcaption class="sc-figure__cap">${esc(f.cap)}</figcaption></figure>`).join('');
      const nodes = [...el.querySelectorAll('.de-crop')];
      const fit = () => {
        const aw = el.clientWidth * 0.42, ah = el.clientHeight * 0.6;
        nodes.forEach((n, i) => {
          const f = figs[i]; const [x0, y0, w, h] = f.crop;
          const s = Math.max(0.4, Math.min(2.2, aw / w, ah / h));
          Object.assign(n.style, { width: `${w * s}px`, height: `${h * s}px`, backgroundSize: `${f.W * s}px ${f.H * s}px`, backgroundPosition: `${-x0 * s}px ${-y0 * s}px` });
          n.parentElement.style.setProperty('--w', `${Math.round(w * s + 20)}px`);
        });
      };
      ro = new ResizeObserver(fit); ro.observe(el); fit();
    },
    destroy() { ro?.disconnect(); },
  });
}

/* ------------------------------------------------------------------ pad photo scenes (CLIN33, CLIN35) */
const PADIMG = 'img/dispersive-electrode_pad.jpg';

function keyFeaturesScene() {
  // Pad photo + callouts; then the bipolar reminder panel (clip 2).
  const bipolar = diagram({
    defs: DEFS,
    draw: () => `<g class="de-bip" data-at="bipolar">
      <rect x="40" y="118" width="380" height="330" rx="22" class="de-panel"/>
      <ellipse cx="222" cy="338" rx="40" ry="15" fill="#7a4a48"/>
      <path class="de-tine" d="M142 150 C170 210 196 270 208 330"/><path class="de-tine" d="M212 150 C220 210 230 270 236 330"/>
      <rect x="128" y="132" width="98" height="24" rx="9" fill="#3d4f57"/>
      <path class="de-arc" d="M209 333 Q222 350 235 333"/>
      ${flow('M209 333 Q222 350 235 333', { cls: 'de-flow de-flow--body', speed: 0.7 })}
      ${lab(230, 410, 'bipolar', { cls: 'de-lab--accent' })}
      <g class="de-nopad" data-at="nopad"><rect x="300" y="218" width="84" height="56" rx="9"/><path d="M292 210 L392 282"/></g>
      ${lab(342, 312, 'not needed', { at: 'nopad', cls: 'de-lab--warn' })}
    </g>`,
  });
  return layers(
    photo({ src: PADIMG, motion: 'push', focus: [64, 55], dim: 0.05, alt: 'A dispersive electrode pad with its gel-covered contact surface.',
      labels: [
        { x: 62, y: 46, text: 'large contact area', side: 'left', at: 'area' },
        { x: 47, y: 72, text: 'low resistance at the contact point', side: 'left', at: 'res' },
      ],
      boxes: [{ x: 37, y: 21, w: 60, h: 64, hl: 'area' }] }),
    bipolar,
  );
}

function factorsPhotoScene() {
  // Uneven current density over the plate: soft heat patches over the gel.
  const blobs = [
    { k: 'press', x: 54, y: 53, s: 15, d: 0 }, { k: 'dist', x: 50, y: 71, s: 12, d: 0.7 },
    { k: 'gel', x: 62, y: 38, s: 12, d: 1.3 }, { k: 'vary', x: 70, y: 70, s: 10, d: 0.4 }, { k: 'vary', x: 84, y: 66, s: 9, d: 1.9 },
  ];
  return layers(
    photo({ src: PADIMG, motion: 'none', dim: 0.12, alt: 'A dispersive electrode pad with uneven heat over its surface.',
      labels: [
        { x: 54, y: 53, text: 'contact pressure', side: 'left', at: 'press' },
        { x: 50, y: 71, text: 'distance from the surgical site', side: 'right', at: 'dist' },
        { x: 62, y: 38, text: 'local condition of the gel', side: 'left', at: 'gel' },
      ] }),
    custom({
      mount(el) {
        el.classList.add('de-heatmap');
        el.innerHTML = blobs.map((b) => `<span class="de-blob" data-at="${b.k} vary" style="left:${b.x}%;top:${b.y}%;--s:${b.s}%;--d:${b.d}s"></span>`).join('');
      },
    }),
  );
}

/* ------------------------------------------------------------------ narration clips */
const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  c8_1: c('82c3c1f653692f76.wav', 21.677, 'CLIN32', '8-1', [
    [0.2, 2.8, 'Proper use of the dispersive electrode is crucial'],
    [2.84, 5.05, 'to achieving safe and effective results'],
    [5.06, 7.9, 'in monopolar electrosurgical procedures.'],
    [8.1, 10.95, 'Serious burns can occur during electrosurgery'],
    [11.0, 14.5, 'as a result of a fault in the return path of the current.'],
    [14.7, 17.3, 'The fundamental purpose of the dispersive electrode'],
    [17.35, 21.5, 'is to provide a return path for the applied current to exit the body.'],
  ], [[0.2, 'act'], [0.9, 'pad', 5.0], [11.9, 'fault', 14.7], [15.9, 'pad'], [18.1, 'ret']]),
  c8_2: c('467fa8fe6d00912a.wav', 8.731, 'CLIN33', '8-2', [
    [0.1, 2.15, 'A large contact area'],
    [2.18, 4.95, 'and low electrical resistance at the contact point'],
    [5.1, 8.6, 'are two key features of an effective dispersive electrode.'],
  ], [[0.7, 'area'], [2.36, 'res']]),
  c8_2b: c('77ceca8523258abf.wav', 5.373, 'CLIN33', 'clin8-2b', [
    [0.4, 5.2, 'Recall that bipolar procedures do not need dispersive electrodes.'],
  ], [[0, 'bipolar'], [3.0, 'nopad']]),
  c8_3a: c('c3f82fe4b9ae9817.wav', 20.666, 'CLIN34', '8-3a', [
    [0.2, 2.3, 'While completing the electrical circuit,'],
    [2.35, 4.75, 'the dispersive electrode must also minimize'],
    [4.75, 6.85, 'the amount of heat produced at the contact point.'],
    [6.95, 10.35, 'A larger contact area will produce a lower current density,'],
    [10.4, 13.9, 'and therefore less heat will be generated.'],
    [13.95, 17.2, 'This large area, however, does not guarantee'],
    [17.25, 20.6, 'that the current density will be constant over the entire plate.'],
  ], [[0.2, 'circuit'], [4.8, 'heat'], [7.2, 'area'], [9.8, 'density'], [12.2, 'cool'], [16.0, 'uneven']]),
  c8_3b: c('6eb09609b30cf2f9.wav', 13.7, 'CLIN35', '8-3b', [
    [0.15, 3.1, 'Other factors, such as the contact pressure,'],
    [3.15, 5.25, 'distance from the surgical site,'],
    [5.28, 9.05, 'and the varying local condition of the dispersive electrode gel,'],
    [9.1, 11.95, 'contribute to variations in electrical density'],
    [12.0, 13.6, 'over the surface of the plate.'],
  ], [[1.8, 'press'], [3.16, 'dist'], [6.2, 'gel'], [9.9, 'vary']]),
  c8_3b2: c('f03571e3bcce4877.wav', 9.52, 'CLIN36', 'clin8-3b', [
    [0.0, 4.1, 'An understanding of the essentials of the bioheat equation'],
    [4.2, 6.4, 'helps in understanding proper sizing'],
    [6.45, 9.5, 'and positioning of the dispersive electrode.'],
  ], [[0, 'flat', 9.52], [5.8, 'size', 9.52], [6.8, 'pos', 9.52]]),
  c8_3c: c('b16c89b74b80dabb.wav', 14.849, 'CLIN36', 'clin8-3c', [
    [0.3, 3.1, 'Localized regions of high current density can occur,'],
    [3.15, 7.95, 'for example, when the dispersive electrode is placed over bony regions'],
    [8.1, 9.95, 'where the contact pressure can be much higher'],
    [10.0, 14.6, 'and the contact surface area reduced by a mechanical distortion.'],
  ], [[0, 'bony'], [1.3, 'hot'], [6.8, 'bonylab'], [8.4, 'press'], [10.6, 'area']]),
  c9_1: c('15202d5b7cc91c81.wav', 20.619, 'CLIN37', '9-1', [
    [0.2, 3.15, 'One of the first tasks performed by the surgical staff'],
    [3.19, 5.6, 'prior to a monopolar electrosurgical procedure'],
    [5.66, 8.3, 'is the dispersive electrode placement.'],
    [8.5, 11.5, 'The best location is on a large area of the patient'],
    [11.52, 15.3, 'with high blood flow and muscle to minimize heat generation.'],
    [16.0, 20.4, 'Site selection and preparation are often dependent on several factors.'],
  ], [[8.5, 'best']]),
  c9_1b: c('6e9ddb74ef25841f.wav', 14.141, 'CLIN38', 'clin9-1b', [
    [0.0, 2.75, 'Placement of the dispersive electrode depends on'],
    [2.8, 5.9, 'the type of surgical procedure,'],
    [6.0, 11.0, 'existence of referred-to-ground equipment, e.g. older-style ECG monitors,'],
    [12.0, 13.6, 'skin quality.'],
  ], [[3.3, 'proc'], [6.0, 'rtg'], [12.0, 'skin']]),
  c9_2a: c('85d587be3c0b1a5a.wav', 9.427, 'CLIN39', '9-2a', [
    [0.25, 3.85, 'Site selection and preparation for the placement of the electrode'],
    [3.9, 6.8, 'is often a function of the procedure to be performed'],
    [6.85, 9.0, 'and the location of the applied current.'],
  ], [[2.3, 'pad'], [5.2, 'site'], [7.0, 'applied']]),
  c9_2b: c('f9c8fc864c629b7e.wav', 9.251, 'CLIN40', '9-2b', [
    [0.2, 2.05, 'For referred-to-ground units,'],
    [2.1, 4.4, 'placing the active electrode near the electrodes'],
    [4.4, 6.7, 'of a referred-to-ground ECG monitor'],
    [6.74, 9.1, 'can cause an alternate current path.'],
  ], [[0.3, 'rtg'], [2.6, 'site'], [7.1, 'alt']]),
  c9_2b2: c('70f615c1ecaf8465.wav', 14.257, 'CLIN40', '9-2b-2', [
    [0.0, 3.4, 'This may result in severe burns at the contact point'],
    [3.43, 6.6, 'between the skin and the low area ECG electrodes.'],
    [7.0, 10.9, 'Using electrosurgical units and ECG monitors'],
    [11.0, 14.0, 'which are electrically isolated avoids this problem.'],
  ], [[1.9, 'burn'], [11.5, 'iso']]),
  c9_3b: c('0221208f4ec7426a.wav', 15.464, 'CLIN42', '9-3b', [
    [0.2, 3.0, 'Also, use caution with elderly patients,'],
    [3.03, 6.3, 'whose circulation may be poor or skin frail.'],
    [7.25, 10.5, 'Those who have been exposed to the sun for extended periods of time'],
    [10.8, 12.9, 'have high levels of keratin in their skin,'],
    [12.95, 15.3, 'which reduces the conductive effect.'],
  ], [[3.25, 'circ'], [4.8, 'frail'], [9.05, 'sun'], [11.7, 'keratin'], [13.2, 'reduce']]),
  c10_1a: c('40193b478ed3b19c.wav', 10.96, 'CLIN45', '10-1a', [
    [0.25, 3.5, 'Most modern units have the ability to monitor'],
    [3.5, 5.4, 'the contact quality of the dispersive electrode'],
    [5.44, 8.1, 'by testing the resistance between the electrode'],
    [8.15, 10.7, 'and the patient at the contact point.'],
  ], [[2.17, 'mon'], [3.0, 'qual'], [6.1, 'res'], [9.4, 'contact']]),
};

// Glossary: the 1998 TERMS entries these screens linked (frame labels D3, E2,
// B1, C8, C7), verbatim; typos as published ("an large", "reducing"),
// encoding fix "patientís" -> "patient’s".
const glossary = {
  disp: { code: 'D3' },
  electrode: { code: 'E2' },
  bipolar: { code: 'B1' },
  cd: { code: 'C8' },
  current: { code: 'C7' },
};

/* ------------------------------------------------------------------ steps (one per 1998 movie) */
const steps = [
  {
    id: 'intro', movie: 'CLIN32', title: 'The return path', heading: 'The Dispersive Electrode',
    clips: ['c8_1'],
    scene: patientScene('intro'),
    slide: [],
    alt: 'Top view of a patient on the operating table. Current runs from the electrosurgical unit along the active cable to the active electrode at the surgical site, spreads through the body to the dispersive electrode pad on the thigh and returns along the return cable to the unit. A fault in the return path is marked, then the return path is shown complete.',
  },
  {
    id: 'features', movie: 'CLIN33', title: 'Two key features', heading: 'An Effective Dispersive Electrode',
    clips: ['c8_2', 'c8_2b'],
    scene: keyFeaturesScene(),
    slide: [
      { text: 'A large contact area and low electrical resistances at the contact point are two key features of an effective [[dispersive electrode|disp]].' },
      { text: 'Recall that [[bipolar|bipolar]] procedures do not need [[dispersive electrodes|disp]].', at: 'bipolar' },
    ],
    alt: 'A dispersive electrode pad: its large contact area and the gel contact surface are marked. Then a bipolar forceps, with current passing only through the tissue grasped between its tips, and a crossed-out pad: no dispersive electrode is needed.',
  },
  {
    id: 'density', movie: 'CLIN34', title: 'Contact area and heat', heading: 'Current Density at the Pad',
    clips: ['c8_3a'],
    scene: densityScene(),
    slide: [],
    alt: 'Cross-section of tissue: current leaves the small active electrode tip and spreads out to the large dispersive pad beneath. The larger contact area gives a lower current density and less heat, but the heat over the pad is shown uneven: the density is not constant over the entire plate.',
  },
  {
    id: 'factors', movie: 'CLIN35', title: 'Variations over the plate', heading: 'Variations in Current Density',
    clips: ['c8_3b'],
    scene: factorsPhotoScene(),
    slide: [
      { text: 'Other factors such as the contact pressure, distance from the surgical site and the varying local condition of the [[dispersive|disp]] [[electrode|electrode]] gel contribute to variations in electrical density over the surface of the plate.' },
    ],
    alt: 'A dispersive electrode pad with warm patches of uneven heat over its gel surface, labelled contact pressure, distance from the surgical site and local condition of the gel.',
  },
  {
    id: 'bony', movie: 'CLIN36', title: 'Sizing, positioning and bony regions', heading: 'Sizing and Positioning',
    clips: ['c8_3b2', 'c8_3c'],
    scene: bonyScene(),
    slide: [
      { text: 'An understanding of the essentials of the bioheat equation helps in understanding proper sizing and positioning of the [[dispersive electrode|disp]].' },
      { text: 'Localized regions of high [[current density|cd]] can occur, for example, when the [[dispersive electrode|disp]] is placed over bony regions where the contact pressure could be much higher, and the contact surface area reduced by mechanical distortion.', at: 'bony' },
    ],
    alt: 'Cross-section: first a pad lying flat on tissue with current spread evenly across it, marked for sizing and positioning. Then the same pad over a bony prominence: it touches only at the top of the bump, where contact pressure is higher, the contact area is reduced and a hot spot of high current density forms.',
  },
  {
    id: 'location', movie: 'CLIN37', title: 'The best location', heading: 'Dispersive Electrode Placement',
    clips: ['c9_1'],
    scene: placementFigures(),
    slide: [],
    alt: 'Two original 1998 renders of dispersive electrode placement: a pad on the upper arm, then a pad on the thigh, the large well-perfused muscle regions tinted red.',
  },
  {
    id: 'depends', movie: 'CLIN38', title: 'What placement depends on', heading: 'Placement of the Dispersive Electrode',
    clips: ['c9_1b'],
    scene: factorsScene(),
    slide: [
      { text: 'Placement of the [[Dispersive Electrode|disp]] Depends On:' },
      { text: 'The type of surgical procedure.', at: 'proc' },
      { text: 'Existence of referred-to-ground equipment (e.g. older-style ECGs monitors)', at: 'rtg' },
      { text: 'Skin quality.', at: 'skin' },
    ],
    alt: 'Three cards appear in turn: the type of surgical procedure, referred-to-ground equipment such as an older-style ECG monitor, and skin quality.',
  },
  {
    id: 'site', movie: 'CLIN39', title: 'Site selection', heading: 'Site Selection and Preparation',
    clips: ['c9_2a'],
    scene: patientScene('site'),
    slide: [
      { text: 'Site selection and preparation for the placement of the [[electrode|electrode]] is often a function of the procedure to be performed and the location of the applied [[current|current]].' },
    ],
    alt: 'Top view of the patient circuit: the pad placement on the thigh is highlighted, then the surgical site where the current is applied.',
  },
  {
    id: 'ecg', movie: 'CLIN40', title: 'Referred-to-ground ECG monitors', heading: 'Referred-to-Ground Equipment',
    clips: ['c9_2b', 'c9_2b2'],
    scene: patientScene('ecg'),
    slide: [],
    alt: 'Top view: a referred-to-ground ECG monitor is connected to electrodes on the chest. With the active electrode near them, current takes an alternate path through an ECG electrode and the monitor to ground, burning the skin under the small ECG electrode. With an electrically isolated monitor the alternate path is gone and current returns through the dispersive pad.',
  },
  {
    id: 'or22', movie: 'CLIN41', title: 'Preparing the skin', heading: 'Skin Preparation',
    video: { src: 'OR22.mp4', w: 320, h: 240, dur: 27.0, source: 'OR22.mov',
      captions: [
        [0.3, 3.3, 'During placement, consideration of the characteristics'],
        [3.35, 5.9, 'of the patient’s skin surface is important.'],
        [6.0, 9.95, 'The dispersive electrode must be in direct contact with the skin.'],
        [10.0, 13.3, 'Therefore, surfaces with excessive hair'],
        [13.33, 17.9, 'must either be avoided or shaved to avoid improper skin contact.'],
        [18.0, 20.6, 'The skin should also be prepared'],
        [20.6, 23.1, 'so that it is free of substances such as lotion,'],
        [23.15, 26.9, 'which may result in poor dispersive electrode contact.'],
      ] },
    alt: 'Original 1998 operating-room footage of dispersive electrode placement and skin preparation.',
  },
  {
    id: 'elderly', movie: 'CLIN42', title: 'Skin quality', heading: 'Skin Quality',
    clips: ['c9_3b'],
    scene: skinScene(),
    slide: [
      { text: 'Also use caution with elderly patients whose circulation may be poor, or skin frail.' },
      { text: 'Those who have been exposed to the sun for extended periods of time have high levels of keratin in their skin which reduces the conductive effect.', at: 'sun' },
    ],
    alt: 'Cross-section of a pad on the skin with current flowing up into it. For an elderly patient the blood vessels fade (poor circulation) and the outer skin thins (frail skin). For sun-exposed skin the outer keratin layer thickens and the current flow weakens: a reduced conductive effect.',
  },
  {
    id: 'or13', movie: 'CLIN43', title: 'Placing the pad', heading: 'Placing the Pad',
    video: { src: 'OR13.mp4', w: 320, h: 240, dur: 21.3, source: 'OR13.mov',
      captions: [
        [0.0, 2.75, 'If possible, place the dispersive electrode'],
        [2.79, 5.65, 'at a region which does not allow the returning current'],
        [5.67, 9.2, 'to intersect devices such as ECG leads and pacemakers.'],
        [10.0, 11.3, 'We will talk further about this'],
        [11.3, 14.6, 'in our discussion of electrosurgical interference.'],
        [15.0, 18.0, 'It is also recommended to place the dispersive electrode'],
        [18.06, 21.2, 'as close to the surgical site as possible.'],
      ] },
    alt: 'Original 1998 operating-room footage of dispersive electrode placement.',
  },
  {
    id: 'or14', movie: 'CLIN44', title: 'Insufficient power?', heading: 'Check the Circuit Path',
    video: { src: 'OR14.mp4', w: 320, h: 240, dur: 27.167, source: 'OR14.mov',
      captions: [
        [0.2, 2.85, 'Experienced surgeons learn that certain power settings'],
        [2.87, 4.6, 'have certain effects on tissue.'],
        [4.7, 8.5, 'Therefore, it may be a sign of improper dispersive electrode placement'],
        [8.55, 12.85, 'or preparation when it appears that the electrosurgical unit'],
        [12.9, 15.8, 'is not delivering sufficient power in a situation'],
        [15.83, 18.9, 'where this power setting was previously acceptable.'],
        [19.0, 22.9, 'Before making an unplanned increase of power output settings,'],
        [23.0, 27.0, 'ensure that all elements of the circuit path are working correctly.'],
      ] },
    alt: 'Original 1998 operating-room footage.',
  },
  {
    id: 'monitor', movie: 'CLIN45', title: 'Monitoring contact quality', heading: 'Contact Quality',
    clips: ['c10_1a'],
    scene: monitorScene(),
    slide: [
      { text: 'Most modern units have the ability to monitor the contact quality of the [[dispersive|disp]] [[electrode|electrode]] by testing the resistance between the [[electrode|electrode]] and the patient at the contact point.' },
    ],
    alt: 'Cross-section of a dispersive pad on the skin, connected to the electrosurgical unit. The unit’s monitor lamp lights, the pad is highlighted, and a resistance symbol marks the contact point between the electrode and the patient, which glows.',
  },
];

export default {
  id: 'dispersive-electrode',
  progressId: 'or.safe.dispersive',
  cover: PADIMG,
  css: new URL('./dispersive-electrode.css', import.meta.url).href,
  sourceNote: 'Narration, footage and on-screen text from the 1998 disc (CLIN32–CLIN45). Captions transcribed from the original audio. Diagrams redrawn; CLIN37 placement renders shown as original figures.',
  glossary,
  clips,
  steps,
};
