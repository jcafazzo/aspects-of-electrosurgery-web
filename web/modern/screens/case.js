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
// Route #/case/<slug> dynamically imports content/cases/<slug>.js (case-module
// contract: AUTHORING.md); the catalog (content/catalog.js) supplies the
// breadcrumb, the 1998 movie run and the previous/next topic. Styles:
// styles/case.css + styles/archival.css (injected here).

import { findByRoute, neighbours, positionInModule } from '../content/catalog.js';
import { entryFor } from '../content/glossary.js';
import { parseVTT, ensureCss } from '../lib/util.js';
import { frameMarkup, ambientMarkup, fitFrame, scaleLabel, createGlow, ensureArchivalCss } from '../lib/archival.js';

// Chapter kinds: 'video' (original OR clip), 'narration' (one `snd`, or several
// `snds` played as one chapter; optional `scene`, `beats`, `gate`) and
// 'silent' (an original screen without sound: self-paced, `dwell` seconds on
// the timeline, a Continue button). See AUTHORING.md section 6.

/** A silent stretch of a chapter timeline that behaves like a media element. */
class SilentPiece extends EventTarget {
  constructor(dur) { super(); this.dur = dur; this._t = 0; this._on = false; this._iv = 0; this._at = 0; this.playbackRate = 1; this.defaultPlaybackRate = 1; this.volume = 1; this.muted = false; this.preload = 'auto'; }
  _tick() { if (!this._on) return; const now = performance.now(); this._t = Math.min(this.dur, this._t + ((now - this._at) / 1000) * this.playbackRate); this._at = now; }
  _emit(type) { this.dispatchEvent(new Event(type)); }
  get duration() { return this.dur; }
  get readyState() { return 4; }
  get paused() { return !this._on; }
  get seeking() { return false; }
  get ended() { return !this._on && this._t >= this.dur - 1e-3; }
  get currentTime() { this._tick(); return this._t; }
  set currentTime(t) { this._tick(); this._t = Math.min(this.dur, Math.max(0, t)); setTimeout(() => this._emit('seeked')); }
  play() {
    if (this._on) return Promise.resolve();
    if (this._t >= this.dur - 1e-3) this._t = 0;
    this._on = true; this._at = performance.now();
    this._iv = setInterval(() => {
      this._tick(); this._emit('timeupdate');
      if (this._t >= this.dur) { this._on = false; clearInterval(this._iv); this._emit('pause'); this._emit('ended'); }
    }, 100);
    setTimeout(() => this._emit('playing'));
    return Promise.resolve();
  }
  pause() { if (!this._on) return; this._tick(); this._on = false; clearInterval(this._iv); setTimeout(() => this._emit('pause')); }
  load() {}
  removeAttribute() { this.pause(); }
}

/** Several pieces (narration clips and/or silences) played as ONE continuous
 *  chapter: the HTMLMediaElement surface the player uses, on a chapter-local
 *  clock. `stopAt` (s) holds playback at a piece boundary and fires 'hold'. */
class Chain extends EventTarget {
  constructor(pieces, durs) {
    super();
    this.p = pieces; this.durs = durs.slice(); this.k = 0; this._paused = true; this.stopAt = null;
    this.hidden = true; this.disableRemotePlayback = true;
    this._re();
    pieces.forEach((el, i) => {
      el.addEventListener('ended', () => this._ended(i));
      for (const ev of ['timeupdate', 'waiting', 'playing', 'canplay', 'seeked', 'error']) el.addEventListener(ev, () => { if (i === this.k) this._emit(ev); });
      el.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(el.duration) && Math.abs(el.duration - this.durs[i]) > 0.01) { this.durs[i] = el.duration; this._re(); }
        this._emit('loadedmetadata');
      });
      // An outside pause (OS media keys, unplugged headphones) of the playing piece.
      el.addEventListener('pause', () => { if (i === this.k && !this._paused && !el.ended) { this._paused = true; this._emit('pause'); } });
    });
  }
  _re() { this.off = []; let t = 0; for (const d of this.durs) { this.off.push(t); t += d; } this.total = t; }
  _emit(type) { this.dispatchEvent(new Event(type)); }
  _set(el, t) { const f = () => { try { el.currentTime = t; } catch {} }; if (el.readyState >= 1) f(); else el.addEventListener('loadedmetadata', f, { once: true }); }
  _ended(i) {
    if (i !== this.k) return;
    const n = i + 1;
    if (n >= this.p.length) { this._paused = true; this._emit('ended'); return; }
    this.k = n; this._set(this.p[n], 0);
    if (this.stopAt != null && this.off[n] >= this.stopAt - 0.05 && this.off[i] < this.stopAt) { this._paused = true; this._emit('hold'); return; }
    if (!this._paused) this.p[n].play()?.catch?.(() => {});
  }
  get duration() { return this.total; }
  get readyState() { return Math.max(1, this.p[this.k].readyState || 0); }
  get paused() { return this._paused; }
  get seeking() { return false; }
  get ended() { return this.k === this.p.length - 1 && this.p[this.k].ended; }
  get currentTime() { return this.off[this.k] + (this.p[this.k].currentTime || 0); }
  set currentTime(t) {
    let i = this.p.length - 1;
    for (let j = 0; j < this.p.length; j++) if (t < this.off[j] + this.durs[j] - 0.02) { i = j; break; }
    if (i !== this.k) { this.p[this.k].pause(); this.k = i; }
    this._set(this.p[i], Math.max(0, t - this.off[i]));
    if (!this._paused) this.p[i].play()?.catch?.(() => {});
  }
  play() {
    if (this.ended) this.currentTime = 0;
    this._paused = false;
    this._emit('play');
    return this.p[this.k].play();
  }
  pause() { if (this._paused) return; this._paused = true; this.p[this.k].pause(); setTimeout(() => this._emit('pause')); }   // async, like media elements
  load() { this.p.forEach((x) => x.load?.()); }
  removeAttribute(a) { this.p.forEach((x) => x.removeAttribute?.(a)); }
  set volume(v) { this.p.forEach((x) => { x.volume = v; }); }
  set muted(v) { this.p.forEach((x) => { x.muted = v; }); }
  set playbackRate(v) { this.p.forEach((x) => { x.playbackRate = v; }); }
  set defaultPlaybackRate(v) { this.p.forEach((x) => { x.defaultPlaybackRate = v; }); }
  get preload() { return this.p[0].preload; }
  set preload(v) { this.p.forEach((x) => { x.preload = v; }); }
}

const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
/** Seconds a silent chapter stays on the timeline (reading time) unless it sets `dwell`. */
export function dwellOf(c) {
  if (typeof c.dwell === 'number') return c.dwell;
  const n = (c.text || []).reduce((a, p) => a + words(p.body), 0) + (c.table ? [c.table.head || [], ...(c.table.rows || [])].flat().reduce((a, s) => a + words(s), 0) : 0);
  return Math.round(Math.min(120, Math.max(8, 4 + n / 3.3)));
}
/** Normalise a chapter's timeline: pieces [{ snd?, silence?, dur, ... }], offsets, captions and beats on the chapter clock. */
export function timelineOf(c) {
  let pieces = null;
  if (c.kind === 'silent') pieces = [{ silence: dwellOf(c), dur: dwellOf(c) }];
  else if (c.kind === 'narration' && Array.isArray(c.snds)) pieces = c.snds.map((s) => ({ ...s, dur: s.silence != null ? s.silence : s.dur }));
  const offs = [];
  let dur = c.dur;
  if (pieces) { let t = 0; for (const p of pieces) { offs.push(t); t += p.dur; } dur = t; }
  const caps = [...(c.captions || [])];
  const beats = [...(c.beats || [])];
  (pieces || []).forEach((p, k) => {
    for (const q of p.captions || []) caps.push([q[0] + offs[k], q[1] + offs[k], q[2]]);
    for (const b of p.beats || []) beats.push([b[0] + offs[k], b[1], b[2] != null ? b[2] + offs[k] : undefined]);
  });
  caps.sort((a, b) => a[0] - b[0]);
  return { pieces, offs, dur, caps, beats };
}

export const title = 'Operating Room case';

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
  page: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
  tap: '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.7-2.3L4.6 16a1.5 1.5 0 0 1 2.3-1.9L9 16"/>',
};
const ico = (name, size = 20, label = '') => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"'}>${P[name] || ''}</svg>`;

export { parseVTT };

function loadPrefs() {
  try { return { volume: 1, muted: false, rate: 1, captions: true, autoplay: true, ...JSON.parse(localStorage.getItem(PREFS_KEY)) }; } catch { return { volume: 1, muted: false, rate: 1, captions: true, autoplay: true }; }
}

function ensureStyles(scenes = false) {
  const href = new URL('../styles/case.css', import.meta.url).href;
  let link = document.querySelector('link[data-case-css]');
  if (!link) {
    link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href });
    link.dataset.caseCss = '';
    document.head.append(link);
  }
  const own = link.sheet ? Promise.resolve() : new Promise((r) => { link.addEventListener('load', r, { once: true }); link.addEventListener('error', r, { once: true }); setTimeout(r, 1500); });
  return Promise.all([own, ensureArchivalCss(), scenes ? ensureCss(new URL('../styles/scenes.css', import.meta.url).href) : null]);
}

/** Load content/cases/<slug>.js and its catalog entry. Throws if either is missing. */
async function loadCase(slug) {
  if (!/^[\w-]+$/.test(slug || '')) throw new Error('bad case id');
  const mod = await import(`../content/cases/${slug}.js`);
  const data = mod.default;
  const entry = findByRoute('case', slug);
  if (!data || !entry) throw new Error(`Case "${slug}" is not in the catalog`);
  const { prev, next } = neighbours(entry.item.id);
  const pos = positionInModule(entry.item.id);
  const link = (e, fallback) => {
    if (!e) return fallback;
    if (e.area && entry.area && e.area.id !== entry.area.id) return fallback; // do not cross areas backwards
    const sub = e.kind === 'exam' ? 'Area exam' : e.kind === 'interactive' ? 'Interactive' : e.kind === 'intro' ? 'Introduction' : e.module && e.module !== entry.module ? 'Next module' : 'Next topic';
    return { title: e.item.title, href: e.item.route || '#/', sub, topicId: e.item.id };
  };
  const home = { title: entry.area.name, sub: 'Back to the course', href: '#/', note: 'The first topic of this area. The 1998 back arrow returned to the main menu here.' };
  return {
    ...data,
    title: data.title || entry.item.title,
    topicId: entry.item.id,
    movies: entry.item.movies,
    area: { id: entry.area.id, n: entry.area.n, name: entry.area.name, subtitle: entry.area.subtitle },
    module: { id: entry.module.id, title: entry.module.title, topicIndex: pos.n, topicCount: pos.count },
    original: data.original || { href: `../1998/?m=${entry.item.movies[0]}`, label: 'Open this sequence in the 1998 original' },
    prev: prev && prev.area?.id === entry.area.id ? { ...link(prev, home), sub: 'Previous topic', note: prev.module?.title || '' } : home,
    next: { ...link(next, { title: 'Back to the course', href: '#/', sub: 'Course' }), teaser: data.teaser?.text, snd: data.teaser?.snd, dur: data.teaser?.dur, movie: data.teaser?.movie },
  };
}

export async function mount(root, ctx) {
  const data = await loadCase(ctx.params[0]); // a rejection makes the router show the placeholder

  const { icon, progress } = ctx;
  const prefs = loadPrefs();
  const savePrefs = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch {} };
  const offs = [];                          // listener disposers
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); };

  root.classList.add('case');
  root.style.opacity = '0';
  ensureStyles(data.chapters.some((c) => c.scene)).then(() => { root.style.opacity = ''; if (root.isConnected) layout(); });
  document.title = `${data.title} - Aspects of Electrosurgery`;

  // ---------- timeline model ----------
  const ch = data.chapters.map((c, i) => {
    const tl = timelineOf(c);
    const src = c.source || (tl.pieces ? tl.pieces.filter((p) => p.snd).map((p) => p.source).filter(Boolean).join(' + ') : '') || '';
    return { ...c, i, cues: [], start: 0, watched: false, played: 0, dur: tl.dur, pieces: tl.pieces, offs: tl.offs, caps: tl.caps, beatList: tl.beats, source: src, gatePassed: false, gateOpen: false };
  });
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
  // Glossary: entries are TERMS codes ('C7') or { code, term, aliases, label };
  // label and definition come from content/glossary.js (the 1998 TERMS movie,
  // verbatim). In text, [word] links the entry whose term/alias is `word`;
  // [[shown words|CODE]] links any TERMS code directly.
  const glossList = [], glossByCode = new Map(), glossWords = new Map();
  const addGloss = (g) => {
    const o = typeof g === 'string' ? { code: g } : g;
    const code = String(o.code || '').toUpperCase();
    let e = glossByCode.get(code);
    if (!e) {
      const t = entryFor(code);
      const def = t?.def || o.def || '';
      e = { code, label: o.label || t?.term || o.term || code, def: def.charAt(0).toUpperCase() + def.slice(1) };
      if (!e.def) return null;
      glossByCode.set(code, e); glossList.push(e);
    }
    for (const w of [o.term, ...(o.aliases || [])].filter(Boolean)) glossWords.set(w.toLowerCase(), e);
    return e;
  };
  (data.glossary || []).forEach(addGloss);
  const LINK = /\[\[([^|\]]+)\|([^\]]+)\]\]|\[([^\]]+)\]/g;
  const allText = ch.flatMap((c) => [...(c.text || []).map((p) => p.body), ...(c.table ? [...(c.table.head || []), ...(c.table.rows || []).flat()] : [])]);
  for (const s of allText) for (const m of String(s).matchAll(LINK)) if (m[2]) addGloss(m[2]);
  const richText = (s) => esc(s).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]|\[([^\]]+)\]/g, (_, shown, code, word) => {
    const t = shown ?? word;
    const g = code ? glossByCode.get(code.toUpperCase()) : glossWords.get(word.toLowerCase());
    return g ? `<a class="cs-term" href="#gloss-${g.code}" data-term="${g.code}">${t}</a>` : t;
  });
  const kindLabel = (c) => (c.kind === 'video' ? 'Archival clip' : c.kind === 'silent' ? 'Self-paced' : 'Narration');
  const kindIcon = (c) => (c.kind === 'video' ? 'film' : c.kind === 'silent' ? 'page' : 'wave');
  const nClips = ch.filter((c) => c.kind === 'video').length;
  const plural = (n, one, many = `${one}s`) => `<span class="num">${n}</span>&nbsp;${n === 1 ? one : many}`;
  const keyPoints = data.keyPoints || [];
  const andList = (a) => (a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);

  root.innerHTML = `
  <header class="case__head wrap">
    <nav class="case__crumbs meta" aria-label="Breadcrumb">
      <ol role="list">
        <li><a href="#/">Course</a></li>
        <li><span class="case__pip mono" style="background:var(--area-${data.area.n})">${pad2(data.area.n)}</span>${esc(data.area.name)}</li>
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
          <span class="chip">${plural(ch.length, 'chapter')}</span>
          ${nClips ? `<span class="chip">${ico('film', 14)}${plural(nClips, 'archival clip')}</span>` : ''}
          <span class="chip num" data-total>${fmt(total)}</span>
          <span class="chip case__status" data-status></span>
        </div>
      </div>
    </div>
  </header>

  <div class="case__grid wrap">
    <section class="cs-player" aria-label="Case player">
      <div class="cs-stage" data-stage tabindex="-1">
        ${ambientMarkup(data.backdrop || 'img/case_theatre.jpg')}

        <div class="cs-topbar">
          <span class="arch-tag arch-tag--rec"><span class="arch-tag__dot"></span><span data-tag-kind>1998 archival footage</span></span>
          <span class="arch-tag arch-tag--src mono" data-tag-src></span>
          <span class="cs-topbar__ch" data-topbar-ch></span>
        </div>

        <div class="cs-viewport" data-viewport>
          ${frameMarkup('', 'data-frame hidden')}
          <div class="cs-card" data-card hidden>
            <img class="cs-card__img" src="${data.cardImage || 'img/case_electrode.jpg'}" alt="" decoding="async">
            <div class="cs-card__body" data-card-body>
              <p class="cs-card__kicker"><span class="cs-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span data-card-kicker></span></p>
              <div class="cs-card__text" data-card-text></div>
              <div class="cs-card__extra" data-card-extra></div>
            </div>
            <div class="cs-card__scene" data-card-scene hidden><div class="cs-scenebox" data-scenebox></div></div>
          </div>
          <div class="cs-gate" data-gate hidden></div>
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
            ${ch.length > 1 ? `<div><dt><kbd>1</kbd>&ndash;<kbd>${Math.min(9, ch.length)}</kbd></dt><dd>Go to chapter</dd></div>` : ''}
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
                <span class="cs-chapter__kind cs-chapter__kind--${c.kind}">${ico(kindIcon(c), 13)}${kindLabel(c)}</span>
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

  ${keyPoints.length || glossList.length ? `<div class="case__more wrap${keyPoints.length && glossList.length ? '' : ' case__more--single'}">
    ${keyPoints.length ? `<section class="cs-points" aria-labelledby="cs-points-title">
      <header class="cs-section-head">
        <p class="kicker">From the 1998 screens</p>
        <h2 class="cs-section-title" id="cs-points-title">Key points</h2>
      </header>
      <ol class="cs-points__list" role="list">
        ${keyPoints.map((k, n) => {
          const c = ch.find((x) => x.id === k.chapter);
          return `<li class="cs-point">
            <span class="cs-point__n mono">${pad2(n + 1)}</span>
            <p class="cs-point__text">${esc(k.text)}</p>
            <button class="cs-point__jump" type="button" data-jump="${c.i}:${k.at}">
              ${ico(c.kind === 'silent' ? 'page' : 'wave', 14)}<span>${c.kind === 'silent' ? 'See' : 'Hear'} it in chapter ${c.i + 1}</span><span class="visually-hidden">: ${esc(c.title)}</span>
            </button>
          </li>`;
        }).join('')}
      </ol>
      ${(() => { const ms = [...new Set(keyPoints.map((k) => k.movie || ch.find((x) => x.id === k.chapter).movie))]; return `<p class="cs-points__src meta">Verbatim from the text panels of the 1998 movie${ms.length === 1 ? '' : 's'} ${andList(ms)}.</p>`; })()}
    </section>` : ''}

    ${glossList.length ? `<section class="cs-gloss" aria-labelledby="cs-gloss-title">
      <header class="cs-section-head">
        <p class="kicker">1998 glossary</p>
        <h2 class="cs-section-title" id="cs-gloss-title">Terms in this case</h2>
      </header>
      <div class="cs-gloss__list">
        ${glossList.map((g) => `
        <details class="cs-gloss__item" id="gloss-${g.code}">
          <summary><span>${esc(g.label)}</span>${icon('chevronDown', { size: 16 })}</summary>
          <p>${esc(g.def)}</p>
        </details>`).join('')}
      </div>
      <a class="link-arrow cs-gloss__all" href="#/glossary"><span>Full glossary</span>${icon('arrowRight', { size: 16 })}</a>
    </section>` : ''}
  </div>` : ''}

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
      ${data.next.teaser ? `<figure class="cs-teaser">
        <blockquote class="cs-teaser__quote serif">${esc(data.next.teaser)}</blockquote>
        <figcaption class="meta">
          <button class="cs-teaser__play" type="button" data-teaser aria-label="Play the 1998 narration of this line">${icon('play', { size: 14 })}</button>
          <span>${data.next.movie} narration, ${Math.round(data.next.dur)} s</span>
        </figcaption>
      </figure>` : ''}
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
    cardBody: $('[data-card-body]'), cardExtra: $('[data-card-extra]'), sceneCol: $('[data-card-scene]'), sceneBox: $('[data-scenebox]'), gate: $('[data-gate]'),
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
      m.className = 'arch-video';
      m.setAttribute('aria-label', `${c.source}, 1998 operating-room footage: ${c.title}`);
      m.hidden = true;
      m.width = c.w; m.height = c.h;
      el.media.append(m);
    } else if (c.pieces) {
      const pieces = c.pieces.map((p) => {
        if (p.snd == null) return new SilentPiece(p.dur);
        const a = new Audio();
        a.preload = c.i === 0 ? 'auto' : 'metadata';
        a.src = ctx.assets(p.snd);
        return a;
      });
      m = new Chain(pieces, c.pieces.map((p) => p.dur));
      if (c.gate && c.offs.some((o, k) => k > 0 && Math.abs(o - c.gate.at) < 0.06)) m.stopAt = c.gate.at;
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
  Promise.all(ch.map((c) => (c.vtt
    ? fetch(c.vtt).then((r) => (r.ok ? r.text() : '')).then((t) => { c.cues = parseVTT(t); }).catch(() => {})
    : Promise.resolve().then(() => { c.cues = c.caps.map(([start, end, text]) => ({ start, end, text })); })))).then(() => {
    if (!root.isConnected) return;
    el.transcript.innerHTML = ch.map((c) => `
      <section class="cs-tx__ch" data-tx-ch="${c.i}">
        <h3 class="cs-tx__head"><span class="mono">${pad2(c.i + 1)}</span> ${esc(c.title)}</h3>
        ${c.kind === 'silent' && !c.cues.length ? `<p class="cs-tx__note meta">Self-paced 1998 screen, no narration.</p>` : ''}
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
  // ---------- per-chapter scene (lib/scenes.js objects) ----------
  let scene = null, sceneOf = null, sceneBeats = new Set(), cueEls = [];
  const sceneApi = (c, extra = {}) => ({
    t: 0, beats: sceneBeats, step: c, chapter: c, lesson: data, ctx, stage: el.stage, frame: el.card, layer: el.sceneBox,
    reduced: ctx.reducedMotion(), asset: ctx.assets, video: ctx.video, icon: ctx.icon, ...extra,
  });
  function mountScene(c) {
    if (sceneOf === c) return;
    if (scene) { try { scene.destroy?.(); } catch (e) { console.error(e); } }
    for (const n of sceneBeats) el.card.classList.remove(`is-${n}`);
    sceneBeats = new Set();
    el.sceneBox.innerHTML = ''; el.sceneBox.className = 'cs-scenebox';
    scene = null; sceneOf = c;
    el.sceneCol.hidden = !c.scene;
    if (c.scene) {
      const box = document.createElement('div');
      box.className = 'ls-scene cs-scene';
      el.sceneBox.append(box);
      el.sceneBox.setAttribute('role', 'img');
      el.sceneBox.setAttribute('aria-label', c.alt || c.title);
      try { c.scene.mount(box, sceneApi(c)); scene = c.scene; } catch (e) { console.error(e); }
    }
    cueEls = [...el.card.querySelectorAll('[data-at], [data-hl]')];
  }
  function applyBeats(c, local) {
    const want = new Set((c.beatList || []).filter(([t, , off]) => local >= t - 0.02 && (off == null || local < off)).map((b) => b[1]));
    if (c.gatePassed && c.gate?.beats) for (const b of c.gate.beats) want.add(b);
    for (const n of sceneBeats) if (!want.has(n)) el.card.classList.remove(`is-${n}`);
    for (const n of want) if (!sceneBeats.has(n)) el.card.classList.add(`is-${n}`);
    sceneBeats = want;
    for (const e of cueEls) {
      if (e.dataset.at) e.classList.toggle('is-shown', e.dataset.at.split(' ').some((n) => want.has(n)));
      if (e.dataset.hl) e.classList.toggle('is-on', e.dataset.hl.split(' ').some((n) => want.has(n)));
    }
    if (scene?.update) { try { scene.update(local, sceneApi(c, { t: local, beats: want })); } catch (e) { console.error(e); } }
  }

  // ---------- long text: shrink type, then scroll (never clip) ----------
  function fitCard() {
    const c = ch[st.cur];
    if (c.kind === 'video' || el.card.hidden) return;
    const body = el.cardBody;
    body.classList.remove('is-scroll');
    body.removeAttribute('tabindex');
    let f = 1;
    body.style.setProperty('--fit', '1');
    const over = () => body.scrollHeight > body.clientHeight + 2;
    const floor = el.stage.clientWidth < 600 ? 0.86 : 0.64;   // phones: keep >= ~14 px, scroll instead
    while (over() && f > floor) { f = Math.round((f - 0.06) * 100) / 100; body.style.setProperty('--fit', String(f)); }
    if (over()) { body.classList.add('is-scroll'); body.tabIndex = 0; }
  }

  // ---------- gate: the 1998 "click X to continue" ----------
  function placeGate() {
    const c = ch[st.cur], g = c.gate;
    const hot = el.gate.querySelector('[data-gate-hot]');
    if (!g || !hot) return;
    const tgt = g.target && el.sceneBox.querySelector(g.target.in || '.co-box, .sc-figure__frame img, svg') || el.sceneBox;
    const r = tgt.getBoundingClientRect(), v = el.viewport.getBoundingClientRect();
    if (!r.width) { hot.hidden = true; return; }
    const T = g.target || { x: 0, y: 0, w: 100, h: 100 };
    hot.hidden = false;
    Object.assign(hot.style, { left: `${r.left - v.left + (r.width * T.x) / 100}px`, top: `${r.top - v.top + (r.height * T.y) / 100}px`, width: `${(r.width * T.w) / 100}px`, height: `${(r.height * T.h) / 100}px` });
  }
  function openGate(c) {
    if (c.gateOpen || c.gatePassed) return;
    c.gateOpen = true;
    st.playing = false;
    media().pause();
    const g = c.gate;
    el.gate.innerHTML = `
      ${g.target && c.scene ? `<button class="cs-gate__hot" type="button" data-gate-hot aria-label="${esc(g.label || g.prompt)}"><span class="cs-gate__ring" aria-hidden="true"></span></button>` : ''}
      <div class="cs-gate__prompt" role="group" aria-label="Interaction">
        <span class="cs-gate__icon" aria-hidden="true">${ico('tap', 18)}</span>
        <span class="cs-gate__text">${richText(g.prompt)}</span>
        ${g.target && c.scene ? '' : `<button class="btn btn--primary btn--sm" type="button" data-gate-go>${esc(g.button || 'Continue')}</button>`}
      </div>`;
    el.gate.hidden = false;
    el.stage.classList.add('has-gate');
    placeGate();
    announce(g.prompt);
    paint(true);
    requestAnimationFrame(() => (el.gate.querySelector('[data-gate-hot]:not([hidden]), [data-gate-go]'))?.focus({ preventScroll: true }));
  }
  function closeGate() {
    for (const c of ch) c.gateOpen = false;
    el.gate.hidden = true; el.gate.innerHTML = '';
    el.stage.classList.remove('has-gate');
  }
  function passGate() {
    const c = ch[st.cur];
    if (!c.gate) return;
    c.gatePassed = true;
    closeGate();
    if (media().currentTime < c.gate.at) { try { media().currentTime = c.gate.at; } catch {} }
    doPlay();
  }
  on(el.gate, 'click', (e) => { if (e.target.closest('[data-gate-hot], [data-gate-go]')) passGate(); });
  const nudgeGate = () => { const p = el.gate.querySelector('.cs-gate__prompt'); if (!p) return; p.classList.remove('is-nudge'); void p.offsetWidth; p.classList.add('is-nudge'); el.gate.querySelector('[data-gate-hot], [data-gate-go]')?.focus({ preventScroll: true }); };

  const tableHtml = (tb) => `<div class="cs-table-wrap" data-noplay tabindex="0" role="region" aria-label="${esc(tb.caption || 'Table')}">
    <table class="cs-table">${tb.caption ? `<caption class="visually-hidden">${esc(tb.caption)}</caption>` : ''}
      ${tb.head ? `<thead><tr>${tb.head.map((h, k) => (k === 0 && !h ? '<td></td>' : `<th scope="col">${richText(h)}</th>`)).join('')}</tr></thead>` : ''}
      <tbody>${(tb.rows || []).map((r) => `<tr>${r.map((x, k) => (k === 0 ? `<th scope="row">${richText(x)}</th>` : `<td>${richText(x)}</td>`)).join('')}</tr>`).join('')}</tbody>
    </table></div>`;

  // ---------- chapter switching ----------
  function show(i) {
    const c = ch[i];
    for (const x of ch) if (x.kind === 'video') x.el.hidden = x !== c;
    closeGate();
    el.frame.hidden = c.kind !== 'video';
    el.card.hidden = c.kind === 'video';
    el.stage.dataset.kind = c.kind;
    el.tagKind.textContent = c.kind === 'video' ? '1998 archival footage' : c.kind === 'silent' ? '1998 screen' : '1998 narration';
    el.tagSrc.textContent = c.kind === 'video' ? `${c.movie} · ${c.source} · ${c.w}×${c.h}` : `${c.movie}${c.source ? ` · ${c.source}` : ''}`;
    el.topbarCh.innerHTML = `<span class="mono">${pad2(i + 1)}/${pad2(ch.length)}</span> ${esc(c.title)}`;
    if (c.kind !== 'video') {
      const text = c.text || [];
      el.cardKicker.textContent = `Chapter ${i + 1} · ${c.title}`;
      el.cardText.innerHTML = text.map((p, k) => `<p class="cs-card__p${p.heading ? ' cs-card__p--head' : ''}" data-p="${k}">${richText(p.body)}</p>`).join('');
      el.cardExtra.innerHTML = `${c.table ? tableHtml(c.table) : ''}${c.kind === 'silent' ? `<p class="cs-card__cont"><button class="btn btn--primary btn--sm" type="button" data-continue>${i < ch.length - 1 ? `<span>Continue</span>${ctx.icon('arrowRight', { size: 16 })}` : `<span>Finish</span>${ctx.icon('check', { size: 16 })}`}</button><span class="meta">Self-paced screen</span></p>` : ''}`;
      el.card.classList.toggle('has-scene', !!c.scene);
      el.card.classList.toggle('no-text', !text.length && !c.table && c.kind !== 'silent');
      el.card.classList.toggle('has-table', !!c.table);
      el.card.classList.toggle('is-silent', c.kind === 'silent');
      mountScene(c);
    } else mountScene(c);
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
    const g = ch[i].gate;
    if (g) { ch[i].gatePassed = t >= g.at - 0.01; if (ch[i].gateOpen) closeGate(); }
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
    if (ch[st.cur].gateOpen) { nudgeGate(); return; }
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
    on(m, 'hold', () => { if (c.i === st.cur) openGate(c); });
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
        ${data.next.teaser ? `<p class="cs-overlay__quote serif">&ldquo;${esc(data.next.teaser)}&rdquo;</p>` : ''}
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

    // Narration card: original text panels appear as they are spoken
    // (`page`: 1998 board pages, only the current page is on the card).
    if (c.kind !== 'video') {
      const text = c.text || [];
      const said = (p, n) => (c.kind === 'silent' ? true : !st.started && st.cur === 0 ? n === 0 : local >= p.at - 0.05);
      let page;
      text.forEach((p, n) => { if (p.page != null && (page === undefined || said(p, n))) page = p.page; });
      let changed = false;
      text.forEach((p, n) => {
        const node = el.cardText.children[n];
        if (!node) return;
        node.classList.toggle('is-said', said(p, n));
        const hide = p.page != null && p.page !== page;
        if (node.hidden !== hide) { node.hidden = hide; changed = true; }
      });
      if (changed) fitCard();
      applyBeats(c, local);
      if (c.gate && !c.gatePassed && !c.gateOpen && st.playing && local >= c.gate.at - 0.02) openGate(c);
    }
  }

  // ---------- animation loop: smooth UI + ambient glow ----------
  const glow = createGlow(el.glow);
  function drawGlow(now) {
    const c = ch[st.cur];
    if (c.kind !== 'video') return;
    glow.draw(c.el, now, lastGlow === 0);
    lastGlow = now;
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
    const small = el.stage.classList.contains('is-compact');
    const s = fitFrame(el.frame, { width: vw, height: vh }, { w, h, max: fs ? 3 : 2, padX: small ? 0 : 56, padY: small ? 0 : 38 });
    const sc = scaleLabel(s);
    if (c.kind === 'video') el.tagSrc.textContent = `${c.movie} · ${c.source} · ${w}×${h} · shown ${sc}`;
    el.stage.style.setProperty('--frame-h', `${Math.round(h * s)}px`);
    if (c.kind !== 'video') {
      if (c.scene) {
        // Scenes are drawn on a 16:9 layer (as in lessons), as large as the column allows.
        const cs = getComputedStyle(el.sceneCol);
        const W = el.sceneCol.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const H = el.sceneCol.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        // `fill` scenes (framed originals) take the whole column; others are 16:9.
        const fill = c.scene.fill && !(H < 20);
        const bw = fill ? W : Math.max(0, Math.min(W, H > 20 ? (H * 16) / 9 : W));
        el.sceneBox.style.width = `${Math.round(bw)}px`;
        el.sceneBox.style.height = `${Math.round(fill ? H : (bw * 9) / 16)}px`;
      }
      fitCard();
      placeGate();
    }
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
  const teaser = new Audio();
  teaser.preload = 'none';
  const teaserBtn = $('[data-teaser]');
  if (teaserBtn && data.next.snd) {
    teaser.src = ctx.assets(data.next.snd);
    const paintTeaser = () => { teaserBtn.innerHTML = ctx.icon(teaser.paused ? 'play' : 'pause', { size: 14 }); teaserBtn.setAttribute('aria-label', teaser.paused ? 'Play the 1998 narration of this line' : 'Pause narration'); };
    on(teaserBtn, 'click', () => { if (teaser.paused) { doPause(); teaser.currentTime = 0; teaser.play().catch(() => {}); } else teaser.pause(); });
    ['play', 'pause', 'ended'].forEach((ev) => on(teaser, ev, paintTeaser));
  }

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
  on(el.card, 'click', (e) => {
    if (!e.target.closest('[data-continue]')) return;
    const c = ch[st.cur];
    c.played = Math.max(c.played, c.dur); markWatched(c);
    if (st.cur < ch.length - 1) goto(st.cur + 1, 0, { play: true, announceIt: true });
    else { doPause(); st.ended = true; showOverlay('done'); paint(true); }
  });
  on(el.viewport, 'pointerup', (e) => {
    if (e.target.closest('button, a, .cs-overlay.is-on, [data-noplay], .cs-gate, .cs-card__body.is-scroll')) return;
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
  const api = { seek: (t) => seekGlobal(t, { play: false }), goto, play: doPlay, pause: doPause, passGate, state: () => ({ ...st, t: globalTime(), total, chapter: st.cur, local: media().currentTime, gateOpen: !!ch[st.cur].gateOpen, beats: [...sceneBeats], watched: ch.filter((c) => c.watched).map((c) => c.id) }), chapters: ch };
  root.__case = api;
  window.__case = api;

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(idleT);
    ro.disconnect();
    offs.forEach((f) => f());
    try { scene?.destroy?.(); } catch {}
    for (const c of ch) { c.el.pause(); c.el.removeAttribute('src'); c.el.load(); }
    teaser.pause();
    if (document.fullscreenElement && root.contains(document.fullscreenElement)) document.exitFullscreen().catch(() => {});
    if (window.__case === api) delete window.__case;
  };
}
