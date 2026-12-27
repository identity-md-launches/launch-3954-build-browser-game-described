// A fixed camera above the end of the belt. It is placed from the shape of the
// view and the room the kit leaves, so that all three lanes fit across and the
// trolley stands clear of what the kit draws along the bottom.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { TROLLEY_Z } from './tuning';

const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

export class CameraRig {
  readonly camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 160);
  private readonly rest = new THREE.Vector3();
  private readonly ahead = new THREE.Vector3(0, 0, -1);
  private readonly across = new THREE.Vector3(1, 0, 0);
  private shake = 0;
  private push = 0;
  private aside = 0;
  private room = 0;

  jolt(amount: number): void { this.shake = Math.max(this.shake, amount); }

  /** Leans in for a moment, for something good. */
  kick(amount: number): void { this.push = Math.max(this.push, amount); }

  /** Work out where the camera stands for this view. */
  fit(layout: HudLayout): void {
    const { width, height, free } = layout;
    const aspect = width / Math.max(1, height);
    const t = Math.max(0, Math.min(1, (aspect - 0.5) / 1.1));
    const pitch = THREE.MathUtils.degToRad(mix(45, 29, t));
    const fov = mix(62, 44, t);
    const tall = Math.tan(THREE.MathUtils.degToRad(fov / 2));
    // Half the width that has to fit where the trolley stands. A view flatter than a desktop's stands further
    // back, or its few rows of pixels would show only the end of the belt.
    const half = mix(3.95, 7.2, t) * Math.max(1, aspect / 1.8);
    const away = half / (tall * aspect);
    const forward = new THREE.Vector3(0, -Math.sin(pitch), -Math.cos(pitch));
    const up = new THREE.Vector3(0, Math.cos(pitch), -Math.sin(pitch));
    // The near edge of the trolley sits just above the lowest row of the free part of the view.
    const low = 1 - (2 * Math.min(height, free.bottom - 6)) / Math.max(1, height);
    this.rest.set(0, 0, TROLLEY_Z + 1.35).addScaledVector(forward, -away).addScaledVector(up, -low * away * tall);
    this.ahead.copy(forward);
    this.camera.fov = fov;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.camera.rotation.set(-pitch, 0, 0);
    this.room = aspect > 1 ? half * 0.42 : 0;
  }

  /** beside: a menu stands on the left of a wide view, so look past it. */
  update(dt: number, beside: boolean, snap = false): void {
    const goal = beside ? -this.room : 0;
    this.aside = snap ? goal : this.aside + (goal - this.aside) * (1 - Math.exp(-dt * 6));
    this.camera.position.copy(this.rest).addScaledVector(this.across, this.aside);
    if (this.push > 0.002) {
      this.camera.position.addScaledVector(this.ahead, this.push);
      this.push *= Math.max(0, 1 - dt * 8);
    }
    if (this.shake > 0.002) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake;
      this.camera.position.y += (Math.random() - 0.5) * this.shake;
      this.shake *= Math.max(0, 1 - dt * 7);
    }
  }
}
