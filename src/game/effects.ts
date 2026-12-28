// What each event throws up: sawdust from a grab, embers from a late one,
// flags of colour for a bookcase, smoke and hot chips from a jam, dust where a
// bookcase lands, and the steam that follows a meatball.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Dust, Puffs } from './air';
import { Flash } from './flash';
import { Sparks } from './sparks';
import type { Surfaces } from './surfaces';

const WOOD = [0xe3b86c, 0xf4f3ee, 0xb98a55];
const FLAG = [0x0058a3, 0xffdb00, 0xffffff];
const EMBER = [0xff7a1a, 0xffb300, 0xfff0c0];
const GRAVY = [0x7d4120, 0xa8622f, 0xffdb00];
const SMASH = [0xc4281b, 0xffb300, 0xb98a55, 0x2a2d31];
const LIGHT = { grab: 0xffe08a, late: 0xff7a1a, built: 0xffdb00, meatball: 0xffb060, jam: 0xff2a1a, sign: 0xbfd8ff };

export class Effects {
  private readonly chips: Sparks;
  private readonly flash: Flash;
  private readonly smoke: Puffs;
  private readonly glow: Puffs;
  private readonly dust: Dust;
  private readonly spot = new THREE.Vector3();
  private smoulder = 0;
  private trail = 0;
  private readonly wreck = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, surfaces: Surfaces) {
    this.chips = new Sparks(kit, scene, surfaces);
    this.flash = new Flash(kit, scene);
    this.smoke = new Puffs(kit, scene, false, 110);
    this.glow = new Puffs(kit, scene, true, 150);
    this.dust = new Dust(kit, scene);
  }

  grab(at: THREE.Vector3, late: boolean): void {
    this.chips.burst(at, late ? 26 : 12, late ? 6 : 3.4, late ? EMBER : WOOD);
    this.flash.at(at, late ? LIGHT.late : LIGHT.grab, late ? 1.7 : 1);
    this.smoke.puff(at, 5, { colour: 0xd8c4a0, alpha: 0.2, size: 0.5, grow: 1.4, span: 0.55, force: 1.8, rise: 0.8 });
    if (late) this.glow.puff(at, 18, { colour: 0xff7a1a, bright: 3, alpha: 0.9, size: 0.13, grow: -0.4, span: 0.6, force: 5, rise: 5, fall: 9 });
  }

  raised(at: THREE.Vector3): void {
    this.flash.at(at, LIGHT.late, 2);
    this.glow.puff(at, 26, { colour: 0xffa030, bright: 2.6, alpha: 0.85, size: 0.16, grow: -0.3, span: 0.9, force: 2.4, rise: 6, spread: 2 });
  }

  built(at: THREE.Vector3, points: number): void {
    this.chips.burst(at, 40 + points * 8, 7 + points * 0.4, FLAG);
    this.flash.at(at, LIGHT.built, 2.2);
    this.glow.puff(at, 22, { colour: 0xffd23a, bright: 2.2, alpha: 0.8, size: 0.16, grow: -0.2, span: 0.8, force: 6, rise: 5, fall: 6, spread: 1.6 });
  }

  /** A finished bookcase comes down in the row. */
  landed(at: THREE.Vector3): void {
    this.spot.set(at.x, -0.7, at.z + 0.2);
    this.smoke.puff(this.spot, 10, { colour: 0xb9b2a4, alpha: 0.3, size: 0.8, grow: 1.6, span: 0.8, force: 3.2, rise: 0.5, spread: 1.4 });
  }

  meatball(at: THREE.Vector3): void {
    this.chips.burst(at, 26, 5.5, GRAVY);
    this.flash.at(at, LIGHT.meatball, 1.8);
    this.smoke.puff(at, 8, { colour: 0xf0e6da, alpha: 0.32, size: 0.6, grow: 1.8, span: 0.8, force: 1.4, rise: 2.4 });
    this.glow.puff(at, 16, { colour: 0xffc060, bright: 2.4, alpha: 0.9, size: 0.15, grow: -0.3, span: 0.7, force: 4, rise: 5, fall: 7 });
  }

  /** Steam off the meatball as it rolls. */
  steam(at: THREE.Vector3, dt: number): void {
    this.trail += dt;
    if (this.trail < 0.07) return;
    this.trail = 0;
    this.spot.copy(at).setY(at.y + 0.4);
    this.smoke.puff(this.spot, 1, { colour: 0xffffff, alpha: 0.2, size: 0.45, grow: 1.6, span: 0.8, force: 0.2, rise: 1.3 });
  }

  close(at: THREE.Vector3): void {
    this.flash.at(at, LIGHT.sign, 1.2);
    this.chips.burst(at, 8, 4, FLAG);
  }

  jam(at: THREE.Vector3): void {
    this.chips.burst(at, 44, 7.5, SMASH);
    this.flash.at(at, LIGHT.jam, 3);
    this.glow.puff(at, 30, { colour: 0xff5a1a, bright: 4, alpha: 1, size: 0.12, grow: -0.5, span: 0.7, force: 8, rise: 6, fall: 14 });
    this.smoke.puff(at, 12, { colour: 0x3a3c40, alpha: 0.42, size: 1, grow: 1.6, span: 1.3, force: 2.4, rise: 1.8, spread: 1 });
    this.wreck.copy(at);
    this.smoulder = 1.3;
  }

  clear(): void { this.flash.clear(); this.smoke.clear(); this.glow.clear(); this.smoulder = 0; }

  update(dt: number, moved: number): void {
    if (this.smoulder > 0) {
      this.smoulder -= dt;
      if (Math.random() < dt * 18) this.smoke.puff(this.wreck, 1, { colour: 0x55585e, alpha: 0.32, size: 0.9, grow: 1.8, span: 1.4, force: 0.6, rise: 2.2, spread: 1.4 });
    }
    this.chips.update(dt);
    this.flash.update(dt);
    this.smoke.update(dt);
    this.glow.update(dt);
    this.dust.update(dt, moved);
  }
}
