// The rules of a run, with nothing drawn: rows of parts on the belt, what the
// bookcase needs next, grabs, jams, the meatball and the rising speed. The
// scene listens to its events.
import {
  BELT_END, FAIL_SECONDS, GRAB_SECONDS, GRAB_Z, JAM_SECONDS, LANES, MAX_JAMS, PLAN, SPAWN_Z, WHIFF_SECONDS,
  gapFor, progressFor, reachFor, speedFor, type Need, type PartKind,
} from './tuning';

export interface Rider {
  id: number;
  kind: PartKind | 'meatball';
  lane: number;
  z: number;
  /** Seconds since it came onto the belt. */
  age: number;
  /** True for the part its row was planned around: letting it go by jams the belt. */
  wanted: boolean;
}

export type JamCause = 'wrong' | 'missed';

export interface SimEvents {
  grabbed(rider: Rider, step: number): void;
  built(total: number): void;
  meatball(rider: Rider): void;
  whiff(): void;
  jammed(rider: Rider, cause: JamCause, need: Need): void;
  restarted(): void;
  failed(): void;
}

export type SimPhase = 'running' | 'jammed' | 'failing' | 'over';

const roll = (n: number): number => Math.floor(Math.random() * n);

export class Sim {
  phase: SimPhase = 'running';
  riders: Rider[] = [];
  lane = 1;
  built = 0;
  meatballs = 0;
  jams = 0;
  parts = 0;
  /** Which part of PLAN the bookcase on the trolley needs next. */
  step = 0;
  /** Distance the belt moved in the last update, for everything that rides with it. */
  moved = 0;
  /** Belt speed right now: it drops to nothing in a jam and runs up again after it. */
  flow = 0;
  time = 0;
  lastJam: { kind: PartKind; cause: JamCause; need: Need } = { kind: 'box', cause: 'wrong', need: 'side' };

  private nextId = 1;
  private timer = 0;
  private busy = 0;
  private tailZ = 0;
  private planStep = 0;
  private planBuilt = 0;
  private restedLast = true;
  private lastLane = 1;
  private untilMeatball = 9;

  constructor(private readonly events: SimEvents) {}

  get need(): Need { return PLAN[this.step]; }
  get speed(): number { return speedFor(this.built); }
  get score(): number { return this.built + this.meatballs; }
  get health(): number { return Math.max(0, 1 - this.jams / MAX_JAMS); }
  get progress(): number { return progressFor(this.built); }
  /** 0 to 1: how far through a jam's standstill the belt is. */
  get jamLeft(): number { return this.phase === 'jammed' ? this.timer / JAM_SECONDS : 0; }

  start(): void {
    this.phase = 'running';
    this.lane = 1;
    this.built = 0;
    this.meatballs = 0;
    this.jams = 0;
    this.parts = 0;
    this.step = 0;
    this.time = 0;
    this.busy = 0;
    this.timer = 0;
    this.untilMeatball = 8 + roll(4);
    this.lastLane = 1;
    this.flow = this.speed;
    this.fill(3.1);
  }

  /** One lane left (-1) or right (1). False at the edge of the belt. */
  shift(by: number): boolean {
    const lane = Math.max(0, Math.min(LANES - 1, this.lane + by));
    if (lane === this.lane) return false;
    this.lane = lane;
    return true;
  }

  /** The part the grab frame would take now, or null. */
  under(): Rider | null {
    let best: Rider | null = null;
    let bestAway = reachFor(this.speed);
    for (const rider of this.riders) {
      const away = Math.abs(rider.z - GRAB_Z);
      if (rider.lane === this.lane && away <= bestAway) { best = rider; bestAway = away; }
    }
    return best;
  }

  grab(): void {
    if (this.phase !== 'running' || this.busy > 0) return;
    const rider = this.under();
    if (!rider) { this.busy = WHIFF_SECONDS; this.events.whiff(); return; }
    this.busy = GRAB_SECONDS;
    if (rider.kind === 'meatball') {
      this.remove(rider);
      this.meatballs += 1;
      this.events.meatball(rider);
    } else if (rider.kind === this.need) {
      this.remove(rider);
      this.parts += 1;
      this.events.grabbed(rider, this.step);
      this.step += 1;
      if (this.step >= PLAN.length) {
        this.step = 0;
        this.built += 1;
        this.events.built(this.built);
      }
    } else {
      this.jam(rider, rider.kind, 'wrong');
    }
  }

  update(dt: number): void {
    this.time += dt;
    this.busy = Math.max(0, this.busy - dt);
    if (this.phase === 'jammed' || this.phase === 'failing') {
      this.flow = Math.max(0, this.flow - dt * 60);
      this.moved = 0;
      this.timer -= dt;
      if (this.timer > 0) return;
      if (this.phase === 'failing') { this.phase = 'over'; this.events.failed(); return; }
      this.phase = 'running';
      this.fill(1.9);
      this.events.restarted();
      return;
    }
    if (this.phase === 'over') { this.moved = 0; this.flow = 0; return; }

    this.flow += (this.speed - this.flow) * Math.min(1, dt * 7);
    this.moved = this.flow * dt;
    this.tailZ += this.moved;
    for (const rider of this.riders) { rider.z += this.moved; rider.age += dt; }
    this.extend();

    const reach = reachFor(this.speed);
    for (const rider of this.riders) {
      if (rider.wanted && rider.kind !== 'meatball' && rider.z > GRAB_Z + reach) { this.jam(rider, rider.kind, 'missed'); return; }
    }
    this.riders = this.riders.filter((rider) => rider.z < BELT_END + 2.3);
  }

  /** The part the row nearest the frame is about, for the title screen's own player. */
  target(): Rider | null {
    let best: Rider | null = null;
    for (const rider of this.riders) if ((rider.wanted || rider.kind === 'meatball') && rider.z < 1 && (!best || rider.z > best.z)) best = rider;
    return best;
  }

  private remove(rider: Rider): void {
    this.riders = this.riders.filter((other) => other !== rider);
  }

  private jam(rider: Rider, kind: PartKind, cause: JamCause): void {
    this.jams += 1;
    this.lastJam = { kind, cause, need: this.need };
    const last = this.jams >= MAX_JAMS;
    this.phase = last ? 'failing' : 'jammed';
    this.timer = last ? FAIL_SECONDS : JAM_SECONDS;
    this.moved = 0;
    this.events.jammed(rider, cause, this.need);
    this.riders = [];
  }

  /** Lay the belt out afresh from what the bookcase needs now, the first row `seconds` away. */
  private fill(seconds: number): void {
    this.riders = [];
    this.planStep = this.step;
    this.planBuilt = this.built;
    this.restedLast = true;
    this.flow = this.speed;
    this.tailZ = Math.max(SPAWN_Z, -this.speed * seconds);
    this.row(this.tailZ);
    this.extend();
  }

  private extend(): void {
    for (;;) {
      const z = this.tailZ - gapFor(this.planBuilt);
      if (z < SPAWN_Z) return;
      this.tailZ = z;
      this.row(z);
    }
  }

  private add(kind: Rider['kind'], lane: number, z: number, wanted: boolean): void {
    this.riders.push({ id: this.nextId, kind, lane, z, age: 0, wanted });
    this.nextId += 1;
  }

  /** One row: the part the plan is up to and some that are not it, or now and then only wrong ones. */
  private row(z: number): void {
    const level = this.planBuilt;
    const need = PLAN[this.planStep];
    const wrong: PartKind[] = ['box', 'side', 'shelf', 'back'];
    if (level >= 3) wrong.push('door');
    // A door is made to be taken for a side panel, so it turns up most when a side panel is due.
    if (level >= 3 && need === 'side') wrong.push('door', 'door');
    const others = wrong.filter((kind) => kind !== need);
    const pick = (): PartKind => others[roll(others.length)];
    const rest = level > 0 && !this.restedLast && Math.random() < Math.min(0.24, 0.08 + level * 0.02);
    this.restedLast = rest;

    const lanes = [0, 1, 2].sort(() => Math.random() - 0.5);
    // Rarely the same lane twice running, so the trolley has to keep moving.
    if (!rest && lanes[0] === this.lastLane && Math.random() < 0.7) lanes.reverse();
    const crowd = level === 0 ? (this.planStep < 2 ? 0 : 1) : Math.random() < 0.35 + level * 0.07 ? 2 : 1;
    let used = 0;
    if (!rest) {
      this.add(need, lanes[0], z, true);
      this.lastLane = lanes[0];
      used = 1;
    }
    const count = Math.min(LANES, rest ? 1 + roll(2) : used + crowd);
    for (let i = used; i < count; i += 1) this.add(pick(), lanes[i], z, false);
    if (!rest) {
      this.planStep += 1;
      if (this.planStep >= PLAN.length) { this.planStep = 0; this.planBuilt += 1; }
    }
    // The meatball rolls through halfway between two rows, so it never hides a part.
    this.untilMeatball -= 1;
    if (this.untilMeatball <= 0) {
      this.untilMeatball = 13 + roll(9);
      this.add('meatball', roll(LANES), z - gapFor(this.planBuilt) / 2, false);
    }
  }
}
