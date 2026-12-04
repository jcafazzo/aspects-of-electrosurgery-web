// The Operating Room exam ("The Clinical Aspects exam"): the 13-question pool
// of the 1998 Director movie QUIZ3, its draw rule and its pass rule, recovered
// from the decompiled Lingo (modern/lingo/QUIZ3.ls) and the score
// (../data/QUIZ3.json), cross-checked against renders of every question frame
// and its 'correct' / 'incorrect' frames (tools/render.py web QUIZ3 <frame>).
//
// Exam rules (QUIZ3.ls):
//   - 10 questions per sitting, drawn at random without repetition from 13
//     question frames: `ran`/`ran2` (movie script 36) pick random(13) and go to
//     frame "Q" & n; each question frame's exitFrame script (46-57, 59) writes
//     n into line n of field "track", and `check` (movie script 61) re-draws
//     while the number is already in "track". `wheretogo` goes to "results"
//     once field "Questions" = 11: the start button (script 63) counts 1 and
//     each of the ten "next" buttons counts one more.
//   - 1 point per correct answer: the "next" button in each 'correct' frame
//     carries script 65 (gscore3 = field "gscore3" + 1); the one in each
//     'incorrect' frame carries script 37 (no point).
//   - Results (frame 122, script 64): gscore3 7..10 goes to frame 124, whose
//     script (member 30) sets gORExam = 1 (section complete); 1..6 goes to
//     frame 123, which shows the review-and-retry message (member 200).
//     Pass = 70% (7 of 10).
//   - The answer is final: a click on a box jumps to the question's 'correct'
//     (marker 1) or 'incorrect' (marker 2) frame, which ticks the correct box,
//     shows the explanation on screen (both frames) and only then the "next"
//     button.
//   1998 bug, not reproduced: the intro frame's script (member 60) leaves the
//   global gscore3 at 0010 (= 10) and only a correct answer overwrites it, so
//   a sitting with no correct answer at all reached frame 124 ("Your score is
//   10 out of 10", gORExam = 1). Here 0 of 10 is a fail.
//
// Frame labels vs. member names. The question frames are labelled Q13, Q1 ..
// Q12 in score order (frames 5, 10, ..., 68) while their text members are
// named q1 .. q13 and the 1998 answer document (field member 995, "Exam 3 -
// Clinical", never shown on screen) numbers them 1 .. 13 in the same score
// order. `n` below is the frame label, the number the Lingo draws (as in
// hall.js); `doc` is the answer-document number.
//
// Answer key evidence. Every answer box (channels 9-13, member
// "greenboxempty") carries a score script; script 35 (`go to marker(1)`) is
// the correct one; scripts 44, 43, 34, 45 put a cross on sprite 9, 10, 11,
// 12 and go to marker(2). The 'correct' frame (label n + 1 frame) puts the
// tick (member 13 "checkmrkgreen") over that same box. Box positions (score
// locH/locV) were matched to the option text members; all thirteen agree with
// the renders and with the answer document.
//
// Text: copied from the richtext members, in on-screen order; option letters
// ("a.  ") dropped because the screen shows them. Explanations are the
// members shown on the board in the correct/incorrect frames (channel 28).
// `explanation` is trusted HTML; prompts and options are plain text. Silent
// fixes are listed in `edits` on each question. No question in QUIZ3 has a
// figure: every frame is text over the same operating-room backdrop
// (bitmap 5, "clinasa0002"), so there is no figure registry.

export const exam = {
  id: 'exam.or',              // progress id, from content/catalog.js
  area: 'or',
  movie: 'QUIZ3',
  legacy: 'gORExam',
  title: 'The Clinical Aspects exam',
  subtitle: 'The Clinical Aspects',
  lead: 'Ten questions on electrosurgery in the operating room: tissue effects, bipolar and monopolar technique, pacemakers, laparoscopy, surgical smoke and safe practice, drawn from the original 1998 Operating Room exam.',
  // Original intro board (member 204), one paragraph per line.
  introBoard: ['The Exam', 'There will be 10 multiple choice Questions asked.', 'Good Luck!'],
  passTitle: 'Passed. <span class="serif">The Clinical Aspects</span> exam is complete.',
  art: 'img/quiz_or_theatre.jpg',
  figures: {},
  matchIcons: {},
  draw: 10,
  passMark: 0.7,
  // Original intro board (member 204), verbatim.
  introOriginal: 'The Exam. There will be 10 multiple choice Questions asked. Good Luck!',
  // Original fail message (member 200, frame 123), verbatim apart from line breaks.
  failMessage: 'Please review the material in this section and try the quiz again. You must score at least 70% to complete this section.',
  topics: ['Tissue effects', 'Bipolar and monopolar electrosurgery', 'Laparoscopic electrosurgery', 'Electrosurgical plume', 'Safety in the operating room'],
  pool: [
    {
      n: 1, doc: 2, type: 'choice',
      prompt: 'Fulguration, a type of coagulation, is best used in which of the following techniques:',
      options: [
        { key: 'a', text: 'Deep tissue haemostasis.' },
        { key: 'b', text: 'Excision of tissue.' },
        { key: 'c', text: 'Surface hemorrhages.' },
        { key: 'd', text: 'All of the above.' },
      ],
      answer: 'c',
      explanation: 'Fulguration is best suited for surface coagulation. Wherever the electrical arcs strike, an eschar is formed on the tissue surface.',
      evidence: 'Frame Q1 (10): boxes a/b/c/d (top to bottom) carry scripts 44/43/35/45; 35 = go to marker(1). Correct frame 11 ticks box c. Text members 84-88. Explanation member 230.',
    },
    {
      n: 2, doc: 3, type: 'truefalse',
      prompt: 'Desiccation, or soft coagulation, uses arcing from the active electrode to tissue in order to achieve its effect. True / False?',
      answer: false,
      explanation: 'False. It uses direct contact to achieve its effect.',
      evidence: 'Frame Q2 (15): box beside "a. True." (left) carries script 44 (cross, marker(2)); box beside "b. False." (right) script 35 (go to marker(1)). Correct frame 16 ticks False. Text members 94-96. Explanation member 231.',
      edits: ['"Dessication" corrected to "Desiccation".'],
    },
    {
      n: 3, doc: 4, type: 'choice',
      prompt: 'In bipolar electrosurgery:',
      options: [
        { key: 'a', text: 'The current travels through a much larger part of the patient’s body before returning to the electrosurgical generator.' },
        { key: 'b', text: 'The risks of capacitive coupling are eliminated.' },
        { key: 'c', text: 'Common uses include fulguration.' },
      ],
      answer: 'b',
      explanation: 'The current paths to and from the jaws of the instrument tend to cancel the capacitance effects. Power levels are generally much lower than in monopolar electrosurgery.',
      evidence: 'Frame Q3 (22): boxes a/b/c carry scripts 44/35/34; 35 = go to marker(1). Correct frame 23 ticks box b. Text members 103-106. Explanation member 232 (member 233 "Oldquestion4" sits on frame 26, which nothing reaches). The 1998 answer document words option b "the risks of capacitive coupling, insulation failure and direct coupling are much reduced"; the screen text is kept.',
      edits: ['"patientís" (Mac Roman apostrophe) shown as "patient’s".', '"elminated" corrected to "eliminated".', 'Explanation: "too and from" corrected to "to and from".'],
    },
    {
      n: 4, doc: 5, type: 'choice',
      prompt: 'In monopolar electrosurgery with a pacemaker:',
      options: [
        { key: 'a', text: 'The pacemaker leads should be parallel to the direction of current flow to minimize interference.' },
        { key: 'b', text: 'The distance between the pacing system and the active electrode should be maximized to minimize interference.' },
        { key: 'c', text: 'Long bursts of activation should be used.' },
      ],
      answer: 'b',
      explanation: 'The pacemaker leads should be perpendicular, not parallel, to the direction of current flow. Short bursts of current spaced more than 5 seconds apart should be used.',
      evidence: 'Frame Q4 (27): boxes a/b/c carry scripts 44/35/34; 35 = go to marker(1). Correct frame 28 ticks box b. Text members 111-114. Explanation member 234.',
    },
    {
      n: 5, doc: 6, type: 'choice',
      prompt: 'Safety techniques in the electrosurgical environment include:',
      options: [
        { key: 'a', text: 'Avoiding buzzing the haemostat.' },
        { key: 'b', text: 'Removing debris from the tip of the active electrode.' },
        { key: 'c', text: 'Replacing the active electrode in the holster when it is not being used.' },
        { key: 'd', text: 'A visual inspection of the environment to make sure that cables are not looped around IV poles, and that the insulation on cables and instruments is not damaged.' },
        { key: 'e', text: 'All of the above.' },
      ],
      answer: 'e',
      explanation: null, // the 1998 correct/incorrect frames (33, 34) only tick box e: no explanation member
      evidence: 'Frame Q5 (32): boxes a/b/c/d/e carry scripts 44/43/34/45/35; 35 = go to marker(1). Correct frame 33 ticks box e (tick in channel 15). Text members 122-127. No explanation member in channel 28 on frames 33-34; the answer document gives none either.',
    },
    {
      n: 6, doc: 7, type: 'truefalse',
      prompt: 'Bipolar electrosurgery is safer than monopolar electrosurgery and should be used whenever possible. True or False?',
      answer: true,
      explanation: 'True. Since current travels through only the grasped tissue, there is little danger of current following unintended paths.',
      evidence: 'Frame Q6 (38): box beside "a. True." (left, channel 10) carries script 35 (go to marker(1)); box beside "b. False." (right, channel 9) script 44 (cross, marker(2)). Correct frame 39 ticks True. Prompt member 131. Explanation member 235; the answer document also gives "True".',
      edits: ['"Bipolar electrosurgery in safer" corrected to "is safer" (as in the 1998 answer document).'],
    },
    {
      n: 7, doc: 8, type: 'choice',
      prompt: 'Laparoscopic electrosurgery requires more care on the part of the surgeon for the following reasons.',
      options: [
        { key: 'a', text: 'The limited field of view.' },
        { key: 'b', text: 'Capacitively-coupled currents.' },
        { key: 'c', text: 'Direct-coupled currents.' },
        { key: 'd', text: 'All of the above.' },
      ],
      answer: 'd',
      explanation: 'Because of the limited field of view, the surgeon cannot see the effects of direct-coupling. Furthermore the laparoscope acts as a cylindrical capacitor.',
      evidence: 'Frame Q7 (43): boxes a/b/c/d carry scripts 44/43/34/35; 35 = go to marker(1). Correct frame 44 ticks box d. Text members 140-144. Explanation member 236.',
    },
    {
      n: 8, doc: 9, type: 'choice',
      prompt: 'Capacitive coupling is a failure mode in laparoscopic electrosurgery. In capacitive coupling, the ability to induce a current between two conductive plates is increased by the high frequencies of the applied voltage and the large area of the cannula. The best configuration to use is:',
      options: [
        { key: 'a', text: 'Metal anchor / metal cannula.' },
        { key: 'b', text: 'Metal anchor / non-conducting cannula.' },
        { key: 'c', text: 'Non-conducting anchor / metal cannula.' },
      ],
      answer: 'a',
      explanation: 'Metal / metal allows the capacitive current to be dispersed, through the anchor, over the entire abdominal wall.',
      evidence: 'Frame Q8 (48): boxes a/b/c carry scripts 35/43/34; 35 = go to marker(1). Correct frame 49 ticks box a. Text members 151-154 (channel 8 references member 155, absent from the cast: nothing visible). Explanation member 237.',
    },
    {
      n: 9, doc: 10, type: 'truefalse',
      prompt: 'Surgical masks are designed to stop airborne viruses (size: 0.002 - 0.04 µm diameter) and most other smoke particles. True or False?',
      answer: false,
      explanation: 'False. Smoke particles, that generally have diameters less than 1mm, will pass through surgical masks.',
      evidence: 'Frame Q9 (53): box beside "a. True." (left) carries script 44 (cross, marker(2)); box beside "b. False." (right) script 35 (go to marker(1)). Correct frame 54 ticks False. Prompt member 161 with the unit glyph overlaid from member 239 (channel 31). Explanation member 238 (member 240 is an identical unused copy).',
      edits: ['The micro sign: member 161 leaves a gap before "m" that a separate one-letter member (239, "u", white, channel 31) fills on screen as a stand-in for µ; shown as "0.04 µm". The explanation keeps "1mm" as on screen and in the 1998 answer document.'],
    },
    {
      n: 10, doc: 11, type: 'truefalse',
      prompt: 'Capacitive currents can be totally eliminated. True or False?',
      answer: false,
      explanation: 'False. However, their effects can be minimized such that they are rendered harmless.',
      evidence: 'Frame Q10 (58): box beside "a. True." (left) carries script 44 (cross, marker(2)); box beside "b. False." (right) script 35 (go to marker(1)). Correct frame 59 ticks False. Prompt member 162. Explanation member 246.',
      edits: ['"can minimized" corrected to "can be minimized".'],
    },
    {
      n: 11, doc: 12, type: 'choice',
      prompt: 'A surgeon notices that cutting effect from the ESU is much poorer than at the beginning of the procedure, despite the fact no settings have been changed on the unit. They should:',
      options: [
        { key: 'a', text: 'Increase the output power setting such that the desired cutting performance is restored.' },
        { key: 'b', text: 'Attempt to coagulate tissue to determine if the COAG mode is also affected.' },
        { key: 'c', text: 'Check the condition of the entire circuit path, especially the dispersive electrode.' },
      ],
      answer: 'c',
      explanation: 'A slight discontinuity may be present in the circuit. Increasing the power could cause patient burns. Check the unit thoroughly before continuing.',
      evidence: 'Frame Q11 (63): boxes a/b/c carry scripts 44/43/35; 35 = go to marker(1). Correct frame 64 ticks box c. Text members 176-179. Explanation member 247.',
    },
    {
      n: 12, doc: 13, type: 'choice',
      prompt: 'Electrosurgery can produce interference with other devices. Which devices in the OR can be affected by electrosurgery?',
      options: [
        { key: 'a', text: 'Pacemakers, ECG monitors, pulse oximeters.' },
        { key: 'b', text: 'Video endoscopy systems, ECG monitors, pacemakers.' },
        { key: 'c', text: 'Video endoscopy systems, ECG monitors, pacemakers, pulse oximeters.' },
        { key: 'd', text: 'Any electrical or electronic device.' },
      ],
      answer: 'd',
      explanation: 'ESUs generate radio-frequency signals that induce noise in circuits. However, most modern medical equipment is designed to shield its circuitry to avoid any malfunction.',
      evidence: 'Frame Q12 (68): boxes a/b/c/d carry scripts 44/43/34/35; 35 = go to marker(1). Correct frame 69 ticks box d. Text members 184-188 (183 and 221 are unused drafts). Explanation member 248.',
    },
    {
      n: 13, doc: 1, type: 'choice',
      prompt: 'Recall that the bioheat equation shows that electrical conductivity affects the amount of heat generated. The amount of power necessary to have the same cutting effect in fatty tissue as in muscle is:',
      options: [
        { key: 'a', text: 'Higher.' },
        { key: 'b', text: 'Lower.' },
      ],
      answer: 'a',
      explanation: 'The fatty tissue has less water content, and therefore will not conduct current as well as the muscle.',
      evidence: 'Frame Q13 (5): boxes a/b carry scripts 35/43; 35 = go to marker(1). Correct frame 6 ticks box a. Text members 75-77. Explanation member 229.',
    },
  ],
};

export default exam;
