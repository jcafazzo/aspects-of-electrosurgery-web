// Quick jump (command palette): every catalog item, the reference pages, the
// glossary terms and a few actions, one keystroke away.
//
//   import { createPalette } from './lib/palette.js';
//   const pal = createPalette(ctx, { toggleTheme });
//   pal.open('ohm');  pal.close();  pal.isOpen();
//
// Opens with Ctrl/Cmd+K anywhere, "/" when not typing (screens that use "/"
// themselves call preventDefault first; this listener runs on window, after
// theirs), or any [data-palette] button. ARIA combobox + listbox: focus stays
// in the input, arrows move aria-activedescendant, Enter follows, Esc closes
// and focus returns to where it was. Styles: styles/palette.css.

import { areas, sequence, reference } from '../content/catalog.js';
import { esc } from './util.js';
import { icon } from './icons.js';

const KIND = {
  intro: { label: 'Introduction', icon: 'volume' },
  topic: { label: 'Lesson', icon: 'volume' },
  case: { label: 'Video case', icon: 'video' },
  interactive: { label: 'Interactive', icon: 'waveform' },
  exam: { label: 'Exam', icon: 'exam' },
  page: { label: 'Page', icon: 'info' },
  area: { label: 'Area', icon: 'arrowRight' },
  term: { label: 'Glossary', icon: 'glossary' },
  action: { label: 'Action', icon: 'arrowRight' },
};

/** Lower-case, strip accents and punctuation. */
const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** Score an entry against query tokens (0 = no match). Title hits beat
 *  context hits; word-start hits beat substrings; shorter titles win ties. */
export function score(entry, tokens) {
  if (!tokens.length) return 1;
  let s = 0;
  for (const t of tokens) {
    const ti = entry.nt.indexOf(t);
    if (ti === 0) s += 12;
    else if (ti > 0 && entry.nt[ti - 1] === ' ') s += 9;
    else if (ti > 0) s += 5;
    else if (entry.nx.includes(t)) s += entry.nx.includes(' ' + t) || entry.nx.startsWith(t) ? 3 : 1;
    else return 0;
  }
  return s + (entry.weight || 0) - entry.nt.length / 200;
}

/** Build the searchable index (catalog + reference; glossary appended later). */
function baseIndex(ctx, actions) {
  const out = [];
  for (const e of sequence()) {
    const it = e.item;
    const kind = e.kind === 'topic' && it.route?.startsWith('#/case/') ? 'case' : e.kind;
    const ctxt = [e.area?.name, e.module?.title].filter(Boolean).join(' · ') || 'Course';
    out.push({ id: it.id, kind, title: it.title, context: ctxt, href: it.route, pip: e.area?.n, weight: 2,
      extra: [it.movie, ...(it.movies || [])].join(' ') });
  }
  for (const r of reference) out.push({ id: r.id, kind: 'page', title: r.title, context: 'Reference', href: r.route, weight: 1 });
  out.push({ id: 'about', kind: 'page', title: 'About this edition', context: 'Reference', href: '#/about' });
  out.push({ id: 'home', kind: 'page', title: 'Course home', context: 'All three areas, progress', href: '#/', weight: 1 });
  for (const a of areas) out.push({ id: `area.${a.id}`, kind: 'area', title: a.name, context: a.subtitle, href: null, area: a, pip: a.n, weight: 3, icon: { hall: 'lecture', lab: 'lab', or: 'or' }[a.id] });
  out.push(...actions);
  return out.map((x) => ({ ...x, nt: norm(x.title), nx: norm(`${x.context} ${x.extra || ''}`) }));
}

export function createPalette(ctx, { toggleTheme } = {}) {
  const actions = [
    { id: 'act.theme', kind: 'action', title: 'Switch theme', context: 'Dark / light', run: () => toggleTheme?.(), extra: 'dark light mode' },
    { id: 'act.1998', kind: 'action', title: 'Open the 1998 original', context: 'The faithful CD-ROM rebuild', href: '../1998/', extra: 'cd rom disc classic' },
    { id: 'act.fork', kind: 'action', title: 'Back to the opening screen', context: '1998 / 2026 fork', href: '../', extra: 'landing start' },
  ];
  let index = baseIndex(ctx, actions);
  let glossaryLoaded = false;
  const loadGlossary = () => {
    if (glossaryLoaded) return Promise.resolve();
    glossaryLoaded = true;
    return import('../content/glossary.js').then(({ glossary, glossaryRoute }) => {
      index = index.concat(glossary.map((g) => ({ id: `term.${g.code}`, kind: 'term', title: g.term, context: g.def, href: glossaryRoute(g.code), weight: -1 }))
        .map((x) => ({ ...x, nt: norm(x.title), nx: norm(x.context) })));
      if (dlg.open) update();
    }).catch(() => { glossaryLoaded = false; });
  };

  const dlg = document.createElement('dialog');
  dlg.className = 'palette';
  dlg.setAttribute('aria-label', 'Quick jump');
  dlg.innerHTML = `
    <div class="palette__box">
      <div class="palette__field">
        ${icon('search', { size: 20 })}
        <input class="palette__input" type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list"
          aria-label="Search topics, cases, exams and glossary terms" placeholder="Jump to a topic or term" autocomplete="off" spellcheck="false" enterkeyhint="go">
        <kbd class="palette__esc">Esc</kbd>
      </div>
      <ul class="palette__list" id="palette-list" role="listbox" aria-label="Results"></ul>
      <p class="palette__status visually-hidden" aria-live="polite"></p>
      <footer class="palette__foot meta"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></footer>
    </div>`;
  document.body.append(dlg);
  const input = dlg.querySelector('input');
  const list = dlg.querySelector('ul');
  const status = dlg.querySelector('.palette__status');
  let results = [];
  let active = 0;
  let returnFocus = null;

  const areaHref = (a) => {
    const first = sequence().find((e) => e.area === a);
    return first?.item.route || '#/';
  };

  function suggestions() {
    // Empty query: the next unfinished item, then each area, then the extras.
    const seq = sequence();
    const next = seq.find((e) => e.kind !== 'intro' && !ctx.progress.isDone(e.item.id));
    const out = [];
    if (next) {
      const hit = index.find((x) => x.id === next.item.id);
      if (hit) out.push({ ...hit, context: `Up next · ${hit.context}` });
    }
    out.push(...index.filter((x) => x.id.startsWith('area.')));
    out.push(...index.filter((x) => ['lab.model', 'glossary', 'act.1998'].includes(x.id) || x.id === 'exam.hall'));
    return out;
  }

  function update() {
    const tokens = norm(input.value).split(' ').filter(Boolean);
    results = tokens.length
      ? index.map((x) => [x, score(x, tokens)]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([x]) => x)
      : suggestions();
    active = 0;
    paint();
    status.textContent = tokens.length ? (results.length ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'No results') : '';
  }

  function paint() {
    if (!results.length) {
      list.innerHTML = `<li class="palette__empty" role="presentation">Nothing matches “${esc(input.value.trim())}”. Try a topic, a movie (LEC4) or a term.</li>`;
      input.removeAttribute('aria-activedescendant');
      return;
    }
    list.innerHTML = results.map((r, i) => {
      const k = KIND[r.kind] || KIND.page;
      const done = !['page', 'area', 'term', 'action'].includes(r.kind) && ctx.progress.isDone(r.id);
      return `<li class="palette__opt${i === active ? ' is-active' : ''}" role="option" id="pal-${i}" aria-selected="${i === active}" data-i="${i}">
        <span class="palette__ico"${r.pip ? ` style="--area:var(--area-${r.pip})"` : ''}>${icon(r.icon || k.icon, { size: 18 })}</span>
        <span class="palette__txt"><span class="palette__title">${esc(r.title)}</span><span class="palette__ctx">${esc(r.context)}</span></span>
        <span class="palette__kind">${done ? `${icon('check', { size: 14 })}<span class="visually-hidden">completed, </span>` : ''}${k.label}</span>
      </li>`;
    }).join('');
    input.setAttribute('aria-activedescendant', `pal-${active}`);
  }

  function move(d) {
    if (!results.length) return;
    active = (active + d + results.length) % results.length;
    list.querySelectorAll('[role=option]').forEach((li, i) => { li.classList.toggle('is-active', i === active); li.setAttribute('aria-selected', String(i === active)); });
    input.setAttribute('aria-activedescendant', `pal-${active}`);
    list.querySelector(`#pal-${active}`)?.scrollIntoView({ block: 'nearest' });
  }

  function choose(i = active) {
    const r = results[i];
    if (!r) return;
    returnFocus = null; // navigation moves focus to the new screen's <h1>
    close();
    if (r.run) { r.run(); return; }
    const href = r.href || (r.area ? areaHref(r.area) : '#/');
    if (href.startsWith('#')) {
      if (location.hash === href || (href === '#/' && !location.hash)) document.getElementById('view')?.querySelector('h1')?.focus();
      else ctx.navigate(href);
    } else location.href = href;
  }

  function open(q = '') {
    if (dlg.open) { input.focus(); return; }
    // Opened from the phone menu: close the menu first (focus returns to its button).
    let fromMenu = null;
    try { document.querySelectorAll(':popover-open').forEach((p) => { fromMenu = p; p.hidePopover(); }); } catch {}
    returnFocus = fromMenu ? document.querySelector(`[popovertarget="${fromMenu.id}"]`) : document.activeElement;
    input.value = q;
    update();
    dlg.showModal();
    input.focus();
    input.select();
    document.documentElement.classList.add('has-palette');
    loadGlossary();
  }
  function close() {
    if (!dlg.open) return;
    dlg.close();
  }
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('has-palette');
    try { returnFocus?.focus?.({ preventScroll: true }); } catch {}
    returnFocus = null;
  });

  input.addEventListener('input', update);
  dlg.addEventListener('keydown', (e) => {
    // Keep the screens' own shortcuts (Space, arrows, letters) out of this.
    e.stopPropagation();
    if (e.key === 'ArrowDown' || (e.key === 'n' && e.ctrlKey)) { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp' || (e.key === 'p' && e.ctrlKey)) { e.preventDefault(); move(-1); }
    else if (e.key === 'Home' && e.ctrlKey) { e.preventDefault(); move(-active); }
    else if (e.key === 'End' && e.ctrlKey) { e.preventDefault(); move(results.length - 1 - active); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(); }
    else if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); close(); }
  });
  list.addEventListener('pointermove', (e) => {
    const li = e.target.closest('[data-i]');
    if (li && +li.dataset.i !== active) move(+li.dataset.i - active);
  });
  list.addEventListener('click', (e) => { const li = e.target.closest('[data-i]'); if (li) choose(+li.dataset.i); });
  // Click on the backdrop (outside the box) closes.
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });

  // Global shortcuts. Window (bubble) runs after the screens' document
  // listeners, so a screen that handles "/" itself (glossary) wins.
  addEventListener('keydown', (e) => {
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey) {
      e.preventDefault(); if (dlg.open) close(); else open();
      return;
    }
    if (e.key !== '/' || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || dlg.open) return;
    const t = e.target;
    if (t?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]')) return;
    e.preventDefault(); open();
  });
  document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-palette]'); if (b) { e.preventDefault(); open(); } });
  // Warm the glossary index once the browser is idle.
  (window.requestIdleCallback || ((f) => setTimeout(f, 2500)))(() => loadGlossary());

  return { open, close, isOpen: () => dlg.open, results: () => results.map((r) => ({ id: r.id, title: r.title, kind: r.kind, href: r.href })) };
}
