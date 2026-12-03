// localStorage-backed completion store. Keys are catalog ids
// (e.g. 'hall.circuit.ohms', 'exam.lab', 'lab.model'). Values are records
// { done: boolean, at: epoch ms, score?: number } so the quiz can store a score.

const KEY = 'aes2026.progress.v1';

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export function createProgress() {
  let state = load();
  const listeners = new Set();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep in memory */ }
    listeners.forEach((fn) => fn(state));
  };
  // Another tab changed progress.
  addEventListener('storage', (e) => { if (e.key === KEY) { state = load(); listeners.forEach((fn) => fn(state)); } });

  return {
    /** Full record for an id, or undefined. */
    get: (id) => state[id],
    /** True if the id is marked done. */
    isDone: (id) => !!state[id]?.done,
    /** Mark an id done (default) or not done; `extra` is merged (e.g. { score: 0.8 }). */
    set(id, done = true, extra = {}) {
      state[id] = { ...state[id], ...extra, done: !!done, at: Date.now() };
      save();
    },
    /** Count of done ids among `ids`. */
    count: (ids) => ids.reduce((n, id) => n + (state[id]?.done ? 1 : 0), 0),
    /** Fraction 0..1 of done ids among `ids`. */
    ratio: (ids) => (ids.length ? ids.reduce((n, id) => n + (state[id]?.done ? 1 : 0), 0) / ids.length : 0),
    /** Subscribe to changes; returns an unsubscribe function. */
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    reset() { state = {}; save(); },
    all: () => ({ ...state }),
  };
}
