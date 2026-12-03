// Lingo value model.
// ints: JS numbers (always integral). floats: LFloat. strings: JS strings. void: undefined.

export class LFloat { constructor(v) { this.v = v; } }
export class Sym { constructor(n) { this.n = n; } }
export class LList { constructor(items = []) { this.items = items; } }
export class PList { constructor(keys = [], vals = []) { this.keys = keys; this.vals = vals; } }
export class Pt { constructor(x, y) { this.x = x; this.y = y; } }
export class Rc { constructor(l, t, r, b) { this.l = l; this.t = t; this.r = r; this.b = b; } }
export class Ref { constructor(type, id) { this.type = type; this.id = id; } } // sprite/member/field/sound/xtra
export class Picture { constructor(src) { this.src = src; } }

export const state = { floatPrecision: 4 };

export const isNum = v => typeof v === 'number' || v instanceof LFloat;
export const F = v => new LFloat(v);

function parseNumStr(s) {
  const t = s.trim();
  if (t === '') return null;
  if (/^[-+]?\d+$/.test(t)) { const n = parseInt(t, 10); return n; }
  if (/^[-+]?(\d+\.?\d*([eE][-+]?\d+)?|\.\d+([eE][-+]?\d+)?)$/.test(t)) return new LFloat(parseFloat(t));
  return null;
}

// numeric coercion; returns number | LFloat | null(not numeric)
export function asNumeric(v) {
  if (typeof v === 'number') return v;
  if (v instanceof LFloat) return v;
  if (typeof v === 'string') return parseNumStr(v);
  if (v === undefined || v === null) return 0;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (v instanceof Ref && v.resolveNumber) return v.resolveNumber();
  return null;
}
export function toJS(v) { // plain JS number (float or int)
  const n = asNumeric(v);
  if (n === null) return 0;
  return n instanceof LFloat ? n.v : n;
}
export function toInt(v) {
  const n = asNumeric(v);
  if (n === null) return 0;
  if (n instanceof LFloat) return lround(n.v);
  return n;
}
export function lround(x) { return x < 0 ? -Math.round(-x) : Math.round(x); }
export function wrap32(n) { return n | 0; }

export function fmtFloat(x) {
  const p = state.floatPrecision;
  if (!isFinite(x)) return x > 0 ? 'INF' : (x < 0 ? '-INF' : 'NAN');
  if (p === 0) return x.toFixed(4);
  return x.toFixed(Math.min(Math.abs(p), 19));
}

export function toStr(v) {
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  if (v instanceof LFloat) return fmtFloat(v.v);
  if (v === undefined || v === null) return '';
  if (typeof v === 'boolean') return v ? '1' : '0';
  if (v instanceof Sym) return v.n;
  if (v instanceof LList) return '[' + v.items.map(repr).join(', ') + ']';
  if (v instanceof PList) return v.keys.length ? '[' + v.keys.map((k, i) => repr(k) + ': ' + repr(v.vals[i])).join(', ') + ']' : '[:]';
  if (v instanceof Pt) return `point(${toStr(v.x)}, ${toStr(v.y)})`;
  if (v instanceof Rc) return `rect(${toStr(v.l)}, ${toStr(v.t)}, ${toStr(v.r)}, ${toStr(v.b)})`;
  if (v instanceof Ref) return v.asString ? v.asString() : `(${v.type} ${v.id})`;
  return String(v);
}
export function repr(v) {
  if (typeof v === 'string') return '"' + v + '"';
  if (v instanceof Sym) return '#' + v.n;
  if (v === undefined || v === null) return '<Void>';
  return toStr(v);
}

export function truthy(v) {
  if (typeof v === 'number') return v !== 0;
  if (v instanceof LFloat) return v.v !== 0;
  if (typeof v === 'string') { const n = parseNumStr(v); return n === null ? false : toJS(n) !== 0; }
  if (v === undefined || v === null) return false;
  if (typeof v === 'boolean') return v;
  return true;
}

// Mac-roman-ish case-insensitive ordering
function strKey(s) { return s.toLowerCase(); }
export function strEq(a, b) { return a.length === b.length && strKey(a) === strKey(b); }
export function strCmp(a, b) { const x = strKey(a), y = strKey(b); return x < y ? -1 : x > y ? 1 : 0; }

export function equals(a, b) {
  if (a instanceof Ref && a.deref) a = a.deref();
  if (b instanceof Ref && b.deref) b = b.deref();
  const ta = typeof a, tb = typeof b;
  if (ta === 'string' && tb === 'string') return strEq(a, b);
  if (a instanceof Sym || b instanceof Sym) {
    const x = a instanceof Sym ? a.n : (ta === 'string' ? a.toLowerCase() : null);
    const y = b instanceof Sym ? b.n : (tb === 'string' ? b.toLowerCase() : null);
    return x !== null && x === y;
  }
  if (a instanceof LList && b instanceof LList) return a.items.length === b.items.length && a.items.every((x, i) => equals(x, b.items[i]));
  if (a instanceof Pt && b instanceof Pt) return toJS(a.x) === toJS(b.x) && toJS(a.y) === toJS(b.y);
  if (a instanceof Rc && b instanceof Rc) return toJS(a.l) === toJS(b.l) && toJS(a.t) === toJS(b.t) && toJS(a.r) === toJS(b.r) && toJS(a.b) === toJS(b.b);
  if ((a === undefined || a === null) && (b === undefined || b === null)) return true;
  if (ta === 'string' || tb === 'string') {
    // string vs number: numeric compare if the string is numeric, else compare as strings
    const na = asNumeric(a), nb = asNumeric(b);
    if (na !== null && nb !== null && !(ta === 'string' && a.trim() === '') && !(tb === 'string' && b.trim() === '')) return toJS(na) === toJS(nb);
    return strEq(toStr(a), toStr(b));
  }
  const na = asNumeric(a), nb = asNumeric(b);
  if (na !== null && nb !== null) return toJS(na) === toJS(nb);
  return a === b;
}
export function compare(a, b) { // -1,0,1
  if (a instanceof Ref && a.deref) a = a.deref();
  if (b instanceof Ref && b.deref) b = b.deref();
  if (typeof a === 'string' && typeof b === 'string') return strCmp(a, b);
  if (typeof a === 'string' || typeof b === 'string') {
    const na = asNumeric(a), nb = asNumeric(b);
    if (na !== null && nb !== null && !(typeof a === 'string' && a.trim() === '') && !(typeof b === 'string' && b.trim() === '')) { const x = toJS(na), y = toJS(nb); return x < y ? -1 : x > y ? 1 : 0; }
    return strCmp(toStr(a), toStr(b));
  }
  const x = toJS(a), y = toJS(b);
  return x < y ? -1 : x > y ? 1 : 0;
}

export function arith(op, a, b) {
  if (a instanceof Ref && a.deref) a = a.deref();
  if (b instanceof Ref && b.deref) b = b.deref();
  if (a instanceof Pt || b instanceof Pt) {
    const ax = a instanceof Pt ? a : new Pt(a, a), bx = b instanceof Pt ? b : new Pt(b, b);
    return new Pt(arith(op, ax.x, bx.x), arith(op, ax.y, bx.y));
  }
  if (a instanceof Rc || b instanceof Rc) {
    const ax = a instanceof Rc ? a : new Rc(a, a, a, a), bx = b instanceof Rc ? b : new Rc(b, b, b, b);
    return new Rc(arith(op, ax.l, bx.l), arith(op, ax.t, bx.t), arith(op, ax.r, bx.r), arith(op, ax.b, bx.b));
  }
  if (a instanceof LList || b instanceof LList) {
    const al = a instanceof LList ? a.items : null, bl = b instanceof LList ? b.items : null;
    const n = al && bl ? Math.min(al.length, bl.length) : (al || bl).length;
    const out = [];
    for (let i = 0; i < n; i++) out.push(arith(op, al ? al[i] : a, bl ? bl[i] : b));
    return new LList(out);
  }
  let x = asNumeric(a), y = asNumeric(b);
  if (x === null) x = 0;
  if (y === null) y = 0;
  const fl = x instanceof LFloat || y instanceof LFloat;
  const p = x instanceof LFloat ? x.v : x, q = y instanceof LFloat ? y.v : y;
  if (fl) {
    switch (op) {
      case '+': return new LFloat(p + q);
      case '-': return new LFloat(p - q);
      case '*': return new LFloat(p * q);
      case '/': return new LFloat(q === 0 ? (p === 0 ? NaN : (p > 0 ? Infinity : -Infinity)) : p / q);
      case 'mod': return new LFloat(q === 0 ? 0 : p % q);
    }
  }
  switch (op) {
    case '+': return wrap32(p + q);
    case '-': return wrap32(p - q);
    case '*': return wrap32(Math.imul(p, q));
    case '/': return q === 0 ? 0 : Math.trunc(p / q);
    case 'mod': return q === 0 ? 0 : p % q;
  }
  return 0;
}

// ---- chunk expressions
function splitWords(s) {
  const out = []; const re = /[^ \t\r\n]+/g; let m;
  while ((m = re.exec(s))) out.push([m.index, m.index + m[0].length]);
  return out;
}
function ranges(type, s, delim) {
  if (type === 'char') { const out = []; for (let i = 0; i < s.length; i++) out.push([i, i + 1]); return out; }
  if (type === 'word') return splitWords(s);
  const d = type === 'line' ? '\r' : delim;
  const out = []; let st = 0;
  for (;;) {
    const i = s.indexOf(d, st);
    if (i < 0) { out.push([st, s.length]); break; }
    out.push([st, i]); st = i + d.length;
  }
  return out;
}
export function chunkCount(type, s, delim) {
  if (type === 'char') return s.length;
  if (s === '') return 0;
  return ranges(type, s, delim).length;
}
// returns [start, end] char range of chunk a..b (1-based) or null when out of range
export function chunkRange(type, s, a, b, delim) {
  const r = ranges(type, s, delim);
  if (a === 'last') { a = r.length; b = a; }
  if (b === null || b === undefined || b < a) b = a;
  if (a < 1) a = 1;
  if (a > r.length) return null;
  if (b > r.length) b = r.length;
  return [r[a - 1][0], r[b - 1][1]];
}
export function chunkGet(type, s, a, b, delim) {
  const r = chunkRange(type, s, a, b, delim);
  return r ? s.slice(r[0], r[1]) : '';
}
// put value into/after/before chunk a..b of s -> new string
export function chunkPut(type, s, a, b, delim, val, mode) {
  let r = chunkRange(type, s, a, b, delim);
  if (!r) {
    if (type === 'char') { r = [s.length, s.length]; }
    else if (type === 'word') { r = [s.length, s.length]; }
    else {
      // pad with delimiters so the chunk exists
      const d = type === 'line' ? '\r' : delim;
      const have = s === '' ? 1 : ranges(type, s, delim).length;
      const want = a === 'last' ? have : a;
      s = s + d.repeat(Math.max(0, want - have));
      r = chunkRange(type, s, want, want, delim) || [s.length, s.length];
    }
  }
  if (mode === 'into') return s.slice(0, r[0]) + val + s.slice(r[1]);
  if (mode === 'after') return s.slice(0, r[1]) + val + s.slice(r[1]);
  return s.slice(0, r[0]) + val + s.slice(r[0]);
}
