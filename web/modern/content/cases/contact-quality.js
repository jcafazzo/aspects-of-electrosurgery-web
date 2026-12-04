import { original } from './_original.js';

// Operating Room video case "contact-quality" (#/case/contact-quality):
// "Contact quality monitors" (catalog id or.safe.contact), module "The
// electrosurgical environment". Case-module contract: see AUTHORING.md.
//
// The 1998 run (NEXT order):
//
//   CLIN46  VCR monitor, OR15.mov (11.0 s)                    gcontactquality 0 -> 1
//   CLIN47  OR scene: whiteboard text + "Dislodged return electrode" label;
//           narration "10-2"; then "Click on the electrode to continue"
//           (sprite 37, script m96: mouseDown -> go to frame 15); after the
//           click the ESU power display and the green light flash (film loops
//           "30 flash", "green flash") while "10-3a" and then "10-3b" play;
//           frame 21 = the same board with glossary links (E2 x2, D3).
//   CLIN47A whiteboard text, narration "cl10-2a"
//   CLIN48  VCR monitor, OR27.mov (40.9 s)                    gcontactquality 1 -> 2
//   -> CLIN49 (Alternate ground site burns)
//
// The case keeps that order. CLIN47 was ONE screen: it is one chapter with
// its three clips (case `snds`) and the original gate: after "10-2" the player
// stops and asks "Click on the electrode to continue" (the 1998 sprite 37 is
// the active electrode, the pencil); the click plays "10-3a" and "10-3b" while
// the power display and the green light flash. The OR scene is the 1998 screen
// itself (img/contact-quality_clin47*.png: lossless 640x480 captures of the
// faithful rebuild, CLIN47 frames 10 and 15, cropped below the board; the two
// small patches are the lit display and lamp, shown steady before the click
// and blinking after it; the film loops' exact on/off rhythm is approximated).
// CLIN47A links "dispersive electrodes" to D3, as in 1998.

// On-screen text: verbatim from CLIN47 #79/#83 and CLIN47A #40/#42. Unused
// cast left out: CLIN47 #72 ("Most modern units have the ability ...", not in
// the score), CLIN47 #45 "10-4" (34.9 s, an audio copy of the OR27 soundtrack,
// not in the score), CLIN47A #41 ("Though these high peak voltages ...",
// a leftover member, not in the score).
// Captions: whisper.cpp (small.en) drafts, re-timed from word timestamps and
// silence detection, proofread against the on-screen text.

export default {
  id: 'contact-quality',
  topicId: 'or.safe.contact',
  movies: ['CLIN46', 'CLIN47', 'CLIN47A', 'CLIN48'],
  standfirst: 'What happens when the dispersive electrode loses contact: the contact quality alarm, the risk at a small contact area, and why a monitor never replaces careful placement, in two clips of 1998 operating-room footage with the original narration.',
  cardImage: 'img/contact-quality_pad.jpg',

  chapters: [
    {
      id: 'or15', kind: 'video', movie: 'CLIN46', title: 'The contact quality alarm',
      source: 'OR15.mov', src: 'OR15.mp4', w: 320, h: 240, dur: 11.0,
      captions: [
        [2.4, 6.7, 'If an appropriate connection is not found between the dispersive plate and the patient,'],
        [6.8, 10.9, 'an alarm will sound and the electrosurgical current is disabled.'],
      ],
    },
    {
      id: 'clin47', kind: 'narration', movie: 'CLIN47', title: 'Dislodged return electrode',
      snds: [
        { snd: 'f9fbb99f8c46661f.wav', dur: 3.855, source: '10-2',
          captions: [[0.3, 3.6, 'In this example, the dispersive plate has become dislodged.']] },
        { snd: '9de5f1f50ecd0f4e.wav', dur: 11.146, source: '10-3a',
          captions: [
            [0.1, 1.7, 'Without this safety monitor,'],
            [1.9, 5.4, 'this small contact area would thereby increase the current density'],
            [5.6, 8.8, 'and the temperature build-up at the dispersive electrode site,'],
            [8.9, 11.0, 'placing the patient at risk of thermal injury.'],
          ] },
        { snd: '4a7ac93f535cc80b.wav', dur: 9.59, source: '10-3b',
          captions: [
            [0.2, 3.1, 'Some electrosurgical units, especially older ones,'],
            [3.2, 6.4, 'do not monitor the contact quality of the dispersive pad.'],
            [6.85, 9.5, 'In this case, extra care should be taken.'],
          ] },
      ],
      text: [
        { at: 0, body: 'Over the course of a procedure, the [electrode] can become dislodged if the patient has been moved around. The [electrode] adhesive material may also be defective. Improper prepping of the skin can also inhibit contact with [dispersive pad].' },
      ],
      // 1998 sprite 37 (script #96: mouseDown -> go to frame 15).
      gate: { at: 3.855, prompt: 'Click on the electrode to continue', label: 'The active electrode: click to continue', target: { x: 55, y: 0, w: 18, h: 34 } },
      beats: [[0, 'lit', 3.9], [3.9, 'flash']],
      scene: original({
        w: 640, h: 315,
        base: [{ img: 'img/contact-quality_clin47.png', x: 0, y: 0, w: 640, h: 315 }],
        overlays: [
          { at: 'lit', layers: [{ img: 'img/contact-quality_clin47-power.png', x: 252, y: 196, w: 35, h: 22 }, { img: 'img/contact-quality_clin47-light.png', x: 33, y: 262, w: 25, h: 23 }] },
          { at: 'flash', blink: 0.5, layers: [{ img: 'img/contact-quality_clin47-power.png', x: 252, y: 196, w: 35, h: 22 }, { img: 'img/contact-quality_clin47-light.png', x: 33, y: 262, w: 25, h: 23 }] },
        ],
        caption: 'Original 1998 screen · CLIN47',
        alt: 'The 1998 operating-room scene',
      }),
      alt: 'The 1998 operating-room scene: the patient on the table, the electrosurgical unit with its power display at 30 and a green light, the pencil-shaped active electrode above the patient, and the dispersive pad hanging loose from the leg, labelled "Dislodged return electrode".',
    },
    {
      id: 'clin47a', kind: 'narration', movie: 'CLIN47A', title: 'Single use only',
      source: 'cl10-2a', snd: '5d8fc867701a814b.wav', dur: 9.723,
      captions: [
        [0.1, 3.5, 'Do not reuse disposable dispersive electrodes.'],
        [3.7, 9.3, 'Neither the inner conductive gel nor the insulation are intended for multiple use.'],
      ],
      // 1998: "dispersive electrodes" linked to TERMS D3.
      text: [
        { at: 0, body: 'Do not reuse disposable [[dispersive electrodes|D3]]. Neither the inner conductive gel nor the insulation are intended for multiple use.' },
      ],
    },
    {
      id: 'or27', kind: 'video', movie: 'CLIN48', title: 'Dried gel and visual checks',
      source: 'OR27.mov', src: 'OR27.mp4', w: 320, h: 240, dur: 40.867,
      captions: [
        [6.2, 8.3, 'Contact quality will also be reduced'],
        [8.4, 11.8, 'if the conductive gel in the dispersive electrode has dried out.'],
        [12.5, 15.9, 'In this case, the current density would become highly uneven.'],
        [16.9, 20.4, 'The contact quality monitor can also detect such an occurrence.'],
        [21.2, 25.6, 'If, however, the electrosurgical unit does not have a contact quality monitor,'],
        [25.8, 30.5, 'it is imperative to visually inspect the electrode often over the course of a procedure.'],
        [31.4, 34.6, 'Furthermore, the presence of a contact quality monitor'],
        [34.8, 37.8, 'does not diminish the importance of correct electrode placement.'],
        [38.5, 40.8, 'Follow the manufacturer’s instructions.'],
      ],
    },
  ],

  // Key points: the on-screen text of the topic, verbatim (CLIN47, CLIN47A).
  keyPoints: [
    { chapter: 'clin47', at: 0, text: 'Over the course of a procedure, the electrode can become dislodged if the patient has been moved around. The electrode adhesive material may also be defective. Improper prepping of the skin can also inhibit contact with dispersive pad.' },
    { chapter: 'clin47a', at: 0, text: 'Do not reuse disposable dispersive electrodes. Neither the inner conductive gel nor the insulation are intended for multiple use.' },
  ],

  // The 1998 glossary links of CLIN47 (texthighlight: sprites 18-19 -> E2,
  // sprite 20 -> D3) and CLIN47A (D3); definitions from content/glossary.js.
  glossary: [
    { code: 'E2', term: 'electrode' },
    { code: 'D3', term: 'dispersive pad' },
  ],
};
