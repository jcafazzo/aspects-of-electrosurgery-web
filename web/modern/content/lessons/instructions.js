// "Instructions for use": lesson module for #/lesson/instructions (catalog id
// course.intro). Lesson-module contract: AUTHORING.md.
//
// Source: 1998 Director movies AES1 (welcome video, AES1.mov, Dr Tony Easty),
// AES1A (Skip / Continue branch), AES2 (CME sign-in narration vo-i1b, vo-i1c),
// INT1-INT10 (interface instructions, narration vo-i2 .. vo-i12), in NEXT order.
//
// This is the 1998 introduction presented honestly AS the 1998 introduction:
// the narration describes a CD-ROM interface (menu doors, MAIN button, VCR bar,
// Skip/Continue, CME sign-in) that the 2026 edition does not have. Each step shows
// the ORIGINAL 1998 screen, framed and labelled as such (captured from the faithful
// rebuild of the same movie and frame: img/instructions_*.jpg), next to a short,
// neutral note naming the 2026 control that does the same job. The notes are UI
// mapping only: they add no teaching content.
//
// Captions: whisper (small.en, word timings) proofread against the on-screen text;
// times are clip-local seconds. "browse the disc" (vo-i1c): whisper heard "desk";
// "disc" is the only reading that fits the sentence (flagged in the report).
// vo-i12 played in 1998 after the learner pressed Continue on INT10 (frame 12);
// here it follows vo-i11 in the same step.

const c = (snd, dur, movie, label, cues, beats = []) => ({ snd, dur, movie, label, cues, beats });

const clips = {
  i1b: c('06b53334f79e9bc3.wav', 31.44, 'AES2', 'vo-i1b', [
    [0.21, 4.21, 'The program requires you to log in with a user ID and password,'],
    [4.59, 6.41, 'in order to keep track of your progress.'],
    [7.0, 9.99, 'The next time you return to this program,'],
    [10.15, 13.99, 'use your user ID and password to continue where you left off.'],
    [14.0, 18.7, 'All of the sections of the program you already reviewed will be noted.'],
    [19.0, 24.7, 'Once complete, you will be issued a completion code for continuing education credit.'],
    [25.23, 31.0, 'See the CD insert for more information for obtaining continuing education credits.'],
  ], [[0.2, 'n1'], [19.0, 'n2']]),
  i1c: c('a3ff5c78b79403b1.wav', 6.594, 'AES2', 'vo-i1c', [
    [0.0, 3.6, 'If you don’t require these features and just wish to browse the disc,'],
    [4.13, 6.55, 'simply click the “No” button to continue.'],
  ], [[0, 'n1'], [0, 'n2'], [4.13, 'n3']]),
  i2: c('e1afb2f74725bd51.wav', 9.845, 'INT2', 'vo-i2', [
    [0.16, 4.51, 'The program is divided into three sections which are intended to flow sequentially;'],
    [5.07, 9.67, 'however, you can choose to enter any section as you wish from the menu, seen here.'],
  ], [[0.2, 'n1']]),
  i3: c('31afa5d4415026f0.wav', 4.18, 'INT2', 'vo-i3', [
    [0.29, 3.86, 'At any time, you may exit this package by clicking on the Exit.'],
  ], [[0, 'n1'], [0, 'n2'], [0, 'exit']]),
  i4: c('958b0901de08445e.wav', 13.793, 'INT3', 'vo-i4', [
    [0.21, 4.94, 'The first section covers the basic physical principles underlying electrosurgery.'],
    [5.32, 10.16, 'Here we will cover topics such as electricity and heat generation in biological tissue,'],
    [10.73, 13.36, 'and how these principles are employed in electrosurgery.'],
  ], [[0.2, 'n1']]),
  i5: c('30783b9b0980388b.wav', 11.285, 'INT4', 'vo-i5', [
    [0.13, 3.0, 'In the second section, we present to you the details'],
    [3.01, 5.73, 'which underlie the technology behind electrosurgery.'],
    [6.4, 10.79, 'Design and safety features of electrosurgical units are explained in this section.'],
  ], [[0.2, 'n1']]),
  i6: c('0c89e51796154afd.wav', 13.653, 'INT5', 'vo-i6', [
    [0.24, 1.6, 'And in the final section,'],
    [2.08, 6.71, 'electrosurgery is discussed in terms of clinical practice and applications.'],
    [7.72, 10.9, 'Details of electrosurgery that require special attention'],
    [11.01, 13.6, 'in the operating room are presented here.'],
  ], [[0.2, 'n1']]),
  i7: c('05414e0e3e4397d1.wav', 20.341, 'INT6', 'vo-i7', [
    [0.15, 3.6, 'When you select a section, you are taken to its entrance.'],
    [4.48, 6.6, 'By placing the mouse over the door,'],
    [7.11, 9.83, 'you will display the table of contents for that section.'],
    [11.04, 15.53, 'You can start at any topic in the table of contents by clicking the mouse on it.'],
    [16.03, 20.05, 'But remember, each section flows logically from start to finish.'],
  ], [[0.2, 'n1'], [7.46, 'toc'], [7.46, 'n2'], [11.04, 'n3']]),
  i8: c('883fe637ecd20aaa.wav', 8.87, 'INT7', 'vo-i8', [
    [0.0, 2.97, 'A quick note on navigating through this CD-ROM.'],
    [3.52, 8.54, 'Whenever the cursor appears as a hand, it means the item under it is clickable.'],
  ], [[3.52, 'n1']]),
  i9: c('cdda36781327fd22.wav', 23.986, 'INT8', 'vo-i9', [
    [0.12, 4.0, 'At the bottom of the screen, you will note forward and reverse buttons,'],
    [4.0, 6.74, 'which allow you to move back and forth through the course.'],
    [8.03, 11.0, 'When the narration is complete, the buttons will light up,'],
    [11.0, 14.42, 'indicating that you can proceed to the next page.'],
    [15.06, 18.51, 'Between the navigation buttons is another button labelled “Main”.'],
    [19.68, 23.65, 'Click this button to return to the table of contents of your current section.'],
  ], [[0.2, 'n1'], [8.03, 'n2'], [15.06, 'n3']]),
  i10: c('9cc6594d883baea2.wav', 11.889, 'INT9', 'vo-i10', [
    [0.29, 4.37, 'Underlined terms are linked to a glossary for further explanation.'],
    [5.0, 9.74, 'From the glossary, there may also be links to other sections in the CD-ROM'],
    [9.99, 11.6, 'where the term is discussed at length.'],
  ], [[0.2, 'n1'], [5.0, 'n2']]),
  i11: c('fde28244d7c930b8.wav', 8.916, 'INT10', 'vo-i11', [
    [0.16, 5.02, 'Clickable items also include various controls, such as VCR buttons'],
    [5.53, 8.9, 'and variable settings in interactive sections of the program.'],
  ], [[0.16, 'n1'], [5.53, 'n2']]),
  i12: c('a501fb742ba0d469.wav', 11.006, 'INT10', 'vo-i12', [
    [0.18, 2.99, 'Now that you know how to navigate through this CD-ROM,'],
    [3.45, 7.28, 'you can begin learning the aspects of electrosurgery at your own pace.'],
    [8.0, 10.9, 'We hope you find this course informative and enjoyable.'],
  ], [[0, 'n1'], [0, 'n2'], [0, 'n3']]),
};

/* ------------------------------------------------------------------ scene
   Left: the original 1998 screen (640x480), framed and labelled. Right: "In the
   2026 edition" card, one row per 1998 control the narration names, each row
   revealed when the narration reaches that control (beats n1/n2/n3). */
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

function screen({ img, movie, alt, rows = [], kicker = 'In the 2026 edition', swap }) {
  const src = `img/instructions_${img}.jpg`;
  const src2 = swap ? `img/instructions_${swap.img}.jpg` : null;
  return {
    kind: 'custom', images: [src, src2].filter(Boolean),
    mount(el) {
      el.classList.add('in-scene');
      el.innerHTML = `
        <figure class="in-orig">
          <div class="in-orig__img">
            <img src="${src}" width="640" height="480" alt="${esc(alt)}" decoding="async">
            ${src2 ? `<img class="in-orig__swap" src="${src2}" width="640" height="480" alt="" decoding="async" data-at="${esc(swap.at)}">` : ''}
          </div>
          <figcaption class="in-orig__cap"><span>Original 1998 screen</span><span class="mono">${esc(movie)}</span></figcaption>
        </figure>
        ${rows.length ? `<aside class="in-note" aria-label="${esc(kicker)}">
          <p class="in-note__k">${esc(kicker)}</p>
          <ul role="list">${rows.map((r) => `<li${r.at ? ` data-at="${esc(r.at)}"` : ''}><span class="in-note__was">${esc(r.was)}</span><span class="in-note__now">${esc(r.now)}</span></li>`).join('')}</ul>
        </aside>` : ''}`;
    },
  };
}

// Reveal-until-end helper: a row shown at beat n1 stays shown when n2/n3 start.
const upTo = (n) => ['n1', 'n2', 'n3'].slice(n - 1).join(' ');

const steps = [
  {
    id: 'welcome', movie: 'AES1', title: 'Welcome', heading: 'Aspects of Electrosurgery',
    video: { src: 'AES1.mp4', w: 240, h: 180, dur: 32.933, source: 'AES1.mov',
      captions: [
        [5.47, 8.41, 'Welcome to the Aspects of Electrosurgery CD-ROM.'],
        [9.27, 13.08, 'I’m Dr. Tony Easty, and I will act as your guide through this program.'],
        [14.45, 19.93, 'The Aspects of Electrosurgery CD-ROM is meant to provide you, the healthcare professional,'],
        [20.23, 22.72, 'with practical and comprehensive information'],
        [22.98, 26.31, 'that is vital to the safe, effective use of electrosurgery.'],
      ] },
    slide: [
      { text: 'Dr. Anthony C. Easty, PhD PEng CCE' },
      { text: 'Director, Medical Engineering, The Toronto Hospital, Ontario Cancer Institute, Princess Margaret Hospital' },
      { text: 'Assistant Professor, Institute of Biomedical Engineering, University of Toronto' },
    ],
    alt: 'Original 1998 video: Dr. Anthony C. Easty welcomes the viewer to the Aspects of Electrosurgery CD-ROM.',
  },
  {
    id: 'choose', movie: 'AES1A', title: 'Instructions for use', heading: 'Welcome',
    // Silent in 1998 too: a Skip / Continue branch (Skip -> install/sign-in, Continue -> AES2).
    scene: screen({ img: 'aes1a', movie: 'AES1A', alt: 'The 1998 screen “Instructions for Use by the narrator Dr. A.C. Easty” with Skip and Continue buttons.',
      rows: [
        { was: 'Continue', now: 'Next step (→ key) under the stage.' },
        { was: 'Skip', now: 'Leave at any time: Back to the course, or pick a step from the Steps list.' },
      ] }),
    slide: [{ text: 'Instructions for Use by the narrator Dr. A.C. Easty' }],
    alt: 'The original 1998 screen offering Skip or Continue. In 2026, Next step continues; Back to the course leaves the introduction.',
  },
  {
    id: 'signin', movie: 'AES2', title: 'Signing in (1998 only)', heading: 'An Introduction and Instructions for Use',
    clips: ['i1b', 'i1c'],
    scene: screen({ img: 'aes2', movie: 'AES2', alt: 'The 1998 password dialog: “Please enter your password and the press enter button when completed”, with Finished and Quit buttons.',
      rows: [
        { was: 'User ID and password', now: 'No sign-in. Completed topics are saved in this browser on this device.', at: upTo(1) },
        { was: 'CME completion code', now: 'Not offered in the 2026 edition.', at: upTo(2) },
        { was: '“No” button', now: 'Nothing to decline: every topic is open.', at: upTo(3) },
      ] }),
    slide: [{ text: 'An Introduction and Instructions for Use by the narrator Dr. A.C. Easty' }],
    alt: 'The original 1998 sign-in dialog. In 2026 there is no sign-in or CME code; progress is saved in the browser.',
  },
  {
    id: 'navigation', movie: 'INT1', title: 'Navigation instructions', heading: 'Navigation instructions',
    scene: screen({ img: 'int1', movie: 'INT1', alt: 'The 1998 screen “Navigation instructions” with a Continue button.', rows: [] }),
    slide: [{ text: 'In this following section you will learn how to navigate through this CD.' }],
    alt: 'The original 1998 title screen of the navigation instructions.',
  },
  {
    id: 'menu', movie: 'INT2', title: 'The menu', heading: 'Menu Screen',
    clips: ['i2', 'i3'],
    scene: screen({ img: 'int2', movie: 'INT2', alt: 'The 1998 menu: three numbered blocks (1, 2, 3) and a blue EXIT block.',
      rows: [
        { was: 'Menu screen', now: 'The Course page (Course, top of every page): the three areas with their modules and topics.', at: upTo(1) },
        { was: 'EXIT', now: 'No exit button: close the tab. Your progress stays saved.', at: upTo(2) },
      ] }),
    slide: [{ text: 'Menu Screen' }],
    alt: 'The original 1998 menu with blocks 1, 2, 3 and EXIT. In 2026 the Course page lists the three areas; closing the tab replaces Exit.',
  },
  {
    id: 'section1', movie: 'INT3', title: 'Section 1', heading: 'Section 1: Fundamentals of Electrosurgery',
    clips: ['i4'],
    scene: screen({ img: 'int3', movie: 'INT3', alt: 'The 1998 menu with block 1 glowing.',
      rows: [{ was: 'Section 1', now: 'Lecture Hall · The Fundamentals', at: upTo(1) }] }),
    slide: [{ text: 'Section 1: Fundamentals of Electrosurgery' }],
    alt: 'The original 1998 menu with section 1 highlighted; in 2026 this is the Lecture Hall.',
  },
  {
    id: 'section2', movie: 'INT4', title: 'Section 2', heading: 'Section 2: Technical Aspects of Electrosurgery',
    clips: ['i5'],
    scene: screen({ img: 'int4', movie: 'INT4', alt: 'The 1998 menu with block 2 glowing.',
      rows: [{ was: 'Section 2', now: 'Biomed Lab · The Technology', at: upTo(1) }] }),
    slide: [{ text: 'Section 2: Technical Aspects of Electrosurgery' }],
    alt: 'The original 1998 menu with section 2 highlighted; in 2026 this is the Biomed Lab.',
  },
  {
    id: 'section3', movie: 'INT5', title: 'Section 3', heading: 'Section 3: Clinical Aspects of Electrosurgery',
    clips: ['i6'],
    scene: screen({ img: 'int5', movie: 'INT5', alt: 'The 1998 menu with block 3 glowing.',
      rows: [{ was: 'Section 3', now: 'Operating Room · The Clinical Practice', at: upTo(1) }] }),
    slide: [{ text: 'Section 3: Clinical Aspects of Electrosurgery' }],
    alt: 'The original 1998 menu with section 3 highlighted; in 2026 this is the Operating Room.',
  },
  {
    id: 'doors', movie: 'INT6', title: 'Entrances and contents', heading: 'Section entrances',  // INT6 shows no title text (its "Menu Screen" member is not in the score)
    clips: ['i7'],
    scene: screen({ img: 'int6a', movie: 'INT6', alt: 'The 1998 entrance: a corridor with a door marked 3; the table of contents of the Operating Room appears over it.',
      swap: { img: 'int6b', at: 'toc' },
      rows: [
        { was: 'Entrance and door', now: 'Each area card on the Course page.', at: upTo(1) },
        { was: 'Table of contents', now: 'Open a module in the card to list its topics.', at: upTo(2) },
        { was: 'Click a topic', now: 'Select any topic to start it; Next topic follows the 1998 order.', at: upTo(3) },
      ] }),
    alt: 'The original 1998 corridor door; rolling over it showed the table of contents. In 2026 each area card on the Course page lists its modules and topics.',
  },
  {
    id: 'cursor', movie: 'INT7', title: 'The hand cursor', heading: 'Navigating through “Aspects of Electrosurgery”',
    clips: ['i8'],
    scene: screen({ img: 'int7', movie: 'INT7', alt: 'The 1998 navigation instructions screen.',
      rows: [{ was: 'Hand cursor', now: 'Links and buttons show a pointer and a focus ring; all of them also work from the keyboard (Tab, Enter).', at: upTo(1) }] }),
    slide: [{ text: 'Navigating through “Aspects of Electrosurgery”' }],
    alt: 'The original 1998 navigation screen. In 2026 clickable items show a pointer cursor and a keyboard focus ring.',
  },
  {
    id: 'buttons', movie: 'INT8', title: 'Forward, reverse and MAIN', heading: 'Navigating through “Aspects of Electrosurgery”',
    clips: ['i9'],
    scene: screen({ img: 'int8', movie: 'INT8', alt: 'The 1998 navigation buttons: a reverse arrow, MAIN and a forward arrow.',
      rows: [
        { was: 'Forward / reverse', now: 'Previous step and Next step under the stage (← →).', at: upTo(1) },
        { was: 'Buttons light up', now: 'Next step is always available; with Auto-advance on, the lesson moves on when the narration ends.', at: upTo(2) },
        { was: 'MAIN', now: 'Course in the top bar, or the breadcrumb above the lesson title.', at: upTo(3) },
      ] }),
    slide: [{ text: 'Navigating through “Aspects of Electrosurgery”' }],
    alt: 'The original 1998 reverse, MAIN and forward buttons. In 2026: Previous and Next step buttons, Auto-advance, and Course in the top bar.',
  },
  {
    id: 'terms', movie: 'INT9', title: 'Underlined terms', heading: 'Navigating through “Aspects of Electrosurgery”',
    clips: ['i10'],
    scene: screen({ img: 'int9', movie: 'INT9', alt: 'The 1998 screen with an example “Underlined Term”.',
      rows: [
        { was: 'Underlined term', now: 'Words with a dotted underline open their 1998 glossary definition in place.', at: upTo(1) },
        { was: 'Glossary', now: 'Glossary in the top bar lists every term.', at: upTo(2) },
      ] }),
    slide: [{ text: 'Underlined Term' }],
    alt: 'The original 1998 example of an underlined glossary term. In 2026, dotted-underlined words open the definition.',
  },
  {
    id: 'controls', movie: 'INT10', title: 'VCR buttons and settings', heading: 'Navigating through “Aspects of Electrosurgery”',
    clips: ['i11', 'i12'],
    scene: screen({ img: 'int10', movie: 'INT10', alt: 'The 1998 VCR bar (rewind, step back, pause, play, fast forward) and a vertical slider.',
      rows: [
        { was: 'VCR buttons', now: 'The player bar under the stage: play / pause (Space), back and forward 10 s, seek, speed.', at: upTo(1) },
        { was: 'Variable settings', now: 'Sliders in interactive steps: drag them or use the arrow keys.', at: upTo(2) },
      ] }),
    slide: [{ text: 'Underlined Term' }],
    alt: 'The original 1998 VCR bar and slider. In 2026 the player bar under the stage and sliders in interactive steps do the same.',
  },
];

export default {
  id: 'instructions',
  progressId: 'course.intro',
  cover: 'img/hero.jpg',
  css: new URL('./instructions.css', import.meta.url).href,
  sourceNote: 'The 1998 introduction (AES1, AES1A, AES2, INT1–INT10): original video, narration and screens. The “In the 2026 edition” notes name today’s equivalent controls. Captions transcribed from the original audio.',
  glossary: {},
  clips,
  steps,
};
