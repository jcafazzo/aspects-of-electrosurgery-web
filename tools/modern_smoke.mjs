#!/usr/bin/env node
// Smoke test of the 2026 shell (Chrome DevTools protocol, no dependencies):
// quick jump palette, route normalisation, page announcements, phone app bar.
//
//   node tools/modern_smoke.mjs [--base URL]
// Needs the dev server (node tools/serve.mjs 8767). Exit code 1 if a check fails.

import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const bi = args.indexOf('--base');
const BASE = bi >= 0 ? args[bi + 1] : process.env.AES_BASE || 'http://localhost:8767/modern/';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const prof = mkdtempSync(join(process.env.TMPDIR || tmpdir(), 'aes-smoke-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--mute-audio', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--window-size=1280,860', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const quit = (code) => { try { chrome.kill(); } catch {} try { rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(code); };
setTimeout(() => { console.error('timeout'); quit(3); }, 120000);

let target, port = 0;
for (let i = 0; i < 100 && !target; i++) {
  try {
    if (!port && existsSync(join(prof, 'DevToolsActivePort'))) port = Number(readFileSync(join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]) || 0;
    if (port) target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
  } catch {}
  if (!target) await sleep(150);
}
if (!target) { console.error('chrome did not start'); quit(3); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const pend = new Map(); const errors = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(`EXCEPTION ${m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text}`.slice(0, 300));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(`console.error: ${m.params.args.map((a) => a.value ?? a.description).join(' ')}`.slice(0, 300));
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const js = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
const key = async (k, { code = k, mods = 0, text } = {}) => {
  const vk = { Enter: 13, Escape: 27, ArrowDown: 40, ArrowUp: 38, '/': 191, k: 75 }[k] || 0;
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, modifiers: mods, windowsVirtualKeyCode: vk, text });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, modifiers: mods, windowsVirtualKeyCode: vk });
};
const type = async (s) => { for (const ch of s) await send('Input.insertText', { text: ch }); };
const waitFor = async (expr, ms = 4000) => { for (let t = 0; t < ms; t += 100) { if (await js(expr)) return true; await sleep(100); } return false; };

const results = [];
const check = (name, ok, info = '') => { results.push({ name, ok: !!ok }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? `  (${info})` : ''}`); };

await send('Runtime.enable'); await send('Page.enable');
await send('Page.addScriptToEvaluateOnNewDocument', { source: "try{localStorage.clear()}catch{}" });
await send('Page.navigate', { url: BASE + '#/' });
await waitFor("document.querySelector('#view h1')");
await sleep(400);

// 1. Ctrl+K opens the palette with suggestions; typing filters; Enter navigates.
await key('k', { code: 'KeyK', mods: 2 });
check('Ctrl+K opens the palette', await waitFor("document.querySelector('dialog.palette')?.open", 1500));
check('focus is in the search field', await js("document.activeElement?.classList.contains('palette__input')"));
check('empty query suggests the next item', await js("document.querySelectorAll('.palette__opt').length >= 4"));
await type('ohms law');
await sleep(150);
const first = await js("document.querySelector('.palette__opt.is-active .palette__title')?.textContent");
check('"ohms law" ranks Ohm\'s law first', first === "Ohm's law", first);
check('combobox points at the active option', await js("document.querySelector('.palette__input').getAttribute('aria-activedescendant') === 'pal-0'"));
await key('Enter');
check('Enter opens the lesson', await waitFor("location.hash === '#/lesson/ohms' && !!document.querySelector('#view h1')", 6000));
check('palette closed after choosing', !(await js("document.querySelector('dialog.palette').open")));
check('page change is announced', await waitFor("/Ohm|lesson/i.test(document.querySelector('[data-announcer]').textContent)", 2000),
  await js("document.querySelector('[data-announcer]').textContent"));

// 2. "/" opens it too; arrows move; Esc closes and keeps the route.
await js("document.activeElement?.blur(); document.body.focus()");
await key('/', { code: 'Slash', text: '/' });
check('"/" opens the palette', await waitFor("document.querySelector('dialog.palette')?.open", 1500));
await type('arc');
await waitFor("[...document.querySelectorAll('.palette__title')].some((t) => t.textContent === 'Arc')", 3000);
await key('ArrowDown');
check('ArrowDown moves the selection', await js("document.querySelector('.palette__input').getAttribute('aria-activedescendant') === 'pal-1'"));
await key('ArrowUp');
check('glossary terms are searchable', await js("document.querySelector('.palette__opt.is-active .palette__title')?.textContent === 'Arc'"));
await key('Escape');
check('Esc closes', await waitFor("!document.querySelector('dialog.palette').open", 1500));
check('Esc keeps the route', await js("location.hash === '#/lesson/ohms'"));

// 3. Glossary keeps its own "/" (focuses its search, not the palette).
await js("location.hash = '#/glossary'");
await waitFor("document.documentElement.dataset.route === 'glossary' && !!document.querySelector('#view input')", 6000);
await sleep(300);
await js("document.activeElement?.blur()");
await key('/', { code: 'Slash', text: '/' });
await sleep(200);
check('glossary "/" still focuses its own search', !(await js("document.querySelector('dialog.palette').open")) && await js("document.activeElement?.closest('#view') !== null && document.activeElement.tagName === 'INPUT'"));

// 4. Doubled / trailing slashes resolve to the right screen.
await js("location.hash = '#//'");
check('"#//" shows the course home', await waitFor("document.documentElement.dataset.route === 'home'", 4000));
await js("location.hash = '#/esu/'");
check('"#/esu/" shows the ESU model', await waitFor("document.documentElement.dataset.route === 'esu'", 6000));

// 5. Phone: the app bar name is not truncated and the search button is reachable.
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await js("location.hash = '#/'");
await waitFor("document.documentElement.dataset.route === 'home'");
await sleep(400);
const bar = await js(`(() => { const n = document.querySelector('.brand__name'); const r = n.getBoundingClientRect(); const s = document.querySelector('.appbar__search').getBoundingClientRect();
  return { clipped: [...n.querySelectorAll('*'), n].some((e) => e.scrollWidth > e.clientWidth + 1), overlap: r.right > s.left, searchVisible: s.width > 0 }; })()`);
check('phone: brand name not truncated', bar && !bar.clipped && !bar.overlap, JSON.stringify(bar));
check('phone: quick jump button visible', bar?.searchVisible);

check('no console errors or exceptions', errors.length === 0, errors.join(' | '));
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
ws.close();
quit(failed ? 1 : 0);
