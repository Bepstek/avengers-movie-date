/**
 * Procedural Cinema-Grade Audio Synthesizer
 * Generates 100% original stereo 16-bit PCM WAV tracks for Howler.js playback.
 */
import fs from "node:fs";
import path from "node:path";

const SAMPLE_RATE = 44100;
const OUT_DIR = path.resolve(process.cwd(), "public/audio");
fs.mkdirSync(OUT_DIR, { recursive: true });

function writeWavStereo(filename, left, right) {
  const numSamples = left.length;
  const byteRate = SAMPLE_RATE * 2 * 2;
  const dataSize = numSamples * 2 * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(2, 22); // Stereo
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(4, 32); // Block align
  buffer.writeUInt16LE(16, 34); // Bits per sample
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(path.join(OUT_DIR, filename), buffer);
  console.log(`Generated public/audio/${filename} (${(buffer.length / 1024).toFixed(1)} KB)`);
}

function softClip(x) {
  return Math.tanh(x);
}

function envADSR(t, total, a, d, s, r) {
  if (t < 0 || t > total) return 0;
  if (t < a) return t / a;
  if (t < a + d) return 1 - ((t - a) / d) * (1 - s);
  if (t > total - r) return s * Math.max(0, (total - t) / r);
  return s;
}

function makeLoopable(left, right, fadeSec = 1.5) {
  const fadeSamples = Math.floor(fadeSec * SAMPLE_RATE);
  const n = left.length;
  for (let i = 0; i < fadeSamples; i++) {
    const w = i / fadeSamples;
    const endIdx = n - fadeSamples + i;
    left[i] = left[i] * w + left[endIdx] * (1 - w);
    right[i] = right[i] * w + right[endIdx] * (1 - w);
  }
  return [left.subarray(0, n - fadeSamples), right.subarray(0, n - fadeSamples)];
}

// Seeded deterministic PRNG for reproducible atmospheric noise
function createRng(seed = 42) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 0xffffffff) * 2 - 1;
  };
}

function generateAmbientVoid() {
  const dur = 15.5;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rand = createRng(101);
  let lpL = 0;
  let lpR = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const swell = 0.65 + 0.35 * Math.sin(2 * Math.PI * t * 0.14);
    const sub = Math.sin(2 * Math.PI * 55 * t) * 0.32 + Math.sin(2 * Math.PI * 82.41 * t) * 0.14;
    const padL =
      Math.sin(2 * Math.PI * 110.2 * t + Math.sin(t * 0.4)) * 0.11 +
      Math.sin(2 * Math.PI * 164.81 * t) * 0.08 +
      Math.sin(2 * Math.PI * 220 * t) * 0.05;
    const padR =
      Math.sin(2 * Math.PI * 109.8 * t + Math.cos(t * 0.38)) * 0.11 +
      Math.sin(2 * Math.PI * 165.1 * t) * 0.08 +
      Math.sin(2 * Math.PI * 219.6 * t) * 0.05;

    lpL = lpL * 0.985 + rand() * 0.015;
    lpR = lpR * 0.985 + rand() * 0.015;

    L[i] = softClip((sub + padL * swell + lpL * 0.35) * 0.65);
    R[i] = softClip((sub + padR * swell + lpR * 0.35) * 0.65);
  }
  const [lOut, rOut] = makeLoopable(L, R, 1.5);
  writeWavStereo("ambient-void.wav", lOut, rOut);
}

function generateStudioIntro() {
  const dur = 16.5;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rand = createRng(2026);
  let lpL = 0;
  let lpR = 0;

  // Chord progression during Phase 3 (9.5s - 14.5s): D minor heroic cadence
  const chordTimes = [
    { start: 9.2, end: 11.1, notes: [73.42, 146.83, 220.0, 293.66, 349.23, 440.0] },
    { start: 11.1, end: 12.7, notes: [58.27, 116.54, 174.61, 233.08, 293.66, 349.23] },
    { start: 12.7, end: 14.6, notes: [73.42, 146.83, 220.0, 293.66, 369.99, 440.0] },
  ];

  // Comic montage pulse hits (2.8s - 9.2s)
  const montageBeats = [2.8, 3.6, 4.35, 5.05, 5.7, 6.3, 6.85, 7.35, 7.8, 8.2, 8.58, 8.92];

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    let sL = 0;
    let sR = 0;

    // Phase 1: Atmospheric sub drone + airy mist
    const p1Env = envADSR(t, 16.2, 1.2, 1.0, 0.85, 2.2);
    const subFreq = t < 9.2 ? 55 + (t / 9.2) * 18.42 : 73.42;
    const sub = Math.sin(2 * Math.PI * subFreq * t) * 0.25 * p1Env;
    sL += sub;
    sR += sub;

    // Phase 2: Accelerating comic page whooshes & rising tension pulse
    if (t >= 2.6 && t <= 9.6) {
      const progress = (t - 2.6) / 7.0;
      const tensionFreq = 146.83 * Math.pow(2, progress * 0.5);
      const pulse = 0.5 + 0.5 * Math.sin(2 * Math.PI * (2 + progress * 5) * t);
      sL += Math.sin(2 * Math.PI * tensionFreq * t) * 0.08 * progress * pulse;
      sR += Math.sin(2 * Math.PI * (tensionFreq * 1.004) * t) * 0.08 * progress * pulse;

      for (let b = 0; b < montageBeats.length; b++) {
        const dt = t - montageBeats[b];
        if (dt >= 0 && dt < 0.35) {
          const hitEnv = Math.exp(-dt * 12);
          const pan = b % 2 === 0 ? 0.72 : 0.28;
          const thump = Math.sin(2 * Math.PI * (95 - dt * 140) * dt) * hitEnv * 0.35;
          const whoosh = rand() * Math.sin((dt / 0.35) * Math.PI) * 0.22;
          sL += (thump + whoosh) * (1 - pan * 0.5);
          sR += (thump + whoosh) * (0.5 + pan * 0.5);
        }
      }
    }

    // Phase 3: Heroic Studio Logo brass/strings swell
    for (const ch of chordTimes) {
      if (t >= ch.start && t <= ch.end + 1.2) {
        const dt = t - ch.start;
        const cEnv = envADSR(dt, ch.end - ch.start + 1.2, 0.35, 0.3, 0.8, 1.1);
        for (let k = 0; k < ch.notes.length; k++) {
          const f = ch.notes[k];
          // Rich saw-like brass/string harmonics
          const toneL =
            Math.sin(2 * Math.PI * f * t) * 0.5 +
            Math.sin(2 * Math.PI * f * 2 * t) * 0.25 +
            Math.sin(2 * Math.PI * f * 3 * t) * 0.12;
          const toneR =
            Math.sin(2 * Math.PI * (f * 1.003) * t + 0.2) * 0.5 +
            Math.sin(2 * Math.PI * (f * 2.002) * t) * 0.25 +
            Math.sin(2 * Math.PI * (f * 3.001) * t) * 0.12;
          const weight = 0.09 / (1 + k * 0.12);
          sL += toneL * weight * cEnv;
          sR += toneR * weight * cEnv;
        }
      }
    }

    // Dramatic impact at logo lock (9.35s) and final blackout hit (14.4s)
    for (const hitT of [9.35, 14.4]) {
      const dt = t - hitT;
      if (dt >= 0 && dt < 2.2) {
        const boom = Math.sin(2 * Math.PI * (62 * Math.exp(-dt * 1.4) + 32) * dt) * Math.exp(-dt * 1.9);
        const shimmer = Math.sin(2 * Math.PI * 880 * dt) * Math.exp(-dt * 4.5) * 0.08;
        sL += boom * 0.45 + shimmer;
        sR += boom * 0.45 - shimmer * 0.7;
      }
    }

    // Filtered cinematic room air
    lpL = lpL * 0.96 + rand() * 0.04;
    lpR = lpR * 0.96 + rand() * 0.04;
    sL += lpL * 0.09 * p1Env;
    sR += lpR * 0.09 * p1Env;

    L[i] = softClip(sL * 0.85);
    R[i] = softClip(sR * 0.85);
  }

  writeWavStereo("studio-intro.wav", L, R);
}

function generateDoomsdayTheme() {
  const dur = 17.5;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rand = createRng(303);
  let lpL = 0;
  let lpR = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    // Deep brooding D minor / Phrygian cinematic pulse
    const pulse = 0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.sin(2 * Math.PI * t * 0.75), 2);
    const sub = Math.sin(2 * Math.PI * 36.71 * t) * 0.34 + Math.sin(2 * Math.PI * 73.42 * t) * 0.18;
    const fifth = Math.sin(2 * Math.PI * 110.0 * t + Math.sin(t * 0.5) * 0.3) * 0.13 * pulse;
    const minorSecond = Math.sin(2 * Math.PI * 155.56 * t) * 0.06 * (0.5 + 0.5 * Math.sin(t * 0.4));
    const brassL =
      (Math.sin(2 * Math.PI * 73.42 * t) + 0.45 * Math.sin(2 * Math.PI * 146.83 * t) + 0.2 * Math.sin(2 * Math.PI * 220.2 * t)) *
      0.1 *
      pulse;
    const brassR =
      (Math.sin(2 * Math.PI * 73.65 * t) + 0.45 * Math.sin(2 * Math.PI * 147.1 * t) + 0.2 * Math.sin(2 * Math.PI * 219.7 * t)) *
      0.1 *
      pulse;

    lpL = lpL * 0.98 + rand() * 0.02;
    lpR = lpR * 0.98 + rand() * 0.02;

    L[i] = softClip((sub + fifth + minorSecond + brassL + lpL * 0.28) * 0.72);
    R[i] = softClip((sub + fifth - minorSecond * 0.5 + brassR + lpR * 0.28) * 0.72);
  }
  const [lOut, rOut] = makeLoopable(L, R, 1.5);
  writeWavStereo("doomsday-theme.wav", lOut, rOut);
}

function generateRomanticCinema() {
  const dur = 17.5;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);

  // Warm romantic cinema progression: Fmaj9 -> Cmaj9 -> Dm9 -> Bbmaj7 (4s each)
  const chords = [
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
    [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
    [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
  ];

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const chordIdx = Math.floor((t % 16) / 4);
    const localT = t % 4;
    const chord = chords[chordIdx];
    const smoothChordEnv = Math.sin((localT / 4) * Math.PI) * 0.35 + 0.65;

    let sL = 0;
    let sR = 0;

    // Warm string pad
    for (let k = 0; k < chord.length; k++) {
      const f = chord[k];
      const vibrato = 1 + 0.002 * Math.sin(2 * Math.PI * 4.5 * t + k);
      sL += Math.sin(2 * Math.PI * f * vibrato * t) * 0.075 * smoothChordEnv;
      sR += Math.sin(2 * Math.PI * f * (vibrato * 1.002) * t + 0.4) * 0.075 * smoothChordEnv;
    }

    // Gentle piano/harp cinema arpeggio
    const stepDur = 0.5;
    const step = Math.floor(localT / stepDur);
    const stepT = localT - step * stepDur;
    const arpNote = chord[step % chord.length] * (step >= 4 ? 2 : 1);
    const pluckEnv = Math.exp(-stepT * 4.2) * (1 - Math.exp(-stepT * 120));
    const pluck = (Math.sin(2 * Math.PI * arpNote * stepT) + 0.25 * Math.sin(2 * Math.PI * arpNote * 2 * stepT)) * pluckEnv * 0.14;
    const pan = 0.35 + 0.3 * Math.sin(step * 0.9);
    sL += pluck * (1 - pan);
    sR += pluck * pan;

    // Warm bass foundation
    const bass = Math.sin(2 * Math.PI * (chord[0] * 0.5) * t) * 0.18;
    L[i] = softClip((sL + bass) * 0.8);
    R[i] = softClip((sR + bass) * 0.8);
  }
  const [lOut, rOut] = makeLoopable(L, R, 1.5);
  writeWavStereo("romantic-cinema.wav", lOut, rOut);
}

function generateSfxPageWhoosh() {
  const dur = 0.42;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rand = createRng(404);
  let prev = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const u = t / dur;
    const env = Math.sin(u * Math.PI) * Math.exp(-u * 1.6);
    const cutoff = 0.05 + 0.35 * Math.sin(u * Math.PI);
    prev = prev + cutoff * (rand() - prev);
    const sweep = Math.sin(2 * Math.PI * (180 + u * 520) * t) * 0.15 * env;
    L[i] = softClip((prev * 0.75 * env + sweep) * (1 - u * 0.4));
    R[i] = softClip((prev * 0.75 * env + sweep) * (0.6 + u * 0.4));
  }
  writeWavStereo("sfx-page-whoosh.wav", L, R);
}

function generateSfxBraamImpact() {
  const dur = 2.8;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rand = createRng(505);
  let lp = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const hit = Math.exp(-t * 1.65);
    const freq = 58 * Math.exp(-t * 0.7) + 34;
    const sub = Math.sin(2 * Math.PI * freq * t) * 0.65 * hit;
    const braam =
      (Math.sin(2 * Math.PI * 73.42 * t) +
        0.55 * Math.sin(2 * Math.PI * 146.83 * t) +
        0.35 * Math.sin(2 * Math.PI * 220.25 * t) +
        0.2 * Math.sin(2 * Math.PI * 293.66 * t)) *
      0.24 *
      Math.exp(-t * 1.15) *
      (1 - Math.exp(-t * 35));
    lp = lp * 0.92 + rand() * 0.08;
    const crack = lp * Math.exp(-t * 9) * 0.6;
    L[i] = softClip((sub + braam + crack) * 0.9);
    R[i] = softClip((sub + braam * 0.96 - crack * 0.5) * 0.9);
  }
  writeWavStereo("sfx-braam-impact.wav", L, R);
}

function generateSfxUiBlip() {
  const dur = 0.2;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const f = t < 0.08 ? 1046.5 : 1396.9;
    const env = Math.exp(-t * 22) * (1 - Math.exp(-t * 400));
    const sig = (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 2 * t)) * env * 0.35;
    L[i] = sig;
    R[i] = sig * 0.95;
  }
  writeWavStereo("sfx-ui-blip.wav", L, R);
}

function generateSfxUiConfirm() {
  const dur = 0.75;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const freqs = [523.25, 659.25, 783.99, 1046.5];

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    let s = 0;
    for (let k = 0; k < freqs.length; k++) {
      const start = k * 0.07;
      if (t >= start) {
        const dt = t - start;
        s += Math.sin(2 * Math.PI * freqs[k] * dt) * Math.exp(-dt * 6) * 0.22;
      }
    }
    L[i] = softClip(s);
    R[i] = softClip(s * 0.98);
  }
  writeWavStereo("sfx-ui-confirm.wav", L, R);
}

function generateSfxCelebration() {
  const dur = 3.4;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const sparkleNotes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98, 2093.0];

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    // Deep emotional sub-impact
    const boom = Math.sin(2 * Math.PI * (65 * Math.exp(-t * 1.8) + 38) * t) * Math.exp(-t * 1.6) * 0.55;
    // Warm golden chord bloom
    const bloomEnv = envADSR(t, dur, 0.25, 0.6, 0.55, 1.4);
    const padL =
      (Math.sin(2 * Math.PI * 261.63 * t) +
        Math.sin(2 * Math.PI * 329.63 * t) +
        Math.sin(2 * Math.PI * 392.0 * t) +
        Math.sin(2 * Math.PI * 493.88 * t)) *
      0.1 *
      bloomEnv;
    const padR =
      (Math.sin(2 * Math.PI * 262.1 * t) +
        Math.sin(2 * Math.PI * 330.1 * t) +
        Math.sin(2 * Math.PI * 391.4 * t) +
        Math.sin(2 * Math.PI * 494.3 * t)) *
      0.1 *
      bloomEnv;

    // Ascending golden chimes
    let chimeL = 0;
    let chimeR = 0;
    for (let k = 0; k < sparkleNotes.length; k++) {
      const st = 0.12 + k * 0.11;
      if (t >= st) {
        const dt = t - st;
        const c = Math.sin(2 * Math.PI * sparkleNotes[k] * dt) * Math.exp(-dt * 3.1) * 0.14;
        const p = k / (sparkleNotes.length - 1);
        chimeL += c * (1 - p * 0.6);
        chimeR += c * (0.4 + p * 0.6);
      }
    }

    L[i] = softClip((boom + padL + chimeL) * 0.85);
    R[i] = softClip((boom + padR + chimeR) * 0.85);
  }
  writeWavStereo("sfx-celebration.wav", L, R);
}

function generateSfxTransition() {
  const dur = 1.1;
  const n = Math.floor(dur * SAMPLE_RATE);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rand = createRng(606);
  let prev = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const u = t / dur;
    const env = Math.pow(Math.sin(u * Math.PI), 1.4);
    const cutoff = 0.03 + 0.25 * env;
    prev = prev + cutoff * (rand() - prev);
    const tone = Math.sin(2 * Math.PI * (70 + u * u * 260) * t) * env * 0.25;
    L[i] = softClip((prev * 0.6 * env + tone) * 0.85);
    R[i] = softClip((prev * 0.6 * env + tone * 0.95) * 0.85);
  }
  writeWavStereo("sfx-transition.wav", L, R);
}

generateAmbientVoid();
generateStudioIntro();
generateDoomsdayTheme();
generateRomanticCinema();
generateSfxPageWhoosh();
generateSfxBraamImpact();
generateSfxUiBlip();
generateSfxUiConfirm();
generateSfxCelebration();
generateSfxTransition();
console.log("All original cinematic audio tracks generated.");
