// Lingo built-in commands and functions. Each is called with (args, frame) and `this` = Player.
import * as V from './values.js';
const { LFloat, Sym, LList, PList, Pt, Rc, Ref } = V;

class FileObj { constructor() { this.path = null; this.pos = 0; this.status = 0; this.mode = 0; this.isXtra = true; } }
const normPath = p => String(p).replace(/\//g, '\\').replace(/:/g, m => m).toLowerCase().trim();

export function makeBuiltins(rt) {
  const I = V.toInt, S = V.toStr, N = V.toJS;
  const fl = x => new LFloat(x);
  const store = () => rt.host.storage;
  const fkey = p => 'file:' + normPath(p);
  const dkey = p => 'dir:' + normPath(p).replace(/[\\:]+$/, '');
  const numResult = (v, f) => { const n = V.asNumeric(v); return n instanceof LFloat ? fl(f(n.v)) : f(n === null ? 0 : n); };

  const B = {
    // ---- stage / score
    *updatestage() { yield* rt.updateStageGen(); },
    puppetsprite(a) { rt.setPuppet(I(a[0]), a.length < 2 ? true : V.truthy(a[1])); },
    puppetsound(a) {
      let ch = 1, what = a[0];
      if (a.length >= 2) { ch = I(a[0]); what = a[1]; }
      const st = rt.sndState[ch]; if (!st) return;
      if (what === 0 || what === undefined || (typeof what === 'string' && what === '') || (typeof what === 'number' && what <= 0)) {
        st.puppet = false; rt.host.audio.stop(ch);
        if (st.score) { /* score sound resumes only when the score cell changes */ }
        return;
      }
      st.puppet = true;
      let n = what instanceof Ref ? what.id : rt.memberNum(what);
      // a name can be shared with a picture (BIOMED has a bitmap and a sound both called "cut"): take the sound
      if (typeof what === 'string' && !(rt.movie.members.get(n) && rt.movie.members.get(n).type === 'sound')) {
        const k = what.toLowerCase();
        for (const num of rt.movie.nums) { const m = rt.movie.members.get(num); if (m.type === 'sound' && m.name && m.name.toLowerCase() === k) { n = num; break; } }
      }
      if (n < 0 || !rt.movie.members.get(n)) { rt.interp.warn(`puppetSound: member not found ${V.repr(what)} in ${rt.movie.name}`); rt.host.audio.stop(ch); return; }
      rt.playSoundMember(ch, n);
    },
    puppettempo(a) { rt.puppetTempo = Math.max(0, Math.min(120, I(a[0]))); },
    puppettransition(a) {
      const n = a[0] instanceof Ref ? a[0].id : I(a[0]);
      if (a[0] instanceof Ref) { const m = rt.movie.members.get(n); if (m && m.spec) { const b = m.spec; rt.pendingTrans = { type: parseInt(b.substr(4, 2), 16), chunk: parseInt(b.substr(2, 2), 16), dur: parseInt(b.substr(8, 4), 16) }; } return; }
      rt.pendingTrans = { type: n, dur: a.length > 1 ? I(a[1]) * 250 : 500, chunk: a.length > 2 ? I(a[2]) : 4 };
    },
    puppetpalette() {},
    nothing() {},
    pause() { rt.paused = true; },
    continue() { rt.paused = false; },
    delay(a) { rt.delayUntil = rt.host.now() + I(a[0]) * 1000 / 60; },
    starttimer() { rt.timerStart = rt.host.now(); },
    dontpassevent() { rt.dontPass = true; },
    stopevent() { rt.dontPass = true; },
    quit() { rt.host.quit(rt); },
    halt() { rt.host.quit(rt); },
    restart() { rt.host.quit(rt); },
    shutdown() { rt.host.quit(rt); },
    alert(a) { rt.host.alert(S(a[0])); },
    beep() { },
    cursor(a) { rt.globalCursor = a[0] instanceof LList ? a[0] : I(a[0]); rt.host.setCursor && rt.host.setCursor(rt); },
    preload() { return 0; }, preloadmember() { return 0; }, preloadcast() { return 0; }, preloadmovie() { return 0; },
    unload() {}, unloadmember() {}, unloadcast() {}, unloadmovie() {},
    ramneeded() { return 0; },
    clearglobals() { rt.interp.globals.clear(); },
    showglobals() {}, showlocals() {}, showxlib() {}, showresfile() {},
    openxlib() {}, closexlib() {}, openresfile() {}, closeresfile() {},
    installmenu() {},
    zoombox() {},
    spritebox(a) { rt.setRect(I(a[0]), I(a[1]), I(a[2]), I(a[3]), I(a[4])); },
    hilite() {},
    setcallback() {},
    mci() {},
    open() {},
    printframe() {},
    savemovie() {},
    pasteclipboardinto() {},
    importfileinto() {},
    move() {}, erase() {},
    finishidleload() {}, idleloaddone() { return 1; },
    updateframe() {}, beginrecording() {}, endrecording() {},
    tell() {},

    // ---- sound
    sound_playfile(a) {
      const ch = I(a[0]); const f = S(a[1]).replace(/^.*[\\/:]/, '').replace(/\.[a-z0-9]+$/i, '').toUpperCase();
      if (rt.sndState[ch]) rt.sndState[ch].puppet = true;
      rt.host.audio.play(ch, 'video/' + f + '.m4a', { loop: false, volume: rt.chanVolume(ch), dur: 5 });
    },
    sound_stop(a) { rt.host.audio.stop(I(a[0])); },
    sound_close(a) { rt.host.audio.stop(I(a[0])); },
    sound_fadeout(a) { rt.host.audio.fade(I(a[0]), 0, (a.length > 1 ? I(a[1]) : 60) * 1000 / 60); },
    sound_fadein(a) { rt.host.audio.fade(I(a[0]), rt.chanVolume(I(a[0])), (a.length > 1 ? I(a[1]) : 60) * 1000 / 60); },
    soundbusy(a) { rt.volatile = true; return rt.host.audio.busy(I(a[0])) ? 1 : 0; },

    // ---- input
    rollover(a) {
      rt.volatile = true;
      if (!a.length) return rt.spriteAt(rt.input.x, rt.input.y, false);
      const ch = I(a[0]);
      if (ch < 1 || ch >= rt.sprites.length) return 0;
      return rt.inSprite(ch, rt.input.x, rt.input.y) ? 1 : 0;
    },
    mousedown() { return rt.getThe('mousedown'); },
    stilldown() { rt.volatile = true; return rt.input.down ? 1 : 0; },

    // ---- navigation helpers
    marker(a) { return rt.marker(I(a[0])); },
    label(a) { const f = rt.resolveFrame(S(a[0])); return f || 0; },
    framelabel() { return rt.frameLabel(); },

    // ---- digital video
    trackstoptime(a) { const ch = a[0] instanceof Ref ? a[0].id : I(a[0]); const v = rt.host.video.state(rt, ch); return v ? (v.durTicks !== undefined ? v.durTicks : Math.round(v.duration * 60)) : 0; },
    trackstarttime() { return 0; },
    trackcount() { return 2; },
    tracktype(a) { return new Sym(I(a[1]) === 1 ? 'video' : 'sound'); },
    tracknextkeytime(a) { return 0; }, trackpreviouskeytime() { return 0; },
    tracknextsampletime() { return 0; }, trackprevioussampletime() { return 0; },
    trackenabled() { return 1; }, settrackenabled() {},

    // ---- lists
    list(a) { return new LList(a.slice()); },
    count(a) { const l = a[0]; return l instanceof LList ? l.items.length : l instanceof PList ? l.keys.length : 0; },
    getat(a) {
      const l = a[0], i = I(a[1]);
      if (l instanceof LList) return l.items[i - 1];
      if (l instanceof PList) return l.vals[i - 1];
      if (l instanceof Pt) return i === 1 ? l.x : l.y;
      if (l instanceof Rc) return [l.l, l.t, l.r, l.b][i - 1];
      return undefined;
    },
    setat(a) { const l = a[0], i = I(a[1]); if (l instanceof LList) { while (l.items.length < i - 1) l.items.push(0); l.items[i - 1] = a[2]; } else if (l instanceof PList) l.vals[i - 1] = a[2]; },
    add(a) { if (a[0] instanceof LList) a[0].items.push(a[1]); },
    append(a) { if (a[0] instanceof LList) a[0].items.push(a[1]); },
    addat(a) { if (a[0] instanceof LList) { const i = I(a[1]); while (a[0].items.length < i - 1) a[0].items.push(0); a[0].items.splice(i - 1, 0, a[2]); } },
    deleteat(a) { if (a[0] instanceof LList) a[0].items.splice(I(a[1]) - 1, 1); else if (a[0] instanceof PList) { a[0].keys.splice(I(a[1]) - 1, 1); a[0].vals.splice(I(a[1]) - 1, 1); } },
    deleteone(a) { if (a[0] instanceof LList) { const i = a[0].items.findIndex(x => V.equals(x, a[1])); if (i >= 0) a[0].items.splice(i, 1); } },
    getone(a) { const l = a[0]; if (l instanceof LList) return l.items.findIndex(x => V.equals(x, a[1])) + 1; if (l instanceof PList) { const i = l.vals.findIndex(x => V.equals(x, a[1])); return i >= 0 ? l.keys[i] : 0; } return 0; },
    getpos(a) { const l = a[0]; if (l instanceof LList) return l.items.findIndex(x => V.equals(x, a[1])) + 1; if (l instanceof PList) return l.vals.findIndex(x => V.equals(x, a[1])) + 1; return 0; },
    findpos(a) { const l = a[0]; if (l instanceof PList) return l.keys.findIndex(x => V.equals(x, a[1])) + 1; if (l instanceof LList) return l.items.findIndex(x => V.equals(x, a[1])) + 1; return 0; },
    findposnear(a) { return B.findpos(a); },
    getlast(a) { const l = a[0]; return l instanceof LList ? l.items[l.items.length - 1] : l instanceof PList ? l.vals[l.vals.length - 1] : undefined; },
    sort(a) { if (a[0] instanceof LList) a[0].items.sort((x, y) => V.compare(x, y)); },
    duplicate(a) { const l = a[0]; if (l instanceof LList) return new LList(l.items.slice()); if (l instanceof PList) return new PList(l.keys.slice(), l.vals.slice()); return l; },
    addprop(a) { if (a[0] instanceof PList) { a[0].keys.push(a[1]); a[0].vals.push(a[2]); } },
    setprop(a) { if (a[0] instanceof PList) { const i = a[0].keys.findIndex(x => V.equals(x, a[1])); if (i >= 0) a[0].vals[i] = a[2]; } },
    setaprop(a) { if (a[0] instanceof PList) { const i = a[0].keys.findIndex(x => V.equals(x, a[1])); if (i >= 0) a[0].vals[i] = a[2]; else { a[0].keys.push(a[1]); a[0].vals.push(a[2]); } } },
    getprop(a) { if (a[0] instanceof PList) { const i = a[0].keys.findIndex(x => V.equals(x, a[1])); return i >= 0 ? a[0].vals[i] : undefined; } return undefined; },
    getaprop(a) { return B.getprop(a); },
    getpropat(a) { return a[0] instanceof PList ? a[0].keys[I(a[1]) - 1] : undefined; },
    deleteprop(a) { if (a[0] instanceof PList) { const i = a[0].keys.findIndex(x => V.equals(x, a[1])); if (i >= 0) { a[0].keys.splice(i, 1); a[0].vals.splice(i, 1); } } },
    max(a) { const xs = a.length === 1 && a[0] instanceof LList ? a[0].items : a; if (!xs.length) return 0; let m = xs[0]; for (const x of xs) if (V.compare(x, m) > 0) m = x; return m; },
    min(a) { const xs = a.length === 1 && a[0] instanceof LList ? a[0].items : a; if (!xs.length) return 0; let m = xs[0]; for (const x of xs) if (V.compare(x, m) < 0) m = x; return m; },
    listp(a) { return a[0] instanceof LList || a[0] instanceof PList || a[0] instanceof Pt || a[0] instanceof Rc ? 1 : 0; },

    // ---- strings / numbers
    numtochar(a) { const c = I(a[0]); return c === 0 ? '' : String.fromCharCode(c < 128 ? c : macToUni(c)); },
    chartonum(a) { const s = S(a[0]); if (!s.length) return 0; const c = s.charCodeAt(0); return c < 128 ? c : uniToMac(c); },
    string(a) { return S(a[0]); },
    length(a) { return S(a[0]).length; },
    chars(a) { const s = S(a[0]); const x = I(a[1]), y = I(a[2]); return s.slice(Math.max(0, x - 1), y); },
    offset(a) { if (a[0] instanceof Rc) return new Rc(V.arith('+', a[0].l, a[1]), V.arith('+', a[0].t, a[2]), V.arith('+', a[0].r, a[1]), V.arith('+', a[0].b, a[2])); return S(a[1]).toLowerCase().indexOf(S(a[0]).toLowerCase()) + 1; },
    integer(a) {
      const v = a[0];
      if (typeof v === 'string') { const n = V.asNumeric(v); if (n === null) return undefined; return n instanceof LFloat ? V.lround(n.v) : n; }
      return I(v);
    },
    float(a) { const v = a[0]; if (typeof v === 'string') { const n = V.asNumeric(v); if (n === null) return v; return fl(N(n)); } return fl(N(v)); },
    value(a) {
      const v = a[0]; if (typeof v !== 'string') return v;
      const n = V.asNumeric(v); if (n !== null) return n;
      const t = v.trim();
      if (/^".*"$/.test(t)) return t.slice(1, -1);
      if (rt.interp.globals.has(t.toLowerCase())) return rt.interp.globals.get(t.toLowerCase());
      return undefined;
    },
    abs(a) { return numResult(a[0], Math.abs); },
    sqrt(a) { const n = V.asNumeric(a[0]); return n instanceof LFloat ? fl(Math.sqrt(n.v)) : V.lround(Math.sqrt(n || 0)); },
    sin(a) { return fl(Math.sin(N(a[0]))); }, cos(a) { return fl(Math.cos(N(a[0]))); }, tan(a) { return fl(Math.tan(N(a[0]))); },
    atan(a) { return fl(Math.atan(N(a[0]))); }, exp(a) { return fl(Math.exp(N(a[0]))); }, log(a) { return fl(Math.log(N(a[0]))); },
    power(a) { return fl(Math.pow(N(a[0]), N(a[1]))); },
    random(a) { const n = I(a[0]); return n < 1 ? 1 : 1 + Math.floor(rt.host.random() * n); },
    bitand(a) { return I(a[0]) & I(a[1]); }, bitor(a) { return I(a[0]) | I(a[1]); }, bitxor(a) { return I(a[0]) ^ I(a[1]); }, bitnot(a) { return ~I(a[0]); },
    voidp(a) { return a[0] === undefined || a[0] === null ? 1 : 0; },
    objectp(a) { const v = a[0]; return v instanceof FileObj || v instanceof LList || v instanceof PList || (v instanceof Ref) ? 1 : 0; },
    stringp(a) { return typeof a[0] === 'string' ? 1 : 0; },
    integerp(a) { return typeof a[0] === 'number' ? 1 : 0; },
    floatp(a) { return a[0] instanceof LFloat ? 1 : 0; },
    symbolp(a) { return a[0] instanceof Sym ? 1 : 0; },
    symbol(a) { return new Sym(S(a[0]).toLowerCase()); },
    ilk(a) {
      const v = a[0]; let t;
      if (typeof v === 'number') t = 'integer'; else if (v instanceof LFloat) t = 'float'; else if (typeof v === 'string') t = 'string';
      else if (v instanceof Sym) t = 'symbol'; else if (v instanceof LList) t = 'list'; else if (v instanceof PList) t = 'proplist';
      else if (v instanceof Pt) t = 'point'; else if (v instanceof Rc) t = 'rect'; else if (v === undefined) t = 'void'; else t = 'object';
      if (a.length > 1) return a[1] instanceof Sym && (a[1].n === t || (a[1].n === 'number' && (t === 'integer' || t === 'float')) || (a[1].n === 'list' && t === 'proplist')) ? 1 : 0;
      return new Sym(t);
    },
    point(a) { return new Pt(a[0], a[1]); },
    rect(a) { if (a.length === 2 && a[0] instanceof Pt) return new Rc(a[0].x, a[0].y, a[1].x, a[1].y); return new Rc(a[0], a[1], a[2], a[3]); },
    inside(a) { const p = a[0], r = a[1]; return p instanceof Pt && r instanceof Rc && N(p.x) >= N(r.l) && N(p.x) < N(r.r) && N(p.y) >= N(r.t) && N(p.y) < N(r.b) ? 1 : 0; },
    union(a) { const p = a[0], q = a[1]; return new Rc(Math.min(N(p.l), N(q.l)), Math.min(N(p.t), N(q.t)), Math.max(N(p.r), N(q.r)), Math.max(N(p.b), N(q.b))); },
    intersect(a) { const p = a[0], q = a[1]; const l = Math.max(N(p.l), N(q.l)), t = Math.max(N(p.t), N(q.t)), r = Math.min(N(p.r), N(q.r)), b = Math.min(N(p.b), N(q.b)); return r > l && b > t ? new Rc(l, t, r, b) : new Rc(0, 0, 0, 0); },
    param() { return undefined; },
    framestohms(a) { const f = I(a[0]), t = I(a[1]) || 30; const s = Math.floor(f / t); return ` ${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}.${String(f % t).padStart(2, '0')} `; },

    // ---- Xtras: FileIO + FileXtra
    new(a) {
      const x = a[0];
      if (x instanceof Ref && x.type === 'xtra') { if (String(x.id).includes('fileio')) return new FileObj(); return new FileObj(); }
      return undefined;
    },
    openfile(a) {
      const f = a[0]; if (!(f instanceof FileObj)) return;
      const k = fkey(S(a[1]));
      if (store().get(k) === null) { f.status = -37; f.path = null; return; }
      f.path = k; f.pos = 0; f.mode = I(a[2]); f.status = 0;
    },
    createfile(a) {
      const f = a[0]; if (!(f instanceof FileObj)) return;
      const k = fkey(S(a[1]));
      if (store().get(k) !== null) { f.status = -122; return; }
      store().set(k, ''); f.status = 0;
    },
    closefile(a) { const f = a[0]; if (f instanceof FileObj) { f.path = null; f.status = 0; } },
    readfile(a) { const f = a[0]; if (!(f instanceof FileObj) || !f.path) { if (f instanceof FileObj) f.status = -38; return ''; } const d = store().get(f.path) || ''; const r = d.slice(f.pos); f.pos = d.length; f.status = 0; return r; },
    readline(a) { const f = a[0]; if (!(f instanceof FileObj) || !f.path) return ''; const d = store().get(f.path) || ''; let e = d.indexOf('\r', f.pos); if (e < 0) e = d.length - 1; const r = d.slice(f.pos, e + 1); f.pos = e + 1; return r; },
    readchar(a) { const f = a[0]; if (!(f instanceof FileObj) || !f.path) return ''; const d = store().get(f.path) || ''; return d.charAt(f.pos++); },
    readword(a) { const f = a[0]; if (!(f instanceof FileObj) || !f.path) return ''; const d = store().get(f.path) || ''; const m = /^\s*\S+/.exec(d.slice(f.pos)); if (!m) return ''; f.pos += m[0].length; return m[0].trim(); },
    writestring(a) {
      const f = a[0]; if (!(f instanceof FileObj) || !f.path) { if (f instanceof FileObj) f.status = -38; return; }
      const d = store().get(f.path) || ''; const s = S(a[1]);
      store().set(f.path, d.slice(0, f.pos) + s + d.slice(f.pos + s.length)); f.pos += s.length; f.status = 0;
    },
    writechar(a) { return B.writestring(a); },
    setfinderinfo() {},
    getfinderinfo() { return 'TEXT ttxt'; },
    getposition(a) { return a[0] instanceof FileObj ? a[0].pos : 0; },
    setposition(a) { if (a[0] instanceof FileObj) a[0].pos = Math.max(0, I(a[1])); },
    getlength(a) { const f = a[0]; return f instanceof FileObj && f.path ? (store().get(f.path) || '').length : 0; },
    status(a) { return a[0] instanceof FileObj ? a[0].status : 0; },
    error(a) { const c = I(a[1]); return c === 0 ? 'OK' : c === -37 ? 'File not found' : c === -122 ? 'File already exists' : c === -38 ? 'File not open' : 'Unknown error'; },
    filename(a) { return a[0] instanceof FileObj && a[0].path ? a[0].path.slice(5) : ''; },
    delete(a) { const f = a[0]; if (f instanceof FileObj && f.path) { store().delete(f.path); f.path = null; } },
    displayopen() { return ''; }, displaysave() { return ''; },
    setfiltermask() {}, getfiltermask() { return ''; }, version() { return 'FileIO 1.0'; },
    fileexists(a) { return store().get(fkey(S(a[0]))) !== null ? 0 : -7; },
    directoryexists(a) { const p = normPath(S(a[0])).replace(/[\\:]+$/, ''); return /^[a-z]$/.test(p) || /^[^\\:]+$/.test(p) || store().get(dkey(S(a[0]))) !== null ? 0 : -15; },
    createdirectory(a) { store().set(dkey(S(a[0])), '1'); return 0; },
    getosdirectory() { return 'C:\\WINDOWS'; },
    deletefile(a) { store().delete(fkey(S(a[0]))); return 0; },
  };
  return B;
}

const MAC_HIGH = 'ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›ﬁﬂ‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ';
function macToUni(c) { return c >= 128 && c < 256 ? MAC_HIGH.charCodeAt(c - 128) : c; }
function uniToMac(c) { const i = MAC_HIGH.indexOf(String.fromCharCode(c)); return i >= 0 ? 128 + i : (c & 255); }
