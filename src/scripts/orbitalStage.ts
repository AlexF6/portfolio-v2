import {
  BufferAttribute,
  BufferGeometry,
  Group,
  LineSegments,
  NormalBlending,
  PerspectiveCamera,
  Plane,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import {
  buildMathFormation,
  fillRibbon,
  fillTerrain,
  ribbonAt,
  terrainHeight,
  TERRAIN_X,
  TERRAIN_Z,
  type HeroShape,
  type MorphTarget,
} from './orbitalFormations';
import type { FormationWorkerResponse } from './orbitalFormations.worker';

export type { HeroShape, MorphTarget };

export interface StageTelemetry {
  fps: number | null;
  webglVersion: 'WEBGL2' | 'WEBGL1' | 'STATIC';
  particleCount: number;
  target: MorphTarget;
}

export interface OrbitalStageHandle {
  ready: Promise<void>;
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

// Quad-edge wireframe (cleaner than triangle diagonals): `vSeg + 1` lines along
// the loop plus a rung across the band at every `uSeg` step.
function buildRibbonWire(uSeg: number, vSeg: number): BufferGeometry {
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
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(segs), 3));
  return geo;
}

interface HeroShapeDef {
  wire: (compact: boolean) => BufferGeometry;
  fill: (i: number, jitter: number, out: Float32Array, i3: number) => void;
  config: Partial<TargetConfig>;
  /** Keep the shape facing the viewer instead of spinning continuously. */
  lockSpin: boolean;
}

function segmentsToGeometry(segs: number[]): BufferGeometry {
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(segs), 3));
  return geo;
}

function buildTerrainWire(compact: boolean): BufferGeometry {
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
    fill: fillRibbon,
    lockSpin: false,
    config: {},
  },
};

function resolveHeroShape(): HeroShape {
  if (typeof window === 'undefined') return 'terrain';
  const q = new URLSearchParams(window.location.search).get('shape');
  return q && q in HERO_SHAPES ? (q as HeroShape) : 'terrain';
}

function buildFormation(target: MorphTarget, count: number, shape: HeroShape): Float32Array {
  if (target === 'contact') {
    return buildNameFormation(count);
  }
  return buildMathFormation(target, count, shape);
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

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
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
  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 0, TARGET_CONFIG.orbital.camZ);

  const root = new Group();
  root.rotation.set(TARGET_CONFIG.orbital.baseRotX, TARGET_CONFIG.orbital.baseRotY, TARGET_CONFIG.orbital.baseRotZ);
  scene.add(root);

  const sharedUniforms = {
    uTime: { value: 0 },
    uPointerLocal: { value: new Vector3(0, 0, 0) },
    uPointerVel: { value: new Vector2(0, 0) },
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
  const wireMat = new ShaderMaterial({
    vertexShader: WIRE_VERTEX_SHADER,
    fragmentShader: WIRE_FRAGMENT_SHADER,
    uniforms: wireUniforms,
    transparent: true,
    depthWrite: false,
  });
  const wireMesh = new LineSegments(wireGeom, wireMat);
  root.add(wireMesh);

  // 2. Primary Morphing Particle Cloud (build only 'orbital' at mount; remaining shapes build off-thread in Worker)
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

  const pointsGeo = new BufferGeometry();
  const posAttr = new BufferAttribute(new Float32Array(initialOrbital), 3);
  const targetAttr = new BufferAttribute(new Float32Array(initialOrbital), 3);
  pointsGeo.setAttribute('position', posAttr);
  pointsGeo.setAttribute('aTarget', targetAttr);
  pointsGeo.setAttribute('aSeed', new BufferAttribute(seeds, 1));

  const pointUniforms = {
    ...sharedUniforms,
    uPixelRatio: { value: dpr },
    uMorphMix: { value: 1 },
    uShockwave: { value: 0 },
    uHourglassFlow: { value: 0 },
    uTextMode: { value: 0 },
  };

  const pointsMat = new ShaderMaterial({
    vertexShader: POINT_VERTEX_SHADER,
    fragmentShader: POINT_FRAGMENT_SHADER,
    uniforms: pointUniforms,
    transparent: true,
    depthWrite: false,
    blending: NormalBlending,
  });

  const pointCloud = new Points(pointsGeo, pointsMat);
  root.add(pointCloud);

  // 4. Ambient Deep-Space Parallax Dust Field (1,200 particles gliding with scroll!)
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

  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute('aSeed', new BufferAttribute(dustSeeds, 1));

  const dustUniforms = {
    uTime: sharedUniforms.uTime,
    uPixelRatio: { value: dpr },
    uScrollOffset: { value: 0 },
    uScrollVel: sharedUniforms.uScrollVel,
    uLightTheme: sharedUniforms.uLightTheme,
    uPointerNdc: { value: new Vector2(0, 0) },
  };

  const dustMat = new ShaderMaterial({
    vertexShader: DUST_VERTEX_SHADER,
    fragmentShader: DUST_FRAGMENT_SHADER,
    uniforms: dustUniforms,
    transparent: true,
    depthWrite: false,
    blending: NormalBlending,
  });

  const dustCloud = new Points(dustGeo, dustMat);
  scene.add(dustCloud);

  // Pre-allocated scratch vectors
  const raycaster = new Raycaster();
  const pointerNdc = new Vector2(0, 0);
  const planeZ = new Plane(new Vector3(0, 0, 1), 0);
  const worldHit = new Vector3();
  const localHitTarget = new Vector3();
  const localHitSmooth = new Vector3();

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

  // Pre-warm remaining morph shapes off the main thread in a Web Worker (zero-copy Transferable buffers)
  const mathPrewarmTargets: Exclude<MorphTarget, 'contact'>[] = [
    'globe',
    'silicon',
    'planets',
    'cover-studio',
    'clips',
    'web-craft',
    'cube',
    'experience',
    'monolith',
    'ring',
    'hourglass',
  ];
  let formationWorker: Worker | null = null;
  let prewarmTimer: number | null = null;
  let prewarmIdleId: number | null = null;
  let contactIdleId: number | null = null;
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
  const cancelRic = (window as unknown as { cancelIdleCallback?: (n: number) => void }).cancelIdleCallback;

  const startIdleFallbackPrewarm = () => {
    const queue = [...mathPrewarmTargets];
    const scheduleNext = (delayMs: number) => {
      if (destroyed || queue.length === 0) return;
      prewarmTimer = window.setTimeout(() => {
        prewarmTimer = null;
        if (destroyed || queue.length === 0) return;
        const runOne = () => {
          prewarmIdleId = null;
          if (destroyed) return;
          const nextKey = queue.shift();
          if (nextKey && !formations[nextKey]) {
            formations[nextKey] = buildFormation(nextKey, particleCount, heroShape);
          }
          if (queue.length > 0) scheduleNext(260);
        };
        if (ric) {
          prewarmIdleId = ric(runOne, { timeout: 900 });
        } else {
          runOne();
        }
      }, delayMs);
    };
    scheduleNext(300);
  };

  const startFormationPrewarm = () => {
    if (destroyed) return;
    if (typeof Worker !== 'undefined') {
      try {
        const worker = new Worker(new URL('./orbitalFormations.worker.ts', import.meta.url), {
          type: 'module',
        });
        formationWorker = worker;
        let received = 0;
        worker.addEventListener('message', (e: MessageEvent<FormationWorkerResponse>) => {
          if (destroyed) return;
          const { target, buffer } = e.data;
          if (!formations[target]) {
            formations[target] = new Float32Array(buffer);
          }
          received += 1;
          if (received >= mathPrewarmTargets.length) {
            worker.terminate();
            if (formationWorker === worker) formationWorker = null;
          }
        });
        worker.addEventListener('error', () => {
          worker.terminate();
          if (formationWorker === worker) formationWorker = null;
          startIdleFallbackPrewarm();
        });
        worker.postMessage({
          targets: mathPrewarmTargets,
          count: particleCount,
          shape: heroShape,
        });
      } catch {
        startIdleFallbackPrewarm();
      }
    } else {
      startIdleFallbackPrewarm();
    }

    // Pre-warm canvas-sampled 'contact' wordmark once fonts are ready so scrolling to footer never stalls
    const prewarmContact = () => {
      if (destroyed || formations.contact) return;
      const run = () => {
        contactIdleId = null;
        if (!destroyed && !formations.contact) {
          formations.contact = buildNameFormation(particleCount);
        }
      };
      if (ric) contactIdleId = ric(run, { timeout: 2500 });
      else prewarmTimer = window.setTimeout(run, 800);
    };
    if (document.fonts?.ready) {
      void document.fonts.ready.then(prewarmContact);
    } else {
      prewarmContact();
    }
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
        resolveReady();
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
  let resolveReady: () => void = () => {};
  const ready = new Promise<void>((resolve) => {
    resolveReady = resolve;
  });
  canvas.classList.remove('is-ready');

  const bootRenderer = async () => {
    try {
      if (typeof renderer.compileAsync === 'function') {
        await renderer.compileAsync(scene, camera);
      } else {
        renderer.compile(scene, camera);
      }
    } catch {
      // Fallback: let first render compile shaders if async compile fails
    }
    if (destroyed) {
      resolveReady();
      return;
    }

    if (reducedMotion) {
      renderer.render(scene, camera);
      canvas.classList.add('is-ready');
      resolveReady();
      onTelemetry?.({ fps: null, webglVersion: 'STATIC', particleCount: particleCount + dustCount, target: 'orbital' });
    } else {
      startLoop();
    }
    startFormationPrewarm();
  };
  void bootRenderer();

  return {
    ready,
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
      resolveReady();
      formationWorker?.terminate();
      formationWorker = null;
      if (prewarmTimer !== null) window.clearTimeout(prewarmTimer);
      if (prewarmIdleId !== null) cancelRic?.(prewarmIdleId);
      if (contactIdleId !== null) cancelRic?.(contactIdleId);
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
