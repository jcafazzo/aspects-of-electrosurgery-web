// App shell: hash router, screen lifecycle, shared ctx.
//
// Screen contract (screens/*.js):
//   export function mount(root, ctx) { ...; return () => { /* cleanup */ }; }
//   (or `async function mount` resolving to the cleanup; the router awaits it
//   before focusing the first <h1>; a rejection shows the placeholder)
//   export const title = 'Optional document title';      (optional)
// `root` is an empty <div class="screen"> inside <main id="view">.
// The router stops narration and calls the cleanup on every route change.

import { createProgress } from './lib/progress.js';
import { createNarration } from './lib/narration.js';
import { icon, mark } from './lib/icons.js';
import { findByRoute, areas, areaStart } from './content/catalog.js';
import { createPalette } from './lib/palette.js';

const ASSETS = '../assets/';
// The 2026 edition plays cleaned copies of the 1998 sound (tools/modern_audio.sh):
// narration from ./audio/<hash>.m4a, footage from ./video/ (same picture, cleaned
// soundtrack). Images, and the generator tones (ctx.rawAsset), stay original.
const VIDEO = 'video/';
const asset = (h) => (/\.wav$/i.test(h) ? 'audio/' + h.replace(/\.wav$/i, '.m4a') : ASSETS + h);
const DATA = '../data/';

const progress = createProgress();
const audio = createNarration(asset);
const dataCache = new Map();

// Route table. `load` returns a module promise; `fallback` names the
// placeholder copy used while the screen does not exist yet.
// Placeholder copy for a not-yet-authored lesson/case topic, from the catalog.
const topicFallback = (type, generic) => (params) => {
  const e = findByRoute(type, params[0]);
  if (!e) return generic;
  const mv = e.item.movies || [];
  return {
    kicker: [e.area?.name, e.module?.title].filter(Boolean).join(' \u00b7 ') || generic.kicker,
    title: e.item.title,
    body: `${generic.body} This topic re-presents the 1998 movie${mv.length > 1 ? 's' : ''} ${mv.length > 5 ? `${mv[0]}\u2013${mv[mv.length - 1]}` : mv.length > 1 ? `${mv.slice(0, -1).join(', ')} and ${mv[mv.length - 1]}` : mv[0]}.`,
    original: mv[0],
  };
};

const routes = [
  { name: 'home', re: /^\/?$/, load: () => import('./screens/home.js') },
  { name: 'lesson', re: /^\/lesson\/([\w-]+)$/, load: () => import('./screens/lesson.js'),
    fallback: topicFallback('lesson', { kicker: 'Lesson', title: 'Narrated lesson', body: 'The narrated lesson re-sets the original slides and narration as a readable, scrubbable lesson with synchronised diagrams.' }) },
  { name: 'esu', re: /^\/esu$/, load: () => import('./screens/esu.js'),
    fallback: { kicker: 'Biomed Lab', title: 'Interactive ESU model', body: 'A live model of a conventional electrosurgical unit: set the mode and power, key the handpiece and watch the output waveform and duty cycle change.' } },
  { name: 'quiz', re: /^\/quiz(?:\/([\w-]+))?$/, load: () => import('./screens/quiz.js'),
    fallback: { kicker: 'Exam', title: 'Self-assessment', body: 'The three end-of-area exams from the 1998 disc, with explanations for every answer.' } },
  { name: 'case', re: /^\/case\/([\w-]+)$/, load: () => import('./screens/case.js'),
    fallback: topicFallback('case', { kicker: 'Operating Room', title: 'Video case', body: 'Original operating-room footage with chaptered narration and the original on-screen text as key points.' }) },
  // Reference screens: written separately (screens/glossary.js, screens/reference.js).
  { name: 'glossary', re: /^\/glossary(?:\/([\w-]+))?$/, load: () => import('./screens/glossary.js'),
    fallback: { kicker: 'Reference', title: 'Glossary', body: 'The 1998 glossary of electrosurgical terms (TERMS), searchable and linked from every lesson.' } },
  { name: 'bibliography', re: /^\/(bibliography)$/, load: () => import('./screens/reference.js'),
    fallback: { kicker: 'Reference', title: 'Bibliography', body: 'The bibliography of the 1998 disc (BIB1).' } },
  { name: 'credits', re: /^\/(credits)$/, load: () => import('./screens/reference.js'),
    fallback: { kicker: 'About', title: 'Credits', body: 'Aspects of Electrosurgery was originally published in 1998 by Medical Engineering, The Toronto Hospital. The original credits (CREDITS, with its closing video) will be reproduced here.' } },
];
const pages = {
  about: { kicker: 'About', title: 'About this edition', body: 'This preview re-presents the original 1998 content, narration and video in a modern, accessible web app. The faithful rebuild of the original remains available.' },
};

const ctx = {
  navigate: (hash) => { location.hash = hash.startsWith('#') ? hash : '#' + hash; },
  assets: asset,
  rawAsset: (hash) => ASSETS + hash,
  video: (name) => VIDEO + name,
  /** Fetch ../data/<MOVIE>.json (cached). */
  data: (movie) => {
    const key = movie.toUpperCase();
    if (!dataCache.has(key)) dataCache.set(key, fetch(`${DATA}${key}.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }));
    return dataCache.get(key);
  },
  progress,
  audio,
  icon,
  params: [],
  route: 'home',
  /** Hash of the previous screen ('#/lesson/ohms'), or null on first load:
   *  reference screens (glossary, bibliography, credits) offer "Back" to it. */
  prevRoute: null,
  reducedMotion: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
};

const view = document.getElementById('view');
let cleanup = null;
let seq = 0;

function placeholder(root, info, missing) {
  root.innerHTML = `
    <section class="placeholder wrap">
      <p class="kicker">${info.kicker}</p>
      <h1 class="placeholder__title">${info.title}</h1>
      <p class="placeholder__body">${info.body}</p>
      ${missing === null ? '' : `<p class="placeholder__note">${icon('clock', { size: 18 })}<span>${missing ? 'Coming in the full build.' : 'This page is a placeholder in the preview.'}</span></p>`}
      <div class="placeholder__actions">
        <a class="btn btn--primary" href="#/">${icon('arrowLeft', { size: 18 })}<span>Back to the course</span></a>
        <a class="btn btn--ghost" href="../1998/${info.original ? `?m=${info.original}` : ''}">${icon('disc', { size: 18 })}<span>Open the 1998 original</span></a>
      </div>
    </section>`;
  document.title = `${info.title} - Aspects of Electrosurgery`;
  return () => {};
}

let currentHash = null;
/** '#//lesson/ohms/' -> '/lesson/ohms' (doubled or trailing slashes from
 *  hand-typed or older links); '' -> '/'. */
export const normPath = (hash) => {
  let p = '';
  try { p = decodeURIComponent(String(hash || '').replace(/^#/, '')); } catch { p = String(hash || '').replace(/^#/, ''); }
  p = ('/' + p).replace(/\/{2,}/g, '/');
  return p.length > 1 ? p.replace(/\/+$/, '') : '/';
};

const html = document.documentElement;
const announcer = document.querySelector('[data-announcer]');
const canTransition = () => typeof document.startViewTransition === 'function' && !ctx.reducedMotion() && !document.hidden;

async function render() {
  const my = ++seq;
  const path = normPath(location.hash);
  const hash = `#${path}`;
  if (currentHash !== null && currentHash !== hash) ctx.prevRoute = currentHash;
  currentHash = hash;
  try { cleanup?.(); } catch (e) { console.error(e); }
  cleanup = null;
  audio.stop();

  const root = document.createElement('div');
  root.className = 'screen';

  let route = null, m = null;
  for (const r of routes) { m = path.match(r.re); if (m) { route = r; break; } }
  const pageKey = path.replace(/^\//, '');
  ctx.params = m ? m.slice(1).filter(Boolean) : [];
  ctx.route = route?.name || pageKey || 'notfound';
  document.documentElement.dataset.route = ctx.route;
  document.querySelectorAll('[data-nav]').forEach((a) => { if (a.dataset.nav === ctx.route) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });

  // Slow routes (first visit, big data JSON) show the bar; fast ones never flash it.
  const slow = setTimeout(() => { if (my === seq) html.dataset.loading = ''; }, 140);
  const settle = () => { clearTimeout(slow); if (my === seq) delete html.dataset.loading; };

  let mod = null;
  if (route) {
    try { mod = await route.load(); } catch (e) { if (route.name === 'home') console.error(e); mod = null; }
  }
  if (my !== seq) return; // a newer navigation won

  const fallback = () => (typeof route.fallback === 'function' ? route.fallback(ctx.params) : route.fallback) || pages.about;
  // Swap (and the synchronous part of mount) inside a view transition when
  // supported: the old screen fades out while the new one rises in.
  let result = null, mountError = null;
  const swap = () => {
    view.replaceChildren(root);
    if (mod?.mount) {
      if (mod.title) document.title = `${mod.title} - Aspects of Electrosurgery`;
      try { result = mod.mount(root, ctx); } catch (e) { mountError = e; }
    }
  };
  if (render.didFirst && canTransition()) {
    html.dataset.vt = '';
    const vt = document.startViewTransition(swap);
    // A newer navigation skips this transition: ready/finished then reject (harmless).
    vt.ready.catch(() => {});
    vt.finished.catch(() => {}).finally(() => { if (my === seq) delete html.dataset.vt; });
    try { await vt.updateCallbackDone; } catch (e) { if (!view.contains(root)) swap(); }
  } else swap();

  if (mod?.mount) {
    try {
      if (mountError) throw mountError;
      if (result && typeof result.then === 'function') result = await result;
    } catch (e) {
      if (my !== seq) return;
      if (!/Failed to fetch dynamically imported module|Importing a module script failed|not in the catalog|error loading dynamically imported module/i.test(String(e?.message))) console.error(e);
      root.replaceChildren();
      result = placeholder(root, fallback(), true);
    }
    if (my !== seq) { try { if (typeof result === 'function') result(); } catch (e) { console.error(e); } return; }
    cleanup = typeof result === 'function' ? result : null;
  } else if (route) {
    cleanup = placeholder(root, fallback(), true);
  } else {
    cleanup = placeholder(root, pages[pageKey] || { kicker: 'Not found', title: 'That page is not part of the course', body: 'The link may be from an older build. Head back to the course to continue.' }, pages[pageKey] ? false : null);
  }

  settle();
  // Focus management for screen readers / keyboard users, without scroll jumps on first load.
  if (render.didFirst) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    (root.querySelector('h1') || view).setAttribute('tabindex', '-1');
    (root.querySelector('h1') || view).focus({ preventScroll: true });
    // Announce the new page (focus on the <h1> alone is not read by every reader).
    if (announcer) { announcer.textContent = ''; setTimeout(() => { if (my === seq) announcer.textContent = document.title.replace(/ - Aspects of Electrosurgery$/, ''); }, 60); }
  }
  render.didFirst = true;
}

// Theme toggle (dark is the hero; light is token-driven).
let toggleTheme = () => {};
function initTheme() {
  const btn = document.querySelector('[data-theme-toggle]');
  const paint = () => {
    const dark = document.documentElement.dataset.theme !== 'light';
    btn.innerHTML = icon(dark ? 'sun' : 'moon');
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name=theme-color]').content = dark ? '#0a0d10' : '#f3f5f4';
  };
  toggleTheme = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('aes2026.theme', next); } catch {}
    paint();
  };
  btn.addEventListener('click', () => toggleTheme());
  paint();
}

// Warm the next screen: on hover/focus/touch of an in-app link, preload the
// screen module and its content module, so the route swaps without a wait.
const warmed = new Set();
function warm(href) {
  const m = /^#\/(lesson|case|quiz|esu|glossary)(?:\/([\w-]+))?$/.exec(normPath(href) === '/' ? '' : '#' + normPath(href));
  if (!m) return;
  const [, type, slug] = m;
  const urls = [`screens/${type}.js`];
  if (type === 'lesson' && slug) urls.push(`content/lessons/${slug}.js`);
  if (type === 'case' && slug) urls.push(`content/cases/${slug}.js`);
  for (const u of urls) {
    if (warmed.has(u)) continue;
    warmed.add(u);
    document.head.append(Object.assign(document.createElement('link'), { rel: 'modulepreload', href: u }));
  }
}
const onIntent = (e) => { const a = e.target.closest?.('a[href^="#/"]'); if (a) warm(a.getAttribute('href')); };
addEventListener('pointerover', onIntent, { passive: true });
addEventListener('focusin', onIntent);
addEventListener('touchstart', onIntent, { passive: true });

// Shell bits rendered from JS so the SVGs stay in one place.
document.querySelector('[data-mark]').outerHTML = mark(30);
document.querySelectorAll('[data-icon]').forEach((n) => { n.outerHTML = icon(n.dataset.icon, { size: 18 }); });
// Area links of the mobile menu go to each area's first item (from the catalog).
document.querySelectorAll('[data-area-start]').forEach((a) => { const ar = areas.find((x) => x.id === a.dataset.areaStart); const it = ar && areaStart(ar); if (it?.route) a.href = it.route; });
initTheme();
const palette = createPalette(ctx, { toggleTheme: () => toggleTheme() });
ctx.palette = palette;
// Shortcut hint matches the platform.
if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) document.querySelectorAll('[data-kbd]').forEach((k) => { k.textContent = '\u2318K'; });

// Elevate the app bar once the page scrolls.
const bar = document.querySelector('[data-appbar]');
const onScroll = () => bar.classList.toggle('is-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

addEventListener('hashchange', () => { try { document.getElementById('navmenu')?.hidePopover(); } catch {} render(); });
render();
// Once idle, preload the three player screens most routes lead to.
(window.requestIdleCallback || ((f) => setTimeout(f, 3000)))(() => ['#/lesson', '#/case', '#/quiz'].forEach(warm));

// Exposed for debugging and for screens that want it without importing.
window.__aes = ctx;
