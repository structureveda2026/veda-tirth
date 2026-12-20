"use client";

/**
 * Vedic Audio Engine (Web Audio API)
 * Synthesizes sacred temple bell (घंटी), shankh (शंख), and thali chimes
 * Zero external audio assets, works instantly, zero latency.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export const playTempleBell = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Harmonic frequencies of a traditional brass temple bell (घंटी)
    const harmonics = [
      { freq: 587.33, gain: 0.35, decay: 1.8 }, // D5
      { freq: 880.0, gain: 0.25, decay: 1.5 },  // A5
      { freq: 1174.66, gain: 0.18, decay: 1.2 }, // D6
      { freq: 1760.0, gain: 0.1, decay: 0.9 },   // A6
      { freq: 2349.32, gain: 0.05, decay: 0.6 }, // D7
    ];

    harmonics.forEach(({ freq, gain, decay }) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      // Small frequency shimmer for metallic resonance
      osc.frequency.exponentialRampToValueAtTime(freq * 0.998, now + decay);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(gain, now + 0.008);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + decay);
    });
  } catch {
    // Graceful fallback if audio is blocked
  }
};

export const playShankhChime = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "sawtooth";
    // Authentic conch breath envelope: starts deep, rises, resonates
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(246.94, now + 0.4);
    osc.frequency.linearRampToValueAtTime(220, now + 1.6);

    // Low-pass filter to give warm organic conch resonance
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(450, now);
    filter.Q.setValueAtTime(4, now);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.2, now + 0.3);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 2.0);
  } catch {
    // Ignore error
  }
};

export const playPaymentSuccessTone = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Uplifting ascending chime (C5 -> E5 -> G5 -> C6) + warm bell shimmer
    const notes = [
      { freq: 523.25, start: 0, decay: 0.45, gain: 0.22 },
      { freq: 659.25, start: 0.09, decay: 0.5, gain: 0.22 },
      { freq: 783.99, start: 0.18, decay: 0.6, gain: 0.24 },
      { freq: 1046.5, start: 0.27, decay: 1.25, gain: 0.28 },
    ];

    notes.forEach(({ freq, start, decay, gain }) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + start);

      gainNode.gain.setValueAtTime(0.0001, now + start);
      gainNode.gain.linearRampToValueAtTime(gain, now + start + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + start + decay);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + decay);
    });
  } catch {
    // Graceful fallback if audio is blocked
  }
};

export const playAuspiciousClick = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(987.77, now); // B5 pure bell tone
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.15);

    gainNode.gain.setValueAtTime(0.12, now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  } catch {
    // Ignore error
  }
};
