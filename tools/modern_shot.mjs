#!/usr/bin/env node
// Headless screenshot of a 2026-edition route (Chrome DevTools protocol, no deps).
//
//   node tools/modern_shot.mjs <route> [options] out.png
//     <route>          '#/lesson/circuit', '/case/or1', 'lesson/circuit' or a full URL
//     --mobile         390x844 phone viewport (touch, mobile UA metrics)
//     --size WxH       viewport (default 1440x900)
//     --step n         lessons: jump to step n (1-based) before the shot (window.__lesson)
//     --play s         let the media play s seconds before the shot (default 0 = paused)
//     --question       lessons: open the current step's question (after --step)
//     --js 'expr'      evaluate an expression (awaited) after load, before the shot
//     --wait ms        extra settle time before the shot (default 1200)
//     --full           full-page screenshot
//     --theme light    force the light theme
//     --base URL       app base (default $AES_BASE or http://localhost:8767/modern/)
// Prints console errors/exceptions and failed requests; exits 1 if the page threw.
// Needs the dev server (node tools/serve.mjs or any static server on web/).

import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opt = { size: '1440x900', wait: 1200, play: 0 };
const pos = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--mobile') opt.mobile = true;
  else if (a === '--full') opt.full = true;
  else if (a === '--question') opt.question = true;
  else if (['--size', '--step', '--js', '--wait', '--theme', '--base', '--play'].includes(a)) opt[a.slice(2)] = args[++i];
  else pos.push(a);
}
if (pos.length < 2) { console.error('usage: modern_shot.mjs <route> [--mobile] [--step n] [--play s] [--question] [--js expr] [--full] out.png'); process.exit(2); }
const [route, out] = pos;
const base = opt.base || process.env.AES_BASE || 'http://localhost:8767/modern/';
const url = /^https?:/.test(route) ? route : `${base}${route.startsWith('#') ? route : `#/${route.replace(/^\/+/, '')}`}`;
let [W, H] = (opt.mobile ? '390x844' : opt.size).split('x').map(Number);

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
// Every run owns its browser: a fresh profile directory and a debugging port
// chosen by Chrome itself (port 0, read back from <profile>/DevToolsActivePort),
// so parallel runs can never attach to each other's page.
const prof = mkdtempSync(join(process.env.TMPDIR || tmpdir(), 'aes-shot-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${prof}`, `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const done = (code) => { try { chrome.kill(); } catch {} try { rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(code); };
setTimeout(() => { console.error('timeout'); done(3); }, 90000);

let target, port = 0;
for (let i = 0; i < 100 && !target; i++) {
  try {
    if (!port && existsSync(join(prof, 'DevToolsActivePort'))) port = Number(readFileSync(join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]) || 0;
    if (port) target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
  } catch {}
  if (!target) await sleep(150);
}
if (!target) { console.error('chrome did not start'); done(3); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const pend = new Map(); const problems = []; let threw = false;
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') { threw = true; problems.push(`EXCEPTION ${m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text}`.slice(0, 400)); }
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) problems.push(`console.${m.params.type}: ${m.params.args.map((a) => a.value ?? a.description).join(' ')}`.slice(0, 400));
  if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) problems.push(`HTTP ${m.params.response.status} ${m.params.response.url}`);
  if (m.method === 'Network.loadingFailed' && !m.params.canceled && m.params.type !== 'Media') problems.push(`FAILED ${m.params.errorText} (${m.params.type})`);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) problems.push(`eval: ${r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text}`); return r.result?.result?.value; };

await send('Runtime.enable'); await send('Network.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: opt.mobile ? 2 : 1, mobile: !!opt.mobile });
if (opt.mobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
if (opt.theme) await send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('aes2026.theme','${opt.theme}')}catch{}` });
// --step: the shot must show THAT step, so lessons do not auto-advance (a
// --play longer than the step would otherwise move on to the next one).
if (opt.step) await send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('aes2026.lesson.autoadvance','false')}catch{}` });
await send('Page.navigate', { url });
await sleep(1800);
if (opt.step) {
  await evaluate(`(async()=>{for(let i=0;i<40&&!window.__lesson;i++)await new Promise(r=>setTimeout(r,100)); window.__lesson?.goTo(${Number(opt.step) - 1}); })()`);
  await sleep(900);
}
if (opt.question) { await evaluate('window.__lesson?.enterQuestion()'); await sleep(600); }
// Confirm the page shows the intended route (and step) before the shot.
const want = new URL(url).hash || '#/';
const where = await evaluate(`({ hash: location.hash || '#/', step: window.__lesson?.state?.().i })`);
if (where?.hash !== want) problems.push(`WRONG PAGE: expected ${want}, page shows ${where?.hash}`);
if (+opt.play) { await evaluate(`(window.__case?.play?.(), document.querySelector('.ls-start:not([hidden])')?.click(), window.__aes?.audio?.resume?.(), document.querySelector('.ls-videohost video')?.play?.().catch(()=>{}))`); await sleep(+opt.play * 1000); }
if (opt.js) { const v = await evaluate(opt.js); if (v !== undefined) console.log('js:', JSON.stringify(v).slice(0, 500)); }
// Trigger lazy images, then back to top (unless the script scrolled on purpose).
if (opt.full) {
  const h = await evaluate('document.documentElement.scrollHeight');
  for (let y = 0; y < h; y += H / 2) { await evaluate(`scrollTo(0,${y})`); await sleep(100); }
  await evaluate('scrollTo(0,0)');
}
await sleep(+opt.wait);
const params = { format: 'png' };
if (opt.full) { const h = await evaluate('document.documentElement.scrollHeight'); params.captureBeyondViewport = true; params.clip = { x: 0, y: 0, width: W, height: h, scale: 1 }; }
const shot = await send('Page.captureScreenshot', params);
writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
const after = await evaluate(`({ hash: location.hash || '#/', step: window.__lesson?.state?.().i })`);
if (opt.step && after?.step != null && after.step !== Number(opt.step) - 1) problems.push(`WRONG STEP: expected step ${opt.step}, page shows step ${after.step + 1}`);
if (after?.hash !== want) problems.push(`WRONG PAGE at capture: expected ${want}, page shows ${after?.hash}`);
for (const p of problems) console.log(p);
console.log(`${out} ${W}x${H}${opt.full ? ' full' : ''} ${url}${after?.step != null ? ` (step ${after.step + 1})` : ''}`);
ws.close();
done(threw ? 1 : 0);
