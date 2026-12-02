import type Lenis from 'lenis';
import type { MorphTarget } from './orbitalStage';

export function initCinemaMotion(): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const cleanups: (() => void)[] = [];
  let disposed = false;
  cleanups.push(() => {
    disposed = true;
  });

  // 0. Fast First-Visit Opening Curtain (000 -> 100 in ~520ms, session-gated)
  const curtain = document.getElementById('boot-curtain');
  const curtainCount = document.getElementById('boot-curtain-count');
  if (curtain) {
    const alreadySeen = sessionStorage.getItem('cinema-boot-seen') === '1';
    if (reducedMotion || alreadySeen) {
      curtain.remove();
    } else {
      sessionStorage.setItem('cinema-boot-seen', '1');
      const start = performance.now();
      const duration = 520;
      let bootRaf = 0;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        if (curtainCount) {
          curtainCount.textContent = String(Math.round(eased * 100)).padStart(3, '0');
        }
        if (p < 1) {
          bootRaf = requestAnimationFrame(step);
        } else {
          curtain.classList.add('is-done');
          window.setTimeout(() => curtain.remove(), 480);
        }
      };
      bootRaf = requestAnimationFrame(step);
      cleanups.push(() => cancelAnimationFrame(bootRaf));
    }
  }

  // 1. Lenis Smooth Scroll (loaded dynamically on desktop fine-pointer only; touch devices use native inertia)
  let lenis: Lenis | null = null;
  let lenisRaf = 0;

  if (!reducedMotion && finePointer) {
    let modeObserver: MutationObserver | null = null;

    const mountLenis = () => {
      void import('lenis').then(({ default: LenisCtor }) => {
        if (disposed) return;
        lenis = new LenisCtor({
          lerp: 0.068,
          smoothWheel: true,
          wheelMultiplier: 0.92,
        });

        const tick = (time: number) => {
          lenis?.raf(time);
          lenisRaf = requestAnimationFrame(tick);
        };
        lenisRaf = requestAnimationFrame(tick);

        const syncLenisLock = () => {
          if (
            document.body.classList.contains('experience-3d') ||
            document.body.classList.contains('story-active') ||
            document.body.classList.contains('menu-open')
          ) {
            lenis?.stop();
          } else {
            lenis?.start();
          }
        };
        modeObserver = new MutationObserver(syncLenisLock);
        modeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        syncLenisLock();
      });
    };

    const lenisRafInit = requestAnimationFrame(mountLenis);

    cleanups.push(() => {
      cancelAnimationFrame(lenisRafInit);
      cancelAnimationFrame(lenisRaf);
      modeObserver?.disconnect();
      lenis?.destroy();
    });
  }

  // 2. Scroll Progress, Velocity Telemetry, Continuous 3D Morph Timeline & Scrubbed Parallax
  const progressBar = document.getElementById('scroll-progress-bar');
  const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  let lastScrollY = window.scrollY;
  let lastScrollT = performance.now();

  const WAYPOINT_DEFS: { id: string; shape: MorphTarget; surface: 'dark' | 'light' }[] = [
    { id: 'stage-shell', shape: 'orbital', surface: 'dark' },
    { id: 'about', shape: 'globe', surface: 'dark' },
    { id: 'work', shape: 'cover-studio', surface: 'dark' },
    { id: 'clips', shape: 'clips', surface: 'dark' },
    { id: 'web-craft', shape: 'web-craft', surface: 'dark' },
    { id: 'capabilities', shape: 'cube', surface: 'light' },
    { id: 'experience', shape: 'experience', surface: 'dark' },
    { id: 'motto', shape: 'monolith', surface: 'dark' },
    { id: 'contact', shape: 'ring', surface: 'dark' },
  ];

  interface ResolvedWaypoint {
    el: HTMLElement;
    top: number;
    shape: MorphTarget;
    surface: 'dark' | 'light';
  }

  const getFlowTop = (el: HTMLElement): number => {
    // Sticky elements report live scroll-shifted offsetTop in Chromium; derive their true static flow top cleanly!
    if (getComputedStyle(el).position === 'sticky') {
      const prev = el.previousElementSibling as HTMLElement | null;
      if (!prev) return 0;
      return getFlowTop(prev) + prev.offsetHeight;
    }
    let top = 0;
    let cur: HTMLElement | null = el;
    while (cur) {
      top += cur.offsetTop;
      cur = cur.offsetParent as HTMLElement | null;
    }
    return top;
  };

  // Smooth anchor navigation (works from header AND full-screen menu overlay even while Lenis is paused)
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    const onAnchorClick = (e: Event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();

      // Ensure full-screen menu lock is released before scrolling so Lenis doesn't drop scrollTo()
      if (document.body.classList.contains('menu-open')) {
        document.body.classList.remove('menu-open');
      }
      const anchorOffset = target.id === 'about' || target.id === 'work' || target.id === 'motto' ? 0 : -52;
      const destY = Math.max(0, getFlowTop(target) + anchorOffset);

      if (lenis) {
        lenis.start();
        lenis.scrollTo(destY, { force: true });
      } else {
        window.scrollTo({ top: destY, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    };
    anchor.addEventListener('click', onAnchorClick);
    cleanups.push(() => anchor.removeEventListener('click', onAnchorClick));
  });

  let waypoints: ResolvedWaypoint[] = [];
  let cachedVh = window.innerHeight || 900;
  let cachedIsMobile = window.innerWidth < 768;
  let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - cachedVh);
  let cachedAboutTop = 0;
  let cachedAboutScrollable = 1;
  let cachedWorkTop = 0;

  // Collect spatial scroll-transition elements (pinned depth recede, cinema shutters, 3D tilt plates)
  const pinRecedePairs = Array.from(document.querySelectorAll<HTMLElement>('[data-pin-recede]'))
    .map((host) => {
      const nextId = host.getAttribute('data-pin-recede') || '';
      const nextEl = document.getElementById(nextId);
      const inner = host.querySelector<HTMLElement>('[data-pin-inner]');
      return nextEl && inner ? { host, nextEl, inner } : null;
    })
    .filter((p): p is { host: HTMLElement; nextEl: HTMLElement; inner: HTMLElement } => p !== null);

  const shutterEls = Array.from(document.querySelectorAll<HTMLElement>('[data-shutter]'));
  const tiltPlates = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt-plate]'));

  // 3-Act Pinned About Cinema Sequence
  const aboutCinema = document.querySelector<HTMLElement>('[data-about-cinema]');
  const aboutScenes = aboutCinema
    ? Array.from(aboutCinema.querySelectorAll<HTMLElement>('[data-about-scene]'))
    : [];
  const aboutJumpBtns = aboutCinema
    ? Array.from(aboutCinema.querySelectorAll<HTMLButtonElement>('[data-about-jump]'))
    : [];
  const aboutCounter = document.getElementById('about-cinema-counter');
  const aboutBar = document.getElementById('about-cinema-bar');

  const measureWaypoints = () => {
    cachedVh = window.innerHeight || 900;
    cachedIsMobile = window.innerWidth < 768;
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - cachedVh);

    waypoints = WAYPOINT_DEFS.map((def) => {
      const el = document.getElementById(def.id);
      if (!el) return null;
      return {
        el,
        top: getFlowTop(el),
        shape: def.shape,
        surface: def.surface,
      };
    })
      .filter((w): w is ResolvedWaypoint => w !== null)
      .sort((a, b) => a.top - b.top);

    if (aboutCinema) {
      cachedAboutTop = getFlowTop(aboutCinema);
      cachedAboutScrollable = Math.max(1, aboutCinema.offsetHeight - cachedVh);
    }
    const workEl = document.getElementById('work');
    cachedWorkTop = workEl ? getFlowTop(workEl) : cachedAboutTop + cachedAboutScrollable + cachedVh;
  };
  const wpInitRaf = requestAnimationFrame(measureWaypoints);
  window.addEventListener('resize', measureWaypoints, { passive: true });
  const wpSettleTimer = window.setTimeout(measureWaypoints, 700);
  document.fonts?.ready.then(() => {
    if (!disposed) measureWaypoints();
  });
  cleanups.push(() => {
    cancelAnimationFrame(wpInitRaf);
    window.clearTimeout(wpSettleTimer);
    window.removeEventListener('resize', measureWaypoints);
  });

  const smoothstep = (t: number) => {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
  };

  const ACT_TARGETS = [0.002, 0.5, 0.998];
  aboutJumpBtns.forEach((btn, idx) => {
    const onJump = () => {
      if (!aboutCinema) return;
      const vh = window.innerHeight || 900;
      const runwayTop = getFlowTop(aboutCinema);
      const scrollable = Math.max(1, aboutCinema.offsetHeight - vh);
      const destY = Math.round(runwayTop + scrollable * (ACT_TARGETS[idx] ?? 0));
      if (lenis) {
        lenis.scrollTo(destY, {
          duration: 0.82,
          force: true,
          easing: (t: number) => 1 - Math.pow(1 - t, 3.6),
        });
      } else {
        window.scrollTo({ top: destY, behavior: 'smooth' });
      }
    };
    btn.addEventListener('click', onJump);
    cleanups.push(() => btn.removeEventListener('click', onJump));
  });

  // Discrete Step / Full-Page Snap Scrolling (Hero -> About 01 -> 02 -> 03 -> Selected Work)
  if (aboutCinema && !reducedMotion) {
    let snapLockUntil = 0;
    let touchStartY = 0;

    const getSnapStops = () => {
      const runwayTop = cachedAboutTop;
      const scrollable = cachedAboutScrollable;
      const runwayEnd = runwayTop + scrollable;
      return {
        hero: 0,
        act0: runwayTop + 2,
        act1: Math.round(runwayTop + scrollable * 0.5),
        act2: Math.max(runwayTop + 4, runwayEnd - 2),
        work: cachedWorkTop,
        runwayTop,
        runwayEnd,
      };
    };

    const snapToY = (destY: number, duration = 0.86) => {
      snapLockUntil = performance.now() + 720;
      if (lenis) {
        lenis.scrollTo(destY, {
          duration,
          force: true,
          easing: (t: number) => 1 - Math.pow(1 - t, 3.6),
        });
      } else {
        window.scrollTo({ top: destY, behavior: 'smooth' });
      }
    };

    const isOverlayBlocked = (target: EventTarget | null) => {
      if (
        document.body.classList.contains('story-active') ||
        document.body.classList.contains('menu-open') ||
        document.body.classList.contains('experience-3d')
      ) {
        return true;
      }
      if (target instanceof HTMLElement && target.closest('#xray-inspector-card')) {
        return true;
      }
      return false;
    };

    const handleStep = (dir: 1 | -1): boolean => {
      const s = getSnapStops();
      const y = window.scrollY;

      const inHeroOrAbout = y <= s.runwayEnd + 36;
      const reEnteringFromWork = dir === -1 && y > s.runwayEnd + 36 && y < s.work + 24;
      if (!inHeroOrAbout && !reEnteringFromWork) return false;

      if (performance.now() < snapLockUntil) return true;

      const stops = [s.hero, s.act0, s.act1, s.act2, s.work];
      let currentStop = 0;
      if (reEnteringFromWork) {
        currentStop = 4;
      } else if (y < s.runwayTop * 0.48) {
        currentStop = 0;
      } else {
        const p = Math.max(0, Math.min(1, (y - s.runwayTop) / Math.max(1, s.runwayEnd - s.runwayTop)));
        if (p < 0.28) currentStop = 1;
        else if (p < 0.72) currentStop = 2;
        else currentStop = 3;
      }

      const nextStop = currentStop + dir;
      if (nextStop < 0 || nextStop > 4) return false;

      const isMajor =
        (currentStop === 0 && nextStop === 1) ||
        (currentStop === 1 && nextStop === 0) ||
        (currentStop === 3 && nextStop === 4) ||
        (currentStop === 4 && nextStop === 3);

      snapToY(stops[nextStop], isMajor ? 0.94 : 0.76);
      return true;
    };

    const onDiscreteWheel = (e: WheelEvent) => {
      if (isOverlayBlocked(e.target)) return;
      if (Math.abs(e.deltaY) < 10) {
        const s = getSnapStops();
        if (window.scrollY <= s.runwayEnd + 36 && performance.now() < snapLockUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
        return;
      }
      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      if (handleStep(dir)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const onDiscreteKey = (e: KeyboardEvent) => {
      if (isOverlayBlocked(e.target)) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (handleStep(1)) e.preventDefault();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (handleStep(-1)) e.preventDefault();
      }
    };

    const onDiscreteTouchStart = (e: TouchEvent) => {
      if (isOverlayBlocked(e.target)) return;
      touchStartY = e.touches[0]?.clientY ?? 0;
    };

    const onDiscreteTouchEnd = (e: TouchEvent) => {
      if (isOverlayBlocked(e.target)) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartY;
      const diff = touchStartY - endY;
      if (Math.abs(diff) > 42) {
        handleStep(diff > 0 ? 1 : -1);
      }
    };

    window.addEventListener('wheel', onDiscreteWheel, { passive: false, capture: true });
    window.addEventListener('keydown', onDiscreteKey);
    window.addEventListener('touchstart', onDiscreteTouchStart, { passive: true });
    window.addEventListener('touchend', onDiscreteTouchEnd, { passive: true });

    cleanups.push(() => {
      window.removeEventListener('wheel', onDiscreteWheel, { capture: true });
      window.removeEventListener('keydown', onDiscreteKey);
      window.removeEventListener('touchstart', onDiscreteTouchStart);
      window.removeEventListener('touchend', onDiscreteTouchEnd);
    });
  }

  const updateScroll = () => {
    const now = performance.now();
    const y = window.scrollY;
    const dt = Math.max(8, now - lastScrollT);
    const velocity = ((y - lastScrollY) / dt) * 1.45;
    lastScrollY = y;
    lastScrollT = now;

    const vh = cachedVh;
    const isMobile = cachedIsMobile;
    const pct = Math.max(0, Math.min(1, y / cachedMaxScroll));

    // ---- READ PHASE: batch all DOM layout reads before any style writes (zero layout thrashing) ----
    const pinTops = !reducedMotion ? pinRecedePairs.map(({ nextEl }) => nextEl.getBoundingClientRect().top) : null;
    const shutterTops = !reducedMotion ? shutterEls.map((el) => el.getBoundingClientRect().top) : null;
    const plateTops = !reducedMotion ? tiltPlates.map((plate) => plate.getBoundingClientRect().top) : null;
    const parallaxRects =
      !reducedMotion && parallaxEls.length > 0 ? parallaxEls.map((el) => el.getBoundingClientRect()) : null;

    // ---- WRITE PHASE: GPU-composited transform & opacity only (no filter: blur / border-radius repaints) ----
    if (progressBar) {
      progressBar.style.transform = `scaleX(${pct})`;
    }

    const heroRatio = Math.max(0, Math.min(1, y / Math.max(vh * 0.95, 500)));
    window.dispatchEvent(new CustomEvent('cinema:scroll', { detail: { progress: pct, heroRatio, velocity } }));

    // Continuous scroll-scrubbed 3D morph timeline (reverses smoothly when scrolling back up!)
    let handledAboutMorph = false;
    if (aboutCinema) {
      const runwayTop = cachedAboutTop;
      const scrollable = cachedAboutScrollable;
      const runwayEnd = runwayTop + scrollable;

      if (y >= runwayTop - 4 && y <= runwayEnd + vh * 0.58) {
        handledAboutMorph = true;
        if (y <= runwayEnd) {
          const p = Math.max(0, Math.min(1, (y - runwayTop) / scrollable));
          const detail =
            p < 0.5
              ? { from: 'globe' as MorphTarget, to: 'silicon' as MorphTarget, mix: smoothstep((p - 0.18) / 0.28), lightMix: 0 }
              : { from: 'silicon' as MorphTarget, to: 'planets' as MorphTarget, mix: smoothstep((p - 0.56) / 0.28), lightMix: 0 };
          window.dispatchEvent(new CustomEvent('cinema:scroll-morph', { detail }));
        } else {
          const exitT = smoothstep((y - runwayEnd) / (vh * 0.58));
          window.dispatchEvent(
            new CustomEvent('cinema:scroll-morph', {
              detail: { from: 'planets' as MorphTarget, to: 'cover-studio' as MorphTarget, mix: exitT, lightMix: 0 },
            })
          );
        }
      }
    }

    if (!handledAboutMorph && waypoints.length >= 2) {
      const probeY = y + vh * 0.42;

      let idx = 0;
      for (let i = 0; i < waypoints.length - 1; i++) {
        if (probeY >= waypoints[i].top) idx = i;
      }

      const curr = waypoints[idx];
      const next = waypoints[Math.min(waypoints.length - 1, idx + 1)];
      const span = Math.max(vh * 0.65, next.top - curr.top);

      // Hold each sculpture 100% razor-sharp throughout its entire section;
      // only morph across a tight boundary window right before entering the next section.
      const morphWindow = Math.min(vh * 0.36, span * 0.42);
      const morphStart = next.top - morphWindow;
      const morphMix =
        curr.shape === next.shape
          ? 1
          : smoothstep((probeY - morphStart) / Math.max(1, morphWindow));

      // Compute continuous surface light/dark mix so particle ink transitions cleanly at band borders
      const lightA = curr.surface === 'light' ? 1 : 0;
      const lightB = next.surface === 'light' ? 1 : 0;
      const borderTransition = smoothstep((probeY - (next.top - vh * 0.22)) / (vh * 0.44));
      const lightMix = lightA + (lightB - lightA) * borderTransition;

      window.dispatchEvent(
        new CustomEvent('cinema:scroll-morph', {
          detail: {
            from: curr.shape,
            to: next.shape,
            mix: morphMix,
            lightMix,
          },
        })
      );
    }

    // Spatial Scroll Transitions (Pinned depth-recede, widescreen shutters, 3D tilt plates)
    if (!reducedMotion) {
      if (pinTops) {
        for (let i = 0; i < pinRecedePairs.length; i++) {
          const { inner } = pinRecedePairs[i];
          const p = Math.max(0, Math.min(1, 1 - pinTops[i] / vh));
          if (p <= 0.002) {
            inner.style.transform = '';
            inner.style.opacity = '';
          } else {
            const e = smoothstep(p);
            const sc = 1 - e * 0.095;
            const ty = -e * 34;
            const op = 1 - e * 0.88;
            inner.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
            inner.style.opacity = op.toFixed(3);
          }
        }
      }

      const maxScaleDrop = isMobile ? 0.045 : 0.075;
      if (shutterTops) {
        for (let i = 0; i < shutterEls.length; i++) {
          const el = shutterEls[i];
          const p = Math.max(0, Math.min(1, (shutterTops[i] - vh * 0.08) / (vh * 0.86)));
          if (p <= 0.005) {
            el.style.transform = '';
            el.style.transformOrigin = '';
          } else {
            const e = smoothstep(p);
            const sc = (1 - e * maxScaleDrop).toFixed(4);
            el.style.transformOrigin = 'center top';
            el.style.transform = `scale(${sc})`;
          }
        }
      }

      if (plateTops) {
        for (let i = 0; i < tiltPlates.length; i++) {
          const plate = tiltPlates[i];
          const p = Math.max(0, Math.min(1, (plateTops[i] - vh * 0.24) / (vh * 0.68)));
          if (p <= 0.004) {
            plate.style.transform = '';
          } else {
            const e = smoothstep(p);
            const rot = (e * 7.5).toFixed(2);
            const sc = (1 - e * 0.055).toFixed(4);
            const ty = (e * 32).toFixed(1);
            plate.style.transform = `perspective(1200px) translate3d(0, ${ty}px, 0) rotateX(${rot}deg) scale(${sc})`;
          }
        }
      }

      // 3-Act Pinned About Cinema Sequence (smooth cross-dissolve + vertical drift, 100% composited)
      if (aboutCinema && aboutScenes.length === 3) {
        const runwayTop = cachedAboutTop;
        const scrollable = cachedAboutScrollable;
        const p = Math.max(0, Math.min(1, (y - runwayTop) / scrollable));

        const op0 = 1 - smoothstep((p - 0.22) / 0.16);
        const in1 = smoothstep((p - 0.26) / 0.15);
        const out1 = 1 - smoothstep((p - 0.62) / 0.15);
        const op1 = Math.min(in1, out1);
        const op2 = smoothstep((p - 0.66) / 0.16);

        const opacities = [op0, op1, op2];
        const drifts = [
          -smoothstep((p - 0.22) / 0.16) * 36,
          (1 - in1) * 36 - smoothstep((p - 0.62) / 0.15) * 36,
          (1 - op2) * 36,
        ];

        let activeIdx = 0;
        if (op2 >= op1 && op2 >= op0) activeIdx = 2;
        else if (op1 >= op0) activeIdx = 1;

        for (let i = 0; i < 3; i++) {
          const el = aboutScenes[i];
          const op = opacities[i];
          const ty = drifts[i];
          const sc = 0.965 + op * 0.035;
          el.style.opacity = op.toFixed(3);
          el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
          el.style.pointerEvents = op > 0.55 ? 'auto' : 'none';
          const isHidden = op < 0.25;
          el.setAttribute('aria-hidden', isHidden ? 'true' : 'false');
          (el as HTMLElement & { inert: boolean }).inert = isHidden;
        }

        if (aboutCounter) {
          aboutCounter.textContent = `0${activeIdx + 1} / 03`;
        }
        if (aboutBar) {
          aboutBar.style.transform = `scaleX(${(0.06 + p * 0.94).toFixed(4)})`;
        }
        aboutJumpBtns.forEach((btn, idx) => {
          btn.setAttribute('aria-selected', String(idx === activeIdx));
        });
      }
    }

    if (parallaxRects) {
      for (let i = 0; i < parallaxEls.length; i++) {
        const el = parallaxEls[i];
        const speed = Number(el.getAttribute('data-parallax') || '0.08');
        const rect = parallaxRects[i];
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-36, Math.min(36, centerOffset * speed * 120));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
    }
  };

  let scrollRaf = 0;
  const scheduleScrollUpdate = () => {
    if (scrollRaf || disposed) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      if (!disposed) updateScroll();
    });
  };

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  const initialScrollRaf = requestAnimationFrame(() => {
    if (window.scrollY > 0) updateScroll();
  });
  cleanups.push(() => {
    cancelAnimationFrame(initialScrollRaf);
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    window.removeEventListener('scroll', scheduleScrollUpdate);
  });

  // 3. Global Section Observer -> Body Theme Cross-Fade + Ruler + Scroll-Driven 3D Shape
  const rulerItems = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-ruler-target]'));
  const rulerMap = new Map<string, HTMLAnchorElement>();
  rulerItems.forEach((item) => {
    const id = item.getAttribute('data-ruler-target');
    if (id) rulerMap.set(id, item);
  });

  const stageSections = Array.from(document.querySelectorAll<HTMLElement>('[data-stage-shape]'));
  if (stageSections.length > 0) {
    let lastSectionId = '';
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const topEl = visible[0]?.target as HTMLElement | undefined;
        if (!topEl || !topEl.id || topEl.id === lastSectionId) return;
        lastSectionId = topEl.id;

        const shape = topEl.getAttribute('data-stage-shape') as MorphTarget | null;
        const surface = (topEl.getAttribute('data-surface') as 'dark' | 'light' | null) || 'dark';

        document.body.setAttribute('data-theme', surface);

        rulerMap.forEach((el, id) => {
          el.setAttribute('data-active', String(id === topEl.id));
        });

        // Update bottom-left vertical chapter indicator
        const vertLabel = document.getElementById('vertical-section-label');
        if (vertLabel) {
          const idx = stageSections.indexOf(topEl);
          const matchedRuler = rulerMap.get(topEl.id);
          const title = matchedRuler?.getAttribute('title') || topEl.id;
          vertLabel.textContent = `(${String(idx + 1).padStart(2, '0')}) ${title}`;
        }

        if (shape) {
          window.dispatchEvent(
            new CustomEvent('cinema:section-change', {
              detail: { id: topEl.id, shape, surface },
            })
          );
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.01 }
    );

    stageSections.forEach((sec) => sectionObserver.observe(sec));
    cleanups.push(() => sectionObserver.disconnect());
  } else {
    document.body.setAttribute('data-theme', 'dark');
  }

  // 4. Word-by-Word Kinetic Mask Reveals ([data-words] — split lazily as each heading approaches viewport)
  const wordHeadings = Array.from(document.querySelectorAll<HTMLElement>('[data-words]'));
  const splitHeadingWords = (heading: HTMLElement) => {
    if (heading.getAttribute('data-words-split') === 'true') return;
    const raw = heading.textContent?.trim() || '';
    if (!raw) return;
    heading.setAttribute('data-words-split', 'true');
    heading.setAttribute('aria-label', raw);
    const words = raw.split(/\s+/);
    heading.innerHTML = words
      .map(
        (word, idx) =>
          `<span class="word-mask" aria-hidden="true"><span class="word-inner" style="--word-delay:${idx * 42}ms">${word}</span></span>`
      )
      .join(' ');
  };

  if (wordHeadings.length > 0) {
    if (reducedMotion) {
      wordHeadings.forEach((el) => el.setAttribute('data-words-visible', 'true'));
    } else {
      const wordObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            splitHeadingWords(el);
            requestAnimationFrame(() => {
              el.setAttribute('data-words-visible', 'true');
            });
            wordObserver.unobserve(el);
          });
        },
        { rootMargin: '160px 0px -4% 0px', threshold: 0.01 }
      );
      wordHeadings.forEach((el) => wordObserver.observe(el));
      cleanups.push(() => wordObserver.disconnect());
    }
  }

  // 5. Mechanical Rolling-Digit Odometer Timeline Year (100% deterministic scroll + hover sync)
  const odometerEl = document.getElementById('timeline-odometer');
  const odometerReels = odometerEl
    ? Array.from(odometerEl.querySelectorAll<HTMLElement>('[data-odometer-reel]'))
    : [];
  const timelinePeriodEl = document.getElementById('timeline-active-period');
  const timelineRows = Array.from(document.querySelectorAll<HTMLElement>('[data-timeline-year]'));
  if (odometerEl && odometerReels.length === 4 && timelineRows.length > 0) {
    let hoveredRow: HTMLElement | null = null;

    const activateTimelineRow = (row: HTMLElement) => {
      const yearStr = row.getAttribute('data-timeline-year');
      if (!yearStr) return;

      timelineRows.forEach((r) => {
        r.setAttribute('data-timeline-active', String(r === row));
      });

      const period = row.getAttribute('data-timeline-period');
      if (timelinePeriodEl && period) {
        timelinePeriodEl.textContent = period;
      }

      if (odometerEl.getAttribute('data-current-year') === yearStr) return;
      odometerEl.setAttribute('data-current-year', yearStr);
      odometerEl.setAttribute('aria-label', yearStr);
      const digits = yearStr.padStart(4, '0').split('');
      odometerReels.forEach((reel, idx) => {
        const n = Number(digits[idx]) || 0;
        reel.style.transform = `translate3d(0, -${n * 10}%, 0)`;
      });
    };

    const syncTimelineFromScroll = () => {
      if (hoveredRow) return;
      const vh = window.innerHeight || 900;
      const firstRect = timelineRows[0].getBoundingClientRect();
      const lastRect = timelineRows[timelineRows.length - 1].getBoundingClientRect();

      // Guarantee first entry when entering from above and last entry when reaching the bottom of the timeline
      if (firstRect.top >= vh * 0.36) {
        activateTimelineRow(timelineRows[0]);
        return;
      }
      if (lastRect.bottom <= vh * 0.78) {
        activateTimelineRow(timelineRows[timelineRows.length - 1]);
        return;
      }

      const targetY = vh * 0.38;
      let bestRow = timelineRows[0];
      let bestDist = Infinity;
      for (const row of timelineRows) {
        const r = row.getBoundingClientRect();
        const centerY = r.top + Math.min(r.height * 0.42, 90);
        const d = Math.abs(centerY - targetY);
        if (d < bestDist) {
          bestDist = d;
          bestRow = row;
        }
      }
      activateTimelineRow(bestRow);
    };

    timelineRows.forEach((row) => {
      const onEnter = () => {
        hoveredRow = row;
        activateTimelineRow(row);
      };
      const onLeave = () => {
        if (hoveredRow === row) {
          hoveredRow = null;
          syncTimelineFromScroll();
        }
      };
      row.addEventListener('pointerenter', onEnter);
      row.addEventListener('pointerleave', onLeave);
      row.addEventListener('click', onEnter);
      cleanups.push(() => {
        row.removeEventListener('pointerenter', onEnter);
        row.removeEventListener('pointerleave', onLeave);
        row.removeEventListener('click', onEnter);
      });
    });

    let tlScrollRaf = 0;
    const scheduleTimelineSync = () => {
      if (tlScrollRaf || disposed) return;
      tlScrollRaf = requestAnimationFrame(() => {
        tlScrollRaf = 0;
        if (!disposed) syncTimelineFromScroll();
      });
    };

    window.addEventListener('scroll', scheduleTimelineSync, { passive: true });
    window.addEventListener('resize', scheduleTimelineSync, { passive: true });
    const tlInitRaf = requestAnimationFrame(syncTimelineFromScroll);
    cleanups.push(() => {
      cancelAnimationFrame(tlInitRaf);
      if (tlScrollRaf) cancelAnimationFrame(tlScrollRaf);
      window.removeEventListener('scroll', scheduleTimelineSync);
      window.removeEventListener('resize', scheduleTimelineSync);
    });
  }

  // 6. Scroll Reveals & Animated Benchmark Bars
  const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (revealEls.length > 0) {
    if (reducedMotion) {
      revealEls.forEach((el) => el.setAttribute('data-revealed', 'true'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.setAttribute('data-revealed', 'true');
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
      cleanups.push(() => revealObserver.disconnect());
    }
  }

  // 7. Spotlight Border Sheen
  if (finePointer) {
    document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((card) => {
      const onMove = (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      };
      card.addEventListener('pointermove', onMove, { passive: true });
      cleanups.push(() => card.removeEventListener('pointermove', onMove));
    });
  }

  // 8. Subtle Magnetic Pull on Primary Pills
  if (finePointer && !reducedMotion) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        el.style.transform = `translate3d(${(dx * 5.5).toFixed(2)}px, ${(dy * 3.5).toFixed(2)}px, 0)`;
      };
      const onLeave = () => {
        el.style.transform = '';
      };
      el.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    });
  }

  // 9. Interactive Precision Cursor Follower & Contextual Amber Action Badge
  const cursorRing = document.getElementById('cinema-cursor');
  const cursorText = document.getElementById('cinema-cursor-text');
  if (cursorRing && finePointer && !reducedMotion) {
    document.documentElement.classList.add('has-custom-cursor');
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let cursorRaf = 0;
    let visible = false;

    const animateCursor = () => {
      cx += (tx - cx) * 0.34;
      cy += (ty - cy) * 0.34;
      cursorRing.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      if (Math.abs(tx - cx) > 0.15 || Math.abs(ty - cy) > 0.15) {
        cursorRaf = requestAnimationFrame(animateCursor);
      } else {
        cx = tx;
        cy = ty;
        cursorRing.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
        cursorRaf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        cx = tx;
        cy = ty;
        visible = true;
        cursorRing.classList.add('is-visible');
      }
      const target = e.target as HTMLElement | null;
      const labelHost = target?.closest<HTMLElement>('[data-cursor-label]');
      const label = labelHost?.getAttribute('data-cursor-label') || '';
      const interactive = Boolean(target?.closest('a, button, [role="tab"]'));
      const overLens = Boolean(target?.closest('#manifesto-lens-stage'));
      const surfaceEl = target?.closest<HTMLElement>('[data-surface]');
      const inLightSection = surfaceEl?.getAttribute('data-surface') === 'light';
      const onDarkElement = Boolean(
        target?.closest('.cap-cell, #cap-particle-stage, #studio-menu-overlay, [data-surface="dark"]') ||
          (target?.closest('.cinema-dock') && document.body.getAttribute('data-theme') !== 'light')
      );

      if (cursorText && cursorText.textContent !== label) {
        cursorText.textContent = label;
      }
      cursorRing.classList.toggle('is-on-light', inLightSection && !onDarkElement);
      cursorRing.classList.toggle('is-on-dark', inLightSection && onDarkElement);
      cursorRing.classList.toggle('has-label', Boolean(label) && !overLens);
      cursorRing.classList.toggle('is-active', interactive && !label);
      cursorRing.classList.toggle('is-hidden', overLens);
      if (!cursorRaf) cursorRaf = requestAnimationFrame(animateCursor);
    };

    const onLeave = () => {
      visible = false;
      cursorRing.classList.remove('is-visible', 'has-label', 'is-active', 'is-on-dark', 'is-on-light');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      document.documentElement.classList.remove('has-custom-cursor');
      cancelAnimationFrame(cursorRaf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    });
  }

  // 10. Interactive Dark Circular X-Ray Lens on Alabaster Manifesto (Hover + Programmatic Sweep + First-View Peek)
  const lensStage = document.getElementById('manifesto-lens-stage');
  const lensReveal = document.getElementById('manifesto-lens-reveal');
  const lensRing = document.getElementById('manifesto-lens-ring');

  if (lensStage && lensReveal && lensRing) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let targetR = 0;
    let curR = 0;
    let lensRaf = 0;
    let sweeping = false;
    let sweepRaf = 0;

    const animateLens = () => {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      curR += (targetR - curR) * 0.14;

      lensReveal.style.clipPath = `circle(${curR.toFixed(1)}px at ${curX.toFixed(1)}px ${curY.toFixed(1)}px)`;
      lensRing.style.transform = `translate3d(${(curX - curR).toFixed(1)}px, ${(curY - curR).toFixed(1)}px, 0)`;
      lensRing.style.width = `${(curR * 2).toFixed(1)}px`;
      lensRing.style.height = `${(curR * 2).toFixed(1)}px`;
      lensRing.style.opacity = curR > 2 ? '1' : '0';

      if (Math.abs(targetR - curR) > 0.35 || Math.abs(targetX - curX) > 0.35 || Math.abs(targetY - curY) > 0.35) {
        lensRaf = requestAnimationFrame(animateLens);
      } else {
        lensRaf = 0;
      }
    };

    const ensureLensLoop = () => {
      if (!lensRaf) lensRaf = requestAnimationFrame(animateLens);
    };

    const runAutoSweep = () => {
      if (reducedMotion) return;
      cancelAnimationFrame(sweepRaf);
      sweeping = true;
      const rect = lensStage.getBoundingClientRect();
      const start = performance.now();
      const duration = 2200;
      curX = rect.width * 0.08;
      curY = rect.height * 0.48;

      const step = (now: number) => {
        if (!sweeping) return;
        const p = Math.min(1, (now - start) / duration);
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const r = lensStage.getBoundingClientRect();
        targetX = r.width * (0.08 + eased * 0.82);
        targetY = r.height * (0.46 + Math.sin(p * Math.PI * 2) * 0.16);
        const env = p < 0.12 ? p / 0.12 : p > 0.85 ? (1 - p) / 0.15 : 1;
        targetR = 148 * env;
        ensureLensLoop();

        if (p < 1) {
          sweepRaf = requestAnimationFrame(step);
        } else {
          sweeping = false;
          targetR = 0;
          ensureLensLoop();
        }
      };
      sweepRaf = requestAnimationFrame(step);
    };

    const onEnter = (e: PointerEvent) => {
      if (!finePointer) return;
      sweeping = false;
      cancelAnimationFrame(sweepRaf);
      const rect = lensStage.getBoundingClientRect();
      curX = targetX = e.clientX - rect.left;
      curY = targetY = e.clientY - rect.top;
      targetR = 156;
      ensureLensLoop();
    };

    const onMove = (e: PointerEvent) => {
      if (!finePointer) return;
      sweeping = false;
      cancelAnimationFrame(sweepRaf);
      const rect = lensStage.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      targetR = 156;
      ensureLensLoop();
    };

    const onLeave = () => {
      if (!finePointer) return;
      targetR = 0;
      ensureLensLoop();
    };

    const onSweepEvent = () => runAutoSweep();

    lensStage.addEventListener('pointerenter', onEnter, { passive: true });
    lensStage.addEventListener('pointermove', onMove, { passive: true });
    lensStage.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('cinema:xray-sweep', onSweepEvent);

    cleanups.push(() => {
      sweeping = false;
      cancelAnimationFrame(lensRaf);
      cancelAnimationFrame(sweepRaf);
      lensStage.removeEventListener('pointerenter', onEnter);
      lensStage.removeEventListener('pointermove', onMove);
      lensStage.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('cinema:xray-sweep', onSweepEvent);
    });
  }

  // 11. Live PerformanceObserver Web Vitals (LCP, CLS, Load)
  const perfLcp = document.getElementById('xray-lcp');
  const perfCls = document.getElementById('xray-cls');
  const perfLoad = document.getElementById('xray-load');

  if ('PerformanceObserver' in window) {
    try {
      const lcpObs = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last && perfLcp) perfLcp.textContent = `LCP: ${Math.round(last.startTime)}ms`;
      });
      lcpObs.observe({ type: 'largest-contentful-paint', buffered: true });
      cleanups.push(() => lcpObs.disconnect());
    } catch {
      // Unsupported
    }

    try {
      let clsTotal = 0;
      const clsObs = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { value?: number; hadRecentInput?: boolean })[]) {
          if (!entry.hadRecentInput && typeof entry.value === 'number') {
            clsTotal += entry.value;
          }
        }
        if (perfCls) perfCls.textContent = `CLS: ${clsTotal.toFixed(3)}`;
      });
      clsObs.observe({ type: 'layout-shift', buffered: true });
      cleanups.push(() => clsObs.disconnect());
    } catch {
      // Unsupported
    }
  }

  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav && perfLoad) {
    const ms = Math.round(nav.domContentLoadedEventEnd || nav.loadEventEnd);
    if (ms > 0) perfLoad.textContent = `DOM: ${ms}ms`;
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
