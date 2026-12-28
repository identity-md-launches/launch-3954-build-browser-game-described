// The numbers of the game in one place: the belt, how a run speeds up, what each
// difficulty changes, what a late grab pays, and the order a bookcase is built in. World units are roughly half a metre.

/** What rides the belt. The first three build a bookcase, the rest never do. */
export type PartKind = 'side' | 'shelf' | 'back' | 'box' | 'door';
export type Need = 'side' | 'shelf' | 'back';

/** One bookcase: sides, then shelves, then the back panel. */
export const PLAN: readonly Need[] = ['side', 'side', 'shelf', 'shelf', 'shelf', 'back'];

export const NAMES: Record<PartKind, string> = {
  side: 'side panel', shelf: 'shelf', back: 'back panel', box: 'flat box', door: 'glass door',
};

export const LANES = 3;
export const LANE_WIDTH = 2.05;
export const BELT_HALF = 3.25;
/** Where parts come through the hatch, where they are grabbed, and where the belt ends. */
export const SPAWN_Z = -38;
export const GRAB_Z = 0;
export const BELT_END = 1.75;
export const TROLLEY_Z = 3.5;

export const MAX_JAMS = 3;
/** The belt stands still this long after a jam. */
export const JAM_SECONDS = 1.35;
/** The last jam plays out before the end screen comes up. */
export const FAIL_SECONDS = 1.1;
/** After a grab on empty belt the frame needs this long to come back up. */
export const WHIFF_SECONDS = 0.3;
export const GRAB_SECONDS = 0.12;

/** The belt of a day shift before anything is built. The speed on the screen is counted from it on every shift. */
export const START_SPEED = 5.6;

/** What the difficulty chosen on the title screen changes. */
export interface Shift {
  /** Belt speed before the first bookcase, and how much each one adds. */
  start: number;
  rise: number;
  /** How wide the grab window is, against a day shift. */
  reach: number;
  /** Bookcases built before low signs and glass doors turn up. */
  signsFrom: number;
  doorsFrom: number;
  /** Added to the chance of a second wrong part in a row. */
  crowd: number;
  /** What a bookcase adds to the bonus with no streak, and at the most. */
  worth: number;
  mostWorth: number;
}

const DAY: Shift = { start: START_SPEED, rise: 0.58, reach: 1, signsFrom: 2, doorsFrom: 3, crowd: 0.35, worth: 1, mostWorth: 5 };
const RUSH: Shift = { start: 8.4, rise: 0.7, reach: 0.95, signsFrom: 1, doorsFrom: 1, crowd: 0.6, worth: 2, mostWorth: 6 };
const TRAINEE: Shift = { start: 4.6, rise: 0.5, reach: 1.25, signsFrom: 3, doorsFrom: 5, crowd: 0.1, worth: 1, mostWorth: 3 };

export const DIFFICULTY = {
  id: 'shift',
  label: 'Difficulty',
  choices: [{ id: 'day', label: 'Normal' }, { id: 'rush', label: 'Rush' }, { id: 'trainee', label: 'Easy' }],
};
export const shiftFor = (id: string | undefined): Shift => (id === 'rush' ? RUSH : id === 'trainee' ? TRAINEE : DAY);

/** Late grabs it takes to make the next bookcases pay one more, and how much of one any other grab wears off. */
export const LATE_PER_STEP = 3;
export const EARLY_COST = 0.25;
/** The late part of the grab window: from this share of the reach past the line, to its end. */
export const LATE_FROM = 0.3;

export const laneX = (lane: number): number => (lane - (LANES - 1) / 2) * LANE_WIDTH;
/** Belt speed after that many finished bookcases. Each step is a little smaller than the last, and there is always another. */
export const speedFor = (shift: Shift, built: number): number => shift.start + shift.rise * Math.pow(built, 0.85);
/** Distance between two rows of parts. It opens a little, slower than the speed, so rows still come faster. */
export const gapFor = (built: number): number => 7 + built * 0.09;
/** How far from the grab line a part can still be grabbed, either side. It stops at the last roller. */
export const reachFor = (shift: Shift, speed: number): number => Math.min(1.72, (0.84 + speed * 0.045) * shift.reach);
/** A sign hits the grab frame while it is this near the line. */
export const SIGN_HIT = 0.25;
/** 0 at the start of a run, towards 1 as the belt speeds up. */
export const progressFor = (built: number): number => 1 - Math.exp(-built / 9);
