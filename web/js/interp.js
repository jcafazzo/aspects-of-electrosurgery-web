// Generator-based Lingo interpreter. Handlers are generators so that blocking loops
// (repeat while the stillDown ...) can yield to the host between iterations.
import { parseScript, parseStatements } from './lingo-parser.js';
import * as V from './values.js';
const { LFloat, Sym, LList, PList, Pt, Rc, Ref } = V;

export class AbortSig extends Error { constructor() { super('abort'); } }
class ReturnSig { constructor(v) { this.v = v; } }
class BreakSig {}
class NextSig {}
class ExitSig {}

const CONSTS = {
  true: 1, false: 0, empty: '', return: '\r', quote: '"', tab: '\t', space: ' ', backspace: '\b', enter: '\x03',
  void: undefined, pi: new LFloat(Math.PI),
};

export class Interp {
  constructor(rt) {
    this.rt = rt;
    this.globals = new Map();
    this.depth = 0;
    this.warned = new Set();
    this.result = undefined;
  }
  warn(msg) { if (!this.warned.has(msg)) { this.warned.add(msg); this.rt.log('warn', msg); } }

  compile(src) {
    const ast = parseScript(src);
    const map = new Map();
    for (const h of ast.handlers) if (!map.has(h.name)) map.set(h.name, h); // first definition wins
    return { ast, handlers: map };
  }

  *callHandler(script, h, args, extra) {
    if (this.depth > 200) { this.warn('recursion limit in ' + h.name); return undefined; }
    const fr = { locals: new Map(), gl: new Set(h.globals), script, h, pass: false };
    for (let i = 0; i < h.args.length; i++) fr.locals.set(h.args[i], args[i]);
    this.depth++;
    try {
      yield* this.block(h.body, fr);
    } catch (e) {
      if (e instanceof ReturnSig) { this.result = e.v; return e.v; }
      if (!(e instanceof ExitSig)) throw e;
    } finally { this.depth--; if (extra) extra.pass = fr.pass; }
    return undefined;
  }

  *doString(src, fr) {
    const { body } = parseStatements(String(src));
    const f = fr || { locals: new Map(), gl: new Set(), script: null, h: { name: 'do' } };
    // "do" runs in a context where undeclared vars resolve to globals
    f.doGlobals = true;
    try { yield* this.block(body, f); } catch (e) { if (!(e instanceof ReturnSig) && !(e instanceof ExitSig)) throw e; }
  }

  *block(stmts, fr) { for (let i = 0; i < stmts.length; i++) yield* this.exec(stmts[i], fr); }

  *exec(s, fr) {
    const rt = this.rt;
    switch (s.k) {
      case 'call': { yield* this.call(s.name, s.args, fr, true); return; }
      case 'set': { const v = yield* this.ev(s.e, fr); yield* this.assign(s.target, v, 'into', fr); return; }
      case 'put': { const v = yield* this.ev(s.e, fr); yield* this.assign(s.target, v, s.mode, fr); return; }
      case 'putmsg': { const v = yield* this.ev(s.e, fr); rt.log('put', V.toStr(v)); return; }
      case 'if': {
        const c = V.truthy(yield* this.ev(s.cond, fr));
        if (c) yield* this.block(s.then, fr); else if (s.els) yield* this.block(s.els, fr);
        return;
      }
      case 'while': {
        for (;;) {
          rt.volatile = false; const yc = rt.yieldCount;
          const c = V.truthy(yield* this.ev(s.cond, fr));
          const condVol = rt.volatile;
          if (!c) break;
          try { yield* this.block(s.body, fr); } catch (e) { if (e instanceof BreakSig) break; if (!(e instanceof NextSig)) throw e; }
          if (rt.yieldCount === yc) {
            if (condVol) { rt.yieldCount++; yield 'poll'; }
            else if (rt.loopTick()) { rt.yieldCount++; yield 'tick'; }
          }
        }
        return;
      }
      case 'for': {
        let i = V.toInt(yield* this.ev(s.from, fr));
        const to = V.toInt(yield* this.ev(s.to, fr));
        const step = s.down ? -1 : 1;
        for (; s.down ? i >= to : i <= to; ) {
          this.setVar(s.v, i, fr);
          try { yield* this.block(s.body, fr); } catch (e) { if (e instanceof BreakSig) break; if (!(e instanceof NextSig)) throw e; }
          if (rt.loopTick()) { rt.yieldCount++; yield 'tick'; }
          i = V.toInt(this.getVar(s.v, fr)) + step;
        }
        return;
      }
      case 'forin': {
        const l = yield* this.ev(s.list, fr);
        const items = l instanceof LList ? l.items.slice() : l instanceof PList ? l.vals.slice() : [];
        for (const it of items) {
          this.setVar(s.v, it, fr);
          try { yield* this.block(s.body, fr); } catch (e) { if (e instanceof BreakSig) break; if (!(e instanceof NextSig)) throw e; }
        }
        return;
      }
      case 'case': {
        const subj = yield* this.ev(s.subj, fr);
        for (const c of s.cases) {
          for (const ve of c.vals) {
            if (V.equals(subj, yield* this.ev(ve, fr))) { yield* this.block(c.body, fr); return; }
          }
        }
        if (s.otherwise) yield* this.block(s.otherwise, fr);
        return;
      }
      case 'global': for (const n of s.names) fr.gl.add(n); return;
      case 'return': throw new ReturnSig(s.e ? yield* this.ev(s.e, fr) : undefined);
      case 'exit': throw new ExitSig();
      case 'exitrepeat': throw new BreakSig();
      case 'nextrepeat': throw new NextSig();
      case 'go': {
        if (s.rel) { rt.goRel(s.rel); return; }
        const frame = s.frame ? yield* this.ev(s.frame, fr) : null;
        const movie = s.movie ? yield* this.ev(s.movie, fr) : null;
        rt.go(frame, movie);
        return;
      }
      case 'play': {
        const frame = s.frame ? yield* this.ev(s.frame, fr) : null;
        const movie = s.movie ? yield* this.ev(s.movie, fr) : null;
        rt.play(frame, movie);
        return;
      }
      case 'playdone': rt.playDone(); return;
      case 'nop': return;
      default: this.warn('unknown statement ' + s.k);
    }
  }

  getVar(name, fr) {
    if (fr.gl.has(name)) return this.globals.get(name);
    if (fr.locals.has(name)) return fr.locals.get(name);
    if (fr.doGlobals && this.globals.has(name)) return this.globals.get(name);
    return undefined;
  }
  setVar(name, v, fr) {
    if (fr.gl.has(name) || (fr.doGlobals && !fr.locals.has(name) && this.globals.has(name))) this.globals.set(name, v);
    else fr.locals.set(name, v);
  }
  hasVar(name, fr) { return fr.gl.has(name) || fr.locals.has(name) || (fr.doGlobals && this.globals.has(name)); }

  *call(name, argNodes, fr, isStmt) {
    const rt = this.rt;
    // special forms that need unevaluated args
    const args = [];
    for (const a of argNodes) {
      if (a.k === 'ref' && a.type !== 'field') args.push(yield* this.evRef(a, fr));
      else if (a.k === 'ref' && (name === 'hilite' || name === 'trackstoptime')) args.push(yield* this.evRef(a, fr));
      else args.push(yield* this.ev(a, fr));
    }
    return yield* this.invoke(name, args, fr, isStmt);
  }

  *invoke(name, args, fr, isStmt) {
    const rt = this.rt;
    // Xtra instance methods (FileIO) win over same-named movie handlers
    const xtra = args.length && args[0] && args[0].isXtra && rt.builtins[name];
    const target = xtra ? null : rt.findHandler(name, fr ? fr.script : null);
    if (target) return yield* this.callHandler(target.script, target.h, args);
    if (name === 'abort') throw new AbortSig();
    if (name === 'pass') { if (fr) fr.pass = true; throw new ExitSig(); }
    if (name === 'do') { yield* this.doString(args[0], fr); return undefined; }
    const b = rt.builtins[name];
    if (b) {
      const r = b.call(rt, args, fr);
      if (r && typeof r.next === 'function' && typeof r[Symbol.iterator] === 'function' && !(r instanceof LList)) return yield* r;
      return r;
    }
    this.warn(`unknown handler '${name}' (${rt.where()})`);
    return undefined;
  }

  // evaluate a ref node to a Ref object (no auto-deref)
  *evRef(n, fr) {
    const id = yield* this.ev(n.e, fr);
    return this.rt.makeRef(n.type, id);
  }

  *ev(e, fr) {
    const rt = this.rt;
    switch (e.k) {
      case 'num': return e.v;
      case 'float': return new LFloat(e.v);
      case 'str': return e.v;
      case 'sym': return new Sym(e.v);
      case 'paren': return yield* this.ev(e.e, fr);
      case 'var': {
        const n = e.name;
        if (this.hasVar(n, fr)) return this.getVar(n, fr);
        if (n in CONSTS) return CONSTS[n];
        if (rt.findHandler(n, fr.script) || rt.builtins[n]) return yield* this.invoke(n, [], fr, false);
        if (n === 'me') return undefined;
        return undefined;
      }
      case 'neg': { const v = yield* this.ev(e.e, fr); return V.arith('-', 0, v); }
      case 'not': return V.truthy(yield* this.ev(e.e, fr)) ? 0 : 1;
      case 'bin': {
        if (e.op === 'intersects' || e.op === 'within') {
          const a = e.l.k === 'ref' ? yield* this.evRef(e.l, fr) : yield* this.ev(e.l, fr);
          const b = e.r.k === 'ref' ? yield* this.evRef(e.r, fr) : yield* this.ev(e.r, fr);
          return rt.spriteRel(e.op, a, b) ? 1 : 0;
        }
        const a = yield* this.ev(e.l, fr);
        const b = yield* this.ev(e.r, fr);
        switch (e.op) {
          case 'and': return V.truthy(a) && V.truthy(b) ? 1 : 0;
          case 'or': return V.truthy(a) || V.truthy(b) ? 1 : 0;
          case '=': return V.equals(a, b) ? 1 : 0;
          case '<>': return V.equals(a, b) ? 0 : 1;
          case '<': return V.compare(a, b) < 0 ? 1 : 0;
          case '>': return V.compare(a, b) > 0 ? 1 : 0;
          case '<=': return V.compare(a, b) <= 0 ? 1 : 0;
          case '>=': return V.compare(a, b) >= 0 ? 1 : 0;
          case '&': return V.toStr(a) + V.toStr(b);
          case '&&': return V.toStr(a) + ' ' + V.toStr(b);
          case 'contains': return V.toStr(a).toLowerCase().includes(V.toStr(b).toLowerCase()) ? 1 : 0;
          case 'starts': return V.toStr(a).toLowerCase().startsWith(V.toStr(b).toLowerCase()) ? 1 : 0;
          default: return V.arith(e.op, a, b);
        }
      }
      case 'list': { const items = []; for (const it of e.items) items.push(yield* this.ev(it, fr)); return new LList(items); }
      case 'plist': {
        const p = new PList();
        for (const [k, v] of e.items) { p.keys.push(yield* this.ev(k, fr)); p.vals.push(yield* this.ev(v, fr)); }
        return p;
      }
      case 'call': return yield* this.call(e.name, e.args, fr, false);
      case 'ref': {
        const r = yield* this.evRef(e, fr);
        if (e.type === 'field') return rt.getFieldText(r);
        return r;
      }
      case 'the': return rt.getThe(e.prop);
      case 'propof': {
        const obj = e.obj.k === 'ref' ? yield* this.evRef(e.obj, fr) : yield* this.ev(e.obj, fr);
        return rt.getProp(obj, e.prop);
      }
      case 'chunkcount': {
        const s = V.toStr(yield* this.ev(e.src, fr));
        return V.chunkCount(e.type, s, rt.itemDelimiter);
      }
      case 'chunk': {
        const s = V.toStr(yield* this.ev(e.src, fr));
        const a = e.a.k === 'last' ? 'last' : V.toInt(yield* this.ev(e.a, fr));
        const b = e.b ? V.toInt(yield* this.ev(e.b, fr)) : null;
        return V.chunkGet(e.type, s, a, b, rt.itemDelimiter);
      }
      case 'last': return 'last';
      default: this.warn('unknown expr ' + e.k); return undefined;
    }
  }

  // read the current string value of a container node (for chunk assignment)
  *readContainer(t, fr) {
    if (t.k === 'paren') return yield* this.readContainer(t.e, fr);
    return V.toStr(yield* this.ev(t, fr));
  }

  *assign(t, v, mode, fr) {
    const rt = this.rt;
    switch (t.k) {
      case 'paren': return yield* this.assign(t.e, v, mode, fr);
      case 'var': {
        if (mode === 'into') this.setVar(t.name, v, fr);
        else {
          const cur = V.toStr(this.getVar(t.name, fr));
          this.setVar(t.name, mode === 'after' ? cur + V.toStr(v) : V.toStr(v) + cur, fr);
        }
        return;
      }
      case 'ref': {
        const r = yield* this.evRef(t, fr);
        if (t.type === 'field' || t.type === 'member') {
          const cur = mode === 'into' ? '' : rt.getFieldText(r);
          rt.setFieldText(r, mode === 'into' ? V.toStr(v) : mode === 'after' ? cur + V.toStr(v) : V.toStr(v) + cur);
        } else this.warn('cannot assign to ' + t.type);
        return;
      }
      case 'the': {
        if (mode !== 'into') { const cur = V.toStr(rt.getThe(t.prop)); v = mode === 'after' ? cur + V.toStr(v) : V.toStr(v) + cur; }
        rt.setThe(t.prop, v); return;
      }
      case 'propof': {
        const obj = t.obj.k === 'ref' ? yield* this.evRef(t.obj, fr) : yield* this.ev(t.obj, fr);
        if (mode !== 'into') { const cur = V.toStr(rt.getProp(obj, t.prop)); v = mode === 'after' ? cur + V.toStr(v) : V.toStr(v) + cur; }
        rt.setProp(obj, t.prop, v); return;
      }
      case 'chunk': {
        const cur = yield* this.readContainer(t.src, fr);
        const a = t.a.k === 'last' ? 'last' : V.toInt(yield* this.ev(t.a, fr));
        const b = t.b ? V.toInt(yield* this.ev(t.b, fr)) : null;
        const ns = V.chunkPut(t.type, cur, a, b, rt.itemDelimiter, V.toStr(v), mode);
        yield* this.assign(t.src, ns, 'into', fr);
        return;
      }
      case 'call': {
        // e.g. put x into field(n) -- unusual
        this.warn('assign to call ' + t.name); return;
      }
      default: this.warn('bad assignment target ' + t.k);
    }
  }
}
