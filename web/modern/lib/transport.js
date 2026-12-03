// Audio transport bar bound to the shared narration player.
//
//   import { createTransport } from '../lib/transport.js';
//   const bar = createTransport(ctx.audio, { title: 'The electrical circuit' });
//   root.append(bar.el);
//   ...cleanup: bar.destroy();
//
// Markup uses the `.transport*` classes in styles/base.css. Keyboard: Space
// toggles when the bar has focus; the scrubber is a native range input
// (arrow keys seek), so it is accessible without extra work.

import { icon } from './icons.js';

const fmt = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const RATES = [0.75, 1, 1.25, 1.5, 2];

export function createTransport(audio, { title = '', subtitle = '' } = {}) {
  const el = document.createElement('div');
  el.className = 'transport';
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', 'Narration');
  el.innerHTML = `
    <button class="transport__btn" data-act="back" aria-label="Back 10 seconds">${icon('back10')}</button>
    <button class="transport__btn transport__play" data-act="toggle" aria-label="Play">${icon('play', { size: 22 })}</button>
    <button class="transport__btn" data-act="fwd" aria-label="Forward 10 seconds">${icon('fwd10')}</button>
    <div class="transport__meta">
      <div class="transport__title"></div>
      <div class="transport__track">
        <span class="transport__time" data-t="cur">0:00</span>
        <input class="transport__scrub" type="range" min="0" max="1" step="0.01" value="0" aria-label="Seek">
        <span class="transport__time" data-t="dur">0:00</span>
      </div>
    </div>
    <button class="transport__rate chip" data-act="rate" aria-label="Playback speed">1x</button>`;
  el.querySelector('.transport__title').textContent = subtitle ? `${title} - ${subtitle}` : title;

  const playBtn = el.querySelector('[data-act=toggle]');
  const scrub = el.querySelector('.transport__scrub');
  const cur = el.querySelector('[data-t=cur]');
  const dur = el.querySelector('[data-t=dur]');
  const rateBtn = el.querySelector('[data-act=rate]');
  let dragging = false;

  const paint = (s = audio.snapshot()) => {
    const playing = s.state === 'playing' || s.state === 'loading';
    playBtn.innerHTML = icon(playing ? 'pause' : 'play', { size: 22 });
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    el.dataset.state = s.state;
    scrub.max = String(s.duration || 1);
    if (!dragging) scrub.value = String(s.time);
    scrub.style.setProperty('--p', s.duration ? (s.time / s.duration) : 0);
    cur.textContent = fmt(s.time);
    dur.textContent = fmt(s.duration);
    rateBtn.textContent = `${s.rate}x`;
  };

  el.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'toggle') audio.toggle();
    else if (act === 'back') audio.skip(-10);
    else if (act === 'fwd') audio.skip(10);
    else if (act === 'rate') audio.setRate(RATES[(RATES.indexOf(audio.rate) + 1) % RATES.length]);
    paint();
  });
  scrub.addEventListener('input', () => { dragging = true; cur.textContent = fmt(+scrub.value); scrub.style.setProperty('--p', +scrub.value / (+scrub.max || 1)); });
  scrub.addEventListener('change', () => { dragging = false; audio.seek(+scrub.value); });
  el.addEventListener('keydown', (e) => {
    if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') { e.preventDefault(); audio.toggle(); }
  });

  const offs = [audio.on('time', paint), audio.on('state', () => paint())];
  paint();
  return { el, destroy() { offs.forEach((f) => f()); el.remove(); }, refresh: paint };
}
