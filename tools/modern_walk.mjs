#!/usr/bin/env node
// Headless behaviour walk of every lesson and case route of the 2026 edition
// (Chrome DevTools protocol, no dependencies). Prints a pass/fail table.
//
//   node tools/modern_walk.mjs                     all lesson + case routes of the catalog
//   node tools/modern_walk.mjs ohms or1 waveforms  only these slugs
//   options:
//     --rate n        playback rate for the run-through (default 8; Chrome caps at 16)
//     --lessons | --cases   only one kind
//     --shots DIR     also screenshot every lesson step at 1440x900 and 390x844
//                     (+ the question state of question steps) into DIR, and
//                     report layout problems found in the DOM (small text on
//                     phones, text leaving the stage, captions over the heading)
//     --no-run        skip the run-through (static + media + keyboard checks only)
//     --base URL      app base (default $AES_BASE or http://localhost:8767/modern/)
//     --json FILE     write the full results as JSON
//
// Lesson checks (columns of the table):
//   load   the route mounts the lesson player (no placeholder), no console errors/exceptions
//   media  every narration clip / video of every step answers HTTP 200/206 and its
//          media duration matches the module (clips +-0.1 s; video >= video.dur)
//   caps   captions/beats lie inside their clip (video) durations
//   keys   every question can be completed with the keyboard (focus + Enter/Space)
//   run    auto-advance at --rate from step 1 reaches the last step and completes;
//          questions are answered by keyboard, hold steps continued with ArrowRight
//   done   the catalog progress id is marked done (localStorage)
//   nav    previous/next topic cards follow catalog.sequence() (into the exams)
//   errs   console errors / exceptions / failed requests during the whole walk
// Case checks: load, media, run (play to the end at --rate, gates passed), done, nav, errs.
// Exit code 1 if any check failed.
// Needs the dev server (node tools/serve.mjs 8767 or any static server on web/).

import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = { rate: 8 };
const only = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (['--rate', '--shots', '--base', '--json'].includes(a)) opt[a.slice(2)] = args[++i];
  else if (a.startsWith('--')) opt[a.slice(2)] = true;
  else only.push(a);
}
const RATE = Math.min(16, Number(opt.rate) || 8);
const BASE = opt.base || process.env.AES_BASE || 'http://localhost:8767/modern/';
const cat = await import(pathToFileURL(join(ROOT, 'web/modern/content/catalog.js')).href);
const seq = cat.sequence();
const routes = seq.map((e, i) => ({ e, i, route: e.item.route || '' }))
  .filter((r) => /^#\/(lesson|case)\//.test(r.route))
  .map((r) => ({ ...r, kind: r.route.split('/')[1], slug: r.route.split('/')[2] }))
  .filter((r) => !only.length || only.includes(r.slug) || only.includes(r.e.item.id))
  .filter((r) => !(opt.lessons && r.kind !== 'lesson') && !(opt.cases && r.kind !== 'case'));
if (!routes.length) { console.error('no matching routes'); process.exit(2); }
if (opt.shots) mkdirSync(opt.shots, { recursive: true });

/* ------------------------------------------------------------------ browser */
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const prof = mkdtempSync(join(process.env.TMPDIR || tmpdir(), 'aes-walk-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const quit = (code) => { try { chrome.kill(); } catch {} try { rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(code); };
process.on('SIGINT', () => quit(130));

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
let msgId = 0; const pend = new Map();
let log = [];          // problems of the current route
const media = new Map(); // url -> status (current route)
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  const p = m.params;
  if (m.method === 'Runtime.exceptionThrown') log.push(`exception: ${p.exceptionDetails?.exception?.description || p.exceptionDetails?.text}`.slice(0, 300));
  if (m.method === 'Runtime.consoleAPICalled' && p.type === 'error') log.push(`console.error: ${p.args.map((a) => a.value ?? a.description).join(' ')}`.slice(0, 300));
  if (m.method === 'Network.responseReceived') {
    const u = p.response.url;
    if (/\/(assets|video)\//.test(u)) media.set(u, p.response.status);
    if (p.response.status >= 400) log.push(`HTTP ${p.response.status} ${u}`);
  }
  if (m.method === 'Network.loadingFailed' && !p.canceled && p.type !== 'Media') log.push(`request failed: ${p.errorText} (${p.type})`);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++msgId; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text);
  return r.result?.result?.value;
};
const key = async (k, code = k) => {
  const vk = { Enter: 13, ' ': 32, ArrowRight: 39, ArrowLeft: 37, Tab: 9 }[k];
  for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: k, code: code === ' ' ? 'Space' : code, windowsVirtualKeyCode: vk, text: type === 'keyDown' && (k === 'Enter' || k === ' ') ? (k === 'Enter' ? '\r' : ' ') : undefined });
};
await send('Runtime.enable'); await send('Network.enable'); await send('Page.enable');
await send('Network.setCacheDisabled', { cacheDisabled: false });
const viewport = async (mobile) => {
  await send('Emulation.setDeviceMetricsOverride', mobile ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setTouchEmulationEnabled', { enabled: !!mobile, maxTouchPoints: mobile ? 5 : 1 });
};
await viewport(false);
let nav = 0;
async function open(route, { rate = RATE, auto = true } = {}) {
  // a real page load per route (fresh player state); progress is reset
  await send('Page.navigate', { url: 'about:blank' });
  await sleep(150);
  await send('Page.navigate', { url: `${BASE}?walk=${++nav}${route}` });
  await sleep(300);
  await ev(`(()=>{ try { localStorage.clear(); localStorage.setItem('aes2026.narration.rate', '${rate}'); localStorage.setItem('aes2026.lesson.autoadvance', '${auto}');
    localStorage.setItem('aes2026.player.v1', JSON.stringify({ rate: ${rate}, autoplay: true, captions: true, volume: 1, muted: true })); } catch {} })()`);
  await send('Page.reload', {});
  for (let i = 0; i < 60; i++) {
    await sleep(150);
    const ok = await ev(`!!(window.__lesson || window.__case || document.querySelector('.placeholder'))`).catch(() => false);
    if (ok) break;
  }
  await sleep(250);
}

/* ------------------------------------------------------------------ in-page helpers */
// Media probe: loads each URL's metadata and returns its duration (or an error).
const PROBE = `async (urls, video) => Promise.all(urls.map((u) => new Promise((res) => {
  const m = document.createElement(video ? 'video' : 'audio'); m.preload = 'metadata'; m.muted = true;
  const t = setTimeout(() => res({ u, err: 'timeout' }), 15000);
  m.onloadedmetadata = () => { clearTimeout(t); res({ u, dur: m.duration }); m.removeAttribute('src'); m.load(); };
  m.onerror = () => { clearTimeout(t); res({ u, err: 'media error ' + (m.error && m.error.code) }); };
  m.src = u;
})))`;

// Layout heuristics inside the stage (and the slide panel) of the current step.
const LAYOUT = `(() => {
  const stage = document.querySelector('.ls-stage'); if (!stage) return [];
  const frame = stage.querySelector('.ls-frame'); const fr = frame.getBoundingClientRect();
  const mobile = innerWidth < 761, out = [];
  const vis = (el) => { const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') return false; let n = el; while (n && n !== frame) { const c = getComputedStyle(n); if (+c.opacity < 0.05 || c.display === 'none' || c.visibility === 'hidden') return false; n = n.parentElement || n.parentNode?.host; } const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const textEls = [...frame.querySelectorAll('*')].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && !el.closest('.ls-start, .ls-complete, .visually-hidden, [aria-hidden=true] title, .arch__tags'));
  for (const el of textEls) {
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    const t = el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 40);
    const ctm = el instanceof SVGElement && el.getScreenCTM ? el.getScreenCTM() : null;
    const fs = parseFloat(getComputedStyle(el).fontSize) * (ctm ? Math.hypot(ctm.a, ctm.b) : 1);
    // subscripts may be 8 px; lettering on drawn instrument faces is part of the picture
    const sub = el.matches('sub, sup, tspan[dy]') || /(^|[-_ ])sub($| )/.test(el.getAttribute('class') || '');
    if (mobile && fs < (sub ? 8 : 11) && !el.closest('.ls-step-kicker, .ec-meter, .cap-meter, .ls-panel-lab')) out.push({ kind: 'small', px: +fs.toFixed(1), t, cls: String(el.getAttribute('class') || el.tagName).split(' ')[0] });
    if ((r.right > fr.right + 2 || r.left < fr.left - 2 || r.bottom > fr.bottom + 2 || r.top < fr.top - 2) && !el.closest('.ls-panel-lab')) out.push({ kind: 'outside', t });
  }
  // captions over the heading or over labels (desktop: the caption chip is on the picture)
  const cc = stage.querySelector('.ls-cc__text');
  const head = stage.querySelector('.ls-frame__head');
  const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  if (!mobile && cc && cc.textContent.trim() && stage.classList.contains('has-cc') && !stage.classList.contains('cc-off')) {
    const rects = [...cc.getClientRects()];
    const hr = head.getBoundingClientRect();
    if (rects.some((r) => hit(r, hr))) out.push({ kind: 'cc-heading' });
    const labels = textEls.filter((el) => !el.closest('.ls-cc, .ls-frame__head') && el.closest('.ls-scene:not(.is-leaving)') && vis(el));
    for (const el of labels) { const r = el.getBoundingClientRect(); if (rects.some((c) => hit(c, r))) { out.push({ kind: 'cc-label', t: el.textContent.trim().slice(0, 30) }); break; } }
  }
  // the heading over scene labels / the archival picture
  const hr = head.getBoundingClientRect();
  const av = stage.querySelector('.ls-videohost:not([hidden]) .arch-frame'); if (av && hit(av.getBoundingClientRect(), hr)) out.push({ kind: 'video-heading' });
  const sc = stage.querySelector('.ls-scene:not(.is-leaving)');
  if (!sc && !stage.querySelector('.ls-videohost:not([hidden])') && !stage.dataset.scene) out.push({ kind: 'empty-stage' });
  for (const img of frame.querySelectorAll('img')) if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) out.push({ kind: 'broken-img', t: img.getAttribute('src').slice(-40) });
  return out;
})()`;

/* ------------------------------------------------------------------ lesson walk */
const fmtStep = (i) => `s${i + 1}`;
async function walkLesson(r) {
  const res = { route: r.route, kind: 'lesson', steps: 0, checks: {}, notes: [] };
  const fail = (c, msg) => { res.checks[c] = false; if (res.notes.length < 14) res.notes.push(`${c}: ${msg}`); };
  const pass = (c) => { if (res.checks[c] !== false) res.checks[c] = true; };
  log = []; media.clear();
  await open(r.route);
  const ok = await ev('!!window.__lesson');
  if (!ok) { fail('load', 'lesson player did not mount (placeholder?)'); return res; }
  pass('load');
  // Static data from the module.
  const L = await ev(`(() => { const l = window.__lesson; const L = l.lesson; return { id: L.id, steps: L.steps.map((s) => ({ id: s.id, clips: s.clips || [], pre: s.preIfUnanswered || null, video: s.video ? { src: s.video.src, dur: s.video.dur, captions: s.video.captions || [], beats: s.video.beats || [] } : null, q: s.question ? { type: s.question.type || (s.question.hotspots ? 'hotspot' : 'choice'), answer: s.question.answer, items: s.question.items, targets: s.question.targets, confirm: s.question.confirm || null, hotspots: (s.question.hotspots || []).map((h) => h.key) } : null, hold: !!s.hold })), clips: Object.fromEntries(Object.entries(L.clips || {}).map(([k, c]) => [k, { snd: c.snd, dur: c.dur, cues: c.cues || [], beats: c.beats || [] }])), progressId: l.progressId }; })()`);
  res.steps = L.steps.length;
  // caps: captions/beats within durations
  for (const [k, c] of Object.entries(L.clips)) {
    for (const q of c.cues) if (q[0] < -0.01 || q[1] > c.dur + 0.06 || q[1] < q[0]) fail('caps', `clip ${k} cue ${q[0]}-${q[1]} outside 0-${c.dur}`);
    for (const b of c.beats) if (b[0] < -0.01 || b[0] > c.dur + 0.06) fail('caps', `clip ${k} beat ${b[1]}@${b[0]} outside 0-${c.dur}`);
  }
  L.steps.forEach((s, i) => { if (s.video) for (const q of s.video.captions) if (q[0] < -0.01 || q[1] > s.video.dur + 0.12 || q[1] < q[0]) fail('caps', `${fmtStep(i)} video caption ${q[0]}-${q[1]} outside 0-${s.video.dur}`); });
  pass('caps');
  // media: probe every clip and video
  const used = new Set(L.steps.flatMap((s) => [...s.clips, ...(s.pre ? [s.pre] : []), ...(s.q?.confirm ? [s.q.confirm] : [])]));
  const audioUrls = [...used].map((k) => L.clips[k]).filter(Boolean).map((c) => `../assets/${c.snd}`);
  const vids = L.steps.filter((s) => s.video).map((s) => s.video);
  const pa = await ev(`(${PROBE})(${JSON.stringify(audioUrls)}, false)`);
  const pv = await ev(`(${PROBE})(${JSON.stringify(vids.map((v) => `../video/${v.src}`))}, true)`);
  for (const k of used) {
    const c = L.clips[k]; if (!c) { fail('media', `unknown clip ${k}`); continue; }
    const p = pa.find((x) => x.u.endsWith(c.snd));
    if (!p || p.err) fail('media', `clip ${k} ${c.snd}: ${p?.err || 'no result'}`);
    else if (Math.abs(p.dur - c.dur) > 0.1) fail('media', `clip ${k} dur ${c.dur} != media ${p.dur.toFixed(3)}`);
  }
  for (const v of vids) {
    const p = pv.find((x) => x.u.endsWith(v.src));
    if (!p || p.err) fail('media', `video ${v.src}: ${p?.err || 'no result'}`);
    else if (p.dur < v.dur - 0.15) fail('media', `video ${v.src} media ${p.dur.toFixed(2)} s shorter than video.dur ${v.dur}`);
  }
  pass('media');

  // keys: every question completed by keyboard
  for (let i = 0; i < L.steps.length; i++) {
    const q = L.steps[i].q; if (!q) continue;
    await ev(`window.__lesson.goTo(${i})`); await sleep(150);
    await ev('window.__lesson.enterQuestion()'); await sleep(200);
    const okq = await keyAnswer(q);
    const st = await ev('window.__lesson.state()');
    if (!okq || !st.confirmed) fail('keys', `${fmtStep(i)} ${q.type} question not completed by keyboard${okq ? '' : ' (no focusable control)'}`);
  }
  pass('keys');

  // shots + layout heuristics
  if (opt.shots) await shotLesson(r, L, res, fail);

  // run-through: auto-advance from step 1 at RATE
  if (!opt['no-run']) {
    await open(r.route);
    const total = await ev(`window.__lesson.steps.reduce((a, s) => a + (s.video ? s.video.dur : (s.clips || []).reduce((b, k) => b + (window.__lesson.lesson.clips[k]?.dur || 0), 0)), 0)`);
    await ev('window.__lesson.goTo(0, { autoplay: true })');
    const limit = Date.now() + 20000 + (total / RATE) * 1000 * 2.2 + L.steps.length * 4000;
    let last = -1, stuck = Date.now();
    for (;;) {
      await sleep(250);
      const st = await ev('window.__lesson.state()');
      if (st.completed) break;
      if (st.i !== last) { last = st.i; stuck = Date.now(); }
      if (st.qmode) { const q = L.steps[st.i].q; await keyAnswer(q); continue; }
      if (st.holding || st.kind === 'none') { await ev('document.activeElement?.blur?.()'); await key('ArrowRight'); continue; }
      if (st.audio === 'paused' && !st.started) { await ev(`document.querySelector('.ls-start:not([hidden])')?.click()`); }
      if (Date.now() - stuck > 12000 + (L.steps[st.i] ? 0 : 0) && st.audio !== 'playing' && st.audio !== 'loading') { fail('run', `stuck on ${fmtStep(st.i)} (audio ${st.audio}, t ${st.t?.toFixed?.(1)}/${st.dur?.toFixed?.(1)})`); break; }
      if (Date.now() > limit) { fail('run', `timeout on ${fmtStep(st.i)}`); break; }
    }
    pass('run');
    const done = await ev(`(() => { try { const p = JSON.parse(localStorage.getItem('aes2026.progress.v1') || '{}'); const v = p['${L.progressId}'] ?? p.items?.['${L.progressId}']; return !!(v && (v === true || v.done)); } catch { return null; } })()`);
    const done2 = await ev(`window.__aes?.progress?.isDone?.('${L.progressId}')`);
    if (!(done || done2)) fail('done', `progress ${L.progressId} not marked done`); else pass('done');
  }

  // nav: previous/next cards follow the catalog sequence
  await checkNav(r, res, fail, pass, '.ls-navcard--prev', '.ls-navcard--next');
  if (log.length) { fail('errs', [...new Set(log)].slice(0, 3).join(' | ')); } else pass('errs');
  return res;
}

async function keyAnswer(q) {
  // Focus the control that answers, then press Enter (or Space) like a keyboard user.
  const press = async (sel, k = 'Enter') => {
    const ok = await ev(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el || el.disabled || el.tabIndex < 0 || !el.getClientRects().length) return false; el.focus(); return document.activeElement === el; })()`);
    if (process.env.WALK_DEBUG) console.log('  press', sel, ok, await ev(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); return el ? [el.disabled, el.tabIndex, el.getClientRects().length, document.activeElement?.className] : 'missing'; })()`));
    if (ok) { await key(k); await sleep(120); }
    return ok;
  };
  if (q.type === 'hotspot') return press(`.ls-hot[data-hot="${q.answer}"]`);
  if (q.type === 'choice' || q.type === 'truefalse') return press(`.ls-opt[data-opt="${String(q.answer)}"]`, ' ');
  if (q.type === 'explore') { for (const h of q.hotspots) await press(`.ls-hot[data-hot="${h}"]`); return press('[data-act="explored"]'); }
  if (q.type === 'match') {
    for (const t of q.targets) {
      if (!(await press(`.ls-chip[data-item="${q.answer[t.id]}"]`))) return false;
      if (!(await press(`.ls-slot[data-slot="${t.id}"]`))) return false;
    }
    return press('[data-act="check"]');
  }
  return false;
}

async function shotLesson(r, L, res, fail) {
  for (const mobile of [false, true]) {
    await viewport(mobile);
    await open(r.route, { auto: false });
    for (let i = 0; i < L.steps.length; i++) {
      await ev(`window.__lesson.goTo(${i})`);
      const st = await ev('window.__lesson.state()');
      const t = st.dur ? st.dur * 0.72 : 0;
      if (t) await ev(`window.__lesson.seek(${t})`);
      await sleep(st.kind === 'video' ? 1400 : 900);
      const where = await ev('({ hash: location.hash, i: window.__lesson.state().i })');
      if (!where.hash.endsWith(r.route.slice(1)) || where.i !== i) { fail('shots', `wrong page/step for ${fmtStep(i)}: ${where.hash} ${where.i}`); continue; }
      const issues = await ev(LAYOUT);
      (res.layout ||= []).push(...issues.map((x) => ({ ...x, step: i + 1, mobile })));
      const small = issues.filter((x) => x.kind === 'small');
      if (small.length) fail(`layout${mobile ? '-m' : ''}`, `${fmtStep(i)} ${small.length} text(s) under 11 px, e.g. ${small.slice(0, 3).map((x) => `"${x.t}" ${x.px}px .${x.cls}`).join(', ')}`);
      for (const x of issues.filter((y) => y.kind !== 'small')) fail(`layout${mobile ? '-m' : ''}`, `${fmtStep(i)} ${x.kind}${x.t ? ` "${x.t}"` : ''}`);
      await capture(join(opt.shots, `${r.slug}-${String(i + 1).padStart(2, '0')}${mobile ? '-m' : ''}.png`), mobile);
      if (L.steps[i].q) {
        await ev('window.__lesson.enterQuestion()'); await sleep(500);
        await capture(join(opt.shots, `${r.slug}-${String(i + 1).padStart(2, '0')}q${mobile ? '-m' : ''}.png`), mobile);
      }
    }
  }
  await viewport(false);
}
async function capture(file, mobile) {
  // desktop: viewport; phone: the stage card + slide (scrolled into view, full height of the card)
  let params = { format: 'png' };
  if (mobile) {
    const box = await ev(`(() => { const c = document.querySelector('.ls-card'); c.scrollIntoView({ block: 'start' }); const r = c.getBoundingClientRect(); return { x: 0, y: r.top + scrollY, w: innerWidth, h: Math.min(r.height, 2400) }; })()`);
    await sleep(200);
    params = { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: box.y, width: box.w, height: box.h, scale: 1 } };
  } else {
    await ev(`(() => { const c = document.querySelector('.ls-card'); window.scrollTo(0, Math.max(0, c.getBoundingClientRect().top + scrollY - 90)); })()`);
    await sleep(150);
  }
  const shot = await send('Page.captureScreenshot', params);
  writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
}

async function checkNav(r, res, fail, pass, prevSel, nextSel) {
  const want = { prev: seq[r.i - 1]?.item.route || '#/', next: seq[r.i + 1]?.item.route || '#/' };
  const got = await ev(`({ prev: document.querySelector('${prevSel}')?.getAttribute('href'), next: document.querySelector('${nextSel}')?.getAttribute('href') })`);
  if (got.prev == null && got.next == null) { res.checks.nav = 'n/a'; return; }
  if (got.prev !== want.prev) fail('nav', `prev ${got.prev} != catalog ${want.prev}`);
  if (got.next !== want.next) fail('nav', `next ${got.next} != catalog ${want.next}`);
  pass('nav');
}

/* ------------------------------------------------------------------ case walk */
async function walkCase(r) {
  const res = { route: r.route, kind: 'case', steps: 0, checks: {}, notes: [] };
  const fail = (c, msg) => { res.checks[c] = false; if (res.notes.length < 10) res.notes.push(`${c}: ${msg}`); };
  const pass = (c) => { if (res.checks[c] !== false) res.checks[c] = true; };
  log = []; media.clear();
  // The case player's own top speed is 2x (its "watched" bookkeeping is made for
  // the rates its UI offers), so cases run at min(--rate, 2).
  const CRATE = Math.min(RATE, 2);
  await open(r.route, { rate: CRATE });
  if (!(await ev('!!window.__case'))) { fail('load', 'case player did not mount'); return res; }
  pass('load');
  const info = await ev(`window.__case.chapters.map((c) => ({ id: c.id, kind: c.kind, dur: c.dur, src: c.el?.currentSrc || c.el?.src || '' }))`);
  res.steps = info.length;
  const topicId = r.e.item.id;
  if (!opt['no-run']) {
    await ev('window.__case.play()');
    const st0 = await ev('window.__case.state()');
    const limit = Date.now() + 20000 + ((st0.total || 0) / CRATE) * 1000 * 1.6 + info.length * 4000;
    let lastT = -1, stuck = Date.now();
    for (;;) {
      await sleep(300);
      const st = await ev('window.__case.state()');
      if (st.gateOpen) { await ev('window.__case.passGate()'); continue; }
      const doneNow = await ev(`window.__aes.progress.isDone('${topicId}')`);
      if (doneNow) break;
      if (Math.abs(st.t - lastT) > 0.01) { lastT = st.t; stuck = Date.now(); }
      if (Date.now() - stuck > 8000) { await ev('window.__case.play()'); if (Date.now() - stuck > 16000) { fail('run', `stuck at ${st.t?.toFixed?.(1)} s, chapter ${st.chapter + 1}/${info.length}`); break; } }
      if (Date.now() > limit) { fail('run', `timeout at ${st.t?.toFixed?.(1)} s`); break; }
    }
    pass('run');
    if (await ev(`window.__aes.progress.isDone('${topicId}')`)) pass('done'); else fail('done', `progress ${topicId} not marked done`);
  }
  const bad = [...media].filter(([, s]) => s >= 400);
  if (bad.length) fail('media', bad.map(([u, s]) => `${s} ${u.split('/').pop()}`).join(', ')); else pass('media');
  await checkNav(r, res, fail, pass, '.cs-navcard--prev', '.cs-navcard--next a, a.cs-navcard--next');
  if (log.length) fail('errs', [...new Set(log)].slice(0, 3).join(' | ')); else pass('errs');
  return res;
}

/* ------------------------------------------------------------------ run + table */
const results = [];
const COLS = ['load', 'media', 'caps', 'keys', 'run', 'done', 'nav', 'errs'];
for (const r of routes) {
  const t0 = Date.now();
  let res;
  try { res = r.kind === 'lesson' ? await walkLesson(r) : await walkCase(r); } catch (e) { res = { route: r.route, kind: r.kind, steps: 0, checks: { load: false }, notes: [`crash: ${String(e.message).slice(0, 200)}`] }; }
  res.secs = Math.round((Date.now() - t0) / 1000);
  results.push(res);
  const cells = COLS.map((c) => (res.checks[c] === true ? 'ok' : res.checks[c] === false ? 'FAIL' : res.checks[c] === 'n/a' ? 'n/a' : '-'));
  const extra = Object.keys(res.checks).filter((c) => !COLS.includes(c) && res.checks[c] === false).map((c) => `${c}:FAIL`);
  console.log(`${r.route.padEnd(32)} ${String(res.steps).padStart(3)}  ${cells.map((c) => c.padEnd(5)).join('')}${extra.join(' ')}  ${res.secs}s`);
  for (const n of res.notes) console.log(`    ${n}`);
}
const failed = results.filter((r) => Object.values(r.checks).includes(false));
const steps = results.filter((r) => r.kind === 'lesson').reduce((a, r) => a + r.steps, 0);
const chs = results.filter((r) => r.kind === 'case').reduce((a, r) => a + r.steps, 0);
console.log(`\n${results.length} routes (${steps} lesson steps, ${chs} case chapters): ${results.length - failed.length} passed, ${failed.length} with failures.`);
if (opt.json) writeFileSync(opt.json, JSON.stringify(results, null, 2));
ws.close();
quit(failed.length ? 1 : 0);
