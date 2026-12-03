import fs from 'fs';
import { Parser } from '../web/js/lingo-parser.js';
const dir = 'web/data'; let n = 0, bad = 0, nh = 0; const errs = {};
const only = process.argv[2];
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.json')) continue;
  const d = JSON.parse(fs.readFileSync(`${dir}/${f}`));
  for (const [num, m] of Object.entries(d.members)) {
    if (!m.script) continue; n++;
    const r = new Parser(m.script).parseScript(); nh += r.handlers.length;
    if (r.errors.length) { bad++; for (const e of r.errors) { const k = e.replace(/line \d+/, 'line N'); (errs[k] ||= []).push(`${f}:${num}`); } }
  }
}
console.log('scripts', n, 'with errors', bad, 'handlers', nh);
const top = Object.entries(errs).sort((a, b) => b[1].length - a[1].length);
for (const [k, v] of top.slice(0, +(only || 40))) console.log(v.length, k, v.slice(0, 3).join(' '));
