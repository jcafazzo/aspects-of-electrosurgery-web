// EXAM: the 2026 re-presentation of the three 1998 exams (QUIZ, QUIZ2,
// QUIZ3). Generic screen; each exam is a content module with the pool,
// answers, explanations, rules and its own figure registry. New presentation:
// an intro card, one question per view, radio-style answer cards with keyboard
// shortcuts, immediate feedback with the original explanation, tap-to-pair
// matching, redrawn diagrams and a results view with per-question review.
//
// Routes: #/quiz -> hall, #/quiz/<key> (hall | lab | or) dynamically imports
// content/quizzes/<key>.js (exam contract: AUTHORING.md). An exam whose file
// does not exist yet shows a short "coming in the full build" card.

import { areas, areaStart } from '../content/catalog.js';

export const title = 'Exam';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
let uidN = 0;
const uid = (p) => `${p}${++uidN}`;
const asset = (h) => `../assets/${h}`;

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function ensureStyles() {
  let link = document.querySelector('link[data-quiz-css]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'styles/quiz.css';
    link.dataset.quizCss = '';
    document.head.append(link);
  }
  if (link.sheet) return Promise.resolve();
  return new Promise((res) => { link.addEventListener('load', res, { once: true }); link.addEventListener('error', res, { once: true }); setTimeout(res, 1500); });
}

/* ------------------------------------------------------------------ */
/* Figures: SVG redraws of the 1998 bitmaps.                           */
/* ------------------------------------------------------------------ */

// Figures are supplied by the exam's content module (exam.figures, keyed by
// fig.kind; see content/quizzes/hall-figures.js). Built in: 'bitmap', an
// original 1998 picture from ../assets.

/* ------------------------------------------------------------------ */
/* Screen                                                              */
/* ------------------------------------------------------------------ */

/** Load content/quizzes/<key>.js; resolves to null when it does not exist yet. */
async function loadExam(key) {
  if (!/^[\w-]+$/.test(key)) return null;
  try { return (await import(`../content/quizzes/${key}.js`)).default || null; } catch (e) {
    if (!/dynamically imported module|Importing a module script failed/i.test(String(e?.message))) console.error(e);
    return null;
  }
}

export async function mount(root, ctx) {
  const { icon, progress } = ctx;
  const key = (ctx.params[0] || 'hall').toLowerCase();
  const area = areas.find((a) => a.id === key);
  const exam = await loadExam(key);
  const reviewHref = area ? areaStart(area).route : '#/';
  const figH = { uid, esc, asset };
  /** Render a figure: built-in 'bitmap', else the exam's registry. */
  function figure(fig) {
    if (fig.kind === 'bitmap') return `<img class="qz-orig__img" src="${asset(fig.img)}" width="${fig.w}" height="${fig.h}" alt="${esc(fig.alt)}" decoding="async">`;
    const fn = exam?.figures?.[fig.kind];
    if (!fn) { console.warn(`exam ${key}: no figure renderer "${fig.kind}"`); return ''; }
    return fn(fig, figH);
  }
  function matchIcon(name) {
    const fn = exam?.matchIcons?.[name];
    return `<svg class="qz-mico" viewBox="0 0 96 64" aria-hidden="true" focusable="false">${fn ? fn(uid('qm')) : ''}</svg>`;
  }
  root.classList.add('qz');
  root.style.visibility = 'hidden';
  const cleanups = [];
  let alive = true;

  const st = {
    phase: 'intro', // intro | question | results
    questions: [],
    i: 0,
    answers: [], // { choice, correct }
    sel: null, // selected option key / true|false
    pairs: {}, // match: targetId -> itemId
    pick: null, // match: selected item id
    checked: false,
  };

  const hasArt = { v: null };
  const art = exam?.art || 'img/quiz_hall.jpg';
  const probe = new Image();
  probe.onload = () => {
    hasArt.v = true;
    const slot = alive && root.querySelector('.qz-intro__art');
    if (slot && !slot.classList.contains('has-art')) { slot.classList.add('has-art'); slot.innerHTML = `<img src="${art}" alt="" width="1600" height="900" decoding="async">`; }
  };
  probe.onerror = () => { hasArt.v = false; };
  probe.src = art;

  const live = () => root.querySelector('[data-live]');
  const say = (t) => { const n = live(); if (n) { n.textContent = ''; requestAnimationFrame(() => { n.textContent = t; }); } };

  /* ---------------- intro ---------------- */

  function introView() {
    const rec = progress.get(exam.id);
    const pctPass = Math.round(exam.passMark * 100);
    const prev = rec ? `<p class="qz-intro__prev">${rec.done ? `${icon('check', { size: 16 })}<span>Passed${rec.score != null ? ` with ${Math.round(rec.score * 100)}%` : ''}. Retake any time.</span>` : `${icon('clock', { size: 16 })}<span>Last attempt ${rec.last != null ? `${Math.round(rec.last * 100)}%` : ''}. You need ${pctPass}% to complete the ${esc(area.name)}.</span>`}</p>` : '';
    const others = areas.filter((a) => a.id !== key).map((a) => {
      const r = progress.get(a.exam.id);
      return `<li><span class="qz-pip" style="--area:var(--area-${a.n})"></span><a href="${a.exam.route}">${esc(a.exam.title)}</a><span class="meta">${r?.done ? 'passed' : '1998 ' + esc(a.exam.movie)}</span></li>`;
    }).join('');
    const board = (exam.introBoard || []).map((l) => `<p>${esc(l)}</p>`).join('');
    return `
      <section class="qz-intro wrap" aria-labelledby="qz-title">
        <div class="qz-intro__art${hasArt.v ? ' has-art' : ''}" aria-hidden="true">${hasArt.v ? `<img src="${art}" alt="" width="1600" height="900" decoding="async">` : ''}</div>
        <div class="qz-intro__card">
          <p class="kicker"><span class="qz-pip" style="--area:var(--area-${area.n})"></span>${esc(area.name)} &middot; Exam</p>
          <h1 class="qz-intro__title" id="qz-title"><span class="serif">${esc(exam.subtitle)}</span> exam</h1>
          <p class="lead">${esc(exam.lead || '')}</p>
          <ul class="qz-rules" role="list">
            <li><span class="qz-rules__n num">${exam.draw}</span><span><strong>questions</strong> drawn at random from a pool of ${exam.pool.length}</span></li>
            <li><span class="qz-rules__n num">${pctPass}%</span><span><strong>to pass</strong>: ${Math.ceil(exam.passMark * exam.draw - 1e-9)} correct completes the ${esc(area.name)}</span></li>
            <li><span class="qz-rules__n">${icon('lock', { size: 20 })}</span><span><strong>answers are final</strong>, each one is explained straight away</span></li>
          </ul>
          ${prev}
          <div class="qz-intro__actions">
            <button class="btn btn--primary qz-start" type="button" data-start>${icon('arrowRight', { size: 18 })}<span>${rec ? 'Start a new attempt' : 'Begin the exam'}</span></button>
            <a class="btn btn--ghost" href="${reviewHref}">${icon('lecture', { size: 18 })}<span>Review the ${esc(area.name)}</span></a>
          </div>
          <p class="qz-keys meta"><kbd>1</kbd>&ndash;<kbd>4</kbd> or <kbd>A</kbd>&ndash;<kbd>D</kbd> to choose, <kbd>Enter</kbd> to check and continue.</p>
        </div>
        <aside class="qz-intro__aside" aria-label="About this exam">
          <figure class="qz-board">
            <blockquote class="qz-board__text">${board}</blockquote>
            <figcaption class="meta">The 1998 exam board</figcaption>
          </figure>
          <div class="qz-others">
            <p class="meta">Other exams</p>
            <ul role="list">${others}</ul>
          </div>
        </aside>
      </section>`;
  }

  /* ---------------- question ---------------- */

  const q = () => st.questions[st.i];

  function stepper() {
    const segs = st.questions.map((_, i) => {
      const a = st.answers[i];
      const cls = a ? (a.correct ? 'is-right' : 'is-wrong') : i === st.i ? 'is-current' : '';
      return `<li class="qz-step ${cls}"><span class="visually-hidden">Question ${i + 1}${a ? (a.correct ? ', correct' : ', incorrect') : i === st.i ? ', current' : ''}</span></li>`;
    }).join('');
    const right = st.answers.filter((a) => a?.correct).length;
    return `<div class="qz-bar">
      <div class="qz-bar__row">
        <p class="qz-bar__count"><span class="kicker">Question</span> <span class="num qz-bar__n">${pad(st.i + 1)}</span><span class="qz-bar__of num"> / ${st.questions.length}</span></p>
        <p class="qz-bar__score meta num" aria-label="${right} correct so far">${icon('check', { size: 14 })}${right}</p>
        <a class="btn btn--ghost btn--sm qz-exit" href="#/">${icon('close', { size: 16 })}<span>Exit</span></a>
      </div>
      <ol class="qz-steps" role="list" aria-label="Exam progress" style="--n:${st.questions.length}">${segs}</ol>
    </div>`;
  }

  function optionCard(o, i, qq) {
    const fig = o.figure ? `<span class="qz-opt__fig">${figure(o.figure)}</span>` : '';
    const desc = o.desc ? `<span class="visually-hidden">: ${esc(o.desc)}</span>` : '';
    return `<button type="button" class="qz-opt${o.figure ? ' qz-opt--fig' : ''}" role="radio" aria-checked="false" tabindex="${i === 0 ? 0 : -1}" data-opt="${esc(String(o.key))}" style="--i:${i}">
      <span class="qz-opt__key" aria-hidden="true">${esc(o.badge || o.key)}</span>
      ${fig}
      <span class="qz-opt__text">${esc(o.text)}${desc}</span>
      <span class="qz-opt__state" aria-hidden="true"></span>
    </button>`;
  }

  function figureBlock(qq) {
    if (!qq.figure) return '';
    if (qq.figure.kind === 'bitmap') {
      return `<figure class="qz-figure qz-orig">
        <div class="qz-orig__frame">${figure(qq.figure)}</div>
        <figcaption class="meta">${icon('disc', { size: 14 })}<span>Original 1998 photograph</span></figcaption>
      </figure>`;
    }
    return `<figure class="qz-figure qz-figure--${qq.figure.kind}" role="img" aria-label="${esc(qq.figureDesc || '')}">${figure(qq.figure)}</figure>`;
  }

  function choiceBody(qq) {
    const opts = qq.type === 'truefalse'
      ? [{ key: true, text: 'True', badge: 'T' }, { key: false, text: 'False', badge: 'F' }]
      : qq.options;
    const layout = qq.type === 'truefalse' ? 'tf' : qq.layout || 'list';
    const note = qq.figureNote ? `<p class="qz-note meta">${esc(qq.figureNote)}</p>` : '';
    return `
      <div class="qz-q__body qz-q__body--${layout}${qq.figure ? ' has-figure' : ''}">
        ${figureBlock(qq)}
        <div class="qz-opts qz-opts--${layout}" role="radiogroup" aria-labelledby="qz-prompt" data-opts>
          ${opts.map((o, i) => optionCard(o, i, qq)).join('')}
        </div>
        ${note}
      </div>`;
  }

  function matchBody(qq) {
    const rows = qq.targets.map((t, i) => `
      <li class="qz-row" style="--tone:var(--${t.tone});--i:${i}">
        <div class="qz-target">${matchIcon(t.icon)}<span class="qz-target__label">${esc(t.label)}</span></div>
        <span class="qz-row__link" aria-hidden="true"></span>
        <button type="button" class="qz-slot" data-slot="${t.id}" aria-label="${esc(t.label)}: empty"><span class="qz-slot__empty">${icon('arrowLeft', { size: 16 })}<span>Place a match</span></span></button>
      </li>`).join('');
    const tray = qq.items.map((it, i) => `<button type="button" class="qz-chip" data-item="${it.id}" aria-pressed="false" style="--i:${i}">${matchIcon(it.icon)}<span>${esc(it.label)}</span></button>`).join('');
    return `
      <div class="qz-q__body qz-q__body--match">
        <p class="qz-note meta" id="qz-match-help">${esc(qq.help || 'Choose an item, then the circuit element it corresponds to. Choose a placed item to move it again.')}</p>
        <ol class="qz-rows" role="list" aria-describedby="qz-match-help">${rows}</ol>
        <div class="qz-tray" role="group" aria-label="Items to match" data-tray>${tray}</div>
      </div>`;
  }

  function questionView() {
    const qq = q();
    const isMatch = qq.type === 'match';
    const hint = isMatch ? 'Pair all three, then check'
      : qq.type === 'truefalse' ? '<kbd>T</kbd> / <kbd>F</kbd> to choose, <kbd>Enter</kbd> to check'
        : `<kbd>1</kbd>&ndash;<kbd>${qq.options.length}</kbd> to choose, <kbd>Enter</kbd> to check`;
    return `
      <section class="qz-run wrap" aria-labelledby="qz-prompt">
        <h1 class="visually-hidden">${esc(exam.title)}</h1>
        ${stepper()}
        <article class="qz-q qz-q--${qq.type}${qq.layout ? ` qz-q--${qq.layout}` : ''}" data-q>
          <header class="qz-q__head">
            <p class="qz-q__type meta">${qq.type === 'match' ? 'Matching' : qq.type === 'truefalse' ? 'True or false' : 'Multiple choice'}<span aria-hidden="true"> &middot; </span><span class="mono">1998 Q${qq.n}</span></p>
            <h2 class="qz-q__prompt" id="qz-prompt" tabindex="-1">${esc(qq.prompt)}</h2>
          </header>
          ${isMatch ? matchBody(qq) : choiceBody(qq)}
          <div class="qz-feedback" data-feedback hidden></div>
        </article>
        <div class="qz-actions">
          <div class="qz-actions__inner">
            <p class="qz-actions__hint meta" data-hint>${hint}</p>
            <button type="button" class="btn btn--primary qz-go" data-go disabled>${icon('check', { size: 18 })}<span>Check answer</span></button>
          </div>
        </div>
        <p class="visually-hidden" aria-live="polite" data-live></p>
      </section>`;
  }

  /* ---------------- results ---------------- */

  function answerText(qq, a) {
    if (qq.type === 'truefalse') return a === true ? 'True' : a === false ? 'False' : '';
    if (qq.type === 'match') return qq.targets.map((t) => `${t.label}: ${qq.items.find((x) => x.id === a?.[t.id])?.label || '-'}`).join('; ');
    const o = qq.options.find((x) => x.key === a);
    if (!o) return '';
    return o.figure || qq.layout === 'figure-top' ? o.text : `${o.key}. ${o.text}`;
  }

  function resultsView() {
    const total = st.questions.length;
    const right = st.answers.filter((a) => a.correct).length;
    const pct = right / total;
    const passed = pct >= exam.passMark;
    const review = st.questions.map((qq, i) => {
      const a = st.answers[i];
      return `<li class="qz-rev ${a.correct ? 'is-right' : 'is-wrong'}" style="--i:${i}">
        <details>
          <summary>
            <span class="qz-rev__mark" aria-hidden="true">${icon(a.correct ? 'check' : 'close', { size: 14 })}</span>
            <span class="qz-rev__n num mono">${pad(i + 1)}</span>
            <span class="qz-rev__q">${esc(qq.prompt)}</span>
            <span class="visually-hidden">${a.correct ? 'Correct' : 'Incorrect'}</span>
            <span class="qz-rev__chev" aria-hidden="true">${icon('chevronDown', { size: 16 })}</span>
          </summary>
          <div class="qz-rev__body">
            <dl>
              <div><dt>Your answer</dt><dd>${esc(answerText(qq, a.choice))}</dd></div>
              ${a.correct ? '' : `<div><dt>Correct answer</dt><dd>${esc(answerText(qq, qq.answer))}</dd></div>`}
            </dl>
            ${qq.explanation ? `<p class="qz-rev__exp">${qq.explanation}</p>` : ''}
          </div>
        </details>
      </li>`;
    }).join('');
    const R = 54, C = 2 * Math.PI * R;
    return `
      <section class="qz-results wrap" aria-labelledby="qz-res-title">
        <div class="qz-results__hero ${passed ? 'is-pass' : 'is-fail'}">
          ${hasArt.v ? `<div class="qz-results__art" aria-hidden="true"><img src="${art}" alt="" width="1600" height="900" decoding="async"></div>` : ''}
          <div class="qz-score" role="img" aria-label="Score ${right} out of ${total}">
            <svg viewBox="0 0 128 128" aria-hidden="true">
              <circle class="qz-score__track" cx="64" cy="64" r="${R}"/>
              <circle class="qz-score__value" cx="64" cy="64" r="${R}" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}" data-ring="${(C * (1 - pct)).toFixed(2)}"/>
              <circle class="qz-score__mark" cx="64" cy="64" r="${R}" stroke-dasharray="1.5 ${(C - 1.5).toFixed(2)}" stroke-dashoffset="${(-C * exam.passMark + 0.75).toFixed(2)}"/>
            </svg>
            <span class="qz-score__num"><span class="num">${right}</span><span class="qz-score__of num">/${total}</span></span>
          </div>
          <div class="qz-results__copy">
            <p class="kicker"><span class="qz-pip" style="--area:var(--area-${area.n})"></span>${esc(area.name)} &middot; Results</p>
            <h1 class="qz-results__title" id="qz-res-title">${passed ? (exam.passTitle || `Passed. <span class="serif">${esc(area.name)}</span> is complete.`) : 'Not yet. <span class="serif">Review, then try again.</span>'}</h1>
            <p class="qz-results__line">
              <span class="chip ${passed ? 'chip--accent' : 'qz-chip-fail'}"><span class="dot"></span>${Math.round(pct * 100)}%</span>
              <span class="muted">${passed ? `You scored ${right} out of ${total}. The ${esc(area.name)} exam is marked complete on your course map.` : esc(exam.failMessage)}</span>
            </p>
            <div class="qz-results__actions">
              ${passed
                ? `<a class="btn btn--primary" href="#/">${icon('arrowRight', { size: 18 })}<span>Back to the course</span></a>
                   <button class="btn btn--secondary" type="button" data-retry>${icon('exam', { size: 18 })}<span>Retake with new questions</span></button>`
                : `<button class="btn btn--primary" type="button" data-retry>${icon('exam', { size: 18 })}<span>Try the exam again</span></button>
                   <a class="btn btn--secondary" href="${reviewHref}">${icon('lecture', { size: 18 })}<span>Review the ${esc(area.name)}</span></a>`}
            </div>
          </div>
        </div>
        <div class="qz-review">
          <header class="qz-review__head">
            <h2 class="qz-review__title">Question review</h2>
            <p class="meta num">${right} correct &middot; ${total - right} incorrect &middot; pass mark ${Math.round(exam.passMark * total)} of ${total}</p>
          </header>
          <ol class="qz-revs" role="list">${review}</ol>
        </div>
        <p class="visually-hidden" aria-live="polite" data-live></p>
      </section>`;
  }

  /* ---------------- not-built exams ---------------- */

  function missingView() {
    const name = area ? area.exam.title : 'That exam';
    return `<section class="placeholder wrap">
      <p class="kicker">Exam</p>
      <h1 class="placeholder__title">${esc(name)}</h1>
      <p class="placeholder__body">${area ? `The ${esc(area.name)} exam (1998 movie ${esc(area.exam.movie)}) is coming in the full build.` : 'There is no exam with that name.'}</p>
      ${area ? `<p class="placeholder__note">${icon('clock', { size: 18 })}<span>Coming in the full build.</span></p>` : ''}
      <div class="placeholder__actions">
        <a class="btn btn--primary" href="#/quiz">${icon('exam', { size: 18 })}<span>Take ${esc(areas[0].exam.title)}</span></a>
        <a class="btn btn--ghost" href="#/">${icon('arrowLeft', { size: 18 })}<span>Back to the course</span></a>
      </div>
    </section>`;
  }

  /* ---------------- paint & behaviour ---------------- */

  function paint(focus) {
    if (!exam) { root.innerHTML = missingView(); return; }
    if (st.phase === 'intro') root.innerHTML = introView();
    else if (st.phase === 'question') { root.innerHTML = questionView(); syncQuestion(); }
    else { root.innerHTML = resultsView(); requestAnimationFrame(() => requestAnimationFrame(() => { const r = root.querySelector('[data-ring]'); if (r) r.style.strokeDashoffset = r.dataset.ring; })); }
    if (focus) {
      const t = st.phase === 'question' ? root.querySelector('#qz-prompt') : root.querySelector('h1');
      if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function start() {
    st.questions = shuffle(exam.pool).slice(0, exam.draw);
    st.i = 0; st.answers = []; resetQ();
    st.phase = 'question';
    paint(true);
  }

  function resetQ() { st.sel = null; st.pairs = {}; st.pick = null; st.checked = false; }

  function canCheck() {
    const qq = q();
    if (qq.type === 'match') return qq.targets.every((t) => st.pairs[t.id]);
    return st.sel !== null;
  }

  function syncQuestion() {
    const qq = q();
    const go = root.querySelector('[data-go]');
    if (qq.type === 'match') {
      root.querySelectorAll('[data-slot]').forEach((b) => {
        const tid = b.dataset.slot;
        const it = qq.items.find((x) => x.id === st.pairs[tid]);
        const tgt = qq.targets.find((x) => x.id === tid);
        b.classList.toggle('is-filled', !!it);
        b.classList.toggle('is-ready', !!st.pick && !st.checked);
        if (!st.checked) {
          b.innerHTML = it
            ? `<span class="qz-slot__item">${matchIcon(it.icon)}<span>${esc(it.label)}</span></span>`
            : `<span class="qz-slot__empty">${icon('arrowLeft', { size: 16 })}<span>${st.pick ? 'Place here' : 'Place a match'}</span></span>`;
          b.setAttribute('aria-label', `${tgt.label}: ${it ? it.label + (st.pick ? '. Activate to swap' : '. Activate to pick up') : st.pick ? 'empty. Activate to place ' + qq.items.find((x) => x.id === st.pick).label : 'empty'}`);
        }
      });
      const placed = new Set(Object.values(st.pairs));
      root.querySelectorAll('[data-item]').forEach((b) => {
        const id = b.dataset.item;
        b.hidden = placed.has(id) && st.pick !== id;
        b.setAttribute('aria-pressed', String(st.pick === id));
      });
      const tray = root.querySelector('[data-tray]');
      tray.classList.toggle('is-empty', [...tray.children].every((c) => c.hidden));
    } else {
      const btns = [...root.querySelectorAll('[data-opt]')];
      btns.forEach((b, i) => {
        const on = String(st.sel) === b.dataset.opt;
        b.setAttribute('aria-checked', String(on));
        if (st.sel !== null) b.tabIndex = on ? 0 : -1; else b.tabIndex = i === 0 ? 0 : -1;
      });
    }
    if (!st.checked) go.disabled = !canCheck();
  }

  function selectOpt(k) {
    if (st.checked) return;
    st.sel = k;
    syncQuestion();
  }

  function check() {
    if (st.checked || !canCheck()) return;
    const qq = q();
    let correct;
    if (qq.type === 'match') correct = qq.targets.every((t) => st.pairs[t.id] === qq.answer[t.id]);
    else correct = st.sel === qq.answer;
    st.checked = true;
    st.answers[st.i] = { choice: qq.type === 'match' ? { ...st.pairs } : st.sel, correct };

    const art = root.querySelector('[data-q]');
    art.classList.add('is-checked', correct ? 'is-right' : 'is-wrong');

    if (qq.type === 'match') {
      root.querySelectorAll('[data-slot]').forEach((b) => {
        const tid = b.dataset.slot;
        const ok = st.pairs[tid] === qq.answer[tid];
        const want = qq.items.find((x) => x.id === qq.answer[tid]);
        const got = qq.items.find((x) => x.id === st.pairs[tid]);
        b.classList.add(ok ? 'is-right' : 'is-wrong');
        b.setAttribute('aria-disabled', 'true');
        b.innerHTML = `<span class="qz-slot__item">${matchIcon(want.icon)}<span>${esc(want.label)}</span></span>
          <span class="qz-slot__verdict">${ok ? icon('check', { size: 14 }) : `${icon('close', { size: 14 })}<s>${esc(got.label)}</s>`}</span>`;
        const tgt = qq.targets.find((x) => x.id === tid);
        b.setAttribute('aria-label', `${tgt.label}: ${want.label}. ${ok ? 'Correct' : `You chose ${got.label}`}`);
      });
      root.querySelectorAll('[data-item]').forEach((b) => { b.hidden = true; });
      root.querySelector('[data-tray]')?.classList.add('is-empty');
    } else {
      root.querySelectorAll('[data-opt]').forEach((b) => {
        const k = b.dataset.opt;
        const isAns = k === String(qq.answer);
        const isSel = k === String(st.sel);
        b.setAttribute('aria-disabled', 'true');
        if (isAns) b.classList.add('is-answer');
        if (isSel && !isAns) b.classList.add('is-miss');
        const stateEl = b.querySelector('.qz-opt__state');
        if (isAns) stateEl.innerHTML = icon('check', { size: 16 });
        else if (isSel) stateEl.innerHTML = icon('close', { size: 16 });
        if (isAns || isSel) b.querySelector('.qz-opt__text').insertAdjacentHTML('beforeend', `<span class="visually-hidden"> (${isAns ? 'correct answer' : 'your answer, incorrect'})</span>`);
      });
    }

    const last = st.i === st.questions.length - 1;
    const fb = root.querySelector('[data-feedback]');
    const exp = qq.explanation || (qq.type === 'match' ? 'The correct pairs are shown above.' : '');
    fb.innerHTML = `
      <div class="qz-feedback__head">
        <span class="qz-feedback__icon">${icon(correct ? 'check' : 'close', { size: 20 })}</span>
        <p class="qz-feedback__verdict">${correct ? 'Correct' : 'Incorrect'}</p>
        ${correct || qq.type === 'match' ? '' : `<p class="qz-feedback__ans meta">Answer: <strong>${esc(answerText(qq, qq.answer))}</strong></p>`}
      </div>
      ${exp ? `<p class="qz-feedback__exp">${exp}</p>` : ''}`;
    fb.hidden = false;

    const go = root.querySelector('[data-go]');
    go.disabled = false;
    go.classList.add('is-next');
    go.innerHTML = `<span>${last ? 'See results' : 'Next question'}</span>${icon('arrowRight', { size: 18 })}`;
    root.querySelector('[data-hint]').innerHTML = `<span class="qz-hint-score num">${st.answers.filter((a) => a?.correct).length} of ${st.i + 1} correct</span><span class="qz-hint-k"> &middot; <kbd>Enter</kbd> to continue</span>`;
    // Mark the stepper segment.
    const seg = root.querySelectorAll('.qz-step')[st.i];
    seg.classList.remove('is-current'); seg.classList.add(correct ? 'is-right' : 'is-wrong');
    const sc = root.querySelector('.qz-bar__score');
    const right = st.answers.filter((a) => a?.correct).length;
    sc.innerHTML = `${icon('check', { size: 14 })}${right}`; sc.setAttribute('aria-label', `${right} correct so far`);

    say(`${correct ? 'Correct.' : `Incorrect. The answer is ${answerText(qq, qq.answer)}.`} ${fb.querySelector('.qz-feedback__exp')?.textContent || ''}`);
    go.focus({ preventScroll: true });
    // Bring the explanation into view on small screens.
    const r = fb.getBoundingClientRect();
    const barH = root.querySelector('.qz-actions')?.offsetHeight || 0;
    const over = r.bottom + barH + 12 - innerHeight;
    if (over > 0) window.scrollBy({ top: Math.min(over, Math.max(0, r.top - 80)), behavior: ctx.reducedMotion() ? 'instant' : 'smooth' });
  }

  function next() {
    if (st.i < st.questions.length - 1) {
      st.i++; resetQ(); paint(true);
    } else {
      finish();
    }
  }

  function finish() {
    st.phase = 'results';
    const right = st.answers.filter((a) => a.correct).length;
    const score = right / st.questions.length;
    const passed = score >= exam.passMark;
    const rec = progress.get(exam.id);
    if (passed) progress.set(exam.id, true, { score: Math.max(score, rec?.done ? rec.score || 0 : 0), last: score });
    else if (rec?.done) progress.set(exam.id, true, { last: score }); // a pass is never revoked (1998: ghallexam only ever set to 1)
    else progress.set(exam.id, false, { last: score });
    paint(true);
  }

  // Match: tap-to-pair.
  function tapItem(id) {
    if (st.checked) return;
    st.pick = st.pick === id ? null : id;
    syncQuestion();
    if (st.pick) say(`${q().items.find((x) => x.id === id).label} selected. ${q().pickPrompt || "Choose where it goes."}`);
  }
  function tapSlot(tid) {
    if (st.checked) return;
    const qq = q();
    const cur = st.pairs[tid];
    if (st.pick) {
      // Remove the picked item from any slot it occupies, then place (swap back the current one).
      for (const k of Object.keys(st.pairs)) if (st.pairs[k] === st.pick) delete st.pairs[k];
      st.pairs[tid] = st.pick;
      const label = qq.items.find((x) => x.id === st.pick).label;
      st.pick = null;
      syncQuestion();
      say(`${label} placed with ${qq.targets.find((x) => x.id === tid).label}.${cur ? ` ${qq.items.find((x) => x.id === cur).label} returned to the list.` : ''}`);
      // Move focus to the next useful control.
      const free = root.querySelector('[data-item]:not([hidden])');
      (free || root.querySelector('[data-go]')).focus({ preventScroll: true });
    } else if (cur) {
      delete st.pairs[tid];
      st.pick = cur;
      syncQuestion();
      say(`${qq.items.find((x) => x.id === cur).label} picked up. ${qq.pickPrompt || "Choose where it goes."}`);
    }
  }

  function onClick(e) {
    const t = e.target.closest('button, a');
    if (!t || !root.contains(t)) return;
    if (t.matches('[data-start], [data-retry]')) { start(); return; }
    if (st.phase !== 'question') return;
    if (t.matches('[data-opt]')) { selectOpt(q().type === 'truefalse' ? t.dataset.opt === 'true' : t.dataset.opt); return; }
    if (t.matches('[data-item]')) { tapItem(t.dataset.item); return; }
    if (t.matches('[data-slot]')) { tapSlot(t.dataset.slot); return; }
    if (t.matches('[data-go]')) { if (st.checked) next(); else check(); }
  }

  function onKey(e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (st.phase !== 'question') return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const qq = q();
    const k = e.key.toLowerCase();
    if (k === 'enter') {
      // Let Enter on links / tray / slot buttons do their own thing.
      if (e.target.closest?.('a, [data-item], [data-slot], [data-start], [data-retry]')) return;
      e.preventDefault();
      if (st.checked) next();
      else if (e.target.matches?.('[data-opt]') && st.sel === null) {
        selectOpt(qq.type === 'truefalse' ? e.target.dataset.opt === 'true' : e.target.dataset.opt);
        check();
      } else check();
      return;
    }
    if (qq.type === 'match' || st.checked) return;
    const opts = [...root.querySelectorAll('[data-opt]')];
    let idx = -1;
    if (qq.type === 'truefalse') {
      if (k === 't' || k === '1' || k === 'a') idx = 0;
      else if (k === 'f' || k === '2' || k === 'b') idx = 1;
    } else if (/^[1-9]$/.test(k)) idx = +k - 1;
    else if (/^[a-h]$/.test(k)) idx = k.charCodeAt(0) - 97;
    if (['arrowdown', 'arrowright', 'arrowup', 'arrowleft'].includes(k) && e.target.matches?.('[data-opt]')) {
      const cur = opts.indexOf(e.target);
      idx = (cur + (k === 'arrowdown' || k === 'arrowright' ? 1 : -1) + opts.length) % opts.length;
      e.preventDefault();
    }
    if (idx >= 0 && idx < opts.length) {
      e.preventDefault();
      const b = opts[idx];
      selectOpt(qq.type === 'truefalse' ? b.dataset.opt === 'true' : b.dataset.opt);
      b.focus({ preventScroll: false });
    }
  }

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  cleanups.push(() => root.removeEventListener('click', onClick), () => document.removeEventListener('keydown', onKey));

  // Debug / test hook (mirrors window.__aes): drive the exam deterministically.
  window.__aesQuiz = {
    state: st,
    start(ns) {
      start();
      if (Array.isArray(ns)) { st.questions = ns.map((n) => exam.pool.find((x) => x.n === n)); st.i = 0; st.answers = []; resetQ(); paint(true); }
    },
    goto(i) { st.i = i; resetQ(); paint(true); },
    select: (k) => selectOpt(k),
    pair: (pairs) => { st.pairs = { ...pairs }; syncQuestion(); },
    pick: (id) => tapItem(id),
    check, next,
    finish(correctList) {
      st.answers = st.questions.map((qq, i) => {
        const ok = correctList ? !!correctList[i] : true;
        const wrong = qq.type === 'truefalse' ? !qq.answer : qq.type === 'match' ? Object.fromEntries(qq.targets.map((t, j) => [t.id, qq.answer[qq.targets[(j + 1) % 3].id]])) : qq.options.find((o) => o.key !== qq.answer).key;
        return { choice: ok ? qq.answer : wrong, correct: ok };
      });
      finish();
    },
  };
  cleanups.push(() => { if (window.__aesQuiz?.state === st) delete window.__aesQuiz; });

  const dispose = () => { alive = false; cleanups.forEach((f) => f()); };
  // Paint before resolving: the router awaits mount() and then focuses the h1.
  await ensureStyles();
  if (alive) { paint(false); root.style.visibility = ''; }
  if (exam?.title) document.title = `${exam.title} - Aspects of Electrosurgery`;
  return dispose;
}
