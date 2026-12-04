// "Monopolar electrode types": lesson module for #/lesson/monopolar
// (catalog id or.general.monopolar). Lesson-module contract: AUTHORING.md.
//
// Source: 1998 Director movies CLIN14 -> CLIN15 -> CLIN16 -> (CLIN17, Bipolar).
//   CLIN14  whiteboard, narration "clin5-3" (27.1 s); #40 shown with the
//           narration, #41 after a 14 s score delay. Sets gmonopolar = 1.
//   CLIN15  "Monopolar Electrode Types": first the line "Examples of the types
//           of electrodes used in monopolar electrosurgery" (#54), then four
//           framed renders (loop / needle / ball / blade, members 15-18) with
//           their captions while narration "clin5-3b" (27.7 s) reads them in
//           the order ball, needle, loop, blade.
//   CLIN16  3 fps animation (monoflow1-7: pencil on the patient, the
//           dispersive pad lighting up) under narration "6-1a", then a
//           whiteboard with "This is called monopolar electrosurgery." and
//           "Another common electrosurgical mode is the bipolar mode." under
//           "6-1b". Sets gmonopolar = 2.
// None of the three movies has a question, drag or rollover beyond the
// clickable glossary words (texthighlight handlers), reproduced as [[links]]:
// CLIN14 electrode E2 (x2), active electrode A1; CLIN15 cutting C9 (x3),
// fulguration F2, coag. / coagulation C5 (x2), desiccation D1; CLIN16
// monopolar electrosurgery M1, bipolar B1.
//
// Lesson vs case: this topic has no footage and its point is pictorial (the
// electrode renders, the current path), so the lesson player fits it.
//
// Narration = the ORIGINAL WAVs. Captions: whisper.cpp run per speech segment
// (segments from silence detection, so cue times sit on the real pauses),
// proofread against the on-screen text; the narrator's "hemostatic" is spelled
// "haemostatic" as on the 1998 whiteboard. Slide text is verbatim from the
// cast (CLIN14 #40/#41, CLIN15 #43-#51/#54, CLIN16 #53/#54). CLIN15 also holds
// unused leftovers (#48 "cutting of polyps", #52/#53 a "Bipolar Electrosurgery"
// text identical to CLIN17) that never reach the stage; left out.
//
// Pictures: CLIN15 keeps the four ORIGINAL 1998 electrode renders (they show
// the actual electrode shapes; not redrawn). CLIN14 and CLIN16 are redrawn as
// SVG scenes driven by narration beats; CLIN16 reuses the course's ESU and
// surgical-field stills (img/lesson_esu.jpg, img/lesson_field.jpg, geometry as
// measured for the circuit lesson) to replay the 1998 current-path animation.

import { diagram, custom, svg } from '../../lib/scenes.js';

const clips = {
  // CLIN14 "clin5-3"
  c14: { snd: 'c4aeb48aa6462711.wav', dur: 27.121, movie: 'CLIN14', label: 'clin5-3',
    cues: [
      [0.57, 5.08, "The haemostatic effect is not only a factor of the unit setting and surgeon's technique,"],
      [5.59, 7.94, 'but also the size and shape of the electrode;'],
      [8.68, 11.38, 'thus, the greater the area of the electrode,'],
      [11.86, 13.88, 'the greater the haemostatic effect.'],
      [15.09, 19.32, 'In fact, a wide variation of electrosurgical effects are possible,'],
      [19.69, 21.99, 'depending not only on the unit setting,'],
      [22.21, 26.17, 'but also on the type of active electrode chosen for the procedure.'],
    ],
    beats: [[9.6, 'area'], [11.86, 'haemo'], [15.0, 'p2'], [23.0, 'types']] },
  // CLIN15 "clin5-3b"
  c15: { snd: '7f8212df9e63dc20.wav', dur: 27.725, movie: 'CLIN15', label: 'clin5-3b',
    cues: [
      [0.58, 4.46, 'Examples of the types of electrodes used in monopolar electrosurgery.'],
      [6.29, 10.07, 'Ball electrode: good for fulguration and desiccation.'],
      [11.55, 12.66, 'Needle electrode:'],
      [13.32, 18.18, 'the small contact area allows for good cutting and some coagulation applications.'],
      [19.74, 22.78, 'Loop: cutting and resection of polyps.'],
      [24.03, 27.7, 'Blade: cutting and coagulation of tissue.'],
    ],
    beats: [[6.2, 'ball', 11.4], [11.45, 'needle', 19.6], [19.65, 'loop', 23.9], [23.95, 'blade'],
      [6.2, 'e-ball'], [11.45, 'e-needle'], [19.65, 'e-loop'], [23.95, 'e-blade']] },
  // CLIN16 "6-1a" + "6-1b"
  c16a: { snd: 'cfcecc8ed017785c.wav', dur: 8.568, movie: 'CLIN16', label: '6-1a',
    cues: [
      [0.12, 3.67, 'So far, we have discussed currents which flow from the active electrode'],
      [4.1, 8.12, 'through the patient to a dispersive electrode placed elsewhere on the body.'],
    ],
    beats: [[2.4, 'active'], [4.1, 'patient'], [5.8, 'disp']] },
  c16b: { snd: 'b916e20893b403b5.wav', dur: 7.291, movie: 'CLIN16', label: '6-1b',
    cues: [
      [0.0, 2.52, 'This is called monopolar electrosurgery.'],
      [3.56, 7.2, 'Another common electrosurgical mode is the bipolar mode.'],
    ],
    beats: [[0.1, 'mono'], [3.56, 'bi']] },
};

// TERMS definitions, verbatim (TERMS cast #105 E2, #84 A1, #99 C9, #108 F2,
// #95 C5, #100 D1, #73 M1, #88 B1); leading term names dropped and the first
// letter capitalised; typos "know", "heamostatis", "intercellular" as published.
const glossary = {
  electrode: { code: 'E2' },
  active: { code: 'A1' },
  cutting: { code: 'C9' },
  fulguration: { code: 'F2' },
  coagulation: { code: 'C5' },
  desiccation: { code: 'D1' },
  monopolar: { code: 'M1' },
  bipolar: { code: 'B1' },
};

// The four ORIGINAL CLIN15 renders (241x192 bitmaps), in their 1998 grid
// positions: loop top-left, needle top-right, ball bottom-left, blade bottom-right.
const ELECTRODES = [
  { key: 'loop', name: 'Loop electrode', img: '28c936b327b6e274.png', w: 241, h: 192, alt: 'Loop electrode: a round wire loop on the tip of the electrode holder.' },
  { key: 'needle', name: 'Needle electrode', img: 'e08ea7c7db7932db.png', w: 243, h: 192, alt: 'Needle electrode: a fine straight wire tip.' },
  { key: 'ball', name: 'Ball electrode', img: '1615411022c6f7d1.png', w: 241, h: 190, alt: 'Ball electrode: a polished ball on a short shaft.' },
  { key: 'blade', name: 'Blade electrode', img: 'eb77f26e684a69b5.png', w: 242, h: 192, alt: 'Blade electrode: a flat, rounded spatula tip.' },
];

/* ------------------------------------------------------------------ CLIN14
   Electrode size vs haemostatic effect: a needle (small contact area) and a
   ball (greater area) on the same tissue block; the contact areas light on
   "the greater the area", the coagulation zones grow on "the greater the
   haemostatic effect"; on "type of active electrode" the four electrode types
   of the next screen appear as thumbnails. */
function sizeScene() {
  const top = 300;                           // tissue surface
  // electrode holder, continuing the shaft line (shafts lean 24 deg to the right)
  const holder = (x, y) => `<g class="mp-holder" transform="translate(${x} ${y}) rotate(24)">
      <rect x="-15" y="-132" width="30" height="100" rx="13" class="mp-holder__body"/>
      <rect x="-9" y="-36" width="18" height="36" rx="5" class="mp-holder__nose"/>
      <rect x="-11" y="-120" width="5" height="76" rx="2.5" class="mp-holder__shine"/>
    </g>`;
  const needleTip = [270, top - 1];
  const ballC = [560, top - 24];
  const thumbs = ELECTRODES.map((e, i) => `<image href="../assets/${e.img}" x="${684 + i * 68}" y="24" width="62" height="49" preserveAspectRatio="xMidYMid slice" class="mp-thumb" clip-path="url(#mp-thumbclip${i})"/>
      <clipPath id="mp-thumbclip${i}"><rect x="${684 + i * 68}" y="24" width="62" height="49" rx="8"/></clipPath>`).join('');
  const sc = diagram({
    defs: `
      <linearGradient id="mp-tissue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a3d3a"/><stop offset=".25" stop-color="#5a2a2b"/><stop offset="1" stop-color="#2a1416" stop-opacity="0"/></linearGradient>
      <radialGradient id="mp-coag" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#f1d9b0" stop-opacity=".95"/><stop offset=".55" stop-color="#c9a27a" stop-opacity=".7"/><stop offset="1" stop-color="#c9a27a" stop-opacity="0"/></radialGradient>
      <linearGradient id="mp-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c979c"/><stop offset=".45" stop-color="#f2f6f7"/><stop offset="1" stop-color="#6d777c"/></linearGradient>
      <radialGradient id="mp-ball" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#b9c3c7"/><stop offset="1" stop-color="#4c5559"/></radialGradient>`,
    draw: (h) => `
      <g class="mp-tissue">
        <rect x="90" y="${top}" width="780" height="160" rx="18" fill="url(#mp-tissue)"/>
        <path d="M100 ${top + 1} H860" class="mp-tissue__edge"/>
      </g>
      <!-- coagulation zones (grow on "haemo") -->
      <ellipse class="mp-zone mp-zone--small" cx="${needleTip[0]}" cy="${top}" rx="24" ry="18" fill="url(#mp-coag)"/>
      <ellipse class="mp-zone mp-zone--large" cx="${ballC[0]}" cy="${top}" rx="118" ry="76" fill="url(#mp-coag)"/>
      <!-- needle -->
      <path d="M${needleTip[0]} ${needleTip[1]} L${needleTip[0] + 36} ${needleTip[1] - 80}" class="mp-wire" stroke="url(#mp-steel)"/>
      ${holder(needleTip[0] + 36, needleTip[1] - 80)}
      <!-- ball -->
      <path d="M${ballC[0]} ${ballC[1]} L${ballC[0] + 34} ${ballC[1] - 76}" class="mp-shaft" stroke="url(#mp-steel)"/>
      <circle cx="${ballC[0]}" cy="${ballC[1]}" r="26" fill="url(#mp-ball)"/>
      ${holder(ballC[0] + 34, ballC[1] - 76)}
      <!-- contact areas -->
      <ellipse class="mp-contact" cx="${needleTip[0]}" cy="${top}" rx="7" ry="3" data-hl="area"/>
      <ellipse class="mp-contact" cx="${ballC[0]}" cy="${top}" rx="22" ry="5" data-hl="area"/>
      ${h.label(needleTip[0], top + 62, 'small area', { size: 26, at: 'area', cls: 'mp-lab' })}
      ${h.label(ballC[0], top + 112, 'greater area', { size: 26, at: 'area', cls: 'mp-lab' })}
      <g data-at="haemo" class="mp-haemo">
        ${h.arrow(ballC[0] + 128, top + 24, ballC[0] + 104, top + 30)}
        ${h.label(ballC[0] + 140, top + 14, 'greater', { size: 26, tone: 'accent', anchor: 'start', cls: 'mp-lab' })}
        ${h.label(ballC[0] + 140, top + 46, 'haemostatic effect', { size: 26, tone: 'accent', anchor: 'start', cls: 'mp-lab' })}
      </g>
      <g data-at="types">${thumbs}</g>`,
  });
  return { ...sc, assets: ELECTRODES.map((e) => e.img) };
}

/* ------------------------------------------------------------------ CLIN15
   The four original renders in their 1998 grid; each lights up as the
   narration names it. */
function typesScene() {
  return custom({
    assets: ELECTRODES.map((e) => e.img),
    mount(el, api) {
      el.classList.add('mp-types');
      el.innerHTML = `<div class="mp-grid">${ELECTRODES.map((e) => `
        <figure class="mp-cell" data-hl="${e.key}">
          <img src="${api.asset(e.img)}" width="${e.w}" height="${e.h}" alt="${e.alt}" decoding="async">
          <figcaption class="mp-cell__name">${e.name}</figcaption>
        </figure>`).join('')}</div>
        <p class="mp-types__src">Original 1998 renders</p>`;
    },
  });
}

/* ------------------------------------------------------------------ CLIN16
   The monopolar circuit: ESU -> active cable -> pencil -> through the patient
   -> dispersive pad -> return cable -> ESU. Geometry: E = ESU front
   (lesson_esu.jpg, 16:9), F = surgical field (lesson_field.jpg, 4:3); the
   fractions are the connector, cable and pad positions measured on the images. */
const E = { x: 8, y: 136, w: 500, h: 281.25 };
const F = { x: 548, y: 110, w: 404, h: 303 };
const ep = (fx, fy) => [+(E.x + fx * E.w).toFixed(1), +(E.y + fy * E.h).toFixed(1)];
const fp = (fx, fy) => [+(F.x + fx * F.w).toFixed(1), +(F.y + fy * F.h).toFixed(1)];
function monoScene() {
  const act = ep(0.795, 0.716), ret = ep(0.618, 0.716);
  const blueExit = fp(0, 0.505), greyExit = fp(0, 0.958);
  const tip = fp(0.459, 0.347), padC = fp(0.266, 0.829);
  const P = (pts) => pts.map((p) => p.join(' ')).join(' L');
  const activeCable = `M${act[0]} ${act[1] + 10} C${act[0] + 6} ${act[1] + 70} ${act[0] + 60} ${act[1] + 40} ${blueExit[0] - 30} ${blueExit[1] + 4} L${blueExit[0] + 2} ${blueExit[1]}`;
  const activeIn = `M${blueExit[0] + 2} ${blueExit[1]} L${P([fp(0.09, 0.543), fp(0.138, 0.529), fp(0.18, 0.46), fp(0.228, 0.41), tip])}`;
  const body = `M${tip.join(' ')} C${fp(0.47, 0.55).join(' ')} ${fp(0.36, 0.72).join(' ')} ${padC.join(' ')}`;
  const returnIn = `M${padC.join(' ')} L${P([fp(0.228, 0.842), fp(0.172, 0.861), fp(0.103, 0.912), fp(0.041, 0.949), greyExit])}`;
  const returnCable = `M${greyExit[0] + 2} ${greyExit[1]} C${greyExit[0] - 70} ${greyExit[1] + 40} ${ret[0] + 30} ${ret[1] + 110} ${ret[0]} ${ret[1] + 10}`;
  const sc = diagram({
    defs: `<clipPath id="mp-fieldclip"><rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" rx="18"/></clipPath>
      <clipPath id="mp-esuclip"><rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" rx="18"/></clipPath>
      <radialGradient id="mp-padglow" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#f5b83a" stop-opacity="0"/></radialGradient>`,
    draw: (h) => `
      <image href="img/lesson_field.jpg" x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" clip-path="url(#mp-fieldclip)" preserveAspectRatio="xMidYMid slice" class="mp-img"/>
      <image href="img/lesson_esu.jpg" x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" clip-path="url(#mp-esuclip)" class="mp-img"/>
      <path class="mp-cable mp-cable--active" d="${activeCable}"/>
      <path class="mp-cable mp-cable--return" d="${returnCable}"/>
      <ellipse class="mp-padglow" cx="${padC[0] + 6}" cy="${padC[1]}" rx="64" ry="40" fill="url(#mp-padglow)" data-at="disp"/>
      <path class="mp-body" d="${body}" data-at="patient"/>
      ${h.flow(`${activeCable} ${activeIn}`, { at: 'active', speed: 1.4 })}
      ${h.flow(body, { at: 'patient', speed: 1.4, color: '#7fe6d4' })}
      ${h.flow(`${returnIn} ${returnCable}`, { at: 'disp', speed: 1.4, color: '#9fb6bf' })}
      <g class="mp-tag" data-hl="active" transform="translate(${tip[0] + 18} ${tip[1] - 46})"><rect x="0" y="-20" width="190" height="34" rx="17"/><text x="95" y="3" text-anchor="middle">active electrode</text></g>
      <g class="mp-tag" data-hl="disp" transform="translate(${padC[0] + 70} ${padC[1] + 44})"><rect x="0" y="-20" width="226" height="34" rx="17"/><text x="113" y="3" text-anchor="middle">dispersive electrode</text></g>
      <g class="mp-tag mp-tag--plain" data-at="patient" transform="translate(${fp(0.5, 0.62).join(' ')})"><text x="0" y="0">through the patient</text></g>
      ${h.label(E.x + E.w / 2, E.y + E.h + 34, 'electrosurgical unit', { size: 22, tone: 'muted', cls: 'mp-lab' })}
      <g class="mp-mono" data-at="mono"><rect x="${F.x + F.w - 316}" y="48" width="316" height="44" rx="22"/><text x="${F.x + F.w - 158}" y="77" text-anchor="middle">monopolar electrosurgery</text></g>`,
  });
  return { ...sc, images: ['img/lesson_field.jpg', 'img/lesson_esu.jpg'] };
}

export default {
  id: 'monopolar',
  progressId: 'or.general.monopolar',
  css: new URL('./monopolar.css', import.meta.url).href,
  cover: 'img/lesson_field.jpg',
  glossary,
  clips,
  steps: [
    {
      id: 'size', movie: 'CLIN14', title: 'Electrode size and shape',
      heading: 'The size and shape of the electrode',   // editorial: the CLIN14 whiteboard has no title
      clips: ['c14'],
      scene: sizeScene(),
      slide: [
        { text: "The haemostatic effect is not only a factor of the unit setting and surgeon's technique, but also the size and shape of the [[electrode|electrode]]; thus the greater the area of the [[electrode|electrode]], the greater the haemostatic effect." },
        { text: 'In fact, a wide variation of electrosurgical effects are possible, depending not only on the unit setting, but also the type of [[active electrode|active]] chosen for the procedure.', at: 'p2' },
      ],
      alt: 'Two electrodes on a block of tissue: a needle touching with a tiny contact area and a narrow coagulated zone, and a ball electrode with a greater contact area and a much wider coagulated zone, labelled "small area", "greater area" and "greater haemostatic effect". Later, thumbnails of the loop, needle, ball and blade electrodes appear.',
    },
    {
      id: 'types', movie: 'CLIN15', title: 'Loop, needle, ball and blade',
      heading: 'Monopolar Electrode Types',
      clips: ['c15'],
      scene: typesScene(),
      slide: [
        { text: 'Examples of the types of electrodes used in monopolar electrosurgery' },
        { text: 'Ball electrode - good for [[fulguration|fulguration]] and [[desiccation|desiccation]].', at: 'e-ball' },
        { text: 'Needle electrode - the small area allows for good [[cutting|cutting]] and some [[coag.|coagulation]]', at: 'e-needle' },
        { text: 'Loop electrode - [[cutting|cutting]] of and resection of polyps.', at: 'e-loop' },
        { text: 'Blade electrode - [[cutting|cutting]] and [[coagulation|coagulation]] of tissue.', at: 'e-blade' },
      ],
      alt: 'The four original 1998 renders of monopolar electrodes in a two-by-two grid: a wire loop, a fine needle, a ball and a flat blade, each on an electrode holder; each is highlighted as the narration describes it.',
    },
    {
      id: 'mono', movie: 'CLIN16', title: 'This is monopolar electrosurgery',
      heading: 'Monopolar electrosurgery',               // editorial: CLIN16 has no title
      clips: ['c16a', 'c16b'],
      scene: monoScene(),
      slide: [
        { text: 'This is called [[monopolar electrosurgery|monopolar]].', at: 'mono' },
        { text: 'Another common electrosurgical mode is the [[bipolar|bipolar]] mode.', at: 'bi' },
      ],
      alt: 'An electrosurgical unit connected to a patient on the table. Current flows from the unit along the active cable to the pencil electrode, through the patient\'s body to the dispersive pad on the thigh, which lights up, and back along the return cable to the unit. A label then names this monopolar electrosurgery.',
    },
  ],
};

void svg;
