// "Heat transfer" (module intro, catalog id hall.heat.intro): lesson module for
// #/lesson/heat-transfer. Contract: AUTHORING.md.
//
// Source: 1998 Director movie LEC25 (the module header "Heat transfer in circuits
// and biological systems"). The screen showed the simple circuit (voltage
// source, current path, resistive element) while the frame animation Flow1-5
// ran current around the loop and Resgl6a-e made the resistive element glow
// red; narration 18-1, then the slide text. A second sound, "circ_sus"
// (64c1505b5ce9267a, 3.5 s, sound channel 2 at reduced volume), is a looping
// hum effect with no speech: not used (narration clips play one after another;
// the glow animation carries the same idea).
// Caption from whisper (small.en) word timings, proofread. Clip-local seconds.

import { custom } from '../../lib/scenes.js';

const clips = {
  c18_1: { snd: '11c5caa73ff994d4.wav', dur: 4.505, movie: 'LEC25', label: '18-1',
    cues: [[0.0, 4.48, 'A portion of the electrical energy of this circuit can be transformed into heat.']],
    beats: [[0.0, 'flow'], [0.69, 'energy'], [3.09, 'heat'], [4.3, 'text']] },
};

// The circuit (viewBox 960x540), drawn in the style of the circuit lesson.
const loop = 'M300 238 C300 140 720 132 720 236 L720 352 C720 456 300 450 300 360 Z';
function heatCircuit() {
  return custom({
    mount(el) {
      el.classList.add('ht-scene');
      const shimmer = [0, 1, 2, 3, 4].map((i) => `<path class="ht-shim" style="--i:${i}" d="M${704 + i * 8} 236 c-14 -22 14 -40 0 -62 s14 -40 0 -62"/>`).join('');
      el.innerHTML = `<svg class="sc-svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="ht-glass" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#3fd0bd" stop-opacity=".55"/><stop offset=".55" stop-color="#0f6f66" stop-opacity=".55"/><stop offset="1" stop-color="#062b27" stop-opacity=".9"/></radialGradient>
          <linearGradient id="ht-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5ebdf"/><stop offset="1" stop-color="#0b6157"/></linearGradient>
          <linearGradient id="ht-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a343b"/><stop offset=".35" stop-color="#5d6b73"/><stop offset=".7" stop-color="#3a464e"/><stop offset="1" stop-color="#1e262c"/></linearGradient>
          <linearGradient id="ht-hot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a1a0c"/><stop offset=".35" stop-color="#ff6a2b"/><stop offset=".55" stop-color="#ffd36b"/><stop offset=".75" stop-color="#ff5a2a"/><stop offset="1" stop-color="#6b140a"/></linearGradient>
          <radialGradient id="ht-halo"><stop offset="0" stop-color="#ff7a3d" stop-opacity=".75"/><stop offset=".5" stop-color="#ff4b3a" stop-opacity=".28"/><stop offset="1" stop-color="#ff4b3a" stop-opacity="0"/></radialGradient>
        </defs>
        <path class="ht-wire ht-wire--shadow" d="${loop}"/><path class="ht-wire" d="${loop}"/>
        <path class="ht-dots" d="${loop}"/>
        <g class="ht-src">
          <rect x="286" y="226" width="28" height="22" rx="5" fill="#9aa8ae"/><rect x="286" y="350" width="28" height="22" rx="5" fill="#9aa8ae"/>
          <circle cx="300" cy="299" r="66" fill="#06201d"/><circle cx="300" cy="299" r="66" fill="url(#ht-glass)" stroke="url(#ht-rim)" stroke-width="2.5"/>
          <path d="M254 299 C270 255 286 255 300 299 S330 343 346 299" fill="none" stroke="#f5b83a" stroke-width="6" stroke-linecap="round"/>
        </g>
        <circle class="ht-halo" cx="720" cy="296" r="150" fill="url(#ht-halo)"/>
        <g class="ht-res">
          <rect x="714" y="210" width="12" height="30" rx="3" fill="#9aa8ae"/><rect x="714" y="352" width="12" height="30" rx="3" fill="#9aa8ae"/>
          <rect x="690" y="232" width="60" height="128" rx="18" fill="url(#ht-metal)" stroke="rgb(255 255 255 / .14)"/>
          <rect class="ht-res__hot" x="690" y="232" width="60" height="128" rx="18" fill="url(#ht-hot)"/>
          <g class="ht-bands"><rect x="690" y="254" width="60" height="9" fill="#c99a4a"/><rect x="690" y="276" width="60" height="9" fill="#2fc0ab"/><rect x="690" y="298" width="60" height="9" fill="#8a6bd8"/><rect x="690" y="330" width="60" height="9" fill="#d65b5b"/></g>
        </g>
        <g class="ht-shims">${shimmer}</g>
        <g class="ht-lab">
          <text x="214" y="290" text-anchor="end">voltage</text><text x="214" y="318" text-anchor="end">source</text>
          <text x="774" y="290">resistive</text><text x="774" y="318">element</text>
          <text x="510" y="122" text-anchor="middle">current path</text>
          <text class="ht-lab--heat" x="720" y="96" text-anchor="middle">heat</text>
        </g>
      </svg>`;
    },
  });
}

export default {
  id: 'heat-transfer',
  progressId: 'hall.heat.intro',
  css: new URL('./heat-transfer.css', import.meta.url).href,
  sourceNote: 'Narration and on-screen text from the 1998 disc (LEC25). Caption transcribed from the original audio; circuit redrawn from the original screen.',
  glossary: {},
  clips,
  steps: [
    {
      id: 'heat', movie: 'LEC25', title: 'Electrical energy into heat', heading: 'Heat transfer in circuits and biological systems',
      clips: ['c18_1'],
      scene: heatCircuit(),
      // 1998 text (edits: none; "effect" is the original's word).
      slide: [{ text: 'This is known as resistive heating and there are a number of factors that effect the amount of energy that is transformed into heat.', at: 'text' }],
      alt: 'A simple circuit: a voltage source drives current around the current path through a resistive element. As the narration says the energy is transformed into heat, the resistive element glows red-hot and heat shimmers rise from it.',
    },
  ],
};
