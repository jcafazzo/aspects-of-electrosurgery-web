// Browser host: canvas renderer, audio, video overlay, input, storage.
import { NCH } from './player.js';
import * as V from './values.js';

function macPalette() {
  const v = [0xFF, 0xCC, 0x99, 0x66, 0x33, 0x00]; const pal = [];
  for (const r of v) for (const g of v) for (const b of v) pal.push([r, g, b]);
  pal.length = 215;
  const ramp = [0xEE, 0xDD, 0xBB, 0xAA, 0x88, 0x77, 0x55, 0x44, 0x22, 0x11];
  for (const x of ramp) pal.push([x, 0, 0]);
  for (const x of ramp) pal.push([0, x, 0]);
  for (const x of ramp) pal.push([0, 0, x]);
  for (const x of ramp) pal.push([x, x, x]);
  pal.push([0, 0, 0]);
  return pal;
}
export const PAL = macPalette();
const css = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const FONT_MAP = { 1: 'Arial, Helvetica, sans-serif', 3: 'Arial, Helvetica, sans-serif', 4: '"Courier New", Courier, monospace', 20: '"Times New Roman", Times, serif', 21: 'Arial, Helvetica, sans-serif', 22: '"Courier New", Courier, monospace' };

// rAF with a timer fallback so playback continues when the page is throttled
// Test aid (?bg): keep real-time pacing while the page is hidden, where rAF stops and timers are throttled.
let bgMode = false;
export function setBgMode(v) { bgMode = v; }
const mc = new MessageChannel(); let mcQ = [];
mc.port1.onmessage = () => { const q = mcQ; mcQ = []; for (const f of q) f(); };
const mcTick = () => new Promise(r => { mcQ.push(r); mc.port2.postMessage(0); });
async function bgSleep(ms) { const t = performance.now() + ms; do { await mcTick(); } while (performance.now() < t); }
const hid = () => bgMode && document.hidden;
function sleep(ms) { return hid() ? bgSleep(ms) : new Promise(r => setTimeout(r, ms)); }
function nextFrame() { if (hid()) return bgSleep(16); return new Promise(r => { let done = false; const f = () => { if (!done) { done = true; r(); } }; requestAnimationFrame(f); setTimeout(f, 50); }); }

function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; }

export class BrowserHost {
  constructor(root, opts = {}) {
    this.root = root; this.opts = opts;
    this.W = 640; this.H = 480;
    this.canvas = root.querySelector('canvas');
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
    this.vlayer = root.querySelector('.vlayer');
    this.status = opts.status || (() => {});
    this.images = new Map();   // asset -> HTMLImageElement
    this.derived = new Map();  // key -> canvas
    this.alphaCache = new Map();
    this.videos = new Map();   // ch -> {el, member, file}
    this.durations = new Map();
    this.origTicks = {}; // exact lengths of the original QuickTime files (scripts compare against them)
    fetch('video/durations.json').then(r => r.ok ? r.json() : {}).then(j => { this.origTicks = j; }).catch(() => {});
    this.loopFrame = new Map();
    this.debug = !!opts.debug;
    this.logs = [];
    this.renderQueued = false;
    this.muted = !!opts.muted;
    const self = this;
    this.audioEls = {};   // ch -> active element
    this.audioPool = {};  // ch -> reusable element (unlocked on the Start tap)
    this.videoPool = [];
    const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
    this.unlock = () => {
      for (let ch = 1; ch <= 4; ch++) {
        const a = self.audioPool[ch] || (self.audioPool[ch] = new Audio()); a.preload = 'auto';
        if (!self.audioEls[ch]) { a.src = SILENT; a.play().then(() => { if (!self.audioEls[ch]) a.pause(); }).catch(() => {}); }
      }
      while (self.videoPool.length < 2) {
        const el = document.createElement('video'); el.playsInline = true; el.setAttribute('playsinline', ''); el.setAttribute('webkit-playsinline', '');
        el.play().catch(() => {}); // marks the element as user-activated; no source yet
        self.videoPool.push(el);
      }
    };
    this.audio = {
      play(ch, url, o) {
        this.stop(ch);
        const a = self.audioPool[ch] || (self.audioPool[ch] = new Audio());
        a.loop = !!o.loop; a.volume = Math.max(0, Math.min(1, o.volume ?? 1)); a.muted = self.muted;
        a.src = url; a._tok = (a._tok || 0) + 1; a._failed = false;
        self.audioEls[ch] = a; a._started = performance.now(); a._dur = o.dur || 0;
        const tok = a._tok;
        a.play().catch(() => { if (a._tok === tok) { a._failed = true; self.blocked = true; } });
      },
      stop(ch) { const a = self.audioEls[ch]; if (a) { a._tok = (a._tok || 0) + 1; a.pause(); delete self.audioEls[ch]; } },
      busy(ch) { const a = self.audioEls[ch]; if (!a) return false; if (a._failed) return performance.now() - a._started < a._dur * 1000; return !a.ended && !(a.paused && a.currentTime > 0); },
      setVolume(ch, v) { const a = self.audioEls[ch]; if (a) a.volume = Math.max(0, Math.min(1, v)); },
      fade(ch, to, ms) {
        const a = self.audioEls[ch]; if (!a) return;
        const from = a.volume, t0 = performance.now(), tok = a._tok;
        const step = () => { if (self.audioEls[ch] !== a || a._tok !== tok) return; const k = Math.min(1, (performance.now() - t0) / Math.max(1, ms)); a.volume = Math.max(0, Math.min(1, from + (to - from) * k)); if (k < 1) requestAnimationFrame(step); else if (to === 0) self.audio.stop(ch); };
        step();
      },
    };
    // If the browser refused to start media without a tap, the next tap resumes it.
    this.resumeBlocked = () => {
      if (!self.blocked) return; self.blocked = false;
      for (const a of Object.values(self.audioEls)) if (a._failed) { a._failed = false; a.play().catch(() => { a._failed = true; }); }
      for (const v of self.videos.values()) if (v.wantPlay && v.el.paused && !v.el.ended) { v.el.muted = self.muted; v.el.play().catch(() => {}); }
    };
    this.video = {
      state(p, ch) { const v = self.videos.get(ch); if (!v) return null; const el = v.el; const d = isFinite(el.duration) ? el.duration : (self.durations.get(v.file) || 0); const dt = self.origTicks[String(v.file).replace(/^.*\//, '').replace(/\.\w+$/, '').toUpperCase()] || Math.round(d * 60); const atEnd = el.ended || (d > 0 && el.currentTime >= d - 0.05); return { time: el.currentTime, duration: d, rate: el.paused || el.ended ? 0 : 1, ended: el.ended, durTicks: dt, ticks: atEnd ? dt : Math.min(dt, Math.round(el.currentTime * 60)) }; },
      setRate(p, ch, r) { const v = self.ensureVideo(p, ch); if (!v) return; if (r > 0) { v.wantPlay = true; self.playVideo(v); } else { v.wantPlay = false; v.el.pause(); } },
      setTime(p, ch, t) { const v = self.ensureVideo(p, ch); if (!v) return; try { v.el.currentTime = Math.max(0, t); } catch (e) { /* not ready */ v.pendingTime = t; } },
      setVolume(p, ch) { const v = self.videos.get(ch); if (v) v.el.volume = self.videoVolume(p, ch); },
      setVolumeAll(p) { for (const [ch, v] of self.videos) v.el.volume = self.videoVolume(p, ch); },
      memberDuration(p, m) { const f = self.videoFile(m); return self.durations.get(f) || 0; },
    };
    this.storage = {
      get(k) { try { return localStorage.getItem('aes:' + k); } catch (e) { return null; } },
      set(k, v) { try { localStorage.setItem('aes:' + k, v); } catch (e) { /* ignore */ } },
      delete(k) { try { localStorage.removeItem('aes:' + k); } catch (e) { /* ignore */ } },
    };
    this.scrollBoxes = []; this.sbDrag = null;
    this.bindInput();
  }

  // ---------- host API used by Player
  now() { return performance.now() * (this.opts.speed || 1); }
  date() { return new Date(); }
  random() { return Math.random(); }
  shouldYield(last) { return performance.now() - last > 12; }
  log(kind, msg) { this.logs.push([kind, msg]); if (this.logs.length > 500) this.logs.shift(); if (kind !== 'put' || this.debug) console[kind === 'error' ? 'error' : kind === 'warn' ? 'warn' : 'log'](`[${kind}] ${msg}`); }
  wake() {}
  wait(kind, ms) {
    if (kind === 'tick') return sleep(0);
    if (kind === 'poll' && ms !== undefined && ms > 20) return sleep(ms);
    return nextFrame();
  }
  quit(p) { p.running = false; this.stopAllMedia(p); if (this.opts.onQuit) this.opts.onQuit(); }
  alert(s) { if (this.opts.onAlert) this.opts.onAlert(s); else window.alert(s); }
  async loadMovie(name) {
    const r = await fetch(`data/${name}.json`);
    if (!r.ok) throw new Error('not found');
    return await r.json();
  }
  loadImage(name) {
    let im = this.images.get(name);
    if (im) return im._p;
    im = new Image();
    im._p = new Promise(res => { im.onload = () => res(im); im.onerror = () => { im._bad = true; res(im); }; });
    im.src = 'assets/' + name;
    this.images.set(name, im);
    return im._p;
  }
  async prepareMovie(p) {
    this.status('Loading ' + p.movie.name + '…');
    const names = new Set();
    for (const m of p.movie.members.values()) if (m.img) names.add(m.img);
    await Promise.all([...names].map(n => this.loadImage(n)));
    // video durations
    const vids = [];
    for (const m of p.movie.members.values()) if (m.type === 'digitalvideo') vids.push(this.probeVideo(this.videoFile(m)));
    await Promise.race([Promise.all(vids), new Promise(r => setTimeout(r, 4000))]);
    this.loopFrame.clear();
    this.status('');
    if (this.canvas.width !== p.movie.stage.w || this.canvas.height !== p.movie.stage.h) { /* all movies are 640x480 */ }
  }
  videoFile(m) { return (m.file || m.name || '').replace(/^.*[\\/:]/, '').replace(/\.[a-z0-9]+$/i, '').toUpperCase(); }
  probeVideo(file) {
    if (this.durations.has(file)) return Promise.resolve();
    return new Promise(res => {
      const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true;
      v.onloadedmetadata = () => { this.durations.set(file, v.duration); res(); };
      v.onerror = () => { this.durations.set(file, 0); res(); };
      v.src = `video/${file}.mp4`;
    });
  }
  stopAllMedia(p) {
    for (const ch of Object.keys(this.audioEls)) this.audio.stop(ch);
    for (const [ch, v] of this.videos) this.releaseVideo(v);
    this.videos.clear();
  }
  setMuted(m) { this.muted = m; for (const a of Object.values(this.audioEls)) a.muted = m; for (const v of this.videos.values()) v.el.muted = m; }

  // ---------- video overlay
  videoVolume(p, ch) { return p.soundEnabled ? (p.sprites[ch].volume / 255) * (p.soundLevel / 7) : 0; }
  ensureVideo(p, ch) {
    const sp = p.sprites[ch]; const m = p.movie.members.get(sp.member);
    if (!m || m.type !== 'digitalvideo') return null;
    let v = this.videos.get(ch);
    const file = this.videoFile(m);
    if (v && v.file !== file) { this.releaseVideo(v); this.videos.delete(ch); v = null; }
    if (!v) {
      const el = this.videoPool.pop() || document.createElement('video');
      el.playsInline = true; el.setAttribute('playsinline', ''); el.setAttribute('webkit-playsinline', ''); el.disablePictureInPicture = true;
      el.preload = 'auto'; el.muted = this.muted; el.loop = !!(m.vflags & 0x10);
      el.src = `video/${file}.mp4`;
      el.volume = this.videoVolume(p, ch);
      el.onloadedmetadata = () => { if (!v || v.el !== el) return; this.durations.set(file, el.duration); if (v.pendingTime !== undefined) { el.currentTime = v.pendingTime; v.pendingTime = undefined; } };
      this.vlayer.appendChild(el);
      v = { el, file, member: sp.member, wantPlay: false };
      this.videos.set(ch, v);
      const paused = !!(m.vflags & 0x100);
      if (!paused && sp.rate !== 0) { v.wantPlay = true; this.playVideo(v); }
    }
    return v;
  }
  // Start a video; if sound is not allowed yet, play it silently and restore sound on the next tap.
  playVideo(v) {
    v.el.play().catch(() => { if (!v.wantPlay) return; this.blocked = true; v.el.muted = true; v.el.play().catch(() => {}); });
  }
  releaseVideo(v) {
    const el = v.el; el.pause(); el.onloadedmetadata = null; el.remove(); el.removeAttribute('src');
    try { el.load(); } catch (e) { /* ignore */ }
    if (this.videoPool.length < 3) this.videoPool.push(el);
  }
  syncVideos(p) {
    const live = new Set();
    for (let ch = 1; ch <= NCH; ch++) {
      const sp = p.sprites[ch]; if (!sp.member) continue;
      const m = p.movie.members.get(sp.member);
      if (!m || m.type !== 'digitalvideo') continue;
      const v = this.ensureVideo(p, ch); if (!v) continue;
      live.add(ch);
      const r = p.spriteRect(ch);
      const s = v.el.style;
      s.left = (r.l / this.W * 100) + '%'; s.top = (r.t / this.H * 100) + '%';
      s.width = ((r.r - r.l) / this.W * 100) + '%'; s.height = ((r.b - r.t) / this.H * 100) + '%';
      s.display = sp.visible ? 'block' : 'none';
    }
    for (const [ch, v] of this.videos) if (!live.has(ch)) { this.releaseVideo(v); this.videos.delete(ch); }
  }

  // ---------- rendering
  requestRender(p) {
    if (this.renderQueued) return; this.renderQueued = true;
    (hid() ? f => mcTick().then(f) : requestAnimationFrame)(() => { this.renderQueued = false; if (p.movie && !this.inTransition) this.draw(p, this.ctx); });
  }
  renderSync(p, tr) { this.draw(p, this.ctx); }
  async render(p, tr) {
    if (!tr || !tr.dur || tr.dur < 40 || this.opts.noTransitions) { this.draw(p, this.ctx); return; }
    const old = mkCanvas(this.W, this.H); old.getContext('2d').drawImage(this.canvas, 0, 0);
    const neu = mkCanvas(this.W, this.H); this.draw(p, neu.getContext('2d', { willReadFrequently: true }), true);
    const ctx = this.ctx, W = this.W, H = this.H; const t0 = performance.now(); const dur = Math.min(tr.dur, 2000);
    this.inTransition = true;
    for (;;) {
      const k = Math.min(1, (performance.now() - t0) / dur);
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(old, 0, 0);
      ctx.save(); ctx.beginPath();
      switch (tr.type) {
        case 1: ctx.rect(0, 0, W * k, H); break;
        case 2: ctx.rect(W * (1 - k), 0, W * k, H); break;
        case 3: ctx.rect(0, 0, W, H * k); break;
        case 4: ctx.rect(0, H * (1 - k), W, H * k); break;
        case 5: ctx.rect(W / 2 * (1 - k), 0, W * k, H); break;
        case 6: ctx.rect(0, 0, W / 2 * k, H); ctx.rect(W - W / 2 * k, 0, W / 2 * k, H); break;
        case 7: ctx.rect(0, H / 2 * (1 - k), W, H * k); break;
        case 8: ctx.rect(0, 0, W, H / 2 * k); ctx.rect(0, H - H / 2 * k, W, H / 2 * k); break;
        case 9: ctx.rect(W / 2 * (1 - k), H / 2 * (1 - k), W * k, H * k); break;
        case 10: ctx.rect(0, 0, W, H); ctx.rect(W / 2 * k, H / 2 * k, W * (1 - k), H * (1 - k)); break;
        default: ctx.rect(0, 0, W, H); ctx.globalAlpha = k;
      }
      if (tr.type === 10) ctx.clip('evenodd'); else ctx.clip();
      ctx.drawImage(neu, 0, 0);
      ctx.restore(); ctx.globalAlpha = 1;
      if (k >= 1) break;
      await nextFrame();
    }
    this.inTransition = false;
    this.syncVideos(p);
  }

  img(name) { const im = this.images.get(name); return im && im.complete && !im._bad && im.naturalWidth ? im : null; }

  // derived, ink-specific versions of a bitmap
  variant(m, ink, fore, back) {
    const base = this.img(m.img); if (!base) return null;
    const oneBit = m.bpp === 1;
    const transp = ink === 36 || ink === 8 || (oneBit && ink !== 0);
    if (!oneBit && !transp) return base;
    const key = `${m.img}|${ink === 8 ? 8 : transp ? 36 : 0}|${oneBit ? fore : ''}|${back}`;
    let c = this.derived.get(key);
    if (c) return c;
    const w = base.naturalWidth, h = base.naturalHeight;
    c = mkCanvas(w, h); const x = c.getContext('2d'); x.drawImage(base, 0, 0);
    const id = x.getImageData(0, 0, w, h); const d = id.data;
    if (oneBit) {
      const f = PAL[fore] || [0, 0, 0], b = PAL[back] || [255, 255, 255];
      for (let i = 0; i < d.length; i += 4) {
        if (d[i] < 128) { d[i] = f[0]; d[i + 1] = f[1]; d[i + 2] = f[2]; d[i + 3] = 255; }
        else if (transp) d[i + 3] = 0;
        else { d[i] = b[0]; d[i + 1] = b[1]; d[i + 2] = b[2]; d[i + 3] = 255; }
      }
    } else if (ink === 36) {
      const b = PAL[back] || [255, 255, 255];
      for (let i = 0; i < d.length; i += 4) if (d[i] === b[0] && d[i + 1] === b[1] && d[i + 2] === b[2]) d[i + 3] = 0;
    } else if (ink === 8) {
      // matte: flood-fill white from the edges
      const isW = i => d[i * 4] === 255 && d[i * 4 + 1] === 255 && d[i * 4 + 2] === 255 && d[i * 4 + 3] !== 0;
      const stack = [];
      for (let xx = 0; xx < w; xx++) { stack.push(xx, (h - 1) * w + xx); }
      for (let yy = 0; yy < h; yy++) { stack.push(yy * w, yy * w + w - 1); }
      while (stack.length) {
        const i = stack.pop();
        if (!isW(i)) continue;
        d[i * 4 + 3] = 0;
        const px = i % w;
        if (px > 0) stack.push(i - 1);
        if (px < w - 1) stack.push(i + 1);
        if (i >= w) stack.push(i - w);
        if (i < w * (h - 1)) stack.push(i + w);
      }
    }
    x.putImageData(id, 0, 0);
    this.derived.set(key, c);
    return c;
  }
  opaqueAt(p, ch, px, py, r) {
    const sp = p.sprites[ch]; const m = p.movie.members.get(sp.member);
    if (!m || m.type !== 'bitmap' || !m.img) return true;
    const c = this.variant(m, 8, sp.fore, sp.back); if (!c || !c.getContext) return true;
    const key = `${m.img}|8|${m.bpp === 1 ? sp.fore : ''}|${sp.back}`;
    let a = this.alphaCache.get(key);
    if (!a) { a = c.getContext('2d').getImageData(0, 0, c.width, c.height); this.alphaCache.set(key, a); }
    const sx = Math.floor(px * c.width / Math.max(1, r.r - r.l)), sy = Math.floor(py * c.height / Math.max(1, r.b - r.t));
    if (sx < 0 || sy < 0 || sx >= c.width || sy >= c.height) return false;
    return a.data[(sy * c.width + sx) * 4 + 3] > 0;
  }

  draw(p, ctx, offscreen) {
    const mv = p.movie; if (!mv) return;
    const W = this.W, H = this.H;
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = css(PAL[p.stageColorOverride ?? mv.stage.color] || [0, 0, 0]);
    ctx.fillRect(0, 0, W, H);
    if (!offscreen) this.scrollBoxes = [];
    for (let ch = 1; ch <= NCH; ch++) {
      const sp = p.sprites[ch];
      if (!sp.member || !sp.visible) continue;
      const m = mv.members.get(sp.member);
      if (!m) continue;
      const r = p.spriteRect(ch);
      this.drawSprite(p, ctx, sp, m, r.l, r.t, r.r - r.l, r.b - r.t, ch);
    }
    if (!offscreen) { this.syncVideos(p); this.updateCursor(p); if (this.opts.onFrame) this.opts.onFrame(p); }
  }

  drawSprite(p, ctx, sp, m, x, y, w, h, ch) {
    const ink = sp.ink;
    switch (m.type) {
      case 'bitmap': {
        if (!m.img || w <= 0 || h <= 0) return;
        const src = this.variant(m, ink, sp.fore, sp.back); if (!src) return;
        this.blit(ctx, src, x, y, w, h, ink, sp.blend);
        return;
      }
      case 'richtext': {
        const im = m.img ? this.img(m.img) : null;
        if (ink === 0) { ctx.fillStyle = css(m.bg || [255, 255, 255]); ctx.fillRect(x, y, w || m.w, h || m.h); }
        const box = m.spec ? parseInt(m.spec.substr(34, 2), 16) : 0; // 0 adjust, 1 scroll, 2 fixed
        if (im && box === 1 && h > 0 && m.h > h) { this.drawScrollText(ctx, sp, m, im, x, y, w, h, ch); return; }
        if (im && box === 2 && h > 0 && im.naturalHeight > h) {
          ctx.save(); ctx.beginPath(); ctx.rect(x, y, Math.max(w, im.naturalWidth), h); ctx.clip();
          this.blit(ctx, im, x, y, im.naturalWidth, im.naturalHeight, ink === 0 || ink === 36 || ink === 8 ? 0 : ink, sp.blend);
          ctx.restore(); return;
        }
        if (im) this.blit(ctx, im, x, y, im.naturalWidth, im.naturalHeight, ink === 0 || ink === 36 || ink === 8 ? 0 : ink, sp.blend);
        return;
      }
      case 'shape': return this.drawShape(ctx, sp, m, x, y, w, h);
      case 'field': case 'button': return this.drawField(p, ctx, sp, m, x, y, w, h, ch);
      case 'filmloop': return this.drawLoop(p, ctx, sp, m, x, y, w, h, ch);
      default: return;
    }
  }

  // Scrolling rich-text box: text clipped to the sprite, classic scroll bar on the right.
  drawScrollText(ctx, sp, m, im, x, y, w, h, ch) {
    const SB = 16, max = Math.max(0, m.h - h);
    m.scrollTop = Math.max(0, Math.min(max, m.scrollTop || 0));
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w - SB, h); ctx.clip();
    ctx.drawImage(im, x, y - m.scrollTop);
    ctx.restore();
    const bx = x + w - SB;
    ctx.fillStyle = '#c8c8c8'; ctx.fillRect(bx, y, SB, h);
    ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.strokeRect(bx + 0.5, y + 0.5, SB - 1, h - 1);
    ctx.fillStyle = '#eee'; ctx.fillRect(bx + 1, y + 1, SB - 2, SB - 2); ctx.fillRect(bx + 1, y + h - SB + 1, SB - 2, SB - 2);
    ctx.strokeRect(bx + 0.5, y + 0.5, SB - 1, SB - 1); ctx.strokeRect(bx + 0.5, y + h - SB + 0.5, SB - 1, SB - 1);
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.moveTo(bx + 8, y + 5); ctx.lineTo(bx + 12, y + 10); ctx.lineTo(bx + 4, y + 10); ctx.fill();
    ctx.beginPath(); ctx.moveTo(bx + 8, y + h - 5); ctx.lineTo(bx + 12, y + h - 10); ctx.lineTo(bx + 4, y + h - 10); ctx.fill();
    const track = h - 2 * SB, th = Math.max(16, Math.round(track * h / m.h));
    const ty = y + SB + (max ? Math.round((track - th) * m.scrollTop / max) : 0);
    ctx.fillStyle = '#fff'; ctx.fillRect(bx + 1, ty, SB - 2, th); ctx.strokeRect(bx + 0.5, ty + 0.5, SB - 1, th - 1);
    this.scrollBoxes.push({ x, y, w, h, bx, m, max, track, th, ty, page: h - 14 });
  }
  scrollBoxAt(q) { for (let i = this.scrollBoxes.length - 1; i >= 0; i--) { const b = this.scrollBoxes[i]; if (q.x >= b.x && q.x < b.x + b.w && q.y >= b.y && q.y < b.y + b.h) return b; } return null; }
  scrollBy(b, d) { b.m.scrollTop = Math.max(0, Math.min(b.max, (b.m.scrollTop || 0) + d)); if (this.player) this.requestRender(this.player); }

  blit(ctx, src, x, y, w, h, ink, blend) {
    if (ink === 38 || ink === 35 || ink === 33 || ink === 34) return this.arith(ctx, src, x, y, w, h, ink);
    ctx.globalAlpha = ink === 32 ? (blend ? (255 - blend) / 255 : 1) : 1;
    ctx.globalCompositeOperation = ink === 37 ? 'lighten' : ink === 39 ? 'darken' : 'source-over';
    ctx.drawImage(src, x, y, w, h);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  // add / subtract inks on RGB
  arith(ctx, src, x, y, w, h, ink) {
    const x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(this.W, x + w), y1 = Math.min(this.H, y + h);
    if (x1 <= x0 || y1 <= y0) return;
    const tmp = this._tmp || (this._tmp = mkCanvas(this.W, this.H)); const tx = this._tmpx || (this._tmpx = tmp.getContext('2d', { willReadFrequently: true }));
    tx.clearRect(x0, y0, x1 - x0, y1 - y0);
    if (typeof src === 'string') { tx.fillStyle = src; tx.fillRect(x, y, w, h); } else tx.drawImage(src, x, y, w, h);
    const s = tx.getImageData(x0, y0, x1 - x0, y1 - y0).data;
    const id = ctx.getImageData(x0, y0, x1 - x0, y1 - y0); const d = id.data;
    const sub = ink === 38 || ink === 35;
    for (let i = 0; i < d.length; i += 4) {
      if (s[i + 3] === 0) continue;
      if (sub) { d[i] = Math.max(0, d[i] - s[i]); d[i + 1] = Math.max(0, d[i + 1] - s[i + 1]); d[i + 2] = Math.max(0, d[i + 2] - s[i + 2]); }
      else { d[i] = Math.min(255, d[i] + s[i]); d[i + 1] = Math.min(255, d[i + 1] + s[i + 1]); d[i + 2] = Math.min(255, d[i + 2] + s[i + 2]); }
    }
    ctx.putImageData(id, x0, y0);
  }

  drawShape(ctx, sp, m, x, y, w, h) {
    const ink = sp.ink;
    if ((ink === 36 || ink === 8) && sp.fore === sp.back) return; // invisible hotspot
    const col = PAL[sp.fore] || [0, 0, 0];
    if (ink === 38 || ink === 35) { if (col[0] + col[1] + col[2] === 0) return; }
    const st = m.shape, filled = m.fill, lw = sp.thick ? sp.thick - 1 : Math.max(0, (m.line || 1) - 1);
    if (ink === 38 || ink === 35 || ink === 33 || ink === 34) { if (filled && st !== 4) this.arith(ctx, css(col), x, y, w, h, ink); return; }
    ctx.globalAlpha = ink === 32 ? (sp.blend ? (255 - sp.blend) / 255 : 1) : 1;
    ctx.globalCompositeOperation = ink === 37 ? 'lighten' : ink === 39 ? 'darken' : 'source-over';
    ctx.fillStyle = ctx.strokeStyle = css(col);
    if (st === 4) {
      if (w <= 3 || h <= 3) ctx.fillRect(x, y, Math.max(1, w), Math.max(1, h));
      else if (lw > 0) { ctx.lineWidth = lw; ctx.beginPath(); if (m.ldir === 6) { ctx.moveTo(x, y + h); ctx.lineTo(x + w, y); } else { ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); } ctx.stroke(); }
    } else {
      ctx.beginPath();
      if (st === 3) ctx.ellipse(x + w / 2, y + h / 2, Math.max(0, w / 2), Math.max(0, h / 2), 0, 0, Math.PI * 2);
      else if (st === 2 && ctx.roundRect) ctx.roundRect(x, y, w, h, 6);
      else ctx.rect(x, y, w, h);
      if (filled) ctx.fill();
      else if (lw > 0) { ctx.lineWidth = lw; ctx.beginPath(); if (st === 3) ctx.ellipse(x + w / 2, y + h / 2, Math.max(0, w / 2 - lw / 2), Math.max(0, h / 2 - lw / 2), 0, 0, Math.PI * 2); else ctx.rect(x + lw / 2, y + lw / 2, w - lw, h - lw); ctx.stroke(); }
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }

  fieldFont(m, run) {
    const r = run || (m.runs && m.runs[0]) || { font: 21, size: 12, style: 0 };
    const size = m.sizeOverride || r.size || 12;
    let fam = FONT_MAP[r.font] || 'Arial, Helvetica, sans-serif';
    if (m.fontOverride) fam = `"${m.fontOverride}", ${fam}`;
    const st = r.style || 0;
    return { css: `${st & 2 ? 'italic ' : ''}${st & 1 ? 'bold ' : ''}${size}px ${fam}`, size, lh: r.lh && !m.sizeOverride ? r.lh : Math.round(size * 1.25), color: r.color || [0, 0, 0], underline: !!(st & 4) };
  }
  layoutField(ctx, m, w) {
    const f = this.fieldFont(m);
    const key = `${m.textVer || 0}|${w}|${f.css}`;
    if (m._layout && m._layoutKey === key) return m._layout;
    ctx.font = f.css;
    const pad = (m.margin || 0) + (m.border || 0);
    const maxw = Math.max(8, w - pad * 2);
    const lines = [];
    const wrap = !(m.flags & 4);
    for (const para of (m.text || '').split('\r')) {
      if (!wrap || ctx.measureText(para).width <= maxw) { lines.push(para); continue; }
      let cur = '';
      for (const word of para.split(/( +)/)) {
        if (cur !== '' && ctx.measureText(cur + word).width > maxw && word.trim() !== '') { lines.push(cur); cur = word; }
        else cur += word;
      }
      lines.push(cur);
    }
    m._layout = { lines, f, pad }; m._layoutKey = key;
    return m._layout;
  }
  drawField(p, ctx, sp, m, x, y, w, h, ch) {
    const { lines, f, pad } = this.layoutField(ctx, m, w);
    const ink = sp.ink;
    const fixed = m.ttype === 2 || m.ttype === 1 || m.ttype === 3;
    const th = fixed ? h : Math.max(h, lines.length * f.lh + pad * 2);
    if (ink === 0) { ctx.fillStyle = css(m.backcolor !== undefined ? PAL[m.backcolor] : (m.bg || [255, 255, 255])); ctx.fillRect(x, y, w, th); }
    if (m.border) { ctx.strokeStyle = '#000'; ctx.lineWidth = m.border; ctx.strokeRect(x + m.border / 2, y + m.border / 2, w - m.border, th - m.border); }
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, fixed ? h : Math.max(th, 2000)); ctx.clip();
    ctx.font = f.css; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = css(m.forecolor !== undefined ? PAL[m.forecolor] : f.color);
    const asc = Math.round(f.size * 0.92);
    let ty = y + pad + asc + Math.max(0, Math.round((f.lh - f.size * 1.15) / 2)) - (m.scrollTop || 0);
    let lastW = 0;
    for (const ln of lines) {
      const lwid = ctx.measureText(ln).width; lastW = lwid;
      let tx = x + pad;
      if (m.align === 1) tx = x + (w - lwid) / 2; else if (m.align === -1) tx = x + w - pad - lwid;
      ctx.fillText(ln, tx, ty);
      ty += f.lh;
    }
    if (p.focusCh === ch && Math.floor(performance.now() / 500) % 2 === 0) {
      const cy = ty - f.lh; let cx = x + pad + lastW + 1;
      if (m.align === 1) cx = x + (w + lastW) / 2 + 1;
      ctx.fillRect(cx, cy - asc, 1, f.size + 2);
    }
    ctx.restore();
  }

  drawLoop(p, ctx, sp, m, x, y, w, h, ch) {
    const sc = m.score; if (!sc || !sc.length) return;
    if (!m._rect) { const b = m.spec || ''; const s16 = i => { const v = parseInt(b.substr(i * 4, 4), 16); return v > 32767 ? v - 65536 : v; }; m._rect = { t: s16(0), l: s16(1), b: s16(2), r: s16(3) }; }
    const key = ch + ':' + m.num;
    let st = this.loopFrame.get(key);
    if (!st || st.tick !== p.enterCount) { st = { i: st ? (st.i + 1) % sc.length : 0, tick: p.enterCount }; this.loopFrame.set(key, st); }
    const fr = sc[st.i]; const ox = x - m._rect.l, oy = y - m._rect.t;
    const chans = Object.keys(fr.s).map(Number).sort((a, b) => a - b);
    for (const c of chans) {
      const cell = fr.s[c]; const mm = p.movie.members.get(cell[0]); if (!mm) continue;
      const sub = { member: cell[0], ink: cell[1] & 0x3f, x: cell[2], y: cell[3], w: cell[4], h: cell[5], fore: cell[7], back: cell[8], blend: cell[10], thick: cell[11] & 0x7f };
      let l = sub.x, t = sub.y;
      if (mm.type === 'bitmap') { const sx = mm.w ? sub.w / mm.w : 1, sy = mm.h ? sub.h / mm.h : 1; l = sub.x - Math.round((mm.regx || 0) * sx); t = sub.y - Math.round((mm.regy || 0) * sy); }
      this.drawSprite(p, ctx, sub, mm, l + ox, t + oy, sub.w, sub.h, 0);
    }
  }

  // ---------- input
  stagePos(e) {
    const r = this.canvas.getBoundingClientRect();
    let x = Math.floor((e.clientX - r.left) * this.W / r.width), y = Math.floor((e.clientY - r.top) * this.H / r.height);
    // a finger is always on the stage; positions past the edge would read as "rolled off" to menu scripts
    if (e.pointerType && e.pointerType !== 'mouse') { x = Math.max(0, Math.min(this.W - 1, x)); y = Math.max(0, Math.min(this.H - 1, y)); }
    return { x, y };
  }
  bindInput() {
    const el = this.root;
    el.addEventListener('pointermove', e => { if (!this.player) return; const q = this.stagePos(e); if (this.sbDrag && this.sbDrag.text) { const d = this.sbDrag; d.b.m.scrollTop = Math.max(0, Math.min(d.b.max, d.s0 - (q.y - d.y0))); this.requestRender(this.player); return; } if (this.sbDrag) { const d = this.sbDrag, k = d.b.track - d.b.th; d.b.m.scrollTop = Math.max(0, Math.min(d.b.max, d.s0 + (k > 0 ? (q.y - d.y0) * d.b.max / k : 0))); this.requestRender(this.player); return; } if (this.watching) return; this.player.post({ type: 'mousemove', x: q.x, y: q.y }); this.updateCursor(this.player); });
    el.addEventListener('pointerdown', e => {
      if (!this.player || e.button !== 0) return; e.preventDefault();
      this.resumeBlocked(); clearTimeout(this.touchLeave);
      if (this.upTimer) { clearTimeout(this.upTimer); this.upTimer = 0; this.player.post({ type: 'mouseup', x: this.player.input.x, y: this.player.input.y }); }
      this.downAt = performance.now();
      const q = this.stagePos(e);
      // tapping a text field brings up the on-screen keyboard
      const kb = this.opts.keyboard, hit = this.player.movie ? this.player.spriteAt(q.x, q.y, false) : 0;
      const hm = hit ? this.player.movie.members.get(this.player.sprites[hit].member) : null;
      if (kb && e.pointerType !== 'mouse' && hm && hm.type === 'field') kb.focus({ preventScroll: true }); else { if (kb) kb.blur(); el.focus({ preventScroll: true }); }
      try { el.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
      const sb = this.scrollBoxAt(q);
      if (sb && q.x >= sb.bx) { // scroll bar: arrows, page areas, thumb drag
        if (q.y < sb.y + 16) this.scrollBy(sb, -16); else if (q.y >= sb.y + sb.h - 16) this.scrollBy(sb, 16);
        else if (q.y < sb.ty) this.scrollBy(sb, -sb.page); else if (q.y >= sb.ty + sb.th) this.scrollBy(sb, sb.page);
        else this.sbDrag = { b: sb, y0: q.y, s0: sb.m.scrollTop || 0 };
        return;
      }
      if (sb && e.pointerType !== 'mouse') { this.sbDrag = { b: sb, y0: q.y, s0: sb.m.scrollTop || 0, text: true }; return; } // drag the text itself
      const touch = e.pointerType !== 'mouse'; this.lastQ = q;
      const move = () => this.player && this.player.post({ type: 'mousemove', x: q.x, y: q.y });
      const down = () => this.player && this.player.post({ type: 'mousedown', x: q.x, y: q.y, dbl: e.detail > 1, touch });
      clearTimeout(this.pendDown); this.pendDown = 0; this.tapEaten = false; this.pendUp = null; this.watching = false;
      if (!touch) { move(); down(); return; }
      // A finger cannot hover, but many screens open things on rollover (menu doors, contents lists) and
      // treat a click anywhere else as "go back". So on a screen that is holding on one frame, the scripts
      // get to see the pointer first; if that alone moves the playback head, the tap was the "hover" and
      // must not also click. This waits on the player's own progress (frame-script passes), not on a fixed
      // time, so a tap made during a transition or on a slow device is still judged correctly.
      const p = this.player, fk = () => (p.movie && p.movie.name) + ':' + p.frame;
      const key = () => fk() + ':' + (p.nextFrame == null || p.nextFrame === p.frame ? '' : p.nextFrame) + ':' + (p.pendingMovie ? 1 : 0);
      const fire = () => { down(); this.downAt = performance.now(); if (this.pendUp) { const u = this.pendUp; this.pendUp = null; u(); } };
      const later = fn => { this.pendDown = setTimeout(() => { this.pendDown = 0; if (this.player === p) fn(); }, 20); };
      const hover = () => {
        move();
        const k0 = key(), p0 = p.passes | 0, y0 = p.yieldCount | 0, tb = performance.now(); let ws = p.waitSeq, wt = tb;
        const step = () => {
          const now = performance.now(), el = now - tb;
          if (p.waitSeq !== ws || !p.inWait) { ws = p.waitSeq; wt = now; }
          if (key() !== k0) { this.tapEaten = true; this.pendUp = null; return; }
          // judged once the scripts have run two full passes with the pointer there; or the frame is in one
          // long wait (paused, waiting for a click or a sound) or a script is polling the mouse in a loop
          if ((p.passes | 0) - p0 >= 2 || (el >= 180 && ((p.inWait && now - wt >= 180) || (p.yieldCount | 0) - y0 >= 2)) || el >= 5000) { fire(); return; }
          later(step);
        };
        later(step);
      };
      if (performance.now() - (this.fAt || 0) > 250) hover();
      else { // the head moved a moment ago: playing (click at once) or just arrived on a holding frame (hover first)?
        const f0 = fk(), t0 = performance.now();
        const watch = () => { if (fk() !== f0) { this.watching = false; move(); fire(); } else if (performance.now() - t0 >= 150) { this.watching = false; hover(); } else later(watch); };
        this.watching = true; later(watch); // finger jitter must not reach the scripts before this is settled
      }
    });
    // remember when the playback head last moved, to tell a holding screen from a playing one
    setInterval(() => { const p = this.player; if (!p) return; const k = (p.movie && p.movie.name) + ':' + p.frame; if (k !== this.fKey) { this.fKey = k; this.fAt = performance.now(); } }, 40);
    const up = e => { if (!this.player) return; if (this.sbDrag) { this.sbDrag = null; return; }
      if (this.pendDown) { this.pendUp = () => up(e); return; } // the press itself is still waiting on the rollover check
      if (this.tapEaten) { this.tapEaten = false; return; }     // the tap only opened a rollover: no click, keep the pointer there
      const q = e.type === 'pointercancel' && this.lastQ ? this.lastQ : this.stagePos(e);
      // keep very quick taps/clicks "down" long enough for scripts that poll the mouse once per frame
      const held = performance.now() - (this.downAt || 0), rel = () => { this.upTimer = 0; if (this.player) this.player.post({ type: 'mouseup', x: q.x, y: q.y }); };
      clearTimeout(this.upTimer); if (held < 300) this.upTimer = setTimeout(rel, 300 - held); else rel();
      // a finger does not hover: once the tap has been handled, move the pointer off the stage so highlights clear
      if (e.pointerType && e.pointerType !== 'mouse') { clearTimeout(this.touchLeave); this.touchLeave = setTimeout(() => { if (this.player) this.player.post({ type: 'mousemove', x: -100, y: -100 }); }, 1300); } };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('wheel', e => { if (!this.player) return; const b = this.scrollBoxAt(this.stagePos(e)); if (b) { e.preventDefault(); this.scrollBy(b, e.deltaY); } }, { passive: false });
    window.addEventListener('keydown', e => {
      if (!this.player || e.metaKey || e.altKey) return;
      if (e.target && /INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) return;
      let key = null, code = 0;
      if (e.key === 'Enter') { key = '\r'; code = 36; } else if (e.key === 'Backspace') { key = '\b'; code = 51; } else if (e.key === 'Delete') { key = '\x7f'; code = 117; }
      else if (e.key === 'Tab') { key = '\t'; code = 48; } else if (e.key === 'Escape') { key = '\x1b'; code = 53; }
      else if (e.key === 'ArrowLeft') { key = '\x1c'; code = 123; } else if (e.key === 'ArrowRight') { key = '\x1d'; code = 124; } else if (e.key === 'ArrowUp') { key = '\x1e'; code = 126; } else if (e.key === 'ArrowDown') { key = '\x1f'; code = 125; }
      else if (e.key.length === 1) key = e.key;
      if (key === null) return;
      e.preventDefault();
      this.player.post({ type: 'keydown', key, keyCode: code, shift: e.shiftKey, ctrl: e.ctrlKey });
    });
    setInterval(() => { if (this.player && this.player.focusCh && this.player.movie && !this.inTransition) this.requestRender(this.player); }, 500);
  }
  updateCursor(p) {
    let cur = 'default';
    const g = p.globalCursor;
    if (g === 200) cur = 'none'; else if (g === 4) cur = 'wait'; else if (g === 2) cur = 'crosshair'; else if (g === 1) cur = 'text'; else if (g instanceof V.LList) cur = 'pointer';
    if (p.movie) {
      for (let ch = NCH; ch >= 1; ch--) {
        const sp = p.sprites[ch];
        if (!sp.member || !sp.visible) continue;
        if (p.inSprite(ch, p.input.x, p.input.y)) {
          if (sp.cursor) cur = sp.cursor instanceof V.LList ? 'pointer' : sp.cursor === 200 ? 'none' : sp.cursor === 4 ? 'wait' : sp.cursor === 1 ? 'text' : sp.cursor === 2 ? 'crosshair' : 'default';
          else if (p.isEditable(ch)) cur = 'text';
          break;
        }
      }
    }
    if (this.root.style.cursor !== cur) this.root.style.cursor = cur;
  }
}
