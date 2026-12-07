// "Conventional vs. constant-voltage generators": lesson module for
// #/lesson/constant-voltage (catalog id lab.esu.cv). Contract: AUTHORING.md.
//
// Source: 1998 Director movies BIO15-BIO26 (BIO15 sets gconvention = 1, the
// BIO26 frame script sets it to 2, then NEXT -> BIO27). One step per movie, in
// NEXT order. Narration = the ORIGINAL WAV clips; BIO15/BIO22/BIO25/BIO26 are
// the original QuickTime clips (framed archival video steps).
// Captions: tools/modern_transcribe.sh drafts, re-timed from word-level whisper
// timestamps and silence detection, proofread against the on-screen text.
// On-screen text (`slide`, stage labels) is verbatim from the richtext members.
//   edits: "beomes" -> "becomes", "dessication" -> "desiccation",
//          "volltage" -> "voltage" (BIO22); "dependance" -> "dependence" (x2),
//          "impendance" -> "impedance" (BIO18); glossary: "molecues" ->
//          "molecules" (A4), "heamostatis" -> "haemostasis" (C9), "Also know as"
//          -> "Also known as" (A1); final periods added to E1 and C9.
//
// Interactions of the original reproduced:
//  - glossary words (texthighlight handlers) -> [[word|key]] in the slide text
//    and glossary buttons on the stage labels (same words, same TERMS codes);
//  - the animated bar charts of BIO19/BIO20/BIO21/BIO24 (score-driven shape
//    sprites) are redrawn from the sprite rectangles of the 1998 score, frame by
//    frame (CONV / CV below: bar heights in original pixels at 10 fps).
// BIO16 "What happens to ...?" and BIO20/21 "Can you think of a problem with
// this arrangement ?" are rhetorical: the 1998 movies had no answer handler
// (only NEXT/BACK/MAIN and glossary words) and the narration answers at once,
// so they are shown as on-cue prompts, not as questions.

import { custom, svg } from '../../lib/scenes.js';

/* ------------------------------------------------------------------ helpers */
const P = (x, y) => `left:${(x / 9.6).toFixed(2)}%;top:${(y / 5.4).toFixed(2)}%`;
const cue = (o = {}) => `${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}`;
/** Glossary word on the stage (the player's delegated .ls-term handler opens it). */
const T = (word, key) => `<button type="button" class="ls-term" data-term="${key}">${word}</button>`;
/** HTML label at viewBox point (x, y); anchor l | c | r = point at left / centre / right edge. */
const tag = (x, y, inner, { cls = '', at, hl, anchor = 'l' } = {}) =>
  `<span class="cv-tag cv-tag--${anchor} ${cls}" style="${P(x, y)}"${cue({ at, hl })}>${inner}</span>`;

/** Custom scene: one 960x540 SVG + absolutely positioned HTML labels. */
function stageScene({ cls = '', draw = () => '', defs = '', html = '', images = [], onMount, onUpdate, onDestroy }) {
  const st = {};
  return custom({
    images,
    mount(el, api) {
      el.innerHTML = `<div class="cv ${cls}"><svg class="cv-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><defs>${defs}</defs>${draw(svg)}</svg>${html}</div>`;
      st.root = el.firstElementChild; st.svg = st.root.querySelector('svg');
      onMount?.(st, api);
    },
    update(t, api) { onUpdate?.(st, t, api); },
    destroy() { onDestroy?.(st); },
  });
}

/* ------------------------------------------------------------------ BIO16: P = VI = I²R = V²/R */
function powerScene() {
  // Each symbol of the 1998 formula, lit as the narration names it.
  const s = (ch, hl, sup = '') => `<span class="cv-eq__s" data-hl="${hl}">${ch}${sup ? `<sup>${sup}</sup>` : ''}</span>`;
  const eq = `${s('P', 'p')}<span class="cv-eq__o">=</span>${s('V', 'v')}${s('I', 'i')}<span class="cv-eq__o">=</span>${s('I', 'i', '2')}${s('R', 'r')}<span class="cv-eq__o">=</span>${s('V', 'v', '2')}<span class="cv-eq__o">/</span>${s('R', 'r')}`;
  return stageScene({
    cls: 'cv--power',
    draw: () => '',
    html: `
      <div class="cv-glow" aria-hidden="true"></div>
      <p class="cv-eq" style="${P(480, 214)}">${eq}</p>
      <div class="cv-eqkeys" style="${P(480, 292)}">
        <span data-hl="p"><b>P</b> ${T('power', 'power')}</span>
        <span data-hl="v"><b>V</b> ${T('voltage', 'voltage')}</span>
        <span data-hl="i"><b>I</b> ${T('current', 'current')}</span>
      </div>
      <div class="cv-ask" style="${P(480, 376)}" data-at="q"><span class="cv-ask__k">Think about it</span>What happens to the ${T('voltage', 'voltage')} and ${T('current', 'current')} output levels during ${T('electrosurgery', 'electrosurgery')}?</div>`,
  });
}

/* ------------------------------------------------------------------ BIO17: the circuit's impedances (picture) */
// Geometry of the photoreal ESU (img/lesson_esu.jpg, 16:9) and surgical field
// (img/lesson_field.jpg, 4:3) as composed in content/lessons/circuit.js, so the
// two lessons read as one visual family.
const E = { x: 8, y: 150, w: 500, h: 281.25 };
const F = { x: 548, y: 96, w: 412, h: 309 };
const ep = (fx, fy) => [+(E.x + fx * E.w).toFixed(1), +(E.y + fy * E.h).toFixed(1)];
const fp = (fx, fy) => [+(F.x + fx * F.w).toFixed(1), +(F.y + fy * F.h).toFixed(1)];

function impedancePicture() {
  const [ax, ay] = ep(0.7945, 0.716), [rx, ry] = ep(0.6185, 0.716);
  const blueExit = fp(0, 0.505), greyExit = fp(0, 0.958);
  const tip = fp(0.459, 0.347), handle = fp(0.228, 0.41), padC = fp(0.266, 0.829);
  const inField = (pts) => pts.map(([x, y]) => fp(x, y).join(' ')).join(' L');
  const activeCable = `M${ax} ${ay + 8} C${ax + 4} ${ay + 62} ${ax + 70} ${ay + 66} ${ax + 92} ${ay + 6} S${blueExit[0] - 26} ${blueExit[1] + 2} ${blueExit[0] + 4} ${blueExit[1]}`;
  const returnTail = `C${greyExit[0] - 60} ${greyExit[1] + 70} ${rx + 30} ${ry + 110} ${rx} ${ry + 8}`;
  const returnCable = `M${greyExit[0] + 4} ${greyExit[1]} ${returnTail}`;
  const activeIn = `L${inField([[0.09, 0.543], [0.138, 0.529], [0.18, 0.46], [0.205, 0.418]])} L${handle.join(' ')} L${tip.join(' ')}`;
  const returnIn = `M${padC.join(' ')} L${inField([[0.228, 0.842], [0.172, 0.861], [0.103, 0.912], [0.041, 0.949]])} L${greyExit[0] + 4} ${greyExit[1]}`;
  const tissue = [[0.30, 0.80], [0.36, 0.80], [0.42, 0.80]].map(([x, y]) => `M${tip.join(' ')} Q${fp(0.43, 0.60).join(' ')} ${fp(x, y).join(' ')}`).join(' ');
  // spark: short jagged strokes around the electrode tip (the arc)
  const [tx, ty] = tip;
  const sparks = [[-14, 10, -6, 4, -10, 16], [4, 14, 10, 8, 6, 20], [14, 2, 20, 10, 26, 4], [-4, 18, 2, 24, -2, 30]]
    .map(([a, b, c, d, e, f]) => `M${tx} ${ty} L${tx + a} ${ty + b} L${tx + c} ${ty + d} L${tx + e} ${ty + f}`).join(' ');
  const lead = (x1, y1, x2, y2, o = {}) => `<path class="cv-lead" d="M${x1} ${y1} L${x2} ${y2}"${cue(o)}/>`;
  return stageScene({
    cls: 'cv--picture',
    images: ['img/lesson_esu.jpg', 'img/lesson_field.jpg'],
    defs: `
      <radialGradient id="cv-soft" cx="50%" cy="50%" r="50%"><stop offset=".62" stop-color="#fff"/><stop offset=".86" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <radialGradient id="cv-soft-esu" cx="50%" cy="46%" r="50%"><stop offset=".7" stop-color="#fff"/><stop offset=".9" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="cv-fieldmask" maskUnits="userSpaceOnUse" x="${F.x - 10}" y="${F.y - 10}" width="${F.w + 20}" height="${F.h + 20}"><rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" fill="url(#cv-soft)"/></mask>
      <mask id="cv-esumask" maskUnits="userSpaceOnUse" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}"><rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" fill="url(#cv-soft-esu)"/></mask>
      <radialGradient id="cv-arcglow"><stop offset="0" stop-color="#fff6d8"/><stop offset=".35" stop-color="#ffd36b" stop-opacity=".8"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>`,
    draw: (h) => `
      <image href="img/lesson_field.jpg" x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" mask="url(#cv-fieldmask)" preserveAspectRatio="xMidYMid slice"/>
      <path class="cv-tissue" d="${tissue}" data-hl="zt"/>
      <path class="cv-cable cv-cable--shadow" d="${activeCable}"/><path class="cv-cable cv-cable--active" d="${activeCable}"/>
      <path class="cv-cable cv-cable--shadow" d="${returnCable}"/><path class="cv-cable cv-cable--return" d="${returnCable}"/>
      <rect class="cv-ring" x="${E.x + 30}" y="${E.y + 38}" width="${E.w - 60}" height="${E.h - 70}" rx="20" data-hl="zs"/>
      <image href="img/lesson_esu.jpg" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" mask="url(#cv-esumask)"/>
      ${h.flow(`${activeCable} ${activeIn}`, { speed: 1.4 })}
      ${h.flow(`${returnIn} ${returnTail}`, { speed: 1.4, color: '#a5ebdf' })}
      <g class="cv-arc" data-at="arc">
        <circle cx="${tx}" cy="${ty + 8}" r="26" fill="url(#cv-arcglow)"/>
        <path class="cv-spark" d="${sparks}"/>
      </g>
      ${lead(tx + 6, ty - 6, 812, 150)}
      ${lead(tx + 4, ty + 30, 850, 262)}
      ${lead(padC[0] - 10, padC[1] + 8, 610, 452)}`,
    html: `
      ${tag(E.x + E.w / 2, E.y + 6, 'Z<sub>s</sub>', { cls: 'cv-z', anchor: 'c', hl: 'zs' })}
      ${tag(818, 150, 'Z<sub>a</sub>', { cls: 'cv-z' })}
      ${tag(856, 262, 'Z<sub>t</sub>', { cls: 'cv-z', hl: 'zt' })}
      ${tag(604, 452, 'Z<sub>c</sub>', { cls: 'cv-z', anchor: 'r' })}
      ${tag(tx + 44, ty - 26, `${T('arc', 'arc')}`, { cls: 'cv-chip cv-chip--arc cv-minor', at: 'arc' })}`,
  });
}

/* ------------------------------------------------------------------ BIO18 / BIO23: schematic of the circuit */
// Layout (viewBox units) of the 1998 schematic, redrawn: an ESU box holding the
// source Vs and internal impedance Zs; output node Vout; the tissue impedance
// branch; return path below the box.
const S = { bx: 60, by: 150, bw: 400, bh: 230, top: 190, bot: 412, src: 150, node: 600 };
function schematic({ feedback = false } = {}) {
  const zsX = 300, ztY = 300;
  const loop = `M${S.src} ${300 - 50} V${S.top} H${S.node} V${S.bot} H${S.src} V${300 + 50}`;
  const flowPath = `M${S.src} ${300 - 50} V${S.top} H${S.node} V${S.bot} H${S.src} V${300 + 50}`;
  return stageScene({
    cls: `cv--schem${feedback ? ' cv--fb' : ''}`,
    draw: (h) => `
      <rect class="cv-esubox" x="${S.bx}" y="${S.by}" width="${S.bw}" height="${S.bh}" rx="10"/>
      ${h.wire(loop, { cls: 'cv-wire' })}
      ${h.flow(flowPath, { speed: 1.6, cls: 'cv-flow' })}
      <g class="cv-src">${h.component('source', S.src, 300, { size: 1.5 })}</g>
      <g class="cv-zs" data-hl="zs"><rect x="${zsX - 62}" y="${S.top - 18}" width="124" height="36" rx="4"/></g>
      <g class="cv-zt" data-hl="zt"><rect class="cv-zt__body" x="${S.node - 24}" y="${ztY - 60}" width="48" height="120" rx="4"/></g>
      <circle class="cv-node" cx="${S.node}" cy="${S.top}" r="8"/>
      ${feedback ? `
        <g class="cv-fb" data-at="fb">
          <rect class="cv-pcc" x="${zsX - 62}" y="${ztY - 40}" width="124" height="80" rx="6"/>
          <path class="cv-fbline" d="M${S.node - 24} ${ztY} H${zsX + 62}"/>
          ${h.flow(`M${S.node - 24} ${ztY} H${zsX + 62}`, { speed: 0.9, color: '#ff7a6b', cls: 'cv-fbflow' })}
        </g>` : `
        <path class="cv-lead" d="M${zsX + 40} ${S.top - 18} L${zsX + 92} ${S.top - 62}"/>`}`,
    html: `
      ${tag(S.bx + 10, S.by - 18, 'ESU', { cls: 'cv-esulab' })}
      ${tag(S.src + (feedback ? 40 : 62), feedback ? 360 : 300, 'V<sub>S</sub>', { cls: 'cv-sym cv-sym--v' })}
      ${tag(zsX, S.top + 46, 'Z<sub>S</sub>', { cls: 'cv-sym', anchor: 'c', hl: 'zs' })}
      ${tag(S.node + 22, S.top, 'V<sub>Output</sub>', { cls: 'cv-sym cv-sym--v', hl: 'vout' })}
      ${tag(S.node + 42, ztY - 8, 'Z<sub>tissue</sub>', { cls: 'cv-sym cv-sym--z', hl: 'zt' })}
      ${feedback
        ? tag(zsX, ztY, 'power<br>control<br>circuit', { cls: 'cv-pcclab', anchor: 'c', at: 'fb' })
        : `${tag(zsX + 96, S.top - 66, `internal ${T('impedance', 'impedance')}`, { cls: 'cv-note' })}
           ${tag(S.node + 42, ztY + 34, 'varies with<br>tissue density', { cls: 'cv-note cv-note--sm', at: 'zt' })}
           <div class="cv-eqcard" style="${P(812, 118)}" data-at="eq"><span>V<sub>Output</sub> =</span><span class="cv-frac"><span>V<sub>S</sub> &times; <em>Z<sub>tissue</sub></em></span><span>Z<sub>S</sub> + <em>Z<sub>tissue</sub></em></span></span></div>`}`,
    onMount(st, api) {
      st.zt = st.svg.querySelector('.cv-zt__body');
      st.reduced = api.reduced;
    },
    onUpdate(st, t, api) {
      // "varies with tissue density": the tissue impedance element breathes once
      // the narration reaches it (illustrative, no values).
      if (st.reduced || feedback) return;
      const on = api.beats.has('vary');
      const k = on ? 1 + 0.18 * Math.sin(t * 2.6) : 1;
      st.zt.setAttribute('transform', `translate(0 ${ztY}) scale(1 ${k.toFixed(3)}) translate(0 ${-ztY})`);
    },
  });
}

/* ------------------------------------------------------------------ BIO19-21, BIO24: the bar charts */
// Bar heights (original pixels above the x axis, axis height 203 px) of the
// Vpeak, Ztissue, I and P bars, then [unit activated?, impedance label
// 0 none | 1 high | 2 low], read from the sprite rectangles of score frames
// 2..81 (10 fps) of BIO19 (= BIO20 = BIO21, conventional) and BIO24
// (constant voltage: Vpeak held at 58 px while activated).
const CONV = [[1,87,2,2,0,0],[1,87,2,2,0,0],[177,90,105,139,1,0],[169,94,103,136,1,0],[160,97,102,132,1,0],[152,100,100,129,1,0],[143,103,98,125,1,0],[135,107,96,122,1,0],[126,110,95,118,1,0],[118,113,93,115,1,0],[108,107,83,117,1,0],[97,101,73,120,1,0],[87,94,63,122,1,0],[76,88,53,124,1,0],[83,95,51,125,1,0],[90,102,50,126,1,0],[97,108,48,127,1,0],[104,115,47,128,1,1],[111,122,45,129,1,1],[118,129,44,130,1,1],[125,136,42,131,1,1],[132,143,41,132,1,1],[139,149,39,133,1,1],[146,156,38,134,1,1],[153,163,36,135,1,1],[143,128,34,127,1,1],[132,93,33,119,1,0],[122,57,31,111,1,0],[111,22,29,103,1,0],[105,22,30,101,1,2],[99,21,30,99,1,2],[94,21,31,97,1,2],[88,21,32,94,1,2],[82,20,33,92,1,2],[76,20,33,90,1,2],[70,20,34,88,1,2],[65,19,35,86,1,2],[59,19,36,84,1,2],[53,19,36,82,1,2],[47,18,37,80,1,2],[41,18,38,77,1,2],[36,18,39,75,1,2],[30,17,39,73,1,2],[24,17,40,71,1,2],[33,42,42,77,1,2],[42,67,45,84,1,2],[51,91,47,90,1,0],[60,116,50,97,1,0],[69,141,52,103,1,0],[79,142,51,100,1,0],[89,144,49,97,1,0],[99,145,48,94,1,0],[109,147,47,91,1,1],[119,148,45,88,1,1],[128,150,44,85,1,1],[138,151,42,82,1,1],[148,153,41,79,1,1],[158,154,40,76,1,1],[168,156,38,73,1,1],[178,157,37,70,1,1],[166,152,35,65,1,1],[153,147,32,60,1,1],[138,141,29,55,1,1],[122,135,26,49,1,1],[106,129,23,42,1,1],[92,123,20,37,1,1],[77,117,17,31,1,1],[65,112,15,27,1,1],[53,108,12,22,1,1],[43,103,10,18,1,0],[34,100,9,15,0,0],[30,99,8,14,0,0],[27,97,7,12,0,0],[23,96,7,11,0,0],[19,94,6,9,0,0],[16,93,5,8,0,0],[12,91,4,6,0,0],[8,90,4,5,0,0],[5,88,3,3,0,0],[1,87,2,2,0,0]];
const CV = CONV.map((r, i) => [[2, 2, 58, 58, 58, 58, 58, 58, 58, 59, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 57, 58, 58, 58, 58, 58, 58, 58, 57, 58, 58, 58, 58, 58, 60, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 58, 49, 38, 29, 21, 13, 9, 5, 3, 1, 1][i], ...r.slice(1)]);

// Plot geometry: the 1998 plot area (axis 203 px tall, 387 px wide) scaled by
// K into the viewBox; bar centres at the original x positions.
const K = 1.38, X0 = 270, BASE = 392, AXH = 203 * K, AXW = 387 * K;
const BARS = [
  { key: 'vpeak', cx: 54, label: 'V<sub>peak</sub>' },
  { key: 'ztissue', cx: 144, label: 'Z<sub>tissue</sub>' },
  { key: 'i', cx: 243.5, label: 'I' },
  { key: 'p', cx: 337.5, label: 'P' },
];
// The 1998 "optimal voltage range" band (BIO21/BIO24): y 217.5..304.5 of the
// 640x480 screen against the x axis at y 348, i.e. 43.5..130.5 px above it; its
// edges carry the only two values the original printed: 200 Vp and 500 Vp.
const BAND = { lo: 43.5 * K, hi: 130.5 * K };
const BW = 64;

function barChart({ data, start = 0, band = false, cvLabel = false, hlI = false }) {
  const bx = (b) => X0 + b.cx * K;
  const html = `
    <div class="cv-status" style="${P(640, 150)}" aria-hidden="true"><span class="cv-status__a" data-k="act">unit inactive</span><span class="cv-status__b" data-k="imp" hidden></span></div>
    ${BARS.map((b) => tag(bx(b), BASE + 24, b.label, { cls: `cv-blab cv-blab--${b.key}`, anchor: 'c', hl: `b-${b.key}` })).join('')}
    ${band ? `
      ${tag(640, 186, `<i class="cv-swatch"></i>optimal ${T('voltage', 'voltage')} range of electrosurgical effects`, { cls: 'cv-legend', anchor: 'c' })}
      ${tag(X0 - 14, BASE - BAND.hi, '500&thinsp;V<sub>P</sub>', { cls: 'cv-tick', anchor: 'r', hl: 'hi' })}
      ${tag(X0 - 14, BASE - BAND.lo, '200&thinsp;V<sub>P</sub>', { cls: 'cv-tick', anchor: 'r', hl: 'lo' })}
      ${tag(X0 - 14, BASE - BAND.hi - 44, `excessive<br>${T('carbonization', 'carbonization')}`, { cls: 'cv-zone cv-zone--hi', anchor: 'r', hl: 'hi' })}
      ${tag(X0 - 14, BASE - BAND.lo + 42, `poor<br>${T('cutting', 'cutting')}`, { cls: 'cv-zone cv-zone--lo', anchor: 'r', hl: 'lo' })}` : ''}
    ${cvLabel ? tag(bx(BARS[0]) + BW / 2 + 40, BASE - 58 * K, 'cutting voltage', { cls: 'cv-cvlab', at: 'cvl' }) : ''}`;
  return stageScene({
    cls: `cv--chart${band ? ' cv--band' : ''}`,
    draw: (h) => `
      ${band ? `<rect class="cv-band" x="${X0 - 6}" y="${BASE - BAND.hi}" width="${bx(BARS[0]) - X0 + BW / 2 + 34}" height="${BAND.hi - BAND.lo}" rx="4" data-hl="band"/>
        <path class="cv-bandedge cv-bandedge--hi" d="M${X0 - 6} ${BASE - BAND.hi} h${bx(BARS[0]) - X0 + BW / 2 + 34}" data-hl="hi"/>
        <path class="cv-bandedge cv-bandedge--lo" d="M${X0 - 6} ${BASE - BAND.lo} h${bx(BARS[0]) - X0 + BW / 2 + 34}" data-hl="lo"/>` : ''}
      ${BARS.map((b) => `<rect class="cv-bar cv-bar--${b.key}" data-bar="${b.key}" x="${bx(b) - BW / 2}" y="${BASE}" width="${BW}" height="0" rx="3"/>`).join('')}
      ${h.axes({ x: X0, y: BASE - AXH, w: AXW, h: AXH, cls: 'cv-axes', yTicks: band ? [[BAND.lo / AXH, ''], [BAND.hi / AXH, '']] : [] })}`,
    html,
    onMount(st, api) {
      st.bars = BARS.map((b) => st.svg.querySelector(`[data-bar="${b.key}"]`));
      st.act = st.root.querySelector('[data-k="act"]');
      st.imp = st.root.querySelector('[data-k="imp"]');
      st.stage = api.stage;
      st.clock = -start; st.last = performance.now(); st.reduced = api.reduced;
      const paint = (tau) => {
        // 1998: frames 2..81 at 10 fps, looping; before the chart starts, frame 2.
        let f = tau < 0 ? 0 : (tau * 10) % data.length;
        if (st.reduced) f = tau < 0 ? 0 : 22;              // reduced motion: one still (activated, high impedance)
        const i0 = Math.floor(f), i1 = (i0 + 1) % data.length, u = st.reduced ? 0 : f - i0;
        const a = data[i0], b = data[i1];
        st.bars.forEach((r, k) => {
          const hpx = (a[k] + (b[k] - a[k]) * u) * K;
          r.setAttribute('y', (BASE - hpx).toFixed(1)); r.setAttribute('height', Math.max(0, hpx).toFixed(1));
        });
        const act = a[4] ? 'activated' : 'unit inactive', imp = ['', 'high impedance', 'low impedance'][a[5]];
        if (st.act.textContent !== act) { st.act.textContent = act; st.root.classList.toggle('is-act', !!a[4]); }
        if (st.imp.textContent !== imp) { st.imp.textContent = imp; st.imp.hidden = !imp; }
      };
      st.paint = paint;
      const loop = (now) => {
        const dt = Math.min(0.1, (now - st.last) / 1000); st.last = now;
        // advance while the narration plays, and keep looping after it ends (as the
        // 1998 movies did): the player sets .is-paused only when the learner pauses.
        if (!st.stage.classList.contains('is-paused')) st.clock += dt;
        paint(st.clock);
        st.raf = requestAnimationFrame(loop);
      };
      paint(st.clock);
      st.raf = requestAnimationFrame(loop);
    },
    onUpdate(st, t) { st.clock = t - start; },   // narration time drives the chart (also when scrubbing)
    onDestroy(st) { cancelAnimationFrame(st.raf); },
  });
}

/* ------------------------------------------------------------------ clips */
const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });
const clips = {
  // BIO16 (sound channel 1: bio18 then bio19)
  bio18: c('34e52677409b76df.wav', 3.5, 'BIO16', 'bio18', [
    [0.41, 3.45, 'Recall that power is equal to voltage times current.'],
  ], [[0.95, 'p', 2.1], [2.1, 'v', 3.0], [3.0, 'i', 3.5]]),
  bio19: c('7103597f2c9e8527.wav', 9.751, 'BIO16', 'bio19', [
    [0.1, 3.93, 'We can see that power is directly proportional to both voltage and current,'],
    [4.68, 9.43, 'so what happens to the voltage and current output levels during electrosurgery?'],
  ], [[0.8, 'p', 2.8], [2.85, 'v', 4.3], [3.45, 'i', 4.3], [4.68, 'q']]),
  // BIO17 "Bio-9"
  bio9: c('a3fd962225e1d828.wav', 25.914, 'BIO17', 'Bio-9', [
    [1.12, 5.31, 'The cutting of tissue will only occur if arcs are produced at the active electrode.'],
    [6.2, 9.66, 'These arcs require an output voltage of at least 200 volts peak.'],
    [10.84, 15.9, 'A problem which impacts the reproducibility of coagulation depth and cut quality'],
    [15.9, 20.6, 'with conventional electrosurgical units is the dependence of the output voltage'],
    [20.6, 24.46, 'on the internal impedance of the generator and the tissue impedance.'],
  ], [[3.9, 'arc'], [8.0, 'l1'], [19.0, 'l2'], [21.0, 'zs', 23.1], [23.2, 'zt']]),
  // BIO18 "bio21"
  bio21: c('ddd94955529be7ce.wav', 26.262, 'BIO18', 'bio21', [
    [0.0, 3.0, 'The higher the internal impedance of a particular generator,'],
    [3.58, 6.96, 'the higher the dependence of the output voltage on the output current.'],
    [7.76, 11.0, 'Also, the tissue impedance presented to the active electrode'],
    [11.0, 14.25, 'will vary with the density of the tissue being cut.'],
    [14.92, 17.4, 'This variation also causes fluctuations'],
    [17.4, 19.97, 'in the output voltage of a conventional ESU.'],
    [21.0, 25.73, 'The equation below describes the dependence of the output voltage on these other factors.'],
  ], [[0.6, 'zs', 3.0], [4.9, 'vout', 7.0], [8.0, 'l1'], [8.8, 'zt'], [11.3, 'vary'], [17.6, 'vout', 20.0], [21.0, 'eq']]),
  // BIO19 "bio22"
  bio22: c('4bf7c17fbdc00702.wav', 10.001, 'BIO19', 'bio22', [
    [0.2, 3.65, 'The graph below illustrates fluctuations in the output current'],
    [3.91, 5.6, 'during one electrosurgical cut'],
    [6.3, 9.65, 'and the influence these fluctuations have on the output voltage.'],
  ], [[3.3, 'b-i', 5.6], [8.6, 'b-vpeak']]),
  // BIO20 "bio23" + "Bio-13"
  bio23: c('611fdc664e277c75.wav', 3.0, 'BIO20', 'bio23', [
    [0.92, 2.95, 'Can you think of a problem with this arrangement?'],
  ]),
  bio13: c('bba192dbdcf8991d.wav', 9.195, 'BIO20', 'Bio-13', [
    [0.0, 4.17, 'A varying output voltage could produce undesirable surgical effects,'],
    [4.57, 8.63, 'such as poor or no cutting effect or carbonization of the tissue.'],
  ], [[0, 'ans'], [0.2, 'b-vpeak']]),
  // BIO21 "bio25"
  bio25: c('65dae50d1ba7fb8e.wav', 16.501, 'BIO21', 'bio25', [
    [0.0, 6.05, 'If the voltage rises above 500 volts peak, the tissue will become increasingly carbonized.'],
    [7.08, 11.84, 'If the voltage decreases below 200 volts peak, arc generation may cease,'],
    [12.27, 16.24, 'thus rendering the active electrode incapable of cutting tissue effectively.'],
  ], [[1.3, 'hi', 6.6], [7.6, 'lo']]),
  // BIO23 "bio28"
  bio28: c('01ca97f3fea545d8.wav', 8.251, 'BIO23', 'bio28', [
    [0.33, 4.0, 'A less cumbersome system employs tissue density feedback control'],
    [4.31, 8.2, 'to automatically adjust the power according to changes in tissue density.'],
  ], [[2.8, 'fb'], [7.2, 'l1']]),
  // BIO24 "bio29"
  bio29: c('c7ff01a24566116f.wav', 17.752, 'BIO24', 'bio29', [
    [0.0, 3.2, 'Unlike the conventional ESU described earlier,'],
    [3.57, 7.46, 'the output voltage is automatically controlled with the use of feedback circuitry.'],
    [8.17, 13.73, 'In this case, a constant output voltage level, sufficient for arcing, is maintained'],
    [14.0, 17.7, 'while the current is varied according to the changes in tissue impedance.'],
  ], [[3.6, 'b-vpeak', 7.4], [8.9, 'b-vpeak', 13.7], [8.9, 'cvl'], [14.4, 'b-i'], [16.8, 'b-ztissue']]),
};

/* ------------------------------------------------------------------ glossary (1998 TERMS, verbatim; codes in brackets) */
const glossary = {
  generator: { code: 'G1' },
  power: { code: 'P2' },
  electrosurgery: { code: 'E1' },
  voltage: { code: 'V1' },
  current: { code: 'C7' },
  impedance: { code: 'I1' },
  arc: { code: 'A4' },
  cutting: { code: 'C9' },
  esu: { code: 'E3' },
  circuit: { code: 'C4' },
  activeElectrode: { code: 'A1' },
  electrode: { code: 'E2' },
  desiccation: { code: 'D1' },
  conventional: { code: 'C11' },
  carbonization: { code: 'C3' },
  coagulation: { code: 'C5' },
};

/* ------------------------------------------------------------------ steps (one per 1998 movie, NEXT order) */
const BACKDROP = 'img/area_biomed.jpg';
const steps = [
  {
    id: 'intro', movie: 'BIO15', title: 'The power setting: a key variable',
    heading: 'Conventional vs. Constant-Voltage Generators',
    video: { src: 'BIO15.mp4', w: 216, h: 168, dur: 18.233, source: 'BIO15.mov', backdrop: BACKDROP, captions: [
      [1.3, 4.3, 'By now, you will appreciate the significance'],
      [4.3, 6.66, 'of the power setting in an electrosurgical procedure.'],
      [7.63, 11.74, 'As mentioned earlier, the power setting on an ESU is a key variable'],
      [12.02, 13.39, 'under the surgeon’s control.'],
      [14.54, 17.84, 'Thus, it is desirable to gain a working knowledge of this variable.'],
    ] },
    // 1998 linked "Generators" (G1), "power" (P2) and "electrosurgery"; the
    // latter pointed at E3 (the ESU entry), linked here to E1 "Electrosurgery".
    slide: [
      { text: 'Conventional vs. Constant-Voltage [[Generators|generator]]' },
      { text: 'The control of the [[power|power]] setting is a key variable in [[electrosurgery|electrosurgery]]' },
    ],
    alt: 'Original 1998 video: an electrosurgical unit front panel and its power setting display.',
  },
  {
    id: 'pvi', movie: 'BIO16', title: 'Power, voltage and current',
    heading: 'Power, Voltage, and Current in Electrosurgery',
    clips: ['bio18', 'bio19'],
    scene: powerScene(),
    slide: [
      { text: 'P = VI = I²R = V²/R', formula: true },
      { text: 'What happens to the [[voltage|voltage]] and [[current|current]] output levels during [[electrosurgery|electrosurgery]]?', at: 'q' },
    ],
    alt: 'The formula P = VI = I squared R = V squared over R; power, voltage and current light up as they are named, then the question: what happens to the voltage and current output levels during electrosurgery?',
  },
  {
    id: 'arc', movie: 'BIO17', title: 'Effect of impedance on arc production',
    heading: 'Effect of Impedance on Arc Production',
    clips: ['bio9'],
    scene: impedancePicture(),
    slide: [
      { text: '- 200 V peak is required to produce an [[arc|arc]] for [[cutting|cutting]].', at: 'l1' },
      { text: '- Conventional [[ESU’s|esu]] output [[voltage|voltage]] is dependent on the internal and external [[impedances|impedance]].', at: 'l2' },
    ],
    alt: 'An electrosurgical unit connected by its active and return cables to a patient. The impedances of the circuit are labelled: Zs inside the unit, Za at the active electrode, Zt in the tissue and Zc at the dispersive electrode. An arc forms at the electrode tip.',
  },
  {
    id: 'schematic', movie: 'BIO18', title: 'Output voltage and circuit impedances',
    heading: 'Output Voltage and Circuit Impedances',
    clips: ['bio21'],
    scene: schematic(),
    slide: [
      { text: 'schematic representation of electrosurgical [[circuit|circuit]]' },
      { text: 'The tissue [[impedance|impedance]], Z<sub>tissue</sub>, presented to the [[active electrode|activeElectrode]] will vary with the density of the tissue being cut. This variation causes fluctuations in the output [[voltage|voltage]], V<sub>Output</sub>, of a conventional [[ESU|esu]].', at: 'l1' },
      { text: 'This equation shows the output [[voltage’s|voltage]] dependence on the tissue [[impedance|impedance]] and therefore the dependence on tissue density.', at: 'eq' },
    ],
    alt: 'Schematic of the electrosurgical circuit: inside the ESU, a source Vs in series with the internal impedance Zs; the output voltage Vout is taken across the tissue impedance Ztissue, which varies with tissue density. Equation: Vout equals Vs times Ztissue divided by Zs plus Ztissue.',
  },
  {
    id: 'graph', movie: 'BIO19', title: 'Output voltage and tissue density',
    heading: 'Dependence of Output Voltage on Tissue Density',
    clips: ['bio22'],
    scene: barChart({ data: CONV, start: 3 }),
    slide: [{ text: 'Dependence of Output [[Voltage|voltage]] on Tissue Density in [[conventional electrosurgery|conventional]]' }],
    alt: 'Animated bar chart, conventional electrosurgery, during one cut: bars for peak voltage, tissue impedance, current and power. When the unit is activated and the tissue impedance is high, the peak voltage is high; at low impedance it falls.',
  },
  {
    id: 'problem', movie: 'BIO20', title: 'A problem with this arrangement',
    heading: 'Can you think of a problem with this arrangement ?',
    clips: ['bio23', 'bio13'],
    scene: barChart({ data: CONV, start: 2.1 }),
    slide: [{ text: 'A varying output [[voltage|voltage]] could produce undesired surgical effects.', at: 'ans' }],
    alt: 'The same animated bar chart: in a conventional unit the peak output voltage rises and falls with the tissue impedance.',
  },
  {
    id: 'range', movie: 'BIO21', title: 'The optimal voltage range',
    heading: 'Can you think of a problem with this arrangement ?',
    clips: ['bio25'],
    scene: barChart({ data: CONV, start: 1, band: true }),
    alt: 'The bar chart with the optimal voltage range for electrosurgical effects marked between 200 V peak and 500 V peak. In a conventional unit the peak voltage leaves the band: above it, excessive carbonization; below it, poor cutting.',
  },
  {
    id: 'discussion', movie: 'BIO22', title: 'Discussion: reproducible cutting',
    heading: 'Discussion',
    video: { src: 'BIO22.mp4', w: 216, h: 168, dur: 32.633, source: 'BIO22.mov', backdrop: BACKDROP, captions: [
      [0.62, 4.05, 'Reproducible cutting becomes a challenge when faced with this problem.'],
      [4.87, 8.65, 'Furthermore, if the non-arcing electrode comes into contact with tissue,'],
      [9.18, 12.9, 'the existing current flow will heat the tissue and cause unwanted desiccation.'],
      [13.0, 15.1, 'To offset this decrease in voltage,'],
      [15.2, 19.09, 'the power setting can be readjusted for different types of tissue.'],
      [19.78, 24.86, 'However, this tends to lead the surgeon to use a higher power setting to cover all cases.'],
      [25.98, 28.39, 'For a number of safety reasons that will be outlined,'],
      [28.73, 32.5, 'it is desirable to keep the power setting to as low a setting as possible.'],
    ],
    // 1998: the second paragraph appears when the movie time passes 800 ticks (13.3 s).
    beats: [[13.33, 'd2']] },
    slide: [
      { text: 'Reproducible [[cutting|cutting]] becomes a challenge when faced with this problem. Furthermore, if the non-arcing [[electrode|electrode]] comes into contact with tissue, the existing [[current|current]] flow will heat the tissue and cause unwanted [[desiccation|desiccation]].' },
      { text: 'To offset this decrease in [[voltage|voltage]], the [[power|power]] setting can be adjusted for different types of tissue, this tends to lead the surgeon to use a higher [[power|power]] setting to cover all cases. For a number of safety reasons that will be outlined, it is desirable to keep the [[power|power]] setting to as low a setting as possible.', at: 'd2' },
    ],
    alt: 'Original 1998 video: an electrode cutting tissue.',
  },
  {
    id: 'feedback', movie: 'BIO23', title: 'Tissue density feedback',
    heading: 'Tissue density feedback for constant voltage output',
    clips: ['bio28'],
    scene: schematic({ feedback: true }),
    slide: [{ text: 'Constant [[voltage|voltage]] units employ tissue density circuitry to automatically adjust the [[power|power]] according to changes in tissue density.', at: 'l1' }],
    alt: 'The same schematic with a power control circuit added inside the ESU: a feedback line runs from the tissue impedance Ztissue back to the power control circuit.',
  },
  {
    id: 'constant', movie: 'BIO24', title: 'The constant-voltage system',
    heading: 'Constant Voltage Tissue Density Feedback System',
    clips: ['bio29'],
    // 1998: frames 3-81 (the constant-voltage loop) play while the narration
    // runs; the loop after it (frames 82-162) reuses the conventional bars,
    // a slip of the original. The constant-voltage loop is kept throughout.
    scene: barChart({ data: CV, start: 1.1, band: true, cvLabel: true }),
    alt: 'The bar chart for a constant-voltage unit: while activated, the peak voltage stays at one level inside the optimal 200 to 500 V peak band, while the tissue impedance, current and power vary.',
  },
  {
    id: 'held', movie: 'BIO25', title: 'Arc intensity held constant',
    heading: 'Constant Voltage Tissue Density Feedback System',
    video: { src: 'BIO25.mp4', w: 216, h: 168, dur: 16.5, source: 'BIO25.mov', backdrop: BACKDROP, captions: [
      [0.74, 2.91, 'This produces a varying power output,'],
      [3.34, 7.95, 'and is why these units define a peak power setting rather than a static power setting.'],
      [9.28, 11.74, 'Electric arc intensity is held constant,'],
      [12.05, 16.21, 'and cutting quality is maintained regardless of the tissue impedance encountered.'],
    ] },
    slide: [{ text: 'Electric [[arc|arc]] intensity is held constant and the [[cutting|cutting]] quality is maintained regardless of the tissue [[impedance|impedance]] encountered.' }],
    alt: 'Original 1998 video: an electrode cutting tissue under fluid.',
  },
  {
    id: 'applications', movie: 'BIO26', title: 'Depth of coagulation; TCRE and TURP',
    heading: 'Constant Voltage Tissue Density Feedback System',
    video: { src: 'BIO26.mp4', w: 216, h: 168, dur: 27.667, source: 'BIO26.mov', backdrop: BACKDROP, captions: [
      [0.0, 2.6, 'The automatic regulation of the output voltage'],
      [2.93, 6.85, 'also ensures that the depth of coagulation will remain relatively constant,'],
      [7.5, 10.5, 'independent of cutting depth, for a given power setting.'],
      [11.5, 15.4, 'Procedures that involve fluid media and widely varying tissue densities,'],
      [15.97, 19.58, 'such as transcervical endometrial resection (TCRE)'],
      [19.98, 22.2, 'and transurethral resection of the prostate (TURP),'],
      [22.77, 27.36, 'particularly benefit from the constant-voltage feedback configuration.'],
    ] },
    slide: [
      { text: 'The automatic regulation of the output [[voltage|voltage]] also ensures that the depth of [[coagulation|coagulation]] will remain relatively constant, independent of [[cutting|cutting]] depth, for a given [[power|power]] setting.' },
      { text: 'Procedures that involve fluid media and widely varying tissue densities, such as transcervical endometrial resection (TCRE) and transurethral resection of the prostate (TURP), particularly benefit from the constant-voltage feedback configuration.' },
    ],
    alt: 'Original 1998 video: endoscopic view of resection in a fluid medium.',
  },
];

export default {
  id: 'constant-voltage',
  progressId: 'lab.esu.cv',
  cover: 'img/lesson_esu.jpg',
  css: new URL('./constant-voltage.css', import.meta.url).href,
  sourceNote: 'Narration, video and on-screen text from the 1998 disc (BIO15–BIO26). Bar charts redrawn from the 1998 score, frame by frame. Captions transcribed from the original audio.',
  glossary,
  clips,
  steps,
};
