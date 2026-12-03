// CASE: an Operating Room video case (#/case/:id, sample: or1).
//
// The 1998 disc played its 320x240 QuickTime clips inside a bitmap TV set with
// a VCR controller, one Director movie per clip, and put the narrated
// whiteboard text in between. Here the whole topic becomes one chaptered
// timeline: archival clips framed at a sensible size (never stretched
// full-bleed) over an ambient backdrop sampled from the footage, narration
// chapters re-set as text cards, captions and an interactive transcript
// generated from the original soundtrack, and the original text as key points.
//
// Content: content/case-or1.js. Styles: styles/case.css (injected here).

import { caseOr1 } from '../content/case-or1.js';

export const title = 'Operating Room case';

const CASES = { or1: caseOr1 };
const PREFS_KEY = 'aes2026.player.v1';
const RATES = [0.75, 1, 1.25, 1.5, 2];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad2 = (n) => String(n).padStart(2, '0');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fmt = (t) => { t = Math.max(0, Math.floor(t + 0.001)); return `${Math.floor(t / 60)}:${pad2(t % 60)}`; };
const spoken = (t) => { t = Math.round(t); const m = Math.floor(t / 60), s = t % 60; return `${m ? `${m} minute${m > 1 ? 's' : ''} ` : ''}${s} second${s === 1 ? '' : 's'}`; };

// Icons this screen needs beyond lib/icons.js (same 24px grid and stroke).
const P = {
  prevCh: '<path d="M6 5v14" /><path d="M18 6l-8.5 6 8.5 6z" fill="currentColor"/>',
  nextCh: '<path d="M18 5v14" /><path d="M6 6l8.5 6L6 18z" fill="currentColor"/>',
  back5: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/><text x="12.5" y="15.6" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none" font-family="system-ui" font-weight="700">5</text>',
  fwd5: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/><text x="11.5" y="15.6" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none" font-family="system-ui" font-weight="700">5</text>',
  cc: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M10.5 10.3a2.3 2.3 0 1 0 0 3.4M17 10.3a2.3 2.3 0 1 0 0 3.4"/>',
  volume: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  volLow: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 9a4 4 0 0 1 0 6"/>',
  mute: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  exitFull: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  keys: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M8 14h8"/>',
  replay: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
  wave: '<path d="M2 12h2.5M21.5 12H19M6 8v8M9.5 5v14M13 9v6M16.5 7v10"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>',
  quote: '<path d="M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6"/>',
};
const ico = (name, size = 20, label = '') => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"'}>${P[name] || ''}</svg>`;

/** Minimal WebVTT parser: [{ start, end, text }]. */
export function parseVTT(src) {
  const toSec = (s) => { const p = s.trim().split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
  const cues = [];
  for (const block of src.replace(/\r/g, '').split(/\n{2,}/)) {
    const lines = block.split('\n');
    const i = lines.findIndex((l) => l.includes('-->'));
    if (i < 0) continue;
    const [a, b] = lines[i].split('-->');
    const text = lines.slice(i + 1).join(' ').trim();
    if (text) cues.push({ start: toSec(a), end: toSec(b.trim().split(/\s+/)[0]), text });
  }
  return cues;
}

function loadPrefs() {
  try { return { volume: 1, muted: false, rate: 1, captions: true, autoplay: true, ...JSON.parse(localStorage.getItem(PREFS_KEY)) }; } catch { return { volume: 1, muted: false, rate: 1, captions: true, autoplay: true }; }
}

function ensureStyles() {
  const href = new URL('../styles/case.css', import.meta.url).href;
  let link = document.querySelector('link[data-case-css]');
  if (!link) {
    link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href });
    link.dataset.caseCss = '';
    document.head.append(link);
  }
  if (link.sheet) return Promise.resolve();
  return new Promise((r) => { link.addEventListener('load', r, { once: true }); link.addEventListener('error', r, { once: true }); setTimeout(r, 1500); });
}

export function mount(root, ctx) {
  const data = CASES[ctx.params[0]];
  if (!data) throw new Error(`No case "${ctx.params[0]}" in this preview`); // router shows the placeholder

  const { icon, progress } = ctx;
  const prefs = loadPrefs();
  const savePrefs = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch {} };
  const offs = [];                          // listener disposers
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); };

  root.classList.add('case');
  root.style.opacity = '0';
  ensureStyles().then(() => { root.style.opacity = ''; });
  document.title = `${data.title} - Aspects of Electrosurgery`;

  // ---------- timeline model ----------
  const ch = data.chapters.map((c, i) => ({ ...c, i, cues: [], start: 0, watched: false, played: 0 }));
  const relayout = () => { let t = 0; for (const c of ch) { c.start = t; t += c.dur; } return t; };
  let total = relayout();
  const stored = progress.get(data.topicId);
  const done0 = !!stored?.done;
  for (const c of ch) c.watched = done0 || !!stored?.watched?.includes(c.id);

  const st = { cur: 0, playing: false, ended: false, started: false, seeking: false, wasPlaying: false };
  let lastCueKey = '';
  let follow = true, userScrollAt = 0;       // transcript follow-along
  let raf = 0, lastGlow = 0;                 // animation loop

  // ---------- markup ----------
  const glossTerms = new Map(data.glossary.map((g) => [g.term, g]));
  const richText = (s) => esc(s).replace(/\[([^\]]+)\]/g, (_, t) => {
    const g = glossTerms.get(t.toLowerCase());
    return g ? `<a class="cs-term" href="#gloss-${g.code}" data-term="${g.code}">${t}</a>` : t;
  });
  const kindLabel = (c) => (c.kind === 'video' ? 'Archival clip' : 'Narration');
  const nClips = ch.filter((c) => c.kind === 'video').length;

  root.innerHTML = `
  <header class="case__head wrap">
    <nav class="case__crumbs meta" aria-label="Breadcrumb">
      <ol role="list">
        <li><a href="#/">Course</a></li>
        <li><span class="case__pip mono">${pad2(data.area.n)}</span>${esc(data.area.name)}</li>
        <li>${esc(data.module.title)}</li>
        <li aria-current="page">Topic ${data.module.topicIndex} of ${data.module.topicCount}</li>
      </ol>
    </nav>
    <div class="case__titlebar">
      <div class="case__titles">
        <p class="kicker">Video case &middot; ${esc(data.area.subtitle)}</p>
        <h1 class="case__title">${esc(data.title)}</h1>
      </div>
      <div class="case__aside">
        <p class="case__standfirst muted">${esc(data.standfirst)}</p>
        <div class="case__facts">
          <span class="chip"><span class="num">${ch.length}</span>&nbsp;chapters</span>
          <span class="chip">${ico('film', 14)}<span class="num">${nClips}</span>&nbsp;archival clips</span>
          <span class="chip num" data-total>${fmt(total)}</span>
          <span class="chip case__status" data-status></span>
        </div>
      </div>
    </div>
  </header>

  <div class="case__grid wrap">
    <section class="cs-player" aria-label="Case player">
      <div class="cs-stage" data-stage tabindex="-1">
        <div class="cs-ambient" aria-hidden="true">
          <img class="cs-ambient__img" src="img/case_theatre.jpg" alt="" decoding="async">
          <canvas class="cs-ambient__glow" width="32" height="24" data-glow></canvas>
          <div class="cs-ambient__shade"></div>
        </div>

        <div class="cs-topbar">
          <span class="cs-tag cs-tag--rec"><span class="cs-tag__dot"></span><span data-tag-kind>1998 archival footage</span></span>
          <span class="cs-tag cs-tag--src mono" data-tag-src></span>
          <span class="cs-topbar__ch" data-topbar-ch></span>
        </div>

        <div class="cs-viewport" data-viewport>
          <div class="cs-frame" data-frame hidden>
            <div class="cs-frame__media" data-media></div>
            <span class="cs-frame__corner cs-frame__corner--tl" aria-hidden="true"></span>
            <span class="cs-frame__corner cs-frame__corner--tr" aria-hidden="true"></span>
            <span class="cs-frame__corner cs-frame__corner--bl" aria-hidden="true"></span>
            <span class="cs-frame__corner cs-frame__corner--br" aria-hidden="true"></span>
          </div>
          <div class="cs-card" data-card hidden>
            <img class="cs-card__img" src="img/case_electrode.jpg" alt="" decoding="async">
            <div class="cs-card__body">
              <p class="cs-card__kicker"><span class="cs-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span data-card-kicker></span></p>
              <div class="cs-card__text" data-card-text></div>
            </div>
          </div>
          <p class="cs-captions" data-captions aria-hidden="true"></p>

          <div class="cs-overlay" data-overlay>
            <div class="cs-overlay__inner" data-overlay-inner></div>
          </div>
          <div class="cs-flash" data-flash aria-hidden="true"></div>
        </div>

        <div class="cs-controls" data-controls>
          <div class="cs-scrub" data-scrub role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="${Math.round(total)}" aria-valuenow="0">
            <div class="cs-scrub__track" data-scrub-track></div>
            <div class="cs-scrub__thumb" data-scrub-thumb></div>
            <div class="cs-scrub__tip" data-scrub-tip hidden><span class="mono" data-tip-time></span><span data-tip-ch></span></div>
          </div>
          <div class="cs-bar">
            <div class="cs-bar__group">
              <button class="cs-btn cs-btn--play" type="button" data-play aria-label="Play">${icon('play', { size: 22 })}</button>
              <button class="cs-btn cs-hide-sm" type="button" data-prev-ch aria-label="Previous chapter" title="Previous chapter (Shift+P)">${ico('prevCh', 18)}</button>
              <button class="cs-btn" type="button" data-back aria-label="Back 5 seconds" title="Back 5 s (J or Left)">${ico('back5', 20)}</button>
              <button class="cs-btn" type="button" data-fwd aria-label="Forward 5 seconds" title="Forward 5 s (L or Right)">${ico('fwd5', 20)}</button>
              <button class="cs-btn cs-hide-sm" type="button" data-next-ch aria-label="Next chapter" title="Next chapter (Shift+N)">${ico('nextCh', 18)}</button>
              <span class="cs-time mono"><span data-time>0:00</span><span class="cs-time__sep">/</span><span data-dur>${fmt(total)}</span></span>
            </div>
            <div class="cs-bar__group cs-bar__group--end">
              <div class="cs-vol">
                <button class="cs-btn" type="button" data-mute aria-label="Mute" title="Mute (M)"></button>
                <input class="cs-vol__range" type="range" min="0" max="1" step="0.05" data-volume aria-label="Volume">
              </div>
              <button class="cs-btn cs-btn--text mono" type="button" data-rate aria-label="Playback speed" title="Speed (&lt; &gt;)"></button>
              <button class="cs-btn" type="button" data-cc aria-label="Captions" aria-pressed="true" title="Captions (C)">${ico('cc', 20)}</button>
              <button class="cs-btn cs-hide-sm" type="button" data-keys aria-label="Keyboard shortcuts" title="Keyboard shortcuts (?)" aria-expanded="false" aria-controls="cs-keys">${ico('keys', 20)}</button>
              <button class="cs-btn" type="button" data-full aria-label="Full screen" title="Full screen (F)"></button>
            </div>
          </div>
        </div>

        <div class="cs-keys" id="cs-keys" data-keys-panel hidden role="dialog" aria-label="Keyboard shortcuts">
          <p class="cs-keys__title">Keyboard</p>
          <dl>
            <div><dt><kbd>Space</kbd> <kbd>K</kbd></dt><dd>Play / pause</dd></div>
            <div><dt><kbd>&larr;</kbd> <kbd>&rarr;</kbd></dt><dd>Back / forward 5 s</dd></div>
            <div><dt><kbd>J</kbd> <kbd>L</kbd></dt><dd>Back / forward 5 s</dd></div>
            <div><dt><kbd>Shift</kbd>+<kbd>P</kbd> <kbd>N</kbd></dt><dd>Previous / next chapter</dd></div>
            <div><dt><kbd>1</kbd>&ndash;<kbd>${ch.length}</kbd></dt><dd>Go to chapter</dd></div>
            <div><dt><kbd>&lt;</kbd> <kbd>&gt;</kbd></dt><dd>Slower / faster</dd></div>
            <div><dt><kbd>M</kbd></dt><dd>Mute</dd></div>
            <div><dt><kbd>C</kbd></dt><dd>Captions</dd></div>
            <div><dt><kbd>F</kbd></dt><dd>Full screen</dd></div>
          </dl>
        </div>
      </div>
      <p class="visually-hidden" aria-live="polite" data-live></p>
    </section>

    <aside class="cs-panel" aria-label="Chapters and transcript">
      <div class="cs-panel__head">
        <h2 class="cs-panel__title">Chapters</h2>
        <label class="cs-switch">
          <input type="checkbox" data-autoplay>
          <span class="cs-switch__ui" aria-hidden="true"></span>
          <span class="cs-switch__label">Auto-advance</span>
        </label>
      </div>
      <ol class="cs-chapters" role="list" data-chapters>
        ${ch.map((c) => `
        <li>
          <button class="cs-chapter" type="button" data-ch="${c.i}" aria-describedby="cs-ch-meta-${c.i}">
            <span class="cs-chapter__n mono">${pad2(c.i + 1)}</span>
            <span class="cs-chapter__main">
              <span class="cs-chapter__title">${esc(c.title)}</span>
              <span class="cs-chapter__meta" id="cs-ch-meta-${c.i}">
                <span class="cs-chapter__kind cs-chapter__kind--${c.kind}">${ico(c.kind === 'video' ? 'film' : 'wave', 13)}${kindLabel(c)}</span>
                <span class="mono">${esc(c.source)}</span>
                <span class="mono" data-ch-dur>${fmt(c.dur)}</span>
                <span class="visually-hidden" data-ch-state></span>
              </span>
            </span>
            <span class="cs-chapter__check" aria-hidden="true">${icon('check', { size: 12 })}</span>
            <span class="cs-chapter__bar" aria-hidden="true"><i data-ch-bar></i></span>
          </button>
        </li>`).join('')}
      </ol>
      <div class="cs-panel__head cs-panel__head--tx">
        <h2 class="cs-panel__title" id="cs-tx-title">Transcript</h2>
        <button class="cs-follow" type="button" data-follow aria-pressed="true">Follow along</button>
      </div>
      <div class="cs-transcript" data-transcript tabindex="0" aria-labelledby="cs-tx-title">
        <p class="cs-transcript__loading meta">Loading transcript&hellip;</p>
      </div>
      <p class="cs-panel__note meta">Transcribed on this device from the 1998 soundtrack with whisper.cpp, then proofread.</p>
    </aside>
  </div>

  <div class="case__more wrap">
    <section class="cs-points" aria-labelledby="cs-points-title">
      <header class="cs-section-head">
        <p class="kicker">From the 1998 screens</p>
        <h2 class="cs-section-title" id="cs-points-title">Key points</h2>
      </header>
      <ol class="cs-points__list" role="list">
        ${data.keyPoints.map((k, n) => {
          const c = ch.find((x) => x.id === k.chapter);
          return `<li class="cs-point">
            <span class="cs-point__n mono">${pad2(n + 1)}</span>
            <p class="cs-point__text">${esc(k.text)}</p>
            <button class="cs-point__jump" type="button" data-jump="${c.i}:${k.at}">
              ${ico('wave', 14)}<span>Hear it in chapter ${c.i + 1}</span><span class="visually-hidden">: ${esc(c.title)}</span>
            </button>
          </li>`;
        }).join('')}
      </ol>
      <p class="cs-points__src meta">Verbatim from the text panels of the 1998 movies ${[...new Set(data.keyPoints.map((k) => ch.find((x) => x.id === k.chapter).movie))].join(' and ')}.</p>
    </section>

    <section class="cs-gloss" aria-labelledby="cs-gloss-title">
      <header class="cs-section-head">
        <p class="kicker">1998 glossary</p>
        <h2 class="cs-section-title" id="cs-gloss-title">Terms in this case</h2>
      </header>
      <div class="cs-gloss__list">
        ${data.glossary.map((g) => `
        <details class="cs-gloss__item" id="gloss-${g.code}">
          <summary><span>${esc(g.label)}</span>${icon('chevronDown', { size: 16 })}</summary>
          <p>${esc(g.def)}</p>
        </details>`).join('')}
      </div>
      <a class="link-arrow cs-gloss__all" href="#/glossary"><span>Full glossary</span>${icon('arrowRight', { size: 16 })}</a>
    </section>
  </div>

  <nav class="case__nav wrap" aria-label="Topic sequence">
    <a class="cs-navcard cs-navcard--prev" href="${data.prev.href}">
      <span class="cs-navcard__dir">${icon('arrowLeft', { size: 18 })}<span>${esc(data.prev.sub)}</span></span>
      <span class="cs-navcard__title">${esc(data.prev.title)}</span>
      <span class="cs-navcard__note meta">${esc(data.prev.note)}</span>
    </a>
    <div class="cs-navcard cs-navcard--next">
      <a class="cs-navcard__link" href="${data.next.href}">
        <span class="cs-navcard__dir"><span>${esc(data.next.sub)}</span>${icon('arrowRight', { size: 18 })}</span>
        <span class="cs-navcard__title">${esc(data.next.title)}</span>
      </a>
      <figure class="cs-teaser">
        <blockquote class="cs-teaser__quote serif">${esc(data.next.teaser)}</blockquote>
        <figcaption class="meta">
          <button class="cs-teaser__play" type="button" data-teaser aria-label="Play the 1998 narration of this line">${icon('play', { size: 14 })}</button>
          <span>${data.next.movie} narration, ${Math.round(data.next.dur)} s</span>
        </figcaption>
      </figure>
    </div>
  </nav>
  <p class="case__orig wrap meta"><a href="${data.original.href}">${esc(data.original.label)} ${icon('external', { size: 14 })}</a></p>
  `;

  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const el = {
    stage: $('[data-stage]'), viewport: $('[data-viewport]'), frame: $('[data-frame]'), media: $('[data-media]'), card: $('[data-card]'),
    cardText: $('[data-card-text]'), cardKicker: $('[data-card-kicker]'), captions: $('[data-captions]'), overlay: $('[data-overlay]'),
    overlayInner: $('[data-overlay-inner]'), flash: $('[data-flash]'), glow: $('[data-glow]'),
    tagKind: $('[data-tag-kind]'), tagSrc: $('[data-tag-src]'), topbarCh: $('[data-topbar-ch]'),
    scrub: $('[data-scrub]'), track: $('[data-scrub-track]'), thumb: $('[data-scrub-thumb]'), tip: $('[data-scrub-tip]'),
    tipTime: $('[data-tip-time]'), tipCh: $('[data-tip-ch]'),
    play: $('[data-play]'), prevCh: $('[data-prev-ch]'), nextCh: $('[data-next-ch]'), back: $('[data-back]'), fwd: $('[data-fwd]'),
    time: $('[data-time]'), dur: $('[data-dur]'), mute: $('[data-mute]'), vol: $('[data-volume]'), rate: $('[data-rate]'),
    cc: $('[data-cc]'), keys: $('[data-keys]'), keysPanel: $('[data-keys-panel]'), full: $('[data-full]'),
    controls: $('[data-controls]'), live: $('[data-live]'), autoplay: $('[data-autoplay]'), follow: $('[data-follow]'),
    transcript: $('[data-transcript]'), status: $('[data-status]'), total: $('[data-total]'),
  };
  const chBtns = $$('[data-ch]');

  // ---------- media elements (one per chapter, original files) ----------
  for (const c of ch) {
    let m;
    if (c.kind === 'video') {
      m = document.createElement('video');
      m.src = ctx.video(c.src);
      m.playsInline = true;
      m.setAttribute('playsinline', '');
      m.preload = c.i === 0 || ch[0].kind !== 'video' && c.i === 1 ? 'auto' : 'metadata';
      m.className = 'cs-video';
      m.setAttribute('aria-label', `${c.source}, 1998 operating-room footage: ${c.title}`);
      m.hidden = true;
      m.width = c.w; m.height = c.h;
      el.media.append(m);
    } else {
      m = new Audio();
      m.preload = c.i === 0 ? 'auto' : 'metadata';
      m.src = ctx.assets(c.snd);
    }
    m.disableRemotePlayback = true;
    c.el = m;
  }
  const media = () => ch[st.cur].el;
  const applyAudioPrefs = () => {
    for (const c of ch) { c.el.volume = prefs.volume; c.el.muted = prefs.muted; c.el.playbackRate = prefs.rate; c.el.defaultPlaybackRate = prefs.rate; }
  };
  applyAudioPrefs();

  // ---------- captions / transcript ----------
  Promise.all(ch.map((c) => fetch(c.vtt).then((r) => (r.ok ? r.text() : '')).then((t) => { c.cues = parseVTT(t); }).catch(() => {}))).then(() => {
    if (!root.isConnected) return;
    el.transcript.innerHTML = ch.map((c) => `
      <section class="cs-tx__ch" data-tx-ch="${c.i}">
        <h3 class="cs-tx__head"><span class="mono">${pad2(c.i + 1)}</span> ${esc(c.title)}</h3>
        ${c.cues.map((q, k) => `<button class="cs-tx__cue" type="button" data-cue="${c.i}:${k}"><span class="cs-tx__t mono">${fmt(c.start + q.start)}</span><span class="cs-tx__text">${esc(q.text)}</span></button>`).join('')}
      </section>`).join('');
    lastCueKey = '';
    paint(true);
  });

  // ---------- scrubber ----------
  const buildTrack = () => {
    el.track.innerHTML = ch.map((c) => `<div class="cs-scrub__seg cs-scrub__seg--${c.kind}" style="flex:${c.dur} 1 0"><i data-seg-fill></i></div>`).join('');
  };
  buildTrack();
  let segFills = $$('[data-seg-fill]');

  // ---------- helpers ----------
  const globalTime = () => ch[st.cur].start + (media().currentTime || 0);
  const chapterAt = (t) => { for (let i = ch.length - 1; i >= 0; i--) if (t >= ch[i].start - 1e-6) return i; return 0; };
  const announce = (msg) => { el.live.textContent = ''; requestAnimationFrame(() => { el.live.textContent = msg; }); };

  function flash(name) {
    if (ctx.reducedMotion()) return;
    el.flash.innerHTML = P[name] ? ico(name, 34) : ctx.icon(name, { size: 34 });
    el.flash.classList.remove('is-on'); void el.flash.offsetWidth; el.flash.classList.add('is-on');
  }

  function saveProgress() {
    const ids = ch.filter((c) => c.watched).map((c) => c.id);
    const all = ids.length === ch.length;
    if (progress.isDone(data.topicId)) return;
    if (all) { progress.set(data.topicId, true, { watched: ids }); announce('Case complete. Marked as done in your progress.'); }
    else progress.set(data.topicId, false, { watched: ids });
  }
  function markWatched(c) {
    if (c.watched) return;
    c.watched = true;
    saveProgress();
    paintChapters();
  }

  // ---------- chapter switching ----------
  function show(i) {
    const c = ch[i];
    for (const x of ch) if (x.kind === 'video') x.el.hidden = x !== c;
    el.frame.hidden = c.kind !== 'video';
    el.card.hidden = c.kind === 'video';
    el.stage.dataset.kind = c.kind;
    el.tagKind.textContent = c.kind === 'video' ? '1998 archival footage' : '1998 narration';
    el.tagSrc.textContent = c.kind === 'video' ? `${c.movie} · ${c.source} · ${c.w}×${c.h}` : `${c.movie} · ${c.source}`;
    el.topbarCh.innerHTML = `<span class="mono">${pad2(i + 1)}/${pad2(ch.length)}</span> ${esc(c.title)}`;
    if (c.kind === 'narration') {
      el.cardKicker.textContent = `Chapter ${i + 1} · ${c.title}`;
      el.cardText.innerHTML = c.text.map((p, k) => `<p class="cs-card__p" data-p="${k}">${richText(p.body)}</p>`).join('');
    }
    // Warm up the following chapter.
    const nx = ch[i + 1];
    if (nx && nx.el.preload !== 'auto') nx.el.preload = 'auto';
    if (nx?.kind === 'video' && nx.el.readyState === 0) nx.el.load();
    layout();
    if ('mediaSession' in navigator) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: `${pad2(i + 1)} ${c.title}`, artist: 'Aspects of Electrosurgery (1998)', album: data.title }); } catch {}
    }
  }

  function goto(i, t = 0, { play = st.playing, announceIt = false } = {}) {
    i = clamp(i, 0, ch.length - 1);
    const prev = media();
    if (i !== st.cur) {
      prev.pause();
      st.cur = i;
      show(i);
      if (announceIt) announce(`Chapter ${i + 1}: ${ch[i].title}`);
    }
    if (el.overlay.dataset.kind && el.overlay.dataset.kind !== 'error') { hideOverlay(); st.started = true; }
    const m = media();
    const setT = () => { try { m.currentTime = clamp(t, 0, Math.max(0, (m.duration || ch[i].dur) - 0.05)); } catch {} };
    if (m.readyState >= 1) setT(); else m.addEventListener('loadedmetadata', setT, { once: true });
    st.ended = false;
    if (play) doPlay(); else paint(true);
  }

  function seekGlobal(t, opts) {
    t = clamp(t, 0, total - 0.05);
    const i = chapterAt(t);
    goto(i, t - ch[i].start, opts);
  }

  function doPlay() {
    if (st.ended) { st.ended = false; goto(0, 0, { play: false }); }
    st.playing = true; st.started = true;
    const m = media();
    const p = m.play();
    if (p) p.catch((e) => { if (e.name !== 'AbortError') { st.playing = false; paint(true); } });
    hideOverlay();
    loop();
    paint(true);
    wake();
  }
  function doPause() {
    st.playing = false;
    media().pause();
    paint(true);
    wake();
  }
  const toggle = () => { if (st.playing) { doPause(); flash('pause'); } else { doPlay(); flash('play'); } };

  // Chapter media events.
  for (const c of ch) {
    const m = c.el;
    on(m, 'loadedmetadata', () => {
      if (Number.isFinite(m.duration) && Math.abs(m.duration - c.dur) > 0.05) {
        c.dur = m.duration; total = relayout(); buildTrack(); segFills = $$('[data-seg-fill]');
        el.dur.textContent = fmt(total); el.total.textContent = fmt(total); el.scrub.setAttribute('aria-valuemax', Math.round(total));
        root.querySelectorAll('[data-ch-dur]')[c.i].textContent = fmt(c.dur);
        paint(true);
      }
    });
    // "Watched" = at least 80% of the chapter actually played (seeking to
    // the end does not count).
    let lastT = 0;
    on(m, 'timeupdate', () => {
      if (c.i !== st.cur) return;
      const d = m.currentTime - lastT;
      if (!m.paused && !m.seeking && d > 0 && d < 1.5) c.played += d;
      lastT = m.currentTime;
      if (c.played >= c.dur * 0.8) markWatched(c);
      if (!st.playing) paint();
    });
    on(m, 'seeked', () => { lastT = m.currentTime; });
    on(m, 'seeked', () => { if (c.i === st.cur && !st.playing) { lastGlow = 0; drawGlow(performance.now()); } });
    on(m, 'loadeddata', () => { if (c.i === st.cur) { lastGlow = 0; drawGlow(performance.now()); } });
    on(m, 'waiting', () => { if (c.i === st.cur) el.stage.classList.add('is-buffering'); });
    on(m, 'playing', () => { if (c.i === st.cur) el.stage.classList.remove('is-buffering'); });
    on(m, 'canplay', () => { if (c.i === st.cur) el.stage.classList.remove('is-buffering'); });
    on(m, 'error', () => { if (c.i === st.cur) { st.playing = false; showOverlay('error'); paint(true); } });
    on(m, 'ended', () => {
      if (c.i !== st.cur) return;
      if (c.played >= c.dur * 0.8) markWatched(c);
      if (c.i < ch.length - 1) {
        if (prefs.autoplay && st.playing) goto(c.i + 1, 0, { play: true, announceIt: true });
        else { st.playing = false; showOverlay('next'); paint(true); }
      } else {
        st.playing = false; st.ended = true;
        showOverlay('done');
        paint(true);
      }
    });
    // Keep state honest if the OS (media keys, AirPods) pauses or plays us.
    on(m, 'pause', () => { if (c.i === st.cur && st.playing && !m.ended && !st.seeking) { st.playing = false; paint(true); } });
    on(m, 'play', () => { if (c.i === st.cur && !st.playing) { st.playing = true; st.started = true; hideOverlay(); loop(); paint(true); } });
  }

  // ---------- overlays ----------
  function showOverlay(kind) {
    const c = ch[st.cur];
    let html = '';
    if (kind === 'start') {
      html = `
        <button class="cs-bigplay" type="button" data-ov-play aria-label="Play the case from the beginning">${ctx.icon('play', { size: 34 })}</button>
        <p class="cs-overlay__title">${esc(data.title)}</p>
        <p class="cs-overlay__sub mono">${ch.length} chapters · ${fmt(total)} · original 1998 sound</p>`;
    } else if (kind === 'next') {
      const n = ch[st.cur + 1];
      html = `
        <p class="cs-overlay__kicker">Up next · chapter ${st.cur + 2}</p>
        <p class="cs-overlay__title">${esc(n.title)}</p>
        <div class="cs-overlay__actions">
          <button class="btn btn--primary" type="button" data-ov-next>${ctx.icon('play', { size: 18 })}<span>Play chapter ${st.cur + 2}</span></button>
          <button class="btn btn--ghost cs-ov-ghost" type="button" data-ov-replay>${ico('replay', 18)}<span>Replay</span></button>
        </div>`;
    } else if (kind === 'done') {
      html = `
        <p class="cs-overlay__kicker">${ctx.icon('check', { size: 14 })} Case complete</p>
        <p class="cs-overlay__title">Next: ${esc(data.next.title)}</p>
        <p class="cs-overlay__quote serif">&ldquo;${esc(data.next.teaser)}&rdquo;</p>
        <div class="cs-overlay__actions">
          <a class="btn btn--primary" href="${data.next.href}"><span>Continue</span>${ctx.icon('arrowRight', { size: 18 })}</a>
          <button class="btn btn--ghost cs-ov-ghost" type="button" data-ov-restart>${ico('replay', 18)}<span>Watch again</span></button>
        </div>`;
    } else if (kind === 'error') {
      html = `<p class="cs-overlay__kicker">Playback problem</p><p class="cs-overlay__title">${esc(c.source)} could not be loaded.</p>
        <div class="cs-overlay__actions"><button class="btn btn--secondary" type="button" data-ov-retry>Try again</button></div>`;
    }
    el.overlayInner.innerHTML = html;
    el.overlay.dataset.kind = kind;
    el.overlay.classList.add('is-on');
    el.stage.classList.add('has-overlay');
  }
  function hideOverlay() {
    el.overlay.classList.remove('is-on');
    el.stage.classList.remove('has-overlay');
    el.overlay.dataset.kind = '';
  }
  on(el.overlay, 'click', (e) => {
    const b = e.target.closest('button');
    if (!b) { if (el.overlay.dataset.kind === 'start') doPlay(); return; }
    if (b.matches('[data-ov-play]')) doPlay();
    else if (b.matches('[data-ov-next]')) goto(st.cur + 1, 0, { play: true, announceIt: true });
    else if (b.matches('[data-ov-replay]')) goto(st.cur, 0, { play: true });
    else if (b.matches('[data-ov-restart]')) { st.ended = false; goto(0, 0, { play: true, announceIt: true }); }
    else if (b.matches('[data-ov-retry]')) { media().load(); goto(st.cur, 0, { play: true }); }
  });

  // ---------- painting ----------
  let lastSec = -1;
  function paintChapters() {
    const watched = ch.filter((c) => c.watched).length;
    const done = progress.isDone(data.topicId);
    el.status.classList.toggle('is-done', done);
    el.status.innerHTML = done ? `${icon('check', { size: 14 })}<span>Completed</span>` : `<span class="num">${watched}/${ch.length}</span>&nbsp;watched`;
    chBtns.forEach((b, i) => {
      const c = ch[i];
      b.classList.toggle('is-watched', c.watched);
      b.querySelector('[data-ch-state]').textContent = `${i === st.cur ? ', now playing' : ''}${c.watched ? ', watched' : ''}`;
    });
  }

  function paint(force = false) {
    const t = globalTime();
    const c = ch[st.cur];
    const local = t - c.start;

    // Scrubber fills.
    segFills.forEach((f, i) => {
      const p = i < st.cur ? 1 : i > st.cur ? 0 : clamp(local / ch[i].dur, 0, 1);
      f.style.transform = `scaleX(${p})`;
    });
    const pct = clamp(t / total, 0, 1) * 100;
    el.thumb.style.left = `${pct}%`;
    const sec = Math.floor(t);
    if (sec !== lastSec || force) {
      lastSec = sec;
      el.time.textContent = fmt(t);
      el.scrub.setAttribute('aria-valuenow', String(sec));
      el.scrub.setAttribute('aria-valuetext', `${spoken(t)} of ${spoken(total)}, chapter ${st.cur + 1}: ${c.title}`);
      chBtns.forEach((b, i) => {
        b.querySelector('[data-ch-bar]').style.transform = `scaleX(${i === st.cur ? clamp(local / ch[i].dur, 0, 1) : (ch[i].watched ? 1 : 0)})`;
      });
    }

    if (force) {
      el.play.innerHTML = ctx.icon(st.playing ? 'pause' : 'play', { size: 22 });
      el.play.setAttribute('aria-label', st.playing ? 'Pause' : 'Play');
      el.stage.classList.toggle('is-playing', st.playing);
      el.prevCh.disabled = false;
      el.nextCh.disabled = st.cur >= ch.length - 1;
      chBtns.forEach((b, i) => { b.classList.toggle('is-current', i === st.cur); if (i === st.cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      paintChapters();
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = st.playing ? 'playing' : 'paused';
    }

    // Captions + transcript.
    const cues = c.cues;
    let k = -1;
    for (let j = 0; j < cues.length; j++) if (local >= cues[j].start && local < cues[j].end + 0.25) { k = j; break; }
    const key = k < 0 ? `${st.cur}:-` : `${st.cur}:${k}`;
    if (key !== lastCueKey || force) {
      lastCueKey = key;
      el.captions.textContent = k >= 0 ? cues[k].text : '';
      el.captions.classList.toggle('is-on', k >= 0 && prefs.captions);
      const prevOn = el.transcript.querySelector('.is-current');
      prevOn?.classList.remove('is-current');
      prevOn?.removeAttribute('aria-current');
      // Keep the last spoken line lit between cues.
      let kk = k;
      if (kk < 0) for (let j = cues.length - 1; j >= 0; j--) if (local >= cues[j].start) { kk = j; break; }
      const btn = kk >= 0 ? el.transcript.querySelector(`[data-cue="${st.cur}:${kk}"]`) : null;
      if (btn) {
        btn.classList.add('is-current');
        btn.setAttribute('aria-current', 'true');
        if (follow && st.started && Date.now() - userScrollAt > 4000) {
          const box = el.transcript;
          const top = box.scrollTop + btn.getBoundingClientRect().top - box.getBoundingClientRect().top - Math.max(40, box.clientHeight * 0.35);
          box.scrollTo({ top, behavior: ctx.reducedMotion() ? 'auto' : 'smooth' });
        }
      }
    }

    // Narration card: original text panels appear as they are spoken.
    if (c.kind === 'narration') {
      c.text.forEach((p, n) => {
        const node = el.cardText.children[n];
        if (node) node.classList.toggle('is-said', !st.started && st.cur === 0 ? n === 0 : local >= p.at - 0.05);
      });
    }
  }

  // ---------- animation loop: smooth UI + ambient glow ----------
  const gctx = el.glow.getContext('2d', { willReadFrequently: false });
  function drawGlow(now) {
    const c = ch[st.cur];
    if (c.kind !== 'video' || c.el.readyState < 2) return;
    if (now - lastGlow < 120) return;
    lastGlow = now;
    try { gctx.drawImage(c.el, 0, 0, 32, 24); el.glow.classList.add('is-live'); } catch {}
  }
  function loop() {
    if (raf) return;
    const step = (now) => {
      raf = 0;
      if (!root.isConnected) return;
      paint();
      drawGlow(now);
      if (st.playing) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  // ---------- layout: pick the frame scale ----------
  // The clips are 320x240. Show them as large as is honest: up to 2x in the
  // page (3x in full screen), snapped to a whole multiple when that costs
  // little, and never stretched to fill the stage.
  function layout() {
    const c = ch[st.cur];
    const vs = getComputedStyle(el.viewport);
    const vw = el.viewport.clientWidth, vh = el.viewport.clientHeight - parseFloat(vs.paddingBottom) - parseFloat(vs.paddingTop);
    if (!vw || !vh) return;
    const w = c.w || 320, h = c.h || 240;
    const fs = el.stage.classList.contains('is-full');
    const max = fs ? 3 : 2;
    const small = el.stage.classList.contains('is-compact');
    const padX = small ? 0 : 56, padY = small ? 0 : 38;
    let s = Math.min(max, (vw - padX) / w, (vh - padY) / h);
    if (s >= 1 && s - Math.floor(s) < 0.12) s = Math.floor(s); // snap to a whole multiple when it costs little
    s = Math.max(0.5, s);
    el.frame.style.setProperty('--fw', `${Math.round(w * s)}px`);
    el.frame.style.setProperty('--fh', `${Math.round(h * s)}px`);
    const sc = `${s % 1 ? s.toFixed(2).replace(/0$/, '') : s}×`;
    if (c.kind === 'video') el.tagSrc.textContent = `${c.movie} · ${c.source} · ${w}×${h} · shown ${sc}`;
    el.stage.style.setProperty('--frame-h', `${Math.round(h * s)}px`);
  }
  const ro = new ResizeObserver(() => { el.stage.classList.toggle('is-compact', el.stage.clientWidth < 600 && !el.stage.classList.contains('is-full')); layout(); });
  ro.observe(el.viewport);

  // ---------- controls ----------
  const paintVolume = () => {
    const v = prefs.muted ? 0 : prefs.volume;
    el.mute.innerHTML = ico(v === 0 ? 'mute' : v < 0.5 ? 'volLow' : 'volume', 20);
    el.mute.setAttribute('aria-label', prefs.muted ? 'Unmute' : 'Mute');
    el.mute.setAttribute('aria-pressed', String(prefs.muted));
    el.vol.value = String(v);
    el.vol.style.setProperty('--v', v);
    el.vol.setAttribute('aria-valuetext', `${Math.round(v * 100)}%`);
  };
  const paintRate = () => { el.rate.textContent = `${prefs.rate}×`; el.rate.setAttribute('aria-label', `Playback speed ${prefs.rate} times`); };
  const paintCC = () => {
    el.cc.setAttribute('aria-pressed', String(prefs.captions));
    el.cc.classList.toggle('is-on', prefs.captions);
    el.stage.classList.toggle('cc-off', !prefs.captions);
    lastCueKey = '';
  };
  const paintFull = () => {
    const fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    el.stage.classList.toggle('is-full', fs);
    el.full.innerHTML = ico(fs ? 'exitFull' : 'full', 20);
    el.full.setAttribute('aria-label', fs ? 'Exit full screen' : 'Full screen');
    layout();
  };
  paintVolume(); paintRate(); paintCC(); paintFull();
  el.autoplay.checked = prefs.autoplay;

  const setRate = (dir) => {
    const i = RATES.indexOf(prefs.rate);
    prefs.rate = RATES[dir === 0 ? (i + 1) % RATES.length : clamp((i < 0 ? 1 : i) + dir, 0, RATES.length - 1)];
    applyAudioPrefs(); paintRate(); savePrefs(); announce(`Speed ${prefs.rate} times`);
  };
  const setMuted = (m) => { prefs.muted = m; if (!m && prefs.volume === 0) prefs.volume = 0.6; applyAudioPrefs(); paintVolume(); savePrefs(); };
  const setCaptions = (v) => { prefs.captions = v; paintCC(); paint(true); savePrefs(); announce(v ? 'Captions on' : 'Captions off'); };
  const skip = (d) => { seekGlobal(globalTime() + d); flash(d < 0 ? 'back5' : 'fwd5'); };
  const toggleFull = () => {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const req = el.stage.requestFullscreen || el.stage.webkitRequestFullscreen;
    if (req) req.call(el.stage).catch?.(() => {});
    else if (media().webkitEnterFullscreen) media().webkitEnterFullscreen(); // iPhone: native video full screen
  };
  const prevChapter = () => {
    const local = media().currentTime;
    goto(local > 2.5 || st.cur === 0 ? st.cur : st.cur - 1, 0, { announceIt: true });
  };
  const nextChapter = () => { if (st.cur < ch.length - 1) goto(st.cur + 1, 0, { announceIt: true }); };

  on(el.play, 'click', toggle);
  on(el.back, 'click', () => skip(-5));
  on(el.fwd, 'click', () => skip(5));
  on(el.prevCh, 'click', prevChapter);
  on(el.nextCh, 'click', nextChapter);
  on(el.mute, 'click', () => setMuted(!prefs.muted));
  on(el.vol, 'input', () => { prefs.volume = Number(el.vol.value); prefs.muted = prefs.volume === 0; applyAudioPrefs(); paintVolume(); savePrefs(); });
  on(el.rate, 'click', () => setRate(0));
  on(el.cc, 'click', () => setCaptions(!prefs.captions));
  on(el.full, 'click', toggleFull);
  on(document, 'fullscreenchange', paintFull);
  on(document, 'webkitfullscreenchange', paintFull);
  on(el.autoplay, 'change', () => { prefs.autoplay = el.autoplay.checked; savePrefs(); });
  const setKeys = (open) => { el.keysPanel.hidden = !open; el.keys.setAttribute('aria-expanded', String(open)); el.keys.classList.toggle('is-on', open); };
  on(el.keys, 'click', () => setKeys(el.keysPanel.hidden));

  chBtns.forEach((b) => on(b, 'click', () => goto(Number(b.dataset.ch), 0, { play: true, announceIt: true })));
  on(el.transcript, 'click', (e) => {
    const b = e.target.closest('[data-cue]');
    if (!b) return;
    const [i, k] = b.dataset.cue.split(':').map(Number);
    userScrollAt = 0;
    goto(i, ch[i].cues[k].start, { play: true });
  });
  root.querySelectorAll('[data-jump]').forEach((b) => on(b, 'click', () => {
    const [i, t] = b.dataset.jump.split(':').map(Number);
    goto(i, t, { play: true, announceIt: true });
    el.stage.scrollIntoView({ behavior: ctx.reducedMotion() ? 'auto' : 'smooth', block: 'center' });
  }));
  // Glossary links in the narration card open the matching definition.
  on(root, 'click', (e) => {
    const a = e.target.closest('a.cs-term');
    if (!a) return;
    e.preventDefault();
    const d = root.querySelector(`#gloss-${a.dataset.term}`);
    if (!d) return;
    d.open = true;
    d.scrollIntoView({ behavior: ctx.reducedMotion() ? 'auto' : 'smooth', block: 'center' });
    d.querySelector('summary').focus({ preventScroll: true });
  });

  // Follow-along transcript (pauses auto-scroll while the user scrolls it).
  on(el.follow, 'click', () => { follow = !follow; el.follow.setAttribute('aria-pressed', String(follow)); userScrollAt = 0; lastCueKey = ''; paint(true); });
  ['wheel', 'touchmove'].forEach((ev) => on(el.transcript, ev, () => { userScrollAt = Date.now(); }, { passive: true }));

  // Teaser narration for the next topic (CLIN6).
  const teaser = new Audio(ctx.assets(data.next.snd));
  teaser.preload = 'none';
  const teaserBtn = $('[data-teaser]');
  const paintTeaser = () => { teaserBtn.innerHTML = ctx.icon(teaser.paused ? 'play' : 'pause', { size: 14 }); teaserBtn.setAttribute('aria-label', teaser.paused ? 'Play the 1998 narration of this line' : 'Pause narration'); };
  on(teaserBtn, 'click', () => { if (teaser.paused) { doPause(); teaser.currentTime = 0; teaser.play().catch(() => {}); } else teaser.pause(); });
  ['play', 'pause', 'ended'].forEach((ev) => on(teaser, ev, paintTeaser));

  // ---------- scrubbing (mouse, pen, touch) ----------
  const timeAtX = (x) => { const r = el.scrub.getBoundingClientRect(); return clamp((x - r.left) / r.width, 0, 1) * total; };
  const showTip = (x) => {
    const t = timeAtX(x);
    const r = el.scrub.getBoundingClientRect();
    el.tip.hidden = false;
    el.tip.style.left = `${clamp(x - r.left, 60, r.width - 60)}px`;
    el.tipTime.textContent = fmt(t);
    el.tipCh.textContent = ch[chapterAt(t)].title;
  };
  on(el.scrub, 'pointerdown', (e) => {
    if (e.button !== 0) return;
    el.scrub.setPointerCapture(e.pointerId);
    st.seeking = true; st.wasPlaying = st.playing;
    if (st.playing) media().pause();
    el.stage.classList.add('is-scrubbing');
    seekGlobal(timeAtX(e.clientX), { play: false });
    showTip(e.clientX);
  });
  on(el.scrub, 'pointermove', (e) => {
    if (st.seeking) seekGlobal(timeAtX(e.clientX), { play: false });
    if (e.pointerType === 'mouse' || st.seeking) showTip(e.clientX);
  });
  const endScrub = () => {
    if (!st.seeking) return;
    st.seeking = false;
    el.stage.classList.remove('is-scrubbing');
    el.tip.hidden = true;
    if (st.wasPlaying) doPlay(); else { st.started = true; paint(true); hideOverlay(); }
  };
  on(el.scrub, 'pointerup', endScrub);
  on(el.scrub, 'pointercancel', endScrub);
  on(el.scrub, 'pointerleave', () => { if (!st.seeking) el.tip.hidden = true; });
  on(el.scrub, 'keydown', (e) => {
    const map = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -15, PageUp: 15 };
    if (e.key in map) { e.preventDefault(); e.stopPropagation(); seekGlobal(globalTime() + map[e.key]); }
    else if (e.key === 'Home') { e.preventDefault(); seekGlobal(0); }
    else if (e.key === 'End') { e.preventDefault(); seekGlobal(total - 0.1); }
  });

  // ---------- pointer on the picture ----------
  // Mouse: click toggles play. Touch: first tap reveals the controls, a tap
  // while they are showing toggles play.
  on(el.viewport, 'pointerup', (e) => {
    if (e.target.closest('button, a, .cs-overlay.is-on')) return;
    if (e.pointerType === 'mouse') toggle();
    else if (el.stage.classList.contains('is-idle')) wake();
    else toggle();
  });
  on(el.viewport, 'dblclick', (e) => { if (!e.target.closest('button, a')) toggleFull(); });

  // ---------- auto-hide controls while playing ----------
  let idleT = 0;
  function wake() {
    el.stage.classList.remove('is-idle');
    clearTimeout(idleT);
    idleT = setTimeout(() => {
      if (st.playing && !el.stage.matches(':focus-within') && !st.seeking && el.keysPanel.hidden) el.stage.classList.add('is-idle');
    }, 2600);
  }
  ['pointermove', 'pointerdown', 'focusin'].forEach((ev) => on(el.stage, ev, wake));
  on(el.stage, 'pointerleave', () => { if (st.playing) { clearTimeout(idleT); idleT = setTimeout(() => el.stage.classList.add('is-idle'), 900); } });

  // ---------- keyboard ----------
  on(document, 'keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t.closest?.('input:not([type=range]):not([type=checkbox]), textarea, select, [contenteditable=""], [contenteditable="true"]')) return;
    if (t !== document.body && !root.contains(t) && t !== document.documentElement && !t.closest?.('#view')) return;
    const onControl = t.closest?.('button, a, summary, input');
    const k = e.key;
    if (k === 'Escape' && !el.keysPanel.hidden) { setKeys(false); el.keys.focus(); return; }
    if ((k === ' ' && !onControl) || k === 'k' || k === 'K') { e.preventDefault(); toggle(); }
    else if ((k === 'ArrowLeft' || k === 'ArrowRight') && !t.closest?.('input[type=range]')) { e.preventDefault(); skip(k === 'ArrowLeft' ? -5 : 5); }
    else if (k === 'j' || k === 'J') skip(-5);
    else if (k === 'l' || k === 'L') skip(5);
    else if (k === 'm' || k === 'M') setMuted(!prefs.muted);
    else if (k === 'c' || k === 'C') setCaptions(!prefs.captions);
    else if (k === 'f' || k === 'F') toggleFull();
    else if (k === 'N' && e.shiftKey) nextChapter();
    else if (k === 'P' && e.shiftKey) prevChapter();
    else if (k === '<') setRate(-1);
    else if (k === '>') setRate(1);
    else if (k === '?') setKeys(el.keysPanel.hidden);
    else if (/^[1-9]$/.test(k) && Number(k) <= ch.length) goto(Number(k) - 1, 0, { play: st.playing || st.started, announceIt: true });
    else return;
    wake();
  });

  // ---------- media session (lock screen / hardware keys) ----------
  if ('mediaSession' in navigator) {
    const ms = navigator.mediaSession;
    const handlers = { play: doPlay, pause: doPause, previoustrack: prevChapter, nexttrack: nextChapter, seekbackward: () => skip(-5), seekforward: () => skip(5) };
    for (const [a, fn] of Object.entries(handlers)) { try { ms.setActionHandler(a, fn); } catch {} }
    offs.push(() => { for (const a of Object.keys(handlers)) { try { ms.setActionHandler(a, null); } catch {} } ms.metadata = null; });
  }

  // Another tab (or a reset) changed progress.
  offs.push(progress.onChange(() => { if (root.isConnected) paintChapters(); }));

  // ---------- first paint ----------
  show(0);
  showOverlay('start');
  paint(true);

  // Debug / test hook (used by the headless verification script).
  const api = { seek: (t) => seekGlobal(t, { play: false }), goto, play: doPlay, pause: doPause, state: () => ({ ...st, t: globalTime(), total, chapter: st.cur }), chapters: ch };
  root.__case = api;
  window.__case = api;

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(idleT);
    ro.disconnect();
    offs.forEach((f) => f());
    for (const c of ch) { c.el.pause(); c.el.removeAttribute('src'); c.el.load(); }
    teaser.pause();
    if (document.fullscreenElement && root.contains(document.fullscreenElement)) document.exitFullscreen().catch(() => {});
    if (window.__case === api) delete window.__case;
  };
}
