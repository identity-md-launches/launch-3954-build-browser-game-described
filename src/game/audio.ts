// Every sound is made here from oscillators and noise, and runs into the kit's
// output. Four beds never stop while the game is up: the air of the hall, the
// belt's motor and rollers, a passing forklift, and the music. The music keeps
// time with the belt and adds a voice with each stretch of a run: drums and
// bass, then chords, then the tune, then runs of quick notes for a streak. In a
// jam it is muffled until the belt starts again. Effects sit in a hall's echo
// and come from the side they happen on.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'step' | 'whiff' | 'jam' | 'restart' | 'meatball' | 'built' | 'fail' | 'edge' | 'raised' | 'passed' | 'close' | 'best' | 'landed' | 'warn';

export interface SoundState {
  /** How fast the belt runs now against its speed at the start. 0 is standing still. */
  belt: number;
  /** 0 to 1: how far the run has sped up. */
  progress: number;
  /** 0 to 1: how far the worth of a bookcase has been raised. */
  heat: number;
  /** run: the full music. title: chords alone. after: the hall by itself, then chords. */
  scene: 'run' | 'after' | 'title';
  /** 0 to 1: how near a meatball is, and how near the forklift is. */
  rolling: number;
  truck: number;
  stopped: boolean;
}

export interface Sound {
  update(state: SoundState): void;
  /** side: -1 left to 1 right. */
  play(name: SoundName, side: number, loud?: number): void;
  /** A part goes home: each step of the bookcase is a note higher than the last. A late grab rings. */
  placed(step: number, late: boolean, side: number): void;
}

const C = 130.81;
const note = (n: number): number => C * Math.pow(2, n / 12);
const REST = -99;
const CLIMB = [12, 14, 16, 19, 21, 24];
/** Four bars, a chord to each: C, A minor, F, G. */
const ROOTS = [0, -3, 5, 7];
const CHORDS = [[12, 16, 19, 23], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]];
const BASS = [0, REST, 0, 12, REST, 0, REST, 12, 0, REST, 0, REST, 12, REST, 7, 12];
const STABS = [REST, REST, 1, REST, REST, 1, REST, REST, REST, REST, 1, REST, REST, 1, REST, 1];
const TUNES = [
  [28, REST, 31, REST, 28, REST, 26, 24, REST, 24, 26, REST, 28, REST, REST, REST],
  [28, REST, 33, REST, 31, REST, 28, 26, REST, 24, 26, REST, 24, REST, REST, REST],
  [29, REST, 33, REST, 36, REST, 33, 31, REST, 29, 31, REST, 33, REST, 31, REST],
  [31, REST, 35, REST, 38, REST, 35, 33, 31, REST, 35, REST, 31, REST, 26, REST],
];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const gain = (value: number, to: AudioNode): GainNode => { const node = ctx.createGain(); node.gain.value = value; node.connect(to); return node; };

  // Everything meets in a compressor, so that a jam on top of the music stays clean.
  const press = ctx.createDynamicsCompressor();
  press.threshold.value = -14;
  press.ratio.value = 5;
  press.attack.value = 0.004;
  press.release.value = 0.16;
  press.connect(gain(1.55, out));

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

  // The hall's echo: noise that dies away, duller as it goes.
  const echoLength = Math.floor(ctx.sampleRate * 1.7);
  const tail = ctx.createBuffer(2, echoLength, ctx.sampleRate);
  for (let side = 0; side < 2; side += 1) {
    const line = tail.getChannelData(side);
    let smooth = 0;
    for (let i = 0; i < echoLength; i += 1) {
      const t = i / echoLength;
      smooth += ((Math.random() * 2 - 1) - smooth) * (0.7 - t * 0.6);
      line[i] = smooth * Math.pow(1 - t, 2.6) * (i < ctx.sampleRate * 0.012 ? 0.2 : 1);
    }
  }
  const echo = ctx.createConvolver();
  echo.buffer = tail;
  echo.connect(gain(0.5, press));

  const beds = gain(0.9, press);
  const effects = gain(0.95, press);
  effects.connect(gain(0.22, echo));
  const musicTone = ctx.createBiquadFilter();
  musicTone.type = 'lowpass';
  musicTone.frequency.value = 9000;
  musicTone.Q.value = 0.4;
  const music = gain(0.6, musicTone);
  musicTone.connect(press);
  musicTone.connect(gain(0.12, echo));

  const loop = (kind: BiquadFilterType, frequency: number, q: number): { filter: BiquadFilterNode; level: GainNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const level = gain(0, beds);
    source.connect(filter).connect(level);
    source.start(0, Math.random());
    return { filter, level };
  };
  const drone = (type: OscillatorType, frequency: number, cut: number): { osc: OscillatorNode; filter: BiquadFilterNode; level: GainNode } => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = frequency;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cut;
    const level = gain(0, beds);
    osc.connect(filter).connect(level);
    osc.start();
    return { osc, filter, level };
  };

  // ---- the beds ------------------------------------------------------------
  const air = loop('lowpass', 240, 0.3);
  air.level.gain.value = 0.11;
  const lamps = drone('triangle', 100, 400);
  lamps.level.gain.value = 0.014;
  const motor = drone('sawtooth', 40, 220);
  const whine = drone('triangle', 180, 900);
  const hiss = loop('bandpass', 500, 0.6);
  const rumble = loop('lowpass', 130, 1.2);
  const truck = drone('sawtooth', 52, 170);

  // ---- voices --------------------------------------------------------------
  const tone = (to: AudioNode, type: OscillatorType, from: number, end: number, start: number, length: number, peak: number, attack = 0.005) => {
    const osc = ctx.createOscillator();
    const level = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (end !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, end), start + length);
    level.gain.setValueAtTime(0.0001, start);
    level.gain.exponentialRampToValueAtTime(peak, start + attack);
    level.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(level).connect(to);
    osc.start(start);
    osc.stop(start + length + 0.03);
  };
  const puff = (to: AudioNode, kind: BiquadFilterType, from: number, end: number, start: number, length: number, peak: number, q = 1) => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, end), start + length);
    const level = ctx.createGain();
    level.gain.setValueAtTime(peak, start);
    level.gain.exponentialRampToValueAtTime(0.0001, start + length);
    node.connect(filter).connect(level).connect(to);
    node.start(start, Math.random());
    node.stop(start + length + 0.03);
  };
  /** Where an effect sits: a side, and how loud. It is let go once the effect is over. */
  const spot = (side: number, loud = 1): AudioNode => {
    const pan = ctx.createStereoPanner();
    pan.pan.value = Math.max(-0.8, Math.min(0.8, side));
    pan.connect(gain(loud, effects));
    return pan;
  };
  /** A struck board: a short knock with two notes of its own. */
  const knock = (to: AudioNode, at: number, pitch: number, weight: number) => {
    puff(to, 'bandpass', pitch * 5, pitch * 3, at, 0.05, 0.5 * weight, 1.4);
    tone(to, 'sine', pitch * 1.5, pitch, at, 0.11, 0.4 * weight, 0.002);
    tone(to, 'triangle', pitch * 2.76, pitch * 2.6, at, 0.05, 0.16 * weight, 0.002);
  };

  // ---- music ---------------------------------------------------------------
  let beat = 0;
  let nextAt = 0;
  let quietUntil = 0;
  const bar = (at: number, length: number, state: SoundState) => {
    const i = beat % 16;
    const phrase = Math.floor(beat / 16) % 4;
    const chord = CHORDS[phrase];
    if (state.scene !== 'run') {
      // Soft chords while nothing is asked of the player.
      if (i === 0) for (const n of chord) tone(music, 'triangle', note(n), note(n), at, length * 15, 0.055, 0.5);
      if (i % 4 === 2) { const n = chord[(i >> 2) % 4] + 12; tone(music, 'sine', note(n), note(n), at, length * 5, 0.05, 0.01); }
      if (i === 8) tone(music, 'triangle', note(ROOTS[phrase] - 12), note(ROOTS[phrase] - 12), at, length * 7, 0.1, 0.05);
      return;
    }
    const level = state.progress;
    const fill = beat % 64 >= 60;
    const bass = BASS[i];
    if (bass !== REST) {
      const n = ROOTS[phrase] + bass - 24;
      tone(music, 'triangle', note(n), note(n), at, length * 1.6, 0.34);
      tone(music, 'sawtooth', note(n + 12), note(n + 12), at, length * 0.9, 0.035);
    }
    if (i % 4 === 0 || (level > 0.35 && i === 14)) { tone(music, 'sine', 150, 42, at, 0.16, 0.6, 0.002); puff(music, 'lowpass', 900, 200, at, 0.02, 0.18); }
    if (i % 8 === 4 || (fill && i % 2 === 1)) { puff(music, 'bandpass', 2100, 1500, at, 0.12, 0.26, 0.8); tone(music, 'triangle', 230, 170, at, 0.07, 0.12, 0.002); }
    if (i % 2 === 0 || level > 0.3) puff(music, 'highpass', 8000, 7000, at, i % 4 === 2 ? 0.07 : 0.025, i % 4 === 2 ? 0.1 : 0.05);
    if (STABS[i] !== REST && (level > 0.05 || beat >= 32)) for (const n of chord) tone(music, 'square', note(n + 12), note(n + 12), at, length * 0.8, 0.018);
    const lead = TUNES[phrase][i];
    if (lead !== REST && beat >= 64) {
      tone(music, 'square', note(lead), note(lead), at, length * 1.7, 0.034, 0.008);
      if (level > 0.45) tone(music, 'triangle', note(lead + 12), note(lead + 12), at, length * 1.4, 0.045, 0.008);
    }
    // A streak is heard: quick notes over the top, more of them the more a bookcase is worth.
    if (state.heat > 0.15 && i % (state.heat > 0.6 ? 1 : 2) === 0) { const n = chord[beat % 4] + 24; tone(music, 'triangle', note(n), note(n), at, length * 0.75, 0.03 + state.heat * 0.04); }
  };

  /** Now and then something far off in the hall. */
  let nextFar = 6;
  const farOff = (at: number, lively: boolean) => {
    nextFar = at + 7 + Math.random() * 9;
    const where = spot(Math.random() * 1.6 - 0.8, lively ? 0.12 : 0.2);
    const what = Math.random();
    if (what < 0.4) { knock(where, at, 95, 1); knock(where, at + 0.13, 80, 0.7); } else if (what < 0.7) {
      // The hall's chime, before an announcement nobody hears.
      [19, 16, 12].forEach((n, i) => tone(where, 'sine', note(n + 12), note(n + 12), at + i * 0.32, 1.1, 0.3, 0.01));
    } else for (let i = 0; i < 4; i += 1) tone(where, 'square', 1050, 1050, at + i * 0.42, 0.2, 0.05, 0.01);
  };

  return {
    update(state) {
      const now = ctx.currentTime;
      const run = Math.min(4, state.belt);
      const on = run > 0.02 ? 1 : 0;
      const back = state.scene === 'run' ? 1 : 0.55;
      motor.level.gain.setTargetAtTime(on * (0.07 + run * 0.02) * back, now, 0.06);
      motor.osc.frequency.setTargetAtTime(28 + run * 15, now, 0.09);
      motor.filter.frequency.setTargetAtTime(170 + run * 70, now, 0.1);
      whine.level.gain.setTargetAtTime(on * Math.min(0.022, run * 0.006) * back, now, 0.08);
      whine.osc.frequency.setTargetAtTime(120 + run * 130, now, 0.12);
      hiss.level.gain.setTargetAtTime(Math.min(0.11, run * 0.036) * back, now, 0.06);
      hiss.filter.frequency.setTargetAtTime(350 + run * 420, now, 0.1);
      rumble.level.gain.setTargetAtTime(state.rolling * state.rolling * 0.7 * on, now, 0.08);
      truck.level.gain.setTargetAtTime(state.truck * 0.075 * back, now, 0.2);
      truck.osc.frequency.setTargetAtTime(48 + state.truck * 12, now, 0.3);
      if (now > nextFar) farOff(now + 0.05, state.scene === 'run');

      // Muffled while the belt stands, clear again as it runs up.
      musicTone.frequency.setTargetAtTime(state.stopped && state.scene !== 'title' ? 260 : state.scene === 'run' ? 9500 : 2600, now, state.stopped ? 0.05 : 0.35);
      if (state.scene === 'after' && nextAt > 0 && quietUntil < now) { nextAt = 0; quietUntil = now + 2.2; }
      if (now < quietUntil && state.scene === 'after') return;
      if (nextAt < now) { nextAt = now + 0.03; beat -= beat % 16; }
      const length = 60 / (state.scene === 'run' ? 112 + state.progress * 72 : 84) / 4;
      while (nextAt < now + 0.12) {
        bar(nextAt, length, state);
        beat += 1;
        nextAt += length;
      }
    },
    placed(step, late, side) {
      const now = ctx.currentTime + 0.004;
      const to = spot(side);
      // A side panel knocks low, a shelf higher, and the back panel flaps.
      if (step < 2) knock(to, now, 150, 1); else if (step < 5) knock(to, now, 235, 0.9); else for (let i = 0; i < 3; i += 1) knock(to, now + i * 0.032, 185 - i * 14, 0.75 - i * 0.2);
      const pitch = note(CLIMB[Math.min(CLIMB.length - 1, step)] + 12);
      tone(to, 'triangle', pitch, pitch, now + 0.03, 0.3, 0.2);
      tone(to, 'sine', pitch * 2, pitch * 2, now + 0.03, 0.18, 0.06);
      if (!late) return;
      tone(to, 'square', pitch * 2, pitch * 2, now + 0.05, 0.16, 0.055);
      tone(to, 'sine', pitch * 1.5, pitch * 3, now + 0.02, 0.22, 0.12);
      puff(to, 'highpass', 5000, 9000, now + 0.02, 0.14, 0.1);
    },
    play(name, side, loud = 1) {
      const now = ctx.currentTime + 0.004;
      const to = spot(side, loud);
      if (name === 'step') {
        puff(to, 'bandpass', 700, 1700, now, 0.07, 0.2);
        tone(to, 'sine', 170, 120, now + 0.03, 0.05, 0.1);
      } else if (name === 'whiff') {
        puff(to, 'bandpass', 1600, 500, now, 0.12, 0.22);
        tone(to, 'sine', 130, 100, now, 0.07, 0.14);
      } else if (name === 'edge') {
        tone(to, 'sine', 95, 60, now, 0.09, 0.3);
        puff(to, 'lowpass', 600, 200, now, 0.05, 0.2);
      } else if (name === 'raised') {
        [24, 31, 36, 40].forEach((n, i) => { tone(to, 'square', note(n), note(n), now + 0.06 + i * 0.045, 0.16, 0.055); tone(to, 'sine', note(n + 12), note(n + 12), now + 0.06 + i * 0.045, 0.3, 0.05); });
        puff(to, 'highpass', 3000, 9000, now, 0.3, 0.1);
      } else if (name === 'passed') {
        puff(to, 'bandpass', 700, 260, now, 0.26, 0.24);
      } else if (name === 'close') {
        puff(to, 'bandpass', 2400, 400, now, 0.28, 0.5);
        tone(to, 'sine', 520, 260, now, 0.2, 0.14);
      } else if (name === 'warn') {
        for (const t of [0, 0.13]) tone(to, 'square', 784, 784, now + t, 0.075, 0.06);
      } else if (name === 'best') {
        [31, 36, 40, 43, 48].forEach((n, i) => { tone(to, 'triangle', note(n), note(n), now + 0.2 + i * 0.07, 0.5, 0.12); tone(to, 'sine', note(n + 12), note(n + 12), now + 0.2 + i * 0.07, 0.4, 0.05); });
      } else if (name === 'jam') {
        // Metal, boards and the buzzer.
        tone(to, 'sine', 110, 32, now, 0.5, 0.7, 0.003);
        tone(to, 'sawtooth', 150, 70, now, 0.5, 0.2);
        for (const ratio of [1, 1.47, 2.09, 2.56]) tone(to, 'square', 211 * ratio, 205 * ratio, now, 0.4, 0.045, 0.002);
        puff(to, 'lowpass', 3200, 140, now, 0.55, 0.7);
        for (let i = 0; i < 5; i += 1) knock(to, now + 0.12 + i * 0.09 + Math.random() * 0.05, 110 + Math.random() * 130, 0.6 - i * 0.09);
        for (const t of [0.42, 0.72]) { tone(to, 'square', 392, 392, now + t, 0.18, 0.06); tone(to, 'square', 311, 311, now + t, 0.18, 0.05); }
      } else if (name === 'restart') {
        tone(to, 'sine', 90, 240, now, 0.4, 0.2, 0.1);
        tone(to, 'sawtooth', 45, 120, now, 0.5, 0.06, 0.15);
        puff(to, 'bandpass', 300, 1200, now, 0.4, 0.12);
      } else if (name === 'meatball') {
        tone(to, 'sine', 300, 900, now, 0.16, 0.3);
        puff(to, 'lowpass', 900, 200, now, 0.08, 0.5);
        [19, 24, 28, 31].forEach((n, i) => tone(to, 'triangle', note(n + 12), note(n + 12), now + 0.08 + i * 0.05, 0.24, 0.13));
      } else if (name === 'built') {
        [24, 28, 31, 36].forEach((n, i) => { tone(to, 'triangle', note(n), note(n), now + 0.1 + i * 0.055, 0.6, 0.15); tone(to, 'square', note(n), note(n), now + 0.1 + i * 0.055, 0.2, 0.025); });
        tone(to, 'sine', 75, 55, now + 0.08, 0.4, 0.4);
        puff(to, 'highpass', 4000, 9000, now + 0.1, 0.35, 0.09);
        // The motor winding up a step.
        tone(to, 'sawtooth', 70, 190, now + 0.1, 0.5, 0.06, 0.12);
      } else if (name === 'landed') {
        tone(to, 'sine', 100, 48, now, 0.16, 0.4, 0.002);
        knock(to, now, 120, 0.5);
        // The books, one after another.
        for (let i = 0; i < 9; i += 1) puff(to, 'bandpass', 900 + Math.random() * 700, 600, now + 0.12 + i * 0.05, 0.035, 0.13, 2);
      } else if (name === 'fail') {
        [19, 15, 12, 7].forEach((n, i) => { tone(to, 'triangle', note(n), note(n - 0.6), now + i * 0.2, 0.8, 0.22, 0.02); tone(to, 'sawtooth', note(n - 12), note(n - 12.6), now + i * 0.2, 0.5, 0.05, 0.02); });
        tone(to, 'sawtooth', 70, 24, now, 1.3, 0.16, 0.05);
        puff(to, 'highpass', 2600, 500, now + 0.75, 1.1, 0.12);
      }
    },
  };
}
