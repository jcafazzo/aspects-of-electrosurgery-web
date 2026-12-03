import { Player } from './player.js';
import { BrowserHost, setBgMode } from './host.js';

const $ = id => document.getElementById(id);
const qs = new URLSearchParams(location.search);
setBgMode(qs.has('bg'));
const stage = $('stage');
const statusEl = $('status');
let player = null;

const host = new BrowserHost(stage, {
  debug: qs.has('debug'),
  noTransitions: qs.has('notrans'),
  muted: qs.has('mute'),
  speed: +(qs.get('speed') || 1),
  status: s => { statusEl.textContent = s; },
  onAlert: s => showMsg(s),
  onQuit: () => showMsg('The program has ended.', () => location.reload()),
  keyboard: $('kbd'),
  onFrame: p => { if (qs.has('debug')) statusEl.textContent = `${p.movie.name} · frame ${p.frame}${p.paused ? ' · paused' : ''}`; },
});

function showMsg(text, then) {
  $('msgText').textContent = text;
  $('msgOverlay').classList.remove('hidden');
  $('msgOk').onclick = () => { $('msgOverlay').classList.add('hidden'); if (then) then(); };
  $('msgOk').focus();
}

async function start() {
  $('startOverlay').classList.add('hidden');
  host.unlock(); // inside the tap, so later narration and video may start on their own
  stage.focus();
  player = new Player(host);
  host.player = player;
  window.aes = {
    player, host,
    // test helpers: stage-coordinate input and a compact state dump
    move: (x, y) => player.post({ type: 'mousemove', x, y }),
    click: (x, y, hold = 150) => new Promise(r => { player.post({ type: 'mousemove', x, y }); setTimeout(() => { player.post({ type: 'mousedown', x, y }); setTimeout(() => { player.post({ type: 'mouseup', x, y }); r(true); }, hold); }, 120); }),
    key: k => player.post({ type: 'keydown', key: k, keyCode: 0 }),
    type: s => { for (const c of s) player.post({ type: 'keydown', key: c, keyCode: 0 }); },
    state: () => ({ movie: player.movie && player.movie.name, frame: player.frame, paused: player.paused, wait: player.frameDelay, focus: player.focusCh, logs: host.logs.splice(0).filter(l => l[0] !== 'put').slice(-12) }),
    sprites: () => player.sprites.map((s, i) => s.member ? [i, s.member, (player.movie.members.get(s.member) || {}).type, (player.movie.members.get(s.member) || {}).name || '', s.x, s.y, s.w, s.h, s.ink, s.script, s.visible ? '' : 'hid', ((player.movie.members.get(s.member) || {}).text || '').slice(0, 40)].join(' ') : null).filter(Boolean),
  };
  // Default: intro and welcome videos, then the main menu as a guest. ?original plays the 1998 intro, install and CME sign-in.
  const original = qs.has('original');
  const SKIP = new Set(['AES1A', 'AES2', 'AES3', 'PASSWORD', 'START']);
  if (!original) player.redirect = n => SKIP.has(n.toUpperCase().replace(/\.DIR$/, '')) ? 'MENU' : null;
  const movie = (qs.get('m') || 'INTRO').toUpperCase();
  const f = qs.get('f');
  const frame = f ? (/^\d+$/.test(f) ? +f : f) : 1;
  if (qs.get('m') || !original) {
    // sensible defaults when deep-linking past the sign-in movie
    const g = player.interp.globals;
    g.set('gusername', 'Dear Viewer'); g.set('gwhataestoread', 'c:\\Aes\\1.txt'); g.set('gcarrypassword', 'Browsing No CME');
  }
  await player.start(movie, frame);
}

$('btnStart').addEventListener('click', start);
$('btnMute').addEventListener('click', e => {
  const m = !host.muted; host.setMuted(m);
  e.currentTarget.textContent = m ? 'Sound off' : 'Sound on'; e.currentTarget.setAttribute('aria-pressed', String(m));
});
$('btnFull').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); });
$('btnMenu').addEventListener('click', () => { if (player && player.movie) player.go(1, 'menu'); });
if (qs.has('mute')) { $('btnMute').textContent = 'Sound off'; $('btnMute').setAttribute('aria-pressed', 'true'); }
if (qs.has('autostart')) start();

// On-screen keyboard: text typed into the hidden input is forwarded as key presses.
const kbd = $('kbd');
kbd.addEventListener('beforeinput', e => {
  if (!player) return;
  e.preventDefault();
  if (e.inputType === 'deleteContentBackward') player.post({ type: 'keydown', key: '\b', keyCode: 51 });
  else if (e.inputType === 'insertLineBreak') player.post({ type: 'keydown', key: '\r', keyCode: 36 });
  else if (e.data) for (const c of e.data) player.post({ type: 'keydown', key: c, keyCode: 0 });
});
kbd.addEventListener('keydown', e => { if (player && e.key === 'Enter') { e.preventDefault(); player.post({ type: 'keydown', key: '\r', keyCode: 36 }); } });
if (!document.fullscreenEnabled && !document.webkitFullscreenEnabled) $('btnFull').hidden = true;
