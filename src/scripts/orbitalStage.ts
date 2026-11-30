import * as THREE from 'three';

export type MorphTarget = 'orbital' | 'cover-studio' | 'clips' | 'web-craft';

export interface StageTelemetry {
  fps: number | null;
  webglVersion: 'WEBGL2' | 'WEBGL1' | 'STATIC';
  particleCount: number;
  target: MorphTarget;
}

export interface OrbitalStageHandle {
  setMorphTarget: (target: MorphTarget) => void;
  setExperienceMode: (active: boolean) => void;
  destroy: () => void;
}

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uMorphMix;
  uniform float uAmberBoost;
  uniform vec2 uPointer;

  attribute vec3 aTarget;
  attribute float aSeed;

  varying float vDepth;
  varying float vAccent;

  void main() {
    vec3 pos = mix(position, aTarget, uMorphMix);

    // Subtle organic breathing motion
    float wave = sin(uTime * 0.9 + aSeed * 6.2831) * 0.045;
    pos += normalize(pos + vec3(0.0001)) * wave;

    // Interactive pointer repulsion field in local space
    vec3 ptr = vec3(uPointer.x * 3.1, uPointer.y * 2.1, 0.8);
    vec3 delta = pos - ptr;
    float dist = length(delta);
    float force = smoothstep(1.9, 0.0, dist) * 0.34;
    pos += normalize(delta + vec3(0.0001)) * force;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthNorm = clamp((-mvPosition.z - 3.0) / 8.0, 0.0, 1.0);
    vDepth = 1.0 - depthNorm;
    vAccent = step(0.93 - uAmberBoost * 0.14, fract(aSeed * 13.37));

    float baseSize = mix(1.4, 3.1, aSeed);
    gl_PointSize = baseSize * uPixelRatio * (6.2 / max(-mvPosition.z, 1.5));
  }
`;

const FRAGMENT_SHADER = `
  uniform float uAmberBoost;
  varying float vDepth;
  varying float vAccent;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float r = length(c);
    if (r > 0.5) discard;

    float alpha = smoothstep(0.5, 0.08, r) * mix(0.24, 0.92, vDepth);
    vec3 bone = vec3(0.96, 0.96, 0.95);
    vec3 amber = vec3(0.91, 0.725, 0.286);
    vec3 col = mix(bone, amber, vAccent * (0.35 + uAmberBoost * 0.65));

    gl_FragColor = vec4(col, alpha);
  }
`;

function generateFormations(count: number): Record<MorphTarget, Float32Array> {
  const orbital = new Float32Array(count * 3);
  const coverStudio = new Float32Array(count * 3);
  const clips = new Float32Array(count * 3);
  const webCraft = new Float32Array(count * 3);

  const majorR = 2.18;
  const minorR = 0.82;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const u = ((i * 0.61803398875) % 1) * Math.PI * 2;
    const v = ((i / count) * 37.0 % 1) * Math.PI * 2;
    const jitter = (((i * 19.7) % 1) - 0.5) * 0.14;

    // 0: Orbital Torus Lattice (matches Overdrive Comp 3 centerpiece)
    const rTube = minorR + jitter;
    orbital[i3] = (majorR + rTube * Math.cos(v)) * Math.cos(u);
    orbital[i3 + 1] = (majorR + rTube * Math.cos(v)) * Math.sin(u);
    orbital[i3 + 2] = rTube * Math.sin(v);

    // 1: Cover Studio — Harmonic 6-Stem Acoustic Resonance Wave
    const harmonic = 1.0 + 0.22 * Math.sin(u * 6.0) + 0.12 * Math.cos(v * 3.0);
    const rAcoustic = (minorR * 0.72 + jitter) * harmonic;
    coverStudio[i3] = (majorR * 1.08 + rAcoustic * Math.cos(v)) * Math.cos(u);
    coverStudio[i3 + 1] = (majorR * 0.82 + rAcoustic * Math.cos(v)) * Math.sin(u);
    coverStudio[i3 + 2] = rAcoustic * Math.sin(v) * 1.45 + Math.sin(u * 4.0) * 0.35;

    // 2: Clips — 9:16 Vertical Smart-Crop Cinema Prism + Tracking Target
    const bucket = i % 10;
    if (bucket < 7) {
      // Crisp 9:16 vertical framing lattice
      const t = (i / count) * Math.PI * 2;
      const side = i % 4;
      const w = 1.55;
      const h = 2.75;
      const depth = (((i * 7.13) % 1) - 0.5) * 0.75;
      const s = ((i * 0.381966) % 1) * 2 - 1;
      if (side === 0) {
        clips[i3] = s * w;
        clips[i3 + 1] = h;
      } else if (side === 1) {
        clips[i3] = s * w;
        clips[i3 + 1] = -h;
      } else if (side === 2) {
        clips[i3] = w;
        clips[i3 + 1] = s * h;
      } else {
        clips[i3] = -w;
        clips[i3 + 1] = s * h;
      }
      clips[i3 + 2] = depth + Math.sin(t * 2.0) * 0.12;
    } else {
      // YuNet centered speaker tracking reticle sphere
      const phi = Math.acos(1 - 2 * ((i * 0.293) % 1));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 0.85 + jitter * 0.5;
      clips[i3] = rad * Math.sin(phi) * Math.cos(theta);
      clips[i3 + 1] = rad * Math.cos(phi) + 0.35;
      clips[i3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
    }

    // 3: Web Craft — Expanded Geodesic Constellation
    const phi2 = Math.acos(1 - 2 * ((i + 0.5) / count));
    const theta2 = Math.PI * (1 + Math.sqrt(5)) * i;
    const rad2 = 2.55 + Math.sin(phi2 * 5.0) * 0.32 + jitter;
    webCraft[i3] = rad2 * Math.sin(phi2) * Math.cos(theta2);
    webCraft[i3 + 1] = rad2 * Math.cos(phi2);
    webCraft[i3 + 2] = rad2 * Math.sin(phi2) * Math.sin(theta2);
  }

  return {
    orbital,
    'cover-studio': coverStudio,
    clips,
    'web-craft': webCraft,
  };
}

export function mountOrbitalStage(
  canvas: HTMLCanvasElement,
  container: HTMLElement,
  onTelemetry?: (t: StageTelemetry) => void
): OrbitalStageHandle | null {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompact = window.innerWidth < 768;
  const particleCount = isCompact ? 2200 : 4800;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const webglVersion: 'WEBGL2' | 'WEBGL1' = renderer.capabilities.isWebGL2 ? 'WEBGL2' : 'WEBGL1';
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x060708, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 0, 7.9);

  const root = new THREE.Group();
  // Match Overdrive Comp 3 sculptural diagonal tilt
  root.rotation.set(0.54, -0.32, 0.42);
  scene.add(root);

  // 1. Sculptural Wireframe Torus Lattice
  const torusGeom = new THREE.TorusGeometry(2.18, 0.82, isCompact ? 20 : 32, isCompact ? 64 : 96);
  const wireGeom = new THREE.WireframeGeometry(torusGeom);
  const wireMat = new THREE.LineBasicMaterial({
    color: 0xf0f1f4,
    transparent: true,
    opacity: 0.24,
  });
  const wireMesh = new THREE.LineSegments(wireGeom, wireMat);
  root.add(wireMesh);

  // 2. Two Sweeping Elliptical Orbital Rings (signature detail from Overdrive Comp 3)
  const createOrbitRing = (rx: number, ry: number, tiltX: number, tiltY: number, opacity: number) => {
    const pts: THREE.Vector3[] = [];
    const segs = 128;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: 0xf5f5f2,
      transparent: true,
      opacity,
    });
    const ring = new THREE.LineLoop(geo, mat);
    ring.rotation.set(tiltX, tiltY, 0);
    return ring;
  };

  const ringA = createOrbitRing(3.45, 2.35, 0.65, -0.52, 0.42);
  const ringB = createOrbitRing(3.25, 2.75, -0.78, 0.44, 0.26);
  root.add(ringA);
  root.add(ringB);

  // 3. GPU Morphing Point Cloud
  const formations = generateFormations(particleCount);
  const seeds = new Float32Array(particleCount);
  for (let i = 0; i < particleCount; i++) {
    seeds[i] = ((i * 0.7548776662) % 1);
  }

  const pointsGeo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(new Float32Array(formations.orbital), 3);
  const targetAttr = new THREE.BufferAttribute(new Float32Array(formations.orbital), 3);
  pointsGeo.setAttribute('position', posAttr);
  pointsGeo.setAttribute('aTarget', targetAttr);
  pointsGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: dpr },
    uMorphMix: { value: 1 },
    uAmberBoost: { value: 0 },
    uPointer: { value: new THREE.Vector2(99, 99) },
  };

  const pointsMat = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const pointCloud = new THREE.Points(pointsGeo, pointsMat);
  root.add(pointCloud);

  // Interaction & camera state
  let currentTarget: MorphTarget = 'orbital';
  let morphProgress = 1;
  let amberTarget = 0;
  let experienceMode = false;
  let targetCamZ = 7.9;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;

  // Drag orbit state inside 3D Experience mode
  let isDragging = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let userRotX = 0;
  let userRotY = 0;

  const resize = () => {
    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width, 320);
    const height = Math.max(rect.height, 420);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    if (reducedMotion) {
      renderer.render(scene, camera);
    }
  };

  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerX = Math.max(-1, Math.min(1, nx));
    pointerY = Math.max(-1, Math.min(1, ny));

    if (isDragging && experienceMode) {
      userRotY += (e.clientX - lastDragX) * 0.0065;
      userRotX += (e.clientY - lastDragY) * 0.0055;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    }
  };

  const onPointerLeave = () => {
    pointerX = 0;
    pointerY = 0;
    uniforms.uPointer.value.set(99, 99);
    isDragging = false;
  };

  const onPointerDown = (e: PointerEvent) => {
    if (!experienceMode) return;
    isDragging = true;
    lastDragX = e.clientX;
    lastDragY = e.clientY;
  };

  const onPointerUp = () => {
    isDragging = false;
  };

  container.addEventListener('pointermove', onPointerMove, { passive: true });
  container.addEventListener('pointerleave', onPointerLeave, { passive: true });
  container.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);

  const setMorphTarget = (next: MorphTarget) => {
    if (next === currentTarget) return;

    // Bake current eased positions into `position` attribute so interrupted morphs never jump
    const posArr = posAttr.array as Float32Array;
    const tgtArr = targetAttr.array as Float32Array;
    const t = uniforms.uMorphMix.value;
    for (let i = 0; i < posArr.length; i++) {
      posArr[i] = posArr[i] + (tgtArr[i] - posArr[i]) * t;
    }
    posAttr.needsUpdate = true;

    tgtArr.set(formations[next]);
    targetAttr.needsUpdate = true;

    currentTarget = next;
    amberTarget = next === 'orbital' ? 0 : 1;
    wireMat.opacity = next === 'orbital' ? 0.24 : next === 'cover-studio' ? 0.16 : 0.07;

    if (reducedMotion) {
      morphProgress = 1;
      uniforms.uMorphMix.value = 1;
      uniforms.uAmberBoost.value = amberTarget;
      renderer.render(scene, camera);
      onTelemetry?.({ fps: null, webglVersion: 'STATIC', particleCount, target: currentTarget });
    } else {
      morphProgress = 0;
      uniforms.uMorphMix.value = 0;
    }
  };

  const setExperienceMode = (active: boolean) => {
    experienceMode = active;
    targetCamZ = active ? 5.9 : 7.9;
    container.style.cursor = active ? 'grab' : '';
    if (!active) {
      userRotX = 0;
      userRotY = 0;
      setMorphTarget('orbital');
    }
    if (reducedMotion) {
      camera.position.z = targetCamZ;
      renderer.render(scene, camera);
    }
  };

  let isVisible = true;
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
    if (destroyed || reducedMotion || rafId !== null || !isVisible || document.hidden) return;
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

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    },
    { threshold: 0.02 }
  );
  io.observe(container);

  const renderFrame = (now: number) => {
    rafId = null;
    if (destroyed || !isVisible || document.hidden) return;

    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;

    uniforms.uTime.value += dt;

    if (morphProgress < 1) {
      morphProgress = Math.min(1, morphProgress + dt * 1.85);
      const eased = 1 - Math.pow(1 - morphProgress, 3);
      uniforms.uMorphMix.value = eased;
    }

    uniforms.uAmberBoost.value += (amberTarget - uniforms.uAmberBoost.value) * Math.min(1, dt * 4);

    smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, dt * 5);
    smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, dt * 5);
    if (pointerX !== 0 || pointerY !== 0) {
      uniforms.uPointer.value.set(smoothPointerX, smoothPointerY);
    }

    const spinSpeed = experienceMode ? 0.22 : 0.14;
    root.rotation.y = -0.32 + uniforms.uTime.value * spinSpeed + smoothPointerX * 0.28 + userRotY;
    root.rotation.x = 0.54 + smoothPointerY * 0.22 + userRotX;

    ringA.rotation.z = uniforms.uTime.value * 0.18;
    ringB.rotation.z = -uniforms.uTime.value * 0.12;

    camera.position.z += (targetCamZ - camera.position.z) * Math.min(1, dt * 4.5);

    renderer.render(scene, camera);

    fpsAccum += dt > 0 ? 1 / dt : 60;
    fpsFrames += 1;
    if (onTelemetry && now - lastTelemetryTime >= 500) {
      const avgFps = Math.min(120, Math.max(1, Math.round(fpsAccum / Math.max(fpsFrames, 1))));
      onTelemetry({
        fps: avgFps,
        webglVersion,
        particleCount,
        target: currentTarget,
      });
      fpsAccum = 0;
      fpsFrames = 0;
      lastTelemetryTime = now;
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  if (reducedMotion) {
    renderer.render(scene, camera);
    onTelemetry?.({ fps: null, webglVersion: 'STATIC', particleCount, target: 'orbital' });
  } else {
    startLoop();
  }

  return {
    setMorphTarget,
    setExperienceMode,
    destroy: () => {
      destroyed = true;
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      torusGeom.dispose();
      wireGeom.dispose();
      wireMat.dispose();
      ringA.geometry.dispose();
      (ringA.material as THREE.Material).dispose();
      ringB.geometry.dispose();
      (ringB.material as THREE.Material).dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      renderer.dispose();
    },
  };
}
