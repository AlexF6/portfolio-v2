/**
 * Signature experiential 2D canvas micro-engines:
 * 1. Falling Particle Hourglass (right viewport edge, scroll-driven sand accumulation)
 * 2. Rotating Dotted 3D Globe (Hero, Medellín pin + live clock)
 * 3. Interactive Dot-Matrix Metric Figures (About section — swarm into numbers & burst on cursor)
 * 4. Giant Stippled Dot-Matrix Footer Marquee ("ALEXSANDER • GONZÁLEZ •")
 * 5. Breakable Motto 2D Gravity Physics ("Break it" / "Rebuild it")
 */

export function initExperienceCanvases(): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups: (() => void)[] = [];

  const hourglass = document.getElementById('particle-hourglass') as HTMLCanvasElement | null;
  if (hourglass && window.innerWidth >= 768) {
    cleanups.push(mountHourglass(hourglass, reducedMotion));
  }

  const globe = document.getElementById('hero-globe-canvas') as HTMLCanvasElement | null;
  if (globe) cleanups.push(mountMiniGlobe(globe, reducedMotion));

  const lazyMount = (el: HTMLElement | null, factory: () => () => void) => {
    if (!el) return;
    let stop: (() => void) | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        stop = factory();
      },
      { rootMargin: '420px 0px' }
    );
    io.observe(el);
    cleanups.push(() => {
      io.disconnect();
      stop?.();
    });
  };

  const dotFigures = document.getElementById('about-dot-figures') as HTMLCanvasElement | null;
  lazyMount(dotFigures, () => (dotFigures ? mountDotFigures(dotFigures, reducedMotion) : () => {}));

  const footerMarquee = document.getElementById('footer-stipple-marquee') as HTMLCanvasElement | null;
  lazyMount(footerMarquee, () => (footerMarquee ? mountStippledMarquee(footerMarquee, reducedMotion) : () => {}));

  const mottoRoot = document.getElementById('motto-stage');
  lazyMount(mottoRoot, () => (mottoRoot ? mountBreakableMotto(mottoRoot, reducedMotion) : () => {}));

  // Live Medellín local time (America/Bogota, UTC-5)
  const clockEls = Array.from(document.querySelectorAll<HTMLElement>('[data-medellin-clock]'));
  if (clockEls.length > 0) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Bogota',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const updateClock = () => {
      const now = fmt.format(new Date());
      clockEls.forEach((el) => {
        el.textContent = now;
      });
    };
    updateClock();
    const timer = window.setInterval(updateClock, 20000);
    cleanups.push(() => window.clearInterval(timer));
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

/* -------------------------------------------------------------------------- */
/* 1. Right-Edge Falling Particle Hourglass                                   */
/* -------------------------------------------------------------------------- */
function mountHourglass(canvas: HTMLCanvasElement, reducedMotion: boolean): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 22;
  let h = window.innerHeight;
  let scrollProgress = 0;
  let scrollVel = 0;
  let isLight = false;
  let rafId = 0;
  let disposed = false;

  interface Grain {
    x: number;
    y: number;
    vy: number;
    size: number;
    amber: boolean;
  }

  const grains: Grain[] = Array.from({ length: 46 }, (_, i) => ({
    x: 4 + (i % 4) * 4 + (Math.random() - 0.5) * 1.6,
    y: Math.random() * h,
    vy: 0.7 + Math.random() * 1.9,
    size: i % 5 === 0 ? 1.8 : 1.25,
    amber: i % 7 === 0,
  }));

  const resize = () => {
    w = 22;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const onScrollEvent = ((e: CustomEvent<{ progress: number; velocity: number }>) => {
    scrollProgress = Math.max(0, Math.min(1, e.detail?.progress ?? 0));
    scrollVel = Math.min(8, Math.abs(e.detail?.velocity ?? 0));
  }) as EventListener;

  const onSection = ((e: CustomEvent<{ surface: 'dark' | 'light' }>) => {
    isLight = e.detail?.surface === 'light';
  }) as EventListener;

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('cinema:scroll', onScrollEvent);
  window.addEventListener('cinema:section-change', onSection);

  const draw = () => {
    if (disposed) return;
    ctx.clearRect(0, 0, w, h);

    const ink = isLight ? 'rgba(17, 19, 21, 0.75)' : 'rgba(245, 245, 242, 0.72)';
    const dimInk = isLight ? 'rgba(17, 19, 21, 0.18)' : 'rgba(245, 245, 242, 0.16)';
    const accent = isLight ? '#8c5c08' : '#e8b949';

    // Subtle ruler ticks along the column
    ctx.fillStyle = dimInk;
    for (let y = 24; y < h - 24; y += 54) {
      ctx.fillRect(w - 9, y, 7, 1);
    }

    // Accumulated bottom sand pile proportional to scrollProgress
    const pileHeight = Math.max(8, scrollProgress * (h * 0.78));
    const pileTop = h - pileHeight;
    const cols = 3;
    const spacing = 4.6;
    for (let row = 0; row * spacing < pileHeight; row++) {
      const py = h - 4 - row * spacing;
      const fillRatio = 1 - (row * spacing) / Math.max(pileHeight, 1);
      for (let c = 0; c < cols; c++) {
        const px = 5 + c * 5.2 + ((row + c) % 2) * 0.7;
        const hash = Math.sin(row * 12.9898 + c * 78.233) * 43758.5453;
        const frac = hash - Math.floor(hash);
        if (fillRatio < 0.12 && frac > fillRatio * 8) continue;
        ctx.fillStyle = frac > 0.88 ? accent : ink;
        ctx.fillRect(px, py, 1.7, 1.7);
      }
    }

    // Falling grains from top toward the pile surface
    if (!reducedMotion) {
      scrollVel *= 0.92;
      const boost = 1 + scrollVel * 1.4;
      for (const g of grains) {
        g.y += g.vy * boost;
        if (g.y > pileTop - 2) {
          g.y = Math.random() * Math.max(40, pileTop * 0.35);
          g.x = 5 + Math.floor(Math.random() * 3) * 5.2 + (Math.random() - 0.5) * 1.4;
        }
        ctx.fillStyle = g.amber ? accent : ink;
        ctx.globalAlpha = 0.25 + 0.65 * (g.y / Math.max(1, pileTop));
        ctx.fillRect(g.x, g.y, g.size, g.size);
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    }
  };

  const onVis = () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!reducedMotion && !rafId) {
      rafId = requestAnimationFrame(draw);
    }
  };
  document.addEventListener('visibilitychange', onVis);

  draw();

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('cinema:scroll', onScrollEvent);
    window.removeEventListener('cinema:section-change', onSection);
    document.removeEventListener('visibilitychange', onVis);
  };
}

/* -------------------------------------------------------------------------- */
/* 2. Rotating Dotted 3D Globe with Medellín Pin                              */
/* -------------------------------------------------------------------------- */
function mountMiniGlobe(canvas: HTMLCanvasElement, reducedMotion: boolean): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const size = Math.max(64, Math.round(canvas.clientWidth || 76));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(size * dpr);
  canvas.height = Math.round(size * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Fibonacci sphere dots
  const pts: { x: number; y: number; z: number }[] = [];
  const count = 210;
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
  }

  // Medellín lat 6.25°N, lon -75.56°W
  const lat = (6.25 * Math.PI) / 180;
  const lon = (-75.56 * Math.PI) / 180;
  const pin = {
    x: Math.cos(lat) * Math.cos(lon),
    y: Math.sin(lat),
    z: Math.cos(lat) * Math.sin(lon),
  };

  let angle = 1.1;
  let rafId = 0;
  let disposed = false;
  const cx = size / 2;
  const cy = size / 2;
  const rad = size * 0.43;

  const draw = (t: number) => {
    if (disposed) return;
    ctx.clearRect(0, 0, size, size);

    // Outer meridian ring
    ctx.strokeStyle = 'rgba(245, 245, 242, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();

    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    for (const p of pts) {
      const rx = p.x * cosA - p.z * sinA;
      const rz = p.x * sinA + p.z * cosA;
      if (rz < -0.15) continue;
      const depth = (rz + 1) * 0.5;
      ctx.fillStyle = `rgba(245, 245, 242, ${(0.18 + depth * 0.65).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx + rx * rad, cy - p.y * rad, 0.75 + depth * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pulsing Amber pin for Medellín
    const px = pin.x * cosA - pin.z * sinA;
    const pz = pin.x * sinA + pin.z * cosA;
    if (pz > -0.1) {
      const sx = cx + px * rad;
      const sy = cy - pin.y * rad;
      const pulse = 3.2 + Math.sin(t * 0.005) * 1.8;
      ctx.strokeStyle = 'rgba(232, 185, 73, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(sx, sy, pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#e8b949';
      ctx.beginPath();
      ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reducedMotion) {
      angle += 0.0055;
      rafId = requestAnimationFrame(draw);
    }
  };

  let isVisible = true;
  const io = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible && !reducedMotion && !rafId && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.01 }
  );
  io.observe(canvas);

  const onVis = () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!reducedMotion && !rafId && isVisible) {
      rafId = requestAnimationFrame(draw);
    }
  };
  document.addEventListener('visibilitychange', onVis);

  draw(0);

  return () => {
    disposed = true;
    io.disconnect();
    cancelAnimationFrame(rafId);
    document.removeEventListener('visibilitychange', onVis);
  };
}

/* -------------------------------------------------------------------------- */
/* 3. Interactive Particle-Assembled Dot-Matrix Metric Numbers (About)        */
/* -------------------------------------------------------------------------- */
function mountDotFigures(canvas: HTMLCanvasElement, reducedMotion: boolean): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const valuesAttr = canvas.getAttribute('data-figures') || '~8×|0|3|SHA';
  const figures = valuesAttr.split('|');

  interface Dot {
    tx: number;
    ty: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    amber: boolean;
  }

  let dots: Dot[] = [];
  let w = 0;
  let h = 110;
  let assembled = reducedMotion;
  let pointerX = -9999;
  let pointerY = -9999;
  let rafId = 0;
  let isVisible = false;
  let disposed = false;

  const sampleFigures = () => {
    const rect = canvas.parentElement?.getBoundingClientRect();
    w = Math.max(320, Math.round(rect?.width || 1000));
    h = w < 640 ? 150 : 108;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d');
    if (!octx) return;

    octx.fillStyle = '#000';
    octx.textBaseline = 'middle';
    octx.textAlign = 'left';

    const cols = w < 640 ? 2 : figures.length;
    const colW = w / cols;

    figures.forEach((fig, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const maxSize = fig.length > 4 ? Math.min(44, colW * 0.21) : Math.min(62, colW * 0.32);
      const fontSize = Math.max(30, maxSize);
      octx.font = `900 ${fontSize}px Archivo, "Archivo Variable", system-ui, sans-serif`;
      const x = col * colW + 4;
      const y = w < 640 ? (row === 0 ? h * 0.28 : h * 0.78) : h * 0.56;
      octx.fillText(fig, x, y);
    });

    const img = octx.getImageData(0, 0, w, h).data;
    const step = w < 640 ? 4 : 3;
    const nextDots: Dot[] = [];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        if (img[(y * w + x) * 4 + 3] > 120) {
          const scatterX = x + (Math.random() - 0.5) * 76;
          const scatterY = y + (Math.random() - 0.5) * 46;
          nextDots.push({
            tx: x,
            ty: y,
            x: assembled ? x : scatterX,
            y: assembled ? y : scatterY,
            vx: 0,
            vy: 0,
            amber: Math.random() > 0.85,
          });
        }
      }
    }
    dots = nextDots;
  };

  sampleFigures();

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
  };
  const onLeave = () => {
    pointerX = -9999;
    pointerY = -9999;
  };
  const onResize = () => sampleFigures();

  canvas.addEventListener('pointermove', onMove, { passive: true });
  canvas.addEventListener('pointerleave', onLeave, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  const render = () => {
    if (disposed) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, w, h);

    const repulseR = 64;
    const repulseR2 = repulseR * repulseR;

    for (const d of dots) {
      if (assembled && !reducedMotion) {
        const dx = d.x - pointerX;
        const dy = d.y - pointerY;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < repulseR2 && dist2 > 0.1) {
          const dist = Math.sqrt(dist2);
          const force = ((repulseR - dist) / repulseR) * 5.2;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }
        d.vx += (d.tx - d.x) * 0.18;
        d.vy += (d.ty - d.y) * 0.18;
        d.vx *= 0.74;
        d.vy *= 0.74;
        d.x += d.vx;
        d.y += d.vy;
      } else if (reducedMotion) {
        d.x = d.tx;
        d.y = d.ty;
      }

      ctx.fillStyle = d.amber ? '#8c5c08' : '#111315';
      ctx.fillRect(d.x, d.y, 2.2, 2.2);
    }

    if (!reducedMotion && isVisible) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = 0;
    }
  };

  // Paint initial dots immediately so figures are never invisible on fast scroll
  render();

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isVisible = Boolean(entry?.isIntersecting);
      if (isVisible) {
        assembled = true;
        if (!rafId) rafId = requestAnimationFrame(render);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.15 }
  );
  io.observe(canvas);

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    io.disconnect();
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', onResize);
  };
}

/* -------------------------------------------------------------------------- */
/* 4. Giant Stippled Dot-Matrix Footer Marquee                                */
/* -------------------------------------------------------------------------- */
function mountStippledMarquee(canvas: HTMLCanvasElement, reducedMotion: boolean): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const desktopPhrase = canvas.getAttribute('data-phrase') || 'ALEXSANDER • GONZÁLEZ • ';
  const mobilePhrase = canvas.getAttribute('data-phrase-mobile') || 'ALEX • ';
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = window.innerWidth;
  let h = 156;
  let tileW = 900;
  let dots: { x: number; y: number; r: number; amber: boolean }[] = [];
  let offset = 0;
  let rafId = 0;
  let isVisible = false;
  let disposed = false;
  let ptrX = -9999;
  let ptrY = -9999;

  const onPtrMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    ptrX = e.clientX - rect.left;
    ptrY = e.clientY - rect.top;
  };
  const onPtrLeave = () => {
    ptrX = -9999;
    ptrY = -9999;
  };
  canvas.addEventListener('pointermove', onPtrMove, { passive: true });
  canvas.addEventListener('pointerleave', onPtrLeave, { passive: true });

  const buildTile = () => {
    w = canvas.parentElement?.clientWidth || window.innerWidth;
    h = w < 640 ? 96 : 156;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const activePhrase = w < 768 ? mobilePhrase : desktopPhrase;
    const fontSize = Math.round(h * 0.86);
    const off = document.createElement('canvas');
    const measureCtx = off.getContext('2d');
    if (!measureCtx) return;
    measureCtx.font = `900 ${fontSize}px Archivo, "Archivo Variable", system-ui, sans-serif`;
    tileW = Math.ceil(measureCtx.measureText(activePhrase).width) + 24;

    off.width = tileW;
    off.height = h;
    const octx = off.getContext('2d');
    if (!octx) return;
    octx.font = `900 ${fontSize}px Archivo, "Archivo Variable", system-ui, sans-serif`;
    octx.fillStyle = '#fff';
    octx.textBaseline = 'middle';
    octx.fillText(activePhrase, 8, h * 0.54);

    const data = octx.getImageData(0, 0, tileW, h).data;
    const step = w < 640 ? 4 : 5;
    const sampled: { x: number; y: number; r: number; amber: boolean }[] = [];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < tileW; x += step) {
        const a = data[(y * tileW + x) * 4 + 3];
        if (a > 110) {
          const jitterX = (Math.random() - 0.5) * 2.1;
          const jitterY = (Math.random() - 0.5) * 2.1;
          sampled.push({
            x: x + jitterX,
            y: y + jitterY,
            r: 0.9 + Math.random() * 1.15,
            amber: Math.random() > 0.86,
          });
        }
      }
    }
    dots = sampled;
  };

  buildTile();
  window.addEventListener('resize', buildTile, { passive: true });

  const render = () => {
    if (disposed || !isVisible) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, w, h);

    if (!reducedMotion) {
      offset = (offset + 0.85) % tileW;
    }

    const repeats = Math.ceil(w / tileW) + 2;
    const repulseR = 86;
    const repulseR2 = repulseR * repulseR;
    for (let rep = 0; rep < repeats; rep++) {
      const baseX = rep * tileW - offset;
      if (baseX > w + 24 || baseX + tileW < -24) continue;
      for (const d of dots) {
        let px = baseX + d.x;
        let py = d.y;
        if (px < -16 || px > w + 16) continue;

        const dx = px - ptrX;
        const dy = py - ptrY;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < repulseR2 && dist2 > 0.1) {
          const dist = Math.sqrt(dist2);
          const push = (1 - dist / repulseR) * 20;
          px += (dx / dist) * push;
          py += (dy / dist) * push;
        }

        ctx.fillStyle = d.amber ? 'rgba(233, 180, 76, 0.88)' : 'rgba(242, 244, 247, 0.72)';
        ctx.fillRect(px, py, d.r * 1.65, d.r * 1.65);
      }
    }

    if (!reducedMotion) {
      rafId = requestAnimationFrame(render);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(render);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.05 }
  );
  io.observe(canvas);

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    io.disconnect();
    window.removeEventListener('resize', buildTile);
    canvas.removeEventListener('pointermove', onPtrMove);
    canvas.removeEventListener('pointerleave', onPtrLeave);
  };
}

/* -------------------------------------------------------------------------- */
/* 5. Interactive Breakable Motto 2D Rigid-Body Physics + Console Toasts      */
/* -------------------------------------------------------------------------- */
function mountBreakableMotto(root: HTMLElement, reducedMotion: boolean): () => void {
  const breakBtn = root.querySelector<HTMLButtonElement>('#motto-break-btn');
  const bodyEls = Array.from(root.querySelectorAll<HTMLElement>('[data-motto-body]'));
  const toastStack = document.getElementById('break-toast-stack');
  if (!breakBtn || bodyEls.length === 0) return () => {};

  const labelBreak = breakBtn.getAttribute('data-label-break') || 'Break it';
  const labelFix = breakBtn.getAttribute('data-label-fix') || 'Rebuild it';

  const errorMessages = [
    "RangeError: audio_buffer_underrun — gravity enabled in DOM thread",
    "TypeError: rtrb lock-free ring buffer spilled onto viewport floor",
    "Uncaught AssertionError: heading.layout !== 'collapsed'",
  ];

  interface Body {
    el: HTMLElement;
    x: number;
    y: number;
    vx: number;
    vy: number;
    rot: number;
    vrot: number;
    floorY: number;
    minX: number;
    maxX: number;
  }

  let broken = false;
  let bodies: Body[] = [];
  let rafId = 0;
  let toastTimers: number[] = [];

  const clearToasts = () => {
    toastTimers.forEach((id) => window.clearTimeout(id));
    toastTimers = [];
    if (toastStack) toastStack.innerHTML = '';
  };

  const spawnToasts = () => {
    if (!toastStack) return;
    clearToasts();
    errorMessages.forEach((msg, idx) => {
      const tid = window.setTimeout(() => {
        if (!broken) return;
        const el = document.createElement('div');
        el.className = 'break-toast';
        el.textContent = msg;
        toastStack.appendChild(el);
      }, idx * 240);
      toastTimers.push(tid);
    });
  };

  const stepPhysics = () => {
    let moving = false;
    for (const b of bodies) {
      b.vy += 0.65;
      b.x += b.vx;
      b.y += b.vy;
      b.rot = Math.max(-36, Math.min(36, b.rot + b.vrot));

      if (b.x < b.minX) {
        b.x = b.minX;
        b.vx *= -0.52;
        b.vrot *= -0.6;
      } else if (b.x > b.maxX) {
        b.x = b.maxX;
        b.vx *= -0.52;
        b.vrot *= -0.6;
      }

      if (b.y > b.floorY) {
        b.y = b.floorY;
        b.vy *= -0.42;
        b.vx *= 0.82;
        b.vrot *= 0.72;
        if (Math.abs(b.vy) < 0.75) b.vy = 0;
      }

      if (Math.abs(b.vx) > 0.08 || Math.abs(b.vy) > 0.08 || b.y < b.floorY - 0.5) {
        moving = true;
      }

      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg)`;
    }

    if (broken && moving) {
      rafId = requestAnimationFrame(stepPhysics);
    } else {
      rafId = 0;
    }
  };

  const toggleBreak = () => {
    broken = !broken;
    root.classList.toggle('is-broken', broken);
    breakBtn.setAttribute('aria-pressed', String(broken));
    breakBtn.textContent = broken ? labelFix : labelBreak;

    if (broken) {
      spawnToasts();
      window.dispatchEvent(new CustomEvent('cinema:shockwave', { detail: { strength: 1.55 } }));
      const stageRect = root.getBoundingClientRect();
      bodies = bodyEls.map((el, idx) => {
        const r = el.getBoundingClientRect();
        el.style.transition = 'none';
        const dir = idx % 2 === 0 ? -1 : 1;
        return {
          el,
          x: 0,
          y: 0,
          vx: dir * (2.0 + Math.random() * 4.2),
          vy: -4.2 - Math.random() * 5.2,
          rot: 0,
          vrot: (Math.random() - 0.5) * 4.2,
          floorY: Math.max(40, stageRect.bottom - r.bottom - 72),
          minX: -(r.left - stageRect.left) + 28,
          maxX: stageRect.right - r.right - 28,
        };
      });
      if (reducedMotion) {
        bodies.forEach((b) => {
          b.el.style.transform = `translate3d(${(b.vx * 5).toFixed(1)}px, ${b.floorY.toFixed(1)}px, 0) rotate(${(b.vrot * 3).toFixed(1)}deg)`;
        });
      } else {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(stepPhysics);
      }
    } else {
      clearToasts();
      cancelAnimationFrame(rafId);
      rafId = 0;
      bodyEls.forEach((el, idx) => {
        el.style.transition = `transform 820ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 35}ms`;
        el.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
      });
    }
  };

  breakBtn.addEventListener('click', toggleBreak);

  return () => {
    clearToasts();
    cancelAnimationFrame(rafId);
    breakBtn.removeEventListener('click', toggleBreak);
  };
}
