// How a frame is drawn: the hall into a smoothed high-range picture, a glow
// round whatever is brighter than white, tone mapping, then a last grade that
// darkens the corners and reddens them in a jam. On low quality the hall is
// drawn straight to the screen and none of this runs.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Kit } from '../platform/kit/types';

const VERTEX = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

/** Takes the drawn hall over, and holds every pixel to a sane range: one bad one would spread through the glow. */
const TAKE = `
uniform sampler2D tScene;
varying vec2 vUv;
void main() { gl_FragColor = vec4(clamp(texture2D(tScene, vUv).rgb, vec3(0.0), vec3(24.0)), 1.0); }`;

const GRADE = `
uniform sampler2D tDiffuse;
uniform float uAlarm;
uniform float uWarm;
uniform float uTime;
varying vec2 vUv;
float speck(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  vec2 p = vUv - 0.5;
  float edge = smoothstep(0.1, 0.52, dot(p, p));
  float light = dot(c, vec3(0.299, 0.587, 0.114));
  // Cool shadows, warm lights, and a little more colour than the lamps give.
  c = mix(vec3(light), c, 1.1);
  c += mix(vec3(-0.008, 0.002, 0.018), vec3(0.016, 0.006, -0.012), smoothstep(0.15, 0.75, light));
  c *= 1.0 - 0.42 * edge;
  c = mix(c, vec3(0.95, 0.42, 0.06), uWarm * edge * 0.2);
  c = mix(c, vec3(0.72, 0.05, 0.03), uAlarm * edge * 0.6);
  c += (speck(vUv * 700.0 + uTime) - 0.5) * 0.014;
  gl_FragColor = vec4(c, 1.0);
}`;

export class Pipeline {
  private target: THREE.WebGLRenderTarget | null = null;
  private composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private samples = -1;
  private readonly size = new THREE.Vector2();
  private readonly drawn = new THREE.Vector2();
  private readonly uniforms = {
    tDiffuse: { value: null as THREE.Texture | null },
    uAlarm: { value: 0 },
    uWarm: { value: 0 },
    uTime: { value: 0 },
  };

  private readonly taken = { tScene: { value: null as THREE.Texture | null } };

  constructor(private readonly kit: Kit, private readonly scene: THREE.Scene, private readonly camera: THREE.PerspectiveCamera) {}

  /** alarm: a jam. warm: how far the worth of a bookcase is raised. Both 0 to 1. */
  update(dt: number, alarm: number, warm: number): void {
    this.uniforms.uAlarm.value = alarm;
    this.uniforms.uWarm.value += (warm - this.uniforms.uWarm.value) * Math.min(1, dt * 3);
    if (!this.kit.reducedMotion) this.uniforms.uTime.value = (this.uniforms.uTime.value + dt * 7) % 10;
  }

  render(renderer: THREE.WebGLRenderer): void {
    if (this.kit.quality === 'low') {
      this.release();
      renderer.render(this.scene, this.camera);
      return;
    }
    renderer.getDrawingBufferSize(this.size);
    const samples = this.kit.quality === 'high' ? 4 : 2;
    if (samples !== this.samples) this.release();
    if (!this.composer || !this.target) this.build(renderer, samples);
    if (!this.composer || !this.target || !this.bloom) return;
    if (!this.size.equals(this.drawn)) {
      this.drawn.copy(this.size);
      this.target.setSize(this.size.x, this.size.y);
      // Sized directly: the composer's own setSize would multiply these pixels by the pixel ratio once more.
      this.composer.renderTarget1.setSize(this.size.x, this.size.y);
      this.composer.renderTarget2.setSize(this.size.x, this.size.y);
      // The glow is soft, so half the pixels each way are enough for it.
      this.bloom.setSize(Math.ceil(this.size.x / 2), Math.ceil(this.size.y / 2));
    }
    // Only this target is multisampled: the full-screen passes after it gain nothing from it.
    renderer.setRenderTarget(this.target);
    renderer.clear();
    renderer.render(this.scene, this.camera);
    renderer.setRenderTarget(null);
    this.composer.render();
  }

  private build(renderer: THREE.WebGLRenderer, samples: number): void {
    const { x, y } = this.size;
    this.samples = samples;
    this.drawn.set(0, 0);
    this.target = new THREE.WebGLRenderTarget(x, y, { type: THREE.HalfFloatType, samples });
    this.taken.tScene.value = this.target.texture;
    this.composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(x, y, { type: THREE.HalfFloatType, depthBuffer: false }));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(x / 2, y / 2), 0.3, 0.5, 1);
    this.composer.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms: this.taken, vertexShader: VERTEX, fragmentShader: TAKE, depthTest: false, depthWrite: false })));
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.composer.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: GRADE, depthTest: false, depthWrite: false })));
  }

  private release(): void {
    if (!this.composer) return;
    for (const pass of this.composer.passes) pass.dispose();
    this.composer.dispose();
    this.target?.dispose();
    this.composer = null;
    this.target = null;
    this.bloom = null;
    this.samples = -1;
  }
}
