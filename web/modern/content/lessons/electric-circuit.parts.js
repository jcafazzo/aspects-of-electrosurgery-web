// Shared drawing parts for the module "The electric circuit in electrosurgery"
// (lessons electric-circuit, ohms, analogy, preferential-flow). Not a lesson
// module itself: plain SVG-string helpers in the visual language of
// content/lessons/circuit.js (glass AC source with an amber sine, metal
// resistor with colour bands, dark conductors carrying teal current dots),
// plus the cardiovascular counterparts (heart, major vessels, capillary bed).
// All coordinates are 960x540 viewBox units. Styles: ./electric-circuit.css
// (class prefix "ec-"). No DOM access at import time.

/* ------------------------------------------------------------------ defs */
/** Gradients shared by every drawing. `p` = unique id prefix per scene. */
export const defs = (p) => `
  <radialGradient id="${p}-glass" cx="40%" cy="35%" r="75%">
    <stop offset="0" stop-color="#3fd0bd" stop-opacity=".55"/><stop offset=".55" stop-color="#0f6f66" stop-opacity=".55"/><stop offset="1" stop-color="#062b27" stop-opacity=".9"/>
  </radialGradient>
  <linearGradient id="${p}-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5ebdf"/><stop offset="1" stop-color="#0b6157"/></linearGradient>
  <linearGradient id="${p}-metal" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#2a343b"/><stop offset=".35" stop-color="#5d6b73"/><stop offset=".7" stop-color="#3a464e"/><stop offset="1" stop-color="#1e262c"/>
  </linearGradient>
  <linearGradient id="${p}-metalh" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2a343b"/><stop offset=".35" stop-color="#5d6b73"/><stop offset=".7" stop-color="#3a464e"/><stop offset="1" stop-color="#1e262c"/>
  </linearGradient>
  <radialGradient id="${p}-heart" cx="38%" cy="34%" r="80%">
    <stop offset="0" stop-color="#ffb3ad"/><stop offset=".45" stop-color="#e0574f"/><stop offset="1" stop-color="#7a1714"/>
  </radialGradient>
  <linearGradient id="${p}-aorta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d2cc"/><stop offset="1" stop-color="#b9605a"/></linearGradient>
  <linearGradient id="${p}-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f6f4"/><stop offset="1" stop-color="#c9d2cf"/></linearGradient>
  <clipPath id="${p}-bed"><ellipse cx="0" cy="0" rx="58" ry="104"/></clipPath>`;

/* ------------------------------------------------------------------ conductors */
/** A conductor: dark casing + core (core lights with .is-on via data-hl). */
export const wire = (d, o = {}) =>
  `<path class="ec-wire ec-wire--shadow" d="${d}"/><path class="ec-wire ec-wire--core ${o.cls || ''}" d="${d}"${cue(o)}/>`;
/** Current dots travelling along d (direction of the path). */
export const dots = (d, o = {}) =>
  `<path class="ec-dots ${o.cls || ''}" d="${d}"${o.style ? ` style="${o.style}"` : ''}${cue(o)}/>`;
const cue = (o) => `${o.at ? ` data-at="${o.at}"` : ''}${o.hl ? ` data-hl="${o.hl}"` : ''}`;

/* ------------------------------------------------------------------ components */
/** Glass AC voltage source (as in circuit.js), centre x,y, radius r. */
export function source(p, x, y, o = {}) {
  const r = o.r || 76, k = r / 76;
  const sine = `M${x - 54 * k} ${y} C${x - 36 * k} ${y - 48 * k} ${x - 18 * k} ${y - 48 * k} ${x} ${y} S${x + 36 * k} ${y + 48 * k} ${x + 54 * k} ${y}`;
  return `<g class="ec-source ${o.cls || ''}"${cue(o)}>
    <circle class="ec-ring" cx="${x}" cy="${y}" r="${r + 20 * k}"${o.ring ? ` data-hl="${o.ring}"` : ''}/>
    <rect x="${x - 14 * k}" y="${y - r - 16 * k}" width="${28 * k}" height="${22 * k}" rx="${5 * k}" class="ec-cap"/>
    <rect x="${x - 14 * k}" y="${y + r - 6 * k}" width="${28 * k}" height="${22 * k}" rx="${5 * k}" class="ec-cap"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="#06201d"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}-glass)" stroke="url(#${p}-rim)" stroke-width="${2.5 * k}"/>
    <ellipse cx="${x - 24 * k}" cy="${y - 38 * k}" rx="${34 * k}" ry="${16 * k}" fill="#fff" opacity=".10" transform="rotate(-28 ${x - 24 * k} ${y - 38 * k})"/>
    <path class="ec-sine" d="${sine}" style="stroke-width:${6 * k}px"/>
  </g>`;
}

/** Metal resistor body, vertical, centre x,y; o.h = body length (default 140). */
export function resistor(p, x, y, o = {}) {
  const w = o.w || 60, h = o.h || 140, top = y - h / 2;
  const bands = [[0.16, '#c99a4a', 0.85], [0.33, '#2fc0ab', 0.8], [0.5, '#8a6bd8', 0.75], [0.76, '#d65b5b', 0.75]];
  return `<g class="ec-res ${o.cls || ''}"${cue(o)}>
    <rect class="ec-ring" x="${x - w / 2 - 20}" y="${top - 22}" width="${w + 40}" height="${h + 44}" rx="30"${o.ring ? ` data-hl="${o.ring}"` : ''}/>
    <rect x="${x - 6}" y="${top - 24}" width="12" height="30" rx="3" class="ec-cap"/>
    <rect x="${x - 6}" y="${top + h - 6}" width="12" height="30" rx="3" class="ec-cap"/>
    <rect x="${x - w / 2}" y="${top}" width="${w}" height="${h}" rx="${Math.min(18, h / 4)}" fill="url(#${p}-metal)" stroke="rgba(255,255,255,.14)"/>
    ${bands.map(([f, c, op]) => `<rect x="${x - w / 2}" y="${(top + f * h).toFixed(1)}" width="${w}" height="9" fill="${c}" opacity="${op}"/>`).join('')}
    <rect x="${x - w / 2 + 4}" y="${top + 2}" width="10" height="${h - 4}" rx="5" fill="#fff" opacity=".07"/>
  </g>`;
}

/** Horizontal resistor body (for parallel branches), centre x,y, length l. */
export function resistorH(p, x, y, o = {}) {
  const l = o.l || 120, t = o.t || 36, left = x - l / 2;
  const bands = [[0.18, '#c99a4a'], [0.36, '#2fc0ab'], [0.54, '#8a6bd8'], [0.8, '#d65b5b']];
  return `<g class="ec-res ${o.cls || ''}"${cue(o)}>
    <rect x="${left}" y="${y - t / 2}" width="${l}" height="${t}" rx="${t / 2.4}" fill="url(#${p}-metalh)" stroke="rgba(255,255,255,.14)"/>
    ${bands.map(([f, c]) => `<rect x="${(left + f * l).toFixed(1)}" y="${y - t / 2}" width="7" height="${t}" fill="${c}" opacity=".8"/>`).join('')}
    <rect x="${left + 4}" y="${y - t / 2 + 4}" width="${l - 8}" height="6" rx="3" fill="#fff" opacity=".08"/>
  </g>`;
}

/** Knife switch between (x1,y) and (x2,y); the lever pivots at x1 (.ec-lever). */
export function knifeSwitch(x1, x2, y, o = {}) {
  const L = x2 - x1;
  return `<g class="ec-switch ${o.cls || ''}"${cue(o)}>
    <circle class="ec-switch__post" cx="${x1}" cy="${y}" r="9"/><circle class="ec-switch__post" cx="${x2}" cy="${y}" r="9"/>
    <g class="ec-lever" style="transform-origin:${x1}px ${y}px"><path d="M${x1} ${y} L${x1 + L} ${y}"/><circle cx="${x1 + L - 4}" cy="${y}" r="6"/></g>
  </g>`;
}

/** Ammeter dial centred at x,y (0-10 AMPS). The needle (.ec-needle) is rotated by the scene. */
export function ammeter(p, x, y, o = {}) {
  const w = o.w || 150, h = o.h || 92, cx = x, cy = y + h * 0.36, R = h * 0.62;
  const tick = (v) => { const a = (-60 + v * 12) * Math.PI / 180; const r1 = R, r2 = R - (v % 5 ? 7 : 12); return `<path d="M${(cx + r1 * Math.sin(a)).toFixed(1)} ${(cy - r1 * Math.cos(a)).toFixed(1)} L${(cx + r2 * Math.sin(a)).toFixed(1)} ${(cy - r2 * Math.cos(a)).toFixed(1)}"/>`; };
  const num = (v) => { const a = (-60 + v * 12) * Math.PI / 180, r = R + 11; return `<text x="${(cx + r * Math.sin(a)).toFixed(1)}" y="${(cy - r * Math.cos(a) + 4).toFixed(1)}" text-anchor="middle">${v}</text>`; };
  return `<g class="ec-meter ${o.cls || ''}"${cue(o)}>
    <rect class="ec-ring" x="${x - w / 2 - 10}" y="${y - h / 2 - 10}" width="${w + 20}" height="${h + 20}" rx="18"${o.ring ? ` data-hl="${o.ring}"` : ''}/>
    <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" fill="#141a1e" stroke="rgba(255,255,255,.16)"/>
    <rect x="${x - w / 2 + 6}" y="${y - h / 2 + 6}" width="${w - 12}" height="${h - 12}" rx="6" fill="url(#${p}-face)"/>
    <g class="ec-meter__ticks">${Array.from({ length: 11 }, (_, i) => tick(i)).join('')}</g>
    <g class="ec-meter__num">${[0, 5, 10].map(num).join('')}</g>
    <text class="ec-meter__unit" x="${cx}" y="${y + h / 2 - 14}" text-anchor="middle">AMPS</text>
    <g class="ec-needle" style="transform-origin:${cx}px ${cy}px"><path d="M${cx} ${cy} L${cx} ${cy - R + 4}"/></g>
    <circle cx="${cx}" cy="${cy}" r="5" fill="#1d2326"/>
  </g>`;
}

/* ------------------------------------------------------------------ cardiovascular */
/** Stylised heart (pumping with .ec-beat), centred x,y, scale s. */
export function heart(p, x, y, o = {}) {
  const s = o.s || 1;
  return `<g class="ec-heart ${o.cls || ''}" transform="translate(${x} ${y}) scale(${s})"${cue(o)}>
    <ellipse class="ec-ring" cx="0" cy="8" rx="98" ry="112"${o.ring ? ` data-hl="${o.ring}"` : ''}/>
    <g class="ec-heart__beat">
      <path d="M-18 -58 C-22 -92 -6 -110 22 -110 C46 -110 62 -96 64 -74" fill="none" stroke="url(#${p}-aorta)" stroke-width="22" stroke-linecap="round"/>
      <path d="M-44 -46 C-50 -76 -40 -96 -26 -104" fill="none" stroke="#c9928d" stroke-width="16" stroke-linecap="round"/>
      <path d="M8 -60 C34 -84 70 -70 74 -40 C80 2 50 56 2 92 C-14 104 -24 104 -32 94 C-66 58 -84 14 -74 -24 C-66 -56 -30 -72 8 -60 Z" fill="url(#${p}-heart)" stroke="#5c100e" stroke-width="2"/>
      <path d="M2 -56 C-6 -14 -2 40 -12 96" fill="none" stroke="#8f2420" stroke-width="3" opacity=".55"/>
      <ellipse cx="-30" cy="-30" rx="22" ry="12" fill="#fff" opacity=".22" transform="rotate(-30 -30 -30)"/>
    </g>
  </g>`;
}

/** Capillary bed: an oval mesh of minor vessels, centred x,y, scale s. */
export function capillaries(p, x, y, o = {}) {
  const s = o.s || 1;
  const cells = [];
  for (let r = -5; r <= 5; r++) for (let c = -3; c <= 3; c++) {
    const cx = c * 22 + (r % 2 ? 11 : 0), cy = r * 20;
    if ((cx / 58) ** 2 + (cy / 104) ** 2 < 0.9) cells.push(`<ellipse cx="${cx}" cy="${cy}" rx="8.5" ry="7" transform="rotate(${(r * 17 + c * 23) % 40 - 20} ${cx} ${cy})"/>`);
  }
  return `<g class="ec-bed ${o.cls || ''}" transform="translate(${x} ${y}) scale(${s})"${cue(o)}>
    <ellipse class="ec-ring" cx="0" cy="0" rx="82" ry="128"${o.ring ? ` data-hl="${o.ring}"` : ''}/>
    <ellipse cx="0" cy="0" rx="60" ry="106" class="ec-bed__fill"/>
    <g clip-path="url(#${p}-bed)" class="ec-bed__mesh">${cells.join('')}</g>
    <ellipse cx="0" cy="0" rx="60" ry="106" class="ec-bed__rim"/>
  </g>`;
}

/** A blood vessel: a thick red tube along d (core lights with data-hl). */
export const vessel = (d, o = {}) =>
  `<path class="ec-vessel ec-vessel--edge" d="${d}" style="stroke-width:${(o.w || 30) + 6}px"/><path class="ec-vessel ec-vessel--core ${o.cls || ''}" d="${d}" style="stroke-width:${o.w || 30}px"${cue(o)}/><path class="ec-vessel ec-vessel--sheen" d="${d}" style="stroke-width:${Math.max(3, (o.w || 30) * 0.22)}px"/>`;

/* ------------------------------------------------------------------ whole drawings */
// Loop geometry of the simple circuit (source left, resistor right).
export const LOOP = {
  sx: 250, sy: 262, rx: 710, ry: 262,
  top: 'M250 186 C250 134 280 112 330 112 L630 112 C680 112 710 134 710 192',
  bottom: 'M710 332 C710 386 680 408 630 408 L330 408 C280 408 250 386 250 338',
};
/** Closed current path for the dots (clockwise: source top -> resistor -> back). */
export const LOOP_FLOW = `${LOOP.top} L710 332 C710 386 680 408 630 408 L330 408 C280 408 250 386 250 338 Z`;

/** Simple circuit: source, resistor, conductors, optional dots. o.split(x1,x2) leaves a gap in the top wire. */
export function circuit(p, o = {}) {
  const top = o.gap
    ? `M250 186 C250 134 280 112 330 112 L${o.gap[0]} 112 M${o.gap[1]} 112 L630 112 C680 112 710 134 710 192`
    : LOOP.top;
  return `<g class="ec-circuit">
    ${o.pathAt ? `<g data-at="${o.pathAt}">` : '<g>'}${wire(top, { hl: o.pathHl })}${wire(LOOP.bottom, { hl: o.pathHl, cls: 'ec-wire--bottom' })}</g>
    ${o.flow === false ? '' : dots(LOOP_FLOW, { cls: o.flowCls || '', at: o.flowAt })}
    ${source(p, LOOP.sx, LOOP.sy, { at: o.srcAt, ring: o.srcHl, cls: o.srcCls })}
    ${resistor(p, LOOP.rx, LOOP.ry, { at: o.resAt, ring: o.resHl, h: o.resH, cls: o.resCls })}
  </g>`;
}

/** The cardiovascular circulation (heart left, capillary bed right, major vessels top and bottom). */
export const CV = {
  top: 'M300 168 C300 128 324 112 364 112 L716 112 C760 112 790 132 790 172',
  bottom: 'M790 356 C790 396 760 412 716 412 L364 412 C324 412 300 396 300 360',
};
export const CV_FLOW = `${CV.top} L790 356 C790 396 760 412 716 412 L364 412 C324 412 300 396 300 360 Z`;
export function circulation(p, o = {}) {
  return `<g class="ec-cv">
    <g${o.vesselHl ? ` data-hl="${o.vesselHl}"` : ''} class="ec-cv__vessels">${vessel(CV.top)}${vessel(CV.bottom)}</g>
    ${o.flow === false ? '' : dots(CV_FLOW, { cls: `ec-dots--blood ${o.flowCls || ''}`, at: o.flowAt })}
    ${capillaries(p, 790, 262, { ring: o.bedHl })}
    ${heart(p, 300, 262, { ring: o.heartHl, s: 0.92 })}
  </g>`;
}

/* ------------------------------------------------------------------ custom-scene lifecycle */
/**
 * A step's scene object is reused when the learner revisits the step, and the
 * player destroys the outgoing instance ~500 ms after mounting the new one.
 * Per-mount state therefore lives in an instance record; destroy() cleans up
 * only the instance(s) being removed (host marked .is-leaving or detached), or
 * all of them when the whole lesson is disposed.
 *   const life = lifecycle();  mount(host) { const me = life.add(host); me.cleanup.push(fn); }
 *   destroy() { life.destroy(); }
 */
export function lifecycle() {
  const live = new Set();
  return {
    add(host) { const me = { host, cleanup: [] }; live.add(me); return me; },
    destroy() {
      const all = [...live];
      const going = all.filter((i) => !i.host.isConnected || i.host.classList.contains('is-leaving'));
      for (const i of (going.length ? going : all)) { i.cleanup.forEach((f) => { try { f(); } catch { /* ignore */ } }); live.delete(i); }
    },
  };
}
