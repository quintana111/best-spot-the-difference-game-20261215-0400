// audio.js — every sound is synthesised with WebAudio; no audio files.
// A soft chime on a find, a low buzz on a miss, a rising arpeggio on a win,
// and a quiet click for buttons.

let audioCtx = null;
let muted = false;

export function ensureAudio() {
  if (!audioCtx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    } catch (e) {
      audioCtx = null;
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

export function setMuted(value) {
  muted = !!value;
}

export function isMuted() {
  return muted;
}

function tone(freq, startAt, duration, type, volume) {
  if (muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startAt);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startAt);
  gain.gain.exponentialRampToValueAtTime(volume || 0.12, ctx.currentTime + startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startAt + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startAt);
  osc.stop(ctx.currentTime + startAt + duration + 0.05);
}

export function playFindChime() {
  tone(659.25, 0, 0.28, 'sine', 0.14);
  tone(987.77, 0.07, 0.34, 'sine', 0.12);
  tone(1318.5, 0.14, 0.4, 'triangle', 0.08);
}

export function playWrongBuzz() {
  tone(164.81, 0, 0.22, 'sawtooth', 0.05);
  tone(138.59, 0.05, 0.26, 'sawtooth', 0.05);
}

export function playClick() {
  tone(520, 0, 0.07, 'triangle', 0.06);
}

export function playHintSound() {
  tone(880, 0, 0.16, 'sine', 0.07);
  tone(1174.66, 0.1, 0.2, 'sine', 0.06);
}

export function playWinArpeggio() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((freq, i) => tone(freq, i * 0.11, 0.42, 'triangle', 0.11));
}

export function playLevelClear() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => tone(freq, i * 0.1, 0.32, 'sine', 0.1));
}
