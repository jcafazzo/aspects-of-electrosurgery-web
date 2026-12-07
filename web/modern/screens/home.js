// HOME: the 2026 equivalent of the 1998 main menu (a hospital corridor with
// three numbered doors). Same information architecture: three learning areas,
// the interactive ESU model, the exams, plus glossary/credits.

import { areas, topicIds, trackableIds, allTopicIds, credits, moduleItems, areaStart, course } from '../content/catalog.js';
import { ambient, motionToggle } from '../lib/ambient.js';

// Generated ambient loops (Grok, see README "Generated video"). Each starts and
// ends on its poster still, so the poster is the layout and the clip a bonus.
const HERO_LOOP = 'img/home_hero_loop.mp4';
const AREA_LOOPS = {
  hall: 'img/home_area_lecture.mp4',
  lab: 'img/home_area_biomed.mp4',
  or: 'img/home_area_or.mp4',
};

export const title = 'Course';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');

export function mount(root, ctx) {
  const { progress, icon } = ctx;
  const areaIcon = { hall: 'lecture', lab: 'lab', or: 'or' };

  const nextUp = () => {
    for (const a of areas) for (const m of a.modules) for (const t of m.topics) {
      if (!t.absent && !progress.isDone(t.id)) return { area: a, module: m, topic: t };
    }
    return null;
  };
  const kindLabel = (t) => (t.route?.startsWith('#/case/') ? 'video case' : 'lesson');

  const ring = (p, size = 44, label = '') => `
    <svg class="ring" viewBox="0 0 36 36" style="--p:${p};--size:${size}px" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>
      <circle class="ring__track" cx="18" cy="18" r="15.9155"/>
      <circle class="ring__value" cx="18" cy="18" r="15.9155" pathLength="100"/>
    </svg>`;

  const topicRow = (t) => {
    if (t.absent) {
      return `<li class="topic is-absent"><span class="check" aria-hidden="true"></span><span class="topic__title">${esc(t.title)}</span><span class="topic__note">not on the 1998 disc</span></li>`;
    }
    const done = progress.isDone(t.id);
    const intro = t.kind === 'intro';
    return `<li class="topic${done ? ' is-done' : ''}${intro ? ' is-intro' : ''}">
      <span class="check${done ? ' is-done' : ''}">${icon('check', { size: 12 })}</span>
      <a class="topic__title" href="${t.route}">${intro ? '<span class="topic__tag">Introduction</span> ' : ''}${esc(t.title)}</a>
      <span class="visually-hidden">${done ? '(completed)' : ''} ${kindLabel(t)}</span>
    </li>`;
  };

  const moduleRow = (m, i) => {
    const ids = m.topics.filter((t) => !t.absent).map((t) => t.id);
    const done = progress.count(ids);
    return `<li class="module">
      <details>
        <summary>
          <span class="module__n mono">${pad(i + 1)}</span>
          <span class="module__title">${esc(m.title)}</span>
          <span class="module__count num">${done ? `${done}/` : ''}${ids.length}<span class="visually-hidden"> topics</span></span>
          <span class="module__chev">${icon('chevronDown', { size: 16 })}</span>
        </summary>
        <ul class="topics" role="list">${[...(m.intro ? [m.intro] : []), ...m.topics].map(topicRow).join('')}</ul>
      </details>
    </li>`;
  };

  const areaCard = (a) => {
    const ids = topicIds(a);
    const track = trackableIds(a);
    const done = progress.count(track);
    const p = progress.ratio(track);
    const extras = [a.interactive && 'interactive model', a.exam && 'exam'].filter(Boolean).join(' + ');
    const start = areaStart(a);
    const more = [a.interactive, a.exam].filter(Boolean).map((x) => `<li class="topic topic--extra${progress.isDone(x.id) ? ' is-done' : ''}"><span class="check${progress.isDone(x.id) ? ' is-done' : ''}">${icon('check', { size: 12 })}</span><a class="topic__title" href="${x.route}">${esc(x.title)}</a></li>`).join('');
    return `<article class="card area" style="--area:var(--area-${a.n})" aria-labelledby="area-${a.id}">
      <a class="card__media area__media" href="${start.route}" tabindex="-1" aria-hidden="true">
        <img src="${a.image}" alt="" loading="lazy" decoding="async" width="1200" height="900">
        <span class="area__badge"><span class="area__pip"></span><span class="mono">${pad(a.n)}</span></span>
        <span class="area__icon">${icon(areaIcon[a.id], { size: 18 })}</span>
      </a>
      <div class="card__body area__body">
        <header class="area__head">
          <h3 class="area__name" id="area-${a.id}"><a href="${start.route}">${esc(a.name)}</a></h3>
          <p class="area__sub serif">${esc(a.subtitle)}</p>
        </header>
        <p class="area__blurb">${esc(a.blurb)}</p>
        <div class="area__stats">
          <span class="num"><strong>${a.modules.length}</strong> modules</span>
          <span class="num"><strong>${ids.length}</strong> topics</span>
          ${extras ? `<span>+ ${extras}</span>` : ''}
        </div>
        <ol class="modules" role="list" aria-label="${esc(a.name)} syllabus">${a.modules.map(moduleRow).join('')}</ol>
        <ul class="topics topics--extra" role="list" aria-label="${esc(a.name)} model and exam">${more}</ul>
        <div class="area__foot">
          <div class="area__progress">
            <div class="progress" style="--p:${p}" role="progressbar" aria-valuemin="0" aria-valuemax="${track.length}" aria-valuenow="${done}" aria-label="${esc(a.name)} progress"></div>
            <span class="meta num">${done} of ${track.length} complete</span>
          </div>
          <a class="btn btn--secondary area__cta" href="${start.route}"><span>Start: ${esc(start.title)}</span>${icon('arrowRight', { size: 18 })}</a>
        </div>
      </div>
    </article>`;
  };

  const examRows = () => areas.map((a) => {
    const done = progress.isDone(a.exam.id);
    const score = progress.get(a.exam.id)?.score;
    return `<li class="exam-row">
      <span class="exam-row__pip" style="--area:var(--area-${a.n})"></span>
      <a class="exam-row__title" href="${a.exam.route}">${esc(a.name)}</a>
      <span class="exam-row__state ${done ? 'is-done' : ''}">${done ? (score != null ? `${Math.round(score * 100)}%` : 'Passed') : 'Not taken'}</span>
    </li>`;
  }).join('');

  function render() {
    const all = allTopicIds();
    const everything = areas.flatMap(trackableIds);
    const doneAll = progress.count(everything);
    const pAll = progress.ratio(everything);
    const next = nextUp();
    const started = doneAll > 0;
    const resumeHref = !next ? '#/quiz' : started ? next.topic.route : areaStart(areas[0]).route;
    const resumeLabel = !next ? 'Review with the exams' : started ? `Continue: ${next.topic.title}` : 'Begin in the Lecture Hall';

    root.innerHTML = `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__art" aria-hidden="true">
        <img src="img/hero.jpg" alt="" width="1672" height="941" fetchpriority="high" decoding="async">
      </div>
      <div class="hero__inner wrap">
        <div class="hero__copy">
          <p class="kicker hero__kicker"><span class="dot"></span>2026 edition &middot; preview</p>
          <h1 class="hero__title serif" id="hero-title"><span class="hero__title-a">Aspects of</span> <span class="hero__title-b">Electrosurgery</span></h1>
          <p class="lead hero__lead">The physics, the technology and the clinical practice of electrosurgery. The 1998 Toronto Hospital course, re-presented with its original narration and operating-room video.</p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="${resumeHref}">${icon(started ? 'play' : 'arrowRight', { size: 18 })}<span>${esc(resumeLabel)}</span></a>
            <a class="btn btn--ghost" href="#/esu">${icon('waveform', { size: 18 })}<span>Try the ESU model</span></a>
            <a class="btn btn--ghost" href="#/intro">${icon('play', { size: 18 })}<span>Watch the introduction</span></a>
          </div>
          <dl class="hero__stats">
            <div><dt>Areas</dt><dd class="num">${areas.length}</dd></div>
            <div><dt>Topics</dt><dd class="num">${all.length}</dd></div>
            <div><dt>Exams</dt><dd class="num">${areas.length}</dd></div>
            <div class="hero__stat-progress">
              <dt>Your progress</dt>
              <dd class="num">${ring(pAll, 28)}<span>${Math.round(pAll * 100)}%</span></dd>
            </div>
          </dl>
        </div>
        <div class="hero__foot">
          <p class="hero__credit meta">${esc(credits.original)}.
            <a href="${credits.originalHref}">Play the faithful original ${icon('external', { size: 14 })}</a></p>
          <span class="hero__motion" data-motion></span>
        </div>
      </div>
    </section>

    <section class="section wrap" aria-labelledby="areas-title">
      <header class="section__head">
        <div>
          <p class="kicker">The course</p>
          <h2 class="section__title display" id="areas-title">Three rooms, one practice.</h2>
        </div>
        <p class="section__intro muted">The 1998 disc opened on a hospital corridor with three numbered doors. The rooms and their syllabus are unchanged; everything around them is new.</p>
      </header>
      <div class="areas">${areas.map(areaCard).join('')}</div>
    </section>

    <section class="section wrap" aria-labelledby="practice-title">
      <header class="section__head">
        <div>
          <p class="kicker">Practice</p>
          <h2 class="section__title display" id="practice-title">Try it, then prove it.</h2>
        </div>
        <p class="section__intro muted">Every ESU shares one convention: <span class="chip chip--cut"><span class="dot"></span>Cut is yellow</span> <span class="chip chip--coag"><span class="dot"></span>Coag is blue</span>. The interactive model and the case footage use it throughout.</p>
      </header>
      <div class="bento">
        <article class="card card--interactive tile tile--esu">
          <div class="card__media"><img src="img/tile_esu.jpg" alt="" loading="lazy" decoding="async" width="1200" height="800"></div>
          <div class="card__body tile__body">
            <p class="kicker">Biomed Lab &middot; Interactive</p>
            <h3 class="tile__title"><a class="card__link" href="#/esu">The ESU model</a></h3>
            <p class="muted">Power the unit, choose pure cut, blend or spray coag, and watch the waveform and duty cycle respond on the scope.</p>
            <div class="tile__chips"><span class="chip chip--cut">Pure cut &middot; 100%</span><span class="chip">Blend</span><span class="chip chip--coag">Spray coag &middot; 6%</span></div>
            <span class="link-arrow tile__go">Open the model ${icon('arrowRight', { size: 18 })}</span>
          </div>
        </article>
        <article class="card card--interactive tile tile--case">
          <div class="card__media"><img src="img/tile_case.jpg" alt="" loading="lazy" decoding="async" width="1200" height="800"></div>
          <div class="card__body tile__body">
            <p class="kicker">Operating Room &middot; Video case</p>
            <h3 class="tile__title"><a class="card__link" href="#/case/or1">In the theatre</a></h3>
            <p class="muted">Original OR footage, chaptered and narrated, with the generator settings shown beside each step.</p>
            <span class="link-arrow tile__go">Watch case 1 ${icon('arrowRight', { size: 18 })}</span>
          </div>
        </article>
        <article class="card card--interactive tile tile--exam">
          <div class="card__media"><img src="img/tile_exam.jpg" alt="" loading="lazy" decoding="async" width="1200" height="800"></div>
          <div class="card__body tile__body">
            <p class="kicker">Self-assessment</p>
            <h3 class="tile__title"><a class="card__link" href="#/quiz">The exams</a></h3>
            <p class="muted">One exam per room, from the original disc, with an explanation for every answer.</p>
            <ul class="exam-rows" role="list">${examRows()}</ul>
          </div>
        </article>
      </div>
    </section>

    <section class="section wrap colophon" aria-labelledby="colophon-title">
      <figure class="colophon__then">
        <img src="img/original-menu.jpg" alt="The 1998 main menu: three numbered blocks for the Lecture Hall, Biomed Lab and Operating Room beside an exit sign, with the title in teal italic." loading="lazy" decoding="async" width="640" height="480">
        <figcaption class="meta">The original main menu, 640 &times; 480, 256 colours.</figcaption>
      </figure>
      <div class="colophon__copy">
        <p class="kicker">About this edition</p>
        <h2 class="colophon__title serif" id="colophon-title">${esc(credits.title)}</h2>
        <p class="colophon__orig">${esc(credits.original)}.</p>
        <p class="muted">${esc(credits.edition)}. The lectures, narration, video and exams are the original material; the presentation, artwork and interaction are rebuilt for current screens, keyboards and assistive technology. The faithful rebuild of the CD-ROM remains one click away.</p>
        <div class="colophon__actions">
          <a class="btn btn--secondary" href="${credits.originalHref}">${icon('disc', { size: 18 })}<span>Open the 1998 original</span></a>
          <a class="btn btn--ghost" href="${course.intro.route}">${icon('play', { size: 18 })}<span>${esc(course.intro.title)}</span></a>
          <a class="btn btn--ghost" href="#/glossary">${icon('glossary', { size: 18 })}<span>Glossary</span></a>
          <a class="btn btn--ghost" href="#/bibliography">${icon('book', { size: 18 })}<span>Bibliography</span></a>
          <a class="btn btn--ghost" href="#/credits">${icon('info', { size: 18 })}<span>Credits</span></a>
        </div>
      </div>
    </section>`;
  }

  // Ambient motion: hero loops while in view (with a pause control); area
  // pictures move only on hover/focus (touch: the one card most in view).
  let motion = [];
  function attachMotion() {
    motion.forEach((m) => m.destroy());
    motion = [];
    const art = root.querySelector('.hero__art');
    if (art && HERO_LOOP) {
      motion.push(ambient(art, { src: HERO_LOOP, poster: 'img/hero.jpg', className: 'hero__video' }));
      const slot = root.querySelector('[data-motion]');
      const t = motionToggle({ className: 'hero__motion-btn' });
      slot.append(t);
      motion.push({ destroy: () => t.destroy() });
    }
    for (const a of areas) {
      const src = AREA_LOOPS[a.id];
      const card = root.querySelector(`[aria-labelledby="area-${a.id}"]`);
      const media = card?.querySelector('.area__media');
      if (src && media) motion.push(ambient(media, { src, poster: a.image, trigger: card, threshold: 0.35 }));
    }
  }

  render();
  attachMotion();

  // Keep open <details> state across progress-driven re-renders.
  const off = progress.onChange(() => {
    const open = [...root.querySelectorAll('details[open] .module__title')].map((n) => n.textContent);
    render();
    attachMotion();
    root.querySelectorAll('details').forEach((d) => { if (open.includes(d.querySelector('.module__title').textContent)) d.open = true; });
  });

  return () => { off(); motion.forEach((m) => m.destroy()); };
}
