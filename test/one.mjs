import { runOnce } from './headless.mjs';
const [m, f, ...acts] = process.argv.slice(2);
const r = await runOnce(m, +f || 1, acts.map(a => ({ click: +a })), { debug: true });
console.log('REST', JSON.stringify(r.rest), 'waits', r.host.waits, 'handlers', r.player.stats.handlers);
const p = r.player;
for (let ch = 1; ch < p.sprites.length; ch++) { const s = p.sprites[ch]; if (s.member) { const m2 = p.movie.members.get(s.member); console.log(ch, s.member, m2 ? m2.type : '?', m2 && m2.name || '', 'script', s.script, s.visible ? '' : 'HIDDEN', s.puppet ? 'PUPPET' : '', `${s.x},${s.y} ${s.w}x${s.h} ink${s.ink}`); } }
