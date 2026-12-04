// Course catalog: THE single source of truth for the information architecture
// of the 2026 edition. Recovered from the 1998 MENU movie (hall/lab/OR
// highlight handlers, `switchtext*` module entries, the `Userstats` progress
// lines and the g* completion globals), the NEXT chain of every movie (frame
// scripts in the decompiled Lingo, cross-checked with test/edges.json) and the
// title bitmaps of the area menus. Evidence and the full movie -> item table:
// content/SOURCES.md. Shared file: authors do NOT edit it (report needs).
//
// Item fields
//   id      stable key, also the progress key (lib/progress.js). Never rename.
//   title   original 1998 wording (menu bitmap), sentence-cased
//   kind    'topic' (default) | 'intro' (module introduction; tracked, not
//           counted in area completion, like 1998 gelecir/ghuman)
//   route   '#/lesson/<slug>' or '#/case/<slug>': the 2026 screen; the slug is
//           the content file name (content/lessons/<slug>.js, content/cases/<slug>.js)
//   movie   the movie the 1998 menu jumped to
//   movies  the exact ordered run of original movies (NEXT order) for the item
//   unused  original movies of the item that the 1998 NEXT chain never shows
//           (orphans/drafts). Authors leave them out unless SOURCES.md says otherwise.
//   legacy  the 1998 completion global (cross-reference only)
//   absent  listed in the 1998 progress fields but no content ships on the
//           disc (gGyne, gDerma): shown muted, excluded from counts/sequence

export const areas = [
  {
    id: 'hall',
    n: 1,
    name: 'Lecture Hall',
    subtitle: 'The Fundamentals',
    heading: 'Lecture Series: Fundamentals of Electrosurgery',
    blurb: 'Circuits, resistive heating and why high-frequency current does not stimulate nerve or muscle: the fundamentals behind every ESU.',
    image: 'img/area_lecture.jpg',
    modules: [
      { id: 'hall.circuit', title: 'The electric circuit in electrosurgery', movie: 'LEC1', legacy: 'gElecir2',
        intro: { id: 'hall.circuit.intro', kind: 'intro', title: 'The electric circuit', route: '#/lesson/electric-circuit', movie: 'LEC1', movies: ['LEC1', 'LEC2', 'LEC3'], legacy: 'gelecir' },
        topics: [
          { id: 'hall.circuit.ohms', title: "Ohm's law", route: '#/lesson/ohms', movie: 'LEC4', movies: ['LEC4', 'LEC5', 'LECB', 'LEC7'], unused: ['LEC6'], legacy: 'gohms' },
          { id: 'hall.circuit.analogy', title: 'Analogy of the electric circuit', route: '#/lesson/analogy', movie: 'LEC8', movies: ['LEC8', 'LEC9', 'LEC10', 'LEC11', 'LEC12'], legacy: 'gana' },
          { id: 'hall.circuit.flow', title: 'Preferential flow of current', route: '#/lesson/preferential-flow', movie: 'LEC13', movies: ['LEC13', 'LEC14', 'LEC15', 'LEC16', 'LEC17', 'LEC18'], legacy: 'gpreflow' },
          { id: 'hall.circuit.esu', title: 'The electrosurgical circuit', route: '#/lesson/circuit', movie: 'LEC19', movies: ['LEC19', 'LEC20', 'LEC21', 'LEC22', 'LEC23', 'LEC24'], legacy: 'geleccircuit' },
        ] },
      { id: 'hall.heat', title: 'Heat transfer in circuits and biological systems', movie: 'LEC25', legacy: 'gHeattran',
        intro: { id: 'hall.heat.intro', kind: 'intro', title: 'Heat transfer', route: '#/lesson/heat-transfer', movie: 'LEC25', movies: ['LEC25'] },
        topics: [
          { id: 'hall.heat.resistive', title: 'Resistance and heat', route: '#/lesson/resistance-heat', movie: 'LEC26', movies: ['LEC26', 'LEC27'], legacy: 'gresisheat' },
          { id: 'hall.heat.generation', title: 'Heat generation in tissue', route: '#/lesson/heat-generation', movie: 'LEC28', movies: ['LEC28', 'LEC29', 'LEC30', 'LEC31', 'LEC32'], legacy: 'gheatgen' },
          { id: 'hall.heat.bioheat', title: 'The bioheat equation', route: '#/lesson/bioheat', movie: 'LEC33', movies: ['LEC33', 'LEC34'], legacy: 'gbioheat' },
        ] },
      { id: 'hall.nerve', title: 'Electrosurgery and the human nervous system', movie: 'LEC35', legacy: 'gHumanNerve',
        intro: { id: 'hall.nerve.intro', kind: 'intro', title: 'The human nervous system', route: '#/lesson/nervous-system', movie: 'LEC35', movies: ['LEC35', 'LEC36'], legacy: 'ghuman' },
        topics: [
          { id: 'hall.nerve.frequency', title: 'Current in terms of magnitude and frequency', route: '#/lesson/magnitude-frequency', movie: 'LEC37', movies: ['LEC37', 'LEC38', 'LEC39', 'LEC40'], legacy: 'gcurrentfre' },
          { id: 'hall.nerve.demos', title: 'Demonstrations', route: '#/lesson/demonstrations', movie: 'LEC41', movies: ['LEC41', 'LEC42'], legacy: 'gdemos' },
          { id: 'hall.nerve.capacitance', title: 'Capacitance', route: '#/lesson/capacitance', movie: 'LEC43', movies: ['LEC43', 'LEC44', 'LEC45', 'LEC46', 'LEC47', 'LEC48', 'LEC49', 'LEC50', 'LEC51', 'LEC52', 'LEC53', 'LEC54', 'LEC55', 'LEC56'], legacy: 'gcapat' },
        ] },
    ],
    exam: { id: 'exam.hall', title: 'The Fundamentals exam', route: '#/quiz/hall', movie: 'QUIZ', movies: ['QUIZ'], unused: ['CMA'], legacy: 'ghallexam' },
  },
  {
    id: 'lab',
    n: 2,
    name: 'Biomed Lab',
    subtitle: 'The Technology',
    heading: 'BIOMED Lab: Technical Aspects of Electrosurgery',
    blurb: 'Inside the generator: waveforms and duty cycle, constant-voltage designs, the dispersive electrode and the monitors that guard it.',
    image: 'img/area_biomed.jpg',
    modules: [
      { id: 'lab.esu', title: 'Electrosurgical unit', movie: 'BIO1', legacy: 'gEU', topics: [
        { id: 'lab.esu.waveforms', title: 'Waveforms', route: '#/lesson/waveforms', movie: 'BIO1', movies: ['BIO1', 'BIO2', 'BIO3', 'BIO4', 'BIO5', 'BIO6', 'BIO7', 'BIO8', 'BIO9', 'BIO9B'], legacy: 'gwaves' },
        { id: 'lab.esu.variables', title: 'Variables affecting output', route: '#/lesson/variables', movie: 'BIO10', movies: ['BIO10', 'BIO11', 'BIO12', 'BIO13', 'BIO14', 'BIO14B', 'BIO14C'], legacy: 'gvaraffect' },
        { id: 'lab.esu.cv', title: 'Conventional vs. constant-voltage generators', route: '#/lesson/constant-voltage', movie: 'BIO15', movies: ['BIO15', 'BIO16', 'BIO17', 'BIO18', 'BIO19', 'BIO20', 'BIO21', 'BIO22', 'BIO23', 'BIO24', 'BIO25', 'BIO26'], legacy: 'gconvention' },
      ] },
      { id: 'lab.dispersive', title: 'The dispersive electrode', movie: 'BIO27', legacy: 'gDisperElec', topics: [
        { id: 'lab.dispersive.design', title: 'Basic design and features', route: '#/lesson/pad-design', movie: 'BIO27', movies: ['BIO27', 'BIO28', 'BIO29', 'BIO30', 'BIO31', 'BIO32'], legacy: 'gbasic' },
        { id: 'lab.dispersive.cqm', title: 'Contact integrity monitors', route: '#/lesson/contact-monitors', movie: 'BIO34', movies: ['BIO33', 'BIO34', 'BIO35'], legacy: 'gbiocontact' },
        { id: 'lab.dispersive.other', title: 'Other safety monitors', route: '#/lesson/safety-monitors', movie: 'BIO36', movies: ['BIO36', 'BIO38', 'BIO39', 'BIO40'], unused: ['BIO37'], legacy: 'gother' },
      ] },
      { id: 'lab.safety', title: 'Equipment safety standards', movie: 'BIO41', legacy: 'gsafety', topics: [
        { id: 'lab.safety.standards', title: 'Equipment safety standards', route: '#/lesson/safety-standards', movie: 'BIO41', movies: ['BIO41', 'BIO42', 'BIO43', 'BIO44', 'BIO45', 'BIO46', 'BIO47'], legacy: 'gsafety' },
      ] },
    ],
    interactive: { id: 'lab.model', title: 'The interactive electrosurgical unit', route: '#/esu', movie: 'BIOMED', movies: ['BIOMED'], legacy: 'ginteractive' },
    exam: { id: 'exam.lab', title: 'The Technical exam', route: '#/quiz/lab', movie: 'QUIZ2', movies: ['QUIZ2'], legacy: 'gLabExam' },
  },
  {
    id: 'or',
    n: 3,
    name: 'Operating Room',
    subtitle: 'The Clinical Practice',
    heading: 'The OR: Clinical Aspects of Electrosurgery',
    blurb: 'Cut, desiccate, fulgurate. Monopolar and bipolar technique, pad placement, laparoscopic hazards, urology and surgical plume.',
    image: 'img/area_or.jpg',
    modules: [
      { id: 'or.general', title: 'General electrosurgery', movie: 'CLIN1', legacy: 'gGeneral', topics: [
        { id: 'or.general.cutting', title: 'Cutting', route: '#/case/or1', movie: 'CLIN1', movies: ['CLIN1', 'CLIN2', 'CLIN3', 'CLIN4', 'CLIN5', 'CLIN6'], legacy: 'gcutting' },
        { id: 'or.general.desfulg', title: 'Desiccation and fulguration', route: '#/case/desfulg', movie: 'CLIN7', movies: ['CLIN7', 'CLIN8', 'CLIN9', 'CLIN10', 'CLIN11', 'CLIN12', 'CLIN13'], legacy: 'gdesandfulg' },
        { id: 'or.general.monopolar', title: 'Monopolar electrode types', route: '#/lesson/monopolar', movie: 'CLIN14', movies: ['CLIN14', 'CLIN15', 'CLIN16'], legacy: 'gmonopolar' },
        { id: 'or.general.bipolar', title: 'Bipolar electrosurgery', route: '#/case/bipolar', movie: 'CLIN17', movies: ['CLIN17', 'CLIN18', 'CLIN19', 'CLIN20', 'CLIN21', 'CLIN22', 'CLIN23', 'CLIN24', 'CLIN25'], legacy: 'gbiopolar' },
      ] },
      { id: 'or.safe', title: 'The electrosurgical environment', movie: 'CLIN26', legacy: 'gElectro2', topics: [
        { id: 'or.safe.preset', title: 'Preparation and setup', route: '#/case/preparation', movie: 'CLIN26', movies: ['CLIN26', 'CLIN27', 'CLIN28', 'CLIN29', 'CLIN30', 'CLIN31'], legacy: 'gpreset' },
        { id: 'or.safe.dispersive', title: 'The dispersive electrode', route: '#/lesson/dispersive-electrode', movie: 'CLIN32', movies: ['CLIN32', 'CLIN33', 'CLIN34', 'CLIN35', 'CLIN36', 'CLIN37', 'CLIN38', 'CLIN39', 'CLIN40', 'CLIN41', 'CLIN42', 'CLIN43', 'CLIN44', 'CLIN45'], legacy: 'gdispersive' },
        { id: 'or.safe.contact', title: 'Contact quality monitors', route: '#/case/contact-quality', movie: 'CLIN46', movies: ['CLIN46', 'CLIN47', 'CLIN47A', 'CLIN48'], legacy: 'gcontactquality' },
        { id: 'or.safe.burns', title: 'Alternate ground site burns', route: '#/lesson/alternate-site-burns', movie: 'CLIN49', movies: ['CLIN49', 'CLIN50', 'CLIN51', 'CLIN52'], legacy: 'gburns' },
        { id: 'or.safe.devices', title: 'Interference with other devices', route: '#/case/other-devices', movie: 'CLIN53', movies: ['CLIN53', 'CLIN54', 'CLIN55', 'CLIN56', 'CLIN57', 'CLIN58', 'CLIN59', 'CLIN60', 'CLIN61', 'CLIN62', 'CLIN63'], unused: ['INTER'], legacy: 'gdevices' },
      ] },
      { id: 'or.lap', title: 'Electrosurgical applications', movie: 'CLIN64', legacy: 'gElecap', topics: [
        { id: 'or.lap.intro', title: 'Electrosurgical applications in laparoscopy', route: '#/lesson/laparoscopy', movie: 'CLIN64', movies: ['CLIN64', 'CLIN65', 'CLIN66'], legacy: 'gelectro' },
        { id: 'or.lap.unique', title: 'Uniqueness', route: '#/case/uniqueness', movie: 'CLIN67', movies: ['CLIN67'], legacy: 'gunique' },
        { id: 'or.lap.insulation', title: 'Insulation failure', route: '#/lesson/insulation-failure', movie: 'CLIN68', movies: ['CLIN68', 'CLIN69', 'CLIN70', 'CLIN71', 'CLIN72', 'CLIN73', 'CLIN74', 'CLIN75', 'CLIN76', 'CLIN77', 'CLIN78', 'CLIN79', 'CLIN80'], legacy: 'gfailure' },
        { id: 'or.lap.direct', title: 'Direct coupling', route: '#/lesson/direct-coupling', movie: 'CLIN81', movies: ['CLIN81', 'CLIN83', 'CLIN84', 'CLIN85', 'CLIN86'], unused: ['CLIN82'], legacy: 'gdirect' },
        { id: 'or.lap.capacitive', title: 'Capacitive coupling', route: '#/lesson/capacitive-coupling', movie: 'CLIN87', movies: ['CLIN87', 'CLIN88', 'CLIN89', 'CLIN90', 'CLIN90B', 'CLIN92', 'CLIN91B', 'CLIN91', 'CLIN92B', 'CLIN93', 'CLIN96', 'CLIN97', 'CLIN98', 'CLIN99', 'CLIN100'], unused: ['CLIN94', 'CLIN95'], legacy: 'gcapacitive' },
      ] },
      // The 1998 menu draws "Electrosurgical Applications In Urology" as a second
      // line under "Electrosurgical Applications"; its progress block also held
      // gGyne and gDerma, which have no movies on the disc.
      { id: 'or.specialty', title: 'Electrosurgical applications in urology', movie: 'URO1', topics: [
        { id: 'or.specialty.gyne', title: 'Gynaecology', movie: null, movies: [], legacy: 'gGyne', absent: true },
        { id: 'or.specialty.derma', title: 'Dermatology', movie: null, movies: [], legacy: 'gDerma', absent: true },
        { id: 'or.specialty.urology', title: 'Electrosurgical applications in urology', route: '#/lesson/urology', movie: 'URO1', movies: ['URO1', 'URO2', 'URO3', 'URO4', 'URO5', 'URO6', 'URO7', 'URO8', 'URO9', 'URO10', 'URO11', 'URO12', 'URO13'], legacy: 'gUrology' },
      ] },
      { id: 'or.plume', title: 'Electrosurgical plume', movie: 'PLUME', legacy: 'gPlume', topics: [
        { id: 'or.plume.hazards', title: 'Electrosurgical plume', route: '#/case/plume', movie: 'PLUME', movies: ['PLUME', 'PLUME2', 'PLUME3', 'PLUME4', 'PLUME5'], legacy: 'gPlume' },
      ] },
    ],
    exam: { id: 'exam.or', title: 'The Clinical Aspects exam', route: '#/quiz/or', movie: 'QUIZ3', movies: ['QUIZ3'], legacy: 'gORExam' },
  },
];

/** Course-level items outside the three areas. */
export const course = {
  intro: { id: 'course.intro', kind: 'intro', title: 'Instructions for use', route: '#/lesson/instructions', movie: 'AES1', movies: ['AES1', 'AES1A', 'AES2', 'INT1', 'INT2', 'INT3', 'INT4', 'INT5', 'INT6', 'INT7', 'INT8', 'INT9', 'INT10'],
    note: 'Narrated by Dr. A.C. Easty (AES1.mp4); INT1-INT10 explain the 1998 interface. Reached by "Continue" on AES1A.' },
};

/** Reference pages (screens/glossary.js, screens/reference.js; written separately). */
export const reference = [
  { id: 'glossary', title: 'Glossary of terms', route: '#/glossary', movies: ['TERMS'] },
  { id: 'bibliography', title: 'Bibliography', route: '#/bibliography', movies: ['BIB1'] },
  { id: 'credits', title: 'Credits', route: '#/credits', movies: ['CREDITS'], videos: ['CREDITS.mp4'] },
];

/** 1998 shell movies with no 2026 content of their own (see SOURCES.md). */
export const shell = {
  'INTRO': 'sponsor/logo splash (LOGO.mp4)', 'START': 'loader', 'PASSWORD': 'sign-in', 'AES3': 'installer', 'CCN': 'course-completion code',
  'MENU': 'main + area menus (MENU.mp4, OPENING.m4a)', 'QUIT': 'quit screen (-> BIB1 -> CREDITS)',
  'MACAES1': 'Mac copy', 'MACAES1A': 'Mac copy', 'MACAES2': 'Mac copy', 'MACAES3': 'Mac copy', 'MACINSTL': 'Mac installer',
  'MACINTRO': 'Mac copy', 'MACMENU': 'Mac copy', 'MACPASS': 'Mac copy', 'MACQUIT': 'Mac copy', 'MACSTART': 'Mac copy',
};

/* ------------------------------------------------------------------ helpers */

/** Module items in learner order (intro first, absent topics excluded). */
export const moduleItems = (m) => [...(m.intro ? [m.intro] : []), ...m.topics.filter((t) => !t.absent)];

/** Topic ids of an area that count towards completion (intros/absent excluded). */
export function topicIds(area) {
  return area.modules.flatMap((m) => m.topics.filter((t) => !t.absent).map((t) => t.id));
}

/** Every counted id in an area, including its exam and interactive. */
export function trackableIds(area) {
  const ids = topicIds(area);
  if (area.interactive) ids.push(area.interactive.id);
  if (area.exam) ids.push(area.exam.id);
  return ids;
}

export const allTopicIds = () => areas.flatMap(topicIds);

/** The whole course in 1998 NEXT order: course intro, then per area its module
 *  intros and topics, the interactive model and the exam. Each entry:
 *  { item, area, module|null, kind: 'intro'|'topic'|'interactive'|'exam' }. */
export function sequence() {
  const out = [{ item: course.intro, area: null, module: null, kind: 'intro' }];
  for (const a of areas) {
    for (const m of a.modules) for (const it of moduleItems(m)) out.push({ item: it, area: a, module: m, kind: it.kind || 'topic' });
    if (a.interactive) out.push({ item: a.interactive, area: a, module: null, kind: 'interactive' });
    if (a.exam) out.push({ item: a.exam, area: a, module: null, kind: 'exam' });
  }
  return out;
}

/** Find any item by progress id. Returns the sequence entry (+ index) or null. */
export function findItem(id) {
  const seq = sequence();
  const i = seq.findIndex((e) => e.item.id === id);
  return i < 0 ? null : { ...seq[i], index: i };
}

/** Find the item whose route is '#/<type>/<slug>' (type: 'lesson' | 'case'). */
export function findByRoute(type, slug) {
  const route = `#/${type}/${slug}`;
  const seq = sequence();
  const i = seq.findIndex((e) => e.item.route === route);
  return i < 0 ? null : { ...seq[i], index: i };
}

/** Previous / next entries around an item id (null at the ends). */
export function neighbours(id) {
  const seq = sequence();
  const i = seq.findIndex((e) => e.item.id === id);
  return { prev: i > 0 ? seq[i - 1] : null, next: i >= 0 && i < seq.length - 1 ? seq[i + 1] : null };
}

/** Position of an item in its module: { n, count } (intros are 0). */
export function positionInModule(id) {
  for (const a of areas) for (const m of a.modules) {
    if (m.intro?.id === id) return { n: 0, count: m.topics.filter((t) => !t.absent).length };
    const ts = m.topics.filter((t) => !t.absent);
    const k = ts.findIndex((t) => t.id === id);
    if (k >= 0) return { n: k + 1, count: ts.length };
  }
  return { n: 0, count: 0 };
}

/** Back-compat: { area, module, topic } for a topic id. */
export function findTopic(id) {
  for (const a of areas) for (const m of a.modules) for (const t of moduleItems(m)) if (t.id === id) return { area: a, module: m, topic: t };
  return null;
}

/** First item of an area (its first module intro or topic). */
export const areaStart = (area) => moduleItems(area.modules[0])[0];

export const credits = {
  title: 'Aspects of Electrosurgery',
  original: 'Originally published 1998, Medical Engineering, The Toronto Hospital',
  edition: '2026 edition (preview)',
  originalHref: '../1998/',
};
