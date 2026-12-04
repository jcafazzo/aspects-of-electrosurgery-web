// Case-module helper (not a case: files starting with "_" are skipped by the
// checker's case scan). Builds a scene object (lib/scenes.js contract) that
// re-assembles an ORIGINAL 1998 screen region from its bitmap members, exactly
// where the score placed them, framed as an "original 1998 figure":
//
//   original({
//     w, h,                       box size in 1998 stage pixels (the crop)
//     base:   [layer, ...],       always drawn (bottom first)
//     frames: [[layer, ...], ...] an animation drawn over `base` (score order)
//     fps, loop, start, hold      frame rate; loop or stop on the last frame;
//                                 start = chapter time (s) of frame 0; before it
//                                 frame 0 is shown (hold: 'none' hides frames)
//     timeline: (t) => index      optional: custom frame choice (overrides fps)
//     overlays: [{ layers, at, blink }]  layers shown on cue (beat name `at`),
//                                 `blink` = on/off period in s while shown
//     labels: [{ text, x, y, at, track: [[t, x, y], ...], cls }]
//                                 verbatim on-screen words as live text (% of box),
//                                 revealed on cue; `track` moves them over time
//     caption, alt, max (upscale cap, default 3), at (cue for the whole figure)
//   })
//   layer = { img: '<asset hash>.png' | 'img/<slug>_*.png', x, y, w, h, ink }
//   x/y = top-left in box pixels (score loc - member reg point - crop origin);
//   ink 36 (background transparent) and 8 (matte) are drawn with
//   mix-blend-mode: multiply, which keys out white over the light 1998 boards.
//
// Styles: styles/case.css (.co-*). Uses only api.asset() from the player.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isPath = (p) => /\//.test(p);

export function original({ w, h, base = [], frames = [], fps = 8, loop = true, start = 0, hold = 'first', timeline, overlays = [], labels = [], caption = 'Original 1998 figure', alt = '', max = 3, at } = {}) {
  let ro = null, frameEls = [], cur = -2, labelEls = [], blinkEls = [];
  const all = [...base, ...frames.flat(), ...overlays.flatMap((o) => o.layers)];
  const src = (api, l) => (isPath(l.img) ? l.img : api.asset(l.img));
  const layer = (api, l) => `<img class="co-layer${l.ink === 36 || l.ink === 8 ? ' co-layer--key' : ''}" src="${esc(src(api, l))}" alt="" decoding="async" style="left:${(l.x / w) * 100}%;top:${(l.y / h) * 100}%;width:${(l.w / w) * 100}%;height:${(l.h / h) * 100}%">`;
  const pos = (l, t) => {
    if (!l.track?.length) return [l.x, l.y];
    const k = l.track;
    if (t <= k[0][0]) return [k[0][1], k[0][2]];
    for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i], u = (t - a[0]) / (b[0] - a[0]); return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
    const z = k[k.length - 1]; return [z[1], z[2]];
  };
  return {
    kind: 'original',
    fill: true,   // the case player gives it the whole scene column, not a 16:9 box
    assets: all.filter((l) => !isPath(l.img)).map((l) => l.img),
    images: all.filter((l) => isPath(l.img)).map((l) => l.img),
    mount(el, api) {
      el.classList.add('co-fig');
      el.innerHTML = `<figure class="co-frame"${at ? ` data-at="${esc(at)}"` : ''}>
        <div class="co-box" role="img" aria-label="${esc(alt)}" style="aspect-ratio:${w} / ${h}">
          ${base.map((l) => layer(api, l)).join('')}
          ${frames.map((f, i) => `<div class="co-step" data-k="${i}" hidden>${f.map((l) => layer(api, l)).join('')}</div>`).join('')}
          ${overlays.map((o) => `<div class="co-step co-over"${o.at ? ` data-at="${esc(o.at)}"` : ''}${o.blink ? ` data-blink="${o.blink}"` : ''}>${o.layers.map((l) => layer(api, l)).join('')}</div>`).join('')}
          ${labels.map((l) => `<span class="co-label ${esc(l.cls || '')}"${l.at ? ` data-at="${esc(l.at)}"` : ''} style="left:${l.x}%;top:${l.y}%">${esc(l.text)}</span>`).join('')}
        </div>
        <figcaption class="co-cap">${esc(caption)}</figcaption>
      </figure>`;
      frameEls = [...el.querySelectorAll('.co-step[data-k]')];
      labelEls = [...el.querySelectorAll('.co-label')];
      blinkEls = [...el.querySelectorAll('[data-blink]')];
      const fr = el.firstElementChild;
      const fit = () => {
        const s = Math.max(0.4, Math.min(max, (el.clientWidth - 16) / w, (el.clientHeight - 34) / h));
        fr.style.setProperty('--w', `${Math.round(w * s)}px`);
      };
      ro = new ResizeObserver(fit); ro.observe(el); fit();
      this.update(0, api);
    },
    update(t, api) {
      let k = -1;
      if (frames.length) {
        if (timeline) k = timeline(t);
        else if (t < start) k = hold === 'none' ? -1 : 0;
        else if (api.reduced) k = frames.length - 1;
        else { k = Math.floor((t - start) * fps); k = loop ? k % frames.length : Math.min(k, frames.length - 1); }
      }
      if (k !== cur) { frameEls.forEach((f, i) => { f.hidden = i !== k; }); cur = k; }
      labels.forEach((l, i) => { if (l.track) { const [x, y] = pos(l, t); labelEls[i].style.left = `${x}%`; labelEls[i].style.top = `${y}%`; } });
      for (const b of blinkEls) { const p = Number(b.dataset.blink); b.classList.toggle('is-blink-off', !api.reduced && Math.floor(t / p) % 2 === 1); }
    },
    destroy() { ro?.disconnect(); },
  };
}

/** Shift a scene's clock: the inner scene sees t - t0 (and nothing before t0). */
export const delayed = (scene, t0) => ({ ...scene, update: scene.update ? (t, api) => scene.update(Math.max(0, t - t0), api) : undefined });

export default { original, delayed };
