// The numbers of the game in one place: the belt, how a run speeds up, and the
// order a bookcase is built in. World units are roughly half a metre.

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

export const START_SPEED = 5.6;

export const laneX = (lane: number): number => (lane - (LANES - 1) / 2) * LANE_WIDTH;
/** Belt speed after that many finished bookcases. It has no ceiling. */
export const speedFor = (built: number): number => START_SPEED + built * 0.72;
/** Distance between two rows of parts. It opens a little, slower than the speed, so rows still come faster. */
export const gapFor = (built: number): number => 7 + built * 0.12;
/** How far from the grab line a part can still be grabbed, either side. */
export const reachFor = (speed: number): number => 0.8 + speed * 0.045;
/** 0 at the start of a run, towards 1 as the belt speeds up. */
export const progressFor = (built: number): number => 1 - Math.exp(-built / 9);
