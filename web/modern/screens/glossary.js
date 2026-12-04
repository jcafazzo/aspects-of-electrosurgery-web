// GLOSSARY: the 2026 re-presentation of the 1998 glossary (movie TERMS).
//
// Routes: #/glossary (A-Z dictionary) and #/glossary/<code> (deep link to one
// entry by its TERMS frame label, e.g. #/glossary/C7; case-insensitive).
// Data: content/glossary.js (all 50 entries, verbatim definitions, the 1998
// "More on topic" targets and the movies that link each term). Movies are
// mapped to 2026 topics through content/catalog.js at runtime.
//
// 1998 behaviour kept: one entry per term with its definition, "More on topic"
// (the original button's target topic), and a way back to where the learner
// came from ("Return"; here the browser history, so the modern app returns to
// the calling screen rather than the often-wrong 1998 gReturnMovie).
// New: search, A-Z index, every entry on one page, permalinks, "Used in".

import { glossary, lookup, source } from '../content/glossary.js';
import { sequence } from '../content/catalog.js';
import { esc, ensureCss } from '../lib/util.js';

export const title = 'Glossary';

const sortKey = (t) => t.replace(/^[^A-Za-z0-9]+/, '').toLowerCase();
const letterOf = (t) => sortKey(t).charAt(0).toUpperCase();
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/** movie (upper case) -> catalog sequence entry (shown movies only, not `unused`). */
function movieIndex() {
  const shown = new Map(), orphan = new Map();
  sequence().forEach((e, order) => {
    e = { ...e, order };
    for (const m of e.item.movies || []) if (!shown.has(m.toUpperCase())) shown.set(m.toUpperCase(), e);
    for (const m of e.item.unused || []) if (!orphan.has(m.toUpperCase())) orphan.set(m.toUpperCase(), e);
  });
  return { shown, orphan };
}

/** Escape `text` and wrap search hits in <mark>. */
function mark(text, re) {
  if (!re) return esc(text);
  let out = '', last = 0;
  text.replace(re, (m, ...rest) => {
    const i = rest[rest.length - 2];
    out += esc(text.slice(last, i)) + `<mark>${esc(m)}</mark>`;
    last = i + m.length;
    return m;
  });
  return out + esc(text.slice(last));
}

export async function mount(root, ctx) {
  const { icon } = ctx;
  await ensureCss(new URL('../styles/glossary.css', import.meta.url).href);
  const { shown, orphan } = movieIndex();

  // Resolve topics once per entry.
  const items = glossary.map((g) => {
    const seen = new Set();
    const used = [];
    for (const mv of g.usedIn) {
      const e = shown.get(mv);
      if (e && !seen.has(e.item.id)) { seen.add(e.item.id); used.push({ ...e, movies: [mv] }); } else if (e) used.find((u) => u.item.id === e.item.id).movies.push(mv);
    }
    used.sort((a, b) => a.order - b.order); // course order
    let more = null;
    if (g.more?.exists) {
      const e = shown.get(g.more.movie) || orphan.get(g.more.movie);
      if (e) more = { ...e, movie: g.more.movie };
    }
    return { g, used, more, key: sortKey(g.term), letter: letterOf(g.term), hay: `${g.term} ${g.def} ${g.code}`.toLowerCase() };
  }).sort((a, b) => a.key.localeCompare(b.key));
  const letters = AZ.filter((l) => items.some((it) => it.letter === l));

  // "Back" (the 1998 Return button): only when the previous entry is in this app.
  // ctx.prevRoute = the screen the learner came from (app.js).
  const backTo = ctx.prevRoute && !/^#\/glossary/.test(ctx.prevRoute) ? ctx.prevRoute : null;
  const canBack = !!backTo;

  const pip = (e) => (e.area ? `<span class="gl-pip" style="--area:var(--area-${e.area.n})" aria-hidden="true"></span>` : '<span class="gl-pip" aria-hidden="true"></span>');
  const topicLink = (e, cls = 'gl-topic') => `<a class="${cls}" href="${esc(e.item.route)}">${pip(e)}<span>${esc(e.item.title)}</span></a>`;
  const USED_MAX = 6;

  function entryHtml(it, re) {
    const { g, used, more } = it;
    const usedList = used.map((e, i) => `<li${i >= USED_MAX ? ' data-extra hidden' : ''}>${topicLink(e)}</li>`).join('');
    const extra = used.length - USED_MAX;
    return `
      <article class="gl-entry" id="gl-${esc(g.code)}" data-code="${esc(g.code)}" tabindex="-1" aria-labelledby="gl-t-${esc(g.code)}">
        <header class="gl-entry__head">
          <h3 class="gl-term" id="gl-t-${esc(g.code)}">${mark(g.term, re)}</h3>
          <a class="gl-code mono" href="#/glossary/${esc(g.code)}" data-permalink title="Link to this entry (1998 glossary ${esc(g.code)})" aria-label="Link to ${esc(g.term)}, glossary entry ${esc(g.code)}">${esc(g.code)}</a>
        </header>
        <p class="gl-def">${mark(g.def, re)}</p>
        ${more || used.length ? `<div class="gl-links">
          ${more ? `<p class="gl-more"><span class="gl-label">More on topic</span>${topicLink(more, 'gl-topic gl-topic--more')}</p>` : ''}
          ${used.length ? `<div class="gl-used"><span class="gl-label" id="gl-u-${esc(g.code)}">Used in</span>
            <ul class="gl-topics" role="list" aria-labelledby="gl-u-${esc(g.code)}">${usedList}</ul>
            ${extra > 0 ? `<button class="gl-showall" type="button" data-showall aria-expanded="false">Show all ${used.length} topics</button>` : ''}</div>` : ''}
        </div>` : ''}
      </article>`;
  }

  root.classList.add('gl');
  root.innerHTML = `
    <div class="gl-hero">
      <div class="wrap gl-hero__inner">
        <p class="kicker">Reference &middot; 1998 glossary</p>
        <h1 class="gl-title display">Glossary <span class="serif">of terms</span></h1>
        <p class="lead">${glossary.length} terms from the original course, with their definitions as published in 1998. Words underlined in the lessons open these entries.</p>
        ${canBack ? `<a class="btn btn--ghost btn--sm gl-back" href="${esc(backTo)}" data-back>${icon('arrowLeft', { size: 16 })}<span>Back</span></a>` : ''}
      </div>
    </div>
    <div class="gl-tools" data-tools>
      <div class="wrap gl-tools__inner">
        <div class="gl-search" role="search">
          <label class="visually-hidden" for="gl-q">Search the glossary</label>
          <svg class="gl-search__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
          <input id="gl-q" class="gl-search__input" type="search" autocomplete="off" spellcheck="false" placeholder="Search ${glossary.length} terms" aria-describedby="gl-count" data-q>
          <kbd class="gl-search__kbd" aria-hidden="true">/</kbd>
        </div>
        <nav class="gl-az" aria-label="Glossary A to Z">
          <ul role="list">${AZ.map((l) => letters.includes(l)
            ? `<li><a href="#/glossary" data-letter="${l}" aria-label="Terms starting with ${l}">${l}</a></li>`
            : `<li><span aria-hidden="true">${l}</span></li>`).join('')}</ul>
        </nav>
      </div>
    </div>
    <div class="wrap gl-main">
      <p class="gl-count meta" id="gl-count" aria-live="polite" data-count></p>
      <div class="gl-list" data-list></div>
      <div class="gl-empty" data-empty hidden>
        <p class="gl-empty__title">No term matches <span data-empty-q></span>.</p>
        <p class="muted">The 1998 glossary has ${glossary.length} entries. Try a shorter word, or browse A to Z.</p>
        <button class="btn btn--secondary btn--sm" type="button" data-clear>Clear the search</button>
      </div>
      <footer class="gl-foot">
        <p class="meta">Definitions verbatim from the 1998 glossary, <cite>${esc(source.title.replace(/---/, '—'))}</cite> (movie ${esc(source.movie)}); the code beside each term is its 1998 glossary label. &ldquo;More on topic&rdquo; is the topic the original button opened; &ldquo;Used in&rdquo; lists the topics whose screens link the term.</p>
        <a class="btn btn--ghost btn--sm" href="../1998/?m=TERMS">${icon('disc', { size: 16 })}<span>Open the 1998 glossary</span></a>
      </footer>
    </div>`;

  const $ = (s) => root.querySelector(s);
  const list = $('[data-list]');
  const input = $('[data-q]');
  const count = $('[data-count]');
  const empty = $('[data-empty]');
  let query = '';
  let current = null;

  function render() {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    const re = tokens.length ? new RegExp(tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gi') : null;
    const hits = tokens.length ? items.filter((it) => tokens.every((t) => it.hay.includes(t))) : items;
    const groups = letters.map((l) => [l, hits.filter((it) => it.letter === l)]).filter(([, a]) => a.length);
    if (tokens.length) {
      // Search mode: one list, best matches first (code, term start, term, definition).
      const q = tokens.join(' ');
      const rank = (it) => (it.g.code.toLowerCase() === q ? 0 : it.key.startsWith(q) ? 1 : tokens.every((t) => it.key.includes(t)) ? 2 : 3);
      const ranked = hits.slice().sort((a, b) => rank(a) - rank(b) || a.key.localeCompare(b.key));
      list.innerHTML = ranked.length ? `<section class="gl-group gl-group--results" aria-label="Search results"><div class="gl-entries">${ranked.map((it) => entryHtml(it, re)).join('')}</div></section>` : '';
    } else list.innerHTML = groups.map(([l, a]) => `
      <section class="gl-group" data-group="${l}" aria-labelledby="gl-l-${l}">
        <h2 class="gl-letter" id="gl-l-${l}" tabindex="-1"><span class="visually-hidden">Terms starting with </span>${l}</h2>
        <div class="gl-entries">${a.map((it) => entryHtml(it, re)).join('')}</div>
      </section>`).join('');
    empty.hidden = hits.length > 0;
    $('[data-empty-q]').textContent = `“${query.trim()}”`;
    count.textContent = tokens.length ? `${hits.length} of ${items.length} terms match “${query.trim()}”` : `${items.length} terms, A to Z`;
    root.querySelectorAll('.gl-az [data-letter]').forEach((a) => {
      const on = groups.some(([l]) => l === a.dataset.letter);
      a.classList.toggle('is-off', !on);
      if (on) a.removeAttribute('aria-disabled'); else a.setAttribute('aria-disabled', 'true');
    });
    if (current) list.querySelector(`[data-code="${current}"]`)?.classList.add('is-target');
  }

  const toolsH = () => ($('[data-tools]')?.getBoundingClientRect().height || 0);
  function scrollToEl(el, smooth) {
    const bar = document.querySelector('[data-appbar]')?.getBoundingClientRect().height || 0;
    const y = el.getBoundingClientRect().top + scrollY - bar - toolsH() - 16;
    window.scrollTo({ top: Math.max(0, y), behavior: smooth && !ctx.reducedMotion() ? 'smooth' : 'instant' });
  }

  function select(code, { smooth = true, focus = true } = {}) {
    const e = lookup(code);
    if (!e) return false;
    current = e.code;
    if (query && !items.find((it) => it.g.code === e.code).hay.includes(query.toLowerCase().trim())) { query = ''; input.value = ''; render(); }
    list.querySelectorAll('.is-target').forEach((n) => n.classList.remove('is-target'));
    const el = list.querySelector(`[data-code="${e.code}"]`);
    if (!el) return false;
    el.classList.add('is-target');
    document.title = `${e.term} - Glossary - Aspects of Electrosurgery`;
    scrollToEl(el, smooth);
    if (focus) el.focus({ preventScroll: true });
    return true;
  }

  render();

  // Events --------------------------------------------------------------
  const offs = [];
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); };

  let t = 0;
  on(input, 'input', () => {
    clearTimeout(t);
    t = setTimeout(() => { query = input.value; render(); }, 80);
  });
  on(input, 'keydown', (ev) => {
    if (ev.key === 'Escape' && input.value) { ev.preventDefault(); input.value = ''; query = ''; render(); }
    if (ev.key === 'Enter') {
      ev.preventDefault();
      clearTimeout(t); query = input.value; render();
      const first = list.querySelector('.gl-entry');
      if (first) select(first.dataset.code);
    }
  });
  on($('[data-clear]'), 'click', () => { input.value = ''; query = ''; render(); input.focus(); });

  on(root, 'click', (ev) => {
    const back = ev.target.closest('[data-back]');
    if (back) return;   // a plain link to ctx.prevRoute
    const letter = ev.target.closest('[data-letter]');
    if (letter) {
      ev.preventDefault();
      if (query) { input.value = ''; query = ''; render(); } // A-Z browses the full list
      else if (letter.getAttribute('aria-disabled')) return;
      const g = list.querySelector(`[data-group="${letter.dataset.letter}"]`);
      if (g) { scrollToEl(g, true); g.querySelector('.gl-letter').focus({ preventScroll: true }); }
      return;
    }
    const perma = ev.target.closest('[data-permalink]');
    if (perma && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && ev.button === 0) {
      ev.preventDefault();
      const code = perma.closest('[data-code]').dataset.code;
      // Update the address without re-mounting the screen (pushState does not fire hashchange).
      if (location.hash !== `#/glossary/${code}`) history.pushState(null, '', `#/glossary/${code}`);
      select(code);
      return;
    }
    const all = ev.target.closest('[data-showall]');
    if (all) {
      const open = all.getAttribute('aria-expanded') !== 'true';
      all.parentElement.querySelectorAll('[data-extra]').forEach((li) => { li.hidden = !open; });
      all.setAttribute('aria-expanded', String(open));
      all.textContent = open ? 'Show fewer' : `Show all ${all.parentElement.querySelectorAll('li').length} topics`;
    }
  });

  // "/" focuses the search (unless typing somewhere).
  const onKey = (ev) => {
    if (ev.key !== '/' || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;
    ev.preventDefault(); input.focus(); input.select();
  };
  on(document, 'keydown', onKey);

  // Deep link: the router scrolls to the top and focuses the <h1> after mount
  // resolves, so select the entry on the next frame.
  const code = ctx.params[0];
  let raf = 0;
  if (code) {
    const e = lookup(code);
    if (e) {
      current = e.code;
      document.title = `${e.term} - Glossary - Aspects of Electrosurgery`;
      raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => select(e.code, { smooth: false })); });
    } else {
      count.textContent = `There is no glossary entry “${code}”. ${items.length} terms, A to Z.`;
    }
  }

  return () => { clearTimeout(t); cancelAnimationFrame(raf); offs.forEach((f) => f()); };
}
