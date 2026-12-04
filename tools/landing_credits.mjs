// node tools/landing_credits.mjs  -> writes the 1998 credit roll (from web/modern/content/reference.js) into web/index.html
import { readFileSync, writeFileSync } from 'node:fs';
import { credits } from '../web/modern/content/reference.js';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const line = (l) => l.kind === 'gap' ? '<div class="g"></div>'
  : l.kind === 'name' ? `<p class="n">${esc(l.text)}${l.post ? `<small>${esc(l.post)}</small>` : ''}</p>`
  : `<p class="l">${esc(l.text)}</p>`;
const grp = (g) => `<section class="grp"><h3>${esc([].concat(g.role).join(' '))}</h3>${g.lines.map(line).join('')}</section>`;
const html = credits.groups.map(grp).join('\n')
  + `\n<section class="grp">${credits.closing.map(line).join('')}<div class="g"></div><p class="l">${esc(credits.screen.copyright)}</p></section>`;
const f = new URL('../web/index.html', import.meta.url);
const s = readFileSync(f, 'utf8');
const out = s.replace(/<!--CREDITS-->[\s\S]*?<!--\/CREDITS-->/, `<!--CREDITS-->\n${html}\n<!--/CREDITS-->`);
if (out === s && !s.includes('<!--CREDITS-->')) throw new Error('markers not found');
writeFileSync(f, out);
console.log('credits groups:', credits.groups.length);
