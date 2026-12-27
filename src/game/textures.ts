// Every surface is painted here on a canvas: pale wood, kraft board, the
// rubber belt, the concrete floor and the faces of the signs.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export const BLUE = '#0058a3';
export const YELLOW = '#ffdb00';

type Paint = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

function paint(kit: Kit, w: number, h: number, draw: Paint, colour = true): THREE.CanvasTexture {
  const canvas = kit.canvas2d(w, h);
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Fine specks over a flat ground: the tooth of board, rubber and concrete. */
function speckle(ctx: CanvasRenderingContext2D, w: number, h: number, count: number, strength: number, size: number): void {
  for (let i = 0; i < count; i += 1) {
    const tone = Math.random() < 0.5 ? 0 : 255;
    ctx.fillStyle = `rgba(${tone}, ${tone}, ${tone}, ${(Math.random() * strength).toFixed(3)})`;
    const s = 1 + Math.random() * size;
    ctx.fillRect(Math.random() * w, Math.random() * h, s, s);
  }
}

export function woodTexture(kit: Kit, ground: string, grain: string): THREE.CanvasTexture {
  return paint(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = grain;
    for (let i = 0; i < 46; i += 1) {
      const x = Math.random() * w;
      const bend = (Math.random() - 0.5) * 14;
      ctx.globalAlpha = 0.08 + Math.random() * 0.22;
      ctx.lineWidth = 0.6 + Math.random() * 1.8;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + bend, h * 0.33, x - bend, h * 0.66, x, h);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    speckle(ctx, w, h, 700, 0.05, 1);
  });
}

/** Kraft board with a taped seam, a printed panel and the arrows that say this way up. */
export function boxTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b98a55';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 2600, 0.09, 2);
    ctx.fillStyle = 'rgba(232, 205, 160, 0.75)';
    ctx.fillRect(w * 0.44, 0, w * 0.12, h);
    ctx.fillStyle = '#4a3018';
    ctx.font = '800 44px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('FLAT', 12, 52);
    ctx.fillText('BOX', 12, 94);
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#4a3018';
    for (const x of [178, 220]) {
      ctx.beginPath();
      ctx.moveTo(x, 236);
      ctx.lineTo(x, 180);
      ctx.moveTo(x - 14, 198);
      ctx.lineTo(x, 180);
      ctx.lineTo(x + 14, 198);
      ctx.stroke();
    }
  });
}

/** Black rubber with a pale chevron, so the speed of the belt can be seen. */
export function beltTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#2b3036';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 5000, 0.08, 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    for (let y = 0; y < h; y += 32) ctx.fillRect(0, y, w, 4);
    ctx.strokeStyle = 'rgba(205, 220, 235, 0.32)';
    ctx.lineWidth = 9;
    for (let lane = 0; lane < 3; lane += 1) {
      const x = (w * (lane + 0.5)) / 3;
      ctx.beginPath();
      ctx.moveTo(x - 26, 108);
      ctx.lineTo(x, 142);
      ctx.lineTo(x + 26, 108);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(205, 220, 235, 0.16)';
    for (const x of [w / 3, (w * 2) / 3]) for (let y = 0; y < h; y += 64) ctx.fillRect(x - 2, y, 4, 34);
  });
}

export function concreteTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#8d949b';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i += 1) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 20 + Math.random() * 90;
      const blot = ctx.createRadialGradient(x, y, 0, x, y, r);
      const tone = Math.random() < 0.5 ? '40, 48, 56' : '190, 198, 206';
      blot.addColorStop(0, `rgba(${tone}, 0.12)`);
      blot.addColorStop(1, `rgba(${tone}, 0)`);
      ctx.fillStyle = blot;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    speckle(ctx, w, h, 5000, 0.1, 1.5);
    ctx.fillStyle = 'rgba(30, 36, 42, 0.45)';
    ctx.fillRect(0, 0, w, 3);
    ctx.fillRect(0, 0, 3, h);
  });
}

/** Grey noise used as a bump map wherever a surface should not be glass smooth. */
export function grainTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 9000, 0.22, 2);
  }, false);
}

export type SignFace = { ground: 'blue' | 'yellow'; lines: string[] };

export function signTexture(kit: Kit, face: SignFace): THREE.CanvasTexture {
  return paint(kit, 512, 320, (ctx, w, h) => {
    ctx.fillStyle = face.ground === 'blue' ? BLUE : YELLOW;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = face.ground === 'blue' ? YELLOW : BLUE;
    ctx.fillRect(0, h - 22, w, 22);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const size = face.lines.length > 1 ? 112 : 170;
    ctx.font = `800 ${size}px system-ui, sans-serif`;
    face.lines.forEach((line, i) => {
      const y = (h - 22) / 2 + (i - (face.lines.length - 1) / 2) * size * 1.02;
      ctx.fillText(line, w / 2, y, w - 40);
    });
  });
}

/** The low sign: a yellow plate in a red rim, with an arrow to each side to say leave this lane. */
export function lowSignTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 512, 290, (ctx, w, h) => {
    ctx.fillStyle = '#c4281b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = YELLOW;
    ctx.fillRect(26, 26, w - 52, h - 52);
    ctx.fillStyle = '#1b1d20';
    ctx.font = '800 128px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LOW', w / 2, h / 2 + 6, 250);
    for (const way of [-1, 1]) {
      const x = w / 2 + way * 206;
      ctx.beginPath();
      ctx.moveTo(x, h / 2);
      ctx.lineTo(x - way * 54, h / 2 - 58);
      ctx.lineTo(x - way * 54, h / 2 + 58);
      ctx.closePath();
      ctx.fill();
    }
  });
}

/** Yellow and black bars for the edges a hand should keep away from. */
export function hazardTexture(kit: Kit): THREE.CanvasTexture { return stripeTexture(kit, YELLOW, '#1b1d20'); }

export function stripeTexture(kit: Kit, ground: string, bars: string): THREE.CanvasTexture {
  return paint(kit, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = bars;
    for (const x of [-128, 0, 128]) {
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + 64, h);
      ctx.lineTo(x + 192, 0);
      ctx.lineTo(x + 128, 0);
      ctx.closePath();
      ctx.fill();
    }
    speckle(ctx, w, h, 500, 0.08, 2);
  });
}
