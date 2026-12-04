// "1998 archival footage" treatment, shared by the case player
// (screens/case.js) and video steps of the lesson player (screens/lesson.js).
// The original QuickTime clips are small (320x240). They are shown as large as
// is honest (up to 2x in the page, 3x in full screen, snapped to a whole
// multiple when that costs little), never stretched full-bleed, inside a thin
// framed border with film grain, over an ambient backdrop whose glow is sampled
// from the footage. Styles: styles/archival.css (classes .arch-*).
//
//   import { createArchivalVideo } from '../lib/archival.js';
//   const av = createArchivalVideo(host, { src: ctx.video('BIO1.mp4'), w: 320, h: 240, label: 'BIO1.mov, 1998 footage' });
//   av.video.play();  ...  av.destroy();

import { esc, ensureCss } from './util.js';

export const ensureArchivalCss = () => ensureCss(new URL('../styles/archival.css', import.meta.url).href);

/** Framed picture markup; `media` goes inside the frame. */
export const frameMarkup = (media = '', attrs = '') => `
  <div class="arch-frame" ${attrs}>
    <div class="arch-frame__media" data-media>${media}</div>
    <span class="arch-frame__corner arch-frame__corner--tl" aria-hidden="true"></span>
    <span class="arch-frame__corner arch-frame__corner--tr" aria-hidden="true"></span>
    <span class="arch-frame__corner arch-frame__corner--bl" aria-hidden="true"></span>
    <span class="arch-frame__corner arch-frame__corner--br" aria-hidden="true"></span>
  </div>`;

/** Ambient backdrop markup (generated still + live glow canvas + shade). */
export const ambientMarkup = (img = 'img/case_theatre.jpg') => `
  <div class="arch-ambient" aria-hidden="true">
    ${img ? `<img class="arch-ambient__img" src="${esc(img)}" alt="" decoding="async">` : ''}
    <canvas class="arch-ambient__glow" width="32" height="24" data-glow></canvas>
    <div class="arch-ambient__shade"></div>
  </div>`;

/** Size a frame for a w x h picture inside `box` (an element or {width,height}).
 *  Sets --fw/--fh on the frame; returns the scale used. */
export function fitFrame(frame, box, { w = 320, h = 240, max = 2, padX = 56, padY = 38, min = 0.5 } = {}) {
  const bw = box.width ?? box.clientWidth, bh = box.height ?? box.clientHeight;
  if (!bw || !bh) return 0;
  let s = Math.min(max, (bw - padX) / w, (bh - padY) / h);
  if (s >= 1 && s - Math.floor(s) < 0.12) s = Math.floor(s); // whole multiple when it costs little
  s = Math.max(min, s);
  frame.style.setProperty('--fw', `${Math.round(w * s)}px`);
  frame.style.setProperty('--fh', `${Math.round(h * s)}px`);
  return s;
}

/** "2×" / "1.5×" label for a scale. */
export const scaleLabel = (s) => `${s % 1 ? s.toFixed(2).replace(/0$/, '') : s}×`;

/** Ambient glow: draws a 32x24 thumbnail of the playing video (throttled). */
export function createGlow(canvas) {
  const g = canvas.getContext('2d', { willReadFrequently: false });
  let last = 0;
  return {
    draw(video, now = performance.now(), force = false) {
      if (!video || video.readyState < 2) return;
      if (!force && now - last < 120) return;
      last = now;
      try { g.drawImage(video, 0, 0, 32, 24); canvas.classList.add('is-live'); } catch { /* tainted / not ready */ }
    },
    reset() { last = 0; },
  };
}

/** A self-contained framed archival video for a host element (fills the host).
 *  Options: src (URL), w, h (native size), label (aria-label), backdrop (img
 *  URL or '' for none), max (max scale), tag (top-left tag text). */
export function createArchivalVideo(host, { src, w = 320, h = 240, label = '1998 archival footage', backdrop = 'img/case_theatre.jpg', max = 2, tag = '1998 archival footage', source = '' } = {}) {
  ensureArchivalCss();
  const el = document.createElement('div');
  el.className = 'arch';
  el.innerHTML = `${ambientMarkup(backdrop)}
    <div class="arch__tags"><span class="arch-tag arch-tag--rec"><span class="arch-tag__dot"></span>${esc(tag)}</span>${source ? `<span class="arch-tag arch-tag--src mono" data-src>${esc(source)}</span>` : ''}</div>
    <div class="arch__viewport" data-viewport>${frameMarkup()}</div>`;
  const video = document.createElement('video');
  video.className = 'arch-video';
  video.src = src;
  video.playsInline = true; video.setAttribute('playsinline', '');
  video.preload = 'auto';
  video.width = w; video.height = h;
  video.disableRemotePlayback = true;
  video.setAttribute('aria-label', label);
  el.querySelector('[data-media]').append(video);
  host.append(el);
  const frame = el.querySelector('.arch-frame');
  const vp = el.querySelector('[data-viewport]');
  const srcTag = el.querySelector('[data-src]');
  const glow = createGlow(el.querySelector('[data-glow]'));
  let raf = 0;
  const layout = () => {
    const small = vp.clientWidth < 600;
    const s = fitFrame(frame, vp, { w, h, max, padX: small ? 16 : 56, padY: small ? 16 : 38 });
    if (srcTag && s) srcTag.textContent = `${source} · ${w}×${h} · shown ${scaleLabel(s)}`;
  };
  const ro = new ResizeObserver(layout);
  ro.observe(vp);
  const tick = (now) => { raf = 0; glow.draw(video, now); if (!video.paused) raf = requestAnimationFrame(tick); };
  const onPlay = () => { el.classList.add('is-playing'); if (!raf) raf = requestAnimationFrame(tick); };
  const onPause = () => el.classList.remove('is-playing');
  const onFrame = () => glow.draw(video, performance.now(), true);
  video.addEventListener('play', onPlay);
  video.addEventListener('pause', onPause);
  video.addEventListener('loadeddata', onFrame);
  video.addEventListener('seeked', onFrame);
  layout();
  return {
    el, video, layout,
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect();
      video.pause(); video.removeAttribute('src'); video.load();
      el.remove();
    },
  };
}
