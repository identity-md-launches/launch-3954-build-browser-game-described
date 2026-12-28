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

export function woodTexture(kit: Kit, ground: string, grain: string, colour = true): THREE.CanvasTexture {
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
    // A knot or two, with the grain running round them.
    for (let i = 0; i < 2; i += 1) {
      const x = 30 + Math.random() * (w - 60);
      const y = Math.random() * h;
      for (let r = 9; r > 1; r -= 2) { ctx.globalAlpha = 0.22; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, r * 0.6, r * 1.5, 0, 0, Math.PI * 2); ctx.stroke(); }
    }
    ctx.globalAlpha = 1;
    speckle(ctx, w, h, 700, 0.05, 1);
  }, colour);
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

/** oval: the lettering stands in an oval of the other colour. */
export type SignFace = { ground: 'blue' | 'yellow'; lines: string[]; oval?: boolean };

export function signTexture(kit: Kit, face: SignFace): THREE.CanvasTexture {
  return paint(kit, 512, 320, (ctx, w, h) => {
    ctx.fillStyle = face.ground === 'blue' ? BLUE : YELLOW;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = face.ground === 'blue' ? YELLOW : BLUE;
    if (face.oval) {
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, w * 0.47, h * 0.43, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = BLUE;
    } else ctx.fillRect(0, h - 22, w, 22);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const size = face.lines.length > 1 ? 112 : 170;
    ctx.font = `800 ${size}px system-ui, sans-serif`;
    face.lines.forEach((line, i) => {
      const y = (face.oval ? h : h - 22) / 2 + (i - (face.lines.length - 1) / 2) * size * 1.02;
      ctx.fillText(line, w / 2, y + (face.oval ? 8 : 0), face.oval ? w * 0.76 : w - 40);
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

// ---- relief: grey pictures of height, for the bump maps ---------------------

function relief(kit: Kit, w: number, h: number, draw: Paint): THREE.CanvasTexture { return paint(kit, w, h, draw, false); }

/** Corrugated board: fine flutes, a crease where the flaps meet and tape lying proud of it. */
export function boardRelief(kit: Kit): THREE.CanvasTexture {
  return relief(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#7c7c7c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    for (let x = 0; x < w; x += 8) ctx.fillRect(x, 0, 3, h);
    speckle(ctx, w, h, 1800, 0.14, 2);
    ctx.fillStyle = '#a8a8a8';
    ctx.fillRect(w * 0.44, 0, w * 0.12, h);
    ctx.fillStyle = '#1c1c1c';
    ctx.fillRect(w * 0.495, 0, 3, h);
    ctx.fillRect(0, 0, w, 4);
    ctx.fillRect(0, 0, 4, h);
  });
}

/** Steel brushed along its length. */
export function brushedRelief(kit: Kit): THREE.CanvasTexture {
  return relief(kit, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i += 1) {
      const tone = Math.floor(70 + Math.random() * 120);
      ctx.fillStyle = `rgba(${tone}, ${tone}, ${tone}, 0.5)`;
      ctx.fillRect(Math.random() * w - 30, Math.random() * h, 30 + Math.random() * 90, 1);
    }
  });
}

/** A plain weave. */
export function weaveRelief(kit: Kit): THREE.CanvasTexture {
  return relief(kit, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#5a5a5a';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) {
      const over = (x + y) % 16 === 0;
      ctx.fillStyle = over ? '#b4b4b4' : '#8c8c8c';
      if (over) ctx.fillRect(x + 1, y + 2, 7, 4); else ctx.fillRect(x + 2, y + 1, 4, 7);
    }
  });
}

/** Tread plate: raised bars that lean one way, then the other. */
export function plateRelief(kit: Kit): THREE.CanvasTexture {
  return relief(kit, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#606060';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 700, 0.16, 1.5);
    ctx.strokeStyle = '#d0d0d0';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (let y = 0; y < 4; y += 1) for (let x = 0; x < 4; x += 1) {
      const way = (x + y) % 2 === 0 ? 1 : -1;
      const cx = x * 32 + 16;
      const cy = y * 32 + 16;
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy - 7 * way);
      ctx.lineTo(cx + 7, cy + 7 * way);
      ctx.stroke();
    }
  });
}

/** The ribs of the belt, to match beltTexture, with its chevrons moulded in. */
export function beltRelief(kit: Kit): THREE.CanvasTexture {
  return relief(kit, 512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9a9a9a';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 2600, 0.2, 2);
    ctx.fillStyle = '#2a2a2a';
    for (let y = 0; y < h; y += 32) ctx.fillRect(0, y, w, 5);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    for (let x = 0; x < w; x += 12) ctx.fillRect(x, 0, 2, h);
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 9;
    for (let lane = 0; lane < 3; lane += 1) {
      const x = (w * (lane + 0.5)) / 3;
      ctx.beginPath();
      ctx.moveTo(x - 26, 108);
      ctx.lineTo(x, 142);
      ctx.lineTo(x + 26, 108);
      ctx.stroke();
    }
  });
}

/** Cast floor: pores, hairline cracks and the sawn joint between two slabs. */
export function concreteRelief(kit: Kit): THREE.CanvasTexture {
  return relief(kit, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#8c8c8c';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 5000, 0.22, 2);
    ctx.strokeStyle = 'rgba(20, 20, 20, 0.6)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 5; i += 1) {
      let x = Math.random() * w;
      let y = Math.random() * h;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 9; k += 1) { x += (Math.random() - 0.5) * 60; y += Math.random() * 34; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    ctx.fillStyle = '#101010';
    ctx.fillRect(0, 0, w, 4);
    ctx.fillRect(0, 0, 4, h);
  });
}

/** Where the floor is worn smooth and where it is dull. Darker is shinier. */
export function concreteGloss(kit: Kit): THREE.CanvasTexture {
  return relief(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b4b4b4';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i += 1) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 18 + Math.random() * 60;
      const blot = ctx.createRadialGradient(x, y, 0, x, y, r);
      blot.addColorStop(0, 'rgba(60, 60, 60, 0.32)');
      blot.addColorStop(1, 'rgba(40, 40, 40, 0)');
      ctx.fillStyle = blot;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // Tyre marks.
    ctx.strokeStyle = 'rgba(235, 235, 235, 0.35)';
    ctx.lineWidth = 7;
    for (const x of [70, 96]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + 26, h / 2, x, h); ctx.stroke(); }
  });
}

/** Rack uprights: sprayed blue steel with a row of slots. */
export function uprightTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 32, 64, (ctx, w, h) => {
    ctx.fillStyle = BLUE;
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 140, 0.14, 2);
    ctx.fillStyle = '#04233f';
    ctx.fillRect(11, 14, 10, 24);
  });
}

/** A lit bead on black: repeated, it makes the row of lamps that runs along the belt. */
export function beadTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 16, 64, (ctx, w, h) => {
    ctx.fillStyle = '#10151b';
    ctx.fillRect(0, 0, w, h);
    const glow = ctx.createLinearGradient(0, 0, 0, 34);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 1)');
    ctx.fillStyle = glow;
    ctx.fillRect(3, 6, 10, 28);
  });
}

/** The cloth and lettering of a book's spine. The colour comes from each book. */
export function spineTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 64, 128, (ctx, w, h) => {
    ctx.fillStyle = '#e6e6e6';
    ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 500, 0.1, 1.5);
    ctx.fillStyle = 'rgba(255, 244, 200, 0.95)';
    ctx.fillRect(0, 18, w, 6);
    ctx.fillRect(0, h - 26, w, 6);
    ctx.fillStyle = 'rgba(40, 32, 24, 0.55)';
    ctx.fillRect(14, 38, w - 28, 26);
  });
}

/** Yellow walkway paint, scuffed. */
export function walkwayTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 64, 256, (ctx, w, h) => {
    ctx.fillStyle = YELLOW;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i += 1) {
      ctx.fillStyle = `rgba(70, 82, 94, ${(0.15 + Math.random() * 0.5).toFixed(2)})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 12, 1 + Math.random() * 3);
    }
  });
}

/** A round pool of light that fades to nothing. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 128, 128, (ctx, w, h) => {
    const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    for (let i = 0; i <= 8; i += 1) glow.addColorStop(i / 8, `rgba(255, 255, 255, ${Math.pow(1 - i / 8, 1.9).toFixed(3)})`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Dark in the middle and gone at the edges. White on clear: the material gives the colour. */
export function softPatch(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 128, 128, (ctx, w, h) => {
    const picture = ctx.createImageData(w, h);
    for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) {
      const dx = Math.abs((x + 0.5) / w - 0.5) * 2;
      const dy = Math.abs((y + 0.5) / h - 0.5) * 2;
      const edge = (v: number): number => { const t = Math.max(0, Math.min(1, (1 - v) / 0.42)); return t * t * (3 - 2 * t); };
      const i = (y * w + x) * 4;
      picture.data[i] = 255; picture.data[i + 1] = 255; picture.data[i + 2] = 255;
      picture.data[i + 3] = Math.round(255 * edge(dx) * edge(dy));
    }
    ctx.putImageData(picture, 0, 0);
  });
}
