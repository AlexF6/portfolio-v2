import * as THREE from 'three';

export type MorphTarget =
  | 'ring'
  | 'orbital'
  | 'globe'
  | 'silicon'
  | 'cover-studio'
  | 'clips'
  | 'hourglass'
  | 'planets'
  | 'web-craft'
  | 'cube'
  | 'experience'
  | 'monolith'
  | 'contact';

export interface StageTelemetry {
  fps: number | null;
  webglVersion: 'WEBGL2' | 'WEBGL1' | 'STATIC';
  particleCount: number;
  target: MorphTarget;
}

export interface OrbitalStageHandle {
  setMorphTarget: (target: MorphTarget, instant?: boolean) => void;
  setScrollMorph: (from: MorphTarget, to: MorphTarget, mix: number, lightMix: number) => void;
  setThemeSurface: (surface: 'dark' | 'light') => void;
  setExperienceMode: (active: boolean) => void;
  setScrollMetrics: (heroRatio: number, velocity: number) => void;
  setAudioEnergy: (energy: number) => void;
  setParked: (parked: boolean) => void;
  triggerShockwave: (strength?: number) => void;
  destroy: () => void;
}

interface TargetConfig {
  shiftX: number;
  camZ: number;
  camY: number;
  wireOpacity: number;
  amberBoost: number;
  spinSpeed: number;
  baseRotX: number;
  baseRotY: number;
  baseRotZ: number;
  scale: number;
  alpha: number;
}

const TARGET_CONFIG: Record<MorphTarget, TargetConfig> = {
  ring: {
    shiftX: 0.14,
    camZ: 6.8,
    camY: 0.0,
    wireOpacity: 0.0,
    amberBoost: 0.72,
    spinSpeed: 0.08,
    baseRotX: 0.14,
    baseRotY: 0.0,
    baseRotZ: 0.0,
    scale: 1.12,
    alpha: 0.56,
  },
  orbital: {
    shiftX: -0.02,
    camZ: 8.6,
    camY: -0.52,
    wireOpacity: 0.36,
    amberBoost: 0.38,
    spinSpeed: 0.0,
    baseRotX: 0.56,
    baseRotY: -0.22,
    baseRotZ: 0.0,
    scale: 0.94,
    alpha: 1.0,
  },
  globe: {
    shiftX: 0.28,
    camZ: 7.5,
    camY: -0.06,
    wireOpacity: 0.0,
    amberBoost: 0.78,
    spinSpeed: 0.16,
    baseRotX: 0.22,
    baseRotY: 0.8,
    baseRotZ: -0.14,
    scale: 0.88,
    alpha: 0.84,
  },
  silicon: {
    shiftX: 0.27,
    camZ: 7.4,
    camY: 0.04,
    wireOpacity: 0.0,
    amberBoost: 0.9,
    spinSpeed: 0.16,
    baseRotX: 0.62,
    baseRotY: 0.55,
    baseRotZ: -0.14,
    scale: 0.92,
    alpha: 0.88,
  },
  'cover-studio': {
    shiftX: 0.34,
    camZ: 9.2,
    camY: -0.04,
    wireOpacity: 0.0,
    amberBoost: 0.82,
    spinSpeed: 0.14,
    baseRotX: 0.44,
    baseRotY: 0.0,
    baseRotZ: -0.24,
    scale: 0.8,
    alpha: 0.32,
  },
  clips: {
    shiftX: -0.34,
    camZ: 9.1,
    camY: 0.02,
    wireOpacity: 0.0,
    amberBoost: 0.88,
    spinSpeed: 0.0,
    baseRotX: 0.14,
    baseRotY: 0.26,
    baseRotZ: 0.0,
    scale: 0.78,
    alpha: 0.28,
  },
  hourglass: {
    shiftX: 0.22,
    camZ: 8.0,
    camY: 0.0,
    wireOpacity: 0.0,
    amberBoost: 0.96,
    spinSpeed: 0.14,
    baseRotX: 0.14,
    baseRotY: 0.22,
    baseRotZ: -0.06,
    scale: 0.8,
    alpha: 0.95,
  },
  planets: {
    shiftX: 0.22,
    camZ: 7.6,
    camY: 0.05,
    wireOpacity: 0.0,
    amberBoost: 0.85,
    spinSpeed: 0.15,
    baseRotX: 0.38,
    baseRotY: -0.2,
    baseRotZ: 0.14,
    scale: 0.98,
    alpha: 0.78,
  },
  'web-craft': {
    shiftX: 0.0,
    camZ: 9.2,
    camY: -0.04,
    wireOpacity: 0.0,
    amberBoost: 0.68,
    spinSpeed: 0.11,
    baseRotX: 0.28,
    baseRotY: -0.18,
    baseRotZ: 0.1,
    scale: 0.8,
    alpha: 0.2,
  },
  cube: {
    shiftX: 0.34,
    camZ: 8.4,
    camY: 0.18,
    wireOpacity: 0.0,
    amberBoost: 0.74,
    spinSpeed: 0.14,
    baseRotX: 0.42,
    baseRotY: 0.65,
    baseRotZ: 0.14,
    scale: 0.82,
    alpha: 0.34,
  },
  experience: {
    shiftX: -0.26,
    camZ: 7.5,
    camY: 0.0,
    wireOpacity: 0.0,
    amberBoost: 0.65,
    spinSpeed: 0.18,
    baseRotX: 0.16,
    baseRotY: 0.0,
    baseRotZ: 0.18,
    scale: 0.92,
    alpha: 0.54,
  },
  monolith: {
    shiftX: 0.0,
    camZ: 6.7,
    camY: 0.0,
    wireOpacity: 0.0,
    amberBoost: 0.96,
    spinSpeed: 0.16,
    baseRotX: 0.26,
    baseRotY: 0.52,
    baseRotZ: 0.16,
    scale: 1.12,
    alpha: 0.66,
  },
  contact: {
    shiftX: 0.0,
    camZ: 7.6,
    camY: -0.35,
    wireOpacity: 0.0,
    amberBoost: 0.82,
    spinSpeed: 0.02,
    baseRotX: 0.0,
    baseRotY: 0.0,
    baseRotZ: 0.0,
    scale: 1.0,
    alpha: 0.44,
  },
};

const SHARED_DEFORM_GLSL = `
  vec3 computeFluidDeform(
    vec3 basePos,
    vec3 ptrLocal,
    vec2 ptrVel,
    float ptrActive,
    float time,
    float scrollVel,
    float textMode
  ) {
    vec3 pos = basePos;

    // Ultra-calm, slow organic breathing (attenuated in textMode so letters stay crisp)
    float breath = sin(time * 0.28 + basePos.x * 1.15 + basePos.y * 0.9) * mix(0.032, 0.008, textMode);
    float curl = cos(time * 0.22 + basePos.z * 1.4 - basePos.x * 0.8) * mix(0.016, 0.005, textMode);
    pos += normalize(basePos + vec3(0.0001)) * breath;
    pos.y += curl;

    // Tactile elastic magnetic deformation around 3D local-space pointer
    // In textMode (contact wordmark), radius tightens to a delicate local pocket like the footer marquee
    vec3 delta = pos - ptrLocal;
    float dist = length(delta);
    float velMag = clamp(length(ptrVel) * 1.85, 0.0, 1.15);

    float falloff = mix(0.56, 3.6, textMode);
    float influence = exp(-dist * dist * falloff) * ptrActive;
    float rippleWave = sin(dist * 3.5 - time * 3.5) * exp(-dist * mix(0.85, 2.4, textMode)) * ptrActive;

    vec3 pushDir = normalize(delta + vec3(0.0001));
    float pushStrength = (mix(0.34, 0.14, textMode) + velMag * mix(0.22, 0.08, textMode)) * influence;
    pos += pushDir * pushStrength;

    pos.xy += ptrVel * (mix(0.28, 0.09, textMode) * influence);
    pos.z += (mix(0.26, 0.08, textMode) * influence) + rippleWave * (mix(0.09, 0.02, textMode) + velMag * mix(0.06, 0.015, textMode));

    // Subtle rigid vertical parallax lag on scroll (never bends or distorts sculpture geometry)
    float sLag = clamp(scrollVel, -1.2, 1.2);
    pos.y -= sLag * 0.045;

    return pos;
  }
`;

const WIRE_VERTEX_SHADER = `
  uniform float uTime;
  uniform vec3 uPointerLocal;
  uniform vec2 uPointerVel;
  uniform float uPointerActive;
  uniform float uScrollVel;
  uniform float uAudioEnergy;

  varying float vInfluence;
  varying float vDepth;

  ${SHARED_DEFORM_GLSL}

  void main() {
    vec3 deformed = computeFluidDeform(
      position,
      uPointerLocal,
      uPointerVel,
      uPointerActive,
      uTime,
      uScrollVel,
      0.0
    );
    float audioCrest = exp(-(position.x * position.x) / 4.2) * uAudioEnergy;
    deformed.y += audioCrest * (0.14 + 0.08 * sin(position.x * 2.2 - uTime * 2.1 + position.z * 1.2));

    float d = length(position - uPointerLocal);
    vInfluence = clamp(exp(-d * d * 0.32) * uPointerActive + audioCrest * 0.35, 0.0, 1.0);

    vec4 mvPos = modelViewMatrix * vec4(deformed, 1.0);
    vDepth = 1.0 - clamp((-mvPos.z - 2.5) / 8.5, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const WIRE_FRAGMENT_SHADER = `
  uniform float uWireOpacity;
  uniform float uAmberBoost;
  uniform float uLightTheme;
  uniform float uGlobalAlpha;
  varying float vInfluence;
  varying float vDepth;

  void main() {
    vec3 darkInk = vec3(0.95, 0.95, 0.94);
    vec3 lightInk = vec3(0.1, 0.11, 0.13);
    vec3 baseCol = mix(darkInk, lightInk, uLightTheme);
    vec3 amber = mix(vec3(0.91, 0.725, 0.286), vec3(0.65, 0.43, 0.07), uLightTheme);
    vec3 col = mix(baseCol, amber, clamp(vInfluence * 0.6 + uAmberBoost * 0.22, 0.0, 0.78));
    float alpha = uWireOpacity * uGlobalAlpha * mix(0.45, 1.0, vDepth) * (1.0 + vInfluence * 0.6);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
  }
`;

const POINT_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uMorphMix;
  uniform float uAmberBoost;
  uniform vec3 uPointerLocal;
  uniform vec2 uPointerVel;
  uniform float uPointerActive;
  uniform float uScrollVel;
  uniform float uShockwave;
  uniform float uAudioEnergy;
  uniform float uHourglassFlow;
  uniform float uTextMode;

  attribute vec3 aTarget;
  attribute float aSeed;

  varying float vDepth;
  varying float vAccent;
  varying float vInfluence;

  ${SHARED_DEFORM_GLSL}

  void main() {
    // Smooth, cohesive cosmic swirl during morph transitions (no chaotic scatter)
    float arc = sin(uMorphMix * 3.14159265) * (0.55 + aSeed * 0.45);
    vec3 blended = mix(position, aTarget, uMorphMix);
    float swirlAngle = arc * 0.38;
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    blended.xz = mat2(cs, -sn, sn, cs) * blended.xz;
    blended.z += arc * (aSeed - 0.5) * 0.32;
    blended += normalize(blended + vec3(0.0001)) * (arc * 0.11);

    // Interactive radial shockwave burst (triggered on Story clicks, chapter jumps, & portal entry)
    if (uShockwave > 0.001) {
      vec3 burstDir = normalize(blended + vec3(sin(aSeed * 43.1), cos(aSeed * 27.3), sin(aSeed * 19.7)) * 0.65);
      blended += burstDir * uShockwave * (1.2 + aSeed * 2.1);
    }

    float drift = sin(uTime * 0.34 + aSeed * 6.2831) * 0.016;
    blended += normalize(blended + vec3(0.0001)) * drift;

    // Zero-cost GPU sand-stream animation when displaying the hourglass sculpture
    float streamMask = 0.0;
    if (uHourglassFlow > 0.001) {
      float radXZ = length(blended.xz);
      streamMask =
        (1.0 - smoothstep(0.055, 0.105, radXZ)) *
        smoothstep(-1.24, -1.06, blended.y) *
        (1.0 - smoothstep(0.18, 0.34, blended.y));
      if (streamMask > 0.001) {
        float fall = fract((0.28 - blended.y) / 1.48 + uTime * 0.62 + aSeed * 0.14);
        blended.y = mix(blended.y, 0.28 - fall * 1.48, uHourglassFlow * streamMask);
      }
    }

    vec3 pos = computeFluidDeform(
      blended,
      uPointerLocal,
      uPointerVel,
      uPointerActive,
      uTime,
      uScrollVel,
      uTextMode
    );

    vec3 delta = blended - uPointerLocal;
    float dist = length(delta);
    float inf = exp(-dist * dist * mix(0.56, 3.6, uTextMode)) * uPointerActive;
    pos += normalize(delta + vec3(0.0001)) * (inf * mix(0.14, 0.05, uTextMode) * (0.45 + aSeed));
    float audioLift = exp(-(blended.x * blended.x) / 4.2) * uAudioEnergy * (1.0 - uTextMode);
    pos.y += audioLift * (0.14 + 0.08 * sin(blended.x * 2.2 - uTime * 2.1 + blended.z * 1.2));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthNorm = clamp((-mvPosition.z - 2.5) / 8.5, 0.0, 1.0);
    vDepth = 1.0 - depthNorm;
    vInfluence = inf;
    vAccent = step(0.91 - uAmberBoost * 0.16 - inf * 0.2, fract(aSeed * 13.37));

    float baseSize = mix(1.4, 3.35, aSeed) * (1.0 + inf * 0.48 + abs(uScrollVel) * 0.12);
    gl_PointSize = baseSize * uPixelRatio * (6.4 / max(-mvPosition.z, 1.4));
  }
`;

const POINT_FRAGMENT_SHADER = `
  uniform float uAmberBoost;
  uniform float uLightTheme;
  uniform float uGlobalAlpha;
  varying float vDepth;
  varying float vAccent;
  varying float vInfluence;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float r = length(c);
    if (r > 0.5) discard;

    float alpha = smoothstep(0.5, 0.06, r) * mix(0.32, 0.95, vDepth) * uGlobalAlpha;
    if (alpha < 0.005) discard;

    vec3 darkInk = vec3(0.97, 0.97, 0.96);
    vec3 lightInk = vec3(0.09, 0.1, 0.12);
    vec3 baseCol = mix(darkInk, lightInk, uLightTheme);
    vec3 amber = mix(vec3(0.92, 0.73, 0.29), vec3(0.62, 0.41, 0.06), uLightTheme);

    float tint = vAccent * (0.38 + uAmberBoost * 0.62) + vInfluence * 0.28;
    vec3 col = mix(baseCol, amber, clamp(tint, 0.0, 0.96));

    gl_FragColor = vec4(col, alpha);
  }
`;

const DUST_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScrollOffset;
  uniform float uScrollVel;
  uniform vec2 uPointerNdc;

  attribute float aSeed;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    // Continuous vertical parallax stream tied to page scroll
    p.y = mod(p.y + uScrollOffset * (0.55 + aSeed * 0.95) + 7.0, 14.0) - 7.0;
    p.x += sin(uTime * 0.35 + aSeed * 12.0) * 0.14 - uPointerNdc.x * (0.28 + aSeed * 0.35);
    p.y -= uPointerNdc.y * (0.2 + aSeed * 0.25);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float depth = 1.0 - clamp((-mvPos.z - 2.0) / 14.0, 0.0, 1.0);
    vAlpha = mix(0.14, 0.52, depth) * (1.0 + clamp(abs(uScrollVel) * 0.35, 0.0, 0.6));
    gl_PointSize = mix(1.1, 2.35, aSeed) * uPixelRatio * (5.5 / max(-mvPos.z, 2.0));
  }
`;

const DUST_FRAGMENT_SHADER = `
  uniform float uLightTheme;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float r = length(c);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.1, r) * vAlpha;
    vec3 col = mix(vec3(0.92, 0.93, 0.95), vec3(0.12, 0.13, 0.16), uLightTheme);
    gl_FragColor = vec4(col, a);
  }
`;

function buildNameFormation(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const word = isMobile ? 'ALEX' : 'ALEXSANDER';
  const w = isMobile ? 340 : 680;
  const h = 150;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const ctx = off.getContext('2d');

  const sampled: number[] = [];
  if (ctx) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.font = `800 ${isMobile ? 96 : 88}px "Archivo Variable", Archivo, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(word, w / 2, h / 2);

    const data = ctx.getImageData(0, 0, w, h).data;
    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        if (data[(y * w + x) * 4] > 110) {
          sampled.push(x, y);
        }
      }
    }
  }

  const totalSamples = sampled.length / 2;
  if (totalSamples < 60) {
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const t = (i / count) * 2 - 1;
      out[i3] = t * (isMobile ? 1.8 : 3.6);
      out[i3 + 1] = Math.sin(t * Math.PI * 3) * 0.55;
      out[i3 + 2] = (((i * 11.3) % 1) - 0.5) * 0.35;
    }
    return out;
  }

  const spanX = isMobile ? 3.05 : 7.2;
  const spanY = isMobile ? 1.42 : 1.65;
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const pick = Math.floor(((i * 0.61803398875) % 1) * totalSamples);
    const px = sampled[pick * 2];
    const py = sampled[pick * 2 + 1];
    out[i3] = ((px / w) - 0.5) * spanX;
    out[i3 + 1] = (0.5 - py / h) * spanY + 0.55;
    out[i3 + 2] = (((i * 17.3) % 1) - 0.5) * 0.3;
  }

  return out;
}

// Hero shape: a Möbius "audio ribbon". A single twisted band whose width follows
// a waveform envelope. `u` runs around the loop, `w` across the band (-1..1).
// The width and ripple only use integer multiples of u, so the surface closes
// cleanly even though w flips sign at the seam (the Möbius twist).
const RIBBON_RADIUS = 2.15;
const RIBBON_WIDTH = 1.08;

function ribbonAt(u: number, w: number, out: Float32Array, i3: number) {
  const width = RIBBON_WIDTH * (0.8 + 0.2 * Math.sin(5 * u + 0.6));
  const half = u * 0.5;
  const r = RIBBON_RADIUS + width * w * Math.cos(half);
  out[i3] = r * Math.cos(u);
  out[i3 + 1] = r * Math.sin(u);
  out[i3 + 2] = width * w * Math.sin(half) + 0.09 * Math.sin(7 * u);
}

// Quad-edge wireframe (cleaner than triangle diagonals): `vSeg + 1` lines along
// the loop plus a rung across the band at every `uSeg` step.
function buildRibbonWire(uSeg: number, vSeg: number): THREE.BufferGeometry {
  const pts = new Float32Array((uSeg + 1) * (vSeg + 1) * 3);
  for (let k = 0; k <= uSeg; k++) {
    const u = (k / uSeg) * Math.PI * 2;
    for (let j = 0; j <= vSeg; j++) {
      ribbonAt(u, -1 + (2 * j) / vSeg, pts, (k * (vSeg + 1) + j) * 3);
    }
  }
  const at = (k: number, j: number) => (k * (vSeg + 1) + j) * 3;
  const segs: number[] = [];
  const push = (a: number, b: number) => {
    segs.push(pts[a], pts[a + 1], pts[a + 2], pts[b], pts[b + 1], pts[b + 2]);
  };
  for (let k = 0; k < uSeg; k++) {
    for (let j = 0; j <= vSeg; j++) push(at(k, j), at(k + 1, j));
    for (let j = 0; j < vSeg; j++) push(at(k, j), at(k, j + 1));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(segs), 3));
  return geo;
}


// ---------------------------------------------------------------------------
// Hero shape registry. The 'orbital' target (first screen) can be any of these.
// Pick one with ?shape=terrain | ribbon (default: terrain).
// Each shape supplies a wireframe, a particle sampler and camera/rotation tuning.
// The terrain's vertical axis is Y, so yaw spins around "up".
// ---------------------------------------------------------------------------
export type HeroShape = 'terrain' | 'ribbon';

interface HeroShapeDef {
  wire: (compact: boolean) => THREE.BufferGeometry;
  fill: (i: number, jitter: number, out: Float32Array, i3: number) => void;
  config: Partial<TargetConfig>;
  /** Keep the shape facing the viewer instead of spinning continuously. */
  lockSpin: boolean;
}

const frac = (n: number) => n - Math.floor(n);
const PHI = 0.61803398875;
const PSI = 0.7548776662;

function segmentsToGeometry(segs: number[]): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(segs), 3));
  return geo;
}

// ---- terrain: a spectrogram drawn as ridge lines (rows of an audio landscape)
const TERRAIN_X = 3.5;
const TERRAIN_Z = 2.7;

function terrainHeight(x: number, z: number): number {
  const peak = Math.exp(-(x * x) / 3.1);
  const n =
    0.5 * Math.sin(3.1 * x + 1.7 * z) +
    0.3 * Math.sin(6.3 * x - 2.3 * z + 1.0) +
    0.2 * Math.sin(11.7 * x + 0.9 * z);
  const depthFade = 1 - 0.3 * (Math.abs(z) / TERRAIN_Z);
  return (0.12 + peak * 1.75 * (0.5 + 0.5 * n)) * depthFade - 0.85;
}

function buildTerrainWire(compact: boolean): THREE.BufferGeometry {
  const rows = compact ? 22 : 34;
  const cols = compact ? 90 : 140;
  const segs: number[] = [];
  for (let r = 0; r < rows; r++) {
    const z = -TERRAIN_Z + (2 * TERRAIN_Z * r) / (rows - 1);
    for (let c = 0; c < cols; c++) {
      const x0 = -TERRAIN_X + (2 * TERRAIN_X * c) / cols;
      const x1 = -TERRAIN_X + (2 * TERRAIN_X * (c + 1)) / cols;
      segs.push(x0, terrainHeight(x0, z), z, x1, terrainHeight(x1, z), z);
    }
  }
  return segmentsToGeometry(segs);
}

function fillTerrain(i: number, jitter: number, out: Float32Array, i3: number) {
  const x = (frac(i * PHI) * 2 - 1) * TERRAIN_X;
  // Half the points sit exactly on a ridge row so the lines read as dotted peaks.
  const rows = 34;
  const z =
    i % 2 === 0
      ? -TERRAIN_Z + (2 * TERRAIN_Z * Math.floor(frac(i * PSI) * rows)) / (rows - 1)
      : (frac(i * PSI) * 2 - 1) * TERRAIN_Z;
  out[i3] = x;
  out[i3 + 1] = terrainHeight(x, z) + jitter * 0.5;
  out[i3 + 2] = z;
}

const HERO_SHAPES: Record<HeroShape, HeroShapeDef> = {
  terrain: {
    wire: buildTerrainWire,
    fill: fillTerrain,
    lockSpin: true,
    config: {
      shiftX: -0.02,
      camZ: 8.6,
      camY: -0.52,
      wireOpacity: 0.36,
      amberBoost: 0.38,
      spinSpeed: 0,
      baseRotX: 0.56,
      baseRotY: -0.22,
      baseRotZ: 0,
      scale: 0.94,
    },
  },
  ribbon: {
    wire: (compact) => buildRibbonWire(compact ? 110 : 168, 8),
    fill: (i, jitter, out, i3) => {
      const u = frac(i * PHI) * Math.PI * 2;
      const onEdge = i % 3 === 0;
      const w = onEdge ? (Math.floor(i / 3) % 2 === 0 ? 1 : -1) : frac(i * PSI) * 2 - 1;
      ribbonAt(u, w, out, i3);
      out[i3] += jitter * 0.6;
      out[i3 + 1] += jitter * 0.6;
      out[i3 + 2] += jitter * 0.6;
    },
    lockSpin: false,
    config: {},
  },
};

function resolveHeroShape(): HeroShape {
  if (typeof window === 'undefined') return 'terrain';
  const q = new URLSearchParams(window.location.search).get('shape');
  return q && q in HERO_SHAPES ? (q as HeroShape) : 'terrain';
}

function hash01(n: number): number {
  const s = Math.sin(n) * 43758.5453123;
  return s - Math.floor(s);
}

function buildFormation(target: MorphTarget, count: number, shape: HeroShape): Float32Array {
  if (target === 'contact') {
    return buildNameFormation(count);
  }

  const out = new Float32Array(count * 3);

  switch (target) {
    case 'orbital': {
      const fill = HERO_SHAPES[shape].fill;
      for (let i = 0; i < count; i++) {
        const jitter = (((i * 19.7) % 1) - 0.5) * 0.14;
        fill(i, jitter, out, i * 3);
      }
      return out;
    }

    case 'silicon': {
      // Dedicated 3D Silicon GPU Die + Compute-Unit Core Grid + Circuit Trace Bus + Floating Neural Core
      const pkgHalf = 1.68;
      const pkgH = 0.16;
      const dieHalf = 0.82;
      const dieTop = 0.36;
      const tracesPerSide = 11;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);

        if (i < count * 0.24) {
          // 1. Machined outer silicon package substrate (crisp 3D rectangular prism edges + corner notches)
          const edge = i % 12;
          const tE = sA * 2 - 1;
          let x = 0;
          let y = 0;
          let z = 0;
          if (edge < 4) {
            const topY = edge < 2 ? pkgH : -pkgH;
            const side = edge % 2 === 0 ? 1 : -1;
            x = tE * pkgHalf;
            y = topY;
            z = side * pkgHalf;
          } else if (edge < 8) {
            const topY = edge < 6 ? pkgH : -pkgH;
            const side = edge % 2 === 0 ? 1 : -1;
            x = side * pkgHalf;
            y = topY;
            z = tE * pkgHalf;
          } else {
            const sx = edge === 8 || edge === 10 ? 1 : -1;
            const sz = edge === 8 || edge === 9 ? 1 : -1;
            x = sx * pkgHalf;
            y = tE * pkgH;
            z = sz * pkgHalf;
          }
          out[i3] = x + (sB - 0.5) * 0.035;
          out[i3 + 1] = y + (sC - 0.5) * 0.025;
          out[i3 + 2] = z + (sB - 0.5) * 0.035;
        } else if (i < count * 0.58) {
          // 2. Elevated central silicon GPU compute die with etched 4x4 CU micro-grid
          if (i < count * 0.42) {
            // Crisp die wireframe & vertical walls
            const edge = i % 12;
            const tE = sA * 2 - 1;
            const y0 = pkgH;
            const y1 = dieTop;
            let x = 0;
            let y = 0;
            let z = 0;
            if (edge < 4) {
              const py = edge < 2 ? y1 : y0;
              const side = edge % 2 === 0 ? 1 : -1;
              x = tE * dieHalf;
              y = py;
              z = side * dieHalf;
            } else if (edge < 8) {
              const py = edge < 6 ? y1 : y0;
              const side = edge % 2 === 0 ? 1 : -1;
              x = side * dieHalf;
              y = py;
              z = tE * dieHalf;
            } else {
              const sx = edge === 8 || edge === 10 ? 1 : -1;
              const sz = edge === 8 || edge === 9 ? 1 : -1;
              x = sx * dieHalf;
              y = y0 + sA * (y1 - y0);
              z = sz * dieHalf;
            }
            out[i3] = x + (sB - 0.5) * 0.028;
            out[i3 + 1] = y + (sC - 0.5) * 0.02;
            out[i3 + 2] = z + (sB - 0.5) * 0.028;
          } else {
            // 4x4 Compute-Unit (CU) top-surface die lattice
            const lineIdx = i % 10;
            const isX = lineIdx < 5;
            const slot = ((lineIdx % 5) / 4) * 2 - 1;
            const span = (sA * 2 - 1) * (dieHalf * 0.92);
            const pos = slot * (dieHalf * 0.78);
            out[i3] = (isX ? span : pos) + (sB - 0.5) * 0.022;
            out[i3 + 1] = dieTop + (sC - 0.5) * 0.018;
            out[i3 + 2] = (isX ? pos : span) + (sB - 0.5) * 0.022;
          }
        } else if (i < count * 0.82) {
          // 3. Radial rectilinear PCB circuit traces & perimeter contact pins on all 4 sides
          const side = i % 4;
          const traceIdx = Math.floor(sB * tracesPerSide);
          const u = ((traceIdx + 0.5) / tracesPerSide) * 2 - 1;
          const along = dieHalf + 0.06 + sA * (pkgHalf - dieHalf - 0.04);
          // Slight outward fan for natural silicon-package routing
          const lateral = u * (dieHalf * 0.82 + (along - dieHalf) * 0.62);
          const pinDrop = sA > 0.92 ? -0.14 * ((sA - 0.92) / 0.08) : 0;
          let x = 0;
          let z = 0;
          if (side === 0) {
            x = along;
            z = lateral;
          } else if (side === 1) {
            x = -along;
            z = lateral;
          } else if (side === 2) {
            x = lateral;
            z = along;
          } else {
            x = lateral;
            z = -along;
          }
          out[i3] = x + (sC - 0.5) * 0.016;
          out[i3 + 1] = pkgH + 0.015 + pinDrop + (sC - 0.5) * 0.014;
          out[i3 + 2] = z + (sC - 0.5) * 0.016;
        } else {
          // 4. Floating harmonic compute core & gyro ring suspended above the silicon die
          if (i < count * 0.91) {
            // Precision tilted compute ring hovering above the die
            const ang = sA * Math.PI * 2;
            const r = 1.18 + (sB - 0.5) * 0.06;
            const rx = Math.cos(ang) * r;
            const rz = Math.sin(ang) * r;
            const tilt = 0.28;
            out[i3] = rx;
            out[i3 + 1] = 0.96 + rz * Math.sin(tilt) + (sC - 0.5) * 0.03;
            out[i3 + 2] = rz * Math.cos(tilt);
          } else {
            // Suspended octahedral neural kernel core above die center
            const phi = Math.acos(1 - 2 * sA);
            const theta = sB * Math.PI * 2;
            const r = 0.36 + (sC - 0.5) * 0.03;
            // Subtle octahedral faceting
            const sx = Math.sin(phi) * Math.cos(theta);
            const sy = Math.cos(phi);
            const sz = Math.sin(phi) * Math.sin(theta);
            const l1 = Math.max(0.65, Math.abs(sx) + Math.abs(sy) + Math.abs(sz));
            out[i3] = (sx / l1) * r * 1.32;
            out[i3 + 1] = 0.96 + (sy / l1) * r * 1.32;
            out[i3 + 2] = (sz / l1) * r * 1.32;
          }
        }
      }
      return out;
    }

    case 'cover-studio': {
      // Saturn — Ringed Gas Giant with Cassini Division + 2 Orbiting Moons (iconic from every 360° angle)
      const moons = [
        { x: 2.58, y: 0.28, z: 1.18, r: 0.24 },
        { x: -2.28, y: -0.22, z: -1.08, r: 0.16 },
      ];
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);

        if (i < count * 0.46) {
          // Dense oblate planet sphere with subtle gas-giant latitude bands
          const phi = Math.acos(1 - 2 * sA);
          const theta = sB * Math.PI * 2;
          const band = 1.0 + Math.sin(phi * 10.0) * 0.015;
          const r = 1.24 * band + (sC - 0.5) * 0.03;
          out[i3] = r * Math.sin(phi) * Math.cos(theta);
          out[i3 + 1] = r * 0.92 * Math.cos(phi);
          out[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        } else if (i < count * 0.92) {
          // Iconic double ring system separated by crisp Cassini Division gap
          const ang = sA * Math.PI * 2;
          const inOuterRing = i >= count * 0.72;
          const r = inOuterRing
            ? 2.34 + sB * 0.52   // Outer A-ring
            : 1.62 + sB * 0.56;  // Inner B-ring (gap 2.18..2.34 = Cassini Division)
          out[i3] = Math.cos(ang) * r;
          out[i3 + 1] = (sC - 0.5) * 0.045;
          out[i3 + 2] = Math.sin(ang) * r;
        } else {
          // 2 small crisp orbiting moons
          const m = moons[i % moons.length];
          const phi = Math.acos(1 - 2 * sA);
          const theta = sB * Math.PI * 2;
          const r = m.r * (0.94 + sC * 0.08);
          out[i3] = m.x + r * Math.sin(phi) * Math.cos(theta);
          out[i3 + 1] = m.y + r * Math.cos(phi);
          out[i3 + 2] = m.z + r * Math.sin(phi) * Math.sin(theta);
        }
      }
      return out;
    }

    case 'clips': {
      // Crisp 9:16 Vertical Cinema Frame Prism + YuNet Active-Speaker Reticle Sphere
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.66) {
          // Crisp 3D 9:16 wireframe prism edges (front & back frames + 4 depth rails)
          const edge = i % 12;
          const w = 1.38;
          const h = 2.38;
          const d = 0.36;
          const tE = sA * 2 - 1;
          const j1 = (sB - 0.5) * 0.055;
          const j2 = (sC - 0.5) * 0.055;
          const zSign = edge % 2 === 0 ? 1 : -1;
          if (edge < 4) {
            const ySign = edge < 2 ? 1 : -1;
            out[i3] = tE * w;
            out[i3 + 1] = ySign * h + j1;
            out[i3 + 2] = zSign * d + j2;
          } else if (edge < 8) {
            const xSign = edge < 6 ? 1 : -1;
            out[i3] = xSign * w + j1;
            out[i3 + 1] = tE * h;
            out[i3 + 2] = zSign * d + j2;
          } else {
            const corner = edge - 8;
            out[i3] = (corner % 2 === 0 ? 1 : -1) * w + j1;
            out[i3 + 1] = (corner < 2 ? 1 : -1) * h + j2;
            out[i3 + 2] = tE * d;
          }
        } else {
          // Centered YuNet tracked speaker sphere + horizontal scan ring
          if (i < count * 0.88) {
            const phi = Math.acos(1 - 2 * sA);
            const theta = sB * Math.PI * 2;
            const rad = 0.78 + (sC - 0.5) * 0.05;
            out[i3] = rad * Math.sin(phi) * Math.cos(theta);
            out[i3 + 1] = rad * Math.cos(phi) + 0.24;
            out[i3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
          } else {
            const a = sA * Math.PI * 2;
            const r = 1.06 + (sB - 0.5) * 0.04;
            out[i3] = Math.cos(a) * r;
            out[i3 + 1] = 0.24 + (sC - 0.5) * 0.04;
            out[i3 + 2] = Math.sin(a) * r;
          }
        }
      }
      return out;
    }

    case 'web-craft': {
      // Crisp Dual-Shell Architectural Geodesic Sphere + Equatorial & Polar Meridian Rings
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.24) {
          // 3 orthogonal crisp orbital meridian rings
          const ringIdx = i % 3;
          const a = sA * Math.PI * 2;
          const r = 2.38 + (sB - 0.5) * 0.05;
          const j = (sC - 0.5) * 0.04;
          if (ringIdx === 0) {
            out[i3] = Math.cos(a) * r;
            out[i3 + 1] = j;
            out[i3 + 2] = Math.sin(a) * r;
          } else if (ringIdx === 1) {
            out[i3] = Math.cos(a) * r;
            out[i3 + 1] = Math.sin(a) * r;
            out[i3 + 2] = j;
          } else {
            out[i3] = j;
            out[i3 + 1] = Math.cos(a) * r;
            out[i3 + 2] = Math.sin(a) * r;
          }
        } else if (i < count * 0.78) {
          // Crisp outer Fibonacci geodesic sphere
          const phi2 = Math.acos(1 - 2 * ((i + 0.5) / count));
          const theta2 = Math.PI * (1 + Math.sqrt(5)) * i;
          const rad2 = 1.98 + (sC - 0.5) * 0.04;
          out[i3] = rad2 * Math.sin(phi2) * Math.cos(theta2);
          out[i3 + 1] = rad2 * Math.cos(phi2);
          out[i3 + 2] = rad2 * Math.sin(phi2) * Math.sin(theta2);
        } else {
          // Inner glowing architectural core sphere
          const phiIn = Math.acos(1 - 2 * sA);
          const thetaIn = sB * Math.PI * 2;
          const radIn = 0.88 + (sC - 0.5) * 0.04;
          out[i3] = radIn * Math.sin(phiIn) * Math.cos(thetaIn);
          out[i3 + 1] = radIn * Math.cos(phiIn);
          out[i3 + 2] = radIn * Math.sin(phiIn) * Math.sin(thetaIn);
        }
      }
      return out;
    }

    case 'experience': {
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const jitter = (((i * 19.7) % 1) - 0.5) * 0.14;
        const hNorm = (i / count) * 2 - 1;
        const turns = 3.2;
        const angle = hNorm * Math.PI * 2 * turns;
        const helixR = 1.32 + jitter * 0.5;
        const yPos = hNorm * 3.15;
        if (i % 7 === 0) {
          const rungT = ((i * 0.317) % 1) * 2 - 1;
          out[i3] = Math.cos(angle) * helixR * rungT;
          out[i3 + 1] = yPos;
          out[i3 + 2] = Math.sin(angle) * helixR * rungT;
        } else {
          const strandOffset = i % 2 === 0 ? 0 : Math.PI;
          out[i3] = Math.cos(angle + strandOffset) * helixR;
          out[i3 + 1] = yPos + jitter * 0.4;
          out[i3 + 2] = Math.sin(angle + strandOffset) * helixR;
        }
      }
      return out;
    }

    case 'ring': {
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        const ringAng = (i / count) * Math.PI * 2 + (sA - 0.5) * 0.08;
        const ringBand = (sB - 0.5) * 0.62 + Math.sin(ringAng * 5.0) * 0.06;
        const ringR = 2.48 + ringBand;
        out[i3] = Math.cos(ringAng) * ringR;
        out[i3 + 1] = Math.sin(ringAng) * ringR;
        out[i3 + 2] = (sC - 0.5) * 0.55;
      }
      return out;
    }

    case 'globe': {
      const medLat = (6.25 * Math.PI) / 180;
      const medLon = (-75.56 * Math.PI) / 180;
      const nx = Math.cos(medLat) * Math.cos(medLon);
      const ny = Math.sin(medLat);
      const nz = Math.cos(medLat) * Math.sin(medLon);
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.05) {
          // Crisp spherical Medellín beacon pin + slender vertical radial spire
          const rad = 2.18 + sA * 0.52;
          const jx = (sB - 0.5) * 0.05;
          const jy = (sC - 0.5) * 0.05;
          const jz = (hash01(i * 51.13 + 3.1) - 0.5) * 0.05;
          out[i3] = nx * rad + jx;
          out[i3 + 1] = ny * rad + jy;
          out[i3 + 2] = nz * rad + jz;
        } else if (i < count * 0.18) {
          // Tilted orbital ring around Earth
          const oa = (i / (count * 0.13)) * Math.PI * 2;
          const orad = 2.92 + (sB - 0.5) * 0.09;
          out[i3] = Math.cos(oa) * orad;
          out[i3 + 1] = Math.sin(oa) * 0.42 + (sC - 0.5) * 0.04;
          out[i3 + 2] = Math.sin(oa) * orad;
        } else if (i < count * 0.34) {
          // Crisp latitude parallels & longitude meridians
          const gr = 2.17;
          if (i % 2 === 0) {
            const latIdx = (i % 5) - 2; // -2..2
            const lat = latIdx * 0.46;
            const lon = sA * Math.PI * 2;
            out[i3] = gr * Math.cos(lat) * Math.cos(lon);
            out[i3 + 1] = gr * Math.sin(lat);
            out[i3 + 2] = gr * Math.cos(lat) * Math.sin(lon);
          } else {
            const lonIdx = i % 6;
            const lon = (lonIdx / 6) * Math.PI * 2;
            const phi = sA * Math.PI;
            out[i3] = gr * Math.sin(phi) * Math.cos(lon);
            out[i3 + 1] = gr * Math.cos(phi);
            out[i3 + 2] = gr * Math.sin(phi) * Math.sin(lon);
          }
        } else {
          const phiG = Math.acos(1 - 2 * sA);
          const thetaG = sB * Math.PI * 2;
          const continentBump =
            Math.sin(phiG * 4.2 + 0.6) * Math.cos(thetaG * 3.1) > 0.12 ? 0.08 : 0.0;
          const gr = 2.15 + continentBump + (sC - 0.5) * 0.035;
          out[i3] = gr * Math.sin(phiG) * Math.cos(thetaG);
          out[i3 + 1] = gr * Math.cos(phiG);
          out[i3 + 2] = gr * Math.sin(phiG) * Math.sin(thetaG);
        }
      }
      return out;
    }

    case 'hourglass': {
      // Sculptural 3D Hourglass: waisted glass bulbs, precision top/bottom caps + 3 pillars,
      // upper sand funnel, pouring neck stream, and conical lower sand mound.
      const halfH = 2.15;
      const capY = 2.22;
      const capR = 1.38;
      const bulbRadius = (absY: number) => {
        const u = Math.min(1, absY / halfH);
        return 0.12 + 1.18 * Math.pow(Math.sin(u * Math.PI * 0.64), 1.32);
      };

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);

        if (i < count * 0.46) {
          // 1. Waisted upper & lower curved glass bulbs
          const sign = i % 2 === 0 ? 1 : -1;
          // Concentrate slightly more points near the curves and neck for a crisp silhouette
          const u = Math.pow(sA, 0.92);
          const absY = u * halfH;
          const r = bulbRadius(absY) + (sC - 0.5) * 0.032;
          const ang = sB * Math.PI * 2;
          out[i3] = Math.cos(ang) * r;
          out[i3 + 1] = sign * absY;
          out[i3 + 2] = Math.sin(ang) * r;
        } else if (i < count * 0.68) {
          // 2. Precision circular end-cap plates + 3 architectural frame pillars
          if (i < count * 0.60) {
            const sign = i % 2 === 0 ? 1 : -1;
            const ang = sA * Math.PI * 2;
            const isRim = sB > 0.35;
            const r = isRim ? capR + (sC - 0.5) * 0.045 : Math.sqrt(sB / 0.35) * capR;
            const thickness = (sC - 0.5) * 0.12;
            out[i3] = Math.cos(ang) * r;
            out[i3 + 1] = sign * capY + thickness;
            out[i3 + 2] = Math.sin(ang) * r;
          } else {
            // 3 slender vertical frame columns spaced 120° apart
            const col = i % 3;
            const colAng = (col / 3) * Math.PI * 2 + Math.PI / 6;
            const colR = capR - 0.08;
            out[i3] = Math.cos(colAng) * colR + (sB - 0.5) * 0.035;
            out[i3 + 1] = (sA * 2 - 1) * capY;
            out[i3 + 2] = Math.sin(colAng) * colR + (sC - 0.5) * 0.035;
          }
        } else if (i < count * 0.80) {
          // 3. Upper sand funnel resting in top bulb
          const absY = 0.22 + Math.pow(sA, 0.72) * 0.95;
          const maxR = Math.max(0.06, bulbRadius(absY) - 0.07);
          const rad = Math.sqrt(sB) * maxR;
          const ang = sC * Math.PI * 2;
          // Subtle funnel dip at the top center
          const dip = absY > 0.92 ? (1 - rad / Math.max(0.08, maxR)) * 0.16 : 0;
          out[i3] = Math.cos(ang) * rad;
          out[i3 + 1] = absY - dip;
          out[i3 + 2] = Math.sin(ang) * rad;
        } else if (i < count * 0.86) {
          // 4. Sparkling vertical sand stream falling through the neck
          const y = -1.18 + sA * 1.42;
          const streamR = (0.022 + (1 - Math.abs(y) / 1.4) * 0.028) * Math.sqrt(sB);
          const ang = sC * Math.PI * 2;
          out[i3] = Math.cos(ang) * streamR;
          out[i3 + 1] = y;
          out[i3 + 2] = Math.sin(ang) * streamR;
        } else {
          // 5. Conical sand mound accumulated at the bottom bulb
          const hNorm = Math.pow(sA, 0.85); // 0 at base (-2.10), 1 at peak (-1.08)
          const y = -2.10 + hNorm * 1.02;
          const coneR = Math.min(bulbRadius(Math.abs(y)) - 0.06, (1 - hNorm) * 1.08);
          const rad = Math.sqrt(sB) * Math.max(0.03, coneR);
          const ang = sC * Math.PI * 2;
          out[i3] = Math.cos(ang) * rad;
          out[i3 + 1] = y;
          out[i3 + 2] = Math.sin(ang) * rad;
        }
      }
      return out;
    }

    case 'planets': {
      const planetCenters = [
        { x: -1.75, y: 0.72, z: 0.35, r: 0.66 },
        { x: 1.65, y: 0.52, z: -0.45, r: 0.58 },
        { x: -0.65, y: -1.32, z: 0.55, r: 0.48 },
        { x: 1.12, y: -1.18, z: -0.25, r: 0.44 },
      ];
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.2) {
          const trackIdx = i % 2;
          const ta = sA * Math.PI * 2;
          const tr = trackIdx === 0 ? 1.95 : 2.85;
          out[i3] = Math.cos(ta) * tr;
          out[i3 + 1] = (sB - 0.5) * 0.06;
          out[i3 + 2] = Math.sin(ta) * tr;
        } else {
          const p = planetCenters[i % planetCenters.length];
          const phiP = Math.acos(1 - 2 * sA);
          const thetaP = sB * Math.PI * 2;
          const pr = p.r * (0.94 + sC * 0.1);
          out[i3] = p.x + pr * Math.sin(phiP) * Math.cos(thetaP);
          out[i3 + 1] = p.y + pr * Math.cos(phiP);
          out[i3 + 2] = p.z + pr * Math.sin(phiP) * Math.sin(thetaP);
        }
      }
      return out;
    }

    case 'cube': {
      const halfC = 1.82;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        if (i < count * 0.42) {
          const edge = i % 12;
          const tE = sA * 2 - 1;
          const eJit = (sB - 0.5) * 0.06;
          const eJit2 = (sC - 0.5) * 0.06;
          const s1 = edge % 2 === 0 ? -1 : 1;
          const s2 = Math.floor(edge / 2) % 2 === 0 ? -1 : 1;
          if (edge < 4) {
            out[i3] = tE * halfC;
            out[i3 + 1] = s1 * halfC + eJit;
            out[i3 + 2] = s2 * halfC + eJit2;
          } else if (edge < 8) {
            out[i3] = s1 * halfC + eJit;
            out[i3 + 1] = tE * halfC;
            out[i3 + 2] = s2 * halfC + eJit2;
          } else {
            out[i3] = s1 * halfC + eJit;
            out[i3 + 1] = s2 * halfC + eJit2;
            out[i3 + 2] = tE * halfC;
          }
        } else if (i < count * 0.8) {
          const face = i % 6;
          const uF = (sA * 2 - 1) * halfC;
          const vF = (sB * 2 - 1) * halfC;
          const signF = face % 2 === 0 ? 1 : -1;
          if (face < 2) {
            out[i3] = signF * halfC;
            out[i3 + 1] = uF;
            out[i3 + 2] = vF;
          } else if (face < 4) {
            out[i3] = uF;
            out[i3 + 1] = signF * halfC;
            out[i3 + 2] = vF;
          } else {
            out[i3] = uF;
            out[i3 + 1] = vF;
            out[i3 + 2] = signF * halfC;
          }
        } else {
          const phiC = Math.acos(1 - 2 * sA);
          const thetaC = sB * Math.PI * 2;
          const rc = 0.72 + (sC - 0.5) * 0.08;
          out[i3] = rc * Math.sin(phiC) * Math.cos(thetaC);
          out[i3 + 1] = rc * Math.cos(phiC);
          out[i3 + 2] = rc * Math.sin(phiC) * Math.sin(thetaC);
        }
      }
      return out;
    }

    case 'monolith': {
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const sA = hash01(i * 12.9898 + 1.2345);
        const sB = hash01(i * 78.233 + 6.7891);
        const sC = hash01(i * 39.425 + 11.3579);
        const uM = sA * 2 - 1;
        const vM = sB * 2 - 1;
        const wM = sC * 2 - 1;
        const l1 = Math.abs(uM) + Math.abs(vM) + Math.abs(wM) + 0.0001;
        const scaleM = 2.45;
        out[i3] = (uM / l1) * scaleM * 0.92;
        out[i3 + 1] = (vM / l1) * scaleM * 1.28;
        out[i3 + 2] = (wM / l1) * scaleM * 0.92;
      }
      return out;
    }
  }
}

export function mountOrbitalStage(
  canvas: HTMLCanvasElement,
  container: HTMLElement,
  onTelemetry?: (t: StageTelemetry) => void
): OrbitalStageHandle | null {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompact = window.innerWidth < 768;
  const particleCount = isCompact ? 2200 : 10000;
  const dustCount = isCompact ? 240 : 1200;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isCompact,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const webglVersion: 'WEBGL2' | 'WEBGL1' = renderer.capabilities.isWebGL2 ? 'WEBGL2' : 'WEBGL1';
  const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  const heroShape = resolveHeroShape();
  const heroDef = HERO_SHAPES[heroShape];
  Object.assign(TARGET_CONFIG.orbital, heroDef.config);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 0, TARGET_CONFIG.orbital.camZ);

  const root = new THREE.Group();
  root.rotation.set(TARGET_CONFIG.orbital.baseRotX, TARGET_CONFIG.orbital.baseRotY, TARGET_CONFIG.orbital.baseRotZ);
  scene.add(root);

  const sharedUniforms = {
    uTime: { value: 0 },
    uPointerLocal: { value: new THREE.Vector3(0, 0, 0) },
    uPointerVel: { value: new THREE.Vector2(0, 0) },
    uPointerActive: { value: 0 },
    uScrollVel: { value: 0 },
    uAudioEnergy: { value: 0 },
    uAmberBoost: { value: 0.38 },
    uLightTheme: { value: 0 },
    uGlobalAlpha: { value: 1 },
  };

  // 1. Möbius audio-ribbon wireframe (matches the 'orbital' particle formation)
  const wireGeom = heroDef.wire(isCompact);
  const wireUniforms = {
    ...sharedUniforms,
    uWireOpacity: { value: 0.25 },
  };
  const wireMat = new THREE.ShaderMaterial({
    vertexShader: WIRE_VERTEX_SHADER,
    fragmentShader: WIRE_FRAGMENT_SHADER,
    uniforms: wireUniforms,
    transparent: true,
    depthWrite: false,
  });
  const wireMesh = new THREE.LineSegments(wireGeom, wireMat);
  root.add(wireMesh);

  // 2. Primary Morphing Particle Cloud (build only 'orbital' at mount; remaining shapes build lazily on demand or idle)
  const formations: Partial<Record<MorphTarget, Float32Array>> = {};
  const getFormation = (key: MorphTarget): Float32Array => {
    let buf = formations[key];
    if (!buf) {
      buf = buildFormation(key, particleCount, heroShape);
      formations[key] = buf;
    }
    return buf;
  };
  const initialOrbital = getFormation('orbital');
  const seeds = new Float32Array(particleCount);
  for (let i = 0; i < particleCount; i++) {
    seeds[i] = (i * 0.7548776662) % 1;
  }

  const pointsGeo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(new Float32Array(initialOrbital), 3);
  const targetAttr = new THREE.BufferAttribute(new Float32Array(initialOrbital), 3);
  pointsGeo.setAttribute('position', posAttr);
  pointsGeo.setAttribute('aTarget', targetAttr);
  pointsGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

  const pointUniforms = {
    ...sharedUniforms,
    uPixelRatio: { value: dpr },
    uMorphMix: { value: 1 },
    uShockwave: { value: 0 },
    uHourglassFlow: { value: 0 },
    uTextMode: { value: 0 },
  };

  const pointsMat = new THREE.ShaderMaterial({
    vertexShader: POINT_VERTEX_SHADER,
    fragmentShader: POINT_FRAGMENT_SHADER,
    uniforms: pointUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });

  const pointCloud = new THREE.Points(pointsGeo, pointsMat);
  root.add(pointCloud);

  // 4. Ambient Deep-Space Parallax Dust Field (1,400 particles gliding with scroll!)
  const dustPositions = new Float32Array(dustCount * 3);
  const dustSeeds = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    const i3 = i * 3;
    const s1 = (i * 0.61803398875) % 1;
    const s2 = (i * 0.38196601125) % 1;
    const s3 = (i * 0.7548776662) % 1;
    dustPositions[i3] = (s1 - 0.5) * 19.0;
    dustPositions[i3 + 1] = (s2 - 0.5) * 14.0;
    dustPositions[i3 + 2] = -s3 * 11.0 + 1.5;
    dustSeeds[i] = s3;
  }

  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeeds, 1));

  const dustUniforms = {
    uTime: sharedUniforms.uTime,
    uPixelRatio: { value: dpr },
    uScrollOffset: { value: 0 },
    uScrollVel: sharedUniforms.uScrollVel,
    uLightTheme: sharedUniforms.uLightTheme,
    uPointerNdc: { value: new THREE.Vector2(0, 0) },
  };

  const dustMat = new THREE.ShaderMaterial({
    vertexShader: DUST_VERTEX_SHADER,
    fragmentShader: DUST_FRAGMENT_SHADER,
    uniforms: dustUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });

  const dustCloud = new THREE.Points(dustGeo, dustMat);
  scene.add(dustCloud);

  // Pre-allocated scratch vectors
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2(0, 0);
  const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const worldHit = new THREE.Vector3();
  const localHitTarget = new THREE.Vector3();
  const localHitSmooth = new THREE.Vector3();

  let currentTarget: MorphTarget = 'orbital';
  let morphProgress = 1;
  let scrollMorphActive = false;
  let scrollFrom: MorphTarget = 'orbital';
  let scrollTo: MorphTarget = 'orbital';
  let scrollMixTarget = 0;
  let scrollMixSmooth = 0;
  let lightThemeTarget = 0;
  let experienceMode = false;
  let scrollVelTarget = 0;
  let scrollVelSmooth = 0;
  let scrollOffsetAccum = 0;

  let smoothScale = TARGET_CONFIG.orbital.scale;
  let smoothAlpha = 1.0;
  let smoothSpin = TARGET_CONFIG.orbital.spinSpeed;
  let spinAccum = 0;
  let smoothBaseX = TARGET_CONFIG.orbital.baseRotX;
  let smoothBaseY = TARGET_CONFIG.orbital.baseRotY;
  let smoothBaseZ = TARGET_CONFIG.orbital.baseRotZ;

  let pointerInside = false;
  let pointerActiveSmooth = 0;
  let lastPointerMoveAt = 0;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let prevNdcX = 0;
  let prevNdcY = 0;
  let velX = 0;
  let velY = 0;

  let isDragging = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let userRotX = 0;
  let userRotY = 0;

  let viewWidth = 320;
  let viewHeight = 420;
  let viewShift = 0;

  const lerpNum = (a: number, b: number, t: number) => a + (b - a) * t;

  const activeBlendedCfg = (): TargetConfig => {
    if (experienceMode || !scrollMorphActive) return TARGET_CONFIG[currentTarget];
    const a = TARGET_CONFIG[scrollFrom];
    const b = TARGET_CONFIG[scrollTo];
    const t = scrollMixSmooth;
    return {
      shiftX: lerpNum(a.shiftX, b.shiftX, t),
      camZ: lerpNum(a.camZ, b.camZ, t),
      camY: lerpNum(a.camY, b.camY, t),
      wireOpacity: lerpNum(a.wireOpacity, b.wireOpacity, t),
      amberBoost: lerpNum(a.amberBoost, b.amberBoost, t),
      spinSpeed: lerpNum(a.spinSpeed, b.spinSpeed, t),
      baseRotX: lerpNum(a.baseRotX, b.baseRotX, t),
      baseRotY: lerpNum(a.baseRotY, b.baseRotY, t),
      baseRotZ: lerpNum(a.baseRotZ, b.baseRotZ, t),
      scale: lerpNum(a.scale, b.scale, t),
      alpha: lerpNum(a.alpha, b.alpha, t),
    };
  };

  const stageShiftTarget = () => {
    if (viewWidth < 1180) return 0;
    if (experienceMode) {
      // In Story/3D mode keep ring & contact dead center; frame chapter sculptures nicely on the right
      if (currentTarget === 'ring' || currentTarget === 'contact') return 0;
      return 0.16;
    }
    return activeBlendedCfg().shiftX;
  };

  const applyViewShift = () => {
    camera.setViewOffset(viewWidth, viewHeight, -viewWidth * viewShift, 0, viewWidth, viewHeight);
  };

  const resize = () => {
    const rect = container.getBoundingClientRect();
    viewWidth = Math.max(rect.width, 320);
    viewHeight = Math.max(rect.height, 420);
    camera.aspect = viewWidth / viewHeight;
    viewShift = stageShiftTarget();
    applyViewShift();
    camera.updateProjectionMatrix();
    renderer.setSize(viewWidth, viewHeight, false);
    if (reducedMotion) {
      renderer.render(scene, camera);
    }
  };

  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const onPointerMove = (e: PointerEvent) => {
    const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    const ny = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    if (!pointerInside) {
      prevNdcX = clampedX;
      prevNdcY = clampedY;
    }

    velX = Math.max(-1.6, Math.min(1.6, velX + (clampedX - prevNdcX) * 5.6));
    velY = Math.max(-1.6, Math.min(1.6, velY + (clampedY - prevNdcY) * 5.6));
    prevNdcX = clampedX;
    prevNdcY = clampedY;

    pointerX = clampedX;
    pointerY = clampedY;
    pointerNdc.set(clampedX, clampedY);
    pointerInside = true;
    lastPointerMoveAt = performance.now();

    if (isDragging && experienceMode) {
      userRotY += (e.clientX - lastDragX) * 0.0068;
      userRotX += (e.clientY - lastDragY) * 0.0058;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    }
  };

  const onPointerLeave = () => {
    pointerInside = false;
    pointerX = 0;
    pointerY = 0;
    isDragging = false;
  };

  const onPointerDown = (e: PointerEvent) => {
    if (!experienceMode) return;
    isDragging = true;
    lastDragX = e.clientX;
    lastDragY = e.clientY;
    container.style.cursor = 'grabbing';
  };

  const onPointerUp = () => {
    isDragging = false;
    if (experienceMode) container.style.cursor = 'grab';
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('pointerleave', onPointerLeave, { passive: true });
  container.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);

  // Pre-warm remaining morph shapes one per idle slice so scrolling never stalls the main thread
  const prewarmQueue: MorphTarget[] = [
    'globe',
    'silicon',
    'cover-studio',
    'clips',
    'hourglass',
    'planets',
    'web-craft',
    'cube',
    'experience',
    'monolith',
    'ring',
  ];
  let prewarmTimer: number | null = null;
  let prewarmIdleId: number | null = null;
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
  const cancelRic = (window as unknown as { cancelIdleCallback?: (n: number) => void }).cancelIdleCallback;

  const scheduleNextPrewarm = (delayMs: number) => {
    if (destroyed || prewarmQueue.length === 0) return;
    prewarmTimer = window.setTimeout(() => {
      prewarmTimer = null;
      if (destroyed || prewarmQueue.length === 0) return;
      const runOne = () => {
        prewarmIdleId = null;
        if (destroyed) return;
        const nextKey = prewarmQueue.shift();
        if (nextKey && !formations[nextKey]) {
          formations[nextKey] = buildFormation(nextKey, particleCount, heroShape);
        }
        if (prewarmQueue.length > 0) scheduleNextPrewarm(420);
      };
      if (ric) {
        prewarmIdleId = ric(runOne, { timeout: 1200 });
      } else {
        runOne();
      }
    }, delayMs);
  };

  const setScrollMorph = (from: MorphTarget, to: MorphTarget, mix: number, lightMix: number) => {
    if (experienceMode) return;
    const fromBuf = getFormation(from);
    const toBuf = getFormation(to);
    if (!fromBuf || !toBuf) return;

    const clampedMix = Math.max(0, Math.min(1, mix));
    lightThemeTarget = Math.max(0, Math.min(1, lightMix));

    const pairChanged = !scrollMorphActive || from !== scrollFrom || to !== scrollTo;
    scrollMorphActive = true;

    if (pairChanged) {
      const posArr = posAttr.array as Float32Array;
      const tgtArr = targetAttr.array as Float32Array;
      posArr.set(fromBuf);
      tgtArr.set(toBuf);
      posAttr.needsUpdate = true;
      targetAttr.needsUpdate = true;
      scrollFrom = from;
      scrollTo = to;
      scrollMixSmooth = clampedMix;
      pointUniforms.uMorphMix.value = clampedMix;
    }

    scrollMixTarget = clampedMix;
    currentTarget = clampedMix >= 0.5 ? to : from;

    if (reducedMotion) {
      const cfg = activeBlendedCfg();
      scrollMixSmooth = clampedMix;
      pointUniforms.uMorphMix.value = clampedMix;
      sharedUniforms.uLightTheme.value = lightThemeTarget;
      sharedUniforms.uAmberBoost.value = cfg.amberBoost;
      wireUniforms.uWireOpacity.value = cfg.wireOpacity;
      sharedUniforms.uGlobalAlpha.value = cfg.alpha;
      camera.position.z = cfg.camZ;
      camera.position.y = cfg.camY;
      viewShift = stageShiftTarget();
      applyViewShift();
      root.rotation.set(cfg.baseRotX, cfg.baseRotY, cfg.baseRotZ);
      root.scale.setScalar(cfg.scale);
      renderer.render(scene, camera);
    }
  };

  const getTargetScale = (cfg: TargetConfig, target: MorphTarget) => {
    if (!experienceMode) return cfg.scale;
    if (target === 'cover-studio' || target === 'clips') return cfg.scale * 1.34;
    return cfg.scale * 1.08;
  };

  const getTargetCamZ = (cfg: TargetConfig, target: MorphTarget) => {
    if (!experienceMode) return cfg.camZ;
    if (target === 'cover-studio' || target === 'clips') return Math.max(5.6, cfg.camZ - 1.8);
    return Math.max(5.8, cfg.camZ - 0.55);
  };

  const setMorphTarget = (next: MorphTarget, instant = false) => {
    scrollMorphActive = false;
    if (next === currentTarget && !instant) return;
    const nextBuf = getFormation(next);
    if (!nextBuf) return;

    const posArr = posAttr.array as Float32Array;
    const tgtArr = targetAttr.array as Float32Array;

    if (instant || reducedMotion) {
      const cfg = TARGET_CONFIG[next];
      posArr.set(nextBuf);
      tgtArr.set(nextBuf);
      posAttr.needsUpdate = true;
      targetAttr.needsUpdate = true;
      currentTarget = next;
      morphProgress = 1;
      pointUniforms.uMorphMix.value = 1;
      sharedUniforms.uAmberBoost.value = cfg.amberBoost;
      wireUniforms.uWireOpacity.value = cfg.wireOpacity;
      sharedUniforms.uGlobalAlpha.value = experienceMode ? 1 : cfg.alpha;
      smoothBaseX = cfg.baseRotX;
      smoothBaseY = cfg.baseRotY;
      smoothBaseZ = cfg.baseRotZ;
      smoothScale = getTargetScale(cfg, next);
      spinAccum = 0;
      userRotX = 0;
      userRotY = 0;
      camera.position.z = getTargetCamZ(cfg, next);
      viewShift = stageShiftTarget();
      applyViewShift();
      root.rotation.set(cfg.baseRotX, cfg.baseRotY, cfg.baseRotZ);
      root.scale.setScalar(smoothScale);
      renderer.render(scene, camera);
      if (reducedMotion) {
        onTelemetry?.({ fps: null, webglVersion: 'STATIC', particleCount: particleCount + dustCount, target: currentTarget });
      }
      return;
    }

    const t = pointUniforms.uMorphMix.value;
    for (let i = 0; i < posArr.length; i++) {
      posArr[i] = posArr[i] + (tgtArr[i] - posArr[i]) * t;
    }
    posAttr.needsUpdate = true;

    tgtArr.set(nextBuf);
    targetAttr.needsUpdate = true;

    currentTarget = next;
    morphProgress = 0;
    pointUniforms.uMorphMix.value = 0;
    if (next === 'contact') {
      // Ensure wordmark arrives completely crisp & undeformed even if pointer rests in center
      lastPointerMoveAt = 0;
      pointerActiveSmooth = 0;
      sharedUniforms.uPointerActive.value = 0;
    }
  };

  const setThemeSurface = (surface: 'dark' | 'light') => {
    lightThemeTarget = surface === 'light' ? 1 : 0;
    if (reducedMotion) {
      sharedUniforms.uLightTheme.value = lightThemeTarget;
      renderer.render(scene, camera);
    }
  };

  const setExperienceMode = (active: boolean) => {
    experienceMode = active;
    container.style.cursor = active ? 'grab' : '';
    if (!active) {
      userRotX = 0;
      userRotY = 0;
      setMorphTarget('orbital');
    } else {
      lightThemeTarget = 0;
    }
    if (reducedMotion) {
      camera.position.z = active ? 5.8 : TARGET_CONFIG[currentTarget].camZ;
      viewShift = stageShiftTarget();
      applyViewShift();
      renderer.render(scene, camera);
    }
  };

  const setScrollMetrics = (_heroRatio: number, velocity: number) => {
    scrollVelTarget = Math.max(-2.2, Math.min(2.2, velocity));
  };

  let audioEnergyTarget = 0;
  const setAudioEnergy = (energy: number) => {
    audioEnergyTarget = Math.max(0, Math.min(1, energy));
  };

  let parked = false;
  const setParked = (nextParked: boolean) => {
    if (nextParked === parked) return;
    parked = nextParked;
    if (parked && !experienceMode) {
      stopLoop();
    } else {
      startLoop();
    }
  };

  let shockwaveVal = 0;
  const triggerShockwave = (strength = 1.0) => {
    if (reducedMotion) return;
    shockwaveVal = Math.min(1.6, Math.max(shockwaveVal, strength));
  };

  let rafId: number | null = null;
  let destroyed = false;
  let lastFrame = performance.now();
  let fpsAccum = 0;
  let fpsFrames = 0;
  let lastTelemetryTime = performance.now();

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const startLoop = () => {
    if (destroyed || reducedMotion || rafId !== null || document.hidden || (parked && !experienceMode)) return;
    lastFrame = performance.now();
    lastTelemetryTime = lastFrame;
    fpsAccum = 0;
    fpsFrames = 0;
    rafId = requestAnimationFrame(renderFrame);
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      stopLoop();
    } else {
      startLoop();
    }
  };

  document.addEventListener('visibilitychange', onVisibilityChange);

  const renderFrame = (now: number) => {
    rafId = null;
    if (destroyed || document.hidden) return;

    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;

    sharedUniforms.uTime.value += dt;

    if (!experienceMode && scrollMorphActive) {
      scrollMixSmooth += (scrollMixTarget - scrollMixSmooth) * Math.min(1, dt * 10.5);
      pointUniforms.uMorphMix.value = scrollMixSmooth;
    } else if (morphProgress < 1) {
      morphProgress = Math.min(1, morphProgress + dt * 1.35);
      const eased = 1 - Math.pow(1 - morphProgress, 3.2);
      pointUniforms.uMorphMix.value = eased;
    }

    const cfg = activeBlendedCfg();

    if (shockwaveVal > 0.001) {
      shockwaveVal *= Math.pow(0.035, dt);
      if (shockwaveVal < 0.002) shockwaveVal = 0;
    }
    pointUniforms.uShockwave.value = shockwaveVal;

    const lerpSlow = Math.min(1, dt * 4.0);
    sharedUniforms.uAudioEnergy.value += (audioEnergyTarget - sharedUniforms.uAudioEnergy.value) * Math.min(1, dt * 5.0);
    sharedUniforms.uAmberBoost.value += (cfg.amberBoost - sharedUniforms.uAmberBoost.value) * lerpSlow;
    wireUniforms.uWireOpacity.value += (cfg.wireOpacity - wireUniforms.uWireOpacity.value) * Math.min(1, dt * 12.0);
    if (cfg.wireOpacity === 0 && wireUniforms.uWireOpacity.value < 0.004) {
      wireUniforms.uWireOpacity.value = 0;
    }

    const targetLight = experienceMode ? 0 : lightThemeTarget;
    sharedUniforms.uLightTheme.value += (targetLight - sharedUniforms.uLightTheme.value) * lerpSlow;

    const targetAlpha = experienceMode ? 1.0 : cfg.alpha;
    smoothAlpha += (targetAlpha - smoothAlpha) * lerpSlow;
    sharedUniforms.uGlobalAlpha.value = smoothAlpha;

    // Scroll velocity warp + ambient dust flight
    scrollVelTarget *= Math.pow(0.03, dt);
    scrollVelSmooth += (scrollVelTarget - scrollVelSmooth) * Math.min(1, dt * 7.5);
    sharedUniforms.uScrollVel.value = experienceMode ? 0 : scrollVelSmooth;
    scrollOffsetAccum += (experienceMode ? 0.08 : 0.14 + scrollVelSmooth * 2.6) * dt;
    dustUniforms.uScrollOffset.value = scrollOffsetAccum;

    const damp = Math.min(1, dt * 5.8);
    smoothPointerX += (pointerX - smoothPointerX) * damp;
    smoothPointerY += (pointerY - smoothPointerY) * damp;
    dustUniforms.uPointerNdc.value.set(smoothPointerX, smoothPointerY);

    const textModeGoal = currentTarget === 'contact' ? 1 : 0;
    pointUniforms.uTextMode.value += (textModeGoal - pointUniforms.uTextMode.value) * Math.min(1, dt * 8.0);

    const recentlyMoved = now - lastPointerMoveAt < 380;
    const activeTarget = pointerInside && (currentTarget !== 'contact' || recentlyMoved) ? 1 : 0;
    pointerActiveSmooth += (activeTarget - pointerActiveSmooth) * Math.min(1, dt * (currentTarget === 'contact' ? 6.5 : 4.0));
    sharedUniforms.uPointerActive.value = pointerActiveSmooth;

    const velDecay = Math.pow(0.05, dt);
    velX *= velDecay;
    velY *= velDecay;
    sharedUniforms.uPointerVel.value.set(velX, velY);

    const spinGoal = experienceMode ? cfg.spinSpeed * 0.52 : cfg.spinSpeed * 0.34;
    smoothSpin += (spinGoal - smoothSpin) * lerpSlow;
    const lockedSpin =
      currentTarget === 'contact' ||
      currentTarget === 'ring' ||
      currentTarget === 'clips' ||
      (!experienceMode && currentTarget === 'orbital' && heroDef.lockSpin);
    if (lockedSpin) {
      // Wrap spinAccum to shortest angle toward 0 so front-facing sculptures never flip edge-on
      const twoPi = Math.PI * 2;
      spinAccum = ((spinAccum + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
      spinAccum *= Math.pow(0.03, dt);
      userRotY *= Math.pow(0.08, dt);
    } else {
      spinAccum += dt * (smoothSpin + Math.abs(scrollVelSmooth) * 0.22);
    }

    // Gentle 3/4 viewing sway for clips so the 9:16 prism always reads crisply
    const swayY = currentTarget === 'clips' ? Math.sin(sharedUniforms.uTime.value * 0.38) * 0.26 : 0;

    smoothBaseX += (cfg.baseRotX - smoothBaseX) * lerpSlow;
    smoothBaseY += (cfg.baseRotY - smoothBaseY) * lerpSlow;
    smoothBaseZ += (cfg.baseRotZ - smoothBaseZ) * lerpSlow;

    const hourglassGoal = currentTarget === 'hourglass' && morphProgress > 0.55 ? 1 : 0;
    pointUniforms.uHourglassFlow.value += (hourglassGoal - pointUniforms.uHourglassFlow.value) * lerpSlow;

    const ptrInfluenceRot = currentTarget === 'contact' && !experienceMode ? 0.11 : 0.23;
    const hourglassTilt = pointUniforms.uHourglassFlow.value * Math.sin(sharedUniforms.uTime.value * 0.45) * 0.065;
    const hourglassBob = pointUniforms.uHourglassFlow.value * Math.sin(sharedUniforms.uTime.value * 0.9) * 0.065;
    root.position.y = hourglassBob;
    root.rotation.y = smoothBaseY + spinAccum + swayY + smoothPointerX * ptrInfluenceRot + userRotY;
    root.rotation.x = smoothBaseX + smoothPointerY * (ptrInfluenceRot * 0.78) + scrollVelSmooth * 0.02 + userRotX;
    root.rotation.z = smoothBaseZ + hourglassTilt;

    const targetScale = getTargetScale(cfg, currentTarget);
    smoothScale += (targetScale - smoothScale) * lerpSlow;
    root.scale.setScalar(smoothScale);

    // Cinematographer camera dolly per section
    const targetZ = getTargetCamZ(cfg, currentTarget);
    const targetY = experienceMode ? 0 : cfg.camY;
    camera.position.z += (targetZ - camera.position.z) * Math.min(1, dt * 3.8);
    camera.position.y += (targetY - camera.position.y) * Math.min(1, dt * 3.8);
    viewShift += (stageShiftTarget() - viewShift) * Math.min(1, dt * 3.8);
    applyViewShift();

    root.updateMatrixWorld();
    if (pointerInside) {
      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.ray.intersectPlane(planeZ, worldHit)) {
        localHitTarget.copy(worldHit);
        root.worldToLocal(localHitTarget);
      }
    }
    localHitSmooth.lerp(localHitTarget, Math.min(1, dt * 7.8));
    sharedUniforms.uPointerLocal.value.copy(localHitSmooth);

    renderer.render(scene, camera);

    if (readyFrames < 2) {
      readyFrames += 1;
      if (readyFrames === 2) {
        canvas.classList.add('is-ready');
      }
    }

    fpsAccum += dt > 0 ? 1 / dt : 60;
    fpsFrames += 1;
    if (onTelemetry && now - lastTelemetryTime >= 500) {
      const avgFps = Math.min(120, Math.max(1, Math.round(fpsAccum / Math.max(fpsFrames, 1))));
      onTelemetry({
        fps: avgFps,
        webglVersion,
        particleCount: particleCount + dustCount,
        target: currentTarget,
      });
      fpsAccum = 0;
      fpsFrames = 0;
      lastTelemetryTime = now;
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  let readyFrames = 0;
  canvas.classList.remove('is-ready');

  if (reducedMotion) {
    renderer.render(scene, camera);
    canvas.classList.add('is-ready');
    onTelemetry?.({ fps: null, webglVersion: 'STATIC', particleCount: particleCount + dustCount, target: 'orbital' });
  } else {
    startLoop();
  }
  scheduleNextPrewarm(2200);

  return {
    setMorphTarget,
    setScrollMorph,
    setThemeSurface,
    setExperienceMode,
    setScrollMetrics,
    setAudioEnergy,
    setParked,
    triggerShockwave,
    destroy: () => {
      destroyed = true;
      if (prewarmTimer !== null) window.clearTimeout(prewarmTimer);
      if (prewarmIdleId !== null) cancelRic?.(prewarmIdleId);
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      wireGeom.dispose();
      wireMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    },
  };
}
