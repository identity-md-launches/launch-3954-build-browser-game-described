// What hangs in the air: dust in the lamplight that drifts back with the belt,
// the shafts under the lamps, and soft puffs of smoke, steam and glow.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

const POINT_VERTEX = `
attribute float aSize;
attribute vec4 aLook;
uniform float uPixels;
varying vec4 vLook;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vLook = aLook;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uPixels * projectionMatrix[1][1] / max(0.1, -mv.z);
}`;
const POINT_FRAGMENT = `
varying vec4 vLook;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = vLook.a * pow(max(0.0, 1.0 - r), 1.6);
  if (a < 0.004) discard;
  gl_FragColor = vec4(vLook.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Puff { x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number; span: number; size: number; grow: number; alpha: number; drag: number; fall: number }
export interface PuffLook { colour: number; bright?: number; alpha: number; size: number; grow: number; span: number; force: number; rise: number; spread?: number; fall?: number }

/** A pool of soft round sprites drawn in one call. glow: they add light instead of covering it. */
export class Puffs {
  private readonly puffs: Puff[] = [];
  private readonly place: THREE.BufferAttribute;
  private readonly sizes: THREE.BufferAttribute;
  private readonly looks: THREE.BufferAttribute;
  private readonly uniforms = { uPixels: { value: 400 } };
  private readonly points: THREE.Points;
  private readonly tint = new THREE.Color();
  private readonly pixels = new THREE.Vector2();
  private next = 0;
  private live = 0;

  constructor(private readonly kit: Kit, scene: THREE.Scene, glow: boolean, private readonly most: number) {
    this.place = new THREE.BufferAttribute(new Float32Array(most * 3), 3);
    this.sizes = new THREE.BufferAttribute(new Float32Array(most), 1);
    this.looks = new THREE.BufferAttribute(new Float32Array(most * 4), 4);
    for (let i = 0; i < most; i += 1) this.puffs.push({ x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0, age: 1, span: 0, size: 0, grow: 0, alpha: 0, drag: 1, fall: 0 });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', this.place);
    geometry.setAttribute('aSize', this.sizes);
    geometry.setAttribute('aLook', this.looks);
    this.points = new THREE.Points(geometry, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: POINT_VERTEX, fragmentShader: POINT_FRAGMENT, transparent: true, depthWrite: false,
      blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending,
    }));
    this.points.frustumCulled = false;
    this.points.visible = false;
    scene.add(this.points);
  }

  puff(at: THREE.Vector3, count: number, look: PuffLook): void {
    const scale = this.kit.quality === 'low' ? 0.4 : this.kit.quality === 'medium' ? 0.7 : 1;
    const amount = Math.max(1, Math.round(count * scale * (this.kit.reducedMotion ? 0.5 : 1)));
    const spread = look.spread ?? 0.4;
    this.tint.setHex(look.colour).multiplyScalar(look.bright ?? 1);
    for (let i = 0; i < amount; i += 1) {
      const n = this.next;
      this.next = (this.next + 1) % this.most;
      const one = this.puffs[n];
      const a = Math.random() * Math.PI * 2;
      const push = look.force * (0.35 + Math.random() * 0.65);
      one.x = at.x + (Math.random() - 0.5) * spread; one.y = at.y + (Math.random() - 0.5) * spread * 0.5; one.z = at.z + (Math.random() - 0.5) * spread;
      one.vx = Math.cos(a) * push; one.vz = Math.sin(a) * push; one.vy = look.rise * (0.6 + Math.random() * 0.8);
      one.age = 0; one.span = look.span * (0.7 + Math.random() * 0.6);
      one.size = look.size * (0.7 + Math.random() * 0.6); one.grow = look.grow;
      one.alpha = look.alpha; one.drag = 1.8; one.fall = look.fall ?? 0;
      this.looks.setXYZW(n, this.tint.r, this.tint.g, this.tint.b, 0);
    }
    this.live = 1;
  }

  clear(): void { for (const one of this.puffs) one.age = one.span; }

  update(dt: number): void {
    if (this.live === 0) return;
    this.kit.renderer.getDrawingBufferSize(this.pixels);
    this.uniforms.uPixels.value = this.pixels.y / 2;
    this.live = 0;
    for (let i = 0; i < this.most; i += 1) {
      const one = this.puffs[i];
      if (one.age >= one.span) { this.looks.setW(i, 0); this.sizes.setX(i, 0); continue; }
      this.live += 1;
      one.age += dt;
      const slow = Math.max(0, 1 - dt * one.drag);
      one.vx *= slow; one.vz *= slow;
      one.vy = one.vy * slow - one.fall * dt;
      one.x += one.vx * dt; one.y = Math.max(-0.85, one.y + one.vy * dt); one.z += one.vz * dt;
      const t = Math.min(1, one.age / one.span);
      this.place.setXYZ(i, one.x, one.y, one.z);
      this.sizes.setX(i, one.size * (1 + one.grow * t));
      this.looks.setW(i, one.alpha * Math.min(1, t * 9) * (1 - t));
    }
    this.points.visible = this.live > 0;
    this.place.needsUpdate = true;
    this.sizes.needsUpdate = true;
    this.looks.needsUpdate = true;
  }
}

const DUST_VERTEX = `
attribute vec4 aSeed;
uniform float uPixels;
uniform float uTime;
uniform float uCarried;
varying float vLight;
void main() {
  vec3 p = position;
  p.z = mod(p.z + uCarried * (0.5 + aSeed.x * 0.5) + 34.0, 44.0) - 34.0;
  p.x += sin(uTime * (0.2 + aSeed.y * 0.3) + aSeed.z * 6.28) * 0.5;
  p.y += sin(uTime * (0.15 + aSeed.z * 0.25) + aSeed.y * 6.28) * 0.4;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  // Brightest over the aisles, where the lamps hang.
  float off = (abs(p.x) - 5.3) * 0.75;
  float shaft = exp(-off * off);
  float depth = -mv.z;
  vLight = (0.14 + shaft * 0.6) * smoothstep(3.0, 7.0, depth) * (1.0 - smoothstep(26.0, 46.0, depth)) * (0.6 + 0.4 * sin(uTime * aSeed.w * 2.0 + aSeed.x * 6.28));
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.5, (0.025 + aSeed.w * 0.045) * uPixels * projectionMatrix[1][1] / max(0.1, depth));
}`;
const DUST_FRAGMENT = `
varying float vLight;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = vLight * max(0.0, 1.0 - r);
  if (a < 0.004) discard;
  gl_FragColor = vec4(vec3(1.0, 0.9, 0.72), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Dust in the light. It is carried along by the belt, so it shows how fast the belt runs. */
export class Dust {
  private readonly uniforms = { uPixels: { value: 400 }, uTime: { value: 0 }, uCarried: { value: 0 } };
  private readonly pixels = new THREE.Vector2();
  private readonly geometry = new THREE.BufferGeometry();

  constructor(private readonly kit: Kit, scene: THREE.Scene) {
    const most = 520;
    const place = new Float32Array(most * 3);
    const seed = new Float32Array(most * 4);
    for (let i = 0; i < most; i += 1) {
      place[i * 3] = (Math.random() - 0.5) * 17;
      place[i * 3 + 1] = -0.4 + Math.random() * 5;
      place[i * 3 + 2] = Math.random() * 44;
      for (let k = 0; k < 4; k += 1) seed[i * 4 + k] = Math.random();
    }
    this.geometry.setAttribute('position', new THREE.BufferAttribute(place, 3));
    this.geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    const points = new THREE.Points(this.geometry, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: DUST_VERTEX, fragmentShader: DUST_FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    points.frustumCulled = false;
    scene.add(points);
  }

  update(dt: number, moved: number): void {
    const { quality, reducedMotion } = this.kit;
    this.geometry.setDrawRange(0, quality === 'low' ? 110 : quality === 'medium' ? 300 : 520);
    this.kit.renderer.getDrawingBufferSize(this.pixels);
    this.uniforms.uPixels.value = this.pixels.y / 2;
    this.uniforms.uTime.value += dt * (reducedMotion ? 0.3 : 1);
    this.uniforms.uCarried.value = (this.uniforms.uCarried.value + moved * (reducedMotion ? 0.2 : 0.8)) % 88;
  }
}

const SHAFT_VERTEX = `
varying vec3 vNormalView;
varying vec3 vView;
varying float vDown;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormalView = normalize(normalMatrix * normal);
  vView = mv.xyz;
  vDown = uv.y;
  gl_Position = projectionMatrix * mv;
}`;
const SHAFT_FRAGMENT = `
uniform float uStrength;
varying vec3 vNormalView;
varying vec3 vView;
varying float vDown;
void main() {
  float facing = abs(dot(normalize(vNormalView), normalize(vView)));
  float depth = -vView.z;
  float a = pow(clamp(facing, 0.0, 1.0), 2.2) * pow(clamp(vDown, 0.0, 1.0), 1.3) * smoothstep(5.0, 12.0, depth) * (1.0 - smoothstep(30.0, 50.0, depth));
  gl_FragColor = vec4(vec3(1.0, 0.86, 0.62), a * uStrength);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** The cones of light under the lamps, all in one mesh. */
export function shaftMaterial(): { material: THREE.ShaderMaterial; strength: { value: number } } {
  const uniforms = { uStrength: { value: 0.2 } };
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader: SHAFT_VERTEX, fragmentShader: SHAFT_FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  return { material, strength: uniforms.uStrength };
}
