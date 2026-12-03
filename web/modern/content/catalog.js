// Course catalog: the information architecture of the 1998 CD-ROM, recovered
// from the MENU movie (hall/lab/OR highlight handlers, the `Userstats` progress
// lines and the g* completion globals) and the first text members of each
// target movie. Every topic keeps a pointer to its original Director movie so
// later screens can pull narration (`snd`), bitmaps (`img`) and text from
// ../data/<MOVIE>.json.
//
// `id`      stable key, also used as the progress key (see lib/progress.js)
// `movie`   original movie the 1998 menu jumped to
// `legacy`  name of the 1998 completion global, for cross-reference
// `route`   where this item lives in the 2026 app (only samples are built yet)
// `absent`  listed in the 1998 menu/progress fields but no content movie ships
//           on the disc (gGyne, gDerma); shown muted and excluded from counts

export const areas = [
  {
    id: 'hall',
    n: 1,
    name: 'Lecture Hall',
    subtitle: 'The Fundamentals',
    blurb: 'Circuits, resistive heating and why high-frequency current does not stimulate nerve or muscle: the fundamentals behind every ESU.',
    image: 'img/area_lecture.jpg',
    route: '#/lesson/circuit',
    cta: 'Start with Electrical Circuits',
    modules: [
      { id: 'hall.circuit', title: 'The Electrical Circuit', movie: 'LEC1', legacy: 'gelecir', topics: [
        { id: 'hall.circuit.ohms', title: "Ohm's law", movie: 'LEC4', legacy: 'gohms' },
        { id: 'hall.circuit.analogy', title: 'The circulatory analogy', movie: 'LEC8', legacy: 'gana' },
        { id: 'hall.circuit.flow', title: 'Pressure, flow and branching', movie: 'LEC13', legacy: 'gpreflow' },
        { id: 'hall.circuit.esu', title: 'The electrosurgical circuit', movie: 'LEC19', legacy: 'geleccircuit' },
      ] },
      { id: 'hall.heat', title: 'Heat Transfer', movie: 'LEC25', legacy: 'gHeattran', topics: [
        { id: 'hall.heat.resistive', title: 'Resistive heating', movie: 'LEC26', legacy: 'gresisheat' },
        { id: 'hall.heat.generation', title: 'Heat generation in electrosurgery', movie: 'LEC28', legacy: 'gheatgen' },
        { id: 'hall.heat.bioheat', title: 'The bioheat equation', movie: 'LEC33', legacy: 'gbioheat' },
      ] },
      { id: 'hall.nerve', title: 'Electrosurgery and the Nervous System', movie: 'LEC35', legacy: 'gHumanNerve', topics: [
        { id: 'hall.nerve.frequency', title: 'Current and frequency', movie: 'LEC37', legacy: 'gcurrentfre' },
        { id: 'hall.nerve.demos', title: 'Operating frequency of electrosurgery', movie: 'LEC41', legacy: 'gdemos' },
        { id: 'hall.nerve.capacitance', title: 'Circuit elements and capacitance', movie: 'LEC43', legacy: 'gcapat' },
      ] },
    ],
    exam: { id: 'exam.hall', title: 'Lecture Hall exam', movie: 'QUIZ', legacy: 'ghallexam' },
  },
  {
    id: 'lab',
    n: 2,
    name: 'Biomed Lab',
    subtitle: 'The Technology',
    blurb: 'Inside the generator: waveforms and duty cycle, constant-voltage designs, the dispersive electrode and the monitors that guard it.',
    image: 'img/area_biomed.jpg',
    route: '#/esu',
    cta: 'Open the interactive ESU',
    modules: [
      { id: 'lab.esu', title: 'The Electrosurgical Unit', movie: 'BIO1', topics: [
        { id: 'lab.esu.waveforms', title: 'ESU waveforms', movie: 'BIO1', legacy: 'gwaves' },
        { id: 'lab.esu.variables', title: 'Variables affecting output', movie: 'BIO10', legacy: 'gvaraffect' },
        { id: 'lab.esu.cv', title: 'Conventional vs. constant-voltage generators', movie: 'BIO15', legacy: 'gconvention' },
      ] },
      { id: 'lab.dispersive', title: 'The Dispersive Electrode', movie: 'BIO27', legacy: 'gDisperElec', topics: [
        { id: 'lab.dispersive.design', title: 'Basic design and features', movie: 'BIO27', legacy: 'gbasic' },
        { id: 'lab.dispersive.cqm', title: 'Contact integrity monitoring', movie: 'BIO34', legacy: 'gbiocontact' },
        { id: 'lab.dispersive.other', title: 'Orientation and other monitors', movie: 'BIO36', legacy: 'gother' },
      ] },
      { id: 'lab.safety', title: 'Equipment Safety Standards', movie: 'BIO41', topics: [
        { id: 'lab.safety.standards', title: 'IEC and CSA safety standards', movie: 'BIO41', legacy: 'gsafety' },
      ] },
    ],
    interactive: { id: 'lab.model', title: 'Interactive ESU model', movie: 'BIOMED', legacy: 'ginteractive', route: '#/esu' },
    exam: { id: 'exam.lab', title: 'Biomed Lab exam', movie: 'QUIZ2', legacy: 'gLabExam' },
  },
  {
    id: 'or',
    n: 3,
    name: 'Operating Room',
    subtitle: 'The Clinical Practice',
    blurb: 'Cut, desiccate, fulgurate. Monopolar and bipolar technique, pad placement, laparoscopic hazards, specialty practice and surgical plume.',
    image: 'img/area_or.jpg',
    route: '#/case/or1',
    cta: 'Watch the first OR case',
    modules: [
      { id: 'or.general', title: 'General Electrosurgery', movie: 'CLIN1', legacy: 'gGeneral', topics: [
        { id: 'or.general.cutting', title: 'Electrosurgical cutting', movie: 'CLIN1', legacy: 'gcutting' },
        { id: 'or.general.desfulg', title: 'Desiccation and fulguration', movie: 'CLIN7', legacy: 'gdesandfulg' },
        { id: 'or.general.monopolar', title: 'Monopolar electrosurgery', movie: 'CLIN14', legacy: 'gmonopolar' },
        { id: 'or.general.bipolar', title: 'Bipolar electrosurgery', movie: 'CLIN17', legacy: 'gbiopolar' },
      ] },
      { id: 'or.safe', title: 'Safe Setup and the Patient Circuit', movie: 'CLIN26', legacy: 'gElectro2', topics: [
        { id: 'or.safe.preset', title: 'Before activation: presets and checks', movie: 'CLIN26', legacy: 'gpreset' },
        { id: 'or.safe.dispersive', title: 'The dispersive electrode', movie: 'CLIN32', legacy: 'gdispersive' },
        { id: 'or.safe.contact', title: 'Contact quality', movie: 'CLIN46', legacy: 'gcontactquality' },
        { id: 'or.safe.burns', title: 'Alternate-site burns', movie: 'CLIN49', legacy: 'gburns' },
        { id: 'or.safe.devices', title: 'Pacemakers and implanted devices', movie: 'CLIN53', legacy: 'gdevices' },
      ] },
      { id: 'or.lap', title: 'Laparoscopic Electrosurgery', movie: 'CLIN64', legacy: 'gElecap', topics: [
        { id: 'or.lap.intro', title: 'Electrosurgery in minimal access surgery', movie: 'CLIN64', legacy: 'gelectro' },
        { id: 'or.lap.unique', title: 'Unique hazards', movie: 'CLIN67', legacy: 'gunique' },
        { id: 'or.lap.insulation', title: 'Insulation failure', movie: 'CLIN68', legacy: 'gfailure' },
        { id: 'or.lap.direct', title: 'Direct coupling', movie: 'CLIN81', legacy: 'gdirect' },
        { id: 'or.lap.capacitive', title: 'Capacitive coupling', movie: 'CLIN87', legacy: 'gcapacitive' },
      ] },
      { id: 'or.specialty', title: 'Specialty Practice', movie: 'URO1', topics: [
        { id: 'or.specialty.gyne', title: 'Gynaecology', movie: null, legacy: 'gGyne', absent: true },
        { id: 'or.specialty.derma', title: 'Dermatology', movie: null, legacy: 'gDerma', absent: true },
        { id: 'or.specialty.urology', title: 'Urology', movie: 'URO1', legacy: 'gUrology' },
      ] },
      { id: 'or.plume', title: 'Surgical Plume', movie: 'PLUME', legacy: 'gPlume', topics: [
        { id: 'or.plume.hazards', title: 'What is in the smoke', movie: 'PLUME', legacy: 'gPlume' },
      ] },
    ],
    exam: { id: 'exam.or', title: 'Operating Room exam', movie: 'QUIZ3' },
  },
];

/** Flat list of every topic id in an area (exams and interactives excluded). */
export function topicIds(area) {
  return area.modules.flatMap((m) => m.topics.filter((t) => !t.absent).map((t) => t.id));
}

/** Every trackable id in an area, including its exam and interactive. */
export function trackableIds(area) {
  const ids = topicIds(area);
  if (area.interactive) ids.push(area.interactive.id);
  if (area.exam) ids.push(area.exam.id);
  return ids;
}

export const allTopicIds = () => areas.flatMap(topicIds);

export function findTopic(id) {
  for (const a of areas) for (const m of a.modules) for (const t of m.topics) if (t.id === id) return { area: a, module: m, topic: t };
  return null;
}

export const credits = {
  title: 'Aspects of Electrosurgery',
  original: 'Originally published 1998, Medical Engineering, The Toronto Hospital',
  edition: '2026 edition (preview)',
  originalHref: '../index.html',
};
