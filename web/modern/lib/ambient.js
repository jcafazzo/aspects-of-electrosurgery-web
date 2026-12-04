// Ambient video: a decorative, muted, looping clip laid over an existing
// poster <img>. The poster is always the layout; the video is an absolutely
// positioned overlay that cross-fades in once it is actually playing, so the
// page looks identical (and complete) with or without it.
//
//   import { ambient, motionToggle } from '../lib/ambient.js';
//   const a = ambient(mediaEl, { src: 'img/x_loop.mp4', poster: 'img/x.jpg' });            // plays while in view
//   const b = ambient(mediaEl, { src, poster, trigger: cardEl });                          // hover / focus only
//   a.destroy();
//
// Rules (modern/VIDEO.md + README "Generated video"):
// - never loaded under prefers-reduced-motion, Save-Data or a 2G connection;
// - no network request until the clip should first play (src set lazily);
// - plays only in view and while the tab is visible; paused otherwise;
// - `trigger` clips play on hover/focus with a fine pointer; on touch screens
//   they play when well in view instead, and only ONE ambient clip plays at a
//   time there (the most visible), so a phone never runs several at once;
// - a site-wide "pause motion" preference (localStorage aes2026.motion) stops
//   all of them; motionToggle() renders the WCAG 2.2.2 control for it.

import { store, ensureCss } from './util.js';

const KEY = 'aes2026.motion';
const mq = (q) => (typeof matchMedia === 'function' ? matchMedia(q) : { matches: false, addEventListener() {}, removeEventListener() {} });
const reduce = mq('(prefers-reduced-motion: reduce)');
const finePointer = mq('(hover: hover) and (pointer: fine)');

/** True when the device/user allows ambient video at all (ignores the pause preference). */
export function motionAllowed() {
  if (reduce.matches) return false;
  const c = navigator.connection;
  if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return false;
  return true;
}
export const motionPaused = () => store.get(KEY, 'on') === 'off';

const items = new Set();
let listening = false;

function onGlobal() { schedule(); }
function listen() {
  if (listening) return;
  listening = true;
  document.addEventListener('visibilitychange', onGlobal);
  reduce.addEventListener?.('change', onGlobal);
  finePointer.addEventListener?.('change', onGlobal);
  window.addEventListener('storage', onStorage);
}
function unlisten() {
  if (!listening || items.size) return;
  listening = false;
  document.removeEventListener('visibilitychange', onGlobal);
  reduce.removeEventListener?.('change', onGlobal);
  finePointer.removeEventListener?.('change', onGlobal);
  window.removeEventListener('storage', onStorage);
}
function onStorage(e) { if (e.key === KEY) { schedule(); toggles.forEach((t) => t.sync()); } }

let queued = false;
function schedule() {
  if (queued) return;
  queued = true;
  queueMicrotask(() => { queued = false; arbitrate(); });
}

/** Decide which clips play. Desktop: every wanted clip. Touch: the single most visible one. */
function arbitrate() {
  const ok = motionAllowed() && !motionPaused() && document.visibilityState === 'visible';
  const wanted = ok ? [...items].filter((it) => it.wants()) : [];
  let winners = wanted;
  if (!finePointer.matches && wanted.length > 1) {
    winners = [wanted.reduce((a, b) => (b.ratio > a.ratio ? b : a))];
  }
  for (const it of items) (winners.includes(it) ? it.start() : it.stop());
}

/**
 * Attach an ambient clip to `host` (a positioned media box containing the poster <img>).
 * @param {HTMLElement} host
 * @param {{src:string, poster?:string, trigger?:HTMLElement, threshold?:number, className?:string}} opts
 */
export function ambient(host, { src, poster = '', trigger = null, threshold = 0.25, className = '' } = {}) {
  ensureCss('styles/ambient.css');
  listen();
  const v = document.createElement('video');
  v.className = `ambient${className ? ` ${className}` : ''}`;
  v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
  v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('loop', '');
  v.setAttribute('aria-hidden', 'true'); v.setAttribute('tabindex', '-1');
  v.disablePictureInPicture = true;
  v.preload = 'none';
  if (poster) v.poster = poster;
  host.append(v);

  let inView = false; let hot = false; let running = false; let loaded = false; let dead = false;
  const it = {
    ratio: 0,
    video: v,
    // Touch screens have no hover: a trigger clip then plays when well in view.
    wants() { return inView && (!trigger || hot || (!finePointer.matches && it.ratio >= 0.6)); },
    start() {
      if (running || dead) return;
      running = true;
      if (!loaded) { loaded = true; v.preload = 'auto'; v.src = src; }
      const p = v.play();
      if (p?.catch) p.catch(() => { running = false; v.classList.remove('is-on'); });
    },
    stop() {
      if (!running) return;
      running = false;
      v.classList.remove('is-on');
      v.pause();
    },
  };
  const onPlaying = () => { if (running) v.classList.add('is-on'); };
  const onError = () => { dead = true; it.stop(); v.remove(); };
  v.addEventListener('playing', onPlaying);
  v.addEventListener('error', onError);

  const io = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting && e.intersectionRatio >= threshold;
    it.ratio = e.intersectionRatio;
    schedule();
  }, { threshold: [0, 0.1, threshold, 0.4, 0.6, 0.8, 1] });
  io.observe(host);

  const on = () => { hot = true; schedule(); };
  const off = () => { hot = false; schedule(); };
  const offFocus = (e) => { if (!trigger.contains(e.relatedTarget)) off(); };
  if (trigger) {
    trigger.addEventListener('pointerenter', on);
    trigger.addEventListener('pointerleave', off);
    trigger.addEventListener('focusin', on);
    trigger.addEventListener('focusout', offFocus);
  }
  items.add(it);

  return {
    video: v,
    get playing() { return running && !v.paused; },
    destroy() {
      dead = true;
      io.disconnect();
      if (trigger) {
        trigger.removeEventListener('pointerenter', on);
        trigger.removeEventListener('pointerleave', off);
        trigger.removeEventListener('focusin', on);
        trigger.removeEventListener('focusout', offFocus);
      }
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('error', onError);
      items.delete(it);
      v.pause(); v.removeAttribute('src'); v.load(); v.remove();
      unlisten();
    },
  };
}

const toggles = new Set();

/**
 * The visible, accessible "pause motion" control (WCAG 2.2.2). Returns a
 * <button>; hidden when ambient video is not allowed at all (reduced motion,
 * Save-Data), since nothing moves then. The choice is remembered site-wide.
 */
export function motionToggle({ className = '' } = {}) {
  ensureCss('styles/ambient.css');
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `ambient-toggle${className ? ` ${className}` : ''}`;
  const pauseSvg = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor"/></svg>';
  const playSvg = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
  const t = {
    sync() {
      const paused = motionPaused();
      b.hidden = !motionAllowed();
      b.innerHTML = `${paused ? playSvg : pauseSvg}<span>${paused ? 'Play motion' : 'Pause motion'}</span>`;
      b.title = paused ? 'Play the background animation' : 'Pause the background animation';
    },
  };
  b.addEventListener('click', () => {
    store.set(KEY, motionPaused() ? 'on' : 'off');
    toggles.forEach((x) => x.sync());
    schedule();
  });
  const onChange = () => t.sync();
  reduce.addEventListener?.('change', onChange);
  t.sync();
  toggles.add(t);
  b.destroy = () => { toggles.delete(t); reduce.removeEventListener?.('change', onChange); b.remove(); };
  return b;
}

/** Debug hook for scripted checks (tools / tests). */
export const _ambientDebug = () => [...items].map((it) => ({ src: it.video.currentSrc || '', playing: !it.video.paused, on: it.video.classList.contains('is-on'), ratio: it.ratio }));
if (typeof window !== 'undefined') window.__aesAmbient = _ambientDebug;
