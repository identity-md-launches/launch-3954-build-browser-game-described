// The rules of a run, with nothing drawn: rows of parts on the belt, what the
// bookcase needs next, grabs, jams, the meatball, the low signs, the score, the
// bonus that late grabs raise, and the rising speed. The scene listens to its events.
import {
  BELT_END, EARLY_COST, FAIL_SECONDS, GRAB_SECONDS, GRAB_Z, JAM_SECONDS, LANES, LATE_FROM, LATE_PER_STEP, MAX_JAMS, PLAN, SIGN_HIT,
  SPAWN_Z, WHIFF_SECONDS, gapFor, progressFor, reachFor, shiftFor, speedFor, type Need, type PartKind, type Shift,
} from './tuning';

export interface Rider {
  id: number;
  kind: PartKind | 'meatball' | 'sign';
  lane: number;
  z: number;
  /** Seconds since it came onto the belt. */
  age: number;
  /** True for the part its row was planned around: letting it go by jams the belt. */
  wanted: boolean;
}

export type JamCause = 'wrong' | 'missed' | 'sign';
/** Where in the window a grab came: past the line in the orange, or before that. */
export type Timing = 'late' | 'safe';

export interface SimEvents {
  grabbed(rider: Rider, step: number, timing: Timing): void;
  /** What the next bookcases add to the bonus went up. */
  raised(worth: number): void;
  /** bonus: what it added to the bonus, on top of the one it scores. */
  built(total: number, bonus: number): void;
  meatball(rider: Rider, bonus: number): void;
  /** A low sign went by. close: the trolley left its lane at the last moment. */
  dodged(rider: Rider, close: boolean): void;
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
  /** Bookcases finished. This is the score. */
  built = 0;
  meatballs = 0;
  /** Kept apart from the score: what finished bookcases and meatballs have paid. */
  bonus = 0;
  jams = 0;
  parts = 0;
  lateGrabs = 0;
  topWorth = 1;
  /** Late grabs in hand. Every LATE_PER_STEP of them make a bookcase pay one more. */
  heat = 0;
  /** Which part of PLAN the bookcase on the trolley needs next. */
  step = 0;
  /** Distance the belt moved in the last update, for everything that rides with it. */
  moved = 0;
  /** Belt speed right now: it drops to nothing in a jam and runs up again after it. */
  flow = 0;
  time = 0;
  lastJam: { kind: PartKind; cause: JamCause; need: Need } = { kind: 'box', cause: 'wrong', need: 'side' };

  private shiftRules: Shift = shiftFor(undefined);
  private nextId = 1;
  private timer = 0;
  private busy = 0;
  private tailZ = 0;
  private planStep = 0;
  private planBuilt = 0;
  private restedLast = true;
  private lastLane = 1;
  private untilMeatball = 9;
  private untilSign = 3;
  /** The room between the last row and the next already holds a meatball. */
  private between = false;
  /** Seconds since the trolley last changed lane, and the lane it left. */
  private stepped = 9;
  private leftLane = 1;

  constructor(private readonly events: SimEvents) {}

  get score(): number { return this.built; }
  get need(): Need { return PLAN[this.step]; }
  get speed(): number { return speedFor(this.shiftRules, this.built); }
  get reach(): number { return reachFor(this.shiftRules, this.speed); }
  private get mostHeat(): number { return (this.shiftRules.mostWorth - this.shiftRules.worth) * LATE_PER_STEP; }
  /** What the next bookcase or meatball adds to the bonus. */
  get worth(): number { return this.shiftRules.worth + Math.floor(this.heat / LATE_PER_STEP); }
  /** 0 to 1: how near the next step up in worth is. Full at the most. */
  get streak(): number { return this.atMost ? 1 : (this.heat % LATE_PER_STEP) / LATE_PER_STEP; }
  get health(): number { return Math.max(0, 1 - this.jams / MAX_JAMS); }
  get progress(): number { return progressFor(this.built); }
  get atMost(): boolean { return this.heat >= this.mostHeat; }
  /** 0 to 1: how far worth has been raised of all it can be. */
  get warmth(): number { return this.heat / this.mostHeat; }
  /** 0 to 1: how far through a jam's standstill the belt is. */
  get jamLeft(): number { return this.phase === 'jammed' ? this.timer / JAM_SECONDS : 0; }

  /** firstRow: seconds until the first part reaches the line. */
  start(difficulty?: string, firstRow = 3.1): void {
    this.shiftRules = shiftFor(difficulty);
    this.phase = 'running';
    this.lane = 1;
    this.built = 0;
    this.meatballs = 0;
    this.bonus = 0;
    this.jams = 0;
    this.parts = 0;
    this.lateGrabs = 0;
    this.heat = 0;
    this.topWorth = this.worth;
    this.step = 0;
    this.time = 0;
    this.busy = 0;
    this.timer = 0;
    this.untilMeatball = 8 + roll(4);
    this.untilSign = 2 + roll(2);
    this.stepped = 9;
    this.leftLane = 1;
    this.lastLane = 1;
    this.flow = this.speed;
    this.fill(firstRow);
  }

  /** One lane left (-1) or right (1). False at the edge of the belt. */
  shift(by: number): boolean {
    const lane = Math.max(0, Math.min(LANES - 1, this.lane + by));
    if (lane === this.lane) return false;
    this.leftLane = this.lane;
    this.stepped = 0;
    this.lane = lane;
    return true;
  }

  /** The part the grab frame would take now, or null. */
  under(): Rider | null {
    let best: Rider | null = null;
    let bestAway = this.reach;
    for (const rider of this.riders) {
      if (rider.kind === 'sign') continue;
      const away = Math.abs(rider.z - GRAB_Z);
      if (rider.lane === this.lane && away <= bestAway) { best = rider; bestAway = away; }
    }
    return best;
  }

  /** True while that rider is in the orange part of the window. */
  isLate(rider: Rider): boolean { return rider.z - GRAB_Z >= this.reach * LATE_FROM; }

  grab(): void {
    if (this.phase !== 'running' || this.busy > 0) return;
    const rider = this.under();
    if (!rider) { this.busy = WHIFF_SECONDS; this.events.whiff(); return; }
    this.busy = GRAB_SECONDS;
    if (rider.kind === 'meatball') {
      this.remove(rider);
      this.meatballs += 1;
      this.bonus += this.worth;
      this.events.meatball(rider, this.worth);
    } else if (rider.kind === this.need) {
      this.remove(rider);
      this.parts += 1;
      const late = this.isLate(rider);
      const before = this.worth;
      if (late) this.lateGrabs += 1;
      this.heat = Math.max(0, Math.min(this.mostHeat, this.heat + (late ? 1 : -EARLY_COST)));
      this.topWorth = Math.max(this.topWorth, this.worth);
      this.events.grabbed(rider, this.step, late ? 'late' : 'safe');
      if (this.worth > before) this.events.raised(this.worth);
      this.step += 1;
      if (this.step >= PLAN.length) {
        this.step = 0;
        this.built += 1;
        this.bonus += this.worth;
        this.events.built(this.built, this.worth);
      }
    } else if (rider.kind !== 'sign') {
      this.jam(rider, rider.kind, 'wrong');
    }
  }

  update(dt: number): void {
    this.time += dt;
    this.busy = Math.max(0, this.busy - dt);
    this.stepped += dt;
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

    const reach = this.reach;
    for (const rider of this.riders) {
      if (rider.kind === 'sign') {
        const was = rider.z - this.moved;
        if (rider.lane === this.lane && rider.z > GRAB_Z - SIGN_HIT && was < GRAB_Z + SIGN_HIT) { this.jam(rider, 'box', 'sign'); return; }
        if (was < GRAB_Z + SIGN_HIT && rider.z >= GRAB_Z + SIGN_HIT) this.events.dodged(rider, this.leftLane === rider.lane && this.stepped < 0.3);
      } else if (rider.wanted && rider.kind !== 'meatball' && rider.z > GRAB_Z + reach) { this.jam(rider, rider.kind, 'missed'); return; }
    }
    this.riders = this.riders.filter((rider) => rider.z < BELT_END + 2.3);
  }

  /** The nearest low sign still to come in that lane, or null. */
  signIn(lane: number): Rider | null {
    let near: Rider | null = null;
    for (const rider of this.riders) if (rider.kind === 'sign' && rider.lane === lane && rider.z < GRAB_Z + SIGN_HIT && (!near || rider.z > near.z)) near = rider;
    return near;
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
    this.heat = 0;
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
    this.between = true; // nothing hangs in front of the first row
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
    const doors = level >= this.shiftRules.doorsFrom;
    if (doors) wrong.push('door');
    // A door is made to be taken for a side panel, so it turns up most when a side panel is due.
    if (doors && need === 'side') wrong.push('door', 'door');
    // Nor the part that comes after: with this row's part taken it would be the right one to grab, and the
    // rows already on the belt would then be a part behind the bookcase.
    const next = PLAN[(this.planStep + 1) % PLAN.length];
    const others = wrong.filter((kind) => kind !== need && kind !== next);
    const pick = (): PartKind => others[roll(others.length)];
    const rest = level > 0 && !this.restedLast && Math.random() < Math.min(0.24, 0.08 + level * 0.02);
    this.restedLast = rest;

    const lanes = [0, 1, 2].sort(() => Math.random() - 0.5);
    // Rarely the same lane twice running, so the trolley has to keep moving.
    if (!rest && lanes[0] === this.lastLane && Math.random() < 0.7) lanes.reverse();
    const crowd = level === 0 ? (this.planStep < 2 ? 0 : 1) : Math.random() < this.shiftRules.crowd + level * 0.07 ? 2 : 1;
    let used = 0;
    if (!rest) {
      if (level >= this.shiftRules.signsFrom && !this.between) this.hang(this.lastLane, lanes[0], z);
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
    this.between = false;
    this.untilMeatball -= 1;
    if (this.untilMeatball <= 0) {
      this.untilMeatball = 13 + roll(9);
      this.add('meatball', roll(LANES), z - gapFor(this.planBuilt) / 2, false);
      this.between = true;
    }
  }

  /**
   * Now and then a low sign, halfway between the last row and this one. It hangs in the lane the trolley has
   * just grabbed in, so it has to leave at once, or in the lane it goes to next, so it has to wait. Never so
   * that both cannot be done: with little time between rows it hangs only where one step is enough.
   */
  private hang(from: number, to: number, z: number): void {
    this.untilSign -= 1;
    if (this.untilSign > 0) return;
    const gap = gapFor(this.planBuilt);
    const roomy = gap / speedFor(this.shiftRules, this.planBuilt) > 0.8;
    const steps = Math.abs(from - to);
    if (steps === 0 && !roomy) return;
    this.untilSign = 3 + roll(Math.max(2, 6 - Math.floor(this.planBuilt / 5)));
    this.add('sign', steps === 1 || (steps === 2 && roomy) ? (Math.random() < 0.5 ? from : to) : from, z + gap / 2, false);
  }
}
