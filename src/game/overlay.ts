// What is drawn over the view: the parts card (what the bookcase has, needs now
// and needs later, and the three jam lamps) and the words that rise from a
// score. All of it is placed from the kit's own layout, every frame.
import * as THREE from 'three';
import type { HudLayout, Kit } from '../platform/kit/types';
import { MAX_JAMS, PLAN, type Need } from './tuning';

const INK = '#232220';
const CARD = 'rgba(248, 247, 244, 0.95)';
const BLUE = '#0058a3';
const YELLOW = '#ffdb00';
const RED = '#c4281b';
const LATER = '#8b877f';
const FACE = 'system-ui, -apple-system, Segoe UI, sans-serif';

/** good: something gained. late: gained from the orange. bad: something lost. */
export type Mood = 'good' | 'late' | 'bad';
/** pushed: how far a newer word has moved it up. */
interface Rising { text: string; at: THREE.Vector3; age: number; mood: Mood; life: number; pushed: number }
const MOODS: Record<Mood, string> = { good: '#ffdb00', late: '#ffa04d', bad: '#ff9d90' };
const WORD_ROW = 31;
/** stacked: the lamps stand under the parts instead of beside them. */
interface Box { x: number; y: number; w: number; h: number; stacked: boolean }

export class Overlay {
  private rising: Rising[] = [];
  private readonly spot = new THREE.Vector3();
  /** Seconds since the part in hand changed, and since the last jam lamp went red. */
  private stepAge = 9;
  private jamAge = 9;
  private lastStep = 0;
  private lastJams = 0;

  constructor(private readonly kit: Kit) {}

  rise(text: string, at: THREE.Vector3, mood: Mood = 'good', life = 1.1): void { this.rising.push({ text, at: at.clone(), age: 0, mood, life, pushed: 0 }); }

  clear(canvas: HTMLCanvasElement): void {
    this.rising = [];
    canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  }

  draw(canvas: HTMLCanvasElement, layout: HudLayout, camera: THREE.PerspectiveCamera, step: number, jams: number, dt: number): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const card = this.place(layout);
    this.stepAge = step === this.lastStep ? this.stepAge + dt : 0;
    this.jamAge = jams > this.lastJams ? 0 : this.jamAge + dt;
    this.lastStep = step;
    this.lastJams = jams;
    this.card(ctx, card, step, jams);
    this.words(ctx, layout, camera, card, dt);
  }

  /**
   * Top centre where the kit's top row leaves a gap wide enough. Otherwise under that row: across an upright
   * phone, or as a small block in the left corner of a short view, where it keeps off the belt.
   */
  private place(layout: HudLayout): Box {
    const { free, width, height, inset } = layout;
    const h = layout.shape === 'short' ? 44 : 52;
    const most = 372;
    const left = Math.max(inset.left, layout.objective ? layout.objective.right : 0) + 16;
    let right = width - inset.right - 16;
    for (const piece of [layout.pause, layout.counters]) if (piece && piece.top + piece.bottom < height) right = Math.min(right, piece.left - 16);
    const centre = width / 2;
    if (layout.shape !== 'upright' && right - left >= 288) {
      const w = Math.min(most, right - left);
      return { x: Math.max(left, Math.min(right - w, centre - w / 2)), y: inset.top + (layout.shape === 'short' ? 8 : 14), w, h, stacked: false };
    }
    if (layout.shape === 'short') return { x: free.left + 14, y: free.top + 8, w: 172, h: 68, stacked: true };
    const w = Math.min(most, free.right - free.left - 24);
    return { x: (free.left + free.right - w) / 2, y: free.top + 10, w, h, stacked: false };
  }

  private card(ctx: CanvasRenderingContext2D, box: Box, step: number, jams: number): void {
    ctx.fillStyle = CARD;
    ctx.beginPath();
    ctx.roundRect(box.x, box.y, box.w, box.h, 14);
    ctx.fill();
    const lamps = box.stacked ? 118 : Math.min(118, box.w * 0.34);
    const cell = (box.w - (box.stacked ? 0 : lamps) - 14) / PLAN.length;
    const row = box.stacked ? 42 : box.h;
    const middle = box.y + row / 2;
    // The yellow cell opens on the next part and the one just placed swells once. Neither leaves the card.
    const calm = this.kit.reducedMotion;
    const open = calm ? 1 : Math.min(1, 0.45 + this.stepAge * 4.5);
    const swell = calm ? 0 : Math.max(0, 1 - this.stepAge * 5) * 0.22;
    const placed = (step + PLAN.length - 1) % PLAN.length;
    PLAN.forEach((kind, i) => {
      const x = box.x + 8 + cell * (i + 0.5);
      if (i === step) {
        const w = (cell - 2) * open;
        const h = (row - 10) * open;
        ctx.fillStyle = YELLOW;
        ctx.beginPath();
        ctx.roundRect(x - w / 2, box.y + row / 2 - h / 2, w, h, 9 * open);
        ctx.fill();
      }
      this.icon(ctx, kind, x, middle, row * 0.6 * Math.min(1, cell / 34) * (i === placed ? 1 + swell : 1), i < step ? 'done' : i === step ? 'next' : 'later');
    });
    // The jam lamps: a ring while spare, a red disc with a cross once used.
    const from = box.stacked ? box.x + 4 : box.x + box.w - lamps;
    const level = box.stacked ? box.y + row + 11 : middle;
    ctx.fillStyle = INK;
    ctx.font = `600 13px ${FACE}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Jams', from + 8, level + 0.5);
    const gap = (lamps - 52) / MAX_JAMS;
    const r = Math.min(8.5, gap * 0.42);
    for (let i = 0; i < MAX_JAMS; i += 1) {
      const x = from + 46 + gap * (i + 0.5);
      const size = i === jams - 1 && !calm ? r * (1 + Math.max(0, 1 - this.jamAge * 3) * 0.18) : r;
      ctx.beginPath();
      ctx.arc(x, level, size, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      if (i < jams) {
        ctx.fillStyle = RED;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(x - r * 0.42, level - r * 0.42);
        ctx.lineTo(x + r * 0.42, level + r * 0.42);
        ctx.moveTo(x + r * 0.42, level - r * 0.42);
        ctx.lineTo(x - r * 0.42, level + r * 0.42);
        ctx.stroke();
      } else {
        ctx.strokeStyle = LATER;
        ctx.stroke();
      }
    }
  }

  /** A part as an instruction booklet would draw it. */
  private icon(ctx: CanvasRenderingContext2D, kind: Need, x: number, y: number, size: number, state: 'done' | 'next' | 'later'): void {
    const w = kind === 'side' ? size * 0.3 : kind === 'shelf' ? size * 0.82 : size * 0.74;
    const h = kind === 'shelf' ? size * 0.28 : size;
    ctx.lineWidth = state === 'next' ? 2.4 : 1.8;
    ctx.strokeStyle = state === 'later' ? LATER : state === 'done' ? BLUE : INK;
    ctx.fillStyle = state === 'done' ? BLUE : '#ffffff';
    ctx.beginPath();
    ctx.rect(x - w / 2, y - h / 2, w, h);
    ctx.fill();
    ctx.stroke();
    if (state === 'done') {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x - 4, y);
      ctx.lineTo(x - 1, y + 3.4);
      ctx.lineTo(x + 4.4, y - 3.4);
      ctx.stroke();
      return;
    }
    ctx.lineWidth = 1.4;
    if (kind === 'side') {
      ctx.fillStyle = ctx.strokeStyle;
      for (let i = -2; i <= 2; i += 1) { ctx.beginPath(); ctx.arc(x, y + i * size * 0.17, 1.3, 0, Math.PI * 2); ctx.fill(); }
    } else if (kind === 'back') {
      ctx.beginPath();
      for (const s of [-1, 1]) { ctx.moveTo(x + (s * w) / 6, y - h / 2); ctx.lineTo(x + (s * w) / 6, y + h / 2); }
      ctx.stroke();
    }
  }

  private words(ctx: CanvasRenderingContext2D, layout: HudLayout, camera: THREE.PerspectiveCamera, card: Box, dt: number): void {
    const { free, width, height } = layout;
    this.rising = this.rising.filter((one) => one.age < one.life);
    ctx.font = `800 26px ${FACE}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    // Newest first: a word keeps its place, and an older one it would touch is pushed up out of the way.
    const placed: Array<{ left: number; right: number; y: number }> = [];
    for (let i = this.rising.length - 1; i >= 0; i -= 1) {
      const one = this.rising[i];
      one.age += dt;
      this.spot.copy(one.at).project(camera);
      const half = ctx.measureText(one.text).width / 2 + 10;
      const x = Math.max(free.left + half, Math.min(free.right - half, (this.spot.x * 0.5 + 0.5) * width));
      // A short view keeps the card in the corner, and the words beside it.
      const beside = x - half > card.x + card.w || x + half < card.x;
      const top = (beside ? free.top : Math.max(free.top, card.y + card.h)) + 22;
      // With less motion a word stays where it came up, and only fades.
      const climb = this.kit.reducedMotion ? 0 : one.age * 46;
      const own = Math.max(top, Math.min(free.bottom - 20, (0.5 - this.spot.y * 0.5) * height - climb) - one.pushed);
      let y = own;
      for (const other of placed) if (x - half < other.right && x + half > other.left && Math.abs(y - other.y) < WORD_ROW) y = other.y - WORD_ROW;
      one.pushed += own - y;
      if (y < top - 0.5) continue;
      placed.push({ left: x - half, right: x + half, y });
      ctx.globalAlpha = Math.max(0, Math.min(1, (one.life - one.age) * 3));
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(12, 24, 38, 0.85)';
      ctx.strokeText(one.text, x, y);
      ctx.fillStyle = MOODS[one.mood];
      ctx.fillText(one.text, x, y);
    }
    ctx.globalAlpha = 1;
  }
}
