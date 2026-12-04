#!/usr/bin/env node
// Validate 2026-edition content modules against the contracts (AUTHORING.md).
//
//   node tools/modern_check.mjs                 all authored lessons, cases and exams + catalog
//   node tools/modern_check.mjs circuit or1     by slug (content/lessons|cases/<slug>.js)
//   node tools/modern_check.mjs hall.circuit.ohms exam.hall hall   by catalog id / exam key
//   --strict   treat warnings as errors      --quiet   only problems
//
// Checks: `node --check` syntax; the module imports in Node (no DOM access at
// import time); contract shape; catalog route <-> module consistency (slug,
// progress id, movies); every referenced asset (../assets), video (../video),
// img/ file, VTT and stylesheet exists; caption/cue/beat/text times lie within
// their clip/video durations (durations checked against the 1998 data); glossary
// links resolve; question answers are valid; exam figures have renderers.
// Catalog-wide: routes unique, every movie of web/data is assigned exactly once.
// Exit code 1 if any error (or warning with --strict).

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const WEB = join(ROOT, 'web');
const APP = join(WEB, 'modern');
const argv = process.argv.slice(2);
const strict = argv.includes('--strict'), quiet = argv.includes('--quiet');
const wanted = argv.filter((a) => !a.startsWith('--'));

let errors = 0, warnings = 0;
let scope = '';
const err = (m) => { errors++; console.log(`  ERROR ${scope}: ${m}`); };
const warn = (m) => { warnings++; console.log(`  warn  ${scope}: ${m}`); };
const ok = (m) => { if (!quiet) console.log(`  ok    ${m}`); };
const rel = (p) => relative(ROOT, p);

/* ------------------------------------------------------------------ reference data */
const cat = await import(pathToFileURL(join(APP, 'content/catalog.js')).href);
const lessonGloss = await import(pathToFileURL(join(APP, 'content/glossary.js')).href);
const seq = cat.sequence();
const dataMovies = readdirSync(join(WEB, 'data')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
const movieCache = new Map();
const movie = (m) => { if (!movieCache.has(m)) movieCache.set(m, JSON.parse(readFileSync(join(WEB, 'data', `${m}.json`), 'utf8'))); return movieCache.get(m); };
const sndIndex = new Map();   // hash -> [{ movie, member, dur }]
const bmpIndex = new Map();   // hash -> [{ movie, member }]
for (const m of dataMovies) {
  for (const [k, v] of Object.entries(movie(m).members)) {
    if (v?.snd) { if (!sndIndex.has(v.snd)) sndIndex.set(v.snd, []); sndIndex.get(v.snd).push({ movie: m, member: +k, dur: +v.dur }); }
    if (v?.img && v.type === 'bitmap') { if (!bmpIndex.has(v.img)) bmpIndex.set(v.img, []); bmpIndex.get(v.img).push({ movie: m, member: +k }); }
  }
}
let ticks = {};
try { ticks = JSON.parse(readFileSync(join(WEB, 'video/durations.json'), 'utf8')); } catch {}
const videoDur = (name) => { const t = ticks[name.replace(/\.\w+$/, '').toUpperCase()]; return t ? t / 60 : null; };
const assetExists = (h) => existsSync(join(WEB, 'assets', h));
const videoExists = (n) => existsSync(join(WEB, 'video', n));
const imgPath = (p) => join(APP, p.replace(/^\.\//, ''));
const termRe = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
const inRange = (t, dur, slack = 0.06) => typeof t === 'number' && t >= -1e-6 && t <= dur + slack;

/* ------------------------------------------------------------------ catalog */
function checkCatalog() {
  scope = 'catalog';
  console.log('catalog');
  const routes = new Map(), ids = new Set(), seen = new Map();
  const assign = (m, who) => { if (seen.has(m)) err(`movie ${m} assigned twice (${seen.get(m)} and ${who})`); else seen.set(m, who); };
  for (const e of seq) {
    const it = e.item;
    if (ids.has(it.id)) err(`duplicate id ${it.id}`); ids.add(it.id);
    if (!it.route) err(`${it.id} has no route`);
    else if (routes.has(it.route)) err(`route ${it.route} used by ${routes.get(it.route)} and ${it.id}`); else routes.set(it.route, it.id);
    if (it.route && !/^#\/(lesson|case)\/[a-z0-9-]+$|^#\/quiz\/(hall|lab|or)$|^#\/esu$/.test(it.route)) err(`${it.id}: unexpected route ${it.route}`);
    for (const m of [...(it.movies || []), ...(it.unused || [])]) { if (!dataMovies.includes(m)) err(`${it.id}: movie ${m} not in web/data`); assign(m, it.id); }
    if (!it.movies?.length) err(`${it.id}: no movies`);
  }
  for (const a of cat.areas) for (const m of a.modules) for (const t of m.topics) if (t.absent) ids.add(t.id);
  for (const r of cat.reference) for (const m of r.movies) assign(m, r.id);
  for (const m of Object.keys(cat.shell)) assign(m, 'shell');
  const missing = dataMovies.filter((m) => !seen.has(m));
  if (missing.length) err(`movies not assigned to any catalog item/reference/shell: ${missing.join(' ')}`);
  else ok(`catalog: ${seq.length} items, all ${dataMovies.length} movies assigned once`);
  const src = join(APP, 'content/SOURCES.md');
  if (!existsSync(src)) warn('content/SOURCES.md missing');
}

/* ------------------------------------------------------------------ module helpers */
function syntax(file) {
  try { execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); return true; } catch (e) { err(`syntax: ${String(e.stderr || e.message).split('\n').slice(0, 4).join(' ')}`); return false; }
}
async function load(file) {
  if (!syntax(file)) return null;
  try { return (await import(pathToFileURL(file).href)).default; } catch (e) { err(`import failed (no DOM access at import time!): ${e.message}`); return null; }
}
function checkText(s, glossary, where) {
  for (const [, , key] of String(s).matchAll(termRe)) if (!glossary?.[key]) err(`${where}: glossary key "${key}" not in module glossary`);
}
function walkScene(sc, where, cb) {
  if (!sc || typeof sc !== 'object') return;
  cb(sc, where);
  for (const p of sc.parts || []) walkScene(p, `${where}>${p.kind || 'scene'}`, cb);
}
function checkSceneRefs(sc, where) {
  walkScene(sc, where, (s, w) => {
    if (typeof s.mount !== 'function') err(`${w}: scene has no mount()`);
    for (const h of s.assets || []) if (!assetExists(h)) err(`${w}: asset ${h} missing in web/assets`);
    for (const p of s.images || []) if (p && !/^(https?:|data:|\.\.\/)/.test(p) && !existsSync(imgPath(p))) err(`${w}: image ${p} missing in web/modern`);
  });
}
function checkImg(p, where) {
  if (!p) return;
  if (!existsSync(imgPath(p))) { err(`${where}: image ${p} missing`); return; }
  const kb = statSync(imgPath(p)).size / 1024;
  if (kb > 400) warn(`${where}: ${p} is ${Math.round(kb)} KB (keep web images <= ~250 KB)`);
}
const urlFile = (u) => (String(u).startsWith('file:') ? fileURLToPath(u) : join(APP, u));

/* ------------------------------------------------------------------ lesson */
async function checkLesson(slug) {
  scope = `lesson ${slug}`;
  const file = join(APP, 'content/lessons', `${slug}.js`);
  console.log(`lesson ${slug} (${rel(file)})`);
  const entry = cat.findByRoute('lesson', slug);
  if (!entry && !slug.startsWith('_')) err(`no catalog item with route #/lesson/${slug}`);
  const L = await load(file);
  if (!L) return;
  if (L.id !== slug) err(`id "${L.id}" must equal the file slug "${slug}"`);
  if (entry && L.progressId && L.progressId !== entry.item.id) err(`progressId ${L.progressId} != catalog id ${entry.item.id}`);
  if (!L.progressId && entry) warn('progressId missing (catalog id is used)');
  if (L.css && !existsSync(urlFile(L.css))) err(`css ${L.css} missing`);
  checkImg(L.cover, 'cover');
  const movies = new Set([...(entry?.item.movies || L.movies || []), ...(entry?.item.unused || [])]);
  const clips = L.clips || {};
  for (const [k, c] of Object.entries(clips)) {
    const w = `clip ${k}`;
    if (!c.snd || !assetExists(c.snd)) { err(`${w}: snd ${c.snd} missing`); continue; }
    if (typeof c.dur !== 'number' || c.dur <= 0) { err(`${w}: dur must be a positive number`); continue; }
    const refs = sndIndex.get(c.snd) || [];
    const mine = refs.filter((r) => movies.has(r.movie));
    if (refs.length && !mine.length) warn(`${w}: ${c.snd} belongs to ${[...new Set(refs.map((r) => r.movie))].join(',')}, not to this topic's movies`);
    const ref = (mine[0] || refs[0]);
    if (ref && Math.abs(ref.dur - c.dur) > 0.05) err(`${w}: dur ${c.dur} != 1998 member dur ${ref.dur} (${ref.movie} #${ref.member})`);
    if (c.movie && entry && !movies.has(c.movie)) warn(`${w}: movie ${c.movie} not in this topic`);
    for (const q of c.cues || []) { if (!Array.isArray(q) || q.length < 3 || !inRange(q[0], c.dur) || !inRange(q[1], c.dur) || q[1] < q[0] || !String(q[2]).trim()) err(`${w}: bad cue ${JSON.stringify(q)} (dur ${c.dur})`); }
    if (!(c.cues || []).length) warn(`${w}: no captions`);
    for (const b of c.beats || []) { if (!inRange(b[0], c.dur) || typeof b[1] !== 'string' || (b[2] != null && !inRange(b[2], c.dur + 1))) err(`${w}: bad beat ${JSON.stringify(b)}`); }
  }
  if (!Array.isArray(L.steps) || !L.steps.length) { err('steps must be a non-empty array'); return; }
  const ids = new Set();
  const used = new Set();
  L.steps.forEach((st, i) => {
    const w = `step ${i + 1}${st.id ? ` (${st.id})` : ''}`;
    if (!st.id) err(`${w}: id missing`); else if (ids.has(st.id)) err(`${w}: duplicate id`); ids.add(st.id);
    if (!st.title) err(`${w}: title missing`);
    if (!st.movie) err(`${w}: movie missing`); else if (entry && !movies.has(st.movie)) err(`${w}: movie ${st.movie} is not one of ${[...movies].join(' ')}`);
    if (!st.alt) warn(`${w}: alt (text alternative of the stage) missing`);
    const kinds = [st.clips?.length ? 'clips' : null, st.video ? 'video' : null].filter(Boolean);
    if (kinds.length > 1) err(`${w}: a step has clips OR video, not both`);
    if (st.hold != null && typeof st.hold !== 'boolean') err(`${w}: hold must be true/false`);
    for (const k of st.clips || []) { if (!clips[k]) err(`${w}: unknown clip ${k}`); used.add(k); }
    if (st.preIfUnanswered) { if (!clips[st.preIfUnanswered]) err(`${w}: preIfUnanswered clip ${st.preIfUnanswered} unknown`); used.add(st.preIfUnanswered); }
    if (st.video) {
      const v = st.video;
      if (!v.src || !videoExists(v.src)) err(`${w}: video ${v.src} missing in web/video`);
      const vd = videoDur(v.src || '');
      if (typeof v.dur !== 'number') err(`${w}: video.dur missing`);
      else if (vd && Math.abs(vd - v.dur) > 0.15) err(`${w}: video.dur ${v.dur} != original ${vd.toFixed(3)}`);
      const d = v.dur || vd || 0;
      for (const q of v.captions || []) if (!inRange(q[0], d, 0.12) || !inRange(q[1], d, 0.12) || q[1] < q[0]) err(`${w}: bad video caption ${JSON.stringify(q)}`);
      if (!(v.captions || []).length) warn(`${w}: video has no captions`);
      if (v.layout != null && v.layout !== 'split') err(`${w}: video.layout must be 'split' (or absent)`);
      if (v.layout === 'split' && !(st.scene && typeof st.scene === 'object')) err(`${w}: a split video step needs a scene object (its panel)`);
      if (v.audioOnly && !st.scene) warn(`${w}: audioOnly video step without a scene (empty stage)`);
      for (const b of v.beats || []) if (!inRange(b[0], d)) err(`${w}: bad video beat ${JSON.stringify(b)}`);
    }
    if (st.scene && typeof st.scene === 'object') checkSceneRefs(st.scene, `${w} scene`);
    else if (typeof st.scene === 'string' && !L.stage) warn(`${w}: scene "${st.scene}" is a name but the lesson has no custom stage`);
    else if (!st.scene && !st.video) warn(`${w}: no scene`);
    for (const l of st.slide || []) checkText(l.text, L.glossary, `${w} slide`);
    for (const m of st.map || []) { checkText(m.a, L.glossary, `${w} map`); checkText(m.b, L.glossary, `${w} map`); }
    const q = st.question;
    if (q) {
      const type = q.type || (q.hotspots ? 'hotspot' : 'choice');
      if (!['hotspot', 'choice', 'truefalse', 'match', 'explore'].includes(type)) err(`${w}: unknown question type ${type}`);
      if (!q.prompt) err(`${w}: question prompt missing`); else checkText(q.prompt, L.glossary, `${w} question`);
      if (q.confirm) { if (!clips[q.confirm]) err(`${w}: confirm clip ${q.confirm} unknown`); used.add(q.confirm); }
      if (type === 'hotspot' || type === 'explore') {
        if (!q.hotspots?.length) err(`${w}: hotspots missing`);
        for (const h of q.hotspots || []) for (const k of ['x', 'y', 'w', 'h']) if (!(h[k] >= 0 && h[k] <= 100)) err(`${w}: hotspot ${h.key} ${k} must be a % (0-100)`);
        if (type === 'hotspot' && !(q.hotspots || []).some((h) => h.key === q.answer)) err(`${w}: answer ${q.answer} is not a hotspot key`);
      }
      if (type === 'choice' && !(q.options || []).some((o) => String(o.key) === String(q.answer))) err(`${w}: answer ${q.answer} is not an option key`);
      if (type === 'truefalse' && typeof q.answer !== 'boolean') err(`${w}: truefalse answer must be true/false`);
      if (type === 'match') {
        const items = new Set((q.items || []).map((x) => x.id));
        for (const t of q.targets || []) if (!items.has(q.answer?.[t.id])) err(`${w}: match answer for ${t.id} is not an item id`);
      }
    }
  });
  for (const k of Object.keys(clips)) if (!used.has(k)) warn(`clip ${k} is never played`);
  if (L.stage && typeof L.stage.mount !== 'function') err('stage.mount must be a function');
  // Lesson glossary entries name a TERMS code; term/def come from content/glossary.js.
  for (const [k, g] of Object.entries(L.glossary || {})) {
    if (!g?.code) err(`glossary ${k}: code (1998 TERMS label) required`);
    else if (!lessonGloss.lookup(g.code)) err(`glossary ${k}: code ${g.code} is not a TERMS entry (content/glossary.js)`);
    else if (g.def || g.term) warn(`glossary ${k}: term/def are ignored (taken from content/glossary.js); give only { code }`);
  }
  if (entry) {
    const covered = new Set(L.steps.map((s) => s.movie));
    const miss = entry.item.movies.filter((m) => !covered.has(m));
    if (miss.length) warn(`no step uses movie(s) ${miss.join(' ')} (fine only for invisible stubs; say so in a comment)`);
  }
  ok(`lesson ${slug}: ${L.steps.length} steps, ${Object.keys(clips).length} clips`);
}

/* ------------------------------------------------------------------ case */
// Case contract (AUTHORING.md section 6): chapters of kind 'video', 'narration'
// (snd + dur, or snds: [{ snd, dur, captions?, beats? } | { silence }] played
// as one chapter) or 'silent' (self-paced, optional dwell); optional scene,
// beats, gate, text pages, table; glossary by TERMS code (content/glossary.js).
const TERMS = await import(pathToFileURL(join(APP, 'content/glossary.js')).href);
const caseLink = /\[\[([^|\]]+)\|([^\]]+)\]\]|\[([^\]]+)\]/g;
async function checkCase(slug) {
  scope = `case ${slug}`;
  const file = join(APP, 'content/cases', `${slug}.js`);
  console.log(`case ${slug} (${rel(file)})`);
  const entry = cat.findByRoute('case', slug);
  if (!entry) err(`no catalog item with route #/case/${slug}`);
  const C = await load(file);
  if (!C) return;
  if (C.id !== slug) err(`id "${C.id}" must equal the file slug "${slug}"`);
  if (entry && C.topicId !== entry.item.id) err(`topicId ${C.topicId} != catalog id ${entry.item.id}`);
  const movies = new Set([...(entry?.item.movies || []), ...(entry?.item.unused || [])]);
  if (!C.standfirst) warn('standfirst missing');
  if (!Array.isArray(C.chapters) || !C.chapters.length) { err('chapters must be a non-empty array'); return; }

  // glossary: TERMS codes (strings) or { code, term, aliases, label }
  const words = new Map(), codes = new Set();
  for (const g of C.glossary || []) {
    const o = typeof g === 'string' ? { code: g } : g;
    const e = TERMS.lookup(o.code);
    if (!e) { if (!o.def) err(`glossary: code ${o.code} is not a TERMS entry (content/glossary.js)`); else warn(`glossary ${o.code}: not in content/glossary.js; using the module's own def`); }
    else if (o.def) warn(`glossary ${o.code}: own def is not used: definitions come from content/glossary.js (drop "def")`);
    codes.add(String(o.code).toUpperCase());
    for (const w of [o.term, ...(o.aliases || [])].filter(Boolean)) { if (words.has(w.toLowerCase())) warn(`glossary word "${w}" listed twice`); words.set(w.toLowerCase(), o.code); }
  }
  const used = new Set();
  const links = (s, where) => {
    for (const m of String(s ?? '').matchAll(caseLink)) {
      if (m[2]) { if (!TERMS.lookup(m[2])) err(`${where}: [[${m[1]}|${m[2]}]] is not a TERMS code`); else used.add(m[2].toUpperCase()); }
      else if (!words.has(m[3].toLowerCase())) err(`${where}: [${m[3]}] matches no glossary term/alias (add it, or write [[${m[3]}|CODE]])`);
      else used.add(String(words.get(m[3].toLowerCase())).toUpperCase());
    }
  };
  const ids = new Map();
  for (const c of C.chapters) {
    const w = `chapter ${c.id}`;
    if (!c.id || ids.has(c.id)) err(`${w}: id missing or duplicate`);
    if (!c.title) err(`${w}: title missing`);
    if (entry && !movies.has(c.movie)) err(`${w}: movie ${c.movie} not in this topic`);
    let dur = c.dur;
    const pieceCaps = [];
    if (c.kind === 'video') {
      if (!c.source) warn(`${w}: source (1998 file name) missing`);
      if (!videoExists(c.src || '')) err(`${w}: video ${c.src} missing`);
      const vd = videoDur(c.src || '');
      if (vd && Math.abs(vd - c.dur) > 0.15) err(`${w}: dur ${c.dur} != original ${vd.toFixed(3)}`);
      if (!c.w || !c.h) err(`${w}: w/h (native size) missing`);
      for (const k of ['scene', 'snds', 'gate', 'table']) if (c[k]) err(`${w}: video chapters take no ${k}`);
    } else if (c.kind === 'narration' || c.kind === 'silent') {
      if (c.kind === 'narration' && Array.isArray(c.snds)) {
        if (c.snd) err(`${w}: give snd OR snds, not both`);
        let t = 0;
        c.snds.forEach((p, k) => {
          const pw = `${w} snds[${k}]`;
          if (p.silence != null) { if (!(p.silence > 0)) err(`${pw}: silence must be > 0 s`); t += p.silence || 0; return; }
          if (!assetExists(p.snd || '')) err(`${pw}: snd ${p.snd} missing`);
          const r = sndIndex.get(p.snd)?.find((x) => movies.has(x.movie)) || sndIndex.get(p.snd)?.[0];
          if (typeof p.dur !== 'number') err(`${pw}: dur missing`);
          else if (r && Math.abs(r.dur - p.dur) > 0.05) err(`${pw}: dur ${p.dur} != 1998 member dur ${r.dur} (${r.movie} #${r.member})`);
          if (r && !movies.has(r.movie)) warn(`${pw}: ${p.snd} belongs to ${r.movie}, not this topic`);
          if (!p.source) warn(`${pw}: source (1998 member name) missing`);
          for (const q of p.captions || []) { if (!inRange(q[0], p.dur, 0.3) || !inRange(q[1], p.dur, 0.3) || q[1] < q[0]) err(`${pw}: caption ${JSON.stringify(q)} outside 0..${p.dur}`); pieceCaps.push(q); }
          for (const b of p.beats || []) if (!inRange(b[0], p.dur) || typeof b[1] !== 'string') err(`${pw}: bad beat ${JSON.stringify(b)}`);
          t += p.dur || 0;
        });
        if (c.dur != null && Math.abs(c.dur - t) > 0.05) err(`${w}: dur ${c.dur} != sum of snds ${t.toFixed(3)} (omit dur)`);
        dur = t;
      } else if (c.kind === 'narration') {
        if (!assetExists(c.snd || '')) err(`${w}: snd ${c.snd} missing`);
        const r = sndIndex.get(c.snd)?.[0];
        if (r && Math.abs(r.dur - c.dur) > 0.05) err(`${w}: dur ${c.dur} != 1998 member dur ${r.dur}`);
        if (!c.source) warn(`${w}: source (1998 member name) missing`);
      } else {
        if (c.snd || c.snds) err(`${w}: silent chapters have no sound`);
        if (c.dwell != null && !(c.dwell >= 3)) err(`${w}: dwell must be >= 3 s`);
        dur = c.dwell ?? 8;
        if (c.dur != null) warn(`${w}: silent chapters take dwell, not dur`);
      }
      if (typeof dur !== 'number') err(`${w}: dur missing`);
      const text = c.text || [];
      if (!text.length && !c.scene && !c.table) err(`${w}: needs text[] (original on-screen text), a scene or a table`);
      for (const p of text) { if (c.kind === 'narration' && !inRange(p.at, dur)) err(`${w}: text at ${p.at} outside 0..${dur}`); links(p.body, `${w} text`); }
      if (c.table) {
        const n = (c.table.head || c.table.rows?.[0] || []).length;
        if (!c.table.rows?.length) err(`${w}: table.rows missing`);
        for (const r of c.table.rows || []) { if (r.length !== n) err(`${w}: table row has ${r.length} cells, expected ${n}`); r.forEach((x) => links(x, `${w} table`)); }
        if (!c.table.caption) warn(`${w}: table.caption (accessible name) missing`);
      }
      if (c.scene) { if (typeof c.scene !== 'object') err(`${w}: scene must be a scene object (lib/scenes.js)`); else checkSceneRefs(c.scene, `${w} scene`); if (!c.alt) warn(`${w}: alt (text alternative of the scene) missing`); }
      for (const b of c.beats || []) if (!Array.isArray(b) || !inRange(b[0], dur) || typeof b[1] !== 'string' || (b[2] != null && !inRange(b[2], dur + 1))) err(`${w}: bad beat ${JSON.stringify(b)}`);
      if (c.gate) {
        const g = c.gate;
        if (!g.prompt) err(`${w}: gate.prompt (the original instruction) missing`); else links(g.prompt, `${w} gate`);
        if (!inRange(g.at, dur)) err(`${w}: gate.at ${g.at} outside 0..${dur}`);
        if (g.target) { for (const k of ['x', 'y', 'w', 'h']) if (!(g.target[k] >= 0 && g.target[k] <= 100)) err(`${w}: gate.target.${k} must be a % (0-100)`); if (!c.scene) err(`${w}: gate.target needs a scene`); }
      }
    } else err(`${w}: kind must be 'video', 'narration' or 'silent'`);
    ids.set(c.id, { ...c, dur });
    let cues = [...(c.captions || [])];
    if (c.vtt) {
      const f = urlFile(c.vtt);
      if (!existsSync(f)) err(`${w}: vtt ${c.vtt} missing`);
      else {
        const { parseVTT } = await import(pathToFileURL(join(APP, 'lib/util.js')).href);
        cues = parseVTT(readFileSync(f, 'utf8')).map((q) => [q.start, q.end, q.text]);
      }
    }
    if (!cues.length && !pieceCaps.length && c.kind !== 'silent') warn(`${w}: no captions (vtt, captions[] or snds[].captions)`);
    for (const q of cues) if (!inRange(q[0], dur, 0.3) || !inRange(q[1], dur, 0.3) || q[1] < q[0]) err(`${w}: caption ${JSON.stringify(q)} outside 0..${dur}`);
  }
  for (const k of C.keyPoints || []) {
    const c = ids.get(k.chapter);
    if (!c) err(`keyPoint chapter ${k.chapter} unknown`);
    else if (!inRange(k.at, c.dur ?? 0)) err(`keyPoint at ${k.at} outside chapter ${k.chapter}`);
    if (k.movie && entry && !movies.has(k.movie)) err(`keyPoint movie ${k.movie} not in this topic`);
  }
  for (const code of codes) if (!used.has(code)) warn(`glossary ${code} is listed but no text links it`);
  if (C.teaser) { if (!assetExists(C.teaser.snd || '')) err(`teaser snd ${C.teaser.snd} missing`); if (!C.teaser.text) err('teaser.text missing'); if (C.teaser.vtt && !existsSync(urlFile(C.teaser.vtt))) err('teaser.vtt missing'); }
  checkImg(C.backdrop, 'backdrop'); checkImg(C.cardImage, 'cardImage');
  if (entry) {
    const covered = new Set([...C.chapters.map((c) => c.movie), C.teaser?.movie, ...(C.alsoCovers || [])]);
    const miss = entry.item.movies.filter((m) => !covered.has(m));
    if (miss.length) warn(`no chapter uses movie(s) ${miss.join(' ')} (list text-only movies in alsoCovers with a comment)`);
  }
  ok(`case ${slug}: ${C.chapters.length} chapters`);
}

/* ------------------------------------------------------------------ exam */
async function checkExam(key) {
  scope = `exam ${key}`;
  const file = join(APP, 'content/quizzes', `${key}.js`);
  console.log(`exam ${key} (${rel(file)})`);
  const area = cat.areas.find((a) => a.id === key);
  if (!area) err(`no area "${key}" (exam keys: ${cat.areas.map((a) => a.id).join(', ')})`);
  const X = await load(file);
  if (!X) return;
  if (area && X.id !== area.exam.id) err(`id ${X.id} != catalog exam id ${area.exam.id}`);
  for (const k of ['title', 'subtitle', 'failMessage']) if (!X[k]) err(`${k} missing`);
  if (!Array.isArray(X.introBoard)) warn('introBoard (original intro board lines) missing');
  if (!Array.isArray(X.pool) || !X.pool.length) { err('pool must be a non-empty array'); return; }
  if (!(X.draw >= 1 && X.draw <= X.pool.length)) err(`draw ${X.draw} must be 1..${X.pool.length}`);
  if (!(X.passMark > 0 && X.passMark <= 1)) err('passMark must be in (0, 1]');
  const ns = new Set();
  const figOk = (f, w) => {
    if (!f) return;
    if (f.kind === 'bitmap') { if (!assetExists(f.img || '')) err(`${w}: bitmap ${f.img} missing`); if (!f.alt) err(`${w}: bitmap alt missing`); }
    else if (typeof X.figures?.[f.kind] !== 'function') err(`${w}: no figure renderer "${f.kind}" in exam.figures`);
  };
  for (const q of X.pool) {
    const w = `Q${q.n}`;
    if (ns.has(q.n)) err(`${w}: duplicate n`); ns.add(q.n);
    if (!q.prompt) err(`${w}: prompt missing`);
    if (q.type === 'choice') { if (!(q.options || []).some((o) => o.key === q.answer)) err(`${w}: answer not an option key`); for (const o of q.options || []) figOk(o.figure, w); }
    else if (q.type === 'truefalse') { if (typeof q.answer !== 'boolean') err(`${w}: truefalse answer must be boolean`); }
    else if (q.type === 'match') {
      const items = new Set((q.items || []).map((i) => i.id));
      for (const t of q.targets || []) { if (!items.has(q.answer?.[t.id])) err(`${w}: match answer for ${t.id} invalid`); if (t.icon && typeof X.matchIcons?.[t.icon] !== 'function') err(`${w}: no matchIcon "${t.icon}"`); }
      for (const i of q.items || []) if (i.icon && typeof X.matchIcons?.[i.icon] !== 'function') err(`${w}: no matchIcon "${i.icon}"`);
    } else err(`${w}: unknown type ${q.type}`);
    figOk(q.figure, w);
    if (q.figure && q.figure.kind !== 'bitmap' && !q.figureDesc) warn(`${w}: figureDesc (text alternative) missing`);
    if (!q.evidence) warn(`${w}: evidence missing`);
  }
  ok(`exam ${key}: ${X.pool.length} questions, draw ${X.draw}`);
}

/* ------------------------------------------------------------------ run */
// Lesson modules are content/lessons/<slug>.js with a plain [a-z0-9-] slug (or
// _name for developer demos). Helper modules shared between an author's lessons
// are skipped: another extension (.mjs) or a dotted name (<slug>.parts.js,
// <slug>.kit.js ...); they are still checked through the lessons importing them.
const isLessonFile = (f) => /^_?[a-z0-9-]+\.js$/.test(f);
const lessonSlugs = readdirSync(join(APP, 'content/lessons')).filter(isLessonFile).map((f) => f.slice(0, -3));
const lessonHelpers = readdirSync(join(APP, 'content/lessons')).filter((f) => /\.m?js$/.test(f) && !isLessonFile(f));
const caseSlugs = readdirSync(join(APP, 'content/cases')).filter((f) => f.endsWith('.js') && !f.startsWith('_')).map((f) => f.slice(0, -3));  // _*.js = shared case helpers
const examKeys = readdirSync(join(APP, 'content/quizzes')).filter((f) => /^[a-z]+\.js$/.test(f)).map((f) => f.slice(0, -3)).filter((k) => cat.areas.some((a) => a.id === k));
const jobs = [];
if (!wanted.length) {
  checkCatalog();
  lessonSlugs.forEach((s) => jobs.push(() => checkLesson(s)));
  caseSlugs.forEach((s) => jobs.push(() => checkCase(s)));
  examKeys.forEach((k) => jobs.push(() => checkExam(k)));
} else {
  for (const w of wanted) {
    const byId = seq.find((e) => e.item.id === w);
    const route = byId?.item.route || '';
    const slug = route.split('/').pop();
    if (lessonSlugs.includes(w) || route.startsWith('#/lesson/')) jobs.push(() => checkLesson(lessonSlugs.includes(w) ? w : slug));
    else if (caseSlugs.includes(w) || route.startsWith('#/case/')) jobs.push(() => checkCase(caseSlugs.includes(w) ? w : slug));
    else if (cat.areas.some((a) => a.id === w) || route.startsWith('#/quiz/')) jobs.push(() => checkExam(route ? route.split('/').pop() : w));
    else if (w === 'catalog') jobs.push(checkCatalog);
    else { scope = w; err('not a lesson/case slug, catalog id or exam key'); }
  }
}
if (!wanted.length && !quiet && lessonHelpers.length) console.log(`(lesson helper modules, not lessons: ${lessonHelpers.join(', ')})`);
for (const j of jobs) {
  const before = errors;
  try { await j(); } catch (e) { err(`checker crashed: ${e.stack}`); }
  if (errors > before) console.log('');
}
const built = seq.filter((e) => e.item.route && (lessonSlugs.includes(e.item.route.split('/').pop()) && e.item.route.startsWith('#/lesson/') || caseSlugs.includes(e.item.route.split('/').pop()) && e.item.route.startsWith('#/case/'))).length;
console.log(`\n${errors} error(s), ${warnings} warning(s). Authored topics: ${built}/${seq.filter((e) => /#\/(lesson|case)\//.test(e.item.route || '')).length}.`);
process.exit(errors || (strict && warnings) ? 1 : 0);
