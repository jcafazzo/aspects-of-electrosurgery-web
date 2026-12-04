// Small shared helpers for screens, the scene toolkit and content modules.

/** HTML-escape a value for text or attribute context. */
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** 75 -> "1:15". */
export const fmt = (s) => { s = Math.max(0, Math.round(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

export const pad2 = (n) => String(n).padStart(2, '0');
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** JSON localStorage wrapper that never throws (private mode). */
export const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};

/** Inject a stylesheet once (keyed by absolute URL); resolves when loaded (or after 1.5 s). */
export function ensureCss(href) {
  const abs = new URL(href, document.baseURI).href;
  let link = [...document.querySelectorAll('link[data-css]')].find((l) => l.dataset.css === abs);
  if (!link) {
    link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: abs });
    link.dataset.css = abs;
    document.head.append(link);
  }
  if (link.sheet) return Promise.resolve();
  return new Promise((r) => { link.addEventListener('load', r, { once: true }); link.addEventListener('error', r, { once: true }); setTimeout(r, 1500); });
}

/** Asset URL helpers usable from content modules without ctx. Paths are
 *  relative to web/modern/index.html (the document). */
export const asset = (hash) => `../assets/${hash}`;
export const video = (name) => `../video/${name}`;

/** Minimal WebVTT parser: [{ start, end, text }]. */
export function parseVTT(src) {
  const toSec = (s) => { const p = s.trim().split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
  const cues = [];
  for (const block of String(src).replace(/\r/g, '').split(/\n{2,}/)) {
    const lines = block.split('\n');
    const i = lines.findIndex((l) => l.includes('-->'));
    if (i < 0) continue;
    const [a, b] = lines[i].split('-->');
    const text = lines.slice(i + 1).join(' ').trim();
    if (text) cues.push({ start: toSec(a), end: toSec(b.trim().split(/\s+/)[0]), text });
  }
  return cues;
}
