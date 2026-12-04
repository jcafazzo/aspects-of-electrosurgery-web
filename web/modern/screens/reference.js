// REFERENCE: #/bibliography (1998 movie BIB1) and #/credits (1998 movie
// CREDITS). ctx.params[0] = 'bibliography' | 'credits'. Content (verbatim):
// content/reference.js. 1998 flow kept: Quit -> BIB1 -> Continue -> CREDITS,
// so the bibliography ends with "Continue to the credits".

import { bibliography, credits, edition2026 } from '../content/reference.js';
import { esc, ensureCss, asset, video } from '../lib/util.js';

export const title = 'Reference';

function bibliographyView(icon) {
  const refs = bibliography.references.map((r) => `<li class="rf-ref">${esc(r)}</li>`).join('');
  return `
    <header class="rf-hero">
      <div class="wrap rf-hero__inner">
        <p class="kicker">Reference &middot; 1998 bibliography</p>
        <h1 class="rf-title display">${esc(bibliography.heading)}</h1>
        <p class="lead"><cite class="rf-cite">${esc(bibliography.title)}</cite>: the ${bibliography.references.length} references of the original course, as published in 1998.</p>
      </div>
    </header>
    <div class="wrap rf-main">
      <section class="rf-bib" aria-labelledby="rf-refs">
        <h2 class="rf-h2" id="rf-refs">${esc(bibliography.subheading)}</h2>
        <ol class="rf-refs" role="list">${refs}</ol>
      </section>
      <footer class="rf-foot">
        <p class="meta">Reproduced verbatim from the 1998 disc (movie ${esc(bibliography.movie)}), including its original spelling and order.</p>
        <div class="rf-foot__actions">
          <a class="btn btn--ghost btn--sm" href="../1998/?m=BIB1">${icon('disc', { size: 16 })}<span>Open the 1998 bibliography</span></a>
          <a class="btn btn--primary btn--sm" href="#/credits"><span>Continue to the credits</span>${icon('arrowRight', { size: 16 })}</a>
        </div>
      </footer>
    </div>`;
}

const lineHtml = (l) => {
  if (l.kind === 'gap') return '<span class="rf-gap" aria-hidden="true"></span>';
  if (l.kind === 'name') return `<span class="rf-name">${esc(l.text)}${l.post ? `<span class="rf-post">${esc(l.post)}</span>` : ''}</span>`;
  return `<span class="rf-line">${esc(l.text)}</span>`;
};

function creditsView(icon) {
  const roleText = (r) => (Array.isArray(r) ? r.join(' ') : r);
  const groups = credits.groups.map((g) => `
    <section class="rf-group" aria-label="${esc(roleText(g.role))}">
      <h3 class="rf-role">${esc(roleText(g.role))}</h3>
      <p class="rf-people">${g.lines.map(lineHtml).join('')}</p>
    </section>`).join('');
  const s = credits.screen;
  const v = credits.video;
  return `
    <header class="rf-hero">
      <div class="wrap rf-hero__inner">
        <p class="kicker">About &middot; 1998 credits</p>
        <h1 class="rf-title display">Credits</h1>
        <p class="lead">The credits of <cite class="rf-cite">${esc(credits.title)}</cite> as they rolled at the end of the 1998 disc.</p>
      </div>
    </header>
    <div class="wrap rf-main rf-credits">
      <article class="rf-roll" aria-labelledby="rf-roll-title">
        <h2 class="rf-roll__title" id="rf-roll-title">${esc(credits.title)}</h2>
        ${groups}
        <section class="rf-group rf-group--closing" aria-label="${esc(credits.closing[0].text)}">
          <p class="rf-people">${credits.closing.map(lineHtml).join('')}</p>
        </section>
      </article>
      <aside class="rf-orig" aria-label="The 1998 credits screen">
        <figure class="rf-fig">
          <div class="rf-fig__frame rf-fig__frame--video">
            <video class="rf-video" src="${esc(video(v.src))}" width="${v.w}" height="${v.h}" controls muted playsinline preload="metadata" aria-label="The 1998 rolling credits (silent video, ${Math.round(v.dur)} seconds)"></video>
          </div>
          <figcaption class="meta">The original rolling credits (${esc(v.source)}, silent, 2:21).</figcaption>
        </figure>
        <figure class="rf-fig">
          <div class="rf-fig__frame rf-fig__frame--screen">
            <img class="rf-logo" src="${esc(asset(s.logo.img))}" width="${s.logo.w}" height="${s.logo.h}" alt="${esc(s.logo.alt)}" decoding="async">
            <img class="rf-badges" src="${esc(asset(s.badges.img))}" width="${s.badges.w}" height="${s.badges.h}" alt="${esc(s.badges.alt)}" decoding="async">
            <p class="rf-copy">${esc(s.copyright)}</p>
          </div>
          <figcaption class="meta">The 1998 credits screen around the roll (movie ${esc(credits.movie)}).</figcaption>
        </figure>
      </aside>
    </div>
    <section class="rf-edition" aria-labelledby="rf-ed-title">
      <div class="wrap rf-edition__inner">
        <p class="kicker">This edition</p>
        <h2 class="rf-edition__title" id="rf-ed-title">${esc(edition2026.title)}</h2>
        ${edition2026.paragraphs.map((p) => `<p>${esc(p).replace('Aspects of Electrosurgery', '<cite class="rf-cite">Aspects of Electrosurgery</cite>')}</p>`).join('')}
        <div class="rf-foot__actions">
          <a class="btn btn--ghost btn--sm" href="../1998/">${icon('disc', { size: 16 })}<span>Play the faithful 1998 original</span></a>
          <a class="btn btn--ghost btn--sm" href="#/bibliography">${icon('book', { size: 16 })}<span>Bibliography</span></a>
          <a class="btn btn--ghost btn--sm" href="#/glossary">${icon('glossary', { size: 16 })}<span>Glossary</span></a>
        </div>
      </div>
    </section>`;
}

export async function mount(root, ctx) {
  const page = ctx.params[0] === 'credits' ? 'credits' : 'bibliography';
  await ensureCss(new URL('../styles/reference.css', import.meta.url).href);
  root.classList.add('rf', `rf--${page}`);
  root.innerHTML = page === 'credits' ? creditsView(ctx.icon) : bibliographyView(ctx.icon);
  document.title = `${page === 'credits' ? 'Credits' : 'Bibliography'} - Aspects of Electrosurgery`;
  // "Back" to the screen the learner came from (ctx.prevRoute, app.js), unless
  // that was the other reference page of the Quit -> BIB1 -> CREDITS flow.
  const back = ctx.prevRoute && !/^#\/(bibliography|credits)$/.test(ctx.prevRoute) ? ctx.prevRoute : null;
  if (back) root.querySelector('.rf-hero__inner')?.insertAdjacentHTML('afterbegin', `<a class="btn btn--ghost btn--sm rf-back" href="${esc(back)}">${ctx.icon('arrowLeft', { size: 16 })}<span>Back</span></a>`);
  return () => { root.querySelectorAll('video').forEach((v) => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch {} }); };
}
