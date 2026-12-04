// The Lecture Hall exam: the 21-question pool of the 1998 Director movie QUIZ
// (frames Q1..Q21), its draw rule and its pass rule, recovered from the
// decompiled Lingo (QUIZ.ls) and the score (../data/QUIZ.json).
//
// Exam rules (QUIZ.ls):
//   - 10 questions per sitting, drawn at random without repetition from the
//     21 question frames ("ran": random(21), re-drawn while in gnumberlist;
//     the next button goes to "results" once gcount = 10).
//   - 1 point per correct answer (gscore = gscore + 1 in each question's
//     'correct' frame script; nothing is deducted on the 'incorrect' frame).
//   - Results (member 67): gscore 7..10 goes to frame 124, whose script
//     (member 48) sets ghallexam = 1 (section complete); 0..6 goes to frame
//     125, which shows the review-and-retry message (member 211). Pass = 70%.
//   - The answer is final: after a click the movie jumps to the question's
//     'correct' (marker 1) or 'incorrect' (marker 2) frame, which shows the
//     explanation and marks the correct box; only then does "next" appear.
//
// Answer key evidence. Every multiple-choice box sprite carries a score
// script; the script that says `go to marker(1)` is the correct one:
//   member 17  gchoice "a"     -> marker(1)  correct
//   member 12  gchoice "b"     -> marker(1)  correct
//   member 6   gchoice "c"     -> marker(1)  correct
//   member 13  gchoice "d"     -> marker(1)  correct
//   member 30  gchoice "True"  -> marker(1)  correct
//   member 27  gchoice "False" -> marker(1)  correct
//   members 4, 5, 14, 15, 16, 23, 24 (a, b, a, b, c, d, c) and 26, 28
//   (false, true) put a cross in the box and go to marker(2).
// Each question's `evidence` names the frame, the script on each box (in
// screen order) and the frame of the 'correct' state that shows the tick.
//
// Text: copied from the richtext members, in on-screen order (two questions
// store their option members out of order, e.g. member '8bgreen' holds the
// text shown first, "a. ..."; the letters inside the text match the screen
// order, which is what is used here). Explanations are the members 969-989
// shown on the green board in the correct/incorrect frames. `explanation`
// is trusted HTML (sup/sub/arrows only); prompts and options are plain text.
// Silent fixes are listed in `edits` on each question.
//
// Exam-module contract (AUTHORING.md): default export with id, title,
// subtitle, lead, introBoard, draw, passMark, failMessage, pool, and the
// figure registry (`figures`, `matchIcons`) used by figure questions.

import { figures, matchIcons } from './hall-figures.js';

export const exam = {
  id: 'exam.hall',            // progress id, from content/catalog.js
  area: 'hall',
  movie: 'QUIZ',
  legacy: 'ghallexam',
  title: 'The Fundamentals exam',
  subtitle: 'The Fundamentals',
  lead: 'Ten questions on circuits, resistive heating, the nervous system and capacitance, drawn from the original 1998 Lecture Hall exam.',
  // Original intro board (member 201), one paragraph per line.
  introBoard: ['The Exam', 'There will be 10 multiple choice Questions asked.', 'Good Luck!'],
  passTitle: 'Passed. <span class="serif">The Fundamentals</span> are complete.',
  art: 'img/quiz_hall.jpg',
  figures,
  matchIcons,
  draw: 10,
  passMark: 0.7,
  // Original intro board (member 201), verbatim.
  introOriginal: 'The Exam. There will be 10 multiple choice Questions asked. Good Luck!',
  // Original fail message (member 211), verbatim apart from line breaks.
  failMessage: 'Please review the material in this section and try the quiz again. You must score at least 70% to complete this section.',
  topics: ['The electrical circuit', 'Heat transfer', 'Electrosurgery and the nervous system', 'Capacitance'],
  pool: [
    {
      n: 1, type: 'choice',
      prompt: 'All electrical circuits are made up of what three components?',
      options: [
        { key: 'a', text: 'voltage source, current path, and resistive element' },
        { key: 'b', text: 'voltage source, capacitive element, and resistive element' },
        { key: 'c', text: 'voltage source, switch, and resistive element' },
      ],
      answer: 'a',
      explanation: 'These three components form a closed loop in all circuits.',
      evidence: 'Frame Q1 (5): boxes a/b/c carry scripts 17/5/24; 17 = gchoice "a", go to marker(1). Correct frame 6 ticks box a. Explanation member 989.',
    },
    {
      n: 2, type: 'choice', layout: 'figures',
      prompt: 'Which of the following circuits will produce the most current?',
      figureNote: 'Each slider shows the setting of the voltage source (beside the generator) and of the resistor (beside the resistor); the arrow points to higher values.',
      options: [
        { key: 'a', text: 'Circuit a', figure: { kind: 'circuit', v: 'high', r: 'high' }, desc: 'voltage source set high, resistor set high' },
        { key: 'b', text: 'Circuit b', figure: { kind: 'circuit', v: 'low', r: 'high' }, desc: 'voltage source set low, resistor set high' },
        { key: 'c', text: 'Circuit c', figure: { kind: 'circuit', v: 'high', r: 'low' }, desc: 'voltage source set high, resistor set low' },
      ],
      answer: 'c',
      explanation: 'Current is equal to voltage divided by resistance (from Ohm’s Law).',
      evidence: 'Frame Q2 (10): boxes a/b/c carry scripts 4/5/6; 6 = gchoice "c", go to marker(1). Correct frame 11 ticks box c. Slider positions read from bitmaps 138-140. Explanation member 988.',
      edits: ['"Ohmís" (Mac Roman apostrophe) shown as "Ohm’s".'],
    },
    {
      n: 3, type: 'match',
      prompt: 'Match the components of the cardiovascular system to their circuit element counterparts.',
      // Fixed column (left in 1998, top to bottom) and the movable pieces.
      targets: [
        { id: 'resistor', label: 'Resistor', icon: 'resistor', tone: 'cut' },
        { id: 'wires', label: 'Wires', icon: 'wires', tone: 'coag' },
        { id: 'source', label: 'Voltage source', icon: 'source', tone: 'danger' },
      ],
      items: [
        { id: 'heart', label: 'Heart', icon: 'heart' },
        { id: 'capillaries', label: 'Capillaries', icon: 'capillaries' },
        { id: 'veins', label: 'Veins', icon: 'vessel' },
      ],
      answer: { resistor: 'capillaries', wires: 'veins', source: 'heart' },
      explanation: null, // the 1998 frame only snapped the pieces into the correct boxes
      evidence: 'Frames Q3 (15-16), script 11: correct when sprite 6 (heart) is within box 11 (bottom, beside the voltage source), sprite 7 (capillaries) within box 9 (top, resistor) and sprite 8 (veins) within box 10 (middle, wires); frame 18 shows that arrangement. No explanation member; prompt from bitmap Q3text1.',
    },
    {
      n: 4, type: 'choice',
      prompt: 'Constricting a blood vessel increases vascular resistance and therefore blood pressure. Which of the following is the electrical analog of this cardiovascular scenario?',
      options: [
        { key: 'a', text: 'decreasing current will increase resistance' },
        { key: 'b', text: 'increasing resistance will increase voltage' },
        { key: 'c', text: 'decreasing resistance will increase current' },
      ],
      answer: 'b',
      explanation: 'In both cases, the force driving the flow is directly proportional to the resistance to the flow.',
      evidence: 'Frame Q4 (22): boxes a/b/c carry scripts 4/12/24; 12 = gchoice "b", go to marker(1). Correct frame 23 ticks box b. Explanation member 987.',
    },
    {
      n: 5, type: 'choice', layout: 'figure-top',
      prompt: 'In which current path will the most current flow?',
      figure: { kind: 'paths' },
      figureDesc: 'Three resistors in parallel between two leads. Path a (top) has a large resistor, path b (middle) a small resistor, path c (bottom) a large resistor.',
      options: [
        { key: 'a', text: 'Path a (top)' },
        { key: 'b', text: 'Path b (middle)' },
        { key: 'c', text: 'Path c (bottom)' },
      ],
      answer: 'b',
      explanation: 'Current will always prefer the path of least resistance.',
      evidence: 'Frame Q5 (27): boxes a/b/c carry scripts 4/12/24; 12 = gchoice "b", go to marker(1). Correct frame 28 ticks box b. Diagram bitmap 165 (Que4fl). Explanation member 986.',
      edits: ['"resistantance" corrected to "resistance".', 'Option labels "a", "b", "c" given their position (top/middle/bottom) for non-visual use.'],
    },
    {
      n: 6, type: 'match',
      prompt: 'Match the electrosurgical elements with their electrical circuit counterparts.',
      targets: [
        { id: 'source', label: 'Voltage source', icon: 'source', tone: 'cut' },
        { id: 'resistor', label: 'Resistor', icon: 'resistor', tone: 'coag' },
        { id: 'wires', label: 'Wires', icon: 'wires', tone: 'danger' },
      ],
      items: [
        { id: 'patient', label: 'Patient', icon: 'patient' },
        { id: 'cords', label: 'Cords', icon: 'cords' },
        { id: 'esu', label: 'Electrosurgical unit', icon: 'esu' },
      ],
      answer: { source: 'esu', resistor: 'patient', wires: 'cords' },
      explanation: null,
      evidence: 'Frames Q6 (32-33), script 20: correct when sprite 9 (patient) is within box 13 (middle, resistor), sprite 10 (cords) within box 14 (bottom, wires) and sprite 11 (ESU) within box 12 (top, voltage source); frame 34 shows that arrangement. No explanation member; prompt from bitmap Q6text1 / member 167.',
    },
    {
      n: 7, type: 'choice',
      prompt: 'The amount of current delivered to tissue in electrosurgery is most dependent on:',
      options: [
        { key: 'a', text: 'the power setting and the size of the dispersive electrode' },
        { key: 'b', text: 'the power setting and the type of tissue' },
        { key: 'c', text: 'the power setting and the length of the cables to and from the patient' },
      ],
      answer: 'b',
      explanation: 'The power setting determines the input voltage level, and different types of tissue will have different values of resistance. The amount of current is equal to the voltage divided by the resistance.',
      evidence: 'Frame Q7 (38): boxes a/b/c carry scripts 4/12/24; 12 = gchoice "b", go to marker(1). Correct frame 39 ticks box b. Explanation member 985.',
    },
    {
      n: 8, type: 'choice',
      prompt: 'The heat needed for cutting and coagulating is produced by:',
      options: [
        { key: 'a', text: 'the flow of current through a small area of tissue' },
        { key: 'b', text: 'current heating the tip of the electrosurgical blade' },
        { key: 'c', text: 'the arcing to the tissue' },
      ],
      answer: 'a',
      explanation: 'A high current density produces heat that will boil the intercellular fluid, resulting in the cutting and/or coagulating effects.',
      evidence: 'Frame Q8 (43): boxes (top to bottom) carry scripts 17/5/24; 17 = gchoice "a", go to marker(1). The top line is member 195 ("8bgreen") whose text reads "a. the flow of current..."; correct frame 44 ticks the top box. Explanation member 984.',
      edits: ['"produces heats" corrected to "produces heat".'],
    },
    {
      n: 9, type: 'choice',
      prompt: 'Increasing the power setting on an electrosurgical unit will:',
      options: [
        { key: 'a', text: 'increase the amount of resistance in the circuit and therefore generate more heat' },
        { key: 'b', text: 'increase the voltage applied and therefore increase the amount of current and heat' },
        { key: 'c', text: 'decrease the voltage applied and therefore increase the amount of current and heat' },
      ],
      answer: 'b',
      explanation: '<i>P</i> = <i>VI</i>, and <i>V</i> = <i>IR</i>. Therefore, increasing <i>P</i> <span class="qz-arrow">→</span> increases <i>V</i> <span class="qz-arrow">→</span> increases <i>IR</i> <span class="qz-arrow">→</span> increases heat.',
      evidence: 'Frame Q9 (48): boxes a/b/c carry scripts 4/12/24; 12 = gchoice "b", go to marker(1). Correct frame 49 ticks box b. Explanation member 982 with three arrow bitmaps (member 983) between the clauses.',
      edits: ['The three arrow bitmaps (member 983) set as → characters.'],
    },
    {
      n: 10, type: 'choice',
      prompt: 'The amount of heat generated in electrosurgery is dependent on:',
      options: [
        { key: 'a', text: 'the amount of time current is applied' },
        { key: 'b', text: 'the density of the tissue' },
        { key: 'c', text: 'the amount of current applied' },
        { key: 'd', text: 'all of the above' },
      ],
      answer: 'd',
      explanation: 'Recall the bioheat equation: <span class="qz-math">Temp = (<i>I</i><sup>2</sup><i>t</i>) / (<i>σρca</i><sup>2</sup>)</span><br>Where: <i>I</i> = amount of current; <i>t</i> = time of application; <i>ρ</i> = tissue density.',
      evidence: 'Frame Q10 (53): boxes a/b/c/d carry scripts 14/15/16/13; 13 = gchoice "d", go to marker(1). Correct frame 54 ticks box d. Explanation member 980 + superscript member 981 + bitmap 104 ("quiz0055", which carries "²t)/(σρca²)").',
      edits: ['Bioheat formula rebuilt from the rendered frame: the text member lost the superscripts and the Symbol-font Greek, so "(I t)/" + "2" and "r = tissue density" read (I²t)/(σρca²) and ρ = tissue density.'],
    },
    {
      n: 11, type: 'choice',
      prompt: 'High current density is key to the generation of heat in electrosurgery. What factors determine current density?',
      options: [
        { key: 'a', text: 'amount of current applied, time of activation' },
        { key: 'b', text: 'tissue density, amount of current applied' },
        { key: 'c', text: 'area in which current passes, amount of current applied' },
        { key: 'd', text: 'tissue density, area in which current passes' },
      ],
      answer: 'c',
      explanation: 'Current density is equal to the current divided by the area through which the current flows.',
      evidence: 'Frame Q11 (58): boxes (top to bottom) carry scripts 14/5/6/23; 6 = gchoice "c", go to marker(1). On screen the third line is member 226 ("11bgreen") reading "c. area in which current passes..."; correct frame 59 ticks the third box. Explanation member 979.',
    },
    {
      n: 12, type: 'choice',
      prompt: 'Electrosurgery does not cause electric shock because:',
      options: [
        { key: 'a', text: 'the amount of current used in electrosurgery is insufficient to cause a shock response' },
        { key: 'b', text: 'current used in electrosurgery does not pass through large skeletal or cardiac muscle' },
        { key: 'c', text: 'current used in electrosurgery is of high frequency, beyond the limit of stimulation for the human nervous system' },
        { key: 'd', text: 'current is introduced to the body so as not to interfere with the cardiac cycle and the normal firing of neurons' },
      ],
      answer: 'c',
      explanation: 'If the current is not excessively high, stimulation of the nervous system will not occur for frequencies above 10 kHz.',
      evidence: 'Frame Q12 (63): boxes a/b/c/d carry scripts 14/15/6/23; 6 = gchoice "c", go to marker(1). Correct frame 64 ticks box c. Explanation member 978.',
    },
    {
      n: 13, type: 'choice',
      prompt: 'The following are considered electrical insulators:',
      options: [
        { key: 'a', text: 'rubber, glass, stainless steel' },
        { key: 'b', text: 'plastic trocar, metal cannula, saline solution' },
        { key: 'c', text: 'plastic trocar, metal cannula, electrode insulation' },
        { key: 'd', text: 'glass, plastic trocar, air' },
      ],
      answer: 'd',
      explanation: 'Stainless steel and saline solution are electrically conductive.',
      evidence: 'Frame Q13 (68): boxes a/b/c/d carry scripts 14/15/16/13; 13 = gchoice "d", go to marker(1). Correct frame 69 ticks box d. Explanation member 977.',
    },
    {
      n: 14, type: 'choice',
      prompt: 'Capacitive currents can be minimized by:',
      options: [
        { key: 'a', text: 'increasing the distance between conductors, using high power settings' },
        { key: 'b', text: 'decreasing the distance between conductors, decreasing the area of the conductors' },
        { key: 'c', text: 'decreasing the area of the conductors, increasing the distance between conductors' },
      ],
      answer: 'c',
      explanation: 'Capacitance equals the area of the conductors divided by the distance between them.',
      evidence: 'Frame Q14 (73): boxes a/b/c carry scripts 4/5/6; 6 = gchoice "c", go to marker(1). Correct frame 74 ticks box c. Explanation member 976.',
    },
    {
      n: 15, type: 'choice', layout: 'figures',
      prompt: 'The following shows cross sectional views of laparoscopic electrosurgery electrodes and metal cannulas of various sizes. Which would allow the least capacitive current?',
      figureNote: 'Outer ring: metal cannula. Inner disc: active electrode.',
      options: [
        { key: 'a', text: 'Cross-section a', figure: { kind: 'cannula', r: 21 }, desc: 'small electrode, wide gap to the cannula' },
        { key: 'b', text: 'Cross-section b', figure: { kind: 'cannula', r: 37 }, desc: 'medium electrode, moderate gap to the cannula' },
        { key: 'c', text: 'Cross-section c', figure: { kind: 'cannula', r: 52, sleeve: true }, desc: 'large electrode almost filling the cannula, narrow gap' },
      ],
      answer: 'a',
      explanation: 'Capacitance is inversely proportional to the distance between conductors.',
      evidence: 'Frame Q15 (78): boxes a/b/c carry scripts 17/5/24; 17 = gchoice "a", go to marker(1). Correct frame 79 ticks box a. Diagram bitmap 293 (Que15fl), radii measured from the bitmap. Explanation member 975.',
    },
    {
      n: 16, type: 'truefalse',
      prompt: 'ESUs of higher generator frequency produce more capacitive current.',
      figure: { kind: 'esu' },
      figureDesc: 'An electrosurgical generator.',
      answer: true,
      explanation: 'Current is inversely proportional to impedance, and capacitive impedance is inversely proportional to the frequency of the current. Thus, capacitive current flow is proportional to the frequency.',
      evidence: 'Frame Q16 (83): True box carries script 30 (gchoice "True", go to marker(1)); False box script 26 (cross, marker(2)). Correct frame 84 ticks True. Explanation member 974.',
    },
    {
      n: 17, type: 'truefalse',
      prompt: 'Capacitive currents can be eliminated.',
      figure: { kind: 'capacitor' },
      figureDesc: 'Two parallel conducting plates: a capacitor.',
      answer: false,
      explanation: 'Although the effects of capacitance can be reduced and the risk minimized, they cannot be completely eliminated.',
      evidence: 'Frame Q17 (88): True box carries script 28 (cross, marker(2)); False box script 27 (gchoice "False", go to marker(1)). Correct frame 89 ticks False. Explanation member 973.',
    },
    {
      n: 18, type: 'truefalse',
      prompt: 'Capacitive currents are greater as the distance between conductors increases.',
      figure: { kind: 'capacitor', animate: true },
      figureDesc: 'Two parallel conducting plates moving apart and together.',
      answer: false,
      explanation: 'Capacitance is inversely proportional to the distance between conductors.',
      evidence: 'Frame Q18 (93-95): True box script 28 (cross, marker(2)); False box script 27 (gchoice "False", go to marker(1)). Correct frame 96 ticks False. The plates alternate between bitmaps 295 and 296 (looping, script 29). Explanation member 972.',
      edits: ['"increase" corrected to "increases".'],
    },
    {
      n: 19, type: 'truefalse',
      prompt: 'A dispersive electrode dissipates heat by spreading the current over a large area.',
      figure: { kind: 'bitmap', img: '25f0b64411a4c7e6.png', w: 240, h: 161, alt: 'Photograph of an assortment of disposable dispersive (return) electrode pads of different shapes and sizes.' },
      answer: true,
      explanation: 'From the bioheat equation, we know that temperature is proportional to the current density, which is inversely proportional to the contact area.',
      evidence: 'Frame Q19 (100): True box script 30 (gchoice "True", go to marker(1)); False box script 26 (cross, marker(2)). Correct frame 101 ticks True. Photo bitmap 294 (Ndm4). Explanation member 971.',
    },
    {
      n: 20, type: 'truefalse',
      prompt: 'The amount of current applied from the scalpel is the same as exits the dispersive electrode.',
      figure: { kind: 'body', animate: true },
      figureDesc: 'A patient with the active electrode at the chest; current spreads through the trunk to a dispersive electrode on the thigh.',
      answer: true,
      explanation: 'The current entering any circuit element is always the same as that exiting the element. Therefore, the current entering the patient through the active electrode will equal the current exiting at the dispersive electrode.',
      evidence: 'Frame Q20 (105-107): True box script 30 (gchoice "True", go to marker(1)); False box script 26 (cross, marker(2)). Correct frame 108 ticks True. Current beam alternates between bitmaps 298 and 299. Explanation member 970.',
    },
    {
      n: 21, type: 'truefalse',
      prompt: 'Rubber surgical gloves can protect the surgeon from electrosurgical current.',
      answer: false,
      explanation: 'With the high frequency currents employed in electrosurgery, capacitive coupling can occur, thus allowing current to flow across an insulator (the rubber gloves) from one conductor (the patient or haemostat) to another (the surgeon’s hand).',
      evidence: 'Frame Q21 (112): True box script 28 (cross, marker(2)); False box script 27 (gchoice "False", go to marker(1)). Correct frame 113 ticks False. Explanation member 969.',
      edits: ['"surgeonís" shown as "surgeon’s"; closing full stop added.'],
    },
  ],
};

export default exam;
