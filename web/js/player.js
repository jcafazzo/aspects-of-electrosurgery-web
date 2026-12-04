// DOM-free Director 5 player core: score playback, sprite state, events, Lingo runtime.
import { Interp, AbortSig } from './interp.js';
import * as V from './values.js';
import { makeBuiltins } from './builtins.js';
const { LFloat, Sym, LList, PList, Pt, Rc, Ref, Picture } = V;

export const NCH = 120;
const VOLATILE = new Set(['mousedown', 'mouseup', 'stilldown', 'mouseh', 'mousev', 'timer', 'ticks', 'key', 'keycode', 'rollover', 'mousecast', 'mousemember', 'lastclick', 'lastevent', 'lastkey', 'lastroll', 'clickon', 'doubleclick', 'shiftdown', 'optiondown', 'commanddown', 'controldown', 'keypressed', 'mouseline', 'mouseword', 'mousechar', 'mouseitem']);

function blankSprite() {
  return { sig: '', member: 0, ink: 0, inkFlags: 0, x: 0, y: 0, w: 0, h: 0, fore: 255, back: 0, blend: 0, script: 0, flags: 0, thick: 0,
    visible: true, puppet: false, moveable: false, editable: false, cursor: 0, constraint: 0, stretch: false, rate: 1, volume: 255, startTime: null };
}

export class Player {
  constructor(host) {
    this.host = host;
    this.interp = new Interp(this);
    this.builtins = makeBuiltins(this);
    this.movie = null;
    this.movieCache = new Map();
    this.sprites = [];
    for (let i = 0; i <= NCH; i++) this.sprites.push(blankSprite());
    this.frame = 1; this.nextFrame = null; this.pendingMovie = null; this.paused = false;
    this.playStack = [];
    this.input = { x: 0, y: 0, down: false, key: '', keyCode: 0, lastClick: 0, lastKey: 0, lastRoll: 0, lastEvent: 0, shift: false, ctrl: false, alt: false, dbl: false };
    this.events = [];
    this.clickOn = 0;
    this.focusCh = 0;
    this.drag = null;
    this.timerStart = host.now();
    this.t0 = host.now();
    this.itemDelimiter = ',';
    this.tempo = 15; this.puppetTempo = 0;
    this.soundLevel = 7; this.soundEnabled = true;
    this.sndState = [null, { score: 0, puppet: false, vol: 255 }, { score: 0, puppet: false, vol: 255 }, { score: 0, puppet: false, vol: 255 }, { score: 0, puppet: false, vol: 255 }];
    this.primary = { mousedownscript: '', mouseupscript: '', keydownscript: '', keyupscript: '', timeoutscript: '' };
    this.dontPass = false;
    this.volatile = false; this.yieldCount = 0; this.lastYield = host.now(); this.loopCount = 0;
    this.dirty = true;
    this.pendingTrans = null;
    this.running = false;
    this.props = { checkboxaccess: 0, buttonstyle: 0, timeoutlength: 10800, exitlock: 0, stagecolor: 0, beepon: 0, centerstage: 1, fixstagesize: 0, updatemovieenabled: 0, preloadram: 0, cpuhogticks: 20, randomseed: 1, switchcolordepth: 0, tracescript: 0, traceload: 0, romanlingo: 0, floatprecision: 4, colordepth: 8, multisound: 1, mousedownscript: '', };
    this.stats = { handlers: 0 };
    this.curHandler = '';
    this.onMovieChange = null;
  }

  log(kind, msg) { this.host.log(kind, msg); }
  where() { return `${this.movie ? this.movie.name : '?'}:${this.frame}${this.curHandler ? ' ' + this.curHandler : ''}`; }

  // ---------- movie loading
  async fetchMovie(name) {
    const key = String(name).toUpperCase().replace(/\.DIR$/, '').replace(/^.*[\\/:]/, '');
    if (this.movieCache.has(key)) return this.movieCache.get(key);
    let data = null;
    try { data = await this.host.loadMovie(key); } catch (e) { data = null; }
    this.movieCache.set(key, data);
    return data;
  }
  buildMovie(data) {
    const members = new Map(); const byName = new Map();
    for (const [num, m] of Object.entries(data.members)) {
      const o = Object.assign({ num: +num }, m);
      members.set(+num, o);
      if (o.name) { const k = o.name.toLowerCase(); if (!byName.has(k)) byName.set(k, +num); }
    }
    // byName must give the lowest member number
    const nums = [...members.keys()].sort((a, b) => a - b);
    byName.clear();
    for (const n of nums) { const o = members.get(n); if (o.name) { const k = o.name.toLowerCase(); if (!byName.has(k)) byName.set(k, n); } }
    const labels = (data.labels || []).map(([f, n]) => ({ frame: f, name: n })).sort((a, b) => a.frame - b.frame);
    const mv = { name: data.name, data, members, byName, labels, score: data.score, scripts: new Map(), movieScripts: [], stage: data.stage, nums };
    for (const n of nums) {
      const o = members.get(n);
      if (o.type === 'script' && o.stype === 'movie' && o.script) mv.movieScripts.push(this.scriptOf(mv, n));
    }
    return mv;
  }
  scriptOf(mv, num) {
    if (!num) return null;
    let s = mv.scripts.get(num);
    if (s === undefined) {
      const m = mv.members.get(num);
      s = m && m.script ? this.interp.compile(m.script) : null;
      if (s) { s.num = num; if (s.ast.errors.length) this.log('warn', `parse errors in ${mv.name} member ${num}: ${s.ast.errors[0]}`); }
      mv.scripts.set(num, s);
    }
    return s;
  }
  findHandler(name, script) {
    if (script && script.handlers.has(name)) return { script, h: script.handlers.get(name) };
    if (!this.movie) return null;
    for (const s of this.movie.movieScripts) if (s.handlers.has(name)) return { script: s, h: s.handlers.get(name) };
    return null;
  }

  // ---------- scheduling
  async run(gen) {
    try {
      for (;;) {
        const r = gen.next();
        if (r.done) return r.value;
        await this.host.wait(r.value);
        this.lastYield = this.host.now(); this.loopCount = 0;
      }
    } catch (e) {
      if (e instanceof AbortSig) return undefined;
      this.log('error', `${e && e.message ? e.message : e} @ ${this.where()}`);
      if (this.host.debug && e && e.stack) this.log('error', e.stack);
      return undefined;
    }
  }
  loopTick() {
    if (++this.loopCount < 50) return false;
    this.loopCount = 0;
    return this.host.shouldYield(this.lastYield);
  }

  async start(movieName, frame) {
    this.running = true;
    this.pendingMovie = { name: movieName, frame: frame || 1 };
    await this.loop();
  }
  stop() { this.running = false; }

  async loop() {
    while (this.running) {
      if (this.pendingMovie) { await this.switchMovie(); if (!this.movie) { this.running = false; break; } }
      await this.enterFrame();
      if (!this.running) break;
      if (this.pendingMovie || this.nextFrame !== null) { this.advance(); continue; }
      await this.frameWait();
      if (!this.running) break;
      if (this.pendingMovie || this.nextFrame !== null) { this.advance(); continue; }
      await this.run(this.sendFrameEvent('exitframe'));
      this.passes = (this.passes || 0) + 1; // completed frame-script passes (the host's touch logic counts these)
      // `pause` in exitFrame holds the playback head on this frame until continue/go
      if (this.running && this.paused && !this.pendingMovie && this.nextFrame === null) { await this.frameWait(true); if (!this.running) break; }
      this.advance();
    }
  }
  advance() {
    if (this.pendingMovie) return;
    if (this.nextFrame !== null) { this.frame = this.nextFrame; this.nextFrame = null; return; }
    const last = this.movie.score.length;
    if (this.frame >= last) { this.paused = true; this.atEnd = true; return; }
    this.frame++;
  }

  async switchMovie() {
    const pm = this.pendingMovie; this.pendingMovie = null;
    if (this.redirect) { const r = this.redirect(String(pm.name)); if (r) { pm.name = r; pm.frame = 1; } }
    const data = await this.fetchMovie(pm.name);
    if (!data) {
      this.log('error', `movie not found: ${pm.name} @ ${this.where()}`);
      if (!this.movie) return;
      this.nextFrame = null; this.paused = true; return;
    }
    if (this.movie) { await this.run(this.sendMovieEvent('stopmovie')); }
    this.host.stopAllMedia(this);
    this.movie = this.buildMovie(data);
    for (let i = 0; i <= NCH; i++) this.sprites[i] = blankSprite();
    for (let i = 1; i <= 4; i++) this.sndState[i] = { score: 0, puppet: false, vol: this.sndState[i].vol };
    this.frame = 1; this.nextFrame = null; this.paused = false; this.atEnd = false; this.focusCh = 0; this.drag = null;
    this.puppetTempo = 0; this.lastFrameEntered = 0;
    this.events.length = 0;
    this.frame = this.resolveFrame(pm.frame) || 1;
    if (this.onMovieChange) this.onMovieChange(this.movie);
    await this.host.prepareMovie(this);
    this.nextFrame = null;
    await this.run(this.sendMovieEvent('startmovie'));
    if (this.nextFrame !== null) { this.frame = this.nextFrame; this.nextFrame = null; }
  }

  resolveFrame(f) {
    if (f === null || f === undefined) return this.frame;
    if (typeof f === 'string') {
      const n = V.asNumeric(f);
      const key = f.toLowerCase();
      for (const l of this.movie.labels) if (l.name.toLowerCase() === key) return l.frame;
      if (n !== null && f.trim() !== '') return V.toInt(n);
      this.log('warn', `label not found: "${f}" @ ${this.where()}`);
      return 0;
    }
    const n = V.toInt(f);
    return n < 1 ? 1 : n;
  }
  go(frame, movie) {
    if (movie !== null && movie !== undefined) {
      const name = V.toStr(movie);
      this.pendingMovie = { name, frame: frame === null ? 1 : frame };
      this.paused = false;
      return;
    }
    const f = this.resolveFrame(frame);
    if (!f) return;
    this.nextFrame = Math.min(f, Math.max(1, this.movie.score.length));
    this.paused = false; this.atEnd = false;
  }
  goRel(rel) {
    if (rel === 'loop') this.go(this.marker(0) || 1, null);
    else if (rel === 'next') this.go(this.marker(1), null);
    else this.go(this.marker(-1), null);
  }
  play(frame, movie) {
    this.playStack.push({ movie: this.movie.name, frame: this.frame });
    this.go(frame === null ? 1 : frame, movie);
  }
  playDone() {
    const r = this.playStack.pop();
    if (!r) return;
    if (r.movie !== this.movie.name) this.pendingMovie = { name: r.movie, frame: r.frame };
    else this.nextFrame = r.frame;
    this.paused = false;
  }
  marker(n) {
    const ls = this.movie.labels; const f = this.nextFrame !== null ? this.frame : this.frame;
    let idx = -1; // index of marker at or before current frame
    for (let i = 0; i < ls.length; i++) if (ls[i].frame <= f) idx = i;
    const t = idx + n;
    if (n === 0) return idx >= 0 ? ls[idx].frame : f;
    if (t < 0) return ls.length && n < 0 ? ls[0].frame : f;
    if (t >= ls.length) return ls.length ? ls[ls.length - 1].frame : f;
    return ls[t].frame;
  }
  frameLabel(f = this.frame) { for (const l of this.movie.labels) if (l.frame === f) return l.name; return 0; }

  // ---------- frame processing
  applyScore() {
    const fr = this.movie.score[this.frame - 1];
    if (!fr) return;
    const cells = fr.s;
    for (let ch = 1; ch <= NCH; ch++) {
      const sp = this.sprites[ch];
      if (sp.puppet) continue;
      const c = cells[ch];
      const sig = c ? c.join(',') : '';
      // a member put by a script into a channel the score leaves empty (and not puppeted) lasts only for that frame
      if (!c && sp.member && sp.sig === '') { sp.member = 0; sp.script = 0; sp.w = sp.h = 0; this.dirty = true; continue; }
      if (sig === sp.sig) continue;
      sp.sig = sig;
      if (!c) { sp.member = 0; sp.script = 0; sp.w = sp.h = 0; continue; }
      const prevMember = sp.member;
      sp.member = c[0]; sp.ink = c[1] & 0x3f; sp.inkFlags = c[1] & 0xc0; sp.x = c[2]; sp.y = c[3]; sp.w = c[4]; sp.h = c[5];
      sp.script = c[6]; sp.fore = c[7]; sp.back = c[8]; sp.flags = c[9]; sp.blend = c[10]; sp.thick = c[11] & 0x7f;
      sp.stretch = !!(c[1] & 0x80);
      { const mm = this.member(sp.member); if (mm && mm.type === 'bitmap' && !sp.stretch && mm.w) { sp.w = mm.w; sp.h = mm.h; } else if (mm && mm.type === 'field' && mm.w) { sp.w = mm.w; sp.h = mm.h || sp.h; } }
      sp.moveable = !!(c[9] & 0x80); sp.editable = !!(c[9] & 0x40);
      if (prevMember !== sp.member) { sp.rate = 1; sp.startTime = null; }
    }
    this.dirty = true;
    const m = fr.m;
    // tempo
    this.frameDelay = null;
    if (m.tempo) {
      const t = m.tempo;
      if (t <= 120) this.tempo = t;
      else this.frameDelay = t;
    }
    // sounds
    for (let i = 1; i <= 2; i++) {
      const want = m['snd' + i] || 0; const st = this.sndState[i];
      if (want !== st.score) {
        st.score = want;
        if (!st.puppet) { if (want) this.playSoundMember(i, want); else this.host.audio.stop(i); }
      }
    }
    if (m.trans) { const tm = this.movie.members.get(m.trans); if (tm && tm.spec) this.pendingTrans = parseTrans(tm.spec); }
  }
  playSoundMember(ch, num) {
    const m = this.movie.members.get(num);
    if (!m || !m.snd) { this.host.audio.stop(ch); return; }
    this.host.audio.play(ch, 'assets/' + m.snd, { loop: !!m.loop, dur: m.dur || 0, volume: this.chanVolume(ch) });
  }
  chanVolume(ch) { return this.soundEnabled ? (this.sndState[ch].vol / 255) * (this.soundLevel / 7) : 0; }

  async enterFrame() {
    this.applyScore();
    this.enterCount = (this.enterCount || 0) + 1;
    await this.render();
    await this.run(this.sendFrameEvent('enterframe'));
    if (this.dirty) await this.render();
  }
  async render() {
    this.dirty = false;
    const tr = this.pendingTrans; this.pendingTrans = null;
    await this.host.render(this, tr);
  }

  *updateStageGen() {
    this.dirty = false;
    const tr = this.pendingTrans; this.pendingTrans = null;
    this.host.renderSync(this, tr);
    this.yieldCount++;
    yield 'frame';
  }

  frameScript() { const fr = this.movie.score[this.frame - 1]; return fr && fr.m.script ? this.scriptOf(this.movie, fr.m.script) : null; }

  *sendFrameEvent(name) {
    const fs = this.frameScript();
    if (fs && fs.handlers.has(name)) { yield* this.callScript(fs, name, []); return; }
    for (const s of this.movie.movieScripts) if (s.handlers.has(name)) { yield* this.callScript(s, name, []); return; }
  }
  *sendMovieEvent(name) {
    for (const s of this.movie.movieScripts) if (s.handlers.has(name)) { yield* this.callScript(s, name, []); return; }
  }
  *callScript(script, name, args) {
    const prev = this.curHandler; this.curHandler = `${name}#${script.num}`;
    const extra = {};
    this.stats.handlers++;
    try { yield* this.interp.callHandler(script, script.handlers.get(name), args, extra); }
    finally { this.curHandler = prev; }
    return extra.pass;
  }
  // mouse/key events: sprite script -> member script -> frame script -> movie scripts
  *sendInputEvent(name, ch) {
    const prim = this.primary[name + 'script'];
    this.dontPass = false;
    if (prim) {
      yield* this.interp.doString(prim, null);
      if (this.dontPass) return true;
    }
    const chain = [];
    if (ch) {
      const sp = this.sprites[ch];
      const a = this.scriptOf(this.movie, sp.script); if (a) chain.push(a);
      const b = this.scriptOf(this.movie, sp.member); if (b && this.movie.members.get(sp.member).type !== 'script') chain.push(b);
    }
    const fs = this.frameScript(); if (fs) chain.push(fs);
    for (const s of this.movie.movieScripts) chain.push(s);
    for (const s of chain) {
      if (s.handlers.has(name)) {
        const pass = yield* this.callScript(s, name, []);
        if (!pass) return true;
      }
    }
    return false;
  }

  hasScript(ch) {
    const sp = this.sprites[ch];
    if (!sp.member) return false;
    if (sp.script && this.scriptOf(this.movie, sp.script)) return true;
    const m = this.movie.members.get(sp.member);
    return !!(m && m.type !== 'script' && m.script && this.scriptOf(this.movie, sp.member));
  }
  spriteRect(ch) {
    const sp = this.sprites[ch];
    const m = this.movie.members.get(sp.member);
    if (!m) return new Rc(sp.x, sp.y, sp.x + sp.w, sp.y + sp.h);
    if (m.type === 'bitmap') {
      const sx = m.w ? sp.w / m.w : 1, sy = m.h ? sp.h / m.h : 1;
      const l = sp.x - Math.round((m.regx || 0) * sx), t = sp.y - Math.round((m.regy || 0) * sy);
      return new Rc(l, t, l + sp.w, t + sp.h);
    }
    if (m.type === 'filmloop' || m.type === 'digitalvideo') return new Rc(sp.x - (sp.w >> 1), sp.y - (sp.h >> 1), sp.x - (sp.w >> 1) + sp.w, sp.y - (sp.h >> 1) + sp.h);
    return new Rc(sp.x, sp.y, sp.x + sp.w, sp.y + sp.h);
  }
  inSprite(ch, x, y) {
    const sp = this.sprites[ch];
    if (!sp.member) return false;
    const r = this.spriteRect(ch);
    if (!(x >= r.l && x < r.r && y >= r.t && y < r.b)) return false;
    if (sp.ink === 8 && this.host.opaqueAt) return this.host.opaqueAt(this, ch, x - r.l, y - r.t, r);
    return true;
  }
  spriteAt(x, y, needScript) {
    for (let ch = NCH; ch >= 1; ch--) {
      const sp = this.sprites[ch];
      if (!sp.member || !sp.visible) continue;
      if (needScript && !this.hasScript(ch)) continue;
      if (this.inSprite(ch, x, y)) return ch;
    }
    return 0;
  }
  spriteRel(op, a, b) {
    const ra = a instanceof Ref ? this.spriteRect(a.id) : null, rb = b instanceof Ref ? this.spriteRect(b.id) : null;
    if (!ra || !rb) return false;
    if (op === 'within') return ra.l >= rb.l && ra.t >= rb.t && ra.r <= rb.r && ra.b <= rb.b;
    return ra.l < rb.r && ra.r > rb.l && ra.t < rb.b && ra.b > rb.t;
  }

  // ---------- input (called by host)
  post(ev) {
    const inp = this.input;
    if (ev.type === 'mousemove') { inp.x = ev.x; inp.y = ev.y; this.updateDrag(); return; }
    if (ev.type === 'mousedown') { inp.x = ev.x; inp.y = ev.y; inp.down = true; inp.dbl = !!ev.dbl; inp.latch = this.host.now(); }
    if (ev.type === 'mouseup') { inp.x = ev.x; inp.y = ev.y; inp.down = false; this.drag = null; }
    if (ev.type === 'keydown') { inp.key = ev.key; inp.keyCode = ev.keyCode; inp.shift = !!ev.shift; inp.ctrl = !!ev.ctrl; }
    this.events.push(ev);
    this.host.wake();
  }
  updateDrag() {
    const d = this.drag; if (!d) return;
    const sp = this.sprites[d.ch];
    if (!sp.moveable) { this.drag = null; return; }
    this.setLoc(d.ch, this.input.x - d.dx, this.input.y - d.dy);
    this.host.requestRender(this);
  }
  setLoc(ch, x, y) {
    const sp = this.sprites[ch];
    if (sp.constraint) {
      const r = this.spriteRect(sp.constraint);
      if (r.r > r.l || r.b > r.t) { x = Math.max(r.l, Math.min(r.r, x)); y = Math.max(r.t, Math.min(r.b, y)); }
    }
    if (sp.x !== x || sp.y !== y) { sp.x = x; sp.y = y; this.dirty = true; }
  }
  async processEvents() {
    while (this.events.length) {
      const ev = this.events.shift();
      const inp = this.input;
      if (ev.type === 'mousedown') {
        inp.lastClick = this.host.now(); inp.lastEvent = inp.lastClick;
        const top = this.spriteAt(ev.x, ev.y, false);
        const ch = this.spriteAt(ev.x, ev.y, true);
        this.clickOn = ch; this.clickFrame = this.frame; this.clickMovie = this.movie;
        // editable field focus
        this.focusCh = 0;
        if (top && this.isEditable(top)) { this.focusCh = top; this.dirty = true; }
        // moveable sprites
        const mv = this.topMoveable(ev.x, ev.y) || (ev.touch ? this.nearMoveable(ev.x, ev.y, 24) : 0);
        if (mv) { const sp = this.sprites[mv]; this.drag = { ch: mv, dx: ev.x - sp.x, dy: ev.y - sp.y }; }
        this.waitClick = false;
        if (await this.run(this.sendInputEvent('mousedown', ch))) inp.latch = 0;
        // a handler may have made the clicked sprite moveable
        if (!this.drag && inp.down && this.clickOn && this.sprites[this.clickOn].moveable) { const sp = this.sprites[this.clickOn]; this.drag = { ch: this.clickOn, dx: inp.x - sp.x, dy: inp.y - sp.y }; }
      } else if (ev.type === 'mouseup') {
        inp.lastEvent = this.host.now();
        // mouseUp belongs to the sprite that took the mouseDown: if the press moved the movie to another
        // frame, a different sprite now under the pointer must not receive the release as a click.
        let ch = this.spriteAt(ev.x, ev.y, true);
        if (ch && this.clickFrame !== undefined && (this.clickFrame !== this.frame || this.clickMovie !== this.movie) && ch !== this.clickOn) ch = 0;
        await this.run(this.sendInputEvent('mouseup', ch));
      } else if (ev.type === 'keydown') {
        inp.lastKey = this.host.now(); inp.lastEvent = inp.lastKey;
        inp.key = ev.key; inp.keyCode = ev.keyCode;
        this.waitClick = false;
        const handled = await this.run(this.sendInputEvent('keydown', this.focusCh));
        if (!handled && this.focusCh) this.typeInto(this.focusCh, ev.key);
      }
      if (this.dirty) await this.render();
      if (this.pendingMovie || this.nextFrame !== null) { /* keep remaining events for the new frame */ break; }
    }
  }
  topMoveable(x, y) {
    for (let ch = NCH; ch >= 1; ch--) {
      const sp = this.sprites[ch];
      if (!sp.member || !sp.visible) continue;
      if (this.inSprite(ch, x, y)) return sp.moveable ? ch : 0;
    }
    return 0;
  }
  // Fingers are less precise than a mouse: pick up a small draggable sprite (slider knob) near the touch.
  nearMoveable(x, y, slop) {
    let best = 0, bd = Infinity;
    for (let ch = NCH; ch >= 1; ch--) {
      const sp = this.sprites[ch];
      if (!sp.member || !sp.visible || !sp.moveable) continue;
      const r = this.spriteRect(ch);
      if (r.r - r.l > 60 || r.b - r.t > 60) continue;
      const dx = Math.max(r.l - x, 0, x - r.r), dy = Math.max(r.t - y, 0, y - r.b), d = Math.hypot(dx, dy);
      if (d <= slop && d < bd) { bd = d; best = ch; }
    }
    return best;
  }
  isEditable(ch) {
    const sp = this.sprites[ch]; const m = this.movie.members.get(sp.member);
    if (!m || (m.type !== 'field' && m.type !== 'button')) return false;
    return sp.editable || !!(m.flags & 1) || !!m.editable;
  }
  typeInto(ch, key) {
    const m = this.movie.members.get(this.sprites[ch].member); if (!m) return;
    let t = m.text || '';
    if (key === '\b') t = t.slice(0, -1);
    else if (key === '\t') { this.focusNext(ch); return; }
    else if (key === '\r' || key === '\x03') { if (m.ttype === 3 || m.flags & 4) return; t += '\r'; }
    else if (key.length === 1 && key >= ' ') t += key;
    m.text = t; m.textVer = (m.textVer || 0) + 1; this.dirty = true;
  }
  focusNext(ch) {
    for (let i = 1; i <= NCH; i++) { const c = ((ch - 1 + i) % NCH) + 1; if (this.sprites[c].member && this.isEditable(c)) { this.focusCh = c; this.dirty = true; return; } }
  }

  async frameWait(holdOnly) {
    this.inWait = true; this.waitSeq = (this.waitSeq || 0) + 1;
    try { return await this.frameWait1(holdOnly); } finally { this.inWait = false; }
  }
  async frameWait1(holdOnly) {
    const host = this.host;
    const start = host.now();
    const fps = this.puppetTempo || this.tempo || 15;
    let dur = holdOnly ? 0 : 1000 / fps;
    const fd = holdOnly ? null : this.frameDelay;
    this.waitClick = false; let waitSnd = 0, waitVid = 0;
    if (fd) {
      if (fd === 128) this.waitClick = true;
      else if (fd === 135) waitSnd = 1;
      else if (fd === 134) waitSnd = 2;
      else if (fd >= 196) dur = (256 - fd) * 1000;
      else if (fd > 135) waitVid = fd - 135;
      else if (fd > 120) waitVid = fd - 120;
    }
    let idleScript = null;
    for (const s of this.movie.movieScripts) if (s.handlers.has('idle')) { idleScript = s; break; }
    const fsx = this.frameScript(); if (fsx && fsx.handlers.has('idle')) idleScript = fsx;
    let first = true;
    for (;;) {
      if (!this.running) return;
      if (this.events.length) await this.processEvents();
      if (this.pendingMovie || this.nextFrame !== null) return;
      if (idleScript && !first) { await this.run(this.callScript(idleScript, 'idle', [])); if (this.pendingMovie || this.nextFrame !== null) return; }
      first = false;
      if (this.dirty) await this.render();
      const now = host.now();
      let done;
      if (this.paused) done = false;
      else if (this.waitClick) done = false;
      else if (waitSnd) done = !host.audio.busy(waitSnd) && now - start > 100;
      else if (waitVid) done = this.videoDone(waitVid) && now - start > 100;
      else done = now - start >= dur;
      if (this.delayUntil && now < this.delayUntil) done = false;
      if (fd === 128 && !this.waitClick && !this.paused) done = true;
      if (done) return;
      if (host.headlessIdle && host.headlessIdle(this, { paused: this.paused, waitClick: this.waitClick, waitSnd, waitVid })) return;
      await host.wait('poll', this.paused || this.waitClick ? 50 : (waitSnd || waitVid) ? 16 : Math.max(0, Math.min(16, dur - (now - start))));
    }
  }
  videoDone(ch) {
    const sp = this.sprites[ch]; const m = this.movie.members.get(sp.member);
    if (!m || m.type !== 'digitalvideo') return true;
    const v = this.host.video.state(this, ch);
    return !v || v.ended || (v.duration > 0 && v.time >= v.duration - 0.05);
  }

  // ---------- refs / members
  memberNum(id) {
    if (typeof id === 'string') {
      const n = this.movie.byName.get(id.toLowerCase());
      if (n !== undefined) return n;
      const num = V.asNumeric(id);
      if (num !== null && id.trim() !== '') return V.toInt(num);
      return -1;
    }
    if (id instanceof Ref) return id.id;
    return V.toInt(id);
  }
  makeRef(type, id) {
    if (type === 'sprite') return new Ref('sprite', V.toInt(id));
    if (type === 'member' || type === 'field') {
      const n = this.memberNum(id);
      const r = new Ref('member', n);
      if (n < 0) r.name = V.toStr(id);
      return r;
    }
    if (type === 'sound') return new Ref('sound', V.toInt(id));
    return new Ref(type, typeof id === 'string' ? id.toLowerCase() : id);
  }
  member(refOrNum) {
    const n = refOrNum instanceof Ref ? refOrNum.id : refOrNum;
    return this.movie.members.get(n);
  }
  getFieldText(ref) {
    const m = this.member(ref);
    if (!m) { if (ref.name !== undefined) this.interp.warn(`field not found: "${ref.name}" in ${this.movie.name}`); return ''; }
    return m.text || '';
  }
  setFieldText(ref, s) {
    const m = this.member(ref);
    if (!m) { this.interp.warn(`field not found for put: "${ref.name !== undefined ? ref.name : ref.id}" in ${this.movie.name}`); return; }
    if (m.text !== s) { m.text = s; m.textVer = (m.textVer || 0) + 1; this.dirty = true; }
  }

  // ---------- properties
  getThe(p) {
    if (VOLATILE.has(p)) this.volatile = true;
    const inp = this.input, host = this.host;
    switch (p) {
      case 'frame': return this.nextFrame !== null && !this.pendingMovie ? this.nextFrame : this.frame; // `go` moves the playback head at once
      case 'mousedown':
        // latch very short clicks so scripts that poll "the mouseDown" still see them
        if (inp.down) { inp.latch = 0; return 1; } // seen while held: nothing left to latch
        if (inp.latch && this.host.now() - inp.latch < 1200) { inp.latch = 0; return 1; }
        return 0;
      case 'stilldown': return inp.down ? 1 : 0;
      case 'mouseup': return inp.down ? 0 : 1;
      case 'mouseh': return inp.x;
      case 'mousev': return inp.y;
      case 'mouseloc': return new Pt(inp.x, inp.y);
      case 'clickon': return this.clickOn;
      case 'clickloc': return new Pt(inp.x, inp.y);
      case 'rollover': return this.spriteAt(inp.x, inp.y, false);
      case 'mousecast': case 'mousemember': { const ch = this.spriteAt(inp.x, inp.y, false); return ch ? this.sprites[ch].member : -1; }
      case 'doubleclick': return inp.dbl ? 1 : 0;
      case 'key': return inp.key;
      case 'keycode': return inp.keyCode;
      case 'shiftdown': return inp.shift ? 1 : 0;
      case 'controldown': case 'commanddown': return inp.ctrl ? 1 : 0;
      case 'optiondown': return inp.alt ? 1 : 0;
      case 'timer': return Math.floor((host.now() - this.timerStart) * 60 / 1000);
      case 'ticks': return Math.floor((host.now() - this.t0) * 60 / 1000) + 1000;
      case 'lastclick': return Math.floor((host.now() - inp.lastClick) * 60 / 1000);
      case 'lastkey': return Math.floor((host.now() - inp.lastKey) * 60 / 1000);
      case 'lastevent': return Math.floor((host.now() - inp.lastEvent) * 60 / 1000);
      case 'lastroll': return Math.floor((host.now() - inp.lastRoll) * 60 / 1000);
      case 'machinetype': return 256;
      case 'platform': return 'Windows,32';
      case 'moviepath': case 'pathname': return 'D:\\ES_DIR\\';
      case 'applicationpath': return 'D:\\';
      case 'moviename': case 'movie': return this.movie.name + '.DIR';
      case 'soundlevel': return this.soundLevel;
      case 'soundenabled': return this.soundEnabled ? 1 : 0;
      case 'itemdelimiter': return this.itemDelimiter;
      case 'floatprecision': return V.state.floatPrecision;
      case 'framelabel': return this.frameLabel();
      case 'framescript': { const fr = this.movie.score[this.frame - 1]; return fr && fr.m.script ? fr.m.script : 0; }
      case 'frametempo': return this.tempo;
      case 'lastframe': return this.movie.score.length;
      case 'labellist': return this.movie.labels.map(l => l.name).join('\r') + '\r';
      case 'result': return this.interp.result;
      case 'stageleft': case 'stagetop': return 0;
      case 'stageright': return this.movie.stage.w;
      case 'stagebottom': return this.movie.stage.h;
      case 'colordepth': return 8;
      case 'colorqd': return 1;
      case 'memorysize': case 'freebytes': case 'freeblock': return 64 * 1024 * 1024;
      case 'maxinteger': return 2147483647;
      case 'pausestate': return this.paused ? 1 : 0;
      case 'selstart': case 'selend': return 0;
      case 'selection': return '';
      case 'date': case 'short': { const d = host.date(); return `${d.getMonth() + 1}/${d.getDate()}/${String(d.getFullYear()).slice(2)}`; }
      case 'time': { const d = host.date(); let h = d.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${String(d.getMinutes()).padStart(2, '0')} ${ap}`; }
      case 'number': return 0;
      case 'mousedownscript': case 'mouseupscript': case 'keydownscript': case 'keyupscript': case 'timeoutscript': return this.primary[p];
      case 'quicktimepresent': return 1;
      case 'cliptext': return '';
      case 'randomseed': return this.props.randomseed;
      case 'windowlist': return new LList([]);
      case 'actorlist': return (this.actorList ||= new LList([]));
      case 'movieframe': return this.frame;
      case 'paramcount': return 0;
    }
    if (p in this.props) return this.props[p];
    this.interp.warn(`unknown property 'the ${p}' (${this.where()})`);
    return 0;
  }
  setThe(p, v) {
    switch (p) {
      case 'soundlevel': this.soundLevel = Math.max(0, Math.min(7, V.toInt(v))); this.applyVolumes(); return;
      case 'soundenabled': this.soundEnabled = V.truthy(v); this.applyVolumes(); return;
      case 'itemdelimiter': this.itemDelimiter = V.toStr(v).slice(0, 1) || ','; return;
      case 'floatprecision': V.state.floatPrecision = Math.max(-19, Math.min(19, V.toInt(v))); return;
      case 'mousedownscript': case 'mouseupscript': case 'keydownscript': case 'keyupscript': case 'timeoutscript': this.primary[p] = V.toStr(v); return;
      case 'randomseed': this.props.randomseed = V.toInt(v); return;
      case 'stagecolor': this.props.stagecolor = V.toInt(v); this.stageColorOverride = V.toInt(v); this.dirty = true; return;
      case 'actorlist': this.actorList = v; return;
    }
    if (p in this.props) { this.props[p] = v; return; }
    this.interp.warn(`cannot set 'the ${p}' (${this.where()})`);
  }
  applyVolumes() { for (let i = 1; i <= 4; i++) this.host.audio.setVolume(i, this.chanVolume(i)); this.host.video.setVolumeAll(this); }

  getProp(obj, p) {
    if (obj instanceof Ref) {
      if (obj.type === 'sprite') return this.getSpriteProp(obj.id, p);
      if (obj.type === 'member') return this.getMemberProp(obj, p);
      if (obj.type === 'sound') {
        if (p === 'volume') return this.sndState[obj.id] ? this.sndState[obj.id].vol : 0;
      }
    }
    if (obj instanceof Rc) {
      switch (p) { case 'left': return obj.l; case 'top': return obj.t; case 'right': return obj.r; case 'bottom': return obj.b; case 'width': return V.arith('-', obj.r, obj.l); case 'height': return V.arith('-', obj.b, obj.t); }
    }
    if (obj instanceof Pt) { if (p === 'loch') return obj.x; if (p === 'locv') return obj.y; }
    if (obj instanceof LList || obj instanceof PList) { if (p === 'count' || p === 'number') return obj instanceof LList ? obj.items.length : obj.keys.length; }
    if (typeof obj === 'string') {
      if (p === 'length') return obj.length;
      if (p === 'number') return this.memberNum(obj);
      // "the text of fieldValue" etc: treat string as a member name
      const n = this.memberNum(obj);
      if (n > 0 && this.movie.members.has(n)) return this.getMemberProp(new Ref('member', n), p);
    }
    if (typeof obj === 'number' && this.movie.members.has(obj)) return this.getMemberProp(new Ref('member', obj), p);
    this.interp.warn(`unknown property '${p}' of ${V.repr(obj)} (${this.where()})`);
    return 0;
  }
  setProp(obj, p, v) {
    if (obj instanceof Ref) {
      if (obj.type === 'sprite') return this.setSpriteProp(obj.id, p, v);
      if (obj.type === 'member') return this.setMemberProp(obj, p, v);
      if (obj.type === 'sound' && p === 'volume') {
        const st = this.sndState[obj.id]; if (st) { st.vol = Math.max(0, Math.min(255, V.toInt(v))); this.host.audio.setVolume(obj.id, this.chanVolume(obj.id)); }
        return;
      }
    }
    if (typeof obj === 'string' || typeof obj === 'number') {
      const n = this.memberNum(obj);
      if (n > 0 && this.movie.members.has(n)) return this.setMemberProp(new Ref('member', n), p, v);
    }
    this.interp.warn(`cannot set '${p}' of ${V.repr(obj)} (${this.where()})`);
  }

  getSpriteProp(ch, p) {
    const sp = this.sprites[ch];
    if (!sp) { this.interp.warn(`bad sprite ${ch}`); return 0; }
    switch (p) {
      case 'castnum': case 'membernum': return sp.member;
      case 'member': return new Ref('member', sp.member);
      case 'loch': return sp.x;
      case 'locv': return sp.y;
      case 'loc': return new Pt(sp.x, sp.y);
      case 'rect': return this.spriteRect(ch);
      case 'left': return this.spriteRect(ch).l;
      case 'top': return this.spriteRect(ch).t;
      case 'right': return this.spriteRect(ch).r;
      case 'bottom': return this.spriteRect(ch).b;
      case 'width': return sp.w;
      case 'height': return sp.h;
      case 'visible': return sp.visible ? 1 : 0;
      case 'puppet': return sp.puppet ? 1 : 0;
      case 'ink': return sp.ink;
      case 'blend': return sp.ink === 32 || sp.blend ? Math.round((255 - sp.blend) * 100 / 255) : 100;
      case 'forecolor': return sp.fore;
      case 'backcolor': return sp.back;
      case 'cursor': return sp.cursor;
      case 'constraint': return sp.constraint;
      case 'moveablesprite': return sp.moveable ? 1 : 0;
      case 'editabletext': case 'editable': return sp.editable ? 1 : 0;
      case 'stretch': return sp.stretch ? 1 : 0;
      case 'trails': return sp.inkFlags & 0x40 ? 1 : 0;
      case 'scriptnum': return sp.script;
      case 'linesize': return sp.thick;
      case 'type': return sp.member ? 16 : 0;
      case 'movierate': { this.volatile = true; const v = this.host.video.state(this, ch); return v ? v.rate : sp.rate; }
      case 'movietime': { this.volatile = true; const v = this.host.video.state(this, ch); return v ? (v.ticks !== undefined ? v.ticks : Math.round(v.time * 60)) : 0; }
      case 'volume': return sp.volume;
      case 'starttime': return 0;
      case 'stoptime': { const v = this.host.video.state(this, ch); return v ? Math.round(v.duration * 60) : 0; }
    }
    this.interp.warn(`unknown sprite property '${p}' (${this.where()})`);
    return 0;
  }
  setSpriteProp(ch, p, v) {
    const sp = this.sprites[ch];
    if (!sp) { this.interp.warn(`bad sprite ${ch}`); return; }
    switch (p) {
      case 'castnum': case 'membernum': case 'member': {
        const n = v instanceof Ref ? v.id : this.memberNum(v);
        if (n !== sp.member) {
          sp.member = n;
          const m = this.movie.members.get(n);
          if (m && !sp.stretch && m.w !== undefined && (m.type === 'bitmap' || m.type === 'richtext' || m.type === 'digitalvideo')) { sp.w = m.w; sp.h = m.h; }
          this.dirty = true;
        }
        return;
      }
      case 'loch': this.setLoc(ch, V.toInt(v), sp.y); return;
      case 'locv': this.setLoc(ch, sp.x, V.toInt(v)); return;
      case 'loc': if (v instanceof Pt) this.setLoc(ch, V.toInt(v.x), V.toInt(v.y)); else if (v instanceof LList) this.setLoc(ch, V.toInt(v.items[0]), V.toInt(v.items[1])); return;
      case 'rect': if (v instanceof Rc) { this.setRect(ch, V.toInt(v.l), V.toInt(v.t), V.toInt(v.r), V.toInt(v.b)); } return;
      case 'width': sp.w = V.toInt(v); sp.stretch = true; this.dirty = true; return;
      case 'height': sp.h = V.toInt(v); sp.stretch = true; this.dirty = true; return;
      case 'visible': { const b = V.truthy(v); if (b !== sp.visible) { sp.visible = b; this.dirty = true; } return; }
      case 'puppet': this.setPuppet(ch, V.truthy(v)); return;
      case 'ink': sp.ink = V.toInt(v); this.dirty = true; return;
      case 'blend': sp.blend = 255 - Math.round(V.toInt(v) * 255 / 100); this.dirty = true; return;
      case 'forecolor': sp.fore = V.toInt(v) & 255; this.dirty = true; return;
      case 'backcolor': sp.back = V.toInt(v) & 255; this.dirty = true; return;
      case 'cursor': sp.cursor = v instanceof LList ? v : V.toInt(v); return;
      case 'constraint': sp.constraint = V.toInt(v); return;
      case 'moveablesprite': sp.moveable = V.truthy(v); return;
      case 'editabletext': case 'editable': sp.editable = V.truthy(v); return;
      case 'stretch': sp.stretch = V.truthy(v); return;
      case 'trails': sp.inkFlags = V.truthy(v) ? sp.inkFlags | 0x40 : sp.inkFlags & ~0x40; return;
      case 'scriptnum': sp.script = V.toInt(v); return;
      case 'linesize': sp.thick = V.toInt(v); this.dirty = true; return;
      case 'movierate': sp.rate = V.toJS(v); this.host.video.setRate(this, ch, sp.rate); return;
      case 'movietime': this.host.video.setTime(this, ch, V.toJS(v) / 60); return;
      case 'volume': sp.volume = Math.max(0, Math.min(255, V.toInt(v))); this.host.video.setVolume(this, ch); return;
      case 'starttime': case 'stoptime': return;
    }
    this.interp.warn(`cannot set sprite property '${p}' (${this.where()})`);
  }
  setRect(ch, l, t, r, b) {
    const sp = this.sprites[ch]; const m = this.movie.members.get(sp.member);
    sp.w = r - l; sp.h = b - t; sp.stretch = true;
    if (m && m.type === 'bitmap') {
      const sx = m.w ? sp.w / m.w : 1, sy = m.h ? sp.h / m.h : 1;
      sp.x = l + Math.round((m.regx || 0) * sx); sp.y = t + Math.round((m.regy || 0) * sy);
    } else { sp.x = l; sp.y = t; }
    this.dirty = true;
  }
  setPuppet(ch, on) {
    const sp = this.sprites[ch]; if (!sp) return;
    if (sp.puppet && !on) sp.sig = null; // force reload from score at next frame
    sp.puppet = on;
  }

  getMemberProp(ref, p) {
    const m = this.member(ref);
    if (p === 'number') return m ? m.num : -1;
    if (!m) { this.interp.warn(`member not found: ${ref.name !== undefined ? '"' + ref.name + '"' : ref.id} for '${p}' (${this.where()})`); return p === 'text' || p === 'name' ? '' : 0; }
    switch (p) {
      case 'name': return m.name || '';
      case 'text': return m.text || '';
      case 'picture': return new Picture({ img: m.img, canvas: m.canvas, w: m.w, h: m.h, regx: m.regx, regy: m.regy, bpp: m.bpp });
      case 'width': return m.w || 0;
      case 'height': return m.h || 0;
      case 'rect': return new Rc(0, 0, m.w || 0, m.h || 0);
      case 'regpoint': return new Pt(m.regx || 0, m.regy || 0);
      case 'casttype': case 'type': return new Sym(m.type === 'richtext' ? 'richtext' : m.type === 'digitalvideo' ? 'digitalvideo' : m.type);
      case 'duration': { const d = this.host.video.memberDuration(this, m); return Math.round(d * 60); }
      case 'forecolor': return m.forecolor ?? 255;
      case 'backcolor': return m.backcolor ?? 0;
      case 'hilite': return m.hilite ? 1 : 0;
      case 'loop': return m.type === 'sound' ? (m.loop ? 1 : 0) : (m.vflags & 0x10 ? 1 : 0);
      case 'editable': return m.flags & 1 || m.editable ? 1 : 0;
      case 'scrolltop': return m.scrollTop || 0;
      case 'textfont': case 'font': return m.fontOverride || 'Arial';
      case 'textsize': case 'fontsize': return m.sizeOverride || (m.runs && m.runs[0] ? m.runs[0].size : 12);
      case 'textstyle': case 'fontstyle': return 'plain';
      case 'textalign': case 'alignment': return m.align === 1 ? 'center' : m.align === -1 ? 'right' : 'left';
      case 'textheight': case 'lineheight': return m.runs && m.runs[0] ? m.runs[0].lh : 16;
      case 'linecount': return V.chunkCount('line', m.text || '', ',');
      case 'pagesize': case 'pageheight': return m.h || 0;
      case 'filename': return m.file || '';
      case 'scripttext': return m.script || '';
      case 'size': return 1024;
      case 'loaded': return 1;
      case 'sound': return 1;
      case 'video': return 1;
      case 'controller': return m.vflags & 0x40 ? 1 : 0;
      case 'palette': return 0;
      case 'depth': return m.bpp || 8;
      case 'purgepriority': return 3;
      case 'modified': return 0;
      case 'castlibnum': return 1;
      case 'framerate': return 0;
    }
    // `the charToNum of field "x"` style: a function applied to the member's text
    if (['chartonum', 'length', 'value', 'integer', 'float', 'string'].includes(p) && this.builtins[p]) return this.builtins[p]([m.text || '']);
    this.interp.warn(`unknown member property '${p}' (${this.where()})`);
    return 0;
  }
  setMemberProp(ref, p, v) {
    const m = this.member(ref);
    if (!m) { this.interp.warn(`member not found: ${ref.name !== undefined ? '"' + ref.name + '"' : ref.id} for set '${p}' (${this.where()})`); return; }
    switch (p) {
      case 'text': this.setFieldText(ref, V.toStr(v)); return;
      case 'name': m.name = V.toStr(v); this.movie.byName.set(m.name.toLowerCase(), m.num); return;
      case 'picture':
        if (v instanceof Picture) {
          const s = v.src; m.img = s.img; m.canvas = s.canvas; m.w = s.w; m.h = s.h; m.regx = s.regx; m.regy = s.regy; m.bpp = s.bpp;
          m.picVer = (m.picVer || 0) + 1; this.dirty = true;
        }
        return;
      case 'regpoint': if (v instanceof Pt) { m.regx = V.toInt(v.x); m.regy = V.toInt(v.y); this.dirty = true; } return;
      case 'forecolor': m.forecolor = V.toInt(v) & 255; m.textVer = (m.textVer || 0) + 1; this.dirty = true; return;
      case 'backcolor': m.backcolor = V.toInt(v) & 255; m.textVer = (m.textVer || 0) + 1; this.dirty = true; return;
      case 'hilite': m.hilite = V.truthy(v); this.dirty = true; return;
      case 'editable': m.editable = V.truthy(v); return;
      case 'scrolltop': m.scrollTop = Math.max(0, V.toInt(v)); this.dirty = true; return;
      case 'textfont': case 'font': m.fontOverride = V.toStr(v); this.dirty = true; return;
      case 'textsize': case 'fontsize': m.sizeOverride = V.toInt(v); this.dirty = true; return;
      case 'textstyle': case 'fontstyle': m.styleOverride = V.toStr(v); this.dirty = true; return;
      case 'textalign': case 'alignment': { const s = V.toStr(v).toLowerCase(); m.align = s === 'center' ? 1 : s === 'right' ? -1 : 0; this.dirty = true; return; }
      case 'loop': if (m.type === 'sound') m.loop = V.truthy(v); else m.vflags = V.truthy(v) ? m.vflags | 0x10 : m.vflags & ~0x10; return;
      case 'sound': case 'video': case 'controller': case 'purgepriority': case 'palette': case 'filename': case 'scripttext': case 'textheight': case 'lineheight': case 'framerate': case 'crop': case 'center': case 'directtostage': case 'pausedatstart': case 'preload': return;
    }
    this.interp.warn(`cannot set member property '${p}' (${this.where()})`);
  }
}

export function parseTrans(spec) {
  const b = []; for (let i = 0; i < spec.length; i += 2) b.push(parseInt(spec.substr(i, 2), 16));
  return { chunk: b[1], type: b[2], flags: b[3], dur: (b[4] << 8) | b[5] };
}
