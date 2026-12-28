// The kit has one line for notices, and four things want it: the controls at
// the start, the first low sign, how worth is built, and every jam. This keeps
// them from talking over each other: a jam speaks at once, the first low sign
// holds the line until it has gone by, and the word on worth waits its turn.
import type { InputState, Kit } from '../platform/kit/types';
import type { JamCause, Sim } from './sim';
import { GRAB_Z, SIGN_HIT } from './tuning';

type Topic = 'controls' | 'sign' | 'worth' | 'jam';
type Device = InputState['device'];

const CONTROLS: Record<Device, string> = {
  touch: 'Drag on the left to change lane. Tap Grab as the part crosses the yellow line.',
  gamepad: 'Left stick changes lane. Press A as the part crosses the yellow line.',
  keyboard: 'A and D change lane. Press Space or click as the part crosses the yellow line.',
};
const CONTROLS_SECONDS = 5;
const SIGN_SECONDS = 4;
const WORTH_SECONDS = 5.5;
const JAM_SECONDS = 2.6;
/** How far ahead, in seconds of belt, the first low sign is pointed out. */
const SIGN_LEAD = 3.2;
/** Cut off sooner than this, the word on worth has not been read, and comes again. */
const READ_SECONDS = 3;
/** Late grabs that show the player has worked worth out alone. */
const LEARNED = 3;

export class Notices {
  private topic: Topic | null = null;
  private left = 0;
  private up = 0;
  private controlsDue = false;
  private controlsFor: Device = 'keyboard';
  private worthDue = false;
  /** The low sign being pointed out. */
  private sign = 0;
  /** These two are explained once, and count as told only when there was time to read them. */
  private toldSign = false;
  private toldWorth = false;

  constructor(private readonly kit: Kit) {}

  /** A run begins. The kit has already cleared the line. */
  reset(controls: boolean): void {
    this.topic = null;
    this.left = 0;
    this.worthDue = false;
    this.controlsDue = controls;
  }

  /** A bookcase is done: say how to make the next ones worth more, as soon as the line is free. */
  explainWorth(): void { if (!this.toldWorth) this.worthDue = true; }

  jam(words: string, cause: JamCause): void {
    // The jam cleared the belt. A sign that was still on its way is pointed out again next time.
    if (this.topic === 'sign' && cause === 'sign') this.toldSign = true;
    this.say('jam', words, JAM_SECONDS);
  }

  update(dt: number, device: Device, sim: Sim): void {
    this.up += dt;
    this.left -= dt;
    if (this.topic === 'sign') {
      const near = sim.riders.find((rider) => rider.id === this.sign);
      if (near && near.z < GRAB_Z + SIGN_HIT) return;
      this.toldSign = true;
      this.topic = null;
    } else if (this.left <= 0) {
      if (this.topic === 'worth') this.toldWorth = true;
      this.topic = null;
    }
    // Picking up another device while the controls are on the screen changes them to that device's.
    if (this.controlsDue || (this.topic === 'controls' && device !== this.controlsFor)) {
      this.controlsDue = false;
      this.controlsFor = device;
      this.say('controls', CONTROLS[device], CONTROLS_SECONDS);
      return;
    }
    if (sim.phase !== 'running') return;
    if (!this.toldSign) {
      const sign = sim.riders.find((rider) => rider.kind === 'sign' && rider.z > -sim.speed * SIGN_LEAD && rider.z < GRAB_Z);
      if (sign) {
        this.sign = sign.id;
        this.say('sign', 'Low sign ahead. Be out of its lane when it reaches the line.', SIGN_SECONDS);
        return;
      }
    }
    if (!this.worthDue || this.topic !== null) return;
    this.worthDue = false;
    if (sim.lateGrabs >= LEARNED) { this.toldWorth = true; return; }
    this.say('worth', 'Grab in the orange to build Worth, which pays Bonus. Earlier grabs chip away at it. Jams reset it.', WORTH_SECONDS);
  }

  private say(topic: Topic, words: string, seconds: number): void {
    if (this.topic === 'worth') {
      if (this.up < READ_SECONDS) this.worthDue = true;
      else this.toldWorth = true;
    }
    this.topic = topic;
    this.left = seconds;
    this.up = 0;
    this.kit.hud.say(words, seconds);
  }
}
