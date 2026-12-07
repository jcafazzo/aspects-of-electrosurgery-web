// LESSON: generic step-based lesson player (#/lesson/<slug>).
//
// Dynamically imports content/lessons/<slug>.js (lesson-module contract:
// AUTHORING.md) and plays its steps: original narration clips (or an original
// 1998 video, or a silent self-paced step) drive a 16:9 stage, timed
// captions, the original on-screen text, cues/beats, in-lesson questions and a
// transcript; keyboard support, auto-advance, resume, and previous/next topic
// navigation from the catalog. The stage shows either a persistent custom
// stage (lesson.stage, e.g. circuit) or per-step scenes from lib/scenes.js.

import { createTransport } from '../lib/transport.js';
import { createArchivalVideo } from '../lib/archival.js';
import { esc, fmt, store, ensureCss } from '../lib/util.js';
import { findByRoute, neighbours, positionInModule } from '../content/catalog.js';
import { entryFor, glossaryRoute } from '../content/glossary.js';

export const title = 'Lesson';

const K_AUTO = 'aes2026.lesson.autoadvance';
const K_CC = 'aes2026.lesson.captions';
const kPos = (id) => `aes2026.lesson.${id}`;

const termRe = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;

/* ------------------------------------------------------------------ media sources
   The player talks to one "source" with the narration API (lib/narration.js):
   ctx.audio for narration steps, a wrapper around a <video> for video steps,
   and a null source for silent steps. */
// `limit` (s): the step's video.dur. Some original clips carry a longer video
// track than their sound/teaching time (HALL5.mov: 60.8 s of picture, sound
// ends at 30.43 s), so the step ends at `limit`, not at the media length.
function videoSource(video, rateOf, limit = 0) {
  const handlers = { time: new Set(), state: new Set(), clip: new Set(), ended: new Set() };
  let state = 'loading';
  let finishing = false;
  const emit = (t, p) => handlers[t].forEach((fn) => { try { fn(p); } catch (e) { console.error(e); } });
  const mediaDur = () => (Number.isFinite(video.duration) ? video.duration : 0);
  const duration = () => (limit && (!mediaDur() || limit < mediaDur()) ? limit : mediaDur());
  const snapshot = () => ({ time: Math.min(video.currentTime || 0, duration() || Infinity), duration: duration(), index: 0, count: 1, state, rate: video.playbackRate });
  const set = (s) => { if (s !== state) { state = s; emit('state', s); } };
  const on = (ev, fn) => video.addEventListener(ev, fn);
  const finish = () => {
    if (state === 'ended') return;
    finishing = true; video.pause(); finishing = false;
    set('ended'); emit('time', snapshot()); emit('ended', snapshot());
  };
  // End at `limit` (checked on timeupdate and on every animation frame via tick()).
  const check = () => { if (limit && !video.paused && (video.currentTime || 0) >= limit - 0.04) finish(); };
  on('playing', () => set('playing'));
  on('waiting', () => set('loading'));
  on('pause', () => { if (!video.ended && !finishing && state !== 'ended') set('paused'); });
  on('ended', finish);
  on('timeupdate', () => { check(); if (state !== 'ended') emit('time', snapshot()); });
  on('loadedmetadata', () => emit('time', snapshot()));
  video.playbackRate = rateOf();
  const api = {
    play() { video.play().catch(() => set('paused')); },
    pause() { video.pause(); set('paused'); },
    resume() { if (state === 'ended' || (limit && video.currentTime >= limit - 0.04)) video.currentTime = 0; video.play().catch(() => set('paused')); },
    toggle() { state === 'playing' || state === 'loading' ? api.pause() : api.resume(); },
    seek(t, autoplay = state === 'playing') { video.currentTime = Math.max(0, Math.min(t, duration() ? duration() - 0.05 : t)); if (autoplay) api.resume(); emit('time', snapshot()); },
    tick: check,
    skip(d) { api.seek((video.currentTime || 0) + d); },
    setRate(r) { video.playbackRate = r; emit('time', snapshot()); },
    stop() { video.pause(); },
    on(t, fn) { handlers[t].add(fn); return () => handlers[t].delete(fn); },
    get state() { return state; },
    get rate() { return video.playbackRate; },
    snapshot,
    element: video,
  };
  return api;
}
const nullSource = () => ({
  play() {}, pause() {}, resume() {}, toggle() {}, seek() {}, skip() {}, setRate() {}, stop() {},
  on() { return () => {}; }, state: 'idle', rate: 1, snapshot: () => ({ time: 0, duration: 0, index: 0, count: 0, state: 'idle', rate: 1 }),
});

/* ------------------------------------------------------------------ loading */
async function loadLesson(slug) {
  if (!/^[\w-]+$/.test(slug || '')) throw new Error('bad lesson id');
  // Slugs starting with '_' are developer demos (e.g. #/lesson/_toolkit): no catalog entry.
  let entry = findByRoute('lesson', slug);
  if (!entry && !slug.startsWith('_')) throw new Error(`Lesson "${slug}" is not in the catalog`);
  const lesson = (await import(`../content/lessons/${slug}.js`)).default;
  if (!lesson?.steps?.length) throw new Error(`Lesson "${slug}" has no steps`);
  entry ||= { item: { id: `dev.${slug}`, title: lesson.title || slug, route: `#/lesson/${slug}`, movies: lesson.movies || [] }, area: null, module: null };
  return { lesson, entry };
}

const stepDur = (lesson, st) => (st.video ? st.video.dur || 0 : (st.clips || []).reduce((a, k) => a + (lesson.clips?.[k]?.dur || 0), 0));
const range = (mv) => (mv.length > 5 ? `${mv[0]}–${mv[mv.length - 1]}` : mv.length > 1 ? `${mv.slice(0, -1).join(', ')} and ${mv[mv.length - 1]}` : mv[0] || '');

/* ------------------------------------------------------------------ mount */
export async function mount(root, ctx) {
  const { lesson, entry } = await loadLesson(ctx.params[0]);
  const { icon, audio, progress } = ctx;
  const steps = lesson.steps;
  const clips = lesson.clips || {};
  // Glossary: lessons name TERMS codes; term and definition always come from
  // content/glossary.js (one place for the agreed encoding/typo fixes).
  const glossary = Object.fromEntries(Object.entries(lesson.glossary || {}).map(([k, g]) => {
    const e = g?.code ? entryFor(g.code) : null;
    return [k, e ? { ...g, ...e } : g];
  }));
  const item = entry.item;
  const PROGRESS_ID = item.id;
  if (lesson.progressId && lesson.progressId !== PROGRESS_ID) console.warn(`lesson ${lesson.id}: progressId ${lesson.progressId} != catalog ${PROGRESS_ID}`);
  const K_POS = kPos(lesson.id || ctx.params[0]);
  const lessonTitle = lesson.title || item.title;
  const pos = positionInModule(item.id);
  const { prev: prevE, next: nextE } = neighbours(item.id);
  document.title = `${lessonTitle} - Aspects of Electrosurgery`;

  const cssReady = Promise.all([
    ensureCss(new URL('../styles/lesson.css', import.meta.url).href),
    ensureCss(new URL('../styles/scenes.css', import.meta.url).href),
    lesson.css ? ensureCss(lesson.css) : null,
    steps.some((s) => s.video) ? ensureCss(new URL('../styles/archival.css', import.meta.url).href) : null,
  ]);
  root.classList.add('ls');
  root.style.visibility = 'hidden';

  // Slide/question text: escaped, glossary links, and a <sub>/<sup> whitelist
  // (Z<sub>tissue</sub>, V<sub>Output</sub>, I<sup>2</sup>).
  const rich = (s) => esc(s)
    .replace(/&lt;(\/?)(sub|sup)&gt;/g, '<$1$2>')
    .replace(termRe, (_, word, key) =>
      glossary[key] ? `<button type="button" class="ls-term" data-term="${esc(key)}" aria-haspopup="dialog">${word}</button>` : word);

  const S = {
    i: 0,
    answered: false,       // any question answered (1998 gThisIsThePowerSetting-style flags)
    qmode: false,
    confirming: false,
    confirmed: false,
    started: false,
    done: new Set(store.get(K_POS, {}).done || []),
    auto: store.get(K_AUTO, true),
    cc: store.get(K_CC, true),
    track: null,           // { kind, clips, offsets, cues, beats, dur }
    beats: new Set(),
    cue: -1,
    raf: 0,
    advanceTimer: 0,
    completed: progress.isDone(PROGRESS_ID),
    match: { pairs: {}, pick: null },
    explored: new Set(),
    audio: 'idle',         // state of the current step's media source
    hot: null,             // hotspot key under pointer/focus
    picked: null,          // last selected hotspot key
    holding: false,        // hold step: narration ended, waiting for the learner
  };
  const resume = store.get(K_POS, {}).step;
  if (Number.isInteger(resume) && resume > 0 && resume < steps.length && !S.completed) S.i = resume;

  const totalDur = steps.reduce((s, st) => s + stepDur(lesson, st), 0);
  const area = entry.area, mod = entry.module;
  const crumbHere = pos.n ? `Topic ${pos.n}` : 'Introduction';
  const navCard = (e, dir) => {
    if (!e) return `<a class="ls-navcard ls-navcard--${dir}" href="#/"><span class="ls-navcard__dir meta">${dir === 'prev' ? icon('arrowLeft', { size: 16 }) : ''}<span>Course</span>${dir === 'next' ? icon('arrowRight', { size: 16 }) : ''}</span><span class="ls-navcard__title">Back to the course</span></a>`;
    const what = e.kind === 'exam' ? 'Area exam' : e.kind === 'interactive' ? 'Interactive' : e.kind === 'intro' ? 'Introduction' : e.module && e.module !== mod ? (dir === 'next' ? 'Next module' : 'Previous module') : dir === 'next' ? 'Next topic' : 'Previous topic';
    return `<a class="ls-navcard ls-navcard--${dir}" href="${esc(e.item.route || '#/')}">
      <span class="ls-navcard__dir meta">${dir === 'prev' ? icon('arrowLeft', { size: 16 }) : ''}<span>${what}</span>${dir === 'next' ? icon('arrowRight', { size: 16 }) : ''}</span>
      <span class="ls-navcard__title">${esc(e.item.title)}</span>
      <span class="ls-navcard__meta meta">${esc([e.area?.name, e.module?.title].filter(Boolean).join(' · '))}</span></a>`;
  };
  const nextHref = nextE?.item.route || '#/';

  root.innerHTML = `
  <header class="ls-head">
    <div class="ls-head__art" aria-hidden="true"><img src="${esc(lesson.cover || area?.image || 'img/lesson_cover.jpg')}" alt="" width="1600" height="900" decoding="async" fetchpriority="high"></div>
    <div class="wrap ls-head__inner">
      <div class="ls-head__text">
        <nav class="ls-crumbs meta" aria-label="Breadcrumb">
          <a href="#/">Course</a>${area ? `<span aria-hidden="true">/</span><span>${esc(area.name)}</span>` : ''}${mod ? `<span aria-hidden="true">/</span><span>${esc(mod.title)}</span>` : ''}<span aria-hidden="true">/</span><span class="ls-crumbs__here">${crumbHere}</span>
        </nav>
        <h1 class="ls-title serif">${esc(lessonTitle)}</h1>
      </div>
      <p class="ls-head__meta meta">
        <span class="ls-done-chip chip chip--accent" ${S.completed ? '' : 'hidden'}>${icon('check', { size: 14 })}Completed</span>
        <span class="num">${steps.length} steps</span><span aria-hidden="true">&middot;</span>
        <span class="num">${fmt(totalDur)}</span><span aria-hidden="true">&middot;</span>
        <span>Original 1998 narration</span>
      </p>
    </div>
  </header>

  <div class="wrap ls-body">
    <div class="ls-main">
      <section class="ls-card" aria-labelledby="ls-heading">
        <div class="ls-stage">
        <div class="ls-frame">
          <div class="ls-zoom">
            <div class="ls-scenes"></div>
            <div class="ls-hotspots" role="group" aria-label="Question hotspots"></div>
          </div>
          <div class="ls-videohost" hidden></div>
          <div class="ls-frame__head">
            <p class="ls-step-kicker"><span class="num" data-k="stepno"></span><span aria-hidden="true">&middot;</span><span class="mono" data-k="movie"></span></p>
            <h2 class="ls-heading serif" id="ls-heading" data-k="heading"></h2>
          </div>
          <p class="visually-hidden" data-k="alt"></p>
          <button type="button" class="ls-start" data-act="start" hidden>
            <span class="ls-start__icon">${icon('play', { size: 30 })}</span>
            <span class="ls-start__label">Play lesson</span>
            <span class="ls-start__meta num">${fmt(totalDur)} &middot; original narration</span>
          </button>
          <div class="ls-complete" data-k="complete" hidden>
            <span class="ls-complete__icon">${icon('check', { size: 26 })}</span>
            <p class="ls-complete__title">Topic complete</p>
            <p class="ls-complete__body">${nextE ? `${esc(nextE.item.title)} is next in the 1998 sequence.` : 'This is the end of the course.'}</p>
            <div class="ls-complete__actions">
              ${nextE ? `<a class="btn btn--primary btn--sm" href="${esc(nextHref)}"><span>Continue</span>${icon('arrowRight', { size: 16 })}</a>` : ''}
              <a class="btn ${nextE ? 'btn--ghost' : 'btn--primary'} btn--sm" href="#/">${icon('arrowLeft', { size: 16 })}<span>Back to the course</span></a>
              <button type="button" class="btn btn--ghost btn--sm" data-act="replay">${icon('back10', { size: 16 })}<span>Replay lesson</span></button>
            </div>
          </div>
        </div>
        <div class="ls-cc" data-k="cc" aria-hidden="true"><span class="ls-cc__text"></span></div>
        </div>
        <div class="ls-slide" data-k="slide" aria-live="polite"></div>
        <div class="ls-player" data-k="player">
          <button type="button" class="btn btn--icon btn--ghost ls-nav" data-act="prev" aria-label="Previous step" aria-keyshortcuts="ArrowLeft">${icon('arrowLeft', { size: 18 })}</button>
          <p class="ls-selfpaced meta" hidden>${icon('clock', { size: 16 })}<span>Self-paced step: read, then continue.</span></p>
          <button type="button" class="btn btn--icon ls-nav ls-nav--next" data-act="next" aria-label="Next step" aria-keyshortcuts="ArrowRight">${icon('arrowRight', { size: 18 })}</button>
        </div>
      </section>

      <div class="ls-toolrow">
        <div class="ls-pips" data-k="pips" aria-hidden="true">${steps.map((_, i) => `<span class="ls-pip" data-i="${i}"><span></span></span>`).join('')}</div>
        <div class="ls-toggles">
          <label class="ls-switch"><input type="checkbox" role="switch" data-act="auto" ${S.auto ? 'checked' : ''}><span class="ls-switch__ui" aria-hidden="true"></span><span>Auto-advance</span></label>
          <label class="ls-switch"><input type="checkbox" role="switch" data-act="cc" ${S.cc ? 'checked' : ''}><span class="ls-switch__ui" aria-hidden="true"></span><span>Captions</span></label>
          <a class="ls-orig btn btn--ghost btn--sm" data-k="orig" href="../1998/" title="Open this slide in the faithful 1998 rebuild">${icon('disc', { size: 16 })}<span>1998 slide</span></a>
        </div>
      </div>
      <p class="ls-keys meta"><kbd>Space</kbd> play / pause &middot; <kbd>&larr;</kbd> <kbd>&rarr;</kbd> previous / next step &middot; <kbd>C</kbd> captions</p>
      <nav class="ls-topicnav" aria-label="Topic sequence">${navCard(prevE, 'prev')}${navCard(nextE, 'next')}</nav>
    </div>

    <aside class="ls-side" aria-label="Lesson outline and transcript">
      <section class="ls-panel">
        <h2 class="ls-panel__title kicker">Steps</h2>
        <ol class="ls-steps" role="list">
          ${steps.map((st, i) => `<li><button type="button" class="ls-stepbtn" data-step="${i}">
            <span class="ls-stepbtn__n mono">${String(i + 1).padStart(2, '0')}</span>
            <span class="ls-stepbtn__body"><span class="ls-stepbtn__title">${esc(st.title)}</span><span class="ls-stepbtn__meta meta">${st.video ? `${icon('video', { size: 12 })} ` : ''}<span class="num">${st.video || st.clips?.length ? fmt(stepDur(lesson, st)) : 'self-paced'}</span> &middot; <span class="mono">${esc(st.movie)}</span>${st.question ? ' &middot; question' : ''}</span></span>
            <span class="check">${icon('check', { size: 12 })}</span>
            <span class="ls-stepbtn__bar" aria-hidden="true"></span>
          </button></li>`).join('')}
        </ol>
      </section>
      <section class="ls-panel">
        <div class="ls-panel__row"><h2 class="ls-panel__title kicker">Transcript</h2><span class="meta">Select a line to replay it</span></div>
        <ol class="ls-transcript" role="list" data-k="transcript"></ol>
        <p class="ls-source meta">${esc(lesson.sourceNote || `Narration, video and on-screen text from the 1998 disc (${range(item.movies || [])}). Captions transcribed from the original audio.`)}</p>
      </section>
    </aside>
  </div>
  <div class="ls-popovers"></div>`;

  const $ = (sel) => root.querySelector(sel);
  const K = (k) => root.querySelector(`[data-k="${k}"]`);
  const frame = $('.ls-stage');          // carries data-scene / data-zoom / is-<beat> classes
  const frameBox = $('.ls-frame');
  const layer = $('.ls-zoom');
  const scenesBox = $('.ls-scenes');
  const hotBox = $('.ls-hotspots');
  const videoHost = $('.ls-videohost');
  const slide = K('slide');
  const ccText = $('.ls-cc__text');
  const startBtn = $('[data-act=start]');
  const transcript = K('transcript');
  const stepBtns = [...root.querySelectorAll('.ls-stepbtn')];
  const pips = [...root.querySelectorAll('.ls-pip')];
  const player = K('player');
  let cueEls = [];
  const refreshCueEls = () => { cueEls = [...frame.querySelectorAll('[data-at], [data-hl]'), ...slide.querySelectorAll('[data-at], [data-hl]')]; };

  // Scene api. Besides time/beats: `audio` = narration/video state of the step
  // ('idle' | 'loading' | 'playing' | 'paused' | 'ended'; silent steps 'idle'),
  // `ended` = the step's narration has finished (looping animations may go on),
  // `hot` = the explore/hotspot key under the pointer or focus, `picked` = the
  // last selected one. The stage mirrors them as data-audio, is-ended,
  // is-hot-<key> and is-picked-<key> (and fires 'ls:hot' events).
  const sceneApi = (extra = {}) => ({
    t: 0, beats: S.beats, step: steps[S.i], lesson, ctx, stage: frame, frame: frameBox, layer,
    reduced: ctx.reducedMotion(), asset: ctx.assets, video: ctx.video, icon,
    audio: S.audio, ended: S.audio === 'ended', hot: S.hot, picked: S.picked, ...extra,
  });

  // The heading block's bottom edge (px from the top of the stage): archival
  // video viewports start below it so a 2x clip never sits under the heading.
  const headEl = frameBox.querySelector('.ls-frame__head');
  const headRO = new ResizeObserver(() => frame.style.setProperty('--ls-head-b', `${Math.ceil(headEl.offsetTop + headEl.offsetHeight)}px`));
  headRO.observe(headEl);

  // Phones: SVG labels drawn for a 960-wide stage shrink to ~40 % on a 390 px
  // screen. Grow every SVG <text> of the stage in place (about its own anchor:
  // font-size only) until it renders at >= 11.5 px, by at most 1.6x, so the
  // drawings stay as authored but their words stay legible. Undone above 760 px.
  const MIN_PX = 11.5, MAX_GROW = 3, MAX_GROW_FACE = 1.6;
  // lettering that is part of a drawn instrument (meter dials, the generator's front panel)
  const FACE = '.ec-meter, .cap-meter, .ls-panel-lab';
  function boostLabels() {
    const phone = innerWidth <= 760;
    const box = layer.getBoundingClientRect();
    for (const t of layer.querySelectorAll('svg text')) {
      if (t.dataset.fs0 != null) { t.style.fontSize = t.dataset.fs0; if (!phone) delete t.dataset.fs0; }
      if (t.dataset.tf0 != null) { t.style.transform = t.dataset.tf0; delete t.dataset.tf0; }
      if (!phone) continue;
      const m = t.getScreenCTM?.(); if (!m) continue;
      const fs = parseFloat(getComputedStyle(t).fontSize); if (!fs) continue;
      const k = Math.hypot(m.a, m.b), px = fs * k;
      if (!(px > 0)) continue;
      const grow = px >= MIN_PX ? 1 : Math.min(t.closest(FACE) ? MAX_GROW_FACE : MAX_GROW, MIN_PX / px);
      if (grow > 1) { t.dataset.fs0 = t.style.fontSize || ''; t.style.fontSize = `${(fs * grow).toFixed(2)}px`; }
      // never leave a label hanging out of the stage: slide it back in (plain,
      // unrotated labels that fit), or shrink it, but not under the minimum
      const r = t.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0 || r.bottom < box.top || r.top > box.bottom) continue;
      const overR = r.right - (box.right - 3), overL = (box.left + 3) - r.left;
      if (overR <= 0 && overL <= 0) continue;
      if (overR > box.width || overL > box.width) continue;      // parked off-stage on purpose
      const plain = !t.hasAttribute('transform') && getComputedStyle(t).transform === 'none' && Math.abs(m.b) < 1e-3;
      let width = r.width;
      if (width > box.width - 6) {
        const fit = Math.max(Math.min(grow, MIN_PX / px), grow * (box.width - 6) / width);
        if (t.dataset.fs0 == null) t.dataset.fs0 = t.style.fontSize || '';
        t.style.fontSize = `${(fs * fit).toFixed(2)}px`;
      }
      if (plain) {
        const q = t.getBoundingClientRect();
        const dR = q.right - (box.right - 3), dL = (box.left + 3) - q.left;
        if (dR > 0 || dL > 0) { t.dataset.tf0 = t.style.transform || ''; t.style.transform = `translate(${((dR > 0 ? -dR : dL) / k).toFixed(1)}px, 0)`; }
      }
    }
    // photo callouts: wrap a chip that would leave the stage
    for (const c of layer.querySelectorAll('.sc-callout__chip')) {
      c.classList.remove('is-wrapped'); c.style.maxWidth = '';
      if (!phone) continue;
      const r = c.getBoundingClientRect(); if (!r.width) continue;
      const left = c.closest('.sc-callout--left');
      const room = left ? r.right - (box.left + 4) : (box.right - 4) - r.left;
      c.style.translate = '';
      if (r.width <= room) continue;
      // wrap when there is room for words; otherwise slide the chip back over its leader line
      if (room > 110) { c.classList.add('is-wrapped'); c.style.maxWidth = `${Math.floor(room)}px`; }
      else c.style.translate = `${(left ? 1 : -1) * Math.ceil(r.width - room)}px 0`;
    }
  }
  let boostRaf = 0;
  const scheduleBoost = () => { cancelAnimationFrame(boostRaf); boostRaf = requestAnimationFrame(() => requestAnimationFrame(boostLabels)); };
  const boostRO = new ResizeObserver(scheduleBoost);
  boostRO.observe(layer);
  // a scene that zooms or re-frames itself changes the rendered size of its labels
  layer.addEventListener('transitionend', (e) => { if (e.propertyName === 'transform' && innerWidth <= 760) scheduleBoost(); });
  // ... and some scenes move their own camera frame by frame: keep the labels sized while a phone shows them
  const boostTimer = setInterval(() => { if (innerWidth <= 760 && layer.isConnected && !document.hidden) boostLabels(); }, 400);

  // Persistent custom stage (optional).
  let stageInst = null;
  if (lesson.stage?.mount) stageInst = lesson.stage.mount(sceneApi()) || lesson.stage;

  /* ---------- media source + transport ---------- */
  let src = audio;
  let bar = null, barTitle = null, barSrc = null;
  let srcOffs = [];
  let av = null;   // archival video of the current video step
  function useSource(next) {
    srcOffs.forEach((f) => f()); srcOffs = [];
    if (src !== next && src !== audio) src.stop();
    if (src === audio && next !== audio) audio.stop();
    src = next;
    if (barSrc !== next) {
      bar?.destroy(); bar = null; barTitle = null; barSrc = null;
      if (next === audio || next.element) {   // no transport for silent steps
        bar = createTransport(next, { title: lessonTitle });
        bar.el.classList.add('ls-transport');
        player.insertBefore(bar.el, player.querySelector('.ls-selfpaced'));
        barTitle = bar.el.querySelector('.transport__title');
        barSrc = next;
      }
    }
    srcOffs.push(next.on('state', onState), next.on('time', (snap) => { if (snap.state !== 'playing') update(snap.time); }), next.on('ended', onEnded));
  }

  /* ---------- glossary popovers ---------- */
  const pop = document.createElement('div');
  pop.className = 'ls-pop';
  pop.setAttribute('popover', 'auto');
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Glossary');
  root.querySelector('.ls-popovers').append(pop);
  let popFor = null;
  function openTerm(btn) {
    const g = glossary[btn.dataset.term];
    if (!g) return;
    pop.innerHTML = `<p class="ls-pop__k kicker">Glossary${g.code ? ` &middot; <span class="mono">${esc(g.code)}</span>` : ''}</p><p class="ls-pop__t">${esc(g.term)}</p><p class="ls-pop__d">${esc(g.def)}</p>${g.code ? `<a class="ls-pop__more link-arrow" href="${esc(glossaryRoute(g.code))}">Open in the glossary${icon('arrowRight', { size: 14 })}</a>` : ''}`;
    popFor = btn;
    try { pop.showPopover(); } catch { /* unsupported */ }
    const r = btn.getBoundingClientRect();
    const pw = Math.min(360, innerWidth - 24);
    pop.style.width = `${pw}px`;
    const left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2));
    const ph = pop.offsetHeight;
    const top = r.top - ph - 10 > 8 ? r.top - ph - 10 : r.bottom + 10;
    pop.style.left = `${left}px`; pop.style.top = `${top}px`;
  }
  pop.addEventListener('toggle', (e) => { if (e.newState === 'closed' && popFor) { popFor.setAttribute('aria-expanded', 'false'); popFor = null; } });

  /* ---------- tracks ---------- */
  const beatsOf = (list, off = 0) => (list || []).map(([a, name, end]) => ({ t: off + a, name, off: end != null ? off + end : Infinity }));
  const cuesOf = (list, off = 0) => (list || []).map(([a, b, text]) => ({ t0: off + a, t1: off + b, text }));
  function audioTrack(keys) {
    const offsets = []; let t = 0;
    const list = keys.map((k) => { const cl = clips[k]; if (!cl) throw new Error(`lesson ${lesson.id}: unknown clip "${k}"`); offsets.push(t); t += cl.dur; return cl; });
    const cues = [], beats = [];
    list.forEach((cl, ci) => { cues.push(...cuesOf(cl.cues, offsets[ci])); beats.push(...beatsOf(cl.beats, offsets[ci])); });
    return { kind: 'audio', keys, clips: list, offsets, cues, beats, dur: t };
  }
  function playTrack(track, { autoplay = true } = {}) {
    S.track = track; S.cue = -2;   // force the caption to repaint
    if (track.kind === 'audio') {
      useSource(audio);
      audio.play(track.clips.map((cl) => ({ src: cl.snd, dur: cl.dur })));
      if (!autoplay) audio.pause();
    } else if (track.kind === 'video') {
      useSource(videoSource(av.video, () => audio.rate, track.dur));
      if (autoplay) av.video.play().catch(() => { startBtn.hidden = false; });
    } else {
      useSource(nullSource());
      startBtn.hidden = true;   // nothing to start on a self-paced step
      onState('idle');
    }
    player.classList.toggle('is-silent', track.kind === 'none');
    setHold(false);
    renderTranscript();
    update(0);
  }

  /* ---------- step rendering ---------- */
  let sceneInst = null, sceneEl = null, stepClasses = [];
  // Outgoing scenes cross-fade for 500 ms before destroy(). A scene object can
  // be mounted again in that window (the learner comes straight back to the
  // step); its pending destroy() would then tear down the NEW mount (shared
  // closure state: ResizeObservers, listeners, audio). So a pending destroy of
  // the same object is flushed synchronously before the object mounts again.
  // destroy() receives the mount element (toolkit builders keep per-element
  // state and clean only that mount; older scenes ignore the argument).
  const leaving = new Set();   // { el, inst, timer }
  const finishLeave = (l) => {
    clearTimeout(l.timer); leaving.delete(l);
    try { l.inst?.destroy?.(l.el); } catch (e) { console.error(e); }
    l.el.remove();
  };
  function setScene(st) {
    frame.dataset.scene = typeof st.scene === 'string' ? st.scene : st.scene ? 'custom' : '';
    frame.dataset.step = st.id;
    frame.dataset.zoom = st.zoom || '';
    frame.dataset.kind = st.video ? (st.video.audioOnly ? 'audio' : 'video') : (st.clips?.length ? 'audio' : 'silent');
    frame.dataset.layout = st.video?.layout === 'split' && !st.video.audioOnly ? 'split' : '';
    const want = [].concat(st.stageClass || []);
    stepClasses.forEach((c) => { if (!want.includes(c)) frame.classList.remove(c); });
    want.forEach((c) => frame.classList.add(c));
    stepClasses = want;
    // Per-step toolkit scene (object); cross-fade from the previous one.
    if (sceneEl) {
      const l = { el: sceneEl, inst: sceneInst, timer: 0 };
      sceneEl.classList.add('is-leaving');
      leaving.add(l);
      l.timer = setTimeout(() => finishLeave(l), ctx.reducedMotion() ? 0 : 500);
    }
    sceneEl = null; sceneInst = null;
    if (st.scene && typeof st.scene === 'object') {
      for (const l of [...leaving]) if (l.inst === st.scene) finishLeave(l);
      sceneEl = document.createElement('div');
      sceneEl.className = 'ls-scene is-entering';
      scenesBox.append(sceneEl);
      sceneInst = st.scene;
      try { sceneInst.mount(sceneEl, sceneApi()); } catch (e) { console.error(e); }
      const el = sceneEl;
      requestAnimationFrame(() => el.classList.remove('is-entering'));
    }
    scheduleBoost();
    // Video step: framed archival footage (or, for audio-only clips such as
    // HALL5.mov, a hidden player whose sound narrates the step's scene).
    av?.destroy(); av = null;
    videoHost.hidden = !st.video || !!st.video.audioOnly;
    if (st.video?.audioOnly) {
      const v = document.createElement('video');
      v.src = ctx.video(st.video.src); v.preload = 'auto'; v.playsInline = true; v.setAttribute('playsinline', '');
      v.setAttribute('aria-hidden', 'true'); v.className = 'ls-audiovideo';
      videoHost.append(v);
      av = { video: v, destroy() { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); } };
    } else if (st.video) {
      av = createArchivalVideo(videoHost, {
        src: ctx.video(st.video.src), w: st.video.w || 320, h: st.video.h || 240,
        label: `${st.video.src}, 1998 footage: ${st.title}`, source: `${st.movie} · ${st.video.source || st.video.src}`,
        backdrop: st.video.backdrop ?? 'img/case_theatre.jpg',
      });
    }
    // Hotspots (question of type hotspot / explore).
    const hs = st.question?.hotspots || [];
    hotBox.setAttribute('aria-label', st.question?.groupLabel || 'Question hotspots');
    hotBox.innerHTML = hs.map((h) => `<button type="button" class="ls-hot" data-hot="${esc(h.key)}" aria-label="${esc(h.label)}" tabindex="-1" disabled style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%"></button>`).join('');
  }

  function questionMarkup(q) {
    const head = `<p class="ls-q__k kicker">${icon('info', { size: 16 })}Question</p><p class="ls-q__prompt">${rich(q.prompt)}</p>`;
    const type = q.type || (q.hotspots ? 'hotspot' : 'choice');
    if (type === 'hotspot') return `${head}<p class="ls-q__hint meta" data-k="qhint">${esc(q.hint || 'Select the answer in the picture.')}</p><div class="ls-q__actions"><button type="button" class="btn btn--ghost btn--sm" data-act="reveal">Show me</button></div>`;
    if (type === 'explore') return `${head}<p class="ls-q__hint meta" data-k="qhint">${esc(q.hint || 'Select each highlighted part to learn more.')}</p><div class="ls-q__info" data-k="qinfo" aria-live="polite"></div><div class="ls-q__actions"><button type="button" class="btn btn--primary btn--sm" data-act="explored">Continue${icon('arrowRight', { size: 16 })}</button></div>`;
    if (type === 'match') {
      const placed = new Set(Object.values(S.match.pairs));
      return `${head}<p class="ls-q__hint meta" data-k="qhint">${esc(q.hint || 'Choose an item, then where it belongs.')}</p>
        <div class="ls-match">
          <div class="ls-match__items" role="group" aria-label="Items">${q.items.map((it) => `<button type="button" class="ls-chip" data-item="${esc(it.id)}" aria-pressed="${S.match.pick === it.id}" ${placed.has(it.id) ? 'hidden' : ''}>${esc(it.label)}</button>`).join('')}</div>
          <ol class="ls-match__targets" role="list">${q.targets.map((t) => { const it = q.items.find((x) => x.id === S.match.pairs[t.id]); return `<li><span class="ls-match__label">${esc(t.label)}</span><button type="button" class="ls-slot${it ? ' is-filled' : ''}" data-slot="${esc(t.id)}">${it ? esc(it.label) : (S.match.pick ? 'Place here' : 'Empty')}</button></li>`; }).join('')}</ol>
        </div>
        <div class="ls-q__actions"><button type="button" class="btn btn--primary btn--sm" data-act="check" ${q.targets.every((t) => S.match.pairs[t.id]) ? '' : 'disabled'}>Check</button><button type="button" class="btn btn--ghost btn--sm" data-act="reveal">Show me</button></div>`;
    }
    const opts = type === 'truefalse' ? [{ key: true, text: 'True' }, { key: false, text: 'False' }] : q.options;
    return `${head}<div class="ls-q__opts" role="group" aria-label="Answers">${opts.map((o) => `<button type="button" class="ls-opt" data-opt="${esc(String(o.key))}"><span class="ls-opt__k mono">${esc(type === 'truefalse' ? String(o.text)[0] : String(o.key))}</span><span>${rich(o.text)}</span></button>`).join('')}</div>
      <p class="ls-q__hint meta" data-k="qhint">${esc(q.hint || 'Choose an answer.')}</p><div class="ls-q__actions"><button type="button" class="btn btn--ghost btn--sm" data-act="reveal">Show me</button></div>`;
  }

  function renderSlide(st) {
    if (S.qmode && st.question) {
      slide.innerHTML = `<div class="ls-q">${questionMarkup(st.question)}</div>`;
    } else if (S.confirmed && st.question) {
      const q = st.question;
      slide.innerHTML = `<div class="ls-q is-right"><p class="ls-q__k kicker">${icon('check', { size: 16 })}Correct</p>${q.correctText ? `<p class="ls-q__prompt">${rich(q.correctText)}</p>` : ''}${q.explanation ? `<p class="ls-q__exp">${rich(q.explanation)}</p>` : ''}
        <div class="ls-q__actions" data-k="cont" hidden><button type="button" class="btn btn--primary btn--sm" data-act="next">Continue${icon('arrowRight', { size: 16 })}</button></div></div>`;
    } else if (st.map) {
      slide.innerHTML = `<ul class="ls-map" role="list">${st.map.map((m) => `<li class="ls-map__row" data-at="map-${esc(m.key)}"><span class="ls-map__a">${rich(m.a)}</span><span class="ls-map__tilde" aria-label="corresponds to">~</span><span class="ls-map__b">${rich(m.b)}</span></li>`).join('')}</ul>`;
    } else if (st.slide?.length) {
      slide.innerHTML = `<ul class="ls-lines" role="list">${st.slide.map((l) => `<li class="ls-line${l.formula ? ' ls-line--formula' : ''}"${l.at ? ` data-at="${esc(l.at)}"` : ''}>${rich(l.text)}</li>`).join('')}</ul>`;
    } else {
      slide.innerHTML = st.question ? '<p class="ls-slide__empty meta">Listen, then answer the question that follows.</p>' : '';
    }
    refreshCueEls();
  }

  function renderTranscript() {
    const tr = S.track;
    transcript.innerHTML = tr.cues.length
      ? tr.cues.map((c, i) => `<li><button type="button" class="ls-cue" data-cue="${i}"><span class="ls-cue__t mono">${fmt(c.t0)}</span><span class="ls-cue__x">${esc(c.text)}</span></button></li>`).join('')
      : `<li class="ls-cue ls-cue--none meta">${tr.kind === 'none' ? 'No narration in this step.' : 'No captions for this step.'}</li>`;
  }

  function renderChrome() {
    const st = steps[S.i];
    K('stepno').textContent = `Step ${S.i + 1} of ${steps.length}`;
    K('movie').textContent = st.movie;
    K('heading').textContent = st.heading || st.title;
    K('alt').textContent = st.alt || '';
    K('orig').href = `../1998/?m=${st.movie}`;
    $('[data-act=next]').setAttribute('aria-label', S.i === steps.length - 1 ? 'Finish lesson' : 'Next step');
    $('[data-act=prev]').disabled = S.i === 0;
    if (barTitle) barTitle.textContent = `${S.i + 1}. ${st.title}`;
    stepBtns.forEach((b, i) => {
      b.classList.toggle('is-current', i === S.i);
      b.classList.toggle('is-done', S.done.has(i));
      b.querySelector('.check').classList.toggle('is-done', S.done.has(i));
      if (i === S.i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.style.setProperty('--p', S.done.has(i) ? 1 : 0);
    });
    pips.forEach((p, i) => { p.classList.toggle('is-current', i === S.i); p.classList.toggle('is-done', S.done.has(i)); p.style.setProperty('--p', S.done.has(i) ? 1 : 0); });
    frame.classList.toggle('cc-off', !S.cc);
  }

  function goTo(i, { autoplay = true } = {}) {
    clearTimeout(S.advanceTimer); S.advanceTimer = 0;
    root.classList.remove('is-upnext');
    S.i = Math.max(0, Math.min(steps.length - 1, i));
    S.qmode = false; S.confirming = false; S.confirmed = false;
    S.match = { pairs: {}, pick: null }; S.explored = new Set();
    setHot(null); setPicked(null);
    frame.classList.remove('is-question', 'is-complete', 'is-right');
    K('complete').hidden = true;
    const st = steps[S.i];
    setScene(st);
    setHotspots(false);
    renderChrome();
    renderSlide(st);
    let track;
    if (st.video) track = { kind: 'video', cues: cuesOf(st.video.captions), beats: beatsOf(st.video.beats), dur: st.video.dur || 0 };
    else if (st.clips?.length) {
      const keys = [...st.clips];
      if (st.preIfUnanswered && !S.answered) keys.unshift(st.preIfUnanswered);
      track = audioTrack(keys);
    } else track = { kind: 'none', cues: [], beats: beatsOf(st.beats), dur: 0 };
    playTrack(track, { autoplay });
    if (barTitle) barTitle.textContent = `${S.i + 1}. ${st.title}`;
    store.set(K_POS, { step: S.i, done: [...S.done] });
    // A silent step has no narration to wait for (its null source never ends):
    // its question opens at once.
    if (track.kind === 'none' && st.question) enterQuestion();
  }

  /* ---------- time-driven update ---------- */
  function update(t) {
    const tr = S.track; if (!tr) return;
    const want = new Set(tr.beats.filter((b) => t >= b.t - 0.02 && t < b.off).map((b) => b.name));
    if (S.confirmed) for (const b of steps[S.i].question?.confirmBeats || []) want.add(b);
    for (const n of S.beats) if (!want.has(n)) frame.classList.remove(`is-${n}`);
    for (const n of want) if (!S.beats.has(n)) frame.classList.add(`is-${n}`);
    S.beats = want;
    for (const el of cueEls) {
      if (el.dataset.at) el.classList.toggle('is-shown', el.dataset.at.split(' ').some((n) => want.has(n)));
      if (el.dataset.hl) el.classList.toggle('is-on', el.dataset.hl.split(' ').some((n) => want.has(n)));
    }
    // caption
    let ci = -1;
    for (let k = 0; k < tr.cues.length; k++) if (t >= tr.cues[k].t0 - 0.05) ci = k;
    if (ci >= 0 && tr.kind === 'video' && t > tr.cues[ci].t1 + 0.6) ci = -1; // video: clear between lines
    if (ci !== S.cue) {
      S.cue = ci;
      ccText.textContent = ci >= 0 ? tr.cues[ci].text : '';
      frame.classList.toggle('has-cc', ci >= 0);
      transcript.querySelectorAll('.ls-cue[data-cue]').forEach((b, k) => { b.classList.toggle('is-active', k === ci); b.classList.toggle('is-past', k < ci); });
    }
    // scenes
    const api = sceneApi({ t, beats: want });
    try { sceneInst?.update?.(t, api); stageInst?.update?.(t, api); } catch (e) { console.error(e); }
    // step progress
    const dur = tr.dur || src.snapshot().duration;
    const p = dur ? Math.min(1, t / dur) : 0;
    if (!S.done.has(S.i)) { stepBtns[S.i].style.setProperty('--p', p.toFixed(3)); pips[S.i].style.setProperty('--p', p.toFixed(3)); }
  }

  function loop() {
    S.raf = 0;
    src.tick?.();
    const s = src.snapshot();
    update(s.time);
    if (s.state === 'playing' || s.state === 'loading') S.raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!S.raf) S.raf = requestAnimationFrame(loop); };

  /* ---------- questions ---------- */
  const hotBtns = () => [...hotBox.querySelectorAll('.ls-hot')];
  function setHotspots(on) {
    frame.classList.toggle('is-question', on);
    hotBtns().forEach((b) => { b.tabIndex = on ? 0 : -1; b.disabled = !on; b.classList.remove('is-wrong'); });
  }
  function enterQuestion() {
    S.qmode = true;
    const q = steps[S.i].question;
    setHotspots(!!q.hotspots?.length);
    renderSlide(steps[S.i]);
    update(S.track.dur || src.snapshot().time);
  }
  function wrong(msg, el) {
    const hint = K('qhint');
    if (hint) { hint.textContent = msg; hint.classList.remove('is-wrong'); void hint.offsetWidth; hint.classList.add('is-wrong'); }
    if (el) { el.classList.remove('is-wrong'); void el.offsetWidth; el.classList.add('is-wrong'); }
  }
  function answer(key) {
    const st = steps[S.i], q = st.question;
    if (!q || !S.qmode) return;
    const type = q.type || (q.hotspots ? 'hotspot' : 'choice');
    if (type === 'explore') {
      const h = q.hotspots.find((x) => x.key === key);
      S.explored.add(key);
      setPicked(key);
      const info = K('qinfo'); if (info) info.innerHTML = `<p class="ls-q__exp"><strong>${esc(h.label)}.</strong> ${rich(h.info || '')}</p>`;
      hotBtns().forEach((b) => b.classList.toggle('is-visited', S.explored.has(b.dataset.hot)));
      return;
    }
    if (type === 'hotspot') {
      setPicked(key);
      if (key !== q.answer) {
        const h = q.hotspots.find((x) => x.key === key);
        wrong(`${h?.wrong || 'Not quite.'} Try again.`, hotBtns().find((x) => x.dataset.hot === key));
        return;
      }
      confirmAnswer(); return;
    }
    // choice / truefalse
    const ok = String(key) === String(q.answer);
    const btn = slide.querySelector(`[data-opt="${CSS.escape(String(key))}"]`);
    if (!ok) { const o = (q.options || []).find((x) => String(x.key) === String(key)); wrong(`${o?.wrong || 'Not quite.'} Try again.`, btn); btn?.setAttribute('aria-disabled', 'true'); return; }
    confirmAnswer();
  }
  function checkMatch() {
    const q = steps[S.i].question;
    const bad = q.targets.filter((t) => S.match.pairs[t.id] !== q.answer[t.id]);
    if (!bad.length) { confirmAnswer(); return; }
    for (const t of bad) delete S.match.pairs[t.id];
    renderSlide(steps[S.i]);
    wrong(`${bad.length === 1 ? 'One item is' : `${bad.length} items are`} in the wrong place. Try again.`);
  }
  function confirmAnswer() {
    const st = steps[S.i], q = st.question;
    S.answered = true; S.qmode = false; S.confirmed = true;
    setHotspots(false);
    frame.classList.add('is-right');
    renderSlide(st);
    if (q.confirm) { S.confirming = true; playTrack(audioTrack([q.confirm])); kick(); }
    else { update(0); const cont = K('cont'); if (cont) cont.hidden = false; markDone(S.i); if (S.auto) scheduleNext(2400); }
  }

  /* ---------- end of narration ---------- */
  function onEnded() {
    const st = steps[S.i];
    if (st.question && !S.confirmed) { markDone(S.i); enterQuestion(); return; }
    markDone(S.i);
    if (S.confirming) {
      S.confirming = false;
      const cont = K('cont'); if (cont) cont.hidden = false;
      if (S.auto) scheduleNext(900);
      return;
    }
    // `hold: true` (interactive steps: sliders, explorable drawings): the 1998
    // screen waited for NEXT, so no auto-advance; the Next button invites it.
    if (st.hold) { setHold(true); return; }
    if (S.i === steps.length - 1) { complete(); return; }
    if (S.auto) scheduleNext(1400);
  }
  function setHold(on) {
    S.holding = on;
    player.classList.toggle('is-hold', on);
    const sp = player.querySelector('.ls-selfpaced');
    sp.hidden = !(S.track?.kind === 'none');
  }
  /* ---------- hotspot hover/selection exposed to scenes ---------- */
  function setHot(key) {
    if (S.hot === key) return;
    if (S.hot) frame.classList.remove(`is-hot-${S.hot}`);
    S.hot = key || null;
    if (S.hot) { frame.classList.add(`is-hot-${S.hot}`); frame.dataset.hot = S.hot; } else delete frame.dataset.hot;
    frame.dispatchEvent(new CustomEvent('ls:hot', { detail: { hot: S.hot, picked: S.picked } }));
    if (S.track && !S.raf) update(src.snapshot().time);
  }
  function setPicked(key) {
    if (S.picked) frame.classList.remove(`is-picked-${S.picked}`);
    S.picked = key || null;
    if (S.picked) { frame.classList.add(`is-picked-${S.picked}`); frame.dataset.picked = S.picked; } else delete frame.dataset.picked;
    frame.dispatchEvent(new CustomEvent('ls:hot', { detail: { hot: S.hot, picked: S.picked } }));
    if (S.track && !S.raf) update(src.snapshot().time);
  }
  hotBox.addEventListener('pointerover', (e) => { const b = e.target.closest('.ls-hot'); if (b && !b.disabled) setHot(b.dataset.hot); });
  hotBox.addEventListener('pointerout', (e) => { const b = e.target.closest('.ls-hot'); if (b && !b.contains(e.relatedTarget)) setHot(document.activeElement?.closest?.('.ls-hot')?.dataset.hot || null); });
  hotBox.addEventListener('focusin', (e) => { const b = e.target.closest('.ls-hot'); if (b) setHot(b.dataset.hot); });
  hotBox.addEventListener('focusout', (e) => { if (!hotBox.contains(e.relatedTarget)) setHot(null); });
  function scheduleNext(ms) {
    clearTimeout(S.advanceTimer);
    root.classList.add('is-upnext');
    S.advanceTimer = setTimeout(() => { root.classList.remove('is-upnext'); if (S.i === steps.length - 1) complete(); else goTo(S.i + 1); }, ms);
  }
  function markDone(i) {
    S.done.add(i);
    store.set(K_POS, { step: S.i, done: [...S.done] });
    renderChrome();
  }
  function complete() {
    S.completed = true;
    progress.set(PROGRESS_ID, true);
    store.set(K_POS, { step: 0, done: [...S.done] });
    frame.classList.add('is-complete');
    K('complete').hidden = false;
    root.querySelector('.ls-done-chip').hidden = false;
  }

  /* ---------- events ---------- */
  function onState(s) {
    S.audio = s;
    root.dataset.audio = s; frame.dataset.audio = s;
    // Paused = the learner (or autoplay policy) paused the media. After the
    // narration ENDS looping scene animations keep running (is-ended).
    frame.classList.toggle('is-paused', s === 'paused' || (s === 'idle' && S.track?.kind !== 'none'));
    frame.classList.toggle('is-ended', s === 'ended');
    if (s === 'playing' || s === 'loading') {
      if (s === 'playing') { S.started = true; startBtn.hidden = true; }
      kick();
      if (S.qmode) { S.qmode = false; setHotspots(false); renderSlide(steps[S.i]); }
      if (S.advanceTimer) { clearTimeout(S.advanceTimer); S.advanceTimer = 0; root.classList.remove('is-upnext'); }
    }
    if (s === 'paused' && !S.started && S.track?.kind !== 'none') startBtn.hidden = false;
  }

  root.addEventListener('click', (e) => {
    const t = e.target;
    const term = t.closest('.ls-term');
    if (term) { term.setAttribute('aria-expanded', 'true'); openTerm(term); return; }
    const hot = t.closest('.ls-hot');
    if (hot) { answer(hot.dataset.hot); return; }
    const opt = t.closest('.ls-opt');
    if (opt) { const q = steps[S.i].question; answer(q.type === 'truefalse' ? opt.dataset.opt === 'true' : opt.dataset.opt); return; }
    const chip = t.closest('.ls-chip');
    if (chip) { S.match.pick = S.match.pick === chip.dataset.item ? null : chip.dataset.item; renderSlide(steps[S.i]); return; }
    const slot = t.closest('.ls-slot');
    if (slot) {
      const tid = slot.dataset.slot, cur = S.match.pairs[tid];
      if (S.match.pick) { for (const k of Object.keys(S.match.pairs)) if (S.match.pairs[k] === S.match.pick) delete S.match.pairs[k]; S.match.pairs[tid] = S.match.pick; S.match.pick = null; }
      else if (cur) { delete S.match.pairs[tid]; S.match.pick = cur; }
      renderSlide(steps[S.i]); return;
    }
    const cue = t.closest('.ls-cue[data-cue]');
    if (cue) {
      const c = S.track.cues[+cue.dataset.cue];
      if (S.qmode || S.confirmed) { goTo(S.i); }
      src.seek(c.t0, true); kick(); return;
    }
    const sb = t.closest('.ls-stepbtn');
    if (sb) { goTo(+sb.dataset.step); return; }
    const act = t.closest('[data-act]')?.dataset.act;
    if (act === 'start') { src.resume(); }
    else if (act === 'prev') goTo(S.i - 1);
    else if (act === 'next') next();
    else if (act === 'reveal') confirmAnswer();
    else if (act === 'check') checkMatch();
    else if (act === 'explored') confirmAnswer();
    else if (act === 'replay') { S.answered = false; goTo(0); }
  });
  root.addEventListener('change', (e) => {
    const act = e.target.dataset.act;
    if (act === 'auto') { S.auto = e.target.checked; store.set(K_AUTO, S.auto); if (!S.auto) { clearTimeout(S.advanceTimer); S.advanceTimer = 0; root.classList.remove('is-upnext'); } }
    if (act === 'cc') { S.cc = e.target.checked; store.set(K_CC, S.cc); renderChrome(); }
  });
  function next() {
    if (S.i === steps.length - 1) { markDone(S.i); src.pause(); complete(); return; }
    if (!S.track || S.track.kind === 'none') markDone(S.i);
    goTo(S.i + 1);
  }

  const onKey = (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const tg = e.target;
    if (tg.closest?.('input, textarea, select, [contenteditable], .transport, .ls-pop, .sc-controls')) return;
    const onControl = tg.closest?.('button, a, [role=button]');
    if (e.key === ' ' && !onControl) { e.preventDefault(); if (!S.started) src.resume(); else src.toggle(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(S.i - 1); }
    else if (e.key === 'c' || e.key === 'C') { S.cc = !S.cc; store.set(K_CC, S.cc); root.querySelector('[data-act=cc]').checked = S.cc; renderChrome(); }
  };
  document.addEventListener('keydown', onKey);

  // Debug / test hook (used by tools/modern_shot.mjs --step and verification scripts).
  const api = {
    goTo: (i, o = {}) => goTo(i, { autoplay: false, ...o }),
    state: () => ({ i: S.i, n: steps.length, qmode: S.qmode, confirmed: S.confirmed, beats: [...S.beats], started: S.started, t: src.snapshot().time, dur: S.track?.dur || src.snapshot().duration, kind: S.track?.kind, audio: S.audio, holding: S.holding, completed: S.completed, auto: S.auto, hot: S.hot, picked: S.picked }),
    setAuto: (on) => { S.auto = !!on; const cb = root.querySelector('[data-act=auto]'); if (cb) cb.checked = S.auto; if (!S.auto) { clearTimeout(S.advanceTimer); S.advanceTimer = 0; root.classList.remove('is-upnext'); } },
    seek: (t) => { src.seek(t, false); update(t); },
    answer, enterQuestion, next, complete, steps, lesson, progressId: PROGRESS_ID,
  };

  let alive = true;
  const dispose = () => {
    alive = false;
    clearTimeout(S.advanceTimer);
    cancelAnimationFrame(S.raf);
    srcOffs.forEach((f) => f());
    document.removeEventListener('keydown', onKey);
    try { pop.hidePopover(); } catch {}
    [...leaving].forEach(finishLeave);
    headRO.disconnect(); boostRO.disconnect(); cancelAnimationFrame(boostRaf);
    try { sceneInst?.destroy?.(sceneEl); stageInst?.destroy?.(); } catch (e) { console.error(e); }
    clearInterval(boostTimer); boostRO.disconnect();
    av?.destroy();
    bar?.destroy();
    if (window.__lesson === api) delete window.__lesson;
  };

  // Reveal after the stylesheets are in, then start (resolve so the router can focus the h1).
  await cssReady;
  if (alive) {
    root.style.visibility = '';
    goTo(S.i);
    window.__lesson = api;   // only once the first step is mounted (test hook)
    // If the browser blocked autoplay, offer an explicit start.
    setTimeout(() => { if (alive && !S.started && src.snapshot().state !== 'playing' && S.track?.kind !== 'none') startBtn.hidden = false; }, 700);
  }
  return dispose;
}
