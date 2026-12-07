// INTRO: the opening titles of the 2026 edition. The 1998 disc opened with a
// logo animation (INTRO, LOGO.mov), the welcome by its narrator (AES1,
// AES1.mov) and then the menu: a corridor with three numbered doors, under the
// "Opening" music. This screen plays the same three things, from the original
// media, in that order:
//   logo   LOGO.mp4 (silent in 1998) under the Opening music
//   title  the title, with the three output waveforms of the course (cut, blend, coag)
//   host   AES1.mp4, the original welcome, with captions; the music stops for it
//   doors  the three areas of the menu; the music returns
// Nothing plays until the visitor presses Play (sound needs a gesture anyway).
// Test hook: window.__intro = { state(), go(act), skip() }. `?mute` silences it.

import { areas, areaStart } from '../content/catalog.js';
import { esc, ensureCss } from '../lib/util.js';

export const title = 'Introduction';
export const SEEN_KEY = 'aes26.intro.seen';

const MUSIC = '../video/OPENING.m4a';
const ACTS = ['logo', 'title', 'host', 'doors'];
const ACT_LABEL = { logo: 'Logo', title: 'Title', host: 'Welcome', doors: 'The course' };

// Captions of AES1.mp4 (same cues as content/lessons/instructions.js, step 1).
const CUES = [
  [5.47, 8.41, 'Welcome to the Aspects of Electrosurgery CD-ROM.'],
  [9.27, 13.08, 'I’m Dr. Tony Easty, and I will act as your guide through this program.'],
  [14.45, 19.93, 'The Aspects of Electrosurgery CD-ROM is meant to provide you, the healthcare professional,'],
  [20.23, 22.72, 'with practical and comprehensive information'],
  [22.98, 26.31, 'that is vital to the safe, effective use of electrosurgery.'],
];

// One line across the screen: continuous sine (cut), interrupted sine (blend),
// short damped bursts (coag). Drawn in a 1200 x 200 box.
function wavePath() {
  const pts = [];
  for (let x = 0; x <= 1200; x += 2) {
    let y = 0;
    if (x < 400) y = Math.sin(x / 400 * Math.PI * 16) * 62;
    else if (x < 800) { const u = ((x - 400) % 100) / 100; y = u < 0.6 ? Math.sin(u / 0.6 * Math.PI * 6) * 74 : 0; }
    else { const u = ((x - 800) % 133.4) / 133.4; y = u < 0.34 ? Math.sin(u / 0.34 * Math.PI * 4) * 92 * Math.exp(-u * 9) : 0; }
    pts.push(`${x} ${(100 - y).toFixed(1)}`);
  }
  return `M${pts.join(' L')}`;
}

export async function mount(root, ctx) {
  await ensureCss(new URL('../styles/intro.css', import.meta.url).href);
  try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode */ }
  const { icon } = ctx;
  const silent = /[?&]mute\b/.test(location.search);
  const letters = (s) => [...s].map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');

  root.innerHTML = `
  <section class="intro" data-act="gate" aria-label="Introduction to Aspects of Electrosurgery">
    <svg class="intro__wave" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><linearGradient id="intro-wg" x1="0" x2="1"><stop offset="0" stop-color="#f5b83a"/><stop offset=".5" stop-color="#63d8c6"/><stop offset="1" stop-color="#5aa2ff"/></linearGradient></defs>
      <path d="${wavePath()}" pathLength="1"/>
    </svg>

    <div class="intro__act intro__act--gate">
      <p class="intro__kicker mono">Medical Engineering, The Toronto Hospital &middot; 1998 &rarr; 2026</p>
      <h1 class="intro__h serif"><span>Aspects of</span> <em>Electrosurgery</em></h1>
      <p class="intro__lead">The opening of the 1998 disc: its logo, its music, and the welcome from its narrator, Dr. Tony Easty.</p>
      <div class="intro__go">
        <button type="button" class="btn btn--primary intro__play" data-act="play">${icon('play', { size: 20 })}<span>Play the introduction</span></button>
        <a class="btn btn--ghost" href="#/">Skip to the course</a>
      </div>
      <p class="intro__note meta">About a minute, with sound. Nothing plays until you press Play.</p>
    </div>

    <div class="intro__act intro__act--logo" aria-hidden="true">
      <div class="intro__crt"><video class="intro__logo" src="${esc(ctx.video('LOGO.mp4'))}" muted playsinline preload="auto" width="160" height="120"></video></div>
      <p class="intro__credit mono">Medical Engineering &middot; The Toronto Hospital &middot; 1998</p>
    </div>

    <div class="intro__act intro__act--title" aria-hidden="true">
      <p class="intro__big serif"><span class="intro__big-a">${letters('Aspects of')}</span><span class="intro__big-b">${letters('Electrosurgery')}</span></p>
      <p class="intro__modes mono"><span>cut</span><span>blend</span><span>coag</span></p>
    </div>

    <div class="intro__act intro__act--host">
      <figure class="intro__host">
        <div class="intro__frame"><video class="intro__video" src="${esc(ctx.video('AES1.mp4'))}" playsinline preload="auto" width="240" height="180" aria-label="Original 1998 video: Dr. Anthony C. Easty welcomes the viewer to the Aspects of Electrosurgery CD-ROM."></video></div>
        <figcaption class="intro__third">
          <span class="intro__tag mono">Original 1998 welcome</span>
          <strong class="serif">Dr. Anthony C. Easty</strong>
          <span>Director, Medical Engineering, The Toronto Hospital</span>
        </figcaption>
      </figure>
      <p class="intro__cc" aria-live="off"><span></span></p>
    </div>

    <div class="intro__act intro__act--doors">
      <p class="intro__kicker mono">Three doors, as in 1998</p>
      <ol class="intro__doors">
        ${areas.map((a, i) => `<li style="--i:${i}"><a class="intro__door" href="${esc(areaStart(a)?.route || '#/')}">
          <img src="${esc(a.image)}" alt="" loading="eager" decoding="async">
          <span class="intro__door-n serif" aria-hidden="true">${a.n}</span>
          <span class="intro__door-t"><strong class="serif">${esc(a.name)}</strong><span>${esc(a.subtitle)}</span></span>
        </a></li>`).join('')}
      </ol>
      <a class="btn btn--primary intro__enter" href="#/">${icon('arrowRight', { size: 18 })}<span>Enter the course</span></a>
    </div>

    <div class="intro__bar" hidden>
      <button type="button" class="intro__btn" data-act="toggle" aria-label="Pause">${icon('pause', { size: 18 })}</button>
      <ol class="intro__segs" aria-label="Progress">${ACTS.map((a) => `<li data-seg="${a}"><i></i><span>${ACT_LABEL[a]}</span></li>`).join('')}</ol>
      <button type="button" class="intro__btn intro__btn--text" data-act="replay" hidden>Replay</button>
      <a class="intro__btn intro__btn--text" href="#/" data-act="skip">Skip</a>
    </div>
  </section>`;

  const el = root.querySelector('.intro');
  const logo = el.querySelector('.intro__logo');
  const host = el.querySelector('.intro__video');
  const cc = el.querySelector('.intro__cc span');
  const bar = el.querySelector('.intro__bar');
  const toggleBtn = el.querySelector('[data-act="toggle"]');
  const music = new Audio(MUSIC); music.preload = 'auto';
  if (silent) { music.muted = true; host.muted = true; }
  const VOL = 0.75;

  let act = 'gate', token = 0, paused = false, fadeId = 0;
  const frame = () => new Promise((r) => requestAnimationFrame(r));
  const alive = (my) => my === token && el.isConnected;
  const wait = async (ms, my) => { let left = ms, last = performance.now(); while (alive(my) && left > 0) { const now = await frame(); if (!paused) left -= now - last; last = now; } return alive(my); };
  const ended = async (v, my, max) => { const t0 = performance.now(); let run = 0, last = t0; while (alive(my) && !v.ended && !v.error && run < max) { const now = await frame(); if (!paused) run += now - last; last = now; } return alive(my); };
  const fade = (to, ms) => { const id = ++fadeId, from = music.volume, t0 = performance.now(); const step = (now) => { if (id !== fadeId) return; const k = Math.min(1, (now - t0) / ms); music.volume = Math.max(0, Math.min(1, from + (to - from) * k)); if (k < 1) requestAnimationFrame(step); else if (to === 0) music.pause(); }; requestAnimationFrame(step); };
  const play = (m) => { const p = m.play(); if (p?.catch) p.catch(() => {}); };

  function setAct(a) {
    act = a; el.dataset.act = a;
    bar.hidden = a === 'gate';
    const i = ACTS.indexOf(a);
    el.querySelectorAll('[data-seg]').forEach((s, k) => { s.classList.toggle('is-done', k < i); s.classList.toggle('is-on', k === i); });
    el.querySelector('[data-act="replay"]').hidden = a !== 'doors';
    el.querySelector('[data-act="skip"]').hidden = a === 'doors';
    toggleBtn.hidden = a === 'doors';
    el.querySelector('.intro__act--logo').setAttribute('aria-hidden', a === 'logo' ? 'false' : 'true');
  }
  function setPaused(p) {
    paused = p; el.classList.toggle('is-paused', p);
    toggleBtn.setAttribute('aria-label', p ? 'Play' : 'Pause');
    toggleBtn.innerHTML = icon(p ? 'play' : 'pause', { size: 18 });
    if (p) { logo.pause(); host.pause(); music.pause(); }
    else { if (act === 'logo') play(logo); if (act === 'host') play(host); else if (act !== 'gate') play(music); }
  }
  const stopAll = () => { fadeId++; for (const m of [logo, host, music]) { try { m.pause(); } catch { /* not loaded */ } } };

  async function run(from = 'logo') {
    const my = ++token; setPaused(false); stopAll(); cc.textContent = '';
    let i = ACTS.indexOf(from);
    if (i <= 0) {
      setAct('logo');
      try { music.currentTime = 0; logo.currentTime = 0; } catch { /* not seekable yet */ }
      music.volume = VOL; play(music); play(logo);
      if (!await ended(logo, my, 9000)) return;
      i = 1;
    }
    if (i === 1) {
      setAct('title'); if (music.paused) { music.volume = VOL; play(music); }
      if (!await wait(6500, my)) return;
      i = 2;
    }
    if (i === 2) {
      setAct('host'); fade(0, 1200);
      try { host.currentTime = 0; } catch { /* not seekable yet */ }
      play(host);
      if (!await ended(host, my, 36000)) return;
      host.pause();
    }
    setAct('doors'); cc.textContent = '';
    music.volume = 0; play(music); fade(VOL, 900);
    el.querySelector('.intro__enter').focus({ preventScroll: true });
  }

  host.addEventListener('timeupdate', () => {
    const t = host.currentTime, c = CUES.find((q) => t >= q[0] && t <= q[1] + 0.25);
    const s = act === 'host' && c ? c[2] : '';
    if (cc.textContent !== s) cc.textContent = s;
    el.querySelector('[data-seg="host"] i').style.setProperty('--p', host.duration ? (t / host.duration).toFixed(3) : 0);
  });

  const onClick = (e) => {
    const b = e.target.closest('[data-act]'); if (!b || !el.contains(b)) return;
    const a = b.dataset.act;
    if (a === 'play' || a === 'replay') {
      // unlock the later media inside this gesture (iOS): start, then stop at once
      if (a === 'play') { const p = host.play(); if (p?.then) p.then(() => { if (act !== 'host') host.pause(); }).catch(() => {}); }
      run('logo');
    } else if (a === 'toggle') setPaused(!paused);
    else if (a === 'skip') { token++; stopAll(); }
  };
  const onKey = (e) => {
    if (e.target.closest?.('a, input, textarea, select')) return;
    if (act === 'gate' || e.metaKey || e.ctrlKey || e.altKey) return;
    if ((e.key === ' ' || e.key === 'k') && act !== 'doors' && !e.target.closest?.('button')) { e.preventDefault(); setPaused(!paused); }
    else if (e.key === 'Escape') { token++; stopAll(); ctx.navigate('#/'); }
  };
  el.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);

  window.__intro = { state: () => ({ act, paused, t: host.currentTime, music: !music.paused, cc: cc.textContent }), go: (a) => run(a), skip: () => { token++; stopAll(); ctx.navigate('#/'); } };

  return () => {
    token++; stopAll();
    for (const m of [logo, host]) { m.removeAttribute('src'); m.load(); }
    music.removeAttribute('src');
    document.removeEventListener('keydown', onKey);
    delete window.__intro;
  };
}
