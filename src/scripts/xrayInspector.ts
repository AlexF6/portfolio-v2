/**
 * Live Developer X-Ray Inspector (</>)
 * - Measures real LCP, CLS, FPS, DOM node count, and viewport/DPR in the visitor's browser
 * - Stamps live bounding-box dimensions and element counts on every [data-code-tag] section
 * - Switches the real source-code viewer dynamically based on the active section in view
 */

export interface CodeSnippet {
  file: string;
  caption: string;
  code: string;
}

const SNIPPETS: Record<string, CodeSnippet> = {
  'stage-shell': {
    file: 'src/scripts/orbitalStage.ts',
    caption: 'Scroll position alone drives every 3D particle morph across 10 semantic shapes — reversing seamlessly when you scroll back.',
    code: `// Continuous scroll-scrubbed 3D morph across all sections
const span = Math.max(vh * 0.65, next.top - curr.top);
const rawT = clamp((probeY - curr.top) / span, 0, 1);
const mix  = smoothstep((rawT - 0.24) / 0.66);
// Volumetric 3D vortex arc mid-transition
float arc = sin(uMorphMix * PI) * (0.65 + aSeed * 0.85);
vec3 pos  = mix(position, aTarget, uMorphMix);`,
  },
  about: {
    file: 'src/components/AboutSection.astro',
    caption: '300svh pinned cinema runway scrubbing 3 full-viewport acts in lockstep with WebGL particle morphs.',
    code: `// 3-Act pinned cinema scroll scrubber (globe -> cover-studio -> planets)
const p = clamp((scrollY - runwayTop) / (runwayHeight - vh), 0, 1);
const op0 = 1 - smoothstep((p - 0.24) / 0.16);
const op1 = Math.min(smoothstep((p - 0.28) / 0.14), 1 - smoothstep((p - 0.62) / 0.14));
const op2 = smoothstep((p - 0.66) / 0.14);
// Smoothly cross-dissolve opacity, vertical drift, scale & depth blur`,
  },
  work: {
    file: 'src/components/SelectedWorkIndex.astro',
    caption: 'Cover Studio dual-engine architecture (Rust cpal/rtrb + Web AudioWorklet) and Clips Vulkan pipeline.',
    code: `// Shared StudioEngine contract across Browser & Tauri v2 Rust
export interface StudioEngine {
  loadStems(urls: Record<StemId, string>): Promise<void>;
  setStemGain(stem: StemId, db: number): void;
  startLoop(startSec: number, endSec: number): void;
  getPitchHz(): number | null; // YIN autocorrelation tuner
}`,
  },
  capabilities: {
    file: 'src/components/CapabilitiesSpread.astro',
    caption: 'Zero-card architectural hairline matrix with inverted obsidian hover states.',
    code: `/* Hairline open matrix — zero nested box clutter */
.cap-cell {
  border-top: 1px solid var(--border-sand);
  transition: background-color 240ms var(--ease-cinema),
              color 240ms var(--ease-cinema);
}
.cap-cell:hover {
  background-color: #0b0f16;
  color: var(--ink-bone);
}`,
  },
  experience: {
    file: 'src/scripts/cinemaMotion.ts',
    caption: 'Mechanical 4-drum rolling odometer synced continuously to timeline scroll positions.',
    code: `// Mechanical 0-9 digit drum roll per year digit
function setOdometerYear(yearStr: string) {
  const digits = yearStr.padStart(4, '0').split('');
  reels.forEach((reel, idx) => {
    const n = Number(digits[idx]) || 0;
    reel.style.transform = \`translate3d(0, -\${n * 10}%, 0)\`;
  });
}`,
  },
  motto: {
    file: 'src/scripts/experienceCanvases.ts',
    caption: '2D rigid-body gravity simulation with floor/wall bounce + synthetic stack-trace console toasts.',
    code: `// Rigid-body word & button physics when "Break it" triggers
b.vy += 0.64; // gravity
b.x += b.vx;
b.y += b.vy;
b.rot += b.vrot;
if (b.y > b.floorY) {
  b.y = b.floorY;
  b.vy *= -0.46; // elastic floor bounce
  b.vx *= 0.84;
}`,
  },
  contact: {
    file: 'src/scripts/experienceCanvases.ts',
    caption: 'Interactive stippled dot-matrix footer marquee with real-time pointer repulsion.',
    code: `// Pointer-reactive stippled marquee
const dx = px - pointerX;
const dy = py - pointerY;
const dist2 = dx * dx + dy * dy;
if (dist2 < 6400) {
  const push = (1 - Math.sqrt(dist2) / 80) * 14;
  px += (dx / Math.sqrt(dist2)) * push;
}`,
  },
};

export function initXrayInspector(): () => void {
  const cleanups: (() => void)[] = [];

  const lcpEl = document.getElementById('xray-metric-lcp');
  const clsEl = document.getElementById('xray-metric-cls');
  const fpsEl = document.getElementById('xray-metric-fps');
  const domEl = document.getElementById('xray-metric-dom');
  const vpEl = document.getElementById('xray-metric-vp');
  const weightEl = document.getElementById('xray-metric-weight');

  const fileEl = document.getElementById('xray-code-file');
  const captionEl = document.getElementById('xray-code-caption');
  const preEl = document.getElementById('xray-code-body');

  const stampSections = () => {
    document.querySelectorAll<HTMLElement>('[data-code-tag]').forEach((el) => {
      const r = el.getBoundingClientRect();
      const nodes = el.querySelectorAll('*').length;
      const tag = el.tagName.toLowerCase();
      const idPart = el.id ? `#${el.id}` : '';
      el.setAttribute('data-xray-live', `<${tag}${idPart}> · ${Math.round(r.width)}×${Math.round(r.height)}px · ${nodes} nodes`);
    });
    if (domEl) {
      domEl.textContent = document.querySelectorAll('*').length.toLocaleString();
    }
    if (vpEl) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vpEl.textContent = `${window.innerWidth}×${window.innerHeight} @${dpr}x`;
    }
  };

  const applySnippet = (sectionId: string) => {
    const snip = SNIPPETS[sectionId] || SNIPPETS['stage-shell'];
    if (fileEl) fileEl.textContent = snip.file;
    if (captionEl) captionEl.textContent = snip.caption;
    if (preEl) preEl.textContent = snip.code;
  };

  applySnippet('stage-shell');
  stampSections();

  // PerformanceObserver metrics (LCP, CLS, Resource weight)
  if ('PerformanceObserver' in window) {
    try {
      const lcpObs = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last && lcpEl) {
          lcpEl.textContent = `${(last.startTime / 1000).toFixed(2)}s`;
        }
      });
      lcpObs.observe({ type: 'largest-contentful-paint', buffered: true });
      cleanups.push(() => lcpObs.disconnect());
    } catch {}

    try {
      let clsTotal = 0;
      const clsObs = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { value?: number; hadRecentInput?: boolean })[]) {
          if (!entry.hadRecentInput && typeof entry.value === 'number') {
            clsTotal += entry.value;
          }
        }
        if (clsEl) clsEl.textContent = clsTotal.toFixed(3);
      });
      clsObs.observe({ type: 'layout-shift', buffered: true });
      cleanups.push(() => clsObs.disconnect());
    } catch {}
  }

  const updateWeight = () => {
    if (!weightEl || typeof performance.getEntriesByType !== 'function') return;
    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    const navs = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    let totalBytes = 0;
    [...navs, ...resources].forEach((r) => {
      totalBytes += r.transferSize || r.encodedBodySize || 0;
    });
    if (totalBytes > 0) {
      weightEl.textContent = `${Math.round(totalBytes / 1024)} KB`;
    } else {
      weightEl.textContent = 'Cached';
    }
  };
  updateWeight();
  window.setTimeout(updateWeight, 1500);

  // Live FPS meter while X-Ray mode is open
  let rafId = 0;
  let frames = 0;
  let lastTick = performance.now();

  const tickFps = (now: number) => {
    if (!document.body.classList.contains('show-code')) {
      rafId = 0;
      return;
    }
    frames++;
    if (now - lastTick >= 500) {
      const fps = Math.round((frames * 1000) / (now - lastTick));
      if (fpsEl) fpsEl.textContent = `${fps}`;
      frames = 0;
      lastTick = now;
    }
    rafId = requestAnimationFrame(tickFps);
  };

  const syncActiveState = () => {
    if (document.body.classList.contains('show-code')) {
      stampSections();
      updateWeight();
      if (!rafId) {
        frames = 0;
        lastTick = performance.now();
        rafId = requestAnimationFrame(tickFps);
      }
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const bodyObs = new MutationObserver(syncActiveState);
  bodyObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  cleanups.push(() => {
    bodyObs.disconnect();
    cancelAnimationFrame(rafId);
  });

  const onSectionChange = ((e: CustomEvent<{ id: string }>) => {
    if (e.detail?.id) applySnippet(e.detail.id);
  }) as EventListener;
  window.addEventListener('cinema:section-change', onSectionChange);
  window.addEventListener('resize', stampSections, { passive: true });
  cleanups.push(() => {
    window.removeEventListener('cinema:section-change', onSectionChange);
    window.removeEventListener('resize', stampSections);
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
