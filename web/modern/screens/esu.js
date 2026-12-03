// ESU: the interactive electrosurgical unit from the 1998 BIOMED movie,
// re-presented as a live instrument. Behaviour follows the original Lingo
// (BIOMED movie + score scripts); presentation is new.
//
// Lingo -> 2026 mapping (see the report in the PR / README for detail):
//   frames 1/2/3/5/15        -> state { esuOn, scopeOn }  (15 = both on = usable)
//   `forced` on every entry  -> blend (forced coag) is the power-up coag mode
//   field "power" (30)       -> power: 0..100, step 5, one step per click (+ at 100 / - at 0 are no-ops)
//   `frequency` heights      -> trace amplitude proportional to power
//   member 30 (cut) script   -> yellow / forward: pure cut, loops sound "cut"; nothing when power = 0
//   member 33 (coag) script  -> blue / backward: current coag mode (blend or spray), loops sound "coag"
//   cut/coag handlers        -> while keyed: waveform, mode light, mode key and mode text; on release: flat line, lights off
//   sprite 25/15/16          -> panel keys cut / blend / coag (blend+coag set the coag waveform; cut only highlights)
//   score sound 992 (frame 1)-> intro narration `intESU`
//   `next` sets ginteractive -> ctx.progress.set('lab.model')

import { createTransport } from '../lib/transport.js';

export const title = 'Interactive ESU model';

const PROGRESS_ID = 'lab.model';
const TONES_KEY = 'aes2026.esu.tones';
const STEP = 5, PMIN = 0, PMAX = 100, PDEFAULT = 30;

// Overlay geometry, in % of the web renders. Measured from the source pixels:
//   img/esu_unit.jpg   = modern/gen/esu_front_v2.png crop (0,55)-(2048,995), edge-padded 56px left/right -> 2160x940
//   img/esu_pencil.jpg = modern/gen/esu_pencil_v1.png crop (60,225)-(2400,655), edge-padded 80px left -> 2420x430
const U = {
  wells: [
    { l: 11.57, t: 20.21, w: 12.69, h: 29.79 },
    { l: 29.58, t: 20.21, w: 13.01, h: 29.79 },
    { l: 47.78, t: 20.21, w: 12.87, h: 29.79 },
  ],
  display: { l: 66.06, t: 12.98, w: 24.95, h: 25.53 },
  up: { l: 68.94, t: 41.49, w: 7.31, h: 15.53 },
  down: { l: 81.02, t: 41.49, w: 7.31, h: 15.53 },
  power: { l: 8.84, t: 66.17, w: 8.47, h: 18.83 },
  ret: { l: 62.87, t: 66.17, w: 12.27, h: 18.4 },
  act: { l: 79.03, t: 66.17, w: 12.13, h: 18.4 },
  bandTop: 61.17,
};
const P = {
  cut: { l: 33.22, t: 17.2, w: 5.42, h: 11.4 },
  coag: { l: 40.17, t: 17.2, w: 5.62, h: 11.4 },
  tip: { x: 5.79, y: 37.9 },
};

const MODES = {
  cut: { id: 'cut', legend: 'cut', name: 'Pure cut', member: 983, duty: '100%', dutyNote: 'continuous', peak: 1, peakLabel: 'Reference', amp: 0.72 },
  blend: { id: 'blend', legend: 'blend', name: 'Blend', member: 984, duty: '6–100%', dutyNote: 'set by coag level', peak: 2, peakLabel: 'Higher', amp: 0.86 },
  spray: { id: 'spray', legend: 'coag', name: 'Spray coag', member: 985, duty: '6%', dutyNote: 'as low as', peak: 3, peakLabel: 'Highest', amp: 1 },
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (r) => `left:${r.l}%;top:${r.t}%;width:${r.w}%;height:${r.h}%`;

/** Director richtext -> paragraphs (\r\r = paragraph, \r = soft break). */
function paragraphs(text) {
  return String(text || '').split(/\r\s*\r/).map((p) => p.replace(/\t/g, ' ').replace(/\r/g, ' ').replace(/\s{2,}/g, ' ').trim()).filter(Boolean);
}
/** Mode text: first paragraph is the title (its soft-break lines = title / subtitle). */
function modeText(text) {
  const [head, ...rest] = String(text || '').split(/\r\s*\r/);
  const lines = head.split('\r').map((s) => s.replace(/\t/g, ' ').replace(/\s{2,}/g, ' ').trim()).filter(Boolean);
  return { title: lines[0] || '', subtitle: lines[1] || '', body: paragraphs(rest.join('\r\r')) };
}

function ensureStyles() {
  const id = 'esu-styles';
  let link = document.getElementById(id);
  if (link) return Promise.resolve();
  link = document.createElement('link');
  link.id = id; link.rel = 'stylesheet';
  link.href = new URL('../styles/esu.css', import.meta.url).href;
  const ready = new Promise((r) => { link.onload = r; link.onerror = r; setTimeout(r, 2500); });
  document.head.append(link);
  return ready;
}

// ---------------------------------------------------------------- 7-segment
const SEGS = {
  a: '4,2.5 5.6,0.9 14.4,0.9 16,2.5 14.4,4.1 5.6,4.1',
  g: '4,18 5.6,16.4 14.4,16.4 16,18 14.4,19.6 5.6,19.6',
  d: '4,33.5 5.6,31.9 14.4,31.9 16,33.5 14.4,35.1 5.6,35.1',
  f: '2.5,4 4.1,5.6 4.1,14.9 2.5,16.5 0.9,14.9 0.9,5.6',
  b: '17.5,4 19.1,5.6 19.1,14.9 17.5,16.5 15.9,14.9 15.9,5.6',
  e: '2.5,19.5 4.1,21.1 4.1,30.4 2.5,32 0.9,30.4 0.9,21.1',
  c: '17.5,19.5 19.1,21.1 19.1,30.4 17.5,32 15.9,30.4 15.9,21.1',
};
const DIGITS = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
function sevenSeg(n = 3) {
  let g = '';
  for (let i = 0; i < n; i++) {
    g += `<g transform="translate(${i * 25} 0) skewX(-7)" data-digit="${i}">${Object.entries(SEGS).map(([k, pts]) => `<polygon data-seg="${k}" points="${pts}"/>`).join('')}</g>`;
  }
  return `<svg class="esu-seg" viewBox="-2 -1 ${n * 25 - 2} 37.5" aria-hidden="true" focusable="false">${g}</svg>`;
}
function paintSeg(svg, value) {
  const s = value == null ? '' : String(value);
  const chars = s.padStart(3, ' ').slice(-3);
  svg.querySelectorAll('[data-digit]').forEach((g, i) => {
    const on = DIGITS[chars[i]] || '';
    g.querySelectorAll('[data-seg]').forEach((p) => p.classList.toggle('on', on.includes(p.dataset.seg)));
  });
}

// ---------------------------------------------------------------- tones
// The original activation sounds (members 977 `cut`, 978 `coag`, both looped)
// played gaplessly through Web Audio, with a short envelope so they never click.
function createTones(urls) {
  let ac = null, gain = null, src = null;
  const buffers = {}, pending = {};
  let want = null;
  const ensure = () => {
    if (ac) return ac;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ac = new AC();
    gain = ac.createGain(); gain.gain.value = 0; gain.connect(ac.destination);
    for (const [k, url] of Object.entries(urls)) {
      pending[k] = fetch(url).then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b)).then((buf) => { buffers[k] = buf; if (want === k && !src) start(k); }).catch(() => {});
    }
    return ac;
  };
  function start(k) {
    want = k;
    if (!ensure()) return;
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    stopNow();
    const buf = buffers[k];
    if (!buf) return; // starts when decoded, if still wanted
    src = ac.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(gain);
    const t = ac.currentTime;
    gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(0.9, t + 0.015);
    src.start(t);
  }
  function stopNow() { if (src) { try { src.stop(); } catch {} src.disconnect(); src = null; } }
  function stop() {
    want = null;
    if (!ac || !src) return;
    const s = src, t = ac.currentTime; src = null;
    gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(gain.gain.value, t); gain.gain.linearRampToValueAtTime(0, t + 0.04);
    try { s.stop(t + 0.05); } catch {}
  }
  return { prime: ensure, start, stop, destroy() { stop(); try { ac?.close(); } catch {} ac = null; } };
}

// ---------------------------------------------------------------- scope
// Phosphor-style oscilloscope: a beam sweeps left-to-right drawing the signal,
// the canvas fades with a persistence time constant, glow is additive.
function createScope(host, signal, { reduced }) {
  const grid = host.querySelector('[data-scope-grid]');
  const beam = host.querySelector('[data-scope-beam]');
  const g = grid.getContext('2d');
  const b = beam.getContext('2d');
  let W = 0, H = 0, dpr = 1, raf = 0, last = 0, u = 0, intensity = 0, dirty = true;
  const SWEEP = 0.42;     // s per sweep
  const TAU = 0.32;       // phosphor persistence
  const DIV_X = 10, DIV_Y = 8;

  function size() {
    const r = host.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
    for (const c of [grid, beam]) { c.width = W; c.height = H; }
    alloc(); drawGrid(); dirty = true;
  }
  function drawGrid() {
    g.clearRect(0, 0, W, H);
    const on = signal().scopeOn;
    const a = on ? 1 : 0.45;
    g.lineWidth = Math.max(1, dpr * 0.75);
    g.strokeStyle = `rgba(120, 220, 200, ${0.1 * a})`;
    g.beginPath();
    for (let i = 1; i < DIV_X; i++) { const x = Math.round((i * W) / DIV_X) + 0.5; g.moveTo(x, 0); g.lineTo(x, H); }
    for (let j = 1; j < DIV_Y; j++) { const y = Math.round((j * H) / DIV_Y) + 0.5; g.moveTo(0, y); g.lineTo(W, y); }
    g.stroke();
    // centre axes with minor ticks
    g.strokeStyle = `rgba(140, 235, 215, ${0.22 * a})`;
    g.beginPath();
    const cx = Math.round(W / 2) + 0.5, cy = Math.round(H / 2) + 0.5;
    g.moveTo(cx, 0); g.lineTo(cx, H); g.moveTo(0, cy); g.lineTo(W, cy);
    const t = 4 * dpr;
    for (let i = 0; i <= DIV_X * 5; i++) { const x = Math.round((i * W) / (DIV_X * 5)) + 0.5; g.moveTo(x, cy - t); g.lineTo(x, cy + t); }
    for (let j = 0; j <= DIV_Y * 5; j++) { const y = Math.round((j * H) / (DIV_Y * 5)) + 0.5; g.moveTo(cx - t, y); g.lineTo(cx + t, y); }
    g.stroke();
  }

  // Normalised waveform at screen position x (0..1), as drawn by the 1998
  // bitmaps: Cutfl (continuous sine), Coag1 (blend bursts), Coag2 (spray spikes).
  function wave(mode, x) {
    if (mode === 'cut') return Math.sin(2 * Math.PI * 12 * x);
    if (mode === 'blend') {
      const T = 1 / 3, l = ((((x - 0.11) % T) + T) % T) / T, on = 0.5;
      if (l >= on) return 0;
      const env = Math.min(1, l / 0.02, (on - l) / 0.02);
      return env * Math.sin(2 * Math.PI * 7 * (l / on));
    }
    if (mode === 'spray') {
      const T = 1 / 5, l = ((((x - 0.05) % T) + T) % T) / T, on = 0.06;
      if (l >= on) return 0;
      const s = l / on;
      return Math.max(-1, Math.min(1, 1.3 * Math.sin(2 * Math.PI * 3 * s) * Math.exp(-3.5 * s)));
    }
    return 0;
  }
  // Phosphor memory: one sample per half CSS pixel, with the time the beam
  // last wrote it. Every frame the whole screen is redrawn with brightness
  // exp(-age / TAU), bucketed into a few alpha levels so it stays cheap. (A
  // destination-out fade would leave 8-bit alpha residue "ghosts".)
  let n = 0, ys = new Float32Array(0), ts = new Float64Array(0);
  function alloc() {
    const step = 0.5 * dpr;
    n = Math.max(2, Math.ceil(W / step) + 1);
    ys = new Float32Array(n).fill(H / 2);
    ts = new Float64Array(n).fill(-1e9);
  }
  const yAt = (sig, x) => {
    const noise = (Math.random() - 0.5) * 0.014;
    const v = sig.mode ? wave(sig.mode, x) * sig.amp : 0;
    return H / 2 - (v + noise) * (H / 2) * 0.92;
  };
  function write(sig, i0, i1, t) {
    for (let i = i0; i <= i1 && i < n; i++) { ys[i] = yAt(sig, i / (n - 1)); ts[i] = t; }
  }
  const LEVELS = 20, CHUNK = 12;
  function render(t, tau, gain) {
    b.globalCompositeOperation = 'source-over';
    b.clearRect(0, 0, W, H);
    if (gain < 0.01) return;
    const paths = Array.from({ length: LEVELS }, () => null);
    const xs = (W - 1) / (n - 1);
    for (let s = 0; s < n - 1; s += CHUNK) {
      const e = Math.min(n - 1, s + CHUNK);
      const age = t - ts[(s + e) >> 1];
      const a = tau === Infinity ? 1 : Math.exp(-age / tau);
      if (a < 0.02) continue;
      const lvl = Math.min(LEVELS - 1, Math.floor(a * LEVELS));
      const p = paths[lvl] || (paths[lvl] = new Path2D());
      p.moveTo(s * xs, ys[s]);
      for (let i = s + 1; i <= e; i++) {
        if (Math.abs(ts[i] - ts[i - 1]) > 0.06) p.moveTo(i * xs, ys[i]);
        else p.lineTo(i * xs, ys[i]);
      }
    }
    b.globalCompositeOperation = 'lighter';
    b.lineJoin = 'round'; b.lineCap = 'round';
    for (let l = 0; l < LEVELS; l++) {
      const p = paths[l];
      if (!p) continue;
      const alpha = ((l + 0.5) / LEVELS) * gain;
      b.strokeStyle = `rgba(40, 220, 190, ${0.15 * alpha})`; b.lineWidth = 7 * dpr; b.stroke(p);
      b.strokeStyle = `rgba(90, 245, 215, ${0.5 * alpha})`; b.lineWidth = 2.4 * dpr; b.stroke(p);
      b.strokeStyle = `rgba(228, 255, 249, ${0.9 * alpha})`; b.lineWidth = 1.05 * dpr; b.stroke(p);
    }
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const t = now / 1000;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    const sig = signal();
    const target = sig.scopeOn ? 1 : 0;
    intensity += (target - intensity) * (1 - Math.exp(-dt / (target ? 0.16 : 0.07)));
    if (reduced()) {
      // Static, fully drawn trace; redrawn only when the signal changes.
      if (!dirty && sig.key === frame.key) return;
      frame.key = sig.key; dirty = false;
      if (sig.scopeOn) write(sig, 0, n - 1, t);
      render(t, Infinity, sig.scopeOn ? 1 : 0);
      return;
    }
    if (target || intensity > 0.01) {
      const i0 = Math.floor(u * (n - 1));
      let u1 = u + dt / SWEEP;
      if (u1 >= 1) { write(sig, i0, n - 1, t); u1 -= 1; write(sig, 0, Math.floor(u1 * (n - 1)), t); }
      else write(sig, i0, Math.floor(u1 * (n - 1)), t);
      u = u1;
    }
    render(t, TAU, intensity);
  }

  const ro = new ResizeObserver(size);
  ro.observe(host);
  size();
  raf = requestAnimationFrame(frame);
  return {
    redrawGrid() { drawGrid(); dirty = true; },
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); },
  };
}

// ---------------------------------------------------------------- screen
export function mount(root, ctx) {
  const { icon, progress } = ctx;
  let alive = true;
  const cleanups = [];
  root.classList.add('esu-screen');
  root.style.visibility = 'hidden';

  Promise.all([ctx.data('BIOMED'), ensureStyles()]).then(([data]) => {
    if (!alive) return;
    root.style.visibility = '';
    build(data.members);
  }).catch((e) => {
    console.error(e);
    root.style.visibility = '';
    root.innerHTML = `<section class="wrap esu-error"><h1>Interactive ESU model</h1><p class="muted">The model could not be loaded.</p></section>`;
  });

  function build(M) {
    const intro = paragraphs(M[893]?.text);           // "This interactive model ... To begin, press the power buttons ..."
    const instr = paragraphs(M[990]?.text);           // "Try changing the power level ... toggle type, forward for cut, backwards for blend/coag."
    const texts = Object.fromEntries(Object.values(MODES).map((m) => [m.id, modeText(M[m.member]?.text)]));
    const snd = { cut: M[977]?.snd, coag: M[978]?.snd, intro: M[992]?.snd, introDur: M[992]?.dur };

    // ---- state (Lingo globals: field "power", gmember/gbuttonmember/...)
    const S = {
      esuOn: false,
      scopeOn: false,
      power: PDEFAULT,          // startMovie: put 30 into field "power"
      coag: 'blend',            // gmember: Coag1 (forced) / Coag2 (spray)
      sel: 'blend',             // highlighted panel key (master picture)
      keyed: null,              // 'cut' | 'coag' while the pencil switch is held
      tones: localStorage.getItem(TONES_KEY) !== 'off',
      done: { power: false, cut: false, blend: false, spray: false, levels: new Set() },
    };
    const ready = () => S.esuOn && S.scopeOn;
    const output = () => (S.keyed && ready() && S.power > 0 ? (S.keyed === 'cut' ? 'cut' : S.coag) : null);
    const shownMode = () => output() || (S.keyed === 'coag' ? S.coag : S.keyed === 'cut' ? 'cut' : S.sel);

    const checklist = [
      { id: 'power', text: 'Power on the scope and the electrosurgical unit.' },
      { id: 'cut', text: 'Press the switch forward (yellow) for pure cut.' },
      { id: 'blend', text: 'Select blend, then press the switch backward (blue).' },
      { id: 'spray', text: 'Select coag, then press backward for spray coagulation.' },
      { id: 'levels', text: 'Change the power level and key again. Watch the peaks.' },
    ];
    const isChecked = (id) => (id === 'levels' ? S.done.levels.size >= 2 : S.done[id]);
    const wasDone = progress.isDone(PROGRESS_ID);

    const rockerHTML = (where) => `
      <div class="esu-rocker" role="group" aria-label="Active electrode switch (press and hold)" aria-describedby="esu-rocker-help-${where}">
        <button class="esu-hold esu-hold--cut" type="button" data-hold="cut" aria-pressed="false">
          <span class="esu-hold__dir" aria-hidden="true">${icon('arrowLeft', { size: 18 })}</span>
          <span class="esu-hold__txt"><strong>Cut</strong><small>forward</small></span>
        </button>
        <button class="esu-hold esu-hold--coag" type="button" data-hold="coag" aria-pressed="false">
          <span class="esu-hold__txt"><strong>Coag</strong><small data-coag-sub>backward &middot; blend</small></span>
          <span class="esu-hold__dir" aria-hidden="true">${icon('arrowRight', { size: 18 })}</span>
        </button>
      </div>
      <p class="esu-keys__help meta" id="esu-rocker-help-${where}">Press and hold to key the output (Space or Enter on a keyboard).</p>
      <p class="esu-status" data-status role="status" aria-live="polite"></p>`;

    root.innerHTML = `
    <div class="esu">
      <header class="esu-head wrap">
        <div class="esu-head__copy">
          <p class="kicker"><span class="esu-pip"></span>Biomed Lab &middot; Interactive model</p>
          <h1 class="esu-head__title display">The electrosurgical unit</h1>
          <div class="esu-head__lead">${intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        </div>
        <div class="esu-head__tools">
          <div class="esu-head__narr" data-narr></div>
          <div class="esu-head__row">
            <button class="btn btn--ghost btn--sm esu-tones" type="button" data-act="tones" aria-pressed="${S.tones}">${icon('volume', { size: 16 })}<span>Output tones</span><span class="esu-tones__state" data-tones-state>${S.tones ? 'On' : 'Off'}</span></button>
            <span class="chip chip--accent" data-done-chip ${wasDone ? '' : 'hidden'}>${icon('check', { size: 14 })}Completed</span>
          </div>
        </div>
      </header>

      <section class="esu-bench-wrap wrap" aria-label="ESU model">
        <div class="esu-bench" data-state>
          <!-- scope -->
          <div class="esu-scope" data-area="scope">
            <div class="esu-scope__bezel">
              <div class="esu-scope__top">
                <span class="esu-scope__name">Oscilloscope</span>
                <button class="esu-scope__power" type="button" data-act="scope" aria-pressed="false" aria-label="Scope power">
                  <span class="esu-led esu-led--green" aria-hidden="true"></span><span>Power</span>
                </button>
              </div>
              <div class="esu-scope__screen" data-scope-host role="img" aria-label="Oscilloscope: off">
                <canvas data-scope-grid aria-hidden="true"></canvas>
                <canvas data-scope-beam aria-hidden="true"></canvas>
                <div class="esu-scope__glass" aria-hidden="true"></div>
                <div class="esu-scope__osd" aria-hidden="true">
                  <span data-osd-status>Standby</span>
                  <span data-osd-mode></span>
                </div>
              </div>
              <dl class="esu-read" aria-live="off">
                <div class="esu-read__cell"><dt>Mode</dt><dd data-r-mode>&mdash;</dd></div>
                <div class="esu-read__cell"><dt>Power</dt><dd><span data-r-power>&mdash;</span><small data-r-power-unit> W</small></dd></div>
                <div class="esu-read__cell"><dt>Duty cycle</dt><dd><small data-r-duty-note></small><span data-r-duty>&mdash;</span></dd></div>
                <div class="esu-read__cell"><dt title="Peak voltage relative to pure cut at the same power">Peak<span class="esu-read__long"> (relative)</span></dt><dd><span class="esu-peak" data-r-peak aria-hidden="true"><i></i><i></i><i></i></span><span data-r-peak-label>&mdash;</span></dd></div>
              </dl>
            </div>
          </div>

          <!-- generator -->
          <figure class="esu-unit" data-area="unit">
            <img src="img/esu_unit.jpg" alt="" width="1600" height="696" decoding="async" fetchpriority="high">
            <div class="esu-unit__over">
              ${['cut', 'blend', 'spray'].map((m, i) => `
                <div class="esu-well" style="${pct(U.wells[i])}" data-well="${m}">
                  <span class="esu-legend esu-legend--${m}">${MODES[m].legend}</span>
                  <span class="esu-led esu-led--${m}" data-led="${m}" aria-hidden="true"></span>
                  <button class="esu-key esu-key--mode" type="button" data-act="mode" data-mode="${m}" aria-pressed="false" aria-label="${m === 'cut' ? 'Cut mode' : m === 'blend' ? 'Blend mode (forced coagulation)' : 'Coag mode (spray coagulation)'}"><span class="esu-key__win"></span></button>
                </div>`).join('')}
              <div class="esu-display" style="${pct(U.display)}" data-display>
                <span class="esu-display__label">power</span>
                ${sevenSeg(3)}
                <span class="esu-display__unit">W</span>
                <output class="visually-hidden" data-power-out aria-live="polite"></output>
              </div>
              <button class="esu-key esu-key--arrow" type="button" style="${pct(U.up)}" data-act="up" aria-label="Increase power by 5">${icon('chevronDown', { size: 22, cls: 'esu-flip' })}</button>
              <button class="esu-key esu-key--arrow" type="button" style="${pct(U.down)}" data-act="down" aria-label="Decrease power by 5">${icon('chevronDown', { size: 22 })}</button>
              <button class="esu-key esu-key--power" type="button" style="${pct(U.power)}" data-act="esu" aria-pressed="false" aria-label="Generator power">
                <svg class="esu-pwr" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v8"/><path d="M6.6 6.8a7.5 7.5 0 1 0 10.8 0"/></svg>
              </button>
              <span class="esu-legend esu-legend--band" style="left:${U.ret.l}%;top:${U.bandTop + 0.7}%;width:${U.ret.w}%">return</span>
              <span class="esu-legend esu-legend--band" style="left:${U.act.l}%;top:${U.bandTop + 0.7}%;width:${U.act.w}%">active</span>
              <span class="esu-socket" style="${pct(U.ret)}" data-socket="return" aria-hidden="true"></span>
              <span class="esu-socket esu-socket--active" style="${pct(U.act)}" data-socket="active" aria-hidden="true"></span>
            </div>
            <figcaption class="visually-hidden">Generator front panel: power key, cut, blend and coag mode keys with indicator lights, power display with up and down keys, return and active sockets.</figcaption>
          </figure>

          <!-- pencil -->
          <div class="esu-pencil" data-area="pencil">
            <div class="esu-pencil__art">
              <img src="img/esu_pencil.jpg" alt="" width="1600" height="284" decoding="async">
              <span class="esu-pencil__hot esu-pencil__hot--cut" style="${pct(P.cut)}" data-hot="cut" aria-hidden="true"></span>
              <span class="esu-pencil__hot esu-pencil__hot--coag" style="${pct(P.coag)}" data-hot="coag" aria-hidden="true"></span>
              <span class="esu-tip" style="left:${P.tip.x}%;top:${P.tip.y}%" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>
            <p class="esu-pencil__cap">${esc(instr[1] || '')}</p>
          </div>

          <!-- keying controls (rocker); on phones the same control docks at the bottom (see rockerHTML) -->
          <div class="esu-keys" data-area="keys">${rockerHTML('bench')}</div>

          <!-- mode description -->
          <article class="esu-desc" data-area="desc" aria-labelledby="esu-desc-title">
            <header class="esu-desc__head">
              <span class="esu-desc__swatch" aria-hidden="true"></span>
              <div>
                <h2 class="esu-desc__title" id="esu-desc-title" data-desc-title></h2>
                <p class="esu-desc__sub" data-desc-sub></p>
              </div>
              <span class="esu-desc__live" data-desc-live aria-hidden="true">Live</span>
            </header>
            <div class="esu-desc__body" data-desc-body></div>
            <div class="esu-desc__wave" aria-hidden="true" data-desc-wave></div>
          </article>

          <section class="esu-try-card" data-area="try" aria-labelledby="esu-try">
            <div class="esu-guide__head">
              <h2 id="esu-try" class="esu-guide__title">Try this</h2>
              <span class="meta num" data-try-count></span>
            </div>
            <ol class="esu-try" role="list">
              ${checklist.map((c, i) => `<li class="esu-try__item" data-try="${c.id}"><span class="check">${icon('check', { size: 12 })}</span><span class="esu-try__n mono">${String(i + 1).padStart(2, '0')}</span><span>${esc(c.text)}</span><span class="visually-hidden" data-try-sr>not done</span></li>`).join('')}
            </ol>
            <p class="esu-guide__done" data-guide-done hidden>${icon('check', { size: 16 })}<span>Model explored. Marked complete in your progress.</span></p>
          </section>
        </div>
      </section>

      <section class="esu-guide wrap" aria-label="About this model">
        <aside class="esu-guide__orig">
          <p class="kicker">From the 1998 disc</p>
          <blockquote class="esu-quote serif">${instr.map((p) => `<p>${esc(p)}</p>`).join('')}</blockquote>
          <div class="esu-guide__nav">
            <a class="btn btn--secondary" href="#/quiz" data-act="next"><span>Next: Biomed Lab exam</span>${icon('arrowRight', { size: 18 })}</a>
            <a class="btn btn--ghost" href="#/">${icon('arrowLeft', { size: 18 })}<span>Course</span></a>
            <a class="btn btn--ghost" href="../index.html?m=BIOMED">${icon('disc', { size: 18 })}<span>1998 original</span></a>
          </div>
        </aside>
      </section>
    </div>`;

    const $ = (s) => root.querySelector(s);
    const $$ = (s) => [...root.querySelectorAll(s)];
    const bench = $('[data-state]');
    // Phone thumb bar. It lives on <body> because the router's .screen is
    // animated with a transform, which would trap position: fixed.
    const mbar = document.createElement('div');
    mbar.className = 'esu-mbar';
    mbar.setAttribute('role', 'region');
    mbar.setAttribute('aria-label', 'Pencil switch');
    mbar.innerHTML = rockerHTML('dock');
    document.body.append(mbar);
    cleanups.push(() => mbar.remove());
    const all = (sel) => [...root.querySelectorAll(sel), ...mbar.querySelectorAll(sel)];
    const segSvg = $('.esu-seg');
    const tones = createTones({ cut: ctx.assets(snd.cut), coag: ctx.assets(snd.coag) });
    cleanups.push(() => tones.destroy());

    // ---- intro narration (score sound channel, frame 1)
    if (snd.intro) {
      const bar = createTransport(ctx.audio, { title: 'Intro narration (1998)' });
      bar.el.classList.add('esu-transport');
      $('[data-narr]').append(bar.el);
      cleanups.push(() => bar.destroy());
      ctx.audio.play([snd.intro], { durations: [snd.introDur] });
    }

    // ---- description panel
    let lastDesc = '';
    function paintDesc(mode, live) {
      const key = mode + (live ? '1' : '0');
      bench.style.setProperty('--mode', `var(--esu-${mode})`);
      $('[data-desc-live]').classList.toggle('is-on', !!live);
      if (key === lastDesc) return;
      const changed = !lastDesc.startsWith(mode);
      lastDesc = key;
      if (!changed) return;
      const t = texts[mode];
      $('[data-desc-title]').textContent = t.title;
      $('[data-desc-sub]').textContent = t.subtitle;
      $('[data-desc-sub]').hidden = !t.subtitle;
      $('[data-desc-body]').innerHTML = t.body.map((p) => `<p>${esc(p)}</p>`).join('');
      $('[data-desc-wave]').innerHTML = miniWave(mode);
    }
    function miniWave(mode) {
      // Tiny static glyph of the waveform shape, beside the original text.
      const pts = [];
      const N = mode === 'spray' ? 1200 : 480;
      for (let i = 0; i <= N; i++) {
        const x = i / N;
        let v = 0;
        if (mode === 'cut') v = Math.sin(2 * Math.PI * 12 * x) * 0.7;
        else if (mode === 'blend') { const T = 1 / 3, l = (((x - 0.11) % T) + T) % T / T; v = l < 0.5 ? Math.sin(2 * Math.PI * 7 * (l / 0.5)) * 0.85 : 0; }
        else { const T = 1 / 5, l = (((x - 0.05) % T) + T) % T / T; v = l < 0.06 ? Math.sin(2 * Math.PI * 3 * (l / 0.06)) * Math.exp(-3.5 * (l / 0.06)) * 1.3 : 0; }
        pts.push(`${(x * 300).toFixed(1)},${(20 - Math.max(-1, Math.min(1, v)) * 17).toFixed(1)}`);
      }
      return `<svg viewBox="0 0 300 40" preserveAspectRatio="none"><polyline points="${pts.join(' ')}"/></svg>`;
    }

    // ---- paint everything from state
    function paint() {
      const out = output();
      const shown = shownMode();
      const m = MODES[shown];
      bench.dataset.esu = S.esuOn ? 'on' : 'off';
      bench.dataset.scope = S.scopeOn ? 'on' : 'off';
      bench.dataset.output = out || '';
      bench.dataset.keyed = S.keyed || '';

      $('[data-act=esu]').setAttribute('aria-pressed', String(S.esuOn));
      $('[data-act=scope]').setAttribute('aria-pressed', String(S.scopeOn));

      // Panel mode keys: selected = backlit; during output the delivered mode is lit (sprite 13).
      const lit = out || S.sel;
      $$('[data-act=mode]').forEach((b) => {
        const mm = b.dataset.mode;
        b.setAttribute('aria-pressed', String(S.esuOn && S.sel === mm));
        b.classList.toggle('is-lit', S.esuOn && lit === mm);
        b.disabled = !S.esuOn;
      });
      // Indicator lights (sprite 24: cutlight / forcedlight / spraylight) only while output.
      $$('[data-led]').forEach((l) => l.classList.toggle('is-on', out === l.dataset.led));
      $$('[data-act=up],[data-act=down]').forEach((b) => { b.disabled = !S.esuOn; });
      $('[data-act=up]').setAttribute('aria-disabled', String(!S.esuOn || S.power >= PMAX));
      $('[data-act=down]').setAttribute('aria-disabled', String(!S.esuOn || S.power <= PMIN));

      // Display (powerswitch member). Blank while the generator is off.
      paintSeg(segSvg, S.esuOn ? S.power : null);
      $('[data-power-out]').textContent = S.esuOn ? `Power ${S.power}` : '';

      // Pencil + rocker.
      all('[data-hold]').forEach((b) => b.setAttribute('aria-pressed', String(S.keyed === b.dataset.hold)));
      $$('[data-hot]').forEach((h) => h.classList.toggle('is-down', S.keyed === h.dataset.hot));
      all('[data-coag-sub]').forEach((n) => { n.textContent = `backward · ${S.coag === 'spray' ? 'spray' : 'blend'}`; });

      // Readouts.
      const has = S.esuOn;
      $('[data-r-mode]').textContent = has ? m.name : '—';
      $('[data-r-power]').textContent = has ? String(S.power) : '—';
      $('[data-r-power-unit]').hidden = !has;
      $('[data-r-duty]').textContent = has ? m.duty : '—';
      $('[data-r-duty-note]').textContent = has && shown === 'spray' ? 'as low as ' : '';
      $('[data-r-peak]').dataset.level = has ? m.peak : 0;
      $('[data-r-peak-label]').textContent = has ? m.peakLabel : '—';
      $('[data-osd-status]').textContent = !S.scopeOn ? '' : out ? 'Output' : S.esuOn ? 'Standby' : 'No signal';
      $('[data-osd-mode]').textContent = S.scopeOn && out ? `${m.name} · ${S.power} W` : '';
      $('[data-scope-host]').setAttribute('aria-label', !S.scopeOn ? 'Oscilloscope: off' : out ? `Oscilloscope: ${m.name} waveform at power ${S.power}, duty cycle ${m.duty}` : 'Oscilloscope: flat line, no output');

      paintDesc(shown, !!out);
      const st = statusText(out);
      all('[data-status]').forEach((n) => { if (n.textContent !== st) n.textContent = st; });
      mbar.dataset.output = out || '';
      paintChecklist();
    }

    let lastStatus = '';
    function statusText(out) {
      let s;
      if (!S.esuOn && !S.scopeOn) s = 'Press the power buttons for the scope and the electrosurgical unit.';
      else if (!S.esuOn) s = 'Scope on. Now power the electrosurgical unit.';
      else if (!S.scopeOn) s = 'Generator on. Now power the scope to see its output.';
      else if (S.keyed && S.power === 0) s = 'Power is at 0: nothing is delivered. Raise the power first.';
      else if (out) s = `${MODES[out].name} keyed at ${S.power} W.`;
      else s = 'Ready. Hold Cut or Coag on the pencil switch.';
      if (s === lastStatus) return s;
      lastStatus = s;
      return s;
    }

    function paintChecklist() {
      let n = 0;
      checklist.forEach((c) => {
        const ok = isChecked(c.id);
        if (ok) n++;
        const li = root.querySelector(`[data-try="${c.id}"]`);
        li.classList.toggle('is-done', ok);
        li.querySelector('.check').classList.toggle('is-done', ok);
        li.querySelector('[data-try-sr]').textContent = ok ? 'done' : 'not done';
      });
      $('[data-try-count]').textContent = `${n} of ${checklist.length}`;
      if (n === checklist.length && !S.completed) {
        S.completed = true;
        progress.set(PROGRESS_ID, true);
        $('[data-guide-done]').hidden = false;
        $('[data-done-chip]').hidden = false;
      }
    }

    // ---- actions (each mirrors one Lingo handler)
    function setEsu(on) {
      if (on === S.esuOn) return;
      release();
      S.esuOn = on;
      if (on) { S.coag = 'blend'; S.sel = 'blend'; } // every path into the live state calls `forced`
      if (S.esuOn && S.scopeOn) S.done.power = true;
      paint();
    }
    function setScope(on) {
      if (on === S.scopeOn) return;
      release();
      S.scopeOn = on;
      if (S.esuOn && S.scopeOn) S.done.power = true;
      scope.redrawGrid();
      paint();
    }
    function setMode(m) {
      if (!S.esuOn) return;
      S.sel = m;
      if (m !== 'cut') S.coag = m; // `forced` -> Coag1, `spray` -> Coag2; `cutting` only swaps the key picture
      if (S.keyed === 'coag') { tones.stop(); startTone(); }
      paint();
    }
    function step(d) {
      if (!S.esuOn) return;
      // Lingo: if power = 100 then no change else +5; if power = 0 then no change else -5.
      if (d > 0 && S.power < PMAX) S.power += STEP;
      if (d < 0 && S.power > PMIN) S.power -= STEP;
      if (output()) S.done.levels.add(S.power);
      if (S.keyed && S.power === 0) tones.stop();
      else if (S.keyed && output()) startTone();
      paint();
    }
    function startTone() {
      if (!S.tones || !output()) return;
      tones.start(S.keyed === 'cut' ? 'cut' : 'coag');
    }
    function key(kind) {
      if (S.keyed) return; // rocker: one direction at a time
      S.keyed = kind;
      const out = output();
      if (out) {
        if (ctx.audio.state === 'playing' || ctx.audio.state === 'loading') ctx.audio.pause(); // puppetSound takes the sound channel
        startTone();
        S.done[out] = true;
        S.done.levels.add(S.power);
      }
      paint();
    }
    function release() {
      if (!S.keyed) return;
      S.keyed = null;
      tones.stop();
      paint();
    }

    // ---- scope
    const scope = createScope($('[data-scope-host]'), () => {
      const out = output();
      return { scopeOn: S.scopeOn, mode: out, amp: out ? (S.power / 100) * MODES[out].amp : 0, key: `${S.scopeOn}${out}${S.power}` };
    }, { reduced: () => ctx.reducedMotion() });
    cleanups.push(() => scope.destroy());

    // ---- events
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b || !root.contains(b)) return;
      const act = b.dataset.act;
      if (act === 'esu') setEsu(!S.esuOn);
      else if (act === 'scope') setScope(!S.scopeOn);
      else if (act === 'mode') setMode(b.dataset.mode);
      else if (act === 'up') step(1);
      else if (act === 'down') step(-1);
      else if (act === 'tones') {
        S.tones = !S.tones;
        try { localStorage.setItem(TONES_KEY, S.tones ? 'on' : 'off'); } catch {}
        b.setAttribute('aria-pressed', String(S.tones));
        $('[data-tones-state]').textContent = S.tones ? 'On' : 'Off';
        if (!S.tones) tones.stop(); else if (S.keyed) startTone();
      } else if (act === 'next') progress.set(PROGRESS_ID, true); // `next` sets ginteractive = 1
    });
    // Unlock Web Audio on the first gesture so the first key-down is instant.
    const prime = () => { tones.prime(); };
    root.addEventListener('pointerdown', prime, { once: true, capture: true });
    root.addEventListener('keydown', prime, { once: true, capture: true });
    mbar.addEventListener('pointerdown', prime, { once: true, capture: true });

    // Press-and-hold: rocker buttons (keyboard + pointer) and the pencil hotspots (pointer).
    const holdTargets = [...all('[data-hold]'), ...$$('[data-hot]')];
    for (const el of holdTargets) {
      const kind = el.dataset.hold || el.dataset.hot;
      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        try { el.setPointerCapture(e.pointerId); } catch {}
        if (el.matches('button')) el.focus({ preventScroll: true });
        key(kind);
      });
      const up = () => { if (S.keyed === kind) release(); };
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('lostpointercapture', up);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    for (const el of all('[data-hold]')) {
      const kind = el.dataset.hold;
      el.addEventListener('keydown', (e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); key(kind); }
        else if (e.key === ' ' || e.key === 'Enter') e.preventDefault();
      });
      el.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (S.keyed === kind) release(); } });
      el.addEventListener('blur', () => { if (S.keyed === kind) release(); });
      el.addEventListener('click', (e) => e.preventDefault());
    }
    const onHide = () => release();
    window.addEventListener('blur', onHide);
    document.addEventListener('visibilitychange', onHide);
    cleanups.push(() => { window.removeEventListener('blur', onHide); document.removeEventListener('visibilitychange', onHide); });

    // Re-render the grid when the theme or DPR changes.
    const mq = matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    const onDpr = () => scope.redrawGrid();
    mq.addEventListener?.('change', onDpr);
    cleanups.push(() => mq.removeEventListener?.('change', onDpr));

    // Debug / verification hook.
    window.__esu = {
      state: S,
      set(patch = {}) {
        if ('esuOn' in patch) setEsu(patch.esuOn);
        if ('scopeOn' in patch) setScope(patch.scopeOn);
        if ('mode' in patch) setMode(patch.mode);
        if ('power' in patch) { S.power = Math.max(PMIN, Math.min(PMAX, Math.round(patch.power / STEP) * STEP)); paint(); }
        if ('keyed' in patch) { if (patch.keyed) key(patch.keyed); else release(); }
        return { ...S, output: output() };
      },
      key, release,
    };
    cleanups.push(() => { delete window.__esu; });

    paint();
  }

  return () => {
    alive = false;
    cleanups.splice(0).reverse().forEach((f) => { try { f(); } catch (e) { console.error(e); } });
  };
}
