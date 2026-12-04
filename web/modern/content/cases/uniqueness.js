// "Uniqueness": video case for #/case/uniqueness (catalog id or.lap.unique).
// Case-module contract: AUTHORING.md section 6.
//
// Source: the single 1998 movie CLIN67, a VCR-monitor screen that plays
// OR17.mov (320x240, 1498 ticks = 24.967 s) with play/pause/rewind/forward
// controls (the 2026 player provides those). startMovie sets gunique 0 -> 1,
// the NEXT frame sets it to 2 (complete) and continues to CLIN68 "Insulation
// failure"; BACK returns to CLIN66. CLIN67 has no on-screen text, no narration
// member and no interaction besides the VCR buttons, so the case is one video
// chapter. Captions transcribed locally (whisper.cpp, small.en) from the clip
// soundtrack and proofread against a word-timed second pass.

export default {
  id: 'uniqueness',
  topicId: 'or.lap.unique',
  movies: ['CLIN67'],
  standfirst: 'What makes laparoscopy unique: the surgeon’s limited field of view, and burns that can occur outside it, in one clip of 1998 footage with the original narration.',

  chapters: [
    {
      id: 'or17',
      kind: 'video',
      movie: 'CLIN67',
      title: 'What makes laparoscopy unique?',
      source: 'OR17.mov',
      src: 'OR17.mp4',
      w: 320, h: 240,
      dur: 24.967,
      captions: [
        [0.1, 1.9, 'What makes laparoscopy unique?'],
        [2.0, 7.95, 'The primary difference between laparoscopy and open electrosurgical laparotomy techniques'],
        [8.0, 10.95, 'is the surgeon’s limited field of view.'],
        [11.0, 16.95, 'If care is not taken, burns can occur unintentionally outside the field of view'],
        [17.0, 22.25, 'and may not be detected until the occurrence of post-operative complications'],
        [22.25, 24.9, 'such as peritonitis.'],
      ],
    },
  ],

  keyPoints: [],
  glossary: [],
  backdrop: 'img/uniqueness_tower.jpg',
  cardImage: 'img/laparoscopy_tray.jpg',
};
