// Headless host + crawler: runs every movie in Node, clicks every scripted sprite, collects warnings/errors.
import fs from 'fs';
import { Player, NCH } from '../web/js/player.js';

class StopSig extends Error {}
export class HeadlessHost {
  constructor(opts = {}) {
    this.t = 1000; this.logs = []; this.files = opts.files || new Map(); this.budget = opts.budget || 12000; this.waits = 0;
    this.pollStreak = 0; this.debug = !!opts.debug; this.player = null; this.actions = opts.actions || []; this.sameFrame = 0; this.lastFrame = -1;
    this.visits = new Map(); this.rest = null; this.onRest = opts.onRest || null; this.trace = [];
    const self = this;
    this.audio = { ch: {}, play(ch, url, o) { this.ch[ch] = self.t + (o.loop ? 1e9 : (o.dur || 1) * 1000); }, stop(ch) { delete this.ch[ch]; }, busy(ch) { return (this.ch[ch] || 0) > self.t; }, setVolume() {}, fade() {} };
    this.vid = {};
    this.video = {
      state(p, ch) { const sp = p.sprites[ch]; const m = p.movie.members.get(sp.member); if (!m || m.type !== 'digitalvideo') return null;
        let v = self.vid[ch]; if (!v || v.member !== sp.member) v = self.vid[ch] = { member: sp.member, base: 0, at: self.t, rate: sp.rate, duration: 5 };
        let time = v.base + (v.rate ? (self.t - v.at) / 1000 * v.rate : 0); if (time > v.duration) time = v.duration; if (time < 0) time = 0;
        return { time, duration: v.duration, rate: time >= v.duration ? 0 : v.rate, ended: time >= v.duration }; },
      setRate(p, ch, r) { const s = this.state(p, ch); if (!s) return; const v = self.vid[ch]; v.base = s.time; v.at = self.t; v.rate = r; },
      setTime(p, ch, t) { const s = this.state(p, ch); if (!s) return; const v = self.vid[ch]; v.base = t; v.at = self.t; },
      setVolume() {}, setVolumeAll() {}, memberDuration() { return 5; },
    };
    this.storage = { get: k => (self.files.has(k) ? self.files.get(k) : null), set: (k, v) => self.files.set(k, v), delete: k => self.files.delete(k) };
  }
  async loadMovie(name) { const p = `web/data/${name}.json`; if (!fs.existsSync(p)) return null; return JSON.parse(fs.readFileSync(p, 'utf8')); }
  now() { return this.t; }
  date() { return new Date(2026, 0, 1, 12, 0); }
  random() { return 0.5; }
  shouldYield() { return true; }
  log(kind, msg) { this.logs.push([kind, msg]); if (this.debug) console.log(kind, msg); }
  wake() {}
  quit(p) { p.running = false; this.rest = { quit: true }; }
  alert(s) { this.logs.push(['alert', s]); }
  async render() {}
  renderSync() {}
  requestRender() {}
  async prepareMovie() {}
  stopAllMedia() { this.vid = {}; this.audio.ch = {}; }
  async wait(kind, ms) {
    this.t += kind === 'poll' && ms !== undefined ? Math.max(1, ms) : 16;
    if (++this.waits > this.budget) { this.player.running = false; this.rest = this.rest || { budget: this.player.where() }; throw new StopSig('budget'); }
    const p = this.player;
    if (this.act) {
      const n = ++this.act.n, { x, y } = this.act;
      if (n === 3) p.post({ type: 'mousedown', x, y });
      else if (n === 7) p.post({ type: 'mouseup', x, y });
      else if (n === 14) { p.post({ type: 'mousemove', x: -100, y: -100 }); this.act = null; this.sameFrame = 0; this.visits = new Map(); }
    } else if (kind === 'poll' && ms === undefined) {
      // a handler is polling input with no scripted action: toggle the mouse so it can make progress
      const n = ++this.pollStreak;
      if (n % 8 === 4) { p.input.down = false; p.input.x = -100; p.input.y = -100; p.events.push({ type: 'mouseup', x: -100, y: -100 }); }
      else if (n % 8 === 0) { p.input.down = true; }
      if (n > 400) { p.running = false; this.rest = { stuck: p.where() }; throw new StopSig('stuck'); }
    }
  }
  // called from frameWait each iteration
  headlessIdle(p, info) {
    this.pollStreak = 0;
        if (p.enterCount !== this.lastEnter) {
      this.lastEnter = p.enterCount;
      if (p.movie.name !== this.lastMovie) { this.visits = new Map(); this.lastMovie = p.movie.name; }
      const c = (this.visits.get(p.frame) || 0) + 1; this.visits.set(p.frame, c);
      this.sameFrame = c >= 3 ? 3 : 0;
    }
    const atRest = info.paused || info.waitClick || this.sameFrame >= 3;
    if (!atRest) return false;
    if (this.act) return false;
    if (this.actions.length) {
      const a = this.actions.shift(); this.sameFrame = 0; this.visits = new Map();
      if (a.click) {
        const r = p.spriteRect(a.click); const x = Math.floor((r.l + r.r) / 2), y = Math.floor((r.t + r.b) / 2);
        p.post({ type: 'mousemove', x, y }); this.act = { x, y, n: 0 };
      } else if (a.key) p.post({ type: 'keydown', key: a.key, keyCode: 0 });
      return false;
    }
    this.rest = { movie: p.movie.name, frame: p.frame, clickable: clickable(p), paused: info.paused };
    p.running = false;
    return true;
  }
}
function clickable(p) {
  const out = []; const pts = new Set();
  for (let ch = 1; ch <= NCH; ch++) {
    const sp = p.sprites[ch]; if (!sp.member || !sp.visible) continue;
    const r = p.spriteRect(ch); const x = Math.floor((r.l + r.r) / 2), y = Math.floor((r.t + r.b) / 2);
    if (x < 0 || y < 0 || x >= 640 || y >= 480) continue;
    if ((r.r - r.l) * (r.b - r.t) > 120000 && !p.hasScript(ch)) continue;
    if (p.spriteAt(x, y, false) !== ch && p.spriteAt(x, y, true) !== ch) continue;
    const k = x + ',' + y; if (pts.has(k)) continue; pts.add(k);
    out.push(ch);
  }
  return out;
}
export async function runOnce(movie, frame, actions, opts = {}) {
  const host = new HeadlessHost({ actions: actions.slice(), ...opts });
  const p = new Player(host); host.player = p;
  if (opts.globals) for (const [k, v] of Object.entries(opts.globals)) p.interp.globals.set(k, v);
  try { await p.start(movie, frame); } catch (e) { if (!(e instanceof StopSig)) host.logs.push(['error', 'CRASH ' + (e.stack || e)]); }
  return { rest: host.rest, logs: host.logs, player: p, host };
}

if (process.argv[1].endsWith('headless.mjs')) {
  const args = process.argv.slice(2);
  const single = args[0] && args[0] !== 'all' ? args[0] : null;
  const maxStates = +(args[1] || 100000);
  const names = fs.readdirSync('web/data').filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).filter(n => !n.startsWith('MAC'));
  const queue = []; const seen = new Set();
  const push = (m, f, from) => { const k = m + ':' + f; if (!seen.has(k)) { seen.add(k); queue.push([m, f, from]); } };
  if (single) push(single, +(args[2] || 1), 'arg'); else for (const n of names) push(n, 1, 'init');
  const msgs = new Map(); const rests = new Map(); let runs = 0; const edges = [];
  const note = (logs, ctx) => { for (const [k, m] of logs) { if (k === 'put') continue; const key = k + ' ' + m.replace(/\(([A-Z0-9]+):\d+[^)]*\)/, '($1)').replace(/@ ([A-Z0-9]+):\d+.*/, '@ $1'); const e = msgs.get(key) || { n: 0, ctx }; e.n++; msgs.set(key, e); } };
  while (queue.length && runs < maxStates) {
    const [m, f, from] = queue.shift();
    const r0 = await runOnce(m, f, []); runs++;
    note(r0.logs, `${m}:${f}`);
    const rest = r0.rest;
    if (!rest || !rest.movie) { rests.set(`${m}:${f}`, rest); continue; }
    push(rest.movie, rest.frame, `${m}:${f}`);
    if (seen.has(rest.movie + ':' + rest.frame + ':x')) continue;
    seen.add(rest.movie + ':' + rest.frame + ':x');
    for (const ch of rest.clickable) {
      const r = await runOnce(m, f, [{ click: ch }]); runs++;
      note(r.logs, `${m}:${f} click ${ch}`);
      if (r.rest && r.rest.movie) { push(r.rest.movie, r.rest.frame, `${m}:${f} click ${ch}`); edges.push([m, f, ch, r.rest.movie, r.rest.frame]); }
      else rests.set(`${m}:${f} click ${ch}`, r.rest);
    }
  }
  console.log('runs', runs, 'states', seen.size, 'queue left', queue.length);
  const sorted = [...msgs.entries()].sort((a, b) => b[1].n - a[1].n);
  for (const [k, e] of sorted.slice(0, +(process.env.TOP || 80))) console.log(String(e.n).padStart(6), k.slice(0, 230), ' <<', e.ctx);
  console.log('distinct messages', sorted.length);
  const odd = [...rests.entries()].filter(([k, v]) => !v || v.stuck || v.budget);
  console.log('abnormal ends', odd.length); for (const [k, v] of odd.slice(0, 25)) console.log('  ', k, JSON.stringify(v));
  fs.writeFileSync('test/edges.json', JSON.stringify(edges));
}
