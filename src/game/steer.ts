// Turns the kit's input into the two things the player does: step a lane and
// grab. Move steps a lane when pushed and repeats while held; a flick of the
// mouse, the right stick or a swipe does the same through look.
import type { InputState } from '../platform/kit/types';

const PUSH = 0.5;
const LET_GO = 0.28;
const REPEAT_FIRST = 0.24;
const REPEAT_NEXT = 0.15;
const FLICK = 0.2;
/** A held right stick or one long swipe steps no faster than a held key. */
const FLICK_REST = 0.15;
/** Capturing the mouse can report one large false move, at the start of a run and after a pause. */
const SETTLE = 0.45;
const PAUSED_MS = 250;

export class Steer {
  private pushed = 0;
  private repeat = 0;
  private flick = 0;
  private rest = 0;
  private settle = SETTLE;
  private seen = 0;

  reset(): void { this.pushed = 0; this.repeat = 0; this.flick = 0; this.rest = 0; this.settle = SETTLE; }

  /** Lanes to step this frame: -1, 0 or 1. */
  step(dt: number, input: InputState): number {
    const clock = performance.now();
    if (this.seen > 0 && clock - this.seen > PAUSED_MS) this.settle = SETTLE;
    this.seen = clock;
    this.settle = Math.max(0, this.settle - dt);
    const x = input.move.x;
    const side = x > PUSH ? 1 : x < -PUSH ? -1 : 0;
    if (side !== 0 && side !== this.pushed) {
      this.pushed = side;
      this.repeat = REPEAT_FIRST;
      return side;
    }
    if (side === 0 && Math.abs(x) < LET_GO) this.pushed = 0;
    if (side !== 0) {
      this.repeat -= dt;
      if (this.repeat <= 0) { this.repeat = REPEAT_NEXT; return side; }
    }
    // A slow drift of the mouse fades away; a flick adds up faster than it fades.
    this.flick = this.flick * Math.max(0, 1 - dt * 5) + (this.settle > 0 ? 0 : input.look.x);
    this.rest = Math.max(0, this.rest - dt);
    if (this.rest > 0) { this.flick = 0; return 0; }
    if (Math.abs(this.flick) >= FLICK) {
      this.rest = FLICK_REST;
      const way = Math.sign(this.flick);
      this.flick = 0;
      return way;
    }
    return 0;
  }

  /** The button on every device, and the keys and buttons nearest the player's hand. */
  grab(input: InputState): boolean {
    return input.pressed('primary') || input.pressed('jump') || input.pressed('use');
  }
}
