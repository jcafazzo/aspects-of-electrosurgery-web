# Content sources: 1998 Director movies -> 2026 catalog

This maps every original movie of *Aspects of Electrosurgery* (268 movies in `web/data/`) to one catalog item or shell bucket, gives the original wording of every menu title, and lists the ordered run of movies a learner sees when pressing NEXT from each menu entry.

## Method

- **Menu entries and titles**: `MENU.ls` handlers `hallhighlight`, `biohighlight`, `ORhighlight` (topics) and `switchtextHall/Lab/OR` (modules) give the target movie per rollover sprite. The sprite's cast member in the area-menu frames (Hall frame 16, Lab frame 26, OR frame 38) is a text bitmap; titles below were read from those bitmaps (member number given; the rollover variant is the neighbouring member).
- **Runs**: NEXT was resolved from the decompiled Lingo, not only from `test/edges.json`: the NEXT button does `go "next"`; the frame script at that label does `go to frame N of movie X`. Pass-through movies (frame scripts that immediately jump on) were simulated; the crawl in `edges.json` records only settled destinations, which is why it shows LEC3->LEC5, BIO31->BIO34, BIO39->BIO41 and CLIN99->URO1. Every consecutive pair in every run below was checked against the Lingo NEXT target.
- **Completion**: the `set gX = n` statements in each movie's `startMovie`/`exitFrame` handlers, and the complete values tested in `Hallnavagation`, `LABnavagation`, `ORnavagation` (and the section sums: Hall 24, Lab 16, OR 55).
- Research tables below were generated from a scratch analysis (`mapping.json`, not kept in the repo). **The live source of truth is `content/catalog.js`**; `tools/modern_check.mjs` verifies that every movie is assigned exactly once there.

## 2026 decisions (applied in `content/catalog.js`)

- **Titles**: the original menu wording below, sentence-cased (e.g. "Preferential flow of current"). Module intros get a short title of their own ("The electric circuit", "Heat transfer", "The human nervous system").
- **Module intros**: only the Lecture Hall has them (LEC1-LEC3, LEC25, LEC35-LEC36). They are catalog items with `kind: 'intro'` (own route and progress id `<module>.intro`), listed first in their module and in the prev/next sequence, but not counted in area completion (as in 1998: gelecir/ghuman had no menu indicator). The AES/INT sequence is `course.intro` ("Instructions for use", `#/lesson/instructions`), linked from HOME.
- **Lesson vs case** (route type): every Lecture Hall and Biomed Lab item is a lesson (BIO*.mp4 clips become video steps). OR items with two or more operating-room clips and little slide text are cases; text-led OR items are lessons with video steps. An author who finds the choice wrong for the material reports it (catalog is a shared file).
- **CLIN63 vs CLIN64**: the 1998 "Electrosurgical Applications" header jumped to CLIN63 (last pacemaker screen, a 1998 bug). CLIN63 stays in `or.safe.devices`; the module starts at CLIN64.
- **Unreachable/draft movies** are listed per item as `unused` and are NOT authored unless noted: LEC6 (ohms), BIO37 (other monitors), INTER (devices, dead prototype), CMA (hall exam, orphan CME page), CLIN82 (direct coupling: real narrated content "buzzing the hemostat"; **open question for the owner**), CLIN94/CLIN95 (capacitive coupling: hybrid-cannula scenarios; **open question for the owner**). Invisible stubs that only set globals stay in their runs (BIO32, BIO33, BIO40, CLIN100): authors need no step for them.
- **Urology**: the 1998 menu draws "Electrosurgical Applications In Urology" as a second line under "Electrosurgical Applications"; it keeps its own module (`or.specialty`, with the two `absent` progress-only topics Gynaecology and Dermatology). It is authored as a **lesson** (`#/lesson/urology`: 13 text-led movies with five URO videos as video steps), not a case.
- **Completion**: each 2026 topic completes on its own last step/chapter (the 1998 counters of Resistance and heat, Contact integrity monitors and The bioheat equation could not complete from the menu).
- **Unused media**: HALL6-8.mp4 (audio-only, no movie plays them) and BIO10-12.mp4 (unreferenced earlier versions) are not used.

## Routes (generated from `content/catalog.js`)

| item id | kind | title | route | movies (NEXT order) |
|---|---|---|---|---|
| course.intro | intro | Instructions for use | `#/lesson/instructions` | AES1 AES1A AES2 INT1 INT2 INT3 INT4 INT5 INT6 INT7 INT8 INT9 INT10 |
| hall.circuit.intro | intro | The electric circuit | `#/lesson/electric-circuit` | LEC1 LEC2 LEC3 |
| hall.circuit.ohms | topic | Ohm's law | `#/lesson/ohms` | LEC4 LEC5 LECB LEC7 (unused: LEC6) |
| hall.circuit.analogy | topic | Analogy of the electric circuit | `#/lesson/analogy` | LEC8 LEC9 LEC10 LEC11 LEC12 |
| hall.circuit.flow | topic | Preferential flow of current | `#/lesson/preferential-flow` | LEC13 LEC14 LEC15 LEC16 LEC17 LEC18 |
| hall.circuit.esu | topic | The electrosurgical circuit | `#/lesson/circuit` | LEC19 LEC20 LEC21 LEC22 LEC23 LEC24 |
| hall.heat.intro | intro | Heat transfer | `#/lesson/heat-transfer` | LEC25 |
| hall.heat.resistive | topic | Resistance and heat | `#/lesson/resistance-heat` | LEC26 LEC27 |
| hall.heat.generation | topic | Heat generation in tissue | `#/lesson/heat-generation` | LEC28 LEC29 LEC30 LEC31 LEC32 |
| hall.heat.bioheat | topic | The bioheat equation | `#/lesson/bioheat` | LEC33 LEC34 |
| hall.nerve.intro | intro | The human nervous system | `#/lesson/nervous-system` | LEC35 LEC36 |
| hall.nerve.frequency | topic | Current in terms of magnitude and frequency | `#/lesson/magnitude-frequency` | LEC37 LEC38 LEC39 LEC40 |
| hall.nerve.demos | topic | Demonstrations | `#/lesson/demonstrations` | LEC41 LEC42 |
| hall.nerve.capacitance | topic | Capacitance | `#/lesson/capacitance` | LEC43 LEC44 LEC45 LEC46 LEC47 LEC48 LEC49 LEC50 LEC51 LEC52 LEC53 LEC54 LEC55 LEC56 |
| exam.hall | exam | The Fundamentals exam | `#/quiz/hall` | QUIZ (unused: CMA) |
| lab.esu.waveforms | topic | Waveforms | `#/lesson/waveforms` | BIO1 BIO2 BIO3 BIO4 BIO5 BIO6 BIO7 BIO8 BIO9 BIO9B |
| lab.esu.variables | topic | Variables affecting output | `#/lesson/variables` | BIO10 BIO11 BIO12 BIO13 BIO14 BIO14B BIO14C |
| lab.esu.cv | topic | Conventional vs. constant-voltage generators | `#/lesson/constant-voltage` | BIO15 BIO16 BIO17 BIO18 BIO19 BIO20 BIO21 BIO22 BIO23 BIO24 BIO25 BIO26 |
| lab.dispersive.design | topic | Basic design and features | `#/lesson/pad-design` | BIO27 BIO28 BIO29 BIO30 BIO31 BIO32 |
| lab.dispersive.cqm | topic | Contact integrity monitors | `#/lesson/contact-monitors` | BIO33 BIO34 BIO35 |
| lab.dispersive.other | topic | Other safety monitors | `#/lesson/safety-monitors` | BIO36 BIO38 BIO39 BIO40 (unused: BIO37) |
| lab.safety.standards | topic | Equipment safety standards | `#/lesson/safety-standards` | BIO41 BIO42 BIO43 BIO44 BIO45 BIO46 BIO47 |
| lab.model | interactive | The interactive electrosurgical unit | `#/esu` | BIOMED |
| exam.lab | exam | The Technical exam | `#/quiz/lab` | QUIZ2 |
| or.general.cutting | topic | Cutting | `#/case/or1` | CLIN1 CLIN2 CLIN3 CLIN4 CLIN5 CLIN6 |
| or.general.desfulg | topic | Desiccation and fulguration | `#/case/desfulg` | CLIN7 CLIN8 CLIN9 CLIN10 CLIN11 CLIN12 CLIN13 |
| or.general.monopolar | topic | Monopolar electrode types | `#/lesson/monopolar` | CLIN14 CLIN15 CLIN16 |
| or.general.bipolar | topic | Bipolar electrosurgery | `#/case/bipolar` | CLIN17 CLIN18 CLIN19 CLIN20 CLIN21 CLIN22 CLIN23 CLIN24 CLIN25 |
| or.safe.preset | topic | Preparation and setup | `#/case/preparation` | CLIN26 CLIN27 CLIN28 CLIN29 CLIN30 CLIN31 |
| or.safe.dispersive | topic | The dispersive electrode | `#/lesson/dispersive-electrode` | CLIN32 CLIN33 CLIN34 CLIN35 CLIN36 CLIN37 CLIN38 CLIN39 CLIN40 CLIN41 CLIN42 CLIN43 CLIN44 CLIN45 |
| or.safe.contact | topic | Contact quality monitors | `#/case/contact-quality` | CLIN46 CLIN47 CLIN47A CLIN48 |
| or.safe.burns | topic | Alternate ground site burns | `#/lesson/alternate-site-burns` | CLIN49 CLIN50 CLIN51 CLIN52 |
| or.safe.devices | topic | Interference with other devices | `#/case/other-devices` | CLIN53 CLIN54 CLIN55 CLIN56 CLIN57 CLIN58 CLIN59 CLIN60 CLIN61 CLIN62 CLIN63 (unused: INTER) |
| or.lap.intro | topic | Electrosurgical applications in laparoscopy | `#/lesson/laparoscopy` | CLIN64 CLIN65 CLIN66 |
| or.lap.unique | topic | Uniqueness | `#/case/uniqueness` | CLIN67 |
| or.lap.insulation | topic | Insulation failure | `#/lesson/insulation-failure` | CLIN68 CLIN69 CLIN70 CLIN71 CLIN72 CLIN73 CLIN74 CLIN75 CLIN76 CLIN77 CLIN78 CLIN79 CLIN80 |
| or.lap.direct | topic | Direct coupling | `#/lesson/direct-coupling` | CLIN81 CLIN83 CLIN84 CLIN85 CLIN86 (unused: CLIN82) |
| or.lap.capacitive | topic | Capacitive coupling | `#/lesson/capacitive-coupling` | CLIN87 CLIN88 CLIN89 CLIN90 CLIN90B CLIN92 CLIN91B CLIN91 CLIN92B CLIN93 CLIN96 CLIN97 CLIN98 CLIN99 CLIN100 (unused: CLIN94 CLIN95) |
| or.specialty.urology | topic | Electrosurgical applications in urology | `#/lesson/urology` | URO1 URO2 URO3 URO4 URO5 URO6 URO7 URO8 URO9 URO10 URO11 URO12 URO13 |
| or.plume.hazards | topic | Electrosurgical plume | `#/case/plume` | PLUME PLUME2 PLUME3 PLUME4 PLUME5 |
| exam.or | exam | The Clinical Aspects exam | `#/quiz/or` | QUIZ3 |
| glossary | reference | Glossary of terms | `#/glossary` | TERMS |
| bibliography | reference | Bibliography | `#/bibliography` | BIB1 |
| credits | reference | Credits | `#/credits` | CREDITS |

## Areas

| area | name / subtitle (menu list, MENU m225) | area-menu panel heading | source |
|---|---|---|---|
| hall | Lecture Hall: The Fundamentals | Lecture Series: Fundamentals of Electrosurgery | MENU richtext m225 line 1; panel bitmap m21 (frame 16 sprite 2) |
| lab | Biomed Lab: The Technology | BIOMED Lab: Technical Aspects of Electrosurgery | MENU richtext m225 line 2; panel bitmap m22 (frame 26 sprite 2) |
| or | Operating Room: The Clinical Practice | The OR: Clinical Aspects of Electrosurgery | MENU richtext m225 line 3; panel bitmap m20 (frame 38 sprite 2) |

There are no area-intro movies or videos: clicking a door on the main menu goes straight to the area menu inside MENU (frames 12-16, 22-26, 33-38).

## Modules

| module | current title | original title | source |
|---|---|---|---|
| hall.circuit | The Electrical Circuit | The Electric Circuit in Electrosurgery | MENU m50 (rollover m51), frame 16 sprite 17 -> lec1 |
| hall.heat | Heat Transfer | Heat Transfer in Circuits and Biological Systems | MENU m52 (rollover m53), frame 16 sprite 18 -> lec25 |
| hall.nerve | Electrosurgery and the Nervous System | Electrosurgery and the Human Nervous System | MENU m54 (rollover m55), frame 16 sprite 19 -> lec35 |
| lab.esu | The Electrosurgical Unit | Electrosurgical Unit | MENU m84 (rollover m85), frame 26 sprite 17 -> Bio1; BIO1 screen label "The Electrosurgical Unit (ESU)" |
| lab.dispersive | The Dispersive Electrode | The Dispersive Electrode | MENU m92 (rollover m93), frame 26 sprite 18 -> Bio27 |
| lab.safety | Equipment Safety Standards | Equipment Safety Standards | MENU m100 (rollover m101), frame 26 sprite 19 -> Bio41 |
| or.general | General Electrosurgery | General Electrosurgery | MENU m158 (rollover m159), frame 38 sprite 12 -> clin1 |
| or.safe | Safe Setup and the Patient Circuit | The Electrosurgical Environment | MENU m161 (rollover m162), frame 38 sprite 13 -> clin26 |
| or.lap | Laparoscopic Electrosurgery | Electrosurgical Applications | MENU m163 (rollover m164), frame 38 sprite 14 -> clin63 (sic) |
| or.specialty | Specialty Practice | Electrosurgical Applications In Urology | MENU m165 (rollover m166), frame 38 sprite 15 -> URO1 |
| or.plume | Surgical Plume | Electrosurgical Plume | MENU m167 (rollover m168), frame 38 sprite 16 -> plume |

## Course intro

| item key | kind | title (original) | movies (NEXT order) | videos | completion |
|---|---|---|---|---|---|
| course.intro | course-intro | Instructions for Use by the narrator Dr. A.C. Easty | AES1 AES1A AES2 INT1 INT2 INT3 INT4 INT5 INT6 INT7 INT8 INT9 INT10 | AES1.mp4 | none |

## Lecture Hall

| item key | kind | title (original) | movies (NEXT order) | videos | completion |
|---|---|---|---|---|---|
| hall.circuit.intro | module-intro | The Electric Circuit in Electrosurgery | LEC1 LEC2 LEC3 | - | gelecir: set 2 in LEC3 exitFrame ("next" frame); not part of gElecir2 sum (ohms+ana+preflow+eleccircuit=8), no menu indicator |
| hall.circuit.ohms | topic | Ohm's Law | LEC4 LEC5 LECB LEC7 (+ unreachable: LEC6) | - | gohms: 0->1 LEC4 startMovie; 1->2 LEC7 exitFrame (also LEC8 exitFrame); complete 2 |
| hall.circuit.analogy | topic | Analogy of the Electric Circuit | LEC8 LEC9 LEC10 LEC11 LEC12 | - | gana: 0->1 LEC8 startMovie; 1->2 LEC12 exitFrame; complete 2 |
| hall.circuit.flow | topic | Preferential Flow of Current | LEC13 LEC14 LEC15 LEC16 LEC17 LEC18 | - | gpreflow: 0->1 LEC13 startMovie; 1->2 LEC18 exitFrame; complete 2 |
| hall.circuit.esu | topic | The Electrosurgical Circuit | LEC19 LEC20 LEC21 LEC22 LEC23 LEC24 | - | geleccircuit: 0->1 LEC19 startMovie; 1->2 LEC24 exitFrame; complete 2 |
| hall.heat.intro | module-intro | Heat Transfer in Circuits and Biological Systems | LEC25 | - | gresisheat: 0->1 in LEC25 startMovie (the module intro starts the Resistance-and-Heat counter) |
| hall.heat.resistive | topic | Resistance and Heat | LEC26 LEC27 | - | gresisheat: 0->1 LEC25; 1->2 LEC26 startMovie; 2->3 LEC27 exitFrame; complete 3 |
| hall.heat.generation | topic | Heat Generation in Tissue | LEC28 LEC29 LEC30 LEC31 LEC32 | HALL1.mp4 | gheatgen: 0->1 LEC28; 1->2 LEC29 startMovie; 2->3 LEC32 exitFrame; complete 3 |
| hall.heat.bioheat | topic | The Bioheat Equation | LEC33 LEC34 | - | gbioheat: 0->1 LEC33; 1->2 LEC34; 2->3 LEC35 startMovie (next module); complete 3 |
| hall.nerve.intro | module-intro | Electrosurgery and the Human Nervous System | LEC35 LEC36 | HALL5.mp4 | ghuman: 0->1 LEC35, 1->2 LEC36 startMovie, 2->3 LEC36 exitFrame (complete 3, not in gHumanNerve sum and no menu indicator); LEC35 also sets gbioheat 2->3 |
| hall.nerve.frequency | topic | Current in Terms of Magnitude and Frequency | LEC37 LEC38 LEC39 LEC40 | - | gcurrentfre: 0->1 LEC37; 1->2 LEC40 exitFrame; complete 2 |
| hall.nerve.demos | topic | Demonstrations | LEC41 LEC42 | HALL2.mp4 | gdemos: 0->1 LEC41; 1->2 LEC42 exitFrame; complete 2 |
| hall.nerve.capacitance | topic | Capacitance | LEC43 LEC44 LEC45 LEC46 LEC47 LEC48 LEC49 LEC50 LEC51 LEC52 LEC53 LEC54 LEC55 LEC56 | HALL3.mp4, HALL4.mp4 | gcapat: 0->1 LEC43; 1->2 LEC56 startMovie; complete 2 |
| exam.hall | exam | The Fundamentals Exam | QUIZ (+ unreachable: CMA) | - | ghallexam = 1 in QUIZ (results frame); complete 1 |

## Biomed Lab

| item key | kind | title (original) | movies (NEXT order) | videos | completion |
|---|---|---|---|---|---|
| lab.esu.waveforms | topic | Waveforms | BIO1 BIO2 BIO3 BIO4 BIO5 BIO6 BIO7 BIO8 BIO9 BIO9B | BIO1.mp4, BIO2.mp4, BIO3.mp4, BIO4.mp4, BIO5.mp4, BIO6.mp4, BIO7.mp4, BIO8.mp4, BIO9.mp4 | gwaves: 0->1 BIO1; 1->2 BIO9 and BIO9B exitFrame; complete 2 |
| lab.esu.variables | topic | Variables Affecting Output | BIO10 BIO11 BIO12 BIO13 BIO14 BIO14B BIO14C | BIO13.mp4, BIO14.mp4, BIO14B.mp4, BIO14C.mp4 | gvaraffect: 0->1 BIO10; 1->2 BIO14, BIO14B, BIO14C exitFrame; complete 2 |
| lab.esu.cv | topic | Conventional vs. Constant-Voltage Generators | BIO15 BIO16 BIO17 BIO18 BIO19 BIO20 BIO21 BIO22 BIO23 BIO24 BIO25 BIO26 | BIO15.mp4, BIO22.mp4, BIO25.mp4, BIO26.mp4 | gconvention: 0->1 BIO15; 1->2 BIO26 exitFrame; complete 2 |
| lab.dispersive.design | topic | Basic Design and Features | BIO27 BIO28 BIO29 BIO30 BIO31 BIO32 | BIO27.mp4, BIO28.mp4, BIO29.mp4, BIO30.mp4, BIO31.mp4 | gbasic: 0->1 BIO27; 1->2 BIO32 (invisible 2-frame stub); complete 2 |
| lab.dispersive.cqm | topic | Contact Integrity Monitors | BIO33 BIO34 BIO35 | BIO34.mp4, BIO35.mp4 | gbiocontact: 0->1 BIO33 (invisible stub); 1->2 BIO35 exitFrame; complete 2 |
| lab.dispersive.other | topic | Other Safety Monitors | BIO36 BIO38 BIO39 BIO40 (+ unreachable: BIO37) | BIO36.mp4, BIO38.mp4, BIO39.mp4 | gother: 0->1 BIO36 startMovie; 1->2 BIO36/BIO38/BIO39 exitFrame, BIO40 "next" frame, BIO41 startMovie; complete 2 |
| lab.safety.standards | topic | Equipment Safety Standards | BIO41 BIO42 BIO43 BIO44 BIO45 BIO46 BIO47 | - | gsafety: 0->1 BIO41; 1->2 BIO47 exitFrame; complete 2 (gsafety counted directly in section2) |
| lab.model | interactive | The Interactive Electrosurgical Unit | BIOMED | - | ginteractive = 1 set when leaving via NEXT (script m11, then -> quiz2); complete 1 |
| exam.lab | exam | The Technical Exam | QUIZ2 | - | gLabExam = 1; complete 1 |

## Operating Room

| item key | kind | title (original) | movies (NEXT order) | videos | completion |
|---|---|---|---|---|---|
| or.general.cutting | topic | Cutting | CLIN1 CLIN2 CLIN3 CLIN4 CLIN5 CLIN6 | OR1.mp4, OR2.mp4, OR3.mp4 | gcutting: 0->1 CLIN2 startMovie; 1->2 CLIN3; 2->3 CLIN4 exitFrame; complete 3 (PLUME3 also runs the CLIN2 startMovie copy: 0->1) |
| or.general.desfulg | topic | Desiccation and Fulguration | CLIN7 CLIN8 CLIN9 CLIN10 CLIN11 CLIN12 CLIN13 | OR4.mp4, OR5.mp4, OR6.mp4 | gdesandfulg: 0->1 CLIN7; 1->2 CLIN13 exitFrame; complete 2 |
| or.general.monopolar | topic | Monopolar Electrode Types | CLIN14 CLIN15 CLIN16 | - | gmonopolar: 0->1 CLIN14; 1->2 CLIN16 exitFrame; complete 2 |
| or.general.bipolar | topic | Bipolar Electrosurgery | CLIN17 CLIN18 CLIN19 CLIN20 CLIN21 CLIN22 CLIN23 CLIN24 CLIN25 | OR7.mp4, OR8.mp4, OR9.mp4, OR10.mp4 | gbiopolar: 0->1 CLIN17; 1->2 CLIN23; 2->3 CLIN24; 3->4 CLIN25 exitFrame; complete 4 |
| or.safe.preset | topic | Preparation and Setup | CLIN26 CLIN27 CLIN28 CLIN29 CLIN30 CLIN31 | OR11.mp4, OR12.mp4 | gpreset: 0->1 CLIN26; 1->2 CLIN27; 2->3 CLIN28; 3->4 CLIN31; complete 4 |
| or.safe.dispersive | topic | The Dispersive Electrode | CLIN32 CLIN33 CLIN34 CLIN35 CLIN36 CLIN37 CLIN38 CLIN39 CLIN40 CLIN41 CLIN42 CLIN43 CLIN44 CLIN45 | OR22.mp4, OR13.mp4, OR14.mp4 | gdispersive: 0->1 CLIN32; 1->2 CLIN33; 2->3 CLIN34; 3->4 CLIN35; 4->5 CLIN45; complete 5 |
| or.safe.contact | topic | Contact Quality Monitors | CLIN46 CLIN47 CLIN47A CLIN48 | OR15.mp4, OR27.mp4 | gcontactquality: 0->1 CLIN46; 1->2 CLIN48 exitFrame; complete 2 |
| or.safe.burns | topic | Alternate Ground Site Burns | CLIN49 CLIN50 CLIN51 CLIN52 | - | gburns: 0->1 CLIN49; 1->2 CLIN52 exitFrame; complete 2 |
| or.safe.devices | topic | Interference with Other Devices | CLIN53 CLIN54 CLIN55 CLIN56 CLIN57 CLIN58 CLIN59 CLIN60 CLIN61 CLIN62 CLIN63 (+ unreachable: INTER) | OR23.mp4, OR20.mp4, OR24.mp4, OR21.mp4 | gdevices: 0->1 CLIN53; 1->2 CLIN54; 2->3 CLIN55; 3->4 CLIN56; 4->5 CLIN57; 5->6 CLIN62 exitFrame and CLIN63; complete 6 |
| or.lap.intro | topic | Electrosurgical Applications in Laparoscopy | CLIN64 CLIN65 CLIN66 | OR16.mp4 | gelectro: 0->1 CLIN64; 1->2 CLIN65 exitFrame; complete 2 in ORnavagation/gElecap (ORUserStatsScript tests line 14 = 1, inconsistent but harmless) |
| or.lap.unique | topic | Uniqueness | CLIN67 | OR17.mp4 | gunique: 0->1 CLIN67 startMovie; 1->2 CLIN67 exitFrame; complete 2 |
| or.lap.insulation | topic | Insulation Failure | CLIN68 CLIN69 CLIN70 CLIN71 CLIN72 CLIN73 CLIN74 CLIN75 CLIN76 CLIN77 CLIN78 CLIN79 CLIN80 | OR18.mp4, OR19.mp4 | gfailure: 0->1 CLIN68; ->2 CLIN69; ->3 CLIN70; ->4 CLIN71; ->5 CLIN72; ->6 CLIN73; 6->7 CLIN80 exitFrame; complete 7 |
| or.lap.direct | topic | Direct Coupling | CLIN81 CLIN83 CLIN84 CLIN85 CLIN86 (+ unreachable: CLIN82) | - | gdirect: 0->1 CLIN81; 1->2 CLIN83; 2->3 CLIN86 exitFrame; complete 3 |
| or.lap.capacitive | topic | Capacitive Coupling | CLIN87 CLIN88 CLIN89 CLIN90 CLIN90B CLIN92 CLIN91B CLIN91 CLIN92B CLIN93 CLIN96 CLIN97 CLIN98 CLIN99 CLIN100 (+ unreachable: CLIN94, CLIN95) | CLIN90B.mp4, CLIN91B.mp4, CLIN92B.mp4 | gcapacitive: 0->1 CLIN87; ->2 CLIN88; ->3 CLIN89; ->4 CLIN90; ->5 CLIN91; 5->6 CLIN99 exitFrame; complete 6 |
| or.specialty.urology | topic | Electrosurgical Applications In Urology | URO1 URO2 URO3 URO4 URO5 URO6 URO7 URO8 URO9 URO10 URO11 URO12 URO13 | URO1.mp4, URO2.mp4, URO3.mp4, URO4.mp4, URO5.mp4 | gUrology: 0->1 URO1 (and most URO movies); 1->2 URO13 exitFrame; complete 2 |
| or.plume.hazards | topic | Electrosurgical Plume | PLUME PLUME2 PLUME3 PLUME4 PLUME5 | OR25.mp4, OR26.mp4 | gPlume: 0->1 PLUME/PLUME2/PLUME4; 1->2 PLUME5 exitFrame; complete 2 |
| exam.or | exam | The Clinical Aspects Exam | QUIZ3 | - | gORExam = 1; complete 1 |

## Exams and reference: facts confirmed by their authors

- **Lecture Hall exam** (QUIZ): 21-question pool, 10 drawn per sitting, pass 70%.
- **Biomed Lab exam** (QUIZ2): 13-question pool (frame labels Q1-Q13), 10 drawn, pass 70%. Two further complete questions in the cast and score (frames 48 and 73: capacitive dispersive electrodes; prostate vs hepatic impedance) carry no frame label, so `random(13)` never reached them in 1998: kept in `content/quizzes/lab.js` as `unreachable`, not in the pool.
- **Operating Room exam** (QUIZ3): 13-question pool, 10 drawn, pass 70%.
- **Glossary E1** (Electrosurgery): its 1998 "More on topic" button jumps to movie `el13`, which does not exist on the disc (broken in 1998); `content/glossary.js` records it as `more.exists = false` and the glossary screen shows no link for it.
- **Glossary definitions**: one copy, `content/glossary.js` (lessons, cases and the glossary screen read it); the agreed minimal edits (spelling typos only, plus encoding) are its `FIXES` list.

## Glossary, bibliography, credits

| item key | kind | title (original) | movies (NEXT order) | videos | completion |
|---|---|---|---|---|---|
| glossary | glossary | Aspects of Electrosurgery --- Glossary of Terms | TERMS | - | none |
| bibliography | bibliography | Aspects of Electrosurgery Bibliography | BIB1 | - | none |
| credits | credits | Credits (video) | CREDITS | CREDITS.mp4 | none |

### Notes per item

- **course.intro**: INTRO (logo) auto-plays into AES1 (AES1.mov, Dr Anthony C. Easty title) -> AES1A (Skip -> AES3 install, Continue -> AES2). AES2 plays narration vo-i1b/vo-i1c then exitFrame -> INT1. INT1..INT10 chained by Continue; every INT has Skip -> AES3; INT10 Continue -> AES3. INT1 Navigation instructions, INT2 Menu Screen, INT3 Navigating through "Aspects of Electrosurgery" (MAIN/arrows, underlined glossary terms, video controls) ... narrated vo-i2..vo-i12. AES1A is a branch point (Skip/Continue), no narration.
- **hall.circuit.intro**: Menu module header -> LEC1. LEC1 plays narration and auto-advances (frame 50 -> LEC2). LEC2 next -> LEC3; LEC3 next (frame 16 script 29) -> LEC4 (Ohm topic entry). LEC1 narrated build-up of the 3 circuit components; LEC2 interaction "Click the switch to close the circuit and to continue"; LEC3 "All three of these elements are required for a complete electrical circuit."
- **hall.circuit.ohms**: LEC4 (title + I=V/R narration) frame 12 "go next" -> auto-jumps to LEC5 (that is why edges.json shows LEC3->LEC5 and no in-edge to LEC4). LEC5 next -> LECB frame 28 ("resistance"); LECB next -> LEC7; LEC7 next -> LEC8. Back: LEC7 last -> LECB@27, LECB last -> LEC5, LEC5 last -> LEC4@4. LEC5 = voltage slider + ammeter ("Adjust the voltage and observe its effect on the amount of current"); LECB = resistance slider (labels adjust/adjust2/low/med/high); LEC7 question "Can you think of another physical system similar to this one?". LEC6 is an orphan older combined voltage+resistance version (see ambiguous).
- **hall.circuit.analogy**: Linear NEXT chain LEC8->LEC9->LEC10->LEC11->LEC12->LEC13. LEC8 "The Cardiovascular Circulation" diagram with hotspots (heart / major vessels / minor vessels). LEC8 also sets gohms=2 on exit.
- **hall.circuit.flow**: Linear chain LEC13..LEC18 -> LEC19 (LEC15 last skips back to LEC13). LEC13 "Vascular branching"; LEC14-18 branching-current animation steps.
- **hall.circuit.esu**: Linear chain LEC19..LEC24 -> LEC25. LEC20 question/hotspot "Where is the voltage control on an electrosurgical unit?"; LEC21-23 "The Power Setting"; LEC24 "Increasing the Power setting on an ESU will increase the Voltage output".
- **hall.heat.intro**: Menu module header -> LEC25; LEC25 next -> LEC26. Because LEC25 performs gresisheat 0->1 and LEC26 only does 1->2, a learner entering "Resistance and Heat" directly from the menu (LEC26) never completes that topic in 1998 logic.
- **hall.heat.resistive**: LEC26 next -> LEC27 -> LEC28. LEC26 "The heat equation for a resistive element: Heat energy ~ I^2Rt/a  Choose a parameter for a definition" (clickable equation terms).
- **hall.heat.generation**: Linear chain LEC28..LEC32 -> LEC33. LEC28 screen heading "Resistive heating in Electrosurgery"; LEC29 plays HALL1 video.
- **hall.heat.bioheat**: LEC33 -> LEC34 -> LEC35. Completion (3) only happens on entering LEC35 (the nervous-system module intro). LEC33 equation with clickable terms; LEC34 thermometer with power/time/area sliders and temperature-effect captions.
- **hall.nerve.intro**: Menu module header -> LEC35 -> LEC36 -> LEC37. LEC36 (592 frames, HALL5 video): "Point to graph to view current effects at different levels" (hover graph of 60 Hz current effects, ref. Webster).
- **hall.nerve.frequency**: Linear chain LEC37..LEC40 -> LEC41. LEC38 question "What is different about the current in electrosurgery?"; LEC39 interactive sine wave (magnitude/frequency buttons); LEC40 frequency slider on the body (d'Arsonval 1891).
- **hall.nerve.demos**: LEC41 -> LEC42 -> LEC43. LEC41 screen heading is "Operating Frequency of Electrosurgery" (which the current catalog used as the title); menu label is "Demonstrations". LEC42 plays HALL2 demo video.
- **hall.nerve.capacitance**: Linear chain LEC43..LEC56; LEC49 next -> LEC50; LEC50/51/52 (401 frames each) show the next arrow only after the animation (idle handler jumps to frame 190), which is why the crawl recorded no NEXT edge from LEC50; LEC50 next label -> LEC51. LEC56 next -> QUIZ (exam). LEC50-52 V/f sliders "The effect of frequency on Impedance" + question "What effect does frequency have on capacitive currents?"; LEC54 HALL3 video; LEC56 HALL4 video + question "Can the glove protect you from capacitive currents?".
- **exam.hall**: Reached from menu and from LEC56 NEXT. Returns to MENU frame 105. 10 multiple-choice questions ("There will be 10 multiple choice Questions asked"), random order (gnumberlist/gduplicate), results + "amc" (CME) frames. CMA movie bucketed here but unreachable (see ambiguous).
- **lab.esu.waveforms**: Module header "Electrosurgical Unit" (switchtextLab -> Bio1) and topic both enter BIO1: no separate module intro. Linear chain BIO1..BIO9 -> BIO9B -> BIO10. Mostly video movies (BIO1..BIO9 each play a BIOn video); BIO9B narrated.
- **lab.esu.variables**: BIO10..BIO13 -> BIO14 -> BIO14B -> BIO14C -> BIO15. BIO10 lists 5 variables (impedances, tissue density, fluid medium, active electrode size, technique).
- **lab.esu.cv**: Linear chain BIO15..BIO26 -> BIO27. BIO16 question "What happens to the voltage and current output levels during electrosurgery?" (P=VI=I^2R=V^2/R); BIO20/BIO21 question "Can you think of a problem with this arrangement?" with animated bar chart.
- **lab.dispersive.design**: Module header "The Dispersive Electrode" and topic both enter BIO27. BIO31 next -> BIO32@"next" (2-frame stub: sets gbasic=2) -> BIO33@"next" -> BIO34. Crawl therefore shows BIO31 -> BIO34. BIO32 has no visible content (stub). BIO31 "Characteristics of the Resistive Dispersive Electrode".
- **lab.dispersive.cqm**: BIO33 is a 2-frame stub reached only from BIO32 on the NEXT chain; it sets gbiocontact=1 and jumps to BIO34. The menu enters BIO34 directly, so when entered from the menu gbiocontact stays 0 and the topic can never complete (1998 bug). Author content = BIO34 (video) + BIO35 (video). BIO33 has no visible content.
- **lab.dispersive.other**: BIO36 next -> BIO38 (BIO37 skipped); BIO38 -> BIO39; BIO39 next -> BIO40@"next" (frame script sets gother=2 and jumps to BIO41), so BIO40 content is never shown. Crawl: BIO39 -> BIO41. BIO36/BIO38 "Dispersive Electrode Orientation Monitor" (videos BIO36, BIO38); BIO39 "Return Fault Monitor" (video). BIO37 (audio-only orientation-monitor draft, sound "deom2") and BIO40 (audio-only return-fault draft, sound "rfm2") are superseded non-video versions; BIO40 only acts as a pass-through.
- **lab.safety.standards**: Linear chain BIO41..BIO47 -> BIOMED. BIO42-46 IEC symbol pages (e.g. BIO45 "Body Floating ... BF symbol").
- **lab.model**: Reached from menu and from BIO47 NEXT; NEXT -> QUIZ2, back -> BIO47. "This interactive model of a conventional ESU allows you to observe the characteristics of the unit's waveforms. To begin, press the power buttons for the scope and the electrosurgical unit." cut/blend/coag buttons, power control, scope; sounds cut/coag/intESU.
- **exam.lab**: Menu and BIOMED NEXT. Returns to MENU frame 115. 10 multiple-choice questions.
- **or.general.cutting**: Module header "General Electrosurgery" (switchtextOR -> clin1) and topic both enter CLIN1; CLIN1 shows the module title text "General Electrosurgery". Linear chain CLIN1..CLIN6 -> CLIN7. CLIN2/3/5 videos OR1/OR2/OR3.
- **or.general.desfulg**: Linear chain CLIN7..CLIN13 -> CLIN14. Videos OR4 (CLIN7), OR5 (CLIN9), OR6 (CLIN12).
- **or.general.monopolar**: CLIN14 -> CLIN15 -> CLIN16 -> CLIN17. Content is about electrode size/shape and the monopolar mode (CLIN16 "This is called monopolar electrosurgery").
- **or.general.bipolar**: Linear chain CLIN17..CLIN25 -> CLIN26. Videos OR7 (CLIN18), OR8 (CLIN20), OR9 (CLIN22), OR10 (CLIN23). CLIN21 has no narration (silent step).
- **or.safe.preset**: Module header "The Electrosurgical Environment" (switchtextOR -> clin26) and topic both enter CLIN26. Linear chain CLIN26..CLIN31 -> CLIN32. Videos OR11 (CLIN27), OR12 (CLIN30).
- **or.safe.dispersive**: Linear chain CLIN32..CLIN45 -> CLIN46. Videos OR22 (CLIN41), OR13 (CLIN43), OR14 (CLIN44).
- **or.safe.contact**: CLIN46 -> CLIN47 -> CLIN47A -> CLIN48 -> CLIN49 (CLIN48 last skips back to CLIN47). CLIN47 hotspot interaction "Click on the electrode to continue" (dislodged return electrode, several narrated steps 10-2..10-4). Videos OR15 (CLIN46), OR27 (CLIN48).
- **or.safe.burns**: Linear chain CLIN49..CLIN52 -> CLIN53. CLIN51 has no MENU button (only back/next).
- **or.safe.devices**: Linear chain CLIN53..CLIN63 -> CLIN64. CLIN63 = "Safety Recommendations for Electrosurgery with Pacemakers" (items 1-7, sounds t1..t4) and is the last screen of this topic. Scope is wider than pacemakers: CLIN53 opens with interference with other monitoring equipment. Videos OR23 (CLIN54), OR20 (CLIN58), OR24 (CLIN60), OR21 (CLIN62). INTER (dead prototype that also sets gdevices) bucketed here.
- **or.lap.intro**: CLIN64 (OR16 video) -> CLIN65 ("Electrosurgical Instruments") -> CLIN66 -> CLIN67. NOTE: the MENU module header "Electrosurgical Applications" (switchtextOR sprite 14) jumps to clin63, the last pacemaker screen; recommended module entry is CLIN64. This is a topic (own indicator "elec", counted in gElecap), not a module intro.
- **or.lap.unique**: Single movie (OR17 video) -> CLIN68.
- **or.lap.insulation**: Linear chain CLIN68..CLIN80 -> CLIN81. Zones 1-4 of the laparoscopic instrument; videos OR18 (CLIN74), OR19 (CLIN80).
- **or.lap.direct**: CLIN81 next (script m32) -> clin83 directly; CLIN83 last -> CLIN81. CLIN82 ("buzzing the hemostat", narration lap14, 29 s) has next->CLIN83/last->CLIN81 but nothing links to it except a dormant glossary frame (TERMS frame 48, script m26, unreachable). CLIN82 is real content cut out of the chain; see ambiguous.
- **or.lap.capacitive**: Non-numeric order verified in Lingo: CLIN90 -> CLIN90B (video) -> CLIN92 -> CLIN91B (video) -> CLIN91 -> CLIN92B (video) -> CLIN93; CLIN93 next -> CLIN96 (CLIN94/95 skipped); CLIN99 next -> CLIN100, a 7-frame invisible bridge whose frame 1 jumps to URO1 (frame 5 jumps back to CLIN99 for URO1's back button). CLIN94/CLIN95 (hybrid cannula: plastic cannula + metallic anchor / metal cannula + plastic anchor) only link to each other and to CLIN93/CLIN96; unreachable. CLIN97 bipolar in laparoscopy.
- **or.specialty.urology**: Linear chain URO1..URO13 -> PLUME. Entered from menu (URO1) or from CLIN99 via CLIN100. Videos URO1 (URO1), URO2 (URO3), URO3 (URO4), URO4 (URO5), URO5 (URO9). URO2 "underwater electrosurgery ... maximum power outputs in the range of 300W"; URO13 obturator nerve stimulation.
- **or.plume.hazards**: URO13 next -> PLUME -> PLUME2 -> PLUME3 (OR25 video) -> PLUME4 -> PLUME5 (OR26 video) -> QUIZ3. PLUME3 is a copy of the CLIN2 video template and its startMovie still sets gcutting 0->1 (copy-paste bug: watching plume video marks "Cutting" as started). PLUME shows labelled smoke constituents (benzene, toluene, virions, mutagenic matter...).
- **exam.or**: Menu and PLUME5 NEXT. Returns to MENU frame 125. 10 multiple-choice questions.
- **glossary**: Reached from underlined terms in lessons (texthighlight sets gGlossaryframe/gReturnMovie, label "terms" -> TERMS); "Return" goes to gReturnMovie at "termsback"; "More on topic" jumps to the lesson movie (TERMS returnmovie2: BIO1..3, CLIN1.., LEC2.., etc). Many lessons store a wrong gReturnMovie (copy-paste: e.g. LEC7 -> lec6, LEC12..LEC32 -> lec1/lec22, CLIN68..99 -> clin66), so in 1998 the Return button often lands in a different movie. Rebuild should return to the calling screen.
- **bibliography**: QUIT "Quit CD" -> BIB1; Continue -> CREDITS.
- **credits**: BIB1 -> CREDITS (plays CREDITS video) -> quit. CREDITS also contains an unused exitFrame -> Aes2 and leftover "Welcome / Instructions for Use" text members copied from AES2.

## Title corrections

| item | current | original | source |
|---|---|---|---|
| hall.circuit (module) | The Electrical Circuit | The Electric Circuit in Electrosurgery | MENU m50 (rollover m51), frame 16 sprite 17 -> lec1 |
| hall.heat (module) | Heat Transfer | Heat Transfer in Circuits and Biological Systems | MENU m52 (rollover m53), frame 16 sprite 18 -> lec25 |
| hall.nerve (module) | Electrosurgery and the Nervous System | Electrosurgery and the Human Nervous System | MENU m54 (rollover m55), frame 16 sprite 19 -> lec35 |
| lab.esu (module) | The Electrosurgical Unit | Electrosurgical Unit | MENU m84 (rollover m85), frame 26 sprite 17 -> Bio1; BIO1 screen label "The Electrosurgical Unit (ESU)" |
| or.safe (module) | Safe Setup and the Patient Circuit | The Electrosurgical Environment | MENU m161 (rollover m162), frame 38 sprite 13 -> clin26 |
| or.lap (module) | Laparoscopic Electrosurgery | Electrosurgical Applications | MENU m163 (rollover m164), frame 38 sprite 14 -> clin63 (sic) |
| or.specialty (module) | Specialty Practice | Electrosurgical Applications In Urology | MENU m165 (rollover m166), frame 38 sprite 15 -> URO1 |
| or.plume (module) | Surgical Plume | Electrosurgical Plume | MENU m167 (rollover m168), frame 38 sprite 16 -> plume |
| hall.circuit.analogy | The circulatory analogy | Analogy of the Electric Circuit | MENU m31 (rollover m32), frame 16 sprite 28 -> lec8 |
| hall.circuit.flow | Pressure, flow and branching | Preferential Flow of Current | MENU m33 (rollover m34), frame 16 sprite 29 -> lec13 |
| hall.heat.resistive | Resistive heating | Resistance and Heat | MENU m37 (rollover m38), frame 16 sprite 34 -> lec26 |
| hall.heat.generation | Heat generation in electrosurgery | Heat Generation in Tissue | MENU m39 (rollover m40), frame 16 sprite 35 -> lec28 |
| hall.nerve.frequency | Current and frequency | Current in Terms of Magnitude and Frequency | MENU m43 (rollover m44), frame 16 sprite 40 -> lec37 |
| hall.nerve.demos | Operating frequency of electrosurgery | Demonstrations | MENU m45 (rollover m46), frame 16 sprite 41 -> lec41 |
| hall.nerve.capacitance | Circuit elements and capacitance | Capacitance | MENU m47 (rollover m48), frame 16 sprite 42 -> lec43 |
| exam.hall | Lecture Hall exam | The Fundamentals Exam | MENU m56 (rollover m57), frame 16 sprite 20 (switchtextHall -> quiz) |
| lab.esu.waveforms | ESU waveforms | Waveforms | MENU m86 (rollover m87), frame 26 sprite 27 (biohighlight -> Bio1); BIO1 notebook heading "ESU WAVEFORMS in conventional electrosurgery" |
| lab.dispersive.cqm | Contact integrity monitoring | Contact Integrity Monitors | MENU m96 (rollover m97), frame 26 sprite 35 -> Bio34; BIO34 notebook heading "Safety Monitors" |
| lab.dispersive.other | Orientation and other monitors | Other Safety Monitors | MENU m98 (rollover m99), frame 26 sprite 36 -> Bio36 |
| lab.safety.standards | IEC and CSA safety standards | Equipment Safety Standards | MENU m100 (rollover m101), frame 26 sprite 19 (switchtextLab -> Bio41); module has no sub-topics; BIO41 heading "Equipment Safety Standards" |
| lab.model | Interactive ESU model | The Interactive Electrosurgical Unit | MENU m102 (rollover m103), frame 26 sprite 20 (switchtextLab -> Biomed) |
| exam.lab | Biomed Lab exam | The Technical Exam | MENU m104 (rollover m105), frame 26 sprite 21 (switchtextLab -> quiz2) |
| or.general.cutting | Electrosurgical cutting | Cutting | MENU m130 (rollover m131), frame 38 sprite 22 (ORhighlight -> clin1) |
| or.general.monopolar | Monopolar electrosurgery | Monopolar Electrode Types | MENU m134 (rollover m135), frame 38 sprite 24 -> clin14 |
| or.safe.preset | Before activation: presets and checks | Preparation and Setup | MENU m138 (rollover m139), frame 38 sprite 31 -> clin26 |
| or.safe.contact | Contact quality | Contact Quality Monitors | MENU m142 (rollover m143), frame 38 sprite 33 -> clin46 |
| or.safe.burns | Alternate-site burns | Alternate Ground Site Burns | MENU m144 (rollover m145), frame 38 sprite 34 -> clin49 |
| or.safe.devices | Pacemakers and implanted devices | Interference with Other Devices | MENU m146 (rollover m147), frame 38 sprite 35 -> clin53 |
| or.lap.intro | Electrosurgery in minimal access surgery | Electrosurgical Applications in Laparoscopy | MENU m148 (rollover m149), frame 38 sprite 41 (ORhighlight -> clin64) |
| or.lap.unique | Unique hazards | Uniqueness | MENU m150 (rollover m151), frame 38 sprite 42 -> clin67 |
| or.specialty.urology | Urology | Electrosurgical Applications In Urology | MENU m165 (rollover m166), frame 38 sprite 15 (switchtextOR -> URO1); indicator member "Urology" sprite 9 |
| or.plume.hazards | What is in the smoke | Electrosurgical Plume | MENU m167 (rollover m168), frame 38 sprite 16 (switchtextOR -> plume); indicator "plume" sprite 10; module has no sub-topics |
| exam.or | Operating Room exam | The Clinical Aspects Exam | MENU m169 (rollover m170), frame 38 sprite 17 (switchtextOR -> quiz3) |

Area names and subtitles in the catalog already match the original menu list. Topics whose current title already matches: Ohm's law, Bipolar electrosurgery, The dispersive electrode (OR), Insulation failure, Direct coupling, Capacitive coupling, The bioheat equation, The electrosurgical circuit.

## All movies

| movie | bucket | note |
|---|---|---|
| AES1 | course.intro |  |
| AES2 | course.intro | narration then auto -> INT1 |
| AES3 | shell:install | setup: scans C: drive, creates Aes folder/user file (Install / Quit); -> PASSWORD |
| AES1A | course.intro |  |
| BIB1 | bibliography |  |
| BIO1 | lab.esu.waveforms |  |
| BIO2 | lab.esu.waveforms |  |
| BIO3 | lab.esu.waveforms |  |
| BIO4 | lab.esu.waveforms |  |
| BIO5 | lab.esu.waveforms |  |
| BIO6 | lab.esu.waveforms |  |
| BIO7 | lab.esu.waveforms |  |
| BIO8 | lab.esu.waveforms |  |
| BIO9 | lab.esu.waveforms |  |
| BIO10 | lab.esu.variables |  |
| BIO11 | lab.esu.variables |  |
| BIO12 | lab.esu.variables |  |
| BIO13 | lab.esu.variables |  |
| BIO14 | lab.esu.variables |  |
| BIO15 | lab.esu.cv |  |
| BIO16 | lab.esu.cv |  |
| BIO17 | lab.esu.cv |  |
| BIO18 | lab.esu.cv |  |
| BIO19 | lab.esu.cv |  |
| BIO20 | lab.esu.cv |  |
| BIO21 | lab.esu.cv |  |
| BIO22 | lab.esu.cv |  |
| BIO23 | lab.esu.cv |  |
| BIO24 | lab.esu.cv |  |
| BIO25 | lab.esu.cv |  |
| BIO26 | lab.esu.cv |  |
| BIO27 | lab.dispersive.design |  |
| BIO28 | lab.dispersive.design |  |
| BIO29 | lab.dispersive.design |  |
| BIO30 | lab.dispersive.design |  |
| BIO31 | lab.dispersive.design |  |
| BIO32 | lab.dispersive.design | invisible 2-frame flag stub (gbasic=2) |
| BIO33 | lab.dispersive.cqm | invisible 2-frame flag stub (gbiocontact=1) |
| BIO34 | lab.dispersive.cqm |  |
| BIO35 | lab.dispersive.cqm |  |
| BIO36 | lab.dispersive.other |  |
| BIO37 | lab.dispersive.other | orphan: audio-only draft of the orientation monitor (BIO36/38 video versions used); no inbound link |
| BIO38 | lab.dispersive.other |  |
| BIO39 | lab.dispersive.other |  |
| BIO40 | lab.dispersive.other | pass-through only (entered at its "next" frame -> BIO41); its own screens are an unused audio-only return-fault draft |
| BIO41 | lab.safety.standards |  |
| BIO42 | lab.safety.standards |  |
| BIO43 | lab.safety.standards |  |
| BIO44 | lab.safety.standards |  |
| BIO45 | lab.safety.standards |  |
| BIO46 | lab.safety.standards |  |
| BIO47 | lab.safety.standards |  |
| BIO9B | lab.esu.waveforms |  |
| BIO14B | lab.esu.variables |  |
| BIO14C | lab.esu.variables |  |
| BIOMED | lab.model |  |
| CCN | shell:course-completion-code | "Validate course completion code" (hidden, INTRO "!" key) |
| CLIN1 | or.general.cutting |  |
| CLIN2 | or.general.cutting |  |
| CLIN3 | or.general.cutting |  |
| CLIN4 | or.general.cutting |  |
| CLIN5 | or.general.cutting |  |
| CLIN6 | or.general.cutting |  |
| CLIN7 | or.general.desfulg |  |
| CLIN8 | or.general.desfulg |  |
| CLIN9 | or.general.desfulg |  |
| CLIN10 | or.general.desfulg |  |
| CLIN11 | or.general.desfulg |  |
| CLIN12 | or.general.desfulg |  |
| CLIN13 | or.general.desfulg |  |
| CLIN14 | or.general.monopolar |  |
| CLIN15 | or.general.monopolar |  |
| CLIN16 | or.general.monopolar |  |
| CLIN17 | or.general.bipolar |  |
| CLIN18 | or.general.bipolar |  |
| CLIN19 | or.general.bipolar |  |
| CLIN20 | or.general.bipolar |  |
| CLIN21 | or.general.bipolar |  |
| CLIN22 | or.general.bipolar |  |
| CLIN23 | or.general.bipolar |  |
| CLIN24 | or.general.bipolar |  |
| CLIN25 | or.general.bipolar |  |
| CLIN26 | or.safe.preset |  |
| CLIN27 | or.safe.preset |  |
| CLIN28 | or.safe.preset |  |
| CLIN29 | or.safe.preset |  |
| CLIN30 | or.safe.preset |  |
| CLIN31 | or.safe.preset |  |
| CLIN32 | or.safe.dispersive |  |
| CLIN33 | or.safe.dispersive |  |
| CLIN34 | or.safe.dispersive |  |
| CLIN35 | or.safe.dispersive |  |
| CLIN36 | or.safe.dispersive |  |
| CLIN37 | or.safe.dispersive |  |
| CLIN38 | or.safe.dispersive |  |
| CLIN39 | or.safe.dispersive |  |
| CLIN40 | or.safe.dispersive |  |
| CLIN41 | or.safe.dispersive |  |
| CLIN42 | or.safe.dispersive |  |
| CLIN43 | or.safe.dispersive |  |
| CLIN44 | or.safe.dispersive |  |
| CLIN45 | or.safe.dispersive |  |
| CLIN46 | or.safe.contact |  |
| CLIN47 | or.safe.contact |  |
| CLIN48 | or.safe.contact |  |
| CLIN49 | or.safe.burns |  |
| CLIN50 | or.safe.burns |  |
| CLIN51 | or.safe.burns |  |
| CLIN52 | or.safe.burns |  |
| CLIN53 | or.safe.devices |  |
| CLIN54 | or.safe.devices |  |
| CLIN55 | or.safe.devices |  |
| CLIN56 | or.safe.devices |  |
| CLIN57 | or.safe.devices |  |
| CLIN58 | or.safe.devices |  |
| CLIN59 | or.safe.devices |  |
| CLIN60 | or.safe.devices |  |
| CLIN61 | or.safe.devices |  |
| CLIN62 | or.safe.devices |  |
| CLIN63 | or.safe.devices | MENU module header "Electrosurgical Applications" wrongly enters here |
| CLIN64 | or.lap.intro |  |
| CLIN65 | or.lap.intro |  |
| CLIN66 | or.lap.intro |  |
| CLIN67 | or.lap.unique |  |
| CLIN68 | or.lap.insulation |  |
| CLIN69 | or.lap.insulation |  |
| CLIN70 | or.lap.insulation |  |
| CLIN71 | or.lap.insulation |  |
| CLIN72 | or.lap.insulation |  |
| CLIN73 | or.lap.insulation |  |
| CLIN74 | or.lap.insulation |  |
| CLIN75 | or.lap.insulation |  |
| CLIN76 | or.lap.insulation |  |
| CLIN77 | or.lap.insulation |  |
| CLIN78 | or.lap.insulation |  |
| CLIN79 | or.lap.insulation |  |
| CLIN80 | or.lap.insulation |  |
| CLIN81 | or.lap.direct |  |
| CLIN82 | or.lap.direct | orphan: "buzzing the hemostat" screen; skipped by CLIN81 next; only a dormant glossary frame points to it |
| CLIN83 | or.lap.direct |  |
| CLIN84 | or.lap.direct |  |
| CLIN85 | or.lap.direct |  |
| CLIN86 | or.lap.direct |  |
| CLIN87 | or.lap.capacitive |  |
| CLIN88 | or.lap.capacitive |  |
| CLIN89 | or.lap.capacitive |  |
| CLIN90 | or.lap.capacitive |  |
| CLIN91 | or.lap.capacitive |  |
| CLIN92 | or.lap.capacitive |  |
| CLIN93 | or.lap.capacitive |  |
| CLIN94 | or.lap.capacitive | orphan pair with CLIN95 (hybrid cannula scenarios); CLIN93 next skips to CLIN96 |
| CLIN95 | or.lap.capacitive | orphan pair with CLIN94 |
| CLIN96 | or.lap.capacitive |  |
| CLIN97 | or.lap.capacitive |  |
| CLIN98 | or.lap.capacitive |  |
| CLIN99 | or.lap.capacitive |  |
| CLIN100 | or.lap.capacitive | invisible 7-frame bridge CLIN99 <-> URO1 |
| CLIN47A | or.safe.contact |  |
| CLIN90B | or.lap.capacitive |  |
| CLIN91B | or.lap.capacitive |  |
| CLIN92B | or.lap.capacitive |  |
| CMA | exam.hall | orphan: "Your CMA credit number is: [field] / Lecture Hall" page, sets ghallexam=1, returns to MENU 1back; nothing navigates to it (QUIZ has its own amc frames) |
| CREDITS | credits |  |
| INT1 | course.intro |  |
| INT2 | course.intro |  |
| INT3 | course.intro |  |
| INT4 | course.intro |  |
| INT5 | course.intro |  |
| INT6 | course.intro |  |
| INT7 | course.intro |  |
| INT8 | course.intro |  |
| INT9 | course.intro |  |
| INT10 | course.intro |  |
| INTER | or.safe.devices | dead prototype: OR13 video player with old navigation to non-existent movies clinas1h/prep2/surgeon1; sets gdevices 1->2; no inbound link |
| INTRO | shell:intro-video | sponsor/logo splash (LOGO video + MOOD2.WAV, "a CME/CE activity sponsored by / produced by", "A University of Toronto Teaching Hospital, Department of Medical Engineering"); auto -> AES1; hidden "!" key -> CCN |
| LEC1 | hall.circuit.intro | auto-advances to LEC2 after narration |
| LEC2 | hall.circuit.intro |  |
| LEC3 | hall.circuit.intro |  |
| LEC4 | hall.circuit.ohms | pass-through title (auto go next -> LEC5 at frame 12) |
| LEC5 | hall.circuit.ohms |  |
| LEC6 | hall.circuit.ohms | orphan: older combined voltage+resistance Ohm's-law slider screen superseded by LEC5+LECB; only reference is LEC7 glossary-return field "lec6" (copy-paste) |
| LEC7 | hall.circuit.ohms |  |
| LEC8 | hall.circuit.analogy |  |
| LEC9 | hall.circuit.analogy |  |
| LEC10 | hall.circuit.analogy |  |
| LEC11 | hall.circuit.analogy |  |
| LEC12 | hall.circuit.analogy |  |
| LEC13 | hall.circuit.flow |  |
| LEC14 | hall.circuit.flow |  |
| LEC15 | hall.circuit.flow |  |
| LEC16 | hall.circuit.flow |  |
| LEC17 | hall.circuit.flow |  |
| LEC18 | hall.circuit.flow |  |
| LEC19 | hall.circuit.esu |  |
| LEC20 | hall.circuit.esu |  |
| LEC21 | hall.circuit.esu |  |
| LEC22 | hall.circuit.esu |  |
| LEC23 | hall.circuit.esu |  |
| LEC24 | hall.circuit.esu |  |
| LEC25 | hall.heat.intro |  |
| LEC26 | hall.heat.resistive |  |
| LEC27 | hall.heat.resistive |  |
| LEC28 | hall.heat.generation |  |
| LEC29 | hall.heat.generation |  |
| LEC30 | hall.heat.generation |  |
| LEC31 | hall.heat.generation |  |
| LEC32 | hall.heat.generation |  |
| LEC33 | hall.heat.bioheat |  |
| LEC34 | hall.heat.bioheat |  |
| LEC35 | hall.nerve.intro |  |
| LEC36 | hall.nerve.intro |  |
| LEC37 | hall.nerve.frequency |  |
| LEC38 | hall.nerve.frequency |  |
| LEC39 | hall.nerve.frequency |  |
| LEC40 | hall.nerve.frequency |  |
| LEC41 | hall.nerve.demos |  |
| LEC42 | hall.nerve.demos |  |
| LEC43 | hall.nerve.capacitance |  |
| LEC44 | hall.nerve.capacitance |  |
| LEC45 | hall.nerve.capacitance |  |
| LEC46 | hall.nerve.capacitance |  |
| LEC47 | hall.nerve.capacitance |  |
| LEC48 | hall.nerve.capacitance |  |
| LEC49 | hall.nerve.capacitance |  |
| LEC50 | hall.nerve.capacitance | NEXT appears only after animation; next -> LEC51 |
| LEC51 | hall.nerve.capacitance |  |
| LEC52 | hall.nerve.capacitance |  |
| LEC53 | hall.nerve.capacitance |  |
| LEC54 | hall.nerve.capacitance |  |
| LEC55 | hall.nerve.capacitance |  |
| LEC56 | hall.nerve.capacitance |  |
| LECB | hall.circuit.ohms | entered at frame 28 "resistance" from LEC5 |
| MACAES1 | shell:mac-duplicate | = AES1 |
| MACAES2 | shell:mac-duplicate | = AES2 |
| MACAES3 | shell:mac-duplicate | = AES3 |
| MACAES1A | shell:mac-duplicate | = AES1A |
| MACINSTL | shell:mac-duplicate | Mac installer (= AES3 variant) -> MACINTRO |
| MACINTRO | shell:mac-duplicate | = INTRO |
| MACMENU | shell:mac-duplicate | = MENU |
| MACPASS | shell:mac-duplicate | = PASSWORD |
| MACQUIT | shell:mac-duplicate | = QUIT |
| MACSTART | shell:mac-duplicate | = START |
| MENU | shell:menu | main menu (MENU video + "Opening" sound) and the three area menus (frames 16/26/38); progress indicators |
| PASSWORD | shell:sign-in | user name/password, CME (AMC) yes/no, lost-file handling; -> START/MENU |
| PLUME | or.plume.hazards |  |
| PLUME2 | or.plume.hazards |  |
| PLUME3 | or.plume.hazards | startMovie sets gcutting (copy-paste) |
| PLUME4 | or.plume.hazards |  |
| PLUME5 | or.plume.hazards |  |
| QUIT | shell:quit | "Thank you for viewing": Restart CD -> AES1, Quit CD -> BIB1 |
| QUIZ | exam.hall |  |
| QUIZ2 | exam.lab |  |
| QUIZ3 | exam.or |  |
| START | shell:loader | "CD loading please wait." restores user globals; -> MENU |
| TERMS | glossary |  |
| URO1 | or.specialty.urology |  |
| URO2 | or.specialty.urology |  |
| URO3 | or.specialty.urology |  |
| URO4 | or.specialty.urology |  |
| URO5 | or.specialty.urology |  |
| URO6 | or.specialty.urology |  |
| URO7 | or.specialty.urology |  |
| URO8 | or.specialty.urology |  |
| URO9 | or.specialty.urology |  |
| URO10 | or.specialty.urology |  |
| URO11 | or.specialty.urology |  |
| URO12 | or.specialty.urology |  |
| URO13 | or.specialty.urology |  |

## Media not tied to a lesson

- `MENU.mp4`: MENU m215 digitalvideo on main menu (frames 7-8, sprite 48); also MACMENU
- `OPENING.m4a`: MENU sound m227 "Opening" (snd2 on menu frames)
- `LOGO.mp4`: INTRO/MACINTRO splash
- `AES1.mp4`: AES1/MACAES1 (Dr. A.C. Easty introduction)
- `CREDITS.mp4`: CREDITS
- `HALL1.mp4`: LEC29
- `HALL2.mp4`: LEC42
- `HALL3.mp4`: LEC54
- `HALL4.mp4`: LEC56
- `HALL5.mp4`: LEC36
- `HALL6.mp4`: unreferenced (audio only)
- `HALL7.mp4`: unreferenced (audio only)
- `HALL8.mp4`: unreferenced (audio only)
- `OR13.mp4`: CLIN43 (and dead INTER)
- `BIO10.mp4`: unreferenced (impedance diagram video)
- `BIO11.mp4`: unreferenced (impedance diagram video)
- `BIO12.mp4`: unreferenced (dark clip)

## Flags / ambiguous

- LEC6 (hall.circuit.ohms): orphan older Ohm's-law slider screen (voltage+resistance on one screen). Recommendation: do not port; LEC5+LECB cover it.
- CLIN82 "buzzing the hemostat" (or.lap.direct): genuine narrated content (lap14, 29 s) cut from the 1998 NEXT chain (CLIN81 next -> CLIN83) though its own buttons sit between CLIN81 and CLIN83. Recommendation: clinical author to decide; if kept, insert between CLIN81 and CLIN83 (note 'buzzing the hemostat' is a discouraged practice).
- CLIN94/CLIN95 (or.lap.capacitive): orphan pair on hybrid cannulas (plastic cannula with metallic anchor; metal cannula with plastic anchor), between CLIN93 and CLIN96. Recommendation: author decision; content is relevant (classic hybrid-trocar hazard), insert after CLIN93 if kept.
- BIO37 and BIO40 (lab.dispersive.other): audio-only drafts superseded by the video versions BIO36/BIO38 (orientation monitor) and BIO39 (return fault monitor). BIO40 still runs as an invisible pass-through that sets gother=2. Recommendation: drop.
- BIO32/BIO33 (lab.dispersive): invisible flag stubs. BIO33 sets gbiocontact=1, but the menu enters Contact Integrity Monitors at BIO34, so menu entry can never complete that topic. Recommendation: treat BIO34 as the topic start; ignore stubs.
- LEC25 / LEC35 module intros also carry topic counters (LEC25 starts gresisheat; LEC35 finishes gbioheat). Recommendation: in 2026 make the module intros standalone and complete topics on their own last screen (LEC27, LEC34).
- CLIN63 is the menu target of the OR module header 'Electrosurgical Applications' but is the last pacemaker-safety screen (or.safe.devices). Recommendation: module entry = CLIN64; keep CLIN63 in devices.
- Urology placement: on the 1998 OR menu 'Electrosurgical Applications In Urology' is drawn indented under the 'Electrosurgical Applications' header (same style as the Laparoscopy line) but has its own indicator and is NOT in gElecap; section3 counts gUrology separately. gGyne/gDerma have members/fields but no menu line and no movies. Recommendation: either a separate module titled 'Electrosurgical Applications in Urology' (drop the invented 'Specialty Practice' and the absent gyne/derma rows) or a sub-group of or.lap renamed 'Electrosurgical Applications'.
- CMA (exam.hall): orphan CME credit-number page. Recommendation: not ported; CME is out of scope or handled by the new shell.
- INTER (or.safe.devices): dead prototype referencing non-existent movies. Recommendation: drop.
- HALL6.mp4, HALL7.mp4, HALL8.mp4 are referenced by no movie; they are audio-only (32x32 green placeholder video, 100 s / 39 s / 38 s). Origin unknown (likely cut narration); needs listening by a human. Not area-intro videos: the area menus have no intro video, only MENU.mp4 on the main menu.
- BIO10.mp4, BIO11.mp4, BIO12.mp4 exist in web/video but no movie references them (the BIO10/BIO11/BIO12 movies use bitmaps + narration bio-4/5/6). BIO10/BIO11 videos show the ESU-patient impedance diagram (Zs, Za, Zt, Zc, 'AC voltage source') matching BIO11's text; BIO12 is a dark mostly static clip. Probably earlier video versions of lab.esu.variables screens. Recommendation: optional media for lab.esu.variables; human to review.
- Hall module 'The Electric Circuit in Electrosurgery' intro LEC1-LEC3 completes gelecir, which no menu indicator or section sum uses.
- Glossary return targets are wrong in many lessons (copy-paste gReturnMovie). Rebuild should return to the calling screen.
