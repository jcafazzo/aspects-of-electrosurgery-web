// Shared narration player. One narration at a time for the whole app; the
// router calls stop() on every route change.
//
// The original narration is many short WAV clips (see `snd` members in
// ../data/<MOVIE>.json, with `dur` seconds). play() accepts a single clip or a
// list of clips which are treated as ONE continuous track: currentTime,
// duration and seek() all work across the joined clips.
//
//   const n = ctx.audio;
//   n.play(['2cfdde562df48199.wav', '9463fa68add28e0a.wav'], { durations: [4.133, 1.289] });
//   n.pause(); n.resume(); n.toggle(); n.seek(3.2); n.setRate(1.25); n.stop();
//   const off = n.on('time', ({ time, duration, index }) => ...);   // also 'state', 'clip', 'ended'
//
// Clip entries may be bare asset hashes ('abc.wav'), relative URLs, or
// { src, dur } objects. Durations are optional (taken from metadata when
// missing, which makes the total settle once each clip loads).

const RATE_KEY = 'aes2026.narration.rate';

export function createNarration(resolve = (h) => h) {
  const el = new Audio();
  el.preload = 'auto';
  let clips = [];          // [{ src, dur }]
  let index = 0;
  let state = 'idle';      // idle | loading | playing | paused | ended
  let rate = Number(localStorage.getItem(RATE_KEY)) || 1;
  const handlers = { time: new Set(), state: new Set(), clip: new Set(), ended: new Set() };
  const emit = (type, payload) => handlers[type].forEach((fn) => { try { fn(payload); } catch (e) { console.error(e); } });

  const toSrc = (c) => (/[/:]/.test(c) ? c : resolve(c));
  const offsetOf = (i) => clips.slice(0, i).reduce((s, c) => s + (c.dur || 0), 0);
  const duration = () => clips.reduce((s, c) => s + (c.dur || 0), 0);
  const time = () => offsetOf(index) + (el.currentTime || 0);
  const setState = (s) => { if (s !== state) { state = s; emit('state', s); } };
  const snapshot = () => ({ time: time(), duration: duration(), index, count: clips.length, state, rate });

  let pendingStart = null;
  let wantPlay = false;    // a pause() before the clip's metadata arrives cancels its autoplay
  function loadClip(i, at = 0, autoplay = true) {
    wantPlay = autoplay;
    if (pendingStart) el.removeEventListener('loadedmetadata', pendingStart);
    index = i;
    el.src = clips[i].src;
    el.playbackRate = rate;
    const start = pendingStart = () => {
      el.removeEventListener('loadedmetadata', start);
      pendingStart = null;
      el.playbackRate = rate;
      if (!clips[i].dur && isFinite(el.duration)) clips[i].dur = el.duration;
      if (at) el.currentTime = Math.min(at, el.duration || at);
      if (wantPlay) el.play().catch(() => setState('paused'));
    };
    el.addEventListener('loadedmetadata', start);
    setState(autoplay ? 'loading' : 'paused');
    emit('clip', { index: i, count: clips.length });
  }

  el.addEventListener('playing', () => setState('playing'));
  el.addEventListener('pause', () => { if (state === 'playing') setState('paused'); });
  el.addEventListener('timeupdate', () => emit('time', snapshot()));
  el.addEventListener('ended', () => {
    if (index < clips.length - 1) loadClip(index + 1);
    else { setState('ended'); emit('time', snapshot()); emit('ended', snapshot()); }
  });

  const api = {
    /** Start a new narration (stops any current one). */
    play(list, { durations = [], at = 0 } = {}) {
      api.stop();
      clips = (Array.isArray(list) ? list : [list]).map((c, i) =>
        typeof c === 'object' ? { src: toSrc(c.src), dur: c.dur || durations[i] || 0 } : { src: toSrc(c), dur: durations[i] || 0 });
      if (!clips.length) return;
      api.seek(at, true);
    },
    pause() { wantPlay = false; el.pause(); setState('paused'); },
    resume() {
      if (!clips.length) return;
      wantPlay = true;
      if (state === 'ended') { api.seek(0, true); return; }
      el.play().catch(() => {});
    },
    toggle() { state === 'playing' || state === 'loading' ? api.pause() : api.resume(); },
    /** Seek in seconds across the joined clips. */
    seek(t, autoplay = state === 'playing' || state === 'loading') {
      if (!clips.length) return;
      t = Math.max(0, Math.min(t, duration() || t));
      let i = 0;
      while (i < clips.length - 1 && clips[i].dur && t >= offsetOf(i + 1)) i++;
      const local = t - offsetOf(i);
      if (i === index && el.src && el.readyState > 0) {
        el.currentTime = local;
        if (autoplay) el.play().catch(() => {});
        emit('time', snapshot());
      } else loadClip(i, local, autoplay);
    },
    skip(delta) { api.seek(time() + delta); },
    setRate(r) { rate = r; el.playbackRate = r; try { localStorage.setItem(RATE_KEY, String(r)); } catch {} emit('time', snapshot()); },
    stop() {
      if (pendingStart) { el.removeEventListener('loadedmetadata', pendingStart); pendingStart = null; }
      el.pause();
      el.removeAttribute('src');
      el.load();
      clips = []; index = 0;
      setState('idle');
    },
    on(type, fn) { handlers[type].add(fn); return () => handlers[type].delete(fn); },
    get state() { return state; },
    get rate() { return rate; },
    snapshot,
    element: el,
  };
  return api;
}
