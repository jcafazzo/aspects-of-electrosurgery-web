// Lingo (Director 5) parser -> AST. Tolerant of the sloppy source found in the wild.

const KW = new Set(['on', 'end', 'if', 'then', 'else', 'repeat', 'while', 'with', 'to', 'down', 'in', 'of', 'the',
  'set', 'put', 'into', 'after', 'before', 'global', 'property', 'exit', 'return', 'next', 'case', 'otherwise',
  'and', 'or', 'not', 'mod', 'contains', 'starts', 'intersects', 'within', 'go', 'play', 'sound']);
const CHUNKS = new Set(['char', 'word', 'item', 'line']);
const CHUNKS_PL = { chars: 'char', words: 'word', items: 'item', lines: 'line' };
const REFS = new Set(['sprite', 'field', 'member', 'cast', 'xtra', 'castlib', 'window', 'menu']);

export function tokenize(src) {
  src = src.replace(/\r\n?/g, '\n').replace(/[¬\\][ \t]*\n/g, ' ');
  const toks = [];
  let i = 0, line = 1;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '\n') { toks.push({ t: 'nl', line }); line++; i++; continue; }
    if (c === ' ' || c === '\t' || c === ' ' || c === 'Ê') { i++; continue; }
    if (c === '-' && src[i + 1] === '-') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '"') {
      let j = i + 1;
      while (j < n && src[j] !== '"' && src[j] !== '\n') j++;
      toks.push({ t: 'str', v: src.slice(i + 1, j), line });
      i = src[j] === '"' ? j + 1 : j; continue;
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let j = i; let isFloat = false;
      while (j < n && /[0-9]/.test(src[j])) j++;
      if (src[j] === '.' && /[0-9]/.test(src[j + 1] || '')) { isFloat = true; j++; while (j < n && /[0-9]/.test(src[j])) j++; }
      else if (src[j] === '.' && !/[a-zA-Z]/.test(src[j + 1] || '')) { isFloat = true; j++; }
      if (/[eE]/.test(src[j] || '') && /[-+0-9]/.test(src[j + 1] || '') && isFloat) { j += 2; while (j < n && /[0-9]/.test(src[j])) j++; }
      toks.push({ t: 'num', v: Number(src.slice(i, j)), f: isFloat, line }); i = j; continue;
    }
    if (/[a-zA-Z_]/.test(c)) {
      let j = i;
      while (j < n && /[a-zA-Z0-9_]/.test(src[j])) j++;
      const raw = src.slice(i, j);
      toks.push({ t: 'id', v: raw.toLowerCase(), raw, line }); i = j; continue;
    }
    if (c === '#') {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_]/.test(src[j])) j++;
      toks.push({ t: 'sym', v: src.slice(i + 1, j).toLowerCase(), line }); i = j; continue;
    }
    const two = src.slice(i, i + 2);
    if (two === '<>' || two === '<=' || two === '>=' || two === '&&') { toks.push({ t: 'op', v: two, line }); i += 2; continue; }
    if ('+-*/&=<>()[],:.'.includes(c)) { toks.push({ t: 'op', v: c, line }); i++; continue; }
    if (c === '≠') { toks.push({ t: 'op', v: '<>', line }); i++; continue; }
    if (c === '≤') { toks.push({ t: 'op', v: '<=', line }); i++; continue; }
    if (c === '≥') { toks.push({ t: 'op', v: '>=', line }); i++; continue; }
    i++; // unknown char: skip
  }
  toks.push({ t: 'nl', line });
  toks.push({ t: 'eof', line });
  return toks;
}

class ParseError extends Error {}

export class Parser {
  constructor(src) { this.toks = tokenize(src); this.p = 0; this.errors = []; }
  get tk() { return this.toks[this.p]; }
  peek(k = 1) { return this.toks[Math.min(this.p + k, this.toks.length - 1)]; }
  isId(v, t = this.tk) { return t.t === 'id' && t.v === v; }
  isOp(v, t = this.tk) { return t.t === 'op' && t.v === v; }
  atEol() { return this.tk.t === 'nl' || this.tk.t === 'eof'; }
  eatId(v) { if (this.isId(v)) { this.p++; return true; } return false; }
  eatOp(v) { if (this.isOp(v)) { this.p++; return true; } return false; }
  expectId(v) { if (!this.eatId(v)) this.fail(`expected '${v}'`); }
  expectOp(v) { if (!this.eatOp(v)) this.fail(`expected '${v}'`); }
  fail(msg) { throw new ParseError(`${msg} at line ${this.tk.line} near '${this.tk.raw || this.tk.v || this.tk.t}'`); }
  skipNl() { while (this.tk.t === 'nl') this.p++; }
  skipLine() { while (!this.atEol()) this.p++; }

  // ---- script level
  parseScript() {
    const handlers = []; const globals = []; const props = [];
    this.skipNl();
    while (this.tk.t !== 'eof') {
      if (this.isId('on') && this.peek().t === 'id') {
        handlers.push(this.parseHandler(globals));
      } else if (this.isId('global')) {
        this.p++; globals.push(...this.identList());
      } else if (this.isId('property')) {
        this.p++; props.push(...this.identList());
      } else {
        this.skipLine(); // junk outside handlers
      }
      this.skipNl();
    }
    return { handlers, globals, props, errors: this.errors };
  }
  identList() {
    const out = [];
    while (this.tk.t === 'id') { out.push(this.tk.v); this.p++; if (!this.eatOp(',')) break; }
    return out;
  }
  parseHandler(scriptGlobals) {
    this.p++; // on
    const name = this.tk.v; const line = this.tk.line; this.p++;
    const args = [];
    const paren = this.eatOp('(');
    while (this.tk.t === 'id') { args.push(this.tk.v); this.p++; this.eatOp(','); }
    if (paren) this.eatOp(')');
    this.skipLine();
    const body = this.block(['end', 'on'], true);
    if (this.isId('end')) { this.skipLine(); }
    return { name, args, body, line, globals: scriptGlobals.slice() };
  }

  // parse statements until a line starting with one of the terminators
  block(terms, top = false) {
    const out = [];
    for (;;) {
      this.skipNl();
      const t = this.tk;
      if (t.t === 'eof') break;
      if (t.t === 'id') {
        if (t.v === 'end') {
          const nx = this.peek();
          const what = nx.t === 'id' ? nx.v : '';
          if (top) {
            // stray "end if"/"end repeat" inside a handler body: ignore
            if ((what === 'if' || what === 'repeat' || what === 'case') ) { this.skipLine(); continue; }
            break;
          }
          if (terms.includes('end ' + what)) break;
          if (what === 'if' || what === 'repeat' || what === 'case') { if (terms.some(x => x.startsWith('end '))) break; this.skipLine(); continue; }
          break; // "end" or "end handlername": let the enclosing levels unwind
        }
        if (t.v === 'on' && this.peek().t === 'id' && this.toks[this.p - 1]?.t === 'nl' && this.peek(2).t !== 'op') break;
        if (terms.includes(t.v)) break;
      }
      const start = this.p;
      try {
        const s = this.statement();
        if (s) out.push(s);
        if (!this.atEol()) {
          if (this.isId('else') || this.isId('then')) continue;
          this.fail('unexpected token');
        }
      } catch (e) {
        if (!(e instanceof ParseError)) throw e;
        this.errors.push(e.message);
        this.p = Math.max(this.p, start);
        this.skipLine();
      }
    }
    return out;
  }

  statement() {
    const t = this.tk; const line = t.line;
    if (t.t !== 'id') { this.fail('statement expected'); }
    const nx = this.peek();
    let s;
    switch (t.v) {
      case 'if': s = this.ifStmt(); break;
      case 'repeat': s = this.repeatStmt(); break;
      case 'case': s = this.caseStmt(); break;
      case 'global': this.p++; s = { k: 'global', names: this.identList() }; this.skipLine(); break;
      case 'property': this.p++; s = { k: 'nop' }; this.identList(); break;
      case 'set': s = this.setStmt(); break;
      case 'put': s = this.putStmt(); break;
      case 'exit':
        this.p++;
        if (this.eatId('repeat')) s = { k: 'exitrepeat' }; else s = { k: 'exit' };
        break;
      case 'next':
        if (nx.t === 'id' && nx.v === 'repeat') { this.p += 2; s = { k: 'nextrepeat' }; } else s = this.callStmt();
        break;
      case 'return':
        this.p++;
        s = { k: 'return', e: this.atEol() ? null : this.expr() };
        break;
      case 'go': s = this.goStmt(); break;
      case 'play': s = this.playStmt(); break;
      case 'sound': s = this.soundStmt(); break;
      case 'else': case 'then':
        this.fail('stray ' + t.v);
        break;
      default:
        if (nx.t === 'op' && nx.v === '=' ) {
          // bare assignment: x = expr
          this.p += 2; s = { k: 'set', target: { k: 'var', name: t.v }, e: this.expr() };
        } else s = this.callStmt();
    }
    if (s) s.line = line;
    return s;
  }

  ifStmt() {
    this.p++;
    const cond = this.expr();
    if (!this.eatId('then')) { /* tolerate missing then */ }
    let then, els = null;
    if (!this.atEol()) {
      // single-line if
      then = [this.statement()];
      if (this.isId('else')) {
        this.p++;
        if (this.atEol()) { els = this.block(['end if']); this.endOf('if'); }
        else els = [this.statement()];
      } else if (this.atEol()) {
        // "else" on the following line belonging to this if
        let q = this.p; while (this.toks[q].t === 'nl') q++;
        if (this.isId('else', this.toks[q]) && this.singleLineElse(q)) {
          this.p = q + 1;
          if (this.atEol()) { els = this.block(['end if']); this.endOf('if'); }
          else els = [this.statement()];
        }
      }
      return { k: 'if', cond, then, els };
    }
    then = this.block(['else', 'end if']);
    if (this.isId('else')) {
      this.p++;
      if (this.isId('if')) {
        // else if ... shares this if's "end if" when multi-line
        const sub = this.ifStmt();
        els = [sub];
        return { k: 'if', cond, then, els };
      }
      if (!this.atEol()) {
        els = [this.statement()];
        // a single-line else terminates the if? In Lingo "else stmt" still needs end if when the if was multiline
        this.skipNl();
        if (this.isId('end') && this.isId('if', this.peek())) this.endOf('if');
        return { k: 'if', cond, then, els };
      }
      els = this.block(['end if']);
    }
    this.endOf('if');
    return { k: 'if', cond, then, els };
  }
  // decide whether an 'else' at token q (start of a line) pairs with a preceding single-line if
  singleLineElse(q) { return this._ifDepth === 0 || this._ifDepth === undefined ? true : true; }
  endOf(what) {
    this.skipNl();
    if (this.isId('end') && this.isId(what, this.peek())) { this.p += 2; return; }
    // tolerate missing "end if"
  }

  repeatStmt() {
    this.p++;
    if (this.eatId('while')) {
      const cond = this.expr(); this.eatId('then');
      const body = this.block(['end repeat']); this.endOf('repeat');
      return { k: 'while', cond, body };
    }
    if (this.eatId('with')) {
      const v = this.tk.v; this.p++;
      if (this.eatId('in')) {
        const list = this.expr();
        const body = this.block(['end repeat']); this.endOf('repeat');
        return { k: 'forin', v, list, body };
      }
      this.expectOp('=');
      const from = this.expr();
      let down = false;
      if (this.eatId('down')) down = true;
      this.expectId('to');
      const to = this.expr();
      const body = this.block(['end repeat']); this.endOf('repeat');
      return { k: 'for', v, from, to, down, body };
    }
    // bare "repeat" (forever)
    const body = this.block(['end repeat']); this.endOf('repeat');
    return { k: 'while', cond: { k: 'num', v: 1 }, body };
  }

  caseStmt() {
    this.p++;
    const subj = this.expr();
    this.eatId('of'); this.skipNl();
    const cases = []; let otherwise = null;
    for (;;) {
      this.skipNl();
      if (this.tk.t === 'eof') break;
      if (this.isId('end')) { this.endOf('case'); break; }
      if (this.isId('otherwise')) {
        this.p++; this.eatOp(':');
        otherwise = this.atEol() ? this.caseBody() : [this.statement(), ...this.caseBody()];
        continue;
      }
      const vals = [this.expr()];
      while (this.eatOp(',')) vals.push(this.expr());
      this.expectOp(':');
      const body = this.atEol() ? this.caseBody() : [this.statement(), ...this.caseBody()];
      cases.push({ vals, body });
    }
    return { k: 'case', subj, cases, otherwise };
  }
  caseBody() {
    // statements until a line that looks like a case label, otherwise, or end case
    const out = [];
    for (;;) {
      this.skipNl();
      if (this.tk.t === 'eof' || this.isId('end') || this.isId('otherwise')) break;
      // lookahead: label line = expr [, expr] ':' at line end region
      let q = this.p, depth = 0, isLabel = false;
      while (this.toks[q].t !== 'nl' && this.toks[q].t !== 'eof') {
        const k = this.toks[q];
        if (k.t === 'op' && (k.v === '(' || k.v === '[')) depth++;
        if (k.t === 'op' && (k.v === ')' || k.v === ']')) depth--;
        if (k.t === 'op' && k.v === ':' && depth === 0) { isLabel = true; break; }
        q++;
      }
      if (isLabel) break;
      const s = this.statement(); if (s) out.push(s);
    }
    return out;
  }

  setStmt() {
    this.p++;
    const target = this.target();
    if (!(this.eatId('to') || this.eatOp('='))) this.fail("expected 'to' or '='");
    const e = this.expr();
    return { k: 'set', target, e };
  }
  putStmt() {
    this.p++;
    const e = this.expr();
    let mode = null;
    if (this.eatId('into')) mode = 'into'; else if (this.eatId('after')) mode = 'after'; else if (this.eatId('before')) mode = 'before';
    if (!mode) { while (this.eatOp(',')) this.expr(); return { k: 'putmsg', e }; }
    const target = this.target();
    return { k: 'put', mode, target, e };
  }
  // assignment target: reuse expression grammar (unary level) and validate at runtime
  target() { return this.unary(); }

  goStmt() {
    this.p++;
    this.eatId('to');
    if (this.isId('loop') || this.isId('next') || this.isId('previous')) { const w = this.tk.v; this.p++; return { k: 'go', rel: w }; }
    let frame = null, movie = null;
    if (this.eatId('movie')) { movie = this.expr(); return { k: 'go', frame, movie }; }
    this.eatId('frame');
    frame = this.expr();
    if (this.eatId('of')) { this.expectId('movie'); movie = this.expr(); }
    else if (this.eatOp(',')) { this.eatId('movie'); movie = this.expr(); }
    return { k: 'go', frame, movie };
  }
  playStmt() {
    this.p++;
    if (this.eatId('done')) return { k: 'playdone' };
    let frame = null, movie = null;
    if (this.eatId('movie')) { movie = this.expr(); return { k: 'play', frame, movie }; }
    this.eatId('frame');
    frame = this.expr();
    if (this.eatId('of')) { this.expectId('movie'); movie = this.expr(); }
    return { k: 'play', frame, movie };
  }
  soundStmt() {
    // sound playFile 1, "x" | sound stop 1 | sound fadeOut 1, 60 | sound close 1
    const nx = this.peek();
    if (nx.t === 'id' && ['playfile', 'stop', 'fadein', 'fadeout', 'close'].includes(nx.v)) {
      this.p += 2;
      const args = this.atEol() ? [] : this.exprList();
      return { k: 'call', name: 'sound_' + nx.v, args };
    }
    return this.callStmt();
  }

  callStmt() {
    const name = this.tk.v; this.p++;
    let args = [];
    if (!this.atEol() && !this.isId('else')) {
      if (this.isOp('(')) {
        // try "(a, b)" form
        const save = this.p;
        try {
          this.p++;
          const l = this.isOp(')') ? [] : this.exprList();
          this.expectOp(')');
          if (this.atEol() || this.isId('else')) return { k: 'call', name, args: l };
        } catch (e) { if (!(e instanceof ParseError)) throw e; }
        this.p = save;
      }
      args = this.exprList();
    }
    return { k: 'call', name, args };
  }
  exprList() {
    const out = [this.expr()];
    while (this.eatOp(',')) out.push(this.expr());
    return out;
  }

  // ---- expressions (precedence per ScummVM's grammar)
  expr() { return this.logic(); }
  logic() {
    let l = this.compare();
    for (;;) {
      if (this.isId('and')) { this.p++; l = { k: 'bin', op: 'and', l, r: this.compare() }; }
      else if (this.isId('or')) { this.p++; l = { k: 'bin', op: 'or', l, r: this.compare() }; }
      else return l;
    }
  }
  compare() {
    let l = this.concat();
    for (;;) {
      const t = this.tk;
      if (t.t === 'op' && ['=', '<>', '<', '>', '<=', '>='].includes(t.v)) { this.p++; l = { k: 'bin', op: t.v, l, r: this.concat() }; }
      else if (t.t === 'id' && (t.v === 'contains' || t.v === 'starts')) { this.p++; l = { k: 'bin', op: t.v, l, r: this.concat() }; }
      else if (t.t === 'id' && (t.v === 'intersects' || t.v === 'within')) { this.p++; l = { k: 'bin', op: t.v, l, r: this.concat() }; }
      else return l;
    }
  }
  concat() {
    let l = this.additive();
    for (;;) {
      if (this.isOp('&')) { this.p++; l = { k: 'bin', op: '&', l, r: this.additive() }; }
      else if (this.isOp('&&')) { this.p++; l = { k: 'bin', op: '&&', l, r: this.additive() }; }
      else return l;
    }
  }
  additive() {
    let l = this.mult();
    for (;;) {
      if (this.isOp('+')) { this.p++; l = { k: 'bin', op: '+', l, r: this.mult() }; }
      else if (this.isOp('-')) { this.p++; l = { k: 'bin', op: '-', l, r: this.mult() }; }
      else return l;
    }
  }
  mult() {
    let l = this.unary();
    for (;;) {
      if (this.isOp('*')) { this.p++; l = { k: 'bin', op: '*', l, r: this.unary() }; }
      else if (this.isOp('/')) { this.p++; l = { k: 'bin', op: '/', l, r: this.unary() }; }
      else if (this.isId('mod')) { this.p++; l = { k: 'bin', op: 'mod', l, r: this.unary() }; }
      else return l;
    }
  }
  unary() {
    if (this.isOp('-')) { this.p++; return { k: 'neg', e: this.unary() }; }
    if (this.isOp('+')) { this.p++; return this.unary(); }
    if (this.isId('not')) { this.p++; return { k: 'not', e: this.unary() }; }
    return this.primary();
  }
  primary() {
    const t = this.tk;
    if (t.t === 'num') { this.p++; return t.f ? { k: 'float', v: t.v } : { k: 'num', v: t.v }; }
    if (t.t === 'str') { this.p++; return { k: 'str', v: t.v }; }
    if (t.t === 'sym') { this.p++; return { k: 'sym', v: t.v }; }
    if (t.t === 'op' && t.v === '(') {
      this.p++; const e = this.expr(); this.expectOp(')'); return { k: 'paren', e };
    }
    if (t.t === 'op' && t.v === '[') return this.listLit();
    if (t.t !== 'id') this.fail('expression expected');
    const v = t.v;
    if (v === 'the') return this.theExpr();
    if (CHUNKS.has(v) && this.chunkAhead()) return this.chunkExpr();
    if (REFS.has(v) && this.startsOperand(this.peek())) {
      this.p++;
      const e = this.unary();
      let lib = null;
      if ((v === 'member' || v === 'cast') && this.isId('of') && this.isId('castlib', this.peek())) { this.p += 2; lib = this.unary(); }
      return { k: 'ref', type: v === 'cast' ? 'member' : v, e };
    }
    if (v === 'sound' && this.startsOperand(this.peek())) { this.p++; return { k: 'ref', type: 'sound', e: this.unary() }; }
    if (KW.has(v) && !['to', 'in', 'with', 'next', 'sound', 'play', 'within', 'before', 'after', 'down', 'property', 'case', 'return'].includes(v)) this.fail('unexpected keyword');
    this.p++;
    if (this.isOp('(') ) {
      // function call (must be adjacent conceptually; Lingo allows space)
      this.p++;
      const args = this.isOp(')') ? [] : this.exprList();
      this.expectOp(')');
      return { k: 'call', name: v, args };
    }
    return { k: 'var', name: v };
  }
  startsOperand(t) {
    if (t.t === 'num' || t.t === 'str' || t.t === 'sym') return true;
    if (t.t === 'op') return t.v === '(' || t.v === '-' || t.v === '[';
    if (t.t === 'id') return !['to', 'into', 'of', 'then', 'and', 'or', 'intersects', 'within', 'contains', 'starts', 'mod', 'after', 'before', 'else', 'in'].includes(t.v);
    return false;
  }
  chunkAhead() {
    // "char 1 of x" vs a variable named line/item/word/char
    const nx = this.peek();
    if (!this.startsOperand(nx)) return false;
    // scan to end of line for an 'of' keyword at depth 0
    let q = this.p + 1, depth = 0;
    while (this.toks[q].t !== 'nl' && this.toks[q].t !== 'eof') {
      const k = this.toks[q];
      if (k.t === 'op' && (k.v === '(' || k.v === '[')) depth++;
      else if (k.t === 'op' && (k.v === ')' || k.v === ']')) { depth--; if (depth < 0) return false; }
      else if (k.t === 'op' && k.v === ',' && depth === 0) return false;
      else if (k.t === 'id' && k.v === 'of' && depth === 0) return true;
      else if (k.t === 'id' && ['then', 'into', 'after', 'before'].includes(k.v) && depth === 0) return false;
      q++;
    }
    return false;
  }
  chunkExpr() {
    const type = this.tk.v; this.p++;
    const a = this.additive();
    let b = null;
    if (this.eatId('to')) b = this.additive();
    this.expectId('of');
    const src = this.unary();
    return { k: 'chunk', type, a, b, src };
  }
  listLit() {
    this.p++;
    if (this.isOp(':')) { this.p++; this.expectOp(']'); return { k: 'plist', items: [] }; }
    if (this.isOp(']')) { this.p++; return { k: 'list', items: [] }; }
    const first = this.expr();
    if (this.eatOp(':')) {
      const items = [[first, this.expr()]];
      while (this.eatOp(',')) { const key = this.expr(); this.expectOp(':'); items.push([key, this.expr()]); }
      this.expectOp(']');
      return { k: 'plist', items };
    }
    const items = [first];
    while (this.eatOp(',')) items.push(this.expr());
    this.expectOp(']');
    return { k: 'list', items };
  }
  theExpr() {
    this.p++; // the
    const t = this.tk;
    if (t.t !== 'id') this.fail('property name expected');
    let prop = t.v; this.p++;
    if (prop === 'number' && this.isId('of') && this.peek().t === 'id' && CHUNKS_PL[this.peek().v]) {
      const type = CHUNKS_PL[this.peek().v]; this.p += 2;
      if (!(this.eatId('in') || this.eatId('of'))) this.fail("expected 'in'");
      return { k: 'chunkcount', type, src: this.unary() };
    }
    if (prop === 'last' && this.tk.t === 'id' && CHUNKS.has(this.tk.v)) {
      const type = this.tk.v; this.p++;
      if (!(this.eatId('in') || this.eatId('of'))) this.fail("expected 'in'");
      return { k: 'chunk', type, a: { k: 'last' }, b: null, src: this.unary() };
    }
    if (this.isId('of')) {
      this.p++;
      const obj = this.unary();
      return { k: 'propof', prop, obj };
    }
    return { k: 'the', prop };
  }
}

const cache = new Map();
export function parseScript(src) {
  let r = cache.get(src);
  if (!r) { r = new Parser(src).parseScript(); cache.set(src, r); }
  return r;
}
export function parseStatements(src) {
  const p = new Parser(src);
  const body = p.block([], true);
  return { body, errors: p.errors };
}
