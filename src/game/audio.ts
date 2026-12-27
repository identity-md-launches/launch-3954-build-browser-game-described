// Every sound is made here from oscillators and noise: the belt's motor and
// rollers, a small tune that keeps time with the belt, and an effect for each
// thing that happens. All of it runs into the kit's output.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'step' | 'whiff' | 'jam' | 'restart' | 'meatball' | 'built' | 'fail' | 'edge' | 'raised' | 'passed' | 'close' | 'best';

export interface SoundState {
  /** How fast the belt runs now against its speed at the start. 0 is standing still. */
  belt: number;
  /** 0 to 1: how far the run has sped up. */
  progress: number;
  /** 0 to 1: how far the worth of a bookcase has been raised. It adds a voice to the tune. */
  heat: number;
  /** The tune plays only while a run is on. */
  tune: boolean;
}

export interface Sound {
  update(state: SoundState): void;
  play(name: SoundName): void;
  /** A part goes home: each step of the bookcase is a note higher than the last. A late grab rings. */
  placed(step: number, late: boolean): void;
}

const C = 130.81;
const note = (n: number): number => C * Math.pow(2, n / 12);
const CLIMB = [12, 14, 16, 19, 21, 24];
const BASS = [0, -99, 0, 7, -99, 0, 10, 7, 5, -99, 5, 12, -99, 5, 3, 2];
const TUNE = [24, -99, 28, -99, 31, -99, 28, 24, 29, -99, 33, -99, 31, 29, 28, 26];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const bus = ctx.createGain();
  bus.gain.value = 0.8;
  bus.connect(out);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

  // The belt: a motor under a filter and the hiss of rubber over rollers.
  const motor = ctx.createOscillator();
  motor.type = 'sawtooth';
  motor.frequency.value = 40;
  const motorFilter = ctx.createBiquadFilter();
  motorFilter.type = 'lowpass';
  motorFilter.frequency.value = 220;
  const motorGain = ctx.createGain();
  motorGain.gain.value = 0;
  motor.connect(motorFilter).connect(motorGain).connect(bus);
  motor.start();
  const hiss = ctx.createBufferSource();
  hiss.buffer = noise;
  hiss.loop = true;
  const hissFilter = ctx.createBiquadFilter();
  hissFilter.type = 'bandpass';
  hissFilter.frequency.value = 500;
  hissFilter.Q.value = 0.6;
  const hissGain = ctx.createGain();
  hissGain.gain.value = 0;
  hiss.connect(hissFilter).connect(hissGain).connect(bus);
  hiss.start();

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, attack = 0.005) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(bus);
    osc.start(start);
    osc.stop(start + length + 0.03);
  };
  const puff = (kind: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number) => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.setValueAtTime(from, start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, to), start + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peak, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    node.connect(filter).connect(gain).connect(bus);
    node.start(start, Math.random());
    node.stop(start + length + 0.03);
  };

  let beat = 0;
  let nextAt = 0;
  return {
    update(state) {
      const now = ctx.currentTime;
      const run = Math.min(3, state.belt);
      motorGain.gain.setTargetAtTime(run > 0.02 ? 0.05 + run * 0.018 : 0, now, 0.06);
      motor.frequency.setTargetAtTime(28 + run * 17, now, 0.08);
      hissGain.gain.setTargetAtTime(Math.min(0.09, run * 0.035), now, 0.06);
      hissFilter.frequency.setTargetAtTime(350 + run * 420, now, 0.1);
      if (!state.tune || run < 0.3) { nextAt = 0; return; }
      if (nextAt < now) nextAt = now + 0.02;
      const length = 60 / (112 + state.progress * 72) / 4;
      while (nextAt < now + 0.12) {
        const i = beat % 16;
        const bass = BASS[i];
        const lead = TUNE[(i + (beat % 64 >= 32 ? 8 : 0)) % 16];
        if (bass > -50) tone('triangle', note(bass - 12), note(bass - 12), nextAt, length * 1.7, 0.16);
        if (lead > -50 && beat % 32 >= 8) tone('square', note(lead), note(lead), nextAt, length * 0.9, 0.018);
        if (i % 4 === 0) tone('sine', 120, 45, nextAt, 0.12, 0.26);
        if (i % 4 === 2) puff('highpass', 7000, 6000, nextAt, 0.035, 0.05);
        if (i % 8 === 4) puff('bandpass', 1900, 1400, nextAt, 0.09, 0.09);
        // A streak is heard: quick notes over the top, more of them the more a bookcase is worth.
        if (state.heat > 0.2 && i % (state.heat > 0.7 ? 1 : 2) === 0) tone('triangle', note(CLIMB[beat % 6] + 24), note(CLIMB[beat % 6] + 24), nextAt, length * 0.7, 0.02 + state.heat * 0.025);
        beat += 1;
        nextAt += length;
      }
    },
    placed(step, late) {
      const now = ctx.currentTime + 0.004;
      puff('lowpass', 1500, 180, now, 0.09, 0.4);
      tone('sine', 210, 90, now, 0.09, 0.32);
      const pitch = note(CLIMB[Math.min(CLIMB.length - 1, step)] + 12);
      tone('triangle', pitch, pitch, now + 0.03, 0.26, 0.16);
      if (!late) return;
      tone('square', pitch * 2, pitch * 2, now + 0.05, 0.16, 0.05);
      tone('sine', pitch * 1.5, pitch * 3, now + 0.02, 0.22, 0.1);
    },
    play(name) {
      const now = ctx.currentTime + 0.004;
      if (name === 'step') {
        puff('bandpass', 900, 1700, now, 0.05, 0.12);
      } else if (name === 'whiff') {
        puff('bandpass', 1600, 500, now, 0.12, 0.16);
        tone('sine', 130, 100, now, 0.07, 0.1);
      } else if (name === 'edge') {
        tone('sine', 95, 60, now, 0.09, 0.22);
      } else if (name === 'raised') {
        [24, 31, 36, 40].forEach((n, i) => tone('square', note(n), note(n), now + 0.06 + i * 0.045, 0.16, 0.05));
        puff('highpass', 3000, 9000, now, 0.3, 0.09);
      } else if (name === 'passed') {
        puff('bandpass', 700, 260, now, 0.22, 0.16);
      } else if (name === 'close') {
        puff('bandpass', 2400, 400, now, 0.26, 0.4);
        tone('sine', 520, 260, now, 0.2, 0.1);
      } else if (name === 'best') {
        [31, 36, 40, 43, 48].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.2 + i * 0.07, 0.45, 0.1));
      } else if (name === 'jam') {
        tone('sawtooth', 150, 70, now, 0.5, 0.22);
        tone('square', 159, 62, now, 0.45, 0.12);
        puff('lowpass', 2600, 140, now, 0.5, 0.6);
        for (const t of [0.42, 0.72]) tone('square', 392, 392, now + t, 0.16, 0.05);
      } else if (name === 'restart') {
        tone('sine', 90, 240, now, 0.4, 0.16, 0.1);
      } else if (name === 'meatball') {
        tone('sine', 300, 900, now, 0.16, 0.24);
        [19, 24, 28].forEach((n, i) => tone('triangle', note(n + 12), note(n + 12), now + 0.08 + i * 0.05, 0.2, 0.1));
      } else if (name === 'built') {
        [24, 28, 31, 36].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.1 + i * 0.055, 0.5, 0.12));
        tone('sine', 65, 65, now + 0.1, 0.4, 0.26);
        // The motor winding up a step.
        tone('sawtooth', 70, 190, now + 0.1, 0.5, 0.05, 0.12);
      } else if (name === 'fail') {
        [19, 15, 12, 7].forEach((n, i) => tone('triangle', note(n), note(n - 0.6), now + i * 0.2, 0.7, 0.18, 0.02));
        tone('sawtooth', 70, 24, now, 1.3, 0.12, 0.05);
      }
    },
  };
}
