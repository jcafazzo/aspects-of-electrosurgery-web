// The opening of the main page (index.html). The 1998 disc opened with a logo
// animation (INTRO, LOGO.mov), the welcome by its narrator (AES1, AES1.mov) and
// then its menu, under the "Opening" music. This plays the same things, from
// the original media, in that order, and ends where the site forks:
//   logo   LOGO.mp4 (silent in 1998) under the Opening music
//   title  the title, with the three output waveforms of the course (cut, blend, coag)
//   host   AES1.mp4, the original welcome, with captions; the music stops for it
//   fork   two doors: the 1998 original, the 2026 edition; the music returns
// Nothing plays until the visitor presses Play (sound needs a gesture anyway).
// Test hook: window.__intro = { state(), go(act), skip() }. `?quiet` silences it.

const MUSIC = 'video/OPENING.m4a';
const LOGO = 'modern/video/LOGO.mp4';
const HOST = 'modern/video/AES1.mp4';     // the welcome, with the cleaned 1998 sound
const ACTS = ['logo', 'title', 'host', 'fork'];
const ACT_LABEL = { logo: 'Logo', title: 'Title', host: 'Welcome', fork: 'Two ways in' };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICONS = {
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
  pause: '<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',
};
const icon = (n, { size = 18 } = {}) => `<svg class="intro__icon" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false">${ICONS[n]}</svg>`;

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

export function mount(root) {
  const silent = /[?&]quiet\b/.test(location.search);
  const letters = (s) => [...s].map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');

  root.innerHTML = `
  <div class="intro__in">
    <svg class="intro__wave" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><linearGradient id="intro-wg" x1="0" x2="1"><stop offset="0" stop-color="#f5b83a"/><stop offset=".5" stop-color="#63d8c6"/><stop offset="1" stop-color="#5aa2ff"/></linearGradient></defs>
      <path d="${wavePath()}" pathLength="1"/>
    </svg>

    <div class="intro__act intro__act--gate">
      <video class="intro__chip" src="${LOGO}" muted loop autoplay playsinline width="160" height="120" aria-hidden="true" tabindex="-1"></video>
      <p class="intro__kicker">The Toronto Hospital &middot; 1998</p>
      <div class="intro__marquee">
        <canvas class="intro__scope" aria-hidden="true"></canvas>
        <h1 class="intro__h"><span>Aspects of</span> <em>Electrosurgery</em></h1>
      </div>
      <p class="intro__lead">A 1998 teaching disc, running again in the browser.</p>
      <div class="intro__go">
        <button type="button" class="intro__cta intro__cta--play" data-act="play">${icon('play', { size: 20 })}<span>Play the introduction</span></button>
      </div>
      <div class="intro__go intro__go--ways">
        <a class="intro__cta intro__cta--98" href="1998/">Run the 1998 original</a>
        <a class="intro__cta intro__cta--26" href="modern/">Open the 2026 edition</a>
      </div>
    </div>

    <div class="intro__act intro__act--logo" aria-hidden="true">
      <div class="intro__crt"><video class="intro__logo" src="${LOGO}" muted playsinline preload="auto" width="160" height="120"></video></div>
      <p class="intro__credit">Medical Engineering &middot; The Toronto Hospital &middot; 1998</p>
    </div>

    <div class="intro__act intro__act--title" aria-hidden="true">
      <p class="intro__big"><span class="intro__big-a">${letters('Aspects of')}</span><span class="intro__big-b">${letters('Electrosurgery')}</span></p>
      <p class="intro__modes"><span>cut</span><span>blend</span><span>coag</span></p>
    </div>

    <div class="intro__act intro__act--host">
      <figure class="intro__host">
        <div class="intro__frame"><video class="intro__video" src="${HOST}" playsinline preload="auto" width="240" height="180" aria-label="Original 1998 video: Dr. Anthony C. Easty welcomes the viewer to the Aspects of Electrosurgery CD-ROM."></video></div>
        <figcaption class="intro__third">
          <span class="intro__tag">Original 1998 welcome</span>
          <strong>Dr. Anthony C. Easty</strong>
          <span>Director, Medical Engineering, The Toronto Hospital</span>
        </figcaption>
      </figure>
      <p class="intro__cc" aria-live="off"><span></span></p>
    </div>

    <div class="intro__act intro__act--fork">
      <p class="intro__kicker">Two ways in</p>
      <ul class="intro__doors">
        <li style="--i:0"><a class="intro__door intro__door--98" href="1998/">
          <img class="is-pixel" src="landing/1998-menu.png" alt="" width="640" height="480" decoding="async">
          <span class="intro__door-n" aria-hidden="true">1998</span>
          <span class="intro__door-t"><strong>Run the 1998 original</strong><span>The disc exactly as it shipped.</span></span>
        </a></li>
        <li style="--i:1"><a class="intro__door intro__door--26" href="modern/">
          <img src="landing/2026-home.jpg" alt="" width="1440" height="900" decoding="async">
          <span class="intro__door-n" aria-hidden="true">2026</span>
          <span class="intro__door-t"><strong>Open the 2026 edition</strong><span>The same narration and video, rebuilt for today&rsquo;s screens.</span></span>
        </a></li>
      </ul>
    </div>

    <div class="intro__bar" hidden>
      <button type="button" class="intro__btn" data-act="toggle" aria-label="Pause">${icon('pause', { size: 18 })}</button>
      <ol class="intro__segs" aria-label="Progress">${ACTS.map((a) => `<li data-seg="${a}"><i></i><span>${ACT_LABEL[a]}</span></li>`).join('')}</ol>
      <button type="button" class="intro__btn intro__btn--text" data-act="replay" hidden>Play the introduction</button>
      <button type="button" class="intro__btn intro__btn--text" data-act="skip">Skip</button>
    </div>
  </div>`;

  const el = root; el.dataset.act = 'gate';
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
    el.querySelector('[data-act="replay"]').hidden = a !== 'fork';
    el.querySelector('.intro__bar [data-act="skip"]').hidden = a === 'fork';
    toggleBtn.hidden = a === 'fork';
    el.querySelector('.intro__act--logo').setAttribute('aria-hidden', a === 'logo' ? 'false' : 'true');
  }
  function setPaused(p) {
    paused = p; el.classList.toggle('is-paused', p);
    toggleBtn.setAttribute('aria-label', p ? 'Play' : 'Pause');
    toggleBtn.innerHTML = icon(p ? 'play' : 'pause', { size: 18 });
    if (p) { logo.pause(); host.pause(); music.pause(); }
    else { if (act === 'logo') play(logo); if (act === 'host') play(host); else if (act !== 'gate' && inView) play(music); }
  }
  const stopAll = () => { fadeId++; for (const m of [logo, host, music]) { try { m.pause(); } catch { /* not loaded */ } } };

  // the end of the sequence, and where Skip goes
  function toFork(withMusic) {
    setAct('fork'); cc.textContent = '';
    if (withMusic) { music.volume = 0; play(music); fade(VOL, 900); }
    el.querySelector('.intro__door').focus({ preventScroll: true });
  }
  const skip = () => { token++; stopAll(); setPaused(false); stopAll(); toFork(false); };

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
    toFork(true);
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
    else if (a === 'skip') skip();
  };
  const onKey = (e) => {
    if (e.target.closest?.('a, input, textarea, select')) return;
    if (act === 'gate' || !inView || e.metaKey || e.ctrlKey || e.altKey) return;
    if ((e.key === ' ' || e.key === 'k') && act !== 'fork' && !e.target.closest?.('button')) { e.preventDefault(); setPaused(!paused); }
    else if (e.key === 'Escape' && act !== 'fork') skip();
  };
  // the page goes on below: no music once the opening has scrolled away
  let inView = true;
  const io = new IntersectionObserver(([en]) => {
    inView = en.intersectionRatio > 0.25;
    if (!inView && act !== 'gate' && act !== 'fork' && !paused) setPaused(true);
    if (!inView && act === 'fork') fade(0, 600);
  }, { threshold: [0, 0.25, 0.5] });
  io.observe(el);
  // Opening screen: a live trace behind the title. It cycles through the three
  // outputs the course teaches (cut: continuous; blend: interrupted; coag: short
  // damped bursts) and swells under the pointer.
  const cv = el.querySelector('.intro__scope');
  const TRACE = ['#f5b83a', '#63d8c6', '#5aa2ff'];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ptr = -1;
  const frac = (v) => ((v % 1) + 1) % 1;
  const out = (k, u) => {
    if (k === 0) return Math.sin(u * 6.2832);
    if (k === 1) return frac(u / 8) < 0.55 ? Math.sin(u * 6.2832) : 0;
    const g = frac(u / 10); return g < 0.3 ? Math.sin(u * 6.2832) * Math.exp(-g * 12) * 1.5 : 0;
  };
  function drawScope(now) {
    if (!still) requestAnimationFrame(drawScope);
    if (act !== 'gate' || !inView || !cv.clientWidth) return;
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
    const t = still ? 1 : now / 1000, seg = 4.2, k = Math.floor(t / seg) % 3, f = (t % seg) / seg;
    const env = Math.min(1, f / 0.1, (1 - f) / 0.1), wl = Math.max(18, w / 46);
    g.lineJoin = 'round'; g.strokeStyle = TRACE[k]; g.shadowColor = TRACE[k];
    for (const [lw, blur, a] of [[6, 30, 0.22], [2, 12, 0.95]]) {
      g.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const near = ptr < 0 ? 0 : Math.exp(-((x - ptr) ** 2) / (2 * 150 * 150));
        const edge = Math.min(1, x / 140, (w - x) / 140);
        const y = h / 2 - out(k, x / wl - t * 5) * h * 0.27 * env * edge * (0.6 + 0.8 * near);
        if (x) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.lineWidth = lw; g.shadowBlur = blur; g.globalAlpha = a; g.stroke();
    }
  }
  requestAnimationFrame(drawScope);
  el.addEventListener('pointermove', (e) => { ptr = e.clientX - cv.getBoundingClientRect().left; });
  el.addEventListener('pointerleave', () => { ptr = -1; });
  el.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);

  window.__intro = { state: () => ({ act, paused, t: host.currentTime, music: !music.paused, cc: cc.textContent }), go: (a) => run(a), skip };

}
