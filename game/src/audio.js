// Tiny WebAudio synth for feedback sounds: a soft pop on a find, a low
// thud on a miss, a chime arpeggio on level clear. No audio files needed.

let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

export function playFind(combo = 1) {
  const base = 520 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.14, 'sine', 0.2);
  tone(base * 1.5, 0.06, 0.2, 'sine', 0.16);
}

export function playMiss() {
  tone(160, 0, 0.18, 'triangle', 0.2);
  tone(110, 0.04, 0.22, 'triangle', 0.14);
}

export function playHint() {
  tone(880, 0, 0.12, 'sine', 0.1);
  tone(1174, 0.09, 0.16, 'sine', 0.08);
}

export function playTick() {
  tone(1050, 0, 0.05, 'square', 0.045);
}

export function playClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.32, 'sine', 0.16));
}

export function playTimeUp() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.16));
}
