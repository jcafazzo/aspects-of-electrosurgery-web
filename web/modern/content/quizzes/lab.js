// The Biomed Lab exam ("The Technical exam"): the 13-question pool of the
// 1998 Director movie QUIZ2 (frame labels Q1..Q13), its draw rule and its
// pass rule, recovered from the decompiled Lingo (modern/lingo/QUIZ2.ls) and
// the score (../data/QUIZ2.json); every question frame and its correct /
// incorrect frames were rendered with tools/render.py and checked.
//
// Exam rules (QUIZ2.ls):
//   - 10 questions per sitting, drawn at random without repetition from the
//     13 labelled question frames: movie script 36 `ran`/`ran2` = random(13)
//     -> go to frame "Q" & granum; script 61 `check` re-draws while the number
//     is already in field "track" (each question frame's exitFrame script
//     writes its number there); `wheretogo` goes to "results" once field
//     "Questions" = 11, i.e. after the 10th answer.
//   - 1 point per correct answer: the next-arrow on every 'correct' frame
//     carries script 65 (153 on the match) = gscore2 = field "gscore2" + 1;
//     the arrow on the 'incorrect' frame (37 / 154) adds nothing.
//   - Results (frame 122, script 64): gscore2 1..6 -> frame 123, which shows
//     the review-and-retry message (member 196); 7..10 -> frame 124, whose
//     script (member 160) sets gLabExam = 1 (section complete). Pass = 70%.
//   - The answer is final: a click on a box jumps to the question's 'correct'
//     (marker 1) or 'incorrect' (marker 2) frame, which ticks the correct box,
//     shows the explanation (channel 28) and only then the next arrow.
//
// Answer key evidence. Every answer box sprite (channels 9-13, top to
// bottom = a..e, positions checked against the option text sprites) carries a
// score script; the script that says `go to marker(1)` is the correct one:
//   member 35        go to marker(1)                             correct
//   members 44/43/34/45  cross on sprite 9/10/11/12, marker(2)   incorrect
// and on every 'correct' and 'incorrect' frame the tick (channel 14,
// checkmrkgreen) sits exactly on the box that carries script 35.
// The match (Q13) is decided by frame script 69 (see that question).
//
// Unreachable in 1998: frames 48 (capacitive dispersive electrodes) and 73
// (prostate vs hepatic impedance) are complete questions but carry no frame
// label, so `go to frame "Q" & random(13)` can never reach them (labels
// Q9..Q13 sit on frames 53, 58, 63, 68 and 78). They are kept below in
// `unreachable` for the record and are not in the pool.
//
// Text: copied from the richtext members in on-screen order. Option letters
// ("a.  ") are dropped (the screen supplies them), hard line breaks joined,
// double spaces after full stops made single. `explanation` is trusted HTML
// (none of these need markup); prompts and options are plain text. Other
// fixes are listed in `edits` on each question.

import { figures, matchIcons } from './lab-figures.js';

export const exam = {
  id: 'exam.lab',             // progress id, from content/catalog.js
  area: 'lab',
  movie: 'QUIZ2',
  legacy: 'gLabExam',
  title: 'The Technical exam',
  subtitle: 'The Technical',
  lead: 'Ten questions on waveforms and duty cycle, generator output, the dispersive electrode, its safety monitors and equipment symbols, drawn from the original 1998 Biomed Lab exam.',
  // Original intro board (member 145), one paragraph per line.
  introBoard: ['The Exam', 'There will be 10 multiple choice Questions asked.', 'Good Luck!'],
  passTitle: 'Passed. <span class="serif">The Technical exam</span> is complete.',
  art: 'img/quiz_lab_bench.jpg',
  figures,
  matchIcons,
  draw: 10,
  passMark: 0.7,
  // Original intro board (member 145), verbatim.
  introOriginal: 'The Exam. There will be 10 multiple choice Questions asked. Good Luck!',
  // Original fail message (member 196), verbatim apart from spacing.
  failMessage: 'Please review the material in this section and try the quiz again. You must score at least 70% to complete this section.',
  topics: ['Waveforms', 'Variables affecting output', 'Conventional vs. constant-voltage generators', 'The dispersive electrode', 'Contact integrity monitors', 'Other safety monitors', 'Equipment safety standards'],
  pool: [
    {
      n: 1, type: 'choice',
      prompt: 'The waveform duty cycle is the percentage of time that the generator is actually “on”. The duty cycle of a cut waveform in conventional electrosurgery is:',
      options: [
        { key: 'a', text: '50%' },
        { key: 'b', text: '80%' },
        { key: 'c', text: 'less than 50%' },
        { key: 'd', text: '100%' },
      ],
      answer: 'd',
      explanation: 'The current flows constantly during activation in cut mode.',
      evidence: 'Frame Q1 (5): boxes a/b/c/d (ch 9-12) carry scripts 44/43/34/35; 35 = go to marker(1). Correct frame 6 and incorrect frame 7 tick box d. Text members 75-79; explanation member 204.',
      edits: ['Straight quotes around "on" set as typographic quotes.'],
    },
    {
      n: 2, type: 'choice',
      prompt: 'For deep coagulation with a conventional ESU, the duty cycle most likely to be used is:',
      options: [
        { key: 'a', text: '95%' },
        { key: 'b', text: '100%' },
        { key: 'c', text: '5%' },
        { key: 'd', text: '50%' },
      ],
      answer: 'c',
      explanation: 'In conventional electrosurgery, the greater the coagulation effect, the smaller the duty cycle.',
      evidence: 'Frame Q2 (10): boxes a/b/c/d carry scripts 44/43/35/45; 35 = go to marker(1). Correct frame 11 and incorrect frame 12 tick box c. Text members 80-84; explanation member 205.',
    },
    {
      n: 3, type: 'choice',
      prompt: 'Based on an average power of 40W using a conventional ESU, what peak voltages would likely be generated for cutting and coagulation respectively?',
      options: [
        { key: 'a', text: '400V, 2000V' },
        { key: 'b', text: '2000V, 400V' },
        { key: 'c', text: '200V, 100V' },
        { key: 'd', text: '400V, 400V' },
      ],
      answer: 'a',
      explanation: 'Coagulation modes have peak voltages as high as five times that of cut modes.',
      evidence: 'Frame Q3 (15): boxes a/b/c/d carry scripts 35/43/34/45; 35 = go to marker(1). Correct frame 16 and incorrect frame 17 tick box a. Text members 85-89; explanation member 206.',
    },
    {
      n: 4, type: 'choice',
      prompt: 'The dispersive (or return) electrode is designed to provide a return path for electrosurgical current to the generator. To ensure the lowest possible current density at this exit point, it is desirable to:',
      options: [
        { key: 'a', text: 'use a dispersive electrode with a small contact area.' },
        { key: 'b', text: 'use a large dispersive electrode with uniform skin contact.' },
        { key: 'c', text: 'place the dispersive electrode as close as possible to the active electrode.' },
        { key: 'd', text: 'place the dispersive electrode on the hip or ribs.' },
      ],
      answer: 'b',
      explanation: 'Temperature generation is inversely proportional to the area through which the current flows. Uneven electrode-skin contact creates points of high current density and therefore greater temperature generation.',
      evidence: 'Frame Q4 (22): boxes a/b/c/d carry scripts 44/35/34/45; 35 = go to marker(1). Correct frame 23 and incorrect frame 24 tick box b. Prompt member 197 (member 90, also cast-named "q4", holds the patient-circuit-monitor prompt that frame Q11 shows); options 91-94; explanation member 207.',
    },
    {
      n: 5, type: 'truefalse',
      prompt: 'Most of the power dissipated as heat in the electrosurgical circuit occurs at the active electrode site. True or False?',
      answer: true,
      explanation: 'True. This is the point of highest current density in the electrosurgical circuit.',
      evidence: 'Frame Q5 (27): box "a. True" (ch 9) carries script 35 (go to marker(1)); box "b. False" (ch 10) script 43 (cross, marker(2)). Correct frame 28 and incorrect frame 29 tick True. Text members 95-97; explanation member 208.',
    },
    {
      n: 6, type: 'choice',
      prompt: 'The current distribution under the dispersive electrode depends on:',
      options: [
        { key: 'a', text: 'electrode design.' },
        { key: 'b', text: 'positioning on body.' },
        { key: 'c', text: 'contact between electrode and tissue.' },
        { key: 'd', text: 'anatomical distribution of tissues beneath the electrode.' },
        { key: 'e', text: 'all of the above.' },
      ],
      answer: 'e',
      explanation: null, // frames 33/34 show no explanation, only the tick on e
      evidence: 'Frame Q6 (32): boxes a/b/c/d/e (ch 9-13) carry scripts 44/43/34/45/35; 35 = go to marker(1). Correct frame 33 and incorrect frame 34 tick box e. Text members 98-103; no explanation member in channel 28 on frames 33-34.',
    },
    {
      n: 7, type: 'truefalse',
      prompt: 'The contact impedance is lowered if the conductive gel on the dispersive electrode dries out. True or False?',
      answer: false,
      explanation: 'False. The contact impedance will increase — the gel is used to improve the contact and reduce the impedance.',
      evidence: 'Frame Q7 (38): box "a. True." (ch 9) carries script 44 (cross, marker(2)); box "b. False." (ch 10) script 35 (go to marker(1)). Correct frame 39 and incorrect frame 40 tick False. Text members 104-106; explanation member 209.',
      edits: ['"is dries out" corrected to "dries out".', 'Explanation: "---" set as an em dash.'],
    },
    {
      n: 8, type: 'choice',
      prompt: 'The edge effect refers to the following:',
      options: [
        { key: 'a', text: 'the greatest amount of current is located at the outer diameter of the active electrode.' },
        { key: 'b', text: 'the edge of the dispersive electrode located closest to the source has the highest current density.' },
        { key: 'c', text: 'the current density is highest at the corner and edges of the dispersive electrode (hot spots).' },
        { key: 'd', text: 'in bipolar electrosurgery, the likelihood that the edges of the bipolar electrode will carry the most current.' },
      ],
      answer: 'c',
      explanation: 'While ‘b’ is also true, it is called the proximity effect.',
      evidence: 'Frame Q8 (43): boxes a/b/c/d carry scripts 44/43/35/45; 35 = go to marker(1). Correct frame 44 and incorrect frame 45 tick box c. Text members 107-111; explanation member 210 (member 112 is an unused draft of it).',
      edits: ['Mac Roman "ëbí" shown as ‘b’.'],
    },
    {
      n: 9, type: 'choice',
      prompt: 'Constant-voltage electrosurgical units maintain arcing to tissue and therefore cutting performance by maintaining the peak output voltage above what value?',
      options: [
        { key: 'a', text: '50 V' },
        { key: 'b', text: '100V' },
        { key: 'c', text: '150V' },
        { key: 'd', text: '200V' },
      ],
      answer: 'd',
      explanation: 'Below 200 V, arcing will cease.',
      evidence: 'Frame Q9 (53): boxes a/b/c/d carry scripts 44/43/34/35; 35 = go to marker(1). Correct frame 54 and incorrect frame 55 tick box d. Text members 118-122 (cast names "q10"); explanation member 212.',
    },
    {
      n: 10, type: 'choice',
      prompt: 'What is a contact integrity monitor?',
      options: [
        { key: 'a', text: 'A device which ensures that the active electrode is properly plugged into the electrosurgical generator. If it is not, an alarm sounds.' },
        { key: 'b', text: 'A device which monitors the contact between the patient and the active electrode, alarming if the active electrode is active but not in contact with the patient.' },
        { key: 'c', text: 'An electrical circuit measuring the contact between the patient and the dispersive electrode. If the impedance of the electrode connection rises, an alarm will sound and the unit’s output is deactivated.' },
      ],
      answer: 'c',
      explanation: 'The impedance will rise as a result of poor electrode contact, a condition that could put the patient at risk for a burn.',
      evidence: 'Frame Q10 (58): boxes a/b/c (ch 9-11) carry scripts 44/43/35; 35 = go to marker(1). Correct frame 59 and incorrect frame 60 tick box c. Text members 123-126 (cast names "q11"); explanation member 213.',
      edits: ['Mac Roman "unitís" shown as "unit’s".'],
    },
    {
      n: 11, type: 'choice',
      prompt: 'In a patient circuit monitor, the current exiting the active electrode and entering the dispersive electrode is monitored. The alarm is triggered if:',
      options: [
        { key: 'a', text: 'there is no current through the circuit.' },
        { key: 'b', text: 'the difference between the currents exceeds a tolerance.' },
        { key: 'c', text: 'the acceptable voltage measured is exceeded.' },
        { key: 'd', text: 'the current throughout the circuit is equal to the set level for the alarm.' },
      ],
      answer: 'b',
      explanation: 'A significant difference in these values will exist if the current is following an alternate, unintended path.',
      evidence: 'Frame Q11 (63): boxes a/b/c/d carry scripts 44/35/34/45; 35 = go to marker(1). Correct frame 64 and incorrect frame 65 tick box b. Prompt member 90 as shown on screen (member 127, "12. ... entering dispersive electrode", is an unused variant); options 128-131; explanation member 214.',
    },
    {
      n: 12, type: 'choice',
      prompt: 'The one variable NOT affecting power output of a conventional electrosurgical unit is:',
      options: [
        { key: 'a', text: 'electrical impedances such as surgical arc impedance and electrode contact impedance.' },
        { key: 'b', text: 'tissue impedance, which depends on tissue density.' },
        { key: 'c', text: 'presence / absence of a fluid medium for the surgery.' },
        { key: 'd', text: 'electrical isolation of the electrosurgical unit (assuming no electrical faults).' },
      ],
      answer: 'd',
      explanation: 'The other variables all directly affect how much power will be delivered.',
      evidence: 'Frame Q12 (68): boxes a/b/c/d carry scripts 44/43/34/35; 35 = go to marker(1). Correct frame 69 and incorrect frame 70 tick box d. Text members 133-137 (cast names "q13"); explanation member 215.',
    },
    {
      n: 13, type: 'match',
      prompt: 'Match the IEC symbol with its description.',
      help: 'Choose a symbol, then the description it matches. Choose a placed symbol to move it again.',
      // Fixed column (left in 1998, top to bottom) and the movable pieces.
      targets: [
        { id: 'b', label: 'Type B', icon: 'typeB', tone: 'cut' },
        { id: 'cf', label: 'Type CF', icon: 'typeCF', tone: 'coag' },
        { id: 'bf', label: 'Type BF', icon: 'typeBF', tone: 'danger' },
      ],
      items: [
        { id: 'heart', label: 'Heart in a square', icon: 'iecHeartFramed' },
        { id: 'figframed', label: 'Figure in a square', icon: 'iecFigureFramed' },
        { id: 'figure', label: 'Figure', icon: 'iecFigure' },
      ],
      answer: { b: 'figure', cf: 'heart', bf: 'figframed' },
      explanation: null, // the 1998 frame only showed the pieces in the correct boxes
      evidence: 'Frames Q13 (78-80), script 69: correct when sprite 28 (member 13, heart in a square) is within box 32 (middle row, "Type CF"), sprite 29 (member 12, figure in a square) within box 33 (bottom row, "Type BF") and sprite 30 (member 11, figure) within box 31 (top row, "Type B"); labels are members 142/144/143 at y 58/154/256, boxes snap to y 73/172/271 (script 68). Correct frame 81 shows that arrangement; its arrow (script 153) adds the point. No explanation member; prompt member 141.',
      edits: ['Leading question number "15:" dropped.', 'Symbols redrawn as SVG from bitmaps 11-13; item names describe the symbols for non-visual use.'],
    },
  ],
  // Complete in the cast and score but unreachable in 1998 (no frame label;
  // see the header). Not drawn. Kept so the decision can be revisited.
  unreachable: [
    {
      n: 'f48', type: 'choice',
      prompt: 'In capacitive dispersive electrodes, the impedance of the electrode is very high. Which of the following statements is true?',
      options: [
        { key: 'a', text: 'The electrode has high impedance, so low frequency currents do not pass through.' },
        { key: 'b', text: 'The electrode has high impedance, so low amplitude currents do not pass through.' },
        { key: 'c', text: 'The thin insulating layer prevents all current from passing through.' },
        { key: 'd', text: 'With a high impedance capacitor, the contact made with the skin is poor.' },
      ],
      answer: 'a',
      explanation: 'A current’s frequency must be high in order for it to flow through a capacitance.',
      evidence: 'Frame 48 (no label): boxes a/b/c/d carry scripts 35/43/34/45; correct frame 49 ticks box a. Text members 113-117; explanation member 211.',
    },
    {
      n: 'f73', type: 'choice',
      prompt: 'Which tissue has a higher electrical impedance?',
      options: [
        { key: 'a', text: 'prostate tissue.' },
        { key: 'b', text: 'hepatic tissue.' },
      ],
      answer: 'a',
      explanation: 'Vascular tissue is a good conductor of electrical current. Since prostate tissue is less vascular than hepatic tissue, its impedance is higher.',
      evidence: 'Frame 73 (no label): boxes a/b carry scripts 35/43; correct frame 74 ticks box a. Text members 138-140; explanation member 216.',
    },
  ],
};

export default exam;
